import assert from 'node:assert/strict';
import * as game from '../game.mjs';
import { areas, species } from '../data.mjs';
import { regionalResearch } from '../research.mjs';
import { ensureStoryState } from '../story/story-save.mjs';
import {
  V33_SCHEMA_VERSION,
  ensureV33State,
  sanitizeV33State,
  syncPostGameUnlock,
  evaluateAllResearchTasks,
  recordObservation,
  confirmResearchTask,
} from '../story/v33-research-engine.mjs';

function makeBaseClearedState() {
  const g = game.fresh();
  g.stage = 'lab';
  g.starter = 'por';
  g.clear = true;
  g.ending = true;
  g.done = [0, 1, 2, 3, 4, 5];
  g.open = [0, 1, 2, 3, 4, 5];
  for (const i of g.done) {
    g.regions[i].records = regionalResearch[i].required.map((q) => q.id);
  }
  g.rp = 180;
  g.day = 40;
  g.tick = 120;
  g.area = 5;
  g.research = 500;
  g.serial = 3;
  g.pets = [
    { uid: 1, id: 'por', name: 'ポルル', bond: 10, xp: 76, bonus: [5, 5, 5, 5, 5], fatigue: 0, trips: 5, legacyTrips: 0, uses: 5, history: [] },
    { uid: 2, id: 'pap', name: 'パピュロン', bond: 10, xp: 76, bonus: [5, 5, 5, 5, 5], fatigue: 0, trips: 5, legacyTrips: 0, uses: 5, history: [] },
    { uid: 3, id: 'cot', name: 'コットンラビ', bond: 10, xp: 76, bonus: [5, 5, 5, 5, 5], fatigue: 0, trips: 5, legacyTrips: 0, uses: 5, history: [] },
  ];
  g.party = [1, 2, 3];
  g.catalog.species = ['por', 'pap', 'cot'];
  g.catalog.areas = [0, 1, 2, 3, 4, 5];

  const story = ensureStoryState(g);
  story.completed = [
    'ch0_01_atelier_morning',
    'ch1_01_forest_departure',
    'ch6_04_dream_circulation_restored',
    'ch7_05_new_dream_era',
    'pg_01_01_new_morning_lab',
    'pg_01_02_celestia_final_margin',
    'pg_01_03_small_question',
  ];
  story.unlockedReplays = [...story.completed];
  return g;
}

function reloadRoundTrip(g) {
  const decoded = game.decode(JSON.stringify(g));
  ensureStoryState(decoded);
  ensureV33State(decoded);
  syncPostGameUnlock(decoded);
  return decoded;
}

function extractChoiceUsedSkills(choiceObj) {
  if (!choiceObj) return [];
  const usedPets = Array.isArray(choiceObj.steps) && Array.isArray(choiceObj.pets)
    ? choiceObj.pets
    : (choiceObj.pet ? [choiceObj.pet] : []);
  return [...new Set(usedPets.map((p) => species[p.id]?.skill).filter(Boolean))];
}

