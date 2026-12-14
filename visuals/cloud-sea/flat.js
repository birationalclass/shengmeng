// A tile of overlapping spherical puffs at five scales. Store the visible
// surface, so the low-power renderer can estimate self-shadow in screen space.
function billows() {
  let seed=8517;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const field=new Float32Array(256*256), caps=new Float32Array(field.length);
  for(let size=16;size>=1;size/=2) {
    caps.fill(0);
    for(let k=0;k<field.length*.66/(size*size);k++) {
      const x=random()*256, y=random()*256;
      const radius=size*(.56+random()*.77), height=.72+random()*.44;
      const inv=1/(radius*radius);
      for(let j=Math.ceil(y-radius);j<=y+radius;j++) {
        const dy=(j-y)*(j-y);
        for(let i=Math.ceil(x-radius);i<=x+radius;i++) {
          const q=1-((i-x)*(i-x)+dy)*inv;
          if(q<=0) continue;
          const idx=(j&255)*256+(i&255);
          caps[idx]=Math.max(caps[idx],height*Math.sqrt(q));
        }
      }
    }
    const scale=.16*Math.pow(size/16,.63);
    for(let i=0;i<field.length;i++) field[i]+=(caps[i]-.55)*scale;
  }
  return field;
}

const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>x*x*(3-2*x);
const home=[0,1.32,0], identity=[1,0,0,0,1,0,0,0,1];
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const rgb=c=>'rgb('+c.map(Math.round).join(',')+')';
const dot=(b,i,x,y,z)=>b[i]*x+b[i+1]*y+b[i+2]*z;
function palette([a,b,c],night) {
  const tone=(p,q,r,n)=>mix(p.map((v,i)=>v*a+q[i]*b+r[i]*c),n,night);
  return {
    zenith:tone([25,69,133],[21,79,153],[37,37,78],[4,9,28]),
    edge:tone([255,202,133],[211,233,252],[251,127,80],[53,78,126]),
    shade:tone([32,51,90],[49,83,128],[45,37,77],[10,17,40]),
    fill:tone([127,144,166],[137,173,210],[139,103,137],[52,71,114]),
    top:tone([255,221,172],[245,251,255],[255,145,103],[119,155,212]),
    rim:tone([255,254,232],[255,255,255],[255,226,164],[196,220,255])
  };
}
function generator(seed) {
  return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
}

// Build a clustered, asymmetric cloud relief once. Each updraft grows a thick
// core, small daughter turrets and an eroded, lower-density trailing skirt.
const tileSize=176;
function sprite(index,field) {
  const random=generator(index+1986), n=tileSize;
  const surface=document.createElement('canvas'),g=surface.getContext('2d');
  const pixels=g.createImageData(n,n);
  const relief=new Float32Array(n*n),mass=new Float32Array(n*n);
  const right=new Uint8Array(n*n),left=new Uint8Array(n*n);
  const shear=(random()-.5)*.76;
  function cap(x,y,r,height) {
    const rx=r*(.92+random()*.36),ry=r*(.72+random()*.44);
    const lo=Math.max(0,Math.floor(y-ry)),hi=Math.min(n,Math.ceil(y+ry));
    for(let j=lo;j<hi;j++){
      const v=(j-y)/ry,u=x+shear*(j-y);
      const begin=Math.max(0,Math.floor(u-rx)),end=Math.min(n,Math.ceil(u+rx));
      for(let i=begin;i<end;i++){
        const q=1-v*v-((i-u)/rx)**2;
        if(q<=0)continue;
        const k=j*n+i;
        relief[k]=Math.max(relief[k],height*Math.sqrt(q));
      }
    }
  }
  cap(n*.5,n*.53,n*.30,.54);
  const peak=random()*.36+.32;
  for(let i=0;i<12;i++){
    const x=i===0?peak:.29+random()*.42;
    const y=i===0?.33:.56+.33*(random()-.46)-.11*(1-Math.abs(x-peak)*2);
    const r=.108+.095*random();
    cap(n*x,n*y,n*r,r*2.35);
    for(let j=0;j<8;j++) {
      const a=random()*6.283,d=r*(.71+.57*random());
      cap(n*(x+d*Math.cos(a)),n*(y+d*Math.sin(a)),n*r*(.24+.55*random()),r*(1.14+.98*random()));
    }
  }
  const offset=65536*random()|0;
  const sample=(x,y)=>field[(offset+((x|0)&255)+((y|0)<<8))&65535];
  let x0=n,x1=0,y0=n,y1=0;
  for(let i=0;i<n*n;i++){
    const x=i%n, y=(i-x)/n;
    const p=sample(x,y),q=sample(-y*1.93,x*1.93);
    const u=Math.round(x+11*q+21*p),v=Math.round(y+14*q-9*p);
    if(u<0||u>=n||v<0||v>=n)continue;
    const r=relief[v*n+u];
    if(!r)continue;
    const ex=2*x/n-1+shear*(y/n-.5)*.34,ey=2*y/n-1;
    const envelope=(.87-ex*ex-ey*ey)*1.14;
    const d=Math.min(r,envelope)+.86*p+.38*q+.16*sample(x*3.7+y,y*3.2)-.057;
    const fade=smooth(clamp((1-ex*ex-ey*ey)*3.9));
    mass[i]=Math.max(d,0)*fade;
    pixels.data[i*4+3]=255*smooth(clamp(d*3.71))*fade;
    if(!pixels.data[i*4+3])continue;
    x0=Math.min(x0,x);x1=Math.max(x1,x);
    y0=Math.min(y0,y);y1=Math.max(y1,y);
  }
  // Approximate light penetration through a cone of increasingly distant
  // samples. Keep both directions to relight the same form at dusk.
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
    const i=y*n+x,d=mass[i];
    if(!pixels.data[4*i+3])continue;
    let a=0,b=0;
    for(let j=2;j<=32&&y>=j;j*=2){
      const h=j*3>>2,m=i-n*j;
      const level=.64*d-.048+.0018*j;
      if(x>=h)a+=Math.max(0,mass[m-h]-level);
      if(x+h<n)b+=Math.max(0,mass[m+h]-level);
    }
    const up=1-y/n;
    const ambient=.013+.328*up+.146*d;
    const beam=.18+.59*up+.21*clamp(1-3.7*d);
    left[i]=255*clamp(ambient+beam*Math.exp(-a*2.02));
    right[i]=255*clamp(ambient+beam*Math.exp(-b*2.02));
  }
  // Include a one-texel margin for bilinear sampling at the edge of each puff.
  const sx=Math.max(0,x0-1),sy=Math.max(0,y0-1);
  const sw=Math.min(n,x1+2)-sx,sh=Math.min(n,y1+2)-sy;
  surface.width=sw;surface.height=sh;
  return {surface,sx,sy,sw,sh,left:(x0-1)*2/n-1,right:(x1+2)*2/n-1,top:(y0-1)*2/n-1,bottom:(y1+2)*2/n-1,tint(lut,side){
    for(let i=0;i<n*n;i++){
      if(!pixels.data[4*i+3])continue;
      const k=Math.round(left[i]+side*(right[i]-left[i]))*3;
      pixels.data[i*4]=lut[k];pixels.data[i*4+1]=lut[k+1];pixels.data[i*4+2]=lut[k+2];
    }
    g.putImageData(pixels,-sx,-sy);
  }};
}

