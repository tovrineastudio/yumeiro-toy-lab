/* ==========================================================================
   YUMEIRO TOY LAB — CORE LOCALIZATION ENGINE (Ver.4.1 — ja / en / es / pt-BR / zh-TW / ko-KR)
   - Zero external APIs / 100% offline-capable.
   - Persists language choice ('ja' | 'en' | 'es' | 'pt-BR' | 'zh-TW' | 'ko-KR') in localStorage
     without altering save keys (`yumeiro-toy-lab-v1`) or untouched Ver.2.1 core files.
   - Preserves user-chosen custom Toymel names untouched across all 6 languages.
   - Provides domain overlays for species, toys, materials, regions, nodes,
     research records, missions, contests, titles, simulation labels, and
     untouched `game.mjs` messages.
   ========================================================================== */

import {areas, materials, species, toys, craft, missions, contests, awakening, evolution, fusion, starters} from '../data.mjs';
import {trainingMaterials} from '../research.mjs';
import {OFFICIAL_GLOSSARY} from './glossary.mjs';
import {
  SPECIES_DATA_EN,
  SPECIES_LORE_EN,
  TOY_DATA_EN,
  MATERIAL_DATA_EN,
  AREA_DATA_EN,
  MISSIONS_EN,
  CHAPTERS_EN,
  CELESTIA_ARCHIVES_EN,
  STORY_ASSET_ALT_EN,
  RESEARCH_FIELDS_EN,
  TIER_LABELS_EN,
  ADVANCED_RESEARCH_TASKS_EN,
  PHENOMENA_EN,
  ACHIEVEMENTS_EN
} from './data-en.mjs';
import {
  SPECIES_DATA_ES,
  SPECIES_LORE_ES,
  TOY_DATA_ES,
  MATERIAL_DATA_ES,
  AREA_DATA_ES,
  MISSIONS_ES,
  CHAPTERS_ES,
  CELESTIA_ARCHIVES_ES,
  STORY_ASSET_ALT_ES,
  RESEARCH_FIELDS_ES,
  TIER_LABELS_ES,
  ADVANCED_RESEARCH_TASKS_ES,
  PHENOMENA_ES,
  ACHIEVEMENTS_ES
} from './data-es.mjs';
import {
  SPECIES_DATA_PT_BR,
  SPECIES_LORE_PT_BR,
  TOY_DATA_PT_BR,
  MATERIAL_DATA_PT_BR,
  AREA_DATA_PT_BR,
  MISSIONS_PT_BR,
  CHAPTERS_PT_BR,
  CELESTIA_ARCHIVES_PT_BR,
  STORY_ASSET_ALT_PT_BR,
  RESEARCH_FIELDS_PT_BR,
  TIER_LABELS_PT_BR,
  ADVANCED_RESEARCH_TASKS_PT_BR,
  PHENOMENA_PT_BR,
  ACHIEVEMENTS_PT_BR
} from './data-pt-br.mjs';
import {
  SPECIES_DATA_ZH_TW,
  SPECIES_LORE_ZH_TW,
  TOY_DATA_ZH_TW,
  MATERIAL_DATA_ZH_TW,
  AREA_DATA_ZH_TW,
  MISSIONS_ZH_TW,
  CHAPTERS_ZH_TW,
  CELESTIA_ARCHIVES_ZH_TW,
  STORY_ASSET_ALT_ZH_TW,
  RESEARCH_FIELDS_ZH_TW,
  TIER_LABELS_ZH_TW,
  ADVANCED_RESEARCH_TASKS_ZH_TW,
  PHENOMENA_ZH_TW,
  ACHIEVEMENTS_ZH_TW
} from './data-zh-tw.mjs';
import {
  SPECIES_DATA_KO_KR,
  SPECIES_LORE_KO_KR,
  TOY_DATA_KO_KR,
  MATERIAL_DATA_KO_KR,
  AREA_DATA_KO_KR,
  MISSIONS_KO_KR,
  CHAPTERS_KO_KR,
  CELESTIA_ARCHIVES_KO_KR,
  STORY_ASSET_ALT_KO_KR,
  RESEARCH_FIELDS_KO_KR,
  TIER_LABELS_KO_KR,
  ADVANCED_RESEARCH_TASKS_KO_KR,
  PHENOMENA_KO_KR,
  ACHIEVEMENTS_KO_KR
} from './data-ko-kr.mjs';
import {SIM_EN} from './sim-en.mjs';
import {SIM_ES} from './sim-es.mjs';
import {SIM_PT_BR} from './sim-pt-br.mjs';
import {SIM_ZH_TW} from './sim-zh-tw.mjs';
import {SIM_KO_KR} from './sim-ko-kr.mjs';
import {UI_STRINGS} from './ui-en.mjs';
import {UI_STRINGS_ES} from './ui-es.mjs';
import {UI_STRINGS_PT_BR} from './ui-pt-br.mjs';
import {UI_STRINGS_ZH_TW} from './ui-zh-tw.mjs';
import {UI_STRINGS_KO_KR} from './ui-ko-kr.mjs';

export const SUPPORTED_LANGS = Object.freeze(['ja', 'en', 'es', 'pt-BR', 'zh-TW', 'ko-KR']);
export const DEFAULT_LANG = 'ja';
export const LANG_STORAGE_KEY = 'yumeiro-toy-lab-lang-v1';

let currentLang = DEFAULT_LANG;
const listeners = new Set();

function readStoredLang() {
  try {
    if (typeof localStorage === 'undefined') return DEFAULT_LANG;
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    return SUPPORTED_LANGS.includes(saved) ? saved : DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
}

currentLang = readStoredLang();

export function getLang() {
  return currentLang;
}

export function isEn(lang = currentLang) {
  return lang === 'en';
}

export function isEs(lang = currentLang) {
  return lang === 'es';
}

export function isPtBr(lang = currentLang) {
  return lang === 'pt-BR';
}

export function isZhTw(lang = currentLang) {
  return lang === 'zh-TW';
}

export function isKoKr(lang = currentLang) {
  return lang === 'ko-KR';
}

export function isJa(lang = currentLang) {
  return lang === 'ja';
}

export function onLangChange(fn) {
  if (typeof fn !== 'function') return () => {};
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function syncDocumentLocale(lang = currentLang) {
  if (typeof document === 'undefined') return;
  const html = document.documentElement;
  if (html) {
    html.lang = lang === 'en' ? 'en' : lang === 'es' ? 'es' : lang === 'pt-BR' ? 'pt-BR' : lang === 'zh-TW' ? 'zh-TW' : lang === 'ko-KR' ? 'ko-KR' : 'ja';
    html.classList.toggle('lang-ja', lang === 'ja');
    html.classList.toggle('lang-en', lang === 'en');
    html.classList.toggle('lang-es', lang === 'es');
    html.classList.toggle('lang-pt-br', lang === 'pt-BR');
    html.classList.toggle('lang-zh-tw', lang === 'zh-TW');
    html.classList.toggle('lang-ko-kr', lang === 'ko-KR');
  }
  const titleText = t('app.htmlTitle', {}, lang);
  if (titleText && titleText !== 'app.htmlTitle') {
    document.title = titleText;
  }
  const descMeta = document.querySelector('meta[name="description"]');
  const descText = t('app.metaDesc', {}, lang);
  if (descMeta && descText && descText !== 'app.metaDesc') {
    descMeta.setAttribute('content', descText);
  }
  const rotate = document.querySelector('#rotate');
  if (rotate) {
    const eyebrow = rotate.querySelector('.rotate-eyebrow');
    const h1 = rotate.querySelector('h1');
    const p = rotate.querySelector('p');
    if (eyebrow) eyebrow.textContent = t('rotate.eyebrow', {}, lang);
    if (h1) h1.textContent = t('rotate.title', {}, lang);
    if (p) p.innerHTML = t('rotate.body', {}, lang);
  }
}

export function setLang(nextLang, {persist = true, notify = true} = {}) {
  const normalized = SUPPORTED_LANGS.includes(nextLang) ? nextLang : DEFAULT_LANG;
  const changed = normalized !== currentLang;
  currentLang = normalized;
  if (persist) {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(LANG_STORAGE_KEY, normalized);
      }
    } catch {}
  }
  syncDocumentLocale(normalized);
  if (changed && notify) {
    for (const fn of [...listeners]) {
      try { fn(normalized); } catch {}
    }
  }
  return currentLang;
}

export function fmt(template, vars = {}) {
  if (typeof template !== 'string') return '';
  return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (match, key) => {
    if (Object.hasOwn(vars, key) && vars[key] !== undefined && vars[key] !== null) {
      return String(vars[key]);
    }
    return match;
  });
}

export function plural(count, singular, pluralForm = `${singular}s`) {
  return Number(count) === 1 ? singular : pluralForm;
}

export function t(key, vars = {}, lang = currentLang) {
  let raw;
  if (lang === 'ko-KR') {
    raw = UI_STRINGS_KO_KR[key] ?? UI_STRINGS[key]?.en ?? UI_STRINGS[key]?.ja ?? key;
  } else if (lang === 'zh-TW') {
    raw = UI_STRINGS_ZH_TW[key] ?? UI_STRINGS[key]?.en ?? UI_STRINGS[key]?.ja ?? key;
  } else if (lang === 'pt-BR') {
    raw = UI_STRINGS_PT_BR[key] ?? UI_STRINGS[key]?.en ?? UI_STRINGS[key]?.ja ?? key;
  } else if (lang === 'es') {
    raw = UI_STRINGS_ES[key] ?? UI_STRINGS[key]?.en ?? UI_STRINGS[key]?.ja ?? key;
  } else if (lang === 'en') {
    const entry = UI_STRINGS[key];
    raw = entry ? (entry.en ?? entry.ja ?? key) : key;
  } else {
    const entry = UI_STRINGS[key];
    raw = entry ? (entry.ja ?? entry.en ?? key) : key;
  }
  return Object.keys(vars).length ? fmt(raw, vars) : raw;
}

