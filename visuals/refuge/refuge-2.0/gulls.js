import * as THREE from 'three';

// Local axes are +Z through the bill and +Y through the back. The shoulder,
// wrist and fingertips share one continuous closed airfoil on each side.
function herringGull() {
  const xyz=[],rgb=[],triangles=[],feather=[],tau=Math.PI*2;
  const ivory=new THREE.Color(0xf0eee2),back=new THREE.Color(0xa4b1b8);
  const soot=new THREE.Color(0x38434e),black=new THREE.Color(0x171922);
  const amber=new THREE.Color(0xe2aa48),russet=new THREE.Color(0xa54b29);
  const plumage=new THREE.Color();
  function vertex(x,y,z,c,wing=0) {
    xyz.push(x,y,z);rgb.push(c.r,c.g,c.b);feather.push(wing);
    return feather.length-1;
  }
  function join(a,b,reverse=false) {
    for(let k=0;k<a.length;k++){
      const j=(k+1)%a.length;
      if(reverse)triangles.push(a[k],b[k],a[j],a[j],b[k],b[j]);
      else triangles.push(a[k],a[j],b[k],a[j],b[j],b[k]);
    }
  }
  function fuselage(rows,N,bodyColor,offsetX=0) {
    let previous;
    for(const [z,y,w,h,tint] of rows) {
      const ring=[];
      for(let i=0;i<N;i++) {
        const a=i*tau/N;
        const c=bodyColor||plumage.copy(ivory).lerp(back,Math.max(0,Math.sin(a)-.24)*tint);
        ring.push(vertex(offsetX+w*Math.cos(a),y+h*Math.sin(a),z,c));
      }
      if(previous)join(previous,ring);
      previous=ring;
    }
  }
  fuselage([
    [-.312,.002,.005,.004,.05],[-.282,.003,.083,.009,.15],
    [-.201,.012,.071,.021,.65],[-.128,.012,.062,.044,1],
    [-.015,.009,.083,.073,1],[.08,.001,.077,.075,.84],
    [.145,.013,.054,.059,.3],[.186,.05,.048,.058,.06],
    [.232,.056,.054,.056,0],[.267,.05,.038,.035,0],[.282,.042,.005,.005,0]
  ],12);
  fuselage([[.256,.046,.026,.018],[.301,.046,.018,.013],[.342,.037,.003,.003]],7,amber);
  fuselage([[.316,.035,.008,.007],[.337,.032,.003,.002]],5,russet);
  for(const side of [-1,1]){
    fuselage([[.219,.067,.001,.001],[.227,.067,.007,.008],[.234,.067,.001,.001]],6,black,.051*side);
    let previous;
    // Each station records span, built-in camber, leading / trailing edges,
    // section thickness and dark primary feather coverage.
    const sections=[
      [.047,.021,.106,-.118,.034,0],[.132,.037,.132,-.134,.031,0],
      [.238,.065,.14,-.115,.026,0],[.338,.09,.122,-.093,.022,0],
      [.417,.094,.095,-.088,.018,.015],[.497,.08,.069,-.096,.015,.03],
      [.575,.053,.036,-.112,.012,.09],[.632,.026,.004,-.129,.01,.39],
      [.692,.003,-.041,-.152,.009,.92],[.752,-.013,-.1,-.181,.006,1],
      [.79,-.019,-.154,-.201,.004,.94],[.82,-.022,-.215,-.219,.001,.83]
    ];
    for(const [x,y,fore,aft,thickness,tip] of sections){
      const loop=[];
      for(let k=0;k<10;k++){
        const a=k*tau/10,s=Math.sin(a),u=.5+.5*Math.cos(a);
        const z=aft+(fore-aft)*u;
        const c=plumage.copy(ivory).lerp(back,(.5+.47*s)*(.4+.6*u));
        c.lerp(soot,tip*(1-.65*Math.pow(1-u,5)));
        loop.push(vertex(x*side,y+s*thickness*(.64+.55*u)+.012*Math.sin(u*Math.PI),z,c,side));
      }
      if(previous)join(previous,loop,side>0);
      previous=loop;
    }
    // Narrow primary tips splay slightly behind the trailing edge.
    for(let k=0;k<4;k++){
      const u=.6+k*.041,h=.041-k*.016,z=-.105-k*.018;
      const a=vertex(u*side,h,z+.036,soot,side),b=vertex((u+.069)*side,h-.021,z+.015,soot,side);
      const c=vertex((u+.068)*side,h-.039,z-.056,soot,side);
      const d=vertex((u+.029)*side,h-.024,z-.016,soot,side);
      triangles.push(a,b,c,a,c,d,c,b,a,d,c,a);
    }
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
  geometry.setAttribute('wing',new THREE.Float32BufferAttribute(feather,1));
  geometry.setIndex(triangles);geometry.computeVertexNormals();
  return geometry;
}

export function buildGulls(root) {
  // A flight is a smooth closed curve in metres. The low flock always remains
  // seaward of the pier. The inland run clears the roof lantern by several metres.
  const flights=[
    // centre x/y/z, radii, angular velocity, start phase, birds, height variation
    [-13,17,53,46,29,.213,3.98,3,4.2],
    [54,29,35,65,25,-.166,1.74,5,5.2],
    [-34,33,-14,55,39,.177,.76,4,3.2],
    [111,16,61,70,34,-.157,5.02,3,7.8],
    [28,7,114,56,39,.194,2.9,4,3.4]
  ];
  const birds=[];
  let seed=3483;
  function random(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;}
  for(const f of flights)for(let i=0;i<f[7];i++){
    birds.push({ f,offset:i*(.067+.036*random()),spacing:i===0?0:(i%2===0?-1:1)*(1.4+i*1.48),
      phase:6.283*random(),beat:2.35+random()*.62,delay:random()*11,scale:.87+.22*random(),lift:(random()-.5)*3.52 });
  }
  const g=herringGull();
  const wingPose=new THREE.InstancedBufferAttribute(new Float32Array(4*birds.length),4);
  wingPose.setUsage(THREE.DynamicDrawUsage);g.setAttribute('wingPose',wingPose);
  const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.82});
  m.customProgramCacheKey=()=> 'refuge2-herring-gull-v1';
  m.onBeforeCompile=s=>{
    s.vertexShader=`
      attribute float wing;
      attribute vec4 wingPose;
      vec2 stroke(float angle,float distanceAlong) {
        return distanceAlong*vec2(cos(angle),sin(angle));
      }
    `+s.vertexShader;
    s.vertexShader=s.vertexShader.replace('#include <beginnormal_vertex>',`
      #include <beginnormal_vertex>
      float spanDistance=max(0.,abs(position.x)-.047);
      float lift=wingPose.x+wing*wingPose.w;
      float wrist=wingPose.y+wing*wingPose.w;
      float tip=wingPose.z+wing*wingPose.w;
      float angle=wing*mix(mix(lift,wrist,smoothstep(.24,.39,spanDistance)),tip,smoothstep(.43,.59,spanDistance));
      objectNormal.xy=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*objectNormal.xy;
    `).replace('#include <begin_vertex>',`
      #include <begin_vertex>
      if(abs(wing)>.5){
        vec2 path=stroke(lift,min(spanDistance,.317))
                 +stroke(wrist,clamp(spanDistance-.317,0.,.192))
                 +stroke(tip,max(0.,spanDistance-.509));
        transformed.x=wing*(.047+path.x);
        transformed.y+=path.y;
        transformed.z-=.023*spanDistance*abs(lift-tip);
      }
    `);
  };
  const flock=new THREE.InstancedMesh(g,m,birds.length);
  flock.name='Herring gulls • five flights';flock.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  // The flight range is fixed. Do not recompute all bird bounds every tick.
  flock.boundingSphere=new THREE.Sphere(new THREE.Vector3(45,17,45),190);
  root.add(flock);
  const p=new THREE.Vector3(),front=new THREE.Vector3(),right=new THREE.Vector3(),up=new THREE.Vector3();
  const basis=new THREE.Matrix4(),bank=new THREE.Matrix4(),sz=new THREE.Vector3();
  const smooth=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
  function update(t){
    for(let i=0;i<birds.length;i++){
      const bird=birds[i],{f,phase,spacing}=bird;
      const [cx,cy,cz,rx,rz,speed,start,,,]=f;
      const a=t*speed+start-bird.offset*Math.sign(speed)+.011*Math.sin(.39*t+phase);
      const c=Math.cos(a),s=Math.sin(a),x=rx+spacing,z=rz+spacing;
      const high=f[8],b=2*a+.38*phase;
      p.set(cx+x*c,cy+bird.lift+high*Math.sin(b)+.27*Math.sin(t*.85+phase),cz+z*s);
      front.set(-x*s*speed,high*2*speed*Math.cos(b)+.23*Math.cos(t*.85+phase),z*c*speed);
      const velocity=Math.hypot(front.x,front.z);
      front.normalize();right.set(front.z,0,-front.x).normalize();
      up.crossVectors(front,right);
      const roll=Math.atan2(speed*speed*speed*x*z,9.81*velocity)+.06*Math.sin(.76*t+phase);
      basis.makeBasis(right,up,front).multiply(bank.makeRotationZ(roll));
      const q=(t+bird.delay)%(7.8+bird.scale*3);
      const active=smooth(0,.46,q)*(1-smooth(2.22,2.92,q));
      const beat=6.2831853*t*bird.beat+phase;
      const lift=.04*Math.sin(t*1.6+phase);
      const inner=lift+active*(.065+.56*Math.sin(beat));
      const wrist=lift+active*(.09+.73*Math.sin(beat-.37));
      const tip=lift+active*(.015+.82*Math.sin(beat-.86));
      wingPose.setXYZW(i,inner,wrist,tip,.035*Math.sin(phase+t*1.13));
      p.y+=.015*active*Math.sin(beat-1.65);
      basis.setPosition(p).scale(sz.setScalar(bird.scale));
      flock.setMatrixAt(i,basis);
    }
    flock.instanceMatrix.needsUpdate=true;wingPose.needsUpdate=true;
  }
  update(0);
  return update;
}