function performFormalExpeditionForTwoSkills(g) {
  for (const p of g.pets) p.fatigue = 0;
  assert.equal(game.depart(g, 0), true, 'depart area 0');
  const areaDef = areas[0];

  // Move start -> gather -> use cot (嗅覚)
  assert.ok(game.move(g, 'gather'));
  const gatherChoices = game.choices(g);
  const scentChoice = gatherChoices.find((c) => extractChoiceUsedSkills(c).includes('嗅覚') && !game.actionReason(g, c));
  assert.ok(scentChoice, 'scent skill choice should be available at gather');
  assert.ok(game.exploreAction(g, scentChoice.kind));
  recordObservation(g, {
    dedupeKey: `explore:${g.tick}:0:gather:${scentChoice.kind}`,
    kind: 'explore',
    areaId: 0,
    phase: g.trip.phase,
    petUids: g.party,
    usedSkills: extractChoiceUsedSkills(scentChoice),
    summary: 'こんぺいとうの森で嗅覚を使って採取した。',
  });

  // Boundary check: after 1 distinct skill, A01 must STILL not be claimable
  const midA01 = evaluateAllResearchTasks(g).find((t) => t.id === 'A01');
  assert.ok(
    midA01.status === 'available' || midA01.status === 'active',
    `A01 must remain available/active (not claimable) after only 1 formal expedition skill, got ${midA01.status}`
  );
  assert.equal(confirmResearchTask(g, 'A01').ok, false, 'A01 confirm must fail with 1 skill');

  // Move gather -> dark -> use por (発光)
  assert.ok(game.move(g, 'dark'));
  const darkChoices = game.choices(g);
  const lightChoice = darkChoices.find((c) => extractChoiceUsedSkills(c).includes('発光') && !game.actionReason(g, c));
  assert.ok(lightChoice, 'light skill choice should be available at dark');
  assert.ok(game.exploreAction(g, lightChoice.kind));
  recordObservation(g, {
    dedupeKey: `explore:${g.tick}:0:dark:${lightChoice.kind}`,
    kind: 'explore',
    areaId: 0,
    phase: g.trip.phase,
    petUids: g.party,
    usedSkills: extractChoiceUsedSkills(lightChoice),
    summary: 'こんぺいとうの森で発光を使って障害を照らした。',
  });

  const usedUids = new Set(Object.values(g.trip.usedAt || {}).filter((u) => Number.isInteger(u)));
  const tripUsedSkills = [...new Set([...usedUids].map((u) => species[g.pets.find((p) => p.uid === u)?.id]?.skill).filter(Boolean))];
  const phase = g.trip.phase;
  game.returnLab(g);
  recordObservation(g, {
    dedupeKey: `return:${g.tick}:0`,
    kind: 'returnLab',
    areaId: 0,
    phase,
    petUids: g.party,
    usedSkills: tripUsedSkills,
    summary: `${areaDef.name}から帰還した。`,
  });
}

console.log('=== Ver.3.3.2 Legacy A01 Migration Verification ===\n');

