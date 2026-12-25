/* ==========================================================================
   YUMEIRO TOY LAB — CORE LOCALIZATION ENGINE (Ver.4.1)
   - Zero external APIs / 100% offline-capable.
   - Persists language choice ('ja' | 'en') in localStorage without altering
     save keys (`yumeiro-toy-lab-v1`) or untouched Ver.2.1 core files.
   - Preserves user-chosen custom Toymel names untouched across language switches.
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
import {SIM_EN} from './sim-en.mjs';
import {UI_STRINGS} from './ui-en.mjs';

export const SUPPORTED_LANGS = Object.freeze(['ja', 'en']);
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

export function isJa(lang = currentLang) {
  return lang !== 'en';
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
    html.lang = lang === 'en' ? 'en' : 'ja';
    html.classList.toggle('lang-en', lang === 'en');
    html.classList.toggle('lang-ja', lang !== 'en');
  }
  const titleEntry = UI_STRINGS['app.htmlTitle'];
  if (titleEntry) {
    document.title = lang === 'en' ? titleEntry.en : titleEntry.ja;
  }
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta && UI_STRINGS['app.metaDesc']) {
    descMeta.setAttribute('content', lang === 'en' ? UI_STRINGS['app.metaDesc'].en : UI_STRINGS['app.metaDesc'].ja);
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
  const entry = UI_STRINGS[key];
  if (!entry) return key;
  const raw = lang === 'en' ? (entry.en ?? entry.ja ?? key) : (entry.ja ?? entry.en ?? key);
  return Object.keys(vars).length ? fmt(raw, vars) : raw;
}

/**
 * Pick Japanese or English inline text with safe fallback.
 */
export function pick(jaText, enText, lang = currentLang) {
  if (lang === 'en') return enText ?? jaText ?? '';
  return jaText ?? enText ?? '';
}

/* ==========================================================================
   DOMAIN LOCALIZATION HELPERS (Zero mutation to Ver.2.1 core files)
   ========================================================================== */

export function locAttr(jaAttr, lang = currentLang) {
  if (lang !== 'en') return jaAttr ?? '';
  return OFFICIAL_GLOSSARY.attributes[jaAttr] || jaAttr || '';
}

export function locSkill(jaSkill, lang = currentLang) {
  if (lang !== 'en') return jaSkill ?? '';
  return OFFICIAL_GLOSSARY.skills[jaSkill] || jaSkill || '';
}

export function locStat(jaStat, lang = currentLang) {
  if (lang !== 'en') return jaStat ?? '';
  return OFFICIAL_GLOSSARY.stats[jaStat] || jaStat || '';
}

export function locGrowthType(jaGrowth, lang = currentLang) {
  if (lang !== 'en') return jaGrowth ?? '';
  return OFFICIAL_GLOSSARY.growthTypes[jaGrowth] || jaGrowth || '';
}

export function locPhase(phaseKey, lang = currentLang) {
  if (lang !== 'en') {
    if (typeof phaseKey === 'number') return ['昼', '夕方', '夜'][phaseKey] ?? '昼';
    return phaseKey ?? '昼';
  }
  return OFFICIAL_GLOSSARY.phases[phaseKey] || String(phaseKey ?? 'Day');
}

export function locNodeType(jaType, lang = currentLang) {
  if (lang !== 'en') return jaType ?? '';
  return OFFICIAL_GLOSSARY.nodeTypes[jaType] || jaType || '';
}

export function locMaterialType(jaType, lang = currentLang) {
  if (lang !== 'en') return jaType ?? '';
  return OFFICIAL_GLOSSARY.materialTypes[jaType] || jaType || '';
}

export function locToyFamily(jaFamily, lang = currentLang) {
  if (lang !== 'en') return jaFamily ?? '';
  return OFFICIAL_GLOSSARY.toyFamilies[jaFamily] || jaFamily || '';
}

