import { Weather } from './weather.js?v=20261214f';
import { forms } from './forms.js?v=20261214f';
import { Flight, daylight } from './flight.js?v=20261214f';
import { createRenderer } from './renderer.js?v=20261214f';
import { Trails } from './trails.js?v=20261214e';

const $ = selector => document.querySelector(selector);
const times = [...document.querySelectorAll('[data-time]')];
const brushes = [...document.querySelectorAll('[data-shape]')];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile=matchMedia('(pointer:coarse)').matches;
const sky={time:0, light:[1,0,0]};
const ink=new Trails();
let canvas=$('#sea'), engine, paused=reduced, wind=1, life=20;
let dirty=false, fresh=true, settling=0, current='free', capture=null;
const initialBudget=mobile?740000:2460000;
let pixelBudget=initialBudget, last=0, ticket=0, hudTime=0, wasFlying=false;
let messageTimer, pointerTimer, viewTimer, shapePointer;


const pilot=new Flight();
const weather=new Weather();
const frequencies=document.querySelectorAll('[data-frequency]');
forms.forEach(({name},i)=>$('#form').add(new Option(name,i)));
function setFrequency(value){
  weather.frequency=value;
  if(!value||!weather.current){
    weather.reset();
    weather.wait=.65;
    sky.formation=null;
  }
  frequencies.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.frequency===value));
  wake(true);
}
frequencies.forEach(b=>b.onclick=()=>setFrequency(+b.dataset.frequency));
$('#form').onchange=e=>{
  weather.choice=+e.target.value;
  if(weather.frequency){
    weather.reset();
    weather.wait=.45;
    sky.formation=null;
  }
  wake(true);
};
$('#bloom').onclick=()=>{
  settings(false);
  if(paused)pause(false);
  weather.start(pilot,innerWidth/innerHeight,true);
  wake(true);
};
let style='rise',minute=405,lapse=0;
const presets=[405,720,1060,1320];
const clockText=n=>[Math.floor(n/60),Math.floor(n%60)].map(v=>('0'+v).slice(-2)).join(':');
function setMinute(n,manual=true){
  minute=(n%1440+1440)%1440;
  const time=clockText(minute);
  if(manual||$('#clock span').textContent!==time) {
    $('#clock span').textContent=time;
    if(document.activeElement!==$('#exact')||manual)$('#exact').value=time;
    $('#minute').value=Math.floor(minute);
    $('#minute').setAttribute('aria-valuetext',time);
    times.forEach((b,i)=>b.setAttribute('aria-pressed',Math.floor(minute)===presets[i]));
  }
  Object.assign(sky,daylight(minute,innerWidth/innerHeight));
  if(manual)wake(true);
}
function dayPanel(open){
  if(open)settings(false);
  $('#daypanel').hidden=!open;
  $('#clock').setAttribute('aria-expanded',open);
}
$('#clock').onclick=()=>dayPanel($('#daypanel').hidden);
$('#minute').oninput=e=>setMinute(+e.target.value);
$('#earlier').onclick=()=>setMinute(Math.floor(minute)-1);
$('#later').onclick=()=>setMinute(Math.floor(minute)+1);
$('#exact').oninput=e=>{
  if(e.target.value)setMinute(e.target.valueAsNumber/60000);
};
$('#exact').onblur=()=>{$('#exact').value=clockText(minute);wake();};
$('#lapse').oninput=e=>{
  lapse=+e.target.value;
  $('output[for=lapse]').value=lapse ? '每秒 '+lapse+' 分钟':'固定';
  wake();
};
$('output[for=lapse]').value='固定';
times.forEach((button,i)=>button.onclick=()=>setMinute(presets[i]));
document.addEventListener('pointerdown',e=>{
  if(!e.target.closest('#clock,#daypanel,#sea'))dayPanel(false);
  if(!e.target.closest('#settings,#adjust,#tune,#sea'))settings(false);
});
function setSpeed(value){
  pilot.speed=Math.min(500,Math.max(0,value));
  $('#speed').value=pilot.speed;
  $('output[for=speed]').value=pilot.speed+' m/s';
  wake();
}
$('#speed').oninput=e=>setSpeed(+e.target.value);
function hud(){
  const value=Math.round((pilot.eye[1]+1.6)*1000)+' m';
  if($('#alt').value!==value)$('#alt').value=value;
}
function home(){
  weather.reset();
  sky.formation=null;
  pilot.home();
  pilot.begin(ink.strokes.length>0);
  hud();
  wake(true);
}
$('#resetview').onclick=home;
function setMode(mode){
  if(mode===pilot.mode)return;
  settings(false);
  dayPanel(false);
  ink.end();
  shapePointer=null;
  $('#cursor').hidden=true;
  if(mode==='paint'){
    weather.reset();
    sky.formation=null;
  }
  pilot.mode=mode;
  pilot.begin(ink.strokes.length>0);
  document.body.dataset.mode=mode;
  document.querySelectorAll('button[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));
  $('.flight-hint').textContent=mode==='cruise'
    ? (mobile?'拖动环顾四周　·　滑动调节航速':'拖动环顾四周　·　滚轮调速　·　空格暂停')
    : (mobile||innerWidth<650?'左侧摇杆移动　·　拖动转向　·　右侧升降':'W A S D 移动　·　拖动转向　·　Q 降 E 升　·　Shift 加速');
  $('#sea').setAttribute('aria-label',mode==='paint'?'拖动让云朵聚拢成画':$('.flight-hint').textContent);
  if(mode!=='paint'&&paused)pause(false);
  $('#stick span').style.transform='';
  hud();
  wake();
}
document.querySelectorAll('button[data-mode]').forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
document.querySelectorAll('button[data-style]').forEach(b=>b.onclick=()=>{
  style=b.dataset.style;
  document.querySelectorAll('[data-style]').forEach(el=>el.setAttribute('aria-pressed',el===b));
  if(current!=='free')chooseBrush(current);
});
function hold(element,move,stop){
  let id=null;
  element.onpointerdown=e=>{
    if(id!==null)return;
    id=e.pointerId;
    element.setPointerCapture(id);
    move(e);
    wake();
  };
  element.onpointermove=e=>{if(id===e.pointerId){move(e);wake();}};
  element.onpointerup=element.onpointercancel=element.onlostpointercapture=e=>{
    if(id!==e.pointerId)return;
    id=null;
    stop();
    wake();
  };
}
hold($('#stick'),e=>{
  const {left,top,width}=e.currentTarget.getBoundingClientRect();
  const x=e.clientX-left-width*.5, y=e.clientY-top-width*.5, r=width*.32;
  const s=Math.max(Math.hypot(x,y),r);
  pilot.stick=[x/s,-y/s];
  $('#stick span').style.transform='translate('+r*x/s+'px,'+r*y/s+'px)';
},()=>{pilot.stick=[0,0];$('#stick span').style.transform='';});
document.querySelectorAll('[data-lift]').forEach(b=>hold(b,()=>pilot.lift=+b.dataset.lift,()=>pilot.lift=0));
window.addEventListener('keyup',e=>pilot.keys.delete(e.code));
window.addEventListener('blur',()=>{pilot.release();$('#stick span').style.transform='';});
function place(){
  if(!ink.strokes.length||pilot.placed!==pilot.version){
    ink.reset();
    pilot.anchorHere();
  }
}

function notice(msg,restoreHint=false) {
  clearTimeout(messageTimer);
  $('#hint').style.opacity='0';
  $('#status').textContent=msg;
  messageTimer=setTimeout(()=>{
    $('#status').textContent='';
    if(restoreHint && !ink.strokes.length && $('#settings').hidden) $('#hint').style.opacity='1';
  },2400);
}
function select(name) {
  current=name;
  for(const b of brushes) b.setAttribute('aria-pressed',b.dataset.shape===name);
}
function settings(open) {
  $('#settings').hidden=!open;
  $('#tune').setAttribute('aria-expanded',open);
  $('#adjust').setAttribute('aria-expanded',open);
  if(open) {
    $('#hint').style.opacity='0';
    $('#status').textContent='';
  }
}
function dimensions() {
  if(!engine) return;
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(!w||!h) return;
  const k=Math.min(devicePixelRatio||1, Math.sqrt(pixelBudget/(w*h)),4096/w,4096/h);
  engine.resize(Math.round(w*k),Math.round(h*k));
  ink.resize(w,h);
  setMinute(minute,false);
  wake(true);
  settling=0;
  lock=3;
}
function pause(value) {
  paused=value;
  if(paused)hud();
  const label=paused?'继续流动':'暂停流动';
  $('#pause').setAttribute('aria-label',label);
  $('#pause').title=label+'（空格）';
  $('#pause svg').innerHTML=paused?'<path d="M6 4 20 12 6 20Z"/>':'<path d="M8 5v14m8-14v14" stroke-width="2.5"/>';
  wake();
}
function adjust() {
  ink.width=+$('#width').value/100;
  ink.duration=+$('#duration').value;
  $('output[for=duration]').value=ink.duration.toFixed(1)+' 秒';
  sky.turbulence=+$('#roll').value;
  $('output[for=roll]').value=sky.turbulence?sky.turbulence.toFixed(1)+' ×':'关';
  wind=+$('#wind').value;
  life=+$('#life').value;
  $('output[for="width"]').value=$('#width').value+'%';
  $('output[for="wind"]').value=wind.toFixed(1)+' ×';
  $('output[for="life"]').value=life+' 秒';
  wake();
}
function chooseBrush(name) {
  settings(false);
  $('#hint').style.opacity='0';
  if(name==='free') ink.removeSample();
  else {pilot.anchorHere();ink.shape(name,reduced,style);}
  select(name);
  wake(true);
}
function clear() {
  settings(false);
  ink.reset();
  select('free');
  wake(true);
  $('#hint').style.opacity='1';
  $('#status').textContent='';
}
function track(e) {
  if(e.pointerType!=='mouse') return;
  const ring=$('#cursor');
  const d=Math.max(10,Math.min(canvas.clientWidth,canvas.clientHeight)*.056*ink.width);
  ring.style.width=ring.style.height=d+'px';
  ring.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)';
  ring.hidden=false;
  clearTimeout(pointerTimer);
  pointerTimer=setTimeout(()=>ring.hidden=true,1100);
}

