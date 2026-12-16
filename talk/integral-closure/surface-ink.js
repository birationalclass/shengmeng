// 2D fallback and thumbnail painter. All materials use the same camera and
// projected rulings as the main viewer. The fibre changes sign at the seam
// for odd d. Closed skins are depth tested; open work consists of real gaps.
(() => {
'use strict';
const {sin,cos,abs,min,max,sqrt,pow,PI}=Math, TAU=PI*2;
const clamp=x=>max(0,min(1,x));
const hash=(x,y)=>{
 let h=Math.imul(x,19349663)^Math.imul(y,73856093);
 h=Math.imul(h^(h>>>16),0x7feb352d);h=Math.imul(h^(h>>>15),0x846ca68b);
 return ((h^(h>>>16))>>>0)/4294967296;
};
const pigments={
 silk:['001629','013c50','006778','1ba5a5','55cfc8','bdfbf1','fffdf0'],
 glaze:['16433d','2e7569','60a793','89c4ae','b1d6c2','dce9d7','fffef6'],
 facet:['22103b','461365','693291','9c54c0','d388f3','e4bcfc','fff9ff'],
 satin:['040823','0b1541','172757','223575','36559d','678ed4','b3deff'],
 lacquer:['240812','4f0308','950706','cf130c','fb3621','ff9269','fffafa'],
 foil:['47282c','834038','c36750','e6a38b','e6b9b0','ffe1d3','ffffed']
};
function palette(colors){
 const channel=colors.map(hex=>[0,2,4].map(i=>parseInt(hex.slice(i,i+2),16)));
 const table=new Uint32Array(256),dst=new Uint8ClampedArray(table.buffer);
 for(let i=0;i<256;i++){
  const p=i/256*(colors.length-1),a=p|0,f=p-a;
  for(let c=0;c<3;c++)dst[i*4+c]=channel[a][c]*(1-f)+channel[a+1][c]*f;
  dst[i*4+3]=255;
 }
 return table;
}
// Cache a small directional studio light field for each material. Use a
// broad reflection along the silk, soft grazing light for the velvet and
// sharp window reflections in the varnish.
const materials=new Map();
function material(style){
 if(materials.has(style))return materials.get(style);
 const silk=style==='silk',glaze=style==='glaze',facet=style==='facet',satin=style==='satin',lacquer=style==='lacquer';
 const shade=new Float32Array(256*256);
 for(let i=0;i<shade.length;i++){
  const x=((i&255)-127.5)/127.5,y=((i>>8)-127.5)/127.5;
  const z=sqrt(max(0,1-x*x-y*y));
  const key=clamp(.51*z-.56*x-.65*y),rim=1-z,dx=x+.13*y,dy=y-.13*x;
  const strip=clamp((.13-abs(dx+.36))*22)*clamp((.52-abs(dy+.2))*11);
  const ping=clamp((.052-abs(dx-.6))*52)*clamp((.54-abs(dy))*16);
  let light;
  if(silk)light=.08+.28*key+.1*rim+.48*pow(.5+.5*cos(10*dx-3*dy+2*z),5)+.14*pow(.5+.5*cos(13*dy+4*dx),4);
  else if(glaze)light=.13+.53*key+.17*z+.26*strip+.14*ping+.08*rim;
  else if(facet)light=.12+.48*key+.15*rim+.13*sin(9*y-4*x)+.25*strip;
  else if(satin)light=.04+.28*key+.5*pow(rim,2.5)+.07*cos(4*dx-2*dy);
  else if(lacquer)light=.08+.49*key+.09*rim+.64*strip+.47*ping+.13*cos(7*dy-2*dx);
  else light=.23+.29*key+.14*sin(10*dy-4*dx)+.13*cos(15*dx+2*dy)+.32*strip+.28*ping;
  shade[i]=light*255;
 }
 // Texture coordinates live on the surface, so grain, crazing and stars
 // remain fixed when the observer rotates or lifts the surface.
 const texture=new Int16Array(512*256);
 if(glaze||style==='foil'){
  const scale=glaze?23:13;
  const sites=[];
  for(let row=-2;row<256/scale+2;row++)for(let col=-2;col<512/scale+2;col++)
   sites[(row+2)*64+col+2]=[col+.1+.8*hash(col,row),row+.1+.8*hash(row+71,col),hash(row-3,col-17)];
  for(let k=0;k<texture.length;k++){
   const x=(k&511)/scale+.016*sin(k*.009),y=(k>>9)/scale;
   const c=((y|0)+2)*64+(x|0)+2;
   let first=100,second=100,cell;
   for(let j=0;j<9;j++){
    const site=sites[c+(j%3-1)+((j/3|0)-1)*64];
    const d=(x-site[0])**2+(y-site[1])**2;
    if(d<first){second=first;first=d;cell=site}else if(d<second)second=d;
   }
   const gap=sqrt(second)-sqrt(first);
   if(glaze)texture[k]=-75*clamp(1-gap*14)+16*clamp(1-abs(gap-.086)*17)+13*cell[2]-6;
   else texture[k]=((x-cell[0])*32+(y-cell[1])*45+(cell[2]-.5)*58)*clamp(gap*6)+16*clamp(1-gap*13);
  }
 }else if(satin){
  for(let k=0;k<texture.length;k++){
   const r=hash(k&511,k>>9);
   texture[k]=r>.993?246:(r>.982?107:r*18-9);
  }
 }else if(silk){
  for(let i=0;i<512;i++){
   const value=35*(hash(i,20)-.5)+10*cos(i*.39);
   for(let j=0;j<256;j++)texture[j*512+i]=value;
  }
 }
 const result={shade,texture,colors:palette(pigments[style])};
 materials.set(style,result);
 return result;
}
// Affine barycentric scan conversion is exact for this orthographic camera.
const buffers=new WeakMap();
function skin(g,m,p,S,w,h){
 const {mini,N,style}=m,{colors,texture,shade}=material(style);
 const scale=min(1,(mini?210:690)/h);
 const W=Math.ceil(w*scale),H=Math.ceil(h*scale),R=S*scale;
 let buf=buffers.get(g);
 if(!buf||buf.W!==W||buf.H!==H){
  const canvas=document.createElement('canvas');
  canvas.width=W;canvas.height=H;
  const ctx=canvas.getContext('2d'),image=ctx.createImageData(W,H);
  buf={W,H,canvas,ctx,image,pixel:new Uint32Array(image.data.buffer),depth:new Float32Array(W*H)};
  buffers.set(g,buf);
 }
 const {pixel,depth}=buf;
 pixel.fill(0);depth.fill(-5);
 const facet=style==='facet',stars=style==='satin',textured=!facet&&style!=='lacquer';
 const n=facet?(mini?24:48):mini?min(N,80):min(N,168);
 const count=facet?(mini?6:10):mini?10:22;
 const grid=[];
 for(let i=0;i<=n;i++){
  const k=Math.round(i*N/n),a=p[k],b=p[k===N?N:k+1],c=p[k===0?0:k-1];
  const du=b[0]-c[0],dv=b[1]-c[1],dw=b[2]-c[2],dx=b[3]-c[3],dy=b[4]-c[4],dz=b[5]-c[5];
  for(let j=0;j<=count;j++){
   const r=2*j/count-1,u=du+dx*r,v=dv+dy*r,z=dw+dz*r;
   const nx=v*a[5]-z*a[4],ny=z*a[3]-u*a[5],nz=u*a[4]-v*a[3],inv=127/(sqrt(nx*nx+ny*ny+nz*nz)||1);
   grid.push([W/2+(a[0]+r*a[3])*R,H/2+(a[1]+r*a[4])*R,a[2]+r*a[5],nx*inv,ny*inv,k*511/N,255*j/count]);
  }
 }
 function triangle(a,b,c,seed){
  const x0=a[0],y0=a[1],ax=b[0]-x0,ay=b[1]-y0,bx=c[0]-x0,by=c[1]-y0,det=ax*by-ay*bx;
  if(abs(det)<.001)return;
  const left=max(0,Math.ceil(min(x0,b[0],c[0]))),right=min(W-1,Math.floor(max(x0,b[0],c[0])));
  const top=max(0,Math.ceil(min(y0,b[1],c[1]))),bottom=min(H-1,Math.floor(max(y0,b[1],c[1])));
  const s=det>0?1:-1,dx=by/det,dy=-bx/det,ex=-ay/det,ey=ax/det;
  const z0=a[2],dz=b[2]-z0,ez=c[2]-z0,du=b[5]-a[5],dv=b[6]-a[6],eu=c[5]-a[5],ev=c[6]-a[6];
  const n0=128+s*a[3],n1=128+s*a[4],dn=s*(b[3]-a[3]),dm=s*(b[4]-a[4]),en=s*(c[3]-a[3]),em=s*(c[4]-a[4]);
  const glass=facet?shade[((n0+(dn+en)/3)|0)+256*((n1+(dm+em)/3)|0)]+(hash(seed,77)-.5)*102:0;
  for(let y=top;y<=bottom;y++){
   let f=(left-x0)*dx+(y-y0)*dy,k=(left-x0)*ex+(y-y0)*ey;
   for(let x=left,bits=y*W+left;x<=right;x++,bits++,f+=dx,k+=ex){
    if(f<-.00001||k<-.00001||f+k>1.00001)continue;
    const z=z0+f*dz+k*ez;
    if(z<depth[bits])continue;
    depth[bits]=z;
    let grain=0;
    if(textured){
     // Filter in parameter space to keep the texture still during rotation.
     const u=min(510.999,a[5]+f*du+k*eu),v=min(254.999,a[6]+f*dv+k*ev);
     const U=u|0,V=v|0,j=U+(V<<9),P=u-U,Q=v-V;
     grain=(1-Q)*((1-P)*texture[j]+P*texture[j+1])+Q*((1-P)*texture[j+512]+P*texture[j+513]);
    }
    const spec=facet?glass+(min(f,k,1-f-k)<.019?39:0):shade[((n0+dn*f+en*k)|0)+256*((n1+dm*f+em*k)|0)]+grain;
    const intensity=min(255,max(0,spec+z*21))|0;
    pixel[bits]=stars&&grain>137?0xffd7f6ff:colors[intensity];
   }
  }
 }
 for(let i=0;i<n;i++)for(let j=0;j<count;j++){
  const k=i*(count+1)+j,a=grid[k],b=grid[k+count+1],c=grid[k+count+2],e=grid[k+1];
  if(facet&&(i+j)%2){triangle(a,b,e,k*2);triangle(b,c,e,k*2+1)}
  else{triangle(a,b,c,k*2);triangle(a,c,e,k*2+1)}
 }
 buf.ctx.putImageData(buf.image,0,0);
 g.globalAlpha=1;g.drawImage(buf.canvas,-w/2,-h/2,w,h);
}
// A nacre highlight, jade body, dark occlusion band and secondary bounce.
let jade;
function bead(g,x,y,r,a){
 if(!jade){
  jade=document.createElement('canvas');jade.width=jade.height=48;
  const c=jade.getContext('2d'),sphere=c.createRadialGradient(15,13,1,24,24,23);
  for(const [t,color] of [[0,'#fafff5'],[.11,'#aaffea'],[.36,'#3dc5a0'],[.67,'#086356'],[.89,'#022829'],[1,'#31816b']])sphere.addColorStop(t,color);
  c.fillStyle=sphere;c.beginPath();c.arc(24,24,23,0,TAU);c.fill();
  c.fillStyle='#ffffff';c.beginPath();c.ellipse(14,12,5,3,-.67,0,TAU);c.fill();
  c.beginPath();c.arc(24,24,18,.25,1.33);c.strokeStyle='#8ee5b0';c.lineWidth=2;c.stroke();
 }
 g.globalAlpha=a;g.drawImage(jade,x-r,y-r,r*2,r*2);
}
function strands(g,m,p,S,px,clock){
 const {mini,N,style,pal}=m;
 const jade=style==='pearl',braid=style==='braid',wire=style==='wire',fibre=style==='fibre';
 const n=mini?(wire?16:jade?16:braid?12:48):(wire?32:jade?32:braid?24:144);
 const count=mini?(braid?10:8):(braid?22:jade?24:16);
 const buckets=Array.from({length:160},()=>[]);
 function add(a,b,r,t,type,index,order=0){
  const depth=(a[2]+r*a[5]+b[2]+t*b[5])*.5;
  buckets[max(0,min(159,((depth+order)*38+80)|0))].push([
   (a[0]+a[3]*r)*S,(a[1]+a[4]*r)*S,(b[0]+b[3]*t)*S,(b[1]+b[4]*t)*S,
   depth,r,type,index
  ]);
 }
 for(let i=0;i<n;i++){
  const a=p[Math.round(i*N/n)],b=p[Math.round((i+1)*N/n)];
  for(let j=0;j<count;j++){
   const r=2*j/count-1,t=2*(j+1)/count-1;
   if(braid){
    // Two interlaced families, with the top crossing alternating by cell.
    const offset=(i+j)%2?.035:-.035;
    add(a,b,r,t,0,i/n,offset);add(a,b,t,r,1,i/n,-offset);
   }else add(a,a,r,t,0,i/n);
  }
 }
 for(let i=0;i<N;i++){
  for(const r of [-1,1])add(p[i],p[i+1],r,r,2,i/N);
  if(wire&&!mini)for(const r of [-.6,.6])add(p[i],p[i+1],r,r,3,i/N);
  if(jade&&!mini)for(const r of [-.5,.5])add(p[i],p[i+1],r,r,3,i/N);
 }
 const rainbow=['#7d33f6','#ce3ada','#ee4294','#fa8348','#e2bb27','#34b77e','#14b4bc','#3595fb','#594aeb'];
 function line(x,y,u,v,tone,width,alpha){
  g.strokeStyle=tone;g.lineWidth=width*px;g.globalAlpha=alpha;
  g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke();
 }
 for(const bucket of buckets)for(const [x,y,u,v,z,r,type,angle] of bucket){
  const front=clamp(.52+z*.4);
  const stripe=TAU*(angle*2+r*.62-clock*.17);
  const spec=pow(.5+.5*cos(stripe),7),shine=.5+.5*sin(11*angle+5*r-clock*.35);
  const depth=.55+.45*front;
  if(jade){
   line(x,y,u,v,'#043428',mini?.48:1.05,depth);
   if(!type)bead(g,x,y,px*(mini?1.05+.8*front:3.3+1.8*front),.8+.2*front);
   else if(type===2&&Math.round(angle*N)%(mini?5:3)===0)bead(g,x,y,px*(mini?1.48:3.8),depth);
  }else if(fibre){
   const hue=rainbow[Math.floor(((angle*3+.94+r*.23)%1)*rainbow.length)];
   const width=type?(mini?.74:1.67):(mini?.71:1.28)*(.56+front);
   line(x,y,u,v,hue,width*3.4,(.08+.25*spec)*depth);
   line(x,y,u,v,hue,width,.49+.5*front);
   if(spec>.4||type)line(x,y,u,v,'#fffdeb',.58*width,(.25+.75*spec)*front);
  }else{
   const thick=type>1?(mini?1:3.5):braid?(mini?1.03:3.55):(mini?1.23:3.56);
   const width=thick*(.75+.38*front);
   const k=(31+front*44+shine*42+spec*39)|0;
   line(x,y,u,v,pal[4],width,depth);
   line(x,y,u,v,pal[k],width*.68,.94);
   if(!mini||wire){
    const glint=.75*px;
    line(x-glint,y,u-glint,v,pal[min(255,k+53+(55*spec|0))],width*.19,.78+.22*front);
    if(wire&&spec>.34){
     line(x,y,u,v,'#ffb530',width*3.4,.24*spec);
     line(x,y,u,v,'#fff6a6',width*.61,spec);
    }
   }
  }
 }
}
// The direction circle is a guide overlay; its hidden half is dashed.
function guide(g,m,K,S,sp,px,clock,h){
 const {mini,style,pal}=m,rx=K*S,ry=abs(sp)*rx;
 function ellipse(color,width,alpha,from,to){
  g.strokeStyle=color;g.lineWidth=width*px;g.globalAlpha=alpha;
  g.beginPath();g.ellipse(0,0,rx,ry,0,from,to);g.stroke();
 }
 if(h>.012&&rx>0){
  const start=sp<0?PI:0,front=start+PI;
  const line=g.createLinearGradient(-rx,0,rx,ry*.25);
  const colors=style==='fibre'?['#4939d1','#7c44f4','#e846c0','#17cdb1','#a8f8ff','#5f28c4']:
    [10,145,232,80,189,38,169,254,78].map(k=>pal[k]);
  colors.forEach((shade,j)=>line.addColorStop(j/(colors.length-1),shade));
  g.setLineDash(mini?[1.1*px,1.9*px]:[3.3*px,4.25*px]);
  ellipse('#fffbed',mini?1:3.35,.77,front,front+PI);ellipse(pal[1],mini?.6:1.7,.87,front,front+PI);
  g.setLineDash([]);
  const W=mini?1.18:4.2;
  ellipse('#fff8d9',W*1.83,.86,start,front);ellipse(pal[3],W*1.26,.93,start,front);
  ellipse(line,W,.97,start,front);
  if(style==='pearl'){
   const count=max(3,Math.round(rx/px*(mini?.9:.31)));
   for(let j=0;j<=count;j++){
    const v=start+j/count*PI;
    bead(g,rx*cos(v),ry*sin(v),px*(mini?1.14:4.3),1);
   }
  }else if(!mini){
   for(let k=0;k<9;k++){
    const mid=start+PI*((clock*.15)%1),delta=.23*(1-k/9);
    ellipse('#fff9d3',3,.13,max(start,mid-delta),min(front,mid+delta));
   }
  }
 }
 if(!mini&&h<.16){
  const R=36*px,glow=g.createRadialGradient(0,0,0,0,0,R);
  glow.addColorStop(0,'#fff5ae');glow.addColorStop(.29,'#efb849bb');glow.addColorStop(1,'#eab45200');
  g.globalAlpha=1-h/.16;g.fillStyle=glow;g.fillRect(-R,-R,R*2,R*2);
  g.fillStyle='#fffee4';g.beginPath();g.arc(0,0,4*px,0,TAU);g.fill();
 }
}
window.drawSurfaceInk=(canvas,m,h,yaw,pitch,clock=0)=>{
 const {mini,props,pal,radius,style}=m;
 const g=canvas.getContext('2d'),w=canvas.width,H=canvas.height;
 if(!g||!w||!H)return;
 const ca=cos(yaw),sa=sin(yaw),cp=cos(pitch),sp=sin(pitch),K=h*radius;
 const points=[];
 let xMax=0,yMax=0;
 for(const [x,y,X,Y,Z] of props){
  const u=x*ca-y*sa,v=x*sa+y*ca,U=X*ca-Y*sa,V=X*sa+Y*ca;
  const a=u*K,b=v*sp*K,c=v*cp*K,A=U,B=V*sp-Z*cp,C=V*cp+Z*sp;
  xMax=max(xMax,abs(a)+abs(A));yMax=max(yMax,abs(b)+abs(B));
  points.push([a,b,c,A,B,C]);
 }
 const S=min(.466*w/(xMax+.035),.465*H/(yMax+.035)),px=mini?min(H/82,w/95):H/460;
 g.save();g.setTransform(1,0,0,1,w/2,H/2);g.clearRect(-w/2,-H/2,w,H);
 const wash=g.createRadialGradient(0,0,0,0,0,min(w,H)*.53);
 wash.addColorStop(0,pal[94]);wash.addColorStop(1,'transparent');
 g.globalAlpha=.062;g.fillStyle=wash;g.fillRect(-w/2,-H/2,w,H);
 g.lineCap='round';g.lineJoin='round';
 if(pigments[style])skin(g,m,points,S,w,H);
 else strands(g,m,points,S,px,clock);
 guide(g,m,K,S,sp,px,clock,h);g.restore();
};
})();
