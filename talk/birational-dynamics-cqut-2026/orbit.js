/* Three real views of affine charts of projective orbit closures.
   The animation first displays the finite sample, then the algebraic locus.
   View-space interpolation never substitutes for the actual dynamics. */
(() => {
'use strict';
const motions=window.cqMotions||={};
const {min,max,round,floor,abs,sqrt,sin,cos,hypot,PI,exp}=Math,tau=PI*2;
const clamp=(v,a=0,b=1)=>min(b,max(a,v));
const mix=(x,y,u)=>x+(y-x)*u,ease=x=>(x=clamp(x),x*x*(3-2*x));
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const blend=(x,y,u)=>x.map((v,i)=>mix(v,y[i],u));
const T=t=>2*t*t-1;
function brush(c,S,theme){
 const {ink,dim,paper,accent,bright,metal,contrast,gold}=theme;
 function path(points,color,w=1,alpha=1,dash=[]){
   if(alpha<.002||points.length<2)return;
   c.globalAlpha=clamp(alpha);c.beginPath();c.moveTo(...points[0].slice(0,2));
   for(let i=1;i<points.length;i++)c.lineTo(points[i][0],points[i][1]);
   c.strokeStyle=color;c.lineWidth=w*S;c.setLineDash(dash);c.stroke();
 }
 function circle([x,y],r,fill,a=1,w=0){
   if(a<=.001||r<.01)return;
   c.globalAlpha=clamp(a);c.beginPath();c.arc(x,y,r*S,0,tau);
   if(w){c.lineWidth=w*S;c.strokeStyle=fill;c.setLineDash([]);c.stroke()}
   else{c.fillStyle=fill;c.fill()}
 }
 function gem(p,u,alpha,primary=false){
   const r=primary?7.1:4.2;
   circle(p,(r+5)*u,metal,alpha*.21);
   circle(p,(r+1.9)*u,paper,alpha);
   circle(p,(r+1.8)*u,primary?contrast:gold,alpha*.91,1.08);
   circle(p,r*u,primary?contrast:metal,alpha);
   circle([p[0]-r*.28*S,p[1]-r*.37*S],r*.3*u,'#ffefcc',alpha*.82);
 }
 function label([x,y],txt,color=ink,size=18){
   c.globalAlpha=1;c.font='italic '+max(13,size*S)+'px Georgia,serif';
   c.lineWidth=4*S;c.strokeStyle=paper;c.setLineDash([]);c.textAlign='center';c.textBaseline='middle';
   c.strokeText(txt,x,y);c.fillStyle=color;c.fillText(txt,x,y);
 }
 function axis(p,q,txt){
   const a=Math.atan2(q[1]-p[1],q[0]-p[0]),end=ang=>[q[0]-8*S*cos(a+ang),q[1]-8*S*sin(a+ang)];
   path([p,q],dim,1.05,.58);path([end(.4),q,end(-.4)],dim,1.2,.65);
   label([q[0]+12*S*cos(a),q[1]+12*S*sin(a)],txt,dim,17);
 }
 return {path,circle,gem,label,axis};
}

// The orbit on 4x³−3x=2y²−1 is parametrized before projection, so dragging
// through the crossing preserves the chosen branch. Rational parameters
// exclude 0, ±1/2 and ±1, the rational preperiodic points of a ↦ 2a²−1.
function curves(board,power,state){
 const {canvas,on,theme,request}=board;
 const {accent,bright,contrast,gold,dim,ink,paper}=theme;
 const curve=t=>power?[t*t,t*t*t]:[T(t),t*(4*t*t-3)];
 let a=state?.a??(power?.985:1/3),goal=a,velocity=0,drag=null,nearest=null;
 const bound=t=>power?clamp(t,.13,.9997):clamp(t,-.9998,.9998);
 function valid(t){
   if(!power&&(t===.5||t===-.5||!t))return t+.0000001;
   return bound(t);
 }
 // Moving the seed is a separate operation from iterating the map.
 // Interpolate in the angle, where P(cos u)=(cos 2u,cos 3u), so the
 // point stays on its branch even when it passes through the node.
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let auto=!power&&(state?.auto??!reduced.matches),pause=state?.pause??.4,leg=state?.leg??null;
 if(!power)on(reduced,'change',e=>{
   auto=!e.matches;goal=a;velocity=0;leg=null;request();
 });
 function wander(dt){
   if(pause>0){pause-=dt;return}
   if(!leg){
     const start=Math.acos(bound(a));
     const direction=start<1.08?1:start>PI-1.08?-1:Math.random()<.5?-1:1;
     const end=clamp(start+direction*(.44+Math.random()*.77),.14,PI-.14);
     leg={start,end,time:0,duration:1.4+abs(end-start)*(4+Math.random()*1.2)};
   }
   leg.time+=dt;
   const u=clamp(leg.time/leg.duration);
   goal=valid(cos(mix(leg.start,leg.end,u*u*u*(10+u*(-15+6*u)))));
   if(u===1){leg=null;pause=.9+Math.random()*1.2}
 }
 const xy=e=>{const b=canvas.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
 function move(e){
   if(!nearest||!drag||drag.id!==e.pointerId)return;
   const q=nearest(xy(e)),dt=max(.012,(e.timeStamp-drag.time)*.001);
   const v=clamp((q-goal)/dt,-1.8,1.8);
   velocity=.75*velocity+.25*v;goal=q;drag.time=e.timeStamp;request();
 }
 on(canvas,'pointerdown',e=>{
   if(e.button!==0||!nearest)return;
   e.preventDefault();canvas.setPointerCapture(e.pointerId);
   canvas.style.cursor='grabbing';velocity=0;leg=null;
   drag={id:e.pointerId,time:e.timeStamp};goal=nearest(xy(e));request();
 });
 on(canvas,'pointermove',move);
 const finish=e=>{
   if(!drag||drag.id!==e.pointerId)return;
   if(e.timeStamp-drag.time>90)velocity=0;
   drag=null;pause=3.2;canvas.style.cursor='grab';request();
 };
 for(const event of ['pointerup','lostpointercapture','pointercancel'])on(canvas,event,finish);
 on(canvas,'click',e=>e.stopPropagation());
 board.render(({c,t,dt,W,H,S})=>{
   if(!drag){
     velocity*=exp(-9*dt);goal=bound(goal+velocity*dt);
     if(auto&&t>=2.1)wander(dt);
   }
   const before=a,settle=1-exp(-(power?15:11)*dt);
   if(abs(goal-a)>1e-8)a=valid(a+(goal-a)*settle);
   const speed=abs(a-before)/dt/(power?1:sqrt(max(.015,1-a*a)));
   const {path,circle,gem,label,axis}=brush(c,S,theme);
   const X=W*(power?.116:.5),Y=H*.5;
   const ux=power?W*.718:W*.392,uy=power?H*.375:H*.394;
   const pos=([x,y])=>[X+x*ux,Y-y*uy];
   const at=t=>pos(curve(t));
   nearest=([x,y])=>{
     let best=Infinity,v=a;
     for(let i=0;i<=900;i++){
       const s=power?i/900:(i-450)/450,[px,py]=at(s);
       const dist=(x-px)**2+(y-py)**2+(12*S*(s-goal))**2;
       if(dist<best){best=dist;v=s}
     }
     return valid(v);
   };
   // Coordinate grid confined to the real affine chart.
   const ext=power?1.12:1.11;
   for(let n=-4;n<=4;n++){
     if(!n)continue;
     const v=n/4;
     if(!power||n>0)path([pos([v,-ext]),pos([v,ext])],dim,1,.115);
     path([pos([power?-.06:-ext,v]),pos([ext,v])],dim,1,.115);
   }
   axis([W*.045,Y],[W*.947,Y],'x');axis([X,H*.963],[X,max(H*.072,23*S)],'y');
   for(const i of [-1,1]){
     if(!power||i>0)path([[X+i*ux,Y-4*S],[X+i*ux,Y+4*S]],dim,1,.64);
     path([[X-4*S,Y+i*uy],[X+4*S,Y+i*uy]],dim,1,.64);
   }
   const count=power?10:13,duration=.92;
   const draw=ease((t-duration)/1.17);
   if(draw>0){
    const range=power?1.064:1.021, pts=[];
    for(let j=0;j<=720*draw;j++)pts.push(at(range*(j/360-1)));
    path(pts,bright,9,.13);path(pts,paper,5,.8);path(pts,accent,3.3,.98);
    path(pts.map(([x,y])=>[x-.48*S,y-.55*S]),'#fff2d5',.66,.58);
    if(draw<1)circle(pts[pts.length-1],4,accent);
   }
   // Reduce only the most sensitive high iterates during large motions.
   // No screen-space tweening of orbit positions.
   const nodes=[];let b=a;
   for(let n=0;n<count;n++){
     const reveal=ease((t-.05-n*.76/count)*8);
     if(!reveal)break;
     const p=at(b),fast=!power&&n>=4?1-ease(speed*2**(n-4)*4):1;
     nodes.push([p,reveal,fast]);b=power?b*b:T(b);
   }
   for(let j=nodes.length-1;j>=0;j--){
     const [p,reveal,alpha]=nodes[j];
     if(alpha<.02)continue;
     if(j===0){
       circle(p,14,contrast,.5,1);
       if(t<1.68)circle(p,15+11*ease(t/1.6),contrast,.5*(1-ease(t/1.6)),1.4);
       label([p[0]+(p[0]<W*.72?18:-18)*S,clamp(p[1]-20*S,14,H-12)],'P',contrast,20);
     }
     gem(p,reveal,alpha*reveal,!j);
   }
   return (auto&&!drag)||t<2.13||abs(goal-a)>1e-8||abs(velocity)>1e-5||speed>1e-5;
 });
 board.cleanup.snapshot=()=>({a,auto,pause,leg});
 return board.cleanup;
}

// On z = xy the third coordinate of f is the product of its first two.
// Keep enough guard bits for the expanding real dynamics.
function saddleOrbit(){
 const B=1n<<260n;
 let x=3n*B/5n,y=5n*B/13n;
 const list=[];
 for(let n=0;n<104;n++){
   const u=Number(x)/Number(B),v=Number(y)/Number(B);
   list.push([u,v,u*v]);
   x=2n*x*x/B-B;y=2n*y*y/B-B;
 }
 return list;
}

// Offline depth raster of the saddle, with normals from z - xy.
function surfaceTexture(box,theme){
 const {W,H,D,S,project,rotate,unit}=box;
 const width=round(W*D),height=round(H*D);
 const plate=document.createElement('canvas');plate.width=width;plate.height=height;
 const painter=plate.getContext('2d'),image=painter.createImageData(width,height),pixels=image.data;
 const depth=new Float32Array(width*height);depth.fill(-8);
 const ramp=theme.surface.map(hex),grid=hex(theme.surface[4]);
 const lut=[];
 for(let q=0;q<256;q++){const u=q*4/255,j=min(3,floor(u));lut.push(blend(ramp[j],ramp[j+1],u-j))}
 // A circular chart x²+y² ≤ 2 contains the full real orbit in [−1,1]².
 const N=88;
 function vertex(i,j){
   const a=Math.PI*i/N,r=Math.SQRT2*(2*j/N-1),x=r*cos(a),y=r*sin(a),z=x*y;
   const [sx,sy,d]=project([x,y,z]);
   const len=hypot(x,y,1);
   const [nx,ny,nz]=rotate([-y/len,-x/len,1/len]);
   const silk=max(0,-.32*nx-.6*ny+.73*nz)**12;
   const light=clamp(.41-.26*nx-.18*ny+.085*d+.25*silk+.105*(1-abs(nz))**2);
   return [sx*D,sy*D,d,light,5*(x+y),5*(x-y)];
 }
 function tri(a,b,c){
   const ex=b[0]-a[0],ey=b[1]-a[1],fx=c[0]-a[0],fy=c[1]-a[1];
   const det=ex*fy-fx*ey;
   if(abs(det)<.0001)return;
   const left=max(0,floor(min(a[0],b[0],c[0]))),right=min(width-1,Math.ceil(max(a[0],b[0],c[0])));
   const top=max(0,floor(min(a[1],b[1],c[1]))),bottom=min(height-1,Math.ceil(max(a[1],b[1],c[1])));
   const tx=fy/det,ty=-fx/det,ux=-ey/det,uy=ex/det;
   const w0=clamp(hypot(tx*(b[4]-a[4])+ux*(c[4]-a[4]),ty*(b[4]-a[4])+uy*(c[4]-a[4]))*D*S,.001,.11);
   const w1=clamp(hypot(tx*(b[5]-a[5])+ux*(c[5]-a[5]),ty*(b[5]-a[5])+uy*(c[5]-a[5]))*D*S,.001,.11);
   for(let yy=top;yy<=bottom;yy++){
     const dx=left+.5-a[0],dy=yy+.5-a[1];
     let t=tx*dx+ty*dy,u=ux*dx+uy*dy,q=yy*width+left;
     for(let xx=left;xx<=right;xx++,t+=tx,u+=ux,q++){
       const v=1-t-u;
       if(t< -1e-7||u< -1e-7||v< -1e-7)continue;
       const z=v*a[2]+t*b[2]+u*c[2];if(z<depth[q])continue;
       depth[q]=z;
       const l=v*a[3]+t*b[3]+u*c[3],p=v*a[4]+t*b[4]+u*c[4],r=v*a[5]+t*b[5]+u*c[5];
       const g=clamp(1-min(abs(p-round(p))/w0,abs(r-round(r))/w1));
       const shade=lut[round(255*clamp(l))];
       const offset=4*q,alpha=.37*g;
       pixels[offset]=mix(shade[0],grid[0],alpha);pixels[offset+1]=mix(shade[1],grid[1],alpha);
       pixels[offset+2]=mix(shade[2],grid[2],alpha);pixels[offset+3]=244;
     }
   }
 }
 let prev;
 for(let i=0;i<=N;i++){
   const row=[];
   for(let j=0;j<=N;j++){
     const p=vertex(i,j);row.push(p);const k=j;
     if(!k||!i)continue;
     tri(prev[k-1],prev[k],p);tri(prev[k-1],row[k-1],p);
   }
   prev=row;
 }
 painter.putImageData(image,0,0);
 return {plate,depthAt:(x,y)=>depth[width*floor(y*D)+floor(x*D)]};
}

function surface(board,state){
 const {theme,canvas,on,request}=board,points=saddleOrbit();
 const host=canvas.closest('.board');delete host.dataset.drawn;
 let yaw=state?.yaw??.38,pitch=state?.pitch??.43,vx=0,vy=0,drag=null,tex=null,last='';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let phase=state?.phase??0,blendIn=0,nextFrame=0;
 on(canvas,'pointerdown',e=>{
   blendIn=0;clearTimeout(nextFrame);
   if(e.button!==0)return;
   e.preventDefault();canvas.setPointerCapture(e.pointerId);
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,time:e.timeStamp};
   vx=vy=0;canvas.style.cursor='grabbing';
 });
 on(canvas,'pointermove',e=>{
   if(!drag||drag.id!==e.pointerId)return;
   const d=min(canvas.clientWidth,canvas.clientHeight),dt=max(.012,(e.timeStamp-drag.time)/1000);
   const dx=PI*(e.clientX-drag.x)/d,dy=PI*(e.clientY-drag.y)/d;
   yaw+=dx;pitch=clamp(pitch+dy,-1.37,1.37);
   vx=.64*vx+.36*clamp(dx/dt,-2.75,2.75);vy=.64*vy+.36*clamp(dy/dt,-2.75,2.75);
   Object.assign(drag,{x:e.clientX,y:e.clientY,time:e.timeStamp});request();
 });
 function release(e){
   if(!drag||drag.id!==e.pointerId)return;
   if(e.timeStamp-drag.time>80)vx=vy=0;
   drag=null;canvas.style.cursor='grab';request();
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])on(canvas,type,release);
 on(canvas,'click',e=>e.stopPropagation());
 board.render(({c,t,dt,W,H,D,S})=>{
   const moving=hypot(vx,vy)>.009;
   if(moving&&!drag){
     yaw+=vx*dt;pitch=clamp(pitch+vy*dt,-1.37,1.37);
     const k=exp(-5.45*dt);vx*=k;vy*=k;
   }
   // The reveal ends at 2.26 s. Add only the incremental camera angle,
   // so a released drag never snaps back to an earlier orientation.
   const drift=t>2.55&&!reduced.matches&&!drag&&!moving;
   if(drift){
     blendIn=min(1,blendIn+dt/1.05);
     const before=phase;
     phase+=dt*.29*ease(blendIn);
     yaw+=.175*(sin(phase)-sin(before));
     pitch=clamp(pitch+.048*(sin(1.5*phase)-sin(1.5*before)),-1.37,1.37);
   }else blendIn=0;
   const sa=sin(yaw),ca=cos(yaw),sb=sin(pitch),cb=cos(pitch);
   const unit=min(W/3.42,H/3.83),X=W*.5,Y=H*.49;
   function rotate([x,y,z]){
     const u=y*ca-x*sa;
     return [x*ca+y*sa,-u*sb-z*cb,-u*cb+z*sb];
   }
   function project(p){
     const [u,v,d]=rotate(p);return [X+u*unit,Y+v*unit,d];
   }
   const {path,axis,label,gem,circle}=brush(c,S,theme),{ink,dim,accent,paper,metal,contrast}=theme;
   const quality=(drag||moving)?min(1.28,735/max(W,H)):min(D,(drift?1030:1450)/max(W,H));
   const key=[yaw,pitch,W,H,quality].join('/');
   if(last!==key){tex=surfaceTexture({W,H,D:quality,S,rotate,project,unit},theme);last=key}
   for(let n=-3;n<=3;n++){
     path([project([n*.4,-1.2,-1.02]),project([n*.4,1.2,-1.02])],dim,.8,.12);
     path([project([-1.2,n*.4,-1.02]),project([1.2,n*.4,-1.02])],dim,.8,.12);
   }
   for(let k=0;k<3;k++){
     const pt=l=>project([0,1,2].map(j=>j===k?l:0));
     const [px,py]=pt(1),dx=(px-X)/unit,dy=(py-Y)/unit;
     const bound=min(2.35,1.455/max(.1,hypot(dx,dy)));
     axis(pt(-bound),pt(bound),'xyz'[k]);
   }
   const reveal=state?.drawn?1:ease((t-1.14)/1.12);
   if(reveal===1&&!host.dataset.drawn)host.dataset.drawn='true';
   if(reveal>0){
     c.save();c.globalAlpha=clamp(reveal*1.8);
     if(reveal<1){
       const radius=1.85*unit*reveal;c.beginPath();c.arc(X,Y,radius,0,tau);c.clip();
     }
     c.drawImage(tex.plate,0,0,W,H);c.restore();
   }
   const queue=points.map((p,n)=>({n,p:project(p)})).sort((a,b)=>a.p[2]-b.p[2]);
   for(const {n,p} of queue){
     const a=state?.drawn?1:ease((t-.04-n*.0092)*7);
     if(!a)continue;
     const back=tex.depthAt(...p)>p[2]+.068;
     const opacity=back?1-reveal*.8:1;
     if(!n){
       gem(p,a,back?1-reveal*.39:1,true);
       label([p[0]+15*S,p[1]-17*S],'P',contrast,18);
     }else{
       const r=(n<8?3.7:2.65)*a;
       circle(p,r+1.1,paper,opacity*a*.93);
       circle(p,r,back&&reveal>.5?ink:metal,opacity*a);
     }
   }
   clearTimeout(nextFrame);
   if(drift)nextFrame=setTimeout(request,18);
   return t<2.56||(!drag&&moving);
 });
 const end=()=>{clearTimeout(nextFrame);tex=null;board.cleanup()};end.snapshot=()=>({yaw,pitch,phase,drawn:!!host.dataset.drawn});return end;
}

motions.closures=function(host,{step,lang,math,goStep,state}){
 if(!step)return ()=>{};
 const power=step===1,solid=step===3;
 const opts=solid?[]:[['(x^2,y^2)',power,()=>goStep(0)],['(2x^2-1,2y^2-1)',!power,()=>goStep(1)]];
 const eq=solid?'\\overline{O_f(P)}\\cap\\mathbb A^3=V(z-xy)':power?'y^2=x^3':'4x^3-3x=2y^2-1';
 const title=solid?(lang?'Hyperbolic paraboloid. Drag to rotate.':'双曲抛物面，拖动旋转。'):
   (lang?'Drag the point P along the curve.':'沿曲线拖动初始点 P。');
 const board=motions.plate(host,{math},opts,eq,title,false);
 return solid?surface(board,state):curves(board,power,state);
};
})();
