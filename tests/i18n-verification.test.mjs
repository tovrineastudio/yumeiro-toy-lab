#!/usr/bin/env node
/**
 * YUMEIRO TOY LAB Ver.4.1 — Automated Bilingual Localization & Quality Verification Suite
 *
 * Verifies:
 *  1. 100% story event coverage (all 334 events translated, non-empty English title,
 *     every presentable step ID translated, every choice option translated,
 *     1:1 {{placeholder}} match, zero unintended Japanese characters).
 *  2. 100% structured game data coverage (32 species + lore, 11 toys, 31 materials,
 *     6 areas + 44 nodes, 13 regional research records, 12 missions, 3 contests,
 *     18 advanced research tasks, 12 phenomena, 15 achievements/titles, UI_STRINGS).
 *  3. Live mid-story ja <-> en switching preserves eventId, stepIndex, and BGM,
 *     and emits clean English text without stray Japanese characters.
 *  4. Custom Toymel names are preserved verbatim across ja <-> en while canonical
 *     default names localize cleanly.
 *  5. Bidirectional JP/EN save compatibility and untouched SAVE key ('yumeiro-toy-lab-v1').
 *  6. All 6 Research Journal tabs + Story Overlay render cleanly in EN mode with
 *     zero undefined/NaN and zero unintended Japanese text.
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { species, toys, materials, areas, missions } from '../data.mjs';
import { regionalResearch } from '../research.mjs';
import * as game from '../game.mjs';
import { ensureSimState } from '../sim/simulation-save.mjs';
import { ensureStoryState } from '../story/story-save.mjs';
import { ensureV33State, syncPostGameUnlock } from '../story/v33-research-engine.mjs';
import { ALL_STORY_EVENTS, createMainStoryEngine } from '../story/story-registry.mjs';
import {
  ADVANCED_RESEARCH_TASKS,
  PHENOMENA_ENCYCLOPEDIA,
  RESEARCH_ACHIEVEMENTS,
  RESEARCH_FIELDS,
} from '../story/v33-research-data.mjs';
import { renderStoryJournalScreen, renderStoryOverlay } from '../story/story-ui.mjs';
import {
  DEFAULT_LANG,
  LANG_STORAGE_KEY,
  getLang,
  setLang,
  displayPetName,
  locSpecies,
  locSpeciesName,
  locSpeciesLore,
  locToy,
  locMaterial,
  locArea,
  locNodeName,
  locNodeDesc,
  locResearchRecord,
  locMission,
  locContest,
  locResearchField,
  locResearchTask,
  locPhenomenon,
  locAchievement,
  locGameMessage,
} from '../i18n/index.mjs';
import { UI_STRINGS } from '../i18n/ui-en.mjs';
import { STORY_EN, localizeStep } from '../i18n/stories/index.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const JP_RE = /[\u3040-\u30ff\u4e00-\u9faf\uff00-\uffef]/;
const MUSTACHE_RE = /\{\{[^}]+\}\}/g;
const BRACE_VAR_RE = /\{[a-zA-Z0-9_]+\}/g;

let passed = 0;
async function test(name, fn) {
  try {
    await fn();
    passed += 1;
    console.log(`  [PASS] ${name}`);
  } catch (err) {
    console.error(`  [FAIL] ${name}`);
    console.error(err);
    process.exitCode = 1;
  }
}

function extractVars(str, re) {
  return [...new Set((String(str || '').match(re) || []))].sort();
}

console.log('=== YUMEIRO TOY LAB Ver.4.1 i18n Verification Suite ===');

await test('1. All 334 story events have complete, clean English translations with matching placeholders', () => {
  assert.equal(ALL_STORY_EVENTS.length, 334, `Expected 334 story events, got ${ALL_STORY_EVENTS.length}`);
  const presentableTypes = new Set(['dialogue', 'narration', 'choice', 'memoryMontage']);
  const missingEvents = [];
  const badTitles = [];
  const missingSteps = [];
  const missingOptions = [];
  const placeholderMismatches = [];
  const strayJp = [];

  for (const ev of ALL_STORY_EVENTS) {
    const tr = STORY_EN[ev.id];
    if (!tr) {
      missingEvents.push(ev.id);
      continue;
    }
    if (!tr.title || typeof tr.title !== 'string' || !tr.title.trim()) {
      badTitles.push(`${ev.id}: empty title`);
    } else if (JP_RE.test(tr.title)) {
      badTitles.push(`${ev.id}: JP in title -> ${tr.title}`);
    }
    if (tr.summary && JP_RE.test(tr.summary)) {
      strayJp.push(`${ev.id}.summary: ${tr.summary}`);
    }
    const stepsMap = tr.steps || {};
    for (const step of ev.steps || []) {
      if (!presentableTypes.has(step.type)) continue;
      const stepTr = stepsMap[step.id];
      if (!stepTr) {
        missingSteps.push(`${ev.id}:${step.id} (${step.type})`);
        continue;
      }
      if (step.type === 'memoryMontage') {
        const lines = Array.isArray(stepTr.lines) ? stepTr.lines : (typeof stepTr === 'string' ? [stepTr] : []);
        if (!lines.length && step.lines?.length) {
          missingSteps.push(`${ev.id}:${step.id} (empty montage lines)`);
        }
        const jaVars = extractVars((step.lines || []).join(' '), MUSTACHE_RE);
        const enVars = extractVars(lines.join(' '), MUSTACHE_RE);
        if (JSON.stringify(jaVars) !== JSON.stringify(enVars)) {
          placeholderMismatches.push(`${ev.id}:${step.id} montage vars JA=${jaVars} EN=${enVars}`);
        }
        if (JP_RE.test(lines.join(' '))) {
          strayJp.push(`${ev.id}:${step.id} montage: ${lines.join(' | ')}`);
        }
      } else {
        const enText = typeof stepTr === 'string' ? stepTr : (stepTr.text ?? stepTr.prompt ?? '');
        const jaText = step.text ?? step.prompt ?? '';
        if (jaText && !enText.trim()) {
          missingSteps.push(`${ev.id}:${step.id} (empty text)`);
        }
        const jaVars = extractVars(jaText, MUSTACHE_RE);
        const enVars = extractVars(enText, MUSTACHE_RE);
        if (JSON.stringify(jaVars) !== JSON.stringify(enVars)) {
          placeholderMismatches.push(`${ev.id}:${step.id} vars JA=${jaVars} EN=${enVars}`);
        }
        if (JP_RE.test(enText)) {
          strayJp.push(`${ev.id}:${step.id}: ${enText}`);
        }
      }
      if (step.type === 'choice' && Array.isArray(step.options)) {
        const trOpts = typeof stepTr === 'object' ? (stepTr.options || {}) : {};
        for (const opt of step.options) {
          const enOpt = Array.isArray(trOpts)
            ? trOpts.find((o) => o && o.id === opt.id)
            : trOpts[opt.id];
          const label = typeof enOpt === 'string' ? enOpt : enOpt?.label;
          if (!label || !String(label).trim()) {
            missingOptions.push(`${ev.id}:${step.id}:${opt.id}`);
          } else {
            if (JP_RE.test(label)) strayJp.push(`${ev.id}:${step.id}:${opt.id}: ${label}`);
            const jaOV = extractVars(opt.label, MUSTACHE_RE);
            const enOV = extractVars(label, MUSTACHE_RE);
            if (JSON.stringify(jaOV) !== JSON.stringify(enOV)) {
              placeholderMismatches.push(`${ev.id}:${step.id}:${opt.id} opt vars JA=${jaOV} EN=${enOV}`);
            }
          }
        }
      }
    }
  }

  assert.deepEqual(missingEvents, [], `Missing events: ${missingEvents.slice(0, 10).join(', ')}`);
  assert.deepEqual(badTitles, [], `Bad titles: ${badTitles.slice(0, 10).join('; ')}`);
  assert.deepEqual(missingSteps, [], `Missing steps (${missingSteps.length}): ${missingSteps.slice(0, 10).join(', ')}`);
  assert.deepEqual(missingOptions, [], `Missing options: ${missingOptions.slice(0, 10).join(', ')}`);
  assert.deepEqual(placeholderMismatches, [], `Placeholder mismatches: ${placeholderMismatches.slice(0, 10).join('; ')}`);
  assert.deepEqual(strayJp, [], `Stray Japanese in EN stories (${strayJp.length}): ${strayJp.slice(0, 10).join('; ')}`);
});

await test('2. All structured game data (32 species, 11 toys, 31 materials, 6 areas/44 nodes, 13 records, 12 missions, 3 contests, 18 tasks, 12 phenomena, 15 achievements, UI_STRINGS) localized cleanly', () => {
  const issues = [];
  const checkClean = (label, val) => {
    if (!val || typeof val !== 'string' || !val.trim()) issues.push(`${label}: empty`);
    else if (JP_RE.test(val)) issues.push(`${label}: JP found -> ${val}`);
  };

  // 32 species + lore
  const spIds = Object.keys(species);
  assert.equal(spIds.length, 32);
  for (const id of spIds) {
    const sp = locSpecies(id, 'en');
    checkClean(`species.${id}.name`, sp.name);
    checkClean(`species.${id}.appearance`, sp.appearance);
    checkClean(`species.${id}.personality`, sp.personality);
    checkClean(`species.${id}.ecology`, sp.ecology);
    checkClean(`species.${id}.favorite`, sp.favorite);
    const lore = locSpeciesLore(id, null, 'en');
    checkClean(`speciesLore.${id}.habitat`, lore?.habitat);
    checkClean(`speciesLore.${id}.cry`, lore?.cry);
    checkClean(`speciesLore.${id}.speciesTrait`, lore?.speciesTrait);
    checkClean(`speciesLore.${id}.individualNote`, lore?.individualNote);
    checkClean(`speciesLore.${id}.celestiaNote`, lore?.celestiaNote);
  }

  // 11 toys
  const toyIds = Object.keys(toys);
  assert.equal(toyIds.length, 11);
  for (const id of toyIds) {
    const t = locToy(id, 'en');
    checkClean(`toy.${id}.name`, t.name);
    checkClean(`toy.${id}.appearance`, t.appearance);
    checkClean(`toy.${id}.discoveryText`, t.discoveryText);
  }

  // 31 materials
  const matIds = Object.keys(materials);
  assert.equal(matIds.length, 31);
  for (const id of matIds) {
    const m = locMaterial(id, 'en');
    checkClean(`material.${id}.name`, m.name);
    checkClean(`material.${id}.desc`, m.desc);
  }

  // 6 areas + 44 nodes + 13 regional records
  assert.equal(areas.length, 6);
  let nodeCount = 0;
  let recordCount = 0;
  for (let i = 0; i < areas.length; i++) {
    const a = locArea(i, 'en');
    checkClean(`area.${i}.name`, a.name);
    checkClean(`area.${i}.subtitle`, a.subtitle);
    checkClean(`area.${i}.goal`, a.goal);
    checkClean(`area.${i}.line`, a.line);
    for (const nodeId of Object.keys(areas[i].nodes)) {
      nodeCount += 1;
      checkClean(`area.${i}.node.${nodeId}.name`, locNodeName(i, nodeId, 'en'));
      checkClean(`area.${i}.node.${nodeId}.desc`, locNodeDesc(i, nodeId, 'en'));
    }
    for (const rec of regionalResearch[i].required) {
      recordCount += 1;
      checkClean(`record.${rec.id}`, locResearchRecord(rec.id, rec.name, 'en'));
    }
  }
  assert.equal(nodeCount, 44);
  assert.equal(recordCount, 13);

  // 12 missions
  assert.equal(missions.length, 12);
  for (const m of missions) {
    const ml = locMission(m, 'en');
    checkClean(`mission.${m.id}.title`, ml.title);
    checkClean(`mission.${m.id}.desc`, ml.desc);
  }

  // 3 contests
  assert.equal(game.contests.length, 3);
  game.contests.forEach((c, idx) => {
    const cl = locContest(c, idx, 'en');
    checkClean(`contest.${idx}.name`, cl.name);
    checkClean(`contest.${idx}.title`, cl.title);
    checkClean(`contest.${idx}.advanced.title`, cl.advanced.title);
  });

  // 6 research fields + 18 advanced research tasks
  assert.equal(RESEARCH_FIELDS.length, 6);
  for (const f of RESEARCH_FIELDS) {
    const fl = locResearchField(f, 'en');
    checkClean(`field.${f.id}.name`, fl.name);
    checkClean(`field.${f.id}.subtitle`, fl.subtitle);
    checkClean(`field.${f.id}.description`, fl.description);
  }
  assert.equal(ADVANCED_RESEARCH_TASKS.length, 18);
  for (const task of ADVANCED_RESEARCH_TASKS) {
    const tl = locResearchTask(task, 'en');
    checkClean(`task.${task.id}.title`, tl.title);
    checkClean(`task.${task.id}.purpose`, tl.purpose);
    checkClean(`task.${task.id}.observationMethod`, tl.observationMethod);
    checkClean(`task.${task.id}.simOnHint`, tl.simOnHint);
    checkClean(`task.${task.id}.simOffHint`, tl.simOffHint);
  }

  // 12 phenomena
  assert.equal(PHENOMENA_ENCYCLOPEDIA.length, 12);
  for (const ph of PHENOMENA_ENCYCLOPEDIA) {
    const pl = locPhenomenon(ph, 'en');
    checkClean(`phenomenon.${ph.id}.name`, pl.name);
    checkClean(`phenomenon.${ph.id}.desc`, pl.desc);
    checkClean(`phenomenon.${ph.id}.hint`, pl.hint);
    checkClean(`phenomenon.${ph.id}.studyNote`, pl.studyNote);
  }

  // 15 achievements
  assert.equal(RESEARCH_ACHIEVEMENTS.length, 15);
  for (const ach of RESEARCH_ACHIEVEMENTS) {
    const al = locAchievement(ach, 'en');
    checkClean(`achievement.${ach.id}.name`, al.name);
    checkClean(`achievement.${ach.id}.title`, al.title);
    checkClean(`achievement.${ach.id}.desc`, al.desc);
  }

  // UI_STRINGS completeness & placeholder parity
  const uiKeys = Object.keys(UI_STRINGS);
  assert.ok(uiKeys.length >= 100, `Expected >=100 UI_STRINGS keys, got ${uiKeys.length}`);
  const allowedBilingualKeys = new Set(['lang.label', 'lang.ja', 'settings.langSection']);
  const allowedPluralKeys = new Set(['phenom.alertTitle']);
  for (const key of uiKeys) {
    const entry = UI_STRINGS[key];
    if (!entry || !entry.ja || !entry.en) {
      issues.push(`UI_STRINGS.${key}: missing ja or en`);
      continue;
    }
    if (!allowedBilingualKeys.has(key) && JP_RE.test(entry.en)) {
      issues.push(`UI_STRINGS.${key}: JP in en -> ${entry.en}`);
    }
    if (!allowedPluralKeys.has(key)) {
      const jaVars = extractVars(entry.ja, BRACE_VAR_RE);
      const enVars = extractVars(entry.en, BRACE_VAR_RE);
      if (JSON.stringify(jaVars) !== JSON.stringify(enVars)) {
        issues.push(`UI_STRINGS.${key}: placeholder mismatch JA=${jaVars} EN=${enVars}`);
      }
    }
  }

  assert.deepEqual(issues, [], `Data localization issues (${issues.length}): ${issues.slice(0, 12).join(' | ')}`);
});

await test('3. Live ja <-> en switch mid-dialogue preserves eventId, stepIndex, BGM and produces clean English', () => {
  setLang('ja', { persist: false, notify: false });
  const g = game.fresh();
  while (g.stage === 'opening') game.advanceOpening(g);
  game.choose(g, 'por');
  game.repair(g, g.toys[0].uid);
  game.awaken(g, g.toys[0].uid, 'por', { ...species.por.cost });
  ensureSimState(g);
  ensureStoryState(g);
  ensureV33State(g);

  const bgmLog = [];
  const engine = createMainStoryEngine({
    onBgm: (track) => bgmLog.push(track),
  });
  engine.bindContext({ g, simStory: null, simEnabled: true, screen: 'lab' });

  const started = engine.startEvent('ch0_01_grandmothers_letter', { mode: 'live', bypassConditionGate: true });
  assert.equal(started, true, 'ch0_01_grandmothers_letter should start');

  const vsJa = engine.getViewState();
  assert.equal(vsJa.active, true);
  assert.equal(vsJa.eventId, 'ch0_01_grandmothers_letter');
  assert.ok(JP_RE.test(vsJa.text), `Expected Japanese text in ja mode, got: ${vsJa.text}`);
  const stepBefore = vsJa.stepIndex;
  const bgmLogLenBefore = bgmLog.length;

  // Switch language to English WITHOUT resetting engine
  setLang('en', { persist: false, notify: false });
  const vsEn = engine.getViewState();
  assert.equal(vsEn.active, true);
  assert.equal(vsEn.eventId, 'ch0_01_grandmothers_letter');
  assert.equal(vsEn.stepIndex, stepBefore, 'stepIndex must not reset on language switch');
  assert.equal(bgmLog.length, bgmLogLenBefore, 'BGM must not restart or change on language switch');
  assert.ok(vsEn.text.length > 0 && !JP_RE.test(vsEn.text), `Expected clean English text, got: ${vsEn.text}`);
  assert.ok(!JP_RE.test(vsEn.title), `Expected clean English title, got: ${vsEn.title}`);

  // Also test pg_06_01 and pg_06_02 BGM preservation in English mode
  engine.resetTransient();
  const startedPg1 = engine.startEvent('pg_06_01_little_symbiosis_monograph', { mode: 'live', bypassConditionGate: true });
  assert.equal(startedPg1, true);
  const pg1State = engine.getViewState();
  assert.equal(bgmLog.at(-1), 'story-emotional');
  assert.ok(!JP_RE.test(pg1State.text), `Expected clean English text in pg_06_01, got: ${pg1State.text}`);

  engine.resetTransient();
  const startedPg2 = engine.startEvent('pg_06_02_dreams_yet_to_be_born', { mode: 'live', bypassConditionGate: true });
  assert.equal(startedPg2, true);
  const pg2State = engine.getViewState();
  assert.equal(bgmLog.at(-1), 'story-hope');
  assert.ok(!JP_RE.test(pg2State.text), `Expected clean English text in pg_06_02, got: ${pg2State.text}`);

  setLang('ja', { persist: false, notify: false });
});

await test('4. Custom Toymel names are preserved verbatim across ja <-> en while defaults localize', () => {
  const defaultPor = { id: 'por', name: 'ポルル' };
  const customJa = { id: 'por', name: 'ミミ', customName: true };
  const customEn = { id: 'pap', name: 'Mochi', customName: true };
  const legacyCustomNoFlag = { id: 'luc', name: 'ほしちゃん' };

  setLang('ja', { persist: false, notify: false });
  assert.equal(displayPetName(defaultPor), 'ポルル');
  assert.equal(displayPetName(customJa), 'ミミ');
  assert.equal(displayPetName(customEn), 'Mochi');
  assert.equal(displayPetName(legacyCustomNoFlag), 'ほしちゃん');

  setLang('en', { persist: false, notify: false });
  assert.equal(displayPetName(defaultPor), locSpeciesName('por', 'en'));
  assert.equal(displayPetName(defaultPor), 'Poruru');
  assert.equal(displayPetName(customJa), 'ミミ');
  assert.equal(displayPetName(customEn), 'Mochi');
  assert.equal(displayPetName(legacyCustomNoFlag), 'ほしちゃん');

  setLang('ja', { persist: false, notify: false });
});

await test('5. Bidirectional JP/EN save compatibility, default language ja, and unchanged SAVE key', () => {
  assert.equal(DEFAULT_LANG, 'ja');
  assert.equal(LANG_STORAGE_KEY, 'yumeiro-toy-lab-lang-v1');
  assert.equal(game.SAVE, 'yumeiro-toy-lab-v1');

  // Create save in ja, encode, switch to en, decode, mutate, encode, switch to ja, decode
  setLang('ja', { persist: false, notify: false });
  const g1 = game.fresh();
  while (g1.stage === 'opening') game.advanceOpening(g1);
  game.choose(g1, 'pap');
  game.repair(g1, g1.toys[0].uid);
  const p = game.awaken(g1, g1.toys[0].uid, 'pap', { ...species.pap.cost });
  p.name = 'モコ';
  p.customName = true;
  ensureSimState(g1);
  ensureStoryState(g1);
  ensureV33State(g1);
  const serialized = JSON.stringify(g1);

  setLang('en', { persist: false, notify: false });
  const decodedEn = game.decode(serialized);
  assert.equal(decodedEn.pets.length, 1);
  assert.equal(displayPetName(decodedEn.pets[0]), 'モコ');
  // Core gameplay message translator works cleanly in EN
  const translatedReason = locGameMessage('行動力が不足しています', 'en');
  assert.ok(translatedReason.length > 0 && !JP_RE.test(translatedReason), `Got: ${translatedReason}`);

  const reserialized = JSON.stringify(decodedEn);
  setLang('ja', { persist: false, notify: false });
  const decodedJa = game.decode(reserialized);
  assert.equal(decodedJa.pets[0].name, 'モコ');
  assert.equal(decodedJa.v, g1.v);
});

await test('6. All 6 Research Journal tabs and Story Overlay render cleanly in EN mode (no undefined, NaN, or stray Japanese)', () => {
  setLang('en', { persist: false, notify: false });
  const g = game.fresh();
  while (g.stage === 'opening') game.advanceOpening(g);
  game.choose(g, 'por');
  game.repair(g, g.toys[0].uid);
  game.awaken(g, g.toys[0].uid, 'por', { ...species.por.cost });
  ensureSimState(g);
  ensureStoryState(g);
  ensureV33State(g);
  g.cleared = [0, 1, 2, 3, 4, 5];
  g.ending = true;
  syncPostGameUnlock(g);

  const engine = createMainStoryEngine();
  engine.bindContext({ g, simStory: null, simEnabled: true, screen: 'lab' });

  const tabs = ['chapters', 'life', 'research', 'phenomena', 'album', 'archive'];
  for (const tab of tabs) {
    const html = renderStoryJournalScreen(g, engine, { journalTab: tab });
    assert.ok(html && html.length > 200, `Tab ${tab} rendered too short`);
    assert.ok(!html.includes('undefined'), `Tab ${tab} contains 'undefined'`);
    assert.ok(!html.includes('NaN'), `Tab ${tab} contains 'NaN'`);
    // Strip HTML tags and inspect visible text for stray Japanese
    const textOnly = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    const jpMatch = textOnly.match(JP_RE);
    assert.equal(jpMatch, null, `Tab ${tab} contains stray Japanese character "${jpMatch?.[0]}" near: ${textOnly.slice(Math.max(0, (jpMatch?.index ?? 0) - 30), (jpMatch?.index ?? 0) + 40)}`);
  }

  // Story overlay in EN mode
  assert.equal(engine.startEvent('ch0_01_grandmothers_letter', { mode: 'live', bypassConditionGate: true }), true);
  const vs = engine.getViewState();
  const overlayHtml = renderStoryOverlay(vs, { displayedText: vs.text, showBacklog: false });
  assert.ok(!overlayHtml.includes('undefined') && !overlayHtml.includes('NaN'));
  const overlayText = overlayHtml.replace(/<[^>]+>/g, ' ');
  assert.equal(overlayText.match(JP_RE), null, `Story overlay contains stray Japanese: ${overlayText}`);

  // Verify PWA sync includes i18n files
  const swSource = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  assert.ok(swSource.includes('./i18n/index.mjs'), 'sw.js must precache ./i18n/index.mjs');
  assert.ok(swSource.includes('./i18n/stories/index.mjs'), 'sw.js must precache ./i18n/stories/index.mjs');

  setLang('ja', { persist: false, notify: false });
});

console.log(`\nResult: ${passed} passed, ${process.exitCode ? 'FAILED' : '0 failed'}`);
