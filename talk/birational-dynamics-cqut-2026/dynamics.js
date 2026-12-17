/* P¹ and shared math plot frame. All rendered orbits use dynamical coordinates. */
(() => {
'use strict';
const motions=window.cqMotions||={};
const {cos,sin,hypot,min,max,abs,log,exp,sqrt,round,PI}=Math,tau=2*PI;
const clamp=(v,a=0,b=1)=>min(b,max(a,v));
const ease=t=>(t=clamp(t),t*t*(3-2*t));
const mix=(a,b,t)=>a+(b-a)*t,hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
motions.plate=function(host,{math},options,eq,label,replay=true){
 const theme=window.cqTheme.active;
 const {ink,dim,accent,paper,metal,gold,contrast,rule}=theme;
 const events=new AbortController();
 const on=(el,n,fn)=>el.addEventListener(n,fn,{signal:events.signal});
 function node(name,par,css,html){
   const el=document.createElement(name);el.style.cssText=css;
   if(html)el.innerHTML=html;
   par.append(el);return el;
 }
 const root=node('div',host,'position:absolute;inset:0;display:flex;flex-direction:column;isolation:isolate;overflow:hidden;align-items:stretch;user-select:none;-webkit-user-select:none');
 let tabs;
 if(options?.length){
  tabs=node('div',root,'display:flex;justify-content:center;align-items:center;flex:none;gap:1em;line-height:1.2;padding:2px 0 1px;white-space:nowrap');
  for(const [tex,active,activate] of options){
   const btn=node('button',tabs,'position:relative;cursor:pointer;background:transparent;white-space:nowrap;padding:.36em .6em .4em;color:'+(active?accent:dim)+';border:0;border-bottom:'+(active?'2px solid '+metal:'1px solid '+rule)+';transition:background-color 180ms,color 180ms',math(tex));
   btn.type='button';btn.setAttribute('aria-pressed',String(active));
   on(btn,'click',e=>{e.stopPropagation();if(!active)activate()});
   on(btn,'pointerenter',()=>{btn.style.color=contrast;btn.style.backgroundColor=metal+'11'});
   on(btn,'pointerleave',()=>{btn.style.color=active?accent:dim;btn.style.backgroundColor='transparent'});
   on(btn,'keydown',e=>{if([' ','Enter'].includes(e.key))e.stopPropagation()});
  }
 }
 const pane=node('div',root,'position:relative;flex:1 1 auto;min-height:0;min-width:0');
 const canvas=node('canvas',pane,'display:block;position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:'+(replay?'pointer':'grab'));
 const c=canvas.getContext('2d');
 canvas.setAttribute('role','img');canvas.setAttribute('aria-label',label);
 const bottom=node('div',root,'display:flex;justify-content:center;align-items:center;flex:none;gap:.35em;min-height:1.8em;padding:.18em 0 .3em;line-height:1.25;color:'+ink+';white-space:nowrap',math(eq));
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let W=0,H=0,S=1,D=1,ts=0,last=0,raf=0,listener=null,closed=false,dirty=true;
 function tick(time){
   raf=0;if(closed||!W||!H||!listener)return;
   if(!ts)ts=time;
   const t=reduced.matches?1e4:max(0,(time-ts)/1000);
   const dt=last?clamp((time-last)/1000,.001,.05):1/60;last=time;
   c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);
   c.lineCap='round';c.lineJoin='round';c.globalAlpha=1;c.setLineDash([]);c.save();
   const more=listener({c,t,dt,W,H,S,D,dirty});
   c.restore(); dirty=false;
   if(more)request();
 }
 const request=()=>{if(!closed&&!raf)raf=requestAnimationFrame(tick)};
 const restart=()=>{ts=last=0;request()};
 function resize(){
   const width=root.clientWidth,height=root.clientHeight;
   if(width<1||height<1)return;
   const fs=clamp(min(width/28,height/20),13,30);
   for(const strip of [tabs,bottom]){
    if(!strip)continue;
    strip.style.fontSize=fs+'px';
    const left=strip.firstElementChild.getBoundingClientRect(),right=strip.lastElementChild.getBoundingClientRect();
    if(right.right-left.left>width-8)strip.style.fontSize=max(10,fs*(width-12)/(right.right-left.left))+'px';
   }
   W=pane.clientWidth;H=pane.clientHeight;
   if(!W||!H)return;
   S=clamp(min(W/565,H/377),.69,1.8);
   D=min(max(window.devicePixelRatio||1,1.85),2.65,1900/max(W,H));
   const w=round(W*D),h=round(H*D);
   if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;dirty=true}
   request();
 }
 const observer=new ResizeObserver(resize);observer.observe(root);
 document.fonts.ready.then(()=>{if(!closed)resize()});
 if(replay)on(canvas,'click',e=>{e.stopPropagation();restart()});
 on(canvas,'pointerdown',e=>e.stopPropagation());
 return {theme,canvas,on,request,restart,root,bottom,refresh:resize,render(fn){listener=fn;resize()},cleanup(){
   closed=true;observer.disconnect();events.abort();cancelAnimationFrame(raf);listener=null;
   canvas.width=canvas.height=1;root.remove();
 }};
};