// Slender high ice filaments live on a periodic strip. A smooth deflection
// field bends the fine horizontal bands and shears their tails in the wind.
function cirrus(field) {
  const tile=document.createElement('canvas'),w=512,h=tile.height=128;
  tile.width=w*2;
  const ctx=tile.getContext('2d'),image=ctx.createImageData(w,h);
  function n(x,y) {
    const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j;
    const a=i&255,b=(i+1)&255,r=(j&255)*256,s=((j+1)&255)*256;
    return (field[r+a]*(1-u)+field[r+b]*u)*(1-v)+(field[s+a]*(1-u)+field[s+b]*u)*v;
  }
  for(let x=0;x<w;x++){
    const theta=6.2831853*x/w;
    const wave=14*Math.sin(theta+.74)+5*Math.sin(3*theta)+1.3*Math.sin(7*theta+.83);
    const amp=.39+.29*Math.cos(3*theta+.12)+.21*Math.cos(theta-1.1);
    for(let y=0;y<h;y++){
      const v=y+wave;
      const stretch=v+8*n(x*.5,y*.29)+3*n(x*.5+180,v*.63);
      const coarse=n(x*.5,stretch*1.51+34);
      const ice=coarse+.55*n(x*.5+71,stretch*3.2)+.23*n(x,stretch*6.5);
      const i=(y*w+x)*4;
      image.data[i]=255;image.data[i+1]=246;image.data[i+2]=233;
      image.data[i+3]=amp*110*smooth(clamp((ice+.023)*5.32))*smooth(clamp(Math.min(y,127-y)*.045));
    }
  }
  ctx.putImageData(image,0,0);ctx.putImageData(image,w,0);
  return tile;
}

let stars;
function starField(){
  const rand=generator(836);
  const set=new Float64Array(2350*4);
  for(let i=0;i<set.length;i+=4){
    const y=rand(),t=6.283*rand(),r=Math.sqrt(1-y*y);
    set[i]=r*Math.sin(t);set[i+1]=y;set[i+2]=r*Math.cos(t);set[i+3]=rand()**4;
  }
  return set;
}
function skyObjects(g,w,h,basis,sun,night,minute,still) {
  const mid=.495*h;
  if(night>.005){
    const a=minute*Math.PI/720,s=Math.sin(a),c=Math.cos(a);
    g.fillStyle='#d4e8ff';
    if(!stars)stars=starField();
    for(let i=0;i<stars.length;i+=4) {
      const u=stars[i],y=stars[i+1],v=stars[i+2],q=stars[i+3];
      const x=u*c-v*s,z=u*s+v*c, d=dot(basis,6,x,y,z);
      if(d<.2||y<.08)continue;
      const px=w/2+h*dot(basis,0,x,y,z)/d,py=mid-h*dot(basis,3,x,y,z)/d;
      if(px<0||py<0||px>w||py>h)continue;
      g.globalAlpha=night*(.26+.68*q)*smooth(clamp((y-.08)*3.7))*
        (still?smooth(clamp((.36-py/h)*9)):1);
      const radius=.68+q*.97;
      g.fillRect(px,py,radius,radius);
    }
  }
  const z=dot(basis,6,...sun);
  g.globalAlpha=1;
  if(z<=.21||still&&night<.74)return;
  const x=w/2+h*dot(basis,0,...sun)/z, y=mid-h*dot(basis,3,...sun)/z;
  const halo=g.createRadialGradient(x,y,0,x,y,h*.45);
  const tone=mix([255,219,137],[141,189,255],night).map(Math.round).join(',');
  halo.addColorStop(0,'rgba('+tone+',.95)');
  halo.addColorStop(.055,'rgba('+tone+',.53)');
  halo.addColorStop(.18,'rgba('+tone+',.18)');
  halo.addColorStop(.49,'rgba('+tone+',.071)');
  halo.addColorStop(1,'rgba('+tone+',0)');
  g.globalAlpha=still?smooth(clamp((night-.74)/.26)):1;
  g.fillStyle=halo;g.fillRect(0,0,w,h);
  g.fillStyle=rgb(mix([255,254,241],[225,237,255],night));
  g.beginPath();g.arc(x,y,h*(.011+.002*night),0,Math.PI*2);g.fill();
  g.globalAlpha=1;
}