/**
 * Pick Japanese, English, Spanish, Brazilian Portuguese, Traditional Chinese (zh-TW),
 * or Korean (ko-KR) inline text with safe fallback.
 * Supports:
 *   pick(ja, en)                                  // 2-arg
 *   pick(ja, en, lang)                            // 3-arg legacy when 3rd is a supported lang code
 *   pick(ja, en, es, lang?)                       // 3- or 4-arg when 4th is a supported lang code
 *   pick(ja, en, es, ptBr, lang?)                 // 4- or 5-arg when 5th is a supported lang code
 *   pick(ja, en, es, ptBr, zhTw, lang?)           // 5- or 6-arg when 6th is a supported lang code
 *   pick(ja, en, es, ptBr, zhTw, koKr, lang?)     // full 6- or 7-arg
 */
export function pick(jaText, enText, arg3, arg4, arg5, arg6, arg7) {
  let esText;
  let ptBrText;
  let zhTwText;
  let koKrText;
  let lang = currentLang;

  if (arg7 !== undefined) {
    esText = arg3;
    ptBrText = arg4;
    zhTwText = arg5;
    koKrText = arg6;
    lang = arg7;
  } else if (arg6 !== undefined) {
    if (SUPPORTED_LANGS.includes(arg6)) {
      esText = arg3;
      ptBrText = arg4;
      zhTwText = arg5;
      koKrText = undefined;
      lang = arg6;
    } else {
      esText = arg3;
      ptBrText = arg4;
      zhTwText = arg5;
      koKrText = arg6;
      lang = currentLang;
    }
  } else if (arg5 !== undefined) {
    if (SUPPORTED_LANGS.includes(arg5)) {
      esText = arg3;
      ptBrText = arg4;
      zhTwText = undefined;
      koKrText = undefined;
      lang = arg5;
    } else {
      esText = arg3;
      ptBrText = arg4;
      zhTwText = arg5;
      koKrText = undefined;
      lang = currentLang;
    }
  } else if (arg4 !== undefined) {
    if (SUPPORTED_LANGS.includes(arg4)) {
      esText = arg3;
      ptBrText = undefined;
      zhTwText = undefined;
      koKrText = undefined;
      lang = arg4;
    } else {
      esText = arg3;
      ptBrText = arg4;
      zhTwText = undefined;
      koKrText = undefined;
      lang = currentLang;
    }
  } else if (arg3 !== undefined) {
    if (SUPPORTED_LANGS.includes(arg3)) {
      esText = undefined;
      ptBrText = undefined;
      zhTwText = undefined;
      koKrText = undefined;
      lang = arg3;
    } else {
      esText = arg3;
      ptBrText = undefined;
      zhTwText = undefined;
      koKrText = undefined;
      lang = currentLang;
    }
  }

  if (lang === 'ko-KR') return koKrText ?? enText ?? jaText ?? '';
  if (lang === 'zh-TW') return zhTwText ?? enText ?? jaText ?? '';
  if (lang === 'pt-BR') return ptBrText ?? enText ?? jaText ?? '';
  if (lang === 'es') return esText ?? enText ?? jaText ?? '';
  if (lang === 'en') return enText ?? jaText ?? '';
  return jaText ?? enText ?? '';
}

/* ==========================================================================
   DOMAIN LOCALIZATION HELPERS (Zero mutation to Ver.2.1 core files)
   ========================================================================== */

function pickMap(lang, enMap, esMap, ptBrMap, zhTwMap, koKrMap) {
  if (lang === 'ko-KR') return koKrMap ?? enMap;
  if (lang === 'zh-TW') return zhTwMap;
  if (lang === 'pt-BR') return ptBrMap;
  if (lang === 'es') return esMap;
  return enMap;
}

export function locAttr(jaAttr, lang = currentLang) {
  if (lang === 'ja') return jaAttr ?? '';
  const m = pickMap(lang, OFFICIAL_GLOSSARY.attributes, OFFICIAL_GLOSSARY.attributesEs, OFFICIAL_GLOSSARY.attributesPtBr, OFFICIAL_GLOSSARY.attributesZhTw, OFFICIAL_GLOSSARY.attributesKoKr);
  return m[jaAttr] || OFFICIAL_GLOSSARY.attributes[jaAttr] || jaAttr || '';
}

export function locSkill(jaSkill, lang = currentLang) {
  if (lang === 'ja') return jaSkill ?? '';
  const m = pickMap(lang, OFFICIAL_GLOSSARY.skills, OFFICIAL_GLOSSARY.skillsEs, OFFICIAL_GLOSSARY.skillsPtBr, OFFICIAL_GLOSSARY.skillsZhTw, OFFICIAL_GLOSSARY.skillsKoKr);
  return m[jaSkill] || OFFICIAL_GLOSSARY.skills[jaSkill] || jaSkill || '';
}

export function locStat(jaStat, lang = currentLang) {
  if (lang === 'ja') return jaStat ?? '';
  const m = pickMap(lang, OFFICIAL_GLOSSARY.stats, OFFICIAL_GLOSSARY.statsEs, OFFICIAL_GLOSSARY.statsPtBr, OFFICIAL_GLOSSARY.statsZhTw, OFFICIAL_GLOSSARY.statsKoKr);
  return m[jaStat] || OFFICIAL_GLOSSARY.stats[jaStat] || jaStat || '';
}

export function locGrowthType(jaGrowth, lang = currentLang) {
  if (lang === 'ja') return jaGrowth ?? '';
  const m = pickMap(lang, OFFICIAL_GLOSSARY.growthTypes, OFFICIAL_GLOSSARY.growthTypesEs, OFFICIAL_GLOSSARY.growthTypesPtBr, OFFICIAL_GLOSSARY.growthTypesZhTw, OFFICIAL_GLOSSARY.growthTypesKoKr);
  return m[jaGrowth] || OFFICIAL_GLOSSARY.growthTypes[jaGrowth] || jaGrowth || '';
}

export function locPhase(phaseKey, lang = currentLang) {
  if (lang === 'ja') {
    if (typeof phaseKey === 'number') return ['昼', '夕方', '夜'][phaseKey] ?? '昼';
    return phaseKey ?? '昼';
  }
  const m = pickMap(lang, OFFICIAL_GLOSSARY.phases, OFFICIAL_GLOSSARY.phasesEs, OFFICIAL_GLOSSARY.phasesPtBr, OFFICIAL_GLOSSARY.phasesZhTw, OFFICIAL_GLOSSARY.phasesKoKr);
  const fallback = lang === 'ko-KR' ? '낮' : lang === 'zh-TW' ? '白天' : lang === 'pt-BR' ? 'Dia' : lang === 'es' ? 'Día' : 'Day';
  return m[phaseKey] || OFFICIAL_GLOSSARY.phases[phaseKey] || String(phaseKey ?? fallback);
}

export function locNodeType(jaType, lang = currentLang) {
  if (lang === 'ja') return jaType ?? '';
  const m = pickMap(lang, OFFICIAL_GLOSSARY.nodeTypes, OFFICIAL_GLOSSARY.nodeTypesEs, OFFICIAL_GLOSSARY.nodeTypesPtBr, OFFICIAL_GLOSSARY.nodeTypesZhTw, OFFICIAL_GLOSSARY.nodeTypesKoKr);
  return m[jaType] || OFFICIAL_GLOSSARY.nodeTypes[jaType] || jaType || '';
}

export function locMaterialType(jaType, lang = currentLang) {
  if (lang === 'ja') return jaType ?? '';
  const m = pickMap(lang, OFFICIAL_GLOSSARY.materialTypes, OFFICIAL_GLOSSARY.materialTypesEs, OFFICIAL_GLOSSARY.materialTypesPtBr, OFFICIAL_GLOSSARY.materialTypesZhTw, OFFICIAL_GLOSSARY.materialTypesKoKr);
  return m[jaType] || OFFICIAL_GLOSSARY.materialTypes[jaType] || jaType || '';
}

export function locToyFamily(jaFamily, lang = currentLang) {
  if (lang === 'ja') return jaFamily ?? '';
  const m = pickMap(lang, OFFICIAL_GLOSSARY.toyFamilies, OFFICIAL_GLOSSARY.toyFamiliesEs, OFFICIAL_GLOSSARY.toyFamiliesPtBr, OFFICIAL_GLOSSARY.toyFamiliesZhTw, OFFICIAL_GLOSSARY.toyFamiliesKoKr);
  return m[jaFamily] || OFFICIAL_GLOSSARY.toyFamilies[jaFamily] || jaFamily || '';
}

export function locToyTendency(jaTendency, lang = currentLang) {
  if (lang === 'ja' || !jaTendency) return jaTendency ?? '';
  return jaTendency.split('・').map(a => locAttr(a, lang)).join(lang === 'zh-TW' ? '・' : ' · ');
}

export function locSpeciesName(id, lang = currentLang) {
  const sp = species[id];
  if (lang === 'ja') return sp?.name || id || '';
  const g = OFFICIAL_GLOSSARY.species[id];
  if (lang === 'ko-KR') return g?.koKr || g?.en || sp?.englishName || sp?.name || id || '';
  if (lang === 'zh-TW') return g?.zhTw || g?.en || sp?.englishName || sp?.name || id || '';
  if (lang === 'pt-BR') return g?.ptBr || g?.en || sp?.englishName || sp?.name || id || '';
  if (lang === 'es') return g?.es || g?.en || sp?.englishName || sp?.name || id || '';
  return g?.en || sp?.englishName || sp?.name || id || '';
}

