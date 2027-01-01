/* ==========================================================================
   VER.3.3 — ADVANCED SYMBIOSIS RESEARCH, MAGIC PHENOMENA ENCYCLOPEDIA,
   ACHIEVEMENTS, MILESTONES, LONG-TERM GOALS & FREE OBSERVATION ENGINE
   - Strictly read-only with respect to formal game economy, stats, and RNG.
   - All Ver.3.3 persistent state lives isolated under `g.story.v33`.
   - Fully achievable with BOTH `simEnabled: true` AND `simEnabled: false`.
   - Zero duplicate credit (strict dedupeKey & eventId tracking).
   - Never fabricates legacy records or auto-marks unseen phenomena discovered.
   ========================================================================== */

import {areas, phases, species, materials, toys} from '../data.mjs';
import {regionalResearch} from '../research.mjs';
import * as game from '../game.mjs';
import {
  ADVANCED_RESEARCH_TASKS,
  RESEARCH_TASK_MAP,
  RESEARCH_FIELDS,
  STORY_REQUIRED_TASK_IDS,
  PHENOMENA_ENCYCLOPEDIA,
  PHENOMENA_ENCYCLOPEDIA_MAP,
  RESEARCH_ACHIEVEMENTS,
  V33_POSTGAME_ARC1_END_EVENT_ID,
  V33_POSTGAME_FINAL_EVENT_ID
} from './v33-research-data.mjs';
import {appendAlbumEntry, ensureStoryState} from './story-save.mjs';
import {resolveVerifiedInitialPartner} from './story-cast.mjs';
import {
  getLang,
  pick,
  displayPetName,
  locSpeciesName,
  locArea,
  locAreaName,
  locPhase,
  locSkill,
  locResearchTask,
  locPhenomenon,
  locAchievement
} from '../i18n/index.mjs';

export const V33_SCHEMA_VERSION = 2;
export const MAX_V33_OBSERVATIONS = 180;
export const MAX_V33_PHENOM_COMPARISONS = 24;
export const MAX_V33_PHENOM_EVENTS = 60;

export function createFreshV33State() {
  return {
    version: V33_SCHEMA_VERSION,
    unlocked: false,
    unlockedAtDay: null,
    selectedTaskId: null,
    tasks: {},
    observations: [],
    obsSeq: 0,
    aggregates: {
      postClearObsCount: 0,
      postClearVisitedAreas: [],
      postClearAreaPhases: {},
      postClearAreaObsCount: {},
      postClearPhasesObserved: [],
      observedPetUids: [],
      observedSpeciesIds: [],
      skillsObserved: [],
      multiSkillObsCount: 0,
      tripleSkillObsCount: 0,
      coplayObsCount: 0,
      careObsCount: 0,
      returnWithPartyCount: 0,
      lineageObsCount: 0,
      comparisonCount: 0,
      freeObsCount: 0,
      petActionCountByUid: {}
    },
    phenomena: {},
    achievements: {},
    equippedTitleId: null,
    selectedGoalId: null,
    milestones: {},
    seenObservationKeys: []
  };
}

function uniqueStrings(arr, limit = 200) {
  if (!Array.isArray(arr)) return [];
  const seen = new Set();
  const out = [];
  for (const v of arr) {
    if (typeof v === 'string' && v && !seen.has(v)) {
      seen.add(v);
      out.push(v);
    }
  }
  return out.slice(-limit);
}

function uniqueInts(arr, min = 0, max = 999999) {
  if (!Array.isArray(arr)) return [];
  const seen = new Set();
  const out = [];
  for (const v of arr) {
    if (Number.isInteger(v) && v >= min && v <= max && !seen.has(v)) {
      seen.add(v);
      out.push(v);
    }
  }
  return out;
}

function resolvePetSkillByUid(uid, g) {
  if (!Number.isInteger(uid) || uid <= 0 || !Array.isArray(g?.pets)) return null;
  const pet = g.pets.find(p => p.uid === uid);
  return pet ? (species[pet.id]?.skill || null) : null;
}

function extractProvenExpeditionSkillsFromLegacyObs(o, g) {
  if (!o || typeof o !== 'object') return [];
  const rawSkills = uniqueStrings(o.skills, 6);
  if (!rawSkills.length) return [];

  if (o.skillEvidenceVerified === true) {
    return rawSkills;
  }

  const kind = o.kind;
  const areaId = o.areaId;
  const key = typeof o.dedupeKey === 'string' ? o.dedupeKey : '';

  // Ver.3.3.1+ explicit formal expedition skill activation (e.g. free-flight exp_flight:...)
  if (kind === 'expedition_skill') {
    return Number.isInteger(areaId) ? rawSkills : [];
  }

  // Formal returnLab: old Ver.3.3 used `return:undefined:<area>` and copied passive g.party skills;
  // Ver.3.3.1+ used integer tick `return:<tick>:<area>` with strict g.trip.usedAt / repairUser skills.
  if (kind === 'returnLab') {
    if (Number.isInteger(areaId) && /^return:\d+:\d+/.test(key)) {
      return rawSkills;
    }
    return [];
  }

  if (kind !== 'explore' || !Number.isInteger(areaId)) {
    return [];
  }

  // Exclude non-skill explore records (map free observation, wildlife greeting)
  if (key.startsWith('manual_area:') || key.startsWith('map_free:') || key.startsWith('wild:')) {
    return [];
  }

  const m = key.match(/^(?:explore|exp):([^:]*):(\d+):([^:]+):(.+)$/);
  if (!m) {
    return [];
  }
  const parsedAreaId = Number(m[2]);
  const nodeAt = m[3];
  const choiceKind = m[4];

  if (parsedAreaId !== areaId) return [];
  if (choiceKind === 'plain' || choiceKind === 'permit' || choiceKind === 'rest' || choiceKind === 'survey') {
    return [];
  }

  const areaDef = areas[areaId];
  const regionRes = regionalResearch[areaId];

  // Specialist study: `single:<studyId>:<petUid>(:<material>)`
  if (choiceKind.startsWith('single:')) {
    const parts = choiceKind.split(':');
    const studyId = parts[1];
    const petUid = Number(parts[2]);
    const study = regionRes?.studies?.find(s => s.id === studyId);
    const petSkill = resolvePetSkillByUid(petUid, g);
    if (petSkill && (!study || study.skills.includes(petSkill))) {
      return [petSkill];
    }
    if (study && Array.isArray(study.skills)) {
      const matched = rawSkills.filter(sk => study.skills.includes(sk));
      if (matched.length === 1) return matched;
      if (study.skills.length === 1) return [study.skills[0]];
    }
    return [];
  }

  // Compound study: `pair:<studyId1>:<studyId2>:<petUid1>:<petUid2>`
  if (choiceKind.startsWith('pair:')) {
    const parts = choiceKind.split(':');
    const s1 = regionRes?.studies?.find(s => s.id === parts[1]);
    const s2 = regionRes?.studies?.find(s => s.id === parts[2]);
    const sk1 = resolvePetSkillByUid(Number(parts[3]), g);
    const sk2 = resolvePetSkillByUid(Number(parts[4]), g);
    const resolved = [];
    if (sk1 && (!s1 || s1.skills.includes(sk1))) resolved.push(sk1);
    else if (s1?.skills?.length === 1) resolved.push(s1.skills[0]);
    if (sk2 && (!s2 || s2.skills.includes(sk2))) resolved.push(sk2);
    else if (s2?.skills?.length === 1) resolved.push(s2.skills[0]);
    if (resolved.length) return uniqueStrings(resolved, 6);
    const allowed = uniqueStrings([...(s1?.skills || []), ...(s2?.skills || [])], 6);
    return rawSkills.filter(sk => allowed.includes(sk));
  }

  // Direct pet skill action on obstacle/gather/observe/repair/maintenance: `<petUid>` or `<petUid>:<material>`
  const petMatch = choiceKind.match(/^(\d+)(?::[^:]+)?$/);
  if (petMatch) {
    const petUid = Number(petMatch[1]);
    const nodeDef = areaDef?.nodes?.[nodeAt];
    const nodeAllowed = uniqueStrings([
      ...(Array.isArray(nodeDef?.use) ? nodeDef.use : []),
      ...(typeof nodeDef?.bonus === 'string' ? [nodeDef.bonus] : [])
    ], 6);
    const petSkill = resolvePetSkillByUid(petUid, g);
    if (petSkill && (!nodeAllowed.length || nodeAllowed.includes(petSkill))) {
      return [petSkill];
    }
    if (nodeAllowed.length) {
      const matched = rawSkills.filter(sk => nodeAllowed.includes(sk));
      if (matched.length === 1) return matched;
      if (nodeAllowed.length === 1) return [nodeAllowed[0]];
    }
    return [];
  }

  return [];
}

function reconcileLegacyExpeditionSkillEvidence(out, g) {
  const provenSkills = [];
  let multiSkillObsCount = 0;
  let tripleSkillObsCount = 0;

  for (const o of out.observations) {
    const verifiedSkills = extractProvenExpeditionSkillsFromLegacyObs(o, g);
    o.skills = verifiedSkills;
    o.skillEvidenceVerified = verifiedSkills.length > 0;

    const prevSkillCount = provenSkills.length;
    for (const sk of verifiedSkills) {
      if (!provenSkills.includes(sk)) provenSkills.push(sk);
    }
    if (verifiedSkills.length >= 2) {
      multiSkillObsCount += 1;
    } else if (
      verifiedSkills.length === 1
      && (o.kind === 'explore' || o.kind === 'expedition_skill')
      && provenSkills.length >= 2
      && (prevSkillCount >= 1 || (o.petUids || []).length >= 2)
    ) {
      multiSkillObsCount += 1;
    }
    if (
      verifiedSkills.length >= 3
      || (verifiedSkills.length >= 1 && (o.kind === 'explore' || o.kind === 'expedition_skill') && provenSkills.length >= 3)
    ) {
      tripleSkillObsCount += 1;
    }
  }

  out.aggregates.skillsObserved = provenSkills;
  out.aggregates.multiSkillObsCount = multiSkillObsCount;
  out.aggregates.tripleSkillObsCount = tripleSkillObsCount;
}

export function sanitizeV33State(raw, g = null) {
  const fresh = createFreshV33State();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return fresh;

  const rawVersion = Number.isInteger(raw.version) && raw.version >= 1 ? raw.version : 1;
  const out = createFreshV33State();
  out.unlocked = Boolean(raw.unlocked);
  out.unlockedAtDay = Number.isInteger(raw.unlockedAtDay) && raw.unlockedAtDay > 0 ? raw.unlockedAtDay : null;
  out.selectedTaskId = typeof raw.selectedTaskId === 'string' && RESEARCH_TASK_MAP[raw.selectedTaskId]
    ? raw.selectedTaskId : null;
  out.obsSeq = Number.isInteger(raw.obsSeq) && raw.obsSeq >= 0 ? raw.obsSeq : 0;

  // Tasks
  if (raw.tasks && typeof raw.tasks === 'object' && !Array.isArray(raw.tasks)) {
    for (const [taskId, rec] of Object.entries(raw.tasks)) {
      if (!RESEARCH_TASK_MAP[taskId] || !rec || typeof rec !== 'object') continue;
      if (rec.completed) {
        out.tasks[taskId] = {
          completed: true,
          completedAtDay: Number.isInteger(rec.completedAtDay) && rec.completedAtDay > 0 ? rec.completedAtDay : 1,
          essaySnapshot: rec.essaySnapshot && typeof rec.essaySnapshot === 'object'
            ? {
                fact: String(rec.essaySnapshot.fact || ''),
                comparison: String(rec.essaySnapshot.comparison || ''),
                unknown: String(rec.essaySnapshot.unknown || ''),
                nextInquiry: String(rec.essaySnapshot.nextInquiry || ''),
                evidenceLines: Array.isArray(rec.essaySnapshot.evidenceLines)
                  ? rec.essaySnapshot.evidenceLines.map(x => String(x)).slice(0, 6)
                  : []
              }
            : null
        };
      }
    }
  }

  // Observations
  if (Array.isArray(raw.observations)) {
    out.observations = raw.observations
      .filter(o => o && typeof o === 'object' && typeof o.id === 'string' && typeof o.summary === 'string')
      .slice(-MAX_V33_OBSERVATIONS)
      .map(o => ({
        id: o.id,
        dedupeKey: typeof o.dedupeKey === 'string' ? o.dedupeKey : o.id,
        kind: typeof o.kind === 'string' ? o.kind : 'general',
        areaId: Number.isInteger(o.areaId) && o.areaId >= 0 && o.areaId < areas.length ? o.areaId : null,
        phase: Number.isInteger(o.phase) && o.phase >= 0 && o.phase <= 2 ? o.phase : 0,
        petUids: uniqueInts(o.petUids, 1),
        speciesIds: uniqueStrings(o.speciesIds, 6),
        skills: uniqueStrings(o.skills, 6),
        skillEvidenceVerified: Boolean(o.skillEvidenceVerified),
        phenomenonId: typeof o.phenomenonId === 'string' ? o.phenomenonId : null,
        summary: o.summary.slice(0, 220),
        day: Number.isInteger(o.day) && o.day > 0 ? o.day : 1,
        postClear: Boolean(o.postClear),
        isComparison: Boolean(o.isComparison),
        sourceRef: typeof o.sourceRef === 'string' ? o.sourceRef : null
      }));
  }

  // Aggregates
  const agg = raw.aggregates && typeof raw.aggregates === 'object' ? raw.aggregates : {};
  const nonNeg = (v) => (Number.isInteger(v) && v >= 0 ? v : 0);
  out.aggregates.postClearObsCount = nonNeg(agg.postClearObsCount);
  out.aggregates.postClearVisitedAreas = uniqueInts(agg.postClearVisitedAreas, 0, areas.length - 1);
  out.aggregates.postClearPhasesObserved = uniqueInts(agg.postClearPhasesObserved, 0, 2);
  out.aggregates.observedPetUids = uniqueInts(agg.observedPetUids, 1);
  out.aggregates.observedSpeciesIds = uniqueStrings(agg.observedSpeciesIds, 40);
  out.aggregates.skillsObserved = uniqueStrings(agg.skillsObserved, 20);
  out.aggregates.multiSkillObsCount = nonNeg(agg.multiSkillObsCount);
  out.aggregates.tripleSkillObsCount = nonNeg(agg.tripleSkillObsCount);
  out.aggregates.coplayObsCount = nonNeg(agg.coplayObsCount);
  out.aggregates.careObsCount = nonNeg(agg.careObsCount);
  out.aggregates.returnWithPartyCount = nonNeg(agg.returnWithPartyCount);
  out.aggregates.lineageObsCount = nonNeg(agg.lineageObsCount);
  out.aggregates.comparisonCount = nonNeg(agg.comparisonCount);
  out.aggregates.freeObsCount = nonNeg(agg.freeObsCount);

  if (agg.postClearAreaPhases && typeof agg.postClearAreaPhases === 'object') {
    for (const [k, v] of Object.entries(agg.postClearAreaPhases)) {
      const aId = Number(k);
      if (Number.isInteger(aId) && aId >= 0 && aId < areas.length) {
        out.aggregates.postClearAreaPhases[String(aId)] = uniqueInts(v, 0, 2);
      }
    }
  }
  if (agg.postClearAreaObsCount && typeof agg.postClearAreaObsCount === 'object') {
    for (const [k, v] of Object.entries(agg.postClearAreaObsCount)) {
      const aId = Number(k);
      if (Number.isInteger(aId) && aId >= 0 && aId < areas.length && Number.isInteger(v) && v >= 0) {
        out.aggregates.postClearAreaObsCount[String(aId)] = v;
      }
    }
  }
  if (agg.petActionCountByUid && typeof agg.petActionCountByUid === 'object') {
    for (const [k, v] of Object.entries(agg.petActionCountByUid)) {
      const uid = Number(k);
      if (Number.isInteger(uid) && uid > 0 && Number.isInteger(v) && v >= 0) {
        out.aggregates.petActionCountByUid[String(uid)] = v;
      }
    }
  }

  // Phenomena Encyclopedia
  if (raw.phenomena && typeof raw.phenomena === 'object' && !Array.isArray(raw.phenomena)) {
    for (const [defId, rec] of Object.entries(raw.phenomena)) {
      if (!PHENOMENA_ENCYCLOPEDIA_MAP[defId] || !rec || typeof rec !== 'object') continue;
      if (!rec.discovered) continue;
      out.phenomena[defId] = {
        discovered: true,
        totalObserved: Number.isInteger(rec.totalObserved) && rec.totalObserved > 0 ? rec.totalObserved : 1,
        firstObserved: rec.firstObserved && typeof rec.firstObserved === 'object'
          ? {
              day: Number.isInteger(rec.firstObserved.day) && rec.firstObserved.day > 0 ? rec.firstObserved.day : 1,
              areaId: Number.isInteger(rec.firstObserved.areaId) ? rec.firstObserved.areaId : null,
              phase: Number.isInteger(rec.firstObserved.phase) ? rec.firstObserved.phase : 0,
              participants: Array.isArray(rec.firstObserved.participants)
                ? rec.firstObserved.participants.map(x => String(x)).slice(0, 4)
                : [],
              skills: uniqueStrings(rec.firstObserved.skills, 6),
              summary: String(rec.firstObserved.summary || ''),
              sourceEventId: typeof rec.firstObserved.sourceEventId === 'string' ? rec.firstObserved.sourceEventId : null
            }
          : null,
        observedEventIds: uniqueStrings(rec.observedEventIds, MAX_V33_PHENOM_EVENTS),
        observedAreas: uniqueInts(rec.observedAreas, 0, areas.length - 1),
        observedPhases: uniqueInts(rec.observedPhases, 0, 2),
        observedSkillSignatures: uniqueStrings(rec.observedSkillSignatures, 24),
        observedParticipantSignatures: uniqueStrings(rec.observedParticipantSignatures, 24),
        comparisons: Array.isArray(rec.comparisons)
          ? rec.comparisons
              .filter(c => c && typeof c === 'object' && typeof c.note === 'string')
              .slice(-MAX_V33_PHENOM_COMPARISONS)
              .map(c => ({
                day: Number.isInteger(c.day) ? c.day : 1,
                areaId: Number.isInteger(c.areaId) ? c.areaId : null,
                phase: Number.isInteger(c.phase) ? c.phase : 0,
                diffLabel: String(c.diffLabel || '別条件の観察'),
                note: String(c.note).slice(0, 180)
              }))
          : []
      };
    }
  }

  // Achievements (once earned, never lost)
  if (raw.achievements && typeof raw.achievements === 'object' && !Array.isArray(raw.achievements)) {
    const validIds = new Set(RESEARCH_ACHIEVEMENTS.map(a => a.id));
    for (const [achId, rec] of Object.entries(raw.achievements)) {
      if (!validIds.has(achId) || !rec || typeof rec !== 'object') continue;
      out.achievements[achId] = {
        earnedAtDay: Number.isInteger(rec.earnedAtDay) && rec.earnedAtDay > 0 ? rec.earnedAtDay : 1
      };
    }
  }

  out.equippedTitleId = typeof raw.equippedTitleId === 'string' && out.achievements[raw.equippedTitleId]
    ? raw.equippedTitleId
    : null;
  out.selectedGoalId = typeof raw.selectedGoalId === 'string' ? raw.selectedGoalId : null;

  // Milestones
  if (raw.milestones && typeof raw.milestones === 'object' && !Array.isArray(raw.milestones)) {
    for (const [k, v] of Object.entries(raw.milestones)) {
      if (typeof k === 'string' && v && typeof v === 'object' && typeof v.label === 'string') {
        out.milestones[k] = {
          day: Number.isInteger(v.day) && v.day > 0 ? v.day : null,
          label: String(v.label).slice(0, 140),
          detail: String(v.detail || '').slice(0, 200)
        };
      }
    }
  }

  out.seenObservationKeys = uniqueStrings(raw.seenObservationKeys, 400);

  // Ver.3.3.2 idempotent legacy migration (version 1 -> 2):
  // For old saves where A01 is NOT yet confirmed, retain only skill usages provably earned
  // in formal expeditions and re-evaluate unsubstantiated skill aggregates without wiping
  // legitimate observations, confirmed research, or story progress.
  if (rawVersion < V33_SCHEMA_VERSION && !out.tasks.A01?.completed) {
    reconcileLegacyExpeditionSkillEvidence(out, g);
  }
  out.version = V33_SCHEMA_VERSION;
  return out;
}

