(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const {Battle,stages,chapters,tech,perks,clamp,centers,price,lane,towerData,zones,lesson,factors}=Rush;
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
  const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const pad=n=>String(n).padStart(2,'0');
  const saveKey='ai4games.algebra-rush.v1';
  const profile={money:0,up:[0,0,0,0],stars:Array(12).fill(0),sound:true,misses:[],best:Array(12).fill(0)};
  try{
    const old=JSON.parse(localStorage.getItem(saveKey)||localStorage.getItem("ai4games.number-rush.v1"));
    if(old){
      const valid=(n,max)=>Number.isSafeInteger(n)?clamp(n,0,max):0;
      profile.money=valid(old.money,99999999); profile.sound=old.sound!==false;
      profile.up=profile.up.map((_,i)=>valid(old.up?.[i],6));
      profile.stars=profile.stars.map((_,i)=>valid(old.stars?.[i],3));
      profile.best=profile.best.map((_,i)=>valid(old.best?.[i],10));
      if(Array.isArray(old.misses))profile.misses=[...new Set(old.misses)].filter(code=>Number.isInteger(code)&&code>=0&&stages[Math.floor(code/100)]?.questions[code%100]);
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
  let mapChoice=0,reading=0,quizKey='',recapUntil=0,study=null;
  function updateIntro(){
    $('missCount').textContent=profile.misses.length?'错题 '+profile.misses.length:'';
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
    quizKey="";recapUntil=0;study=null;
    enableAudio();stage=id;clearModal();settled=false;finishWait=0;shotAt=acc=0;
    b=new Battle(id,profile.up,Math.floor(Math.random()*4294967295));
    view.clear();$('intro').hidden=true;$('hud').hidden=false;$('boss').hidden=true;
    $('level').textContent='第 '+pad(id+1)+' 关 · ℤ/'+b.modulus+'ℤ';$('buffs').innerHTML='';$('notice').className='';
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
    const first=$('dialog').querySelector('.chosen, .primary:enabled, .perk')||$('dialog').querySelector('button:enabled');
    first?.focus({preventScroll:true});
  }
  function button(act,label,kind='primary'){
    return '<button class="'+kind+'" data-act="'+act+'">'+label+'</button>';
  }
  const stars=n=>[1,2,3].map(k=>'<i class="'+(n>=k?'':'empty')+'">'+svg('star')+'</i>').join('');
  const courseLink=id=>'<a class="read" target="_blank" rel="noopener" href="https://birationalclass.github.io/shengmeng/courses/abstract-algebra/2026-fall/lesson-groups/?section='+lesson(id)+'">'+(id===11?'复习极大理想':stages[id].ref+' 课件')+' ↗</a>';
  const mod=id=>factors[id][0]*factors[id][1];
  const detail=id=>'<div class="lesson"><div><b>'+esc(stages[id].topic)+'</b>'+courseLink(id)+'</div><p>'+esc(stages[id].rule)+'</p></div>';
  function stageMap(){
    const parts=chapters.map((title,c)=>{
      const tiles=stages.slice(c*3,c*3+3).map((s,j)=>{
        const id=c*3+j,locked=id>openStage();
        return '<button class="tile '+(mapChoice===id?'chosen ':'')+(locked?'locked':'')+'" data-act="select" data-id="'+id+'"><b>'+pad(id+1)+'</b>'+esc(s.name)+'<small>'+s.ref+'</small>'+(locked?'<small>可研习</small>':'<span class="stars">'+stars(profile.stars[id])+'</span>')+'</button>';
      }).join('');
      return '<div class="area"><strong>'+pad(c+1)+'　'+title+'</strong><div>'+tiles+'</div></div>';
    }).join('');
    const total=profile.stars.reduce((a,b)=>a+b,0);
    show('map','环论地图','<div class="mapGrid">'+parts+'</div>'+detail(mapChoice)+'<div class="smallTitle">战场 ℤ/'+mod(mapChoice)+'ℤ　·　最佳答对 '+profile.best[mapChoice]+'/'+stages[mapChoice].formation.length+'　·　'+total+' / 36 星　·　'+(mapChoice>openStage()?'通过上一关后解锁战斗':'通关、全答对、无减员各一星')+'</div><div class="buttons">'+button('practiceMap','课前练习','secondary')+(mapChoice<=openStage()?button('launch',icon('play')+' 第 '+pad(mapChoice+1)+' 关'):button('close','返回'))+'</div>',true,true);
  }
  function notebook(){
    const q=stages[reading];
    const entries=stages.map((s,i)=>'<button class="entry '+(reading===i?'chosen':'')+'" data-act="read" data-id="'+i+'"><b>'+s.ref+'</b>'+esc(s.topic)+'</button>').join('');
    show('notebook','环论研习册','<div class="smallTitle">代数学 I　·　章节练习不消耗金币</div><div class="bookGrid">'+entries+'</div>'+detail(reading)+'<button class="reviewLink" data-act="lab">打开 ℤ/'+mod(reading)+'ℤ 演算台 ↗</button><div class="buttons">'+button('mistakes','错题重练 · '+profile.misses.length,'secondary')+button('practice',q.ref+' 练习')+'</div>',true,true);
  }
  function changeMiss(code,correct){
    const i=profile.misses.indexOf(code);
    if(correct&&i>=0)profile.misses.splice(i,1);
    else if(!correct&&i===-1)profile.misses.push(code);
    save();updateIntro();
  }
  function practice(missed=false){
    const list=missed?profile.misses.slice():stages[reading].questions.map((_,i)=>reading*100+i);
    study={list,index:0,score:0,missed};
    exercise();
  }
  function exercise(){
    const {list,index,score,missed}=study;
    if(index===list.length){
      show('exercise','研习完成','<p>'+(list.length?'答对 '+score+' / '+list.length+' 题。':'暂无错题。')+(profile.misses.length?'错题本还有 '+profile.misses.length+' 题。':'错题本已清空。')+'</p><div class="buttons">'+button('notebook','研习册','secondary')+(profile.misses.length?button('mistakes','重练错题'):button('close','返回主页'))+'</div>',false,true);return;
    }
    const code=list[index],s=stages[Math.floor(code/100)],item=s.questions[code%100];
    if(!study.order){
      const a=[0,1,2];
      for(let i=2;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
      study.order=a;
    }
    const answered=study.choice!==undefined;
    const opts=study.order.map((k,i)=>'<button data-act="respond" data-id="'+i+'" '+(answered?'disabled':'')+' class="'+(!answered?'':k===0?'yes':study.choice===i?'no':'')+'">'+(i+1)+'　'+esc(item.a[k])+'</button>').join('');
    show('exercise',missed?'错题重练':'章节练习','<div class="smallTitle">'+s.ref+'　·　'+(index+1)+' / '+list.length+'</div><p class="stem">'+esc(item.q)+'</p><div class="quizOptions">'+opts+'</div>'+(answered?'<div class="lesson"><b>'+(study.order[study.choice]===0?'回答正确':'已记入错题本')+'</b><p>'+esc(item.why)+'</p></div><div class="buttons">'+button('continueStudy',index+1===list.length?'查看练习结果':'下一题')+'</div>':''),false,true);
  }
  function towerShop(){
    const rows=towerData.map((tower,i)=>{
      const level=b.towers[i],cost=tower.cost[level];
      return '<article class="tech tower" style="--tower:'+tower.color+'"><strong>'+tower.mark+'</strong><div>'+tower.name+'　'+(level?'Lv.'+level:'未建造')+'<small>'+b.towerText(i)+(b.lastTarget[i]===null?'':'<em>上一次锁定 a = '+b.lastTarget[i]+'</em>')+'</small></div><button data-act="build" data-id="'+i+'" '+(!cost||cost>b.coins?'disabled':'')+'>'+(cost?(level?'升级':'建造')+icon('coin')+cost:'满级')+'</button></article>';
    }).join('');
    show('towers','环论防御塔','<div class="funds">'+icon('coin')+b.coins+'　·　战场 ℤ/'+b.modulus+'ℤ</div>'+rows+'<p>随队移动，每级增加一倍基础伤害并加快出击。开局的 20 枚补给金优先使用，不能带出本局。</p><div class="buttons">'+button('lab',b.focus<0?'演算与瞄准':'优先 a = '+b.focus,'secondary')+button('resume','返回战场')+'</div>',true,true);
  }
  let examined=0;
  function lab(){
    const [d,f]=factors[b?stage:reading],n=d*f,a=examined,k=n/Rush.gcd(a,n);
    const all=Array.from({length:n},(_,j)=>j);
    const buttons=all.map(v=>'<button data-act="inspect" data-id="'+v+'" class="'+(a===v?'chosen':(a-v)%d===0?'linked':'')+'">'+v+'</button>').join('');
    const nature=a===0?'零元':k===n?'单位':'非零零因子';
    const inv=k===n?all.find(v=>v*a%n===1):null;
    const annihilator=k===n?'无非零湮灭元，逆元是 '+inv+'。':'最小正整数 k = '+k+'，满足 '+k+' × '+a+' ≡ 0 (mod '+n+')。';
    const row=(sym,text)=>'<div class="calcRow"><b>'+sym+'</b><span>'+text+'</span></div>';
    const buttonsBar=b?button('unpin','自动锁定','secondary')+button('pin','优先锁定 '+a):button('backBook','返回研习册');
    show('lab','ℤ/'+n+'ℤ 演算台','<div class="smallTitle">选择一个元素，浅蓝色标出同一商类</div><div class="residues">'+buttons+'</div>'+
      '<div class="labOutput"><strong>a = '+a+'　·　'+nature+(a*a%n===a?'　·　幂等元':'')+'</strong>'+
      row('湮灭塔',annihilator)+row('商环塔','模 '+d+' 的像为 '+(a%d)+'，同一纤维为 {'+all.filter(v=>(a-v)%d===0).join(', ')+'}。')+
      row('中国剩余塔','ℤ/'+n+'ℤ ≅ ℤ/'+d+'ℤ × ℤ/'+f+'ℤ，'+a+' ↦ ('+a%d+', '+a%f+')。')+
      row('负元反演','−a ≡ '+(n-a)%n+' (mod '+n+')。'+(2*a%n===0?'这个普通目标会被直接清除。':'反演会改变其剩余类。'))+'</div>'+
      (b?'<p>各塔在射程内优先找这个元素。目标缺席或不适用时，照常锁定前排。</p>':'')+'<div class="buttons">'+buttonsBar+'</div>',true,true);
  }
  function backFromLab(){ if(b)towerShop();else notebook(); }
  function explanation(row){
    show('explain','重新验算','<p class="stem">'+esc(row.item.q)+'</p><div class="lesson"><small>本次选择　'+esc(row.parts[row.choice])+'</small><b>正确答案　'+esc(row.parts[row.key])+'</b><p>'+esc(row.item.why)+'</p></div><p>已自动记入错题本，可在研习册中重练。</p><div class="buttons">'+button('understood','继续前进')+'</div>');
  }
  function logBook(){
    const entries=b.records.map(r=>{
      const item=b.stage.questions[r.id];
      return '<article class="record"><b>'+(r.correct?'✓ ':'✕ ')+esc(item.q)+'</b><small>'+(r.correct?'':'你选了 '+esc(r.answer)+'　·　')+'答案 '+esc(item.a[0])+'</small><p>'+esc(item.why)+'</p></article>';
    }).reverse().join('');
    const back=settled?'finish':'resume';
    show('log','本关研习册',detail(stage)+'<div class="logRecords">'+(entries||'<p>过门后，这里会记录每道题的答案与解析。</p>')+'</div><div class="buttons">'+button(back,settled?'返回结算':'继续游戏')+'</div>',true);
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
      ['move','读题，选出正确的环论门','点选答案或按 1 / 2 / 3。也能拖动、点桥面、用方向键或 A / D 选道，再按 Enter 确认。到门前自动等候。'],
      ['plus','答对增员，连对加金币','每次答对增加 5 人并触发地图机关，错选会损失 2–4 人。单位泉增员，商环港产金，幂等灯阵充能，极大理想城墙加盾。'],
      ['tower','按 B 造塔，三种塔各升至 3 级','紫塔湮灭非单位，蓝塔减速同余类，金塔按两个余数分击。战场金币建塔，结算余款和奖励用于永久强化。'],
      ['bolt','负元反演与首领的核','空格将敌人 a 换成 −a，消灭满足 2a = 0 的普通目标并开启四秒爆发。首领标记满足 ka = 0 的红道，移动到安全道。'],
      ['book','随时看解析','按 P 或 Esc 暂停，点研习册查看记录。菜单里可以练习所有章节。按课件约定，环不一定交换、有幺，环同态不要求保幺，零不是零因子。']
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
    profile.money+=b.reward;profile.best[stage]=Math.max(profile.best[stage],b.wave-b.bad);
    profile.stars[stage]=Math.max(profile.stars[stage],b.stars);save();updateIntro();
    if(won)melody([392,494,587,784,988,1175],.105);else melody([420,330,262,196],.15);
    finishWait=won?.8:.42;
  }
  function result(){
    const won=b.mode==='win',lastStage=stage===11,all=profile.stars.reduce((a,b)=>a+b,0);
    const heading=won?(lastStage?'十二关全通！':'突破成功！'):'小队全灭';
    const msg=won?(lastStage?'环论群岛已通关，累计 '+all+' / 36 星':(b.bad?'全答对再得一星　':'')+(b.lost?'无人减员再得一星':'')||(stages[stage+1].name+' 已解锁')):(b.boss?'红色跑道亮起就换道，躲开首领重击。':'复习错题，开局先建湮灭塔。');
    show('result',heading,(won?'<div class="stars big">'+stars(b.stars)+'</div>':'')+'<div class="smallTitle">第 '+pad(stage+1)+' 关　·　'+b.stage.name+'</div><p>'+msg+'</p><div class="results"><span>正确门数<b>'+(b.wave-b.bad)+' / '+b.wave+'</b></span><span>用时<b>'+Math.ceil(b.time)+' 秒</b></span><span>获得金币<b>+'+b.reward+'</b></span></div><button class="reviewLink" data-act="log">查看本关逐题解析 ↗</button><div class="buttons">'+button('home','主菜单','secondary')+button('shop','强化工坊','secondary')+button(won&&!lastStage?'next':'start',won&&!lastStage?'下一关':'再来一次')+'</div>');
  }
  function select(i){
    if(!b||b.mode!=='pick')return;
    b.choose(i);clearModal();$('buffs').innerHTML=b.picked.map(k=>'<span title="'+perks[k][0]+'">'+icon(perks[k][2])+'</span>').join('');
  }
  document.addEventListener('click',e=>{
    const el=e.target.closest('button');if(!el||el.disabled)return;
    const act=el.dataset.act||el.id,id=Number(el.dataset.id);
    if(el.closest('#hud')&&!playable())return;
    if(el.closest('#hud'))el.blur();
    if(act!=='burst')tone(480,660,.07,.045);
    switch(act){
      case 'dodge':if(playable()&&b.boss)b.targetX=centers[id];break;
      case 'answer':if(playable())b.answer(id);break;
      case 'lab':examined=b&&b.focus>=0?b.focus:factors[b?stage:reading][0];lab();break;
      case 'inspect':examined=id;lab();break;
      case 'backBook':notebook();break;
      case 'pin':b.focus=examined;towerShop();break;
      case 'unpin':b.focus=-1;towerShop();break;
      case 'construct':if(playable())towerShop();break;
      case 'build':if(modal==='towers'&&b.build(id)){melody([520,660,820]);updateHUD();towerShop();}break;
      case 'fieldBook':if(playable())logBook();break;
      case 'log':logBook();break;
      case 'finish':result();break;
      case 'understood':b.mode='run';clearModal();break;
      case 'notebook':reading=stage;notebook();break;
      case 'read':reading=id;notebook();break;
      case 'mistakes':practice(true);break;
      case 'practiceMap':reading=mapChoice;practice();break;
      case 'practice':practice();break;
      case 'respond':
        if(study.choice!==undefined)break;
        study.choice=id;
        if(study.order[id]===0){study.score++;melody([620,900]);}
        changeMiss(study.list[study.index],study.order[id]===0);exercise();break;
      case 'continueStudy':study.index++;study.order=null;study.choice=undefined;exercise();break;
      case 'launch':if(mapChoice<=openStage()){stage=mapChoice;start();}break;
      case 'close':if(modal==='lab'){backFromLab();break;}clearModal();break;
      case 'resume':clearModal();break;
      case 'home':if(b&&b.mode==='win')stage=Math.min(11,stage+1); home();break;
      case 'start':if(!playable())start();break;
      case 'next':start(stage+1);break;
      case 'pause':pauseMenu();break;
      case 'help':help();break;
      case 'route':case 'map':mapChoice=stage;stageMap();break;
      case 'select':mapChoice=id;if(id<=openStage()){stage=id;updateIntro();}stageMap();break;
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
  // Handle these in-play controls on release, including a second finger.
  for(const control of [$('pause'),$('burst'),$('construct'),$('fieldBook')]){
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
  function redirect(){const q=b.question;if(q&&b.mode==='run')q.choice=-1;}
  function steer(dir){redirect();b.targetX=centers[clamp(lane(b.targetX)+dir,0,2)];}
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
      else if(['pause','help','shop','map','exercise','notebook','towers'].includes(modal))clearModal();
      else if(modal==='lab')backFromLab();
      else if(modal==='explain'){b.mode='run';clearModal();}
      else if(modal==='log'){if(settled)result();else clearModal();}
      else if(modal==='result'){stage=openStage();home();}
      return;
    }
    if(modal==='pick'&&['1','2','3'].includes(e.key)){select(+e.key-1);return;}
    if(modal==='exercise'&&['1','2','3'].includes(e.key)){
      $('dialog').querySelectorAll('[data-act=respond]')[+e.key-1]?.click();return;
    }
    if(!playable()){
      if(!modal&&!b&&e.code==='Enter'&&document.activeElement===document.body)start();
      return;
    }
    if(e.code==='KeyB'){towerShop();return;}
    if(e.code==='KeyR'){logBook();return;}
    if(['1','2','3'].includes(e.key)){b.answer(+e.key-1);return;}
    if(e.key==='Enter'&&b.question&&document.activeElement?.tagName!=='BUTTON'){e.preventDefault();b.answer(lane(b.targetX));return;}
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
    redirect();
    document.activeElement?.blur();sea.setPointerCapture(e.pointerId);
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
      const boss=b.boss;
      $('danger').hidden=!boss.lanes.length;
      if(boss.lanes.length){
        const key=boss.labels.join(',')+'/'+boss.value;
        if($('danger').dataset.key!==key){
          $('danger').dataset.key=key;
          $('danger').innerHTML='<div>避开乘法映射的核　'+boss.value+'a ≡ 0 (mod '+b.modulus+')</div><div class="bossLanes">'+boss.labels.map((value,i)=>'<button data-act="dodge" data-id="'+i+'" class="'+(boss.lanes.includes(i)?'dangerous':'safe')+'">'+value+'</button>').join('')+'</div>';
        }
        [...$('danger').querySelectorAll('button')].forEach((el,i)=>el.classList.toggle('activeLane',i===lane(b.targetX)));
      }
    }
    const ready=b.charge>=100,active=b.burst>0;
    boost.disabled=!ready||active;boost.classList.toggle('ready',ready);boost.classList.toggle('active',active);
    $('charge').style.width=(active?25*b.burst:b.charge)+'%';
    setText(boost.querySelector('strong'),active?'反演中':ready?'立即反演':'负元反演');
    setText(boost.querySelector('b'),active?b.burst.toFixed(1)+' s':ready?(innerWidth<650?'点击':'空格'):Math.floor(b.charge)+'%');
    const row=b.mode==='run'?b.question:null;
    $('quiz').hidden=!row;
    if(row){
      const key=stage+'-'+b.wave;
      if(quizKey!==key){
        quizKey=key;
        $('problem').textContent=row.item.q;
        $('step').textContent=b.stage.ref+'　'+(b.wave+1)+' / '+b.rows.length;
        $('zone').textContent=zones[row.zone].slice(0,1)+' · '+zones[row.zone][2];
        $('chain').textContent=b.streak?'连对 ×'+b.streak:'选择一道门';
        $('answers').innerHTML=row.parts.map((a,i)=>'<button data-act="answer" data-id="'+i+'"><small>'+(i+1)+'</small><span>'+esc(a)+'</span></button>').join('');
      }
      for(let i=0;i<3;i++){
        const btn=$('answers').children[i];
        btn.classList.toggle('aim',i===lane(b.targetX));
        btn.classList.toggle('locked',row.choice===i);
      }
      setText($('instructions'),row.choice>=0?'已选第 '+(row.choice+1)+' 道门　·　过门前可更改':b.awaiting?'已在门前等候　·　点答案或按 1 / 2 / 3':'点选答案，或左右换道后按 Enter 确认');
    }
    $('recap').hidden=!!row||!!b.boss||b.time>=recapUntil||b.mode!=='run';
    const qty=b.towers.reduce((a,c)=>a+c,0);
    setText($('towerCount'),qty?'总等级 '+qty:'');
    $('construct').classList.toggle('canBuild',towerData.some((v,i)=>v.cost[b.towers[i]]<=b.coins));
    const guide=b.boss&&!b.boss.lanes.length?'滑动或按 ← → 躲开核中的红色元素':!b.wave&&!qty?'开局有 20 金币，点「建塔」部署湮灭塔':'';
    hint.hidden=!guide;setText(hint,guide);
  }
  function notify(text,hurt=false){
    const el=$('notice');el.className='';el.textContent=text;el.style.color=hurt?'#ff9e92':'#fff54d';
    void el.offsetWidth;el.className='show';
  }
  function event(e){
    view.effects(e,b);
    switch(e.type){
      case 'record':{
        changeMiss(stage*100+e.entry.id,e.entry.correct);
        if(e.entry.correct){
          $('recap').innerHTML='<strong>✓ '+esc(e.entry.answer)+'</strong>　'+esc(e.row.item.why);
          recapUntil=b.time+2.4;
        }else if(b.mode==='explain')explanation(e.row);
        break;
      }
      case 'built':notify(towerData[e.i].name+' · Lv.'+b.towers[e.i]);break;
      case 'gate':notify(e.msg);melody([523,659,784]);break;
      case 'burst':notify('负元反演  a → −a');tone(200,1600,.35,.13);break;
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
      if(playable()&&!b.awaiting&&b.time>=shotAt){tone(b.burst>0?740:520,120,.07,.017,0,'triangle');shotAt=b.time+(b.burst>0?.067:.133);}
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