/**
 * Display a Toymel individual's name safely across ja / en / es / pt-BR / zh-TW / ko-KR:
 * - NEVER translates, alters, or romanizes user-chosen custom names.
 * - Only displays the species' localized default name when the stored name
 *   matches a canonical species default AND `customName` is not explicitly true.
 */
const ALL_SPECIES_DEFAULT_JA = new Set(Object.values(species).map(s => s.name));
const ALL_SPECIES_DEFAULT_LATIN_TO_ID = new Map();
for (const [id, v] of Object.entries(OFFICIAL_GLOSSARY.species)) {
  if (v.en) ALL_SPECIES_DEFAULT_LATIN_TO_ID.set(v.en, id);
  if (v.es) ALL_SPECIES_DEFAULT_LATIN_TO_ID.set(v.es, id);
  if (v.ptBr) ALL_SPECIES_DEFAULT_LATIN_TO_ID.set(v.ptBr, id);
  if (v.zhTw) ALL_SPECIES_DEFAULT_LATIN_TO_ID.set(v.zhTw, id);
  if (v.koKr) ALL_SPECIES_DEFAULT_LATIN_TO_ID.set(v.koKr, id);
}
const ALL_SPECIES_DEFAULT_JA_TO_ID = new Map(
  Object.entries(species).map(([id, s]) => [s.name, id])
);

export function displayPetName(pet, lang = currentLang) {
  const fallback = lang === 'ko-KR' ? '동료' : lang === 'zh-TW' ? '夥伴' : lang === 'pt-BR' ? 'Companheiro' : lang === 'es' ? 'Compañero' : lang === 'en' ? 'Companion' : '仲間';
  if (!pet) return fallback;
  const rawName = typeof pet === 'string' ? pet : pet.name;
  const speciesId = typeof pet === 'object' ? (pet.id || pet.speciesId) : null;
  if (!rawName) return speciesId ? locSpeciesName(speciesId, lang) : fallback;

  // Explicit custom name flag -> always preserve verbatim across all 6 languages
  if (typeof pet === 'object' && pet.customName === true) return rawName;

  if (lang !== 'ja') {
    if (speciesId && species[speciesId]?.name === rawName) {
      return locSpeciesName(speciesId, lang);
    }
    if (ALL_SPECIES_DEFAULT_JA.has(rawName)) {
      const matchedId = ALL_SPECIES_DEFAULT_JA_TO_ID.get(rawName);
      if (matchedId) return locSpeciesName(matchedId, lang);
    }
    const matchedLatinId = ALL_SPECIES_DEFAULT_LATIN_TO_ID.get(rawName);
    if (matchedLatinId && species[matchedLatinId]) {
      return locSpeciesName(matchedLatinId, lang);
    }
    return rawName;
  } else {
    const matchedLatinId = ALL_SPECIES_DEFAULT_LATIN_TO_ID.get(rawName);
    if (matchedLatinId && (!speciesId || matchedLatinId === speciesId || species[matchedLatinId])) {
      return species[matchedLatinId]?.name || rawName;
    }
    return rawName;
  }
}

export function locSpecies(id, lang = currentLang) {
  const sp = species[id];
  if (!sp) return null;
  if (lang === 'ja') return sp;
  const loc = pickMap(lang, SPECIES_DATA_EN, SPECIES_DATA_ES, SPECIES_DATA_PT_BR, SPECIES_DATA_ZH_TW, SPECIES_DATA_KO_KR)[id] || SPECIES_DATA_EN[id] || {};
  return {
    ...sp,
    name: locSpeciesName(id, lang),
    englishName: locSpeciesName(id, lang),
    attrLabel: locAttr(sp.attr, lang),
    skillLabel: locSkill(sp.skill, lang),
    growthTypeLabel: locGrowthType(sp.growthType, lang),
    appearance: loc.appearance || sp.appearance,
    personality: loc.personality || sp.personality,
    ecology: loc.ecology || sp.ecology,
    behaviorTendencies: loc.behaviorTendencies || sp.behaviorTendencies
  };
}

export function locSpeciesLore(id, fallbackJa, lang = currentLang) {
  if (lang === 'ja') return fallbackJa;
  const loc = pickMap(lang, SPECIES_LORE_EN, SPECIES_LORE_ES, SPECIES_LORE_PT_BR, SPECIES_LORE_ZH_TW, SPECIES_LORE_KO_KR)[id] || SPECIES_LORE_EN[id];
  if (!loc) return fallbackJa;
  return {
    ...fallbackJa,
    name: locSpeciesName(id, lang),
    habitat: loc.habitat || fallbackJa.habitat,
    cry: loc.cry || fallbackJa.cry,
    speciesTrait: loc.speciesTrait || fallbackJa.speciesTrait,
    individualNote: loc.individualNote || fallbackJa.individualNote,
    celestiaNote: loc.celestiaNote || fallbackJa.celestiaNote
  };
}

export function locToyName(id, lang = currentLang) {
  const item = toys[id];
  if (lang === 'ja') return item?.name || id || '';
  const g = OFFICIAL_GLOSSARY.toys[id];
  if (lang === 'ko-KR') return g?.koKr || g?.en || item?.name || id || '';
  if (lang === 'zh-TW') return g?.zhTw || g?.en || item?.name || id || '';
  if (lang === 'pt-BR') return g?.ptBr || g?.en || item?.name || id || '';
  if (lang === 'es') return g?.es || g?.en || item?.name || id || '';
  return g?.en || item?.name || id || '';
}

export function locToy(id, lang = currentLang) {
  const item = toys[id];
  if (!item) return null;
  if (lang === 'ja') return item;
  const loc = pickMap(lang, TOY_DATA_EN, TOY_DATA_ES, TOY_DATA_PT_BR, TOY_DATA_ZH_TW, TOY_DATA_KO_KR)[id] || TOY_DATA_EN[id] || {};
  return {
    ...item,
    name: locToyName(id, lang),
    family: locToyFamily(item.family, lang),
    tendency: locToyTendency(item.tendency, lang),
    appearance: loc.appearance || item.appearance,
    discoveryText: loc.discoveryText || item.discoveryText
  };
}

export function locMaterialName(id, lang = currentLang) {
  const m = materials[id];
  if (lang === 'ja') return m?.name || id || '';
  const g = OFFICIAL_GLOSSARY.materials[id];
  if (lang === 'ko-KR') return g?.koKr || g?.en || m?.name || id || '';
  if (lang === 'zh-TW') return g?.zhTw || g?.en || m?.name || id || '';
  if (lang === 'pt-BR') return g?.ptBr || g?.en || m?.name || id || '';
  if (lang === 'es') return g?.es || g?.en || m?.name || id || '';
  return g?.en || m?.name || id || '';
}

export function locMaterial(id, lang = currentLang) {
  const m = materials[id];
  if (!m) return null;
  if (lang === 'ja') return m;
  const loc = pickMap(lang, MATERIAL_DATA_EN, MATERIAL_DATA_ES, MATERIAL_DATA_PT_BR, MATERIAL_DATA_ZH_TW, MATERIAL_DATA_KO_KR)[id] || MATERIAL_DATA_EN[id] || {};
  return {
    ...m,
    name: locMaterialName(id, lang),
    type: locMaterialType(m.type, lang),
    appearance: loc.appearance || m.appearance,
    desc: loc.desc || m.desc
  };
}

export function locAreaName(index, lang = currentLang) {
  const a = areas[index];
  if (lang === 'ja') return a?.name || '';
  const g = OFFICIAL_GLOSSARY.areas[index];
  if (lang === 'ko-KR') return g?.koKr || g?.en || a?.name || '';
  if (lang === 'zh-TW') return g?.zhTw || g?.en || a?.name || '';
  if (lang === 'pt-BR') return g?.ptBr || g?.en || a?.name || '';
  if (lang === 'es') return g?.es || g?.en || a?.name || '';
  return g?.en || a?.name || '';
}

export function locNodeName(areaIndex, nodeId, lang = currentLang) {
  const n = areas[areaIndex]?.nodes?.[nodeId];
  if (lang === 'ja') return n?.name || nodeId || '';
  const g = OFFICIAL_GLOSSARY.areas[areaIndex];
  if (lang === 'ko-KR') return g?.nodesKoKr?.[nodeId] || g?.nodes?.[nodeId] || n?.name || nodeId || '';
  if (lang === 'zh-TW') return g?.nodesZhTw?.[nodeId] || g?.nodes?.[nodeId] || n?.name || nodeId || '';
  if (lang === 'pt-BR') return g?.nodesPtBr?.[nodeId] || g?.nodes?.[nodeId] || n?.name || nodeId || '';
  if (lang === 'es') return g?.nodesEs?.[nodeId] || g?.nodes?.[nodeId] || n?.name || nodeId || '';
  return g?.nodes?.[nodeId] || n?.name || nodeId || '';
}

export function locNodeDesc(areaIndex, nodeId, lang = currentLang) {
  const n = areas[areaIndex]?.nodes?.[nodeId];
  if (lang === 'ja') return n?.desc || '';
  const loc = pickMap(lang, AREA_DATA_EN, AREA_DATA_ES, AREA_DATA_PT_BR, AREA_DATA_ZH_TW, AREA_DATA_KO_KR)[areaIndex];
  return loc?.nodes?.[nodeId] || AREA_DATA_EN[areaIndex]?.nodes?.[nodeId] || n?.desc || '';
}

export function locArea(index, lang = currentLang) {
  const a = areas[index];
  if (!a) return null;
  if (lang === 'ja') return a;
  const loc = pickMap(lang, AREA_DATA_EN, AREA_DATA_ES, AREA_DATA_PT_BR, AREA_DATA_ZH_TW, AREA_DATA_KO_KR)[index] || AREA_DATA_EN[index] || {};
  return {
    ...a,
    name: locAreaName(index, lang),
    subtitle: loc.subtitle || a.subtitle,
    goal: loc.goal || a.goal,
    line: loc.line || a.line,
    affLabel: locAttr(a.aff, lang)
  };
}

