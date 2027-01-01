import {areas, species} from '../data.mjs';
import {buildHistoricalReplayCast, localizeCastForLang, interpolateText} from './story-cast.mjs';
import {RESEARCH_TASK_MAP, RESEARCH_FIELDS, PHENOMENA_ENCYCLOPEDIA_MAP} from './v33-research-data.mjs';
import {
  getLang,
  pick,
  displayPetName,
  locSpeciesName,
  locAreaName,
  locResearchTask,
  locResearchField,
  locPhenomenon
} from '../i18n/index.mjs';
import {localizeEventMeta} from '../i18n/stories/index.mjs';

/* ==========================================================================
   VER.3.2 — STAGE 28: MEMORY ALBUM (READ-ONLY VIEW & FILTER ENGINE)
   - Combines:
     1) Frozen `g.story.album` entries recorded upon live completion of Ver.3.2
        life stories (immune to subsequent renames, evolutions, party swaps).
     2) Verifiable Main Story milestone records from `g.story.eventHistory` /
        `g.story.areaHistory` / `g.done` (never fabricates missing legacy details!).
     3) Verifiable Ver.3.0.2 persistent milestone events (`pet:awakened`,
        `pet:evolved`, `pet:fused`, `region:restored`, `phenomenon:lab`,
        `phenomenon:region`) when `simEnabled` is true and not already covered.
   - STRICTLY READ-ONLY: Never mutates `g`, `g.story`, or `g.sim`.
   - STRICTLY SEPARATES Dream Fusion pets from donor pets: per-pet timeline
     filters strictly by exact participant `uid`, so a newly fused `uid` NEVER
     inherits donor album entries!
   - NO completion rate pressure, NO empty locked grids.
   ========================================================================== */

export const ALBUM_CATEGORIES = Object.freeze([
  {id: 'all', label: 'すべて'},
  {id: 'milestone', label: '節目'},
  {id: 'research', label: '研究・特別観察'},
  {id: 'species', label: '種族'},
  {id: 'individual', label: '個体'},
  {id: 'friendship', label: '友情'},
  {id: 'bond', label: 'きずな'},
  {id: 'daily', label: '日常'},
  {id: 'ecology', label: '生態系'},
  {id: 'emergent', label: '現象・創発'}
]);

const ALBUM_CATEGORIES_EN = Object.freeze({
  all: 'All',
  milestone: 'Milestones',
  research: 'Research',
  species: 'Species',
  individual: 'Individual',
  friendship: 'Friendship',
  bond: 'Bond',
  daily: 'Daily Life',
  ecology: 'Ecology',
  emergent: 'Phenomena'
});

const ALBUM_CATEGORIES_ES = Object.freeze({
  all: 'Todo',
  milestone: 'Hitos',
  research: 'Estudios',
  species: 'Especies',
  individual: 'Individuo',
  friendship: 'Amistad',
  bond: 'Vínculo',
  daily: 'Día a día',
  ecology: 'Ecología',
  emergent: 'Fenómenos'
});

const ALBUM_CATEGORIES_PT_BR = Object.freeze({
  all: 'Tudo',
  milestone: 'Marcos',
  research: 'Pesquisa',
  species: 'Espécies',
  individual: 'Indivíduo',
  friendship: 'Amizade',
  bond: 'Vínculo',
  daily: 'Dia a dia',
  ecology: 'Ecologia',
  emergent: 'Fenômenos'
});

const ALBUM_CATEGORIES_ZH_TW = Object.freeze({
  all: '全部',
  milestone: '里程碑',
  research: '研究・特別觀察',
  species: '種族',
  individual: '個體',
  friendship: '友情',
  bond: '羈絆',
  daily: '日常',
  ecology: '生態系',
  emergent: '現象・創發'
});

const ALBUM_CATEGORIES_KO_KR = Object.freeze({
  all: '전체',
  milestone: '이정표',
  research: '연구 · 특별 관찰',
  species: '종족',
  individual: '개체',
  friendship: '우정',
  bond: '유대',
  daily: '일상',
  ecology: '생태계',
  emergent: '현상 · 창발'
});

