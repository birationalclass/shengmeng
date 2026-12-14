/* Cloudline campaign. Physics and collisions run at 60 Hz, independent of rendering. */
((root)=>{
  'use strict';
  const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
  const lanes=[-4.3,0,4.3], lane=x=>x < -2.15?0:x>2.15?2:1;
  const regions=['云巅工场','余晖港口','霜白高塔','雷暴天城'];
  const sectors=['栈桥突进','齿轮防线','蒸汽封锁','核心决战'];
  const names=['青铜云桥','飞轮长廊','升降枢纽','鎏金航线','暮色回廊','余烬之门','冰晶渡口','白霜机库','极光高地','雷云走廊','天空熔炉','万齿王座'];
  const stages=names.map((name,i)=>({name,chapter:Math.floor(i/3),seconds:43+Math.floor(i*1.18),
    boss:['铁面督军','断桥巨人','齿轮君王'][i%3],variant:i%3,goal:10}));
  const tech=[
    ['初始编队','每级增加 3 名队员',95,'team'],
    ['齐射威力','每级伤害提高 7%',135,'bolt'],
    ['连发节拍','每级齐射频率提高 5%',125,'fast'],
    ['前线屏障','每级初始护盾增加 5 点',80,'shield']
  ];
  const price=(i,n)=>Math.round(tech[i][2]*(1+.77*n+.18*n*n));
  const cards={
    heat:['炽光齐射','伤害提高 28%','bolt'],
    rush:['疾风步调','齐射速度提高 26%','fast'],
    echo:['连锁火花','击破时波及附近目标','spark'],
    gear:['金轮增幅','对金色机关伤害加倍，击破额外增援 12 人','tool'],
    ward:['反冲屏障','获得 28 护盾，之后每段补充 12 护盾','shield'],
    aid:['救援飞艇','立即增援 36 人，每段再增援 18 人','team'],
    surge:['过载线圈','充能提速 60%，爆发延长 2 秒','charge'],
    giant:['巨像克星','对首领和重甲敌军伤害提高 70%','boss'],
    salvage:['战地回收','每击破 18 名敌军，增援 1 人','plus']
  };
  function position(n,x,i){
    const cols=Math.ceil(Math.sqrt(n*1.28)),rows=Math.ceil(n/cols),r=Math.floor(i/cols);
    const scale=Math.min(.86,5.85/(cols*.75)),spacing=.75*scale;
    const half=(cols-1)*spacing/2,mid=clamp(x,-6.09+half,6.09-half);
    const span=Math.min(cols,n-cols*r);
    return {x:mid+(i%cols-(span-1)/2)*spacing,z:(r-(rows-1)/2)*.85*scale,scale,phase:i*2.26};
  }
  const keep=(list,predicate)=>{
    let head=0;
    for(let i=0;i<list.length;i++)if(predicate(list[i]))list[head++]=list[i];
    list.length=head;
  };
  class Run {
    constructor(id,levels=[0,0,0,0],seed=1,checkpoint=null){
      this.id=id;this.stage=stages[id];this.seed=seed>>>0;this.levels=levels.slice();
      this.n=28+3*levels[0];this.shield=5*levels[3];this.charge=42;this.burst=0;
      this.picks=[];this.coins=0;this.kills=0;this.saved=0;this.crates=0;this.missed=0;this.burns=0;
      this.time=0;this.part=0;this.x=Math.floor(id/2)%2?4.23:-4.23;this.mode='run';this.travel=0;
      if(checkpoint)for(const k of this.fields)this[k]=Array.isArray(checkpoint[k])?checkpoint[k].slice():checkpoint[k];
      this.targetX=this.x;this.offers=[];this.seq=0;this.cooldown=0;this.laserTime=0;
      this.events=[];this.boss=null;this.hazard=null;
      this.enemies=[];this.shots=[];this.fallen=[];this.gates=[];this.targets=[];this.schedule=[];
      this.plan();
    }
    get fields(){return ['id','seed','n','shield','charge','picks','coins','kills','saved','crates','missed','burns','part','time','travel','x'];}
    snapshot(){return Object.fromEntries(this.fields.map(k=>[k,Array.isArray(this[k])?this[k].slice():this[k]]));}
    rand(){this.seed=(Math.imul(this.seed,1664525)+1013904223)>>>0;return this.seed/4294967296;}
    has(k){return this.picks.includes(k);}
    emit(type,fields={}){this.events.push({type,...fields});}
    add(n){
      const over=Math.max(0,this.n+n-150);
      this.coins+=Math.ceil(over*.22);this.n=Math.min(150,this.n+n);
    }
    gain(v){if(this.burst<=0)this.charge=Math.min(100,this.charge+v*(this.has('surge')?1.6:1));}
    activate(){
      if(!this.live||this.charge<100||this.burst>0)return false;
      this.burst=this.has('surge')?6:4;this.charge=0;
      this.emit('burst');return true;
    }
    get live(){return this.mode==='run'||this.mode==='boss';}
    get progress(){return this.boss?.max ? .91+.09*(1-Math.max(0,this.boss.hp/this.boss.max)) : .91*(this.part+Math.min(1,this.elapsed/this.stage.seconds))/4;}
    get stars(){return this.mode==='win'?1+Number(this.crates>=this.stage.goal)+Number(this.burns<=2):0;}
    get reward(){return this.coins+150+this.stars*45+this.id*30;}
    hurt(n,kind){
      const absorb=Math.min(this.shield,n);
      this.shield-=absorb;this.n=Math.max(0,this.n-n+absorb);
      this.emit('hurt',{loss:n-absorb,absorb,kind});
      if(!this.n){this.mode='lose';this.emit('lose');}
    }
    plan(){
      this.elapsed=0;this.schedule.length=0;this.next=0;this.hazard=null;this.burst=0;
      const id=this.id,p=this.part,sec=this.stage.seconds;
      this.speed=4.18+id*.082+p*.12;
      // Each sector contains a different pattern of split routes, convoys and traps.
      const order=[
        'VFCAHRQ','VSRCAHF','VCFRSAH','VSRHCTF',
        'VAFSHCR','VCSTFHR','VRCSHFT','VSATHCR',
        'VTRFCHS','VHTCRFS','VRHTCSF','VSHRTFC'
      ][(id+p*5)%12];
      const width=(sec-5.8)/(order.length-1);
      for(let i=0;i<order.length;i++){
        const at=i*width,side=(i+p+Math.floor(id/2))%2?-1:1;
        this.schedule.push({at:i?at-1.85:at,kind:order[i],side,index:i});
        if(i===2||i===5||(i===3&&id>=5))this.schedule.push({at:at+2.4,kind:'!',side,index:i});
      }
      this.schedule.sort((a,b)=>a.at-b.at);
      this.wave(this.schedule[this.next++]);
    }
    wave({kind,side,index}){
      const d=this.id,p=this.part,n=1+d*.046+p*.085;
      const edge=side*4.88,approach=index?this.speed*1.85:0;
      const gate=(x,z,label,w=3.86)=>{
        const type=label[0]==='−'||label==='÷2'?'red':label[0]==='×'||label[0]==='金'?'gold':/^盾|^蓄/.test(label)?'mint':'blue';
        this.gates.push({x,z:-z-approach,label,type,width:w});
      };
      const flags=(x,start,count)=>{for(let j=0;j<count;j++)gate(x,start+j*1.34,'+1',2.73);};
      const vault=(x,z,label,hp)=>this.targets.push({x,z:-z-approach,label,hp,max:hp,open:false,hit:0,res:0});
      const pack=(centre,depth,cols,rows,speed,role='grunt')=>{
        const spread=role==='tank'?.85:.595;
        for(let j=0;j<cols*rows&&this.enemies.length<398;j++){
          const x=centre+(j%cols-(cols-1)/2)*spread+(this.rand()-.5)*.28;
          const hp=(4.35+d*.91+p*1.38)*(role==='tank'?3.6:role==='runner'?.98:1);
          this.enemies.push({x,z:-depth-approach*(1+speed/this.speed)-Math.floor(j/cols)*(role==='tank'?.98:.705)-this.rand()*.16,
            kind:role,hp,hit:0,res:0,phase:this.rand()*6.28,speed:speed+this.rand()*.43,damage:role==='tank'?4:1});
        }
      };
      switch(kind){
        case 'V':{
          const first=p===0&&d===0;
          vault(-4.23*side,first?14.3:20.5,p===0?'+99':['','+46','+54','+62'][p],first?534:Math.round(650*n));
          flags(edge,1.2,first?34:17);
          pack(0,first?16.2:22,8,first?47:Math.floor(24+5*n),1.12);
          break;
        }
        case 'F':
          flags(-edge,6,12);flags(edge,10,10);
          vault(0,19,'×2',Math.round(550*n));
          pack(3.8*side,14,7,11,2.4,'runner');pack(-3.8*side,27,7,14,1.45);
          break;
        case 'C':
          gate(-4.3*side,14,'盾 +15');gate(0,14,'−'+(13+d));gate(4.3*side,14,'+'+(13+p*3));
          pack(0,21,18,Math.round(7*n),1.86);
          break;
        case 'A':
          vault(4.3*side,21,'盾 +35',Math.round(530*n));flags(-edge,7,13);
          pack(0,17,5,10,1.24,'tank');pack(-3.9*side,18,6,13,2,'runner');
          if(p+d>=3)pack(4.05*side,21.5,6,8,2.85,'runner');
          break;
        case 'R':
          pack(-3*side,13,9,12,2.15,'runner');pack(3*side,23,9,14,2.35,'runner');
          if(p+d>=2)pack(0,18,7,9,2.25,'tank');
          gate(-4.3*side,18,'÷2');gate(0,18,'蓄满');gate(4.3*side,18,'+16');
          break;
        case 'H':
          vault(4.3*side,20,'金 +90',Math.round(935*n));
          pack(-1.5*side,15,13,Math.round(12*n),1.45);
          gate(-4.3*side,15,'×2');gate(0,15,'−20');
          break;
        case 'S':
          for(let i=0;i<3;i++){
            const x=(i-1)*4.3*side;
            gate(x,8+i*7,'+9',3.36);gate(x+(i===2?-1:1)*side*4.3,8+i*7,'−12',3.36);
          }
          pack(0,23,12,Math.round(11*n),1.85);
          break;
        case 'T':
          pack(-3.6,15,6,12,1.8,'tank');pack(3.6,15,6,12,1.8,'tank');
          flags(0,7,11);gate(0,23,'÷2',3.24);pack(0,23,6,10,2.6,'runner');
          if(d>=6)gate(4.3*side,23,'盾 +25');
          break;
        case 'Q':
          flags(edge,7,13);pack(-1.7*side,15,13,12,2.15);vault(-4.3*side,17,'+40',460);
          break;
        case '!': this.warn((p>0&&index===5)||d>=6);break;
      }
    }
    collect(label,x){
      if(label==='×2')this.add(this.n);
      else if(label==='÷2')this.hurt(Math.floor(this.n*.5),'gate');
      else if(label[0]==='−')this.hurt(Number(label.slice(1)),'gate');
      else if(label[0]==='盾')this.shield=Math.min(99,this.shield+Number(label.slice(3)));
      else if(label[0]==='金')this.coins+=Number(label.slice(3));
      else if(label==='蓄满')this.charge=100;
      else this.add(Number(label));
      if(!this.live||label==='÷2'||label[0]==='−')return;
      this.gain(label==='+1'?1:9);
      this.emit('gate',{x,label});
    }
    warn(two){
      const i=lane(this.x),blocked=[i];
      if(two)blocked.push((i+1+Math.floor(this.rand()*2))%3);
      const ttl=2.08-this.id*.032;
      this.hazard={blocked,ttl,max:ttl};this.emit('warn');
    }
    traps(dt){
      const h=this.hazard;if(!h)return;
      h.ttl-=dt;
      if(this.boss)this.boss.windup=1-h.ttl/h.max;
      if(h.ttl>0)return;
      this.hazard=null;
      const hit=h.blocked.includes(lane(this.x));
      this.emit('slam',{blocked:h.blocked,hit});
      if(hit){
        this.burns++;
        this.hurt((this.boss?23:17)+this.id+this.part*2+(this.boss?Math.floor(this.boss.round/4)*6:0),'steam');
      }else{this.gain(14);this.coins+=5;this.saved++;}
      if(this.boss){this.boss.windup=0;this.boss.wait=this.boss.hp<this.boss.max*.48?1.46:2.06;}
    }
    beginBoss(){
      this.mode='boss';this.hazard=null;
      const hp=Math.round((29400+this.id*4550)*(1+.08*this.stage.variant));
      this.boss={x:0,z:-28,hp,max:hp,res:0,variant:this.stage.variant,phase:0,hit:0,windup:0,wait:2.4,round:0};
      this.emit('boss');
    }
    bossTick(dt){
      const b=this.boss;b.phase+=dt;b.hit=Math.max(0,b.hit-dt*5);b.z=Math.min(-12.9,b.z+dt*6);
      if(!this.hazard){
        b.x=Math.sin(b.phase*(b.variant===1?.74:1.04))*(b.variant===1?3.7:2.55);b.wait-=dt;
        if(b.wait<=0){
          b.round++;this.warn((this.id>0&&b.round%2===0)||b.hp<b.max*.45);
          if(b.variant===2&&b.round%2===1){
            for(let i=0;i<24;i++)this.enemies.push({x:(i%8-3.5)*.7,z:b.z-Math.floor(i/8)*.75,
              kind:'runner',hp:9+this.id,hit:0,res:0,phase:i*1.9,speed:3.7,damage:2});
          }
        }
      }
    }
    damage(o,dmg){
      if(o.hp<=0)return;
      if(o===this.boss||o.kind==='tank')dmg*=this.has('giant')?1.7:1;
      if(o===this.boss&&o.phase>55)dmg*=1+(o.phase-55)*.08;
      if(o.label&&this.has('gear'))dmg*=2;
      o.hp-=dmg;o.hit=1;
      if(o.hp>0){
        if(!o.kind)this.emit('impact',{x:o.x+(this.rand()-.5)*2,z:o.z+1,y:o.label?.66:2.1});
        return;
      }
      o.hp=0;
      if(o===this.boss){this.mode='win';this.emit('win');return;}
      if(o.label){
        o.open=true;this.crates++;this.coins+=12;
        this.emit('unseal',{x:o.x,z:o.z,label:o.label});
        this.collect(o.label,o.x);if(this.has('gear'))this.add(12);
        return;
      }
      this.kills++;this.gain(.085);if(this.kills%10===0)this.coins++;
      if(this.has('salvage')&&this.kills%18===0)this.add(1);
      if(this.fallen.length<75)this.fallen.push({x:o.x,z:o.z,age:0,phase:o.phase});
      this.emit('kill',{x:o.x,z:o.z});
    }
    fire(){
      const idx=(this.seq++*17+Math.floor(this.seq/17))%this.n;
      const pos=position(this.n,this.x,idx),x=pos.x+.24*pos.scale;
      let target=null,best=Infinity;
      // Keep a flank firing at the crowd even while the main formation breaks a vault.
      for(const t of this.targets){
        if(t.open||t.z< -21||t.z>-.22||Math.abs(t.x-this.x)>2.12)continue;
        if(this.seq%5===0&&this.enemies.length)break;
        if(!target||t.z>target.z)target=t;
      }
      if(!target)for(const e of this.enemies){
        if(e.hp<=0||e.z< -21||e.z>0||e.res>=e.hp)continue;
        const a=Math.abs(e.x-x);
        const weight=-e.z+a*1.75+Math.max(0,a-3)*1.9;
        if(weight<best){target=e;best=weight;}
      }
      if(!target&&this.boss)target=this.boss;
      let damage=(5.25+.014*this.n)*(1+this.levels[1]*.07)*(this.has('heat')?1.28:1)*(this.burst>0?1.55:1);
      const offset=target&&!target.kind?(this.rand()-.5)*2.45:0;
      if(target?.kind)target.res+=damage;
      if(target===this.boss&&target&&Math.abs(this.x-target.x)>2.8)damage*=.68;
      this.shots.push({x,y:1.21*pos.scale,z:pos.z-.56*pos.scale,target,offset,damage,tx:x+(this.rand()-.5)*1.9,ty:1,tz:-39});
    }
    updateShots(dt){
      const speed=dt*39;
      keep(this.shots,s=>{
        let v=s.target;
        if(v&&v.hp>0){
          s.tx=v.x+s.offset;s.tz=v.z+(v.kind?0:v.label?1:1.2);
          s.ty=v.kind?.73:v.label?.72:2.1;
        }
        const dx=s.tx-s.x,dz=s.tz-s.z,dist=Math.hypot(dx,dz);
        if(dist<=speed||s.z< -38){
          if(this.live&&v&&v.hp>0){
            if(v.kind)v.res=Math.max(0,v.res-s.damage);
            this.damage(v,s.damage);
            if(this.has('echo')&&v.kind&&v.hp<=0){
              const other=this.enemies.find(e=>e.hp>0&&Math.abs(e.x-v.x)+Math.abs(e.z-v.z)<1.8);
              if(other)this.damage(other,s.damage*.6);
            }
          }
          return false;
        }
        const k=speed/dist;s.x+=dx*k;s.z+=dz*k;s.y+=(s.ty-s.y)*k;
        return true;
      });
    }
    choose(index){
      const key=this.offers[index];if(this.mode!=='choose'||!key)return false;
      this.picks.push(key);this.offers=[];this.part++;
      if(this.has('ward'))this.shield=Math.min(99,this.shield+(key==='ward'?28:12));
      if(this.has('aid'))this.add(key==='aid'?36:18);
      this.add(8);this.n=Math.max(26,this.n);this.charge=Math.max(45,this.charge);
      this.x=this.targetX=(this.part+Math.floor(this.id/2))%2?4.23:-4.23;
      this.mode='run';this.cooldown=this.seq=0;
      // Snapshot the seed before planning, so a retry reproduces the exact wave.
      this.emit('save',{data:this.snapshot()});
      this.plan();return true;
    }
    endSector(){
      this.enemies.length=this.shots.length=this.gates.length=this.targets.length=this.fallen.length=0;
      this.hazard=null;
      if(this.part===3){this.beginBoss();return;}
      this.mode='choose';
      const pool=Object.keys(cards).filter(k=>!this.has(k));
      const options=[
        pool.filter(k=>['heat','rush','echo','giant'].includes(k)),
        pool.filter(k=>['ward','aid','salvage'].includes(k))];
      const one=list=>list[Math.floor(this.rand()*list.length)];
      this.offers=options.map(one);
      this.offers.push(one(pool.filter(k=>!this.offers.includes(k))));
      this.emit('choose');
    }
    tick(dt){
      if(!this.live)return;
      this.time+=dt;this.x+=clamp(this.targetX-this.x,-dt*17,dt*17);
      this.burst=Math.max(0,this.burst-dt);this.gain(dt*3.1);
      const movement=this.boss?0:this.speed*dt;
      if(this.boss)this.bossTick(dt);
      else {
        this.travel+=movement;this.elapsed+=dt;
        if(this.elapsed>=this.stage.seconds-1e-7){this.endSector();return;}
        while(this.next<this.schedule.length&&this.elapsed>=this.schedule[this.next].at)this.wave(this.schedule[this.next++]);
        keep(this.gates,g=>{
          g.z+=movement;if(g.z<0)return true;
          if(g.z<movement&&this.live&&Math.abs(g.x-this.x)<=g.width*.5+.19){
            this.collect(g.label,g.x);return false;
          }
          return g.label==='+1'&&g.z<3.8;
        });
        keep(this.targets,o=>{
          o.z+=movement;o.hit=Math.max(0,o.hit-6*dt);
          if(o.z<0)return true;
          if(!o.open){o.hp=0;this.missed++;if(this.live&&Math.abs(o.x-this.x)<1.95)this.hurt(7+this.id,'crate');}
          return false;
        });
      }
      if(!this.live)return;
      this.traps(dt);if(!this.live)return;
      keep(this.fallen,e=>{e.age+=dt;e.z+=movement-dt*1.1;return e.age<.85;});
      for(const e of this.enemies){
        e.hit=Math.max(0,e.hit-dt*5);e.z+=movement+e.speed*dt;
        const chase=clamp((e.z+8)*.38,0,3.1);
        e.x+=clamp(this.x-e.x,-chase*dt,chase*dt);
        if(e.z>-.06){
          if(Math.abs(e.x-this.x)<(1.45+Math.min(1.2,this.n*.014)))this.hurt(e.damage,'mob');
          e.hp=0;if(!this.n)return;
        }
      }
      this.cooldown-=dt;
      const rate=Math.min(162,(32+this.n*.675)*(1+this.levels[2]*.05)*(this.has('rush')?1.26:1)*(this.burst>0?1.42:1));
      while(this.cooldown<=0){this.fire();this.cooldown+=1/rate;}
      this.updateShots(dt);keep(this.enemies,e=>e.hp>0);
    }
  }
  root.SkyRun={Run,stages,cards,regions,tech,price,sectors,position,clamp,lane,lanes};
})(globalThis);