// K_f is the non-escaping set. For x²−1 the disk of radius .16 is
// trapped by f². Resolve its boundary at the canvas backing resolution.
const rasters=new Map();
function raster(w,h,unit,basil,theme,scale){
 const key=[w,h,unit,basil,theme.paper,scale].join('|');
 if(rasters.has(key))return rasters.get(key);
 const night=hex(theme.paper)[0]<90;
 const make=()=>{const el=document.createElement('canvas');el.width=w;el.height=h;return el};
 const fill=make(),rim=make(),ctx=fill.getContext('2d'),line=rim.getContext('2d');
 const body=ctx.createImageData(w,h),edge=line.createImageData(w,h);
 const px=body.data,outline=edge.data,lx=(w-1)/2,ly=(h-1)/2;
 const base=hex(night?'#96bdff':'#4f83c3'),gold=hex(night?'#ffda84':'#c18728');
 for(let j=0;j<=ly;j++){
  for(let i=0;i<=lx;i++){
    let x=(i-lx)/unit,y=(ly-j)/unit,rr=x*x+y*y,it=0;
    if(basil)while(rr<=64&&rr>.0256&&it<160){
      const nx=x*x-y*y-1;y*=2*x;x=nx;rr=x*x+y*y;it++;
    }
    if(basil?rr>64:rr>1)continue;
    const p=4*(j*w+i);
    px[p]=base[0];px[p+1]=base[1];px[p+2]=base[2];
    px[p+3]=(night?39:27)+(basil?min(20,it*1.15):11*rr);
    px.copyWithin(4*(j*w+w-1-i),p,p+4);
  }
  px.copyWithin((h-1-j)*4*w,j*4*w,(j+1)*4*w);
 }
 // Subpixel edge centres lie between inside and outside samples.
 // Feather the stroke only; the escaping region has no wash.
 const radius=max(.9,.91*scale),span=Math.ceil(radius+1);
 const kernels=[[],[]];
 for(let k=0;k<2;k++)for(let y=-span;y<=span;y++)for(let x=-span;x<=span;x++){
    const d=hypot(x-(k?0:.5),y-(k?.5:0));
    const a=round(255*ease((radius+.75-d)/1.5));
    if(a)kernels[k].push([4*(w*y+x),a]);
 }
 function trace(p,k){
   for(const [off,a] of kernels[k]){
    const q=p+off;
    if(outline[q+3]>=a)continue;
    outline[q]=gold[0];outline[q+1]=gold[1];outline[q+2]=gold[2];outline[q+3]=a;
   }
 }
 for(let y=span;y<h-span;y++)for(let x=span;x<w-span;x++){
   const p=4*(w*y+x),inside=px[p+3]>0;
   if(inside!==(px[p+7]>0))trace(p,0);
   if(inside!==(px[p+4*w+3]>0))trace(p,1);
 }
 ctx.putImageData(body,0,0);line.putImageData(edge,0,0);
 const image={fill,rim};
 if(rasters.size>=2)rasters.delete(rasters.keys().next().value);
 rasters.set(key,image);return image;
}