export function locResearchRecord(recordId, fallbackJa = '', lang = currentLang) {
  const g = OFFICIAL_GLOSSARY.regionalRecords[recordId];
  if (lang === 'ja') return fallbackJa || g?.ja || recordId;
  if (lang === 'ko-KR') return g?.koKr || g?.en || fallbackJa || recordId;
  if (lang === 'zh-TW') return g?.zhTw || g?.en || fallbackJa || recordId;
  if (lang === 'pt-BR') return g?.ptBr || g?.en || fallbackJa || recordId;
  if (lang === 'es') return g?.es || g?.en || fallbackJa || recordId;
  return g?.en || fallbackJa || recordId;
}

export function locMaintenance(areaIndex, fallbackJa = '', lang = currentLang) {
  if (lang === 'ja') return fallbackJa;
  const loc = pickMap(lang, AREA_DATA_EN, AREA_DATA_ES, AREA_DATA_PT_BR, AREA_DATA_ZH_TW, AREA_DATA_KO_KR)[areaIndex];
  return loc?.maintenance || AREA_DATA_EN[areaIndex]?.maintenance || fallbackJa;
}

export function locMission(m, lang = currentLang) {
  if (!m) return null;
  if (lang === 'ja') return m;
  const loc = pickMap(lang, MISSIONS_EN, MISSIONS_ES, MISSIONS_PT_BR, MISSIONS_ZH_TW, MISSIONS_KO_KR)[m.id] || MISSIONS_EN[m.id];
  if (!loc) return m;
  return { ...m, title: loc.title, desc: loc.desc };
}

export function locContest(c, index, lang = currentLang) {
  if (!c) return null;
  if (lang === 'ja') return c;
  const g = OFFICIAL_GLOSSARY.contests[index];
  const name = lang === 'ko-KR' ? (g?.koKr || g?.en) : lang === 'zh-TW' ? (g?.zhTw || g?.en) : lang === 'pt-BR' ? (g?.ptBr || g?.en) : lang === 'es' ? (g?.es || g?.en) : g?.en;
  return {
    ...c,
    name: name || c.name,
    title: locTitle(c.title, lang),
    advanced: c.advanced ? { ...c.advanced, title: locTitle(c.advanced.title, lang) } : c.advanced
  };
}

export function locTitle(jaTitle, lang = currentLang) {
  if (!jaTitle) return '';
  if (lang === 'ja') return jaTitle;
  const m = pickMap(lang, OFFICIAL_GLOSSARY.titles, OFFICIAL_GLOSSARY.titlesEs, OFFICIAL_GLOSSARY.titlesPtBr, OFFICIAL_GLOSSARY.titlesZhTw, OFFICIAL_GLOSSARY.titlesKoKr);
  return m[jaTitle] || OFFICIAL_GLOSSARY.titles[jaTitle] || jaTitle;
}

export function locChapter(ch, lang = currentLang) {
  if (!ch) return null;
  if (lang === 'ja') return ch;
  const loc = pickMap(lang, CHAPTERS_EN, CHAPTERS_ES, CHAPTERS_PT_BR, CHAPTERS_ZH_TW, CHAPTERS_KO_KR)[ch.id] || CHAPTERS_EN[ch.id];
  return loc ? { ...ch, ...loc } : ch;
}

export function locArchive(arc, lang = currentLang) {
  if (!arc) return null;
  if (lang === 'ja') return arc;
  const loc = pickMap(lang, CELESTIA_ARCHIVES_EN, CELESTIA_ARCHIVES_ES, CELESTIA_ARCHIVES_PT_BR, CELESTIA_ARCHIVES_ZH_TW, CELESTIA_ARCHIVES_KO_KR)[arc.id] || CELESTIA_ARCHIVES_EN[arc.id];
  return loc ? { ...arc, ...loc } : arc;
}

export function locStoryAssetAlt(assetId, fallbackJa = '', lang = currentLang) {
  if (lang === 'ja') return fallbackJa;
  const m = pickMap(lang, STORY_ASSET_ALT_EN, STORY_ASSET_ALT_ES, STORY_ASSET_ALT_PT_BR, STORY_ASSET_ALT_ZH_TW, STORY_ASSET_ALT_KO_KR);
  return m[assetId] || STORY_ASSET_ALT_EN[assetId] || fallbackJa;
}

export function locResearchField(field, lang = currentLang) {
  if (!field) return null;
  if (lang === 'ja') return field;
  const loc = pickMap(lang, RESEARCH_FIELDS_EN, RESEARCH_FIELDS_ES, RESEARCH_FIELDS_PT_BR, RESEARCH_FIELDS_ZH_TW, RESEARCH_FIELDS_KO_KR)[field.id] || RESEARCH_FIELDS_EN[field.id];
  return loc ? { ...field, ...loc } : field;
}

export function locTierLabel(tier, fallbackJa = '', lang = currentLang) {
  if (lang === 'ja') return fallbackJa;
  const m = pickMap(lang, TIER_LABELS_EN, TIER_LABELS_ES, TIER_LABELS_PT_BR, TIER_LABELS_ZH_TW, TIER_LABELS_KO_KR);
  return m[tier] || TIER_LABELS_EN[tier] || fallbackJa;
}

export function locResearchTask(task, lang = currentLang) {
  if (!task) return null;
  if (lang === 'ja') return task;
  const loc = pickMap(lang, ADVANCED_RESEARCH_TASKS_EN, ADVANCED_RESEARCH_TASKS_ES, ADVANCED_RESEARCH_TASKS_PT_BR, ADVANCED_RESEARCH_TASKS_ZH_TW, ADVANCED_RESEARCH_TASKS_KO_KR)[task.id]
    || ADVANCED_RESEARCH_TASKS_EN[task.id];
  return loc ? { ...task, ...loc } : task;
}

export function locPhenomenon(p, lang = currentLang) {
  if (!p) return null;
  if (lang === 'ja') return p;
  const loc = pickMap(lang, PHENOMENA_EN, PHENOMENA_ES, PHENOMENA_PT_BR, PHENOMENA_ZH_TW, PHENOMENA_KO_KR)[p.id] || PHENOMENA_EN[p.id];
  if (!loc) return p;
  return {
    ...p,
    name: loc.name || p.name,
    desc: loc.desc || p.desc,
    hint: loc.hint || p.hint,
    studyNote: loc.studyNote || p.studyNote,
    scopeLabel: p.scope === 'lab' ? t('phenom.scopeLab', {}, lang) : t('phenom.scopeRegion', {}, lang),
    areaNames: Array.isArray(p.areaIds) && p.areaIds.length
      ? p.areaIds.map(id => locAreaName(id, lang)).filter(Boolean)
      : [t('common.workshop', {}, lang)],
    relatedSkills: Array.isArray(p.relatedSkills)
      ? p.relatedSkills.map(sk => locSkill(sk, lang))
      : []
  };
}

export function locAchievement(ach, lang = currentLang) {
  if (!ach) return null;
  if (lang === 'ja') return ach;
  const loc = pickMap(lang, ACHIEVEMENTS_EN, ACHIEVEMENTS_ES, ACHIEVEMENTS_PT_BR, ACHIEVEMENTS_ZH_TW, ACHIEVEMENTS_KO_KR)[ach.id] || ACHIEVEMENTS_EN[ach.id];
  return loc ? { ...ach, ...loc } : ach;
}

/* ==========================================================================
   SIMULATION LOCALIZATION HELPERS
   ========================================================================== */

export function locEmotion(emotionIdOrJa, lang = currentLang) {
  if (lang === 'ja') return emotionIdOrJa || '穏やか';
  const sim = pickMap(lang, SIM_EN, SIM_ES, SIM_PT_BR, SIM_ZH_TW, SIM_KO_KR);
  const fallback = lang === 'ko-KR' ? '평온' : lang === 'zh-TW' ? '平靜' : lang === 'pt-BR' ? 'Sereno' : lang === 'es' ? 'Sereno' : 'Calm';
  return sim.emotions[emotionIdOrJa] || sim.emotionByJa[emotionIdOrJa] || emotionIdOrJa || fallback;
}

export function locSimAction(actionTypeOrJa, lang = currentLang) {
  if (lang === 'ja') return actionTypeOrJa || '';
  const sim = pickMap(lang, SIM_EN, SIM_ES, SIM_PT_BR, SIM_ZH_TW, SIM_KO_KR);
  return sim.actions[actionTypeOrJa] || sim.actionByJa[actionTypeOrJa] || actionTypeOrJa || '';
}

export function locSocialLabel(jaLabel, lang = currentLang) {
  if (lang === 'ja') return jaLabel || '';
  const sim = pickMap(lang, SIM_EN, SIM_ES, SIM_PT_BR, SIM_ZH_TW, SIM_KO_KR);
  return sim.socialLabels[jaLabel] || jaLabel || '';
}

export function locObjectName(idOrJa, lang = currentLang) {
  if (lang === 'ja') return idOrJa || '';
  const sim = pickMap(lang, SIM_EN, SIM_ES, SIM_PT_BR, SIM_ZH_TW, SIM_KO_KR);
  return sim.objects[idOrJa] || sim.objectByJa[idOrJa] || idOrJa || '';
}

export function locPersonalitySummary(summary, lang = currentLang) {
  if (!summary || lang === 'ja') return summary;
  const sim = pickMap(lang, SIM_EN, SIM_ES, SIM_PT_BR, SIM_ZH_TW, SIM_KO_KR);
  const top = sim.personalityTags[summary.primary];
  return {
    ...summary,
    primary: top?.label || summary.primary,
    tags: (summary.tags || []).map(tag => sim.personalityTags[tag]?.label || tag),
    blurb: top?.blurb || summary.blurb,
    preferredActionLabel: top?.action || summary.preferredActionLabel
  };
}

