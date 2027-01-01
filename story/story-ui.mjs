import {resolveStoryVisual,storyFallbackSvg} from './story-assets.mjs';
import {CHAPTERS,POSTGAME_CHAPTERS,getChapterStatus,getCurrentStoryObjective} from './story-chapters.mjs';
import {isStoryCompleted,isStoryReplayUnlocked} from './story-save.mjs';
import {escapeStoryHtml} from './story-cast.mjs';
import {ALBUM_CATEGORIES,getAlbumCategoryLabel,buildMemoryAlbumView} from './memory-album.mjs';
import {getAvailableLifeStories,getCategoryLabel} from './life-story-director.mjs';
import {SPECIES_LORE_32} from './data/v32-species-lore.mjs';
import {areas,species,toys} from '../data.mjs';
import {svgIcon,filigreeCorners,areaBackdropSvg,labBackdropSvg,openingBackdropSvg} from '../ui-ornaments.mjs';
import {getFullscreenButtonMarkup} from '../display.mjs';
import {
  isPostGameUnlocked,
  evaluateAllResearchTasks,
  buildPhenomenaEncyclopediaView,
  getEquippedTitleLabel
} from './v33-research-engine.mjs';
import {
  renderV33ResearchTab,
  renderV33PhenomenaTab,
  renderV33ArchivesAndMasteryTab
} from './v33-journal-ui.mjs';
import {PHENOMENA_ENCYCLOPEDIA_MAP} from './v33-research-data.mjs';
import {
  getLang,
  pick,
  locAreaName,
  locSpeciesName,
  locSpeciesLore,
  locToyName,
  locAttr,
  locSkill,
  locChapter,
  locPhenomenon
} from '../i18n/index.mjs';
import {localizeEventMeta} from '../i18n/stories/index.mjs';

/* ==========================================================================
   STORY OVERLAY & RESEARCH JOURNAL / REPLAY UI RENDERER (Ver.3.1 + Ver.4.1 i18n)
   - Fits cleanly inside the 960x540 16:9 stage.
   - Distinct presentation for dialogue, narration, letter, research journal,
     field observation, choices, and dynamic ending memory montage.
   - Zero broken images: uses `resolveStoryVisual` + crisp SVG/CSS fallbacks.
   ========================================================================== */

function renderVisualBg(assetId, failedArt, entering = false) {
  const vis = resolveStoryVisual(assetId, failedArt);
  const enterCls = entering ? ' is-entering' : '';
  const dataAttr = assetId ? ` data-story-asset="${escapeStoryHtml(assetId)}"` : '';
  if (vis.mode === 'image') {
    return `<img class="story-bg-img${enterCls}" src="${vis.imgPath}" alt="${escapeStoryHtml(vis.alt)}" decoding="async"${dataAttr}>`;
  }
  if (vis.mode === 'image-with-overlay') {
    return `<img class="story-bg-img is-tinted${enterCls}" src="${vis.imgPath}" alt="${escapeStoryHtml(vis.alt)}" decoding="async"${dataAttr}><div class="story-bg-overlay-svg">${storyFallbackSvg(vis.fallbackKind)}</div>`;
  }
  if (assetId?.startsWith('area-')) {
    const idx = Number(assetId.replace('area-', ''));
    return `<div class="story-bg-fallback${enterCls}">${areaBackdropSvg(Number.isFinite(idx) ? idx : 0)}</div>`;
  }
  if (assetId === 'event-opening') {
    return `<div class="story-bg-fallback${enterCls}">${openingBackdropSvg(0)}</div>`;
  }
  if (assetId === 'scene-lab') {
    return `<div class="story-bg-fallback${enterCls}">${labBackdropSvg(0)}</div>`;
  }
  return `<div class="story-bg-fallback${enterCls}">${storyFallbackSvg(vis.fallbackKind)}</div>`;
}

function renderVisualActor(actorObj, side, failedArt, entering = false) {
  if (!actorObj || !actorObj.asset) return '';
  const vis = resolveStoryVisual(actorObj.asset, failedArt);
  const echoCls = actorObj.echo ? ' is-echo' : '';
  const finalCls = vis.mode === 'image' ? ' has-final-art' : '';
  const exprCls = vis.expressionTone ? ` expr-${vis.expressionTone}` : '';
  const enterCls = entering ? ' is-entering' : '';
  let inner = '';
  if (vis.mode === 'image' || vis.mode === 'image-fallback') {
    inner = `<img class="story-actor-img" src="${vis.imgPath}" alt="${escapeStoryHtml(vis.alt)}" decoding="async" data-story-asset="${escapeStoryHtml(actorObj.asset)}">`;
  } else {
    inner = storyFallbackSvg(vis.fallbackKind);
  }
  return `<div class="story-actor-slot is-${side}${echoCls}${finalCls}${exprCls}${enterCls}">${inner}</div>`;
}

function renderVisualPet(petObj, side, failedArt, entering = false) {
  if (!petObj || !petObj.asset) return '';
  const vis = resolveStoryVisual(petObj.asset, failedArt);
  const enterCls = entering ? ' is-entering' : '';
  const img = vis.imgPath
    ? `<img class="story-pet-img" src="${vis.imgPath}" alt="${escapeStoryHtml(vis.alt)}" decoding="async" data-story-asset="${escapeStoryHtml(petObj.asset)}">`
    : storyFallbackSvg(vis.fallbackKind);
  return `<div class="story-pet-slot is-${side}${enterCls}">${img}${petObj.label ? `<span class="story-pet-chip">${escapeStoryHtml(petObj.label)}</span>` : ''}</div>`;
}

function renderVisualProp(propAsset, failedArt, entering = false) {
  if (!propAsset) return '';
  const vis = resolveStoryVisual(propAsset, failedArt);
  const enterCls = entering ? ' is-entering' : '';
  const inner = vis.imgPath
    ? `<img class="story-prop-img" src="${vis.imgPath}" alt="${escapeStoryHtml(vis.alt)}" decoding="async" data-story-asset="${escapeStoryHtml(propAsset)}">`
    : storyFallbackSvg(vis.fallbackKind);
  return `<div class="story-prop-card${enterCls}">${inner}</div>`;
}

function renderMemoryMontage(montage, failedArt) {
  if (!montage?.cards?.length) return '';
  const lang = getLang();
  const P = (ja, en, es, pt, zh, ko) => pick(ja, en, es, pt, zh, ko, lang);
  const cardsHtml = montage.cards.map(c => {
    const bgVis = resolveStoryVisual(c.bgAsset, failedArt);
    const petVis = resolveStoryVisual(c.petAsset, failedArt);
    const pet2Vis = c.secondPetAsset ? resolveStoryVisual(c.secondPetAsset, failedArt) : null;
    return `<article class="story-montage-card">
      <div class="story-montage-thumb">
        ${bgVis.imgPath ? `<img class="story-montage-bg" src="${bgVis.imgPath}" alt="" decoding="async">` : ''}
        <div class="story-montage-pets">
          ${petVis.imgPath ? `<img class="story-montage-pet" src="${petVis.imgPath}" alt="${escapeStoryHtml(petVis.alt)}" decoding="async">` : ''}
          ${pet2Vis?.imgPath ? `<img class="story-montage-pet is-second" src="${pet2Vis.imgPath}" alt="${escapeStoryHtml(pet2Vis.alt)}" decoding="async">` : ''}
        </div>
      </div>
      <div class="story-montage-copy">
        <h4>${escapeStoryHtml(c.title)}</h4>
        <p>${escapeStoryHtml(c.caption)}</p>
      </div>
    </article>`;
  }).join('');

  return `<section class="story-montage-panel ornate-panel" aria-label="${P('旅の思い出の記録', 'Journey Memories', 'Recuerdos del viaje', 'Memórias da jornada', '旅程回憶紀錄', '여정의 추억 기록')}">
    ${filigreeCorners()}
    <header class="story-montage-head">
      <span class="ritual-kicker">${P('Memories of Yumelia', 'Memories of Yumelia', 'Recuerdos de Yumelia', 'Memórias de Yumelia', '夢莉亞的回憶', '유메리아의 추억')}</span>
      <h3>${P(
        `これまでの旅と仲間たちの記録（${montage.builtAtDay}日目 ／ 仲間 ${montage.petCount}体 ／ 図鑑 ${montage.speciesCount}/32）`,
        `Memories of Your Journey & Companions (Day ${montage.builtAtDay} · ${montage.petCount} Companions · Grimoire ${montage.speciesCount}/32)`,
        `Recuerdos de tu viaje y compañeros (Día ${montage.builtAtDay} · ${montage.petCount} compañeros · Grimorio ${montage.speciesCount}/32)`,
        `Memórias da sua jornada e companheiros (Dia ${montage.builtAtDay} · ${montage.petCount} companheiros · Grimório ${montage.speciesCount}/32)`,
        `這段旅程與夥伴們的紀錄（第${montage.builtAtDay}天 ／ 夥伴 ${montage.petCount}隻 ／ 圖鑑 ${montage.speciesCount}/32）`,
        `지금까지의 여정과 동료들의 기록 (${montage.builtAtDay}일차 · 동료 ${montage.petCount}마리 · 도감 ${montage.speciesCount}/32)`
      )}</h3>
    </header>
    <div class="story-montage-grid">${cardsHtml}</div>
    <div class="story-montage-foot">
      <button type="button" class="btn jewel-cta jewel-gold story-next-btn" data-story-act="next"><span>${P('次へ進む', 'Continue', 'Continuar', 'Continuar', '繼續前進', '다음으로')}</span></button>
    </div>
  </section>`;
}

