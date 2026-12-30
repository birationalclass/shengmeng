/* LC induction. The mesh renderer and slab projection share the same port geometry.
   Here the engraved arrows follow the proof, from assumptions to conclusions. */
(()=> {
'use strict';
/* Static orthographic mesh renderer. The lathed panel seat, recessed bushing and
   collet refer to the 0B panel and plug drawings; proportions adapted for legibility.
   https://web.lemo.com/ged_drw/CD-EGG.0B.306.CLL-02-en.pdf
   https://web.lemo.com/ged_drw/CD-FGG.0B.306.SLAD52-01-en.pdf
   Lighting reference: https://polyhaven.com/a/studio_small_08
   All profiles, meshes and the analytical studio lighting are generated locally. */
const machined=(()=>{
 const PI=Math.PI, {sqrt,cos,sin,min,max,floor,ceil,abs,hypot,exp}=Math;
 const cache=new Map();
 // Studio reflection, with a broad key, a vertical strip and a warm floor.
 function light(nx,ny,nz,metal,ao=1){
   const rx=2*nx*nz, ry=2*ny*nz, rz=2*nz*nz-1;
   const a=ry+.14*rx-.09*rz, b=rx-.24*rz;
   const band=(x,w)=>exp(-x*x/(w*w));
   let v=142-44*ny+16*nz + 103*band(a+.77,.23)+61*band(a+.37,.32)
          -85*band(a-.35,.26)+81*band(a-.84,.22)-33*band(rz+.77,.21)
          +64*band(b+.84,.17)-35*band(b-.78,.19);
   v=metal===1?22+v*.16:metal===2?v*.60+2:metal===3?v*.90+9:v;
   if(metal===3)v=144+.77*(v-144);
   v*=ao;
   const warmth=max(0,ny)*13;
   return [v*.94+warmth-5,v+warmth*.51,v*1.034-warmth*.56];
 }
 function bitmap(w,h,k){
   const cv=document.createElement('canvas'),W=cv.width=ceil(w*k),H=cv.height=ceil(h*k),ctx=cv.getContext('2d');
   const img=ctx.createImageData(W,H),px=img.data,depth=new Float32Array(W*H).fill(-Infinity);
   function tri(a,b,c){
     const x=a[0],y=a[1],dx=b[0]-x,dy=b[1]-y,ex=c[0]-x,ey=c[1]-y,det=dx*ey-dy*ex;
     if(abs(det)<1e-6)return;
     const il=max(0,ceil(min(x,b[0],c[0]))),ir=min(W-1,floor(max(x,b[0],c[0])));
     const iu=max(0,ceil(min(y,b[1],c[1]))),ib=min(H-1,floor(max(y,b[1],c[1])));
     for(let j=iu;j<=ib;j++)for(let i=il;i<=ir;i++){
       const u=((i-x)*ey-(j-y)*ex)/det,v=((j-y)*dx-(i-x)*dy)/det,t=1-u-v;
       if(u<-.00001||v<-.00001||t<-.00001)continue;
       const z=t*a[2]+u*b[2]+v*c[2],index=j*W+i;if(depth[index]>z)continue;
       depth[index]=z;
       for(let s=0;s<3;s++)px[4*index+s]=t*a[3+s]+u*b[3+s]+v*c[3+s];
       px[4*index+3]=255;
     }
   }
   function bridge(A,B){
     for(let i=1;i<A.length;i++){tri(A[i-1],B[i-1],B[i]);tri(B[i],A[i],A[i-1])}
   }
   function vertex(x,y,z,nx,ny,nz,m,ao){
     return [x*k-.5,y*k-.5,z,...light(nx,ny,nz,m,ao)];
   }
   return {bridge,vertex,finish(inlay){
     ctx.putImageData(img,0,0);
     if(inlay){
       ctx.save();ctx.scale(k,k);ctx.globalCompositeOperation='source-atop';
       inlay(ctx);ctx.restore()
     }
     const final=document.createElement('canvas'),dpr=Math.min(3,Math.ceil(devicePixelRatio||1));
     final.width=w*dpr;final.height=h*dpr;
     const c=final.getContext('2d');c.imageSmoothingQuality='high';
     c.drawImage(cv,0,0,final.width,final.height);return final
   }};
 }
 // Revolve the ferrule around the normal to the side face. The ring is
 // seated on the wall at t=0. t<0 is inside the bored glass.
 const ports=new Map();
 function fitting(p,outward,offset){
   const {stem,collar,wire,plugX,plugY}=hardware;
   const q=outward?1:-1;
   const u=outward?p.width:0;
   const A=p.a*q,sa=sin(A),ca=cos(A);
   const depth=u*p.sn-p.d;
   const scale=1/(1-depth*p.inv);
   const cx=q*u*ca*scale,cy=offset*scale;
   const key=[A.toFixed(4),scale.toFixed(4),(cx*p.inv).toFixed(4),(cy*p.inv).toFixed(4)].join('/');
   if(ports.has(key))return ports.get(key);
   const r=bitmap(plugX+30,plugY*2,p.a===0?6:3);
   const profile=[[-1.8,stem,1,.57],[-.2,stem,1,.7],[0,collar-.38,0,.8],
     [.4,collar,0],[1.65,collar,0],[2.25,collar-.46,2],[2.55,5.83,1,.87],
     [2.66,5.24,1,.55],[3.37,5.24,0,.74],[3.75,5.76,0],[5.25,5.76,0],
     [5.8,5.12,2],[6.05,4.8,1,.83],[6.52,4.8,0,.89],[6.82,5,0],
     [7.7,5,0],[8.22,4.42,1],[8.3,wire,3,.76]];
   const segments=p.a===0?84:48;
   function project(x,y,z,nx,ny,nz,m,ao){
     const f=1/(1-(depth+z)*p.inv);
     return r.vertex(plugX+(x+cx*z*p.inv)*f,plugY+(y+cy*z*p.inv)*f,z,nx,ny,nz,m,ao)
   }
   for(let i=1;i<profile.length;i++){
     const [t0,r0,m]=profile[i-1],[t1,r1]=profile[i],d=hypot(t1-t0,r1-r0),na=(r0-r1)/d,nr=(t1-t0)/d;
     const ring=([t,rad,_,ao=1])=>Array.from({length:segments+1},(_,j)=>{
       const theta=2*PI*j/segments,y=cos(theta),z=sin(theta);
       return project(t*ca-rad*z*sa,rad*y,t*sa+rad*z*ca,na*ca-nr*z*sa,nr*y,na*sa+nr*z*ca,m,ao)
     });
     r.bridge(ring(profile[i-1]),ring(profile[i]));
   }
   // A circular strain relief leaves the bore coaxially and turns through
   // the angle of the card before joining the horizontal cable.
   let previous;
   const bend=hardware.bend;
   function sweep(x,z,theta,shade,join=0){
     const sn=sin(theta),cs=cos(theta);
     const ring=Array.from({length:segments+1},(_,j)=>{
       const a=2*PI*j/segments,ny=cos(a),nz=sin(a);
       const v=project(x-wire*nz*sn,wire*ny,z+wire*nz*cs,-nz*sn,ny,nz*cs,3,shade);
       if(join){
         v[0]+=join*((plugX+x)*vScale-.5-v[0]);
         v[1]+=join*((plugY+ny*wire)*vScale-.5-v[1]);
       }
       return v
     });
     if(previous)r.bridge(previous,ring);previous=ring
   }
   const t=profile.at(-1)[0],vScale=p.a===0?6:3;
   const count=max(2,ceil(abs(A)*13));
   for(let i=0;i<=count;i++){
      const b=A*(1-i/count);
      sweep(t*ca+q*bend*(sa-sin(b)),t*sa+q*bend*(cos(b)-ca),b,.73+.27*i/count)
   }
   const zEnd=t*sa+q*bend*(1-ca);
   sweep(16,zEnd,0,1,outward?0:1);sweep(outward?27:20,zEnd,0,1,outward?0:1);
   const surface=r.finish(),c=surface.getContext('2d'),s=surface.width/(plugX+30);
   if(!outward){
     const blend=c.createLinearGradient((plugX+15)*s,0,(plugX+18)*s,0);
     blend.addColorStop(0,'#fff');blend.addColorStop(1,'#fff0');
     c.globalCompositeOperation='destination-in';c.fillStyle=blend;c.fillRect(0,0,surface.width,surface.height)
   }
   if(ports.size>=72)ports.delete(ports.keys().next().value);
   ports.set(key,surface);return surface
 }
 function stamp(src){
   const el=document.createElement('canvas');el.width=src.width;el.height=src.height;
   el.getContext('2d').drawImage(src,0,0);return el
 }


 // Engrave into the tube before downsampling. Sample by arc length
 // from left to right, then mark the direction of the inference.
 function engrave(ctx,path){
   const lengths=[0];
   for(let i=1;i<path.length;i++){
     lengths.push(lengths[i-1]+hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]))
   }
   const length=lengths.at(-1),groups=max(1,Math.round(length/98));
   const count=groups===1?3:2;
   let i=1;
   ctx.lineJoin='round';ctx.lineCap='round';
   for(let g=0;g<groups;g++)for(let j=0;j<count;j++){
     const at=(g+.5)*length/groups+(j-(count-1)/2)*8;
     while(i<path.length-1&&lengths[i]<at)i++;
     const [x,y]=path[i-1],vx=path[i][0]-x,vy=path[i][1]-y;
     const t=(at-lengths[i-1])/(lengths[i]-lengths[i-1]);
     ctx.save();ctx.translate(x+t*vx,y+t*vy);ctx.rotate(Math.atan2(vy,vx));
     const chevron=(offset,color,width)=>{
       ctx.beginPath();ctx.moveTo(-1.7+offset,-2.12);ctx.lineTo(1.75+offset,0);ctx.lineTo(-1.7+offset,2.12);
       ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()
     };
     chevron(.52,'#f6ffffed',2.2);
     chevron(-.24,'#0d3037',1.76);
     ctx.restore()
   }
 }
 function tube(dx,dy,run){
   const key=[dx,dy,run,devicePixelRatio].join(':');
   if(cache.has(key))return stamp(cache.get(key));
   const r=bitmap(dx+12,abs(dy)+12,4);
   // Smoothly sweep a circular section along a space curve; it emerges
   // horizontally from the bore at both ends, even at the steepest split.
   const path=[],start=6+max(-dy,0);
   function add(x,y,z){path.push([6+x,start+y,z])}
   const lead=4,straight=run+lead;
   for(let i=0;i<straight;i+=3)add(i,0,0);
   const len=dx-lead-straight,h=abs(dy),sg=Math.sign(dy);
   // Two tangent circular bends, with a straight section for larger rises.
   // The least radius is half the available horizontal run.
   if(h>0){
     const a=min(PI/2,2*Math.atan2(h,len));
     const radius=len/(2*sin(a)),vertical=max(0,h-len);
     const phase=radius*a,total=2*phase+vertical;
     const point=(x,y,t)=>add(straight+x,sg*y,1.8*sin(PI*t/total)**2);
     const N=max(15,ceil(phase/1.5));
     for(let i=0;i<N;i++){
       const angle=a*i/N;
       point(radius*sin(angle),radius*(1-cos(angle)),radius*angle)
     }
     for(let j=0;j<vertical;j+=3)point(len/2,radius+j,phase+j);
     for(let i=N;i>=0;i--){
       const angle=a*i/N;
       point(len-radius*sin(angle),h-radius*(1-cos(angle)),total-radius*angle)
     }
   }else{add(straight,0,0);add(straight+len,0,0)}

   add(dx,dy,0);
   let prev=null;
   for(let i=0;i<path.length;i++){
     const [x,y,z]=path[i],a=path[max(0,i-1)],b=path[min(path.length-1,i+1)];
     const vx=b[0]-a[0],vy=b[1]-a[1],vz=b[2]-a[2],l=hypot(vx,vy)||1,q=hypot(l,vz),ux=vx/l,uy=vy/l;
     const R=hardware.wire,ao=1;
     const ring=Array.from({length:41},(_,j)=>{
       const angle=(j/40-.5)*PI*1.13,cs=cos(angle),sn=sin(angle);
       const nx=-uy*sn-ux*vz/q*cs,ny=ux*sn-uy*vz/q*cs,nz=l/q*cs;
       return r.vertex(x+R*nx,y+R*ny,z+R*nz,nx,ny,nz,3,ao)
     });
     if(prev)r.bridge(prev,ring);prev=ring
   }
   const cv=r.finish(ctx=>engrave(ctx,path));if(cache.size>55)cache.clear();cache.set(key,cv);return stamp(cv);
 }
 return {fitting,tube}
})();


