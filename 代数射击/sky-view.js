/* Real-time bridge, formation, gate and effect passes. The title scene uses the same assets. */
(() => {
  'use strict';
  const T=window.THREE,{clamp,position,Run}=SkyRun;
  function tableau(){
    const b=new Run(0);
    b.targets[0].z=-8.96;
    b.n=30;
    for(let j=1;j<=4;j++)b.gates.push({...b.gates[0],z:-1.2+j*1.34});
    for(const e of b.enemies)e.z+=4.55;
    b.fallen=Array.from({length:42},(_,i)=>({
      x:(i%8-3.5)*.59+Math.sin(2.73*i)*.14,z:-11.65+Math.floor(i/8)*.79-.08*(i%8),
      age:.06+Math.floor(i/8)*.11+.11*Math.abs(Math.sin(2.2*i)),phase:1.38*i
    }));
    return b;
  }
  window.createSkyView=canvas=>{
    const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
    const scene=new T.Scene(),camera=new T.PerspectiveCamera(44,1,.12,165);
    scene.background=new T.Color(0xbec9d5);scene.fog=new T.Fog(0xbec9d5,34,99);
    const sun=new T.DirectionalLight(0xfff1db,2.15),sky=new T.HemisphereLight(0xfffcf6,0xb7b0ae,1.72);
    sun.position.set(-10,17,9);scene.add(sun,sky);
    const world=createSkyway(scene),legion=createLegion(scene),machines=createMechanisms(scene);
    const demo=tableau(),allies=[],smoke=[],doll=new T.Object3D(),up=new T.Vector3(0,1,0);
    const v=new T.Vector3(),rgb=new T.Color();
    let w,h,mode,baseY,baseZ,camX,lookZ,follow,shake=0,quality=1,frames=0,budget=0,zone=-1;
    function toScreen(x,y,z){
      v.set(x,y,z).project(camera);return {x:(1+v.x)*w*.5,y:(1-v.y)*h*.5};
    }
    function resolution(){
      renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2,Math.sqrt(2200000/(w*h)))*quality);
      renderer.setSize(w,h,false);
    }
    function resize(type,b){
      w=innerWidth;h=innerHeight;mode=type;resolution();
      const aspect=w/h,menu=type==='intro',compact=aspect<=1.1,poster=type==='poster';
      camera.clearViewOffset();camera.aspect=aspect;camera.zoom=1;
      camera.fov=compact?57:44;
      const dist=Math.max(compact?16.45:16.35,(compact?7.35:7.02)/(aspect*Math.tan(camera.fov*Math.PI/360)));
      baseY=dist*.723;baseZ=dist*.694;
      lookZ=-dist*(compact?.47:.453);
      follow=clamp((aspect-.95)*.92,0,.84);
      camX=b.x*follow;
      if(!compact){
        const shift=menu?.195:poster?.061:Math.min(.056,(aspect-1.1)*.085);
        camera.setViewOffset(w,h,-w*shift,menu?h*.013:0,w,h);
      }else if(menu){
        const top=document.querySelector('.wordmark').getBoundingClientRect().bottom+8;
        const low=document.getElementById('actions').getBoundingClientRect().top-6;
        camera.position.set(camX,baseY,baseZ);camera.lookAt(camX*.82,0,lookZ);
        camera.updateProjectionMatrix();camera.updateMatrixWorld();
        const ymax=toScreen(0,0,2).y,ymin=toScreen(0,4.15,-24).y;
        camera.zoom=clamp((low-top)/(ymax-ymin),.61,1.05);
        const offset=h/2+(ymax+ymin-h)*.5*camera.zoom-(low+top)/2;
        camera.setViewOffset(w,h,0,offset,w,h);
      }else if(compact){
        camera.setViewOffset(w,h,0,-Math.max(0,.66-aspect)*.23*h,w,h);
      }
      camera.updateProjectionMatrix();
    }
    function instances(geometry,n,params={}){
      const m=new T.InstancedMesh(geometry,new T.MeshBasicMaterial({toneMapped:false,...params}),n);
      m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);
      scene.add(m);return m;
    }
    const core=instances(new T.CylinderGeometry(.072,.012,1,6),860);
    const aura=instances(new T.CylinderGeometry(.14,.022,1,6),860,{
      transparent:true,opacity:.27,depthWrite:false,blending:T.AdditiveBlending});
    const caps=instances(new T.SphereGeometry(.079,6,4),860);
    const chips=instances(new T.OctahedronGeometry(1),700);
    const glow=instances(new T.SphereGeometry(1,7,5),64,{
      transparent:true,opacity:.32,depthWrite:false,blending:T.AdditiveBlending});
    function put(m,color){
      if(m.count>=m.instanceMatrix.count)return;
      doll.updateMatrix();m.setMatrixAt(m.count,doll.matrix);m.setColorAt(m.count++,rgb.set(color));
    }
    const fx=[core,aura,caps,chips,glow];
    function bolt(x,y,z,dx,dy,dz,speed,hot){
      v.set(dx,dy,dz).normalize();
      const len=speed*(hot?1.55:1.21),r=hot?1.15:.88;
      doll.quaternion.setFromUnitVectors(up,v);
      doll.position.set(x,y,z);doll.scale.setScalar(r);
      put(caps,hot?0xf8ffff:0xfff9aa);
      doll.position.addScaledVector(v,-len*.5);
      doll.scale.set(r,len,r);
      put(core,hot?0x86ffff:0xffed70);put(aura,hot?0x3acfff:0xffb20c);
    }
    function dust(x,y,z,size,color){
      doll.position.set(x,y,z);doll.scale.set(size,size*3.5,size);put(chips,color);
    }
    function spray(x,y,z,n,power,color){
      for(let i=0;i<n&&smoke.length<520;i++){
        const f=(Math.random()+.3)*power;
        smoke.push({x,y,z,vx:f*(Math.random()-.5)*2,vy:(Math.random()-.08)*f*1.6,
          vz:f*(Math.random()-.5)*2,life:.17+Math.random()*.34,color,size:.016+Math.random()*.062});
      }
    }
    function effects(e,b){
      if(e.type==='impact'){
        spray(e.x,e.y,e.z,5,4,0xffeb36);
      }else if(e.type==='unseal'){
        shake=.14;spray(e.x,1,e.z,130,8,0xffd534);
      }else if(e.type==='kill')spray(e.x,.8,e.z,3,2.6,0xfff5dd);
      else if(e.type==='hurt')shake=Math.max(shake,e.loss>4?.18:.059);
      else if(e.type==='slam'){
        for(const i of e.blocked)for(let j=0;j<18;j++){
          spray((i-1)*4.3+(Math.random()-.5)*3.6,.3,2-j,6,7,0xff5823);
        }
      }else if(e.type==='burst'||e.type==='gate'&&e.label!=='+1'){
        spray(b.x,.2,0,40,5,e.type==='burst'?0x66ffff:0xcaff7c);
      }else if(e.type==='win')spray(b.boss.x,2.7,b.boss.z,280,10,0xffca29);
    }
    const hazard=Array.from({length:3},(_,i)=>{
      const group=new T.Group(),mat=new T.MeshBasicMaterial({color:0xff2818,transparent:true,opacity:.37,depthWrite:false});
      const cover=new T.Mesh(new T.PlaneGeometry(4.24,24),mat);cover.rotation.x=-Math.PI/2;
      group.add(cover);group.position.set((i-1)*4.3,.044,-8);
      const border=new T.MeshBasicMaterial({color:0xffd474});
      for(const side of [-1,1]){
        const line=new T.Mesh(new T.BoxGeometry(.065,.025,24),border);
        line.position.x=side*2.07;group.add(line);
        for(let j=0;j<6;j++){
          const edge=new T.Mesh(new T.BoxGeometry(1.73,.03,.148),border);
          edge.rotation.y=side*.49;edge.position.set(.75*side,.018,-9+3.8*j);group.add(edge);
        }
      }
      scene.add(group);return {group,mat};
    });
    function trails(t,dt,b,preview){
      for(const m of fx)m.count=0;
      if(preview){
        for(let i=0;i<34;i++){
          const a=allies[(i*7)%b.n],p=(t*2.1+i*.4127)%1,tx=a.x*.75-1.05+Math.cos(i*3.63)*.45;
          const ax=a.x+.23,az=a.z-.8,dx=tx-ax,dz=-7.8-az;
          bolt(ax+dx*p,1.28-.48*p,az+dz*p,dx,-.48,dz,.87+.22*Math.sin(i),false);
        }
      }else{
        let j=0;
        for(const s of b.shots){
          const dx=s.tx-s.x,dy=s.ty-s.y,dz=s.tz-s.z;
          bolt(s.x,s.y,s.z,dx,dy,dz,.96+.17*Math.cos(j),b.burst>0);
          if(s.target&&b.shots.length<75){
            bolt(s.x+.22,s.y+.09,s.z+.38,dx-.23,dy,dz,.86,b.burst>0);
            if(b.n<54)bolt(s.x-.32,s.y-.06,s.z-.52,dx+.32,dy,dz,.8,b.burst>0);
          }
          j++;
        }
      }
      for(const target of b.targets){
        if(target.open||(!preview&&target.hit<.29))continue;
        const z=target.z+1.2;
        for(let i=0;i<56;i++){
          const f=(i*.317+t*3.8)%1;
          doll.rotation.set(f*5,i*.37,i*2.23);
          dust(target.x+Math.cos(i*2.45)*(.85+1.23*f),.24+f*(1.5+Math.sin(i*1.2)),z+f*.82,.052*(1-.67*f),i%3?0xffff79:0xffd500);
        }
        doll.position.set(target.x,.62,z);doll.scale.set(1.85,.37,.45);put(glow,0xffc012);
      }
      for(let i=smoke.length-1;i>=0;i--){
        const p=smoke[i];p.life-=dt;
        if(p.life<=0){smoke[i]=smoke[smoke.length-1];smoke.pop();continue;}
        p.x+=p.vx*dt;p.z+=p.vz*dt;p.y+=p.vy*dt;p.vy-=dt*15;
        doll.rotation.set(p.vz,0,-p.vx);dust(p.x,p.y,p.z,p.size*Math.min(1,p.life*4),p.color);
      }
      for(const m of fx){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;}
      for(const [i,{group,mat}] of hazard.entries()){
        group.visible=!!b.hazard?.blocked.includes(i);
        if(group.visible)mat.opacity=.36+.14*Math.sin(t*22)+.1*(1-b.hazard.ttl/b.hazard.max);
      }
    }

    const palettes=[[0xfff1db,0xfffcf6,0xbec9d5],[0xffdaa3,0xffe9d1,0xe8b6a0],[0xe3f5ff,0xe0efff,0xb0d3ef],[0xffdbcf,0xe8ddff,0x736a91]];
    function render(t,dt,run,type='game'){
      const b=run||demo,preview=!run;
      if(type!==mode||w!==innerWidth||h!==innerHeight)resize(type,b);
      if(dt>0&&type!=='poster'){
        budget+=Math.min(.15,dt);frames++;
        if(frames>=55){
          const next=clamp(quality+(budget>2.28?-.13:budget<1.05?.06:0),.69,1);
          if(next!==quality){quality=next;resolution();}
          frames=budget=0;
        }
      }
      shake=Math.max(0,shake-dt*.87);
      camX+=(b.x*follow-camX)*(1-Math.exp(-dt*5.7));
      camera.position.set(camX+Math.sin(t*125)*shake,baseY+shake*Math.cos(t*97),baseZ);
      camera.lookAt(camX*.82,0,lookZ);
      if(zone!==b.stage.chapter){
        zone=b.stage.chapter;
        const [a,d,c]=palettes[zone];sun.color.set(a);sky.color.set(d);scene.fog.color.set(c);scene.background.set(c);
      }
      world.update(t,preview?0:b.travel,zone);
      allies.length=b.n;
      for(let i=0;i<b.n;i++)allies[i]=position(b.n,b.x,i);
      legion.update(t,allies,b.enemies,b.boss?.hp>0?b.boss:null,b.fallen);
      machines.update(t,b.gates,b.targets);
      trails(t,dt,b,preview);
      renderer.render(scene,camera);
    }
    function clear(){
      smoke.length=0;shake=0;mode='';machines.update(0,[],[]);
    }
    return {render,clear,toScreen, effects,resize(){mode='';}};
  };
})();