export function renderStoryOverlay(viewState, {failedArt = null, showBacklog = false, displayedText = null, anim = null} = {}) {
  if (!viewState || !viewState.active) return '';

  const lang = getLang();
  const P = (ja, en, es, pt, zh, ko) => pick(ja, en, es, pt, zh, ko, lang);
  const {visual, stepType, speaker, title, text, options, pageNumber, totalPages, mode, chapterCode, chapterTitle, eventTitle, fastForward, autoMode, montage, backlog} = viewState;
  const shownText = displayedText !== null ? displayedText : text;
  const formattedText = escapeStoryHtml(shownText).replace(/\n/g, '<br>');

  const fxClass = visual.fx ? ` story-fx-${visual.fx}` : '';
  const isReplay = mode === 'replay';
  const isChoice = stepType === 'choice';
  const isMontage = stepType === 'memoryMontage';

  const hasLeft = Boolean(visual.portraitLeft?.asset);
  const hasRight = Boolean(visual.portraitRight?.asset);
  const hasPetLeft = Boolean(visual.petLeft?.asset);
  const hasPetRight = Boolean(visual.petRight?.asset);
  const hasProp = Boolean(visual.prop);
  const stageLayoutClasses = [
    hasLeft ? 'has-left' : '',
    hasRight ? 'has-right' : '',
    hasLeft && hasRight ? 'has-both-actors' : '',
    hasPetLeft ? 'has-pet-left' : '',
    hasPetRight ? 'has-pet-right' : '',
    hasProp ? 'has-prop' : ''
  ].filter(Boolean).join(' ');

  const overlayEnterCls = anim?.overlayEnter ? ' is-entering' : '';

  const boxKindClass = `is-${stepType}`;
  const kickerLabel = stepType === 'letter'
    ? P('祖母からの手紙', 'Grandmother’s Letter', 'Carta de la abuela', 'Carta da avó', '祖母的信件', '할머니의 편지')
    : stepType === 'journal'
      ? P('研究記録', 'Research Note', 'Nota de estudio', 'Nota de pesquisa', '研究紀錄', '연구 기록')
      : stepType === 'observe'
        ? P('観察メモ', 'Field Note', 'Nota de campo', 'Nota de campo', '觀察筆記', '관찰 메모')
        : '';

  const dialogueBoxHtml = isMontage
    ? renderMemoryMontage(montage, failedArt)
    : `<section class="story-dialogue-box ornate-panel ${boxKindClass}" role="dialog" aria-label="${escapeStoryHtml(eventTitle)}">
        ${filigreeCorners()}
        <div class="story-box-header">
          ${speaker ? `<div class="story-speaker-ribbon">${escapeStoryHtml(speaker)}</div>` : ''}
          ${title ? `<div class="story-doc-title">${escapeStoryHtml(title)}</div>` : ''}
          ${kickerLabel ? `<span class="story-kind-tag">${kickerLabel}</span>` : ''}
          <span class="story-page-counter">${pageNumber} / ${totalPages}</span>
        </div>
        <div class="story-box-body" ${!isChoice ? 'data-story-act="advance"' : ''}>
          <p class="story-text">${formattedText}</p>
        </div>
        ${isChoice
          ? `<div class="story-choices" role="group" aria-label="${P('選択肢', 'Choices', 'Opciones', 'Escolhas', '選項', '선택지')}">
              ${options.map(o => `<button type="button" class="btn story-choice-btn" data-story-act="choose" data-story-arg="${escapeStoryHtml(o.id)}"><span class="story-choice-gem" aria-hidden="true">✦</span><span>${escapeStoryHtml(o.label)}</span></button>`).join('')}
            </div>`
          : `<div class="story-box-footer">
              <div class="story-hint-text">${isReplay
                ? P('回想再生中（ゲーム進行には影響しません）', 'Replay Mode (does not affect current progress)', 'Modo recuerdo (no afecta el progreso actual)', 'Modo lembrança (não afeta o progresso atual)', '回想播放中（不會影響遊戲進度）', '회상 재생 중 (게임 진행에는 영향을 주지 않습니다)')
                : P('クリックまたは Enter / Space で次へ', 'Click or press Enter / Space to continue', 'Haz clic o pulsa Enter / Espacio para seguir', 'Clique ou pressione Enter / Espaço para avançar', '點擊或按 Enter / 空白鍵繼續', '클릭하거나 Enter / Space 키로 다음으로')}</div>
              <button type="button" class="btn jewel-cta jewel-gold story-next-btn" data-story-act="advance"><span>${pageNumber >= totalPages ? P('つづける', 'Continue', 'Continuar', 'Continuar', '繼續', '계속하기') : P('次へ', 'Next', 'Siguiente', 'Avançar', '下一頁', '다음')}</span></button>
            </div>`
        }
      </section>`;

  const backlogModal = showBacklog
    ? `<div class="story-backlog-backdrop" role="dialog" aria-label="${P('会話バックログ', 'Dialogue Log', 'Registro de diálogo', 'Registro de diálogos', '對話紀錄', '대화 로그')}">
        <div class="story-backlog-panel ornate-panel">
          ${filigreeCorners()}
          <header class="story-backlog-head">
            <h3>${P('会話の記録（バックログ）', 'Dialogue Log', 'Registro de diálogo', 'Registro de diálogos', '對話紀錄', '대화 기록 (로그)')}</h3>
            <button type="button" class="btn brass-btn" data-story-act="backlogClose">${P('閉じる', 'Close', 'Cerrar', 'Fechar', '關閉', '닫기')}</button>
          </header>
          <div class="story-backlog-list">
            ${backlog.length
              ? backlog.map(b => `<div class="story-backlog-item is-${b.type}">
                  ${b.speaker || b.title ? `<div class="story-backlog-speaker">${escapeStoryHtml(b.speaker || b.title)}</div>` : ''}
                  <p>${escapeStoryHtml(b.text).replace(/\n/g, '<br>')}</p>
                </div>`).join('')
              : `<p class="muted">${P('まだ記録された会話がありません。', 'No dialogue recorded yet.', 'Aún no hay diálogos registrados.', 'Ainda não há diálogos registrados.', '尚未有對話紀錄。', '아직 기록된 대화가 없습니다.')}</p>`
            }
          </div>
        </div>
      </div>`
    : '';

  return `<div class="story-overlay stage-root${fxClass}${isReplay ? ' is-replay-mode' : ''}${overlayEnterCls}" data-story-event="${escapeStoryHtml(viewState.eventId)}" data-story-step="${escapeStoryHtml(viewState.stepId)}">
    <div class="stage-layer layer-bg story-bg-layer">
      ${renderVisualBg(visual.bg, failedArt, Boolean(anim?.bgChanged))}
      <div class="story-bg-vignette" aria-hidden="true"></div>
    </div>
    <div class="stage-layer layer-env story-env-layer" aria-hidden="true">
      <span class="sparkle s1"></span><span class="sparkle s2"></span><span class="sparkle s3"></span><span class="sparkle s4"></span>
    </div>
    <div class="stage-layer layer-actor story-actor-layer${stageLayoutClasses ? ' ' + stageLayoutClasses : ''}">
      ${renderVisualActor(visual.portraitLeft, 'left', failedArt, Boolean(anim?.leftChanged))}
      ${renderVisualActor(visual.portraitRight, 'right', failedArt, Boolean(anim?.rightChanged))}
      ${renderVisualPet(visual.petLeft, 'left', failedArt, Boolean(anim?.petLeftChanged))}
      ${renderVisualPet(visual.petRight, 'right', failedArt, Boolean(anim?.petRightChanged))}
      ${renderVisualProp(visual.prop, failedArt, Boolean(anim?.propChanged))}
    </div>
    <div class="stage-layer layer-hud story-hud-layer">
      <header class="story-topbar">
        <div class="story-chapter-badge">
          <span class="story-chapter-code">${escapeStoryHtml(chapterCode)}</span>
          <div class="story-chapter-titles">
            <strong>${escapeStoryHtml(chapterTitle)}</strong>
            <small>${escapeStoryHtml(visual.bgLabel || eventTitle)}</small>
          </div>
          ${isReplay ? `<span class="story-replay-pill">${P('回想', 'Replay', 'Recuerdo', 'Lembrança', '回想', '회상')}</span>` : ''}
        </div>
        <div class="story-toolbar" role="toolbar" aria-label="${P('会話操作', 'Story Controls', 'Controles de historia', 'Controles da história', '對話操作', '대화 조작')}">
          <button type="button" class="btn story-tool-btn${autoMode ? ' is-on' : ''}" data-story-act="auto" ${isChoice ? 'disabled' : ''}>${P('オート', 'Auto', 'Auto', 'Auto', '自動', '자동')}</button>
          <button type="button" class="btn story-tool-btn${fastForward ? ' is-on' : ''}" data-story-act="ff" ${isChoice ? 'disabled' : ''}>${P('早送り', 'Fast', 'Rápido', 'Rápido', '快轉', '빠르게')}</button>
          <button type="button" class="btn story-tool-btn" data-story-act="backlog">${P('ログ', 'Log', 'Registro', 'Log', '紀錄', '로그')}</button>
          <button type="button" class="btn story-tool-btn" data-story-act="skip">${P('スキップ', 'Skip', 'Saltar', 'Pular', '略過', '건너뛰기')}</button>
          ${isReplay ? `<button type="button" class="btn brass-btn story-exit-btn" data-story-act="exitReplay">${P('回想を終了', 'Exit Replay', 'Salir', 'Sair', '結束回想', '회상 종료')}</button>` : ''}
          ${getFullscreenButtonMarkup('story')}
        </div>
      </header>
      <div class="story-stage-bottom">
        ${dialogueBoxHtml}
      </div>
    </div>
    ${backlogModal}
  </div>`;
}

