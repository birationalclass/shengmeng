// The affine cones on the degree d Veronese embeddings of P^1.
// [u:v]=[cos s:sin s], t=2s. The fibre coordinate r changes sign on
// going once around the base exactly when d is odd. Thus the resolution
// is a cylinder or a Möbius band on real points (truncated to |r| <= 1).
(() => {
'use strict';
const tau=2*Math.PI,{cos,sin,max,min}=Math;
const clamp=v=>max(0,min(1,v));
const ease=t=>{t=clamp(t);return t*t*t*(10+t*(6*t-15))};
// Pigments run from shadow to midtone to reflected light.
const names=['二次锥面','扭三次曲线锥','四次有理正规曲线锥','五次有理正规曲线锥','六次有理正规曲线锥',
 '七次有理正规曲线锥','八次有理正规曲线锥','九次有理正规曲线锥','十次有理正规曲线锥','十一次有理正规曲线锥'];
const samples=[
 ['赤铜导线','42211a','bd5a27','ffe19a', .41,.42, .67, 'wire'],
 ['孔雀丝绸','083952','008d9f','b2fbec',-.64,.71, .99, 'silk'],
 ['冰裂青瓷','103d39','3c9380','c7f5ce', .44,.61, .89, 'glaze'],
 ['紫水晶','362450','8552a5','f0c9ff',-.32,.78,1.03, 'facet'],
 ['鎏金编织','583313','bd811c','fff0b0', .20,.45, .73, 'braid'],
 ['星空天鹅绒','112b5a','265daf','bce9ff',-.32,.89,1.10, 'satin'],
 ['镜面朱漆','51172a','bd303c','ffc69b',-.26,.63, .90, 'lacquer'],
 ['翡翠珠链','073b39','16846c','c2ffe5',-.55,.95,1.09, 'pearl'],
 ['锤纹玫瑰金','572032','be6470','ffdfbc', .23,.60, .75, 'foil'],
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
// Each frequency k in s below satisfies k <= d and k = d mod 2.
// Re/Im (u+iv)^k (u²+v²)^((d-k)/2) are homogeneous forms of degree d.
// This gives an actual linear projection of the cone, not a 2D warp.
// The additional circle is the direction in the graph of the blow-up.
function profile(d,t){
 const x=cos(t),y=sin(t),p=(d/2-1)*t;
 let a,b,z;
 switch(d){
 case 2:a=0;b=.88;z=1.03;break;
 case 3:a=.92*cos(p);b=.29*sin(p);z=1.15*sin(p);break;
 case 4:a=.33*sin(t);b=.83+.15*cos(t);z=.81+.50*cos(2*t);break;
 case 5:a=.93*cos(p);b=.25*sin(p);z=.92*sin(p);break;
 case 6:a=.52*sin(p);b=.74+.28*cos(p);z=.79+.32*sin(3*t);break;
 case 7:a=.84*cos(p);b=.24*cos(t/2);z=.94*sin(p);break;
 case 8:a=.34*cos(p);b=.7+.33*sin(p);z=.67+.48*cos(4*t+.6);break;
 case 9:a=.77*cos(p);b=.26*sin(1.5*t);z=.9*sin(p);break;
 case 10:a=.54*sin(p);b=.72+.21*cos(p);z=.72+.42*sin(5*t);break;
 case 11:a=.8*cos(p);b=.27*sin(p);z=.82*sin(p)+.1*sin(t/2);break;
 }
 return [x,y,a*x-b*y,a*y+b*x,z];
}
function model(i,mini=false){
 const row=samples[i],d=i+2,style=row[7],N=mini?96:style==='silk'||style==='fibre'?288:192;
 const props=Array.from({length:N+1},(_,j)=>profile(d,tau*j/N));
 return {i,d,N,mini,props,pal:palette(row),radius:row[6],style};
}
function fitCanvas(canvas,mini){
 const dpr=mini?2:min(2,max(1.35,devicePixelRatio));
 const width=Math.round(canvas.clientWidth*dpr),height=Math.round(canvas.clientHeight*dpr);
 if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height}
}
window.mountResolution=(page)=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const tex=s=>katex.renderToString(s,{strict:false,throwOnError:true});
 const svg=path=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+path+'</svg>';
 const toggle=[svg('<path fill="currentColor" d="M7 4L20 12 7 20Z"/>'),svg('<path fill="currentColor" d="M6 4h4v16H6zM14 4h4v16H14z"/>')];
 const playAgain=svg('<path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/>');
 const gallery=samples.map((v,i)=>'<button data-model="'+(i+2)+'" title="'+names[i]+' · '+v[0]+'" aria-label="'+names[i]+'，'+v[0]+'"><canvas aria-hidden="true"></canvas><span>'+tex('d='+ (i+2))+'</span></button>').join('');
 page.innerHTML='<section class="resolution">'+
 '<div class="exhibit"><div class="caption"><h1>曲面奇点的解消</h1>'+
 '<div class="coneInfo"></div><div class="blowMap"></div><div class="curveInfo"></div><div class="indexBound"></div></div>'+
 '<div class="sculpture"><div class="modelName" aria-live="polite"><span></span><b></b><small></small></div>'+
 '<div class="modelViewport"><canvas class="master" aria-label="实点的三维投影，拖动旋转，双击恢复视角"></canvas></div>'+
 '<div class="resControls"><button class="resPlay"></button><button class="resReplay" aria-label="重播本例" title="重播本例">'+playAgain+'</button>'+
 '<div class="resScrub"><div><span>锥顶 '+tex('O')+'</span><span>例外曲线 '+tex('E')+'</span></div>'+
 '<input type="range" aria-label="爆破进度" min="0" max="1000" step="1"></div>'+
 '<span class="projection">实点投影 · 拖动旋转</span></div></div></div>'+
 '<div class="contactSheet" hidden role="group" aria-label="十个曲面奇点"></div></section>';
 const $=q=>page.querySelector(q),root=$('.resolution'),range=$('.resScrub input'),play=$('.resPlay');
 let canvas=$('.master'),renderer=null;
 try{renderer=window.createResolutionGL(canvas,profile)}
 catch(e){console.warn('GPU surface preview unavailable',e)}
 if(!renderer){
   const substitute=canvas.cloneNode(false);canvas.replaceWith(substitute);canvas=substitute;
 }
 canvas.dataset.render=renderer?'mesh':'ink';
 let buttons=[],thumbs=[];
 function showGallery(){
  if(buttons.length||closed)return;
  const strip=$('.contactSheet');
  strip.innerHTML=gallery;strip.hidden=false;root.classList.add('finished');
  buttons=Array.from(strip.querySelectorAll('button'));
  thumbs=samples.map((_,i)=>model(i,true));
  buttons.forEach((b,i)=>{
   b.setAttribute('aria-pressed',String(i===current));
   b.onclick=()=>{single=true;select(i,!reduced.matches);control(!reduced.matches)};
  });
  resize();
 }
 const enter=1700,rise=4900,finish=enter+rise,dwell=11100;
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
  range.value=Math.round(h*1000);
  range.style.setProperty('--progress',h*100+'%');
  range.setAttribute('aria-valuetext',h===0?'奇点':h===1?'解消曲面':Math.round(100*h)+'%');
  dirty=true;request();
 }
 function select(i,animate=true){
  // Preserve the last rendered orientation for a short cross-dissolve.
  if(scene&&current!==i&&!reduced.matches&&canvas.width&&canvas.height){
   const prev=document.createElement('canvas');
   prev.width=canvas.width;prev.height=canvas.height;
   prev.getContext('2d').drawImage(canvas,0,0);
   prev.className='previousSurface';prev.setAttribute('aria-hidden','true');
   canvas.after(prev);
   prev.animate([{opacity:1},{opacity:0}],{duration:650,easing:'ease-in-out'}).onfinish=()=>prev.remove();
   canvas.animate([{opacity:0},{opacity:1}],{duration:650,easing:'ease-in-out'});
  }
  current=i;scene=model(i);
  const d=i+2,row=samples[i];
  root.dataset.degree=d;root.style.setProperty('--tone','#'+row[2]);
  buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
  $('.modelName span').textContent=String(i+1).padStart(2,'0')+' / 10';
  $('.modelName b').textContent=names[i];
  $('.modelName small').innerHTML=d===2?tex('A_1')+' 奇点':'复化后 '+tex('\\frac{1}{'+d+'}(1,1)');
  const R='R',gens=d===2?'u^2,uv,v^2':d===3?'u^3,u^2v,uv^2,v^3':'u^{'+d+'},u^{'+(d-1)+'}v,\\ldots,v^{'+d+'}';
  $('.coneInfo').innerHTML=tex(R+'=\\mathbb R['+gens+']');
  const term='u^{'+d+'-i}v^i';
  $('.blowMap').innerHTML=tex('\\pi_0^*:'+R+'\\hookrightarrow\\mathbb R[x,t]')+'<br>'+tex(term+'\\longmapsto xt^i');
  $('.curveInfo').innerHTML=tex('\\pi_\\infty^*:'+R+'\\hookrightarrow\\mathbb R[y,s]')+'<br>'+tex(term+'\\longmapsto ys^{'+d+'-i}');
  $('.indexBound').innerHTML=tex('0\\leq i\\leq '+d);
  if(!reduced.matches)for(const view of root.querySelectorAll('.coneInfo,.blowMap,.curveInfo,.modelName,.indexBound')){
   view.animate([{opacity:.22,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:580,easing:'ease-out'});
  }
  yaw=row[4];pitch=row[5];clock=0;elapsed=animate?0:finish;
  setProgress(animate?0:1);
 }
 function resetView(){yaw=samples[current][4];pitch=samples[current][5];dirty=true;request()}
 function tick(now){
  raf=0;
  if(closed||document.hidden)return;
  const dt=max(0,min(100,now-last));last=now;
  if(playing&&!drag){
   elapsed+=dt;clock+=dt/1000;
   if(single&&elapsed>=finish)control(false);
   else if(elapsed>dwell){
    if(current===9){control(false);showGallery()}
    else select(current+1);
   }
   h=ease((elapsed-enter)/rise);
   if(playing)yaw+=dt*.000087;
   dirty=true
   if(+range.value!==Math.round(1000*h))setProgress(h);
  }
  if(dirty){
   if(renderer)renderer.render(scene,h,yaw,pitch,clock);
   else window.drawSurfaceInk(canvas,scene,h,yaw,pitch,clock);
   dirty=false;
  }
  if(playing&&!drag)request();
 }
 function resize(){
  fitCanvas(canvas,false);
  buttons.forEach((b,i)=>{
   const c=b.firstElementChild,row=samples[i];fitCanvas(c,true);
   window.drawSurfaceInk(c,thumbs[i],1,row[4]+.47,row[5],.2);
  });
  dirty=true;request();
 }
 function togglePlay(){
  single=false;
  if(!playing&&current===9&&elapsed>=dwell){
   $('.contactSheet').hidden=true;$('.contactSheet').replaceChildren();
   root.classList.remove('finished');buttons=[];thumbs=[];select(0);
  }
  control(!playing);
 }
 play.onclick=togglePlay;
 $('.resReplay').onclick=()=>{single=buttons.length>0;select(current);control(true)};

 range.oninput=()=>{
  control(false);setProgress(+range.value/1000);
  let low=0,high=1;
  for(let i=0;i<15;i++){const mid=(low+high)/2;if(ease(mid)<h)low=mid;else high=mid}
  elapsed=enter+rise*(low+high)/2;
 };
 canvas.onpointerdown=e=>{
  if(e.button!==0||drag)return;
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
 canvas.addEventListener('webglcontextrestored',()=>{if(!closed){renderer=window.createResolutionGL(canvas,profile);dirty=true;request()}});

 function visibility(){last=performance.now();if(document.hidden){cancelAnimationFrame(raf);raf=0}else request()}
 const mq=()=>{if(reduced.matches){control(false);setProgress(1);elapsed=finish}};
 select(0,playing);updatePlay();resize();obs.observe(canvas);
 document.addEventListener('visibilitychange',visibility);reduced.addEventListener('change',mq);
 return {destroy(){
  closed=true;cancelAnimationFrame(raf);obs.disconnect();renderer?.dispose();
  document.removeEventListener('visibilitychange',visibility);reduced.removeEventListener('change',mq);
 }};
};
})();