export function ensureV33State(g) {
  if (!g || typeof g !== 'object') return null;
  const st = ensureStoryState(g);
  if (!st.v33 || typeof st.v33 !== 'object') {
    st.v33 = createFreshV33State();
  } else {
    st.v33 = sanitizeV33State(st.v33, g);
  }
  return st.v33;
}

/* ==========================================================================
   POST-GAME UNLOCK CHECK (Item 08 & 67)
   - Formal clear is `g.done.includes(5)`.
   - Fresh playthroughs naturally complete `ch7_05_new_dream_era` before
     entering post-game.
   - Legacy cleared saves (where `g.done.includes(5)` and epilogue is in
     `unlockedReplays` without fabricating `completed`) unlock cleanly too!
   ========================================================================== */

export function isPostGameUnlocked(g) {
  if (!g || !Array.isArray(g.done) || !g.done.includes(5)) return false;
  const st = g.story;
  if (!st) return false;
  if (st.v33?.unlocked) return true;
  const epilogueDone = Array.isArray(st.completed) && st.completed.includes('ch7_05_new_dream_era');
  const legacyCleared = Array.isArray(st.unlockedReplays) && st.unlockedReplays.includes('ch7_05_new_dream_era');
  return epilogueDone || legacyCleared;
}

export function syncPostGameUnlock(g) {
  if (!g) return false;
  const v33 = ensureV33State(g);
  if (!v33) return false;
  if (isPostGameUnlocked(g)) {
    if (!v33.unlocked) {
      v33.unlocked = true;
      v33.unlockedAtDay = game.day(g);
    }
    if (!v33.milestones.postGameStart) {
      v33.milestones.postGameStart = {
        day: v33.unlockedAtDay || game.day(g),
        label: 'クリア後の新しい研究を開始',
        detail: '六地域の夢の循環が戻り、ティティ自身の疑問から始まる高度研究が幕を開けた。'
      };
    }
    return true;
  }
  return false;
}

/* ==========================================================================
   HELPERS FOR REAL EVIDENCE INSPECTION (NO FABRICATION)
   ========================================================================== */

function getSimFriendshipCount(g, simStory, simEnabled) {
  if (!simEnabled || !simStory?.queryRelationships) return 0;
  try {
    const edges = simStory.queryRelationships(null, {minAffinity: 45}) || [];
    const alive = new Set((g?.pets || []).map(p => p.uid));
    return edges.filter(e => {
      const a = e.aUid ?? e.uidA ?? e.edge?.a;
      const b = e.bUid ?? e.uidB ?? e.edge?.b;
      return alive.has(a) && alive.has(b);
    }).length;
  } catch {
    return 0;
  }
}

export function hasSameSpeciesPair(g) {
  if (!Array.isArray(g?.pets) || g.pets.length < 2) return false;
  const counts = {};
  for (const p of g.pets) {
    counts[p.id] = (counts[p.id] || 0) + 1;
    if (counts[p.id] >= 2) return true;
  }
  return false;
}

export function hasAnyEvolutionHistory(g) {
  if (!Array.isArray(g?.pets)) return false;
  return g.pets.some(p => Array.isArray(p.history) && p.history.length >= 2);
}

export function hasAnyFusionHistory(g) {
  if (!Array.isArray(g?.pets)) return false;
  return g.pets.some(p => Boolean(p.fusion));
}

function getCompletedTaskIds(v33) {
  return Object.entries(v33?.tasks || {})
    .filter(([, rec]) => rec?.completed)
    .map(([id]) => id);
}

export function isResearchTaskCompleted(g, taskId) {
  return Boolean(g?.story?.v33?.tasks?.[taskId]?.completed);
}

export function getCompletedResearchCount(g) {
  return getCompletedTaskIds(g?.story?.v33).length;
}

export function isMajorResearchReadyForArc6(g) {
  const v33 = g?.story?.v33;
  if (!v33) return false;
  return STORY_REQUIRED_TASK_IDS.every(id => Boolean(v33.tasks?.[id]?.completed));
}

/* ==========================================================================
   EVALUATE ALL 18 ADVANCED RESEARCH TASKS (PURE / SIDE-EFFECT FREE)
   ========================================================================== */