/* ==========================================================================
   STORY JOURNAL, LIFE STORIES & MEMORY ALBUM SCREEN (Ver.3.1 + Ver.3.2)
   ========================================================================== */

function renderAlbumTab(g, storyEngine, {albumCategory = 'all', albumPetUid = null, failedArt = null} = {}) {
  const lang = getLang();
  const isJa = lang === 'ja';
  const isCjk = isJa || lang === 'zh-TW';
  const P = (ja, en, es, pt, zh, ko) => pick(ja, en, es, pt, zh, ko, lang);
  const view = buildMemoryAlbumView(g, {
    engine: storyEngine,
    simStory: storyEngine?.simStory ?? null,
    simEnabled: Boolean(storyEngine?.simEnabled),
    category: albumCategory,
    petUid: Number.isInteger(albumPetUid) ? albumPetUid : null
  });

  const catChips = ALBUM_CATEGORIES.map(cat => {
    const cnt = view.categoryCounts[cat.id] ?? 0;
    const isSel = albumCategory === cat.id;
    return `<button type="button" class="sj-album-chip${isSel ? ' is-selected' : ''}" data-act="storyAlbumCat" data-arg="${cat.id}">${escapeStoryHtml(getAlbumCategoryLabel(cat.id))}<span>${cnt}</span></button>`;
  }).join('');

  const petChips = [
    `<button type="button" class="sj-album-chip${!Number.isInteger(albumPetUid) ? ' is-selected' : ''}" data-act="storyAlbumPet" data-arg="">${P('すべての仲間', 'All Companions', 'Todos', 'Todos', '所有夥伴', '모든 동료')}</button>`,
    ...view.pets.map(p => {
      const isSel = albumPetUid === p.uid;
      return `<button type="button" class="sj-album-chip is-pet${isSel ? ' is-selected' : ''}" data-act="storyAlbumPet" data-arg="${p.uid}">${escapeStoryHtml(p.name)}<span>${p.entryCount}</span></button>`;
    })
  ].join('');

  const albumCoverVis = resolveStoryVisual('item-memory-album', failedArt);
  const albumCoverThumb = albumCoverVis.mode === 'image'
    ? `<img class="sj-album-cover-thumb" src="${albumCoverVis.imgPath}" alt="" decoding="async">`
    : '';
  const albumEmptyArt = albumCoverVis.mode === 'image'
    ? `<img class="sj-album-empty-art" src="${albumCoverVis.imgPath}" alt="${escapeStoryHtml(albumCoverVis.alt)}" decoding="async">`
    : '';

  const selectedPet = Number.isInteger(albumPetUid) ? view.pets.find(p => p.uid === albumPetUid) : null;
  const timelineNote = selectedPet
    ? `<div class="sj-album-timeline-note">${albumCoverThumb}<span>${P(
        `${escapeStoryHtml(selectedPet.name)}（${escapeStoryHtml(selectedPet.speciesName)}）の個別年表を古い順で表示しています。${selectedPet.isFused ? '夢融合で誕生した新しい命として、この子自身の歩みだけが記録されます。' : ''}`,
        `Showing ${escapeStoryHtml(selectedPet.name)}’s (${escapeStoryHtml(selectedPet.speciesName)}) personal timeline from earliest to latest.${selectedPet.isFused ? ' Born as a new life through Dream Fusion, only this companion’s own story is recorded here.' : ''}`,
        `Mostrando la cronología personal de ${escapeStoryHtml(selectedPet.name)} (${escapeStoryHtml(selectedPet.speciesName)}) de más antigua a más reciente.${selectedPet.isFused ? ' Al nacer como nueva vida por Fusión Onírica, aquí solo se registra su propia historia.' : ''}`,
        `Exibindo a linha do tempo pessoal de ${escapeStoryHtml(selectedPet.name)} (${escapeStoryHtml(selectedPet.speciesName)}) da mais antiga para a mais recente.${selectedPet.isFused ? ' Por ter nascido como nova vida pela Fusão Onírica, apenas a história própria deste companheiro aparece aqui.' : ''}`,
        `正依時間順序顯示 ${escapeStoryHtml(selectedPet.name)}（${escapeStoryHtml(selectedPet.speciesName)}）的專屬年表。${selectedPet.isFused ? '作為透過夢融合誕生的新生命，這裡只會記錄屬於牠自己的成長軌跡。' : ''}`,
        `${escapeStoryHtml(selectedPet.name)}(${escapeStoryHtml(selectedPet.speciesName)})의 개별 연표를 오래된 순으로 보고 있습니다.${selectedPet.isFused ? ' 꿈 융합으로 태어난 새 생명으로서, 이 아이만의 발자취가 기록됩니다.' : ''}`
      )}</span></div>`
    : `<div class="sj-album-timeline-note">${albumCoverThumb}<span>${P(
        '出会った仲間や星屑工房での出来事が、思い出のページとして残っていきます。',
        'Every companion you meet and every quiet moment in Stardust Workshop gathers here as pages of your Memory Album.',
        'Cada compañero que conoces y cada instante sereno en el Taller Estelar se reúne aquí como páginas de tu Álbum de Recuerdos.',
        'Cada companheiro que você conhece e cada momento sereno na Oficina Estelar fica guardado aqui como páginas do seu Álbum de Memórias.',
        '邂逅的夥伴與星屑工房裡的點滴時光，都會化作回憶相簿的每一頁珍藏於此。',
        '만난 동료들과 별가루 공방의 소소한 순간들이 추억 앨범의 페이지로 차곡차곡 쌓여 갑니다.'
      )}</span></div>`;

  const cardsHtml = view.entries.length
    ? view.entries.map(entry => {
        const bgVis = resolveStoryVisual(entry.bgAsset || 'scene-lab', failedArt);
        const placeName = Number.isInteger(entry.areaId) && areas[entry.areaId]
          ? locAreaName(entry.areaId)
          : P('星屑工房', 'Stardust Workshop', 'Taller Estelar', 'Oficina Estelar', '星屑工房', '별가루 공방');
        const dayText = Number.isInteger(entry.day)
          ? P(`${entry.day}日目`, `Day ${entry.day}`, `Día ${entry.day}`, `Dia ${entry.day}`, `第${entry.day}天`, `${entry.day}일차`)
          : P('記録', 'Record', 'Registro', 'Registro', '紀錄', '기록');
        const catLabel = getAlbumCategoryLabel(entry.category);
        const partsHtml = (entry.participants || []).slice(0, 3).map(pt => {
          const pVis = pt.assetId ? resolveStoryVisual(pt.assetId, failedArt) : null;
          return `<span class="sj-album-part">${pVis?.imgPath ? `<img src="${pVis.imgPath}" alt="" decoding="async">` : ''}${escapeStoryHtml(pt.name)}</span>`;
        }).join('');
        return `<article class="sj-album-card ornate-panel">
          <div class="sj-album-thumb">
            ${bgVis?.imgPath ? `<img class="sj-album-bg" src="${bgVis.imgPath}" alt="" decoding="async">` : ''}
            <span class="sj-album-cat-tag">${escapeStoryHtml(catLabel)}</span>
            <span class="sj-album-day-tag">${escapeStoryHtml(dayText)}${isCjk ? ' ・ ' : ' · '}${escapeStoryHtml(placeName)}</span>
          </div>
          <div class="sj-album-body">
            <h4>${escapeStoryHtml(entry.title)}</h4>
            <p>${escapeStoryHtml(entry.summary || '')}</p>
            ${partsHtml ? `<div class="sj-album-parts">${partsHtml}</div>` : ''}
            <div class="sj-album-foot">
              ${entry.canReplay
                ? `<button type="button" class="btn brass-btn sj-replay-btn" data-act="storyAlbumReplay" data-arg="${escapeStoryHtml(entry.id)}">${P('当時の姿で回想する', 'Replay Memory', 'Revivir recuerdo', 'Rever lembrança', '重溫當時的模樣', '그때 모습으로 회상')}</button>`
                : `<span class="sj-album-readonly">${P('記憶の記録', 'Saved Memory', 'Recuerdo guardado', 'Memória salva', '珍藏回憶', '추억 기록')}</span>`}
            </div>
          </div>
        </article>`;
      }).join('')
    : `<div class="sj-album-empty ornate-panel">
        ${albumEmptyArt}
        <p>${P('この条件に合う思い出のページはまだ開かれていません。', 'No memory pages match this filter yet.', 'Aún no hay páginas de recuerdos con este filtro.', 'Ainda não há páginas de memórias com este filtro.', '目前還沒有符合條件的回憶頁。', '이 조건에 맞는 추억 페이지가 아직 열리지 않았습니다.')}</p>
        <small class="muted">${P(
          '星屑工房で仲間と過ごしたり、探索先での出来事を味わったりすると、自然なペースでページが増えていきます。',
          'Spend time with your companions in Stardust Workshop or explore Yumelia, and new pages will fill in naturally.',
          'Pasa tiempo con tus compañeros en el Taller Estelar o explora Yumelia y las páginas se irán llenando con naturalidad.',
          'Passe tempo com seus companheiros na Oficina Estelar ou explore Yumelia, e novas páginas se preencherão naturalmente.',
          '在星屑工房與夥伴共度時光，或細細體會探索途中的點滴，相簿就會自然增添新的篇章。',
          '별가루 공방에서 동료들과 어울리거나 탐험지의 순간들을 함께하다 보면 자연스럽게 페이지가 채워집니다.'
        )}</small>
      </div>`;

  return `<section class="sj-album-wrap" aria-label="${P('思い出アルバム', 'Memory Album', 'Álbum de Recuerdos', 'Álbum de Memórias', '回憶相簿', '추억 앨범')}">
    <div class="sj-album-filters ornate-panel">
      <div class="sj-album-cat-row" role="group" aria-label="${P('カテゴリ絞り込み', 'Filter by Category', 'Filtrar por categoría', 'Filtrar por categoria', '依分類篩選', '카테고리 필터')}">${catChips}</div>
      <div class="sj-album-pet-row" role="group" aria-label="${P('仲間別年表', 'Companion Timelines', 'Cronologías por compañero', 'Linhas do tempo por companheiro', '依夥伴檢視年表', '동료별 연표')}">${petChips}</div>
    </div>
    ${timelineNote}
    <div class="sj-album-grid">${cardsHtml}</div>
  </section>`;
}