// World-space clusters on a repeating 42 km square. Project every lobe
// independently. Inside a cluster, nearby droplets gradually obscure the view.
function flightField(field) {
  const rand=generator(57824), side=42;
  const tiles=Array.from({length:8},(_,i)=>sprite(i,field));
  const ice=cirrus(field);
  const nearCount=(22*22+2)*10,farEnd=nearCount+2100,total=farEnd+100;
  const particles=new Float64Array(total*6);
  const plumes=new Float32Array(nearCount*3),thermal=generator(91635);
  let ptr=0,successors=0;
  function add(x,y,z,r,tile,ratio) {
    particles[ptr++]=x;particles[ptr++]=y;particles[ptr++]=z;
    particles[ptr++]=r;particles[ptr++]=tile;particles[ptr++]=ratio;
  }
  function cell(x,y,z,r,tall){
    // Nearby parcels rise in small groups. Leave part of each cloud in the
    // underlying wind so the whole bank never moves as one rigid mass.
    const unstable=smooth(clamp(.24+.56*Math.sin(x*1.9+z*.75)+.37*Math.cos(z*2.31)));
    const seed=thermal(),period=5.6+thermal()*4;
    for(let i=0;i<10;i++){
      const a=rand()*6.28, d=r*Math.sqrt(rand());
      if(unstable>.08&&i%4!==0){
        const j=ptr/2,group=i>>2;
        plumes[j]=unstable*(.58+.16*tall+.28*thermal());
        plumes[j+1]=.25+.75*((seed+.37*group+.12*thermal())%1);
        plumes[j+2]=1/(period+group*.85+thermal()*1.2);
        successors++;
      }
      add(x+Math.sin(a)*d,y+rand()*tall*(1-.63*d/r),z+Math.cos(a)*d,
        (.44+rand()*.41)*r,rand()*8|0,rand()*.46+.67);
    }
  }
  for(let j=-11;j<11;j++)for(let i=-11;i<11;i++){
    const x=(i+rand())*side/22,z=(j+rand())*side/22;
    const ridge=Math.sin(x*.89+z*.41)+Math.cos(z*1.21-x*.32);
    const tall=.22+rand()**5*(1.03+.51*ridge);
    cell(x,-.84+.195*ridge,z,1.02+rand()*.46,tall);
  }
  cell(-3.68,.05,5.36,1.31,2.37);
  cell(5.15,.10,6.35,1.35,1.94);
  // The distant deck closes the gap between the near field and the horizon.
  // Its own wrapping interval prevents repetition of nearby towers.
  for(let i=0;i<2100;i++){
    const x=rand()*132,up=rand()**6,z=rand()*132;
    const wave=.5+.5*Math.sin(x*.41+2.4*Math.sin(z*.66));
    add(x,up*(1.05+wave*2.2)-.95,z,1.8+2.1*rand(),rand()*8|0,.34+.31*rand());
  }
  // A quieter layer well below the flight path is visible through gaps.
  for(let j=0;j<10;j++)for(let i=0;i<10;i++){
    add((i+rand()*.53)*2.4,-2.05+rand()*.38,(j+rand()*.53)*2.4,
      1.55+.66*rand(),rand()*8|0,.35+.15*rand());
  }
  // Bin by depth and insert into each short list in exact back-to-front order.
  // Slots and links are reused even on frames with a different viewing angle.
  const maxForms=3,extra=512,banks=new Float64Array(maxForms*5);
  const heads=new Int16Array(65*16+1),next=new Int16Array(total+successors+maxForms*extra+9*9*3*7);
  const visible=new Float64Array(next.length*7);
  let key='',count=0;
  function queue(d,id,px,py,size,ry,alpha){
    const slot=count++,offset=slot*7;
    visible[offset]=d;visible[offset+1]=id;
    visible[offset+2]=px-size;visible[offset+3]=py-ry;
    visible[offset+4]=size*2;visible[offset+5]=ry*2;visible[offset+6]=alpha;
    const bin=Math.min(65*16,d*16|0);
    let prev=-1,cur=heads[bin];
    while(cur!==-1&&visible[cur*7]>=d){prev=cur;cur=next[cur];}
    next[slot]=cur;
    if(prev===-1)heads[bin]=slot;
    else next[prev]=slot;
  }
  // Ambient formations share the deck's depth order but have no connection
  // to the user's anchored brush. Reveal their lower contours first.
  function grow(w,h,eye,b,{center,right,radius,progress,density,points}) {
    const step=Math.max(1,Math.ceil(points.length/extra));
    const rise=2.4*progress-1.2;
    let lastX=Infinity,lastY=Infinity;
    for(let i=0;i<points.length;i+=step){
      const [u,v,r]=points[i];
      // Choose the same parcels on every frame as the advancing front reveals
      // the contour. Small variations in radius and depth break regular rings.
      if((u-lastX)**2+(v-lastY)**2<.0021)continue;
      lastX=u;lastY=v;
      const growth=smooth(clamp((rise-v+.07)/.26));
      if(!growth)continue;
      const curl=.56*Math.sin(16*u+7*v)+.44*Math.cos(21*v-13*u);
      const offset=radius*r*curl*.24;
      const x=center[0]-eye[0]+right[0]*u*radius-right[2]*offset;
      const y=center[1]-eye[1]+v*radius;
      const z=center[2]-eye[2]+right[2]*u*radius+right[0]*offset;
      const d=dot(b,6,x,y,z);
      if(d<.06||d>65)continue;
      const k=h/d,px=w*.5+k*dot(b,0,x,y,z),py=.495*h-k*dot(b,3,x,y,z);
      const size=k*r*radius*(.64+.74*growth)*(1+.145*curl);
      if(px< -size||px>w+size||py< -size||py>h+size)continue;
      queue(d,(i*3+(i>>2))&7,px,py,size,size,clamp(.68*growth*density*smooth(clamp((d-.06)*3))));
    }
  }
  // Overlapping, wind-driven crests at fixed world locations. Each row of
  // parcels launches from one shoulder, overtakes the top and thins to spray.
  // Advance only on the integrated convection clock, including at the home view.
  function breakers(w,h,eye,b,t,used){
    const ox=eye[0]-.036*t,oz=eye[2]+.021*t;
    const ix=Math.round(ox/1.52),iz=Math.round(oz/1.8);
    const fade=smooth(clamp(t*2.2));
    for(let j=iz-4;j<=iz+4;j++)for(let i=ix-4;i<=ix+4;i++){
      let key=Math.imul(i,0x34cb2f9b)^Math.imul(j,0x63d83595)^0x49665ae3;
      key=Math.imul(key^(key>>>16),0x7feb352d);
      const x=i*1.52-ox+((key&255)/255-.5)*.45;
      const z=j*1.8-oz-.5+((key>>>8&255)/255-.5)*.58;
      const dist=Math.sqrt(x*x+z*z);
      if(dist>=5.8||dist<=.83)continue;
      const fog=fade*smooth(clamp((5.8-dist)*.78))*smooth(clamp((dist-.83)*1.13));
      const period=3.8+(key>>>24)*.0065;
      const phase=t/period+(key>>>16&255)/256;
      const beam=.83+((key>>>4)&255)*.0015;
      for(let layer=0;layer<3;layer++){
        const peak=.52+((key>>>12)&255)*.001-1.05*layer-eye[1];
        const deck=fog*smooth(clamp((1.45-peak)*2))*smooth(clamp((peak+dist*.73+.85)*2));
        if(!deck)continue;
        for(let k=0;k<7;k++){
          const clock=phase+.34*layer-k*.054;
          const cycle=Math.floor(clock),u=clock-cycle;
          const alpha=deck*smooth(clamp(u*4))*smooth(clamp((1-u)*3.4));
          if(alpha<.002)continue;
          const seed=Math.imul(key+cycle*83+k*137+layer*41,0x51ab34d1);
          const shred=smooth(clamp((u-.56)*2.42));
          const front=u*(.37+1.56*u);
          const dx=x-.8+front+((seed&255)/255-.5)*.6;
          const dz=z+.32-front*.4+((seed>>>8&255)/255-.5)*.57;
          const dy=peak-2.65*(u-.63)**2*beam+((seed>>>16&255)/255-.5)*.31;
          const d=dot(b,6,dx,dy,dz);
          if(d<.71)continue;
          const size=h/d,px=w*.5+size*dot(b,0,dx,dy,dz);
          const py=.495*h-size*dot(b,3,dx,dy,dz);
          const r=size*(.34+.19*(seed>>>24)/255)*beam*(.65+.51*smooth(clamp(3*u)));
          const rx=r*(1+shred*.59),ry=r*(1-shred*.73);
          if(px< -rx||px>w+rx||py>h+ry||py<h*.45)continue;
          let density=alpha*smooth(clamp((py/h-.45)*5.6))*smooth(clamp((d-.71)*.88));
          for(let n=0;n<used;n+=5){
            if(d>=banks[n])continue;
            const distance=((px-banks[n+1])**2+(py-banks[n+2])**2)/(r+banks[n+3])**2;
            density*=1-.94*banks[n+4]*smooth(clamp(1.47-distance));
          }
          if(density>.002)queue(d,seed>>>29,px,py,rx,ry,.86*density);
        }
      }
    }
  }
  function composite(g){
    for(let bin=heads.length-1;bin>=0;bin--)for(let p=heads[bin];p!==-1;p=next[p]){
      const o=p*7,tile=tiles[visible[o+1]];
      g.globalAlpha=visible[o+6];
      const kx=visible[o+4]/tileSize,ky=visible[o+5]/tileSize;
      g.drawImage(tile.surface,visible[o+2]+tile.sx*kx,visible[o+3]+tile.sy*ky,tile.sw*kx,tile.sh*ky);
    }
    g.globalAlpha=1;
  }
  const lut=new Uint8ClampedArray(256*3);
  function render(g,w,h,eye,b,sun,night,minute,t,c,formations,overturn,overlay){
    const east=clamp(.5+.78*dot(b,0,...sun));
    const tint=c.top.concat(c.shade).map(v=>Math.round(v/6)).join('/')+'/'+Math.round(east*24);
    if(key!==tint){
      for(let i=0;i<256;i++){
        const a=clamp(i/107),f=clamp((i-107)/79),r=clamp((i-186)/69);
        for(let j=0;j<3;j++)lut[i*3+j]=c.shade[j]*(1-a)+c.fill[j]*(a-f)+c.top[j]*(f-r)+c.rim[j]*r;
      }
      for(const tile of tiles)tile.tint(lut,east);
      key=tint;
    }
    heads.fill(-1);
    count=0;
    const forms=Math.min(maxForms,formations.length);
    for(let i=0;i<forms;i++)grow(w,h,eye,b,formations[i]);
    const mid=.495*h;
    let used=0;
    for(let i=0;i<forms;i++){
      const formation=formations[i];
      if(formation.density<=0)continue;
      const p=formation.center,x=p[0]-eye[0],y=p[1]-eye[1],z=p[2]-eye[2];
      const bankZ=dot(b,6,x,y,z);
      if(bankZ>.15){
        banks[used++]=bankZ;
        banks[used++]=w*.5+h*dot(b,0,x,y,z)/bankZ;
        banks[used++]=mid-h*dot(b,3,x,y,z)/bankZ;
        banks[used++]=h*formation.radius/bankZ;
        banks[used++]=formation.density*smooth(clamp(formation.progress*1.4));
      }
    }
    if(overturn>0)breakers(w,h,eye,b,overturn,used);
    if(overlay){composite(g);return 0;}
    const horizon=mid+h*b[7]/Math.max(.02,b[4]);
    const scale=h/Math.max(.23,b[4]);
    const air=g.createLinearGradient(0,horizon-scale*.7,0,horizon+scale*.7);
    air.addColorStop(0,rgb(c.zenith));
    air.addColorStop(.22,rgb(mix(c.zenith,c.edge,.125)));
    air.addColorStop(.39,rgb(mix(c.zenith,c.edge,.58)));
    air.addColorStop(.49,rgb(c.edge));
    air.addColorStop(.62,rgb(mix(c.shade,c.top,.6)));
    air.addColorStop(1,rgb(c.shade));
    g.fillStyle=air;g.fillRect(0,0,w,h);
    const span=h*Math.PI,pan=t*.0016-Math.atan2(b[6],b[8])/Math.PI;
    const iceTop=horizon-.58*scale;
    if(iceTop<h&&iceTop+.522*scale>0){
      g.globalAlpha=.83-.73*night;
      for(let x=(pan-Math.ceil(pan))*span;x<w;x+=2*span)g.drawImage(ice,x,iceTop,2*span,.522*scale);
      g.globalAlpha=1;
    }
    skyObjects(g,w,h,b,sun,night,minute,false);
    let fog=0;
    // Soften only the intervening mist facing an active updraft. Retain the
    // depth order and allow dense foreground towers to hide part of a curve.
    for(let j=0;j<particles.length;j+=6){
      const low=j>=farEnd*6,far=j>=nearCount*6,period=low?24:far?132:side;
      const dx=particles[j]+t*.014-eye[0],y=particles[j+1]-eye[1],dz=particles[j+2]-t*.008-eye[2];
      const q=j/2,lift=far?0:plumes[q];
      let start=0,age=0,cycle=0,fade=1;
      if(lift){
        start=plumes[q+1];
        const clock=start+overturn*plumes[q+2];
        cycle=Math.floor(clock);
        age=clock-cycle;
        if(age<.25)fade=smooth(age*4);
      }
      // During the first quarter of a generation its predecessor continues
      // climbing and thinning. Neither parcel ever retraces its path.
      for(let old=fade<1?1:0;old>=0;old--){
        const opacity=old?1-fade:fade;
        if(!opacity)continue;
        let x=dx,z=dz,dy=y,radius=particles[j+3],id=particles[j+4];
        if(lift){
          const a=age+old,step=(a-start)*lift;
          // Rise quickly from the base, then flatten and shear downwind.
          const drift=step*(.18+.51*(a+start));
          x+=drift;z-=drift*(4/7);
          dy+=step*(1.35-.48*(a+start));
          radius*=1+.29*step;
          id=(id+3*(cycle-old))&7;
        }
        x-=period*Math.round(x/period);z-=period*Math.round(z/period);
        const sq=x*x+dy*dy+z*z;
        if(low?sq>100:far?sq<225||sq>4225:sq>20.9*20.9)continue;
        if(sq<radius*radius)fog=Math.max(fog,opacity*clamp(1.29-Math.sqrt(sq)/radius*1.7));
        const d=dot(b,6,x,dy,z);
        if(d<.08)continue;
        const k=h/d,px=w*.5+k*dot(b,0,x,dy,z),size=k*radius;
        if(px< -size||px>w+size)continue;
        const py=mid-k*dot(b,3,x,dy,z);
        if(py< -size||py>h+size)continue;
        const tile=tiles[id],ry=size*particles[j+5];
        if(px+size*tile.right< -1||px+size*tile.left>w+1||
           py+ry*tile.bottom< -1||py+ry*tile.top>h+1)continue;
        const dist=Math.sqrt(sq);
        const edge=low ? .58*smooth(clamp((10-dist)*.31))*smooth(clamp((d-1.4)*.83)):
          far ? smooth(clamp((dist-15)*.2))*smooth(clamp((65-dist)*.063))*.53:
          smooth(clamp((20.9-dist)*.23))*smooth(clamp(d*.95/radius));
        let alpha=opacity*edge*(.96-.45*smooth(clamp(d*.062)));
        if(used){
          // Use the strongest local clearing once where two outlines overlap.
          let clearing=0;
          for(let n=0;n<used;n+=5){
            const bankZ=banks[n];
            if(d>=bankZ)continue;
            const overlap=(size+banks[n+3])**2;
            const brush=smooth(clamp(1.3-((px-banks[n+1])**2+(py-banks[n+2])**2)/overlap));
            clearing=Math.max(clearing,.78*banks[n+4]*brush*smooth(clamp((bankZ-d)*1.88)));
          }
          alpha*=1-clearing;
        }
        if(alpha<.00001)continue;
        queue(d,id,px,py,size,ry,alpha);
      }
    }
    composite(g);
    // Light scattered between camera and cloud, stronger toward the sun.
    const lightDepth=dot(b,6,...sun);
    if(lightDepth>.34){
      const x=w/2+h*dot(b,0,...sun)/lightDepth,y=mid-h*dot(b,3,...sun)/lightDepth;
      const glow=g.createRadialGradient(x,y,0,x,y,h*.72);
      const warm=c.rim.map(Math.round).join(',');
      glow.addColorStop(0,'rgba('+warm+',.84)');
      glow.addColorStop(.14,'rgba('+warm+',.36)');
      glow.addColorStop(.48,'rgba('+warm+',.083)');
      glow.addColorStop(1,'rgba('+warm+',0)');
      g.globalAlpha=1-.65*night;
      g.globalCompositeOperation='screen';
      g.fillStyle=glow;g.fillRect(0,0,w,h);
      g.globalCompositeOperation='source-over';
    }
    if(fog>0){
      g.globalAlpha=smooth(fog)*.89;
      g.fillStyle=rgb(mix(c.shade,c.top,.61));g.fillRect(0,0,w,h);
    }
    g.globalAlpha=1;
    return fog;
  }
  render.dispose=()=>{
    ice.width=ice.height=0;
    for(const tile of tiles)tile.surface.width=tile.surface.height=0;
  };
  return render;
}

