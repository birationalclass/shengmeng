// Match visible surface samples, including the thin strands, by their
// position in a sweep. A curl field carries each sample to its new surface.
(() => {
'use strict';
const {sin,cos,min,max,floor,PI}=Math;
const sat=x=>max(0,min(1,x)),ease=x=>x*x*(3-2*x);
function sample(source,work,ctx){
 const {width:w,height:h}=work;
 ctx.clearRect(0,0,w,h);ctx.drawImage(source,0,0,w,h);
 const pixels=ctx.getImageData(0,0,w,h).data,rows=[];
 // Narrow serpentine strips keep nearby filaments together. Take a few
 // more samples on silhouettes and at high-contrast filament boundaries.
 for(let start=0;start<w;start+=9)for(let j=0;j<h;j++){
  const y=start%2?j:h-1-j;
  for(let x=start;x<min(w,start+9);x++){
   const i=(y*w+x)*4;
   if(pixels[i+3]<66)continue;
   rows.push(i);
   if(pixels[i-1]<66||pixels[i+7]<66||pixels[i-w*4+3]<66)rows.push(i,i);
  }
 }
 return {rows,pixels};
}
function points(prev,next,seed){
 const w=prev.width,h=prev.height;
 const work=document.createElement('canvas');
 work.height=284;work.width=Math.round(w*284/h);
 const ctx=work.getContext('2d',{willReadFrequently:true});
 const a=sample(prev,work,ctx),b=sample(next,work,ctx);
 if(!a.rows.length||!b.rows.length)return [];
 const count=min(6450,max(2300,Math.round(4.3*h))),out=[];
 const twist=seed*.33,mode=seed-73;
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const sx=w/work.width,sy=h/work.height;
 const rgb=(p,i)=>'rgb('+p[i]+','+p[i+1]+','+p[i+2]+')';
 for(let j=0;j<count;j++){
  const t=(j+random())/count;
  const i=a.rows[floor(t*a.rows.length)],k=b.rows[floor(t*b.rows.length)];
  const x=(i/4%work.width+random())*sx,y=(floor(i/4/work.width)+random())*sy;
  const X=(k/4%work.width+random())*sx,Y=(floor(k/4/work.width)+random())*sy;
  const strand=j%3,angle=(2.15*t+strand*2/3)*PI+twist;
  const z=random()*2-1,scatter=(.01+.091*z*z),gold=random()<.046;
  let mx=w*(.117+.766*t),phase=angle,reach=.07*h;
  let radius=h*(.217+.027*cos(t*PI*4)),offset=h*.067*sin(t*PI*1.9+twist);
  // A pair of meridians, a folded fan, a figure-eight or four petals.
  // Only the intermediate path changes. The endpoints always come
  // from the actual meshes, so dragging a surface changes the next flight.
  const phi=PI*(1-t)*(j%2?1:-1),unit=min(.91*w,1.27*h);
  if([2,4,7].includes(mode)){
   mx=w*.5+.365*unit*cos(phi);phase=phi+.44*(strand-1);
   radius=h*(.14+.084*strand);offset=h*(strand-1)*.093*cos(phi);
   reach=.045*unit;
  }else if([3,5].includes(mode)){
   const x=2*t-1;
   mx=w*.5+.36*unit*x;phase=angle*.6;
   radius=h*.12*(1-x*x);
   offset=h*(1-Math.abs(x))*.285*(j%2?1:-1)*(.45+.28*strand);
  }else if(mode===6||mode===8){
   mx=w*.5+.355*unit*cos(phi);phase=phi*2+.28*(strand-1);
   radius=h*(.21+.052*strand);offset=h*.066*cos(phi);
  }else if(mode===21||mode===9){
   const r=.249+.085*cos(4*phi+strand*.8);
   mx=w*.5+unit*r*cos(phi);phase=phi+.2*(strand-1);
   radius=h*r;offset=h*.035*sin(3*phi);
   reach=unit*.036;
  }
  out.push({x,y,X,Y,from:rgb(a.pixels,i),to:rgb(b.pixels,k),
   start:.28*x/w+.089*random(),end:.63+.28*X/w+.089*random(),
   mx:mx+h*scatter*(random()-.5),phase,reach,
   radius:radius+h*scatter*(random()-.5),
   offset:offset+h*scatter*(random()-.5),
   shift:random()*.42+.29,
   z,gold,size:h*(.00085+.0011*random()+(gold ? .00042 : 0))});
 }
 return out;
}
window.startSurfaceFlight=(canvas,seed)=>{
 const overlay=document.createElement('canvas'),prev=document.createElement('canvas');
 const ratio=min(1,1150/canvas.height);
 const w=overlay.width=prev.width=Math.round(canvas.width*ratio);
 const h=overlay.height=prev.height=Math.round(canvas.height*ratio);
 if(!w||!h)return null;
 prev.getContext('2d').drawImage(canvas,0,0,w,h);
 overlay.className='previousSurface';overlay.setAttribute('aria-hidden','true');
 const g=overlay.getContext('2d');
 canvas.after(overlay);
 function clear(){
  overlay.remove();canvas.style.removeProperty('mask-image');canvas.style.removeProperty('-webkit-mask-image');
  canvas.style.opacity='';
 }
 let cloud;
 function frame(t){
  if(t>=1){clear();return}
  if(!cloud)cloud=points(prev,canvas,seed+73);
  g.clearRect(0,0,w,h);
  if(t<.5){
   g.drawImage(prev,0,0);
   const x=(t-.055)*w/.28;
   const gradient=g.createLinearGradient(x-.27*w,0,x+.29*w,0);
   gradient.addColorStop(0,'#0000');gradient.addColorStop(1,'#000');
   g.globalCompositeOperation='destination-in';g.fillStyle=gradient;
   g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over';
  }
  const head=(t-.685)/.28*100;
  canvas.style.opacity=t<.53?'0':'1';
  canvas.style.webkitMaskImage=canvas.style.maskImage='linear-gradient(90deg,black '+(head-27)+'%,transparent '+(head+26)+'%)';
  for(const p of cloud){
   const u=sat((t-p.start)/(p.end-p.start)),f=ease(u);
   const alpha=ease(sat((t-p.start+.088)*7))*ease(sat((p.end-t+.09)*7));
   if(alpha<.01)continue;
   // The twisting ribbons are a transition only. Each dust grain
   // starts and ends on the actual visible surface, not a bounding shape.
   const span=ease(sat(min(u,1-u)*2.58)),phase=p.phase+3.7*(t-.5);
   const depth=cos(phase),my=h*.5+p.radius*sin(phase)+p.offset;
   const mx=p.mx+p.reach*depth;
   const x=(p.x+(p.X-p.x)*f)*(1-span)+mx*span;
   const y=(p.y+(p.Y-p.y)*f)*(1-span)+my*span;
   const size=p.size*(1+span*(depth*.26+p.z*.2));
   g.fillStyle=p.gold&&span>.31?'#cb871d':f<p.shift?p.from:p.to;
   g.globalAlpha=alpha*(.85-.11*span+.09*p.z);
   if(span>.02){
    const dx=((p.X-p.x)*.45*(1-span)-h*.12*sin(phase)*span)*.009;
    const dy=((p.Y-p.y)*.45*(1-span)+p.radius*depth*2.2*span)*.009;
    g.globalAlpha*=.27;
    for(let j=1;j<=3;j++)g.fillRect(x-size-j*dx,y-size-j*dy,size*1.6,size*1.6);
    g.globalAlpha*=3.5;
   }
   if(p.gold){
    g.beginPath();g.arc(x,y,size*1.34,0,2*PI);g.fill();
    if(span>.58){g.globalAlpha*=.2;g.beginPath();g.arc(x,y,size*3.4,0,2*PI);g.fill()}
   }else g.fillRect(x-size,y-size,2*size,2*size);
  }
  g.globalAlpha=1;
 }
 return {frame,clear};
};
})();
