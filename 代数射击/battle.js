/* Algebra Rush. The arena and the defensive structures compute in Z/nZ. */
(function (root) {
  'use strict';
  const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
  const lane=x=>x < -2.15 ? 0 : x > 2.15 ? 2 : 1;
  const centers=[-4.3,0,4.3];
  function gcd(a,b){while(b){const r=a%b;a=b;b=r;}return a;}
  const chapters=['剩余类群岛','商环与同态港','整环晶格峡谷','高斯整数星城'];
  // The order matters: d is the divisor used by the quotient projection.
  const factors=[[2,3],[2,5],[3,4],[2,7],[3,5],[2,9],[4,5],[3,7],[3,8],[4,7],[5,6],[5,7]];
  const formations=['AASRTA','RAASRT','TSAAMR','RASTMSR','SATRTAM','MATSTRM','SATMTMR','RSMATRT','MRSTASTM','ASMRMTTM','MTSRTMTM','MTRSTMRM'];
  const bosses=['零因子守卫','除环哨兵','商环巨像','同态守卫','素理想哨兵','素域巨像','多项式守卫','分式域哨兵','分解巨像','欧几里得守卫','高斯哨兵','极大理想巨像'];
  const stages=root.RingCourse.map((s,i)=>({...s,chapter:Math.floor(i/3),formation:formations[i],boss:bosses[i]}));
  const zones=[
    ['单位泉','乘以单位是双射','全队增员 +3',b=>b.add(3)],
    ['商环港','每个陪集归为一点','额外金币 +14',b=>b.coins+=14],
    ['幂等灯阵','e² = e','爆发充能 +45',b=>b.gain(45)],
    ['极大理想城墙','交换含幺环模极大理想得到域','护盾 +8',b=>b.shield+=8]
  ];
  const tech=[
    ['squad','生成元扩编','每级增加 1 名初始队员',65,'team'],
    ['power','单位倍乘','每级增加 12% 齐射伤害',75,'bolt'],
    ['haste','迭代乘方','每级增加 8% 射击速度',80,'fast'],
    ['armor','理想滤层','每级增加 2 点初始护盾',55,'shield']
  ];
  const price=(k,lv)=>Math.round(tech[k][3]*(1+lv*.65+lv*lv*.12));
  const perks={
    power:['乘法结合律','(ab)c = a(bc) · 齐射伤害 +32%','bolt',b=>b.power*=1.32],
    haste:['左右分配律','a(b+c) = ab+ac · 射速 +30%','fast',b=>b.rate*=1.3],
    armor:['极大理想','模去极大理想得到剩余域，获得 12 点护盾','shield',b=>b.shield+=12],
    squad:['加法封闭','并入 9 名队员，组成更大的加法队列','team',b=>b.add(9)],
    splash:['同余连锁','命中后向同一商类中的另一目标传递 70% 伤害','spark',b=>b.chain=true],
    crit:['幂等追击','a² = a 时伤害翻三倍，其他目标仍有 15% 暴击率','target',b=>b.crit=.15],
    charge:['负元反演','立刻充满反演，后续充能加倍','charge',b=>{b.charge=100;b.recharge=2;}],
    hunter:['核与像','针对首领的核攻击，造成额外 65% 伤害','boss',b=>b.bossMult=1.65],
    growth:['零因子收集','每击破 2 个非零零因子，增员 1 人','plus',b=>b.growth=true]
  };
  const towerData=[
    {name:'湮灭塔',mark:'Ann',cost:[18,34,56],icon:'target',color:'#7544bf'},
    {name:'商环塔',mark:'π',cost:[22,38,60],icon:'shield',color:'#007da8'},
    {name:'中国剩余塔',mark:'CRT',cost:[32,50,72],icon:'spark',color:'#b3600c'}
  ];
  function lesson(i){return stages[i].ref.match(/[34]\.[1-6]/)?.[0]||'3.5';}
  class Battle {
    constructor(id,upgrades=[0,0,0,0],seed=1) {
      this.id=id;this.stage=stages[id];this.mode='run';this.seed=seed>>>0;
      this.x=this.targetX=0;this.time=this.travel=0;this.n=6+upgrades[0];this.shield=2*upgrades[3];
      this.power=1+.12*upgrades[1];this.rate=1+.08*upgrades[2];this.charge=35;this.burst=0;
      this.kills=this.lost=this.bad=this.hitCount=this.divisors=0;this.cooldown=0;this.seq=0;
      this.wave=0;this.boss=null;this.bossMult=1;this.recharge=1;this.crit=0;
      this.enemies=[];this.shots=[];this.events=[];this.picked=[];this.offers=[];this.records=[];
      [this.d,this.f]=factors[id];this.modulus=this.d*this.f;
      this.coins=20;this.spent=0;this.towers=[0,0,0];this.pulse=[0,0,0];this.streak=0;
      this.focus=-1;this.lastTarget=[null,null,null];
      this.units=[];this.nonunits=[];
      for(let a=1;a<this.modulus;a++)(gcd(a,this.modulus)===1?this.units:this.nonunits).push(a);
      this.speed=4.6+id*.12;this.space=31+id*.7;
      const questions=this.shuffle(this.stage.questions.map((_,i)=>i));
      if(id===0)questions.splice(0,0,...questions.splice(questions.indexOf(0),1));
      this.rows=Array.from(this.stage.formation,(type,i)=>{
        const question=questions[i],item=this.stage.questions[question],order=this.shuffle([0,1,2]);
        return {at:17+i*this.space,question,item,type,zone:(i+id)%4,parts:order.map(k=>item.a[k]),
          key:order.indexOf(0),choice:-1,spawned:false,passed:false};
      });
      this.end=this.rows.at(-1).at+this.space*.91;
      this.stops=[.34,.72].map(x=>this.rows[Math.round(this.rows.length*x)-1].at+this.space*.50);
      this.bonus=[];
    }
    shuffle(arr){for(let i=arr.length-1;i>0;i--){const j=Math.floor(this.rand()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]];}return arr;}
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
    get question(){
      const row=this.rows[this.wave];
      return row && row.at-this.travel<=22 ? row : null;
    }
    get awaiting(){return this.mode==='run'&&this.question?.choice===-1&&this.question.at-this.travel<=6.6;}
    answer(i){
      const row=this.question;
      if(this.mode!=='run'||!row||![0,1,2].includes(i))return false;
      row.choice=i;this.targetX=centers[i];return true;
    }
    gate(row){
      const correct=row.choice===row.key;
      const entry={id:row.question,answer:row.parts[row.choice],correct};
      this.records.push(entry);
      if(correct){
        this.streak++;this.add(5);this.coins+=12+Math.min(5,this.streak)*2;this.gain(15);
        const zone=zones[row.zone];zone[3](this);
        this.emit('gate',{msg:zone[0]+' · '+zone[2],code:'ok'});
      }else{
        this.bad++;this.streak=0;this.hurt(2+Math.floor(this.id/5),true);
        if(this.mode!=='lose')this.mode='explain';
      }
      this.emit('record',{entry,row});
    }
    build(i){
      const price=towerData[i]?.cost[this.towers[i]];
      if(!Number.isInteger(price)||this.coins<price||!['run','boss'].includes(this.mode))return false;
      this.coins-=price;this.spent+=price;this.towers[i]++;this.pulse[i]=0;
      this.emit('built',{i});return true;
    }
    towerText(i){
      const n=this.modulus,d=this.d,f=this.f;
      if(i===0)return '自动找非零 k 使 ka ≡ 0 (mod '+n+')，重击非单位。例如 '+f+' × '+d+' ≡ 0。';
      if(i===1)return '投影到 ℤ/'+d+'ℤ，打击与前排目标模 '+d+' 同余的整组，并减速 42%。';
      return '把敌人 a 映到 (a mod '+d+', a mod '+f+')。两束光分别锁定共享一个坐标的目标，可同时击中首领。';
    }
    defenses(dt){
      for(let i=0;i<3;i++){
        const level=this.towers[i];if(!level)continue;
        this.pulse[i]-=dt;if(this.pulse[i]>0)continue;
        let lead=null;
        const matches=e=>i!==0||gcd(e.value,this.modulus)>1;
        for(const e of this.enemies){
          if(e.hp<=0||e.z<=-26||!matches(e))continue;
          if(!lead||(e.value===this.focus&&lead.value!==this.focus)||
            ((e.value===this.focus)===(lead.value===this.focus)&&e.z>lead.z))lead=e;
        }
        if(!lead&&this.boss&&this.boss.z>-30&&matches(this.boss))lead=this.boss;
        if(!lead)continue;
        const a=lead.value;
        this.lastTarget[i]=a;
        const hit=(e,dmg)=>{
          if(e.hp<=0)return;
          this.emit('tower',{i,x:e.x,z:e.z});
          this.strike(e,dmg*(1+this.id*.22)*level*(e===this.boss?2.1:1));
        };
        if(i===0){
          const k=this.modulus/gcd(a,this.modulus);
          if(k<this.modulus&&k*a%this.modulus===0)hit(lead,22);
        }else if(i===1){
          for(const e of this.enemies){
            if(e.hp>0&&e.z>-26&&(e.value-a)%this.d===0){e.slow=1.4;hit(e,6);}
          }
          if(lead===this.boss)hit(lead,11);
        }else{
          for(const m of [this.d,this.f]){
            const other=this.enemies.find(e=>e!==lead&&e.hp>0&&e.z>-26&&(e.value-a)%m===0);
            hit(other||lead,10);
          }
        }
        this.pulse[i]=[1.1,1.65,1.05][i]-.06*level;
        if(this.mode==='win')return;
      }
    }
    gain(n){ if(this.burst<=0) this.charge=Math.min(100,this.charge+n*this.recharge); }
    activate(){
      if((this.mode==='run'||this.mode==='boss') && this.charge>=100 && this.burst<=0){
        this.charge=0;this.burst=4;
        // Additive inversion fixes precisely the residues with 2a = 0.
        for(const e of this.enemies){
          const a=e.value;e.value=(this.modulus-a)%this.modulus;
          if(a===e.value)this.strike(e,e.hp);
        }
        this.emit('burst');return true;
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
        const pool=fast?this.units:this.nonunits;
        const value=armored?0:pool[Math.floor(this.rand()*pool.length)];
        this.enemies.push({value,slow:0,x,z:this.travel-row.at-15-Math.floor(j/(kind==='S'?8:cols))*1.35-this.rand()*.6,kind:armored?'tank':fast?'runner':'grunt',phase:this.rand()*6.28,hit:0,hp,res:0,speed:(fast?3.55:armored?.9:1.7)+this.rand()*.65,damage:armored?3:1});
      }
    }
    startBoss(){
      this.mode='boss'; const v=this.id%3;
      const hp=Math.round((580+this.id*196+this.id*this.id*23.5)*(1+.11*v)*(5+this.id)*(this.id===0?1.78:this.id===2?1.2:1));
      this.boss={value:this.d,labels:[],x:0,z:-34,hp,max:hp,variant:v,hit:0,phase:0,windup:0,wait:2.5,timer:0,lanes:[],round:0};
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
          const divisor=b.round%2===1?this.d:this.f;
          b.value=this.modulus/divisor;
          const dead=this.shuffle(Array.from({length:b.value},(_,i)=>i*divisor));
          const safe=this.shuffle(Array.from({length:this.modulus},(_,i)=>i).filter(a=>a%divisor));
          b.labels=centers.map((_,i)=>b.lanes.includes(i)?dead.pop():safe.pop());
          b.lanes=b.labels.flatMap((a,i)=>a*b.value%this.modulus===0?[i]:[]);
          b.duration=2.22-this.id*.047; b.timer=b.duration; this.emit('warn');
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
        if(e.value!==0&&gcd(e.value,this.modulus)>1){
          this.divisors++; if(this.growth&&this.divisors%2===0)this.add(1);
        }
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
      const crit=this.crit>0&&((target&&target.value**2%this.modulus===target.value)||this.rand()<this.crit);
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
              const other=this.enemies.find(a=>a!==e&&a.hp>0&&(a.value-e.value)%this.d===0&&a.z>-26);
              if(other) { this.strike(other,s.dmg*.7); this.emit('arc',{x:e.x,z:e.z,tx:other.x,tz:other.z}); }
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
      this.x+=clamp(this.targetX-this.x,-dt*21,dt*21);
      if(this.awaiting)return;
      this.time+=dt;
      this.burst=Math.max(0,this.burst-dt); this.gain(dt*2.7);
      if(this.mode==='run'){
        this.travel+=this.speed*dt;
        for(const [i,row] of this.rows.entries()){
          if(!row.spawned && row.at-this.travel<20){row.spawned=true;this.spawn(row,i);}
          if(!row.passed && row.at<=this.travel){
            row.passed=true; this.wave++;
            this.x=this.targetX=centers[row.choice];this.gate(row);
            if(this.mode!=='run')return;
          }
        }
        if(this.travel>=this.stops[0]){ this.stops.shift();this.draft();return; }
        if(this.travel>=this.end) this.startBoss();
      } else this.bossStep(dt);
      if(this.mode==='lose')return;
      this.defenses(dt);
      if(this.mode==='win')return;
      for(const e of this.enemies){
        if(e.hp<=0)continue;
        e.slow=Math.max(0,e.slow-dt);
        e.z+=dt*(this.speed+e.speed)*(e.slow>0?.58:1);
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
    get reward(){ return Math.max(0,this.coins-Math.max(0,20-this.spent))+(this.mode==='win'?55+this.id*10+this.stars*15:8); }
  }
  // Centered ranks. Larger squads compress into a moving wedge on narrow bridges.
  function formation(n,x,i) {
    const cols=Math.ceil(Math.sqrt(n*1.26));
    const row=Math.floor(i/cols), cur=Math.min(cols,n-row*cols), gap=Math.min(.84,4.45/Math.max(1,cols-1));
    const width=(cols-1)*gap/2, center=clamp(x,-6.05+width,6.05-width);
    return {x:center+(i%cols-(cur-1)/2)*gap,z:(row-(Math.ceil(n/cols)-1)/2)*Math.min(.9,3.95/Math.max(1,Math.ceil(n/cols)-1)),phase:i*1.69,scale:Math.min(1,gap/.73)};
  }
  root.Rush={Battle,chapters,stages,perks,tech,price,lane,centers,clamp,formation,towerData,zones,lesson,factors,gcd};
})(typeof window!=='undefined'?window:globalThis);
