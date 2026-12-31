(() => {
'use strict';
const $ = id=>document.getElementById(id);
const svg = d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>';
const ico={prev:'M20 12H4m7-7-7 7 7 7',next:'M4 12h16m-7-7 7 7-7 7',menu:'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',refs:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',close:'M5 5l14 14M5 19 19 5',detail:'M5 19 19 5M6 5h13v13',replay:'M3 10a9 9 0 1 1 1 7M3 4v6h6'};
const query=new URL(location.href).searchParams;
let en=query.get('lang')==='en',triangle=query.get('dim')==='2';
const l=(zh,eng)=>en?eng:zh;
let {pages,chapters}=makeTalk(en,triangle);
const dialog=$('dialog'),reduced=matchMedia('(prefers-reduced-motion:reduce)'),pad=i=>String(i).padStart(2,'0');
let index=0,wide=false,unmountMap;
const at=id=>pages.findIndex(p=>p.id===id);
const maths=new Map();
function math(tex,displayMode=false){
 const key=String(displayMode)+tex;
 if(maths.size>750)maths.clear();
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
   if(w&&k>w-3)line.style.fontSize=(w-4)/k*parseFloat(getComputedStyle(line).fontSize)+'px';
 }
 for(const el of document.querySelectorAll('p .katex')){
   el.style.fontSize='';
   const w=el.parentElement.clientWidth;
   if(w&&el.offsetWidth>w)el.style.fontSize=(w-2)/el.offsetWidth*parseFloat(getComputedStyle(el).fontSize)+'px';
 }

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
 const dim=$('dimension');
 document.body.classList.toggle('triangle-mode',triangle);
 dim.setAttribute('aria-pressed',String(triangle));
 dim.title=triangle?l('返回一般 n 维单形','Return to the general n-simplex'):l('切换到二维三角形','Switch to the 2D triangle');
 dim.setAttribute('aria-label',dim.title);
 dim.innerHTML=svg(triangle?'M8 5 2 11l6 6M3 11h12a6 6 0 0 1 6 6v2':'M3 20V4l18 16H3Zm0-4h4v4')+
   '<span>'+(triangle?l('返回 n 维','Back to nD'):l('二维三角形','2D triangle'))+'</span>'+
   '<small>'+(triangle?l('n 维','nD'):'2D')+'</small>';
 $('chapters').setAttribute('aria-label',l('章节','Chapters'));
 $('chapters').innerHTML='<button data-index="0">'+l('封面','Cover')+'</button>'+chapters.map((c,i)=>'<button data-index="'+pages.findIndex(p=>p.ch===i+1)+'"><small>'+pad(i+1)+'</small>'+c+'</button>').join('')+'<button data-index="'+at('map')+'">'+l('关系图','Proof map')+'</button>';
 $('progress').innerHTML=pages.map((p,i)=>'<button data-index="'+i+'" title="'+pad(i+1)+' · '+p.title+'" aria-label="'+p.title+'"></button>').join('');
 $('counter').title=l('打开目录','Contents');
 bind($('chapters'));bind($('progress'));
 if(!document.documentElement.requestFullscreen&&!document.webkitFullscreenEnabled)$('full').hidden=true;
}
function modal(title,html){
 $('heading').textContent=title;$('panel').innerHTML=html;bind($('panel'));dialog.showModal();dialog.scrollTop=0;fit();document.fonts.ready.then(fit);
}
function menu(){
 modal(l('目录','Contents'),[pages[0].title,...chapters,''].map((name,k)=>(k&&name?'<h3>'+pad(k)+'　'+name+'</h3>':'')+'<div class="toc">'+pages.map((p,i)=>p.ch===k?'<button class="'+(index===i?'on':'')+'" data-index="'+i+'"><small>'+pad(i+1)+'</small>'+p.title+'</button>':'').join('')+'</div>').join('')+'<small class="help">'+l('← → 翻页　空格 下一页　H 关系图　M 目录　F 全屏　D 推导','← → Pages · Space Next · H Map · M Contents · F Fullscreen · D Proof')+'</small>');
}
function refs(){
 modal(l('讲义与参考资料','Notes and references'),
 '<h3>'+l('讲义','Lecture notes')+'</h3><p>'+l('孟晟，《代数微积分》及 Green 公式版，链复形、微分模、单形上的多项式积分、连续延拓与三角剖分。','Sheng Meng, Algebraic Calculus and its Green’s formula edition. Differentials, polynomial integration, continuous extension and triangulation.')+'</p>'+
 '<h3>'+l('曲面上的 Stokes 公式','Stokes on surfaces')+'</h3><p><a href="https://math.stanford.edu/~conrad/diffgeomPage/handouts/stokesthm.pdf" target="_blank" rel="noopener noreferrer">Brian Conrad · Stokes’ Theorem ↗</a></p><p><a href="https://mathinsight.org/applet/stokes_theorem_choose_surface" target="_blank" rel="noopener noreferrer">Math Insight · Choosing a surface ↗</a></p>');
}
function address(){
 const u=new URL(location.href);
 if(triangle)u.searchParams.set('dim','2');else u.searchParams.delete('dim');
 u.searchParams.set('lang',l('zh','en'));u.hash=index?pages[index].id:'';
 history.replaceState(null,'',u);
}
function drawMap(){
 const {nodes,edges}=proofMap(en,triangle);
 const node=([id,head,premise,formula],i)=>{
   const part=(group,label,body)=>'<span class="'+group+'"><span class="logic-label">'+label+'</span><span class="relation">'+body+'</span></span>';
   return '<div class="slab slot'+i+'"><button data-index="'+at(id)+'" class="node n'+i+'" data-map="n'+i+'" data-id="'+(i===0?'goal':i===5?'end':id)+'">'+
     '<span class="crystal"></span>'+part('premise',l('条件','Given'),'<span class="hintline">'+rich(premise)+'</span>')+
     '<span class="inference"></span>'+part('result',head,'<span class="formula">'+math(formula,true)+'</span>')+'</button></div>';
 };
 const arrow=([id,a,b],i)=>'<button class="edge e'+i+'" data-map="e'+i+'" aria-label="'+a+' · '+b+'"><span>'+a+'</span><span>'+b+'</span></button>';
 $('map').innerHTML='<div class="maphead"><div><h1>'+pages[index].title+'</h1><span>'+l(triangle?'从三角形的链复形到曲面上的 Stokes 公式':'从单形的链复形到曲面上的 Stokes 公式',triangle?'From a triangle to Stokes on surfaces':'From chains to Stokes on surfaces')+'</span></div><button id="layout">'+svg('M3 7h18M3 17h18M7 3 3 7l4 4m10 2 4 4-4 4')+'<span></span></button></div>'+
 '<div id="pan"><div id="nodes">'+nodes.map((n,i)=>node(n,i)+(edges[i]?arrow(edges[i],i):'')).join('')+'</div></div>'+
 '<div id="explain"></div>';
 bind($('map'));
 const hint=l('点击框体进入讲解，点击箭头查看所用方法。','Choose a box for the lecture or an arrow for the method.');
 const show=key=>{
   for(const e of $('nodes').querySelectorAll('[data-map]'))e.classList.toggle('on',e.dataset.map===key);
   const r=key?(key[0]==='n'?nodes:edges)[+key[1]].at(-1):hint;
   $('explain').innerHTML=rich(r);
 };
 for(const e of $('nodes').querySelectorAll('[data-map]')){
   const key=e.dataset.map;
   e.onmouseenter=()=>show(key);e.onfocus=()=>show(key);
   if(key[0]==='e')e.onclick=()=>{
     const j=+key[1], [id,a,b,note]=edges[j];
     const ids=[['module','forms','polynomial','wedge'],['pairing','construction'],['beta','moments','pullback','affine','simplex','dual'],['extension','smooth'],['cochain','assembly','mesh','surface']][j];
     modal(a+' · '+b,'<div class="inference"><p>'+rich(note)+'</p>'+block(nodes[j+1][3])+'</div><div class="toc">'+ids.map(s=>'<button data-index="'+at(s)+'">'+pages[at(s)].title+svg(ico.next)+'</button>').join('')+'</div>');
   };
 }
 $('nodes').onmouseleave=()=>show('');
 show('');
 const reflow=()=>{$('map').classList.toggle('wide',wide);$('layout').querySelector('span').textContent=wide?l('显示全图','Fit map'):l('横向展开','Horizontal view');$('layout').title=$('layout').textContent;$('layout').setAttribute('aria-label',$('layout').title);fit()};
 $('layout').onclick=()=>{wide=!wide;reflow();$('pan').scrollLeft=0};
 reflow();
 const pan=$('pan');
 unmountMap=mountSlabs(pan,reduced);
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
// Link only to calculations and proofs that add to the slide.
const supplemental={
 module:['构造与唯一性','Construction and uniqueness'],
 forms:['面的限制与延拓','Restriction and extension'],
 wedge:['正合性的证明','Proof of exactness'],
 construction:['存在性与唯一性证明','Proof of existence and uniqueness'],
 beta:['面的参数化与符号','Face maps and signs'],
 moments:['递推证明','Proof by recurrence'],
 pullback:['三条边的拉回','Pullbacks to the three edges'],
 affine:['拉回与积分计算','Pullback calculation'],
 simplex:['逐项验证','Check the monomials'],
 extension:['延拓证明','Proof of extension'],
 smooth:['各面的定向与极限','Orientation and limits'],
 cochain:['积分余链与交换图','Integration and the diagram'],
 assembly:['内边的符号','Signs on interior edges']
};
function detailLink(p){
 const label=supplemental[p.id];
 return p.more&&label?'<button id="detail">'+l(...label)+svg(ico.detail)+'</button>':'';
}
function lesson(p){
 const theorem=p.id==='simplex';
 const recall=theorem?'<div class="recall"><button data-index="'+at('pairing')+'">'+l('积分配对的定义','Definition of the pairing')+svg(ico.detail)+'</button>'+paragraphs(p.lead)+p.eq.slice(0,2).map(block).join('')+'</div>':'';
 const lead=theorem?'':Array.isArray(p.lead)
   ?p.lead.map(part=>Array.isArray(part)?'<ul class="axioms">'+part.map(x=>'<li><p>'+rich(x)+'</p></li>').join('')+'</ul>':paragraphs(part)).join('')
   :paragraphs(p.lead);
 const proof=['polynomial','wedge','beta','dual','smooth','cochain','mesh'].includes(p.id);
 const end=proof?'<b>'+l('证明　','Proof. ' )+'</b>'+p.end:p.end;
 return '<h1><span>'+p.ch+'.</span> '+p.title+'</h1>'+recall+
   '<section class="statement"><h3>'+p.kind+' '+p.num+'.</h3>'+lead+'<div class="formula">'+(theorem?p.eq.slice(-1):p.eq).map(block).join('')+'</div></section>'+
   (end?'<div id="after">'+paragraphs(end)+'</div>':'')+detailLink(p);
}
function go(n,keep=false){
 if(n<0||n>=pages.length)return;
 if(dialog.open)dialog.close();
 index=n;
 const p=pages[n],isMap=p.id==='map';
 if(unmountMap){unmountMap();unmountMap=null}
 document.body.classList.toggle('map-view',isMap);
 document.body.dataset.id=p.id;
 document.title=(n?p.title+' · ':'')+pages[0].title+' · '+l('孟晟','Sheng Meng');
 $('map').hidden=!isMap;$('text').hidden=isMap;
 $('map').replaceChildren();$('text').replaceChildren();
 if(isMap)drawMap();
 else{
   if(!n){
     $('text').innerHTML='<h1>'+p.title+'</h1><p>'+l(triangle?'从三角形的链复形到曲面上的 Stokes 公式':'从单形的链复形到曲面上的 Stokes 公式',triangle?'From the chain complex of a triangle to Stokes’ theorem on surfaces':'From the chain complex of a simplex to Stokes’ theorem on surfaces')+'</p>'+
       '<button id="begin" data-index="1">'+l('开始','Begin')+svg(ico.next)+'</button>';
   }else{
     if(p.id==='affine'){
       $('text').innerHTML='<div id="affine-demo"></div><div class="aff-bottom">'+detailLink(p)+'<span>'+p.end+'</span></div>';
       mountAffine($('affine-demo'),p,{l,rich,math,block,fit});
     }else if(p.id==='assembly'){
       $('text').innerHTML='<div id="glue"></div><div class="aff-bottom">'+detailLink(p)+'<span>'+l('边界链','Boundary chain')+'　'+math('c_{\\partial M}=\\sum_{e\\subset\\partial M}[e]')+'</span></div>';
       mountAssembly($('glue'),p,{l,rich,block,fit});
     }else $('text').innerHTML=lesson(p);
     if($('detail'))$('detail').onclick=()=>modal(p.kind+' '+p.num+'　'+p.title,paragraphs(p.more));
   }
   bind($('text'));
 }
 $('prev').disabled=!index;
 icon('next',index===pages.length-1?l('回到封面','Back to cover'):l('下一页','Next'),index===pages.length-1?'replay':'next');
 $('counter').innerHTML='<b>'+pad(n+1)+'</b><i> / </i>'+pad(pages.length);
 for(const b of $('chapters').children)b.classList.toggle('active',pages[+b.dataset.index].ch===p.ch);
 for(const b of $('progress').children){const j=+b.dataset.index;b.className=j===n?'active':j<n?'seen':'';b.setAttribute('aria-current',j===n?'step':'false')}
 address();fit();document.fonts.ready.then(fit);
 if(!keep)window.scrollTo(0,0);
}
function readHash(){go(Math.max(0,at(location.hash.slice(1))))}
$('menu').onclick=$('counter').onclick=menu;$('refs').onclick=refs;
$('full').onclick=async()=>{
 try{
   if(document.fullscreenElement||document.webkitFullscreenElement)await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
   else{const el=document.documentElement;await (el.requestFullscreen||el.webkitRequestFullscreen).call(el)}
 }catch{$('full').hidden=true}
};
function refreshTalk(){
 const id=pages[index].id;
 ({pages,chapters}=makeTalk(en,triangle));
 init();go(at(id),true);
}
$('lang').onclick=()=>{en=!en;refreshTalk()};
$('dimension').onclick=()=>{triangle=!triangle;refreshTalk()};
$('prev').onclick=()=>go(index-1);$('next').onclick=()=>go((index+1)%pages.length);
$('close').onclick=()=>dialog.close();
dialog.onclick=e=>{
 if(e.target!==dialog)return;
 const r=dialog.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
};
window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||dialog.open)return;
 if(e.key===' '&&e.target.closest('button')&&e.target.matches(':focus-visible'))return;
 const key=e.key.toLowerCase();
 const actions={arrowright:()=>go(index+1),pagedown:()=>go(index+1),arrowleft:()=>go(index-1),pageup:()=>go(index-1),home:()=>go(0),end:()=>go(pages.length-1),' ':() => go((index+1)%pages.length),h:()=>go(at('map')),m:menu,f:()=>$('full').click(),d:()=>$('detail')?.click()};
 if(Object.hasOwn(actions,key)){e.preventDefault();actions[key]()}
});
let sw;
window.addEventListener('touchstart',e=>{sw=dialog.open||e.target.closest('button,input,canvas,a,#pan,#affine-demo')?null:e.touches[0]},{passive:true});
window.addEventListener('touchend',e=>{if(sw){const a=e.changedTouches[0],x=a.clientX-sw.clientX;if(Math.abs(x)>58&&Math.abs(x)>2*Math.abs(a.clientY-sw.clientY))go(index+(x>0?-1:1));sw=null}},{passive:true});
window.addEventListener('resize',fit);window.addEventListener('hashchange',readHash);
init();readHash();
})();