function buildTaskEvidenceAndProgress(task, g, v33, ctx = {}) {
  const lang = getLang();
  const isJa = lang === 'ja';
  const isCjk = isJa || lang === 'zh-TW';
  const P = (ja, en, es, pt, zh, ko) => pick(ja, en, es, pt, zh, ko, lang);
  const locTask = isJa ? task : locResearchTask(task);
  const {simStory = null, simEnabled = false} = ctx;
  const agg = v33.aggregates;
  const pets = Array.isArray(g?.pets) ? g.pets : [];
  const catalogSpeciesCount = Array.isArray(g?.catalog?.species) ? g.catalog.species.length : 0;
  const completedIds = new Set(getCompletedTaskIds(v33));
  const simFriends = getSimFriendshipCount(g, simStory, simEnabled);
  const albumCount = Array.isArray(g?.story?.album) ? g.story.album.length : 0;
  const phenomDiscoveredCount = Object.values(v33.phenomena || {}).filter(p => p?.discovered).length;

  const partyNames = (g?.party || [])
    .map(uid => {
      const p = pets.find(x => x.uid === uid);
      return p ? displayPetName(p) : null;
    })
    .filter(Boolean);
  const samplePetNames = pets.slice(0, 3).map(p => displayPetName(p));
  const areaNamesObserved = agg.postClearVisitedAreas.map(id => locAreaName(id)).filter(Boolean);
  const skillsObservedLabels = agg.skillsObserved.map(sk => locSkill(sk));
  const sep = isCjk ? '・' : ', ';
  const companionsFallback = P('仲間たち', 'our companions', 'nuestros compañeros', 'nossos companheiros', '夥伴們', '동료들');
  const sampleJoined = samplePetNames.join(sep) || companionsFallback;

  let checks = [];
  let dynamicFact = '';
  let dynamicComparison = '';

  switch (task.id) {
    case 'L01': {
      const diversityOk = catalogSpeciesCount >= 6 || pets.length >= 2;
      const obsOk = agg.postClearObsCount >= 1;
      const obsN = Math.min(1, agg.postClearObsCount);
      checks = [
        {
          label: P(
            `仲間の多様性（図鑑 ${catalogSpeciesCount}/6種 または 仲間 ${pets.length}/2体）`,
            `Companion diversity (Grimoire ${catalogSpeciesCount}/6 species or ${pets.length}/2 companions)`,
            `Diversidad de compañeros (Grimorio ${catalogSpeciesCount}/6 esp. o ${pets.length}/2 compañeros)`,
            `Diversidade de companheiros (Grimório ${catalogSpeciesCount}/6 esp. ou ${pets.length}/2 companheiros)`,
            `夥伴的多樣性（圖鑑 ${catalogSpeciesCount}/6種 或 夥伴 ${pets.length}/2位）`,
            `동료의 다양성 (도감 ${catalogSpeciesCount}/6종 또는 동료 ${pets.length}/2마리)`
          ),
          done: diversityOk
        },
        {
          label: P(
            `クリア後の仲間・生命観察（${obsN}/1件）`,
            `Post-clear companion/life observation (${obsN}/1)`,
            `Observación de vida tras la historia (${obsN}/1)`,
            `Observação de vida no pós-jogo (${obsN}/1)`,
            `通關後的夥伴・生命觀察（${obsN}/1件）`,
            `엔딩 후 동료 · 생명 관찰 (${obsN}/1건)`
          ),
          done: obsOk
        }
      ];
      dynamicFact = P(
        `現在までに${catalogSpeciesCount}種のトイメルを図鑑へ記録し、工房には${pets.length}体の仲間（${samplePetNames.join('・') || '仲間たち'}など）が暮らしている。`,
        `Recorded ${catalogSpeciesCount} Toymel species in the Grimoire so far, with ${pets.length} companions (${sampleJoined}) now living in the workshop.`,
        `Se han registrado ${catalogSpeciesCount} especies Toymel en el Grimorio y ${pets.length} compañeros (${sampleJoined}) viven ahora en el taller.`,
        `Foram registradas ${catalogSpeciesCount} espécies Toymel no Grimório, e ${pets.length} companheiros (${sampleJoined}) vivem agora na oficina.`,
        `至今已在圖鑑記錄了 ${catalogSpeciesCount} 種托伊梅爾，工房裡正生活著 ${pets.length} 位夥伴（如${sampleJoined}等）。`,
        `지금까지 ${catalogSpeciesCount}종의 토이멜을 도감에 기록했고, 공방에는 ${pets.length}마리의 동료(${sampleJoined} 등)가 함께 살고 있다.`
      );
      dynamicComparison = P(
        '異なる種族を並べて観察すると、属性や探索能力だけでなく日々の仕草や得意分野にも明確な広がりが見られた。',
        'Observing different species side by side revealed wide differences not only in attributes and field skills, but in everyday gestures and favorite pastimes.',
        'Observar distintas especies juntas reveló claras diferencias no solo en atributos y habilidades, sino también en gestos y aficiones diarias.',
        'Observar espécies diferentes lado a lado revelou amplas diferenças não só em atributos e habilidades, mas nos gestos e hábitos do dia a dia.',
        '將不同種族並列觀察後發現，不只是屬性與探索能力，連日常的小動作與擅長的事物都展現出鮮明的多樣性。',
        '서로 다른 종족을 나란히 관찰해 보니, 속성과 탐험 능력뿐만 아니라 일상의 작은 몸짓과 잘하는 일에서도 뚜렷한 다양성이 드러났다.'
      );
      break;
    }
    case 'L02': {
      const distinctObserved = agg.observedPetUids.length;
      const multiPetOk = distinctObserved >= 2 || (pets.length >= 2 && agg.careObsCount + agg.postClearObsCount >= 2);
      const samePair = hasSameSpeciesPair(g);
      const obsD = Math.min(2, distinctObserved);
      const obsP = Math.min(2, agg.postClearObsCount);
      checks = [
        {
          label: P(
            `異なる複数個体の観察・記録（${obsD}/2体）`,
            `Observe & record multiple distinct companions (${obsD}/2)`,
            `Observa y registra varios compañeros distintos (${obsD}/2)`,
            `Observe e registre vários companheiros distintos (${obsD}/2)`,
            `觀察並記錄多位不同個體（${obsD}/2位）`,
            `서로 다른 여러 개체 관찰 · 기록 (${obsD}/2마리)`
          ),
          done: distinctObserved >= 2
        },
        {
          label: P(
            `クリア後の個性比較・交流（${obsP}/2件）`,
            `Post-clear personality comparisons & moments (${obsP}/2)`,
            `Comparaciones de personalidad y encuentros (${obsP}/2)`,
            `Comparações de personalidade e encontros (${obsP}/2)`,
            `通關後的個性比較・互動（${obsP}/2件）`,
            `엔딩 후 개성 비교 · 교류 (${obsP}/2건)`
          ),
          done: multiPetOk && agg.postClearObsCount >= 2
        }
      ];
      dynamicFact = samePair
        ? P(
            `同じ種族の仲間同士を含め、${Math.max(2, distinctObserved)}体以上の個体をクリア後に観察・比較した。`,
            `Observed and compared ${Math.max(2, distinctObserved)} or more individuals after clearing the story, including Toymel of the same species.`,
            `Se observaron y compararon ${Math.max(2, distinctObserved)} o más individuos tras la historia, incluidos Toymel de la misma especie.`,
            `Foram observados e comparados ${Math.max(2, distinctObserved)} ou mais indivíduos no pós-jogo, incluindo Toymel da mesma espécie.`,
            `在通關後觀察並比較了包含同種族夥伴在內的 ${Math.max(2, distinctObserved)} 位以上個體。`,
            `같은 종족 동료를 포함해 ${Math.max(2, distinctObserved)}마리 이상의 개체를 엔딩 이후 관찰하고 비교했다.`
          )
        : P(
            `${Math.max(1, distinctObserved)}体以上の仲間（${samplePetNames.join('・') || '仲間たち'}）それぞれの様子を丁寧に観察した。`,
            `Carefully observed ${Math.max(1, distinctObserved)} or more companions (${sampleJoined}) in their own daily rhythms.`,
            `Se observó con cuidado a ${Math.max(1, distinctObserved)} o más compañeros (${sampleJoined}) en su propio ritmo cotidiano.`,
            `Foram observados com cuidado ${Math.max(1, distinctObserved)} ou mais companheiros (${sampleJoined}) em seu próprio ritmo cotidiano.`,
            `細心觀察了 ${Math.max(1, distinctObserved)} 位以上夥伴（${sampleJoined}）各自的日常模樣。`,
            `${Math.max(1, distinctObserved)}마리 이상의 동료(${sampleJoined})가 지내는 각자의 일상을 세심히 관찰했다.`
          );
      dynamicComparison = samePair
        ? P(
            '同じ種族であっても反応の速さや好み、これまでの歩みによってまったく違う表情を見せることが確認できた。',
            'Even Toymel of the very same species showed remarkably different expressions depending on their temperament, preferences, and shared history.',
            'Incluso los Toymel de la misma especie mostraron expresiones muy distintas según su carácter, gustos e historia compartida.',
            'Mesmo Toymel da mesma espécie mostraram expressões muito distintas conforme seu temperamento, gostos e história compartilhada.',
            '確認了即使是同一種族，也會因反應快慢、喜好以及一路走來的經歷，而展現出截然不同的神情。',
            '같은 종족이라도 반응 속도나 취향, 지금까지 걸어온 발자취에 따라 전혀 다른 표정을 짓는다는 사실을 확인했다.'
          )
        : P(
            '異なる種族・異なる経験を持つ仲間同士を比べ、名前と日々がそれぞれの個性をくっきり際立たせていることが分かった。',
            'Comparing companions of different species and experiences showed how every name and shared day brings each individuality into sharp relief.',
            'Al comparar compañeros de distintas especies y vivencias, se vio cómo cada nombre y cada día compartido resalta su singularidad.',
            'Comparar companheiros de espécies e vivências diferentes mostrou como cada nome e cada dia compartilhado realça sua individualidade.',
            '比較不同種族與不同經歷的夥伴後明白，名字與共同度過的每一天，正讓各自的個性更加鮮明立體。',
            '다른 종족과 다른 경험을 지닌 동료들을 비교해 보니, 이름과 함께 보낸 나날이 각자의 개성을 또렷이 빛나게 한다는 것을 알게 되었다.'
          );
      break;
    }
    case 'L03': {
      const grownPet = pets.find(p => game.level(p) >= 5 || (p.bond || 0) >= 5);
      const multiAngle = agg.postClearObsCount + agg.careObsCount >= 3;
      const gCnt = Math.min(3, agg.postClearObsCount + agg.careObsCount);
      checks = [
        {
          label: P(
            '十分に経験を積んだ仲間（Lv.5以上 または 親密度5以上）',
            'Experienced companion (Lv. 5+ or Bond 5+)',
            'Compañero con experiencia (Nv. 5+ o Vínculo 5+)',
            'Companheiro experiente (Nv. 5+ ou Vínculo 5+)',
            '累積充足經驗的夥伴（Lv.5以上 或 親密度5以上）',
            '충분히 경험을 쌓은 동료 (Lv.5 이상 또는 친밀도 5 이상)'
          ),
          done: Boolean(grownPet)
        },
        {
          label: P(
            `多角的な成長観察記録（${gCnt}/3件）`,
            `Multi-angle growth observations (${gCnt}/3)`,
            `Observaciones variadas de crecimiento (${gCnt}/3)`,
            `Observações variadas de crescimento (${gCnt}/3)`,
            `多角度的成長觀察紀錄（${gCnt}/3件）`,
            `다각적인 성장 관찰 기록 (${gCnt}/3건)`
          ),
          done: multiAngle
        }
      ];
      dynamicFact = grownPet
        ? P(
            `${grownPet.name}（Lv.${game.level(grownPet)}・親密度${grownPet.bond}）をはじめ、経験を積んだ仲間たちの歩みを複数の場面で観察した。`,
            `Observed experienced companions—including ${displayPetName(grownPet)} (Lv. ${game.level(grownPet)} · Bond ${grownPet.bond})—across multiple situations.`,
            `Se observó en diversas situaciones a compañeros con experiencia, entre ellos ${displayPetName(grownPet)} (Nv. ${game.level(grownPet)} · Vínculo ${grownPet.bond}).`,
            `Foram observados em várias situações companheiros experientes, incluindo ${displayPetName(grownPet)} (Nv. ${game.level(grownPet)} · Vínculo ${grownPet.bond}).`,
            `在多個場合觀察了以${displayPetName(grownPet)}（Lv.${game.level(grownPet)}・親密度${grownPet.bond}）為首、累積豐富經驗的夥伴們的成長軌跡。`,
            `${displayPetName(grownPet)}(Lv.${game.level(grownPet)} · 친밀도 ${grownPet.bond})를 비롯해 경험을 쌓은 동료들의 발자취를 여러 장면에서 관찰했다.`
          )
        : P(
            '経験を積んだ仲間たちの日々の変化を複数の角度から観察した。',
            'Observed how experienced companions grow and change from several different angles.',
            'Se observó desde varios ángulos cómo crecen y cambian los compañeros con experiencia.',
            'Foi observado sob vários ângulos como os companheiros experientes crescem e mudam.',
            '從多個角度觀察了累積經驗的夥伴們在日常中的細微變化。',
            '경험을 쌓은 동료들의 일상 속 변화를 여러 각도에서 관찰했다.'
          );
      dynamicComparison = P(
        '覚醒直後のぎこちない仕草と、探索や育成を重ねた後の落ち着いた振る舞いを比べると、経験が確かに個性を深めている。',
        'Comparing their hesitant first steps after awakening with their poised confidence after many expeditions proves that experience genuinely deepens who they are.',
        'Comparar sus primeros pasos tímidos al despertar con su serenidad tras varias expediciones confirma que la experiencia profundiza su carácter.',
        'Comparar os passos tímidos logo após o despertar com a tranquilidade após várias expedições confirma que a experiência aprofunda quem eles são.',
        '將剛甦醒時生澀的舉止，與歷經多次探索和培育後沉穩的姿態相比，能清楚看見經驗確實深化了他們的個性。',
        '갓 깨어났을 때의 서툰 몸짓과 탐험과 육성을 거듭한 뒤의 차분한 모습을 비교하면, 경험이 분명 개성을 깊어지게 한다는 것을 알 수 있다.'
      );
      break;
    }
    case 'A01': {
      const skillCount = agg.skillsObserved.length;
      const skShown = skillsObservedLabels.slice(0, 3).join(sep) || P('探索能力', 'field skills', 'habilidades de campo', 'habilidades de campo', '探索能力', '탐험 능력');
      checks = [
        {
          label: P(
            `クリア後の正式探索で異なる2種類以上の能力を使用（${Math.min(2, skillCount)}/2種）`,
            `Use 2+ distinct skills on formal post-clear expeditions (${Math.min(2, skillCount)}/2)`,
            `Usa 2+ habilidades distintas en expediciones tras la historia (${Math.min(2, skillCount)}/2)`,
            `Use 2+ habilidades distintas em expedições pós-jogo (${Math.min(2, skillCount)}/2)`,
            `於通關後的正式探索中使用2種以上不同能力（${Math.min(2, skillCount)}/2種）`,
            `엔딩 후 정식 탐험에서 서로 다른 능력 2종 이상 사용 (${Math.min(2, skillCount)}/2종)`
          ),
          done: skillCount >= 2
        }
      ];
      dynamicFact = P(
        `クリア後の正式探索で「${agg.skillsObserved.slice(0, 3).join('・') || '探索能力'}」を実際に使い、再生後の環境にどう応えるかを確かめた。`,
        `Used ${skShown} during formal post-clear expeditions to witness how restored lands respond.`,
        `Se emplearon ${skShown} en expediciones formales tras la historia para observar cómo responden las regiones restauradas.`,
        `Foram usadas ${skShown} em expedições formais no pós-jogo para observar como as regiões restauradas respondem.`,
        `於通關後的正式探索實際施展「${skShown}」，確認再生後的環境如何作出回應。`,
        `엔딩 후 정식 탐험에서 '${skShown}' 능력을 직접 사용해 보고, 복원된 환경이 어떻게 화답하는지 확인했다.`
      );
      dynamicComparison = P(
        '修復前には障害を開くための力として見えていた能力が、修復後は自然や野生トイメルと響き合う力として働いている。',
        'Skills that once seemed merely ways to clear obstacles now act as living harmonics—answering nature and wild Toymel alike.',
        'Habilidades que antes solo despejaban obstáculos actúan ahora como armonías vivas que dialogan con la naturaleza y los Toymel silvestres.',
        'Habilidades que antes apenas abriam caminhos agora atuam como harmonias vivas que respondem à natureza e aos Toymel selvagens.',
        '修復前看似只用來排除障礙的能力，在修復後成了與大自然和野生托伊梅爾共鳴對話的柔和力量。',
        '복원 전에는 장애물을 여는 힘으로만 보이던 능력이, 복원 후에는 자연과 야생 토이멜에 화답하는 조화로운 힘으로 작용하고 있다.'
      );
      break;
    }
    case 'A02': {
      const skills2 = agg.skillsObserved.length >= 2;
      const multi2 = agg.multiSkillObsCount >= 2;
      const skShown = skillsObservedLabels.slice(0, 4).join(sep) || P('複数の能力', 'multiple skills', 'varias habilidades', 'várias habilidades', '多種能力', '여러 능력');
      checks = [
        {
          label: P(
            `正式探索で異なる2種類以上の能力を使用（${Math.min(2, agg.skillsObserved.length)}/2種）`,
            `Use 2+ distinct skills on formal expeditions (${Math.min(2, agg.skillsObserved.length)}/2)`,
            `Usa 2+ habilidades distintas en expediciones (${Math.min(2, agg.skillsObserved.length)}/2)`,
            `Use 2+ habilidades distintas em expedições (${Math.min(2, agg.skillsObserved.length)}/2)`,
            `於正式探索中使用2種以上不同能力（${Math.min(2, agg.skillsObserved.length)}/2種）`,
            `정식 탐험에서 서로 다른 능력 2종 이상 사용 (${Math.min(2, agg.skillsObserved.length)}/2종)`
          ),
          done: skills2
        },
        {
          label: P(
            `複数能力を活かした正式探索・複合調査（${Math.min(2, agg.multiSkillObsCount)}/2回）`,
            `Multi-skill expeditions & paired surveys (${Math.min(2, agg.multiSkillObsCount)}/2)`,
            `Expediciones y estudios con varias habilidades (${Math.min(2, agg.multiSkillObsCount)}/2)`,
            `Expedições e estudos combinando habilidades (${Math.min(2, agg.multiSkillObsCount)}/2)`,
            `結合多種能力的正式探索・複合調查（${Math.min(2, agg.multiSkillObsCount)}/2次）`,
            `복합 능력을 활용한 정식 탐험 · 연계 조사 (${Math.min(2, agg.multiSkillObsCount)}/2회)`
          ),
          done: multi2
        }
      ];
      dynamicFact = P(
        `「${agg.skillsObserved.slice(0, 4).join('・') || '複数の能力'}」を正式探索の中で組み合わせ、それぞれの役割分担を記録した。`,
        `Combined ${skShown} across formal expeditions and documented how companions share roles.`,
        `Se combinaron ${skShown} en expediciones formales y se registró cómo se reparten los papeles los compañeros.`,
        `Foram combinadas ${skShown} em expedições formais, registrando como os companheiros dividem seus papéis.`,
        `在正式探索中搭配運用「${skShown}」，記錄下夥伴之間彼此分工合作的方式。`,
        `정식 탐험 속에서 '${skShown}' 능력을 조합해 활용하며 각자의 역할 분담을 기록했다.`
      );
      dynamicComparison = P(
        '単独の能力では気づきにくい地形や気配も、異なる力を持つ仲間が並ぶことで互いに補い合えることが見えてきた。',
        'Subtle terrain shifts and hidden traces that a single skill might miss become unmistakable when companions with complementary gifts walk side by side.',
        'Indicios sutiles del terreno que una sola habilidad pasaría por alto se vuelven evidentes cuando caminan juntos compañeros con dones complementarios.',
        'Sinais sutis do terreno que uma só habilidade deixaria passar ficam claros quando companheiros de dons complementares caminham lado a lado.',
        '單靠一種能力難以察覺的地形與氣息，只要擁有不同天賦的夥伴並肩同行，就能彼此補足、清晰顯現。',
        '혼자만의 능력으로는 놓치기 쉬운 지형과 기척도, 서로 다른 힘을 지닌 동료가 나란히 서면 보완해 낼 수 있음이 드러났다.'
      );
      break;
    }
    case 'A03': {
      const skills3 = agg.skillsObserved.length >= 3;
      const resonanceEvidence = agg.tripleSkillObsCount + agg.multiSkillObsCount + phenomDiscoveredCount;
      checks = [
        {
          label: P(
            `正式探索で3種類以上の能力を使用（${Math.min(3, agg.skillsObserved.length)}/3種）`,
            `Use 3+ distinct skills on formal expeditions (${Math.min(3, agg.skillsObserved.length)}/3)`,
            `Usa 3+ habilidades distintas en expediciones (${Math.min(3, agg.skillsObserved.length)}/3)`,
            `Use 3+ habilidades distintas em expedições (${Math.min(3, agg.skillsObserved.length)}/3)`,
            `於正式探索中使用3種以上能力（${Math.min(3, agg.skillsObserved.length)}/3種）`,
            `정식 탐험에서 3종 이상 능력 사용 (${Math.min(3, agg.skillsObserved.length)}/3종)`
          ),
          done: skills3
        },
        {
          label: P(
            `複数能力の連携・共鳴観察（${Math.min(3, resonanceEvidence)}/3件）`,
            `Multi-skill cooperation & resonance records (${Math.min(3, resonanceEvidence)}/3)`,
            `Registros de cooperación y resonancia (${Math.min(3, resonanceEvidence)}/3)`,
            `Registros de cooperação e ressonância (${Math.min(3, resonanceEvidence)}/3)`,
            `多能力協力・共鳴觀察紀錄（${Math.min(3, resonanceEvidence)}/3件）`,
            `다중 능력 연계 · 공명 관찰 기록 (${Math.min(3, resonanceEvidence)}/3건)`
          ),
          done: resonanceEvidence >= 3
        }
      ];
      dynamicFact = P(
        `${agg.skillsObserved.length}種の能力の探索実績と${phenomDiscoveredCount > 0 ? `${phenomDiscoveredCount}種の魔法現象観察を含む` : ''}複数体の連携記録を整理した。`,
        `Synthesized field records across ${agg.skillsObserved.length} distinct skills${phenomDiscoveredCount > 0 ? ` alongside ${phenomDiscoveredCount} observed magic phenomena` : ''} and multi-companion cooperation.`,
        `Se reunieron registros de ${agg.skillsObserved.length} habilidades distintas${phenomDiscoveredCount > 0 ? ` junto a ${phenomDiscoveredCount} fenómenos mágicos observados` : ''} y cooperación entre compañeros.`,
        `Foram sintetizados registros de ${agg.skillsObserved.length} habilidades distintas${phenomDiscoveredCount > 0 ? ` junto a ${phenomDiscoveredCount} fenômenos mágicos observados` : ''} e cooperação entre companheiros.`,
        `整理了 ${agg.skillsObserved.length} 種能力的探索實績，以及${phenomDiscoveredCount > 0 ? `包含 ${phenomDiscoveredCount} 種魔法現象觀察在內的` : ''}多位夥伴協力紀錄。`,
        `${agg.skillsObserved.length}종 능력의 탐험 실적과 ${phenomDiscoveredCount > 0 ? `${phenomDiscoveredCount}종의 마법 현상 관찰을 포함한 ` : ''}여러 동료의 협력 기록을 정리했다.`
      );
      dynamicComparison = P(
        '異なる能力が同じ場で重なるとき、単なる足し算ではなく環境そのものが応える柔らかな「共鳴」が生まれる。',
        'When distinct gifts overlap in the same place, the result is never mere addition—it is a gentle resonance that the world itself answers.',
        'Cuando dones distintos coinciden en un mismo lugar, no es una simple suma: nace una resonancia suave a la que el propio mundo responde.',
        'Quando dons distintos se encontram no mesmo lugar, não é mera soma — nasce uma ressonância suave à qual o próprio mundo responde.',
        '當不同的能力在同一處交會時，並非單純相加，而是會誕生連環境本身都為之回應的柔和「共鳴」。',
        '서로 다른 능력이 한 자리에서 겹칠 때, 단순한 합을 넘어 환경 그 자체가 화답하는 부드러운 「공명」이 피어난다.'
      );
      break;
    }
    case 'S01': {
      const hasTwo = pets.length >= 2;
      const coCount = agg.coplayObsCount + agg.careObsCount;
      const who = partyNames.length ? partyNames.join(sep) : sampleJoined;
      checks = [
        {
          label: P(
            `仲間が2体以上いる（現在 ${pets.length}体）`,
            `Have 2+ Toymel companions (currently ${pets.length})`,
            `Tener 2+ compañeros Toymel (ahora ${pets.length})`,
            `Ter 2+ companheiros Toymel (agora ${pets.length})`,
            `擁有2位以上夥伴（目前 ${pets.length}位）`,
            `동료가 2마리 이상 있음 (현재 ${pets.length}마리)`
          ),
          done: hasTwo
        },
        {
          label: P(
            `クリア後の交流・共同観察（${Math.min(2, coCount)}/2回）`,
            `Post-clear shared moments & interactions (${Math.min(2, coCount)}/2)`,
            `Momentos compartidos tras la historia (${Math.min(2, coCount)}/2)`,
            `Momentos compartilhados no pós-jogo (${Math.min(2, coCount)}/2)`,
            `通關後的互動・共同觀察（${Math.min(2, coCount)}/2次）`,
            `엔딩 후 교류 · 공동 관찰 (${Math.min(2, coCount)}/2회)`
          ),
          done: coCount >= 2
        }
      ];
      dynamicFact = P(
        `${partyNames.length ? partyNames.join('・') : samplePetNames.join('・') || '仲間たち'}とともに星屑工房や探索先で過ごす時間を丁寧に記録した。`,
        `Recorded shared moments with ${who} in Stardust Workshop and out on the trail.`,
        `Se registraron momentos compartidos con ${who} en el Taller Estelar y en el camino.`,
        `Foram registrados momentos compartilhados com ${who} na Oficina Estelar e nas trilhas.`,
        `細心記錄了與${who}在星屑工房及探索途中共同度過的時光。`,
        `${who}와 함께 별가루 공방과 탐험지에서 보낸 시간을 정성껏 기록했다.`
      );
      dynamicComparison = P(
        '一匹だけで過ごす静かな時間と、仲間がそばにいる時間を比べると、互いの気配が安心感を生んでいるのが分かる。',
        'Comparing quiet solitary moments with time spent beside another companion showed how mutual presence creates an immediate sense of warmth and safety.',
        'Comparar los ratos en solitario con el tiempo junto a otro compañero muestra cómo la presencia mutua brinda calidez y tranquilidad.',
        'Comparar momentos sozinhos com o tempo ao lado de outro companheiro mostra como a presença mútua traz calor e tranquilidade.',
        '比較獨處的靜謐片刻與夥伴在身旁的時光，可以感受到彼此的存在自然帶來了溫暖與安心。',
        '혼자 보내는 고요한 시간과 동료가 곁에 있는 시간을 비교해 보면, 서로의 기척이 따뜻한 안도감을 낳고 있음을 알 수 있다.'
      );
      break;
    }
    case 'S02': {
      const supportScore = agg.returnWithPartyCount + agg.coplayObsCount + (simFriends > 0 ? 1 : 0);
      checks = [
        {
          label: P(
            `2体以上での探索帰還または共同生活記録（${Math.min(2, supportScore)}/2件）`,
            `Return from expeditions with 2+ companions or log shared life (${Math.min(2, supportScore)}/2)`,
            `Regresa con 2+ compañeros o registra convivencia (${Math.min(2, supportScore)}/2)`,
            `Retorne com 2+ companheiros ou registre convivência (${Math.min(2, supportScore)}/2)`,
            `以2位以上編隊探索歸來或記錄共同生活（${Math.min(2, supportScore)}/2件）`,
            `2마리 이상 탐험 귀환 또는 공동 생활 기록 (${Math.min(2, supportScore)}/2건)`
          ),
          done: supportScore >= 2
        }
      ];
      dynamicFact = simFriends > 0
        ? P(
            `複数体での探索や工房での寄り添い、そして実際に芽生えた仲間同士の親しい関係（${simFriends}組）を観察した。`,
            `Observed multi-companion journeys, workshop companionship, and ${simFriends} genuine friendships blossoming between companions.`,
            `Se observaron viajes en grupo, compañía en el taller y ${simFriends} amistades genuinas floreciendo entre compañeros.`,
            `Foram observadas viagens em grupo, convivência na oficina e ${simFriends} amizades genuínas florescendo entre companheiros.`,
            `觀察了多位夥伴的同行探索、工房裡的相伴時光，以及夥伴間實際萌芽的深厚友誼（${simFriends}組）。`,
            `함께한 탐험과 공방에서의 나란한 일상, 그리고 동료들 사이에 실제로 싹튼 친밀한 인연(${simFriends}쌍)을 관찰했다.`
          )
        : P(
            '2体以上の編成での探索や日々の育成・休息を通じて、仲間たちが自然に歩調を合わせて支え合う姿を観察した。',
            'Observed how companions match each other’s pace and support one another across multi-companion expeditions, care, and rest.',
            'Se observó cómo los compañeros acompasan su paso y se apoyan mutuamente en expediciones, cuidados y descansos.',
            'Foi observado como os companheiros ajustam o passo e apoiam uns aos outros em expedições, cuidados e descansos.',
            '透過2位以上編隊的探索及日常培育與休憩，觀察到夥伴們自然調整步調、互相扶持的模樣。',
            '2마리 이상 편성으로 나선 탐험과 일상 속 육성 · 휴식을 통해 동료들이 자연스레 발걸음을 맞추고 서로 돕는 모습을 관찰했다.'
          );
      dynamicComparison = P(
        '探索の疲労を分け合い、工房で隣り合って休む姿は、研究対象ではなく「共に暮らす仲間」そのものだった。',
        'Sharing the weariness of the road and resting side by side in the workshop reveals they are never mere subjects—they are true companions living together.',
        'Compartir el cansancio del camino y descansar juntos en el taller demuestra que no son simples objetos de estudio, sino verdaderos compañeros de vida.',
        'Dividir o cansaço da trilha e descansar lado a lado na oficina mostra que eles não são meros objetos de estudo, mas verdadeiros companheiros de vida.',
        '分擔探索的疲憊、在工房裡肩並肩歇息的模樣，說明他們並非研究對象，而是真正的「共同生活夥伴」。',
        '탐험의 피로를 나누고 공방에서 나란히 쉬는 모습은 단순한 연구 대상이 아니라 「함께 살아가는 동료」 그 자체였다.'
      );
      break;
    }
    case 'S03': {
      const bond4Count = pets.filter(p => (p.bond || 0) >= 4).length;
      const bond8Count = pets.filter(p => (p.bond || 0) >= 8).length;
      const bondOk = bond4Count >= 2 || bond8Count >= 1;
      const relCount = agg.coplayObsCount + agg.returnWithPartyCount + agg.careObsCount + simFriends;
      checks = [
        {
          label: P(
            '親密度の成長（親密度4以上が2体 または 親密度8以上が1体）',
            'Deepened Bonds (2+ companions at Bond 4+, or 1+ at Bond 8+)',
            'Vínculos profundos (2+ con Vínculo 4+ o 1+ con Vínculo 8+)',
            'Vínculos profundos (2+ com Vínculo 4+ ou 1+ com Vínculo 8+)',
            '親密度的成長（2位達親密度4以上 或 1位達親密度8以上）',
            '친밀도 성장 (친밀도 4 이상 2마리 또는 친밀도 8 이상 1마리)'
          ),
          done: bondOk
        },
        {
          label: P(
            `クリア後の関係性・共同行動記録（${Math.min(4, relCount)}/4件）`,
            `Post-clear bond & shared activity records (${Math.min(4, relCount)}/4)`,
            `Registros de vínculos y actividades juntos (${Math.min(4, relCount)}/4)`,
            `Registros de vínculos e atividades juntos (${Math.min(4, relCount)}/4)`,
            `通關後的情誼・共同行動紀錄（${Math.min(4, relCount)}/4件）`,
            `엔딩 후 유대 · 공동 활동 기록 (${Math.min(4, relCount)}/4건)`
          ),
          done: relCount >= 4
        }
      ];
      dynamicFact = P(
        `親密度を深めた仲間たち（親密度4以上：${bond4Count}体）と重ねた共同行動・交流の歩みを時系列で振り返った。`,
        `Traced the shared history of deeply bonded companions (${bond4Count} at Bond 4+) across expeditions and workshop life.`,
        `Se repasó la historia compartida con los compañeros de vínculo profundo (${bond4Count} con Vínculo 4+) entre expediciones y taller.`,
        `Foi revisada a história compartilhada com os companheiros de vínculo profundo (${bond4Count} com Vínculo 4+) entre expedições e oficina.`,
        `依時間軸回顧了與深厚情誼夥伴（親密度4以上：${bond4Count}位）共同行動與互動的歷程。`,
        `친밀도를 쌓은 동료들(친밀도 4 이상: ${bond4Count}마리)과 함께한 공동 활동과 교류의 발자취를 시간순으로 되짚어 보았다.`
      );
      dynamicComparison = P(
        '出会ったばかりの頃と現在を比べると、ティティへの信頼だけでなく仲間同士の距離感も穏やかに近づいている。',
        'Compared with the earliest days, not only has their trust in Titi deepened—the gentle space between companions has grown closer too.',
        'Frente a los primeros días, no solo creció su confianza en Titi, sino que también se estrechó suavemente la cercanía entre compañeros.',
        'Em comparação aos primeiros dias, não só a confiança em Titi cresceu — a proximidade suave entre os companheiros também se fortaleceu.',
        '與初遇之時相比，不只對蒂蒂的信賴更加深厚，夥伴彼此之間的距離也溫柔地拉近了。',
        '처음 만났을 무렵과 지금을 비교해 보면, 티티를 향한 신뢰뿐 아니라 동료들 사이의 거리도 한층 다정하게 가까워졌다.'
      );
      break;
    }
    case 'E01': {
      const visited = agg.postClearVisitedAreas.length;
      const firstArea = areaNamesObserved[0] || P('修復後の地域', 'a restored region', 'una región restaurada', 'uma região restaurada', '修復後的地區', '복구된 지역');
      checks = [
        {
          label: P(
            `クリア後に修復済み地域を観察（${Math.min(1, visited)}/1地域）`,
            `Observe a restored region after clearing the story (${Math.min(1, visited)}/1)`,
            `Observa una región restaurada tras la historia (${Math.min(1, visited)}/1)`,
            `Observe uma região restaurada no pós-jogo (${Math.min(1, visited)}/1)`,
            `通關後觀察已修復地區（${Math.min(1, visited)}/1個地區）`,
            `클리어 후 복구된 지역 관찰 (${Math.min(1, visited)}/1지역)`
          ),
          done: visited >= 1
        }
      ];
      dynamicFact = P(
        `${areaNamesObserved[0] || '修復後の地域'}を再び訪れ、夢の循環が戻った後の風景と野生トイメルの気配を確かめた。`,
        `Revisited ${firstArea} to witness its landscape and wild Toymel after Dream Circulation returned.`,
        `Se visitó de nuevo ${firstArea} para contemplar el paisaje y los Toymel silvestres tras el retorno del Ciclo de Sueños.`,
        `Visitou-se novamente ${firstArea} para ver a paisagem e os Toymel selvagens após o retorno do Ciclo dos Sonhos.`,
        `再度造訪${firstArea}，確認夢之循環回歸後的風景與野生托伊梅爾的氣息。`,
        `${firstArea}에 다시 들러 꿈의 순환이 돌아온 뒤의 풍경과 야생 토이멜의 기척을 확인했다.`
      );
      dynamicComparison = P(
        '修復前の静まり返った頃と比べると、光や音、空気のめぐりがはっきりと息を吹き返している。',
        'Compared with the hushed stillness before restoration, light, sound, and air now breathe with unmistakable vitality.',
        'Frente a la quietud previa a la restauración, la luz, el sonido y el aire respiran ahora con una vitalidad inconfundible.',
        'Em comparação ao silêncio anterior à restauração, a luz, o som e o ar agora respiram com uma vitalidade inconfundível.',
        '與修復前一片寂靜的模樣相比，如今的光影、聲音與空氣流動都清晰地重拾生機。',
        '복구 전 고요히 가라앉아 있던 시절과 비교해 보면, 빛과 소리, 공기의 흐름이 뚜렷하게 생기를 되찾고 있다.'
      );
      break;
    }
    case 'E02': {
      const visited = agg.postClearVisitedAreas.length;
      checks = [
        {
          label: P(
            `全6地域の再生後観察を完了（${visited}/6地域）`,
            `Observe all 6 restored regions (${visited}/6 regions)`,
            `Observa las 6 regiones restauradas (${visited}/6)`,
            `Observe todas as 6 regiões restauradas (${visited}/6)`,
            `完成全6地區的再生後觀察（${visited}/6個地區）`,
            `6개 지역 전체의 재생 후 관찰 완료 (${visited}/6지역)`
          ),
          done: visited >= 6
        }
      ];
      dynamicFact = P(
        'こんぺいとうの森から忘れられた夢の遊園地まで、再生した六地域すべてを自らの足で巡って観察記録を揃えた。',
        'Walked all six restored regions in person, from Konpeito Forest to the Forgotten Dream Park, completing the post-restoration survey.',
        'Se recorrieron en persona las seis regiones restauradas, del Bosque Konpeito al Parque de Sueños Olvidados, completando el registro.',
        'Percorreram-se pessoalmente todas as seis regiões restauradas, da Floresta Konpeito ao Parque dos Sonhos Esquecidos, completando o levantamento.',
        '從金平糖之森到被遺忘的夢之遊樂園，親身走遍再生後的六大地區，集齊了完整的觀察紀錄。',
        '별사탕 숲부터 잊혀진 꿈의 유원지까지, 되살아난 여섯 지역 모두를 직접 걸으며 관찰 기록을 갖추었다.'
      );
      dynamicComparison = P(
        '生成・輸送・蓄積・共鳴・記憶・統合という六つの働きは、どれか一つでも欠けると成り立たない見事な連関だった。',
        'Generation, transport, storage, resonance, memory, and harmony form an unbroken circle—remove a single link, and the rhythm falters.',
        'Generación, transporte, reserva, resonancia, memoria y armonía forman un círculo inseparable: basta quitar un eslabón para que el ritmo flaquee.',
        'Geração, transporte, reserva, ressonância, memória e harmonia formam um círculo indivisível: se faltar um elo, todo o ritmo vacila.',
        '生成、輸送、蓄積、共鳴、記憶與統合這六種作用缺一不可，構成了精妙而緊密的循環。',
        '생성, 수송, 축적, 공명, 기억, 통합이라는 여섯 가지 작용은 어느 하나라도 빠지면 성립하지 않는 정교한 고리로 이어져 있었다.'
      );
      break;
    }
    case 'E03': {
      const phaseCount = agg.postClearPhasesObserved.length;
      const envObsTotal = Object.values(agg.postClearAreaObsCount).reduce((s, n) => s + n, 0);
      const compScore = agg.comparisonCount + Math.max(0, envObsTotal - 6);
      const shownComp = Math.min(3, Math.max(compScore, envObsTotal >= 8 ? 3 : compScore));
      checks = [
        {
          label: P(
            `異なる2つ以上の時間帯で地域観察（${Math.min(2, phaseCount)}/2時間帯）`,
            `Observe regions in 2+ different times of day (${Math.min(2, phaseCount)}/2)`,
            `Observa regiones en 2+ horarios distintos (${Math.min(2, phaseCount)}/2)`,
            `Observe regiões em 2+ horários diferentes (${Math.min(2, phaseCount)}/2)`,
            `於2種以上不同時段進行地區觀察（${Math.min(2, phaseCount)}/2種時段）`,
            `서로 다른 2개 이상 시간대에 지역 관찰 (${Math.min(2, phaseCount)}/2시간대)`
          ),
          done: phaseCount >= 2
        },
        {
          label: P(
            `環境条件の比較・追加観察（${shownComp}/3件）`,
            `Comparative & repeat field observations (${shownComp}/3)`,
            `Observaciones comparativas y repetidas (${shownComp}/3)`,
            `Observações comparativas e repetidas (${shownComp}/3)`,
            `環境條件比較・追加觀察（${shownComp}/3件）`,
            `환경 조건 비교·추가 관찰 (${shownComp}/3건)`
          ),
          done: compScore >= 3 || envObsTotal >= 8
        }
      ];
      const phaseNames = agg.postClearPhasesObserved.map(i => locPhase(i)).filter(Boolean);
      const phasesJoined = phaseNames.join(sep) || P('複数の時間帯', 'multiple times of day', 'varios horarios', 'vários horários', '多個時段', '여러 시간대');
      dynamicFact = P(
        `${phaseNames.join('・') || '複数の時間帯'}にわたって地域を再観察し、時間帯や訪れる仲間ごとの環境反応を記録した。`,
        `Re-observed regions across ${phasesJoined}, noting how light and wildlife respond to each hour and visiting companion.`,
        `Se reobservaron las regiones en ${phasesJoined}, anotando cómo cambian la luz y la fauna según la hora y los compañeros.`,
        `Reobservaram-se as regiões em ${phasesJoined}, anotando como a luz e a fauna respondem a cada horário e companheiro.`,
        `跨越${phasesJoined}再度觀察各地區，記錄下不同時段與同行夥伴所引起的環境反應。`,
        `${phasesJoined}에 걸쳐 지역을 다시 관찰하며, 시간대와 함께한 동료에 따라 달라지는 환경 반응을 기록했다.`
      );
      dynamicComparison = P(
        '同じ地域でも朝・昼・夜で光や音の質感、野生の気配が移り変わり、環境が生きているように呼吸していた。',
        'Even in the very same region, shifting from Day to Dusk to Night transforms the color of light, melody, and wildlife—as though the land itself were breathing.',
        'Incluso en la misma región, pasar del día al atardecer y a la noche transforma la luz, la melodía y la vida silvestre, como si la tierra respirara.',
        'Mesmo na mesma região, passar do dia ao entardecer e à noite transforma a luz, a melodia e a fauna — como se a própria terra respirasse.',
        '即使是同一座地區，隨著白天、傍晚與夜晚流轉，光影、音色與野生氣息皆不斷變化，彷彿大地本身也在呼吸。',
        '같은 지역이라도 낮, 노을, 밤에 따라 빛과 소리의 질감, 야생의 기척이 시시각각 변하며 마치 땅 자체가 살아 숨 쉬는 듯했다.'
      );
      break;
    }
    case 'M01': {
      const starter = resolveVerifiedInitialPartner(g, simStory, simEnabled);
      const actOk = agg.lineageObsCount >= 1 || agg.careObsCount >= 1 || agg.postClearObsCount >= 1;
      checks = [
        {
          label: P(
            `クリア後に誕生・育成・工房観察を記録（${actOk ? 1 : 0}/1件）`,
            `Record an awakening, care, or workshop observation after clear (${actOk ? 1 : 0}/1)`,
            `Registra un despertar, cuidado u observación tras la historia (${actOk ? 1 : 0}/1)`,
            `Registre um despertar, cuidado ou observação no pós-jogo (${actOk ? 1 : 0}/1)`,
            `通關後記錄誕生、培育或工房觀察（${actOk ? 1 : 0}/1件）`,
            `클리어 후 탄생·육성·공방 관찰 기록 (${actOk ? 1 : 0}/1건)`
          ),
          done: actOk
        }
      ];
      dynamicFact = starter.verified
        ? P(
            `最初の仲間である${starter.name}との出会いから現在まで、眠っていた玩具が生命として目覚める意味を改めて見つめ直した。`,
            `Reflected on what it means for a sleeping toy to awaken as living magic—from the first meeting with ${displayPetName({id: starter.id, name: starter.name})} to today.`,
            `Se reflexionó sobre lo que significa que un juguete dormido despierte como vida mágica, desde el primer encuentro con ${displayPetName({id: starter.id, name: starter.name})} hasta hoy.`,
            `Refletiu-se sobre o que significa um brinquedo adormecido despertar como vida mágica, desde o primeiro encontro com ${displayPetName({id: starter.id, name: starter.name})} até hoje.`,
            `回望從最初遇見${displayPetName({id: starter.id, name: starter.name})}一路走到今天，重新體會沉睡玩具甦醒為生命的深刻意義。`,
            `첫 동료인 ${displayPetName({id: starter.id, name: starter.name})}와의 만남에서 오늘에 이르기까지, 잠들어 있던 장난감이 생명으로 깨어나는 의미를 다시금 되새겼다.`
          )
        : P(
            'はじめの仲間との出会いから現在まで、眠っていた玩具に夢の核が宿り生命として目覚める意味を改めて見つめ直した。',
            'Reflected on what it means for a Dream Core to take root in a forgotten toy and awaken it to life.',
            'Se reflexionó sobre lo que significa que un Núcleo de Sueño habite un juguete olvidado y lo despierte a la vida.',
            'Refletiu-se sobre o que significa um Núcleo de Sonho habitar um brinquedo esquecido e despertá-lo para a vida.',
            `回望從最初夥伴的相遇走到今天，重新思索夢之核寄宿於沉睡玩具並甦醒為生命的意義。`,
            '첫 동료와의 만남에서 지금에 이르기까지, 잠들어 있던 장난감에 꿈의 핵이 깃들어 생명으로 깨어나는 의미를 다시금 되짚었다.'
          );
      dynamicComparison = P(
        '同じ玩具修復と覚醒の儀式であっても、迎えた日の風景や寄り添う仲間によって一つひとつの誕生はかけがえのない記憶になる。',
        'Even with the same restoration ritual, the light of the day and the companions watching beside you make every awakening a singular memory.',
        'Aunque el ritual de restauración sea el mismo, la luz de aquel día y los compañeros presentes hacen de cada despertar un recuerdo irrepetible.',
        'Mesmo com o mesmo ritual de restauração, a luz daquele dia e os companheiros por perto tornam cada despertar uma memória única.',
        '縱使修復與覺醒的儀式相同，當天映入眼簾的景色與身旁守候的夥伴，都讓每一次誕生化為無可取代的記憶。',
        '같은 장난감 복원과 각성 의식이라 해도, 맞이한 날의 풍경과 곁을 지켜 주는 동료에 따라 모든 탄생은 둘도 없는 기억이 된다.'
      );
      break;
    }
    case 'M02': {
      const continuityCount = agg.postClearObsCount + Math.min(3, albumCount);
      const postObsOk = agg.postClearObsCount >= 3;
      checks = [
        {
          label: P(
            `クリア後の実記録を蓄積（${Math.min(3, agg.postClearObsCount)}/3件）`,
            `Accumulate post-clear observations (${Math.min(3, agg.postClearObsCount)}/3)`,
            `Reúne observaciones tras la historia (${Math.min(3, agg.postClearObsCount)}/3)`,
            `Acumule observações no pós-jogo (${Math.min(3, agg.postClearObsCount)}/3)`,
            `累積通關後的實地觀察紀錄（${Math.min(3, agg.postClearObsCount)}/3件）`,
            `클리어 후 실측 기록 축적 (${Math.min(3, agg.postClearObsCount)}/3건)`
          ),
          done: postObsOk
        },
        {
          label: P(
            `思い出・記録の継続確認（アルバム・記録 ${Math.min(3, continuityCount)}/3件）`,
            `Confirm ongoing memories & records (Album & notes ${Math.min(3, continuityCount)}/3)`,
            `Confirma recuerdos y registros continuos (${Math.min(3, continuityCount)}/3)`,
            `Confirme memórias e registros contínuos (${Math.min(3, continuityCount)}/3)`,
            `確認回憶與紀錄的延續性（相簿・紀錄 ${Math.min(3, continuityCount)}/3件）`,
            `추억·기록의 연속성 확인 (앨범·기록 ${Math.min(3, continuityCount)}/3건)`
          ),
          done: continuityCount >= 3
        }
      ];
      const hasEvo = hasAnyEvolutionHistory(g);
      const hasFuse = hasAnyFusionHistory(g);
      dynamicFact = P(
        `思い出アルバムの${albumCount}件の記録とクリア後の観察をもとに、仲間たちの歩みが途切れず続いていることを確かめた。`,
        `Reviewed ${albumCount} Memory Album pages alongside post-clear notes, confirming how every companion’s story continues without breaking.`,
        `Se revisaron ${albumCount} páginas del Álbum de Recuerdos junto a las notas actuales, confirmando que la historia de cada compañero sigue viva.`,
        `Revisaram-se ${albumCount} páginas do Álbum de Memórias junto às notas do pós-jogo, confirmando que a história de cada companheiro segue contínua.`,
        `結合回憶相簿裡的 ${albumCount} 件紀錄與通關後的觀察，確認了夥伴們的腳步始終不曾間斷地向前延續。`,
        `추억 앨범의 ${albumCount}건 기록과 클리어 후의 관찰을 바탕으로, 동료들의 발걸음이 끊어지지 않고 이어지고 있음을 확인했다.`
      );
      dynamicComparison = (hasEvo || hasFuse)
        ? P(
            '進化や新しい姿への変化を経た仲間であっても、それまでに積み重ねた名前や思い出は確かに今へと受け継がれている。',
            'Even when companions evolve or take on new forms, the names and memories gathered along the way live on unmistakably in the present.',
            'Incluso cuando los compañeros evolucionan o adoptan nuevas formas, los nombres y recuerdos reunidos siguen vivos en el presente.',
            'Mesmo quando os companheiros evoluem ou assumem novas formas, os nomes e memórias reunidos continuam vivos no presente.',
            '即使夥伴歷經進化或蛻變為嶄新姿態，一路累積的名字與回憶仍確實延續到了此刻。',
            '진화나 새로운 모습으로의 변화를 거친 동료라 하더라도, 그동안 쌓아 온 이름과 추억은 분명히 지금으로 이어지고 있다.'
          )
        : P(
            '大きな姿の変化がなくても、日々の探索・育成・交流の一つひとつが思い出アルバムの頁を増やし、確かな連続性を刻んでいる。',
            'Even without dramatic transformations, every expedition, care moment, and quiet exchange adds another page to an unbroken living continuity.',
            'Incluso sin grandes cambios de forma, cada expedición, cuidado y gesto suma una página más a una continuidad viva e ininterrumpida.',
            'Mesmo sem grandes mudanças de forma, cada expedição, cuidado e gesto acrescenta mais uma página a uma continuidade viva e constante.',
            '就算外表沒有劇烈變化，日常裡每一次探索、培育與交流都在為回憶相簿增添新頁，刻下溫厚而連綿的軌跡。',
            '모습이 크게 변하지 않더라도, 매일의 탐색과 육성, 교류 하나하나가 추억 앨범의 페이지를 늘리며 뚜렷한 연속성을 새기고 있다.'
          );
      break;
    }
    case 'M03': {
      const breadthOk = pets.length >= 5 || catalogSpeciesCount >= 12;
      const lineageScore = agg.lineageObsCount + agg.careObsCount + Math.min(2, agg.postClearObsCount);
      checks = [
        {
          label: P(
            `仲間の広がり（仲間 ${pets.length}/5体 または 図鑑 ${catalogSpeciesCount}/12種）`,
            `Growing circle of companions (${pets.length}/5 companions or ${catalogSpeciesCount}/12 species)`,
            `Círculo creciente (${pets.length}/5 compañeros o ${catalogSpeciesCount}/12 especies)`,
            `Círculo crescente (${pets.length}/5 companheiros ou ${catalogSpeciesCount}/12 espécies)`,
            `夥伴的拓展（夥伴 ${pets.length}/5位 或 圖鑑 ${catalogSpeciesCount}/12種）`,
            `동료의 확장 (동료 ${pets.length}/5마리 또는 도감 ${catalogSpeciesCount}/12종)`
          ),
          done: breadthOk
        },
        {
          label: P(
            `継承・育成・観察の積み重ね（${Math.min(4, lineageScore)}/4件）`,
            `Accumulated inheritance, care & observation notes (${Math.min(4, lineageScore)}/4)`,
            `Notas de legado, cuidado y observación (${Math.min(4, lineageScore)}/4)`,
            `Notas de legado, cuidado e observação (${Math.min(4, lineageScore)}/4)`,
            `傳承・培育・觀察的累積（${Math.min(4, lineageScore)}/4件）`,
            `계승·육성·관찰의 축적 (${Math.min(4, lineageScore)}/4건)`
          ),
          done: lineageScore >= 4
        }
      ];
      dynamicFact = P(
        `${pets.length}体の仲間と${catalogSpeciesCount}種の図鑑記録、そしてクリア後の丁寧な育成・観察を通じて、記憶が次代へ渡る姿を整理した。`,
        `Synthesized how memories pass forward through ${pets.length} companions, ${catalogSpeciesCount} Grimoire species, and ongoing post-clear care and study.`,
        `Se reunió cómo se transmiten los recuerdos a través de ${pets.length} compañeros, ${catalogSpeciesCount} especies del Grimorio y el cuidado continuo.`,
        `Sintetizou-se como as memórias seguem adiante por meio de ${pets.length} companheiros, ${catalogSpeciesCount} espécies do Grimório e cuidado contínuo.`,
        `透過 ${pets.length} 位夥伴、${catalogSpeciesCount} 種圖鑑紀錄以及通關後細心的培育與觀察，整理出記憶代代相傳的脈絡。`,
        `${pets.length}마리의 동료와 ${catalogSpeciesCount}종의 도감 기록, 그리고 클리어 후의 정성스러운 육성과 관찰을 통해 기억이 다음 세대로 건너가는 모습을 정리했다.`
      );
      dynamicComparison = P(
        'ひとつの出会いが次の探索や新しい目覚めを呼び、過去の思い出がそのまま未来の夢の種になっていることが見えてきた。',
        'Each meeting calls forth the next journey and awakening—past memories quietly becoming the seeds of future dreams.',
        'Cada encuentro llama al siguiente viaje y despertar: los recuerdos del pasado se vuelven en silencio semillas de sueños futuros.',
        'Cada encontro chama a próxima jornada e o próximo despertar — memórias do passado viram silenciosamente sementes de sonhos futuros.',
        '一次相遇喚起下一段探索與新的甦醒，過往的回憶正悄悄化為未來夢境的種子。',
        '하나의 만남이 다음 탐색과 새로운 각성을 불러오고, 지난 추억이 그대로 미래의 꿈을 틔우는 씨앗이 되고 있음을 알게 되었다.'
      );
      break;
    }
    case 'C01': {
      const visited = agg.postClearVisitedAreas.length;
      const areasJoined = areaNamesObserved.slice(0, 3).join(sep) || P('複数の地域', 'multiple regions', 'varias regiones', 'várias regiões', '多個地區', '여러 지역');
      checks = [
        {
          label: P(
            `クリア後に2地域以上の夢の巡りを観察（${Math.min(2, visited)}/2地域）`,
            `Observe Dream Circulation in 2+ regions after clear (${Math.min(2, visited)}/2)`,
            `Observa el Ciclo de Sueños en 2+ regiones (${Math.min(2, visited)}/2)`,
            `Observe o Ciclo dos Sonhos em 2+ regiões (${Math.min(2, visited)}/2)`,
            `通關後觀察2個以上地區的夢之循環（${Math.min(2, visited)}/2個地區）`,
            `클리어 후 2개 이상 지역의 꿈의 순환 관찰 (${Math.min(2, visited)}/2지역)`
          ),
          done: visited >= 2
        }
      ];
      dynamicFact = P(
        `${areaNamesObserved.slice(0, 3).join('・') || '複数の地域'}の再生後観察を通じ、夢の大ぜんまいから各地へユメルが巡り戻っていることを確認した。`,
        `Confirmed through post-restoration surveys in ${areasJoined} that Yumeru now flows back outward from the Great Dream Mainspring.`,
        `Se confirmó mediante estudios en ${areasJoined} que el Yumel fluye de nuevo desde el Gran Resorte de los Sueños hacia cada región.`,
        `Confirmou-se pelas observações em ${areasJoined} que o Yumel volta a fluir da Grande Mola dos Sonhos para cada região.`,
        `透過在${areasJoined}的再生後觀察，確認了夢露正從夢之大發條再度流往世界各地。`,
        `${areasJoined}의 재생 후 관찰을 통해 꿈의 대태엽에서 각지로 유멜이 다시 흘러 돌아오고 있음을 확인했다.`
      );
      dynamicComparison = P(
        '封じ込めることで守っていた過去と比べ、巡り続ける今の夢は少しずつ姿を変えながらも決して枯れない強さを持っている。',
        'Unlike the sealed dreams of the past, living dreams that keep circulating change gently over time—yet never run dry.',
        'A diferencia de los sueños sellados del pasado, los sueños vivos que siguen circulando cambian con suavidad y jamás se agotan.',
        'Ao contrário dos sonhos selados do passado, os sonhos vivos que continuam circulando mudam suavemente — sem nunca se esgotar.',
        '與過去靠封存來守護的方式不同，如今持續流動的夢雖然會緩緩轉變模樣，卻蘊含著永不枯竭的堅韌力量。',
        '가두어 지키려 했던 과거와 달리, 계속해서 순환하는 지금의 꿈은 조금씩 모습을 바꾸면서도 결코 마르지 않는 강인함을 지니고 있다.'
      );
      break;
    }
    case 'C02': {
      const multiFieldCount = agg.postClearObsCount;
      checks = [
        {
          label: P(
            `複数分野にわたるクリア後観察の蓄積（${Math.min(6, multiFieldCount)}/6件）`,
            `Accumulate cross-disciplinary observations (${Math.min(6, multiFieldCount)}/6)`,
            `Reúne observaciones entre campos (${Math.min(6, multiFieldCount)}/6)`,
            `Acumule observações entre áreas (${Math.min(6, multiFieldCount)}/6)`,
            `累積跨領域的通關後觀察（${Math.min(6, multiFieldCount)}/6件）`,
            `여러 분야에 걸친 클리어 후 관찰 축적 (${Math.min(6, multiFieldCount)}/6건)`
          ),
          done: multiFieldCount >= 6
        }
      ];
      dynamicFact = P(
        `生命の個性・能力の共鳴・地域の循環を結びつけ、計${multiFieldCount}件のクリア後観察から生命と世界の双方向な関係を見出した。`,
        `Connected individuality, skill resonance, and regional circulation across ${multiFieldCount} post-clear observations to reveal the two-way bond between life and world.`,
        `Se conectaron individualidad, resonancia de habilidades y circulación regional en ${multiFieldCount} observaciones, revelando el lazo mutuo entre vida y mundo.`,
        `Conectaram-se individualidade, ressonância de habilidades e circulação regional em ${multiFieldCount} observações, revelando o elo mútuo entre vida e mundo.`,
        `串聯生命的個性、能力共鳴與地區循環，從共計 ${multiFieldCount} 件通關後觀察中，看見了生命與世界彼此呼應的雙向連結。`,
        `생명의 개성과 능력의 공명, 지역의 순환을 하나로 이어 총 ${multiFieldCount}건의 클리어 후 관찰에서 생명과 세계의 양방향 관계를 찾아냈다.`
      );
      dynamicComparison = P(
        '世界がトイメルを育てるだけでなく、トイメルたちの日々の暮らしや能力の響き合いもまた、世界の夢を豊かにしている。',
        'The world does not merely nurture Toymel—the daily lives and resonating gifts of Toymel enrich the world’s dreams in return.',
        'El mundo no solo nutre a los Toymel: su vida cotidiana y la resonancia de sus dones también enriquecen los sueños del mundo.',
        'O mundo não apenas nutre os Toymel — o dia a dia e a ressonância dos dons dos Toymel também enriquecem os sonhos do mundo.',
        '不只是世界滋養了托伊梅爾，托伊梅爾們的日常生活與能力共鳴，也同樣讓世界的夢境變得更加豐饒。',
        '세계가 토이멜을 길러 줄 뿐 아니라, 토이멜들의 일상과 능력의 울림 또한 세계의 꿈을 더욱 풍요롭게 가꾸고 있다.'
      );
      break;
    }
    case 'C03': {
      const base12 = STORY_REQUIRED_TASK_IDS.filter(id => id !== 'C03');
      const baseDone = base12.filter(id => completedIds.has(id)).length;
      const obs8 = agg.postClearObsCount >= 8;
      checks = [
        {
          label: P(
            `6分野の基礎・応用研究12課題を完了（${baseDone}/12課題）`,
            `Complete all 12 core Basic & Applied studies across 6 fields (${baseDone}/12)`,
            `Completa los 12 estudios básicos y aplicados (${baseDone}/12)`,
            `Conclua os 12 estudos básicos e aplicados (${baseDone}/12)`,
            `完成6大領域的基礎與應用研究12課題（${baseDone}/12課題）`,
            `6개 분야의 기초·응용 연구 12과제 완료 (${baseDone}/12과제)`
          ),
          done: baseDone >= base12.length
        },
        {
          label: P(
            `クリア後観察の総蓄積（${Math.min(8, agg.postClearObsCount)}/8件）`,
            `Total post-clear observations (${Math.min(8, agg.postClearObsCount)}/8)`,
            `Total de observaciones tras la historia (${Math.min(8, agg.postClearObsCount)}/8)`,
            `Total de observações no pós-jogo (${Math.min(8, agg.postClearObsCount)}/8)`,
            `通關後觀察總累積（${Math.min(8, agg.postClearObsCount)}/8件）`,
            `클리어 후 관찰 총 축적 (${Math.min(8, agg.postClearObsCount)}/8건)`
          ),
          done: obs8
        }
      ];
      dynamicFact = P(
        `六つの研究分野すべての基礎・応用成果と、${agg.postClearObsCount}件の観察記録を「小さな生命共生研究書」へと結び上げた。`,
        `Bound all twelve foundational and applied findings across six fields—together with ${agg.postClearObsCount} field observations—into "A Little Treatise on Living Symbiosis."`,
        `Se reunieron los doce hallazgos básicos y aplicados de los seis campos, junto a ${agg.postClearObsCount} observaciones, en el «Pequeño Tratado de Convivencia».`,
        `Reuniram-se todas as doze conclusões básicas e aplicadas das seis áreas, junto a ${agg.postClearObsCount} observações, no “Pequeno Tratado de Convivência”.`,
        `將六大研究領域的所有基礎與應用成果，連同 ${agg.postClearObsCount} 件觀察紀錄，匯聚成冊為《小小的生命共生研究書》。`,
        `여섯 연구 분야의 모든 기초·응용 성과와 ${agg.postClearObsCount}건의 관찰 기록을 《작은 생명 공생 연구서》 한 권으로 엮어 냈다.`
      );
      dynamicComparison = P(
        '祖母セレスティアが残した保存の知恵と、ティティ自身が仲間たちと確かめた循環の知恵が重なり、新しい夢の循環が言葉になった。',
        'Grandmother Celestia’s wisdom of preservation and the living circulation Titi confirmed with her companions came together at last into a single volume.',
        'La sabiduría de preservación de la abuela Celestia y la circulación viva que Titi comprobó con sus compañeros se unieron al fin en un solo volumen.',
        'A sabedoria de preservação da avó Celestia e a circulação viva que Titi confirmou com seus companheiros se uniram enfim em um só volume.',
        '祖母賽蕾絲緹亞留下的保存智慧，與蒂蒂親自和夥伴們印證的循環智慧相互交疊，終於將嶄新的夢之循環化為文字。',
        '할머니 셀레스티아가 남긴 보존의 지혜와, 티티 스스로 동료들과 확인한 순환의 지혜가 겹쳐지며 새로운 꿈의 순환이 비로소 언어로 피어났다.'
      );
      break;
    }
  }

  const doneChecks = checks.filter(c => c.done).length;
  const allMet = checks.length > 0 && doneChecks === checks.length;
  const ratio = checks.length ? doneChecks / checks.length : 0;

  return {
    checks,
    doneChecks,
    totalChecks: checks.length,
    allMet,
    ratio,
    essayPreview: {
      fact: dynamicFact,
      comparison: dynamicComparison,
      unknown: locTask.essayTemplate.unknown,
      nextInquiry: locTask.essayTemplate.nextInquiry,
      evidenceLines: checks.map(c => `${c.done ? '✓' : '·'} ${c.label}`)
    }
  };
}

