import {species} from '../data.mjs';
import {evaluateCondition} from './story-conditions.mjs';
import {
  ensureStoryState,
  isStoryCompleted,
  canTriggerWithCooldown
} from './story-save.mjs';
import {
  normalizeRelationshipRecord,
  interpolateText,
  resolveStoryCast,
  localizeCastForLang
} from './story-cast.mjs';
import {findReadyEmergentStories, stableHash} from './emergent-narrator.mjs';
import {getLang, pick, displayPetName, locSpeciesName, locSocialLabel} from '../i18n/index.mjs';
import {localizeEventMeta} from '../i18n/stories/index.mjs';

/* ==========================================================================
   VER.3.2 — LIFE-STORY DIRECTOR (OPTIONAL NON-INTRUSIVE ORCHESTRATOR)
   - Evaluates available Ver.3.2 stories across all 6 life-story streams:
     species, individual, friendship, bond, daily, ecology, emergent.
   - Strictly yields to required Main Story events and active story playback.
   - Enforces cooldowns for daily/ambient events to prevent spam.
   - Works seamlessly with simEnabled = true AND simEnabled = false (omits
     sim-only friendship/trait/emergent/phenomenon stories without errors).
   - Never mutates formal game state (`g.pets`, `g.done`, `g.bag`, `g.sim`).
   ========================================================================== */

const LAB_OBJECT_NAMES = Object.freeze({
  belljar: 'ガラスドーム',
  workbench: '研究机',
  cushion: 'ベルベットクッション',
  toyshelf: '玩具棚',
  musicbox: 'オルゴール小箱',
  window_light: 'ステンドグラスの光だまり',
  magic_apparatus: '魔法蒸留装置',
  crystal_dish: '宝石皿',
  lantern: 'ランタンの灯り',
  titi_spot: 'ティティのそば'
});

export const CATEGORY_LABELS = Object.freeze({
  postgame: 'クリア後の研究物語',
  species: '種族のものがたり',
  individual: '個体のものがたり',
  friendship: '仲間どうしの友情',
  bond: 'ティティとのきずな',
  daily: '星屑工房の日常',
  ecology: '地域の生態系',
  emergent: '創発のひとこま'
});

const CATEGORY_LABELS_EN = Object.freeze({
  postgame: 'Post-Game Research',
  species: 'Species Story',
  individual: 'Individual Story',
  friendship: 'Friendship',
  bond: 'Bond with Titi',
  daily: 'Workshop Daily',
  ecology: 'Regional Ecology',
  emergent: 'Emergent Moment'
});

const CATEGORY_LABELS_ES = Object.freeze({
  postgame: 'Estudios avanzados',
  species: 'Historia de especie',
  individual: 'Historia individual',
  friendship: 'Amistad',
  bond: 'Vínculo con Titi',
  daily: 'Día en el taller',
  ecology: 'Ecología regional',
  emergent: 'Instante emergente'
});

const CATEGORY_LABELS_PT_BR = Object.freeze({
  postgame: 'Pesquisa avançada',
  species: 'História da espécie',
  individual: 'História individual',
  friendship: 'Amizade',
  bond: 'Vínculo com Titi',
  daily: 'Dia na oficina',
  ecology: 'Ecologia regional',
  emergent: 'Momento emergente'
});

const CATEGORY_LABELS_ZH_TW = Object.freeze({
  postgame: '通關後研究物語',
  species: '種族物語',
  individual: '個體物語',
  friendship: '夥伴間的友情',
  bond: '與蒂蒂的羈絆',
  daily: '星屑工房的日常',
  ecology: '區域生態系',
  emergent: '創發的片刻'
});

const CATEGORY_LABELS_KO_KR = Object.freeze({
  postgame: '엔딩 후 연구 이야기',
  species: '종족 이야기',
  individual: '개체 이야기',
  friendship: '동료 간의 우정',
  bond: '티티와의 유대',
  daily: '별가루 공방의 일상',
  ecology: '지역 생태계',
  emergent: '창발의 한순간'
});