// Periodic external angles m/(2^n−1) select inverse branches. Newton's
// method refines each landing point. Retain small residuals with multiplier
// outside the unit circle, deduplicating coincident landing points.
const samples=[];
function repellers(basil){
 const id=+basil;if(samples[id])return samples[id];
 const groups=[],seen=new Set();
 for(let n=1;n<=10;n++){
  const d=2**n-1,layer=[];
  for(let m=0;m<d;m++){
   const theta=tau*m/d;
   let x=cos(theta),y=sin(theta);
   if(basil){
    x*=3;y*=3;
    for(let j=(4+max(0,12-n))*n-1;j>=0;j--){
      const a=x+1,b=y,length=hypot(a,b);
      const target=tau*((m*2**(j%n))%d)/d;
      let u=sqrt(max(0,(length+a)*.5)),v=(b<0?-1:1)*sqrt(max(0,(length-a)*.5));
      if(u*cos(target)+v*sin(target)<0){u=-u;v=-v}
      x=u;y=v;
    }
    let valid=false;
    for(let it=0;it<13;it++){
      let u=x,v=y,dx=1,dy=0;
      for(let j=0;j<n;j++){
       const X=u*u-v*v-1,D=2*(u*dx-v*dy);
       dy=2*(u*dy+v*dx);dx=D;v*=2*u;u=X;
      }
      const ex=u-x,ey=v-y;
      if(hypot(ex,ey)<1e-8){valid=hypot(dx,dy)>1.00001;break}
      dx-=1;const denom=dx*dx+dy*dy;
      if(!Number.isFinite(denom)||denom<1e-12)break;
      x-=(ex*dx+ey*dy)/denom;y-=(ey*dx-ex*dy)/denom;
    }
    if(!valid)continue;
   }
   const key=round(x*1e6)+','+round(y*1e6);
   if(!seen.has(key)){seen.add(key);layer.push([x,y])}
  }
  if(n===1&&basil){const x=(1-sqrt(5))/2;layer.push([x,0]);seen.add(round(x*1e6)+',0')}
  groups.push(layer);
 }
 samples[id]=groups;return groups;
}

