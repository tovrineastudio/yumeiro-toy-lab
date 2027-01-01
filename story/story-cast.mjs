import {areas,species,toys,phases} from '../data.mjs';
import * as game from '../game.mjs';
import {
  getLang,
  pick,
  displayPetName,
  locSpeciesName,
  locSkill,
  locAttr,
  locToyName,
  locArea,
  locAreaName,
  locPhase,
  locObjectName,
  locEmotion,
  locSocialLabel,
  locPhenomenon
} from '../i18n/index.mjs';

/* ==========================================================================
   STORY CAST RESOLVER, TEMPLATE INTERPOLATOR & ENDING MONTAGE BUILDER
   (Ver.3.1.1 — YTL-010, YTL-011, YTL-014 fixes)
   - Tracks concrete individuals by `uid` (including evolved starter pets).
   - Correctly extracts Pet objects or integer UIDs for actual repair/research
     participants; falls back to common expression (never starter/leader) when
     an explicit repair actor cannot be identified.
   - Correctly reads Ver.3.0.2 relationship DTOs (`aUid`/`bUid`/`edge.affinity`)
     and persistent phenomenon events (`phenomenon:lab`, `phenomenon:region`)
     across both active ledger and lightweight archive.
   - Replay mode uses saved historical snapshots or verifiable historical records
     / common fallback — NEVER reconstructs past companions from live `g.party`.
   - Never fabricates friendships, memories, or party members.
   ========================================================================== */

export const PHENOMENON_EVENT_TYPES = Object.freeze([
  'phenomenon:lab',
  'phenomenon:region',
  'phenomenon:triggered'
]);

const PHENOMENON_NAME_BY_ID = Object.freeze({
  lab_starlight: '星屑の共鳴光',
  lab_harmony: '工房の小さな合唱',
  lab_crystal_glow: '結晶ランプのきらめき',
  lab_dream_mist: 'ゆめいろの微光',
  starfall: '星くずの降り注ぐ時間',
  pollen_glimmer: '砂糖花粉のきらめき',
  cloud_rainbow: '二重の虹の架け橋',
  crystal_resonance: '青晶の共鳴',
  singing_bubbles: '歌う泡の群れ',
  moonlight_bloom: '月光花の一斉開花',
  dream_carousel: '幻の回転木馬の光',
  dream_halo: '夢の光輪'
});