export function locCareActionLabel(jaLabel, lang = currentLang) {
  if (lang === 'ja') return jaLabel || '';
  const sim = pickMap(lang, SIM_EN, SIM_ES, SIM_PT_BR, SIM_ZH_TW, SIM_KO_KR);
  return sim.careActionLabels[jaLabel] || jaLabel || '';
}

/* ==========================================================================
   LOCALIZED SOURCE / USE LISTS (Mirroring untouched data.mjs functions)
   ========================================================================== */

export function locMaterialSources(id, lang = currentLang) {
  const sources = [];
  for (const a of areas) {
    for (const [nodeId, n] of Object.entries(a.nodes)) {
      const aName = locAreaName(a.id, lang);
      const nName = locNodeName(a.id, nodeId, lang);
      if (id in n.rewards || n.vary?.includes(id) || id in (n.abilityReward ?? {})) {
        sources.push(lang === 'ja' || lang === 'zh-TW' ? `${aName}・${nName}` : `${aName} · ${nName}`);
      } else if (Object.values(n.phaseRewards ?? {}).some(goods => id in goods)) {
        sources.push(
          lang === 'ko-KR' ? `${aName} · ${nName} (밤)`
            : lang === 'zh-TW' ? `${aName}・${nName}（夜晚）`
              : lang === 'pt-BR' ? `${aName} · ${nName} (Noite)`
                : lang === 'es' ? `${aName} · ${nName} (Noche)`
                  : lang === 'en' ? `${aName} · ${nName} (Night)`
                    : `${aName}・${nName}（夜）`
        );
      }
    }
  }
  if (craft.some(c => c.out === id)) sources.push(pick('研究所の素材加工', 'Workshop Material Crafting', 'Creación en el taller', 'Criação na oficina', '工房素材加工', '공방 소재 가공', lang));
  if (missions.some(m => id in m.reward)) sources.push(pick('研究課題の報酬', 'Research Request Reward', 'Recompensa de encargo', 'Recompensa de pedido', '研究委託報酬', '연구 의뢰 보상', lang));
  if (contests.some(c => id in c.reward || id in c.advanced.reward)) sources.push(pick('コンテストの初回報酬', 'First-Time Contest Reward', 'Premio inicial de concurso', 'Prêmio inicial de concurso', '大賽首次報酬', '콘테스트 첫 보상', lang));
  return sources;
}

export function locMaterialUses(id, lang = currentLang) {
  const uses = [];
  if (Object.values(toys).some(t => id in t.repair)) uses.push(pick('玩具修復', 'Toy Restoration', 'Restauración', 'Restauração', '玩具修復', '장난감 수리', lang));
  if (Object.values(awakening).some(r => id in r.cost)) uses.push(pick('通常覚醒', 'Awakening', 'Despertar', 'Despertar', '一般覺醒', '일반 각성', lang));
  if (evolution.some(r => id in r.cost)) uses.push(pick('進化', 'Evolution', 'Evolución', 'Evolução', '進化', '진화', lang));
  if (fusion.some(r => id in r.cost)) uses.push(pick('夢融合', 'Dream Fusion', 'Fusión Onírica', 'Fusão Onírica', '夢融合', '꿈 융합', lang));
  if (craft.some(c => id in c.cost)) uses.push(pick('素材加工', 'Material Crafting', 'Creación', 'Criação', '素材加工', '소재 가공', lang));
  if (Object.values(trainingMaterials).some(items => items.includes(id)) || Object.values(species).some(s => s.favorite === id)) {
    uses.push(pick('育成', 'Care & Training', 'Cuidado', 'Cuidado', '培育', '육성', lang));
  }
  if (areas.some(a => Object.values(a.nodes).some(n => id in (n.cost ?? {}) || id in (n.permit ?? {})))) {
    uses.push(pick('探索・環境修復', 'Exploration & Restoration', 'Exploración y restauración', 'Exploração e restauração', '探索與環境修復', '탐색 · 환경 수복', lang));
  }
  return uses;
}

export function locToySources(id, lang = currentLang) {
  const sources = [];
  if (starters.some(s => species[s].toy === id)) {
    sources.push(pick('初期選択・森の研究課題', 'Initial Choice · Forest Request', 'Elección inicial · Encargo del bosque', 'Escolha inicial · Pedido da floresta', '初始選擇・森林研究委託', '초기 선택 · 숲의 연구 의뢰', lang));
  }
  for (const a of areas) {
    const n = a.nodes.toy;
    const aName = locAreaName(a.id, lang);
    const nName = locNodeName(a.id, 'toy', lang);
    if (n.toys.includes(id)) {
      sources.push(lang === 'ja' || lang === 'zh-TW' ? `${aName}・${nName}` : `${aName} · ${nName}`);
    } else if (n.afterClearToys?.includes(id)) {
      sources.push(
        lang === 'ko-KR' ? `${aName} · ${nName} (환경 수복 후)`
          : lang === 'zh-TW' ? `${aName}・${nName}（環境修復後）`
            : lang === 'pt-BR' ? `${aName} · ${nName} (Após restaurar)`
              : lang === 'es' ? `${aName} · ${nName} (Tras restaurar)`
                : lang === 'en' ? `${aName} · ${nName} (After Restoration)`
                  : `${aName}・${nName}（環境修復後）`
      );
    }
  }
  if (contests.some(c => c.toy === id)) sources.push(pick('コンテストの初回報酬', 'First-Time Contest Reward', 'Premio inicial de concurso', 'Prêmio inicial de concurso', '大賽首次報酬', '콘테스트 첫 보상', lang));
  return sources;
}

/* ==========================================================================
   UNTOUCHED `game.mjs` STRING TRANSLATOR (EN / ES / PT-BR / ZH-TW)
   Translates every reason/status/condition/choice/notice returned by game.mjs
   while preserving 100% SHA-256 integrity of untouched Ver.2.1 core files.
   ========================================================================== */

const EXACT_GAME_MSG_EN = Object.freeze({
  '原型玩具が一致しません': 'Requires a different prototype toy.',
  'チュートリアル中': 'Follow the workshop tutorial first.',
  '修復が必要です': 'This toy needs to be restored first.',
  '夜の研究所で覚醒': 'Awakens in the workshop at Night.',
  '覚醒済み': 'Awakened',
  '未発見': 'Undiscovered',
  '条件判明': 'Conditions Known',
  '候補判明': 'Candidate Noted',
  '修復済み': 'Restored',
  '破損玩具を所持': 'Unrestored Toy Held',
  '未所持': 'Not Held',
  '修復準備完了': 'Ready to Restore',
  '調査中': 'Surveying',
  '未訪問': 'Unvisited',
  '育成できません': 'Care is unavailable right now.',
  '先に休息してください': 'Let this companion rest first.',
  'この個体には使えない素材です': 'This material cannot be used for this companion.',
  '育成による変化がありません': 'No further gains from this care option.',
  '別々のトイメルを２体選んでください': 'Select 2 different Toymel companions.',
  '必要属性の組み合わせが異なります': 'Requires a different pair of attributes.',
  '研究所で休息して夜にしてください': 'Rest at the workshop until Night.',
  '対応する修復済みの原型玩具が必要です': 'Requires the matching restored prototype toy.',
  '現在地からつながる地点を選んでください': 'Select a node connected to your current location.',
  '機構を調べる': 'Survey Mechanism',
  '休息する': 'Rest Here',
  '環境を修復する': 'Restore Landmark',
  '手で集める': 'Gather by Hand',
  '宝箱を開く': 'Open Chest',
  '静かに観察する': 'Observe Quietly',
  '地形を調べて進む': 'Inspect Path & Proceed',
  '道具を使う': 'Use Aid Item',
  '研究所で休息して夜に出発してください': 'Rest at the workshop and set out at Night.',
  '夜に出発してください': 'Requires departing at Night.',
  '行動力が不足しています': 'Not enough Action Points (AP).',
  '行動力を1以上残して修復してください': 'Keep at least 1 AP remaining to restore.',
  'このセーブデータは読み込めません。': 'This save file could not be loaded.',
  '旧版の探索を終了し、取得済みの素材と玩具を保護しました。未確定の環境修復は再挑戦できます。':
    'Safely concluded an earlier-version expedition and preserved your gathered materials and toys. Any unconfirmed restoration can be attempted again.',
  '旧版の個体、持ち物、受取履歴を移行しました。玩具と観察の循環は先頭から始まります。':
    'Migrated your companions, inventory, and rewards from an earlier version.',
  '探索途中の旧セーブを移行しました。確保済みの素材と玩具を研究所へ持ち帰り、未確定の修復は再挑戦できます。':
    'Migrated an in-progress expedition save and brought your collected supplies safely back to the workshop.',
  '地域研究と有効探索に対応したセーブへ移行しました。従来の修復記録と個体の探索履歴を保持しました。':
    'Migrated your save to include regional research while keeping all prior restoration records and companion history.'
});