// All linear sizes are in diagram units before perspective. Both front and
// back margins are measured along the thickness of the SAME rigid slab.
const hardware=(()=>{
 const thickness=20,half=thickness/2,land=2.5,collar=half-land;
 const stem=5.55,wire=3.68,bevel=1.1,bend=3*wire;
 if(!(land>bevel&&stem<collar&&wire<stem))throw Error('Interference at cable seat');
 return Object.freeze({thickness,half,land,collar,stem,wire,bevel,bend,plugX:13,plugY:15,contact:14})
})();
const eyeDistance=1040,maxBank=84;
function pose(s,angle){
 const a=Math.abs(angle)*Math.PI/180,sn=Math.sin(a),cs=Math.cos(a);
 // At the centre the view is orthographic. Dolly out as the face approaches
 // the eye, preserving the physical dimensions of the panel and its seats.
 const inv=sn/eyeDistance,d=hardware.half*cs+.78*s.W*sn,side=angle>0?-1:1;
 const anchor=s.X-side*s.W/2;
 function point(u,y,z){
   const depth=u*sn+z*cs-d,f=1/(1-depth*inv);
   return [anchor+side*(u*cs-z*sn)*f,s.Y+y*f,f]
 }
 return {a,sn,cs,d,inv,side,anchor,width:s.W,point}
}
function projectedAngle(s,x,w){
 const left=s.X-s.W/2-x,right=left+s.W;
 const excess=Math.max(0,-left,right-w);
 if(!excess||s.W>=w||right< -48||left>w+48)return 0;
 const u=Math.min(1,excess/s.W),visible=s.W-excess;
 // The outer fitting and its short curved lead remain in view until the
 // sidewall clears the crop. Do not expose a floating, disconnected end.
 let lo=0,hi=maxBank*(1-(1-u)**3.75);
 const reach=angle=>{
   const a=angle*Math.PI/180,sn=Math.sin(a),cs=Math.cos(a);
   return (s.W*cs+hardware.half*sn)/(1+sn/eyeDistance*(hardware.thickness*cs-.22*s.W*sn))
 };
 if(reach(hi)<visible+.25){
   for(let i=0;i<11;i++){const mid=(lo+hi)/2;if(reach(mid)>visible+.25)lo=mid;else hi=mid}
   hi=lo;
 }
 return (left<0?1:-1)*hi;
}
const slabPad=28;
function glassShell(s,p){
 const cv=s.shell;
 if(!p.a){cv.hidden=true;return}
 cv.hidden=false;
 const w=s.W,h=s.H,pad=slabPad,k=Math.min(2,Math.ceil(devicePixelRatio));
 const cw=w+2*pad,ch=h+2*pad;
 if(cv.width!==Math.floor(cw*k)||cv.height!==Math.floor(ch*k)){
   cv.width=cw*k;cv.height=ch*k;cv.style.width=cw+'px';cv.style.height=ch+'px';
   cv.style.left=(s.X-w/2-pad)+'px';cv.style.top=(s.Y-h/2-pad)+'px'
 }
 const c=cv.getContext('2d'),half=hardware.half,bv=hardware.bevel;
 c.setTransform(k,0,0,k,0,0);c.clearRect(0,0,cw,ch);
 c.save();c.translate(pad+w/2-s.X,pad+h/2-s.Y);
 function slice(z,inset=0){
   const path=new Path2D(),r=s.corner-inset;
   const centers=[[w-s.corner,h/2-s.corner],[s.corner,h/2-s.corner],
    [s.corner,-h/2+s.corner],[w-s.corner,-h/2+s.corner]];
   for(let j=0;j<4;j++){
     const [u,v]=centers[j];
     for(let i=0;i<=10;i++){
       const a=(j+i/10)*Math.PI/2;
       const [x,y]=p.point(u+r*Math.cos(a),v+r*Math.sin(a),z);
       if(!i&&!j)path.moveTo(x,y);else path.lineTo(x,y)
     }
   }
   path.closePath();return path
 }
 // A chamfer at each end of the extrusion catches the studio light.
 const mask=slice(half,.75);mask.rect(s.X-w/2-pad,s.Y-h/2-pad,cw,ch);c.clip(mask,'evenodd');
 const ramp=c.createLinearGradient(0,s.Y-h*.56,0,s.Y+h*.56);
 ramp.addColorStop(0,'#f7f8f2');ramp.addColorStop(.12,'#c8d2ce');ramp.addColorStop(.43,'#b9c7c3');
 ramp.addColorStop(.76,'#acbbb8');ramp.addColorStop(.91,'#92a39f');ramp.addColorStop(1,'#dce1d8');
 for(const [z,i,col] of [[-half,bv,'#96a6a1'],[-half+.6,.4,'#eaf0e9'],[-half+bv,0,ramp],
       [-half+2.6,0,'#ffffff28'],[0,0,'#ffffff18'],[half-3,0,'#ffffff36'],[half-bv,0,'#ffffffe3'],[half-.4,.25,'#b6c3bf']]){
   c.fillStyle=col;c.fill(slice(z,i))
 }
 // Cylindrical recess in the visible side, projected from the yz plane.
 for(const port of s.ports){
   if(port.dir!==p.side)continue;
   const rim=new Path2D();
   for(let j=0;j<=52;j++){
     const theta=2*Math.PI*j/52,r=hardware.stem;
     const [x,y]=p.point(w,port.dy+r*Math.cos(theta),r*Math.sin(theta));
     j?rim.lineTo(x,y):rim.moveTo(x,y)
   }
   rim.closePath();c.shadowBlur=3*k;c.shadowColor='#233137b0';c.fillStyle='#314042';c.fill(rim)
 }
 c.restore()
}

