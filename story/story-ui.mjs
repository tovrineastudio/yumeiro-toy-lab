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
  isEn,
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
  const en = isEn();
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

  return `<section class="story-montage-panel ornate-panel" aria-label="${en ? 'Journey Memories' : '旅の思い出の記録'}">
    ${filigreeCorners()}
    <header class="story-montage-head">
      <span class="ritual-kicker">Memories of Yumelia</span>
      <h3>${en
        ? `Memories of Your Journey & Companions (Day ${montage.builtAtDay} · ${montage.petCount} Companions · Grimoire ${montage.speciesCount}/32)`
        : `これまでの旅と仲間たちの記録（${montage.builtAtDay}日目 ／ 仲間 ${montage.petCount}体 ／ 図鑑 ${montage.speciesCount}/32）`}</h3>
    </header>
    <div class="story-montage-grid">${cardsHtml}</div>
    <div class="story-montage-foot">
      <button type="button" class="btn jewel-cta jewel-gold story-next-btn" data-story-act="next"><span>${en ? 'Continue' : '次へ進む'}</span></button>
    </div>
  </section>`;
}

export function renderStoryOverlay(viewState, {failedArt = null, showBacklog = false, displayedText = null, anim = null} = {}) {
  if (!viewState || !viewState.active) return '';

  const en = isEn();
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
    ? (en ? 'Grandmother’s Letter' : '祖母からの手紙')
    : stepType === 'journal'
      ? (en ? 'Research Note' : '研究記録')
      : stepType === 'observe'
        ? (en ? 'Field Note' : '観察メモ')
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
          ? `<div class="story-choices" role="group" aria-label="${en ? 'Choices' : '選択肢'}">
              ${options.map(o => `<button type="button" class="btn story-choice-btn" data-story-act="choose" data-story-arg="${escapeStoryHtml(o.id)}"><span class="story-choice-gem" aria-hidden="true">✦</span><span>${escapeStoryHtml(o.label)}</span></button>`).join('')}
            </div>`
          : `<div class="story-box-footer">
              <div class="story-hint-text">${isReplay
                ? (en ? 'Replay Mode (does not affect current progress)' : '回想再生中（ゲーム進行には影響しません）')
                : (en ? 'Click or press Enter / Space to continue' : 'クリックまたは Enter / Space で次へ')}</div>
              <button type="button" class="btn jewel-cta jewel-gold story-next-btn" data-story-act="advance"><span>${pageNumber >= totalPages ? (en ? 'Continue' : 'つづける') : (en ? 'Next' : '次へ')}</span></button>
            </div>`
        }
      </section>`;

  const backlogModal = showBacklog
    ? `<div class="story-backlog-backdrop" role="dialog" aria-label="${en ? 'Dialogue Log' : '会話バックログ'}">
        <div class="story-backlog-panel ornate-panel">
          ${filigreeCorners()}
          <header class="story-backlog-head">
            <h3>${en ? 'Dialogue Log' : '会話の記録（バックログ）'}</h3>
            <button type="button" class="btn brass-btn" data-story-act="backlogClose">${en ? 'Close' : '閉じる'}</button>
          </header>
          <div class="story-backlog-list">
            ${backlog.length
              ? backlog.map(b => `<div class="story-backlog-item is-${b.type}">
                  ${b.speaker || b.title ? `<div class="story-backlog-speaker">${escapeStoryHtml(b.speaker || b.title)}</div>` : ''}
                  <p>${escapeStoryHtml(b.text).replace(/\n/g, '<br>')}</p>
                </div>`).join('')
              : `<p class="muted">${en ? 'No dialogue recorded yet.' : 'まだ記録された会話がありません。'}</p>`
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
          ${isReplay ? `<span class="story-replay-pill">${en ? 'Replay' : '回想'}</span>` : ''}
        </div>
        <div class="story-toolbar" role="toolbar" aria-label="${en ? 'Story Controls' : '会話操作'}">
          <button type="button" class="btn story-tool-btn${autoMode ? ' is-on' : ''}" data-story-act="auto" ${isChoice ? 'disabled' : ''}>${en ? 'Auto' : 'オート'}</button>
          <button type="button" class="btn story-tool-btn${fastForward ? ' is-on' : ''}" data-story-act="ff" ${isChoice ? 'disabled' : ''}>${en ? 'Fast' : '早送り'}</button>
          <button type="button" class="btn story-tool-btn" data-story-act="backlog">${en ? 'Log' : 'ログ'}</button>
          <button type="button" class="btn story-tool-btn" data-story-act="skip">${en ? 'Skip' : 'スキップ'}</button>
          ${isReplay ? `<button type="button" class="btn brass-btn story-exit-btn" data-story-act="exitReplay">${en ? 'Exit Replay' : '回想を終了'}</button>` : ''}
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
  const en = isEn();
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
    `<button type="button" class="sj-album-chip${!Number.isInteger(albumPetUid) ? ' is-selected' : ''}" data-act="storyAlbumPet" data-arg="">${en ? 'All Companions' : 'すべての仲間'}</button>`,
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
    ? `<div class="sj-album-timeline-note">${albumCoverThumb}<span>${en
        ? `Showing ${escapeStoryHtml(selectedPet.name)}’s (${escapeStoryHtml(selectedPet.speciesName)}) personal timeline from earliest to latest.${selectedPet.isFused ? ' Born as a new life through Dream Fusion, only this companion’s own story is recorded here.' : ''}`
        : `${escapeStoryHtml(selectedPet.name)}（${escapeStoryHtml(selectedPet.speciesName)}）の個別年表を古い順で表示しています。${selectedPet.isFused ? '夢融合で誕生した新しい命として、この子自身の歩みだけが記録されます。' : ''}`}</span></div>`
    : `<div class="sj-album-timeline-note">${albumCoverThumb}<span>${en
        ? 'Every companion you meet and every quiet moment in Stardust Workshop gathers here as pages of your Memory Album.'
        : '出会った仲間や星屑工房での出来事が、思い出のページとして残っていきます。'}</span></div>`;

  const cardsHtml = view.entries.length
    ? view.entries.map(entry => {
        const bgVis = resolveStoryVisual(entry.bgAsset || 'scene-lab', failedArt);
        const placeName = Number.isInteger(entry.areaId) && areas[entry.areaId]
          ? locAreaName(entry.areaId)
          : (en ? 'Stardust Workshop' : '星屑工房');
        const dayText = Number.isInteger(entry.day) ? (en ? `Day ${entry.day}` : `${entry.day}日目`) : (en ? 'Record' : '記録');
        const catLabel = getAlbumCategoryLabel(entry.category);
        const partsHtml = (entry.participants || []).slice(0, 3).map(pt => {
          const pVis = pt.assetId ? resolveStoryVisual(pt.assetId, failedArt) : null;
          return `<span class="sj-album-part">${pVis?.imgPath ? `<img src="${pVis.imgPath}" alt="" decoding="async">` : ''}${escapeStoryHtml(pt.name)}</span>`;
        }).join('');
        return `<article class="sj-album-card ornate-panel">
          <div class="sj-album-thumb">
            ${bgVis?.imgPath ? `<img class="sj-album-bg" src="${bgVis.imgPath}" alt="" decoding="async">` : ''}
            <span class="sj-album-cat-tag">${escapeStoryHtml(catLabel)}</span>
            <span class="sj-album-day-tag">${escapeStoryHtml(dayText)}${en ? ' · ' : ' ・ '}${escapeStoryHtml(placeName)}</span>
          </div>
          <div class="sj-album-body">
            <h4>${escapeStoryHtml(entry.title)}</h4>
            <p>${escapeStoryHtml(entry.summary || '')}</p>
            ${partsHtml ? `<div class="sj-album-parts">${partsHtml}</div>` : ''}
            <div class="sj-album-foot">
              ${entry.canReplay
                ? `<button type="button" class="btn brass-btn sj-replay-btn" data-act="storyAlbumReplay" data-arg="${escapeStoryHtml(entry.id)}">${en ? 'Replay Memory' : '当時の姿で回想する'}</button>`
                : `<span class="sj-album-readonly">${en ? 'Saved Memory' : '記憶の記録'}</span>`}
            </div>
          </div>
        </article>`;
      }).join('')
    : `<div class="sj-album-empty ornate-panel">
        ${albumEmptyArt}
        <p>${en ? 'No memory pages match this filter yet.' : 'この条件に合う思い出のページはまだ開かれていません。'}</p>
        <small class="muted">${en
          ? 'Spend time with your companions in Stardust Workshop or explore Yumelia, and new pages will fill in naturally.'
          : '星屑工房で仲間と過ごしたり、探索先での出来事を味わったりすると、自然なペースでページが増えていきます。'}</small>
      </div>`;

  return `<section class="sj-album-wrap" aria-label="${en ? 'Memory Album' : '思い出アルバム'}">
    <div class="sj-album-filters ornate-panel">
      <div class="sj-album-cat-row" role="group" aria-label="${en ? 'Filter by Category' : 'カテゴリ絞り込み'}">${catChips}</div>
      <div class="sj-album-pet-row" role="group" aria-label="${en ? 'Companion Timelines' : '仲間別年表'}">${petChips}</div>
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
  const en = isEn();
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
      const label = k === 'all' ? (en ? 'All' : 'すべて') : getCategoryLabel(k);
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
    ? `<div class="v33-pager" aria-label="${en ? 'Pagination' : 'ページ送り'}">
        <button type="button" class="btn brass-btn" data-act="v33LifePage" data-arg="${safePage - 1}" ${safePage <= 1 ? 'disabled' : ''}>${en ? 'Previous' : '前のページ'}</button>
        <span>${en ? `Page ${safePage} / ${totalPages} (${filteredWithIndex.length} total)` : `${safePage} / ${totalPages} ページ（全 ${filteredWithIndex.length}件）`}</span>
        <button type="button" class="btn brass-btn" data-act="v33LifePage" data-arg="${safePage + 1}" ${safePage >= totalPages ? 'disabled' : ''}>${en ? 'Next' : '次のページ'}</button>
      </div>`
    : (filteredWithIndex.length > 0 ? `<small class="muted">${en ? `Showing ${filteredWithIndex.length} ${filteredWithIndex.length === 1 ? 'story' : 'stories'}` : `全 ${filteredWithIndex.length}件を表示中`}</small>` : '');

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
          <button type="button" class="btn primary sj-replay-btn" data-act="storyLifeStart" data-arg="${origIdx}">${en ? 'Watch' : '見に行く'}</button>
        </article>`;
      }).join('')}</div>${pagerHtml}`
    : `<div class="sj-album-empty ornate-panel">
        <p>${en ? 'Stardust Workshop is resting in a peaceful hush.' : 'いま星屑工房は、穏やかな時間が流れています。'}</p>
        <small class="muted">${en
          ? 'As you care for your companions and explore Yumelia, little everyday stories will blossom here naturally.'
          : '仲間と過ごしたり、探索や育成を重ねたりすると、ふとした瞬間に新しい小さな物語が訪れます。'}</small>
      </div>`;

  const discoveredIds = Array.isArray(g?.catalog?.species) ? g.catalog.species : [];
  const loreCards = discoveredIds
    .map(id => ({id, sp: species[id], lore: SPECIES_LORE_32[id]}))
    .filter(x => x.sp && x.lore)
    .map(({id, sp, lore: rawLore}) => {
      const lore = locSpeciesLore(id, rawLore);
      const pVis = resolveStoryVisual(sp.assetId, failedArt);
      const originTag = lore.originKind === 'fusion'
        ? (en
            ? `Dream Fusion (${lore.originRef.split('×').map(a => locAttr(a)).join(' × ')})`
            : `夢融合の新生命（${lore.originRef}）`)
        : lore.originKind === 'evolution'
          ? (en
              ? `Evolved from ${locSpeciesName(lore.originRef)}`
              : `進化した姿（元：${species[lore.originRef]?.name ?? lore.originRef}）`)
          : (en
              ? `Prototype: ${locToyName(lore.originRef)}`
              : `原型：${toys[lore.originRef]?.name ?? lore.originRef}`);
      return `<article class="sj-lore-card ornate-panel">
        <div class="sj-lore-head">
          ${pVis?.imgPath ? `<img class="sj-lore-thumb" src="${pVis.imgPath}" alt="" decoding="async">` : ''}
          <div>
            <h4>${escapeStoryHtml(locSpeciesName(id))}</h4>
            <small>${escapeStoryHtml(originTag)}${en ? ' · ' : ' ／ '}${escapeStoryHtml(en ? locAttr(sp.attr) : `${sp.attr}属性`)}${en ? ' · ' : '・'}${escapeStoryHtml(locSkill(sp.skill))}</small>
          </div>
        </div>
        <p>${escapeStoryHtml(lore.speciesTrait)}</p>
        <small class="sj-lore-note">${en ? 'Celestia’s Note: ' : 'セレスティアの記録：'}${escapeStoryHtml(lore.celestiaNote)}</small>
      </article>`;
    }).join('');

  return `<section class="sj-life-wrap" aria-label="${en ? 'Companion & Workshop Stories' : '仲間と工房の物語'}">
    <div class="sj-life-section">
      <div class="sj-life-section-head">
        <h3>${en ? `Little Stories Available Now (${allCandidates.length})` : `いま訪れている小さな物語（全 ${allCandidates.length}件）`}</h3>
        <small class="muted">${en
          ? 'Filter by category or flip pages to enjoy every optional companion and workshop moment currently ready.'
          : 'カテゴリ絞り込みとページ送りで、発生中の任意イベントをすべて閲覧できます。'}</small>
      </div>
      ${allCandidates.length > 0 ? `<div class="sj-album-cat-row v33-life-filter-row" role="group" aria-label="${en ? 'Filter by Category' : 'カテゴリ絞り込み'}">${catChipsHtml}</div>` : ''}
      ${readyHtml}
    </div>
    ${loreCards ? `<div class="sj-life-section">
      <div class="sj-life-section-head">
        <h3>${en ? 'Encountered Toymel Ecology & Field Notes' : '出会ったトイメルの生態と記録'}</h3>
        <small class="muted">${en
          ? 'Even Toymel of the same species grow their own distinct personalities and memories.'
          : '同じ種族でも、個性や思い出は一匹ごとに異なります。'}</small>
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
  const en = isEn();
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
    ? `<span class="sj-status is-done">${en ? 'Complete' : '完結'}</span>`
    : st === 'active'
      ? `<span class="sj-status is-active">${en ? 'Active' : '進行中'}</span>`
      : `<span class="sj-status is-locked">${en ? 'Locked' : '未解放'}</span>`;

  const renderChapterButton = rawCh => {
    const ch = locChapter(rawCh);
    const st = getChapterStatus(g, ch.id);
    const evs = storyEngine.getEventsByChapter(ch.id).filter(e => !e.developerSampleOnly);
    const chUnlocked = evs.filter(e => isStoryReplayUnlocked(g, e.id)).length;
    const chCompleted = evs.filter(e => isStoryCompleted(g, e.id)).length;
    return `<button type="button" class="sj-chapter-btn${ch.id === activeCh.id ? ' is-selected' : ''}${st === 'locked' ? ' is-locked' : ''}" data-act="storyChapter" data-arg="${ch.id}">
      <div class="sj-chapter-btn-top"><span class="sj-chapter-code">${escapeStoryHtml(ch.code)}</span>${statusBadge(st)}</div>
      <strong>${escapeStoryHtml(ch.title)}</strong>
      <small>${escapeStoryHtml(ch.stageName)}${en ? ' · ' : ' ・ '}${ch.id.startsWith('pg_arc')
        ? (en ? `Read ${chCompleted}/${evs.length}` : `読了 ${chCompleted}/${evs.length}`)
        : (en ? `Replays ${chUnlocked}/${evs.length}` : `回想 ${chUnlocked}/${evs.length}`)}</small>
    </button>`;
  };

  const chapterListHtml = [
    `<div class="v33-ch-divider">${en ? 'Main Story (8 Chapters)' : 'メインストーリー（全8章）'}</div>`,
    ...CHAPTERS.map(renderChapterButton),
    ...(postGameOpen
      ? [`<div class="v33-ch-divider is-postgame">✦ ${en ? 'Post-Game: Dreams Yet to Be Born' : 'クリア後：これから生まれる夢'}</div>`, ...POSTGAME_CHAPTERS.map(renderChapterButton)]
      : [])
  ].join('');

  const isPostGameChapter = activeCh.id.startsWith('pg_arc');
  const eventCardsHtml = chEvents.map((ev, idx) => {
    const completed = isStoryCompleted(g, ev.id);
    const unlocked = isStoryReplayUnlocked(g, ev.id);
    const canStartPostGame = isPostGameChapter && !completed && postGameOpen
      && Boolean(storyEngine?.canStartEvent?.(ev.id));
    const evMeta = localizeEventMeta(ev);

    let actHtml = `<span class="sj-lock-label">${en ? 'Locked' : '未解放'}</span>`;
    if (unlocked) {
      actHtml = `<button type="button" class="btn brass-btn sj-replay-btn" data-act="storyReplay" data-arg="${escapeStoryHtml(ev.id)}">${en ? 'Replay' : '回想する'}</button>`;
    } else if (canStartPostGame) {
      actHtml = `<button type="button" class="btn primary sj-replay-btn" data-act="v33StartPostGame" data-arg="${escapeStoryHtml(ev.id)}">${en ? 'Play Story' : '物語を開く'}</button>`;
    }

    const visibleTitle = (unlocked || canStartPostGame || isPostGameChapter)
      ? evMeta.title
      : (en ? 'Undiscovered Story' : '未開放の物語');
    const locLabel = evMeta.locationLabel || activeCh.stageName;
    const subText = unlocked
      ? `${locLabel}${en ? ' · ' : ' ・ '}${completed ? (en ? 'Read' : '既読') : (en ? 'Migrated (Unread)' : '移行解放（未読）')}`
      : canStartPostGame
        ? `${locLabel}${en ? ' · Available Now' : ' ・ いま閲覧可能'}`
        : (isPostGameChapter
            ? (evMeta.summary || (en ? 'Unlocks as you advance your research and regional observations.' : '研究や地域観察を進めると開かれます'))
            : (en ? 'Unlocks as you explore and progress in your research.' : '冒険や研究を進めると解放されます'));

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
      <aside class="sj-chapter-list ornate-panel" aria-label="${en ? 'Chapter List' : '章の一覧'}">${chapterListHtml}</aside>
      <section class="sj-detail-pane ornate-panel" aria-label="${en ? 'Episode Replays' : 'イベント回想一覧'}">
        ${filigreeCorners()}
        <header class="sj-detail-head">
          <div>
            <small>${escapeStoryHtml(activeCh.actTitle)}${en ? ' / ' : ' ／ '}${escapeStoryHtml(activeCh.theme)}</small>
            <h3>${en ? `${escapeStoryHtml(activeCh.code)}: ${escapeStoryHtml(activeCh.title)}` : `${escapeStoryHtml(activeCh.code)}「${escapeStoryHtml(activeCh.title)}」`}</h3>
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
        <h2>${en ? 'Research Journal & Story Replays' : '研究日誌・物語の回想'}${equippedTitle ? `<span class="v33-heading-title">✦ ${escapeStoryHtml(equippedTitle)}</span>` : ''}</h2>
        <p class="muted">${en
          ? 'Browse all 8 main chapters, post-game research, magic phenomena, companion stories, your Memory Album, and achievements.'
          : '全8章のメインストーリー、クリア後の高度研究・魔法現象図鑑、仲間の物語、思い出アルバム、研究功績を一覧できます。'}</p>
      </div>
      <span class="hud-chip">${storyChipIcon}${en ? `Story <b>${readCount}</b>/${allMain.length} (${unlockedCount} replays)` : `本編 <b>${readCount}</b> / ${allMain.length}（回想 ${unlockedCount}）`}</span>
    </div>
    <section class="sj-objective-banner ornate-panel">
      ${filigreeCorners()}
      <div class="sj-obj-left">
        <span class="ritual-kicker">${escapeStoryHtml(obj.chapter.code)}${en ? ' · ' : ' ・ '}${escapeStoryHtml(obj.chapter.title)}</span>
        <h3>${en ? `Current Objective: ${escapeStoryHtml(obj.label)}` : `現在の物語目標：${escapeStoryHtml(obj.label)}`}</h3>
        <p class="muted">${escapeStoryHtml(obj.detail)}</p>
      </div>
      <div class="sj-tab-switch" role="tablist" aria-label="${en ? 'Journal Sections' : '研究日誌の切り替え'}">
        <button type="button" class="btn ${journalTab === 'chapters' ? 'primary' : 'brass-btn'}" data-act="storyTab" data-arg="chapters"><span class="sj-tab-label">${en ? 'Chapters' : '章・回想'}</span></button>
        <button type="button" class="btn ${journalTab === 'v33_research' ? 'primary' : 'brass-btn'}${claimableResearchCount > 0 ? ' is-claim-glow' : ''}" data-act="storyTab" data-arg="v33_research"><span class="sj-tab-label">${en ? 'Research' : '高度研究'}</span>${claimableResearchCount > 0 ? `<span class="sj-tab-count is-alert">${claimableResearchCount}</span>` : ''}</button>
        <button type="button" class="btn ${journalTab === 'v33_phenomena' ? 'primary' : 'brass-btn'}" data-act="storyTab" data-arg="v33_phenomena"><span class="sj-tab-label">${en ? 'Phenomena' : '魔法現象'}</span><span class="sj-tab-count${phenomView.observableCount > 0 ? ' is-alert' : ''}">${phenomView.observableCount > 0 ? `+${phenomView.observableCount}` : `${phenomView.discoveredCount}/12`}</span></button>
        <button type="button" class="btn ${journalTab === 'life' ? 'primary' : 'brass-btn'}" data-act="storyTab" data-arg="life"><span class="sj-tab-label">${en ? 'Life Stories' : '仲間の物語'}</span>${readyLifeCount > 0 ? `<span class="sj-tab-count">${readyLifeCount}</span>` : ''}</button>
        <button type="button" class="btn ${journalTab === 'album' ? 'primary' : 'brass-btn'}" data-act="storyTab" data-arg="album"><span class="sj-tab-label">${en ? 'Album' : '思い出アルバム'}</span></button>
        <button type="button" class="btn ${journalTab === 'archives' ? 'primary' : 'brass-btn'}" data-act="storyTab" data-arg="archives"><span class="sj-tab-label">${en ? 'Records' : '記録・功績'}</span></button>
      </div>
    </section>
    ${tabBody}`;
}