export function locToyTendency(jaTendency, lang = currentLang) {
  if (lang !== 'en' || !jaTendency) return jaTendency ?? '';
  return jaTendency.split('・').map(a => locAttr(a, 'en')).join(' · ');
}

export function locSpeciesName(id, lang = currentLang) {
  const sp = species[id];
  if (lang !== 'en') return sp?.name || id || '';
  return OFFICIAL_GLOSSARY.species[id]?.en || sp?.englishName || sp?.name || id || '';
}

/**
 * Display a Toymel individual's name safely (Section 13):
 * - NEVER translates, alters, or romanizes user-chosen custom names.
 * - Only displays the species' localized default name when the stored name
 *   matches a canonical species default (either current species or pre-evolution
 *   default) AND `customName` is not explicitly marked true.
 */
const ALL_SPECIES_DEFAULT_JA = new Set(Object.values(species).map(s => s.name));
const ALL_SPECIES_DEFAULT_EN_TO_ID = new Map(
  Object.entries(OFFICIAL_GLOSSARY.species).map(([id, v]) => [v.en, id])
);
const ALL_SPECIES_DEFAULT_JA_TO_ID = new Map(
  Object.entries(species).map(([id, s]) => [s.name, id])
);

export function displayPetName(pet, lang = currentLang) {
  if (!pet) return lang === 'en' ? 'Companion' : '仲間';
  const rawName = typeof pet === 'string' ? pet : pet.name;
  const speciesId = typeof pet === 'object' ? (pet.id || pet.speciesId) : null;
  if (!rawName) return speciesId ? locSpeciesName(speciesId, lang) : (lang === 'en' ? 'Companion' : '仲間');

  // Explicit custom name flag -> always preserve verbatim
  if (typeof pet === 'object' && pet.customName === true) return rawName;

  if (lang === 'en') {
    // If stored name matches current species' exact JP default, show current species EN default
    if (speciesId && species[speciesId]?.name === rawName) {
      return locSpeciesName(speciesId, 'en');
    }
    // If stored name matches a known pre-evolution species' exact JP default (e.g. evolved pet still named 'ポルル')
    if (ALL_SPECIES_DEFAULT_JA.has(rawName)) {
      const matchedId = ALL_SPECIES_DEFAULT_JA_TO_ID.get(rawName);
      if (matchedId) return locSpeciesName(matchedId, 'en');
    }
    // Otherwise it's a user custom name -> preserve verbatim!
    return rawName;
  } else {
    // Switching back to JP: if stored name is an exact EN default name (e.g. awakened in EN mode), map back to JP default
    const matchedEnId = ALL_SPECIES_DEFAULT_EN_TO_ID.get(rawName);
    if (matchedEnId && (!speciesId || matchedEnId === speciesId || species[matchedEnId])) {
      return species[matchedEnId]?.name || rawName;
    }
    return rawName;
  }
}

export function locSpecies(id, lang = currentLang) {
  const sp = species[id];
  if (!sp) return null;
  if (lang !== 'en') return sp;
  const en = SPECIES_DATA_EN[id] || {};
  return {
    ...sp,
    name: locSpeciesName(id, 'en'),
    englishName: locSpeciesName(id, 'en'),
    attrLabel: locAttr(sp.attr, 'en'),
    skillLabel: locSkill(sp.skill, 'en'),
    growthTypeLabel: locGrowthType(sp.growthType, 'en'),
    appearance: en.appearance || sp.appearance,
    personality: en.personality || sp.personality,
    ecology: en.ecology || sp.ecology,
    behaviorTendencies: en.behaviorTendencies || sp.behaviorTendencies
  };
}

export function locSpeciesLore(id, fallbackJa, lang = currentLang) {
  if (lang !== 'en') return fallbackJa;
  const en = SPECIES_LORE_EN[id];
  if (!en) return fallbackJa;
  return {
    ...fallbackJa,
    name: locSpeciesName(id, 'en'),
    habitat: en.habitat || fallbackJa.habitat,
    cry: en.cry || fallbackJa.cry,
    speciesTrait: en.speciesTrait || fallbackJa.speciesTrait,
    individualNote: en.individualNote || fallbackJa.individualNote,
    celestiaNote: en.celestiaNote || fallbackJa.celestiaNote
  };
}