// A driven, damped initial condition. Recompute every iterate at the same time.
motions.freeOrbit=function(host,{step,lang,math,state}){
 let end=step===1?4:6,continued=!!state;
 const still=matchMedia('(prefers-reduced-motion: reduce)');
 let extra=step===1?0:1;
 const board=motions.plate(host,{math},[],String.raw`x_{n+1}=f(x_n),\qquad 0\le n<`+end,lang?'Drag the starting point in the complex plane':'在复平面上拖动起点',false);
 const {root,canvas,theme,on,request}=board;
 const {ink,accent,dim,metal,contrast,bright,third,paper,rule}=theme;
 const head=document.createElement('div');
 head.style.cssText='position:relative;text-align:center;color:'+accent+';padding:.35em 0 .55em;font-size:clamp(16px,1.6vw,30px)';
 head.innerHTML=math('f(x)=x^2-1');root.prepend(head);
 const btn=document.createElement('button');head.appendChild(btn);
 btn.style.cssText='position:absolute;top:50%;right:2%;transform:translateY(-50%);color:'+dim+';height:35px;width:35px;border:1px solid '+rule+';border-radius:50%;display:grid;place-items:center;';
 // Keep the automated orbit away from collisions of its first seven labels.
 const autoPos=t=>[.39+.09*cos(t),.3-.08*cos(t)+.05*sin(t)];
 let phase=state?.phase??.91,auto=state?.auto??!matchMedia('(prefers-reduced-motion:reduce)').matches;
 let [x,y]=state?[state.x,state.y]:autoPos(phase);
 let X=x,Y=y,vx=state?.vx||0,vy=state?.vy||0,drag=null,transform=null,age=0;
 let resume=0;
 function icon(){
  btn.title=auto?(lang?'Pause motion':'暂停自动移动'):(lang?'Resume motion':'恢复自动移动');
  btn.setAttribute('aria-label',btn.title);btn.setAttribute('aria-pressed',String(auto));
  btn.innerHTML='<svg viewBox="0 0 24 24" style="width:19px;height:19px" fill="currentColor">'+(auto?'<rect x="6" y="5" width="4" height="14" rx="1.3"/><rect x="14" y="5" width="4" height="14" rx="1.3"/>':'<path d="M7 4l12 8-12 8z"/>')+'</svg>';
 }
 icon();
 on(btn,'click',e=>{e.stopPropagation();auto=!auto;vx=vy=0;X=x;Y=y;resume=0;icon();request()});
 on(btn,'keydown',e=>{if(e.key===' '||e.key==='Enter')e.stopPropagation()});
 function target(e){
  const {cx,cy,u,W,H,S}=transform,r=canvas.getBoundingClientRect();
  X=(clamp(e.clientX-r.left,15,W-15)-cx)/u;
  Y=(cy-clamp(e.clientY-r.top,15,H-max(29,36*S)))/u;
  request()
 }
 on(canvas,'pointerdown',e=>{
  if(!transform||e.button!==0)return;
  e.preventDefault();canvas.setPointerCapture(e.pointerId);drag=e.pointerId;auto=false;icon();canvas.style.cursor='grabbing';target(e);
 });
 on(canvas,'pointermove',e=>{if(drag===e.pointerId)target(e)});
 for(const event of ['pointerup','pointercancel','lostpointercapture'])on(canvas,event,e=>{
   if(drag!==e.pointerId)return;
   drag=null;canvas.style.cursor='grab';X+=clamp(vx*.042,-.085,.085);Y+=clamp(vy*.042,-.085,.085);request()
 });
 on(canvas,'click',e=>e.stopPropagation());
 board.render(({c,W,H,S,t,dt})=>{
  const u=min(W/3.16,H/2.12),cx=W*.565,cy=H*.505;
  transform={cx,cy,u,W,H,S};
  if(auto){phase+=dt*(.52+.09*cos(phase*2));[X,Y]=autoPos(phase);resume+=dt}
  const freq=drag!==null?33:auto?6.7:16.3;
  for(let rem=dt;rem>1e-7;rem-=.006){
   const h=min(.006,rem);
   vx+=((X-x)*freq*freq-1.72*freq*vx)*h;vy+=((Y-y)*freq*freq-1.72*freq*vy)*h;
   x+=vx*h;y+=vy*h;
  }
  const path=(x,y,x2,y2,color,w,alpha)=>{
   c.globalAlpha=alpha;c.strokeStyle=color;c.lineWidth=w*S;c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke();
  };
  const disk=(x,y,r,color,a)=>{c.globalAlpha=a;c.fillStyle=color;c.beginPath();c.arc(x,y,r*S,0,tau);c.fill()};
  const mark=(x,y,txt,color,size,a=1)=>{
    c.font='italic '+max(11,size*S)+'px Georgia,serif';c.globalAlpha=a;c.textAlign='center';c.textBaseline='middle';c.strokeStyle=paper;c.lineWidth=3.1*S;c.strokeText(txt,x,y);c.fillStyle=color;c.fillText(txt,x,y);
  };
  for(let j=-4;j<=4;j++){
    const a=cx+j*u*.5,b=cy+j*u*.5;
    if(j&&a>0&&a<W)path(a,cy-3*S,a,cy+3*S,dim,1,.48);
    if(j&&b>0&&b<H)path(cx-3*S,b,cx+3*S,b,dim,1,.48);
  }
  path(6,cy,W-6,cy,dim,1,.39);path(cx,6,cx,H-6,dim,1,.39);
  mark(W-17*S,cy-14*S,'Re',dim,15);mark(cx+18*S,16*S,'Im',dim,15);
  mark(cx-u,cy+16*S,'−1',dim,14,.65);mark(cx+u,cy+16*S,'1',dim,14,.65);
  const goal=end===6?1:0;
  if(continued)extra=still.matches?goal:clamp(extra+clamp(goal-extra,-dt*2,dt*2),0,1);
  const pts=[];let a=x,b=y;
  for(let j=0;j<=(extra>0?6:end);j++){
    const px=cx+u*a,py=cy-u*b;
    if(!Number.isFinite(px+py)||abs(a)>1e4||abs(b)>1e4)break;
    pts.push([px,py]);[a,b]=[a*a-b*b-1,2*a*b]
  }
  const show=j=>continued?(j<=4?1:ease((extra-.39*(j-5))/.61)):
    ease((t-(step===1?j*.17:max(0,j-4)*.27))/.32+.16);
  const colors=[contrast,accent,third,metal,bright,accent,third];
  for(let j=1;j<pts.length;j++){
    const [x0,y0]=pts[j-1],[x1,y1]=pts[j],d=hypot(x1-x0,y1-y0),fade=show(j);
    if(d<18*S||fade===0)continue;
    const dx=(x1-x0)/d,dy=(y1-y0)/d,offset=min(18*S,d*.114);
    const ax=(x0+x1)*.5-offset*dy,ay=(y0+y1)*.5+offset*dx;
    c.globalAlpha=.28*fade;c.strokeStyle=accent;c.lineWidth=.96*S;c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(ax,ay,x1,y1);c.stroke();
    const hx=(x0+x1+2*ax)/4,hy=(y0+y1+2*ay)/4;
    for(const sign of [-1,1])path(hx,hy,hx-(5.6*dx-2.7*dy*sign)*S,hy-(5.6*dy+2.7*dx*sign)*S,accent,1.04,.51*fade);
  }

  for(let j=0;j<pts.length;j++){
    const [px,py]=pts[j],fade=show(j);
    if(!fade||px<0||px>W||py<0||py>H)continue;
    if(j===0){disk(px,py,19,contrast,.12);disk(px,py,12,contrast,.2)}
    else disk(px,py,11,colors[j],.11*fade);
    disk(px,py,j?6.65:8.75,paper,fade);disk(px,py,j?4.75:6.8,colors[j],fade);disk(px-S,py-1.5*S,j?1.2:1.65,'#fff',.88*fade);
  }
  // Every label uses the same offset. No collision-dependent side switching.
  const below=max(16,22*S);
  for(let j=pts.length-1;j>=0;j--){
    const [px,py]=pts[j],fade=show(j)*ease(min(px,W-px,py,H-py-below)/max(9,11*S));
    if(fade>0)mark(px,py+below,'x'+'₀₁₂₃₄₅₆'[j],j?ink:contrast,j?17:20,fade);
  }
  return auto||extra!==goal||t<1.35||hypot(vx,vy,X-x,Y-y)>1e-6
 });
 board.cleanup.advance=to=>{
   if(step===to)return true;
   step=to;end=step===1?4:6;continued=true;
   // Keep the clock, pointer capture, velocities and mathematical layout.
   const digits=board.bottom.querySelectorAll('.katex-html .mord');
   const digit=digits[digits.length-1],mn=board.bottom.querySelectorAll('mn');
   if(digit)digit.textContent=String(end);
   if(mn.length)mn[mn.length-1].textContent=String(end);
   const source=board.bottom.querySelector('annotation');
   if(source)source.textContent=source.textContent.replace(/[46]$/,String(end));
   board.request();return true;
 };
 board.cleanup.snapshot=()=>({x,y,vx,vy,auto,phase});
 return board.cleanup;
};


