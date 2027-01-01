/* ==========================================================================
   YUMEIRO TOY LAB Ver.3.0.1 — Episodic Memory, Contextual Recall & Experience
   Connects pet memories to persistent event IDs (YTL-004) and provides bounded
   individual memory recall influencing Utility AI decisions (YTL-005).
   ========================================================================== */

import { areas, species, toys, materials, contests } from '../data.mjs';
import { SIM_LIMITS, UTILITY_WEIGHTS } from './simulation-config.mjs';
import {
  getLang,
  pick,
  displayPetName,
  locAreaName,
  locSpeciesName,
  locToyName,
  locMaterialName,
  locSkill,
  locObjectName,
  locSocialLabel,
  locCareActionLabel,
  locPhenomenon,
  locContest
} from '../i18n/index.mjs';

export const IMPORTANT_MEMORY_KINDS = new Set([
  'awaken',
  'first_area',
  'area_restored',
  'evolve',
  'fusion_birth',
  'first_friend',
  'social_milestone',
  'contest_win',
  'rare_phenomenon',
  'region_skill',
  'toy_found',
]);

export function createPetMemoryStore() {
  return {
    important: [], // High-priority protected milestones
    recent: [],    // Rolling recent episodes
  };
}

export function createPetExperienceStore() {
  return {
    objects: {},    // envObjectId -> count
    actions: {},    // actionType -> count
    areas: {},      // areaId -> visit count
    friends: {},    // otherUid -> count
    phenomena: {},  // phenomenonId -> count
    titiCount: 0,
  };
}

export function sanitizeMemoryStore(raw) {
  const store = createPetMemoryStore();
  if (!raw || typeof raw !== 'object') return store;
  const cleanEntry = (m) => {
    if (!m || typeof m !== 'object' || typeof m.kind !== 'string') return null;
    return {
      kind: m.kind,
      day: Math.max(1, Math.floor(Number(m.day) || 1)),
      phase: Math.min(2, Math.max(0, Math.floor(Number(m.phase) || 0))),
      importance: Math.min(5, Math.max(1, Math.floor(Number(m.importance) || 1))),
      mood: typeof m.mood === 'string' ? m.mood : 'calm',
      otherUid: Number.isInteger(m.otherUid) ? m.otherUid : null,
      otherName: typeof m.otherName === 'string' ? m.otherName.slice(0, 20) : '',
      areaId: Number.isInteger(m.areaId) ? m.areaId : null,
      objectId: typeof m.objectId === 'string' ? m.objectId : null,
      phenomenonId: typeof m.phenomenonId === 'string' ? m.phenomenonId : null,
      extra: typeof m.extra === 'string' ? m.extra.slice(0, 48) : '',
      eventId: typeof m.eventId === 'string' ? m.eventId.slice(0, 48) : null,
      role: typeof m.role === 'string' ? m.role.slice(0, 20) : null,
      skill: typeof m.skill === 'string' ? m.skill.slice(0, 16) : null,
      tags: Array.isArray(m.tags)
        ? [...new Set(m.tags.filter((t) => typeof t === 'string' && t.length > 0))].slice(0, 6)
        : [],
    };
  };
  if (Array.isArray(raw.important)) {
    store.important = raw.important.map(cleanEntry).filter(Boolean).slice(-SIM_LIMITS.maxImportantMemories);
  }
  if (Array.isArray(raw.recent)) {
    store.recent = raw.recent.map(cleanEntry).filter(Boolean).slice(-SIM_LIMITS.maxRecentMemories);
  }
  return store;
}

export function sanitizeExperienceStore(raw) {
  const exp = createPetExperienceStore();
  if (!raw || typeof raw !== 'object') return exp;
  const copyMap = (src) => {
    const out = {};
    if (!src || typeof src !== 'object') return out;
    const entries = Object.entries(src)
      .filter(([, v]) => Number.isFinite(Number(v)) && Number(v) > 0)
      .sort((a, b) => Number(b[1]) - Number(a[1]))
      .slice(0, SIM_LIMITS.maxExperienceEntries);
    for (const [k, v] of entries) out[k] = Math.min(999, Math.floor(Number(v)));
    return out;
  };
  exp.objects = copyMap(raw.objects);
  exp.actions = copyMap(raw.actions);
  exp.areas = copyMap(raw.areas);
  exp.friends = copyMap(raw.friends);
  exp.phenomena = copyMap(raw.phenomena);
  exp.titiCount = Math.max(0, Math.min(999, Math.floor(Number(raw.titiCount) || 0)));
  return exp;
}

/**
 * Record a structured episodic memory with deduplication, eventId linking,
 * and capacity control. Important memories are never displaced by recent actions.
 */