export function getCategoryLabel(cat) {
  const lang = getLang();
  if (lang === 'en') return CATEGORY_LABELS_EN[cat] || CATEGORY_LABELS[cat] || cat;
  if (lang === 'es') return CATEGORY_LABELS_ES[cat] || CATEGORY_LABELS[cat] || cat;
  if (lang === 'pt-BR') return CATEGORY_LABELS_PT_BR[cat] || CATEGORY_LABELS[cat] || cat;
  if (lang === 'zh-TW') return CATEGORY_LABELS_ZH_TW[cat] || CATEGORY_LABELS[cat] || cat;
  if (lang === 'ko-KR') return CATEGORY_LABELS_KO_KR[cat] || CATEGORY_LABELS[cat] || cat;
  return CATEGORY_LABELS[cat] || cat;
}

function hasPendingMainStory(engine, screen) {
  if (!engine || !engine.g) return false;
  if (engine.isActive()) return true;
  if (Array.isArray(engine.queue) && engine.queue.some(q => engine.getEvent(q.eventId)?.required)) {
    return true;
  }
  const matches = engine.findMatchingEvents({screen, trigger: 'screen'});
  return matches.some(ev => ev.required);
}

function buildPetTriggerContext(g, pet, simStory, simEnabled) {
  let moodLabel = 'おだやか';
  let favoriteObjName = '星屑工房の窓辺';
  let dominantTrait = '';
  if (simEnabled && simStory && pet) {
    try {
      const snap = simStory.getPetSnapshot?.(pet.uid);
      if (snap?.mood) moodLabel = snap.mood;
      const favId = snap?.favoriteObjectId || snap?.currentObjectId || null;
      if (favId && LAB_OBJECT_NAMES[favId]) favoriteObjName = LAB_OBJECT_NAMES[favId];
      const prof = simStory.getPersonalityProfile?.(pet.uid);
      if (prof?.dominant) dominantTrait = prof.dominant;
    } catch {}
  }
  return {
    focusPetUid: pet.uid,
    focusSpeciesId: pet.id,
    focusMoodLabel: moodLabel,
    focusFavoriteObjName: favoriteObjName,
    focusDominantTrait: dominantTrait
  };
}

