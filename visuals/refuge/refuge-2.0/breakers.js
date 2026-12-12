import * as T from 'three';
// Mirrored view, NDC projected in the fragment shader. The viewer updates this at half rate.
export const skySample=`
uniform sampler2D clouds,late;
uniform float sundown,day;
uniform vec3 sun;
const float PI=3.14159265;
vec3 vault(vec3 d){
 float u=.603+(atan(d.z,d.x)-atan(sun.z,sun.x))*.15915494;
 float v=.509+asin(clamp(d.y,0.,1.))*.31831;
 vec3 g=texture2D(clouds,vec2(u,v)).rgb;
 vec3 b=texture2D(late,vec2(u,v)).rgb;
 float light=pow(max(dot(d,sun),0.),5.);
 vec3 r=mix(g*vec3(.46,.62,.78),b*vec3(.94,.73,.81),sundown);
 r+=light*vec3(.32,.117,.051)+vec3(1.,.52,.22)*pow(max(0.,dot(d,sun)),330.)*.34;
 r+=vec3(9.,5.,2.5)*smoothstep(.999928,.999961,dot(d,sun));
 return r*mix(vec3(.035,.057,.135),vec3(1.),day);
}`;
const waveCode=`
uniform float tick,level,power,quality;
uniform vec2 breeze;
uniform sampler2D bottomMap;
varying vec3 point;
varying vec3 slope;
vec2 bottom(vec2 p){return texture2D(bottomMap,(p+vec2(208.,332.))/512.).rg;}
vec3 train(vec2 p,vec2 d,float k,float a,float t) {
 float theta=k*dot(p,d)-sqrt(9.81*k)*t;
 return a*vec3(cos(theta)*k*d,sin(theta));
}
`;
const vs=waveCode+`
uniform vec3 eye;
void main(){
 vec2 uvp=position.xy;
 float r=length(uvp),size=length(eye.y)*1.2+33.;
 vec2 p=eye.xz+uvp*(size+133.*r*r+6550.*pow(r,13.));
 vec2 q=bottom(p);
 float bed=(q.x*255.-128.)/9.;
 float shore=smoothstep(-8.,0.,bed-level);
 float shoal=1.-smoothstep(-2.,1.4,bed-level);
 float dist=length(p-eye.xz),lod=1.-smoothstep(48.,190.,dist);
 float t=tick;
 vec2 wind=normalize(breeze+vec2(-.12,-1.7));
 vec3 sea=train(p,vec2(.43,-.903),.201,.32,t)
  +train(p,vec2(-.34,-.94),.32,.16,t)
  +train(p,wind,.63,.132,t)
  +train(p,vec2(.796,-.605),.92,.092,t)
  +train(p,vec2(-.718,-.696),1.35,.063,t);
 sea+=lod*(train(p,vec2(-.14,-.99),1.64,.049,t)+train(p,vec2(.271,-.963),2.9,.039,t));
 float amps=power*mix(.54,1.18,shore)*(.25+.75*shoal);
 slope=sea*amps;
 point=vec3(p.x,level+slope.z,p.y);
 gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(point,1.);
}`;
const fs=waveCode+skySample+`
uniform vec3 eye;
uniform sampler2D ripples,mirror,grain;
uniform mat4 projection;
uniform float hasMirror,showGrid,glitter;
vec2 chop(vec2 u){return texture2D(ripples,u).xy*2.-1.;}
float noise(vec2 uv){return texture2D(grain,uv).r;}
void main(){
 vec3 V=eye-point;float dist=length(V);V/=dist;
 vec2 p=point.xz,b=bottom(p);
 float bed=(b.x*255.-128.)/9.;
 float depth=level-bed;
 float t=tick,nearby=1.-smoothstep(105.,460.,dist);
 vec2 off=vec2(.013,-.027)*t;
 vec2 perturb=chop(p*.037-off*.75)+chop(p.yx*.067+off*.5).yx;
 perturb+=.66*chop(p*.141-off*1.24+perturb*.018);
 if(quality>.4)perturb+=.38*chop(p.yx*.31+off*.86);
 vec2 normal=-slope.xy+perturb*(.25+.09*nearby)*clamp(power,.08,1.5);
 normal*=mix(.36,1.,1.-smoothstep(90.,900.,dist));
 vec3 N=normalize(vec3(normal.x,1.,normal.y));
 vec3 R=reflect(-V,N);R.y=abs(R.y);
 vec3 sky=vault(R);
 if(hasMirror>.5){
  vec4 clip=projection*vec4(p.x,level,p.y,1.);
  vec2 uv=.5+.5*clip.xy/clip.w;
  uv+=vec2(normal.x*.034,normal.y*.065)*clamp(58./dist,.37,1.);
  float valid=smoothstep(.0,.06,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)));
  sky=mix(sky,texture2D(mirror,uv).rgb,valid*step(0.,clip.w)*.94);
 }
 float facing=max(dot(V,N),0.);
 float F=.035+.8*pow(1.-facing,4.);
 float shallow=1.-smoothstep(.0,13.,depth);
 vec3 water=mix(vec3(.007,.046,.074),vec3(.019,.145,.153),shallow);
 float haze=1.-exp(-.0015*dist);
 water*=mix(.076,1.,day)*(.74+.43*normal.y+.46*slope.z);
 vec3 col=mix(water,sky*vec3(.78,.88,1.01),F*.62+.115);
 float sunDot=max(dot(R,sun),.0);
 col+=vec3(1.,.63,.34)*glitter*(3.4*pow(sunDot,410.)+25.*pow(sunDot,2900.));
 // As the train shoals, crests curl and spread. Delayed aeration survives in rock wakes.
 vec2 st=p+vec2(-.38,.82)*t;
 float eddy=noise(p*.016+perturb*.0012+off*.15);
 float f=noise(st*.057+perturb*.014+eddy*.12);
 float g=noise(p*.153+perturb*.019+f*.051-off*.38);
 float streak=sin(depth*1.67+t*1.43+eddy*6.+point.x*.21+f*1.9);
 float curl=(.38+.38*streak+.52*slope.z+.24*eddy)*(1.-smoothstep(1.,11.5,depth));
 float wake=b.g*1.5;
 float whitecap=smoothstep(.34,.72,slope.z-power*normal.y*.23)*.56;
 float amount=max(whitecap,max(wake,.37*(1.-smoothstep(-.6,1.,depth))+curl));
 float aerated=amount+f*.98+g*.58+perturb.x*.17;
 float foam=smoothstep(1.22,1.65,aerated)*smoothstep(.21,.71,f+g*.36);
 col=mix(col,vec3(.63,.80,.94)*(.49+.65*g)*mix(.085,1.,day),foam*nearby*.94*min(1.,power*1.3));
 col=mix(col,vault(normalize(vec3(-V.x,.024,-V.z)))*.87,haze);
 if(showGrid>.5){
  vec2 d=abs(fract(p/250.-.5)-.5)/max(fwidth(p/250.),vec2(.000001));
  col=mix(col,vec3(.76,.83,.79),.68*(1.-min(1.,min(d.x,d.y))));
 }
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
export function breakwater(root,assets,bottom,uniforms,lite){
 let seed=52;
 const random=Float32Array.from({length:512*512},()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296-.5});
 const bytes=new Uint8Array(512*512);
 for(let j=0;j<512;j++)for(let i=0;i<512;i++){
  let sum=.5;
  for(let k=8,amp=.49;k<=512;k*=2,amp*=.78){
   const x=i*k/512,y=j*k/512,ix=x|0,iy=y|0,dx=x-ix,dy=y-iy;
   const a=iy*k,b=(iy+1)%k*k,m=(ix+1)%k;
   sum+=amp*((1-dy)*((1-dx)*random[a+ix]+dx*random[a+m])+dy*((1-dx)*random[b+ix]+dx*random[b+m]));
  }
  bytes[j*512+i]=Math.min(255,Math.max(0,sum*255));
 }
 const grain=new T.DataTexture(bytes,512,512,T.RedFormat);
 grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.magFilter=grain.minFilter=T.LinearFilter;grain.needsUpdate=true;
 Object.assign(uniforms,{bottomMap:{value:bottom},grain:{value:grain},ripples:{value:assets.ripples},hasMirror:{value:0},mirror:{value:null},projection:{value:new T.Matrix4()},showGrid:{value:0}});
 const material=new T.ShaderMaterial({uniforms,vertexShader:vs,fragmentShader:fs,side:T.DoubleSide});
 const n=lite?126:246;
 const sea=new T.Mesh(new T.PlaneGeometry(2,2,n,n),material);sea.frustumCulled=false;sea.name='Cape swell';root.add(sea);
 return sea;
}
