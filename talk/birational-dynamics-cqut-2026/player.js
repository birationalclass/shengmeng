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
const titleText=p=>pick(p.title).replaceAll('$','');
const label=(sel,text)=>{let el=$(sel);el.title=text;el.setAttribute('aria-label',text)};
const menu=$('#contents'),page=$('#page');

let system=start.searchParams.get('map')==='power'?'power':'basilica';
const names={
 def:['定义','Definition'],prop:['命题','Proposition'],thm:['定理','Theorem'],lemma:['引理','Lemma'],
 main:['主定理','Main theorem'],fact:['事实','Fact'],proof:['证明','Proof'],example:['例','Example'],
 choice:['选取','Choice'],formula:['公式','Formula'],counter:['反例','Counterexample'],
 question:['问题','Question'],remark:['备注','Remark']};
const progressive=new Set(['kummer','model','pullback','discrepancy','average','error','canonical','cartier','program','torsion']);
function cards(st){
 if(progressive.has(pages[i].id))return c=>card(c,c===st.cards[0]&&c.style!=='white');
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
 return '<'+tag+' class="statement '+skin+'" data-type="'+c.type+'"><'+head+' class="caption"><span class="typ">'+(bare||c.type==='topic'?'':pick(names[c.type]))+'</span><span class="subject">'+inline(pick(c.title))+'</span>'+(who?'<span class="citation">'+tr('（',' (')+who+tr('）',')')+'</span>':'')+'</'+head+'>'+(plate?'<div class="groove" aria-hidden="true"><i></i></div>':'')+
 (c.lead?'<p class="exp lead">'+inline(pick(c.lead))+'</p>':'')+
 (c.eq?'<div class="eq">'+math(pick(c.eq).replace(/\\\\(?!\[)/g,'$&[.18em]'),true)+'</div>':'')+(pick(c.body)?'<p class="exp">'+inline(pick(c.body))+'</p>':'')+'</'+tag+'>'
}
const quiet=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const aliases={space:['closures',2],normalize:['node',4],recurrence:['cartier',1],graph:['cartier',2]};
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
const prefs=$('#preferences'),gear=$('#settings'),theme=window.cqTheme;
function closePrefs(){prefs.hidden=true;gear.setAttribute('aria-expanded','false')}
const clickKey='cqut-2026-click-next';
let clickNext=true;
try{clickNext=localStorage.getItem(clickKey)!=='off'}catch{}
const switchBtn=document.createElement('button');
switchBtn.type='button';switchBtn.id='clickNext';switchBtn.setAttribute('role','switch');
switchBtn.innerHTML='<span></span><i aria-hidden="true"></i>';
prefs.append(switchBtn);
function settingsPanel(){
 const title=tr('设置','Settings');
 label('#settings',title);
 prefs.setAttribute('aria-label',title);
 gear.setAttribute('aria-expanded',String(!prefs.hidden));
 switchBtn.firstElementChild.textContent=tr('单击进入下一步','Click to advance');
 switchBtn.setAttribute('aria-checked',String(clickNext));
}
gear.onclick=e=>{
 if(!prefs.hidden){closePrefs();return}
 prefs.hidden=false;settingsPanel();
 if(!e.detail)switchBtn.focus({preventScroll:true});
};
switchBtn.onclick=()=>{
 clickNext=!clickNext;
 try{localStorage.setItem(clickKey,clickNext?'on':'off')}catch{}
 switchBtn.setAttribute('aria-checked',String(clickNext));
};
let dismissOnPage=false,press=null;
document.addEventListener('pointerdown',e=>{
 dismissOnPage=!prefs.hidden&&page.contains(e.target);
 press=page.contains(e.target)&&e.isPrimary&&e.button===0?{id:e.pointerId,x:e.clientX,y:e.clientY}:null;
 if(!e.target.closest('#preferences,#settings'))closePrefs()
},true);
document.addEventListener('pointermove',e=>{
 if(press?.id===e.pointerId&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>7)press.dragged=true;
},true);
document.addEventListener('pointercancel',()=>{press=null},true);
document.addEventListener('focusin',e=>{if(!e.target.closest('#preferences,#settings'))closePrefs()});
function outline(){
 const bib=$('#bibliography');
 bib.textContent=tr('文献','References');bib.onclick=()=>{refs();bib.textContent=tr('目录','Outline');bib.onclick=()=>{outline();menu.scrollTop=0}};
 $('#archive').href=(location.protocol==='file:'?'https://birationalclass.github.io/shengmeng/talk/':'../')+'?category=academic&lang='+(lang?'en':'zh');
 $('#archive').textContent=tr('← 学术报告','← Research talks');
 $('#outline').innerHTML=chapter.map(([z,e],n)=>`<section><h3>${roman[n]} ${tr(z,e)}</h3>`+pages.map((p,j)=>p.ch===n?
 `<button data-slide="${j}" ${i===j?'aria-current="page"':''}><small>${pad(j+1)}</small><span>${inline(pick(p.title))}</span><time>${pad(p.min)}′</time></button>`:'').join('')+'</section>').join('');
 $('#shortcuts').innerHTML=tr('分钟数为建议起始时间。翻页笔 PgUp / PgDn、方向键或空格逐步播放，1–4 跳章，R 重播，F 全屏，M 目录，L 切换语言。','Minutes indicate suggested start times. Page Up / Down, arrows or Space · 1–4 chapters · R replay · F fullscreen · M outline · L language.');
 label('#close',tr('关闭','Close'));
}
function openMenu(){closePrefs();outline();menu.showModal();$('#outline [aria-current]').scrollIntoView({block:'nearest'})}

// A page has one type scale per language and viewport. Only the first
// visit measures its builds. Subsequent steps reuse that scale verbatim.
const layoutCache=new WeakMap();
function stackMode(stage,st){
 if(stage.id==='mmp'||stage.id==='closures')return 'operation-list';
 if(progressive.has(stage.id))return 'successive';
 if(stage.id!=='orbits')return '';
 return st.view==='orbits'?'finite-rows':'orbit-rows';
}
function sideHeading(st){
 if(!st.setting)return '';
 return '<header class="theorem-setting"><strong>'+tr('设定','Setting')+'</strong><span>'+inline(pick(st.setting))+'</span></header>';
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
       probe.style.width=(aside?a.clientWidth*(stage.id==='discrepancy' ? .93 : .968)-width:width)+'px';
       probe.innerHTML=(aside?sideHeading(v):'')+group.map(cards(v)).join('');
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
 if(stage.id==='discrepancy'||stage.id==='average'||stage.id==='polarized')proofWires(a,stage.id,desktop);
}

// Anchor wires to the cards without sampling their animated transforms.
function proofWires(pane,id,desktop){
 const left=pane.querySelector('article'),right=pane.querySelector('aside'),prop=left.querySelector('[data-type=prop]');
 const panel=id==='polarized'&&pane.querySelector('.xie-result:not([inert])');
 const fact=panel&&left.querySelector('[data-type=fact]');
 const links=fact?[[panel,fact]]:id==='discrepancy'?[...(right?.querySelectorAll(':scope > .statement')||[])].map((to,n)=>[left.children[n],to]):
   prop?[[left.lastElementChild,prop]]:[];
 let svg=pane.querySelector('.proof-wires');
 if(!links.length){
   if(svg&&id==='polarized'&&!quiet()){
     if(!svg.hasAttribute('inert')){
       svg.setAttribute('inert','');
       svg.animate([{opacity:1},{opacity:0}],{duration:115,fill:'forwards'}).onfinish=()=>svg.remove();
     }
   }else svg?.remove();
   return;
 }
 if(svg?.hasAttribute('inert')){svg.remove();svg=null}
 const ns='http://www.w3.org/2000/svg';
 if(!svg){
   svg=document.createElementNS(ns,'svg');svg.classList.add('proof-wires');
   svg.setAttribute('aria-hidden','true');pane.appendChild(svg);
 }
 while(svg.children.length>links.length)svg.lastChild.remove();
 const box=pane.getBoundingClientRect();
 let floor=0;
 links.forEach(([from,to],index)=>{
   const a=from.getBoundingClientRect();
   const x=a.right-box.left,y=a.top-box.top+a.height*.5;
   let path,endX,endY,angle=0,px=x,py=y;
   if(id==='polarized'){
     // Position the theorem in the free space immediately below the square.
     // Offset geometry stays fixed throughout the entry transform.
     const b=to.getBoundingClientRect();
     if(desktop){
       const board=pane.querySelector('.board');
       const clearance=Math.max(0,pane.clientHeight-board.offsetHeight-from.offsetHeight-12);
       from.style.bottom=clearance+'px';
       px=from.offsetLeft;
       endX=b.right-box.left;
       const center=b.top-box.top+b.height*.54;
       py=Math.max(from.offsetTop+32,Math.min(center,from.offsetTop+from.offsetHeight-32));
       endY=Math.max(b.top-box.top+26,Math.min(py,b.bottom-box.top-30));
       angle=180;
       const mid=(px+endX+7)/2;
       path=['M',px,py,'C',mid,py,mid,endY,endX+7,endY];
     }else{
       from.style.removeProperty('bottom');
       px=endX=b.left-box.left+b.width/2;
       py=from.offsetTop;endY=b.bottom-box.top;
       angle=-90;path=['M',px,py,'V',endY+7];
     }
   }else if(id==='average'){
     const b=to.getBoundingClientRect();
     endX=b.right-box.left;endY=b.top-box.top+b.height*.5;
     const out=Math.max(x,endX)+(desktop?Math.min(39,box.width*.032):15);
     const r=Math.min(9,(out-endX)*.45);
     path=['M',x,y,'H',out-r,'Q',out,y,out,y-r,'V',endY+r,'Q',out,endY,out-r,endY,'H',endX+7];
     angle=180;
   }else if(desktop){
     to.style.removeProperty('--align-top');
     if(index===0)floor=to.offsetTop;
     const h=to.offsetHeight,top=Math.max(floor,y-h/2);
     to.style.setProperty('--align-top',(top-to.offsetTop)+'px');
     floor=top+h+parseFloat(getComputedStyle(right).rowGap);
     endX=right.getBoundingClientRect().left-box.left;endY=top+h/2;
     const mid=(x+endX)*.5;
     path=['M',x,y,'C',mid,y,mid,endY,endX-7,endY];
   }else{
     to.style.removeProperty('--align-top');
     px=endX=x-a.width/2;py=a.bottom-box.top;endY=to.offsetTop;
     angle=90;path=['M',px,py,'V',endY-7];
   }
   let line=svg.children[index];
   if(!line){
     line=document.createElementNS(ns,'g');
     line.innerHTML='<path/><circle class="pin" r="4.2"/><path class="tip" d="M0 0 -10 -4.3 -8 0 -10 4.3Z"/>';
     svg.appendChild(line);
     if(!quiet())line.animate([{opacity:0},{opacity:1}],{duration:230,delay:id==='polarized'?510:id==='average'?100:335,fill:'backwards'});
   }
   const [curve,pin,tip]=line.children;
   curve.setAttribute('d',path.join(' '));
   pin.setAttribute('cx',px);pin.setAttribute('cy',py);
   tip.setAttribute('transform','translate('+endX+','+endY+') rotate('+angle+')');
 });
}

function updateHash(){
 let u=new URL(location.href);u.searchParams.set('lang',lang?'en':'zh');u.hash=pages[i].id+(k?'/'+k:'');
 if(system!=='basilica')u.searchParams.set('map',system);else u.searchParams.delete('map');
 u.searchParams.delete('theme');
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
 if(pages[i].id==='mmp'||pages[i].id==='closures'){
   [...stack.children].forEach((card,n)=>{
     card.setAttribute('role','button');
     card.setAttribute('aria-pressed',String(n===st.spot));
     card.tabIndex=0;card.dataset.operation=n+1;
   });
 }
 const orbit=st.view==='freeOrbit';
 if(orbit){
   // Keep the moving orbit and card geometry fixed through classification.
   [...stack.children].forEach((el,n)=>el.setAttribute('aria-hidden',String(n>=st.visible)));
 }
 if(!orbit&&stack.classList.contains('orbit-rows')){for(const card of stack.children)card.removeAttribute('aria-hidden')}
 if(!orbit&&st.spot==null&&st.view!=='orbits')return;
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
 const options={step,lang,system,select:x=>{system=x;render()},goStep:selectStep,math,state};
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
 updateOverlay(pane,st);
 if(pages[i].id==='polarized')proofWires(pane,'polarized',getComputedStyle(pane).display==='grid');
}
function updateOverlay(pane,st){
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
 if(st.view!=='restrict')return;
 panel.classList.add('xie-result');
 const credit=panel.querySelector('.citation'),source=document.createElement('a');
 source.href='https://arxiv.org/pdf/1905.07021#page=21';
 source.target='_blank';source.rel='noopener';source.textContent=credit.textContent;
 source.title=tr('原文','Source');
 credit.replaceChildren(source);
}
function stepNotice(p,st){
 const name=st.popup?' · '+pick(st.popup.title):st.spot==null?'':' · '+pick(st.cards[st.spot].title);
 $('#live').textContent=(i+1)+'/'+N+' '+titleText(p)+' '+(k+1)+'/'+p.steps.length+name;
 updateHash();
}
// A build changes only the slots whose content changed. The retained
// cards stay connected to their original parent, including on Page Up.
function buildColumns(p,st,previous,within){
 const entering=[];
 const keep=previous&&page.querySelector('.columns');
 if(!keep){
   page.innerHTML='<section class="scene"><header class="slideTitle"><h2>'+inline(pick(p.title))+(st.assumption?'<span class="slide-assumption">'+inline(pick(st.assumption))+'</span>':'')+'</h2>'+steps(p)+'</header><div class="columns"><article class="stack"></article></div></section>';
 }else{
   for(const tick of page.querySelectorAll('.ticks button'))tick.setAttribute('aria-pressed',String(+tick.dataset.step===k));
   if(previous.assumption!==st.assumption){
     const heading=page.querySelector('.slideTitle h2');
     heading.querySelector('.slide-assumption')?.remove();
     if(st.assumption)heading.insertAdjacentHTML('beforeend','<span class="slide-assumption">'+inline(pick(st.assumption))+'</span>');
   }
 }
 const pane=page.querySelector('.columns'),stack=pane.querySelector('article.stack');
 const retainAside=st.side&&previous?.side&&st.side[0]===previous.side[0];
 pane.querySelectorAll(':scope > :not(article)').forEach(el=>{
   if(el.classList.contains('proof-wires')||within&&el.classList.contains('board')||retainAside&&el.tagName==='ASIDE')return;
   if(el.classList.contains('xie-result')&&!st.popup&&getComputedStyle(pane).display==='grid'){
     if(!el.inert)fold(el);
     return
   }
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
   if(!retainAside){
     side.className='stack '+stackMode(p,st);
     side.innerHTML=sideHeading(st);
     pane.append(side);
     if(st.setting){
       const heading=side.firstElementChild;
       heading.id='side-setting';
       side.setAttribute('aria-describedby',heading.id);
       if(previous&&!quiet())heading.animate([{opacity:0},{opacity:1}],{duration:240,easing:'ease-out'});
     }
   }
   const priorCards=[...side.querySelectorAll(':scope > .statement')];
   for(const el of priorCards.slice(st.side.length))el.remove();
   st.side.forEach((c,n)=>{
     if(retainAside&&c===previous.side[n])return;
     const tmp=document.createElement('template');tmp.innerHTML=markup(c);
     const el=tmp.content.firstElementChild;
     if(priorCards[n])priorCards[n].replaceWith(el);else side.append(el);
     if(p.id==='discrepancy'&&previous&&!quiet()){
       el.animate([{transform:'scale(.12,.08)',opacity:0},{transform:'scale(1.012)',opacity:1,offset:.76},{transform:'none',opacity:1}],{duration:495,easing:'cubic-bezier(.22,.68,.32,1)'});
     }else if(retainAside&&progressive.has(p.id))entering.push({el,n,replaces:false});
   });
 }
 else if(st.view&&!within)pane.insertAdjacentHTML('beforeend','<figure class="board" aria-label="'+titleText(p)+'"></figure>');
 spotlight(st);bounds();
 return entering;
}
// Only a slide change runs this sequence. The old drawing stays live
// until it leaves the screen; no snapshots or hidden pages are retained.
let departure=null,arrival=null;
function depart(){
 const stage=$('#stage'),motions=[];
 const split=page.querySelector('.scene')&&page.dataset.scene!=='model';
 const duration=split?280:185;
 const play=(el,side=0)=>{
   if(!el)return;
   const box=el.getBoundingClientRect();
   const dx=side<0?-box.right-12:side>0?innerWidth-box.left+12:0;
   const frames=side?
    [{opacity:1,transform:'translateX(0)'},{opacity:.76,offset:.36},{opacity:0,transform:'translateX('+dx+'px)'}]:
    [{opacity:1},{opacity:0}];
   motions.push(el.animate(frames,{duration,fill:'both',easing:side?'cubic-bezier(.37,0,.64,.84)':'ease-in'}));
 };
 stage.classList.add('turning');
 if(split){
   play(page.querySelector('.slideTitle'));
   const wires=page.querySelector('.proof-wires');
   if(wires)motions.push(wires.animate([{opacity:1},{opacity:0}],{duration:110,fill:'both',easing:'ease-out'}));
   play(page.querySelector('article.stack'),-1);
   for(const el of page.querySelectorAll('.columns > :is(.board,aside,.lecture-popup)'))play(el,1);
 }else play(page);
 let timer;
 const job=departure={cancel(){
   clearTimeout(timer);departure=null;
   stage.classList.remove('turning');
   for(const a of motions)a.cancel();
 }};
 function finish(){
   if(departure!==job)return;
   job.cancel();
   paint(false,true);
   arrival=page.animate([{opacity:.04},{opacity:1}],{duration:285,easing:'cubic-bezier(.19,.69,.31,1)'});
   arrival.onfinish=()=>{arrival=null};
 }
 motions[0].onfinish=finish;
 timer=setTimeout(finish,duration+155);
}
function render(preserve=false){
 const crossing=page.dataset.scene&&page.dataset.scene!==pages[i].id;
 const animated=crossing&&!preserve&&!quiet()&&!document.hidden&&typeof page.animate==='function';
 // A presenter can click ahead repeatedly. Render just the last target.
 if(departure){
   if(animated)return;
   departure.cancel();
 }
 if(arrival&&(crossing||preserve)){
   arrival.onfinish=null;arrival.cancel();arrival=null;
 }
 if(animated){endHandoff();depart();return}
 paint(preserve);
}
function paint(preserve=false,turn=false){
 endHandoff();
 const here=pages[i],next=here.steps[k],prior=page.dataset.scene===here.id?here.steps[+page.dataset.step]:null;
 // Keep the very same card nodes during a comparison. Switching from the
 // six iterates to the closure also leaves the live canvas and seed intact.
 if(!preserve&&prior!==next&&prior?.cards===next.cards&&prior.view===next.view&&(next.view==='freeOrbit'||next.view==='orbits'||next.spot!=null||next.popup||prior.popup)){
   page.dataset.step=k;
   for(const tick of page.querySelectorAll('[data-step]'))tick.setAttribute('aria-pressed',String(+tick.dataset.step===k));
   if(next.popup||prior.popup)theoremOverlay(next);
   if(next.view==='orbits'||(!next.popup&&!prior.popup))spotlight(next);
   // Overlay-only steps leave the commutative diagram in place.
   if(['orbits','mmp','freeOrbit','closures'].includes(next.view))plot(next,null,true);
   stepNotice(here,next);
   return;
 }
 const within=!!(!preserve&&prior&&prior!==next&&prior.view&&next.view&&clean?.layer);
 const state=preserve===true?clean?.snapshot?.():null;
 const shrink=within&&here.id==='cartier'&&Number(page.dataset.step)===1&&k===2;
 if(!within){clean?.();clean=null}
 const p=pages[i], st=p.steps[k],last=i===N-1,en=!!lang;
 document.documentElement.lang=tr('zh-Hans','en');
 document.title=titleText(p)+' · '+tr('孟晟 · 重庆理工大学','Sheng Meng · CQUT');
 page.dataset.scene=p.id;page.dataset.step=k;
 if(!prior||preserve){
 $('#stage').classList.toggle('closingMode',last);
 $('#stage').classList.toggle('coverMode',i===0);if(!i)closePrefs();
 tag('#listBtn',tr('目录','Outline'));
 settingsPanel();label('#listBtn',tr('报告目录 (M)','Outline (M)'));
 label('#lang',tr('Switch to English (L)','切换为中文 (L)'));fullLabel();
 const nav=$('#chapters');
 if(nav.dataset.language!==document.documentElement.lang){
   nav.dataset.language=document.documentElement.lang;
 $('#chapters').innerHTML=chapter.slice(1).map((x,j)=>`<button data-slide="${pages.findIndex(q=>q.ch===j+1)}" aria-label="${pick(x)}" title="${pick(x)} (${j+1})" ${p.ch===j+1?'aria-current="true"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${glyphs[j]}</svg><span>${pick(x)}</span></button>`).join('');
 $('#chapters').setAttribute('aria-label',tr('章节','Chapters'));
 }
 Array.from(nav.children).forEach((button,j)=>{
   if(p.ch===j+1)button.setAttribute('aria-current','true');
   else button.removeAttribute('aria-current');
 });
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
   if(!quiet()&&!preserve&&!turn){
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
// The outgoing controls still refer to their own slide until it has left.
function selectStep(step,replay=false){
 if(departure||page.dataset.scene!==pages[i].id||!pages[i].steps[step])return;
 if(step!==k)go(i,step);
 else if(replay)clean?.replay?.();
}
function move(d){if(k+d<0){if(i>0)go(i-1,pages[i-1].steps.length-1)}
 else if(k+d<pages[i].steps.length)go(i,k+d);else if(i+1<N)go(i+1)}
function refs(){
 outline();
 const links=[
 [tr('张德祺 · 2002','D.-Q. Zhang · 2002'),'Kummer surface','https://arxiv.org/abs/math/0210021'],
 ['Broustet–Höring · 2014','Singularities of varieties admitting an endomorphism','https://arxiv.org/abs/1210.6254'],
 ['Fatou–Julia · 1918–1920','Repelling cycles','https://legacy-www.math.harvard.edu/archive/118r_spring_05/docs/milnor.pdf#page=69'],
 [tr('谢俊逸 · 2025','J. Xie · 2025'),tr('轨道闭包的不可约性','Irreducible orbit closures'),'https://arxiv.org/pdf/1905.07021#page=21'],
 ['Hashizume · 2020','A class of singularity of arbitrary pairs and log canonicalizations','https://arxiv.org/pdf/1804.06326#page=27'],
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
 // #page also carries data-step while it animates out. Only navigation
 // buttons can request an explicit destination, never the slide container.
 const nav=e.target.closest('button[data-slide],.ticks button[data-step]');
 if(!nav)return;
 if(nav.dataset.slide!=null){go(+nav.dataset.slide);return}
 if(page.contains(nav))selectStep(+nav.dataset.step);
});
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
   selectStep(+operation.dataset.operation-1,true);
   return;
 }
 if(e.target.closest('button,a,.board,select,input')||window.getSelection()?.toString()||menu.open)return;
 if(dismissOnPage){dismissOnPage=false;return}
 if(!clickNext||press?.dragged||e.defaultPrevented||e.button!==0||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey)return;
 if(i<N-1)move(1)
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