export function renderLabLifeNotice(candidates = [], ambientNote = null) {
  const en = isEn();
  const parts = [];
  if (Array.isArray(candidates) && candidates.length > 0) {
    const top = candidates[0];
    const more = candidates.length > 1 ? `<span class="ws-life-more">+${candidates.length - 1}</span>` : '';
    parts.push(
      `<div class="ws-life-notice">` +
        `<button type="button" class="ws-life-btn" data-act="storyLifeStart" data-arg="0" title="${en ? 'Watch an optional little story' : '任意の小さな物語を見る'}">` +
          `<span class="ws-life-tag">✦ ${escapeStoryHtml(top.categoryLabel)}</span>` +
          `<span class="ws-life-title">${escapeStoryHtml(top.title)}</span>` +
          more +
        `</button>` +
      `</div>`
    );
  }
  if (ambientNote?.text) {
    parts.push(`<p class="ws-ambient-note" title="${en ? 'Stardust Workshop Moment' : '星屑工房のひとこま'}">${escapeStoryHtml(ambientNote.text)}</p>`);
  }
  return parts.join('');
}

export function renderMapEcologyNotice(candidates = []) {
  if (!Array.isArray(candidates) || candidates.length === 0) return '';
  const en = isEn();
  const items = candidates.slice(0, 2).map((cand, idx) =>
    `<button type="button" class="atlas-eco-btn" data-act="mapEcoStart" data-arg="${idx}">` +
      `<span class="atlas-eco-tag">✦ ${en ? 'Field Note' : '地域観察'}</span>` +
      `<span class="atlas-eco-title">${escapeStoryHtml(cand.title)}</span>` +
      `<small>${escapeStoryHtml(cand.subtitle)}</small>` +
    `</button>`
  ).join('');
  return `<div class="atlas-eco-strip" aria-label="${en ? 'Regional Field Observations' : '地域の小さな観察記録'}">${items}</div>`;
}