function getAllVerifiedPairs(g, simStory, simEnabled) {
  if (!simEnabled || !simStory?.queryRelationships || !Array.isArray(g?.pets) || g.pets.length < 2) {
    return [];
  }
  try {
    const raw = simStory.queryRelationships(null, {minAffinity: 25});
    if (!Array.isArray(raw)) return [];
    const seen = new Set();
    const out = [];
    for (const rec of raw) {
      const norm = normalizeRelationshipRecord(rec, g, null);
      if (!norm) continue;
      const key = norm.uidA < norm.uidB ? `${norm.uidA}:${norm.uidB}` : `${norm.uidB}:${norm.uidA}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(norm);
    }
    out.sort((a, b) => b.affinity - a.affinity);
    return out;
  } catch {
    return [];
  }
}

export function getAvailableLifeStories(engine, {
  screen = 'lab',
  areaId = null,
  maxTotal = 8,
  unbounded = false,
  categoryFilter = null,
  includeDailyEpisodes = true,
  includeAmbient = false,
  includePostGame = true
} = {}) {
  if (!engine || !engine.g) return [];
  const g = engine.g;
  if (g.stage !== 'lab') return [];
  if (hasPendingMainStory(engine, screen)) return [];

  const simStory = engine.simStory;
  const simEnabled = Boolean(engine.simEnabled);
  const storyState = ensureStoryState(g);
  const allEvents = engine.getAllEvents();
  const pets = Array.isArray(g.pets) ? g.pets : [];
  const results = [];

  const testCond = (ev, trigger, triggerPayload) => {
    if (Array.isArray(ev.allowedScreens) && ev.allowedScreens.length && !ev.allowedScreens.includes(screen)) {
      return false;
    }
    if (ev.repeatable !== true && isStoryCompleted(g, ev.id)) return false;
    return evaluateCondition(ev.conditions, {
      g,
      simStory,
      screen,
      trigger,
      triggerPayload,
      storyState,
      simEnabled
    });
  };

  const lang = getLang();
  const isJa = lang === 'ja';
  const P = (ja, en, es, pt, zh, ko) => pick(ja, en, es, pt, zh, ko, lang);

  // 0) Ver.3.3 Post-Game Stories (ready optional post-game episodes)
  if (includePostGame) {
    const pgEvents = allEvents.filter(e => e.chapterId && e.chapterId.startsWith('pg_arc'));
    const resolvedAreaForPg = Number.isInteger(areaId) ? areaId : (g.trip?.index ?? null);
    for (const ev of pgEvents) {
      if (screen === 'map' && resolvedAreaForPg !== null && ev.areaId !== resolvedAreaForPg) continue;
      if (Array.isArray(ev.requires) && !ev.requires.every(reqId => isStoryCompleted(g, reqId))) continue;
      const payload = Number.isInteger(ev.areaId) ? {areaId: ev.areaId} : {};
      if (!testCond(ev, 'manual', payload)) continue;
      const meta = localizeEventMeta(ev);
      results.push({
        event: ev,
        category: 'postgame',
        categoryLabel: getCategoryLabel('postgame'),
        title: meta.title,
        subtitle: meta.locationLabel || getCategoryLabel('postgame'),
        petAsset: null,
        priority: ev.priority ?? 32,
        triggerPayload: payload
      });
    }
  }

  // 1) Species stories (Stage 22)
  const speciesEvents = allEvents.filter(e => e.chapterId === 'life_species');
  for (const pet of pets) {
    const petCtx = buildPetTriggerContext(g, pet, simStory, simEnabled);
    for (const ev of speciesEvents) {
      if (ev.speciesId !== pet.id) continue;
      if (!testCond(ev, 'life_species', petCtx)) continue;
      const meta = localizeEventMeta(ev);
      const pName = displayPetName(pet);
      const spName = locSpeciesName(pet.id);
      results.push({
        event: ev,
        category: 'species',
        categoryLabel: getCategoryLabel('species'),
        title: meta.title,
        subtitle: (isJa || lang === 'zh-TW') ? `${pName}（${spName}）` : `${pName} (${spName})`,
        petAsset: species[pet.id]?.assetId ?? null,
        priority: ev.priority ?? 26,
        triggerPayload: petCtx
      });
      break; // At most 1 ready species episode per pet at a time
    }
  }

  // 2) Inter-pet Friendship stories (Stage 24A — strictly sim-grounded)
  if (simEnabled && screen === 'lab') {
    const pairs = getAllVerifiedPairs(g, simStory, simEnabled);
    const friendEvents = allEvents.filter(e => e.chapterId === 'life_friendship' && e.scope === 'pair');
    for (const pair of pairs) {
      const payload = {focusPair: pair, focusPetUid: pair.uidA};
      for (const ev of friendEvents) {
        if (!testCond(ev, 'life_friendship', payload)) continue;
        const cast = localizeCastForLang(resolveStoryCast(g, {simStory, simEnabled, triggerPayload: payload}));
        const meta = localizeEventMeta(ev);
        const nameA = displayPetName(pair.petA);
        const nameB = displayPetName(pair.petB);
        const lbl = isJa ? pair.label : locSocialLabel(pair.label);
        results.push({
          event: ev,
          category: 'friendship',
          categoryLabel: getCategoryLabel('friendship'),
          title: interpolateText(meta.title, cast),
          subtitle: P(
            `${nameA} ＆ ${nameB}（${lbl}）`,
            `${nameA} & ${nameB} (${lbl})`,
            `${nameA} y ${nameB} (${lbl})`,
            `${nameA} e ${nameB} (${lbl})`,
            `${nameA} 與 ${nameB}（${lbl}）`,
            `${nameA} & ${nameB} (${lbl})`
          ),
          petAsset: pair.petA.assetId,
          priority: ev.priority ?? 25,
          triggerPayload: payload
        });
        break;
      }
    }
  }

  // 3) Formal Titi Bond stories (Stage 24B — works with sim ON and OFF)
  if (screen === 'lab') {
    const bondEvents = allEvents.filter(e => e.chapterId === 'life_friendship' && e.scope === 'pet');
    for (const pet of pets) {
      const petCtx = buildPetTriggerContext(g, pet, simStory, simEnabled);
      for (const ev of bondEvents) {
        if (!testCond(ev, 'life_bond', petCtx)) continue;
        const meta = localizeEventMeta(ev);
        const pName = displayPetName(pet);
        results.push({
          event: ev,
          category: 'bond',
          categoryLabel: getCategoryLabel('bond'),
          title: meta.title,
          subtitle: P(
            `${pName}とのきずな`,
            `Bond with ${pName}`,
            `Vínculo con ${pName}`,
            `Vínculo com ${pName}`,
            `與${pName}的羈絆`,
            `${pName}와(과)의 유대`
          ),
          petAsset: species[pet.id]?.assetId ?? null,
          priority: ev.priority ?? 25,
          triggerPayload: petCtx
        });
        break;
      }
    }
  }

  // 4) Individual per-UID stories (Stage 23)
  if (screen === 'lab') {
    const indEvents = allEvents.filter(e => e.chapterId === 'life_individual');
    for (const pet of pets) {
      const petCtx = buildPetTriggerContext(g, pet, simStory, simEnabled);
      for (const ev of indEvents) {
        if (!testCond(ev, 'life_individual', petCtx)) continue;
        const meta = localizeEventMeta(ev);
        const pName = displayPetName(pet);
        results.push({
          event: ev,
          category: 'individual',
          categoryLabel: getCategoryLabel('individual'),
          title: meta.title,
          subtitle: P(
            `${pName}の個性と歩み`,
            `${pName}’s Personality & Journey`,
            `Personalidad y camino de ${pName}`,
            `Personalidade e jornada de ${pName}`,
            `${pName}的個性與足跡`,
            `${pName}의 개성과 발자취`
          ),
          petAsset: species[pet.id]?.assetId ?? null,
          priority: ev.priority ?? 24,
          triggerPayload: petCtx
        });
        break;
      }
    }
  }

  // 5) Emergent stories (Stage 27 — strictly grounded in real Ver.3.0.2 persistent events)
  if (simEnabled) {
    const readyEmergent = findReadyEmergentStories(g, simStory, simEnabled, {includeArchived: true, limit: 3});
    for (const inst of readyEmergent) {
      if (!testCond(inst.template, 'life_emergent', inst.triggerPayload)) continue;
      const cast = localizeCastForLang(resolveStoryCast(g, {simStory, simEnabled, areaId: inst.areaId, triggerPayload: inst.triggerPayload}));
      const meta = localizeEventMeta(inst.template);
      const focusPet = Number.isInteger(inst.focusPetUid) ? pets.find(p => p.uid === inst.focusPetUid) : null;
      results.push({
        event: inst.template,
        category: 'emergent',
        categoryLabel: getCategoryLabel('emergent'),
        title: interpolateText(meta.title, cast),
        subtitle: isJa
          ? inst.triggerPayload.emergentContext.placeName
          : (inst.triggerPayload.emergentContext[lang]?.placeName || inst.triggerPayload.emergentContext.placeName),
        petAsset: focusPet ? (species[focusPet.id]?.assetId ?? null) : null,
        priority: inst.template.priority ?? 23,
        triggerPayload: inst.triggerPayload
      });
    }
  }

  // 6) 6-Region Ecology stories (Stage 26 — prioritize active regional phenomena first)
  const ecoEvents = allEvents
    .filter(e => e.chapterId === 'life_ecology')
    .sort((a, b) => Number(Boolean(b.conditions?.simRegionState?.activePhenomenon)) - Number(Boolean(a.conditions?.simRegionState?.activePhenomenon)));
  const resolvedArea = Number.isInteger(areaId) ? areaId : (g.trip?.index ?? null);
  for (const ev of ecoEvents) {
    if (screen === 'map' && resolvedArea !== null && ev.areaId !== resolvedArea) continue;
    const payload = {areaId: ev.areaId};
    if (!testCond(ev, 'life_ecology', payload)) continue;
    const meta = localizeEventMeta(ev);
    results.push({
      event: ev,
      category: 'ecology',
      categoryLabel: getCategoryLabel('ecology'),
      title: meta.title,
      subtitle: meta.locationLabel || getCategoryLabel('ecology'),
      petAsset: null,
      priority: ev.conditions?.simRegionState?.activePhenomenon ? 24 : (ev.priority ?? 22),
      triggerPayload: payload
    });
    if (!unbounded && results.filter(r => r.category === 'ecology').length >= 2) break;
  }

  // 7) Stardust Workshop Daily Episodes (Stage 25 — cooldown-guarded)
  if (screen === 'lab' && includeDailyEpisodes && pets.length > 0) {
    const dailyPool = allEvents.filter(e =>
      e.chapterId === 'life_daily' && (includeAmbient ? true : e.dailyKind === 'episode')
    );
    const petIdx = stableHash(`daily:${g.step ?? 0}:${pets.length}`) % pets.length;
    const chosenPet = pets[petIdx];
    const petCtx = buildPetTriggerContext(g, chosenPet, simStory, simEnabled);
    const matchingDaily = dailyPool.filter(ev =>
      testCond(ev, 'life_daily', petCtx)
      && canTriggerWithCooldown(g, {
        eventId: ev.id,
        petUid: chosenPet.uid,
        category: ev.cooldownCategory || 'daily_episode',
        minEventGap: 6,
        minPetGap: 2,
        minCategoryGap: 2,
        minGlobalGap: 1
      })
    );
    if (matchingDaily.length > 0) {
      const pick = matchingDaily[stableHash(`pick:${g.step ?? 0}:${chosenPet.uid}`) % matchingDaily.length];
      const meta = localizeEventMeta(pick);
      const pName = displayPetName(chosenPet);
      results.push({
        event: pick,
        category: 'daily',
        categoryLabel: getCategoryLabel('daily'),
        title: meta.title,
        subtitle: P(
          `${pName}との工房の日常`,
          `Workshop Moment with ${pName}`,
          `Instante en el taller con ${pName}`,
          `Momento na oficina com ${pName}`,
          `與${pName}的工房日常`,
          `${pName}와(과)의 공방 일상`
        ),
        petAsset: species[chosenPet.id]?.assetId ?? null,
        priority: pick.priority ?? 18,
        triggerPayload: petCtx
      });
    }
  }

  results.sort((a, b) => (b.priority - a.priority) || ((a.event.order ?? 0) - (b.event.order ?? 0)));
  const filtered = categoryFilter && categoryFilter !== 'all'
    ? results.filter(r => r.category === categoryFilter)
    : results;
  if (unbounded || !Number.isFinite(maxTotal)) return filtered;
  return filtered.slice(0, maxTotal);
}

export function getAmbientWorkshopNote(engine) {
  if (!engine || !engine.g || engine.g.stage !== 'lab') return null;
  const g = engine.g;
  const pets = Array.isArray(g.pets) ? g.pets : [];
  if (!pets.length) return null;

  const simStory = engine.simStory;
  const simEnabled = Boolean(engine.simEnabled);
  const storyState = ensureStoryState(g);
  const ambientEvents = engine.getAllEvents().filter(e => e.chapterId === 'life_daily' && e.dailyKind === 'ambient');
  if (!ambientEvents.length) return null;

  const pet = pets[stableHash(`ambPet:${g.step ?? 0}:${g.pets.length}`) % pets.length];
  const petCtx = buildPetTriggerContext(g, pet, simStory, simEnabled);
  const matching = ambientEvents.filter(ev => evaluateCondition(ev.conditions, {
    g,
    simStory,
    screen: 'lab',
    trigger: 'life_daily_ambient',
    triggerPayload: petCtx,
    storyState,
    simEnabled
  }));
  if (!matching.length) return null;

  const pick = matching[stableHash(`ambEv:${g.step ?? 0}:${pet.uid}`) % matching.length];
  const cast = localizeCastForLang(resolveStoryCast(g, {simStory, simEnabled, triggerPayload: petCtx}));
  const meta = localizeEventMeta(pick);
  return {
    event: pick,
    petUid: pet.uid,
    petName: displayPetName(pet),
    petAsset: species[pet.id]?.assetId ?? null,
    title: meta.title,
    text: interpolateText(meta.ambientLine || meta.summary, cast),
    triggerPayload: petCtx
  };
}

export function startLifeStoryCandidate(engine, candidate) {
  if (!engine || !candidate?.event?.id) return false;
  if (engine.isActive()) return false;
  return engine.startEvent(candidate.event.id, {
    mode: 'live',
    triggerPayload: candidate.triggerPayload ?? null
  });
}