// ---------------------------------------------------------------------------
// CASE 1: Old Ver.3.3 save with ONLY Lab observation & unconfirmed A01
// ---------------------------------------------------------------------------
{
  const legacyG = makeBaseClearedState();
  // Exact structure produced by old Ver.3.3 after 1 Lab observation + 1 already-confirmed M01
  legacyG.story.v33 = {
    version: 1,
    unlocked: true,
    unlockedAtDay: 36,
    selectedTaskId: 'A01',
    tasks: {
      M01: { completed: true, completedAtDay: 38, essaySnapshot: { fact: '既存成果', comparison: '', unknown: '', nextInquiry: '', evidenceLines: [] } },
    },
    observations: [
      {
        id: 'v33_obs_1',
        dedupeKey: 'manual_lab:undefined:0:1,2,3',
        kind: 'coplay',
        areaId: null,
        phase: 0,
        petUids: [1, 2, 3],
        speciesIds: ['por', 'pap', 'cot'],
        skills: ['発光', '飛行', '嗅覚'],
        phenomenonId: null,
        summary: '星屑工房で仲間たちの暮らしと仕草を観察し、記録に残した。',
        day: 40,
        postClear: true,
        isComparison: false,
        sourceRef: null,
      },
    ],
    obsSeq: 1,
    aggregates: {
      postClearObsCount: 1,
      postClearVisitedAreas: [],
      postClearAreaPhases: {},
      postClearAreaObsCount: {},
      postClearPhasesObserved: [],
      observedPetUids: [1, 2, 3],
      observedSpeciesIds: ['por', 'pap', 'cot'],
      skillsObserved: ['発光', '飛行', '嗅覚'],
      multiSkillObsCount: 1,
      tripleSkillObsCount: 1,
      coplayObsCount: 1,
      careObsCount: 0,
      returnWithPartyCount: 0,
      lineageObsCount: 0,
      comparisonCount: 0,
      freeObsCount: 1,
      petActionCountByUid: { '1': 1, '2': 1, '3': 1 },
    },
    phenomena: {},
    achievements: {},
    equippedTitleId: null,
    selectedGoalId: null,
    milestones: {
      postGameStart: { day: 36, label: 'クリア後の新しい研究を開始', detail: '既存記録' },
    },
    seenObservationKeys: ['manual_lab:undefined:0:1,2,3'],
  };

  // Even BEFORE ensureV33State runs, pure evaluateAllResearchTasks must NOT report A01 claimable
  const preTasks = evaluateAllResearchTasks(legacyG);
  assert.notEqual(preTasks.find((t) => t.id === 'A01').status, 'claimable', 'Raw legacy save must not show A01 claimable');

  // Migrate via normal load/import flow
  let g = reloadRoundTrip(legacyG);
  assert.equal(g.story.v33.version, V33_SCHEMA_VERSION, 'Migrated version must be 2');
  assert.deepEqual(g.story.v33.aggregates.skillsObserved, [], 'Bogus Lab skillsObserved must be cleared');
  assert.equal(g.story.v33.aggregates.multiSkillObsCount, 0, 'Bogus multiSkillObsCount must be cleared');
  assert.equal(g.story.v33.aggregates.tripleSkillObsCount, 0, 'Bogus tripleSkillObsCount must be cleared');
  assert.deepEqual(g.story.v33.observations[0].skills, [], 'Lab observation entry skills must be cleared');

  // Verify A01 CANNOT be confirmed
  const tasksAfterLoad = evaluateAllResearchTasks(g);
  assert.equal(tasksAfterLoad.find((t) => t.id === 'A01').status, 'active', 'Selected unconfirmed A01 must revert to active (not claimable)');
  assert.equal(confirmResearchTask(g, 'A01').ok, false, 'confirmResearchTask(A01) must fail after legacy migration');

  // Verify legitimate data is completely preserved (NOT wiped!)
  assert.equal(g.story.v33.observations.length, 1, 'Legitimate Lab observation entry must be preserved');
  assert.equal(g.story.v33.aggregates.postClearObsCount, 1, 'postClearObsCount must be preserved');
  assert.equal(g.story.v33.aggregates.coplayObsCount, 1, 'coplayObsCount must be preserved');
  assert.equal(g.story.v33.aggregates.freeObsCount, 1, 'freeObsCount must be preserved');
  assert.equal(tasksAfterLoad.find((t) => t.id === 'L01').status, 'claimable', 'Legitimate L01 from Lab observation must remain claimable');
  assert.equal(g.story.v33.tasks.M01?.completed, true, 'Previously confirmed M01 must remain completed');
  assert.ok(g.story.completed.includes('pg_01_03_small_question'), 'Existing story progress must be preserved');

  // Now perform genuine formal expedition using 2 distinct skills -> A01 MUST become claimable & confirmable!
  performFormalExpeditionForTwoSkills(g);
  assert.deepEqual(g.story.v33.aggregates.skillsObserved, ['嗅覚', '発光'], 'Only genuinely used formal expedition skills recorded');
  assert.equal(evaluateAllResearchTasks(g).find((t) => t.id === 'A01').status, 'claimable', 'A01 must be claimable after 2 real expedition skills');
  assert.equal(confirmResearchTask(g, 'A01').ok, true, 'A01 must confirm after 2 real expedition skills');

  // Repeated save/reload & re-migration idempotence check (3 cycles)
  for (let i = 0; i < 3; i++) {
    g = reloadRoundTrip(g);
    assert.equal(g.story.v33.version, V33_SCHEMA_VERSION);
    assert.equal(g.story.v33.tasks.A01?.completed, true, `Cycle ${i + 1}: A01 must stay completed`);
    assert.equal(g.story.v33.tasks.M01?.completed, true, `Cycle ${i + 1}: M01 must stay completed`);
    assert.deepEqual(g.story.v33.aggregates.skillsObserved, ['嗅覚', '発光'], `Cycle ${i + 1}: skillsObserved must stay intact`);
    assert.equal(g.story.v33.observations.length, 4, `Cycle ${i + 1}: all 4 observations must stay intact`);
  }

  console.log('[PASS] Case 1: Legacy Ver.3.3 Lab-only save blocks A01, preserves valid data, unlocks via real expedition, and survives 3x reload');
}

