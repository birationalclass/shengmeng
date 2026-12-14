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
  resize(aspect,compact) {
    const n=compact ? 144:208;
    this.w=Math.ceil(min(448,n*max(aspect,1))/4)*4;
    this.h=Math.ceil(min(400,n*max(1/aspect,1))/4)*4;
    this.d=compact ? 28:40;
    this.field=new Uint8Array(this.w*this.h*this.d);
    this.occupied=new Uint8Array(this.w*this.h);
    this.unit=min(this.w,this.h);
  }
  clear(){
    this.field.fill(0);
    this.occupied.fill(0);
  }
  // Blend overlapping ellipsoids by the union of their optical coverage.
  deposit(u,v,z,r,stretch,density){
    if(this.pen) {
      const radius=r*min(this.width,this.height);
      this.pen.globalAlpha=min(1,density*1.09);
      this.pen.drawImage(this.stamp,u*this.width-radius,v*this.height-radius*stretch,2*radius,2*radius*stretch);
      return;
    }
    const {w,h,d,field,unit}=this;
    const cx=u*w-.5, cy=v*h-.5, cz=d*(.5+z/.34)-.5;
    const rx=r*unit, ry=rx*stretch, rz=d*r*1.06/.34;
    const x0=max(0,ceil(cx-rx)), x1=min(w-1,floor(cx+rx));
    const y0=max(0,ceil(cy-ry)), y1=min(h-1,floor(cy+ry));
    const z0=max(0,ceil(cz-rz)), z1=min(d-1,floor(cz+rz));
    if(x1<x0 || y1<y0 || z1<z0)return;
    const pad=ceil(.024*unit);
    for(let j=max(0,y0-pad);j<=min(h-1,y1+pad);j++){
      this.occupied.fill(255,j*w+max(0,x0-pad),j*w+min(x1+pad+1,w));
    }
    for(let k=z0;k<=z1;k++){
      const rr=1-((k-cz)/rz)**2;
      for(let j=y0;j<=y1;j++){
        const q=rr-((j-cy)/ry)**2;
        if(q<=0) continue;
        let idx=(k*h+j)*w+x0;
        for(let i=x0;i<=x1;i++,idx++){
          const f=q-((i-cx)/rx)**2;
          if(f>0) field[idx]+=(255-field[idx])*density*f*f+.49;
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
    const emit=(u,v,t,size,density,stretch)=>{
      this.deposit(x/this.width+(px+u*r)*scaleX,y/this.height+(py+v*r)*scaleY,
        z+t*r,r*size,stretch,density*den);
    };
    emit(0,0,0,1,1,stretch*(.77+.44*rand(seed+2)));
    for(let i=0;i<(this.pen?1:4);i++){
      const angle=s+i*2.4+wind*(.28*rand(seed+i+3)-.12);
      const r1=.54+.43*rand(seed+i+9)+1.31*(1-growth), f=.29+.35*rand(seed+i+14);
      emit(cos(angle)*r1,sin(angle)*r1+.75*(1-growth),(rand(seed+i+3)-.5)*1.12,f,.84,.98);
    }
  }
  trace(points,a,diameter,width,height,pen=null){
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
      for(const p of points){top=min(top,p[1]);bottom=max(bottom,p[1]);}
      this.bottom=bottom;
      this.span=max(1,bottom-top);
    }
    const emit=a.style==='rise'?this.rise:this.puff;
    const step=max(.008,breadth*.226)*extent;
    let gap=0, arc=0, id=0;
    const [x,y,t]=points[0];
    emit.call(this,x,y,breadth,a,id++,0,t);
    for(let i=1;i<points.length;i++){
      const [x0,y0,t0,u0,v0]=points[i-1],[x1,y1,t1,u1,v1]=points[i];
      const length=Math.hypot(u1-u0,v1-v0);
      if(length<1e-5) continue;
      while(gap+length>=step){
        const dist=step-gap, f=dist/length;
        arc+=step;
        emit.call(this,x0+(x1-x0)*f,y0+(y1-y0)*f,breadth,a,id++,arc/extent,t0+(t1-t0)*f);
        gap-=step;
      }
      gap+=length;
    }
    if(gap>step*.67 && points.length>1) {
      const [x1,y1,t1]=points.at(-1);
      emit.call(this,x1,y1,breadth,a,id,(arc+gap)/extent,t1);
    }
    if(pen){pen.globalAlpha=1;this.pen=null;}
  }
}
