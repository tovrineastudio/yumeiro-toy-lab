/* ==========================================================================
   YUMEIRO TOY LAB — CORE LOCALIZATION ENGINE (Ver.4.1 — ja / en / es)
   - Zero external APIs / 100% offline-capable.
   - Persists language choice ('ja' | 'en' | 'es') in localStorage without
     altering save keys (`yumeiro-toy-lab-v1`) or untouched Ver.2.1 core files.
   - Preserves user-chosen custom Toymel names untouched across all languages.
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
import {SIM_EN} from './sim-en.mjs';
import {SIM_ES} from './sim-es.mjs';
import {UI_STRINGS} from './ui-en.mjs';
import {UI_STRINGS_ES} from './ui-es.mjs';

export const SUPPORTED_LANGS = Object.freeze(['ja', 'en', 'es']);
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
    html.lang = lang === 'en' ? 'en' : lang === 'es' ? 'es' : 'ja';
    html.classList.toggle('lang-ja', lang === 'ja');
    html.classList.toggle('lang-en', lang === 'en');
    html.classList.toggle('lang-es', lang === 'es');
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
  if (lang === 'es') {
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
 * Pick Japanese, English, or Spanish inline text with safe fallback.
 * Supports both:
 *   pick(jaText, enText, lang)           // legacy 3-arg where 3rd is 'ja'|'en'|'es'
 *   pick(jaText, enText, esText, lang?)  // trilingual 3- or 4-arg
 */
export function pick(jaText, enText, esTextOrLang, maybeLang) {
  let esText;
  let lang;
  if (maybeLang !== undefined) {
    esText = esTextOrLang;
    lang = maybeLang;
  } else if (esTextOrLang === 'ja' || esTextOrLang === 'en' || esTextOrLang === 'es') {
    esText = undefined;
    lang = esTextOrLang;
  } else {
    esText = esTextOrLang;
    lang = currentLang;
  }
  if (lang === 'es') return esText ?? enText ?? jaText ?? '';
  if (lang === 'en') return enText ?? jaText ?? '';
  return jaText ?? enText ?? '';
}

/* ==========================================================================
   DOMAIN LOCALIZATION HELPERS (Zero mutation to Ver.2.1 core files)
   ========================================================================== */

export function locAttr(jaAttr, lang = currentLang) {
  if (lang === 'ja') return jaAttr ?? '';
  if (lang === 'es') return OFFICIAL_GLOSSARY.attributesEs[jaAttr] || OFFICIAL_GLOSSARY.attributes[jaAttr] || jaAttr || '';
  return OFFICIAL_GLOSSARY.attributes[jaAttr] || jaAttr || '';
}

export function locSkill(jaSkill, lang = currentLang) {
  if (lang === 'ja') return jaSkill ?? '';
  if (lang === 'es') return OFFICIAL_GLOSSARY.skillsEs[jaSkill] || OFFICIAL_GLOSSARY.skills[jaSkill] || jaSkill || '';
  return OFFICIAL_GLOSSARY.skills[jaSkill] || jaSkill || '';
}

export function locStat(jaStat, lang = currentLang) {
  if (lang === 'ja') return jaStat ?? '';
  if (lang === 'es') return OFFICIAL_GLOSSARY.statsEs[jaStat] || OFFICIAL_GLOSSARY.stats[jaStat] || jaStat || '';
  return OFFICIAL_GLOSSARY.stats[jaStat] || jaStat || '';
}

export function locGrowthType(jaGrowth, lang = currentLang) {
  if (lang === 'ja') return jaGrowth ?? '';
  if (lang === 'es') return OFFICIAL_GLOSSARY.growthTypesEs[jaGrowth] || OFFICIAL_GLOSSARY.growthTypes[jaGrowth] || jaGrowth || '';
  return OFFICIAL_GLOSSARY.growthTypes[jaGrowth] || jaGrowth || '';
}

