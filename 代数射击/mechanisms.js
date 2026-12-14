/* Canvas lettering and procedural geometry for the skyway. No downloaded art. */
(function (root) {
  'use strict';
  const T = root.THREE;
  const TAU = 2 * Math.PI, { sin, cos, abs, min, max, exp } = Math;
  const clamp = n => max(0, min(1, n));
  const amber = 0xffaa02, yellow = 0xffdc09, edge = 0xffed64, bronze = 0xa54b06, cream = 0xfffaeb;

  function paint(w, h, draw) {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    draw(canvas.getContext('2d'), w, h);
    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 4;
    return map;
  }
  function gradient(ctx, h, stops) {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    stops.forEach(([p,c]) => g.addColorStop(p, c));
    return g;
  }
  function ink(ctx, text, x, y, w, h, fill, stroke, heavy = false) {
    ctx.save();
    ctx.font = '1000 200px "Arial Black", "Arial", "Microsoft YaHei", "Cambria Math", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.lineJoin = 'round';
    const m = ctx.measureText(text);
    ctx.translate(x, y);
    ctx.scale(w / max(1, m.actualBoundingBoxLeft + m.actualBoundingBoxRight),
      h / max(1,m.actualBoundingBoxAscent + m.actualBoundingBoxDescent));
    const dx = (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2;
    const dy = (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
    ctx.strokeStyle = 'rgba(58,24,10,.48)';
    ctx.lineWidth = stroke + 1;
    ctx.strokeText(text, dx + 2, dy + 5);
    ctx.strokeStyle = '#100b14';
    ctx.lineWidth = stroke;
    ctx.strokeText(text, dx, dy);
    ctx.fillStyle = fill;
    if (heavy) {
      ctx.strokeStyle = fill;
      ctx.lineWidth = 4;
      ctx.strokeText(text, dx, dy);
    }
    ctx.fillText(text, dx, dy);
    ctx.restore();
  }
  const flagColors = {
    blue: ['#8cecfd','#22b0fc','#0978e4','#5664c1','#1d92ef','#89e9ff'],
    red:  ['#ffc18a','#ff7059','#ee3635','#bd3152','#f9563a','#ffb36c'],
    mint: ['#e7ffb1','#5ceaac','#17b99c','#058988','#32cf8f','#baffc6'],
    gold: ['#fff5a4','#ffc740','#f49608','#d96804','#ffa915','#ffdf62']
  };
  function flag(label,type) {
    return paint(512,256,(ctx,w,h)=>{
      const palette = flagColors[type] || flagColors.blue;
      ctx.fillStyle = gradient(ctx,h,[0,.08,.28,.62,.87,1].map((v,i)=>[v,palette[i]]));
      ctx.fillRect(0,0,w,h);
      // Broad folds in the dyed cloth and a thin rolled hem.
      ctx.fillStyle = '#ffffff12';
      ctx.fillRect(0,82,w,86);
      ctx.fillStyle = '#08136b21';
      ctx.beginPath();
      ctx.moveTo(w*.75,0); ctx.lineTo(w*.94,104); ctx.lineTo(w,h*.66);
      ctx.lineTo(w,h*.92); ctx.closePath(); ctx.fill();
      const shadows=ctx.createLinearGradient(0,0,w,0);
      shadows.addColorStop(0,'#00144f80'); shadows.addColorStop(.055,'#00144f00');
      shadows.addColorStop(.93,'#00144f00'); shadows.addColorStop(1,'#00144f75');
      ctx.fillStyle=shadows;ctx.fillRect(0,0,w,h);
      ctx.fillStyle='#ffffff66';ctx.fillRect(0,2,w,3);ctx.fillRect(0,h-5,w,2);
      const length = Array.from(label).reduce((sum,c)=>sum+(/[\u3400-\u9fff]/.test(c)?1.42:.96),0);
      if (label==='+1') {
        const glyph = new Path2D('M140 108 H183 V66 H225 V108 H267 V149 H225 V192 H183 V149 H140 Z M301 37 L377 24 V213 H332 V70 L301 73 Z');
        ctx.strokeStyle='#0e0c18';ctx.lineWidth=17;ctx.lineJoin='round';ctx.stroke(glyph);
        ctx.fillStyle='#fffdfb';ctx.fill(glyph);
      } else {
        ink(ctx,label,w/2,h*.48,min(w*.84,w*.267*length),min(h*.725,h*2.73/length),'#fffdfb',18);
      }
    });
  }
  function prize(label) {
    return paint(512,256,(ctx,w,h)=>{
      ctx.fillStyle=gradient(ctx,h,[[0,'#ffd51a'],[.5,'#ffeb27'],[1,'#ffcf20']]);
      ctx.fillRect(0,0,w,h);
      ctx.fillStyle=gradient(ctx,h,[[0,'#96340077'],[.085,'#b24c0000'],[.92,'#ffffff00'],[1,'#ffffdbcf']]);
      ctx.fillRect(0,0,w,h);
      const tint=ctx.createLinearGradient(0,-85,0,80);
      tint.addColorStop(0,'#fff9da'); tint.addColorStop(.58,'#fffdf3'); tint.addColorStop(1,'#f2d5b8');
      ink(ctx,label,w*.5,h*.49,min(w*.86,134*label.length),h*.67,tint,19,true);
    });
  }
  function digits() {
    // One static atlas covers every value, so a hit only changes four UVs per
    // digit. No canvas upload or new texture on the animation path.
    return paint(1024,512,ctx=>{
      for (let i=0; i<10; ++i) {
        const mid=(i%5+.5)*204.8;
        ink(ctx,String(i),mid,Math.floor(i/5)*256+122,i===1?96:143,181,'#fffef9',35,true);
      }
    });
  }
  function basic(map,opts) {
    return new T.MeshBasicMaterial({map,toneMapped:false,...opts});
  }
  function shadowMap(feet) {
    return paint(256,96,(c,w,h)=>{
      c.fillStyle = '#29172eb8';
      if (feet) {
        c.filter='blur(4px)';
        c.fillStyle='#25122c42';
        c.beginPath(); c.moveTo(23,70); c.lineTo(229,70);
        c.lineTo(247,12); c.lineTo(43,12); c.fill();
        c.fillStyle='#32161fb3'; c.filter='blur(3px)';
        for (const x of [23,229]) {
          c.beginPath();c.ellipse(x,67,13,10,0,0,TAU);c.fill();
        }
      } else {
        c.filter='blur(7px)';
        c.fillRect(18,16,w-36,h-32);
      }
    });
  }

  // Each solid is built from bevel profiles. The whole pedestal, outer case,
  // or pair of cogwheels is submitted as a single vertex-coloured mesh.
  class Shape {
    constructor(){ this.xyz=[];this.rgb=[]; }
    tri(a,b,c,color){
      this.xyz.push(...a,...b,...c);
      const r=(color>>16)/255,g=(color>>8&255)/255,k=(color&255)/255;
      this.rgb.push(r,g,k,r,g,k,r,g,k);
    }
    solid(rows, profile, cap=true) {
      let last;
      for(let j=0;j<rows.length;j++) {
        const row=rows[j], color=row.at(-1), ring=profile(...row);
        for(let i=0;i<ring.length;i++) {
          const k=(i+1)%ring.length;
          if(last){
            this.tri(last[i],last[k],ring[k],color);
            this.tri(ring[k],ring[i],last[i],color);
          }
          if(cap && (!j || j===rows.length-1) && i>0 && k>0)
            this.tri(ring[0],ring[i],ring[k],color);
        }
        last=ring;
      }
    }
    base(rows) { this.solid(rows,(y,w,d)=>rectangle(w,d,.085).map(([x,z])=>[x,y,z])); }
    case(rows) { this.solid(rows,(z,w,h)=>rectangle(w,h,.045).map(([x,y])=>[x,y,z])); }
    turn(rows,axis='y',n=40){
      this.solid(rows,(pos,r)=>Array.from({length:n},(_,i)=>{
        const x=r*cos(i*TAU/n), z=r*sin(i*TAU/n);
        return axis==='x' ? [pos,x,z] : [x,pos,z];
      }));
    }
    geometry(){
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(this.xyz,3));
      geo.setAttribute('albedo',new T.Float32BufferAttribute(this.rgb,3));
      geo.computeVertexNormals();
      return geo;
    }
  }
  function rectangle(w,h,r) {
    const x=w*.5, y=h*.5;
    return [[-x+r,-y],[x-r,-y],[x,-y+r],[x,y-r],[x-r,y],[-x+r,y],[-x,y-r],[-x,-y+r]];
  }
  function pedestal(){
    const b=new Shape();
    b.base([[.018,3.79,2.47,bronze],[.07,3.85,2.51,0x9b602c],[.105,3.85,2.51,cream],
      [.135,3.81,2.47,edge],[.73,3.58,2.22,yellow],[.8,3.48,2.12,cream],[.85,3.38,2.04,cream]]);
    b.turn([[.846,1.01,bronze],[.88,1.04,amber],[.94,1.04,yellow],[.985,.982,edge],
      [.986,.9,cream],[1.015,.87,bronze],[1.11,.87,amber],[1.14,.833,yellow],[1.15,.753,cream],
      [1.19,.724,bronze],[1.275,.724,yellow],[1.31,.686,edge],[1.33,.56,cream],
      [1.35,.47,bronze],[1.72,.47,amber],[1.76,.52,cream],[1.95,.55,amber]]);
    return b.geometry();
  }
  function caseGeometry(){
    const b=new Shape();
    b.case([[-.984,2.91,1.81,amber],[-.919,3.04,1.94,edge],
      [-.86,3.08,1.98,yellow],[.87,3.08,1.98,amber],[.942,3.04,1.94,edge],
      [.99,2.96,1.87,yellow],[1.003,2.91,1.83,cream],[1.003,2.72,1.61,amber],
      [.945,2.64,1.55,bronze],[.887,2.58,1.49,0xce7203],[.86,2.55,1.46,0xa45109]]);
    return b.geometry();
  }
  function gears(){
    const b=new Shape();
    for(const dir of [-1,1]){
      // Narrow root fillets and sloped tooth flanks hold a bright rim light.
      const profile=[];
      for (let j=0;j<8;j++){
        for(const [offset,r] of [[-.5,.878],[-.255,.878],[-.169,1.165],[-.135,1.195],[.135,1.195],[.169,1.165],[.255,.878]])
          profile.push([(j+offset)*TAU/8,r]);
      }
      b.solid([[1.39,.91,bronze],[1.47,.98,0xffc51d],[1.505,1,edge],[1.825,1,amber],
        [1.87,.978,yellow],[1.885,.955,0xe3a101]],(depth,scale)=>
        profile.map(([angle,r])=>[dir*depth,r*scale*cos(angle),r*scale*sin(angle)]));
      b.turn([[1.876,.62,0xa55c01],[1.908,.61,0xb36400],[1.931,.571,0xffe65b],
        [1.967,.548,cream],[1.992,.512,0xfff49b],[1.996,.427,edge],[1.977,.389,cream],
        [1.916,.351,0xbd6b0a],[1.903,.347,0xd68a01]].map(([x,r,c])=>[dir*x,r,c]),'x');
    }
    return b.geometry();
  }

  // Reflect broad sky and horizon strips off the bevelled gold. This keeps
  // the rim visible in a foggy scene without an HDR environment texture.
  function metal() {
    return new T.ShaderMaterial({
      side:T.DoubleSide, fog:true, uniforms:T.UniformsUtils.clone(T.UniformsLib.fog),
      vertexShader:`
        #include <common>
        #include <fog_pars_vertex>
        attribute vec3 albedo;
        varying vec3 vTint, vN, vEye, vLocal;
        void main(){
          vec4 mvPosition=modelViewMatrix*vec4(position,1.);
          vTint=albedo;
          vN=normalMatrix*normal;
          vEye=-mvPosition.xyz;
          vLocal=position;
          gl_Position=projectionMatrix*mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader:`
        #include <common>
        #include <fog_pars_fragment>
        varying vec3 vTint, vN, vEye, vLocal;
        void main(){
          vec3 n=normalize(vN)*(gl_FrontFacing?1.:-1.);
          vec3 ray=reflect(-normalize(vEye),n);
          float sky=smoothstep(.30,.68,ray.y);
          float facing=max(dot(n,normalize(vec3(-.50,.61,.75))),0.);
          float line=ray.y+.135*ray.x+.065*vLocal.y;
          float gleam=1.-smoothstep(.015,.125,abs(line-.21));
          float band=.5+.5*sin(4.0*line+vLocal.z*.78);
          vec3 gold=vTint*(.76+.19*facing+.11*band+.08*sky);
          gold+=vec3(.095,.061,.006)*facing;
          gold=mix(gold,vec3(1.,.988,.902),sky*.78+gleam*.29);
          gold+=vec3(.16,.14,.07)*pow(max(0.,dot(ray,normalize(vec3(-.5,.57,.74)))),12.);
          gl_FragColor=vec4(pow(clamp(gold,0.,1.),vec3(2.2)),1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          #include <fog_fragment>
        }`
    });
  }
  function rods(){
    const pos=[],colors=[];
    // Amber-varnished round posts. A thin bright line follows the lit side.
    const profile=[[0,.075,1],[.021,.09,1],[1.432,.09,1],[1.46,.079,1.1]];
    const sides=16;
    const point=(i,row)=>{
      const [y,r,scale]=profile[row],a=i*TAU/sides;
      const lit=clamp(.38+cos(a+1.15)*.58);
      const highlight=Math.pow(max(0,cos(a+1.15)),18);
      pos.push(sin(a)*r,y,cos(a)*r);
      colors.push((.28+.56*lit+.16*highlight)*scale,(.086+.186*lit+.145*highlight)*scale,
        (.012+.019*lit+.082*highlight)*scale);
    };
    for(let i=0;i<sides;i++) {
      for(let j=1;j<profile.length;j++){
        point(i,j-1);point(i+1,j-1);point(i+1,j);
        point(i+1,j);point(i,j);point(i,j-1);
      }
      point(i,3);point(i+1,3);
      pos.push(0,1.46,0);colors.push(.88,.45,.092);
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    return geo;
  }
  function flags(scene){
    const capacity=72, labels=new Map(), mat=new T.Matrix4();
    const cloth=new T.PlaneGeometry(1,1,14,5);
    const xyz=cloth.getAttribute('position');
    for(let i=0;i<xyz.count;i++){
      const x=xyz.getX(i), y=xyz.getY(i);
      xyz.setZ(i,.06*sin(Math.PI*(x+.5))*(1.12+sin(6*y))-.064*y);
      xyz.setY(i,y-.015*cos(Math.PI*x));
    }
    function pool(geo,material,count) {
      const obj = new T.InstancedMesh(geo,material,count);
      obj.count=0;obj.frustumCulled=false;
      obj.instanceMatrix.setUsage(T.DynamicDrawUsage);
      scene.add(obj);
      return obj;
    }
    const poles=pool(rods(),new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),capacity*2);
    const ground=new T.PlaneGeometry(1,1);ground.rotateX(-Math.PI/2);
    const shades=pool(ground,basic(shadowMap(true),{transparent:true,depthWrite:false}),capacity);
    function add(mesh,x,y,z,w=1,h=1,d=1){
      mat.makeScale(w,h,d); mat.setPosition(x,y,z);
      mesh.setMatrixAt(mesh.count++,mat);
    }
    function submit(mesh){
      mesh.visible=mesh.count>0;
      if(mesh.visible)mesh.instanceMatrix.needsUpdate=true;
    }
    return (t,gates)=>{
      poles.count=shades.count=0;
      for (const mesh of labels.values()) mesh.count=0;
      for(let i=0;i<gates.length && i<capacity;i++){
        const {x,z,label,type='blue',width=2.75}=gates[i];
        const key=type+'|'+label;
        let mesh=labels.get(key);
        if(!mesh){
          mesh=pool(cloth,basic(flag(String(label),type),{side:T.DoubleSide}),capacity);
          labels.set(key,mesh);
        }
        const span=width-.174;
        add(mesh,x,.71+.01*sin(t*2.7+x+z*.27),z,span,1.29);
        add(poles,x-span*.5,0,z);add(poles,x+span*.5,0,z);
        add(shades,x,.014,z-.235,span*1.24,1,.98);
      }
      submit(poles);submit(shades);
      for(const [key,mesh] of labels) {
        submit(mesh);
        if(!mesh.count && labels.size>32) {
          scene.remove(mesh);mesh.dispose();mesh.material.map.dispose();mesh.material.dispose();labels.delete(key);
        }
      }
    };
  }

  function scoreboard(parent, material) {
    const geo=new T.BufferGeometry();
    const pos=new T.BufferAttribute(new Float32Array(8*4*3),3).setUsage(T.DynamicDrawUsage);
    const uv=new T.BufferAttribute(new Float32Array(8*4*2),2).setUsage(T.DynamicDrawUsage);
    const indices=[];
    for(let i=0;i<32;i+=4) indices.push(i,i+1,i+2,i,i+2,i+3);
    geo.setIndex(indices);geo.setAttribute('position',pos);geo.setAttribute('uv',uv);
    const mesh=new T.Mesh(geo,material);
    mesh.rotation.x=-.48;mesh.position.set(0,.848,1.38);
    mesh.renderOrder=3;mesh.frustumCulled=false;
    parent.add(mesh);
    let previous='';
    function set(n,kick) {
      const value=String(min(99999999,max(0,Math.ceil(n))));
      mesh.scale.setScalar(1+kick*.068);
      if(value===previous)return;
      previous=value;
      const count=value.length, step=min(.84,3.23/count);
      const w=step*.602, h=min(.72,step*.94);
      for (let i=0;i<count;i++){
        const digit=Number(value[i]), u=(digit%5)/5,v=digit>=5 ? 0:.5;
        const center=(i+.5-count/2)*step, a=i*4;
        pos.setXYZ(a,center-w,-h,0);pos.setXYZ(a+1,center+w,-h,0);
        pos.setXYZ(a+2,center+w,h,0);pos.setXYZ(a+3,center-w,h,0);
        uv.setXY(a,u,v);uv.setXY(a+1,u+.2,v);
        uv.setXY(a+2,u+.2,v+.5);uv.setXY(a+3,u,v+.5);
      }
      pos.needsUpdate=uv.needsUpdate=true;
      geo.setDrawRange(0,count*6);
    }
    return { mesh,set };
  }
  function radiance(c,w,h) {
    const halo=c.createRadialGradient(w*.5,h*.5,0,w*.5,h*.5,w*.5);
    halo.addColorStop(0,'#ffffeb');halo.addColorStop(.14,'#ffed77cc');
    halo.addColorStop(.54,'#ffbc1940');halo.addColorStop(1,'#ffb40000');
    c.fillStyle=halo;c.fillRect(0,0,w,h);
  }
  function add(parent,geo,material,x=0,y=0,z=0){
    const node=new T.Mesh(geo,material);node.position.set(x,y,z);parent.add(node);
    return node;
  }
  function machine(scene,shared){
    const base=new T.Group(), head=new T.Group(); scene.add(base);base.add(head);
    add(base,shared.base,shared.gold);
    const shadow=add(base,shared.ground,shared.shadow,.13,.022,-.11);
    shadow.rotation.x=-Math.PI/2;
    add(head,shared.body,shared.gold);
    const gears=add(head,shared.gears,shared.gold);
    const sign=add(head,shared.panel,shared.gold,0,0,.902);
    const score=scoreboard(base,shared.digits);
    const glow=new T.Sprite(shared.glow);base.add(glow);
    const halo=add(base,shared.ring,shared.sheen,0,1.455,0);
    halo.rotation.x=-Math.PI/2;
    const sparkles=new T.InstancedMesh(shared.star,shared.sheen,20);
    sparkles.frustumCulled=false; base.add(sparkles);
    const tmp=new T.Object3D();
    const state={base,active:false,used:false};
    let turned=0,recoil=0,oldHealth=0,openedAt=null,previousHit=0,prevTime=0;
    state.move=(t,target)=>{
      const {x,z,label='+99',open=false,hp=0}=target;
      const hit=clamp(target.hit||0),dt=min(.1,max(0,t-prevTime));
      if(!state.active || prevTime>t || hp>oldHealth+1 || (!open && openedAt!==null)){
        openedAt=null;recoil=0;turned=0;previousHit=0;
      } else if(hp<oldHealth || hit>previousHit+.125) {
        recoil=1;
      }
      prevTime=t;oldHealth=hp;previousHit=hit;
      state.used=state.active=base.visible=true;
      base.position.set(x,0,z);
      const name=String(label);
      if (!shared.labels.has(name)) shared.labels.set(name,basic(prize(name)));
      sign.material=shared.labels.get(name);
      if(open && openedAt===null) openedAt=t;
      const age=open ? max(0,t-openedAt):0;
      const vanish=open?clamp((age-.32)*3.25):0;
      base.scale.setScalar(1-vanish);
      base.position.y=vanish*2.5;
      base.visible=vanish<1;
      const lift=1-exp(-age*4.2);
      recoil*=exp(-dt*13);
      const kick=max(recoil,hit*.68);
      head.position.set(0,2.94+.032*sin(t*2.6)+kick*.06+lift*(1.22+.155*sin(age*4)),-.08-kick*.08);
      head.rotation.set(-.205+kick*.03,.778-lift*.72+sin(2.5*age)*lift*.13,-.089+sin(t*44)*kick*.026,'YXZ');
      head.scale.setScalar(1.07+lift*.14+sin(9*age)*exp(-age*3)*.13);
      turned+=dt*(.115+kick*1.6+lift*3);
      gears.rotation.x=turned+.24;
      score.mesh.visible=!open;
      if(!open)score.set(hp,recoil);
      const shine=max(kick,lift);
      glow.visible=sparkles.visible=shine>.018;
      halo.visible=!!open;
      if(open){
        halo.position.y=1.28+(age*1.85%1)*1.42;
        halo.scale.setScalar(.71+lift*.55+sin(7.5*age)*.18);
      }
      if(glow.visible){
        glow.position.set(0,open?1.85:1.51,open ? .14:1.08);
        glow.scale.setScalar(open?4.8:1.45*shine);
        for(let k=0;k<20;k++){
          const angle=k*2.4, f=(t*(open?1.25:3.7)+k*.353)%1;
          const r=open?1.87+.25*sin(angle):f*1.95;
          tmp.position.set(r*cos(angle),open?1+f*3.2:.79+f*(1.25+sin(angle)),open?r*sin(angle):1.4+.42*cos(k*6.9));
          tmp.rotation.z=open ? .24*sin(t*2+k):-.75*cos(angle);
          const scale=(.55+.47*sin(k*1.26))*shine*sin(f*Math.PI);
          tmp.scale.set(.073*scale,(open ? .22:.155)*scale,.064*scale);
          tmp.updateMatrix();
          sparkles.setMatrixAt(k,tmp.matrix);
        }
        sparkles.instanceMatrix.needsUpdate=true;
      }
    };
    return state;
  }
  root.createMechanisms=function createMechanisms(scene) {
    const updateFlags=flags(scene);
    const shared={
      gold:metal(), base:pedestal(), body:caseGeometry(), gears:gears(),
      panel:new T.PlaneGeometry(2.602,1.51), labels:new Map(),
      digits:basic(digits(),{transparent:true,depthWrite:false,alphaTest:.02}),
      ground:new T.PlaneGeometry(4.86,3.25),
      shadow:basic(shadowMap(false),{transparent:true,depthWrite:false}),
      glow:new T.SpriteMaterial({map:paint(128,128,radiance),transparent:true,blending:T.AdditiveBlending,depthWrite:false}),
      sheen:new T.MeshBasicMaterial({color:0xffee76,side:T.DoubleSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending}),
      star:new T.OctahedronGeometry(1),ring:new T.TorusGeometry(1,.052,6,48)
    };
    const slots=[];
    return {
      update(t,gates=[],targets=[]){
        updateFlags(t,gates);
        for(const s of slots)s.used=false;
        for(const target of targets) {
          // The caller may hand us new records every frame or remove a target.
          // Select the nearest machine in its lane to preserve its opening time.
          let slot, distance=5;
          for(const s of slots) if(s.active && !s.used){
            const d=abs(s.base.position.x-target.x)*4+abs(s.base.position.z-target.z);
            if(d<distance){slot=s;distance=d;}
          }
          if(!slot){
            slot=slots.find(s=>!s.used && !s.active);
            if(!slot && slots.length<3){slot=machine(scene,shared);slots.push(slot);}
            if(!slot) slot=slots.find(s=>!s.used);
            if(!slot)break;
            slot.active=false;
          }
          slot.move(t,target);
        }
        for(const s of slots)if(!s.used)s.base.visible=s.active=false;
      }
    };
  };
})(window);
