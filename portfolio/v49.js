import {PAGES} from './v48-data.js?v=49.20';

const mounts=new WeakMap();
const clamp=value=>Math.max(0,Math.min(1,Number.isFinite(value)?value:0));
const smooth=value=>{const p=clamp(value);return p*p*(3-2*p);};
const quintic=value=>{const p=clamp(value);return p*p*p*(p*(p*6-15)+10);};
const remap=(progress,delay=0)=>clamp((progress-delay)/(1-delay));
const SCENE_PROPERTIES=['--scene-progress','--scene-approach','--scene-depth','--scene-release'];
const HERO_PROPERTIES=['--hero-scroll','--word-y-one','--word-y-two','--hero-dot-x','--hero-dot-scale','--hero-dot-opacity'];
const TITLE_PROPERTIES=['--enter-x','--enter-y','--enter-progress','--dot-x','--dot-scale','--dot-opacity'];
const PART_PROPERTIES=['--part-x','--part-y','--part-progress'];
const MARK_PROPERTIES=['--mark-x','--mark-y','--mark-phase'];
const ordinaryClick=event=>!event.defaultPrevented&&(event.button===undefined||event.button===0)&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey;
const pixels=value=>Math.abs(value)<.0005?'0px':value.toFixed(3)+'px';
const unit=value=>clamp(value).toFixed(5);

/** A scroll coordinate, not a timer: C2 joins and exact rest at both bounds. */
export function softSpring(progress,points=[1,-.095,.024,0],stops=[0,.58,.82,1]){
 const p=clamp(progress);
 if(p<=0)return points[0];if(p>=1)return points[points.length-1];
 let index=0;while(p>=stops[index+1])index++;
 return points[index]+(points[index+1]-points[index])*quintic((p-stops[index])/(stops[index+1]-stops[index]));
}

/** Ordered items share the .30 viewport endpoint, rather than finishing late. */
export function computeScrollProgress({scroll=0,top=0,viewportHeight=800,order=0}={}){
 if(![scroll,top,viewportHeight].every(Number.isFinite)||viewportHeight<=0)return 1;
 const raw=(scroll+viewportHeight*.94-top)/(viewportHeight*.64);
 return remap(raw,Math.min(.08,Math.max(0,Number(order)||0)*.025));
}
export function computeScrollEntrance(options={}){
 const progress=options.focused?1:computeScrollProgress(options),amplitude=options.mobile?44:72,dotProgress=remap(progress,.1);
 return{progress,x:softSpring(progress)*amplitude,y:softSpring(progress,[6,-.6,.15,0]),dotX:softSpring(dotProgress,[28,-3,.75,0]),dotScale:.2+.8*quintic(dotProgress),dotOpacity:.2+.8*quintic(dotProgress)};
}
export function computePartMotion(options={}){
 const progress=options.focused?1:computeScrollProgress(options);
 if(options.kind==='copy')return{progress,x:(options.mobile?4:6)*(1-quintic(progress)),y:0};
 return{progress,x:softSpring(progress,[options.mobile?44:64,-4,1,0]),y:softSpring(progress,[8,-1.5,.35,0])};
}
export function computeMarkMotion(options={}){
 const phase=computeScrollProgress(options);
 return{phase,x:softSpring(phase,[options.mobile?18:28,-4,1,0]),y:softSpring(phase,[options.mobile?10:16,-3,.6,0])};
}

/** Progress is derived from stable track geometry, never from a transformed image. */
export function computeSceneProgress({scroll=0,top=0,height=0,figureHeight=0,stickyTop=0,naturalFlow=false}={}){
 if(![scroll,top,height,figureHeight,stickyTop].every(Number.isFinite)||height<=0||figureHeight<=0)return{progress:0,approach:0,depth:0,release:0};
 const distance=Math.max(naturalFlow?240:1,height-figureHeight),progress=clamp((scroll+stickyTop-top)/distance),approach=smooth(progress/.3),release=smooth((progress-.82)/.18);
 return{progress,approach,depth:approach===0?0:-90*approach,release};
}
export function computeHeroProgress({scroll=0,top=0,height=0,viewportHeight=800}={}){
 if(![scroll,top,height,viewportHeight].every(Number.isFinite)||height<=0||viewportHeight<=0)return{progress:1,wordYOne:0,wordYTwo:0,dotX:0,dotScale:1,dotOpacity:1};
 // Restored browser offsets and a first small swipe leave the opening typography aligned.
 const restBand=Math.max(160,Math.min(200,viewportHeight*.18)),start=Math.max(0,top-viewportHeight*.15)+restBand,distance=Math.max(240,Math.min(300,viewportHeight*.32));
 const progress=clamp((scroll-start)/distance),second=remap(progress,.08),dotProgress=remap(progress,.12);
 const word=phase=>softSpring(phase,[0,24,-6,1.5,0],[0,.2,.62,.84,1]);
 return{progress,wordYOne:word(progress),wordYTwo:word(second),dotX:word(dotProgress)*.5,dotScale:1,dotOpacity:1};
}
export function computeTitleMotion({scroll=0,top=0,viewportHeight=800}={}){
 if(![scroll,top,viewportHeight].every(Number.isFinite)||viewportHeight<=0)return{progress:0};
 return{progress:smooth((scroll+viewportHeight*.9-top)/Math.max(1,viewportHeight*.3))};
}