export function getAlbumCategoryLabel(id) {
  const lang = getLang();
  if (lang === 'ko-KR') return ALBUM_CATEGORIES_KO_KR[id] || '추억';
  if (lang === 'zh-TW') return ALBUM_CATEGORIES_ZH_TW[id] || '回憶';
  if (lang === 'en') return ALBUM_CATEGORIES_EN[id] || 'Memory';
  if (lang === 'es') return ALBUM_CATEGORIES_ES[id] || 'Recuerdo';
  if (lang === 'pt-BR') return ALBUM_CATEGORIES_PT_BR[id] || 'Memória';
  return ALBUM_CATEGORIES.find(c => c.id === id)?.label || '思い出';
}

const MILESTONE_EVENT_IDS = new Set([
  'ch0_05_first_awakening',
  'ch1_06_forest_restored',
  'ch2_06_cloud_restored',
  'ch3_07_cavern_restored',
  'ch4_07_lake_restored',
  'ch5_07_garden_restored',
  'ch5_08_garden_restored',
  'ch6_10_world_regeneration_climax',
  'ch7_02_memory_montage',
  'ch7_05_new_dream_era',
  'pg_06_01_little_symbiosis_monograph',
  'pg_06_02_dreams_yet_to_be_born'
]);

function normalizeParticipant(p) {
  if (!p || typeof p !== 'object') return null;
  const sp = p.id && species[p.id] ? species[p.id] : null;
  const lang = getLang();
  const isJa = lang === 'ja';
  return {
    uid: Number.isInteger(p.uid) ? p.uid : null,
    id: p.id ?? null,
    name: displayPetName({id: p.id, name: p.name || sp?.name, customName: p.customName}),
    speciesName: p.id ? locSpeciesName(p.id) : (isJa ? (p.speciesName || 'トイメル') : (lang === 'ko-KR' ? '토이멜' : lang === 'zh-TW' ? '托伊梅爾' : 'Toymel')),
    assetId: p.assetId ?? sp?.assetId ?? null
  };
}

function buildMainMilestoneEntries(g, engine, simStory, simEnabled, existingEventIds) {
  const out = [];
  if (!g?.story) return out;
  const completed = Array.isArray(g.story.completed) ? g.story.completed : [];
  const unlocked = Array.isArray(g.story.unlockedReplays) ? g.story.unlockedReplays : [];
  const knownIds = [...new Set([...completed, ...unlocked])].filter(id => MILESTONE_EVENT_IDS.has(id));

  for (const eventId of knownIds) {
    if (existingEventIds.has(eventId)) continue;
    const ev = engine?.getEvent?.(eventId);
    if (!ev) continue;
    const savedHist = g.story.eventHistory?.[eventId];
    const cast = savedHist?.cast || buildHistoricalReplayCast(g, ev, {simStory, simEnabled});
    const locMeta = localizeEventMeta(ev);
    const participants = [];
    if (ev.id === 'ch0_05_first_awakening') {
      if (cast?.starter && !cast.starter.isCommonFallback) {
        participants.push(normalizeParticipant(cast.starter));
      }
    } else if (Array.isArray(cast?.party) && cast.party.length) {
      for (const pt of cast.party.slice(0, 3)) {
        const n = normalizeParticipant(pt);
        if (n) participants.push(n);
      }
    } else if (cast?.leader && !cast.leader.isCommonFallback) {
      participants.push(normalizeParticipant(cast.leader));
    }

    out.push({
      id: `ms_${eventId}`,
      dedupeKey: `ms_${eventId}`,
      category: 'milestone',
      title: locMeta.title,
      summary: locMeta.summary || '',
      day: Number.isInteger(savedHist?.recordedAtDay) ? savedHist.recordedAtDay : (cast?.day ?? null),
      areaId: Number.isInteger(ev.areaId) ? ev.areaId : null,
      eventId: ev.id,
      replayCast: savedHist?.cast ?? null,
      canReplay: true,
      sourceKind: savedHist ? 'event_history' : 'legacy_milestone',
      sourceSimEventId: null,
      participants: participants.filter(Boolean),
      bgAsset: ev.defaultBg || (Number.isInteger(ev.areaId) ? `area-${ev.areaId}` : 'scene-lab'),
      order: ev.order ?? 0
    });
  }
  return out;
}

