/* ==========================================================================
   YUMEIRO TOY LAB — STORY LOCALIZATION INDEX (ALL 334 EVENTS · ja / en / es / pt-BR / zh-TW / ko-KR)
   Merges all 11 story maps per target locale and provides live 6-language projection.
   ========================================================================== */

import {getLang} from '../index.mjs';

import {STORIES_ACT1_EN} from './act1-prologue-ch2.mjs';
import {STORIES_ACT2_EN} from './act2-ch3-ch5.mjs';
import {STORIES_ACT3_EN} from './act3-final-epilogue.mjs';
import {STORIES_POSTGAME_EN} from './v33-postgame.mjs';
import {STORIES_SPECIES_PART1_EN} from './v32-species-part1.mjs';
import {STORIES_SPECIES_PART2_EN} from './v32-species-part2.mjs';
import {STORIES_INDIVIDUAL_EN} from './v32-individual.mjs';
import {STORIES_FRIENDSHIP_EN} from './v32-friendship.mjs';
import {STORIES_DAILY_EN} from './v32-daily.mjs';
import {STORIES_ECOLOGY_EN} from './v32-ecology.mjs';
import {STORIES_EMERGENT_EN} from './v32-emergent.mjs';

import {STORIES_ACT1_ES} from '../stories-es/act1-prologue-ch2.mjs';
import {STORIES_ACT2_ES} from '../stories-es/act2-ch3-ch5.mjs';
import {STORIES_ACT3_ES} from '../stories-es/act3-final-epilogue.mjs';
import {STORIES_POSTGAME_ES} from '../stories-es/v33-postgame.mjs';
import {STORIES_SPECIES_PART1_ES} from '../stories-es/v32-species-part1.mjs';
import {STORIES_SPECIES_PART2_ES} from '../stories-es/v32-species-part2.mjs';
import {STORIES_INDIVIDUAL_ES} from '../stories-es/v32-individual.mjs';
import {STORIES_FRIENDSHIP_ES} from '../stories-es/v32-friendship.mjs';
import {STORIES_DAILY_ES} from '../stories-es/v32-daily.mjs';
import {STORIES_ECOLOGY_ES} from '../stories-es/v32-ecology.mjs';
import {STORIES_EMERGENT_ES} from '../stories-es/v32-emergent.mjs';

import {STORIES_ACT1_PT_BR} from '../stories-pt-br/act1-prologue-ch2.mjs';
import {STORIES_ACT2_PT_BR} from '../stories-pt-br/act2-ch3-ch5.mjs';
import {STORIES_ACT3_PT_BR} from '../stories-pt-br/act3-final-epilogue.mjs';
import {STORIES_POSTGAME_PT_BR} from '../stories-pt-br/v33-postgame.mjs';
import {STORIES_SPECIES_PART1_PT_BR} from '../stories-pt-br/v32-species-part1.mjs';
import {STORIES_SPECIES_PART2_PT_BR} from '../stories-pt-br/v32-species-part2.mjs';
import {STORIES_INDIVIDUAL_PT_BR} from '../stories-pt-br/v32-individual.mjs';
import {STORIES_FRIENDSHIP_PT_BR} from '../stories-pt-br/v32-friendship.mjs';
import {STORIES_DAILY_PT_BR} from '../stories-pt-br/v32-daily.mjs';
import {STORIES_ECOLOGY_PT_BR} from '../stories-pt-br/v32-ecology.mjs';
import {STORIES_EMERGENT_PT_BR} from '../stories-pt-br/v32-emergent.mjs';