export function locPhase(phaseKey, lang = currentLang) {
  if (lang === 'ja') {
    if (typeof phaseKey === 'number') return ['昼', '夕方', '夜'][phaseKey] ?? '昼';
    return phaseKey ?? '昼';
  }
  if (lang === 'es') {
    return OFFICIAL_GLOSSARY.phasesEs[phaseKey] || OFFICIAL_GLOSSARY.phases[phaseKey] || String(phaseKey ?? 'Día');
  }
  return OFFICIAL_GLOSSARY.phases[phaseKey] || String(phaseKey ?? 'Day');
}

export function locNodeType(jaType, lang = currentLang) {
  if (lang === 'ja') return jaType ?? '';
  if (lang === 'es') return OFFICIAL_GLOSSARY.nodeTypesEs[jaType] || OFFICIAL_GLOSSARY.nodeTypes[jaType] || jaType || '';
  return OFFICIAL_GLOSSARY.nodeTypes[jaType] || jaType || '';
}

export function locMaterialType(jaType, lang = currentLang) {
  if (lang === 'ja') return jaType ?? '';
  if (lang === 'es') return OFFICIAL_GLOSSARY.materialTypesEs[jaType] || OFFICIAL_GLOSSARY.materialTypes[jaType] || jaType || '';
  return OFFICIAL_GLOSSARY.materialTypes[jaType] || jaType || '';
}

export function locToyFamily(jaFamily, lang = currentLang) {
  if (lang === 'ja') return jaFamily ?? '';
  if (lang === 'es') return OFFICIAL_GLOSSARY.toyFamiliesEs[jaFamily] || OFFICIAL_GLOSSARY.toyFamilies[jaFamily] || jaFamily || '';
  return OFFICIAL_GLOSSARY.toyFamilies[jaFamily] || jaFamily || '';
}

export function locToyTendency(jaTendency, lang = currentLang) {
  if (lang === 'ja' || !jaTendency) return jaTendency ?? '';
  return jaTendency.split('・').map(a => locAttr(a, lang)).join(' · ');
}

export function locSpeciesName(id, lang = currentLang) {
  const sp = species[id];
  if (lang === 'ja') return sp?.name || id || '';
  if (lang === 'es') return OFFICIAL_GLOSSARY.species[id]?.es || OFFICIAL_GLOSSARY.species[id]?.en || sp?.englishName || sp?.name || id || '';
  return OFFICIAL_GLOSSARY.species[id]?.en || sp?.englishName || sp?.name || id || '';
}

/**
 * Display a Toymel individual's name safely across ja / en / es:
 * - NEVER translates, alters, or romanizes user-chosen custom names.
 * - Only displays the species' localized default name when the stored name
 *   matches a canonical species default AND `customName` is not explicitly true.
 */
const ALL_SPECIES_DEFAULT_JA = new Set(Object.values(species).map(s => s.name));
const ALL_SPECIES_DEFAULT_LATIN_TO_ID = new Map();
for (const [id, v] of Object.entries(OFFICIAL_GLOSSARY.species)) {
  if (v.en) ALL_SPECIES_DEFAULT_LATIN_TO_ID.set(v.en, id);
  if (v.es) ALL_SPECIES_DEFAULT_LATIN_TO_ID.set(v.es, id);
}
const ALL_SPECIES_DEFAULT_JA_TO_ID = new Map(
  Object.entries(species).map(([id, s]) => [s.name, id])
);