function buildSimArchiveEntries(g, simStory, simEnabled, existingSimIds) {
  const out = [];
  if (!simEnabled || !simStory?.queryPersistentEvents) return out;
  const lang = getLang();
  const isJa = lang === 'ja';
  const P = (ja, en, es, pt, zh, ko) => pick(ja, en, es, pt, zh, ko, lang);
  try {
    const evs = simStory.queryPersistentEvents({
      type: ['pet:evolved', 'pet:fused', 'phenomenon:lab', 'phenomenon:region'],
      includeArchived: true
    });
    if (!Array.isArray(evs)) return out;
    for (const ev of evs) {
      if (!ev?.eventId || existingSimIds.has(ev.eventId)) continue;
      const isPhen = ev.type === 'phenomenon:lab' || ev.type === 'phenomenon:region';
      const areaId = Number.isInteger(ev.areaId) ? ev.areaId : null;
      const place = (areaId !== null && areas[areaId])
        ? locAreaName(areaId)
        : P('星屑工房', 'Stardust Workshop', 'Taller Estelar', 'Oficina Estelar', '星屑工房', '별가루 공방');
      const participants = Array.isArray(ev.participants)
        ? ev.participants.map(pt => normalizeParticipant({
            uid: pt.uid,
            id: pt.speciesId,
            name: pt.name,
            speciesName: pt.speciesId ? species[pt.speciesId]?.name : undefined,
            assetId: pt.speciesId ? species[pt.speciesId]?.assetId : null
          })).filter(Boolean).slice(0, 3)
        : [];
      const phenId = ev.phenomenonId || ev.outcome?.phenomenonId || null;
      const phenMeta = phenId && PHENOMENA_ENCYCLOPEDIA_MAP[phenId]
        ? locPhenomenon(PHENOMENA_ENCYCLOPEDIA_MAP[phenId])
        : null;
      const title = ev.type === 'pet:fused'
        ? P('夢融合の誕生', 'Birth through Dream Fusion', 'Nacimiento por Fusión Onírica', 'Nascimento por Fusão Onírica', '夢融合的誕生', '꿈 융합의 탄생')
        : (ev.type === 'pet:evolved'
          ? P('成長と進化の記録', 'Record of Growth & Evolution', 'Registro de crecimiento y evolución', 'Registro de crescimento e evolução', '成長與進化的紀錄', '성장과 진화의 기록')
          : (phenMeta?.name || ev.outcome?.phenomenonName || P(
              `${place}の魔法現象`,
              `Magic Phenomenon in ${place}`,
              `Fenómeno mágico en ${place}`,
              `Fenômeno mágico em ${place}`,
              `${place}的魔法現象`,
              `${place}의 마법 현상`
            )));
      const hasUsableJaSummary = typeof ev.summary === 'string' && ev.summary.trim()
        && !ev.summary.startsWith('旧セーブの記憶記録から復元された出来事');
      const actor = participants[0]?.name || P('仲間', 'A companion', 'Un compañero', 'Um companheiro', '一位夥伴', '동료');
      const summary = !isJa
        ? (ev.type === 'pet:fused'
          ? P(
              '',
              `A brand-new Toymel life awakened through Dream Fusion in ${place}.`,
              `Una nueva vida Toymel despertó por Fusión Onírica en ${place}.`,
              `Uma nova vida Toymel despertou por Fusão Onírica em ${place}.`,
              `在${place}，一道嶄新的托伊梅爾生命透過夢融合甦醒了。`,
              `${place}에서 꿈 융합을 통해 새로운 토이멜 생명이 깨어났다.`
            )
          : (ev.type === 'pet:evolved'
            ? P(
                '',
                `${actor} grew into a new evolved form in ${place}.`,
                `${actor} creció hacia una nueva forma evolucionada en ${place}.`,
                `${actor} cresceu para uma nova forma evoluída em ${place}.`,
                `${actor}在${place}成長蛻變為嶄新的進化姿態。`,
                `${actor}이(가) ${place}에서 새로운 진화 모습으로 성장했다.`
              )
            : (phenMeta?.desc || P(
                '',
                `A memorable milestone unfolded in ${place}.`,
                `Un momento memorable tuvo lugar en ${place}.`,
                `Um marco memorável aconteceu em ${place}.`,
                `在${place}留下了一段令人難忘的里程碑紀錄。`,
                `${place}에서 잊지 못할 이정표가 기록되었다.`
              ))))
        : (hasUsableJaSummary ? ev.summary.trim() : `${place}で確かな節目の出来事が記録された。`);

      out.push({
        id: `sim_${ev.eventId}`,
        dedupeKey: `sim_${ev.eventId}`,
        category: isPhen ? 'emergent' : 'milestone',
        title,
        summary,
        day: Number.isInteger(ev.day) ? ev.day : null,
        areaId,
        eventId: null,
        replayCast: null,
        canReplay: false,
        sourceKind: ev.isArchived ? 'sim_archived' : 'sim_persistent',
        sourceSimEventId: ev.eventId,
        participants,
        bgAsset: areaId !== null ? `area-${areaId}` : (ev.type === 'pet:evolved' || ev.type === 'pet:fused' ? 'scene-awaken' : 'scene-lab'),
        order: Number.isInteger(ev.day) ? ev.day * 10 : 0
      });
    }
  } catch {}
  return out;
}

