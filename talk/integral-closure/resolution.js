// Ten real surface charts. Geometry and chart pullbacks are paired in surface-models.js.
(() => {
'use strict';
const tau=2*Math.PI,{max,min}=Math;
const clamp=v=>max(0,min(1,v));
const ease=t=>{t=clamp(t);return t*t*t*(10+t*(6*t-15))};
// Pigments run from shadow to midtone to reflected light.
const catalogue=window.resolutionModels,names=catalogue.map(m=>m.name);
const samples=[
 ['赤铜导线','42211a','bd5a27','ffe19a', .41,.42, .67, 'wire'],
 ['孔雀丝绸','083952','008d9f','b2fbec',-.64,.71, .99, 'silk'],
 ['冰裂青瓷','103d39','3c9380','c7f5ce', .44,.61, .89, 'glaze'],
 ['紫水晶','362450','8552a5','f0c9ff',-.32,.78,1.03, 'facet'],
 ['鎏金编织','583313','bd811c','fff0b0', .20,.45, .73, 'braid'],
 ['星空天鹅绒','112b5a','265daf','bce9ff',-.32,.37,.69, 'satin'],
 ['镜面朱漆','51172a','bd303c','ffc69b', .94,.62, 1.46, 'lacquer'],
 ['翡翠珠链','073b39','16846c','c2ffe5',-.55,.95,1.09, 'pearl'],
 ['锤纹玫瑰金','572032','be6470','ffdfbc',-.39,.94, .75, 'foil'],
 ['虹彩光纤','151d5b','514fbd','b7edff', .28,.93,1.12, 'fibre']
];
const rgb=h=>[0,2,4].map(i=>parseInt(h.slice(i,i+2),16));
function palette(row){
 const pigments=[...row.slice(1,4).map(rgb),[255,254,238]];
 return Array.from({length:256},(_,i)=>{
  const u=i*2.999/255,j=Math.floor(u),a=u-j;
  return 'rgb('+pigments[j].map((v,k)=>Math.round(v+(pigments[j+1][k]-v)*a)).join(',')+')';
 });
}
function model(i,mini=false){
 const row=samples[i],spec=catalogue[i],style=row[7],radius=row[6];
 const N=mini?96:style==='silk'||style==='fibre'?288:192;
 const point=(t,r)=>spec.point(t,r,radius),bounds=[];
 for(let j=0;j<=64;j++)for(let k=-12;k<=12;k++)bounds.push(point(tau*j/64,k/12));
 return {i,material:i+2,N,mini,point,bounds,pal:palette(row),radius,style,openLine:spec.openLine,cross:spec.cross,weighted:spec.weighted};
}
function fitCanvas(canvas,mini){
 const dpr=mini?2:min(2,max(1.35,devicePixelRatio));
 const width=Math.round(canvas.clientWidth*dpr),height=Math.round(canvas.clientHeight*dpr);
 if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height}
}
window.mountResolution=(page,preset)=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const tex=s=>katex.renderToString(s,{strict:false,throwOnError:true});
 const svg=path=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+path+'</svg>';
 const toggle=[svg('<path fill="currentColor" d="M7 4L20 12 7 20Z"/>'),svg('<path fill="currentColor" d="M6 4h4v16H6zM14 4h4v16H14z"/>')];
 const playAgain=svg('<path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/>');
 const gallery=samples.map((v,i)=>'<button data-model="'+(i+1)+'" title="'+names[i]+' · '+v[0]+'" aria-label="'+names[i]+'，'+v[0]+'"><canvas aria-hidden="true"></canvas><span>'+catalogue[i].short+'</span></button>').join('');
 page.innerHTML='<section class="resolution">'+
 '<div class="exhibit"><div class="caption"><div class="blowupCopy"><h1>曲面奇点的解消</h1>'+
 '<div class="resolutionNote"><strong>正规化只是开始。</strong>在高维情形，整闭并不保证光滑。<span class="modelNote"></span>'+
 '<p>爆破映射 '+tex('\\pi')+' 把原曲面上的函数拉回，<wbr>在仿射图上给出<span style="white-space:nowrap">环同态 '+tex('\\pi^*(f)=f\\circ\\pi')+'。</span></p></div>'+
 '<div class="coneInfo"></div><div class="blowMap"></div><div class="curveInfo"></div><div class="indexBound"></div></div>'+
 '<div class="sectionCopy" hidden><h1>K3 曲面的复截面</h1>'+
 '<div class="resolutionNote"><strong>从四个实维度到两个实维度。</strong>在无穷远平面上截取一条复曲线。它避开了结点，解消后仍在 K3 曲面上。</div>'+
 '<div class="coneInfo">'+tex('X^4+Y^4+2Z^4=0')+'</div>'+
 '<div class="sectionFormula">'+tex('Z=1,\\quad(X,Y)=\\dfrac{1+i}{\\sqrt[4]{2}}\\,(u,v)')+'</div>'+
 '<div class="sectionEquation">'+tex('u^4+v^4=1,\\quad u,v\\in\\mathbb C')+'</div>'+
 '<div class="resolutionNote">让复数 '+tex('w')+' 变化，分别取四次根。一般情况下，两组根给出 16 种组合。</div>'+
 '<div class="sectionFormula">'+tex('u^4=\\cos^2 w,\\quad v^4=\\sin^2 w')+'</div></div></div>'+
 '<div class="sculpture"><div class="modelName" aria-live="polite"><span></span><b></b><small></small></div>'+
 '<div class="modelViewport"><canvas class="master" aria-label="实点的三维投影，拖动旋转，双击恢复视角"></canvas></div>'+
 '<div class="resControls"><button class="resPlay"></button><button class="resReplay" aria-label="重播本例" title="重播本例">'+playAgain+'</button>'+
 '<button class="sectionSwitch" hidden></button><span class="projection">实点投影 · 拖动旋转</span></div></div></div>'+
 '<div class="contactSheet" hidden role="group" aria-label="十个曲面奇点"></div></section>';
 const $=q=>page.querySelector(q),root=$('.resolution'),play=$('.resPlay');
 let canvas=$('.master'),renderer=null;
 try{renderer=window.createResolutionGL(canvas)}
 catch(e){console.warn('GPU surface preview unavailable',e)}
 if(!renderer){
   const substitute=canvas.cloneNode(false);canvas.replaceWith(substitute);canvas=substitute;
 }
 canvas.dataset.render=renderer?'mesh':'ink';
 const viewButton=$('.sectionSwitch'),K3=catalogue.findIndex(c=>c.hasSection);
 let buttons=[],thumbs=[],section=false,flight=null,flightTime=0;
 const stopFlight=()=>{flight?.clear();flight=null;flightTime=0};
 function draw(){
  if(renderer)renderer.render(scene,h,yaw,pitch,clock);
  else if(section)window.drawK3Ink(canvas,scene,yaw,pitch);
  else window.drawSurfaceInk(canvas,scene,h,yaw,pitch,clock);
  dirty=false;
 }
 function showGallery(){
  if(buttons.length||closed)return;
  const strip=$('.contactSheet');
  strip.innerHTML=gallery;strip.hidden=false;root.classList.add('finished');
  buttons=Array.from(strip.querySelectorAll('button'));
  thumbs=samples.map((_,i)=>i===K3?window.k3Section('thumb'):model(i,true));
  buttons.forEach((b,i)=>{
   b.setAttribute('aria-pressed',String(i===current));
   b.onclick=()=>{single=true;select(i,!reduced.matches,i===K3);control(!reduced.matches)};
  });
  resize();
 }
 const enter=1920,rise=4900,finish=enter+rise,dwell=11100;
 let single=false,playing=!reduced.matches,current=0,scene,elapsed=playing?0:finish,h=playing?0:1;
 let yaw=0,pitch=0,clock=0,last=performance.now(),raf=0,drag=null,closed=false,dirty=true;
 function updatePlay(){
  play.innerHTML=toggle[Number(playing)];play.title=playing?'暂停演示':'自动轮播';
  play.setAttribute('aria-label',play.title);
 }
 function request(){
  if(!raf&&!closed&&!document.hidden)raf=requestAnimationFrame(tick);
 }
 function control(v){
  playing=v;last=performance.now();updatePlay();request();
 }
 function setProgress(position){
  h=clamp(position);
  dirty=true;request();
 }
 function select(i,animate=true,slice=false){
  const previousTitle=$(section?'.sectionCopy h1':'.blowupCopy h1').getBoundingClientRect();
  const changing=!!scene&&(current!==i||section!==slice);
  stopFlight();
  if(changing&&!reduced.matches&&canvas.width&&canvas.height)
   flight=window.startSurfaceFlight(canvas,i+(slice?16:0));
  current=i;section=slice;
  scene=section?window.k3Section(renderer?'full':'ink'):model(i);
  $('.blowupCopy').hidden=section;$('.sectionCopy').hidden=!section;
  root.classList.toggle('complexSection',section);
  viewButton.hidden=i!==K3;
  viewButton.textContent=section?'查看结点爆破':'Calabi–Yau 视图';
  const row=samples[i],spec=catalogue[i];
  root.dataset.model=i+1;root.style.setProperty('--tone','#'+row[2]);
  buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
  $('.modelName span').textContent=String(i+1).padStart(2,'0')+' / 10';
  $('.modelName b').textContent=names[i];
  $('.modelName small').textContent=section?'Calabi–Yau · 复截面投影':spec.tag;
  canvas.setAttribute('aria-label',(section?'K3 曲面上复截面的三维投影':spec.name+'的实点投影')+'，拖动旋转，双击复位');
  $('.modelNote').textContent=spec.note;
  const formula=(cls,lines=[])=>{
   const el=$(cls);
   el.hidden=!lines.length;
   el.innerHTML=lines.map(line=>'<div>'+tex(line)+'</div>').join('');
  };
  formula('.coneInfo',spec.ring);formula('.blowMap',spec.main);formula('.curveInfo',spec.other);
  formula('.indexBound',spec.bound?[spec.bound]:[]);
  const along=!!spec.openLine&&!spec.cross;
  $('.projection').textContent=section?'三维投影 · 拖动旋转':spec.cross?'z 图实点 · 拖动旋转':along?'参数化实点 · 拖动旋转':'实点投影 · 拖动旋转';
  if(!reduced.matches){
   const title=$(section?'.sectionCopy h1':'.blowupCopy h1');
   if(flight){
    const dy=previousTitle.top-title.getBoundingClientRect().top;
    title.animate([{transform:'translateY('+dy+'px)'},{transform:'translateY(0)'}],{duration:940,easing:'cubic-bezier(.22,.64,.24,1)'});
   }
   const groups=[...root.querySelectorAll(section?'.modelName,.sectionCopy>div':'.modelName,.blowupCopy .resolutionNote,.coneInfo,.blowMap,.curveInfo,.indexBound')];
   groups.forEach((view,j)=>{
    view.getAnimations().forEach(a=>a.cancel());
    view.animate([{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],
      {delay:flight?190+96*j:45*j,duration:flight?980:640,fill:'backwards',easing:'cubic-bezier(.22,.68,.32,1)'});
   });
  }
  resetView();clock=0;elapsed=animate?0:finish;
  setProgress(section||!animate?1:0);
  if(flight){draw();flight.frame(0)}
 }
 function resetView(){yaw=section ? .82 : samples[current][4];pitch=section ? .98 : samples[current][5];dirty=true;request()}
 function tick(now){
  raf=0;
  if(closed||document.hidden)return;
  const dt=max(0,min(100,now-last));last=now;
  if(playing&&!drag){
   elapsed+=dt;clock+=dt/1000;
   if(!single&&current===K3&&!section&&elapsed>dwell)select(K3,true,true);
   else if(single&&!section&&elapsed>=finish)control(false);
   else if(!single&&elapsed>dwell){
    if(current===9){control(false);showGallery()}
    else select(current+1);
   }
   h=section?1:ease((elapsed-enter)/rise);
   if(playing&&!flight)yaw+=dt*(section ? .000068 : .000087);
   if(!flight)dirty=true;
  }
  if(dirty)draw();
  if(flight&&(playing||reduced.matches)){
   flightTime+=dt;
   flight.frame(flightTime/(reduced.matches?1:1850));
   if(flightTime>=1850||reduced.matches){stopFlight();dirty=true;request()}
   else request();
  }
  if(playing&&!drag)request();
 }
 function resize(){
  fitCanvas(canvas,false);
  buttons.forEach((b,i)=>{
   const c=b.firstElementChild,row=samples[i];fitCanvas(c,true);
   if(i===K3)window.drawK3Ink(c,thumbs[i],.86,1.02);
   else window.drawSurfaceInk(c,thumbs[i],1,row[4]+.47,row[5],.2);
  });
  dirty=true;request();
 }
 function togglePlay(){
  if(!playing)single=false;
  if(!playing&&current===9&&elapsed>=dwell){
   $('.contactSheet').hidden=true;$('.contactSheet').replaceChildren();
   root.classList.remove('finished');buttons=[];thumbs=[];select(0);
  }
  control(!playing);
 }
 play.onclick=togglePlay;
 $('.resReplay').onclick=()=>{single=buttons.length>0;select(current);control(true)};
 viewButton.onclick=()=>{
  single=true;select(K3,!reduced.matches,!section);control(!reduced.matches);
 };

 canvas.onpointerdown=e=>{
  if(e.button!==0||drag)return;
  stopFlight();dirty=true;request();
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch};
  canvas.setPointerCapture(e.pointerId);canvas.style.cursor='grabbing';
 };
 canvas.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return;
  yaw=drag.yaw+(e.clientX-drag.x)*.009;
  pitch=max(-1.55,min(1.55,drag.pitch+(e.clientY-drag.y)*.008));
  dirty=true;request();
 };
 canvas.onlostpointercapture=()=>{drag=null;canvas.style.cursor='';last=performance.now();request()};
 canvas.ondblclick=resetView;
 const obs=new ResizeObserver(resize);
 canvas.addEventListener('webglcontextlost',e=>e.preventDefault());
 canvas.addEventListener('webglcontextrestored',()=>{if(!closed){renderer=window.createResolutionGL(canvas);dirty=true;request()}});

 function visibility(){last=performance.now();if(document.hidden){cancelAnimationFrame(raf);raf=0}else request()}
 const mq=()=>{if(reduced.matches){stopFlight();control(false);setProgress(1);elapsed=finish}};
 single=!!preset;
 select(preset==='k3'?K3:preset==='e7'?catalogue.findIndex(c=>c.weighted):0,playing,preset==='k3');
 updatePlay();resize();obs.observe(canvas);
 document.addEventListener('visibilitychange',visibility);reduced.addEventListener('change',mq);
 return {destroy(){
  closed=true;stopFlight();cancelAnimationFrame(raf);obs.disconnect();renderer?.dispose();
  document.removeEventListener('visibilitychange',visibility);reduced.removeEventListener('change',mq);
 }};
};
})();
