
// Ring relief. The mathematical torus is the datum surface beneath the summit chain.
// Two periodic parameters close the landscape without a map seam.
window.RingRelief=(()=>{
 const tau=2*Math.PI,{sin,cos,abs,max,min,sqrt,floor}=Math;
 const sat=x=>x<0?0:x>1?1:x,soft=x=>(x=sat(x),x*x*(3-2*x));
 const mix=(a,b,t)=>a+(b-a)*t;
 const random=s=>()=>((s=Math.imul(s,1664525)+1013904223|0)>>>0)/4294967296;
 const rng=random(854790);
 const lut=Float32Array.from({length:256*256},()=>rng()-.5);
 function noise(x,y){
  let a=floor(x),b=floor(y);
  x=soft(x-a);y=soft(y-b);
  const i=a&255,j=(a+1)&255,k=(b&255)<<8,l=((b+1)&255)<<8;
  return mix(mix(lut[k+i],lut[k+j],x),mix(lut[l+i],lut[l+j],x),y)
 }
 function fBm(x,y){
  return noise(x,y)+.51*noise(1.72*x+1.1*y,1.72*y-1.1*x)+
   .27*noise(2.31*x+3.65*y,2.31*y-3.65*x)+.14*noise(x-8.76*y,y+8.76*x)
 }
 const forms={
  glacier:['atomic','coherent','ic','accp','semiNormal','noeth','cic','mori','cdvr','krull','pre'],
  ochre:['pid','ed','ded','ufd','norm','ultra','bez','hfd'],
  basalt:['schreier','gcd','ffd','banach','gor','complete','dvr','hensel'],
  jade:['val','local','nlocal','semilocal','ucat','prufer','reg','cat']
 };
 // C is the nearest point on the core circle. The signed normal
 // displacement is along (P-C)/r, including the inside and rear arcs.
 function lift(p,h,R){
  const u=Math.hypot(p[0],p[1]),b=u-R;
  const t=h/Math.hypot(b,p[2]),s=1+t*b/u;
  return [p[0]*s,p[1]*s,p[2]*(1+t),1]
 }
 // DEM datum in metres: lower edge, upper edge, sample pitch, pixels per side.
 const surveyMeters=[[5454,8753,33.75,247],[2286.77,4477.24,4.48,1024],[943,3754,31.17,359],[1542.48,4789.81,26.63,289],[783,1822,16.53,315],[5013,8569,30.97,268],[2359,5887,38.16,383],[1022,1998,15.75,178],[1584.46,4391.64,18.85,512],[959,2867,12.47,395],[3839,6940,32.18,270],[898.43,2534.98,16.99,512],[3857,5053,38.22,217],[1745,4534,38.16,334],[2260,5599,30.94,388],[1980.98,5109.94,29.4,435],[2666,5628,27.79,396],[2235,5022,28.09,285],[1375.7,3679.84,33.66,297],[3180,5594,36.13,288],[74,2455,37.2,306],[219,2664,28.8,358],[520.85,2501.26,29.58,343],[1153.09,3424.97,16.8,512],[1692.83,4304.88,23.05,512],[3628,5882,38.22,306],[3906,6262,38.21,264],[4738,6455,32.74,238],[908,4051,38,224],[425,1526,15.41,350],[914,3102,16.63,355],[2114,3932,17.53,308],[3387.97,4417.62,8.2,512],[2692.11,4301.84,16.99,512],[2326.83,2838.37,7.31,122],[1337.7,2954.15,12.93,344],[1777,3556,24.12,275],[1220.88,2693.9,6.74,512],[496,861,17.27,318],[1209.22,1526.52,3.12,512]];
 function register(all,R,r){
  const groups=Object.values(forms);
  for(const n of all){
   const [x,y,z]=n.world,d=Math.hypot(x,y),u=Math.atan2(y,x),v=Math.atan2(z,d-R);
   const i=groups.findIndex(ids=>ids.includes(n.id));

   n.kind=i<0?4:i;
   n.dem=order.indexOf(n.id);n.u=u;n.v=v;
   const [low,high,pitch,count]=surveyMeters[n.dem];
   // kilometres along the torus normal and local tangent. Retain the
   // actual signed datum instead of putting the crop minimum at sea level.
   n.altitude=high*.001;
   n.baseKm=low*.001;
   n.gain=(high-low)*.001;
   n.coast=-low/(high-low);
   n.span=(count-1)*pitch*.0005;
   n.skirt=2.55*n.baseKm/n.span;
   n.bound=1.85*n.span+2.9*n.baseKm;
   const [bearing,,ice,trees,rock,rough]=facies[n.dem];
   n.slopeView=profile[n.dem][2]*Math.PI/180;
   n.snow=ice>1?ice:(low+(.32+.63*ice)*(high-low))/high;
   n.trees=trees===0?0:Math.min(.97,(.87*low+trees*(high-low))/high);n.rock=[rock>>16,rock>>8&255,rock&255];n.rough=rough;
   n.phase=(views[n.id]?.[0]??1.57)+bearing*Math.PI/180-Math.PI;
   n.c=cos(n.phase);n.s=sin(n.phase);
   const normal=[x*(d-R)/(d*r),y*(d-R)/(d*r),z/r];
   n.summit=[x+n.altitude*normal[0],y+n.altitude*normal[1],z+n.altitude*normal[2],1];
  }
 }
 const palette=[
  [[57,97,120],[128,155,171],[237,246,255]],
  [[105,70,45],[202,108,54],[255,216,145]],
  [[39,74,68],[100,121,123],[198,202,187]],
  [[15,82,75],[53,137,100],[168,191,131]],
  [[36,89,63],[118,153,72],[225,201,133]]
 ];
 // Tangent charts for digitized mountain relief. h=0 is the ocean.
 const names=[
  {
    "en": "Mount Everest",
    "zh": "珠穆朗玛峰"
  },
  {
    "en": "Matterhorn",
    "zh": "马特洪峰"
  },
  {
    "en": "Mount Fuji",
    "zh": "富士山"
  },
  {
    "en": "Mont Blanc",
    "zh": "勃朗峰"
  },
  {
    "en": "Huangshan massif",
    "zh": "黄山群峰"
  },
  {
    "en": "K2",
    "zh": "乔戈里峰"
  },
  {
    "en": "Kilimanjaro, Kibo",
    "zh": "乞力马扎罗山基博峰"
  },
  {
    "en": "Huashan, South Peak",
    "zh": "华山南峰"
  },
  {
    "en": "Mount Rainier",
    "zh": "雷尼尔山"
  },
  {
    "en": "Fitz Roy",
    "zh": "菲茨罗伊峰"
  },
  {
    "en": "Aconcagua",
    "zh": "阿空加瓜山"
  },
  {
    "en": "Mount St. Helens",
    "zh": "圣海伦斯火山"
  },
  {
    "en": "Mount Kenya",
    "zh": "肯尼亚山"
  },
  {
    "en": "Mount Meru",
    "zh": "梅鲁山"
  },
  {
    "en": "Mount Damavand",
    "zh": "达马万德峰"
  },
  {
    "en": "Mount Ararat",
    "zh": "阿勒山"
  },
  {
    "en": "Mount Elbrus",
    "zh": "厄尔布鲁士山"
  },
  {
    "en": "Mount Kazbek",
    "zh": "卡兹别克山"
  },
  {
    "en": "Teide",
    "zh": "泰德峰"
  },
  {
    "en": "Pico de Orizaba",
    "zh": "奥里萨巴峰"
  },
  {
    "en": "Mayon Volcano",
    "zh": "马荣火山"
  },
  {
    "en": "Osorno Volcano",
    "zh": "奥索尔诺火山"
  },
  {
    "en": "Mount Taranaki",
    "zh": "塔拉纳基山"
  },
  {
    "en": "Mount Hood",
    "zh": "胡德山"
  },
  {
    "en": "Mount Shasta",
    "zh": "沙斯塔山"
  },
  {
    "en": "Cotopaxi",
    "zh": "科托帕希火山"
  },
  {
    "en": "Chimborazo",
    "zh": "钦博拉索山"
  },
  {
    "en": "Mount Kailash",
    "zh": "冈仁波齐峰"
  },
  {
    "en": "Mount Kinabalu",
    "zh": "京那巴鲁山"
  },
  {
    "en": "Mount Tai",
    "zh": "泰山"
  },
  {
    "en": "Mount Emei",
    "zh": "峨眉山"
  },
  {
    "en": "Yushan",
    "zh": "玉山"
  },
  {
    "en": "Mount Whitney",
    "zh": "惠特尼山"
  },
  {
    "en": "Pikes Peak",
    "zh": "派克峰"
  },
  {
    "en": "Mount Olympus",
    "zh": "奥林匹斯山"
  },
  {
    "en": "Zugspitze",
    "zh": "楚格峰"
  },
  {
    "en": "Mount Assiniboine",
    "zh": "阿西尼博因山"
  },
  {
    "en": "Half Dome",
    "zh": "半穹顶"
  },
  {
    "en": "Uluru",
    "zh": "乌鲁鲁"
  },
  {
    "en": "Cathedral Rock",
    "zh": "大教堂岩"
  }
];
 const order=["atomic","field","rankone","ic","val","cdvr","ed","local","noeth","prufer","accp","complete","banach","gor","ffd","bfd","mori","pre","ultra","norm","ufd","hfd","pid","semiNormal","coherent","krull","cic","dvr","reg","ucat","cat","nlocal","schreier","semilocal","affine","gcd","cm","hensel","ded","bez"];
 const views={field:[1.58,51],banach:[2.12,54],dvr:[-1.1,55],cdvr:[1.74,71],rankone:[1.69,62],reg:[1.58,58],complete:[1.75,69],affine:[1.57,49],gor:[2.17,54],cm:[1.75,68],ucat:[1.45,56],hensel:[1.42,63],nlocal:[1.62,51],cat:[-.68,50],semilocal:[1.55,75],mori:[1.57,81],coherent:[1.49,77],noeth:[-.32,58],ic:[1.57,59],atomic:[1.57,64],semiNormal:[1.41,72],accp:[1.48,73],krull:[.17,58],prufer:[.68,57],schreier:[.25,59],ded:[.02,57],ultra:[1.79,52],ed:[1.37,50],norm:[1.83,56],pid:[2.20,59],ufd:[4.72,84],bfd:[4.47,64],pre:[4.72,63],val:[1.65,55],cic:[1.37,62],local:[1.64,46],gcd:[.3,60],bez:[.16,56],ffd:[4.2,60],hfd:[4.9,56]};
 const facies=[
  [228,0.28,0.3,0.09,0x544e4e,0.98], // 0 atomic
  [42,0.23,0.31,0.2,0x4e525b,1.15], // 1 field
  [48,0.16,0.57,0.34,0x45516a,0.53], // 2 rankone
  [183,0.35,0.24,0.12,0x656a70,0.75], // 3 ic
  [3,0.36,1.6,0.89,0xb9a583,1.42], // 4 val
  [163,0.11,0.18,0.01,0x525665,0.95], // 5 cdvr
  [26,0.32,0.82,0.39,0x6b6b72,0.67], // 6 ed
  [139,0.37,1.6,0.77,0xb6aa95,1.61], // 7 local
  [46,0.25,0.35,0.18,0x5c5362,0.82], // 8 noeth
  [92,0.25,0.27,0.07,0x837870,1.71], // 9 prufer
  [165,0.27,0.42,0.1,0x716067,1.18], // 10 accp
  [6,0.16,0.65,0.2,0x77797b,0.65], // 11 complete
  [36,0.27,0.87,0.4,0x635e5a,1.55], // 12 banach
  [88,0.21,1.4,0.57,0x786054,1.36], // 13 gor
  [205,0.22,0.6,0.15,0x545760,0.65], // 14 ffd
  [38,0.2,0.72,0.16,0x705963,0.76], // 15 bfd
  [180,0.24,0.12,0.04,0x485360,0.56], // 16 mori
  [127,0.38,0.63,0.15,0x716460,0.93], // 17 pre
  [55,0.19,1.65,0.04,0xae663e,1.03], // 18 ultra
  [112,0.19,0.66,0.27,0x676578,0.82], // 19 norm
  [229,0.066,1.58,0.71,0x464851,0.78], // 20 ufd
  [135,0.18,0.62,0.32,0x454f65,0.69], // 21 hfd
  [260,0.103,0.954,0.53,0x70544c,0.91], // 22 pid
  [181,0.21,0.46,0.24,0x5d626b,0.94], // 23 semiNormal
  [6,0.18,0.5,0.28,0x776775,0.76], // 24 coherent
  [283,0.155,0.45,0.15,0x905746,0.74], // 25 krull
  [213,0.18,0.61,0.12,0x695955,0.87], // 26 cic
  [5,0.3,0.46,0.04,0x544b49,1.17], // 27 dvr
  [36,0.34,1.6,0.37,0x7b7b77,1.6], // 28 reg
  [155,0.31,1.66,0.92,0xaaa487,1.05], // 29 ucat
  [178,0.4,1.6,0.9,0x958f81,1.36], // 30 cat
  [87,0.48,1.62,0.74,0x81796c,1.35], // 31 nlocal
  [93,0.24,0.61,0.12,0x987f6d,1.6], // 32 schreier
  [80,0.31,0.59,0.46,0x81766c,1.04], // 33 semilocal
  [136,0.47,1.6,0.16,0xb1a598,1.34], // 34 affine
  [270,0.3,0.5,0.28,0x89898a,1.22], // 35 gcd
  [12,0.26,0.32,0.27,0x716b69,1.06], // 36 cm
  [223,0.35,1.6,0.34,0xc5b7a6,1.23], // 37 hensel
  [22,0.047,1.6,0,0xc4512e,1.32], // 38 ded
  [89,0.076,1.58,0.24,0xbd5930,1.64], // 39 bez
 ];
 // Relative relief in the source crop, visual relief factor and downward viewing angle.
 const profile=[
  [0.28,1.24,9],
  [0.34,1.32,5],
  [0.21,1.01,3],
  [0.27,1.29,11],
  [0.13,1.45,16],
  [0.38,1.12,7],
  [0.16,1.05,13],
  [0.22,1.52,10],
  [0.22,1.19,8],
  [0.29,1.25,4],
  [0.26,1.14,9],
  [0.16,1.19,21],
  [0.11,1.6,10],
  [0.17,1.09,23],
  [0.22,1.05,5],
  [0.2,1.12,6],
  [0.2,0.98,9],
  [0.22,1.16,7],
  [0.19,1.07,12],
  [0.19,1.13,8],
  [0.19,1.15,3],
  [0.19,0.95,4],
  [0.17,1.24,4],
  [0.21,1.18,7],
  [0.18,1.04,6],
  [0.16,1.33,9],
  [0.19,1.17,8],
  [0.15,1.63,6],
  [0.24,1.51,12],
  [0.14,1.46,9],
  [0.22,1.18,7],
  [0.17,1.49,11],
  [0.19,1.18,15],
  [0.13,1.17,10],
  [0.31,1.24,6],
  [0.25,1.38,12],
  [0.2,1.69,5],
  [0.28,1.31,3],
  [0.06,1.6,5],
  [0.18,1.3,4],
 ];
 // Each chart has its own sample spacing. Both renderers and the moving
 // camera read the same 13-bit survey, stored as two-dimensional differences.
 const [gridWidth,gridHeight,grids]=[2048, 3375, [[1259, 2910, 247, 0], [0, 0, 1024, 0], [1614, 1919, 359, 2], [1299, 2621, 289, 0], [678, 2286, 315, 0], [0, 2908, 268, 0], [1614, 1536, 383, 2], [1852, 2909, 178, 0], [1024, 0, 512, 2], [831, 1536, 395, 0], [605, 2907, 270, 0], [1536, 0, 512, 2], [1259, 3157, 217, 2], [344, 2282, 334, 2], [1226, 1536, 388, 2], [0, 1536, 435, 2], [435, 1536, 396, 2], [0, 2623, 285, 0], [308, 2616, 297, 1], [1588, 2621, 288, 2], [993, 2600, 306, 2], [1226, 1924, 358, 2], [1584, 2278, 343, 2], [1024, 512, 512, 2], [1536, 512, 512, 2], [678, 2601, 306, 1], [1588, 2909, 264, 2], [268, 2913, 238, 1], [268, 3151, 224, 0], [435, 1932, 350, 0], [831, 1931, 355, 0], [0, 2315, 308, 0], [0, 1024, 512, 1], [512, 1024, 512, 2], [1852, 3087, 122, 1], [0, 1971, 344, 0], [984, 2906, 275, 0], [1024, 1024, 512, 1], [1186, 2282, 318, 1], [1536, 1024, 512, 1]]];
 let relief;
 function tile(){
  if(relief)return relief;
  const data=atob(window.__dvrMeter.packs[0]),cells=new Uint16Array(gridWidth*gridHeight);
  let at=0;
  for(const [sx,sy,n] of grids){
   for(let j=0;j<n;j++){
    let previous=0;
    for(let i=0,ix=(sy+j)*gridWidth+sx;i<n;i++,ix++){
     const d=data.charCodeAt(at++);
     const above=j?cells[ix-gridWidth]:0;
     const z=d===255?data.charCodeAt(at++)*256+data.charCodeAt(at++):above+previous+d-127;
     cells[ix]=z;previous=z-above
    }
   }
  }
  if(at!==data.length)throw Error('Incomplete height samples');
  return relief=cells
 }
 function elevation(id,x,y,a=tile()){
  const [ox,oy,n]=grids[id],w=gridWidth;
  const X=(n-1)*sat(x*.5+.5),Y=(n-1)*sat(y*.5+.5);
  const i=min(floor(X),n-2),j=min(floor(Y),n-2),at=(oy+j)*w+ox+i,rx=X-i,ry=Y-j;
  return mix(mix(a[at],a[at+1],rx),mix(a[at+w],a[at+w+1],rx),ry)/8191
 }
 // Composite adjoining ridges at survey resolution, before the GPU
 // relief pass. The diagram and all donor data retain the source DEMs.
 let flightRelief;
 function ranges(list){
  if(flightRelief){
   for(const n of list)n.heightMap=flightRelief;
   return
  }
  flightRelief=tile();
  for(const n of list)n.heightMap=flightRelief;
 }
 function uploadRelief(){
  const a=flightRelief||tile(),data=new Uint8Array(a.length*2);
  for(let i=0;i<a.length;i++){
   const v=Math.round(a[i]*65535/8191);
   data[i*2]=v>>8;data[i*2+1]=v&255
  }
  return data
 }

 function seaFloor(n,x,y){
  const rad=sqrt(x*x+y*y);
  if(n.skirt>0){
   const stretch=Math.max(0,rad-.76);
   const t=Math.min(rad,.76)+2*stretch/(1+Math.sqrt(1+4*n.skirt*stretch));
   if(t>=1.68)return -1.65;
   const uv=t<=.80?t:.80+.19*(1-Math.exp(-5.263158*(t-.80)));
   const k=uv/Math.max(rad,.000001),u=(x*n.c+y*n.s)*k,v=(x*n.s-y*n.c)*k;
   const base=elevation(n.dem,u,v,n.heightMap);
   const bay=.045*sin(6*u+3*v+n.dem)+.042*cos(8*v-4*u-.63*n.dem)+.023*sin(14*u-11*v+2*n.dem);
   return mix((base-n.coast)*n.gain,-.18,soft((t-.80+.68*bay*soft((t-.80)/.32))/.74));
  }
  if(rad>=1.42)return -1.65;
  const u=x*n.c+y*n.s,v=x*n.s-y*n.c;
  const base=elevation(n.dem,u,v,n.heightMap);
  const bay=.045*sin(6*u+3*v+n.dem)+.042*cos(8*v-4*u-.63*n.dem)+.023*sin(14*u-11*v+2*n.dem);
  const edge=soft((rad+.42*bay+.79*bay*base-.62)/.32);
  return mix((base-n.coast)*n.gain,-1.65,edge)
 }
 // Keep the labels, hit targets and peak vertices in the same normal frame.

 function terrain(R,r,nodes,U,V){
  const index=new Map(),count=U*V;
  const G=new Float32Array(count*9),base=new Float32Array(count*3);
  const mass=nodes.map(()=>[]),tip=new Int32Array(nodes.length);
  const layout=nodes.map((n,k)=>{
   const i=(Math.round(n.u*U/tau)+U)%U,j=(Math.round(n.v*V/tau)+V)%V;
   const p=i*V+j;
   if(index.has(p))throw Error('Two summits share one vertex');
   index.set(p,n);tip[k]=p;
   const [x,y,z]=n.world,a=cos(n.u),b=sin(n.u),t=sin(n.v);
   return {x,y,z,dx:-b,dy:a,ex:-a*t,ey:-b*t,ez:cos(n.v),scale:1/n.span}
  });
  for(let i=0,p=0;i<U;i++)for(let j=0;j<V;j++,p++){
   const pin=index.get(p),u=pin?pin.u:tau*i/U,v=pin?pin.v:tau*j/V;
   const a=cos(u),b=sin(u),c=cos(v),s=sin(v),D=R+r*c;
   const x=D*a,y=D*b,z=r*s;
   let dist=1e6,id=0;
   for(let k=0;k<layout.length;k++){
    const q=layout[k],px=x-q.x,py=y-q.y,pz=z-q.z;
    const d=(px*px+py*py+pz*pz)*q.scale*q.scale;
    if(d<dist){dist=d;id=k}
   }
   const n=nodes[id],q=layout[id],dx=x-q.x,dy=y-q.y,dz=z-q.z;
   const tx=(dx*q.dx+dy*q.dy)*q.scale,ty=(dx*q.ex+dy*q.ey+dz*q.ez)*q.scale;
   const height=pin?n.altitude:seaFloor(n,tx,ty);
   const h=max(0,height),m=h/n.altitude,o=p*9;
   if(pin)n.foot=0;
   const d=R+(r+h)*c;
   G[o]=d*a;G[o+1]=d*b;G[o+2]=(r+h)*s;
   if(m>0){
    mass[id].push(p);
    base[3*p]=a*c*h;base[3*p+1]=b*c*h;base[3*p+2]=s*h
   }
   const wash=noise(x*.115+z*.074,y*.112-z*.029);
   const shore=soft((height+1.65)/1.68);
   const shoal=soft((height+.24)/.24);
   const tree=soft((n.trees-m)*6),snow=soft((m+.13*wash-n.snow)*9);
   for(let k=0;k<3;k++){
    const water=mix([14,72,103][k],[52,161,172][k],shore)+wash*12+shoal*39;
    const rock=mix(n.rock[k],[35,99,62][k],tree);
    G[o+6+k]=m>0?mix(rock+wash*39,[241,246,251][k],snow):water
   }

  }
  const heights=Float32Array.from(nodes,()=>1);
  function update(initial){
   let changed=initial;
   for(let k=0;k<nodes.length;k++){
    const n=nodes[k],rise=n.waiting?0:soft(n.fill);
    const diff=rise-heights[k];if(!diff)continue;
    for(const p of mass[k]){
     G[p*9]+=diff*base[3*p];G[p*9+1]+=diff*base[3*p+1];G[p*9+2]+=diff*base[3*p+2]
    }
    heights[k]=rise;changed=true
   }
   if(!changed)return;
   for(let i=0;i<U;i++)for(let j=0;j<V;j++){
    const o=(i*V+j)*9,a=((i+1)%U*V+j)*9,b=((i+U-1)%U*V+j)*9,
     c=(i*V+(j+1)%V)*9,d=(i*V+(j+V-1)%V)*9;
    const x=G[a]-G[b],y=G[a+1]-G[b+1],z=G[a+2]-G[b+2];
    const u=G[c]-G[d],v=G[c+1]-G[d+1],w=G[c+2]-G[d+2];
    const nx=y*w-z*v,ny=z*u-x*w,nz=x*v-y*u,k=1/sqrt(nx*nx+ny*ny+nz*nz);
    G[o+3]=k*nx;G[o+4]=k*ny;G[o+5]=k*nz
   }
  }
  update(true);
  return {U,V,vertices:G,update,tip}
 }
 let textures;
 function data(R,r,nodes){
  if(textures)return textures;
  // Region index and true surface relief for the near and far grids.
  const width=256,height=768,map=new Uint8Array(width*height);
  for(let i=0;i<height;i++){
   const u=i*tau/height,a=cos(u),b=sin(u);
   for(let j=0;j<width;j++){
    const v=j*tau/width,x=a*(R+r*cos(v)),y=b*(R+r*cos(v)),z=r*sin(v);
    let minD=1e9;
    for(let k=0;k<nodes.length;k++){
     const n=nodes[k],p=n.world;
     const d=((x-p[0])**2+(y-p[1])**2+(z-p[2])**2)/(n.span*n.span);
     if(d<minD){minD=d;map[i*width+j]=k}
    }
   }
  }
  const weather=new Uint8Array(64**3),rnd=random(782635);
  for(let i=0;i<weather.length;i++)weather[i]=rnd()*256;
  return textures={terrain:map,noise:weather,width,height,grids,gridWidth,gridHeight,uploadRelief}
 }
 return {register,lift,terrain,data,seaFloor,views,names,fBm,ranges}

})();


