import { createRenderer } from './renderer.js?v=20261214b';
import { Trails } from './trails.js?v=20261214b';

const $ = selector => document.querySelector(selector);
const times = [...document.querySelectorAll('[data-time]')];
const brushes = [...document.querySelectorAll('[data-shape]')];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile=matchMedia('(pointer:coarse)').matches;
const sky={time:0, light:[1,0,0]};
const ink=new Trails();
let canvas=$('#sea'), engine, paused=reduced, wind=1, life=20, choice=0;
let dirty=true, fresh=true, settling=0, current='free', capture=null;
const initialBudget=mobile?740000:2460000;
let pixelBudget=initialBudget, last=0, slow=0;
let messageTimer, pointerTimer, viewTimer, shapePointer;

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
  fresh=dirty=true;
  settling=0;
}
function pause(value) {
  paused=value;
  const label=paused?'继续流动':'暂停流动';
  $('#pause').setAttribute('aria-label',label);
  $('#pause').title=label+'（空格）';
  $('#pause svg').innerHTML=paused?'<path d="M6 4 20 12 6 20Z"/>':'<path d="M8 5v14m8-14v14" stroke-width="2.5"/>';
  dirty=true;
}
function adjust() {
  ink.width=+$('#width').value/100;
  wind=+$('#wind').value;
  life=+$('#life').value;
  $('output[for="width"]').value=$('#width').value+'%';
  $('output[for="wind"]').value=wind.toFixed(1)+' ×';
  $('output[for="life"]').value=life+' 秒';
  dirty=true;
}
function chooseLight(index) {
  choice=index;
  times.forEach((button,i)=>button.setAttribute('aria-pressed',i===choice));
  dirty=true;
}
function chooseBrush(name) {
  settings(false);
  $('#hint').style.opacity='0';
  if(name==='free') ink.removeSample();
  else ink.shape(name,reduced);
  select(name);
  fresh=dirty=true;
}
function clear() {
  settings(false);
  ink.reset();
  select('free');
  fresh=dirty=true;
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
  canvas.onpointerdown=e=>{
    if(e.button!==0 || shapePointer!=null) return;
    if(!$('#settings').hidden) {settings(false);return;}
    shapePointer=e.pointerId;
    canvas.setPointerCapture(e.pointerId);
    track(e);
    $('#hint').style.opacity='0';
    select('free');
    ink.start(...point(e));
    dirty=true;
  };
  canvas.onpointermove=e=>{
    track(e);
    if(shapePointer!==e.pointerId) return;
    for (const sample of e.getCoalescedEvents?.()||[]) ink.move(...point(sample));
    ink.move(...point(e));
    dirty=true;
  };
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
    if(shapePointer!==e.pointerId) return;
    if (e.type==='pointerup') ink.move(...point(e));
    ink.end();
    shapePointer=null;
    dirty=true;
  };
  canvas.onpointerleave=()=>$('#cursor').hidden=true;
  canvas.oncontextmenu=e=>e.preventDefault();
}
function resetControls() {
  for (const input of document.querySelectorAll('input')) input.value=input.defaultValue;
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
  // Keep the chosen instant fixed during multisample rendering.
  const aspect=canvas.clientWidth/canvas.clientHeight;
  const maxSide=Math.min(engine.maxSide,mobile ? 2400 : pixelBudget<550000 ? 2560 : 3840);
  const long=Math.min(maxSide,Math.floor(Math.sqrt(10000000*Math.max(aspect,1/aspect))));
  const w=Math.round(long*Math.min(1,aspect)),h=Math.round(long*Math.min(1,1/aspect));
  capture={pass:0,total:mobile ? 14 : 24, time:sky.time,light:sky.light.slice(),mask:ink.strokes.length?ink.plume:null};
  engine.resize(w,h);
  $('#save').disabled=true;
  $('#hint').style.opacity='0';
  clearTimeout(messageTimer);
  dirty=true;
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
  a.download='云海-'+times[choice].textContent.trim()+'-'+Date.now()+'.png';
  a.href=URL.createObjectURL(blob);
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}

