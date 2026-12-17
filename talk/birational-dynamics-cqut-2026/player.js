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
const systems=window.cqData.systems;
let system=start.searchParams.get('map');
if(!Object.hasOwn(systems,system))system='basilica';
const blockTypes={
 orbits:['def','def','def'],polarized:['def','thm','thm'],normalize:['prop','prop'],kummer:['example','',''],
 model:['def','main'],pullback:['def','def','prop'],discrepancy:['def','thm','def'],
 average:['lemma','lemma'],cartier:['','lemma',''],emmp:['thm','thm']
};
const typeNames={def:['定义','Definition'],prop:['命题','Proposition'],thm:['定理','Theorem'],lemma:['引理','Lemma'],example:['例','Example'],main:['主定理','Main theorem']};
function exposition(p,st){
 const kind=blockTypes[p.id]?.[k],orb=p.id==='orbits';
 const steps=`<div class="steps">${p.steps.map((t,j)=>`<button data-step="${j}" title="${pick(t.title)}" aria-label="${pick(t.title)}" aria-pressed="${k===j}">${j+1}</button>`).join('')}</div>`;
 const body=`<div class="eq">${math(st.eq,true)}</div><p class="exp">${inline(pick(st.body))}</p>`;
 let markup;
 if(kind){
  markup=`<div class="statement ${kind==='main'?'mainTheorem':''}" data-type="${kind}"><div class="statementRef"><h3>${pick(typeNames[kind])} <span>·</span> ${pick(st.title)}</h3>${steps}</div>${body}</div>`;
 }else markup=`<div class="plain">${steps}<h3>${pick(st.title)}</h3></div>${body}`;
 if(orb){
  const choice=systems[system];
  markup+=`<div class="systems" role="group" aria-label="${tr('切换动力系统','Choose a dynamical system')}">${Object.entries(systems).map(([id,t])=>`<button data-system="${id}" aria-pressed="${id===system}">${pick(t.name)}</button>`).join('')}</div>
    <div class="exampleEq">${math(choice.eq,true)}</div><p class="exp sample">${inline(pick(choice.cases[k]))}</p>`;
 }
 return markup;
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
 theme.apply(key,true);closePrefs();gear.focus({preventScroll:true});render(true)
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
 $('#shortcuts').innerHTML=tr('数字为建议用时起点。← → 或空格逐步播放，1–4 跳章，R 重播，F 全屏，M 目录，L 切换语言。','Minutes indicate suggested start times. Arrows or Space to advance · 1–4 chapters · R replay · F fullscreen · M outline · L language.');
 label('#close',tr('关闭','Close'));
}
function openMenu(){closePrefs();outline();menu.showModal();$('#outline [aria-current]').scrollIntoView({block:'nearest'})}
function bounds(){
 const el=$('.eq');if(!el)return;
 const kate=el.querySelector('.katex');if(!kate)return;
 kate.style.fontSize='';const scale=(el.clientWidth-8)/kate.getBoundingClientRect().width;
 if(scale<1)kate.style.fontSize=Math.floor(parseFloat(getComputedStyle(kate).fontSize)*scale*10)/10+'px';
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
function render(preserve=false){
 const state=preserve===true?clean?.snapshot?.():null;
 if(clean)clean();clean=null;
 const p=pages[i], st=p.steps[k],last=i===N-1,en=!!lang;
 document.documentElement.lang=tr('zh-Hans','en');
 document.title=pick(p.title)+' · '+tr('孟晟 · 重庆理工大学','Sheng Meng · CQUT');
 settingsPanel();label('#listBtn',tr('报告目录 (M)','Outline (M)'));
 label('#lang',tr('Switch to English (L)','切换为中文 (L)'));fullLabel();
 $('#chapters').innerHTML=chapter.slice(1).map((x,j)=>`<button data-slide="${pages.findIndex(q=>q.ch===j+1)}" aria-label="${pick(x)}" title="${pick(x)} (${j+1})" ${p.ch===j+1?'aria-current="true"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${glyphs[j]}</svg></button>`).join('');
 $('#chapters').setAttribute('aria-label',tr('章节','Chapters'));
 const folio=$('#folio');
 folio.hidden=!i||last;
 folio.firstElementChild.textContent=String(i+1);
 folio.setAttribute('aria-label',tr('第 '+(i+1)+' 页','Page '+(i+1)));
 folio.style.setProperty('--read',((i+1)*86/N).toFixed(2)+'%');
 if(last){
  page.innerHTML=`<div class="hero closing"><div class="lead"><h1>${tr('谢谢','Thank you')}</h1><div class="questions">Q&amp;A</div></div><figure><canvas aria-hidden="true"></canvas></figure></div>`;
  clean=window.coverView($('.hero canvas'),true,state);
 }else if(!i){
  const top=tr('重庆理工大学','Chongqing University of Technology');
  page.innerHTML=`<div class="hero"><div class="lead"><div class="kicker">${top}</div>
   <h1>${tr('复动力系统的<br><em>双有理几何</em>','Birational Geometry<br><em>for Complex</em><br>Dynamics')}</h1>
   <div class="subtitle">${p.title[1-lang]}</div>
   <div class="by"><strong>${tr('孟晟','Sheng Meng')}</strong><span>${tr('华东师范大学','East China Normal University')}</span></div>
   <p class="place">${tr('2026 年 12 月 18 日','18 December 2026')}</p>
   </div><figure><canvas aria-hidden="true"></canvas></figure></div>`;
  clean=window.coverView($('.hero canvas'),false,state);
 }else{
  page.innerHTML=`<section class="spread ${p.id==='orbits'?'orbitPage':''}"><article class="copy"><div class="chapter">${roman[p.ch]} &nbsp; ${pick(chapter[p.ch])}</div>
   <h2>${pick(p.title)}</h2>${exposition(p,st)}${p.credit?`<div class="footref">${pick(p.credit)}</div>`:''}</article>
   <figure class="illustration" aria-label="${pick(st.title)}"><div class="board"></div></figure></section>`;
  const host=$('.board'),kind=p.art;
  if(['node','space','join'].includes(kind))clean=spaceView(host,kind,k,en,state);
  else if(kind==='mmp')clean=mmpView(host,k,en,state);
  else if(kind==='circle'&&system!=='power')clean=complexView(host,system,k,en,state);
  else if(['circle','plane','kummer'].includes(kind))clean=orbitView(host,kind,k,en,state);
  else clean=window.proofView(host,kind,kind==='small'?1-k:k,en,math,state);
  bounds();
 }
 $('#live').textContent=`${i+1}/${N} ${pick(p.title)} ${st.title?pick(st.title):''}`;
 updateHash();if(preserve!==true)window.scrollTo(0,0);
}
function load(){
 const [id,n]=location.hash.slice(1).split('/');i=Math.max(0,pages.findIndex(p=>p.id===id));k=Math.max(0,Math.min(pages[i].steps.length-1,parseInt(n,10)||0));render();
}
function go(j,step=0){if(menu.open)menu.close();if(j<0||j>=N)return;i=j;k=step;render()}
function move(d){if(k+d<0){if(i>0)go(i-1,pages[i-1].steps.length-1)}
 else if(k+d<pages[i].steps.length)go(i,k+d);else go((i+1)%N)}
function refs(){
 outline();
 const links=[
 ['Milnor · 2004','On Lattès Maps','https://arxiv.org/abs/math/0402147'],
 ['DeMarco–Wang–Ye','Torsion points and the Lattès family','https://people.math.harvard.edu/~demarco/Lattes.pdf'],
 ['Fakhruddin · 2003','Questions on self maps of algebraic varieties','https://arxiv.org/abs/math/0212208'],
 ['Amerik–Campana · 2008','Fibrations méromorphes et dynamique','https://arxiv.org/abs/math/0510299'],
 ['de Fernex–Hacon · 2009','Singularities on normal varieties','https://arxiv.org/abs/0805.1767'],
 ['Yoshikawa · 2022','Singularities of non-ℚ-Gorenstein varieties admitting a polarized endomorphism','https://academic.oup.com/imrn/article-abstract/2022/13/10095/6135015'],
 [tr('孟晟、张德祺 · 2018','Meng–Zhang · 2018'),'Building blocks of polarized endomorphisms','https://arxiv.org/abs/1606.01345'],
 [tr('孟晟、张德祺 · 2020','Meng–Zhang · 2020'),'Semi-group structure of all endomorphisms','https://arxiv.org/abs/1806.05828'],
 ['Hashizume–Hu · §§5–6','Minimal models and termination','https://arxiv.org/abs/1906.00769'],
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
 if(e.key==='Tab')document.addEventListener('focusin',e=>{if(e.target.dataset)e.target.dataset.focused='key'},{once:true});
 if(e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented||e.target.closest('textarea'))return;
 if(e.target.closest('input,select')&&!['l','m','f','r'].includes(e.key.toLowerCase()))return;
 let key=e.key.toLowerCase();
 if(!prefs.hidden){
  if(key==='escape'){e.preventDefault();closePrefs();gear.focus()}
  if(key!=='tab'&&key!==' '&&key!=='enter')e.preventDefault();
  return;
 }
 if(menu.open){if(key==='m')menu.close();return}
 if((key==='enter'||key===' ')&&e.target.closest('button,a')&&e.target.matches(':focus-visible')&&e.target.closest('.board'))return;
 const action={arrowleft:()=>move(-1),arrowup:()=>move(-1),pageup:()=>move(-1),arrowright:()=>move(1),arrowdown:()=>move(1),pagedown:()=>move(1),' ':()=>move(1),enter:()=>move(1),home:()=>go(0),end:()=>go(N-1),f:fullscreen,r:render,m:openMenu,l:$('#lang').onclick};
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
 if(e.target.closest('button,a,.board,select,input')||window.getSelection()?.toString()||menu.open)return;
 if(dismissOnPage){dismissOnPage=false;return}
 if(e.clientX<innerWidth*.14&&i)move(-1);else if(i<N-1)move(1)
});
page.addEventListener('touchstart',e=>{touch=e.target.closest('.board,button,a')||e.touches.length!==1?null:e.touches[0]},{passive:true});
page.addEventListener('touchend',e=>{if(!touch)return;let dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;touch=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.6)move(dx<0?1:-1)},{passive:true});
window.addEventListener('hashchange',load);document.addEventListener('fullscreenchange',fullLabel);
window.addEventListener('resize',bounds);document.fonts.ready.then(bounds);load();
})();
