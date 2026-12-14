(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const {Run,stages,regions,tech,price,cards,sectors,clamp,lanes,lane}=SkyRun;
  const paths={
    book:'M12 6C8 3 5 3 2 4v15c3-1 6-1 10 2 4-3 7-3 10-2V4c-3-1-6-1-10 2Zm0 0v15',
    tower:'M3 3v6l3 3-2 9h16l-2-9 3-3V3h-4v3h-3V3h-4v3H7V3Zm3 9h12M10 21v-4a2 2 0 0 1 4 0v4',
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
  const clock=n=>{const s=Math.floor(n+1e-7);return pad(Math.floor(s/60))+':'+pad(s%60);};
  const profile={money:0,up:[0,0,0,0],stars:stages.map(()=>0),music:60,effects:66,saves:stages.map(()=>null)};
  const key='ai4games.skyway.v1';
  const levelName=id=>'第 '+pad(id+1)+' 关　'+stages[id].name;
  const valid=(n,max)=>Number.isSafeInteger(n)?clamp(n,0,max):0;
  function restore(raw,id){
    if(!raw||raw.id!==id||!valid(raw.part,3)||raw.part>3||!valid(raw.n,150)||raw.n>150)return null;
    if(!Array.isArray(raw.picks)||raw.picks.length!==raw.part||!raw.picks.every(k=>Object.hasOwn(cards,k)))return null;
    const cp={};
    for(const k of new Run(id).fields){
      if(k!=='picks'&&!Number.isFinite(raw[k]))return null;
      cp[k]=raw[k];
    }
    cp.coins=valid(cp.coins,50000);cp.shield=valid(cp.shield,99);cp.charge=clamp(cp.charge,0,100);cp.x=clamp(cp.x,-4.85,4.85);
    return cp;
  }
  try{
    const d=JSON.parse(localStorage.getItem(key));
    if(d){
      profile.money=valid(d.money,99999999);profile.music=valid(d.music??60,100);profile.effects=valid(d.effects??66,100);
      profile.up=profile.up.map((_,i)=>valid(d.up?.[i],6));
      profile.stars=profile.stars.map((_,i)=>valid(d.stars?.[i],3));
      profile.saves=profile.saves.map((_,i)=>restore(d.saves?.[i],i));
    }
  }catch{}
  function save(){
    try{localStorage.setItem(key,JSON.stringify(profile));}catch{$('storage').hidden=false;}
  }
  const unlocked=()=>profile.stars.indexOf(0)<0?11:profile.stars.indexOf(0);
  let stage=unlocked(),b=null,view,t=2.16,last=0,acc=0,modal='',pointer=null,finish=0,ready=false,guide=0;
  const keys=new Set();
  const audio=createSkyAudio(profile);
  document.addEventListener('pointerdown',e=>{
    audio.init();
    if(e.target.closest('button'))audio.sound('press',.33);
  },{passive:true});
  document.addEventListener('keydown',()=>audio.init(),{once:true});
  const audioControls=()=>'<div class="audioControls">'+
    [['music','配乐'],['effects','音效']].map(([k,n])=>
      '<div><button data-act="toggle:'+k+'" aria-label="切换'+n+'">'+icon(profile[k]?'sound':'mute')+n+'</button>'+
      '<input type="range" aria-label="'+n+'音量" min="0" max="100" value="'+profile[k]+'" id="'+k+'"><output for="'+k+'">'+profile[k]+'%</output></div>'
    ).join('')+'</div>';
  function settings(){
    panel('settings','声音设置',audioControls()+foot(btn('完成','close','sound','primary')),true);
  }
  const levels={music:profile.music||60,effects:profile.effects||66};
  function volume(el,value){
    const k=el.id;
    if(!Object.hasOwn(levels,k))return;
    if(value>0)levels[k]=value;
    el.value=profile[k]=value;
    el.nextElementSibling.textContent=value+'%';
    el.previousElementSibling.querySelector('i').innerHTML=svg(value?'sound':'mute');
    audio.init();audio.adjust();save();intro();
  }
  $('dialog').addEventListener('input',e=>volume(e.target,Number(e.target.value)));
  $('dialog').addEventListener('change',e=>{if(e.target.id==='effects')audio.sound('chime',.35);});
  function intro(){
    $('bank').textContent=profile.money.toLocaleString();
    $('stageName').textContent=levelName(stage);
    const cp=profile.saves[stage];
    $('start').querySelector('span').textContent=cp?'继续第 '+(cp.part+1)+' 段':'开始远征';
    $('sound').innerHTML=svg(profile.music||profile.effects?'sound':'mute');
    $('dot').hidden=!profile.up.some((n,k)=>n<6&&profile.money>=price(k,n));
  }
  function resetInput(){pointer=null;keys.clear();last=performance.now();acc=0;}
  function hide(){
    modal='';$('overlay').hidden=true;$('dialog').replaceChildren();
    $('intro').inert=$('hud').inert=false;resetInput();
  }
  const btn=(label,act,ic='',css='metal',disabled=false)=>'<button class="'+css+'" data-act="'+act+'"'+(disabled?' disabled':'')+'>'+(ic?icon(ic):'')+label+'</button>';
  const stars=n=>'<span class="stars">'+[1,2,3].map(i=>'<span class="'+(n>=i?'lit':'')+'">'+icon('star')+'</span>').join('')+'</span>';
  const money=n=>'<span class="cash">'+icon('coin')+n.toLocaleString()+'</span>';
  function panel(kind,title,body,closable=false){
    modal=kind;resetInput();$('overlay').hidden=false;$('intro').inert=$('hud').inert=true;
    const d=$('dialog');d.className=kind;
    d.innerHTML=(closable?'<button aria-label="关闭" class="glass round close" data-act="close">'+icon('close')+'</button>':'')+
      '<h2 id="dialogTitle">'+title+'</h2>'+body;
    d.scrollTop=0;
    d.querySelector('button.primary,button.card')?.focus({preventScroll:true});
  }
  const foot=content=>'<footer>'+content+'</footer>';
  function home(){
    b=null;hide();view.clear();$('intro').hidden=false;$('hud').hidden=true;intro();
  }
  function start(id=stage,fresh=false){
    if(!ready||!stages[id]||id>unlocked())return;
    audio.init();stage=id;hide();view.clear();finish=0;guide=0;
    if(fresh){profile.saves[stage]=null;save();}
    b=new Run(id,profile.up,Math.floor(Math.random()*4294967295),profile.saves[stage]);
    $('intro').hidden=true;$('hud').hidden=false;$('start').blur();$('notices').replaceChildren();
    $('level').querySelector('strong').textContent=levelName(stage);
    $('boss').querySelector('strong').textContent=b.stage.boss;
    $('flash').className='';hud();audio.chimes([392,523,659]);
  }
  function map(){
    const group=stages[stage].chapter;
    const tabs=regions.map((n,j)=>btn(n,'region:'+j,'',j===group?'current':'',j>stages[unlocked()].chapter)).join('');
    const levels=stages.map((s,i)=>s.chapter===group?
      '<button class="routeItem '+(i===stage?'current':'')+'" data-act="level:'+i+'" '+(i>unlocked()?'disabled':'')+'>'+
        '<span>'+pad(i+1)+'</span><strong>'+s.name+'</strong>'+
        (i>unlocked()?'<small>未解锁</small>':profile.saves[i]?'<small>第 '+(profile.saves[i].part+1)+' 段</small>':stars(profile.stars[i]))+
      '</button>':'').join('');
    panel('map','远征航线','<div class="tabs">'+tabs+'</div><div class="levels">'+levels+'</div>'+
      '<p>四段云桥 · '+stages[stage].boss+' · 约 '+Math.round((stages[stage].seconds*4+29)/60)+' 分钟</p>'+
      foot((profile.saves[stage]?btn('从头开始','fresh','retry'):'')+btn(profile.saves[stage]?'继续远征':'开始远征','play','play','primary')),true);
  }
  function shop(){
    panel('shop','强化工坊','<p>永久强化　'+money(profile.money)+'</p><div class="shopList">'+tech.map(([n,desc,,ic],i)=>{
      const lv=profile.up[i],cost=price(i,lv);
      return '<div>'+icon(ic)+'<div><strong>'+n+'　'+lv+'/6</strong><small>'+desc+'</small></div>'+
        btn(lv<6?money(cost):'已满级','buy:'+i,'','purchase',lv>=6||cost>profile.money)+'</div>';
    }).join('')+'</div>'+foot(btn('返回','close','back')),true);
  }
  function help(){
    panel('help','云桥作战手册','<div class="manual">'+[
      ['move','横移小队','拖动屏幕或按 ← →、A D。点桥面或按 1、2、3 切换路线。队员自动瞄准射击。'],
      ['team','壮大编队','用队伍中心穿过蓝门和金门，避开减员红门。上限 150 人，多出的援军折算成金币。'],
      ['target','集中火力','与金色机关对齐，把底座数字打到 0，直接领取奖励。躲开红色预警带，首领战尽量正面迎击。'],
      ['bolt','爆发齐射','击破敌军、过门或躲过蒸汽都能充能。满格后按空格或点闪电，短时间内提升射速和伤害。'],
      ['star','三星远征','通关、击破 10 台机关、被蒸汽或首领击中不超过 2 次，各得一星。每段选好强化后自动存档，通关结算金币。']
    ].map(([ic,n,d])=>'<div>'+icon(ic)+'<div><strong>'+n+'</strong><small>'+d+'</small></div></div>').join('')+
    '</div>'+foot(btn('知道了','close','play','primary')),true);
  }
  function pauseMenu(){
    if(!b?.live||modal&&modal!=='pause')return;
    panel('pause','远征暂停','<p>'+levelName(b.id)+' · '+sectors[b.part]+' · '+clock(b.time)+'</p>'+
      '<div class="statline"><span>击破机关　'+b.crates+' / '+b.stage.goal+'</span><span>预警受击　'+b.burns+' 次</span></div>'+
      (b.picks.length?'<p>'+b.picks.map(k=>cards[k][0]).join(' · ')+'</p>':'')+
      '<p class="sub">'+(profile.saves[stage]?'已保存到第 '+(b.part+1)+' 段起点':'通过第一段后自动保存')+'</p>'+
      audioControls()+foot(btn('继续','resume','play','primary')+btn('主菜单','home','home')),true);
  }
  function pick(){
    panel('choose','选择一项强化','<p>第 '+(b.part+1)+' 段完成 · 强化持续到本关结束</p>'+
      '<div class="cards">'+b.offers.map((k,i)=>{
        const [n,d,ic]=cards[k];
        return btn('<strong>'+n+'</strong><small>'+d+'</small>','pick:'+i,ic,'card');
      }).join('')+'</div><p class="sub">选择后自动存档，进入下一段「'+sectors[b.part+1]+'」</p>');
  }
  function result(){
    const won=b.mode==='win',cp=profile.saves[stage];
    if(won){
      profile.stars[stage]=Math.max(profile.stars[stage],b.stars);profile.saves[stage]=null;
      profile.money+=b.reward;save();
    }
    const summary='<p>'+levelName(b.id)+'　'+clock(b.time)+'</p><div class="statline"><span>击退 '+b.kills+' 人</span><span>机关 '+b.crates+' 台</span><span>受击 '+b.burns+' 次</span></div>';
    panel('result',won?(stage===11?'云海凯旋':'远征胜利'):'编队失守',
      (won?stars(b.stars):'')+summary+(won?'<p>本关获得　'+money(b.reward)+'</p>':
        '<p>'+(cp?'已保存到第 '+(cp.part+1)+' 段起点':'对准金色机关，优先争取 +99 增援')+'</p>')+
      foot(btn('主菜单','home','home')+(won&&stage<11?btn('再战','play','retry')+btn('下一关','next','fast','primary'):
        btn(!won&&cp?'从断点再战':'重新挑战','play','retry','primary'))));
  }
  $('dialog').addEventListener('click',e=>{
    const el=e.target.closest('[data-act]');if(!el||el.disabled)return;
    const [act,arg]=el.dataset.act.split(':'),i=Number(arg);
    switch(act){
      case 'level':stage=i;intro();map();break;
      case 'region':stage=Math.min(unlocked(),i*3+2);intro();map();break;
      case 'play':start();break;
      case 'fresh':start(stage,true);break;
      case 'next':start(stage+1);break;
      case 'pick':if(b.choose(i)){hide();events();audio.chimes([659,988]);hud();}break;
      case 'buy':{
        const n=profile.up[i],cost=price(i,n);
        if(n>=6||profile.money<cost)break;
        profile.money-=cost;profile.up[i]++;save();intro();shop();audio.chimes([620,830,1060]);break;
      }
      case 'close':case 'resume':hide();break;
      case 'toggle':volume($(arg),profile[arg]?0:levels[arg]);audio.sound('chime',.31);break;
      case 'home':home();break;
    }
  });
  function note(label,x,color=''){
    const el=document.createElement('span');
    el.textContent=label;el.className=color;
    const p=view.toScreen(x,2.2,.65);
    const top=clamp(p.y,100,innerHeight-55);
    const bonus=color==='boost';
    el.style.left=(bonus?innerWidth/2:clamp(p.x,60,innerWidth-60))+'px';
    el.style.top=(bonus?Math.max(90,top-78):top)+'px';
    $('notices').append(el);el.onanimationend=()=>el.remove();
  }
  function events(){
    let pain=0;
    for(const e of b.events){
      view.effects(e,b);audio.play(e,b);
      switch(e.type){
        case 'save':profile.saves[stage]=e.data;save();guide=b.time+2.25;break;
        case 'choose':pick();break;
        case 'gate':
          note(e.label,b.x,e.label==='+1'?'one':'gain');
          break;
        case 'hurt':pain+=e.loss;break;
        case 'burst':note('爆发齐射',b.x,'boost');break;
        case 'win':finish=.73;break;
        case 'lose':finish=.49;break;
      }
    }
    b.events.length=0;
    if(pain){
      const now=performance.now();
      if(now>painAt){painAt=now+190;audio.sound('hurt',.57);note('−'+pain,b.x,'lost');}
      $('flash').className='hurt';
    }
  }
  let painAt=0;
  const set=(node,s)=>{if(node.textContent!==String(s))node.textContent=s;};
  const status=$('level').querySelector('small'),count=$('squad').querySelector('b'),defense=$('squad').querySelector('span');
  const charge=$('burst').querySelector('b'),progress=$('track').querySelector('span');
  const life=$('boss').querySelector('span'),percent=$('boss').querySelector('b');
  function hud(){
    set(status,(b.boss?'首领战':(b.part+1)+'/4 · '+sectors[b.part])+'　'+clock(b.time));
    set(count,b.n);set(defense,b.shield);set($('earned'),b.coins);
    progress.style.transform='scaleX('+b.progress.toFixed(4)+')';
    $('boss').hidden=!b.boss;
    if(b.boss){
      const r=Math.max(0,b.boss.hp/b.boss.max);
      life.style.transform='scaleX('+r.toFixed(4)+')';set(percent,Math.ceil(r*100)+'%');
    }
    const active=b.burst>0,full=b.charge>=100;
    $('burst').className=active?'on':full?'full':'';
    $('burst').style.setProperty('--power',(active?100:b.charge)+'%');
    set(charge,active?b.burst.toFixed(1)+'s':full?'释放':Math.floor(b.charge)+'%');
    $('danger').hidden=!b.hazard;
    if(b.hazard){
      const {blocked,ttl}=b.hazard;
      const dir=blocked.length===2?'移至'+['左路','中路','右路'][[0,1,2].find(i=>!blocked.includes(i))]:'避开红色区域';
      set($('danger'),(blocked.includes(lane(b.x))?dir:'已离开危险区')+'　'+Math.max(0,ttl).toFixed(1)+'s');
      $('danger').className=blocked.includes(lane(b.x))?'':'safe';
    }
    let tip='';
    if(guide>b.time)tip='第 '+(b.part+1)+' 段 · 进度已保存';
    else if(b.time<3.8&&!b.crates)tip='对准金色机关，击破获得 +99';
    else if(b.time<8.5)tip='左右拖动或按 ← → 移动 · 自动射击';
    else if(b.time<14&&full)tip='点击闪电或按空格，释放爆发齐射';
    else if(b.boss&&b.boss.phase<2)tip='正面对准首领，伤害更高';
    $('hint').hidden=!tip||!!b.hazard;set($('hint'),tip);
    if(performance.now()>painAt)$('flash').className='';
  }
  const active=()=>b?.live&&!modal;
  function fireBurst(){if(active()&&b.activate()){events();hud();}}
  $('start').onclick=()=>start();$('shop').onclick=shop;$('route').onclick=$('map').onclick=map;
  $('sound').onclick=settings;$('help').onclick=help;$('pause').onclick=pauseMenu;$('burst').onclick=fireBurst;
  $('overlay').onclick=e=>{if(e.target===$('overlay')&&$('dialog').querySelector('.close'))hide();};
  const canvas=$('bridge');
  canvas.addEventListener('pointerdown',e=>{
    if(!active()||pointer||e.button!==0)return;
    canvas.setPointerCapture(e.pointerId);
    pointer={id:e.pointerId,start:e.clientX,x:b.targetX,drag:false};
  });
  canvas.addEventListener('pointermove',e=>{
    if(!active()||pointer?.id!==e.pointerId)return;
    const diff=e.clientX-pointer.start;
    if(!pointer.drag&&Math.abs(diff)<4)return;
    pointer.drag=true;
    const factor=13/Math.min(innerWidth*.76,innerHeight*.79);
    const x=pointer.x+factor*diff;
    b.targetX=clamp(x,-4.85,4.85);
    if(x!==b.targetX){pointer.start=e.clientX;pointer.x=b.targetX;}
  });
  canvas.addEventListener('pointerup',e=>{
    if(pointer?.id!==e.pointerId)return;
    if(active()&&!pointer.drag){
      const a=view.toScreen(-4.3,0,0).x,c=view.toScreen(4.3,0,0).x;
      b.targetX=lanes[lane((e.clientX-(a+c)*.5)*8.6/(c-a))];
    }
    pointer=null;
  });
  canvas.onpointercancel=()=>pointer=null;
  window.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.altKey||e.metaKey)return;
    const k=e.code;
    if(k==='Escape'||k==='KeyP'){
      if(e.repeat)return;
      if($('dialog').querySelector('.close'))hide();
      else if(active())pauseMenu();
      return;
    }
    const digit=['Digit1','Digit2','Digit3'].indexOf(k);
    if(!active()){
      if(modal==='choose'&&digit>=0&&!e.repeat)$('dialog').querySelectorAll('.card')[digit]?.click();
      return;
    }
    if(digit>=0)b.targetX=lanes[digit];
    if(['ArrowLeft','ArrowRight','KeyA','KeyD','Space'].includes(k)){
      e.preventDefault();keys.add(k);
      if(k==='Space'&&!e.repeat)fireBurst();
    }
  });
  window.addEventListener('keyup',e=>keys.delete(e.code));
  window.addEventListener('blur',()=>{if(active())pauseMenu();});
  document.addEventListener('visibilitychange',()=>{audio.visibility();if(document.hidden&&active())pauseMenu();resetInput();});
  window.addEventListener('resize',()=>{view?.resize();dirty=true;});
  let dirty=true;
  function frame(now){
    const dt=last?clamp((now-last)/1000,0,.2):0;last=now;
    if(!document.hidden&&(!modal||dirty)){
      const step=modal?0:dt;t+=step;
      if(active()){
        acc+=step;
        const direction=Number(keys.has('ArrowRight')||keys.has('KeyD'))-Number(keys.has('ArrowLeft')||keys.has('KeyA'));
        while(acc>=1/60&&b.live){
          if(direction)b.targetX=clamp(b.targetX+direction*.19,-4.85,4.85);
          b.tick(1/60);acc-=1/60;events();
        }
        hud();
      }else if(b&&!modal&&finish>0){
        finish-=step;if(finish<=0)result();
      }
      view.render(t,step,b,b?'game':'intro');dirty=false;
    }
    audio.update(b,modal);
    requestAnimationFrame(frame);
  }
  try{
    intro();view=createSkyView(canvas);view.render(t,0,null,'intro');ready=true;
    $('loading').hidden=true;requestAnimationFrame(frame);
  }catch(err){
    console.error(err);
    $('loading').innerHTML='无法启动 3D 场景，请开启浏览器硬件加速后刷新。<a href="../ai4games/index.html">返回游戏库</a>';
  }
})();