export function locToyName(id, lang = currentLang) {
  const item = toys[id];
  if (lang !== 'en') return item?.name || id || '';
  return OFFICIAL_GLOSSARY.toys[id]?.en || item?.name || id || '';
}

export function locToy(id, lang = currentLang) {
  const item = toys[id];
  if (!item) return null;
  if (lang !== 'en') return item;
  const en = TOY_DATA_EN[id] || {};
  return {
    ...item,
    name: locToyName(id, 'en'),
    family: locToyFamily(item.family, 'en'),
    tendency: locToyTendency(item.tendency, 'en'),
    appearance: en.appearance || item.appearance,
    discoveryText: en.discoveryText || item.discoveryText
  };
}

export function locMaterialName(id, lang = currentLang) {
  const m = materials[id];
  if (lang !== 'en') return m?.name || id || '';
  return OFFICIAL_GLOSSARY.materials[id]?.en || m?.name || id || '';
}

export function locMaterial(id, lang = currentLang) {
  const m = materials[id];
  if (!m) return null;
  if (lang !== 'en') return m;
  const en = MATERIAL_DATA_EN[id] || {};
  return {
    ...m,
    name: locMaterialName(id, 'en'),
    type: locMaterialType(m.type, 'en'),
    appearance: en.appearance || m.appearance,
    desc: en.desc || m.desc
  };
}

export function locAreaName(index, lang = currentLang) {
  const a = areas[index];
  if (lang !== 'en') return a?.name || '';
  return OFFICIAL_GLOSSARY.areas[index]?.en || a?.name || '';
}

export function locNodeName(areaIndex, nodeId, lang = currentLang) {
  const n = areas[areaIndex]?.nodes?.[nodeId];
  if (lang !== 'en') return n?.name || nodeId || '';
  return OFFICIAL_GLOSSARY.areas[areaIndex]?.nodes?.[nodeId] || n?.name || nodeId || '';
}

export function locNodeDesc(areaIndex, nodeId, lang = currentLang) {
  const n = areas[areaIndex]?.nodes?.[nodeId];
  if (lang !== 'en') return n?.desc || '';
  return AREA_DATA_EN[areaIndex]?.nodes?.[nodeId] || n?.desc || '';
}

export function locArea(index, lang = currentLang) {
  const a = areas[index];
  if (!a) return null;
  if (lang !== 'en') return a;
  const en = AREA_DATA_EN[index] || {};
  const gArea = OFFICIAL_GLOSSARY.areas[index] || {};
  return {
    ...a,
    name: gArea.en || a.name,
    subtitle: en.subtitle || a.subtitle,
    goal: en.goal || a.goal,
    line: en.line || a.line,
    affLabel: locAttr(a.aff, 'en')
  };
}

export function locResearchRecord(recordId, fallbackJa = '', lang = currentLang) {
  if (lang !== 'en') return fallbackJa || OFFICIAL_GLOSSARY.regionalRecords[recordId]?.ja || recordId;
  return OFFICIAL_GLOSSARY.regionalRecords[recordId]?.en || fallbackJa || recordId;
}

export function locMaintenance(areaIndex, fallbackJa = '', lang = currentLang) {
  if (lang !== 'en') return fallbackJa;
  return AREA_DATA_EN[areaIndex]?.maintenance || fallbackJa;
}

export function locMission(m, lang = currentLang) {
  if (!m) return null;
  if (lang !== 'en') return m;
  const en = MISSIONS_EN[m.id];
  if (!en) return m;
  return { ...m, title: en.title, desc: en.desc };
}

