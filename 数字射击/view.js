(function(){
  'use strict';
  const T=window.THREE, {centers,lane,clamp,formation}=Rush;
  const pal={
    add:['#92feff','#007bff','#0746c7','#002f83'],
    mult:['#ffff98','#ffb10c','#fa6500','#852401'],
    hurt:['#ffc2bc','#ff3b53','#c00c41','#87062e'],
    power:['#f2c3ff','#9f50ff','#5921ce','#36127a'],
    armor:['#c4ffe4','#00ce9c','#008f87','#00524d']
  };
  const special={p:'火力 ↑',s:'盾 +8',x2:'×2',g:'金 +45',jackpot:'金 +99'};
  const codeColor=k=>k==='x2'||k==='g'||k==='jackpot'?'mult':k==='p'?'power':k==='s'?'armor':+k<0?'hurt':'add';
  function makeSign(code){
    const colors=pal[codeColor(code)];
    const canvas=document.createElement('canvas');
    canvas.width=512;canvas.height=288;
    const c=canvas.getContext('2d');
    c.beginPath(); c.roundRect(5,6,502,277,27); c.clip();
    const g=c.createLinearGradient(0,0,0,290);
    g.addColorStop(0,colors[0]);g.addColorStop(.18,colors[1]);g.addColorStop(1,colors[2]);
    c.fillStyle=g;c.globalAlpha=.94;c.fillRect(0,0,512,288);c.globalAlpha=1;
    c.strokeStyle=colors[3];c.lineWidth=22;c.stroke();
    c.strokeStyle=colors[0];c.lineWidth=11;c.stroke();
    c.save();c.translate(-45,-10);c.transform(1,0,-.5,1,0,0);
    c.fillStyle='#ffffff23';for(const x of [190,235,480]) c.fillRect(x,0,x===235?18:55,320);c.restore();
    c.fillStyle='#ffffffa8';c.fillRect(28,20,456,7);
    c.font='1000 '+(code==='p'||code==='s'||code==='g'||code==='jackpot'?120:193)+'px "Arial Black","Microsoft YaHei",sans-serif';
    c.lineJoin='round';c.textAlign='center';c.textBaseline='middle';
    const text=special[code]||(+code>0?'+'+code:'−'+(-code));
    c.strokeStyle=colors[3];c.lineWidth=24; c.strokeText(text,256,163,442);
    c.lineWidth=18;c.strokeText(text,256,151,442);
    c.lineWidth=5;c.strokeStyle='white';c.strokeText(text,256,151,442);
    c.fillStyle='white';c.fillText(text,256,151,442);
    const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;
    return new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false});
  }
  function buildView(canvas){
    const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
    const scene=new T.Scene(),camera=new T.PerspectiveCamera(50,1,.16,155);
    scene.background=new T.Color(0xafe9fc);scene.fog=new T.Fog(0xafe9fc,30,98);
    const sky=new T.HemisphereLight(0xfffafa,0x91b5de,1.94);scene.add(sky);
    const light=[
      [0xafe9fc,0xfffafa,0xfff1d9],[0xffc6a5,0xffeadc,0xffc387],
      [0xe2f6ff,0xd9f3ff,0xd3faff],[0x988bcd,0xe4e0ff,0xffd5e4]
    ];
    const sun=new T.DirectionalLight(0xfff1d9,2.2);sun.position.set(-10,17,9);scene.add(sun);
    const world=createWorld(scene),units=createUnits(scene);
    let w=0,h=0,mode='',baseY=0,baseZ=0,camX=0,lookZ=0,rScale=1;
    function resize(type){
      w=innerWidth;h=innerHeight;mode=type;
      renderer.setPixelRatio(Math.min(devicePixelRatio,1.8,Math.sqrt(2350000/(w*h)))*rScale);
      renderer.setSize(w,h,false);camera.clearViewOffset(); camera.aspect=w/h;
      const compact=w/h<1.12;
      const menu=mode==='intro', poster=mode==='poster';
      const fov=compact?60:50;
      const dist=Math.max(14.7,(menu?6.9:7.28)/(camera.aspect*Math.tan(fov*Math.PI/360)*.97));
      baseY=dist*.687; baseZ=dist*.727;
      lookZ=compact ? -dist*(menu&&camera.aspect>.6 ? .64 : .48) : -8;
      camX=menu&&!compact?2.8:poster?3.1:0;
      camera.fov=fov;
      // Leave the left of the widescreen title scene free for the main menu.
      if(menu&&!compact)camera.setViewOffset(w,h,-w*.168,0,w,h);
      if(poster)camera.setViewOffset(w,h,-w*.07,0,w,h);
      camera.updateProjectionMatrix();
    }
    const cube=new T.BoxGeometry(1,1,1),plane=new T.PlaneGeometry(1,1);
    const cache=new Map(),gates=[],debris=[],lasers=[];
    const sign=code=>{if(!cache.has(code))cache.set(code,makeSign(code));return cache.get(code);};
    function mesh(group,geo,mat,x,y,z,sx,sy,sz){
      const obj=new T.Mesh(geo,mat);
      obj.position.set(x,y,z);obj.scale.set(sx,sy,sz);group.add(obj);return obj;
    }
    const black=new T.MeshLambertMaterial({color:0x273957}),white=new T.MeshLambertMaterial({color:0xffffff});
    const shade=new T.MeshBasicMaterial({color:0x342952,transparent:true,opacity:.19,depthWrite:false});
    function gate(){
      const group=new T.Group();scene.add(group);
      const face=mesh(group,plane,sign('5'),0,1.5,0,4.02,2.52,1);
      face.rotation.x=-.21;
      const glow=new T.MeshBasicMaterial();
      for(const side of [-1,1]){
        mesh(group,cube,black,side*1.94,1.41,-.06,.17,2.82,.33);
        mesh(group,cube,white,side*1.94,2.78,-.06,.26,.19,.4);
        mesh(group,cube,glow,side*1.94,1.51,.13,.096,2.27,.09);
        mesh(group,cube,black,side*1.94,.17,.01,.32,.34,.68);
      }
      const line=mesh(group,cube,glow,0,.055,0,3.9,.085,.22);
      mesh(group,cube,shade,.28,.024,-.33,4,.022,1);
      return {group,face,glow,line};
    }
    let gateCount=0;
    function showGate(x,z,code,hot){
      if(!gates[gateCount])gates.push(gate());
      const item=gates[gateCount++];
      item.group.visible=true;item.group.position.set(x,0,z);
      item.glow.color.set(hot?'#fffbaf':pal[codeColor(code)][0]);
      item.line.scale.z=hot?.71:.19;
      item.face.material=sign(code);
    }
    const hazards=centers.map(x=>{
      const mat=new T.MeshBasicMaterial({color:0xff1438,transparent:true,opacity:.4,depthWrite:false});
      const o=mesh(scene,plane,mat,x,.051,-4.52,4.22,16,1);o.rotation.x=-Math.PI/2;
      const edge=new T.MeshBasicMaterial({color:0xff2630});
      for(let k of [-1,1])mesh(o,cube,edge,k*.49,0,.015,.02,1,.01);
      return o;
    });
    function instanced(geo,count){
      const m=new T.InstancedMesh(geo,new T.MeshBasicMaterial({toneMapped:false}),count);
      m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.frustumCulled=false;scene.add(m);return m;
    }
    const streaks=instanced(new T.CylinderGeometry(.045,.105,1,6),550);
    const bits=instanced(cube,600),marker=instanced(new T.TorusGeometry(.39,.025,6,20),100);
    const ghost=new T.Object3D(),color=new T.Color(),up=new T.Vector3(0,1,0),v=new T.Vector3();
    function put(m,col){
      if(m.count>=m.instanceMatrix.count)return;
      ghost.updateMatrix();m.setMatrixAt(m.count,ghost.matrix);m.setColorAt(m.count++,color.set(col));
    }
    function streak(x,y,z,tx,ty,tz,len,width,c){
      v.set(tx-x,ty-y,tz-z).normalize();
      ghost.quaternion.setFromUnitVectors(up,v);ghost.position.set(x,y,z).addScaledVector(v,-len*.5);
      ghost.scale.set(width,len,width);put(streaks,c);
    }
    function sparks(x,y,z,col,n,speed=1){
      for(let i=0;i<n&&debris.length<520;i++){
        const rnd=Math.random;
        debris.push({x,y,z,vx:(rnd()-.5)*6*speed,vy:rnd()*5*speed,vz:(rnd()-.5)*7*speed,life:.14+rnd()*.36,col,size:.06+rnd()*.14});
      }
    }
    let shake=0,shock=0,flashed=[];
    function effects(e,b){
      switch(e.type){
        case 'hit':sparks(e.x,e.y,e.z,e.crit?0xff4f17:0xfff581,3);break;
        case 'kill':sparks(e.x,.74,e.z,0xff642b,8);break;
        case 'gate':sparks(b.x,.15,.1,0x45faff,44,1.6);break;
        case 'hurt':shake=.115;sparks(b.x,.49,0,0xff1637,22,1.28);break;
        case 'smash':shake=.18;shock=.24;flashed=e.lanes;
          for(const i of flashed)for(let j=0;j<7;j++)sparks(centers[i],0,3-j*2,0xff9e2e,9,1.65);break;
        case 'win':shake=.23;sparks(b.boss.x,2,b.boss.z,0xffce1a,145,2.1);break;
        case 'burst':sparks(b.x,.5,0,0xffee48,58,1.58);break;
        case 'arc':lasers.push({...e,life:.13});break;
      }
    }
    const demoEnemies=Array.from({length:82},(_,i)=>({x:(i%10-4.5)*.97+Math.sin(i*9.34)*.19,z:-13-Math.floor(i/10)*1.02-Math.cos(i*.78)*.55,kind:i%15===0?'tank':'grunt',phase:1.29*i,hit:0}));
    const demoBoss={x:.2,z:-22,hit:0,phase:0,windup:0,variant:0};
    function render(t,dt,b,type='game',chapter=0){
      if(mode!==type||w!==innerWidth||h!==innerHeight)resize(type);
      const intro=type!=='game',compact=w/h<1.12;
      camera.position.set(camX+shake*(Math.random()-.5),baseY+shake*(Math.random()-.5),baseZ);
      camera.lookAt(0,0,lookZ);camera.updateMatrixWorld();
      shake=Math.max(0,shake-dt*.63);shock=Math.max(0,shock-dt);
      const count=intro?23:b.n,px=intro?-.35:b.x,allies=[];
      gateCount=streaks.count=bits.count=marker.count=0;
      for(let i=0;i<count;i++){
        const a=formation(count,px,i);
        if(intro&&compact)a.z-=2.65;
        allies.push(a);
        ghost.rotation.set(-Math.PI/2,0,0);ghost.scale.setScalar(.96*a.scale);
        ghost.position.set(a.x,.055,a.z);put(marker,!intro&&b.burst>0?0xffef43:0x52fbe3);
      }
      scene.background.set(light[chapter][0]);scene.fog.color.copy(scene.background);
      sky.color.set(light[chapter][1]);sun.color.set(light[chapter][2]);
      world.update(t,intro?t*1.28:b.travel,chapter);
      if(intro){
        demoBoss.variant=chapter%3;
        demoBoss.x=.45+.63*Math.sin(t*.94);demoBoss.windup=.2+.18*Math.sin(t*2.14);
        units.update(t,allies,demoEnemies,demoBoss);
        showGate(-4.25,-5.4,'5',false);showGate(4.25,-5.4,'x2',false);
        showGate(-4.25,-10.9,'1',false);showGate(4.25,-10.9,'-3',false);
        for(let i=0;i<35;i++){
          const a=allies[i%allies.length],k=(i*.618+t*1.775)%1;
          const z=a.z-.5+(-13-a.z)*k,x=(a.x+.21)*(1-k)+(Math.sin(i*3.6)*2.6)*k;
          streak(x,.85,z,Math.sin(i*3.6)*2.6,.87,-14,1.3,1.42,0xffb10d);
          streak(x,.875,z,Math.sin(i*3.6)*2.6,.87,-14,1.03,1.12,0xfffc66);
        }
        if(dt>0)sparks(Math.sin(t*7)*2,.66,-13,0xffef4c,4,1.35);
      } else {
        const remain=b.end-b.travel;
        const approaching=!b.boss&&remain<63?{x:0,z:-34-remain*.82,variant:b.id%3,phase:0,windup:0}:null;
        units.update(t,allies,b.enemies,b.mode==='win'?null:b.boss||approaching);
        for(const row of b.rows){
          const z=b.travel-row.at;
          if(z>0||z< -37)continue;
          row.parts.forEach((code,i)=>showGate(centers[i],z,code,lane(px)===i));
        }
        for(const token of b.bonus){
          const z=b.travel-token.at;
          if(z<=0&&z>=-36)showGate(centers[token.lane],z,token.code,lane(px)===token.lane);
        }
        for(const s of b.shots){
          const big=s.crit||b.burst>0;
          streak(s.x,s.y,s.z,s.tx,s.y,s.tz,big?1.98:1.28,big?1.85:1.22,big?0xff6a17:0xffb006);
          streak(s.x,s.y+.033,s.z,s.tx,s.y,s.tz,big?1.66:1.09,big?1.65:1.05,big?0xffffbd:0xffff46);
        }
      }
      for(let i=gateCount;i<gates.length;i++)gates[i].group.visible=false;
      hazards.forEach((o,i)=>{
        o.visible=!intro&&((shock>0&&flashed.includes(i))||!!b.boss?.lanes.includes(i));
        if(o.visible)o.material.opacity=shock>0?.86:.38+.19*Math.sin(t*22)+.11*b.boss.windup;
      });
      for(let j=lasers.length-1;j>=0;j--){
        const l=lasers[j];l.life-=dt;
        streak(l.x,.92,l.z,l.x*2-l.tx,.92,l.z*2-l.tz,Math.hypot(l.tx-l.x,l.tz-l.z),1.36,0x11ffff);
        if(l.life<0)lasers.splice(j,1);
      }
      for(let j=debris.length-1;j>=0;j--){
        const p=debris[j];p.life-=dt;p.vy-=dt*14;p.x+=p.vx*dt;p.z+=p.vz*dt;p.y+=p.vy*dt;
        if(p.y<0||p.life<=0){debris[j]=debris.at(-1);debris.pop();continue;}
        ghost.position.set(p.x,p.y,p.z);ghost.scale.setScalar(p.size*Math.min(1,p.life*6));
        ghost.rotation.set(p.life*9,p.y,p.x);put(bits,p.col);
      }
      for(const item of [streaks,bits,marker]){
        item.visible=!!item.count;item.instanceMatrix.needsUpdate=true;
        if(item.instanceColor)item.instanceColor.needsUpdate=true;
      }
      renderer.render(scene,camera);
    }
    function toScreen(x,y,z){
      v.set(x,y,z).project(camera);
      return {x:(v.x+1)*.5*w,y:(1-v.y)*.5*h};
    }
    return {render,effects,toScreen,clear(){debris.length=lasers.length=0;shock=shake=0;},reduce(){ if(rScale>0.65){rScale*=.81;resize(mode);} }};
  }
  window.buildView=buildView;
})();
