import * as T from 'three';

// Local section through the promenade: y=0 mean sea, +z seaward.
// All the castings, window lights, cut stone and slates are made here.
export function buildLittoral(root) {
  const buildings = new T.Group();
  buildings.name = 'Winter garden and Point Academy';
  root.add(buildings);
  const plain = new T.MeshStandardMaterial({ roughness: .79 });
  const iron = new T.MeshStandardMaterial({ roughness: .47, metalness: .37 });
  const lamp = new T.MeshBasicMaterial({ toneMapped: false });
  const panes = new T.MeshStandardMaterial({ roughness: .21, metalness: .15, side: T.DoubleSide, transparent: true, opacity: .62, depthWrite: false, forceSinglePass: true });
  const stone = new T.MeshStandardMaterial({ roughness: .94 });
  const roof = new T.MeshStandardMaterial({ roughness: .72 });
  const timber = new T.MeshStandardMaterial({ roughness: .78 });
  // Local world projection keeps stone courses and shingles aligned on return walls.
  function weather(mat, name, code) {
    mat.customProgramCacheKey = () => 'littoral-' + name;
    mat.onBeforeCompile = s => {
      s.vertexShader = 'varying vec3 vHouse;\n' + s.vertexShader.replace('#include <project_vertex>', `
        vec4 houseP=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          houseP=instanceMatrix*houseP;
        #endif
        vHouse=houseP.xyz;
        #include <project_vertex>
      `);
      s.fragmentShader = `varying vec3 vHouse;
        float castRand(vec2 p) {
          vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
          p3+=dot(p3,p3.yzx+33.33);
          return fract((p3.x+p3.y)*p3.z);
        }
        float joint(vec2 uv) {
          vec2 aa=max(fwidth(uv),vec2(.001));
          vec2 d=abs(fract(uv+.5)-.5);
          vec2 closeEdge=1.-smoothstep(vec2(0.),aa+.019,d);
          return max(closeEdge.x,closeEdge.y)*(1.-smoothstep(.14,.78,max(aa.x,aa.y)));
        }
        ` + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n' + code);
    };
  }
  weather(stone, 'shell', `
    vec2 uv=vec2((vHouse.x+vHouse.z)*.77, vHouse.y*1.96);
    uv.x+=.5*mod(floor(uv.y),2.);
    float course=castRand(floor(uv));
    float stains=sin(vHouse.x*1.54+vHouse.z*4.6+sin(vHouse.x*.71))*.036;
    diffuseColor.rgb*=.96+.075*course-.13*joint(uv)+stains;
  `);
  weather(roof, 'slate', `
    vec2 uv=vec2((vHouse.x+vHouse.z)*2.7, vHouse.y*3.34);
    uv.x+=.5*mod(floor(uv.y),2.);
    diffuseColor.rgb*=.87+.21*castRand(floor(uv))-.22*joint(uv);
  `);
  weather(timber, 'oak', `
    vec2 uv=vHouse.xz*vec2(.26,5.8);
    uv.x+=.75*floor(uv.y);
    float streaks=sin(uv.y*36.+sin(uv.x*3.+sin(uv.y*6.)));
    diffuseColor.rgb*=.89+.18*castRand(floor(uv))-.4*joint(uv)+.035*streaks;
  `);
  // Thin iron glazing with subtly uneven panes. Approximate the sky and sea
  // reflection analytically, leaving the interior gallery and trusses visible.
  panes.customProgramCacheKey=()=> 'littoral-salt-glass';
  panes.onBeforeCompile=s=>{
    s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 p=(vec4(-vViewPosition,1.)*viewMatrix).xyz+cameraPosition;
      vec3 n=normalize((vec4(normal,0.)*viewMatrix).xyz);
      vec3 eye=normalize(cameraPosition-p);
      vec2 uv=vec2(abs(n.x)>.65?p.z:p.x,abs(n.y)>.55?p.z:p.y);
      vec2 cell=floor(uv*vec2(1.385,1.33));
      vec3 rand3=fract(vec3(cell.xyx)*vec3(.1031,.1030,.0973));
      rand3+=dot(rand3,rand3.yzx+33.33);
      float seed=fract((rand3.x+rand3.y)*rand3.z);
      n=normalize(n+vec3(.02*sin(uv.x*1.5)+.033*(seed-.5),.03*(seed-.5),.003));
      vec3 r=reflect(-eye,n);
      vec3 reflected=mix(vec3(.038,.087,.105),vec3(.58,.455,.33),smoothstep(-.24,.02,r.y));
      reflected=mix(reflected,vec3(.125,.253,.365),smoothstep(.01,.42,r.y));
      vec3 sun=normalize(vec3(.8,.29,.48));
      float facing=max(dot(r,sun),0.);
      float coast=max(dot(normalize(r.xz+vec2(.0001)),normalize(sun.xz)),0.);
      float glint=2.1*pow(facing,130.)+.49*pow(coast,16.)*exp(-8.*abs(r.y-.05));
      reflected+=glint*vec3(1.,.68,.35);
      float fresnel=pow(1.-clamp(dot(eye,n),0.,1.),3.);
      outgoingLight=mix(outgoingLight,reflected,.48+fresnel*.37)*(.81+.25*seed);
      diffuseColor.a=clamp(.46+.27*fresnel+.095*seed+.18*glint,.34,.97);
      #include <opaque_fragment>
    `);
  };
  let seed=1891;
  const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const cube=new T.BoxGeometry(), pole=new T.CylinderGeometry(1,1,1,10), cone=new T.CylinderGeometry(.08,1,1,8), bead=new T.SphereGeometry(1,8,6), sheet=new T.PlaneGeometry();
  const batches=new Map(), pos=new T.Vector3(), scale=new T.Vector3(), rot=new T.Quaternion(), angles=new T.Euler(), up=new T.Vector3(0,1,0), delta=new T.Vector3();
  function part(g,mat,c,x,y,z,w,h,d,q) {
    const key=mat.id+'-'+g.id;
    if(!batches.has(key))batches.set(key,{g,mat,list:[]});
    batches.get(key).list.push([new T.Matrix4().compose(pos.set(x,y,z),q||rot.identity(),scale.set(w,h,d)),new T.Color(c)]);
  }
  function box(m,c,x,y,z,w,h,d,rx=0,ry=0,rz=0) {
    part(cube,m,c,x,y,z,w,h,d,rot.setFromEuler(angles.set(rx,ry,rz)));
  }
  function rod(m,c,a,b,w,d=w) {
    delta.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);
    const len=delta.length();
    if(len<.0001)return;
    part(cube,m,c,(a[0]+b[0])*.5,(a[1]+b[1])*.5,(a[2]+b[2])*.5,w,len,d,rot.setFromUnitVectors(up,delta.normalize()));
  }
  function glass(x,y,z,w,h,rx=0,ry=0) {
    part(sheet,panes,0x526e72,x,y,z,w,h,1,rot.setFromEuler(angles.set(rx,ry,0)));
  }
  const dark=0x243532,oxide=0x3b524e,rib=0x777d6b,brass=0xad8a54,ash=0xc4b7a0,pale=0xe7d9bc,slate=0x643338;
  function finial(x,y,z,h,base=.12) {
    part(pole,iron,dark,x,y+h*.45,z,base*.37,h*.9,base*.37);
    part(bead,iron,brass,x,y+h*.78,z,base,base*1.35,base);
    part(cone,iron,oxide,x,y+h*.97,z,base*.6,h*.45,base*.6);
  }
  function lantern(x,y,z) {
    part(pole,iron,dark,x,y+.11,z,.13,.22,.13);
    part(pole,iron,oxide,x,y+1.24,z,.045,2.3,.045);
    part(pole,iron,brass,x,y+2.32,z,.11,.2,.11);
    part(bead,lamp,0xffde9f,x,y+2.63,z,.154,.24,.154);
    part(cone,iron,dark,x,y+2.93,z,.246,.25,.246);
    finial(x,y+3,z,.27,.048);
  }
  // Gabled roof with a shortened ridge. Each hip is a planar triangular face.
  function cap(x,y,z,w,h,d,topW,topD,c) {
    const g=new T.BufferGeometry(),v=[],uv=[];
    const corners=(a,b,H)=>[[-a,H,b],[a,H,b],[a,H,-b],[-a,H,-b]];
    const a=corners(.5,.5,0),b=corners(topW/w/2,topD/d/2,1);
    for(let i=0;i<4;i++){
      const j=(i+1)%4;
      v.push(...a[i],...a[j],...b[i],...b[i],...a[j],...b[j]);
      uv.push(0,0,1,0,0,1,0,1,1,0,1,1);
    }
    v.push(...b[0],...b[1],...b[2],...b[0],...b[2],...b[3]);
    uv.push(0,0,1,0,1,1,0,0,1,1,0,1);
    g.setAttribute('position',new T.Float32BufferAttribute(v,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.computeVertexNormals();
    part(g,roof,c,x,y,z,w,h,d);
  }
  // Sea-wall and underside. The deck has X-braces and independent handrails.
  box(stone,0x71675b,0,-1.9,-13,104,7.22,26);
  box(stone,ash,0,1.78,-13,104.55,.32,26.44);
  box(stone,0x8a887c,0,2.5,-13,104,1.13,26);
  box(stone,pale,0,3.1,-13,104.24,.19,26.18);
  box(timber,0x946f4c,0,1.78,2.76,105,.24,5.61);
  for(let i=0;i<=32;i++){
    const x=-52+i*3.25;
    for(const z of [1,5]){
      part(pole,plain,0x453e34,x,-.97,z,.18,5.3,.18);
      part(pole,iron,dark,x,1.12,z,.204,.21,.204);
      if(i>0)rod(plain,0x594934,[x-3.25,i%2?.15:1.46,z],[x,i%2?1.46:.15,z],.145);
    }
    box(plain,0x594934,x,1.48,2.8,.21,.32,5.66);
    if(i%4===1)lantern(x,1.9,4.91);
  }
  for(const z of [.5,2.6,5.3])box(plain,0x574738,0,1.54,z,105,.24,.22);
  for(let i=0;i<=64;i++) {
    const x=i*1.625-52;
    box(iron,oxide,x,2.46,5.3,.081,1.17,.081);
    box(iron,rib,x,2.02,5.3,.14,.23,.14);
    if(i%2===0)part(bead,iron,brass,x,3.09,5.3,.078,.094,.078);
  }
  for(const y of [2.22,2.6,3.02])box(iron,y===3.02?brass:rib,0,y,5.3,104.24,.068,.072);
  // The gallery structure and the internal reflecting pool show through the glass.
  box(plain,0x25454a,0,3.17,-12.8,100,.14,19.6);
  for(const side of [-1,1]){
    const z=-13+side*10.94;
    box(timber,0x855f46,0,3.24,z,104,.14,2.8);
    box(stone,ash,0,3.35,z-side*1.38,104,.22,.25);
  }
  box(stone,0x968a76,0,7.04,-24.7,103,.46,2.48);
  box(iron,rib,0,8.22,-23.51,103,.09,.08);
  for(let i=0;i<=64;i++)box(iron,oxide,i*1.625-52,7.74,-23.51,.07,1,.07);
  for(let i=0;i<32;i++){
    const x=-50.375+i*3.25;
    box(plain,0x5c5945,x,4.88,-24.21,3.2,3.22,.19);
    box(plain,0x544838,x,9.55,-25.18,3.17,4.23,.28);
    for(let j=0;j<3;j++){
      box(plain,rnd()>.72?0xc99a5a:0x49504a,x+(j-1)*.91,9.89,-24.97,.755,2.91,.12);
      box(iron,brass,x+(j-1)*.91,10.72,-24.88,.755,.07,.12);
    }
    if(i%2===0){
      part(pole,iron,oxide,x,6.54,-22.95,.145,6.64,.145);
      rod(iron,oxide,[x,8.61,-22.95],[x,13.8,-20.1],.173);
    }
  }
  const eave=13.8,rise=5.17,run=13,theta=Math.atan2(rise,run),len=Math.hypot(run,rise);
  for(const side of [-1,1]){
    const z=side>0?0:-26;
    glass(0,8.51,z,104,10.6,0,side>0?0:Math.PI);
    glass(0,eave+rise*.5,-13+6.5*side,104,len,-Math.PI*.5+side*theta);
    box(iron,dark,0,eave,z,104.84,.27,.42);
    box(iron,rib,0,eave+.16,z+side*.08,104.85,.095,.35);
    for(let j=1;j<11;j++){
      const y=3.12+j*.964;
      box(iron,j%3===0?rib:oxide,0,y,z+.065*side,104,j%3===0?.11:.042,.08);
    }
    for(let j=1;j<8;j++)box(iron,oxide,0,eave+j*rise/8,z-side*j*run/8,104,.065,.068);
    for(let i=0;i<=16;i++){
      const x=-52+6.5*i;
      box(iron,dark,x,8.42,z+side*.086,.25,10.89,.28);
      box(iron,rib,x-.105,8.42,z+side*.234,.037,10.84,.045);
      for(const y of [3.31,3.67,12.95,13.26,13.58]){
        box(iron,y===13.26?brass:oxide,x,y,z+side*.12,.43,.139,.42);
      }
      box(iron,dark,x,2.55,z+side*.13,.42,1.24,.38);
      for(const dx of [-1,1]){
        if((i===0&&dx<0)||(i===16&&dx>0))continue;
        rod(iron,oxide,[x,11.93,z+.164*side],[x+dx*1.62,13.69,z+.164*side],.111);
        rod(iron,rib,[x,12.47,z+.18*side],[x+dx*.86,13.71,z+.18*side],.051);
        rod(iron,oxide,[x,11.92,z-.13*side],[x,14.61,z-3*side],.148);
      }
      rod(iron,dark,[x,eave,z],[x,eave+rise,-13],.22);
      if(i===16)continue;
      for(let j=1;j<8;j++){
        const u=x+j*6.5/8;
        box(iron,j===4?rib:oxide,u,8.42,z+.058*side,j===4?.091:.046,10.73,.093);
        rod(iron,j%2?oxide:rib,[u,eave,z],[u,eave+rise,-13],j%2?.059:.081);
      }
      // Delicate fanlight arc by each bay, no textured facade cards.
      for(let j=0;j<10;j++){
        const pt=k=>[x+3.25+3.05*Math.cos(Math.PI*k/10),11.88+1.71*Math.sin(Math.PI*k/10),z+.115*side];
        rod(iron,rib,pt(j),pt(j+1),.058);
        if(j===2||j===5||j===8)rod(iron,brass,[x+3.25,11.88,z+.115*side],pt(j),.046);
      }
      if(i%3===1&&side>0){
        const u=x+3.25;
        box(iron,dark,u,11.16,z+.36,3.3,.105,1.11,-.42);
        for(const a of [-1.54,0,1.54])rod(iron,rib,[u+a,10.36,z],[u+a,11.41,z+.87],.043);
      }
    }
  }
  // Roof lantern, winter vents and cross-tied rafters.
  box(iron,oxide,0,18.89,-13,104.6,.22,3.48);
  for(let i=0;i<=16;i++){
    const x=-52+6.5*i;
    box(iron,dark,x,13.55,-13,.17,.18,26);
    box(iron,oxide,x,14.32,-13,.112,.112,22.3);
    for(let k=0;k<10;k++)rod(iron,oxide,[x,k%2?13.55:14.31,-24+k*2.2],[x,k%2?14.31:13.55,-21.8+k*2.2],.072);
    for(const z of [-18,-8]) {
      box(iron,dark,x,12.28,z,.031,2.58,.031);
      part(bead,lamp,0xffd191,x,10.99,z,.149,.205,.149);
      part(cone,iron,oxide,x,11.24,z,.351,.21,.351);
    }
    if(i%2===0)finial(x,20.68,-13,.85);
    if(i===16)continue;
    for(const side of [-1,1]){
      const z=-13+side*1.4;
      box(iron,rib,x+3.25,19.52,z,6.5,1.09,.1);
      for(let j=0;j<7;j++)box(iron,dark,x+.5+j*.91,19.58,z+side*.064,.75,.68,.065);
      box(iron,oxide,x+3.25,20.32,-13+side*.82,6.5,.14,1.83,.36*side);
    }
  }
  box(iron,brass,0,20.67,-13,104.6,.16,.16);
  for(const side of [-1,1]) {
    const x=52*side;
    glass(x,8.42,-13,26,10.72,0,Math.PI*.5*side);
    for(let i=0;i<=32;i++){
      const z=-26+26*i/32,h=10.62+rise*(1-Math.abs(z+13)/13);
      box(iron,i%4?oxide:rib,x,3.14+h/2,z,.18,h,i%4?.06:.135);
      if(i<32){
        const hz=rise*(1-Math.abs(z+13+.40625)/13);
        glass(x,13.76+hz*.5,z+.40625,.82,hz,0,Math.PI*.5*side);
      }
    }
    for(let i=1;i<=15;i++){
      const y=3.12+i*.964,span=26*Math.min(1,(eave+rise-y)/rise);
      box(iron,i%3===0?rib:oxide,x+side*.06,y,-13,.12,i%3===0?.095:.047,span);
    }
    // Main entrance and porte-cochere on the gable.
    box(iron,dark,x+side*.21,4.44,-13,.54,5.06,5.9);
    for(let i=-2;i<=2;i++)box(iron,rib,x+side*.49,4.44,-13+i*1.24,.082,4.8,.096);
    box(iron,oxide,x+side*1.45,6.94,-13,3.54,.23,7);
    for(const dz of [-3.18,3.18])part(pole,iron,dark,x+side*2.91,4.4,-13+dz,.11,5,.11);
    box(stone,ash,x+side*1.85,1.47,-13,4.1,.83,8);
    for(const dz of [-10.5,10.5]){
      box(stone,0x9c8873,x-side*.89,14.63,-13+dz,.73,4.6,.71);
      box(stone,ash,x-side*.89,16.91,-13+dz,.91,.21,.93);
    }
  }

  // Point Academy. Deep, shadowed sashes sit behind warm masonry reveals.
  function windowBay(x,y,z,w,h,side=1,arch=false) {
    const yaw=side===1?0:side<0?-Math.PI/2:Math.PI/2;
    const block=(m,c,u,v,d,a,b,f)=>box(m,c,x+u*Math.cos(yaw)+d*Math.sin(yaw),y+v,z-u*Math.sin(yaw)+d*Math.cos(yaw),a,b,f,0,yaw);
    block(plain,0x5e5c55,0,0,.052,w+.21,h+.18,.14);
    const glow=rnd()>.835;
    block(glow?lamp:plain,glow?0xe6ae68:0x273d47,0,0,.129,w,h,.044);
    for(const k of [-1,1])block(plain,pale,k*(w*.5+.07),0,.155,.11,h+.17,.22);
    block(plain,ash,0,-h*.5-.05,.16,w+.42,.16,.36);
    block(plain,ash,0,h*.5+.086,.16,w+.33,.14,.33);
    block(plain,0xb9a890,0,.04,.179,.066,h,.064);
    block(plain,0xb9a890,0,h*.18,.179,w,.065,.064);
    if(arch){
      const base=y+h/2,rad=w*.57;
      for(let j=0;j<8;j++){
        const p=k=>[x+Math.cos(yaw)*rad*Math.cos(k*Math.PI/8)+.17*Math.sin(yaw),base+rad*Math.sin(k*Math.PI/8),z-Math.sin(yaw)*rad*Math.cos(k*Math.PI/8)+.17*Math.cos(yaw)];
        rod(plain,pale,p(j),p(j+1),.21,.23);
      }
      for(let j=-3;j<=3;j++){
        const H=Math.sqrt(Math.max(0,1-(j/3.5)**2))*w*.48;
        block(plain,0x26333b,j*w/7,(h+H)/2,.07,w/7,H,.09);
      }
    }
  }
  function molding(x,y,z,w,d) {
    box(stone,0x968879,x,y-.17,z,w+.28,.27,d+.29);
    box(plain,pale,x,y,z,w+.62,.22,d+.64);
    box(stone,ash,x,y+.17,z,w+.34,.14,d+.33);
  }
  box(stone,0x827467,108,6.82,-14.1,44.3,12.72,29.16);
  molding(108,12.58,-14.1,44.8,29.4);
  molding(108,6.25,-14.1,44.8,29.4);
  // Rock-cut lower arcade. Deep piers and an arcaded gallery keep the building
  // anchored where the headland drops away beneath the south-west corner.
  for(let i=0;i<11;i++){
    const x=88+4*i;
    windowBay(x,9.12,.49,2.53,3.43,1,true);
    box(stone,0xa09382,x-1.93,6.39,.86,.59,12.15,1.2);
    box(plain,ash,x-1.93,10.65,.94,.86,.32,1.42);
    if(i<7){
      const z=-1.92-4*i;
      for(const side of [-1,2]){
        const edge=side===-1?85.85:130.15;
        windowBay(edge,9.12,z,2.53,3.43,side,true);
        box(stone,0x918579,edge+(side===-1?-.22:.22),6.39,z+1.93,1.25,12.18,.68);
        box(plain,ash,edge+(side===-1?-.28:.28),10.65,z+1.93,1.47,.3,.87);
      }
    }
  }
  box(stone,0xa09382,130.07,6.39,.86,.59,12.15,1.2);
  for(const x of [88,128]){
    part(pole,stone,0x9d9080,x,8.39,-3.78,3.38,8.72,3.38);
    part(pole,plain,ash,x,12.33,-3.78,3.61,.56,3.61);
  }
  box(stone,0xc1b19b,108,18.53,-15,42,11.8,27.7);
  for(const y of [13.02,17.14,20.86,24.3])molding(108,y,-15,42,27.72);
  for(let i=0;i<14;i++)for(let j=0;j<3;j++){
    const x=88.5+i*3,y=15.06+j*3.69;
    windowBay(x,y,-1.15,1.31,2.18,1,j===2);
    if(i<9)for(const side of [-1,2])windowBay(side===-1?87:129,y,-3.1-i*2.95,1.42,2.24,side,j===2);
  }
  cap(108,24.44,-15,43,6.37,28.9,34,11,slate);
  for(const side of [-1,1])for(let i=0;i<4;i++){
    const x=108+side*20.21,z=-9.11-i*5.63;
    box(stone,ash,x,25.74,z,3.53,2.6,2.5);
    windowBay(x+side*1.77,25.84,z,1.06,1.49,side===-1?-1:2);
    cap(x,27.03,z,3.79,1.64,2.91,2.8,.055,0x723534);
  }
  box(roof,slate,108,30.78,-15,34.2,.22,11.18);
  box(iron,0x5f5c50,108,30.99,-15,34.26,.22,.26);
  for(let i=0;i<8;i++){
    const x=90.82+4.93*i;
    box(stone,ash,x,25.56,-2.69,2.36,2.83,3.15);
    windowBay(x,25.81,-1.11,1.07,1.47);
    cap(x,26.96,-2.69,2.75,1.59,3.54,.05,2.63,0x703435);
  }
  for(const x of [91,98,117,124]){
    box(stone,0x9d7660,x,30.73,-13,1.31,4.9,1.12);
    box(stone,ash,x,33.14,-13,1.61,.23,1.38);
    for(const i of [-1,1])part(pole,roof,0x573739,x+i*.38,33.65,-13,.183,.96,.183);
  }
  for(const x of [88,128]){
    part(pole,stone,0xc9baa3,x,19.06,-3.78,3.15,13.49,3.15);
    for(const y of [13.2,17.21,24.75,25.74])part(pole,plain,pale,x,y,-3.78,3.34,.31,3.34);
    part(cone,roof,0x723434,x,29.24,-3.78,3.48,7,3.48);
    for(let i=0;i<8;i++) {
      const a=i*Math.PI/4;
      for(let j=0;j<3;j++){
        const y=15.06+3.69*j;
        box(plain,0x33434a,x+3.09*Math.sin(a),y,-3.78+3.09*Math.cos(a),1.05,2.2,.15,0,a);
        for(const offset of [-1.15,.28,1.12])box(plain,ash,x+3.21*Math.sin(a),y+offset,-3.78+3.21*Math.cos(a),1.29,.093,.145,0,a);
        box(plain,ash,x+3.21*Math.sin(a),y,-3.78+3.21*Math.cos(a),.074,2.21,.105,0,a);
      }
      rod(iron,0x514944,[x+3.4*Math.sin(a),25.9,-3.78+3.4*Math.cos(a)],[x,32.85,-3.78],.102);
    }
    finial(x,32.56,-3.78,2.39,.22);
  }
  const tx=108,tz=-5.54;
  box(stone,0xd8c8af,tx,24.93,tz,9.88,23.8,10.58);
  for(const y of [17.16,24.5,30.65,36.35,36.94])molding(tx,y,tz,9.88,10.58);
  for(let j=0;j<3;j++){
    const y=[26.81,29.09,33.46][j];
    for(let k=-1;k<=1;k++){
      windowBay(tx+k*2.86,y,tz+5.29,j===2?1.92:.84,j===2?2.89:1.52,1,j===2);
      for(const side of [-1,2])windowBay(tx+(side<0?-4.94:4.94),y,tz+k*2.98,j===2?1.85:.81,j===2?2.89:1.52,side,j===2);
    }
  }
  for(let i=-2;i<=2;i++){
    box(plain,pale,tx+i*2.19,20.73,tz+5.56,.27,6.74,.38);
    if(i===2)continue;
    for(const y of [15.31,19.22,22.75])windowBay(tx+(i+.5)*2.19,y,tz+5.29,1.49,2.42,1,y>22);
  }
  cap(tx,37.08,tz,10.81,9.2,11.5,3.22,3.54,0x712f32);
  box(iron,0x52504a,tx,46.29,tz,3.49,.29,3.78);
  for(const dx of [-4.75,4.75])for(const dz of [-5.07,5.07]){
    part(pole,stone,pale,tx+dx,36.63,tz+dz,.64,2.54,.64);
    part(cone,roof,0x612e31,tx+dx,39.72,tz+dz,.83,3.72,.83);
    finial(tx+dx,41.49,tz+dz,1.25,.12);
  }
  finial(tx,46.45,tz,4.6,.23);
  // Entrance veranda and repeating lanterns. Deck stepped out over the rock.
  box(stone,ash,108,13.1,-.25,31,.62,5.3);
  box(iron,0x424944,108,17.1,-.23,31.5,.36,5.71);
  for(let i=0;i<=12;i++){
    const x=92.6+i*2.56;
    part(pole,plain,pale,x,15.08,2.11,.143,3.93,.143);
    box(plain,ash,x,16.78,2.11,.56,.36,.55);
    if(i%3===0)lantern(x+.45,13.42,2.1);
  }
  for (const {g,mat,list} of batches.values()) {
    const mesh=new T.InstancedMesh(g,mat,list.length);
    let i=0;
    for(const [matrix,color] of list){
      mesh.setMatrixAt(i,matrix);mesh.setColorAt(i++,color);
    }
    mesh.castShadow=mat!==panes&&mat!==lamp;
    mesh.receiveShadow=mat!==lamp;
    if(mat===panes)mesh.renderOrder=1;
    mesh.computeBoundingSphere();
    buildings.add(mesh);
  }
}