import {STORIES_ACT1_ZH_TW} from '../stories-zh-tw/act1-prologue-ch2.mjs';
import {STORIES_ACT2_ZH_TW} from '../stories-zh-tw/act2-ch3-ch5.mjs';
import {STORIES_ACT3_ZH_TW} from '../stories-zh-tw/act3-final-epilogue.mjs';
import {STORIES_POSTGAME_ZH_TW} from '../stories-zh-tw/v33-postgame.mjs';
import {STORIES_SPECIES_PART1_ZH_TW} from '../stories-zh-tw/v32-species-part1.mjs';
import {STORIES_SPECIES_PART2_ZH_TW} from '../stories-zh-tw/v32-species-part2.mjs';
import {STORIES_INDIVIDUAL_ZH_TW} from '../stories-zh-tw/v32-individual.mjs';
import {STORIES_FRIENDSHIP_ZH_TW} from '../stories-zh-tw/v32-friendship.mjs';
import {STORIES_DAILY_ZH_TW} from '../stories-zh-tw/v32-daily.mjs';
import {STORIES_ECOLOGY_ZH_TW} from '../stories-zh-tw/v32-ecology.mjs';
import {STORIES_EMERGENT_ZH_TW} from '../stories-zh-tw/v32-emergent.mjs';

import {STORIES_ACT1_KO_KR} from '../stories-ko-kr/act1-prologue-ch2.mjs';
import {STORIES_ACT2_KO_KR} from '../stories-ko-kr/act2-ch3-ch5.mjs';
import {STORIES_ACT3_KO_KR} from '../stories-ko-kr/act3-final-epilogue.mjs';
import {STORIES_POSTGAME_KO_KR} from '../stories-ko-kr/v33-postgame.mjs';
import {STORIES_SPECIES_PART1_KO_KR} from '../stories-ko-kr/v32-species-part1.mjs';
import {STORIES_SPECIES_PART2_KO_KR} from '../stories-ko-kr/v32-species-part2.mjs';
import {STORIES_INDIVIDUAL_KO_KR} from '../stories-ko-kr/v32-individual.mjs';
import {STORIES_FRIENDSHIP_KO_KR} from '../stories-ko-kr/v32-friendship.mjs';
import {STORIES_DAILY_KO_KR} from '../stories-ko-kr/v32-daily.mjs';
import {STORIES_ECOLOGY_KO_KR} from '../stories-ko-kr/v32-ecology.mjs';
import {STORIES_EMERGENT_KO_KR} from '../stories-ko-kr/v32-emergent.mjs';

export const STORY_EN = Object.freeze({
  ...STORIES_ACT1_EN,
  ...STORIES_ACT2_EN,
  ...STORIES_ACT3_EN,
  ...STORIES_POSTGAME_EN,
  ...STORIES_SPECIES_PART1_EN,
  ...STORIES_SPECIES_PART2_EN,
  ...STORIES_INDIVIDUAL_EN,
  ...STORIES_FRIENDSHIP_EN,
  ...STORIES_DAILY_EN,
  ...STORIES_ECOLOGY_EN,
  ...STORIES_EMERGENT_EN
});

export const STORY_ES = Object.freeze({
  ...STORIES_ACT1_ES,
  ...STORIES_ACT2_ES,
  ...STORIES_ACT3_ES,
  ...STORIES_POSTGAME_ES,
  ...STORIES_SPECIES_PART1_ES,
  ...STORIES_SPECIES_PART2_ES,
  ...STORIES_INDIVIDUAL_ES,
  ...STORIES_FRIENDSHIP_ES,
  ...STORIES_DAILY_ES,
  ...STORIES_ECOLOGY_ES,
  ...STORIES_EMERGENT_ES
});

export const STORY_PT_BR = Object.freeze({
  ...STORIES_ACT1_PT_BR,
  ...STORIES_ACT2_PT_BR,
  ...STORIES_ACT3_PT_BR,
  ...STORIES_POSTGAME_PT_BR,
  ...STORIES_SPECIES_PART1_PT_BR,
  ...STORIES_SPECIES_PART2_PT_BR,
  ...STORIES_INDIVIDUAL_PT_BR,
  ...STORIES_FRIENDSHIP_PT_BR,
  ...STORIES_DAILY_PT_BR,
  ...STORIES_ECOLOGY_PT_BR,
  ...STORIES_EMERGENT_PT_BR
});

