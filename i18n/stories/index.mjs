/* ==========================================================================
   YUMEIRO TOY LAB — STORY LOCALIZATION INDEX (ALL 334 EVENTS)
   Merges all 11 English story maps and provides live ja/en projection helpers.
   ========================================================================== */

import {isEn} from '../index.mjs';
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

export function getStoryTranslation(eventId) {
  return eventId ? STORY_EN[eventId] || null : null;
}

export function localizeStorySpeaker(speaker) {
  if (!speaker || !isEn()) return speaker || '';
  return SPEAKER_EN[speaker] || speaker;
}

export function localizePortraitName(name) {
  if (!name || !isEn()) return name || '';
  return SPEAKER_EN[name] || name;
}

export function localizeLocationLabel(label) {
  if (!label || !isEn()) return label || '';
  return DEFAULT_LOCATION_EN[label] || label;
}

export function localizeEventMeta(ev) {
  if (!ev) return null;
  if (!isEn()) {
    return {
      title: ev.title || '',
      summary: ev.summary || '',
      albumSummary: ev.albumSummary || ev.summary || '',
      locationLabel: ev.locationLabel || '',
      ambientLine: ev.ambientLine || ev.summary || ''
    };
  }
  const tr = STORY_EN[ev.id];
  const title = tr?.title || ev.title || '';
  const summary = tr?.summary || ev.summary || '';
  const albumSummary = tr?.albumSummary || tr?.summary || ev.albumSummary || summary;
  const locationLabel = tr?.locationLabel || localizeLocationLabel(ev.locationLabel || '');
  const ambientLine = tr?.ambientLine || tr?.summary || ev.ambientLine || summary;
  return {title, summary, albumSummary, locationLabel, ambientLine};
}

export function localizeStep(eventId, step) {
  if (!step || !isEn()) return step;
  const tr = STORY_EN[eventId];
  const st = tr?.steps?.[step.id] || null;
  const out = {...step};

  if (step.speaker) {
    out.speaker = st?.speaker || localizeStorySpeaker(step.speaker);
  }
  if (step.name) {
    out.name = st?.name || localizePortraitName(step.name);
  }
  if (step.portraitRightName) {
    out.portraitRightName = st?.portraitRightName || localizePortraitName(step.portraitRightName);
  }
  if (step.bgLabel) {
    out.bgLabel = st?.bgLabel || tr?.locationLabel || localizeLocationLabel(step.bgLabel);
  }
  if (step.label && st?.label) {
    out.label = st.label;
  } else if (step.label && step.type === 'bg') {
    out.label = localizeLocationLabel(step.label);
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
