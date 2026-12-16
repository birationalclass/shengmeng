// A.J. Hanson's complex Fermat-section construction, with degree 4.
// At infinity W=0, X^4+Y^4+2Z^4=0. In Z=1 put (X,Y)=lambda (u,v),
// lambda^4=-2. The section avoids the node, so it survives the resolution.
(() => {
'use strict';
const {PI,cos,sin,sqrt,hypot,cosh,sinh}=Math,cache=new Map();
// Principal roots on the strip 0 <= Re(w) <= pi/2. Adjacent copies
// join in pairs at its edges. Use the exact same endpoints on both sides.
function root(x,y){
 const a=sqrt(Math.max(0,(hypot(x,y)+x)*.5));
 return a?[a,y/(2*a)]:[0,0];
}
function turn([x,y],j){return [[x,y],[-y,x],[-x,-y],[y,-x]][j]}
function cube(x,y){return [x*(x*x-3*y*y),y*(3*x*x-y*y)]}
window.k3Section=(quality='full')=>{
 if(cache.has(quality))return cache.get(quality);
 const M=quality==='full'?44:quality==='thumb'?10:24,N=2*M;
 const vertices=16*(M+1)*(N+1),data=new Float32Array(26*vertices);
 const indices=new Uint32Array(16*M*N*6),bounds=[];
 const angle=.64,c=cos(angle),s=sin(angle);
 let ptr=0,t=0;
 for(let j=0;j<4;j++)for(let k=0;k<4;k++){
  for(let m=0;m<=M;m++)for(let n=0;n<=N;n++){
   const p=m/M,q=2*n/N-1;
   const a=.25*PI*(1-cos(PI*p)),b=1.42*q*(.32+.68*Math.abs(q));
   const ca=m===M?0:cos(a),sa=sin(a),ch=cosh(b),sh=sinh(b);
   const [x,y]=turn(root(ca*ch,-sa*sh),j);
   const [z,w]=turn(root(sa*ch,ca*sh),k);
   // Project (u,v) to (Re u, Re v, cos(angle) Im u + sin(angle) Im v).
   // A complex tangent (v^3,-u^3) and its i-multiple give the real
   // tangent plane even at branch points, without strip-edge seams.
   const [A,B]=cube(z,w),[C,D]=cube(-x,-y);
   const h=c*y+s*w;
   const dye=.5+.41*Math.tanh(.88*x-.6*z+.73*y+.99*w);
   const i=ptr/26;
   data.set([x,z,h,0,0,0,A,C,c*B+s*D,0,0,0,-B,-D,c*A+s*C,0,0,0,
      2*a/PI,b/1.42,0,0,0,0,dye,0],ptr);
   ptr+=26;
   if((m%4===0||m===M)&&(n%4===0||n===N))bounds.push([x,z,h,0,0,0]);
   if(m&&n){
    indices[t++]=i-N-2;indices[t++]=i-N-1;indices[t++]=i;
    indices[t++]=i;indices[t++]=i-1;indices[t++]=i-N-2;
   }
  }
 }
 const mesh={data,indices,body:indices.length,end:indices.length,count:0};
 const scene={material:12,openLine:true,bounds,mesh};
 cache.set(quality,scene);return scene;
};
})();
