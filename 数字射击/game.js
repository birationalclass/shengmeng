(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const {Battle,stages,chapters,tech,perks,clamp,centers,price,lane}=Rush;
  const paths={
    back:'M19 12H4m7-7-7 7 7 7',next:'m9 5 7 7-7 7',fast:'m4 5 7 7-7 7m9-14 7 7-7 7',
    pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
    map:'m2 6 6-3 8 3 6-3v15l-6 3-8-3-6 3ZM8 3v15m8 3V6',
    tool:'M15 3a6 6 0 0 0-6 8l-6 6a3 3 0 0 0 4 4l6-6a6.3 6.3 0 0 0 8-7l-4 4-4-1-1-4 4-4Z',
    sound:'M3 9h4l5-5v16l-5-5H3Zm13-1a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',
    mute:'M3 9h4l5-5v16l-5-5H3Zm13 0 6 6m0-6-6 6', close:'M5 5l14 14M19 5 5 19',
    shield:'M12 2 3 6v5c0 5 5 9 9 11 4-2 9-6 9-11V6ZM12 7v9',
    help:'M7 8a5 5 0 1 1 8 4l-3 2v1M12 20h.01',
    target:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 1v5m0 12v5M1 12h5m12 0h5M12 12h.01',
    plus:'M12 4v16M4 12h16',spark:'m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z',
    charge:'M13 2 3 14h7l-1 8 12-13h-9Z',flag:'M5 22V3h15l-3 5 3 5H5',
    boss:'m2 4 5 3h10l5-3-2 8v5l-4 4H8l-4-4v-5Zm6 9 2 1m6-1-2 1',
    move:'M1 12h22M6 7l-5 5 5 5M18 7l5 5-5 5',home:'m2 11 10-8 10 8m-17 0v10h14V11',
    retry:'M4 10a8 8 0 1 1 1 7m-1-7H1m3 0h5m-5 0V4'
  };
  const fills={bolt:'M14 1 2 14h8l-1 9L22 9h-9Z',star:'M12 1 15.5 8l7.5 1-5.5 5.5L19 22l-7-3.6L5 22l1.5-7.5L1 9l7.5-1Z',
    team:'M15 8a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0M2 21v-2q0-5 8.5-5t8.5 5v2Zm15-9a4 4 0 0 0 0-8 6.8 6.8 0 0 1 0 8m1 2q4 2 3 7h2v-3q0-3-5-4',
    pause:'M5 4h5v16H5Zm9 0h5v16h-5Z',play:'M5 3Q5 1 8 2l13 9q1 1 0 2L8 22q-3 1-3-1Z'};
  const svg=k=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+(k==='coin'?'<circle cx="12" cy="12.7" r="10.4" fill="#e77900"/><circle cx="12" cy="11" r="9" fill="#ffc519" stroke="#ffee64" stroke-width="2"/><path d="m12 4 5 7-5 7-5-7Z" fill="#e48200"/><path d="m12 4 5 7h-5Z" fill="#fffa92"/>': fills[k]?'<path fill="currentColor" d="'+fills[k]+'"/>':'<path d="'+paths[k]+'" stroke="currentColor" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>')+'</svg>';
  const icon=k=>'<i data-icon="'+k+'">'+svg(k)+'</i>';
  document.querySelectorAll('[data-icon]').forEach(n=>n.innerHTML=svg(n.dataset.icon));
  const pad=n=>String(n).padStart(2,'0');
  const saveKey='ai4games.number-rush.v1';
  const profile={money:0,up:[0,0,0,0],stars:Array(12).fill(0),sound:true};
  try{
    const old=JSON.parse(localStorage.getItem(saveKey));
    if(old){
      const valid=(n,max)=>Number.isSafeInteger(n)?clamp(n,0,max):0;
      profile.money=valid(old.money,99999999); profile.sound=old.sound!==false;
      profile.up=profile.up.map((_,i)=>valid(old.up?.[i],6));
      profile.stars=profile.stars.map((_,i)=>valid(old.stars?.[i],3));
    }
  } catch { $('storage').hidden=false; }
  const save=()=>{try{localStorage.setItem(saveKey,JSON.stringify(profile));}catch{$('storage').hidden=false;}};
  const openStage=()=>profile.stars.indexOf(0)===-1?11:profile.stars.indexOf(0);
  let stage=openStage(), view, b=null, modal='', t=0, last=0, pointer=null, finishWait=0, settled=false;
  let audio=null,shotAt=0;
  function enableAudio(){
    if(!profile.sound)return;
    try{
      if(!audio) audio=new AudioContext();
      if(audio.state==='suspended')audio.resume().catch(()=>{});
    } catch { audio=null; }
  }
  function tone(freq,end,duration,volume=.055,delay=0,type='sine'){
    if(!profile.sound||!audio||audio.state!=='running')return;
    const o=audio.createOscillator(),g=audio.createGain(),start=audio.currentTime+delay;
    o.type=type;o.frequency.setValueAtTime(freq,start);o.frequency.exponentialRampToValueAtTime(end,start+duration);
    g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(volume,start+.006);g.gain.exponentialRampToValueAtTime(.0001,start+duration);
    o.connect(g);g.connect(audio.destination);o.start(start);o.stop(start+duration+.01);
  }
  function melody(seq,step=.09){seq.forEach((n,i)=>tone(n,n*1.03,.26,.09,i*step,'triangle'));}
  document.addEventListener('pointerdown',enableAudio,{passive:true});
  function setSound(){
    profile.sound=!profile.sound;enableAudio();save();updateIntro();tone(540,920,.14);
    if(modal==='pause')pauseMenu();
  }
  function updateIntro(){
    $('bank').textContent=profile.money.toLocaleString();
    $('stageName').textContent='第 '+pad(stage+1)+' 关 · '+stages[stage].name;
    $('sound').innerHTML=svg(profile.sound?'sound':'mute');$('sound').setAttribute('aria-pressed',String(profile.sound));
    $('dot').hidden=!profile.up.some((lv,k)=>lv<6&&price(k,lv)<=profile.money);
  }
  function clearModal(){
    modal='';$('overlay').hidden=true;$('dialog').innerHTML='';pointer=null;last=performance.now();
    $('intro').inert=$('hud').inert=false;
  }
  function home(){
    b=null;clearModal();$('intro').hidden=false;$('hud').hidden=true;view.clear();updateIntro();
  }
  function start(id=stage){
    enableAudio();stage=id;clearModal();settled=false;finishWait=0;shotAt=acc=0;
    b=new Battle(id,profile.up,Math.floor(Math.random()*4294967295));
    view.clear();$('intro').hidden=true;$('hud').hidden=false;$('boss').hidden=true;
    $('level').textContent='第 '+pad(id+1)+' 关';$('buffs').innerHTML='';$('notice').className='';
    $('flash').className='';$('danger').hidden=true;
    document.activeElement?.blur();melody([392,523,784]);
    view.render(t,0,b,'game',b.stage.chapter);updateHUD();
  }
  function show(key,title,body,wide=false,close=false){
    modal=key;pointer=null;
    $('overlay').hidden=false;$('dialog').className=wide?'wide':'';
    $('intro').inert=$('hud').inert=true;
    $('dialog').innerHTML=(close?'<button class="close" data-act="close" aria-label="关闭">'+icon('close')+'</button>':'')+'<h2 id="dialogTitle">'+title+'</h2>'+body;
    $('overlay').scrollTop=0;
    $('dialog').querySelector('.primary,.perk,.chosen,button:enabled')?.focus({preventScroll:true});
  }
  function button(act,label,kind='primary'){
    return '<button class="'+kind+'" data-act="'+act+'">'+label+'</button>';
  }
  const stars=n=>[1,2,3].map(k=>'<i class="'+(n>=k?'':'empty')+'">'+svg('star')+'</i>').join('');
  function stageMap(){
    const parts=chapters.map((title,c)=>{
      const tiles=stages.slice(c*3,c*3+3).map((s,j)=>{
        const id=c*3+j,locked=id>openStage();
        return '<button class="tile '+(stage===id?'chosen':'')+'" data-act="select" data-id="'+id+'" '+(locked?'disabled':'')+'><b>'+pad(id+1)+'</b>'+s.name+(locked?'<small>未解锁</small>':'<span class="stars">'+stars(profile.stars[id])+'</span>')+'</button>';
      }).join('');
      return '<div class="area"><strong>'+pad(c+1)+'　'+title+'</strong><div>'+tiles+'</div></div>';
    }).join('');
    const total=profile.stars.reduce((a,b)=>a+b,0);
    show('map','关卡地图','<div class="mapGrid">'+parts+'</div><p>收集 '+total+' / 36 星　·　三星需通关、避开红门、无人减员</p><div class="buttons">'+button('start',icon('play')+' 出发 · '+stages[stage].name)+'</div>',true,true);
  }
  function workshop(){
    const rows=tech.map(([,name,text,,sym],i)=>{
      const lv=profile.up[i],cost=price(i,lv),max=lv>=6;
      return '<article class="tech">'+icon(sym)+'<div>'+name+'　Lv.'+lv+'<small>'+text+'</small></div><button data-act="buy" data-id="'+i+'" '+(max||profile.money<cost?'disabled':'')+'>'+(max?'已满级':icon('coin')+cost)+'</button></article>';
    }).join('');
    show('shop','强化工坊','<div class="funds">'+icon('coin')+profile.money+'　·　永久生效，最高 6 级</div>'+rows+'<div class="buttons">'+button('start',icon('play')+' 挑战第 '+pad(stage+1)+' 关')+'</div>',false,true);
  }
  function help(){
    const guide=[
      ['move','左右移动，自动齐射','拖动或点按桥面换道。键盘用 ← → 或 A、D，按 P 或 Esc 暂停。'],
      ['plus','选门壮大小队','蓝门增员，×2 让人数翻倍。红门减员，青门加盾，紫门提升伤害。超过 99 人的部分转为金币。'],
      ['bolt','主动开启火力爆发','击破敌人、通过奖励门或躲避重击都能充能。充满后点下方按钮或按空格，爆发持续 4 秒。'],
      ['boss','躲开首领重击','首领蓄力时，立刻离开红色跑道。每关有两次强化选择，战后用金币在工坊永久升级。']
    ];
    show('help','出发指南',guide.map(([k,name,text])=>'<article class="guide">'+icon(k)+'<div>'+name+'<small>'+text+'</small></div></article>').join('')+'<div class="buttons">'+button('close','知道了')+'</div>',false,true);
  }
  function pauseMenu(){
    if(!b||!['run','boss'].includes(b.mode))return;
    show('pause','已暂停','<p>第 '+pad(stage+1)+' 关 · '+b.stage.name+'　|　小队 '+b.n+' 人</p><div class="pauseBtns">'+button('resume',icon('play')+' 继续游戏')+button('sound',icon(profile.sound?'sound':'mute')+(profile.sound?' 关闭音效':' 开启音效'),'secondary')+button('start',icon('retry')+' 重新开始','secondary')+button('home',icon('home')+' 返回主菜单','secondary')+'</div><p>重新开始或返回菜单会放弃本局金币</p>',false,true);
  }
  function draft(){
    show('pick','选择一项强化','<div class="smallTitle">本关生效　·　第 '+(b.picked.length+1)+' / 2 次</div><div class="perks">'+b.offers.map((key,i)=>{
      const [name,text,sym]=perks[key];
      return '<button class="perk" data-act="perk" data-id="'+i+'">'+icon(sym)+'<b>'+name+'</b><small>'+text+'</small><span>'+ (i+1) +'　选择</span></button>';
    }).join('')+'</div>',true);
  }
  function settle(){
    if(settled)return;
    settled=true;const won=b.mode==='win';
    profile.money+=b.reward;
    profile.stars[stage]=Math.max(profile.stars[stage],b.stars);save();updateIntro();
    if(won)melody([392,494,587,784,988,1175],.105);else melody([420,330,262,196],.15);
    finishWait=won?.8:.42;
  }
  function result(){
    const won=b.mode==='win',lastStage=stage===11,all=profile.stars.reduce((a,b)=>a+b,0);
    const heading=won?(lastStage?'十二关全通！':'突破成功！'):'小队全灭';
    const msg=won?(lastStage?'四片海域已通关，累计 '+all+' / 36 星':(b.bad?'避开红门再得一星　':'')+(b.lost?'无人减员再得一星':'')||(stages[stage+1].name+' 已解锁')):(b.boss?'红色跑道亮起就换道，躲开首领重击。':'优先穿过蓝色增员门，留意火力爆发。');
    show('result',heading,(won?'<div class="stars big">'+stars(b.stars)+'</div>':'')+'<div class="smallTitle">第 '+pad(stage+1)+' 关　·　'+b.stage.name+'</div><p>'+msg+'</p><div class="results"><span>击破<b>'+b.kills+'</b></span><span>用时<b>'+Math.ceil(b.time)+' 秒</b></span><span>获得金币<b>+'+b.reward+'</b></span></div><div class="buttons">'+button('home','主菜单','secondary')+button('shop','强化工坊','secondary')+button(won&&!lastStage?'next':'start',won&&!lastStage?'下一关':'再来一次')+'</div>');
  }
  function select(i){
    if(!b||b.mode!=='pick')return;
    b.choose(i);clearModal();$('buffs').innerHTML=b.picked.map(k=>'<span title="'+perks[k][0]+'">'+icon(perks[k][2])+'</span>').join('');
  }
  document.addEventListener('click',e=>{
    const el=e.target.closest('button');if(!el||el.disabled)return;
    const act=el.dataset.act||el.id,id=Number(el.dataset.id);
    if(act!=='burst')tone(480,660,.07,.045);
    switch(act){
      case 'close':case 'resume':clearModal();break;
      case 'home':if(b&&b.mode==='win')stage=Math.min(11,stage+1); home();break;
      case 'start':start();break;
      case 'next':start(stage+1);break;
      case 'pause':pauseMenu();break;
      case 'help':help();break;
      case 'route':case 'map':stageMap();break;
      case 'select':if(id<=openStage()){stage=id;updateIntro();stageMap();}break;
      case 'shop':if(b){if(b.mode==='win')stage=Math.min(11,stage+1);home();}workshop();break;
      case 'sound':setSound();break;
      case 'burst':b?.activate();el.blur();break;
      case 'buy':{
        const lv=profile.up[id],cost=price(id,lv);
        if(lv>=6||cost>profile.money)break;
        profile.money-=cost;profile.up[id]++;save();melody([600,800,1200]);updateIntro();workshop();break;
      }
      case 'perk':select(id);break;
    }
  });
  function playable(){return b&&!modal&&['run','boss'].includes(b.mode);}
  // A drag on the field can suppress the next synthesized click on touch screens.
  // Handle these two in-play controls on release, including a second finger.
  for(const control of [$('pause'),$('burst')]){
    control.addEventListener('touchend',e=>{
      if(!playable()||control.disabled)return;
      if(e.cancelable)e.preventDefault();
      const r=control.getBoundingClientRect();
      for(const p of e.changedTouches){
        if(p.clientX>=r.left&&p.clientX<=r.right&&p.clientY>=r.top&&p.clientY<=r.bottom){
          control.click();break;
        }
      }
    },{passive:false});
  }
  function steer(dir){b.targetX=centers[clamp(lane(b.targetX)+dir,0,2)];}
  document.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.key==='Tab'&&modal){
      const nodes=$('dialog').querySelectorAll('button:enabled');
      if(!nodes.length)return;
      if(e.shiftKey&&document.activeElement===nodes[0]){nodes[nodes.length-1].focus();e.preventDefault();}
      else if(!e.shiftKey&&document.activeElement===nodes[nodes.length-1]){nodes[0].focus();e.preventDefault();}
      return;
    }
    if(e.repeat)return;
    enableAudio();
    if(e.code==='Escape'||e.code==='KeyP'){
      if(playable())pauseMenu();
      else if(['pause','help','shop','map'].includes(modal))clearModal();
      else if(modal==='result'){stage=openStage();home();}
      return;
    }
    if(modal==='pick'&&['1','2','3'].includes(e.key)){select(+e.key-1);return;}
    if(!playable()){
      if(!modal&&!b&&e.code==='Enter'&&document.activeElement===document.body)start();
      return;
    }
    if(e.code==='Space'){e.preventDefault();b.activate();}
    if(['ArrowLeft','KeyA','ArrowRight','KeyD'].includes(e.code)){e.preventDefault();steer(['ArrowLeft','KeyA'].includes(e.code)?-1:1);}
  });
  const sea=$('sea');
  if(document.referrer){
    const from=new URL(document.referrer);
    if(from.origin===location.origin&&from.searchParams.get('lang')==='en')
      document.querySelector('.back').href='../ai4games/index.html?lang=en';
  }
  sea.addEventListener('pointerdown',e=>{
    if(!playable()||pointer||e.button!==0)return;
    sea.setPointerCapture(e.pointerId);
    pointer={id:e.pointerId,x:e.clientX,base:b.targetX,dragged:false};
  });
  sea.addEventListener('pointermove',e=>{
    if(!playable()||e.pointerId!==pointer?.id)return;
    const dx=e.clientX-pointer.x;
    if(Math.abs(dx)>4)pointer.dragged=true;
    if(pointer.dragged)b.targetX=clamp(pointer.base+dx*13/Math.min(innerWidth*.77,innerHeight*.83),-4.65,4.65);
  });
  sea.addEventListener('pointerup',e=>{
    if(!playable()||e.pointerId!==pointer?.id)return;
    if(!pointer.dragged){
      const edge=view.toScreen(2.15,0,b.mode==='run'?clamp(b.travel-b.rows[b.wave]?.at||0,-15,0):0).x-innerWidth*.5;
      const x=e.clientX-innerWidth/2;b.targetX=centers[x< -edge?0:x>edge?2:1];
    } else b.targetX=centers[lane(b.targetX)];
    pointer=null;
  });
  sea.addEventListener('pointercancel',()=>{pointer=null;});
  function safePause(){if(playable())pauseMenu();}
  document.addEventListener('visibilitychange',()=>{if(document.hidden)safePause();last=performance.now();});
  window.addEventListener('blur',safePause);
  const setText=(e,v)=>{const text=String(v);if(e.textContent!==text)e.textContent=text;};
  const squad=$('squad'),shield=squad.querySelector('span'),boost=$('burst'),hint=$('hint');
  function updateHUD(){
    setText($('earned'),b.coins);
    $('track').firstElementChild.style.width=(b.progress*100)+'%';
    setText(squad.querySelector('b'),b.n);shield.hidden=!b.shield;setText(shield.querySelector('strong'),b.shield);
    const spot=view.toScreen(b.x,1.1,-1.3-Math.min(1.65,b.n*.055));
    squad.style.left=clamp(spot.x,61,innerWidth-61)+'px';squad.style.top=(spot.y-16)+'px';
    if(b.boss){
      const hp=clamp(b.boss.hp/b.boss.max,0,1);
      $('boss').hidden=false;setText($('boss').querySelector('strong'),b.stage.boss);setText($('boss').querySelector('b'),Math.ceil(hp*100)+'%');
      $('boss').querySelector('em').style.width=hp*100+'%';
      $('danger').hidden=!b.boss.lanes.length;
    }
    const ready=b.charge>=100,active=b.burst>0;
    boost.disabled=!ready||active;boost.classList.toggle('ready',ready);boost.classList.toggle('active',active);
    $('charge').style.width=(active?25*b.burst:b.charge)+'%';
    setText(boost.querySelector('strong'),active?'爆发中':ready?'立即爆发':'火力爆发');
    setText(boost.querySelector('b'),active?b.burst.toFixed(1)+' s':ready?(innerWidth<650?'点击':'空格'):Math.floor(b.charge)+'%');
    let guide='';
    if(stage===0&&b.wave===0)guide='左右拖动或按 ← →　穿过蓝门增员';
    else if(stage===0&&ready&&b.time<18)guide='蓄能已满，点下方按钮加速齐射';
    else if(b.bonus.length&&b.wave===b.rows.length&&b.travel<b.bonus[0].at+4)guide='蓝门连续增员　·　金门奖励 99 金币';
    else if(b.boss&&b.boss.phase<2.3) guide='首领蓄力时，躲开红色跑道';
    hint.hidden=!guide;setText(hint,guide);
  }
  function notify(text,hurt=false){
    const el=$('notice');el.className='';el.textContent=text;el.style.color=hurt?'#ff9e92':'#fff54d';
    void el.offsetWidth;el.className='show';
  }
  function event(e){
    view.effects(e,b);
    switch(e.type){
      case 'gate':notify(e.msg);melody([523,659,784]);break;
      case 'burst':notify('火力爆发！');tone(200,1600,.35,.13);break;
      case 'hurt':
        notify(e.value?'−'+e.value+'  队员':'护盾抵消',true);tone(210,65,.18,.095,0,'triangle');
        if(e.value){$('flash').className='hit';setTimeout(()=>$('flash').className='',120);}break;
      case 'smash':tone(140,38,.35,.14,0,'triangle');if(!e.hit)notify('闪避成功');break;
      case 'boss':notify(b.stage.boss+' 来袭');melody([330,277,220],.15);break;
      case 'warn':tone(380,390,.21,.09);tone(380,390,.21,.09,.25);break;
      case 'pick':draft();melody([523,659,880]);break;
      case 'perk':notify(perks[e.key][0]);melody([587,880]);break;
      case 'win':case 'lose':settle();break;
    }
  }
  let lag=0,frames=0,acc=0;
  function loop(now){
    const elapsed=(now-last)/1000;last=now;
    if(modal||document.hidden){
      if(!document.hidden&&resizePending){
        view.render(t,0,b,b?'game':'intro',stages[stage].chapter);resizePending=false;
      }
      requestAnimationFrame(loop);return;
    }
    const dt=clamp(elapsed,0,.125);
    if(b){
      acc+=dt;
      while(acc>=1/60&&playable()){b.tick(1/60);acc-=1/60;}
      if(!playable())acc=0;
      for(const e of b.events)event(e);
      b.events.length=0;
      if(playable()&&b.time>=shotAt){tone(b.burst>0?740:520,120,.07,.017,0,'triangle');shotAt=b.time+(b.burst>0?.067:.133);}
      if(settled){finishWait-=dt;if(finishWait<=0)result();}
    } else {shotAt=acc=0;}
    t+=dt;view.render(t,dt,b,b?'game':'intro',stages[stage].chapter);if(b)updateHUD();
    if(elapsed>.041&&elapsed<.3)lag++;
    if(++frames===100){if(lag>55)view.reduce();lag=frames=0;}
    requestAnimationFrame(loop);
  }
  let resizePending=false;
  addEventListener('resize',()=>{resizePending=true;});
  try{
    view=buildView(sea);home();view.render(0,0,null,'intro',stages[stage].chapter);
    $('loading').hidden=true;last=performance.now();requestAnimationFrame(loop);
    sea.addEventListener('webglcontextlost',e=>{e.preventDefault();safePause();});
  } catch(error){
    console.error(error);
    $('loading').innerHTML='<strong>未能启动 3D 场景</strong><span>请使用支持 WebGL 2 的浏览器并开启硬件加速</span><a href="../ai4games/index.html">返回游戏库</a>';
  }
})();