// ---------------------------------------------------------------------------
// CASE 2: Old Ver.3.3 save with non-skill explore records (manual_area, wild, plain, return:undefined)
// ---------------------------------------------------------------------------
{
  const legacyG = makeBaseClearedState();
  legacyG.story.v33 = {
    version: 1,
    unlocked: true,
    unlockedAtDay: 36,
    selectedTaskId: null,
    tasks: {},
    observations: [
      { id: 'v33_obs_1', dedupeKey: 'manual_area:undefined:0:0:1,2,3', kind: 'explore', areaId: 0, phase: 0, petUids: [1, 2, 3], speciesIds: ['por', 'pap', 'cot'], skills: ['発光', '飛行', '嗅覚'], summary: '自由観察', day: 40, postClear: true },
      { id: 'v33_obs_2', dedupeKey: 'wild:undefined:0:w1', kind: 'explore', areaId: 0, phase: 0, petUids: [1, 2, 3], speciesIds: ['por', 'pap', 'cot'], skills: ['発光', '飛行', '嗅覚'], summary: '野生挨拶', day: 40, postClear: true },
      { id: 'v33_obs_3', dedupeKey: 'explore:undefined:0:gather:plain', kind: 'explore', areaId: 0, phase: 0, petUids: [1, 2, 3], speciesIds: ['por', 'pap', 'cot'], skills: ['発光', '飛行', '嗅覚'], summary: '手で採取', day: 40, postClear: true },
      { id: 'v33_obs_4', dedupeKey: 'return:undefined:0', kind: 'returnLab', areaId: 0, phase: 0, petUids: [1, 2, 3], speciesIds: ['por', 'pap', 'cot'], skills: ['発光', '飛行', '嗅覚'], summary: '帰還', day: 40, postClear: true },
    ],
    obsSeq: 4,
    aggregates: {
      postClearObsCount: 4,
      postClearVisitedAreas: [0],
      postClearAreaPhases: { '0': [0] },
      postClearAreaObsCount: { '0': 4 },
      postClearPhasesObserved: [0],
      observedPetUids: [1, 2, 3],
      observedSpeciesIds: ['por', 'pap', 'cot'],
      skillsObserved: ['発光', '飛行', '嗅覚'],
      multiSkillObsCount: 4,
      tripleSkillObsCount: 4,
      coplayObsCount: 4,
      careObsCount: 0,
      returnWithPartyCount: 1,
      lineageObsCount: 0,
      comparisonCount: 0,
      freeObsCount: 1,
      petActionCountByUid: { '1': 4, '2': 4, '3': 4 },
    },
    phenomena: {},
    achievements: {},
    equippedTitleId: null,
    selectedGoalId: null,
    milestones: {},
    seenObservationKeys: ['manual_area:undefined:0:0:1,2,3', 'wild:undefined:0:w1', 'explore:undefined:0:gather:plain', 'return:undefined:0'],
  };

  const g = reloadRoundTrip(legacyG);
  assert.deepEqual(g.story.v33.aggregates.skillsObserved, [], 'Non-skill explore & legacy return:undefined must yield 0 skillsObserved');
  assert.equal(evaluateAllResearchTasks(g).find((t) => t.id === 'A01').status, 'available');
  assert.equal(confirmResearchTask(g, 'A01').ok, false);
  // E01 & visited areas remain preserved!
  assert.deepEqual(g.story.v33.aggregates.postClearVisitedAreas, [0]);
  assert.equal(evaluateAllResearchTasks(g).find((t) => t.id === 'E01').status, 'claimable');
  assert.equal(g.story.v33.observations.length, 4);

  console.log('[PASS] Case 2: Legacy non-skill explore/plain/wild/return:undefined records stripped of bogus skills while keeping E01 & observations');
}

