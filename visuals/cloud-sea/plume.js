// A small camera-frustum volume for newly condensed droplets. Each parcel
// has a depth, a buoyant rise and a separate turbulent trajectory.
const rand = i => {
  let n = Math.imul(i+1423,0x45d9f3b);
  n = Math.imul(n^(n>>>16),0x45d9f3b);
  return ((n^(n>>>16))>>>0)/4294967296;
};
const {sin,cos,max,min,ceil,floor}=Math;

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
  puff(x,y,breadth,a,id,phase,growth){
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
    const z=.022*sin(phase*15+a.id)+.012*cos(phase*31)+r*.35*sin(s+wind*.4);
    const den=(.87+.12*rand(seed+6))*a.strength*(.57+.43*growth);
    const scaleX=this.unit/this.w, scaleY=this.unit/this.h;
    const emit=(u,v,t,size,density,stretch)=>{
      this.deposit(x/this.width+(px+u*r)*scaleX,y/this.height+(py+v*r)*scaleY,
        z+t*r,r*size,stretch,density*den);
    };
    emit(0,0,0,1,1,.77+.44*rand(seed+2));
    for(let i=0;i<4;i++){
      const angle=s+i*2.4+wind*(.28*rand(seed+i+3)-.12);
      const r1=.54+.43*rand(seed+i+9)+1.31*(1-growth), f=.29+.35*rand(seed+i+14);
      emit(cos(angle)*r1,sin(angle)*r1+.75*(1-growth),(rand(seed+i+3)-.5)*1.12,f,.84,.98);
    }
  }
  trace(points,a,diameter,width,height){
    this.width=width;this.height=height;
    const extent=min(width,height), breadth=diameter/extent;
    const step=max(.008,breadth*.226)*extent;
    let gap=0, arc=0, id=0;
    const [x,y,t]=points[0];
    this.puff(x,y,breadth,a,id++,0,t);
    for(let i=1;i<points.length;i++){
      const [x0,y0,t0,u0,v0]=points[i-1],[x1,y1,t1,u1,v1]=points[i];
      const length=Math.hypot(u1-u0,v1-v0);
      if(length<1e-5) continue;
      while(gap+length>=step){
        const dist=step-gap, f=dist/length;
        arc+=step;
        this.puff(x0+(x1-x0)*f,y0+(y1-y0)*f,breadth,a,id++,arc/extent,t0+(t1-t0)*f);
        gap-=step;
      }
      gap+=length;
    }
    if(gap>step*.67 && points.length>1) {
      const [x1,y1,t1]=points.at(-1);
      this.puff(x1,y1,breadth,a,id,(arc+gap)/extent,t1);
    }
  }
}
