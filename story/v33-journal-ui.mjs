/* ==========================================================================
   VER.3.3 — STORYBOOK JOURNAL UI SECTIONS
   - Advanced Symbiosis Research (6 fields × 3 tiers = 18 tasks + Free Obs)
   - Magic Phenomena Encyclopedia (12 real phenomena + live/recorded observe)
   - Archives, Long-Term Goals, Collection Overview, 15 Achievements & Titles,
     and Verified Milestones
   - Strictly adheres to 960×540 antique storybook parchment & brass aesthetic.
   ========================================================================== */

import {areas, phases} from '../data.mjs';
import {filigreeCorners} from '../ui-ornaments.mjs';
import {resolveStoryVisual} from './story-assets.mjs';
import {isStoryCompleted, isStoryReplayUnlocked} from './story-save.mjs';
import {
  RESEARCH_FIELDS,
  TIER_LABELS,
  STORY_REQUIRED_TASK_IDS,
  RESEARCH_ACHIEVEMENTS
} from './v33-research-data.mjs';
import {
  isPostGameUnlocked,
  evaluateAllResearchTasks,
  buildPhenomenaEncyclopediaView,
  buildLongTermGoals,
  buildCollectionSummary,
  buildMilestonesView,
  buildFreeObservationSuggestions,
  getEquippedTitleLabel
} from './v33-research-engine.mjs';
import {
  getLang,
  pick,
  locAreaName,
  locPhase,
  locResearchField,
  locTierLabel,
  locAchievement
} from '../i18n/index.mjs';
import {localizeEventMeta} from '../i18n/stories/index.mjs';

