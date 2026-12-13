import assert from 'node:assert/strict';
import * as game from '../game.mjs';
import { areas, species } from '../data.mjs';
import { regionalResearch } from '../research.mjs';
import { createMainStoryEngine } from '../story/story-registry.mjs';
import { ensureStoryState, isStoryCompleted } from '../story/story-save.mjs';
import { renderStoryJournalScreen } from '../story/story-ui.mjs';
import {
  STORY_REQUIRED_TASK_IDS,
  V33_POSTGAME_FINAL_EVENT_ID,
} from '../story/v33-research-data.mjs';
import {
  ensureV33State,
  evaluateAllResearchTasks,
  evaluateAndGrantAchievements,
  recordObservation,
  observePhenomenonRecord,
  confirmResearchTask,
  isMajorResearchReadyForArc6,
} from '../story/v33-research-engine.mjs';
import { renderV33ResearchTab } from '../story/v33-journal-ui.mjs';

function makeClearedPostGameState({ simEnabled = true } = {}) {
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
  g.clearMeta = { day: 35, rank: 7, discovered: 16, clearCount: 1 };

  // Build 3 distinct-skill pets in party: por (発光), pap (飛行), cot (嗅覚)
  g.serial = 3;
  g.pets = [
    {
      uid: 1,
      id: 'por',
      name: 'ポルン',
      bond: 10,
      xp: 120,
      bonus: [5, 5, 5, 5, 5],
      fatigue: 0,
      trips: 5,
      legacyTrips: 0,
      uses: 5,
      history: [],
    },
    {
      uid: 2,
      id: 'pap',
      name: 'パピィ',
      bond: 10,
      xp: 120,
      bonus: [5, 5, 5, 5, 5],
      fatigue: 0,
      trips: 5,
      legacyTrips: 0,
      uses: 5,
      history: [],
    },
    {
      uid: 3,
      id: 'cot',
      name: 'コトン',
      bond: 10,
      xp: 120,
      bonus: [5, 5, 5, 5, 5],
      fatigue: 0,
      trips: 5,
      legacyTrips: 0,
      uses: 5,
      history: [],
    },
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

  const v33 = ensureV33State(g);
  v33.unlocked = true;
  v33.unlockedAtDay = 36;

  const engine = createMainStoryEngine({});
  engine.bindContext({
    g,
    simStory: null,
    simEnabled,
    screen: 'lab',
  });

  evaluateAndGrantAchievements(g, { simStory: null, simEnabled });
  return { g, engine };
}

function finishActiveEvent(engine) {
  let guard = 0;
  while (engine.isActive() && guard < 300) {
    guard++;
    if (engine.status === 'awaiting_choice' && engine.currentStep?.options?.length) {
      engine.choose(engine.currentStep.options[0].id);
    } else {
      engine.next();
    }
  }
  assert.ok(guard < 300, 'Story event did not finish within 300 steps');
  assert.equal(engine.isActive(), false, 'Story engine should be idle after finishing event');
}

// Mirror exact skill extraction logic from ui.mjs explore()
function extractChoiceUsedSkills(choiceObj) {
  if (!choiceObj) return [];
  const usedPets = Array.isArray(choiceObj.steps) && Array.isArray(choiceObj.pets)
    ? choiceObj.pets
    : (choiceObj.pet ? [choiceObj.pet] : []);
  return [...new Set(usedPets.map((p) => species[p.id]?.skill).filter(Boolean))];
}

console.log('=== Ver.3.3.1 Targeted Verification Suite ===\n');

// ---------------------------------------------------------------------------
// TEST 1: Arc 6 / C03 Locked Gate Enforcement (0 completed tasks)
// ---------------------------------------------------------------------------
{
  const { g, engine } = makeClearedPostGameState({ simEnabled: true });
  assert.equal(isMajorResearchReadyForArc6(g), false, 'Major research should NOT be ready at 0 tasks');

  const tasks = evaluateAllResearchTasks(g, { simStory: null, simEnabled: true });
  const c03 = tasks.find((t) => t.id === 'C03');
  assert.equal(c03.status, 'locked', 'C03 must be locked when 0 research tasks are completed');

  // 1a. Research Journal UI must NOT expose clickable v33StartPostGame for locked finale
  const researchHtml = renderV33ResearchTab(g, engine, {
    selectedFieldId: 'C',
    selectedTaskId: 'C03',
    simStory: null,
    simEnabled: true,
  });
  assert.ok(
    !researchHtml.includes('data-act="v33StartPostGame" data-arg="pg_06_02_dreams_yet_to_be_born"'),
    'Locked C03 research detail must NOT render clickable start button for pg_06_02'
  );
  assert.ok(
    researchHtml.includes('v33-rel-locked') && researchHtml.includes('未解放：これから生まれる夢'),
    'Locked C03 research detail must render non-clickable 未解放 indicator for pg_06_02'
  );

  // 1b. Chapters tab UI must NOT allow starting locked pg_06_02
  const chaptersHtml = renderStoryJournalScreen(g, engine, {
    activeTab: 'chapters',
    simStory: null,
    simEnabled: true,
  });
  assert.ok(
    !chaptersHtml.includes('data-act="v33StartPostGame" data-arg="pg_06_02_dreams_yet_to_be_born"'),
    'Chapters tab must NOT render clickable start button for locked pg_06_02'
  );

  // 1c. Engine direct calls must ALL reject locked pg_06_02
  assert.equal(
    engine.canStartEvent(V33_POSTGAME_FINAL_EVENT_ID),
    false,
    'canStartEvent must return false for locked pg_06_02'
  );
  assert.equal(
    engine.startEvent(V33_POSTGAME_FINAL_EVENT_ID),
    false,
    'Direct startEvent must reject locked pg_06_02'
  );
  assert.equal(
    engine.startReplay(V33_POSTGAME_FINAL_EVENT_ID),
    false,
    'Direct startReplay must reject uncompleted pg_06_02'
  );

  // 1d. Tampered activeSession resume must ALSO be rejected
  g.story.activeSession = {
    eventId: V33_POSTGAME_FINAL_EVENT_ID,
    stepId: null,
    stepIndex: 0,
    mode: 'live',
    cast: null,
    contextAreaId: null,
  };
  assert.equal(
    engine.resumeSavedSession(),
    false,
    'Tampered activeSession for locked pg_06_02 must be rejected on resume'
  );
  assert.equal(g.story.activeSession, null, 'Invalid tampered activeSession must be cleared');

  // 1e. Verify zero leaked completion, achievement, or milestone
  evaluateAndGrantAchievements(g, { simStory: null, simEnabled: true });
  assert.equal(isStoryCompleted(g, V33_POSTGAME_FINAL_EVENT_ID), false, 'pg_06_02 must remain uncompleted');
  assert.equal(
    g.story.v33.achievements.ach_15_future_research,
    undefined,
    'ach_15_future_research must NOT be granted when Arc 6 is locked'
  );
  assert.equal(
    g.story.v33.milestones.postGameCulmination,
    undefined,
    'postGameCulmination milestone must NOT be recorded when Arc 6 is locked'
  );

  console.log('[PASS] Test 1: Locked Arc 6 finale blocked across Research UI, Chapters UI, startEvent, startReplay, and tampered resume');
}

// ---------------------------------------------------------------------------
// TEST 2: Legitimate Arc 6 Unlock, Prerequisite Enforcement, Completion & Replay
// ---------------------------------------------------------------------------
{
  const { g, engine } = makeClearedPostGameState({ simEnabled: true });
  const v33 = ensureV33State(g);

  // Complete all 13 STORY_REQUIRED_TASK_IDS legitimately
  for (const tid of STORY_REQUIRED_TASK_IDS) {
    v33.tasks[tid] = { completed: true, completedAtDay: 40, essaySnapshot: null };
  }
  assert.equal(isMajorResearchReadyForArc6(g), true, 'Major research should be ready after 13 required tasks');

  // Prerequisite check: pg_06_01 must still be completed before pg_06_02!
  assert.equal(
    engine.canStartEvent('pg_06_01_little_symbiosis_monograph'),
    true,
    'pg_06_01 should be unlocked once 13 required tasks are complete'
  );
  assert.equal(
    engine.canStartEvent(V33_POSTGAME_FINAL_EVENT_ID),
    false,
    'pg_06_02 must remain blocked until prerequisite pg_06_01 is completed'
  );
  assert.equal(
    engine.startEvent(V33_POSTGAME_FINAL_EVENT_ID),
    false,
    'Direct startEvent for pg_06_02 must still fail before pg_06_01 is completed'
  );

  // Start and finish pg_06_01 legitimately (which chains cleanly into pg_06_02!)
  assert.equal(engine.startEvent('pg_06_01_little_symbiosis_monograph'), true, 'pg_06_01 must start');
  finishActiveEvent(engine);
  evaluateAndGrantAchievements(g, { simStory: null, simEnabled: true });

  assert.equal(isStoryCompleted(g, 'pg_06_01_little_symbiosis_monograph'), true, 'pg_06_01 completed');
  assert.equal(isStoryCompleted(g, V33_POSTGAME_FINAL_EVENT_ID), true, 'pg_06_02 completed via chainNext');
  assert.ok(
    Boolean(g.story.v33.achievements.ach_15_future_research),
    'ach_15_future_research must be granted after legitimate pg_06_02 completion'
  );
  assert.ok(
    Boolean(g.story.v33.milestones.postGameCulmination),
    'postGameCulmination milestone must be recorded after legitimate pg_06_02 completion'
  );

  // Also test direct unlocked manual start of pg_06_02 when 13 tasks + pg_06_01 are already done
  {
    const { g: g2, engine: engine2 } = makeClearedPostGameState({ simEnabled: true });
    const v33b = ensureV33State(g2);
    for (const tid of STORY_REQUIRED_TASK_IDS) {
      v33b.tasks[tid] = { completed: true, completedAtDay: 40, essaySnapshot: null };
    }
    g2.story.completed.push('pg_06_01_little_symbiosis_monograph');
    g2.story.unlockedReplays.push('pg_06_01_little_symbiosis_monograph');

    assert.equal(engine2.canStartEvent(V33_POSTGAME_FINAL_EVENT_ID), true, 'pg_06_02 must be directly unlocked');
    const unlockedResearchHtml = renderV33ResearchTab(g2, engine2, {
      selectedFieldId: 'C',
      selectedTaskId: 'C03',
    });
    assert.ok(
      unlockedResearchHtml.includes('data-act="v33StartPostGame" data-arg="pg_06_02_dreams_yet_to_be_born"'),
      'Unlocked pg_06_02 must show clickable start button in Research tab'
    );
    const unlockedChaptersHtml = renderStoryJournalScreen(g2, engine2, {
      activeTab: 'chapters',
      simStory: null,
      simEnabled: true,
    });
    assert.ok(
      unlockedChaptersHtml.includes('data-act="v33StartPostGame" data-arg="pg_06_02_dreams_yet_to_be_born"'),
      'Unlocked pg_06_02 must show clickable start button in Chapters tab'
    );
    assert.equal(engine2.startEvent(V33_POSTGAME_FINAL_EVENT_ID), true, 'pg_06_02 must start directly when unlocked');
    finishActiveEvent(engine2);
    evaluateAndGrantAchievements(g2, { simStory: null, simEnabled: true });
    assert.equal(isStoryCompleted(g2, V33_POSTGAME_FINAL_EVENT_ID), true, 'pg_06_02 completed via direct start');
    assert.ok(Boolean(g2.story.v33.achievements.ach_15_future_research), 'ach_15_future_research granted');
    assert.ok(Boolean(g2.story.v33.milestones.postGameCulmination), 'postGameCulmination recorded');
  }

  // Replay after legitimate completion must work and show 回想 button
  const completedResearchHtml = renderV33ResearchTab(g, engine, {
    selectedFieldId: 'C',
    selectedTaskId: 'C03',
  });
  assert.ok(
    completedResearchHtml.includes('data-act="storyReplay" data-arg="pg_06_02_dreams_yet_to_be_born"'),
    'Completed pg_06_02 must render replay button in Research tab'
  );
  assert.equal(engine.startReplay(V33_POSTGAME_FINAL_EVENT_ID), true, 'Completed pg_06_02 must be replayable');
  finishActiveEvent(engine);

  console.log('[PASS] Test 2: Legitimate Arc 6 unlock, prerequisite check, completion, achievement, milestone & replay verified');
}

// ---------------------------------------------------------------------------
// TEST 3 & 4: A01 Strict Formal Expedition Skill Usage (BOTH simEnabled true & false)
// ---------------------------------------------------------------------------
for (const simEnabled of [true, false]) {
  const { g } = makeClearedPostGameState({ simEnabled });
  const v33 = ensureV33State(g);

  // 3a. Lab observation, lab greet, lab train, map free obs, wildlife greet, plain expedition action
  recordObservation(g, {
    dedupeKey: 'lab_free:120:0',
    kind: 'coplay',
    areaId: null,
    phase: game.phase(g),
    petUids: g.party,
    summary: '星屑工房で仲間たちの暮らしと仕草を観察し、記録に残した。',
  });
  recordObservation(g, {
    dedupeKey: 'lab_greet:120:1',
    kind: 'lab_greet',
    areaId: null,
    phase: game.phase(g),
    petUids: [1],
    summary: '星屑工房でポルンに声をかけ、暮らしの仕草を観察した。',
  });
  recordObservation(g, {
    dedupeKey: 'train:120:1:play',
    kind: 'train',
    areaId: null,
    phase: game.phase(g),
    petUids: [1],
    summary: 'ポルンを育成し、成長の変化を観察した。',
  });
  recordObservation(g, {
    dedupeKey: 'map_free:120:0:0',
    kind: 'explore',
    areaId: 0,
    phase: 0,
    petUids: g.party,
    usedSkills: [],
    summary: 'こんぺいとうの森の景色と仲間たちの様子を観察記録に残した。',
  });
  recordObservation(g, {
    dedupeKey: 'wild:120:0:w1',
    kind: 'explore',
    areaId: 0,
    phase: 0,
    petUids: g.party,
    usedSkills: [],
    summary: '野生のトイメルと挨拶した。',
  });
  recordObservation(g, {
    dedupeKey: 'exp:120:0:0:plain',
    kind: 'explore',
    areaId: 0,
    phase: 0,
    petUids: g.party,
    usedSkills: [],
    summary: '通常探索を実施した。',
  });

  assert.deepEqual(
    g.story.v33.aggregates.skillsObserved,
    [],
    `[sim=${simEnabled}] Lab observation / party ownership / plain exploration must NOT add to skillsObserved`
  );
  let tasks = evaluateAllResearchTasks(g, { simStory: null, simEnabled });
  let a01 = tasks.find((t) => t.id === 'A01');
  assert.equal(a01.status, 'available', `[sim=${simEnabled}] A01 must remain available after Lab obs only`);
  assert.equal(
    confirmResearchTask(g, 'A01', { simStory: null, simEnabled }).ok,
    false,
    `[sim=${simEnabled}] confirmResearchTask(A01) must fail when 0 expedition skills used`
  );

  // 3b. Run REAL formal expeditions with game.depart / game.move / game.exploreAction
  // Walk the actual node graph via areas[areaIdx].edges and execute >= 2 distinct real pet-skill choices
  const recordedSkills = new Set();
  for (let areaIdx = 0; areaIdx < areas.length && recordedSkills.size < 2; areaIdx++) {
    for (const p of g.pets) p.fatigue = 0;
    const departed = game.depart(g, areaIdx);
    assert.equal(departed, true, `[sim=${simEnabled}] game.depart(${areaIdx}) should succeed`);

    const areaDef = areas[areaIdx];
    const adj = new Map();
    for (const [u, v] of areaDef.edges) {
      if (!adj.has(u)) adj.set(u, []);
      if (!adj.has(v)) adj.set(v, []);
      adj.get(u).push(v);
      adj.get(v).push(u);
    }

    const visitedInWalk = new Set([g.trip.at]);
    let walkSteps = 0;
    while (g.trip && g.trip.power > 0 && recordedSkills.size < 2 && walkSteps < 18) {
      walkSteps++;
      const choices = game.choices(g);
      // Prefer a skill choice that uses a skill we haven't recorded yet, or clears an obstacle
      let picked = choices.find((ch) => {
        const skills = extractChoiceUsedSkills(ch);
        return skills.length > 0 && skills.some((s) => !recordedSkills.has(s)) && !game.actionReason(g, ch);
      });
      if (!picked && areaDef.nodes[g.trip.at]?.type === '障害' && !g.trip.cleared.includes(g.trip.at)) {
        picked = choices.find((ch) => !game.actionReason(g, ch));
      }

      if (picked) {
        const skills = extractChoiceUsedSkills(picked);
        const atNode = g.trip.at;
        const res = game.exploreAction(g, picked.kind);
        if (res && skills.length > 0) {
          recordObservation(g, {
            dedupeKey: `exp:${g.tick}:${g.trip.index}:${atNode}:${picked.kind}`,
            kind: 'explore',
            areaId: g.trip.index,
            phase: g.trip.phase,
            petUids: g.party,
            usedSkills: skills,
            summary: `${areaDef.name}で探索能力（${skills.join('・')}）を活用した。`,
          });
          for (const s of skills) recordedSkills.add(s);

          if (recordedSkills.size === 1) {
            const midTasks = evaluateAllResearchTasks(g, { simStory: null, simEnabled });
            assert.equal(
              midTasks.find((t) => t.id === 'A01').status,
              'available',
              `[sim=${simEnabled}] A01 must STILL be available after only 1 distinct expedition skill`
            );
          }
          if (recordedSkills.size >= 2) break;
        }
      }

      // Move to an adjacent node (prefer unvisited)
      const neighbors = adj.get(g.trip.at) || [];
      const nextNode =
        neighbors.find((nid) => !visitedInWalk.has(nid) && !game.moveReason(g, nid)) ||
        neighbors.find((nid) => !game.moveReason(g, nid));
      if (!nextNode) break;

      const freeFlight = game.moveCost(g) === 0;
      const moved = game.move(g, nextNode);
      if (!moved) break;
      visitedInWalk.add(nextNode);

      if (freeFlight) {
        const fliers = (g.party || [])
          .map((uid) => g.pets.find((p) => p.uid === uid))
          .filter((p) => p && species[p.id]?.skill === '飛行' && p.fatigue < 6);
        if (fliers.length) {
          recordObservation(g, {
            dedupeKey: `exp_flight:${g.tick}:${g.trip.index}:${nextNode}`,
            kind: 'expedition_skill',
            areaId: g.trip.index,
            phase: g.trip.phase,
            petUids: [fliers[0].uid],
            usedSkills: ['飛行'],
            summary: `${fliers[0].name}の飛行で移動負担を軽減した。`,
          });
          recordedSkills.add('飛行');
          if (recordedSkills.size === 1) {
            const midTasks = evaluateAllResearchTasks(g, { simStory: null, simEnabled });
            assert.equal(
              midTasks.find((t) => t.id === 'A01').status,
              'available',
              `[sim=${simEnabled}] A01 must STILL be available with only 1 used skill`
            );
          }
        }
      }
      if (moved === 'forced') break;
    }

    const usedUids = new Set(Object.values(g.trip.usedAt || {}).filter((u) => Number.isInteger(u)));
    if (Number.isInteger(g.trip.repairUser)) usedUids.add(g.trip.repairUser);
    const tripUsedSkills = [...new Set(
      [...usedUids]
        .map((uid) => {
          const pet = g.pets.find((p) => p.uid === uid);
          return pet ? species[pet.id]?.skill : null;
        })
        .filter(Boolean)
    )];
    const areaId = g.trip.index;
    const phase = g.trip.phase;
    game.returnLab(g);
    recordObservation(g, {
      dedupeKey: `return:${g.tick}:${areaId}:${phase}`,
      kind: 'returnLab',
      areaId,
      phase,
      petUids: g.party,
      usedSkills: tripUsedSkills,
      summary: `${areas[areaId].name}の探索から帰還した。`,
    });
  }

  assert.ok(
    g.story.v33.aggregates.skillsObserved.length >= 2,
    `[sim=${simEnabled}] Expected >= 2 formally used expedition skills, got ${JSON.stringify(g.story.v33.aggregates.skillsObserved)}`
  );

  tasks = evaluateAllResearchTasks(g, { simStory: null, simEnabled });
  a01 = tasks.find((t) => t.id === 'A01');
  assert.equal(
    a01.status,
    'claimable',
    `[sim=${simEnabled}] A01 must become claimable after using >= 2 distinct skills in formal expeditions`
  );

  // Confirm A01 & verify duplicate rejection
  const confirm1 = confirmResearchTask(g, 'A01', { simStory: null, simEnabled });
  assert.equal(confirm1.ok, true, `[sim=${simEnabled}] First confirmResearchTask(A01) must succeed`);
  const confirm2 = confirmResearchTask(g, 'A01', { simStory: null, simEnabled });
  assert.equal(confirm2.ok, false, `[sim=${simEnabled}] Duplicate confirmResearchTask(A01) must be rejected`);

  // Save/reload round-trip integrity check
  const roundTripped = game.decode(JSON.stringify(g));
  ensureStoryState(roundTripped);
  const rtV33 = ensureV33State(roundTripped);
  assert.equal(rtV33.tasks.A01?.completed, true, `[sim=${simEnabled}] A01 completion must survive save/reload`);
  assert.deepEqual(
    rtV33.aggregates.skillsObserved,
    g.story.v33.aggregates.skillsObserved,
    `[sim=${simEnabled}] skillsObserved must survive save/reload identically`
  );

  console.log(
    `[PASS] Test 3 & 4 (simEnabled=${simEnabled}): Lab obs/party ignored; A01 unlocked via real expedition skills [${g.story.v33.aggregates.skillsObserved.join(', ')}] & round-tripped`
  );
}

// ---------------------------------------------------------------------------
// TEST 5: Phenomenon Archived-Record Party Isolation & Single Comparison Count
// ---------------------------------------------------------------------------
{
  const { g } = makeClearedPostGameState({ simEnabled: true });

  // Party holds por (発光), pap (飛行), cot (嗅覚), NOT 歌唱
  const firstRes = observePhenomenonRecord(g, {
    defId: 'pollen_glimmer',
    eventId: 'phen_ev_001',
    areaId: 0,
    phase: 0,
    day: 25,
    participants: ['過去の仲間ルナ'],
    skills: ['歌唱'],
    summary: '過去の記録：静かな歌声に合わせて光の花粉が舞った。',
    isLiveActive: false,
  });
  assert.equal(firstRes.ok, true, 'Archived phenomenon observation should succeed');
  assert.equal(firstRes.isFirstDiscovery, true, 'First observation should mark phenomenon newly discovered');

  const rec = g.story.v33.phenomena.pollen_glimmer;
  assert.deepEqual(
    rec.firstObserved.skills,
    ['歌唱'],
    'Archived phenomenon must NOT be contaminated by current g.party skills'
  );
  assert.deepEqual(
    rec.firstObserved.participants,
    ['過去の仲間ルナ'],
    'Archived phenomenon must NOT be contaminated by current g.party participants'
  );
  assert.deepEqual(
    g.story.v33.aggregates.skillsObserved,
    [],
    'Observing a phenomenon record must NOT pollute formal expedition skillsObserved'
  );
  assert.equal(g.story.v33.aggregates.comparisonCount, 0, 'First phenomenon observation must not increment comparisonCount');

  // Re-observing the exact same eventId must dedupe cleanly
  const dupRes = observePhenomenonRecord(g, {
    defId: 'pollen_glimmer',
    eventId: 'phen_ev_001',
    areaId: 0,
    phase: 0,
    day: 25,
    participants: ['過去の仲間ルナ'],
    skills: ['歌唱'],
    summary: '重複テスト',
    isLiveActive: false,
  });
  assert.equal(dupRes.ok, false, 'Duplicate phenomenon eventId must be ignored');
  assert.equal(dupRes.duplicate, true, 'Duplicate flag must be true');
  assert.equal(g.story.v33.aggregates.comparisonCount, 0, 'Duplicate observation must leave comparisonCount at 0');

  // Observing a second distinct eventId with different phase must increment comparisonCount by EXACTLY +1 (not +2!)
  const secondRes = observePhenomenonRecord(g, {
    defId: 'pollen_glimmer',
    eventId: 'phen_ev_002',
    areaId: 0,
    phase: 2,
    day: 40,
    participants: ['過去の仲間ルナ'],
    skills: ['歌唱'],
    summary: '夜間の再観察：星あかりの下で光の揺らぎが細かくなった。',
    isLiveActive: false,
  });
  assert.equal(secondRes.ok, true, 'Second distinct phenomenon observation should succeed');
  assert.equal(secondRes.comparisonLogged, true, 'Different phase observation should count as comparison');
  assert.equal(
    g.story.v33.aggregates.comparisonCount,
    1,
    'comparisonCount must increment by EXACTLY +1 per comparison (no double-counting!)'
  );

  console.log('[PASS] Test 5: Archived phenomenon isolated from current party & comparisonCount increments by +1 (no double count)');
}

console.log('\nALL Ver.3.3.1 TARGETED VERIFICATION TESTS PASSED!');