export const STORY_ZH_TW = Object.freeze({
  ...STORIES_ACT1_ZH_TW,
  ...STORIES_ACT2_ZH_TW,
  ...STORIES_ACT3_ZH_TW,
  ...STORIES_POSTGAME_ZH_TW,
  ...STORIES_SPECIES_PART1_ZH_TW,
  ...STORIES_SPECIES_PART2_ZH_TW,
  ...STORIES_INDIVIDUAL_ZH_TW,
  ...STORIES_FRIENDSHIP_ZH_TW,
  ...STORIES_DAILY_ZH_TW,
  ...STORIES_ECOLOGY_ZH_TW,
  ...STORIES_EMERGENT_ZH_TW
});

export const STORY_KO_KR = Object.freeze({
  ...STORIES_ACT1_KO_KR,
  ...STORIES_ACT2_KO_KR,
  ...STORIES_ACT3_KO_KR,
  ...STORIES_POSTGAME_KO_KR,
  ...STORIES_SPECIES_PART1_KO_KR,
  ...STORIES_SPECIES_PART2_KO_KR,
  ...STORIES_INDIVIDUAL_KO_KR,
  ...STORIES_FRIENDSHIP_KO_KR,
  ...STORIES_DAILY_KO_KR,
  ...STORIES_ECOLOGY_KO_KR,
  ...STORIES_EMERGENT_KO_KR
});

const SPEAKER_EN = Object.freeze({
  'ティティ': 'Titi',
  'セレスティアの夢の残響': "Celestia's Dream Echo",
  'セレスティアの既存記録より': "From Celestia's Existing Notes",
  'セレスティア（過去の記録）': 'Celestia (Past Record)',
  'セレスティア（夢の残響）': 'Celestia (Dream Echo)',
  'セレスティア（研究時代の記録）': 'Celestia (Research Record)',
  'セレスティア（最後の研究記録）': 'Celestia (Final Research Record)',
  'セレスティア': 'Celestia'
});

const SPEAKER_ES = Object.freeze({
  'ティティ': 'Titi',
  'セレスティアの夢の残響': 'Eco de Sueño de Celestia',
  'セレスティアの既存記録より': 'De las notas previas de Celestia',
  'セレスティア（過去の記録）': 'Celestia (Registro pasado)',
  'セレスティア（夢の残響）': 'Celestia (Eco de Sueño)',
  'セレスティア（研究時代の記録）': 'Celestia (Registro de estudio)',
  'セレスティア（最後の研究記録）': 'Celestia (Último registro)',
  'セレスティア': 'Celestia'
});

const SPEAKER_PT_BR = Object.freeze({
  'ティティ': 'Titi',
  'セレスティアの夢の残響': 'Eco de Sonho de Celestia',
  'セレスティアの既存記録より': 'Das Notas Antigas de Celestia',
  'セレスティア（過去の記録）': 'Celestia (Registro Passado)',
  'セレスティア（夢の残響）': 'Celestia (Eco de Sonho)',
  'セレスティア（研究時代の記録）': 'Celestia (Registro de Pesquisa)',
  'セレスティア（最後の研究記録）': 'Celestia (Registro Final)',
  'セレスティア': 'Celestia'
});

const SPEAKER_ZH_TW = Object.freeze({
  'ティティ': '蒂蒂',
  'セレスティアの夢の残響': '賽蕾絲緹亞的夢之殘響',
  'セレスティアの既存記録より': '摘自賽蕾絲緹亞既有紀錄',
  'セレスティア（過去の記録）': '賽蕾絲緹亞（過往紀錄）',
  'セレスティア（夢の残響）': '賽蕾絲緹亞（夢之殘響）',
  'セレスティア（研究時代の記録）': '賽蕾絲緹亞（研究時期紀錄）',
  'セレスティア（最後の研究記録）': '賽蕾絲緹亞（最後的研究紀錄）',
  'セレスティア': '賽蕾絲緹亞'
});