const EXACT_GAME_MSG_ES = Object.freeze({
  '原型玩具が一致しません': 'Requiere otro juguete prototipo.',
  'チュートリアル中': 'Sigue primero la guía del taller.',
  '修復が必要です': 'Este juguete necesita restaurarse primero.',
  '夜の研究所で覚醒': 'Despierta en el taller por la Noche.',
  '覚醒済み': 'Despierto',
  '未発見': 'Sin hallar',
  '条件判明': 'Condición vista',
  '候補判明': 'Candidato',
  '修復済み': 'Restaurado',
  '破損玩具を所持': 'Sin restaurar',
  '未所持': 'No obtenido',
  '修復準備完了': 'Listo',
  '調査中': 'En estudio',
  '未訪問': 'Sin visitar',
  '育成できません': 'No se puede cuidar ahora.',
  '先に休息してください': 'Deja descansar primero a este compañero.',
  'この個体には使えない素材です': 'Este material no sirve para este compañero.',
  '育成による変化がありません': 'Esta opción ya no aporta más mejoras.',
  '別々のトイメルを２体選んでください': 'Elige 2 Toymel distintos.',
  '必要属性の組み合わせが異なります': 'Requiere otra pareja de atributos.',
  '研究所で休息して夜にしてください': 'Descansa en el taller hasta la Noche.',
  '対応する修復済みの原型玩具が必要です': 'Requiere el juguete prototipo restaurado correspondiente.',
  '現在地からつながる地点を選んでください': 'Elige un punto conectado a tu posición actual.',
  '機構を調べる': 'Estudiar mecanismo',
  '休息する': 'Descansar aquí',
  '環境を修復する': 'Restaurar hito',
  '手で集める': 'Recoger a mano',
  '宝箱を開く': 'Abrir cofre',
  '静かに観察する': 'Observar en calma',
  '地形を調べて進む': 'Explorar y avanzar',
  '道具を使う': 'Usar apoyo',
  '研究所で休息して夜に出発してください': 'Descansa en el taller y parte de Noche.',
  '夜に出発してください': 'Requiere partir de Noche.',
  '行動力が不足しています': 'Faltan Puntos de Acción (PA).',
  '行動力を1以上残して修復してください': 'Conserva al menos 1 PA para restaurar.',
  'このセーブデータは読み込めません。': 'No se pudo cargar este archivo guardado.',
  '旧版の探索を終了し、取得済みの素材と玩具を保護しました。未確定の環境修復は再挑戦できます。':
    'Se cerró con seguridad una expedición anterior conservando materiales y juguetes. Podrás reintentar restauraciones pendientes.',
  '旧版の個体、持ち物、受取履歴を移行しました。玩具と観察の循環は先頭から始まります。':
    'Se migraron tus compañeros, bolsa e historial de recompensas desde una versión anterior.',
  '探索途中の旧セーブを移行しました。確保済みの素材と玩具を研究所へ持ち帰り、未確定の修復は再挑戦できます。':
    'Se migró una expedición en curso trayendo tus hallazgos a salvo al taller.',
  '地域研究と有効探索に対応したセーブへ移行しました。従来の修復記録と個体の探索履歴を保持しました。':
    'Se migró tu partida al estudio regional conservando tus registros de restauración y compañeros.'
});

const EXACT_GAME_MSG_PT_BR = Object.freeze({
  '原型玩具が一致しません': 'Requer outro brinquedo-protótipo.',
  'チュートリアル中': 'Siga primeiro o guia da oficina.',
  '修復が必要です': 'Este brinquedo precisa ser restaurado primeiro.',
  '夜の研究所で覚醒': 'Desperta na oficina à Noite.',
  '覚醒済み': 'Desperto',
  '未発見': 'Não descoberto',
  '条件判明': 'Condição vista',
  '候補判明': 'Candidato',
  '修復済み': 'Restaurado',
  '破損玩具を所持': 'Sem restaurar',
  '未所持': 'Não obtido',
  '修復準備完了': 'Pronto',
  '調査中': 'Em pesquisa',
  '未訪問': 'Não visitado',
  '育成できません': 'Não é possível cuidar agora.',
  '先に休息してください': 'Deixe este companheiro descansar primeiro.',
  'この個体には使えない素材です': 'Este material não serve para este companheiro.',
  '育成による変化がありません': 'Esta opção não traz mais ganhos.',
  '別々のトイメルを２体選んでください': 'Escolha 2 Toymel diferentes.',
  '必要属性の組み合わせが異なります': 'Requer outra dupla de atributos.',
  '研究所で休息して夜にしてください': 'Descanse na oficina até a Noite.',
  '対応する修復済みの原型玩具が必要です': 'Requer o brinquedo-protótipo restaurado correspondente.',
  '現在地からつながる地点を選んでください': 'Escolha um ponto ligado à sua posição atual.',
  '機構を調べる': 'Investigar mecanismo',
  '休息する': 'Descansar aqui',
  '環境を修復する': 'Restaurar marco',
  '手で集める': 'Coletar à mão',
  '宝箱を開く': 'Abrir baú',
  '静かに観察する': 'Observar em silêncio',
  '地形を調べて進む': 'Explorar e avançar',
  '道具を使う': 'Usar apoio',
  '研究所で休息して夜に出発してください': 'Descanse na oficina e parta à Noite.',
  '夜に出発してください': 'Requer partir à Noite.',
  '行動力が不足しています': 'Pontos de Ação (PA) insuficientes.',
  '行動力を1以上残して修復してください': 'Mantenha ao menos 1 PA para restaurar.',
  'このセーブデータは読み込めません。': 'Não foi possível carregar este arquivo salvo.',
  '旧版の探索を終了し、取得済みの素材と玩具を保護しました。未確定の環境修復は再挑戦できます。':
    'Uma expedição anterior foi encerrada em segurança preservando materiais e brinquedos. Restaurações pendentes podem ser tentadas novamente.',
  '旧版の個体、持ち物、受取履歴を移行しました。玩具と観察の循環は先頭から始まります。':
    'Seus companheiros, bolsa e histórico de recompensas de uma versão anterior foram migrados.',
  '探索途中の旧セーブを移行しました。確保済みの素材と玩具を研究所へ持ち帰り、未確定の修復は再挑戦できます。':
    'Uma expedição em andamento foi migrada trazendo seus achados em segurança para a oficina.',
  '地域研究と有効探索に対応したセーブへ移行しました。従来の修復記録と個体の探索履歴を保持しました。':
    'Seu progresso foi migrado para a pesquisa regional mantendo todos os registros de restauração e histórico dos companheiros.'
});

const EXACT_GAME_MSG_ZH_TW = Object.freeze({
  '原型玩具が一致しません': '原型玩具不相符。',
  'チュートリアル中': '請先完成工房導覽。',
  '修復が必要です': '需先修復這件玩具。',
  '夜の研究所で覚醒': '於夜晚的工房覺醒',
  '覚醒済み': '已覺醒',
  '未発見': '尚未發現',
  '条件判明': '已知條件',
  '候補判明': '已知候補',
  '修復済み': '已修復',
  '破損玩具を所持': '持有破損玩具',
  '未所持': '尚未持有',
  '修復準備完了': '可進行修復',
  '調査中': '調查中',
  '未訪問': '尚未造訪',
  '育成できません': '目前無法進行培育。',
  '先に休息してください': '請先讓這位夥伴休息。',
  'この個体には使えない素材です': '此素材無法用於這位夥伴。',
  '育成による変化がありません': '此培育項目已無更多成長變化。',
  '別々のトイメルを２体選んでください': '請選擇 2 隻不同的托伊梅爾。',
  '必要属性の組み合わせが異なります': '所需屬性組合不相符。',
  '研究所で休息して夜にしてください': '請在工房休息至夜晚。',
  '対応する修復済みの原型玩具が必要です': '需要對應的已修復原型玩具。',
  '現在地からつながる地点を選んでください': '請選擇與目前位置相連的地點。',
  '機構を調べる': '調查機關',
  '休息する': '在此休息',
  '環境を修復する': '修復環境',
  '手で集める': '徒手採集',
  '宝箱を開く': '開啟寶箱',
  '静かに観察する': '靜靜觀察',
  '地形を調べて進む': '勘查地形前進',
  '道具を使う': '使用輔助道具',
  '研究所で休息して夜に出発してください': '請在工房休息後於夜晚出發。',
  '夜に出発してください': '請於夜晚出發。',
  '行動力が不足しています': '行動力不足。',
  '行動力を1以上残して修復してください': '請保留至少 1 點行動力再進行修復。',
  'このセーブデータは読み込めません。': '無法讀取此存檔資料。',
  '旧版の探索を終了し、取得済みの素材と玩具を保護しました。未確定の環境修復は再挑戦できます。':
    '已安全結束舊版探索，並妥善保留已取得的素材與玩具。尚未確認的環境修復可重新挑戰。',
  '旧版の個体、持ち物、受取履歴を移行しました。玩具と観察の循環は先頭から始まります。':
    '已轉移舊版的夥伴、持有物與領取紀錄。玩具與觀察循環將從頭開始。',
  '探索途中の旧セーブを移行しました。確保済みの素材と玩具を研究所へ持ち帰り、未確定の修復は再挑戦できます。':
    '已轉移探索途中的舊版存檔，並將已確保的素材與玩具安全帶回工房；未確認的修復可重新挑戰。',
  '地域研究と有効探索に対応したセーブへ移行しました。従来の修復記録と個体の探索履歴を保持しました。':
    '已轉移至支援區域研究與有效探索的存檔格式，並完整保留原有的修復紀錄與夥伴探索履歷。'
});