function localizeFrozenAlbumEntry(raw, g, engine, simStory, simEnabled) {
  const participants = Array.isArray(raw.participants)
    ? raw.participants.map(p => normalizeParticipant(p)).filter(Boolean)
    : [];

  const lang = getLang();
  if (lang === 'ja') {
    return {
      title: raw.title,
      summary: raw.summary || '',
      participants
    };
  }
  const P = (ja, en, es, pt, zh, ko) => pick(ja, en, es, pt, zh, ko, lang);

  let title = raw.title;
  let summary = raw.summary || '';

  if (raw.eventId && engine?.getEvent?.(raw.eventId)) {
    const ev = engine.getEvent(raw.eventId);
    const locMeta = localizeEventMeta(ev);
    const cast = localizeCastForLang(
      raw.replayCast || buildHistoricalReplayCast(g, ev, {simStory, simEnabled}),
      lang
    );
    title = interpolateText(locMeta.title, cast);
    summary = interpolateText(locMeta.albumSummary || locMeta.summary || '', cast);
  } else if (typeof raw.dedupeKey === 'string' && raw.dedupeKey.startsWith('v33_research_')) {
    const taskId = raw.dedupeKey.slice('v33_research_'.length);
    const task = RESEARCH_TASK_MAP[taskId];
    if (task) {
      const locTask = locResearchTask(task);
      const field = RESEARCH_FIELDS.find(f => f.id === task.fieldId);
      const locField = field ? locResearchField(field) : null;
      const fieldName = locField?.name || P('高度研究', 'Advanced Research', 'Estudios Avanzados', 'Pesquisa Avançada', '進階研究', '고급 연구');
      title = P(
        raw.title,
        `Research Findings: ${locTask.title}`,
        `Resultados del estudio: ${locTask.title}`,
        `Resultados da pesquisa: ${locTask.title}`,
        `研究成果：${locTask.title}`,
        `연구 성과: ${locTask.title}`
      );
      summary = P(
        raw.summary || '',
        `Compiled observations in ${fieldName}. ${locTask.purpose}`,
        `Observaciones reunidas en ${fieldName}. ${locTask.purpose}`,
        `Observações reunidas em ${fieldName}. ${locTask.purpose}`,
        `於「${fieldName}」整理出觀察成果。${locTask.purpose}`,
        `「${fieldName}」 분야의 관찰 성과를 정리했다. ${locTask.purpose}`
      );
    }
  } else if (typeof raw.dedupeKey === 'string' && raw.dedupeKey.startsWith('v33_phenom_')) {
    const phenId = raw.dedupeKey.slice('v33_phenom_'.length);
    const meta = PHENOMENA_ENCYCLOPEDIA_MAP[phenId];
    if (meta) {
      const locP = locPhenomenon(meta);
      const place = Number.isInteger(raw.areaId) && areas[raw.areaId]
        ? locAreaName(raw.areaId)
        : P('星屑工房', 'Stardust Workshop', 'Taller Estelar', 'Oficina Estelar', '星屑工房', '별가루 공방');
      title = P(
        raw.title,
        `Special Observation: ${locP.name}`,
        `Observación especial: ${locP.name}`,
        `Observação especial: ${locP.name}`,
        `特別觀察：${locP.name}`,
        `특별 관찰: ${locP.name}`
      );
      summary = P(
        raw.summary || '',
        `Observed and recorded the magic phenomenon "${locP.name}" for the first time in ${place}.`,
        `Se observó y registró por primera vez el fenómeno mágico «${locP.name}» en ${place}.`,
        `O fenômeno mágico “${locP.name}” foi observado e registrado pela primeira vez em ${place}.`,
        `首次在${place}觀察並記錄下魔法現象「${locP.name}」。`,
        `${place}에서 마법 현상 「${locP.name}」을(를) 처음으로 관찰해 기록했다.`
      );
    }
  }

  return {title, summary, participants};
}