export function evaluateAllResearchTasks(g, ctx = {}) {
  const lang = getLang();
  const isJa = lang === 'ja';
  const rawV33 = g?.story?.v33;
  const v33 = rawV33
    ? (rawV33.version >= V33_SCHEMA_VERSION ? rawV33 : sanitizeV33State(rawV33, g))
    : createFreshV33State();
  const postGameOpen = isPostGameUnlocked(g);
  const completedIds = new Set(getCompletedTaskIds(v33));

  const statusLabelsByLang = {
    ja: {locked: '未解放', available: '観察可能', active: '観察中', claimable: '成果確認可能', completed: '研究完了'},
    en: {locked: 'Locked', available: 'Available', active: 'Observing', claimable: 'Ready to Record', completed: 'Completed'},
    es: {locked: 'Bloqueado', available: 'Disponible', active: 'Observando', claimable: 'Listo para anotar', completed: 'Completado'},
    'pt-BR': {locked: 'Bloqueado', available: 'Disponível', active: 'Observando', claimable: 'Pronto para registrar', completed: 'Concluído'},
    'zh-TW': {locked: '尚未解鎖', available: '可觀察', active: '觀察中', claimable: '可確認成果', completed: '研究完成'},
    'ko-KR': {locked: '미개방', available: '관찰 가능', active: '관찰 중', claimable: '성과 확인 가능', completed: '연구 완료'}
  };
  const statusMap = statusLabelsByLang[lang] || statusLabelsByLang.en;

  return ADVANCED_RESEARCH_TASKS.map(rawTask => {
    const task = isJa ? rawTask : locResearchTask(rawTask);
    const savedRec = v33.tasks?.[task.id];
    const prereqsMet = postGameOpen && task.prerequisites.every(p => completedIds.has(p));
    const evalRes = buildTaskEvidenceAndProgress(rawTask, g, v33, ctx);

    let status = 'locked';
    if (savedRec?.completed) {
      status = 'completed';
    } else if (!prereqsMet) {
      status = 'locked';
    } else if (evalRes.allMet) {
      status = 'claimable';
    } else if (v33.selectedTaskId === task.id) {
      status = 'active';
    } else {
      status = 'available';
    }

    return {
      ...task,
      status,
      statusLabel: statusMap[status],
      prereqsMet,
      missingPrereqs: task.prerequisites.filter(p => !completedIds.has(p)),
      checks: evalRes.checks,
      doneChecks: evalRes.doneChecks,
      totalChecks: evalRes.totalChecks,
      ratio: status === 'completed' ? 1 : evalRes.ratio,
      completedAtDay: savedRec?.completedAtDay ?? null,
      essay: isJa ? (savedRec?.essaySnapshot || evalRes.essayPreview) : evalRes.essayPreview
    };
  });
}