export function recordMemory(memStore, entry) {
  if (!memStore || !entry?.kind) return false;
  const item = {
    kind: entry.kind,
    day: Math.max(1, Math.floor(Number(entry.day) || 1)),
    phase: Math.min(2, Math.max(0, Math.floor(Number(entry.phase) || 0))),
    importance: Math.min(5, Math.max(1, Math.floor(Number(entry.importance) || (IMPORTANT_MEMORY_KINDS.has(entry.kind) ? 4 : 2)))),
    mood: entry.mood || 'calm',
    otherUid: Number.isInteger(entry.otherUid) ? entry.otherUid : null,
    otherName: typeof entry.otherName === 'string' ? entry.otherName.slice(0, 20) : '',
    areaId: Number.isInteger(entry.areaId) ? entry.areaId : null,
    objectId: typeof entry.objectId === 'string' ? entry.objectId : null,
    phenomenonId: typeof entry.phenomenonId === 'string' ? entry.phenomenonId : null,
    extra: typeof entry.extra === 'string' ? entry.extra.slice(0, 48) : '',
    eventId: typeof entry.eventId === 'string' ? entry.eventId.slice(0, 48) : null,
    role: typeof entry.role === 'string' ? entry.role.slice(0, 20) : null,
    skill: typeof entry.skill === 'string' ? entry.skill.slice(0, 16) : null,
    tags: Array.isArray(entry.tags)
      ? [...new Set(entry.tags.filter((t) => typeof t === 'string' && t.length > 0))].slice(0, 6)
      : [],
  };

  const isImportant = IMPORTANT_MEMORY_KINDS.has(item.kind) || item.importance >= 4;
  const targetList = isImportant ? memStore.important : memStore.recent;

  const sameKey = (a, b) =>
    a.kind === b.kind &&
    a.otherUid === b.otherUid &&
    a.areaId === b.areaId &&
    a.objectId === b.objectId &&
    a.phenomenonId === b.phenomenonId &&
    a.extra === b.extra;

  if (isImportant) {
    if (['awaken', 'first_area', 'first_friend', 'area_restored', 'fusion_birth'].includes(item.kind)) {
      if (targetList.some((m) => sameKey(m, item))) return false;
    } else if (targetList.length && sameKey(targetList[targetList.length - 1], item) && targetList[targetList.length - 1].day === item.day) {
      return false;
    }
    targetList.push(item);
    if (targetList.length > SIM_LIMITS.maxImportantMemories) {
      let dropIdx = targetList.findIndex((m) => m.kind !== 'awaken' && m.kind !== 'fusion_birth');
      if (dropIdx < 0) dropIdx = 0;
      targetList.splice(dropIdx, 1);
    }
  } else {
    const tail = targetList.slice(-3);
    if (tail.some((m) => sameKey(m, item))) return false;
    targetList.push(item);
    if (targetList.length > SIM_LIMITS.maxRecentMemories) {
      targetList.shift();
    }
  }
  return true;
}

/**
 * Increment long-term experience counters (drives favorites & bounded AI preference).
 */
export function addExperience(expStore, category, key, amount = 1) {
  if (!expStore || !key) return;
  if (category === 'titi') {
    expStore.titiCount = Math.min(999, (expStore.titiCount || 0) + amount);
    return;
  }
  const bucket = expStore[category];
  if (!bucket) return;
  const k = String(key);
  bucket[k] = Math.min(999, (bucket[k] || 0) + amount);
  const keys = Object.keys(bucket);
  if (keys.length > SIM_LIMITS.maxExperienceEntries) {
    keys.sort((a, b) => bucket[a] - bucket[b]);
    delete bucket[keys[0]];
  }
}

/**
 * Bounded Utility AI preference bonus (0..UTILITY_WEIGHTS.experienceCap)
 * derived solely from aggregated experience counters.
 */
export function experienceBias(expStore, category, key) {
  if (!expStore || !key) return 0;
  const count = category === 'titi' ? (expStore.titiCount || 0) : (expStore[category]?.[String(key)] || 0);
  if (count <= 0) return 0;
  return Math.min(UTILITY_WEIGHTS.experienceCap, (count / (count + 8)) * UTILITY_WEIGHTS.experienceCap);
}

/**
 * Stable recall cooldown key for an individual episodic memory entry.
 */
export function memoryRecallKey(mem) {
  if (!mem) return '';
  return `${mem.kind}:${mem.eventId || ''}:${mem.otherUid ?? ''}:${mem.objectId ?? ''}:${mem.phenomenonId ?? ''}:${mem.areaId ?? ''}`;
}

/**
 * Contextual Individual Episodic Memory Recall (YTL-005).
 * Evaluates actual stored memories (important + recent) against a specific candidate action
 * in the current context — completely separate from aggregated `experienceBias`.
 * Returns { bonus, memory, recallKey, reason } with strict boundedness & cooldown support.
 */