export function displayPetName(pet, lang = currentLang) {
  const fallback = lang === 'es' ? 'Compañero' : lang === 'en' ? 'Companion' : '仲間';
  if (!pet) return fallback;
  const rawName = typeof pet === 'string' ? pet : pet.name;
  const speciesId = typeof pet === 'object' ? (pet.id || pet.speciesId) : null;
  if (!rawName) return speciesId ? locSpeciesName(speciesId, lang) : fallback;

  // Explicit custom name flag -> always preserve verbatim across all 3 languages
  if (typeof pet === 'object' && pet.customName === true) return rawName;

  if (lang !== 'ja') {
    // If stored name matches current species' exact JP default, show current species localized default
    if (speciesId && species[speciesId]?.name === rawName) {
      return locSpeciesName(speciesId, lang);
    }
    // If stored name matches a known pre-evolution species' exact JP default (e.g. evolved pet still named 'ポルル')
    if (ALL_SPECIES_DEFAULT_JA.has(rawName)) {
      const matchedId = ALL_SPECIES_DEFAULT_JA_TO_ID.get(rawName);
      if (matchedId) return locSpeciesName(matchedId, lang);
    }
    // If stored name matches canonical Latin default (e.g. awakened in EN, viewed in ES), map to current lang default
    const matchedLatinId = ALL_SPECIES_DEFAULT_LATIN_TO_ID.get(rawName);
    if (matchedLatinId && species[matchedLatinId]) {
      return locSpeciesName(matchedLatinId, lang);
    }
    // Otherwise it's a user custom name -> preserve verbatim!
    return rawName;
  } else {
    // Switching back to JP: if stored name is an exact EN/ES default name, map back to JP default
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
  const loc = lang === 'es' ? (SPECIES_DATA_ES[id] || SPECIES_DATA_EN[id] || {}) : (SPECIES_DATA_EN[id] || {});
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
  const loc = lang === 'es' ? (SPECIES_LORE_ES[id] || SPECIES_LORE_EN[id]) : SPECIES_LORE_EN[id];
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
  if (lang === 'es') return OFFICIAL_GLOSSARY.toys[id]?.es || OFFICIAL_GLOSSARY.toys[id]?.en || item?.name || id || '';
  return OFFICIAL_GLOSSARY.toys[id]?.en || item?.name || id || '';
}

export function locToy(id, lang = currentLang) {
  const item = toys[id];
  if (!item) return null;
  if (lang === 'ja') return item;
  const loc = lang === 'es' ? (TOY_DATA_ES[id] || TOY_DATA_EN[id] || {}) : (TOY_DATA_EN[id] || {});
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
  if (lang === 'es') return OFFICIAL_GLOSSARY.materials[id]?.es || OFFICIAL_GLOSSARY.materials[id]?.en || m?.name || id || '';
  return OFFICIAL_GLOSSARY.materials[id]?.en || m?.name || id || '';
}

export function locMaterial(id, lang = currentLang) {
  const m = materials[id];
  if (!m) return null;
  if (lang === 'ja') return m;
  const loc = lang === 'es' ? (MATERIAL_DATA_ES[id] || MATERIAL_DATA_EN[id] || {}) : (MATERIAL_DATA_EN[id] || {});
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
  if (lang === 'es') return OFFICIAL_GLOSSARY.areas[index]?.es || OFFICIAL_GLOSSARY.areas[index]?.en || a?.name || '';
  return OFFICIAL_GLOSSARY.areas[index]?.en || a?.name || '';
}

export function locNodeName(areaIndex, nodeId, lang = currentLang) {
  const n = areas[areaIndex]?.nodes?.[nodeId];
  if (lang === 'ja') return n?.name || nodeId || '';
  if (lang === 'es') return OFFICIAL_GLOSSARY.areas[areaIndex]?.nodesEs?.[nodeId] || OFFICIAL_GLOSSARY.areas[areaIndex]?.nodes?.[nodeId] || n?.name || nodeId || '';
  return OFFICIAL_GLOSSARY.areas[areaIndex]?.nodes?.[nodeId] || n?.name || nodeId || '';
}

export function locNodeDesc(areaIndex, nodeId, lang = currentLang) {
  const n = areas[areaIndex]?.nodes?.[nodeId];
  if (lang === 'ja') return n?.desc || '';
  if (lang === 'es') return AREA_DATA_ES[areaIndex]?.nodes?.[nodeId] || AREA_DATA_EN[areaIndex]?.nodes?.[nodeId] || n?.desc || '';
  return AREA_DATA_EN[areaIndex]?.nodes?.[nodeId] || n?.desc || '';
}

export function locArea(index, lang = currentLang) {
  const a = areas[index];
  if (!a) return null;
  if (lang === 'ja') return a;
  const loc = lang === 'es' ? (AREA_DATA_ES[index] || AREA_DATA_EN[index] || {}) : (AREA_DATA_EN[index] || {});
  const gArea = OFFICIAL_GLOSSARY.areas[index] || {};
  return {
    ...a,
    name: (lang === 'es' ? gArea.es : gArea.en) || gArea.en || a.name,
    subtitle: loc.subtitle || a.subtitle,
    goal: loc.goal || a.goal,
    line: loc.line || a.line,
    affLabel: locAttr(a.aff, lang)
  };
}

export function locResearchRecord(recordId, fallbackJa = '', lang = currentLang) {
  if (lang === 'ja') return fallbackJa || OFFICIAL_GLOSSARY.regionalRecords[recordId]?.ja || recordId;
  if (lang === 'es') return OFFICIAL_GLOSSARY.regionalRecords[recordId]?.es || OFFICIAL_GLOSSARY.regionalRecords[recordId]?.en || fallbackJa || recordId;
  return OFFICIAL_GLOSSARY.regionalRecords[recordId]?.en || fallbackJa || recordId;
}

export function locMaintenance(areaIndex, fallbackJa = '', lang = currentLang) {
  if (lang === 'ja') return fallbackJa;
  if (lang === 'es') return AREA_DATA_ES[areaIndex]?.maintenance || AREA_DATA_EN[areaIndex]?.maintenance || fallbackJa;
  return AREA_DATA_EN[areaIndex]?.maintenance || fallbackJa;
}

export function locMission(m, lang = currentLang) {
  if (!m) return null;
  if (lang === 'ja') return m;
  const loc = lang === 'es' ? (MISSIONS_ES[m.id] || MISSIONS_EN[m.id]) : MISSIONS_EN[m.id];
  if (!loc) return m;
  return { ...m, title: loc.title, desc: loc.desc };
}

export function locContest(c, index, lang = currentLang) {
  if (!c) return null;
  if (lang === 'ja') return c;
  const g = OFFICIAL_GLOSSARY.contests[index];
  return {
    ...c,
    name: (lang === 'es' ? g?.es : g?.en) || g?.en || c.name,
    title: locTitle(c.title, lang),
    advanced: c.advanced ? { ...c.advanced, title: locTitle(c.advanced.title, lang) } : c.advanced
  };
}

export function locTitle(jaTitle, lang = currentLang) {
  if (!jaTitle) return '';
  if (lang === 'ja') return jaTitle;
  if (lang === 'es') return OFFICIAL_GLOSSARY.titlesEs[jaTitle] || OFFICIAL_GLOSSARY.titles[jaTitle] || jaTitle;
  return OFFICIAL_GLOSSARY.titles[jaTitle] || jaTitle;
}

export function locChapter(ch, lang = currentLang) {
  if (!ch) return null;
  if (lang === 'ja') return ch;
  const loc = lang === 'es' ? (CHAPTERS_ES[ch.id] || CHAPTERS_EN[ch.id]) : CHAPTERS_EN[ch.id];
  return loc ? { ...ch, ...loc } : ch;
}

export function locArchive(arc, lang = currentLang) {
  if (!arc) return null;
  if (lang === 'ja') return arc;
  const loc = lang === 'es' ? (CELESTIA_ARCHIVES_ES[arc.id] || CELESTIA_ARCHIVES_EN[arc.id]) : CELESTIA_ARCHIVES_EN[arc.id];
  return loc ? { ...arc, ...loc } : arc;
}

export function locStoryAssetAlt(assetId, fallbackJa = '', lang = currentLang) {
  if (lang === 'ja') return fallbackJa;
  if (lang === 'es') return STORY_ASSET_ALT_ES[assetId] || STORY_ASSET_ALT_EN[assetId] || fallbackJa;
  return STORY_ASSET_ALT_EN[assetId] || fallbackJa;
}

export function locResearchField(field, lang = currentLang) {
  if (!field) return null;
  if (lang === 'ja') return field;
  const loc = lang === 'es' ? (RESEARCH_FIELDS_ES[field.id] || RESEARCH_FIELDS_EN[field.id]) : RESEARCH_FIELDS_EN[field.id];
  return loc ? { ...field, ...loc } : field;
}

export function locTierLabel(tier, fallbackJa = '', lang = currentLang) {
  if (lang === 'ja') return fallbackJa;
  if (lang === 'es') return TIER_LABELS_ES[tier] || TIER_LABELS_EN[tier] || fallbackJa;
  return TIER_LABELS_EN[tier] || fallbackJa;
}

export function locResearchTask(task, lang = currentLang) {
  if (!task) return null;
  if (lang === 'ja') return task;
  const loc = lang === 'es'
    ? (ADVANCED_RESEARCH_TASKS_ES[task.id] || ADVANCED_RESEARCH_TASKS_EN[task.id])
    : ADVANCED_RESEARCH_TASKS_EN[task.id];
  return loc ? { ...task, ...loc } : task;
}

export function locPhenomenon(p, lang = currentLang) {
  if (!p) return null;
  if (lang === 'ja') return p;
  const loc = lang === 'es' ? (PHENOMENA_ES[p.id] || PHENOMENA_EN[p.id]) : PHENOMENA_EN[p.id];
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
  const loc = lang === 'es' ? (ACHIEVEMENTS_ES[ach.id] || ACHIEVEMENTS_EN[ach.id]) : ACHIEVEMENTS_EN[ach.id];
  return loc ? { ...ach, ...loc } : ach;
}

/* ==========================================================================
   SIMULATION LOCALIZATION HELPERS
   ========================================================================== */

export function locEmotion(emotionIdOrJa, lang = currentLang) {
  if (lang === 'ja') return emotionIdOrJa || '穏やか';
  const sim = lang === 'es' ? SIM_ES : SIM_EN;
  return sim.emotions[emotionIdOrJa] || sim.emotionByJa[emotionIdOrJa] || emotionIdOrJa || (lang === 'es' ? 'Sereno' : 'Calm');
}

export function locSimAction(actionTypeOrJa, lang = currentLang) {
  if (lang === 'ja') return actionTypeOrJa || '';
  const sim = lang === 'es' ? SIM_ES : SIM_EN;
  return sim.actions[actionTypeOrJa] || sim.actionByJa[actionTypeOrJa] || actionTypeOrJa || '';
}

export function locSocialLabel(jaLabel, lang = currentLang) {
  if (lang === 'ja') return jaLabel || '';
  const sim = lang === 'es' ? SIM_ES : SIM_EN;
  return sim.socialLabels[jaLabel] || jaLabel || '';
}

export function locObjectName(idOrJa, lang = currentLang) {
  if (lang === 'ja') return idOrJa || '';
  const sim = lang === 'es' ? SIM_ES : SIM_EN;
  return sim.objects[idOrJa] || sim.objectByJa[idOrJa] || idOrJa || '';
}

export function locPersonalitySummary(summary, lang = currentLang) {
  if (!summary || lang === 'ja') return summary;
  const sim = lang === 'es' ? SIM_ES : SIM_EN;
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
  const sim = lang === 'es' ? SIM_ES : SIM_EN;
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
        sources.push(lang === 'ja' ? `${aName}・${nName}` : `${aName} · ${nName}`);
      } else if (Object.values(n.phaseRewards ?? {}).some(goods => id in goods)) {
        sources.push(
          lang === 'es' ? `${aName} · ${nName} (Noche)`
            : lang === 'en' ? `${aName} · ${nName} (Night)`
              : `${aName}・${nName}（夜）`
        );
      }
    }
  }
  if (craft.some(c => c.out === id)) sources.push(pick('研究所の素材加工', 'Workshop Material Crafting', 'Creación en el taller', lang));
  if (missions.some(m => id in m.reward)) sources.push(pick('研究課題の報酬', 'Research Request Reward', 'Recompensa de encargo', lang));
  if (contests.some(c => id in c.reward || id in c.advanced.reward)) sources.push(pick('コンテストの初回報酬', 'First-Time Contest Reward', 'Premio inicial de concurso', lang));
  return sources;
}

