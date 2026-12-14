// A volume of newly condensed droplets in the reference view. Each parcel
// has a depth, a buoyant rise and a separate turbulent trajectory.
const rand = i => {
  let n = Math.imul(i+1423,0x45d9f3b);
  n = Math.imul(n^(n>>>16),0x45d9f3b);
  return ((n^(n>>>16))>>>0)/4294967296;
};
const {sin,cos,max,min,ceil,floor}=Math;
const ramp = t => t<=0?0:t>=1?1:t*t*(3-2*t);

// The low-power renderer projects the same trajectories onto its density mask.
function footprint() {
  const stamp=document.createElement('canvas');
  stamp.width=stamp.height=40;
  const ctx=stamp.getContext('2d');
  const g=ctx.createRadialGradient(20,20,0,20,20,20);
  g.addColorStop(0,'white');
  g.addColorStop(.25,'#efefef');
  g.addColorStop(.65,'#686868');
  g.addColorStop(1,'black');
  ctx.fillStyle=g;
  ctx.fillRect(0,0,40,40);
  return stamp;
}

export class Plume {
  constructor() {
    this.dirty={x:0,y:0,z:0,w:0,h:0,d:0};
    this.last={w:0};
  }
  resize(aspect,compact) {
    const n=compact ? 144:208;
    const w=ceil(min(448,n*max(aspect,1))/4)*4;
    const h=ceil(min(400,n*max(1/aspect,1))/4)*4;
    const d=compact ? 28:40;
    if(this.w===w && this.h===h && this.d===d)return;
    this.w=w; this.h=h; this.d=d;
    this.unit=min(w,h);
    this.pad=ceil(.024*this.unit);
    this.release();
  }
  release(){
    this.field=this.occupied=this.cover=this.x2=this.y2=null;
    this.x1=this.y1=this.z1=0;
  }
  begin(w,h,flat){
    if(!flat) {
      const plane=w*h;
      if(!this.field) {
        this.field=new Uint8Array(plane*this.d);
        this.occupied=new Uint8Array(plane);
        this.cover=new Int32Array((w+1)*(h+1));
        this.x2=new Float64Array(w);
        this.y2=new Float64Array(h);
      } else if(this.x1) {
        // Clear a contiguous band of rows per touched slice, not the whole volume.
        const first=this.y0*w, end=this.y1*w;
        for(let k=this.z0;k<this.z1;k++)this.field.fill(0,k*plane+first,k*plane+end);
        this.occupied.fill(0,first,end);
        this.cover.fill(0,this.y0*(w+1),(this.y1+1)*(w+1));
      }
    }
    this.x0=w; this.y0=h; this.z0=this.d;
    this.x1=this.y1=this.z1=0;
  }
  // Bounds are half-open. Allow for subpixel antialiasing of Canvas strokes.
  include(left,top,right,bottom){
    this.x0=min(this.x0,left); this.y0=min(this.y0,top);
    this.x1=max(this.x1,right); this.y1=max(this.y1,bottom);
  }
  finishMask(canvas){
    const b=canvas.inkBounds;
    b.x=max(0,min(canvas.width,floor(this.x0)-2));
    b.y=max(0,min(canvas.height,floor(this.y0)-2));
    b.w=max(0,min(canvas.width,ceil(this.x1)+2)-b.x);
    b.h=max(0,min(canvas.height,ceil(this.y1)+2)-b.y);
    if(!b.w || !b.h)b.x=b.y=b.w=b.h=0;
  }
  finishVolume(){
    // A 2D difference field turns overlapping coverage rectangles into one
    // scan. Unlike a coarse bounding rectangle it preserves holes exactly.
    const {w,h,d,occupied,cover}=this;
    const stride=w+1;
    for(let y=this.y0;y<this.y1;y++){
      let k=y*stride+this.x0, sum=0;
      for(let x=this.x0;x<this.x1;x++,k++){
        if(y>this.y0)cover[k]+=cover[k-stride];
        sum+=cover[k];
        if(sum)occupied[y*w+x]=255;
      }
    }
    // The renderer may skip empty frames. Union with the last texture that
    // actually reached the GPU, including when a stroke was cleared meanwhile.
    const b=this.dirty, old=this.last;
    const previous=old.w===w && old.h===h && old.d===d;
    b.x=previous?min(old.x0,this.x0):this.x0;
    b.y=previous?min(old.y0,this.y0):this.y0;
    b.z=previous?min(old.z0,this.z0):this.z0;
    b.w=max(0,(previous?max(old.x1,this.x1):this.x1)-b.x);
    b.h=max(0,(previous?max(old.y1,this.y1):this.y1)-b.y);
    b.d=max(0,(previous?max(old.z1,this.z1):this.z1)-b.z);
  }
  uploaded(){
    const old=this.last;
    old.w=this.w; old.h=this.h; old.d=this.d;
    old.x0=this.x0; old.y0=this.y0; old.z0=this.z0;
    old.x1=this.x1; old.y1=this.y1; old.z1=this.z1;
  }
  // Blend overlapping ellipsoids by the union of their optical coverage.
  deposit(u,v,z,r,stretch,density){
    if(this.pen) {
      const radius=r*min(this.width,this.height);
      const left=u*this.width-radius, top=v*this.height-radius*stretch;
      const width=2*radius,height=2*radius*stretch;
      this.include(left,top,left+width,top+height);
      this.pen.globalAlpha=min(1,density*1.09);
      this.pen.drawImage(this.stamp,left,top,width,height);
      return;
    }
    const {w,h,d,field,unit}=this;
    const cx=u*w-.5, cy=v*h-.5, cz=d*(.5+z/.34)-.5;
    const rx=r*unit, ry=rx*stretch, rz=d*r*1.06/.34;
    const x0=max(0,ceil(cx-rx)), x1=min(w-1,floor(cx+rx));
    const y0=max(0,ceil(cy-ry)), y1=min(h-1,floor(cy+ry));
    const z0=max(0,ceil(cz-rz)), z1=min(d-1,floor(cz+rz));
    if(x1<x0 || y1<y0 || z1<z0)return;
    const {pad,cover,x2,y2}=this;
    const left=max(0,x0-pad), right=min(w,x1+pad+1);
    const top=max(0,y0-pad), bottom=min(h,y1+pad+1);
    this.include(left,top,right,bottom);
    this.z0=min(this.z0,z0); this.z1=max(this.z1,z1+1);
    const start=top*(w+1), end=bottom*(w+1);
    cover[start+left]++; cover[start+right]--;
    cover[end+left]--; cover[end+right]++;
    // A byte changes only if (255-value)*density*f² >= .51. Use .50
    // conservatively to skip the transparent edge, retaining rounding order.
    const cutoff=Math.sqrt(.50/(255*density));
    if(cutoff>=1)return;
    for(let i=x0;i<=x1;i++)x2[i]=((i-cx)/rx)**2;
    for(let j=y0;j<=y1;j++)y2[j]=((j-cy)/ry)**2;
    for(let k=z0;k<=z1;k++){
      const rr=1-((k-cz)/rz)**2;
      if(rr<=cutoff)continue;
      for(let j=y0;j<=y1;j++){
        const q=rr-y2[j];
        if(q<=cutoff)continue;
        const half=rx*Math.sqrt(q-cutoff);
        const lo=max(x0,ceil(cx-half)), hi=min(x1,floor(cx+half));
        let idx=(k*h+j)*w+lo;
        for(let i=lo;i<=hi;i++,idx++){
          const f=q-x2[i];
          field[idx]+=(255-field[idx])*density*f*f+.49;
        }
      }
    }
  }
  // Feed two rolling columns from the cloud tops. The supply diminishes
  // before the last parcels arrive, leaving just the detached crown.
  columns(a,breadth) {
    const t=a.progress, u=min(this.width,this.height)/this.width;
    const size=min(.053,breadth*.59);
    for(let j=0;j<2;j++) {
      const side=j*2-1;
      for(let i=0;i<22;i++) {
        const seed=173*a.id+61*j+i, s=rand(seed)*6.283;
        const p=(t-.019*j-i*.018)/(.34+.08*rand(seed+90));
        if(p<=0 || p>=1)continue;
        const turn=side*(p*7.3-t*4.4)+s*.25;
        const steam=ramp(p*5)*(1-ramp((p-.54)/.46))*(1-.56*i/21);
        const r=size*(.74+.42*rand(seed+50))*(.84+.16*sin(p*4));
        const x=.5+u*(side*(.046+.085*ramp(p))+.039*sin(turn)+.014*cos(s));
        const y=.838+.035*j-.24*p+.018*cos(turn);
        const z=.016*side+.032*cos(turn);
        this.deposit(x,y,z,r,1.36,.87*steam);
        this.deposit(x+u*r*cos(s),y+.022,z+r*.49*sin(s),r*.58,1.63,.69*steam);
      }
    }
  }
  // Each branch recruits parcels from a different part of the cloud deck.
  // A higher target takes longer to reach. A rotating updraft feeds its tip
  // while smaller droplets peel off, lag behind it and evaporate.
  rise(x,y,breadth,a,id,arc,time) {
    if(time>=1)return this.puff(x,y,breadth,a,id,arc,1);
    const {width:w,height:h}=this, unit=min(w,h);
    const seed=101*id+913*a.id, s=rand(seed)*6.283;
    const side=(x-w*.5)/unit;
    const top=a.name ? min(1,max(0,(this.bottom-y)/this.span)) : min(1,max(0,(.77-y/h)/.54));
    const branch=side*8+sin(arc*5+a.id)*.7;
    const delay=max(0,.026+.124*top+.048*sin(branch*2)+.082*rand(seed+1));
    const base=a.name ? .30+.18*ramp((.72-this.bottom/h)/.24) : .30;
    const arrive=top+(1-top)*(base+.07*sin(arc*8)+.08*rand(seed+2));
    const p=min(1,max(0,(time-delay)/(arrive-delay)));
    if(!a.name && p<.9) {
      // Immediate wisps at the pen tip make a new freehand stroke legible.
      this.deposit(x/w,y/h,.013*sin(s),breadth*.26,1,.53*(1-ramp((p-.55)/.35)));
    }
    if(p<=0)return;
    if(p>=1)return this.puff(x,y,breadth,a,id,arc,1);
    const origin=min(1.04,max(.88+.052*cos(branch)+.043*sin(s),y/h+.09));
    const launch=(a.name ? -.74*side : 0)+.056*sin(branch)+.024*cos(s);
    const spin=branch*2.3+time*9+1.2*sin(s);
    const boil=sin(p*3.14159), roll=sin(spin), wake=1-ramp(p);
    const dx=launch*wake+.055*roll*boil+.031*sin(s)*wake;
    const dy=(origin*h-y)*wake+unit*boil*(.026*cos(spin)+.013*cos(s));
    const dz=.039*sin(branch)*wake+.047*cos(spin)*boil;
    const lift=ramp(p*4.5), settle=ramp((p-.55)/.45);
    const radius=breadth*(.41+.59*settle+.17*boil);
    const tx=x+unit*dx, ty=y+dy;
    this.puff(tx,ty,radius,a,id,arc,.55+.45*settle,dz,lift*(.61+.39*settle),1+.35*boil);
    const trail=boil*(1-settle);
    if(trail>.02) {
      const r=radius*(.19+.20*rand(seed+5));
      const offset=.032*boil;
      this.deposit((tx+unit*offset*sin(spin-1.2))/w,(ty+unit*offset*1.5)/h,
        dz+.024*sin(s),r,1.7,.68*trail);
    }
  }
  puff(x,y,breadth,a,id,phase,growth,liftZ=0,weight=1,stretch=1){
    const seed=(id+483*a.id)*21;
    const wind=a.drift||0, age=a.age;
    const s=rand(seed+1)*6.283;
    const sz=breadth*(.46+.29*rand(seed))*(.59+.41*growth);
    const swell=1+.065*sin(wind*1.09+s)+min(.32,.014*age);
    const r=sz*swell;
    const spin=phase*31+wind*.46;
    // Start as a loose plume, then entrain it toward the guide curve.
    const shear=.13+min(.8,age*.039);
    const px=(.12*cos(spin)+.22*sin(s)+.38*(1-growth)*cos(s)+shear*.25*sin(wind*.4+s))*r;
    const py=(.17*cos(s)+.11*sin(spin)+.54*(1-growth)+shear*.29*sin(wind*.28+s))*r;
    const z=.022*sin(phase*15+a.id)+.012*cos(phase*31)+r*.35*sin(s+wind*.4)+liftZ;
    const den=(.87+.12*rand(seed+6))*a.strength*(.57+.43*growth)*weight;
    const scaleX=this.pen?min(1,this.height/this.width):this.unit/this.w;
    const scaleY=this.pen?min(1,this.width/this.height):this.unit/this.h;
    const originX=x/this.width,originY=y/this.height;
    this.deposit(originX+px*scaleX,originY+py*scaleY,z,r,stretch*(.77+.44*rand(seed+2)),den);
    for(let i=0;i<(this.pen?1:4);i++){
      const angle=s+i*2.4+wind*(.28*rand(seed+i+3)-.12);
      const r1=.54+.43*rand(seed+i+9)+1.31*(1-growth), f=.29+.35*rand(seed+i+14);
      const u=cos(angle)*r1,v=sin(angle)*r1+.75*(1-growth);
      this.deposit(originX+(px+u*r)*scaleX,originY+(py+v*r)*scaleY,
        z+(rand(seed+i+3)-.5)*1.12*r,r*f,.98,.84*den);
    }
  }
  trace(points,count,a,diameter,width,height,pen=null){
    this.width=width;this.height=height;
    const extent=min(width,height), breadth=diameter/extent;
    if(pen){
      this.pen=pen;
      this.stamp??=footprint();
    }
    if(a.style==='rise' && a.name && a.progress<1) {
      if(a.progress<.82)this.columns(a,breadth);
      // Normalize by this curve's height. Even a shallow lemniscate finishes
      // at the selected duration on both portrait and landscape screens.
      let top=height,bottom=0;
      for(let i=1;i<count*5;i+=5){top=min(top,points[i]);bottom=max(bottom,points[i]);}
      this.bottom=bottom;
      this.span=max(1,bottom-top);
    }
    const emit=a.style==='rise'?this.rise:this.puff;
    const step=max(.008,breadth*.226)*extent;
    let gap=0, arc=0, id=0;
    emit.call(this,points[0],points[1],breadth,a,id++,0,points[2]);
    for(let i=5;i<count*5;i+=5){
      const x0=points[i-5],y0=points[i-4],t0=points[i-3];
      const x1=points[i],y1=points[i+1],t1=points[i+2];
      const length=Math.hypot(points[i+3]-points[i-2],points[i+4]-points[i-1]);
      if(length<1e-5) continue;
      while(gap+length>=step){
        const dist=step-gap, f=dist/length;
        arc+=step;
        emit.call(this,x0+(x1-x0)*f,y0+(y1-y0)*f,breadth,a,id++,arc/extent,t0+(t1-t0)*f);
        gap-=step;
      }
      gap+=length;
    }
    if(gap>step*.67 && count>1) {
      const last=(count-1)*5;
      emit.call(this,points[last],points[last+1],breadth,a,id,(arc+gap)/extent,points[last+2]);
    }
    if(pen){pen.globalAlpha=1;this.pen=null;}
  }
}
