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
    zenith:tone([24,67,133],[21,83,161],[34,36,85],[4,9,28]),
    edge:tone([255,216,170],[202,229,252],[247,139,97],[53,78,126]),
    shade:tone([46,68,116],[68,101,160],[57,47,103],[12,22,47]),
    top:tone([255,229,193],[253,254,255],[251,155,123],[123,156,207]),
    rim:tone([255,253,228],[255,255,255],[255,222,156],[193,217,255])
  };
}
function generator(seed) {
  return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
}

// A compact cache of eroded cloud lobes. Alpha comes from optical thickness,
// and the two lighting channels store diffuse illumination and edge scattering.
function sprite(index,field) {
  const random=generator(index+1986), n=156;
  const surface=document.createElement('canvas');
  surface.width=surface.height=n;
  const g=surface.getContext('2d'), pixels=g.createImageData(n,n);
  const shading=new Float32Array(n*n), orb=[];
  for(let i=0;i<18;i++){
    const a=6.28*random(), r=.49*Math.sqrt(random());
    orb.push([r*Math.cos(a),r*Math.sin(a),.19+.29*random()]);
  }
  const offset=65536*random()|0;
  const sample=(x,y)=>field[(offset+((x|0)&255)+((y|0)<<8))&65535];
  for(let i=0;i<n*n;i++){
    const x=i%n, y=(i-x)/n, u=x*2/n-1,v=y*2/n-1;
    let d=.67-Math.hypot(u,v);
    for(const [a,b,r] of orb)d=Math.max(d,r-Math.sqrt((u-a)**2+(v-b)**2));
    const p=sample(x,y),q=sample(-y*2.37,x*2.37);
    d+=p*.81+q*.31;
    const density=smooth(clamp((d+.028)*4))*smooth(clamp((1-Math.hypot(u,v))*6));
    pixels.data[i*4+3]=255*density;
    shading[i]=clamp(.34-.52*v+.18*u+.51*p+.37*q+.37*Math.exp(-Math.abs(d)*12));
  }
  return {surface,tint(c){
    for(let i=0;i<n*n;i++){
      const t=shading[i],a=clamp(t*1.21),b=clamp(t*5.6-4.6);
      for(let k=0;k<3;k++)pixels.data[4*i+k]=c.shade[k]*(1-a)+c.top[k]*(a-b)+c.rim[k]*b;
    }
    g.putImageData(pixels,0,0);
  }};
}