export function locContest(c, index, lang = currentLang) {
  if (!c) return null;
  if (lang !== 'en') return c;
  return {
    ...c,
    name: OFFICIAL_GLOSSARY.contests[index]?.en || c.name,
    title: locTitle(c.title, 'en'),
    advanced: c.advanced ? { ...c.advanced, title: locTitle(c.advanced.title, 'en') } : c.advanced
  };
}

export function locTitle(jaTitle, lang = currentLang) {
  if (!jaTitle) return '';
  if (lang !== 'en') return jaTitle;
  return OFFICIAL_GLOSSARY.titles[jaTitle] || jaTitle;
}

export function locChapter(ch, lang = currentLang) {
  if (!ch) return null;
  if (lang !== 'en') return ch;
  const en = CHAPTERS_EN[ch.id];
  return en ? { ...ch, ...en } : ch;
}

export function locArchive(arc, lang = currentLang) {
  if (!arc) return null;
  if (lang !== 'en') return arc;
  const en = CELESTIA_ARCHIVES_EN[arc.id];
  return en ? { ...arc, ...en } : arc;
}

export function locStoryAssetAlt(assetId, fallbackJa = '', lang = currentLang) {
  if (lang !== 'en') return fallbackJa;
  return STORY_ASSET_ALT_EN[assetId] || fallbackJa;
}

export function locResearchField(field, lang = currentLang) {
  if (!field) return null;
  if (lang !== 'en') return field;
  const en = RESEARCH_FIELDS_EN[field.id];
  return en ? { ...field, ...en } : field;
}

export function locTierLabel(tier, fallbackJa = '', lang = currentLang) {
  if (lang !== 'en') return fallbackJa;
  return TIER_LABELS_EN[tier] || fallbackJa;
}

export function locResearchTask(task, lang = currentLang) {
  if (!task) return null;
  if (lang !== 'en') return task;
  const en = ADVANCED_RESEARCH_TASKS_EN[task.id];
  return en ? { ...task, ...en } : task;
}

export function locPhenomenon(p, lang = currentLang) {
  if (!p) return null;
  if (lang !== 'en') return p;
  const en = PHENOMENA_EN[p.id];
  if (!en) return p;
  return {
    ...p,
    name: en.name || p.name,
    desc: en.desc || p.desc,
    hint: en.hint || p.hint,
    studyNote: en.studyNote || p.studyNote,
    scopeLabel: p.scope === 'lab' ? t('phenom.scopeLab', {}, 'en') : t('phenom.scopeRegion', {}, 'en'),
    areaNames: Array.isArray(p.areaIds) && p.areaIds.length
      ? p.areaIds.map(id => locAreaName(id, 'en')).filter(Boolean)
      : [t('common.workshop', {}, 'en')],
    relatedSkills: Array.isArray(p.relatedSkills)
      ? p.relatedSkills.map(sk => locSkill(sk, 'en'))
      : []
  };
}

export function locAchievement(ach, lang = currentLang) {
  if (!ach) return null;
  if (lang !== 'en') return ach;
  const en = ACHIEVEMENTS_EN[ach.id];
  return en ? { ...ach, ...en } : ach;
}

/* ==========================================================================
   SIMULATION LOCALIZATION HELPERS
   ========================================================================== */

export function locEmotion(emotionIdOrJa, lang = currentLang) {
  if (lang !== 'en') return emotionIdOrJa || '穏やか';
  return SIM_EN.emotions[emotionIdOrJa] || SIM_EN.emotionByJa[emotionIdOrJa] || emotionIdOrJa || 'Calm';
}

export function locSimAction(actionTypeOrJa, lang = currentLang) {
  if (lang !== 'en') return actionTypeOrJa || '';
  return SIM_EN.actions[actionTypeOrJa] || SIM_EN.actionByJa[actionTypeOrJa] || actionTypeOrJa || '';
}

export function locSocialLabel(jaLabel, lang = currentLang) {
  if (lang !== 'en') return jaLabel || '';
  return SIM_EN.socialLabels[jaLabel] || jaLabel || '';
}