times.forEach((button,i)=>button.onclick=()=>chooseLight(i));
brushes.forEach(button=>button.onclick=()=>chooseBrush(button.dataset.shape));
$('#adjust').onclick=()=>settings($('#settings').hidden);
$('#clear').onclick=clear;
$('#defaults').onclick=resetControls;
$('#pause').onclick=()=>pause(!paused);
$('#save').onclick=save;
$('#expand').onclick=fullscreen;
$('#settings').oninput=adjust;
document.addEventListener('fullscreenchange',expanded);
document.addEventListener('keydown',e=>{
  if(e.key==='Escape') {
    settings(false);
    document.body.classList.remove('immersive');
    expanded();
  }
  if(e.ctrlKey||e.metaKey||e.altKey||e.repeat) return;
  if(e.code==='Space'&&!e.target.closest('button,input,a')) {
    e.preventDefault();pause(!paused);
  }
});
window.addEventListener('resize',handleSize);
document.addEventListener('visibilitychange',()=>{last=0;});
pause(paused);
expanded();
adjust();
bindSurface();

// Converge a stopped scene, then let the GPU sleep until something changes.
function render(now) {
  requestAnimationFrame(render);
  if(!engine || document.hidden) return;
  if(capture){renderStill();return;}
  if(!dirty && settling>=26) {last=now;return;}
  if(!dirty && now-last<(engine.flat?38:23)) return;
  const ms=last?now-last:16;
  last=now;
  const dt=Math.min(ms*.001,.12);
  const elapsed=paused?0:dt;
  sky.time+=elapsed*wind;
  const moving=elapsed>0 && wind>0;
  const transition=sky.light[choice]<.999;
  if(transition) {
    const t=reduced ? 1 : 1-Math.exp(-dt*5);
    sky.light=sky.light.map((a,i)=>a+((i===choice?1:0)-a)*t);
    if(sky.light[choice]>.999) sky.light=times.map((_,i)=>+(choice===i));
  }
  const update=ink.update(dt,elapsed,life,wind);
  if(current!=='free' && !ink.sample)select('free');
  if(dirty||moving||update||transition||(!paused && ink.strokes.length))settling=0;
  const mask=ink.strokes.length ? (engine.flat?ink.canvas:ink.plume) : null;
  let blend=.129;
  if (mask && update) blend=.24;
  if (transition || ink.active) blend=.38;
  if (fresh) blend=1;
  if(settling)blend=Math.min(blend,1/(settling+1));
  engine.draw({...sky,mask,update,blend,detail:pixelBudget<500000?1.47:1});
  if(fresh) canvas.classList.add('ready');
  fresh=dirty=false;
  settling++;
  // Slow devices step down in resolution without changing the camera or brush.
  if(engine.flat) return;
  if(ms>52) slow+=ms>180 ? 4 : 1;
  else slow=Math.max(0,slow-1);
  if(slow>=14) {
    slow=0;
    if(pixelBudget>215000) {
      pixelBudget=Math.max(210000,Math.round(canvas.width*canvas.height*(ms>180 ? .32 : .66)));
      dimensions();
    } else if(ms>105) {
      fallback();
    }
  }
}
function mount(surface, renderer) {
  if(capture){capture=null;$('#save').disabled=false;$('#status').textContent='';}
  if (shapePointer!=null) ink.end();
  shapePointer=null;
  canvas.replaceWith(surface);
  canvas=surface;
  bindSurface();
  engine=renderer;
  ink.setLowPower(!!engine.flat);
  pixelBudget=engine.flat ? 1100000 : initialBudget;
  slow=last=0;
  dimensions();
}
let preview;
function loadPreview() {
  if(!preview) {
    const surface=canvas.cloneNode();
    preview=import('./flat.js?v=20261214b').then(async({flatRenderer})=>{
      const flat=await flatRenderer(surface);
      if (!engine) mount(surface,flat);
    }).catch(()=>{ preview=null; });
  }
  return preview;
}
async function fallback() {
  engine=null;
  preview=null;
  await loadPreview();
  if (engine) notice('已切换到轻量模式',true);
  else notice('云层载入失败，请刷新后重试');
}
async function init() {
  requestAnimationFrame(render);
  const surface=canvas.cloneNode();
  // Keep the brush interactive even during a slow download of the 3D texture.
  const timer=setTimeout(loadPreview,1100);
  try {
    const renderer=await createRenderer(surface);
    surface.addEventListener('webglcontextlost',e=>{
      e.preventDefault();
      if(canvas===surface) fallback();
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
init();