/** Native layout owns the page; one input-driven frame writes decoration only. */
export function mountPortfolio49(options={}){
 const doc=options.document||globalThis.document,win=options.window||doc?.defaultView;
 if(!doc||!win||!doc.body?.hasAttribute('data-portfolio49'))return null;
 if(mounts.has(doc))return mounts.get(doc);
 const pages=options.pages||options.data||PAGES;
 const currentPage=()=>pages.copy&&pages.projects?pages:pages[doc.documentElement.lang]||pages.en;
 if(!currentPage()?.projects?.length)return null;
 const label=key=>currentPage().copy?.[key]||({close:'Close',openImage:'Open original'}[key])||key;
 const project=id=>currentPage().projects.find(item=>item.id===id);
 const reduced=win.matchMedia?.('(prefers-reduced-motion: reduce)');
 const supported=typeof win.requestAnimationFrame==='function'&&typeof win.cancelAnimationFrame==='function';
 const originalVariables=(node,names)=>new Map(names.map(name=>[name,{value:node.style.getPropertyValue(name),priority:node.style.getPropertyPriority(name)}]));
 const record=(node,names,id)=>({node,id,top:0,height:0,valid:false,values:{},originalStyle:node.getAttribute('style'),original:originalVariables(node,names)});
 const tracks=[...doc.querySelectorAll('[data-scene-track]')].map(node=>({...record(node,SCENE_PROPERTIES,node.closest('[data-chapter]')?.dataset.chapter),figure:node.querySelector('[data-scene-shot]'),figureHeight:0,stickyTop:0,naturalFlow:false,originalActive:node.getAttribute('data-scene-active')}));
 const heroNode=doc.querySelector('[data-hero-motion]'),heroMotion=heroNode?record(heroNode,HERO_PROPERTIES,'hero'):null;
 const titleMotions=[...doc.querySelectorAll('[data-title-motion]')].map((node,index)=>record(node,['--title-progress'],node.dataset.titleMotion||node.id||String(index)));
 const framed=(selector,frameSelector,names,kind)=>[...doc.querySelectorAll(selector)].map((target,index)=>{
  const node=target.closest(frameSelector)||target.closest('[data-title-motion]')||target.parentElement||target;
  return{...record(node,names,target.id||kind+'-'+index),target,order:Math.max(0,Number(target.dataset.scrollOrder||node.dataset.scrollOrder)||0)};
 });
 const titleEntrances=framed('[data-title-enter]','.title-entrance-frame',TITLE_PROPERTIES,'title');
 const parts=framed('[data-scroll-part]','.scroll-part-frame',PART_PROPERTIES,'part').map(item=>({...item,motionKind:item.node.dataset.motionKind||'visual'}));
 const marks=framed('[data-living-mark]','.living-mark-frame',MARK_PROPERTIES,'mark');
 const decorations=[heroMotion,...titleMotions,...titleEntrances,...parts,...marks].filter(Boolean);
 const localeSections=[...doc.querySelectorAll('[data-locale-section][id]')];
 const gameDisclosures=[...doc.querySelectorAll('details[data-games-disclosure]')];
 const localeRoutes={en:['index.html','en.html'],fr:['fr.html'],he:['he.html']};
 const localeLinks=[...doc.querySelectorAll('.language-nav a[href]')].flatMap(node=>{
  try{const url=new win.URL(node.getAttribute('href'),doc.baseURI),language=node.getAttribute('hreflang')||node.getAttribute('lang');
   if(!/^https?:$/.test(url.protocol)||url.origin!==win.location.origin||url.username||url.password||!localeRoutes[language]?.includes(url.pathname.split('/').pop()))return[];
   url.hash='';return[{node,url,original:node.getAttribute('href')}];
  }catch{return[];}
 });
 const captureNavigation=[...doc.querySelectorAll('.scene-view-nav a[href]')].map(node=>({node,original:node.getAttribute('aria-current')}));
 const dialog=doc.querySelector('[data-lightbox]'),title=dialog?.querySelector('[data-lightbox-title]'),originalLink=dialog?.querySelector('[data-lightbox-original]'),content=dialog?.querySelector('[data-lightbox-content]'),closeButton=dialog?.querySelector('[data-lightbox-close]');
 const originalReady=doc.body.getAttribute('data-scene-ready'),listeners=[];
 let disposed=false,pageHidden=false,pending=0,dirty=true,viewportHeight=win.innerHeight||800,viewportWidth=win.innerWidth||1200,measurements=0,mutationObserver;
 let view=null,opener=null,previousOverflow=null,closeShouldReturnFocus=true,localeContext=null;
 const active=()=>!disposed&&supported&&reduced?.matches!==true;
 const blocked=()=>!active()||doc.hidden||pageHidden||dialog?.open;
 const listen=(node,type,fn,settings)=>{if(!node?.addEventListener)return;node.addEventListener(type,fn,settings);listeners.push(()=>node.removeEventListener(type,fn,settings));};
 const focus=node=>{if(!node?.isConnected)return;try{node.focus({preventScroll:true});}catch{node.focus?.();}};
 const ownsFocus=(node,target=doc.activeElement)=>!!target&&target!==doc.body&&target!==doc.documentElement&&(node.contains(target)||target.contains?.(node));
 function hashTarget(hash=win.location.hash){try{return hash?doc.getElementById(decodeURIComponent(hash.slice(1))):null;}catch{return null;}}
 function syncCaptureNavigation(){
  if(disposed)return;const current=hashTarget();
  for(const item of captureNavigation){let selected=false;
   if(current?.matches('[data-scene-anchor][id]'))try{const url=new win.URL(item.node.getAttribute('href'),doc.baseURI);selected=url.protocol===win.location.protocol&&url.origin===win.location.origin&&url.pathname===win.location.pathname&&url.search===win.location.search&&hashTarget(url.hash)===current;}catch{}
   if(selected)item.node.setAttribute('aria-current','location');else item.node.removeAttribute('aria-current');
  }
 }
 function revealGameTarget(target,{align=false}={}){
  if(disposed||!target)return false;let opened=false;
  for(const panel of gameDisclosures){const summary=panel.querySelector('summary');if(!panel.open&&panel!==target&&panel.contains(target)&&!summary?.contains(target)){panel.open=true;opened=true;}}
  if(opened){request(true);if(align&&typeof target.scrollIntoView==='function'){try{target.scrollIntoView({block:'start',behavior:'instant'});}catch{try{target.scrollIntoView();}catch{}}}}
  return opened;
 }
 function revealCurrentHash(){return revealGameTarget(hashTarget(),{align:true});}
 function revealLocalAnchor(node){
  if(!node?.matches('a[href]')||node.hasAttribute('download')||(node.target&&node.target!=='_self'))return;
  try{const url=new win.URL(node.getAttribute('href'),doc.baseURI);if(url.origin===win.location.origin&&url.pathname===win.location.pathname&&url.search===win.location.search&&url.hash)revealGameTarget(hashTarget(url.hash));}catch{}
 }
 function prepareLanguageLinks(){
  if(disposed||!localeSections.length||!localeLinks.length)return;
  const height=win.innerHeight||doc.documentElement.clientHeight||800,attention=height*.28,geometry=new Map();
  const read=node=>{if(!geometry.has(node))geometry.set(node,node.getBoundingClientRect());return geometry.get(node);};
  let current=null;
  for(const node of localeSections){const rect=read(node);if(rect.height<=0||!Number.isFinite(rect.top)||rect.top>attention)continue;
   if(!current||rect.top>current.rect.top||(rect.top===current.rect.top&&current.node.contains(node)))current={node,rect};
  }
  let section=current?.node||localeSections[0];const anchor=hashTarget();
  if(anchor?.matches('details[data-games-disclosure][data-locale-section]')){const rect=read(anchor);if(rect.height>0&&rect.top>=-Math.max(32,height*.12)&&rect.top<=attention)section=anchor;}
  const openGame=section.matches('details[data-games-disclosure][open]')?section.querySelector('[data-chapter][id]'):null;let id=openGame?.id||section.id;
  try{
   if(anchor?.closest('[data-locale-section]')===section&&!(openGame&&anchor===section)){const stable=anchor.closest('.title-entrance-frame,.scroll-part-frame')||anchor,rect=read(stable);
    if(Number.isFinite(rect.top)&&rect.top>=-Math.max(32,height*.12)&&rect.top<=attention)id=anchor.id;
   }
  }catch{}
  localeContext=id;
  for(const item of localeLinks){const url=new win.URL(item.url.href);url.hash=id;item.node.setAttribute('href',url.pathname+url.search+url.hash);}
 }
 function cancelFrame(){if(pending)win.cancelAnimationFrame(pending);pending=0;}
 function clearHints(){for(const item of tracks)item.node.removeAttribute('data-scene-active');}
 function restore(records){
  for(const item of records){
   for(const [name,prior]of item.original){if(prior.value)item.node.style.setProperty(name,prior.value,prior.priority);else item.node.style.removeProperty(name);}
   if(item.originalStyle===null&&!item.node.style.cssText)item.node.removeAttribute('style');
   item.values={};
  }
 }
 function restoreFields({restoreHints=false}={}){
  restore([...tracks,...decorations]);
  for(const item of tracks){if(restoreHints&&item.originalActive!==null)item.node.setAttribute('data-scene-active',item.originalActive);else item.node.removeAttribute('data-scene-active');}
 }
 function measure(){
  const scroll=Number(win.scrollY)||0;viewportHeight=win.innerHeight||doc.documentElement.clientHeight||800;viewportWidth=win.innerWidth||doc.documentElement.clientWidth||1200;
  const geometry=new Map();
  const read=node=>{if(!geometry.has(node)){const rect=node.getBoundingClientRect();geometry.set(node,{top:rect.top+scroll,height:rect.height});}return geometry.get(node);};
  for(const item of tracks){
   Object.assign(item,read(item.node));item.figureHeight=item.figure?read(item.figure).height:0;
   const style=item.figure?win.getComputedStyle(item.figure):null;item.stickyTop=parseFloat(style?.top)||0;item.naturalFlow=!!style&&!['sticky','-webkit-sticky'].includes(style.position);item.valid=item.height>0&&item.figureHeight>0;
  }
  for(const item of decorations){Object.assign(item,read(item.node));item.valid=item.height>0&&Number.isFinite(item.top);}
  dirty=false;measurements++;
 }
 function write(item,declarations){for(const [name,value]of Object.entries(declarations))if(item.node.style.getPropertyValue(name)!==value)item.node.style.setProperty(name,value);}
 function sample(item,scroll,calculate){
  if(!item.valid)return null;
  const values=calculate({scroll,top:item.top,viewportHeight,mobile:viewportWidth<=800,order:item.order,kind:item.motionKind,focused:ownsFocus(item.target||item.node)});item.values=values;return values;
 }
 function writeTitle(item,values){write(item,{'--enter-x':pixels(values.x),'--enter-y':pixels(values.y),'--enter-progress':unit(values.progress),'--dot-x':pixels(values.dotX),'--dot-scale':unit(values.dotScale),'--dot-opacity':unit(values.dotOpacity)});}
 function writePart(item,values){write(item,{'--part-x':pixels(values.x),'--part-y':pixels(values.y),'--part-progress':unit(values.progress)});}
 function writeDecorations(scroll){
  if(heroMotion?.valid){
   const values=computeHeroProgress({scroll,top:heroMotion.top,height:heroMotion.height,viewportHeight});heroMotion.values=values;
   write(heroMotion,{'--hero-scroll':unit(values.progress),'--word-y-one':pixels(values.wordYOne),'--word-y-two':pixels(values.wordYTwo),'--hero-dot-x':pixels(values.dotX),'--hero-dot-scale':unit(values.dotScale),'--hero-dot-opacity':unit(values.dotOpacity)});
  }
  for(const item of titleMotions){if(!item.valid)continue;const values=computeTitleMotion({scroll,top:item.top,viewportHeight});item.values=values;write(item,{'--title-progress':unit(values.progress)});}
  for(const item of titleEntrances){const values=sample(item,scroll,computeScrollEntrance);if(values)writeTitle(item,values);}
  for(const item of parts){const values=sample(item,scroll,computePartMotion);if(values)writePart(item,values);}
  for(const item of marks){const values=sample(item,scroll,computeMarkMotion);if(values)write(item,{'--mark-x':pixels(values.x),'--mark-y':pixels(values.y),'--mark-phase':unit(values.phase)});}
 }
 function render(){
  pending=0;if(blocked())return;
  if(dirty)measure();const scroll=Math.max(0,Number(win.scrollY)||0);
  for(const item of tracks){
   if(!item.valid){item.node.removeAttribute('data-scene-active');continue;}
   const values=computeSceneProgress({scroll,top:item.top,height:item.height,figureHeight:item.figureHeight,stickyTop:item.stickyTop,naturalFlow:item.naturalFlow});item.values=values;
   const near=item.top+item.height>=scroll-viewportHeight*.2&&item.top<=scroll+viewportHeight*1.2;if(near)item.node.setAttribute('data-scene-active','');else item.node.removeAttribute('data-scene-active');
   if(item.top+item.height<scroll-viewportHeight||item.top>scroll+2*viewportHeight)continue;
   write(item,{'--scene-progress':unit(values.progress),'--scene-approach':unit(values.approach),'--scene-depth':pixels(values.depth),'--scene-release':unit(values.release)});
  }
  writeDecorations(scroll);
 }
 function request(remeasure=false){if(remeasure)dirty=true;if(!blocked()&&!pending)pending=win.requestAnimationFrame(render);}
 function sync(){
  if(disposed)return;
  if(!active()){cancelFrame();restoreFields();doc.body.removeAttribute('data-scene-ready');return;}
  doc.body.setAttribute('data-scene-ready','');if(blocked()){cancelFrame();clearHints();}else request();
 }
 function cleanupLightbox({restoreFocus=true}={}){
  const prior=opener;opener=null;view=null;content?.replaceChildren();if(title)title.textContent='';originalLink?.removeAttribute('href');
  if(previousOverflow!==null){doc.body.style.overflow=previousOverflow;previousOverflow=null;}
  if(restoreFocus)focus(prior);request();
 }
 function closeLightbox({restoreFocus=true}={}){
  closeShouldReturnFocus=restoreFocus;if(dialog?.open){try{dialog.close();}catch{dialog.removeAttribute('open');}}
  cleanupLightbox({restoreFocus});closeShouldReturnFocus=true;
 }
 function openScreenshot(id,index,trigger){
  const item=project(id),shot=item?.screenshots?.[index];
  if(disposed||!shot||!dialog||!content||!title||!originalLink||typeof dialog.showModal!=='function'||typeof dialog.close!=='function')return false;
  const alreadyOpen=dialog.open;if(!alreadyOpen){opener=trigger||doc.activeElement;closeShouldReturnFocus=true;}
  const image=doc.createElement('img');image.className='original-image';image.src=shot.fullSrc||shot.src;image.alt=shot.alt||item.name;image.width=shot.fullWidth||shot.width;image.height=shot.fullHeight||shot.height;image.decoding='async';
  if(Number(shot.fullWidth||shot.width)>0&&Number(shot.fullHeight||shot.height)/Number(shot.fullWidth||shot.width)>1.5)image.setAttribute('data-tall-original','');
  title.textContent=item.name+' · '+shot.caption;if(!title.id)title.id='lightbox-title';dialog.setAttribute('aria-labelledby',title.id);content.replaceChildren(image);originalLink.href=shot.fullSrc||shot.src;originalLink.textContent=label('openImage');if(closeButton)closeButton.textContent=label('close');
  view={id,index};
  try{if(!alreadyOpen)dialog.showModal();dialog.scrollTop=0;if(previousOverflow===null){previousOverflow=doc.body.style.overflow;doc.body.style.overflow='hidden';}cancelFrame();clearHints();focus(title);return true;}
  catch{cleanupLightbox({restoreFocus:false});return false;}
 }
 listen(win,'scroll',()=>request(),{passive:true});listen(win,'resize',()=>request(true),{passive:true});listen(win,'load',()=>request(true));
 listen(win,'hashchange',()=>{revealCurrentHash();syncCaptureNavigation();});
 for(const panel of gameDisclosures)listen(panel,'toggle',()=>{if(!panel.open){const summary=panel.querySelector('summary'),focused=doc.activeElement;if(summary&&focused&&panel.contains(focused)&&!summary.contains(focused))focus(summary);}request(true);});
 listen(doc,'focusin',event=>{if(event.target?.closest?.('.language-nav a'))prepareLanguageLinks();if(!blocked()){for(const item of titleEntrances)if(ownsFocus(item.target,event.target)){item.values=computeScrollEntrance({focused:true});writeTitle(item,item.values);}for(const item of parts)if(ownsFocus(item.target,event.target)){item.values=computePartMotion({focused:true,kind:item.motionKind});writePart(item,item.values);}}request();});listen(doc,'focusout',()=>request());
 listen(doc,'pointerdown',event=>{if(event.target?.closest?.('.language-nav a'))prepareLanguageLinks();});
 listen(doc,'visibilitychange',()=>{if(doc.hidden){cancelFrame();clearHints();restore(decorations);}else request(true);});
 listen(win,'pagehide',event=>{pageHidden=true;cancelFrame();clearHints();restore(decorations);closeLightbox({restoreFocus:false});if(!event.persisted)api.dispose();});
 listen(win,'pageshow',()=>{pageHidden=false;request(true);});
 listen(reduced,'change',()=>{dirty=true;sync();});
 listen(doc,'click',event=>{
  if(event.target?.closest?.('.language-nav a'))prepareLanguageLinks();
  if(!ordinaryClick(event))return;const target=event.target?.closest?.('a,button');if(!target)return;
  revealLocalAnchor(target);
  if(target.matches('[data-lightbox-close]')){event.preventDefault();closeLightbox();return;}
  if(target.matches('[data-shot-open]')&&openScreenshot(target.dataset.shotOpen,Number(target.dataset.shotIndex),target))event.preventDefault();
 });
 listen(dialog,'cancel',event=>{event.preventDefault();closeLightbox();});
 listen(dialog,'close',()=>{if(view||previousOverflow!==null)cleanupLightbox({restoreFocus:closeShouldReturnFocus});});
 listen(dialog,'click',event=>{if(event.target!==dialog)return;const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)closeLightbox();});
 if(typeof win.MutationObserver==='function'){
  mutationObserver=new win.MutationObserver(entries=>{if(entries.some(entry=>entry.target===doc.documentElement))dirty=true;if(dialog?.open){cancelFrame();clearHints();}else request();});
  mutationObserver.observe(doc.documentElement,{attributes:true,attributeFilter:['lang','dir']});if(dialog)mutationObserver.observe(dialog,{attributes:true,attributeFilter:['open']});
 }
 if(closeButton)closeButton.textContent=label('close');
 const state=item=>({id:item.id,valid:item.valid,top:item.top,height:item.height,...(item.motionKind?{kind:item.motionKind}:{}),...item.values});
 const api={
  refresh(){request(true);},prepareLanguageLinks,openScreenshot,closeLightbox,
  getState:()=>({active:active(),disposed,pending:!!pending,measurements,viewportHeight,viewportWidth,localeContext,lightbox:view?{...view}:null,scenes:tracks.map(item=>({...state(item),figureHeight:item.figureHeight,stickyTop:item.stickyTop,naturalFlow:item.naturalFlow})),heroMotion:heroMotion?state(heroMotion):null,titleMotions:titleMotions.map(state),scrollMotion:{titles:titleEntrances.map(state),parts:parts.map(state),marks:marks.map(state)}}),
  dispose(){if(disposed)return;disposed=true;cancelFrame();closeLightbox({restoreFocus:false});mutationObserver?.disconnect();for(const remove of listeners)remove();restoreFields({restoreHints:true});for(const item of localeLinks)item.node.setAttribute('href',item.original);for(const item of captureNavigation){if(item.original===null)item.node.removeAttribute('aria-current');else item.node.setAttribute('aria-current',item.original);}if(originalReady===null)doc.body.removeAttribute('data-scene-ready');else doc.body.setAttribute('data-scene-ready',originalReady);mounts.delete(doc);}
 };
 mounts.set(doc,api);revealCurrentHash();syncCaptureNavigation();sync();
 if(doc.fonts?.ready)Promise.resolve(doc.fonts.ready).then(()=>{if(!disposed)request(true);}).catch(()=>{});return api;
}

if (typeof document !== 'undefined' && document.querySelector('[data-portfolio49]')) {
 const oldHost = 'wonderself-immersive.smadja99.chatgpt.site';
 if (window.location.hostname === oldHost) {
  const route = {en: '', fr: 'fr.html', he: 'he.html'}[document.documentElement.lang] || '';
  const address = new URL(route, 'https://wonderself.github.io/demos/portfolio/');
  address.search = window.location.search;
  address.hash = window.location.hash;
  window.location.replace(address.href);
 } else {
  mountPortfolio49();
 }
}
