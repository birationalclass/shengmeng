// The scene and the music have separate clocks. Changing daylight, camera,
// or even switching to the low-power renderer must not restart the phrase.
export function installMusic(notice){
  const button=document.querySelector('#music');
  const slider=document.querySelector('#volume');
  const output=document.querySelector('output[for=volume]');
  const storageKey='cloud-sea.music.v1';
  let enabled=true, previous=+slider.defaultValue;
  try{
    const saved=JSON.parse(localStorage.getItem(storageKey));
    if(saved && Number.isInteger(saved.volume) && saved.volume>=0 && saved.volume<=100){
      slider.value=saved.volume;
      enabled=saved.enabled!==false && saved.volume>0;
      if(saved.volume)previous=saved.volume;
    }
  }catch{}
  function remember(){
    try{localStorage.setItem(storageKey,JSON.stringify({enabled,volume:+slider.value}));}catch{}
  }
  const track=new Audio();
  track.loop=true;
  track.preload='none';
  let context,gain,attempt=0,frame=0,state='idle',retry=false;
  let suspended=false;
  function display(next){
    state=next;
    const active=state==='playing',loading=state==='loading';
    button.classList.toggle('pending',loading);
    button.setAttribute('aria-pressed',active);
    const label=active?'关闭背景音乐':loading?'取消载入配乐':'开启背景音乐';
    button.setAttribute('aria-label',label);
    button.title=label+' · 云间引';
  }
  // System-volume-only devices (notably iOS) need a GainNode. Other
  // devices can stream directly, without keeping an AudioContext alive.
  track.volume=.001;
  const fixedVolume=track.volume>.01;
  function connect(){
    if(!fixedVolume||gain)return;
    const AudioCtx=window.AudioContext||window.webkitAudioContext;
    if(!AudioCtx)return;
    context=new AudioCtx();
    gain=context.createGain();
    gain.gain.value=0;
    context.createMediaElementSource(track).connect(gain).connect(context.destination);
  }
  function fade(target,seconds,done){
    cancelAnimationFrame(frame);
    const level=gain?gain.gain:track;
    const key=gain?'value':'volume';
    const from=level[key],then=performance.now();
    function step(){
      const t=Math.min(1,(performance.now()-then)/(seconds*1000));
      level[key]=Math.max(0,Math.min(1,from+(target-from)*t*t*(3-2*t)));
      if(t<1)frame=requestAnimationFrame(step);
      else done?.();
    }
    step();
  }
  function stop(now=false){
    attempt++;
    display('idle');
    cancelAnimationFrame(frame);
    if(now||track.paused)track.pause();
    else fade(0,.22,()=>track.pause());
  }
  function fail(){
    stop(true);
    retry=true;
    notice('配乐暂时无法加载，点音符重试',true);
  }
  async function start(gesture=false){
    if(!enabled||!+slider.value||document.hidden||state!=='idle'||(fixedVolume&&!gesture&&!gain))return;
    const id=++attempt;
    display('loading');
    try{
      connect();
      if(!track.src||retry||track.error){
        track.src='./yun-jian-yin.mp3?v=20261214j';
        retry=false;
      }
      cancelAnimationFrame(frame);
      if(track.paused){
        if(gain)gain.gain.value=0;
        else track.volume=.001;
      }
      // Both calls must take place inside the trusted input event on mobile.
      const ready=context?.state!=='running'?context?.resume():null;
      await Promise.all([track.play(),ready]);
      if(attempt!==id)return;
      if(track.paused||document.hidden){stop(true);return;}
      display('playing');
      fade(+slider.value/100,.85);
    }catch(e){
      if(attempt!==id)return;
      if(e.name==='NotAllowedError'||e.name==='AbortError'){
        stop(true); // A tap can unlock playback, with no repeated auto attempts.
      }else fail();
    }
  }
  track.addEventListener('error',()=>{if(state!=='idle')fail();});
  track.addEventListener('pause',()=>{
    if(state==='playing'&&track.paused)display('idle');
  });
  function volume(user){
    const value=+slider.value;
    output.value=value+'%';
    if(value)previous=value;
    if(user){
      enabled=value>0;
      if(!enabled)stop();
      else if(state==='playing')fade(value/100,.075);
      else start(true);
      remember();
    }
  }
  volume(false);
  slider.oninput=()=>volume(true);
  button.onclick=()=>{
    enabled=state==='idle';
    if(!enabled)stop();
    else{
      if(!+slider.value)slider.value=previous;
      volume(false);
      start(true);
    }
    remember();
  };
  // Prefer the first frame of the clouds over preloading any audio data.
  let started=false;
  function ready(){
    if(started)return;
    started=true;
    if(enabled&&!retry&&state==='idle'&&!navigator.connection?.saveData)start();
  }
  function unlock(e){
    if(!enabled||retry||state!=='idle'||!e.isTrusted||e.target.closest('#music,#volume,a'))return;
    if(e.type==='keydown'&&(e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.key==='Tab'))return;
    start(true);
  }
  document.addEventListener('pointerup',unlock,{passive:true});
  document.addEventListener('keydown',unlock);
  document.addEventListener('click',unlock);
  function hide(){
    if(state!=='idle')suspended=true;
    stop(true);
  }
  function show(){
    if(document.hidden||!suspended)return;
    suspended=false;
    if(enabled&&!retry)start();
  }
  document.addEventListener('visibilitychange',()=>document.hidden?hide():show());
  window.addEventListener('pagehide',hide);
  window.addEventListener('pageshow',show);
  return {ready,reset(){
    volume(false);
    if(state==='playing')fade(+slider.value/100,.1);
    remember();
  }};
}
