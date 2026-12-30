(() => {
'use strict';
const pages=window.PIDLecture;
const $=id=>document.getElementById(id);
const stage=$('page'), dialog=$('toc'), nav=document.querySelector('nav');
const storageKey='shengmeng-course-language-v1';
let language=new URLSearchParams(location.search).get('lang');
if(!language)try{language=localStorage.getItem(storageKey)}catch{}
let en=language==='en', index=0, step=0, staged=false;
const opts={size:4,col:3,two:1,three:0};
const t=(zh,eng)=>en?eng:zh, tr=x=>Array.isArray(x)?t(...x):x;
const title=p=>t(p[2],p[3]);
const pad=n=>String(n).padStart(2,'0');
const memo=new Map();
function math(tex,displayMode=true){
  const key=Number(displayMode)+tex;
  if(!memo.has(key))memo.set(key,katex.renderToString(tex,{displayMode,throwOnError:true,strict:'ignore',trust:false}));
  return memo.get(key);
}
const inline=str=>str.split('$').map((s,i)=>i%2?math(s,false):s).join('');
const count=i=>Math.max(1,pages[i][4].length);

const root=document.documentElement,picker=$('mode-picker'),switcher=$('mode-switch');
const modeKey='pid-jordan-view-mode',advanceKey='pid-jordan-advance';
const requested=new URLSearchParams(location.search).get('mode');
const explicit=['classroom','reading'].includes(requested);
const askMode=!explicit&&(!location.hash||/^#cover(?:\/0)?$/.test(location.hash));
let preferred,part=0,paused=null;
try{
  preferred=localStorage.getItem(modeKey);
  $('clicknext').checked=localStorage.getItem(advanceKey)!=='no';
}catch{}
root.dataset.mode=explicit?requested:preferred==='reading'?'reading':'classroom';
const classroom=()=>root.dataset.mode==='classroom';
$('clicknext').addEventListener('change',()=>{
  try{localStorage.setItem(advanceKey,$('clicknext').checked?'yes':'no')}catch{}
});
function modeLabels(){
  $('mode-title').textContent=t('选择显示模式','Choose a viewing mode');
  switcher.setAttribute('aria-label',t('显示模式','Viewing mode'));
  for(const [key,name,detail] of [
    ['classroom',t('课堂模式','Classroom mode'),t('大字投影 · 逐步讲解证明','Large type · step-by-step proofs')],
    ['reading',t('阅读模式','Reading mode'),t('标准字号 · 整页阅读','Standard type · full pages')]
  ]){
    $(key+'-title').textContent=name;
    $(key+'-detail').textContent=detail;
    const btn=switcher.querySelector('[data-mode-choice="'+key+'"]');
    btn.textContent=name;
    btn.setAttribute('aria-pressed',String(root.dataset.mode===key));
  }
}
function chooseMode(mode){
  const changed=mode!==root.dataset.mode;
  if(changed&&classroom())paused={index,step,part};
  if(document.activeElement?.matches('[data-mode-choice]'))document.activeElement.blur();
  if(picker.open)picker.close();
  settings(false);
  root.dataset.mode=mode;
  try{localStorage.setItem(modeKey,mode)}catch{}
  const url=new URL(location.href);
  url.searchParams.set('mode',mode);
  history.replaceState(null,'',url);
  modeLabels();
  if(!changed)return;
  staged=false;
  const resume=classroom()&&paused?.index===index;
  go(index,resume?paused.step:undefined,true,resume?paused.part:0);
}
for(const group of [picker,switcher]){
  group.addEventListener('keydown',e=>{
    if(group===picker?!picker.open:$('settings').hidden)return;
    if(!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.key))return;
    e.preventDefault();
    const mode=['ArrowUp','ArrowLeft'].includes(e.key)?'classroom':'reading';
    group.querySelector('[data-mode-choice="'+mode+'"]').focus();
  });
}
// Keep the same mathematical breaks in the Chinese and English proofs.
const breaks={
  'localization/1':[['局部化与直和','Localization commutes']],
  'localization/2':[['若 $m/1','If $m/1'],['又 $m/s','Also $m/s']],
  'eigenspace/2':[['从 $K_0','Starting at $K_0']],
  'torsion/2':[['对互素','Repeat to get']],
  'primary/1':[['否则','Otherwise write'],['若 $\\sum','If $\\sum']],
  'primary/2':[['在 $K$','In the $R/(p)$-space']],
};
function rows(p,j){
  const [,,zh,eng,eq,type]=p[4][j];
  const text=t(zh,eng),id=p[0]+'/'+j;
  const chunks=[];
  let start=0;
  for(const marker of breaks[id]||[]){
    const cut=text.indexOf(tr(marker),start);
    if(cut>start){chunks.push(text.slice(start,cut).trim());start=cut}
  }
  chunks.push(text.slice(start).trim());
  const lines=chunks.map(v=>({text:v}));
  if(eq)lines.splice(id==='torsion/2'?1:lines.length,0,{eq});
  const together=['lemma','theorem','corollary','definition'].includes(type);
  return lines.map((line,i)=>({...line,part:together?0:i}));
}
function endPart(i,j){
  return classroom()&&pages[i][4][j]?rows(pages[i],j).at(-1).part:0;
}
function total(i){
  return count(i)+pages[i][4].reduce((n,_,j)=>n+endPart(i,j),0);
}
function href(i,n){
  const base='#'+pages[i][0];
  if(count(i)===1)return base;
  if(classroom())return base+(n||part?'/'+n+(part!==endPart(i,n)?'/'+part:''):'');
  return base+(staged||n<count(i)-1?'/'+n:'');
}
const tag=(el,txt)=>{el.setAttribute('aria-label',txt);el.title=txt};
const langLabel=()=>t('切换到英文','Switch to Chinese');
const book=$('stage'), fig=['block','basis','combine','classification'];
const sections=[
  [0,'封面','Cover','M3 4h18v16H3zM3 8h18M8 13h8'],
  [1,'模的结构','Modules','M3 3l18 9-18 9M3 8l15 4-15 4M1 12h20'],
  [pages.findIndex(p=>p[0]==='operator'),'若当标准型','Jordan form','M7 3H3v18h4M17 3h4v18h-4M8 7h2m2 0h2m-2 5h2m2 0h1m-1 5h1'],
  [pages.findIndex(p=>p[0]==='abelian'),'有限阿贝尔群','Finite abelian groups','M12 3l9 9-9 9-9-9zM3 12h18M12 3v18'],
  [pages.length-2,'封尾','Epilogue','M3 4h18v16H3zM8 12h8m-3-3 3 3-3 3']
];
const kind={strategy:['思路','Plan'],question:['问题','Question'],definition:['定义','Definition'],calculation:['计算','Calculation'],example:['例','Example'],theorem:['定理','Theorem'],corollary:['推论','Corollary'],lemma:['引理','Lemma'],proof:['证明','Proof'],remark:['注','Remark']};
let stop=null;
function controls(){
  modeLabels();
  document.documentElement.lang=en?'en':'zh-Hans';
  document.title=title(pages[0])+t(' · 代数学 Ⅰ',' · Algebra Ⅰ');
  $('list').querySelector('span').textContent=t('目录','Contents');
  tag($('list'),t('目录','Contents')+' (M)');tag($('close'),t('关闭','Close'));
  tag($('language'),langLabel());tag($('prefs'),t('放映设置','Settings'));
  $('language').querySelector('span').textContent=langLabel();
  $('advance-label').textContent=t('单击进入下一步','Click to advance');
  $('back').textContent=t('返回课程安排','Course schedule');
  const path=new URL($('back').href);path.searchParams.set('lang',en?'en':'zh');$('back').href=path.href;
  dialog.querySelector('b').textContent=t('有限生成挠模及其应用','Torsion modules and applications');
  dialog.querySelector('.dhead span').textContent=t('代数学 Ⅰ　·　第 24 次课','Algebra I · Lecture 24');
  dialog.querySelector('.keys span').textContent=t('← → 前进或后退　　M 目录　　Home / End 首尾页','← → Navigate　 M Contents　 Home / End First / Last');
  nav.setAttribute('aria-label',t('章节','Chapters'));
  nav.innerHTML=sections.map(([i,zh,eng,d],j)=>`<button data-pos="${i}" class="${j===0||j===4?'nav-endpoint':''}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg><span>${t(zh,eng)}</span></button>`).join('');
  setFull();
}
function setFull(){
  const on=!!document.fullscreenElement;
  tag($('full'),on?t('退出全屏','Exit fullscreen'):t('全屏','Fullscreen'));
  $('full').querySelector('path').setAttribute('d',on?'M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6':'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6');
  $('full').hidden=!document.fullscreenEnabled;
}
function settings(open){
  $('settings').hidden=!open;$('prefs').setAttribute('aria-expanded',String(open));
}
function showMenu(){
  settings(false);
  $('outline').innerHTML=sections.map(([start,zh,eng],k)=>`<section><h3>${t(zh,eng)}</h3>${pages.slice(start,sections[k+1]?.[0]).map((p,j)=>`<button data-pos="${start+j}" ${index===start+j?'aria-current="page"':''}><small>${pad(start+j+1)}</small><span>${inline(title(p))}</span><time>${total(start+j)>1?total(start+j)+t(' 步',' steps'):''}</time></button>`).join('')}</section>`).join('');
  dialog.showModal();dialog.querySelector('[aria-current]').scrollIntoView({block:'nearest'});
}
function front(){
  const lines=t(['主理想整环上的有限生成挠模','及其应用'],['Finitely Generated Torsion Modules','over a PID and Their Applications']);
  return `<section class="front"><h1>${lines.map(x=>`<span class="title-line"><span class="title-depth" aria-hidden="true">${x}</span><span class="title-face">${x}</span></span>`).join('')}</h1><div class="seal"></div><div class="imprint"><div class="sign">${t('孟晟（华东师范大学）','Sheng Meng (East China Normal University)')}</div><div class="course">${t('代数学 Ⅰ　·　第 24 次课','Algebra I　·　Lecture 24')}</div></div></section>`;
}
const scene=()=>window.PIDFigures({id:pages[index][0],step,t,math,opts});
// The overview keeps the compact printed formulas. In class, line up the two actions.
const R=String.raw;
const comparisons={
  'eigenspace/1':[R`\bigoplus_{\lambda_i=\lambda}\mathbb C[x]/((x-\lambda)^{r_i})`,R`V_\lambda=\bigcup_{j\ge1}\ker N^j`],
  'operator/0':[R`x\cdot v=Av,\quad f\cdot v=f(A)v`,R`v\mapsto Av,\quad f(A)=\sum_i a_i A^i`],
  'operator/2':[R`0\ne f=\sum_{i=0}^n a_ix^i,\quad f\cdot v=0`,R`\sum_{i=0}^n a_iA^iv=0`],
  'split/0':[R`V_A\simeq_{k[x]}V_B`,R`A\sim B`],
  'split/1':[R`S(x\cdot_A v)=x\cdot_B S(v)`,R`SA=BS`],
  'existence/2':[R`xu_i^{r_i-j}=\lambda_i u_i^{r_i-j}+u_i^{r_i-j+1}`,R`Av_{i,j}=\lambda_i v_{i,j}+v_{i,j-1}`],
  'jordan-theorem/1':[R`V_A\simeq\bigoplus_i k[x]/((x-\lambda_i)^{r_i})`,R`AP=P\left(\bigoplus_i J_{r_i}(\lambda_i)\right)`]
};
function guidedBody(p,j){
  const pair=comparisons[p[0]+'/'+j];
  return rows(p,j).map(line=>{
    const attr=' data-part="'+line.part+'"';
    if(!line.eq)return '<p'+attr+'>'+inline(line.text)+'</p>';
    if(!pair)return '<div class="eq"'+attr+'>'+math(line.eq)+'</div>';
    return '<div class="eq correspondence"'+attr+'><div>'+math(pair[0])+'</div><i aria-hidden="true"></i><div>'+math(pair[1])+'</div></div>';
  }).join('');
}
function illuminate(){
  for(const card of stage.querySelectorAll('[data-reveal]')){
    const j=+card.dataset.reveal;
    card.classList.toggle('future',j>step);
    card.classList.toggle('in-proof',j===step&&j>0);
    for(const row of card.querySelectorAll('[data-part]')){
      const n=+row.dataset.part;
      row.classList.toggle('waiting',j===step&&n>part);
      row.classList.toggle('present-line',j===step&&j>0&&n===part);
    }
  }
  for(const button of stage.querySelectorAll('[data-step]')){
    button.setAttribute('aria-pressed',String(+button.dataset.step===step));
  }
}
function cards(p){
  const [id,,,,items]=p;
  return items.map(([zh,eng,a,b,eq,type],j)=>{
    const label=type==='proof'&&j&&items[j-1][5]==='proof'?t('续证','Proof (cont.)'):tr(kind[type]);
    const material=id==='structure'&&type==='theorem'?'midnight gilt':
      !j&&type!=='definition'?'midnight':'glass';
    const body=classroom()?guidedBody(p,j):`${a?`<p>${inline(t(a,b))}</p>`:''}${eq?`<div class="eq">${math(eq)}</div>`:''}`;
    return `<section class="statement ${material} ${j>step?'future':''}" data-reveal="${j}"><div class="caption"><span class="typ">${label}</span><span class="subject">${inline(t(zh,eng))}</span></div><div class="groove"><i></i></div>${body}</section>`;
  }).join('');
}
function lesson(p){
  const [id,,,,items]=p,show=fig.includes(id);
  if(id==='cover')return front();
  if(id==='tail')return window.PIDFinale.inscription(en);
  if(id==='manual')return window.PIDFinale.manual(en);
  const steps=items.map((_,i)=>`<button data-step="${i}" aria-label="${t('步骤 ','Step ')+ (i+1)}" aria-pressed="${step===i}"><i></i></button>`).join('');
  return `<section class="scene"><div class="heading"><h2>${inline(title(p))}</h2><div class="ticks">${steps}</div></div><div class="columns ${show?'parallel':items.length>=4?'proof four':'proof chain'}"><article class="stack">${cards(p)}</article>${show?`<figure class="board"><div class="viz">${scene()}</div></figure>`:''}</div></section>`;
}

function fit(){
  const grid=stage.querySelector('.columns'),stack=stage.querySelector('.stack'),board=stage.querySelector('.viz');
  const narrow=matchMedia('(max-width:760px),(max-aspect-ratio:1/1)').matches;
  const targets=stage.querySelectorAll('.katex-display');
  targets.forEach(el=>el.style.fontSize='');
  if(grid){
    grid.style.removeProperty('--fit');grid.style.removeProperty('--air');
    if(!narrow){
      for(let i=0;i<=18;i++){
        grid.style.setProperty('--fit',String(1-.022*i));grid.style.setProperty('--air',String(Math.max(0,1-.16*i)));
        if(stack.offsetHeight<=grid.clientHeight-2)break;
      }
    }
  }
  if(board){
    board.style.fontSize='';
    if(!narrow&&board.scrollHeight>board.parentNode.clientHeight)board.style.fontSize=Math.min(1,(board.parentNode.clientHeight-5)/board.scrollHeight)+'em';
  }
  for(const el of targets){
    if(!el.clientWidth)continue;
    const width=el.firstElementChild.scrollWidth;
    if(width>el.clientWidth)el.style.fontSize=(el.clientWidth-2)/width+'em';
  }
  for(const el of stage.querySelectorAll('p .katex,.subject .katex')){
    el.style.fontSize='';
    const w=el.parentElement.clientWidth;
    if(w&&el.offsetWidth>w)el.style.fontSize=(w-2)/el.offsetWidth*parseFloat(getComputedStyle(el).fontSize)+'px';
  }
}
function go(i,n,immediate=false,sub){
  const old=index,prev=step,prior=part;
  index=Math.max(0,Math.min(pages.length-1,i));
  const entry=n===undefined;
  step=Math.max(0,Math.min(n??(classroom()||staged?0:99),count(index)-1));
  const end=endPart(index,step);
  part=Math.max(0,Math.min(sub??(entry?0:end),end));
  if(old!==index)paused=null;
  if(stop){stop();stop=null}
  const p=pages[index],id=p[0];
  const reuse=classroom()&&!immediate&&old===index&&!!p[4].length;
  settings(false);
  $('overview').textContent=classroom()?t('展开本页全部步骤','Reveal all steps'):
    staged?t('切换到整页放映','Show full pages'):t('切换到逐步放映','Show step by step');
  $('overview').disabled=classroom()&&(!p[4].length||step===count(index)-1&&part===end);
  book.className=id==='manual'?'tail':id==='cover'||id==='tail'?id:'';
  stage.dataset.id=id;
  stage.classList.toggle('guided',classroom());
  if(!reuse)stage.innerHTML=lesson(p);
  else if(fig.includes(id)&&step!==prev)stage.querySelector('.viz').innerHTML=scene();
  if(classroom())illuminate();
  if(id==='cover')stop=window.PidFront.mount(stage.querySelector('.seal'),en);
  if(id==='tail')stop=window.PIDFinale.draw(stage.querySelector('canvas'));
  const k=sections.findLastIndex(g=>g[0]<=index);
  [...nav.children].forEach((b,i)=>{if(i===k)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  const folio=$('folio'),num=folio.querySelector('span');
  num.textContent=index+1;folio.classList.toggle('double',index>=9);
  folio.querySelector('.folio-progress').style.strokeDashoffset=239*(1-(index+1)/pages.length);
  const progress=p[4].slice(0,step).reduce((k,_,j)=>k+1+endPart(index,j),part+1);
  $('live').textContent=title(p)+' · '+progress+' / '+total(index);
  const h=href(index,step);
  if(location.hash!==h)history.replaceState(null,'',h);
  if(!reuse||fig.includes(id))fit();
  if(!immediate&&old===index&&(step!==prev||prior!==part)){
    const card=stage.querySelector('[data-reveal="'+step+'"]');
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!classroom()&&step>prev&&!reduce)card?.animate([{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:290});
    if(card&&matchMedia('(max-width:760px),(max-aspect-ratio:1/1)').matches){
      const focus=card.querySelector('.present-line')||card;
      const rect=focus.getBoundingClientRect();
      if(rect.top<0||rect.bottom>innerHeight-12)focus.scrollIntoView({behavior:reduce?'instant':'smooth',block:'center'});
    }
  }
  if(old!==index||step===0&&prev)scrollTo(0,0);
}
function move(d){
  if(!classroom()&&!staged){if(index+d>=0&&index+d<pages.length)go(index+d);return}
  if(d===1){
    if(part<endPart(index,step))go(index,step,false,part+1);
    else if(step+1<count(index))go(index,step+1,false,0);
    else if(index+1<pages.length)go(index+1);
  }else if(part>0)go(index,step,false,part-1);
  else if(step>0)go(index,step-1);
  else if(index)go(index-1,99);
}
function readHash(){
  const [raw,k,sub]=location.hash.slice(1).split('/');
  const redirect={"action":"operator","puzzle":"structure","generators":"structure","modules":"structure","free":"structure","combine-parts":"structure","presentation":"structure","bezout":"torsion","smith":"primary","smith-example":"torsion","smith-chain":"primary","existence-pid":"primary","primes":"torsion","crt":"torsion","layers":"structure","residues":"structure","unique":"structure","unique-factors":"structure","p-groups":"abelian","uniqueness":"jordan-theorem","example":"basis","minimal":"basis","kernels":"jordan-theorem","return":"structure","field":"operator","matrix":"split"};
  const id=redirect[raw]||raw;
  const n=(raw===id||raw==='action')&&/^\d+$/.test(k)?Number(k):undefined;
  staged=!classroom()&&n!==undefined;
  go(Math.max(0,pages.findIndex(p=>p[0]===id)),n,true,n!==undefined&&/^\d+$/.test(sub)?Number(sub):undefined);
}
function invoke(e){
  const b=e.target.closest('button');
  if(!b||b.disabled)return;
  const {pos,step:n,key,value,modeChoice}=b.dataset;
  if(modeChoice){chooseMode(modeChoice);return}
  if(pos!==undefined){if(dialog.open)dialog.close();go(+pos);return}
  if(n!==undefined){staged=!classroom();go(index,+n,false,0);return}
  if(key){
    opts[key]=+value;if(key==='size')opts.col=Math.min(opts.col,+value);
    stage.querySelector('.viz').innerHTML=scene();fit();
    if(!e.detail)stage.querySelector('[data-key="'+key+'"][data-value="'+value+'"]')?.focus();
    return;
  }
  switch(b.id){
    case 'list': showMenu();break;
    case 'close': dialog.close();break;
    case 'prefs':settings($('settings').hidden);break;
    case 'overview':
      if(classroom())go(index,99,true);
      else{staged=!staged;go(index,undefined,true)}
      scrollTo(0,0);break;
    case 'language':{
      en=!en;try{localStorage.setItem(storageKey,en?'en':'zh')}catch{}
      const url=new URL(location.href);url.searchParams.set('lang',en?'en':'zh');history.replaceState(null,'',url);
      controls();go(index,step,true,part);break;
    }
    case 'full':(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{});break;
  }
}
document.addEventListener('click',e=>{
  if(!$('settings').hidden&&!e.target.closest('#settings,#prefs')){settings(false);return}
  const button=e.target.closest('button');
  if(button){if(e.detail>0)button.blur();invoke(e);return}
  if(dialog.open||e.target.closest('input,label,a,#settings,.choices')||getSelection()?.toString())return;
  if(e.target.closest('#folio')){move(e.clientX<$('folio').getBoundingClientRect().right-$('folio').getBoundingClientRect().height*.5?-1:1);return}
  if(stage.contains(e.target)&&$('clicknext').checked)move(1);
});
document.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing||e.defaultPrevented||picker.open||dialog.open)return;
  if(e.key==='Escape'){settings(false);return}
  if(e.key.toLowerCase()==='f'&&!e.repeat){$('full').click();return}
  if(e.target.closest('input,select,textarea,[contenteditable=true]'))return;
  if(['Enter',' '].includes(e.key)){
    if(!$('settings').hidden||e.target.closest('a,button'))return;
    e.preventDefault();if(!e.repeat)move(1);return;
  }
  if(['PageDown','ArrowDown','ArrowRight'].includes(e.key))move(1);
  else if(['PageUp','ArrowLeft','ArrowUp','Backspace'].includes(e.key))move(-1);
  else if(e.key==='Home')go(0);else if(e.key==='End')go(pages.length-1);
  else if(e.key.toLowerCase()==='m')showMenu();else return;
  e.preventDefault();
});
let finger;
stage.addEventListener('touchstart',e=>{finger=e.touches.length===1&&!e.target.closest('button,a')?e.touches[0]:null},{passive:true});
stage.addEventListener('touchend',e=>{
  if(!finger)return;
  const a=e.changedTouches[0],dx=a.clientX-finger.clientX,dy=a.clientY-finger.clientY;finger=null;
  if(Math.abs(dx)>Math.max(60,Math.abs(dy)*1.7))move(dx>0?-1:1);
},{passive:true});
window.go=go;
addEventListener('hashchange',readHash);addEventListener('resize',fit);
document.addEventListener('fullscreenchange',setFull);
document.fonts.addEventListener('loadingdone',fit);
controls();readHash();
if(askMode){
  picker.showModal();
  picker.querySelector('[data-mode-choice="'+root.dataset.mode+'"]').focus({preventScroll:true});
}
document.fonts.ready.then(fit);window.CourseHealth?.appReady?.();
})();
