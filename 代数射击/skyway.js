/* global THREE */
(() => {
  'use strict';
  const T=window.THREE, {sin,cos,sqrt,floor,min,max,PI}=Math, TAU=PI*2;
  const wrap=(v,n)=>v-floor(v/n)*n, sat=v=>min(1,max(0,v));
  function random(seed) {
    return ()=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
  }
  function texture(data,w,h,repeat=false){
    const map=new T.DataTexture(data,w,h);
    if(repeat) map.wrapS=map.wrapT=T.RepeatWrapping;
    map.generateMipmaps=true;
    map.minFilter=T.LinearMipmapLinearFilter;
    map.magFilter=T.LinearFilter;
    map.needsUpdate=true;
    return map;
  }
  // Independent seamless fields for cast-metal grain, cloud advection and road wear.
  function noiseMap(){
    const n=256,rng=random(904),hash=Float32Array.from({length:n*n},rng);
    const smooth=a=>a*a*(3-2*a);
    function grid(x,y,step){
      const mask=n/step-1, ix=floor(x/step),iy=floor(y/step);
      const u=smooth(x/step-ix),v=smooth(y/step-iy);
      const a=ix+iy*n,b=((ix+1)&mask)+iy*n,c=ix+((iy+1)&mask)*n,d=((ix+1)&mask)+((iy+1)&mask)*n;
      return (1-v)*(hash[a]+(hash[b]-hash[a])*u)+v*(hash[c]+(hash[d]-hash[c])*u);
    }
    const data=new Uint8Array(n*n*4);
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const i=(y*n+x)*4;
      const medium=.57*grid(x,y,8)+.29*grid(x,y,4)+.14*grid(x,y,2);
      data[i]=255*(grid(x,y,64)*.39+grid(x,y,32)*.26+grid(x,y,16)*.17+.18*medium);
      data[i+1]=255*medium;
      data[i+2]=255*hash[y*n+x];
      data[i+3]=255;
    }
    return texture(data,n,n,true);
  }

  // Bake illuminated volumes once, not a costly raymarch at phone resolution.
  // The union of wind-warped ellipsoids supplies density, then a sweep from the
  // sunny corner transports attenuated light through the volume. RGB stores
  // integrated radiance, optical thickness and front depth for the billboards.
  function cloudMap(){
    const w=224,h=128,d=48,n=w*h,total=n*d;
    const density=new Float32Array(total),sun=new Float32Array(total);
    const field=new Float32Array(n*3),out=new Uint8Array(n*4*4);
    const rng=random(917);
    function puff(cx,cy,cz,rx,ry,rz) {
      const x0=max(0,floor(cx-rx)),x1=min(w,cx+rx);
      for(let z=max(0,floor(cz-rz));z<min(d,cz+rz);z++){
        const top=1-((z-cz)/rz)**2;
        for(let y=max(0,floor(cy-ry));y<min(h,cy+ry);y++){
          const row=z*n+y*w,level=top-((y-cy)/ry)**2;
          if(level<=0)continue;
          for(let x=x0;x<x1;x++){
            const v=level-((x-cx)/rx)**2,idx=row+x;
            if(v>density[idx])density[idx]=v;
          }
        }
      }
    }
    const hash=Float32Array.from({length:65536},()=>rng()-.5);
    for(let k=0;k<4;k++){
      density.fill(0);field.fill(0);
      const peak=85+54*rng();
      puff(110,46,24,97,32,23);
      for(let i=0;i<16;i++){
        const x=29+(i%8)*23.4+rng()*8,front=i>=8;
        const y=front?35+rng()*18:58+30*(1-sat(Math.abs(x-peak)/87))+rng()*9;
        const r=min(27+rng()*21,(min(x,w-x)*.96),(h-y)*1.18);
        const z=front?14+rng()*6:24+rng()*8;
        puff(x,y,z,r,r*(.61+rng()*.28),14+rng()*6);
        for(let j=0;j<7;j++){
          const a=rng()*TAU,size=r*(.26+rng()*.24);
          puff(x+cos(a)*r*.72,y+sin(a)*r*.56,z-5+rng()*12,size,size*.94,7+rng()*7);
        }
      }
      for(let z=0;z<d;z++)for(let y=h-1;y>=0;y--){
        const row=z*n+y*w;
        for(let x=0;x<w;x++){
          const j=row+x, p=y*w+x;
          let q=density[j];
          // Each slice samples a different neighbourhood of a 3-D noise tile.
          if(q>0){
            const u=(x+(z>>1)*193+y*249+k*12719)&65535;
            const a=((x>>2)+(y>>2)*167+(z>>2)*1237+k*981)&65535;
            const b=((x>>1)+(y>>1)*197+(z>>1)*821+k*311)&65535;
            q=sat((q-.12+hash[a]*.25+hash[b]*.15+hash[u]*.124)*1.28);
            q=q*q*.219*sat(min(x,w-1-x,y,h-1-y)*.1);
          }
          let flux=1;
          if(x>0&&y<h-1&&z>0){
            const r=j-n;
            flux=.07*sun[r]+.14*sun[r+w-1]+.12*sun[r+w]+.055*sun[r-1]
                +.22*sun[j+w-1]+.31*sun[j+w]+.085*sun[j-1];
          }
          sun[j]=flux*(1-q*.63);
          const opacity=q*(1-field[p+n]);
          field[p]+=opacity*(.035+.73*flux+.22*y/h);
          field[p+n]+=opacity;field[p+2*n]+=opacity*z/d;
        }
      }
      // Use the optical front's slope for a soft side light on the billows.
      // Prefilter the height before differentiating to avoid noisy silhouettes.
      for(let i=0;i<n;i++)density[i]=field[i+n]>.04 ? field[i+n*2]/field[i+n] : .76;
      for(let i=2*w+2;i<n-2*w-2;i++){
        sun[i]=.20*density[i]+.12*(density[i-1]+density[i+1]+density[i-w]+density[i+w])
              +.08*(density[i-2]+density[i+2]+density[i-2*w]+density[i+2*w]);
      }
      for(let y=0;y<h;y++)for(let x=0;x<w;x++){
        const j=y*w+x, o=(x+(k%2)*w+(y+floor(k/2)*h)*2*w)*4;
        const a=field[j+n];
        const dx=(sun[j+3]-sun[j-3])*8,dy=(sun[j+3*w]-sun[j-3*w])*8;
        const light=sat((.43-.84*dx+dy)/sqrt(1+dx*dx+dy*dy));
        out[o]=255*sat(.72*field[j]/(a+.001)+.37*light-.075*(1-y/h));
        out[o+1]=255*sat(a);
        out[o+2]=255*sat(field[j+n*2]/(a+.001));
        out[o+3]=255;
      }
    }
    return texture(out,w*2,h*2);
  }
  const palette=[
    // blue sky, steam shadow, steam highlight, deck, metal tint
    [0x91afcf,0x566f8c,0xf6f2f1,0xa69791,0xfffdfb],
    [0xdaa699,0x987c8d,0xffe4c1,0xb19786,0xffc490],
    [0x6793b4,0x6385ab,0xe2f7ff,0x8d9eaa,0xb8e0ff],
    [0x45496c,0x282c57,0xc2a8cf,0x787380,0xffbb81]
  ];
  function uniforms(noise){
    const u=T.UniformsUtils.clone(T.UniformsLib.fog);
    for(const k of ['skyTint','steamShade','steamRim','deckTint','metalTint'])u[k]={value:new T.Color()};
    u.grain={value:noise}; u.atlas={value:cloudMap()};
    u.time={value:0}; u.distanceTravelled={value:0};u.night={value:0};
    return u;
  }
  const shadeHeader=`
    #include <common>
    #include <fog_pars_fragment>
    uniform sampler2D grain;
    uniform vec3 skyTint, steamShade, steamRim, deckTint, metalTint;
    uniform float time,distanceTravelled,night;
  `;
  const finish=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }`;
  const flatVert=`
    #include <common>
    #include <fog_pars_vertex>
    varying vec3 P;
    void main(){
      P=(modelMatrix*vec4(position,1.)).xyz;
      vec4 mvPosition=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*mvPosition;
      #include <fog_vertex>
    }`;
  const deckFrag=shadeHeader+`
    varying vec3 P;
    void main(){
      vec2 p=vec2(P.x,P.z-distanceTravelled);
      vec3 grainy=texture2D(grain,p*.41).rgb;
      vec3 wear=texture2D(grain,p*vec2(.051,.033)).rgb;
      vec3 streak=texture2D(grain,p*vec2(.72,.031)).rgb;
      float x=abs(p.x);
      float stains=.138*(wear.r-.5)+.035*(wear.g-.5)+.074*(grainy.b-.5)+.021*(streak.r-.5);
      float ruts=smoothstep(.20,.29,streak.g)*smoothstep(.37,.76,wear.g);
      float fine=pow(grainy.b,8.)*smoothstep(.74,.86,grainy.g);
      vec3 col=deckTint*(1.+stains+.025*ruts)+vec3(.07)*fine;
      col+=vec3(.021,.011,.003)*smoothstep(.17,.69,wear.r)*(1.-smoothstep(.0,5.4,x));
      // Contact with the narrow brass lip, plus its soft shadow cast to the right.
      float edge=(6.45-x);
      float ao=.48*exp(-max(0.,edge)*8.)+.11*exp(-max(0.,edge)*2.75);
      float post=abs(fract((p.y+(p.x+6.44)*.72)/1.5+.5)-.5);
      float shadow=(1.-smoothstep(.08,.23,edge))*.27+(1.-smoothstep(0.,.047,post))*(1.-smoothstep(.23,.37,edge))*.29;
      col*=1.-clamp(ao+shadow*step(p.x,0.),0.,.72);
      gl_FragColor=vec4(col,1.);
  `+finish;
  const skyFrag=shadeHeader+`
    varying vec3 P;
    void main(){
      vec2 uv=vec2(P.x,P.z-distanceTravelled*.39)*vec2(.009,.015);
      vec2 wind=vec2(time*.003,time*.0014);
      vec3 a=texture2D(grain,uv+wind).rgb;
      vec3 b=texture2D(grain,uv*1.89+a.r*.16+wind).rgb;
      float cloud=smoothstep(.27,.78,a.r*.65+b.r*.29+a.g*.17);
      vec3 col=mix(skyTint*.65,steamRim*.91,cloud);
      col+=vec3(.024)*(a.g+b.g-1.);
      gl_FragColor=vec4(col,1.);
  `+finish;
  const plumeVert=`
    #include <common>
    #include <fog_pars_vertex>
    attribute vec4 centre;
    attribute vec4 bed;
    varying vec2 tex;
    varying vec2 tile;
    varying vec3 info;
    void main(){
      tex=uv;
      tile=vec2(mod(bed.z,2.),floor(bed.z*.5));
      info=vec3(bed.w,centre.w,centre.x+position.x*bed.x);
      vec4 mvPosition=modelViewMatrix*vec4(centre.xyz,1.);
      mvPosition.xy+=position.xy*bed.xy;
      gl_Position=projectionMatrix*mvPosition;
      #include <fog_vertex>
    }`;
  const plumeFrag=shadeHeader+`
    uniform sampler2D atlas;
    varying vec2 tex;
    varying vec2 tile;
    varying vec3 info;
    void main(){
      vec2 field=tex*vec2(.81,.64)+vec2(info.y,time*.012);
      vec3 curl=texture2D(grain,field).rgb;
      vec2 uv=tex+vec2(curl.r-.5,curl.g-.5)*vec2(.088,.049);
      if(min(uv.x,uv.y)<.01||max(uv.x,uv.y)>.99)discard;
      vec3 cloud=texture2D(atlas,(uv+tile)*.5).rgb;
      float alpha=cloud.g*info.x*smoothstep(6.36,7.52,abs(info.z));
      if(alpha<.005)discard;
      vec3 shade=mix(steamShade,steamRim,clamp(cloud.r+.056*(curl.g-.5)-.012,0.,1.));
      shade=mix(shade,steamRim,.085*(1.-cloud.g));
      gl_FragColor=vec4(shade,alpha);
  `+finish;
  function atmosphere(scene,u) {
    const mat=new T.ShaderMaterial({uniforms:u,vertexShader:flatVert,fragmentShader:skyFrag,fog:true});
    const floorMesh=new T.Mesh(new T.PlaneGeometry(360,205),mat);
    floorMesh.position.set(0,-24,-64);floorMesh.rotation.x=-PI/2;
    scene.add(floorMesh);
    const rng=random(73744), clouds=[];
    function add(x,y,z,w,h,alpha,wind=1){
      clouds.push({x,y,z,w,h,alpha,wind,tile:floor(rng()*4),phase:rng()*TAU,depth:0});
    }
    for(const sign of [-1,1]) {
      for(let k=0;k<9;k++){
        const z=-k*12;
        add(sign*(9+rng()*11),-13+rng()*3,z,31+rng()*17,17+rng()*4,.83,.71);
        add(sign*(24+rng()*9),-6+rng()*2,z-6,27+rng()*12,13+rng()*6,.95,.85);
        add(sign*(11+rng()*5),-7+rng()*2,z-4,13+rng()*9,10+rng()*2,.78,1.02);
      }
      for(let k=0;k<12;k++) {
        const z=-k*9;
        add(sign*(9+rng()*6),-4.9+rng()*1.6,z,8+rng()*10,6+rng()*4,.73+rng()*.17,1.19);
      }
    }
    for(let k=0;k<4;k++)for(let side of [-1,1]){
      const z=-9-27*k;
      add(side*14,-2.90,z,20,9,.99,1);
      add(side*18,-1.61,z+1.77,13,7,.88,1);
      add(side*13,-.66,z-13.3,19,8,.88,1);
    }
    const plane=new T.PlaneGeometry(1,1);
    const geo=new T.InstancedBufferGeometry();
    geo.index=plane.index;
    geo.setAttribute('position',plane.attributes.position);
    geo.setAttribute('uv',plane.attributes.uv);
    const entry=()=>new T.InstancedBufferAttribute(new Float32Array(4*clouds.length),4).setUsage(T.DynamicDrawUsage);
    const centre=entry(),bed=entry();
    geo.setAttribute('centre',centre);geo.setAttribute('bed',bed);
    const mist=new T.ShaderMaterial({uniforms:u,vertexShader:plumeVert,fragmentShader:plumeFrag,transparent:true,depthWrite:false,fog:true,side:T.DoubleSide});
    mist.forceSinglePass=true;
    const mesh=new T.Mesh(geo,mist);
    mesh.frustumCulled=false;mesh.renderOrder=-12;
    scene.add(mesh);
    return (t,travel)=>{
      for(const p of clouds){
        p.zz=wrap(p.z+travel*p.wind+89,108)-89;
        p.depth=p.zz+p.y*.59;
      }
      clouds.sort((a,b)=>a.depth-b.depth);
      let j=0;
      for(const p of clouds){
        if(p.zz>15||p.zz< -83) continue;
        const opacity=sat((p.zz+83)/16)*sat((15-p.zz)/8);
        centre.setXYZW(j,p.x+sin(t*.104+p.phase)*1.15,p.y+.38*sin(p.phase+t*.216),p.zz,p.phase);
        bed.setXYZW(j,p.w,p.h,p.tile,p.alpha*opacity);
        j++;
      }
      geo.instanceCount=j;centre.needsUpdate=bed.needsUpdate=true;
    };
  }

  // A studio-like sky reflection keeps highlights legible on the small curved
  // parts. The grazing reflection, horizon line and bloom all follow the camera.
  const metalVert=`
    #include <common>
    #include <fog_pars_vertex>
    attribute vec4 alloy;
    varying vec3 n,p,obj;
    varying vec4 coating;
    void main(){
      n=normalize(mat3(modelMatrix)*normal);
      p=(modelMatrix*vec4(position,1.)).xyz;
      obj=position;coating=alloy;
      vec4 mvPosition=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*mvPosition;
      #include <fog_vertex>
    }`;
  const metalFrag=shadeHeader+`
    varying vec3 n,p,obj;
    varying vec4 coating;
    void main(){
      vec3 N=normalize(n);
      vec3 V=normalize(cameraPosition-p);
      vec3 R=reflect(-V,N);
      vec3 L=normalize(vec3(-10.,17.,9.));
      vec3 grainy=texture2D(grain,(obj.xz+obj.y*vec2(.41,.61))*.33).rgb;
      float rough=(grainy.r-.5)*.053+(grainy.g-.5)*.015;
      float h=R.y+rough;
      float light=clamp(dot(L,N),0.,1.);
      float horizon=smoothstep(-.15,.16,h);
      float fresnel=pow(1.-abs(dot(V,N)),3.);
      vec3 base=coating.rgb*metalTint;
      float spec=coating.a;
      float top=1.-smoothstep(.028,.35,abs(h-.52));
      float trim=1.-smoothstep(.007,.104,abs(h-.53));
      float lower=1.-smoothstep(.01,.21,abs(h+.79));
      float side=1.-smoothstep(.006,.16,abs(R.x+.42));
      float flash=pow(max(0.,dot(R,L)),24.);
      vec3 reflected=mix(vec3(.86,.65,.51),vec3(1.,.93,.84),horizon);
      vec3 lustre=mix(reflected,sqrt(base),.42);
      vec3 col=base*(.26+.29*light+.49*horizon+.065*N.y+rough*3.);
      col+=spec*lustre*(.27*top+.29*trim+.072*lower+.17*side+.88*flash+.24*fresnel);
      col+=vec3(1.,.8,.5)*night*spec*.068;
      float mist=(1.-smoothstep(-8.,.32,p.y))*.75+.40*smoothstep(17.,43.,-p.z);
      col=mix(col,mix(steamShade,steamRim,.47),min(.99,mist));
      gl_FragColor=vec4(col,1.);
  `+finish;
  const copper=0x965d42,brass=0xb58a55,ochre=0x8c6543,tobacco=0x704a36;
  const dark=0x392722,oxide=0x59433a,iron=0x524f50,nickel=0xb1967a;
  const xyz=(x,y,z)=>new T.Vector3(x,y,z);
  const X=xyz(1,0,0),Y=xyz(0,1,0),Z=xyz(0,0,1);
  const colourCache=new Map();
  function colour(c) {
    if(!colourCache.has(c))colourCache.set(c,new T.Color(c));
    return colourCache.get(c);
  }
  class Foundry {
    constructor(){this.v=[];this.n=[];this.c=[];this.f=[];this.detail=[];this.fine=false;}
    point(p,n,c,gloss){
      const tint=colour(c);
      this.v.push(p.x,p.y,p.z);this.n.push(n.x,n.y,n.z);
      this.c.push(tint.r,tint.g,tint.b,gloss);
    }
    quad(a,b,c,d,col,gloss=.44){
      const i=this.v.length/3;
      const n=b.clone().sub(a).cross(d.clone().sub(a)).normalize();
      for(const p of [a,b,c,d])this.point(p,n,col,gloss);
      (this.fine?this.detail:this.f).push(i,i+1,i+2,i,i+2,i+3);
    }
    box(p,s,c,gloss=.44,r=0) {
      const u=xyz(cos(r)*s[0]/2,sin(r)*s[0]/2,0);
      const v=xyz(-sin(r)*s[1]/2,cos(r)*s[1]/2,0);
      const w=xyz(0,0,s[2]/2);
      for(const [a,b,d] of [[u,v,w],[v,w,u],[w,u,v]]){
        for(const sign of [-1,1]){
          const at=(x,y)=>p.clone().addScaledVector(a,x*sign).addScaledVector(b,y).addScaledVector(d,sign);
          this.quad(at(-1,-1),at(1,-1),at(1,1),at(-1,1),c,gloss);
        }
      }
    }
    // A lathed profile. Each row gives axial position, radius and the material
    // for the band just completed. Discontinuous normals keep machined edges.
    lathe(p,axis,rows,sides=14) {
      const ex=(Math.abs(axis.z)>.9?X:Z).clone().cross(axis).normalize();
      const ey=axis.clone().cross(ex);
      const directions=Array.from({length:sides},(_,i)=>ex.clone().multiplyScalar(cos(i*TAU/sides)).addScaledVector(ey,sin(i*TAU/sides)));
      for(let k=1;k<rows.length;k++) {
        const [z0,r0]=rows[k-1],[z1,r1,c,gloss=.62]=rows[k];
        const n=this.v.length/3;
        const lo=p.clone().addScaledVector(axis,z0),hi=p.clone().addScaledVector(axis,z1);
        directions.forEach((rad,i)=>{
          const normal=rad.clone().multiplyScalar(z1-z0).addScaledVector(axis,r0-r1).normalize();
          this.point(lo.clone().addScaledVector(rad,r0),normal,c,gloss);
          this.point(hi.clone().addScaledVector(rad,r1),normal,c,gloss);
          const a=n+i*2,b=n+((i+1)%sides)*2;
          (this.fine?this.detail:this.f).push(a,b,b+1,a,b+1,a+1);
        });
      }
    }
    rod(p,q,r,c,gloss=.64,sides=14,cap=false){
      const v=q.clone().sub(p),h=v.length();
      const rows=[[0,r],[h,r,c,gloss]];
      if(cap){rows.unshift([0,0]);rows[1]=[0,r,c,gloss];rows.push([h,0,c,gloss]);}
      this.lathe(p,v.normalize(),rows,sides);
    }
    // Quarter-circle elbows have a continuous tangent at the straight runs.
    elbow(origin,radius,r,u,v,c) {
      const normal=u.clone().cross(v),count=16;
      let previous;
      for(let j=0;j<=10;j++) {
        const theta=j*PI/20;
        const radial=u.clone().multiplyScalar(cos(theta)).addScaledVector(v,sin(theta));
        const centre=origin.clone().addScaledVector(radial,radius);
        const start=this.v.length/3;
        for(let i=0;i<count;i++){
          const a=TAU*i/count;
          const n=radial.clone().multiplyScalar(cos(a)).addScaledVector(normal,sin(a));
          this.point(centre.clone().addScaledVector(n,r),n,c,.74);
          if(j){
            const h=(i+1)%count;
            this.f.push(previous+i,previous+h,start+h,previous+i,start+h,start+i);
          }
        }
        previous=start;
      }
    }
    geometry(){
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(this.v,3));
      g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));
      g.setAttribute('alloy',new T.Float32BufferAttribute(this.c,4));
      // Cull fasteners and machined lips below pixel size as a single draw range.
      g.userData.essential=this.f.length;
      g.setIndex(this.f.concat(this.detail));g.computeBoundingSphere();
      return g;
    }
  }

  function flange(m,p,axis,r,bolts=false) {
    const R=bolts?1.32:1.20;
    m.fine=true;
    m.lathe(p,axis,[
      [-.32*r,r*.97],[-.22*r,r*1.09,oxide],[-.16*r,r*R,brass],
      [-.03*r,r*R,ochre],[0,r*1.09,dark],[.038*r,r*R,dark],
      [.167*r,r*R,brass],[.22*r,r*1.10,brass],[.32*r,r*.977,tobacco]
    ],12);
    if(!bolts){m.fine=false;return;}
    const a=(Math.abs(axis.z)<.9?Z:X).clone().cross(axis),b=axis.clone().cross(a);
    for(let i=0;i<6;i++){
      const t=i*TAU/6;
      const q=p.clone().addScaledVector(a,cos(t)*1.175*r).addScaledVector(b,sin(t)*1.175*r);
      m.rod(q.clone().addScaledVector(axis,-.27*r),q.clone().addScaledVector(axis,.27*r),r*.085,oxide,.41,5,true);
    }
    m.fine=false;
  }
  function mouth(m,p,axis,r) {
    m.lathe(p,axis,[[-r*.18,r*.99],[-r*.12,r*1.09,tobacco],[0,r*1.09,brass],
      [.036*r,r,nickel],[.036*r,r*.834,ochre],[-.83*r,r*.834,dark,.04],[-.83*r,0,0x150f11,0]],18);
  }
  function elbowTube(m,x,y,z,r,span,s,c=ochre) {
    const end=xyz(x+span*s,y,z),ux=xyz(-s,0,0);
    const bend=1.73*r, post=xyz(x,y-bend,z), start=xyz(x+bend*s,y,z);
    m.rod(xyz(x,-22,z),post,r,c,.57);
    m.elbow(xyz(x+bend*s,y-bend,z),bend,r,ux,Y,c);
    m.rod(start,end,r,c,.90,20);
    flange(m,post.clone().addScaledVector(Y,-r*.41),Y,r,true);
    flange(m,post.clone().addScaledVector(Y,-r*4.4),Y,r);
    flange(m,start.clone().addScaledVector(ux,-r*.99),ux,r,true);
    flange(m,start.clone().lerp(end,.35),ux,r);
    flange(m,end.clone().addScaledVector(ux,r*.27),ux,r,true);
    mouth(m,end,ux.clone().negate(),r);
  }
  function stack(m,x,y,z,r,c=ochre) {
    const p=xyz(x,y,z);
    m.rod(xyz(x,-22,z),p,r,c,.59,16);
    flange(m,xyz(x,y-r*2.71,z),Y,r,true);
    flange(m,xyz(x,y-r*6.14,z),Y,r);
    mouth(m,p,Y,r);
  }
  function flywheel(teeth,decorated) {
    const m=new Foundry(),o=xyz(0,0,0);
    const metal=decorated?ochre:tobacco;
    const radial=(a,r,z)=>xyz(r*cos(a),r*sin(a),z);
    const count=teeth*2;
    // Raised rim and recessed annular web.
    m.lathe(o,Z,[[-.075,.745],[-.075,.908,oxide],[-.055,.932,metal],[.055,.932,metal],
      [.075,.907,brass],[.075,.75,metal],[.063,.731,ochre],[-.075,.745,oxide]],count);
    const gap=TAU/teeth;
    for(let i=0;i<teeth;i++) {
      const a=i*gap;
      const p=(r,off,z)=>radial(a+gap*off,r,z);
      const front=[p(.908,-.269,.063),p(1,-.188,.063),p(1,.188,.063),p(.908,.269,.063)];
      const back=front.map(q=>xyz(q.x,q.y,-.063));
      m.quad(...front,metal,.33);
      m.quad(...back.slice().reverse(),oxide,.22);
      for(let j=0;j<3;j++)m.quad(back[j],back[j+1],front[j+1],front[j],j===1?nickel:tobacco,.327);
    }
    // Offset sides and shaded bevels suggest the thickness of the cast spokes.
    const spokes=decorated?6:5;
    for(let i=0;i<spokes;i++) {
      const a=i*TAU/spokes;
      m.box(radial(a,.503,0),[.513,.107,.096],metal,.32,a);
      m.box(radial(a,.507,.051),[.449,.071,.009],ochre,.28,a);
    }
    m.lathe(o,Z,[[-.13,.01],[-.13,.29,oxide],[-.09,.36,metal],[.069,.36,metal],[.09,.34,brass],
      [.09,.294,ochre],[.07,.279,oxide],[.07,.181,tobacco],[.11,.158,brass],[.128,.11,iron],
      [.13,.01,dark]],24);
    m.rod(xyz(0,0,.091),xyz(0,0,.164),.088,iron,.38,8,true);
    m.fine=true;
    for(let i=0;i<8;i++){
      const a=i*TAU/8;
      m.rod(radial(a,.23,.066),radial(a,.23,.103),.026,oxide,.54,6,true);
    }
    return m.geometry();
  }
  // Bridge edge interrupted only by brass uprights, bolt heads and rolled joints.
  function rails() {
    const m=new Foundry();
    for(const s of [-1,1]){
      const x=s*6.443;
      if(s<0)m.box(xyz(0,-.44,0),[12.88,.16,24],dark,.16);
      m.box(xyz(s*6.492,-.27,0),[.138,.62,24],oxide,.27);
      m.box(xyz(s*6.484,-.033,0),[.166,.135,24],ochre,.52);
      m.rod(xyz(x,.299,-12),xyz(x,.299,12),.043,brass,.74,10);
      m.rod(xyz(x,.119,-12),xyz(x,.119,12),.02,ochre,.51,6);
      m.rod(xyz(x+s*.106,-.284,-12),xyz(x+s*.106,-.284,12),.086,copper,.56,8);
      m.fine=true;
      for(let i=-8;i<8;i++){
        const z=1.5*i;
        m.rod(xyz(x,.013,z),xyz(x,.309,z),.041,ochre,.53,8);
        m.rod(xyz(x,.262,z),xyz(x,.342,z),.067,brass,.65,8,true);
        m.box(xyz(x,.063,z),[.136,.121,.138],tobacco,.33);
        if(i%4===0){
          m.box(xyz(x+s*.067,-.296,z),[.268,.72,.226],iron,.53);
          m.box(xyz(x+s*.09,-.571,z),[.338,.12,.278],ochre,.49);
        }
      }
      m.fine=false;
    }
    return m.geometry();
  }

  window.createSkyway=function createSkyway(scene) {
    const u=uniforms(noiseMap());
    const pbr=new T.ShaderMaterial({uniforms:u,vertexShader:metalVert,fragmentShader:metalFrag,side:T.DoubleSide,fog:true});
    const road=new T.Mesh(new T.PlaneGeometry(13,174),new T.ShaderMaterial({
      vertexShader:flatVert,fragmentShader:deckFrag,uniforms:u,fog:true
    }));
    road.rotation.x=-PI/2;road.position.z=-66;scene.add(road);
    const clouds=atmosphere(scene,u);
    const border=new T.Group(), rail=rails(), lowRail=new T.BufferGeometry().copy(rail);
    lowRail.setDrawRange(0,rail.userData.essential);
    for(let k=-1;k<6;k++){
      const part=new T.Mesh(k>1?lowRail:rail,pbr);part.position.z=-24*k;border.add(part);
    }
    scene.add(border);
    const big=flywheel(30,true),small=flywheel(22,false);
    const machines=[],wheels=[],drives=[];
    // A partly recessed drive wheel peeks past the edge of the track.
    for(let i=0;i<4;i++){
      const sign=i%2?1:-1;
      const frame=new T.Group(),wheel=new T.Mesh(small,pbr);
      frame.rotation.y=sign*PI/2;
      frame.position.set(6.76*sign,-1.09,-23.97*i-6.85);
      wheel.scale.setScalar(1.74);
      frame.add(wheel);scene.add(frame);
      drives.push({frame,offset:frame.position.z});
      wheels.push({mesh:wheel,rate:sign*.49,initial:0});
    }
    function assembly(side,offset,pattern,far=false) {
      const group=new T.Group(),m=new Foundry();
      const x=side*(far?22:10.45);
      function wheel(cx,y,z,r,rate,smallOne=false,horizontal=false){
        const mesh=new T.Mesh(smallOne?small:big,pbr);
        mesh.position.set(cx,y,z);mesh.scale.setScalar(r);
        const hinge=new T.Group();
        hinge.position.copy(mesh.position);mesh.position.set(0,0,0);
        hinge.rotation.y=horizontal?0:-side*.19;
        hinge.rotation.x=horizontal?-1.43:-.059;
        hinge.add(mesh);group.add(hinge);wheels.push({mesh,rate,initial:smallOne?.125:0});
        if(horizontal)m.rod(xyz(cx,-22,z),xyz(cx,y,z),r*.35,oxide);
        else{
          m.rod(xyz(cx,y,z-2.6),xyz(cx,y,z+.15),r*.139,iron);
          m.rod(xyz(cx,-22,z-2),xyz(cx,y+.13,z-2),r*.213,iron);
        }
      }
      if(pattern===0) {
        elbowTube(m,x+side*3.08,4.01,.28,.331,5.28,side,0x9a7051);
        elbowTube(m,x+.644*side,1.28,2.62,.303,5.04,side,ochre);
        stack(m,x-.54*side,2.26,1.14,.479);
        stack(m,x+.75*side,3.91,-.78,.124,tobacco);
        stack(m,x+side*4.26,-.52,-4.2,.263,iron);
        wheel(x+side*1.34,-.016,-.36,2.23,.22);
        wheel(x+side*4.43,-2.03,-.27,1.64,-.30,true);
        elbowTube(m,x+side*5.3,-.937,-3.1,.28,6.25,side,oxide);
      } else if(pattern===1){
        stack(m,x+.23*side,3.71,-.89,.504,0x996c4f);
        stack(m,x-.694*side,4.15,.17,.116);
        wheel(x+side*.92,-1.37,-.22,2.28,-.239);
        wheel(x+side*4.18,-2.92,-.22,1.672,.326,true);
        elbowTube(m,x+side*4.3,-.51,-3,.27,4.17,side);
        m.rod(xyz(x,-1.12,-2.46),xyz(x+side*6.71,-1.12,-2.46),.31,tobacco);
      } else if(pattern===2){
        stack(m,x+side*2.07,2.341,-.9,.38,oxide);
        stack(m,x+side*1.1,2.34,-1.22,.139,copper);
        elbowTube(m,x+side*4,2.62,-4.31,.248,5.32,side);
        elbowTube(m,x+side*6.91,1,-2.86,.207,4.44,-side);
        elbowTube(m,x+side*2.11,.538,-3.86,.356,2.23,-side);
        wheel(x+.67*side,-.143,.39,1.91,.301,true);
        wheel(x+4.04*side,-.59,.43,1.64,-.301,true);
      } else {
        wheel(x+.6*side,-.65,-.1,2.21,.218,false,true);
        wheel(x+3.9*side,-.88,-.1,1.62,-.297,true,true);
        stack(m,x+2.5*side,-.22,-2.7,.225);
        stack(m,x+5.3*side,.849,-1.83,.559,copper);
        elbowTube(m,x+1.1*side,-2.68,.6,.326,7,side,iron);
      }
      const geo=m.geometry();
      group.add(new T.Mesh(geo,pbr));scene.add(group);
      machines.push({group,offset,far,geo});
    }
    for(let i=0;i<4;i++) {
      assembly(-1,-14-i*24,[0,2,1,3][i]);
      assembly(1,-13-i*24,[1,3,0,2][i]);
    }
    assembly(-1,-28,2,true);assembly(1,-29,0,true);
    let current=-1;
    function update(t,travel,chapter=0) {
      if(current!==chapter) {
        current=chapter;
        const p=palette[chapter]||palette[0];
        ['skyTint','steamShade','steamRim','deckTint','metalTint'].forEach((key,i)=>u[key].value.set(p[i]));
        u.night.value=chapter===3?1:0;
      }
      u.time.value=t;u.distanceTravelled.value=travel;
      clouds(t,travel);
      border.position.z=wrap(travel,24);
      for(const d of drives)d.frame.position.z=wrap(travel+d.offset+78,96)-78;
      for(const w of wheels)w.mesh.rotation.z=w.initial+t*w.rate;
      for(const m of machines){
        const z=wrap(travel+m.offset+76,96)-76;
        m.group.position.z=z;
        m.group.visible=z<12;
        m.geo.setDrawRange(0,m.far||z < -31?m.geo.userData.essential:Infinity);
      }
    }
    update(0,0,0);
    return {update};
  };
})();