export function locObjectName(idOrJa, lang = currentLang) {
  if (lang !== 'en') return idOrJa || '';
  return SIM_EN.objects[idOrJa] || SIM_EN.objectByJa[idOrJa] || idOrJa || '';
}

export function locPersonalitySummary(summary, lang = currentLang) {
  if (!summary || lang !== 'en') return summary;
  const top = SIM_EN.personalityTags[summary.primary];
  return {
    ...summary,
    primary: top?.label || summary.primary,
    tags: (summary.tags || []).map(tag => SIM_EN.personalityTags[tag]?.label || tag),
    blurb: top?.blurb || summary.blurb,
    preferredActionLabel: top?.action || summary.preferredActionLabel
  };
}

export function locCareActionLabel(jaLabel, lang = currentLang) {
  if (lang !== 'en') return jaLabel || '';
  return SIM_EN.careActionLabels[jaLabel] || jaLabel || '';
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
        sources.push(lang === 'en' ? `${aName} · ${nName}` : `${aName}・${nName}`);
      } else if (Object.values(n.phaseRewards ?? {}).some(goods => id in goods)) {
        sources.push(lang === 'en' ? `${aName} · ${nName} (Night)` : `${aName}・${nName}（夜）`);
      }
    }
  }
  if (craft.some(c => c.out === id)) sources.push(lang === 'en' ? 'Workshop Material Crafting' : '研究所の素材加工');
  if (missions.some(m => id in m.reward)) sources.push(lang === 'en' ? 'Research Request Reward' : '研究課題の報酬');
  if (contests.some(c => id in c.reward || id in c.advanced.reward)) sources.push(lang === 'en' ? 'First-Time Contest Reward' : 'コンテストの初回報酬');
  return sources;
}

export function locMaterialUses(id, lang = currentLang) {
  const uses = [];
  if (Object.values(toys).some(t => id in t.repair)) uses.push(lang === 'en' ? 'Toy Restoration' : '玩具修復');
  if (Object.values(awakening).some(r => id in r.cost)) uses.push(lang === 'en' ? 'Awakening' : '通常覚醒');
  if (evolution.some(r => id in r.cost)) uses.push(lang === 'en' ? 'Evolution' : '進化');
  if (fusion.some(r => id in r.cost)) uses.push(lang === 'en' ? 'Dream Fusion' : '夢融合');
  if (craft.some(c => id in c.cost)) uses.push(lang === 'en' ? 'Material Crafting' : '素材加工');
  if (Object.values(trainingMaterials).some(items => items.includes(id)) || Object.values(species).some(s => s.favorite === id)) {
    uses.push(lang === 'en' ? 'Care & Training' : '育成');
  }
  if (areas.some(a => Object.values(a.nodes).some(n => id in (n.cost ?? {}) || id in (n.permit ?? {})))) {
    uses.push(lang === 'en' ? 'Exploration & Restoration' : '探索・環境修復');
  }
  return uses;
}

export function locToySources(id, lang = currentLang) {
  const sources = [];
  if (starters.some(s => species[s].toy === id)) {
    sources.push(lang === 'en' ? 'Initial Choice · Forest Request' : '初期選択・森の研究課題');
  }
  for (const a of areas) {
    const n = a.nodes.toy;
    const aName = locAreaName(a.id, lang);
    const nName = locNodeName(a.id, 'toy', lang);
    if (n.toys.includes(id)) {
      sources.push(lang === 'en' ? `${aName} · ${nName}` : `${aName}・${nName}`);
    } else if (n.afterClearToys?.includes(id)) {
      sources.push(lang === 'en' ? `${aName} · ${nName} (After Restoration)` : `${aName}・${nName}（環境修復後）`);
    }
  }
  if (contests.some(c => c.toy === id)) sources.push(lang === 'en' ? 'First-Time Contest Reward' : 'コンテストの初回報酬');
  return sources;
}

