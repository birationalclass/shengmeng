/* global THREE */
(() => {
  'use strict';
  const T = THREE;
  const TAU = Math.PI * 2;
  const sin = Math.sin, cos = Math.cos;
  const clamp = (n,a,b) => Math.max(a,Math.min(b,n));
  const black = 0x211c28, steel = 0x394453, bronze = 0x944421;
  const gold = 0xffb631, brass = 0xeb8530, white=0xfff9d5;
  const turquoise = 0x0cc8f9, blue = 0x0277ae, ruby = 0xef1b21;
  const skin = 0xf8b976, hair = 0x312932, boot = 0x572736;

  // All sections of a joint are welded into one indexed, vertex-coloured mesh.
  // A horizontal ring is [height, x-radius, z-radius, z, x, optional colour].
  class Tailor {
    constructor(){
      this.xyz=[]; this.rgb=[]; this.idx=[]; this.tint=new T.Color();
      this.up=new T.Vector3(0,1,0); this.v=new T.Vector3(); this.q=new T.Quaternion();
    }
    loft(col,rows,n=8,cap=true){
      let base=this.xyz.length/3;
      for(let j=0;j<rows.length;j++){
        const [y,rx,rz=rx,z=0,x=0,tint=col]=rows[j];
        const c=this.tint.set(tint);
        for(let k=0;k<n;k++){
          const a=TAU*k/n;
          this.xyz.push(x+rx*sin(a),y,z+rz*cos(a));
          this.rgb.push(c.r,c.g,c.b);
          if(j){
            const a=base+k, b=base+(k+1)%n;
            this.idx.push(a-n,b-n,a,a,b-n,b);
          }
        }
        if(cap&&(j===0||j===rows.length-1)){
          for(let i=1;i<n-1;i++){
            if(j===0)this.idx.push(base,base+i+1,base+i);
            else this.idx.push(base,base+i,base+i+1);
          }
        }
        base+=n;
      }
      return this;
    }
    oval(c,x,y,z,rx,ry,rz,n=7){
      return this.loft(c,[[y-ry,.26*rx,.26*rz,z,x],[y-.42*ry,.93*rx,.93*rz,z,x],
        [y+.44*ry,.91*rx,.91*rz,z,x],[y+ry,.27*rx,.27*rz,z,x]],n);
    }
    rod(c,a,b,r,s=r,n=7,cap=true){
      const j=this.xyz.length, v=this.v.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);
      const h=v.length();
      this.q.setFromUnitVectors(this.up,v.normalize());
      this.loft(c,[[0,r],[h,s]],n,cap);
      for(let i=j;i<this.xyz.length;i+=3){
        v.fromArray(this.xyz,i).applyQuaternion(this.q);
        this.xyz[i]=a[0]+v.x; this.xyz[i+1]=a[1]+v.y; this.xyz[i+2]=a[2]+v.z;
      }
      return this;
    }
    mesh(){
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(this.xyz,3));
      g.setAttribute('color',new T.Float32BufferAttribute(this.rgb,3));
      g.setIndex(this.idx);
      g.computeVertexNormals();
      return g;
    }
  }

  function tunic(low=false){
    const m=new Tailor();
    if(low){
      m.loft(turquoise,[[-.126,.222,.159,0,0,gold],[-.101,.221,.154],[.007,.201,.145],
        [.019,.202,.154,0,0, ruby],[.153,.169,.127,0,0,ruby],[.176,.148,.124],
        [.445,.232,.128],[.535,.122,.108],[.56,.11,.093,0,0,gold]],7);
      m.loft(hair,[[.554,.089,.091,-.02,0,skin],[.653,.118,.119,-.02],[.807,.128,.131],
        [.915,.065,.074,-.017]],7);
      m.rod(ruby,[-.165,.136,.079],[-.226,-.174,.14],.048,.034,4,false);
      return m.mesh();
    }
    // Flared silk coat, gold facing, wide scarlet sash and a raised collar.
    m.loft(turquoise,[[-.121,.221,.159,0,0,blue],[-.022,.203,.148],
      [.174,.144,.118],[.37,.201,.139],[.487,.233,.128],[.538,.114,.112]],10);
    m.loft(gold,[[-.135,.223,.161,0,0,0xe57712],[-.102,.223,.159]],10);
    m.loft(ruby,[[.009,.202,.153,0,0,0xa80914],[.065,.202,.151],
      [.16,.166,.13],[.182,.163,.126,0,0,0xbb121c]],10);
    m.loft(0xffce19,[[.497,.148,.117],[.58,.108,.095]]);
    m.loft(ruby,[[.536,.133,.119],[.565,.123,.109]]);
    const a=[-.19,.11,.059];
    m.oval(0xd2151b,...a,.057,.058,.053,6);
    m.rod(0xf52b17,a,[-.246,-.18,.139],.054,.035,5);
    for(let k=-1;k<=1;k+=2){
      m.rod(gold,[k*.13,.081,.111],[k*.13,.081,.139],.014,.018,5);
    }
    // A dark cap of hair, fringe, tied at the nape with a narrow red cord.
    m.loft(skin,[[.55,.076,.068,-.016],[.62,.106,.116,-.036],[.74,.112,.115,-.031]]);
    m.loft(hair,[[.624,.101,.093,.015],[.715,.126,.131,0],
      [.809,.127,.136,-.016],[.888,.094,.102,-.015],[.923,.046,.054,-.014,0,0x54484f]],10);
    m.oval(hair,-.019,.73,.103,.073,.072,.084,7);
    m.rod(0xdd1724,[-.025,.716,.141],[-.026,.683,.16],.061,.057);
    for(const k of [-1,1]){
      m.oval(skin,.106*k,.676,-.048,.019,.039,.021,5);
      m.rod(gold,[.115*k,.647,-.044],[.115*k,.609,-.042],.011,.015,5);
    }
    return m.mesh();
  }
  function plait(low=false){
    const m=new Tailor();
    m.loft(hair,[[-.44,.014,.021,.08,.025],[-.28,.042,.038,.057,.006],
      [-.095,.059,.046,.046,-.008],[0,.051,.044]]);
    if(low)return m.mesh();
    for(let i=0;i<6;i++){
      const x=(i%2?.013:-.013);
      m.rod(i%2?0x3f3335:0x271f29,[x,-.045-i*.056,.056+i*.005],
        [-x,-.104-i*.056,.066+i*.005],.034-i*.0025,.029-i*.0025,5);
    }
    m.rod(ruby,[.009,-.363,.079],[.012,-.39,.08],.03,.028,6);
    m.rod(gold,[.012,-.39,.08],[.015,-.401,.082],.028,.025,6);
    return m.mesh();
  }
  function volley(low=false){
    const m=new Tailor();
    for(const s of [-1,1]){
      const elbow=s>0?[.363,.296,.079]:[-.226,.285,-.192];
      const wrist=s>0?[.261,.333,-.231]:[.143,.385,-.432];
      const hand=s>0?[.237,.36,-.271]:[.174,.392,-.472];
      if(low){
        m.rod(0xffcb0d,[s*.178,.448,.004],elbow,.096,.083,5);
        m.rod(0xffcd04,elbow,hand,.083,.057,5,false);
        continue;
      }
      m.rod(0xffc507,[s*.178,.448,.004],elbow,.099,.081,8);
      m.oval(0xffcf10,...elbow,.083,.079,.077,6);
      m.rod(0xffdb15,elbow,wrist,.08,.059,8);
      m.rod(0x953522,wrist,hand,.064,.058);
      m.oval(skin,...hand,.054,.051,.059,6);
    }
    // Cobalt and gold spellcaster, held forward in both hands.
    m.rod(0x20318a,[.253,.358,-.181],[.144,.469,-.727],.055,.026,6);
    if(!low){
      m.rod(0x354ec3,[.203,.394,-.36],[.159,.448,-.615],.044,.041);
      m.rod(gold,[.15,.46,-.672],[.14,.473,-.74],.036,.037);
      m.oval(0x87faff,.138,.476,-.752,.031,.028,.022,6);
    }
    return m.mesh();
  }
  function thigh(ally,low=false){
    return new Tailor().loft(ally?0xc71a1e:0x52505a,
      [[-.347,.064,.064,0,0,ally?0xa31021:0x37343c],
       [-.267,.08,.082],[.039,.096,.099]],low?5:ally?7:6,!low).mesh();
  }
  function shin(ally,low=false){
    const m=new Tailor(),z=ally?-1:1;
    if(low){
      m.loft(ally?boot:0x312832,[[-.42,.065,.121,.052*z],[-.367,.065,.124,.045*z],
        [-.291,.053,.055],[-.132,.072,.078,0,0,ally?0xcd7382:0x504d57],
        [.033,.075,.072,0,0,ally?0xb61520:0x494752]],5,false);
      return m.mesh();
    }
    if(ally){
      m.loft(boot,[[-.371,.054,.068],[-.245,.049,.055],[-.109,.079,.078],[-.029,.073,.076]]);
      m.loft(0xcc6c82,[[-.168,.072,.071,0,0,0xa6445b],[-.095,.083,.083],[-.047,.088,.083]]);
      m.loft(0xffb681,[[-.137,.078,.076],[-.121,.08,.078]]);
      m.loft(0xd82021,[[-.05,.076,.077],[.038,.071,.072]]);
    }else{
      m.loft(0x524f56,[[-.355,.048,.046,0,0,0x2f2a32],[-.19,.071,.066],[.031,.069,.065]],6);
    }
    m.loft(ally?boot:0x261f25,[[-.421,.063,.116,.045*z,0,0x271724],
      [-.378,.067,.125,.046*z],[-.308,.054,.065,.002*z]],6);
    return m.mesh();
  }

  function raider(low=false){
    const m=new Tailor();
    if(low){
      m.loft(0xe30920,[[-.032,.146,.099,0,0,0x762031],[.121,.139,.101],
        [.405,.236,.129],[.518,.107,.092,.051]],7);
      m.loft(0xf3bf92,[[.446,.062,.058,.179],[.54,.087,.095,.165],
        [.621,.065,.066,.13,0,0xe5af90]],6);
      return m.mesh();
    }
    m.loft(0xe40920,[[-.036,.146,.099,0,0,0x991025],[.121,.139,.101],
      [.352,.202,.138],[.448,.231,.111],[.506,.132,.102,0,0,0xff2832]],8);
    m.loft(0x3c2429,[[-.025,.148,.105],[.028,.15,.107]],7);
    m.loft(0x930820,[[.454,.121,.112,.03],[.528,.129,.117,.068]],7);
    m.loft(0xf4c399,[[.423,.062,.057,.178],[.505,.092,.108,.165],
      [.588,.096,.1,.144],[.636,.068,.071,.115,0,0xbb886e]],7);
    // Deep-set eye line and dark chin read clearly against the red ranks.
    m.rod(0x421e25,[-.074,.511,.244],[.074,.511,.244],.019,.019,5);
    m.rod(0xbd2230,[-.051,.468,.24],[.051,.468,.24],.014,.014,4);
    return m.mesh();
  }
  function raiderArm(low=false){
    const m=new Tailor();
    if(low){
      m.rod(0xef0b20,[0,.035,.006],[0,-.203,-.046],.085,.068,5);
      m.rod(0xc70314,[0,-.155,-.04],[0,-.298,.152],.074,.057,5,false);
      m.rod(0x5a342c,[0,-.29,.139],[0,-.337,.233],.06,.052,4,false);
      return m.mesh();
    }
    m.rod(0xf81320,[0,.048,.003],[0,-.205,-.032],.088,.07,6);
    m.rod(0xd20c17,[0,-.168,-.05],[0,-.283,.136],.074,.058,6);
    m.rod(0x3c2328,[0,-.276,.122],[0,-.32,.192],.064,.061,6);
    m.rod(0x62403a,[0,-.316,.18],[0,-.34,.232],.062,.048,5);
    return m.mesh();
  }
  function shoulderPlate(){
    const m=new Tailor();
    for(const k of [-1,1]){
      m.oval(0x771529,k*.197,.426,.007,.11,.095,.134,6);
      m.rod(0xff922d,[k*.245,.372,.04],[k*.255,.458,.085],.041,.045,5);
    }
    m.loft(0x651026,[[.563,.114,.13,.141],[.638,.095,.102,.139]],7);
    m.loft(brass,[[.553,.115,.133,.146],[.577,.117,.13,.143]],7);
    return m.mesh();
  }

  // The foreman carries a boiler and brass pressure gauge. His two drive
  // wheels turn in opposite directions while the pressure warning builds.
  function boiler(){
    const m=new Tailor();
    m.loft(0xaf0c22,[[-.25,.98,.55],[.14,.865,.61],[.91,1.27,.726],[1.32,1.3,.63],[1.56,.72,.55]],14);
    m.loft(0x5e3325,[[-.16,.97,.61],[.079,.96,.638]],14);
    m.loft(gold,[[.059,.97,.655],[.12,.98,.66]],14);
    m.rod(steel,[0,.14,-.583],[0,1.63,-.57],.73,.721,12);
    for(const s of [-1,1]){
      m.rod(0x56353b,[s*.86,.61,-.54],[s*1.11,2.23,-.66],.238,.208,10);
      m.rod(brass,[s*1.067,1.95,-.644],[s*1.14,2.27,-.67],.217,.274,10);
      m.rod(gold,[s*1.14,2.25,-.67],[s*1.15,2.32,-.675],.28,.29,12);
      m.rod(black,[s*1.15,2.32,-.675],[s*1.151,2.341,-.675],.185,.185,12);
      m.rod(bronze,[s*.37,.07,.57],[s*.93,1.407,.52],.088,.121,9);
      m.rod(gold,[s*.57,.54,.55],[s*.65,.741,.553],.118,.122);
      m.oval(0xd94a21,s*1.22,1.16,0,.526,.42,.546,10);
      m.rod(brass,[s*1.225,1.04,0],[s*1.235,1.14,0],.554,.53,12);
    }
    for(const [col,rad,z] of [[bronze,.603,.73],[gold,.548,.8],[black,.464,.834],[0xffdb8a,.427,.851]]){
      m.rod(col,[0,.806,.523],[0,.806,z],rad,rad,24);
    }
    for(let i=-4;i<=4;i++){
      const a=.48*i;
      m.rod(i>2?ruby:steel,[.303*sin(a),.806+.303*cos(a),.875],[.377*sin(a),.806+.377*cos(a),.875],.025,.018,5);
    }
    m.rod(black,[0,.806,.875],[0,.806,.93],.075,.07);
    return m.mesh();
  }
  function foreman(){
    const m=new Tailor();
    m.loft(0xf2a575,[[-.1,.291,.286],[.035,.434,.397],[.412,.491,.44],[.694,.41,.391]],12);
    m.loft(0x352026,[[-.205,.172,.185,.23],[.04,.434,.328,.151],[.219,.428,.39,.073]],12);
    for(const k of [-1,1]){
      m.rod(0xdce3eb,[.017*k,.164,.486],[.427*k,.094,.47],.127,.042,7);
      m.rod(black,[.222*k,.366,.287],[.222*k,.366,.51],.212,.214,14);
      m.rod(gold,[.222*k,.366,.495],[.222*k,.366,.565],.201,.191,14);
      m.rod(0x154877,[.222*k,.366,.561],[.222*k,.366,.592],.144,.142,14);
      m.rod(0x62efff,[.222*k,.366,.587],[.222*k,.366,.614],.111,.105,14);
      m.rod(white,[.195*k,.412,.622],[.231*k,.402,.625],.036,.027,6);
    }
    m.loft(0x26202a,[[.553,.63,.593],[.624,.627,.593],[.666,.479,.456],
      [1,.479,.446],[1.11,.52,.479],[1.153,.44,.41]],14);
    m.loft(brass,[[.649,.484,.464],[.759,.489,.461]],14);
    m.loft(gold,[[1.061,.516,.48],[1.096,.526,.492]],14);
    m.rod(gold,[0,.758,.454],[0,.758,.506],.131,.131,10);
    return m.mesh();
  }
  function driveWheel(){
    const m=new Tailor();
    m.rod(bronze,[0,0,-.07],[0,0,.08],.406,.4,18);
    m.rod(gold,[0,0,.065],[0,0,.11],.359,.35,18);
    m.rod(steel,[0,0,.108],[0,0,.128],.298,.289,18);
    for(let i=0;i<10;i++){
      const a=i*TAU/10, u=sin(a),v=cos(a);
      m.rod(brass,[.372*u,.372*v,0],[.501*u,.501*v,0],.082,.078,6);
      if(!(i%2))m.rod(brass,[0,0,.13],[.28*u,.28*v,.13],.053,.048,6);
    }
    m.rod(gold,[0,0,.122],[0,0,.169],.139,.123,8);
    return m.mesh();
  }
  function gauntlet(){
    const m=new Tailor();
    m.loft(0x9c142a,[[-.832,.294,.334],[-.61,.357,.408],[-.275,.37,.434],[.06,.306,.385]],10);
    m.loft(steel,[[-1.221,.355,.367,.18],[-.766,.464,.435,.119],[-.635,.352,.324,.071]],10);
    for(const y of [-1.18,-.81])m.loft(brass,[[y,.431,.45,.133],[y+.103,.453,.461,.132]],10);
    m.oval(0x392733,0,-1.38,.34,.377,.327,.441,9);
    for(const x of [-.23,0,.23])m.rod(bronze,[x,-1.27,.656],[x,-1.487,.717],.105,.104);
    return m.mesh();
  }
  function jackboot(){
    const m=new Tailor();
    m.loft(0x403443,[[-1.456,.42,.591,.15],[-1.287,.432,.59,.162],[-1.104,.343,.366],
      [-.464,.361,.338],[.106,.318,.333]],10);
    m.loft(bronze,[[-1.115,.358,.369],[-.722,.406,.43]],10);
    m.loft(gold,[[-.748,.414,.438],[-.679,.413,.434]],10);
    m.rod(brass,[0,-.556,.24],[0,-.556,.42],.24,.206,10);
    return m.mesh();
  }

  // The three per-instance channels carry hit flash, ash tint and dissolution.
  // A screen-door fade uses depth testing even where several rows intersect.
  function cloth(){
    const material=new T.MeshLambertMaterial({vertexColors:true});
    material.onBeforeCompile=shader=>{
      shader.vertexShader='varying float ashFade;\n'+shader.vertexShader.replace('#include <color_vertex>',[
        'float shade = max(color.r, max(color.g, color.b));',
        'vec3 ash = vec3(0.89,0.86,0.84)*(0.021 + 0.76*mix(shade,sqrt(shade),0.28));',
        'vColor = mix(color, ash, instanceColor.y);',
        'vColor = mix(vColor,vec3(1.39,1.29,1.07),instanceColor.x);',
        'ashFade = instanceColor.z;'
      ].join('\n'));
      shader.fragmentShader='varying float ashFade;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>',[
        '#include <clipping_planes_fragment>',
        'if (ashFade > 0.0 && fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711,0.00583)))) < ashFade) discard;'
      ].join('\n'));
    };
    return material;
  }
  function softMap(ring=false){
    const width=ring?128:48,pixels=new Uint8Array(width*width*4);
    for(let y=0,i=0;y<width;y++)for(let x=0;x<width;x++){
      const dist=Math.hypot((x+.5)*2/width-1,(y+.5)*2/width-1);
      const edge=Math.abs(dist-.815);
      const alpha=ring?clamp((.056-edge)*54,0,1)+.38*Math.exp(-20*edge)
        :Math.max(0,1-dist*dist)**2.35;
      pixels[i++]=255; pixels[i++]=255; pixels[i++]=ring?Math.round(255*Math.exp(-54*edge)):255;
      pixels[i++]=Math.min(255,Math.round(alpha*255));
    }
    const map=new T.DataTexture(pixels,width,width);
    map.minFilter=T.LinearMipmapLinearFilter; map.magFilter=T.LinearFilter;
    map.generateMipmaps=true; map.needsUpdate=true;
    return map;
  }

  window.createLegion=function createLegion(scene){
    const group=new T.Group();
    group.name='Legion';scene.add(group);
    const batches=[], fabric=cloth(), diffuse=softMap();
    function batch(name,mesh,limit,surface=fabric){
      const b=new T.InstancedMesh(mesh,surface,limit);
      b.name=name;b.frustumCulled=false;b.count=0;
      if(surface===fabric){
        b.instanceColor=new T.InstancedBufferAttribute(new Float32Array(limit*3),3);
        b.instanceColor.setUsage(T.DynamicDrawUsage);
      }
      b.instanceMatrix.setUsage(T.DynamicDrawUsage);
      group.add(b);batches.push(b);
      return b;
    }
    const uniform=batch('Azure coat',tunic(),150), braid=batch('Plait',plait(),150);
    const sleeves=batch('Volley',volley(),150);
    const crimson=batch('Red tide',raider(),475), enemyArms=batch('Charging arms',raiderArm(),950);
    const shoulder=batch('Heavy guard',shoulderPlate(),400);
    const thighs=[batch('Legion thighs',thigh(true),300),batch('Guard thighs',thigh(false),950)];
    const boots=[batch('Legion boots',shin(true),300),batch('Guard boots',shin(false),950)];
    // Compact ranks are projected at roughly half scale. Swap only geometry
    // when the formation size changes, preserving joint transforms and poses.
    const troopDetails=[
      [uniform,uniform.geometry,tunic(true)], [braid,braid.geometry,plait(true)],
      [sleeves,sleeves.geometry,volley(true)], [thighs[0],thighs[0].geometry,thigh(true,true)],
      [boots[0],boots[0].geometry,shin(true,true)]
    ];
    const guardDetails=[
      [crimson,crimson.geometry,raider(true)], [enemyArms,enemyArms.geometry,raiderArm(true)],
      [thighs[1],thighs[1].geometry,thigh(false,true)], [boots[1],boots[1].geometry,shin(false,true)]
    ];
    function detail(list,low){
      for(let i=0;i<list.length;i++)list[i][0].geometry=list[i][low?2:1];
    }
    const torso=batch('Boiler',boiler(),1), hat=batch('Foreman',foreman(),1);
    const fists=batch('Powered gauntlets',gauntlet(),2), feet=batch('Jackboots',jackboot(),2);
    const wheel=batch('Drive wheels',driveWheel(),3);
    const needle=batch('Pressure',new Tailor().rod(0xcb0d13,[0,0,0],[0,.311,0],.043,.018).mesh(),1);

    const floor=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);
    const transparent=(map,color,opacity)=>new T.MeshBasicMaterial({map,color,transparent:true,opacity,depthWrite:false});
    const shadow=batch('Contact shadows',floor,1280,transparent(diffuse,0x211421,.54));
    const rings=batch('Jade circles',floor,150,transparent(softMap(true),0x9dff68,1));
    const steam=batch('Engine steam',new T.PlaneGeometry(1,1),14,transparent(diffuse,0xfff8ed,.48));
    shadow.renderOrder=-5;rings.renderOrder=-4;
    const frame=new T.Object3D(),joint=new T.Object3D();
    const matrix=new T.Matrix4();
    let flash=0,ash=0,fade=0;
    function emit(mesh,m){
      const i=mesh.count++;
      mesh.setMatrixAt(i,m);
      if(mesh.instanceColor)mesh.instanceColor.setXYZ(i,flash,ash,fade);
    }
    function decal(mesh,x,z,w,h,y=.014){
      matrix.makeScale(w,1,h);matrix.setPosition(x,y,z);emit(mesh,matrix);
    }
    function part(mesh,x,y,z,rx=0,ry=0,rz=0,size=1,base=frame.matrix){
      joint.position.set(x,y,z);joint.rotation.set(rx,ry,rz);
      joint.scale.setScalar(size);joint.updateMatrix();
      matrix.multiplyMatrices(base,joint.matrix);emit(mesh,matrix);
    }
    function place(x,y,z,size,rx,ry,rz){
      frame.position.set(x,y,z);
      frame.rotation.set(rx,ry,rz);
      frame.scale.setScalar(size);
      frame.updateMatrix();
    }

    // Aim a two-link leg at a moving ankle. During the grounded half of the
    // stride the foot stays on the deck, while the other knee folds forward.
    function legs(enemy,h,step,lift,spread){
      const f=enemy?1:-1;
      for(let k=-1;k<=1;k+=2){
        const up=Math.max(0,k*lift);
        const dy=h-.086-(enemy?.188:.082)*up*up;
        const dz=f*k*step*(enemy?.227:.128);
        const theta=Math.atan2(-dz,dy);
        const flex=Math.acos(Math.min(1,Math.sqrt(dy*dy+dz*dz)/.68));
        const a=theta-f*flex,b=theta+f*flex;
        const x=k*spread;
        part(thighs[enemy],x,0,0,a);
        part(boots[enemy],x,-.34*cos(a),-.34*sin(a),b);
      }
    }
    const chest=new T.Matrix4();
    function ally(t,o,i){
      const a=t*10.6+(o.phase??i*1.36),stride=sin(a),bounce=Math.abs(stride);
      const s=o.scale||1, hip=.733+.022*bounce;
      const recoil=Math.max(0,sin(34*t+i*.27))**6;
      place(o.x,s*hip,o.z,s,0,0,0);
      legs(0,hip,stride,cos(a),.122);
      part(uniform,0,0,.021*recoil,-.055+.04*recoil,-.557+.049*stride,.029*stride);
      chest.copy(matrix);
      part(braid,-.027,.695,.143,-.23-.18*bounce,.01,.196*stride-.013,1,chest);
      part(sleeves,.033,0,.021*recoil,-.068+.091*recoil,-.15+.031*stride,.025*stride);
      decal(shadow,o.x+.152*s,o.z-.17*s,1.14*s,1.22*s);
      decal(shadow,o.x,o.z,.95*s,.62*s,.016);
      decal(rings,o.x,o.z,1.32*s,1.32*s,.032);
    }
    function enemy(t,o,i){
      const heavy=o.kind==='tank',runner=o.kind==='runner';
      const a=t*(heavy?9.8:runner?16.1:12.4)+(o.phase??i*1.83);
      const stride=sin(a),s=(heavy?1.16:runner?.935:1)*(o.scale||1);
      const hip=.677+.049*Math.abs(stride),lean=(runner?.441:.313)+.027*cos(a*2);
      flash=clamp((o.hit||0)*.92,0,1);
      place(o.x,s*hip,o.z,s,0,0,0);
      legs(1,hip,stride,cos(a),.094);
      part(crimson,0,0,0,lean,.185*stride,-.055*stride);
      chest.copy(matrix);
      if(heavy)emit(shoulder,chest);
      for(let k=-1;k<=1;k+=2){
        const reach=k*stride;
        part(enemyArms,k*.183,.396,.031,-.45+.88*reach,.07*k,
          k*(.715+.22*reach+.084*sin(i*23)),1,chest);
      }
      decal(shadow,o.x+.11*s,o.z-.155*s,.86*s,1.31*s);
      decal(shadow,o.x,o.z,.69*s,.54*s,.016);
    }
    function collapse(o,i){
      const age=clamp(o.age,0,.85);
      if(age>=.85)return;
      const a=o.phase??i*2.71, r=sin(a);
      const u=Math.min(1,age/.285),fall=u*(2-u);
      const roll=.14*r,angle=fall*(Math.PI/2+.026*r);
      flash=.76*(1-u);ash=1;
      fade=clamp((age-.614)/.236,0,1);
      const scale=1-fade*fade*.125;
      const y=(.694-.563*fall+.156*sin(Math.PI*u)+.047*Math.max(0,1-Math.abs(age-.338)*18))*scale;
      const z=o.z-.48*fall;
      place(o.x+.083*r*fall,y,z,scale,-angle,.29*r*fall,roll*(1-fall));
      part(crimson,0,0,0,.25-.19*fall);
      for(let k=-1;k<=1;k+=2){
        const bend=.23+.17*k*r+.42*(1-fall);
        part(thighs[1],k*.098,0,0,-bend,0,k*.17);
        part(boots[1],k*.149,-.33*cos(bend),.33*sin(bend),bend-.067,0,k*.16);
        part(enemyArms,k*.192,.39,.018,-.08-.33*(1-fall),0,k*(1.07+.18*r+.52*(1-fall)));
      }
      if(fade<.98)decal(shadow,o.x,z,(1.35-.52*fade)*scale,(.97+fall)*(1-fade));
    }
    function leader(t,b){
      const variant=b.variant||0,wind=clamp(b.windup||0,0,1);
      const a=t*4.4+(b.phase||0),stride=sin(a)*(1-wind);
      const y=1.47+.092*Math.abs(stride)-.07*wind;
      // Sustained volleys can hit every tick. Keep the boss readable throughout.
      flash=clamp(((b.hit||0)-.7)*.36,0,.12)*(.73+.27*sin(18*t));
      place(b.x,y,b.z,1,0,.055*stride,.024*stride);
      emit(torso,frame.matrix);
      part(needle,0,.806,.888,0,0,.66-2.27*wind+.083*sin(t*13));
      part(hat,0,1.474,.08,.086+.14*wind,.12*stride,0,1+.035*variant);
      for(let k=-1;k<=1;k+=2){
        part(feet,k*.568,.031+Math.max(0,-k*cos(a))*.189,0,-k*stride*.364,k*.104);
        part(fists,k*1.335,1.07+.388*wind,.133,-.208+k*.31*stride-1.945*wind,0,k*(.256+wind*.248));
        part(wheel,k*1.314,1.151,.464,0,0,k*(1.66*t+wind*2.44),variant===1?1.15:1);
        decal(shadow,b.x+k*.618,b.z+k*stride*.503,1.72,2.07);
        for(let i=0;i<7;i++){
          const u=(i/7+t*.847+(k>0?.23:0))%1;
          const r=(.51+.98*u)*(1-u*u);
          part(steam,k*(1.154+u*.636)+sin(u*11+k)*.093,2.37+1.76*u,-.66-u*.39,-.48,0,0,r);
        }
      }
      if(variant===2)part(wheel,0,2.37,.629,0,0,t*.86,.44);
      decal(shadow,b.x+.37,b.z-.27,5.65,3.65);
    }
    function update(t,allies,enemies,boss,fallen){
      for(let i=0;i<batches.length;i++)batches[i].count=0;
      detail(troopDetails,allies.length>78);
      detail(guardDetails,enemies.length+(fallen?.length||0)>132);
      flash=ash=fade=0;
      for(let i=0;i<allies.length&&i<150;i++)ally(t,allies[i],i);
      for(let i=0;i<enemies.length&&i<400;i++)enemy(t,enemies[i],i);
      if(boss)leader(t,boss);
      if(fallen)for(let i=0;i<fallen.length&&i<75;i++)collapse(fallen[i],i);
      for(let i=0;i<batches.length;i++){
        const b=batches[i];b.visible=b.count!==0;
        if(!b.visible)continue;
        b.instanceMatrix.needsUpdate=true;
        if(b.instanceColor)b.instanceColor.needsUpdate=true;
      }
    }
    return {update};
  };
})();