export function buildMemoryAlbumView(g, {
  engine = null,
  simStory = null,
  simEnabled = false,
  category = 'all',
  petUid = null
} = {}) {
  if (!g) {
    return {entries: [], pets: [], totalCount: 0, categoryCounts: {}};
  }

  // 1) Frozen Ver.3.2 album entries (immutable copies so UI can never mutate save state)
  const savedAlbum = Array.isArray(g.story?.album) ? g.story.album : [];
  const existingEventIds = new Set();
  const existingSimIds = new Set();
  const combined = [];

  for (const raw of savedAlbum) {
    if (raw.eventId) existingEventIds.add(raw.eventId);
    if (raw.sourceSimEventId) existingSimIds.add(raw.sourceSimEventId);
    let displayBg = raw.bgAsset;
    if (raw.eventId === 'pg_06_02_dreams_yet_to_be_born' && (!displayBg || displayBg === 'event-workshop-gathering')) {
      displayBg = 'event-postgame-future';
    } else if (raw.dedupeKey === 'v33_research_C03' && (!displayBg || displayBg === 'event-workshop-gathering' || displayBg === 'item-celestia-journal')) {
      displayBg = 'item-titi-monograph';
    }
    const loc = localizeFrozenAlbumEntry(raw, g, engine, simStory, simEnabled);
    combined.push({
      ...raw,
      title: loc.title,
      summary: loc.summary,
      bgAsset: displayBg,
      participants: loc.participants,
      canReplay: Boolean(raw.eventId && (!engine || engine.getEvent?.(raw.eventId))),
      sourceKind: 'frozen_album'
    });
  }

  // 2) Verifiable Main Story milestone entries (read-only hydration for Ver.3.1 / legacy saves)
  const milestones = buildMainMilestoneEntries(g, engine, simStory, simEnabled, existingEventIds);
  for (const m of milestones) combined.push(m);

  // 3) Verifiable Ver.3.0.2 persistent milestone/phenomenon entries not yet captured in frozen album
  const simEntries = buildSimArchiveEntries(g, simStory, simEnabled, existingSimIds);
  for (const s of simEntries) combined.push(s);

  // Chronological sort (newest first for album browsing; per-pet timeline sorts chronological oldest -> newest)
  const byCategory = (list) => {
    if (!category || category === 'all') return list;
    return list.filter(e => e.category === category);
  };

  const byPet = (list) => {
    if (!Number.isInteger(petUid)) return list;
    // STRICT UID MATCH: Dream-fused pets have their own unique `uid` and NEVER inherit donor entries!
    return list.filter(e =>
      Array.isArray(e.participants) && e.participants.some(p => p.uid === petUid)
    );
  };

  const categoryCounts = {all: combined.length};
  for (const cat of ALBUM_CATEGORIES) {
    if (cat.id === 'all') continue;
    categoryCounts[cat.id] = combined.filter(e => e.category === cat.id).length;
  }

  let filtered = byPet(byCategory(combined));
  if (Number.isInteger(petUid)) {
    // Individual pet chronological timeline: oldest -> newest
    filtered = [...filtered].sort((a, b) => {
      const da = Number.isInteger(a.day) ? a.day : 0;
      const db = Number.isInteger(b.day) ? b.day : 0;
      if (da !== db) return da - db;
      return (a.order ?? 0) - (b.order ?? 0);
    });
  } else {
    // General album: newest -> oldest
    filtered = [...filtered].sort((a, b) => {
      const da = Number.isInteger(a.day) ? a.day : 0;
      const db = Number.isInteger(b.day) ? b.day : 0;
      if (db !== da) return db - da;
      return (b.order ?? 0) - (a.order ?? 0);
    });
  }

  // Pet selector list (current pets + any historical UIDs present in album)
  const petMap = new Map();
  for (const p of (g.pets ?? [])) {
    const sp = species[p.id];
    petMap.set(p.uid, {
      uid: p.uid,
      name: displayPetName(p),
      speciesName: locSpeciesName(p.id),
      assetId: sp?.assetId || null,
      isFused: p.id === 'fusea' || p.id === 'fuseb',
      entryCount: combined.filter(e => e.participants?.some(pt => pt.uid === p.uid)).length
    });
  }

  return {
    entries: filtered,
    pets: [...petMap.values()],
    totalCount: combined.length,
    categoryCounts
  };
}
