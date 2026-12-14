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
export class Weather {
  constructor(random=Math.random){
    this.random=random;
    this.frequency=2;
    this.choice=-1;
    this.bag=[];
    this.reset();
  }
  reset(){
    this.current=null;
    this.wait=1.6;
    this.forced=false;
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
    const rand=this.random;
    const index=this.pick();
    const growth=2.6+rand()*1.65;
    const view=ahead(pilot,growth+1.38);
    const yaw=view.yaw;
    const right=[Math.cos(yaw),0,-Math.sin(yaw)];
    const distance=(aspect<.72?3.05:2.63)+rand()*.93;
    const size=Math.min(.92,distance*Math.min(1,aspect*1.36)*(.134+rand()*.084));
    const spread=Math.max(0,Math.min(.46,.42*aspect-size/distance));
    const offset=distance*spread*(rand()*2-1);
    const x=view.eye[0]-distance*right[2]+offset*right[0];
    const z=view.eye[2]+distance*right[0]+offset*right[2];
    const aim=view.eye[1]+distance*Math.tan(Math.max(-.25,Math.min(.31,view.pitch)));
    const top=Math.max(size+.14,Math.min(2.55,aim+rand()*.19));
    const form=forms[index];
    this.current={index,right,radius:size,center:[x,0,z],top,age:0,growth,
      points:form.points,name:form.name,progress:0,density:0,
      duration:growth+4.3+rand()*2.5};
    this.forced=manual;
  }
  step(dt,pilot,aspect,painting){
    if(pilot.mode==='paint'||(painting&&!this.forced)){
      this.reset();
      return null;
    }
    if(!this.current){
      if(!this.frequency || dt<=0)return null;
      this.wait-=dt;
      if(this.wait>0)return null;
      this.start(pilot,aspect);
    }
    const f=this.current;
    f.age+=dt;
    // In free flight leave enough time to reach the opening. Do not
    // regenerate or reposition a cloud when switching to manual steering.
    if(pilot.mode==='free' && f.duration-f.age>2.7)f.duration=Math.max(28,f.duration);
    const left=f.duration-f.age;
    if(left<=0){
      this.current=null;
      this.forced=false;
      this.wait=[0,15+this.random()*13,3+this.random()*4,.35+this.random()][this.frequency];
      return null;
    }
    f.progress=ease(f.age/f.growth);
    f.density=ease(f.age/.9)*ease(left/2.7);
    const bottom=f.radius-.09;
    f.center[1]=bottom+(f.top-bottom)*f.progress+.014*Math.min(f.age,7)+.27*(1-ease(left/2.7));
    return f;
  }
}
