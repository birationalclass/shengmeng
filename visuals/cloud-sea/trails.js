import { curve } from './curves.js?v=20261214c';
import { Plume } from './plume.js?v=20261214c';

const clamp = t => Math.max(0,Math.min(t,1));
const ease = t => t*t*(3-2*t);
const scales = {heart:.53, infinity:.78, spiral:.49, star:.53, rose:.517};
const durations = {heart:2.6, infinity:2.75, spiral:3, star:2.65, rose:3.45};
const handDuration = 1.8;

export class Trails {
  constructor() {
    this.plume=new Plume();
    this.serial=0;
    this.seconds=0;
    this.formation=0;
    this.duration=5.2;
    this.setLowPower(false);
    this.strokes = [];
    this.version = null;
    this.width = 1;
  }
  set duration(value) {
    const seconds=Number(value);
    this._duration=Number.isFinite(seconds)?Math.min(12,Math.max(1,seconds)):5.2;
  }
  get duration() { return this._duration; }
  setLowPower(value) {
    this.lowPower=value;
    this.canvas = document.createElement('canvas');
    this.ctx=this.canvas.getContext('2d',{alpha:false,willReadFrequently:value});
    this.version=null;
  }
  resize(w,h) {
    this.viewHeight=h;
    const ratio = Math.min(1.25, Math.sqrt((this.lowPower?340000:900000)/(w*h)));
    this.canvas.width = Math.max(1,Math.round(w*ratio));
    this.canvas.height = Math.max(1,Math.round(h*ratio));
    if (!this.lowPower) this.plume.resize(w/h, w*h<440000);
    this.short = Math.min(this.canvas.width,this.canvas.height);
    this.version = null;
  }
  removeSample() { this.strokes = this.strokes.filter(a=>!a.name); }
  reset() { this.strokes.length = 0; this.active = null; this.version = null; }
  get sample() { return this.strokes.at(-1)?.name; }
  add(props) {
    if(this.strokes.length>=24) this.strokes.shift();
    this.strokes.push({...props, id:++this.serial, age:0, progress:0, strength:1});
    this.version = null;
    return this.strokes.at(-1);
  }
  shape(name,still,style='trace') {
    this.reset();
    const a = this.add({name,style,points:curve(name),size:({star:.061,rose:.067,spiral:.069,infinity:.083,heart:.095})[name]});
    if (still) a.progress=1;
  }
  start(x,y,style='trace') {
    this.end();
    const birth=style==='rise'?this.formation:this.seconds;
    this.active=this.add({style,points:[[x,y,birth]],size:this.width*.105});
  }
  move(x,y) {
    if (!this.active) return;
    const points = this.active.points;
    const [a,b] = points.at(-1);
    if(Math.hypot(x-a,y-b)>.001) points.push([x,y,this.active.style==='rise'?this.formation:this.seconds]);
  }
  end() { this.active=null; }
  update(dt,elapsed,life,speed) {
    this.seconds+=elapsed;
    // Growth is a drawing gesture, so it can finish even with the wind paused.
    this.formation+=dt;
    for(const a of this.strokes){
      if(a.style==='rise' && !a.name) {
        a.progress=clamp((this.formation-a.points.at(-1)[2])/handDuration);
        if(a.progress<1)continue;
      }
      if (a===this.active) continue;
      if (a.name && a.progress<1) {
        a.progress = clamp(a.progress+dt/(a.style==='rise'?this.duration:durations[a.name]));
        if(a.progress>1-1e-9)a.progress=1;
      } else {
        a.age+=elapsed;
        a.drift=(a.drift||0)+elapsed*speed;
        a.strength=1-ease(clamp((a.age/life-.45)/.55));
      }
    }
    this.strokes=this.strokes.filter(a=>a.strength>0);
    const key=this.width+':'+this.strokes.map(a=>[a.points.length,Math.floor((a===this.active?this.seconds:a.age)*23),a.progress,a.strength.toFixed(3)].join('/')).join(',');
    if(key===this.version) return false;
    this.version=key;
    if(!this.lowPower)this.plume.clear();
    const ctx=this.ctx, {width:w,height:h}=this.canvas;
    if(this.lowPower){
      ctx.globalCompositeOperation='source-over';
      ctx.fillStyle='#000';
      ctx.fillRect(0,0,w,h);
      ctx.lineCap='round';
      ctx.lineJoin='round';
      ctx.globalCompositeOperation='lighten';
    }
    for(const a of this.strokes){
      const drift=a.drift||0;
      const compact = clamp((640-this.viewHeight)/264);
      const side=a.name ? Math.min((1-compact*.29)*scales[a.name]*h,w*.735) : 0;
      const rise=a.style==='rise';
      const path = this.lowPower&&!rise?new Path2D():null, samples=[];
      const count = a.name&&!rise ? Math.ceil((.55*a.progress+.45*ease(a.progress))*a.points.length) : a.points.length;
      for(let i=0;i<count;i++) {
        const p=a.points[i];
        let x = a.name ? w*.5+p[0]*side:p[0]*w;
        let y = a.name ? h*(.474-.034*compact)+p[1]*side:p[1]*h;
        const guideX=x, guideY=y;
        x+=drift*this.short*(.0029+.0019*Math.sin(y*18/h+drift*.14));
        y+=drift*this.short*(.0016*Math.cos(x*20/w-drift*.19)-.00124);
        let t;
        if(rise) t=a.name?a.progress:clamp((this.formation-p[2])/handDuration);
        else {
          const growth=a.name ? clamp((count-1-i)/78+a.age*1.7) : clamp((this.seconds-p[2])*2.2);
          t=elapsed || (a.name && a.progress<1) ? ease(growth) : 1;
        }
        samples.push([x,y,t,guideX,guideY]);
        if(path) {
          if(i===0) { path.moveTo(x,y); path.lineTo(x+.01,y); }
          else path.lineTo(x,y);
        }
      }
      if(!samples.length)continue;
      const diameter = (a.name ? a.size*this.width : a.size)*this.short*(this.lowPower?1+.011*a.age:1);
      if(!path) {
        this.plume.trace(samples,a,diameter,w,h,this.lowPower?ctx:null);
        continue;
      }
      // Only the lightweight renderer needs the flat guide.
      for(let i=16;i>=4;i--){
        const v=Math.round(255*a.strength*ease(clamp((17-i)/13)));
        ctx.strokeStyle='rgb('+v+','+v+','+v+')';
        ctx.lineWidth=diameter*i/16;
        ctx.stroke(path);
      }
    }
    return true;
  }
}