const EXACT_GAME_MSG_KO_KR = Object.freeze({
  '原型玩具が一致しません': '원형 장난감이 일치하지 않습니다.',
  'チュートリアル中': '먼저 공방 안내를 따라 진행해 주세요.',
  '修復が必要です': '먼저 이 장난감을 수리해야 합니다.',
  '夜の研究所で覚醒': '밤의 공방에서 각성',
  '覚醒済み': '각성 완료',
  '未発見': '미발견',
  '条件判明': '조건 확인',
  '候補判明': '후보 확인',
  '修復済み': '수리 완료',
  '破損玩具を所持': '수리 전 장난감 보유',
  '未所持': '미보유',
  '修復準備完了': '수리 준비 완료',
  '調査中': '조사 중',
  '未訪問': '미방문',
  '育成できません': '지금은 육성할 수 없습니다.',
  '先に休息してください': '먼저 이 동료가 쉬도록 해 주세요.',
  'この個体には使えない素材です': '이 동료에게는 사용할 수 없는 소재입니다.',
  '育成による変化がありません': '이 항목으로는 더 이상 성장 변화가 없습니다.',
  '別々のトイメルを２体選んでください': '서로 다른 토이멜 2마리를 선택해 주세요.',
  '必要属性の組み合わせが異なります': '필요한 속성 조합이 일치하지 않습니다.',
  '研究所で休息して夜にしてください': '공방에서 휴식해 밤으로 만들어 주세요.',
  '対応する修復済みの原型玩具が必要です': '해당하는 수리 완료 원형 장난감이 필요합니다.',
  '現在地からつながる地点を選んでください': '현재 위치와 이어진 장소를 선택해 주세요.',
  '機構を調べる': '기구 조사하기',
  '休息する': '이곳에서 휴식',
  '環境を修復する': '환경 수복하기',
  '手で集める': '손으로 모으기',
  '宝箱を開く': '보물 상자 열기',
  '静かに観察する': '조용히 관찰하기',
  '地形を調べて進む': '지형을 살펴 나아가기',
  '道具を使う': '보조 도구 사용',
  '研究所で休息して夜に出発してください': '공방에서 휴식한 뒤 밤에 출발해 주세요.',
  '夜に出発してください': '밤에 출발해야 합니다.',
  '行動力が不足しています': '행동력이 부족합니다.',
  '行動力を1以上残して修復してください': '행동력을 1 이상 남긴 채 수복해 주세요.',
  'このセーブデータは読み込めません。': '이 저장 데이터는 불러올 수 없습니다.',
  '旧版の探索を終了し、取得済みの素材と玩具を保護しました。未確定の環境修復は再挑戦できます。':
    '이전 버전의 탐색을 안전하게 마치고 획득한 소재와 장난감을 보존했습니다. 미확정 환경 수복은 다시 도전할 수 있습니다.',
  '旧版の個体、持ち物、受取履歴を移行しました。玩具と観察の循環は先頭から始まります。':
    '이전 버전의 동료, 소지품, 수령 기록을 이관했습니다. 장난감과 관찰 순환은 처음부터 시작됩니다.',
  '探索途中の旧セーブを移行しました。確保済みの素材と玩具を研究所へ持ち帰り、未確定の修復は再挑戦できます。':
    '탐색 중이던 이전 저장 데이터를 이관해 확보한 소재와 장난감을 공방으로 안전하게 가져왔습니다. 미확정 수복은 다시 도전할 수 있습니다.',
  '地域研究と有効探索に対応したセーブへ移行しました。従来の修復記録と個体の探索履歴を保持しました。':
    '지역 연구와 유효 탐색을 지원하는 저장 형식으로 이관했으며 기존 수복 기록과 동료 탐색 이력을 모두 유지했습니다.'
});

const AREA_JA_TO_IDX = new Map(areas.map((a, i) => [a.name, i]));
const MAT_JA_TO_ID = new Map(Object.entries(materials).map(([id, m]) => [m.name, id]));
const REC_JA_TO_ID = new Map(Object.entries(OFFICIAL_GLOSSARY.regionalRecords).map(([id, r]) => [r.ja, id]));
const NODE_JA_TO_EN = new Map();
const NODE_JA_TO_ES = new Map();
const NODE_JA_TO_PT_BR = new Map();
const NODE_JA_TO_ZH_TW = new Map();
const NODE_JA_TO_KO_KR = new Map();
for (const a of areas) {
  for (const [nid, n] of Object.entries(a.nodes)) {
    NODE_JA_TO_EN.set(n.name, OFFICIAL_GLOSSARY.areas[a.id]?.nodes?.[nid] || n.name);
    NODE_JA_TO_ES.set(n.name, OFFICIAL_GLOSSARY.areas[a.id]?.nodesEs?.[nid] || OFFICIAL_GLOSSARY.areas[a.id]?.nodes?.[nid] || n.name);
    NODE_JA_TO_PT_BR.set(n.name, OFFICIAL_GLOSSARY.areas[a.id]?.nodesPtBr?.[nid] || OFFICIAL_GLOSSARY.areas[a.id]?.nodes?.[nid] || n.name);
    NODE_JA_TO_ZH_TW.set(n.name, OFFICIAL_GLOSSARY.areas[a.id]?.nodesZhTw?.[nid] || OFFICIAL_GLOSSARY.areas[a.id]?.nodes?.[nid] || n.name);
    NODE_JA_TO_KO_KR.set(n.name, OFFICIAL_GLOSSARY.areas[a.id]?.nodesKoKr?.[nid] || OFFICIAL_GLOSSARY.areas[a.id]?.nodes?.[nid] || n.name);
  }
}