/* ==========================================================================
   RECORD REAL GAMEPLAY OBSERVATION (DEDUPED, NEVER MUTATES FORMAL GAME STATE)
   ========================================================================== */

export function recordObservation(g, obs = {}, ctx = {}) {
  if (!g) return {recorded: false, notices: []};
  syncPostGameUnlock(g);
  const v33 = ensureV33State(g);
  if (!v33) return {recorded: false, notices: []};

  const postClear = isPostGameUnlocked(g);
  if (!postClear && !obs.allowBeforeClear) {
    return {recorded: false, notices: []};
  }

  const day = game.day(g);
  const phase = Number.isInteger(obs.phase) ? obs.phase : game.phase(g);
  const areaId = Number.isInteger(obs.areaId) && obs.areaId >= 0 && obs.areaId < areas.length ? obs.areaId : null;
  const dedupeKey = typeof obs.dedupeKey === 'string' && obs.dedupeKey
    ? obs.dedupeKey
    : `${obs.kind || 'obs'}:${day}:${phase}:${areaId ?? 'lab'}:${(obs.petUids || []).join(',')}:${obs.tag || ''}`;

  if (v33.seenObservationKeys.includes(dedupeKey)) {
    return {recorded: false, duplicate: true, notices: []};
  }

  // Evaluate claimable tasks BEFORE update to detect newly claimable tasks cleanly
  const beforeClaimable = new Set(
    evaluateAllResearchTasks(g, ctx).filter(t => t.status === 'claimable').map(t => t.id)
  );

  const petUids = uniqueInts(obs.petUids || [], 1);
  const resolvedPets = petUids.map(uid => g.pets.find(p => p.uid === uid)).filter(Boolean);
  const speciesIds = uniqueStrings([
    ...(obs.speciesIds || []),
    ...resolvedPets.map(p => p.id)
  ], 6);
  // Ver.3.3.1: Only record formal expedition skill usages (NEVER infer skills from passive ownership, party membership, or lab observations!)
  const isFormalExpeditionSkillContext = obs.kind === 'explore' || obs.kind === 'expedition_skill' || obs.kind === 'returnLab';
  const rawExplicitSkills = Array.isArray(obs.usedSkills)
    ? obs.usedSkills
    : (isFormalExpeditionSkillContext && Array.isArray(obs.skills) ? obs.skills : []);
  const skillList = isFormalExpeditionSkillContext ? uniqueStrings(rawExplicitSkills, 6) : [];

  const agg = v33.aggregates;
  let isComparison = Boolean(obs.isComparison);

  // Detect genuine comparative observation (same area in new phase, or same species/different individual)
  if (areaId !== null) {
    const key = String(areaId);
    const prevPhases = agg.postClearAreaPhases[key] || [];
    if (prevPhases.length > 0 && !prevPhases.includes(phase)) {
      isComparison = true;
    }
    if (!prevPhases.includes(phase)) {
      agg.postClearAreaPhases[key] = [...prevPhases, phase];
    }
    if (!agg.postClearVisitedAreas.includes(areaId)) {
      agg.postClearVisitedAreas.push(areaId);
    }
    agg.postClearAreaObsCount[key] = (agg.postClearAreaObsCount[key] || 0) + 1;
    if (!agg.postClearPhasesObserved.includes(phase)) {
      agg.postClearPhasesObserved.push(phase);
    }
  }

  // Same-species different-individual comparison detection
  if (resolvedPets.length >= 2) {
    const spSeen = new Set();
    for (const p of resolvedPets) {
      if (spSeen.has(p.id)) isComparison = true;
      spSeen.add(p.id);
    }
  }

  if (postClear) {
    agg.postClearObsCount += 1;
  }
  for (const uid of petUids) {
    if (!agg.observedPetUids.includes(uid)) agg.observedPetUids.push(uid);
    agg.petActionCountByUid[String(uid)] = (agg.petActionCountByUid[String(uid)] || 0) + 1;
  }
  for (const spId of speciesIds) {
    if (!agg.observedSpeciesIds.includes(spId)) agg.observedSpeciesIds.push(spId);
  }
  const prevSkillCount = agg.skillsObserved.length;
  for (const sk of skillList) {
    if (!agg.skillsObserved.includes(sk)) agg.skillsObserved.push(sk);
  }
  // Multi-skill / triple-skill cooperation counts strictly from actual formal expedition skill uses
  if (skillList.length >= 2) {
    agg.multiSkillObsCount += 1;
  } else if (skillList.length === 1 && (obs.kind === 'explore' || obs.kind === 'expedition_skill') && agg.skillsObserved.length >= 2 && (prevSkillCount >= 1 || resolvedPets.length >= 2)) {
    agg.multiSkillObsCount += 1;
  }
  if (skillList.length >= 3 || (skillList.length >= 1 && (obs.kind === 'explore' || obs.kind === 'expedition_skill') && agg.skillsObserved.length >= 3)) {
    agg.tripleSkillObsCount += 1;
  }
  if (petUids.length >= 2 || obs.kind === 'coplay' || obs.kind === 'lab_greet') agg.coplayObsCount += 1;
  if (obs.kind === 'care' || obs.kind === 'train' || obs.kind === 'lab_greet') agg.careObsCount += 1;
  if (obs.kind === 'returnLab' && petUids.length >= 2) agg.returnWithPartyCount += 1;
  if (obs.kind === 'awaken' || obs.kind === 'evolve' || obs.kind === 'fuse' || obs.kind === 'repair') {
    agg.lineageObsCount += 1;
  }
  if (isComparison && !obs.skipComparisonIncrement) agg.comparisonCount += 1;
  if (obs.isFreeObservation) agg.freeObsCount += 1;

  v33.obsSeq += 1;
  const entry = {
    id: `v33_obs_${v33.obsSeq}`,
    dedupeKey,
    kind: obs.kind || 'general',
    areaId,
    phase,
    petUids,
    speciesIds,
    skills: skillList,
    skillEvidenceVerified: skillList.length > 0,
    phenomenonId: obs.phenomenonId || null,
    summary: String(obs.summary || '星屑工房とユメリアの様子を観察し、研究記録へ書き留めた。').slice(0, 220),
    day,
    postClear,
    isComparison,
    sourceRef: obs.sourceRef || null
  };
  v33.observations.push(entry);
  if (v33.observations.length > MAX_V33_OBSERVATIONS) {
    v33.observations = v33.observations.slice(-MAX_V33_OBSERVATIONS);
  }
  v33.seenObservationKeys.push(dedupeKey);
  if (v33.seenObservationKeys.length > 400) {
    v33.seenObservationKeys = v33.seenObservationKeys.slice(-400);
  }

  const lang = getLang();
  const P = (ja, en, es, pt, zh, ko) => pick(ja, en, es, pt, zh, ko, lang);
  const notices = [];
  const afterTasks = evaluateAllResearchTasks(g, ctx);
  const newlyClaimable = afterTasks.filter(t => t.status === 'claimable' && !beforeClaimable.has(t.id));
  if (newlyClaimable.length === 1) {
    notices.push(P(
      `高度研究「${newlyClaimable[0].title}」の成果をまとめられるようになりました。`,
      `Research findings ready to compile: "${newlyClaimable[0].title}".`,
      `Resultados listos para reunir: «${newlyClaimable[0].title}».`,
      `Resultados prontos para compilar: “${newlyClaimable[0].title}”.`,
      `進階研究「${newlyClaimable[0].title}」已經可以整理成果了。`,
      `심화 연구 「${newlyClaimable[0].title}」의 성과를 정리할 수 있게 되었습니다.`
    ));
  } else if (newlyClaimable.length > 1) {
    notices.push(P(
      `高度研究 ${newlyClaimable.length}件の成果をまとめられるようになりました。`,
      `${newlyClaimable.length} advanced research studies are ready to compile.`,
      `${newlyClaimable.length} estudios avanzados están listos para registrar.`,
      `${newlyClaimable.length} estudos avançados estão prontos para registrar.`,
      `已有 ${newlyClaimable.length} 件進階研究可以整理成果了。`,
      `심화 연구 ${newlyClaimable.length}건의 성과를 정리할 수 있게 되었습니다.`
    ));
  }

  const newAchs = evaluateAndGrantAchievements(g, ctx);
  if (newAchs.length === 1) {
    const locAch = locAchievement(newAchs[0]);
    notices.push(P(
      `研究功績「${newAchs[0].title}」を獲得しました。`,
      `Earned Research Achievement: "${locAch.title}".`,
      `Logro de estudio obtenido: «${locAch.title}».`,
      `Conquista de pesquisa obtida: “${locAch.title}”.`,
      `獲得研究功績「${locAch.title}」。`,
      `연구 업적 「${locAch.title}」을(를) 달성했습니다.`
    ));
  } else if (newAchs.length > 1) {
    notices.push(P(
      `研究功績を ${newAchs.length}件獲得しました。`,
      `Earned ${newAchs.length} Research Achievements!`,
      `¡Se obtuvieron ${newAchs.length} logros de estudio!`,
      `Foram obtidas ${newAchs.length} conquistas de pesquisa!`,
      `獲得了 ${newAchs.length} 件研究功績！`,
      `연구 업적 ${newAchs.length}건을 달성했습니다!`
    ));
  }

  return {
    recorded: true,
    entry,
    newlyClaimable,
    newAchievements: newAchs,
    notices
  };
}

