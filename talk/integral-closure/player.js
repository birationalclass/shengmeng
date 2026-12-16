(() => {
'use strict';
const $=sel=>document.querySelector(sel), pages=window.lesson, menu=$('#menu'),page=$('#page');
const chapters=['整元与整闭包','有限扩张','整性与整闭性','代数整数','曲线的整闭包'];
const starts=['integral','finite','subring','basis','cusp'].map(id=>pages.findIndex(p=>p.id===id));
const pause=pages.findIndex(p=>p.id==='pause');
const period=k=>k===pause?1:k>pause?2:0;
const times=['13:50 – 14:35','14:35 – 14:50','14:50 – 15:35'], names=['第一课时','课间','第二课时'];
const chapter=k=>starts.filter(a=>a<=k).length-1, count=k=>pages[k].steps.length||1;
const pad=n=>String(n).padStart(2,'0');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let ix=-1,step=0,graph=null,historyKey='',elapsed=[0,0,0],timeouts=0;
const math=(x,displayMode=false)=>katex.renderToString(x,{displayMode,strict:false,throwOnError:true});
const tex=text=>text.split('$').map((part,i)=>i%2?math(part):part).join('');
const icons=['Ⅰ','Ⅱ','Ⅲ','Ⅳ','Ⅴ'];
$('#chapters').innerHTML=chapters.map((name,n)=>'<button data-page="'+starts[n]+'"><span>'+icons[n]+'</span> '+name+'</button>').join('');
const outline=pages.map((p,i)=>{
 elapsed[period(i)]+=p.min;
 return '<button data-page="'+i+'"><span>'+pad(i+1)+'</span>'+p.title+'<small>'+(p.min||15)+' 分</small></button>';
});
if(elapsed[0]!==45||elapsed[2]!==45)throw Error('检查课时安排');
$('#outline').innerHTML=[0,2].map(n=>'<section><h3>'+names[n]+' <small>'+times[n]+' · 45 分</small></h3>'+outline.filter((_,i)=>period(i)===n).join('')+(n===0?outline[pause]:'')+'</section>').join('');
function toc(){
 if(menu.open){menu.close();return}
 menu.showModal();menu.querySelector('[aria-current="page"]').scrollIntoView({block:'nearest'});
}
$('#close').onclick=()=>menu.close();$('#toc').onclick=toc;
menu.addEventListener('click',e=>{if(e.target===menu){const r=menu.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)menu.close()}});
function cover(p){
 const br=p.id==='pause';
 page.innerHTML='<section class="cover"><div class="kicker">'+(br?'代数学 I　 ·　 整闭包与有限扩张':'华东师范大学　 ·　 代数学 I　 ·　 第 21 次课')+
 '</div><h1>'+p.title+'</h1><div class="en">'+(br?'Intermission':'Integral Closure and Finite Extensions')+'</div><canvas id="knot" aria-hidden="true"></canvas><div class="signature"></div><h2>'+(br?'下节课':'孟　晟')+'</h2><div class="info">'+(br?'整闭包的判别、二次整数环与曲线':'2026 年 12 月 17 日　 ·　 闵四教 221')+'</div></section>';
 graph=mountFrontispiece($('#knot'),br);
}
function slide(p){
 page.innerHTML='<section class="sheet"><div class="heading"><div><div class="kicker">'+p.ref.replace(/^(第一|第二)课时 · /,'')+'</div><h1>'+p.title+'</h1></div></div><div class="columns"><div class="figure"></div><article><div class="lead">'+tex(p.lead)+'</div>'+p.steps.map((line,j)=>{
   const [prose,equation]=line.split('§');
   return '<div class="proof"><i>'+pad(j+1)+'</i><div>'+tex(prose)+(equation?math(equation,true):'')+'</div></div>';
 }).join('')+'</article></div></section>';
 const host=$('.figure'),k=p.fig;
 host.classList.toggle('still',!['cusp','node','norm','lattice','powers','grid','stack','parity','cuspNormal','nodeNormal','values','compare'].includes(k));
 const mount=['cusp','node'].includes(k)?window.mountBranches:['norm','lattice'].includes(k)?window.mountLattice:['powers','grid','stack','parity'].includes(k)?window.mountMonomials:['cuspNormal','nodeNormal','values','compare'].includes(k)?window.mountCurves:window.mountDiagram;
 graph=mount(host,k,step);
}
function fit(){
 const a=$('article');if(!a)return;
 a.style.fontSize='';
 const base=parseFloat(getComputedStyle(a).fontSize);
 for(const e of a.querySelectorAll('.katex-display')){
  e.style.fontSize='';const box=e.firstElementChild;
  if(box.scrollWidth>e.clientWidth+1)e.style.fontSize=(e.clientWidth-3)/box.scrollWidth+'em';
 }
 if(!matchMedia('(max-width:760px) and (orientation:portrait)').matches){
  const h=$('.columns').clientHeight;
  for(let f=base;f>base*.68 && a.scrollHeight>h-2;){f*=.965;a.style.fontSize=f+'px'}
  alignProof(a,h);
 }
}
function alignProof(a,h){
 const end=a.querySelector('.proof.active')||a.lastElementChild;
 const shown=end.offsetTop+end.offsetHeight;
 const space=Math.max(0,h-shown);
 const shift=Math.min(space*.44,Math.max(0,h-a.offsetHeight)*.5+(a.offsetHeight-shown)*.34);
 a.style.setProperty('--lift',Math.max(0,Math.floor(shift))+'px');
}
function paint(i,s=0,replay=false){
 i=Math.min(pages.length-1,Math.max(0,i));
 const p=pages[i],newPage=ix!==i||replay;
 ix=i;step=Math.max(0,Math.min(s,count(ix)-1));
 const hash='#'+p.id+(step?'/'+(step+1):'');
 historyKey=hash;if(location.hash!==hash)history.replaceState(null,'',hash);
 if(newPage){
  graph?.destroy();graph=null;
  page.className=p.steps.length?'interior':'front';
  document.body.classList.toggle('intro',!p.steps.length);
  if(p.steps.length)slide(p);else cover(p);
  page.getAnimations().forEach(a=>a.cancel());
  if(!reduced.matches)page.animate([{opacity:.16},{opacity:1}],{duration:340,easing:'ease-out'});
  document.title=p.title+' · 整闭包与有限扩张 · 孟晟';
  window.scrollTo(0,0);
  for(const e of document.querySelectorAll('[data-page]')){
   const active=e.closest('nav')?+e.dataset.page===starts[chapter(ix)]&&ix!==pause:+e.dataset.page===ix;
   if(active)e.setAttribute('aria-current','page');else e.removeAttribute('aria-current');
  }
 }else graph?.update?.(step);
 page.querySelectorAll('.proof').forEach((e,j)=>{
  e.classList.toggle('show',j<=step);e.classList.toggle('active',j===step);e.setAttribute('aria-hidden',String(j>step));
 });
 fit();requestAnimationFrame(fit);
 if(newPage){const a=$('article');if(a)requestAnimationFrame(()=>requestAnimationFrame(()=>a.classList.add('settled')))}
 if(!newPage&&matchMedia('(max-width:760px) and (orientation:portrait)').matches){
  clearTimeout(timeouts);timeouts=setTimeout(()=>{const el=$('.proof.active');if(el&&el.getBoundingClientRect().bottom>innerHeight-18)el.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'})},100);
 }
}
function move(sign){
 if(step+sign>=count(ix)){if(ix+1<pages.length)paint(ix+1)}
 else if(step+sign<0){if(ix>0)paint(ix-1,count(ix-1)-1)}
 else paint(ix,step+sign);
}
function full(){
 if(document.fullscreenElement)document.exitFullscreen();
 else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{});
}
if(!document.fullscreenEnabled)$('#full').hidden=true;
$('#full').onclick=full;
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(b?.dataset.page!=null){if(menu.open)menu.close();paint(+b.dataset.page)}
});
let touch=null,ignoreUntil=0;
const control='button,a,input,select,[role="slider"],[role="button"],.figure:not(.still)';
page.addEventListener('touchstart',e=>{touch=e.target.closest(control)||e.touches.length!==1?null:e.touches[0]},{passive:true});
page.addEventListener('touchend',e=>{
 if(!touch)return;const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
 if(Math.abs(dx)>54&&Math.abs(dx)>1.6*Math.abs(dy)){ignoreUntil=Date.now()+500;move(dx<0?1:-1)}touch=null;
},{passive:true});
$('#stage').onclick=e=>{if(!e.target.closest(control)&&!e.target.closest('header')&&Date.now()>ignoreUntil&&!getSelection().toString())move(e.clientX<innerWidth*.22?-1:1)};
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented)return;
 const k=e.key.toLowerCase();
 if(k==='m'){toc();return}
 if(menu.open||e.target.closest('input,select,[contenteditable="true"]'))return;
 if(e.target.closest('.figure canvas,.figure [role="slider"]')&&['arrowleft','arrowright','arrowup','arrowdown','r','home','end'].includes(k))return;
 if(e.target.closest('button,a')&&e.target.matches(':focus-visible')&&['enter',' '].includes(k)&&e.target.matches(':focus')&&e.target.dataset.focused==='key')return;
 if(k==='tab'){document.addEventListener('focusin',ev=>ev.target.dataset.focused='key',{once:true});return}
 if(['arrowright','arrowdown','pagedown','enter',' '].includes(k))move(1);
 else if(['arrowleft','arrowup','pageup','backspace'].includes(k))move(-1);
 else if(k==='home')paint(0);else if(k==='end')paint(pages.length-1,2);
 else if(k==='r')paint(ix,0,true);else if(k==='f'||k==='f11')full();
 else if(k>='1'&&k<='5'&&k.length===1)paint(starts[+k-1]);else return;e.preventDefault();
});
document.addEventListener('pointerdown',e=>{if(e.target.dataset)delete e.target.dataset.focused},true);
function navigate(){
 const [id,n]=location.hash.slice(1).split('/');let i=pages.findIndex(p=>p.id===id);
 if(i<0)i=Number(id)-1||0;paint(Number.isInteger(i)?i:0,Math.floor(+n||1)-1);
}
window.addEventListener('hashchange',()=>{if(location.hash!==historyKey)navigate()});
window.addEventListener('resize',fit);navigate();document.fonts.ready.then(fit);document.fonts.addEventListener('loadingdone',fit);
})();