const stars=(()=>{
  const rand=generator(836);
  return Array.from({length:2350},()=>{
    const y=rand(),t=6.283*rand(),r=Math.sqrt(1-y*y);
    return [r*Math.sin(t),y,r*Math.cos(t),rand()**4];
  });
})();
function skyObjects(g,w,h,basis,sun,night,minute,still) {
  const mid=.495*h;
  if(night>.005){
    const a=minute*Math.PI/720,s=Math.sin(a),c=Math.cos(a);
    g.fillStyle='#d4e8ff';
    for(const [u,y,v,q] of stars) {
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
  const rand=generator(57824), particles=[], side=42;
  const tiles=Array.from({length:8},(_,i)=>sprite(i,field));
  function cell(x,y,z,r,tall){
    for(let i=0;i<10;i++){
      const a=rand()*6.28, d=r*Math.sqrt(rand());
      particles.push([x+Math.sin(a)*d,y+rand()*tall*(1-.63*d/r),z+Math.cos(a)*d,
        (.44+rand()*.41)*r,rand()*8|0,rand()*.46+.67]);
    }
  }
  for(let j=-11;j<11;j++)for(let i=-11;i<11;i++){
    const x=(i+rand())*side/22,z=(j+rand())*side/22;
    const ridge=Math.sin(x*.89+z*.41)+Math.cos(z*1.21-x*.32);
    const tall=.24+rand()**6*(.65+.43*ridge);
    cell(x,-.84+.14*ridge,z,1.03+rand()*.49,tall);
  }
  cell(-3.68,.05,5.36,1.31,2.37);
  cell(5.15,.10,6.35,1.35,1.94);
  // The distant deck closes the gap between the near field and the horizon.
  // Its own wrapping interval prevents repetition of nearby towers.
  for(let i=0;i<2100;i++){
    particles.push([rand()*132,rand()**5*2.8-.9,rand()*132,1.9+2.2*rand(),rand()*8|0,.48+.32*rand(),true]);
  }
  let key='';
  return (g,w,h,eye,b,sun,night,minute,t,c)=>{
    const tint=c.top.concat(c.shade).map(v=>Math.round(v/6)).join('/');
    if(key!==tint){for(const tile of tiles)tile.tint(c);key=tint;}
    const mid=.495*h;
    const horizon=mid+h*b[7]/Math.max(.02,b[4]);
    const scale=h/Math.max(.23,b[4]);
    const air=g.createLinearGradient(0,horizon-scale*.7,0,horizon+scale*.7);
    air.addColorStop(0,rgb(c.zenith));
    air.addColorStop(.22,rgb(mix(c.zenith,c.edge,.21)));
    air.addColorStop(.39,rgb(mix(c.zenith,c.edge,.66)));
    air.addColorStop(.49,rgb(c.edge));
    air.addColorStop(.62,rgb(mix(c.shade,c.top,.6)));
    air.addColorStop(1,rgb(c.shade));
    g.fillStyle=air;g.fillRect(0,0,w,h);
    skyObjects(g,w,h,b,sun,night,minute,false);
    const visible=[];
    let fog=0;
    const wrap=(x,period)=>x-period*Math.round(x/period);
    for(const p of particles){
      const far=p[6],period=far?132:side;
      const x=wrap(p[0]+t*.014-eye[0],period), y=p[1]-eye[1], z=wrap(p[2]-t*.008-eye[2],period);
      const radius=p[3],dist=Math.sqrt(x*x+y*y+z*z);
      if(far?dist<15||dist>65:dist>20.9)continue;
      fog=Math.max(fog,clamp(1.29-dist/radius*1.7));
      const d=dot(b,6,x,y,z);
      if(d<.08)continue;
      const k=h/d, px=w*.5+k*dot(b,0,x,y,z),py=mid-k*dot(b,3,x,y,z);
      const size=k*radius;
      if(px< -size||py< -size||px>w+size||py>h+size)continue;
      const edge=far?smooth(clamp((dist-15)*.2))*smooth(clamp((65-dist)*.063))*.53:
        smooth(clamp((20.9-dist)*.23))*smooth(clamp(d*2));
      visible.push([d,p[4],px,py,size,size*p[5],edge]);
    }
    visible.sort((a,b)=>b[0]-a[0]);
    for(const [d,i,x,y,rx,ry,alpha] of visible) {
      g.globalAlpha=alpha*(.96-.45*smooth(clamp(d*.062)));
      g.drawImage(tiles[i].surface,x-rx,y-ry,rx*2,ry*2);
    }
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
    g.globalAlpha=smooth(fog)*.89;
    g.fillStyle=rgb(mix(c.shade,c.top,.61));g.fillRect(0,0,w,h);
    g.globalAlpha=1;
    return fog;
  };
}

// Low-power fallback uses stills rendered by the same scene and a live cloud layer.
export async function flatRenderer(canvas) {
  const ctx=canvas.getContext('2d',{alpha:false});
  const load=async portrait=>Promise.all(['cover','day','dusk'].map(async name=>{
    const image=new Image();
    image.src='./'+name+(portrait?'-portrait':'')+'.webp?v=20261214c';
    await image.decode();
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
    return image;
  }));
  let portrait=innerWidth/innerHeight<.8;
  let stills=await load(portrait);
  const layer=document.createElement('canvas');
  const pen=layer.getContext('2d');
  const world=document.createElement('canvas'),air=world.getContext('2d',{alpha:false});
  const screen=document.createElement('canvas'), projection=screen.getContext('2d');
  let puffs, relief, rgba, source, lastLight, active, count=0;
  let fly,moonlit,projected;
  function resize(w,h) {
    canvas.width=w; canvas.height=h;
    const k=Math.min(1,Math.sqrt(450000/(w*h)));
    world.width=screen.width=Math.max(1,Math.round(k*w));
    world.height=screen.height=Math.max(1,Math.round(k*h));
    projected=null;
    moonlit=null;
    source=null;
    const vertical=w/h<.8;
    if(vertical!==portrait) {
      portrait=vertical;
      load(vertical).then(images=>{
        if(vertical===portrait){stills=images;moonlit=null;}
      }).catch(()=>{ /* retain the previous aspect ratio offline */ });
    }
  }
  function sculpt(mask,time) {
    const {width:w,height:h}=mask;
    if(!rgba || layer.width!==w || layer.height!==h) {
      layer.width=w; layer.height=h;
      relief=new Float32Array(w*h);
      active=new Uint32Array(w*h);
      rgba=pen.createImageData(w,h);
      count=0;
    }
    for(let j=0;j<count;j++) {
      relief[active[j]]=0;
      rgba.data[4*active[j]+3]=0;
    }
    count=0;
    if(!puffs)puffs=billows();
    source=mask;
    const red=mask.getContext('2d').getImageData(0,0,w,h).data;
    const scale=460/Math.min(w,h), drift=time*1.5;
    function noise(x,y) {
      const i=Math.floor(x), j=Math.floor(y), u=x-i, v=y-j;
      const row=(j&255)<<8, next=((j+1)&255)<<8, a=i&255, b=(i+1)&255;
      return (1-v)*(puffs[row+a]*(1-u)+puffs[row+b]*u)
                +v*(puffs[next+a]*(1-u)+puffs[next+b]*u);
    }
    for(let y=0,k=0;y<h;y++) for(let x=0;x<w;x++,k++) {
      if(!red[4*k]) continue;
      const m=red[4*k]/255;
      const sx=x*scale-drift, sy=y*scale+.28*drift;
      const large=noise(-.54*sy,.54*sx);
      const p=noise(sx+large*14,sy-8*large);
      const height=.51*Math.sqrt(m)-.21+(1.36*p+.82*large)*(1-.17*m*m);
      if(height<=0) continue;
      relief[k]=height*clamp(10*m);
      active[count++]=k;
    }
  }
  function illuminate(light,night,sunDir,axes) {
    const [dawn,day,dusk]=light;
    const {width:w,height:h,data}=rgba;
    const size=Math.min(w,h)/460;
    const dx=dot(axes,0,...sunDir),dy=dot(axes,3,...sunDir);
    const ray=[2,5,11,22].map(d=>[Math.round(d*size*dx*1.25),Math.round(d*size*(.86+.4*dy))]);
    const shade=mix([105*dawn+112*day+121*dusk,128*dawn+152*day+95*dusk,186*dawn+208*day+161*dusk],[14,26,55],night);
    const sun=mix([255,247*dawn+255*day+227*dusk,223*dawn+255*day+194*dusk],[147,185,238],night);
    for(let n=0;n<count;n++) {
      const k=active[n], x=k%w, y=(k-x)/w;
      const r=relief[k];
      const i=4*k;
      // Trace towards the sun. Nearby protruding lobes scatter less direct light.
      let depth=0;
      for(let j=0;j<ray.length;j++) {
        const dx=ray[j][0],dy=ray[j][1];
        if(y<dy || x+dx>=w || x+dx<0) break;
        const hit=relief[k-dy*w+dx];
        depth+=Math.max(0, Math.min(hit,.67*hit-.57*r+.034));
      }
      const t=clamp(.19+.18*r+.86*Math.exp(-depth*3.35));
      const rim=.06*smooth(clamp(1-r*5));
      for(let c=0;c<3;c++) data[i+c]=shade[c]+(sun[c]-shade[c])*t+rim*160;
      data[i+3]=255*smooth(clamp(r*4.8));
    }
    pen.putImageData(rgba,0,0);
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
    for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){
      const grey=(p[i]*.45+p[i+1]*.4+p[i+2]*.15)/255;
      const value=grey**3.3*(.26+.74*smooth(clamp(y/h*2.75)));
      p[i]=5+value*91;
      p[i+1]=11+value*124;
      p[i+2]=32+value*158;
    }
    g.putImageData(pix,0,0);
    return plate;
  }
  function background(w,h,light,night,sun,minute) {
    let sum=0;
    if(night>0&&!moonlit)moonlit=moonlight();
    for(let i=0;i<4;i++) {
      const amount=i===3?night:light[i]*(1-night);
      if(amount<=0)continue;
      const img=i===3?moonlit:stills[i],s=Math.max(w/img.width,h/img.height);
      sum+=amount;
      ctx.globalAlpha=amount/sum;
      if(img.flipEvening)ctx.setTransform(-1,0,0,1,w,0);
      ctx.drawImage(img,(w-img.width*s)/2,(h-img.height*s)*.325,img.width*s,img.height*s);
      if(img.flipEvening)ctx.resetTransform();
    }
    ctx.globalAlpha=1;
    if(night>0) skyObjects(ctx,w,h,identity,sun,night,minute,true);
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
    if(!projected)projected=projection.createImageData(w,h);
    const {width:pw,height:ph,data}=rgba;
    const out=new Uint32Array(projected.data.buffer),src=new Uint32Array(data.buffer);
    out.fill(0);
    for(let y=0,k=0;y<h;y++) {
      const v=.495-(y+.5)/h,t=(.5-w*.5)/h;
      let rx=t*r[0]+v*u[0]+f[0],ry=t*r[1]+v*u[1]+f[1],rz=t*r[2]+v*u[2]+f[2];
      for(let x=0;x<w;x++,k++,rx+=r[0]/h,ry+=r[1]/h,rz+=r[2]/h) {
        if(dz*rz<=0)continue;
        const depth=dz/rz;
        const sx=Math.floor(pw*.5+(origin[0]+depth*rx)*ph);
        const sy=Math.floor(ph*(.495-origin[1]-depth*ry));
        if(sx>=0&&sx<pw&&sy>=0&&sy<ph)out[k]=src[sy*pw+sx];
      }
    }
    projection.putImageData(projected,0,0);
    ctx.globalAlpha=(1-fog*.73)*smooth(clamp(Math.abs(dz)*9));
    ctx.drawImage(screen,0,0,canvas.width,canvas.height);
    ctx.globalAlpha=1;
  }
  function draw({light,mask,time,update,eye=home,basis=identity,anchor=eye,axes=basis,
                 night=0,sun=[.436,.127,1],dayMinute=405}) {
    const {width:w,height:h}=canvas;
    const travel=Math.hypot(eye[0],eye[1]-home[1],eye[2]);
    const turn=Math.hypot(basis[6],basis[7],basis[8]-1);
    const weight=smooth(clamp(travel*4+turn*9));
    let fog=0;
    if(weight<1)background(w,h,light,night,sun,dayMinute);
    if(weight>0) {
      if(!puffs)puffs=billows();
      if(!fly)fly=flightField(puffs);
      fog=fly(air,world.width,world.height,eye,basis,sun,night,dayMinute,time,palette(light,night));
      ctx.globalAlpha=weight;
      ctx.drawImage(world,0,0,w,h);
      ctx.globalAlpha=1;
    }
    if (!mask) {source=null;return;}
    const changed=update || source!==mask;
    if(changed)sculpt(mask,time);
    const key=[...light,night,...sun].map(v=>Math.round(v*255)).join('/');
    if(changed||key!==lastLight){illuminate(light,night,sun,axes);lastLight=key;}
    if(eye.every((v,i)=>v===anchor[i])&&basis.every((v,i)=>v===axes[i]))ctx.drawImage(layer,0,0,w,h);
    else project(eye,basis,anchor,axes,fog);
  }
  return {draw,resize,flat:true};
}