/* ==========================================================================
   UNTOUCHED `game.mjs` STRING TRANSLATOR
   Translates every reason/status/condition/choice/notice returned by game.mjs
   when in English mode, preserving 100% SHA-256 integrity of game.mjs.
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

const AREA_JA_TO_IDX = new Map(areas.map((a, i) => [a.name, i]));
const MAT_JA_TO_ID = new Map(Object.entries(materials).map(([id, m]) => [m.name, id]));
const REC_JA_TO_ID = new Map(Object.entries(OFFICIAL_GLOSSARY.regionalRecords).map(([id, r]) => [r.ja, id]));
const NODE_JA_TO_EN = new Map();
for (const a of areas) {
  for (const [nid, n] of Object.entries(a.nodes)) {
    NODE_JA_TO_EN.set(n.name, OFFICIAL_GLOSSARY.areas[a.id]?.nodes?.[nid] || n.name);
  }
}

export function locGameMessage(str, lang = currentLang) {
  if (!str || lang !== 'en') return str ?? '';
  if (EXACT_GAME_MSG_EN[str]) return EXACT_GAME_MSG_EN[str];

  // Dynamic patterns from game.mjs
  let m;
  if ((m = str.match(/^研究ランク (\d+) で解放$/))) return `Unlocks at Research Rank ${m[1]}.`;
  if ((m = str.match(/^研究ランク (\d+) が必要$/))) return `Requires Research Rank ${m[1]}.`;
  if ((m = str.match(/^(.+)の修復が必要です$/))) {
    const names = m[1].split('・').map(n => AREA_JA_TO_IDX.has(n) ? locAreaName(AREA_JA_TO_IDX.get(n), 'en') : n);
    return `Requires restoring ${names.join(' & ')}.`;
  }
  if ((m = str.match(/^(.+) が1個必要です$/))) {
    const matId = MAT_JA_TO_ID.get(m[1]);
    return `Requires 1 ${matId ? locMaterialName(matId, 'en') : m[1]}.`;
  }
  if ((m = str.match(/^両方の個体にLv\.(\d+)・親密度(\d+) が必要です$/))) {
    return `Both companions need Lv. ${m[1]} and Bond ${m[2]}.`;
  }
  if ((m = str.match(/^R(\d+)・Lv\.(\d+)・親密度(\d+)・有効探索(\d+)回・([^\s\d]+)(\d+)( が必要)?$/))) {
    const base = `Rank ${m[1]} · Lv. ${m[2]} · Bond ${m[3]} · ${m[4]} Expeditions · ${locStat(m[5], 'en')} ${m[6]}`;
    return m[7] ? `Requires ${base}` : base;
  }
  if ((m = str.match(/^(.+)を調査すると通れます$/))) {
    return `Inspect ${NODE_JA_TO_EN.get(m[1]) || m[1]} to open the path.`;
  }
  if ((m = str.match(/^同じ探索で「(.+)」を起動してください$/))) {
    const nodes = m[1].split('」「').map(n => NODE_JA_TO_EN.get(n) || n);
    return `Activate ${nodes.join(' & ')} during this expedition first.`;
  }
  if ((m = str.match(/^必要な研究：(.+)$/))) {
    const recs = m[1].split('・').map(n => REC_JA_TO_ID.has(n) ? locResearchRecord(REC_JA_TO_ID.get(n), n, 'en') : n);
    return `Required Research: ${recs.join(', ')}`;
  }
  if ((m = str.match(/^先に(.+)を取得してください$/))) {
    const recs = m[1].split('・').map(n => REC_JA_TO_ID.has(n) ? locResearchRecord(REC_JA_TO_ID.get(n), n, 'en') : n);
    return `Record ${recs.join(' & ')} first.`;
  }
  if ((m = str.match(/^(.+)の疲労が上限です$/))) {
    return `${displayPetName(m[1], 'en')} is too tired right now.`;
  }
  if ((m = str.match(/^(.+)の(体力|力|知性|魔力|魅力)(\d+)以上が必要です$/))) {
    return `${displayPetName(m[1], 'en')} needs ${locStat(m[2], 'en')} ${m[3]}+.`;
  }
  if (str.includes('★3以上の素材です') || str.includes('収集・初回修復に必要な在庫が不足します')) {
    const parts = [];
    if (str.includes('★3以上の素材です')) parts.push('★3+ rare material');
    if (str.includes('収集・初回修復に必要な在庫が不足します')) parts.push('Low stock needed for initial restoration');
    return parts.join('. ') + '.';
  }
  // Specialist / pair survey labels: 専門調査 ／ ポルル（発光 6/4） ／ 夢の綿
  if ((m = str.match(/^(複合調査|専門調査) ／ (.+)$/))) {
    const kind = m[1] === '複合調査' ? 'Paired Survey' : 'Specialist Survey';
    const segs = m[2].split(' ／ ');
    const petsPart = segs[0].split('＋').map(seg => {
      const pm = seg.match(/^(.+)（([^ ]+) (\d+)\/(\d+)）$/);
      if (!pm) return seg;
      return `${displayPetName(pm[1], 'en')} (${locSkill(pm[2], 'en')} ${pm[3]}/${pm[4]})`;
    }).join(' + ');
    const matPart = segs[1] ? ` · ${MAT_JA_TO_ID.has(segs[1]) ? locMaterialName(MAT_JA_TO_ID.get(segs[1]), 'en') : segs[1]}` : '';
    return `${kind} · ${petsPart}${matPart}`;
  }
  // Ability choice labels: 環境を修復する ／ ポルルの発光 ／ 夢の綿  or  ポルルの発光
  if (str.includes('の')) {
    const parts = str.split(' ／ ');
    let changed = false;
    const translated = parts.map((part, idx) => {
      if (idx === 0 && EXACT_GAME_MSG_EN[part]) { changed = true; return EXACT_GAME_MSG_EN[part]; }
      // Check regional maintenance label
      for (const a of areas) {
        if (AREA_DATA_EN[a.id] && part === AREA_DATA_EN[a.id].maintenance) return part;
      }
      const sm = part.match(/^(.+)の(発光|飛行|水泳|嗅覚|魔法操作|歌唱|怪力|夢占い)$/);
      if (sm) {
        changed = true;
        return `${displayPetName(sm[1], 'en')}’s ${locSkill(sm[2], 'en')}`;
      }
      if (MAT_JA_TO_ID.has(part)) { changed = true; return locMaterialName(MAT_JA_TO_ID.get(part), 'en'); }
      return part;
    });
    if (changed) return translated.join(' · ');
  }
  // Regional maintenance labels
  const maintMap = {
    '砂糖花の観察と夢結晶の採取': AREA_DATA_EN[0].maintenance,
    '虹の流れの再調律': AREA_DATA_EN[1].maintenance,
    '結晶共鳴の研究': AREA_DATA_EN[2].maintenance,
    '貝殻の旋律の調整': AREA_DATA_EN[3].maintenance,
    '月光周期の観測': AREA_DATA_EN[4].maintenance,
    '夢の循環の維持研究': AREA_DATA_EN[5].maintenance
  };
  for (const [jaM, enM] of Object.entries(maintMap)) {
    if (str === jaM) return enM;
    if (str.startsWith(`${jaM} ／ `)) {
      return `${enM} · ${locGameMessage(str.slice(jaM.length + 3), 'en')}`;
    }
  }
  // Goal record note: `${a.goal}の記録`
  if (str.endsWith('の記録')) {
    const base = str.slice(0, -3);
    const foundArea = areas.find(a => a.goal === base);
    if (foundArea) return `Record: ${AREA_DATA_EN[foundArea.id].goal}`;
  }
  return str;
}

// Sync initial <html lang> when running in browser
syncDocumentLocale(currentLang);