const LIFE_PAGE_SIZE = 8;

function renderLifeStoriesTab(g, storyEngine, {
  lifeCandidates = null,
  lifeCategory = 'all',
  lifePage = 1,
  failedArt = null
} = {}) {
  const lang = getLang();
  const isJa = lang === 'ja';
  const isCjk = isJa || lang === 'zh-TW';
  const P = (ja, en, es, pt, zh, ko) => pick(ja, en, es, pt, zh, ko, lang);
  // Item 71 Fix: Never permanently hide valid ready optional stories behind a 12-item cap!
  const allCandidates = Array.isArray(lifeCandidates)
    ? lifeCandidates
    : getAvailableLifeStories(storyEngine, {screen: 'lab', unbounded: true});

  const countByCat = {all: allCandidates.length};
  for (const c of allCandidates) {
    countByCat[c.category] = (countByCat[c.category] || 0) + 1;
  }

  const catKeys = ['all', 'postgame', 'ecology', 'species', 'individual', 'friendship', 'bond', 'daily', 'emergent'];
  const catChipsHtml = catKeys
    .filter(k => k === 'all' || (countByCat[k] || 0) > 0)
    .map(k => {
      const label = k === 'all' ? P('すべて', 'All', 'Todo', 'Tudo', '全部', '전체') : getCategoryLabel(k);
      const isSel = lifeCategory === k;
      return `<button type="button" class="sj-album-chip${isSel ? ' is-selected' : ''}" data-act="v33LifeCat" data-arg="${k}">${escapeStoryHtml(label)}<span>${countByCat[k] || 0}</span></button>`;
    }).join('');

  const filteredWithIndex = allCandidates
    .map((cand, origIdx) => ({cand, origIdx}))
    .filter(x => lifeCategory === 'all' || x.cand.category === lifeCategory);

  const totalPages = Math.max(1, Math.ceil(filteredWithIndex.length / LIFE_PAGE_SIZE));
  const safePage = Math.min(totalPages, Math.max(1, Number(lifePage) || 1));
  const start = (safePage - 1) * LIFE_PAGE_SIZE;
  const pageItems = filteredWithIndex.slice(start, start + LIFE_PAGE_SIZE);

  const pagerHtml = totalPages > 1
    ? `<div class="v33-pager" aria-label="${P('ページ送り', 'Pagination', 'Paginación', 'Paginação', '分頁切換', '페이지 이동')}">
        <button type="button" class="btn brass-btn" data-act="v33LifePage" data-arg="${safePage - 1}" ${safePage <= 1 ? 'disabled' : ''}>${P('前のページ', 'Previous', 'Anterior', 'Anterior', '上一頁', '이전')}</button>
        <span>${P(
          `${safePage} / ${totalPages} ページ（全 ${filteredWithIndex.length}件）`,
          `Page ${safePage} / ${totalPages} (${filteredWithIndex.length} total)`,
          `Página ${safePage} / ${totalPages} (${filteredWithIndex.length} en total)`,
          `Página ${safePage} / ${totalPages} (${filteredWithIndex.length} no total)`,
          `第 ${safePage} / ${totalPages} 頁（共 ${filteredWithIndex.length} 篇）`,
          `${safePage} / ${totalPages} 페이지 (총 ${filteredWithIndex.length}편)`
        )}</span>
        <button type="button" class="btn brass-btn" data-act="v33LifePage" data-arg="${safePage + 1}" ${safePage >= totalPages ? 'disabled' : ''}>${P('次のページ', 'Next', 'Siguiente', 'Próxima', '下一頁', '다음')}</button>
      </div>`
    : (filteredWithIndex.length > 0 ? `<small class="muted">${P(
        `全 ${filteredWithIndex.length}件を表示中`,
        `Showing ${filteredWithIndex.length} ${filteredWithIndex.length === 1 ? 'story' : 'stories'}`,
        `Mostrando ${filteredWithIndex.length} ${filteredWithIndex.length === 1 ? 'historia' : 'historias'}`,
        `Exibindo ${filteredWithIndex.length} ${filteredWithIndex.length === 1 ? 'história' : 'histórias'}`,
        `正顯示全部 ${filteredWithIndex.length} 篇`,
        `총 ${filteredWithIndex.length}편 표시 중`
      )}</small>` : '');

  const readyHtml = pageItems.length
    ? `<div class="sj-life-list">${pageItems.map(({cand, origIdx}) => {
        const petVis = cand.petAsset ? resolveStoryVisual(cand.petAsset, failedArt) : null;
        return `<article class="sj-life-card ornate-panel">
          <div class="sj-life-left">
            ${petVis?.imgPath ? `<img class="sj-life-thumb" src="${petVis.imgPath}" alt="" decoding="async">` : '<span class="sj-life-gem" aria-hidden="true">✦</span>'}
            <div class="sj-life-meta">
              <span class="sj-life-cat">${escapeStoryHtml(cand.categoryLabel)}</span>
              <h4>${escapeStoryHtml(cand.title)}</h4>
              <small>${escapeStoryHtml(cand.subtitle)}</small>
            </div>
          </div>
          <button type="button" class="btn primary sj-replay-btn" data-act="storyLifeStart" data-arg="${origIdx}">${P('見に行く', 'Watch', 'Ver', 'Ver', '前往觀看', '보러 가기')}</button>
        </article>`;
      }).join('')}</div>${pagerHtml}`
    : `<div class="sj-album-empty ornate-panel">
        <p>${P('いま星屑工房は、穏やかな時間が流れています。', 'Stardust Workshop is resting in a peaceful hush.', 'El Taller Estelar descansa en una calma serena.', 'A Oficina Estelar descansa em uma calma serena.', '此刻的星屑工房，正流淌著寧靜祥和的時光。', '지금 별가루 공방에는 평온한 시간이 흐르고 있습니다.')}</p>
        <small class="muted">${P(
          '仲間と過ごしたり、探索や育成を重ねたりすると、ふとした瞬間に新しい小さな物語が訪れます。',
          'As you care for your companions and explore Yumelia, little everyday stories will blossom here naturally.',
          'Al cuidar de tus compañeros y explorar Yumelia, surgirán aquí pequeñas historias cotidianas con naturalidad.',
          'Conforme você cuida dos companheiros e explora Yumelia, pequenas histórias do dia a dia florescem aqui naturalmente.',
          '隨著與夥伴相處、探索與培育的累積，新的小故事會在不經意的瞬間悄然造訪。',
          '동료들과 어울리며 탐험과 육성을 거듭하면 어느 순간 새로운 작은 이야기들이 찾아옵니다.'
        )}</small>
      </div>`;

  const discoveredIds = Array.isArray(g?.catalog?.species) ? g.catalog.species : [];
  const loreCards = discoveredIds
    .map(id => ({id, sp: species[id], lore: SPECIES_LORE_32[id]}))
    .filter(x => x.sp && x.lore)
    .map(({id, sp, lore: rawLore}) => {
      const lore = locSpeciesLore(id, rawLore);
      const pVis = resolveStoryVisual(sp.assetId, failedArt);
      const originTag = lore.originKind === 'fusion'
        ? P(
            `夢融合の新生命（${lore.originRef}）`,
            `Dream Fusion (${lore.originRef.split('×').map(a => locAttr(a)).join(' × ')})`,
            `Fusión Onírica (${lore.originRef.split('×').map(a => locAttr(a)).join(' × ')})`,
            `Fusão Onírica (${lore.originRef.split('×').map(a => locAttr(a)).join(' × ')})`,
            `夢融合的新生命（${lore.originRef.split('×').map(a => locAttr(a)).join('×')}）`,
            `꿈 융합 새 생명 (${lore.originRef.split('×').map(a => locAttr(a)).join(' × ')})`
          )
        : lore.originKind === 'evolution'
          ? P(
              `進化した姿（元：${species[lore.originRef]?.name ?? lore.originRef}）`,
              `Evolved from ${locSpeciesName(lore.originRef)}`,
              `Evolución de ${locSpeciesName(lore.originRef)}`,
              `Evolução de ${locSpeciesName(lore.originRef)}`,
              `進化後的姿態（進化前：${locSpeciesName(lore.originRef)}）`,
              `진화한 모습 (${locSpeciesName(lore.originRef)}에서 진화)`
            )
          : P(
              `原型：${toys[lore.originRef]?.name ?? lore.originRef}`,
              `Prototype: ${locToyName(lore.originRef)}`,
              `Prototipo: ${locToyName(lore.originRef)}`,
              `Protótipo: ${locToyName(lore.originRef)}`,
              `原型：${locToyName(lore.originRef)}`,
              `원형: ${locToyName(lore.originRef)}`
            );
      return `<article class="sj-lore-card ornate-panel">
        <div class="sj-lore-head">
          ${pVis?.imgPath ? `<img class="sj-lore-thumb" src="${pVis.imgPath}" alt="" decoding="async">` : ''}
          <div>
            <h4>${escapeStoryHtml(locSpeciesName(id))}</h4>
            <small>${escapeStoryHtml(originTag)}${isCjk ? ' ／ ' : ' · '}${escapeStoryHtml(isCjk ? `${locAttr(sp.attr)}屬性` : (lang === 'ko-KR' ? `${locAttr(sp.attr)} 속성` : locAttr(sp.attr)))}${isCjk ? '・' : ' · '}${escapeStoryHtml(locSkill(sp.skill))}</small>
          </div>
        </div>
        <p>${escapeStoryHtml(lore.speciesTrait)}</p>
        <small class="sj-lore-note">${P('セレスティアの記録：', 'Celestia’s Note: ', 'Nota de Celestia: ', 'Nota de Celestia: ', '賽蕾絲緹亞的紀錄：', '셀레스티아의 기록: ')}${escapeStoryHtml(lore.celestiaNote)}</small>
      </article>`;
    }).join('');

  return `<section class="sj-life-wrap" aria-label="${P('仲間と工房の物語', 'Companion & Workshop Stories', 'Historias de compañeros y taller', 'Histórias dos companheiros e da oficina', '夥伴與工房的故事', '동료와 공방의 이야기')}">
    <div class="sj-life-section">
      <div class="sj-life-section-head">
        <h3>${P(
          `いま訪れている小さな物語（全 ${allCandidates.length}件）`,
          `Little Stories Available Now (${allCandidates.length})`,
          `Pequeñas historias disponibles (${allCandidates.length})`,
          `Pequenas histórias disponíveis (${allCandidates.length})`,
          `此刻正在展開的小故事（共 ${allCandidates.length} 篇）`,
          `지금 찾아온 작은 이야기 (총 ${allCandidates.length}편)`
        )}</h3>
        <small class="muted">${P(
          'カテゴリ絞り込みとページ送りで、発生中の任意イベントをすべて閲覧できます。',
          'Filter by category or flip pages to enjoy every optional companion and workshop moment currently ready.',
          'Filtra por categoría o pasa de página para disfrutar de todos los momentos opcionales disponibles.',
          'Filtre por categoria ou mude de página para aproveitar todos os momentos opcionais disponíveis.',
          '透過分類篩選與分頁，可瀏覽所有目前可觸發的支線與日常事件。',
          '카테고리 필터와 페이지 이동으로 지금 볼 수 있는 모든 일상 · 동료 이벤트를 감상할 수 있습니다.'
        )}</small>
      </div>
      ${allCandidates.length > 0 ? `<div class="sj-album-cat-row v33-life-filter-row" role="group" aria-label="${P('カテゴリ絞り込み', 'Filter by Category', 'Filtrar por categoría', 'Filtrar por categoria', '依分類篩選', '카테고리 필터')}">${catChipsHtml}</div>` : ''}
      ${readyHtml}
    </div>
    ${loreCards ? `<div class="sj-life-section">
      <div class="sj-life-section-head">
        <h3>${P('出会ったトイメルの生態と記録', 'Encountered Toymel Ecology & Field Notes', 'Ecología y notas de los Toymel', 'Ecologia e notas dos Toymel', '已邂逅托伊梅爾的生態與紀錄', '만난 토이멜의 생태와 기록')}</h3>
        <small class="muted">${P(
          '同じ種族でも、個性や思い出は一匹ごとに異なります。',
          'Even Toymel of the same species grow their own distinct personalities and memories.',
          'Incluso los Toymel de la misma especie desarrollan personalidades y recuerdos propios.',
          'Mesmo Toymel da mesma espécie desenvolvem personalidades e memórias únicas.',
          '即便是相同種族，每一隻的個性與回憶也都獨一無二。',
          '같은 종족이라도 성격과 추억은 개체마다 모두 다릅니다.'
        )}</small>
      </div>
      <div class="sj-lore-grid">${loreCards}</div>
    </div>` : ''}
  </section>`;
}

