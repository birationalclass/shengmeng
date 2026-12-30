(() => {
'use strict';
const $ = id=>document.getElementById(id);
const svg = d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>';
const ico={prev:'M20 12H4m7-7-7 7 7 7',next:'M4 12h16m-7-7 7 7-7 7',menu:'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',refs:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',close:'M5 5l14 14M5 19 19 5',detail:'M5 19 19 5M6 5h13v13',pause:'M8 4v16m8-16v16',play:'M6 3v18l14-9z',replay:'M3 10a9 9 0 1 1 1 7M3 4v6h6'};
let en=new URL(location.href).searchParams.get('lang')==='en';
const l=(zh,eng)=>en?eng:zh;
let {pages,chapters}=makeTalk(en);
const roman=['I','II','III','IV','V'], pad=n=>String(n).padStart(2,'0');
const dialog=$('dialog'), canvas=$('drawing'), ctx=canvas.getContext('2d');
const reduced=window.matchMedia('(prefers-reduced-motion:reduce)');
let index=0, opt=0, t=0, time=0, playing=false, dirty=true, tilt=0, last=0, lastDraw=0, drag;
const texmap={'∑':'sum','∏':'prod','∫':'int','∂':'partial','≥':'ge','≤':'le','∈':'in','∉':'notin','≠':'ne','∃':'exists','→':'to','⇒':'Rightarrow','⇔':'Leftrightarrow','∞':'infty','∼':'sim','∧':'wedge','⊕':'oplus','∩':'cap','⊂':'subset','ℓ':'ell','⋯':'cdots','…':'ldots','λ':'lambda','π':'pi','α':'alpha','ε':'varepsilon','ω':'omega','γ':'gamma','η':'eta','σ':'sigma','Δ':'Delta','ℚ':'mathbb{Q}','ℝ':'mathbb{R}','ℤ':'mathbb{Z}'};
function math(s,displayMode=false){
 const src=Array.from(s,x=>texmap[x]?'\\'+texmap[x]+' ':x==='′'?"'":x).join('');
 return katex.renderToString(src,{displayMode,throwOnError:true,strict:'ignore',output:'htmlAndMathml'});
}
function block(s){return '<div class="mathline">'+math(s,true)+'</div>'}
function rich(s){return s.replace(/\$([^$]+)\$/g,(_,m)=>math(m))}
function paragraphs(s){
 const items=s.split(/(\$\$[\s\S]*?\$\$|\$[^$]*?\$)/g);
 return '<p>'+items.map(part=>part.startsWith('$$')?'</p>'+block(part.slice(2,-2))+'<p>':part.startsWith('$')?rich(part):part.replaceAll('|','</p><p>')).join('')+'</p>';
}
function eqs(p){
 const s=p.eq;
 const pos=({powers:s.lastIndexOf('|ℚ'),discs:s.indexOf('|\\left'),digits:s.indexOf('|\\left')})[p.id]??s.indexOf('|');
 return pos<0?block(s):block(s.slice(0,pos))+block(s.slice(pos+1));
}
function fit(){
 document.querySelectorAll('.mathline').forEach(line=>{
   line.style.fontSize='';
   const parent=line.parentElement,css=getComputedStyle(parent);
   const w=parent.clientWidth-parseFloat(css.paddingLeft)-parseFloat(css.paddingRight);
   if(!w)return;
   const k=line.querySelector('.katex-html').getBoundingClientRect().width;
   if(k>w-4)line.style.fontSize=((w-6)/k*100)+'%';
 });
 dirty=true;
}
function icon(id,label,kind=id,word=false){
 const el=$(id);el.title=label;el.setAttribute('aria-label',label);
 el.innerHTML=svg(ico[kind])+(word?'<span>'+label+'</span>':'');
}
function bindLinks(el){
 el.querySelectorAll('[data-index]').forEach(b=>b.onclick=()=>go(+b.dataset.index));
}
function init(){
 document.documentElement.lang=l('zh-CN','en');
 $('home').href='https://birationalclass.github.io/shengmeng/talk/?lang='+l('zh','en');
 $('home').title=l('返回报告目录','Talk archive');
 $('brand').textContent=l('孟晟','Sheng Meng');
 icon('prev',l('上一幕','Previous'));icon('next',l('下一幕','Next'));
 icon('menu',l('目录','Contents'),'menu',true);icon('full',l('全屏','Fullscreen'));
 icon('refs',l('参考资料','Sources'),'refs',true);icon('close',l('关闭','Close'));
 $('lang').textContent=l('EN','中');$('lang').title=l('English','中文');
 $('chapters').setAttribute('aria-label',l('章节','Chapters'));
 $('chapters').innerHTML=chapters.map((c,i)=>'<button data-index="'+pages.findIndex(p=>p.ch===i+1)+'"><small>'+roman[i]+'</small>'+c+'</button>').join('');
 $('progress').innerHTML=pages.map((p,i)=>'<button data-index="'+i+'" title="'+pad(i+1)+' · '+p.title+'" aria-label="'+p.title+'"></button>').join('');
 $('counter').title=l('打开目录','Contents');
 bindLinks($('chapters'));bindLinks($('progress'));
 $('inscription').innerHTML=math('\\displaystyle\\int_M \\! d\\omega\\;=\\!\\int_{\\partial M}\\! \\omega');
 if(!document.documentElement.requestFullscreen&&!document.documentElement.webkitRequestFullscreen)$('full').hidden=true;
}
function address(){
 const u=new URL(location.href);
 u.searchParams.set('lang',l('zh','en'));u.hash=index?pages[index].id:'';
 history.replaceState(null,'',u);
}
function go(n,keep=false){
 if(n<0||n>=pages.length)return;
 if(dialog.open)dialog.close();
 index=n;const p=pages[index];
 document.body.classList.toggle('cover',index===0);
 document.title=(index?p.title+' · ':'')+pages[0].title+' · '+l('孟晟','Sheng Meng');
 if(!keep){
   opt=p.opt||0;t=index&&reduced.matches ? .48 : 0;playing=!!index&&!reduced.matches;
   time=0;tilt=0;drag=null;
 }
 canvas.setAttribute('aria-label',p.title+' · '+l('横向拖动控制动画','Drag horizontally to scrub'));
 $('scrub').setAttribute('aria-label',p.title);
 if(!index){
   $('text').innerHTML='<div class="eyebrow">'+l('孟 晟　 /　Sheng Meng','Sheng Meng　 /　孟 晟')+'</div><h1>'+l('代数学视角下的<span>数学分析</span>','Mathematical Analysis <span>through Algebra</span>')+'</h1><p>'+l('处处导数为零的函数，可以是单射吗？','Can an injective function have zero derivative everywhere?')+'</p><button id="begin">'+l('开始演示','Start talk')+svg(ico.next)+'</button>';
   $('begin').onclick=()=>go(1);
 }else{
   const rank=pages.slice(0,n+1).filter(x=>x.ch===p.ch).length;
   $('text').innerHTML='<div class="eyebrow">'+roman[p.ch-1]+'　'+chapters[p.ch-1]+'　/　'+pad(rank)+'</div><h1>'+p.title+'</h1><p>'+rich(p.lead)+'</p><div class="formula">'+eqs(p)+'</div><p>'+rich(p.end)+'</p><button id="detail" class="detail">'+l('展开推导','Derivation')+svg(ico.detail)+'</button>';
   $('detail').onclick=()=>modal(p.title,paragraphs(p.more));
 }
 $('options').innerHTML=(p.options||[]).map(x=>'<button>'+x+'</button>').join('');
 Array.from($('options').children).forEach((b,i)=>b.onclick=()=>{
   opt=i;
   if(p.id==='mesh'&&t>.6){t=0;playing=!reduced.matches;if(!playing)t=.43}
   setOptions();sync();
 });
 setOptions();
 $('prev').disabled=!index;
 icon('next',index===pages.length-1?l('回到开头','Back to start'):l('下一幕','Next'),index===pages.length-1?'replay':'next');
 $('counter').innerHTML='<b>'+pad(n+1)+'</b><i>/</i>'+pad(pages.length);
 for(const b of $('chapters').children)b.classList.toggle('active',pages[+b.dataset.index].ch===p.ch);
 for(const b of $('progress').children){const j=+b.dataset.index;b.className=j===n?'active':j<n?'seen':'';b.setAttribute('aria-current',j===n?'step':'false')}
 address();sync();fit();document.fonts.ready.then(fit);paint();
 if(!keep){
   window.scrollTo(0,0);
   if(!reduced.matches)for(const el of [$('text'),$('art')])el.animate([{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'});
 }
}
function setOptions(){
 const p=pages[index];
 if(p.id==='simplex'){
   const note=opt?l('固定 $y=s$，沿横线从左端走到斜边。这次把一维基本定理用在 $Q$ 上。','Fix $y=s$. Follow a horizontal line from the left to the sloping edge, this time applying the fundamental theorem to $Q$.'):p.lead;
   const result=opt?l('斜边向上，左边向下，正好给出 $Q$ 的端点差。两次切片相加，便是三角形上的 Green 公式。','The sloping edge goes up and the left edge goes down. Add the two slice identities to obtain Green’s formula on the triangle.'):p.end;
   const ps=$('text').querySelectorAll('p');
   ps[0].innerHTML=rich(note);ps[1].innerHTML=rich(result);
   $('text').querySelector('.formula').innerHTML=opt?block('∫_0^{1-s}Q_x(x,s)\\,dx=Q(1-s,s)-Q(0,s)'):eqs(p);
   fit();document.fonts.ready.then(fit);
 }
 if(p.id==='mesh'){
   $('text').querySelector('.formula').innerHTML=opt?block('∫_eω+∫_{-e}ω=0')+block('∑_T∫_T dω=∫_{∂M}ω'):eqs(p);fit();
 }
 Array.from($('options').children).forEach((b,i)=>{b.classList.toggle('on',i===opt);b.setAttribute('aria-pressed',String(i===opt))});
}
function modal(title,html){
 $('heading').textContent=title;$('panel').innerHTML=html;bindLinks($('panel'));dialog.showModal();dialog.scrollTop=0;fit();document.fonts.ready.then(fit);
}
function menu(){
 modal(l('演示目录','Contents'),[pages[0].title,...chapters].map((name,k)=>(k?'<h3>'+roman[k-1]+'　'+name+'</h3>':'')+'<div class="toc">'+pages.map((p,i)=>p.ch===k?'<button class="'+(index===i?'on':'')+'" data-index="'+i+'"><small>'+pad(i+1)+'</small>'+p.title+'</button>':'').join('')+'</div>').join('')+'<small class="help">'+l('← → 翻页　空格 播放或暂停　M 目录　F 全屏　D 推导。拖动画面或进度条控制动画。','← → Navigate　Space Play or pause　M Menu　F Fullscreen　D Derivation. Drag the picture or the slider to scrub.')+'</small>');
}
function refs(){
 const link=(u,text)=>'<a href="'+u+'" target="_blank" rel="noopener noreferrer">'+text+' ↗</a>';
 modal(l('讲义与参考资料','Notes and references'),
 '<h3>'+l('讲义','Lecture notes')+'</h3><p>'+l('孟晟，《p-进数上的数学分析》第 7 页，插零构造。','Sheng Meng, Analysis over the p-adic Numbers, p. 7. The digit-insertion map.')+'</p><p>'+l('孟晟，《代数微积分》及 Green 公式版，微分模、单形积分与三角剖分。','Sheng Meng, Algebraic Calculus and its Green’s formula edition. Differentials, integration on simplices and triangulation.')+'</p>'+
 '<h3>'+l('数学背景','Mathematical background')+'</h3><p>'+link('https://math.mit.edu/~roed/courses/18.782/lectures.html','MIT 18.782 · Lectures 4–5')+'</p><p>'+link('https://math.stanford.edu/~conrad/diffgeomPage/handouts/stokesthm.pdf','Brian Conrad · Stokes’ Theorem')+'</p><p>'+link('https://webhomes.maths.ed.ac.uk/~v1ranick/papers/milnstas.pdf#page=236','Milnor & Stasheff · Characteristic Classes')+'</p>'+
 '<h3>'+l('可视化参考','Visual inspiration')+'</h3><p>'+link('https://www.3blue1brown.com/lessons/essence-of-calculus/','3Blue1Brown · The Essence of Calculus')+'</p><p>'+link('https://theisegoria.github.io/p-adic-numbers/','Isegoria · p-adic numbers')+'</p><p>'+link('https://mathinsight.org/applet/stokes_theorem_choose_surface','Math Insight · Choosing a surface')+'</p><small class="help">'+l('图形与动画由本页代码实时绘制。公式排版使用 KaTeX。','All illustrations are drawn live in the browser. Formulas are typeset with KaTeX.')+'</small>');
}

function label(p){
 switch(p.id){
 case 'root':return 'n = '+(1+Math.round(t*5));
 case 'quotient':return 'u = '+(2*t-1).toFixed(2);
 case 'lift':return 'λ = '+(Math.round(200*t-100)/100).toFixed(2);
 case 'powers':return 'n = '+Math.round(t*6);
 case 'discs':return 'n = '+(1+Math.round(t*4));
 case 'clopen':return 'k = '+(1+Math.round(t*4));
 case 'ivt':return 'n = '+Math.round(8*t);
 case 'digits':return 'r = '+Math.round(5*t);
 case 'secant':return 'h = '+Math.pow(10,-3*t).toFixed(3);
 case 'sum':return 'n = '+Math.round(2*32**t);
 case 'area':return 'h = '+(.8*Math.pow(40,-t)).toFixed(2);
 case 'dual':return 'h = '+(.6-.56*t).toFixed(2);
 case 'moments':case 'simplex':return 's = '+t.toFixed(2);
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
function toggle(){if(!index){go(1);return}if(t>=1)t=0;playing=!playing;sync()}
function paint(){
 const p=pages[index], h=index?520:610;
 const scale=Math.min(3,Math.max(1,Math.ceil(canvas.clientWidth*devicePixelRatio/800)));
 if(canvas.width!==800*scale||canvas.height!==h*scale){canvas.width=800*scale;canvas.height=h*scale}
 ctx.setTransform(scale,0,0,scale,0,0);ctx.clearRect(0,0,800,h);ctx.save();
 const draw=['powers','discs','clopen'].includes(p.id)?drawPadic:['simplex','mesh','surface'].includes(p.id)?drawStokes:drawAnalysis;
 draw(ctx,p.id,t,opt,time,en,tilt);ctx.restore();dirty=false;
}
function frame(now){
 const dt=Math.min(.06,(now-last)/1000);last=now;
 if(!document.hidden&&!dialog.open){
   if(playing){t=Math.min(1,t+dt/(pages[index].id==='mesh'?12:10));if(t===1)playing=false;sync()}
   if(!reduced.matches&&(playing||!index))time+=dt;
   if(dirty||(!index&&!reduced.matches&&now-lastDraw>30)){paint();lastDraw=now}
 }
 requestAnimationFrame(frame);
}
function readHash(){go(Math.max(0,pages.findIndex(p=>p.id===location.hash.slice(1))))}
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
 canvas.setPointerCapture(e.pointerId);drag={x:e.clientX,t,tilt};if(index)scrub(t);
};
canvas.onpointermove=e=>{
 if(!drag||!e.isPrimary)return;
 const dx=(e.clientX-drag.x)/canvas.clientWidth;
 if(index)scrub(drag.t+dx*1.45);else{tilt=drag.tilt+dx*6;dirty=true}
};
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>{drag=null};
window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||dialog.open)return;
 if(e.target=== $('scrub')&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
 if(e.key===' '&&e.target.closest('button')&&e.target.matches(':focus-visible'))return;
 const key=e.key.toLowerCase();
 const actions={arrowright:()=>go(index+1),pagedown:()=>go(index+1),arrowleft:()=>go(index-1),pageup:()=>go(index-1),home:()=>go(0),end:()=>go(pages.length-1),' ':toggle,m:menu,f:()=>$('full').click(),d:()=>$('detail')?.click(),r:()=>{if(index){t=0;playing=true;sync()}}};
 if(Object.hasOwn(actions,key)){e.preventDefault();actions[key]()}
});
let sw;
window.addEventListener('touchstart',e=>{sw=dialog.open||e.target.closest('button,input,canvas,a')?null:e.touches[0]},{passive:true});
window.addEventListener('touchend',e=>{if(sw){const a=e.changedTouches[0],x=a.clientX-sw.clientX;if(Math.abs(x)>58&&Math.abs(x)>2*Math.abs(a.clientY-sw.clientY))go(index+(x>0?-1:1));sw=null}},{passive:true});
window.addEventListener('resize',fit);window.addEventListener('hashchange',readHash);
function sky(){
 const bg=document.createElement('canvas'),dpr=Math.min(2,devicePixelRatio);
 bg.width=innerWidth*dpr;bg.height=innerHeight*dpr;bg.style.cursor='auto';
 const brush=bg.getContext('2d');brush.scale(dpr,dpr);
 for(let k=1;k<=175;k++){
  brush.fillStyle=k%5?'#b2dfff3a':'#b2dfff66';
  brush.beginPath();brush.arc((k*72.6291%100)*innerWidth/100,(k*k*11.1217%100)*innerHeight/100,k%5?.65:1.05,0,Math.PI*2);brush.fill();
 }
 $('sky').replaceChildren(bg);
}
sky();window.addEventListener('resize',sky);
init();readHash();requestAnimationFrame(frame);
})();