export function escapeStoryHtml(v) {
  return String(v ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

export function extractPetUid(candidate) {
  if (Number.isInteger(candidate)) return candidate;
  if (candidate && typeof candidate === 'object' && Number.isInteger(candidate.uid)) {
    return candidate.uid;
  }
  return null;
}

function summarizePet(p, g) {
  if (!p) return null;
  const sp = species[p.id];
  if (!sp) return null;
  const inParty = Boolean(g?.party?.includes(p.uid));
  const evolved = Array.isArray(p.history) && p.history.length > 0;
  return {
    uid: p.uid,
    id: p.id,
    name: p.name || sp.name,
    customName: p.customName === true,
    speciesName: sp.name,
    originalSpeciesId: evolved ? p.history[0] : p.id,
    originalSpeciesName: evolved ? (species[p.history[0]]?.name ?? sp.name) : sp.name,
    attr: sp.attr,
    skill: sp.skill,
    assetId: sp.assetId,
    inParty,
    evolved,
    level: game.level(p)
  };
}

function makeCommonActor(name = '仲間たち', skill = '探索能力') {
  return {
    uid: null,
    id: null,
    name,
    speciesName: 'トイメル',
    attr: null,
    skill,
    assetId: null,
    inParty: false,
    isCommonFallback: true
  };
}

export function findStarterPet(g) {
  if (!g?.pets?.length) return null;
  // YTL-019: In game.mjs, starter toy consumes serial=1 so the authentic first starter pet has uid===2 (or uid===1 in fixtures without starter toy).
  // Any second/later pet always has uid >= 3, so never falsely substitute a later same-species pet as the original first partner.
  const candidates = g.pets
    .filter(p => p.uid === 1 || p.uid === 2)
    .sort((a, b) => a.uid - b.uid);
  for (const p of candidates) {
    if (!g.starter || p.id === g.starter || (Array.isArray(p.history) && p.history[0] === g.starter)) {
      return p;
    }
  }
  return null;
}

export function resolveVerifiedInitialPartner(g, simStory = null, simEnabled = false) {
  const starterId = (typeof g?.starter === 'string' && species[g.starter]) ? g.starter : null;
  const starterSpec = starterId ? species[starterId] : null;

  // 1) Frozen live historical record of ch0_05_first_awakening
  const histStarter = g?.story?.eventHistory?.['ch0_05_first_awakening']?.cast?.starter;
  if (histStarter && !histStarter.isCommonFallback && histStarter.name) {
    const uidOk = histStarter.uid === 1 || histStarter.uid === 2 || histStarter.uid === null;
    const spOk = !starterId || histStarter.id === starterId || histStarter.originalSpeciesId === starterId;
    if (uidOk && spOk) {
      return {
        verified: true,
        uid: histStarter.uid ?? 2,
        id: histStarter.id || starterId,
        name: histStarter.name,
        speciesName: histStarter.speciesName || starterSpec?.name || histStarter.name,
        assetId: histStarter.assetId || starterSpec?.assetId || null,
        day: g?.story?.eventHistory?.['ch0_05_first_awakening']?.recordedAtDay ?? 1,
        isCommonFallback: false
      };
    }
  }

  // 2) Verified persistent sim pet:awakened event for official initial starter
  const simAwaken = findHistoricalAwakeningFromSim(simStory, simEnabled, starterId);
  if (simAwaken) {
    return {
      verified: true,
      uid: simAwaken.uid ?? 1,
      id: simAwaken.id,
      name: simAwaken.name,
      speciesName: simAwaken.speciesName,
      assetId: simAwaken.assetId,
      day: simAwaken.day ?? 1,
      isCommonFallback: false
    };
  }

  // 3) Live uid === 1 still in g.pets matching g.starter (or evolved from g.starter)
  const liveStarter = findStarterPet(g);
  if (liveStarter) {
    const sp = species[liveStarter.id];
    return {
      verified: true,
      uid: liveStarter.uid,
      id: liveStarter.id,
      name: liveStarter.name,
      speciesName: sp?.name || liveStarter.name,
      assetId: sp?.assetId || null,
      day: 1,
      isCommonFallback: false
    };
  }

  // 4) Unverifiable on legacy save: return common fallback with omitted portrait
  return {
    verified: false,
    uid: null,
    id: null,
    name: 'はじめの仲間',
    speciesName: 'トイメル',
    assetId: null,
    day: null,
    isCommonFallback: true
  };
}

/* --------------------------------------------------------------------------
   YTL-011: READ-ONLY VER.3.0.2 FRIENDSHIP & PHENOMENON ADAPTERS
   -------------------------------------------------------------------------- */

export function normalizeRelationshipRecord(rec, g, queryPetUid = null) {
  if (!rec || typeof rec !== 'object' || !Array.isArray(g?.pets)) return null;
  const edge = rec.edge && typeof rec.edge === 'object' ? rec.edge : null;

  let uidA = Number.isInteger(rec.aUid) ? rec.aUid
    : (Number.isInteger(rec.uidA) ? rec.uidA : (Number.isInteger(edge?.a) ? edge.a : null));
  let uidB = Number.isInteger(rec.bUid) ? rec.bUid
    : (Number.isInteger(rec.uidB) ? rec.uidB : (Number.isInteger(edge?.b) ? edge.b : null));

  if ((uidA === null || uidB === null) && Number.isInteger(queryPetUid) && Number.isInteger(rec.otherUid)) {
    uidA = queryPetUid;
    uidB = rec.otherUid;
  }
  if (!Number.isInteger(uidA) || !Number.isInteger(uidB) || uidA === uidB) return null;

  const pA = g.pets.find(p => p.uid === uidA);
  const pB = g.pets.find(p => p.uid === uidB);
  if (!pA || !pB) return null;

  const affinity = typeof edge?.affinity === 'number'
    ? edge.affinity
    : (typeof rec.affinity === 'number' ? rec.affinity : 0);

  const label = (typeof rec.label === 'string' && rec.label.trim())
    ? rec.label.trim()
    : '仲良しの仲間';

  return {
    uidA,
    uidB,
    petA: summarizePet(pA, g),
    petB: summarizePet(pB, g),
    label,
    affinity
  };
}

export function findBestFriendshipPair(g, simStory, simEnabled, {minAffinity = 55} = {}) {
  if (!simEnabled || !simStory?.queryRelationships || !Array.isArray(g?.pets)) return null;
  try {
    const rawEdges = simStory.queryRelationships(null, {minAffinity});
    if (!Array.isArray(rawEdges) || rawEdges.length === 0) return null;
    const normalized = rawEdges
      .map(rec => normalizeRelationshipRecord(rec, g, null))
      .filter(pair => pair && pair.petA && pair.petB && pair.affinity >= minAffinity);
    if (!normalized.length) return null;
    normalized.sort((a, b) => {
      if (b.affinity !== a.affinity) return b.affinity - a.affinity;
      if (a.uidA !== b.uidA) return a.uidA - b.uidA;
      return a.uidB - b.uidB;
    });
    return normalized[0];
  } catch {
    return null;
  }
}

export function findLatestVerifiedPhenomenon(simStory, simEnabled, g = null, options = {}) {
  if (!simEnabled || !simStory?.queryPersistentEvents) return null;
  const {allowLivePetLookup = true, maxSimTime = null} = options || {};
  try {
    const rawEvents = simStory.queryPersistentEvents({
      type: [...PHENOMENON_EVENT_TYPES],
      includeArchived: true
    });
    if (!Array.isArray(rawEvents) || rawEvents.length === 0) return null;

    // Prefer the most recent resolvable event (active or archived/recovered)
    for (let i = rawEvents.length - 1; i >= 0; i--) {
      const ev = rawEvents[i];
      if (!ev?.eventId) continue;
      const resolved = simStory.resolvePersistentEvent
        ? simStory.resolvePersistentEvent(ev.eventId)
        : {found: true, status: ev.isArchived ? 'archived' : 'active', event: ev};
      if (!resolved?.found) continue;
      const src = resolved.event || ev;
      if (typeof maxSimTime === 'number' && typeof src.simTime === 'number' && src.simTime > maxSimTime) {
        continue;
      }
      const phenomenonId = src.phenomenonId || null;
      const phenomenonName = src.outcome?.phenomenonName
        || (phenomenonId ? PHENOMENON_NAME_BY_ID[phenomenonId] : null)
        || null;
      const areaId = Number.isInteger(src.areaId) ? src.areaId : null;

      // Determine grounded participant asset if available (never read live g.pets during historical replay)
      let participantAssetId = null;
      if (Array.isArray(src.participants)) {
        for (const pt of src.participants) {
          const spId = pt?.speciesId || (allowLivePetLookup && Number.isInteger(pt?.uid) ? g?.pets?.find(x => x.uid === pt.uid)?.id : null);
          if (spId && species[spId]?.assetId) {
            participantAssetId = species[spId].assetId;
            break;
          }
        }
      }

      const rawSummary = typeof src.summary === 'string' && src.summary.trim() ? src.summary.trim() : '';
      let captionBody = rawSummary;
      if (!captionBody || captionBody.startsWith('旧セーブの記憶記録から復元された出来事')) {
        if (phenomenonName) {
          const placeLabel = Number.isInteger(areaId) && areas[areaId] ? areas[areaId].name : '星屑工房';
          captionBody = `${placeLabel}で特別な魔法現象「${phenomenonName}」が観測された。`;
        } else {
          captionBody = '仲間たちの行動と夢の環境が共鳴し、特別な魔法現象が観測された。';
        }
      } else if (!/[。！？!?]$/.test(captionBody)) {
        captionBody += '。';
      }

      return {
        eventId: src.eventId,
        type: src.type,
        status: resolved.status || (resolved.isArchived ? 'archived' : 'active'),
        areaId,
        phenomenonId,
        phenomenonName,
        summary: captionBody,
        participantAssetId
      };
    }
    return null;
  } catch {
    return null;
  }
}

/* --------------------------------------------------------------------------
   LIVE CAST RESOLVER (YTL-010 & YTL-011)
   -------------------------------------------------------------------------- */

function resolveExplicitActorPet(g, triggerPayload, resolvedAreaId, requireExplicitActor) {
  const candidates = [
    triggerPayload?.repairUserUid,
    triggerPayload?.choice?.pet,
    triggerPayload?.choice?.pets?.[0],
    triggerPayload?.choicePetUid
  ];

  const isRepairContext = Boolean(
    requireExplicitActor
    || triggerPayload?.result?.goal
    || triggerPayload?.result?.newGoal
  );

  if (isRepairContext) {
    if (g?.trip && (resolvedAreaId === null || g.trip.index === resolvedAreaId)) {
      candidates.push(g.trip.repairUser);
    }
    if (Number.isInteger(resolvedAreaId)) {
      const areaRec = g?.story?.areaHistory?.[String(resolvedAreaId)];
      if (areaRec?.repairUser) candidates.push(areaRec.repairUser);
    }
  }

  for (const cand of candidates) {
    const uid = extractPetUid(cand);
    if (uid !== null) {
      const pet = g?.pets?.find(p => p.uid === uid);
      if (pet) return summarizePet(pet, g);
    }
    // If areaHistory stored a pet snapshot whose uid no longer exists in g.pets, use snapshot fields cleanly
    if (cand && typeof cand === 'object' && typeof cand.name === 'string' && cand.name && !Number.isInteger(cand.uid)) {
      const sp = cand.id ? species[cand.id] : null;
      return {
        uid: null,
        id: cand.id ?? null,
        name: cand.name,
        speciesName: cand.speciesName || sp?.name || 'トイメル',
        attr: sp?.attr ?? null,
        skill: cand.skill || sp?.skill || '探索能力',
        assetId: cand.assetId || sp?.assetId || null,
        inParty: false
      };
    }
  }
  return null;
}

export function resolveStoryCast(g, options = {}) {
  const {
    simStory = null,
    simEnabled = false,
    areaId = null,
    preferredSkills = [],
    triggerPayload = null,
    requireExplicitActor = false
  } = options;

  const starterPet = findStarterPet(g);
  const starterInfo = summarizePet(starterPet, g);

  const partyPets = (g?.party ?? [])
    .map(uid => g?.pets?.find(p => p.uid === uid))
    .filter(Boolean)
    .map(p => summarizePet(p, g))
    .filter(Boolean);

  const leaderInfo = partyPets[0] ?? starterInfo ?? null;
  const resolvedAreaId = Number.isInteger(areaId) ? areaId : (g?.trip?.index ?? null);

  // Resolve helper for a research/repair skill (YTL-010):
  // 1) Explicit actor from explore choice (Pet object or UID) / trip.repairUser / areaHistory.repairUser
  // 2) If requireExplicitActor (provisional/confirmed repair) and no actor can be identified:
  //    use common expression ('仲間たち', assetId: null) — NEVER substitute starter/leader!
  // 3) Otherwise (general exploration): match party member -> owned pet -> leader fallback
  let helperInfo = resolveExplicitActorPet(g, triggerPayload, resolvedAreaId, requireExplicitActor);
  if (!helperInfo && requireExplicitActor) {
    helperInfo = makeCommonActor('仲間たち', preferredSkills[0] || '探索能力');
  }
  if (!helperInfo && Array.isArray(preferredSkills) && preferredSkills.length > 0) {
    helperInfo = partyPets.find(p => preferredSkills.includes(p.skill)) ?? null;
    if (!helperInfo && g?.pets?.length) {
      const owned = g.pets.find(p => preferredSkills.includes(species[p.id]?.skill));
      if (owned) helperInfo = summarizePet(owned, g);
    }
  }
  if (!helperInfo) {
    helperInfo = leaderInfo ?? makeCommonActor('仲間たち', '探索能力');
  }

  // Secondary companion (distinct from helper/leader if present in party)
  const companionInfo = partyPets.find(p => p.uid !== (helperInfo?.uid ?? -1))
    ?? partyPets.find(p => p.uid !== (leaderInfo?.uid ?? -1))
    ?? null;

  // Friendship pair (strictly read-only from Ver.3.0.2 simStory, never fabricated — YTL-011)
  const friendPair = findBestFriendshipPair(g, simStory, simEnabled, {minAffinity: 55});

  // Wild species context
  const areaObj = Number.isInteger(resolvedAreaId) ? areas[resolvedAreaId] : null;
  let wildSpeciesId = triggerPayload?.result?.observed ?? null;
  if (!wildSpeciesId && areaObj?.nodes?.wild?.observationSpecies?.length) {
    const observedInRegion = g?.regions?.[resolvedAreaId]?.wild ?? [];
    wildSpeciesId = observedInRegion[0] ?? areaObj.nodes.wild.observationSpecies[0];
  }
  const wildObj = wildSpeciesId && species[wildSpeciesId]
    ? {id: wildSpeciesId, name: species[wildSpeciesId].name, assetId: species[wildSpeciesId].assetId, skill: species[wildSpeciesId].skill}
    : null;

  // Active regional phenomenon (strictly real if sim enabled)
  let activePhenomenon = null;
  if (simEnabled && simStory?.getActivePhenomena && Number.isInteger(resolvedAreaId)) {
    try {
      const list = simStory.getActivePhenomena();
      const found = Array.isArray(list) ? list.find(p => p.areaId === resolvedAreaId) : null;
      if (found) activePhenomenon = {id: found.defId || found.id, name: found.name};
    } catch {
      activePhenomenon = null;
    }
  }

  // Ver.3.2 Focus pet (individual / species / bond / daily stories)
  const focusUid = Number.isInteger(triggerPayload?.focusPetUid) ? triggerPayload.focusPetUid : null;
  let focusPetObj = focusUid !== null ? (g?.pets?.find(p => p.uid === focusUid) ?? null) : null;
  if (!focusPetObj && typeof triggerPayload?.focusSpeciesId === 'string') {
    focusPetObj = g?.pets?.find(p => p.id === triggerPayload.focusSpeciesId) ?? null;
  }
  let focusInfo = focusPetObj ? summarizePet(focusPetObj, g) : null;
  if (focusInfo && focusPetObj) {
    focusInfo = {
      ...focusInfo,
      bond: focusPetObj.bond ?? 0,
      isFused: focusPetObj.id === 'fusea' || focusPetObj.id === 'fuseb',
      moodLabel: triggerPayload?.focusMoodLabel ?? 'おだやか',
      dominantTrait: triggerPayload?.focusDominantTrait ?? '',
      favoriteObjName: triggerPayload?.focusFavoriteObjName ?? '星屑工房の窓辺'
    };
  }

  // Ver.3.2 Focus friendship pair (strictly from real sim pair passed via triggerPayload or friendPair)
  let pairInfo = null;
  if (triggerPayload?.focusPair && Number.isInteger(triggerPayload.focusPair.uidA) && Number.isInteger(triggerPayload.focusPair.uidB)) {
    const pA = g?.pets?.find(p => p.uid === triggerPayload.focusPair.uidA);
    const pB = g?.pets?.find(p => p.uid === triggerPayload.focusPair.uidB);
    if (pA && pB) {
      pairInfo = {
        uidA: pA.uid,
        uidB: pB.uid,
        petA: summarizePet(pA, g),
        petB: summarizePet(pB, g),
        label: triggerPayload.focusPair.label || '仲良しの仲間',
        affinity: typeof triggerPayload.focusPair.affinity === 'number' ? triggerPayload.focusPair.affinity : 0,
        sharedPlay: triggerPayload.focusPair.sharedPlay ?? 0,
        sharedTrips: triggerPayload.focusPair.sharedTrips ?? 0
      };
    }
  } else if (friendPair) {
    pairInfo = friendPair;
  }

  // Ver.3.2 Emergent grounded narrative context (deterministic narrator payload, never fabricated)
  const emergentInfo = triggerPayload?.emergentContext && typeof triggerPayload.emergentContext === 'object'
    ? {...triggerPayload.emergentContext}
    : null;

  const starterId = g?.starter ?? starterInfo?.originalSpeciesId ?? 'por';
  const starterSpec = species[starterId] ?? species.por;
  const starterToy = toys[starterSpec.toy];

  return {
    starterId,
    starter: starterInfo ?? {
      uid: null,
      id: starterSpec.id,
      name: starterSpec.name,
      speciesName: starterSpec.name,
      originalSpeciesId: starterSpec.id,
      originalSpeciesName: starterSpec.name,
      attr: starterSpec.attr,
      skill: starterSpec.skill,
      assetId: starterSpec.assetId,
      inParty: false,
      evolved: false,
      level: 1
    },
    starterToy: starterToy ? {id: starterToy.id, name: starterToy.name, assetId: starterToy.assetId} : {id: 'rabbit', name: 'ぬいぐるみ', assetId: 'toy-rabbit'},
    leader: leaderInfo ?? makeCommonActor('仲間', starterSpec.skill),
    helper: helperInfo,
    companion: companionInfo,
    focus: focusInfo ?? leaderInfo ?? makeCommonActor('仲間', starterSpec.skill),
    pair: pairInfo,
    emergent: emergentInfo,
    party: partyPets,
    partyNames: partyPets.length ? partyPets.map(p => p.name).join('と') : '仲間たち',
    friendPair: pairInfo ?? friendPair,
    wild: wildObj,
    activePhenomenon,
    area: areaObj ? {id: areaObj.id, name: areaObj.name, goal: areaObj.goal, aff: areaObj.aff} : null,
    day: g ? game.day(g) : 1,
    phaseName: g ? phases[g.trip ? g.trip.phase : game.phase(g)] : '昼',
    petCount: g?.pets?.length ?? 0,
    doneCount: g?.done?.length ?? 0
  };
}

export function buildCompactAlbumCast(cast) {
  if (!cast || typeof cast !== 'object') return null;
  const slimActor = (a) => {
    if (!a || typeof a !== 'object') return null;
    return {
      uid: Number.isInteger(a.uid) ? a.uid : null,
      id: a.id ?? null,
      name: a.name ?? '',
      speciesName: a.speciesName ?? '',
      originalSpeciesId: a.originalSpeciesId ?? a.id ?? null,
      originalSpeciesName: a.originalSpeciesName ?? a.speciesName ?? '',
      attr: a.attr ?? null,
      skill: a.skill ?? null,
      assetId: a.assetId ?? null,
      evolved: Boolean(a.evolved),
      isCommonFallback: Boolean(a.isCommonFallback),
      moodLabel: a.moodLabel ?? undefined,
      favoriteObjName: a.favoriteObjName ?? undefined
    };
  };
  return {
    starterId: cast.starterId ?? 'por',
    starter: slimActor(cast.starter),
    starterToy: cast.starterToy ? {id: cast.starterToy.id, name: cast.starterToy.name, assetId: cast.starterToy.assetId} : null,
    leader: slimActor(cast.leader),
    helper: slimActor(cast.helper),
    companion: slimActor(cast.companion),
    focus: slimActor(cast.focus),
    pair: cast.pair ? {
      uidA: cast.pair.uidA ?? null,
      uidB: cast.pair.uidB ?? null,
      petA: slimActor(cast.pair.petA),
      petB: slimActor(cast.pair.petB),
      label: cast.pair.label ?? '',
      affinity: typeof cast.pair.affinity === 'number' ? Math.round(cast.pair.affinity) : 0
    } : null,
    friendPair: cast.friendPair ? {
      uidA: cast.friendPair.uidA ?? null,
      uidB: cast.friendPair.uidB ?? null,
      petA: slimActor(cast.friendPair.petA),
      petB: slimActor(cast.friendPair.petB),
      label: cast.friendPair.label ?? '',
      affinity: typeof cast.friendPair.affinity === 'number' ? Math.round(cast.friendPair.affinity) : 0
    } : null,
    emergent: cast.emergent ? {...cast.emergent} : null,
    wild: cast.wild ? {id: cast.wild.id, name: cast.wild.name, assetId: cast.wild.assetId, skill: cast.wild.skill} : null,
    activePhenomenon: cast.activePhenomenon ? {id: cast.activePhenomenon.id, name: cast.activePhenomenon.name} : null,
    area: cast.area ? {id: cast.area.id, name: cast.area.name, goal: cast.area.goal, aff: cast.area.aff} : null,
    partyNames: cast.partyNames ?? '仲間たち',
    day: cast.day ?? null,
    phaseName: cast.phaseName ?? '昼'
  };
}

/* --------------------------------------------------------------------------
   HISTORICAL REPLAY CAST BUILDER (YTL-014)
   - Priority 1: Saved `g.story.eventHistory[eventId].cast` (immune to later
     party swaps, renames, evolutions, and save/reload).
   - Priority 2: Saved `g.story.areaHistory[areaId]` (historical repairUser / party).
   - Priority 3: Verifiable Ver.3.0.2 `region:restored` persistent event
     `participants` (using recorded participant snapshot fields, NEVER live `g.party`).
   - Priority 4: Common historical fallback (`仲間たち`, `assetId: null`) — NEVER
     substitutes current `g.party`!
   -------------------------------------------------------------------------- */

function findHistoricalAreaRestoredEvent(simStory, simEnabled, areaId) {
  if (!simEnabled || !simStory?.queryPersistentEvents || !Number.isInteger(areaId)) return null;
  try {
    const evs = simStory.queryPersistentEvents({
      type: 'region:restored',
      areaId,
      includeArchived: true
    });
    return Array.isArray(evs) && evs.length ? evs[0] : null;
  } catch {
    return null;
  }
}

function getHistoricalParticipantsFromSim(simStory, simEnabled, areaId) {
  const ev = findHistoricalAreaRestoredEvent(simStory, simEnabled, areaId);
  if (!ev || !Array.isArray(ev.participants) || !ev.participants.length) return [];
  const out = [];
  for (const pt of ev.participants) {
    if (!pt || typeof pt !== 'object') continue;
    const sp = pt.speciesId ? species[pt.speciesId] : null;
    const name = typeof pt.name === 'string' && pt.name.trim() ? pt.name.trim() : (sp?.name ?? null);
    if (!name) continue;
    out.push({
      uid: Number.isInteger(pt.uid) ? pt.uid : null,
      id: pt.speciesId || null,
      name,
      speciesName: sp?.name || name,
      attr: sp?.attr || null,
      skill: sp?.skill || null,
      assetId: sp?.assetId || null,
      inParty: false
    });
  }
  return out;
}

function findHistoricalAwakeningFromSim(simStory, simEnabled, starterId = null) {
  // YTL-019: Must verify against official initial starter species — NEVER pick an unrelated later pet!
  if (!simEnabled || !simStory?.queryPersistentEvents || !starterId || !species[starterId]) return null;
  try {
    const evs = simStory.queryPersistentEvents({
      type: 'pet:awakened',
      includeArchived: true
    });
    if (!Array.isArray(evs) || !evs.length) return null;

    // Sort chronologically (earliest first) so a later unrelated awakening cannot masquerade as first awakening
    const sorted = [...evs].sort((a, b) => {
      const ta = typeof a?.simTime === 'number' ? a.simTime : Number.POSITIVE_INFINITY;
      const tb = typeof b?.simTime === 'number' ? b.simTime : Number.POSITIVE_INFINITY;
      if (ta !== tb) return ta - tb;
      const da = typeof a?.day === 'number' ? a.day : Number.POSITIVE_INFINITY;
      const db = typeof b?.day === 'number' ? b.day : Number.POSITIVE_INFINITY;
      return da - db;
    });

    const earliest = sorted[0];
    if (!earliest) return null;
    const pt = Array.isArray(earliest.participants) ? earliest.participants[0] : null;
    const spId = pt?.speciesId || earliest.outcome?.speciesId || null;

    // Earliest awakening species MUST match official initial starter species
    if (spId !== starterId || !species[spId]) return null;

    // Guard against missing initial record where a later same-species pet (uid >= 3) was awakened
    const isInitialUid = pt?.uid === 1 || pt?.uid === 2;
    const isMarkedStarter = earliest.outcome?.isStarter === true || isInitialUid;
    if (Number.isInteger(pt?.uid) && !isInitialUid && earliest.outcome?.isStarter !== true) {
      return null;
    }
    if ((typeof earliest.day !== 'number' || earliest.day > 1) && !isMarkedStarter) {
      return null;
    }

    const sp = species[spId];
    const recordedName = (typeof pt?.name === 'string' && pt.name.trim()) ? pt.name.trim() : sp.name;
    return {
      eventId: earliest.eventId || null,
      uid: Number.isInteger(pt?.uid) ? pt.uid : null,
      id: sp.id,
      name: recordedName,
      speciesName: sp.name,
      originalSpeciesId: sp.id,
      originalSpeciesName: sp.name,
      attr: sp.attr,
      skill: sp.skill,
      assetId: sp.assetId,
      day: typeof earliest.day === 'number' ? earliest.day : 1,
      inParty: false,
      evolved: false,
      level: 1
    };
  } catch {
    return null;
  }
}

function findHistoricalEvolutionOrFusionFromSim(simStory, simEnabled, maxSimTime) {
  if (!simEnabled || !simStory?.queryPersistentEvents || typeof maxSimTime !== 'number') return null;
  try {
    const fused = simStory.queryPersistentEvents({type: 'pet:fused', includeArchived: true}) || [];
    const validFused = fused.find(e => typeof e.simTime === 'number' && e.simTime <= maxSimTime && e.participants?.[0]?.speciesId && species[e.participants[0].speciesId]);
    if (validFused) {
      const pt = validFused.participants[0];
      const sp = species[pt.speciesId];
      return {
        kind: 'fusion',
        eventId: validFused.eventId || null,
        name: (typeof pt.name === 'string' && pt.name.trim()) ? pt.name.trim() : sp.name,
        speciesName: sp.name,
        assetId: sp.assetId
      };
    }
    const evolved = simStory.queryPersistentEvents({type: 'pet:evolved', includeArchived: true}) || [];
    const validEvo = evolved.find(e => typeof e.simTime === 'number' && e.simTime <= maxSimTime && e.participants?.[0]?.speciesId && species[e.participants[0].speciesId]);
    if (validEvo) {
      const pt = validEvo.participants[0];
      const sp = species[pt.speciesId];
      return {
        kind: 'evolution',
        eventId: validEvo.eventId || null,
        name: (typeof pt.name === 'string' && pt.name.trim()) ? pt.name.trim() : sp.name,
        speciesName: sp.name,
        assetId: sp.assetId
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function buildHistoricalReplayCast(g, ev, {simStory = null, simEnabled = false} = {}) {
  // 1) Exact saved historical snapshot from live completion (Ver.3.1.1+ records — unchanged)
  const savedHist = g?.story?.eventHistory?.[ev?.id]?.cast;
  if (savedHist && typeof savedHist === 'object') {
    try {
      return JSON.parse(JSON.stringify(savedHist));
    } catch {}
  }

  // 2) Legacy save without eventHistory: NEVER read current live `g.pets`, `g.party`, or live `g.sim.social`!
  //    Only use verifiable historical records (`areaHistory`, immutable `g.starter` at Ch.0 awakening,
  //    or recorded Ver.3.0.2 persistent event participant snapshots); otherwise use common expression
  //    and omit pet portraits (`assetId: null`).
  const starterId = (typeof g?.starter === 'string' && species[g.starter]) ? g.starter : null;
  const starterSpec = starterId ? species[starterId] : null;
  const starterToy = starterSpec ? toys[starterSpec.toy] : null;

  const isPrologueOrStarterFocused = ev?.chapterId === 'ch0';
  let historicalStarter = null;

  if (isPrologueOrStarterFocused) {
    // YTL-019: Only use verified historical `pet:awakened` record matching official `g.starter`.
    // When missing or unmatched, fall back to common expression ('はじめの仲間') with omitted portrait (`assetId: null`).
    historicalStarter = findHistoricalAwakeningFromSim(simStory, simEnabled, starterId);
  }

  if (!historicalStarter) {
    historicalStarter = {
      uid: null,
      id: null,
      name: 'はじめの仲間',
      speciesName: 'トイメル',
      originalSpeciesId: starterSpec?.id ?? null,
      originalSpeciesName: starterSpec?.name ?? 'トイメル',
      attr: starterSpec?.attr ?? null,
      skill: starterSpec?.skill ?? '探索能力',
      assetId: null,
      inParty: false,
      evolved: false,
      level: 1,
      isCommonFallback: true
    };
  }

  const resolvedAreaId = Number.isInteger(ev?.areaId) ? ev.areaId : null;
  const areaObj = Number.isInteger(resolvedAreaId) ? areas[resolvedAreaId] : null;

  const areaHist = Number.isInteger(resolvedAreaId) ? g?.story?.areaHistory?.[String(resolvedAreaId)] : null;
  const simAreaEv = Number.isInteger(resolvedAreaId) ? findHistoricalAreaRestoredEvent(simStory, simEnabled, resolvedAreaId) : null;
  let historicalParty = Array.isArray(areaHist?.party) && areaHist.party.length
    ? areaHist.party.map(p => ({...p, inParty: false}))
    : [];

  if (!historicalParty.length && Number.isInteger(resolvedAreaId)) {
    historicalParty = getHistoricalParticipantsFromSim(simStory, simEnabled, resolvedAreaId);
  }

  const historicalRepairActor = areaHist?.repairUser
    ? {...areaHist.repairUser, inParty: false}
    : null;

  const leaderInfo = historicalParty[0]
    ?? (isPrologueOrStarterFocused ? historicalStarter : makeCommonActor('仲間たち', '探索能力'));

  const isRepairEvent = Boolean(ev?.conditions?.justRepairedProvisional);
  const helperInfo = historicalRepairActor
    ?? (isRepairEvent
      ? makeCommonActor('仲間たち', ev?.preferredSkills?.[0] || '探索能力')
      : (historicalParty[0] ?? makeCommonActor('仲間たち', ev?.preferredSkills?.[0] || '探索能力')));

  const companionInfo = historicalParty.find(p => p.uid !== (helperInfo?.uid ?? -1))
    ?? historicalParty[1]
    ?? null;

  // Wild species context (canonical area species — never depends on live pet renames/evolutions)
  let wildSpeciesId = null;
  if (areaObj?.nodes?.wild?.observationSpecies?.length) {
    const observedInRegion = g?.regions?.[resolvedAreaId]?.wild ?? [];
    wildSpeciesId = observedInRegion[0] ?? areaObj.nodes.wild.observationSpecies[0];
  }
  const wildObj = wildSpeciesId && species[wildSpeciesId]
    ? {id: wildSpeciesId, name: species[wildSpeciesId].name, assetId: species[wildSpeciesId].assetId, skill: species[wildSpeciesId].skill}
    : null;

  return {
    starterId: starterId ?? 'por',
    starter: historicalStarter,
    starterToy: starterToy ? {id: starterToy.id, name: starterToy.name, assetId: starterToy.assetId} : {id: 'rabbit', name: 'ぬいぐるみ', assetId: 'toy-rabbit'},
    leader: leaderInfo,
    helper: helperInfo,
    companion: companionInfo,
    party: historicalParty,
    partyNames: historicalParty.length ? historicalParty.map(p => p.name).join('と') : '仲間たち',
    friendPair: null,
    wild: wildObj,
    activePhenomenon: null,
    area: areaObj ? {id: areaObj.id, name: areaObj.name, goal: areaObj.goal, aff: areaObj.aff} : null,
    day: areaHist?.restoredAtDay ?? (Number.isInteger(simAreaEv?.day) ? simAreaEv.day : null),
    phaseName: '昼',
    petCount: null,
    doneCount: null,
    isHistoricalFallback: !historicalParty.length && !historicalRepairActor
  };
}

const COMMON_ACTOR_BY_LANG = Object.freeze({
  en: Object.freeze({
    '仲間たち': 'Companions',
    '仲間': 'Companion',
    'はじめの仲間': 'First Companion',
    '探索能力': 'Exploration Ability',
    'トイメル': 'Toymel',
    '星屑工房の窓辺': 'Stardust Workshop Window'
  }),
  es: Object.freeze({
    '仲間たち': 'Compañeros',
    '仲間': 'Compañero',
    'はじめの仲間': 'Primer compañero',
    '探索能力': 'Habilidad de exploración',
    'トイメル': 'Toymel',
    '星屑工房の窓辺': 'Ventana del Taller Estelar'
  }),
  'pt-BR': Object.freeze({
    '仲間たち': 'Companheiros',
    '仲間': 'Companheiro',
    'はじめの仲間': 'Primeiro companheiro',
    '探索能力': 'Habilidade de exploração',
    'トイメル': 'Toymel',
    '星屑工房の窓辺': 'Janela da Oficina Estelar'
  }),
  'zh-TW': Object.freeze({
    '仲間たち': '夥伴們',
    '仲間': '夥伴',
    'はじめの仲間': '最初的夥伴',
    '探索能力': '探索能力',
    'トイメル': '托伊梅爾',
    '星屑工房の窓辺': '星屑工房的窗邊'
  }),
  'ko-KR': Object.freeze({
    '仲間たち': '동료들',
    '仲間': '동료',
    'はじめの仲間': '첫 번째 동료',
    '探索能力': '탐색 능력',
    'トイメル': '토이멜',
    '星屑工房の窓辺': '별가루 공방의 창가'
  })
});

function localizeActor(actor, lang) {
  if (!actor || typeof actor !== 'object') return actor;
  if (lang === 'ja') return actor;
  const common = COMMON_ACTOR_BY_LANG[lang] || COMMON_ACTOR_BY_LANG.en;
  const isFallback = Boolean(actor.isCommonFallback);
  const name = isFallback
    ? (common[actor.name] || actor.name || common['仲間たち'])
    : displayPetName({id: actor.id, name: actor.name, customName: actor.customName}, lang);
  const speciesName = actor.id && species[actor.id]
    ? locSpeciesName(actor.id, lang)
    : (common[actor.speciesName] || actor.speciesName || (lang === 'ko-KR' ? '토이멜' : lang === 'zh-TW' ? '托伊梅爾' : 'Toymel'));
  const originalSpeciesName = actor.originalSpeciesId && species[actor.originalSpeciesId]
    ? locSpeciesName(actor.originalSpeciesId, lang)
    : (common[actor.originalSpeciesName] || actor.originalSpeciesName || speciesName);
  const skill = actor.skill
    ? (common[actor.skill] || locSkill(actor.skill, lang))
    : actor.skill;
  const attr = actor.attr ? locAttr(actor.attr, lang) : actor.attr;
  const moodLabel = actor.moodLabel ? locEmotion(actor.moodLabel, lang) : actor.moodLabel;
  const favoriteObjName = actor.favoriteObjName
    ? (common[actor.favoriteObjName] || locObjectName(actor.favoriteObjName, lang))
    : actor.favoriteObjName;
  return {
    ...actor,
    name,
    speciesName,
    originalSpeciesName,
    skill,
    attr,
    moodLabel,
    favoriteObjName
  };
}

function localizePairObj(pair, lang) {
  if (!pair || typeof pair !== 'object') return pair;
  if (lang === 'ja') return pair;
  const closeFallback = pick('仲良しの仲間', 'Close Friends', 'Buenos amigos', 'Bons amigos', '要好的夥伴', '다정한 동료', lang);
  return {
    ...pair,
    petA: localizeActor(pair.petA, lang),
    petB: localizeActor(pair.petB, lang),
    label: pair.label === '仲良しの仲間' ? closeFallback : locSocialLabel(pair.label, lang)
  };
}

export function localizeCastForLang(cast, lang = getLang()) {
  if (!cast || typeof cast !== 'object') return cast;
  if (lang === 'ja') return cast;
  const common = COMMON_ACTOR_BY_LANG[lang] || COMMON_ACTOR_BY_LANG.en;
  const conj = lang === 'ko-KR' ? ', ' : lang === 'zh-TW' ? '與' : lang === 'en' ? ' and ' : (lang === 'es' ? ' y ' : ' e ');
  const P = (ja, en, es, pt, zh, ko) => pick(ja, en, es, pt, zh, ko, lang);

  const party = Array.isArray(cast.party) ? cast.party.map(p => localizeActor(p, lang)) : cast.party;
  const partyNames = Array.isArray(party) && party.length
    ? party.map(p => p.name).join(conj)
    : (common[cast.partyNames] || (cast.partyNames ? cast.partyNames.split('と').map(n => displayPetName(n, lang)).join(conj) : common['仲間たち']));

  const areaObj = cast.area && Number.isInteger(cast.area.id)
    ? (() => {
        const la = locArea(cast.area.id, lang);
        return {
          ...cast.area,
          name: la?.name || cast.area.name,
          goal: la?.goal || cast.area.goal,
          aff: locAttr(cast.area.aff, lang)
        };
      })()
    : cast.area;

  const starterToy = cast.starterToy
    ? {
        ...cast.starterToy,
        name: cast.starterToy.id && toys[cast.starterToy.id]
          ? locToyName(cast.starterToy.id, lang)
          : (cast.starterToy.name === 'ぬいぐるみ' ? P('ぬいぐるみ', 'Plush Toy', 'Peluche', 'Pelúcia', '絨毛玩偶', '봉제 인형') : cast.starterToy.name)
      }
    : cast.starterToy;

  const wild = cast.wild
    ? {
        ...cast.wild,
        name: cast.wild.id && species[cast.wild.id] ? locSpeciesName(cast.wild.id, lang) : cast.wild.name,
        skill: cast.wild.skill ? locSkill(cast.wild.skill, lang) : cast.wild.skill
      }
    : cast.wild;

  const activePhenomenon = cast.activePhenomenon
    ? {
        ...cast.activePhenomenon,
        name: cast.activePhenomenon.id
          ? (locPhenomenon({id: cast.activePhenomenon.id, name: cast.activePhenomenon.name}, lang)?.name || cast.activePhenomenon.name)
          : cast.activePhenomenon.name
      }
    : cast.activePhenomenon;

  let emergent = cast.emergent;
  if (emergent && typeof emergent === 'object') {
    const langFields = emergent[lang] || null;
    if (langFields) {
      emergent = {
        ...emergent,
        ...langFields
      };
    } else {
      const wsName = P('星屑工房', 'Stardust Workshop', 'Taller Estelar', 'Oficina Estelar', '星屑工房', '별가루 공방');
      const dreamRes = P('夢の共鳴', 'Dream Resonance', 'Resonancia de Sueños', 'Ressonância de Sonhos', '夢之共鳴', '꿈의 공명');
      const pName = Number.isInteger(emergent.areaId)
        ? locAreaName(emergent.areaId, lang)
        : (emergent.placeName === '星屑工房' ? wsName : emergent.placeName);
      const phName = emergent.phenomenonId
        ? (locPhenomenon({id: emergent.phenomenonId, name: emergent.phenomenonName}, lang)?.name || emergent.phenomenonName)
        : (emergent.phenomenonName === '夢の共鳴' ? dreamRes : emergent.phenomenonName);
      const actors = Array.isArray(emergent.participants) && emergent.participants.length
        ? emergent.participants.map(p => displayPetName({id: p.id, name: p.name}, lang)).join(conj)
        : (common[emergent.actorNames] || common['仲間たち']);
      emergent = {
        ...emergent,
        placeName: pName || wsName,
        phenomenonName: phName || dreamRes,
        actorNames: actors,
        leadLine: P(
          emergent.leadLine || '',
          `In the unfolding days of the workshop and Yumelia, a memorable moment took shape beside ${actors}.`,
          `En los días compartidos entre el taller y Yumelia, nació un instante memorable junto a ${actors}.`,
          `Nos dias compartilhados entre a oficina e Yumelia, surgiu um momento memorável ao lado de ${actors}.`,
          `在星屑工房與夢莉亞共同度過的日子裡，與${actors}相伴的難忘瞬間悄然誕生了。`,
          `별가루 공방과 유메리아를 오가는 나날 속에서 ${actors} 곁에 잊지 못할 순간이 피어났다.`
        ),
        causeLine: P(
          emergent.causeLine || '',
          'Everyday moments in the workshop and out on the trail gently linked together to bring this about.',
          'Los pequeños momentos en el taller y en el camino se entrelazaron con suavidad hasta dar lugar a esto.',
          'Os pequenos momentos na oficina e nas trilhas se entrelaçaram com delicadeza até criar isso.',
          '工房與旅途中的日常點滴悄然串連，溫柔地促成了這段際遇。',
          '공방과 여행길에서 나누었던 일상의 작은 순간들이 부드럽게 이어져 이 장면이 태어났다.'
        ),
        toneLine: P(
          emergent.toneLine || '',
          'Living each day freely is what weaves the truest stories.',
          'Vivir cada día con libertad es lo que teje las historias más verdaderas.',
          'Viver cada dia com liberdade é o que tece as histórias mais verdadeiras.',
          '自由自在地活在每一天之中，才能編織出最真實的物語。',
          '매일을 자유롭게 살아가는 그 자체가 가장 진실한 이야기를 엮어 가는구나.'
        ),
        summary: phName
          ? P(
              emergent.summary || '',
              `The magical phenomenon “${phName}” was observed in ${pName || wsName}.`,
              `Se observó el fenómeno mágico «${phName}» en ${pName || wsName}.`,
              `O fenômeno mágico “${phName}” foi observado em ${pName || wsName}.`,
              `在${pName || wsName}觀測到了魔法現象「${phName}」。`,
              `${pName || wsName}에서 마법 현상 「${phName}」이(가) 관측되었다.`
            )
          : P(
              emergent.summary || '',
              `An unforgettable moment unfolded in ${pName || wsName}.`,
              `Un instante inolvidable tuvo lugar en ${pName || wsName}.`,
              `Um momento inesquecível aconteceu em ${pName || wsName}.`,
              `在${pName || wsName}留下了一段令人難忘的時光。`,
              `${pName || wsName}에서 잊지 못할 한때가 펼쳐졌다.`
            )
      };
    }
  }

  return {
    ...cast,
    starter: localizeActor(cast.starter, lang),
    starterToy,
    leader: localizeActor(cast.leader, lang),
    helper: localizeActor(cast.helper, lang),
    companion: localizeActor(cast.companion, lang),
    focus: localizeActor(cast.focus, lang),
    pair: localizePairObj(cast.pair, lang),
    friendPair: localizePairObj(cast.friendPair, lang),
    emergent,
    party,
    partyNames,
    wild,
    activePhenomenon,
    area: areaObj,
    phaseName: locPhase(cast.phaseName, lang)
  };
}

export function interpolateText(template, cast) {
  if (typeof template !== 'string') return '';
  return template.replace(/\{\{([a-zA-Z0-9_.]+)\}\}/g, (_, path) => {
    const parts = path.split('.');
    let cur = cast;
    for (const part of parts) {
      if (cur && typeof cur === 'object' && Object.hasOwn(cur, part)) {
        cur = cur[part];
      } else {
        cur = undefined;
        break;
      }
    }
    if (cur === undefined || cur === null || cur === '') {
      if (path.includes('name')) return pick('仲間', 'Companion', 'Compañero', 'Companheiro', '夥伴', '동료');
      if (path.includes('skill')) return pick('能力', 'Ability', 'Habilidad', 'Habilidade', '能力', '능력');
      if (path.includes('area')) return pick('夢の世界', 'Yumelia', 'Yumelia', 'Yumelia', '夢莉亞', '유메리아');
      return '';
    }
    return String(cur);
  });
}

/* ==========================================================================
   ENDING MEMORY MONTAGE BUILDER (Ver.3.1.2 — YTL-011 & YTL-014)
   - Strictly grounded in actual formal progress & verified Ver.3.0.2 events.
   - Always succeeds cleanly even with simEnabled=false or legacy saves.
   - When `isHistoricalReplay: true` (e.g. legacy cleared save without saved
     endingSnapshot), NEVER reads live `g.pets`, live `g.party`, or live
     `g.sim.social` — uses only verifiable historical records or common
     expressions with omitted pet portraits (`petAsset: null`).
   ========================================================================== */

export function buildEndingMemoryMontage(g, simStory = null, simEnabled = false, options = {}) {
  const {isHistoricalReplay = false} = options || {};
  const cards = [];

  if (isHistoricalReplay) {
    // ----------------------------------------------------------------------
    // STRICT HISTORICAL REPLAY MODE FOR LEGACY SAVES (NO LIVE g.pets READS!)
    // ----------------------------------------------------------------------
    const starterId = (typeof g?.starter === 'string' && species[g.starter]) ? g.starter : null;
    const starterSpec = starterId ? species[starterId] : null;
    const area5Ev = findHistoricalAreaRestoredEvent(simStory, simEnabled, 5);
    const maxSimTime = typeof area5Ev?.simTime === 'number' ? area5Ev.simTime : null;

    // 1) First Awakening (YTL-019: verified initial `pet:awakened` matching official starter -> common fallback with omitted portrait)
    const awakenHist = findHistoricalAwakeningFromSim(simStory, simEnabled, starterId);
    if (awakenHist) {
      cards.push({
        id: 'mem_first_awakening',
        kind: 'awakening',
        title: 'はじめての目覚め',
        caption: `星屑工房の研究台で最初に目を覚ました${awakenHist.name}（${awakenHist.speciesName}）。あの小さな瞬きが、すべての旅のはじまりだった。`,
        bgAsset: 'scene-lab',
        petAsset: awakenHist.assetId,
        sourceEventId: awakenHist.eventId,
        groundedIn: 'persistent_event'
      });
    } else {
      cards.push({
        id: 'mem_first_awakening',
        kind: 'awakening',
        title: 'はじめての目覚め',
        caption: '星屑工房の研究台で、眠っていた最初の玩具がそっと目を覚ました。あの小さな瞬きが、すべての旅のはじまりだった。',
        bgAsset: 'scene-lab',
        petAsset: null,
        sourceEventId: null,
        groundedIn: 'historical_fallback'
      });
    }

    // 2) First Forest Restoration / Regional Journey
    const restoredCount = g?.done?.length ?? 0;
    const forestEv = findHistoricalAreaRestoredEvent(simStory, simEnabled, 0);
    const forestEventId = forestEv?.eventId ?? null;
    const forestHistAsset = g?.story?.areaHistory?.['0']?.party?.[0]?.assetId
      ?? getHistoricalParticipantsFromSim(simStory, simEnabled, 0)[0]?.assetId
      ?? null;

    cards.push({
      id: 'mem_forest_and_regions',
      kind: 'restoration',
      title: '夢の道をつないだ旅路',
      caption: restoredCount >= 6
        ? 'こんぺいとうの森から月うさぎの花園、そして忘れられた夢の遊園地まで。六つの地域の研究と修復が、いま一つの循環になった。'
        : `仲間たちと各地を調査し、${restoredCount}つの地域の夢の流れを丁寧に整えてきた。`,
      bgAsset: 'area-0',
      petAsset: forestHistAsset,
      sourceEventId: forestEventId,
      groundedIn: forestEventId ? 'persistent_event' : 'historical_fallback'
    });

    // 3) Optional: Pre-clear Evolution / Dream Fusion ONLY from verifiable persistent event before clearing
    const histEvo = findHistoricalEvolutionOrFusionFromSim(simStory, simEnabled, maxSimTime);
    if (histEvo?.kind === 'fusion') {
      cards.push({
        id: 'mem_fusion',
        kind: 'fusion',
        title: '重なり合った二つの夢',
        caption: `異なる夢が響き合い、新しい仲間・${histEvo.name}（${histEvo.speciesName}）が工房に誕生した。多様さが新しい可能性を生むことを、その姿が教えてくれた。`,
        bgAsset: 'scene-awaken',
        petAsset: histEvo.assetId,
        sourceEventId: histEvo.eventId,
        groundedIn: 'persistent_event'
      });
    } else if (histEvo?.kind === 'evolution') {
      cards.push({
        id: 'mem_evolution',
        kind: 'evolution',
        title: '変わっていくことの喜び',
        caption: `${histEvo.name}は一緒の旅と研究を重ねて${histEvo.speciesName}へと成長した。変化は喪失ではなく、未来への歩みだった。`,
        bgAsset: 'scene-awaken',
        petAsset: histEvo.assetId,
        sourceEventId: histEvo.eventId,
        groundedIn: 'persistent_event'
      });
    }

    // 4) Optional: Verified Magical Phenomenon (no live g.pets lookup, no post-clear leak)
    if (simEnabled && simStory) {
      const phen = findLatestVerifiedPhenomenon(simStory, simEnabled, null, {
        allowLivePetLookup: false,
        maxSimTime
      });
      if (phen) {
        cards.push({
          id: 'mem_phenomenon',
          kind: 'phenomenon',
          title: '世界が応えた魔法現象',
          caption: `${phen.summary} それは、生きている世界からの静かな返事のようだった。`,
          bgAsset: Number.isInteger(phen.areaId) ? 'area-' + phen.areaId : 'scene-lab',
          petAsset: phen.participantAssetId ?? null,
          sourceEventId: phen.eventId,
          groundedIn: phen.status === 'active' ? 'persistent_event' : 'archived_persistent_event'
        });
      }
    }

    // 5) Final Expedition Companions (areaHistory -> Ver.3.0.2 region:restored -> common fallback, NEVER live g.party)
    const savedArea5Party = g?.story?.areaHistory?.['5']?.party;
    let finalParty = [];
    let partySource = 'historical_fallback';
    if (Array.isArray(savedArea5Party) && savedArea5Party.length > 0) {
      finalParty = savedArea5Party;
      partySource = 'area_history';
    } else {
      const simArea5 = getHistoricalParticipantsFromSim(simStory, simEnabled, 5);
      if (simArea5.length > 0) {
        finalParty = simArea5;
        partySource = 'persistent_event';
      }
    }

    if (finalParty.length > 0) {
      const partyNames = finalParty.map(p => p.name).join('、');
      cards.push({
        id: 'mem_final_party',
        kind: 'party',
        title: '最後の扉をひらいた仲間',
        caption: `${partyNames}と一緒に夢の大ぜんまいへ手を伸ばした日。星屑工房から始まった長い旅の記録は、これからも続いていく。`,
        bgAsset: 'area-5',
        petAsset: finalParty[0]?.assetId ?? null,
        secondPetAsset: finalParty[1]?.assetId ?? null,
        thirdPetAsset: finalParty[2]?.assetId ?? null,
        sourceEventId: area5Ev?.eventId ?? null,
        groundedIn: partySource
      });
    } else {
      cards.push({
        id: 'mem_final_party',
        kind: 'party',
        title: '最後の扉をひらいた仲間',
        caption: '仲間たちと一緒に夢の大ぜんまいへ手を伸ばした日。星屑工房から始まった長い旅の記録は、これからも続いていく。',
        bgAsset: 'area-5',
        petAsset: null,
        secondPetAsset: null,
        thirdPetAsset: null,
        sourceEventId: null,
        groundedIn: 'historical_fallback'
      });
    }

    return {
      builtAtDay: null,
      petCount: null,
      speciesCount: null,
      doneCount: restoredCount,
      simModeUsed: Boolean(simEnabled),
      cards: cards.slice(0, 6)
    };
  }

  // ------------------------------------------------------------------------
  // LIVE MODE (Ver.3.1.1+ live ending montage — unchanged)
  // ------------------------------------------------------------------------
  const starterPet = findStarterPet(g);
  const starterSum = summarizePet(starterPet, g);

  // 1) First Awakening (guaranteed factual anchor)
  let awakenEventId = null;
  if (simEnabled && simStory?.queryPersistentEvents && starterSum?.uid) {
    try {
      const evs = simStory.queryPersistentEvents({type: 'pet:awakened', participantUid: starterSum.uid, includeArchived: true});
      if (evs?.length) awakenEventId = evs[0].eventId;
    } catch {}
  }
  cards.push({
    id: 'mem_first_awakening',
    kind: 'awakening',
    title: 'はじめての目覚め',
    caption: starterSum
      ? (starterSum.evolved
        ? `星屑工房で最初に目を覚ました${starterSum.name}（${starterSum.originalSpeciesName}から${starterSum.speciesName}へ成長）。小さな光が、すべての研究のはじまりだった。`
        : `星屑工房の研究台で最初に目を覚ました${starterSum.name}（${starterSum.speciesName}）。あの小さな瞬きが、すべての旅のはじまりだった。`)
      : '星屑工房の研究台で、眠っていた最初の玩具がそっと目を覚ました。',
    bgAsset: 'scene-lab',
    petAsset: starterSum?.assetId ?? null,
    sourceEventId: awakenEventId,
    groundedIn: awakenEventId ? 'persistent_event' : 'formal_state'
  });

  // 2) First Forest Restoration / Regional Journey (guaranteed factual anchor)
  const restoredCount = g?.done?.length ?? 0;
  let forestEventId = null;
  if (simEnabled && simStory?.queryPersistentEvents) {
    try {
      const evs = simStory.queryPersistentEvents({type: 'region:restored', areaId: 0, includeArchived: true});
      if (evs?.length) forestEventId = evs[0].eventId;
    } catch {}
  }
  const regionCardPetAsset = (g?.party?.[0] ? species[g.pets.find(p => p.uid === g.party[0])?.id]?.assetId : null) ?? starterSum?.assetId ?? 'species-por';

  cards.push({
    id: 'mem_forest_and_regions',
    kind: 'restoration',
    title: '夢の道をつないだ旅路',
    caption: restoredCount >= 6
      ? 'こんぺいとうの森から月うさぎの花園、そして忘れられた夢の遊園地まで。六つの地域の研究と修復が、いま一つの循環になった。'
      : `仲間たちと各地を調査し、${restoredCount}つの地域の夢の流れを丁寧に整えてきた。`,
    bgAsset: 'area-0',
    petAsset: regionCardPetAsset,
    sourceEventId: forestEventId,
    groundedIn: forestEventId ? 'persistent_event' : 'formal_state'
  });

  // 3) Optional: Real Evolution or Dream Fusion (grounded in formal catalog/history)
  const fusedPet = g?.pets?.find(p => p.id === 'fusea' || p.id === 'fuseb');
  const evolvedPet = g?.pets?.find(p => Array.isArray(p.history) && p.history.length > 0);
  if (fusedPet) {
    const sp = species[fusedPet.id];
    cards.push({
      id: 'mem_fusion',
      kind: 'fusion',
      title: '重なり合った二つの夢',
      caption: `異なる夢が響き合い、新しい仲間・${fusedPet.name}（${sp.name}）が工房に誕生した。多様さが新しい可能性を生むことを、その姿が教えてくれた。`,
      bgAsset: 'scene-awaken',
      petAsset: sp.assetId,
      sourceEventId: null,
      groundedIn: 'formal_state'
    });
  } else if (evolvedPet) {
    const sp = species[evolvedPet.id];
    const fromSp = species[evolvedPet.history[0]];
    cards.push({
      id: 'mem_evolution',
      kind: 'evolution',
      title: '変わっていくことの喜び',
      caption: `${fromSp?.name ?? 'かつての姿'}だった${evolvedPet.name}は、一緒の旅と研究を重ねて${sp.name}へと成長した。変化は喪失ではなく、未来への歩みだった。`,
      bgAsset: 'scene-awaken',
      petAsset: sp.assetId,
      sourceEventId: null,
      groundedIn: 'formal_state'
    });
  }

  // 4) Optional: Real Friendship & Verified Magical Phenomenon from Ver.3.0.2 simStory (YTL-011)
  if (simEnabled && simStory) {
    const bestPair = findBestFriendshipPair(g, simStory, simEnabled, {minAffinity: 55});
    if (bestPair && bestPair.petA && bestPair.petB) {
      cards.push({
        id: 'mem_friendship',
        kind: 'friendship',
        title: '工房で育まれたきずな',
        caption: `${bestPair.petA.name}と${bestPair.petB.name}は、日々の暮らしや探索を通じて「${bestPair.label}」になった。誰かに教えられなくても、生命は自分たちで関係を作っていける。`,
        bgAsset: 'area-3',
        petAsset: bestPair.petA.assetId ?? 'species-mel',
        secondPetAsset: bestPair.petB.assetId ?? null,
        sourceEventId: null,
        groundedIn: 'sim_relationship'
      });
    }

    const phen = findLatestVerifiedPhenomenon(simStory, simEnabled, g);
    if (phen) {
      cards.push({
        id: 'mem_phenomenon',
        kind: 'phenomenon',
        title: '世界が応えた魔法現象',
        caption: `${phen.summary} それは、生きている世界からの静かな返事のようだった。`,
        bgAsset: Number.isInteger(phen.areaId) ? 'area-' + phen.areaId : 'scene-lab',
        petAsset: phen.participantAssetId ?? starterSum?.assetId ?? 'species-por',
        sourceEventId: phen.eventId,
        groundedIn: phen.status === 'active' ? 'persistent_event' : 'archived_persistent_event'
      });
    }
  }

  // 5) Final Expedition Companions (areaHistory -> live g.party in live mode)
  let finalParty = [];
  let partySource = 'formal_state';
  const savedArea5Party = g?.story?.areaHistory?.['5']?.party;
  if (Array.isArray(savedArea5Party) && savedArea5Party.length > 0) {
    finalParty = savedArea5Party;
    partySource = 'area_history';
  } else {
    finalParty = (g?.party ?? [])
      .map(uid => g.pets.find(p => p.uid === uid))
      .filter(Boolean)
      .map(p => summarizePet(p, g))
      .filter(Boolean);
    partySource = 'formal_state';
  }

  if (finalParty.length > 0) {
    const partyNames = finalParty.map(p => p.name).join('、');
    const dayCount = g?.story?.areaHistory?.['5']?.restoredAtDay ?? (g ? game.day(g) : 1);
    cards.push({
      id: 'mem_final_party',
      kind: 'party',
      title: '最後の扉をひらいた仲間',
      caption: `${partyNames}と一緒に夢の大ぜんまいへ手を伸ばした日。${g?.pets?.length ?? 1}体の仲間たちと過ごした${dayCount}日間の記録は、これからも星屑工房で続いていく。`,
      bgAsset: 'area-5',
      petAsset: finalParty[0]?.assetId ?? (starterSum?.assetId ?? 'species-por'),
      secondPetAsset: finalParty[1]?.assetId ?? null,
      thirdPetAsset: finalParty[2]?.assetId ?? null,
      sourceEventId: null,
      groundedIn: partySource
    });
  } else {
    cards.push({
      id: 'mem_final_party',
      kind: 'party',
      title: '最後の扉をひらいた仲間',
      caption: '仲間たちと一緒に夢の大ぜんまいへ手を伸ばした日。星屑工房から始まった長い旅の記録は、これからも続いていく。',
      bgAsset: 'area-5',
      petAsset: starterSum?.assetId ?? 'species-por',
      secondPetAsset: null,
      thirdPetAsset: null,
      sourceEventId: null,
      groundedIn: 'formal_state'
    });
  }

  return {
    builtAtDay: g ? game.day(g) : 1,
    petCount: g?.pets?.length ?? 0,
    speciesCount: g?.catalog?.species?.length ?? 0,
    doneCount: restoredCount,
    simModeUsed: Boolean(simEnabled),
    cards: cards.slice(0, 6)
  };
}

export function localizeEndingMontage(montage, lang = getLang()) {
  if (!montage || lang === 'ja') return montage;
  const P = (ja, en, es, pt, zh, ko) => pick(ja, en, es, pt, zh, ko, lang);
  const titleMaps = {
    en: {
      mem_first_awakening: 'The Very First Awakening',
      mem_forest_and_regions: 'The Journey That Linked Dream Paths',
      mem_fusion: 'Two Dreams Interwoven',
      mem_evolution: 'The Joy of Growing and Changing',
      mem_friendship: 'Bonds Grown in the Workshop',
      mem_phenomenon: 'A Phenomenon Answering the World',
      mem_final_party: 'Companions Who Opened the Final Gate'
    },
    es: {
      mem_first_awakening: 'El primer despertar',
      mem_forest_and_regions: 'El viaje que unió los caminos oníricos',
      mem_fusion: 'Dos sueños entrelazados',
      mem_evolution: 'La alegría de crecer y cambiar',
      mem_friendship: 'Vínculos nacidos en el taller',
      mem_phenomenon: 'Un fenómeno que responde al mundo',
      mem_final_party: 'Compañeros que abrieron la puerta final'
    },
    'pt-BR': {
      mem_first_awakening: 'O primeiro despertar',
      mem_forest_and_regions: 'A jornada que uniu os caminhos dos sonhos',
      mem_fusion: 'Dois sonhos entrelaçados',
      mem_evolution: 'A alegria de crescer e mudar',
      mem_friendship: 'Laços nascidos na oficina',
      mem_phenomenon: 'Um fenômeno respondendo ao mundo',
      mem_final_party: 'Companheiros que abriram o portão final'
    },
    'zh-TW': {
      mem_first_awakening: '最初的覺醒',
      mem_forest_and_regions: '串連夢境之路的旅程',
      mem_fusion: '兩段夢境交織之時',
      mem_evolution: '成長與蛻變的喜悅',
      mem_friendship: '星屑工房裡萌芽的羈絆',
      mem_phenomenon: '回應世界的魔法現象',
      mem_final_party: '開啟最終之門的夥伴們'
    },
    'ko-KR': {
      mem_first_awakening: '가장 처음의 각성',
      mem_forest_and_regions: '꿈의 길을 이은 여정',
      mem_fusion: '두 꿈이 어우러진 순간',
      mem_evolution: '성장과 변화의 기쁨',
      mem_friendship: '별가루 공방에서 자란 인연',
      mem_phenomenon: '세계에 화답한 마법 현상',
      mem_final_party: '마지막 문을 함께 연 동료들'
    }
  };
  const titleMap = titleMaps[lang] || titleMaps.en;
  const translateCaption = (card) => {
    const cap = String(card.caption || '');
    if (!/[\u3040-\u30ff\u4e00-\u9faf]/.test(cap)) return cap;
    switch (card.id) {
      case 'mem_first_awakening': {
        const mEvo = cap.match(/最初に目を覚ました(.+?)（(.+?)から(.+?)へ成長）/);
        if (mEvo) {
          const n1 = displayPetName(mEvo[1], lang);
          const n2 = displayPetName(mEvo[2], lang);
          const n3 = displayPetName(mEvo[3], lang);
          return P(
            cap,
            `${n1}—the first to awaken in Stardust Workshop, growing from ${n2} into ${n3}. That gentle spark began every page of our research.`,
            `${n1}, el primero en despertar en el Taller Estelar, creciendo de ${n2} a ${n3}. Aquella chispa suave inauguró cada página de nuestra investigación.`,
            `${n1}, o primeiro a despertar na Oficina Estelar, crescendo de ${n2} para ${n3}. Aquela faísca suave inaugurou cada página da nossa pesquisa.`,
            `最初在星屑工房甦醒的${n1}（從${n2}成長為${n3}）。正是那抹溫柔的火花，揭開了我們研究日誌的每一頁。`,
            `별가루 공방에서 가장 먼저 깨어난 ${n1}(${n2}에서 ${n3}로 성장). 그 따스한 작은 불빛이 우리 연구 일지의 첫 페이지를 열었습니다.`
          );
        }
        const mInit = cap.match(/最初に目を覚ました(.+?)（(.+?)）/);
        if (mInit) {
          const n1 = displayPetName(mInit[1], lang);
          const n2 = displayPetName(mInit[2], lang);
          return P(
            cap,
            `${n1} (${n2}), the first to awaken on the Stardust Workshop workbench. That small blink of life started the entire journey.`,
            `${n1} (${n2}), el primero en despertar sobre la mesa del Taller Estelar. Aquel pequeño parpadeo dio inicio a todo el viaje.`,
            `${n1} (${n2}), o primeiro a despertar na bancada da Oficina Estelar. Aquele pequeno piscar de vida deu início a toda a jornada.`,
            `最初在星屑工房工作檯上甦醒的${n1}（${n2}）。正是那次輕輕睜眼的瞬間，開啟了整段旅程。`,
            `별가루 공방 작업대에서 가장 먼저 눈을 뜬 ${n1}(${n2}). 그 작은 눈 깜박임이 모든 여정의 시작이었습니다.`
          );
        }
        return P(
          cap,
          'On the Stardust Workshop workbench, the very first sleeping toy softly opened its eyes—the quiet spark that began every journey.',
          'Sobre la mesa del Taller Estelar, el primer juguete dormido abrió suavemente los ojos: la chispa serena que comenzó todo viaje.',
          'Na bancada da Oficina Estelar, o primeiro brinquedo adormecido abriu suavemente os olhos — a faísca serena que iniciou toda a jornada.',
          '在星屑工房的工作檯上，第一件沉睡的玩具輕輕睜開了眼——那是揭開所有旅程序幕的溫柔火花。',
          '별가루 공방 작업대 위에서 잠들어 있던 첫 장난감이 살며시 눈을 뜬 순간—모든 여정의 서막을 연 고요한 불빛이었습니다.'
        );
      }
      case 'mem_forest_and_regions': {
        if ((montage.doneCount ?? 6) >= 6 || cap.includes('六つの地域')) {
          return P(
            cap,
            'From Konpeito Forest to Moonbunny Garden and Forgotten Dreamland—research and restoration across all six regions now flow as one living cycle.',
            'Del Bosque Konpeito al Jardín Conejo Lunar y al Parque de Sueños Olvidados: los estudios y la restauración de las seis regiones fluyen ahora como un solo ciclo vivo.',
            'Da Floresta Konpeito ao Jardim Coelho Lunar e ao Parque dos Sonhos Esquecidos: pesquisa e restauração nas seis regiões agora fluem como um só ciclo vivo.',
            '從金平糖森林到月兔花園、再到被遺忘的夢境遊樂園——六大區域的研究與修復如今已匯聚成生生不息的夢之循環。',
            '별사탕 숲에서 달토끼의 화원, 그리고 잊혀진 꿈의 유원지까지—여섯 지역의 연구와 복원이 하나의 살아 있는 꿈의 순환으로 이어졌습니다.'
          );
        }
        const cnt = montage.doneCount ?? 0;
        return P(
          cap,
          `Alongside your companions, you explored Yumelia and carefully restored the flow of dreams across ${cnt} regions.`,
          `Junto a tus compañeros, exploraste Yumelia y restauraste con cuidado el flujo de los sueños en ${cnt} regiones.`,
          `Ao lado de seus companheiros, você explorou Yumelia e restaurou com cuidado o fluxo dos sonhos em ${cnt} regiões.`,
          `與夥伴們並肩探索夢莉亞，細心地讓${cnt}個區域重新恢復了夢境的流動。`,
          `동료들과 함께 유메리아를 탐험하며 ${cnt}개 지역의 꿈의 흐름을 정성껏 되살려 냈습니다.`
        );
      }
      case 'mem_fusion': {
        const m = cap.match(/新しい仲間・(.+?)（(.+?)）/);
        if (m) {
          const n1 = displayPetName(m[1], lang);
          const n2 = displayPetName(m[2], lang);
          return P(
            cap,
            `Distinct dreams harmonized, welcoming a brand-new companion—${n1} (${n2})—to the workshop, showing how diversity creates fresh possibilities.`,
            `Dos sueños distintos armonizaron y dieron la bienvenida a un nuevo compañero, ${n1} (${n2}), demostrando cómo la diversidad abre nuevas posibilidades.`,
            `Sonhos distintos se harmonizaram, acolhendo um novo companheiro — ${n1} (${n2}) — na oficina e mostrando como a diversidade cria novas possibilidades.`,
            `不同的夢境彼此和鳴，迎來了嶄新的夥伴——${n1}（${n2}），讓我們看見多樣性如何孕育全新的可能。`,
            `서로 다른 꿈이 조화를 이루어 새로운 동료 ${n1}(${n2})를 맞이했습니다. 다양함이 새로운 가능성을 낳는다는 사실을 배운 날이었습니다.`
          );
        }
        return P(
          cap,
          'Distinct dreams harmonized in the workshop, welcoming a brand-new life born of diversity.',
          'Dos sueños distintos armonizaron en el taller y dieron la bienvenida a una nueva vida nacida de la diversidad.',
          'Sonhos distintos se harmonizaram na oficina, acolhendo uma nova vida nascida da diversidade.',
          '不同的夢境在工房裡彼此和鳴，迎來了由多樣性孕育而生的嶄新生命。',
          '서로 다른 꿈이 공방에서 어우러져 다양함이 빚어낸 새 생명을 맞이했습니다.'
        );
      }
      case 'mem_evolution': {
        const m1 = cap.match(/^(.+?)だった(.+?)は、一緒の旅と研究を重ねて(.+?)へと成長した/);
        if (m1) {
          const prevSp = displayPetName(m1[1], lang);
          const petN = displayPetName(m1[2], lang);
          const nextSp = displayPetName(m1[3], lang);
          return P(
            cap,
            `${petN}, once a ${prevSp}, grew into ${nextSp} through shared travels and research. Change was never loss—only a step toward tomorrow.`,
            `${petN}, que un día fue ${prevSp}, creció hasta convertirse en ${nextSp} tras viajes y estudios compartidos. Cambiar nunca fue perder, sino avanzar hacia el mañana.`,
            `${petN}, que antes era ${prevSp}, cresceu e se tornou ${nextSp} após viagens e pesquisas compartilhadas. Mudar nunca foi perda — apenas um passo rumo ao amanhã.`,
            `曾是${prevSp}的${petN}，在無數次同行與研究中成長為${nextSp}。改變從來不是失去，而是邁向明天的步伐。`,
            `${prevSp}였던 ${petN}는 함께한 여정과 연구를 거듭하며 ${nextSp}로 성장했습니다. 변화는 상실이 아니라 내일로 내딛는 발걸음이었습니다.`
          );
        }
        const m2 = cap.match(/^(.+?)は一緒の旅と研究を重ねて(.+?)へと成長した/);
        if (m2) {
          const petN = displayPetName(m2[1], lang);
          const nextSp = displayPetName(m2[2], lang);
          return P(
            cap,
            `${petN} grew into ${nextSp} through shared travels and research. Change was never loss—only a step toward tomorrow.`,
            `${petN} creció hasta convertirse en ${nextSp} tras viajes y estudios compartidos. Cambiar nunca fue perder, sino avanzar hacia el mañana.`,
            `${petN} cresceu e se tornou ${nextSp} após viagens e pesquisas compartilhadas. Mudar nunca foi perda — apenas um passo rumo ao amanhã.`,
            `${petN}在共同的旅程與研究中成長為${nextSp}。改變從來不是失去，而是邁向明天的步伐。`,
            `${petN}는 함께한 여정과 연구를 거듭하며 ${nextSp}로 성장했습니다. 변화는 상실이 아니라 내일로 내딛는 발걸음이었습니다.`
          );
        }
        return P(
          cap,
          'Through shared journeys and research, a companion blossomed into a new form—proving that change is a step into the future.',
          'A través de viajes y estudios compartidos, un compañero floreció en una nueva forma, demostrando que cambiar es avanzar hacia el futuro.',
          'Com jornadas e pesquisas compartilhadas, um companheiro floresceu em uma nova forma — provando que mudar é um passo para o futuro.',
          '在共同的旅程與研究中，夥伴綻放出嶄新的模樣——證明了改變正是邁向未來的步伐。',
          '함께한 여정과 연구 속에서 동료가 새로운 모습으로 피어났습니다. 변화는 미래로 향하는 발걸음임을 보여 준 순간이었습니다.'
        );
      }
      case 'mem_friendship': {
        const m = cap.match(/^(.+?)と(.+?)は、日々の暮らしや探索を通じて「(.+?)」になった/);
        if (m) {
          const n1 = displayPetName(m[1], lang);
          const n2 = displayPetName(m[2], lang);
          const rel = locSocialLabel(m[3], lang);
          return P(
            cap,
            `Through everyday life and shared expeditions, ${n1} and ${n2} became “${rel}.” Living hearts weave bonds all on their own.`,
            `Entre la vida diaria y las expediciones compartidas, ${n1} y ${n2} llegaron a ser «${rel}». Los corazones vivos tejen lazos por sí mismos.`,
            `Entre o dia a dia e as expedições compartilhadas, ${n1} e ${n2} se tornaram “${rel}”. Corações vivos tecem laços por conta própria.`,
            `${n1}與${n2}在日常相處與結伴探索中成為了「${rel}」。活生生的心靈，總會靠自己編織出真摯的羈絆。`,
            `일상과 탐험을 함께하며 ${n1}와 ${n2}는 '${rel}' 사이가 되었습니다. 살아 있는 마음은 스스로 따뜻한 인연을 엮어 갑니다.`
          );
        }
        return P(
          cap,
          'Through everyday moments and journeys together, companions wove genuine friendships all on their own.',
          'Entre momentos cotidianos y viajes juntos, los compañeros tejieron amistades genuinas por sí mismos.',
          'Entre momentos cotidianos e viagens juntos, os companheiros teceram amizades genuínas por conta própria.',
          '在日常相處與結伴同行的時光裡，夥伴們憑自己的心意編織出真摯的友情。',
          '함께한 일상과 여정 속에서 동료들은 스스로 진정한 우정을 엮어 나갔습니다.'
        );
      }
      case 'mem_phenomenon': {
        const m = cap.match(/「(.+?)」/);
        const phenName = m ? m[1] : null;
        if (phenName) {
          const found = Object.entries(PHENOMENON_NAME_BY_ID).find(([, v]) => v === phenName);
          const locPhen = found ? (locPhenomenon({id: found[0], name: phenName}, lang)?.name || phenName) : phenName;
          return P(
            cap,
            `The magical phenomenon “${locPhen}” unfolded before us—like a quiet reply from a truly living world.`,
            `El fenómeno mágico «${locPhen}» se desplegó ante nosotros, como una respuesta serena de un mundo verdaderamente vivo.`,
            `O fenômeno mágico “${locPhen}” se revelou diante de nós — como uma resposta serena de um mundo verdadeiramente vivo.`,
            `魔法現象「${locPhen}」在眼前悄然綻放——彷彿活生生的世界送來的溫柔回應。`,
            `마법 현상 '${locPhen}'이 눈앞에 조용히 펼쳐졌습니다. 마치 살아 있는 세계가 건네는 다정한 화답 같았습니다.`
          );
        }
        return P(
          cap,
          'Companions and environment resonated into a rare magical phenomenon—a quiet reply from a living world.',
          'Compañeros y entorno resonaron en un fenómeno mágico poco común: la respuesta serena de un mundo vivo.',
          'Companheiros e ambiente ressoaram em um fenômeno mágico raro — uma resposta serena de um mundo vivo.',
          '夥伴與環境彼此共鳴，綻放出罕見的魔法現象——彷彿活生生的世界送來的溫柔回應。',
          '동료와 환경이 공명해 희귀한 마법 현상이 피어났습니다—살아 있는 세계가 보내는 고요한 화답이었습니다.'
        );
      }
      case 'mem_final_party': {
        const m = cap.match(/^(.+?)と一緒に夢の大ぜんまいへ手を伸ばした日。(\d+)体の仲間たちと過ごした(\d+)日間の記録/);
        if (m) {
          const names = m[1].split('、').map(n => displayPetName(n, lang)).join(lang === 'zh-TW' ? '、' : ', ');
          return P(
            cap,
            `The day we reached for the Grand Dream Mainspring alongside ${names}. These ${m[3]} days shared with ${m[2]} companions will keep unfolding in Stardust Workshop.`,
            `El día en que alcanzamos el Gran Resorte de los Sueños junto a ${names}. Estos ${m[3]} días con ${m[2]} compañeros seguirán creciendo en el Taller Estelar.`,
            `O dia em que alcançamos a Grande Mola dos Sonhos ao lado de ${names}. Estes ${m[3]} dias com ${m[2]} companheiros continuarão se desdobrando na Oficina Estelar.`,
            `與${names}一同伸手觸碰夢之大發條的那一天。與${m[2]}位夥伴共度的${m[3]}天紀錄，將在星屑工房繼續延續下去。`,
            `${names}와 함께 꿈의 대태엽에 손을 뻗은 날. ${m[2]}명의 동료와 함께 보낸 ${m[3]}일간의 기록은 별가루 공방에서 앞으로도 이어집니다.`
          );
        }
        const mSimple = cap.match(/^(.+?)と一緒に夢の大ぜんまいへ手を伸ばした日/);
        if (mSimple && mSimple[1] !== '仲間たち') {
          const names = mSimple[1].split('、').map(n => displayPetName(n, lang)).join(lang === 'zh-TW' ? '、' : ', ');
          return P(
            cap,
            `The day we reached for the Grand Dream Mainspring alongside ${names}. The chronicle begun in Stardust Workshop continues onward.`,
            `El día en que alcanzamos el Gran Resorte de los Sueños junto a ${names}. La crónica iniciada en el Taller Estelar sigue adelante.`,
            `O dia en que alcançamos a Grande Mola dos Sonhos ao lado de ${names}. A crônica iniciada na Oficina Estelar segue adiante.`,
            `與${names}一同伸手觸碰夢之大發條的那一天。自星屑工房開啟的篇章，仍將繼續向前延伸。`,
            `${names}와 함께 꿈의 대태엽에 손을 뻗은 날. 별가루 공방에서 시작된 긴 여정의 기록은 앞으로도 계속됩니다.`
          );
        }
        return P(
          cap,
          'The day we reached for the Grand Dream Mainspring alongside our companions. The chronicle begun in Stardust Workshop continues onward.',
          'El día en que alcanzamos el Gran Resorte de los Sueños junto a nuestros compañeros. La crónica iniciada en el Taller Estelar sigue adelante.',
          'O dia em que alcançamos a Grande Mola dos Sonhos ao lado de nossos companheiros. A crônica iniciada na Oficina Estelar segue adiante.',
          '與夥伴們一同伸手觸碰夢之大發條的那一天。自星屑工房開啟的篇章，仍將繼續向前延伸。',
          '동료들과 함께 꿈의 대태엽에 손을 뻗은 날. 별가루 공방에서 시작된 긴 여정의 기록은 앞으로도 계속됩니다.'
        );
      }
      default:
        return cap;
    }
  };
  return {
    ...montage,
    cards: (montage.cards || []).map(c => ({
      ...c,
      title: titleMap[c.id] || c.title,
      caption: translateCaption(c)
    }))
  };
}
