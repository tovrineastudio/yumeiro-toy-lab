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
 getLang,
 setLang,
 isEn,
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
const en=()=>isEn();
const L=(jaText,enText)=>pick(jaText,enText);
const spName=id=>locSpeciesName(id);
const toyName=id=>locToyName(id);
const matName=id=>locMaterialName(id);
const areaName=i=>locAreaName(i);
const petName=p=>displayPetName(p);
const attrLabel=a=>en()?locAttr(a):a+'属性';
const phaseLabel=i=>locPhase(i);
const dayPhaseText=()=>en()?'Day '+game.day(g)+' · '+phaseLabel(game.phase(g)):game.day(g)+'日目・'+phases[game.phase(g)];
const sep=()=>en()?', ':'、';
const msg=s=>locGameMessage(s);
const NAV_EN={
 lab:'Workshop',map:'Explore',pets:'Toymel',repair:'Restore',awaken:'Awaken',craft:'Craft',
 evolve:'Evolve',fusion:'Fusion',book:'Grimoire',story:'Journal',quest:'Requests',contest:'Contest',bag:'Satchel'
};
const navLabel=(id,jaLabel)=>en()?(NAV_EN[id]||jaLabel):jaLabel;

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
 return '<button type="button" class="btn pwa-install-btn" data-pwa-act="install">'+PWA_INSTALL_ICO+'<span>'+L('アプリとしてインストール','Install App')+'</span></button>';
}
function renderPwaOverlay(){
 if(!pwaStatusLayer)return;
 const parts=[];
 if(!pwaState.online){
  parts.push('<div class="pwa-offline-pill" role="status" aria-live="polite"><span class="pwa-offline-dot" aria-hidden="true"></span><span>'+L('オフラインモード','Offline Mode')+'</span></div>');
 }
 if(pwaState.updateAvailable&&!pwaState.updateDismissed){
  const safeNow=screen==='title'&&!storyEngine?.isActive();
  parts.push(
   '<div class="pwa-update-bar" role="status" aria-live="polite">'+
    '<span class="pwa-update-text">'+(pwaState.applyingUpdate?L('新しいバージョンを反映しています…','Applying the new version…'):(safeNow?L('新しいバージョンが利用可能です','A new version is available'):L('新しいバージョンがあります（タイトル画面で更新できます）','Update ready (apply from the Title Screen)')))+'</span>'+
    '<div class="pwa-update-actions">'+
     (safeNow
      ?'<button type="button" class="btn pwa-update-btn" data-pwa-act="applyUpdate"'+(pwaState.applyingUpdate?' disabled':'')+'>'+L('今すぐ更新','Update Now')+'</button>'
      :'<button type="button" class="btn pwa-update-btn" data-pwa-act="titleAndUpdate"'+(pwaState.applyingUpdate?' disabled':'')+'>'+L('タイトルで更新','Update at Title')+'</button>')+
     '<button type="button" class="btn pwa-update-close" data-pwa-act="dismissUpdate" aria-label="'+L('閉じる','Close')+'" title="'+L('あとで','Later')+'">×</button>'+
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
const star=n=>'<span class="stars" aria-label="'+L('希少度 '+n,'Rarity '+n)+'">'+('★'.repeat(n))+'</span>';
const heading=(title,sub='',right='')=>'<div class="heading"><div><h2>'+title+'</h2>'+(sub?'<p class="muted">'+sub+'</p>':'')+'</div>'+right+'</div>';
const none=txt=>'<div class="notice">'+txt+'</div>';
const panel=(html,cls='')=>'<section class="surface '+cls+'">'+html+'</section>';
const failedArt=new Set();
if(typeof window!=='undefined')window.__yumeiroFailedArt=failedArt;
function art(id,cls='',label=false,{lazy=false,hidden=false,decorative=false,fallbackHtml=''}={}){
 const resolved=resolveAssetId(id);
 const a=assets[resolved]??assets[id];
 const name=hidden?L('未発見のトイメル','Undiscovered Toymel'):a.alt;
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
function save(){
 if(!g)return;
 try{
  if(lastSave&&!invalidSave){
   const version=JSON.parse(lastSave).v, key=version===1?game.LEGACY_BACKUP:version===2?game.VERSION2_BACKUP:null;
   if(key&&!storageGet(key))localStorage.setItem(key,lastSave);
  }
  const raw=JSON.stringify(g);localStorage.setItem(game.SAVE,raw);lastSave=raw;invalidSave=false;
 }
 catch{toast(L('ブラウザーに保存できません。設定からセーブを書き出せます。','Unable to save in browser storage. You can export your save from Settings.'));}
}
function toast(message,markup=false){
 clearTimeout(timer);
 if(markup)status.innerHTML=message;else status.textContent=message;
 timer=setTimeout(()=>{status.textContent='';},3900);
}
function close(){if(dialog.open)dialog.close();}
function popup(title,body,actions=button(L('閉じる','Close'),'close','','primary'),extra=''){
 dialog.innerHTML='<div class="dialog-inner '+extra+'">'+filigreeCorners()+'<h2 id="dialog-title">'+title+'</h2><div class="dialog-content">'+body+'</div><div class="dialog-actions">'+actions+'</div></div>';
 if(!dialog.open)dialog.showModal();
}
function announce(title,text,type='magic',asset=''){
 sound(type,settings);
 const artHtml=asset?art(asset,(asset.startsWith('event-')?'dialog-event-art':'portrait sprite-stage')+' flash',false):'';
 popup(title,artHtml+'<p>'+text+'</p>',button(L('閉じる','Close'),'close','','primary'));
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
 if(g.migrationNotice)popup(L('セーブデータを更新しました','Save Data Updated'),'<p>'+escape(msg(g.migrationNotice))+'</p>',button(L('確認','OK'),'ackMigration','','primary'));
 const resumed=storyEngine.resumeSavedSession();
 if(!resumed&&nextScreen==='opening'){
  storyEngine.evaluateTriggers({screen:'opening',trigger:'opening'});
 }
}

/* ==========================================================================
   1. TITLE SCREEN
   ========================================================================== */
function title(){
 const saveHint=g?(en()?'Research Rank '+game.rank(g)+' · Day '+game.day(g)+' · '+phaseLabel(game.phase(g))+' · '+g.pets.length+' Toymel':'研究ランク '+game.rank(g)+' ／ '+game.day(g)+'日目・'+phases[game.phase(g)]+' ／ トイメル '+g.pets.length+'体'):'';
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
    '<div class="fs-recommend-note" aria-live="polite">'+L('✦ 全画面モードでのプレイを推奨','✦ Fullscreen Mode Recommended')+'</div>'+
    '<button type="button" class="btn brass-btn title-lang-btn" data-act="setLang" data-arg="'+(en()?'ja':'en')+'" aria-label="言語 / Language" title="言語 / Language">'+L('EN','日本語')+'</button>'+
    getTitleInstallButtonMarkup()+
   '</div>'+
   '<div class="title-frame">'+filigreeCorners()+
    '<div class="title-crest" aria-hidden="true">'+svgIcon('key','ico ico-crest')+'</div>'+
    '<div class="title-eyebrow">YUMEIRO TOY LAB</div>'+
    (en()
     ?'<h1 class="title-en-heading">Yumeiro<br>Toy Lab</h1>'
     :(isFinal('ui-title-logo')?'<h1 class="sr-only">ゆめいろトイラボ</h1><div class="title-logo-slot">'+art('ui-title-logo','sprite title-logo-art',false,{decorative:false})+'</div>':'<h1>ゆめいろ<br>トイラボ</h1>'))+
    '<p class="title-tagline">'+L('眠ったおもちゃに、もう一度夢を。','Awaken forgotten toys, and let them dream again.')+'</p>'+
    '<div class="title-buttons">'+
     '<button type="button" class="btn jewel-cta jewel-gold" data-act="new" data-arg="">'+svgIcon('sparkles','ico')+'<span>'+L('はじめから','New Game')+'</span></button>'+
     '<button type="button" class="btn jewel-cta jewel-violet" data-act="continue" data-arg="" '+(!g?'disabled':'')+'>'+svgIcon('key','ico')+'<span>'+L('つづきから','Continue')+'</span></button>'+
     (saveHint?'<div class="title-save-meta">'+saveHint+'</div>':'')+
     '<div class="title-sub-actions">'+
      '<button type="button" class="btn brass-btn" data-act="help" data-arg="">'+svgIcon('book','ico')+'<span>'+L('遊び方','How to Play')+'</span></button>'+
      '<button type="button" class="btn brass-btn" data-act="settings" data-arg="">'+svgIcon('settings','ico')+'<span>'+L('設定','Settings')+'</span></button>'+
     '</div>'+
    '</div>'+
   '</div>'+
   '<footer class="title-credit" aria-label="'+L('制作クレジット','Studio Credit')+'">Ver.4.1 · © 2026 Tovrinea Studio</footer>'+
  '</div>'+
 '</main>';
}

/* ==========================================================================
   2. PROLOGUE / VISUAL NOVEL STAGE
   ========================================================================== */
function opening(){
 const [line,desc]=(en()?linesEn:lines)[g.line];
 const dots=lines.map((_,i)=>'<span class="vn-dot'+(i===g.line?' is-active':i<g.line?' is-done':'')+'" aria-hidden="true"></span>').join('');
 return '<main class="vn-stage stage-root">'+
  '<div class="stage-layer layer-bg">'+art('event-opening','vn-still',false,{decorative:false,fallbackHtml:openingBackdropSvg(g.line)})+'</div>'+
  '<div class="stage-layer layer-env" aria-hidden="true"><span class="sparkle s1"></span><span class="sparkle s3"></span><span class="sparkle s5"></span></div>'+
  '<div class="stage-layer layer-hud vn-hud">'+
   '<header class="vn-topbar">'+
    '<div class="ritual-title-banner"><span class="ritual-kicker">Prologue</span><h2>'+L('ひみつの研究所','The Secret Workshop')+'</h2></div>'+
    '<div class="row topbar-right-actions">'+getFullscreenButtonMarkup('bar')+'<button type="button" class="btn brass-btn vn-title-btn" data-act="title" data-arg="">'+svgIcon('title','ico')+'<span>'+L('タイトルへ','Title')+'</span></button></div>'+
   '</header>'+
   '<section class="vn-dialogue ornate-panel">'+filigreeCorners()+
    '<div class="vn-portrait">'+art(g.line===2?'titi-smile':'titi-icon','ws-portrait-art',false,{decorative:true,fallbackHtml:'<span class="ws-portrait-crest">'+svgIcon('key','ico')+'</span>'})+'</div>'+
    '<div class="vn-text">'+
     '<div class="vn-speaker-ribbon">'+L('ティティ・メルレット','Titi Mellette')+'</div>'+
     '<p class="vn-line">'+line+'</p>'+
     '<p class="vn-narration">'+desc+'</p>'+
    '</div>'+
    '<div class="vn-controls">'+
     '<div class="vn-progress" aria-label="'+L('ページ '+(g.line+1)+' / '+lines.length,'Page '+(g.line+1)+' of '+lines.length)+'">'+dots+'<span>'+(g.line+1)+' / '+lines.length+'</span></div>'+
     '<button type="button" class="btn jewel-cta jewel-gold vn-next-btn" data-act="next" data-arg=""><span>'+(g.line===2?L('玩具を選ぶ','Choose a Toy'):L('次へ','Next'))+'</span></button>'+
    '</div>'+
   '</section>'+
  '</div>'+
 '</main>';
}

/* ==========================================================================
   3. STARTER TOYMEL SELECTION (3 Tall Luminous Showcase Alcoves)
   ========================================================================== */
function starterScreen(){
 const details=en()?{
  por:'Lights up dark paths. Excels in Magic and Intellect.',
  pap:'Glides over low ledges and eases long journeys. Excels in Vitality and Charm.',
  mel:'Soothes wild Toymel with gentle song. Excels in Charm and Magic.'
 }:{
  por:'暗い場所を照らす。魔力と知性が得意。',
  pap:'低い崖を越え、長い移動も助ける。体力と魅力が得意。',
  mel:'歌で野生のトイメルを安心させる。魅力と魔力が得意。'
 };
 return '<main class="starter-stage stage-root">'+
  '<div class="stage-layer layer-bg">'+art('scene-lab','workshop-bg',false,{decorative:true,fallbackHtml:labBackdropSvg(0)})+'</div>'+
  '<div class="stage-layer layer-env starter-scrim" aria-hidden="true"></div>'+
  '<div class="stage-layer layer-hud starter-hud">'+
   '<header class="starter-topbar">'+
    '<div class="ritual-title-banner"><span class="ritual-kicker">First Partner</span><h2>'+L('最初の眠った玩具を選ぶ','Choose Your First Sleeping Toy')+'</h2></div>'+
    '<div class="row topbar-right-actions">'+getFullscreenButtonMarkup('bar')+'<button type="button" class="btn brass-btn" data-act="title" data-arg="">'+svgIcon('title','ico')+'<span>'+L('タイトル','Title')+'</span></button></div>'+
   '</header>'+
   '<p class="starter-subtitle">'+L('研究台に置く玩具を一つ選んでください。選ばなかった2つも森の修復後に仲間にできます。','Choose one toy to place on the research table. You can befriend the other two after restoring the forest.')+'</p>'+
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
       button(L('この玩具を調べる','Inspect This Toy'),'pick',id,'jewel-cta jewel-gold starter-pick-btn')+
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
 const side=nav.map(([id,_ch,label,lock])=>'<button class="tab '+(id===screen?'active':'')+'" data-act="nav" data-arg="'+id+'" '+(id===screen?'aria-current="page"':'')+'>' +'<span class="nav-ico" aria-hidden="true">'+(id==='story'?facilityIcon('story','ico','book'):svgIcon(id,'ico'))+'</span><span>'+navLabel(id,label)+'</span>'+(id==='quest'&&unclaimed?'<small class="nav-badge" aria-label="'+L('受け取れる報酬','Claimable Rewards')+'">'+unclaimed+'</small>':'')+(lock>game.rank(g)?'<small class="nav-lock">R'+lock+'</small>':'')+'</button>');
 const bgHook=sceneId?optionalArt(sceneId,'shell-scene-bg'):'';
 return '<div class="shell">'+
  '<header class="bar">'+
   '<button type="button" class="brand" data-act="nav" data-arg="lab"><span class="brand-crest" aria-hidden="true">'+svgIcon('lab','ico')+'</span><span><strong>'+L('ゆめいろトイラボ','Yumeiro Toy Lab')+'</strong><small>YUMEIRO TOY LAB</small></span></button>'+
   '<div class="bar-hud"><span class="hud-chip">'+svgIcon('star','ico')+L('研究ランク ','Rank ')+'<b>'+game.rank(g)+'</b></span><span class="hud-chip">'+phaseIcon(game.phase(g))+dayPhaseText()+'</span><span class="hud-chip">'+svgIcon('gem','ico')+L('研究 ','Research ')+'<b>'+g.rp+'</b> pt</span></div>'+
   '<div class="row bar-actions">'+getFullscreenButtonMarkup('bar')+'<button type="button" class="icon-circle-btn" data-act="settings" data-arg="" title="'+L('設定','Settings')+'" aria-label="'+L('設定','Settings')+'">'+svgIcon('settings','ico')+'</button><button type="button" class="icon-circle-btn" data-act="title" data-arg="" title="'+L('タイトルへ','Title Screen')+'" aria-label="'+L('タイトルへ','Title Screen')+'">'+svgIcon('title','ico')+'</button></div>'+
  '</header>'+
  '<div class="shell-body">'+
   '<aside class="side"><small>'+L('研究所の設備','Workshop')+'</small><nav aria-label="'+L('研究所の設備','Workshop Navigation')+'">'+side.slice(0,8).join('')+'<hr>'+side.slice(8).join('')+'</nav></aside>'+
   '<main class="view view--'+(screen==='map'&&g.trip?'trip':screen)+'">'+bgHook+content+'</main>'+
  '</div>'+
 '</div>';
}

function labLeaderHtml(leader,petTapAct){
 const lName=petName(leader);
 return '<button type="button" class="workshop-actor actor-leader belljar-display'+(isFinal('fg-lab-belljar')?' has-belljar-img':'')+'" data-act="'+petTapAct+'" data-arg="'+leader.uid+'" data-sim-uid="'+leader.uid+'" data-actor="party-0" data-ground-y="1" style="--actor-x:52%;--actor-y:52%;--actor-z:3" title="'+escape(lName)+(settings.simEnabled?L('に呼びかける',' — Say hello'):L('の詳細を見る',' — View details'))+'">'+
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
 return '<button type="button" class="workshop-actor actor-companion sim-roamer" data-act="'+petTapAct+'" data-arg="'+p.uid+'" data-sim-uid="'+p.uid+'" data-actor="party-'+(idx+1)+'" data-ground-y="1" style="'+fallbackPos+'" title="'+escape(pName)+(settings.simEnabled?L('に呼びかける',' — Say hello'):L('の詳細を見る',' — View details'))+'">'+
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
   const defaultLine=g.done.includes(5)?L('戻ってきた夢を、図鑑にもっと集めよう。','Let’s record even more of the returned dreams in our Grimoire.'):g.done.length?L('次の場所にも、眠っている玩具が待ってるよ。','More sleeping toys are waiting in the next region.'):L('最初はこんぺいとうの森へ。今日はどんな夢に会えるかな？','First, let’s head to Konpeito Forest. What kind of dream will we meet today?');
   if(w)w.innerHTML='<b>'+L('ティティ','Titi')+'</b>'+(en()?': “'+defaultLine+'”':'「'+defaultLine+'」');
   card.querySelector('.ws-sim-actions')?.remove();
  }
 }

 const rotBtn=app.querySelector('.ws-rotate-btn');
 if(rotBtn){
  const benchCount=Math.max(0,g.pets.length-activePets.length);
  rotBtn.textContent=en()?'Rotate Workshop Companions ('+benchCount+' waiting)':'工房の仲間を交代（控え'+benchCount+'体）';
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
 const workshopLine=labInteraction?.line||(g.done.includes(5)?L('戻ってきた夢を、図鑑にもっと集めよう。','Let’s record even more of the returned dreams in our Grimoire.'):g.done.length?L('次の場所にも、眠っている玩具が待ってるよ。','More sleeping toys are waiting in the next region.'):L('最初はこんぺいとうの森へ。今日はどんな夢に会えるかな？','First, let’s head to Konpeito Forest. What kind of dream will we meet today?'));
 const petTapAct=settings.simEnabled?'greetLabPet':'inspectPet';
 const dockItems=[
  {id:'map',label:L('探索','Explore'),primary:true,badge:''},
  {id:'pets',label:L('トイメル','Toymel'),badge:g.party.length+'/3'},
  {id:'repair',label:L('玩具修復','Restore'),badge:unfixedCount?String(unfixedCount):''},
  {id:'awaken',label:L('覚醒','Awaken'),glow:fixedCount>0,badge:fixedCount?String(fixedCount):''},
  {id:'craft',label:L('素材加工','Craft'),badge:''},
  {id:'evolve',label:L('進化','Evolve'),lock:2},
  {id:'fusion',label:L('夢融合','Fusion'),lock:4},
  {id:'book',label:L('研究図鑑','Grimoire'),badge:g.catalog.species.length+'/32'}
 ];
 const v33Open=isPostGameUnlocked(g);
 const v33ClaimCount=v33Open?evaluateAllResearchTasks(g,{simStory:sim.story,simEnabled:settings.simEnabled}).filter(t=>t.status==='claimable').length:0;
 const v33ObsPhenCount=scanObservablePhenomena(g,{simStory:sim.story,simEnabled:settings.simEnabled,activePhenomena:getAllActivePhenomena()}).filter(o=>!o.alreadyObserved).length;
 const storyRailBadge=(v33ClaimCount+v33ObsPhenCount)>0?String(v33ClaimCount+v33ObsPhenCount):'';
 const railItems=[
  {act:'nav',arg:'story',ico:'story',fallbackIco:'book',label:L('物語・日誌','Journal'),badge:storyRailBadge,highlight:v33ClaimCount>0},
  {act:'nav',arg:'quest',ico:'quest',label:L('研究課題','Requests'),badge:unclaimed?String(unclaimed):'',highlight:unclaimed>0},
  {act:'nav',arg:'contest',ico:'contest',label:L('コンテスト','Contest'),lock:3},
  {act:'nav',arg:'bag',ico:'bag',label:L('持ち物','Satchel')},
  {act:'restLab',arg:'',ico:'rest',label:L('休息する','Rest')}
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
    '<div class="ws-profile"'+(equippedTitle?' title="'+L('称号：','Title: ')+escape(equippedTitle)+'"':'')+'>'+
     '<div class="ws-portrait">'+art('titi-icon','ws-portrait-art',false,{decorative:true,fallbackHtml:'<span class="ws-portrait-crest">'+svgIcon('sparkles','ico')+'</span>'})+'</div>'+
     '<div class="ws-rank-box'+(equippedTitle?' has-title':'')+'">'+
      '<div class="ws-rank-row"><strong>'+L('研究ランク ','Research Rank ')+currentRank+'</strong><span>'+g.rp+' / '+nextRankRp+' pt</span></div>'+
      '<div class="ws-rank-bar" aria-hidden="true"><i style="width:'+rankPct+'%"></i></div>'+
      (equippedTitle?'<div class="ws-title-emblem" aria-label="'+L('装備中の称号','Equipped Title')+'"><span class="ws-title-star" aria-hidden="true">✦</span><span>'+escape(equippedTitle)+'</span></div>':'')+
     '</div>'+
    '</div>'+
    '<div class="ws-capsules">'+
     '<div class="hud-capsule"><span class="hud-gem">'+phaseIcon(currentPhase)+'</span><span class="hud-val">'+dayPhaseText()+'</span></div>'+
     '<div class="hud-capsule"><span class="hud-gem">'+svgIcon('gem','ico')+'</span><span class="hud-val">'+L('研究 ','RP ')+'<b>'+g.rp+'</b> pt</span></div>'+
     '<div class="hud-capsule"><span class="hud-gem">'+svgIcon('book','ico')+'</span><span class="hud-val">'+L('図鑑 ','Grimoire ')+'<b>'+g.catalog.species.length+'</b>/32</span></div>'+
    '</div>'+
    '<div class="ws-top-actions">'+
     getFullscreenButtonMarkup('bar')+
     '<button type="button" class="icon-circle-btn" data-act="settings" data-arg="" title="'+L('設定','Settings')+'" aria-label="'+L('設定','Settings')+'">'+svgIcon('settings','ico')+'</button>'+
     '<button type="button" class="icon-circle-btn" data-act="title" data-arg="" title="'+L('タイトルへ','Title Screen')+'" aria-label="'+L('タイトルへ','Title Screen')+'">'+svgIcon('title','ico')+'</button>'+
    '</div>'+
   '</header>'+
   '<aside class="ws-left-rail" aria-label="'+L('研究所メニュー','Workshop Menu')+'">'+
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
   '<aside class="ws-note-card" aria-label="'+L('研究所のメモ','Workshop Notes')+'">'+
    '<button type="button" class="ws-story-link" data-act="nav" data-arg="story" title="'+L('研究日誌・物語回想を開く','Open Research Journal & Story Replay')+'"><span class="ws-story-chapter">'+escape(storyObj.chapter.code)+'</span><span class="ws-story-goal">'+escape(storyObj.label)+'</span></button>'+
    '<p class="ws-whisper"><b>'+(labInteraction?escape(labInteraction.petName):L('ティティ','Titi'))+'</b>'+(labInteraction?(en()?': ':'　')+escape(labInteraction.line):(en()?': “'+workshopLine+'”':'「'+workshopLine+'」'))+'</p>'+
    (labInteraction?'<div class="ws-sim-actions"><small class="ws-sim-state">'+escape(labInteraction.actionLabel)+'</small><button type="button" class="ws-sim-detail-btn" data-act="inspectPet" data-arg="'+labInteraction.uid+'">'+L('詳細・思い出','Profile & Memories')+'</button></div>':'')+
    labLifeHtml+
    (settings.simEnabled?'<div class="sim-phenomenon-pill" hidden></div>':'')+
    (settings.simEnabled&&g.pets.length>5?'<div class="ws-rotate-row"><button type="button" class="ws-rotate-btn" data-act="rotateLab" data-arg="" title="'+L('控えのトイメルと工房の仲間を安全に交代します','Gently rotate waiting companions into the workshop')+'">'+(en()?'Rotate Workshop Companions ('+(g.pets.length-Math.min(5,g.pets.length))+' waiting)':'工房の仲間を交代（控え'+(g.pets.length-Math.min(5,g.pets.length))+'体）')+'</button></div>':'')+
    (upcomingLoc?'<button type="button" class="ws-quest-link" data-act="nav" data-arg="quest"><span class="ws-quest-kicker">'+(unclaimed?L('報酬受取可','Reward Ready'):L('次の研究課題','Next Request'))+'</span><span class="ws-quest-title">'+upcomingLoc.title+'</span><span class="ws-quest-prog">'+game.missionProgress(g,upcoming)+' / '+upcoming.n+'</span></button>':'<div class="ws-quest-done">'+L('現在の研究課題をすべて達成しました','All current research requests completed')+'</div>')+
   '</aside>'+
   '<nav class="ws-bottom-dock" aria-label="'+L('研究所の施設','Workshop Stations')+'">'+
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
 const header=heading(L('玩具修復','Toy Restoration'),tutorial?L('「まずは傷を直そう。必要な素材は研究台にあるよ。」','"Let’s mend the damage first. The materials we need are right here on the bench."'):L('持ち帰った原型玩具を修復台で整え、夢を宿せる状態にします。','Mend sleeping prototype toys at the workbench so they can hold dreamlight again.'),
  '<span class="hud-chip">'+svgIcon('repair','ico')+L('所持玩具 ','Toys Held ')+'<b>'+list.length+'</b>'+L(' 個','')+'</span>');
 const body=list.length?'<div class="workbench-grid">'+list.map(t=>{
  const a=locToy(t.id);
  return '<article class="workbench-card ornate-panel'+(t.fixed?' is-fixed':' is-damaged')+'">'+filigreeCorners()+
   '<div class="workbench-stage-pad'+(isFinal('scene-workbench')?' has-scene-workbench':'')+'">'+
    '<span class="workbench-halo" aria-hidden="true"></span>'+
    art(a.assetId,'sprite workbench-toy-sprite '+(t.fixed?'toy-fixed':'toy-damaged'),false,{lazy:!tutorial})+
    '<span class="workbench-state-tag '+(t.fixed?'is-fixed':'is-damaged')+'">'+(t.fixed?L('修復済み','Restored'):L('要修復','Needs Repair'))+'</span>'+
   '</div>'+
   '<div class="workbench-body">'+
    '<div class="workbench-head"><small>'+a.family+' · '+L('適性 ','Affinity: ')+a.tendency+'</small><h3>'+a.name+'</h3></div>'+
    (t.fixed
     ?'<p class="mint workbench-ready-note">'+L('魔法研究台に置いて覚醒できます。','Ready to place on the Awakening Table.')+'</p>'+button(svgIcon('awaken','ico')+'<span>'+L('覚醒台に置く','Place on Table')+'</span>','toAwake',t.uid,'violet workbench-btn')
     :'<div class="workbench-cost-label">'+L('修復に使う道具・素材','Restoration Materials')+'</div>'+cost(a.repair)+button(svgIcon('repair','ico')+'<span>'+L('素材を使って修復','Restore Toy')+'</span>','repair',t.uid,'primary workbench-btn',!game.has(g,a.repair)))+
   '</div>'+
  '</article>';
 }).join('')+'</div>':none(L('原型玩具がありません。探索の宝箱や玩具発見地点を調べましょう。','No prototype toys in storage. Search chests and toy sites during expeditions.'));
 return header+body;
}

/* ==========================================================================
   6. AWAKENING RITUAL TABLE (awakenScreen) + SKIPPABLE PHASED CINEMATIC
   ========================================================================== */
function awakenScreen(tutorial=false){
 const repaired=g.toys.filter(t=>t.fixed);
 const item=repaired.find(t=>String(t.uid)===selection)??repaired[0];
 const backBtn=tutorial
  ?'<button type="button" class="icon-circle-btn ritual-back-btn" data-act="title" data-arg="" title="'+L('タイトルへ','Title Screen')+'" aria-label="'+L('タイトルへ','Title Screen')+'">'+svgIcon('back','ico')+'</button>'
  :'<button type="button" class="icon-circle-btn ritual-back-btn" data-act="nav" data-arg="lab" title="'+L('研究所へ戻る','Back to Workshop')+'" aria-label="'+L('研究所へ戻る','Back to Workshop')+'">'+svgIcon('back','ico')+'</button>';
 const topHeader='<header class="ritual-topbar">'+
  '<div class="ritual-title-cluster">'+backBtn+'<div class="ritual-title-banner"><span class="ritual-kicker">Awakening Ritual</span><h2>'+L('魔法の研究台・覚醒','Magic Table · Awakening')+'</h2></div></div>'+
  '<div class="ritual-top-tools">'+
   '<span class="hud-chip">'+phaseIcon(game.phase(g))+dayPhaseText()+'</span>'+
   (!tutorial?'<button type="button" class="btn brass-btn ritual-mini-btn" data-act="restLab" data-arg="">'+svgIcon('rest','ico')+'<span>'+L('休息','Rest')+'</span></button>':'')+
   getFullscreenButtonMarkup('bar')+
   '<button type="button" class="icon-circle-btn" data-act="settings" data-arg="" title="'+L('設定','Settings')+'" aria-label="'+L('設定','Settings')+'">'+svgIcon('settings','ico')+'</button>'+
  '</div>'+
 '</header>';
 if(!item){
  return '<main class="ritual-stage stage-root">'+
   '<div class="stage-layer layer-bg">'+art('scene-awaken','ritual-scene-bg',false,{decorative:true,fallbackHtml:awakenBackdropSvg()})+'</div>'+
   '<div class="stage-layer layer-hud ritual-empty-hud">'+topHeader+
    '<div class="ritual-empty-card ornate-panel">'+filigreeCorners()+
     '<div class="ritual-empty-circle">'+magicCircleSvg(false)+'</div>'+
     '<h3>'+L('修復済みの原型玩具がありません','No Restored Prototype Toys')+'</h3>'+
     '<p class="muted">'+L('持ち帰った原型玩具を「玩具修復」で整えてから、魔法研究台に置いてください。','Mend a prototype toy at the Toy Restoration bench before placing it on the Magic Table.')+'</p>'+
     '<div class="row">'+button(L('玩具修復を開く','Open Restoration'),'nav','repair','primary')+button(L('研究所へ戻る','Back to Workshop'),'nav','lab','brass-btn')+'</div>'+
    '</div>'+
   '</div>'+
  '</main>';
 }
 const toy=locToy(item.id);
 const options=Object.values(species).filter(s=>s.cost&&s.toy===item.id&&(!tutorial||s.id===g.starter));
 const recipe=options.find(s=>s.id===choiceId)??options[0];
 if(!recipe){
  return '<main class="ritual-stage stage-root"><div class="stage-layer layer-bg">'+art('scene-awaken','ritual-scene-bg',false,{decorative:true,fallbackHtml:awakenBackdropSvg()})+'</div><div class="stage-layer layer-hud ritual-empty-hud">'+topHeader+'<div class="ritual-empty-card ornate-panel">'+filigreeCorners()+'<h3>'+L('通常の覚醒レシピがない玩具です','No Standard Awakening Recipe for This Toy')+'</h3>'+button(L('研究所へ戻る','Back to Workshop'),'nav','lab','primary')+'</div></div></main>';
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
   '<button type="button" class="jewel-slot" data-act="slotAdd" data-arg="'+id+'" '+(canAdd?'':'disabled')+' title="'+escape(en()?'Place 1 '+mName+' (Held: '+owned+')':mName+'を1個配置（所持 '+owned+'）')+'">'+
    '<span class="jewel-gem-bg" aria-hidden="true"></span>'+
    art(materials[id].assetId,'jewel-mat-art',false,{decorative:true})+
    '<span class="jewel-count">'+placed+'/'+need+'</span>'+
   '</button>'+
   (placed>0?'<button type="button" class="jewel-remove" data-act="slotRemove" data-arg="'+id+'" title="'+L('1個外す','Remove 1')+'" aria-label="'+escape(en()?'Remove 1 '+mName:mName+'を1個外す')+'">−</button>':'')+
   '<span class="jewel-label">'+mName+'<small>'+L('所持','Held ')+owned+'</small></span>'+
  '</div>';
 }).join(''):'<div class="ritual-locked-hint">'+L('研究ランク '+recipe.rank+' で必要素材が判明します','Required materials revealed at Research Rank '+recipe.rank)+'</div>';
 const statusBanner=reasonText
  ?'<div class="ritual-status is-warn">'+escape(reasonText)+'</div>'
  :ready
   ?'<div class="ritual-status is-ready">'+L('魔法鍵を回して覚醒できます','Turn the Magic Key to begin Awakening')+'</div>'
   :'<div class="ritual-status">'+(tutorial?L('素材スロットを押してセットし、ハートの鍵を回してね。','Tap the material slots to set them, then turn the heart-shaped key.'):L('光る宝石スロットを押して素材を必要数セットしてください。','Tap the glowing jewel slots to place the required materials.'))+'</div>';
 const circleGraphic=isFinal('ui-magic-circle')?optionalArt('ui-magic-circle','magic-circle-img'+(ready?' is-ready':'')):magicCircleSvg(ready);
 return '<main class="ritual-stage stage-root'+(ready?' is-ready':'')+'">'+
  '<div class="stage-layer layer-bg">'+art('scene-awaken','ritual-scene-bg',false,{decorative:true,fallbackHtml:awakenBackdropSvg()})+'</div>'+
  '<div class="stage-layer layer-env" aria-hidden="true"><span class="sparkle s1"></span><span class="sparkle s2"></span><span class="sparkle s3"></span><span class="sparkle s4"></span></div>'+
  '<div class="stage-layer layer-fg" aria-hidden="true">'+optionalArt('fg-lab-lantern','fg-lantern-layer')+'</div>'+
  '<div class="stage-layer layer-hud ritual-layout">'+
   topHeader+
   '<div class="ritual-body">'+
    '<section class="ritual-altar" aria-label="'+L('魔法儀式台','Awakening Altar')+'">'+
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
      '<button type="button" class="btn jewel-cta ritual-trigger'+(ready?' is-ready':'')+'" data-act="awaken" data-arg="'+item.uid+'" '+(ready?'':'disabled')+' title="'+escape(reasonText||L('素材スロットを埋めてください','Fill all material slots first'))+'">'+
       svgIcon('key','ico ico-key')+'<span>'+L('魔法鍵を回して覚醒','Turn Key to Awaken')+'</span>'+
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
      '<label class="ritual-select-label"><span>'+L('覚醒レシピ','Awakening Recipe')+'</span>'+select('awake-recipe',options.map(s=>[s.id,spName(s.id)+(en()?' · ':' ／ ')+locAttr(s.attr)]),recipe.id,L('覚醒レシピ','Awakening Recipe'))+'</label>'+
      '<div class="ritual-recipe-scroll">'+recipeDetails(recipe,visible)+'</div>'+
      (visible?'<div class="ritual-slot-actions">'+
       '<button type="button" class="btn brass-btn" data-act="slotFill" data-arg="'+recipe.id+'" '+(!game.has(g,recipe.cost)?'disabled':'')+'>'+L('必要素材をまとめて置く','Auto-Fill Slots')+'</button>'+
       (placedCount>0?'<button type="button" class="btn plain" data-act="slotClear" data-arg="">'+L('戻す','Clear')+'</button>':'')+
      '</div>':'')+
     '</section>'+
     '<section class="ritual-tray ornate-panel" aria-label="'+L('修復済みの原型玩具','Restored Prototype Toys')+'">'+
      '<div class="ritual-tray-head"><span>'+L('原型玩具（'+repaired.length+'）','Prototype Toys ('+repaired.length+')')+'</span>'+select('awake-toy',repaired.map(t=>[t.uid,toyName(t.id)]),item.uid,L('原型玩具','Prototype Toy'))+'</div>'+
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
   '<div class="cin-caption"><span class="eyebrow">Awakening</span><strong>'+escape(awakenedName)+L(' が目を覚ましました',' has awakened!')+'</strong></div>'+
   '<button type="button" class="btn brass-btn cin-skip" data-act="skipAwaken" data-arg="">'+L('スキップ','Skip')+'</button>'+
  '</div>'+
 '</main>';
}

/* ==========================================================================
   HELPERS (Recipes, Research, Region Details, Collection Goal, Training)
   ========================================================================== */
function recipeDetails(s,visible){
 const lock=L('研究ランク '+s.rank,'Research Rank '+s.rank);
 if(!visible)return '<small>'+lock+L(' で素材と条件を公開',' reveals materials and requirements')+'</small>';
 const conditions=[lock,s.phase===2?L('夜（研究所で休息）','Night (Rest at Workshop)'):'',...s.requiredClearedAreas.map(i=>en()?'Restore '+areaName(i):areaName(i)+'の修復')].filter(Boolean);
 return '<p>'+conditions.join(en()?' · ':' ／ ')+'</p>'+cost(s.cost)+'<details><summary>'+L('素材の入手先と使用後の残数','Material Sources & Remaining Stock')+'</summary>'+
  Object.entries(s.cost).map(([id,n])=>'<p><b>'+matName(id)+'</b>'+(en()?' · Remaining: '+Math.max(0,game.owns(g,id)-n):' ／ 残り '+Math.max(0,game.owns(g,id)-n)+'個')+'<br><small>'+origin(id)+'</small></p>').join('')+'</details>';
}
function researchChecklist(i){
 const rows=game.worldResearch(g,i);
 return '<ul class="research-list">'+rows.map(r=>'<li class="'+(r.saved?'is-saved':r.pending?'is-pending':'')+'">'+locResearchRecord(r.id,r.name)+(en()?' · ':' ／ ')+(r.saved?L('記録済み','Recorded'):r.pending?L('仮成果','Provisional'):L('未取得','Unrecorded'))+'</li>').join('')+'</ul>';
}
function studyDetails(i,node=null){
 const a=areas[i],r=regionalResearch[i],members=g.party.map(uid=>g.pets.find(p=>p.uid===uid));
 const rows=r.studies.filter(s=>!node||s.at===node).map(s=>{
  const ready=members.some(p=>s.skills.includes(species[p.id].skill)&&p.fatigue<8&&game.skillValue(p)>=s.min);
  const hints=s.skills.map(skill=>{
   const pref=Object.values(species).filter(x=>x.skill===skill&&x.cost&&x.rank<=game.rank(g)&&x.requiredClearedAreas.every(id=>g.done.includes(id))).slice(0,3);
   const careLabel=locCareActionLabel(game.training[['feed','strength','study','magic','play'][skillStats[skill]]].label);
   return locSkill(skill)+' · '+locStat(stats[skillStats[skill]])+' '+s.min+' ('+careLabel+')'+
    (pref.length?L(' 候補 ',' · Candidates: ')+pref.map(p=>spName(p.id)+(en()?': ':'：')+toyName(p.toy)+(en()?' / ':'／')+giftText(p.cost)+(en()?' / ':'／')+toyOrigin(p.toy)+(en()?' / ':'／')+Object.keys(p.cost).map(id=>matName(id)+(en()?': ':'は')+origin(id)).join(sep())).join(' | '):'');
  });
  const reqObj=r.required.find(req=>req.id===s.result);
  const reqName=locResearchRecord(s.result,reqObj?.name||s.result);
  return '<li>'+locNodeName(i,s.at)+(en()?' · ':' ／ ')+reqName+(s.phase===2?L('（夜）',' (Night)'):'')+(s.pairOnly?L('（複合のみ）',' (Pair Only)'):'')+(en()?' · ':' ／ ')+(ready?L('能力と疲労は条件内','Party Ready'):L('編成・育成を確認','Check Party / Stats'))+'<br><small>'+hints.join('<br>')+'</small></li>';
 });
 if(r.survey&&(!node||node===r.survey.at))rows.push('<li>'+locNodeName(i,r.survey.at)+(en()?' · Survey Mechanism (AP '+r.survey.cost+', no special skill needed)':' ／ 機構を調べる（行動力'+r.survey.cost+'、専門能力不要）')+'</li>');
 return rows.length?'<details><summary>'+L('研究手順と編成のヒント','Research Steps & Party Hints')+'</summary><ul class="research-list">'+rows.join('')+'</ul></details>':'';
}
function prepareRegion(i){
 const a=areas[i], aLoc=locArea(i);
 if(!a||!game.openArea(g,i))return;
 const targets=game.toyTargets(g,i);
 const roster=g.party.map(uid=>g.pets.find(p=>p.uid===uid)).map(p=>subject(species[p.id].assetId,escape(petName(p))+(en()?' · Fatigue ':'・疲労')+p.fatigue+'/8')).join(sep());
 popup(en()?'Prepare for '+aLoc.name:a.name+'への出発準備',
  '<div class="dialog-region-banner">'+art('area-'+i,'dialog-region-art',false,{decorative:true,fallbackHtml:areaBackdropSvg(i)})+'<span class="pill">'+msg(game.regionStatus(g,i))+'</span></div>'+
  '<p>'+L('行動力 ','AP ')+'<b>'+game.partyPower(g)+'</b>'+(en()?' · ':' ／ ')+phaseLabel(game.phase(g))+(en()?' · ':' ／ ')+roster+'</p>'+
  researchChecklist(i)+'<p>'+L('修復・維持研究に必要な素材','Materials for Restoration / Maintenance')+'</p>'+cost(a.nodes.goal.cost)+studyDetails(i)+
  (game.nextToy(g,a).royalGuarantee?'<p class="gold">'+L('通常探索の次の発見は記憶を抱くうさぎです。','Your next standard discovery here will be the Memory-Holding Rabbit.')+'</p>':'')+
  '<label>'+L('探す玩具','Target Toy')+select('expedition-target',[['',L('通常の循環','Normal Rotation')],...targets.map(id=>[id,toyName(id)])],'',L('探す玩具','Target Toy'))+'</label>'+
  (!targets.length?'<small>'+L('指定探索は研究ランク'+researchBalance.requiredForTargetRank+'以上で、この地域で探索から持ち帰った玩具が対象です。','Targeted search unlocks at Research Rank '+researchBalance.requiredForTargetRank+'+ for toys previously discovered in this region.')+'</small>':''),
  button(L('戻る','Back'),'close')+button(L('このエリアに出発','Depart'),'depart',i,'primary'));
}
function regionDetails(i){
 const a=areas[i],aLoc=locArea(i),r=g.regions[i],eco=sim.getRegionEcologyInfo(i);
 popup(aLoc.name,
  '<div class="dialog-region-banner">'+art('area-'+i,'dialog-region-art',false,{decorative:true,fallbackHtml:areaBackdropSvg(i)})+'<span class="pill">'+msg(game.regionStatus(g,i))+'</span></div>'+
  researchChecklist(i)+
  (eco?'<div class="sim-eco-summary"><small>'+L('夢の気配：','Dream Atmosphere: ')+escape(eco.atmosphere)+'</small><span>'+L('夢エネルギー ','Dream Energy ')+eco.dreamEnergy+(en()?' ('+eco.energyLabel+') · ':'（'+eco.energyLabel+'） ／ ')+eco.signatureLabel+' '+eco.signatureValue+(en()?' · Wildlife: ':' ／ 野生 ')+eco.wildLabel+'</span></div>':'')+
  (g.done.includes(i)?'<p>'+L('回復した夢の流れ ／ ','Restored Dream Flow · ')+locMaintenance(i,regionalResearch[i].maintenance)+'</p>':'')+
  '<p>'+L('発見した玩具 ','Toys Found: ')+(r.toys.map(id=>toyName(id)).join(sep())||L('記録なし','None yet'))+'</p>'+
  '<p>'+L('観察したトイメル ','Wild Toymel Observed: ')+(r.wild.map(id=>spName(id)).join(sep())||L('記録なし','None yet'))+'</p>'+
  '<p>'+L('取得した素材 ','Materials Gathered: ')+(r.materials.map(id=>matName(id)).join(sep())||L('記録なし','None yet'))+'</p>'+studyDetails(i));
}
function collectionGoalDetails(){
 const goal=game.collectionGoal(g);
 if(!goal)return '';
 const {evo,mix,origin:base,candidates,recipe,toy,toyState,repairCost,donors}=goal;
 const mode=mix?L('夢融合','Dream Fusion'):evo?L('進化','Evolution'):L('通常覚醒','Awakening');
 const seed=evo?'<p>'+L('進化元 ','Evolves From: ')+spName(base.id)+(en()?' · ':' ／ ')+msg(game.evolutionConditions(evo))+'</p>'+
  (candidates.length?'<p>'+candidates.map(p=>escape(petName(p))+' Lv.'+game.level(p)+(en()?' · Bond ':'・親密度')+p.bond+(en()?' · Expeditions ':'・有効探索')+game.effectiveTrips(p)).join(sep())+'</p>':'<p>'+L('進化元を先に通常覚醒してください。','Awaken the pre-evolution species first.')+'</p>'):'';
 const fusionInfo=mix?'<p>'+L('融合元は消費しません。各Lv.'+mix.level+'・親密度'+mix.bond,'Resonance partners remain in your workshop. Both need Lv. '+mix.level+' and Bond '+mix.bond+'.')+'</p>'+mix.donors.map((attr,i)=>{
  const found=donors[i].map(p=>escape(petName(p))+' Lv.'+game.level(p)+(en()?' · Bond ':'・親密度')+p.bond);
  const options=Object.values(species).filter(s=>s.attr===attr&&s.cost&&s.rank<=game.rank(g)&&s.requiredClearedAreas.every(i=>g.done.includes(i))).map(s=>spName(s.id)+(en()?': ':'：')+toyName(s.toy)+sep()+gift(s.cost)+(s.phase===2?L('（夜）',' (Night)'):''));
  return '<p>'+attrLabel(attr)+L('：',': ')+(found.length?found.join(sep()):options.length?L('覚醒候補 ','Awakening candidates: ')+options.join(en()?' / ':'／'):L('候補の解放条件を確認してください。','Check unlock conditions for candidates.'))+'</p>';
 }).join(''):'';
 const conditions=recipe?'<p>'+L('研究ランク ','Research Rank ')+recipe.rank+(en()?' · ':' ／ ')+(recipe.phase===2?L('夜（研究所で休息）','Night (Rest at Workshop)'):L('時間帯指定なし','Any Time'))+
  (recipe.requiredClearedAreas?.length?L(' ／ 修復 ',' · Restore ')+recipe.requiredClearedAreas.map(i=>areaName(i)).join(en()?' & ':'・'):'')+'</p>':'';
 const sources=Object.keys(goal.cost).map(id=>{
  const c=craft.find(c=>c.out===id);
  return '<li>'+matName(id)+(en()?' · ':' ／ ')+origin(id)+(c?L('（加工：',' (Craft: ')+gift(c.cost)+L('）',')'):'')+'</li>';
 }).join('');
 return '<details class="goal-details"><summary>'+subject(goal.species.assetId,L('追跡中：','Tracking: ')+spName(goal.species.id))+(en()?' ('+mode+')':'（'+mode+'）')+'</summary>'+seed+fusionInfo+conditions+
  (toy?'<p>'+L('玩具 ','Toy: ')+subject(toys[toy].assetId,toyName(toy))+(en()?' · ':' ／ ')+msg(toyState)+(en()?' · ':' ／ ')+toyOrigin(toy)+'</p>':'')+
  (Object.keys(repairCost).length?'<p>'+L('修復素材 ','Restoration Materials: ')+gift(repairCost)+'</p>':'')+
  (recipe?.cost?'<p>'+(mix?L('融合素材 ','Fusion Materials: '):L('覚醒素材 ','Awakening Materials: '))+gift(recipe.cost)+'</p>':'')+
  '<p>'+L('必要素材の合計','Total Materials Needed')+'</p>'+cost(goal.cost)+'<ul>'+sources+'</ul>'+button(L('追跡を解除','Clear Goal'),'clearTarget','','plain')+'</details>';
}
function showTraining(id){
 const p=pickedPet(),t=game.training[id];
 if(!t)return;
 const recommended=game.recommendedFood(g,p,id);
 const options=[['',L('素材を選択','Choose a material')],...game.trainingFoods(p,id).map(food=>[food,matName(food)+' ×'+game.owns(g,food)+(food===recommended?L('・推奨',' · Recommended'):'')])];
 const reason=selectedFood?msg(game.trainingReason(g,p,id,selectedFood)):L('使用する素材を選んでください','Select a material to use.');
 const next=selectedFood?game.trainingForecast(p,id,selectedFood):p;
 const warn=selectedFood?msg(game.trainingWarning(g,selectedFood)):'';
 popup(locCareActionLabel(t.label)+' — '+escape(petName(p)),
  '<label>'+L('使う素材','Material')+select('training-food',options,selectedFood,L('使う素材','Material')).replace('<select ','<select data-training="'+id+'" ')+'</label>'+
  '<div class="training-forecast">'+
   '<span>'+locStat(stats[t.stat])+' <b>'+game.values(p)[t.stat]+' → '+game.values(next)[t.stat]+'</b></span>'+
   '<span>'+L('経験値 ','EXP ')+'<b>'+p.xp+' → '+next.xp+'</b></span>'+
   '<span>'+L('親密度 ','Bond ')+'<b>'+p.bond+' → '+next.bond+'</b></span>'+
   '<span>'+L('疲労 ','Fatigue ')+'<b>'+p.fatigue+' → '+next.fatigue+'</b></span>'+
  '</div>'+
  (selectedFood?'<p>'+L('消費 ','Uses: ')+subject(materials[selectedFood].assetId,matName(selectedFood)+' ×1')+'</p>':'')+(warn?'<p class="pink">'+warn+'</p>':'')+
  (reason?'<p class="muted">'+escape(reason)+'</p>':''),button(L('戻る','Back'),'close')+button(L('この素材で育てる','Care Together'),'train',id+':'+selectedFood,'primary',!!reason));
}

/* ==========================================================================
   7. EXPLORATION: ATLAS (Region Select) & FULL-STAGE EXPEDITION MAP (Ref Image 3)
   ========================================================================== */
function mapAtlas(){
 cachedMapEcoCandidates=getAvailableLifeStories(storyEngine,{screen:'map',maxTotal:4,includeDailyEpisodes:false}).filter(c=>c.category==='ecology');
 const ecoNotice=renderMapEcologyNotice(cachedMapEcoCandidates);
 return heading(L('探索 — 夢の世界地図','Explore — Dreamworld Atlas'),L('修復したい地域を選び、最大3体のトイメルと出かけます。','Choose a region to survey and restore with up to 3 Toymel companions.'),
  '<span class="hud-chip">'+svgIcon('sparkles','ico')+L('修復済み ','Restored ')+'<b>'+g.done.length+'</b> / '+areas.length+'</span>')+
 ecoNotice+
 '<div class="atlas-grid">'+areas.map((a,i)=>{
  const aLoc=locArea(i);
  const can=game.openArea(g,i), restored=g.done.includes(i);
  const doneRec=game.worldResearch(g,i).filter(r=>r.saved).length, totalRec=regionalResearch[i].required.length;
  return '<article class="atlas-card ornate-panel'+(restored?' is-restored':'')+(can?'':' is-locked')+'">'+
   '<div class="atlas-card-bg">'+art('area-'+i,'atlas-area-art',false,{decorative:true,fallbackHtml:areaBackdropSvg(i)})+'</div>'+
   '<div class="atlas-card-overlay">'+
    '<div class="atlas-card-top"><span class="atlas-status '+(restored?'is-restored':'')+'">'+msg(game.regionStatus(g,i))+'</span><span class="atlas-aff">'+(en()?locAttr(a.aff)+' Memory':a.aff+'の記憶')+'</span></div>'+
    '<div class="atlas-card-bottom">'+
     '<h3>'+aLoc.name+'</h3>'+
     '<p>'+aLoc.subtitle+'</p>'+
     '<div class="atlas-card-foot">'+
      '<small>'+L('地域研究 ','Research ')+doneRec+'/'+totalRec+'</small>'+
      (can?button(svgIcon('map','ico')+'<span>'+L('出発準備','Prepare')+'</span>','prepare',i,'primary atlas-go-btn'):'<small class="atlas-lock-note">'+L('前の地域の修復で解放','Restore previous region')+'</small>')+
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
  return '<div class="exp-party-medallion" title="'+escape(pName)+' '+L('疲労','Fatigue')+' '+p.fatigue+'/8">'+
   '<div class="exp-party-disc">'+art(species[p.id].assetId,'sprite',false,{decorative:true})+'</div>'+
   '<span class="exp-party-name">'+escape(pName)+'</span>'+
   '<div class="exp-fatigue-bar"><i style="width:'+pct+'%"></i></div>'+
   '<small>'+L('疲労 ','Fatigue ')+p.fatigue+'/8</small>'+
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
  (wildAgents.length?'<div class="stage-layer layer-actor exp-wildlife-layer">'+wildAgents.map(w=>{const wName=spName(w.speciesId);return '<button type="button" class="sim-wild-actor" data-act="greetWild" data-arg="'+w.id+'" data-wild-id="'+w.id+'" style="left:'+((w.x/960)*100).toFixed(2)+'%;top:'+((w.y/540)*100).toFixed(2)+'%" title="'+escape(en()?'Greet wild '+wName:'野生の'+w.name+'に挨拶する')+'">'+art(species[w.speciesId].assetId,'sprite sim-wild-sprite',false,{decorative:true})+'<span class="sim-wild-badge" aria-hidden="true">✦</span></button>';}).join('')+'</div>':'')+
  '<div class="stage-layer layer-hud exp-hud">'+
   '<header class="exp-topbar">'+
    '<div class="exp-power-cluster">'+
     '<div class="ws-portrait exp-portrait">'+art('titi-icon','ws-portrait-art',false,{decorative:true,fallbackHtml:'<span class="ws-portrait-crest">'+svgIcon('map','ico')+'</span>'})+'</div>'+
     '<div class="exp-power-box">'+
      '<div class="exp-power-head"><strong>'+aLoc.name+'</strong><span>'+L('行動力 ','AP ')+'<b>'+t.power+'</b> / '+t.max+'</span></div>'+
      '<div class="exp-power-bar"><i style="width:'+powerPct+'%"></i></div>'+
      '<div class="exp-power-sub"><span>'+(g.done.includes(a.id)?locMaintenance(a.id,regionalResearch[a.id].maintenance):aLoc.goal)+'</span><span>·</span><span>'+L('移動 '+game.moveCost(g)+'消費','Move: '+game.moveCost(g)+' AP')+'</span></div>'+
     '</div>'+
    '</div>'+
    '<div class="exp-top-right">'+
     '<span class="hud-chip">'+phaseIcon(t.phase)+phaseLabel(t.phase)+(a.nodes.goal.only===2&&t.phase!==2?L('（修復は夜）',' (Restore at Night)'):'')+'</span>'+
     '<button type="button" class="btn brass-btn exp-return-btn" data-act="returnAsk" data-arg="">'+svgIcon('lab','ico')+'<span>'+L('研究所へ帰還','Return to Workshop')+'</span></button>'+
     getFullscreenButtonMarkup('bar')+
     '<button type="button" class="icon-circle-btn" data-act="settings" data-arg="" title="'+L('設定','Settings')+'" aria-label="'+L('設定','Settings')+'">'+svgIcon('settings','ico')+'</button>'+
    '</div>'+
   '</header>'+
   '<div class="exp-body">'+
    '<section class="exp-map-zone" aria-label="'+L('探索マップ','Expedition Map')+'">'+
     '<div class="exp-chart">'+
      '<svg class="exp-edges" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+links+'</svg>'+
      Object.entries(a.nodes).map(([id,n])=>{
       const cls=id===t.at?'current':!game.moveReason(g,id)?'available':'';
       const details=(id===t.at?L('現在地','Here'):t.cleared.includes(id)?L('調査済み','Surveyed'):t.visited.includes(id)?L('訪問済み','Visited'):game.adjacent(g,id)?L('移動可能','Reachable'):L('未訪問','Unvisited'));
       const nName=locNodeName(a.id,id);
       return '<button type="button" class="exp-node '+cls+(t.cleared.includes(id)?' cleared':'')+'" style="left:'+n.x+'%;top:'+n.y+'%" title="'+escape(nName+(en()?' · ':'／')+details)+'" aria-label="'+escape(nName+(en()?' · ':'／')+details)+'" aria-pressed="'+(id===picked)+'" data-act="node" data-arg="'+id+'">'+
        '<span class="exp-node-disc">'+nodeIcon(n.type)+'</span>'+
        '<span class="exp-node-label">'+nName+'</span>'+
       '</button>';
      }).join('')+
     '</div>'+
     '<div class="exp-bottom-bar">'+
      '<div class="exp-party-strip" aria-label="'+L('探索パーティー','Expedition Party')+'">'+partyStrip+'</div>'+
      '<details class="trip-loot exp-loot-pouch"><summary>'+svgIcon('bag','ico')+'<span>'+L('見つけたもの（'+lootCount+'）','Finds ('+lootCount+')')+'</span></summary><div class="trip-loot-content">'+
       '<p>'+(gift(Object.fromEntries(Object.entries(t.bag).filter(([,v])=>v>0)))||L('素材はまだありません。','No materials found yet.'))+'</p>'+
       '<div class="row">'+t.toys.map(item=>pill(subject(toys[item.id].assetId,toyName(item.id)))).join('')+'</div>'+
       (t.goal&&Object.keys(t.goalReward).length?'<small class="gold">'+L('通常帰還で確保 ','Secured on normal return: ')+gift(t.goalReward)+'</small>':'')+
      '</div></details>'+
     '</div>'+
    '</section>'+
    '<aside class="exp-journal ornate-panel trip-detail" aria-label="'+L('地点の詳細','Location Details')+'">'+filigreeCorners()+
     '<div class="exp-journal-tags"><span class="exp-tag '+(isCurrent?'is-current':!blocked?'is-ready':'')+'">'+(isCurrent?L('現在地','Current'):!blocked?L('移動可能','Reachable'):game.adjacent(g,picked)?L('障害あり','Blocked'):L('経路外','Distant'))+'</span><span class="exp-tag-type">'+locNodeType(destination.type)+'</span></div>'+
     '<h3>'+locNodeName(a.id,picked)+'</h3>'+
     '<p class="muted exp-desc">'+(picked==='goal'&&g.done.includes(a.id)?L('回復した夢の流れを観察します。','Observe the restored flow of dreamlight here.'):locNodeDesc(a.id,picked))+'</p>'+
     expEcoBarHtml+
     (ecoInfo?'<details class="sim-eco-box"><summary>'+L('地域の夢の気配（夢エネルギー '+ecoInfo.dreamEnergy+'）','Regional Dream Flow (Energy '+ecoInfo.dreamEnergy+')')+'</summary><div class="sim-eco-lines"><span>'+escape(ecoInfo.atmosphere)+'</span><span>'+escape(ecoInfo.signatureLabel)+L('：',': ')+'<b>'+ecoInfo.signatureValue+'</b>'+(en()?' · Magic Activity: ':' ／ 魔法活性：')+'<b>'+ecoInfo.magicActivity+'</b></span><span>'+L('野生の仲間：','Wildlife: ')+escape(ecoInfo.wildLabel)+(en()?' · Resources: ':' ／ 資源の気配：')+escape(ecoInfo.resourceLabel)+'</span>'+(lastRegionReact&&lastRegionReact.areaId===a.id&&lastRegionReact.line?'<span class="sim-eco-skill-note">'+escape(lastRegionReact.line)+'</span>':'')+'<span class="sim-region-phen-live"'+(activeRegPhen?'':' hidden')+'>'+(activeRegPhen?L('発生中：','Active: ')+escape(activeRegPhen.name)+' — '+escape(activeRegPhen.desc):'')+'</span></div></details>':'')+
     (picked==='goal'?researchChecklist(a.id):'')+
     (regionalResearch[a.id].studies.some(s=>s.at===picked)?studyDetails(a.id,picked):'')+
     (destination.toys?'<small class="exp-hint">'+L('玩具候補：','Possible Toys: ')+[...new Set(game.nextToy(g,a).rotation)].map(id=>toyName(id)).join(en()?' · ':'・')+'<br>'+L('次の発見：','Next Find: ')+'<b>'+toyName(game.nextToy(g,a).id)+'</b></small>':'')+
     (destination.allowPlain===false?'<small class="exp-hint">'+L('水泳個体または歌う貝殻が必要です。人魚の回廊から人形棚へも進めます。','Requires a Swimming companion or Singing Shell. You can also reach the Doll Shelf from the Mermaid Corridor.')+'</small>':'')+
     '<div class="exp-actions-list">'+
     (isCurrent?(t.cleared.includes(picked)?'<p class="mint exp-cleared-note">'+L('一般調査済み','Surveyed')+'</p>':'')+game.choices(g).map(c=>{
      const noteRaw=game.actionReason(g,c), note=noteRaw?msg(noteRaw):'', preview=game.actionPreview(g,c);
      const hints=[
       preview.observed?L('観察 ','Observe: ')+spName(preview.observed):'',
       Object.keys(preview.rewards).length?L('獲得 ','Gain: ')+gift(preview.rewards):'',
       Object.keys(preview.parts.ability).length?L('能力追加 ','Skill Bonus: ')+gift(preview.parts.ability):'',
       preview.spendSources.map(({id,bag,lab})=>matName(id)+(en()?' (Bag '+bag+' / Workshop '+lab+')':' バッグ'+bag+'／研究所'+lab)).join(sep()),
       preview.records.length?L('研究成果 ','Research Record: ')+preview.records.map(id=>locResearchRecord(id,regionalResearch[t.index].required.find(r=>r.id===id)?.name||id)).join(en()?' · ':'・'):'',
       preview.expires?L('行動力を1以上残す必要があります。','Requires keeping at least 1 AP remaining.'):'',
       c.type==='repair'?L('素材は予約し、通常帰還で確定。強制帰還時は返却。','Materials are reserved and finalized on normal return (refunded on forced return).'):''
      ].filter(Boolean);
      const labelText=msg(c.label)+(en()?' · '+c.cost+' AP'+(c.pets?' · Fatigue +1 each':c.pet?' · Fatigue +1':''):' ／ 行動力'+c.cost+(c.pets?'・各疲労+1':c.pet?'・疲労+1':''));
      return '<div class="trip-action">'+button(escape(labelText),'explore',c.kind,(c.pets||c.pet)?'violet':'primary',!!noteRaw,note)+
       (note?'<small class="pink">'+escape(note)+'</small>':'')+
       (hints.length?'<details><summary>'+L('報酬・条件','Rewards & Details')+'</summary><small>'+hints.join('<br>')+'</small></details>':'')+'</div>';
     }).join(''):button(svgIcon('map','ico')+'<span>'+L('ここへ移動する','Move Here')+'</span>','move',picked,'jewel-cta jewel-gold exp-move-btn',!!blockedRaw)+(blocked?'<p class="muted">'+escape(blocked)+'</p>':''))+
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
 group.sort((a,b)=>petSort==='level'?game.level(b)-game.level(a):petSort==='name'?petName(a).localeCompare(petName(b),en()?'en':'ja'):b.uid-a.uid);
 const inParty=g.party.includes(p.uid);
 const labStatus=settings.simEnabled?sim.getLabParticipationStatus?.(p.uid):null;
 const canEvo=evolution.some(x=>x.from===p.id);
 const xpInLv=lv>=20?4:(p.xp%4);
 return heading(L('トイメル交流サロン','Toymel Care Salon'),L('仲間たちと触れ合い、育成や探索パーティーの編成を行います。','Spend time with your companions, nurture their growth, and organize your expedition party.'),
  '<span class="hud-chip">'+svgIcon('pets','ico')+L('探索編成 ','Party ')+'<b>'+g.party.length+'</b> / 3</span>')+
 '<div class="salon-layout">'+
  '<section class="pet-roster ornate-panel">'+
   '<div class="roster-filters">'+
    select('pet-filter',[['',L('すべて','All')],...attributes.map(a=>[a,attrLabel(a)]),...skills.map(k=>[k,locSkill(k)]),...Array.from({length:6},(_,i)=>[i+1,'★'+(i+1)])],ownFilter,L('絞り込み','Filter'))+
    select('pet-sort',[['recent',L('入手順','Newest')],['level',L('レベル順','Level')],['name',L('名前順','Name')]],petSort,L('並び替え','Sort'))+
   '</div>'+
   '<div class="pet-list stack" role="region" aria-label="'+L('所持トイメル','Your Toymel')+'">'+
    (group.length?group.map(x=>{
     const xPin=settings.simEnabled&&sim.getLabParticipationStatus?.(x.uid)?.isPinned;
     return '<button type="button" class="roster-card'+(x.uid===p.uid?' is-active':'')+'" data-act="pet" data-arg="'+x.uid+'">'+
     '<div class="roster-thumb">'+art(species[x.id].assetId,'sprite',false,{lazy:true,decorative:true})+'</div>'+
     '<div class="roster-meta"><b>'+escape(petName(x))+'</b><small>Lv.'+game.level(x)+' · '+locSkill(species[x.id].skill)+'</small></div>'+
     (g.party.includes(x.uid)?'<span class="roster-party-badge" title="'+L('編成中','In Party')+'">'+L('編成','Party')+'</span>':'')+
     (xPin&&!g.party.includes(x.uid)?'<span class="roster-lab-badge" title="'+L('工房で観察中','In Workshop')+'">'+L('観察','Lab')+'</span>':'')+
    '</button>';
    }).join(''):none(L('条件に合うトイメルがいません。','No Toymel match this filter.')))+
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
     '<p class="salon-traits">'+sLoc.personality+(en()?' · Favorite: ':' ／ 好物 ')+subject(materials[s.favorite].assetId,matName(s.favorite))+'</p>'+
     '<div class="salon-gauges">'+
      '<div class="salon-gauge"><span>'+L('親密度 ','Bond ')+'<b>'+p.bond+'</b>/100</span>'+meter(p.bond,100)+'</div>'+
      '<div class="salon-gauge"><span>'+L('疲労 ','Fatigue ')+'<b>'+p.fatigue+'</b>/8</span>'+meter(p.fatigue,8)+'</div>'+
      '<div class="salon-gauge"><span>'+L('次Lv経験値 ','Next Lv EXP ')+'<b>'+xpInLv+'</b>/4</span>'+meter(xpInLv,4)+'</div>'+
     '</div>'+
     statline(game.values(p))+
     '<div class="salon-sub-meta"><span>'+L('有効探索 '+p.trips+'回','Expeditions: '+p.trips)+'</span>'+(p.legacyTrips?'<span>· '+L('旧探索 '+p.legacyTrips+'回','Legacy Expeditions: '+p.legacyTrips)+'</span>':'')+(p.history.length?'<span>· '+L('進化歴 ','Evolution History: ')+p.history.map(id=>spName(id)).join('→')+'</span>':'')+'</div>'+
     '<div class="row salon-utility-row">'+
      button(inParty?L('編成から外す','Remove from Party'):L('パーティーに加える','Add to Party'),'equip',p.uid,inParty?'brass-btn':'violet',inParty?g.party.length===1:g.party.length===3)+
      (settings.simEnabled&&p.uid!==g.party[0]?button(labStatus?.isPinned?L('工房で観察中','In Workshop'):L('工房に呼ぶ','Invite to Workshop'),'toggleLabPin',p.uid,labStatus?.isPinned?'brass-btn':'plain'):'')+
      button(L('名前をつける','Rename'),'rename',p.uid,'plain')+
      button(L('思い出アルバム','Memory Album'),'openPetAlbum',p.uid,'plain')+
      button(svgIcon('rest','ico')+'<span>'+L('一緒に休む','Rest Together')+'</span>','restLab','','plain')+
      (canEvo?button(svgIcon('evolve','ico')+'<span>'+L('進化を確認','Check Evolution')+'</span>','nav','evolve','primary'):'')+
     '</div>'+
    '</div>'+
   '</div>'+
   '<div class="divider"></div>'+
   '<div class="salon-care-block">'+
    '<div class="salon-care-head"><h4>'+L('ふれあい・育成','Care & Bonding')+'</h4><small>'+L('素材を1つ選んで一緒に過ごします','Choose a material to spend quality time together')+'</small></div>'+
    '<div class="care-actions-grid">'+
     Object.entries(game.training).map(([k,t])=>'<button type="button" class="care-tile" data-act="trainAsk" data-arg="'+k+'" title="'+escape(en()?'Raises '+locStat(stats[t.stat]):stats[t.stat]+' が伸びます')+'">'+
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
     :'<small class="muted">'+L('研究所で一緒に過ごすと仲間との関係が育まれます。','Bonds with other companions blossom as they spend time together in the workshop.')+'</small>';
    const imp=life.importantMemories.length?life.importantMemories.map(m=>'<li>'+escape(m)+'</li>').join(''):'<li class="muted">'+L('これから大切な思い出が増えていきます。','Cherished memories will gather here over time.')+'</li>';
    const rec=life.recentMemories.length?life.recentMemories.map(m=>'<li>'+escape(m)+'</li>').join(''):'<li class="muted">'+L('まだ最近の出来事はありません。','No recent moments recorded yet.')+'</li>';
    return '<div class="divider"></div>'+
     '<div class="salon-life-block">'+
      '<div class="salon-life-head"><h4>'+L('個性と日々の記録','Personality & Daily Notes')+'</h4><div class="sim-trait-row">'+tags+'</div></div>'+
      '<p class="salon-life-blurb">'+escape(life.summary.blurb)+'</p>'+
      '<div class="salon-life-meta"><span>'+L('好きな行動：','Favorite Pastime: ')+'<b>'+escape(life.favorites.favoriteActionName)+'</b></span><span>'+L('お気に入り：','Favorite Spot: ')+'<b>'+escape(life.favorites.favoriteSpotName)+'</b></span></div>'+
      '<div class="salon-life-rels"><small>'+L('仲間のきずな','Companion Bonds')+'</small><div class="sim-rel-row">'+rels+'</div></div>'+
      '<details class="salon-memory-box"><summary>'+L('思い出ノート（大切 '+life.counts.important+' ／ 最近 '+life.counts.recent+'）','Memory Notebook (Cherished '+life.counts.important+' · Recent '+life.counts.recent+')')+'</summary>'+
       '<div class="salon-memory-cols"><div><b>'+L('大切な思い出','Cherished Memories')+'</b><ul>'+imp+'</ul></div><div><b>'+L('最近の出来事','Recent Moments')+'</b><ul>'+rec+'</ul></div></div>'+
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
 return heading(L('素材加工 — 調合棚','Material Crafting — Alchemical Shelf'),L('集めた素材を組み合わせて、覚醒や探索に役立つ特別な触媒を作ります。','Combine gathered materials into special catalysts for Awakening and exploration.'))+
 '<div class="craft-shelf">'+craft.map(c=>{
  const out=locMaterial(c.out), owned=game.owns(g,c.out);
  return '<article class="craft-pedestal ornate-panel">'+filigreeCorners()+
   '<div class="craft-gem-stage'+(isFinal('scene-workbench')?' has-scene-workbench':'')+'">'+
    '<span class="craft-halo" aria-hidden="true"></span>'+
    art('material-'+c.out,'sprite craft-mat-sprite',false,{decorative:true})+
    '<span class="craft-owned-badge">'+L('所持 ×','Held ×')+owned+'</span>'+
   '</div>'+
   '<div class="craft-info">'+
    '<small>'+out.type+' · '+star(out.rarity)+'</small>'+
    '<h3>'+out.name+'</h3>'+
    '<p class="muted">'+out.desc+'</p>'+
    '<div class="craft-formula-label">'+L('必要な素材','Required Materials')+'</div>'+
    cost(c.cost)+
    button(svgIcon('craft','ico')+'<span>'+L('1個を加工する','Craft 1')+'</span>','craft',c.out,'primary craft-btn',!game.has(g,c.cost))+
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
 return heading(L('進化 — 星屑の成長舞台','Evolution — Starlight Growth Stage'),L('名前と育成の記録を引き継いで、新しい姿へ成長します。','Grow into a new form while keeping their name, memories, and training.'),
  '<div class="evo-selector">'+assetIcon(before.assetId)+select('evolve-pet',g.pets.map(x=>[x.uid,petName(x)+(en()?' (Lv.'+game.level(x)+')':'（Lv.'+game.level(x)+'）')]),p.uid,L('進化させる個体','Companion to Evolve'))+'</div>')+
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
   '<p class="muted evo-shift">'+locAttr(before.attr)+' · '+locSkill(before.skill)+' → <b class="gold">'+locAttr(s.attr)+' · '+locSkill(s.skill)+'</b>'+(en()?' · ':' ／ ')+locGrowthType(s.growthType)+'</p>'+
   '<div class="statline evo-statline">'+stats.map((name,i)=>'<span>'+locStat(name)+'<b>'+nextVals[i]+'</b>'+(nextVals[i]>curVals[i]?'<em class="mint">+'+(nextVals[i]-curVals[i])+'</em>':'')+'</span>').join('')+'</div>'+
   '<div class="evo-cond-box"><small>'+L('条件：','Requirements: ')+msg(game.evolutionConditions(e))+'</small>'+cost(e.cost)+'</div>'+
   (reason?'<p class="pink evo-reason">'+escape(reason)+'</p>':'<p class="mint evo-reason">'+L('進化の準備が整っています','Ready to Evolve')+'</p>')+
   button(svgIcon('evolve','ico')+'<span>'+L('この姿に進化させる','Evolve into This Form')+'</span>','evolveAsk',s.id,'jewel-cta jewel-gold evo-cta',!!reasonRaw)+
  '</article>';
 }).join('')+'</div>':none(L('この個体には進化先がありません。別のトイメルを選んで確認してください。','This companion has no further evolutions. Select another Toymel to inspect.')));
}

/* ==========================================================================
   11. TWIN-DREAM FUSION ALTAR (fusionScreen)
   ========================================================================== */
function fusionScreen(){
 const f=fusion.find(x=>x.id===fusionId)??fusion[0], s=species[f.id];
 const a=g.pets.find(p=>String(p.uid)===donors[0]), b=g.pets.find(p=>String(p.uid)===donors[1]), item=g.toys.find(t=>String(t.uid)===fusionToy);
 const opts=[['',L('選択してください','Select a companion')],...g.pets.map(p=>[p.uid,petName(p)+(en()?' · ':' ／ ')+locAttr(species[p.id].attr)+' · Lv.'+game.level(p)+(en()?' · Bond ':'・親密度')+p.bond])];
 const reasonRaw=game.fusionReason(g,f,a,b,item), reason=reasonRaw?msg(reasonRaw):'';
 const known=g.catalog.fusion.includes(f.id)||g.catalog.species.includes(f.id);
 const donorsDisp=f.donors.map(d=>locAttr(d)).join(' × ');
 return heading(L('夢融合 — 双星の儀式台','Dream Fusion — Twin-Star Altar'),L('2体の夢のエネルギーと原型玩具から新たな夢の核を生み出します。','Resonate the dreamlight of two companions with a prototype toy to awaken a new Dream Core.'),
  '<span class="hud-chip">'+svgIcon('heart','ico')+L('融合元は消滅せず研究所に残ります','Partner Toymel stay safely in your workshop')+'</span>')+
 '<div class="fusion-layout">'+
  '<section class="fusion-controls ornate-panel">'+filigreeCorners()+
   '<label class="ritual-select-label"><span>'+L('融合レシピ','Fusion Recipe')+'</span>'+select('fusion-recipe',fusion.map(x=>[x.id,spName(x.id)+(en()?' ('+x.donors.map(d=>locAttr(d)).join(' × ')+')':'（'+x.donors.join('×')+'）')]),f.id,L('融合レシピ','Fusion Recipe'))+'</label>'+
   '<div class="fusion-triad">'+
    '<div class="fusion-node">'+(a?art(species[a.id].assetId,'sprite fusion-mini-sprite',false,{decorative:true}):'<span class="fusion-empty-disc">'+locAttr(f.donors[0])+'</span>')+'<small>'+(a?escape(petName(a)):attrLabel(f.donors[0]))+'</small></div>'+
    '<span class="fusion-op" aria-hidden="true">×</span>'+
    '<div class="fusion-node">'+(b?art(species[b.id].assetId,'sprite fusion-mini-sprite',false,{decorative:true}):'<span class="fusion-empty-disc">'+locAttr(f.donors[1])+'</span>')+'<small>'+(b?escape(petName(b)):attrLabel(f.donors[1]))+'</small></div>'+
    '<span class="fusion-op" aria-hidden="true">＋</span>'+
    '<div class="fusion-node">'+(item?art(toys[item.id].assetId,'sprite fusion-mini-sprite',false,{decorative:true}):'<span class="fusion-empty-disc">'+L('玩具','Toy')+'</span>')+'<small>'+(item?toyName(item.id):toyName(f.toy))+'</small></div>'+
   '</div>'+
   '<label class="ritual-select-label"><span>'+L('1体目（'+f.donors[0]+' / '+f.donors[1]+'）','Partner 1 ('+locAttr(f.donors[0])+' / '+locAttr(f.donors[1])+')')+'</span>'+select('donor-a',opts,donors[0],L('１体目','Partner 1'))+'</label>'+
   '<label class="ritual-select-label"><span>'+L('2体目','Partner 2')+'</span>'+select('donor-b',opts,donors[1],L('２体目','Partner 2'))+'</label>'+
   '<label class="ritual-select-label"><span>'+L('触媒となる修復済み原型玩具（'+toys[f.toy].name+'）','Restored Prototype Toy ('+toyName(f.toy)+')')+'</span>'+select('fusion-toy',[['',L('修復済みの玩具を選ぶ','Choose a restored toy')],...g.toys.filter(t=>t.fixed).map(t=>[t.uid,toyName(t.id)])],fusionToy,L('融合原型玩具','Fusion Toy'))+'</label>'+
  '</section>'+
  '<section class="fusion-result ornate-panel">'+filigreeCorners()+
   '<div class="fusion-result-stage">'+
    '<div class="fusion-circle">'+(isFinal('ui-magic-circle')?optionalArt('ui-magic-circle','magic-circle-img'+(!reasonRaw?' is-ready':'')):magicCircleSvg(!reasonRaw))+'</div>'+
    art('species-'+s.id,'sprite fusion-result-sprite',false,{hidden:!known,decorative:false})+
   '</div>'+
   '<div class="fusion-result-info">'+
    '<h3>'+spName(s.id)+'</h3>'+speciesMeta(s)+
    '<small>'+L('必要条件：研究ランク '+f.rank+' ／ '+f.donors.join('×')+' ／ 両個体 Lv.'+f.level+'・親密度'+f.bond+(f.phase===2?' ／ 夜':''),'Requires: Rank '+f.rank+' · '+donorsDisp+' · Both Lv. '+f.level+' & Bond '+f.bond+(f.phase===2?' · Night':''))+'</small>'+
    cost(f.cost)+
    (reason?'<p class="pink">'+escape(reason)+'</p>':'<p class="mint">'+L('双星の共鳴が整いました','Twin-star resonance is ready!')+'</p>')+
    button(svgIcon('fusion','ico')+'<span>'+L('夢の核を作って覚醒','Begin Dream Fusion')+'</span>','fuse',f.id,'jewel-cta jewel-gold fusion-cta',!!reasonRaw)+
   '</div>'+
  '</section>'+
 '</div>';
}

/* ==========================================================================
   12. OPEN ANTIQUE MAGIC GRIMOIRE ENCYCLOPEDIA (book — Ref Image 4)
   ========================================================================== */
const bookKinds=[
 ['species','トイメル','pets','Toymel'],
 ['toys','原型玩具','repair','Toys'],
 ['materials','素材','gem','Materials'],
 ['recipes','覚醒レシピ','awaken','Recipes'],
 ['evolution','進化','evolve','Evolution'],
 ['fusion','夢融合','fusion','Fusion'],
 ['areas','探索エリア','map','Regions'],
 ['wild','野生観察','eye','Wildlife']
];
const origin=id=>locMaterialSources(id).join(sep());
const toyOrigin=id=>locToySources(id).join(sep());
function profileState(s){
 if(g.catalog.species.includes(s.id))return '所有履歴あり';
 if(g.catalog.wild.includes(s.id))return '野生観察済み';
 return ['候補判明','条件判明'].includes(game.recipeState(g,s))?'候補判明':'未発見';
}
const locProfileState=st=>en()?({'所有履歴あり':'Befriended','野生観察済み':'Observed in Wild','候補判明':'Candidate Noted','未発見':'Undiscovered'}[st]||st):st;
function profileDetails(s){
 const state=profileState(s),owned=state==='所有履歴あり';
 if(state==='未発見')return;
 const sLoc=locSpecies(s.id);
 const from=evolution.find(e=>e.to===s.id),paths=evolution.filter(e=>e.from===s.id),mix=fusion.find(f=>f.id===s.id);
 const details=owned||state==='野生観察済み';
 const recipeState=game.recipeState(g,s);
 const originToy=s.toy??mix?.toy??species[from?.from]?.toy;
 const fuseUse=fusion.filter(f=>f.donors.includes(s.attr)).map(f=>spName(f.id));
 popup(en()?sLoc.name:s.name+' ／ '+s.englishName,
  (details?art(s.assetId,'portrait sprite-stage',false):'')+speciesMeta(s)+
  (details?'<h3>'+L('外見','Appearance')+'</h3><p>'+sLoc.appearance+'</p><h3>'+L('生態','Ecology')+'</h3><p>'+sLoc.ecology+'</p>':'')+
  (owned?'<p>'+L('性格 ','Personality: ')+sLoc.personality+(en()?' · ':' ／ ')+locGrowthType(s.growthType)+'</p><p>'+L('好物 ','Favorite: ')+matName(s.favorite)+'</p><p>'+L('行動傾向 ','Habits: ')+sLoc.behaviorTendencies.join(sep())+'</p>':'')+
  (originToy?'<p>'+L('原型玩具 ','Prototype Toy: ')+toyName(originToy)+'</p>':'')+
  (s.cost?recipeDetails(s,['条件判明','覚醒済み'].includes(recipeState)):'')+
  (owned&&from?'<p>'+L('進化元 ','Evolves From: ')+spName(from.from)+'</p>':'')+
  (owned&&paths.length?paths.map(e=>'<p>'+L('進化先 ','Evolves Into: ')+spName(e.to)+(en()?' · ':' ／ ')+msg(game.evolutionConditions(e))+'</p>').join(''):'')+
  (owned&&mix?'<p>'+L('夢融合 ','Dream Fusion: ')+mix.donors.map(d=>locAttr(d)).join(' × ')+' · R'+mix.rank+'</p>'+cost(mix.cost,false):'')+
  (owned&&fuseUse.length?'<p>'+L('融合に使える属性のレシピ ','Matching Fusion Recipes: ')+fuseUse.join(sep())+'</p>':''));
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
   return '<button type="button" class="grimoire-sticker'+(s.id===bookSelected?' is-selected':'')+(shown?'':' is-unknown')+'" data-act="bookPick" data-arg="'+s.id+'" title="'+escape(shown?name:L('未発見のトイメル','Undiscovered Toymel'))+'">'+
    art(s.assetId,'sprite sticker-art',false,{lazy:true,hidden:!shown,decorative:true})+
    '<span>'+(shown?name:L('？？？','???'))+'</span>'+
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
   '<div class="grimoire-detail-head"><div><small>'+(shown?(en()?cur.name:cur.englishName):'Undiscovered')+'</small><h3>'+(shown?curLoc.name:L('未発見のトイメル','Undiscovered Toymel'))+'</h3></div><span class="grimoire-state-stamp">'+(shown?(bookTab==='wild'?locProfileState('野生観察済み'):locProfileState(state)):locProfileState('未発見'))+'</span></div>'+
   (shown?speciesMeta(cur):'<p class="grimoire-muted">'+L('探索や覚醒、進化を通じて出会いましょう。','Meet this Toymel through exploration, Awakening, or Evolution.')+'</p>')+
   '<div class="grimoire-detail-body">'+
    (details?'<p><b>'+L('外見：','Appearance: ')+'</b>'+curLoc.appearance+'</p><p><b>'+L('生態：','Ecology: ')+'</b>'+curLoc.ecology+'</p>':'')+
    (owned?'<p><b>'+L('性格：','Personality: ')+'</b>'+curLoc.personality+(en()?' · ':' ／ ')+locGrowthType(cur.growthType)+(en()?' · Favorite: ':' ／ 好物：')+matName(cur.favorite)+'</p><p><b>'+L('行動傾向：','Habits: ')+'</b>'+curLoc.behaviorTendencies.join(sep())+'</p>':'')+
    (shown&&originToy?'<p><b>'+L('原型玩具：','Prototype Toy: ')+'</b>'+toyName(originToy)+'</p>':'')+
    (shown&&cur.cost?recipeDetails(cur,['条件判明','覚醒済み'].includes(recipeState)):'')+
    (owned&&from?'<p><b>'+L('進化元：','Evolves From: ')+'</b>'+spName(from.from)+'</p>':'')+
    (owned&&paths.length?paths.map(e=>'<p><b>'+L('進化先：','Evolves Into: ')+'</b>'+spName(e.to)+(en()?' ('+msg(game.evolutionConditions(e))+')':'（'+game.evolutionConditions(e)+'）')+'</p>').join(''):'')+
    (owned&&mix?'<p><b>'+L('夢融合：','Dream Fusion: ')+'</b>'+mix.donors.map(d=>locAttr(d)).join(' × ')+' · R'+mix.rank+'</p>'+cost(mix.cost,false):'')+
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
    '<span>'+(known?toyName(t.id):L('未発見','Unknown'))+'</span>'+
   '</button>';
  });
  const curLoc=locToy(cur.id);
  const known=g.catalog.toys.includes(cur.id);
  const candidates=Object.values(species).filter(s=>s.toy===cur.id).map(s=>spName(s.id));
  const mixes=fusion.filter(f=>f.toy===cur.id).map(f=>spName(f.id));
  const diffLabel=en()?({'低':'Common','中':'Uncommon','高':'Rare'}[cur.acquisitionDifficulty]||cur.acquisitionDifficulty):cur.acquisitionDifficulty;
  leftPage='<div class="grimoire-portrait-frame">'+filigreeCorners()+art(cur.assetId,'sprite grimoire-hero-sprite',false,{hidden:!known,decorative:false})+'</div>'+
   '<div class="grimoire-detail-head"><div><small>'+curLoc.family+' · '+L('適性 ','Affinity: ')+curLoc.tendency+'</small><h3>'+(known?curLoc.name:L('未発見の玩具','Undiscovered Toy'))+'</h3></div><span class="grimoire-state-stamp">'+(known?L('発見済み','Discovered'):L('未発見','Undiscovered'))+'</span></div>'+
   '<div class="grimoire-detail-body"><p><b>'+L('入手先：','Found At: ')+'</b>'+toyOrigin(cur.id)+'</p>'+
   (known?'<p><b>'+L('外見：','Appearance: ')+'</b>'+curLoc.appearance+'</p><p><b>'+L('入手難易度：','Rarity: ')+'</b>'+diffLabel+'</p><p><b>'+L('通常覚醒：','Awakening: ')+'</b>'+candidates.join(sep())+'</p>'+(mixes.length?'<p><b>'+L('夢融合：','Dream Fusion: ')+'</b>'+mixes.join(sep())+'</p>':''):'<p class="grimoire-muted">'+L('探索で宝箱や玩具地点を調べて見つけましょう。','Search chests and toy discovery sites during expeditions.')+'</p>')+'</div>';
 } else if(bookTab==='materials'){
  const list=Object.values(materials);
  const cur=list.find(m=>m.id===bookSelected)??list[0];
  bookSelected=cur.id;
  items=list.map(m=>{
   const known=g.catalog.materials.includes(m.id);
   return '<button type="button" class="grimoire-sticker is-mat'+(m.id===bookSelected?' is-selected':'')+(known?'':' is-unknown')+'" data-act="bookPick" data-arg="'+m.id+'">'+
    art(m.assetId,'sprite sticker-art',false,{lazy:true,hidden:!known,decorative:true})+
    '<span>'+(known?matName(m.id):L('未登録','Unknown'))+'</span>'+
   '</button>';
  });
  const curLoc=locMaterial(cur.id);
  const known=g.catalog.materials.includes(cur.id);
  leftPage='<div class="grimoire-portrait-frame is-compact">'+filigreeCorners()+art(cur.assetId,'sprite grimoire-hero-sprite',false,{hidden:!known,decorative:false})+'</div>'+
   '<div class="grimoire-detail-head"><div><small>'+curLoc.type+' · '+star(cur.rarity)+'</small><h3>'+(known?curLoc.name:L('未登録の素材','Unrecorded Material'))+'</h3></div><span class="grimoire-state-stamp">'+L('所持 ×','Held ×')+game.owns(g,cur.id)+'</span></div>'+
   '<div class="grimoire-detail-body"><p><b>'+L('入手先：','Sources: ')+'</b>'+origin(cur.id)+'</p>'+
   (known?'<p><b>'+L('特徴：','Notes: ')+'</b>'+curLoc.appearance+'</p><p><b>'+L('説明：','Description: ')+'</b>'+curLoc.desc+'</p><p><b>'+L('用途：','Uses: ')+'</b>'+locMaterialUses(cur.id).join(sep())+'</p>':'<p class="grimoire-muted">'+L('探索や報酬で入手すると詳細が記されます。','Details appear once gathered from expeditions or rewards.')+'</p>')+'</div>';
 } else if(bookTab==='recipes'){
  const list=Object.values(species).filter(s=>s.cost);
  const cur=list.find(s=>s.id===bookSelected)??list[0];
  bookSelected=cur.id;
  items=list.map(s=>{
   const st=game.recipeState(g,s);
   return '<button type="button" class="grimoire-row-card'+(s.id===bookSelected?' is-selected':'')+'" data-act="bookPick" data-arg="'+s.id+'">'+
    '<b>'+(st==='未発見'?L('未発見のレシピ','Undiscovered Recipe'):spName(s.id))+'</b><small>'+toyName(s.toy)+' · '+msg(st)+'</small>'+
   '</button>';
  });
  const st=game.recipeState(g,cur);
  leftPage='<div class="grimoire-portrait-frame is-compact">'+filigreeCorners()+art(cur.assetId,'sprite grimoire-hero-sprite',false,{hidden:st==='未発見'||!g.catalog.species.includes(cur.id),decorative:true})+'</div>'+
   '<div class="grimoire-detail-head"><div><small>'+toyName(cur.toy)+'</small><h3>'+(st==='未発見'?L('未発見のレシピ','Undiscovered Recipe'):spName(cur.id))+'</h3></div><span class="grimoire-state-stamp">'+msg(st)+'</span></div>'+
   '<div class="grimoire-detail-body">'+(st==='未発見'?'<p class="grimoire-muted">'+L('対応する原型玩具を見つけると候補が記されます。','Find the matching prototype toy to reveal candidate recipes.')+'</p>':recipeDetails(cur,st!=='候補判明'))+'</div>';
 } else if(bookTab==='evolution'){
  const cur=evolution.find(e=>e.to===bookSelected)??evolution[0];
  bookSelected=cur.to;
  items=evolution.map(e=>'<button type="button" class="grimoire-row-card'+(e.to===bookSelected?' is-selected':'')+'" data-act="bookPick" data-arg="'+e.to+'"><b>'+spName(e.from)+' → '+spName(e.to)+'</b><small>'+(g.catalog.evolution.includes(e.to)?L('進化記録あり','Recorded'):L('未達成','Unrecorded'))+'</small></button>');
  leftPage='<div class="grimoire-evo-pair">'+art(species[cur.from].assetId,'sprite',false,{decorative:true})+'<span>→</span>'+art(species[cur.to].assetId,'sprite',false,{hidden:!g.catalog.evolution.includes(cur.to),decorative:true})+'</div>'+
   '<div class="grimoire-detail-head"><div><small>'+L('進化の記録','Evolution Record')+'</small><h3>'+spName(cur.from)+' → '+spName(cur.to)+'</h3></div><span class="grimoire-state-stamp">'+(g.catalog.evolution.includes(cur.to)?L('記録済み','Recorded'):L('未達成','Unrecorded'))+'</span></div>'+
   '<div class="grimoire-detail-body"><p><b>'+L('条件：','Requirements: ')+'</b>'+msg(game.evolutionConditions(cur))+'</p>'+cost(cur.cost,false)+'</div>';
 } else if(bookTab==='fusion'){
  const cur=fusion.find(f=>f.id===bookSelected)??fusion[0];
  bookSelected=cur.id;
  items=fusion.map(f=>'<button type="button" class="grimoire-row-card'+(f.id===bookSelected?' is-selected':'')+'" data-act="bookPick" data-arg="'+f.id+'"><b>'+(g.catalog.fusion.includes(f.id)?spName(f.id):L('未検証の夢融合','Unverified Fusion'))+'</b><small>'+f.donors.map(d=>locAttr(d)).join(' × ')+' · R'+f.rank+'</small></button>');
  const known=g.catalog.fusion.includes(cur.id);
  leftPage='<div class="grimoire-portrait-frame is-compact">'+filigreeCorners()+art(species[cur.id].assetId,'sprite grimoire-hero-sprite',false,{hidden:!known,decorative:true})+'</div>'+
   '<div class="grimoire-detail-head"><div><small>'+cur.donors.map(d=>locAttr(d)).join(' × ')+' · '+L('研究ランク ','Rank ')+cur.rank+'</small><h3>'+(known?spName(cur.id):L('未検証の夢融合','Unverified Fusion'))+'</h3></div><span class="grimoire-state-stamp">'+(known?L('検証済み','Verified'):L('未検証','Unverified'))+'</span></div>'+
   '<div class="grimoire-detail-body"><p>'+L('融合元の個体は消滅せず研究所に残ります。','Partner Toymel stay safely in your workshop.')+'</p>'+(known?cost(cur.cost,false):'<p class="grimoire-muted">'+L('夢融合を行うと記録が開示されます。','Perform Dream Fusion to reveal the full record.')+'</p>')+'</div>';
 } else if(bookTab==='areas'){
  const cur=areas.find(a=>String(a.id)===String(bookSelected))??areas[0];
  bookSelected=String(cur.id);
  items=areas.map(a=>'<button type="button" class="grimoire-row-card'+(String(a.id)===String(bookSelected)?' is-selected':'')+'" data-act="bookPick" data-arg="'+a.id+'"><b>'+areaName(a.id)+'</b><small>'+msg(game.regionStatus(g,a.id))+'</small></button>');
  leftPage='<div class="grimoire-area-thumb">'+art('area-'+cur.id,'',false,{decorative:true,fallbackHtml:areaBackdropSvg(cur.id)})+'</div>'+
   '<div class="grimoire-detail-head"><div><small>'+(en()?locAttr(cur.aff)+' Memory':cur.aff+'の記憶')+'</small><h3>'+areaName(cur.id)+'</h3></div><span class="grimoire-state-stamp">'+msg(game.regionStatus(g,cur.id))+'</span></div>'+
   '<div class="grimoire-detail-body">'+researchChecklist(cur.id)+(g.done.includes(cur.id)?'<p>'+locMaintenance(cur.id,regionalResearch[cur.id].maintenance)+'</p>':'')+button(L('地域の詳細を見る','Region Details'),'region',cur.id,'brass-btn')+'</div>';
 }

 const isListGrid=['recipes','evolution','fusion','areas'].includes(bookTab);
 const activeBookLabel=en()?bookKinds[tabIndex][3]:bookKinds[tabIndex][1];
 return '<main class="grimoire-stage stage-root'+(isFinal('fg-book-props')?' has-fg-book-props':'')+'">'+
  '<div class="stage-layer layer-bg">'+art('scene-book','grimoire-bg-art',false,{decorative:true,fallbackHtml:bookBackdropSvg()})+'</div>'+
  '<div class="stage-layer layer-fg grimoire-props-fg" aria-hidden="true">'+optionalArt('fg-book-props','fg-book-props-layer')+'</div>'+
  '<div class="stage-layer layer-hud grimoire-hud">'+
   '<header class="grimoire-topbar">'+
    '<div class="ritual-title-cluster">'+
     '<button type="button" class="icon-circle-btn ritual-back-btn" data-act="nav" data-arg="lab" title="'+L('研究所へ戻る','Back to Workshop')+'" aria-label="'+L('研究所へ戻る','Back to Workshop')+'">'+svgIcon('back','ico')+'</button>'+
     '<div class="ritual-title-banner"><span class="ritual-kicker">Research Grimoire</span><h2>'+L('トイメルの研究図鑑','Toymel Research Grimoire')+'</h2></div>'+
    '</div>'+
    '<div class="grimoire-top-tools">'+
     '<span class="hud-chip">'+svgIcon('book','ico')+L('総達成率 ','Completion ')+'<b>'+totalPct+'%</b></span>'+
     '<span class="hud-chip">'+activeBookLabel+' <b>'+g.catalog[bookTab].length+'</b> / '+counts[tabIndex]+'</span>'+
     '<div class="grimoire-goal-select">'+select('target-species',[['',L('収集目標：なし','Goal: None')],...Object.values(species).map(s=>[s.id,L('目標：','Goal: ')+spName(s.id)])],g.target??'',L('収集目標','Collection Goal'))+'</div>'+
     getFullscreenButtonMarkup('bar')+
    '</div>'+
   '</header>'+
   '<div class="grimoire-desk">'+
    '<nav class="grimoire-bookmarks" aria-label="'+L('図鑑カテゴリ','Grimoire Categories')+'">'+
     bookKinds.map(([id,label,ico,enLabel])=>'<button type="button" class="bookmark-tab'+(id===bookTab?' is-active':'')+'" data-act="bookTab" data-arg="'+id+'">'+svgIcon(ico,'ico')+'<span>'+(en()?enLabel:label)+'</span></button>').join('')+
    '</nav>'+
    '<div class="grimoire-spread">'+
     '<section class="grimoire-page grimoire-left" aria-label="'+L('詳細ページ','Details Page')+'">'+leftPage+collectionGoalDetails()+'</section>'+
     '<div class="grimoire-spine" aria-hidden="true"></div>'+
     '<section class="grimoire-page grimoire-right book-scroll" aria-label="'+L('一覧ページ','Index Page')+'">'+
      (bookTab==='wild'&&g.legacyWildAreas.length?'<div class="grimoire-legacy-note">'+L('旧版の地域観察記録：','Legacy Regional Wildlife Records: ')+g.legacyWildAreas.map(i=>areaName(i)).join(sep())+'</div>':'')+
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
 return heading(L('研究課題 — ティティの研究ノート','Research Requests — Titi’s Notebook'),L('課題を達成して報酬を受け取ると研究ポイントが加算されます。','Complete requests and claim rewards to earn Research Points.'),
  '<span class="hud-chip">'+svgIcon('quest','ico')+L('達成 ','Completed ')+'<b>'+doneCount+'</b> / '+missions.length+'</span>')+
 '<div class="ledger-grid">'+missions.map(m=>{
  const mLoc=locMission(m);
  const done=g.claimed.includes(m.id), progress=Math.min(m.n,game.missionProgress(g,m)), ready=!done&&progress>=m.n;
  return '<article class="ledger-card paper'+(done?' is-done':ready?' is-ready':'')+'"'+(done?' aria-label="'+escape(mLoc.title)+L('（達成済み）',' (Completed)')+'"':'')+'>'+
   '<div class="ledger-main">'+
    '<div class="ledger-head"><h3>'+mLoc.title+(done?'<span class="sr-only">'+L('（達成済み）',' (Completed)')+'</span>':'')+'</h3><span class="ledger-stamp '+(done?'is-done':ready?'is-ready':'')+'">'+(done?L('達成済み','Completed'):ready?L('達成・受取可','Ready to Claim'):progress+' / '+m.n)+'</span></div>'+
    '<p class="ledger-desc">'+mLoc.desc+'</p>'+
    meter(progress,m.n)+
    '<div class="ledger-reward">'+gift(m.reward)+' <span class="ledger-rp">'+L('研究 +','RP +')+m.rp+' pt</span></div>'+
   '</div>'+
   '<div class="ledger-action">'+
    (done?'<span class="wax-seal" aria-hidden="true">'+(isFinal('ui-wax-seal')?art('ui-wax-seal','sprite wax-seal-art',false,{decorative:true}):svgIcon('seal','ico'))+'</span>':button(L('報酬を受取','Claim'),'claim',m.id,'primary',!ready))+
   '</div>'+
  '</article>';
 }).join('')+'</div>';
}

/* ==========================================================================
   14. VELVET TREASURE BOX & MATERIAL CABINET (bag)
   ========================================================================== */
function bag(){
 const known=Object.values(materials).filter(m=>g.catalog.materials.includes(m.id));
 const records='<details class="cabinet-drawer"><summary>'+svgIcon('quest','ico')+'<span>'+L('重要な研究記録（'+g.important.length+'件）','Important Research Notes ('+g.important.length+')')+'</span></summary>'+
  (g.important.length?'<div class="row cabinet-pills">'+g.important.map(s=>pill(escape(msg(s)))).join('')+'</div>':'<p class="muted">'+L('まだ記録がありません。','No notes recorded yet.')+'</p>')+'</details>';
 const toyBox='<details class="cabinet-drawer"><summary>'+svgIcon('repair','ico')+'<span>'+L('保管中の原型玩具（'+g.toys.length+'個）','Stored Prototype Toys ('+g.toys.length+')')+'</span></summary>'+
  (g.toys.length?'<div class="row cabinet-pills">'+g.toys.map(t=>pill(subject(toys[t.id].assetId,toyName(t.id))+(t.fixed?L(' · 修復済',' · Restored'):''))).join('')+'</div>':'<p class="muted">'+L('保管中の原型玩具はありません。','No prototype toys in storage.')+'</p>')+'</details>';
 return heading(L('持ち物 — 宝石箱と素材棚','Satchel — Treasure Box & Material Cabinet'),L('集めた素材・原型玩具・重要な研究記録を一覧できます。','Browse your gathered materials, stored prototype toys, and key research notes.'),
  '<span class="hud-chip">'+svgIcon('bag','ico')+L('発見素材 ','Materials Found ')+'<b>'+known.length+'</b> / '+Object.keys(materials).length+'</span>')+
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
   '<details class="cabinet-detail"><summary>'+L('説明・入手先','Description & Sources')+'</summary><p>'+mLoc.desc+'</p><small>'+origin(m.id)+'</small></details>'+
  '</article>';
 }).join('')+'</div>';
}

