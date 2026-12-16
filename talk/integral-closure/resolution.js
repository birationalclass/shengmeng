// The affine cones on the degree d Veronese embeddings of P^1.
// [u:v]=[cos s:sin s], t=2s. The fibre coordinate r changes sign on
// going once around the base exactly when d is odd. Thus the resolution
// is a cylinder or a Möbius band on real points (truncated to |r| <= 1).
(() => {
'use strict';
const tau=2*Math.PI,{cos,sin,abs,sqrt,max,min,pow}=Math;
const clamp=v=>max(0,min(1,v));
const ease=t=>{t=clamp(t);return t*t*t*(10+t*(6*t-15))};
// Pigments run from shadow to midtone to reflected light.
const samples=[
 ['赤铜导线','42211a','bd5a27','ffe19a', .41,.42, .67, 'wire'],
 ['孔雀蓝丝','083952','008d9f','b2fbec',-.64,.71, .99, 'silk'],
 ['青瓷釉线','103d39','3c9380','c7f5ce', .44,.61, .89, 'glaze'],
 ['紫晶棱线','362450','8552a5','f0c9ff',-.32,.78,1.03, 'facet'],
 ['鎏金编线','583313','bd811c','fff0b0', .20,.45, .73, 'braid'],
 ['靛青缎带','112b5a','265daf','bce9ff',-.32,.89,1.10, 'satin'],
 ['朱砂漆线','51172a','bd303c','ffc69b',-.26,.63, .90, 'lacquer'],
 ['松绿珠链','073b39','16846c','c2ffe5',-.55,.95,1.09, 'pearl'],
 ['玫瑰金箔','572032','be6470','ffdfbc', .23,.60, .75, 'foil'],
 ['蓝紫光纤','151d5b','514fbd','b7edff', .28,.93,1.12, 'fibre']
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
function draw(canvas,m,h,yaw,pitch,clock){
 const {d,N,mini,props,pal,radius,style}=m;
 const g=canvas.getContext('2d'),w=canvas.width,H=canvas.height;
 if(!w||!H)return;
 const ca=cos(yaw),sa=sin(yaw),cp=cos(pitch),sp=sin(pitch);
 const K=h*radius;
 // Orthographic camera, common origin and scale for all the rulings.
 const points=[];
 let xMax=0,yMax=0;
 for(const [x,y,X,Y,Z] of props){
  const u=x*ca-y*sa,v=x*sa+y*ca,U=X*ca-Y*sa,V=X*sa+Y*ca;
  const a=u*K,b=v*sp*K,c=v*cp*K,A=U,B=V*sp-Z*cp,C=V*cp+Z*sp;
  xMax=max(xMax,abs(a)+abs(A));yMax=max(yMax,abs(b)+abs(B));
  points.push([a,b,c,A,B,C]);
 }
 const S=min(.466*w/(xMax+.035),.465*H/(yMax+.035)), px=mini?H/82:H/460;
 g.setTransform(1,0,0,1,w/2,H/2);g.clearRect(-w/2,-H/2,w,H);
 const wash=g.createRadialGradient(0,0,0,0,0,min(w,H)*.53);
 wash.addColorStop(0,pal[94]);wash.addColorStop(1,'transparent');
 g.globalAlpha=.073;g.fillStyle=wash;g.fillRect(-w/2,-H/2,w,H);
 g.lineCap='round';g.lineJoin='round';
 function line(x0,y0,x1,y1,color,alpha,width){
  g.strokeStyle=color;g.globalAlpha=alpha;g.lineWidth=width*px;
  g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();
 }
 const wire=style==='wire',silk=style==='silk',braid=style==='braid',pearl=style==='pearl',fibre=style==='fibre',foil=style==='foil',facet=style==='facet',glaze=style==='glaze',satin=style==='satin',lacquer=style==='lacquer';
 const groups=Array.from({length:128},()=>[]),M=mini?8:pearl||braid?28:16;
 const ramp=2/M;
 for(let i=0;i<N;i++){
  const p=points[i],q=points[i+1];
  const depth=p[2]+p[5]*(ramp/2-1);
  const t=tau*i/N,shimmer=.5+.5*cos(t*3+clock*.7);
  for(let j=0;j<M;j++){
   const z=depth+p[5]*ramp*j;
   groups[max(0,min(127,Math.floor(64+z*30)))].push([i,j,z,shimmer]);
  }
 }
 // Depth-sorted surface strips with two-sided diffuse light, directional
 // highlights and material-specific warp, weft, bevel or pearl strokes.
 for(const group of groups)for(const [i,j,z,shimmer] of group){
  const p=points[i],q=points[i+1],r=j*ramp-1;
  const x=(p[0]+p[3]*r)*S,y=(p[1]+p[4]*r)*S;
  const X=x+p[3]*ramp*S,Y=y+p[4]*ramp*S;
  const u=(q[0]+q[3]*r)*S,v=(q[1]+q[4]*r)*S;
  const U=u+q[3]*ramp*S,V=v+q[4]*ramp*S;
  const dx=u-x,dy=v-y,dz=(q[2]-p[2]+(q[5]-p[5])*r)*S;
  const nx=dy*p[5]-dz*p[4],ny=dz*p[3]-dx*p[5],nz=dx*p[4]-dy*p[3];
  const inv=1/(sqrt(nx*nx+ny*ny+nz*nz)||1);
  const diffuse=abs((-.53*nx-.7*ny+.47*nz)*inv);
  const glint=pow(abs((-.28*nx-.35*ny+.893*nz)*inv),foil?8:19);
  const edge=1-abs(nz*inv),near=clamp(.61+z*.33);
  const b=clamp(.09+.35*diffuse+.25*near+.34*glint+.08*edge);
  const k=Math.floor(b*224),pulse=pow(.5+.5*cos(tau*(r*.64-clock*.16)+i*tau*2/N),9);
  if(!pearl||mini){
   const intensity=facet?Math.floor(k/30)*30:foil?k+Math.round(11*cos(i*26+j*119)):k;
   g.fillStyle=pal[intensity];
   g.globalAlpha=mini?.86:satin||foil||lacquer||facet?.82:glaze?.67:silk?.49:wire?.22:.31;
   g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.lineTo(U,V);g.lineTo(u,v);g.closePath();g.fill();
   if(!mini&&(glaze||foil||satin||lacquer||facet)){g.strokeStyle=g.fillStyle;g.lineWidth=.66*px;g.globalAlpha=.58;g.stroke()}
  }
  const ink=pal[max(1,k-57)],shine=pal[min(255,k+55+Math.round(64*pulse))];
  const major=i%(mini?8:wire?6:pearl?4:8)===0;
  if(mini){
   if(major)line(x,y,X,Y,ink,.64,.6);
  }else if(wire||braid){
   if(major){
    line(x,y,X,Y,pal[10],.72,wire?2.8:2.35);
    line(x,y,X,Y,shine,.94,wire?1.3:1.13);
   }else line(x,y,X,Y,i%2?ink:pal[k+24],.57,.63);
   if(braid)line(x,y,U,V,(i+j)%2?ink:shine,.68,.69);
   if(wire&&j%3===1)line(x,y,u,v,pal[k],.65,.75);
  }else if(pearl){
   line(x,y,u,v,pal[k],.52,.87);
   if(major){
    line(x,y,X,Y,ink,.62,.84);
    const radius=px*(1.35+1.3*near);
    g.fillStyle=ink;g.globalAlpha=.94;g.beginPath();g.arc(x,y,radius,0,tau);g.fill();
    g.fillStyle=shine;g.beginPath();g.arc(x-radius*.24,y-radius*.28,radius*.57,0,tau);g.fill();
   }
  }else if(silk||fibre){
   const jitter=.5+.5*sin(i*28.125);
   line(x,y,X,Y,jitter<.42?ink:shine,.37+.49*jitter,(major?1.09:.36)+.30*jitter);
   if(fibre&&major&&pulse>.16)line(x,y,X,Y,pal[232],.25*pulse,3.55);
  }else if(facet){
   if(major)line(x,y,X,Y,shine,.8,1);
   if(i%12===0&&j%4===0)line(x,y,u,v,pal[k],.64,1);
  }else if(foil||satin){
   line(x,y,X,Y,i%3===0?shine:ink,(satin?.28:.2)+shimmer*.1,major?.84:.45);
  }else{
   if(lacquer&&i%5===0||glaze&&i%12===0)line(x,y,X,Y,shine,.62,1);
   if(glaze&&j%2===0)line(x,y,u,v,ink,.35,.72);
  }
  if(!j||j===M-1){
   const first=j===0;
   const ax=first?x:X,ay=first?y:Y,bx=first?u:U,by=first?v:V;
   line(ax,ay,bx,by,pal[23],.84,mini?.82:2.18);
   if(!mini)line(ax,ay,bx,by,shine,.85,.84);
  }
 }
 // Mark the real exceptional curve in the incidence graph. Its image
 // under the blow-down is the vertex, even if other projected lines cross.
 g.globalAlpha=1;
 if(h>.012){
  const rx=K*S,ry=abs(sp)*rx;
  function ellipse(c,width,alpha,start,end){
   g.strokeStyle=c;g.lineWidth=width*px;g.globalAlpha=alpha;
   g.beginPath();g.ellipse(0,0,rx,ry,0,start,end);g.stroke();
  }
  if(!mini){
   const start=sp<0?Math.PI:0,front=start+Math.PI;
   const e=g.createLinearGradient(-rx,0,rx,ry*.25);
   const colors=wire||braid||foil?[15,147,248,90,201,38,169,250,74]:[19,85,185,48,135,246,105,47,143];
   colors.forEach((shade,j)=>e.addColorStop(j/(colors.length-1),pal[shade]));
   // A dashed back half keeps the direction circle legible in projection.
   g.setLineDash([3.3*px,4.25*px]);ellipse('#fffbed',3.5,.76,front,front+Math.PI);
   ellipse(pal[2],1.8,.92,front,front+Math.PI);g.setLineDash([]);
   const W=wire?5.2:pearl?3.7:glaze||satin?6:4.8;
   ellipse('#fffcf2',W+3.2,.87,start,front);
   ellipse(pal[5],W+1.1,.98,start,front);
   ellipse(e,W,1,start,front);
   if(fibre||silk||wire||braid){
    const n=fibre||silk?5:2;
    for(let j=0;j<n;j++){
     g.beginPath();
     for(let k=0;k<=160;k++){
      const v=k/160*Math.PI+start;
      const shift=(braid?1.75*sin(26*v+j*Math.PI):(j-(n-1)/2)*(n===5?1.15:1.87))*px;
      g.lineTo((rx+shift)*cos(v),(ry+shift)*sin(v));
     }
     g.strokeStyle=pal[j%2?47:232];g.lineWidth=(silk?.53:.96)*px;g.globalAlpha=.94;g.stroke();
    }
   }
   if(pearl||facet||foil){
    const count=max(3,Math.round(rx/px*(pearl?.31:facet?.18:.41)));
    for(let j=0;j<=count;j++){
     const v=start+j/count*Math.PI,x=rx*cos(v),y=ry*sin(v),R=px*(pearl?3.47:facet?3.15:1.37);
     g.save();g.translate(x,y);g.rotate(v+Math.PI/4);
     if(pearl){
      const dot=g.createRadialGradient(-R*.33,-R*.5,.1*R,0,0,R);
      dot.addColorStop(0,pal[255]);dot.addColorStop(.48,pal[134]);dot.addColorStop(1,pal[5]);
      g.beginPath();g.arc(0,0,R,0,tau);g.fillStyle=dot;g.fill();
     }else{
      g.fillStyle=j%2?pal[214]:pal[106];g.fillRect(-R,-R,2*R,2*R);
     }
     g.restore();
    }
   }
   const shine=(clock*.15)%1;
   for(let k=0;k<12;k++){
    const mid=start+Math.PI*shine,delta=.19*(1-k/12);
    ellipse(pal[253],(wire||fibre?4:1.6),.095,max(start,mid-delta),min(front,mid+delta));
   }
  }else ellipse('#ffdda1',1.36,.94,0,tau);
 }
 if(!mini){
  const r=max(0,1-h*6);
  if(r){
   const R=33*px,glow=g.createRadialGradient(0,0,0,0,0,R);
   glow.addColorStop(0,'#fff5ae');glow.addColorStop(.29,'#efb849a3');glow.addColorStop(1,'#eab45200');
   g.globalAlpha=r;g.fillStyle=glow;g.fillRect(-R,-R,R*2,R*2);
   g.fillStyle='#fffbe5';g.beginPath();g.arc(0,0,4*px,0,tau);g.fill();
  }
 }
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;
}
window.mountResolution=(page)=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const tex=s=>katex.renderToString(s,{strict:false,throwOnError:true});
 const svg=path=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+path+'</svg>';
 const toggle=[svg('<path fill="currentColor" d="M7 4L20 12 7 20Z"/>'),svg('<path fill="currentColor" d="M6 4h4v16H6zM14 4h4v16H14z"/>')];
 const playAgain=svg('<path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/>');
 const gallery=samples.map((v,i)=>'<button data-model="'+(i+2)+'" title="'+v[0]+' · d = '+(i+2)+'" aria-label="第 '+(i+1)+' 种，'+v[0]+'，d 等于 '+(i+2)+'"><canvas aria-hidden="true"></canvas><span>'+tex('d='+ (i+2))+'</span></button>').join('');
 page.innerHTML='<section class="resolution">'+
 '<div class="exhibit"><div class="caption"><h1>曲面奇点的解消</h1>'+
 '<div class="sampleID"><span></span><i></i><b></b></div>'+
 '<div class="coneInfo"></div><div class="blowMap"></div>'+
 '<div class="curveInfo"></div>'+
 '<div class="resControls"><button class="resPlay"></button><button class="resReplay" aria-label="重播本例" title="重播本例">'+playAgain+'</button>'+
 '<div class="resScrub"><div><span>锥顶 '+tex('O')+'</span><span>例外曲线 '+tex('E')+'</span></div>'+
 '<input type="range" aria-label="吹起进度" min="0" max="1000" step="1"></div></div></div>'+
 '<div class="sculpture"><canvas class="master" aria-label="拖动旋转曲面，双击恢复视角"></canvas>'+
 '<div class="projection">实点的三维投影　·　拖动旋转</div></div></div>'+
 '<div class="contactSheet" role="group" aria-label="十个曲面奇点">'+gallery+'</div></section>';
 const $=q=>page.querySelector(q),root=$('.resolution'),canvas=$('.master'),range=$('.resScrub input'),play=$('.resPlay');
 const buttons=Array.from(root.querySelectorAll('[data-model]'));
 const thumbs=samples.map((_,i)=>model(i,true));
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
  current=i;scene=model(i);
  const d=i+2,row=samples[i];
  root.dataset.degree=d;root.style.setProperty('--tone','#'+row[2]);
  buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
  $('.sampleID span').textContent=String(i+1).padStart(2,'0')+'  /  10';
  $('.sampleID b').textContent=row[0];
  $('.coneInfo').innerHTML='令 '+tex('X_{'+d+'}')+' 为 '+d+' 次有理正规曲线的仿射锥。<br>吹起锥顶 '+tex('O')+'，得到光滑曲面 '+tex('\\widetilde X_{'+d+'}')+'。';
  $('.blowMap').innerHTML=tex('\\pi:\\widetilde X_{'+d+'}=\\operatorname{Bl}_{O}X_{'+d+'}\\longrightarrow X_{'+d+'}');
  $('.curveInfo').innerHTML=tex('\\pi^{-1}(O)=E\\simeq\\mathbb P^1,\\quad E^2=-'+d);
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
    if(current===9)control(false);
    else select(current+1);
   }
   h=ease((elapsed-enter)/rise);
   if(playing)yaw+=dt*.000087;
   dirty=true
   if(+range.value!==Math.round(1000*h))setProgress(h);
  }
  if(dirty){
   draw(canvas,scene,h,yaw,pitch,clock);dirty=false;
  }
  if(playing&&!drag)request();
 }
 function resize(){
  fitCanvas(canvas,false);
  buttons.forEach((b,i)=>{
   const c=b.firstElementChild,row=samples[i];fitCanvas(c,true);
   draw(c,thumbs[i],1,row[4]+.47,row[5],.2);
  });
  dirty=true;request();
 }
 function togglePlay(){
  single=false;
  if(!playing&&current===9&&elapsed>=dwell)select(0);
  control(!playing);
 }
 play.onclick=togglePlay;
 $('.resReplay').onclick=()=>{single=true;select(current);control(true)};
 buttons.forEach((b,i)=>b.onclick=()=>{single=true;select(i,!reduced.matches);control(!reduced.matches)});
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
 function visibility(){last=performance.now();if(document.hidden){cancelAnimationFrame(raf);raf=0}else request()}
 const mq=()=>{if(reduced.matches){control(false);setProgress(1);elapsed=finish}};
 select(0,playing);updatePlay();resize();obs.observe(canvas);
 document.addEventListener('visibilitychange',visibility);reduced.addEventListener('change',mq);
 return {destroy(){
  closed=true;cancelAnimationFrame(raf);obs.disconnect();
  document.removeEventListener('visibilitychange',visibility);reduced.removeEventListener('change',mq);
 }};
};
})();