export function recallContextualMemory(memStore, cand, opts = {}) {
  if (!memStore || !cand) return { bonus: 0, memory: null, recallKey: '', reason: '' };
  const { simTime = 0, cooldowns = null, speciesSkill = null } = opts;
  const cap = UTILITY_WEIGHTS.memoryRecallCap;

  // Scan important memories first (higher resonance), then recent episodes
  const pool = [
    ...(memStore.important || []).map((m) => ({ mem: m, tier: 1.0 })),
    ...(memStore.recent || []).slice(-10).map((m) => ({ mem: m, tier: 0.58 })),
  ];
  if (!pool.length) return { bonus: 0, memory: null, recallKey: '', reason: '' };

  let bestScore = 0;
  let bestMem = null;
  let bestKey = '';
  let bestReason = '';

  for (const { mem, tier } of pool) {
    const rKey = memoryRecallKey(mem);
    if (cooldowns && (cooldowns[rKey] || 0) > simTime) continue;

    let match = 0;
    let reason = '';

    // 1. Companion-linked episodic memory (e.g., first_friend, social_milestone, shared phenomenon, co-rest, shared region_skill)
    if (cand.partnerUid && mem.otherUid === cand.partnerUid) {
      if (mem.kind === 'first_friend' || mem.kind === 'social_milestone') {
        match = (cand.type === 'social_greet' || cand.type === 'social_play' || cand.type === 'co_rest') ? 0.92 : 0.65;
        reason = 'companion_milestone';
      } else if (mem.kind === 'social_rest' && cand.type === 'co_rest') {
        match = 0.88;
        reason = 'shared_rest_memory';
      } else if (mem.kind === 'social_play' && cand.type === 'social_play') {
        match = 0.72;
        reason = 'shared_play_memory';
      } else if ((mem.kind === 'phenomenon' || mem.kind === 'rare_phenomenon') && (cand.type === 'social_greet' || cand.type === 'co_rest')) {
        match = 0.84;
        reason = 'shared_phenomenon_bond';
      } else if (mem.kind === 'region_skill' && (cand.type === 'social_greet' || cand.type === 'co_rest' || cand.type === 'social_play')) {
        match = 0.86;
        reason = 'shared_expedition_memory';
      } else {
        match = 0.55;
        reason = 'companion_episode';
      }
    }

    // 2. Object-linked episodic memory (e.g., remembered cozy/exciting experience at musicbox/workbench/window_light)
    if (!match && cand.objectId && mem.objectId === cand.objectId) {
      match = mem.importance >= 4 ? 0.90 : 0.74;
      reason = 'object_episode';
    }

    // 3. Phenomenon-linked episodic memory (watches matching or resonant phenomena with heightened awe)
    if (!match && cand.phenomenonDefId) {
      if (mem.phenomenonId === cand.phenomenonDefId) {
        match = 0.95;
        reason = 'phenomenon_recollection';
      } else if (mem.kind === 'rare_phenomenon' || mem.kind === 'region_skill' || mem.kind === 'area_restored') {
        match = 0.72;
        reason = 'dream_resonance_memory';
      }
    }

    // 4. Titi / Awakening / Training / Restoration memory drawing the pet toward Titi or belljar/workbench
    if (!match && cand.objectId === 'titi_spot') {
      if (mem.kind === 'area_restored' || mem.kind === 'contest_win' || mem.kind === 'evolve') {
        match = 0.85;
        reason = 'milestone_share_titi';
      } else if (mem.kind === 'training' || mem.kind === 'titi_interact') {
        match = 0.68;
        reason = 'warm_titi_memory';
      }
    }

    // 5. Regional skill / exploration memory inspiring investigative workbench, window, or native skill reflection
    if (!match && (mem.kind === 'region_skill' || mem.kind === 'first_area' || mem.kind === 'area_restored' || mem.kind === 'toy_found')) {
      if (cand.objectId === 'workbench' || cand.objectId === 'magic_apparatus') {
        match = 0.82;
        reason = 'expedition_reflection_desk';
      } else if (speciesSkill && mem.skill === speciesSkill && cand.type?.startsWith('skill_')) {
        match = 0.85;
        reason = 'skill_pride_recall';
      }
    }

    if (match > 0) {
      const impFactor = 0.68 + (mem.importance / 5) * 0.32;
      const val = Math.min(cap, cap * match * tier * impFactor);
      if (val > bestScore) {
        bestScore = val;
        bestMem = mem;
        bestKey = rKey;
        bestReason = reason;
      }
    }
  }

  return {
    bonus: Math.round(bestScore * 1000) / 1000,
    memory: bestMem,
    recallKey: bestKey,
    reason: bestReason,
  };
}

/**
 * Summarize favorite object, favorite action, and top companion from experience.
 */
export function deriveFavorites(expStore, objectNameMap = {}, actionNameMap = {}) {
  const pickTop = (obj) => {
    let bestKey = null, bestVal = 0;
    for (const [k, v] of Object.entries(obj || {})) {
      if (v > bestVal) { bestVal = v; bestKey = k; }
    }
    return bestKey ? { key: bestKey, count: bestVal } : null;
  };
  const topObj = pickTop(expStore?.objects);
  const topAct = pickTop(expStore?.actions);
  return {
    favoriteSpotId: topObj?.key || null,
    favoriteSpotName: topObj ? (objectNameMap[topObj.key] || topObj.key) : pick('まだ探し中', 'Still discovering', 'Aún explorando', 'Ainda explorando', '仍在探索中', '아직 찾는 중'),
    favoriteActionId: topAct?.key || null,
    favoriteActionName: topAct ? (actionNameMap[topAct.key] || topAct.key) : pick('気ままに過ごす', 'Wandering freely', 'Paseando a su ritmo', 'Caminhando no próprio ritmo', '悠閒漫步', '자유롭게 지내기'),
    titiBondingCount: expStore?.titiCount || 0,
  };
}

const OBJECT_LABEL_FALLBACK = {
  belljar: 'ガラスドーム',
  workbench: '研究机',
  cushion: 'ベルベットクッション',
  toyshelf: '玩具棚',
  musicbox: 'オルゴール小箱',
  window_light: 'ステンドグラスの光だまり',
  magic_apparatus: '魔法蒸留装置',
  crystal_dish: '宝石皿',
  lantern: 'ランタンの灯り',
  titi_spot: 'ティティのそば',
};

const PHENOMENON_LABEL_FALLBACK = {
  lab_starlight: '工房の星粒めぐり',
  lab_harmony: 'オルゴールの共鳴音',
  lab_crystal_glow: '宝石のやさしい光輪',
  lab_dream_mist: 'ゆめいろの微光',
  starfall: '星降りのきらめき',
  pollen_glimmer: '砂糖花の花粉きらめき',
  cloud_rainbow: 'マシュマロの虹',
  crystal_resonance: '結晶柱の共鳴光',
  singing_bubbles: '歌うソーダの泡',
  moonlight_bloom: '月光花の開花光',
  dream_carousel: '遊園地の星屑めぐり',
  dream_halo: '夢の光輪',
};

/**
 * Render a concise, warm recollection sentence from structured memory data.
 */