export function locGameMessage(str, lang = currentLang) {
  if (!str || lang === 'ja') return str ?? '';
  const exactMap = pickMap(lang, EXACT_GAME_MSG_EN, EXACT_GAME_MSG_ES, EXACT_GAME_MSG_PT_BR, EXACT_GAME_MSG_ZH_TW, EXACT_GAME_MSG_KO_KR);
  const nodeMap = pickMap(lang, NODE_JA_TO_EN, NODE_JA_TO_ES, NODE_JA_TO_PT_BR, NODE_JA_TO_ZH_TW, NODE_JA_TO_KO_KR);
  const areaData = pickMap(lang, AREA_DATA_EN, AREA_DATA_ES, AREA_DATA_PT_BR, AREA_DATA_ZH_TW, AREA_DATA_KO_KR);
  if (exactMap[str]) return exactMap[str];

  let m;
  if ((m = str.match(/^研究ランク (\d+) で解放$/))) {
    if (lang === 'ko-KR') return `연구 랭크 ${m[1]}에서 해금됩니다.`;
    if (lang === 'zh-TW') return `研究等級 ${m[1]} 解鎖。`;
    if (lang === 'pt-BR') return `Desbloqueia no Nível ${m[1]}.`;
    return lang === 'es' ? `Se desbloquea en Rango ${m[1]}.` : `Unlocks at Research Rank ${m[1]}.`;
  }
  if ((m = str.match(/^研究ランク (\d+) が必要$/))) {
    if (lang === 'ko-KR') return `연구 랭크 ${m[1]}이(가) 필요합니다.`;
    if (lang === 'zh-TW') return `需要研究等級 ${m[1]}。`;
    if (lang === 'pt-BR') return `Requer Nível ${m[1]}.`;
    return lang === 'es' ? `Requiere Rango ${m[1]}.` : `Requires Research Rank ${m[1]}.`;
  }
  if ((m = str.match(/^(.+)の修復が必要です$/))) {
    const names = m[1].split('・').map(n => AREA_JA_TO_IDX.has(n) ? locAreaName(AREA_JA_TO_IDX.get(n), lang) : n);
    if (lang === 'ko-KR') return `먼저 ${names.join(' · ')} 수복이 필요합니다.`;
    if (lang === 'zh-TW') return `需要先修復${names.join('與')}。`;
    if (lang === 'pt-BR') return `Requer restaurar ${names.join(' e ')}.`;
    return lang === 'es' ? `Requiere restaurar ${names.join(' y ')}.` : `Requires restoring ${names.join(' & ')}.`;
  }
  if ((m = str.match(/^(.+) が1個必要です$/))) {
    const matId = MAT_JA_TO_ID.get(m[1]);
    const matName = matId ? locMaterialName(matId, lang) : m[1];
    if (lang === 'ko-KR') return `${matName} 1개가 필요합니다.`;
    if (lang === 'zh-TW') return `需要 1 個${matName}。`;
    if (lang === 'pt-BR') return `Requer 1 ${matName}.`;
    return lang === 'es' ? `Requiere 1 ${matName}.` : `Requires 1 ${matName}.`;
  }
  if ((m = str.match(/^両方の個体にLv\.(\d+)・親密度(\d+) が必要です$/))) {
    if (lang === 'ko-KR') return `두 동료 모두 Lv.${m[1]} · 친밀도 ${m[2]} 이상이 필요합니다.`;
    if (lang === 'zh-TW') return `雙方皆需達到 Lv.${m[1]} 與親密度 ${m[2]}。`;
    if (lang === 'pt-BR') return `Ambos precisam de Nv.${m[1]} e Vínculo ${m[2]}.`;
    return lang === 'es'
      ? `Ambos necesitan Nv.${m[1]} y Vínculo ${m[2]}.`
      : `Both companions need Lv. ${m[1]} and Bond ${m[2]}.`;
  }
  if ((m = str.match(/^R(\d+)・Lv\.(\d+)・親密度(\d+)・有効探索(\d+)回・([^\s\d]+)(\d+)( が必要)?$/))) {
    if (lang === 'ko-KR') {
      const base = `랭크 ${m[1]} · Lv.${m[2]} · 친밀도 ${m[3]} · 유효 탐색 ${m[4]}회 · ${locStat(m[5], 'ko-KR')} ${m[6]}`;
      return m[7] ? `${base} 필요` : base;
    }
    if (lang === 'zh-TW') {
      const base = `R${m[1]}・Lv.${m[2]}・親密度 ${m[3]}・有效探索 ${m[4]} 次・${locStat(m[5], 'zh-TW')} ${m[6]}`;
      return m[7] ? `需要 ${base}` : base;
    }
    if (lang === 'pt-BR') {
      const base = `N${m[1]} · Nv.${m[2]} · Vínculo ${m[3]} · ${m[4]} Exp. · ${locStat(m[5], 'pt-BR')} ${m[6]}`;
      return m[7] ? `Requer ${base}` : base;
    }
    if (lang === 'es') {
      const base = `R${m[1]} · Nv.${m[2]} · Vínculo ${m[3]} · ${m[4]} Exp. · ${locStat(m[5], 'es')} ${m[6]}`;
      return m[7] ? `Requiere ${base}` : base;
    }
    const base = `Rank ${m[1]} · Lv. ${m[2]} · Bond ${m[3]} · ${m[4]} Expeditions · ${locStat(m[5], 'en')} ${m[6]}`;
    return m[7] ? `Requires ${base}` : base;
  }
  if ((m = str.match(/^(.+)を調査すると通れます$/))) {
    const nodeName = nodeMap.get(m[1]) || m[1];
    if (lang === 'ko-KR') return `「${nodeName}」 조사 후 지나갈 수 있습니다.`;
    if (lang === 'zh-TW') return `調查${nodeName}後即可通行。`;
    if (lang === 'pt-BR') return `Investigue ${nodeName} para abrir passagem.`;
    return lang === 'es' ? `Investiga ${nodeName} para abrir el paso.` : `Inspect ${nodeName} to open the path.`;
  }
  if ((m = str.match(/^同じ探索で「(.+)」を起動してください$/))) {
    const nodes = m[1].split('」「').map(n => nodeMap.get(n) || n);
    if (lang === 'ko-KR') return `같은 탐색에서 「${nodes.join('」「')}」 가동을 마쳐 주세요.`;
    if (lang === 'zh-TW') return `請在同一次探索中啟動「${nodes.join('」「')}」。`;
    if (lang === 'pt-BR') return `Ative ${nodes.join(' e ')} nesta mesma expedição.`;
    return lang === 'es'
      ? `Activa ${nodes.join(' y ')} en esta misma expedición.`
      : `Activate ${nodes.join(' & ')} during this expedition first.`;
  }
  if ((m = str.match(/^必要な研究：(.+)$/))) {
    const recs = m[1].split('・').map(n => REC_JA_TO_ID.has(n) ? locResearchRecord(REC_JA_TO_ID.get(n), n, lang) : n);
    if (lang === 'ko-KR') return `필요한 연구: ${recs.join(', ')}`;
    if (lang === 'zh-TW') return `必要研究：${recs.join('、')}`;
    if (lang === 'pt-BR') return `Pesquisa necessária: ${recs.join(', ')}`;
    return lang === 'es' ? `Estudio requerido: ${recs.join(', ')}` : `Required Research: ${recs.join(', ')}`;
  }
  if ((m = str.match(/^先に(.+)を取得してください$/))) {
    const recs = m[1].split('・').map(n => REC_JA_TO_ID.has(n) ? locResearchRecord(REC_JA_TO_ID.get(n), n, lang) : n);
    if (lang === 'ko-KR') return `먼저 ${recs.join(' · ')} 기록을 완료해 주세요.`;
    if (lang === 'zh-TW') return `請先取得${recs.join('與')}。`;
    if (lang === 'pt-BR') return `Registre antes ${recs.join(' e ')}.`;
    return lang === 'es' ? `Registra antes ${recs.join(' y ')}.` : `Record ${recs.join(' & ')} first.`;
  }
  if ((m = str.match(/^(.+)の疲労が上限です$/))) {
    const pName = displayPetName(m[1], lang);
    if (lang === 'ko-KR') return `${pName}의 피로가 최대치입니다. 휴식이 필요해요.`;
    if (lang === 'zh-TW') return `${pName}已達疲勞上限，需要休息。`;
    if (lang === 'pt-BR') return `${pName} precisa descansar.`;
    return lang === 'es' ? `${pName} necesita descansar.` : `${pName} is too tired right now.`;
  }
  if ((m = str.match(/^(.+)の(体力|力|知性|魔力|魅力)(\d+)以上が必要です$/))) {
    const pName = displayPetName(m[1], lang);
    const statName = locStat(m[2], lang);
    if (lang === 'ko-KR') return `${pName}의 ${statName} ${m[3]} 이상이 필요합니다.`;
    if (lang === 'zh-TW') return `${pName}的${statName}需達 ${m[3]} 以上。`;
    if (lang === 'pt-BR') return `${pName} precisa de ${statName} ${m[3]}+.`;
    return lang === 'es' ? `${pName} requiere ${statName} ${m[3]}+.` : `${pName} needs ${statName} ${m[3]}+.`;
  }
  if (str.includes('★3以上の素材です') || str.includes('収集・初回修復に必要な在庫が不足します')) {
    const parts = [];
    if (str.includes('★3以上の素材です')) {
      parts.push(
        lang === 'ko-KR' ? '★3 이상의 희귀 소재입니다'
          : lang === 'zh-TW' ? '此為 ★3 以上的稀有素材'
            : lang === 'pt-BR' ? 'Material raro ★3+'
              : lang === 'es' ? 'Material raro ★3+'
                : '★3+ rare material'
      );
    }
    if (str.includes('収集・初回修復に必要な在庫が不足します')) {
      parts.push(
        lang === 'ko-KR' ? '수집 및 첫 수리에 필요한 재고가 부족해집니다'
          : lang === 'zh-TW' ? '收集與初次修復所需庫存將不足'
            : lang === 'pt-BR' ? 'Estoque justo para restaurar'
              : lang === 'es' ? 'Stock justo para restaurar'
                : 'Low stock needed for initial restoration'
      );
    }
    return lang === 'zh-TW' ? `${parts.join('，')}。` : `${parts.join('. ')}.`;
  }
  if ((m = str.match(/^(複合調査|専門調査) ／ (.+)$/))) {
    const kind = lang === 'ko-KR'
      ? (m[1] === '複合調査' ? '복합 조사' : '전문 조사')
      : lang === 'zh-TW'
        ? (m[1] === '複合調査' ? '複合調查' : '專業調查')
        : lang === 'pt-BR'
          ? (m[1] === '複合調査' ? 'Estudo em dupla' : 'Estudo especialista')
          : lang === 'es'
            ? (m[1] === '複合調査' ? 'Estudio doble' : 'Estudio experto')
            : (m[1] === '複合調査' ? 'Paired Survey' : 'Specialist Survey');
    const segs = m[2].split(' ／ ');
    const petsPart = segs[0].split('＋').map(seg => {
      const pm = seg.match(/^(.+)（([^ ]+) (\d+)\/(\d+)）$/);
      if (!pm) return seg;
      return lang === 'zh-TW'
        ? `${displayPetName(pm[1], lang)}（${locSkill(pm[2], lang)} ${pm[3]}/${pm[4]}）`
        : `${displayPetName(pm[1], lang)} (${locSkill(pm[2], lang)} ${pm[3]}/${pm[4]})`;
    }).join(lang === 'zh-TW' ? '＋' : ' + ');
    const sep = lang === 'zh-TW' ? ' ／ ' : ' · ';
    const matPart = segs[1] ? `${sep}${MAT_JA_TO_ID.has(segs[1]) ? locMaterialName(MAT_JA_TO_ID.get(segs[1]), lang) : segs[1]}` : '';
    return `${kind}${sep}${petsPart}${matPart}`;
  }
  if (str.includes('の')) {
    const parts = str.split(' ／ ');
    let changed = false;
    const translated = parts.map((part, idx) => {
      if (idx === 0 && exactMap[part]) { changed = true; return exactMap[part]; }
      for (const a of areas) {
        if (areaData[a.id] && part === areaData[a.id].maintenance) return part;
      }
      const sm = part.match(/^(.+)の(発光|飛行|水泳|嗅覚|魔法操作|歌唱|怪力|夢占い)$/);
      if (sm) {
        changed = true;
        if (lang === 'ko-KR') return `${displayPetName(sm[1], 'ko-KR')}의 ${locSkill(sm[2], 'ko-KR')}`;
        if (lang === 'zh-TW') return `${displayPetName(sm[1], 'zh-TW')}的${locSkill(sm[2], 'zh-TW')}`;
        if (lang === 'pt-BR') return `${locSkill(sm[2], 'pt-BR')} de ${displayPetName(sm[1], 'pt-BR')}`;
        if (lang === 'es') return `${locSkill(sm[2], 'es')} de ${displayPetName(sm[1], 'es')}`;
        return `${displayPetName(sm[1], 'en')}’s ${locSkill(sm[2], 'en')}`;
      }
      if (MAT_JA_TO_ID.has(part)) { changed = true; return locMaterialName(MAT_JA_TO_ID.get(part), lang); }
      return part;
    });
    if (changed) return translated.join(lang === 'zh-TW' ? ' ／ ' : ' · ');
  }
  const maintMap = {
    '砂糖花の観察と夢結晶の採取': areaData[0].maintenance,
    '虹の流れの再調律': areaData[1].maintenance,
    '結晶共鳴の研究': areaData[2].maintenance,
    '貝殻の旋律の調整': areaData[3].maintenance,
    '月光周期の観測': areaData[4].maintenance,
    '夢の循環の維持研究': areaData[5].maintenance
  };
  for (const [jaM, locM] of Object.entries(maintMap)) {
    if (str === jaM) return locM;
    if (str.startsWith(`${jaM} ／ `)) {
      const sep = lang === 'zh-TW' ? ' ／ ' : ' · ';
      return `${locM}${sep}${locGameMessage(str.slice(jaM.length + 3), lang)}`;
    }
  }
  if (str.endsWith('の記録')) {
    const base = str.slice(0, -3);
    const foundArea = areas.find(a => a.goal === base);
    if (foundArea) {
      if (lang === 'ko-KR') return `기록: ${areaData[foundArea.id].goal}`;
      if (lang === 'zh-TW') return `紀錄：${areaData[foundArea.id].goal}`;
      if (lang === 'pt-BR') return `Registro: ${areaData[foundArea.id].goal}`;
      return lang === 'es' ? `Registro: ${areaData[foundArea.id].goal}` : `Record: ${areaData[foundArea.id].goal}`;
    }
  }
  return str;
}

// Sync initial <html lang> when running in browser
syncDocumentLocale(currentLang);
