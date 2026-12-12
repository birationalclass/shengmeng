import * as T from 'three';
const {abs,sin,cos,floor,sqrt,min,max}=Math;
function s(a,b,x){x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)}
function blend(a,b,x){return a+(b-a)*x}
let seed=42835;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const field=Float32Array.from({length:256*256},()=>2*rand()-1);
function noise(x,y){
 const i=floor(x),j=floor(y),r=(j&255)*256,q=((j+1)&255)*256,k=i&255,l=(i+1)&255;
 const u=s(0,1,x-i);
 return blend(blend(field[r+k],field[r+l],u),blend(field[q+k],field[q+l],u),s(0,1,y-j));
}
function fb(x,z){
 return noise(x,z)+.53*noise(z*2.03+45,x*2.03-10)+.23*noise(x*4.1-36,z*4.1)+.12*noise(z*9,x*9+159);
}
// A folded promontory, two wave-cut terraces, and an eroded horseshoe of offshore islands.
// All distances are in metres. The same bottom drives navigation, the mesh and the swash.
export const origin=[-370,-.91924,-125];
const islands=[[-274,-186,121,86,43],[332,-408,284,129,72],[-39,-503,224,100,95],[-627,-276,204,187,93],[-720,475,336,205,135],[650,680,284,227,104],[1240,82,363,220,76],[345,-1121,880,325,118],[-1160,-950,666,368,130],[-261,1410,735,317,125]];
function island(x,z,[cx,cz,a,b,h]){
 const dx=(x-cx)/a,dz=(z-cz)/b;
 const r=dx*dx+dz*dz;
 if(r>1.75)return -15;
 const d=1-sqrt(r)+.24*fb(dx*2.2+10,dz*2.3);
 return max(-15,min(d*1.72, .79+.5*fb(dx*2-21,dz*2+8)-r*.49)*h+min(0,d)*40)*(1.-s(1.1,1.6,r))-15*s(1.1,1.6,r);
}
function cape(x,z){
 if(x< -177||x>193||z>70||z< -226)return -14;
 const n=fb(x*.047,z*.048), f=fb(x*.013-4,z*.012);
 const edge=min( 5+12*s(49,106,x)+11*sin((x-48)*.066)*s(54,86,abs(x))+7*n+f*3-z,
  (1-sqrt(((x-8)/169)**2+((z+77)/123)**2))*138+12*f+6*n);
 const shelf=s(57,90,x)*s(-53,-10,z);
 let h=min(edge*.39,2+max(0,-z)*.48+2*f)+s(-3,22,edge)*shelf*(9+2*n);
 h+=s(1,32,edge)*(2*n+1.6*f+1.5*noise(.3*x,.33*z));
 h=blend(h,23+10*f+4*n+sin(x*.077+z*.016)*4,s(21,71,edge));
 h=blend(h,1.61,s(63,52,abs(x))*s(25,13,abs(z+13)));
 h=blend(h,12.88,s(37,24,abs(x-108))*s(27,16.5,abs(z+13.5)));
 if(abs(x)<62 && z>-12 && z<16)h=blend(h,min(h,1.16-.17*max(0,z)),s(62,55,abs(x))*s(-12,0,z)*s(16,7,z));
 return max(-14,h);
}
export function height(x,z){
 let h=cape(x,z);
 for(const b of islands)if(abs(x-b[0])<b[2]*1.33 && abs(z-b[1])<b[3]*1.33)h=max(h,island(x,z,b));
 return h;
}
function geology(assets,tide){
 const mat=new T.MeshStandardMaterial({roughness:.85});
 mat.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{rock:{value:assets.stone},rockN:{value:assets.bump},moss:{value:assets.moss},tide});
  shader.vertexShader='varying vec3 pLand,nLand;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   vec4 pt=vec4(position,1.);
   #ifdef USE_INSTANCING
   pt=instanceMatrix*pt;
   #endif
   pLand=pt.xyz;
   nLand=inverseTransformDirection(transformedNormal,viewMatrix);`);
  shader.fragmentShader='uniform sampler2D rock,rockN,moss;uniform float tide; varying vec3 pLand,nLand;\n'+shader.fragmentShader
   .replace('#include <map_fragment>',`
    vec3 Nl=normalize(nLand);vec3 wt=pow(abs(Nl),vec3(5.));wt/=dot(wt,vec3(1.));
    vec3 P=pLand*.148;
    vec2 a=P.zy+P.yy*vec2(.12,.17),b=P.xz,c=P.xy+vec2(0.,P.x*.41);
    vec3 strata=texture2D(rock,a).rgb*wt.x+texture2D(rock,b).rgb*wt.y+texture2D(rock,c).rgb*wt.z;
    vec3 herbs=texture2D(moss,b*.55).rgb;
    float mist=texture2D(moss,b*.12).g;
    float soil=smoothstep(.46,.86,Nl.y+mist*.72)*smoothstep(1.7,5.,pLand.y+mist*6.);
    #ifdef USE_INSTANCING
     soil*=.12;
    #endif
    float wet=1.-smoothstep(.12,1.72,pLand.y-tide+mist);
    float sand=(1.-smoothstep(.5,2.3,pLand.y))*smoothstep(.89,1.,Nl.y);
    #ifdef USE_INSTANCING
     sand=0.;
    #endif
    strata=mix(strata*vec3(.59,.66,.84),strata*1.17+vec3(.18,.118,.071),sand);
    diffuseColor.rgb*=mix(strata,herbs*vec3(.28,.53,.36)+vec3(.012,.029,.018),soil)*(.65+mist*1.6)*mix(1.,.44,wet);
   `).replace('#include <normal_fragment_maps>',`
    vec2 Sx=texture2D(rockN,a).rg-.5,Sy=texture2D(rockN,b).rg-.5,Sz=texture2D(rockN,c).rg-.5;
    normal=normalize(normal+mat3(viewMatrix)*(vec3(0,Sx.y,Sx.x)*wt.x+vec3(Sy.x,0,Sy.y)*wt.y+vec3(Sz,0)*wt.z)*1.5);
   `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor-=wet*.48;');
 };
 return mat;
}
function tile(group,x,z,w,h,n,m,fun,mat){
 const g=new T.PlaneGeometry(w,h,n,m).rotateX(-Math.PI/2).translate(x,0,z);
 const pos=g.attributes.position;
 for(let i=0;i<pos.count;i++)pos.setY(i,fun(pos.getX(i),pos.getZ(i)));
 g.computeVertexNormals();const mesh=new T.Mesh(g,mat); mesh.receiveShadow=true;mesh.castShadow=true;group.add(mesh);
}
export function headland(group,assets,tide,lite=false){
 seed=1246;
 const mat=geology(assets,tide),hills=new T.Group();group.add(hills);
 tile(hills,8,-78,374,296,lite?198:354,lite?152:265,cape,mat);
 for(const b of islands){
  const [x,z,w,h]=b;
  tile(group,x,z,w*2.7,h*2.7,lite?43:68,lite?32:53,(x,z)=>island(x,z,b),mat);
 }
 const rocks=[],trees=[],foam=[];
 for(let i=0;i<1190;i++){
  const k=i%6, x=-147+rand()*307, z=k<3?rand()*35-4:rand()*102-65;
  if((abs(x)<54&&z<6&&z>-28)||(abs(x-108)<26&&z<4&&z>-32))continue;
  const y=cape(x,z);
  if(y< -7||y>21)continue;
  const scale=(.21+rand()**3*(x>53?6.8:2.76))*(y<-2?.88:1);
  const sy=scale*(.49+.8*rand());
  let cy=y-sy*.32;
  if(z<6+scale*1.6 && abs(x)<53+scale*2.2)cy=min(cy,1.37-1.7*sy);
  if(z<4+scale*1.65 && x>83-scale*2.2 && x<134+scale*2.2)cy=min(cy,12.52-1.7*sy);
  if(cy+sy<-1.5)continue;
  rocks.push([x,cy,z,scale*(1+rand()*.59),sy,scale,rand()*6]);
  if(cy+sy>-.4&&cy-sy<1.7)foam.push([x,z,scale]);
 }
 for(let i=0;i<16;i++){
  const x=-92+rand()*239,z=15+rand()*20;
  if(abs(x-18)<32||rand()>.54)continue;
  for(let j=0;j<9;j++){
   const u=x+(rand()-.5)*10,v=z+(rand()-.5)*7,r=rand()**2*2.21+.65;
   rocks.push([u,-1.53,v,r*1.46,r,r,rand()*3]);foam.push([u,v,r*.86]);
  }
 }
 const temp=new T.Object3D();
 for(let k=0;k<4;k++){
  const data=rocks.filter((_,i)=>i%4===k);const geo=new T.IcosahedronGeometry(1,lite?0:1);
  const a=geo.attributes.position;
  for(let j=0;j<a.count;j++){
   const u=a.getX(j),v=a.getY(j),w=a.getZ(j);
   const r=1+.21*noise(u*2+k*3,v*3+w)+.14*noise(v*4,w*3);
   a.setXYZ(j,u*r+v*.31,min(.85,v*r-u*.18),w*r);
  }
  geo.computeVertexNormals();
  const inst=new T.InstancedMesh(geo,mat,data.length);
  data.forEach(([x,y,z,w,h,d,r],i)=>{
   temp.position.set(x,y,z);temp.scale.set(w,h,d);temp.rotation.set(.18,r,.33*sin(x));temp.updateMatrix();inst.setMatrixAt(i,temp.matrix);
   inst.setColorAt(i,new T.Color().setScalar(.47+.82*rand()));
  });inst.castShadow=true;inst.receiveShadow=true;hills.add(inst);
 }
 for(let i=0;i<4100;i++){
  const x=rand()*346-156,z=10-rand()*198,y=cape(x,z);
  if(y<3||Math.abs(cape(x+2,z)-y)>2.1||(abs(x)<56&&z>-32)||(abs(x-108)<28&&z>-38)||rand()<.23*fb(x/20,z/17)+.17)continue;
  trees.push([x,y-.5,z,4.4+rand()**2*9,rand()*3.14]);
 }
 const pine=new T.MeshLambertMaterial({map:assets.fir,alphaTest:.32,side:T.DoubleSide});
 const conifers=new T.InstancedMesh(new T.PlaneGeometry(.56,1).translate(0,.44,0),pine,trees.length*2);
 trees.forEach(([x,y,z,h,r],i)=>{
  const shade=new T.Color(.84,.92,.78).multiplyScalar(.59+rand()*1.29);
  for(let j=0;j<2;j++){
   temp.rotation.set(0,r+j*Math.PI*.5,0);temp.position.set(x,y,z);temp.scale.set(h,h,h);temp.updateMatrix();
   conifers.setMatrixAt(i*2+j,temp.matrix);conifers.setColorAt(i*2+j,shade);
  }
 });
 conifers.receiveShadow=conifers.castShadow=true;hills.add(conifers);
 // Linear bathymetric atlas. Red = signed seabed height, green = obstacle / turbulent wake.
 const size=512, bytes=new Uint8Array(size*size*4);
 for(let j=0;j<size;j++)for(let i=0;i<size;i++){
  const p=(j*size+i)*4, h=cape(i-207.5,j-331.5);
  bytes[p]=min(255,max(0,roundHeight(h)));bytes[p+3]=255;
 }
 function roundHeight(h){return Math.round(128+h*9)}
 for(const [x,z,r] of foam){
  const m=r*1.53+1.1;
  for(let j=floor(z+331.5-m);j<=z+331.5+m;j++)for(let i=floor(x+207.5-m);i<=x+207.5+m;i++){
   const p=(j*size+i)*4+1;bytes[p]=max(bytes[p],255*s(m,0,Math.hypot(x+207.5-i,z+331.5-j)));
  }
 }
 const map=new T.DataTexture(bytes,size,size);map.magFilter=map.minFilter=T.LinearFilter;map.needsUpdate=true;
 return {map,hills};
}