export function formatMemoryText(mem, petsByUid = null) {
  if (!mem) return '';
  const lang = getLang();
  if (lang !== 'ja') {
    const friendPet = mem.otherUid ? petsByUid?.get(mem.otherUid) : null;
    const defaultFriend = lang === 'ko-KR' ? '동료' : lang === 'zh-TW' ? '夥伴' : lang === 'es' ? 'un compañero' : lang === 'pt-BR' ? 'um companheiro' : 'a companion';
    const friendName = friendPet ? displayPetName(friendPet, lang) : (mem.otherName ? displayPetName(mem.otherName, lang) : defaultFriend);
    const areaName = Number.isInteger(mem.areaId) && areas[mem.areaId] ? locAreaName(mem.areaId, lang) : (lang === 'ko-KR' ? '유메리아' : lang === 'zh-TW' ? '夢莉亞' : 'Yumelia');
    const defaultObj = lang === 'ko-KR' ? '공방' : lang === 'zh-TW' ? '工房' : lang === 'es' ? 'el taller' : lang === 'pt-BR' ? 'a oficina' : 'the workshop';
    const objName = mem.objectId ? locObjectName(mem.objectId, lang) : defaultObj;
    const defaultLight = lang === 'ko-KR' ? '신비로운 빛' : lang === 'zh-TW' ? '不可思議的光芒' : lang === 'es' ? 'una luz maravillosa' : lang === 'pt-BR' ? 'uma luz encantadora' : 'a wondrous light';
    const fusionLight = lang === 'ko-KR' ? '꿈 융합의 탄생빛' : lang === 'zh-TW' ? '夢融合的誕生之光' : lang === 'es' ? 'la luz de nacimiento de la Fusión Onírica' : lang === 'pt-BR' ? 'a luz de nascimento da Fusão Onírica' : 'the Dream Fusion birthlight';
    const phenName = mem.phenomenonId
      ? (locPhenomenon({ id: mem.phenomenonId, name: PHENOMENON_LABEL_FALLBACK[mem.phenomenonId] || mem.extra || defaultLight }, lang).name)
      : (mem.extra === '夢融合の誕生光' ? fusionLight : (mem.extra || defaultLight));
    const dayTag = lang === 'ko-KR' ? `${mem.day}일째` : lang === 'zh-TW' ? `第 ${mem.day} 天` : lang === 'es' ? `Día ${mem.day}` : lang === 'pt-BR' ? `Dia ${mem.day}` : `Day ${mem.day}`;

    if (lang === 'ko-KR') {
      switch (mem.kind) {
        case 'awaken': return `${dayTag}: 마법 연구대에서 생생한 꿈을 품고 깨어났다.`;
        case 'fusion_birth': {
          const donors = mem.extra ? mem.extra.split('と').map((n) => displayPetName(n, 'ko-KR')).join(', ') : '두 꿈';
          return `${dayTag}: ${donors}의 울림이 어우러져 태어났다.`;
        }
        case 'evolve': return `${dayTag}: 「${species[mem.extra] ? locSpeciesName(mem.extra, 'ko-KR') : '새로운 모습'}」으로 진화했다.`;
        case 'first_area': return `${dayTag}: 처음으로 ${areaName}에 발을 디뎠다.`;
        case 'area_visit': return `${dayTag}: 동료들과 함께 ${areaName}을(를) 탐색했다.`;
        case 'area_restored': return `${dayTag}: ${areaName}의 환경이 수복되는 순간을 지켜보았다.`;
        case 'region_skill': return `${dayTag}: ${areaName}에서 ${mem.skill ? `「${locSkill(mem.skill, 'ko-KR')}」의 힘으로 공명했다` : '지역의 꿈과 다정하게 공명했다'}.`;
        case 'toy_found': return `${dayTag}: ${areaName}에서 ${toys[mem.extra] ? locToyName(mem.extra, 'ko-KR') : '잠든 완구'}을(를) 발견했다.`;
        case 'material_found': return `${dayTag}: ${areaName}에서 ${materials[mem.extra] ? locMaterialName(mem.extra, 'ko-KR') : '소재'}을(를) 채집했다.`;
        case 'first_friend': return `${dayTag}: ${friendName}와(과) 처음으로 다정한 인사를 나누었다.`;
        case 'social_milestone': return `${dayTag}: ${friendName}와(과) 정이 깊어져 「${locSocialLabel(mem.extra, 'ko-KR') || '마음이 통하는 사이'}」가 되었다.`;
        case 'social_play': return `${dayTag}: ${friendName}와(과) 즐겁게 어울려 놀았다.`;
        case 'social_rest': return `${dayTag}: ${friendName}와(과) ${objName} 곁에 기대어 평온히 쉬었다.`;
        case 'social_greet': return `${dayTag}: ${friendName}와(과) 다정하게 이야기를 나누었다.`;
        case 'titi_interact': return `${dayTag}: 티티의 부름에 기쁘게 화답했다.`;
        case 'training': return `${dayTag}: 티티와 함께 ${locCareActionLabel(mem.extra || 'お手入れ', 'ko-KR')} 시간을 보냈다.`;
        case 'phenomenon':
        case 'rare_phenomenon':
          return mem.otherUid
            ? `${dayTag}: ${friendName}와(과) 나란히 「${phenName}」을(를) 바라보았다.`
            : `${dayTag}: 「${phenName}」의 반짝임에 넋을 잃고 바라보았다.`;
        case 'object_interact': return `${dayTag}: ${objName}에서 여유로운 한때를 보냈다.`;
        case 'contest': {
          const idx = Number(mem.extra);
          const c = contests[idx] ? locContest(contests[idx], idx, 'ko-KR') : null;
          return `${dayTag}: 「${c ? c.name : '콘테스트'}」 무대에 올랐다.`;
        }
        case 'contest_win': {
          const idx = Number(mem.extra);
          const c = contests[idx] ? locContest(contests[idx], idx, 'ko-KR') : null;
          return `${dayTag}: 「${c ? c.name : '콘테스트'}」에서 입상해 큰 박수를 받았다.`;
        }
        case 'wildlife_meet': return `${dayTag}: ${areaName}에서 야생 ${species[mem.extra] ? locSpeciesName(mem.extra, 'ko-KR') : '토이멜'}와(과) 다정하게 인사를 나누었다.`;
        default: return `${dayTag}: 공방에서 평온한 한때를 보냈다.`;
      }
    }

    if (lang === 'zh-TW') {
      switch (mem.kind) {
        case 'awaken': return `${dayTag}：在魔法研究台上承載著鮮活的夢境甦醒了。`;
        case 'fusion_birth': {
          const donors = mem.extra ? mem.extra.split('と').map((n) => displayPetName(n, 'zh-TW')).join('與') : '兩道夢境';
          return `${dayTag}：由${donors}彼此共鳴的夢境中誕生了。`;
        }
        case 'evolve': return `${dayTag}：進化為「${species[mem.extra] ? locSpeciesName(mem.extra, 'zh-TW') : '嶄新的姿態'}」。`;
        case 'first_area': return `${dayTag}：初次造訪了${areaName}。`;
        case 'area_visit': return `${dayTag}：與夥伴一同探索了${areaName}。`;
        case 'area_restored': return `${dayTag}：見證了${areaName}的環境修復。`;
        case 'region_skill': return `${dayTag}：在${areaName}中${mem.skill ? `以「${locSkill(mem.skill, 'zh-TW')}」引起共鳴` : '與當地的夢境溫柔共鳴'}。`;
        case 'toy_found': return `${dayTag}：在${areaName}發現了${toys[mem.extra] ? locToyName(mem.extra, 'zh-TW') : '沉睡的玩具'}。`;
        case 'material_found': return `${dayTag}：在${areaName}採集了${materials[mem.extra] ? locMaterialName(mem.extra, 'zh-TW') : '素材'}。`;
        case 'first_friend': return `${dayTag}：與${friendName}交換了第一次溫柔的招呼。`;
        case 'social_milestone': return `${dayTag}：與${friendName}深化情誼，成為了「${locSocialLabel(mem.extra, 'zh-TW') || '心靈契合的夥伴'}」。`;
        case 'social_play': return `${dayTag}：與${friendName}開心地一起玩耍。`;
        case 'social_rest': return `${dayTag}：與${friendName}依偎在${objName}旁靜靜休息。`;
        case 'social_greet': return `${dayTag}：與${friendName}親切地聊著天。`;
        case 'titi_interact': return `${dayTag}：聽到蒂蒂的呼喚，開心地發出回應。`;
        case 'training': return `${dayTag}：與蒂蒂一起進行了${locCareActionLabel(mem.extra || 'お手入れ', 'zh-TW')}。`;
        case 'phenomenon':
        case 'rare_phenomenon':
          return mem.otherUid
            ? `${dayTag}：與${friendName}並肩仰望了「${phenName}」。`
            : `${dayTag}：入迷地凝望著「${phenName}」的微光。`;
        case 'object_interact': return `${dayTag}：在${objName}度過了悠閒自在的片刻。`;
        case 'contest': {
          const idx = Number(mem.extra);
          const c = contests[idx] ? locContest(contests[idx], idx, 'zh-TW') : null;
          return `${dayTag}：登上了「${c ? c.name : '大賽'}」的舞台。`;
        }
        case 'contest_win': {
          const idx = Number(mem.extra);
          const c = contests[idx] ? locContest(contests[idx], idx, 'zh-TW') : null;
          return `${dayTag}：在「${c ? c.name : '大賽'}」中獲獎並贏得滿場掌聲。`;
        }
        case 'wildlife_meet': return `${dayTag}：在${areaName}與野生的${species[mem.extra] ? locSpeciesName(mem.extra, 'zh-TW') : '托伊梅爾'}溫柔致意。`;
        default: return `${dayTag}：在工房裡度過了安寧平靜的時光。`;
      }
    }

    if (lang === 'es') {
      switch (mem.kind) {
        case 'awaken': return `${dayTag}: Despertó en la mesa mágica con un sueño vivo.`;
        case 'fusion_birth': {
          const donors = mem.extra ? mem.extra.split('と').map((n) => displayPetName(n, 'es')).join(' y ') : 'dos sueños';
          return `${dayTag}: Nació de la resonancia compartida entre ${donors}.`;
        }
        case 'evolve': return `${dayTag}: Evolucionó en ${species[mem.extra] ? locSpeciesName(mem.extra, 'es') : 'una nueva forma'}.`;
        case 'first_area': return `${dayTag}: Visitó ${areaName} por primera vez.`;
        case 'area_visit': return `${dayTag}: Exploró ${areaName} en compañía.`;
        case 'area_restored': return `${dayTag}: Presenció la restauración de ${areaName}.`;
        case 'region_skill': return `${dayTag}: ${mem.skill ? `${locSkill(mem.skill, 'es')} resonó en ${areaName}` : `Compartió una resonancia viva en ${areaName}`}.`;
        case 'toy_found': return `${dayTag}: Halló ${toys[mem.extra] ? locToyName(mem.extra, 'es') : 'un juguete dormido'} en ${areaName}.`;
        case 'material_found': return `${dayTag}: Reunió ${materials[mem.extra] ? locMaterialName(mem.extra, 'es') : 'materiales'} en ${areaName}.`;
        case 'first_friend': return `${dayTag}: Intercambió su primer saludo cálido con ${friendName}.`;
        case 'social_milestone': return `${dayTag}: Estrechó lazos con ${friendName} hasta ser «${locSocialLabel(mem.extra, 'es') || 'Almas afines'}».`;
        case 'social_play': return `${dayTag}: Jugó alegremente junto a ${friendName}.`;
        case 'social_rest': return `${dayTag}: Descansó a gusto con ${friendName} cerca de ${objName}.`;
        case 'social_greet': return `${dayTag}: Charlaba con cariño junto a ${friendName}.`;
        case 'titi_interact': return `${dayTag}: Respondió a la llamada de Titi con un trino feliz.`;
        case 'training': return `${dayTag}: Pasó un buen rato con Titi en ${locCareActionLabel(mem.extra || 'お手入れ', 'es')}.`;
        case 'phenomenon':
        case 'rare_phenomenon':
          return mem.otherUid
            ? `${dayTag}: Contempló ${phenName} al lado de ${friendName}.`
            : `${dayTag}: Contempló maravillado ${phenName}.`;
        case 'object_interact': return `${dayTag}: Disfrutó un momento sereno en ${objName}.`;
        case 'contest': {
          const idx = Number(mem.extra);
          const c = contests[idx] ? locContest(contests[idx], idx, 'es') : null;
          return `${dayTag}: Subió al escenario en ${c ? c.name : 'el concurso'}.`;
        }
        case 'contest_win': {
          const idx = Number(mem.extra);
          const c = contests[idx] ? locContest(contests[idx], idx, 'es') : null;
          return `${dayTag}: Recibió aplausos y honores en ${c ? c.name : 'el concurso'}.`;
        }
        case 'wildlife_meet': return `${dayTag}: Compartió un saludo sereno con un ${species[mem.extra] ? locSpeciesName(mem.extra, 'es') : 'Toymel'} silvestre en ${areaName}.`;
        default: return `${dayTag}: Pasó un instante apacible en el taller.`;
      }
    }

    if (lang === 'pt-BR') {
      switch (mem.kind) {
        case 'awaken': return `${dayTag}: Despertou na bancada arcana com um sonho vivo.`;
        case 'fusion_birth': {
          const donors = mem.extra ? mem.extra.split('と').map((n) => displayPetName(n, 'pt-BR')).join(' e ') : 'dois sonhos';
          return `${dayTag}: Nasceu da ressonância compartilhada entre ${donors}.`;
        }
        case 'evolve': return `${dayTag}: Evoluiu para ${species[mem.extra] ? locSpeciesName(mem.extra, 'pt-BR') : 'uma nova forma'}.`;
        case 'first_area': return `${dayTag}: Visitou ${areaName} pela primeira vez.`;
        case 'area_visit': return `${dayTag}: Explorou ${areaName} em boa companhia.`;
        case 'area_restored': return `${dayTag}: Testemunhou a restauração de ${areaName}.`;
        case 'region_skill': return `${dayTag}: ${mem.skill ? `${locSkill(mem.skill, 'pt-BR')} ressoou por ${areaName}` : `Partilhou uma ressonância viva em ${areaName}`}.`;
        case 'toy_found': return `${dayTag}: Encontrou ${toys[mem.extra] ? locToyName(mem.extra, 'pt-BR') : 'um brinquedo adormecido'} em ${areaName}.`;
        case 'material_found': return `${dayTag}: Coletou ${materials[mem.extra] ? locMaterialName(mem.extra, 'pt-BR') : 'materiais'} em ${areaName}.`;
        case 'first_friend': return `${dayTag}: Trocou seu primeiro cumprimento gentil com ${friendName}.`;
        case 'social_milestone': return `${dayTag}: Aproximou-se de ${friendName} a ponto de serem “${locSocialLabel(mem.extra, 'pt-BR') || 'Almas afinadas'}”.`;
        case 'social_play': return `${dayTag}: Brincou alegremente ao lado de ${friendName}.`;
        case 'social_rest': return `${dayTag}: Descansou aconchegado com ${friendName} perto de ${objName}.`;
        case 'social_greet': return `${dayTag}: Conversou com carinho com ${friendName}.`;
        case 'titi_interact': return `${dayTag}: Respondeu ao chamado de Titi com um som feliz.`;
        case 'training': return `${dayTag}: Passou um tempo com Titi em ${locCareActionLabel(mem.extra || 'お手入れ', 'pt-BR')}.`;
        case 'phenomenon':
        case 'rare_phenomenon':
          return mem.otherUid
            ? `${dayTag}: Admiraram ${phenName} lado a lado com ${friendName}.`
            : `${dayTag}: Encantou-se admirando ${phenName}.`;
        case 'object_interact': return `${dayTag}: Aproveitou um instante sereno em ${objName}.`;
        case 'contest': {
          const idx = Number(mem.extra);
          const c = contests[idx] ? locContest(contests[idx], idx, 'pt-BR') : null;
          return `${dayTag}: Subiu ao palco em ${c ? c.name : 'no concurso'}.`;
        }
        case 'contest_win': {
          const idx = Number(mem.extra);
          const c = contests[idx] ? locContest(contests[idx], idx, 'pt-BR') : null;
          return `${dayTag}: Recebeu aplausos e destaque em ${c ? c.name : 'no concurso'}.`;
        }
        case 'wildlife_meet': return `${dayTag}: Trocou um cumprimento gentil com um ${species[mem.extra] ? locSpeciesName(mem.extra, 'pt-BR') : 'Toymel'} silvestre em ${areaName}.`;
        default: return `${dayTag}: Passou um instante tranquilo na oficina.`;
      }
    }

    switch (mem.kind) {
      case 'awaken':
        return `${dayTag}: Awakened on the enchantment workbench, filled with a living dream.`;
      case 'fusion_birth': {
        const donors = mem.extra ? mem.extra.split('と').map((n) => displayPetName(n, 'en')).join(' & ') : 'two dreams';
        return `${dayTag}: Born from the shared resonance of ${donors}.`;
      }
      case 'evolve':
        return `${dayTag}: Evolved into ${species[mem.extra] ? locSpeciesName(mem.extra, 'en') : 'a new form'}.`;
      case 'first_area':
        return `${dayTag}: Set foot in ${areaName} for the very first time.`;
      case 'area_visit':
        return `${dayTag}: Explored ${areaName} together.`;
      case 'area_restored':
        return `${dayTag}: Witnessed the restoration of ${areaName}.`;
      case 'region_skill':
        return `${dayTag}: ${mem.skill ? `${locSkill(mem.skill, 'en')} resonated across ${areaName}` : `Shared a moment of living resonance in ${areaName}`}.`;
      case 'toy_found':
        return `${dayTag}: Found ${toys[mem.extra] ? locToyName(mem.extra, 'en') : 'a slumbering toy'} in ${areaName}.`;
      case 'material_found':
        return `${dayTag}: Gathered ${materials[mem.extra] ? locMaterialName(mem.extra, 'en') : 'materials'} in ${areaName}.`;
      case 'first_friend':
        return `${dayTag}: Exchanged a first gentle greeting with ${friendName}.`;
      case 'social_milestone':
        return `${dayTag}: Grew close enough with ${friendName} to be called “${locSocialLabel(mem.extra, 'en') || 'Kindred Spirits'}”.`;
      case 'social_play':
        return `${dayTag}: Played happily alongside ${friendName}.`;
      case 'social_rest':
        return `${dayTag}: Rested cozily with ${friendName} near ${objName}.`;
      case 'social_greet':
        return `${dayTag}: Chatted warmly with ${friendName}.`;
      case 'titi_interact':
        return `${dayTag}: Answered Titi’s call with a joyful little chirp.`;
      case 'training':
        return `${dayTag}: Spent time with Titi doing ${locCareActionLabel(mem.extra || 'お手入れ', 'en')}.`;
      case 'phenomenon':
      case 'rare_phenomenon':
        return mem.otherUid
          ? `${dayTag}: Watched ${phenName} side by side with ${friendName}.`
          : `${dayTag}: Gazed in wonder at ${phenName}.`;
      case 'object_interact':
        return `${dayTag}: Enjoyed a quiet, unhurried moment at ${objName}.`;
      case 'contest': {
        const idx = Number(mem.extra);
        const c = contests[idx] ? locContest(contests[idx], idx, 'en') : null;
        return `${dayTag}: Took the stage at ${c ? c.name : 'the contest'}.`;
      }
      case 'contest_win': {
        const idx = Number(mem.extra);
        const c = contests[idx] ? locContest(contests[idx], idx, 'en') : null;
        return `${dayTag}: Earned applause and top honors at ${c ? c.name : 'the contest'}.`;
      }
      case 'wildlife_meet':
        return `${dayTag}: Shared a gentle greeting with a wild ${species[mem.extra] ? locSpeciesName(mem.extra, 'en') : 'Toymel'} in ${areaName}.`;
      default:
        return `${dayTag}: Spent a peaceful moment in the workshop.`;
    }
  }

  const friendName = (mem.otherUid && petsByUid?.get(mem.otherUid)?.name) || mem.otherName || '仲間';
  const areaName = Number.isInteger(mem.areaId) && areas[mem.areaId] ? areas[mem.areaId].name : '夢の世界';
  const objName = OBJECT_LABEL_FALLBACK[mem.objectId] || mem.objectId || '研究所';
  const phenName = PHENOMENON_LABEL_FALLBACK[mem.phenomenonId] || mem.extra || '不思議な光';
  const dayTag = `${mem.day}日目`;

  switch (mem.kind) {
    case 'awaken':
      return `${dayTag}：魔法研究台で夢を宿して目覚めた`;
    case 'fusion_birth':
      return `${dayTag}：${mem.extra || 'ふたつの夢'}の響きから誕生した`;
    case 'evolve': {
      const sp = species[mem.extra];
      return `${dayTag}：${sp ? sp.name : '新しい姿'}へと進化した`;
    }
    case 'first_area':
      return `${dayTag}：初めて${areaName}を訪れた`;
    case 'area_visit':
      return `${dayTag}：${areaName}を探索した`;
    case 'area_restored':
      return `${dayTag}：${areaName}の環境修復を見届けた`;
    case 'region_skill':
      return `${dayTag}：${areaName}で${mem.skill ? mem.skill + 'の力が響き、' : ''}${mem.extra || '地域の夢が応えてくれた'}`;
    case 'toy_found': {
      const t = toys[mem.extra];
      return `${dayTag}：${areaName}で${t ? t.name : '眠った玩具'}を見つけた`;
    }
    case 'material_found': {
      const mat = materials[mem.extra];
      return `${dayTag}：${areaName}で${mat ? mat.name : '素材'}を集めた`;
    }
    case 'first_friend':
      return `${dayTag}：${friendName}と初めて挨拶を交わした`;
    case 'social_milestone':
      return `${dayTag}：${friendName}と「${mem.extra || '特別な絆'}」と呼べる関係になった`;
    case 'social_play':
      return `${dayTag}：${friendName}と一緒に楽しく遊んだ`;
    case 'social_rest':
      return `${dayTag}：${friendName}と${objName}のそばで寄り添って休んだ`;
    case 'social_greet':
      return `${dayTag}：${friendName}と仲良くおしゃべりした`;
    case 'titi_interact':
      return `${dayTag}：ティティに呼びかけられて嬉しそうに応えた`;
    case 'training':
      return `${dayTag}：ティティと一緒に${mem.extra || 'お手入れ'}をして過ごした`;
    case 'phenomenon':
    case 'rare_phenomenon':
      return mem.otherUid
        ? `${dayTag}：${friendName}と${phenName}を眺めた`
        : `${dayTag}：${phenName}のきらめきに見とれた`;
    case 'object_interact':
      return `${dayTag}：${objName}で思い思いの時間を過ごした`;
    case 'contest': {
      const c = contests[Number(mem.extra)];
      return `${dayTag}：${c ? c.name : 'コンテスト'}の舞台に参加した`;
    }
    case 'contest_win': {
      const c = contests[Number(mem.extra)];
      return `${dayTag}：${c ? c.name : 'コンテスト'}で入賞して拍手を浴びた`;
    }
    case 'wildlife_meet': {
      const w = species[mem.extra];
      return `${dayTag}：${areaName}で野生の${w ? w.name : 'トイメル'}と心を通わせた`;
    }
    default:
      return `${dayTag}：研究所で穏やかなひとときを過ごした`;
  }
}

