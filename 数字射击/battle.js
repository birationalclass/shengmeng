/* Number Rush — deterministic gameplay, independent of the renderer. */
(function (root) {
  'use strict';
  const clamp = (x,a,b) => Math.min(b,Math.max(a,x));
  const lane = x => x < -2.15 ? 0 : x > 2.15 ? 2 : 1;
  const centers = [-4.3,0,4.3];
  const chapters = ['珊瑚湾','落日群岛','冰川海峡','风暴之眼'];
  // Each wave describes the choice of three gates and the formation beyond it.
  // A = assault, R = fast, T = armored, M = mixed, S = split.
  const maps = [
    ['晴空栈桥','5 2 -2 A|3 -3 7 A|-4 x2 4 S|6 3 -5 A|p 8 -4 S'],
    ['疾风航道','-3 5 3 A|s -3 6 R|x2 4 -5 S|-4 p 6 R|7 -6 4 A'],
    ['赤礁要塞','4 -3 6 T|-3 7 s S|p 4 -5 T|6 -5 x2 R|-6 6 p M|s 8 -6 T'],
    ['金色浅滩','6 3 -4 S|g -5 7 R|-5 x2 s A|5 p -5 T|-6 4 8 S|p -5 g M'],
    ['涡流弯道','-5 4 7 R|6 s -6 R|p -6 6 T|-8 x2 5 S|8 -8 s R|-6 p 9 R'],
    ['日落防线','s 7 -6 T|6 -7 p M|-6 6 g S|x2 5 -8 T|5 -8 p M|-8 s 9 T|p 8 -10 M'],
    ['冰蓝前哨','7 -6 4 A|-7 p 6 T|x2 5 -8 S|s -8 g R|-9 7 p T|9 s -9 S|6 -8 p M'],
    ['极地快线','5 7 -7 R|-8 7 p R|g -8 8 S|-8 s x2 M|p 8 -9 R|7 -9 p T|-9 9 s R'],
    ['寒潮壁垒','-7 7 5 T|p -8 s S|6 8 -9 M|-9 p 7 T|x2 -9 6 A|g -10 8 M|-10 9 p T|s 9 -10 M'],
    ['雷鸣外环','7 -8 5 R|-9 s 8 T|g 8 -9 M|p -9 x2 S|-10 8 p T|8 -11 s R|p 8 -10 M|-10 p 9 T'],
    ['破浪长桥','-9 5 8 S|s 8 -9 T|-9 p 8 R|x2 -10 7 M|-10 g 8 S|p 8 -10 R|s -10 p T|-12 10 7 R'],
    ['风暴核心','8 -9 6 M|-10 9 s T|p 8 -10 S|8 -11 x2 R|-11 s g M|p -11 9 T|8 p -12 M|-12 10 s R|p -12 x2 M']
  ];
  const stages = maps.map(([name,rows],i)=>({name,chapter:Math.floor(i/3),rows:rows.split('|').map(row=>row.split(' ')),boss:['赤甲先锋','深海猎手','熔核巨像'][i%3]}));
  const tech = [
    ['squad','先遣小队','每级初始队员 +1',65,'team'],
    ['power','能量核心','每级齐射伤害 +12%',75,'bolt'],
    ['haste','脉冲加速','每级射击速度 +8%',80,'fast'],
    ['armor','守护力场','每级开局护盾 +2',55,'shield']
  ];
  const price=(k,lv)=>Math.round(tech[k][3]*(1+lv*.65+lv*lv*.12));
  const perks = {
    power:['高能光束','全队伤害 +35%','bolt', b=>b.power*=1.35],
    haste:['连发引擎','射击速度 +30%','fast', b=>b.rate*=1.3],
    armor:['脉冲护盾','获得 12 点护盾，优先抵消减员','shield',b=>b.shield+=12],
    squad:['空降支援','立即加入 10 名队员','team',b=>b.add(10)],
    splash:['电弧跳跃','每次命中对邻近目标造成 60% 伤害','spark',b=>b.chain=true],
    crit:['精准校准','30% 概率打出三倍伤害','target',b=>b.crit=.30],
    charge:['超载电池','立即充满爆发，后续充能加倍','charge',b=>{b.charge=100;b.recharge=2;}],
    hunter:['巨像猎手','对首领伤害 +60%','boss',b=>b.bossMult=1.6],
    growth:['招募信标','每击破 5 个目标，增员 1 人','plus',b=>b.growth=true]
  };
  class Battle {
    constructor(id,upgrades=[0,0,0,0],seed=1) {
      this.id=id; this.stage=stages[id]; this.mode='run'; this.seed=seed>>>0;
      this.x=this.targetX=0; this.time=this.travel=0; this.n=5+upgrades[0]; this.shield=2*upgrades[3];
      this.power=1+.12*upgrades[1]; this.rate=1+.08*upgrades[2]; this.charge=35; this.burst=0;
      this.kills=this.lost=this.bad=this.coins=this.hitCount=0; this.cooldown=0; this.seq=0;
      this.wave=0; this.boss=null; this.bossMult=1; this.recharge=1; this.crit=0;
      this.enemies=[]; this.shots=[]; this.events=[]; this.picked=[]; this.offers=[];
      this.speed=4.5+id*.14; this.space=31+id*.7;
      this.rows=this.stage.rows.map((parts,i)=>({at:14+i*this.space,parts:parts.slice(0,3),type:parts[3],spawned:false,passed:false}));
      this.end=this.rows.at(-1).at+this.space*.84;
      this.stops=[Math.round(this.rows.length*.35),Math.round(this.rows.length*.72)].map(n=>this.rows[n-1].at+this.space*.52);
      // A bank of rapid +1 gates competes with a single valuable coin gate.
      this.bonus=[];
      if(id===0||id%3===2){
        const left=id===5||id===8?2:0;
        const at=this.end-5;
        for(let i=0;i<8;i++)this.bonus.push({at:at+i*3.6,lane:left,code:'1',passed:false});
        this.bonus.push({at:at+3.6,lane:2-left,code:'jackpot',passed:false});
        this.end+=33;
      }
    }
    rand(){ this.seed=(Math.imul(1664525,this.seed)+1013904223)>>>0; return this.seed/4294967296; }
    emit(type,data={}){ this.events.push({type,...data}); }
    add(count){
      const over=Math.max(0,this.n+count-99);
      this.n=Math.min(99,this.n+count);
      if(over) this.coins+=over;
    }
    hurt(count,red=false){
      const absorb=Math.min(this.shield,count);
      this.shield-=absorb; this.n=Math.max(0,this.n-(count-absorb));
      this.lost+=count-absorb;
      this.emit('hurt',{value:count-absorb,absorb,red});
      if(!this.n){ this.mode='lose'; this.emit('lose'); }
    }
    gate(code){
      let msg;
      if(code==='x2'){ this.add(this.n); msg='×2  双倍小队'; }
      else if(code==='s'){ this.shield+=8; msg='护盾 +8'; }
      else if(code==='g'||code==='jackpot'){ const gold=code==='g'?45:99;this.coins+=gold;msg='金币 +'+gold; }
      else if(code==='p'){ this.power*=1.3; msg='伤害 +30%'; }
      else if(+code<0){ this.bad++; this.hurt(-code,true); return; }
      else { this.add(+code); msg='+'+code+'  队员'; }
      this.emit('gate',{msg,code}); this.gain(10);
    }
    gain(n){ if(this.burst<=0) this.charge=Math.min(100,this.charge+n*this.recharge); }
    activate(){
      if((this.mode==='run'||this.mode==='boss') && this.charge>=100 && this.burst<=0){
        this.charge=0; this.burst=4; this.emit('burst'); return true;
      }
      return false;
    }
    choose(k){
      const key=this.offers[k]; if(this.mode!=='pick'||!key) return;
      this.picked.push(key); perks[key][3](this); this.mode='run'; this.emit('perk',{key}); this.offers=[];
    }
    draft(){
      this.mode='pick';
      const pool=Object.keys(perks).filter(k=>!this.picked.includes(k) && (k!=='hunter'||this.picked.length) && (k!=='growth'||!this.picked.length));
      const take=list=>list[Math.floor(this.rand()*list.length)];
      this.offers=[take(pool.filter(k=>['power','haste','crit','hunter'].includes(k)))];
      this.offers.push(take(pool.filter(k=>['squad','armor','growth'].includes(k))));
      this.offers.push(take(pool.filter(k=>!this.offers.includes(k))));
      this.emit('pick');
    }
    spawn(row,i) {
      const kind=row.type;
      const count=Math.round((8+this.id*1.12+i*1.85)*(kind==='T'?.83:kind==='R'?1.13:1));
      for(let j=0;j<count;j++){
        const armored=(kind==='T'&&j%3===0)||(kind==='M'&&j%5===0);
        const fast=!armored&&((kind==='R'&&j%3!==0)||(kind==='M'&&j%3===1));
        const cols=Math.min(10,count);
        const x=kind==='S'? (j%2?1:-1)*(2.7+(Math.floor(j/2)%4)*.91) : (j%cols-(cols-1)/2)*1.07+(this.rand()-.5)*.34;
        const hp=(5.3+.9*this.id+i*.52)*(1.55+.05*this.id)*(armored?2.7:fast?.78:1);
        this.enemies.push({x,z:this.travel-row.at-15-Math.floor(j/(kind==='S'?8:cols))*1.35-this.rand()*.6,kind:armored?'tank':fast?'runner':'grunt',phase:this.rand()*6.28,hit:0,hp,res:0,speed:(fast?3.55:armored?.9:1.7)+this.rand()*.65,damage:armored?3:1});
      }
    }
    startBoss(){
      this.mode='boss'; const v=this.id%3;
      const hp=Math.round((580+this.id*196+this.id*this.id*23.5)*(1+.11*v)*(5+this.id)*(this.id===0?1.78:this.id===2?1.2:1));
      this.boss={x:0,z:-34,hp,max:hp,variant:v,hit:0,phase:0,windup:0,wait:2.5,timer:0,lanes:[],round:0};
      this.emit('boss');
    }
    bossStep(dt){
      const b=this.boss;
      b.z=Math.min(-12.6,b.z+dt*8);
      b.hit=Math.max(0,b.hit-dt*5.4); b.phase+=dt;
      if(!b.lanes.length){
        b.x=Math.sin(b.phase*1.17)*1.85;
        b.wait-=dt;
        if(b.wait<=0){
          const current=lane(this.x); b.lanes=[current]; b.round++;
          if((this.id>=2&&b.round%2===0)||(this.id>=6&&b.hp<b.max*.45)){
            b.lanes.push((current+(this.rand()<.5?1:2))%3);
          }
          b.duration=1.65-this.id*.045; b.timer=b.duration; this.emit('warn');
        }
      } else {
        b.timer-=dt; b.windup=1-b.timer/b.duration;
        if(b.timer<=0){
          const hit=b.lanes.includes(lane(this.x));
          this.emit('smash',{lanes:b.lanes,hit});
          if(hit) this.hurt(Math.floor(7+this.id*.8)+Math.floor(b.round/4)*3);
          else this.gain(12);
          b.wait=(b.hp<b.max*.4?1.38:2.08)-.07*b.variant; b.lanes=[]; b.windup=0;
        }
      }
    }
    strike(e,dmg){
      if(e.hp<=0) return;
      e.hp-=dmg; e.hit=e===this.boss ? .26 : .92;
      if(e.hp<=0){
        if(e===this.boss){
          this.mode='win'; this.emit('win'); return;
        }
        this.kills++; this.coins+=this.kills%3===0?2:1; this.gain(2.5);
        if(this.growth&&this.kills%5===0) this.add(1);
        this.emit('kill',{x:e.x,z:e.z,kind:e.kind});
      }
    }
    fire(){
      const b=this.boss;
      let target=null, best=-Infinity;
      for(const e of this.enemies){
        if(e.hp<=0||e.z < -26) continue;
        const priority=e.z-Math.abs(this.x-e.x)*.32-(e.hp<=e.res?35:0);
        if(priority>best){ target=e; best=priority; }
      }
      if(!target && b && b.z>-30)target=b;
      // A rotating firing order keeps the back ranks involved in large volleys.
      const idx=(this.seq++*17+Math.floor(this.seq/17))%this.n;
      const origin=formation(this.n,this.x,idx);
      const x=origin.x+.18*origin.scale,z=origin.z-.52*origin.scale;
      const crit=this.rand()<this.crit;
      const dmg=(1.55+Math.pow(this.n,.75)*.32)*this.power*(crit?3:1)*(this.burst>0?1.45:1);
      if(target&&target!==b) target.res+=dmg;
      this.shots.push({x,y:.73*origin.scale,z,target,crit,dmg,tx:x+(this.rand()-.5)*1.2,tz:-42});
    }
    ballistics(dt){
      let n=0;
      for(const s of this.shots){
        const e=s.target,live=e&&e.hp>0;
        if(live){s.tx=e.x;s.tz=e.z+(e===this.boss?1.1:.15);}
        const dx=s.tx-s.x,dz=s.tz-s.z,dist=Math.hypot(dx,dz);
        if(dist<=dt*43){
          if(live){
            if(e!==this.boss) e.res=Math.max(0,e.res-s.dmg);
            this.strike(e,s.dmg*(e===this.boss?this.bossMult:1));
            if(this.mode==='win') return;
            if(this.chain&&e!==this.boss){
              const other=this.enemies.find(a=>a!==e&&a.hp>0&&Math.hypot(e.x-a.x,e.z-a.z)<3.3);
              if(other) { this.strike(other,s.dmg*.6); this.emit('arc',{x:e.x,z:e.z,tx:other.x,tz:other.z}); }
            }
            this.emit('hit',{x:s.tx,z:s.tz,y:e===this.boss?2:1,crit:s.crit});
          }
          continue;
        }
        const a=dt*43/dist;
        s.x+=dx*a; s.z+=dz*a; s.y+=((e&&e===this.boss?2.15:.75)-s.y)*a;
        this.shots[n++]=s;
      }
      this.shots.length=n;
    }
    tick(dt){
      if(!['run','boss'].includes(this.mode)) return;
      this.time+=dt; this.x+=clamp(this.targetX-this.x,-dt*15,dt*15);
      this.burst=Math.max(0,this.burst-dt); this.gain(dt*2.7);
      if(this.mode==='run'){
        this.travel+=this.speed*dt;
        for(const [i,row] of this.rows.entries()){
          if(!row.spawned && row.at-this.travel<20){row.spawned=true;this.spawn(row,i);}
          if(!row.passed && row.at<=this.travel){
            row.passed=true; this.wave++;
            this.gate(row.parts[lane(this.x)]);
            if(this.mode==='lose')return;
          }
        }
        if(this.travel>=this.stops[0]){ this.stops.shift();this.draft();return; }
        for(const token of this.bonus){
          if(token.passed||token.at>this.travel)continue;
          token.passed=true;
          if(lane(this.x)===token.lane)this.gate(token.code);
        }
        if(this.bonus.length&&!this.guards&&this.end-this.travel<47){
          this.guards=true;
          this.spawn({at:this.travel+16,type:this.id>0?'M':'A'},this.rows.length);
        }
        if(this.travel>=this.end) this.startBoss();
      } else this.bossStep(dt);
      if(this.mode==='lose')return;
      for(const e of this.enemies){
        e.z+=dt*(this.speed+e.speed);
        const chase=clamp((11+e.z)*.52,0,6);
        e.x+=clamp(this.x-e.x,-dt*chase,dt*chase);
        e.hit=Math.max(0,e.hit-dt*6);
        if(e.z>=-.3){
          if(Math.abs(e.x-this.x)<2.6) this.hurt(e.damage);
          e.hp=0;
          if(this.mode==='lose')return;
        }
      }
      this.cooldown-=dt;
      const freq=(5+Math.pow(this.n,.75)*1.85)*this.rate*(this.burst>0?1.65:1);
      while(this.cooldown<=0){this.fire();this.cooldown+=1/Math.min(freq,98);}
      this.ballistics(dt);
      this.enemies=this.enemies.filter(e=>e.hp>0);
    }
    get stars(){ return this.mode==='win'?1+Number(!this.bad)+Number(this.lost===0):0; }
    get progress(){return this.boss?.hp>0? .8+.2*(1-this.boss.hp/this.boss.max) : Math.min(1,this.travel/this.end*.8); }
    get reward(){ return this.coins+(this.mode==='win'?55+this.id*10+this.stars*15:8); }
  }
  // Centered ranks. Larger squads compress into a moving wedge on narrow bridges.
  function formation(n,x,i) {
    const cols=Math.ceil(Math.sqrt(n*1.26));
    const row=Math.floor(i/cols), cur=Math.min(cols,n-row*cols), gap=Math.min(.84,4.45/Math.max(1,cols-1));
    const width=(cols-1)*gap/2, center=clamp(x,-6.05+width,6.05-width);
    return {x:center+(i%cols-(cur-1)/2)*gap,z:(row-(Math.ceil(n/cols)-1)/2)*Math.min(.9,3.95/Math.max(1,Math.ceil(n/cols)-1)),phase:i*1.69,scale:Math.min(1,gap/.73)};
  }
  root.Rush={Battle,chapters,stages,perks,tech,price,lane,centers,clamp,formation};
})(typeof window!=='undefined'?window:globalThis);
