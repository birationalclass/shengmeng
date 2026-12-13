/* The causeway is made of reusable 24 m sections. Shores and their shallow-water
   map share a longer repeat, so an island and its breakers always move together. */
(function () {
  'use strict';
  const T = window.THREE;
  const SEA = -2.15, LOOP = 144, TAU = 2 * Math.PI;
  const { sin, cos, floor, min, max } = Math;
  const mod = (x, n) => x - floor(x / n) * n;
  const clamp = x => max(0, min(1, x));
  const colors = new Map();
  function rgb(c) {
    if (!colors.has(c)) colors.set(c, new T.Color(c).toArray());
    return colors.get(c);
  }
  function randomSource(seed) {
    return () => ((seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296);
  }

  // Bake all the pieces of a landmark into one buffer with flat, coloured facets.
  class Batch {
    constructor() { this.p = []; this.c = []; }
    tri(a, b, c, ca, cb = ca, cc = ca) {
      this.p.push(...a, ...b, ...c);
      this.c.push(...rgb(ca), ...rgb(cb), ...rgb(cc));
    }
    quad(a, b, c, d, left, right = left) {
      this.tri(a, b, c, left, left, right);
      this.tri(c, d, a, right, right, left);
    }
    box(x, y, z, w, h, l, color) {
      const a = x - w / 2, b = x + w / 2, c = z - l / 2, d = z + l / 2;
      const ring = Y => [[a,Y,c],[a,Y,d],[b,Y,d],[b,Y,c]];
      const low = ring(y - h / 2), high = ring(y + h / 2);
      this.band(low, high, color);
      this.quad(...high, color);
      this.quad(...low.reverse(), color);
    }
    band(a, b, color) {
      for (let i = 0; i < a.length; i++) {
        const n = (i + 1) % a.length;
        this.quad(a[i], a[n], b[n], b[i], color);
      }
    }
    // Rows are [height, radius, colour of the band below, optional x offset].
    shape(x, y, z, rows, sides = 8, aspect = 1, phase = 0) {
      let prev;
      for (const [h, r, col, dx = 0] of rows) {
        const next = [];
        for (let i = 0; i < sides; i++) {
          const theta = phase + TAU * i / sides;
          next.push([x + dx + cos(theta) * r, y + h, z + sin(theta) * r * aspect]);
        }
        if (prev) this.band(prev, next, col);
        prev = next;
      }
      this.quadCap(prev, rows[rows.length - 1][2]);
    }
    quadCap(ring, color) {
      for (let i = 2; i < ring.length; i++) this.tri(ring[0], ring[i-1], ring[i], color);
    }
    rod(a,b,r,c,sides=6) {
      const v=new T.Vector3().fromArray(b).sub(new T.Vector3().fromArray(a)).normalize();
      const u=new T.Vector3(0,1,0);
      if(Math.abs(v.y)>.96)u.set(1,0,0);
      u.cross(v).normalize();
      const h=v.clone().cross(u);
      const ring=p=>Array.from({length:sides},(_,i)=>{
        const t=i*TAU/sides;
        return [p[0]+r*(cos(t)*u.x+sin(t)*h.x),p[1]+r*(cos(t)*u.y+sin(t)*h.y),p[2]+r*(cos(t)*u.z+sin(t)*h.z)];
      });
      const lo=ring(a),hi=ring(b);
      this.band(lo,hi,c);this.quadCap(lo,c);this.quadCap(hi,c);
    }
    // Circular moulding in the XY plane. A tilt of π/2 lays it flat on the bridge.
    orbit(x,y,z,r,t,c,tilt=0,n=36) {
      const ring=(u,v)=>Array.from({length:n},(_,i)=>{
        const a=i*TAU/n,h=sin(a)*u;
        return [x+cos(a)*u,y+h*cos(tilt)-v*sin(tilt),z+h*sin(tilt)+v*cos(tilt)];
      });
      const A=ring(r-t,-t*.66),B=ring(r+t,-t*.66),C=ring(r+t,t*.66),D=ring(r-t,t*.66);
      this.band(A,B,c);this.band(B,C,c);this.band(C,D,c);this.band(D,A,c);
    }
    geometry() {
      const geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.Float32BufferAttribute(this.p, 3));
      geo.setAttribute('color', new T.Float32BufferAttribute(this.c, 3));
      geo.computeVertexNormals();
      geo.computeBoundingSphere();
      return geo;
    }
  }

  const roads=[
    [0xd2e5e3,0xbbd6dc,0x246690,0x258ab7,0xffbd37,0xfff8d9,0x91beca],
    [0xb89a96,0x8b7085,0x402762,0xde5d39,0xff9c1c,0xffd592,0x675678],
    [0xc2ebff,0x97cfeb,0x224099,0x3051e8,0x28ffed,0xeeffff,0x499ed8],
    [0x4b4f91,0x3a3a78,0x221652,0x6626c9,0xe766ff,0xffcb62,0x726acb]
  ];
  function causeway(chapter) {
    const [base,edge,navy,paint,gilt,white,steel]=roads[chapter];
    const m = new Batch();
    const strip = (x1, x2, z1, z2, y, color, end = color) =>
      m.quad([x1,y,z1], [x1,y,z2], [x2,y,z2], [x2,y,z1], color, end);
    m.box(0,-.39,0,13.2,.72,24,0x93aabb);
    m.box(0,-.79,0,12.9,.17,24,navy);
    for (const side of [-1, 1]) {
      const box = (x,y,z,w,h,l,c) => m.box(side*x,y,z,w,h,l,c);
      strip(0, side*5.55, -12, 12, 0, base, edge);
      strip(side*5.55, side*6.6, -12, 12, 0, edge, steel);
      strip(side*5.88, side*5.97, -12, 12, .008, white);
      strip(side*5.68, side*5.73, -12, 12, .008, gilt);
      box(6.39,-.045,0,.42,.09,24,navy);
      box(6.4,.072,0,.4,.15,24,white);
      box(6.54,.36,0,.095,.09,24,steel);
      box(6.54,.42,0,.11,.04,24,white);
      box(6.67,-.31,0,.15,.16,24,gilt);
      box(6.72,-.54,0,.14,.105,24,paint);
      for (let z=-12; z<12; z+=3) {
        strip(side*2.075,side*2.225,z+.53,z+2.36,.01,white);
        box(6.395,.09,z+.75,.425,.16,1.48,paint);
        box(6.54,.255,z+.75,.12,.36,.135,0xe4f2fa);
        box(6.69,-.42,z+.75,.25,.48,.105,navy);
        if (z % 6 === 0) {
          box(6.54,.46,z+.75,.16,.10,.22,gilt);
          box(6.54,.46,z+.865,.112,.052,.018,0xfff9bc);
        }
      }
      for (const z of [-6, 6]) {
        box(5.65,-1.59,z,1.15,1.88,1.08,steel);
        box(5.65,-1.04,z,1.47,.35,1.37,navy);
        if(chapter===0) {
          m.orbit(side*4.58,.008,z,.70,.019,steel,Math.PI/2,24);
          m.orbit(side*4.58,.009,z,.46,.015,white,Math.PI/2,24);
          for(let i=0;i<6;i++) {
            const a=i*TAU/6;
            box(4.58+cos(a)*.7,.014,z+.7*sin(a),.08,.006,.078,gilt);
          }
        } else if(chapter===1) {
          for(const d of [-1,1]){
            m.rod([side*4.33,.012,z+1.06],[side*(4.33+d*.76),.012,z-.72],.045,gilt,4);
            m.orbit(side*(4.33+d*.76),.01,z-1.06,.3,.028,white,Math.PI/2,12);
          }
          box(4.33,.01,z+3.49,.082,.012,4.96,steel);
        } else {
          for(let i=0;i<6;i++) {
            box(4.32,.009,z-5+i*2,2.55,.008,.032,steel);
            box(4.32,.014,z-5+i*2,.098,.012,.117,white);
          }
          for(const x of [3.13,4.32,5.51]) box(x,.009,z,.035,.009,11.99,steel);
          if(chapter===3) {
            for(const d of [-1,1])m.rod([side*4.32,.013,z],[side*(4.32+d*.96),.013,z+1.6],.042,gilt,4);
          }
        }
      }
    }
    for (const z of [-9, -3, 3, 9]) strip(-6.2,6.2,z,z+.024,.003,edge);
    return m.geometry();
  }

  // The red and green channels hold seamless soft noise and cell distance.
  // Blue holds the distance to the nearest Voronoi edge, for the caustics.
  function ripples() {
    const rand = randomSource(7233), n = 256;
    const pixels = new Uint8Array(n*n*4);
    const jitter = Float32Array.from({length: 16*16*3}, rand);
    const smooth = t => t*t*(3-2*t);
    const mix = (a,b,t) => a+(b-a)*t;
    const at = (x,y) => 3*((x&15)+16*(y&15));
    for (let j=0; j<n; j++) for (let i=0; i<n; i++) {
      const x=i/16, y=j/16, X=floor(x), Y=floor(y);
      let a=10,b=10;
      for (let v=Y-1; v<=Y+1; v++) for (let u=X-1; u<=X+1; u++) {
        const id=at(u,v);
        const dx=u+.1+.8*jitter[id]-x, dy=v+.1+.8*jitter[id+1]-y;
        const d=dx*dx+dy*dy;
        b=min(b,max(d,a)); a=min(d,a);
      }
      const k=(j*n+i)*4;
      const lerp = row => mix(jitter[at(X,row)+2],jitter[at(X+1,row)+2],smooth(x-X));
      pixels[k]=255*mix(lerp(Y),lerp(Y+1),smooth(y-Y));
      pixels[k+1]=255*clamp(1-Math.sqrt(a));
      pixels[k+2]=255*clamp(1-(Math.sqrt(b)-Math.sqrt(a))*4.4);
      pixels[k+3]=255;
    }
    return texture(pixels,n,n,true);
  }
  function texture(data,w,h,repeatX) {
    const map=new T.DataTexture(data,w,h);
    map.wrapS=repeatX ? T.RepeatWrapping : T.ClampToEdgeWrapping;
    map.wrapT=T.RepeatWrapping;
    map.magFilter=T.LinearFilter;
    map.minFilter=T.LinearMipmapLinearFilter;
    map.generateMipmaps=true;
    map.needsUpdate=true;
    return map;
  }
  function shallows(islands, boats) {
    const w=384, h=576;
    const pixels=new Uint8Array(w*h*4);
    for (const [x,z,r] of islands) {
      const R = r + 5;
      for(let j=floor((z-R)*4);j<(z+R)*4;j++) for(let i=floor((x-R)*4)+w/2;i<(x+R)*4+w/2;i++) {
        if (i<0 || i>=w) continue;
        const dx=(i+.5-w/2)*.25-x, dz=((j+.5)*.25-z)/.82;
        const d=Math.sqrt(dx*dx+dz*dz)-r;
        const k=4*(i+w*mod(j,h));
        pixels[k]=max(pixels[k],255*clamp((5-d)/6));
      }
    }
    // Store contact shadows and reflections in the remaining colour channels.
    // Their coordinates follow scrolling scenery, while the ripples move freely.
    for (const {x,z,angle,small} of boats) {
      const rx=small ? .63 : 1.74, rz=small ? .59 : .78;
      for(let j=floor((z-3)*4);j<(z+4)*4;j++) for(let i=floor((x-3)*4)+w/2;i<(x+3)*4+w/2;i++) {
        const dx=(i+.5-w/2)*.25-x, dz=(j+.5)*.25-z;
        const k=4*(i+w*mod(j,h));
        const u=(dx*cos(angle)-dz*sin(angle))/rx, v=(dx*sin(angle)+dz*cos(angle))/rz;
        pixels[k+1]=255*clamp(1.28-.85*(u*u+v*v));
        const t=dz/(small?1.12:3.45);
        const spread=rx*(1.02-max(0,t)*.76);
        pixels[k+2]=255*clamp(1-(dx*dx/(spread*spread)))*clamp(1-t)*clamp(t*6);
      }
    }
    return texture(pixels,w,h,false);
  }
  const palettes = [
    [0x087fbf,0x21d9e2,0x85f7e3],
    [0x5e2970,0xe46373,0xffc165],
    [0x3256b6,0x3bbaed,0x87ecff],
    [0x1c1644,0x38339c,0xab65ff],
  ];
  function ocean(scene, islands, boats) {
    const uniforms = Object.assign(T.UniformsUtils.clone(T.UniformsLib.fog), {
      waves:{value:ripples()}, coast:{value:shallows(islands, boats)},
      deep:{value:new T.Color()}, aqua:{value:new T.Color()}, sand:{value:new T.Color()},
      time:{value:0}, travel:{value:0}
    });
    const mat = new T.ShaderMaterial({
      uniforms, fog:true,
      vertexShader: `
        #include <common>
        #include <fog_pars_vertex>
        varying vec2 sea;
        void main() {
          sea = (modelMatrix * vec4(position,1.)).xz;
          vec4 mvPosition = modelViewMatrix * vec4(position,1.);
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader: `
        #include <common>
        #include <fog_pars_fragment>
        varying vec2 sea;
        uniform sampler2D waves, coast;
        uniform float time, travel;
        uniform vec3 deep, aqua, sand;
        void main() {
          vec2 p = sea - vec2(0.,travel);
          vec2 drift = vec2(time*.012, time*.019);
          vec3 swell = texture2D(waves, p*vec2(.017,.024) + drift*.32).rgb;
          vec2 warp = (swell.rg-.5)*.038;
          vec3 caustic = texture2D(waves,p*vec2(.037,.059) + warp + drift*.24).rgb;
          vec3 wave = texture2D(waves,p*vec2(.041,.175) + warp*.72 - drift).rgb;
          vec3 glint = texture2D(waves,p*vec2(.078,.254) - warp + drift*.88).rgb;
          vec3 bank = texture2D(coast,p/vec2(96.,144.)+vec2(.5,0.)).rgb;
          float beach = bank.r;
          float depth = clamp(.21 + .32*swell.r + .14*caustic.r + .10*wave.r - abs(sea.x)*.006,0.,1.);
          vec3 col = mix(deep,aqua,depth);
          col = mix(col,sand,smoothstep(.04,1.,beach)*.92);
          col += vec3(.07,.13,.13)*caustic.b*(.26+.8*beach)*swell.r;
          float shimmer = smoothstep(.76,.91,.48*wave.g+.34*glint.g+.18*wave.r);
          float fleck = smoothstep(.68,.85,glint.g)*smoothstep(.56,.86,wave.r);
          col += vec3(.19,.28,.32)*smoothstep(.56,.87,wave.g)*glint.r;
          col = mix(col,vec3(.94,1.,1.),clamp(shimmer+fleck,0.,1.));
          float line = beach+.041*(wave.r-.5)+.034*(caustic.g-.5);
          float crest = .72 + .022*sin(time*1.9);
          float foam = smoothstep(.78,.825,line)+.73*(1.-smoothstep(.001,.022,abs(line-crest)));
          float rim = bank.g + .16*(wave.r-.5);
          foam += .9*(1.-smoothstep(.012,.118,abs(rim-.29)));
          col = mix(col,vec3(.015,.16,.28),.84*bank.g);
          col = mix(col,vec3(1.,.86,.66),bank.b*smoothstep(.2,.78,glint.r)*.72);
          col = mix(col,vec3(.91,1.,.98),clamp(foam,0.,1.));
          float shadow = 1.-smoothstep(6.2,7.25,abs(sea.x-1.15)+.2*wave.r);
          col *= mix(vec3(1.),vec3(.28,.55,.69),shadow);
          gl_FragColor = vec4(col,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          #include <fog_fragment>
        }`
    });
    const sea = new T.Mesh(new T.PlaneGeometry(310,180),mat);
    sea.rotation.x=-Math.PI/2; sea.position.set(0,SEA,-69);
    scene.add(sea);
    let last=-1;
    return (time,travel,chapter) => {
      uniforms.time.value=time;
      uniforms.travel.value=travel;
      if (chapter===last) return;
      last=chapter;
      const colors=palettes[chapter] || palettes[0];
      uniforms.deep.value.set(colors[0]);
      uniforms.aqua.value.set(colors[1]);
      uniforms.sand.value.set(colors[2]);
    };
  }

  function palm(m,x,y,z,h,lean,rng) {
    const bend=lean*h*.23;
    m.shape(x+.06*h,y+.005,z-.05*h,[[0,.138*h],[.003,.14*h,0x75b740]],8,.69);
    m.shape(x,y,z,[[0,.065*h],[.3*h,.045*h,0x9d6342,bend*.1],
      [.7*h,.034*h,0xc78c53,bend*.53],[h,.037*h,0xb37647,bend]],6);
    const start=rng()*TAU;
    for(let k=0;k<10;k++) {
      const a=start+k*2.4, length=h*(k<6 ? .67 : .46), rise=k<6 ? .22 : .44;
      const leaf=(along,width,up) => [
        x+bend+length*(cos(a)*along-sin(a)*width),y+h+length*up,
        z+length*(sin(a)*along+cos(a)*width)];
      const base=leaf(0,0,0), ridge=leaf(.44,0,rise), tip=leaf(1,0,rise-.28-rng()*.2);
      for(const sign of [-1,1]) {
        const edge=leaf(.5,sign*.158,rise-.095);
        const c=sign<0 ? (k<6?0x179659:0x58b83b) : (k<6?0x4ac245:0x9ad836);
        m.tri(base,ridge,edge,c);
        m.tri(ridge,tip,edge,c);
      }
    }
  }
  function tower(m,y) {
    const navy=0x254769, red=0xef4536, white=0xfff9e7;
    m.shape(.45,y+.004,-.38,[[0,1.41],[.003,1.41,0x6eae3c]],10,.89);
    m.shape(0,y,0,[[0,1.16],[.32,1.16,navy],[.32,1,white],[1.4,.89,white],
      [2.44,.8,red],[3.5,.71,white],[4.55,.63,red],[4.55,.96,navy],
      [4.75,.96,navy],[4.75,.56,white],[5,.56,white],[5.83,.56,0xffdd60],
      [5.83,.77,red],[5.97,.77,red],[6.47,.08,red],[6.83,.04,navy]],12);
    m.box(0,y+.86,.95,.39,1.04,.1,navy);
    for (const side of [-1,1]) m.box(.77*side,y+2.92,0,.08,.47,.25,navy);
    for (let i=0;i<8;i++) {
      const a=i*TAU/8;
      m.box(.55*cos(a),y+5.41,.55*sin(a),.072,.85,.072,navy);
      m.box(.88*cos(a),y+4.97,.88*sin(a),.05,.47,.05,navy);
    }
    const rail = a => [.9*cos(a), y+5.2, .9*sin(a)];
    for (let i=0;i<8;i++) {
      const a=rail(i*TAU/8), b=rail((i+1)*TAU/8);
      m.quad(a,b,[b[0],b[1]+.065,b[2]],[a[0],a[1]+.065,a[2]],navy);
    }
  }
  function rock(m,x,y,z,r,rng) {
    const height=r*(.71+.5*rng());
    const light=rng()>.5;
    m.shape(x,y,z,[[0,r],[height*.58,.9*r,light?0x7695a5:0x487995,.17*r],
      [height,.52*r,light?0xa9b8b2:0x64879d,.02*r]],6,.8,rng());
  }
  function island(radius,kind,rng) {
    const m=new Batch(), r=radius, top=min(1.08,.25+r*.16);
    if(kind==='reef') {
      rock(m,0,-.35,0,r,rng);
      rock(m,.79*r,-.19,.28*r,.49*r,rng);
      return m.geometry();
    }
    m.shape(0,0,0,[[-.48,r*1.09],[.28,r*.98,0xe7bb77],[top-.12,r*.77,0xffdf97],
      [top-.12,r*.68,0xe2c26a],[top,r*.64,0x9fda50]],14,.82);
    if (kind==='tower') {
      tower(m,top);
      palm(m,-.4*r,top,-.04*r,2.35,-1,rng);
    } else {
      palm(m,-.16*r,top,-.12*r,min(4.75,r*1.12),-.9,rng);
      if(r>2.7) palm(m,.29*r,top,.04*r,min(3.75,r*.78),1.12,rng);
    }
    for(let i=0;i<7;i++) {
      const a=i*2.4, size=r*(.065+.09*rng());
      m.shape(.54*r*cos(a),top-.1,.4*r*sin(a),[[0,size],[size*.61,.85*size,
        i%2 ? 0x36ac60 : 0x66bc34],[size*.94,.4*size,0x89cf3e]],6);
    }
    for(let i=0;i<5;i++){
      const a=TAU*rng();
      rock(m,.94*r*cos(a),-.03,.76*r*sin(a),r*(.08+.13*rng()),rng);
    }
    return m.geometry();
  }
  function sailboat(accent) {
    const m=new Batch(), white=0xfffdf1;
    m.shape(0,0,0,[[-.22,1.07],[.24,1.47,0x275481],[.34,1.56,accent],
      [.57,1.66,white],[.57,1.45,0xbc814b]],8,.34);
    m.box(-.07,2.11,0,.06,3.18,.06,0x4b6380);
    m.tri([-.07,3.7,0],[-.69,3.53,0],[-.07,3.36,0],accent);
    m.tri([-.16,3.18,0],[-1.24,.77,0],[-.16,.77,.1],white);
    for (let i=0;i<4;i++) {
      const edge=(j,out) => [.017+j*.333*out,3.41-j*.66,.17*sin(j*.785)];
      m.quad(edge(i,0),edge(i,1),edge(i+1,1),edge(i+1,0),i%2?white:accent);
    }
    return m.geometry();
  }
  function buoy() {
    const m=new Batch(), red=0xf54433, dark=0x375e76;
    m.shape(0,0,0,[[-.19,.45],[.14,.52,dark],[.28,.49,red],
      [.49,.33,0xfff9f0],[.86,.17,red],[.96,.17,dark],[1.13,.126,0xffd33d]],8);
    return m.geometry();
  }

  const gold=0xffb02c, azure=0x03497d, bronze=0xa35326, ivory=0xffefb5;
  const ice=0x71edff, mint=0x72ffc7, ink=0x232153, violet=0xb66fff;
  const facePlane=new T.PlaneGeometry(1,1);
  function plaque(label,border,clock=0) {
    const canvas=document.createElement('canvas');
    const n=clock?512:256;
    canvas.width=canvas.height=n;
    const c=canvas.getContext('2d');
    c.translate(n/2,n/2);
    c.scale(n/256,n/256);
    const g=c.createRadialGradient(0,-8,10,0,-8,134);
    g.addColorStop(0,'#15638d');g.addColorStop(.77,'#112e63');g.addColorStop(1,'#040e40');
    c.fillStyle=g;c.beginPath();c.arc(0,0,127,0,TAU);c.fill();
    c.strokeStyle='#'+border.toString(16).padStart(6,'0');c.lineWidth=6;c.stroke();
    c.fillStyle='#fffedd';c.textAlign='center';c.textBaseline='middle';
    if(clock) {
      c.font='bold '+(clock>20?13:clock>12?17:23)+'px Arial';
      for(let i=0;i<clock;i++) {
        const a=TAU*i/clock;
        c.save();c.rotate(a);
        c.fillStyle='#f8c452';c.fillRect(-1.87,-122,3.74,11);
        c.restore();
        c.fillText(i,95*sin(a),-95*cos(a));
      }
      c.beginPath();c.arc(0,0,74,0,TAU);c.lineWidth=1.5;c.stroke();
      c.font='bold 39px "Cambria Math","Segoe UI Symbol",Arial';
      c.fillText(label,0,1,132);
      for(let i=0;i<4;i++){
        c.rotate(Math.PI/2);c.fillStyle='#ffdb62';c.beginPath();
        c.moveTo(0,-68);c.lineTo(6,-50);c.lineTo(-6,-50);c.fill();
      }
    } else {
      c.font='bold 158px "Cambria Math","Segoe UI Symbol",Arial';
      c.fillText(label,0,6,195);
    }
    const tex=new T.CanvasTexture(canvas);
    tex.colorSpace=T.SRGBColorSpace;
    return new T.MeshBasicMaterial({map:tex,alphaTest:.5});
  }
  function emblem(group,mat,x,y,z,r) {
    const mesh=new T.Mesh(facePlane,mat);mesh.scale.set(r*2,r*2,1);
    mesh.position.set(x,y,z);group.add(mesh);return mesh;
  }
  function jewel(m,x,y,z,r,c) {
    m.shape(x,y,z,[[-r*1.5,.02],[-.12*r,r,c],[.67*r,r*.84,c],[1.69*r,.025,ivory]],5);
  }
  function glacier(m,x,y,z,h,r,i) {
    const c=[0x2e9ee8,0x2846bc,0x754be0][i%3];
    const d=[0x82f8ff,0x57c7ff,0xb695ff][i%3];
    m.shape(x,y,z,[[0,r],[h*.73,r*.82,c],[h*.89,r*.62,d],[h,r*.02,0xe7ffff,r*.28]],6,.84,.1);
    m.shape(x,y+h*.26,z,[[0,r],[.065,r,ice]],6,.84,.1);
  }
  function spire(m,x,y,z,w,h,i) {
    const edge=i%3===0?mint:i%3===1?0xffb34c:0xff30d6;
    m.box(x,y+h*.45,z,w,h*.9,w,ink);
    m.box(x,y+h*.92,z,w*.74,h*.16,w*.74,0x6d44bf);
    for(let k=0;k<4;k++) {
      const a=(k+.5)*TAU/4;
      m.box(x+w*.70*cos(a),y+.46*h,z+w*.70*sin(a),.052,h*.9,.054,edge);
    }
    for(let k=0;k<h-.7;k+=.61) {
      m.box(x,y+.41+k,z,w*1.01,.063,w*1.01,k<2?0x6454ac:edge);
    }
    m.box(x,y+h,z,w*.79,.095,w*.79,edge);
    m.box(x,y+h+.21,z,.05,.51,.05,ivory);
  }
  function outpost(r,chapter,rng,port=false) {
    const m=new Batch(),stone=[azure,0x622550,0x0688db,ink][chapter];
    const top=[0xfbd28a,0xd07a58,0xd3feff,0x5938ac][chapter];
    m.shape(0,0,0,[[-.62,r*1.1],[.48,r*.94,stone],[.54,r*.95,top],[.78,r*.84,top]],10,.82);
    if(chapter===0) {
      palm(m,-r*.57,.77,.1,r*.74,-.6,rng);
      palm(m,r*.58,.77,-.11,r*.58,.82,rng);
    }
    if(chapter===1) {
      for(let i=0;i<5;i++){
        const x=(i-2)*.29*r;
        m.shape(x,.73,-.4,[[0,r*.174],[rng()*(port?1.2:2.87)+.52,r*.17,0x85355a]],6);
      }
      m.shape(0,.28,0,[[0,.99*r],[.07,.99*r,gold]],10,.82);
    }
    if(chapter===2)for(let i=0;i<9;i++) {
      const a=TAU*i/9;
      const limit=port && sin(a)>=0?.47:1;
      glacier(m,.62*r*cos(a),.59,r*.51*sin(a),(.24+rng()*.87)*r*limit,r*(.12+.1*rng()),i);
    }
    if(chapter===3)for(let i=0;i<7;i++){
      const a=i*TAU/7;
      const limit=port ? (sin(a)>=0?.22:.58):1;
      spire(m,.53*r*cos(a),.68,.45*r*sin(a),r*.21,(.36+rng()*1.25)*r*limit,i);
    }
    return m.geometry();
  }
  // Each horizon landmark is repeated along the route from the same baked mesh.
  function landmark(chapter,material,clock) {
    const group=new T.Group(),m=new Batch(),moving=new Batch();
    const [base,edge,tone,paint,lit]=roads[chapter];
    m.shape(0,.7,0,[[0,2.33],[.28,2.26,tone],[.38,2.29,lit],[.79,1.85,paint],[.92,1.81,lit]],12,.62);
    const h=5.11;
    if(chapter===0) {
      m.shape(0,1.56,0,[[0,1.49],[.4,1.35,bronze],[.58,1.47,gold],[.89,1.12,azure]],12);
      m.rod([0,h,-.31],[0,h,.01],2.66,azure,42);
      m.orbit(0,h,.014,2.55,.17,gold);
      m.orbit(0,h,.15,2.33,.058,ivory);
      m.orbit(0,h,.10,2.20,.044,ice);
      m.orbit(0,h,-.32,3.01,.078,azure);
      for(let i=0;i<12;i++) {
        const a=TAU*i/12;
        m.rod([2.62*sin(a),h+2.62*cos(a),-.24],[3*sin(a),h+3*cos(a),-.24],.066,gold);
        jewel(m,3*sin(a),h+3*cos(a),-.28,i%3?.116:.195,i%3?gold:mint);
      }
      emblem(group,clock,0,h,.126,2.21);
      moving.orbit(0,0,0,2.83,.056,gold,0,36);
      for(let i=0;i<3;i++)jewel(moving,2.83*cos(i*TAU/3),2.83*sin(i*TAU/3),0,.198,mint);
    } else if(chapter===1){
      // The two canonical quotient maps branch out of the same ring.
      for(const s of [-1,1]) {
        m.rod([0,2.43,0],[s*1.56,5.58,0],.314,ink);
        m.rod([0,2.43,.27],[s*1.56,5.58,.27],.097,gold);
        m.orbit(s*2.06,6.58,0,1.1,.145,0x752c86);
        m.orbit(s*2.06,6.58,.15,1.009,.083,ice);
        m.orbit(s*2.06,6.58,.073,1.35,.045,gold);
        emblem(group,plaque(s<0?'R/I':'R/J',ice),s*2.06,6.58,.304,.946);
        for(let k=0;k<5;k++){
          const u=k/4;
          m.box(s*(.93+u*.49),4.34+u*.99,.47,.25,.17,.22,ivory);
        }
      }
      m.orbit(0,2.95,.2,1.56,.244,ink);
      m.orbit(0,2.95,.4,1.51,.117,gold);
      emblem(group,plaque('R',gold),0,2.95,.566,1.381);
      moving.orbit(0,0,0,1.89,.048,0xffdcb7);
      for(let i=0;i<6;i++)jewel(moving,1.89*cos(i*TAU/6),1.89*sin(i*TAU/6),0,.144,gold);
    } else {
      const frosty=chapter===2;
      // An integral polynomial and a Gaussian division step, both on integer grids.
      const grid=frosty?0x346bd1:0x7266e0, axis=frosty?azure:gold;
      const unit=frosty?1.38:.85, width=frosty?2:3;
      const origin=frosty?3.78:4.82;
      const pos=(x,y,z=.2)=>[unit*x,origin+unit*y,z];
      m.box(0,2.27,-.04,.51,1.71,.43,paint);
      for(let i=-width;i<=width;i++){
        const low=frosty?-1:-3;
        m.rod(pos(i,low,0),pos(i,3,0),i?.039:.088,i?grid:axis,4);
        if(i>=low)m.rod(pos(-width,i,0),pos(width,i,0),i?.039:.088,i?grid:axis,4);
        if(!frosty) for(let j=-3;j<=3;j++) {
          const big=(Math.abs(i)+Math.abs(j))%3===0;
          const p=pos(i,j,.093);
          m.box(...p,big?.208:.105,big?.208:.105,.1,big?ivory:mint);
        }
      }
      if(frosty) {
        m.rod(pos(-width,3,0),pos(width,3,0),.039,grid,4);
        const g=x=>pos(x,x*x-1);
        for(let i=-16;i<16;i++)m.rod(g(i/8),g((i+1)/8),.124,0xff7818,6);
        for(let x=-2;x<=2;x++)jewel(m,...g(x),.23,0xffca31);
        emblem(group,plaque('x²−1',mint),0,7.23,.232,1.01);
      } else {
        // 3+2i = (1+2i)(1-i) + i
        m.rod(pos(0,0),pos(3,2),.085,0xff42cb);
        m.rod(pos(0,0),pos(3,1),.088,mint);
        m.rod(pos(3,1),pos(3,2),.095,ivory);
        for(const p of [pos(0,0),pos(3,1),pos(3,2)])jewel(m,...p,.15,gold);
        emblem(group,plaque('ℤ[i]',gold),-1.68,6.44,.42,1.071);
      }
      moving.orbit(0,0,0,1.21,.062,frosty?gold:mint);
      jewel(moving,1.21,0,0,.172,ivory);
    }
    group.add(new T.Mesh(m.geometry(),material));
    const spin=new T.Mesh(moving.geometry(),material);
    spin.position.set(chapter===3?-1.68:0,[h,2.95,7.23,6.44][chapter],.52);
    group.add(spin);
    return group;
  }

  const zoneInk=[0x00e6aa,0xffb101,0xca62ff,0x339bff];
  function nightSky() {
    const sky=new T.Group(),rng=randomSource(1489);
    const dots=[],shine=new Batch();
    for(let i=0;i<480;i++){
      const x=(rng()-.5)*170, y=1+rng()*24,z=-52-rng()*44;
      if(Math.abs(x)<9)continue;
      dots.push(x,y,z);
      if(i%8===0) {
        const r=.14+rng()*.24;
        const c=i%3===0?gold:i%3===1?ice:ivory;
        shine.quad([x-r,y,z],[x,y-r*.21,z],[x+r,y,z],[x,y+r*.21,z],c);
        shine.quad([x-r*.18,y,z],[x,y-r*1.48,z],[x+r*.18,y,z],[x,y+r*1.48,z],c);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(dots,3));
    sky.add(new T.Points(g,new T.PointsMaterial({color:0xc2b0ff,fog:false,size:1.48,sizeAttenuation:false})));
    sky.add(new T.Mesh(shine.geometry(),new T.MeshBasicMaterial({fog:false,vertexColors:true,side:T.DoubleSide})));
    return sky;
  }
  function mechanism(i,material) {
    const group=new T.Group(), m=new Batch();
    const trim=zoneInk[i], stone=[0x047678,bronze,0x4b248f,0x144a9a][i];
    m.shape(0,-1.93,0,[[0,1.01],[1.56,.86,stone],[1.62,1.09,trim],[2.02,1.12,ink],
      [2.18,1.16,stone],[2.31,1.05,trim]],8);
    if(i===0) {
      m.shape(0,.37,0,[[0,.50],[.56,.88,azure],[.72,.95,mint],[.79,.74,ice]],10);
      for(let j=0;j<6;j++) {
        const a=j*TAU/6;
        const at=(r,y)=>[r*cos(a),y,r*sin(a)];
        m.rod(at(.22,1.07),at(.71,1.73),.056,ice);
        m.rod(at(.71,1.73),at(.95,1.53),.042,mint);
        jewel(m,...at(.95,1.43),.085,ivory);
      }
    } else if(i===1) {
      for(let j=0;j<5;j++){
        m.shape(.153*sin(j),.36+.213*j,0,[[0,.71],[.136,.71,bronze],[.197,.71,gold]],12);
      }
      m.orbit(0,2.17,0,.985,.103,gold);
    } else if(i===2) {
      for (const s of [-1,1]) {
        m.box(s*.76,1.235,.055,.21,1.84,.212,stone);
        jewel(m,s*.76,2.19,.055,.234,trim);
        m.orbit(s*.76,1.78,.055,.243,.033,ivory,Math.PI/2,16);
      }
      m.box(0,1.035,0,.7,1.39,.557,ink);
    } else {
      m.box(0,1.304,0,1.56,1.89,1.27,stone);
      m.box(0,1.82,0,1.79,.183,1.43,ice);
      for(const side of [-1,1]) for(const d of [-1,1])
        m.box(side*.598,2.35,.515*d,.45,.77,.397,trim);
    }
    const sign=emblem(group,plaque(['×','π','e²','M'][i],trim),0,2.21,i===3?.76:.42,.776);
    sign.rotation.x=-.18;
    group.add(new T.Mesh(m.geometry(),material));
    const crown=new T.Mesh(new T.TorusGeometry(.928,.058,5,26),new T.MeshBasicMaterial({color:trim}));
    crown.rotation.x=-Math.PI/2;
    crown.position.y=1.36;
    group.add(crown);
    return group;
  }
  window.createWorld=function createWorld(scene) {
    const rng=randomSource(42089);
    const material = new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
    const deck=new T.Group();
    const geometry=[causeway(0)];
    for(let i=0;i<7;i++) {
      const segment=new T.Mesh(geometry[0],material);
      segment.receiveShadow=true;
      segment.position.z=-i*24;
      deck.add(segment);
    }
    scene.add(deck);
    const shores=[
      [-11.72,-12,3.69],[12.72,-24,4.25,'tower'],[-22,-37,5.1],[11,-52,3.36],
      [-13,-69,4.35,'tower'],[22,-83,5.3],[-11.87,-99,3.23],[12,-119,4],
      [-24,-130,5.1],[-10.9,-27,1.3,'reef'],[11.4,-3,1.14,'reef'],
      [26,-44,2.4,'reef'],[-15,-46,1.6,'reef'],[12.6,-64,1.37,'reef'],
      [-24,-87,2,'reef'],[15,-94,1.4,'reef'],[-13,-114,1.1,'reef'],
      [11,-135,1.56,'reef'],[-32,-12,2.9,'reef'],[33,-107,2.4,'reef']
    ];
    const floaters=[], reflections=[], marker=buoy();
    function place(geo,x,z,bob=0,angle=0) {
      const mesh=new T.Mesh(geo,material);
      mesh.position.set(x,SEA,z);
      mesh.rotation.y=angle;
      scene.add(mesh);
      floaters.push({mesh,z,bob,phase:rng()*TAU});
      if (bob) reflections.push({x,z,angle,small:geo===marker});
      return mesh;
    }
    const locations=[0,1,3,4,6,7], ports=[], coasts=[];
    shores.forEach(([x,z,r,kind],i)=>{
      if(kind==='reef') place(island(r,kind,rng),x,z);
      else {
        const port=locations.includes(i);
        const first=port?outpost(r,0,rng):island(r,i===2?'tower':kind,rng);
        const tile=place(first,x,z);
        coasts.push({tile,r,port,variants:[first]});
        if(port)ports.push(tile);
      }
    });
    const sails=[sailboat(0xf15032),sailboat(0xffb01f)];
    const boats=[[14,-9],[-17,-23],[19,-39],[-13,-56],[14,-76],[-19,-88],
                 [14,-105],[-16,-122],[23,-137]];
    boats.forEach(([x,z],i)=>place(sails[i%2],x,z,.07,i%2 ? .64 : -.45));
    for(let i=0;i<9;i++) place(marker, (i%2? -1:1)*(8.9+.7*rng()),-16*i-3,.13);
    const updateSea=ocean(scene,shores,reflections);
    const clocks=new Map(),models=[],monuments=[],devices=[];
    const stars=nightSky();scene.add(stars);
    let lastChapter=-1,lastModulus=0;
    function fit(chapter,n) {
      let clock;
      if(chapter===0) {
        if(!clocks.has(n)) clocks.set(n,plaque('ℤ/'+n+'ℤ',gold,n));
        clock=clocks.get(n);
      }
      if(chapter!==lastChapter) {
        stars.visible=chapter===3;
        geometry[chapter] ||= causeway(chapter);
        for(const tile of deck.children)tile.geometry=geometry[chapter];
        for (const {tile,r,port,variants} of coasts) {
          variants[chapter] ||= outpost(r,chapter,rng,port);
          tile.geometry=variants[chapter];
          if(port) tile.clear();
        }
        models[chapter] ||= landmark(chapter,material,clock);
        monuments.length=0;
        ports.forEach((p,i)=>{
          const copy=models[chapter].clone();
          copy.rotation.y=-Math.sign(p.position.x)*.464;
          copy.scale.setScalar(i%3===2?.837:1);
          p.add(copy);
          monuments.push(copy);
        });
      }
      if(!chapter)for(const obj of monuments)obj.children[0].material=clock;
      lastChapter=chapter;lastModulus=n;
    }
    const props=zoneInk.map((_,i)=>mechanism(i,material));
    function devicesAt(rows,travel,t,pulse,zone) {
      let count=0;
      function pair(z,i){
        if(z < -47 || z > 8)return;
        for(const s of [-1,1]) {
          if(!devices[count])devices.push([]);
          const slot=devices[count++];
          if(!slot[i]){
            slot[i]=props[i].clone();
            scene.add(slot[i]);
          }
          const obj=slot[i], [board,,hoop]=obj.children;
          const flash=zone===i && z>=0 ? pulse : 0;
          obj.visible=true;
          obj.position.set(s*7.38,0,z-.23);
          obj.rotation.y=-s*.39;
          board.position.y=2.22+.098*sin(2.67*t)+flash;
          hoop.position.y=.56+1.23*(sin(t*2.67)*.5+.5)+flash*2;
          hoop.scale.setScalar(1+flash);
        }
      }
      for(const set of devices)for(const obj of set)if(obj)obj.visible=false;
      if(rows)for(const r of rows)pair(travel-r.at,r.zone);
      else {pair(-6.1,0);pair(-15.8,2);}
    }
    function update(t,travel,chapter,n=6,rows=null,pulse=0,zone=0) {
      if(chapter!==lastChapter || lastModulus!==n)fit(chapter,n);
      devicesAt(rows,travel,t,pulse,zone);
      if(stars.visible)stars.rotation.z=.027*sin(t*.133);
      for(const obj of monuments)obj.children.at(-1).rotation.z=t*.47;
      deck.position.z=mod(travel,24);
      for (const {mesh,z,bob,phase} of floaters) {
        mesh.position.z=mod(travel+z+123,LOOP)-123;
        if(bob) {
          mesh.position.y=SEA+.036 + bob*sin(2*t+phase);
          mesh.rotation.z=bob*.6*cos(t*1.53+phase);
        }
      }
      updateSea(t,travel,chapter);
    }
    update(0,0,0);
    return {update};
  };
})();
