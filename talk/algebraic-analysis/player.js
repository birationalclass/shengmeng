(() => {
'use strict';
const $ = id=>document.getElementById(id);
const svg = d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>';
const ico={prev:'M20 12H4m7-7-7 7 7 7',next:'M4 12h16m-7-7 7 7-7 7',menu:'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',refs:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',close:'M5 5l14 14M5 19 19 5',detail:'M5 19 19 5M6 5h13v13',pause:'M8 4v16m8-16v16',play:'M6 3v18l14-9z',replay:'M3 10a9 9 0 1 1 1 7M3 4v6h6'};
let en=new URL(location.href).searchParams.get('lang')==='en';
const l=(zh,eng)=>en?eng:zh;
let {pages,chapters}=makeTalk(en);
const dialog=$('dialog'),canvas=$('drawing'),ctx=canvas.getContext('2d');
const reduced=matchMedia('(prefers-reduced-motion:reduce)'), pad=i=>String(i).padStart(2,'0');
const animated=new Set(['boundary','extension','wedge','simplex','mesh','surface']);
let index=0,opt=0,t=0,playing=false,dirty=false,time=0,last=0,drag,wide=false;
const at=id=>pages.findIndex(p=>p.id===id);
const maths=new Map();
function math(tex,displayMode=false){
 const key=String(displayMode)+tex;
 if(!maths.has(key))maths.set(key,katex.renderToString(tex,{displayMode,throwOnError:true,strict:'ignore'}));
 return maths.get(key);
}
const block=s=>'<div class="mathline">'+math(s,true)+'</div>';
const rich=s=>s.replace(/\$([^$]+)\$/g,(_,m)=>math(m));
const paragraphs=s=>s.split(/(?<!\\)\|/).map(p=>p.split('$$').map((s,i)=>!s?'':i%2?block(s):'<p>'+rich(s)+'</p>').join('')).join('');
function fit(){
 for(const line of document.querySelectorAll('.mathline')){
   line.style.fontSize='';
   const w=line.clientWidth,k=line.querySelector('.katex-html').getBoundingClientRect().width;
   if(w&&k>w-3)line.style.fontSize=(w-4)/k+'em';
 }
 for(const el of document.querySelectorAll('p .katex')){
   el.style.fontSize='';
   const w=el.parentElement.clientWidth;
   if(w&&el.offsetWidth>w)el.style.fontSize=(w-2)/el.offsetWidth*parseFloat(getComputedStyle(el).fontSize)+'px';
 }
 dirty=true;
}
function icon(id,label,kind=id,word=false){
 const el=$(id);el.title=label;el.setAttribute('aria-label',label);
 el.innerHTML=svg(ico[kind])+(word?'<span>'+label+'</span>':'');
}
function bind(el){for(const b of el.querySelectorAll('[data-index]'))b.onclick=()=>go(+b.dataset.index)}
function init(){
 document.documentElement.lang=l('zh-CN','en');
 $('home').href='https://birationalclass.github.io/shengmeng/talk/?lang='+l('zh','en');
 $('home').title=l('报告目录','Talk archive');
 $('brand').textContent=l('孟晟','Sheng Meng');
 icon('prev',l('上一页','Previous'));icon('next',l('下一页','Next'));
 icon('menu',l('目录','Contents'),'menu',true);icon('full',l('全屏','Fullscreen'));
 icon('refs',l('讲义','Notes'),'refs',true);icon('close',l('关闭','Close'));
 $('lang').textContent=l('EN','中');$('lang').title=l('English','中文');
 $('chapters').setAttribute('aria-label',l('章节','Chapters'));
 $('chapters').innerHTML='<button data-index="0">'+l('关系图','Proof map')+'</button>'+chapters.map((c,i)=>'<button data-index="'+pages.findIndex(p=>p.ch===i+1)+'"><small>'+pad(i+1)+'</small>'+c+'</button>').join('');
 $('progress').innerHTML=pages.map((p,i)=>'<button data-index="'+i+'" title="'+pad(i+1)+' · '+p.title+'" aria-label="'+p.title+'"></button>').join('');
 $('counter').title=l('打开目录','Contents');
 bind($('chapters'));bind($('progress'));
 if(!document.documentElement.requestFullscreen&&!document.webkitFullscreenEnabled)$('full').hidden=true;
}
function modal(title,html){
 $('heading').textContent=title;$('panel').innerHTML=html;bind($('panel'));dialog.showModal();dialog.scrollTop=0;fit();document.fonts.ready.then(fit);
}
function menu(){
 modal(l('目录','Contents'),[pages[0].title,...chapters].map((name,k)=>(k?'<h3>'+pad(k)+'　'+name+'</h3>':'')+'<div class="toc">'+pages.map((p,i)=>p.ch===k?'<button class="'+(index===i?'on':'')+'" data-index="'+i+'"><small>'+pad(i+1)+'</small>'+p.title+'</button>':'').join('')+'</div>').join('')+'<small class="help">'+l('← → 翻页　空格 播放或暂停　H 关系图　M 目录　F 全屏　D 推导','← → Pages · Space Play or pause · H Map · M Contents · F Fullscreen · D Proof')+'</small>');
}
function refs(){
 modal(l('讲义与参考资料','Notes and references'),
 '<h3>'+l('讲义','Lecture notes')+'</h3><p>'+l('孟晟，《代数微积分》及 Green 公式版，微分模、单形上的多项式积分、连续延拓与三角剖分。','Sheng Meng, Algebraic Calculus and its Green’s formula edition. Differentials, polynomial integration, continuous extension and triangulation.')+'</p>'+
 '<h3>'+l('曲面上的 Stokes 公式','Stokes on surfaces')+'</h3><p><a href="https://math.stanford.edu/~conrad/diffgeomPage/handouts/stokesthm.pdf" target="_blank" rel="noopener noreferrer">Brian Conrad · Stokes’ Theorem ↗</a></p><p><a href="https://mathinsight.org/applet/stokes_theorem_choose_surface" target="_blank" rel="noopener noreferrer">Math Insight · Choosing a surface ↗</a></p>');
}
function address(){
 const u=new URL(location.href);
 u.searchParams.set('lang',l('zh','en'));u.hash=index?pages[index].id:'';
 history.replaceState(null,'',u);
}
function drawMap(){
 const {nodes,edges}=proofMap(en);
 const node=([id,head,premise,formula],i)=>'<button data-index="'+at(id)+'" class="node n'+i+'" data-map="n'+i+'"><span class="nodehead"><small>'+pad(i+1)+'</small>'+head+'</span><p>'+rich(premise)+'</p><div class="divide"></div>'+block(formula)+'</button>';
 const arrow=([id,a,b],i)=>'<button class="edge e'+i+'" data-map="e'+i+'" aria-label="'+a+' · '+b+'"><span>'+a+'</span><i class="pipe"><i class="link"></i><i class="chevron"></i></i><span>'+b+'</span></button>';
 $('map').innerHTML='<div class="maphead"><div><h1>'+pages[0].title+'</h1><span>'+l('从多项式环到曲面上的 Stokes 公式','From polynomial rings to Stokes on surfaces')+'</span></div><button id="layout">'+svg('M3 7h18M3 17h18M7 3 3 7l4 4m10 2 4 4-4 4')+'<span></span></button></div>'+
 '<div id="pan"><div id="nodes">'+nodes.map((n,i)=>node(n,i)+(edges[i]?arrow(edges[i],i):'')).join('')+'</div></div>'+
 '<div id="explain"></div>';
 bind($('map'));
 const hint=l('点击框体进入讲解，点击箭头查看所用方法。','Choose a box for the lecture or an arrow for the method.');
 const show=key=>{
   for(const e of $('nodes').children)e.classList.toggle('on',e.dataset.map===key);
   const r=key?(key[0]==='n'?nodes:edges)[+key[1]].at(-1):hint;
   $('explain').innerHTML=rich(r);
 };
 for(const e of $('nodes').children){
   const key=e.dataset.map;
   e.onmouseenter=()=>show(key);e.onfocus=()=>show(key);
   if(key[0]==='e')e.onclick=()=>{
     const j=+key[1], [id,a,b,note]=edges[j];
     const ids=[['module','wedge','boundary'],['moments','pairing','dual'],['beta','simplex'],['extension','smooth'],['mesh','surface']][j];
     modal(a+' · '+b,'<div class="inference"><p>'+rich(note)+'</p>'+block(nodes[j+1][3])+'</div><div class="toc">'+ids.map(s=>'<button data-index="'+at(s)+'">'+pages[at(s)].title+svg(ico.next)+'</button>').join('')+'</div>');
   };
 }
 $('nodes').onmouseleave=()=>show('');
 show('');
 const reflow=()=>{$('map').classList.toggle('wide',wide);$('layout').querySelector('span').textContent=wide?l('显示全图','Fit map'):l('横向展开','Horizontal view');$('layout').title=$('layout').textContent;$('layout').setAttribute('aria-label',$('layout').title);fit()};
 $('layout').onclick=()=>{wide=!wide;reflow();$('pan').scrollLeft=0};
 reflow();
 const pan=$('pan');
 pan.onwheel=e=>{if(wide&&pan.scrollWidth>pan.clientWidth&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();pan.scrollLeft+=e.deltaY}};
 let start,swallow=false;
 pan.onpointerdown=e=>{swallow=false;if(wide&&e.pointerType==='mouse'&&e.button===0)start=[e.clientX,pan.scrollLeft]};
 pan.onpointermove=e=>{
   if(!start)return;
   if(Math.abs(e.clientX-start[0])>4){swallow=true;pan.setPointerCapture(e.pointerId)}
   if(swallow)pan.scrollLeft=start[1]-e.clientX+start[0];
 };
 pan.onpointerup=pan.onpointercancel=()=>{start=null};
 pan.addEventListener('click',e=>{if(swallow&&e.detail){e.preventDefault();e.stopPropagation()}swallow=false},true);
}
function simplexProof(){
 const p=String.raw;
 const a=[
  [l('对基元素 $x^ay^b\\,dy$，若 $a>0$，仅斜边有贡献。','For $x^ay^b\\,dy$ with $a>0$, only the hypotenuse contributes.'),p`aJ_2(x^{a-1}y^b)=B_{a,b}.`],
  [l('对 $x^ay^b\\,dx$，若 $b>0$，斜边上 $dx=-dt$。','For $x^ay^b\\,dx$ with $b>0$, use $dx=-dt$ on the hypotenuse.'),p`-bJ_2(x^ay^{b-1})=-B_{a,b}.`],
  [l('对 $y^b\\,dy$，外微分为零。斜边与左边的贡献相消。','For $y^b\\,dy$ the derivative vanishes. The sloping and left edges cancel.'),p`0=\frac1{b+1}-\frac1{b+1}.`],
  [l('对 $x^a\\,dx$，外微分为零。底边与斜边的贡献相消。','For $x^a\\,dx$ the derivative vanishes. The bottom and sloping edges cancel.'),p`0=\frac1{a+1}-\frac1{a+1}.`]
 ][opt];
 return '<p><b>'+l('证明　','Proof. ' )+'</b>'+rich(l('由 $K$-线性，只需检查单项式基。','By $K$-linearity check the monomial basis.'))+'</p><p>'+rich(a[0])+'</p>'+block(a[1]);
}
function setOptions(){
 const p=pages[index];
 if(!animated.has(p.id)){
   $('diagram').innerHTML=algebraDiagram(p.id,opt,en,math,block,rich);
   for(const b of $('diagram').querySelectorAll('[data-cell]'))b.onclick=()=>{
     opt=+b.dataset.cell;const keyboard=b.matches(':focus-visible');setOptions();
     if(keyboard)$('diagram').querySelector('.selected').focus({preventScroll:true});
   };
 }
 if(p.id==='simplex')$('after').innerHTML=simplexProof();
 Array.from($('options').children).forEach((b,i)=>{b.classList.toggle('on',i===opt);b.setAttribute('aria-pressed',String(i===opt))});
 fit();document.fonts.ready.then(fit);
}
function go(n,keep=false){
 if(n<0||n>=pages.length)return;
 if(dialog.open)dialog.close();
 index=n;const p=pages[index],live=animated.has(p.id);
 document.body.classList.toggle('cover',n===0);
 document.body.dataset.id=p.id;
 document.title=(n?p.title+' · ':'')+pages[0].title+' · '+l('孟晟','Sheng Meng');
 if(!keep){
   opt=p.opt||0;t=live&&reduced.matches ? .5 : 0;playing=live&&!reduced.matches;time=0;drag=null;
 }
 $('map').hidden=!!n;$('text').hidden=!n;document.querySelector('figure').hidden=!n;
 $('art').hidden=!live;$('transport').hidden=!live;$('diagram').hidden=live;
 $('diagram').innerHTML='';$('map').innerHTML='';$('text').innerHTML='';
 if(!n)drawMap();
 else{
   canvas.setAttribute('aria-label',p.title+' · '+l('横向拖动控制动画','Drag horizontally to scrub'));
   $('scrub').setAttribute('aria-label',p.title);
   $('text').innerHTML='<h1><span>'+p.ch+'.</span> '+p.title+'</h1><section class="statement"><h3>'+p.kind+' '+p.num+'.</h3><p>'+rich(p.lead)+'</p><div class="formula">'+p.eq.map(block).join('')+'</div></section><div id="after"><p>'+rich(p.end)+'</p></div><button id="detail">'+l('展开推导','Derivation')+svg(ico.detail)+'</button>';
   $('detail').onclick=()=>modal(p.kind+' '+p.num+'　'+p.title,paragraphs(p.more));
   $('options').innerHTML=p.options.map(x=>'<button>'+rich(x)+'</button>').join('');
   Array.from($('options').children).forEach((b,i)=>b.onclick=()=>{
     opt=i;
     if(p.id==='mesh'&&t>.6){t=reduced.matches?.43:0;playing=!reduced.matches}
     setOptions();sync();
   });
   setOptions();
 }
 $('prev').disabled=!index;
 icon('next',index===pages.length-1?l('回到关系图','Back to map'):l('下一页','Next'),index===pages.length-1?'replay':'next');
 $('counter').innerHTML='<b>'+pad(n+1)+'</b><i> / </i>'+pad(pages.length);
 for(const b of $('chapters').children)b.classList.toggle('active',pages[+b.dataset.index].ch===p.ch);
 for(const b of $('progress').children){const j=+b.dataset.index;b.className=j===n?'active':j<n?'seen':'';b.setAttribute('aria-current',j===n?'step':'false')}
 address();sync();fit();document.fonts.ready.then(fit);paint();
 if(!keep){
   window.scrollTo(0,0);
   if(n&&!reduced.matches)for(const el of [$('text'),document.querySelector('figure')])el.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:240,easing:'ease-out'});
 }
}
function label(p){
 switch(p.id){
 case 'extension':return 'n = '+Math.round(8*t);
 case 'surface':return 'a = '+t.toFixed(2);
 default:return Math.round(100*t)+'%';
 }
}
function sync(){
 const k=playing?'pause':t>=1?'replay':'play';
 if($('play').dataset.mode!==k+en){
  icon('play',playing?l('暂停','Pause'):t>=1?l('重播','Replay'):l('播放','Play'),k);$('play').dataset.mode=k+en;
 }
 const v=Math.round(t*1000);$('scrub').value=v;$('scrub').style.setProperty('--progress',v/10+'%');
 $('value').value=label(pages[index]);$('scrub').setAttribute('aria-valuetext',$('value').value);dirty=true;
}
function scrub(x){playing=false;t=Math.min(1,Math.max(0,x));sync()}
function toggle(){if(!index){go(1);return}if(!animated.has(pages[index].id)){go(index+1);return}if(t>=1)t=0;playing=!playing;sync()}
function paint(){
 const p=pages[index], h=520;
 if(!animated.has(p.id)){dirty=false;return}
 const scale=Math.min(3,Math.max(1,Math.ceil(canvas.clientWidth*devicePixelRatio/800)));
 if(canvas.width!==800*scale||canvas.height!==h*scale){canvas.width=800*scale;canvas.height=h*scale}
 ctx.setTransform(scale,0,0,scale,0,0);ctx.clearRect(0,0,800,h);ctx.save();
 const draw=['simplex','mesh','surface'].includes(p.id)?drawStokes:drawAnalysis;
 draw(ctx,p.id,t,opt,time,en);ctx.restore();dirty=false;
}
function frame(now){
 const dt=Math.min(.06,(now-last)/1000);last=now;
 if(!document.hidden&&!dialog.open){
   if(playing){t=Math.min(1,t+dt/(pages[index].id==='mesh'?12:10));if(t===1)playing=false;sync()}
   if(!reduced.matches&&playing)time+=dt;
   if(dirty)paint()
 }
 requestAnimationFrame(frame);
}
function readHash(){go(Math.max(0,at(location.hash.slice(1))))}
$('menu').onclick=$('counter').onclick=menu;$('refs').onclick=refs;
$('full').onclick=async()=>{
 try{
   if(document.fullscreenElement||document.webkitFullscreenElement)await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
   else{const el=document.documentElement;await (el.requestFullscreen||el.webkitRequestFullscreen).call(el)}
 }catch{$('full').hidden=true}
};
$('lang').onclick=()=>{en=!en;({pages,chapters}=makeTalk(en));init();go(index,true)};
$('prev').onclick=()=>go(index-1);$('next').onclick=()=>go((index+1)%pages.length);
$('play').onclick=toggle;$('scrub').oninput=e=>scrub(e.target.value/1000);
$('close').onclick=()=>dialog.close();
dialog.onclick=e=>{
 if(e.target!==dialog)return;
 const r=dialog.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
};
canvas.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 canvas.setPointerCapture(e.pointerId);drag={x:e.clientX,t};scrub(t);
};
canvas.onpointermove=e=>{
 if(!drag||!e.isPrimary)return;
 const dx=(e.clientX-drag.x)/canvas.clientWidth;
 scrub(drag.t+dx*1.45);
};
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>{drag=null};
window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||dialog.open)return;
 if(e.target=== $('scrub')&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
 if(e.key===' '&&e.target.closest('button')&&e.target.matches(':focus-visible'))return;
 const key=e.key.toLowerCase();
 const actions={arrowright:()=>go(index+1),pagedown:()=>go(index+1),arrowleft:()=>go(index-1),pageup:()=>go(index-1),home:()=>go(0),end:()=>go(pages.length-1),' ':toggle,h:()=>go(0),m:menu,f:()=>$('full').click(),d:()=>$('detail')?.click(),r:()=>{if(animated.has(pages[index].id)){t=0;playing=true;sync()}}};
 if(Object.hasOwn(actions,key)){e.preventDefault();actions[key]()}
});
let sw;
window.addEventListener('touchstart',e=>{sw=dialog.open||e.target.closest('button,input,canvas,a,#pan')?null:e.touches[0]},{passive:true});
window.addEventListener('touchend',e=>{if(sw){const a=e.changedTouches[0],x=a.clientX-sw.clientX;if(Math.abs(x)>58&&Math.abs(x)>2*Math.abs(a.clientY-sw.clientY))go(index+(x>0?-1:1));sw=null}},{passive:true});
window.addEventListener('resize',fit);window.addEventListener('hashchange',readHash);
init();readHash();requestAnimationFrame(frame);
})();
