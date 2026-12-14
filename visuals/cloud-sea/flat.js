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

// Low-power fallback uses stills rendered by the same scene and a live cloud layer.
export async function flatRenderer(canvas) {
  const ctx=canvas.getContext('2d',{alpha:false});
  const load=async portrait=>Promise.all(['cover','day','dusk'].map(async name=>{
    const image=new Image();
    image.src='./'+name+(portrait?'-portrait':'')+'.webp?v=20261214b';
    await image.decode();
    return image;
  }));
  let portrait=innerWidth/innerHeight<.8;
  let stills=await load(portrait);
  const layer=document.createElement('canvas');
  const pen=layer.getContext('2d');
  let puffs, relief, rgba, source, lastLight, active, count=0;
  function resize(w,h) {
    canvas.width=w; canvas.height=h;
    source=null;
    const vertical=w/h<.8;
    if(vertical!==portrait) {
      portrait=vertical;
      load(vertical).then(images=>{
        if(vertical===portrait)stills=images;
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
  function illuminate(light) {
    const [dawn,day,dusk]=light;
    const {width:w,height:h,data}=rgba;
    const size=Math.min(w,h)/460;
    const ray=[2,5,11,22].map(d=>[Math.round(d*size*.5),Math.max(1,Math.round(d*size))]);
    const shade=[105*dawn+112*day+121*dusk,128*dawn+152*day+95*dusk,186*dawn+208*day+161*dusk];
    const sun=[255,247*dawn+255*day+227*dusk,223*dawn+255*day+194*dusk];
    for(let n=0;n<count;n++) {
      const k=active[n], x=k%w, y=(k-x)/w;
      const r=relief[k];
      const i=4*k;
      // Trace towards the sun. Nearby protruding lobes scatter less direct light.
      let depth=0;
      for(let j=0;j<ray.length;j++) {
        const dx=ray[j][0],dy=ray[j][1];
        if(y<dy || x+dx>=w) break;
        const hit=relief[k-dy*w+dx];
        depth+=Math.max(0, Math.min(hit,.67*hit-.57*r+.034));
      }
      const t=clamp(.19+.18*r+.86*Math.exp(-depth*3.35));
      const rim=.06*smooth(clamp(1-r*5));
      for(let c=0;c<3;c++) data[i+c]=shade[c]+(sun[c]-shade[c])*t+rim*160;
      data[i+3]=255*smooth(clamp(r*4.8));
    }
    pen.putImageData(rgba,0,0);
    lastLight=light;
  }
  function draw({light,mask,time,update}) {
    const {width:w,height:h}=canvas;
    const pad=w*.018;
    const x=pad*Math.sin(time*.13);
    let sum=0;
    for(let i=0;i<3;i++) {
      if(!light[i])continue;
      const img=stills[i], s=Math.max((w+2*pad)/img.width,h/img.height);
      sum+=light[i];
      ctx.globalAlpha=light[i]/sum;
      ctx.drawImage(img,(w-img.width*s)/2+x,(h-img.height*s)*.325,img.width*s,img.height*s);
    }
    ctx.globalAlpha=1;
    if (!mask) {source=null;return;}
    const changed=update || source!==mask;
    if(changed)sculpt(mask,time);
    if(changed || light!==lastLight)illuminate(light);
    ctx.drawImage(layer,0,0,w,h);
  }
  return {draw,resize,flat:true};
}
