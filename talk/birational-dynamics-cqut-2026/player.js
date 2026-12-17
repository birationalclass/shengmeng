(() => {
'use strict';
const {pages}=window.cqData, $=s=>document.querySelector(s),N=pages.length;
const chapter=[['开场','Opening'],['轨道与极化','Orbits'],['奇点与提升','Singularities'],['小模型的构造','Construction'],['等变极小模型纲领','Equivariant MMP']];
const start=new URL(location.href);
let lang=+(start.searchParams.get('lang')==='en'),i=0,k=0,clean=null,touch=null;
const tr=(z,e)=>lang?e:z, pick=x=>Array.isArray(x)?x[lang]:x;
const roman=['','I','II','III','IV'],pad=x=>('0'+x).slice(-2);
const math=(s,displayMode=false)=>katex.renderToString(s,{displayMode,output:'htmlAndMathml',throwOnError:true,strict:'error',trust:false});
const inline=t=>t.replace(/\$([^$]+)\$/g,(_,x)=>math(x));
const label=(sel,text)=>{let el=$(sel);el.title=text;el.setAttribute('aria-label',text)};
const menu=$('#contents'),page=$('#page');

let system=start.searchParams.get('map')==='power'?'power':'basilica';
const names={
 def:['定义','Definition'],prop:['命题','Proposition'],thm:['定理','Theorem'],lemma:['引理','Lemma'],
 main:['主定理','Main theorem'],fact:['事实','Fact'],proof:['证明','Proof'],example:['例','Example'],
 choice:['选取','Choice'],formula:['公式','Formula'],counter:['反例','Counterexample'],
 question:['问题','Question'],remark:['备注','Remark']};
const progressive=new Set(['kummer','model','pullback','discrepancy','average','error','canonical','cartier','program']);
function cards(st){
 if(progressive.has(pages[i].id))return c=>card(c,c===st.cards[0]);
 const all=[...st.cards,...(st.side||[])];
 const score=c=>(pages[i].id==='polarized'&&c.style==='gold')?15:c.style==='bare'||c.style==='white'||c.style==='red'||['question','remark'].includes(c.type)?-1:({main:12,thm:11,lemma:9,prop:8,def:7,formula:6,example:5,fact:4,proof:3,choice:2}[c.type]||0);
 const focus=all.filter(c=>score(c)>=0).reduce((a,c)=>!a||score(c)>score(a)?c:a,null);
 return c=>card(c,c===focus);
}
function card(c,primary){
 const who=pick(c.ref);
 const bare=c.style==='bare';
 const plate=!bare&&c.style!=='red';
 const gold=plate&&(c.type==='main'||(pages[i].id==='polarized'&&c.style==='gold'));
 const skin=bare?'bare':plate?(primary?('midnight'+(gold?' gilt':'')):'glass'):c.style;
 const tag=plate||bare?'section':'fieldset', head=plate||bare?'div':'legend';
 return '<'+tag+' class="statement '+skin+'" data-type="'+c.type+'"><'+head+' class="caption"><span class="typ">'+(bare?'':pick(names[c.type]))+'</span><span class="subject">'+inline(pick(c.title))+'</span>'+(who?'<span class="citation">'+tr('（',' (')+who+tr('）',')')+'</span>':'')+'</'+head+'>'+(plate?'<div class="groove" aria-hidden="true"><i></i></div>':'')+
 (c.eq?'<div class="eq">'+math(c.eq.replace(/\\\\(?!\[)/g,'$&[.18em]'),true)+'</div>':'')+(pick(c.body)?'<p class="exp">'+inline(pick(c.body))+'</p>':'')+'</'+tag+'>'
}
const quiet=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const aliases={space:['closures',3],normalize:['node',4],recurrence:['cartier',1],graph:['cartier',2]};
function steps(p){
 return '<div class="ticks" role="group" aria-label="'+tr('演示步骤','Steps')+'">'+
 p.steps.map((st,j)=>'<button data-step="'+j+'" aria-pressed="'+(j===k)+'" aria-label="'+tr('第 '+(j+1)+' 步','Step '+(j+1))+'" title="'+(j+1)+' / '+p.steps.length+'"><i></i></button>').join('')+'</div>';
}
function tag(sel,text){
 const b=$(sel);let sp=b.querySelector('.navLabel');
 if(!sp){sp=document.createElement('span');sp.className='navLabel';b.appendChild(sp)}
 sp.textContent=text;
}
const glyphs=[
 '<ellipse cx="12" cy="12" rx="10.4" ry="5.6" transform="rotate(-33 12 12)"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="17.7" cy="5" r="1.8" fill="var(--paper)"/>',
 '<path d="M3 21C5 15 20 11.4 20 6.8C20 1 4 1 4 6.8S19 15 21 21"/><circle cx="12" cy="13" r="1.6" fill="currentColor"/>',
 '<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
 '<path d="M4 5h16L12 19ZM4 5l8 6 8-6M12 11v8"/>'+[[4,5],[20,5],[12,19]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="var(--paper)"/>`).join('')
];
const prefs=$('#themes'),gear=$('#settings'),theme=window.cqTheme;
function closePrefs(){prefs.hidden=true;gear.setAttribute('aria-expanded','false')}
function settingsPanel(){
 label('#settings',tr('设置 · 配色','Settings · Colors'));
 gear.setAttribute('aria-expanded',String(!prefs.hidden));
 prefs.innerHTML=`<h3>${tr('配色','Color theme')}</h3>`+Object.entries(theme.palettes).map(([id,p])=>
  `<button data-palette="${id}" aria-pressed="${id===theme.id}"><span class="swatch" style="background:${p.paper}" aria-hidden="true"><i style="background:${p.ink}"></i><i style="background:${p.accent}"></i><i style="background:${p.contrast}"></i></span>${pick(p.name)}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 12 5 5L20 6"/></svg></button>`
 ).join('');
}
gear.onclick=()=>{if(!prefs.hidden){closePrefs();return}prefs.hidden=false;settingsPanel()};
prefs.onclick=e=>{
 const key=e.target.closest('button')?.dataset.palette;if(!key)return;
 theme.apply(key,true);closePrefs();if(e.detail===0)gear.focus({preventScroll:true});else gear.blur();render(true)
};
let dismissOnPage=false;
document.addEventListener('pointerdown',e=>{
 dismissOnPage=!prefs.hidden&&page.contains(e.target);
 if(!e.target.closest('#themes,#settings'))closePrefs()
},true);
document.addEventListener('focusin',e=>{if(!e.target.closest('#themes,#settings'))closePrefs()});
function outline(){
 const bib=$('#bibliography');
 bib.textContent=tr('文献','References');bib.onclick=()=>{refs();bib.textContent=tr('目录','Outline');bib.onclick=()=>{outline();menu.scrollTop=0}};
 $('#archive').href=(location.protocol==='file:'?'https://birationalclass.github.io/shengmeng/talk/':'../')+'?category=academic&lang='+(lang?'en':'zh');
 $('#archive').textContent=tr('← 学术报告','← Research talks');
 $('#outline').innerHTML=chapter.map(([z,e],n)=>`<section><h3>${roman[n]} ${tr(z,e)}</h3>`+pages.map((p,j)=>p.ch===n?
 `<button data-slide="${j}" ${i===j?'aria-current="page"':''}><small>${pad(j+1)}</small><span>${pick(p.title)}</span><time>${pad(p.min)}′</time></button>`:'').join('')+'</section>').join('');
 $('#shortcuts').innerHTML=tr('分钟数为建议起始时间。翻页笔 PgUp / PgDn、方向键或空格逐步播放，1–4 跳章，R 重播，F 全屏，M 目录，L 切换语言。','Minutes indicate suggested start times. Page Up / Down, arrows or Space · 1–4 chapters · R replay · F fullscreen · M outline · L language.');
 label('#close',tr('关闭','Close'));
}
function openMenu(){closePrefs();outline();menu.showModal();$('#outline [aria-current]').scrollIntoView({block:'nearest'})}

// A page has one type scale per language and viewport. Only the first
// visit measures its builds. Subsequent steps reuse that scale verbatim.
const layoutCache=new WeakMap();
function stackMode(stage,st){
 if(stage.id==='mmp')return 'operation-list';
 if(progressive.has(stage.id))return 'successive';
 if(stage.id!=='orbits')return '';
 return st.view==='orbits'?(st.spot==null?'julia-row':'finite-rows'):'orbit-rows';
}
function bounds(){
 const a=$('.columns');if(!a)return;
 const stage=pages[i],live=stage.steps[k],probes=[];
 const desktop=!matchMedia('(max-width:760px),(max-aspect-ratio:1/1)').matches;
 const column=a.querySelector('article.stack');
 const key=[lang,theme.id,innerWidth,innerHeight,a.clientWidth,a.clientHeight,devicePixelRatio].join('/');
 const cached=layoutCache.get(stage);
 const ready=desktop&&cached?.key===key;
 a.style.setProperty('--air',ready?cached.air:1);
 a.classList.toggle('anchored',stage.steps.some((v,n)=>n>0&&v.cards[0]===stage.steps[n-1].cards[0]));
 a.style.setProperty('--fit',ready?cached.fit:1);
 if(desktop&&!ready){
   const width=column.getBoundingClientRect().width;
   const seen=new Set([live.cards,live.side]);
   for(const v of stage.steps){
     for(const group of [v.cards,v.side]){
       if(!group||seen.has(group))continue;
       seen.add(group);
       const aside=group===v.side;
       const probe=document.createElement(aside?'aside':'article');
       probe.className='stack measure-only '+stackMode(stage,v);
       probe.setAttribute('aria-hidden','true');
       probe.style.width=(aside?a.clientWidth*.968-width:width)+'px';
       probe.innerHTML=group.map(cards(v)).join('');
       a.append(probe);probes.push(probe);
     }
   }
 }
 const headings=[...a.querySelectorAll('.stack .statement:not(.bare) .caption')];
 function measure(){
   for(const heading of headings){
     heading.style.removeProperty('font-size');
     heading.classList.remove('flow');
   }
   const sizes=headings.map(h=>[h.clientWidth,h.scrollWidth,parseFloat(getComputedStyle(h).fontSize)]);
   headings.forEach((heading,n)=>{
     const [width,total,size]=sizes[n];
     if(!width||total<=width)return;
     const scale=(width-4)/total;
     // Never shrink the author's name separately. Move long references
     // together to the next line when a one-line heading would be too small.
     if(heading.parentElement.dataset.type!=='main')heading.classList.add('flow');
     else heading.style.fontSize=size*scale+'px';
   });
   for(const eq of a.querySelectorAll('.eq')){
    let t=eq.querySelector('.katex'); if(!t)continue;
    t.style.fontSize='';
    let ratio=(eq.clientWidth-4)/Math.max(t.offsetWidth,t.scrollWidth,1);
    if(ratio<1)t.style.fontSize=Math.floor(parseFloat(getComputedStyle(t).fontSize)*ratio*10)/10+'px';
   }
 }
 measure();
 if(a.clientWidth>0&&desktop&&!ready){
   // Budget vertical space across every build before the first one appears.
   // First use the space between rows, then fit type only if truly needed.
   const stacks=[...a.querySelectorAll('.stack')];
   const fits=()=>stacks.every(s=>s.offsetHeight+parseFloat(getComputedStyle(s).marginTop)<=a.clientHeight-2);
   const setSpace=x=>a.style.setProperty('--air',x);
   const setScale=x=>{a.style.setProperty('--fit',x);measure()};
   if(!fits()){
     setSpace(0);
     if(!fits()){
       let lo=.72,hi=1;
       for(let n=0;n<7;n++){
         const mid=(lo+hi)/2;setScale(mid);
         if(fits())lo=mid;else hi=mid;
       }
       setScale(lo);
     }
     let lo=0,hi=1;
     for(let n=0;n<5;n++){
       const mid=(lo+hi)/2;setSpace(mid);
       if(fits())lo=mid;else hi=mid;
     }
     setSpace(lo);
   }
   layoutCache.set(stage,{key,fit:a.style.getPropertyValue('--fit'),air:a.style.getPropertyValue('--air')});
 }
 for(const el of probes)el.remove();
}
function updateHash(){
 let u=new URL(location.href);u.searchParams.set('lang',lang?'en':'zh');u.hash=pages[i].id+(k?'/'+k:'');
 if(system!=='basilica')u.searchParams.set('map',system);else u.searchParams.delete('map');
 if(u.searchParams.has('theme'))u.searchParams.set('theme',theme.id);
 try{history.replaceState(null,'',u.href)}catch{}
}
function fullLabel(){
 const active=document.fullscreenElement||document.webkitFullscreenElement||document.body.classList.contains('wide');
 label('#full',active?tr('退出全屏 (F)','Exit fullscreen (F)'):tr('全屏 (F)','Fullscreen (F)'));
 $('#full path').setAttribute('d',active?'M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6':'M3 9V3h6M15 3h6v6M3 15v6h6m6 0h6v-6');
}
async function fullscreen(){
 let doc=document,el=doc.documentElement;
 try{
  if(doc.fullscreenElement||doc.webkitFullscreenElement)await (doc.exitFullscreen||doc.webkitExitFullscreen).call(doc);
  else await (el.requestFullscreen||el.webkitRequestFullscreen).call(el);
 }catch{document.body.classList.toggle('wide');window.scrollTo(0,0)}
 fullLabel();
}
function spotlight(st){
 const stack=page.querySelector('article.stack');
 if(!stack)return;
 if(pages[i].id==='mmp'){
   [...stack.children].forEach((card,n)=>{
     card.setAttribute('role','button');
     card.setAttribute('aria-pressed',String(n===st.spot));
     card.tabIndex=0;card.dataset.operation=n+1;
   });
 }
 const orbit=st.view==='freeOrbit';
 if(orbit){
   // The first four cards share their geometry in both directions.
   [...stack.children].slice(2).forEach(el=>el.setAttribute('aria-hidden',String(!!st.preview)));
 }
 if(!orbit&&stack.classList.contains('orbit-rows')){for(const card of stack.children)card.removeAttribute('aria-hidden')}
 if(!orbit&&st.spot==null)return;
 stack.classList.add('orbitCases');
 [...stack.children].forEach((card,index)=>{
   if(index===st.spot)card.setAttribute('aria-current','step');
   else card.removeAttribute('aria-current');
 });
}
// A slide owns one display area. Keep the active renderer when the drawing
// can advance in place. Unrelated drawings get one short, buffered handoff.
let finishHandoff=null;
function endHandoff(){finishHandoff?.();finishHandoff=null}
function plot(st,state,within,shrink=false){
 const host=page.querySelector('.board'),step=st.at??k;
 if(within&&clean?.kind===st.view&&clean.advance?.(step))return;
 const previous=within?clean:null;
 const layer=document.createElement('div');
 layer.className='plot-layer';
 if(previous)layer.dataset.continuing='true';
 host.prepend(layer);
 const fn=window.cqMotions[st.view];
 const options={step,lang,system,select:x=>{system=x;render()},goStep:j=>go(i,j),math,state};
 clean=fn?fn(layer,options):st.view==='join'?window.spaceView(layer,'join',step,!!lang,state):
    window.proofView(layer,st.view,step,!!lang,math,state);
 clean.kind=st.view;clean.layer=layer;
 if(!previous)return;
 const old=previous.layer;
 old.inert=true;old.setAttribute('aria-hidden','true');
 let raf,animation,show;
 const done=()=>{
   cancelAnimationFrame(raf);
   animation?.cancel();show?.cancel();previous();old.remove();
   layer.style.opacity='';layer.style.pointerEvents='';
   finishHandoff=null;
 };
 if(quiet()){done();return}
 finishHandoff=done;
 // Keep the outgoing layer fully drawn while the next canvas obtains a
 // backing store and renders its first frame. Never fade the entire board.
 layer.style.opacity='0';layer.style.pointerEvents='none';
 raf=requestAnimationFrame(()=>{raf=requestAnimationFrame(()=>{
   if(finishHandoff!==done)return;
   layer.style.pointerEvents='';layer.style.opacity='';
   if(shrink){
     animation=old.animate([{opacity:1},{opacity:.28,offset:.65},{transform:'translate(-29%,0%) scale(.12)',opacity:0}],
        {duration:740,easing:'cubic-bezier(.55,.03,.2,.94)',fill:'forwards'});
     show=layer.animate([{opacity:0},{opacity:1}],{duration:460,delay:290,fill:'backwards'});
   }else{
     old.style.background='var(--paper)';
     animation=old.animate([{opacity:1},{opacity:0}],{duration:215,easing:'ease-in-out',fill:'forwards'});
   }
   animation.onfinish=()=>{if(finishHandoff===done)done()};
 })});
}
// Keep the original layer and run its expansion backwards on retreat.
function fold(panel){
 const motion=panel.getAnimations().find(anim=>anim.animationName==='lecture-reveal');
 if(quiet()||!motion||!panel.getClientRects().length){panel.remove();return}
 panel.inert=true;
 panel.setAttribute('aria-hidden','true');
 motion.onfinish=()=>panel.remove();
 motion.playbackRate=-1.52;
 motion.play();
}
function theoremOverlay(st){
 const pane=page.querySelector('.columns');
 let panel=pane.querySelector('.lecture-popup');
 if(!st.popup){if(panel)fold(panel);return}
 if(panel?.inert&&panel._item===st.popup){
   const motion=panel.getAnimations().find(anim=>anim.animationName==='lecture-reveal');
   if(motion){
     panel.inert=false;panel.removeAttribute('aria-hidden');
     motion.onfinish=null;motion.playbackRate=1;motion.play();return
   }
 }
 panel?.remove();
 pane.insertAdjacentHTML('beforeend',card(st.popup,st.popup.style==='gold'));
 panel=pane.lastElementChild;
 panel._item=st.popup;
 panel.classList.add('lecture-popup','unfold');
 panel.setAttribute('role','note');
 panel.setAttribute('aria-label',pick(st.popup.title));
 if(pages[i].id!=='closures')return;
 const credit=panel.querySelector('.citation'),source=document.createElement('a');
 source.href='https://arxiv.org/pdf/1905.07021#page=21';
 source.target='_blank';source.rel='noopener';source.textContent=credit.textContent;
 source.title=tr('原文','Source');
 credit.replaceChildren(source);
}
function stepNotice(p,st){
 const name=st.popup?' · '+pick(st.popup.title):st.spot==null?'':' · '+pick(st.cards[st.spot].title);
 $('#live').textContent=(i+1)+'/'+N+' '+pick(p.title)+' '+(k+1)+'/'+p.steps.length+name;
 updateHash();
}
// A build changes only the slots whose content changed. The retained
// cards stay connected to their original parent, including on Page Up.
function buildColumns(p,st,previous,within){
 const entering=[];
 const keep=previous&&page.querySelector('.columns');
 if(!keep){
   page.innerHTML='<section class="scene"><header class="slideTitle"><h2>'+pick(p.title)+'</h2>'+steps(p)+'</header><div class="columns"><article class="stack"></article></div></section>';
 }else{
   for(const tick of page.querySelectorAll('.ticks button'))tick.setAttribute('aria-pressed',String(+tick.dataset.step===k));
 }
 const pane=page.querySelector('.columns'),stack=pane.querySelector('article.stack');
 const retainAside=st.side&&previous?.side&&st.side[0]===previous.side[0];
 pane.querySelectorAll(':scope > :not(article)').forEach(el=>{
   if(within&&el.classList.contains('board')||retainAside&&el.tagName==='ASIDE')return;
   el.remove();
 });
 pane.className='columns '+(st.side?'paired':'duet');
 stack.className='stack '+stackMode(p,st);
 const markup=cards(st);
 stack.querySelectorAll(':scope > [inert]').forEach(el=>el.remove());
 const old=[...stack.children];
 for(let n=0;n<old.length;n++){
   const el=old[n];
   if(st.cards[n]&&previous.cards[n]===st.cards[n]){
     el.removeAttribute('aria-current');continue;
   }
   el.remove();
 }
 st.cards.forEach((c,n)=>{
   if(old[n]?.isConnected)return;
   const template=document.createElement('template');
   template.innerHTML=markup(c);
   const el=template.content.firstElementChild;
   stack.insertBefore(el,stack.children[n]||null);
   entering.push({el,n,replaces:!!old[n]});
 });
 if(st.side){
   const side=retainAside?pane.querySelector('aside'):document.createElement('aside');
   if(!retainAside){side.className='stack '+stackMode(p,st);pane.append(side)}
   while(side.children.length>st.side.length)side.lastElementChild.remove();
   st.side.forEach((c,n)=>{
     if(retainAside&&c===previous.side[n])return;
     const tmp=document.createElement('template');tmp.innerHTML=markup(c);
     const el=tmp.content.firstElementChild;
     if(side.children[n])side.children[n].replaceWith(el);else side.append(el);
     if(retainAside&&progressive.has(p.id))entering.push({el,n,replaces:false});
   });
 }
 else if(st.view&&!within)pane.insertAdjacentHTML('beforeend','<figure class="board" aria-label="'+pick(p.title)+'"></figure>');
 spotlight(st);bounds();
 return entering;
}
function render(preserve=false){
 endHandoff();
 const here=pages[i],next=here.steps[k],prior=page.dataset.scene===here.id?here.steps[+page.dataset.step]:null;
 // Keep the very same card nodes during a comparison. Switching from the
 // six iterates to the closure also leaves the live canvas and seed intact.
 if(!preserve&&prior!==next&&prior?.cards===next.cards&&prior.view===next.view&&(next.view==='freeOrbit'||next.spot!=null||next.popup||prior.popup)){
   page.dataset.step=k;
   for(const tick of page.querySelectorAll('[data-step]'))tick.setAttribute('aria-pressed',String(+tick.dataset.step===k));
   if(next.popup||prior.popup)theoremOverlay(next);
   else spotlight(next);
   if(next.view==='orbits'||next.view==='mmp'||next.view==='freeOrbit')plot(next,null,true);
   stepNotice(here,next);
   return;
 }
 const within=!!(!preserve&&prior&&prior!==next&&prior.view&&next.view&&clean?.layer);
 const state=preserve===true?clean?.snapshot?.():null;
 const shrink=within&&here.id==='cartier'&&Number(page.dataset.step)===1&&k===2;
 if(!within){clean?.();clean=null}
 const p=pages[i], st=p.steps[k],last=i===N-1,en=!!lang;
 document.documentElement.lang=tr('zh-Hans','en');
 document.title=pick(p.title)+' · '+tr('孟晟 · 重庆理工大学','Sheng Meng · CQUT');
 page.dataset.scene=p.id;page.dataset.step=k;
 if(!prior||preserve){
 $('#stage').classList.toggle('closingMode',last);
 $('#stage').classList.toggle('coverMode',i===0);if(!i)closePrefs();
 tag('#listBtn',tr('目录','Outline'));
 settingsPanel();label('#listBtn',tr('报告目录 (M)','Outline (M)'));
 label('#lang',tr('Switch to English (L)','切换为中文 (L)'));fullLabel();
 $('#chapters').innerHTML=chapter.slice(1).map((x,j)=>`<button data-slide="${pages.findIndex(q=>q.ch===j+1)}" aria-label="${pick(x)}" title="${pick(x)} (${j+1})" ${p.ch===j+1?'aria-current="true"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${glyphs[j]}</svg><span>${pick(x)}</span></button>`).join('');
 $('#chapters').setAttribute('aria-label',tr('章节','Chapters'));
 const folio=$('#folio');
 folio.hidden=!i||last;
 folio.firstElementChild.textContent=String(i+1);
 folio.setAttribute('aria-label',tr('第 '+(i+1)+' 页','Page '+(i+1)));
 folio.style.setProperty('--read',((i+1)*86/N).toFixed(2)+'%');

 }
 if(last){
   page.innerHTML='<div class="last"><h1>'+tr('谢谢','Thank you')+'</h1><div id="traces" aria-hidden="true"></div><p>Q&amp;A</p></div>';
   clean=window.cqMotions.cover($('#traces'));
 }else if(!i){
   page.innerHTML='<section class="front"><h1>'+(lang?['Birational Geometry','for Complex Dynamics']:['复动力系统的','双有理几何']).map(line=>'<span class="title-line"><span class="title-depth" aria-hidden="true">'+line+'</span><span class="title-face">'+line+'</span></span>').join('')+'</h1><div id="traces"></div><div class="signature"><strong>'+tr('孟晟（华东师范大学）','Sheng Meng (ECNU)')+'</strong><div>'+tr('重庆理工大学','Chongqing University of Technology')+'</div><time>'+tr('2026 年 12 月 18 日','18 December 2026')+'</time></div></section>';
   clean=window.cqMotions.cover($('#traces'));
 }else{
   const retained=!preserve&&prior;
   const entering=buildColumns(p,st,retained,within);
   if(st.view)plot(st,state,within,shrink);
   if(!quiet()&&!preserve){
     for(const {el,n,replaces} of entering){
       if(st.view==='freeOrbit'&&n>1)continue;
       if(retained&&!replaces){
         // Inline content enters in place. Only floating overlays unfold.
         el.animate([{opacity:0},{opacity:1}],{duration:275,easing:'ease-out'});
       }else if(replaces){
         // A changed slot never blanks out the rest of the column.
         el.animate([{opacity:.78},{opacity:1}],{duration:205,easing:'ease-out'});
       }else{
         el.animate([{opacity:0},{opacity:1}],
          {duration:320,delay:n*40,fill:'backwards',easing:'ease-out'});
       }
     }
   }
 }
 if(st.popup)theoremOverlay(st);
 stepNotice(p,st);if(preserve!==true)window.scrollTo(0,0);
}
function load(){
 let [id,n]=location.hash.slice(1).split('/');
 if(Object.hasOwn(aliases,id))[id,n]=aliases[id];
 i=Math.max(0,pages.findIndex(x=>x.id===id));
 k=Math.max(0,Math.min(pages[i].steps.length-1,parseInt(n,10)||0));render()
}
function go(j,step=0){if(menu.open)menu.close();if(j<0||j>=N)return;i=j;k=step;render()}
function move(d){if(k+d<0){if(i>0)go(i-1,pages[i-1].steps.length-1)}
 else if(k+d<pages[i].steps.length)go(i,k+d);else if(i+1<N)go(i+1)}
function refs(){
 outline();
 const links=[
 [tr('张德祺 · 2002','D.-Q. Zhang · 2002'),'Kummer surface','https://arxiv.org/abs/math/0210021'],
 ['Broustet–Höring · 2014','Singularities of varieties admitting an endomorphism','https://arxiv.org/abs/1210.6254'],
 ['Fatou–Julia · 1918–1920','Repelling cycles','https://legacy-www.math.harvard.edu/archive/118r_spring_05/docs/milnor.pdf#page=69'],
 [tr('谢俊逸 · 2025','J. Xie · 2025'),tr('轨道闭包的不可约性','Irreducible orbit closures'),'https://arxiv.org/pdf/1905.07021#page=21'],
 ['Hacon–Xu · 2013','Existence of log canonical closures','https://arxiv.org/abs/1105.1169'],
 ['Fakhruddin · 2003','Questions on self maps of algebraic varieties','https://arxiv.org/abs/math/0212208'],

 ['de Fernex–Hacon · 2009','Singularities on normal varieties','https://arxiv.org/abs/0805.1767'],
 ['Yoshikawa · 2022','Singularities of non-ℚ-Gorenstein varieties admitting a polarized endomorphism','https://academic.oup.com/imrn/article-abstract/2022/13/10095/6135015'],
 [tr('孟晟–张德祺 · 2018','Meng–Zhang · 2018'),'Building blocks of polarized endomorphisms','https://arxiv.org/abs/1606.01345'],
 [tr('孟晟–张德祺 · 2020','Meng–Zhang · 2020'),'Semi-group structure of all endomorphisms','https://arxiv.org/pdf/1806.05828#page=2'],
 [tr('孟晟–张德祺 · 2022','Meng–Zhang · 2022'),'Kawaguchi–Silverman conjecture for certain surjective endomorphisms','https://ems.press/content/serial-article-files/29291?nt=1#page=19'],
 [tr('Hashizume–胡正宇 · 2020','Hashizume–Hu · 2020'),'On minimal model theory for log abundant lc pairs','https://arxiv.org/pdf/1906.00769#page=3'],
 [tr('新加坡国立大学 · 2026.11.19','National University of Singapore · 19 Nov 2026'),'Birational Geometry for Complex Dynamics','https://birationalclass.github.io/shengmeng/talk/equivariant-lc-models-nus-2026/']];
 $('#outline').innerHTML=links.map(([a,t,u])=>`<section><h3>${a}</h3><a href="${u}" rel="noopener" target="_blank">${t} ↗</a></section>`).join('');
 $('#shortcuts').textContent=tr('等变 lc 小模型是陈俊杰与孟晟正在进行的合作研究。','The equivariant lc small model is work in progress with J. Chen.');
 if(!menu.open)menu.showModal();menu.scrollTop=0;
}
$('#lang').onclick=()=>{lang=1-lang;render(true)};
$('#full').onclick=fullscreen;$('#listBtn').onclick=openMenu;
$('#close').onclick=()=>menu.close();menu.onclick=e=>{if(e.target===menu)menu.close()};
document.addEventListener('click',e=>{
 const map=e.target.closest('[data-system]')?.dataset.system;
 if(map){if(map!==system){system=map;render()}return}
 let t=e.target.closest('[data-slide],[data-step]');if(t){if(t.dataset.slide!=null)go(+t.dataset.slide);else go(i,+t.dataset.step)}});
document.addEventListener('pointerdown',e=>{const t=e.target.closest('button,a');if(t)delete t.dataset.focused},true);
document.addEventListener('keydown',e=>{
 const operation=e.target.closest('[data-operation]');
 if(operation&&!menu.open&&(e.key==='Enter'||e.key===' ')){
   e.preventDefault();if(!e.repeat)operation.click();return
 }
 if(e.key==='Tab')document.addEventListener('focusin',e=>{if(e.target.dataset)e.target.dataset.focused='key'},{once:true});
 if(e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented||e.target.closest('textarea'))return;
 if(e.target.closest('input,select')&&!['l','m','f','r'].includes(e.key.toLowerCase()))return;
 let key=e.key.toLowerCase();
 if(!prefs.hidden&&['pageup','pagedown'].includes(key))closePrefs();
 if(!prefs.hidden){
  if(key==='escape'){e.preventDefault();closePrefs();gear.focus()}
  if(key!=='tab'&&key!==' '&&key!=='enter')e.preventDefault();
  return;
 }
 if(menu.open){if(key==='m')menu.close();return}
 if((key==='enter'||key===' ')&&e.target.closest('button,a')&&e.target.dataset.focused==='key'&&e.target.closest('.board'))return;
 const action={backspace:()=>move(-1),browserback:()=>move(-1),browserforward:()=>move(1),mediatrackprevious:()=>move(-1),mediatracknext:()=>move(1),arrowleft:()=>move(-1),arrowup:()=>move(-1),pageup:()=>move(-1),arrowright:()=>move(1),arrowdown:()=>move(1),pagedown:()=>move(1),' ':()=>move(1),enter:()=>move(1),home:()=>go(0),end:()=>go(N-1),f:fullscreen,r:render,m:openMenu,l:$('#lang').onclick};
 if((key==='enter'||key===' ')&&e.target.closest('button,a')&&e.target.dataset.focused==='key')return;
 if(/^[1-4]$/.test(key))go(pages.findIndex(p=>p.ch===+key));
 else if(Object.hasOwn(action,key)){e.preventDefault();if(!e.repeat)action[key]()}
});
let wheelTime=-Infinity,wheelDirection=0,wheelTravel=0,wheelUsed=false;
document.addEventListener('wheel',e=>{
 if(!prefs.hidden||menu.open||e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||e.buttons||
    !e.deltaY||Math.abs(e.deltaX)>=Math.abs(e.deltaY))return;
 const now=performance.now(),direction=Math.sign(e.deltaY);
 if(now-wheelTime>180||direction!==wheelDirection){
  wheelTravel=0;wheelUsed=false;
 }
 wheelTime=now;wheelDirection=direction;
 // When a portrait page overflows, let the reader scroll to the edge first.
 const doc=document.scrollingElement;
 if(doc&&doc.scrollHeight>doc.clientHeight+2&&
    (direction<0?doc.scrollTop>1:doc.scrollTop+doc.clientHeight<doc.scrollHeight-1)){
  wheelUsed=true;return;
 }
 if(e.cancelable)e.preventDefault();
 if(wheelUsed)return;
 wheelTravel+=Math.abs(e.deltaY)*(e.deltaMode===1?40:e.deltaMode===2?innerHeight:1);
 if(wheelTravel<35)return;
 wheelUsed=true;
 move(direction);
},{passive:false});
page.addEventListener('click',e=>{
 const operation=e.target.closest('[data-operation]');
 if(operation&&!menu.open&&!window.getSelection()?.toString()){
   e.stopPropagation();
   if(+operation.dataset.operation===k)clean?.replay?.();
   else go(i,+operation.dataset.operation);
   return;
 }
 if(e.target.closest('button,a,.board,select,input')||window.getSelection()?.toString()||menu.open)return;
 if(dismissOnPage){dismissOnPage=false;return}
 if(e.clientX<innerWidth*.14&&i)move(-1);else if(i<N-1)move(1)
});
page.addEventListener('touchstart',e=>{touch=e.target.closest('.board,button,a,[data-operation]')||e.touches.length!==1?null:e.touches[0]},{passive:true});
page.addEventListener('touchend',e=>{if(!touch)return;let dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;touch=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.6)move(dx<0?1:-1)},{passive:true});
window.addEventListener('hashchange',load);document.addEventListener('fullscreenchange',fullLabel);
window.addEventListener('resize',bounds);function refreshMetrics(){
 for(const stage of pages)layoutCache.delete(stage);
 bounds();
}
document.fonts.addEventListener('loadingdone',refreshMetrics);load();document.fonts.ready.then(refreshMetrics);
})();