function esc(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/* ==========================================================================
   1. ADVANCED SYMBIOSIS RESEARCH TAB (6 FIELDS × 3 TIERS + FREE OBSERVATION)
   ========================================================================== */

export function renderV33ResearchTab(g, storyEngine, {
  selectedFieldId = 'L',
  selectedTaskId = null,
  failedArt = null
} = {}) {
  const lang = getLang();
  const isJa = lang === 'ja';
  const isCjk = isJa || lang === 'zh-TW';
  const P = (ja, en, es, pt, zh, ko) => pick(ja, en, es, pt, zh, ko, lang);
  const simStory = storyEngine?.simStory ?? null;
  const simEnabled = Boolean(storyEngine?.simEnabled);

  if (!isPostGameUnlocked(g)) {
    const journalVis = resolveStoryVisual('item-celestia-journal', failedArt);
    return `<section class="v33-locked-box ornate-panel" aria-label="${P('高度生命共生研究', 'Advanced Symbiosis Research', 'Estudios Avanzados de Convivencia', 'Estudos Avançados de Convivência', '進階生命共生研究', '심화 생명 공생 연구')}">
      ${filigreeCorners()}
      ${journalVis?.imgPath ? `<img class="v33-locked-art" src="${journalVis.imgPath}" alt="" decoding="async">` : ''}
      <h3>${P('高度生命共生研究（クリア後に解放）', 'Advanced Symbiosis Research (Unlocks After Main Story)', 'Estudios Avanzados de Convivencia (tras la historia)', 'Estudos Avançados de Convivência (após a história)', '進階生命共生研究（通關後解鎖）', '심화 생명 공생 연구 (엔딩 후 개방)')}</h3>
      <p>${P(
        'ユメリア六地域の夢の循環を再生し終章を迎えると、ティティ自身の疑問から始まる「6分野・18課題の高度研究」と「自由観察」がここに開かれます。',
        'Once you restore the Dream Circulation across all six regions of Yumelia and reach the Epilogue, Titi’s own inquiries will open here—6 research fields, 18 advanced studies, and Free Observation.',
        'Al restaurar el Ciclo de Sueños en las seis regiones de Yumelia y llegar al epílogo, se abrirán aquí los estudios propios de Titi: 6 campos, 18 estudios y observación libre.',
        'Ao restaurar o Ciclo dos Sonhos nas seis regiões de Yumelia e chegar ao epílogo, abrirão aqui as pesquisas de Titi: 6 áreas, 18 estudos e observação livre.',
        '待修復夢莉亞六大區域的夢之循環並迎來終章後，由蒂蒂自身疑問展開的「6領域・18課題進階研究」與「自由觀察」將於此開啟。',
        '유메리아 여섯 지역의 꿈의 순환을 되살리고 종장을 맞이하면, 티티 자신의 물음에서 시작되는 「6분야 · 18과제 심화 연구」와 「자유 관찰」이 이곳에 열립니다.'
      )}</p>
      <small class="muted">${P(
        'いまの冒険や探索、仲間たちとの思い出も、そのまま未来の研究の土台になります。',
        'Every expedition, care moment, and memory with your companions today becomes the foundation for tomorrow’s research.',
        'Cada expedición, cuidado y recuerdo con tus compañeros hoy será la base de los estudios del mañana.',
        'Cada expedição, cuidado e memória com seus companheiros hoje se torna a base das pesquisas de amanhã.',
        '此刻的冒險、探索與夥伴們的回憶，也都會成為未來研究的基石。',
        '지금의 모험과 탐험, 동료들과의 추억도 그대로 미래 연구의 밑거름이 됩니다.'
      )}</small>
    </section>`;
  }

  const allTasks = evaluateAllResearchTasks(g, {simStory, simEnabled});
  const totalCompleted = allTasks.filter(t => t.status === 'completed').length;
  const storyReqDone = STORY_REQUIRED_TASK_IDS.filter(id => allTasks.find(t => t.id === id)?.status === 'completed').length;
  const rawActiveField = RESEARCH_FIELDS.find(f => f.id === selectedFieldId) || RESEARCH_FIELDS[0];
  const activeField = locResearchField(rawActiveField);
  const fieldTasks = allTasks.filter(t => t.fieldId === activeField.id);
  const pickedTask = fieldTasks.find(t => t.id === selectedTaskId)
    || fieldTasks.find(t => t.status === 'claimable')
    || fieldTasks.find(t => t.status === 'active' || t.status === 'available')
    || fieldTasks[0];

  const fieldTabsHtml = RESEARCH_FIELDS.map(rawF => {
    const f = locResearchField(rawF);
    const fTasks = allTasks.filter(t => t.fieldId === f.id);
    const doneCnt = fTasks.filter(t => t.status === 'completed').length;
    const hasClaim = fTasks.some(t => t.status === 'claimable');
    const isSel = f.id === activeField.id;
    return `<button type="button" class="v33-field-tab is-${f.accent}${isSel ? ' is-selected' : ''}${hasClaim ? ' has-claim' : ''}" data-act="v33Field" data-arg="${f.id}">
      <span class="v33-field-code">${f.code}</span>
      <span class="v33-field-name">${esc(f.name)}</span>
      <span class="v33-field-prog">${doneCnt}/3</span>
    </button>`;
  }).join('');

  const taskCardsHtml = fieldTasks.map(t => {
    const isSel = t.id === pickedTask?.id;
    const pct = Math.round((t.ratio || 0) * 100);
    const tierLabel = locTierLabel(t.tier, TIER_LABELS[t.tier]);
    return `<button type="button" class="v33-task-card is-${t.status}${isSel ? ' is-selected' : ''}" data-act="v33Task" data-arg="${t.id}">
      <div class="v33-task-top">
        <span class="v33-task-id">${t.id}${isCjk ? '・' : ' · '}${esc(tierLabel)}</span>
        <span class="v33-status-tag is-${t.status}">${esc(t.statusLabel)}</span>
      </div>
      <strong>${esc(t.title)}</strong>
      <div class="v33-task-bar"><i style="width:${pct}%"></i></div>
      <small>${t.requiredForStory
        ? P('研究書の主要課題', 'Core Monograph Study', 'Estudio clave del tratado', 'Estudo central do tratado', '研究書主要課題', '연구서 주요 과제')
        : P('発展的な統合研究', 'Extended Synthesis Study', 'Estudio integrado avanzado', 'Estudo integrado avançado', '延伸統合研究', '심화 통합 연구')}</small>
    </button>`;
  }).join('');

  let detailHtml = '';
  if (pickedTask) {
    const tierLabel = locTierLabel(pickedTask.tier, TIER_LABELS[pickedTask.tier]);
    const checksHtml = pickedTask.checks.map(c =>
      `<li class="${c.done ? 'is-done' : ''}"><span>${c.done ? '✓' : '·'}</span>${esc(c.label)}</li>`
    ).join('');

    const prereqNames = pickedTask.missingPrereqs.map(id => allTasks.find(x => x.id === id)?.title || id);
    const prereqNote = pickedTask.missingPrereqs.length
      ? `<p class="v33-prereq-note">${P(
          `解放条件：先に ${prereqNames.join('・')} を完了してください。`,
          `Unlock Requirement: Complete ${prereqNames.join(' & ')} first.`,
          `Requisito: completa primero ${prereqNames.join(' y ')}.`,
          `Requisito: conclua primeiro ${prereqNames.join(' e ')}.`,
          `解鎖條件：請先完成 ${prereqNames.join('・')}。`,
          `개방 조건: 먼저 ${prereqNames.join(', ')} 과제를 완료해 주세요.`
        )}</p>`
      : '';

    let actionBar = '';
    if (pickedTask.status === 'claimable') {
      actionBar = `<button type="button" class="btn jewel-cta jewel-gold v33-confirm-btn" data-act="v33ConfirmTask" data-arg="${pickedTask.id}">${P('研究成果をまとめる', 'Compile Research Findings', 'Reunir resultados', 'Compilar resultados', '整理研究成果', '연구 성과 정리하기')}</button>`;
    } else if (pickedTask.status === 'active') {
      actionBar = `<button type="button" class="btn brass-btn" data-act="v33SelectTask" data-arg="">${P('観察対象から外す', 'Clear Focus', 'Quitar enfoque', 'Remover foco', '取消觀察對象', '관찰 대상 해제')}</button>`;
    } else if (pickedTask.status === 'available') {
      actionBar = `<button type="button" class="btn primary" data-act="v33SelectTask" data-arg="${pickedTask.id}">${P('観察対象に設定する', 'Set as Focus Study', 'Fijar como estudio', 'Definir como foco', '設為觀察對象', '관찰 대상으로 설정')}</button>`;
    } else if (pickedTask.status === 'completed') {
      actionBar = `<span class="v33-done-seal">✦ ${P(
        `${pickedTask.completedAtDay}日目に研究完了`,
        `Completed on Day ${pickedTask.completedAtDay}`,
        `Completado el día ${pickedTask.completedAtDay}`,
        `Concluído no dia ${pickedTask.completedAtDay}`,
        `第${pickedTask.completedAtDay}天完成研究`,
        `${pickedTask.completedAtDay}일차에 연구 완료`
      )}</span>`;
    }

    const essayHtml = pickedTask.status === 'completed' && pickedTask.essay
      ? `<section class="v33-essay-box">
          <h4>${P('ティティの研究エッセイ', 'Titi’s Research Essay', 'Ensayo de estudio de Titi', 'Ensaio de pesquisa de Titi', '蒂蒂的研究隨筆', '티티의 연구 에세이')}</h4>
          <div class="v33-essay-row"><strong>${P('観察した事実', 'Observed Facts', 'Hechos observados', 'Fatos observados', '觀察到的事實', '관찰한 사실')}</strong><p>${esc(pickedTask.essay.fact)}</p></div>
          <div class="v33-essay-row"><strong>${P('比べて見えたこと', 'What Comparison Revealed', 'Qué reveló la comparación', 'O que a comparação revelou', '比較後發現的事', '비교하며 알게 된 점')}</strong><p>${esc(pickedTask.essay.comparison)}</p></div>
          <div class="v33-essay-row"><strong>${P('まだ分からないこと', 'What Remains Unknown', 'Lo que aún desconocemos', 'O que ainda não sabemos', '尚未明瞭之處', '아직 알지 못한 점')}</strong><p>${esc(pickedTask.essay.unknown)}</p></div>
          <div class="v33-essay-row"><strong>${P('次の疑問', 'Next Question', 'Siguiente pregunta', 'Próxima pergunta', '下一個疑問', '다음 물음')}</strong><p>${esc(pickedTask.essay.nextInquiry)}</p></div>
        </section>`
      : '';

    const relatedLinks = (pickedTask.relatedEventIds || [])
      .map(evId => storyEngine?.getEvent?.(evId))
      .filter(Boolean)
      .slice(0, 3)
      .map(ev => {
        const done = isStoryCompleted(g, ev.id);
        const replayable = done || isStoryReplayUnlocked(g, ev.id);
        const canStart = !done && Boolean(storyEngine?.canStartEvent?.(ev.id));
        const evTitle = localizeEventMeta(ev).title;
        if (replayable) {
          return `<button type="button" class="btn brass-btn v33-rel-btn" data-act="storyReplay" data-arg="${esc(ev.id)}">${P(`回想：${esc(evTitle)}`, `Replay: ${esc(evTitle)}`, `Revivir: ${esc(evTitle)}`, `Rever: ${esc(evTitle)}`, `回想：${esc(evTitle)}`, `회상: ${esc(evTitle)}`)}</button>`;
        }
        if (canStart) {
          return `<button type="button" class="btn primary v33-rel-btn" data-act="v33StartPostGame" data-arg="${esc(ev.id)}">${P(`物語を開く：${esc(evTitle)}`, `Open Story: ${esc(evTitle)}`, `Abrir historia: ${esc(evTitle)}`, `Abrir história: ${esc(evTitle)}`, `開啟故事：${esc(evTitle)}`, `이야기 열기: ${esc(evTitle)}`)}</button>`;
        }
        return `<span class="v33-rel-locked" aria-disabled="true">${P(`未解放：${esc(evTitle)}`, `Locked: ${esc(evTitle)}`, `Bloqueado: ${esc(evTitle)}`, `Bloqueado: ${esc(evTitle)}`, `未解鎖：${esc(evTitle)}`, `미개방: ${esc(evTitle)}`)}</span>`;
      }).join('');

    detailHtml = `<section class="v33-task-detail ornate-panel">
      ${filigreeCorners()}
      <div class="v33-detail-head">
        <div>
          <small>${esc(activeField.name)}${isCjk ? ' ／ ' : ' / '}${esc(tierLabel)} (${pickedTask.id})</small>
          <h3>${esc(pickedTask.title)}</h3>
        </div>
        <span class="v33-status-tag is-${pickedTask.status}">${esc(pickedTask.statusLabel)}</span>
      </div>
      <p class="v33-purpose">${esc(pickedTask.purpose)}</p>
      <div class="v33-method-box">
        <strong>${P('観察の進め方', 'How to Observe', 'Cómo observar', 'Como observar', '觀察方式', '관찰 방법')}</strong>
        <p>${esc(pickedTask.observationMethod)}</p>
        <small class="muted">${esc(simEnabled ? pickedTask.simOnHint : pickedTask.simOffHint)}</small>
      </div>
      ${prereqNote}
      <ul class="v33-check-list">${checksHtml}</ul>
      <div class="v33-action-row">${actionBar}</div>
      ${essayHtml}
      ${relatedLinks ? `<div class="v33-related-row"><span>${P('関連する物語：', 'Related Stories:', 'Historias relacionadas:', 'Histórias relacionadas:', '相關故事：', '관련 이야기:')}</span>${relatedLinks}</div>` : ''}
    </section>`;
  }

  const freeSuggestions = buildFreeObservationSuggestions(g, {simStory, simEnabled});
  const freeHtml = `<section class="v33-free-obs ornate-panel">
    <div class="v33-free-head">
      <div>
        <h4>${P('自由観察と次の発見のヒント', 'Free Observation & Discovery Leads', 'Observación libre y pistas', 'Observação livre e pistas', '自由觀察與下次發現提示', '자유 관찰과 다음 발견 힌트')}</h4>
        <small class="muted">${P(
          '課題を選んでいなくても、日々の探索・育成・工房観察の成果はすべて自動で記録されます。',
          'Even without an active study selected, your everyday explorations, care, and workshop observations are logged automatically.',
          'Aunque no elijas un estudio activo, tus exploraciones, cuidados y observaciones del taller se registran automáticamente.',
          'Mesmo sem um estudo selecionado, suas expedições, cuidados e observações na oficina são registrados automaticamente.',
          '即使沒有選定研究課題，日常探索、培育與工房觀察的成果也都會自動記錄。',
          '과제를 선택하지 않아도 매일의 탐험, 육성, 공방 관찰 성과는 모두 자동으로 기록됩니다.'
        )}</small>
      </div>
      <button type="button" class="btn brass-btn" data-act="v33ObserveNow" data-arg="lab">${P('いまの工房を観察・記録', 'Observe Workshop Now', 'Observar taller ahora', 'Observar oficina agora', '觀察並記錄此刻工房', '지금 공방 관찰 · 기록')}</button>
    </div>
    <div class="v33-free-grid">
      ${freeSuggestions.map(s => `<div class="v33-free-card"><strong>${esc(s.title)}</strong><small>${esc(s.detail)}</small></div>`).join('')}
    </div>
  </section>`;

  return `<section class="v33-research-wrap" aria-label="${P('高度生命共生研究', 'Advanced Symbiosis Research', 'Estudios Avanzados de Convivencia', 'Estudos Avançados de Convivência', '進階生命共生研究', '심화 생명 공생 연구')}">
    <div class="v33-summary-strip ornate-panel">
      <div class="v33-summary-metrics">
        <span>${P(`高度研究 <b>${totalCompleted}</b> / 18課題`, `Advanced Research <b>${totalCompleted}</b> / 18`, `Estudios <b>${totalCompleted}</b> / 18`, `Pesquisa <b>${totalCompleted}</b> / 18`, `進階研究 <b>${totalCompleted}</b> / 18課題`, `심화 연구 <b>${totalCompleted}</b> / 18과제`)}</span>
        <span>${P(`研究書主要課題 <b>${storyReqDone}</b> / ${STORY_REQUIRED_TASK_IDS.length}`, `Monograph Core <b>${storyReqDone}</b> / ${STORY_REQUIRED_TASK_IDS.length}`, `Tratado <b>${storyReqDone}</b> / ${STORY_REQUIRED_TASK_IDS.length}`, `Tratado <b>${storyReqDone}</b> / ${STORY_REQUIRED_TASK_IDS.length}`, `研究書主要課題 <b>${storyReqDone}</b> / ${STORY_REQUIRED_TASK_IDS.length}`, `연구서 주요 과제 <b>${storyReqDone}</b> / ${STORY_REQUIRED_TASK_IDS.length}`)}</span>
        <span>${P(`クリア後観察 <b>${g.story?.v33?.aggregates?.postClearObsCount || 0}</b>件`, `Observations <b>${g.story?.v33?.aggregates?.postClearObsCount || 0}</b>`, `Observaciones <b>${g.story?.v33?.aggregates?.postClearObsCount || 0}</b>`, `Observações <b>${g.story?.v33?.aggregates?.postClearObsCount || 0}</b>`, `通關後觀察 <b>${g.story?.v33?.aggregates?.postClearObsCount || 0}</b>筆`, `엔딩 후 관찰 <b>${g.story?.v33?.aggregates?.postClearObsCount || 0}</b>건`)}</span>
      </div>
      <small class="muted">${esc(activeField.description)}</small>
    </div>
    <div class="v33-field-tabs" role="tablist" aria-label="${P('研究分野', 'Research Fields', 'Campos de estudio', 'Áreas de pesquisa', '研究領域', '연구 분야')}">${fieldTabsHtml}</div>
    <div class="v33-research-split">
      <aside class="v33-task-list">${taskCardsHtml}</aside>
      ${detailHtml}
    </div>
    ${freeHtml}
  </section>`;
}

/* ==========================================================================
   2. MAGIC PHENOMENA ENCYCLOPEDIA TAB (12 REAL PHENOMENA)
   ========================================================================== */

export function renderV33PhenomenaTab(g, storyEngine, {
  selectedPhenomId = null,
  activePhenomena = [],
  failedArt = null
} = {}) {
  const lang = getLang();
  const isJa = lang === 'ja';
  const isCjk = isJa || lang === 'zh-TW';
  const P = (ja, en, es, pt, zh, ko) => pick(ja, en, es, pt, zh, ko, lang);
  const simStory = storyEngine?.simStory ?? null;
  const simEnabled = Boolean(storyEngine?.simEnabled);
  const view = buildPhenomenaEncyclopediaView(g, {simStory, simEnabled, activePhenomena});
  const picked = view.entries.find(e => e.id === selectedPhenomId) || view.entries[0];

  const unobsList = view.observable.filter(o => !o.alreadyObserved);
  const observableBanner = unobsList.length > 0
    ? `<div class="v33-phenom-alert ornate-panel">
        <div>
          <strong>✦ ${P(
            `観察できる魔法現象が ${unobsList.length}件 あります`,
            `${unobsList.length} Observable Magic ${unobsList.length === 1 ? 'Phenomenon' : 'Phenomena'} Ready`,
            `Hay ${unobsList.length} ${unobsList.length === 1 ? 'fenómeno mágico observable' : 'fenómenos mágicos observables'}`,
            `Há ${unobsList.length} ${unobsList.length === 1 ? 'fenômeno mágico observável' : 'fenômenos mágicos observáveis'}`,
            `目前有 ${unobsList.length} 件可觀察的魔法現象`,
            `관찰할 수 있는 마법 현상이 ${unobsList.length}건 있습니다`
          )}</strong>
          <small class="muted">${P(
            '発生した現象をティティが観察・記録すると、魔法現象図鑑と研究記録へ収められます。',
            'Have Titi observe and record active phenomena to enter them in the Phenomena Encyclopedia and research notes.',
            'Cuando Titi observa y registra un fenómeno activo, queda anotado en la Guía de Fenómenos y en el diario.',
            'Quando Titi observa e registra um fenômeno ativo, ele entra no Guia de Fenômenos e nas notas de pesquisa.',
            '由蒂蒂觀察並記錄發生的現象後，就會收錄進魔法現象圖鑑與研究紀錄中。',
            '발생한 현상을 티티가 관찰하고 기록하면 마법 현상 도감과 연구 기록에 수록됩니다.'
          )}</small>
        </div>
        <div class="v33-phenom-alert-btns">
          ${unobsList.slice(0, 3).map((o, idx) =>
            `<button type="button" class="btn primary" data-act="v33ObservePhenom" data-arg="${idx}">${P(
              `「${esc(o.name)}」を記録${o.isFirstDiscovery ? '（初発見）' : '（比較）'}`,
              `Record "${esc(o.name)}" (${o.isFirstDiscovery ? 'New' : 'Compare'})`,
              `Registrar «${esc(o.name)}» (${o.isFirstDiscovery ? 'Nuevo' : 'Comparar'})`,
              `Registrar “${esc(o.name)}” (${o.isFirstDiscovery ? 'Novo' : 'Comparar'})`,
              `記錄「${esc(o.name)}」${o.isFirstDiscovery ? '（初次發現）' : '（比較）'}`,
              `'${esc(o.name)}' 기록 (${o.isFirstDiscovery ? '첫 발견' : '비교'})`
            )}</button>`
          ).join('')}
        </div>
      </div>`
    : '';

  const gridHtml = view.entries.map(entry => {
    const isSel = entry.id === picked?.id;
    const bgVis = entry.discovered ? resolveStoryVisual(entry.visualBg, failedArt) : null;
    const hasObs = entry.observableNow.length > 0;
    return `<button type="button" class="v33-phenom-card${entry.discovered ? ' is-discovered' : ' is-unknown'}${isSel ? ' is-selected' : ''}${hasObs ? ' is-observable' : ''}" data-act="v33Phenomenon" data-arg="${entry.id}">
      <div class="v33-phenom-thumb tone-${entry.fxTone}">
        ${bgVis?.imgPath ? `<img src="${bgVis.imgPath}" alt="" decoding="async">` : '<span class="v33-phenom-sigil" aria-hidden="true">✦</span>'}
        <span class="v33-phenom-scope">${esc(entry.scopeLabel)}</span>
        ${hasObs ? `<span class="v33-phenom-live-dot">${P('観察可', 'Observe', 'Observar', 'Observar', '可觀察', '관찰 가능')}</span>` : ''}
      </div>
      <strong>${entry.discovered ? esc(entry.name) : `${isCjk ? '？？？' : '???'} #${String(entry.order).padStart(2, '0')}`}</strong>
      <small>${entry.discovered
        ? P(`観察 ${entry.totalObserved}回`, `Observed ${entry.totalObserved}×`, `Visto ${entry.totalObserved}×`, `Visto ${entry.totalObserved}×`, `觀察 ${entry.totalObserved}次`, `관찰 ${entry.totalObserved}회`)
        : esc(entry.areaNames.slice(0, 2).join(isCjk ? '・' : ' · '))}</small>
    </button>`;
  }).join('');

  let detailHtml = '';
  if (picked) {
    const bgVis = resolveStoryVisual(picked.visualBg, failedArt);
    const first = picked.firstObserved;
    const firstPlace = first && Number.isInteger(first.areaId) && areas[first.areaId]
      ? locAreaName(first.areaId)
      : P('星屑工房', 'Stardust Workshop', 'Taller Estelar', 'Oficina Estelar', '星屑工房', '별가루 공방');
    detailHtml = `<section class="v33-phenom-detail ornate-panel">
      ${filigreeCorners()}
      <div class="v33-phenom-hero tone-${picked.fxTone}${picked.discovered ? '' : ' is-silhouette'}">
        ${picked.discovered && bgVis?.imgPath ? `<img src="${bgVis.imgPath}" alt="" decoding="async">` : ''}
        <div class="v33-phenom-hero-fx" aria-hidden="true"></div>
        <div class="v33-phenom-hero-cap">
          <span>${esc(picked.scopeLabel)}${isCjk ? ' ／ ' : ' / '}No.${String(picked.order).padStart(2, '0')}</span>
          <h3>${picked.discovered ? esc(picked.name) : P('未発見の魔法現象', 'Undiscovered Magic Phenomenon', 'Fenómeno mágico por descubrir', 'Fenômeno mágico não descoberto', '尚未發現的魔法現象', '미발견 마법 현상')}</h3>
        </div>
      </div>
      <div class="v33-phenom-body">
        <div class="v33-phenom-tags">
          <span>${P('関連場所：', 'Locations: ', 'Lugares: ', 'Locais: ', '相關地點：', '관련 장소: ')}${esc(picked.areaNames.join(isCjk ? '・' : ' · '))}</span>
          ${picked.relatedSkills.length ? `<span>${P('関連能力：', 'Related Skills: ', 'Habilidades: ', 'Habilidades: ', '相關能力：', '관련 능력: ')}${esc(picked.relatedSkills.join(isCjk ? '・' : ' · '))}</span>` : ''}
        </div>
        ${picked.discovered
          ? `<p>${esc(picked.desc)}</p>
             <div class="v33-study-note"><strong>${P('ティティの考察', 'Titi’s Study Note', 'Nota de estudio de Titi', 'Nota de estudo de Titi', '蒂蒂的考察', '티티의 고찰')}</strong><p>${esc(picked.studyNote)}</p></div>
             ${first ? `<div class="v33-first-obs-box">
               <strong>${P('初回観察の記録', 'First Observation Record', 'Primera observación', 'Registro da primeira observação', '初次觀察紀錄', '첫 관찰 기록')}</strong>
               <small>${P(
                 `${first.day}日目 ・ ${esc(firstPlace)}（${esc(phases[first.phase] || '昼')}）`,
                 `Day ${first.day} · ${esc(firstPlace)} (${esc(locPhase(first.phase))})`,
                 `Día ${first.day} · ${esc(firstPlace)} (${esc(locPhase(first.phase))})`,
                 `Dia ${first.day} · ${esc(firstPlace)} (${esc(locPhase(first.phase))})`,
                 `第 ${first.day} 天 ・ ${esc(firstPlace)}（${esc(locPhase(first.phase))}）`,
                 `${first.day}일차 · ${esc(firstPlace)} (${esc(locPhase(first.phase))})`
               )}</small>
               ${first.participants?.length ? `<small>${P('居合わせた仲間：', 'Companions Present: ', 'Compañeros presentes: ', 'Companheiros presentes: ', '在場夥伴：', '함께한 동료: ')}${esc(first.participants.join(isCjk ? '・' : ', '))}</small>` : ''}
               <p>${esc(first.summary)}</p>
             </div>` : ''}
             <div class="v33-comp-box">
               <strong>${P(`比較観察の記録（${picked.comparisons.length}件）`, `Comparative Observations (${picked.comparisons.length})`, `Observaciones comparativas (${picked.comparisons.length})`, `Observações comparativas (${picked.comparisons.length})`, `比較觀察紀錄（${picked.comparisons.length}件）`, `비교 관찰 기록 (${picked.comparisons.length}건)`)}</strong>
               ${picked.comparisons.length
                 ? `<ul>${picked.comparisons.slice(-4).reverse().map(c =>
                     `<li><span>${P(`${c.day}日目・${esc(c.diffLabel)}`, `Day ${c.day} · ${esc(c.diffLabel)}`, `Día ${c.day} · ${esc(c.diffLabel)}`, `Dia ${c.day} · ${esc(c.diffLabel)}`, `第 ${c.day} 天・${esc(c.diffLabel)}`, `${c.day}일차 · ${esc(c.diffLabel)}`)}</span><small>${esc(c.note)}</small></li>`
                   ).join('')}</ul>`
                 : `<small class="muted">${P(
                     '別の時間帯・地域・仲間や能力の組み合わせで再観察すると、比較記録が追記されます。',
                     'Observe this phenomenon again in a different time of day, region, or with different companions to add comparative entries.',
                     'Vuelve a observar este fenómeno en otro horario, región o con otros compañeros para sumar notas comparativas.',
                     'Observe este fenômeno novamente em outro horário, região ou com outros companheiros para adicionar registros comparativos.',
                     '在不同時段、地區，或搭配不同夥伴與能力組合再次觀察時，便會追加比較紀錄。',
                     '다른 시간대나 지역, 또는 다른 동료·능력 조합으로 다시 관찰하면 비교 기록이 추가됩니다.'
                   )}</small>`}
             </div>`
          : `<div class="v33-hint-box">
               <strong>${P('発見のヒント', 'Discovery Hint', 'Pista de descubrimiento', 'Dica de descoberta', '發現提示', '발견 힌트')}</strong>
               <p>${esc(picked.hint)}</p>
               ${!simEnabled ? `<small class="muted">${P(
                 '※ 設定で「トイメルの自律生活」を有効にすると、工房や探索地域で魔法現象と出会えます。',
                 '* Enable "Autonomous Toymel Life" in Settings to witness magic phenomena in the workshop and regions.',
                 '* Activa «Vida autónoma Toymel» en Ajustes para presenciar fenómenos mágicos en el taller y las regiones.',
                 '* Ative “Vida autônoma dos Toymel” em Ajustes para presenciar fenômenos mágicos na oficina e nas regiões.',
                 '※ 在設定中開啟「托伊梅爾的自主生活」，就能在工房與探索地區遇見魔法現象。',
                 '※ 설정에서 "토이멜 자율 생활"을 켜면 공방과 탐험 지역에서 마법 현상을 만날 수 있습니다.'
               )}</small>` : ''}
             </div>`}
      </div>
    </section>`;
  }

  return `<section class="v33-phenom-wrap" aria-label="${P('魔法現象図鑑', 'Magic Phenomena Encyclopedia', 'Guía de Fenómenos Mágicos', 'Guia de Fenômenos Mágicos', '魔法現象圖鑑', '마법 현상 도감')}">
    <div class="v33-summary-strip ornate-panel">
      <div class="v33-summary-metrics">
        <span>${P(`魔法現象図鑑 <b>${view.discoveredCount}</b> / ${view.total}種`, `Magic Phenomena <b>${view.discoveredCount}</b> / ${view.total}`, `Fenómenos mágicos <b>${view.discoveredCount}</b> / ${view.total}`, `Fenômenos mágicos <b>${view.discoveredCount}</b> / ${view.total}`, `魔法現象圖鑑 <b>${view.discoveredCount}</b> / ${view.total}種`, `마법 현상 도감 <b>${view.discoveredCount}</b> / ${view.total}종`)}</span>
        <span>${P(`比較観察 <b>${g.story?.v33?.aggregates?.comparisonCount || 0}</b>件`, `Comparisons <b>${g.story?.v33?.aggregates?.comparisonCount || 0}</b>`, `Comparativas <b>${g.story?.v33?.aggregates?.comparisonCount || 0}</b>`, `Comparativas <b>${g.story?.v33?.aggregates?.comparisonCount || 0}</b>`, `比較觀察 <b>${g.story?.v33?.aggregates?.comparisonCount || 0}</b>件`, `비교 관찰 <b>${g.story?.v33?.aggregates?.comparisonCount || 0}</b>건`)}</span>
      </div>
      <small class="muted">${P(
        '発生した現象を観察・記録して初めて図鑑に載ります。同じ出来事の重複計上はされません。',
        'Phenomena are entered in the encyclopedia only after Titi observes and records them. Each event is counted once.',
        'Los fenómenos solo entran en la guía cuando Titi los observa y registra. Cada suceso se cuenta una sola vez.',
        'Os fenômenos só entram no guia depois que Titi os observa e registra. Cada ocorrência é contada apenas uma vez.',
        '發生的現象必須經過觀察並記錄才會登錄圖鑑，同一事件不會重複計算。',
        '발생한 현상을 관찰하고 기록해야 비로소 도감에 등재됩니다. 같은 사건은 중복 집계되지 않습니다.'
      )}</small>
    </div>
    ${observableBanner}
    <div class="v33-phenom-split">
      <div class="v33-phenom-grid">${gridHtml}</div>
      ${detailHtml}
    </div>
  </section>`;
}

/* ==========================================================================
   3. ARCHIVES, LONG-TERM GOALS, COLLECTION OVERVIEW, 15 ACHIEVEMENTS & MILESTONES
   ========================================================================== */

export function renderV33ArchivesAndMasteryTab(g, storyEngine, {
  archiveSubTab = 'records',
  archives = [],
  failedArt = null
} = {}) {
  const lang = getLang();
  const isJa = lang === 'ja';
  const isCjk = isJa || lang === 'zh-TW';
  const P = (ja, en, es, pt, zh, ko) => pick(ja, en, es, pt, zh, ko, lang);
  const simStory = storyEngine?.simStory ?? null;
  const simEnabled = Boolean(storyEngine?.simEnabled);
  const v33 = g?.story?.v33;
  const earnedCount = Object.keys(v33?.achievements || {}).length;
  const equippedTitle = getEquippedTitleLabel(g);
  const arcUnlocked = archives.filter(a => a.unlocked).length;

  const subTabs = [
    {id: 'records', label: P(`研究記録（${arcUnlocked}/${archives.length}）`, `Archives (${arcUnlocked}/${archives.length})`, `Archivos (${arcUnlocked}/${archives.length})`, `Arquivos (${arcUnlocked}/${archives.length})`, `研究紀錄（${arcUnlocked}/${archives.length}）`, `연구 기록 (${arcUnlocked}/${archives.length})`)},
    {id: 'goals', label: P('長期目標・収集', 'Goals & Overview', 'Metas y resumen', 'Metas e resumo', '長期目標・收集', '장기 목표 · 수집')},
    {id: 'achievements', label: P(`研究功績・称号（${earnedCount}/${RESEARCH_ACHIEVEMENTS.length}）`, `Achievements (${earnedCount}/${RESEARCH_ACHIEVEMENTS.length})`, `Logros (${earnedCount}/${RESEARCH_ACHIEVEMENTS.length})`, `Conquistas (${earnedCount}/${RESEARCH_ACHIEVEMENTS.length})`, `研究功績・稱號（${earnedCount}/${RESEARCH_ACHIEVEMENTS.length}）`, `연구 공적 · 칭호 (${earnedCount}/${RESEARCH_ACHIEVEMENTS.length})`)},
    {id: 'milestones', label: P('記念日・節目', 'Milestones', 'Hitos', 'Marcos', '紀念日・里程碑', '기념일 · 발자취')}
  ];

  const subBar = `<div class="v33-subtab-row" role="tablist">
    ${subTabs.map(t => `<button type="button" class="sj-album-chip${archiveSubTab === t.id ? ' is-selected' : ''}" data-act="v33ArchiveSub" data-arg="${t.id}">${esc(t.label)}</button>`).join('')}
    ${equippedTitle ? `<span class="v33-equipped-ribbon">✦ ${P(`現在の称号「${esc(equippedTitle)}」`, `Title: "${esc(equippedTitle)}"`, `Título: «${esc(equippedTitle)}»`, `Título: “${esc(equippedTitle)}”`, `目前稱號「${esc(equippedTitle)}」`, `현재 칭호 '${esc(equippedTitle)}'`)}</span>` : ''}
  </div>`;

  let bodyHtml = '';

  if (archiveSubTab === 'goals') {
    const goals = buildLongTermGoals(g, storyEngine, {simStory, simEnabled});
    const col = buildCollectionSummary(g, storyEngine, {simStory, simEnabled});
    bodyHtml = `<div class="v33-goals-layout">
      <section class="ornate-panel v33-goals-box">
        <h4>${P('いま取り組める長期目標', 'Active Long-Term Goals', 'Metas a largo plazo', 'Metas de longo prazo', '目前可進行的長期目標', '지금 진행할 수 있는 장기 목표')}</h4>
        <div class="v33-goal-list">
          ${goals.map(gl => `<article class="v33-goal-card${gl.done ? ' is-done' : ''}">
            <div>
              <span class="v33-goal-cat">${esc(gl.category)}</span>
              <strong>${esc(gl.title)}</strong>
              <small>${esc(gl.detail)}</small>
            </div>
            <div class="v33-goal-right">
              <span class="v33-goal-prog">${esc(gl.progressText)}</span>
              ${!gl.done && gl.action
                ? `<button type="button" class="btn brass-btn" data-act="${gl.action.act}" data-arg="${gl.action.arg}">${P('開く', 'Open', 'Abrir', 'Abrir', '開啟', '열기')}</button>`
                : `<span class="v33-done-seal">${P('達成', 'Complete', 'Logrado', 'Concluído', '達成', '달성')}</span>`}
            </div>
          </article>`).join('')}
        </div>
      </section>
      <section class="ornate-panel v33-col-box">
        <h4>${P('収集・研究の全体見取り図', 'Collection & Research Overview', 'Resumen de colección y estudio', 'Resumo de coleção e pesquisa', '收集與研究總覽', '수집 · 연구 전체 현황')}</h4>
        <div class="v33-col-grid">
          <div class="v33-col-item"><span>${P('トイメル図鑑（発見済）', 'Toymel Grimoire (Discovered)', 'Grimorio Toymel (descubiertos)', 'Grimório Toymel (descobertos)', '托伊梅爾圖鑑（已發現）', '토이멜 도감 (발견)')}</span><b>${col.species.discovered} / ${col.species.total}${isCjk ? '種' : (lang === 'ko-KR' ? '종' : '')}</b><small>${P(`現在所持：${col.species.ownedUnique}種（計${col.species.totalPets}体）`, `Befriended: ${col.species.ownedUnique} species (${col.species.totalPets} total)`, `Compañeros: ${col.species.ownedUnique} esp. (${col.species.totalPets} en total)`, `Companheiros: ${col.species.ownedUnique} esp. (${col.species.totalPets} no total)`, `目前夥伴：${col.species.ownedUnique}種（共${col.species.totalPets}位）`, `현재 동료: ${col.species.ownedUnique}종 (총 ${col.species.totalPets}마리)`)}</small></div>
          <div class="v33-col-item"><span>${P('高度生命共生研究', 'Advanced Symbiosis Research', 'Estudios de Convivencia', 'Estudos de Convivência', '進階生命共生研究', '심화 생명 공생 연구')}</span><b>${col.research.completed} / ${col.research.total}${isCjk ? '課題' : (lang === 'ko-KR' ? '과제' : '')}</b><small>${P('6分野×3段階', '6 Fields × 3 Tiers', '6 campos × 3 niveles', '6 áreas × 3 níveis', '6大領域×3階段', '6분야 × 3단계')}</small></div>
          <div class="v33-col-item"><span>${P('魔法現象図鑑', 'Magic Phenomena', 'Fenómenos Mágicos', 'Fenômenos Mágicos', '魔法現象圖鑑', '마법 현상 도감')}</span><b>${col.phenomena.discovered} / ${col.phenomena.total}${isCjk ? '種' : (lang === 'ko-KR' ? '종' : '')}</b><small>${P('工房4種・地域8種', '4 Workshop · 8 Regional', '4 taller · 8 regionales', '4 oficina · 8 regionais', '工房4種・地區8種', '공방 4종 · 지역 8종')}</small></div>
          <div class="v33-col-item"><span>${P('研究功績・称号', 'Achievements & Titles', 'Logros y títulos', 'Conquistas e títulos', '研究功績・稱號', '연구 공적 · 칭호')}</span><b>${col.achievements.earned} / ${col.achievements.total}${isCjk ? '件' : (lang === 'ko-KR' ? '건' : '')}</b><small>${P('記念称号のみ（能力補正なし）', 'Commemorative titles only (no stat buffs)', 'Solo títulos conmemorativos (sin bonos)', 'Apenas títulos comemorativos (sem bônus)', '純紀念稱號（無能力加成）', '기념 칭호 전용 (능력 보정 없음)')}</small></div>
          <div class="v33-col-item"><span>${P('メイン物語（全8章）', 'Main Story (8 Chapters)', 'Historia principal (8 cap.)', 'História principal (8 cap.)', '主線故事（共8章）', '메인 스토리 (총 8장)')}</span><b>${col.stories.mainCompleted} / ${col.stories.mainTotal}${isCjk ? '話' : (lang === 'ko-KR' ? '화' : '')}</b><small>${P(`クリア後物語：${col.stories.postGameCompleted} / ${col.stories.postGameTotal}話`, `Post-Game: ${col.stories.postGameCompleted} / ${col.stories.postGameTotal}`, `Posthistoria: ${col.stories.postGameCompleted} / ${col.stories.postGameTotal}`, `Pós-jogo: ${col.stories.postGameCompleted} / ${col.stories.postGameTotal}`, `通關後故事：${col.stories.postGameCompleted} / ${col.stories.postGameTotal}話`, `엔딩 후 이야기: ${col.stories.postGameCompleted} / ${col.stories.postGameTotal}화`)}</small></div>
          <div class="v33-col-item"><span>${P('素材・原型玩具（発見済）', 'Materials & Prototype Toys', 'Materiales y prototipos', 'Materiais e protótipos', '素材・原型玩具（已發現）', '소재 · 원형 장난감 (발견)')}</span><b>${P(`素材 ${col.materials.discovered}/${col.materials.total}`, `Materials ${col.materials.discovered}/${col.materials.total}`, `Materiales ${col.materials.discovered}/${col.materials.total}`, `Materiais ${col.materials.discovered}/${col.materials.total}`, `素材 ${col.materials.discovered}/${col.materials.total}`, `소재 ${col.materials.discovered}/${col.materials.total}`)}</b><small>${P(`原型玩具 ${col.toys.discovered}/${col.toys.total}種`, `Prototype Toys ${col.toys.discovered}/${col.toys.total}`, `Prototipos ${col.toys.discovered}/${col.toys.total}`, `Protótipos ${col.toys.discovered}/${col.toys.total}`, `原型玩具 ${col.toys.discovered}/${col.toys.total}種`, `원형 장난감 ${col.toys.discovered}/${col.toys.total}종`)}</small></div>
        </div>
        <p class="v33-unbounded-note">${P(
          `上限のない継続記録（達成率の分母には含めません）：思い出アルバム ${col.unbounded.albumEntries}件 ／ クリア後観察 ${col.unbounded.observations}件 ／ 比較観察 ${col.unbounded.comparisons}件`,
          `Open-ended records (not counted in completion %): Memory Album ${col.unbounded.albumEntries} · Post-Clear Observations ${col.unbounded.observations} · Comparisons ${col.unbounded.comparisons}`,
          `Registros continuos (fuera del % de progreso): Álbum ${col.unbounded.albumEntries} · Observaciones ${col.unbounded.observations} · Comparativas ${col.unbounded.comparisons}`,
          `Registros contínuos (fora da % de conclusão): Álbum ${col.unbounded.albumEntries} · Observações ${col.unbounded.observations} · Comparativas ${col.unbounded.comparisons}`,
          `無上限的持續紀錄（不計入達成率分母）：回憶相簿 ${col.unbounded.albumEntries}件 ／ 通關後觀察 ${col.unbounded.observations}件 ／ 比較觀察 ${col.unbounded.comparisons}件`,
          `상한 없는 지속 기록 (달성률 분모 제외): 추억 앨범 ${col.unbounded.albumEntries}건 · 엔딩 후 관찰 ${col.unbounded.observations}건 · 비교 관찰 ${col.unbounded.comparisons}건`
        )}</p>
      </section>
    </div>`;
  } else if (archiveSubTab === 'achievements') {
    bodyHtml = `<div class="v33-ach-head-note ornate-panel">
      <p>${P(
        '研究功績と称号はすべて純粋な記念です。能力補正や報酬倍率、コンテンツ制限はありません。一度獲得した称号は編成や仲間が変わっても失われません。',
        'All Research Achievements and Titles are purely commemorative—they grant no stat bonuses, multipliers, or content gates. Once earned, a title is yours to keep forever.',
        'Todos los logros y títulos son puramente conmemorativos: no otorgan bonos ni bloquean contenido. Una vez obtenidos, se conservan para siempre.',
        'Todas as conquistas e títulos são puramente comemorativos: não concedem bônus nem bloqueiam conteúdo. Uma vez obtidos, ficam salvos para sempre.',
        '所有研究功績與稱號皆為純粹紀念，不會提供能力加成、獎勵倍率或限制任何內容。一旦獲得稱號，即使更換隊伍或夥伴也不會消失。',
        '모든 연구 공적과 칭호는 순수한 기념입니다. 능력치 보정이나 보상 배율, 콘텐츠 제한은 없으며, 한 번 얻은 칭호는 편성이나 동료가 바뀌어도 사라지지 않습니다.'
      )}</p>
      ${equippedTitle ? `<button type="button" class="btn plain" data-act="v33EquipTitle" data-arg="">${P('称号表示を外す', 'Remove Title', 'Quitar título', 'Remover título', '取消顯示稱號', '칭호 표시 해제')}</button>` : ''}
    </div>
    <div class="v33-ach-grid">
      ${RESEARCH_ACHIEVEMENTS.map(rawAch => {
        const ach = locAchievement(rawAch);
        const rec = v33?.achievements?.[ach.id] || null;
        const earned = Boolean(rec);
        const isEquipped = v33?.equippedTitleId === ach.id;
        return `<article class="v33-ach-card ornate-panel${earned ? ' is-earned' : ' is-locked'}${isEquipped ? ' is-equipped' : ''}">
          <div class="v33-ach-top">
            <span class="v33-ach-num">#${String(ach.order).padStart(2, '0')}</span>
            <span class="v33-status-tag ${earned ? 'is-completed' : 'is-locked'}">${earned
              ? P(`${rec.earnedAtDay}日目獲得`, `Earned Day ${rec.earnedAtDay}`, `Obtenido día ${rec.earnedAtDay}`, `Obtido dia ${rec.earnedAtDay}`, `第 ${rec.earnedAtDay} 天獲得`, `${rec.earnedAtDay}일차 획득`)
              : P('未獲得', 'Locked', 'Bloqueado', 'Bloqueado', '尚未獲得', '미획득')}</span>
          </div>
          <h4>${P(`称号「${esc(ach.title)}」`, `Title: "${esc(ach.title)}"`, `Título: «${esc(ach.title)}»`, `Título: “${esc(ach.title)}”`, `稱號「${esc(ach.title)}」`, `칭호 '${esc(ach.title)}'`)}</h4>
          <small class="v33-ach-name">${esc(ach.name)}</small>
          <p>${esc(ach.desc)}</p>
          ${earned
            ? `<button type="button" class="btn ${isEquipped ? 'primary' : 'brass-btn'}" data-act="v33EquipTitle" data-arg="${isEquipped ? '' : ach.id}">${isEquipped
                ? P('表示中（外す）', 'Displayed (Remove)', 'En uso (quitar)', 'Em uso (remover)', '顯示中（取消）', '표시 중 (해제)')
                : P('この称号をつける', 'Display This Title', 'Mostrar título', 'Exibir título', '佩戴此稱號', '이 칭호 달기')}</button>`
            : ''}
        </article>`;
      }).join('')}
    </div>`;
  } else if (archiveSubTab === 'milestones') {
    const msList = buildMilestonesView(g, {simStory, simEnabled});
    bodyHtml = `<div class="v33-ms-list">
      ${msList.map(m => {
        const vis = m.assetId ? resolveStoryVisual(m.assetId, failedArt) : null;
        return `<article class="v33-ms-card ornate-panel">
          ${vis?.imgPath ? `<img class="v33-ms-thumb" src="${vis.imgPath}" alt="" decoding="async">` : '<span class="v33-ms-emblem" aria-hidden="true">✦</span>'}
          <div>
            <small>${Number.isInteger(m.day) ? P(`${m.day}日目`, `Day ${m.day}`, `Día ${m.day}`, `Dia ${m.day}`, `第 ${m.day} 天`, `${m.day}일차`) : P('大切な節目の記録', 'Cherished Milestone', 'Hito especial', 'Marco especial', '珍貴的里程碑紀錄', '소중한 발자취의 기록')}</small>
            <h4>${esc(m.label)}</h4>
            <p>${esc(m.detail)}</p>
          </div>
        </article>`;
      }).join('')}
    </div>`;
  } else {
    bodyHtml = `<div class="sj-archive-grid">${archives.map(arc => `<article class="sj-archive-card ornate-panel${arc.unlocked ? '' : ' is-locked'}">
      <div class="sj-archive-head">
        <strong>${arc.unlocked ? esc(arc.title) : P('未解読の研究記録', 'Undeciphered Archive', 'Archivo sin descifrar', 'Arquivo não decifrado', '尚未解讀的研究紀錄', '미해독 연구 기록')}</strong>
        <span class="sj-status ${arc.unlocked ? 'is-done' : 'is-locked'}">${arc.unlocked ? P('閲覧可', 'Readable', 'Legible', 'Legível', '可閱覽', '열람 가능') : P('未発見', 'Locked', 'Bloqueado', 'Bloqueado', '尚未發現', '미발견')}</span>
      </div>
      <p>${arc.unlocked
        ? esc(arc.excerpt)
        : P('物語と各地の研究を進めると、セレスティアやティティの研究記録がここへ集まります。', 'Advance the story and regional research to gather Celestia’s and Titi’s notes here.', 'Avanza en la historia y en los estudios regionales para reunir aquí las notas de Celestia y Titi.', 'Avance na história e nos estudos regionais para reunir aqui as anotações de Celestia e Titi.', '隨著故事與各地研究的進展，賽蕾絲緹亞與蒂蒂的研究紀錄會陸續彙整於此。', '이야기와 각지 연구를 진행하면 셀레스티아와 티티의 연구 기록이 이곳에 모입니다.')}</p>
    </article>`).join('')}</div>`;
  }

  return `<section class="v33-mastery-wrap" aria-label="${P('研究記録と功績', 'Archives & Mastery', 'Archivos y logros', 'Arquivos e conquistas', '研究紀錄與功績', '연구 기록과 공적')}">
    ${subBar}
    ${bodyHtml}
  </section>`;
}
