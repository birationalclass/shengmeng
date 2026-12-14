import { forms } from './forms.js?v=20261214f';
import { Flight } from './flight.js?v=20261214f';

function ease(x){
  x=Math.max(0,Math.min(1,x));
  return x*x*(3-2*x);
}
// Predict the view once at condensation. A cloud has a fixed world position
// thereafter, even if the pilot turns back or flies through the opening.
function ahead(pilot,seconds){
  if(pilot.mode!=='cruise')return pilot;
  const probe=Object.assign(new Flight(),pilot,{eye:pilot.eye.slice(),keys:new Set()});
  const n=Math.ceil(seconds*12);
  for(let i=0;i<n;i++)probe.fly(seconds/n);
  return probe;
}
// The cloud shader cuts off outside a sphere of radius sqrt(1.85) R.
// Keep a little extra room for the low-power renderer and sub-pixel jitter.
const capacity=3;
function project(view,center,radius){
  const b=view.basis,eye=view.eye;
  const x=center[0]-eye[0],y=center[1]-eye[1],z=center[2]-eye[2];
  const dot=i=>x*b[i]+y*b[i+1]+z*b[i+2];
  return {x:dot(0),y:dot(3),z:dot(6),radius};
}
function outside(view,aspect,f){
  const {x,y,z}=project(view,f.center,f.radius);
  const r=1.49*f.radius+.025;
  const sx=.5*aspect;
  // Same projection as the renderer, with the horizon at .505. A partial
  // silhouette, or an eye inside a ring, never qualifies as off screen.
  return z < -r || Math.abs(x)>sx*z+r*Math.sqrt(1+sx*sx) ||
    y>.495*z+r*1.116 || -y>.505*z+r*1.121;
}
function clearance(a,b){
  if(b.z<=.05)return Infinity;
  return Math.hypot(a.x/a.z-b.x/b.z,a.y/a.z-b.y/b.z)/
    (a.radius/a.z+b.radius/b.z);
}
export class Weather {
  constructor(random=Math.random){
    this.random=random;
    this.frequency=2;
    this.choice=-1;
    this.bag=[];
    this.live=[];
    this.wait=1.6;
    this.moving=false;
  }
  pick(){
    if(this.choice>=0)return this.choice;
    if(!this.bag.length){
      // Draw without replacement. Introduce either a heart or a torus first.
      const first=this.random()<.5?0:1;
      this.bag=forms.map((_,i)=>i);
      for(let i=this.bag.length-1;i>0;i--){
        const j=Math.floor(this.random()*(i+1));
        [this.bag[i],this.bag[j]]=[this.bag[j],this.bag[i]];
      }
      if(this.previous==null){
        this.bag.splice(this.bag.indexOf(first),1);
        this.bag.push(first);
      } else if(this.bag[this.bag.length-1]===this.previous)this.bag.unshift(this.bag.pop());
    }
    return this.previous=this.bag.pop();
  }
  start(pilot,aspect,manual=false){
    if(this.live.length>=capacity)return false;
    const rand=this.random;
    const growth=2.6+rand()*1.65;
    const view=ahead(pilot,growth+1.38);
    const yaw=view.yaw;
    const right=[Math.cos(yaw),0,-Math.sin(yaw)];
    const others=this.live.map(f=>project(view,[f.center[0],f.top,f.center[2]],f.radius));
    // Select an open patch of sky once. Existing clouds are never nudged
    // or replaced to make room for the newcomer.
    let best=null,score=-1;
    for(let i=0;i<12;i++){
      const distance=(aspect<.72?3.05:2.63)+rand()*1.02;
      const radius=Math.min(.92,distance*Math.min(1,aspect*1.36)*(.134+rand()*.084));
      const spread=Math.max(0,Math.min(.46,.42*aspect-radius/distance));
      const offset=distance*spread*(rand()*2-1);
      const x=view.eye[0]-distance*right[2]+offset*right[0];
      const z=view.eye[2]+distance*right[0]+offset*right[2];
      const aim=view.eye[1]+distance*Math.tan(Math.max(-.25,Math.min(.31,view.pitch)));
      const stagger=others.length?(rand()-.4)*distance*.38:0;
      const top=Math.max(radius+.22,Math.min(2.8,aim+.095+rand()*.19+stagger));
      const target=project(view,[x,top,z],radius);
      if(target.z<=0 || Math.abs(target.x)>.47*aspect*target.z ||
         Math.abs(target.y)>.42*target.z)continue;
      const gap=Math.min(...others.map(b=>clearance(target,b)));
      if(gap>score){best={x,z,top,radius};score=gap;}
      if(gap>=1.18)break;
    }
    if(!best || score<(manual?.46:.86))return false;
    const {x,z,top,radius}=best, index=this.pick(),form=forms[index];
    this.live.push({index,right,radius,center:[x,radius-.09,z],top,age:0,growth,
      points:form.points,name:form.name,progress:0,density:0});
    this.wait=growth+[0,16+rand()*12,6+rand()*4,1.7+rand()*1.5][this.frequency];
    return true;
  }
  step(dt,pilot,aspect,painting){
    let growing=false;
    for(let i=this.live.length-1;i>=0;i--){
      const f=this.live[i];
      f.age=Math.min(f.growth,f.age+dt);
      f.progress=ease(f.age/f.growth);
      f.density=ease(f.age/.9);
      f.center[1]=f.radius-.09+(f.top-f.radius+.09)*f.progress;
      // A rising tip may start below the frame. Once formed, only a
      // complete exit through a frustum plane retires this cloud.
      if(f.progress===1 && outside(pilot,aspect,f))this.live.splice(i,1);
      else if(f.progress<1)growing=true;
    }
    const automatic=this.frequency>0 && pilot.mode!=='paint' && !painting;
    if(automatic && dt>0){
      this.wait=Math.max(0,this.wait-dt);
      if(!this.wait && this.live.length<capacity){
        if(this.start(pilot,aspect))growing=true;
        else this.wait=1.25;
      }
    }
    this.moving=growing || (automatic && this.live.length<capacity);
    return this.live;
  }
}
