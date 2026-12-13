(function(){
  'use strict';
  const T=window.THREE, {centers,lane,clamp,formation}=Rush;
  const towerColors=[0xbd43ff,0x00e9ff,0xffa50e];
  const towerLight=[0xf5d2ff,0xd2ffff,0xfff99b];
  const previewTowers=[2,2,2];
  // Answer typography is independent of the answer key. Split only long labels,
  // preferring operators and punctuation over the interior of a formula.
  function makeSign(code){
    const canvas=document.createElement('canvas');
    canvas.width=512;canvas.height=288;
    const c=canvas.getContext('2d');
    c.beginPath(); c.roundRect(5,6,502,277,27); c.clip();
    const g=c.createLinearGradient(0,0,0,290);
    g.addColorStop(0,'#3dcafa');g.addColorStop(.17,'#1176ed');g.addColorStop(.96,'#10389e');
    c.fillStyle=g;c.fillRect(0,0,512,288);
    c.strokeStyle='#062454';c.lineWidth=24;c.stroke();
    c.strokeStyle='#74f5ff';c.lineWidth=10;c.stroke();
    c.save();c.translate(-45,-10);c.transform(1,0,-.5,1,0,0);
    c.fillStyle='#ffffff11';for(const x of [190,235,480]) c.fillRect(x,0,x===235?18:55,320);c.restore();
    c.fillStyle='#ffffff88';c.fillRect(28,19,456,6);
    const font=n=>'bold '+n+'px "Arial","Cambria Math","Segoe UI Symbol","Microsoft YaHei",sans-serif';
    c.font=font(100);
    const width=s=>c.measureText(s).width;
    const chars=Array.from(code);
    let lines=[code];
    if(width(code)>554) {
      let best=Infinity;
      for(let i=1;i<chars.length;i++) {
        const a=chars.slice(0,i).join('').trim(), b=chars.slice(i).join('').trim();
        const cut=/[，,、；; ]$/.test(a)||/^[+−=≅↦×∩∪]/.test(b);
        const score=Math.max(width(a),width(b)) + (cut ? 0 : 73) + (/^[⁰¹²³⁴⁵₁₂₃₄₅₆₇₈₉₀]/.test(b)?170:0);
        if(score<best){ lines=[a,b];best=score; }
      }
    }
    const size=Math.min(lines.length===2?102:189,44600/Math.max(...lines.map(width)));
    c.font=font(Math.floor(size));c.lineJoin='round';c.textAlign='center';
    lines.forEach((text,i)=>{
      const metrics=c.measureText(text);
      const y=146+(i-(lines.length-1)/2)*114+(metrics.actualBoundingBoxAscent-metrics.actualBoundingBoxDescent)*.5;
      c.strokeStyle='#06265e';c.lineWidth=size*.11;c.strokeText(text,256,y+size*.035,449);
      c.lineWidth=size*.024;c.strokeStyle='white';c.strokeText(text,256,y,449);
      c.fillStyle='white';c.fillText(text,256,y,449);
    });
    const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;
    return new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,depthTest:false});
  }
  function buildView(canvas){
    const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
    const scene=new T.Scene(),camera=new T.PerspectiveCamera(50,1,.16,155);
    scene.background=new T.Color(0xafe9fc);scene.fog=new T.Fog(0xafe9fc,30,98);
    const sky=new T.HemisphereLight(0xfffafa,0x91b5de,1.94);scene.add(sky);
    const light=[
      [0xa6e6ff,0xfffafa,0xfff1d9],[0xffba8c,0xffeadc,0xffcc99],
      [0xc9fbff,0xe8f6ff,0xd3faff],[0x312569,0xd5d5ff,0xffd5f5]
    ];
    const sun=new T.DirectionalLight(0xfff1d9,2.2);sun.position.set(-10,17,9);scene.add(sun);
    const world=createWorld(scene),units=createUnits(scene);
    let w=0,h=0,mode='',baseY=0,baseZ=0,camX=0,lookZ=0,rScale=1;
    function resize(type){
      w=innerWidth;h=innerHeight;mode=type;
      renderer.setPixelRatio(Math.min(devicePixelRatio,1.8,Math.sqrt(2350000/(w*h)))*rScale);
      renderer.setSize(w,h,false);camera.clearViewOffset(); camera.aspect=w/h;
      camera.zoom=1;
      const compact=w/h<=1.12;
      const menu=mode==='intro', poster=mode==='poster';
      const fov=compact?60:50;
      const dist=Math.max(menu||poster?14.95:(h<480?19.25:17.85),(menu?6.9:7.28)/(camera.aspect*Math.tan(fov*Math.PI/360)*.97));
      baseY=dist*.687; baseZ=dist*.727;
      lookZ=compact ? -dist*(menu&&camera.aspect>.6 ? .64 : .48) : (menu||poster?-7.65:-6.93);
      camX=menu&&!compact?2.8:poster?3.1:0;
      camera.fov=fov;
      // Leave the left of the widescreen title scene free for the main menu.
      if(menu&&!compact)camera.setViewOffset(w,h,-w*.168,0,w,h);
      if(poster)camera.setViewOffset(w,h,-w*.07,0,w,h);
      camera.updateProjectionMatrix();
      // Fit the entire formation between the title and route picker on shorter
      // phones. The two DOM measurements run only on a layout change.
      if(menu&&compact){
        const brand=document.querySelector('#menu .wordmark')?.getBoundingClientRect();
        const route=document.getElementById('route')?.getBoundingClientRect();
        if(brand?.height && route?.height) {
          camera.position.set(camX,baseY,baseZ);
          camera.lookAt(0,0,lookZ);camera.updateMatrixWorld();
          const top=toScreen(0,5.91,-22).y, bottom=toScreen(0,0,1.11).y;
          const room=route.top-brand.bottom-10;
          if(bottom>route.top-8||top<brand.bottom+2){
            camera.zoom=clamp(room/(bottom-top),.65,1);
            const pivot=(bottom+top)*.5;
            const offset=h*.5+(pivot-h*.5)*camera.zoom-(brand.bottom+route.top-6)*.5;
            camera.setViewOffset(w,h,0,offset,w,h);
            camera.updateProjectionMatrix();
          }
        }
      }
    }
    const cube=new T.BoxGeometry(1,1,1),plane=new T.PlaneGeometry(1,1);
    const cache=new Map(),gates=[],debris=[],lasers=[];
    const sign=code=>{
      if(!cache.has(code)) {
        if(cache.size>=40){
          const key=cache.keys().next().value, old=cache.get(key);
          old.map.dispose();old.dispose();cache.delete(key);
        }
        cache.set(code,makeSign(code));
      }
      const value=cache.get(code);
      cache.delete(code);cache.set(code,value);
      return value;
    };
    function mesh(group,geo,mat,x,y,z,sx,sy,sz){
      const obj=new T.Mesh(geo,mat);
      obj.position.set(x,y,z);obj.scale.set(sx,sy,sz);group.add(obj);return obj;
    }
    const shade=new T.MeshBasicMaterial({color:0x342952,transparent:true,opacity:.19,depthWrite:false});
    function gate(){
      const group=new T.Group();scene.add(group);
      const face=mesh(group,plane,sign('ℤ'),0,1.56,0,4.05,2.62,1);
      face.rotation.x=-.29;face.renderOrder=3;
      mesh(group,cube,shade,.28,.024,-.33,4,.022,1);
      return {group,face};
    }
    let gateCount=0;
    function showGate(x,z,code,hot){
      if(!gates[gateCount])gates.push(gate());
      const item=gates[gateCount++];
      item.group.visible=true;item.group.position.set(x,0,z);
      item.face.visible=z<-.66;
      item.face.scale.y=2.62*clamp((-z-.65)/1.9,0,1);
      item.face.position.y=.25+item.face.scale.y*.5;
      const glow=hot?0xffc21c:0x7affff;
      for(const side of [-1,1]){
        const u=x+side*1.985;
        block(u,1.47,z-.08,.172,2.9,.29,0x203851);
        block(u,2.9,z-.289,.225,.145,.48,glow);
        block(u,1.52,z+.158,.094,2.56,.096,glow,-.29);
        block(u,.179,z+.227,.284,.335,.617,0x224370);
      }
      block(x,.068,z+.29,3.9,.12,hot?.58:.19,glow);
      if(hot){
        block(x,2.908,z-.37,3.96,.132,.137,glow);
        for(const s of [-1,1]) block(x+s*.365,.073,z+1.04,.87,.11,.18,glow,0,-s*.49);
      }
      item.face.material=sign(code);
    }
    const hazards=centers.map(x=>{
      const mat=new T.MeshBasicMaterial({color:0xff1438,transparent:true,opacity:.4,depthWrite:false});
      const o=mesh(scene,plane,mat,x,.051,-4.52,4.22,16,1);o.rotation.x=-Math.PI/2;
      const edge=new T.MeshBasicMaterial({color:0xff2630});
      for(let k of [-1,1])mesh(o,cube,edge,k*.49,0,.015,.02,1,.01);
      return o;
    });
    const labels=centers.map(x=>{
      const obj=mesh(scene,plane,sign('0'),x,.83,-6.7,2.54,1.46,1);
      obj.rotation.x=-.58;obj.renderOrder=2;
      return obj;
    });
    function instanced(geo,count){
      const m=new T.InstancedMesh(geo,new T.MeshBasicMaterial({toneMapped:false}),count);
      m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.frustumCulled=false;scene.add(m);return m;
    }
    const streaks=instanced(new T.CylinderGeometry(.045,.105,1,6),550);
    const beams=instanced(new T.CylinderGeometry(.086,.086,1,6),360);
    const bits=instanced(cube,600),marker=instanced(new T.TorusGeometry(.39,.025,5,18),100);
    const blocks=instanced(cube,256);
    const ghost=new T.Object3D(),color=new T.Color(),up=new T.Vector3(0,1,0),v=new T.Vector3();
    function put(m,col){
      if(m.count>=m.instanceMatrix.count)return;
      ghost.updateMatrix();m.setMatrixAt(m.count,ghost.matrix);m.setColorAt(m.count++,color.set(col));
    }
    function block(x,y,z,w,h,d,c,rx=0,ry=0) {
      ghost.rotation.set(rx,ry,0);ghost.position.set(x,y,z);
      ghost.scale.set(w,h,d);put(blocks,c);
    }
    function streak(x,y,z,tx,ty,tz,len,width,c){
      v.set(tx-x,ty-y,tz-z).normalize();
      ghost.quaternion.setFromUnitVectors(up,v);ghost.position.set(x,y,z).addScaledVector(v,-len*.5);
      ghost.scale.set(width,len,width);put(streaks,c);
    }
    function ray(x,y,z,tx,ty,tz,width,col,glint) {
      v.set(tx-x,ty-y,tz-z);
      const distance=v.length();
      if(distance<.01)return;
      ghost.quaternion.setFromUnitVectors(up,v.normalize());
      ghost.position.set((tx+x)/2,(ty+y)/2,(tz+z)/2);
      ghost.scale.set(width,distance,width);put(beams,col);
      if(glint) {
        ghost.position.y+=.046*width;
        ghost.position.z+=.021*width;
        ghost.scale.set(width*.58,distance,width*.58);put(beams,glint);
      }
    }
    function sparks(x,y,z,col,n,speed=1){
      for(let i=0;i<n&&debris.length<520;i++){
        const rnd=Math.random;
        debris.push({x,y,z,vx:(rnd()-.5)*6*speed,vy:rnd()*5*speed,vz:(rnd()-.5)*7*speed,life:.14+rnd()*.36,col,size:.06+rnd()*.14});
      }
    }
    const towers=[0,1,2].map(()=>({x:0,z:0,scale:1,level:0,flash:0,build:0}));
    let shake=0,shock=0,flashed=[],pulse=0,zone=0;
    function effects(e,b){
      switch(e.type){
        case 'hit':sparks(e.x,e.y,e.z,e.crit?0xff4f17:0xfff581,3);break;
        case 'kill':sparks(e.x,.74,e.z,0xff642b,8);break;
        case 'gate':
          zone=b.rows[b.wave-1]?.zone||0;pulse=.56;
          sparks(b.x,.15,.1,[0x0affc4,0xffcf29,0xe798ff,0x68caff][zone],44,1.6);break;
        case 'hurt':shake=.115;sparks(b.x,.49,0,0xff1637,22,1.28);break;
        case 'smash':shake=.18;shock=.24;flashed=e.lanes;
          for(const i of flashed)for(let j=0;j<7;j++)sparks(centers[i],0,3-j*2,0xff9e2e,9,1.65);break;
        case 'win':shake=.23;sparks(b.boss.x,2,b.boss.z,0xffce1a,145,2.1);break;
        case 'burst':sparks(b.x,.5,0,0xffee48,58,1.58);break;
        case 'arc':lasers.push({...e,life:.13});break;
        case 'built':towers[e.i].build=.78;towers[e.i].flash=1;break;
        case 'tower':{
          const i=e.i;
          towers[i].flash=1;
          lasers.push({i,tx:e.x,tz:e.z,life:.23,ty:b.boss?2.48:.75});
          sparks(e.x,b.boss?2.3:.76,e.z,towerColors[i],9);
          break;
        }
      }
    }
    const demoEnemies=Array.from({length:63},(_,i)=>({x:(i%9-4)*1.04+Math.sin(i*9.34)*.19,z:-13.3-Math.floor(i/9)*1.02-Math.cos(i*.78)*.55,kind:i%14===0?'tank':i%5===0?'runner':'grunt',phase:1.29*i,hit:0}));
    const demoBoss={x:.2,z:-22,hit:0,phase:0,windup:0,variant:0};
    function render(t,dt,b,type='game',chapter=0){
      if(mode!==type||w!==innerWidth||h!==innerHeight)resize(type);
      const intro=type!=='game',compact=w/h<=1.12;
      camera.position.set(camX+shake*(Math.random()-.5),baseY+shake*(Math.random()-.5),baseZ);
      camera.lookAt(0,0,lookZ);camera.updateMatrixWorld();
      shake=Math.max(0,shake-dt*.63);shock=Math.max(0,shock-dt);
      const count=intro?19:b.n,px=intro?-.35:b.x,allies=[];
      gateCount=streaks.count=bits.count=marker.count=blocks.count=beams.count=0;
      pulse=Math.max(0,pulse-dt);
      for(let i=0;i<count;i++){
        const a=formation(count,px,i);
        if(intro)a.z-=compact?2.37:.62;
        allies.push(a);
        ghost.rotation.set(-Math.PI/2,0,0);ghost.scale.setScalar(.96*a.scale);
        ghost.position.set(a.x,.055,a.z);put(marker,!intro&&b.burst>0?0xffef43:0x52fbe3);
      }
      scene.background.set(light[chapter][0]);scene.fog.color.copy(scene.background);
      sky.color.set(light[chapter][1]);sun.color.set(light[chapter][2]);
      world.update(t,intro?t*1.28:b.travel,chapter,intro?6:b.modulus,
        intro?null:b.rows,pulse,zone);
      const levels=intro?previewTowers:b.towers;
      const back=allies.at(-1)?.z||0;
      const scale=intro ? 1.05 : (compact?1:.92);
      for(let i=0;i<3;i++){
        const a=towers[i], offset=i===0?-1:i===1?1:0;
        a.level=levels?.[i]||0;
        a.x=clamp(px*.81,-2.73,2.73)+offset*(intro?3.30:3.11);
        if(intro&&!compact)a.x+=.26;
        a.z=back+(offset?-.24:(intro?1.04:1.03));
        if(!intro) a.z=Math.min(a.z,2.79);
        a.flash=Math.max(0,a.flash-dt*4.6);
        if(a.build>.7 && dt>0)sparks(a.x,.65,a.z,towerColors[i],13,1.24);
        a.build=Math.max(0,a.build-dt);
        a.scale=scale*(1+.27*Math.sin(a.build*Math.PI/.78));
        if(a.build>0) {
          ghost.rotation.set(-Math.PI/2,0,0);ghost.scale.setScalar(2.2+(.78-a.build)*3);
          ghost.position.set(a.x,.128,a.z);put(marker,towerLight[i]);
        }
      }
      if(intro){
        demoBoss.variant=chapter%3;
        demoBoss.x=.45+.63*Math.sin(t*.94);demoBoss.windup=.2+.18*Math.sin(t*2.14);
        units.update(t,allies,demoEnemies,demoBoss,towers);
        showGate(-4.25,-6.1,'ℤ/6ℤ',false);showGate(4.25,-6.1,'𝔽₅',false);
        showGate(-4.25,-10.9,'x²+1',false);showGate(4.25,-10.9,'R/I',false);
        for(let i=0;i<26;i++){
          const a=allies[i%allies.length],k=(i*.618+t*1.775)%1;
          const z=a.z-.5+(-13-a.z)*k,x=(a.x+.21)*(1-k)+(Math.sin(i*3.6)*2.6)*k;
          streak(x,.85,z,Math.sin(i*3.6)*2.6,.87,-14,1.3,1.42,0xffb10d);
          streak(x,.875,z,Math.sin(i*3.6)*2.6,.87,-14,1.03,1.12,0xfffc66);
        }
        if(dt>0)sparks(Math.sin(t*7)*2,.66,-13,0xffef4c,4,1.35);
      } else {
        const remain=b.end-b.travel;
        const approaching=!b.boss&&remain<63?{x:0,z:-34-remain*.82,variant:b.id%3,phase:0,windup:0}:null;
        units.update(t,allies,b.enemies,b.mode==='win'?null:b.boss||approaching,towers);
        for(const row of b.rows){
          const z=b.travel-row.at;
          if(z>0||z< -37)continue;
          row.parts.forEach((code,i)=>showGate(centers[i],z,code,lane(px)===i));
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
        const tag=labels[i];
        tag.visible=!intro&&!!b.boss?.lanes.length&&b.boss.labels?.[i]!=null;
        if(tag.visible) tag.material=sign(String(b.boss.labels[i]));
      });
      for(let j=lasers.length-1;j>=0;j--){
        const l=lasers[j];l.life-=dt;
        if(l.i!=null){
          const a=towers[l.i],y=(1.61+.147*(a.level-1))*a.scale+.15;
          const width=(.98+a.level*.195)*Math.max(.15,l.life/.23);
          ray(a.x,y,a.z,l.tx,l.ty,l.tz,width,towerColors[l.i],towerLight[l.i]);
        } else ray(l.x,.92,l.z,l.tx,.92,l.tz,1.36,0x11ffff);
        if(l.life<0)lasers.splice(j,1);
      }
      for(let j=debris.length-1;j>=0;j--){
        const p=debris[j];p.life-=dt;p.vy-=dt*14;p.x+=p.vx*dt;p.z+=p.vz*dt;p.y+=p.vy*dt;
        if(p.y<0||p.life<=0){debris[j]=debris.at(-1);debris.pop();continue;}
        ghost.position.set(p.x,p.y,p.z);ghost.scale.setScalar(p.size*Math.min(1,p.life*6));
        ghost.rotation.set(p.life*9,p.y,p.x);put(bits,p.col);
      }
      for(const item of [streaks,bits,marker,blocks,beams]){
        item.visible=!!item.count;item.instanceMatrix.needsUpdate=true;
        if(item.instanceColor)item.instanceColor.needsUpdate=true;
      }
      renderer.render(scene,camera);
    }
    function toScreen(x,y,z){
      v.set(x,y,z).project(camera);
      return {x:(v.x+1)*.5*w,y:(1-v.y)*.5*h};
    }
    return {render,effects,toScreen,clear(){
      debris.length=lasers.length=0;shock=shake=pulse=0;
      for(const a of towers) a.build=a.flash=0;
    },reduce(){ if(rScale>0.65){rScale*=.81;resize(mode);} }};
  }
  window.buildView=buildView;
})();