/* ==========================================================================
   15. GRAND FAIRY-TALE RECITAL HALL (contest)
   ========================================================================== */
function contest(){
 const p=g.pets.find(x=>String(x.uid)===contestPet)??g.pets[0], s=species[p.id];
 const themes=['rose','crystal','moon'];
 return heading(L('コンテスト — 夢色の発表会','Contests — Dreamlight Showcase'),L('部門ごとのテーマに合うトイメルを舞台へ送り出しましょう。','Present a Toymel suited to each division’s theme on the grand stage.'))+
 '<section class="contest-banner ornate-panel">'+filigreeCorners()+
  '<div class="contest-pet-preview">'+art(s.assetId,'sprite contest-pet-sprite',false,{decorative:true})+'</div>'+
  '<div class="contest-pet-select">'+
   '<label class="ritual-select-label"><span>'+L('参加するトイメル','Participating Toymel')+'</span>'+select('contest-pet',g.pets.map(x=>[x.uid,petName(x)+(en()?' ('+locAttr(species[x.id].attr)+' · Lv.'+game.level(x)+' · Bond '+x.bond+')':'（'+species[x.id].attr+' · Lv.'+game.level(x)+' · 親密度'+x.bond+'）')]),p.uid,L('参加するトイメル','Participating Toymel'))+'</label>'+
   statline(game.values(p))+
  '</div>'+
 '</section>'+
 '<div class="contest-stages">'+game.contests.map((c,i)=>{
  const cLoc=locContest(c,i);
  return '<article class="contest-card ornate-panel is-'+themes[i]+'">'+filigreeCorners()+
   '<div class="contest-card-head"><div><small>'+L('テーマ：','Theme: ')+attrLabel(c.attr)+'</small><h3>'+cLoc.name+'</h3></div><span class="contest-forecast">'+L('見込み ','Est. ')+'<b>'+game.contestScore(p,c)+'</b>'+L('点',' pts')+'</span></div>'+
   '<p class="muted contest-criteria">'+L('審査：','Judged On: ')+c.stats.map(k=>locStat(stats[k])).join(en()?' · ':'・')+(en()?' · Bond':'・親密度')+'</p>'+
   '<div class="contest-tiers">'+[false,true].map(advanced=>{
    const r=advanced?cLoc.advanced:cLoc, won=(advanced?g.advancedWins:g.wins).includes(i);
    const best=g.bestScores[i+':'+Number(advanced)];
    return '<div class="contest-tier'+(won?' is-won':'')+'">'+
     '<div class="contest-tier-head"><strong>'+(advanced?L('上級審査','Master Class'):L('通常審査','Standard Class'))+'</strong><span>'+L('合格 '+r.threshold+'点 ／ 最高 '+(best??'—'),'Pass '+r.threshold+' · Best '+(best??'—'))+'</span></div>'+
     (won?'<div class="contest-title-ribbon">'+svgIcon('contest','ico')+L('称号「'+r.title+'」','Title: “'+r.title+'”')+'</div>':'<small class="contest-prize">'+L('初回報酬：','First-Time Prize: ')+gift(r.reward)+(r.toy?sep()+subject(toys[r.toy].assetId,toyName(r.toy)):'')+'</small>')+
     button(advanced?L('上級審査に参加','Enter Master Class'):L('通常審査に参加','Enter Standard Class'),'contest',i+':'+Number(advanced),advanced?'violet':'primary',advanced&&!g.wins.includes(i))+
     (advanced&&!g.wins.includes(i)?'<small class="muted">'+L('通常審査に合格すると解放','Unlocks after passing Standard Class')+'</small>':'')+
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
  html=g.toys.some(t=>t.fixed)?awakenScreen(true):'<main class="tutorial stack"><div class="row spread"><span class="ritual-kicker">Tutorial</span><div class="row topbar-right-actions">'+getFullscreenButtonMarkup('bar')+button(L('タイトル','Title'),'title','','brass-btn')+'</div></div>'+repairScreen(true)+'</main>';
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
  html=shell(n?.[3]>game.rank(g)?heading(navLabel(n[0],n[2]),L('研究ランク '+n[3]+' で解放','Unlocks at Research Rank '+n[3]))+none(L('探索先の環境修復、新種の発見、研究課題の報酬で研究ポイントを集めます。','Earn Research Points by restoring expedition regions, discovering new species, and claiming research requests.')):sections[screen]?.()??lab(),shellScenes[screen]??'');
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
 setTxt('[data-simdbg="pause"]',L('一時停止/再開','Pause/Resume'));
 setTxt('[data-simdbg="step"]',L('+1秒','+1s'));
 setTxt('[data-simdbg="phenom"]',L('現象発生','Spawn Phenom'));
 setTxt('[data-simdbg="close"]',L('閉じる','Close'));
 el.hidden=false;
 sim.attachDebugPanel(el);
}

function settingsDialog(){
 const smartphonePwa=isSmartphonePwa();
 const fsHint=smartphonePwa
  ?L('ホーム画面のアプリモード（横画面・全画面）で起動中です。','Running in Home Screen app mode (landscape fullscreen).')
  :isStandaloneWebApp()
   ?L('ホーム画面のWebアプリ全画面モードで起動中です。','Running in Home Screen Web App fullscreen mode.')
   :(!isFullscreenSupported()&&isIosDevice()
    ?L('iPhoneではSafariの共有メニューから「ホーム画面に追加」すると全画面で遊べます。','On iPhone, use Safari’s Share menu → “Add to Home Screen” to play fullscreen.')
    :L('全画面表示と通常表示をいつでも切り替えられます。','Toggle between fullscreen and windowed display anytime.'));
 const fsBtnHtml=shouldShowFullscreenButton()?getFullscreenButtonMarkup('dialog'):'';
 const offlineSummary=!pwaState.online
  ?L('オフライン動作中','Running offline')
  :pwaState.artTotal>0
   ?(pwaState.offlineReady
    ?L('オフライン対応完了（公式画像 '+pwaState.artCached+' / '+pwaState.artTotal+'）','Ready for offline play ('+pwaState.artCached+' / '+pwaState.artTotal+' artwork cached)')
    :L('オフライン素材を準備中（'+pwaState.artCached+' / '+pwaState.artTotal+'）','Preparing offline assets ('+pwaState.artCached+' / '+pwaState.artTotal+')'))
   :L('オンライン接続中','Online');
 const pwaVersionText=pwaState.version?(en()?' (Ver.4.1 / '+escape(pwaState.version)+')':'（Ver.4.1 / '+escape(pwaState.version)+'）'):(en()?' (Ver.4.1)':'（Ver.4.1）');
 const pwaActions=[
  !(pwaState.installed||pwaState.installMode==='installed')
   ?'<button type="button" class="btn plain" data-pwa-act="install">'+L('アプリとしてインストール','Install as App')+'</button>'
   :'',
  pwaState.updateAvailable
   ?'<button type="button" class="btn primary" data-pwa-act="'+(screen==='title'?'applyUpdate':'titleAndUpdate')+'">'+(screen==='title'?L('今すぐ更新を反映','Apply Update Now'):L('タイトルへ戻って更新','Return to Title & Update'))+'</button>'
   :'',
  '<button type="button" class="btn plain" data-pwa-act="checkUpdate"'+(pwaState.checkingUpdate?' disabled':'')+'>'+(pwaState.checkingUpdate?L('確認中…','Checking…'):L('アップデート確認','Check for Updates'))+'</button>'
 ].filter(Boolean).join('');
 const langRow='<div class="lang-setting-row"><div><strong>言語 / Language</strong><small class="muted">'+L('表示言語をいつでも切り替えられます。','Switch display language anytime without resetting progress.')+'</small></div><div class="lang-switch-group" role="group" aria-label="Language"><button type="button" class="lang-btn'+(!en()?' is-active':'')+'" data-act="setLang" data-arg="ja" aria-pressed="'+(!en())+'">日本語</button><button type="button" class="lang-btn'+(en()?' is-active':'')+'" data-act="setLang" data-arg="en" aria-pressed="'+en()+'">English</button></div></div>';
 const body=langRow+
 '<div class="divider"></div>'+
 '<div class="fs-setting-row"><div><strong>'+L('画面表示','Display')+'</strong><small class="muted">'+fsHint+'</small></div>'+fsBtnHtml+'</div>'+
 '<div class="pwa-setting-box"><div class="pwa-setting-head"><strong>'+L('アプリ・アップデート','App & Updates')+'</strong><span class="pwa-version-chip">'+(pwaState.installed?L('PWAアプリ','PWA App'):L('ブラウザー版','Web Version'))+pwaVersionText+'</span></div><small class="muted">'+offlineSummary+'</small><div class="row pwa-setting-actions">'+pwaActions+'</div></div>'+
 '<div class="divider"></div>'+
 '<label>BGM <output>'+settings.music+'%</output><input type="range" id="music" min="0" max="100" value="'+settings.music+'"></label><label>'+L('環境音','Ambient')+' <output>'+settings.ambient+'%</output><input type="range" id="ambient" min="0" max="100" value="'+settings.ambient+'"></label><label>'+L('効果音','Sound FX')+' <output>'+settings.sfx+'%</output><input type="range" id="sfx" min="0" max="100" value="'+settings.sfx+'"></label>'+
 '<label class="row"><input type="checkbox" id="mute" '+(settings.mute?'checked':'')+'>'+L('音をミュートする','Mute all audio')+'</label><label class="row"><input type="checkbox" id="reduce" '+(settings.reduce?'checked':'')+'>'+L('演出を軽減する','Reduce motion')+'</label>'+
 '<div class="divider"></div>'+
 '<label class="row"><input type="checkbox" id="simEnabled" '+(settings.simEnabled?'checked':'')+'>'+L('トイメルの自律生活を有効にする','Enable autonomous Toymel life')+'</label>'+
 '<label class="row"><input type="checkbox" id="simAudio" '+(settings.simAudio?'checked':'')+'>'+L('自律行動の小さな効果音を鳴らす','Play subtle sounds for autonomous actions')+'</label>'+
 '<div class="row sim-setting-selects"><label>'+L('環境演出','Ambience FX')+select('envIntensity',[['low',L('ひかえめ','Low')],['normal',L('標準','Normal')],['high',L('華やか','Vivid')]],settings.envIntensity,L('環境演出の強度','Environment FX intensity'))+'</label><label>'+L('粒子量','Particles')+select('particleDensity',[['low',L('少なめ','Few')],['normal',L('標準','Normal')],['high',L('多め','Rich')]],settings.particleDensity,L('パーティクル量','Particle density'))+'</label></div>'+
 '<label class="row"><input type="checkbox" id="debugPanel" '+(settings.debugPanel?'checked':'')+'>'+L('開発用シミュレーション監視パネルを表示','Show developer simulation monitor')+'</label>'+
 '<div class="divider"></div><p class="muted">'+L('進行はこの端末に自動保存されます。ブラウザー版とアプリ版の間でセーブを移す際は書き出し・読み込みをご利用ください。','Progress is auto-saved to this device. Use Export and Import to transfer saves between the browser and installed app.')+'</p><div class="row">'+button(L('セーブを書き出す','Export Save'),'export','','plain',!g)+button(L('セーブを読み込む','Import Save'),'import','','plain')+(storageGet(game.LEGACY_BACKUP)?button(L('旧v1セーブを書き出す','Export Legacy v1 Save'),'exportLegacy',1):'')+(storageGet(game.VERSION2_BACKUP)?button(L('移行前のVer.2.0を書き出す','Export Pre-Migration v2.0 Save'),'exportLegacy',2):'')+'</div>'+
 '<div class="divider"></div><p class="settings-credit"><span>'+L('ゆめいろトイラボ Ver.4.1 ／ 制作：Tovrinea Studio','Yumeiro Toy Lab Ver.4.1 · Created by Tovrinea Studio')+'</span><span class="settings-credit-copy">© 2026 Tovrinea Studio</span></p>';
 popup(L('設定','Settings'),body);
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
 sound(s.rarity>=4||verb==='夢融合'||verb==='進化'||verb==='Dream Fusion'||verb==='Evolution'?'rare':'magic',settings);
 popup(verb+L('！ ','! ')+spName(p.id),art('species-'+p.id,'portrait sprite-stage flash',false)+speciesMeta(s)+statline(game.values(p)),button(L('つづける','Continue'),'close','','primary'));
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
   summary:en()
    ?'Returned from exploring '+aLoc.name+' and logged the restored region and our companions’ journey.'
    :result.a.name+'の探索から帰還し、再生後の地域の様子と仲間たちの歩みを記録した。'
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
   ?L('世界に夢の光が戻りました！ 持ち帰り素材と記録を研究所へ収めました。','Dreamlight has returned to the world! Materials and field notes have been stored in the workshop.')
   :(en()
    ?'Restoration of '+aLoc.name+' is complete!'+(records.length?' (New Records: '+records.join(', ')+')':'')
    :result.a.name+'の環境修復が確定しました！'+(records.length?'（新規研究：'+records.join('・')+'）':''));
  return;
 }
 const titleText=result.ending?L('エンディング　夢が帰る場所','Ending — Where Dreams Return'):result.newGoal?L('環境修復完了','Region Restored'):result.forced?L('強制帰還','Emergency Return'):L('探索の成果','Expedition Report');
 const summaryLines=[result.newGoal?L('ティティ「'+result.a.line+'」','Titi: “'+aLoc.line+'”'):'',
  result.count
   ?(en()?'Surveyed '+result.count+(result.count===1?' site':' sites')+' · EXP +'+result.xp+' · Bond +'+result.bond+' · Field Credit +'+Number(result.credit):'調査 '+result.count+'地点 ／ 経験値 +'+result.xp+' ／ 親密度 +'+result.bond+' ／ 有効探索 '+Number(result.credit)+'回')
   :L('有効な成果がないため、経験値・親密度・有効探索回数の加算はありません。','No new discoveries were recorded, so no EXP, Bond, or Field Credit was awarded.'),
  result.canceledRepair?L('未確定の修復は取り消し、予約した素材を返却しました。','The pending restoration was canceled and its reserved materials were returned.'):'',
  result.ending?L('世界に夢の光が戻りました。研究と収集はこれからも続けられます。','Dreamlight has returned to the world. Your research and discoveries may continue freely.'):''];
 const detail=[Object.keys(result.rewards).length?L('持ち帰り素材 ','Materials Gathered: ')+gift(result.rewards):'',
  result.toys.length?L('原型玩具 ','Antique Toys: ')+result.toys.map(t=>subject(toys[t.id].assetId,toyName(t.id))).join(sep()):'',
  result.observed?L('野生観察 ','Wild Sighting: ')+spName(result.observed):'',
  records.length?L('新規研究 ','New Research: ')+records.join(sep()):''];
 const returnSe=result.ending?'rare':result.newGoal?'goal':result.forced?'cancel':'reward';
 announce(titleText,summaryLines.filter(Boolean).join('<br>')+(detail.some(Boolean)?'<br>'+detail.filter(Boolean).join('<br>'):''),returnSe,result.ending?'event-ending':'');
}
const actions={
 setLang(lang){setLang(lang);},
 new(){if(g||invalidSave)popup(L('最初から遊ぶ','Start New Game'),'<p>'+L('現在のセーブデータを上書きします。','This will overwrite your current save data.')+'</p>',button(L('キャンセル','Cancel'),'close')+button(L('上書きしてはじめる','Overwrite & Start'),'newConfirm','','primary'));else newGame();},
 newConfirm:newGame,
 continue(){if(g)resume();},
 ackMigration(){g.migrationNotice=null;close();save();},
 title(){storyEngine.resetTransient();renderStoryLayer({active:false});route('title');},
 help(){popup(L('遊び方','How to Play'),en()
  ?'<ol><li>Restore dormant antique toys, then place materials on the Awakening Table to awaken a Toymel.</li><li>On expeditions, travel to adjacent landmarks on the map and spend Stamina to survey them.</li><li>Bring discoveries back to the workshop, care for your companions, and explore new routes.</li><li>Restore each region’s Dreamlight and return safely to unlock the next area.</li><li>Open the Research Journal in the workshop to track all 8 story chapters and replay memories.</li></ol>'
  :'<ol><li>眠った玩具を修復し、素材を研究台に置いて覚醒させます。</li><li>探索で地図の隣接する地点を選び、行動力を使って調査します。</li><li>見つけたものを研究所に持ち帰り、育成して別のルートを試しましょう。</li><li>環境を修復して帰還すると、次のエリアへ進めます。</li><li>研究所の「物語・日誌」から全8章の進行確認とイベント回想を行えます。</li></ol>');},
 settings:settingsDialog,close,
 next(){if(game.advanceOpening(g)){save();if(g.stage==='choose')resume();else render();}},
 pick(id){const s=species[id];if(!starters.includes(id))return;popup(toyName(s.toy),art('toy-'+s.toy,'portrait sprite-stage',false)+'<p>'+L(s.name+'の夢の核が眠っています。','The Dream Core of '+spName(id)+' slumbers softly inside.')+'</p>',button(L('選び直す','Choose Another'),'close')+button(L('この玩具を選ぶ','Choose This Toy'),'pickConfirm',id,'primary'));},
 pickConfirm(id){game.choose(g,id);close();save();resume();storyEngine.evaluateTriggers({screen:'tutorial',trigger:'chooseConfirm',triggerPayload:{starterId:id}});},
 nav(id){if(!Object.hasOwn(sections,id))return;if(g.trip&&id!=='map'){toast(L('研究所の設備は帰還後に使えます。','Workshop facilities are available once you return from your expedition.'));return;}route(id);},
 storyChapter(id){storyChapterId=id;render();},
 storyTab(id){storyJournalTab=id;render();},
 storyReplay(id){if(!storyEngine.startReplay(id))toast(L('この物語はまだ回想できません。','This story cannot be replayed yet.'));},
 storyLifeStart(idx){
  const cand=cachedLifeCandidates[Number(idx)];
  if(!cand||!startLifeStoryCandidate(storyEngine,cand))toast(L('いまはこの物語を開けませんでした。','This story could not be opened right now.'));
 },
 mapEcoStart(idx){
  const cand=cachedMapEcoCandidates[Number(idx)];
  if(!cand||!startLifeStoryCandidate(storyEngine,cand))toast(L('いまはこの観察記録を開けませんでした。','This field observation could not be opened right now.'));
 },
 expEcoStart(idx){
  const cand=cachedExpEcoCandidates[Number(idx)];
  if(!cand||!startLifeStoryCandidate(storyEngine,cand))toast(L('いまはこの観察記録を開けませんでした。','This field observation could not be opened right now.'));
 },
 v33LifeCat(id){storyLifeCategory=id||'all';storyLifePage=1;render();},
 v33LifePage(p){storyLifePage=Math.max(1,Number(p)||1);render();},
 v33Field(id){v33FieldId=id||'L';v33TaskId=null;render();},
 v33Task(id){v33TaskId=id||null;render();},
 v33SelectTask(id){
  if(setSelectedResearchTask(g,id||null)){sound('slot',settings);changed();toast(id?L('観察対象に設定しました。','Pinned as your active observation target.'):L('観察対象を解除しました。','Cleared active observation target.'));}
 },
 v33ConfirmTask(id){
  const res=confirmResearchTask(g,id,{simStory:sim.story,simEnabled:settings.simEnabled});
  if(!res.ok){sound('notice',settings);toast(L('まだ成果確認の条件を満たしていません。','Requirements for logging this study are not met yet.'));return;}
  sound('se-story-key',settings);changed();
  const achNote=res.newAchievements?.length?(en()?' (Achievement unlocked: “'+res.newAchievements[0].title+'”)':'（功績「'+res.newAchievements[0].title+'」獲得）'):'';
  toast(en()?'Logged findings for “'+res.task.title+'”!'+achNote:'高度研究「'+res.task.title+'」の成果をまとめました！'+achNote);
 },
 v33ObserveNow(){
  const res=recordObservation(g,{
   dedupeKey:'manual_lab:'+g.tick+':'+game.phase(g)+':'+(g.party||[]).join(','),
   kind:'coplay',
   areaId:null,
   phase:game.phase(g),
   petUids:g.party||[],
   isFreeObservation:true,
   summary:en()
    ?'Watched '+((g.party||[]).map(u=>petName(g.pets.find(p=>p.uid===u))).filter(Boolean).join(', ')||'our companions')+' closely in the Starlight Workshop and recorded their habits in the journal.'
    :'星屑工房で'+((g.party||[]).map(u=>g.pets.find(p=>p.uid===u)?.name).filter(Boolean).join('・')||'仲間たち')+'の様子をじっくり観察し、日誌へ書き留めた。'
  },{simStory:sim.story,simEnabled:settings.simEnabled});
  if(res.duplicate){toast(L('この時間帯の工房観察はすでに記録済みです。探索や育成・休息のあとにまた観察しましょう。','Workshop observation for this time of day is already logged. Observe again after exploring, caring, or resting.'));return;}
  sound('care',settings);changed();
  toast(res.notices?.[0]||L('いまの星屑工房の様子を観察記録へ収めました。','Recorded your observation of the Starlight Workshop.'));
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
   summary:en()
    ?'Observed and recorded the restored landscape of '+areaName(aId)+' ('+phaseLabel(phase)+') on site.'
    :areas[aId].name+'（'+phases[phase]+'）の再生後の様子を現地で観察・記録した。'
  },{simStory:sim.story,simEnabled:settings.simEnabled});
  if(res.duplicate){toast(L('この地点・時間帯の観察はすでに記録済みです。','An observation for this region and time of day is already logged.'));return;}
  sound('care',settings);changed();
  toast(res.notices?.[0]||(en()?'Logged a post-restoration observation of '+areaName(aId)+'.':areas[aId].name+'の再生後観察を記録しました。'));
 },
 v33Phenomenon(id){v33PhenomId=id||null;render();},
 v33ObservePhenom(idx){
  const cand=v33CachedObservable[Number(idx)];
  if(!cand){toast(L('観察できる魔法現象が見つかりませんでした。','No observable magical phenomenon was found.'));return;}
  const res=observePhenomenonRecord(g,cand,{simStory:sim.story,simEnabled:settings.simEnabled});
  if(!res.ok){toast(res.duplicate?L('この現象はすでに記録済みです。','This phenomenon is already recorded.'):L('記録できませんでした。','Could not record this phenomenon.'));return;}
  v33PhenomId=res.defId;sound('rare',settings);changed();
  const phName=locPhenomenon({id:res.defId,name:res.name}).name;
  toast(res.isFirstDiscovery
   ?L('魔法現象「'+res.name+'」を図鑑へ初記録しました！','First discovery! Recorded “'+phName+'” in the Phenomena Archive!')
   :(res.comparisonLogged
    ?L('魔法現象「'+res.name+'」の比較観察を記録しました！','Logged a comparative observation of “'+phName+'”!')
    :L('魔法現象「'+res.name+'」を再観察しました。','Observed “'+phName+'” again.')));
 },
 v33ObserveActivePhenom(defId){
  const act=getAllActivePhenomena().find(p=>p.id===defId);
  if(!act){toast(L('現在発生中の現象が見つかりませんでした。','No active phenomenon was found right now.'));return;}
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
  if(!res.ok){toast(res.duplicate?L('この現象はすでに記録済みです。','This phenomenon is already recorded.'):L('記録できませんでした。','Could not record this phenomenon.'));return;}
  sound('rare',settings);changed();
  const phName=locPhenomenon({id:res.defId,name:res.name}).name;
  toast(res.isFirstDiscovery
   ?L('魔法現象「'+res.name+'」を図鑑へ初記録しました！','First discovery! Recorded “'+phName+'” in the Phenomena Archive!')
   :L('魔法現象「'+res.name+'」の観察を記録しました。','Logged observation of “'+phName+'”.'));
 },
 v33EquipTitle(id){
  if(equipResearchTitle(g,id||null)){sound('slot',settings);changed();toast(id?L('称号を設定しました。','Equipped researcher title.'):L('称号表示を外しました。','Unequipped researcher title.'));}
 },
 v33ArchiveSub(id){v33ArchiveSub=id||'records';render();},
 v33StartPostGame(evId){
  if(!evId||storyEngine.isActive())return;
  const ev=storyEngine.getEvent(evId);
  if(!ev){toast(L('物語が見つかりませんでした。','Story event could not be found.'));return;}
  const payload=Number.isInteger(ev.areaId)?{areaId:ev.areaId}:{};
  if(!storyEngine.canStartEvent(evId,{triggerPayload:payload})){
   toast(L('まだ解放条件を満たしていません。前提の物語や主要研究を進めましょう。','Unlock requirements not met yet. Advance prerequisite stories or key studies first.'));
   return;
  }
  if(storyEngine.startEvent(evId,{mode:'live',triggerPayload:payload}))return;
  toast(L('まだ解放条件を満たしていません。前提の物語や主要研究を進めましょう。','Unlock requirements not met yet. Advance prerequisite stories or key studies first.'));
 },
 storyAlbumCat(id){storyAlbumCategory=id||'all';render();},
 storyAlbumPet(uid){storyAlbumPetUid=uid===''?null:Number(uid);render();},
 openPetAlbum(uid){storyJournalTab='album';storyAlbumCategory='all';storyAlbumPetUid=Number(uid);route('story');},
 storyAlbumReplay(entryId){
  const view=buildMemoryAlbumView(g,{engine:storyEngine,simStory:sim.story,simEnabled:settings.simEnabled});
  const entry=view.entries.find(e=>e.id===entryId);
  if(!entry||!storyEngine.startAlbumReplay(entry))toast(L('この思い出は回想再生できません。','This memory cannot be replayed.'));
 },
 repair(id){
  const t=g.toys.find(t=>t.uid===Number(id));
  if(!game.repair(g,Number(id)))return;
  recordV33GameplayObs({dedupeKey:'repair:'+g.tick+':'+t.uid,kind:'repair',petUids:g.party||[],summary:en()?'Carefully restored '+toyName(t.id)+' and listened for the resonance of its Dream Core.':toys[t.id].name+'を丁寧に修復し、夢の核の響きを確かめた。'});
  selection=id;changed();
  announce(L('修復完了','Restoration Complete'),en()?toyName(t.id)+' is now ready to be awakened.':toys[t.id].name+'が覚醒できる状態になりました。','repair','toy-'+t.id);
 },
 toAwake(id){route('awaken',id);},
 inspectPet(id){petId=id;route('pets');},
 greetLabPet(id){
  const res=sim.greetLabPet(Number(id));
  if(!res){petId=id;route('pets');return;}
  const displayName=petName(res.pet);
  labInteraction={uid:res.pet.uid,petName:displayName,line:res.line,actionLabel:res.actionLabel};
  recordV33GameplayObs({dedupeKey:'lab_greet:'+g.tick+':'+res.pet.uid,kind:'lab_greet',petUids:[res.pet.uid],summary:en()?'Greeted '+displayName+' in the Starlight Workshop and watched their daily habits.':'星屑工房で'+res.pet.name+'に声をかけ、暮らしの仕草を観察した。'});
  save();
  const card=app.querySelector('.ws-note-card');
  if(card){
   const w=card.querySelector('.ws-whisper');
   if(w)w.innerHTML='<b>'+escape(displayName)+'</b>'+(en()?': ':'　')+escape(res.line);
   let actRow=card.querySelector('.ws-sim-actions');
   if(!actRow){
    actRow=document.createElement('div');
    actRow.className='ws-sim-actions';
    w?.after(actRow);
   }
   actRow.innerHTML='<small class="ws-sim-state">'+escape(res.actionLabel)+'</small><button type="button" class="ws-sim-detail-btn" data-act="inspectPet" data-arg="'+res.pet.uid+'">'+L('詳細・思い出','Details & Memories')+'</button>';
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
  recordV33GameplayObs({dedupeKey:'awaken:'+p.uid,kind:'awaken',petUids:[p.uid],summary:en()?'Awakened '+petName(p)+' ('+spName(p.id)+') in the Starlight Workshop.':species[p.id].name+'の'+p.name+'を星屑工房で目覚めさせた。'});
  save();
  const skipMotion=settings.reduce||window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const completeAwaken=(isTut)=>{
   route(isTut?'lab':'awaken');
   if(isTut){
    storyEngine.bindContext({g,simStory:sim.story,simEnabled:settings.simEnabled});
    const started=storyEngine.evaluateTriggers({screen:'lab',trigger:'awaken',triggerPayload:{isStarter:true,pet:p}});
    if(started)return;
   }
   celebration(p,newEntry?L('覚醒・新種登録','Awakened · New Species'):L('覚醒','Awakened'));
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
  }else{sound('notice',settings);toast(L('出発条件を確認してください。','Please check the departure requirements.'));}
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
    summary:en()?'Glided effortlessly across '+areaName(areaId)+' using '+petName(flyingPet)+'’s Flight skill.':areas[areaId].name+'で'+flyingPet.name+'の飛行能力を活かして軽やかに移動した。'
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
    summary:en()
     ?'Completed “'+msg(choiceObj?.label||'Survey')+'” at '+locNodeName(areaId,nodeAt)+' in '+areaName(areaId)+'.'
     :areas[areaId].name+'の'+areas[areaId].nodes[nodeAt].name+'で「'+(choiceObj?.label||'調査')+'」を実施・観察した。'
   });
  }
  if(result.forced){finishExpedition(true);return;}
  changed();
  storyEngine.bindContext({g,simStory:sim.story,simEnabled:settings.simEnabled});
  const storyStarted=storyEngine.evaluateTriggers({screen:'map',trigger:'explore',triggerPayload:{areaId,result,choice:choiceObj}});
  if(storyStarted){
   if(result.toy)toast(en()?'Found dormant antique toy “'+toyName(result.toy.id)+'”.':'眠った玩具「'+toys[result.toy.id].name+'」を見つけました。');
   else if(result.goal)toast(L('環境修復を予約しました（通常帰還で確定します）。','Restoration prepared (confirmed upon safe return to the workshop).'));
   else if(result.observed)toast(en()?'Observed a wild '+spName(result.observed)+'.':'野生の'+species[result.observed].name+'を観察しました。');
   return;
  }
  if(result.toy){const tLoc=locToy(result.toy.id);announce(L('眠った玩具を発見','Dormant Toy Discovered'),L('ティティ「こんなところで待っていたんだね。」<br>'+toys[result.toy.id].name+'を見つけました。<br>'+toys[result.toy.id].discoveryText,'Titi: “So this is where you’ve been waiting…”<br>Found '+tLoc.name+'.<br>'+tLoc.discoveryText),'toy',isFinal('event-discovery')?'event-discovery':'toy-'+result.toy.id);}
  else if(result.goal){announce(L('環境修復を予約しました','Restoration Prepared'),L('通常帰還で修復と素材消費が確定します。','Return safely to the workshop to finalize restoration and spend the reserved materials.'),'goal');}
  else if(result.rest){sound('rest',settings);toast(L('行動力を６回復し、疲労がやわらぎました。','Recovered 6 Stamina and eased your companions’ fatigue.'));}
  else if(result.observed){const s=species[result.observed],sLoc=locSpecies(result.observed);announce(L('野生の'+s.name,'Wild '+sLoc.name),sLoc.ecology+'<br>'+gift(result.rewards),'gather',s.assetId);}
  else {sound('gather',settings);if(Object.keys(result.rewards).length)toast(gift(result.rewards),true);else toast(L('調査を終えました。','Survey complete.'));}
 },
 returnAsk(){popup(L('研究所へ帰還','Return to Workshop'),'<p>'+L('採取した素材と玩具を持ち帰ります。この探索を終了しますか？','Bring home all gathered materials and toys. End this expedition now?')+'</p>',button(L('探索を続ける','Keep Exploring'),'close')+button(L('帰還する','Return Home'),'returnConfirm','','primary'));},
 returnConfirm(){finishExpedition();},
 restLab(){game.restLab(g);sim.onGameEvent('restLab');sound('rest',settings);changed();toast(en()?'Time shifted to '+phaseLabel(game.phase(g))+'. Your Toymel feel well-rested.':phases[game.phase(g)]+'になりました。トイメルの疲労が回復しました。');},
 pet(id){petId=id;render();resetScroll('.pet-detail');},
 equip(id){if(game.equip(g,Number(id))){sound('slot',settings);changed();}},
 toggleLabPin(id){
  const res=sim.togglePinLabPet?.(Number(id));
  if(!res?.ok)return;
  const p=g.pets.find(x=>x.uid===Number(id));
  sound('slot',settings);changed();
  toast(p?(res.pinned?L(p.name+'を工房の観察枠に呼びました。','Invited '+petName(p)+' into the workshop observation slot.'):L(p.name+'の観察枠固定を解除しました。','Unpinned '+petName(p)+' from the workshop observation slot.')):L('工房の観察設定を更新しました。','Updated workshop observation settings.'));
 },
 rotateLab(){
  const res=sim.rotateLabResidents?.({count:1,forceSafe:true,reason:'manual_button'});
  if(res?.rotated){
   labInteraction=null;
   sim.setObservedLabPet?.(null);
   sound('page',settings);changed();
   const inPet=g.pets.find(x=>x.uid===res.inUids[0]);
   toast(inPet?L(inPet.name+'が工房へ遊びに来ました。',petName(inPet)+' stopped by the workshop to visit.'):L('工房の仲間を交代しました。','Rotated workshop companions.'));
  }else{
   toast(L('いま交代できる控えのトイメルがいません。','No reserve Toymel are available to rotate in right now.'));
  }
 },
 rename(id){const p=g.pets.find(p=>p.uid===Number(id));if(p)popup(L('名前をつける','Rename Companion'),'<label>'+L('トイメルの名前','Toymel Name')+'<input maxlength="20" type="text" id="newName" value="'+escape(petName(p))+'"></label>',button(L('キャンセル','Cancel'),'close')+button(L('名前を保存','Save Name'),'renameSave',id,'primary'));},
 renameSave(id){
  const p=g.pets.find(p=>p.uid===Number(id)),name=document.querySelector('#newName')?.value.trim().slice(0,20);
  if(!p||!name){sound('notice',settings);toast(L('名前を入力してください。','Please enter a name.'));return;}
  const jaDef=species[p.id]?.name||'',enDef=locSpeciesName(p.id,'en');
  if(name===jaDef||name===enDef){p.name=jaDef;p.customName=false;}
  else{p.name=name;p.customName=true;}
  sound('care',settings);close();changed();
 },
 trainAsk(id){selectedFood=game.recommendedFood(g,pickedPet(),id)??'';showTraining(id);},
 train(arg){
  const [id,food]=arg.split(':');
  const p=pickedPet();
  if(game.train(g,p,id,food)){
   sim.onGameEvent('train',{pet:p,action:id,label:game.training[id]?.label});
   recordV33GameplayObs({dedupeKey:'train:'+g.tick+':'+p.uid+':'+id,kind:'train',petUids:[p.uid],summary:en()?'Cared for '+petName(p)+' with '+matName(food)+' and noted their growth.':p.name+'を'+materials[food].name+'で育成し、成長の変化を観察した。'});
   sound('care',settings);close();changed();toast(en()?'Cared for '+petName(p)+' with '+matName(food)+'.':p.name+'を'+materials[food].name+'で育成しました。');
  }
  else{sound('notice',settings);toast(msg(game.trainingReason(g,p,id,food)));showTraining(id);}
 },
 craft(id){if(game.craftItem(g,id)){sound('craft',settings);changed();toast(en()?'Crafted '+matName(id)+'.':materials[id].name+'を加工しました。');}},
 evolveAsk(id){const p=pickedPet(),e=evolution.find(e=>e.from===p.id&&e.to===id);if(e&&!game.evolveReason(g,p,e))popup(L('進化を確定','Confirm Evolution'),'<div class="evolution-art">'+art(species[p.id].assetId,'sprite',false)+'<span>→</span>'+art(species[id].assetId,'sprite',false)+'</div><p>'+escape(petName(p))+(en()?'’s Element & Skill: '+locAttr(species[p.id].attr)+' · '+locSkill(species[p.id].skill)+' → '+locAttr(species[id].attr)+' · '+locSkill(species[id].skill):'の属性・探索能力 '+species[p.id].attr+'・'+species[p.id].skill+' → '+species[id].attr+'・'+species[id].skill)+'</p>',button(L('キャンセル','Cancel'),'close')+button(L('進化する','Evolve'),'evolveConfirm',id,'primary'));},
 evolveConfirm(id){const p=pickedPet();if(game.evolve(g,p,id)){sim.onGameEvent('evolve',{pet:p});recordV33GameplayObs({dedupeKey:'evolve:'+p.uid+':'+id,kind:'evolve',petUids:[p.uid],summary:en()?'Recorded '+petName(p)+' evolving into '+spName(p.id)+'.':p.name+'が'+species[p.id].name+'へと進化した歩みを記録した。'});close();changed();celebration(p,L('進化','Evolution'));}},
 fuse(id){const dA=g.pets.find(p=>String(p.uid)===donors[0]),dB=g.pets.find(p=>String(p.uid)===donors[1]);const p=game.fuse(g,id,dA,dB,g.toys.find(t=>String(t.uid)===fusionToy));if(p){sim.onGameEvent('fuse',{pet:p,donorA:dA,donorB:dB});recordV33GameplayObs({dedupeKey:'fuse:'+p.uid,kind:'fuse',petUids:[p.uid],summary:en()?'Recorded the awakening of '+petName(p)+' ('+spName(p.id)+') through Dream Fusion.':'夢融合により'+species[p.id].name+'の'+p.name+'が誕生した記録を残した。'});fusionToy='';changed();celebration(p,L('夢融合','Dream Fusion'));}},
 bookTab(id){bookTab=id;bookSelected='';render();resetScroll('.book-scroll');resetScroll('.grimoire-left');},
 bookPick(id){bookSelected=id;render();resetScroll('.grimoire-left');},
 region(id){const i=Number(id);if(areas[i])regionDetails(i);},
 clearTarget(){if(game.setCollectionGoal(g,null))changed();},
 profile(id){if(Object.hasOwn(species,id))profileDetails(species[id]);},
 claim(id){const before=game.rank(g);if(game.claim(g,id)){changed();if(game.rank(g)>before)announce(L('研究ランク '+game.rank(g),'Research Rank '+game.rank(g)),L('研究成果が認められました。探索・設備で新しい解放条件を確認できます。','Your research progress has been recognized! Check expeditions and workshop facilities for new unlocks.'),'goal');else if(id==='zone0')announce(L('保管棚が開きました','Storage Cabinet Unlocked'),L('最初に選ばなかった二つの原型玩具が、修復できるようになりました。','The two antique toys you did not choose at the start are now available to restore.'),'reward');else{sound('reward',settings);toast(L('研究報酬を受け取りました。','Claimed research reward.'));}}},
 contest(id){
  const [index,advanced]=id.split(':').map(Number);
  const p=g.pets.find(p=>String(p.uid)===contestPet)??g.pets[0],r=game.enterContest(g,p,index,advanced===1);
  if(r){
   const cLoc=locContest(game.contests[index],index);
   sim.onGameEvent('contest',{pet:p,index,result:r});
   recordV33GameplayObs({dedupeKey:'contest:'+g.tick+':'+p.uid+':'+index+':'+advanced,kind:'care',petUids:[p.uid],summary:en()?'Entered '+cLoc.name+' with '+petName(p)+' and recorded their performance.':p.name+'と'+game.contests[index].name+'へ参加し、成長の成果を記録した。'});
   changed();
   announce(r.won?L('入賞しました','Award Winner!'):L('審査結果','Judges’ Score'),en()?cLoc.name+' · '+r.score+' pts (Best '+r.best+' pts)'+(r.prize?' — First-time prize earned!':''):game.contests[index].name+' ／ '+r.score+' 点（最高 '+r.best+' 点）'+(r.prize?'。初回合格報酬を獲得しました。':''),r.won?'goal':'care');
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
  pendingImport=null;labInteraction=null;storyAlbumCategory='all';storyAlbumPetUid=null;cachedLifeCandidates=[];cachedMapEcoCandidates=[];cachedExpEcoCandidates=[];storyLifeCategory='all';storyLifePage=1;v33FieldId='L';v33TaskId=null;v33PhenomId=null;v33ArchiveSub='records';v33CachedObservable=[];sim.setObservedLabPet?.(null);close();save();resume();toast(L('セーブを読み込みました。','Save data loaded.'));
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
 toast(L('別のタブのセーブに切り替えました。','Switched to the updated save from another tab.'));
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
     popup(guide.title,guide.html,button(L('閉じる','Close'),'close','','primary'));
    }
   });
  }else if(pwaAct==='applyUpdate'){
   close();
   if(!pwaCtrl.applyUpdate({force:true}))toast(L('現在お使いのバージョンは最新です。','You are already running the latest version.'));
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
  if(file.size>2_000_000)throw new Error(L('ファイルが大きすぎます。','File is too large.'));
  const decoded=readBackup(await file.text());
  reloadIfChanged();
  pendingImport=decoded;
  if(g||invalidSave)popup(L('読み込みを確定','Confirm Import'),'<p>'+L('現在のセーブデータを読み込むファイルの内容で上書きします。','This will overwrite your current save data with the imported file.')+'</p>',button(L('キャンセル','Cancel'),'close')+button(L('読み込む','Import'),'importConfirm','','primary'));
  else actions.importConfirm();
 }catch{popup(L('読み込みできません','Import Failed'),'<p>'+L('対応するバージョンのセーブファイルを選び直してください。','Please choose a valid save file from a supported version.')+'</p>');}
});
render();
if(invalidSave)toast(L('セーブを読み込めませんでした。設定からバックアップを読み込めます。','Could not load save data. You can import a backup from Settings.'));
