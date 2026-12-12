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
    geometry() {
      const geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.Float32BufferAttribute(this.p, 3));
      geo.setAttribute('color', new T.Float32BufferAttribute(this.c, 3));
      geo.computeVertexNormals();
      geo.computeBoundingSphere();
      return geo;
    }
  }

  function causeway() {
    const m = new Batch(), navy = 0x28577c, steel = 0x75a1bb, white = 0xfafbf6;
    const strip = (x1, x2, z1, z2, y, color, end = color) =>
      m.quad([x1,y,z1], [x1,y,z2], [x2,y,z2], [x2,y,z1], color, end);
    m.box(0,-.39,0,13.2,.72,24,0x93aabb);
    m.box(0,-.79,0,12.9,.17,24,navy);
    for (const side of [-1, 1]) {
      const box = (x,y,z,w,h,l,c) => m.box(side*x,y,z,w,h,l,c);
      // Warm concrete, a softly darkened shoulder and a painted edge line.
      strip(0, side*5.55, -12, 12, 0, 0xe5e0d6, 0xdedacf);
      strip(side*5.55, side*6.6, -12, 12, 0, 0xdedacf, 0xa2adb3);
      strip(side*5.88, side*5.97, -12, 12, .008, white);
      box(6.39,-.045,0,.42,.09,24,navy);
      box(6.4,.072,0,.4,.15,24,white);
      box(6.54,.36,0,.095,.09,24,steel);
      box(6.54,.42,0,.11,.04,24,white);
      box(6.67,-.31,0,.15,.16,24,0xe6a045);
      box(6.72,-.54,0,.14,.105,24,0x448899);
      for (let z=-12; z<12; z+=3) {
        strip(side*2.075,side*2.225,z+.53,z+2.36,.01,white);
        box(6.395,.09,z+.75,.425,.16,1.48,0x3882bc);
        box(6.54,.255,z+.75,.12,.36,.135,0xe4f2fa);
        box(6.69,-.42,z+.75,.25,.48,.105,navy);
        if (z % 6 === 0) {
          box(6.54,.46,z+.75,.16,.10,.22,0xffb82b);
          box(6.54,.46,z+.865,.112,.052,.018,0xfff9bc);
        }
      }
      for (const z of [-6, 6]) {
        box(5.65,-1.59,z,1.15,1.88,1.08,steel);
        box(5.65,-1.04,z,1.47,.35,1.37,navy);
      }
    }
    for (const z of [-9, -3, 3, 9]) strip(-6.2,6.2,z,z+.025,.003,0xcfcabf);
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
    [0x087eaa,0x19cfc4,0xa3fbd3],
    [0x3256b6,0x3bbaed,0x87ecff],
    [0x6154a5,0x55addd,0xffc9bf],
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

  window.createWorld=function createWorld(scene) {
    const rng=randomSource(42089);
    const material = new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
    const deck=new T.Group();
    const deckSection=causeway();
    for(let i=0;i<7;i++) {
      const segment=new T.Mesh(deckSection,material);
      segment.receiveShadow=true;
      segment.position.z=-i*24;
      deck.add(segment);
    }
    scene.add(deck);
    const shores=[
      [-14,-8,3.45],[17.7,-21,4.25,'tower'],[-25,-37,5.1],[11,-52,2.3],
      [-17,-69,4.35,'tower'],[22,-83,5.3],[-12.8,-99,2.7],[15,-119,4],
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
    }
    for(const [x,z,r,kind] of shores) place(island(r,kind,rng),x,z);
    const sails=[sailboat(0xf15032),sailboat(0xffb01f)];
    const boats=[[12,-10],[-15,-23],[19,-39],[-13,-56],[14,-76],[-19,-88],
                 [14,-105],[-16,-122],[23,-137]];
    boats.forEach(([x,z],i)=>place(sails[i%2],x,z,.07,i%2 ? .64 : -.45));
    for(let i=0;i<9;i++) place(marker, (i%2? -1:1)*(8.9+.7*rng()),-16*i-3,.13);
    const updateSea=ocean(scene,shores,reflections);
    function update(t,travel,chapter) {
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