export function renderStoryJournalScreen(g, storyEngine, {
  selectedChapterId = null,
  journalTab = 'chapters',
  albumCategory = 'all',
  albumPetUid = null,
  lifeCandidates = null,
  lifeCategory = 'all',
  lifePage = 1,
  v33FieldId = 'L',
  v33TaskId = null,
  v33PhenomId = null,
  v33ArchiveSub = 'records',
  activePhenomena = [],
  failedArt = null
} = {}) {
  const lang = getLang();
  const isJa = lang === 'ja';
  const isCjk = isJa || lang === 'zh-TW';
  const P = (ja, en, es, pt, zh, ko) => pick(ja, en, es, pt, zh, ko, lang);
  const obj = getCurrentStoryObjective(g);
  const postGameOpen = isPostGameUnlocked(g);
  const allChapters = postGameOpen ? [...CHAPTERS, ...POSTGAME_CHAPTERS] : CHAPTERS;
  const activeChId = selectedChapterId || obj.chapter.id;
  const rawActiveCh = allChapters.find(c => c.id === activeChId) ?? CHAPTERS[0];
  const activeCh = locChapter(rawActiveCh);
  const chEvents = storyEngine.getEventsByChapter(activeCh.id).filter(e => !e.developerSampleOnly);
  const allMain = storyEngine.getAllEvents().filter(e => !e.developerSampleOnly && /^ch[0-7]$/.test(e.chapterId || ''));
  const readCount = allMain.filter(e => isStoryCompleted(g, e.id)).length;
  const unlockedCount = allMain.filter(e => isStoryReplayUnlocked(g, e.id)).length;
  const archives = storyEngine.getUnlockedArchives();
  const readyLifeList = Array.isArray(lifeCandidates)
    ? lifeCandidates
    : getAvailableLifeStories(storyEngine, {screen: 'lab', unbounded: true});
  const readyLifeCount = readyLifeList.length;

  const simStory = storyEngine?.simStory ?? null;
  const simEnabled = Boolean(storyEngine?.simEnabled);
  const researchList = postGameOpen ? evaluateAllResearchTasks(g, {simStory, simEnabled}) : [];
  const claimableResearchCount = researchList.filter(t => t.status === 'claimable').length;
  const phenomView = buildPhenomenaEncyclopediaView(g, {simStory, simEnabled, activePhenomena});
  const equippedTitle = getEquippedTitleLabel(g);

  const statusBadge = st => st === 'completed'
    ? `<span class="sj-status is-done">${P('完結', 'Complete', 'Completo', 'Concluído', '完結', '완결')}</span>`
    : st === 'active'
      ? `<span class="sj-status is-active">${P('進行中', 'Active', 'En curso', 'Em curso', '進行中', '진행 중')}</span>`
      : `<span class="sj-status is-locked">${P('未解放', 'Locked', 'Bloq.', 'Bloq.', '未解鎖', '미개방')}</span>`;

  const renderChapterButton = rawCh => {
    const ch = locChapter(rawCh);
    const st = getChapterStatus(g, ch.id);
    const evs = storyEngine.getEventsByChapter(ch.id).filter(e => !e.developerSampleOnly);
    const chUnlocked = evs.filter(e => isStoryReplayUnlocked(g, e.id)).length;
    const chCompleted = evs.filter(e => isStoryCompleted(g, e.id)).length;
    return `<button type="button" class="sj-chapter-btn${ch.id === activeCh.id ? ' is-selected' : ''}${st === 'locked' ? ' is-locked' : ''}" data-act="storyChapter" data-arg="${ch.id}">
      <div class="sj-chapter-btn-top"><span class="sj-chapter-code">${escapeStoryHtml(ch.code)}</span>${statusBadge(st)}</div>
      <strong>${escapeStoryHtml(ch.title)}</strong>
      <small>${escapeStoryHtml(ch.stageName)}${isCjk ? ' ・ ' : ' · '}${ch.id.startsWith('pg_arc')
        ? P(`読了 ${chCompleted}/${evs.length}`, `Read ${chCompleted}/${evs.length}`, `Leídos ${chCompleted}/${evs.length}`, `Lidos ${chCompleted}/${evs.length}`, `已讀 ${chCompleted}/${evs.length}`, `읽음 ${chCompleted}/${evs.length}`)
        : P(`回想 ${chUnlocked}/${evs.length}`, `Replays ${chUnlocked}/${evs.length}`, `Recuerdos ${chUnlocked}/${evs.length}`, `Lembranças ${chUnlocked}/${evs.length}`, `回想 ${chUnlocked}/${evs.length}`, `회상 ${chUnlocked}/${evs.length}`)}</small>
    </button>`;
  };

  const chapterListHtml = [
    `<div class="v33-ch-divider">${P('メインストーリー（全8章）', 'Main Story (8 Chapters)', 'Historia principal (8 cap.)', 'História principal (8 cap.)', '主線故事（全8章）', '메인 스토리 (총 8장)')}</div>`,
    ...CHAPTERS.map(renderChapterButton),
    ...(postGameOpen
      ? [`<div class="v33-ch-divider is-postgame">✦ ${P('クリア後：これから生まれる夢', 'Post-Game: Dreams Yet to Be Born', 'Posthistoria: Sueños por nacer', 'Pós-jogo: Sonhos por nascer', '通關後：即將誕生的夢', '엔딩 후: 앞으로 태어날 꿈')}</div>`, ...POSTGAME_CHAPTERS.map(renderChapterButton)]
      : [])
  ].join('');

  const isPostGameChapter = activeCh.id.startsWith('pg_arc');
  const eventCardsHtml = chEvents.map((ev, idx) => {
    const completed = isStoryCompleted(g, ev.id);
    const unlocked = isStoryReplayUnlocked(g, ev.id);
    const canStartPostGame = isPostGameChapter && !completed && postGameOpen
      && Boolean(storyEngine?.canStartEvent?.(ev.id));
    const evMeta = localizeEventMeta(ev);

    let actHtml = `<span class="sj-lock-label">${P('未解放', 'Locked', 'Bloqueado', 'Bloqueado', '未解鎖', '미개방')}</span>`;
    if (unlocked) {
      actHtml = `<button type="button" class="btn brass-btn sj-replay-btn" data-act="storyReplay" data-arg="${escapeStoryHtml(ev.id)}">${P('回想する', 'Replay', 'Revivir', 'Rever', '回想', '회상하기')}</button>`;
    } else if (canStartPostGame) {
      actHtml = `<button type="button" class="btn primary sj-replay-btn" data-act="v33StartPostGame" data-arg="${escapeStoryHtml(ev.id)}">${P('物語を開く', 'Play Story', 'Ver historia', 'Abrir história', '開啟故事', '이야기 열기')}</button>`;
    }

    const visibleTitle = (unlocked || canStartPostGame || isPostGameChapter)
      ? evMeta.title
      : P('未開放の物語', 'Undiscovered Story', 'Historia por descubrir', 'História ainda fechada', '尚未解鎖的故事', '미개방 이야기');
    const locLabel = evMeta.locationLabel || activeCh.stageName;
    const subText = unlocked
      ? `${locLabel}${isCjk ? ' ・ ' : ' · '}${completed ? P('既読', 'Read', 'Leído', 'Lido', '已讀', '읽음') : P('移行解放（未読）', 'Migrated (Unread)', 'Migrado (sin leer)', 'Migrado (não lido)', '繼承解鎖（未讀）', '이전 개방 (미열람)')}`
      : canStartPostGame
        ? `${locLabel}${P(' ・ いま閲覧可能', ' · Available Now', ' · Disponible ahora', ' · Disponível agora', ' ・ 現在可觀看', ' · 지금 감상 가능')}`
        : (isPostGameChapter
            ? (evMeta.summary || P('研究や地域観察を進めると開かれます', 'Unlocks as you advance your research and regional observations.', 'Se abre al avanzar en tus estudios y observaciones regionales.', 'Desbloqueia conforme você avança nas pesquisas e observações regionais.', '推進研究與區域觀察即可解鎖', '연구와 지역 관찰을 진행하면 열립니다'))
            : P('冒険や研究を進めると解放されます', 'Unlocks as you explore and progress in your research.', 'Se desbloquea al explorar y avanzar en tu investigación.', 'Desbloqueia conforme você explora e avança na pesquisa.', '推進冒險與研究即可解鎖', '모험과 연구를 진행하면 개방됩니다'));

    return `<article class="sj-event-card${unlocked || canStartPostGame ? ' is-unlocked' : ' is-locked'}">
      <div class="sj-event-meta">
        <span class="sj-event-num">${String(idx + 1).padStart(2, '0')}</span>
        <div>
          <h4>${escapeStoryHtml(visibleTitle)}</h4>
          <small>${escapeStoryHtml(subText)}</small>
        </div>
      </div>
      <div class="sj-event-act">${actHtml}</div>
    </article>`;
  }).join('');

  let tabBody = '';
  if (journalTab === 'v33_research') {
    tabBody = renderV33ResearchTab(g, storyEngine, {
      selectedFieldId: v33FieldId,
      selectedTaskId: v33TaskId,
      failedArt
    });
  } else if (journalTab === 'v33_phenomena') {
    tabBody = renderV33PhenomenaTab(g, storyEngine, {
      selectedPhenomId: v33PhenomId,
      activePhenomena,
      failedArt
    });
  } else if (journalTab === 'archives') {
    tabBody = renderV33ArchivesAndMasteryTab(g, storyEngine, {
      archiveSubTab: v33ArchiveSub,
      archives,
      failedArt
    });
  } else if (journalTab === 'life') {
    tabBody = renderLifeStoriesTab(g, storyEngine, {
      lifeCandidates: readyLifeList,
      lifeCategory,
      lifePage,
      failedArt
    });
  } else if (journalTab === 'album') {
    tabBody = renderAlbumTab(g, storyEngine, {albumCategory, albumPetUid, failedArt});
  } else {
    tabBody = `<div class="sj-layout">
      <aside class="sj-chapter-list ornate-panel" aria-label="${P('章の一覧', 'Chapter List', 'Lista de capítulos', 'Lista de capítulos', '章節列表', '장 목록')}">${chapterListHtml}</aside>
      <section class="sj-detail-pane ornate-panel" aria-label="${P('イベント回想一覧', 'Episode Replays', 'Lista de recuerdos', 'Lista de lembranças', '事件回想列表', '이벤트 회상 목록')}">
        ${filigreeCorners()}
        <header class="sj-detail-head">
          <div>
            <small>${escapeStoryHtml(activeCh.actTitle)}${isCjk ? ' ／ ' : ' / '}${escapeStoryHtml(activeCh.theme)}</small>
            <h3>${isCjk ? `${escapeStoryHtml(activeCh.code)}「${escapeStoryHtml(activeCh.title)}」` : `${escapeStoryHtml(activeCh.code)}: ${escapeStoryHtml(activeCh.title)}`}</h3>
            <p class="muted">${escapeStoryHtml(activeCh.summary)}</p>
          </div>
          ${statusBadge(getChapterStatus(g, activeCh.id))}
        </header>
        <div class="sj-event-list">${eventCardsHtml}</div>
      </section>
    </div>`;
  }

  const storyIconVis = resolveStoryVisual('ui-icon-story', failedArt);
  const storyChipIcon = storyIconVis.mode === 'image'
    ? `<img class="sj-story-icon-chip" src="${storyIconVis.imgPath}" alt="" decoding="async">`
    : svgIcon('book', 'ico');

  return `<div class="heading">
      <div>
        <h2>${P('研究日誌・物語の回想', 'Research Journal & Story Replays', 'Diario de estudio y recuerdos', 'Diário de pesquisa e lembranças', '研究日誌・故事回顧', '연구 일지 · 이야기 회상')}${equippedTitle ? `<span class="v33-heading-title">✦ ${escapeStoryHtml(equippedTitle)}</span>` : ''}</h2>
        <p class="muted">${P(
          '全8章のメインストーリー、クリア後の高度研究・魔法現象図鑑、仲間の物語、思い出アルバム、研究功績を一覧できます。',
          'Browse all 8 main chapters, post-game research, magic phenomena, companion stories, your Memory Album, and achievements.',
          'Consulta los 8 capítulos principales, estudios avanzados, fenómenos mágicos, historias de compañeros, el Álbum y logros.',
          'Veja os 8 capítulos principais, pesquisas avançadas, fenômenos mágicos, histórias dos companheiros, o Álbum e conquistas.',
          '可一覽全8章主線故事、通關後的進階研究與魔法現象圖鑑、夥伴故事、回憶相簿與研究功績。',
          '총 8장의 메인 스토리, 엔딩 후 심화 연구와 마법 현상 도감, 동료 이야기, 추억 앨범, 연구 공적을 한눈에 볼 수 있습니다.'
        )}</p>
      </div>
      <span class="hud-chip">${storyChipIcon}${P(
        `本編 <b>${readCount}</b> / ${allMain.length}（回想 ${unlockedCount}）`,
        `Story <b>${readCount}</b>/${allMain.length} (${unlockedCount} replays)`,
        `Historia <b>${readCount}</b>/${allMain.length} (${unlockedCount} rec.)`,
        `História <b>${readCount}</b>/${allMain.length} (${unlockedCount} lemb.)`,
        `主線 <b>${readCount}</b> / ${allMain.length}（回想 ${unlockedCount}）`,
        `본편 <b>${readCount}</b> / ${allMain.length} (회상 ${unlockedCount})`
      )}</span>
    </div>
    <section class="sj-objective-banner ornate-panel">
      ${filigreeCorners()}
      <div class="sj-obj-left">
        <span class="ritual-kicker">${escapeStoryHtml(obj.chapter.code)}${isCjk ? ' ・ ' : ' · '}${escapeStoryHtml(obj.chapter.title)}</span>
        <h3>${P('現在の物語目標：', 'Current Objective: ', 'Objetivo actual: ', 'Objetivo atual: ', '目前的故事目標：', '현재 이야기 목표: ')}${escapeStoryHtml(obj.label)}</h3>
        <p class="muted">${escapeStoryHtml(obj.detail)}</p>
      </div>
      <div class="sj-tab-switch" role="tablist" aria-label="${P('研究日誌の切り替え', 'Journal Sections', 'Secciones del diario', 'Seções do diário', '切換研究日誌分頁', '연구 일지 탭 전환')}">
        <button type="button" class="btn ${journalTab === 'chapters' ? 'primary' : 'brass-btn'}" data-act="storyTab" data-arg="chapters"><span class="sj-tab-label">${P('章・回想', 'Chapters', 'Capítulos', 'Capítulos', '章節回想', '장 · 회상')}</span></button>
        <button type="button" class="btn ${journalTab === 'v33_research' ? 'primary' : 'brass-btn'}${claimableResearchCount > 0 ? ' is-claim-glow' : ''}" data-act="storyTab" data-arg="v33_research"><span class="sj-tab-label">${P('高度研究', 'Research', 'Estudios', 'Pesquisa', '進階研究', '심화 연구')}</span>${claimableResearchCount > 0 ? `<span class="sj-tab-count is-alert">${claimableResearchCount}</span>` : ''}</button>
        <button type="button" class="btn ${journalTab === 'v33_phenomena' ? 'primary' : 'brass-btn'}" data-act="storyTab" data-arg="v33_phenomena"><span class="sj-tab-label">${P('魔法現象', 'Phenomena', 'Fenómenos', 'Fenômenos', '魔法現象', '마법 현상')}</span><span class="sj-tab-count${phenomView.observableCount > 0 ? ' is-alert' : ''}">${phenomView.observableCount > 0 ? `+${phenomView.observableCount}` : `${phenomView.discoveredCount}/12`}</span></button>
        <button type="button" class="btn ${journalTab === 'life' ? 'primary' : 'brass-btn'}" data-act="storyTab" data-arg="life"><span class="sj-tab-label">${P('仲間の物語', 'Life Stories', 'Historias', 'Histórias', '夥伴故事', '동료 이야기')}</span>${readyLifeCount > 0 ? `<span class="sj-tab-count">${readyLifeCount}</span>` : ''}</button>
        <button type="button" class="btn ${journalTab === 'album' ? 'primary' : 'brass-btn'}" data-act="storyTab" data-arg="album"><span class="sj-tab-label">${P('思い出アルバム', 'Album', 'Álbum', 'Álbum', '回憶相簿', '추억 앨범')}</span></button>
        <button type="button" class="btn ${journalTab === 'archives' ? 'primary' : 'brass-btn'}" data-act="storyTab" data-arg="archives"><span class="sj-tab-label">${P('記録・功績', 'Records', 'Registros', 'Registros', '紀錄功績', '기록 · 공적')}</span></button>
      </div>
    </section>
    ${tabBody}`;
}