// ---------------------------------------------------------------------------
// CASE 3: Normal old Ver.3.3 save with ALREADY confirmed A01 (must NOT be reset!)
// ---------------------------------------------------------------------------
{
  const legacyConfirmed = makeBaseClearedState();
  legacyConfirmed.story.v33 = {
    version: 1,
    unlocked: true,
    unlockedAtDay: 36,
    selectedTaskId: null,
    tasks: {
      A01: { completed: true, completedAtDay: 39, essaySnapshot: { fact: '既存確定A01', comparison: '', unknown: '', nextInquiry: '', evidenceLines: [] } },
      L01: { completed: true, completedAtDay: 38, essaySnapshot: { fact: '既存確定L01', comparison: '', unknown: '', nextInquiry: '', evidenceLines: [] } },
    },
    observations: [],
    obsSeq: 2,
    aggregates: {
      postClearObsCount: 2,
      postClearVisitedAreas: [0],
      postClearAreaPhases: { '0': [0] },
      postClearAreaObsCount: { '0': 2 },
      postClearPhasesObserved: [0],
      observedPetUids: [1, 2, 3],
      observedSpeciesIds: ['por', 'pap', 'cot'],
      skillsObserved: ['発光', '嗅覚'],
      multiSkillObsCount: 1,
      tripleSkillObsCount: 0,
      coplayObsCount: 1,
      careObsCount: 0,
      returnWithPartyCount: 1,
      lineageObsCount: 0,
      comparisonCount: 0,
      freeObsCount: 0,
      petActionCountByUid: {},
    },
    phenomena: {},
    achievements: { ach_01_new_researcher: { earnedAtDay: 38 } },
    equippedTitleId: 'ach_01_new_researcher',
    selectedGoalId: null,
    milestones: {},
    seenObservationKeys: [],
  };

  let g = reloadRoundTrip(legacyConfirmed);
  assert.equal(g.story.v33.version, V33_SCHEMA_VERSION);
  assert.equal(g.story.v33.tasks.A01?.completed, true, 'Already-confirmed A01 must remain completed');
  assert.equal(g.story.v33.tasks.L01?.completed, true, 'Already-confirmed L01 must remain completed');
  assert.equal(g.story.v33.equippedTitleId, 'ach_01_new_researcher', 'Equipped title must remain preserved');
  assert.deepEqual(g.story.v33.aggregates.skillsObserved, ['発光', '嗅覚'], 'Confirmed save skillsObserved untouched');
  g = reloadRoundTrip(g);
  assert.equal(g.story.v33.tasks.A01?.completed, true);

  console.log('[PASS] Case 3: Normal old save with already-confirmed A01 preserved untouched across repeated reloads');
}

// ---------------------------------------------------------------------------
// CASE 4: Old Ver.3.3 save with REAL formal expedition skill actions (1 skill vs 2 skills)
// ---------------------------------------------------------------------------
{
  // 4a. 2 distinct proven skills (pet 3 嗅覚 at gather, pet 1 発光 at dark) + passive pet 2 (飛行)
  const legacyTwo = makeBaseClearedState();
  legacyTwo.story.v33 = {
    version: 1,
    unlocked: true,
    unlockedAtDay: 36,
    tasks: {},
    observations: [
      { id: 'v33_obs_1', dedupeKey: 'explore:undefined:0:gather:3', kind: 'explore', areaId: 0, phase: 0, petUids: [1, 2, 3], speciesIds: ['por', 'pap', 'cot'], skills: ['発光', '飛行', '嗅覚'], summary: '採取', day: 40, postClear: true },
      { id: 'v33_obs_2', dedupeKey: 'explore:undefined:0:dark:1', kind: 'explore', areaId: 0, phase: 0, petUids: [1, 2, 3], speciesIds: ['por', 'pap', 'cot'], skills: ['発光', '飛行', '嗅覚'], summary: '発光突破', day: 40, postClear: true },
    ],
    obsSeq: 2,
    aggregates: {
      postClearObsCount: 2,
      postClearVisitedAreas: [0],
      postClearAreaPhases: { '0': [0] },
      postClearAreaObsCount: { '0': 2 },
      postClearPhasesObserved: [0],
      observedPetUids: [1, 2, 3],
      observedSpeciesIds: ['por', 'pap', 'cot'],
      skillsObserved: ['発光', '飛行', '嗅覚'],
      multiSkillObsCount: 2,
      tripleSkillObsCount: 2,
      coplayObsCount: 2,
      careObsCount: 0,
      returnWithPartyCount: 0,
      lineageObsCount: 0,
      comparisonCount: 0,
      freeObsCount: 0,
      petActionCountByUid: {},
    },
    phenomena: {},
    achievements: {},
    milestones: {},
    seenObservationKeys: ['explore:undefined:0:gather:3', 'explore:undefined:0:dark:1'],
  };

  const g2 = reloadRoundTrip(legacyTwo);
  assert.deepEqual(g2.story.v33.aggregates.skillsObserved, ['嗅覚', '発光'], 'Only genuinely used expedition skills kept (passive 飛行 stripped)');
  assert.equal(evaluateAllResearchTasks(g2).find((t) => t.id === 'A01').status, 'claimable', 'Legitimate 2-skill expedition save keeps A01 claimable');
  assert.equal(confirmResearchTask(g2, 'A01').ok, true);

  // 4b. Only 1 proven skill (pet 3 嗅覚 at gather) + passive pets 1 & 2 -> A01 must NOT be claimable
  const legacyOne = makeBaseClearedState();
  legacyOne.story.v33 = {
    version: 1,
    unlocked: true,
    unlockedAtDay: 36,
    tasks: {},
    observations: [
      { id: 'v33_obs_1', dedupeKey: 'explore:undefined:0:gather:3', kind: 'explore', areaId: 0, phase: 0, petUids: [1, 2, 3], speciesIds: ['por', 'pap', 'cot'], skills: ['発光', '飛行', '嗅覚'], summary: '採取', day: 40, postClear: true },
    ],
    obsSeq: 1,
    aggregates: {
      postClearObsCount: 1,
      postClearVisitedAreas: [0],
      postClearAreaPhases: { '0': [0] },
      postClearAreaObsCount: { '0': 1 },
      postClearPhasesObserved: [0],
      observedPetUids: [1, 2, 3],
      observedSpeciesIds: ['por', 'pap', 'cot'],
      skillsObserved: ['発光', '飛行', '嗅覚'],
      multiSkillObsCount: 1,
      tripleSkillObsCount: 1,
      coplayObsCount: 1,
      careObsCount: 0,
      returnWithPartyCount: 0,
      lineageObsCount: 0,
      comparisonCount: 0,
      freeObsCount: 0,
      petActionCountByUid: {},
    },
    phenomena: {},
    achievements: {},
    milestones: {},
    seenObservationKeys: ['explore:undefined:0:gather:3'],
  };

  const g1 = reloadRoundTrip(legacyOne);
  assert.deepEqual(g1.story.v33.aggregates.skillsObserved, ['嗅覚'], 'Only 1 actually used skill retained');
  assert.equal(evaluateAllResearchTasks(g1).find((t) => t.id === 'A01').status, 'available', '1 skill is insufficient for A01');
  assert.equal(confirmResearchTask(g1, 'A01').ok, false);

  console.log('[PASS] Case 4: Legacy formal expedition skill records accurately extracted (2-skill passes, 1-skill blocks, passive party stripped)');
}

