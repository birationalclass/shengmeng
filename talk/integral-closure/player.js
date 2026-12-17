(() => {
'use strict';
const $=sel=>document.querySelector(sel), pages=window.lesson, menu=$('#menu'),page=$('#page');
const chapters=['整元与整闭包','有限扩张','整性与整闭性','代数整数','整闭性在数论中的优势','曲线的整闭包'];
const starts=['integral','finite','subring','basis','valuation','cusp-ring'].map(id=>pages.findIndex(p=>p.id===id));
const pause=pages.findIndex(p=>p.id==='pause');
const period=k=>k===pause?1:k>pause?2:0;
const times=['13:50 – 14:35','14:35 – 14:50','14:50 – 15:35'], names=['第一课时','课间','第二课时'];
const ending=pages.findIndex(p=>p.id==='resolution');
const activeChapter=k=>k===0||k===ending?k:k===pause?-1:starts.filter(a=>a<=k).at(-1);
const count=k=>pages[k].steps.length+1;
const pad=n=>String(n).padStart(2,'0');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let ix=-1,step=0,graph=null,historyKey='',elapsed=[0,0,0],timeouts=0,startFigure=0,cleanup=0;
// Reading cues have separate addresses so previously shared /1, /2, /3 links
// always open the same illustrations, even when the statement is expanded.
const lastCue=pages.map(p=>p.steps.length?window.formalStatements[p.id].join('¦').split('¦').length-1:0);
let cue=0;
const math=(x,displayMode=false)=>katex.renderToString(x,{displayMode,strict:false,throwOnError:true});
// Keep sentence-ending punctuation with the inline formula it follows.
const tex=text=>text.replace(/\$([^$]+)\$([，。、；：！？]?)/g,(_,expr,mark)=>
 mark?'<span class="mathRun">'+math(expr)+mark+'</span>':math(expr));
// A clause can introduce a displayed formula without adding a reading cue.
function typeset(line){
 const [prose,equation]=line.split('§');
 return tex(prose)+(equation?math(equation,true):'');
}
const icons=['Ⅰ','Ⅱ','Ⅲ','Ⅳ','Ⅴ','Ⅵ'];
const edgeLink=(i,title)=>'<button class="edgeLink" data-page="'+i+'">'+title+'</button>';
$('#chapters').innerHTML=edgeLink(0,'封面')+chapters.map((name,n)=>'<button data-page="'+starts[n]+'"><span>'+icons[n]+'</span> '+name+'</button>').join('')+edgeLink(ending,'封尾');
const outline=pages.map((p,i)=>{
 elapsed[period(i)]+=p.min;
 return '<button data-page="'+i+'"><span>'+pad(i+1)+'</span>'+p.title+'<small>'+(p.min||15)+' 分</small></button>';
});
if(elapsed[0]!==45||elapsed[2]!==45)throw Error('检查课时安排');
const bookend=(i,title)=>'<div class="bookend">'+outline[i].replace('</span>','</span><b>'+title+'</b>')+'</div>';
$('#outline').innerHTML=bookend(0,'封面')+[0,2].map(n=>'<section><h3>'+names[n]+' <small>'+times[n]+' · 45 分</small></h3>'+outline.filter((_,i)=>period(i)===n&&i!==0&&i!==ending).join('')+(n===0?outline[pause]:'')+'</section>').join('')+bookend(ending,'封尾');
function toc(){
 if(menu.open){menu.close();return}
 menu.showModal();menu.querySelector('[aria-current="page"]').scrollIntoView({block:'nearest'});
}
$('#close').onclick=()=>menu.close();$('#toc').onclick=toc;
menu.addEventListener('click',e=>{if(e.target===menu){const r=menu.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)menu.close()}});
function cover(p,preset){
 if(p.fig==='resolution'){graph=window.mountResolution(page,preset);return}
 const br=p.id==='pause';
 page.innerHTML='<section class="cover"><div class="kicker">'+(br?'代数学 I　 ·　 整闭整环':'华东师范大学　 ·　 代数学 I　 ·　 第 21 次课')+
 '</div><h1>'+p.title+'</h1><div class="en">'+(br?'Intermission':'Integrally Closed Domains')+'</div><canvas id="knot" aria-hidden="true"></canvas><div class="signature"></div><h2>'+(br?'下节课':'孟　晟')+'</h2><div class="info">'+(br?'整闭包的判别、二次整数环与曲线':'2026 年 12 月 17 日　 ·　 闵四教 221')+'</div></section>';
 graph=mountFrontispiece($('#knot'),br);
}
const mobile=matchMedia('(max-width:760px) and (orientation:portrait)');
// A consequence or an example in the lower panel is distinct from the
// numbered statement that stays on screen throughout the explanation.
const lastStepLabels={
 integral:'降次',closure:'定义 1.3',finite:'反例',route:'整性传递',norm:'判别'
};
const proofLabels={
 fractions:['证明','反向包含','结论'],ufd:['证明','素因子','消去分母'],
 test:['(i) ⇒ (ii)','(ii) ⇒ (iii)','(iii) ⇒ (i)'],
 determinant:['写出矩阵','行列式','得到首一方程'],
 generators:['必要性','充分性','一般情形'],subring:['证明','有限扩张','封闭性'],
 coefficients:['证明','取出系数','第一次降次'],transitivity:['续证','第二次降次','整性'],
 closed:['证明','传递性','结论'],minimal:['证明','扩大系数环','最小性'],
 criterion:['充分性','反向包含','必要性'],
 finiteness:['适用范围','反例','反证'],
 basis:['高斯引理','消去首项','继续降次','商与余式','代入求值','确定核','幂基'],
 integers:['证明','反向包含','有限性'],
 valuation:['整元','分式','扩展事实'],'valuation-ring':['单位','非整闭环','反例']
};
// Work in hundredths so an ideal displayed for a decimal slider value is exact.
window.syncCurveIdeals=(sheet,kind,a)=>{
 const out=sheet.querySelector('.idealReadout'),k=Math.round(100*a);
 if(!out||out.dataset.a===String(k/100))return;
 const node=kind==='nodeLift',u=k*k-(node?10000:0),x=u/10000,y=k*u/1e6;
 const gen=(v,n)=>v+(n>0?'-'+n:n<0?'+'+(-n):'');
 const n='('+gen('t',k/100)+')',m='('+gen('x',x)+','+gen('y',y)+')';
 Object.assign(out.dataset,{a:k/100,n,m});
 const source='Q_{'+k/100+'}',target=u?'P=('+x+','+y+')':'O=(0,0)';
 out.querySelector('.pointMap').innerHTML=math(source+String.raw`\ \xmapsto{\nu}\ `+target);
 out.querySelector('.sourceIdeal').innerHTML=math(String.raw`\mathfrak n_{`+k/100+'}='+n+String.raw`\subset \bar R`);
 out.querySelector('.imageIdeal').innerHTML=math(String.raw`(\nu^*)^{-1}(\mathfrak n_{`+k/100+'})='+String.raw`\mathfrak m_`+(u?'P':'O')+'='+m+String.raw`\subset R`);
 for(const row of out.querySelectorAll('.changing')){
  const expr=row.firstElementChild;
  expr.style.fontSize='';
  const w=expr.getBoundingClientRect().width;
  if(w>row.clientWidth&&row.clientWidth>0)expr.style.fontSize=(1.08*(row.clientWidth-3)/w)+'em';
 }
};
function curveReadout(p){
 const node=p.fig==='nodeLift';
 const pullback=String.raw`\nu^*:R\hookrightarrow \bar R=\mathbb R[t]`;
 return '<div class="proof"><div class="idealReadout" aria-live="off">'+
 '<div class="contraction"><strong class="proofLabel">极大理想的原像</strong>'+math(pullback)+'</div>'+
 '<div class="pointMap changing"></div>'+
 '<div class="sourceIdeal changing"></div>'+
 '<div class="imageIdeal changing"></div>'+
 '<div class="fiberNote">'+(node?math(String.raw`(\nu^*)^{-1}((t-1))=(\nu^*)^{-1}((t+1))=(x,y)`):math(String.raw`(\nu^*)^{-1}((t))=(x,y)`))+'</div></div></div>';
}
// Three ways to read the monic-factor form used in Proposition 4.2.
function gaussNote(){
 const triggers=[...page.querySelectorAll('.gaussTrigger')];
 const box=document.createElement('aside');
 box.id='gaussProof';box.hidden=true;
 box.setAttribute('aria-labelledby','gaussTitle');
 const integers=String.raw`设 $f,h\in\mathbb Q[T]$ 均首一。若 $F=fh\in\mathbb Z[T]$，则 $f,h\in\mathbb Z[T]$。`;
 const versions=[
  {
   name:'模 <i>p</i>',label:'模 p 证明',statement:integers,
   proof:[
    String.raw`分别取最小正整数 $m,n$，使 $mf,nh\in\mathbb Z[T]$。若 $mn>1$，取素数 $p\mid mn$。将等式§(mf)(nh)=mnF`,
    String.raw`模 $p$ 约化，右边为零。因 $\mathbb F_p[T]$ 是整环，左边至少有一个因子变为零。不妨设 $mf$ 的所有系数都被 $p$ 整除。`,
    String.raw`因 $f$ 首一，$mf$ 的首项系数是 $m$，故 $p\mid m$。于是 $m/p$ 是更小的正整数，且 $(m/p)f\in\mathbb Z[T]$，与 $m$ 的最小性矛盾。故 $m=n=1$。`
   ]
  },{
   name:'系数法',label:'比较系数的证明',statement:integers,
   proof:[
    String.raw`清分母，再各自约去系数的最大公因数，得 $mf=\sum a_rT^r$，$nh=\sum b_sT^s$。因 $f,h$ 首一，可取 $m,n$ 为正整数。`,
    String.raw`若 $mn>1$，取素数 $p\mid mn$。两组系数各自互素，故可分别取使 $p\nmid a_i$ 和 $p\nmid b_j$ 的最小下标 $i,j$。乘积中 $T^{i+j}$ 的系数为§\sum_{r+s=i+j}a_rb_s=a_ib_j+p\ell,\quad \ell\in\mathbb Z.`,
    String.raw`除 $a_ib_j$ 外，其余各项都有 $r<i$ 或 $s<j$，均被 $p$ 整除。故该系数不被 $p$ 整除，与 $(mf)(nh)=mnF$ 矛盾。故 $m=n=1$。`
   ]
  },{
   name:'UFD',label:'唯一分解整环上的高斯引理',
   statement:String.raw`设 $R$ 为唯一分解整环，$f,h\in Q(R)[T]$ 均首一。若 $F=fh\in R[T]$，则 $f,h\in R[T]$。`,
   proof:[
    String.raw`清分母，再分别约去系数的最大公因数，得本原多项式 $A=af,\ B=bh\in R[T]$。因 $f,h$ 首一，$a,b$ 是首项系数，故 $a,b\in R$。`,
    String.raw`若 $ab$ 非单位，取不可约元 $p\mid ab$。在 UFD 中，$p$ 是素元，故 $R/(p)$ 是整环。在整环 $(R/(p))[T]$ 中有§\overline A\,\overline B=\overline{abF}=0.`,
    String.raw`由本原性，$A,B$ 各有系数不被 $p$ 整除，故两因子都非零，矛盾。于是 $a,b$ 均为单位，故 $f,h\in R[T]$。`
   ]
  }
 ];
 const controls=versions.map(({name,label},i)=>
  '<button type="button" aria-label="'+label+'" aria-controls="gaussView'+i+'" aria-pressed="'+(i===0)+'">'+name+'</button>').join('');
 const panels=versions.map(({statement,proof},i)=>
  '<div class="gaussView" id="gaussView'+i+'" aria-hidden="'+(i!==0)+'"><p>'+tex(statement)+'</p>'+
  proof.map((line,j)=>'<p>'+(j?'':'<strong>证明</strong>　')+typeset(line)+
   (j===proof.length-1?'<span class="gaussQed" aria-hidden="true">□</span>':'')+'</p>').join('')+'</div>').join('');
 box.innerHTML='<div class="gaussHead"><h3 id="gaussTitle"><strong>高斯引理</strong><span>（首一因子形式）</span></h3>'+
  '<div class="gaussModes" role="group" aria-label="切换证明">'+controls+'</div></div>'+
  '<div class="gaussViews" aria-live="polite">'+panels+'</div>';
 document.body.append(box);
 const modes=[...box.querySelectorAll('button')],views=[...box.querySelectorAll('.gaussView')];
 const listeners=new AbortController(),opts={signal:listeners.signal};
 const row=triggers[0].closest('.proof');
 let timer,pinned=false,opener;
 modes.forEach((button,i)=>button.addEventListener('click',()=>{
  clearTimeout(timer);pinned=true;
  modes.forEach((mode,j)=>{
   mode.setAttribute('aria-pressed',String(i===j));
   views[j].setAttribute('aria-hidden',String(i!==j));
  });
  box.scrollTop=0;
 }));
 function place(){
  if(box.hidden)return;
  const rect=row.getBoundingClientRect(),gap=10,edge=12;
  const left=Math.min(Math.max(edge,rect.left),innerWidth-box.offsetWidth-edge);
  const below=innerHeight-rect.bottom-gap-edge,above=rect.top-gap-edge;
  const up=below<box.scrollHeight&&above>below;
  box.style.maxHeight=Math.max(0,up?above:below)+'px';
  box.style.left=left+'px';
  box.style.top=(up?rect.top-gap-box.offsetHeight:rect.bottom+gap)+'px';
 }
 function show(b){
  clearTimeout(timer);
  opener=b;
  if(!box.hidden)return;
  box.hidden=false;box.scrollTop=0;place();
  for(const b of triggers)b.setAttribute('aria-expanded','true');
 }
 function hide(){
  clearTimeout(timer);pinned=false;box.hidden=true;
  for(const b of triggers)b.setAttribute('aria-expanded','false');
 }
 function leave(){
  clearTimeout(timer);
  if(!pinned)timer=setTimeout(hide,360);
 }
 for(const b of triggers){
  b.addEventListener('pointerenter',e=>{
   if(e.pointerType==='touch')return;
   clearTimeout(timer);
   timer=setTimeout(()=>show(b),130);
  });
  b.addEventListener('pointerleave',leave);
  b.addEventListener('focus',()=>{if(b.matches(':focus-visible'))show(b)});
  b.addEventListener('blur',leave);
  b.addEventListener('click',()=>{
   if(pinned){hide();return}
   show(b);pinned=true;
  });
 }
 box.addEventListener('pointerenter',()=>clearTimeout(timer));
 box.addEventListener('focusin',()=>clearTimeout(timer));
 box.addEventListener('pointerleave',leave);
 box.addEventListener('wheel',e=>e.stopPropagation(),{passive:true});
 document.addEventListener('pointerdown',e=>{
  if(!box.contains(e.target)&&!triggers.includes(e.target))hide();
 },opts);
 document.addEventListener('keydown',e=>{
  const trigger=triggers.includes(e.target),inside=box.contains(e.target);
  if(e.key==='Escape'&&!box.hidden){
   if(inside)opener.focus({preventScroll:true});
   hide();e.preventDefault();return;
  }
  if(e.key==='Tab'&&!box.hidden){
   if(trigger&&!e.shiftKey){e.preventDefault();modes[0].focus();return}
   if(inside&&e.shiftKey&&e.target===modes[0]){e.preventDefault();opener.focus();return}
   if(inside&&!e.shiftKey&&e.target===modes.at(-1)){opener.focus();hide()}
   if(trigger&&e.shiftKey)hide();
  }
  if(e.key.toLowerCase()==='m')hide();
  if((trigger||inside)&&['Enter',' '].includes(e.key))e.stopPropagation();
 },{...opts,capture:true});
 window.addEventListener('resize',place,opts);
 window.addEventListener('scroll',hide,{...opts,passive:true});
 return {hide,destroy(){hide();listeners.abort();box.remove()}};
}
let gauss;
function slide(p){
 const [hypothesis,...clauses]=window.formalStatements[p.id];
 const board=p.id==='determinant',geometry=['cuspLift','nodeLift'].includes(p.fig);
 const theorem=Object.hasOwn(proofLabels,p.id)||/^(定理|判别法|引理|命题)/.test(p.ref);
 const featured=new Set(['test','coefficients','transitivity','criterion']).has(p.id);
 const opening=hypothesis.split('¦').map(part=>'<span class="readingPart">'+typeset(part)+'</span>').join('');
 const formal=clauses.map((clause,index)=>{
  const item=featured&&clause.match(/^（(i{1,3})）(.+)$/);
  if(item)return '<div class="clause numbered readingPart" data-clause="'+(index+1)+'"><span class="ordinal">('+item[1]+')</span><span>'+tex(item[2])+'</span></div>';
  const target=p.id==='basis'?p.steps.length-1+index:index+1;
  return '<div class="clause readingPart" data-clause="'+target+'">'+typeset(clause)+'</div>';
 }).join('');
 const ref=p.ref.replace(/^(第一|第二)课时 · /,'');
 const details=p.steps.map((line,j)=>{
  if(geometry)return j===2?curveReadout(p):'<div class="proof"><div><strong class="proofLabel">'+(j?'爆破':'奇异点')+'</strong>'+typeset(line)+'</div></div>';
  let label='';
  if(theorem)label='<strong class="proofLabel">'+(proofLabels[p.id]?.[j]??(j===0?'证明':''))+'</strong>';
  else if(!featured && j===p.steps.length-1)label='<strong class="stepLabel">'+(lastStepLabels[p.id]||'结论')+'</strong>';
  else if(j===0 && !clauses.length)label='<strong class="proofLabel">证明</strong>';
  let content=label+typeset(line);
  if(p.id==='basis'&&j===0)content=content.replace(/高斯引理(，?)/g,
   '<span class="gaussTerm"><button type="button" class="gaussTrigger" aria-label="高斯引理，查看证明" aria-controls="gaussProof" aria-expanded="false">高斯引理</button>$1</span>');
  return '<div class="proof"><div>'+content+'</div></div>';
 }).join('');
 const intro=board?'<div class="proofIntro"><h2>定理 2.2 的证明　'+math('\\mathrm{(iii)}\\Rightarrow\\mathrm{(i)}')+'</h2><div>'+tex(hypothesis)+'</div></div>':
  '<div class="formal '+(featured?'mainTheorem':'')+(clauses.length?'':' singleStatement')+'"><h2 class="statementRef">'+ref+'</h2><div class="hypothesis">'+opening+'</div>'+formal+'</div>';
 page.innerHTML='<section class="sheet '+(board?'proofPage':(featured?'keyResult':'standard')+(theorem?' hasProof':''))+(geometry?' geometry':'')+(p.id==='basis'?' extendedProof':'')+'"><div class="heading"><h1>'+p.title+'</h1></div>'+
  '<div class="columns"><div class="figure" inert aria-hidden="true"></div><article>'+
  '<div class="formalPlace">'+intro+'</div>'+
  '<div class="details" aria-live="polite">'+details+'</div></article></div></section>';
 if(p.id==='basis')gauss=gaussNote();
 if(geometry)window.syncCurveIdeals($('.sheet'),p.fig,p.fig==='nodeLift'?1:0);
}
function attachFigure(p){
 const host=$('.figure'),k=p.fig;
 host.classList.toggle('still',!['norm','lattice','powers','grid','stack','cuspLift','nodeLift'].includes(k));
 const mount=['norm','lattice'].includes(k)?window.mountLattice:['powers','grid','stack'].includes(k)?window.mountMonomials:['cuspLift','nodeLift'].includes(k)?window.mountCurves:window.mountDiagram;
 graph=mount(host,k,step-1);
 bindFigures(host,k);
}
function bindFigures(host,k){
 // Link diagram panes back to the clauses they illustrate.
 const links={test:['top','left','right'],field:['r','b','qb'],matrix:['system','target','answer'],route:['value0','value1','value2'],coeff:['term1','token0','coefficients'],integers:['a','b','c'],criterion:['ring','closure','sign']};
 host.querySelectorAll('[data-mark]').forEach(el=>{
  const j=links[k]?.indexOf(el.dataset.mark);
  if(j>=0){el.dataset.jump=String(j+1);el.classList.add('coupled')}
 });
}
function fit(){
 const a=$('article');if(!a)return;
 const seat=$('.formalPlace'),card=seat.firstElementChild,columns=$('.columns');
 a.style.fontSize='';
 const base=parseFloat(getComputedStyle(a).fontSize);
 for(const e of a.querySelectorAll('.katex-display')){
  e.style.fontSize='';const box=e.firstElementChild;
  if(box.scrollWidth>e.clientWidth+1)e.style.fontSize=(e.clientWidth-4)/box.scrollWidth+'em';
 }
 if(!mobile.matches){
  const h=columns.clientHeight;
  const stack=a.closest('.extendedProof')?a.querySelector('.details'):a;
  for(let f=base;f>base*.73&&stack.offsetHeight>h-4;){f*=.97;a.style.fontSize=f+'px'}
 }
 const r=seat.getBoundingClientRect(), zone=columns.getBoundingClientRect();
 const top=zone.top+scrollY, usable=mobile.matches?Math.max(0,innerHeight-top-24):zone.height;
 const zoom=mobile.matches?1:Math.min(1.59,(zone.width*.84)/r.width,Math.max(1,usable*.87/r.height));
 const x=mobile.matches?0:zone.left+zone.width/2-(r.left+r.width/2);
 const y=mobile.matches?Math.max(4,(usable-r.height)*.42):zone.top+usable/2-(r.top+r.height/2);
 card.style.setProperty('--cx',x.toFixed(2)+'px');card.style.setProperty('--cy',y.toFixed(2)+'px');
 card.style.setProperty('--zoom',zoom.toFixed(4));
}
function synchronize(p,newPage,oldStep){
 const sheet=$('.sheet'),host=$('.figure'),opened=step>0;
 const docking=opened&&!newPage&&oldStep===0;
 sheet.classList.toggle('reading',!opened);
 sheet.classList.toggle('explaining',opened);
 if(newPage||docking)sheet.classList.toggle('docking',docking);
 host.inert=!opened;host.setAttribute('aria-hidden',String(!opened));
 page.querySelectorAll('.readingPart').forEach((el,j)=>el.classList.toggle('pending',!opened&&j>cue));
 page.querySelectorAll('.clause').forEach(el=>{
  const selected=Number(el.dataset.clause)===step;
  el.classList.toggle('selected',selected);
  if(opened){el.setAttribute('role','button');el.tabIndex=0;el.setAttribute('aria-pressed',String(selected))}
  else{el.removeAttribute('role');el.removeAttribute('tabindex');el.removeAttribute('aria-pressed')}
 });
 const cumulative=sheet.matches('.hasProof,.proofPage');
 page.querySelectorAll('.proof').forEach((el,j)=>{
  const active=j+1===step;
  el.classList.toggle('active',active);el.classList.toggle('show',active);
  const earlier=cumulative&&j+1<step;
  el.classList.toggle('earlier',earlier);
  el.setAttribute('aria-hidden',String(!active&&!earlier));
 });
 clearTimeout(startFigure);clearTimeout(cleanup);clearTimeout(timeouts);
 if(!opened){
  if(graph){
   const leaving=graph;graph=null;
   if(reduced.matches)leaving.destroy();
   else{graph=leaving;cleanup=setTimeout(()=>{if(graph===leaving){leaving.destroy();graph=null}},390)}
  }
  if(!newPage)window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});
 }else if(graph){graph.update(step-1);bindFigures(host,p.fig)}
 else if(docking&&!reduced.matches){startFigure=setTimeout(()=>attachFigure(p),665)}
 else attachFigure(p);
 if(!docking&&!newPage)sheet.classList.remove('docking');
 if(docking&&!reduced.matches)timeouts=setTimeout(()=>sheet.classList.remove('docking'),1900);
 fit();
 if(newPage)requestAnimationFrame(()=>requestAnimationFrame(()=>{if(sheet.isConnected)sheet.classList.add('settled')}));
 if(mobile.matches&&opened&&!newPage&&!docking){
  const target=$('.proof.active');
  if(target.getBoundingClientRect().bottom>innerHeight-15)requestAnimationFrame(()=>target.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'}));
 }
}
function paint(i,s=0,replay=false,reading=0,preset=""){
 i=Math.min(pages.length-1,Math.max(0,i));
 const p=pages[i],oldStep=step,newPage=ix!==i||replay||(i===ending&&!preset&&location.hash.startsWith('#resolution/'));
 if(newPage){gauss?.destroy();gauss=null}else gauss?.hide();
 ix=i;step=Math.max(0,Math.min(s,count(ix)-1));
 cue=step?lastCue[ix]:Math.max(0,Math.min(reading,lastCue[ix]));
 const hash='#'+p.id+(preset?'/'+preset:step?'/'+step:cue?'/read-'+cue:'');
 historyKey=hash;if(location.hash!==hash)history.replaceState(null,'',hash);
 if(newPage){
  clearTimeout(startFigure);clearTimeout(cleanup);clearTimeout(timeouts);
  graph?.destroy();graph=null;
  const folio=$('#folio');
  folio.hidden=!p.steps.length&&p.fig!=='resolution';
  folio.firstElementChild.textContent=String(i+1);
  folio.setAttribute('aria-label','第 '+(i+1)+' 页');
  folio.style.setProperty('--read',((i+1)*86/pages.length).toFixed(2)+'%');
  page.className=p.fig==='resolution'?'epilogue':p.steps.length?'interior':'front';
  document.body.classList.toggle('intro',!p.steps.length&&p.fig!=='resolution');
  if(p.steps.length)slide(p);else cover(p,preset);
  page.getAnimations().forEach(a=>a.cancel());
  if(!reduced.matches)page.animate([{opacity:.16},{opacity:1}],{duration:600,easing:'ease-out'});
  document.title=(p.id==='start'?'':p.title+' · ')+'整闭整环 · 孟晟';
  window.scrollTo(0,0);
  for(const e of document.querySelectorAll('[data-page]')){
   const active=e.closest('nav')?+e.dataset.page===activeChapter(ix):+e.dataset.page===ix;
   if(active)e.setAttribute('aria-current','page');else e.removeAttribute('aria-current');
  }
 }
 if(p.steps.length)synchronize(p,newPage,oldStep);
}
function move(sign){
 if(step===0&&cue+sign>=0&&cue+sign<=lastCue[ix])paint(ix,0,false,cue+sign);
 else if(step===1&&sign<0)paint(ix,0,false,lastCue[ix]);
 else if(step+sign>=count(ix)){if(ix+1<pages.length)paint(ix+1)}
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
 const linked=e.target.closest('.explaining [data-clause],.explaining [data-jump]');
 if(linked){const target=Number(linked.dataset.clause||linked.dataset.jump);if(target!==step)paint(ix,target);return}
 if(b?.dataset.page!=null){if(menu.open)menu.close();paint(+b.dataset.page)}
});
let touch=null;
const control='.master,[data-jump],button,a,input,select,[role="slider"],[role="button"],.figure:not(.still)';
page.addEventListener('touchstart',e=>{touch=e.target.closest(control)||e.touches.length!==1?null:e.touches[0]},{passive:true});
page.addEventListener('touchend',e=>{
 if(!touch)return;const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
 if(Math.abs(dx)>54&&Math.abs(dx)>1.6*Math.abs(dy)){move(dx<0?1:-1)}touch=null;
},{passive:true});
// Treat a burst of wheel events (including a trackpad's inertial tail) as
// one step. Reversing the wheel starts a new gesture immediately.
let wheelTime=-Infinity,wheelDirection=0,wheelTravel=0,wheelUsed=false;
document.addEventListener('wheel',e=>{
 if(menu.open||e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||e.buttons||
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
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented)return;
 const k=e.key.toLowerCase();
 if(e.target.closest('.clause[role="button"]')&&(k==='enter'||k===' ')&&e.target.dataset.focused==='key'){e.preventDefault();e.target.click();return}
 if(k==='m'){toc();return}
 if(menu.open||e.target.closest('input,select,[contenteditable="true"]'))return;
 if(e.target.closest('.figure canvas,.figure [role="slider"]')&&['arrowleft','arrowright','arrowup','arrowdown','r','home','end'].includes(k))return;
 if(e.target.closest('button,a')&&e.target.matches(':focus-visible')&&['enter',' '].includes(k)&&e.target.matches(':focus')&&e.target.dataset.focused==='key')return;
 if(k==='tab'){document.addEventListener('focusin',ev=>ev.target.dataset.focused='key',{once:true});return}
 if(['arrowright','arrowdown','pagedown','enter',' '].includes(k))move(1);
 else if(['arrowleft','arrowup','pageup','backspace'].includes(k))move(-1);
 else if(k==='home')paint(0);else if(k==='end')paint(pages.length-1,3);
 else if(k==='r')paint(ix,0,true);else if(k==='f'||k==='f11')full();
 else if(k>='1'&&+k<=starts.length&&k.length===1)paint(starts[+k-1]);else return;e.preventDefault();
});
document.addEventListener('pointerdown',e=>{if(e.target.dataset)delete e.target.dataset.focused},true);
function navigate(){
 let [id,n]=location.hash.slice(1).split('/');
 // Keep bookmarks to the former multi-page examples usable.
 if(['cusp','node','cusp-normal','node-normal','node-values','compare'].includes(id)){
  n=id==='cusp'||id==='node'?1:id.endsWith('-normal')&&!(+n>=2)?2:3;
  id=id.startsWith('cusp')?'cusp-ring':'node-ring';
 }
 let i=pages.findIndex(p=>p.id===id);
 const reading=/^read-(\d+)$/.exec(n||'');
 const preset=id==='resolution'&&['k3','e7'].includes(n)?n:'';
 if(i<0)i=Number(id)-1||0;paint(Number.isInteger(i)?i:0,Math.floor(+n||0),i===ending&&ix===ending,reading?+reading[1]:0,preset);
}
page.addEventListener('pointerover',e=>{
 const link=e.target.closest('[data-jump]');if(link)page.querySelector('[data-clause="'+link.dataset.jump+'"]')?.classList.add('linked');
});
page.addEventListener('pointerout',e=>{
 const link=e.target.closest('[data-jump]');if(link&&!link.contains(e.relatedTarget))page.querySelector('[data-clause="'+link.dataset.jump+'"]')?.classList.remove('linked');
});
window.addEventListener('hashchange',()=>{if(location.hash!==historyKey)navigate()});
window.addEventListener('resize',fit);navigate();document.fonts.ready.then(fit);document.fonts.addEventListener('loadingdone',fit);
})();