export function locMaterialUses(id, lang = currentLang) {
  const uses = [];
  if (Object.values(toys).some(t => id in t.repair)) uses.push(pick('玩具修復', 'Toy Restoration', 'Restauración', lang));
  if (Object.values(awakening).some(r => id in r.cost)) uses.push(pick('通常覚醒', 'Awakening', 'Despertar', lang));
  if (evolution.some(r => id in r.cost)) uses.push(pick('進化', 'Evolution', 'Evolución', lang));
  if (fusion.some(r => id in r.cost)) uses.push(pick('夢融合', 'Dream Fusion', 'Fusión Onírica', lang));
  if (craft.some(c => id in c.cost)) uses.push(pick('素材加工', 'Material Crafting', 'Creación', lang));
  if (Object.values(trainingMaterials).some(items => items.includes(id)) || Object.values(species).some(s => s.favorite === id)) {
    uses.push(pick('育成', 'Care & Training', 'Cuidado', lang));
  }
  if (areas.some(a => Object.values(a.nodes).some(n => id in (n.cost ?? {}) || id in (n.permit ?? {})))) {
    uses.push(pick('探索・環境修復', 'Exploration & Restoration', 'Exploración y restauración', lang));
  }
  return uses;
}

export function locToySources(id, lang = currentLang) {
  const sources = [];
  if (starters.some(s => species[s].toy === id)) {
    sources.push(pick('初期選択・森の研究課題', 'Initial Choice · Forest Request', 'Elección inicial · Encargo del bosque', lang));
  }
  for (const a of areas) {
    const n = a.nodes.toy;
    const aName = locAreaName(a.id, lang);
    const nName = locNodeName(a.id, 'toy', lang);
    if (n.toys.includes(id)) {
      sources.push(lang === 'ja' ? `${aName}・${nName}` : `${aName} · ${nName}`);
    } else if (n.afterClearToys?.includes(id)) {
      sources.push(
        lang === 'es' ? `${aName} · ${nName} (Tras restaurar)`
          : lang === 'en' ? `${aName} · ${nName} (After Restoration)`
            : `${aName}・${nName}（環境修復後）`
      );
    }
  }
  if (contests.some(c => c.toy === id)) sources.push(pick('コンテストの初回報酬', 'First-Time Contest Reward', 'Premio inicial de concurso', lang));
  return sources;
}

