// Low-power fallback uses stills rendered by the same scene and the live brush mask.
export async function flatRenderer(canvas) {
  const ctx=canvas.getContext('2d',{alpha:false});
  const load=async portrait=>Promise.all(['cover','day','dusk'].map(async name=>{
    const image=new Image();
    image.src='./'+name+(portrait?'-portrait':'')+'.webp';
    await image.decode();
    return image;
  }));
  let portrait=innerWidth/innerHeight<.8;
  let stills=await load(portrait);
  const layer=document.createElement('canvas');
  const pen=layer.getContext('2d');
  function resize(w,h) {
    canvas.width=w; canvas.height=h;
    const vertical=w/h<.8;
    if(vertical!==portrait) {
      portrait=vertical;
      load(vertical).then(images=>{
        if(vertical===portrait)stills=images;
      }).catch(()=>{ /* retain the previous aspect ratio offline */ });
    }
  }
  function imprint(mask) {
    if(layer.width!==mask.width || layer.height!==mask.height){
      layer.width=mask.width; layer.height=mask.height;
    }
    const m=mask.getContext('2d').getImageData(0,0,mask.width,mask.height);
    const span=4*m.width;
    for(let y=0;y<m.height;y++) {
      let noise=0;
      const upper=y<m.height*.343;
      for(let i=span*y;i<span*(y+1);i+=4){
        let v=m.data[i]/255;
        if(!v) {m.data[i+3]=0;continue;}
        let hash=Math.imul(i^(i>>>13),0x45d9f3b);
        hash=Math.imul(hash^(hash>>>16),0x45d9f3b);
        noise=.66*noise+.34*((hash>>>0)/4294967296-.5);
        v=Math.min(1,Math.max(0,v+noise*.33));
        const rim=v<.33 || upper;
        m.data[i]=rim?255:34;
        m.data[i+1]=rim?233:52;
        m.data[i+2]=rim?207:89;
        m.data[i+3]=upper?v*189:rim?v*365:(v-.33)*295;
      }
    }
    pen.putImageData(m,0,0);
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
    if (!mask) return;
    if(update)imprint(mask);
    ctx.drawImage(layer,0,0,w,h);
  }
  return {draw,resize,flat:true};
}