/**
 * Short recollection cue shown when an agent recalls a memory during behavior/greeting (YTL-005).
 */
export function formatMemoryCue(mem, petsByUid = null) {
  if (!mem) return '';
  const lang = getLang();
  if (lang !== 'ja') {
    const friendPet = mem.otherUid ? petsByUid?.get(mem.otherUid) : null;
    const defaultFriend = lang === 'ko-KR' ? '동료' : lang === 'zh-TW' ? '夥伴' : lang === 'es' ? 'un compañero' : lang === 'pt-BR' ? 'um companheiro' : 'a companion';
    const friendName = friendPet ? displayPetName(friendPet, lang) : (mem.otherName ? displayPetName(mem.otherName, lang) : defaultFriend);
    const areaName = Number.isInteger(mem.areaId) && areas[mem.areaId] ? locAreaName(mem.areaId, lang) : (lang === 'ko-KR' ? '유메리아' : lang === 'zh-TW' ? '夢莉亞' : 'Yumelia');
    const objName = mem.objectId ? locObjectName(mem.objectId, lang) : '';
    const phenName = mem.phenomenonId
      ? locPhenomenon({ id: mem.phenomenonId, name: PHENOMENON_LABEL_FALLBACK[mem.phenomenonId] || '' }, lang).name
      : '';

    if (lang === 'ko-KR') {
      if (mem.kind === 'region_skill' || mem.kind === 'area_restored') return `${areaName}의 추억을 문득 떠올리는 듯하다`;
      if (mem.kind === 'first_friend' || mem.kind === 'social_milestone') return `${friendName}와(과) 나눈 소중한 추억을 떠올리고 있다`;
      if (phenName) return `「${phenName}」의 반짝임을 기억하는 듯하다`;
      if (objName) return `${objName}에서 보낸 따뜻한 기억에 이끌리고 있다`;
      return '따뜻한 기억을 가만히 되새기고 있다';
    }
    if (lang === 'zh-TW') {
      if (mem.kind === 'region_skill' || mem.kind === 'area_restored') return `似乎正懷念著在${areaName}的回憶`;
      if (mem.kind === 'first_friend' || mem.kind === 'social_milestone') return `心裡浮現了與${friendName}的珍貴回憶`;
      if (phenName) return `似乎仍記得「${phenName}」的微光`;
      if (objName) return `被在${objName}度過的溫暖記憶吸引著`;
      return '正悄悄回想著一段溫暖的記憶';
    }
    if (lang === 'es') {
      if (mem.kind === 'region_skill' || mem.kind === 'area_restored') return `Recordando con cariño ${areaName}`;
      if (mem.kind === 'first_friend' || mem.kind === 'social_milestone') return `Pensando con afecto en ${friendName}`;
      if (phenName) return `Evocando el brillo de ${phenName}`;
      if (objName) return `Atraído por un grato recuerdo junto a ${objName}`;
      return 'Evocando con calma un cálido recuerdo';
    }
    if (lang === 'pt-BR') {
      if (mem.kind === 'region_skill' || mem.kind === 'area_restored') return `Lembrando com carinho de ${areaName}`;
      if (mem.kind === 'first_friend' || mem.kind === 'social_milestone') return `Pensando com afeto em ${friendName}`;
      if (phenName) return `Recordando o brilho de ${phenName}`;
      if (objName) return `Atraído por uma doce lembrança perto de ${objName}`;
      return 'Recordando baixinho uma memória acolhedora';
    }

    if (mem.kind === 'region_skill' || mem.kind === 'area_restored') {
      return `Fondly remembering ${areaName}`;
    }
    if (mem.kind === 'first_friend' || mem.kind === 'social_milestone') {
      return `Thinking warmly of ${friendName}`;
    }
    if (phenName) {
      return `Recalling the shimmer of ${phenName}`;
    }
    if (objName) {
      return `Drawn to a fond memory near ${objName}`;
    }
    return 'Softly recalling a warm memory';
  }

  const friendName = (mem.otherUid && petsByUid?.get(mem.otherUid)?.name) || mem.otherName || '仲間';
  const areaName = Number.isInteger(mem.areaId) && areas[mem.areaId] ? areas[mem.areaId].name : '夢の世界';
  const objName = OBJECT_LABEL_FALLBACK[mem.objectId] || '';
  const phenName = PHENOMENON_LABEL_FALLBACK[mem.phenomenonId] || '';

  if (mem.kind === 'region_skill' || mem.kind === 'area_restored') {
    return `${areaName}での思い出をふと思い出しているみたい`;
  }
  if (mem.kind === 'first_friend' || mem.kind === 'social_milestone') {
    return `${friendName}との大切な思い出を浮かべている`;
  }
  if (phenName) {
    return `${phenName}のきらめきを覚えているみたい`;
  }
  if (objName) {
    return `${objName}で過ごした記憶にひかれている`;
  }
  return 'あたたかな記憶をそっと思い出している';
}
