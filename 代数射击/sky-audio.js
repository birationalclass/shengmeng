/* Clockwork effects. All samples are synthesized locally on first interaction. */
(() => {
  'use strict';
  const notes=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51];
  function sounds(ctx){
    const samples={},rate=ctx.sampleRate,tau=Math.PI*2;
    function sound(name,length,voice){
      const buffer=ctx.createBuffer(1,Math.ceil(rate*length),rate);
      const out=buffer.getChannelData(0);
      let lo=0,hi=0,mid=0;
      for(let j=0;j<out.length;j++){
        const t=j/rate,r=Math.random()*2-1;
        lo+=.036*(r-lo);mid+=.29*(r-mid);hi+=.62*(r-hi);
        const edge=Math.min(1,t*725,(length-t)*120);
        out[j]=Math.tanh(voice(t,lo,mid-lo,hi-mid))*edge;
      }
      samples[name]=buffer;
    }
    const wave=(t,f,k=0)=>Math.sin(tau*(f*t+k*(1-Math.exp(-32*t))));
    const decay=(t,rate)=>Math.exp(-rate*t);
    sound('shot',.126,(t,l,m,h)=>.39*decay(t,41)*wave(t,125,5)+.48*decay(t,52)*m+.28*h*decay(t,82));
    sound('fast',.179,(t,l,m)=>decay(t,28)*(.31*wave(t,165,12)+.35*m+.22*wave(t,440,8)));
    sound('hit',.15,(t,l,m,h)=>.56*m*decay(t,26)+.26*wave(t,232,1)*decay(t,36)+.46*h*decay(t,71));
    sound('brass',.28,(t,l,m,h)=>.35*decay(t,16)*(.44*wave(t,1046)+.24*wave(t,2351)+.27*wave(t,502)+h)+m*decay(t,42));
    sound('steam',.85,(t,l,m,h)=>(1.92*l+.65*m+.6*h*t)*decay(t,4)+.51*wave(t,48,5)*decay(t,10));
    sound('vault',.57,(t,l,m,h)=>1.45*l*decay(t,6)+.68*wave(t,76,6)*decay(t,11)+
      (.56*m+.52*h)*decay(t,9)*(.72+.28*wave(t,32))+.15*wave(t,783)*decay(t,6));
    sound('chime',.57,t=>.55*decay(t,9)*wave(t,880)+.24*decay(t,13)*wave(t,1765)+.13*decay(t,21)*wave(t,3504));
    sound('warn',.28,t=>.58*decay(t,9)*wave(t,659,1.5)+.22*decay(t,13)*wave(t,1320));
    sound('burst',.69,(t,l,m,h)=>(.39*wave(t,245+803*t)+.92*m+.62*h)*decay(t,5)+.52*wave(t,67,4)*decay(t,7));
    sound('hurt',.42,(t,l,m)=>decay(t,11)*(.68*wave(t,69,6)+.41*wave(t,95,2)+m*.9));
    sound('press',.105,(t,l,m,h)=>decay(t,50)*(.59*wave(t,472,2)+m+1.15*h));
    sound('horn',.9,t=>(.56*wave(t,110)+.27*wave(t,220.7)+.2*wave(t,330)+.12*wave(t,440))*Math.min(1,t*32)*decay(t,4));
    return samples;
  }
  window.createSkyAudio=profile=>{
    let ctx,score,bank,music,fx,muted=false,section='',duck=false,shotAt=0,hitAt=0,metalAt=0,chain=0,lastGate=-1;
    function setLevel(param,n,time=.038){
      param.setTargetAtTime(n,ctx.currentTime,time);
    }
    function adjust(){
      if(!ctx)return;
      setLevel(music.gain,profile.music/100*(duck?.32:1),.075);
      setLevel(fx.gain,profile.effects/100);
    }
    function init(){
      if(muted)return;
      try{
        if(!ctx){
          ctx=new AudioContext({latencyHint:'interactive'});
          const limiter=ctx.createDynamicsCompressor();
          limiter.threshold.value=-8;limiter.knee.value=8;limiter.ratio.value=7;
          limiter.attack.value=.004;limiter.release.value=.15;
          limiter.connect(ctx.destination);
          music=ctx.createGain();fx=ctx.createGain();music.gain.value=fx.gain.value=0;
          music.connect(limiter);fx.connect(limiter);
          bank=sounds(ctx);score=window.createSkyScore?.(ctx,music);
          adjust();
        }
        if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(()=>{});
      }catch{muted=true;}
    }
    function sound(k,vol=1,pitch=1,delay=0,x=0){
      if(!bank||ctx.state!=='running'||!profile.effects)return;
      const node=ctx.createBufferSource(),level=ctx.createGain();
      node.buffer=bank[k];node.playbackRate.value=pitch;
      node.connect(level);level.gain.value=vol;
      if(x&&ctx.createStereoPanner){
        const pan=ctx.createStereoPanner();pan.pan.value=Math.max(-.55,Math.min(.55,x*.085));
        level.connect(pan);pan.connect(fx);
      }else level.connect(fx);
      node.start(ctx.currentTime+delay);
    }
    function chimes(freqs,dt=.084,vol=.31){
      freqs.forEach((f,i)=>sound('chime',vol,f/880,i*dt));
    }
    function play(e,b){
      if(!bank||!profile.effects)return;
      const now=ctx.currentTime,x=e.x??b?.x??0;
      switch(e.type){
        case 'gate':
          if(e.label==='+1'){
            chain=now-lastGate<.55?(chain+1)%notes.length:0;lastGate=now;
            sound('chime',.225,notes[chain]/880,0,x);
          }else chimes([659,880,1175],.065);
          break;
        case 'impact':
          if(now>metalAt){sound('brass',.22,.91+Math.random()*.25,0,x);metalAt=now+.103;}
          break;
        case 'kill':
          if(now>hitAt){sound('hit',.15,.82+Math.random()*.48,0,x);hitAt=now+.093;}
          break;
        case 'unseal':sound('vault',.58,1,0,x);sound('brass',.36,1.21,.08,x);break;
        case 'warn':sound('warn',.41,.75);sound('warn',.45,1,.225);break;
        case 'slam':sound('steam',.63,b.boss ? .75:1);break;
        case 'boss':sound('horn',.55);sound('horn',.47,.75,.32);sound('steam',.39,.66);break;
        case 'win':sound('vault',.55,.78);chimes([392,523,659,784,1046,1318],.113,.38);break;
        case 'lose':chimes([392,311,196,98],.16,.37);break;
        case 'choose':chimes([523,659,784]);break;
        case 'burst':sound('burst',.66);break;
      }
    }
    function update(b,modal){
      if(!ctx||muted||document.hidden)return;
      const next=!profile.music?'':!b?'menu':!b.live&&b.mode!=='choose'?'':b.boss?'boss':'run';
      if(next!==section){
        section=next;
        if(next)score?.setScene(next);else score?.stop();
      }
      const soft=['pause','choose'].includes(modal);
      if(soft!==duck){duck=soft;adjust();}
      if(next)score?.update();
      if(!modal&&b?.live&&ctx.currentTime>=shotAt){
        const fast=b.burst>0;
        shotAt=ctx.currentTime+(fast?.078:.131)+Math.random()*.015;
        sound(fast?'fast':'shot',(b.enemies.length||b.boss||b.targets.length) ? .225 : .095,.85+.25*Math.random(),0,b.x);
      }
    }
    function visibility(){
      if(!ctx)return;
      if(document.hidden)ctx.suspend().catch(()=>{});
      else init();
    }
    return {init,adjust,update,sound,play,chimes,visibility};
  };
})();
