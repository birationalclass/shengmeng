/* global THREE */
(() => {
  'use strict';

  // One vertex-coloured mesh per articulated part, shared across the formation.
  class Sculpt {
    constructor() {
      this.positions = [];
      this.colors = [];
      this.indices = [];
      this.tint = new THREE.Color();
    }
    face(color, vertices, glow = 1) {
      const base = this.positions.length / 3;
      const c = this.tint.set(color);
      for (const v of vertices) {
        this.positions.push(...v);
        this.colors.push(c.r * glow, c.g * glow, c.b * glow);
      }
      for (let i = 2; i < vertices.length; i++) this.indices.push(base, base + i - 1, base + i);
    }
    sides(c, lo, hi) {
      for (let i = 0; i < lo.length; i++) {
        const j = (i + 1) % lo.length;
        this.face(c, [lo[i], lo[j], hi[j], hi[i]]);
      }
    }
    // Horizontal rings, each specified by elevation, width, depth, bevel, x and z.
    shell(c, rows, bottom = true) {
      let last;
      for (const [y, w, d, k = 0, x = 0, z = 0] of rows) {
        const a = w / 2, b = d / 2;
        const ring = (k ? [
          [-a+k,b], [a-k,b], [a,b-k], [a,-b+k],
          [a-k,-b], [-a+k,-b], [-a,-b+k], [-a,b-k]
        ] : [[-a,b], [a,b], [a,-b], [-a,-b]]).map(([u,v]) => [x+u, y, z+v]);
        if (last) this.sides(c, last, ring);
        else if (bottom) this.face(c, ring.slice().reverse());
        last = ring;
      }
      this.face(c, last);
    }
    box(c, x, y, z, w, h, d, k = 0) {
      this.shell(c, [[y-h/2,w,d,k,x,z], [y+h/2,w,d,k,x,z]]);
    }
    // Front-facing insignia, raised plates and eye slits.
    plate(c, z, points, thickness = 0, glow = 1) {
      const side = points.map(([x,y]) => [x,y,z]);
      let area = 0;
      for (let i = 0; i < side.length; i++) {
        const a = side[i], b = side[(i+1)%side.length];
        area += a[0]*b[1] - a[1]*b[0];
      }
      if (area < 0) side.reverse();
      this.face(c, side, glow);
      if (thickness) {
        const back = side.map(([x,y]) => [x,y,z-thickness]);
        this.sides(c, back, side);
        this.face(c, back.reverse());
      }
    }
    disc(c, x, y, z, r, thickness, glow = 1) {
      this.plate(c, z, Array.from({length:12}, (_,i) => {
        const a = Math.PI * (i+.5) / 6;
        return [x + r*Math.cos(a), y + r*Math.sin(a)];
      }), thickness, glow);
    }
    orbit(c, x, y, z, r, width, tilt=0, glow=1, sides=24) {
      const rings = [];
      for (let j=0;j<4;j++) {
        const a = j<2 ? r+width : r-width;
        const dz = (j===0 || j===3 ? -1 : 1)*width*.68;
        const pts = [];
        for(let i=0;i<sides;i++) {
          const theta=i*Math.PI*2/sides;
          const h=a*Math.sin(theta);
          pts.push([x+a*Math.cos(theta),y+h*Math.cos(tilt)-dz*Math.sin(tilt),z+h*Math.sin(tilt)+dz*Math.cos(tilt)]);
        }
        rings.push(pts);
      }
      for (let j=0;j<4;j++) for(let i=0;i<sides;i++){
        const a=rings[j], b=rings[(j+1)%4], n=(i+1)%sides;
        this.face(c,[a[i],a[n],b[n],b[i]],j===1?glow:1);
      }
    }
    finish() {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(this.positions, 3));
      geo.setAttribute('color', new THREE.Float32BufferAttribute(this.colors, 3));
      geo.setIndex(this.indices);
      geo.computeVertexNormals();
      return geo;
    }
  }

  const iron = 0x17243a, rubber = 0x0a1427, steel = 0x425271, gold = 0xffb21b;
  const blue = 0x0273fa, navy = 0x073b9a, white = 0xeffaff, cyan = 0x40faff;
  const squads = [
    [blue, navy, white], [0xff302e, 0xb6152c, 0xff6845],
    [0xff7314, 0xc33120, 0xffc536], [0x852de5, 0x411492, 0xbd74ff]
  ];

  function pilot() {
    const b = new Sculpt();
    b.shell(navy, [[.29,.31,.27,.04], [.57,.47,.36,.06], [.73,.38,.27,.04]]);
    // Helmet, continuous white racing stripe and illuminated rear band.
    b.shell(blue, [
      [.645,.48,.43,.09,0,-.025], [.74,.60,.55,.12,0,-.025],
      [1.04,.60,.55,.12,0,-.025], [1.16,.44,.40,.09,0,-.025],
      [1.19,.30,.28,.06,0,-.025]
    ]);
    b.shell(white, [[.86,.105,.558,0,0,-.025], [1.042,.105,.558,0,0,-.025],
      [1.163,.105,.408,0,0,-.025],[1.195,.105,.288,0,0,-.025]], false);
    b.box(iron, 0,.847,-.285,.41,.155,.075,.03);
    b.box(navy, 0,.85,.245,.38,.12,.035);
    b.plate(cyan,.265,[[-.137,.872],[.137,.872],[.103,.831],[-.103,.831]],0,2.1);
    for (const s of [-1,1]) {
      b.box(navy,s*.295,.833,-.005,.069,.157,.175);
      b.box(gold,s*.321,.86,-.005,.036,.093,.099);
      b.box(white,s*.267,.577,.015,.208,.215,.277,.039);
      b.box(blue,s*.285,.49,-.126,.16,.16,.31);
      b.box(iron,s*.287,.535,-.274,.132,.143,.143);
    }
    // Compact blue power cell and pulse emitter.
    b.box(iron,0,.516,.192,.327,.34,.187,.045);
    b.box(blue,0,.543,.264,.273,.254,.077);
    b.plate(white,.304,[[-.10,.549],[0,.64],[.1,.549],[.1,.487],[0,.57],[-.10,.487]]);
    b.box(cyan,0,.409,.284,.153,.043,.022);
    b.box(iron,.284,.656,-.339,.178,.182,.39,.027);
    b.box(gold,.284,.659,-.487,.197,.197,.111);
    b.box(cyan,.284,.659,-.553,.146,.131,.075);
    return b.finish();
  }

  function invader(type) {
    const [main,deep,trim] = squads[type];
    const b = new Sculpt();
    b.shell(deep, [[.295,.30,.27,.044], [.58,.47,.355,.07], [.72,.415,.30,.064]]);
    b.plate(trim,.184,[[-.18,.60],[.18,.60],[0,.43]]);
    b.shell(main, [[.63,.43,.435,.085,0,.033], [.765,.61,.552,.11,0,.03],
      [1.012,.61,.555,.11,0,.03], [1.135,.432,.389,.096,0,.023]]);
    b.plate(rubber,.33,[[-.256,1.008],[.256,1.008],[.237,.811],
      [.11,.699],[-.11,.699],[-.237,.811]],.131);
    b.plate(deep,.355,[[-.13,.755],[.13,.755],[.076,.646],[-.076,.646]],.087);
    for (const s of [-1,1]) {
      b.plate(type === 3 ? 0x77ffff : 0xffeb4d,.339,[
        [s*.204,.961],[s*.03,.878],[s*.077,.822],[s*.181,.857]
      ],0,2.6);
      b.plate(main,.368,[[0,.905],[s*.291,1.02],[s*.193,1.084],[0,1.035]],.127);
      if (type === 2) {
        b.shell(trim, [[.88,.115,.225,0,s*.215,-.08],[1.237,.027,.13,0,s*.31,-.268]]);
      } else {
        b.shell(type === 3 ? gold : deep, [
          [.955,.146,.17,0,s*.209,-.031],[1.22,.024,.047,0,s*.297,-.113]
        ]);
      }
      if (type === 3) {
        b.box(main,s*.344,.722,-.024,.279,.267,.423,.075);
        b.box(trim,s*.385,.745,.194,.125,.05,.026);
      }
    }
    if (type === 3) b.box(trim,0,1.083,.012,.116,.157,.447);
    // Units have an × crest, zero has a halo, and nonzero zero divisors have split horns.
    if(type===2) {
      for(const s of [-1,1]) b.plate(0x5bffd2,.25,[
        [-.116,1.121-s*.083],[-.08,1.121-s*.12],[.116,1.121+s*.083],[.08,1.121+s*.12]
      ],.03,1.8);
    }
    if(type===3) b.orbit(0xffc64d,0,1.248,.03,.156,.033,-.53,1.35,10);
    return b.finish();
  }

  function smallLeg() {
    const b = new Sculpt();
    b.box(steel, 0,-.108,0,.143,.225,.15);
    b.box(0xe6efff,0,-.206,0,.18,.126,.178);
    b.box(iron,0,-.293,.032,.204,.123,.283,.033);
    return b.finish();
  }

  function smallArm() {
    const b = new Sculpt();
    b.box(0xffffff,0,-.027,0,.206,.18,.253,.044);
    b.box(0xc8cde2,0,-.157,.034,.141,.144,.172);
    b.box(iron,0,-.222,.103,.192,.164,.205);
    return b.finish();
  }

  const giants = [
    [0xf22f29,0xac1021,0xffb11d,0xfff06c],
    [0xff6616,0xbd2516,0xf6f4e8,0x49faff],
    [0xb71050,0x500f49,0xffac22,0x94ffff]
  ];
  function giantTorso([main,deep,rim,energy]) {
    const b = new Sculpt();
    b.shell(iron,[[1.18,1.66,1.17,.23],[2.10,1.88,1.27,.22],[3.26,2.96,1.73,.31],[3.66,2.57,1.36,.26]]);
    b.box(deep,0,1.47,0,2.04,.419,1.42,.222);
    b.box(rim,0,1.51,.743,.59,.254,.12);
    b.shell(main,[[2.05,2.07,1.42,.23],[2.54,2.97,1.86,.32],
      [3.23,3.20,1.68,.27],[3.52,2.64,1.48,.25]]);
    for (const s of [-1,1]) {
      b.plate(deep,.986,[[s*.18,2.72],[s*1.25,3.25],[s*1.18,2.76],[s*.66,2.30]],.23);
      b.plate(rim,1.004,[[s*.38,2.78],[s*1.26,3.24],[s*1.25,3.08],[s*.38,2.55]],.066);
      b.plate(steel,.884,[[s*.73,2.23],[s*1.078,2.42],[s*.921,1.75],[s*.497,1.87]],.16);
      for (let i = 0; i < 3; i++) b.box(steel,s*1.04,1.825+i*.119,.67,.26,.05,.166);
      b.box(iron,s*1.098,3.469,-.514,.527,.687,.668,.084);
      b.box(rim,s*1.098,3.755,-.514,.561,.098,.69,.084);
    }
    b.disc(iron,0,2.53,1.10,.637,.31);
    b.disc(rim,0,2.53,1.171,.512,.12);
    b.disc(deep,0,2.53,1.182,.421,.05);
    b.disc(energy,0,2.53,1.198,.318,.038,2.2);
    b.disc(white,0,2.53,1.203,.204,0,2.2);
    // Shattered clockwork dial behind the guardian.
    b.orbit(rim,0,3.37,-.91,2.44,.085,-.16,1.25,36);
    b.orbit(deep,0,3.37,-.94,2.60,.055,-.16,1,36);
    for(let i=0;i<12;i++) {
      const a=i*Math.PI/6;
      b.box(i%3 ? rim:energy,2.54*Math.sin(a),3.37+2.50*Math.cos(a),-.91-.39*Math.cos(a),.216,.215,.218,.056);
    }
    return b.finish();
  }

  function giantHead([main,deep,rim,energy], v) {
    const b = new Sculpt();
    b.shell(main,[[-.16,1.56,1.29,.26],[.38,2.03,1.74,.332],[1.19,2.05,1.71,.37],
      [1.55,1.44,1.28,.28],[1.62,.913,.927,.22]]);
    b.box(iron,0,.621,.822,1.69,1.13,.51,.144);
    b.box(rubber,0,.68,1.064,1.40,.639,.193);
    b.shell(deep,[[-.188,1.082,.521,.111,0,.83],[.007,1.452,.721,.124,0,.83],
      [.337,1.468,.667,.127,0,.83]]);
    b.plate(rim,1.184,[[-.37,.31],[.37,.31],[.229,-.016],[-.229,-.016]],.102);
    b.shell(rim,[[1.037,.231,1.935],[1.34,.253,1.779],[1.616,.247,1.073],[1.676,.218,.725]]);
    b.plate(rim,1.264,[[-.143,1.26],[.143,1.26],[0,.889]],.327);
    for (const s of [-1,1]) {
      b.plate(energy,1.174,[[s*.646,1.018],[s*.08,.744],[s*.221,.573],[s*.592,.669]],0,2.45);
      b.plate(main,1.212,[[0,.74],[s*.942,1.112],[s*.739,1.417],[0,1.231]],.604);
      b.plate(deep,1.231,[[s*.058,.785],[s*.881,1.119],[s*.816,1.204],[s*.058,.92]],.077);
      b.plate(white,1.223,[[s*.53,.216],[s*.245,.216],[s*.501,.614]],.143);
      b.box(deep,s*.987,.735,0,.367,.749,.812,.163);
      b.box(iron,s*1.027,.834,0,.392,.62,.673,.102);
      b.shell(rim,[
        [.67,.345,.402,.079,s*1.065,.033], [1.062,.618,.573,.124,s*1.322,.183],
        [1.411,.457,.448,.096,s*1.562,.249], [1.858,.289,.268,.054,s*1.66,.242],
        [2.245,.039,.053,.011,s*(v===1?1.857:1.48),.16]
      ]);
      if (v === 2) b.shell(rim,[[1.216,.378,.522,0,s*.471,-.272],[1.995,.021,.071,0,s*.767,-.54]]);
    }
    return b.finish();
  }

  function giantArm([main,deep,rim,energy], s) {
    const b = new Sculpt();
    b.box(iron,0,-.712,0,.78,1.46,.983,.158);
    b.shell(main,[
      [-.511,1.138,1.232,.211,s*.113,0],[-.215,1.438,1.521,.255,s*.113,0],
      [.388,1.38,1.395,.236,s*.088,0],[.646,.957,1.022,.21,s*.038,0]
    ]);
    b.box(deep,s*.112,-.302,0,1.412,.153,1.518,.23);
    b.box(rim,s*.153,.155,.713,.784,.121,.109);
    b.box(iron,s*.247,-1.052,.332,1.121,.865,1.117,.194);
    b.shell(deep,[[-1.692,1.128,1.161,.192,s*.275,.51],[-1.451,1.256,1.292,.199,s*.275,.51],
      [-.87,1.196,1.157,.21,s*.257,.385]]);
    b.box(rim,s*.263,-1.014,.418,1.278,.222,1.31,.209);
    b.box(iron,s*.237,-1.835,.708,1.117,.871,1.132,.228);
    for (let i=-1;i<=1;i++) {
      b.box(main,s*.235+i*.324,-1.75,1.161,.302,.595,.528,.06);
      b.box(rim,s*.235+i*.324,-1.833,1.427,.227,.251,.064,.024);
    }
    b.box(deep,-s*.245,-1.547,.969,.39,.464,.654,.096);
    b.disc(iron,s*.267,-1.29,1.153,.285,.155);
    b.disc(energy,s*.267,-1.29,1.166,.173,.034,2.42);
    // The undersides of the fists face the player as the giant winds up.
    for (const [radius,y,c,glow] of [
      [.469,-2.275,rim,1],[.374,-2.28,rubber,1],[.28,-2.285,energy,2.35],[.146,-2.29,white,2]
    ]) {
      b.face(c,Array.from({length:12},(_,i) => {
        const angle = i*Math.PI/6;
        return [s*.237+Math.cos(angle)*radius,y,.708+Math.sin(angle)*radius];
      }),glow);
    }
    for (const z of [-.284,.273]) {
      b.shell(rim,[[.426,.361,.35,.053,s*.453,z],[1.031,.039,.044,.009,s*.751,z-.022]]);
    }
    return b.finish();
  }

  function giantLeg([main,deep,rim]) {
    const b = new Sculpt();
    b.box(iron,0,-.541,0,.751,1.097,.849,.132);
    b.box(deep,0,-.815,0,.914,.628,1.02,.131);
    b.box(main,0,-.652,.413,.891,.578,.427,.076);
    b.box(rim,0,-.755,.628,.605,.105,.079);
    b.box(rubber,0,-1.327,.153,1.156,.271,1.606,.182);
    b.shell(main,[[-1.255,1.141,1.594,.185,0,.163],[-1.03,1.153,1.507,.195,0,.134],
      [-.84,.948,1.068,.158,0,.028]]);
    return b.finish();
  }

  // Each sentry carries its own algebraic crest. Its coloured cap rises on upgrade.
  const sentryTints=[
    [0x401395,0x972bff,0xe2adff,0xffefff],
    [0x004aa1,0x00aded,0x5bffef,0xefffff],
    [0xaf430c,0xff9706,0xffdd32,0xffffcc]
  ];
  function sentryBase(i) {
    const [dark,coat,lit] = sentryTints[i], b=new Sculpt();
    b.shell(iron,[[0,.92,.92,.24],[.138,1.32,1.32,.38],[.27,1.32,1.32,.38],[.45,1.04,1.04,.26]]);
    b.box(lit,0,.215,0,1.345,.085,1.345,.38);
    b.shell(coat,[[.32,1.15,1.15,.31],[.497,1.22,1.22,.35],[.68,.94,.94,.29]]);
    b.box(dark,0,.71,0,.94,.21,.94,.265);
    b.box(iron,0,.83,0,1.20,.158,1.20,.348);
    b.box(lit,0,.933,0,1.16,.063,1.16,.34);
    b.box(coat,0,.996,0,.825,.105,.825,.246);
    for(const s of [-1,1]){
      b.shell(white,[[.26,.207,.48,.036,s*.48],[.65,.152,.39,.032,s*.48],[.85,.14,.26,.032,s*.44]]);
      b.box(dark,s*.538,.52,.015,.133,.24,.218,.04);
      if(i===1) {
        b.shell(dark,[[.88,.28,.38,.065,s*.46],[1.28,.198,.26,.052,s*.587],[1.88,.128,.21,.045,s*.52]]);
        b.box(lit,s*.54,1.84,0,.18,.22,.223,.04);
      }
    }
    return b.finish();
  }
  function crown(i) {
    const [dark,coat,lit,core]=sentryTints[i], b=new Sculpt();
    if(i===0) {
      // A null ring suspended between the two prongs of an annulator.
      b.orbit(dark,0,0,0,.413,.144,-.51);
      b.orbit(coat,0,.05,.086,.42,.091,-.51,1.35);
      b.orbit(lit,0,.099,.16,.333,.048,-.51,2.15);
      for(const s of [-1,1]) {
        b.shell(coat,[[-.50,.06,.08,0,s*.323],[-.03,.21,.255,0,s*.584],[.575,.033,.041,0,s*.479]]);
        b.box(core,s*.603,0,.035,.136,.125,.18,.022);
      }
    } else if(i===1) {
      // The canonical projection π.
      b.shell(coat,[[-.52,.12,.148,0],[-.07,.981,.655,.01],[.302,.814,.456,.01],[.56,.19,.155,0.01]]);
      b.orbit(lit,0,.027,.063,.504,.047,-.50,2);
      b.disc(dark,0,0,.322,.365,.285);
      b.box(lit,0,.139,.34,.535,.108,.114,.026);
      for(const s of [-1,1]) b.box(core,s*.12,-.03,.355,.105,.331,.12,.022);
    } else {
      // Relatively prime factors meet in a glowing common centre.
      for(const s of [-1,1]) {
        b.orbit(s>0?0xffa209:0xffce24,s*.228,.027,s*.067,.357,.081,-.38,1.5);
        b.box(core,s*.582,.027,s*.067,.136,.116,.135,.032);
      }
      b.shell(lit,[[-.483,.016,.033,0,0,.14],[0,.43,.294,0,0,.14],[.606,.021,.023,0,0,.14]]);
      b.plate(core,.313,[[0,.34],[.108,.024],[0,-.179],[-.108,.024]],.056,2.1);
    }
    return b.finish();
  }

  function shadowMaterial() {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 64;
    const ctx = canvas.getContext('2d');
    const g = ctx.createRadialGradient(32,32,0,32,32,32);
    g.addColorStop(0,'rgba(255,255,255,0.64)');
    g.addColorStop(.58,'rgba(255,255,255,0.46)');
    g.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0,0,64,64);
    return new THREE.MeshBasicMaterial({
      map:new THREE.CanvasTexture(canvas), color:0x122242, transparent:true, depthWrite:false
    });
  }

  window.createUnits = function createUnits(scene) {
    const root = new THREE.Group();
    root.name = 'Bridge crew';
    scene.add(root);
    const paint = new THREE.MeshStandardMaterial({vertexColors:true, roughness:.44, metalness:.09});
    const draws = [];
    function batch(geometry, capacity, mat = paint) {
      const mesh = new THREE.InstancedMesh(geometry,mat,capacity);
      mesh.frustumCulled = false;
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      mesh.count = 0;
      root.add(mesh);
      draws.push(mesh);
      return mesh;
    }
    const caps = [128,256,256,256];
    const bodies = caps.map((cap,i) => batch(i ? invader(i) : pilot(),cap));
    const legs = batch(smallLeg(),768), arms = batch(smallArm(),512);
    const turrets = sentryTints.map((p,i)=>({
      base:batch(sentryBase(i),1), crown:batch(crown(i),1),
      ring:batch(new THREE.TorusGeometry(.74,.027,5,24).rotateX(-Math.PI/2),2,
        new THREE.MeshBasicMaterial({color:p[2]}))
    }));
    const rank=batch(new THREE.OctahedronGeometry(.117),9,new THREE.MeshBasicMaterial({color:0xfffccc}));
    const giant = giants.map((p,i) => ({
      torso:batch(giantTorso(p),1), head:batch(giantHead(p,i),1),
      left:batch(giantArm(p,-1),1), right:batch(giantArm(p,1),1), leg:batch(giantLeg(p),2)
    }));
    const ground = batch(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2), 772, shadowMaterial());
    const unit = new THREE.Object3D(), part = new THREE.Object3D(), color = new THREE.Color();
    const tint = squads.map(([c])=>new THREE.Color(c));
    const stride = [1,1, .91,1.29];
    function put(mesh, matrix, hit, hue) {
      const i = mesh.count;
      if (i >= mesh.instanceMatrix.count) return;
      mesh.setMatrixAt(i, matrix);
      if (hue) color.setRGB(hue.r+hit, hue.g+hit, hue.b+hit);
      else color.setRGB(1+hit*2,1+hit*8,1+hit*14);
      mesh.setColorAt(i, color);
      mesh.count++;
    }
    function limb(mesh, x,y,z, a,b,c, hit, hue) {
      part.position.set(x,y,z);
      part.rotation.set(a,b,c);
      part.updateMatrix();
      part.matrix.premultiply(unit.matrix);
      put(mesh, part.matrix, hit, hue);
    }
    function shade(x,z,w,d) {
      if (ground.count >= ground.instanceMatrix.count) return;
      const m = part.matrix.makeScale(w,1,d);
      m.setPosition(x,.022,z);
      ground.setMatrixAt(ground.count++,m);
    }
    function soldier(t, o, kind, i) {
      const phase = t * (kind===2 ? 17 : kind===3 ? 8 : 12) + (o.phase ?? i*1.17);
      const s = stride[kind]*(o.scale||1), step = Math.sin(phase), hit = o.hit || 0;
      shade(o.x+.085*s,o.z-.065*s,1.02*s,.78*s);
      unit.position.set(o.x, (.013 + Math.abs(step)*.048)*s, o.z);
      unit.scale.setScalar(s);
      unit.rotation.set(0,kind ? step*.072 : step*.026,step*.035);
      unit.updateMatrix();
      put(bodies[kind],unit.matrix,hit);
      for (let side = -1; side<=1; side+=2) {
        const swing = side*step;
        limb(legs,.116*side,.352+Math.max(0,-side*Math.cos(phase))*.072,0,
          swing*.58,kind ? 0 : Math.PI,side*.058,hit,tint[kind]);
        if (kind) limb(arms,.294*side,.585,0,swing*.62-.31,0,side*.14,hit,tint[kind]);
      }
    }
    function titan(t, o) {
      const model = giant[o.variant] || giant[0];
      const phase = t*4.6 + (o.phase || 0);
      const charge = Math.min(1, Math.max(0,o.windup || 0));
      const step = Math.sin(phase) * (1-charge), hit = o.hit || 0;
      shade(o.x+.47,o.z-.24,6.1,3.64);
      unit.position.set(o.x, .018+.126*Math.abs(step)-charge*.12, o.z);
      unit.rotation.set(.04-charge*.115,step*.098,step*.031);
      unit.scale.setScalar(1);
      unit.updateMatrix();
      put(model.torso,unit.matrix,hit);
      limb(model.head,0,3.32,.254,.096+.071*Math.sin(phase*2)+charge*.175,-step*.074,0,hit);
      for (let side = -1; side<=1; side+=2) {
        shade(o.x+side*.675,o.z+side*step*.465,1.71,2.09);
        limb(model.leg,side*.665,1.469+charge*.098+.136*Math.max(0,-side*Math.cos(phase)),0,
          -side*step*.357,side*.126,side*.096,hit);
        limb(side<0 ? model.left : model.right,side*1.738,3.053+charge*.351,.027,
          -.027+side*step*.23-charge*1.90,side*.023,side*(.086+charge*.282),hit);
      }
    }
    function sentry(t, tower, i) {
      const {x,z,level,flash}=tower;
      if(!level) return;
      const {base,crown,ring}=turrets[i];
      const s=tower.scale, y=.10+.052*Math.sin(2.72*t+i*2);
      shade(x+.153,z-.094,1.89*s,1.65*s);
      unit.position.set(x,y,z);
      unit.scale.setScalar(s);
      unit.rotation.set(0,0,0);
      unit.updateMatrix();
      put(base,unit.matrix,flash*.53);
      const rise=1.61+(level-1)*.147+.066*Math.sin(4.21*t+i)+flash*.178;
      limb(crown,0,rise,0,0,.22*Math.sin(2.43*t+i),.07*Math.cos(3.04*t+i),flash*.5);
      limb(ring,0,.078,0,0,0,0,0);
      if(level>=2) limb(ring,0,1.07,.0,.078*Math.sin(t*3),0,0,0);
      for(let j=0;j<level;j++) limb(rank,(j-(level-1)/2)*.257,.68,.623,0,.79,0,0);
    }
    function update(t, allies, enemies, boss, towers) {
      for (const mesh of draws) mesh.count = 0;
      for (let i=0;i<allies.length;i++) soldier(t,allies[i],0,i);
      for (let i=0;i<enemies.length;i++) {
        const o = enemies[i];
        soldier(t,o,o.kind==='tank' ? 3 : o.kind==='runner' ? 2 : 1,i);
      }
      if (boss) titan(t,boss);
      if (towers) for(let i=0;i<towers.length;i++) sentry(t,towers[i],i);
      for (const mesh of draws) {
        mesh.visible = mesh.count > 0;
        if (!mesh.visible) continue;
        mesh.instanceMatrix.needsUpdate = true;
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      }
    }
    return {update};
  };
})();