/* ==========================================================================
   CONFIRM / COMPLETE A CLAIMABLE RESEARCH TASK (IDEMPOTENT)
   ========================================================================== */

export function setSelectedResearchTask(g, taskId) {
  const v33 = ensureV33State(g);
  if (!v33) return false;
  if (taskId === null || taskId === '') {
    v33.selectedTaskId = null;
    return true;
  }
  if (!RESEARCH_TASK_MAP[taskId]) return false;
  v33.selectedTaskId = taskId;
  return true;
}

export function confirmResearchTask(g, taskId, ctx = {}) {
  const v33 = ensureV33State(g);
  if (!v33 || !RESEARCH_TASK_MAP[taskId]) return {ok: false, reason: 'invalid'};
  if (v33.tasks[taskId]?.completed) {
    return {ok: false, alreadyCompleted: true, reason: 'already_completed'};
  }
  const evalList = evaluateAllResearchTasks(g, ctx);
  const taskView = evalList.find(t => t.id === taskId);
  if (!taskView || taskView.status !== 'claimable') {
    return {ok: false, reason: 'not_claimable'};
  }

  const day = game.day(g);
  v33.tasks[taskId] = {
    completed: true,
    completedAtDay: day,
    essaySnapshot: {
      fact: taskView.essay.fact,
      comparison: taskView.essay.comparison,
      unknown: taskView.essay.unknown,
      nextInquiry: taskView.essay.nextInquiry,
      evidenceLines: [...taskView.essay.evidenceLines]
    }
  };
  if (v33.selectedTaskId === taskId) {
    v33.selectedTaskId = null;
  }

  if (taskId === 'C03' && !v33.milestones.researchSynthesis) {
    v33.milestones.researchSynthesis = {
      day,
      label: '統合研究「新しい夢の循環」を完成',
      detail: '6分野の基礎・応用研究すべてを結び、ティティ自身の生命共生研究書をまとめ上げた。'
    };
  }
  const savedEssay = v33.tasks[taskId].essaySnapshot;

  // Record Special Research Observation in Memory Album (frozen snapshot)
  const partyPets = (g.party || [])
    .map(uid => g.pets.find(p => p.uid === uid))
    .filter(Boolean)
    .slice(0, 3);
  const fieldName = RESEARCH_FIELDS.find(f => f.id === taskView.fieldId)?.name || '高度研究';

  appendAlbumEntry(g, {
    dedupeKey: `v33_research_${taskId}`,
    category: 'research',
    eventId: null,
    title: `研究成果：${taskView.title}`,
    summary: `${fieldName}の観察をまとめた。${taskView.essay.fact}`,
    day,
    areaId: taskView.fieldId === 'E' ? (v33.aggregates.postClearVisitedAreas[0] ?? null) : null,
    bgAsset: taskId === 'C03' ? 'item-titi-monograph' : 'item-celestia-journal',
    participants: partyPets.map(p => ({
      uid: p.uid,
      id: p.id,
      name: p.name,
      speciesName: species[p.id]?.name || p.name,
      assetId: species[p.id]?.assetId || null
    }))
  });

  const newAchievements = evaluateAndGrantAchievements(g, ctx);
  return {
    ok: true,
    task: RESEARCH_TASK_MAP[taskId],
    essay: savedEssay,
    newAchievements
  };
}

/* ==========================================================================
   MAGIC PHENOMENA ENCYCLOPEDIA (OCCURRENCE vs OBSERVATION vs DISCOVERY)
   - Never auto-marks unseen background occurrences as discovered.
   - Deduplicates by persistent `eventId` / active instance ID.
   - Logs meaningful comparisons (different area, phase, participants, skills).
   ========================================================================== */

export function scanObservablePhenomena(g, {simStory = null, simEnabled = false, activePhenomena = []} = {}) {
  const isJa = getLang() === 'ja';
  const v33 = g?.story?.v33 || createFreshV33State();
  const candidates = [];
  const seenKeys = new Set();

  // 1. Currently active visible phenomena in Lab / Region
  for (const act of (activePhenomena || [])) {
    if (!act || !PHENOMENA_ENCYCLOPEDIA_MAP[act.id]) continue;
    const key = act.eventId || `active:${act.id}:${act.areaId ?? 'lab'}:${Math.floor(act.startedAt || 0)}`;
    if (seenKeys.has(key)) continue;
    seenKeys.add(key);
    const rec = v33.phenomena[act.id];
    const alreadyObserved = rec?.observedEventIds?.includes(key);
    const meta = locPhenomenon(PHENOMENA_ENCYCLOPEDIA_MAP[act.id]);
    candidates.push({
      defId: act.id,
      name: meta.name,
      eventId: key,
      areaId: Number.isInteger(act.areaId) ? act.areaId : null,
      phase: game.phase(g),
      participants: Array.isArray(act.participants) ? act.participants : [],
      skills: [],
      summary: isJa ? (act.desc || meta.desc) : meta.desc,
      isLiveActive: true,
      alreadyObserved: Boolean(alreadyObserved),
      isFirstDiscovery: !rec?.discovered
    });
  }

  // 2. Persistent phenomenon records stored in `simStory` (occurred in world, waiting for Titi's observation)
  if (simEnabled && simStory?.queryPersistentEvents) {
    try {
      const raw = simStory.queryPersistentEvents({
        type: ['phenomenon:lab', 'phenomenon:region'],
        includeArchived: true
      }) || [];
      for (let i = raw.length - 1; i >= 0; i--) {
        const ev = raw[i];
        const defId = ev?.phenomenonId || ev?.outcome?.phenomenonId || null;
        if (!defId || !PHENOMENA_ENCYCLOPEDIA_MAP[defId]) continue;
        const evKey = ev.eventId || `sim:${defId}:${i}`;
        if (seenKeys.has(evKey)) continue;
        seenKeys.add(evKey);
        const rec = v33.phenomena[defId];
        const alreadyObserved = rec?.observedEventIds?.includes(evKey);
        if (alreadyObserved) continue;

        const participantNames = [];
        const skillSet = [];
        for (const pt of (ev.participants || [])) {
          if (pt?.name) participantNames.push(displayPetName({id: pt.speciesId, name: pt.name}));
          const sp = pt?.speciesId ? species[pt.speciesId] : null;
          if (sp?.skill && !skillSet.includes(sp.skill)) skillSet.push(sp.skill);
        }

        const meta = locPhenomenon(PHENOMENA_ENCYCLOPEDIA_MAP[defId]);
        candidates.push({
          defId,
          name: meta.name,
          eventId: evKey,
          areaId: Number.isInteger(ev.areaId) ? ev.areaId : null,
          phase: Number.isInteger(ev.phase) ? ev.phase : game.phase(g),
          participants: participantNames,
          skills: skillSet,
          summary: isJa ? (ev.summary || meta.desc) : meta.desc,
          isLiveActive: false,
          alreadyObserved: false,
          isFirstDiscovery: !rec?.discovered
        });
      }
    } catch {
      // Ignore safely if simStory unavailable
    }
  }

  return candidates;
}

export function observePhenomenonRecord(g, payload = {}, ctx = {}) {
  const v33 = ensureV33State(g);
  if (!v33) return {ok: false, reason: 'no_state'};
  const defId = payload.defId;
  const meta = PHENOMENA_ENCYCLOPEDIA_MAP[defId];
  if (!meta) return {ok: false, reason: 'unknown_phenomenon'};

  const day = game.day(g);
  const phase = Number.isInteger(payload.phase) ? payload.phase : game.phase(g);
  const areaId = Number.isInteger(payload.areaId) && payload.areaId >= 0 && payload.areaId < areas.length
    ? payload.areaId
    : null;
  const eventId = typeof payload.eventId === 'string' && payload.eventId
    ? payload.eventId
    : `obs_phenom:${defId}:${day}:${phase}:${areaId ?? 'lab'}`;

  // Ver.3.3.1: Avoid contaminating historical/archived phenomena with current g.party pets/skills.
  const isLiveActive = payload.isLiveActive === true;
  const partyPets = isLiveActive
    ? (g.party || []).map(uid => g.pets.find(p => p.uid === uid)).filter(Boolean)
    : [];
  const hasExplicitParticipants = Array.isArray(payload.participants) && payload.participants.length > 0;
  const participants = hasExplicitParticipants
    ? payload.participants.map(p => (typeof p === 'string' ? p : p?.name)).filter(Boolean).slice(0, 4)
    : (isLiveActive ? partyPets.map(p => p.name).slice(0, 3) : []);
  const hasExplicitSkills = Array.isArray(payload.skills) && payload.skills.length > 0;
  const skillList = hasExplicitSkills
    ? uniqueStrings(payload.skills, 6)
    : (isLiveActive ? uniqueStrings(partyPets.map(p => species[p.id]?.skill).filter(Boolean), 6) : []);

  const skillSig = [...skillList].sort().join('+');
  const partSig = [...participants].sort().join('+');
  const summaryText = String(payload.summary || meta.desc).slice(0, 200);

  let rec = v33.phenomena[defId];
  if (rec && rec.observedEventIds.includes(eventId)) {
    return {ok: false, duplicate: true, reason: 'already_observed'};
  }

  let isFirstDiscovery = false;
  let comparisonLogged = false;
  let diffLabel = '';

  if (!rec || !rec.discovered) {
    isFirstDiscovery = true;
    rec = {
      discovered: true,
      totalObserved: 1,
      firstObserved: {
        day,
        areaId,
        phase,
        participants,
        skills: skillList,
        summary: summaryText,
        sourceEventId: eventId
      },
      observedEventIds: [eventId],
      observedAreas: areaId !== null ? [areaId] : [],
      observedPhases: [phase],
      observedSkillSignatures: skillSig ? [skillSig] : [],
      observedParticipantSignatures: partSig ? [partSig] : [],
      comparisons: []
    };
    v33.phenomena[defId] = rec;

    if (!v33.milestones.firstPhenomenon) {
      v33.milestones.firstPhenomenon = {
        day,
        label: `魔法現象「${meta.name}」を初観察`,
        detail: `${areaId !== null ? areas[areaId].name : '星屑工房'}で初めての魔法現象を図鑑へ記録した。`
      };
    }

    const albumParticipants = hasExplicitParticipants
      ? participants.slice(0, 3).map(name => ({uid: null, id: null, name, speciesName: 'トイメル', assetId: null}))
      : partyPets.slice(0, 3).map(p => ({
          uid: p.uid,
          id: p.id,
          name: p.name,
          speciesName: species[p.id]?.name || p.name,
          assetId: species[p.id]?.assetId || null
        }));

    appendAlbumEntry(g, {
      dedupeKey: `v33_phenom_${defId}`,
      category: 'research',
      eventId: null,
      title: `特別観察：${meta.name}`,
      summary: `${areaId !== null ? areas[areaId].name : '星屑工房'}で魔法現象「${meta.name}」を初めて観察・記録した。`,
      day,
      areaId,
      bgAsset: meta.visualBg,
      participants: albumParticipants
    });
  } else {
    rec.totalObserved += 1;
    rec.observedEventIds = uniqueStrings([...rec.observedEventIds, eventId], MAX_V33_PHENOM_EVENTS);

    const diffs = [];
    if (areaId !== null && !rec.observedAreas.includes(areaId)) {
      rec.observedAreas.push(areaId);
      diffs.push(`新しい地域（${areas[areaId].name}）`);
    }
    if (!rec.observedPhases.includes(phase)) {
      rec.observedPhases.push(phase);
      diffs.push(`新しい時間帯（${phases[phase]}）`);
    }
    if (skillSig && !rec.observedSkillSignatures.includes(skillSig)) {
      rec.observedSkillSignatures.push(skillSig);
      diffs.push(`異なる能力構成（${skillList.join('・')}）`);
    }
    if (partSig && !rec.observedParticipantSignatures.includes(partSig)) {
      rec.observedParticipantSignatures.push(partSig);
      diffs.push(`異なる仲間（${participants.join('・')}）`);
    }

    if (diffs.length > 0) {
      comparisonLogged = true;
      diffLabel = diffs.join(' ／ ');
      rec.comparisons.push({
        day,
        areaId,
        phase,
        diffLabel,
        note: `${areaId !== null ? areas[areaId].name : '星屑工房'}（${phases[phase]}）にて${participants.join('・') || '仲間たち'}と再観察。初回とは異なる条件での変化を記録した。`
      });
      if (rec.comparisons.length > MAX_V33_PHENOM_COMPARISONS) {
        rec.comparisons = rec.comparisons.slice(-MAX_V33_PHENOM_COMPARISONS);
      }
      v33.aggregates.comparisonCount += 1;
    }
  }

  // Register observation cleanly without double-counting comparisonCount or polluting expedition skillsObserved
  recordObservation(g, {
    dedupeKey: `phenom_obs:${eventId}`,
    kind: 'phenomenon',
    areaId,
    phase,
    petUids: isLiveActive ? partyPets.map(p => p.uid) : [],
    phenomenonId: defId,
    isComparison: comparisonLogged,
    skipComparisonIncrement: true,
    summary: `魔法現象「${meta.name}」を観察し、${isFirstDiscovery ? '図鑑へ初記録した' : (comparisonLogged ? `比較観察（${diffLabel}）を追記した` : '再観察した')}。`,
    allowBeforeClear: false
  }, ctx);

  const newAchievements = evaluateAndGrantAchievements(g, ctx);
  return {
    ok: true,
    defId,
    name: meta.name,
    isFirstDiscovery,
    comparisonLogged,
    diffLabel,
    newAchievements
  };
}

export function buildPhenomenaEncyclopediaView(g, ctx = {}) {
  const lang = getLang();
  const isJa = lang === 'ja';
  const P = (ja, en, es, pt, zh, ko) => pick(ja, en, es, pt, zh, ko, lang);
  const v33 = g?.story?.v33 || createFreshV33State();
  const observable = scanObservablePhenomena(g, ctx);
  const entries = PHENOMENA_ENCYCLOPEDIA.map(rawMeta => {
    const meta = isJa ? rawMeta : locPhenomenon(rawMeta);
    const rec = v33.phenomena[meta.id] || null;
    const discovered = Boolean(rec?.discovered);
    const matchingObservable = observable.filter(c => c.defId === meta.id && !c.alreadyObserved);

    let firstObserved = rec?.firstObserved || null;
    if (!isJa && firstObserved) {
      firstObserved = {
        ...firstObserved,
        participants: (firstObserved.participants || []).map(n => displayPetName(n)),
        skills: (firstObserved.skills || []).map(sk => locSkill(sk)),
        summary: /[\u3040-\u30ff\u4e00-\u9faf]/.test(firstObserved.summary || '')
          ? meta.desc
          : (firstObserved.summary || meta.desc)
      };
    }

    let comparisons = rec?.comparisons || [];
    if (!isJa && comparisons.length) {
      comparisons = comparisons.map(c => {
        const place = Number.isInteger(c.areaId) && areas[c.areaId]
          ? locAreaName(c.areaId)
          : P('星屑工房', 'Stardust Workshop', 'Taller Estelar', 'Oficina Estelar', '星屑工房', '별가루 공방');
        const phaseLabel = locPhase(c.phase);
        const diffLabel = /[\u3040-\u30ff\u4e00-\u9faf]/.test(c.diffLabel || '')
          ? (lang === 'zh-TW' ? `${place}（${phaseLabel}）` : `${place} (${phaseLabel})`)
          : c.diffLabel;
        const note = /[\u3040-\u30ff\u4e00-\u9faf]/.test(c.note || '')
          ? P(
              c.note,
              `Re-observed in ${place} (${phaseLabel}) under new conditions and recorded the subtle differences.`,
              `Se volvió a observar en ${place} (${phaseLabel}) bajo nuevas condiciones y se anotaron las sutiles diferencias.`,
              `Reobservado em ${place} (${phaseLabel}) sob novas condições, registrando as diferenças sutis.`,
              `於${place}（${phaseLabel}）在不同條件下再次觀察，記錄下與初次之間的細微變化。`,
              `${place} (${phaseLabel})에서 다른 조건으로 다시 관찰하여 처음과는 다른 미묘한 변화를 기록했다.`
            )
          : c.note;
        return {...c, diffLabel, note};
      });
    }

    return {
      ...meta,
      discovered,
      totalObserved: rec?.totalObserved || 0,
      firstObserved,
      comparisons,
      observableNow: matchingObservable
    };
  });

  return {
    total: PHENOMENA_ENCYCLOPEDIA.length,
    discoveredCount: entries.filter(e => e.discovered).length,
    observableCount: observable.filter(c => !c.alreadyObserved).length,
    observable,
    entries
  };
}