// ---------------------------------------------------------------------------
// CASE 5: Brand-new Ver.3.3.2 save
// ---------------------------------------------------------------------------
{
  let freshG = makeBaseClearedState();
  ensureV33State(freshG);
  syncPostGameUnlock(freshG);
  assert.equal(freshG.story.v33.version, V33_SCHEMA_VERSION, 'Fresh save starts at schema version 2');

  // Lab observation on fresh save
  recordObservation(freshG, {
    dedupeKey: `manual_lab:${freshG.tick}:0:1,2,3`,
    kind: 'coplay',
    areaId: null,
    phase: 0,
    petUids: freshG.party,
    summary: '工房観察',
    isFreeObservation: true,
  });
  assert.deepEqual(freshG.story.v33.aggregates.skillsObserved, []);
  assert.equal(evaluateAllResearchTasks(freshG).find((t) => t.id === 'A01').status, 'available');

  // Formal expedition unlocks & confirms A01 cleanly
  performFormalExpeditionForTwoSkills(freshG);
  assert.equal(confirmResearchTask(freshG, 'A01').ok, true);

  // Repeated sanitize & reload preserves everything
  freshG = reloadRoundTrip(freshG);
  freshG.story.v33 = sanitizeV33State(freshG.story.v33, freshG);
  assert.equal(freshG.story.v33.version, V33_SCHEMA_VERSION);
  assert.equal(freshG.story.v33.tasks.A01?.completed, true);
  assert.deepEqual(freshG.story.v33.aggregates.skillsObserved, ['嗅覚', '発光']);

  console.log('[PASS] Case 5: Fresh Ver.3.3.2 save behaves cleanly across Lab obs, expedition unlock, confirm, and repeated reload');
}

console.log('\nALL Ver.3.3.2 LEGACY A01 MIGRATION TESTS PASSED!');
