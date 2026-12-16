// CPU projection of the same complex section used by the WebGL renderer.
(() => {
'use strict';
const {abs,min,max,sqrt,cos,sin,ceil,floor,round}=Math;
const buffers=new WeakMap(), meshes=new WeakMap();
const stops=[[0,15,34,89],[.17,19,97,166],[.32,20,193,186],[.46,133,225,200],
 [.58,255,221,141],[.78,251,127,36],[1,146,16,52]];
function prepare(mesh){
 const d=mesh.data,points=new Float32Array(d.length/26*6);
 for(let i=0,j=0;i<d.length;i+=26,j+=6){
  const x=d[i+7]*d[i+14]-d[i+8]*d[i+13],y=d[i+8]*d[i+12]-d[i+6]*d[i+14],z=d[i+6]*d[i+13]-d[i+7]*d[i+12];
  const k=1/(sqrt(x*x+y*y+z*z)||1);
  points[j]=x*k;points[j+1]=y*k;points[j+2]=z*k;
  const c=min(1,max(0,d[i+24]));
  let p=1;while(c>stops[p][0])p++;
  const a=stops[p-1],b=stops[p],t=(c-a[0])/(b[0]-a[0]);
  for(let f=1;f<=3;f++)points[j+2+f]=a[f]+(b[f]-a[f])*t;
 }
 const cached={points,screen:new Float32Array(d.length/26*8)};
 meshes.set(mesh,cached);return cached;
}
function target(canvas,W,H){
 let buf=buffers.get(canvas);
 if(!buf||buf.W!==W||buf.H!==H){
  const layer=document.createElement('canvas');
  layer.width=W;layer.height=H;
  const ctx=layer.getContext('2d'),image=ctx.createImageData(W,H);
  buf={W,H,layer,ctx,image,depth:new Float32Array(W*H)};
  buffers.set(canvas,buf);
 }
 buf.image.data.fill(0);buf.depth.fill(-Infinity);
 return buf;
}
window.drawK3Ink=(canvas,scene,yaw,pitch)=>{
 const w=canvas.width,h=canvas.height;
 if(!w||!h)return;
 const mini=w<210,scale=min(1,660/h,1120/w),W=round(w*scale),H=round(h*scale);
 const {layer,ctx,image,depth}=target(canvas,W,H),rgb=image.data;
 const {mesh,bounds}=scene,{data:d,indices}=mesh,{points:n,screen:p}=meshes.get(mesh)||prepare(mesh);
 const ca=cos(yaw),sa=sin(yaw),cp=cos(pitch),sp=sin(pitch);
 let rx=.1,ry=.1;
 for(let i=0;i<bounds.length;i++){
  const a=bounds[i];
  rx=max(rx,abs(a[0]*ca-a[1]*sa));ry=max(ry,abs((a[0]*sa+a[1]*ca)*sp-a[2]*cp));
 }
 const s=min(.475*w/(rx+.055),.472*h/(ry+.055))*scale;
 for(let i=0,j=0,k=0;i<d.length;i+=26,j+=6,k+=8){
  const q=d[i]*sa+d[i+1]*ca,z=q*cp+d[i+2]*sp;
  p[k]=(W-1)/2+s*(d[i]*ca-d[i+1]*sa);p[k+1]=(H-1)/2+s*(q*sp-d[i+2]*cp);p[k+2]=z;
  const m=n[j]*sa+n[j+1]*ca,nz=m*cp+n[j+2]*sp,side=nz<0?-1:1;
  const nx=side*(n[j]*ca-n[j+1]*sa),ny=side*(n[j+2]*cp-m*sp),view=abs(nz);
  const light=max(0,-.53*nx+.65*ny+.55*view),rim=(1-view)**3;
  const shade=(.56+.66*light+.17*rim)*min(1.18,max(.62,.94+.15*z));
  const spec=104*max(0,-.30*nx+.36*ny+.88*view)**26+37*rim+28*max(0,.87*nx-.45*ny+.19*view)**14;
  p[k+3]=n[j+3]*shade+spec;p[k+4]=n[j+4]*shade+spec;p[k+5]=n[j+5]*shade+spec;
  p[k+6]=9*d[i+18];p[k+7]=9*d[i+19];
 }
 for(let t=0;t<indices.length;t+=3){
  const a=indices[t]*8,b=indices[t+1]*8,c=indices[t+2]*8,x0=p[a],y0=p[a+1];
  const ax=p[b]-x0,ay=p[b+1]-y0,bx=p[c]-x0,by=p[c+1]-y0,det=ax*by-ay*bx;
  if(abs(det)<.0001)continue;
  const l=max(0,ceil(x0+min(0,ax,bx))),r=min(W-1,floor(x0+max(0,ax,bx)));
  const top=max(0,ceil(y0+min(0,ay,by))),bot=min(H-1,floor(y0+max(0,ay,by)));
  if(l>r||top>bot)continue;
  const fx=by/det,fy=-bx/det,gx=-ay/det,gy=ax/det;
  const du=p[b+6]-p[a+6],eu=p[c+6]-p[a+6],dv=p[b+7]-p[a+7],ev=p[c+7]-p[a+7];
  // Grid distances in screen pixels. Fade the lines on edge-on sheets.
  const wu=abs(du*fx+eu*gx)+abs(du*fy+eu*gy),wv=abs(dv*fx+ev*gx)+abs(dv*fy+ev*gy);
  const iu=1/max(.00001,wu),iv=1/max(.00001,wv),su=max(0,1-3*wu),sv=max(0,1-3*wv);
  for(let y=top;y<=bot;y++){
   let f=(l-x0)*fx+(y-y0)*fy,g=(l-x0)*gx+(y-y0)*gy;
   for(let x=l,i=y*W+l;x<=r;x++,i++,f+=fx,g+=gx){
    const e=1-f-g;
    if(e<-.00001||f<-.00001||g<-.00001)continue;
    const z=e*p[a+2]+f*p[b+2]+g*p[c+2];
    if(z<depth[i])continue;
    depth[i]=z;
    let gain=1;
    if(!mini){
     const u=p[a+6]+du*f+eu*g,v=p[a+7]+dv*f+ev*g;
     gain-=.60*max(0,su*(.92-abs(u-round(u))*iu),sv*(.92-abs(v-round(v))*iv));
    }
    const o=i*4;
    rgb[o]=gain*(e*p[a+3]+f*p[b+3]+g*p[c+3]);
    rgb[o+1]=gain*(e*p[a+4]+f*p[b+4]+g*p[c+4]);
    rgb[o+2]=gain*(e*p[a+5]+f*p[b+5]+g*p[c+5]);rgb[o+3]=255;
   }
  }
 }
 ctx.putImageData(image,0,0);
 const out=canvas.getContext('2d');
 out.save();out.setTransform(1,0,0,1,0,0);out.clearRect(0,0,w,h);out.drawImage(layer,0,0,w,h);out.restore();
};
})();
