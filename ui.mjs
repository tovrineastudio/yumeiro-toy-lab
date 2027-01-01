import {attributes,skills,stats,phases,materials,toys,species,starters,evolution,fusion,craft,areas,missions,materialSources,materialUses,toySources,wildRoster} from './data.mjs';
import {regionalResearch,skillStats,researchBalance} from './research.mjs';
import {assets,isFinal,resolveAssetId,uiComponentIds} from './assets.mjs';
import * as game from './game.mjs';
import {defaults,wake,music,ambient,sound} from './audio.mjs';
import {svgIcon,nodeIcon,trainingIcon,phaseIcon,filigreeCorners,titleBackdropSvg,labBackdropSvg,awakenBackdropSvg,bookBackdropSvg,openingBackdropSvg,areaBackdropSvg,magicCircleSvg} from './ui-ornaments.mjs';
import {SimulationManager} from './sim/simulation-manager.mjs';
import {simSettingsDefaults} from './sim/simulation-config.mjs';
import {ensureSimState} from './sim/simulation-save.mjs';
import {ensureStoryState,recordAreaRestorationHistory} from './story/story-save.mjs';
import {createMainStoryEngine} from './story/story-registry.mjs';
import {getCurrentStoryObjective} from './story/story-chapters.mjs';
import {renderStoryOverlay,renderStoryJournalScreen,renderLabLifeNotice,renderMapEcologyNotice,renderExpeditionEcologyBar} from './story/story-ui.mjs';
import {getAvailableLifeStories,getAmbientWorkshopNote,startLifeStoryCandidate} from './story/life-story-director.mjs';
import {buildMemoryAlbumView} from './story/memory-album.mjs';
import {
 ensureV33State,
 syncPostGameUnlock,
 isPostGameUnlocked,
 recordObservation,
 setSelectedResearchTask,
 confirmResearchTask,
 observePhenomenonRecord,
 scanObservablePhenomena,
 equipResearchTitle,
 evaluateAllResearchTasks,
 getEquippedTitleLabel
} from './story/v33-research-engine.mjs';
import {initDisplayController,getFullscreenButtonMarkup,syncFullscreenButtons,toggleFullscreen,isFullscreenSupported,isStandaloneWebApp,isIosDevice,isSmartphonePwa,shouldShowFullscreenButton} from './display.mjs';
import {initPwaController,getInstallGuideContent} from './pwa.mjs';
import {
 SUPPORTED_LANGS,
 getLang,
 setLang,
 onLangChange,
 syncDocumentLocale,
 pick,
 displayPetName,
 locSpecies,
 locSpeciesName,
 locToy,
 locToyName,
 locMaterial,
 locMaterialName,
 locArea,
 locAreaName,
 locNodeName,
 locNodeDesc,
 locAttr,
 locSkill,
 locStat,
 locGrowthType,
 locPhase,
 locNodeType,
 locMaterialType,
 locToyFamily,
 locToyTendency,
 locMission,
 locContest,
 locTitle,
 locResearchRecord,
 locMaintenance,
 locMaterialSources,
 locMaterialUses,
 locToySources,
 locGameMessage,
 locPhenomenon,
 locCareActionLabel
} from './i18n/index.mjs';

syncDocumentLocale();
const isJa=()=>getLang()==='ja';
const isCjk=()=>getLang()==='ja'||getLang()==='zh-TW';
const L=(jaText,enText,esText,ptText,zhText,koText)=>pick(jaText,enText,esText,ptText,zhText,koText);
const spName=id=>locSpeciesName(id);
const toyName=id=>locToyName(id);
const matName=id=>locMaterialName(id);
const areaName=i=>locAreaName(i);
const petName=p=>displayPetName(p);
const attrLabel=a=>isJa()?a+'属性':getLang()==='zh-TW'?locAttr(a)+'屬性':getLang()==='ko-KR'?locAttr(a)+' 속성':locAttr(a);
const phaseLabel=i=>locPhase(i);
const dayPhaseText=()=>L(
 game.day(g)+'日目・'+phases[game.phase(g)],
 'Day '+game.day(g)+' · '+phaseLabel(game.phase(g)),
 'Día '+game.day(g)+' · '+phaseLabel(game.phase(g)),
 'Dia '+game.day(g)+' · '+phaseLabel(game.phase(g)),
 '第 '+game.day(g)+' 天・'+phaseLabel(game.phase(g)),
 game.day(g)+'일째 · '+phaseLabel(game.phase(g))
);
const sep=()=>isCjk()?'、':', ';
const msg=s=>locGameMessage(s);
const NAV_LABELS={
 en:{
  lab:'Workshop',map:'Explore',pets:'Toymel',repair:'Restore',awaken:'Awaken',craft:'Craft',
  evolve:'Evolve',fusion:'Fusion',book:'Grimoire',story:'Journal',quest:'Requests',contest:'Contest',bag:'Satchel'
 },
 es:{
  lab:'Taller',map:'Explorar',pets:'Toymel',repair:'Restaurar',awaken:'Despertar',craft:'Forjar',
  evolve:'Evolución',fusion:'Fusión',book:'Grimorio',story:'Diario',quest:'Encargos',contest:'Concurso',bag:'Bolsa'
 },
 'pt-BR':{
  lab:'Oficina',map:'Explorar',pets:'Toymel',repair:'Restaurar',awaken:'Despertar',craft:'Criar',
  evolve:'Evoluir',fusion:'Fusão',book:'Grimório',story:'Diário',quest:'Pedidos',contest:'Concurso',bag:'Bolsa'
 },
 'zh-TW':{
  lab:'工房',map:'探索',pets:'托伊梅爾',repair:'玩具修復',awaken:'覺醒',craft:'素材加工',
  evolve:'進化',fusion:'夢融合',book:'研究圖鑑',story:'故事・日誌',quest:'研究課題',contest:'大賽',bag:'隨身物品'
 },
 'ko-KR':{
  lab:'공방',map:'탐색',pets:'토이멜',repair:'복원',awaken:'각성',craft:'가공',
  evolve:'진화',fusion:'꿈 융합',book:'도감',story:'일지',quest:'과제',contest:'콘테스트',bag:'소지품'
 }
};
const navLabel=(id,jaLabel)=>{const lang=getLang();return lang==='ja'?jaLabel:(NAV_LABELS[lang]?.[id]||NAV_LABELS.en[id]||jaLabel);};

const app=document.querySelector('#app'), dialog=document.querySelector('#dialog'), status=document.querySelector('#toast'), imports=document.querySelector('#import');
const viewport=document.querySelector('#game-viewport'), rotate=document.querySelector('#rotate');
let storyLayer=document.querySelector('#story-layer');
let storyEngine=null;
if(!storyLayer&&viewport){
 storyLayer=document.createElement('div');
 storyLayer.id='story-layer';
 storyLayer.hidden=true;
 viewport.appendChild(storyLayer);
}
const displayCtrl=initDisplayController({
 viewport,
 app,
 rotate,
 getStoryLayer:()=>storyLayer,
 isStoryActive:()=>Boolean(storyEngine?.isActive()),
 onPortrait:()=>{if(dialog.open)dialog.close();}
});
if(typeof window!=='undefined')window.__yumeiroDisplay=displayCtrl;
const prefKey=game.SAVE+'-settings';
const storageGet=key=>{try{return localStorage.getItem(key);}catch{return null;}};
const safeSettings=value=>{
 const volume=key=>typeof value?.[key]==='number'&&Number.isFinite(value[key])?Math.min(100,Math.max(0,value[key])):defaults[key];
 const pickEnum=(key,allowed)=>allowed.includes(value?.[key])?value[key]:simSettingsDefaults[key];
 return {
  music:volume('music'),ambient:volume('ambient'),sfx:volume('sfx'),reduce:value?.reduce===true,mute:value?.mute===true,
  simEnabled:typeof value?.simEnabled==='boolean'?value.simEnabled:simSettingsDefaults.simEnabled,
  envIntensity:pickEnum('envIntensity',['low','normal','high']),
  particleDensity:pickEnum('particleDensity',['low','normal','high']),
  simAudio:typeof value?.simAudio==='boolean'?value.simAudio:simSettingsDefaults.simAudio,
  debugPanel:value?.debugPanel===true
 };
};
let settings={...defaults,...simSettingsDefaults};
try{settings=safeSettings(JSON.parse(storageGet(prefKey)));}catch{}
let g=null,lastSave=storageGet(game.SAVE),invalidSave=false;
try{if(lastSave){g=game.decode(lastSave);ensureSimState(g);ensureStoryState(g);ensureV33State(g);syncPostGameUnlock(g);}}catch{invalidSave=true;}
function readBackup(raw){
 const file=JSON.parse(raw);
 if(file&&Object.hasOwn(file,'backupVersion')){
  if(![1,2,3,4].includes(file.backupVersion))throw new Error('Unknown backup version');
  const st=game.decode(JSON.stringify(file.state));
  ensureSimState(st);
  ensureStoryState(st);
  ensureV33State(st);
  syncPostGameUnlock(st);
  return {state:st,settings:safeSettings(file.settings)};
 }
 const st=game.decode(raw);
 ensureSimState(st);
 ensureStoryState(st);
 ensureV33State(st);
 syncPostGameUnlock(st);
 return {state:st,settings:null};
}
function persistSettings(){
 try{localStorage.setItem(prefKey,JSON.stringify(settings));}catch{}
}
const sim=new SimulationManager({
 onPersist:()=>{if(g)save();},
 onPlaySound:(cue)=>{if(!settings.mute&&settings.sfx)sound(cue,settings,{source:'sim'});}
});
sim.configure(settings);
if(g)sim.bindGameState(g);
sim.eventBus.on('lab:residents_rotated',()=>{syncLabResidentNodes();});
if(typeof window!=='undefined')window.__yumeiroSim=sim;

let storyBacklogOpen=false, storyChapterId='', storyJournalTab='chapters', storyAlbumCategory='all', storyAlbumPetUid=null, cachedLifeCandidates=[], cachedMapEcoCandidates=[], cachedExpEcoCandidates=[];
let storyLifeCategory='all', storyLifePage=1, v33FieldId='L', v33TaskId=null, v33PhenomId=null, v33ArchiveSub='records', v33CachedObservable=[];
let storyTypeTimer=null, storyAutoTimer=null, storyShownLen=0, storyFullText='', storyPausedSimByOverlay=false, pendingReturnToast='';
function getAllActivePhenomena(){
 try{
  const labP=sim.getActivePhenomena?.('lab')||[];
  const regP=sim.getActivePhenomena?.('region')||[];
  return [...labP,...regP];
 }catch{return [];}
}
function recordV33GameplayObs(obs){
 if(!g)return null;
 const res=recordObservation(g,obs,{simStory:sim.story,simEnabled:settings.simEnabled});
 if(res?.notices?.length){
  setTimeout(()=>{if(!storyEngine?.isActive())toast(res.notices[0]);},220);
 }
 return res;
}
let prevStoryVis=null, storyCloseTimer=null;
function clearStoryUiTimers(){
 if(storyTypeTimer){clearInterval(storyTypeTimer);storyTypeTimer=null;}
 if(storyAutoTimer){clearTimeout(storyAutoTimer);storyAutoTimer=null;}
}
function renderStoryLayer(vs,opts={}){
 if(!storyLayer)return;
 const active=Boolean(vs&&vs.active);
 if(!active){
  clearStoryUiTimers();
  storyBacklogOpen=false;
  const wasVisible=Boolean(prevStoryVis)&&!storyLayer.hidden&&storyLayer.innerHTML.length>0;
  prevStoryVis=null;
  if(storyCloseTimer){clearTimeout(storyCloseTimer);storyCloseTimer=null;}
  if(wasVisible&&!settings.reduce){
   storyLayer.classList.add('is-closing');
   storyCloseTimer=setTimeout(()=>{
    storyCloseTimer=null;
    storyLayer.classList.remove('is-closing');
    storyLayer.hidden=true;
    storyLayer.innerHTML='';
   },180);
  }else{
   storyLayer.classList.remove('is-closing');
   storyLayer.hidden=true;
   storyLayer.innerHTML='';
  }
  if(storyPausedSimByOverlay){
   storyPausedSimByOverlay=false;
   if(!settings.debugPanel)sim.clock?.setPaused?.(false);
  }
  if(storyBgmOverride){
   storyBgmOverride=null;
   syncAudioContext(false);
  }
  return;
 }
 if(storyCloseTimer){clearTimeout(storyCloseTimer);storyCloseTimer=null;}
 storyLayer.classList.remove('is-closing');
 if(!storyPausedSimByOverlay&&sim.clock&&!sim.clock.paused){
  storyPausedSimByOverlay=true;
  sim.clock.setPaused(true);
 }
 sim.setObservedLabPet?.(null);
 const portrait=displayCtrl.isPortrait();
 storyLayer.hidden=portrait;
 const text=vs.text||'';
 const instant=Boolean(opts.instantText)||settings.reduce||vs.fastForward||vs.stepType==='memoryMontage'||vs.stepType==='choice'||text.length===0;
 clearStoryUiTimers();
 storyFullText=text;
 storyShownLen=instant?text.length:Math.min(text.length,2);
 const nextVis={
  bg:vs.visual?.bg||'',
  left:vs.visual?.portraitLeft?.asset||'',
  right:vs.visual?.portraitRight?.asset||'',
  petLeft:vs.visual?.petLeft?.asset||'',
  petRight:vs.visual?.petRight?.asset||'',
  prop:vs.visual?.prop||''
 };
 const allowAnim=!settings.reduce&&!vs.fastForward&&!storyBacklogOpen;
 const anim=allowAnim?{
  overlayEnter:!prevStoryVis,
  bgChanged:Boolean(prevStoryVis)&&prevStoryVis.bg!==nextVis.bg,
  leftChanged:Boolean(nextVis.left)&&(!prevStoryVis||prevStoryVis.left!==nextVis.left),
  rightChanged:Boolean(nextVis.right)&&(!prevStoryVis||prevStoryVis.right!==nextVis.right),
  petLeftChanged:Boolean(nextVis.petLeft)&&(!prevStoryVis||prevStoryVis.petLeft!==nextVis.petLeft),
  petRightChanged:Boolean(nextVis.petRight)&&(!prevStoryVis||prevStoryVis.petRight!==nextVis.petRight),
  propChanged:Boolean(nextVis.prop)&&(!prevStoryVis||prevStoryVis.prop!==nextVis.prop)
 }:null;
 prevStoryVis=nextVis;
 const draw=()=>{
  storyLayer.innerHTML=renderStoryOverlay(vs,{
   failedArt,
   showBacklog:storyBacklogOpen,
   displayedText:storyShownLen>=storyFullText.length?storyFullText:storyFullText.slice(0,storyShownLen),
   anim
  });
 };
 draw();
 const scheduleAuto=()=>{
  if(storyAutoTimer){clearTimeout(storyAutoTimer);storyAutoTimer=null;}
  if(typeof document==='undefined'||!storyEngine.isActive()||vs.stepType==='choice'||storyBacklogOpen||document.hidden)return;
  if(vs.fastForward){
   storyAutoTimer=setTimeout(()=>{if(typeof document!=='undefined'&&storyEngine.isActive()&&!storyBacklogOpen)storyEngine.next();},130);
  }else if(vs.autoMode){
   const waitMs=Math.min(4200,Math.max(1300,storyFullText.length*48));
   storyAutoTimer=setTimeout(()=>{if(typeof document!=='undefined'&&storyEngine.isActive()&&!storyBacklogOpen)storyEngine.next();},waitMs);
  }
 };
 if(storyShownLen<storyFullText.length){
  storyTypeTimer=setInterval(()=>{
   if(typeof document==='undefined'){clearInterval(storyTypeTimer);storyTypeTimer=null;return;}
   storyShownLen=Math.min(storyFullText.length,storyShownLen+2);
   const txtEl=storyLayer.querySelector('.story-text');
   if(txtEl)txtEl.innerHTML=escape(storyFullText.slice(0,storyShownLen)).replace(/\n/g,'<br>');
   if(storyShownLen>=storyFullText.length){
    clearInterval(storyTypeTimer);storyTypeTimer=null;
    scheduleAuto();
   }
  },24);
 }else{
  scheduleAuto();
 }
}
storyEngine=createMainStoryEngine({
 onStateChange:(vs)=>{renderStoryLayer(vs);},
 onPersist:()=>{if(g&&!storyEngine.isReplay())save();},
 onBgm:(track)=>{storyBgmOverride=track||null;syncAudioContext(false);},
 onSe:(cue)=>{if(cue&&!settings.mute&&settings.sfx)sound(cue,settings);},
 onComplete:({event,mode,chainedTo})=>{
  if(chainedTo)return;
  storyBgmOverride=null;
  if(mode==='live'&&event?.id==='ch0_03_three_sleeping_toys'&&g?.stage==='opening'){
   while(g.stage==='opening')game.advanceOpening(g);
   save();
   resume();
   return;
  }
  if(mode==='live'&&pendingReturnToast){
   const msg=pendingReturnToast;
   pendingReturnToast='';
   toast(msg);
  }
  if(g)render();
  else syncAudioContext(false);
 }
});
if(g)storyEngine.bindContext({g,simStory:sim.story,simEnabled:settings.simEnabled});
if(typeof window!=='undefined')window.__yumeiroStory=storyEngine;
let screen='title', choiceId=null, slots={}, petId=null, selection='', bookTab='species', bookSelected='', ownFilter='', petSort='recent', fusionId='fusea', donors=['',''], fusionToy='', exploredSelection=null, contestPet='', settingsParent=false;
let simPausedByBg=false;
let pwaState={supported:false,online:true,installed:isStandaloneWebApp(),installMode:isStandaloneWebApp()?'installed':'unsupported',updateAvailable:false,updateDismissed:false,checkingUpdate:false,applyingUpdate:false,version:'',remoteVersion:'',artCached:0,artTotal:0,offlineReady:false};
const PWA_INSTALL_ICO='<svg class="pwa-btn-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><polyline points="7 10 12 15 17 10"/><path d="M5 19h14"/></svg>';
let pwaStatusLayer=document.querySelector('#pwa-status-layer');
if(!pwaStatusLayer&&viewport){
 pwaStatusLayer=document.createElement('div');
 pwaStatusLayer.id='pwa-status-layer';
 pwaStatusLayer.className='pwa-status-layer';
 viewport.appendChild(pwaStatusLayer);
}
function getTitleInstallButtonMarkup(){
 if(pwaState.installed||pwaState.installMode==='installed')return '';
 return '<button type="button" class="btn pwa-install-btn" data-pwa-act="install">'+PWA_INSTALL_ICO+'<span>'+L('アプリとしてインストール','Install App','Instalar app','Instalar app','安裝應用程式','앱으로 설치')+'</span></button>';
}
function renderPwaOverlay(){
 if(!pwaStatusLayer)return;
 const parts=[];
 if(!pwaState.online){
  parts.push('<div class="pwa-offline-pill" role="status" aria-live="polite"><span class="pwa-offline-dot" aria-hidden="true"></span><span>'+L('オフラインモード','Offline Mode','Modo sin conexión','Modo offline','離線模式','오프라인 모드')+'</span></div>');
 }
 if(pwaState.updateAvailable&&!pwaState.updateDismissed){
  const safeNow=screen==='title'&&!storyEngine?.isActive();
  parts.push(
   '<div class="pwa-update-bar" role="status" aria-live="polite">'+
    '<span class="pwa-update-text">'+(pwaState.applyingUpdate
     ?L('新しいバージョンを反映しています…','Applying the new version…','Aplicando la nueva versión…','Aplicando a nova versão…','正在套用新版本…','새 버전을 적용하고 있습니다…')
     :(safeNow
      ?L('新しいバージョンが利用可能です','A new version is available','Hay una nueva versión disponible','Uma nova versão está disponível','有新版本可供更新','새 버전을 사용할 수 있습니다')
      :L('新しいバージョンがあります（タイトル画面で更新できます）','Update ready (apply from the Title Screen)','Actualización lista (aplícala desde el Título)','Atualização pronta (aplique pela Tela de Título)','有新版本可供更新（可於標題畫面更新）','새 버전이 있습니다 (타이틀 화면에서 업데이트 가능)')))+'</span>'+
    '<div class="pwa-update-actions">'+
     (safeNow
      ?'<button type="button" class="btn pwa-update-btn" data-pwa-act="applyUpdate"'+(pwaState.applyingUpdate?' disabled':'')+'>'+L('今すぐ更新','Update Now','Actualizar','Atualizar','立即更新','지금 업데이트')+'</button>'
      :'<button type="button" class="btn pwa-update-btn" data-pwa-act="titleAndUpdate"'+(pwaState.applyingUpdate?' disabled':'')+'>'+L('タイトルで更新','Update at Title','Ir al Título','Ir ao Título','前往標題更新','타이틀에서 업데이트')+'</button>')+
     '<button type="button" class="btn pwa-update-close" data-pwa-act="dismissUpdate" aria-label="'+L('閉じる','Close','Cerrar','Fechar','關閉','닫기')+'" title="'+L('あとで','Later','Más tarde','Mais tarde','稍後','나중에')+'">×</button>'+
    '</div>'+
   '</div>'
  );
 }
 pwaStatusLayer.innerHTML=parts.join('');
 const titleControls=app?.querySelector('.title-top-controls');
 if(titleControls){
  const existingBtn=titleControls.querySelector('.pwa-install-btn');
  const shouldShow=!(pwaState.installed||pwaState.installMode==='installed');
  if(!shouldShow&&existingBtn){
   existingBtn.remove();
  }else if(shouldShow&&!existingBtn){
   titleControls.insertAdjacentHTML('beforeend',getTitleInstallButtonMarkup());
  }
 }
}
const pwaCtrl=initPwaController({
 onStateChange:(next)=>{
  pwaState=next;
  renderPwaOverlay();
 },
 onNotice:(msg)=>{if(msg)toast(msg);},
 onBeforeReload:()=>{
  if(g){try{sim.flushSave();}catch{} save();}
  persistSettings();
 },
 isSafeToAutoApply:()=>screen==='title'&&!dialog.open&&!storyEngine?.isActive()
});
if(typeof window!=='undefined')window.__yumeiroPwa=pwaCtrl;
function handlePageBackground(){
 if(storyAutoTimer){clearTimeout(storyAutoTimer);storyAutoTimer=null;}
 if(g){try{sim.flushSave();}catch{} save();}
 persistSettings();
 if(sim.clock&&!sim.clock.paused&&!storyPausedSimByOverlay&&!settings.debugPanel){
  simPausedByBg=true;
  sim.clock.setPaused(true);
 }
}
function handlePageForeground(){
 if(simPausedByBg){
  simPausedByBg=false;
  if(sim.clock&&!storyPausedSimByOverlay&&!settings.debugPanel){
   sim.clock.setPaused(false);
  }
 }
 displayCtrl.scheduleFit();
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)handlePageBackground();
 else handlePageForeground();
});
if(typeof window!=='undefined'){
 window.addEventListener('pagehide',handlePageBackground,{passive:true});
 window.addEventListener('pageshow',handlePageForeground,{passive:true});
}
let audioScreen='', storyBgmOverride=null, currentAmbientKey='', timer, chosenToy='', selectedFood='', awakenAnim=null, awakenAnimTimer=null, labInteraction=null;
const MYSTIC_AREA_IDS=new Set([2,4,5]);
const NATURE_BREEZE_AREAS=new Set([0,1,4]);
const WATER_CAVERN_AREAS=new Set([2,3,5]);
function resolveScreenBgm(){
 if(screen==='title'||screen==='opening')return 'title';
 if(screen==='map'&&g?.trip)return MYSTIC_AREA_IDS.has(g.trip.index)?'area-mystic':'map';
 if(awakenAnim||screen==='awaken'||screen==='evolve'||screen==='fusion'||(screen==='tutorial'&&g?.toys?.some(t=>t.fixed)))return 'ritual';
 if(screen==='pets'||screen==='book')return 'salon';
 if(screen==='contest')return 'contest';
 return (g&&game.phase(g)===2)?'lab-night':'lab';
}
function resolveActiveAmbient(){
 if(screen==='title'||screen==='opening'||screen==='choose'||screen==='contest')return null;
 const phase=g?(g.trip?.phase??game.phase(g)):0;
 if(storyEngine?.isActive()){
  const areaId=storyEngine._contextAreaId;
  if(Number.isInteger(areaId)){
   if(NATURE_BREEZE_AREAS.has(areaId))return {id:'amb-nature-breeze',areaId,phase};
   if(WATER_CAVERN_AREAS.has(areaId))return {id:'amb-water-cavern',areaId,phase};
  }
  return {id:'amb-lab',areaId:null,phase};
 }
 if(screen==='map'&&g?.trip){
  const areaId=g.trip.index;
  if(NATURE_BREEZE_AREAS.has(areaId))return {id:'amb-nature-breeze',areaId,phase};
  if(WATER_CAVERN_AREAS.has(areaId))return {id:'amb-water-cavern',areaId,phase};
 }
 return {id:'amb-lab',areaId:null,phase};
}
function syncAudioContext(force=false){
 const targetBgm=(storyEngine?.isActive()&&storyBgmOverride)?storyBgmOverride:resolveScreenBgm();
 if(force||targetBgm!==audioScreen){
  audioScreen=targetBgm;
  music(targetBgm,settings);
 }
 const targetAmb=resolveActiveAmbient();
 const ambKey=targetAmb?(targetAmb.id+':'+(targetAmb.areaId??'')+':'+(targetAmb.phase??0)):'';
 if(force||ambKey!==currentAmbientKey){
  currentAmbientKey=ambKey;
  ambient(targetAmb,settings);
 }
}
const escape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function button(label,action,arg='',cls='',disabled=false,tip=''){
 return '<button type="button" class="btn '+cls+'" data-act="'+action+'" data-arg="'+escape(arg)+'" '+(disabled?'disabled ':'')+(tip?'title="'+escape(tip)+'"':'')+'>'+label+'</button>';
}
const icon=ch=>'<span class="glyph" aria-hidden="true">'+ch+'</span>';
const pill=label=>'<span class="pill">'+label+'</span>';
const star=n=>'<span class="stars" aria-label="'+L('希少度 '+n,'Rarity '+n,'Rareza '+n,'Raridade '+n,'稀有度 '+n,'희귀도 '+n)+'">'+('★'.repeat(n))+'</span>';
const heading=(title,sub='',right='')=>'<div class="heading"><div><h2>'+title+'</h2>'+(sub?'<p class="muted">'+sub+'</p>':'')+'</div>'+right+'</div>';
const none=txt=>'<div class="notice">'+txt+'</div>';
const panel=(html,cls='')=>'<section class="surface '+cls+'">'+html+'</section>';
const failedArt=new Set();
if(typeof window!=='undefined')window.__yumeiroFailedArt=failedArt;
function art(id,cls='',label=false,{lazy=false,hidden=false,decorative=false,fallbackHtml=''}={}){
 const resolved=resolveAssetId(id);
 const a=assets[resolved]??assets[id];
 const name=hidden?L('未発見のトイメル','Undiscovered Toymel','Toymel sin descubrir','Toymel não descoberto','尚未發現的托伊梅爾','미발견 토이멜'):a.alt;
 const failed=failedArt.has(resolved);
 const final=isFinal(resolved)&&!failed;
 const image=final?'<img src="'+a.path+'" alt="" decoding="async"'+(lazy?' loading="lazy"':'')+'>':'';
 const access=decorative?' aria-hidden="true"':' role="img" aria-label="'+escape(name)+'"';
 const fallback=fallbackHtml?fallbackHtml:'<span class="symbol" aria-hidden="true">'+(hidden?'?':a.fallback)+'</span>';
 return '<span class="art '+cls+(hidden?' silhouette':'')+(fallbackHtml?' has-scene-fallback':'')+'" data-asset="'+resolved+'" data-art-name="'+escape(name)+'"'+(failed?' data-art-failed="true"':'')+access+'>'+
  fallback+image+'</span>';
}
const optionalArt=(id,cls='')=>isFinal(id)&&!failedArt.has(id)?art(id,'optional-art '+cls,false,{decorative:true}):'';
const facilityIcon=(id,cls='ico',fallbackSvgId=id)=>{
 const artId='ui-icon-'+id;
 return isFinal(artId)&&!failedArt.has(artId)?art(artId,'sprite facility-icon-art',false,{decorative:true}):svgIcon(fallbackSvgId,cls);
};
function applyUiComponentSkins(){
 const root=document.documentElement;
 for(const id of uiComponentIds){
  if(isFinal(id)&&!failedArt.has(id)){
   root.classList.add('has-'+id);
   root.style.setProperty('--img-'+id,'url("./art/final/'+id+'.webp")');
  }
 }
}
applyUiComponentSkins();
function artResult(event){
 const image=event.target;
 if(image?.tagName!=='IMG')return;
 const storyAsset=image.dataset?.storyAsset;
 if(storyAsset){
  if(event.type==='error'&&!failedArt.has(storyAsset)){
   failedArt.add(storyAsset);
   console.warn('[story-art] Failed to load asset:',storyAsset,image.getAttribute('src'));
   if(image.parentElement)image.parentElement.dataset.artFailed='true';
   image.remove();
   if(storyEngine?.isActive())renderStoryLayer(storyEngine.getViewState());
  }
  return;
 }
 const frame=image.parentElement;
 if(!frame?.dataset.asset)return;
 if(event.type==='error'){
  const assetId=frame.dataset.asset;
  failedArt.add(assetId);
  frame.dataset.artFailed='true';
  console.warn('[art] Failed to load asset:',assetId,image.getAttribute('src'));
  image.remove();
 }else{
  frame.classList.add('has-art');
  if(frame.hasAttribute('aria-label'))frame.setAttribute('aria-label',frame.dataset.artName);
 }
}
document.addEventListener('load',artResult,true);
document.addEventListener('error',artResult,true);
const assetIcon=(id)=>isFinal(resolveAssetId(id))?art(id,'inline-art',false,{decorative:true}):'';
const materialIcon=id=>assetIcon(materials[id].assetId);
const subject=(asset,name)=>'<span class="subject">'+assetIcon(asset)+name+'</span>';
const cost=(goods,owned=true)=>'<div class="cost">'+Object.entries(goods).map(([id,n])=>'<span class="cost-item '+(owned&&game.owns(g,id)<n?'lack':'')+'">'+materialIcon(id)+matName(id)+' ×'+n+(owned?' / '+game.owns(g,id):'')+'</span>').join('')+'</div>';
const giftText=goods=>Object.entries(goods).map(([id,n])=>matName(id)+' ×'+n).join(sep());
const gift=goods=>Object.entries(goods).map(([id,n])=>subject(materials[id].assetId,matName(id)+' ×'+n)).join(sep());
const meter=(value,max)=>'<div class="meter" aria-hidden="true"><i style="width:'+Math.min(100,value/max*100)+'%"></i></div>';
const statline=v=>'<div class="statline">'+stats.map((name,i)=>'<span>'+locStat(name)+'<b>'+v[i]+'</b></span>').join('')+'</div>';
const speciesMeta=s=>'<div class="meta-line">'+star(s.rarity)+'<span>'+attrLabel(s.attr)+'</span><span aria-hidden="true">·</span><span>'+locSkill(s.skill)+'</span></div>';
const select=(id,opts,current,label)=>'<select class="field" id="'+id+'" aria-label="'+label+'">'+opts.map(([key,name])=>'<option value="'+escape(key)+'" '+(String(key)===String(current)?'selected':'')+'>'+escape(name)+'</option>').join('')+'</select>';
const nav=[
 ['lab','⌂','研究所'],['map','✦','探索'],['pets','♥','トイメル'],['repair','⚙','玩具修復'],['awaken','✧','覚醒'],['craft','❖','素材加工'],
 ['evolve','✺','進化',2],['fusion','◈','夢融合',4],['book','▤','研究図鑑'],['story','☾','物語・日誌'],['quest','✎','研究課題'],['contest','♕','コンテスト',3],['bag','▧','持ち物']
];
const lines=[
 ['「ここが、受け継いだ研究所……。まだ、ランプが灯ってる。」','星明かりの下、ティティはハートの魔法鍵で扉を開けた。'],
 ['「『大切にされた玩具には夢の核が宿る』……前の研究者が残した記録だ。」','机には小さな玩具が三つ。夢の光が弱まり、どの玩具も深く眠っている。'],
 ['「まずは一つ、傷を直してみよう。きみたちと一緒なら、森の光も取り戻せるかも。」','ティティが研究台に手を伸ばすと、魔法鍵があたたかくなった。']
];
const linesEn=[
 ['"So this is the workshop I inherited… And the lamp is still glowing."','Beneath the starlight, Titi turned the heart-shaped magic key and pushed open the door.'],
 ['"\'A Dream Core sleeps inside every cherished toy\'… That must be the note left by the previous researcher."','Three small toys rested upon the desk. Their dreamlight had grown faint, leaving each one in a deep slumber.'],
 ['"Let’s start by mending one of them. Together, maybe we can bring the forest’s light back too."','As Titi reached toward the research table, the magic key grew softly warm in her palm.']
];
const linesEs=[
 ['«Así que este es el taller que heredé… Y la lámpara sigue encendida.»','Bajo la luz de las estrellas, Titi giró la llave mágica en forma de corazón y abrió la puerta.'],
 ['«"En cada juguete querido duerme un Núcleo de Sueño"… Debe de ser la nota que dejó el investigador anterior.»','Sobre el escritorio descansaban tres pequeños juguetes. Su luz onírica se había apagado, sumiéndolos en un sueño profundo.'],
 ['«Empecemos por reparar uno. Juntos, tal vez podamos devolver también la luz al bosque.»','Al acercar Titi su mano a la mesa de investigación, la llave mágica se entibió suavemente en su palma.']
];
const linesPtBr=[
 ['"Então esta é a oficina que eu herdei… E a lamparina ainda está acesa."','Sob a luz das estrelas, Titi girou a chave mágica em forma de coração e abriu a porta.'],
 ['"\'Em todo brinquedo querido dorme um Núcleo de Sonho\'… Deve ser a anotação deixada pelo pesquisador anterior."','Sobre a escrivaninha descansavam três pequenos brinquedos. Sua luz onírica havia enfraquecido, deixando-os em sono profundo.'],
 ['"Vamos começar consertando um deles. Juntos, quem sabe consigamos trazer de volta a luz da floresta também."','Quando Titi estendeu a mão para a mesa de pesquisa, a chave mágica aqueceu suavemente em sua palma.']
];
const linesZhTw=[
 ['「這裡就是我繼承的工房……。檯燈，還亮著呢。」','在星光映照下，蒂蒂用愛心魔法鑰匙輕輕推開了門。'],
 ['「『備受珍惜的玩具裡，寄宿著夢之核』……這是前任研究者留下的筆記。」','桌上靜靜擺著三個小巧的玩具。它們身上的夢光已漸漸微弱，正沉沉地睡著。'],
 ['「先試著修好其中一個吧。只要和你們在一起，說不定也能找回森林的光芒。」','蒂蒂向研究台伸出手時，掌心中的魔法鑰匙泛起了一陣溫熱。']
];
const linesKoKr=[
 ['"여기가 물려받은 공방이구나……. 램프가 아직 켜져 있어."','별빛 아래, 티티는 하트 마법 열쇠로 공방 문을 조심스레 열었다.'],
 ['"\'소중히 여겨진 장난감에는 꿈의 핵이 깃든다\'…… 전 연구자가 남긴 기록이야."','책상 위에는 작은 장난감 세 개가 놓여 있었다. 꿈빛이 희미해져 모두 깊은 잠에 빠져 있다.'],
 ['"우선 하나부터 상처를 고쳐 보자. 너희와 함께라면 숲의 빛도 되찾을 수 있을지 몰라."','티티가 연구대로 손을 뻗자, 마법 열쇠가 손안에서 따스하게 데워졌다.']
];
function save(){
 if(!g)return;
 try{
  if(lastSave&&!invalidSave){
   const version=JSON.parse(lastSave).v, key=version===1?game.LEGACY_BACKUP:version===2?game.VERSION2_BACKUP:null;
   if(key&&!storageGet(key))localStorage.setItem(key,lastSave);
  }
  const raw=JSON.stringify(g);localStorage.setItem(game.SAVE,raw);lastSave=raw;invalidSave=false;
 }
 catch{toast(L('ブラウザーに保存できません。設定からセーブを書き出せます。','Unable to save in browser storage. You can export your save from Settings.','No se puede guardar en el navegador. Puedes exportar la partida desde Ajustes.','Não foi possível salvar no navegador. Você pode exportar o progresso nas Configurações.','無法儲存至瀏覽器空間。您可從設定中匯出存檔。','브라우저에 저장할 수 없습니다. 설정에서 저장 데이터를 내보낼 수 있습니다.'));}
}
function toast(message,markup=false){
 clearTimeout(timer);
 if(markup)status.innerHTML=message;else status.textContent=message;
 timer=setTimeout(()=>{status.textContent='';},3900);
}
function close(){if(dialog.open)dialog.close();}
function popup(title,body,actions=button(L('閉じる','Close','Cerrar','Fechar','關閉','닫기'),'close','','primary'),extra=''){
 dialog.innerHTML='<div class="dialog-inner '+extra+'">'+filigreeCorners()+'<h2 id="dialog-title">'+title+'</h2><div class="dialog-content">'+body+'</div><div class="dialog-actions">'+actions+'</div></div>';
 if(!dialog.open)dialog.showModal();
}
function announce(title,text,type='magic',asset=''){
 sound(type,settings);
 const artHtml=asset?art(asset,(asset.startsWith('event-')?'dialog-event-art':'portrait sprite-stage')+' flash',false):'';
 popup(title,artHtml+'<p>'+text+'</p>',button(L('閉じる','Close','Cerrar','Fechar','關閉','닫기'),'close','','primary'));
}
function resetScroll(selector){
 const pane=app.querySelector(selector);
 if(pane)pane.scrollTop=0;
}
function route(next,selected=''){
 if(next!=='lab')sim.setObservedLabPet?.(null);
 screen=next;choiceId=null;slots={};selection=selected;exploredSelection=null;
 storyEngine?.setCurrentScreen?.(next);
 render(false);
}
function resume(){
 ensureStoryState(g);
 storyEngine.bindContext({g,simStory:sim.story,simEnabled:settings.simEnabled});
 const nextScreen=g.stage==='lab'?(g.trip?'map':'lab'):g.stage;
 route(nextScreen);
 if(g.migrationNotice)popup(L('セーブデータを更新しました','Save Data Updated','Datos de guardado actualizados','Dados salvos atualizados','已更新存檔資料','저장 데이터를 업데이트했습니다'),'<p>'+escape(msg(g.migrationNotice))+'</p>',button(L('確認','OK','Aceptar','OK','確認','확인'),'ackMigration','','primary'));
 const resumed=storyEngine.resumeSavedSession();
 if(!resumed&&nextScreen==='opening'){
  storyEngine.evaluateTriggers({screen:'opening',trigger:'opening'});
 }
}

/* ==========================================================================
   1. TITLE SCREEN
   ========================================================================== */
function title(){
 const curLang=getLang();
 const nextLang=SUPPORTED_LANGS[(SUPPORTED_LANGS.indexOf(curLang)+1)%SUPPORTED_LANGS.length];
 const langCycleLabel=L('日本語 ⇄','EN ⇄','ES ⇄','PT-BR ⇄','繁體中文 ⇄','한국어 ⇄');
 const saveHint=g?L(
  '研究ランク '+game.rank(g)+' ／ '+game.day(g)+'日目・'+phases[game.phase(g)]+' ／ トイメル '+g.pets.length+'体',
  'Research Rank '+game.rank(g)+' · Day '+game.day(g)+' · '+phaseLabel(game.phase(g))+' · '+g.pets.length+' Toymel',
  'Rango '+game.rank(g)+' · Día '+game.day(g)+' · '+phaseLabel(game.phase(g))+' · '+g.pets.length+' Toymel',
  'Nível '+game.rank(g)+' · Dia '+game.day(g)+' · '+phaseLabel(game.phase(g))+' · '+g.pets.length+' Toymel',
  '研究等級 '+game.rank(g)+' ／ 第 '+game.day(g)+' 天・'+phaseLabel(game.phase(g))+' ／ 托伊梅爾 '+g.pets.length+' 隻',
  '연구 랭크 '+game.rank(g)+' · '+game.day(g)+'일째 · '+phaseLabel(game.phase(g))+' · 토이멜 '+g.pets.length+'마리'
 ):'';
 return '<main class="title stage-root">'+
  '<div class="stage-layer layer-bg">'+art('scene-title','title-picture',false,{decorative:true,fallbackHtml:titleBackdropSvg()})+'</div>'+
  '<div class="stage-layer layer-env" aria-hidden="true"><span class="sparkle s1"></span><span class="sparkle s2"></span><span class="sparkle s3"></span><span class="sparkle s4"></span><span class="sparkle s5"></span></div>'+
  '<div class="stage-layer layer-actor title-cast" aria-hidden="true">'+
   '<div class="cast-figure cast-pap" data-ground-y="1">'+art('species-pap','sprite',false,{decorative:true})+'</div>'+
   '<div class="cast-figure cast-por" data-ground-y="1">'+art('species-por','sprite',false,{decorative:true})+'</div>'+
   '<div class="cast-figure cast-mel" data-ground-y="1">'+art('species-mel','sprite',false,{decorative:true})+'</div>'+
  '</div>'+
  '<div class="stage-layer layer-hud title-hud">'+
   '<div class="title-top-controls">'+
    getFullscreenButtonMarkup('title')+
    '<div class="fs-recommend-note" aria-live="polite">'+L('✦ 全画面モードでのプレイを推奨','✦ Fullscreen Mode Recommended','✦ Modo pantalla completa recomendado','✦ Recomendado jogar em tela cheia','✦ 建議以全螢幕模式遊玩','✦ 전체 화면 모드로 플레이를 권장합니다')+'</div>'+
    '<button type="button" class="btn brass-btn title-lang-btn" data-act="setLang" data-arg="'+nextLang+'" aria-label="言語 / Language / Idioma / 語言 / 언어" title="言語 / Language / Idioma / 語言 / 언어">'+langCycleLabel+'</button>'+
    getTitleInstallButtonMarkup()+
   '</div>'+
   '<div class="title-frame">'+filigreeCorners()+
    '<div class="title-crest" aria-hidden="true">'+svgIcon('key','ico ico-crest')+'</div>'+
    '<div class="title-eyebrow">YUMEIRO TOY LAB</div>'+
    (curLang==='zh-TW'
     ?'<h1 class="title-zh-heading">夢色<br>玩具工房</h1>'
     :curLang==='ko-KR'
      ?'<h1 class="title-ko-heading">꿈빛<br>토이랩</h1>'
      :!isJa()
       ?'<h1 class="title-en-heading">Yumeiro<br>Toy Lab</h1>'
       :(isFinal('ui-title-logo')?'<h1 class="sr-only">ゆめいろトイラボ</h1><div class="title-logo-slot">'+art('ui-title-logo','sprite title-logo-art',false,{decorative:false})+'</div>':'<h1>ゆめいろ<br>トイラボ</h1>'))+
    '<p class="title-tagline">'+L('眠ったおもちゃに、もう一度夢を。','Awaken forgotten toys, and let them dream again.','Despierta juguetes olvidados y déjalos volver a soñar.','Desperte brinquedos esquecidos e deixe-os sonhar outra vez.','為沉睡的玩具，再次點亮夢境。','잠든 장난감에게 다시 한 번 꿈을.')+'</p>'+
    '<div class="title-buttons">'+
     '<button type="button" class="btn jewel-cta jewel-gold" data-act="new" data-arg="">'+svgIcon('sparkles','ico')+'<span>'+L('はじめから','New Game','Nueva partida','Novo Jogo','從頭開始','처음부터')+'</span></button>'+
     '<button type="button" class="btn jewel-cta jewel-violet" data-act="continue" data-arg="" '+(!g?'disabled':'')+'>'+svgIcon('key','ico')+'<span>'+L('つづきから','Continue','Continuar','Continuar','繼續遊玩','이어하기')+'</span></button>'+
     (saveHint?'<div class="title-save-meta">'+saveHint+'</div>':'')+
     '<div class="title-sub-actions">'+
      '<button type="button" class="btn brass-btn" data-act="help" data-arg="">'+svgIcon('book','ico')+'<span>'+L('遊び方','How to Play','Cómo jugar','Como Jogar','遊玩說明','플레이 방법')+'</span></button>'+
      '<button type="button" class="btn brass-btn" data-act="settings" data-arg="">'+svgIcon('settings','ico')+'<span>'+L('設定','Settings','Ajustes','Configurações','設定','설정')+'</span></button>'+
     '</div>'+
    '</div>'+
   '</div>'+
   '<footer class="title-credit" aria-label="'+L('制作クレジット','Studio Credit','Créditos del estudio','Créditos do estúdio','製作資訊','제작 크레딧')+'">Ver.4.1 · © 2026 Tovrinea Studio</footer>'+
  '</div>'+
 '</main>';
}

/* ==========================================================================
   2. PROLOGUE / VISUAL NOVEL STAGE
   ========================================================================== */
function opening(){
 const [line,desc]=pick(lines,linesEn,linesEs,linesPtBr,linesZhTw,linesKoKr)[g.line];
 const dots=lines.map((_,i)=>'<span class="vn-dot'+(i===g.line?' is-active':i<g.line?' is-done':'')+'" aria-hidden="true"></span>').join('');
 return '<main class="vn-stage stage-root">'+
  '<div class="stage-layer layer-bg">'+art('event-opening','vn-still',false,{decorative:false,fallbackHtml:openingBackdropSvg(g.line)})+'</div>'+
  '<div class="stage-layer layer-env" aria-hidden="true"><span class="sparkle s1"></span><span class="sparkle s3"></span><span class="sparkle s5"></span></div>'+
  '<div class="stage-layer layer-hud vn-hud">'+
   '<header class="vn-topbar">'+
    '<div class="ritual-title-banner"><span class="ritual-kicker">'+L('Prologue','Prologue','Prólogo','Prólogo','序章','프롤로그')+'</span><h2>'+L('ひみつの研究所','The Secret Workshop','El taller secreto','A Oficina Secreta','秘密工房','비밀 공방')+'</h2></div>'+
    '<div class="row topbar-right-actions">'+getFullscreenButtonMarkup('bar')+'<button type="button" class="btn brass-btn vn-title-btn" data-act="title" data-arg="">'+svgIcon('title','ico')+'<span>'+L('タイトルへ','Title','Título','Título','返回標題','타이틀로')+'</span></button></div>'+
   '</header>'+
   '<section class="vn-dialogue ornate-panel">'+filigreeCorners()+
    '<div class="vn-portrait">'+art(g.line===2?'titi-smile':'titi-icon','ws-portrait-art',false,{decorative:true,fallbackHtml:'<span class="ws-portrait-crest">'+svgIcon('key','ico')+'</span>'})+'</div>'+
    '<div class="vn-text">'+
     '<div class="vn-speaker-ribbon">'+L('ティティ・メルレット','Titi Mellette','Titi Mellette','Titi Mellette','蒂蒂・梅蕾特','티티 멜레트')+'</div>'+
     '<p class="vn-line">'+line+'</p>'+
     '<p class="vn-narration">'+desc+'</p>'+
    '</div>'+
    '<div class="vn-controls">'+
     '<div class="vn-progress" aria-label="'+L('ページ '+(g.line+1)+' / '+lines.length,'Page '+(g.line+1)+' of '+lines.length,'Página '+(g.line+1)+' de '+lines.length,'Página '+(g.line+1)+' de '+lines.length,'第 '+(g.line+1)+' / '+lines.length+' 頁',(g.line+1)+' / '+lines.length+'페이지')+'">'+dots+'<span>'+(g.line+1)+' / '+lines.length+'</span></div>'+
     '<button type="button" class="btn jewel-cta jewel-gold vn-next-btn" data-act="next" data-arg=""><span>'+(g.line===2?L('玩具を選ぶ','Choose a Toy','Elegir juguete','Escolher brinquedo','選擇玩具','장난감 고르기'):L('次へ','Next','Siguiente','Próximo','下一頁','다음'))+'</span></button>'+
    '</div>'+
   '</section>'+
  '</div>'+
 '</main>';
}

/* ==========================================================================
   3. STARTER TOYMEL SELECTION (3 Tall Luminous Showcase Alcoves)
   ========================================================================== */
function starterScreen(){
 const details=pick({
  por:'暗い場所を照らす。魔力と知性が得意。',
  pap:'低い崖を越え、長い移動も助ける。体力と魅力が得意。',
  mel:'歌で野生のトイメルを安心させる。魅力と魔力が得意。'
 },{
  por:'Lights up dark paths. Excels in Magic and Intellect.',
  pap:'Glides over low ledges and eases long journeys. Excels in Vitality and Charm.',
  mel:'Soothes wild Toymel with gentle song. Excels in Charm and Magic.'
 },{
  por:'Ilumina caminos oscuros. Destaca en Magia e Intelecto.',
  pap:'Planea sobre desniveles bajos y aligera largos trayectos. Destaca en Vitalidad y Encanto.',
  mel:'Calma a los Toymel silvestres con su dulce canto. Destaca en Encanto y Magia.'
 },{
  por:'Ilumina caminhos escuros. Destaca-se em Magia e Intelecto.',
  pap:'Plana sobre degraus baixos e facilita longas jornadas. Destaca-se em Vitalidade e Encanto.',
  mel:'Acalma Toymel silvestres com seu canto suave. Destaca-se em Encanto e Magia.'
 },{
  por:'能照亮昏暗的道路。擅長魔力與知性。',
  pap:'能越過低矮的崖壁，也能減輕長途移動的負擔。擅長體力與魅力。',
  mel:'能用歌聲安撫野生托伊梅爾。擅長魅力與魔力。'
 },{
  por:'어두운 곳을 환하게 밝힙니다. 마력과 지성이 뛰어납니다.',
  pap:'낮은 절벽을 넘고 긴 이동을 도와줍니다. 체력과 매력이 뛰어납니다.',
  mel:'노래로 야생 토이멜을 안심시킵니다. 매력과 마력이 뛰어납니다.'
 });
 return '<main class="starter-stage stage-root">'+
  '<div class="stage-layer layer-bg">'+art('scene-lab','workshop-bg',false,{decorative:true,fallbackHtml:labBackdropSvg(0)})+'</div>'+
  '<div class="stage-layer layer-env starter-scrim" aria-hidden="true"></div>'+
  '<div class="stage-layer layer-hud starter-hud">'+
   '<header class="starter-topbar">'+
    '<div class="ritual-title-banner"><span class="ritual-kicker">'+L('First Partner','First Partner','Primer compañero','Primeiro Companheiro','第一位夥伴','첫 번째 동료')+'</span><h2>'+L('最初の眠った玩具を選ぶ','Choose Your First Sleeping Toy','Elige tu primer juguete dormido','Escolha Seu Primeiro Brinquedo Adormecido','選擇第一個沉睡的玩具','첫 번째 잠든 장난감 고르기')+'</h2></div>'+
    '<div class="row topbar-right-actions">'+getFullscreenButtonMarkup('bar')+'<button type="button" class="btn brass-btn" data-act="title" data-arg="">'+svgIcon('title','ico')+'<span>'+L('タイトル','Title','Título','Título','標題','타이틀')+'</span></button></div>'+
   '</header>'+
   '<p class="starter-subtitle">'+L('研究台に置く玩具を一つ選んでください。選ばなかった2つも森の修復後に仲間にできます。','Choose one toy to place on the research table. You can befriend the other two after restoring the forest.','Elige un juguete para colocar en la mesa de investigación. Podrás hacerte amigo de los otros dos tras restaurar el bosque.','Escolha um brinquedo para colocar na mesa de pesquisa. Você poderá fazer amizade com os outros dois após restaurar a floresta.','請選擇一個要放上研究台的玩具。未選擇的另外兩個，在修復森林後也能成為夥伴。','연구대에 올릴 장난감을 하나 선택하세요. 고르지 않은 둘도 숲을 복구한 뒤 동료로 맞이할 수 있습니다.')+'</p>'+
   '<div class="starter-alcoves">'+
    starters.map(id=>{
     const s=species[id],t=toys[s.toy];
     return '<article class="starter-card ornate-panel">'+filigreeCorners()+
      '<div class="starter-showcase">'+
       '<span class="starter-halo" aria-hidden="true"></span>'+
       art('species-'+id,'sprite starter-sprite',false,{decorative:false})+
       '<span class="starter-origin-chip">'+art('toy-'+t.id,'sprite starter-toy-mini',false,{decorative:true})+'<span>'+toyName(t.id)+'</span></span>'+
      '</div>'+
      '<div class="starter-info">'+
       '<h3>'+spName(id)+'</h3>'+
       speciesMeta(s)+
       '<p class="starter-desc">'+details[id]+'</p>'+
       statline(s.base)+
       button(L('この玩具を調べる','Inspect This Toy','Examinar juguete','Examinar brinquedo','調查這個玩具','이 장난감 살펴보기'),'pick',id,'jewel-cta jewel-gold starter-pick-btn')+
      '</div>'+
     '</article>';
    }).join('')+
   '</div>'+
  '</div>'+
 '</main>';
}

/* ==========================================================================
   SHARED SUB-SCREEN WORKSHOP SHELL
   ========================================================================== */
function shell(content,sceneId=''){
 const unclaimed=missions.filter(m=>!g.claimed.includes(m.id)&&game.missionProgress(g,m)>=m.n).length;
 const side=nav.map(([id,_ch,label,lock])=>'<button class="tab '+(id===screen?'active':'')+'" data-act="nav" data-arg="'+id+'" '+(id===screen?'aria-current="page"':'')+'>' +'<span class="nav-ico" aria-hidden="true">'+(id==='story'?facilityIcon('story','ico','book'):svgIcon(id,'ico'))+'</span><span>'+navLabel(id,label)+'</span>'+(id==='quest'&&unclaimed?'<small class="nav-badge" aria-label="'+L('受け取れる報酬','Claimable Rewards','Recompensas disponibles','Recompensas disponíveis','可領取的獎勵','받을 수 있는 보상')+'">'+unclaimed+'</small>':'')+(lock>game.rank(g)?'<small class="nav-lock">R'+lock+'</small>':'')+'</button>');
 const bgHook=sceneId?optionalArt(sceneId,'shell-scene-bg'):'';
 return '<div class="shell">'+
  '<header class="bar">'+
   '<button type="button" class="brand" data-act="nav" data-arg="lab"><span class="brand-crest" aria-hidden="true">'+svgIcon('lab','ico')+'</span><span><strong>'+L('ゆめいろトイラボ','Yumeiro Toy Lab','Yumeiro Toy Lab','Yumeiro Toy Lab','夢色玩具工房','꿈빛 토이랩')+'</strong><small>YUMEIRO TOY LAB</small></span></button>'+
   '<div class="bar-hud"><span class="hud-chip">'+svgIcon('star','ico')+L('研究ランク ','Rank ','Rango ','Nível ','研究等級 ','연구 랭크 ')+'<b>'+game.rank(g)+'</b></span><span class="hud-chip">'+phaseIcon(game.phase(g))+dayPhaseText()+'</span><span class="hud-chip">'+svgIcon('gem','ico')+L('研究 ','Research ','Inv. ','Pesq. ','研究 ','연구 ')+'<b>'+g.rp+'</b> pt</span></div>'+
   '<div class="row bar-actions">'+getFullscreenButtonMarkup('bar')+'<button type="button" class="icon-circle-btn" data-act="settings" data-arg="" title="'+L('設定','Settings','Ajustes','Configurações','設定','설정')+'" aria-label="'+L('設定','Settings','Ajustes','Configurações','設定','설정')+'">'+svgIcon('settings','ico')+'</button><button type="button" class="icon-circle-btn" data-act="title" data-arg="" title="'+L('タイトルへ','Title Screen','Pantalla de título','Tela de Título','返回標題','타이틀로')+'" aria-label="'+L('タイトルへ','Title Screen','Pantalla de título','Tela de Título','返回標題','타이틀로')+'">'+svgIcon('title','ico')+'</button></div>'+
  '</header>'+
  '<div class="shell-body">'+
   '<aside class="side"><small>'+L('研究所の設備','Workshop','Taller','Oficina','工房設施','공방 시설')+'</small><nav aria-label="'+L('研究所の設備','Workshop Navigation','Navegación del taller','Navegação da oficina','工房選單','공방 메뉴')+'">'+side.slice(0,8).join('')+'<hr>'+side.slice(8).join('')+'</nav></aside>'+
   '<main class="view view--'+(screen==='map'&&g.trip?'trip':screen)+'">'+bgHook+content+'</main>'+
  '</div>'+
 '</div>';
}

function labLeaderHtml(leader,petTapAct){
 const lName=petName(leader);
 return '<button type="button" class="workshop-actor actor-leader belljar-display'+(isFinal('fg-lab-belljar')?' has-belljar-img':'')+'" data-act="'+petTapAct+'" data-arg="'+leader.uid+'" data-sim-uid="'+leader.uid+'" data-actor="party-0" data-ground-y="1" style="--actor-x:52%;--actor-y:52%;--actor-z:3" title="'+escape(lName)+(settings.simEnabled?L('に呼びかける',' — Say hello',' — Saludar',' — Cumprimentar',' — 呼喚打招呼',' — 말 걸기'):L('の詳細を見る',' — View details',' — Ver detalles',' — Ver detalhes',' — 查看詳情',' — 자세히 보기'))+'">'+
  '<span class="belljar-halo" aria-hidden="true"></span>'+
  (isFinal('fg-lab-belljar')?optionalArt('fg-lab-belljar','belljar-img-back'):'')+
  art(species[leader.id].assetId,'sprite leader-sprite sim-anim-sprite',false,{decorative:true})+
  (isFinal('fg-lab-belljar')?optionalArt('fg-lab-belljar','belljar-img-overlay'):'<span class="belljar-glass" aria-hidden="true"></span><span class="belljar-base" aria-hidden="true"></span>')+
  (settings.simEnabled?'<span class="sim-emotion-badge" aria-hidden="true">✦</span>':'')+
  '<span class="actor-nameplate">'+escape(lName)+' <small>Lv.'+game.level(leader)+'</small></span>'+
 '</button>';
}
function labCompanionHtml(p,idx,petTapAct){
 const pName=petName(p);
 const fallbackPos=['--actor-x:68%;--actor-y:69%;--actor-z:14','--actor-x:36%;--actor-y:71%;--actor-z:15','--actor-x:60%;--actor-y:74%;--actor-z:16','--actor-x:28%;--actor-y:72%;--actor-z:15'][idx]||'--actor-x:50%;--actor-y:72%;--actor-z:14';
 return '<button type="button" class="workshop-actor actor-companion sim-roamer" data-act="'+petTapAct+'" data-arg="'+p.uid+'" data-sim-uid="'+p.uid+'" data-actor="party-'+(idx+1)+'" data-ground-y="1" style="'+fallbackPos+'" title="'+escape(pName)+(settings.simEnabled?L('に呼びかける',' — Say hello',' — Saludar',' — Cumprimentar',' — 呼喚打招呼',' — 말 걸기'):L('の詳細を見る',' — View details',' — Ver detalles',' — Ver detalhes',' — 查看詳情',' — 자세히 보기'))+'">'+
  art(species[p.id].assetId,'sprite companion-sprite sim-anim-sprite',false,{decorative:true})+
  '<span class="actor-shadow" aria-hidden="true"></span>'+
  (settings.simEnabled?'<span class="sim-emotion-badge" aria-hidden="true">✦</span>':'')+
  '<span class="actor-nameplate">'+escape(pName)+'</span>'+
 '</button>';
}
function syncLabResidentNodes(){
 if(!g||screen!=='lab'||awakenAnim||!settings.simEnabled)return;
 const actorLayer=app.querySelector('.workshop-actors');
 if(!actorLayer)return;
 let liveAgents=[];
 try{liveAgents=sim.getLabResidents?.()||[];}catch{return;}
 const activePets=liveAgents.map(a=>g.pets.find(p=>p.uid===a.uid)).filter(Boolean);
 if(!activePets.length)return;
 const activeUidSet=new Set(activePets.map(p=>p.uid));
 const petTapAct=settings.simEnabled?'greetLabPet':'inspectPet';

 const existingByUid=new Map();
 const existingNodes=[...actorLayer.querySelectorAll('[data-sim-uid]')];
 for(const node of existingNodes){
  const uid=Number(node.getAttribute?.('data-sim-uid')??node.dataset?.simUid);
  if(!activeUidSet.has(uid)||existingByUid.has(uid)){
   node.remove();
  }else{
   existingByUid.set(uid,node);
  }
 }

 const createNodeFromHtml=html=>{
  const wrap=document.createElement('div');
  wrap.innerHTML=html;
  return wrap.firstElementChild;
 };
 activePets.forEach((p,idx)=>{
  const isLeader=p.uid===g.party?.[0]||idx===0;
  const existing=existingByUid.get(p.uid);
  if(existing){
   const wasLeader=existing.classList?.contains('actor-leader');
   if(Boolean(wasLeader)===isLeader){
    existing.dataset.actor='party-'+idx;
    existing.dataset.act=petTapAct;
    existing.dataset.arg=String(p.uid);
    return;
   }
   existing.remove();
  }
  const html=isLeader?labLeaderHtml(p,petTapAct):labCompanionHtml(p,idx-1,petTapAct);
  const node=createNodeFromHtml(html);
  if(node)actorLayer.appendChild(node);
 });

 if(labInteraction&&!activeUidSet.has(labInteraction.uid)){
  labInteraction=null;
  sim.setObservedLabPet?.(null);
  const card=app.querySelector('.ws-note-card');
  if(card){
   const w=card.querySelector('.ws-whisper');
   const defaultLine=g.done.includes(5)
    ?L('戻ってきた夢を、図鑑にもっと集めよう。','Let’s record even more of the returned dreams in our Grimoire.','Registremos aún más sueños recuperados en nuestro Grimorio.','Vamos registrar ainda mais sonhos recuperados no nosso Grimório.','把找回的夢，更多地收錄進圖鑑裡吧。','되찾은 꿈들을 도감에 더 많이 기록해 보자.')
    :g.done.length
     ?L('次の場所にも、眠っている玩具が待ってるよ。','More sleeping toys are waiting in the next region.','Más juguetes dormidos nos esperan en la siguiente región.','Mais brinquedos adormecidos esperam na próxima região.','在下一個地方，還有沉睡的玩具在等著我們呢。','다음 지역에도 잠든 장난감들이 기다리고 있어.')
     :L('最初はこんぺいとうの森へ。今日はどんな夢に会えるかな？','First, let’s head to Konpeito Forest. What kind of dream will we meet today?','Primero, vayamos al Bosque Konpeito. ¿Qué sueño conoceremos hoy?','Primeiro, vamos à Floresta Konpeito. Que sonho vamos encontrar hoje?','先去金平糖之森吧。今天會遇見什麼樣的夢呢？','먼저 별사탕 숲으로 가자. 오늘은 어떤 꿈을 만날 수 있을까?');
   if(w)w.innerHTML='<b>'+L('ティティ','Titi','Titi','Titi','蒂蒂','티티')+'</b>'+(!isCjk()?': “'+defaultLine+'”':'「'+defaultLine+'」');
   card.querySelector('.ws-sim-actions')?.remove();
  }
 }

 const rotBtn=app.querySelector('.ws-rotate-btn');
 if(rotBtn){
  const benchCount=Math.max(0,g.pets.length-activePets.length);
  rotBtn.textContent=L(
   '工房の仲間を交代（控え'+benchCount+'体）',
   'Rotate Workshop Companions ('+benchCount+' waiting)',
   'Rotar compañeros del taller ('+benchCount+' en espera)',
   'Revezar companheiros da oficina ('+benchCount+' aguardando)',
   '輪換工房夥伴（待命 '+benchCount+' 隻）',
   '공방 동료 교대 (대기 '+benchCount+'마리)'
  );
 }

 try{sim.syncLabDOMNow?.(settings.reduce);}catch(err){console.error('[sim.syncLabDOMNow]',err);}
}

/* ==========================================================================
   4. LIVING MAGICAL WORKSHOP HOME (lab)
   ========================================================================== */
function lab(){
 const currentRank=game.rank(g), currentPhase=game.phase(g);
 const nextRankRp=currentRank>=6?180:currentRank*30;
 const rankPct=currentRank>=6?100:Math.min(100,Math.round(((g.rp%30)/30)*100));
 const upcoming=missions.find(m=>!g.claimed.includes(m.id)&&game.missionProgress(g,m)>=m.n)??missions.find(m=>!g.claimed.includes(m.id));
 const upcomingLoc=upcoming?locMission(upcoming):null;
 const unclaimed=missions.filter(m=>!g.claimed.includes(m.id)&&game.missionProgress(g,m)>=m.n).length;
 const unfixedCount=g.toys.filter(t=>!t.fixed).length;
 const fixedCount=g.toys.filter(t=>t.fixed).length;
 const partyPets=g.party.map(uid=>g.pets.find(p=>p.uid===uid)).filter(Boolean);
 const leader=partyPets[0];
 let residents=partyPets.slice(1);
 if(settings.simEnabled){
  try{
   residents=(sim.getLabResidents?.()||[]).slice(1).map(a=>g.pets.find(p=>p.uid===a.uid)).filter(Boolean);
  }catch{residents=partyPets.slice(1);}
 }
 const workshopLine=labInteraction?.line||(g.done.includes(5)
  ?L('戻ってきた夢を、図鑑にもっと集めよう。','Let’s record even more of the returned dreams in our Grimoire.','Registremos aún más sueños recuperados en nuestro Grimorio.','Vamos registrar ainda mais sonhos recuperados no nosso Grimório.','把找回的夢，更多地收錄進圖鑑裡吧。','되찾은 꿈들을 도감에 더 많이 기록해 보자.')
  :g.done.length
   ?L('次の場所にも、眠っている玩具が待ってるよ。','More sleeping toys are waiting in the next region.','Más juguetes dormidos nos esperan en la siguiente región.','Mais brinquedos adormecidos esperam na próxima região.','在下一個地方，還有沉睡的玩具在等著我們呢。','다음 지역에도 잠든 장난감들이 기다리고 있어.')
   :L('最初はこんぺいとうの森へ。今日はどんな夢に会えるかな？','First, let’s head to Konpeito Forest. What kind of dream will we meet today?','Primero, vayamos al Bosque Konpeito. ¿Qué sueño conoceremos hoy?','Primeiro, vamos à Floresta Konpeito. Que sonho vamos encontrar hoje?','先去金平糖之森吧。今天會遇見什麼樣的夢呢？','먼저 별사탕 숲으로 가자. 오늘은 어떤 꿈을 만날 수 있을까?'));
 const petTapAct=settings.simEnabled?'greetLabPet':'inspectPet';
 const dockItems=[
  {id:'map',label:L('探索','Explore','Explorar','Explorar','探索','탐색'),primary:true,badge:''},
  {id:'pets',label:L('トイメル','Toymel','Toymel','Toymel','托伊梅爾','토이멜'),badge:g.party.length+'/3'},
  {id:'repair',label:L('玩具修復','Restore','Restaurar','Restaurar','玩具修復','복원'),badge:unfixedCount?String(unfixedCount):''},
  {id:'awaken',label:L('覚醒','Awaken','Despertar','Despertar','覺醒','각성'),glow:fixedCount>0,badge:fixedCount?String(fixedCount):''},
  {id:'craft',label:L('素材加工','Craft','Forjar','Criar','素材加工','가공'),badge:''},
  {id:'evolve',label:L('進化','Evolve','Evolución','Evoluir','進化','진화'),lock:2},
  {id:'fusion',label:L('夢融合','Fusion','Fusión','Fusão','夢融合','꿈 융합'),lock:4},
  {id:'book',label:L('研究図鑑','Grimoire','Grimorio','Grimório','研究圖鑑','도감'),badge:g.catalog.species.length+'/32'}
 ];
 const v33Open=isPostGameUnlocked(g);
 const v33ClaimCount=v33Open?evaluateAllResearchTasks(g,{simStory:sim.story,simEnabled:settings.simEnabled}).filter(t=>t.status==='claimable').length:0;
 const v33ObsPhenCount=scanObservablePhenomena(g,{simStory:sim.story,simEnabled:settings.simEnabled,activePhenomena:getAllActivePhenomena()}).filter(o=>!o.alreadyObserved).length;
 const storyRailBadge=(v33ClaimCount+v33ObsPhenCount)>0?String(v33ClaimCount+v33ObsPhenCount):'';
 const railItems=[
  {act:'nav',arg:'story',ico:'story',fallbackIco:'book',label:L('物語・日誌','Journal','Diario','Diário','故事・日誌','이야기·일지'),badge:storyRailBadge,highlight:v33ClaimCount>0},
  {act:'nav',arg:'quest',ico:'quest',label:L('研究課題','Requests','Encargos','Pedidos','研究課題','연구 과제'),badge:unclaimed?String(unclaimed):'',highlight:unclaimed>0},
  {act:'nav',arg:'contest',ico:'contest',label:L('コンテスト','Contest','Concurso','Concurso','大賽','콘테스트'),lock:3},
  {act:'nav',arg:'bag',ico:'bag',label:L('持ち物','Satchel','Bolsa','Bolsa','隨身物品','소지품')},
  {act:'restLab',arg:'',ico:'rest',label:L('休息する','Rest','Descansar','Descansar','休息','휴식하기')}
 ];
 const storyObj=getCurrentStoryObjective(g);
 cachedLifeCandidates=getAvailableLifeStories(storyEngine,{screen:'lab',maxTotal:8});
 const ambientNote=getAmbientWorkshopNote(storyEngine);
 const labLifeHtml=renderLabLifeNotice(cachedLifeCandidates,ambientNote);
 const equippedTitle=getEquippedTitleLabel(g);
 const useNightLabArt=currentPhase===2&&isFinal('scene-lab-night')&&!failedArt.has('scene-lab-night');
 const useEveningLabArt=currentPhase===1&&isFinal('scene-lab-evening')&&!failedArt.has('scene-lab-evening');
 const labBgId=useNightLabArt?'scene-lab-night':useEveningLabArt?'scene-lab-evening':'scene-lab';
 return '<main class="workshop-stage stage-root'+(useNightLabArt?' is-night-art':'')+(useEveningLabArt?' is-evening-art':'')+'" data-phase="'+currentPhase+'">'+
  '<div class="stage-layer layer-bg">'+art(labBgId,'workshop-bg',false,{decorative:true,fallbackHtml:labBackdropSvg(currentPhase)})+'</div>'+
  '<div class="stage-layer layer-env workshop-env" aria-hidden="true">'+(settings.simEnabled?'<canvas class="sim-fx-canvas" width="960" height="540"></canvas>':'')+'<span class="sparkle s1"></span><span class="sparkle s2"></span><span class="sparkle s3"></span><span class="sparkle s4"></span></div>'+
  '<div class="stage-layer layer-actor workshop-actors" data-walkable-area="workbench">'+
   '<div class="workshop-actor actor-titi" data-actor="titi" data-ground-y="1" style="--actor-x:22.5%;--actor-y:69%;--actor-z:2">'+
    art(unclaimed>0?'titi-smile':'titi','sprite titi-figure',false,{decorative:true,fallbackHtml:'<span class="titi-emblem" aria-hidden="true">'+svgIcon('key','ico')+'<span>Titi</span></span>'})+
   '</div>'+
   (leader?labLeaderHtml(leader,petTapAct):'')+
   residents.map((p,idx)=>labCompanionHtml(p,idx,petTapAct)).join('')+
  '</div>'+
  '<div class="stage-layer layer-fg" aria-hidden="true">'+optionalArt('fg-lab-lantern','fg-lantern-layer')+'</div>'+
  '<div class="stage-layer layer-hud workshop-hud">'+
   '<header class="ws-topbar">'+
    '<div class="ws-profile"'+(equippedTitle?' title="'+L('称号：','Title: ','Título: ','Título: ','稱號：','칭호: ')+escape(equippedTitle)+'"':'')+'>'+
     '<div class="ws-portrait">'+art('titi-icon','ws-portrait-art',false,{decorative:true,fallbackHtml:'<span class="ws-portrait-crest">'+svgIcon('sparkles','ico')+'</span>'})+'</div>'+
     '<div class="ws-rank-box'+(equippedTitle?' has-title':'')+'">'+
      '<div class="ws-rank-row"><strong>'+L('研究ランク ','Research Rank ','Rango Inv. ','Nível Pesq. ','研究等級 ','연구 랭크 ')+currentRank+'</strong><span>'+g.rp+' / '+nextRankRp+' pt</span></div>'+
      '<div class="ws-rank-bar" aria-hidden="true"><i style="width:'+rankPct+'%"></i></div>'+
      (equippedTitle?'<div class="ws-title-emblem" aria-label="'+L('装備中の称号','Equipped Title','Título equipado','Título equipado','裝備中的稱號','장착 중인 칭호')+'"><span class="ws-title-star" aria-hidden="true">✦</span><span>'+escape(equippedTitle)+'</span></div>':'')+
     '</div>'+
    '</div>'+
    '<div class="ws-capsules">'+
     '<div class="hud-capsule"><span class="hud-gem">'+phaseIcon(currentPhase)+'</span><span class="hud-val">'+dayPhaseText()+'</span></div>'+
     '<div class="hud-capsule"><span class="hud-gem">'+svgIcon('gem','ico')+'</span><span class="hud-val">'+L('研究 ','RP ','PI ','PP ','研究 ','연구 ')+'<b>'+g.rp+'</b> pt</span></div>'+
     '<div class="hud-capsule"><span class="hud-gem">'+svgIcon('book','ico')+'</span><span class="hud-val">'+L('図鑑 ','Grimoire ','Grimorio ','Grimório ','圖鑑 ','도감 ')+'<b>'+g.catalog.species.length+'</b>/32</span></div>'+
    '</div>'+
    '<div class="ws-top-actions">'+
     getFullscreenButtonMarkup('bar')+
     '<button type="button" class="icon-circle-btn" data-act="settings" data-arg="" title="'+L('設定','Settings','Ajustes','Configurações','設定','설정')+'" aria-label="'+L('設定','Settings','Ajustes','Configurações','設定','설정')+'">'+svgIcon('settings','ico')+'</button>'+
     '<button type="button" class="icon-circle-btn" data-act="title" data-arg="" title="'+L('タイトルへ','Title Screen','Pantalla de título','Tela de Título','返回標題','타이틀로')+'" aria-label="'+L('タイトルへ','Title Screen','Pantalla de título','Tela de Título','返回標題','타이틀로')+'">'+svgIcon('title','ico')+'</button>'+
    '</div>'+
   '</header>'+
   '<aside class="ws-left-rail" aria-label="'+L('研究所メニュー','Workshop Menu','Menú del taller','Menu da oficina','工房選單','공방 메뉴')+'">'+
    railItems.map(item=>{
     const locked=item.lock&&item.lock>currentRank;
     return '<button type="button" class="rail-btn'+(item.highlight?' is-highlight':'')+(locked?' is-locked':'')+'" data-act="'+item.act+'" data-arg="'+item.arg+'" title="'+item.label+'">'+
      '<span class="rail-ico">'+facilityIcon(item.ico,'ico',item.fallbackIco||item.ico)+'</span>'+
      '<span class="rail-label">'+item.label+'</span>'+
      (item.badge?'<span class="rail-badge">'+item.badge+'</span>':'')+
      (locked?'<span class="rail-lock">R'+item.lock+'</span>':'')+
     '</button>';
    }).join('')+
   '</aside>'+
   '<aside class="ws-note-card" aria-label="'+L('研究所のメモ','Workshop Notes','Notas del taller','Notas da oficina','工房筆記','공방 메모')+'">'+
    '<button type="button" class="ws-story-link" data-act="nav" data-arg="story" title="'+L('研究日誌・物語回想を開く','Open Research Journal & Story Replay','Abrir Diario y repetición de historia','Abrir Diário e replay da história','開啟研究日誌與故事回顧','연구 일지·이야기 회상 열기')+'"><span class="ws-story-chapter">'+escape(storyObj.chapter.code)+'</span><span class="ws-story-goal">'+escape(storyObj.label)+'</span></button>'+
    '<p class="ws-whisper"><b>'+(labInteraction?escape(labInteraction.petName):L('ティティ','Titi','Titi','Titi','蒂蒂','티티'))+'</b>'+(labInteraction?(!isCjk()?': ':'　')+escape(labInteraction.line):(!isCjk()?': “'+workshopLine+'”':'「'+workshopLine+'」'))+'</p>'+
    (labInteraction?'<div class="ws-sim-actions"><small class="ws-sim-state">'+escape(labInteraction.actionLabel)+'</small><button type="button" class="ws-sim-detail-btn" data-act="inspectPet" data-arg="'+labInteraction.uid+'">'+L('詳細・思い出','Profile & Memories','Perfil y recuerdos','Perfil e memórias','詳情・回憶','상세·추억')+'</button></div>':'')+
    labLifeHtml+
    (settings.simEnabled?'<div class="sim-phenomenon-pill" hidden></div>':'')+
    (settings.simEnabled&&g.pets.length>5?'<div class="ws-rotate-row"><button type="button" class="ws-rotate-btn" data-act="rotateLab" data-arg="" title="'+L('控えのトイメルと工房の仲間を安全に交代します','Gently rotate waiting companions into the workshop','Rota con cuidado a los compañeros en espera hacia el taller','Revezar com carinho os companheiros em espera na oficina','讓待命的托伊梅爾與工房裡的夥伴安全輪換','대기 중인 토이멜과 공방 동료를 안전하게 교대합니다')+'">'+L('工房の仲間を交代（控え'+(g.pets.length-Math.min(5,g.pets.length))+'体）','Rotate Workshop Companions ('+(g.pets.length-Math.min(5,g.pets.length))+' waiting)','Rotar compañeros del taller ('+(g.pets.length-Math.min(5,g.pets.length))+' en espera)','Revezar companheiros da oficina ('+(g.pets.length-Math.min(5,g.pets.length))+' aguardando)','輪換工房夥伴（待命 '+(g.pets.length-Math.min(5,g.pets.length))+' 隻）','공방 동료 교대 (대기 '+(g.pets.length-Math.min(5,g.pets.length))+'마리)')+'</button></div>':'')+
    (upcomingLoc?'<button type="button" class="ws-quest-link" data-act="nav" data-arg="quest"><span class="ws-quest-kicker">'+(unclaimed?L('報酬受取可','Reward Ready','Recompensa lista','Recompensa pronta','可領取獎勵','보상 수령 가능'):L('次の研究課題','Next Request','Siguiente encargo','Próximo pedido','下一個研究課題','다음 연구 과제'))+'</span><span class="ws-quest-title">'+upcomingLoc.title+'</span><span class="ws-quest-prog">'+game.missionProgress(g,upcoming)+' / '+upcoming.n+'</span></button>':'<div class="ws-quest-done">'+L('現在の研究課題をすべて達成しました','All current research requests completed','Has completado todos los encargos actuales','Todos os pedidos de pesquisa atuais foram concluídos','目前的研究課題已全數完成','현재 연구 과제를 모두 달성했습니다')+'</div>')+
   '</aside>'+
   '<nav class="ws-bottom-dock" aria-label="'+L('研究所の施設','Workshop Stations','Estaciones del taller','Estações da oficina','工房設施','공방 시설')+'">'+
    dockItems.map(item=>{
     const locked=item.lock&&item.lock>currentRank;
     return '<button type="button" class="medallion-btn'+(item.primary?' is-primary':'')+(item.glow?' is-glow':'')+(locked?' is-locked':'')+'" data-act="nav" data-arg="'+item.id+'">'+
      '<span class="medallion-disc">'+
       '<span class="medallion-star" aria-hidden="true">✦</span>'+
       facilityIcon(item.id,'ico medallion-ico')+
       (item.badge?'<span class="medallion-badge">'+item.badge+'</span>':'')+
       (locked?'<span class="medallion-lock">R'+item.lock+'</span>':'')+
      '</span>'+
      '<span class="medallion-ribbon">'+item.label+'</span>'+
     '</button>';
    }).join('')+
   '</nav>'+
  '</div>'+
 '</main>';
}

/* ==========================================================================
   5. ANTIQUE TOY REPAIR WORKBENCH (repairScreen)
   ========================================================================== */
function repairScreen(tutorial=false){
 const list=g.toys;
 const header=heading(
  L('玩具修復','Toy Restoration','Restauración de juguetes','Restauração de Brinquedos','玩具修復','장난감 복원'),
  tutorial
   ?L('「まずは傷を直そう。必要な素材は研究台にあるよ。」','"Let’s mend the damage first. The materials we need are right here on the bench."','«Reparemos primero los daños. Los materiales que necesitamos están sobre la mesa.»','"Vamos consertar os danos primeiro. Os materiais necessários já estão na bancada."','「先來修好傷痕吧。需要的素材都放在研究台上了喔。」','"우선 상처부터 고쳐 보자. 필요한 소재는 연구대에 다 있어."')
   :L('持ち帰った原型玩具を修復台で整え、夢を宿せる状態にします。','Mend sleeping prototype toys at the workbench so they can hold dreamlight again.','Repara los juguetes prototipo dormidos en el banco de trabajo para que vuelvan a albergar luz onírica.','Conserte os brinquedos protótipo adormecidos na bancada para que voltem a guardar a luz dos sonhos.','在修復台細心整理帶回的原型玩具，讓它們恢復能寄宿夢境的狀態。','가져온 원형 장난감을 복원대에서 손질해 꿈을 품을 수 있는 상태로 만듭니다.'),
  '<span class="hud-chip">'+svgIcon('repair','ico')+L('所持玩具 ','Toys Held ','Juguetes ','Brinquedos ','持有玩具 ','보유 장난감 ')+'<b>'+list.length+'</b>'+L(' 個','','','',' 個','개')+'</span>'
 );
 const body=list.length?'<div class="workbench-grid">'+list.map(t=>{
  const a=locToy(t.id);
  return '<article class="workbench-card ornate-panel'+(t.fixed?' is-fixed':' is-damaged')+'">'+filigreeCorners()+
   '<div class="workbench-stage-pad'+(isFinal('scene-workbench')?' has-scene-workbench':'')+'">'+
    '<span class="workbench-halo" aria-hidden="true"></span>'+
    art(a.assetId,'sprite workbench-toy-sprite '+(t.fixed?'toy-fixed':'toy-damaged'),false,{lazy:!tutorial})+
    '<span class="workbench-state-tag '+(t.fixed?'is-fixed':'is-damaged')+'">'+(t.fixed?L('修復済み','Restored','Restaurado','Restaurado','已修復','복원 완료'):L('要修復','Needs Repair','Por reparar','Precisa conserto','待修復','복원 필요'))+'</span>'+
   '</div>'+
   '<div class="workbench-body">'+
    '<div class="workbench-head"><small>'+a.family+' · '+L('適性 ','Affinity: ','Afinidad: ','Afinidade: ','適性 ','적성: ')+a.tendency+'</small><h3>'+a.name+'</h3></div>'+
    (t.fixed
     ?'<p class="mint workbench-ready-note">'+L('魔法研究台に置いて覚醒できます。','Ready to place on the Awakening Table.','Listo para colocar en la Mesa de Despertar.','Pronto para colocar na Mesa de Despertar.','可以放上魔法研究台進行覺醒了。','마법 연구대에 올려 각성시킬 수 있습니다.')+'</p>'+button(svgIcon('awaken','ico')+'<span>'+L('覚醒台に置く','Place on Table','Llevar a la mesa','Colocar na mesa','放上覺醒台','각성대에 올리기')+'</span>','toAwake',t.uid,'violet workbench-btn')
     :'<div class="workbench-cost-label">'+L('修復に使う道具・素材','Restoration Materials','Materiales de restauración','Materiais de restauração','修復所需道具・素材','복원에 필요한 도구·소재')+'</div>'+cost(a.repair)+button(svgIcon('repair','ico')+'<span>'+L('素材を使って修復','Restore Toy','Restaurar juguete','Restaurar brinquedo','使用素材進行修復','소재를 사용해 복원')+'</span>','repair',t.uid,'primary workbench-btn',!game.has(g,a.repair)))+
   '</div>'+
  '</article>';
 }).join('')+'</div>':none(L('原型玩具がありません。探索の宝箱や玩具発見地点を調べましょう。','No prototype toys in storage. Search chests and toy sites during expeditions.','No hay juguetes prototipo guardados. Busca cofres y hallazgos de juguetes al explorar.','Não há brinquedos protótipo guardados. Procure baús e pontos de brinquedos durante as expedições.','沒有原型玩具。去探索中的寶箱或玩具發現地點找找看吧。','원형 장난감이 없습니다. 탐색 중 보물상자나 장난감 발견 지점을 살펴보세요.'));
 return header+body;
}

/* ==========================================================================
   6. AWAKENING RITUAL TABLE (awakenScreen) + SKIPPABLE PHASED CINEMATIC
   ========================================================================== */
function awakenScreen(tutorial=false){
 const repaired=g.toys.filter(t=>t.fixed);
 const item=repaired.find(t=>String(t.uid)===selection)??repaired[0];
 const backBtn=tutorial
  ?'<button type="button" class="icon-circle-btn ritual-back-btn" data-act="title" data-arg="" title="'+L('タイトルへ','Title Screen','Pantalla de título','Tela de Título','返回標題','타이틀로')+'" aria-label="'+L('タイトルへ','Title Screen','Pantalla de título','Tela de Título','返回標題','타이틀로')+'">'+svgIcon('back','ico')+'</button>'
  :'<button type="button" class="icon-circle-btn ritual-back-btn" data-act="nav" data-arg="lab" title="'+L('研究所へ戻る','Back to Workshop','Volver al taller','Voltar à oficina','返回工房','공방으로 돌아가기')+'" aria-label="'+L('研究所へ戻る','Back to Workshop','Volver al taller','Voltar à oficina','返回工房','공방으로 돌아가기')+'">'+svgIcon('back','ico')+'</button>';
 const topHeader='<header class="ritual-topbar">'+
  '<div class="ritual-title-cluster">'+backBtn+'<div class="ritual-title-banner"><span class="ritual-kicker">'+L('Awakening Ritual','Awakening Ritual','Ritual de Despertar','Ritual de Despertar','覺醒儀式','각성 의식')+'</span><h2>'+L('魔法の研究台・覚醒','Magic Table · Awakening','Mesa Mágica · Despertar','Mesa Mágica · Despertar','魔法研究台・覺醒','마법 연구대 · 각성')+'</h2></div></div>'+
  '<div class="ritual-top-tools">'+
   '<span class="hud-chip">'+phaseIcon(game.phase(g))+dayPhaseText()+'</span>'+
   (!tutorial?'<button type="button" class="btn brass-btn ritual-mini-btn" data-act="restLab" data-arg="">'+svgIcon('rest','ico')+'<span>'+L('休息','Rest','Descansar','Descansar','休息','휴식')+'</span></button>':'')+
   getFullscreenButtonMarkup('bar')+
   '<button type="button" class="icon-circle-btn" data-act="settings" data-arg="" title="'+L('設定','Settings','Ajustes','Configurações','設定','설정')+'" aria-label="'+L('設定','Settings','Ajustes','Configurações','設定','설정')+'">'+svgIcon('settings','ico')+'</button>'+
  '</div>'+
 '</header>';
 if(!item){
  return '<main class="ritual-stage stage-root">'+
   '<div class="stage-layer layer-bg">'+art('scene-awaken','ritual-scene-bg',false,{decorative:true,fallbackHtml:awakenBackdropSvg()})+'</div>'+
   '<div class="stage-layer layer-hud ritual-empty-hud">'+topHeader+
    '<div class="ritual-empty-card ornate-panel">'+filigreeCorners()+
     '<div class="ritual-empty-circle">'+magicCircleSvg(false)+'</div>'+
     '<h3>'+L('修復済みの原型玩具がありません','No Restored Prototype Toys','No hay juguetes prototipo restaurados','Nenhum brinquedo protótipo restaurado','沒有已修復的原型玩具','복원된 원형 장난감이 없습니다')+'</h3>'+
     '<p class="muted">'+L('持ち帰った原型玩具を「玩具修復」で整えてから、魔法研究台に置いてください。','Mend a prototype toy at the Toy Restoration bench before placing it on the Magic Table.','Repara un juguete prototipo en el banco de Restauración antes de colocarlo en la Mesa Mágica.','Conserte um brinquedo protótipo na bancada de Restauração antes de colocá-lo na Mesa Mágica.','請先在「玩具修復」整理帶回的原型玩具，再放上魔法研究台。','가져온 원형 장난감을 「복원」에서 먼저 손질한 뒤 마법 연구대에 올려 주세요.')+'</p>'+
     '<div class="row">'+button(L('玩具修復を開く','Open Restoration','Ir a Restauración','Abrir Restauração','開啟玩具修復','장난감 복원 열기'),'nav','repair','primary')+button(L('研究所へ戻る','Back to Workshop','Volver al taller','Voltar à oficina','返回工房','공방으로 돌아가기'),'nav','lab','brass-btn')+'</div>'+
    '</div>'+
   '</div>'+
  '</main>';
 }
 const toy=locToy(item.id);
 const options=Object.values(species).filter(s=>s.cost&&s.toy===item.id&&(!tutorial||s.id===g.starter));
 const recipe=options.find(s=>s.id===choiceId)??options[0];
 if(!recipe){
  return '<main class="ritual-stage stage-root"><div class="stage-layer layer-bg">'+art('scene-awaken','ritual-scene-bg',false,{decorative:true,fallbackHtml:awakenBackdropSvg()})+'</div><div class="stage-layer layer-hud ritual-empty-hud">'+topHeader+'<div class="ritual-empty-card ornate-panel">'+filigreeCorners()+'<h3>'+L('通常の覚醒レシピがない玩具です','No Standard Awakening Recipe for This Toy','Este juguete no tiene receta de despertar estándar','Este brinquedo não possui receita de despertar comum','這個玩具沒有一般覺醒配方','일반 각성 레시피가 없는 장난감입니다')+'</h3>'+button(L('研究所へ戻る','Back to Workshop','Volver al taller','Voltar à oficina','返回工房','공방으로 돌아가기'),'nav','lab','primary')+'</div></div></main>';
 }
 choiceId=recipe.id;
 const reason=game.whyRecipe(g,item,recipe);
 const reasonText=reason?msg(reason):'';
 const match=Object.keys(recipe.cost).length===Object.keys(slots).length&&Object.entries(recipe.cost).every(([k,n])=>slots[k]===n);
 const ready=!reason&&match;
 const state=game.recipeState(g,recipe),visible=tutorial||['条件判明','覚醒済み'].includes(state);
 const previewKnown=tutorial||g.catalog.species.includes(recipe.id)||g.catalog.wild.includes(recipe.id);
 const costEntries=Object.entries(recipe.cost);
 const orbitCoords={
  1:[[50,18]],
  2:[[23,31],[77,31]],
  3:[[17,40],[50,16],[83,40]],
  4:[[15,50],[31,20],[69,20],[85,50]],
  5:[[14,56],[26,24],[50,14],[74,24],[86,56]]
 }[Math.min(5,costEntries.length)]??[[50,18]];
 const placedCount=Object.values(slots).reduce((a,b)=>a+b,0);
 const beamSvg=visible?'<svg class="ritual-beams" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+
  costEntries.map(([id,need],idx)=>{
   const [x,y]=orbitCoords[idx]??[50,18];
   const active=(slots[id]??0)>=need;
   return '<line x1="'+x+'" y1="'+y+'" x2="50" y2="56" class="ritual-beam'+(active?' is-active':'')+'" />';
  }).join('')+'</svg>':'';
 const jewelSlots=visible?costEntries.map(([id,need],idx)=>{
  const [x,y]=orbitCoords[idx]??[50,18];
  const placed=slots[id]??0, owned=game.owns(g,id), full=placed>=need, canAdd=placed<Math.min(owned,need);
  const mName=matName(id);
  return '<div class="jewel-slot-wrap'+(full?' is-full':'')+(owned<need?' is-short':'')+'" style="left:'+x+'%;top:'+y+'%">'+
   '<button type="button" class="jewel-slot" data-act="slotAdd" data-arg="'+id+'" '+(canAdd?'':'disabled')+' title="'+escape(L(mName+'を1個配置（所持 '+owned+'）','Place 1 '+mName+' (Held: '+owned+')','Colocar 1 '+mName+' (Tienes: '+owned+')','Colocar 1 '+mName+' (Possui: '+owned+')','放置 1 個 '+mName+'（持有 '+owned+'）',mName+' 1개 배치 (보유 '+owned+')'))+'">'+
    '<span class="jewel-gem-bg" aria-hidden="true"></span>'+
    art(materials[id].assetId,'jewel-mat-art',false,{decorative:true})+
    '<span class="jewel-count">'+placed+'/'+need+'</span>'+
   '</button>'+
   (placed>0?'<button type="button" class="jewel-remove" data-act="slotRemove" data-arg="'+id+'" title="'+L('1個外す','Remove 1','Quitar 1','Remover 1','取下 1 個','1개 빼기')+'" aria-label="'+escape(L(mName+'を1個外す','Remove 1 '+mName,'Quitar 1 '+mName,'Remover 1 '+mName,'取下 1 個 '+mName,mName+' 1개 빼기'))+'">−</button>':'')+
   '<span class="jewel-label">'+mName+'<small>'+L('所持','Held ','Tienes ','Possui ','持有 ','보유 ')+owned+'</small></span>'+
  '</div>';
 }).join(''):'<div class="ritual-locked-hint">'+L('研究ランク '+recipe.rank+' で必要素材が判明します','Required materials revealed at Research Rank '+recipe.rank,'Los materiales necesarios se revelan en Rango '+recipe.rank,'Os materiais necessários são revelados no Nível '+recipe.rank,'達到研究等級 '+recipe.rank+' 後將揭曉所需素材','연구 랭크 '+recipe.rank+'에 도달하면 필요 소재가 밝혀집니다')+'</div>';
 const statusBanner=reasonText
  ?'<div class="ritual-status is-warn">'+escape(reasonText)+'</div>'
  :ready
   ?'<div class="ritual-status is-ready">'+L('魔法鍵を回して覚醒できます','Turn the Magic Key to begin Awakening','Gira la Llave Mágica para iniciar el Despertar','Gire a Chave Mágica para iniciar o Despertar','轉動魔法鑰匙即可進行覺醒','마법 열쇠를 돌려 각성시킬 수 있습니다')+'</div>'
   :'<div class="ritual-status">'+(tutorial
    ?L('素材スロットを押してセットし、ハートの鍵を回してね。','Tap the material slots to set them, then turn the heart-shaped key.','Toca las ranuras de materiales para colocarlos y luego gira la llave de corazón.','Toque nos espaços de materiais para colocá-los e depois gire a chave de coração.','點擊素材槽位放上素材，再轉動愛心魔法鑰匙吧。','소재 슬롯을 눌러 올려 두고, 하트 마법 열쇠를 돌려 봐.')
    :L('光る宝石スロットを押して素材を必要数セットしてください。','Tap the glowing jewel slots to place the required materials.','Toca las ranuras de gemas brillantes para colocar los materiales necesarios.','Toque nos espaços de joias brilhantes para colocar os materiais necessários.','請點擊發光的寶石槽位，放上所需數量的素材。','빛나는 보석 슬롯을 눌러 필요한 수량만큼 소재를 올려 주세요.'))+'</div>';
 const circleGraphic=isFinal('ui-magic-circle')?optionalArt('ui-magic-circle','magic-circle-img'+(ready?' is-ready':'')):magicCircleSvg(ready);
 return '<main class="ritual-stage stage-root'+(ready?' is-ready':'')+'">'+
  '<div class="stage-layer layer-bg">'+art('scene-awaken','ritual-scene-bg',false,{decorative:true,fallbackHtml:awakenBackdropSvg()})+'</div>'+
  '<div class="stage-layer layer-env" aria-hidden="true"><span class="sparkle s1"></span><span class="sparkle s2"></span><span class="sparkle s3"></span><span class="sparkle s4"></span></div>'+
  '<div class="stage-layer layer-fg" aria-hidden="true">'+optionalArt('fg-lab-lantern','fg-lantern-layer')+'</div>'+
  '<div class="stage-layer layer-hud ritual-layout">'+
   topHeader+
   '<div class="ritual-body">'+
    '<section class="ritual-altar" aria-label="'+L('魔法儀式台','Awakening Altar','Altar de Despertar','Altar de Despertar','魔法儀式台','마법 의식대')+'">'+
     '<div class="ritual-titi-whisper">'+
      '<div class="ritual-titi-mini">'+art(ready?'titi-smile':'titi-icon','ws-portrait-art',false,{decorative:true,fallbackHtml:'<span class="ws-portrait-crest">'+svgIcon('sparkles','ico')+'</span>'})+'</div>'+
      statusBanner+
     '</div>'+
     '<div class="ritual-circle-stage">'+
      beamSvg+
      '<div class="ritual-pedestal">'+circleGraphic+'</div>'+
      '<div class="ritual-toy-focus" data-ground-y="1">'+art('toy-'+toy.id,'sprite ritual-toy-sprite',false,{decorative:false})+'<span class="ritual-toy-name">'+toy.name+'</span></div>'+
      jewelSlots+
     '</div>'+
     '<div class="ritual-cta-row">'+
      '<button type="button" class="btn jewel-cta ritual-trigger'+(ready?' is-ready':'')+'" data-act="awaken" data-arg="'+item.uid+'" '+(ready?'':'disabled')+' title="'+escape(reasonText||L('素材スロットを埋めてください','Fill all material slots first','Completa todas las ranuras de materiales','Preencha todos os espaços de materiais','請先填滿素材槽位','소재 슬롯을 모두 채워 주세요'))+'">'+
       svgIcon('key','ico ico-key')+'<span>'+L('魔法鍵を回して覚醒','Turn Key to Awaken','Girar llave y despertar','Girar chave e despertar','轉動魔法鑰匙並覺醒','마법 열쇠를 돌려 각성')+'</span>'+
      '</button>'+
     '</div>'+
    '</section>'+
    '<aside class="ritual-side">'+
     '<section class="ritual-grimoire ornate-panel">'+filigreeCorners()+
      '<div class="ritual-preview-pair">'+
       '<div class="preview-node">'+art('toy-'+toy.id,'sprite preview-sprite',false,{decorative:true})+'<small>'+toy.name+'</small></div>'+
       '<span class="preview-arrow" aria-hidden="true">→</span>'+
       '<div class="preview-node">'+art(recipe.assetId,'sprite preview-sprite',false,{hidden:!previewKnown,decorative:true})+'<small>'+spName(recipe.id)+'</small></div>'+
      '</div>'+
      '<div class="ritual-recipe-meta">'+
       '<div><h3>'+spName(recipe.id)+'</h3><div class="ritual-meta-line"><span>'+attrLabel(recipe.attr)+'</span><span>·</span><span>'+locSkill(recipe.skill)+'</span><span>·</span><span class="gold">'+msg(state)+'</span></div></div>'+
       star(recipe.rarity)+
      '</div>'+
      '<label class="ritual-select-label"><span>'+L('覚醒レシピ','Awakening Recipe','Receta de despertar','Receita de despertar','覺醒配方','각성 레시피')+'</span>'+select('awake-recipe',options.map(s=>[s.id,spName(s.id)+(!isCjk()?' · ':' ／ ')+locAttr(s.attr)]),recipe.id,L('覚醒レシピ','Awakening Recipe','Receta de despertar','Receita de despertar','覺醒配方','각성 레시피'))+'</label>'+
      '<div class="ritual-recipe-scroll">'+recipeDetails(recipe,visible)+'</div>'+
      (visible?'<div class="ritual-slot-actions">'+
       '<button type="button" class="btn brass-btn" data-act="slotFill" data-arg="'+recipe.id+'" '+(!game.has(g,recipe.cost)?'disabled':'')+'>'+L('必要素材をまとめて置く','Auto-Fill Slots','Colocar todo','Preencher tudo','一鍵放入所需素材','필요 소재 한 번에 올리기')+'</button>'+
       (placedCount>0?'<button type="button" class="btn plain" data-act="slotClear" data-arg="">'+L('戻す','Clear','Limpiar','Limpar','清空','비우기')+'</button>':'')+
      '</div>':'')+
     '</section>'+
     '<section class="ritual-tray ornate-panel" aria-label="'+L('修復済みの原型玩具','Restored Prototype Toys','Juguetes prototipo restaurados','Brinquedos protótipo restaurados','已修復的原型玩具','복원된 원형 장난감')+'">'+
      '<div class="ritual-tray-head"><span>'+L('原型玩具（'+repaired.length+'）','Prototype Toys ('+repaired.length+')','Juguetes ('+repaired.length+')','Brinquedos ('+repaired.length+')','原型玩具（'+repaired.length+'）','원형 장난감 ('+repaired.length+')')+'</span>'+select('awake-toy',repaired.map(t=>[t.uid,toyName(t.id)]),item.uid,L('原型玩具','Prototype Toy','Juguete prototipo','Brinquedo protótipo','原型玩具','원형 장난감'))+'</div>'+
      '<div class="ritual-tray-list">'+
       repaired.map(t=>'<button type="button" class="tray-toy-btn'+(t.uid===item.uid?' is-active':'')+'" data-act="pickAwakeToy" data-arg="'+t.uid+'" title="'+escape(toyName(t.id))+'">'+art('toy-'+t.id,'sprite tray-toy-art',false,{decorative:true})+'<span>'+toyName(t.id)+'</span></button>').join('')+
      '</div>'+
     '</section>'+
    '</aside>'+
   '</div>'+
  '</div>'+
 '</main>';
}
function awakenCinematicScreen(){
 const awakenedName=awakenAnim.speciesId?spName(awakenAnim.speciesId):awakenAnim.speciesName;
 return '<main class="ritual-stage stage-root is-ready">'+
  '<div class="stage-layer layer-bg">'+art('scene-awaken','ritual-scene-bg',false,{decorative:true,fallbackHtml:awakenBackdropSvg()})+'</div>'+
  '<div class="stage-layer layer-fx ritual-cinematic" role="status" aria-live="polite">'+
   '<div class="cin-backdrop"></div>'+
   '<div class="cin-ring">'+magicCircleSvg(true)+'</div>'+
   '<div class="cin-key" aria-hidden="true">'+svgIcon('key','ico')+'</div>'+
   '<div class="cin-toy">'+art(awakenAnim.toyAsset,'sprite',false,{decorative:true})+'</div>'+
   '<div class="cin-burst" aria-hidden="true">'+optionalArt('ui-fx-burst','cin-burst-img')+'</div>'+
   '<div class="cin-species">'+art(awakenAnim.speciesAsset,'sprite',false,{decorative:true})+'</div>'+
   '<div class="cin-caption"><span class="eyebrow">'+L('Awakening','Awakening','Despertar','Despertar','覺醒','각성')+'</span><strong>'+escape(awakenedName)+L(' が目を覚ましました',' has awakened!',' ha despertado!',' despertou!',' 甦醒了','이(가) 눈을 떴습니다!')+'</strong></div>'+
   '<button type="button" class="btn brass-btn cin-skip" data-act="skipAwaken" data-arg="">'+L('スキップ','Skip','Omitir','Pular','跳過','건너뛰기')+'</button>'+
  '</div>'+
 '</main>';
}

/* ==========================================================================
   HELPERS (Recipes, Research, Region Details, Collection Goal, Training)
   ========================================================================== */
function recipeDetails(s,visible){
 const lock=L('研究ランク '+s.rank,'Research Rank '+s.rank,'Rango de Inv. '+s.rank,'Nível de Pesq. '+s.rank,'研究等級 '+s.rank,'연구 랭크 '+s.rank);
 if(!visible)return '<small>'+lock+L(' で素材と条件を公開',' reveals materials and requirements',': revela materiales y requisitos',': revela materiais e requisitos',' 時揭曉素材與條件','에서 소재와 조건 공개')+'</small>';
 const conditions=[lock,s.phase===2?L('夜（研究所で休息）','Night (Rest at Workshop)','Noche (Descansa en el taller)','Noite (Descanse na oficina)','夜晚（於工房休息）','밤 (공방에서 휴식)'):'',...s.requiredClearedAreas.map(i=>L(areaName(i)+'の修復','Restore '+areaName(i),'Restaurar '+areaName(i),'Restaurar '+areaName(i),'修復'+areaName(i),areaName(i)+' 복원'))].filter(Boolean);
 return '<p>'+conditions.join(!isCjk()?' · ':' ／ ')+'</p>'+cost(s.cost)+'<details><summary>'+L('素材の入手先と使用後の残数','Material Sources & Remaining Stock','Origen de materiales y stock restante','Origem dos materiais e saldo restante','素材取得方式與使用後餘額','소재 획득처 및 사용 후 잔량')+'</summary>'+
  Object.entries(s.cost).map(([id,n])=>'<p><b>'+matName(id)+'</b>'+L(' ／ 残り '+Math.max(0,game.owns(g,id)-n)+'個',' · Remaining: '+Math.max(0,game.owns(g,id)-n),' · Restante: '+Math.max(0,game.owns(g,id)-n),' · Restante: '+Math.max(0,game.owns(g,id)-n),' ／ 剩餘 '+Math.max(0,game.owns(g,id)-n)+' 個',' · 남음 '+Math.max(0,game.owns(g,id)-n)+'개')+'<br><small>'+origin(id)+'</small></p>').join('')+'</details>';
}
function researchChecklist(i){
 const rows=game.worldResearch(g,i);
 return '<ul class="research-list">'+rows.map(r=>'<li class="'+(r.saved?'is-saved':r.pending?'is-pending':'')+'">'+locResearchRecord(r.id,r.name)+(!isCjk()?' · ':' ／ ')+(r.saved?L('記録済み','Recorded','Registrado','Registrado','已記錄','기록 완료'):r.pending?L('仮成果','Provisional','Provisional','Provisório','暫定成果','임시 성과'):L('未取得','Unrecorded','Sin registrar','Não registrado','尚未取得','미획득'))+'</li>').join('')+'</ul>';
}
function studyDetails(i,node=null){
 const a=areas[i],r=regionalResearch[i],members=g.party.map(uid=>g.pets.find(p=>p.uid===uid));
 const rows=r.studies.filter(s=>!node||s.at===node).map(s=>{
  const ready=members.some(p=>s.skills.includes(species[p.id].skill)&&p.fatigue<8&&game.skillValue(p)>=s.min);
  const hints=s.skills.map(skill=>{
   const pref=Object.values(species).filter(x=>x.skill===skill&&x.cost&&x.rank<=game.rank(g)&&x.requiredClearedAreas.every(id=>g.done.includes(id))).slice(0,3);
   const careLabel=locCareActionLabel(game.training[['feed','strength','study','magic','play'][skillStats[skill]]].label);
   return locSkill(skill)+' · '+locStat(stats[skillStats[skill]])+' '+s.min+' ('+careLabel+')'+
    (pref.length?L(' 候補 ',' · Candidates: ',' · Candidatos: ',' · Candidatos: ',' 候選 ',' · 후보: ')+pref.map(p=>spName(p.id)+(!isCjk()?': ':'：')+toyName(p.toy)+(!isCjk()?' / ':'／')+giftText(p.cost)+(!isCjk()?' / ':'／')+toyOrigin(p.toy)+(!isCjk()?' / ':'／')+Object.keys(p.cost).map(id=>matName(id)+L('は',': ',': ',': ','：',': ')+origin(id)).join(sep())).join(' | '):'');
  });
  const reqObj=r.required.find(req=>req.id===s.result);
  const reqName=locResearchRecord(s.result,reqObj?.name||s.result);
  return '<li>'+locNodeName(i,s.at)+(!isCjk()?' · ':' ／ ')+reqName+(s.phase===2?L('（夜）',' (Night)',' (Noche)',' (Noite)','（夜晚）',' (밤)'):'')+(s.pairOnly?L('（複合のみ）',' (Pair Only)',' (Solo pareja)',' (Apenas dupla)','（限雙重行動）',' (합동 전용)'):'')+(!isCjk()?' · ':' ／ ')+(ready?L('能力と疲労は条件内','Party Ready','Grupo listo','Grupo pronto','能力與疲勞皆符合條件','능력과 피로 조건 충족'):L('編成・育成を確認','Check Party / Stats','Revisar grupo / atributos','Verificar grupo / atributos','請確認隊伍編成與培育狀態','편성·육성 확인'))+'<br><small>'+hints.join('<br>')+'</small></li>';
 });
 if(r.survey&&(!node||node===r.survey.at))rows.push('<li>'+locNodeName(i,r.survey.at)+L(
  ' ／ 機構を調べる（行動力'+r.survey.cost+'、専門能力不要）',
  ' · Survey Mechanism (AP '+r.survey.cost+', no special skill needed)',
  ' · Examinar mecanismo (PA '+r.survey.cost+', sin habilidad especial)',
  ' · Examinar mecanismo (PA '+r.survey.cost+', sem habilidade especial)',
  ' ／ 調查機構（行動力 '+r.survey.cost+'，不需特殊能力）',
  ' · 장치 조사 (행동력 '+r.survey.cost+', 특수 능력 불필요)'
 )+'</li>');
 return rows.length?'<details><summary>'+L('研究手順と編成のヒント','Research Steps & Party Hints','Pasos de investigación y consejos','Passos da pesquisa e dicas de grupo','研究步驟與編成提示','연구 절차와 편성 힌트')+'</summary><ul class="research-list">'+rows.join('')+'</ul></details>':'';
}
function prepareRegion(i){
 const a=areas[i], aLoc=locArea(i);
 if(!a||!game.openArea(g,i))return;
 const targets=game.toyTargets(g,i);
 const roster=g.party.map(uid=>g.pets.find(p=>p.uid===uid)).map(p=>subject(species[p.id].assetId,escape(petName(p))+L('・疲労',' · Fatigue ',' · Fatiga ',' · Fadiga ','・疲勞 ',' · 피로 ')+p.fatigue+'/8')).join(sep());
 popup(L(a.name+'への出発準備','Prepare for '+aLoc.name,'Preparar expedición: '+aLoc.name,'Preparar expedição: '+aLoc.name,'前往'+aLoc.name+'的出發準備',aLoc.name+' 출발 준비'),
  '<div class="dialog-region-banner">'+art('area-'+i,'dialog-region-art',false,{decorative:true,fallbackHtml:areaBackdropSvg(i)})+'<span class="pill">'+msg(game.regionStatus(g,i))+'</span></div>'+
  '<p>'+L('行動力 ','AP ','PA ','PA ','行動力 ','행동력 ')+'<b>'+game.partyPower(g)+'</b>'+(!isCjk()?' · ':' ／ ')+phaseLabel(game.phase(g))+(!isCjk()?' · ':' ／ ')+roster+'</p>'+
  researchChecklist(i)+'<p>'+L('修復・維持研究に必要な素材','Materials for Restoration / Maintenance','Materiales para restauración / mantenimiento','Materiais para restauração / manutenção','修復與維持研究所需素材','복원·유지 연구에 필요한 소재')+'</p>'+cost(a.nodes.goal.cost)+studyDetails(i)+
  (game.nextToy(g,a).royalGuarantee?'<p class="gold">'+L('通常探索の次の発見は記憶を抱くうさぎです。','Your next standard discovery here will be the Memory-Holding Rabbit.','Tu próximo hallazgo normal aquí será el Conejo Guardamemorias.','Sua próxima descoberta comum aqui será o Coelho Guarda-Memórias.','下一次一般探索的發現必定是「懷抱記憶的兔子」。','이 지역 일반 탐색의 다음 발견은 「기억을 품은 토끼」입니다.')+'</p>':'')+
  '<label>'+L('探す玩具','Target Toy','Juguete objetivo','Brinquedo alvo','指定尋找玩具','찾을 장난감')+select('expedition-target',[['',L('通常の循環','Normal Rotation','Rotación normal','Rotação normal','一般輪替','일반 순환')],...targets.map(id=>[id,toyName(id)])],'',L('探す玩具','Target Toy','Juguete objetivo','Brinquedo alvo','指定尋找玩具','찾을 장난감'))+'</label>'+
  (!targets.length?'<small>'+L('指定探索は研究ランク'+researchBalance.requiredForTargetRank+'以上で、この地域で探索から持ち帰った玩具が対象です。','Targeted search unlocks at Research Rank '+researchBalance.requiredForTargetRank+'+ for toys previously discovered in this region.','La búsqueda dirigida se desbloquea en Rango '+researchBalance.requiredForTargetRank+'+ para juguetes ya encontrados en esta región.','A busca direcionada libera no Nível '+researchBalance.requiredForTargetRank+'+ para brinquedos já encontrados nesta região.','指定探索需達研究等級 '+researchBalance.requiredForTargetRank+' 以上，且對象限曾於本區域帶回的玩具。','지정 탐색은 연구 랭크 '+researchBalance.requiredForTargetRank+' 이상부터 이 지역에서 가져온 장난감을 대상으로 지정할 수 있습니다.')+'</small>':''),
  button(L('戻る','Back','Volver','Voltar','返回','돌아가기'),'close')+button(L('このエリアに出発','Depart','Partir','Partir','前往此區域','이 지역으로 출발'),'depart',i,'primary'));
}
function regionDetails(i){
 const a=areas[i],aLoc=locArea(i),r=g.regions[i],eco=sim.getRegionEcologyInfo(i);
 popup(aLoc.name,
  '<div class="dialog-region-banner">'+art('area-'+i,'dialog-region-art',false,{decorative:true,fallbackHtml:areaBackdropSvg(i)})+'<span class="pill">'+msg(game.regionStatus(g,i))+'</span></div>'+
  researchChecklist(i)+
  (eco?'<div class="sim-eco-summary"><small>'+L('夢の気配：','Dream Atmosphere: ','Atmósfera onírica: ','Atmosfera onírica: ','夢境氣息：','꿈의 기운: ')+escape(eco.atmosphere)+'</small><span>'+L('夢エネルギー ','Dream Energy ','Energía onírica ','Energia onírica ','夢境能量 ','꿈 에너지 ')+eco.dreamEnergy+(!isCjk()?' ('+eco.energyLabel+') · ':'（'+eco.energyLabel+'） ／ ')+eco.signatureLabel+' '+eco.signatureValue+L(' ／ 野生 ',' · Wildlife: ',' · Fauna: ',' · Silvestres: ',' ／ 野生 ',' · 야생: ')+eco.wildLabel+'</span></div>':'')+
  (g.done.includes(i)?'<p>'+L('回復した夢の流れ ／ ','Restored Dream Flow · ','Flujo onírico restaurado · ','Fluxo onírico restaurado · ','已恢復的夢境之流 ／ ','되살아난 꿈의 흐름 · ')+locMaintenance(i,regionalResearch[i].maintenance)+'</p>':'')+
  '<p>'+L('発見した玩具 ','Toys Found: ','Juguetes hallados: ','Brinquedos encontrados: ','已發現的玩具：','발견한 장난감: ')+(r.toys.map(id=>toyName(id)).join(sep())||L('記録なし','None yet','Ninguno aún','Nenhum ainda','尚無記錄','기록 없음'))+'</p>'+
  '<p>'+L('観察したトイメル ','Wild Toymel Observed: ','Toymel silvestres observados: ','Toymel silvestres observados: ','已觀察的野生托伊梅爾：','관찰한 야생 토이멜: ')+(r.wild.map(id=>spName(id)).join(sep())||L('記録なし','None yet','Ninguno aún','Nenhum ainda','尚無記錄','기록 없음'))+'</p>'+
  '<p>'+L('取得した素材 ','Materials Gathered: ','Materiales recolectados: ','Materiais coletados: ','已取得的素材：','획득한 소재: ')+(r.materials.map(id=>matName(id)).join(sep())||L('記録なし','None yet','Ninguno aún','Nenhum ainda','尚無記錄','기록 없음'))+'</p>'+studyDetails(i));
}
function collectionGoalDetails(){
 const goal=game.collectionGoal(g);
 if(!goal)return '';
 const {evo,mix,origin:base,candidates,recipe,toy,toyState,repairCost,donors}=goal;
 const mode=mix?L('夢融合','Dream Fusion','Fusión Onírica','Fusão Onírica','夢融合','꿈 융합'):evo?L('進化','Evolution','Evolución','Evolução','進化','진화'):L('通常覚醒','Awakening','Despertar','Despertar','一般覺醒','일반 각성');
 const seed=evo?'<p>'+L('進化元 ','Evolves From: ','Evoluciona de: ','Evolui de: ','進化前：','진화 전: ')+spName(base.id)+(!isCjk()?' · ':' ／ ')+msg(game.evolutionConditions(evo))+'</p>'+
  (candidates.length?'<p>'+candidates.map(p=>escape(petName(p))+' Lv.'+game.level(p)+L('・親密度',' · Bond ',' · Vínculo ',' · Vínculo ','・親密度 ',' · 친밀도 ')+p.bond+L('・有効探索',' · Expeditions ',' · Expediciones ',' · Expedições ','・有效探索 ',' · 유효 탐색 ')+game.effectiveTrips(p)).join(sep())+'</p>':'<p>'+L('進化元を先に通常覚醒してください。','Awaken the pre-evolution species first.','Despierta primero la especie previa a la evolución.','Desperte primeiro a espécie pré-evolução.','請先透過一般覺醒喚醒進化前的種類。','진화 전 종을 먼저 일반 각성해 주세요.')+'</p>'):'';
 const fusionInfo=mix?'<p>'+L('融合元は消費しません。各Lv.'+mix.level+'・親密度'+mix.bond,'Resonance partners remain in your workshop. Both need Lv. '+mix.level+' and Bond '+mix.bond+'.','Los compañeros de resonancia permanecen en el taller. Ambos requieren Nv. '+mix.level+' y Vínculo '+mix.bond+'.','Os companheiros de ressonância permanecem na oficina. Ambos precisam de Nv. '+mix.level+' e Vínculo '+mix.bond+'.','不會消耗融合對象。雙方皆需達 Lv.'+mix.level+'、親密度 '+mix.bond+'。','융합에 참여하는 동료는 사라지지 않습니다. 각 Lv.'+mix.level+' · 친밀도 '+mix.bond)+' </p>'+mix.donors.map((attr,i)=>{
  const found=donors[i].map(p=>escape(petName(p))+' Lv.'+game.level(p)+L('・親密度',' · Bond ',' · Vínculo ',' · Vínculo ','・親密度 ',' · 친밀도 ')+p.bond);
  const options=Object.values(species).filter(s=>s.attr===attr&&s.cost&&s.rank<=game.rank(g)&&s.requiredClearedAreas.every(i=>g.done.includes(i))).map(s=>spName(s.id)+(!isCjk()?': ':'：')+toyName(s.toy)+sep()+gift(s.cost)+(s.phase===2?L('（夜）',' (Night)',' (Noche)',' (Noite)','（夜晚）',' (밤)'):''));
  return '<p>'+attrLabel(attr)+L('：',': ',': ',': ','：',': ')+(found.length?found.join(sep()):options.length?L('覚醒候補 ','Awakening candidates: ','Candidatos: ','Candidatos: ','覺醒候選：','각성 후보: ')+options.join(!isCjk()?' / ':'／'):L('候補の解放条件を確認してください。','Check unlock conditions for candidates.','Revisa los requisitos de desbloqueo de los candidatos.','Verifique os requisitos de liberação dos candidatos.','請確認候選種類的解鎖條件。','후보 해금 조건을 확인해 주세요.'))+'</p>';
 }).join(''):'';
 const conditions=recipe?'<p>'+L('研究ランク ','Research Rank ','Rango de Inv. ','Nível de Pesq. ','研究等級 ','연구 랭크 ')+recipe.rank+(!isCjk()?' · ':' ／ ')+(recipe.phase===2?L('夜（研究所で休息）','Night (Rest at Workshop)','Noche (Descansa en el taller)','Noite (Descanse na oficina)','夜晚（於工房休息）','밤 (공방에서 휴식)'):L('時間帯指定なし','Any Time','Cualquier hora','Qualquer horário','不限時段','시간대 제한 없음'))+
  (recipe.requiredClearedAreas?.length?L(' ／ 修復 ',' · Restore ',' · Restaurar ',' · Restaurar ',' ／ 修復 ',' · 복원 ')+recipe.requiredClearedAreas.map(i=>areaName(i)).join(L('・',' & ',' y ',' e ','・',' · ')):'')+'</p>':'';
 const sources=Object.keys(goal.cost).map(id=>{
  const c=craft.find(c=>c.out===id);
  return '<li>'+matName(id)+(!isCjk()?' · ':' ／ ')+origin(id)+(c?L('（加工：',' (Craft: ',' (Forjar: ',' (Criar: ','（加工：',' (가공: ')+gift(c.cost)+L('）',')',')',')','）',')'):'')+'</li>';
 }).join('');
 return '<details class="goal-details"><summary>'+subject(goal.species.assetId,L('追跡中：','Tracking: ','Siguiendo: ','Acompanhando: ','追蹤中：','추적 중: ')+spName(goal.species.id))+(!isCjk()?' ('+mode+')':'（'+mode+'）')+'</summary>'+seed+fusionInfo+conditions+
  (toy?'<p>'+L('玩具 ','Toy: ','Juguete: ','Brinquedo: ','玩具：','장난감: ')+subject(toys[toy].assetId,toyName(toy))+(!isCjk()?' · ':' ／ ')+msg(toyState)+(!isCjk()?' · ':' ／ ')+toyOrigin(toy)+'</p>':'')+
  (Object.keys(repairCost).length?'<p>'+L('修復素材 ','Restoration Materials: ','Materiales de restauración: ','Materiais de restauração: ','修復素材：','수복 소재: ')+gift(repairCost)+'</p>':'')+
  (recipe?.cost?'<p>'+(mix?L('融合素材 ','Fusion Materials: ','Materiales de fusión: ','Materiais de fusão: ','融合素材：','융합 소재: '):L('覚醒素材 ','Awakening Materials: ','Materiales de despertar: ','Materiais de despertar: ','覺醒素材：','각성 소재: '))+gift(recipe.cost)+'</p>':'')+
  '<p>'+L('必要素材の合計','Total Materials Needed','Total de materiales necesarios','Total de materiais necessários','所需素材合計','필요 소재 합계')+'</p>'+cost(goal.cost)+'<ul>'+sources+'</ul>'+button(L('追跡を解除','Clear Goal','Quitar meta','Limpar meta','取消追蹤','추적 해제'),'clearTarget','','plain')+'</details>';
}
function showTraining(id){
 const p=pickedPet(),t=game.training[id];
 if(!t)return;
 const recommended=game.recommendedFood(g,p,id);
 const options=[['',L('素材を選択','Choose a material','Elegir material','Escolher material','選擇素材','소재 선택')],...game.trainingFoods(p,id).map(food=>[food,matName(food)+' ×'+game.owns(g,food)+(food===recommended?L('・推奨',' · Recommended',' · Recomendado',' · Recomendado','・推薦',' · 추천'):'')])];
 const reason=selectedFood?msg(game.trainingReason(g,p,id,selectedFood)):L('使用する素材を選んでください','Select a material to use.','Selecciona un material para usar.','Selecione um material para usar.','請選擇要使用的素材。','사용할 소재를 선택해 주세요.');
 const next=selectedFood?game.trainingForecast(p,id,selectedFood):p;
 const warn=selectedFood?msg(game.trainingWarning(g,selectedFood)):'';
 popup(locCareActionLabel(t.label)+' — '+escape(petName(p)),
  '<label>'+L('使う素材','Material','Material','Material','使用素材','사용할 소재')+select('training-food',options,selectedFood,L('使う素材','Material','Material','Material','使用素材','사용할 소재')).replace('<select ','<select data-training="'+id+'" ')+'</label>'+
  '<div class="training-forecast">'+
   '<span>'+locStat(stats[t.stat])+' <b>'+game.values(p)[t.stat]+' → '+game.values(next)[t.stat]+'</b></span>'+
   '<span>'+L('経験値 ','EXP ','EXP ','EXP ','經驗值 ','경험치 ')+'<b>'+p.xp+' → '+next.xp+'</b></span>'+
   '<span>'+L('親密度 ','Bond ','Vínculo ','Vínculo ','親密度 ','친밀도 ')+'<b>'+p.bond+' → '+next.bond+'</b></span>'+
   '<span>'+L('疲労 ','Fatigue ','Fatiga ','Fadiga ','疲勞 ','피로 ')+'<b>'+p.fatigue+' → '+next.fatigue+'</b></span>'+
  '</div>'+
  (selectedFood?'<p>'+L('消費 ','Uses: ','Consume: ','Usa: ','消耗：','소비: ')+subject(materials[selectedFood].assetId,matName(selectedFood)+' ×1')+'</p>':'')+(warn?'<p class="pink">'+warn+'</p>':'')+
  (reason?'<p class="muted">'+escape(reason)+'</p>':''),button(L('戻る','Back','Volver','Voltar','返回','돌아가기'),'close')+button(L('この素材で育てる','Care Together','Cuidar juntos','Cuidar juntos','用這個素材陪伴培育','이 소재로 돌보기'),'train',id+':'+selectedFood,'primary',!!reason));
}

/* ==========================================================================
   7. EXPLORATION: ATLAS (Region Select) & FULL-STAGE EXPEDITION MAP (Ref Image 3)
   ========================================================================== */
function mapAtlas(){
 cachedMapEcoCandidates=getAvailableLifeStories(storyEngine,{screen:'map',maxTotal:4,includeDailyEpisodes:false}).filter(c=>c.category==='ecology');
 const ecoNotice=renderMapEcologyNotice(cachedMapEcoCandidates);
 return heading(L('探索 — 夢の世界地図','Explore — Dreamworld Atlas','Explorar — Atlas de los Sueños','Explorar — Atlas dos Sonhos','探索 — 夢境世界地圖','탐색 — 꿈의 세계 지도'),L('修復したい地域を選び、最大3体のトイメルと出かけます。','Choose a region to survey and restore with up to 3 Toymel companions.','Elige una región para explorar y restaurar junto a hasta 3 Toymel.','Escolha uma região para explorar e restaurar com até 3 companheiros Toymel.','選擇想要修復的區域，與最多 3 隻托伊梅爾一同出發。','복원할 지역을 고르고 최대 3체의 토이멜과 함께 출발합니다.'),
  '<span class="hud-chip">'+svgIcon('sparkles','ico')+L('修復済み ','Restored ','Restauradas ','Restauradas ','已修復 ','복원 완료 ')+'<b>'+g.done.length+'</b> / '+areas.length+'</span>')+
 ecoNotice+
 '<div class="atlas-grid">'+areas.map((a,i)=>{
  const aLoc=locArea(i);
  const can=game.openArea(g,i), restored=g.done.includes(i);
  const doneRec=game.worldResearch(g,i).filter(r=>r.saved).length, totalRec=regionalResearch[i].required.length;
  return '<article class="atlas-card ornate-panel'+(restored?' is-restored':'')+(can?'':' is-locked')+'">'+
   '<div class="atlas-card-bg">'+art('area-'+i,'atlas-area-art',false,{decorative:true,fallbackHtml:areaBackdropSvg(i)})+'</div>'+
   '<div class="atlas-card-overlay">'+
    '<div class="atlas-card-top"><span class="atlas-status '+(restored?'is-restored':'')+'">'+msg(game.regionStatus(g,i))+'</span><span class="atlas-aff">'+L(a.aff+'の記憶',locAttr(a.aff)+' Memory','Memoria de '+locAttr(a.aff),'Memória de '+locAttr(a.aff),locAttr(a.aff)+'之記憶',locAttr(a.aff)+'의 기억')+'</span></div>'+
    '<div class="atlas-card-bottom">'+
     '<h3>'+aLoc.name+'</h3>'+
     '<p>'+aLoc.subtitle+'</p>'+
     '<div class="atlas-card-foot">'+
      '<small>'+L('地域研究 ','Research ','Estudio ','Pesquisa ','區域研究 ','지역 연구 ')+doneRec+'/'+totalRec+'</small>'+
      (can?button(svgIcon('map','ico')+'<span>'+L('出発準備','Prepare','Preparar','Preparar','出發準備','출발 준비')+'</span>','prepare',i,'primary atlas-go-btn'):'<small class="atlas-lock-note">'+L('前の地域の修復で解放','Restore previous region','Restaura la región anterior','Restaure a região anterior','修復前一個區域後解鎖','이전 지역 복원 시 해금')+'</small>')+
     '</div>'+
    '</div>'+
   '</div>'+
  '</article>';
 }).join('')+'</div>';
}

function expeditionStage(){
 const t=g.trip,a=areas[t.index],aLoc=locArea(t.index);
 const picked=exploredSelection&&a.nodes[exploredSelection]?exploredSelection:t.at;
 const destination=a.nodes[picked], isCurrent=picked===t.at;
 const blockedRaw=isCurrent?'':game.moveReason(g,picked);
 const blocked=blockedRaw?msg(blockedRaw):'';
 const powerPct=Math.round((t.power/t.max)*100);
 const links=a.edges.map(([k,l])=>{
  const n=a.nodes[k],m=a.nodes[l];
  const lit=t.visited.includes(k)&&t.visited.includes(l);
  return '<line x1="'+n.x+'" y1="'+n.y+'" x2="'+m.x+'" y2="'+m.y+'" class="exp-edge'+(lit?' is-lit':'')+'" />';
 }).join('');
 const partyStrip=g.party.map(uid=>{
  const p=g.pets.find(p=>p.uid===uid);
  const pName=petName(p);
  const pct=Math.max(0,Math.round(((8-p.fatigue)/8)*100));
  return '<div class="exp-party-medallion" title="'+escape(pName)+' '+L('疲労','Fatigue','Fatiga','Fadiga','疲勞','피로')+' '+p.fatigue+'/8">'+
   '<div class="exp-party-disc">'+art(species[p.id].assetId,'sprite',false,{decorative:true})+'</div>'+
   '<span class="exp-party-name">'+escape(pName)+'</span>'+
   '<div class="exp-fatigue-bar"><i style="width:'+pct+'%"></i></div>'+
   '<small>'+L('疲労 ','Fatigue ','Fatiga ','Fadiga ','疲勞 ','피로 ')+p.fatigue+'/8</small>'+
  '</div>';
 }).join('');
 const lootCount=Object.values(t.bag).reduce((sum,v)=>sum+v,0)+t.toys.length;
 const ecoInfo=sim.getRegionEcologyInfo(a.id,t.phase);
 const activeRegPhenRaw=sim.getActivePhenomena('region')[0];
 const activeRegPhen=activeRegPhenRaw?locPhenomenon(activeRegPhenRaw):null;
 const lastRegionReact=sim.getLastRegionReaction?.();
 const wildAgents=settings.simEnabled?sim.getWildlifeList():[];
 cachedExpEcoCandidates=getAvailableLifeStories(storyEngine,{screen:'map',areaId:a.id,unbounded:true,includeDailyEpisodes:false}).filter(c=>c.category==='ecology'||c.category==='postgame');
 const activePhenKey=activeRegPhenRaw?(activeRegPhenRaw.eventId||`active:${activeRegPhenRaw.id}:${activeRegPhenRaw.areaId??a.id}:${Math.floor(activeRegPhenRaw.startedAt||0)}`):null;
 const phenAlreadyObserved=Boolean(activeRegPhenRaw&&activePhenKey&&g.story?.v33?.phenomena?.[activeRegPhenRaw.id]?.observedEventIds?.includes(activePhenKey));
 const expEcoBarHtml=renderExpeditionEcologyBar(cachedExpEcoCandidates,{areaId:a.id,postGameUnlocked:isPostGameUnlocked(g),activeRegPhen,phenAlreadyObserved});
 return '<main class="expedition-stage stage-root" data-phase="'+t.phase+'">'+
  '<div class="stage-layer layer-bg">'+art('area-'+a.id,'exp-bg-art',false,{decorative:true,fallbackHtml:areaBackdropSvg(a.id)})+'</div>'+
  '<div class="stage-layer layer-env exp-env" aria-hidden="true">'+(settings.simEnabled?'<canvas class="sim-fx-canvas" width="960" height="540"></canvas>':'')+'<span class="sparkle s1"></span><span class="sparkle s2"></span><span class="sparkle s4"></span></div>'+
  '<div class="stage-layer layer-actor exp-titi-layer" aria-hidden="true">'+optionalArt('titi-explore','exp-titi-figure')+'</div>'+
  (wildAgents.length?'<div class="stage-layer layer-actor exp-wildlife-layer">'+wildAgents.map(w=>{const wName=spName(w.speciesId);return '<button type="button" class="sim-wild-actor" data-act="greetWild" data-arg="'+w.id+'" data-wild-id="'+w.id+'" style="left:'+((w.x/960)*100).toFixed(2)+'%;top:'+((w.y/540)*100).toFixed(2)+'%" title="'+escape(L('野生の'+w.name+'に挨拶する','Greet wild '+wName,'Saludar a '+wName+' silvestre','Cumprimentar '+wName+' silvestre','向野生的'+wName+'打招呼','야생 '+wName+'에게 인사하기'))+'">'+art(species[w.speciesId].assetId,'sprite sim-wild-sprite',false,{decorative:true})+'<span class="sim-wild-badge" aria-hidden="true">✦</span></button>';}).join('')+'</div>':'')+
  '<div class="stage-layer layer-hud exp-hud">'+
   '<header class="exp-topbar">'+
    '<div class="exp-power-cluster">'+
     '<div class="ws-portrait exp-portrait">'+art('titi-icon','ws-portrait-art',false,{decorative:true,fallbackHtml:'<span class="ws-portrait-crest">'+svgIcon('map','ico')+'</span>'})+'</div>'+
     '<div class="exp-power-box">'+
      '<div class="exp-power-head"><strong>'+aLoc.name+'</strong><span>'+L('行動力 ','AP ','PA ','PA ','行動力 ','행동력 ')+'<b>'+t.power+'</b> / '+t.max+'</span></div>'+
      '<div class="exp-power-bar"><i style="width:'+powerPct+'%"></i></div>'+
      '<div class="exp-power-sub"><span>'+(g.done.includes(a.id)?locMaintenance(a.id,regionalResearch[a.id].maintenance):aLoc.goal)+'</span><span>·</span><span>'+L('移動 '+game.moveCost(g)+'消費','Move: '+game.moveCost(g)+' AP','Mover: '+game.moveCost(g)+' PA','Mover: '+game.moveCost(g)+' PA','移動消耗 '+game.moveCost(g),'이동 '+game.moveCost(g)+' 소모')+'</span></div>'+
     '</div>'+
    '</div>'+
    '<div class="exp-top-right">'+
     '<span class="hud-chip">'+phaseIcon(t.phase)+phaseLabel(t.phase)+(a.nodes.goal.only===2&&t.phase!==2?L('（修復は夜）',' (Restore at Night)',' (Restaurar de noche)',' (Restaurar à noite)','（修復限夜晚）',' (복원은 밤)'):'')+'</span>'+
     '<button type="button" class="btn brass-btn exp-return-btn" data-act="returnAsk" data-arg="">'+svgIcon('lab','ico')+'<span>'+L('研究所へ帰還','Return to Workshop','Volver al taller','Voltar à oficina','返回工房','공방으로 귀환')+'</span></button>'+
     getFullscreenButtonMarkup('bar')+
     '<button type="button" class="icon-circle-btn" data-act="settings" data-arg="" title="'+L('設定','Settings','Ajustes','Configurações','設定','설정')+'" aria-label="'+L('設定','Settings','Ajustes','Configurações','設定','설정')+'">'+svgIcon('settings','ico')+'</button>'+
    '</div>'+
   '</header>'+
   '<div class="exp-body">'+
    '<section class="exp-map-zone" aria-label="'+L('探索マップ','Expedition Map','Mapa de expedición','Mapa da expedição','探索地圖','탐색 지도')+'">'+
     '<div class="exp-chart">'+
      '<svg class="exp-edges" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+links+'</svg>'+
      Object.entries(a.nodes).map(([id,n])=>{
       const cls=id===t.at?'current':!game.moveReason(g,id)?'available':'';
       const details=(id===t.at?L('現在地','Here','Aquí','Aqui','目前位置','현재 위치'):t.cleared.includes(id)?L('調査済み','Surveyed','Explorado','Explorado','已調查','조사 완료'):t.visited.includes(id)?L('訪問済み','Visited','Visitado','Visitado','已造訪','방문함'):game.adjacent(g,id)?L('移動可能','Reachable','Accesible','Acessível','可前往','이동 가능'):L('未訪問','Unvisited','Sin visitar','Não visitado','尚未造訪','미방문'));
       const nName=locNodeName(a.id,id);
       return '<button type="button" class="exp-node '+cls+(t.cleared.includes(id)?' cleared':'')+'" style="left:'+n.x+'%;top:'+n.y+'%" title="'+escape(nName+(!isCjk()?' · ':'／')+details)+'" aria-label="'+escape(nName+(!isCjk()?' · ':'／')+details)+'" aria-pressed="'+(id===picked)+'" data-act="node" data-arg="'+id+'">'+
        '<span class="exp-node-disc">'+nodeIcon(n.type)+'</span>'+
        '<span class="exp-node-label">'+nName+'</span>'+
       '</button>';
      }).join('')+
     '</div>'+
     '<div class="exp-bottom-bar">'+
      '<div class="exp-party-strip" aria-label="'+L('探索パーティー','Expedition Party','Grupo de expedición','Grupo da expedição','探索隊伍','탐색 파티')+'">'+partyStrip+'</div>'+
      '<details class="trip-loot exp-loot-pouch"><summary>'+svgIcon('bag','ico')+'<span>'+L('見つけたもの（'+lootCount+'）','Finds ('+lootCount+')','Hallazgos ('+lootCount+')','Achados ('+lootCount+')','收穫物品（'+lootCount+'）','발견한 것 ('+lootCount+')')+'</span></summary><div class="trip-loot-content">'+
       '<p>'+(gift(Object.fromEntries(Object.entries(t.bag).filter(([,v])=>v>0)))||L('素材はまだありません。','No materials found yet.','Aún no hay materiales.','Nenhum material encontrado ainda.','目前還沒有素材。','아직 모은 소재가 없습니다.'))+'</p>'+
       '<div class="row">'+t.toys.map(item=>pill(subject(toys[item.id].assetId,toyName(item.id)))).join('')+'</div>'+
       (t.goal&&Object.keys(t.goalReward).length?'<small class="gold">'+L('通常帰還で確保 ','Secured on normal return: ','Se asegura al volver normalmente: ','Garantido no retorno normal: ','一般返程即可入袋：','정상 귀환 시 확보: ')+gift(t.goalReward)+'</small>':'')+
      '</div></details>'+
     '</div>'+
    '</section>'+
    '<aside class="exp-journal ornate-panel trip-detail" aria-label="'+L('地点の詳細','Location Details','Detalles del lugar','Detalhes do local','地點詳情','지점 상세')+'">'+filigreeCorners()+
     '<div class="exp-journal-tags"><span class="exp-tag '+(isCurrent?'is-current':!blocked?'is-ready':'')+'">'+(isCurrent?L('現在地','Current','Actual','Atual','目前位置','현재 위치'):!blocked?L('移動可能','Reachable','Accesible','Acessível','可前往','이동 가능'):game.adjacent(g,picked)?L('障害あり','Blocked','Bloqueado','Bloqueado','受阻礙','장애 있음'):L('経路外','Distant','Lejano','Distante','不在相鄰路徑','경로 밖'))+'</span><span class="exp-tag-type">'+locNodeType(destination.type)+'</span></div>'+
     '<h3>'+locNodeName(a.id,picked)+'</h3>'+
     '<p class="muted exp-desc">'+(picked==='goal'&&g.done.includes(a.id)?L('回復した夢の流れを観察します。','Observe the restored flow of dreamlight here.','Observa aquí el flujo restaurado de luz onírica.','Observe aqui o fluxo restaurado da luz dos sonhos.','觀察這裡已恢復的夢境之流。','되살아난 꿈의 흐름을 관찰합니다.'):locNodeDesc(a.id,picked))+'</p>'+
     expEcoBarHtml+
     (ecoInfo?'<details class="sim-eco-box"><summary>'+L('地域の夢の気配（夢エネルギー '+ecoInfo.dreamEnergy+'）','Regional Dream Flow (Energy '+ecoInfo.dreamEnergy+')','Flujo onírico regional (Energía '+ecoInfo.dreamEnergy+')','Fluxo onírico regional (Energia '+ecoInfo.dreamEnergy+')','區域夢境氣息（夢境能量 '+ecoInfo.dreamEnergy+'）','지역의 꿈 기운 (꿈 에너지 '+ecoInfo.dreamEnergy+')')+'</summary><div class="sim-eco-lines"><span>'+escape(ecoInfo.atmosphere)+'</span><span>'+escape(ecoInfo.signatureLabel)+L('：',': ',': ',': ','：',': ')+'<b>'+ecoInfo.signatureValue+'</b>'+L(' ／ 魔法活性：',' · Magic Activity: ',' · Actividad mágica: ',' · Atividade mágica: ',' ／ 魔法活性：',' · 마법 활성: ')+'<b>'+ecoInfo.magicActivity+'</b></span><span>'+L('野生の仲間：','Wildlife: ','Fauna silvestre: ','Toymel silvestres: ','野生夥伴：','야생 동료: ')+escape(ecoInfo.wildLabel)+L(' ／ 資源の気配：',' · Resources: ',' · Recursos: ',' · Recursos: ',' ／ 資源氣息：',' · 자원 기운: ')+escape(ecoInfo.resourceLabel)+'</span>'+(lastRegionReact&&lastRegionReact.areaId===a.id&&lastRegionReact.line?'<span class="sim-eco-skill-note">'+escape(lastRegionReact.line)+'</span>':'')+'<span class="sim-region-phen-live"'+(activeRegPhen?'':' hidden')+'>'+(activeRegPhen?L('発生中：','Active: ','Activo: ','Ativo: ','發生中：','발생 중: ')+escape(activeRegPhen.name)+' — '+escape(activeRegPhen.desc):'')+'</span></div></details>':'')+
     (picked==='goal'?researchChecklist(a.id):'')+
     (regionalResearch[a.id].studies.some(s=>s.at===picked)?studyDetails(a.id,picked):'')+
     (destination.toys?'<small class="exp-hint">'+L('玩具候補：','Possible Toys: ','Juguetes posibles: ','Brinquedos possíveis: ','可能發現的玩具：','장난감 후보: ')+[...new Set(game.nextToy(g,a).rotation)].map(id=>toyName(id)).join(!isCjk()?' · ':'・')+'<br>'+L('次の発見：','Next Find: ','Próximo hallazgo: ','Próximo achado: ','下一次發現：','다음 발견: ')+'<b>'+toyName(game.nextToy(g,a).id)+'</b></small>':'')+
     (destination.allowPlain===false?'<small class="exp-hint">'+L('水泳個体または歌う貝殻が必要です。人魚の回廊から人形棚へも進めます。','Requires a Swimming companion or Singing Shell. You can also reach the Doll Shelf from the Mermaid Corridor.','Requiere un compañero nadador o una Concha Cantora. También puedes llegar al Estante de Muñecas desde el Corredor de la Sirena.','Requer um companheiro nadador ou uma Concha Cantora. Você também pode chegar à Prateleira de Bonecas pelo Corredor da Sereia.','需要具備游泳能力的夥伴或「歌唱貝殼」。也可從人魚迴廊前往人偶架。','수영 능력 동료 또는 노래하는 조개껍데기가 필요합니다. 인어의 회랑에서도 물속 인형 선반으로 갈 수 있습니다.')+'</small>':'')+
     '<div class="exp-actions-list">'+
     (isCurrent?(t.cleared.includes(picked)?'<p class="mint exp-cleared-note">'+L('一般調査済み','Surveyed','Explorado','Explorado','一般調查完成','일반 조사 완료')+'</p>':'')+game.choices(g).map(c=>{
      const noteRaw=game.actionReason(g,c), note=noteRaw?msg(noteRaw):'', preview=game.actionPreview(g,c);
      const hints=[
       preview.observed?L('観察 ','Observe: ','Observar: ','Observar: ','觀察：','관찰: ')+spName(preview.observed):'',
       Object.keys(preview.rewards).length?L('獲得 ','Gain: ','Obtiene: ','Recebe: ','獲得：','획득: ')+gift(preview.rewards):'',
       Object.keys(preview.parts.ability).length?L('能力追加 ','Skill Bonus: ','Bono habilidad: ','Bônus habilidade: ','能力加成：','능력 보너스: ')+gift(preview.parts.ability):'',
       preview.spendSources.map(({id,bag,lab})=>matName(id)+L(' バッグ'+bag+'／研究所'+lab,' (Bag '+bag+' / Workshop '+lab+')',' (Bolsa '+bag+' / Taller '+lab+')',' (Bolsa '+bag+' / Oficina '+lab+')','（背包 '+bag+'／工房 '+lab+'）',' (가방 '+bag+' / 공방 '+lab+')')).join(sep()),
       preview.records.length?L('研究成果 ','Research Record: ','Registro: ','Registro: ','研究成果：','연구 성과: ')+preview.records.map(id=>locResearchRecord(id,regionalResearch[t.index].required.find(r=>r.id===id)?.name||id)).join(!isCjk()?' · ':'・'):'',
       preview.expires?L('行動力を1以上残す必要があります。','Requires keeping at least 1 AP remaining.','Requiere conservar al menos 1 PA restante.','Requer manter pelo menos 1 PA restante.','至少須保留 1 點以上行動力。','행동력을 1 이상 남겨야 합니다.'):'',
       c.type==='repair'?L('素材は予約し、通常帰還で確定。強制帰還時は返却。','Materials are reserved and finalized on normal return (refunded on forced return).','Los materiales se reservan y se confirman al regresar normalmente (se devuelven en regreso forzado).','Os materiais são reservados e confirmados no retorno normal (devolvidos no retorno forçado).','素材會先暫時保留，一般返程後確認消耗；強制返程時將全數歸還。','소재는 예약되며 정상 귀환 시 확정됩니다. 강제 귀환 시 반환됩니다.'):''
      ].filter(Boolean);
      const labelText=msg(c.label)+L(
       ' ／ 行動力'+c.cost+(c.pets?'・各疲労+1':c.pet?'・疲労+1':''),
       ' · '+c.cost+' AP'+(c.pets?' · Fatigue +1 each':c.pet?' · Fatigue +1':''),
       ' · '+c.cost+' PA'+(c.pets?' · Fatiga +1 c/u':c.pet?' · Fatiga +1':''),
       ' · '+c.cost+' PA'+(c.pets?' · Fadiga +1 cada':c.pet?' · Fadiga +1':''),
       ' ／ 行動力 '+c.cost+(c.pets?'・各自疲勞+1':c.pet?'・疲勞+1':''),
       ' · 행동력 '+c.cost+(c.pets?' · 각 피로 +1':c.pet?' · 피로 +1':'')
      );
      return '<div class="trip-action">'+button(escape(labelText),'explore',c.kind,(c.pets||c.pet)?'violet':'primary',!!noteRaw,note)+
       (note?'<small class="pink">'+escape(note)+'</small>':'')+
       (hints.length?'<details><summary>'+L('報酬・条件','Rewards & Details','Recompensas y detalles','Recompensas e detalhes','獎勵・條件','보상·조건')+'</summary><small>'+hints.join('<br>')+'</small></details>':'')+'</div>';
     }).join(''):button(svgIcon('map','ico')+'<span>'+L('ここへ移動する','Move Here','Moverse aquí','Mover para cá','移動至此處','여기로 이동')+'</span>','move',picked,'jewel-cta jewel-gold exp-move-btn',!!blockedRaw)+(blocked?'<p class="muted">'+escape(blocked)+'</p>':''))+
     '</div>'+
    '</aside>'+
   '</div>'+
  '</div>'+
 '</main>';
}

function map(){
 return g.trip?expeditionStage():mapAtlas();
}

/* ==========================================================================
   8. TOYMEL CARE & BONDING SALON (pets)
   ========================================================================== */
const pickedPet=()=>g.pets.find(p=>p.uid===Number(petId))??g.pets[0];
function pets(){
 const p=pickedPet(),s=species[p.id],sLoc=locSpecies(p.id),lv=game.level(p);
 const pName=petName(p);
 const group=g.pets.filter(x=>!ownFilter||[species[x.id].attr,species[x.id].skill,String(species[x.id].rarity)].includes(ownFilter));
 group.sort((a,b)=>petSort==='level'?game.level(b)-game.level(a):petSort==='name'?petName(a).localeCompare(petName(b),getLang()):b.uid-a.uid);
 const inParty=g.party.includes(p.uid);
 const labStatus=settings.simEnabled?sim.getLabParticipationStatus?.(p.uid):null;
 const canEvo=evolution.some(x=>x.from===p.id);
 const xpInLv=lv>=20?4:(p.xp%4);
 return heading(
  L('トイメル交流サロン','Toymel Care Salon','Salón de Cuidados Toymel','Salão de Cuidados Toymel','托伊梅爾交流沙龍','토이멜 교감 살롱'),
  L('仲間たちと触れ合い、育成や探索パーティーの編成を行います。','Spend time with your companions, nurture their growth, and organize your expedition party.','Pasa tiempo con tus compañeros, cuida su crecimiento y organiza tu grupo de expedición.','Passe tempo com seus companheiros, cuide do crescimento deles e organize seu grupo de expedição.','與夥伴們互動交流，細心培育並編成探索隊伍。','동료들과 교감하며 성장시키고 탐색 파티를 편성합니다.'),
  '<span class="hud-chip">'+svgIcon('pets','ico')+L('探索編成 ','Party ','Grupo ','Grupo ','探索編成 ','탐색 파티 ')+'<b>'+g.party.length+'</b> / 3</span>')+
 '<div class="salon-layout">'+
  '<section class="pet-roster ornate-panel">'+
   '<div class="roster-filters">'+
    select('pet-filter',[['',L('すべて','All','Todos','Todos','全部','전체')],...attributes.map(a=>[a,attrLabel(a)]),...skills.map(k=>[k,locSkill(k)]),...Array.from({length:6},(_,i)=>[i+1,'★'+(i+1)])],ownFilter,L('絞り込み','Filter','Filtrar','Filtrar','篩選','필터'))+
    select('pet-sort',[['recent',L('入手順','Newest','Recientes','Recentes','入手順序','획득순')],['level',L('レベル順','Level','Nivel','Nível','等級高低','레벨순')],['name',L('名前順','Name','Nombre','Nome','名稱排序','이름순')]],petSort,L('並び替え','Sort','Ordenar','Ordenar','排序','정렬'))+
   '</div>'+
   '<div class="pet-list stack" role="region" aria-label="'+L('所持トイメル','Your Toymel','Tus Toymel','Seus Toymel','持有的托伊梅爾','보유 토이멜')+'">'+
    (group.length?group.map(x=>{
     const xPin=settings.simEnabled&&sim.getLabParticipationStatus?.(x.uid)?.isPinned;
     return '<button type="button" class="roster-card'+(x.uid===p.uid?' is-active':'')+'" data-act="pet" data-arg="'+x.uid+'">'+
     '<div class="roster-thumb">'+art(species[x.id].assetId,'sprite',false,{lazy:true,decorative:true})+'</div>'+
     '<div class="roster-meta"><b>'+escape(petName(x))+'</b><small>Lv.'+game.level(x)+' · '+locSkill(species[x.id].skill)+'</small></div>'+
     (g.party.includes(x.uid)?'<span class="roster-party-badge" title="'+L('編成中','In Party','En grupo','No grupo','編成中','파티 편성 중')+'">'+L('編成','Party','Grupo','Grupo','編成','편성')+'</span>':'')+
     (xPin&&!g.party.includes(x.uid)?'<span class="roster-lab-badge" title="'+L('工房で観察中','In Workshop','En el taller','Na oficina','工房觀察中','공방에서 관찰 중')+'">'+L('観察','Lab','Taller','Oficina','觀察','관찰')+'</span>':'')+
    '</button>';
    }).join(''):none(L('条件に合うトイメルがいません。','No Toymel match this filter.','Ningún Toymel coincide con este filtro.','Nenhum Toymel corresponde a este filtro.','沒有符合條件的托伊梅爾。','조건에 맞는 토이멜이 없습니다.')))+
   '</div>'+
  '</section>'+
  '<section class="salon-stage ornate-panel pet-detail">'+filigreeCorners()+
   '<div class="salon-hero'+(isFinal('scene-care')?' has-scene-care':'')+'">'+
    '<div class="salon-showcase'+(isFinal('scene-care')?' has-scene-care':'')+'">'+
     '<span class="salon-aura" aria-hidden="true"></span>'+
     art('species-'+s.id,'sprite salon-sprite',false,{decorative:false})+
     '<span class="salon-cushion" aria-hidden="true"></span>'+
     '<span class="salon-lv-badge">Lv.'+lv+'</span>'+
    '</div>'+
    '<div class="salon-profile">'+
     '<div class="salon-title-row"><div><small>'+sLoc.name+' · '+locGrowthType(s.growthType)+'</small><h3>'+escape(pName)+'</h3></div>'+speciesMeta(s)+'</div>'+
     '<p class="salon-traits">'+sLoc.personality+L(' ／ 好物 ',' · Favorite: ',' · Favorito: ',' · Favorito: ',' ／ 喜愛之物 ',' · 좋아하는 것: ')+subject(materials[s.favorite].assetId,matName(s.favorite))+'</p>'+
     '<div class="salon-gauges">'+
      '<div class="salon-gauge"><span>'+L('親密度 ','Bond ','Vínculo ','Vínculo ','親密度 ','친밀도 ')+'<b>'+p.bond+'</b>/100</span>'+meter(p.bond,100)+'</div>'+
      '<div class="salon-gauge"><span>'+L('疲労 ','Fatigue ','Fatiga ','Fadiga ','疲勞 ','피로 ')+'<b>'+p.fatigue+'</b>/8</span>'+meter(p.fatigue,8)+'</div>'+
      '<div class="salon-gauge"><span>'+L('次Lv経験値 ','Next Lv EXP ','EXP sig. nv. ','EXP próx. nv. ','升級經驗值 ','다음 Lv 경험치 ')+'<b>'+xpInLv+'</b>/4</span>'+meter(xpInLv,4)+'</div>'+
     '</div>'+
     statline(game.values(p))+
     '<div class="salon-sub-meta"><span>'+L('有効探索 '+p.trips+'回','Expeditions: '+p.trips,'Expediciones: '+p.trips,'Expedições: '+p.trips,'有效探索 '+p.trips+' 次','유효 탐색 '+p.trips+'회')+'</span>'+(p.legacyTrips?'<span>· '+L('旧探索 '+p.legacyTrips+'回','Legacy Expeditions: '+p.legacyTrips,'Expediciones previas: '+p.legacyTrips,'Expedições antigas: '+p.legacyTrips,'舊版探索 '+p.legacyTrips+' 次','구 탐색 '+p.legacyTrips+'회')+'</span>':'')+(p.history.length?'<span>· '+L('進化歴 ','Evolution History: ','Historial evolutivo: ','Histórico evolutivo: ','進化紀錄 ','진화 이력: ')+p.history.map(id=>spName(id)).join('→')+'</span>':'')+'</div>'+
     '<div class="row salon-utility-row">'+
      button(inParty?L('編成から外す','Remove from Party','Quitar del grupo','Tirar do grupo','移出隊伍','파티에서 빼기'):L('パーティーに加える','Add to Party','Sumar al grupo','Incluir no grupo','加入探索隊伍','파티에 넣기'),'equip',p.uid,inParty?'brass-btn':'violet',inParty?g.party.length===1:g.party.length===3)+
      (settings.simEnabled&&p.uid!==g.party[0]?button(labStatus?.isPinned?L('工房で観察中','In Workshop','En el taller','Na oficina','工房觀察中','공방 관찰 중'):L('工房に呼ぶ','Invite to Workshop','Llamar al taller','Chamar à oficina','邀至工房','공방으로 부르기'),'toggleLabPin',p.uid,labStatus?.isPinned?'brass-btn':'plain'):'')+
      button(L('名前をつける','Rename','Renombrar','Renomear','重新命名','이름 짓기'),'rename',p.uid,'plain')+
      button(L('思い出アルバム','Memory Album','Álbum de Recuerdos','Álbum de Memórias','回憶相簿','추억 앨범'),'openPetAlbum',p.uid,'plain')+
      button(svgIcon('rest','ico')+'<span>'+L('一緒に休む','Rest Together','Descansar juntos','Descansar juntos','一起休息','함께 쉬기')+'</span>','restLab','','plain')+
      (canEvo?button(svgIcon('evolve','ico')+'<span>'+L('進化を確認','Check Evolution','Ver evolución','Ver evolução','查看進化','진화 확인')+'</span>','nav','evolve','primary'):'')+
     '</div>'+
    '</div>'+
   '</div>'+
   '<div class="divider"></div>'+
   '<div class="salon-care-block">'+
    '<div class="salon-care-head"><h4>'+L('ふれあい・育成','Care & Bonding','Cuidados y Vínculo','Cuidados e Vínculo','互動・培育','교감·육성')+'</h4><small>'+L('素材を1つ選んで一緒に過ごします','Choose a material to spend quality time together','Elige un material para pasar un momento juntos','Escolha um material para passar um momento juntos','選擇 1 個素材共度溫馨時光','소재를 하나 골라 함께 시간을 보냅니다')+'</small></div>'+
    '<div class="care-actions-grid">'+
     Object.entries(game.training).map(([k,t])=>'<button type="button" class="care-tile" data-act="trainAsk" data-arg="'+k+'" title="'+escape(L(stats[t.stat]+' が伸びます','Raises '+locStat(stats[t.stat]),'Mejora '+locStat(stats[t.stat]),'Melhora '+locStat(stats[t.stat]),'可提升'+locStat(stats[t.stat]),locStat(stats[t.stat])+' 능력치가 오릅니다'))+'">'+
      '<span class="care-tile-ico">'+trainingIcon(k)+'</span>'+
      '<strong>'+locCareActionLabel(t.label)+'</strong>'+
      '<small>'+locStat(stats[t.stat])+'↑</small>'+
     '</button>').join('')+
    '</div>'+
   '</div>'+
   (()=>{
    const life=sim.getPetProfile(p.uid);
    if(!life)return '';
    const tags=life.summary.tags.map(t=>'<span class="sim-trait-chip">'+escape(t)+'</span>').join('');
    const rels=life.relations.length
     ?life.relations.map(r=>'<span class="sim-rel-chip"><b>'+escape(r.name)+'</b><small>'+escape(r.label)+'</small></span>').join('')
     :'<small class="muted">'+L('研究所で一緒に過ごすと仲間との関係が育まれます。','Bonds with other companions blossom as they spend time together in the workshop.','Los lazos con otros compañeros florecen al convivir en el taller.','Os laços com outros companheiros florescem ao conviver na oficina.','在工房一起生活，就能漸漸培養起夥伴之間的情誼。','공방에서 함께 지내다 보면 동료들과의 유대가 자라납니다.')+'</small>';
    const imp=life.importantMemories.length?life.importantMemories.map(m=>'<li>'+escape(m)+'</li>').join(''):'<li class="muted">'+L('これから大切な思い出が増えていきます。','Cherished memories will gather here over time.','Aquí se reunirán recuerdos preciados con el tiempo.','Memórias preciosas vão se reunir aqui com o tempo.','珍貴的回憶將會隨著時光一點一滴累積在這裡。','앞으로 소중한 추억이 하나씩 쌓여 갑니다.')+'</li>';
    const rec=life.recentMemories.length?life.recentMemories.map(m=>'<li>'+escape(m)+'</li>').join(''):'<li class="muted">'+L('まだ最近の出来事はありません。','No recent moments recorded yet.','Aún no hay momentos recientes registrados.','Ainda não há momentos recentes registrados.','目前還沒有近期的日常記錄。','아직 최근 기록이 없습니다.')+'</li>';
    return '<div class="divider"></div>'+
     '<div class="salon-life-block">'+
      '<div class="salon-life-head"><h4>'+L('個性と日々の記録','Personality & Daily Notes','Carácter y Notas Diarias','Jeito e Notas Diárias','個性與日常點滴','개성과 일상의 기록')+'</h4><div class="sim-trait-row">'+tags+'</div></div>'+
      '<p class="salon-life-blurb">'+escape(life.summary.blurb)+'</p>'+
      '<div class="salon-life-meta"><span>'+L('好きな行動：','Favorite Pastime: ','Pasatiempo favorito: ','Passatempo favorito: ','喜歡的行動：','좋아하는 행동: ')+'<b>'+escape(life.favorites.favoriteActionName)+'</b></span><span>'+L('お気に入り：','Favorite Spot: ','Rincón favorito: ','Cantinho favorito: ','最愛角落：','좋아하는 자리: ')+'<b>'+escape(life.favorites.favoriteSpotName)+'</b></span></div>'+
      '<div class="salon-life-rels"><small>'+L('仲間のきずな','Companion Bonds','Lazos con compañeros','Laços com companheiros','夥伴羈絆','동료와의 유대')+'</small><div class="sim-rel-row">'+rels+'</div></div>'+
      '<details class="salon-memory-box"><summary>'+L('思い出ノート（大切 '+life.counts.important+' ／ 最近 '+life.counts.recent+'）','Memory Notebook (Cherished '+life.counts.important+' · Recent '+life.counts.recent+')','Cuaderno de recuerdos (Preciados '+life.counts.important+' · Recientes '+life.counts.recent+')','Caderno de memórias (Preciosas '+life.counts.important+' · Recentes '+life.counts.recent+')','回憶筆記本（珍貴 '+life.counts.important+' ／ 近期 '+life.counts.recent+'）','추억 노트 (소중 '+life.counts.important+' · 최근 '+life.counts.recent+')')+'</summary>'+
       '<div class="salon-memory-cols"><div><b>'+L('大切な思い出','Cherished Memories','Recuerdos preciados','Memórias preciosas','珍貴回憶','소중한 추억')+'</b><ul>'+imp+'</ul></div><div><b>'+L('最近の出来事','Recent Moments','Momentos recientes','Momentos recentes','近期點滴','최근 일들')+'</b><ul>'+rec+'</ul></div></div>'+
      '</details>'+
     '</div>';
   })()+
  '</section>'+
 '</div>';
}

/* ==========================================================================
   9. ALCHEMICAL MATERIAL CRAFTING SHELF (craftScreen)
   ========================================================================== */
function craftScreen(){
 return heading(
  L('素材加工 — 調合棚','Material Crafting — Alchemical Shelf','Creación — Estante Alquímico','Criação — Estante Alquímica','素材加工 — 調合架','소재 가공 — 조제 선반'),
  L('集めた素材を組み合わせて、覚醒や探索に役立つ特別な触媒を作ります。','Combine gathered materials into special catalysts for Awakening and exploration.','Combina materiales reunidos para crear catalizadores útiles al despertar y explorar.','Combine materiais coletados para criar catalisadores especiais para o despertar e as expedições.','將收集到的素材加以組合，調配出有助於覺醒與探索的特別觸媒。','모은 소재를 조합해 각성과 탐색에 도움이 되는 특별한 촉매를 만듭니다.'))+
 '<div class="craft-shelf">'+craft.map(c=>{
  const out=locMaterial(c.out), owned=game.owns(g,c.out);
  return '<article class="craft-pedestal ornate-panel">'+filigreeCorners()+
   '<div class="craft-gem-stage'+(isFinal('scene-workbench')?' has-scene-workbench':'')+'">'+
    '<span class="craft-halo" aria-hidden="true"></span>'+
    art('material-'+c.out,'sprite craft-mat-sprite',false,{decorative:true})+
    '<span class="craft-owned-badge">'+L('所持 ×','Held ×','Tienes ×','Posse ×','持有 ×','보유 ×')+owned+'</span>'+
   '</div>'+
   '<div class="craft-info">'+
    '<small>'+out.type+' · '+star(out.rarity)+'</small>'+
    '<h3>'+out.name+'</h3>'+
    '<p class="muted">'+out.desc+'</p>'+
    '<div class="craft-formula-label">'+L('必要な素材','Required Materials','Materiales necesarios','Materiais necessários','所需素材','필요 소재')+'</div>'+
    cost(c.cost)+
    button(svgIcon('craft','ico')+'<span>'+L('1個を加工する','Craft 1','Crear 1','Criar 1','加工製作 1 個','1개 가공하기')+'</span>','craft',c.out,'primary craft-btn',!game.has(g,c.cost))+
   '</div>'+
  '</article>';
 }).join('')+'</div>';
}

/* ==========================================================================
   10. LUMINOUS EVOLUTION STAGE (evolveScreen)
   ========================================================================== */
function evolveScreen(){
 const p=pickedPet(), before=species[p.id];
 const opts=evolution.filter(x=>x.from===p.id);
 return heading(
  L('進化 — 星屑の成長舞台','Evolution — Starlight Growth Stage','Evolución — Escenario Estelar','Evolução — Palco Estelar','進化 — 星屑成長舞台','진화 — 별가루 성장 무대'),
  L('名前と育成の記録を引き継いで、新しい姿へ成長します。','Grow into a new form while keeping their name, memories, and training.','Adopta una nueva forma conservando su nombre, recuerdos y crianza.','Assuma uma nova forma mantendo seu nome, suas memórias e seu cuidado.','承繼原本的名字與培育紀錄，成長蛻變為嶄新姿態。','이름과 육성 기록을 그대로 간직한 채 새로운 모습으로 성장합니다.'),
  '<div class="evo-selector">'+assetIcon(before.assetId)+select('evolve-pet',g.pets.map(x=>[x.uid,petName(x)+(isCjk()?'（Lv.'+game.level(x)+'）':' (Lv.'+game.level(x)+')')]),p.uid,L('進化させる個体','Companion to Evolve','Compañero a evolucionar','Companheiro para evoluir','要進化的個體','진화시킬 동료'))+'</div>')+
 (opts.length?'<div class="evo-grid">'+opts.map(e=>{
  const reasonRaw=game.evolveReason(g,p,e), reason=reasonRaw?msg(reasonRaw):'', s=species[e.to];
  const curVals=game.values(p), nextVals=game.values({...p,id:s.id});
  return '<article class="evo-stage-card ornate-panel">'+filigreeCorners()+
   '<div class="evo-compare">'+
    '<div class="evo-fig">'+art(before.assetId,'sprite evo-sprite',false,{decorative:true})+'<small>'+spName(before.id)+'</small></div>'+
    '<div class="evo-arrow-crest" aria-hidden="true">'+svgIcon('evolve','ico')+'<span>→</span></div>'+
    '<div class="evo-fig is-after"><span class="evo-after-halo" aria-hidden="true"></span>'+art(s.assetId,'sprite evo-sprite',false,{decorative:false})+'<small>'+spName(s.id)+'</small></div>'+
   '</div>'+
   '<div class="evo-meta-head"><h3>'+spName(s.id)+'</h3>'+speciesMeta(s)+'</div>'+
   '<p class="muted evo-shift">'+locAttr(before.attr)+' · '+locSkill(before.skill)+' → <b class="gold">'+locAttr(s.attr)+' · '+locSkill(s.skill)+'</b>'+(isCjk()?' ／ ':' · ')+locGrowthType(s.growthType)+'</p>'+
   '<div class="statline evo-statline">'+stats.map((name,i)=>'<span>'+locStat(name)+'<b>'+nextVals[i]+'</b>'+(nextVals[i]>curVals[i]?'<em class="mint">+'+(nextVals[i]-curVals[i])+'</em>':'')+'</span>').join('')+'</div>'+
   '<div class="evo-cond-box"><small>'+L('条件：','Requirements: ','Requisitos: ','Requisitos: ','條件：','조건: ')+msg(game.evolutionConditions(e))+'</small>'+cost(e.cost)+'</div>'+
   (reason?'<p class="pink evo-reason">'+escape(reason)+'</p>':'<p class="mint evo-reason">'+L('進化の準備が整っています','Ready to Evolve','Listo para evolucionar','Pronto para evoluir','已做好進化準備','진화 준비가 완료되었습니다')+'</p>')+
   button(svgIcon('evolve','ico')+'<span>'+L('この姿に進化させる','Evolve into This Form','Evolucionar a esta forma','Evoluir para esta forma','進化為此姿態','이 모습으로 진화시키기')+'</span>','evolveAsk',s.id,'jewel-cta jewel-gold evo-cta',!!reasonRaw)+
  '</article>';
 }).join('')+'</div>':none(L('この個体には進化先がありません。別のトイメルを選んで確認してください。','This companion has no further evolutions. Select another Toymel to inspect.','Este compañero no tiene más evoluciones. Elige otro Toymel para revisar.','Este companheiro não possui outras evoluções. Escolha outro Toymel para conferir.','這個個體沒有其他進化分支。請選擇其他托伊梅爾確認看看。','이 동료는 더 이상 진화 단계가 없습니다. 다른 토이멜을 선택해 확인해 주세요.')));
}

/* ==========================================================================
   11. TWIN-DREAM FUSION ALTAR (fusionScreen)
   ========================================================================== */
function fusionScreen(){
 const f=fusion.find(x=>x.id===fusionId)??fusion[0], s=species[f.id];
 const a=g.pets.find(p=>String(p.uid)===donors[0]), b=g.pets.find(p=>String(p.uid)===donors[1]), item=g.toys.find(t=>String(t.uid)===fusionToy);
 const opts=[['',L('選択してください','Select a companion','Elige un compañero','Escolha um companheiro','請選擇夥伴','동료를 선택하세요')],...g.pets.map(p=>[p.uid,petName(p)+(isCjk()?' ／ ':' · ')+locAttr(species[p.id].attr)+' · Lv.'+game.level(p)+L('・親密度',' · Bond ',' · Vínculo ',' · Vínculo ','・親密度 ',' · 친밀도 ')+p.bond])];
 const reasonRaw=game.fusionReason(g,f,a,b,item), reason=reasonRaw?msg(reasonRaw):'';
 const known=g.catalog.fusion.includes(f.id)||g.catalog.species.includes(f.id);
 const donorsDisp=f.donors.map(d=>locAttr(d)).join(' × ');
 return heading(
  L('夢融合 — 双星の儀式台','Dream Fusion — Twin-Star Altar','Fusión Onírica — Altar Gemelo','Fusão Onírica — Altar Estelar','夢融合 — 雙星儀式台','꿈 융합 — 쌍성의 의식대'),
  L('2体の夢のエネルギーと原型玩具から新たな夢の核を生み出します。','Resonate the dreamlight of two companions with a prototype toy to awaken a new Dream Core.','Armoniza la luz onírica de dos compañeros con un juguete prototipo para crear un nuevo Núcleo de Sueño.','Harmonize a luz onírica de dois companheiros com um brinquedo protótipo para despertar um novo Núcleo de Sonho.','讓 2 隻夥伴的夢境能量與原型玩具共鳴，誕生出全新的夢之核。','두 동료의 꿈 에너지와 원형 장난감을 공명시켜 새로운 꿈의 핵을 탄생시킵니다.'),
  '<span class="hud-chip">'+svgIcon('heart','ico')+L('融合元は消滅せず研究所に残ります','Partner Toymel stay safely in your workshop','Los compañeros siguen a salvo en tu taller','Os companheiros continuam a salvo na oficina','參與融合的夥伴不會消失，會平安留在工房中','융합에 참여한 동료는 사라지지 않고 공방에 남습니다')+'</span>')+
 '<div class="fusion-layout">'+
  '<section class="fusion-controls ornate-panel">'+filigreeCorners()+
   '<label class="ritual-select-label"><span>'+L('融合レシピ','Fusion Recipe','Receta de Fusión','Receita de Fusão','夢融合配方','융합 레시피')+'</span>'+select('fusion-recipe',fusion.map(x=>[x.id,spName(x.id)+(isCjk()?'（'+x.donors.map(d=>locAttr(d)).join('×')+'）':' ('+x.donors.map(d=>locAttr(d)).join(' × ')+')')]),f.id,L('融合レシピ','Fusion Recipe','Receta de Fusión','Receita de Fusão','夢融合配方','융합 레시피'))+'</label>'+
   '<div class="fusion-triad">'+
    '<div class="fusion-node">'+(a?art(species[a.id].assetId,'sprite fusion-mini-sprite',false,{decorative:true}):'<span class="fusion-empty-disc">'+locAttr(f.donors[0])+'</span>')+'<small>'+(a?escape(petName(a)):attrLabel(f.donors[0]))+'</small></div>'+
    '<span class="fusion-op" aria-hidden="true">×</span>'+
    '<div class="fusion-node">'+(b?art(species[b.id].assetId,'sprite fusion-mini-sprite',false,{decorative:true}):'<span class="fusion-empty-disc">'+locAttr(f.donors[1])+'</span>')+'<small>'+(b?escape(petName(b)):attrLabel(f.donors[1]))+'</small></div>'+
    '<span class="fusion-op" aria-hidden="true">＋</span>'+
    '<div class="fusion-node">'+(item?art(toys[item.id].assetId,'sprite fusion-mini-sprite',false,{decorative:true}):'<span class="fusion-empty-disc">'+L('玩具','Toy','Juguete','Brinquedo','玩具','장난감')+'</span>')+'<small>'+(item?toyName(item.id):toyName(f.toy))+'</small></div>'+
   '</div>'+
   '<label class="ritual-select-label"><span>'+L('1体目（'+f.donors[0]+' / '+f.donors[1]+'）','Partner 1 ('+locAttr(f.donors[0])+' / '+locAttr(f.donors[1])+')','Compañero 1 ('+locAttr(f.donors[0])+' / '+locAttr(f.donors[1])+')','Companheiro 1 ('+locAttr(f.donors[0])+' / '+locAttr(f.donors[1])+')','第 1 隻夥伴（'+locAttr(f.donors[0])+' / '+locAttr(f.donors[1])+'）','첫 번째 동료 ('+locAttr(f.donors[0])+' / '+locAttr(f.donors[1])+')')+'</span>'+select('donor-a',opts,donors[0],L('１体目','Partner 1','Compañero 1','Companheiro 1','第 1 隻夥伴','첫 번째 동료'))+'</label>'+
   '<label class="ritual-select-label"><span>'+L('2体目','Partner 2','Compañero 2','Companheiro 2','第 2 隻夥伴','두 번째 동료')+'</span>'+select('donor-b',opts,donors[1],L('２体目','Partner 2','Compañero 2','Companheiro 2','第 2 隻夥伴','두 번째 동료'))+'</label>'+
   '<label class="ritual-select-label"><span>'+L('触媒となる修復済み原型玩具（'+toys[f.toy].name+'）','Restored Prototype Toy ('+toyName(f.toy)+')','Juguete prototipo restaurado ('+toyName(f.toy)+')','Brinquedo protótipo restaurado ('+toyName(f.toy)+')','作為觸媒的已修復原型玩具（'+toyName(f.toy)+'）','촉매로 쓸 수복 완료 원형 장난감 ('+toyName(f.toy)+')')+'</span>'+select('fusion-toy',[['',L('修復済みの玩具を選ぶ','Choose a restored toy','Elige un juguete restaurado','Escolha um brinquedo restaurado','選擇已修復的玩具','수복 완료된 장난감 선택')],...g.toys.filter(t=>t.fixed).map(t=>[t.uid,toyName(t.id)])],fusionToy,L('融合原型玩具','Fusion Toy','Juguete de Fusión','Brinquedo de Fusão','夢融合原型玩具','융합 원형 장난감'))+'</label>'+
  '</section>'+
  '<section class="fusion-result ornate-panel">'+filigreeCorners()+
   '<div class="fusion-result-stage">'+
    '<div class="fusion-circle">'+(isFinal('ui-magic-circle')?optionalArt('ui-magic-circle','magic-circle-img'+(!reasonRaw?' is-ready':'')):magicCircleSvg(!reasonRaw))+'</div>'+
    art('species-'+s.id,'sprite fusion-result-sprite',false,{hidden:!known,decorative:false})+
   '</div>'+
   '<div class="fusion-result-info">'+
    '<h3>'+spName(s.id)+'</h3>'+speciesMeta(s)+
    '<small>'+L('必要条件：研究ランク '+f.rank+' ／ '+f.donors.join('×')+' ／ 両個体 Lv.'+f.level+'・親密度'+f.bond+(f.phase===2?' ／ 夜':''),'Requires: Rank '+f.rank+' · '+donorsDisp+' · Both Lv. '+f.level+' & Bond '+f.bond+(f.phase===2?' · Night':''),'Requisitos: Rango '+f.rank+' · '+donorsDisp+' · Ambos Nv. '+f.level+' y Vínculo '+f.bond+(f.phase===2?' · Noche':''),'Requisitos: Nível '+f.rank+' · '+donorsDisp+' · Ambos Nv. '+f.level+' e Vínculo '+f.bond+(f.phase===2?' · Noite':''),'必要條件：研究等級 '+f.rank+' ／ '+donorsDisp+' ／ 雙方皆達 Lv.'+f.level+'・親密度 '+f.bond+(f.phase===2?' ／ 夜晚':''),'필요 조건: 연구 랭크 '+f.rank+' · '+donorsDisp+' · 두 개체 모두 Lv.'+f.level+' · 친밀도 '+f.bond+(f.phase===2?' · 밤':''))+'</small>'+
    cost(f.cost)+
    (reason?'<p class="pink">'+escape(reason)+'</p>':'<p class="mint">'+L('双星の共鳴が整いました','Twin-star resonance is ready!','¡La resonancia gemela está lista!','A ressonância estelar está pronta!','雙星共鳴已準備就緒','쌍성 공명 준비가 완료되었습니다!')+'</p>')+
    button(svgIcon('fusion','ico')+'<span>'+L('夢の核を作って覚醒','Begin Dream Fusion','Iniciar Fusión Onírica','Iniciar Fusão Onírica','凝聚夢之核並覺醒','꿈의 핵을 빚어 각성')+'</span>','fuse',f.id,'jewel-cta jewel-gold fusion-cta',!!reasonRaw)+
   '</div>'+
  '</section>'+
 '</div>';
}

/* ==========================================================================
   12. OPEN ANTIQUE MAGIC GRIMOIRE ENCYCLOPEDIA (book — Ref Image 4)
   ========================================================================== */
const bookKinds=[
 ['species','トイメル','pets','Toymel','Toymel','Toymel','托伊梅爾','토이멜'],
 ['toys','原型玩具','repair','Toys','Juguetes','Brinquedos','原型玩具','원형 장난감'],
 ['materials','素材','gem','Materials','Materiales','Materiais','素材','소재'],
 ['recipes','覚醒レシピ','awaken','Recipes','Recetas','Receitas','覺醒配方','각성 레시피'],
 ['evolution','進化','evolve','Evolution','Evolución','Evolução','進化','진화'],
 ['fusion','夢融合','fusion','Fusion','Fusión','Fusão','夢融合','꿈 융합'],
 ['areas','探索エリア','map','Regions','Regiones','Regiões','探索區域','탐색 지역'],
 ['wild','野生観察','eye','Wildlife','Silvestres','Silvestres','野生觀察','야생 관찰']
];
const bookKindLabel=entry=>L(entry[1],entry[3],entry[4],entry[5],entry[6],entry[7]);
const origin=id=>locMaterialSources(id).join(sep());
const toyOrigin=id=>locToySources(id).join(sep());
function profileState(s){
 if(g.catalog.species.includes(s.id))return '所有履歴あり';
 if(g.catalog.wild.includes(s.id))return '野生観察済み';
 return ['候補判明','条件判明'].includes(game.recipeState(g,s))?'候補判明':'未発見';
}
const locProfileState=st=>({
 '所有履歴あり':L('所有履歴あり','Befriended','Conocido','Acolhido','曾為夥伴','동료 이력 있음'),
 '野生観察済み':L('野生観察済み','Observed in Wild','Visto en libertad','Visto na natureza','已觀察野生個體','야생 관찰 완료'),
 '候補判明':L('候補判明','Candidate Noted','Candidato anotado','Candidato anotado','候選已明朗','후보 확인됨'),
 '未発見':L('未発見','Undiscovered','Sin descubrir','Não descoberto','尚未發現','미발견')
}[st]||st);
function profileDetails(s){
 const state=profileState(s),owned=state==='所有履歴あり';
 if(state==='未発見')return;
 const sLoc=locSpecies(s.id);
 const from=evolution.find(e=>e.to===s.id),paths=evolution.filter(e=>e.from===s.id),mix=fusion.find(f=>f.id===s.id);
 const details=owned||state==='野生観察済み';
 const recipeState=game.recipeState(g,s);
 const originToy=s.toy??mix?.toy??species[from?.from]?.toy;
 const fuseUse=fusion.filter(f=>f.donors.includes(s.attr)).map(f=>spName(f.id));
 popup(isCjk()?sLoc.name+' ／ '+s.englishName:sLoc.name,
  (details?art(s.assetId,'portrait sprite-stage',false):'')+speciesMeta(s)+
  (details?'<h3>'+L('外見','Appearance','Apariencia','Aparência','外貌','외형')+'</h3><p>'+sLoc.appearance+'</p><h3>'+L('生態','Ecology','Ecología','Ecologia','生態','생태')+'</h3><p>'+sLoc.ecology+'</p>':'')+
  (owned?'<p>'+L('性格 ','Personality: ','Personalidad: ','Personalidade: ','性格：','성격: ')+sLoc.personality+(isCjk()?' ／ ':' · ')+locGrowthType(s.growthType)+'</p><p>'+L('好物 ','Favorite: ','Favorito: ','Favorito: ','喜愛之物：','좋아하는 것: ')+matName(s.favorite)+'</p><p>'+L('行動傾向 ','Habits: ','Hábitos: ','Hábitos: ','行動傾向：','행동 성향: ')+sLoc.behaviorTendencies.join(sep())+'</p>':'')+
  (originToy?'<p>'+L('原型玩具 ','Prototype Toy: ','Juguete prototipo: ','Brinquedo protótipo: ','原型玩具：','원형 장난감: ')+toyName(originToy)+'</p>':'')+
  (s.cost?recipeDetails(s,['条件判明','覚醒済み'].includes(recipeState)):'')+
  (owned&&from?'<p>'+L('進化元 ','Evolves From: ','Evoluciona de: ','Evolui de: ','進化前：','진화 전: ')+spName(from.from)+'</p>':'')+
  (owned&&paths.length?paths.map(e=>'<p>'+L('進化先 ','Evolves Into: ','Evoluciona a: ','Evolui para: ','進化後：','진화 후: ')+spName(e.to)+(isCjk()?' ／ ':' · ')+msg(game.evolutionConditions(e))+'</p>').join(''):'')+
  (owned&&mix?'<p>'+L('夢融合 ','Dream Fusion: ','Fusión Onírica: ','Fusão Onírica: ','夢融合：','꿈 융합: ')+mix.donors.map(d=>locAttr(d)).join(' × ')+' · R'+mix.rank+'</p>'+cost(mix.cost,false):'')+
  (owned&&fuseUse.length?'<p>'+L('融合に使える属性のレシピ ','Matching Fusion Recipes: ','Recetas de fusión compatibles: ','Receitas de fusão compatíveis: ','可參與的夢融合配方：','융합에 활용할 수 있는 속성 레시피: ')+fuseUse.join(sep())+'</p>':''));
}

function book(){
 const counts=[Object.keys(species).length,Object.keys(toys).length,Object.keys(materials).length,Object.values(species).filter(s=>s.cost).length,evolution.length,fusion.length,areas.length,wildRoster.length];
 const tabIndex=bookKinds.findIndex(([id])=>id===bookTab);
 const totalPct=Math.floor(g.catalog.species.length/counts[0]*100);
 let items=[], leftPage='';

 if(bookTab==='species'||bookTab==='wild'){
  const list=Object.values(species).filter(s=>bookTab!=='wild'||wildRoster.includes(s.id));
  const cur=list.find(s=>s.id===bookSelected)??list.find(s=>profileState(s)!=='未発見')??list[0];
  bookSelected=cur?.id??'';
  items=list.map(s=>{
   const state=profileState(s), shown=bookTab==='wild'?g.catalog.wild.includes(s.id):state!=='未発見';
   const name=spName(s.id);
   return '<button type="button" class="grimoire-sticker'+(s.id===bookSelected?' is-selected':'')+(shown?'':' is-unknown')+'" data-act="bookPick" data-arg="'+s.id+'" title="'+escape(shown?name:L('未発見のトイメル','Undiscovered Toymel','Toymel sin descubrir','Toymel não descoberto','尚未發現的托伊梅爾','미발견 토이멜'))+'">'+
    art(s.assetId,'sprite sticker-art',false,{lazy:true,hidden:!shown,decorative:true})+
    '<span>'+(shown?name:L('？？？','???','???','???','？？？','???'))+'</span>'+
   '</button>';
  });
  if(cur){
   const curLoc=locSpecies(cur.id);
   const state=profileState(cur), shown=bookTab==='wild'?g.catalog.wild.includes(cur.id):state!=='未発見';
   const owned=state==='所有履歴あり', details=owned||state==='野生観察済み';
   const from=evolution.find(e=>e.to===cur.id), paths=evolution.filter(e=>e.from===cur.id), mix=fusion.find(f=>f.id===cur.id);
   const originToy=cur.toy??mix?.toy??species[from?.from]?.toy;
   const recipeState=game.recipeState(g,cur);
   leftPage='<div class="grimoire-portrait-frame">'+filigreeCorners()+
    art(cur.assetId,'sprite grimoire-hero-sprite',false,{hidden:!shown,decorative:false})+
   '</div>'+
   '<div class="grimoire-detail-head"><div><small>'+(shown?((isCjk()||getLang()==='ko-KR')?cur.englishName:cur.name):L('Undiscovered','Undiscovered','Sin descubrir','Não descoberto','尚未發現','미발견'))+'</small><h3>'+(shown?curLoc.name:L('未発見のトイメル','Undiscovered Toymel','Toymel sin descubrir','Toymel não descoberto','尚未發現的托伊梅爾','미발견 토이멜'))+'</h3></div><span class="grimoire-state-stamp">'+(shown?(bookTab==='wild'?locProfileState('野生観察済み'):locProfileState(state)):locProfileState('未発見'))+'</span></div>'+
   (shown?speciesMeta(cur):'<p class="grimoire-muted">'+L('探索や覚醒、進化を通じて出会いましょう。','Meet this Toymel through exploration, Awakening, or Evolution.','Conoce a este Toymel explorando, despertando o evolucionando.','Conheça este Toymel explorando, despertando ou evoluindo.','透過探索、覺醒或進化與它相遇吧。','탐색과 각성, 진화를 통해 만나 보세요.')+'</p>')+
   '<div class="grimoire-detail-body">'+
    (details?'<p><b>'+L('外見：','Appearance: ','Apariencia: ','Aparência: ','外貌：','외형: ')+'</b>'+curLoc.appearance+'</p><p><b>'+L('生態：','Ecology: ','Ecología: ','Ecologia: ','生態：','생태: ')+'</b>'+curLoc.ecology+'</p>':'')+
    (owned?'<p><b>'+L('性格：','Personality: ','Personalidad: ','Personalidade: ','性格：','성격: ')+'</b>'+curLoc.personality+(isCjk()?' ／ ':' · ')+locGrowthType(cur.growthType)+L(' ／ 好物：',' · Favorite: ',' · Favorito: ',' · Favorito: ',' ／ 喜愛之物：',' · 좋아하는 것: ')+matName(cur.favorite)+'</p><p><b>'+L('行動傾向：','Habits: ','Hábitos: ','Hábitos: ','行動傾向：','행동 성향: ')+'</b>'+curLoc.behaviorTendencies.join(sep())+'</p>':'')+
    (shown&&originToy?'<p><b>'+L('原型玩具：','Prototype Toy: ','Juguete prototipo: ','Brinquedo protótipo: ','原型玩具：','원형 장난감: ')+'</b>'+toyName(originToy)+'</p>':'')+
    (shown&&cur.cost?recipeDetails(cur,['条件判明','覚醒済み'].includes(recipeState)):'')+
    (owned&&from?'<p><b>'+L('進化元：','Evolves From: ','Evoluciona de: ','Evolui de: ','進化前：','진화 전: ')+'</b>'+spName(from.from)+'</p>':'')+
    (owned&&paths.length?paths.map(e=>'<p><b>'+L('進化先：','Evolves Into: ','Evoluciona a: ','Evolui para: ','進化後：','진화 후: ')+'</b>'+spName(e.to)+(isCjk()?'（'+msg(game.evolutionConditions(e))+'）':' ('+msg(game.evolutionConditions(e))+')')+'</p>').join(''):'')+
    (owned&&mix?'<p><b>'+L('夢融合：','Dream Fusion: ','Fusión Onírica: ','Fusão Onírica: ','夢融合：','꿈 융합: ')+'</b>'+mix.donors.map(d=>locAttr(d)).join(' × ')+' · R'+mix.rank+'</p>'+cost(mix.cost,false):'')+
   '</div>';
  }
 } else if(bookTab==='toys'){
  const list=Object.values(toys);
  const cur=list.find(t=>t.id===bookSelected)??list[0];
  bookSelected=cur.id;
  items=list.map(t=>{
   const known=g.catalog.toys.includes(t.id);
   return '<button type="button" class="grimoire-sticker'+(t.id===bookSelected?' is-selected':'')+(known?'':' is-unknown')+'" data-act="bookPick" data-arg="'+t.id+'">'+
    art(t.assetId,'sprite sticker-art',false,{lazy:true,hidden:!known,decorative:true})+
    '<span>'+(known?toyName(t.id):L('未発見','Unknown','Desconocido','Desconhecido','尚未發現','미발견'))+'</span>'+
   '</button>';
  });
  const curLoc=locToy(cur.id);
  const known=g.catalog.toys.includes(cur.id);
  const candidates=Object.values(species).filter(s=>s.toy===cur.id).map(s=>spName(s.id));
  const mixes=fusion.filter(f=>f.toy===cur.id).map(f=>spName(f.id));
  const diffLabel=({
   '低':L('低','Common','Común','Comum','低','낮음'),
   '中':L('中','Uncommon','Poco común','Incomum','中','보통'),
   '高':L('高','Rare','Raro','Raro','高','높음')
  }[cur.acquisitionDifficulty]||cur.acquisitionDifficulty);
  leftPage='<div class="grimoire-portrait-frame">'+filigreeCorners()+art(cur.assetId,'sprite grimoire-hero-sprite',false,{hidden:!known,decorative:false})+'</div>'+
   '<div class="grimoire-detail-head"><div><small>'+curLoc.family+' · '+L('適性 ','Affinity: ','Afinidad: ','Afinidade: ','適性 ','적성: ')+curLoc.tendency+'</small><h3>'+(known?curLoc.name:L('未発見の玩具','Undiscovered Toy','Juguete sin descubrir','Brinquedo não descoberto','尚未發現的玩具','미발견 장난감'))+'</h3></div><span class="grimoire-state-stamp">'+(known?L('発見済み','Discovered','Descubierto','Descoberto','已發現','발견 완료'):L('未発見','Undiscovered','Sin descubrir','Não descoberto','尚未發現','미발견'))+'</span></div>'+
   '<div class="grimoire-detail-body"><p><b>'+L('入手先：','Found At: ','Dónde hallarlo: ','Onde encontrar: ','取得方式：','획득처: ')+'</b>'+toyOrigin(cur.id)+'</p>'+
   (known?'<p><b>'+L('外見：','Appearance: ','Apariencia: ','Aparência: ','外貌：','외형: ')+'</b>'+curLoc.appearance+'</p><p><b>'+L('入手難易度：','Rarity: ','Rareza: ','Raridade: ','取得難度：','획득 난이도: ')+'</b>'+diffLabel+'</p><p><b>'+L('通常覚醒：','Awakening: ','Despertar: ','Despertar: ','一般覺醒：','일반 각성: ')+'</b>'+candidates.join(sep())+'</p>'+(mixes.length?'<p><b>'+L('夢融合：','Dream Fusion: ','Fusión Onírica: ','Fusão Onírica: ','夢融合：','꿈 융합: ')+'</b>'+mixes.join(sep())+'</p>':''):'<p class="grimoire-muted">'+L('探索で宝箱や玩具地点を調べて見つけましょう。','Search chests and toy discovery sites during expeditions.','Explora cofres y rincones de juguetes durante tus expediciones.','Procure em baús e pontos de brinquedos durante as expedições.','在探索時調查寶箱或玩具發現地點尋找看看吧。','탐색 중 보물상자나 장난감 지점을 조사해 찾아보세요.')+'</p>')+'</div>';
 } else if(bookTab==='materials'){
  const list=Object.values(materials);
  const cur=list.find(m=>m.id===bookSelected)??list[0];
  bookSelected=cur.id;
  items=list.map(m=>{
   const known=g.catalog.materials.includes(m.id);
   return '<button type="button" class="grimoire-sticker is-mat'+(m.id===bookSelected?' is-selected':'')+(known?'':' is-unknown')+'" data-act="bookPick" data-arg="'+m.id+'">'+
    art(m.assetId,'sprite sticker-art',false,{lazy:true,hidden:!known,decorative:true})+
    '<span>'+(known?matName(m.id):L('未登録','Unknown','Sin registro','Não registrado','尚未登錄','미등록'))+'</span>'+
   '</button>';
  });
  const curLoc=locMaterial(cur.id);
  const known=g.catalog.materials.includes(cur.id);
  leftPage='<div class="grimoire-portrait-frame is-compact">'+filigreeCorners()+art(cur.assetId,'sprite grimoire-hero-sprite',false,{hidden:!known,decorative:false})+'</div>'+
   '<div class="grimoire-detail-head"><div><small>'+curLoc.type+' · '+star(cur.rarity)+'</small><h3>'+(known?curLoc.name:L('未登録の素材','Unrecorded Material','Material sin registrar','Material não registrado','尚未登錄的素材','미등록 소재'))+'</h3></div><span class="grimoire-state-stamp">'+L('所持 ×','Held ×','Tienes ×','Posse ×','持有 ×','보유 ×')+game.owns(g,cur.id)+'</span></div>'+
   '<div class="grimoire-detail-body"><p><b>'+L('入手先：','Sources: ','Fuentes: ','Fontes: ','取得方式：','획득처: ')+'</b>'+origin(cur.id)+'</p>'+
   (known?'<p><b>'+L('特徴：','Notes: ','Rasgos: ','Detalhes: ','特徵：','특징: ')+'</b>'+curLoc.appearance+'</p><p><b>'+L('説明：','Description: ','Descripción: ','Descrição: ','說明：','설명: ')+'</b>'+curLoc.desc+'</p><p><b>'+L('用途：','Uses: ','Usos: ','Usos: ','用途：','용도: ')+'</b>'+locMaterialUses(cur.id).join(sep())+'</p>':'<p class="grimoire-muted">'+L('探索や報酬で入手すると詳細が記されます。','Details appear once gathered from expeditions or rewards.','Los detalles se registran al conseguirlo en expediciones o recompensas.','Os detalhes aparecem após obtê-lo em expedições ou recompensas.','透過探索或獎勵獲得後便會記載詳情。','탐색이나 보상으로 획득하면 상세 정보가 기록됩니다.')+'</p>')+'</div>';
 } else if(bookTab==='recipes'){
  const list=Object.values(species).filter(s=>s.cost);
  const cur=list.find(s=>s.id===bookSelected)??list[0];
  bookSelected=cur.id;
  items=list.map(s=>{
   const st=game.recipeState(g,s);
   return '<button type="button" class="grimoire-row-card'+(s.id===bookSelected?' is-selected':'')+'" data-act="bookPick" data-arg="'+s.id+'">'+
    '<b>'+(st==='未発見'?L('未発見のレシピ','Undiscovered Recipe','Receta sin descubrir','Receita não descoberta','尚未發現的配方','미발견 레시피'):spName(s.id))+'</b><small>'+toyName(s.toy)+' · '+msg(st)+'</small>'+
   '</button>';
  });
  const st=game.recipeState(g,cur);
  leftPage='<div class="grimoire-portrait-frame is-compact">'+filigreeCorners()+art(cur.assetId,'sprite grimoire-hero-sprite',false,{hidden:st==='未発見'||!g.catalog.species.includes(cur.id),decorative:true})+'</div>'+
   '<div class="grimoire-detail-head"><div><small>'+toyName(cur.toy)+'</small><h3>'+(st==='未発見'?L('未発見のレシピ','Undiscovered Recipe','Receta sin descubrir','Receita não descoberta','尚未發現的配方','미발견 레시피'):spName(cur.id))+'</h3></div><span class="grimoire-state-stamp">'+msg(st)+'</span></div>'+
   '<div class="grimoire-detail-body">'+(st==='未発見'?'<p class="grimoire-muted">'+L('対応する原型玩具を見つけると候補が記されます。','Find the matching prototype toy to reveal candidate recipes.','Encuentra el juguete prototipo correspondiente para revelar candidaturas.','Encontre o brinquedo protótipo correspondente para revelar receitas candidatas.','找到對應的原型玩具後便會記下候選配方。','대응하는 원형 장난감을 찾으면 후보가 기록됩니다.')+'</p>':recipeDetails(cur,st!=='候補判明'))+'</div>';
 } else if(bookTab==='evolution'){
  const cur=evolution.find(e=>e.to===bookSelected)??evolution[0];
  bookSelected=cur.to;
  items=evolution.map(e=>'<button type="button" class="grimoire-row-card'+(e.to===bookSelected?' is-selected':'')+'" data-act="bookPick" data-arg="'+e.to+'"><b>'+spName(e.from)+' → '+spName(e.to)+'</b><small>'+(g.catalog.evolution.includes(e.to)?L('進化記録あり','Recorded','Registrado','Registrado','已有進化記錄','진화 기록 있음'):L('未達成','Unrecorded','Sin registrar','Não registrado','尚未達成','미달성'))+'</small></button>');
  leftPage='<div class="grimoire-evo-pair">'+art(species[cur.from].assetId,'sprite',false,{decorative:true})+'<span>→</span>'+art(species[cur.to].assetId,'sprite',false,{hidden:!g.catalog.evolution.includes(cur.to),decorative:true})+'</div>'+
   '<div class="grimoire-detail-head"><div><small>'+L('進化の記録','Evolution Record','Registro de Evolución','Registro de Evolução','進化記錄','진화 기록')+'</small><h3>'+spName(cur.from)+' → '+spName(cur.to)+'</h3></div><span class="grimoire-state-stamp">'+(g.catalog.evolution.includes(cur.to)?L('記録済み','Recorded','Registrado','Registrado','已記錄','기록 완료'):L('未達成','Unrecorded','Sin registrar','Não registrado','尚未達成','미달성'))+'</span></div>'+
   '<div class="grimoire-detail-body"><p><b>'+L('条件：','Requirements: ','Requisitos: ','Requisitos: ','條件：','조건: ')+'</b>'+msg(game.evolutionConditions(cur))+'</p>'+cost(cur.cost,false)+'</div>';
 } else if(bookTab==='fusion'){
  const cur=fusion.find(f=>f.id===bookSelected)??fusion[0];
  bookSelected=cur.id;
  items=fusion.map(f=>'<button type="button" class="grimoire-row-card'+(f.id===bookSelected?' is-selected':'')+'" data-act="bookPick" data-arg="'+f.id+'"><b>'+(g.catalog.fusion.includes(f.id)?spName(f.id):L('未検証の夢融合','Unverified Fusion','Fusión sin verificar','Fusão não verificada','尚未驗證的夢融合','미검증 꿈 융합'))+'</b><small>'+f.donors.map(d=>locAttr(d)).join(' × ')+' · R'+f.rank+'</small></button>');
  const known=g.catalog.fusion.includes(cur.id);
  leftPage='<div class="grimoire-portrait-frame is-compact">'+filigreeCorners()+art(species[cur.id].assetId,'sprite grimoire-hero-sprite',false,{hidden:!known,decorative:true})+'</div>'+
   '<div class="grimoire-detail-head"><div><small>'+cur.donors.map(d=>locAttr(d)).join(' × ')+' · '+L('研究ランク ','Rank ','Rango ','Nível ','研究等級 ','연구 랭크 ')+cur.rank+'</small><h3>'+(known?spName(cur.id):L('未検証の夢融合','Unverified Fusion','Fusión sin verificar','Fusão não verificada','尚未驗證的夢融合','미검증 꿈 융합'))+'</h3></div><span class="grimoire-state-stamp">'+(known?L('検証済み','Verified','Verificada','Verificada','已驗證','검증 완료'):L('未検証','Unverified','Sin verificar','Não verificada','尚未驗證','미검증'))+'</span></div>'+
   '<div class="grimoire-detail-body"><p>'+L('融合元の個体は消滅せず研究所に残ります。','Partner Toymel stay safely in your workshop.','Los Toymel participantes permanecen a salvo en tu taller.','Os Toymel participantes continuam a salvo na oficina.','參與融合的夥伴不會消失，會平安留在工房中。','융합에 참여한 개체는 사라지지 않고 공방에 남습니다.')+'</p>'+(known?cost(cur.cost,false):'<p class="grimoire-muted">'+L('夢融合を行うと記録が開示されます。','Perform Dream Fusion to reveal the full record.','Realiza la Fusión Onírica para revelar el registro completo.','Realize a Fusão Onírica para revelar o registro completo.','進行夢融合後便會公開完整記錄。','꿈 융합을 진행하면 상세 기록이 공개됩니다.')+'</p>')+'</div>';
 } else if(bookTab==='areas'){
  const cur=areas.find(a=>String(a.id)===String(bookSelected))??areas[0];
  bookSelected=String(cur.id);
  items=areas.map(a=>'<button type="button" class="grimoire-row-card'+(String(a.id)===String(bookSelected)?' is-selected':'')+'" data-act="bookPick" data-arg="'+a.id+'"><b>'+areaName(a.id)+'</b><small>'+msg(game.regionStatus(g,a.id))+'</small></button>');
  leftPage='<div class="grimoire-area-thumb">'+art('area-'+cur.id,'',false,{decorative:true,fallbackHtml:areaBackdropSvg(cur.id)})+'</div>'+
   '<div class="grimoire-detail-head"><div><small>'+L(cur.aff+'の記憶',locAttr(cur.aff)+' Memory','Memoria de '+locAttr(cur.aff),'Memória de '+locAttr(cur.aff),locAttr(cur.aff)+'之記憶',locAttr(cur.aff)+'의 기억')+'</small><h3>'+areaName(cur.id)+'</h3></div><span class="grimoire-state-stamp">'+msg(game.regionStatus(g,cur.id))+'</span></div>'+
   '<div class="grimoire-detail-body">'+researchChecklist(cur.id)+(g.done.includes(cur.id)?'<p>'+locMaintenance(cur.id,regionalResearch[cur.id].maintenance)+'</p>':'')+button(L('地域の詳細を見る','Region Details','Detalles de región','Detalhes da região','查看區域詳情','지역 상세 보기'),'region',cur.id,'brass-btn')+'</div>';
 }

 const isListGrid=['recipes','evolution','fusion','areas'].includes(bookTab);
 const activeBookLabel=bookKindLabel(bookKinds[tabIndex]);
 return '<main class="grimoire-stage stage-root'+(isFinal('fg-book-props')?' has-fg-book-props':'')+'">'+
  '<div class="stage-layer layer-bg">'+art('scene-book','grimoire-bg-art',false,{decorative:true,fallbackHtml:bookBackdropSvg()})+'</div>'+
  '<div class="stage-layer layer-fg grimoire-props-fg" aria-hidden="true">'+optionalArt('fg-book-props','fg-book-props-layer')+'</div>'+
  '<div class="stage-layer layer-hud grimoire-hud">'+
   '<header class="grimoire-topbar">'+
    '<div class="ritual-title-cluster">'+
     '<button type="button" class="icon-circle-btn ritual-back-btn" data-act="nav" data-arg="lab" title="'+L('研究所へ戻る','Back to Workshop','Volver al taller','Voltar à oficina','返回工房','공방으로 돌아가기')+'" aria-label="'+L('研究所へ戻る','Back to Workshop','Volver al taller','Voltar à oficina','返回工房','공방으로 돌아가기')+'">'+svgIcon('back','ico')+'</button>'+
     '<div class="ritual-title-banner"><span class="ritual-kicker">Research Grimoire</span><h2>'+L('トイメルの研究図鑑','Toymel Research Grimoire','Grimorio de Estudio Toymel','Grimório de Pesquisa Toymel','托伊梅爾研究圖鑑','토이멜 연구 도감')+'</h2></div>'+
    '</div>'+
    '<div class="grimoire-top-tools">'+
     '<span class="hud-chip">'+svgIcon('book','ico')+L('総達成率 ','Completion ','Progreso ','Progresso ','總達成率 ','전체 달성률 ')+'<b>'+totalPct+'%</b></span>'+
     '<span class="hud-chip">'+activeBookLabel+' <b>'+g.catalog[bookTab].length+'</b> / '+counts[tabIndex]+'</span>'+
     '<div class="grimoire-goal-select">'+select('target-species',[['',L('収集目標：なし','Goal: None','Meta: Ninguna','Meta: Nenhuma','收集目標：無','수집 목표: 없음')],...Object.values(species).map(s=>[s.id,L('目標：','Goal: ','Meta: ','Meta: ','目標：','목표: ')+spName(s.id)])],g.target??'',L('収集目標','Collection Goal','Meta de colección','Meta de coleção','收集目標','수집 목표'))+'</div>'+
     getFullscreenButtonMarkup('bar')+
    '</div>'+
   '</header>'+
   '<div class="grimoire-desk">'+
    '<nav class="grimoire-bookmarks" aria-label="'+L('図鑑カテゴリ','Grimoire Categories','Categorías del Grimorio','Categorias do Grimório','圖鑑分類','도감 카테고리')+'">'+
     bookKinds.map(entry=>'<button type="button" class="bookmark-tab'+(entry[0]===bookTab?' is-active':'')+'" data-act="bookTab" data-arg="'+entry[0]+'">'+svgIcon(entry[2],'ico')+'<span>'+bookKindLabel(entry)+'</span></button>').join('')+
    '</nav>'+
    '<div class="grimoire-spread">'+
     '<section class="grimoire-page grimoire-left" aria-label="'+L('詳細ページ','Details Page','Página de detalles','Página de detalhes','詳情頁','상세 페이지')+'">'+leftPage+collectionGoalDetails()+'</section>'+
     '<div class="grimoire-spine" aria-hidden="true"></div>'+
     '<section class="grimoire-page grimoire-right book-scroll" aria-label="'+L('一覧ページ','Index Page','Página de índice','Página de índice','目錄頁','목록 페이지')+'">'+
      (bookTab==='wild'&&g.legacyWildAreas.length?'<div class="grimoire-legacy-note">'+L('旧版の地域観察記録：','Legacy Regional Wildlife Records: ','Registros silvestres previos: ','Registros silvestres antigos: ','舊版區域野生觀察記錄：','구버전 지역 야생 관찰 기록: ')+g.legacyWildAreas.map(i=>areaName(i)).join(sep())+'</div>':'')+
      '<div class="'+(isListGrid?'grimoire-row-grid':'grimoire-sticker-grid')+'">'+items.join('')+'</div>'+
     '</section>'+
    '</div>'+
   '</div>'+
  '</div>'+
 '</main>';
}

/* ==========================================================================
   13. PARCHMENT RESEARCH NOTEBOOK (quest)
   ========================================================================== */
function quest(){
 const doneCount=g.claimed.length;
 return heading(
  L('研究課題 — ティティの研究ノート','Research Requests — Titi’s Notebook','Encargos — Cuaderno de Titi','Pedidos — Caderno da Titi','研究課題 — 蒂蒂的研究筆記本','연구 과제 — 티티의 연구 노트'),
  L('課題を達成して報酬を受け取ると研究ポイントが加算されます。','Complete requests and claim rewards to earn Research Points.','Completa encargos y recibe recompensas para ganar Puntos de Investigación.','Conclua pedidos e receba recompensas para ganhar Pontos de Pesquisa.','達成課題並領取獎勵後，即可累積研究點數。','과제를 달성하고 보상을 받으면 연구 포인트가 쌓입니다.'),
  '<span class="hud-chip">'+svgIcon('quest','ico')+L('達成 ','Completed ','Completados ','Concluídos ','已達成 ','달성 ')+'<b>'+doneCount+'</b> / '+missions.length+'</span>')+
 '<div class="ledger-grid">'+missions.map(m=>{
  const mLoc=locMission(m);
  const done=g.claimed.includes(m.id), progress=Math.min(m.n,game.missionProgress(g,m)), ready=!done&&progress>=m.n;
  return '<article class="ledger-card paper'+(done?' is-done':ready?' is-ready':'')+'"'+(done?' aria-label="'+escape(mLoc.title)+L('（達成済み）',' (Completed)',' (Completado)',' (Concluído)','（已達成）',' (달성 완료)')+'"':'')+'>'+
   '<div class="ledger-main">'+
    '<div class="ledger-head"><h3>'+mLoc.title+(done?'<span class="sr-only">'+L('（達成済み）',' (Completed)',' (Completado)',' (Concluído)','（已達成）',' (달성 완료)')+'</span>':'')+'</h3><span class="ledger-stamp '+(done?'is-done':ready?'is-ready':'')+'">'+(done?L('達成済み','Completed','Completado','Concluído','已達成','달성 완료'):ready?L('達成・受取可','Ready to Claim','Listo para cobrar','Pronto para receber','已達成・可領取','달성 · 수령 가능'):progress+' / '+m.n)+'</span></div>'+
    '<p class="ledger-desc">'+mLoc.desc+'</p>'+
    meter(progress,m.n)+
    '<div class="ledger-reward">'+gift(m.reward)+' <span class="ledger-rp">'+L('研究 +','RP +','PI +','PP +','研究 +','연구 +')+m.rp+' pt</span></div>'+
   '</div>'+
   '<div class="ledger-action">'+
    (done?'<span class="wax-seal" aria-hidden="true">'+(isFinal('ui-wax-seal')?art('ui-wax-seal','sprite wax-seal-art',false,{decorative:true}):svgIcon('seal','ico'))+'</span>':button(L('報酬を受取','Claim','Recibir','Receber','領取獎勵','보상 받기'),'claim',m.id,'primary',!ready))+
   '</div>'+
  '</article>';
 }).join('')+'</div>';
}

/* ==========================================================================
   14. VELVET TREASURE BOX & MATERIAL CABINET (bag)
   ========================================================================== */
function bag(){
 const known=Object.values(materials).filter(m=>g.catalog.materials.includes(m.id));
 const records='<details class="cabinet-drawer"><summary>'+svgIcon('quest','ico')+'<span>'+L('重要な研究記録（'+g.important.length+'件）','Important Research Notes ('+g.important.length+')','Notas de estudio clave ('+g.important.length+')','Notas importantes de pesquisa ('+g.important.length+')','重要研究記錄（'+g.important.length+' 則）','중요 연구 기록 ('+g.important.length+'건)')+'</span></summary>'+
  (g.important.length?'<div class="row cabinet-pills">'+g.important.map(s=>pill(escape(msg(s)))).join('')+'</div>':'<p class="muted">'+L('まだ記録がありません。','No notes recorded yet.','Aún no hay notas registradas.','Ainda não há notas registradas.','目前還沒有記錄。','아직 기록이 없습니다.')+'</p>')+'</details>';
 const toyBox='<details class="cabinet-drawer"><summary>'+svgIcon('repair','ico')+'<span>'+L('保管中の原型玩具（'+g.toys.length+'個）','Stored Prototype Toys ('+g.toys.length+')','Juguetes prototipo guardados ('+g.toys.length+')','Brinquedos protótipo guardados ('+g.toys.length+')','保管中的原型玩具（'+g.toys.length+' 個）','보관 중인 원형 장난감 ('+g.toys.length+'개)')+'</span></summary>'+
  (g.toys.length?'<div class="row cabinet-pills">'+g.toys.map(t=>pill(subject(toys[t.id].assetId,toyName(t.id))+(t.fixed?L(' · 修復済',' · Restored',' · Restaurado',' · Restaurado',' · 已修復',' · 수복 완료'):''))).join('')+'</div>':'<p class="muted">'+L('保管中の原型玩具はありません。','No prototype toys in storage.','No hay juguetes prototipo guardados.','Não há brinquedos protótipo guardados.','目前沒有保管中的原型玩具。','보관 중인 원형 장난감이 없습니다.')+'</p>')+'</details>';
 return heading(
  L('持ち物 — 宝石箱と素材棚','Satchel — Treasure Box & Material Cabinet','Bolsa — Cofre y Estante de Materiales','Bolsa — Caixa de Joias e Estante','隨身物品 — 寶石盒與素材櫃','소지품 — 보석함과 소재 선반'),
  L('集めた素材・原型玩具・重要な研究記録を一覧できます。','Browse your gathered materials, stored prototype toys, and key research notes.','Consulta tus materiales reunidos, juguetes guardados y notas de estudio.','Veja seus materiais coletados, brinquedos guardados e notas importantes.','可一覽收集到的素材、原型玩具與重要研究記錄。','모은 소재와 원형 장난감, 중요 연구 기록을 한눈에 볼 수 있습니다.'),
  '<span class="hud-chip">'+svgIcon('bag','ico')+L('発見素材 ','Materials Found ','Materiales ','Materiais ','已發現素材 ','발견 소재 ')+'<b>'+known.length+'</b> / '+Object.keys(materials).length+'</span>')+
 '<div class="cabinet-top ornate-panel">'+records+toyBox+'</div>'+
 '<div class="cabinet-grid">'+known.map(m=>{
  const mLoc=locMaterial(m.id);
  const qty=game.owns(g,m.id);
  return '<article class="cabinet-cell ornate-panel'+(qty===0?' is-empty':'')+'">'+
   '<div class="cabinet-cell-head">'+
    '<div class="cabinet-gem-frame">'+art('material-'+m.id,'sprite cabinet-mat-sprite',false,{lazy:true,decorative:true})+'</div>'+
    '<div class="cabinet-cell-title"><h3>'+mLoc.name+'</h3><small>'+mLoc.type+' · '+star(m.rarity)+'</small></div>'+
    '<span class="cabinet-qty">×'+qty+'</span>'+
   '</div>'+
   '<details class="cabinet-detail"><summary>'+L('説明・入手先','Description & Sources','Descripción y fuentes','Descrição e fontes','說明・取得方式','설명·획득처')+'</summary><p>'+mLoc.desc+'</p><small>'+origin(m.id)+'</small></details>'+
  '</article>';
 }).join('')+'</div>';
}

/* ==========================================================================
   15. GRAND FAIRY-TALE RECITAL HALL (contest)
   ========================================================================== */
function contest(){
 const p=g.pets.find(x=>String(x.uid)===contestPet)??g.pets[0], s=species[p.id];
 const themes=['rose','crystal','moon'];
 return heading(
  L('コンテスト — 夢色の発表会','Contests — Dreamlight Showcase','Concurso — Gala de Luz Onírica','Concurso — Gala de Luz Onírica','大賽 — 夢色發表會','콘테스트 — 꿈빛 발표회'),
  L('部門ごとのテーマに合うトイメルを舞台へ送り出しましょう。','Present a Toymel suited to each division’s theme on the grand stage.','Presenta en el escenario a un Toymel acorde al tema de cada categoría.','Apresente no palco um Toymel que combine com o tema de cada categoria.','讓符合各組主題的托伊梅爾站上華麗舞台吧。','각 부문 테마에 어울리는 토이멜을 무대에 세워 보세요.'))+
 '<section class="contest-banner ornate-panel">'+filigreeCorners()+
  '<div class="contest-pet-preview">'+art(s.assetId,'sprite contest-pet-sprite',false,{decorative:true})+'</div>'+
  '<div class="contest-pet-select">'+
   '<label class="ritual-select-label"><span>'+L('参加するトイメル','Participating Toymel','Toymel participante','Toymel participante','參賽的托伊梅爾','참가할 토이멜')+'</span>'+select('contest-pet',g.pets.map(x=>[x.uid,petName(x)+L('（'+species[x.id].attr+' · Lv.'+game.level(x)+' · 親密度'+x.bond+'）',' ('+locAttr(species[x.id].attr)+' · Lv.'+game.level(x)+' · Bond '+x.bond+')',' ('+locAttr(species[x.id].attr)+' · Nv.'+game.level(x)+' · Vínculo '+x.bond+')',' ('+locAttr(species[x.id].attr)+' · Nv.'+game.level(x)+' · Vínculo '+x.bond+')','（'+locAttr(species[x.id].attr)+' · Lv.'+game.level(x)+' · 親密度 '+x.bond+'）',' ('+locAttr(species[x.id].attr)+' · Lv.'+game.level(x)+' · 친밀도 '+x.bond+')')]),p.uid,L('参加するトイメル','Participating Toymel','Toymel participante','Toymel participante','參賽的托伊梅爾','참가할 토이멜'))+'</label>'+
   statline(game.values(p))+
  '</div>'+
 '</section>'+
 '<div class="contest-stages">'+game.contests.map((c,i)=>{
  const cLoc=locContest(c,i);
  return '<article class="contest-card ornate-panel is-'+themes[i]+'">'+filigreeCorners()+
   '<div class="contest-card-head"><div><small>'+L('テーマ：','Theme: ','Tema: ','Tema: ','主題：','테마: ')+attrLabel(c.attr)+'</small><h3>'+cLoc.name+'</h3></div><span class="contest-forecast">'+L('見込み ','Est. ','Est. ','Est. ','預估 ','예상 ')+'<b>'+game.contestScore(p,c)+'</b>'+L('点',' pts',' pts',' pts',' 分','점')+'</span></div>'+
   '<p class="muted contest-criteria">'+L('審査：','Judged On: ','Evaluación: ','Avaliação: ','評審項目：','심사: ')+c.stats.map(k=>locStat(stats[k])).join(isCjk()?'・':' · ')+L('・親密度',' · Bond',' · Vínculo',' · Vínculo','・親密度',' · 친밀도')+'</p>'+
   '<div class="contest-tiers">'+[false,true].map(advanced=>{
    const r=advanced?cLoc.advanced:cLoc, won=(advanced?g.advancedWins:g.wins).includes(i);
    const best=g.bestScores[i+':'+Number(advanced)];
    return '<div class="contest-tier'+(won?' is-won':'')+'">'+
     '<div class="contest-tier-head"><strong>'+(advanced?L('上級審査','Master Class','Clase Maestra','Classe Mestra','進階評審','상급 심사'):L('通常審査','Standard Class','Clase Estándar','Classe Padrão','一般評審','일반 심사'))+'</strong><span>'+L('合格 '+r.threshold+'点 ／ 最高 '+(best??'—'),'Pass '+r.threshold+' · Best '+(best??'—'),'Meta '+r.threshold+' · Récord '+(best??'—'),'Meta '+r.threshold+' · Recorde '+(best??'—'),'及格 '+r.threshold+' 分 ／ 最高 '+(best??'—'),'합격 '+r.threshold+'점 · 최고 '+(best??'—'))+'</span></div>'+
     (won?'<div class="contest-title-ribbon">'+svgIcon('contest','ico')+L('称号「'+r.title+'」','Title: “'+r.title+'”','Título: «'+r.title+'»','Título: “'+r.title+'”','稱號「'+r.title+'」','칭호 「'+r.title+'」')+'</div>':'<small class="contest-prize">'+L('初回報酬：','First-Time Prize: ','Premio inicial: ','Prêmio inicial: ','首次獎勵：','첫 입상 보상: ')+gift(r.reward)+(r.toy?sep()+subject(toys[r.toy].assetId,toyName(r.toy)):'')+'</small>')+
     button(advanced?L('上級審査に参加','Enter Master Class','Ir a Clase Maestra','Ir à Classe Mestra','參加進階評審','상급 심사 참가'):L('通常審査に参加','Enter Standard Class','Ir a Clase Estándar','Ir à Classe Padrão','參加一般評審','일반 심사 참가'),'contest',i+':'+Number(advanced),advanced?'violet':'primary',advanced&&!g.wins.includes(i))+
     (advanced&&!g.wins.includes(i)?'<small class="muted">'+L('通常審査に合格すると解放','Unlocks after passing Standard Class','Se desbloquea al superar la Clase Estándar','Desbloqueia ao vencer a Classe Padrão','通過一般評審後解鎖','일반 심사에 합격하면 해금됩니다')+'</small>':'')+
    '</div>';
   }).join('')+'</div>'+
  '</article>';
 }).join('')+'</div>';
}

/* ==========================================================================
   ROUTER & RENDER PIPELINE
   ========================================================================== */
function storyScreen(){
 cachedLifeCandidates=getAvailableLifeStories(storyEngine,{screen:'lab',unbounded:true});
 const activePhen=getAllActivePhenomena();
 v33CachedObservable=scanObservablePhenomena(g,{simStory:sim.story,simEnabled:settings.simEnabled,activePhenomena:activePhen}).filter(o=>!o.alreadyObserved);
 return renderStoryJournalScreen(g,storyEngine,{
  selectedChapterId:storyChapterId||null,
  journalTab:storyJournalTab,
  albumCategory:storyAlbumCategory,
  albumPetUid:storyAlbumPetUid,
  lifeCandidates:cachedLifeCandidates,
  lifeCategory:storyLifeCategory,
  lifePage:storyLifePage,
  v33FieldId,
  v33TaskId,
  v33PhenomId,
  v33ArchiveSub,
  activePhenomena:activePhen,
  failedArt
 });
}
const sections={lab,map,pets,repair:repairScreen,awaken:awakenScreen,craft:craftScreen,evolve:evolveScreen,fusion:fusionScreen,book,story:storyScreen,quest,contest,bag};
const shellScenes={map:'scene-expedition-atlas',pets:'scene-care',repair:'scene-workbench',craft:'scene-workbench',contest:'scene-contest'};

let lastRenderedScreenKey='';
function render(preserveScroll=true){
 syncAudioContext(false);
 document.documentElement.dataset.reduce=String(settings.reduce);
 let html;
 if(awakenAnim)html=awakenCinematicScreen();
 else if(screen==='title')html=title();
 else if(screen==='opening')html=opening();
 else if(screen==='choose')html=starterScreen();
 else if(screen==='tutorial'){
  html=g.toys.some(t=>t.fixed)?awakenScreen(true):'<main class="tutorial stack"><div class="row spread"><span class="ritual-kicker">Tutorial</span><div class="row topbar-right-actions">'+getFullscreenButtonMarkup('bar')+button(L('タイトル','Title','Título','Título','標題畫面','타이틀'),'title','','brass-btn')+'</div></div>'+repairScreen(true)+'</main>';
 }else if(screen==='lab'){
  html=lab();
 }else if(screen==='awaken'){
  html=awakenScreen(false);
 }else if(screen==='map'&&g.trip){
  html=expeditionStage();
 }else if(screen==='book'){
  html=book();
 }else{
  const n=nav.find(n=>n[0]===screen);
  html=shell(n?.[3]>game.rank(g)?heading(navLabel(n[0],n[2]),L('研究ランク '+n[3]+' で解放','Unlocks at Research Rank '+n[3],'Se desbloquea en Rango '+n[3],'Desbloqueia no Nível '+n[3],'研究等級 '+n[3]+' 開放','연구 랭크 '+n[3]+'에서 해금'))+none(L('探索先の環境修復、新種の発見、研究課題の報酬で研究ポイントを集めます。','Earn Research Points by restoring expedition regions, discovering new species, and claiming research requests.','Gana Puntos de Investigación restaurando regiones, descubriendo especies y completando encargos.','Ganhe Pontos de Pesquisa restaurando regiões, descobrindo espécies e concluindo pedidos.','透過修復探索區域的環境、發現新物種與領取研究課題報酬，即可累積研究點數。','탐색 지역 환경 복원, 신종 발견, 연구 과제 보상으로 연구 포인트를 모아 보세요.')):sections[screen]?.()??lab(),shellScenes[screen]??'');
 }
 const screenKey=awakenAnim?'awakenAnim':(screen==='map'&&g?.trip?'trip:'+g.trip.index:screen);
 const screenChanged=Boolean(lastRenderedScreenKey)&&screenKey!==lastRenderedScreenKey;
 lastRenderedScreenKey=screenKey;
 const focused=document.activeElement;
 const focusAction=app.contains(focused)&&focused?.dataset.act;
 const focusArg=focused?.dataset?.arg;
 const focusId=app.contains(focused)&&focused?.id;
 const selectors=['.view','.tutorial','.trip-detail','.pet-list','.pet-detail','.book-scroll','.grimoire-left','.ritual-recipe-scroll'];
 const openLoot=preserveScroll&&app.querySelector('.trip-loot')?.open;
 const positions=selectors.map(sel=>app.querySelector(sel)?.scrollTop??0);
 app.innerHTML=html;
 if(screenChanged&&!settings.reduce&&app.firstElementChild){
  app.firstElementChild.classList.add('stage-enter');
 }
 if(openLoot){const loot=app.querySelector('.trip-loot');if(loot)loot.open=true;}
 if(preserveScroll)selectors.forEach((sel,i)=>{const el=app.querySelector(sel);if(el)el.scrollTop=positions[i];});
 if(focusId)document.getElementById(focusId)?.focus({preventScroll:true});
 else if(focusAction){
  [...app.querySelectorAll('[data-act]')].find(el=>el.dataset.act===focusAction&&el.dataset.arg===focusArg&&!el.disabled)?.focus({preventScroll:true});
 }
 const simScreen=awakenAnim?'awaken':(screen==='map'&&g?.trip?'expedition':screen);
 try{sim.syncContext(g,simScreen,app);}catch(err){console.error('[sim.syncContext]',err);}
 if(simScreen==='lab'&&settings.simEnabled)syncLabResidentNodes();
 renderPwaOverlay();
 ensureDebugDrawer();
}

function ensureDebugDrawer(){
 let el=document.getElementById('sim-debug');
 if(!settings.debugPanel){if(el)el.hidden=true;return;}
 if(!el){
  el=document.createElement('aside');
  el.id='sim-debug';
  el.className='sim-debug-drawer';
  el.innerHTML='<div class="sim-debug-bar"><strong>Ver.4.1 Sim Debug</strong><div class="sim-debug-btns"><button type="button" data-simdbg="pause"></button><button type="button" data-simdbg="step"></button><button type="button" data-simdbg="seed">Seed=42</button><button type="button" data-simdbg="phenom"></button><button type="button" data-simdbg="close"></button></div></div><pre class="sim-debug-pre"></pre>';
  el.addEventListener('click',e=>{
   const cmd=e.target.closest('[data-simdbg]')?.dataset.simdbg;
   if(!cmd)return;
   if(cmd==='pause')sim.clock.setPaused(!sim.clock.paused);
   else if(cmd==='step')sim.stepSimulation(10,0.1);
   else if(cmd==='seed')sim.setSeed(42);
   else if(cmd==='phenom')sim.triggerDebugPhenomenon();
   else if(cmd==='close'){settings.debugPanel=false;sim.configure(settings);persistSettings();el.hidden=true;}
   sim._renderDebugPanel();
  });
  document.body.appendChild(el);
 }
 const setTxt=(sel,txt)=>{const node=el.querySelector(sel);if(node)node.textContent=txt;};
 setTxt('[data-simdbg="pause"]',L('一時停止/再開','Pause/Resume','Pausar/Reanudar','Pausar/Retomar','暫停／繼續','일시정지/재개'));
 setTxt('[data-simdbg="step"]',L('+1秒','+1s','+1s','+1s','+1秒','+1초'));
 setTxt('[data-simdbg="phenom"]',L('現象発生','Spawn Phenom','Crear fenómeno','Gerar fenômeno','觸發現象','현상 발생'));
 setTxt('[data-simdbg="close"]',L('閉じる','Close','Cerrar','Fechar','關閉','닫기'));
 el.hidden=false;
 sim.attachDebugPanel(el);
}

function settingsDialog(){
 const curLang=getLang();
 const smartphonePwa=isSmartphonePwa();
 const fsHint=smartphonePwa
  ?L('ホーム画面のアプリモード（横画面・全画面）で起動中です。','Running in Home Screen app mode (landscape fullscreen).','Iniciado en modo app de pantalla de inicio (horizontal y completa).','Executando no modo app da tela inicial (paisagem em tela cheia).','目前以主畫面應用程式模式（橫向全螢幕）執行中。','홈 화면 앱 모드(가로 전체 화면)로 실행 중입니다.')
  :isStandaloneWebApp()
   ?L('ホーム画面のWebアプリ全画面モードで起動中です。','Running in Home Screen Web App fullscreen mode.','Iniciado en modo Web App a pantalla completa.','Executando em modo Web App de tela cheia.','目前以主畫面網頁應用程式全螢幕模式執行中。','홈 화면 웹 앱 전체 화면 모드로 실행 중입니다.')
   :(!isFullscreenSupported()&&isIosDevice()
    ?L('iPhoneではSafariの共有メニューから「ホーム画面に追加」すると全画面で遊べます。','On iPhone, use Safari’s Share menu → “Add to Home Screen” to play fullscreen.','En iPhone, usa el menú Compartir de Safari → «Añadir a pantalla de inicio» para jugar a pantalla completa.','No iPhone, use o menu Compartilhar do Safari → “Adicionar à Tela de Início” para jogar em tela cheia.','在 iPhone 上可從 Safari 分享選單點選「加入主畫面」，即可全螢幕遊玩。','iPhone에서는 Safari 공유 메뉴의 「홈 화면에 추가」로 전체 화면 플레이가 가능합니다.')
    :L('全画面表示と通常表示をいつでも切り替えられます。','Toggle between fullscreen and windowed display anytime.','Cambia entre pantalla completa y ventana en cualquier momento.','Alterne entre tela cheia e janela quando quiser.','隨時可切換全螢幕顯示與一般視窗顯示。','언제든 전체 화면과 일반 화면을 전환할 수 있습니다.'));
 const fsBtnHtml=shouldShowFullscreenButton()?getFullscreenButtonMarkup('dialog'):'';
 const offlineSummary=!pwaState.online
  ?L('オフライン動作中','Running offline','Funcionando sin conexión','Funcionando offline','離線運作中','오프라인 실행 중')
  :pwaState.artTotal>0
   ?(pwaState.offlineReady
    ?L('オフライン対応完了（公式画像 '+pwaState.artCached+' / '+pwaState.artTotal+'）','Ready for offline play ('+pwaState.artCached+' / '+pwaState.artTotal+' artwork cached)','Listo para jugar sin conexión ('+pwaState.artCached+' / '+pwaState.artTotal+' ilustraciones)','Pronto para jogar offline ('+pwaState.artCached+' / '+pwaState.artTotal+' ilustrações)','離線遊玩準備完成（正式插畫 '+pwaState.artCached+' / '+pwaState.artTotal+'）','오프라인 플레이 준비 완료 (공식 일러스트 '+pwaState.artCached+' / '+pwaState.artTotal+')')
    :L('オフライン素材を準備中（'+pwaState.artCached+' / '+pwaState.artTotal+'）','Preparing offline assets ('+pwaState.artCached+' / '+pwaState.artTotal+')','Preparando recursos sin conexión ('+pwaState.artCached+' / '+pwaState.artTotal+')','Preparando recursos offline ('+pwaState.artCached+' / '+pwaState.artTotal+')','正在準備離線素材（'+pwaState.artCached+' / '+pwaState.artTotal+'）','오프라인 리소스 준비 중 ('+pwaState.artCached+' / '+pwaState.artTotal+')'))
   :L('オンライン接続中','Online','En línea','Online','線上連線中','온라인 연결 중');
 const pwaVersionText=pwaState.version?(isCjk()?'（Ver.4.1 / '+escape(pwaState.version)+'）':' (Ver.4.1 / '+escape(pwaState.version)+')'):(isCjk()?'（Ver.4.1）':' (Ver.4.1)');
 const pwaActions=[
  !(pwaState.installed||pwaState.installMode==='installed')
   ?'<button type="button" class="btn plain" data-pwa-act="install">'+L('アプリとしてインストール','Install as App','Instalar como app','Instalar como app','安裝為應用程式','앱으로 설치')+'</button>'
   :'',
  pwaState.updateAvailable
   ?'<button type="button" class="btn primary" data-pwa-act="'+(screen==='title'?'applyUpdate':'titleAndUpdate')+'">'+(screen==='title'?L('今すぐ更新を反映','Apply Update Now','Aplicar actualización','Aplicar atualização agora','立即套用更新','지금 업데이트 적용'):L('タイトルへ戻って更新','Return to Title & Update','Volver al título y actualizar','Voltar ao título e atualizar','返回標題畫面並更新','타이틀로 돌아가 업데이트'))+'</button>'
   :'',
  '<button type="button" class="btn plain" data-pwa-act="checkUpdate"'+(pwaState.checkingUpdate?' disabled':'')+'>'+(pwaState.checkingUpdate?L('確認中…','Checking…','Comprobando…','Verificando…','檢查中…','확인 중…'):L('アップデート確認','Check for Updates','Buscar actualizaciones','Verificar atualizações','檢查更新','업데이트 확인'))+'</button>'
 ].filter(Boolean).join('');
 const langChoices=[['ja','日本語'],['en','English'],['es','Español'],['pt-BR','PT-BR'],['zh-TW','繁體中文'],['ko-KR','한국어']];
 const langRow='<div class="lang-setting-row"><div><strong>言語 / Language / Idioma / 語言 / 언어</strong><small class="muted">'+L('表示言語をいつでも切り替えられます。','Switch display language anytime without resetting progress.','Cambia el idioma en cualquier momento sin perder tu progreso.','Troque o idioma quando quiser sem perder seu progresso.','隨時可切換顯示語言，不會影響目前的遊戲進度。','진행 상황을 유지한 채 언제든 표시 언어를 바꿀 수 있습니다.')+'</small></div><div class="lang-switch-group" role="group" aria-label="Language">'+langChoices.map(([code,label])=>'<button type="button" class="lang-btn'+(curLang===code?' is-active':'')+'" data-act="setLang" data-arg="'+code+'" aria-pressed="'+(curLang===code)+'">'+label+'</button>').join('')+'</div></div>';
 const body=langRow+
 '<div class="divider"></div>'+
 '<div class="fs-setting-row"><div><strong>'+L('画面表示','Display','Pantalla','Tela','畫面顯示','화면 표시')+'</strong><small class="muted">'+fsHint+'</small></div>'+fsBtnHtml+'</div>'+
 '<div class="pwa-setting-box"><div class="pwa-setting-head"><strong>'+L('アプリ・アップデート','App & Updates','App y actualizaciones','App e atualizações','應用程式與更新','앱 및 업데이트')+'</strong><span class="pwa-version-chip">'+(pwaState.installed?L('PWAアプリ','PWA App','App PWA','App PWA','PWA 應用程式','PWA 앱'):L('ブラウザー版','Web Version','Versión web','Versão web','瀏覽器版','브라우저 버전'))+pwaVersionText+'</span></div><small class="muted">'+offlineSummary+'</small><div class="row pwa-setting-actions">'+pwaActions+'</div></div>'+
 '<div class="divider"></div>'+
 '<label>BGM <output>'+settings.music+'%</output><input type="range" id="music" min="0" max="100" value="'+settings.music+'"></label><label>'+L('環境音','Ambient','Ambiente','Ambiente','環境音','환경음')+' <output>'+settings.ambient+'%</output><input type="range" id="ambient" min="0" max="100" value="'+settings.ambient+'"></label><label>'+L('効果音','Sound FX','Efectos','Efeitos','音效','효과음')+' <output>'+settings.sfx+'%</output><input type="range" id="sfx" min="0" max="100" value="'+settings.sfx+'"></label>'+
 '<label class="row"><input type="checkbox" id="mute" '+(settings.mute?'checked':'')+'>'+L('音をミュートする','Mute all audio','Silenciar todo el audio','Silenciar todo o áudio','靜音所有聲音','모든 소리 음소거')+'</label><label class="row"><input type="checkbox" id="reduce" '+(settings.reduce?'checked':'')+'>'+L('演出を軽減する','Reduce motion','Reducir animaciones','Reduzir animações','減輕動態演出','연출 모션 줄이기')+'</label>'+
 '<div class="divider"></div>'+
 '<label class="row"><input type="checkbox" id="simEnabled" '+(settings.simEnabled?'checked':'')+'>'+L('トイメルの自律生活を有効にする','Enable autonomous Toymel life','Activar vida autónoma de los Toymel','Ativar vida autônoma dos Toymel','開啟托伊梅爾自主生活模擬','토이멜 자율 생활 켜기')+'</label>'+
 '<label class="row"><input type="checkbox" id="simAudio" '+(settings.simAudio?'checked':'')+'>'+L('自律行動の小さな効果音を鳴らす','Play subtle sounds for autonomous actions','Sonidos suaves para acciones autónomas','Sons suaves para ações autônomas','播放自主行動的細微音效','자율 행동 잔잔한 효과음 켜기')+'</label>'+
 '<div class="row sim-setting-selects"><label>'+L('環境演出','Ambience FX','Efectos ambient.','Efeitos de ambiente','環境演出','환경 연출')+select('envIntensity',[['low',L('ひかえめ','Low','Suave','Suave','柔和','은은함')],['normal',L('標準','Normal','Normal','Normal','標準','표준')],['high',L('華やか','Vivid','Intenso','Intenso','華麗','화려함')]],settings.envIntensity,L('環境演出の強度','Environment FX intensity','Intensidad ambiental','Intensidade ambiental','環境演出強度','환경 연출 강도'))+'</label><label>'+L('粒子量','Particles','Partículas','Partículas','粒子數量','입자 밀도')+select('particleDensity',[['low',L('少なめ','Few','Pocas','Poucas','較少','적음')],['normal',L('標準','Normal','Normal','Normal','標準','표준')],['high',L('多め','Rich','Muchas','Muitas','豐富','많음')]],settings.particleDensity,L('パーティクル量','Particle density','Densidad de partículas','Densidade de partículas','粒子密度','입자 밀도'))+'</label></div>'+
 '<label class="row"><input type="checkbox" id="debugPanel" '+(settings.debugPanel?'checked':'')+'>'+L('開発用シミュレーション監視パネルを表示','Show developer simulation monitor','Mostrar monitor de simulación (desarrollador)','Mostrar monitor de simulação (desenvolvedor)','顯示開發用模擬監控面板','개발자용 시뮬레이션 모니터 표시')+'</label>'+
 '<div class="divider"></div><p class="muted">'+L('進行はこの端末に自動保存されます。ブラウザー版とアプリ版の間でセーブを移す際は書き出し・読み込みをご利用ください。','Progress is auto-saved to this device. Use Export and Import to transfer saves between the browser and installed app.','El progreso se guarda automáticamente en este dispositivo. Usa Exportar e Importar para mover partidas entre el navegador y la app.','O progresso é salvo automaticamente neste aparelho. Use Exportar e Importar para transferir o save entre o navegador e o app.','遊戲進度會自動儲存在此裝置中。若要在瀏覽器版與應用程式版之間移轉存檔，請使用匯出與匯入功能。','진행 상황은 이 기기에 자동 저장됩니다. 브라우저와 앱 사이에 세이브를 옮길 때는 내보내기·불러오기를 이용해 주세요.')+'</p><div class="row">'+button(L('セーブを書き出す','Export Save','Exportar partida','Exportar save','匯出存檔','세이브 내보내기'),'export','','plain',!g)+button(L('セーブを読み込む','Import Save','Importar partida','Importar save','匯入存檔','세이브 불러오기'),'import','','plain')+(storageGet(game.LEGACY_BACKUP)?button(L('旧v1セーブを書き出す','Export Legacy v1 Save','Exportar partida v1','Exportar save v1','匯出舊版 v1 存檔','구 v1 세이브 내보내기'),'exportLegacy',1):'')+(storageGet(game.VERSION2_BACKUP)?button(L('移行前のVer.2.0を書き出す','Export Pre-Migration v2.0 Save','Exportar partida v2.0','Exportar save v2.0','匯出遷移前 Ver.2.0 存檔','이관 전 Ver.2.0 내보내기'),'exportLegacy',2):'')+'</div>'+
 '<div class="divider"></div><p class="settings-credit"><span>'+L('ゆめいろトイラボ Ver.4.1 ／ 制作：Tovrinea Studio','Yumeiro Toy Lab Ver.4.1 · Created by Tovrinea Studio','Yumeiro Toy Lab Ver.4.1 · Creado por Tovrinea Studio','Yumeiro Toy Lab Ver.4.1 · Criado por Tovrinea Studio','夢色玩具工房 Ver.4.1 ／ 製作：Tovrinea Studio','꿈빛 토이랩 Ver.4.1 · 제작: Tovrinea Studio')+'</span><span class="settings-credit-copy">© 2026 Tovrinea Studio</span></p>';
 popup(L('設定','Settings','Ajustes','Ajustes','設定','설정'),body);
}
function newGame(){
 close();storyBgmOverride=null;storyEngine.resetTransient();renderStoryLayer({active:false});
 g=game.fresh();ensureSimState(g);ensureStoryState(g);ensureV33State(g);sim.bindGameState(g);storyEngine.bindContext({g,simStory:sim.story,simEnabled:settings.simEnabled});
 sim.setObservedLabPet?.(null);labInteraction=null;petId=null;ownFilter='';donors=['',''];fusionToy='';contestPet='';bookSelected='';storyChapterId='';storyJournalTab='chapters';storyAlbumCategory='all';storyAlbumPetUid=null;cachedLifeCandidates=[];cachedMapEcoCandidates=[];cachedExpEcoCandidates=[];storyLifeCategory='all';storyLifePage=1;v33FieldId='L';v33TaskId=null;v33PhenomId=null;v33ArchiveSub='records';v33CachedObservable=[];pendingReturnToast='';
 save();resume();
}
function changed(){save();render();}
function celebration(p,verb){
 const s=species[p.id];
 const isSpecial=s.rarity>=4||['夢融合','進化','Dream Fusion','Evolution','Fusión Onírica','Evolución','Fusão Onírica','Evolução','夢之融合','꿈 융합','진화'].includes(verb);
 sound(isSpecial?'rare':'magic',settings);
 popup(verb+L('！ ','! ','! ','! ','！','! ')+spName(p.id),art('species-'+p.id,'portrait sprite-stage flash',false)+speciesMeta(s)+statline(game.values(p)),button(L('つづける','Continue','Continuar','Continuar','繼續','계속하기'),'close','','primary'));
}
function finishExpedition(forced=false){
 close();
 const preReturnContext=g?.trip?{
  areaId:g.trip.index,
  repairUserUid:g.trip.repairUser??null,
  tripPartyUids:Array.isArray(g.party)?[...g.party]:[],
  tripUsedSkillUids:[...new Set([
   ...Object.values(g.trip.usedAt||{}).flat(),
   ...(Number.isInteger(g.trip.repairUser)?[g.trip.repairUser]:[])
  ])]
 }:null;
 const tripUsedSkills=preReturnContext
  ?[...new Set(preReturnContext.tripUsedSkillUids.map(u=>species[g.pets.find(p=>p.uid===u)?.id]?.skill).filter(Boolean))]
  :[];
 const result=game.returnLab(g,forced);
 if(!result)return;
 if(result.newGoal&&preReturnContext){
  recordAreaRestorationHistory(g,preReturnContext);
 }
 sim.onGameEvent('returnLab',{result});
 syncPostGameUnlock(g);
 const aLoc=locArea(result.a.id);
 if(!forced&&preReturnContext&&Number.isInteger(preReturnContext.areaId)){
  recordV33GameplayObs({
   dedupeKey:'return:'+g.tick+':'+preReturnContext.areaId+':'+result.count,
   kind:'returnLab',
   areaId:preReturnContext.areaId,
   phase:game.phase(g),
   petUids:preReturnContext.tripPartyUids,
   usedSkills:tripUsedSkills,
   summary:L(
    result.a.name+'の探索から帰還し、再生後の地域の様子と仲間たちの歩みを記録した。',
    'Returned from exploring '+aLoc.name+' and logged the restored region and our companions’ journey.',
    'Regresamos de explorar '+aLoc.name+' y registramos el estado restaurado de la región y el recorrido de nuestros compañeros.',
    'Retornamos da exploração de '+aLoc.name+' e registramos o estado restaurado da região e a jornada dos nossos companheiros.',
    '從'+aLoc.name+'的探索歸來，記錄了修復後的區域風貌與夥伴們的足跡。',
    aLoc.name+' 탐색에서 돌아와 복원된 지역의 모습과 동료들의 발자취를 기록했다.'
   )
  });
 }
 save();route('lab');
 storyEngine.bindContext({g,simStory:sim.story,simEnabled:settings.simEnabled,screen:'lab'});
 const storyStarted=storyEngine.evaluateTriggers({
  screen:'lab',
  trigger:'returnLab',
  triggerPayload:{
   result,
   repairUserUid:preReturnContext?.repairUserUid??null,
   tripPartyUids:preReturnContext?.tripPartyUids??null
  }
 });
 const records=result.records.map(id=>locResearchRecord(id,regionalResearch[result.a.id].required.find(r=>r.id===id).name));
 if(storyStarted){
  pendingReturnToast=result.ending
   ?L('世界に夢の光が戻りました！ 持ち帰り素材と記録を研究所へ収めました。','Dreamlight has returned to the world! Materials and field notes have been stored in the workshop.','¡La luz onírica ha regresado al mundo! Los materiales y notas se guardaron en el taller.','A luz onírica voltou ao mundo! Materiais e anotações foram guardados na oficina.','世界重拾了夢之光！帶回的素材與紀錄已收進工房。','세상에 꿈의 빛이 돌아왔습니다! 가져온 소재와 기록을 공방에 정리했습니다.')
   :L(
    result.a.name+'の環境修復が確定しました！'+(records.length?'（新規研究：'+records.join('・')+'）':''),
    'Restoration of '+aLoc.name+' is complete!'+(records.length?' (New Records: '+records.join(', ')+')':''),
    '¡Restauración de '+aLoc.name+' completada!'+(records.length?' (Nuevos registros: '+records.join(', ')+')':''),
    'Restauração de '+aLoc.name+' concluída!'+(records.length?' (Novos registros: '+records.join(', ')+')':''),
    aLoc.name+'的環境修復已完成！'+(records.length?'（新增研究：'+records.join('、')+'）':''),
    aLoc.name+'의 환경 복원이 확정되었습니다!'+(records.length?' (새 연구: '+records.join(', ')+')':'')
   );
  return;
 }
 const titleText=result.ending
  ?L('エンディング　夢が帰る場所','Ending — Where Dreams Return','Final — Donde regresan los sueños','Final — Onde os sonhos retornam','結局　夢歸之處','엔딩 — 꿈이 돌아가는 곳')
  :result.newGoal
   ?L('環境修復完了','Region Restored','Región restaurada','Região restaurada','環境修復完成','환경 복원 완료')
   :result.forced
    ?L('強制帰還','Emergency Return','Regreso de emergencia','Retorno de emergência','緊急返航','강제 귀환')
    :L('探索の成果','Expedition Report','Informe de expedición','Relatório de expedição','探索成果','탐색 성과');
 const summaryLines=[
  result.newGoal?L('ティティ「'+result.a.line+'」','Titi: “'+aLoc.line+'”','Titi: «'+aLoc.line+'»','Titi: “'+aLoc.line+'”','蒂蒂：「'+aLoc.line+'」','티티 「'+aLoc.line+'」'):'',
  result.count
   ?L(
    '調査 '+result.count+'地点 ／ 経験値 +'+result.xp+' ／ 親密度 +'+result.bond+' ／ 有効探索 '+Number(result.credit)+'回',
    'Surveyed '+result.count+(result.count===1?' site':' sites')+' · EXP +'+result.xp+' · Bond +'+result.bond+' · Field Credit +'+Number(result.credit),
    'Investigados '+result.count+(result.count===1?' punto':' puntos')+' · EXP +'+result.xp+' · Vínculo +'+result.bond+' · Crédito +'+Number(result.credit),
    'Pesquisados '+result.count+(result.count===1?' ponto':' pontos')+' · EXP +'+result.xp+' · Vínculo +'+result.bond+' · Crédito +'+Number(result.credit),
    '調查 '+result.count+' 個地點 ／ 經驗值 +'+result.xp+' ／ 親密度 +'+result.bond+' ／ 有效探索 '+Number(result.credit)+' 次',
    '조사 '+result.count+'개 지점 · 경험치 +'+result.xp+' · 친밀도 +'+result.bond+' · 유효 탐색 '+Number(result.credit)+'회'
   )
   :L('有効な成果がないため、経験値・親密度・有効探索回数の加算はありません。','No new discoveries were recorded, so no EXP, Bond, or Field Credit was awarded.','No hubo hallazgos nuevos, así que no se sumaron EXP, Vínculo ni Crédito de campo.','Não houve novas descobertas, então não foram somados EXP, Vínculo nem Crédito de campo.','因未取得有效成果，本次不加算經驗值、親密度與有效探索次數。','유효한 성과가 없어 경험치·친밀도·유효 탐색 횟수가 가산되지 않았습니다.'),
  result.canceledRepair?L('未確定の修復は取り消し、予約した素材を返却しました。','The pending restoration was canceled and its reserved materials were returned.','Se canceló la restauración pendiente y se devolvieron los materiales reservados.','A restauração pendente foi cancelada e os materiais reservados foram devolvidos.','尚未定案的修復已取消，並已退還預約的素材。','미확정 복원이 취소되어 예약한 소재가 반환되었습니다.'):'',
  result.ending?L('世界に夢の光が戻りました。研究と収集はこれからも続けられます。','Dreamlight has returned to the world. Your research and discoveries may continue freely.','La luz onírica ha regresado al mundo. Puedes seguir investigando y descubriendo libremente.','A luz onírica voltou ao mundo. Você pode continuar pesquisando e descobrindo livremente.','世界已重拾夢之光，往後依然能繼續自由研究與收集。','세상에 꿈의 빛이 돌아왔습니다. 연구와 수집은 앞으로도 자유롭게 계속할 수 있습니다.'):''
 ];
 const detail=[
  Object.keys(result.rewards).length?L('持ち帰り素材 ','Materials Gathered: ','Materiales reunidos: ','Materiais coletados: ','帶回素材 ','가져온 소재: ')+gift(result.rewards):'',
  result.toys.length?L('原型玩具 ','Antique Toys: ','Juguetes antiguos: ','Brinquedos antigos: ','原型玩具 ','원형 장난감: ')+result.toys.map(t=>subject(toys[t.id].assetId,toyName(t.id))).join(sep()):'',
  result.observed?L('野生観察 ','Wild Sighting: ','Avistamiento silvestre: ','Avistamento silvestre: ','野生觀察 ','야생 관찰: ')+spName(result.observed):'',
  records.length?L('新規研究 ','New Research: ','Nuevos estudios: ','Novas pesquisas: ','新增研究 ','새 연구: ')+records.join(sep()):''
 ];
 const returnSe=result.ending?'rare':result.newGoal?'goal':result.forced?'cancel':'reward';
 announce(titleText,summaryLines.filter(Boolean).join('<br>')+(detail.some(Boolean)?'<br>'+detail.filter(Boolean).join('<br>'):''),returnSe,result.ending?'event-ending':'');
}
const actions={
 setLang(lang){setLang(lang);},
 new(){if(g||invalidSave)popup(L('最初から遊ぶ','Start New Game','Nueva partida','Novo jogo','從頭開始','처음부터 시작'),'<p>'+L('現在のセーブデータを上書きします。','This will overwrite your current save data.','Esto sobrescribirá tu partida guardada actual.','Isso substituirá seu progresso salvo atual.','這將會覆蓋目前的存檔資料。','현재 세이브 데이터를 덮어씁니다.')+'</p>',button(L('キャンセル','Cancel','Cancelar','Cancelar','取消','취소'),'close')+button(L('上書きしてはじめる','Overwrite & Start','Sobrescribir e iniciar','Substituir e começar','覆蓋並開始','덮어쓰고 시작'),'newConfirm','','primary'));else newGame();},
 newConfirm:newGame,
 continue(){if(g)resume();},
 ackMigration(){g.migrationNotice=null;close();save();},
 title(){storyEngine.resetTransient();renderStoryLayer({active:false});route('title');},
 help(){popup(L('遊び方','How to Play','Cómo jugar','Como jogar','遊玩方式','플레이 방법'),L(
  '<ol><li>眠った玩具を修復し、素材を研究台に置いて覚醒させます。</li><li>探索で地図の隣接する地点を選び、行動力を使って調査します。</li><li>見つけたものを研究所に持ち帰り、育成して別のルートを試しましょう。</li><li>環境を修復して帰還すると、次のエリアへ進めます。</li><li>研究所の「物語・日誌」から全8章の進行確認とイベント回想を行えます。</li></ol>',
  '<ol><li>Restore dormant antique toys, then place materials on the Awakening Table to awaken a Toymel.</li><li>On expeditions, travel to adjacent landmarks on the map and spend Stamina to survey them.</li><li>Bring discoveries back to the workshop, care for your companions, and explore new routes.</li><li>Restore each region’s Dreamlight and return safely to unlock the next area.</li><li>Open the Research Journal in the workshop to track all 8 story chapters and replay memories.</li></ol>',
  '<ol><li>Restaura juguetes antiguos dormidos y coloca materiales en la Mesa de Despertar para dar vida a un Toymel.</li><li>En las expediciones, viaja a puntos cercanos del mapa y usa PA para investigarlos.</li><li>Lleva tus hallazgos al taller, cuida a tus compañeros y prueba nuevas rutas.</li><li>Restaura la luz onírica de cada región y regresa a salvo para abrir la siguiente.</li><li>Abre el Diario en el taller para seguir los 8 capítulos de la historia y revivir recuerdos.</li></ol>',
  '<ol><li>Restaure brinquedos antigos adormecidos e coloque materiais na Bancada de Despertar para despertar um Toymel.</li><li>Nas expedições, avance até pontos vizinhos no mapa e use PA para pesquisá-los.</li><li>Traga suas descobertas à oficina, cuide dos seus companheiros e tente novas rotas.</li><li>Restaure a luz onírica de cada região e volte em segurança para liberar a próxima área.</li><li>Abra o Diário na oficina para acompanhar os 8 capítulos da história e rever memórias.</li></ol>',
  '<ol><li>修復沉睡的古董玩具，在研究台上擺放素材喚醒托伊梅爾。</li><li>探索時選擇地圖上相鄰的地點，消耗行動力進行調查。</li><li>將找到的素材與玩具帶回星屑工房，培育夥伴並嘗試不同路線。</li><li>完成各區域的環境修復並平安返航，就能前往下一個區域。</li><li>從工房的「故事・日誌」可查看全 8 章進度並回顧劇情事件。</li></ol>',
  '<ol><li>잠든 앤티크 장난감을 수복하고, 연구대에 소재를 올려 토이멜을 각성시킵니다.</li><li>탐색에서는 지도의 인접한 지점을 선택해 행동력을 써서 조사합니다.</li><li>발견한 소재와 장난감을 별가루 공방에 가져와 동료를 돌보며 새로운 경로에 도전해 보세요.</li><li>각 지역의 환경을 복원하고 무사히 귀환하면 다음 지역으로 나아갈 수 있습니다.</li><li>공방의 「이야기·일지」에서 총 8장의 진행 현황과 이벤트 회상을 확인할 수 있습니다.</li></ol>'
 ));},
 settings:settingsDialog,close,
 next(){if(game.advanceOpening(g)){save();if(g.stage==='choose')resume();else render();}},
 pick(id){const s=species[id];if(!starters.includes(id))return;popup(toyName(s.toy),art('toy-'+s.toy,'portrait sprite-stage',false)+'<p>'+L(s.name+'の夢の核が眠っています。','The Dream Core of '+spName(id)+' slumbers softly inside.','El Núcleo de Sueño de '+spName(id)+' duerme suavemente en su interior.','O Núcleo de Sonho de '+spName(id)+' dorme serenamente aqui dentro.',spName(id)+'的夢之核正在其中靜靜沉睡。',spName(id)+'의 꿈의 핵이 고요히 잠들어 있습니다.')+'</p>',button(L('選び直す','Choose Another','Elegir otro','Escolher outro','重新選擇','다시 고르기'),'close')+button(L('この玩具を選ぶ','Choose This Toy','Elegir este juguete','Escolher este brinquedo','選擇這件玩具','이 장난감 선택'),'pickConfirm',id,'primary'));},
 pickConfirm(id){game.choose(g,id);close();save();resume();storyEngine.evaluateTriggers({screen:'tutorial',trigger:'chooseConfirm',triggerPayload:{starterId:id}});},
 nav(id){if(!Object.hasOwn(sections,id))return;if(g.trip&&id!=='map'){toast(L('研究所の設備は帰還後に使えます。','Workshop facilities are available once you return from your expedition.','Las mesas del taller estarán disponibles al regresar de tu expedición.','As bancadas da oficina ficarão disponíveis após voltar da expedição.','工房設施需等探索歸來後才能使用。','공방 시설은 탐색에서 귀환한 뒤에 이용할 수 있습니다.'));return;}route(id);},
 storyChapter(id){storyChapterId=id;render();},
 storyTab(id){storyJournalTab=id;render();},
 storyReplay(id){if(!storyEngine.startReplay(id))toast(L('この物語はまだ回想できません。','This story cannot be replayed yet.','Esta historia aún no se puede volver a ver.','Esta história ainda não pode ser revista.','這段故事目前尚未開放回顧。','이 이야기는 아직 회상할 수 없습니다.'));},
 storyLifeStart(idx){
  const cand=cachedLifeCandidates[Number(idx)];
  if(!cand||!startLifeStoryCandidate(storyEngine,cand))toast(L('いまはこの物語を開けませんでした。','This story could not be opened right now.','No se pudo abrir esta historia en este momento.','Não foi possível abrir esta história agora.','目前無法開啟這段故事。','지금은 이 이야기를 열 수 없습니다.'));
 },
 mapEcoStart(idx){
  const cand=cachedMapEcoCandidates[Number(idx)];
  if(!cand||!startLifeStoryCandidate(storyEngine,cand))toast(L('いまはこの観察記録を開けませんでした。','This field observation could not be opened right now.','No se pudo abrir esta observación ahora.','Não foi possível abrir esta observação agora.','目前無法開啟這筆觀察紀錄。','지금은 이 관찰 기록을 열 수 없습니다.'));
 },
 expEcoStart(idx){
  const cand=cachedExpEcoCandidates[Number(idx)];
  if(!cand||!startLifeStoryCandidate(storyEngine,cand))toast(L('いまはこの観察記録を開けませんでした。','This field observation could not be opened right now.','No se pudo abrir esta observación ahora.','Não foi possível abrir esta observação agora.','目前無法開啟這筆觀察紀錄。','지금은 이 관찰 기록을 열 수 없습니다.'));
 },
 v33LifeCat(id){storyLifeCategory=id||'all';storyLifePage=1;render();},
 v33LifePage(p){storyLifePage=Math.max(1,Number(p)||1);render();},
 v33Field(id){v33FieldId=id||'L';v33TaskId=null;render();},
 v33Task(id){v33TaskId=id||null;render();},
 v33SelectTask(id){
  if(setSelectedResearchTask(g,id||null)){sound('slot',settings);changed();toast(id?L('観察対象に設定しました。','Pinned as your active observation target.','Fijado como objetivo de observación activo.','Fixado como objetivo de observação ativo.','已設為目前的觀察目標。','관찰 대상으로 설정했습니다.'):L('観察対象を解除しました。','Cleared active observation target.','Objetivo de observación despejado.','Objetivo de observação removido.','已取消觀察目標。','관찰 대상 설정을 해제했습니다.'));}
 },
 v33ConfirmTask(id){
  const res=confirmResearchTask(g,id,{simStory:sim.story,simEnabled:settings.simEnabled});
  if(!res.ok){sound('notice',settings);toast(L('まだ成果確認の条件を満たしていません。','Requirements for logging this study are not met yet.','Aún no se cumplen los requisitos para registrar este estudio.','Ainda não foram cumpridos os requisitos para registrar este estudo.','尚未達成確認研究成果的條件。','아직 성과 확인 조건을 충족하지 않았습니다.'));return;}
  sound('se-story-key',settings);changed();
  const achNote=res.newAchievements?.length?L('（功績「'+res.newAchievements[0].title+'」獲得）',' (Achievement unlocked: “'+res.newAchievements[0].title+'”)',' (Logro obtenido: «'+res.newAchievements[0].title+'»)',' (Conquista obtida: “'+res.newAchievements[0].title+'”)','（獲得功績「'+res.newAchievements[0].title+'」）',' (업적 「'+res.newAchievements[0].title+'」 획득)'):'';
  toast(L(
   '高度研究「'+res.task.title+'」の成果をまとめました！'+achNote,
   'Logged findings for “'+res.task.title+'”!'+achNote,
   '¡Hallazgos registrados para «'+res.task.title+'»!'+achNote,
   'Descobertas registradas para “'+res.task.title+'”!'+achNote,
   '已整理進階研究「'+res.task.title+'」的成果！'+achNote,
   '심화 연구 「'+res.task.title+'」의 성과를 정리했습니다!'+achNote
  ));
 },
 v33ObserveNow(){
  const partyList=(g.party||[]).map(u=>petName(g.pets.find(p=>p.uid===u))).filter(Boolean);
  const res=recordObservation(g,{
   dedupeKey:'manual_lab:'+g.tick+':'+game.phase(g)+':'+(g.party||[]).join(','),
   kind:'coplay',
   areaId:null,
   phase:game.phase(g),
   petUids:g.party||[],
   isFreeObservation:true,
   summary:L(
    '星屑工房で'+((g.party||[]).map(u=>g.pets.find(p=>p.uid===u)?.name).filter(Boolean).join('・')||'仲間たち')+'の様子をじっくり観察し、日誌へ書き留めた。',
    'Watched '+(partyList.join(', ')||'our companions')+' closely in the Starlight Workshop and recorded their habits in the journal.',
    'Observamos de cerca a '+(partyList.join(', ')||'nuestros compañeros')+' en el Taller Estelar y anotamos sus costumbres en el diario.',
    'Observamos de perto '+(partyList.join(', ')||'nossos companheiros')+' na Oficina Estelar e anotamos seus hábitos no diário.',
    '在星屑工房細心觀察了'+(partyList.join('、')||'夥伴們')+'的模樣，並記錄進研究日誌。',
    '별가루 공방에서 '+(partyList.join(', ')||'동료들')+'의 모습을 찬찬히 관찰해 일지에 기록했다.'
   )
  },{simStory:sim.story,simEnabled:settings.simEnabled});
  if(res.duplicate){toast(L('この時間帯の工房観察はすでに記録済みです。探索や育成・休息のあとにまた観察しましょう。','Workshop observation for this time of day is already logged. Observe again after exploring, caring, or resting.','La observación del taller para esta hora ya está registrada. Vuelve tras explorar, cuidar o descansar.','A observação da oficina neste período já foi registrada. Observe novamente após explorar, cuidar ou descansar.','這個時段的工房觀察已經記錄過了。請在探索、培育或休息後再觀察吧。','이 시간대의 공방 관찰은 이미 기록했습니다. 탐색·돌보기·휴식 뒤에 다시 관찰해 보세요.'));return;}
  sound('care',settings);changed();
  toast(res.notices?.[0]||L('いまの星屑工房の様子を観察記録へ収めました。','Recorded your observation of the Starlight Workshop.','Observación del Taller Estelar guardada en el diario.','Observação da Oficina Estelar registrada no diário.','已將此刻星屑工房的樣貌收進觀察紀錄。','지금 별가루 공방의 모습을 관찰 기록에 담았습니다.'));
 },
 v33MapObserve(id){
  const aId=Number(id);
  if(!Number.isInteger(aId)||!areas[aId])return;
  const phase=g.trip?.phase??game.phase(g);
  const res=recordObservation(g,{
   dedupeKey:'manual_area:'+g.tick+':'+aId+':'+phase+':'+(g.party||[]).join(','),
   kind:'explore',
   areaId:aId,
   phase,
   petUids:g.party||[],
   usedSkills:[],
   isFreeObservation:true,
   summary:L(
    areas[aId].name+'（'+phases[phase]+'）の再生後の様子を現地で観察・記録した。',
    'Observed and recorded the restored landscape of '+areaName(aId)+' ('+phaseLabel(phase)+') on site.',
    'Observamos y registramos el paisaje restaurado de '+areaName(aId)+' ('+phaseLabel(phase)+') en el lugar.',
    'Observamos e registramos a paisagem restaurada de '+areaName(aId)+' ('+phaseLabel(phase)+') no local.',
    '實地觀察並記錄了'+areaName(aId)+'（'+phaseLabel(phase)+'）修復後的風景。',
    areaName(aId)+'('+phaseLabel(phase)+')의 복원된 풍경을 현장에서 관찰하고 기록했다.'
   )
  },{simStory:sim.story,simEnabled:settings.simEnabled});
  if(res.duplicate){toast(L('この地点・時間帯の観察はすでに記録済みです。','An observation for this region and time of day is already logged.','Ya registraste una observación de esta región en este horario.','Já existe uma observação desta região neste horário.','此區域在這個時段的觀察已經記錄過了。','이 지역과 시간대의 관찰은 이미 기록했습니다.'));return;}
  sound('care',settings);changed();
  toast(res.notices?.[0]||L(
   areas[aId].name+'の再生後観察を記録しました。',
   'Logged a post-restoration observation of '+areaName(aId)+'.',
   'Observación tras la restauración de '+areaName(aId)+' registrada.',
   'Observação pós-restauração de '+areaName(aId)+' registrada.',
   '已記錄'+areaName(aId)+'的修復後觀察。',
   areaName(aId)+'의 복원 후 관찰을 기록했습니다.'
  ));
 },
 v33Phenomenon(id){v33PhenomId=id||null;render();},
 v33ObservePhenom(idx){
  const cand=v33CachedObservable[Number(idx)];
  if(!cand){toast(L('観察できる魔法現象が見つかりませんでした。','No observable magical phenomenon was found.','No se encontró ningún fenómeno mágico observable.','Nenhum fenômeno mágico observável foi encontrado.','沒有找到可供觀察的魔法現象。','관찰할 수 있는 마법 현상을 찾지 못했습니다.'));return;}
  const res=observePhenomenonRecord(g,cand,{simStory:sim.story,simEnabled:settings.simEnabled});
  if(!res.ok){toast(res.duplicate?L('この現象はすでに記録済みです。','This phenomenon is already recorded.','Este fenómeno ya está registrado.','Este fenômeno já foi registrado.','這個現象已經記錄過了。','이 현상은 이미 기록했습니다.'):L('記録できませんでした。','Could not record this phenomenon.','No se pudo registrar este fenómeno.','Não foi possível registrar este fenômeno.','無法記錄這個現象。','기록할 수 없었습니다.'));return;}
  v33PhenomId=res.defId;sound('rare',settings);changed();
  const phName=locPhenomenon({id:res.defId,name:res.name}).name;
  toast(res.isFirstDiscovery
   ?L('魔法現象「'+res.name+'」を図鑑へ初記録しました！','First discovery! Recorded “'+phName+'” in the Phenomena Archive!','¡Primer hallazgo! «'+phName+'» registrado en el archivo de fenómenos.','Primeira descoberta! “'+phName+'” registrado no arquivo de fenômenos!','首度發現！已將魔法現象「'+phName+'」收錄進圖鑑！','첫 발견! 마법 현상 「'+phName+'」을(를) 도감에 기록했습니다!')
   :(res.comparisonLogged
    ?L('魔法現象「'+res.name+'」の比較観察を記録しました！','Logged a comparative observation of “'+phName+'”!','¡Observación comparativa de «'+phName+'» registrada!','Observação comparativa de “'+phName+'” registrada!','已記錄魔法現象「'+phName+'」的比較觀察！','마법 현상 「'+phName+'」의 비교 관찰을 기록했습니다!')
    :L('魔法現象「'+res.name+'」を再観察しました。','Observed “'+phName+'” again.','Volviste a observar «'+phName+'».','Você observou “'+phName+'” novamente.','再次觀察了魔法現象「'+phName+'」。','마법 현상 「'+phName+'」을(를) 다시 관찰했습니다.')));
 },
 v33ObserveActivePhenom(defId){
  const act=getAllActivePhenomena().find(p=>p.id===defId);
  if(!act){toast(L('現在発生中の現象が見つかりませんでした。','No active phenomenon was found right now.','No se encontró ningún fenómeno activo ahora.','Nenhum fenômeno ativo foi encontrado agora.','目前沒有找到正在發生的魔法現象。','현재 발생 중인 마법 현상을 찾지 못했습니다.'));return;}
  const evKey=act.eventId||`active:${act.id}:${act.areaId??(g.trip?.index??'lab')}:${Math.floor(act.startedAt||0)}`;
  const res=observePhenomenonRecord(g,{
   defId:act.id,
   eventId:evKey,
   areaId:Number.isInteger(act.areaId)?act.areaId:(g.trip?.index??null),
   phase:g.trip?.phase??game.phase(g),
   participants:Array.isArray(act.participants)?act.participants:[],
   isLiveActive:true,
   summary:act.desc
  },{simStory:sim.story,simEnabled:settings.simEnabled});
  if(!res.ok){toast(res.duplicate?L('この現象はすでに記録済みです。','This phenomenon is already recorded.','Este fenómeno ya está registrado.','Este fenômeno já foi registrado.','這個現象已經記錄過了。','이 현상은 이미 기록했습니다.'):L('記録できませんでした。','Could not record this phenomenon.','No se pudo registrar este fenómeno.','Não foi possível registrar este fenômeno.','無法記錄這個現象。','기록할 수 없었습니다.'));return;}
  sound('rare',settings);changed();
  const phName=locPhenomenon({id:res.defId,name:res.name}).name;
  toast(res.isFirstDiscovery
   ?L('魔法現象「'+res.name+'」を図鑑へ初記録しました！','First discovery! Recorded “'+phName+'” in the Phenomena Archive!','¡Primer hallazgo! «'+phName+'» registrado en el archivo de fenómenos.','Primeira descoberta! “'+phName+'” registrado no arquivo de fenômenos!','首度發現！已將魔法現象「'+phName+'」收錄進圖鑑！','첫 발견! 마법 현상 「'+phName+'」을(를) 도감에 기록했습니다!')
   :L('魔法現象「'+res.name+'」の観察を記録しました。','Logged observation of “'+phName+'”.','Observación de «'+phName+'» registrada.','Observação de “'+phName+'” registrada.','已記錄魔法現象「'+phName+'」的觀察。','마법 현상 「'+phName+'」의 관찰을 기록했습니다.'));
 },
 v33EquipTitle(id){
  if(equipResearchTitle(g,id||null)){sound('slot',settings);changed();toast(id?L('称号を設定しました。','Equipped researcher title.','Título de investigación equipado.','Título de pesquisa equipado.','已裝備研究稱號。','연구 칭호를 설정했습니다.'):L('称号表示を外しました。','Unequipped researcher title.','Título de investigación retirado.','Título de pesquisa removido.','已卸下研究稱號。','칭호 표시를 해제했습니다.'));}
 },
 v33ArchiveSub(id){v33ArchiveSub=id||'records';render();},
 v33StartPostGame(evId){
  if(!evId||storyEngine.isActive())return;
  const ev=storyEngine.getEvent(evId);
  if(!ev){toast(L('物語が見つかりませんでした。','Story event could not be found.','No se encontró el evento de historia.','Evento de história não encontrado.','找不到這段故事事件。','이야기 이벤트를 찾지 못했습니다.'));return;}
  const payload=Number.isInteger(ev.areaId)?{areaId:ev.areaId}:{};
  if(!storyEngine.canStartEvent(evId,{triggerPayload:payload})){
   toast(L('まだ解放条件を満たしていません。前提の物語や主要研究を進めましょう。','Unlock requirements not met yet. Advance prerequisite stories or key studies first.','Aún no cumples los requisitos. Avanza primero en historias previas o estudios clave.','Ainda não cumpre os requisitos. Avance primeiro nas histórias prévias ou estudos principais.','尚未達成開放條件，請先推進前置故事或主要研究。','아직 해금 조건을 충족하지 않았습니다. 선행 이야기나 주요 연구를 먼저 진행해 보세요.'));
   return;
  }
  if(storyEngine.startEvent(evId,{mode:'live',triggerPayload:payload}))return;
  toast(L('まだ解放条件を満たしていません。前提の物語や主要研究を進めましょう。','Unlock requirements not met yet. Advance prerequisite stories or key studies first.','Aún no cumples los requisitos. Avanza primero en historias previas o estudios clave.','Ainda não cumpre os requisitos. Avance primeiro nas histórias prévias ou estudos principais.','尚未達成開放條件，請先推進前置故事或主要研究。','아직 해금 조건을 충족하지 않았습니다. 선행 이야기나 주요 연구를 먼저 진행해 보세요.'));
 },
 storyAlbumCat(id){storyAlbumCategory=id||'all';render();},
 storyAlbumPet(uid){storyAlbumPetUid=uid===''?null:Number(uid);render();},
 openPetAlbum(uid){storyJournalTab='album';storyAlbumCategory='all';storyAlbumPetUid=Number(uid);route('story');},
 storyAlbumReplay(entryId){
  const view=buildMemoryAlbumView(g,{engine:storyEngine,simStory:sim.story,simEnabled:settings.simEnabled});
  const entry=view.entries.find(e=>e.id===entryId);
  if(!entry||!storyEngine.startAlbumReplay(entry))toast(L('この思い出は回想再生できません。','This memory cannot be replayed.','Este recuerdo no se puede reproducir.','Esta memória não pode ser reproduzida.','這段回憶無法進行回顧播放。','이 추억은 회상 재생할 수 없습니다.'));
 },
 repair(id){
  const t=g.toys.find(t=>t.uid===Number(id));
  if(!game.repair(g,Number(id)))return;
  recordV33GameplayObs({dedupeKey:'repair:'+g.tick+':'+t.uid,kind:'repair',petUids:g.party||[],summary:L(
   toys[t.id].name+'を丁寧に修復し、夢の核の響きを確かめた。',
   'Carefully restored '+toyName(t.id)+' and listened for the resonance of its Dream Core.',
   'Restauramos con esmero '+toyName(t.id)+' y escuchamos la resonancia de su Núcleo de Sueño.',
   'Restauramos com carinho '+toyName(t.id)+' e ouvimos a ressonância do seu Núcleo de Sonho.',
   '細心修復了'+toyName(t.id)+'，傾聽其中夢之核的共鳴。',
   toyName(t.id)+'을(를) 정성껏 수복하고 꿈의 핵이 울리는 소리를 확인했다.'
  )});
  selection=id;changed();
  announce(L('修復完了','Restoration Complete','Restauración completada','Restauração concluída','修復完成','수복 완료'),L(
   toys[t.id].name+'が覚醒できる状態になりました。',
   toyName(t.id)+' is now ready to be awakened.',
   toyName(t.id)+' ya está listo para despertar.',
   toyName(t.id)+' já está pronto para despertar.',
   toyName(t.id)+'現在已經可以進行喚醒了。',
   toyName(t.id)+'이(가) 각성할 수 있는 상태가 되었습니다.'
  ),'repair','toy-'+t.id);
 },
 toAwake(id){route('awaken',id);},
 inspectPet(id){petId=id;route('pets');},
 greetLabPet(id){
  const res=sim.greetLabPet(Number(id));
  if(!res){petId=id;route('pets');return;}
  const displayName=petName(res.pet);
  labInteraction={uid:res.pet.uid,petName:displayName,line:res.line,actionLabel:res.actionLabel};
  recordV33GameplayObs({dedupeKey:'lab_greet:'+g.tick+':'+res.pet.uid,kind:'lab_greet',petUids:[res.pet.uid],summary:L(
   '星屑工房で'+res.pet.name+'に声をかけ、暮らしの仕草を観察した。',
   'Greeted '+displayName+' in the Starlight Workshop and watched their daily habits.',
   'Saludamos a '+displayName+' en el Taller Estelar y observamos sus gestos cotidianos.',
   'Cumprimentamos '+displayName+' na Oficina Estelar e observamos seus gestos do dia a dia.',
   '在星屑工房向'+displayName+'打了招呼，觀察牠日常的舉動。',
   '별가루 공방에서 '+displayName+'에게 말을 걸며 일상의 몸짓을 관찰했다.'
  )});
  save();
  const card=app.querySelector('.ws-note-card');
  if(card){
   const w=card.querySelector('.ws-whisper');
   if(w)w.innerHTML='<b>'+escape(displayName)+'</b>'+(isJa()?'　':(isCjk()?'：':': '))+escape(res.line);
   let actRow=card.querySelector('.ws-sim-actions');
   if(!actRow){
    actRow=document.createElement('div');
    actRow.className='ws-sim-actions';
    w?.after(actRow);
   }
   actRow.innerHTML='<small class="ws-sim-state">'+escape(res.actionLabel)+'</small><button type="button" class="ws-sim-detail-btn" data-act="inspectPet" data-arg="'+res.pet.uid+'">'+L('詳細・思い出','Details & Memories','Detalles y recuerdos','Detalhes e memórias','詳情・回憶','상세·추억')+'</button>';
  }
 },
 greetWild(id){
  const res=sim.greetWildlife(id);
  if(res){
   recordV33GameplayObs({dedupeKey:'wild:'+g.tick+':'+(g.trip?.index??0)+':'+id,kind:'explore',areaId:g.trip?.index??null,phase:g.trip?.phase??game.phase(g),petUids:g.party||[],usedSkills:[],summary:res.text});
   save();
   toast(res.text);
  }
 },
 pickAwakeToy(id){selection=id;choiceId=null;slots={};render();},
 slotAdd(id){const r=species[choiceId];if(!r?.cost[id]||(slots[id]??0)>=Math.min(game.owns(g,id),r.cost[id]))return;slots[id]=(slots[id]??0)+1;render();},
 slotRemove(id){if((slots[id]??0)<=1)delete slots[id];else slots[id]--;render();},
 slotFill(id){const r=species[id];if(r?.cost&&game.has(g,r.cost)){slots={...r.cost};render();}},
 slotClear(){slots={};render();},
 awaken(id){
  if(awakenAnim)return;
  const item=g.toys.find(t=>t.uid===Number(id));
  const tutorial=g.stage==='tutorial',newEntry=!g.catalog.species.includes(choiceId),p=game.awaken(g,Number(id),choiceId,slots);
  if(!p)return;
  sim.onGameEvent('awaken',{pet:p});
  recordV33GameplayObs({dedupeKey:'awaken:'+p.uid,kind:'awaken',petUids:[p.uid],summary:L(
   species[p.id].name+'の'+p.name+'を星屑工房で目覚めさせた。',
   'Awakened '+petName(p)+' ('+spName(p.id)+') in the Starlight Workshop.',
   'Despertamos a '+petName(p)+' ('+spName(p.id)+') en el Taller Estelar.',
   'Despertamos '+petName(p)+' ('+spName(p.id)+') na Oficina Estelar.',
   '在星屑工房喚醒了'+spName(p.id)+'「'+petName(p)+'」。',
   '별가루 공방에서 '+spName(p.id)+' 「'+petName(p)+'」을(를) 각성시켰다.'
  )});
  save();
  const skipMotion=settings.reduce||window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const completeAwaken=(isTut)=>{
   route(isTut?'lab':'awaken');
   if(isTut){
    storyEngine.bindContext({g,simStory:sim.story,simEnabled:settings.simEnabled});
    const started=storyEngine.evaluateTriggers({screen:'lab',trigger:'awaken',triggerPayload:{isStarter:true,pet:p}});
    if(started)return;
   }
   celebration(p,newEntry?L('覚醒・新種登録','Awakened · New Species','Despertar · Nueva especie','Despertar · Nova espécie','喚醒・新種登錄','각성 · 신종 등록'):L('覚醒','Awakened','Despertar','Despertar','喚醒','각성'));
  };
  const finish=()=>{
   clearTimeout(awakenAnimTimer);awakenAnimTimer=null;
   const done=awakenAnim;awakenAnim=null;
   completeAwaken(Boolean(done?.tutorial));
  };
  if(skipMotion){completeAwaken(tutorial);return;}
  sound('awaken',settings);
  awakenAnim={tutorial,toyAsset:'toy-'+item.id,speciesAsset:'species-'+p.id,speciesId:p.id,speciesName:species[p.id].name,finish};
  render();
  awakenAnimTimer=setTimeout(finish,2150);
 },
 skipAwaken(){if(awakenAnim)awakenAnim.finish();},
 prepare(id){chosenToy='';prepareRegion(Number(id));},
 depart(id){
  if(game.depart(g,Number(id),chosenToy||null)){
   chosenToy='';close();sim.onGameEvent('depart',{areaId:Number(id)});save();sound('step',settings);render(false);
   storyEngine.bindContext({g,simStory:sim.story,simEnabled:settings.simEnabled});
   storyEngine.evaluateTriggers({screen:'map',trigger:'depart',triggerPayload:{areaId:Number(id)}});
  }else{sound('notice',settings);toast(L('出発条件を確認してください。','Please check the departure requirements.','Revisa los requisitos para partir.','Verifique os requisitos para partir.','請確認出發條件。','출발 조건을 확인해 주세요.'));}
 },
 node(id){exploredSelection=id;render();resetScroll('.trip-detail');},
 move(id){
  const areaId=g.trip?.index;
  const phaseAt=g.trip?.phase??game.phase(g);
  const moveNum=g.trip?.moves??0;
  const wasFreeFlight=Boolean(g.trip)&&game.moveCost(g)===0;
  const flyingPet=wasFreeFlight?(g.party||[]).map(u=>g.pets.find(p=>p.uid===u)).find(p=>p&&species[p.id]?.skill==='飛行'&&p.fatigue<6):null;
  const result=game.move(g,id);
  if(result&&wasFreeFlight&&flyingPet&&Number.isInteger(areaId)){
   recordV33GameplayObs({
    dedupeKey:'move_fly:'+g.tick+':'+areaId+':'+moveNum+':'+id,
    kind:'expedition_skill',
    areaId,
    phase:phaseAt,
    petUids:[flyingPet.uid],
    usedSkills:['飛行'],
    summary:L(
     areas[areaId].name+'で'+flyingPet.name+'の飛行能力を活かして軽やかに移動した。',
     'Glided effortlessly across '+areaName(areaId)+' using '+petName(flyingPet)+'’s Flight skill.',
     'Nos desplazamos con ligereza por '+areaName(areaId)+' gracias al vuelo de '+petName(flyingPet)+'.',
     'Avançamos com leveza por '+areaName(areaId)+' usando o voo de '+petName(flyingPet)+'.',
     '在'+areaName(areaId)+'運用'+petName(flyingPet)+'的飛行能力輕盈地移動了。',
     areaName(areaId)+'에서 '+petName(flyingPet)+'의 비행 능력을 살려 가볍게 이동했다.'
    )
   });
  }
  if(result==='forced'){finishExpedition(true);return;}
  if(result){
   exploredSelection=null;sound('step',settings);changed();resetScroll('.trip-detail');
   storyEngine.bindContext({g,simStory:sim.story,simEnabled:settings.simEnabled});
   storyEngine.evaluateTriggers({screen:'map',trigger:'move',triggerPayload:{areaId:g.trip?.index,nodeId:id}});
  }
 },
 explore(id){
  const areaId=g.trip?.index;
  const nodeAt=g.trip?.at;
  const phaseAt=g.trip?.phase??game.phase(g);
  const choiceObj=game.choices(g).find(c=>c.kind===id)??null;
  const result=game.exploreAction(g,id);
  if(!result)return;
  sim.onGameEvent('explore',{areaId,result});
  if(Number.isInteger(areaId)){
   const actingPets=choiceObj?.steps&&Array.isArray(choiceObj.pets)
    ?choiceObj.pets
    :(choiceObj?.pet?[choiceObj.pet]:[]);
   const usedSkills=[...new Set(actingPets.map(p=>species[p?.id]?.skill).filter(Boolean))];
   recordV33GameplayObs({
    dedupeKey:'explore:'+g.tick+':'+areaId+':'+nodeAt+':'+id,
    kind:'explore',
    areaId,
    phase:phaseAt,
    petUids:actingPets.length?actingPets.map(p=>p.uid):(g.party||[]),
    usedSkills,
    summary:L(
     areas[areaId].name+'の'+areas[areaId].nodes[nodeAt].name+'で「'+(choiceObj?.label||'調査')+'」を実施・観察した。',
     'Completed “'+msg(choiceObj?.label||'調査')+'” at '+locNodeName(areaId,nodeAt)+' in '+areaName(areaId)+'.',
     'Realizamos «'+msg(choiceObj?.label||'調査')+'» en '+locNodeName(areaId,nodeAt)+' ('+areaName(areaId)+').',
     'Realizamos “'+msg(choiceObj?.label||'調査')+'” em '+locNodeName(areaId,nodeAt)+' ('+areaName(areaId)+').',
     '在'+areaName(areaId)+'的'+locNodeName(areaId,nodeAt)+'進行了「'+msg(choiceObj?.label||'調査')+'」並留下觀察紀錄。',
     areaName(areaId)+'의 '+locNodeName(areaId,nodeAt)+'에서 「'+msg(choiceObj?.label||'調査')+'」을(를) 진행하며 관찰했다.'
    )
   });
  }
  if(result.forced){finishExpedition(true);return;}
  changed();
  storyEngine.bindContext({g,simStory:sim.story,simEnabled:settings.simEnabled});
  const storyStarted=storyEngine.evaluateTriggers({screen:'map',trigger:'explore',triggerPayload:{areaId,result,choice:choiceObj}});
  if(storyStarted){
   if(result.toy)toast(L('眠った玩具「'+toys[result.toy.id].name+'」を見つけました。','Found dormant antique toy “'+toyName(result.toy.id)+'”.','Encontraste el juguete antiguo dormido «'+toyName(result.toy.id)+'».','Você encontrou o brinquedo antigo adormecido “'+toyName(result.toy.id)+'”.','找到了沉睡的古董玩具「'+toyName(result.toy.id)+'」。','잠든 원형 장난감 「'+toyName(result.toy.id)+'」을(를) 발견했습니다.'));
   else if(result.goal)toast(L('環境修復を予約しました（通常帰還で確定します）。','Restoration prepared (confirmed upon safe return to the workshop).','Restauración preparada (se confirma al regresar a salvo al taller).','Restauração preparada (confirmada ao voltar em segurança à oficina).','已預約環境修復（平安返回工房後正式生效）。','환경 복원을 예약했습니다 (정상 귀환 시 확정됩니다).'));
   else if(result.observed)toast(L('野生の'+species[result.observed].name+'を観察しました。','Observed a wild '+spName(result.observed)+'.','Observaste un '+spName(result.observed)+' silvestre.','Você observou um '+spName(result.observed)+' silvestre.','觀察到了野生的'+spName(result.observed)+'。','야생 '+spName(result.observed)+'을(를) 관찰했습니다.'));
   return;
  }
  if(result.toy){const tLoc=locToy(result.toy.id);announce(L('眠った玩具を発見','Dormant Toy Discovered','Juguete dormido hallado','Brinquedo adormecido encontrado','發現沉睡的玩具','잠든 장난감 발견'),L(
   'ティティ「こんなところで待っていたんだね。」<br>'+toys[result.toy.id].name+'を見つけました。<br>'+toys[result.toy.id].discoveryText,
   'Titi: “So this is where you’ve been waiting…”<br>Found '+tLoc.name+'.<br>'+tLoc.discoveryText,
   'Titi: «Así que aquí estabas esperando…»<br>Encontraste '+tLoc.name+'.<br>'+tLoc.discoveryText,
   'Titi: “Então era aqui que você estava esperando…”<br>Você encontrou '+tLoc.name+'.<br>'+tLoc.discoveryText,
   '蒂蒂：「原來你在這種地方等著我呀。」<br>找到了'+tLoc.name+'。<br>'+tLoc.discoveryText,
   '티티 「이런 곳에서 기다리고 있었구나.」<br>'+tLoc.name+'을(를) 발견했습니다.<br>'+tLoc.discoveryText
  ),'toy',isFinal('event-discovery')?'event-discovery':'toy-'+result.toy.id);}
  else if(result.goal){announce(L('環境修復を予約しました','Restoration Prepared','Restauración preparada','Restauração preparada','已預約環境修復','환경 복원 예약'),L('通常帰還で修復と素材消費が確定します。','Return safely to the workshop to finalize restoration and spend the reserved materials.','Regresa a salvo al taller para confirmar la restauración y usar los materiales reservados.','Volte em segurança à oficina para confirmar a restauração e usar os materiais reservados.','平安返回工房後，修復與素材消耗將正式生效。','정상 귀환 시 복원과 소재 소모가 확정됩니다.'),'goal');}
  else if(result.rest){sound('rest',settings);toast(L('行動力を６回復し、疲労がやわらぎました。','Recovered 6 Stamina and eased your companions’ fatigue.','Recuperaste 6 PA y aliviaste la fatiga de tus compañeros.','Recuperou 6 PA e aliviou a fadiga dos seus companheiros.','行動力恢復了 6 點，夥伴們的疲勞也舒緩了。','행동력을 6 회복하고 동료들의 피로가 한결 누그러졌습니다.'));}
  else if(result.observed){const s=species[result.observed],sLoc=locSpecies(result.observed);announce(L('野生の'+s.name,'Wild '+sLoc.name,sLoc.name+' silvestre',sLoc.name+' silvestre','野生的'+sLoc.name,'야생 '+sLoc.name),sLoc.ecology+'<br>'+gift(result.rewards),'gather',s.assetId);}
  else {sound('gather',settings);if(Object.keys(result.rewards).length)toast(gift(result.rewards),true);else toast(L('調査を終えました。','Survey complete.','Investigación completada.','Pesquisa concluída.','調查完成了。','조사를 마쳤습니다.'));}
 },
 returnAsk(){popup(L('研究所へ帰還','Return to Workshop','Regresar al taller','Voltar à oficina','返回工房','공방으로 귀환'),'<p>'+L('採取した素材と玩具を持ち帰ります。この探索を終了しますか？','Bring home all gathered materials and toys. End this expedition now?','Llevarás de vuelta todos los materiales y juguetes reunidos. ¿Terminar esta expedición ahora?','Você levará todos os materiais e brinquedos coletados. Encerrar esta expedição agora?','將採集到的素材與玩具帶回工房。要結束這次探索嗎？','채집한 소재와 장난감을 모두 챙겨 돌아갑니다. 이번 탐색을 마칠까요?')+'</p>',button(L('探索を続ける','Keep Exploring','Seguir explorando','Continuar explorando','繼續探索','탐색 계속하기'),'close')+button(L('帰還する','Return Home','Regresar','Voltar','返回工房','귀환하기'),'returnConfirm','','primary'));},
 returnConfirm(){finishExpedition();},
 restLab(){game.restLab(g);sim.onGameEvent('restLab');sound('rest',settings);changed();toast(L(
  phases[game.phase(g)]+'になりました。トイメルの疲労が回復しました。',
  'Time shifted to '+phaseLabel(game.phase(g))+'. Your Toymel feel well-rested.',
  'Ahora es de '+phaseLabel(game.phase(g))+'. Tus Toymel han recuperado fuerzas.',
  'Agora é '+phaseLabel(game.phase(g))+'. Seus Toymel recuperaram o fôlego.',
  '現在來到了'+phaseLabel(game.phase(g))+'。托伊梅爾們的疲勞都恢復了。',
  phaseLabel(game.phase(g))+' 시간대가 되었습니다. 토이멜들의 피로가 회복되었습니다.'
 ));},
 pet(id){petId=id;render();resetScroll('.pet-detail');},
 equip(id){if(game.equip(g,Number(id))){sound('slot',settings);changed();}},
 toggleLabPin(id){
  const res=sim.togglePinLabPet?.(Number(id));
  if(!res?.ok)return;
  const p=g.pets.find(x=>x.uid===Number(id));
  sound('slot',settings);changed();
  toast(p?(res.pinned
   ?L(p.name+'を工房の観察枠に呼びました。','Invited '+petName(p)+' into the workshop observation slot.','Invitaste a '+petName(p)+' al puesto de observación del taller.','Você convidou '+petName(p)+' para o destaque da oficina.','已邀請'+petName(p)+'來到工房的觀察席位。','공방 관찰 자리에 '+petName(p)+'을(를) 초대했습니다.')
   :L(p.name+'の観察枠固定を解除しました。','Unpinned '+petName(p)+' from the workshop observation slot.',petName(p)+' volverá a rotar libremente por el taller.',petName(p)+' voltou a circular livremente pela oficina.','已取消'+petName(p)+'的工房觀察席位固定。',petName(p)+'의 공방 관찰 자리 고정을 해제했습니다.'))
   :L('工房の観察設定を更新しました。','Updated workshop observation settings.','Preferencias de observación actualizadas.','Preferências de observação atualizadas.','已更新工房的觀察設定。','공방 관찰 설정을 업데이트했습니다.'));
 },
 rotateLab(){
  const res=sim.rotateLabResidents?.({count:1,forceSafe:true,reason:'manual_button'});
  if(res?.rotated){
   labInteraction=null;
   sim.setObservedLabPet?.(null);
   sound('page',settings);changed();
   const inPet=g.pets.find(x=>x.uid===res.inUids[0]);
   toast(inPet
    ?L(inPet.name+'が工房へ遊びに来ました。',petName(inPet)+' stopped by the workshop to visit.',petName(inPet)+' vino a pasar un rato al taller.',petName(inPet)+' veio passar um tempo na oficina.',petName(inPet)+'來工房串門子了。',petName(inPet)+'이(가) 공방에 놀러 왔습니다.')
    :L('工房の仲間を交代しました。','Rotated workshop companions.','Rotaron los compañeros que visitan el taller.','Os companheiros na oficina foram revezados.','已輪換工房裡的夥伴。','공방의 동료들을 교대했습니다.'));
  }else{
   toast(L('いま交代できる控えのトイメルがいません。','No reserve Toymel are available to rotate in right now.','No hay compañeros en espera para rotar ahora.','Não há companheiros descansando para revezar agora.','目前沒有可輪換的待命托伊梅爾。','지금 교대할 수 있는 대기 중인 토이멜이 없습니다.'));
  }
 },
 rename(id){const p=g.pets.find(p=>p.uid===Number(id));if(p)popup(L('名前をつける','Rename Companion','Poner nombre','Dar um nome','為夥伴命名','이름 짓기'),'<label>'+L('トイメルの名前','Toymel Name','Nombre del Toymel','Nome do Toymel','托伊梅爾的名字','토이멜 이름')+'<input maxlength="20" type="text" id="newName" value="'+escape(petName(p))+'"></label>',button(L('キャンセル','Cancel','Cancelar','Cancelar','取消','취소'),'close')+button(L('名前を保存','Save Name','Guardar nombre','Salvar nome','儲存名字','이름 저장'),'renameSave',id,'primary'));},
 renameSave(id){
  const p=g.pets.find(p=>p.uid===Number(id)),name=document.querySelector('#newName')?.value.trim().slice(0,20);
  if(!p||!name){sound('notice',settings);toast(L('名前を入力してください。','Please enter a name.','Escribe un nombre.','Digite um nome.','請輸入名字。','이름을 입력해 주세요.'));return;}
  const jaDef=species[p.id]?.name||'',enDef=locSpeciesName(p.id,'en'),esDef=locSpeciesName(p.id,'es'),ptDef=locSpeciesName(p.id,'pt-BR'),zhDef=locSpeciesName(p.id,'zh-TW'),koDef=locSpeciesName(p.id,'ko-KR');
  if(name===jaDef||name===enDef||name===esDef||name===ptDef||name===zhDef||name===koDef){p.name=jaDef;p.customName=false;}
  else{p.name=name;p.customName=true;}
  sound('care',settings);close();changed();
 },
 trainAsk(id){selectedFood=game.recommendedFood(g,pickedPet(),id)??'';showTraining(id);},
 train(arg){
  const [id,food]=arg.split(':');
  const p=pickedPet();
  if(game.train(g,p,id,food)){
   sim.onGameEvent('train',{pet:p,action:id,label:game.training[id]?.label});
   recordV33GameplayObs({dedupeKey:'train:'+g.tick+':'+p.uid+':'+id,kind:'train',petUids:[p.uid],summary:L(
    p.name+'を'+materials[food].name+'で育成し、成長の変化を観察した。',
    'Cared for '+petName(p)+' with '+matName(food)+' and noted their growth.',
    'Cuidamos a '+petName(p)+' con '+matName(food)+' y anotamos su progreso.',
    'Cuidamos de '+petName(p)+' com '+matName(food)+' e anotamos sua evolução.',
    '以'+matName(food)+'培育了'+petName(p)+'，並觀察牠的成長變化。',
    petName(p)+'에게 '+matName(food)+'을(를) 주며 돌보았고, 성장의 변화를 기록했다.'
   )});
   sound('care',settings);close();changed();toast(L(
    p.name+'を'+materials[food].name+'で育成しました。',
    'Cared for '+petName(p)+' with '+matName(food)+'.',
    'Cuidaste a '+petName(p)+' con '+matName(food)+'.',
    'Você cuidou de '+petName(p)+' com '+matName(food)+'.',
    '已使用'+matName(food)+'培育'+petName(p)+'。',
    petName(p)+'에게 '+matName(food)+'을(를) 주며 돌보았습니다.'
   ));
  }
  else{sound('notice',settings);toast(msg(game.trainingReason(g,p,id,food)));showTraining(id);}
 },
 craft(id){if(game.craftItem(g,id)){sound('craft',settings);changed();toast(L(materials[id].name+'を加工しました。','Crafted '+matName(id)+'.','Creaste '+matName(id)+'.','Você criou '+matName(id)+'.','已加工製成'+matName(id)+'。',matName(id)+' 가공을 완료했습니다.'));}},
 evolveAsk(id){const p=pickedPet(),e=evolution.find(e=>e.from===p.id&&e.to===id);if(e&&!game.evolveReason(g,p,e))popup(L('進化を確定','Confirm Evolution','Confirmar evolución','Confirmar evolução','確認進化','진화 확인'),'<div class="evolution-art">'+art(species[p.id].assetId,'sprite',false)+'<span>→</span>'+art(species[id].assetId,'sprite',false)+'</div><p>'+escape(petName(p))+L(
  'の属性・探索能力 '+species[p.id].attr+'・'+species[p.id].skill+' → '+species[id].attr+'・'+species[id].skill,
  '’s Element & Skill: '+locAttr(species[p.id].attr)+' · '+locSkill(species[p.id].skill)+' → '+locAttr(species[id].attr)+' · '+locSkill(species[id].skill),
  ' — Elemento y habilidad: '+locAttr(species[p.id].attr)+' · '+locSkill(species[p.id].skill)+' → '+locAttr(species[id].attr)+' · '+locSkill(species[id].skill),
  ' — Elemento e habilidade: '+locAttr(species[p.id].attr)+' · '+locSkill(species[p.id].skill)+' → '+locAttr(species[id].attr)+' · '+locSkill(species[id].skill),
  '的屬性・探索能力 '+locAttr(species[p.id].attr)+'・'+locSkill(species[p.id].skill)+' → '+locAttr(species[id].attr)+'・'+locSkill(species[id].skill),
  '의 속성 · 탐색 능력: '+locAttr(species[p.id].attr)+' · '+locSkill(species[p.id].skill)+' → '+locAttr(species[id].attr)+' · '+locSkill(species[id].skill)
 )+'</p>',button(L('キャンセル','Cancel','Cancelar','Cancelar','取消','취소'),'close')+button(L('進化する','Evolve','Evolucionar','Evoluir','進行進化','진화하기'),'evolveConfirm',id,'primary'));},
 evolveConfirm(id){const p=pickedPet();if(game.evolve(g,p,id)){sim.onGameEvent('evolve',{pet:p});recordV33GameplayObs({dedupeKey:'evolve:'+p.uid+':'+id,kind:'evolve',petUids:[p.uid],summary:L(
  p.name+'が'+species[p.id].name+'へと進化した歩みを記録した。',
  'Recorded '+petName(p)+' evolving into '+spName(p.id)+'.',
  'Registramos la evolución de '+petName(p)+' en '+spName(p.id)+'.',
  'Registramos a evolução de '+petName(p)+' para '+spName(p.id)+'.',
  '記錄了'+petName(p)+'進化成'+spName(p.id)+'的成長軌跡。',
  petName(p)+'의 '+spName(p.id)+' 진화 과정을 기록했다.'
 )});close();changed();celebration(p,L('進化','Evolution','Evolución','Evolução','進化','진화'));}},
 fuse(id){const dA=g.pets.find(p=>String(p.uid)===donors[0]),dB=g.pets.find(p=>String(p.uid)===donors[1]);const p=game.fuse(g,id,dA,dB,g.toys.find(t=>String(t.uid)===fusionToy));if(p){sim.onGameEvent('fuse',{pet:p,donorA:dA,donorB:dB});recordV33GameplayObs({dedupeKey:'fuse:'+p.uid,kind:'fuse',petUids:[p.uid],summary:L(
  '夢融合により'+species[p.id].name+'の'+p.name+'が誕生した記録を残した。',
  'Recorded the awakening of '+petName(p)+' ('+spName(p.id)+') through Dream Fusion.',
  'Registramos el despertar de '+petName(p)+' ('+spName(p.id)+') mediante Fusión Onírica.',
  'Registramos o despertar de '+petName(p)+' ('+spName(p.id)+') por meio da Fusão Onírica.',
  '記錄了透過夢之融合誕生'+spName(p.id)+'「'+petName(p)+'」的過程。',
  '꿈 융합으로 '+spName(p.id)+' 「'+petName(p)+'」의 탄생을 기록했다.'
 )});fusionToy='';changed();celebration(p,L('夢融合','Dream Fusion','Fusión Onírica','Fusão Onírica','夢之融合','꿈 융합'));}},
 bookTab(id){bookTab=id;bookSelected='';render();resetScroll('.book-scroll');resetScroll('.grimoire-left');},
 bookPick(id){bookSelected=id;render();resetScroll('.grimoire-left');},
 region(id){const i=Number(id);if(areas[i])regionDetails(i);},
 clearTarget(){if(game.setCollectionGoal(g,null))changed();},
 profile(id){if(Object.hasOwn(species,id))profileDetails(species[id]);},
 claim(id){const before=game.rank(g);if(game.claim(g,id)){changed();if(game.rank(g)>before)announce(L('研究ランク '+game.rank(g),'Research Rank '+game.rank(g),'Rango de Investigación '+game.rank(g),'Nível de Pesquisa '+game.rank(g),'研究等級 '+game.rank(g),'연구 랭크 '+game.rank(g)),L('研究成果が認められました。探索・設備で新しい解放条件を確認できます。','Your research progress has been recognized! Check expeditions and workshop facilities for new unlocks.','¡Tus avances han sido reconocidos! Revisa expediciones y el taller para ver lo nuevo.','Seu avanço foi reconhecido! Confira expedições e a oficina para ver novidades.','你的研究成果獲得了肯定。可至探索與工房設施查看新開放的條件。','연구 성과가 인정받았습니다. 탐색과 공방 설비에서 새로 열린 조건을 확인해 보세요.'),'goal');else if(id==='zone0')announce(L('保管棚が開きました','Storage Cabinet Unlocked','Vitrina desbloqueada','Armário desbloqueado','保管櫃已開啟','보관함이 열렸습니다'),L('最初に選ばなかった二つの原型玩具が、修復できるようになりました。','The two antique toys you did not choose at the start are now available to restore.','Los dos juguetes antiguos que no elegiste al principio ya están disponibles para restaurar.','Os dois brinquedos antigos que você não escolheu no início já podem ser restaurados.','最初未選擇的另外兩件原型玩具，現在已經可以進行修復了。','처음에 선택하지 않았던 두 원형 장난감을 이제 복원할 수 있습니다.'),'reward');else{sound('reward',settings);toast(L('研究報酬を受け取りました。','Claimed research reward.','Recompensa de investigación recibida.','Recompensa de pesquisa recebida.','已領取研究報酬。','연구 보상을 받았습니다.'));}}},
 contest(id){
  const [index,advanced]=id.split(':').map(Number);
  const p=g.pets.find(p=>String(p.uid)===contestPet)??g.pets[0],r=game.enterContest(g,p,index,advanced===1);
  if(r){
   const cLoc=locContest(game.contests[index],index);
   sim.onGameEvent('contest',{pet:p,index,result:r});
   recordV33GameplayObs({dedupeKey:'contest:'+g.tick+':'+p.uid+':'+index+':'+advanced,kind:'care',petUids:[p.uid],summary:L(
    p.name+'と'+game.contests[index].name+'へ参加し、成長の成果を記録した。',
    'Entered '+cLoc.name+' with '+petName(p)+' and recorded their performance.',
    'Participamos en '+cLoc.name+' junto a '+petName(p)+' y anotamos su actuación.',
    'Participamos de '+cLoc.name+' com '+petName(p)+' e registramos sua apresentação.',
    '與'+petName(p)+'一同參加了'+cLoc.name+'，並記錄了成長的成果。',
    petName(p)+'와(과) 함께 '+cLoc.name+'에 참가해 성장의 성과를 기록했다.'
   )});
   changed();
   announce(r.won?L('入賞しました','Award Winner!','¡Premiado!','Premiado!','成功入賞！','입상했습니다!'):L('審査結果','Judges’ Score','Veredicto del jurado','Nota dos jurados','評審結果','심사 결과'),L(
    game.contests[index].name+' ／ '+r.score+' 点（最高 '+r.best+' 点）'+(r.prize?'。初回合格報酬を獲得しました。':''),
    cLoc.name+' · '+r.score+' pts (Best '+r.best+' pts)'+(r.prize?' — First-time prize earned!':''),
    cLoc.name+' · '+r.score+' pts (Récord '+r.best+' pts)'+(r.prize?' — ¡Premio inicial obtenido!':''),
    cLoc.name+' · '+r.score+' pts (Recorde '+r.best+' pts)'+(r.prize?' — Prêmio inicial conquistado!':''),
    cLoc.name+' ／ '+r.score+' 分（最高 '+r.best+' 分）'+(r.prize?'。獲得首次合格獎勵！':''),
    cLoc.name+' · '+r.score+'점 (최고 '+r.best+'점)'+(r.prize?' — 첫 합격 보상을 획득했습니다!':'')
   ),r.won?'goal':'care');
  }
 },
 export(){if(g){sim.flushSave();downloadSave(JSON.stringify({backupVersion:4,state:g,settings},null,2),'yumeiro-toy-lab-save-v4.1.json');}},
 exportLegacy(version){const old=storageGet(version==='2'?game.VERSION2_BACKUP:game.LEGACY_BACKUP);if(old)downloadSave(old,'yumeiro-toy-lab-legacy-'+version+'.json');},
 import(){imports.value='';imports.click();},
 importConfirm(){
  if(!pendingImport)return;
  storyBgmOverride=null;storyEngine.resetTransient();renderStoryLayer({active:false});
  g=pendingImport.state;
  ensureSimState(g);
  ensureStoryState(g);
  ensureV33State(g);
  syncPostGameUnlock(g);
  sim.bindGameState(g);
  storyEngine.bindContext({g,simStory:sim.story,simEnabled:settings.simEnabled});
  if(pendingImport.settings){settings=pendingImport.settings;sim.configure(settings);persistSettings();syncAudioContext(true);}
  pendingImport=null;labInteraction=null;storyAlbumCategory='all';storyAlbumPetUid=null;cachedLifeCandidates=[];cachedMapEcoCandidates=[];cachedExpEcoCandidates=[];storyLifeCategory='all';storyLifePage=1;v33FieldId='L';v33TaskId=null;v33PhenomId=null;v33ArchiveSub='records';v33CachedObservable=[];sim.setObservedLabPet?.(null);close();save();resume();toast(L('セーブを読み込みました。','Save data loaded.','Partida cargada.','Save carregado.','已載入存檔資料。','저장 데이터를 불러왔습니다.'));
 }
};
onLangChange(()=>{
 syncDocumentLocale();
 labInteraction=null;
 render();
 syncFullscreenButtons();
 if(dialog.open&&dialog.querySelector('.lang-switch-group'))settingsDialog();
 if(storyEngine.isActive())renderStoryLayer(storyEngine.getViewState(),{instantText:true});
});
function downloadSave(raw,name){
 const blob=new Blob([raw],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
let pendingImport=null;
function reloadIfChanged(){
 const raw=storageGet(game.SAVE);
 if(raw===lastSave)return false;
 lastSave=raw;pendingImport=null;invalidSave=false;labInteraction=null;sim.setObservedLabPet?.(null);
 storyBgmOverride=null;storyEngine.resetTransient();renderStoryLayer({active:false});
 try{g=raw?game.decode(raw):null;if(g){ensureSimState(g);ensureStoryState(g);ensureV33State(g);syncPostGameUnlock(g);sim.bindGameState(g);storyEngine.bindContext({g,simStory:sim.story,simEnabled:settings.simEnabled});}}catch{g=null;invalidSave=true;}
 close();
 if(g&&screen!=='title')resume();else route('title');
 toast(L('別のタブのセーブに切り替えました。','Switched to the updated save from another tab.','Sincronizado con la partida de otra pestaña.','Sincronizado com o save de outra aba.','已同步切換至其他分頁的存檔資料。','다른 탭의 최신 저장 데이터로 전환했습니다.'));
 return true;
}
window.addEventListener('storage',event=>{if(event.key===game.SAVE||event.key===null)reloadIfChanged();});
dialog.addEventListener('close',()=>{if(!dialog.open)pendingImport=null;});

const actionClickSound={
 close:'cancel',slotRemove:'cancel',slotClear:'cancel',clearTarget:'cancel',
 bookTab:'page',bookPick:'page',next:'page',help:'page',storyChapter:'page',storyTab:'page',storyAlbumCat:'page',storyAlbumPet:'page',openPetAlbum:'page',
 slotAdd:'slot',slotFill:'slot',
 repair:null,awaken:null,craft:null,train:null,restLab:null,explore:null,move:null,depart:null,claim:null,evolveConfirm:null,fuse:null,contest:null,returnConfirm:null,equip:null,renameSave:null,greetLabPet:null,greetWild:null
};
const wakeAudioOnce=()=>{
 wake();
 if(!settingsParent){settingsParent=true;syncAudioContext(true);}
};
document.addEventListener('pointerdown',wakeAudioOnce,{once:true,passive:true});
document.addEventListener('touchstart',wakeAudioOnce,{once:true,passive:true});
document.addEventListener('keydown',wakeAudioOnce,{once:true});
function handleStoryAction(act,arg=''){
 if(!storyEngine.isActive())return;
 wakeAudioOnce();
 if(act==='advance'||act==='next'){
  if(storyShownLen<storyFullText.length){
   clearStoryUiTimers();
   storyShownLen=storyFullText.length;
   const txtEl=storyLayer?.querySelector('.story-text');
   if(txtEl)txtEl.innerHTML=escape(storyFullText).replace(/\n/g,'<br>');
   return;
  }
  sound('page',settings);
  storyEngine.next();
 }else if(act==='choose'){
  storyEngine.choose(arg);
 }else if(act==='skip'){
  sound('tap',settings);
  storyEngine.skip({stopAtChoice:true});
 }else if(act==='ff'){
  sound('tap',settings);
  storyEngine.toggleFastForward();
 }else if(act==='auto'){
  sound('tap',settings);
  storyEngine.toggleAutoMode();
 }else if(act==='backlog'){
  sound('page',settings);
  storyBacklogOpen=true;
  clearStoryUiTimers();
  renderStoryLayer(storyEngine.getViewState());
 }else if(act==='backlogClose'){
  sound('cancel',settings);
  storyBacklogOpen=false;
  renderStoryLayer(storyEngine.getViewState());
 }else if(act==='exitReplay'){
  sound('cancel',settings);
  storyEngine.exitReplay();
 }
}
document.addEventListener('keydown',evt=>{
 if(evt.ctrlKey&&evt.shiftKey&&(evt.key==='D'||evt.key==='d')){
  evt.preventDefault();
  settings.debugPanel=!settings.debugPanel;
  sim.configure(settings);
  persistSettings();
  ensureDebugDrawer();
  return;
 }
 if(storyEngine.isActive()){
  if(evt.key==='Escape'){
   evt.preventDefault();
   if(storyBacklogOpen)handleStoryAction('backlogClose');
   else if(storyEngine.isReplay())handleStoryAction('exitReplay');
  }else if((evt.key==='Enter'||evt.key===' ')&&!storyBacklogOpen){
   const vs=storyEngine.getViewState();
   if(vs.stepType!=='choice'){
    evt.preventDefault();
    handleStoryAction('advance');
   }
  }
 }
});

document.addEventListener('click',evt=>{
 const pwaBtn=evt.target.closest('[data-pwa-act]');
 if(pwaBtn&&!pwaBtn.disabled){
  wakeAudioOnce();
  sound('tap',settings);
  const pwaAct=pwaBtn.dataset.pwaAct;
  if(pwaAct==='install'){
   pwaCtrl.promptInstall().then((res)=>{
    if(res?.outcome==='guide'){
     const guide=getInstallGuideContent(res.mode);
     popup(guide.title,guide.html,button(L('閉じる','Close','Cerrar','Fechar','關閉','닫기'),'close','','primary'));
    }
   });
  }else if(pwaAct==='applyUpdate'){
   close();
   if(!pwaCtrl.applyUpdate({force:true}))toast(L('現在お使いのバージョンは最新です。','You are already running the latest version.','Ya tienes la versión más reciente.','Você já está usando a versão mais recente.','目前已經是最新版本。','현재 최신 버전을 사용 중입니다.'));
  }else if(pwaAct==='titleAndUpdate'){
   close();
   if(g){try{sim.flushSave();}catch{} save();}
   storyBgmOverride=null;storyEngine.resetTransient();
   renderStoryLayer({active:false});
   route('title');
   setTimeout(()=>{pwaCtrl.applyUpdate({force:true});},80);
  }else if(pwaAct==='dismissUpdate'){
   pwaCtrl.dismissUpdateBanner();
  }else if(pwaAct==='checkUpdate'){
   pwaCtrl.checkForUpdates({manual:true}).then(()=>{
    if(dialog.open&&dialog.querySelector('.pwa-setting-box'))settingsDialog();
   });
  }
  return;
 }
 const fsBtn=evt.target.closest('[data-fs-toggle]');
 if(fsBtn&&!fsBtn.disabled){
  wakeAudioOnce();
  sound('tap',settings);
  toggleFullscreen({
   onNotice:(msg)=>{if(msg)toast(msg);},
   onSettled:()=>{displayCtrl.scheduleFit();syncFullscreenButtons();}
  });
  return;
 }
 const storyBtn=evt.target.closest('[data-story-act]');
 if(storyBtn&&!storyBtn.disabled){
  handleStoryAction(storyBtn.dataset.storyAct,storyBtn.dataset.storyArg||'');
  return;
 }
 const target=evt.target.closest('[data-act]');
 if(!target||target.disabled)return;
 if(storyEngine.isActive())return;
 if(target.dataset.act!=='close'&&reloadIfChanged())return;
 wakeAudioOnce();
 const act=target.dataset.act;
 const clickSe=Object.hasOwn(actionClickSound,act)?actionClickSound[act]:'tap';
 if(clickSe)sound(clickSe,settings);
 actions[act]?.(target.dataset.arg);
});
document.addEventListener('change',evt=>{
 const {id,value}=evt.target;
 if(id==='sfx'){wakeAudioOnce();sound('slot',settings);return;}
 if(id==='target-species'){if(game.setCollectionGoal(g,value||null))changed();return;}
 if(id==='expedition-target'){chosenToy=value;return;}
 if(id==='training-food'){selectedFood=value;showTraining(evt.target.dataset.training);return;}
 if(id==='awake-toy'){selection=value;choiceId=null;slots={};}
 else if(id==='awake-recipe'){choiceId=value;slots={};}
 else if(id==='pet-filter')ownFilter=value;
 else if(id==='pet-sort')petSort=value;
 else if(id==='evolve-pet')petId=value;
 else if(id==='fusion-recipe')fusionId=value;
 else if(id==='donor-a')donors[0]=value;
 else if(id==='donor-b')donors[1]=value;
 else if(id==='fusion-toy')fusionToy=value;
 else if(id==='contest-pet')contestPet=value;
 else if(id==='reduce'||id==='mute'||id==='simEnabled'||id==='simAudio'||id==='debugPanel'){
  settings[id]=evt.target.checked;
  if(id==='mute')syncAudioContext(true);
  document.documentElement.dataset.reduce=String(settings.reduce);
  sim.configure(settings);
  if(g)storyEngine.bindContext({g,simStory:sim.story,simEnabled:settings.simEnabled});
  persistSettings();
  if(id==='debugPanel')ensureDebugDrawer();
  if(id==='simEnabled'){labInteraction=null;sim.setObservedLabPet?.(null);render();}
  return;
 }else if(id==='envIntensity'||id==='particleDensity'){
  settings[id]=value;
  sim.configure(settings);
  persistSettings();
  return;
 }else return;
 render();
});
dialog.addEventListener('input',evt=>{
 const {id,value}=evt.target;
 if(id!=='music'&&id!=='ambient'&&id!=='sfx')return;
 wakeAudioOnce();
 settings[id]=Number(value);
 evt.target.parentElement.querySelector('output').textContent=value+'%';
 if(id==='music')music(audioScreen,settings);
 else if(id==='ambient')ambient(resolveActiveAmbient(),settings);
 persistSettings();
});
imports.addEventListener('change',async()=>{
 const file=imports.files[0];
 if(!file)return;
 try{
  if(file.size>2_000_000)throw new Error(L('ファイルが大きすぎます。','File is too large.','El archivo es demasiado grande.','O arquivo é grande demais.','檔案過大。','파일 크기가 너무 큽니다.'));
  const decoded=readBackup(await file.text());
  reloadIfChanged();
  pendingImport=decoded;
  if(g||invalidSave)popup(L('読み込みを確定','Confirm Import','Confirmar importación','Confirmar importação','確認匯入','불러오기 확인'),'<p>'+L('現在のセーブデータを読み込むファイルの内容で上書きします。','This will overwrite your current save data with the imported file.','Esto sobrescribirá tu partida guardada con el archivo importado.','Isso substituirá seu progresso salvo pelo arquivo importado.','這將會以匯入的檔案覆蓋目前的存檔資料。','현재 저장 데이터를 선택한 파일 내용으로 덮어씁니다.')+'</p>',button(L('キャンセル','Cancel','Cancelar','Cancelar','取消','취소'),'close')+button(L('読み込む','Import','Importar','Importar','匯入','불러오기'),'importConfirm','','primary'));
  else actions.importConfirm();
 }catch{popup(L('読み込みできません','Import Failed','Error al importar','Falha na importação','無法匯入','불러올 수 없습니다'),'<p>'+L('対応するバージョンのセーブファイルを選び直してください。','Please choose a valid save file from a supported version.','Elige un archivo de partida válido de una versión compatible.','Escolha um arquivo de save válido de uma versão compatível.','請重新選擇相容版本的有效存檔檔案。','지원되는 버전의 올바른 저장 파일을 다시 선택해 주세요.')+'</p>');}
});
render();
if(invalidSave)toast(L('セーブを読み込めませんでした。設定からバックアップを読み込めます。','Could not load save data. You can import a backup from Settings.','No se pudo cargar la partida. Puedes restaurar una copia desde Ajustes.','Não foi possível carregar o progresso. Você pode restaurar um backup em Ajustes.','無法讀取存檔資料，請從設定匯入備份檔。','저장 데이터를 불러오지 못했습니다. 설정에서 백업 파일을 불러올 수 있습니다.'));