// Item 70 Fix: Safe contextual ecology & observation bar during active expedition
// (zero AP/movement/fatigue/obstacle alteration; optional player-initiated trigger)
export function renderExpeditionEcologyBar(ecoCandidates = [], {
  areaId = null,
  postGameUnlocked = false,
  activeRegPhen = null,
  phenAlreadyObserved = false
} = {}) {
  const en = isEn();
  const buttons = [];
  if (Array.isArray(ecoCandidates) && ecoCandidates.length > 0) {
    const top = ecoCandidates[0];
    const more = ecoCandidates.length > 1 ? ` (+${ecoCandidates.length - 1})` : '';
    buttons.push(
      `<button type="button" class="exp-eco-pill" data-act="expEcoStart" data-arg="0" title="${en ? 'Open a regional observation story without spending AP' : '行動力を使わずに地域の観察物語を開きます'}">` +
        `<span>✦ ${escapeStoryHtml(top.title)}${more}</span>` +
      `</button>`
    );
  }
  if (postGameUnlocked && Number.isInteger(areaId)) {
    buttons.push(
      `<button type="button" class="exp-eco-pill is-research" data-act="v33MapObserve" data-arg="${areaId}" title="${en ? 'Record this restored region in your Research Journal' : '再生後のこの地域を研究日誌へ記録します'}">` +
        `<span>✎ ${en ? 'Observe Region' : '地域を観察・記録'}</span>` +
      `</button>`
    );
  }
  if (activeRegPhen && !phenAlreadyObserved) {
    const phenMeta = PHENOMENA_ENCYCLOPEDIA_MAP[activeRegPhen.id]
      ? locPhenomenon(PHENOMENA_ENCYCLOPEDIA_MAP[activeRegPhen.id])
      : activeRegPhen;
    buttons.push(
      `<button type="button" class="exp-eco-pill is-phenom" data-act="v33ObserveActivePhenom" data-arg="${escapeStoryHtml(activeRegPhen.id)}" title="${en ? 'Record this active magic phenomenon in the encyclopedia' : '発生中の魔法現象を図鑑へ記録します'}">` +
        `<span>✧ ${en ? `Record "${escapeStoryHtml(phenMeta.name)}"` : `「${escapeStoryHtml(phenMeta.name)}」を記録`}</span>` +
      `</button>`
    );
  }
  if (!buttons.length) return '';
  return `<div class="exp-eco-bar" aria-label="${en ? 'Expedition Observation Notes' : '探索中の観察メモ'}">${buttons.join('')}</div>`;
}
