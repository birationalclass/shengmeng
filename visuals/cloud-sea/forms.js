// Closed centre lines. Coordinates are in a Y-up plane, with the tube included
// in the unit radius. Samples are equally spaced for seeding cloud parcels.
const {sin,cos,hypot,min,max,ceil,floor}=Math;
const tau=2*Math.PI;

function polar(fn,n=240) {
  return Array.from({length:n},(_,i)=>fn(tau*i/n));
}

// Cubic arcs for half a silhouette. Reflect through either axis to close it.
function mirror(horizontal,start,...arcs) {
  const path=[start];
  let [x,y]=start;
  for(const [a,b,c,d,e,f] of arcs) {
    for(let i=1;i<=32;i++){
      const t=i/32,s=1-t;
      path.push([x*s*s*s+3*a*s*s*t+3*c*s*t*t+e*t*t*t,
                 y*s*s*s+3*b*s*s*t+3*d*s*t*t+f*t*t*t]);
    }
    x=e;y=f;
  }
  for(let i=path.length-2;i>0;i--){
    const [u,v]=path[i];
    path.push(horizontal?[u,-v]:[-u,v]);
  }
  return path;
}

function outline(name,r,path,radial=false) {
  const xs=path.map(p=>p[0]),ys=path.map(p=>p[1]);
  const cx=radial?0:(min(...xs)+max(...xs))/2;
  const cy=radial?0:(min(...ys)+max(...ys))/2;
  const scale=(1-r)/max(...path.map(([x,y])=>hypot(x-cx,y-cy)));
  const arc=[0];
  path.push(path[0]);
  for(let i=1;i<path.length;i++) {
    const [x,y]=path[i-1],[u,v]=path[i];
    arc.push(arc[i-1]+hypot(u-x,v-y));
  }
  const length=arc.at(-1),count=10*ceil(length*scale/.40),points=[];
  let j=1;
  for(let i=0;i<count;i++) {
    const s=length*i/count;
    while(arc[j]<s)j++;
    const t=(s-arc[j-1])/(arc[j]-arc[j-1]);
    const [x,y]=path[j-1],[u,v]=path[j];
    points.push([(x+(u-x)*t-cx)*scale,(y+(v-y)*t-cy)*scale,r]);
  }
  return {name,points};
}

export const forms=[
  outline('爱心',.15,mirror(false,[0,.43],
    [.36,1.02,.99,.77,.99,.27],[.99,-.17,.43,-.53,0,-.96])),
  outline('甜甜圈',.24,polar(t=>[sin(t),cos(t)])),
  outline('无限',.135,polar(t=>{
    const x=cos(t)/(1+sin(t)**2);
    return [x,1.31*x*sin(t)];
  })),
  outline('五角星',.122,polar(t=>{
    const r=cos(t*5)>0?1:.46;
    return [r*sin(t),r*cos(t)];
  },10),true),
  outline('小兔',.12,mirror(false,[0,.18],
    [.17,.18,.13,.96,.44,.96],[.77,.96,.64,.41,.49,.11],
    [.68,.05,.81,-.09,.81,-.3],[.81,-.61,.46,-.78,0,-.78])),
  outline('小熊',.135,mirror(false,[0,.57],
    [.11,.57,.2,.56,.31,.52],[.36,.93,.8,1,.99,.72],
    [1.16,.47,.99,.21,.8,.19],[1.03,-.35,.68,-.83,0,-.83])),
  outline('花朵',.124,polar(t=>{
    const r=.52+.48*Math.abs(cos(2.5*t));
    return [r*sin(t),r*cos(t)];
  }),true),
  outline('月牙',.125,mirror(true,[-.95,0],
    [-.95,.72,-.13,1.18,.56,.84],[-.02,.7,-.12,.31,-.12,0])
    .map(([x,y])=>[x*cos(.3)-y*sin(.3),x*sin(.3)+y*cos(.3)])),
  outline('蝴蝶',.122,mirror(false,[0,.05],
    [.25,.53,.98,.99,.98,.6],[.98,.37,.85,.1,.58,-.01],
    [.99,-.18,.7,-.75,.46,-.67],[.25,-.61,.13,-.35,0,-.07])),
  outline('小鱼',.127,mirror(true,[-1,0],
    [-.76,.58,-.12,.67,.37,.13],[.53,.28,.76,.49,.94,.48],
    [.87,.31,.8,.14,.8,0]))
];

// Slices run from lower left to upper right. One texel is 1/64 unit.
// Each outline has a constant tube radius, so minimize squared distance
// first, taking just one square root per texel instead of one per parcel.
const n=160,scale=n/2.5,mid=(n-1)/2;
function stamp(distances,p,prev,next,reach){
  const x=mid+p[0]*scale,y=mid+p[1]*scale;
  const left=max(0,ceil(x-reach)),right=min(n-1,floor(x+reach));
  const bottom=max(0,ceil(y-reach)),top=min(n-1,floor(y+reach));
  // Clip against the adjacent perpendicular bisectors. Outside either one,
  // a neighbouring parcel is guaranteed closer. Round outwards at ties.
  const ax=(prev[0]-p[0])*scale,ay=(prev[1]-p[1])*scale;
  const bx=(next[0]-p[0])*scale,by=(next[1]-p[1])*scale;
  const aa=(ax*ax+ay*ay)/2,bb=(bx*bx+by*by)/2;
  for(let row=bottom;row<=top;row++){
    const dy=row-y;
    let lo=left,hi=right;
    if(ax>0)hi=min(hi,ceil(x+(aa-dy*ay)/ax));
    if(ax<0)lo=max(lo,floor(x+(aa-dy*ay)/ax));
    if(bx>0)hi=min(hi,ceil(x+(bb-dy*by)/bx));
    if(bx<0)lo=max(lo,floor(x+(bb-dy*by)/bx));
    for(let col=lo,idx=row*n+lo;col<=hi;col++,idx++){
      const dx=col-x,d=dx*dx+dy*dy;
      if(d<distances[idx])distances[idx]=d;
    }
  }
}

function encode(atlas,offset,distances,radius){
  for(let i=0;i<distances.length;i++){
    const d=radius-Math.sqrt(distances[i])/scale;
    atlas[offset+i]=(d+.4)*(255/.8)+.5;
  }
}

let atlas;
export function formAtlas() {
  if(atlas)return atlas;
  const distances=new Float64Array(n*n);
  atlas=new Uint8Array(n*n*forms.length);
  for(let j=0;j<forms.length;j++) {
    const {points}=forms[j],radius=points[0][2],reach=(radius+.4)*scale;
    distances.fill(reach*reach);
    for(let i=0;i<points.length;i++){
      stamp(distances,points[i],points[i?i-1:points.length-1],points[(i+1)%points.length],reach);
    }
    encode(atlas,j*n*n,distances,radius);
  }
  return atlas;
}