;

// Integral-domain implications on a vertical torus. Coordinates in the
// drawing are measured from its centre, with positive y pointing down.
// Every joint and every route lies on (hypot(x,y)-R)^2+z^2=r^2.
window.RingSpace=()=>{
 'use strict';
 const R=293,r=R*20/67,outer=R+r,inner=R-r,N=96;
 // x, y, side of the tube. The levels respect the partial order, even
 // where paths turn around the upper and lower lips of the opening.
 const positions={
  cdvr:[34,374,1],dvr:[-57,300,1],field:[-171,325,1],ed:[-244,231,1],
  pid:[-324,165,1],ufd:[-354,59,-1],bez:[-183,120,1],val:[-9,233,1],
  gcd:[-280,-52,1],schreier:[-237,-117,1],pre:[-233,-210,-1],
  hfd:[-330,-20,-1],ffd:[-275,19,-1],bfd:[-355,-125,-1],
  accp:[-226,-279,1],atomic:[-47,-364,1],
  ded:[-211,67,1],prufer:[-199,-135,1],coherent:[87,-348,1],
  krull:[-117,-186,1],cic:[14,-243,1],ic:[-85,-297,1],
  semiNormal:[-154,-341,-1],noeth:[125,-244,1],mori:[234,-294,1],
  rankone:[88,279,1],reg:[198,219,1],gor:[293,134,-1],cm:[350,51,-1],
  complete:[180,322,1],nlocal:[235,-48,1],hensel:[238,70,1],
  local:[337,-113,1],semilocal:[246,-206,-1],
  affine:[251,186,-1],ucat:[290,-1,1],cat:[273,-152,1],
  banach:[-116,344,1],ultra:[-172,222,1],norm:[-283,119,1]
 };
 const sqrt=x=>Math.sqrt(Math.max(0,x)),mix=(a,b,t)=>a+(b-a)*t;
 const smooth=t=>t*t*(3-2*t);
 const point=([x,y,s])=>{
  const q=(Math.hypot(x,y)-R)/r;
  if(Math.abs(q)>1+1e-8)throw Error('Point outside the tube '+[x,y]);
  return [x,y,s*r*sqrt(1-q*q),1]
 };
 // Two smooth offsets route a wire clear of unrelated summits. When a path
 // crosses the rim they adjust the meridian angle, otherwise the lateral
 // coordinate. Both offsets vanish at the junctions.
 const clearance={
  'ufd-ic':[0.045,0.075],'bez-ic':[9,0],'val-local':[-19,29],
  'accp-atomic':[24,3],'ffd-bfd':[-9,0],'pid-ded':[21,3],
  'ded-noeth':[12,-6],'prufer-coherent':[-6,-3],'ufd-krull':[-0.06,0.015],
  'krull-mori':[-48,6],'dvr-reg':[-6,0],'rankone-cic':[-6,-9],
  'complete-hensel':[-8,3],'complete-nlocal':[3,6],'hensel-local':[9,3],
  'ucat-noeth':[12,3],'banach-norm':[-12,0]
 };
 // On each horizontal section follow the wall rather than taking a
 // chord through the hole. The two halves communicate only in the caps.
 function route(a,b,key,t){
  if(t<=0)return point(a);
  if(t>=1)return point(b);
  const y=mix(a[1],b[1],t),lo=sqrt(inner*inner-y*y),hi=sqrt(outer*outer-y*y);
  const sign=Math.sign(a[0]),corr=clearance[key];
  const shift=corr?corr[0]*Math.sin(Math.PI*t)+corr[1]*Math.sin(2*Math.PI*t):0;
  let x,s=a[2];
  if(Math.sign(b[0])!==sign){
   if(a[2]!==b[2])throw Error('Unmatched cap '+key);
   const below=a[1]>inner,above=b[1]<-inner;
   if(!below&&!above)throw Error('Crossing the hole '+key);
   const start=below?0:Math.max(0,(a[1]+inner+(key==='krull-mori'?23:3))/(a[1]-b[1]));
   const end=above?1:Math.min(1,(a[1]-inner-3)/(a[1]-b[1]));
   const jamb=({'krull-mori':136,'prufer-coherent':110,'val-local':68,'ded-noeth':132})[key]||88;
   const l=start===0?a[0]:jamb*sign,h=end===1?b[0]:-jamb*sign;
   if(t<start)x=mix(a[0],l,smooth(t/start))-(key==='ded-noeth'?53:key==='prufer-coherent'?11:0)*Math.sin(Math.PI*t/start);
   else if(t>end){
    const u=(t-end)/(1-end);
    x=mix(h,b[0],smooth(u))+(key==='val-local'?126:0)*Math.sin(Math.PI*u)
   }
   else x=mix(l,h,smooth((t-start)/(end-start)));
  }else if(a[2]!==b[2]){
   // Switching the visible sheet takes place on the rim. cos(v) has
   // horizontal tangent there, so the two halves meet smoothly in 3D.
   const phase=p=>Math.acos(Math.abs(p[0])/sqrt(outer*outer-p[1]*p[1]))*p[2];
   const v=mix(phase(a),phase(b),t)+shift;
   x=hi*Math.cos(v)*sign;s=Math.sign(v)||1;
  }else{
   const arc=({ 'pid-ufd':-13,'pid-bez':12,'ufd-ffd':7,'bez-gcd':27,
    'gcd-schreier':14,'ded-prufer':-17,'ded-krull':-71,'hfd-bfd':-16,'bez-prufer':-16,'ufd-krull':-40,
    'schreier-ic':5,'prufer-ic':27,'field-ed':-12,'field-dvr':-11,'dvr-ed':22,'dvr-val':-9,
    'nlocal-local':-8,'hensel-local':32,'reg-gor':12,'complete-hensel':48,
    'complete-nlocal':47,'nlocal-noeth':48,'ucat-cat':-18,'ucat-noeth':-32,'affine-ucat':14,
    'banach-norm':14,'ultra-norm':12,'noeth-mori':22,'bfd-accp':-30,'rankone-cic':232
   })[key]||0;
   x=mix(a[0],b[0],t*.44+.56*smooth(t))+arc*Math.sin(t*Math.PI)
  }
  if(a[2]===b[2])x+=shift;
  const margin=.07*Math.sin(Math.PI*t);
  x=(Math.sign(x)||1)*Math.max(lo?lo+margin:0,Math.min(hi-(a[2]===b[2]?margin:0),Math.abs(x)));
  return point([x,y,s])
 }
 function model(nodes,links){
  for(const n of Object.values(nodes)){
   n.world=point(positions[n.id]);n.z=n.world[2]
  }
  for(const l of links){
   const a=positions[l.a],b=positions[l.b];
   if(a[1]<=b[1])throw Error('Check ascending '+l.key);
   l.world=Array.from({length:N+1},(_,i)=>route(a,b,l.key,i/N));
  }
 }
 return {R,r,model}
};