const SPEAKER_KO_KR = Object.freeze({
  'ティティ': '티티',
  'セレスティアの夢の残響': '셀레스티아의 꿈의 잔향',
  'セレスティアの既存記録より': '셀레스티아의 기존 기록에서',
  'セレスティア（過去の記録）': '셀레스티아 (과거의 기록)',
  'セレスティア（夢の残響）': '셀레스티아 (꿈의 잔향)',
  'セレスティア（研究時代の記録）': '셀레스티아 (연구 시절의 기록)',
  'セレスティア（最後の研究記録）': '셀레스티아 (마지막 연구 기록)',
  'セレスティア': '셀레스티아'
});

const DEFAULT_LOCATION_EN = Object.freeze({
  '星屑工房': 'Stardust Workshop',
  '星屑工房・日常': 'Stardust Workshop · Everyday Life',
  '星屑工房・ひとこま': 'Stardust Workshop · Quiet Moment',
  '星屑工房・創発の記録': 'Stardust Workshop · Emergent Record',
  '星屑工房・小さな日常': 'Stardust Workshop · Little Everyday Moment',
  '星屑工房・夕暮れのひとこま': 'Stardust Workshop · Dusk Vignette',
  '星屑工房・夜のひとこま': 'Stardust Workshop · Night Vignette',
  'ユメリア': 'Yumelia'
});

const DEFAULT_LOCATION_ES = Object.freeze({
  '星屑工房': 'Taller Estelar',
  '星屑工房・日常': 'Taller Estelar · Vida cotidiana',
  '星屑工房・ひとこま': 'Taller Estelar · Instante sereno',
  '星屑工房・創発の記録': 'Taller Estelar · Registro emergente',
  '星屑工房・小さな日常': 'Taller Estelar · Pequeño instante',
  '星屑工房・夕暮れのひとこま': 'Taller Estelar · Estampa del ocaso',
  '星屑工房・夜のひとこま': 'Taller Estelar · Estampa nocturna',
  'ユメリア': 'Yumelia'
});

const DEFAULT_LOCATION_PT_BR = Object.freeze({
  '星屑工房': 'Oficina Estelar',
  '星屑工房・日常': 'Oficina Estelar · Dia a Dia',
  '星屑工房・ひとこま': 'Oficina Estelar · Instante Sereno',
  '星屑工房・創発の記録': 'Oficina Estelar · Registro Emergente',
  '星屑工房・小さな日常': 'Oficina Estelar · Pequeno Instante',
  '星屑工房・夕暮れのひとこま': 'Oficina Estelar · Cena do Entardecer',
  '星屑工房・夜のひとこま': 'Oficina Estelar · Cena Noturna',
  'ユメリア': 'Yumelia'
});

const DEFAULT_LOCATION_ZH_TW = Object.freeze({
  '星屑工房': '星屑工房',
  '星屑工房・日常': '星屑工房・日常',
  '星屑工房・ひとこま': '星屑工房・片刻日常',
  '星屑工房・創発の記録': '星屑工房・創發紀錄',
  '星屑工房・小さな日常': '星屑工房・小小日常',
  '星屑工房・夕暮れのひとこま': '星屑工房・暮色片刻',
  '星屑工房・夜のひとこま': '星屑工房・夜之片刻',
  'ユメリア': '夢莉亞'
});

const DEFAULT_LOCATION_KO_KR = Object.freeze({
  '星屑工房': '별가루 공방',
  '星屑工房・日常': '별가루 공방 · 일상',
  '星屑工房・ひとこま': '별가루 공방 · 한 컷 일상',
  '星屑工房・創発の記録': '별가루 공방 · 창발의 기록',
  '星屑工房・小さな日常': '별가루 공방 · 작은 일상',
  '星屑工房・夕暮れのひとこま': '별가루 공방 · 해 질 녘 한 컷',
  '星屑工房・夜のひとこま': '별가루 공방 · 밤의 한 컷',
  'ユメリア': '유메리아'
});

function getStoryMap(lang = getLang()) {
  if (lang === 'en') return STORY_EN;
  if (lang === 'es') return STORY_ES;
  if (lang === 'pt-BR') return STORY_PT_BR;
  if (lang === 'zh-TW') return STORY_ZH_TW;
  if (lang === 'ko-KR') return STORY_KO_KR;
  return null;
}