/* ==========================================================================
   15 RESEARCH ACHIEVEMENTS & TITLES (PERMANENT, ZERO BUFF)
   ========================================================================== */

export function evaluateAndGrantAchievements(g, ctx = {}) {
  if (!g) return [];
  const v33 = ensureV33State(g);
  if (!v33) return [];

  const day = game.day(g);
  const completedStories = new Set(g.story?.completed || []);
  const completedTasks = new Set(getCompletedTaskIds(v33));
  const fieldDone = (prefix) => [1, 2, 3].every(n => completedTasks.has(`${prefix}0${n}`));
  const phenomCount = Object.values(v33.phenomena || {}).filter(p => p?.discovered).length;
  const speciesCount = Array.isArray(g.catalog?.species) ? g.catalog.species.length : 0;

  const checks = {
    ach_01_new_researcher: completedStories.has(V33_POSTGAME_ARC1_END_EVENT_ID),
    ach_02_life_observer: fieldDone('L'),
    ach_03_ability_tuner: fieldDone('A'),
    ach_04_bond_keeper: fieldDone('S'),
    ach_05_six_dreams_traveler: fieldDone('E'),
    ach_06_memory_weaver: fieldDone('M'),
    ach_07_circulation_knower: fieldDone('C'),
    ach_08_first_phenomenon: phenomCount >= 1,
    ach_09_phenomenon_observer: phenomCount >= 4,
    ach_10_comparative_researcher: (v33.aggregates.comparisonCount || 0) >= 1,
    ach_11_six_regions_record: completedTasks.has('E02'),
    ach_12_memory_researcher: completedTasks.has('M02'),
    ach_13_dream_naturalist: speciesCount >= Object.keys(species).length,
    ach_14_symbiosis_researcher: ADVANCED_RESEARCH_TASKS.every(t => completedTasks.has(t.id)),
    ach_15_future_research: completedStories.has(V33_POSTGAME_FINAL_EVENT_ID) && isMajorResearchReadyForArc6(g)
  };

  const newlyEarned = [];
  for (const ach of RESEARCH_ACHIEVEMENTS) {
    if (v33.achievements[ach.id]) continue;
    if (checks[ach.id]) {
      v33.achievements[ach.id] = {earnedAtDay: day};
      newlyEarned.push(ach);
    }
  }
  return newlyEarned;
}

export function equipResearchTitle(g, achId) {
  const v33 = ensureV33State(g);
  if (!v33) return false;
  if (!achId) {
    v33.equippedTitleId = null;
    return true;
  }
  if (!v33.achievements[achId]) return false;
  v33.equippedTitleId = achId;
  return true;
}

export function getEquippedTitleLabel(g) {
  const id = g?.story?.v33?.equippedTitleId;
  if (!id || !g?.story?.v33?.achievements?.[id]) return null;
  const ach = RESEARCH_ACHIEVEMENTS.find(a => a.id === id);
  return ach ? locAchievement(ach).title : null;
}

/* ==========================================================================
   LONG-TERM GOALS, COLLECTION OVERVIEW, MILESTONES & FREE OBSERVATION
   ========================================================================== */

export function buildLongTermGoals(g, storyEngine, ctx = {}) {
  const lang = getLang();
  const P = (ja, en, es, pt, zh, ko) => pick(ja, en, es, pt, zh, ko, lang);
  const v33 = g?.story?.v33 || createFreshV33State();
  const tasks = evaluateAllResearchTasks(g, ctx);
  const phenom = buildPhenomenaEncyclopediaView(g, ctx);
  const goals = [];

  // 1. Recommended post-game story / research culmination
  const claimable = tasks.filter(t => t.status === 'claimable');
  if (claimable.length) {
    goals.push({
      id: `goal_claim_${claimable[0].id}`,
      category: P('高度研究', 'Advanced Research', 'Estudios avanzados', 'Pesquisa avançada', '進階研究', '심화 연구'),
      title: P(
        `研究成果「${claimable[0].title}」をまとめる`,
        `Compile findings for "${claimable[0].title}"`,
        `Reúne los resultados de «${claimable[0].title}»`,
        `Compile os resultados de “${claimable[0].title}”`,
        `整理研究成果「${claimable[0].title}」`,
        `연구 성과 「${claimable[0].title}」 정리하기`
      ),
      detail: P(
        `${claimable.length}件の高度研究で成果確認が可能です。`,
        `${claimable.length} advanced research ${claimable.length === 1 ? 'study is' : 'studies are'} ready to record.`,
        `${claimable.length} ${claimable.length === 1 ? 'estudio avanzado está listo' : 'estudios avanzados están listos'} para registrar.`,
        `${claimable.length} ${claimable.length === 1 ? 'estudo avançado está pronto' : 'estudos avançados estão prontos'} para registrar.`,
        `有 ${claimable.length} 件進階研究已可確認成果。`,
        `${claimable.length}건의 심화 연구 성과를 확인할 수 있습니다.`
      ),
      progressText: P(`${claimable.length}件 確認可能`, `${claimable.length} Ready`, `${claimable.length} listos`, `${claimable.length} prontos`, `${claimable.length}件 可確認`, `${claimable.length}건 확인 가능`),
      done: false,
      action: {act: 'storyTab', arg: 'v33_research'}
    });
  }

  const remainingStoryTasks = STORY_REQUIRED_TASK_IDS.filter(id => !v33.tasks[id]?.completed);
  if (isPostGameUnlocked(g) && remainingStoryTasks.length > 0) {
    const nextTask = tasks.find(t => t.id === remainingStoryTasks[0] && t.prereqsMet)
      || tasks.find(t => t.requiredForStory && (t.status === 'active' || t.status === 'available'));
    goals.push({
      id: 'goal_postgame_research',
      category: P('生命共生研究書', 'Symbiosis Monograph', 'Tratado de Convivencia', 'Tratado de Convivência', '生命共生研究書', '생명 공생 연구서'),
      title: nextTask
        ? P(
            `高度研究「${nextTask.title}」を進める`,
            `Advance study: "${nextTask.title}"`,
            `Avanza en el estudio: «${nextTask.title}»`,
            `Avance no estudo: “${nextTask.title}”`,
            `推進進階研究「${nextTask.title}」`,
            `심화 연구 「${nextTask.title}」 진행하기`
          )
        : P('6分野の高度研究を統合する', 'Synthesize all 6 research fields', 'Integra los 6 campos de estudio', 'Integre as 6 áreas de pesquisa', '統合6大領域的進階研究', '6개 분야의 심화 연구 통합하기'),
      detail: P(
        `「小さな生命共生研究書」完成まで残り ${remainingStoryTasks.length}課題。`,
        `${remainingStoryTasks.length} ${remainingStoryTasks.length === 1 ? 'study' : 'studies'} remaining to complete "A Little Treatise on Living Symbiosis."`,
        `Faltan ${remainingStoryTasks.length} ${remainingStoryTasks.length === 1 ? 'estudio' : 'estudios'} para completar el «Pequeño Tratado de Convivencia».`,
        `Faltam ${remainingStoryTasks.length} ${remainingStoryTasks.length === 1 ? 'estudo' : 'estudos'} para concluir o “Pequeno Tratado de Convivência”.`,
        `距離完成《小小的生命共生研究書》還剩 ${remainingStoryTasks.length} 項課題。`,
        `《작은 생명 공생 연구서》 완성까지 ${remainingStoryTasks.length}과제 남았습니다.`
      ),
      progressText: `${STORY_REQUIRED_TASK_IDS.length - remainingStoryTasks.length} / ${STORY_REQUIRED_TASK_IDS.length}`,
      done: false,
      action: {act: 'storyTab', arg: 'v33_research'}
    });
  }

  // 2. Six-region post-restoration observation
  const visited6 = v33.aggregates.postClearVisitedAreas.length;
  if (isPostGameUnlocked(g)) {
    const missingArea = areas.find(a => !v33.aggregates.postClearVisitedAreas.includes(a.id));
    goals.push({
      id: 'goal_six_regions',
      category: P('地域観察', 'Field Survey', 'Observación regional', 'Observação regional', '地區觀察', '지역 관찰'),
      title: missingArea
        ? P(
            `再生後の「${missingArea.name}」を訪ねて観察する`,
            `Observe restored ${locAreaName(missingArea.id)}`,
            `Observa ${locAreaName(missingArea.id)} restaurado`,
            `Observe ${locAreaName(missingArea.id)} restaurado`,
            `造訪並觀察再生後的「${locAreaName(missingArea.id)}」`,
            `재생된 「${locAreaName(missingArea.id)}」 방문해 관찰하기`
          )
        : P('六地域の再生後観察を完了済み', 'Observed all six restored regions', 'Observación completada en las seis regiones', 'Observação concluída nas seis regiões', '已完成六大地區的再生後觀察', '6개 지역의 재생 후 관찰 완료'),
      detail: missingArea
        ? P(
            '修復が終わった六つの地域すべてをもう一度巡り、変化を確かめましょう。',
            'Revisit all six restored regions to witness how life thrives after Dream Circulation returns.',
            'Vuelve a visitar las seis regiones restauradas para ver cómo florece la vida tras regresar el Ciclo de Sueños.',
            'Revisite todas as seis regiões restauradas para ver como a vida floresce após o retorno do Ciclo dos Sonhos.',
            '再次走遍完成修復的六大地區，親眼確認生命與風景的變化吧。',
            '복구가 끝난 여섯 지역을 모두 다시 돌아보며 달라진 모습을 확인해 보세요.'
          )
        : P(
            '六地域すべての再生後の姿を記録しました。時間帯を変えた比較観察も楽しめます。',
            'Recorded post-restoration notes for all six regions. Try visiting at different hours for comparisons.',
            'Ya registraste las seis regiones restauradas. Prueba a volver en otros horarios para comparar.',
            'Você já registrou as seis regiões restauradas. Tente visitar em horários diferentes para comparar.',
            '已記錄六大地區再生後的面貌，不妨在不同時段再訪進行比較觀察。',
            '여섯 지역 모두의 재생 후 모습을 기록했습니다. 시간대를 달리해 비교 관찰도 즐겨 보세요.'
          ),
      progressText: P(`${visited6} / 6地域`, `${visited6} / 6 Regions`, `${visited6} / 6 regiones`, `${visited6} / 6 regiões`, `${visited6} / 6地區`, `${visited6} / 6지역`),
      done: visited6 >= 6,
      action: {act: 'nav', arg: 'map'}
    });
  }

  // 3. Magic phenomena encyclopedia
  goals.push({
    id: 'goal_phenomena',
    category: P('魔法現象図鑑', 'Magic Phenomena', 'Fenómenos Mágicos', 'Fenômenos Mágicos', '魔法現象圖鑑', '마법 현상 도감'),
    title: phenom.observableCount > 0
      ? P(
          `観測可能な魔法現象（${phenom.observableCount}件）を記録する`,
          `Record ${phenom.observableCount} observable magic ${phenom.observableCount === 1 ? 'phenomenon' : 'phenomena'}`,
          `Registra ${phenom.observableCount} ${phenom.observableCount === 1 ? 'fenómeno mágico observable' : 'fenómenos mágicos observables'}`,
          `Registre ${phenom.observableCount} ${phenom.observableCount === 1 ? 'fenômeno mágico observável' : 'fenômenos mágicos observáveis'}`,
          `記錄可觀察的魔法現象（${phenom.observableCount}件）`,
          `관찰 가능한 마법 현상 (${phenom.observableCount}건) 기록하기`
        )
      : (phenom.discoveredCount < phenom.total
          ? P('まだ見ぬ魔法現象を探して観察する', 'Seek out undiscovered magic phenomena', 'Busca fenómenos mágicos aún por descubrir', 'Procure fenômenos mágicos ainda não descobertos', '尋找並觀察尚未發現的魔法現象', '아직 보지 못한 마법 현상 찾아 관찰하기')
          : P('全12種の魔法現象を発見済み', 'Discovered all 12 magic phenomena', 'Los 12 fenómenos mágicos descubiertos', 'Todos os 12 fenômenos mágicos descobertos', '已發現全部12種魔法現象', '마법 현상 12종 모두 발견 완료')),
    detail: ctx.simEnabled
      ? P(
          '工房や六地域で起こる魔法現象を観察し、図鑑の頁を満たしていきましょう。',
          'Observe wondrous magic phenomena in the workshop and six regions to fill your encyclopedia.',
          'Observa los fenómenos mágicos en el taller y las seis regiones para completar tu guía.',
          'Observe os fenômenos mágicos na oficina e nas seis regiões para preencher seu guia.',
          '觀察在工房與六大地區發生的魔法現象，一步步填滿圖鑑的書頁吧。',
          '공방과 여섯 지역에서 일어나는 마법 현상을 관찰해 도감의 페이지를 채워 나가 보세요.'
        )
      : P(
          '自律生活設定を有効にすると、工房や地域で魔法現象と出会えるようになります。',
          'Enable Autonomous Toymel Life in Settings to encounter magic phenomena in the workshop and regions.',
          'Activa Vida autónoma Toymel en Ajustes para presenciar fenómenos mágicos en el taller y las regiones.',
          'Ative Vida autônoma dos Toymel em Ajustes para encontrar fenômenos mágicos na oficina e nas regiões.',
          '在設定中開啟自主生活功能，就能在工房與各地遇見魔法現象。',
          '설정에서 자율 생활을 켜면 공방과 각 지역에서 마법 현상을 만날 수 있습니다.'
        ),
    progressText: P(`${phenom.discoveredCount} / ${phenom.total}種`, `${phenom.discoveredCount} / ${phenom.total}`, `${phenom.discoveredCount} / ${phenom.total}`, `${phenom.discoveredCount} / ${phenom.total}`, `${phenom.discoveredCount} / ${phenom.total}種`, `${phenom.discoveredCount} / ${phenom.total}종`),
    done: phenom.discoveredCount >= phenom.total,
    action: {act: 'storyTab', arg: 'v33_phenomena'}
  });

  // 4. Toimel Species Catalog (32)
  const spOwned = g.catalog?.species?.length || 0;
  const spTotal = Object.keys(species).length;
  goals.push({
    id: 'goal_species_32',
    category: P('博物収集', 'Grimoire', 'Grimorio', 'Grimório', '博物收集', '연구 도감'),
    title: spOwned < spTotal
      ? P('全32種のトイメルを研究図鑑へ集める', 'Record all 32 Toymel species in your Grimoire', 'Registra las 32 especies Toymel en tu Grimorio', 'Registre todas as 32 espécies Toymel no Grimório', '在研究圖鑑收集全部32種托伊梅爾', '연구 도감에 토이멜 32종 모두 모으기')
      : P('全32種のトイメル図鑑を完成済み', 'Completed all 32 Toymel Grimoire entries', 'Completaste las 32 entradas del Grimorio', 'Todas as 32 entradas do Grimório concluídas', '已完成全部32種托伊梅爾圖鑑', '토이멜 32종 도감 완성'),
    detail: P(
      '玩具の覚醒・進化・夢融合を通じて、ユメリアのすべてのトイメルと出会いましょう。',
      'Awaken forgotten toys, nurture evolutions, and discover Dream Fusions to meet every Toymel of Yumelia.',
      'Despierta juguetes olvidados, acompaña evoluciones y descubre Fusiones Oníricas para conocer a todos los Toymel.',
      'Desperte brinquedos esquecidos, acompanhe evoluções e descubra Fusões Oníricas para conhecer todos os Toymel.',
      '透過玩具覺醒、進化與夢融合，與夢莉亞所有的托伊梅爾相遇吧。',
      '장난감의 각성과 진화, 꿈 융합을 통해 유메리아의 모든 토이멜과 만나 보세요.'
    ),
    progressText: P(`${spOwned} / ${spTotal}種`, `${spOwned} / ${spTotal}`, `${spOwned} / ${spTotal}`, `${spOwned} / ${spTotal}`, `${spOwned} / ${spTotal}種`, `${spOwned} / ${spTotal}종`),
    done: spOwned >= spTotal,
    action: {act: 'nav', arg: 'book'}
  });

  // 5. All 18 Advanced Research Mastery
  const totalDone18 = tasks.filter(t => t.status === 'completed').length;
  if (isPostGameUnlocked(g)) {
    goals.push({
      id: 'goal_all_18',
      category: P('高度研究完全制覇', 'Research Mastery', 'Maestría de estudio', 'Domínio de pesquisa', '進階研究完全制霸', '심화 연구 완전 달성'),
      title: totalDone18 < 18
        ? P('6分野・全18課題の高度研究を極める', 'Complete all 18 Advanced Research studies', 'Completa los 18 estudios avanzados', 'Conclua todos os 18 estudos avançados', '完成6大領域・全部18項進階研究', '6개 분야·총 18과제 심화 연구 마스터하기')
        : P('全18課題の高度生命共生研究を達成済み', 'Mastered all 18 Advanced Symbiosis studies', 'Los 18 estudios de convivencia completados', 'Todos os 18 estudos de convivência concluídos', '已達成全部18項進階生命共生研究', '심화 생명 공생 연구 18과제 모두 달성'),
      detail: P(
        '統合課題（L03・A03・S03・E03・M03）まで含めたすべての研究をまとめましょう。',
        'Complete every synthesis study (L03, A03, S03, E03, M03, C03) across all six fields.',
        'Completa todos los estudios integrados (L03, A03, S03, E03, M03, C03) de los seis campos.',
        'Conclua todos os estudos integrados (L03, A03, S03, E03, M03, C03) das seis áreas.',
        '將包含統合課題（L03・A03・S03・E03・M03・C03）在內的所有研究逐一整理完成吧。',
        '통합 과제(L03·A03·S03·E03·M03·C03)까지 포함한 모든 연구를 정리해 보세요.'
      ),
      progressText: P(`${totalDone18} / 18課題`, `${totalDone18} / 18 Studies`, `${totalDone18} / 18 estudios`, `${totalDone18} / 18 estudos`, `${totalDone18} / 18課題`, `${totalDone18} / 18과제`),
      done: totalDone18 >= 18,
      action: {act: 'storyTab', arg: 'v33_research'}
    });
  }

  return goals;
}