/* ==========================================================================
   UNTOUCHED `game.mjs` STRING TRANSLATOR (EN & ES)
   Translates every reason/status/condition/choice/notice returned by game.mjs
   when in English or Spanish mode, preserving 100% SHA-256 integrity of game.mjs.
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

const AREA_JA_TO_IDX = new Map(areas.map((a, i) => [a.name, i]));
const MAT_JA_TO_ID = new Map(Object.entries(materials).map(([id, m]) => [m.name, id]));
const REC_JA_TO_ID = new Map(Object.entries(OFFICIAL_GLOSSARY.regionalRecords).map(([id, r]) => [r.ja, id]));
const NODE_JA_TO_EN = new Map();
const NODE_JA_TO_ES = new Map();
for (const a of areas) {
  for (const [nid, n] of Object.entries(a.nodes)) {
    NODE_JA_TO_EN.set(n.name, OFFICIAL_GLOSSARY.areas[a.id]?.nodes?.[nid] || n.name);
    NODE_JA_TO_ES.set(n.name, OFFICIAL_GLOSSARY.areas[a.id]?.nodesEs?.[nid] || OFFICIAL_GLOSSARY.areas[a.id]?.nodes?.[nid] || n.name);
  }
}

export function locGameMessage(str, lang = currentLang) {
  if (!str || lang === 'ja') return str ?? '';
  const isSpanish = lang === 'es';
  const exactMap = isSpanish ? EXACT_GAME_MSG_ES : EXACT_GAME_MSG_EN;
  const nodeMap = isSpanish ? NODE_JA_TO_ES : NODE_JA_TO_EN;
  const areaData = isSpanish ? AREA_DATA_ES : AREA_DATA_EN;
  if (exactMap[str]) return exactMap[str];

  // Dynamic patterns from game.mjs
  let m;
  if ((m = str.match(/^研究ランク (\d+) で解放$/))) {
    return isSpanish ? `Se desbloquea en Rango ${m[1]}.` : `Unlocks at Research Rank ${m[1]}.`;
  }
  if ((m = str.match(/^研究ランク (\d+) が必要$/))) {
    return isSpanish ? `Requiere Rango ${m[1]}.` : `Requires Research Rank ${m[1]}.`;
  }
  if ((m = str.match(/^(.+)の修復が必要です$/))) {
    const names = m[1].split('・').map(n => AREA_JA_TO_IDX.has(n) ? locAreaName(AREA_JA_TO_IDX.get(n), lang) : n);
    return isSpanish ? `Requiere restaurar ${names.join(' y ')}.` : `Requires restoring ${names.join(' & ')}.`;
  }
  if ((m = str.match(/^(.+) が1個必要です$/))) {
    const matId = MAT_JA_TO_ID.get(m[1]);
    const matName = matId ? locMaterialName(matId, lang) : m[1];
    return isSpanish ? `Requiere 1 ${matName}.` : `Requires 1 ${matName}.`;
  }
  if ((m = str.match(/^両方の個体にLv\.(\d+)・親密度(\d+) が必要です$/))) {
    return isSpanish
      ? `Ambos necesitan Nv.${m[1]} y Vínculo ${m[2]}.`
      : `Both companions need Lv. ${m[1]} and Bond ${m[2]}.`;
  }
  if ((m = str.match(/^R(\d+)・Lv\.(\d+)・親密度(\d+)・有効探索(\d+)回・([^\s\d]+)(\d+)( が必要)?$/))) {
    if (isSpanish) {
      const base = `R${m[1]} · Nv.${m[2]} · Vínculo ${m[3]} · ${m[4]} Exp. · ${locStat(m[5], 'es')} ${m[6]}`;
      return m[7] ? `Requiere ${base}` : base;
    }
    const base = `Rank ${m[1]} · Lv. ${m[2]} · Bond ${m[3]} · ${m[4]} Expeditions · ${locStat(m[5], 'en')} ${m[6]}`;
    return m[7] ? `Requires ${base}` : base;
  }
  if ((m = str.match(/^(.+)を調査すると通れます$/))) {
    const nodeName = nodeMap.get(m[1]) || m[1];
    return isSpanish ? `Investiga ${nodeName} para abrir el paso.` : `Inspect ${nodeName} to open the path.`;
  }
  if ((m = str.match(/^同じ探索で「(.+)」を起動してください$/))) {
    const nodes = m[1].split('」「').map(n => nodeMap.get(n) || n);
    return isSpanish
      ? `Activa ${nodes.join(' y ')} en esta misma expedición.`
      : `Activate ${nodes.join(' & ')} during this expedition first.`;
  }
  if ((m = str.match(/^必要な研究：(.+)$/))) {
    const recs = m[1].split('・').map(n => REC_JA_TO_ID.has(n) ? locResearchRecord(REC_JA_TO_ID.get(n), n, lang) : n);
    return isSpanish ? `Estudio requerido: ${recs.join(', ')}` : `Required Research: ${recs.join(', ')}`;
  }
  if ((m = str.match(/^先に(.+)を取得してください$/))) {
    const recs = m[1].split('・').map(n => REC_JA_TO_ID.has(n) ? locResearchRecord(REC_JA_TO_ID.get(n), n, lang) : n);
    return isSpanish ? `Registra antes ${recs.join(' y ')}.` : `Record ${recs.join(' & ')} first.`;
  }
  if ((m = str.match(/^(.+)の疲労が上限です$/))) {
    const pName = displayPetName(m[1], lang);
    return isSpanish ? `${pName} necesita descansar.` : `${pName} is too tired right now.`;
  }
  if ((m = str.match(/^(.+)の(体力|力|知性|魔力|魅力)(\d+)以上が必要です$/))) {
    const pName = displayPetName(m[1], lang);
    const statName = locStat(m[2], lang);
    return isSpanish ? `${pName} requiere ${statName} ${m[3]}+.` : `${pName} needs ${statName} ${m[3]}+.`;
  }
  if (str.includes('★3以上の素材です') || str.includes('収集・初回修復に必要な在庫が不足します')) {
    const parts = [];
    if (str.includes('★3以上の素材です')) parts.push(isSpanish ? 'Material raro ★3+' : '★3+ rare material');
    if (str.includes('収集・初回修復に必要な在庫が不足します')) parts.push(isSpanish ? 'Stock justo para restaurar' : 'Low stock needed for initial restoration');
    return parts.join('. ') + '.';
  }
  // Specialist / pair survey labels: 専門調査 ／ ポルル（発光 6/4） ／ 夢の綿
  if ((m = str.match(/^(複合調査|専門調査) ／ (.+)$/))) {
    const kind = isSpanish
      ? (m[1] === '複合調査' ? 'Estudio doble' : 'Estudio experto')
      : (m[1] === '複合調査' ? 'Paired Survey' : 'Specialist Survey');
    const segs = m[2].split(' ／ ');
    const petsPart = segs[0].split('＋').map(seg => {
      const pm = seg.match(/^(.+)（([^ ]+) (\d+)\/(\d+)）$/);
      if (!pm) return seg;
      return `${displayPetName(pm[1], lang)} (${locSkill(pm[2], lang)} ${pm[3]}/${pm[4]})`;
    }).join(' + ');
    const matPart = segs[1] ? ` · ${MAT_JA_TO_ID.has(segs[1]) ? locMaterialName(MAT_JA_TO_ID.get(segs[1]), lang) : segs[1]}` : '';
    return `${kind} · ${petsPart}${matPart}`;
  }
  // Ability choice labels: 環境を修復する ／ ポルルの発光 ／ 夢の綿  or  ポルルの発光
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
        return isSpanish
          ? `${locSkill(sm[2], 'es')} de ${displayPetName(sm[1], 'es')}`
          : `${displayPetName(sm[1], 'en')}’s ${locSkill(sm[2], 'en')}`;
      }
      if (MAT_JA_TO_ID.has(part)) { changed = true; return locMaterialName(MAT_JA_TO_ID.get(part), lang); }
      return part;
    });
    if (changed) return translated.join(' · ');
  }
  // Regional maintenance labels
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
      return `${locM} · ${locGameMessage(str.slice(jaM.length + 3), lang)}`;
    }
  }
  // Goal record note: `${a.goal}の記録`
  if (str.endsWith('の記録')) {
    const base = str.slice(0, -3);
    const foundArea = areas.find(a => a.goal === base);
    if (foundArea) {
      return isSpanish ? `Registro: ${areaData[foundArea.id].goal}` : `Record: ${areaData[foundArea.id].goal}`;
    }
  }
  return str;
}

// Sync initial <html lang> when running in browser
syncDocumentLocale(currentLang);