function element(tag,cls,parent){
 const el=document.createElement(tag);el.className=cls;
 el.setAttribute('aria-hidden','true');parent.appendChild(el);return el
}
window.mountSlabs=(pan,reduced)=>{
 const root=pan.querySelector('#nodes'),steps=Array.from(root.querySelectorAll('.slab'),wrap=>({
   wrap,node:wrap.querySelector('.node'),shell:element('canvas','wall',wrap),ports:[],tilt:0,bank:0
 }));
 const edges=Array.from(root.querySelectorAll('.edge'),(el,i)=>{
   const bus=element('i','bus',el);
   const a=steps[i],b=steps[i+1];
   const ports=[a,b].map((s,j)=>{
     const port={el:element('canvas','jack '+(j?'in':'out'),bus),dy:0};
     s.ports.push(port);return port;
   });
   return {el,a,b,bus,ports}
 });
 let raf=0,active=true;
 const refresh=()=>{if(active&&!raf)raf=requestAnimationFrame(update)};
 function measure(){
   for(const s of steps){
     const {wrap,node}=s;
     const box=wrap.getBoundingClientRect();
     s.W=box.width;s.H=box.height;s.X=s.W/2;s.Y=s.H/2;
     s.corner=parseFloat(getComputedStyle(node).borderTopLeftRadius);
     s.left=wrap.offsetLeft;s.bank=NaN;
     const eq=node.querySelector('.formula'),tex=eq.querySelector('.katex-html');
     eq.style.fontSize='';
     if(tex.scrollWidth>eq.clientWidth)eq.style.fontSize=parseFloat(getComputedStyle(eq).fontSize)*(eq.clientWidth-4)/tex.scrollWidth+'px';
   }
   for(const e of edges){
     const {a,b,el,bus,ports}=e;
     const vertical=e.vertical=b.wrap.offsetTop>a.wrap.offsetTop+a.H/2;
     const sign=e.sign=b.wrap.offsetLeft<a.wrap.offsetLeft?-1:1;
     ports[0].dir=vertical?0:sign;ports[1].dir=-ports[0].dir;
     const box=el.getBoundingClientRect();
     const length=e.length=vertical?box.height:box.width;
     if(e.wire)e.wire.remove();
     const wire=e.wire=machined.tube(Math.max(13,Math.round(length-2*hardware.contact)),0,0);
     wire.className='wire';wire.style.width=length-2*hardware.contact+12+'px';
     bus.style.width=length+'px';bus.prepend(wire);
   }
   refresh()
 }
 function bend(s,angle){
   const p=s.pose=pose(s,angle);
   s.bank=angle;
   const style=s.node.style;
   style.transformOrigin=angle>0?'100% 50%':'0% 50%';
   style.transform=angle?'perspective('+(1/p.inv)+'px) translateZ('+(-p.d)+'px) rotateY('+angle+'deg) translateZ('+hardware.half+'px)':'none';
   glassShell(s,p);
 }
 function joint(s,port,dy){
   const p=s.pose,dir=port.dir;
   const outer=dir===p.side;
   const u=dir?(outer?s.W:0):s.W/2;
   const [x,y]=p.point(u,dy,0);
   const img=machined.fitting(dir?p:{a:0,width:s.W,sn:0,d:hardware.half,inv:0},outer,0);
   const el=port.el;
   if(port.image!==img){
     port.image=img;el.width=img.width;el.height=img.height;
     el.getContext('2d').drawImage(img,0,0);
   }
   return [x-(dir+1)*s.W/2,y-s.H/2-dy]
 }
 function join(e){
   const {vertical,a,b,bus,sign,length,ports}=e;
   const [x,y]=joint(a,ports[0],vertical?a.H/2:0);
   const [xx,yy]=joint(b,ports[1],vertical?-b.H/2:0);
   const dx=xx-x+(vertical?0:sign*length),dy=yy-y+(vertical?length:0);
   const startX=vertical?0:-sign*length/2,startY=vertical?-length/2:0;
   bus.style.transform='translate('+(startX+x)+'px,'+(startY+y)+'px) rotate('+Math.atan2(dy,dx)+'rad) scaleX('+(Math.hypot(dx,dy)/length)+')';
 }
 function update(){
   raf=0;if(!active||!root.clientWidth)return;
   const wide=pan.scrollWidth>pan.clientWidth+1,changed=new Set();
   for(const s of steps){
     const atEdge=wide?projectedAngle({X:s.left+s.W/2,W:s.W},pan.scrollLeft,pan.clientWidth):0;
     const target=reduced.matches?0:atEdge?Math.max(-29,Math.min(29,atEdge)):s.tilt;
     const old=Number.isNaN(s.bank)?0:s.bank;
     const bank=Math.abs(target-old)<.45?target:old+(target-old)*.26;
     if(bank!==s.bank){bend(s,bank);changed.add(s)}
     if(bank!==target)refresh()
   }
   for(const e of edges)if(changed.has(e.a)||changed.has(e.b))join(e)
 }
 const ro=new ResizeObserver(measure);
 ro.observe(root);ro.observe(pan);
 for(const s of steps){
   ro.observe(s.wrap);
   s.wrap.onpointermove=ev=>{
     if(ev.pointerType!=='mouse'||ev.buttons)return;
     const bounds=s.wrap.getBoundingClientRect();
     s.tilt=Math.round(28*((ev.clientX-bounds.left)/bounds.width-.5));refresh();
   };
   s.wrap.onpointerleave=()=>{s.tilt=0;refresh()};
 }
 pan.addEventListener('scroll',refresh,{passive:true});
 document.fonts.ready.then(()=>{if(active)measure()});
 measure();
 return ()=>{active=false;cancelAnimationFrame(raf);ro.disconnect();pan.removeEventListener('scroll',refresh)}
};
})();
