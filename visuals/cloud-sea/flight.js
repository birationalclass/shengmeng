const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
function smooth(a,b,v) {
  const s=clamp((v-a)/(b-a),0,1);
  return s*s*(3-2*s);
}

export function daylight(dayMinute,aspect) {
  // A continuous, art-directed 24-hour cycle. The sun arcs across the field
  // of view, and at twilight the second arc takes over for the moon.
  const hour=dayMinute/60;
  const night=1-smooth(4.7,6.75,hour)+smooth(17.67,19.8,hour);
  const day=smooth(6.75,11.6,hour)*(1-smooth(12.7,17.67,hour));
  const dusk=smooth(11.6,12.7,hour)*(1-smooth(20,24,hour));
  const light=[(1-day)*(1-dusk),day,(1-day)*dusk];
  const arc=clamp((hour-5.6)/12.63,0,1);
  const phase=hour/24*2*Math.PI;
  const x=Math.min(.436,aspect*.281);
  const sunX=x*(1.035*Math.cos(arc*Math.PI)*(1-night)+night*(.52+.49*Math.sin(phase)));
  const height=.022+.608*Math.sin(arc*Math.PI)**1.43;
  const sunY=height*(1-night)+night*(.136+.172*Math.cos(phase));
  return {dayMinute,light,night,sun:[sunX,sunY,1]};
}

export class Flight {
  constructor(){
    this.mode='paint';
    this.speed=180;
    this.keys=new Set();
    this.home();
    this.anchorHere();
  }
  release(){
    this.keys.clear();
    this.stick=[0,0];
    this.lift=0;
    this.drag=null;
  }
  home(){
    this.eye=[0,1.32,0];
    this.pitch=this.yaw=0;
    this.version=(this.version||0)+1;
    this.updateBasis();
    this.begin(false);
  }
  begin(through){
    this.release();
    this.distance=0;
    this.through=through ? 1.18 : 0;
    this.launchY=this.eye[1];
    this.heading=this.yaw;
    this.lookYaw=0;
    this.initialPitch=this.pitch;
    this.lookPitch=0;
  }
  anchorHere(){
    this.anchor=this.eye.slice();
    this.axes=this.basis.slice();
    this.placed=this.version;
  }
  frame(){
    return {eye:this.eye.slice(),basis:this.basis,anchor:this.anchor,axes:this.axes};
  }
  updateBasis(){
    const s=Math.sin(this.yaw), c=Math.cos(this.yaw);
    const t=Math.sin(this.pitch), v=Math.cos(this.pitch);
    this.basis=[c,0,-s, -s*t,v,-c*t, s*v,t,c*v];
  }
  turn(x,y){
    if(!x&&!y)return;
    this.yaw+=x;
    const pitch=clamp(this.pitch+y,-1.54,1.54);
    this.lookYaw+=x;
    this.lookPitch+=pitch-this.pitch;
    this.pitch=pitch;
    this.updateBasis();
    this.version++;
  }
  fly(dt){
    if (this.mode==='paint'||!dt) return false;
    const key=k=>+this.keys.has(k);
    const before=this.version;
    this.turn((key('ArrowRight')-key('ArrowLeft'))*dt*1.16,
      (key('ArrowUp')-key('ArrowDown'))*dt*.86);
    const step=this.speed*dt*.001*(key('ShiftLeft')||key('ShiftRight')?2.4:1);
    if(!step)return before!==this.version;
    const p=this.eye;
    if(this.mode==='cruise'){
      // Integrate the route by distance so the speed dial also works at zero.
      this.distance+=step;
      const d=Math.max(0,this.distance-this.through);
      const turn=.32*Math.sin(d*.75)-.16*Math.sin(d*1.51);
      const heading=this.heading+turn;
      const entry=Math.min(this.distance,this.through);
      const entryY=this.launchY+entry*Math.sin(this.initialPitch);
      const length=Math.max(2.35,Math.abs(entryY+.046)*1.96);
      const dive=smooth(0,length,d);
      const arc=Math.max(0,d-length);
      const y=entryY*(1-dive)+dive*(.606-.652*Math.cos(arc*1.17)
        +.068*Math.sin(arc*2.04)*smooth(0,1.,arc));
      const dy=clamp(clamp(y,-.42,5.4)-p[1],-step,step);
      const forward=Math.sqrt(step*step-dy*dy);
      p[0]+=forward*Math.sin(heading);
      p[2]+=forward*Math.cos(heading);
      p[1]+=dy;
      this.yaw=heading+this.lookYaw;
      this.pitch=clamp(this.lookPitch+this.initialPitch*(1-dive)+.161*Math.asin(dy/step)*smooth(0,.35,d)-.024*dive,-1.54,1.54);
      this.updateBasis();
    } else {
      const r=key('KeyD')-key('KeyA')+this.stick[0];
      const f=key('KeyW')-key('KeyS')+this.stick[1];
      const u=key('KeyE')-key('KeyQ')+this.lift;
      if(!r&&!f&&!u)return before!==this.version;
      const b=this.basis;
      const dx=r*b[0]+f*b[6],dy=f*b[7]+u,dz=r*b[2]+f*b[8];
      const scale=step/Math.max(1,Math.hypot(dx,dy,dz));
      p[0]+=scale*dx;
      p[1]=clamp(p[1]+scale*dy,-.42,5.4);
      p[2]+=scale*dz;
    }
    this.version++;
    return true;
  }
}