function getSpeakerMap(lang = getLang()) {
  if (lang === 'en') return SPEAKER_EN;
  if (lang === 'es') return SPEAKER_ES;
  if (lang === 'pt-BR') return SPEAKER_PT_BR;
  if (lang === 'zh-TW') return SPEAKER_ZH_TW;
  if (lang === 'ko-KR') return SPEAKER_KO_KR;
  return null;
}

function getLocationMap(lang = getLang()) {
  if (lang === 'en') return DEFAULT_LOCATION_EN;
  if (lang === 'es') return DEFAULT_LOCATION_ES;
  if (lang === 'pt-BR') return DEFAULT_LOCATION_PT_BR;
  if (lang === 'zh-TW') return DEFAULT_LOCATION_ZH_TW;
  if (lang === 'ko-KR') return DEFAULT_LOCATION_KO_KR;
  return null;
}

export function getStoryTranslation(eventId, lang) {
  if (!eventId) return null;
  const targetLang = lang || getLang();
  const map = getStoryMap(targetLang) || STORY_EN;
  return map[eventId] || null;
}

export function localizeStorySpeaker(speaker, lang = getLang()) {
  if (!speaker || lang === 'ja') return speaker || '';
  const map = getSpeakerMap(lang);
  return (map && map[speaker]) || speaker;
}

export function localizePortraitName(name, lang = getLang()) {
  if (!name || lang === 'ja') return name || '';
  const map = getSpeakerMap(lang);
  return (map && map[name]) || name;
}

export function localizeLocationLabel(label, lang = getLang()) {
  if (!label || lang === 'ja') return label || '';
  const map = getLocationMap(lang);
  return (map && map[label]) || label;
}

export function localizeEventMeta(ev, lang = getLang()) {
  if (!ev) return null;
  const map = getStoryMap(lang);
  if (!map) {
    return {
      title: ev.title || '',
      summary: ev.summary || '',
      albumSummary: ev.albumSummary || ev.summary || '',
      locationLabel: ev.locationLabel || '',
      ambientLine: ev.ambientLine || ev.summary || ''
    };
  }
  const tr = map[ev.id];
  const title = tr?.title || ev.title || '';
  const summary = tr?.summary || ev.summary || '';
  const albumSummary = tr?.albumSummary || tr?.summary || ev.albumSummary || summary;
  const locationLabel = tr?.locationLabel || localizeLocationLabel(ev.locationLabel || '', lang);
  const ambientLine = tr?.ambientLine || tr?.summary || ev.ambientLine || summary;
  return {title, summary, albumSummary, locationLabel, ambientLine};
}

export function localizeStep(eventId, step, lang = getLang()) {
  if (!step) return step;
  const map = getStoryMap(lang);
  if (!map) return step;
  const tr = map[eventId];
  const st = tr?.steps?.[step.id] || null;
  const out = {...step};

  if (step.speaker) {
    out.speaker = st?.speaker || localizeStorySpeaker(step.speaker, lang);
  }
  if (step.name) {
    out.name = st?.name || localizePortraitName(step.name, lang);
  }
  if (step.portraitRightName) {
    out.portraitRightName = st?.portraitRightName || localizePortraitName(step.portraitRightName, lang);
  }
  if (step.bgLabel) {
    out.bgLabel = st?.bgLabel || tr?.locationLabel || localizeLocationLabel(step.bgLabel, lang);
  }
  if (step.label && st?.label) {
    out.label = st.label;
  } else if (step.label && step.type === 'bg') {
    out.label = localizeLocationLabel(step.label, lang);
  }
  if (st?.title !== undefined) out.title = st.title;
  if (st?.text !== undefined) out.text = st.text;
  if (st?.subtext !== undefined) out.subtext = st.subtext;

  if (Array.isArray(step.options)) {
    const optMap = st?.options || null;
    out.options = step.options.map((opt) => ({
      ...opt,
      label: (optMap && optMap[opt.id]) || opt.label
    }));
  }
  return out;
}