export function renderLabLifeNotice(candidates = [], ambientNote = null) {
  const lang = getLang();
  const P = (ja, en, es, pt, zh, ko) => pick(ja, en, es, pt, zh, ko, lang);
  const parts = [];
  if (Array.isArray(candidates) && candidates.length > 0) {
    const top = candidates[0];
    const more = candidates.length > 1 ? `<span class="ws-life-more">+${candidates.length - 1}</span>` : '';
    parts.push(
      `<div class="ws-life-notice">` +
        `<button type="button" class="ws-life-btn" data-act="storyLifeStart" data-arg="0" title="${P('任意の小さな物語を見る', 'Watch an optional little story', 'Ver una pequeña historia opcional', 'Ver uma pequena história opcional', '觀看支線小故事', '작은 일상 이야기 보기')}">` +
          `<span class="ws-life-tag">✦ ${escapeStoryHtml(top.categoryLabel)}</span>` +
          `<span class="ws-life-title">${escapeStoryHtml(top.title)}</span>` +
          more +
        `</button>` +
      `</div>`
    );
  }
  if (ambientNote?.text) {
    parts.push(`<p class="ws-ambient-note" title="${P('星屑工房のひとこま', 'Stardust Workshop Moment', 'Instante en el Taller Estelar', 'Momento na Oficina Estelar', '星屑工房的片刻', '별가루 공방의 한 장면')}">${escapeStoryHtml(ambientNote.text)}</p>`);
  }
  return parts.join('');
}