motions.orbits=function(host,{step,lang,system,select,math}){
 if(step<4)return ()=>{};
 const basil=system!=='power',julia=step===7;
 let stage=step-4;
 const equation=()=>julia?'x\\in J_f,\\qquad f^n(x)=x,\\quad 1\\le n\\le 10':
  (basil?['x_*=(1-\\sqrt5)/2,\\qquad f(x_*)=x_*','O_f(0)=\\{0,-1\\}','O_f(\\sqrt2)=\\{\\sqrt2,1,0,-1\\}']:
   ['O_f(1)=\\{1\\}','O_f(\\zeta_7)=\\{\\zeta_7,\\zeta_7^2,\\zeta_7^4\\}','O_f(\\zeta_{12})=\\{\\zeta_{12},\\zeta_{12}^2,\\zeta_{12}^4,\\zeta_{12}^8\\}'])[stage];
 const board=motions.plate(host,{math},[['f(x)=x^2',!basil,()=>select('power')],['f(x)=x^2-1',basil,()=>select('basilica')]],equation(),
   julia?(lang?'Julia set and repelling cycles':'Julia 集与排斥周期点'):(lang?'Quadratic dynamics in the complex plane. Click to replay.':'复平面上的二次迭代，点按重播。'),!julia);
 if(!julia){
   const strip=board.root.firstElementChild;
   const domain=document.createElement('span');
   domain.style.cssText='color:'+board.theme.dim+';white-space:nowrap';
   domain.innerHTML=math(String.raw`X=\mathbb P^1_{\mathbb C}`);
   strip.prepend(domain);
 }
 if(julia){board.canvas.style.pointerEvents='none';board.canvas.style.cursor='default';board.canvas.style.touchAction='auto'}
 const {theme}=board,{ink,paper,accent,metal,contrast,dim,gold}=theme;
 const amber='#ffcd72',night=hex(paper)[0]<90;
 let points;
 function seed(){
 const start=basil?[(1-sqrt(5))/2,0,sqrt(2)][stage]:[0,tau/7,tau/12][stage];
 points=[basil?[start,0]:[cos(start),sin(start)]];
 for(let k=0;k<[1,basil?2:3,4,0][stage];k++){
  const [x,y]=points[k];points.push([x*x-y*y-(+basil),2*x*y]);
 }
 }
 seed();
 if(!julia)board.cleanup.advance=to=>{
   if(to<4||to>6)return false;
   if(to===step)return true;
   step=to;stage=step-4;
   seed();board.bottom.innerHTML=math(equation());board.refresh();board.restart();
   return true;
 };
 let image=null,unit;
 const layers=julia?repellers(basil):null;
 if(julia){
   const key=document.createElement('div');
   key.className='juliaKey';
   key.innerHTML='<span><i></i>'+math('K_f')+' '+(lang?'bounded orbits':'轨道有界')+'</span><span><i></i>'+math('J_f=\\partial K_f')+'</span>';
   board.bottom.before(key);
 }
 board.render(({c,W,H,t,S,D,dirty})=>{
  const X=W/2,Y=H/2;
  if(!image||dirty){
   unit=min(W/(basil?3.75:2.63),H/(basil?2.34:2.56));
   image=raster(board.canvas.width,board.canvas.height,unit*D,basil,theme,D*S);
  }
  const pos=([x,y])=>[X+unit*x,Y-unit*y];
  c.globalAlpha=1;
  c.drawImage(image.fill,0,0,W,H);
  function circle(x,y,r,fill,a=1,stroke=0){
   c.globalAlpha=a;c.beginPath();c.arc(x,y,max(0,r*S),0,tau);
   if(stroke){c.strokeStyle=fill;c.lineWidth=stroke*S;c.stroke()}else{c.fillStyle=fill;c.fill()}
  }
  // Minimal complex axes fading to the paper near the edge.
  for(const [x0,y0,x1,y1,tag] of [[6*S,Y,W-6*S,Y,'Re'],[X,H-6*S,X,6*S,'Im']]){
   const g=c.createLinearGradient(x0,y0,x1,y1);
   for(const [u,alpha] of [[0,'00'],[.11,'77'],[.5,'35'],[.9,'77'],[1,'44']])g.addColorStop(u,dim+alpha);
   c.globalAlpha=.7;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.lineWidth=.92*S;c.strokeStyle=g;c.stroke();
   c.fillStyle=dim;c.font='italic '+max(11,14*S)+'px Georgia,serif';c.textAlign=tag==='Re'?'right':'left';c.textBaseline='middle';
   c.fillText(tag,x1+(tag==='Im'?8*S:0),y1+(tag==='Im'?8:-12)*S);
  }
  if(julia){
   c.globalAlpha=ease(t*1.65+.05);
   c.drawImage(image.rim,0,0,W,H);
   for(let n=0;n<layers.length;n++){
    const reveal=(t-.72-n*.26)*2.1;if(reveal<=0)break;
    const layer=layers[n];
    const r=max(1.05,4.8-.48*n);
    c.beginPath();let shown=0;
    for(let j=0;j<layer.length;j++){
     const [x,y]=pos(layer[j]),a=ease(reveal-j*.44/layer.length);
     if(a<=0)continue;
     const sz=(r+sin(a*PI)*1.25)*a*S;
     c.moveTo(x+sz,y);c.arc(x,y,sz,0,tau);shown++;
    }
    if(!shown)continue;
    c.globalAlpha=.98;c.strokeStyle=night?'#2b1b0c':'#673812';c.lineWidth=max(.85,1.05*S);
    c.stroke();c.fillStyle=night?'#fff6cb':'#ffe192';c.fill();
    if(reveal<1.55)for(let j=0;j<layer.length;j+=max(1,round(layer.length/80))){
      const v=ease(reveal-j*.44/layer.length);
      if(v>0&&v<1)circle(...pos(layer[j]),r+v*9,metal,.68*(1-v),1.3);
    }
   }
   return t<4.35;
  }
  const nodes=points.map(pos);
  const time=max(0,(t-.18)/.73),stop=nodes.length-1;
  for(let j=0;j<stop;j++){
   const a=ease(time-j);if(!a)break;
   const [x,y]=nodes[j],[u,v]=nodes[j+1],len=hypot(u-x,v-y);
   const at=t=>{
    if(!stage){const r=21*S;return [x+r*sin(t*tau),y-r*(1-cos(t*tau))]}
    const bow=basil?.32:.092;
    return [mix(x,u,t)-2*bow*t*(1-t)*(v-y),mix(y,v,t)+2*bow*t*(1-t)*(u-x)];
   };
   const arc=new Path2D();arc.moveTo(x,y);
   for(let i=1;i<=64;i++)arc.lineTo(...at(i*a/64));
   const tint=night?'#fff0c7':accent;
   c.globalAlpha=night?.43:.48;c.strokeStyle=tint;c.lineWidth=Math.max(.75,.96*S);c.stroke(arc);
   if(a>.5){
    const h=stage?.59:.47,l=min(5.65*S,stage?len*.108:6*S);
    const [ax,ay]=at(h),[bx,by]=at(h-.014),theta=Math.atan2(ay-by,ax-bx);
    const arrow=new Path2D();
    for(const k of [-1,1]){arrow.moveTo(ax,ay);arrow.lineTo(ax-l*cos(theta+.5*k),ay-l*sin(theta+.5*k))}
    c.globalAlpha=night?.64:.72;c.lineWidth=Math.max(.85,1.1*S);c.stroke(arrow);
   }

  }
  for(let j=0;j<stop;j++){
   const a=ease(2.4*(time-j)+.88);
   if(!a)continue;
   const [x,y]=nodes[j],r=j?5.3:6.3;
   circle(x,y,(r+6)*a,amber,.30);
   circle(x,y,(r+2)*a,'#482b1b');circle(x,y,(r+1)*a,'#fff8e4');
   circle(x,y,r*a,j?'#e8a644':'#ad441a');
   circle(x-1.2*S,y-1.6*S,1.75*a,'#fff8e4',.9);

   c.globalAlpha=a;c.fillStyle=ink;c.strokeStyle=paper;c.lineWidth=4.3*S;
   c.font='italic '+max(13,17*S)+'px Georgia,serif';c.textAlign='center';c.textBaseline='middle';
   const label=!stage?'x∗':'x'+'₀₁₂₃'[j];
   const tx=x,ty=y+max(16,22*S);
   c.strokeText(label,tx,ty);c.fillText(label,tx,ty);
  }
  const phase=time-stop;
  if(phase>=0&&phase<1)circle(...nodes[stop],9+18*phase,metal,1-phase,1.4);
  return phase<1.04;
 });
 return board.cleanup;
};
})();
