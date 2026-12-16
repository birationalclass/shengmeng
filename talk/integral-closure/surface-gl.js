/* Relightable two-sided meshes for the projected real blow-ups.
   No external textures or network dependencies. All frame data are rebuilt
   from the affine charts and their graph coordinates, not interpolated images. */
(() => {
'use strict';
const vert=`#version 300 es
precision highp float;
precision highp int;
layout(location=0) in vec3 basePoint;
layout(location=1) in vec3 offset;
layout(location=2) in vec3 baseT;
layout(location=3) in vec3 offsetT;
layout(location=4) in vec3 baseR;
layout(location=5) in vec3 offsetR;
layout(location=6) in vec4 par;         // angle, r, tube angle, tube radius
layout(location=7) in vec4 kind;        // geometry, winding, thread id, offset
uniform mat3 camera;
uniform vec3 frame;
uniform float open;
uniform int materialId;
uniform bool lineCentre;
out vec3 N,T,P;
out vec2 uv;
out float id;
flat out int role;
void main(){
 float t=par.x,r=par.y;
 role=int(kind.x+.5); id=kind.z; uv=par.xy;
 if(role==4&&kind.y>.5)uv.x=(1.+r)*3.14159265;
 vec3 p=basePoint+open*offset;
 vec3 du=baseT+open*offsetT,dr=baseR+open*offsetR;
 vec3 n=cross(du,dr);
 if(dot(n,n)<1.e-10)n=cross(offsetT,dr)+cross(du,offsetR);
 if(dot(n,n)<1.e-10)n=vec3(0.,0.,1.);
 n=normalize(n);T=length(dr)>.00001?normalize(camera*dr):vec3(0.,1.,0.);
 if(role==1||role==2||role==4){
   vec3 along=role==1?dr+kind.y*du:(role==4&&kind.y>.5?dr:du);
   if(dot(along,along)<1.e-10)along=vec3(0.,1.,0.);
   along=normalize(along);
   if(role==4)n=normalize(cross(along,abs(along.z)<.95?vec3(0.,0.,1.):vec3(1.,0.,0.)));
   vec3 side=cross(n,along);
   if(materialId==6&&role==1){
     p+=n*kind.w*.012*cos(18.*kind.y*r);
   }
   n=normalize(n*cos(par.z)+side*sin(par.z));
   p+=n*par.w*(role==4&&!lineCentre?smoothstep(.01,.30,open):1.);
   T=normalize(camera*along);
 }
 float size=par.w;
 if(role==3)size*=.58+.42*min(1.,abs(r)+open);
 if(role==5){size*=1.-smoothstep(0.,.18,open);p=vec3(0.);}
 N=camera*n;P=camera*p;
 gl_Position=vec4(P.xy*frame.xy,-P.z*.29,1.);
 gl_PointSize=max(1.,2.*size*frame.z);
}
`;
const frag=`#version 300 es
precision highp float;
precision highp int;
in vec3 N,T,P;
in vec2 uv;
in float id;
flat in int role;
uniform int materialId;
uniform bool lineCentre;
uniform float time;
uniform float open;
uniform int hidden;
uniform sampler2D interior;
uniform vec2 extent;
out vec4 pixel;
const vec3 V=vec3(0.,0.,1.);
const vec3 L=vec3(-.527,.647,.552);
float sat(float x){return clamp(x,0.,1.);}
float square(float x){return x*x;}
float g(float x){return exp(-x*x);}
float rnd(vec2 v){
 vec3 p=fract(v.xyx*vec3(.1031,.1030,.0973));
 p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);
}
vec3 spectrum(float a){return .53+.47*cos(vec3(0.,2.13,4.23)+a);}
float windowLight(vec3 r,vec3 d,vec3 right,vec2 size,float blur){
 float z=dot(r,d);
 if(z<=0.)return 0.;
 vec2 xy=abs(vec2(dot(r,right),dot(r,cross(d,right))))/z;
 return (1.-smoothstep(size.x-blur,size.x+blur,xy.x))*(1.-smoothstep(size.y-blur,size.y+blur,xy.y));
}
// Analytic studio illumination, strip lights and a warm bounce from the paper.
vec3 studio(vec3 r,float rough){
 float blur=.025+rough*.58;
 vec3 env=mix(vec3(.105,.066,.05),vec3(.47,.63,.83),sat(r.y*.68+.43));
 env+=vec3(.50,.42,.32)*smoothstep(.39,.86,-r.y);
 env*=.32+.68*smoothstep(-.21,.04,r.y);
 vec3 a=normalize(vec3(-.7,.52,.42)),b=normalize(vec3(.69,.19,.54));
 env+=vec3(2.9,2.72,2.26)*windowLight(r,a,normalize(cross(a,vec3(.22,1.,0.))),vec2(.22,.88),blur);
 env+=vec3(2.3,2.60,3.1)*windowLight(r,b,normalize(cross(b,vec3(-.35,1.,0.))),vec2(.08,1.18),blur);
 env+=vec3(1.37,1.50,1.63)*g((r.y-.68)/(.10+rough*.4));
 env+=vec3(.78,.56,.31)*g((r.y+.29)/(.051+rough*.35));
 return env;
}
float fres(vec3 n){return pow(1.-sat(n.z),5.);}
float spec(vec3 n,float rough){
 vec3 H=normalize(L+V);
 float alpha=rough*rough,nh=sat(dot(n,H));
 return min(6.,.008*alpha*alpha/max(1.e-6,square(1.-nh*nh*(1.-alpha*alpha))));
}
vec3 metal(vec3 n,vec3 dye,float rough){
 vec3 r=reflect(-V,n);
 return mix(dye,vec3(1.),fres(n)*.72)*(studio(r,rough)+spec(n,rough))+.032*dye;
}
// Nearest two cells on the glaze and the local offsets of the metal dimples.
vec4 voronoi(vec2 p){
 vec2 ip=floor(p),f=fract(p),offset=vec2(0.);
 float first=12.,second=12.;
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
  vec2 cell=vec2(float(x),float(y));
  vec2 v=cell+.12+.76*vec2(rnd(ip+cell),rnd(ip+cell+13.54))-f;
  float d=dot(v,v);
  if(d<first){second=first;first=d;offset=v;}else second=min(second,d);
 }
 return vec4(sqrt(first),sqrt(second),offset);
}
vec3 filament(vec3 n,vec3 col){
 vec3 tangent=normalize(T),b=normalize(cross(n,tangent));
 vec3 halfVec=normalize(V+L);
 float aniso=g(dot(tangent,halfVec)*12.)*g(dot(b,halfVec)*1.38);
 float grazing=pow(1.-sat(n.z),2.3);
 float threads=cos(uv.x*220.+6.*sin(uv.y*6.))*.09+cos(uv.x*431.)*.053;
 threads*=1.-smoothstep(.002,.018,fwidth(uv.x));
 return col*(.34+.79*sat(dot(n,L))+.3*sin(uv.x*5.)+threads)+vec3(.36,1.,.91)*(aniso*.72+.19*grazing)+.13*studio(reflect(-V,n),.35)*g(dot(tangent,L)*2.);
}
void main(){
 vec3 n=normalize(N);
 if(n.z<0.)n=-n;
 float edge=fres(n),nl=sat(dot(n,L));
 vec3 col=vec3(0.);
 if(hidden==1){
   if(fract(uv.x*8.276)>.42||(open<.025&&!lineCentre))discard;
   pixel=vec4(.96,.73,.33,.70);return;
 }
 if(role==3||role==5){
   vec2 xy=(gl_PointCoord-.5)*vec2(2.,-2.);
   if(dot(xy,xy)>1.)discard;
   n=vec3(xy,sqrt(1.-dot(xy,xy)));
   float s=pow(sat(dot(n,normalize(vec3(-.38,.54,1.)))),38.);
   if(role==5){
    if(open>.175)discard;
    col=metal(n,vec3(1.,.55,.13),.19)+vec3(.44,.2,.04)+s;
   }else{
    vec3 base=mix(vec3(.003,.089,.076),vec3(.13,.59,.35),rnd(vec2(id,11.)));
    col=base*(.17+.69*sat(dot(n,L))+.91*g((n.y+.53)*3.2))+
        studio(reflect(-V,n),.13)*(.069+.39*fres(n))+s*vec3(1.9,2.,1.8);
   }
 }else if(role==4){
   if(open<.012&&!lineCentre)discard;
   vec3 dye=vec3(1.,.52,.105);
   if(materialId==2||materialId==6)dye=vec3(.13,.58,.61);
   if(materialId==11)dye=vec3(.32,.095,.86);
   col=metal(n,dye,.125)+.14*dye+1.75*pow(.5+.5*cos(uv.x*3.-time*2.),18.);
   if(materialId==9)col*=.73+.27*cos(uv.x*48.);
   if(materialId==3||materialId==7)col+=.13*vec3(1.,.77,.18)*cos(uv.x*118.);
 }else if(materialId==2){
   vec3 tint=mix(vec3(.61,.132,.032),vec3(.95,.39,.115),.5+.5*sin(id*13.75));
   col=metal(n,tint,.19);
   float charge=pow(.5+.5*cos(uv.y*3.14+id*.34-time*2.6),14.);
   col+=vec3(1.,.47,.13)*charge*(role==1?.92:.16);
 }else if(materialId==3){
   col=filament(n,vec3(.009,.295,.324));
   col+=vec3(.02,.13,.16)*pow(abs(dot(normalize(T),L)),6.);
 }else if(materialId==4){
   vec2 p=vec2(uv.x*2.85,uv.y*5.6)+.23*sin(uv.yx*11.);
   vec4 cell=voronoi(p);
   float gap=cell.y-cell.x,crack=1.-smoothstep(.002,.016+fwidth(gap)*.43,gap);
   vec3 clay=mix(vec3(.07,.29,.199),vec3(.57,.88,.73),.48+.28*sin(uv.x*5.+uv.y*6.)+.18*cell.x);
   col=clay*(.33+.71*nl)+(.059+.36*edge)*studio(reflect(-V,n),.23)+.54*spec(n,.26);
   col=mix(col,vec3(.035,.135,.109),.74*crack);
 }else if(materialId==5){
   vec3 flatN=normalize(cross(dFdx(P),dFdy(P)));
   if(flatN.z<0.)flatN=-flatN;
   n=flatN;
   vec3 r=reflect(-V,n),light=studio(r,.028);
   vec2 at=gl_FragCoord.xy/extent,offset=.071*n.xy*(.8+n.z);
   vec3 trans=vec3(texture(interior,at+offset*1.11).r,texture(interior,at+offset).g,texture(interior,at+offset*.89).b);
   if(hidden==2)trans=vec3(.98,.94,.97);
   vec3 gem=vec3(.327,.076,.65);
   float scatter=pow(.5+.5*cos(8.1*r.x-7.1*r.y+4.3*r.z),4.);
   col=mix(gem*.04+trans*trans*gem*(.24+scatter*1.34),light*vec3(.65,.45,.91),.06+.63*fres(n))+.76*spec(n,.18);
   col+=.085*scatter*light;
   col+=.034*spectrum(dot(r,vec3(8.,-2.,9.)));
 }else if(materialId==6){
   col=metal(n,mix(vec3(.96,.52,.085),vec3(.69,.30,.035),step(0.,id)),.24);
 }else if(materialId==7){
   float pile=pow(1.-sat(n.z),1.7);
   float noise=rnd(floor(gl_FragCoord.xy));
   vec2 p=vec2(uv.x*18.,uv.y*18.);
   float star=step(.93,rnd(floor(p)))*g(length(fract(p)-.5)*14.);
   col=vec3(.001,.003,.054)*(.29+nl)+vec3(.09,.165,.6)*pile*(.51+.66*noise)+
    vec3(.12,.28,.62)*pow(nl,6.)*.38+vec3(1.,.88,.58)*star*1.85;
 }else if(materialId==8){
   vec3 lacquer=mix(vec3(.057,.0003,.002),vec3(.92,.012,.004),nl*nl);
   col=lacquer+studio(reflect(-V,n),.048)*(.062+.52*edge)+spec(n,.17);
   col+=vec3(.19,.012,.004)*g((uv.y-.56)*4.);
 }else if(materialId==9){
   col=metal(n,vec3(.23,.46,.26),.23);
 }else if(materialId==12){
   // Silk enamel across the complex sheets. Filter the fine parameter
   // net in screen space, including at nearly edge-on folds.
   vec3 dye=mix(vec3(.008,.023,.176),vec3(.01,.5,.53),smoothstep(.06,.34,id));
   dye=mix(dye,vec3(1.06,.61,.182),smoothstep(.34,.60,id));
   dye=mix(dye,vec3(.93,.068,.018),smoothstep(.57,.95,id));
   vec2 q=uv*vec2(9.,9.),w=max(fwidth(q),vec2(.001));
   vec2 a=abs(fract(q+.5)-.5)/w;
   vec2 line=(1.-smoothstep(.07,1.05,a))*(1.-smoothstep(.22,.67,w));
   vec3 r=reflect(-V,n);
   float sheen=pow(max(0.,1.-n.z),3.);
   float lit=.21+.74*nl+.43*n.z+.16*sat(-n.y);
   col=dye*lit+.067*studio(r,.37)+.39*spec(n,.40)+sheen*vec3(.21,.3,.34);
   col*=1.-.37*max(line.x,line.y);
   col+=vec3(1.,.74,.4)*(1.-smoothstep(.25,1.85,(1.-abs(uv.y))/max(.00001,fwidth(uv.y))));
   col*=.42+.8*smoothstep(-1.35,1.53,P.z);
 }else if(materialId==10){
   vec4 dent=voronoi(vec2(uv.x*7.2,uv.y*12.));
   vec3 a=normalize(T),b=normalize(cross(n,a));
   vec3 q=normalize(n+.49*(dent.z*a+dent.w*b)*smoothstep(.0,.09,dent.y-dent.x));
   col=metal(q,vec3(.93,.447,.352),.30);
 }else{
   vec3 hue=spectrum(id*.053+uv.y*1.7+.52*cos(time*.38)+2.1);
   float pulse=pow(.5+.5*cos(uv.y*4.+id*.28-time*2.),11.);
   col=mix(vec3(.09,.015,.28),hue*hue,.85)*(.27+nl+2.*pulse)+.55*spec(n,.29)+pulse*.38;
 }
 if(role!=4&&role!=5)col*=.59+.39*smoothstep(-1.5,.9,P.z);
 vec3 display=pow(max(vec3(.0),1.-exp(-1.52*col)),vec3(1./2.2));
 pixel=vec4(display,1.);
}
`;
const tau=Math.PI*2;
function mesh(scene){
 const {material:d,point}=scene,data=[],faces=[],markers=[];
 function vertex(t,r,angle,rad,role,slope,id,offset){
  // Positions and both tangents are affine in the projection parameter.
  // Differentiate once, before upload, including for the nonlinear charts.
  if(angle===0||!record){
    const eps=.00008,dt=scene.openLine?[Math.max(0,t-eps),Math.min(tau,t+eps)]:[t-eps,t+eps];
    const dr=[Math.max(-1,r-eps),Math.min(1,r+eps)];
    const diff=(a,b,d)=>a.map((v,j)=>(v-b[j])/d);
    record=[...point(t,r),
      ...diff(point(dt[1],r),point(dt[0],r),dt[1]-dt[0]),
      ...diff(point(t,dr[1]),point(t,dr[0]),dr[1]-dr[0])];
  }
  data.push(...record,t,r,angle,rad,role,slope,id,offset);
 }
 let record=null;
 function grid(M,N,point){
  const first=data.length/26;
  for(let j=0;j<=M;j++)for(let k=0;k<=N;k++){
   point(j/M,k/N);
   if(j&&k){
    const i=first+j*(N+1)+k;
    faces.push(i-N-2,i-N-1,i,i,i-1,i-N-2);
   }
  }
 }
 function ring(r,rad,id=0,role=2){
  grid(role===4?180:144,role===4?12:7,(u,v)=>vertex(tau*u,r,tau*v,rad,role,0,id,0));
 }
 function warp(count,steps,rad,slope=0){
  for(let i=0;i<count;i++)grid(steps,8,(u,v)=>{
   const r=2*u-1,theta=i*tau/count+slope*r;
   const sign=slope?Math.sign(slope):1;
   vertex(theta,r,tau*v,rad,1,slope,sign*(i+1),sign);
  });
 }
 if(d===2){
  warp(48,12,.0115);
  for(let i=-5;i<=5;i++)if(i)ring(i/5,Math.abs(i)===5?.018:.006,i);
 }else if(d===6){
  warp(36,82,.010,.96);warp(36,82,.010,-.96);
  ring(-1,.019);ring(1,.019);
 }else if(d===9){
  warp(44,34,.0036);for(let j=-8;j<=8;j++)if(j)ring(j/8,.0035);
 }else if(d===11){
  warp(162,52,.0057);ring(1,.009);ring(-1,.009);
 }else{
  grid(d===5?44:192,d===5?10:64,(u,v)=>vertex(u*tau,v*2-1,0,0,0,0,0,0));
 }
 const body=faces.length;
 ring(0,.018,0,4);
 if(scene.cross)grid(96,12,(u,v)=>vertex(Math.PI,2*u-1,tau*v,.018,4,1,0,0));
 const end=faces.length;
 if(d===9)for(let i=0;i<44;i++)for(let j=-8;j<=8;j++)if(j){
   markers.push(data.length/26);vertex(tau*i/44,j/8,0,.039,3,0,i*21+j,0);
 }
 if(!scene.openLine||scene.cross){markers.push(data.length/26);vertex(0,0,0,.056,5,0,0,0);}
 return {data:new Float32Array(data),indices:new Uint32Array(faces.concat(markers)),body,end,count:markers.length};
}
window.createResolutionGL=canvas=>{
 const gl=canvas.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:false,preserveDrawingBuffer:true});
 if(!gl)return null;
 const program=gl.createProgram();
 for(const [kind,text] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]]){
  const shader=gl.createShader(kind);
  gl.shaderSource(shader,text);gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(shader));
  gl.attachShader(program,shader);gl.deleteShader(shader);
 }
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 const uniforms=Object.fromEntries(['camera','frame','open','materialId','lineCentre','time','hidden','interior','extent'].map(name=>[name,gl.getUniformLocation(program,name)]));
 const vbo=gl.createBuffer(),ebo=gl.createBuffer(),vao=gl.createVertexArray();
 gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ebo);
 for(const [idx,count,offset] of [[0,3,0],[1,3,3],[2,3,6],[3,3,9],[4,3,12],[5,3,15],[6,4,18],[7,4,22]]){
  gl.enableVertexAttribArray(idx);gl.vertexAttribPointer(idx,count,gl.FLOAT,false,104,offset*4);
 }
 gl.enable(gl.DEPTH_TEST);
 const under=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,under);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
 gl.uniform1i(uniforms.interior,0);
 let active,geometry;
 function render(scene,h,yaw,pitch,clock){
  if(gl.isContextLost())return;
  if(active!==scene){
   active=scene;geometry=scene.mesh||mesh(scene);
   gl.bufferData(gl.ARRAY_BUFFER,geometry.data,gl.STATIC_DRAW);
   gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,geometry.indices,gl.STATIC_DRAW);
  }
  const {body,end,count}=geometry,{material:d,bounds}=scene;
  const w=canvas.width,H=canvas.height,ca=Math.cos(yaw),sa=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
  let rx=.1,ry=.1;
  for(const [x,y,z,dx,dy,dz] of bounds){
   const X=x+h*dx,Y=y+h*dy,Z=z+h*dz;
   rx=Math.max(rx,Math.abs(X*ca-Y*sa));
   ry=Math.max(ry,Math.abs((X*sa+Y*ca)*sp-Z*cp));
  }
  const S=Math.min(.475*w/(rx+.055),.472*H/(ry+.055));
  gl.viewport(0,0,w,H);gl.uniform2f(uniforms.extent,w,H);
  gl.uniformMatrix3fv(uniforms.camera,false,[ca,-sa*sp,sa*cp,-sa,-ca*sp,ca*cp,0,cp,sp]);
  gl.uniform3f(uniforms.frame,2*S/w,2*S/H,S);
  gl.uniform1f(uniforms.open,h);
  const node=!(scene.openLine&&!scene.cross);
  gl.uniform1i(uniforms.lineCentre,Number(!node));
  gl.uniform1i(uniforms.materialId,d);gl.uniform1f(uniforms.time,clock);
  // For the crystal pass, capture the far faces once for chromatic refraction.
  if(d===5){
   gl.depthFunc(gl.GREATER);gl.clearDepth(0);
   gl.clearColor(.98,.967,.94,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.uniform1i(uniforms.hidden,2);
   gl.drawElements(gl.TRIANGLES,body,gl.UNSIGNED_INT,0);
   gl.copyTexImage2D(gl.TEXTURE_2D,0,gl.RGBA,0,0,w,H,0);
  }
  gl.depthFunc(gl.LEQUAL);gl.clearDepth(1);
  gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniform1i(uniforms.hidden,0);
  gl.drawElements(gl.TRIANGLES,body,gl.UNSIGNED_INT,0);
  if(count>Number(node))gl.drawElements(gl.POINTS,count-Number(node),gl.UNSIGNED_INT,end*4);
  if(node&&h<.18){
   gl.depthFunc(gl.ALWAYS);
   gl.drawElements(gl.POINTS,1,gl.UNSIGNED_INT,(end+count-1)*4);
   gl.depthFunc(gl.LEQUAL);
  }
  if(end>body&&(h>.012||!node)){
   // Compare with the surface depth before drawing the ring itself:
   // its back wall must never stipple the visible front.
   gl.depthFunc(gl.GREATER);gl.depthMask(false);gl.uniform1i(uniforms.hidden,1);
   gl.drawElements(gl.TRIANGLES,end-body,gl.UNSIGNED_INT,body*4);
   gl.depthMask(true);gl.depthFunc(gl.LEQUAL);gl.uniform1i(uniforms.hidden,0);
   gl.drawElements(gl.TRIANGLES,end-body,gl.UNSIGNED_INT,body*4);
  }
 }
 return {render,dispose(){
  gl.deleteTexture(under);gl.deleteBuffer(vbo);gl.deleteBuffer(ebo);
  gl.deleteVertexArray(vao);gl.deleteProgram(program);
 }};
};
})();