function bindSurface() {
  const point=e=>[e.clientX/canvas.clientWidth,e.clientY/canvas.clientHeight];
  canvas.onwheel=e=>{
    if(pilot.mode==='paint'||e.ctrlKey)return;
    e.preventDefault();
    setSpeed(pilot.speed-5*Math.sign(e.deltaY));
  };
  canvas.onpointerdown=e=>{
    if(e.button!==0 || shapePointer!=null) return;
    if(!$('#settings').hidden||!$('#daypanel').hidden) {settings(false);dayPanel(false);return;}
    shapePointer=e.pointerId;
    canvas.setPointerCapture(e.pointerId);
    if(pilot.mode!=='paint'){
      pilot.drag=[e.clientX,e.clientY];
      return;
    }
    track(e);
    select('free');
    place();
    ink.start(...point(e),style);
    wake();
  };
  canvas.onpointermove=e=>{
    if(pilot.mode==='paint')track(e);
    if(shapePointer!==e.pointerId) return;
    if(pilot.mode!=='paint'){
      if(!pilot.drag)return;
      const gain=1.72/Math.max(350,Math.min(canvas.clientWidth,canvas.clientHeight));
      pilot.turn((e.clientX-pilot.drag[0])*gain,(pilot.drag[1]-e.clientY)*gain);
      pilot.drag=[e.clientX,e.clientY];
      wake();
      return;
    }
    for (const sample of e.getCoalescedEvents?.()||[]) ink.move(...point(sample));
    ink.move(...point(e));
    wake();
  };
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
    if(shapePointer!==e.pointerId) return;
    if (pilot.mode==='paint'&&e.type==='pointerup') ink.move(...point(e));
    ink.end();
    shapePointer=pilot.drag=null;
    wake();
  };
  canvas.onpointerleave=()=>$('#cursor').hidden=true;
  canvas.oncontextmenu=e=>e.preventDefault();
}
function resetControls() {
  $('#form').value=-1;
  weather.choice=-1;
  weather.reset();
  setFrequency(2);
  for (const input of document.querySelectorAll('#settings input')) input.value=input.defaultValue;
  adjust();
}
function handleSize() {
  clearTimeout(viewTimer);
  viewTimer=setTimeout(()=>{if(!capture)dimensions();},90);
}
function expanded() {
  const on=document.fullscreenElement || document.body.classList.contains('immersive');
  const label=document.fullscreenEnabled?'全屏':'沉浸模式';
  $('#expand').title=on?'退出'+label:label;
  $('#expand').setAttribute('aria-label',$('#expand').title);
  $('#expand path').setAttribute('d',on?'M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3':'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6');
}
async function fullscreen() {
  if(!document.fullscreenEnabled) {
    settings(false);
    document.body.classList.toggle('immersive');
    expanded();
    return;
  }
  try {
    if(document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {notice('当前窗口无法全屏');}
}
function save() {
  if(!engine) {notice('云层正在载入，请稍候');return;}
  settings(false);
  if(capture)return;
  if (engine.flat) {canvas.toBlob(download,'image/png');return;}
  if(ink.strokes.length)ink.update(0,0,life,wind);
  // Keep the chosen instant fixed during multisample rendering.
  const aspect=canvas.clientWidth/canvas.clientHeight;
  const maxSide=Math.min(engine.maxSide,mobile ? 2400 : level>=3 ? 2560 : 3840);
  const long=Math.min(maxSide,Math.floor(Math.sqrt(10000000*Math.max(aspect,1/aspect))));
  const w=Math.round(long*Math.min(1,aspect)),h=Math.round(long*Math.min(1,1/aspect));
  capture={pass:0,total:mobile ? 14 : 24, ...sky,...pilot.frame(),mask:ink.strokes.length?ink.plume:null};
  engine.resize(w,h);
  $('#save').disabled=true;
  $('#hint').style.opacity='0';
  clearTimeout(messageTimer);
  wake();
}
function renderStill() {
  const shot=capture;
  shot.pass++;
  $('#status').textContent='正在渲染 '+canvas.width+' × '+canvas.height+'　'+Math.round(100*shot.pass/shot.total)+'%';
  engine.draw({...shot,update:shot.pass===1,blend:1/shot.pass,detail:.84});
  if (shot.pass===shot.total) {
    canvas.toBlob(download,'image/png');
    capture=null;
    $('#status').textContent='';
    $('#save').disabled=false;
    dimensions();
    last=0;
  }
}
function download(blob) {
  if(!blob) {notice('画面保存失败，请重试');return;}
  const a=document.createElement('a');
  a.download='云海-'+clockText(minute).replace(':','')+'-'+Date.now()+'.png';
  a.href=URL.createObjectURL(blob);
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}


brushes.forEach(button=>button.onclick=()=>chooseBrush(button.dataset.shape));
$('#tune').onclick=$('#adjust').onclick=()=>settings($('#settings').hidden);
$('#clear').onclick=clear;
$('#defaults').onclick=resetControls;
$('#pause').onclick=()=>pause(!paused);
$('#save').onclick=save;
$('#expand').onclick=fullscreen;
$('#settings').oninput=adjust;
document.addEventListener('fullscreenchange',expanded);
document.addEventListener('keydown',e=>{
  if(e.key==='Escape') {
    dayPanel(false);
    settings(false);
    document.body.classList.remove('immersive');
    expanded();
  }
  if(e.ctrlKey||e.metaKey||e.altKey||e.repeat) return;
  if(e.target.matches('input[type=time],select'))return;
  if(pilot.mode!=='paint') {
    if(e.code==='KeyR'){home();return;}
    if(/^(Key[WASDQE]|Arrow(Left|Right|Up|Down)|Shift(Left|Right))$/.test(e.code)){
      if(e.code.startsWith('Arrow') && e.target.matches('input')) return;
      e.preventDefault();
      pilot.keys.add(e.code);
      wake();
      return;
    }
  }
  if(e.code==='Space'&&!e.target.closest('a,#settings button')&&(pilot.mode!=='paint'||!e.target.closest('button,input'))) {
    e.preventDefault();pause(!paused);
  }
});
window.addEventListener('resize',handleSize);
document.addEventListener('visibilitychange',()=>{
  last=0;
  if(document.hidden){
    cancelAnimationFrame(ticket);
    ticket=0;
    pilot.release();
    ink.end();
    shapePointer=null;
    $('#stick span').style.transform='';
  }else wake();
});
setMode(document.body.dataset.mode);
pause(paused);
setMinute(405);
expanded();
adjust();
bindSurface();


// One render request at a time. A converged or hidden scene has no animation
// callback, and a new gesture wakes it without including idle time in dt.
function schedule(){
  if(engine && !ticket && !document.hidden) ticket=requestAnimationFrame(render);
}
function wake(reset=false){
  if(reset)fresh=true;
  dirty=true;
  schedule();
}
const density=[1,.82,.68,.54,.44,.36,.30];
let level=0, pressure=0, headroom=0, lock=0;
function tune(ms){
  // Ignore page startup, isolated stalls and pauses. Only persistent misses
  // change the number of rays, never the display size or scattering model.
  if(lock>0){lock--;return;}
  const minArea=mobile?109000:182000;
  const late=ms>43;
  pressure=late?pressure+(ms>100?3:1):Math.max(0,pressure-2);
  headroom=(!late && ms<35.5)?headroom+1:Math.max(0,headroom-6);
  if(pressure>=9){
    const next=level+1;
    if(next<density.length && canvas.width*canvas.height*density[next]**2>=minArea){
      level=next;
      lock=3;
    }else if(ms>125 && pressure>=24){
      fallback();
      return;
    }else if(pressure<24)return;
    pressure=headroom=0;
  }else if(level && headroom>105){
    // Slow recovery prevents hunting around the phone's thermal limit.
    level--;
    headroom=pressure=0;
    lock=12;
  }
}
function render(now){
  ticket=0;
  if(!engine||document.hidden){last=0;return;}
  if(capture){renderStill();schedule();return;}
  const ms=last?now-last:16;
  const input=ink.active || pilot.drag || (pilot.mode==='free' &&
    (pilot.keys.size || pilot.lift || pilot.stick[0] || pilot.stick[1]));
  const interval=engine.flat?37:input?15:19.5;
  if(last && ms<(dirty?Math.min(13,interval):interval)){schedule();return;}
  last=now;
  const dt=Math.min(ms*.001,.12);
  const elapsed=paused?0:dt;
  sky.time+=elapsed*wind;
  const flying=pilot.fly(elapsed);
  if(flying && now-hudTime>=85){hud();hudTime=now;}
  if(!flying && wasFlying)hud();
  wasFlying=flying;
  const transition=elapsed*lapse>0&&document.activeElement!==$('#exact');
  if(transition)setMinute(minute+elapsed*lapse,false);
  const update=ink.update(dt,elapsed,life,wind);
  if(current!=='free'&&!ink.sample)select('free');
  const mask=ink.strokes.length?(engine.flat?ink.canvas:ink.plume):null;
  const before=sky.formation;
  sky.formation=weather.step(elapsed,pilot,innerWidth/innerHeight,!!mask);
  if(before!==sky.formation)fresh=true;
  const automatic=pilot.mode!=='paint'&&(weather.frequency>0||sky.formation);
  const moving=flying||transition||update||(!paused&&(wind>0||!!mask||automatic));
  if(dirty||moving)settling=0;
  let blend=mask && update ? .24 : .129;
  if(transition||ink.active)blend=.38;
  if(sky.formation&&!paused)blend=Math.max(.24,blend);
  if(flying)blend=Math.max(blend,.246);
  if(fresh)blend=1;
  if(settling)blend=Math.min(blend,1/(settling+1));
  // After motion stops the entire ray grid converges at native quality.
  const sampling=settling>=2 ? 1 : density[level];
  engine.draw({...sky,...pilot.frame(),mask,update,blend,sampling});
  if(fresh)canvas.classList.add('ready');
  if(!engine.flat && !fresh && !paused && moving)tune(ms);
  fresh=dirty=false;
  settling++;
  if(moving||settling<(engine?.flat?2:26))schedule();
  else last=0;
}
function mount(surface, renderer) {
  if(capture){capture=null;$('#save').disabled=false;$('#status').textContent='';}
  if (shapePointer!=null) ink.end();
  shapePointer=null;
  const old=engine;
  canvas.replaceWith(surface);
  canvas=surface;
  bindSurface();
  engine=renderer;
  old?.dispose?.();
  ink.setLowPower(!!engine.flat);
  pixelBudget=engine.flat ? 1100000 : initialBudget;
  level=pressure=headroom=last=0;
  dimensions();
}
let preview;
function loadPreview() {
  if(!preview) {
    const surface=canvas.cloneNode();
    preview=import('./flat.js?v=20261214f').then(async({flatRenderer})=>{
      if(engine)return;
      const flat=await flatRenderer(surface,()=>wake());
      if(!engine)mount(surface,flat);
      else flat.dispose();
    }).catch(()=>{ preview=null; });
  }
  return preview;
}
async function fallback() {
  const old=engine;
  engine=null;
  old?.dispose?.();
  preview=null;
  await loadPreview();
  if (engine) notice('已切换到轻量模式',true);
  else notice('云层载入失败，请刷新后重试');
}
async function init() {
  const surface=canvas.cloneNode();
  // Keep the brush interactive even during a slow download of the 3D texture.
  const timer=setTimeout(loadPreview,2000);
  try {
    const renderer=await createRenderer(surface,()=>clearTimeout(timer));
    surface.addEventListener('webglcontextlost',e=>{
      e.preventDefault();
      if(canvas===surface && engine)fallback();
    },{once:true});
    mount(surface,renderer);
  } catch(error) {
    console.warn('Cloud renderer:',error.message);
    if (!engine) await loadPreview();
    if (engine) notice('已切换到轻量模式',true);
    else notice('云层载入失败，请刷新后重试');
  } finally {
    clearTimeout(timer);
  }
}
// Let the cover and controls paint before the browser starts its GPU process.
requestAnimationFrame(()=>setTimeout(init,0));