export function renderMapEcologyNotice(candidates = []) {
  if (!Array.isArray(candidates) || candidates.length === 0) return '';
  const lang = getLang();
  const P = (ja, en, es, pt, zh, ko) => pick(ja, en, es, pt, zh, ko, lang);
  const items = candidates.slice(0, 2).map((cand, idx) =>
    `<button type="button" class="atlas-eco-btn" data-act="mapEcoStart" data-arg="${idx}">` +
      `<span class="atlas-eco-tag">✦ ${P('地域観察', 'Field Note', 'Nota de campo', 'Nota de campo', '區域觀察', '지역 관찰')}</span>` +
      `<span class="atlas-eco-title">${escapeStoryHtml(cand.title)}</span>` +
      `<small>${escapeStoryHtml(cand.subtitle)}</small>` +
    `</button>`
  ).join('');
  return `<div class="atlas-eco-strip" aria-label="${P('地域の小さな観察記録', 'Regional Field Observations', 'Observaciones de campo', 'Observações de campo', '區域小觀察紀錄', '지역의 작은 관찰 기록')}">${items}</div>`;
}

// Item 70 Fix: Safe contextual ecology & observation bar during active expedition
// (zero AP/movement/fatigue/obstacle alteration; optional player-initiated trigger)
export function renderExpeditionEcologyBar(ecoCandidates = [], {
  areaId = null,
  postGameUnlocked = false,
  activeRegPhen = null,
  phenAlreadyObserved = false
} = {}) {
  const lang = getLang();
  const P = (ja, en, es, pt, zh, ko) => pick(ja, en, es, pt, zh, ko, lang);
  const buttons = [];
  if (Array.isArray(ecoCandidates) && ecoCandidates.length > 0) {
    const top = ecoCandidates[0];
    const more = ecoCandidates.length > 1 ? ` (+${ecoCandidates.length - 1})` : '';
    buttons.push(
      `<button type="button" class="exp-eco-pill" data-act="expEcoStart" data-arg="0" title="${P('行動力を使わずに地域の観察物語を開きます', 'Open a regional observation story without spending AP', 'Abre una observación regional sin gastar PA', 'Abre uma história de observação regional sem gastar PA', '不消耗行動力即可開啟區域觀察故事', '행동력을 쓰지 않고 지역 관찰 이야기를 엽니다')}">` +
        `<span>✦ ${escapeStoryHtml(top.title)}${more}</span>` +
      `</button>`
    );
  }
  if (postGameUnlocked && Number.isInteger(areaId)) {
    buttons.push(
      `<button type="button" class="exp-eco-pill is-research" data-act="v33MapObserve" data-arg="${areaId}" title="${P('再生後のこの地域を研究日誌へ記録します', 'Record this restored region in your Research Journal', 'Registra esta región restaurada en tu diario de estudio', 'Registra esta região restaurada no seu diário de pesquisa', '將修復後的此區域記錄至研究日誌', '복원된 이 지역을 연구 일지에 기록합니다')}">` +
        `<span>✎ ${P('地域を観察・記録', 'Observe Region', 'Observar región', 'Observar região', '觀察並記錄區域', '지역 관찰 · 기록')}</span>` +
      `</button>`
    );
  }
  if (activeRegPhen && !phenAlreadyObserved) {
    const phenMeta = PHENOMENA_ENCYCLOPEDIA_MAP[activeRegPhen.id]
      ? locPhenomenon(PHENOMENA_ENCYCLOPEDIA_MAP[activeRegPhen.id])
      : activeRegPhen;
    buttons.push(
      `<button type="button" class="exp-eco-pill is-phenom" data-act="v33ObserveActivePhenom" data-arg="${escapeStoryHtml(activeRegPhen.id)}" title="${P('発生中の魔法現象を図鑑へ記録します', 'Record this active magic phenomenon in the encyclopedia', 'Registra este fenómeno mágico activo en la guía', 'Registra este fenômeno mágico ativo no guia', '將發生中的魔法現象收錄至圖鑑', '발생 중인 마법 현상을 도감에 기록합니다')}">` +
        `<span>✧ ${P(
          `「${escapeStoryHtml(phenMeta.name)}」を記録`,
          `Record "${escapeStoryHtml(phenMeta.name)}"`,
          `Registrar «${escapeStoryHtml(phenMeta.name)}»`,
          `Registrar “${escapeStoryHtml(phenMeta.name)}”`,
          `記錄「${escapeStoryHtml(phenMeta.name)}」`,
          `'${escapeStoryHtml(phenMeta.name)}' 기록`
        )}</span>` +
      `</button>`
    );
  }
  if (!buttons.length) return '';
  return `<div class="exp-eco-bar" aria-label="${P('探索中の観察メモ', 'Expedition Observation Notes', 'Notas de exploración', 'Notas de expedição', '探索觀察筆記', '탐험 중 관찰 메모')}">${buttons.join('')}</div>`;
}