// Low-power fallback uses stills rendered by the same scene and a live cloud layer.
export async function flatRenderer(canvas,invalidate) {
  const ctx=canvas.getContext('2d',{alpha:false});
  const names=['cover','day','dusk'];
  let portrait=innerWidth/innerHeight<.8;
  let disposed=false,frame=null,revision=0,fallback;
  const loading=[],stills=[],retryAt=[];
  async function load(index) {
    const name=names[index];
    const image=new Image();
    loading[index]=image;
    image.src='./'+name+(portrait?'-portrait':'')+'.webp?v=20261214f';
    await image.decode();
    if(disposed||loading[index]!==image)return;
    // Match the evening arc to either generation of pre-rendered stills.
    if(name==='dusk'){
      const sample=document.createElement('canvas');
      sample.width=128;sample.height=64;
      const g=sample.getContext('2d');
      g.drawImage(image,0,0,128,64);
      const p=g.getImageData(0,0,128,64).data;
      let bias=0;
      for(let i=0;i<p.length;i+=4){
        const brightness=Math.max(0,p[i]+p[i+1]+p[i+2]-570);
        bias+=brightness**3*((i/4)%128-63.5);
      }
      image.flipEvening=bias>0;
    }
    loading[index]=null;
    stills[index]=image;
    if(index===0)fallback=image;
    revision++;
    // A clock change may happen while the main animation loop is asleep.
    if(frame){
      if(invalidate)invalidate();
      else draw({...frame,update:false});
    }
  }
  function request(i){
    if(loading[i]||stills[i]||retryAt[i]>performance.now())return;
    const task=load(i),current=loading[i];
    task.catch(()=>{
      if(loading[i]!==current)return;
      loading[i]=null;
      retryAt[i]=performance.now()+5000;
    });
  }
  function stopLoads(){
    for(const img of loading)if(img)img.removeAttribute('src');
    loading.length=stills.length=retryAt.length=0;
  }
  // The default cruise only uses the dawn cover during its first few frames.
  await load(0);
  const layer=document.createElement('canvas');
  const pen=layer.getContext('2d');
  const world=document.createElement('canvas'),air=world.getContext('2d',{alpha:false});
  const screen=document.createElement('canvas'), projection=screen.getContext('2d');
  let puffs, relief, rgba, source, lastLight, active, count=0;
  let fly,moonlit,projected,source32,out32,staticKey;
  let x0=0,y0=0,x1=0,y1=0;
  let dirtyX,dirtyY,dirtyR,dirtyB;
  function resize(w,h) {
    if(disposed)return;
    canvas.width=w; canvas.height=h;
    const k=Math.min(1,Math.sqrt(450000/(w*h)));
    world.width=screen.width=Math.max(1,Math.round(k*w));
    world.height=screen.height=Math.max(1,Math.round(k*h));
    projected=out32=null;
    staticKey=null;
    frame=null;
    source=null;
    const vertical=w/h<.8;
    if(vertical!==portrait) {
      portrait=vertical;
      fallback=stills[0]||fallback;
      moonlit=null;
      stopLoads();
      request(0);
    }
  }
  function sculpt(mask,time) {
    const {width:w,height:h}=mask;
    if(!rgba || layer.width!==w || layer.height!==h) {
      layer.width=w; layer.height=h;
      relief=new Float32Array(w*h);
      active=new Uint32Array(w*h);
      rgba=pen.createImageData(w,h);
      source32=new Uint32Array(rgba.data.buffer);
      count=0;
      x0=w;y0=h;x1=y1=0;
    }
    dirtyX=x0;dirtyY=y0;dirtyR=x1;dirtyB=y1;
    for(let j=0;j<count;j++) {
      relief[active[j]]=0;
      rgba.data[4*active[j]+3]=0;
    }
    count=0;x0=w;y0=h;x1=y1=0;
    if(!puffs)puffs=billows();
    source=mask;
    const bounds=mask.inkBounds;
    const left=bounds?.x??0,top=bounds?.y??0,bw=bounds?.w??w,bh=bounds?.h??h;
    if(bw<=0||bh<=0)return;
    const red=mask.getContext('2d').getImageData(left,top,bw,bh).data;
    const scale=460/Math.min(w,h), drift=time*1.5;
    function noise(x,y) {
      const i=Math.floor(x), j=Math.floor(y), u=x-i, v=y-j;
      const row=(j&255)<<8, next=((j+1)&255)<<8, a=i&255, b=(i+1)&255;
      return (1-v)*(puffs[row+a]*(1-u)+puffs[row+b]*u)
                +v*(puffs[next+a]*(1-u)+puffs[next+b]*u);
    }
    for(let y=top,i=0;y<top+bh;y++) for(let x=left;x<left+bw;x++,i+=4) {
      if(!red[i]) continue;
      const m=red[i]/255;
      const sx=x*scale-drift, sy=y*scale+.28*drift;
      const large=noise(-.54*sy,.54*sx);
      const p=noise(sx+large*14,sy-8*large);
      const height=.51*Math.sqrt(m)-.21+(1.36*p+.82*large)*(1-.17*m*m);
      if(height<=0) continue;
      const k=y*w+x;
      relief[k]=height*clamp(10*m);
      active[count++]=k;
      x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x+1);y1=Math.max(y1,y+1);
    }
  }
  function illuminate(light,night,sunDir,axes) {
    const [dawn,day,dusk]=light;
    const {width:w,height:h,data}=rgba;
    const size=Math.min(w,h)/460;
    const dx=dot(axes,0,...sunDir),dy=dot(axes,3,...sunDir);
    const ray=[2,5,11,22].map(d=>[Math.round(d*size*dx*1.25),Math.round(d*size*(.86+.4*dy))]);
    const offsets=ray.map(([dx,dy])=>dx-w*dy);
    const nearEdge=x0+ray[3][0]<0||x1+ray[3][0]>w||y0<ray[3][1];
    const shade=mix([105*dawn+112*day+121*dusk,128*dawn+152*day+95*dusk,186*dawn+208*day+161*dusk],[14,26,55],night);
    const sun=mix([255,247*dawn+255*day+227*dusk,223*dawn+255*day+194*dusk],[147,185,238],night);
    for(let n=0;n<count;n++) {
      const k=active[n];
      const r=relief[k];
      const i=4*k;
      // Trace towards the sun. Nearby protruding lobes scatter less direct light.
      let depth=0;
      for(let j=0;j<4;j++) {
        if(nearEdge){
          const x=k%w+ray[j][0];
          if(k<ray[j][1]*w||x>=w||x<0)break;
        }
        const hit=relief[k+offsets[j]];
        depth+=Math.max(0, Math.min(hit,.67*hit-.57*r+.034));
      }
      const t=clamp(.19+.18*r+.86*Math.exp(-depth*3.35));
      const rim=.06*smooth(clamp(1-r*5));
      data[i]=shade[0]+(sun[0]-shade[0])*t+rim*160;
      data[i+1]=shade[1]+(sun[1]-shade[1])*t+rim*160;
      data[i+2]=shade[2]+(sun[2]-shade[2])*t+rim*160;
      data[i+3]=255*smooth(clamp(r*4.8));
    }
    // The upload must also erase the old silhouette as a stroke drifts or fades.
    const left=Math.min(dirtyX,x0),top=Math.min(dirtyY,y0);
    const width=Math.max(dirtyR,x1)-left,height=Math.max(dirtyB,y1)-top;
    if(width>0&&height>0)pen.putImageData(rgba,0,0,left,top,width,height);
    dirtyX=x0;dirtyY=y0;dirtyR=x1;dirtyB=y1;
  }
  // The noon still has no visible solar disc. Re-light it once for moonlight
  // so the moving moon has only one source even at the edge of twilight.
  function moonlight() {
    const img=stills[1];
    const plate=document.createElement('canvas');
    const k=Math.min(1,Math.sqrt(1300000/(img.width*img.height)));
    const w=plate.width=Math.round(img.width*k),h=plate.height=Math.round(img.height*k);
    const g=plate.getContext('2d');
    g.drawImage(img,0,0,w,h);
    const pix=g.getImageData(0,0,w,h),p=pix.data;
    const curve=new Float64Array(5101);
    for(let i=0;i<curve.length;i++)curve[i]=(i/5100)**3.3;
    for(let y=0,i=0;y<h;y++){
      const weight=.26+.74*smooth(clamp(y/h*2.75));
      for(let x=0;x<w;x++,i+=4){
        const value=curve[p[i]*9+p[i+1]*8+p[i+2]*3]*weight;
        p[i]=5+value*91;
        p[i+1]=11+value*124;
        p[i+2]=32+value*158;
      }
    }
    g.putImageData(pix,0,0);
    return plate;
  }
  function background(w,h,light,night,sun,minute) {
    let sum=0;
    if(night>0&&!moonlit&&stills[1])moonlit=moonlight();
    for(let i=0;i<4;i++) {
      const amount=i===3?night:light[i]*(1-night);
      if(amount<=0)continue;
      const plate=i===3?moonlit:stills[i];
      if(!plate)request(i===3?1:i);
      const img=plate||stills[0]||fallback,s=Math.max(w/img.width,h/img.height);
      sum+=amount;
      ctx.globalAlpha=amount/sum;
      if(img.flipEvening)ctx.setTransform(-1,0,0,1,w,0);
      ctx.drawImage(img,(w-img.width*s)/2,(h-img.height*s)*.325,img.width*s,img.height*s);
      if(img.flipEvening)ctx.resetTransform();
    }
    ctx.globalAlpha=1;
    if(night>0&&moonlit) skyObjects(ctx,w,h,identity,sun,night,minute,true);
  }
  // Reproject the brush in its original camera frame. Intersect each viewing
  // ray with a slab one kilometre in front of the point where it was drawn.
  function project(eye,basis,anchor,axes,fog) {
    const {width:w,height:h}=screen;
    const a=eye[0]-anchor[0],b=eye[1]-anchor[1],c=eye[2]-anchor[2];
    const origin=[0,3,6].map(i=>dot(axes,i,a,b,c));
    const columns=[0,3,6].map(i=>[0,3,6].map(j=>dot(axes,j,basis[i],basis[i+1],basis[i+2])));
    const [r,u,f]=columns;
    const dz=1-origin[2];
    if(Math.abs(dz)<.008)return;
    const {width:pw,height:ph}=rgba;
    // Project only the visible rectangle of the active paint. A rectangle
    // crossing the near plane uses the conservative full-screen path.
    let left=w,right=0,top=h,bottom=0,front=0;
    for(let corner=0;corner<4;corner++){
      const x=((corner&1?x1:x0)-pw*.5)/ph-origin[0];
      const y=.495-(corner&2?y1:y0)/ph-origin[1];
      const z=dot(f,0,x,y,dz);
      if(z<=0)continue;
      front++;
      const sx=w*.5+h*dot(r,0,x,y,dz)/z, sy=h*(.495-dot(u,0,x,y,dz)/z);
      left=Math.min(left,Math.floor(sx)-1);right=Math.max(right,Math.ceil(sx)+1);
      top=Math.min(top,Math.floor(sy)-1);bottom=Math.max(bottom,Math.ceil(sy)+1);
    }
    if(!front)return;
    if(front!==4){left=top=0;right=w;bottom=h;}
    left=Math.max(0,left);top=Math.max(0,top);
    right=Math.min(w,right);bottom=Math.min(h,bottom);
    if(left>=right||top>=bottom)return;
    if(!projected){
      projected=projection.createImageData(w,h);
      out32=new Uint32Array(projected.data.buffer);
    }
    const ix=r[0]/h,iy=r[1]/h,iz=r[2]/h;
    for(let y=top;y<bottom;y++) {
      const v=.495-(y+.5)/h,t=(.5-w*.5)/h;
      let rx=t*r[0]+v*u[0]+f[0]+left*ix,ry=t*r[1]+v*u[1]+f[1]+left*iy,rz=t*r[2]+v*u[2]+f[2]+left*iz;
      for(let x=left,k=y*w+left;x<right;x++,k++,rx+=ix,ry+=iy,rz+=iz) {
        out32[k]=0;
        if(dz*rz<=0)continue;
        const depth=dz/rz;
        const sx=Math.floor(pw*.5+(origin[0]+depth*rx)*ph);
        const sy=Math.floor(ph*(.495-origin[1]-depth*ry));
        if(sx>=0&&sx<pw&&sy>=0&&sy<ph)out32[k]=source32[sy*pw+sx];
      }
    }
    projection.clearRect(0,0,w,h);
    projection.putImageData(projected,0,0,left,top,right-left,bottom-top);
    ctx.globalAlpha=(1-fog*.73)*smooth(clamp(Math.abs(dz)*9));
    ctx.drawImage(screen,0,0,canvas.width,canvas.height);
    ctx.globalAlpha=1;
  }
  function draw(params) {
    if(disposed)return;
    frame=params;
    const {light,mask,time,update,eye=home,basis=identity,anchor=eye,axes=basis,
           night=0,sun=[.436,.127,1],dayMinute=405,formation=null,formations=formation?[formation]:[],turbulence=1,
           overturn=time*turbulence}=params;
    const {width:w,height:h}=canvas;
    const travel=Math.hypot(eye[0],eye[1]-home[1],eye[2]);
    const turn=Math.hypot(basis[6],basis[7],basis[8]-1);
    const weight=smooth(clamp(travel*4+turn*9));
    // At home the cover is the distant deck. Keep the near waves moving.
    if(!weight&&!mask&&!formations.length){
      const key=revision+'/'+dayMinute+'/'+night+'/'+light+'/'+sun+'/'+overturn;
      if(staticKey===key)return;
      staticKey=key;
    }else staticKey=null;
    let fog=0;
    if(weight<1)background(w,h,light,night,sun,dayMinute);
    if(weight>0||formations.length||overturn>0) {
      if(!puffs)puffs=billows();
      if(!fly)fly=flightField(puffs);
      const colors=palette(light,night);
      if(weight<1&&(formations.length||overturn>0))fly(ctx,w,h,eye,basis,sun,night,dayMinute,time,colors,formations,overturn,true);
      if(weight>0){
        fog=fly(air,world.width,world.height,eye,basis,sun,night,dayMinute,time,colors,formations,overturn,false);
        ctx.globalAlpha=weight;
        ctx.drawImage(world,0,0,w,h);
        ctx.globalAlpha=1;
      }
    }
    if (!mask) {source=null;return;}
    // Once the camera passes a drawing, avoid reading the brush until it
    // comes into view again. The test includes all four corners of its plane.
    const fixed=eye.every((v,i)=>v===anchor[i])&&basis.every((v,i)=>v===axes[i]);
    if(!fixed){
      const center=dot(basis,6,anchor[0]-eye[0]+axes[6],anchor[1]-eye[1]+axes[7],anchor[2]-eye[2]+axes[8]);
      const extent=Math.abs(dot(basis,6,axes[0],axes[1],axes[2]))*.5*mask.width/mask.height
        +Math.abs(dot(basis,6,axes[3],axes[4],axes[5]))*.505;
      if(center+extent<=0){source=null;return;}
    }
    const changed=update || source!==mask;
    if(changed)sculpt(mask,time);
    const key=[...light,night,...sun].map(v=>Math.round(v*255)).join('/');
    if(changed||key!==lastLight){illuminate(light,night,sun,axes);lastLight=key;}
    if(!count)return;
    if(fixed)ctx.drawImage(layer,0,0,w,h);
    else project(eye,basis,anchor,axes,fog);
  }
  function dispose(){
    if(disposed)return;
    disposed=true;
    stopLoads();
    fly?.dispose();
    for(const surface of [layer,world,screen,moonlit])if(surface)surface.width=surface.height=0;
    if(!canvas.isConnected)canvas.width=canvas.height=0;
    fly=source=frame=moonlit=fallback=invalidate=null;
    projected=rgba=active=relief=puffs=source32=out32=null;
  }
  return {draw,resize,flat:true,dispose,release:dispose};
}