export function buildCollectionSummary(g, storyEngine, ctx = {}) {
  const v33 = g?.story?.v33 || createFreshV33State();
  const allSpeciesIds = Object.keys(species);
  const discoveredSpecies = new Set(g.catalog?.species || []);
  const ownedSpecies = new Set((g.pets || []).map(p => p.id));

  const allMaterialIds = Object.keys(materials);
  const ownedMaterialCount = allMaterialIds.filter(id => (g.inv?.[id] || 0) > 0).length;
  const discoveredMaterialCount = (g.catalog?.materials || []).length;

  const allToyIds = Object.keys(toys);
  const ownedToyTypes = new Set((g.toys || []).map(t => t.id));
  const discoveredToyCount = (g.catalog?.toys || []).length;

  const completedStories = new Set(g.story?.completed || []);
  const allEvents = storyEngine?.getAllEvents?.() || [];
  const mainEvents = allEvents.filter(e => e.chapterId && /^ch[0-7]$/.test(e.chapterId));
  const postGameEvents = allEvents.filter(e => e.chapterId && e.chapterId.startsWith('pg_arc'));
  const fixedLifeEvents = allEvents.filter(e => e.chapterId && e.chapterId.startsWith('life_') && e.chapterId !== 'life_emergent');

  const phenomDiscovered = Object.values(v33.phenomena || {}).filter(p => p?.discovered).length;
  const tasksDone = getCompletedResearchCount(g);
  const achsDone = Object.keys(v33.achievements || {}).length;

  return {
    species: {
      discovered: discoveredSpecies.size,
      ownedUnique: ownedSpecies.size,
      totalPets: (g.pets || []).length,
      total: allSpeciesIds.length
    },
    materials: {
      discovered: discoveredMaterialCount,
      currentlyOwnedTypes: ownedMaterialCount,
      total: allMaterialIds.length
    },
    toys: {
      discovered: discoveredToyCount,
      currentlyHoldingTypes: ownedToyTypes.size,
      total: allToyIds.length
    },
    stories: {
      mainCompleted: mainEvents.filter(e => completedStories.has(e.id)).length,
      mainTotal: mainEvents.length,
      postGameCompleted: postGameEvents.filter(e => completedStories.has(e.id)).length,
      postGameTotal: postGameEvents.length,
      lifeFixedCompleted: fixedLifeEvents.filter(e => completedStories.has(e.id)).length,
      lifeFixedTotal: fixedLifeEvents.length
    },
    research: {
      completed: tasksDone,
      total: ADVANCED_RESEARCH_TASKS.length
    },
    phenomena: {
      discovered: phenomDiscovered,
      total: PHENOMENA_ENCYCLOPEDIA.length
    },
    achievements: {
      earned: achsDone,
      total: RESEARCH_ACHIEVEMENTS.length
    },
    // Infinite / emergent records intentionally excluded from fixed percentage denominator!
    unbounded: {
      albumEntries: (g.story?.album || []).length,
      observations: v33.aggregates.postClearObsCount || 0,
      comparisons: v33.aggregates.comparisonCount || 0,
      freeObservations: v33.aggregates.freeObsCount || 0
    }
  };
}

export function buildMilestonesView(g, {simStory = null, simEnabled = false} = {}) {
  const lang = getLang();
  const isJa = lang === 'ja';
  const P = (ja, en, es, pt, zh, ko) => pick(ja, en, es, pt, zh, ko, lang);
  const v33 = g?.story?.v33 || createFreshV33State();
  const list = [];

  // 1. Initial partner milestone (strictly verified — YTL-019 compliant!)
  const starter = resolveVerifiedInitialPartner(g, simStory, simEnabled);
  if (starter.verified) {
    const sName = displayPetName({id: starter.id, name: starter.name});
    const sSp = starter.id ? locSpeciesName(starter.id) : starter.speciesName;
    list.push({
      id: 'ms_initial_partner',
      day: starter.day ?? 1,
      label: P(
        `最初の仲間「${starter.name}」の目覚め`,
        `Awakening of First Companion: ${sName}`,
        `Despertar del primer compañero: ${sName}`,
        `Despertar do primeiro companheiro: ${sName}`,
        `最初夥伴「${sName}」的甦醒`,
        `첫 동료 「${sName}」의 각성`
      ),
      detail: P(
        `${starter.speciesName}として星屑工房で最初に目を覚ました記念の記憶。`,
        `Cherished memory of the very first Toymel (${sSp}) to awaken in Stardust Workshop.`,
        `Recuerdo entrañable del primer Toymel (${sSp}) en despertar en el Taller Estelar.`,
        `Memória querida do primeiro Toymel (${sSp}) a despertar na Oficina Estelar.`,
        `作為第一位在星屑工房甦醒的托伊梅爾（${sSp}）所留下的珍貴紀念。`,
        `별가루 공방에서 처음으로 눈을 뜬 토이멜(${sSp})과의 소중한 첫 기억.`
      ),
      assetId: starter.assetId
    });
  } else if (g.stage === 'lab' || (g.pets || []).length > 0) {
    list.push({
      id: 'ms_initial_partner',
      day: null,
      label: P('はじめの仲間との出会い', 'First Companion’s Awakening', 'El despertar del primer compañero', 'O despertar do primeiro companheiro', '與最初夥伴的相遇', '첫 동료와의 만남'),
      detail: P(
        '星屑工房で最初に玩具を目覚めさせた日の記録（旧セーブのため個体詳細を控えめに表示しています）。',
        'A record of the day you awakened your very first toy in Stardust Workshop (shown briefly for legacy saves).',
        'Registro del día en que despertaste tu primer juguete en el Taller Estelar (resumido para partidas anteriores).',
        'Registro do dia em que você despertou seu primeiro brinquedo na Oficina Estelar (resumido para saves antigos).',
        '在星屑工房首次喚醒玩具那天的紀錄（因屬舊存檔，僅簡要顯示個體資訊）。',
        '별가루 공방에서 처음 장난감을 깨운 날의 기록(이전 저장 데이터이므로 개체 정보를 간략히 표시합니다).'
      ),
      assetId: null
    });
  }

  // 2. Restored regions (real areaHistory only)
  const areaHist = g.story?.areaHistory || {};
  for (const areaId of (g.done || [])) {
    const rawA = areas[areaId];
    if (!rawA) continue;
    const a = isJa ? rawA : locArea(areaId);
    const h = areaHist[String(areaId)];
    const repairName = h?.repairUser?.name ? displayPetName({id: h.repairUser.id, name: h.repairUser.name}) : null;
    list.push({
      id: `ms_area_${areaId}`,
      day: h?.restoredAtDay ?? null,
      label: P(
        `${rawA.name}の環境修復`,
        `Restored ${a.name}`,
        `Restauración de ${a.name}`,
        `Restauração de ${a.name}`,
        `${a.name}的環境修復`,
        `${a.name} 환경 복구`
      ),
      detail: repairName
        ? P(
            `${h.repairUser.name}とともに${rawA.goal}の調律を完了した。`,
            `Completed tuning the ${a.goal} alongside ${repairName}.`,
            `Completaste el ajuste de ${a.goal} junto a ${repairName}.`,
            `Concluiu o ajuste de ${a.goal} ao lado de ${repairName}.`,
            `與${repairName}攜手完成了${a.goal}的調律。`,
            `${repairName}와 함께 ${a.goal} 조율을 마쳤다.`
          )
        : P(
            `${rawA.goal}の修復を完了し、夢の巡りを取り戻した。`,
            `Restored the ${a.goal} and brought back the flow of dreams.`,
            `Restauraste ${a.goal} y devolviste el flujo de los sueños.`,
            `Restaurou ${a.goal} e trouxe de volta o fluxo dos sonhos.`,
            `完成了${a.goal}的修復，找回了夢的循環。`,
            `${a.goal} 복구를 마치고 꿈의 순환을 되찾았다.`
          ),
      assetId: `area-${areaId}`
    });
  }

  // 3. Permanent Ver.3.3 milestones
  const v33MilestoneAssets = {
    researchSynthesis: 'item-titi-monograph',
    postGameCulmination: 'event-postgame-future'
  };
  const v33MilestonesByLang = {
    en: {
      postGameStart: {
        label: 'Began Post-Game Symbiosis Research',
        detail: 'With Dream Circulation restored across all six regions, Titi opened her own advanced research into living magic.'
      },
      researchSynthesis: {
        label: 'Completed Synthesis Study: "A New Circulation of Dreams"',
        detail: 'United all foundational and applied studies across six fields into Titi’s own treatise on Toymel symbiosis.'
      },
      postGameCulmination: {
        label: 'Reached "Dreams Yet to Be Born"',
        detail: 'Shelved her finished treatise in the workshop and stepped forward into open-ended observation and new dreams.'
      },
      firstPhenomenon: {
        label: 'First Magic Phenomenon Recorded',
        detail: 'Observed and logged your very first magic phenomenon into the Phenomena Encyclopedia.'
      }
    },
    es: {
      postGameStart: {
        label: 'Inicio de los Estudios de Convivencia',
        detail: 'Con el Ciclo de Sueños restaurado en las seis regiones, Titi inauguró su propia investigación sobre la magia viva.'
      },
      researchSynthesis: {
        label: 'Estudio integrado completado: «Un nuevo ciclo de sueños»',
        detail: 'Unió todos los estudios básicos y aplicados de los seis campos en el tratado de Titi sobre la convivencia Toymel.'
      },
      postGameCulmination: {
        label: 'Llegada a «Sueños por nacer»',
        detail: 'Guardó su tratado terminado en el taller y avanzó hacia la observación libre y los nuevos sueños.'
      },
      firstPhenomenon: {
        label: 'Primer fenómeno mágico registrado',
        detail: 'Observaste y anotaste tu primer fenómeno mágico en la Guía de Fenómenos Mágicos.'
      }
    },
    'pt-BR': {
      postGameStart: {
        label: 'Início dos Estudos de Convivência',
        detail: 'Com o Ciclo dos Sonhos restaurado nas seis regiões, Titi iniciou sua própria pesquisa avançada sobre a magia viva.'
      },
      researchSynthesis: {
        label: 'Estudo integrado concluído: “Um novo ciclo dos sonhos”',
        detail: 'Uniu todos os estudos básicos e aplicados das seis áreas no tratado de Titi sobre a convivência com os Toymel.'
      },
      postGameCulmination: {
        label: 'Chegada a “Sonhos por nascer”',
        detail: 'Guardou seu tratado concluído na oficina e seguiu rumo à observação livre e a novos sonhos.'
      },
      firstPhenomenon: {
        label: 'Primeiro fenômeno mágico registrado',
        detail: 'Você observou e registrou seu primeiro fenômeno mágico no Guia de Fenômenos Mágicos.'
      }
    },
    'zh-TW': {
      postGameStart: {
        label: '展開通關後的生命共生研究',
        detail: '六大地區的夢之循環皆已恢復，蒂蒂正式開啟屬於自己的進階生命魔法研究。'
      },
      researchSynthesis: {
        label: '完成統合研究「嶄新的夢之循環」',
        detail: '串聯六大領域所有的基礎與應用研究，將蒂蒂親手寫下的生命共生研究書整理成冊。'
      },
      postGameCulmination: {
        label: '抵達「尚未誕生的夢」',
        detail: '將完成的研究書妥善收藏於工房書架，邁向自由觀察與嶄新夢境的未來。'
      },
      firstPhenomenon: {
        label: '初次記錄魔法現象',
        detail: '親眼觀察並將第一筆魔法現象收錄進魔法現象圖鑑中。'
      }
    },
    'ko-KR': {
      postGameStart: {
        label: '클리어 후 생명 공생 연구 시작',
        detail: '여섯 지역의 꿈의 순환이 모두 되살아나고, 티티는 자신만의 심화 생명 마법 연구를 시작했다.'
      },
      researchSynthesis: {
        label: '통합 연구 「새로운 꿈의 순환」 완성',
        detail: '여섯 분야의 기초·응용 연구를 하나로 엮어 티티만의 생명 공생 연구서를 완성했다.'
      },
      postGameCulmination: {
        label: '「아직 태어나지 않은 꿈」에 도달',
        detail: '완성된 연구서를 공방 책장에 꽂고, 자유로운 관찰과 새로운 꿈을 향해 발걸음을 내디뎠다.'
      },
      firstPhenomenon: {
        label: '첫 마법 현상 기록',
        detail: '처음으로 마법 현상을 직접 관찰하고 마법 현상 도감에 기록했다.'
      }
    }
  };
  const msOverrides = isJa ? null : (v33MilestonesByLang[lang] || v33MilestonesByLang.en);
  for (const [k, m] of Object.entries(v33.milestones || {})) {
    const ov = msOverrides ? msOverrides[k] : null;
    list.push({
      id: `ms_v33_${k}`,
      day: m.day ?? null,
      label: ov?.label || m.label,
      detail: ov?.detail || m.detail,
      assetId: v33MilestoneAssets[k] || null
    });
  }

  return list;
}

export function buildFreeObservationSuggestions(g, ctx = {}) {
  const lang = getLang();
  const isJa = lang === 'ja';
  const P = (ja, en, es, pt, zh, ko) => pick(ja, en, es, pt, zh, ko, lang);
  const v33 = g?.story?.v33 || createFreshV33State();
  const suggestions = [];
  const currentPhase = game.phase(g);

  // Suggest an unvisited post-clear area or a new phase for a visited area
  const unvisitedArea = areas.find(a => !v33.aggregates.postClearVisitedAreas.includes(a.id));
  if (unvisitedArea) {
    const locA = isJa ? unvisitedArea : locArea(unvisitedArea.id);
    suggestions.push({
      id: `free_area_${unvisitedArea.id}`,
      title: P(
        `再生後の「${unvisitedArea.name}」を観察する`,
        `Observe restored ${locA.name}`,
        `Observa ${locA.name} restaurado`,
        `Observe ${locA.name} restaurado`,
        `觀察再生後的「${locA.name}」`,
        `재생된 「${locA.name}」 관찰하기`
      ),
      detail: P(
        `まだクリア後に観察していない地域です。${unvisitedArea.subtitle}の変化を確かめましょう。`,
        `You haven’t observed this restored region yet. See how ${locA.subtitle} is flourishing.`,
        `Aún no has observado esta región restaurada. Comprueba cómo florece ${locA.subtitle}.`,
        `Você ainda não observou esta região restaurada. Veja como ${locA.subtitle} está florescendo.`,
        `通關後尚未觀察過的地區，前去看看${locA.subtitle}的嶄新變化吧。`,
        `클리어 후 아직 관찰하지 않은 지역입니다. ${locA.subtitle}의 새로운 변화를 살펴보세요.`
      )
    });
  } else {
    const areaNeedingPhase = areas.find(a => !(v33.aggregates.postClearAreaPhases[String(a.id)] || []).includes(currentPhase));
    if (areaNeedingPhase) {
      const aName = locAreaName(areaNeedingPhase.id);
      const pName = locPhase(currentPhase);
      suggestions.push({
        id: `free_phase_${areaNeedingPhase.id}_${currentPhase}`,
        title: P(
          `${phases[currentPhase]}の「${areaNeedingPhase.name}」を比較観察する`,
          `Compare ${aName} at ${pName}`,
          `Compara ${aName} (${pName})`,
          `Compare ${aName} (${pName})`,
          `比較觀察${pName}的「${aName}」`,
          `${pName}의 「${aName}」 비교 관찰하기`
        ),
        detail: P(
          `これまでと異なる時間帯（${phases[currentPhase]}）の空気や野生の気配を比べてみましょう。`,
          `Visit during a new time of day (${pName}) to compare the light and wild Toymel activity.`,
          `Visita la zona en un horario distinto (${pName}) para comparar la luz y la vida silvestre.`,
          `Visite em um novo horário (${pName}) para comparar a luz e a atividade dos Toymel selvagens.`,
          `不妨在與以往不同的時段（${pName}）造訪，比較空氣氛圍與野生托伊梅爾的動靜。`,
          `지금까지와 다른 시간대(${pName})의 분위기와 야생 토이멜의 기척을 비교해 보세요.`
        )
      });
    }
  }

  // Suggest an unobserved owned pet
  const unobservedPet = (g.pets || []).find(p => !v33.aggregates.observedPetUids.includes(p.uid));
  if (unobservedPet) {
    const pName = displayPetName(unobservedPet);
    const spName = locSpeciesName(unobservedPet.id);
    suggestions.push({
      id: `free_pet_${unobservedPet.uid}`,
      title: P(
        `${unobservedPet.name}（${species[unobservedPet.id]?.name}）の新しい一面を観察する`,
        `Observe a new side of ${pName} (${spName})`,
        `Observa una nueva faceta de ${pName} (${spName})`,
        `Observe um novo lado de ${pName} (${spName})`,
        `觀察${pName}（${spName}）嶄新的一面`,
        `${pName} (${spName})의 새로운 모습 관찰하기`
      ),
      detail: P(
        'まだクリア後の観察記録がない仲間です。探索や工房で様子を書き留めてみましょう。',
        'This companion doesn’t have a post-clear observation note yet. Bring them along or watch them in the workshop.',
        'Este compañero aún no tiene notas tras la historia. Llévalo contigo u obsérvalo en el taller.',
        'Este companheiro ainda não tem anotações pós-jogo. Leve-o com você ou observe-o na oficina.',
        '這是一位通關後還沒有觀察紀錄的夥伴，帶去探索或在工房記下他的模樣吧。',
        '클리어 후 관찰 기록이 아직 없는 동료입니다. 탐색에 함께 나가거나 공방에서 모습을 기록해 보세요.'
      )
    });
  }

  // Suggest an undiscovered phenomenon hint
  const phenom = buildPhenomenaEncyclopediaView(g, ctx);
  const nextPhenom = phenom.entries.find(e => !e.discovered);
  if (nextPhenom) {
    suggestions.push({
      id: `free_phenom_${nextPhenom.id}`,
      title: P(
        `未発見の魔法現象（${nextPhenom.scopeLabel}）を探してみる`,
        `Look for an undiscovered phenomenon (${nextPhenom.scopeLabel})`,
        `Busca un fenómeno por descubrir (${nextPhenom.scopeLabel})`,
        `Procure um fenômeno não descoberto (${nextPhenom.scopeLabel})`,
        `試著尋找尚未發現的魔法現象（${nextPhenom.scopeLabel}）`,
        `미발견 마법 현상 (${nextPhenom.scopeLabel}) 찾아보기`
      ),
      detail: nextPhenom.hint
    });
  }

  if (suggestions.length === 0) {
    suggestions.push({
      id: 'free_open_horizon',
      title: P(
        'お気に入りの仲間と、好きな時間帯のユメリアを気ままに巡る',
        'Wander Yumelia at your own pace with favorite companions',
        'Recorre Yumelia a tu ritmo con tus compañeros favoritos',
        'Passeie por Yumelia no seu ritmo com seus companheiros favoritos',
        '與喜愛的夥伴一起，在喜歡的時段自在漫遊夢莉亞',
        '마음에 드는 동료와 원하는 시간대의 유메리아를 여유롭게 거닐기'
      ),
      detail: P(
        '決まった目標がなくても、新しい編成や時間帯の組み合わせで自由な観察記録を残せます。',
        'Even without a checklist, every new party and time of day brings fresh moments worth noting.',
        'Incluso sin objetivos fijos, cada grupo y horario trae momentos nuevos dignos de anotar.',
        'Mesmo sem metas fixas, cada novo grupo e horário traz momentos novos que valem o registro.',
        '即使沒有固定目標，也能嘗試不同隊伍與時段組合，隨心留下自由觀察紀錄。',
        '정해진 목표가 없어도 새로운 편성과 시간대 조합으로 자유롭게 관찰 기록을 남길 수 있습니다.'
      )
    });
  }

  return suggestions.slice(0, 3);
}
