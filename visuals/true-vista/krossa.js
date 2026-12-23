export default function prefab(T){const module={exports:{}},require=()=>T;
var Ze=Object.create;var Rt=Object.defineProperty;var Ye=Object.getOwnPropertyDescriptor;var Ke=Object.getOwnPropertyNames;var $e=Object.getPrototypeOf,Je=Object.prototype.hasOwnProperty;var Qe=(t,a)=>{for(var p in a)Rt(t,p,{get:a[p],enumerable:!0})},ae=(t,a,p,o)=>{if(a&&typeof a=="object"||typeof a=="function")for(let g of Ke(a))!Je.call(t,g)&&g!==p&&Rt(t,g,{get:()=>a[g],enumerable:!(o=Ye(a,g))||o.enumerable});return t};var vt=(t,a,p)=>(p=t!=null?Ze($e(t)):{},ae(a||!t||!t.__esModule?Rt(p,"default",{value:t,enumerable:!0}):p,t)),to=t=>ae(Rt({},"__esModule",{value:!0}),t);var qo={};Qe(qo,{krossa:()=>No});module.exports=to(qo);var Q=vt(require("three"));var ne=`
const float WATER_OPTICS_PI = 3.14159265359;
const float WATER_OPTICS_IOR_RATIO = 1.0 / 1.333;

vec3 waterOpticalAbsorption(float clarity) {
  return mix(vec3(0.68, 0.64, 1.23), vec3(0.68, 0.115, 0.090),
    smoothstep(0.0, 1.0, clarity));
}

vec3 waterOpticalScattering(float clarity) {
  return mix(vec3(0.40, 0.40, 0.105), vec3(0.038, 0.095, 0.145),
    smoothstep(0.0, 1.0, clarity));
}

// Depth is a distance along the refracted ray, in metres.
vec3 waterTransmittance(float depth, float clarity) {
  vec3 extinction = waterOpticalAbsorption(clarity) + waterOpticalScattering(clarity);
  return exp(-extinction * max(depth, 0.0));
}

float waterOpticalFresnel(float cosine) {
  float complement = 1.0 - clamp(cosine, 0.0, 1.0);
  float square = complement * complement;
  return 0.02037 + 0.97963 * square * square * complement;
}

float waterOpticalHG(float cosine, float anisotropy, float angularSpread) {
  float narrowness = 1.0 - anisotropy;
  float denominator = narrowness * narrowness
    + 2.0 * anisotropy * (1.0 - clamp(cosine, -1.0, 1.0)) + angularSpread;
  float reciprocalRoot = inversesqrt(denominator);
  return (1.0 - anisotropy * anisotropy) * reciprocalRoot / denominator;
}

vec3 waterOpticalPhase(float cosine, float spread) {
  float forwardPhase = waterOpticalHG(cosine, 0.8, spread);
  vec3 rayleigh = vec3(0.31, 0.59, 1.0) * (0.75 * (1.0 + cosine * cosine));
  return mix(vec3(forwardPhase), rayleigh, 0.05);
}

float waterOpticalGGX(vec3 N, vec3 V, vec3 L, float roughness) {
  float normalView = dot(N, V);
  float normalLight = dot(N, L);
  if (normalLight <= 0.0 || normalView <= 0.0) return 0.0;

  vec3 H = normalize(V + L);
  float normalHalf = max(dot(N, H), 0.0);
  // Minimum width represents the finite sun disc and keeps a moving highlight stable.
  float alpha = max(0.025, roughness * roughness);
  float alpha2 = alpha * alpha;
  float ggxDenominator = 1.0 + (alpha2 - 1.0) * normalHalf * normalHalf;
  float distribution = alpha2 / (WATER_OPTICS_PI * ggxDenominator * ggxDenominator);
  float masking = normalLight * sqrt(mix(alpha2, 1.0, normalView * normalView))
    + normalView * sqrt(mix(alpha2, 1.0, normalLight * normalLight));
  float irradiance = distribution * normalLight * waterOpticalFresnel(dot(V, H))
    / max(2.0 * masking, 0.0001);
  return irradiance / (1.0 + irradiance * 0.14);
}

vec3 waterVolumeScattering(float depth, float entryPath, float phaseCosine,
  vec3 extinction, vec3 albedo, vec3 lightRadiance, vec3 ambientRadiance) {
  vec3 phase = waterOpticalPhase(phaseCosine, 0.028);
  vec3 scattering = vec3(0.0);
  vec3 viewTransmittance = vec3(1.0);

  // Integrate six exponential intervals from the surface toward the bed.
  // Each interval integrates extinction on the view segment exactly.
  float boundaryFactor = 1.0;
  for (int i = 0; i < 6; ++i) {
    float begin = depth * (boundaryFactor - 1.0) / 7.0;
    boundaryFactor *= 1.41421356237;
    float end = depth * (boundaryFactor - 1.0) / 7.0;
    float sampleDistance = 0.5 * (begin + end);
    vec3 segmentTransmittance = exp(-extinction * (end - begin));
    vec3 lightTransmittance = exp(-extinction * (sampleDistance * entryPath));
    vec3 intervalPhase = mix(phase, vec3(1.0),
      clamp(vec3(1.0) - lightTransmittance * viewTransmittance, 0.16, 0.85));
    vec3 incident = lightRadiance * lightTransmittance * intervalPhase * 0.26
      + ambientRadiance;
    scattering += incident * albedo * (1.0 - segmentTransmittance) * viewTransmittance;
    viewTransmittance *= segmentTransmittance;
  }
  return scattering;
}

// N faces the air and V/L point toward the eye and main light. Backgrounds
// and light radiance are scene-linear, without this interface's Fresnel or
// extinction. Thickness is normalized: 0 at crest edges, 1 at full depth.
vec3 waterOptics(vec3 N, vec3 V, vec3 L, vec3 reflectedEnvironment,
  vec3 refractedEnvironment, float thickness, float depth, float foam,
  float clarity, float roughness, int viewMode, vec3 lightRadiance) {
  float normalLight = clamp(dot(N, L), -1.0, 1.0);
  float normalView = max(dot(N, V), 0.0);
  float entry = max(normalLight, 0.0);
  float exitReflectance = waterOpticalFresnel(normalView);
  float exitTransmission = 1.0 - exitReflectance;
  float rough = clamp(roughness, 0.025, 1.0);
  float path = clamp(depth, 0.0, 100.0);
  float crest = clamp(thickness, 0.0, 1.0);
  vec3 absorption = waterOpticalAbsorption(clarity);
  vec3 particles = waterOpticalScattering(clarity);
  vec3 extinction = absorption + particles;
  vec3 albedo = particles / extinction;

  vec3 reflection = reflectedEnvironment * exitReflectance
    + lightRadiance * waterOpticalGGX(N, V, L, rough);
  if (viewMode == 4) return reflection;
  vec3 bedTransmittance = exp(-extinction * path);
  vec3 refraction = refractedEnvironment * bedTransmittance * exitTransmission;
  if (viewMode == 5) return refraction;

  vec3 intoWater = refract(-V, N, WATER_OPTICS_IOR_RATIO);
  vec3 sunInWater = refract(-L, vec3(0.0, 1.0, 0.0), WATER_OPTICS_IOR_RATIO);
  float entryPath = max(-intoWater.y, 0.04) / max(-sunInWater.y, 0.25);
  float phaseCosine = clamp(dot(-L, V), -1.0, 1.0);
  vec3 skyFill = min(reflectedEnvironment, vec3(1.4)) * 0.14;
  vec3 volume = waterVolumeScattering(path, entryPath, phaseCosine,
    extinction, albedo, lightRadiance, skyFill);
  // The refracted bed also illuminates the nearby water column.
  volume += refractedEnvironment * bedTransmittance * particles * min(path, 7.0) * 0.22;
  vec3 volumePath = volume * (entry * (1.0 - waterOpticalFresnel(entry))) * exitTransmission;
  if (viewMode == 1) return volumePath;

  // Grazing and rear illumination scatter in the short water layer. Optical
  // depth blends the linear path with a curved continuation into deep water.
  float opticalDensity = dot(extinction, vec3(0.2126, 0.7152, 0.0722));
  float straightPath = 2.3 * crest;
  float curvedPath = straightPath * crest * (1.0 + 2.0 * opticalDensity);
  float layerPath = min(path, mix(straightPath, curvedPath,
    clamp(0.40 * straightPath * opticalDensity, 0.0, 1.0)));
  vec3 layerTransmittance = exp(-extinction * layerPath);
  float layerWeight = 1.0 - dot(layerTransmittance, vec3(0.2126, 0.7152, 0.0722));
  vec3 phase = waterOpticalPhase(phaseCosine, 0.035 + 0.04 * rough);
  vec3 layerRadiance = (lightRadiance * phase * 0.16 + skyFill) * albedo
    * (1.0 - layerTransmittance);
  vec3 thinPath = mix(volume, layerRadiance, layerWeight)
    * (1.0 - entry) * exitTransmission;
  if (viewMode == 2) return thinPath;

  // The strongest forward lobe is broadened by the finite emitter and
  // unresolved ripple normals so it can remain visible between raster samples.
  float backProjection = max(-normalLight, 0.0);
  float backPhase = waterOpticalHG(phaseCosine, 0.998, 0.003 + 0.012 * rough);
  float rearPath = min(path, crest * 1.7 / (0.35 + backProjection));
  vec3 backPath = lightRadiance * exp(-extinction * rearPath)
    * (0.30 * backPhase * backProjection * exitTransmission);
  if (viewMode == 3) return backPath;

  vec3 water = reflection + refraction + volumePath + thinPath + backPath;
  vec3 foamLight = vec3(0.71, 0.77, 0.72)
    * (vec3(0.23) + max(skyFill, vec3(0.03)) + lightRadiance * (0.20 + 0.19 * entry));
  return mix(water, foamLight, clamp(foam, 0.0, 1.0) * 0.82);
}

vec3 waterOptics(vec3 N, vec3 V, vec3 L, vec3 reflectedEnvironment,
  vec3 refractedEnvironment, float thickness, float depth, float foam,
  float clarity, float roughness, int viewMode) {
  return waterOptics(N, V, L, reflectedEnvironment, refractedEnvironment,
    thickness, depth, foam, clarity, roughness, viewMode, vec3(2.35, 2.20, 1.95));
}
`;var re=ne+`
vec3 bedCurvature(vec2 p, float t, vec4 k, vec4 x, vec4 z, vec4 slope, float foot){
  vec4 phase=k*(p.x*x+p.y*z)-sqrt(9.81*k)*t;
  vec4 s=cos(phase)*k*slope/(1.+.36*foot*foot*k*k);
  return vec3(dot(s,x*x),dot(s,z*z),dot(s,x*z));
}
float waterCaustic(vec2 bed,float time,float depthM,float footprintM){
  float visibility=smoothstep(.01,.25,depthM)*(1.-smoothstep(4.,16.,depthM))*(1.-smoothstep(.13,.9,footprintM));
  if(visibility<.001)return 0.;
  vec2 p=bed+.108*sin(bed.yx*.92+time*.72)+.069*sin(bed*1.86-time*1.06);
  vec3 h=bedCurvature(p,time,vec4(2.42,5.32,7.14,9.8),vec4(-.962,.197,.604,-.392),
                 vec4(.273,.980,.797,.920),vec4(.082,.077,.081,.062),footprintM);
  h+=bedCurvature(p+3.5,time,vec4(12.5,15.7,19.2,23.8),vec4(.947,-.678,.496,-.84),
                 vec4(.321,.735,.868,-.543),vec4(.044,.037,.024,.021),footprintM);
  h*=.245*min(depthM,4.);
  float J=abs((1.+h.x)*(1.+h.y)-h.z*h.z);
  float spread=.29+.41*footprintM;
  float lobe=inversesqrt(J*J+spread*spread);
  return visibility*clamp(lobe-1.03,-.67,2.14);
}
`;function eo(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function se(t){let p=eo(741021),o=new Float32Array(256*256),g=new Float32Array(256*256),i=new Uint8ClampedArray(256*256*4),h=b=>b*b*(3-2*b);for(let b=8;b<=128;b*=2){let y=Float32Array.from({length:b*b},()=>p()-.5);for(let l=0;l<o.length;l++){let e=l%256*b/256,n=(l>>8)*b/256,r=Math.floor(e),s=(r+1)%b,d=Math.floor(n)*b,m=(d+b)%y.length,u=h(e-r),c=h(n-Math.floor(n)),f=(y[d+r]*(1-u)+y[d+s]*u)*(1-c)+(y[m+r]*(1-u)+y[m+s]*u)*c;o[l]+=f*8/b,g[l]+=f*(b<32?.18:.56)}}for(let b=0;b<o.length;b++){let y=b&65280;i[4*b]=128+780*(o[y|b+1&255]-o[y|b-1&255]),i[4*b+1]=128+780*(o[b+256&65535]-o[b-256&65535]),i[4*b+2]=128+225*o[b],i[4*b+3]=128+208*g[b]}let x=new t.DataTexture(new Uint8Array(i.buffer),256,256);return x.wrapS=x.wrapT=t.RepeatWrapping,x.magFilter=t.LinearFilter,x.minFilter=t.LinearMipmapLinearFilter,x.generateMipmaps=!0,x.anisotropy=8,x.needsUpdate=!0,x}function ie(t){let p=new Float32Array(262144),o=1743;for(let x=4;x<=256;x*=2){let b=Float32Array.from({length:x*x},()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296-.5);for(let y=0;y<512;y++)for(let l=0;l<512;l++){let e=l*x/512,n=y*x/512,r=e|0,s=n|0,d=(r+1)%x,m=(s+1)%x;e-=r,n-=s,e*=e*(3-2*e),n*=n*(3-2*n),p[y*512+l]+=((b[s*x+r]*(1-e)+b[s*x+d]*e)*(1-n)+(b[m*x+r]*(1-e)+b[m*x+d]*e)*n)*(4/x)**.82}}let g=new Uint8ClampedArray(4*512*512),i=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296;for(let x=0;x<512*512;x++)g[x*4]=128+165*p[x],g[x*4+1]=59+i()*96;for(let x=0;x<6400;x++){let b=i()*512,y=i()*512,l=1.45+i()**3*7.3,e=i()*Math.PI,n=Math.cos(e)/l,r=Math.sin(e)/l,s=1+i()*.97,d=66+i()**1.75*118,m=i()*.29-.14;for(let u=Math.floor(y-1.32*l);u<=y+1.32*l;u++)for(let c=Math.floor(b-1.32*l);c<=b+1.32*l;c++){let f=(c-b)*n+(u-y)*r,v=((u-y)*n-(c-b)*r)*s,M=f*f+v*v+m*f*v*3;if(M>1.55)continue;let z=((u+512)%512*512+(c+512)%512)*4+1;M>1?g[z]*=.56+.8*(M-1):g[z]=d*(1.3-.54*M+.41*(c-b-u+y)/l+.22*i())}}let h=new t.DataTexture(new Uint8Array(g.buffer),512,512,t.RGBAFormat);return h.wrapS=h.wrapT=t.RepeatWrapping,h.minFilter=t.LinearMipmapLinearFilter,h.magFilter=t.LinearFilter,h.generateMipmaps=!0,h.needsUpdate=!0,h}function ce(t){let o=new Float32Array(262144),g=new Float32Array(512*512),i=2111919,h=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,x=new Uint8ClampedArray(4*512*512);for(let y=0;y<o.length;y++)g[y]=.23+.17*h();for(let[y,l,e]of[[5700,1.2,3.7],[1030,3.7,8.1],[222,8.1,17.7]])for(let n=0;n<y;n++){let r=512*h(),s=512*h(),d=l+(e-l)*h()**2,m=Math.PI*(h()-.5)*.85,u=.47+.49*h(),c=Math.sin(m),f=Math.cos(m),v=.14+.78*h()**1.82,M=d*(.34+.36*h());for(let z=Math.floor(r-d);z<=r+d;z++)for(let k=Math.floor(s-d);k<=s+d;k++){let L=(z-r)/d,A=(k-s)/d,w=f*L+c*A,T=(f*A-c*L)/u,S=1-w*w-T*T*(1+.23*w);if(S<=0)continue;let B=(z&511)+512*(k&511),D=M*Math.sqrt(S);D<=o[B]||(o[B]=D,g[B]=v*(.85+.14*h()+.11*w))}}for(let y=0;y<o.length;y++){let l=4*y,e=y&-512,n=o[e|y-1&511],r=o[e|y+1&511],s=o[y-512&o.length-1],d=o[y+512&o.length-1],m=Math.max(.21,1-.23*Math.max(0,n+r+s+d-4*o[y]));x[l]=128+68*(n-r),x[l+1]=128+68*(s-d),x[l+2]=255*g[y]*m,x[l+3]=22*o[y]}let b=new t.DataTexture(new Uint8Array(x.buffer),512,512);return b.wrapS=b.wrapT=t.RepeatWrapping,b.magFilter=t.LinearFilter,b.minFilter=t.LinearMipmapLinearFilter,b.generateMipmaps=!0,b.needsUpdate=!0,b}var Ht=re+`
uniform sampler2D basaltSand,basaltNormal,riverStones;

vec3 glacialReach(vec2 p,vec3 eye,vec3 normal,vec3 env,float depth,
                  vec2 shoalUV,vec2 bedUV,float local,float nearBed,float rise,
                  float lee,float exposure,float time,out vec3 stones) {
  vec2 px=dFdx(p),py=dFdy(p);
  float foot=max(.0001,max(length(px),length(py)));
  float fine=1.-smoothstep(.032,.39,foot);
  float open=smoothstep(.003,.21,depth);
  float pool=smoothstep(.04,.83,field.y);
  float river=1.-smoothstep(.012,.34,abs(field.y));
  #ifdef ATLAS_CHANNEL
  vec2 strip=course;
  #else
  vec2 strip=vec2(p.x,field.z);
  #endif
  // The waterline is the actual terrain intersection. Below the surface,
  // elongated bars split the thalweg; they taper to zero on dry shoals.
  vec2 shelf=texture2D(tile,strip*vec2(.00131,.00318)).ba-.5;
  vec2 swale=vec2(strip.x,strip.y+8.2*shelf.x+2.7*shelf.y);
  vec2 fan=texture2D(tile,swale*vec2(.0032,.0158)).ba-.5;
  float drift=texture2D(tile,swale*vec2(.0065,.042)+fan*.043).b-.5;
  float tongue=smoothstep(-.29,.38,.76*shelf.x+.82*fan.x+.54*drift);
  float ridge=(1.-smoothstep(.012,.223,abs(fan.x+.32*drift+.34*shelf.y)))*tongue;
  float bar=smoothstep(.09,.76,depth)*river;
  float scour=bar*(.31*fan.x+.22*shelf.y-.29*ridge);
  // A first Snell ray predicts the point on the sloping bed. Resample the
  // surveyed shoal and plunge approaches there to correct its travel length.
  vec3 refracted=refract(-eye,normal,WATER_OPTICS_IOR_RATIO);
  vec2 ray=vec2(refracted.x,-refracted.z)/max(.52,-refracted.y);
  vec2 offset=ray*depth;
  #ifdef ATLAS_CHANNEL
  float ground=depth;
  if(foot<.24&&depth<3.17){
    vec2 intercept=(p+offset)*vec2(.001,-.001)+vec2(50.,13.692);
    ground=riverProfile(intercept,riverAt(intercept)).x;
  }
  #else
  float ground=mix(depth,(texture2D(shoal,shoalUV+offset/vec2(128.,64.)).g*255.-36.)/61.+rise,local);
  ground=mix(ground,(texture2D(bed,bedUV+offset*vec2(4.5/1728.,4.5/608.)).r*255.-36.)/61.,nearBed);
  #endif
  float column=max(.0,depth+clamp(.82*(ground-depth),-.69*depth,.72*depth)+scour);
  float path=column/max(.52,-refracted.y);
  vec2 hit=p+ray*column;
  // Sort the bed by grain size. A second rotated sample breaks up the repeat
  // of the surveyed black beach gravel. Its normal responds to the shared sun.
  vec2 mineral=texture2D(grit,hit*vec2(.046,.127)+shelf*.087).rg;
  vec2 grainUV=hit*.288+mineral.x*.046;
  float gravel=texture2D(grit,grainUV).g;
  float small=texture2D(grit,mat2(.87,1.28,-1.28,.87)*grainUV+.123).g;
  float sorting=smoothstep(.18,.82,.56*mineral.x+.46*tongue+.21*fan.y);
  float grains=mix(small,gravel,sorting);
  vec3 ash=mix(vec3(.013,.017,.019),vec3(.052,.05,.044),mineral.x);
  vec3 sand=mix(vec3(.065,.061,.051),vec3(.158,.149,.111),mineral.x);
  stones=mix(ash,sand,open*smoothstep(.21,.88,tongue+.24*drift+.23*ridge));
  stones*=clamp(1.+(grains-.418)*2.65+(mineral.y-.42)*.73,.18,2.12);
  float direct=smoothstep(.01,.48,airSun.y)*exposure;
  vec2 uv=mat2(.84,.54,-.54,.84)*hit*.42+.054*mineral;
  vec2 uvx=dFdx(uv),uvy=dFdy(uv);
  vec2 hx=dFdx(hit),hy=dFdy(hit);
  if(fine>.001&&column<3.6){
    vec3 wet=textureGrad(basaltSand,uv,uvx,uvy).rgb;
    vec3 normalMap=normalize(textureGrad(basaltNormal,uv,uvx,uvy).xyz*2.-1.);
    float fleck=smoothstep(.017,.35,dot(wet,vec3(.3,.59,.11)));
    float light=dot(normalMap,airSun.xzy);
    stones*=mix(1.,clamp(.69+fleck*.81+.44*direct*(light-airSun.y),.31,1.67),fine);
    vec2 pebbleUV=(hit+mineral.x*.21)/4.6;
    vec4 cobble=textureGrad(riverStones,pebbleUV,hx/4.6,hy/4.6);
    vec3 roundN=normalize(vec3((cobble.r-.5)*2.,1.,(.5-cobble.g)*2.));
    float shiny=dot(roundN,airSun);
    vec3 rock=mix(vec3(.009,.013,.015),vec3(.22,.215,.186),cobble.b*cobble.b);
    rock*=.71+.34*cobble.a+.67*max(0.,shiny)*direct;
    rock+=vec3(.15,.16,.15)*pow(max(0.,dot(refracted,reflect(airSun,roundN))),27.)*direct;
    float cover=smoothstep(.04,.56,sorting+.4*mineral.x);
    stones=mix(stones,rock,cover*fine*.88);
    stones*=1.+.38*waterCaustic(hit,time,column,foot)*direct;
  }
  // Glacial flour follows the local river coordinate, with diffusing
  // filaments crossing slower backwaters. A depth drop steepens the ripple.
  vec2 run=vec2(strip.x+1.38*time,swale.y+1.79*fan.y+.72*drift);
  vec2 eddy=texture2D(tile,run*vec2(.0027,.0091)).ba-.5;
  vec2 vein=texture2D(tile,run*vec2(.0082,.041)+.146*eddy).ba-.5;
  vec2 thread=texture2D(tile,run*vec2(.021,.126)+.094*vein+.128*eddy).ba-.5;
  float fold=abs(vein.x+.56*eddy.y+.32*thread.x);
  float filament=(1.-smoothstep(.014,.112,fold))*(1.-smoothstep(.51,2.5,foot));
  float base=smoothstep(.28,2.83,column);
  float load=clamp(.43+.62*eddy.x+.48*vein.y+.27*thread.y+.24*filament+.21*ridge-.36*pool,0.,1.);
  float clarity=clamp(.76-.4*load+.16*pool,.25,.96);
  vec3 through=waterTransmittance(1.18*path,clarity)*exp(-path*(.13+.4*load));
  vec3 deep=mix(vec3(.008,.048,.068),vec3(.064,.161,.167),load);
  vec3 shallow=mix(vec3(.052,.178,.167),vec3(.166,.261,.218),load);
  vec3 volume=mix(shallow,deep,base);
  volume=mix(volume,vec3(.012,.088,.106),.61*pool);
  volume*=.78+.23*exposure+.11*shelf.y+.16*fan.y;
  vec3 body=mix(volume,stones,through);
  // Fresnel, broad reflected ridgeline and direct glints remain active from
  // the gravel-level camera through the aerial shot, without a mode switch.
  float nv=clamp(dot(normal,eye),0.,1.);
  float rough=.19+.14*smoothstep(.013,.62,foot)+.12*lee;
  float reflectivity=mix(waterOpticalFresnel(nv),waterOpticalFresnel(eye.y),.58);
  reflectivity=mix(reflectivity,.13,.29*rough);
  vec3 result=mix(body,env,reflectivity*(.24+.76*open));
  result+=vec3(.96,.94,.91)*direct*.24*waterOpticalGGX(normal,eye,airSun,rough);
  // Broken white riffles at shallow sills; wave energy dissipates into
  // intermittent streamers instead of outlining the banks in white.
  float sill=(1.-smoothstep(.24,1.34,column))*smoothstep(.016,.12,column);
  float shoalEnergy=river*(.51*ridge+.72*sill+.46*lee);
  float spindrift=smoothstep(.14,.49,.49*thread.y+.37*vein.x+.43*eddy.x+.23*filament);
  float lace=smoothstep(.04,.31,thread.x+.43*vein.y);
  vec2 swash=texture2D(tile,(strip+vec2(.96*time,0.))*vec2(.162,.535)+.087*thread).ba;
  vec2 drifting=strip+vec2(.91*time,.026*time);
  vec2 capillary=texture2D(tile,drifting*vec2(1.35,2.28)+.19*swash+.165*thread).ba;
  vec2 spray=texture2D(tile,mat2(1.79,2.65,-3.13,2.07)*drifting+.116*capillary).ba;
  float laceDetail=smoothstep(.28,.74,.38*swash.x+.34*swash.y+.28*capillary.x);
  float foam=shoalEnergy*(.32*spindrift+.29*lace*filament)*(.32+1.13*laceDetail);
  float bubbles=smoothstep(.723,.92,.29*capillary.x+.22*capillary.y+.27*spray.x+.22*spray.y);
  foam+=fine*open*bubbles*(.067+.38*lee+.11*laceDetail+.14*filament)*(.51+swash.y);
  result*=1.+.27*fine*(swash.y-.5)+.095*(capillary.x-.5);
  return mix(result,vec3(.58,.687,.702),min(.77,foam));
}
`;var et=vt(require("three"));var oo=vt(require("three"));function le(t){function o(n){let r=n|0;return()=>((r=Math.imul(1664525,r)+1013904223|0)>>>0)/4294967296}let g=t.MathUtils.smoothstep;function i(){let n=o(14087),r=Float32Array.from({length:65536},n);function s(c,f){let v=Math.floor(c),M=Math.floor(f),z=v&255,k=M&255,L=v+1&255,A=M+1&255,w=(c-v)**2*(3-2*(c-v)),T=(f-M)**2*(3-2*(f-M));return(1-T)*((1-w)*r[256*k+z]+w*r[256*k+L])+T*((1-w)*r[256*A+z]+w*r[256*A+L])}let d=new Uint8Array(512*512*4),m=c=>Math.round(255*Math.min(1,Math.max(0,c)));for(let c=0;c<512;c++)for(let f=0;f<512;f++){let v=(f+.5)*102.4/512-51.2,M=(c+.5)*102.4/512-51.2,z=v+.24*M,k=M-.11*v,L=s(z*.062+7,k*.086),A=s(z*.22,k*.44+2),w=s(z*1.05,k*.72),T=k+1.74*A+.52*w+1.85*L,S=s(z*.081+13,(k+.95*L+.57*A+.13*w)*.83),B=s(z*.42+4,T*1.61+35),D=s(z*.099+54,k*.22+72),U=g(.27*L+.19*D+.43*S+.11*w,.235,.723),P=.1*L+.14*A+.35*S+.11*w+.13*B+.17*s(v*2.29,M*2.37),_=g(P,.246,.692),F=g(.37*s(z*.055,k*.063+3)+.15*D+.41*S+.07*B,.24,.77),j=4*(f+512*c);d[j]=m(_),d[j+1]=m(.06+.87*U+.13*(B-.5)),d[j+2]=m(F),d[j+3]=m(.56*A+.3*w+.14*B)}let u=new t.DataTexture(d,512,512);return u.wrapS=u.wrapT=t.RepeatWrapping,u.magFilter=t.LinearFilter,u.minFilter=t.LinearMipmapLinearFilter,u.generateMipmaps=!0,u.needsUpdate=!0,u}let h=`
  uniform sampler2D stand;
  uniform float windClock;
  vec4 standAt(vec2 p){
    vec2 uv=p*vec2(1.,-1.)/102.4+.5;
    #ifdef ATLAS_MEADOW
      vec2 local=textureLod(stand,mat2(.31,-.35,.35,.31)*uv,2.).ar;
      uv+=.067*(local-.5);
    #endif
    return textureLod(stand,uv,0.);
  }
  vec2 gustAt(vec2 p, float lay){
    float d=dot(p,vec2(.82,.57)), across=dot(p,vec2(-.57,.82));
    float a=sin(d*1.18-windClock*2.24+1.25*sin(.52*across+lay)+.82*lay);
    float b=sin(d*2.57+across*.84-windClock*4.17+lay*2.4);
    float c=sin(.51*d+across*.28-windClock*.84);
    return vec2(.53*a+.25*b+.22*c, .56*c+.44*b);
  }
  float lightAt(vec4 standData, float gust, float exposure){
    return (.51+1.02*standData.b)*(.64+.41*exposure)*(.95+.14*gust);
  }
`;function x(n,r,s,d){let m=o(s),u=[],c=[],f=[],v=[];for(let z=0;z<r;z++){let k=z*2.399963+m()*.95,L=Math.cos(k),A=Math.sin(k),w=Math.sqrt(m()),T=.14+.185*m()+.084*(1-w),S=m()<.071,B=S?.345+m()*.109:T,D=S?.04+m()*.24:.11+.33*m()+.48*w*w,U=S?.025:.032+.33*w*w+.22*m(),P=(m()-.5)*2.9,_=(m()-.5)*1.14,F=(S?81e-5:.0022+.0021*m())*d,j=S?.99:m(),V=.68+.57*m(),W=L*w*.068*d,q=A*w*.068*d,H=u.length/3;for(let I=0;I<=n;I++){let R=I/n,G=B*D*R*(.16+.84*R),K=k+_*R*R,N=W+Math.cos(K)*G,C=q+Math.sin(K)*G,O=B*(R-U*R*R*R*R)-.019*(1-R),Z=K+P*R,Y=F*(.91+.28*Math.sin(3.8*R))*(1-.56*R);S&&(Y=F*(.76+1.95*g(R,.72,.83)));for(let nt of I===n?[0]:[-1,1])u.push(N,O,C),c.push(R,j,V,z*.582),f.push(-Math.sin(Z),Math.cos(Z),nt*Y,nt);if(I===n)break;let E=H+2*I;v.push(E,E+1,E+2),I<n-1&&v.push(E+1,E+3,E+2)}}let M=new t.BufferGeometry;return M.setAttribute("position",new t.Float32BufferAttribute(u,3)),M.setAttribute("leaf",new t.Float32BufferAttribute(c,4)),M.setAttribute("edge",new t.Float32BufferAttribute(f,4)),M.setIndex(v),M}let b=`
  attribute vec4 origin, traits;
  attribute vec4 leaf, edge;
  uniform vec2 fade;
  uniform sampler2D shadeField, clouds;
  uniform vec3 airSun;
  uniform float px;
  varying vec3 dye;
  varying vec2 fold;
  #include <fog_pars_vertex>
  ${h}
  void main(){
    vec3 root=origin.xyz;
    #ifdef ATLAS_MEADOW
      vec3 eye=cameraPosition*1000.;
    #else
      vec3 eye=cameraPosition;
    #endif
    float d=distance(eye,root);
    float growth=1.-smoothstep(fade.x,fade.y,d);
    if(growth<=.001){gl_Position=vec4(2.,2.,2.,1.);return;}
    vec4 s=standAt(root.xz);
    float t=leaf.x;
    vec2 sway=gustAt(root.xz,s.a);
    vec2 flow=vec2(.80,.60)+vec2(-.49,.66)*(s.a-.5+.18*sway.y);
    float flutter=sin(dot(root.xz,vec2(4.2,2.3))+leaf.w-windClock*6.13);
    float bend=.44+.39*(s.a-.5)+.28*sway.x+.035*flutter;
    mat2 rot=mat2(traits.xy,-traits.y,traits.x);
    vec2 offset=rot*position.xz;
    float lank=origin.w*(.68+.62*s.r);
    float y=position.y*lank;
    vec2 elastic=flow*max(0.,y)*t*bend;
    y-=max(y,0.)*bend*bend*t*t*.41;
    vec2 dir=rot*edge.xy;
    // Preserve fine contours at sub-pixel widths without bright flicker.
    float w=max(abs(edge.z),min(.009,px*d*.43)*(1.-t*.44));
    vec2 rim=dir*w*edge.w;
    vec3 p=root;
    p.xz+=growth*(offset+rim+elastic);
    p.y+=growth*y+dot(traits.zw,p.xz-root.xz)*(.98-.73*t)-.043*(1.-growth);
    vec4 mvPosition=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mvPosition;
    #include <fog_vertex>
    float dry=smoothstep(.42,.98,leaf.y*.45+s.g*.62+.20*t);
    float distal=smoothstep(.03,.98,t);
    vec3 green=mix(vec3(.014,.023,.010),vec3(.121,.152,.047),distal);
    vec3 straw=mix(vec3(.033,.030,.012),vec3(.265,.214,.078),distal);
    vec3 c=mix(green,straw,dry);
    vec3 toEye=normalize(eye-root);
    vec3 sun=airSun;
    float orient=dot(dir,vec2(.65,.76));
    float forwardScatter=pow(max(0.,dot(sun,-toEye)),3.);
    float through=.91+.19*abs(orient)+.42*forwardScatter*distal;
    float sheen=pow(abs(dot(dir,normalize(toEye+sun).xz)),5.);
    float depth=clamp(y/.32+.07,.0,1.);
    vec2 mapUV=root.xz*vec2(1.,-1.)/204.8+.5;
    float contact=mix(textureLod(shadeField,mapUV,0.).r,1.,smoothstep(.46,.50,max(abs(mapUV.x-.5),abs(mapUV.y-.5))));
    float sky=textureLod(clouds,root.xz/580.+vec2(.00039,.00011)*windClock,0.).r;
    float incidence=dot(sun,normalize(vec3(-traits.z,1.,-traits.w)));
    float exposure=clamp(.24+.66*sky+.79*incidence,.26,1.32);
    float shade=lightAt(s,sway.x,exposure)*leaf.z*(.18+.63*depth+.21*t);
    c=c*through+vec3(.076,.068,.042)*sheen*distal;
    dye=c*shade*mix(.85,1.09,s.x)*(.97+.035*flutter);
    // Lower the contrast of vanishing tips to avoid specular sparkle
    // when an entire leaf is smaller than one multisample.
    vec3 avg=mix(vec3(.033,.044,.015),vec3(.091,.078,.033),s.g);
    float subpixel=smoothstep(.004,.026,px*d);
    dye=mix(dye,avg*lightAt(s,sway.x,exposure),max(subpixel*.72,.58*smoothstep(27.,51.,d)));
    dye*=mix(1.,.61,smoothstep(36.,61.,d));
    dye*=mix(contact,1.,.22*t);
    fold=vec2(edge.w,orient);
  }
`,y=`
  varying vec3 dye;
  varying vec2 fold;
  uniform float dusk;
  #include <fog_pars_fragment>
  void main(){
    float ridge=abs(fold.x);
    float slope=clamp(1.-fwidth(fold.x)*.64,0.,1.);
    float blade=1.+slope*(.28*fold.x*fold.y+.21*(1.-smoothstep(.0,.15,ridge))-.10*ridge);
    gl_FragColor=vec4(dye*blade,1.);
    #ifdef ATLAS_MEADOW
      gl_FragColor.rgb=sRGBTransferOETF(gl_FragColor).rgb*mix(vec3(1.),vec3(.18,.29,.44),dusk);
    #else
      #include <colorspace_fragment>
    #endif
    #include <fog_fragment>
  }
`;function l(n,r,s,d,m,u){let[c,f,v,M,z,k,L]=m,A=x(v,M,7021+251*u,L),w=new t.ShaderMaterial({side:t.DoubleSide,fog:!r.atlas,vertexShader:b,fragmentShader:y,defines:r.atlas?{ATLAS_MEADOW:1}:{},uniforms:{...t.UniformsUtils.clone(t.UniformsLib.fog),dusk:r.dusk||{value:0},stand:{value:r.stand},windClock:s,px:d,airSun:r.atmosphere.uniforms.airSun,clouds:r.grassCloud,shadeField:r.grassShade,fade:{value:new t.Vector2(z,k)}}}),T=new Map,S=[],B=Math.floor(c*c*f),D=new t.Group;D.name="Meadow / "+k+" m",n.add(D);function U(V,W){let q=o(Math.imul(V,73856093)^Math.imul(W,19349663)^Math.imul(1371+u,5711)),H=S.pop(),I=H?H.geometry:new t.InstancedBufferGeometry,R=Math.round(Math.sqrt(B)),G=Math.ceil(B/R);if(!H){for(let E in A.attributes)I.setAttribute(E,A.attributes[E]);I.setIndex(A.index);for(let E of["origin","traits"])I.setAttribute(E,new t.InstancedBufferAttribute(new Float32Array(G*R*4),4).setUsage(t.DynamicDrawUsage));I.boundingSphere=new t.Sphere}let K=I.attributes.origin,N=I.attributes.traits,C=0,O=1/0,Z=-1/0;for(let E=0;E<G*R;E++){let nt=(V+(E%R+q())/R)*c,ft=(W+((E/R|0)+q())/G)*c,ot=r.cover(nt,ft);if(ot<.04||q()>1.16*ot)continue;let ct=r.height(nt,ft),tt=(r.height(nt+.13,ft)-ct)/.13,dt=(r.height(nt,ft-.13)-ct)/.13;if(tt*tt+dt*dt>.86)continue;let rt=q()*6.283185,ht=Math.sqrt(((nt+4)*.6)**2+(ft-16.25)**2),xt=.82+.18*g(ht,.1,.62),bt=(.78+.46*q())*(.56+.49*ot)*xt*(u===4?.63:1);K.setXYZW(C,nt,ct,-ft,bt),N.setXYZW(C++,Math.cos(rt),Math.sin(rt),tt,dt),O=Math.min(ct,O),Z=Math.max(ct,Z)}let Y=H||new t.Mesh(I,w);return C?(I.instanceCount=C,K.needsUpdate=N.needsUpdate=!0,I.boundingSphere.center.set((V+.5)*c,(O+Z)*.5,-(W+.5)*c),I.boundingSphere.radius=Math.hypot(c*.71,(Z-O)*.5)+1.03,D.add(Y),Y):(S.push(Y),null)}let P,_,F=Math.ceil(k/c+.52),j=V=>{let W=r.atlas?1e3:1,q=V.position.x*W,H=-V.position.z*W;if(D.visible=V.position.y*W-r.height(q,H)<k+2,!D.visible)return;let I=Math.floor(q/c),R=Math.floor(H/c);if(!(P===I&&_===R)){P=I,_=R;for(let[G,K]of T){let N=Math.round(G/1e5),C=G-N*1e5;Math.hypot(N-I,C-R)<=k/c+1.42||(K&&(D.remove(K),S.push(K)),T.delete(G))}for(let G=-F;G<=F;G++)for(let K=-F;K<=F;K++){if(Math.hypot(G,K)>k/c+1.42)continue;let N=I+G,C=R+K,O=N*1e5+C;T.has(O)||T.set(O,U(N,C))}}};return j.dispose=()=>{for(let V of[...T.values(),...S])V&&V.geometry.dispose();w.dispose(),A.dispose(),n.remove(D)},j}function e(n,r,s){r.stand=i(),r.grassShade={value:null},r.grassCloud={value:null};let d={value:6e-4},m=[[2,23,8,21,4.6,6.45,1.14],[4,17,6,19,10.8,15.8,1.38],[7,10.6,5,17,23,34,1.98],[14,3.7,3,17,39,65,2.61],[4,27,5,17,6,10.1,1.73]],u=r.atlas&&globalThis.matchMedia?.("(pointer: coarse)").matches,c=m.map((v,M)=>{let z=v.slice();return u&&(z[1]*=.56,z[6]*=1.21),l(n,r,s,d,z,M)}),f=v=>{d.value=2/(Math.max(700,innerHeight)*v.projectionMatrix.elements[5]);for(let M of c)M(v)};return f.dispose=()=>{c.forEach(v=>v.dispose()),r.stand.dispose()},f}return{grassesGLSL:h,addMeadow:e}}var{addMeadow:fe,grassesGLSL:he}=le(oo);var ao=`
  vec3 fogBank(vec3 c, vec3 ray, float d, vec3 fogLight) {
    if(d<220.)return c;
    vec2 wind=vec2(.00077,-.00031)*t;
    float lo=min(3550.,d);
    float mass=0.,illum=0.;
    float stepSize=lo/9.;
    for(int i=0;i<9;i++){
      float r=stepSize*(float(i)+.5);
      vec3 p=cameraPosition+ray*r;
      vec2 uv=p.xz*.00029-wind;
      float front=turbulence(uv+.31);
      float height=148.+130.*front+43.*sin(.0017*p.x-.003*p.z);
      float v=(p.y-height)*.00535;
      if(abs(v)>1.66)continue;
      vec2 base=uv*1.89+v*vec2(.034,.103);
      float coarse=turbulence(base);
      float flakes=turbulence(base*3.83+vec2(.053*v,-.18*v)+.7*wind);
      float detail=turbulence(base*8.5+vec2(.09*v,.35*v)+wind*2.);
      float density=.34*front+.28*coarse+.24*flakes+.14*detail;
      float edge=abs(v+.59*(coarse-.5)+.42*(flakes-.5)+.22*(detail-.5));
      float amount=(1.-smoothstep(.01,.95,edge))*smoothstep(.398,.664,density);
      amount*=smoothstep(270.,810.,r)*smoothstep(9.,143.,p.y);
      mass+=amount;
      illum+=amount*(.54+.42*front+.17*flakes+.09*v);
    }
    float w=1.-exp(-mass*stepSize*.00167);
    vec3 vapor=fogLight*illum/(mass+.00001);
    return mix(c,vapor,w);
  }
`,ue=`
  float turbulence(vec2 p){
    return textureLod(clouds,p,0.).r;
  }
`+ao+`
  vec3 fogBank(vec3 c, vec3 ray, float d) {
    return fogBank(c,ray,d,vec3(.421,.474,.526));
  }
`;function gt(t,a,p){let o=Math.max(0,Math.min(1,(p-t)/(a-t)));return o*o*(3-2*o)}function me(t,a){let p=gt(-49,-32,a),o=398.4-11.1*p+1.18*Math.sin(a*.51+1),g=Math.hypot((t-o)/(3.48+1.46*p+.57*Math.sin(a*.97)),Math.max(0,-48-a,a+32)*.25),i=Math.hypot((t-399.76-.26*(a+53))/7.35,(a+53)/6.8),h=Math.hypot((t-402.15)/5.9,(a+44.1)/4.73),x=.069*Math.sin(1.19*t+.89*a)+.067*Math.cos(.6*t-1.66*a)+.046*Math.cos(2.34*t+3.19*a),b=Math.min(i,h,g)+x;return{head:.61*gt(-34,-46,a)*(1-gt(1,1.65,b)),r:b}}function pe(t){let{x:a,y:p,w:o,h:g,z:i,bio:h}=t;for(let x=0;x<g;x++){let b=p[x];if(!(b<-64||b>-30))for(let y=0;y<o;y++){let l=a[y];if(l<378||l>411)continue;let e=y+x*o,{head:n,r}=me(l,b);if(r>=1.46||i[e]>9)continue;let s=t.water(l)+n,d=s+Math.min(.57,(r-.935)*2.84)+.094*Math.sin(3.1*l-1.93*b),m=(1-gt(1,1.46,r))*(1-gt(6.91,9,i[e]))*gt(-30,-36,b),u=d<i[e]?d:Math.min(d,i[e]+.32*gt(-36,-42,b));i[e]+=(u-i[e])*m,h[4*e]*=gt(.25,.94,i[e]-s),h[4*e+2]=Math.max(h[4*e+2],255*(1-gt(.02,.58,i[e]-s)))}}}function de(t,a,p,o,g){for(let x=0;x<=110;x++)for(let b=0;b<=126;b++){let y=379+b*.25,l=-63+x*.288,e=a.length/3,{head:n,r}=me(y,l),[s,d]=t.bank(y),m=(1-gt(.83,1.28,r))*gt(-33,-42,l),u=t.water(y)+n-.079*gt(.16,.004,n);a.push(y,u,-l),p.push(Math.min(3.1,u-t.height(y,l)),m,(l-s)*72/(45+.44*d),(l-s)/d),g.push(0,.21),b*x&&o.push(e-126-2,e-1,e,e-126-2,e,e-126-1)}}var ve=`
  vec3 cascade(vec3 water,vec2 p,float t,float power,float depth){
    // Anisotropic turbulent plumes. Bubbles leave the impact line, drift
    // away from the cliff then accelerate through the narrow outlet.
    vec2 q=p-vec2(400.,-53.);
    vec2 down=vec2(.77,-1.19);
    vec4 large=texture2D(tile,q*.049+down*(.055*t));
    vec2 f=q+1.33*(large.ba-.5);
    vec4 cell=texture2D(tile,(f+down*t)*vec2(.145,.104));
    vec4 gritF=texture2D(tile,(f+down*t*1.14)*.58+.135*cell.ba,-.7);
    vec4 bubbles=texture2D(tile,q*1.45+down*t+.053*gritF.ba,-.71);
    vec2 a=(f-vec2(.31,.18)+.91*(cell.ba-.5))*vec2(.35,.30);
    vec2 b=(f-vec2(2.18,9.4)+.7*(cell.ba-.5))*vec2(.47,.39);
    float boil=exp(-dot(a,a))+.83*exp(-dot(b,b));
    float stream=smoothstep(.5,4.,f.y)*(1.-smoothstep(10.,16.,f.y));
    float surge=.28*large.b+.34*cell.b+.25*gritF.a+.13*bubbles.a;
    float lacing=1.-smoothstep(.009,.096,abs(.43*cell.b+.26*large.a+.31*gritF.b-.52));
    float air=smoothstep(.54,.815,surge+.59*boil+.09*stream);
    float froth=clamp(.93*air+(.08+.73*boil+.17*stream)*lacing+.087*stream,0.,1.);
    vec3 cold=mix(water,vec3(.054,.166,.175)*(.68+.77*surge),.54*smoothstep(.06,.9,depth));
    vec3 white=vec3(.65,.77,.82)*(.56+.31*cell.a+.34*gritF.b+.23*bubbles.a);
    return mix(water,mix(cold,white,froth),power*smoothstep(.0,.22,depth));
  }
`;function no(t){let a=[],p=[];for(let o=0;o<t.length-1;o++){let g=t[o]>316&&t[o]<387?.24:t[o]>270?.48:.69,i=t[o]>-150&&t[o]<410?Math.ceil((t[o+1]-t[o])/g):1;for(let h=0;h<i;h++)a.push(o),p.push(h/i)}return a.push(t.length-2),p.push(1),o=>Float32Array.from(a,(g,i)=>o[g]+p[i]*(o[g+1]-o[g]))}function Vt(t,a){let p=Math.imul(t,702395091)^Math.imul(a,1052743021);return p=Math.imul(p^p>>>15,1597334677),(p^p>>>13)/2147483648}function Zt(t){return t*t*(3-2*t)}function ut(t){return Zt(Math.max(0,Math.min(1,t)))}function kt(t,a){let p=Math.floor(t),o=Math.floor(a),g=Zt(t-p),i=Zt(a-o);return(1-i)*((1-g)*Vt(p,o)+g*Vt(p+1,o))+i*((1-g)*Vt(p,o+1)+g*Vt(p+1,o+1))}async function ge(t,a,p,o,g,i,h,x){let b=no(t),y=b(t),l=a,e=b(p),n=b(o),r=b(g),s=y.length,d=l.length,m=new Float32Array(s*d),u=new Uint8Array(4*s*d);for(let c=0,f=0;c<s;c++){x?.busy()&&await x.breathe();let v=y[c];for(;f<t.length-2&&t[f+1]<=v;)f++;let M=(v-t[f])/(t[f+1]-t[f]),z=1-M;for(let k=0;k<d;k++){let L=c+s*k,A=f+k*t.length,w=l[k];m[L]=i[A]*z+i[A+1]*M;for(let q=0;q<4;q++)u[L*4+q]=Math.round(z*h[A*4+q]+M*h[A*4+q+4]);let T=m[L]-e[c],S=w-n[c];if(v<-590||v>840||T<-.45||T>1.7||u[L*4]>126||Math.abs(S)>r[c]*1.38)continue;let B=ut((T+.45)/.4)*ut((1.7-T)/1.08)*ut((129-u[L*4])/110)*ut((1.38-Math.abs(S)/r[c])*5)*ut((v+590)/150)*ut((840-v)/210),D=ut((v-369)/11)*ut((421-v)/11)*ut((w+73)/10)*ut((-20-w)/11),U=S+.19*v+3.4*kt(v*.052,w*.067)+.52*kt(v*.157,w*.18),P=kt(.061*v,.19*U),_=kt(.118*v,.47*U),F=kt(v*.47+w*.14,w*.81-v*.24),j=Math.max(0,1-3.3*Math.abs(_+.32*P)),V=.256*P+.156*_-.157*j*j+.092*F+.059*kt(1.44*v,1.96*w),W=ut((Math.abs(v)-24)/36);if(m[L]+=B*(1-D)*(.48+.52*W)*V,v>316&&v<366&&w>-35&&w<-10){let q=ut((v-316)/17)*ut((366-v)/8),H=-21.56-.166*(v-348)+1.3*kt(.21*v,12)+.47*F+.28*_,I=.88+.38*kt(.24*v,31)+.042*Math.max(0,v-345),R=(w-H)/I,G=Math.min(0,e[c]-.089+.094*_+.098*F-m[L]);m[L]+=q*G*ut(1.22-(R>0?.4:.57)*Math.abs(R));let K=(w+26.75-.103*(v-348)+.71*kt(v*.24,18)+.23*F)/1.38;m[L]-=q*B*(.35+.12*_)*ut(1-.62*Math.abs(K))}}}return{x:y,y:l,stage:e,riverY:n,radius:r,z:m,bio:u,w:s,h:d}}async function xe(t,a){let p=8,[o,g]=new Uint32Array(t.buffer,t.byteOffset,2);function i(f){let v=new Float32Array(t.buffer,t.byteOffset+p,f);return p+=4*f,v}if(t.length!==8+4*(o*4+g+o*g*2))throw Error("地形数据不完整");let{x:h,y:x,z:b,bio:y,w:l,h:e,stage:n,riverY:r,radius:s}=await ge(i(o),i(g),i(o),i(o),i(o),i(o*g),t.subarray(p),a);function d(f,v){let M=0,z=f.length-1;for(;z>M+1;){let k=M+z>>1;f[k]>v?z=k:M=k}return M+Math.min(.999999,Math.max(0,(v-f[M])/(f[z]-f[M])))}function m(f,v,M){let z=d(h,f),k=d(x,v),L=z|0,A=k|0,w=L+A*l;z-=L,k-=A;let T=M?y:b,S=M?4:1;w*=S;let B=w+S,D=w+l*S,U=z+k<1?T[w]*(1-z-k)+T[B]*z+T[D]*k:T[D]*(1-z)+T[B]*(1-k)+T[D+S]*(z+k-1);return M?U/255:U}function u(f,v){let M=v|0;return f[M]+(f[M+1]-f[M])*(v-M)}let c={x:h,y:x,z:b,bio:y,w:l,h:e,stage:n,rocks:[],height:(f,v)=>m(f,v,!1),cover:(f,v)=>m(f,v,!0),water:f=>u(n,d(h,f)),bank:f=>{let v=d(h,f);return[u(r,v),u(s,v)]}};return pe(c),c}function ro(t){let p=new Uint8Array(1048576).fill(255);for(let[g,i,h]of t){if(Math.abs(g)>103||Math.abs(i)>103)continue;let x=512+5*g,b=512+5*i,y=Math.max(2,5*h);for(let l=Math.max(0,Math.floor(b-2.5*y));l<Math.min(1024,b+1.7*y);l++)for(let e=Math.max(0,Math.floor(x-2.8*y));e<Math.min(1024,x+1.7*y);e++){let n=(e-x)/y,r=(l-b)/y,s=.6*Math.exp(-.96*(n*n+r*r))+.34*Math.exp(-((n+.7)**2+(r+.55)**2)*.83);p[l*1024+e]=Math.min(p[l*1024+e],Math.round(255*(1-s)))}}let o=new et.DataTexture(p,1024,1024,et.RedFormat);return o.magFilter=et.LinearFilter,o.generateMipmaps=!0,o.minFilter=et.LinearMipmapLinearFilter,o.needsUpdate=!0,o}var so=`
  attribute vec4 ecology;
  attribute float freeboard;
  attribute vec4 catchment;
  varying vec4 bench;
  varying float heightOnBar;
  varying vec4 flora;
  varying vec3 land, slope;
  #include <fog_pars_vertex>
  void main(){
    land=position; slope=normal; flora=ecology;
    heightOnBar=freeboard;
    bench=catchment*vec4(8.,8.,160.,8192.);
    bench.w*=abs(catchment.w);
    vec4 mvPosition=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*mvPosition;
    #include <fog_vertex>
  }
`,io=`
  ${he}
  uniform sampler2D moss,grit,cliff,clouds;
  uniform vec3 airSun;
  uniform sampler2D mossN,gritN,cliffN,occlusion;
  uniform float t;
  varying vec4 flora;
  varying vec4 bench;
  varying vec3 land,slope;
  varying float heightOnBar;
  #include <fog_pars_fragment>
  float grain(vec3 c){return dot(c,vec3(.28,.57,.15));}
  ${ue}
  void main(){
    vec3 n=normalize(slope);
    vec2 uv=land.xz;
    float d=distance(land,cameraPosition);
    // The 35 m baseline separates a buttress from the individual spurs
    // lying on it. Both derivatives are taken from this actual DEM.
    float aerial=smoothstep(38.,154.,d);
    vec3 flank=normalize(vec3(bench.x,1.,bench.y));
    float crest=clamp(bench.z*.115,-1.,1.);
    float scarp=1.-smoothstep(.68,.982,flank.y);
    float valley=smoothstep(.73,.98,flank.y)*(1.-smoothstep(7.,41.,heightOnBar));
    vec2 wind=vec2(t*.00039,t*.00011);
    vec2 faceX=vec2(land.z,land.y+.064*land.z);
    vec2 faceZ=vec2(land.x,land.y-.073*land.x);
    float crossFade=smoothstep(-.34,.34,abs(n.x)-abs(n.z));
    vec2 crag=vec2(uv.x+uv.y*.71,land.y+.16*uv.y);
    vec3 face=mix(texture2D(cliff,faceZ/28.).rgb,texture2D(cliff,faceX/31.).rgb,crossFade);
    float r=grain(face);
    float seam=grain(texture2D(cliff,crag/127.).rgb);
    float mid=smoothstep(12.,93.,d);
    vec2 warp=vec2(texture2D(clouds,uv/190.).r,texture2D(clouds,uv.yx/220.).r);
    vec2 mossUV=uv/5.8+warp*.52;
    vec2 heatherUV=(uv+warp*3.6)/53.;
    float lichen=grain(texture2D(moss,mossUV).rgb);
    float mottled=grain(texture2D(moss,heatherUV).rgb);
    lichen=mix(lichen,mix(.153,mottled,.46),mid*.78);
    // Bend streaks of silt around the crests. Project fine grit in two
    // unrelated directions so the wet banks do not reflect a tiled grid.
    vec2 grains=texture2D(clouds,uv/19.3).rr;
    grains.y=texture2D(clouds,uv.yx/8.3).r;
    vec2 gritUV=uv/1.35+warp+.24*grains;
    vec2 fissureUV=mat2(.812,.584,-.584,.812)*uv*2.21+warp+.32*grains.yx;
    vec3 pebbles=texture2D(grit,gritUV).rgb;
    float subgrit=grain(texture2D(grit,fissureUV).rgb);
    float pebble=grain(pebbles)*.67+.33*subgrit;
    float tuft=texture2D(clouds,uv/75.).r;
    float macro=texture2D(clouds,(uv+land.y*.7)/794.).r;
    float f=texture2D(clouds,uv/14.).r;
    float light=texture2D(clouds,uv/580.+wind).r;
    float wall=1.-smoothstep(.71,.961,n.y);
    float grow=smoothstep(.13,.79,flora.x+.31*(tuft-.5)+.42*(f-.5));
    vec3 charcoal=mix(vec3(.007,.010,.012),vec3(.074,.074,.078),smoothstep(.013,.325,pebble));
    charcoal*=(1.-.61*flora.b)*(.69+.57*smoothstep(.04,.25,subgrit));
    charcoal*=clamp(.87+pebbles*.7,.78,1.25);
    float bank=1.-smoothstep(.77,2.1,heightOnBar);
    vec2 stream=vec2(uv.x*.34,uv.y+.18*uv.x+3.3*tuft+.68*grains.x);
    float silt=texture2D(clouds,stream/31.+warp*.14).r;
    float ripple=texture2D(clouds,stream/5.7+.16*grains).r;
    float band=texture2D(clouds,vec2(stream.x*.18,heightOnBar*6.8+.4*silt+.22*ripple)/5.1).r;
    float gritBand=smoothstep(.26,.77,silt*.44+ripple*.42+band*.36-.15*tuft);
    float tide=heightOnBar+.106*(grains.y-.5)+.062*(ripple-.5)+.043*(subgrit-.14);
    float dry=smoothstep(.03,.48,tide+.16*(silt-.5)+.12*(f-.5));
    float rim=1.-smoothstep(.009,.061,abs(tide-.115));
    vec3 wetRock=mix(vec3(.012,.016,.018),vec3(.042,.041,.039),gritBand);
    vec3 dryRock=mix(vec3(.034,.035,.037),vec3(.126,.107,.087),gritBand);
    vec3 gravel=mix(wetRock,dryRock,dry);
    gravel+=vec3(.054,.046,.032)*rim*smoothstep(.21,.63,band);
    float grainsA=texture2D(clouds,uv*.299+warp*.34+.061*grains).g;
    float grainsB=texture2D(clouds,mat2(.62,.78,-.78,.62)*uv*.647+warp*.25).g;
    float shingleLight=mix(grainsB,grainsA,.12+.79*gritBand);
    gravel*=(.67+.63*grains.x+.65*(band-.5))*(.61+.58*smoothstep(.028,.26,subgrit));
    gravel*=max(.18,1.+(shingleLight-.42)*2.68);
    charcoal=mix(charcoal,gravel,bank);
    vec3 basalt=mix(vec3(.011,.016,.019),vec3(.145,.131,.112),smoothstep(.023,.394,r));
    basalt*=(.42+1.25*seam+.52*tuft)*(.76+face*.83);
    float veins=grain(texture2D(cliff,vec2((uv.x+.78*uv.y)*.018,land.y*.004)+warp*.24).rgb);
    basalt*=.62+1.08*smoothstep(.034,.32,veins);
    vec3 stone=mix(charcoal,basalt,wall);
    float tone=smoothstep(.23,.74,.51*flora.g+.25*tuft+.13*f+.11*macro);
    vec3 herb=mix(vec3(.007,.023,.017),vec3(.095,.126,.047),tone);
    herb*=.42+smoothstep(.035,.325,lichen)*.89;
    float meadow=1.-smoothstep(36.,87.,d);
    vec4 s=texture2D(stand,uv*vec2(1.,-1.)/102.4+.5);
    float gust=gustAt(uv,s.a).x;
    float fibers=grain(texture2D(moss,mat2(.72,-.69,.69,.72)*uv*vec2(.67,1.84)+warp*.34).rgb);
    float turfGrain=.69+.62*smoothstep(.032,.24,fibers*.61+.39*lichen);
    vec3 mossBed=mix(vec3(.006,.010,.004),vec3(.020,.021,.007),s.g);
    vec3 aged=mix(vec3(.022,.032,.014),vec3(.061,.052,.019),s.g);
    float heath=smoothstep(.23,.72,tuft*.36+mottled*.7+flora.g*.44+f*.14);
    herb=mix(herb,vec3(.025,.037,.022)*(.48+heath+.17*f),.39);
    vec3 bed=mix(mossBed,aged,smoothstep(11.,59.,d));
    bed*=turfGrain*lightAt(s,gust,flora.a)*(.64+.36*s.r);
    herb=mix(herb,bed,meadow);
    // Follow the bends in the channel. Last year's grey levees, pale
    // scoured gravel and dark damp hollows spread up into the floodplain.
    vec2 reach=vec2(.32*uv.x,bench.w+.07*uv.x);
    float braid=texture2D(clouds,reach/231.+.149*warp).r;
    vec2 strand=vec2(reach.x-.067*uv.y,reach.y+46.*(braid-.5)+8.*(tuft-.5));
    float thread=texture2D(clouds,strand/48.+.061*warp).r;
    float remnant=texture2D(clouds,strand*vec2(.011,.063)+vec2(.17*thread,.029*f)).r;
    float swale=1.-smoothstep(.035,.205,abs(braid-.47+.38*(thread-.5)+.19*(remnant-.5)));
    float flood=valley*(1.-smoothstep(1.6,14.,heightOnBar))*(1.-smoothstep(112.,320.,abs(bench.w)));
    float driftLine=clamp(.24+1.21*(thread-.39)+.72*(remnant-.46)+.52*swale,.0,1.);
    float scree=smoothstep(.57,.94,scarp+.39*max(0.,-crest)+.47*(seam-.18)+.22*(f-.5));
    float spent=aerial*flood*smoothstep(.44,.96,driftLine)*smoothstep(.47,1.94,heightOnBar);
    grow*=1.-max(.84*spent,.65*scree*aerial);
    vec3 riverAsh=mix(vec3(.026,.029,.029),vec3(.105,.092,.076),.68*remnant+.32*gritBand);
    stone=mix(stone,riverAsh,spent*.86);
    // Matted straw on the raised terraces, sedges on saturated ground.
    float straw=smoothstep(.28,.78,.38*tone+.31*tuft+.21*thread+.19*macro+.16*crest);
    float clump=texture2D(clouds,mat2(.49,.87,-.87,.49)*uv*vec2(.043,.116)+.085*warp).r;
    vec3 heathColor=mix(vec3(.024,.049,.028),vec3(.124,.118,.053),straw);
    heathColor=mix(heathColor,vec3(.014,.039,.028),swale*flood*.68);
    heathColor*=.69+.36*clump+.34*f+.44*(tuft-.5)+.22*(remnant-.5);
    herb=mix(herb,heathColor,aerial*(.35+.48*valley));
    vec3 base=mix(stone,herb,grow);
    vec3 sun=airSun;
    // Scan relief in the ground plane and two vertical projections on the cliffs.
    vec3 detailG=texture2D(gritN,gritUV).xyz*2.-1.;
    detailG.xy=mix(detailG.xy,mat2(.812,-.584,.584,.812)*(texture2D(gritN,fissureUV).xy*2.-1.),.34+.42*grains.x);
    detailG.xy*=.37+.67*gritBand;
    vec3 detailM=texture2D(mossN,mossUV).xyz*2.-1.;
    vec3 detailX=texture2D(cliffN,faceX/31.).xyz*2.-1.;
    vec3 detailZ=texture2D(cliffN,faceZ/28.).xyz*2.-1.;
    vec3 midSlope=texture2D(mossN,heatherUV).xyz*2.-1.;
    vec3 relief=mix(detailG,detailM,grow);
    vec3 flatSlope=vec3(relief.x,0.,relief.y)+vec3(midSlope.x,0.,midSlope.y)*(.17+mid*.21);
    vec3 cliffSlope=mix(vec3(detailZ.xy,0.),vec3(0.,detailX.yx),crossFade);
    vec3 perturb=mix(flatSlope,cliffSlope,wall);
    vec3 micro=normalize(n+perturb-n*dot(perturb,n));
    float nl=max(0.,dot(sun,micro));
    float illumination=mix(flora.w*flora.w*(.47+.86*light),(.26+.65*flora.w)*(.90+.19*light),aerial);
    float key=max(0.,dot(flank,sun));
    nl=mix(nl,.68*key+.32*nl,aerial*(.54+.46*scarp));
    vec3 ambient=vec3(.51,.63,.72)*(1.+n.y*.35);
    vec3 color=base*(.32+.92*illumination)*(ambient+vec3(1.16,1.02,.79)*nl*(.30+.79*illumination));
    vec2 mapUV=vec2(uv.x,-uv.y)/204.8+.5;
    float ao=mix(texture2D(occlusion,mapUV).r,1.,smoothstep(.468,.497,max(abs(mapUV.x-.5),abs(mapUV.y-.5))));
    float wet=mix(flora.b,.073+.72*(1.-smoothstep(.012,.196,tide)),bank)*(1.-grow)*(1.-wall);
    vec3 view=normalize(cameraPosition-land);
    float gloss=pow(max(dot(micro,normalize(view+sun)),0.),43.);
    float grazing=pow(1.-clamp(dot(view,micro),0.,1.),3.);
    float skyLight=smoothstep(-.08,.46,reflect(-view,micro).y);
    color+=vec3(.45,.56,.68)*wet*(.19*gloss+(.018+.059*grazing)*skyLight);
    color*=ao*mix(.51+.68*macro+.26*f,.86+.22*macro+.18*(f-.5),aerial);
    // Sorted bands of damp black sediment are visible from above. Use
    // projected metre scales well beyond the fine pebble map's last mip.
    float shoals=(1.-grow)*(1.-wall)*smoothstep(49.,149.,d)*(1.-smoothstep(8.,29.,land.y))*(1.-.76*bank);
    vec2 barUV=vec2(uv.x*.31,uv.y+.18*uv.x);
    silt=texture2D(clouds,barUV/127.+.062*warp).r;
    float drift=texture2D(clouds,barUV/31.+.087*warp+.092*silt).r;
    float shingle=texture2D(grit,barUV/15.+warp*.11).r;
    float barTone=smoothstep(.25,.78,.56*silt+.32*drift+.2*shingle);
    vec3 sand=mix(vec3(.018,.022,.024),vec3(.103,.094,.079),barTone);
    sand*=.68+.18*tuft+.37*shingle+.32*drift;
    color=mix(color,sand,shoals*(.71-.42*flora.b));
    color*=mix(vec3(1.),vec3(.75,.91,1.015),mid*.75*grow*(1.-meadow));
    float fleck=smoothstep(.50,.84,light)*smoothstep(.25,.65,macro);
    float hillside=smoothstep(29.,88.,d)*(1.-smoothstep(48.,141.,d))*grow;
    float dapple=texture2D(clouds,uv/143.+wind*.45).r;
    float opening=smoothstep(.42,.77,.69*dapple+.31*tuft);
    float roughPatch=smoothstep(.34,.66,.49*f+.24*tuft+.27*mottled);
    color*=mix(vec3(1.),mix(vec3(.46,.50,.61),vec3(.95,.90,.84),opening),hillside);
    color+=vec3(.055,.039,.015)*opening*opening*nl*hillside;
    color+=vec3(.014,.009,.003)*hillside*roughPatch;
    color*=1.-.19*hillside*smoothstep(.49,.74,.55*tuft+.45*f);
    color+=.044*vec3(1.,.83,.43)*fleck*nl*grow*(1.-meadow)*(1.-.89*aerial);
    // Wind-scoured basalt, narrow drainage grooves and broken grassy ledges.
    float rockFace=smoothstep(13.,84.,land.y)*smoothstep(115.,440.,d);
    vec2 stripe=vec2(uv.x*.47+uv.y+.19*land.y,land.y*.36-uv.x*.059);
    float gully=texture2D(clouds,stripe/119.+.028*warp).r;
    float shelf=texture2D(cliff,vec2(stripe.x*.003,land.y*.027+gully*.29)).g;
    float fluting=texture2D(cliff,vec2(stripe.x*.038+.32*gully,stripe.y*.022)).r;
    float fracture=smoothstep(.06,.43,.63*fluting+.54*shelf+.25*r);
    float rock=.52+.89*fracture+.28*seam;
    float mossLine=smoothstep(.37,.83,micro.y)*smoothstep(.30,.76,.74*gully+.41*tuft-.31*fracture);
    color*=mix(vec3(1.),vec3(.94,.96,1.)*rock,rockFace*(.86-.62*grow));
    color+=mossLine*rockFace*(1.-smoothstep(190.,387.,land.y))*(.24+.68*nl)*vec3(.039,.049,.015);
    float faceLight=smoothstep(-.19,.85,dot(normalize(mix(n,flank,.72)),sun));
    vec3 bounce=mix(vec3(.52,.60,.71),vec3(1.17,1.11,1.01),faceLight);
    color*=mix(vec3(1.),bounce*(.94+.18*crest),rockFace);
    color*=mix(1.,.83+.19*crest+.21*key,aerial*smoothstep(6.,38.,heightOnBar));
    // Snow lodges on high shelves, builds up in gullies and breaks at
    // exposed spines. Project several scales in the plane of the rock.
    // Use the same snowline as the surrounding southern foothills.
    float high=smoothstep(1170.,1740.,land.y+223.7);
    float streak=texture2D(clouds,stripe/383.+vec2(.71,.043)).r;
    float deposit=.47*micro.y+.25*n.y+.19*streak+.15*gully+.14*fracture+.18*mottled;
    float shelfHeight=land.y+134.*(streak-.5)+142.*(tuft-.45)+42.*(gully-.5);
    float ice=smoothstep(.801,.988,deposit+.31*smoothstep(315.,689.,shelfHeight))*high;
    vec3 iceColor=mix(vec3(.153,.217,.26),vec3(.613,.663,.688),faceLight*.63+.36*nl);
    color=mix(color,iceColor*(.65+.29*fracture+.14*gully),ice);
    // Bare rock and heath meet the outer catchment. Mist belongs to
    // world space and must cover the river and uplands equally.
    float steppe=smoothstep(75.,530.,d)*smoothstep(3.,31.,land.y);
    color=mix(color,color*vec3(1.15,1.02,.865)+vec3(.012,.009,.002),steppe);
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;async function co(t,a,p){let{w:o,h:g,x:i,y:h,z:x,bio:b}=a,y=80;function l(u,c){let f=new Uint32Array(u.length);for(let v=0,M=0;v<u.length;v++){for(;M<u.length-1&&u[M]<u[v]+c*35;)M++;f[v]=c<0?Math.max(0,M-1):M}return f}let e=l(i,-1),n=l(i,1),r=l(h,-1),s=l(h,1),d=Float32Array.from(i,u=>a.bank(u)[0]),m=u=>Math.round(32767*Math.max(-1,Math.min(1,u)));for(let u=0;u<g-1;u+=y)for(let c=0;c<o-1;c+=y){let D=function(R,G,K){return Math.max(1,Math.min(8,Math.floor(B*(K-G)/(R[K]-R[G]))))};a.busy()&&await a.breathe();let f=Math.min(o-1,c+y),v=Math.min(g-1,u+y),M=f-c+1,z=[],k=[],L=[],A=[],w=[],T=new Int16Array(4*M*(v-u+1)),S=Math.hypot((i[c]+i[f])/2,(h[u]+h[v])/2),B=S<42?.235:S<80?.65:S<200?1.9:S<570?2.4:S<1270?5.4:S<3600?10:24,[U,P]=a.bank((i[c]+i[f])*.5),_=i[c]<414&&i[f]>-148&&h[u]<U+P+16&&h[v]>U-P-16,F=i[c]<316||i[f]>387?.52:.32,j=_?1:D(i,c,f),V=_?Math.max(1,Math.floor(F*(v-u)/(h[v]-h[u]))):D(h,u,v),W,q=[];for(let R=u;R<=v;R++){let G=[],K=R===u||R===v;for(let N=c;N<=f;N++){if(!K&&N!==c&&N!==f&&((R-u)%V||(N-c)%j))continue;let C=N+R*o,O=Math.max(0,N-1),Z=Math.min(o-1,N+1),Y=Math.max(0,R-1),E=Math.min(g-1,R+1),nt=(x[R*o+Z]-x[R*o+O])/(i[Z]-i[O]),ft=(x[E*o+N]-x[Y*o+N])/(h[E]-h[Y]),ot=1/Math.sqrt(1+nt*nt+ft*ft);G.push({i:N,idx:z.length/3}),z.push(i[N],x[C],-h[R]);let ct=e[N],tt=n[N],dt=r[R],rt=s[R],ht=x[R*o+ct],xt=x[dt*o+N],bt=(x[R*o+tt]-ht)/(i[tt]-i[ct]),Ft=(x[rt*o+N]-xt)/(h[rt]-h[dt]),Bt=.5*(ht+bt*(i[N]-i[ct])+xt+Ft*(h[R]-h[dt])),At=4*w.length,Pt=h[R]-d[N];T[At]=m(-bt/8),T[At+1]=m(Ft/8),T[At+2]=m((x[C]-Bt)/160),T[At+3]=m(Math.sign(Pt)*Math.sqrt(Math.abs(Pt)/8192)),w.push(x[C]-a.stage[N]),k.push(-nt*ot,ot,ft*ot),L.push(b[C*4],b[C*4+1],b[C*4+2],b[C*4+3])}if(G.length===2&&M!==2&&!K){q.push(G);continue}if(W){let N=0,C=0;for(;N+1<W.length||C+1<G.length;){let O=W[N].idx,Z=G[C].idx;if(C+1===G.length||N+1<W.length&&W[N+1].i<=G[C+1].i){let Y=W[++N].idx;if(N===1&&C===0)for(let E of q)A.push(O,Y,E[0].idx),O=E[0].idx;A.push(O,Y,Z)}else{let Y=G[++C].idx;if(C===1&&N===0)for(let E of q)A.push(O,Y,E[0].idx),O=E[0].idx;if(C===G.length-1&&N===W.length-1)for(let E of q)A.push(O,E[1].idx,Z),O=E[1].idx;A.push(O,Y,Z)}}}W=G,q=[]}let H=new et.BufferGeometry;H.setAttribute("position",new et.Float32BufferAttribute(z,3)),H.setAttribute("normal",new et.Float32BufferAttribute(k,3)),H.setAttribute("freeboard",new et.Float32BufferAttribute(w,1)),H.setAttribute("catchment",new et.BufferAttribute(T.slice(0,4*w.length),4,!0)),H.setAttribute("ecology",new et.Uint8BufferAttribute(L,4,!0)),H.setIndex(A);let I=new et.Mesh(H,p);I.name="Krossá · "+c+"/"+u,t.add(I)}}async function be(t,a,p){let o={value:0},g={value:ie(et)};a.sediment=g.value;let i={...et.UniformsUtils.clone(et.UniformsLib.fog),t:o,clouds:g,stand:{value:a.stand},windClock:o,airSun:a.atmosphere.uniforms.airSun,moss:{value:p.moss},grit:{value:p.grit},cliff:{value:p.cliff},mossN:{value:p.mossNormal},cliffN:{value:p.cliffNormal},gritN:{value:p.gritNormal},occlusion:{value:ro(a.rocks)}};a.grassCloud.value=g.value,a.grassShade.value=i.occlusion.value;let h=new et.ShaderMaterial({uniforms:i,vertexShader:so,fragmentShader:io,fog:!0});return await co(t,a,h),x=>{o.value=x}}var mt=vt(require("three"));var jt=[[[410.1,-53.6,2.67,31.56],[413,-53.6,2.77,31.65],[418,-53.2,3.24,31.83],[422,-52.4,3.19,32],[426,-52.2,2.85,32.35],[431,-52.55,3.21,32.93],[436,-53.22,2.89,33.52],[439,-53.03,2.58,33.8],[442,-51.9,2.35,33.96],[449,-50.94,2.82,35.86],[454,-51,2.71,36.92],[460,-53.68,2.23,37.85],[465,-54.89,2.95,38.92],[469,-54.56,2.6,39.64],[475,-55.3,2.18,40.84],[480,-57.7,2.09,41.57],[486,-62.3,1.82,42.21],[492,-66.6,1.55,42.58],[504,-71.1,.95,43.04]],[[413.1,-43.42,1.83,23.37],[415,-43.41,1.68,23.82],[418,-43.89,1.52,25.78],[419.6,-44.1,1.62,26.22],[422,-45.01,1.27,28.93],[424,-45.8,1.21,29.51],[427,-47.8,1.43,31.42],[430,-49.62,1.52,32.72],[432,-51.07,1.47,33]]];var Tt=vt(require("three")),ye=[[410.1,-53.58,31.56,5.1,4.18,.27,-.14,5.21,1],[410.18,-55.97,31.35,.93,4.6,-.45,-.25,5.26,.54],[410.13,-51.21,31.36,.96,3.44,.61,-.56,5.13,.47],[413.1,-43.46,23.37,3.43,4.73,-.23,-.28,14.68,.97],[413.16,-42.01,23.18,.81,5.51,.43,-.28,5.17,.62],[413.18,-45.03,23.14,.74,5.67,-.84,-.38,5.19,.48],[406.82,-44.06,15.32,2.65,3.89,-.87,.72,5.12,.91],[406.47,-42.53,15.18,1.47,3.18,.77,.19,5.16,.75],[406.17,-45.17,14.82,.74,3.26,-1.32,-.05,5.14,.4],[407.45,-56.38,24.23,.96,3.54,-.64,.44,5.18,.43]];function we([,,t,,,,a,p]){return(a+Math.sqrt(a*a+19.62*(t-p)))/9.81}function Me(t,a){let p=new Tt.BufferGeometry;for(let[o,g,i]of t)p.setAttribute(o,new Tt.Float32BufferAttribute(g,i));return p.setIndex(a),p.boundingSphere=new Tt.Sphere(new Tt.Vector3(404,17,49),35),p}function fo(){let t=[],a=[],p=[],o=[],g=[];for(let[i,h]of ye.entries()){let[x,b,y,l,e,n,r,,s]=h,d=we(h),m=Math.ceil(l*9),u=Math.ceil(d*46);for(let c=0;c<=u;c++)for(let f=0;f<=m;f++){let v=f/m-.5,M=v*l,z=M+i*5.35,k=.31*Math.sin(4.43*z)+.23*Math.sin(9.52*z)+.34*Math.cos(1.28*z),L=.27*Math.sin(2.41*z+.8)+.34*v,A=t.length/3,w=Math.max(0,c-1)*d/(u-1);t.push(x+(c===0?.29:0),y-.28*(2*v)**8,-(b+M)),a.push(-e-k,r-.12*k,-n-L),p.push(w,c/u,v*2,z),o.push(s),c*f&&g.push(A-m-2,A-m-1,A,A-m-2,A,A-1)}}return Me([["position",t,3],["velocity",a,3],["flow",p,4],["mass",o,1]],g)}var ho=`
  attribute vec3 velocity;
  attribute vec4 flow;
  attribute float mass;
  uniform sampler2D tile;
  uniform float uTime;
  varying vec4 front;
  varying float volume;
  varying vec3 world;
  #include <fog_pars_vertex>
  void main(){
    float t=flow.x, age=flow.y, launch=t-uTime;
    vec2 q=vec2(flow.w*.121,launch*.754);
    vec4 fold=texture2D(tile,q);
    vec4 curl=texture2D(tile,2.67*q+.053*fold.ba);
    vec3 p=position+t*velocity;
    p.y-=4.905*t*t;
    vec3 delta=vec3(fold.b-.5,fold.a-.5,curl.b-.5);
    p+=(.013+.31*t)*delta+vec3(.18,.24,.11)*(curl.abg-.5)*age;
    p.z+=.26*t*sin(flow.w*2.91+launch*2.7);
    volume=mass;
    world=p;front=vec4(flow.w,launch,age,flow.z);
    vec4 mvPosition=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mvPosition;
    #include <fog_vertex>
  }`,uo=`
  uniform sampler2D tile;
  varying vec4 front;
  varying float volume;
  varying vec3 world;
  #include <fog_pars_fragment>
  void main(){
    float age=front.z,edge=abs(front.w);
    vec2 q=front.xy*vec2(.137,.296);
    vec4 roll=texture2D(tile,q);
    vec4 curl=texture2D(tile,q*vec2(3.17,2.49)+.091*roll.ba);
    vec4 crests=texture2D(tile,q*vec2(7.8,7.1)+.143*curl.ba);
    vec4 fine=texture2D(tile,q*vec2(23.8,28.3)+.119*crests.ba,-.6);
    float air=.39*roll.b+.27*curl.b+.21*crests.a+.13*fine.b;
    float bubbles=smoothstep(.32,.85,air+.24*smoothstep(.04,.67,age));
    vec3 n=normalize(cross(dFdx(world),dFdy(world)));
    float light=.59+.17*abs(n.y)+.21*abs(n.z*.65+n.x*.76);
    vec3 clear=mix(vec3(.038,.102,.111),vec3(.27,.36,.41),roll.a);
    vec3 white=vec3(.76,.842,.873)*(.46+.48*crests.b+.25*curl.a+.21*fine.a);
    vec3 col=mix(clear,white,bubbles)*light;
    float torn=air-.22*smoothstep(.54,.92,edge)-.156*age*age;
    float a=smoothstep(.04,.40,torn+.16*(1.-smoothstep(.01,.28,age)));
    a*=1.-smoothstep(.81,1.03,edge+.15*(curl.b-.5));
    a*=1.-.32*smoothstep(.52,.97,age);
    float eddies=.52*curl.a+.27*crests.b+.21*fine.a;
    float shear=smoothstep(.27,.88,age)*smoothstep(.16,.66,1.-air+.23*edge);
    a*=volume*(1.-.84*shear*(1.-smoothstep(.39,.79,eddies)));
    col*=.66+.28*eddies+.19*(fine.b-.5);
    gl_FragColor=vec4(col,a);
    #include <colorspace_fragment>
    #include <fog_fragment>
  }`;function mo(t){let a=[],p=[],o=[],g=[],i=[];function h(b,y,l,e,n,r,s,d,m){let u=a.length/3,c=t();for(let[f,v]of[[-1,-1],[1,-1],[1,1],[-1,1]])a.push(b,l,-y),p.push(e,r,-n),o.push(s,d,m,c),g.push(f,v);i.push(u,u+1,u+2,u,u+2,u+3)}let x=()=>2*t()-1;for(let[b,y]of ye.entries()){let[l,e,n,r,s,d,m,,u]=y,c=we(y),f=Math.ceil(171*c*r*u);for(let v=0;v<f;v++){let M=x(),z=.5*r*M,k=z+b*5.35,L=.31*Math.sin(4.43*k)+.23*Math.sin(9.52*k)+.34*Math.cos(1.28*k),A=.12+.96*t()**2,w=v%4===0,T=d+.27*Math.sin(2.41*k+.8)+.17*M+x()*A,S=-s-L-.34+A*x(),B=w?.012+.044*t():(.032+.107*t()**1.45)*Math.min(1,.37+r*.23);h(l,e+z,n-.18*M**8,S,T,m+.53*x(),c,B,w?1:0)}}for(let[b,y,l,e]of[[400.13,-53.02,5.32,1],[401.76,-44,5.17,.71],[406.76,-43.79,15.2,.48],[407.38,-56.52,24.19,.23]]){for(let n=0;n<e*1360;n++){let r=t()*6.283,s=(.85+t()*4.69)*e,d=(1.91+t()**2*5.18)*Math.sqrt(e),m=n%4===1;h(b+x()*e*.98,y+x()*1.89*e,l,Math.cos(r)*s-1.31,Math.sin(r)*s,d,d*.208,(m?.079+.31*t():.012+.044*t()**1.6)*Math.sqrt(e),m?2:3)}for(let n=0;n<e*105;n++)h(b+x()*1.5*e,y+x()*2.3*e,l+.16,-.44+x()*.78,.49+x()*.76,.48+.72*t(),1.7+2.65*t(),(.71+t()*1.53)*e,4)}return Me([["position",a,3],["velocity",p,3],["life",o,4],["corner",g,2]],i)}var po=`
  uniform float uTime;
  attribute vec3 velocity;
  attribute vec4 life;
  attribute vec2 corner;
  varying vec4 blob;
  varying float variant;
  #include <fog_pars_vertex>
  void main(){
    float age=fract(uTime/life.x+life.w), t=age*life.x;
    float kind=life.z,mist=step(3.5,kind);
    float seed=life.w*233.21;
    vec3 v=velocity;
    v.x+=.29*sin(seed+2.96*(uTime-t));
    v.z+=.33*sin(seed+4.11*(uTime-t));
    vec3 p=position+v*t;
    p.y-=(1.-mist)*4.905*t*t;
    v.y-=(1.-mist)*9.81*t;
    vec4 mvPosition=modelViewMatrix*vec4(p,1.);
    vec2 axis=normalize((mat3(modelViewMatrix)*v).xy+vec2(.0001));
    float spread=mix(.51+age,.66+1.21*age,mist)*life.y;
    float stretch=mix(1.23+.114*length(v),1.,mist);
    mvPosition.xy+=spread*(corner.x*vec2(-axis.y,axis.x)+corner.y*axis*stretch);
    blob=vec4(corner,age,kind);
    variant=life.w;
    gl_Position=projectionMatrix*mvPosition;
    #include <fog_vertex>
  }`,vo=`
  uniform sampler2D tile;
  varying vec4 blob;
  varying float variant;
  #include <fog_pars_fragment>
  void main(){
    vec2 c=blob.xy;
    float age=blob.z,kind=blob.w;
    vec2 st=c*.164+vec2(4.5*variant,age*.44);
    vec4 a=texture2D(tile,st);
    vec4 b=texture2D(tile,st*3.92+.029*a.ba);
    float n=.52*a.b+.24*b.a+.24*b.b;
    float r=dot(c,c);
    float mask=smoothstep(.0,.11,age)*(1.-smoothstep(.78,1.,age));
    float alpha=(1.-smoothstep(.04,.92,r+.6*(.5-n)))*mask;
    alpha*=kind>3.5?.074*(.15+n):kind>2.5?.69:kind>1.5?.27:kind>.5?.29:.34;
    if(kind<1.5)alpha*=smoothstep(.03,.52,age)*(.06+.94*smoothstep(.21,.74,n));
    vec3 col=vec3(.65,.746,.807)*(.39+.51*n+.24*variant);
    if(kind>3.5) col*=.82;
    gl_FragColor=vec4(col,alpha);
    #include <colorspace_fragment>
    #include <fog_fragment>
  }`;function ke(t,a,p){let o=a("Krossá · 越岩水流",fo(),ho,uo),g=a("Krossá · 飞溅与水雾",mo(p),po,vo);for(let i of[o,g])i.transparent=!0,i.depthWrite=!1,i.forceSinglePass=!0;for(let i of t.children)i.material===o&&(i.renderOrder=2),i.material===g&&(i.renderOrder=3)}function go(t,a,p){let o=[],g=[],i=[1,2,3].map(l=>new mt.IcosahedronGeometry(1,l).attributes.position);function h(l,e,n,r,s,d,m=0){let u=i[s>3?2:s>1.1?1:0],c=p()*6.283,f=p()*1.6-.8,v=Math.cos(f),M=Math.sin(f),z=.67+.39*p(),k=.46+.28*p(),L=w=>Math.sign(w)*Math.pow(Math.abs(w),k),A=Math.max(Math.exp(-((e+54)**2)/23),Math.exp(-((e+43)**2)/15));for(let w=0;w<u.count;w++){let T=L(u.getX(w)),S=L(u.getZ(w)),B=L(u.getY(w)),D=Math.sin(3.7*T+c-2.9*S+.61*B),U=.052*Math.sin(4*T+5*S+c+4*B),P=r-n>7,_=.99+.12*D+U-.22*Math.exp(-13*Math.abs(D))-(P?.014:.13)*B,F=s*T*_,j=d*S*_,V=F*v-j*M,W=F*M+j*v,q=.5+.5*Math.min(1,Math.max(-1,(P?B*1.33:B)+.116*T-.13*S+.94*U)),H=n+(r-n)*q,I=P?.17*Math.sin(H*1.12+.35*e+c)+.077*Math.sin(H*3.9+c):0;o.push(l+V+m*(q-.5)+I,H,-e+W-.57*I),g.push((.47+.62*q)*z,A,.5+.5*D)}}h(415.1,-53.8,24.2,31.33,5.13,3.75,.55),h(414.4,-43.6,12,23.13,2.21,2.49,.61),h(410.1,-48.2,4.4,26.92,2.56,1.71,4.56),h(407.6,-57.4,4.7,16.55,1.9,2.13,.29),h(409.2,-40.6,4.3,11.1,2.26,1.64,-.61);for(let l=0;l<131;l++){let e=-24-p()*61;if(Math.abs(e+53.5)<2.93||Math.abs(e+43.5)<1.89)continue;let n=8+p()*22.4,r=396;for(;r<421&&a.height(r,e)<n;)r+=.36;if(r>=421)continue;let s=.44+p()*1.61,d=(n-4)*(.21+.18*p()),m=r-d+.77*s,u=s*(.65+.37*p()),c=Math.max(1,Math.floor((n-3.2)/(3.7+s)));for(let f=0;f<c;f++){let v=(n-3.2)/c,M=(f+.5)/c,z=s*(1.44-.54*M+.17*Math.sin(f+n));h(m+M*d,e+.23*Math.sin(f+r),3.19+f*v-.62,3.2+(f+1)*v+.18*s,z,u*(1.18-.29*M),d/c)}}for(let l=0;l<48;l++){let e=-38-24*p(),n=403+p()*10,r=a.height(n,e),s=.38+p()*.9;h(n,e,r-2*s,r+.63*s,s,s*.74,.36)}for(let l=0;l<209;l++){let e=385+p()*25,n=-32-p()*38;if(Math.abs(e-401)<5&&Math.abs(n+48.5)<9||a.height(e,n)>12)continue;let r=a.height(e,n),s=.07+p()**3*1.17;h(e,n,r-.53*s,r+.74*s,s,.75*s)}for(let l of jt)for(let e=1;e<l.length;e++){let[n,r,s]=l[e-1],[d,m,u]=l[e];for(let c=0;c<10;c++){let f=p(),v=n+(d-n)*f,M=r+(m-r)*f+(c%2?1:-1)*(.64+p()*.83)*(s+(u-s)*f),z=a.height(v,M),k=.16+p()**2*.78;h(v,M,z-.72*k,z+(.38+.46*p())*k,k,k*.84,.03)}}h(409.15,-43.35,5.17,15.38,2.28,1.92,-1.5),h(407.32,-43.95,4.82,14.84,1.59,1.26,.24),h(406.24,-41.8,4.33,12.5,1.48,1.51,1.12),h(406.01,-45.25,4.38,10.82,1.77,1.18,.65),h(406.72,-43.28,13.2,15.46,1.42,.58,.01),h(405.54,-42.06,6.72,10.18,1.35,1.48,.37),h(408.12,-56.32,16.32,24.43,1.05,.77,1.86),h(406.2,-56.47,10.45,18.24,1.4,1.23,.65);for(let l=0;l<114;l++){let e=p(),n=401+p()*3.94,r=-59+e*21;if(Math.abs(r+53)<2.4||Math.abs(r+43.5)<1.84)continue;let s=a.height(n,r),d=.25+p()**1.8*1.78;s>14||h(n,r,s-d,s+1.44*d,1.26*d,.9*d,.66*d)}let x=new mt.BufferGeometry;x.setAttribute("position",new mt.Float32BufferAttribute(o,3)),x.setAttribute("weathering",new mt.Float32BufferAttribute(g,3)),x.computeVertexNormals();let b=new mt.ShaderMaterial({uniforms:{...mt.UniformsUtils.clone(mt.UniformsLib.fog),airSun:a.atmosphere.uniforms.airSun,scan:{value:a.cliffTexture},relief:{value:a.cliffNormal},grit:{value:a.gritTexture}},fog:!0,vertexShader:`
      varying vec3 local,face,wear;
      attribute vec3 weathering;
      #include <fog_pars_vertex>
      void main(){
        local=position;face=normal;wear=weathering;
        vec4 mvPosition=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      varying vec3 local,face,wear;
      uniform sampler2D scan,relief,grit;
      uniform vec3 airSun;
      #include <fog_pars_fragment>
      void main(){
        vec3 n=normalize(face),p=local*.207;
        vec3 w=n*n;w*=w;w/=w.x+w.y+w.z;
        vec2 a=p.zy,b=p.xz,c=p.xy;
        vec3 stone=texture2D(scan,a).rgb*w.x+texture2D(scan,b).rgb*w.y+texture2D(scan,c).rgb*w.z;
        vec2 na=texture2D(relief,a).xy-.5,nb=texture2D(relief,b).xy-.5,nc=texture2D(relief,c).xy-.5;
        vec3 delta=w.x*vec3(0.,na.yx)+w.y*vec3(nb.x,0.,nb.y)+w.z*vec3(nc,0.);
        vec3 micro=normalize(n+2.26*(delta-n*dot(n,delta)));
        vec2 uv=vec2(p.z+p.x*.57,p.y+p.z*.08+p.x*.23);
        float l=texture2D(grit,uv*1.72).g;
        float patina=texture2D(scan,uv*.53).r;
        float streak=texture2D(scan,uv*vec2(2.21,.47)).g;
        float seam=abs(sin(uv.y*9.71+patina*3.+stone.r));
        float fissure=.62+.38*smoothstep(.016,.49,seam);
        float moss=smoothstep(.19,.39,.54*patina+.51*l+.18*micro.y+.052*wear.z)*smoothstep(-.08,.65,micro.y);
        moss*=smoothstep(5.6,9.,local.y)*(1.-.92*wear.g)*smoothstep(.021,.172,patina+.29*l);
        moss*=.33+.67*smoothstep(.02,.26,texture2D(scan,uv*.26).g);
        float rain=wear.g*(.64+.42*streak);
        vec3 sky=vec3(.75,.83,.91)*(.49+.33*micro.y);
        vec3 sun=airSun;
        vec3 lux=sky+vec3(.85,.81,.66)*max(0.,dot(sun,micro));
        float band=.84+.19*streak+.051*sin(p.y*16.+patina*5.+p.z);
        float ash=dot(stone,vec3(.3,.6,.1));
        vec3 basalt=(vec3(.015,.017,.019)+vec3(.216,.207,.216)*ash)*(.69+1.58*l+streak)*(.54+.46*fissure)*band;
        vec3 color=mix(basalt,vec3(.075,.089,.028)*(.47+2.2*l),moss)*lux*wear.x;
        vec3 ray=normalize(local-cameraPosition);
        float reflected=smoothstep(-.06,.96,reflect(ray,micro).y);
        float rim=pow(1.-clamp(dot(-ray,micro),0.,1.),3.);
        color=color*(1.-.34*rain)+vec3(.087,.105,.119)*(.12+.71*rim)*reflected*rain;
        float joint=.64+.36*smoothstep(.012,.43,abs(sin(local.y*.94+uv.x*.68+streak*3.5)));
        color*=joint*(.72+.28*smoothstep(5.24,8.2,local.y));
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`}),y=new mt.Mesh(x,b);y.name="Falls / broken basalt",t.add(y)}function Te(t,a,p,o){go(t,a,o),ke(t,p,o)}var xo=vt(require("three"));var ze=()=>ce(xo);var $=vt(require("three")),bo=2*Math.PI,Ut=(t,a,p)=>Math.min(p,Math.max(a,t));function yo(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}async function wo(t,a){let g=new Uint8Array(2097152),i=8,h=new Float32Array(1024*512).fill(12),x=new Float32Array(1024*512);for(let e=0;e<1024;e++){t.busy()&&await t.breathe();let n=(e+.5)/i-64,r=t.water(n);for(let s=0;s<512;s++){let d=4*(e+s*1024);g[d+1]=Ut(Math.round(36+61*(r-t.height(n,(s+.5)/i-60))),0,255)}}function b(e,n,r){let s=Math.max(0,Math.floor(e)-1),d=Math.min(1023,Math.ceil(e)+1),m=Math.max(0,Math.floor(n)-1),u=Math.min(511,Math.ceil(n)+1);for(let c=m;c<=u;c++)for(let f=s;f<=d;f++){let v=Math.sqrt((e-f)**2+(n-c)**2),M=f+c*1024;h[M]=Math.min(h[M],v),x[M]=Math.max(x[M],r*(1-.56*v))}}let y=[];a.traverse(e=>{e.isInstancedMesh&&e.name.startsWith("Basalt")&&y.push(e)});for(let e of y){let n=e.instanceMatrix.array,r=e.geometry.attributes.position,s=e.geometry.index?.array,d=new Float32Array(r.count*3),m=s?s.length:r.count;for(let u=0;u<e.count;u++){t.busy()&&await t.breathe();let c=u*16,f=n[c+12],v=-n[c+14];if(f<-70||f>70||v<-60||v>5)continue;let M=Math.hypot(n[c],n[c+1],n[c+2]);if(M<.12)continue;let z=Math.hypot(n[c+4],n[c+5],n[c+6]),k=n[c+13]-t.water(f);if(k<-z*1.24||k>z*.85)continue;let L=(t.water(f+1)-t.water(f-1))*.5,A=Math.max(1,M*.15*i);for(let T=0;T<r.count;T++){let S=r.getX(T),B=r.getY(T),D=r.getZ(T),U=n[c]*S+n[c+4]*B+n[c+8]*D,P=n[c+1]*S+n[c+5]*B+n[c+9]*D,_=-n[c+2]*S-n[c+6]*B-n[c+10]*D,F=d[3*T]=(f+U+64)*i-.5,j=d[3*T+1]=(v+_+60)*i-.5,V=d[3*T+2]=k+P-L*U;if(V<=0)continue;let W=Math.max(0,Math.floor(F-A)),q=Math.min(1023,Math.ceil(F+A)),H=Math.max(0,Math.floor(j-A)),I=Math.min(511,Math.ceil(j+A));for(let R=H;R<=I;R++)for(let G=W;G<=q;G++){let K=((G-F)**2+(R-j)**2)/(A*A),N=(G+R*1024)*4+2;g[N]=Math.min(255,Math.max(g[N],V*280*(1-K)))}}let w=Ut(M*.8,.14,1);for(let T=0;T<m;T+=3){let S,B;for(let D=0;D<3;D++){let U=T+D,P=T+(D+1)%3,_=3*(s?s[U]:U),F=3*(s?s[P]:P),j=d[_+2],V=d[F+2];if(j>0==V>0)continue;let W=j/(j-V),q=d[_]+W*(d[F]-d[_]),H=d[_+1]+W*(d[F+1]-d[_+1]);if(S===void 0){S=q,B=H;continue}let I=1+Math.floor(Math.hypot(q-S,H-B)*1.9);for(let R=0;R<=I;R++)b(S+(q-S)*R/I,B+(H-B)*R/I,w);break}}}}for(let e=1025;e<h.length-1024-1;e++)h[e]=Math.min(h[e],h[e-1]+1,h[e-1024]+1,h[e-1024-1]+1.414,h[e-1024+1]+1.414);for(let e=h.length-1024-2;e>1024;e--)h[e]=Math.min(h[e],h[e+1]+1,h[e+1024]+1,h[e+1024-1]+1.414,h[e+1024+1]+1.414);for(let e=1022;e>0;e--)for(let n=1;n<511;n++){let r=e+n*1024,s=.42*x[r+1]+.274*(x[r+1+1024]+x[r+1-1024]);x[r]=Math.max(x[r],s),g[4*r]=Math.round(255*(1-h[r]/12)),g[4*r+3]=Math.round(255*x[r])}let l=new $.DataTexture(g,1024,512);return l.magFilter=$.LinearFilter,l.minFilter=$.LinearMipmapLinearFilter,l.anisotropy=4,l.generateMipmaps=!0,l.needsUpdate=!0,l}function Mo(t){let o=new Uint8Array(20480);for(let i=0;i<40;i++){let h=2*(i+.5)/40-1,x=5600*h*Math.abs(h),[b]=t.bank(x),y=t.water(x);for(let l=0;l<128;l++){let e=bo*((l+.5)/128-.5),n=Math.cos(e),r=Math.sin(e),s=0,d=3500;for(let u=44;u<3900;u*=1.32){let c=x+u*n,f=b+u*r;if(Math.abs(c)>5600||Math.abs(f)>5400)break;let v=(t.height(c,f)-y)/u;v>s&&(s=v,d=u)}let m=4*(l+i*128);o[m]=Math.round(255*s/Math.hypot(1,s)),o[m+1]=Math.min(255,Math.round(d*.072)),o[m+3]=255}}let g=new $.DataTexture(o,128,40);return g.wrapS=$.RepeatWrapping,g.magFilter=g.minFilter=$.LinearFilter,g.needsUpdate=!0,g}function ko(t){let o=new Uint8Array(2101248),{x:g,y:i,z:h,stage:x,w:b}=t;for(let l=0,e=0;l<608;l++){let n=(l+.5)/4.5-74;for(;i[e+1]<n;)e++;let r=(n-i[e])/(i[e+1]-i[e]);for(let s=0,d=0;s<1728;s++){let m=(s+.5)/4.5+44;for(;g[d+1]<m;)d++;let u=(m-g[d])/(g[d+1]-g[d]),c=e*b+d,f=u+r<1?h[c]*(1-u-r)+h[c+1]*u+h[c+b]*r:h[c+b]*(1-u)+h[c+1]*(1-r)+h[c+b+1]*(u+r-1),v=x[d]*(1-u)+x[d+1]*u-f;o[2*(l*1728+s)]=Ut(Math.round(v*61+36),0,255)}}for(let[l,e,n]of t.rocks.concat(t.riffles||[])){if(l<43||l>428||e<-74||e>61||t.height(l,e)+n<t.water(l))continue;let r=(l-44)*4.5,s=(e+74)*4.5,d=4.5*n+.2;for(let m=Math.max(0,Math.floor(s-d*1.6));m<608&&m<s+d*1.6;m++)for(let u=Math.max(0,Math.floor(r-d*2.14));u<1728&&u<r+d*1.56;u++){let c=1-Math.hypot((u+.5-r)/d+.27,(m+.5-s)/d+.14)*.61,f=2*(m*1728+u)+1;o[f]=Math.max(o[f],Math.min(255,Math.round(c*354)))}}let y=new $.DataTexture(o,1728,608,$.RGFormat);return y.magFilter=$.LinearFilter,y.minFilter=$.LinearMipmapLinearFilter,y.generateMipmaps=!0,y.needsUpdate=!0,y}async function To(t){let a=[],p=[],o=[],g=[];function h(b,y,l,e){let n=(t.height(b,y+e*6)-l)/6,r=(t.height(b,y+e*27)-l)/27,s=(t.height(b,y+e*94)-l)/94;return Math.min(1,Math.max(0,n*1.79,r*1.43,s))}for(let b=0;b<t.x.length;b++){t.busy()&&await t.breathe();let y=t.x[b],[l,e]=t.bank(y),n=t.water(y);for(let r=0;r<=128;r++){let s=l+e*(r/128-.5)*3.03,d=a.length/3,m=Ut(n-t.height(y,s),-2.7,3.58);if(a.push(y,n,-s),p.push(m,0,(s-l)*72/(45+.44*e),(s-l)/e),g.push(h(y,s,n,-1),h(y,s,n,1)),b*r){let u=d-128-1;o.push(u-1,d-1,d,u-1,d,u)}}}de(t,a,p,o,g);for(let b of jt){let y=1,l=Math.ceil((b.at(-1)[0]-b[0][0])/.33);for(let e=0;e<=l;e++){let n=b[0][0]+e/l*(b.at(-1)[0]-b[0][0]);for(;y<b.length-1&&n>b[y][0];)y++;let r=b[y-1],s=b[y],d=s[0]-r[0],m=c=>r[c]+(s[c]-r[c])*(n-r[0])/d,u=Ut(.29+(s[3]-r[3])/d,0,.97);for(let c=0;c<=16;c++){let f=c/8-1,v=a.length/3,M=m(1)+f*m(2)*1.27,z=m(3)-.39*f**8+.046*u*Math.sin(n*4.7+M*2.81);a.push(n,z,-M),p.push(Ut(z-t.height(n,M),0,.6),-u,0,0),e*c&&o.push(v-18,v-1,v,v-18,v,v-17)}}}let x=new $.BufferGeometry;for(x.setAttribute("position",new $.Float32BufferAttribute(a,3)),x.setAttribute("channel",new $.Float32BufferAttribute(p,4));g.length<a.length*2/3;)g.push(0,0);return x.setAttribute("bankSlope",new $.Float32BufferAttribute(g,2)),x.setIndex(o),x}var zo=`
  uniform float uTime;
  attribute vec4 channel;
  attribute vec2 bankSlope;
  varying vec2 banks;
  varying vec4 field;
  varying vec3 point;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  #include <fog_pars_vertex>
  void main(){
    field = channel;
    banks = bankSlope;
    point = position;
    float wave = sin(point.x*1.83 + point.z*1.76 + 1.14*uTime)
               + 0.58*sin(point.z*3.45 - point.x*1.09 - .77*uTime);
    point.y += .011*wave*(1.0-smoothstep(8.,86.,abs(point.x)));
    if(channel.y>0.){
      float chaos=sin(point.z*.84+point.x*2.1+3.67*uTime);
      point.y+=channel.y*(.044*chaos+.062*wave+.034*sin(point.z*4.96+5.18*uTime+chaos));
    }
    vec4 mvPosition = modelViewMatrix*vec4(point,1.);
    gl_Position = projectionMatrix*mvPosition;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`,So=`
    #include <logdepthbuf_fragment>
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`,Ao=`
  varying vec4 field;
  varying vec2 banks;
  varying vec3 point;
  uniform float uTime;
  uniform sampler2D tile;
  uniform sampler2D ridge;
  uniform sampler2D shoal;
  uniform sampler2D bed;
  uniform sampler2D grit;
  #include <logdepthbuf_pars_fragment>
  #include <fog_pars_fragment>
  ${Ht}
  ${ve}
  void main() {
    vec2 p = vec2(point.x,-point.z);
    vec3 view = normalize(cameraPosition - point);
    float dist = length(cameraPosition - point);
    float t = uTime;
    vec2 bankUV=(p+vec2(64.,60.))/vec2(128.,64.);
    vec2 weight=1.-smoothstep(vec2(.40),vec2(.497),abs(bankUV-.5));
    float nearby=weight.x*weight.y;
    vec4 shore=texture2D(shoal,bankUV);
    float rise=(point.y-point.x*.012)*nearby;
    float depth=max(0.,mix(field.x,(shore.g*255.-36.)/61.,nearby)+rise);
    vec2 bedCoord=(p-vec2(44.,-74.))*vec2(4.5/1728.,4.5/608.);
    vec2 useMap=1.-smoothstep(vec2(.43),vec2(.50),abs(bedCoord-.5));
    float detail=useMap.x*useMap.y*(1.-smoothstep(90.,210.,dist))*(1.-smoothstep(0.,.06,abs(field.y)));
    vec2 bank=texture2D(bed,bedCoord).rg;
    float sampleDepth=(bank.r*255.-36.)/61.;
    depth=mix(depth,max(0.,sampleDepth),detail);
    float local=nearby*(1.-smoothstep(61.,115.,dist));
    float gap=1.5*(1.-shore.r);
    float contact=(1.-smoothstep(.01,.48,gap))*local;
    float lee=shore.a*local;
    // Deflect the current tangent to the rock face. Filtering the gradient
    // over two cells keeps the flow field continuous across coarse facets.
    vec2 grid=vec2(1./1024.,1./512.);
    vec2 normal2=vec2(
      texture2D(shoal,bankUV-grid*vec2(1.,0.)).r-texture2D(shoal,bankUV+grid*vec2(1.,0.)).r,
      texture2D(shoal,bankUV-grid*vec2(0.,1.)).r-texture2D(shoal,bankUV+grid*vec2(0.,1.)).r);
    normal2*=inversesqrt(.00095+dot(normal2,normal2));
    float along=normal2.x*normal2.y;
    float impact=contact*(.53+.47*normal2.x);

    // Advected ripples sheared by a slower, larger current. The normals of
    // the three bands are combined before computing the Fresnel term.
    vec4 basin = texture2D(tile, p*.004 + vec2(t*.0018,0.));
    float vortex=sin(t*2.76+p.x*3.02+4.2*basin.b)*lee;
    vec2 deflect=vec2(.23*contact*normal2.x*normal2.x,.69*contact*along+.145*vortex);
    vec4 surge=texture2D(tile,vec2(.026*p.x+.037*t,.047*p.y-.008*t));
    vec2 warp = (basin.ba-.5)*.14+deflect*.111+.114*detail*(surge.ba-.5);
    float rush=max(0.,-field.y),outflow=max(0.,field.y);
    vec2 flow=mix(p,vec2(p.x,field.z),1.-smoothstep(.01,.18,abs(field.y)));
    vec2 a = (flow + vec2(t*(.56+2.7*rush), t*(.051-outflow*1.23)))*vec2(.082,.171);
    vec2 b = (flow + vec2(t*(.74+3.1*rush),-t*(.077+outflow*1.05)))*vec2(.268,.61);
    vec4 w1 = texture2D(tile, mat2(.993,.119,-.119,.993)*a + warp,-.24);
    vec4 w2 = texture2D(tile, mat2(.904,.428,-.428,.904)*b + w1.ba*.046+deflect*.21,-.55);
    vec4 w3 = texture2D(tile, (p+vec2(t*.86,.09*t))*vec2(.81,1.55) + w2.ba*.043+deflect*.44,-.91);
    vec4 cap = texture2D(tile,mat2(1.7,-.54,.82,3.04)*(p+vec2(.67*t,-.12*t)) + .081*w1.ba,-1.);
    vec2 slope = .21*(w1.rg-.502)+.23*(w2.rg-.502)+.175*(w3.rg-.502)+.11*(cap.rg-.502);
    slope *= mix(.77,1.18,basin.b);
    slope += .044*(w1.ba-.5)+.057*(w2.ba-.5);
    float rings=sin(29.*gap-4.25*t+4.1*w1.b+2.41*w2.a);
    slope+=normal2*(.079*rings+.104*normal2.x)*contact+.158*(cap.rg-.5)*lee;
    vec2 broad=texture2D(tile,(flow+vec2(1.41*t,0.))*vec2(.0087,.0205)+.033*basin.ba).rg-.5;
    slope+=broad*vec2(.154,.109);
    vec3 n = normalize(vec3(.69*slope.x-.012, 1., slope.y));
    vec3 reflected = reflect(-view,n);
    float fresnel = pow(1.-clamp(dot(mix(vec3(0.,1.,0.),n,.54),view),0.,1.),4.);

    // The shared sky above the valley lip, resolved by position and angle.
    float u = atan(-reflected.z,reflected.x+1.0e-7)*.15915494+.5;
    float v = .5+.5*sign(p.x)*sqrt(abs(p.x)/5600.);
    vec2 horizon = texture2D(ridge,vec2(u,v)).rg;
    float inland=smoothstep(4.,34.,dist);
    float softness = mix(.214,.072,inland);
    float skyMask = smoothstep(-softness,softness,reflected.y-horizon.x-.04+.038*inland);
    vec3 mountain = mix(vec3(.016,.033,.035),vec3(.206,.243,.258),horizon.y);
    vec3 sky = sRGBTransferEOTF(vec4(worldReflection(reflected),1.)).rgb;
    vec3 env = mix(mountain,sky,skyMask);
    vec3 stones;
    float exposure=1.-.69*clamp(max(banks.x,banks.y)+.14*min(banks.x,banks.y),0.,1.);
    vec3 c=glacialReach(p,view,n,env,depth,bankUV,bedCoord,nearby,detail,rise,lee,exposure,t,stones);
    vec2 alongBank=normalize(vec2(-view.x,view.z)+vec2(.0001));
    float axis=dot(alongBank,normalize(vec2(401.,-49.)-p));
    float fallGlow=smoothstep(.994,1.,axis+.0017*(w2.b-.5));
    c+=vec3(.055,.064,.065)*fallGlow*fresnel*inland*smoothstep(.39,.74,w1.b);
    c*=1.-inland*.23*(1.-smoothstep(.08,1.06,depth));
    // Ice-cold glints on small breaking crests, independent of the skylight.
    float wave=.22*w1.b+.41*w2.b+.24*w3.b+.13*cap.a;
    float glint=smoothstep(.623,.851,wave);
    float sparks=smoothstep(.65,.85,.31*w1.a+.23*w2.a+.25*w3.a+.21*cap.b);
    c *= .812+.28*wave+.092*cap.a;
    c += (.056+.073*fresnel)*(glint+.62*sparks)*vec3(.80,.95,1.);


    vec2 ray=(vec2(-view.x,view.z)+slope)*vec2(1./128.,1./64.);
    vec2 q=bankUV+slope*vec2(.013,.02);
    float mirrored=texture2D(shoal,q+.69*ray).b*.61
                 + texture2D(shoal,q+2.08*ray).b*.28
                 + texture2D(shoal,q+3.86*ray).b*.11;
    float shadow=nearby*max((.76-.11*w2.b)*shore.r*shore.r,mirrored*.89);
    c=mix(c,vec3(.007,.019,.019),shadow);

    // A moving lace of foam along the actual intersection. The return
    // flow in the lee carries thin, intermittent filaments downstream.
    float shallows = 1.-smoothstep(.006,.22,depth);
    vec2 advect=(flow+vec2(.72*t,.062*t)+deflect*.68+detail*.4*(surge.ba-.5))*vec2(.79,2.7);
    vec4 froth=texture2D(tile,advect+.085*w2.ba+.025*w3.rg,-.55);
    float breakup=.34*froth.b+.19*cap.a+.31*w2.b+.16*w3.a;
    float flecks=smoothstep(.524,.757,breakup);
    float whitecap=smoothstep(.457,.769,.63*froth.a+.37*w3.b);
    float seam=gap+.096*(.5-w1.b)+.075*(.5-froth.b)+rise;
    float rim=(1.-smoothstep(.042,.158,seam))*local;
    float standing=contact*smoothstep(.26,1.,rings);
    float foam=rim*(.146+.383*whitecap+.61*flecks)
              + standing*(.096+.51*flecks)*(.38+impact)
              + lee*(.014+.65*flecks)*(.63+.41*whitecap);
    float swash=depth+.023*(.5-w3.a)+.041*(.5-w1.b);
    float wash=1.-smoothstep(.008,.057,abs(swash-.027));
    foam+=shallows*(.225*flecks+.46*wash*(.058+.71*whitecap+flecks));
    float broken=smoothstep(.3,.74,.49*surge.b+.31*w1.b+.20*cap.a);
    foam*=mix(1.,.13+.78*broken,detail);
    foam*=1.-smoothstep(52.,180.,dist);
    foam += rush*(.034+.81*smoothstep(.42,.794,.57*w1.b+.43*w2.a)+.17*shallows);
    c = mix(c,vec3(.6,.73,.74),.62*min(1.22,foam));

    if(outflow>.001)c=cascade(c,p,t,outflow,depth);
    // Break reflected sky at the damp gravel margin, including the upper bars.
    float ebb=(1.-local)*(1.-smoothstep(.014,.255,depth))*(1.-smoothstep(90.,210.,dist));
    c=mix(c,stones*(.81+.22*wave),ebb*.53);
    c+=vec3(.38,.46,.45)*ebb*(.24*flecks+.32*wash*whitecap)*smoothstep(.004,.043,depth)*broken;
    float obstacle=smoothstep(.11,.88,bank.g);
    c*=1.-detail*min(.87,.77*obstacle+.34*(1.-smoothstep(.001,.095,depth)));
    float backwash=texture2D(bed,bedCoord+vec2(.00064,.00027*(w1.b-.5))).g;
    float fringe=smoothstep(.05,.47,bank.g)*(1.-smoothstep(.56,.92,bank.g));
    float trail=max(0.,backwash-bank.g)*smoothstep(.003,.086,depth);
    c+=detail*vec3(.44,.56,.57)*(.57*fringe*(.2+flecks)+trail*(.13+.87*whitecap));
    float raised=smoothstep(4.,26.,cameraPosition.y-point.y);
    c=mix(c,vec3(.011,.024,.023),.83*shadow*raised);
    float boil=(.21*standing+.29*contact+.27*lee)*(.31+.7*whitecap+.27*flecks);
    c+=raised*vec3(.55,.63,.66)*min(1.,foam+boil)*local;
    gl_FragColor = vec4(c,1.);
`+So;async function Se(t,a){let p={value:0},o={value:se($)};function g(h,x,b,y,l={}){let e=new $.ShaderMaterial({vertexShader:b,fragmentShader:y,side:$.DoubleSide,fog:!0,uniforms:{...$.UniformsUtils.clone($.UniformsLib.fog),uTime:p,tile:o,...l}}),n=new $.Mesh(x,e);return n.name=h,t.add(n),e}let i={value:await wo(a,t)};return g("Krossá · 冰河",await To(a),zo,a.atmosphere.glsl+`
`+Ao,{...a.atmosphere.uniforms,riverStones:{value:ze()},basaltSand:{value:a.gritTexture},basaltNormal:{value:a.gritNormal},ridge:{value:Mo(a)},shoal:i,bed:{value:ko(a)},grit:{value:a.sediment}}),Te(t,a,g,yo(51034)),(h,x)=>{p.value=h}}var at=vt(require("three")),Ae=[{x:0,y:0,yaw:0,feet:[[-.139,-.095],[.174,.095]]},{x:-4,y:16.25,yaw:.1,feet:[[.018,-.117],[.106,.145]]}];function De(t,a){let o=[],g=[],i=[];for(let x=0;x<=32;++x)for(let b=0;b<=32;++b){let y=(b/32-.5)*1.7,l=(x/32-.5)*1.4;o.push(y,a(y,l)+.012,-l);let e=.38*Math.exp(-((y/.45)**2+(l/.31)**2));for(let[s,d]of t)e+=.58*Math.exp(-(((y-s)/.16)**2+((l-d)/.078)**2));if(g.push(0,0,0,Math.min(.84,e)),b===32||x===32)continue;let n=x*33+b,r=n+32+1;i.push(n,n+1,r,n+1,r+1,r)}let h=new at.BufferGeometry;return h.setIndex(i),h.setAttribute("position",new at.Float32BufferAttribute(o,3)),h.setAttribute("color",new at.Float32BufferAttribute(g,4)),new at.Mesh(h,new at.MeshBasicMaterial({transparent:!0,vertexColors:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}))}function Fe(t,a,p){let o=p["hiker.bin"],g=new DataView(o.buffer,o.byteOffset,o.byteLength),i=0,h=new at.MeshLambertMaterial({vertexColors:!0}),x=Ae.map(({x:n,y:r,yaw:s,feet:d},m)=>{let u=new at.Group;u.name=m?"Trail · rest":"Trail · stride";let c=Math.cos(s),f=Math.sin(s),v=a.height(n,r),M=(U,P)=>a.height(n+U*c-P*f,r+U*f+P*c)-v,z=d.map(([U,P])=>M(U,P)-.011),k=g.getUint32(i,!0),L=g.getUint32(i+4,!0);i+=8;let A=new Float32Array(3*k),w=new Int8Array(3*k),T=new Float32Array(3*k),S=new Uint16Array(L),B=new at.Color;for(let U=0;U<k;++U,i+=12){let P=3*U;for(let F=0;F<3;++F)A[P+F]=g.getInt16(i+2*F,!0)/16384,w[P+F]=g.getInt8(i+6+F);let _=z[A[P+2]>0?0:1];A[P+1]+=_*(1-at.MathUtils.smoothstep(A[P+1],.17,.5)),B.setRGB(g.getUint8(i+9)/255,g.getUint8(i+10)/255,g.getUint8(i+11)/255).convertSRGBToLinear().toArray(T,P)}for(let U=0;U<L;++U,i+=2)S[U]=g.getUint16(i,!0);let D=new at.BufferGeometry;return D.setAttribute("position",new at.BufferAttribute(A,3)),D.setAttribute("normal",new at.BufferAttribute(w,3,!0)),D.setAttribute("color",new at.BufferAttribute(T,3)),D.setIndex(new at.BufferAttribute(S,1)),u.add(new at.Mesh(D,h),De(d,M)),u.position.set(n,v,-r),u.rotation.y=s,u.visible=!1,t.add(u),u}),b=new at.Group,y=-4,l=16.25,e=a.height(y,l);return b.add(x[0].children[0].clone(),De(Ae[0].feet,(n,r)=>a.height(y+n,l+r)-e)),b.position.set(y,e,-l),b.visible=!1,t.add(b),x.push(b),n=>x.forEach((r,s)=>{r.visible=s===n})}var J=vt(require("three"));function Be(t){function a(g){let i=g|0;return()=>(i=Math.imul(1664525,i)+1013904223|0,(i>>>0)/4294967296)}function p(g,i){let h=g<0?new t.OctahedronGeometry(1):new t.IcosahedronGeometry(1,g),x=h.attributes.position,b=[],y=a(i),l=.67+.19*y(),e=.31*(y()-.5),n=c=>Math.sign(c)*Math.pow(Math.abs(c),l);for(let c=0;c<x.count;c++){let f=n(x.getX(c)),v=n(x.getY(c)),M=n(x.getZ(c)),z=Math.abs(Math.sin(7*f-3*v+5*M+i)),k=g>=2?.035*Math.cos(18*f+9*v-15*M+i)-.093*Math.exp(-z*7):0,L=.96+.098*Math.sin(4*f+5*v-2*M+i)+.068*Math.cos(11*f-v+9*M+i)+k,A=Math.min(v,.78-.25*f-.19*M+k),w=Math.max(.19,Math.min(1,.52+A*.83))*(1+k*2.8);b.push(w,w,w),x.setXYZ(c,.79*f*L+e*A,.54*A*L+.22,.62*M*L+.07*f)}h.setAttribute("color",new t.Float32BufferAttribute(b,3)),h.computeVertexNormals();let r=h.attributes.normal,s=new t.Vector3,d=new t.Vector3,m=new Map,u=[];for(let c=0;c<x.count;c++){let f=[x.getX(c),x.getY(c),x.getZ(c)].map(v=>Math.round(v*1e4)).join("/");m.has(f)||m.set(f,new t.Vector3),u.push(m.get(f).add(d.fromBufferAttribute(r,c)))}for(let c of m.values())c.normalize();for(let c=0;c<x.count;c++)d.fromBufferAttribute(x,c),d.y=(d.y-.22)*1.4,s.fromBufferAttribute(r,c).lerp(u[c],.77).lerp(d.normalize(),g>=1?.13:.35).normalize(),r.setXYZ(c,s.x,s.y,s.z);return h}function o(g){if(!g)return null;let i=new DataView(g.buffer,g.byteOffset,g.byteLength);if(i.getUint32(0)!==1263686449)throw Error("Unknown boulder scan format");let h=[],x=4;for(let b=0;b<4;b++){let y=i.getUint32(x,!0),l=i.getUint32(x+4,!0);if(x+=8,y>65535||l>65535||x+8*y+6*l>g.byteLength)throw Error("Truncated scan");let e=new Float32Array(y*3),n=new Float32Array(y*3);for(let d=0;d<y;d++,x+=8){let m=3*d;e[m]=i.getInt16(x,!0)/3e4,e[m+1]=i.getInt16(x+2,!0)/3e4,e[m+2]=i.getInt16(x+4,!0)/3e4;let u=i.getInt16(x+6,!0)/2e4,c=t.MathUtils.smoothstep(e[m+1],-.12,.265),f=u*(.49+.66*c);n[m]=n[m+1]=n[m+2]=f}let r=new Uint16Array(l*3);for(let d=0;d<r.length;d++,x+=2)r[d]=i.getUint16(x,!0);let s=new t.BufferGeometry;s.setIndex(new t.BufferAttribute(r,1)),s.setAttribute("position",new t.BufferAttribute(e,3)),s.setAttribute("color",new t.BufferAttribute(n,3)),s.computeVertexNormals(),s.computeBoundingSphere(),h.push(s)}return h}return{stoneShape:p,readBoulder:o}}var Yt=2*Math.PI;function Pe(t){let a=t|0;return()=>(a=Math.imul(1664525,a)+1013904223|0,(a>>>0)/4294967296)}function Do(t,a,p,o){let g=new J.BufferGeometry;return g.setAttribute("position",new J.Float32BufferAttribute(t,3)),a&&g.setAttribute("uv",new J.Float32BufferAttribute(a,2)),o&&g.setAttribute("color",new J.Float32BufferAttribute(o,3)),g.setIndex(p),g}var Kt=[[-13,-3,1.25],[-12,-3.68,.78],[4.3,-3.1,.45],[9.2,-1.64,.64],[16,-.69,.96],[18.1,-2.2,.51],[21,-.5,1.28],[-9,7,1.1],[-13,10,.62],[25,13,2.3],[-27,-19,3.42],[-26,-18,3],[-28,-21,2.86],[-12,-15,3.31],[-20,-38,3.67],[-23,-37,3.1],[-18,-36,3.35],[-14,-8,1.77],[12,34,1.76],[10,32,1.65],[7.35,30.35,1.31],[7,31,1.04],[-28,40,3.5],[-23,41,2.3],[36,17,2.26],[37,19,1.59],[48,34,3.06],[42,27,1.2],[64,-1,3.2],[51,-52,3.71],[54,-55,3.39],[19,-50,2.1],[-35,-15,2.54],[-36,-16,2.28],[-32,-36.8,4.04],[-30,-36,3.94],[-33,-36.5,3.45],[-31,-33,3.15],[-23,-26,3.21],[-23,-24,3.89],[-22,-22,4.28],[-18,-22,3.68],[409,-56,4],[409,-52,4.45],[408,-55,3.6],[407,-48,2.3],[408,-43,3.6],[403,-45,1.6],[402,-51,4],[401,-54,3.2],[400,-42,1.35]],{stoneShape:Fo,readBoulder:Bo}=Be(J);function Po(t,a,p,o){if(!a||!o.length)return()=>{};let g=a.map((x,b)=>{let y=new J.InstancedMesh(x,p,o.length);return y.name="Basalt / Boulder 01 / LOD "+b,y.instanceMatrix.setUsage(J.DynamicDrawUsage),y.count=0,y.visible=!1,t.add(y),y}),i=[3.55,10.8,27.5];function h(x){let b=x?.4663/Math.tan(x.fov*Math.PI/360):1,y=!1;for(let l of o){let e=x?l.p.distanceTo(x.position)/(l.scale*b):8,n=0;for(;n<3&&e>i[n]*(l.level===n?1.14:1);)n++;n!==l.level&&(l.level=n,y=!0)}if(y){for(let l of g)l.count=0;for(let l of o){let e=g[l.level];e.setMatrixAt(e.count,l.matrix),e.setColorAt(e.count,l.tint),e.count++}for(let l of g)l.visible=l.count>0,l.visible&&(l.instanceMatrix.needsUpdate=!0,l.instanceColor.needsUpdate=!0,l.computeBoundingSphere())}}return h(null),h}function Uo(t){let a=t.cliffTexture,p=new J.MeshLambertMaterial({vertexColors:!0});return a&&(p.onBeforeCompile=o=>{o.uniforms.basaltScan={value:a},o.uniforms.airSun=t.atmosphere.uniforms.airSun,o.uniforms.basaltGrit={value:t.gritTexture||a},o.uniforms.basaltNormal={value:t.cliffNormal||a},o.uniforms.basaltBump={value:t.cliffNormal?1.4:0},o.vertexShader=`varying vec3 basaltCoord;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
basaltCoord = (instanceMatrix * vec4(position,1.0)).xyz;`),o.fragmentShader=`uniform sampler2D basaltScan, basaltGrit, basaltNormal;
       uniform float basaltBump;
       uniform vec3 airSun;
       varying vec3 basaltCoord;
       `+o.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
       vec3 cliff = inverseTransformDirection(normal,viewMatrix);
       vec3 axis = cliff*cliff;
       axis*=axis;
       axis /= max(.001,dot(axis,vec3(1.)));
       vec3 p = basaltCoord*.643;
       vec3 texel = texture2D(basaltScan,p.zy).rgb*axis.x
                  + texture2D(basaltScan,p.xz).rgb*axis.y
                  + texture2D(basaltScan,p.xy).rgb*axis.z;
       vec2 u = texture2D(basaltNormal,p.zy).xy*2.-1.;
       vec2 v = texture2D(basaltNormal,p.xz).xy*2.-1.;
       vec2 w = texture2D(basaltNormal,p.xy).xy*2.-1.;
       vec3 slope = vec3(0.,u.y,u.x)*axis.x + vec3(v.x,0.,v.y)*axis.y + vec3(w,0.)*axis.z;
       vec3 split = normalize(cliff + (slope - dot(slope,cliff)*cliff)*basaltBump);
       normal = normalize(mat3(viewMatrix)*split);
       float value = dot(texel,vec3(.25,.6,.15));
       vec2 flecks = vec2(p.x+p.z*.63,p.y-p.z*.71);
       float pits = dot(texture2D(basaltGrit,flecks*2.38).rgb,vec3(.25,.6,.15));
       float rock = smoothstep(.035,.31,value);
       float grit = smoothstep(.018,.26,pits);
       // Coarse colonies, torn middle edges and fine grains are independent
       // of the object's rotation, following the same damp belt across a pile.
       vec2 veil = vec2(p.x+.39*p.z-.41*p.y,p.z-.71*p.y);
       float large = texture2D(basaltGrit,veil*.25).r;
       float middle = texture2D(basaltScan,veil*.91+vec2(pits*.13,large*.27)).g;
       float height = basaltCoord.y-basaltCoord.x*.012 + .13*(pits-.13)+.15*(middle-.14);
       float wet = 1.-smoothstep(.037,.255,height);
       diffuseColor.rgb *= (.24+1.54*rock)*(.58+.95*grit);
       diffuseColor.rgb *= mix(vec3(1.),vec3(.53,.61,.69),wet);
       float colonies = smoothstep(.19,.32, .58*large+.62*middle+.24*pits+.082*cliff.y);
       float moss = smoothstep(.075,.78,split.y) * colonies * smoothstep(.43,1.73,height);
       diffuseColor.rgb *= mix(vec3(1.),vec3(1.37,1.84,.59),moss);
       float lichen = smoothstep(.348,.438, .64*large+.56*pits+.67*value);
       diffuseColor.rgb += vec3(.082,.076,.042)*lichen*(1.-wet)*smoothstep(.08,.73,cliff.y);
       vec3 toEye = normalize(cameraPosition-basaltCoord);
       vec3 reflection = reflect(-toEye,split);
       float reflectedSky = smoothstep(-.18,.9,reflection.y);
       float rim = pow(1.-clamp(dot(split,toEye),0.,1.),4.);
       float glint = pow(max(0.,dot(reflection,airSun)),18.);
       totalEmissiveRadiance += vec3(.056,.076,.082) * wet * reflectedSky*(.095+.62*rim)
         + vec3(.068,.073,.076)*glint*(.13+.87*wet);`)}),p}function _o(t,a){let p=Pe(41123),o=[],g=[],i=[];function h(w,T,S){let B=S>.39?3:1,D=B+1;for(let U=0;U<=B;U++)for(let P=0;P<=B;P++){let _=U/B,F=P/B,j=o.length/3,V=w+(_-.54)*S*2.4,W=T+(F-.53)*S*2.1;o.push(V,a.height(V,W)+Math.min(.031,S*.076),-W),g.push(_,F),U*P&&i.push(j-D-1,j-1,j,j-D-1,j,j-D)}}let x=Uo(a),b=new J.Matrix4,y=Bo(a.scan),l=[];a.rockSurfaces=y;let e=new J.Color,n=new J.Euler,r=new J.Vector3;function s(w,T,S){let B=y&&T>=8,D=B?null:new J.InstancedMesh(Fo(T,S),x,w.length);D&&(D.name="Basalt / "+S);let U=0;for(let[P,_,F]of w){let j=a.height(P,_),V=j-a.water(P);if(V<-F*.93||P>405&&P<448&&_>-76&&_<-29||Math.hypot(P,_)>200&&V>27)continue;let W=.81+.31*p(),q=Math.min(1,Math.max(0,.7-V*1.1)),H=(.054+.091*p())*(1-.38*q),I=T<0?.61+.52*p():.85+.4*p();if(b.makeRotationFromEuler(n.set(.52*p()-.26,p()*Yt,.58*p()-.29,"YXZ")),b.scale(r.set(F*(.89+p()*.35),F*I,F*(.8+p()*.27))),b.setPosition(P,j-(F>.46&&V>0?F*.09:0),-_),e.setRGB(H*W,H*.98,H*(.93+.14*q)),B||y&&P>7&&P<26&&_<4&&_>-7&&F>.27){let R=.5*F,G=a.height(P+R,_)-a.height(P-R,_),K=a.height(P,_+R)-a.height(P,_-R),N=J.MathUtils.clamp(K/F,-.42,.42),C=J.MathUtils.clamp(G/F,-.42,.42),O=new J.Matrix4().makeRotationFromEuler(new J.Euler(N*.69,0,C*.69));b.setPosition(0,0,0).premultiply(O),b.scale(r.set(.94,1,.9));let Z=j-(V>0?.062*F:.014*F);b.setPosition(P,Z,-_),e.multiplyScalar(V<0?1.12:.98),l.push({matrix:b.clone(),tint:e.clone(),p:new J.Vector3(P,Z+.26*F,-_),scale:F})}else D.setMatrixAt(U,b),D.setColorAt(U++,e);F>.46&&V>-.6&&Math.abs(P)<450?a.rocks.push([P,_,.63*F]):F>.14&&P>45&&P<426&&V>-.7*F&&V<.28&&(a.riffles??(a.riffles=[])).push([P,_,.59*F]),F>.045&&V>-.02&&Math.abs(P)<140&&Math.abs(_)<127&&h(P,_,F)}D&&(D.count=U,t.add(D))}s(Kt.filter((w,T)=>T%2),8,33),s(Kt.filter((w,T)=>!(T%2)),8,77);let d=[[-18,-1],[0,0],[-4,16.25],[9,30]];function m(w,T,S){for(let B=1;B<d.length;B++){let[D,U]=d[B-1],[P,_]=d[B],F=P-D,j=_-U,V=Math.max(0,Math.min(1,((w-D)*F+(T-U)*j)/(F*F+j*j)));if(Math.hypot(w-D-F*V,T-U-j*V)<1+S)return!1}return!0}let u=[],c=[],f=[];for(let w=0;w<6100;w++){let T=w<2700?-11+p()*25:-36+p()*85,[S,B]=a.bank(T),D=S+B-1.6+p()*8.9,U=.023+Math.pow(p(),3)*.15;u.push([T,D,U])}for(let w=0;w<356;w++){let T=-144+310*p(),[S,B]=a.bank(T),D=S+(p()<.62?1:-1)*(B-4+12*p()),U=.11+Math.pow(p(),3)*.93;m(T,D,U)&&(U>.45?f:c).push([T,D,U])}for(let w=0;w<150;w++){let T=w<42?160:1020,S=(p()-.5)*T*2,B=(p()-.5)*T*2,[D,U]=a.bank(S);if(Math.abs(B-D)-U<11||Math.hypot(S,B)<34||S>370&&S<543&&B<5&&B>-190)continue;let P=(.0012+.003*p())*T;for(let _=0;_<5;_++){let F=S+(p()-.5)*P*5,j=B+(p()-.5)*P*2,V=P*(_?.22+.66*p():1);m(F,j,V)&&(Math.hypot(S,B)<85?f:c).push([F,j,V])}}s(f,3,138),s(c,1,933),s(u,0,225);let v=[],M=[];for(let[w,T,S]of Kt){if(w>100||a.height(w,T)<a.water(w)-.21)continue;let B=p()*Yt;for(let D=0;D<31;D++){let U=B+(p()-.5)*(D<23?2.75:Yt),P=S*(.54+.42*p())+p()*.48,_=Math.min(.405,S*(.047+.29*p()**3)),F=w+P*Math.cos(U),j=T+P*Math.sin(U);(m(F,j,_)||_<.18)&&(_>.123?v:M).push([F,j,_])}}for(let w=0;w<1070;w++){let T=-34+80*p(),[S,B]=a.bank(T),D=S+B+2.1+p()*9.3;p()>.2+a.cover(T,D)*.81&&M.push([T,D,.025+.133*p()**2])}s(v,2,71),s(M,0,268);let z=[],k=Pe(270197);for(let w=0;w<1880;w++){let T=(w%4===0?-1:1)*(77+k()*760),[S,B]=a.bank(T),D=S+(k()-.5)*B*2.17,U=a.height(T,D)-a.water(T);if(U<-.55||U>.95||Math.hypot(T-401,D+49)<37)continue;let P=.25+1.18*k()**3;for(let _=0;_<7;_++){let F=-k()*8.2*P,j=(k()-.5)*P*4.1,V=P*(_?.15+.48*k():1),W=a.height(T+F,D+j)-a.water(T+F);W>-.61*V&&W<1.24&&z.push([T+F,D+j,V])}}s(z,1,795);let L=new J.MeshBasicMaterial({transparent:!0,depthWrite:!1,color:395274,opacity:.72,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});L.onBeforeCompile=w=>{w.vertexShader=`varying vec2 footprint;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
footprint=uv*2.0-1.0;`),w.fragmentShader=`varying vec2 footprint;
`+w.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a *= 1.0-smoothstep(.21,1.0,dot(footprint,footprint));`)};let A=new J.Mesh(Do(o,g,i),L);return A.name="Basalt / contact shade",t.add(A),Po(t,y,x,l)}function Ue(t,a){let p={value:0},o=_o(t,a),g=fe(t,a,p);return(i,h)=>{p.value=i,o(h),g(h)}}var lt=vt(require("three")),Dt=Math.PI*2,wt=2.39996323,X=([t,a,p],o,g,i=0)=>[t+Math.cos(o)*g,a+Math.sin(o)*g,p+i],yt=(t,a,p)=>t.map((o,g)=>o+(a[g]-o)*p),_t=[.072,.118,.035],$t=[.056,.139,.068],_e=[.331,.238,.099],pt=[0,0,-.038];function Co(t,a){let p=[],o=[],g=[];function i([l,e,n],r,s){p.push(l,n,-e);let d=.11+.89*Math.min(1,Math.max(0,n)*3.9);return o.push(...r.map(m=>m*s*d)),p.length/3-1}function h(l,e,n,r=_t){for(let s=0;s<2;s++){let d=s*1.571,m=i(X(l,d,-n),r,.61);i(X(l,d,n),r,.82),i(X(e,d,-n*.74),r,.84),i(X(e,d,n*.74),r,1.3),g.push(m,m+1,m+2,m+1,m+3,m+2)}}function x(l,e,n,r,s,d,m=1,u=.3){let c=X(l,e,n*.56,r*.6+n*u),f=i(l,d,m*.59);i(X(c,e+1.57,-s,-s*.31),d,m*.79),i(X(c,e+1.57,.1*s,.14*s),d,m*1.36),i(X(c,e+1.57,s,-s*.52),d,m*.56),i(X(l,e,n,r),d,m*1.05),g.push(f,f+1,f+2,f,f+2,f+3,f+1,f+2,f+4,f+2,f+3,f+4)}function b(l,e,n){let r=X(pt,l,e*.42,n*.8),s=X(pt,l,e,n);h(pt,r,.003),h(r,s,.002);let d=yt(_t,$t,a());for(let m=0;m<6;m++){let u=yt(r,s,m*.159);for(let c of[-1,1]){let f=1-m*.13,v=l+c*(1.1-.08*m),M=X(u,v,.075*f,.028*f),z=yt(u,M,.5),k=i(u,d,.77);i(X(z,v+1.57,-.01*f,.006),d,1.26),i(X(z,v+1.57,.01*f,-.001),d,.69),i(M,d,1.43),g.push(k,k+1,k+2,k+1,k+2,k+3)}}x(s,l,.041,.01,.011,d)}if(t==="rowan"){for(let l=0;l<5;l++)b(l*wt,.092+.137*a(),.15+.16*a());for(let l=0;l<6;l++)x(pt,1+l*wt,.12+.08*a(),.04+.085*a(),.009,_t,.82,.17)}if(t==="lupine"){let l=X(pt,.82,.049,.333),e=X(l,.6,.054,.369);h(pt,l,.006),h(l,e,.004);for(let r=0;r<7;r++){let s=r*wt,d=yt(pt,l,.23+r*.127),m=X(d,s,.088+.075*a(),.1+.067*a());h(d,m,.0032,$t);for(let u=0;u<7;u++){let c=u*Dt/7+s;x(m,c,.065+.038*a(),.024+.034*Math.sin(c-s)+.012*a(),.014,$t,.76+.51*a())}}let n=yt([.18,.117,.35],[.178,.194,.423],a());for(let r=0;r<47;r++){let s=r/47,d=r*wt,m=yt(l,e,.43+.57*s),u=1.07-.71*s*s,c=.77+.34*a(),f=yt(n,[.53,.5,.67],s*s),v=X(m,d,.012*u,-.004),M=i(m,f,.44);i(X(v,d+1.57,-.012*u,.006),f,c),i(X(v,d+1.57,.012*u,.006),f,c*.74),i(X(m,d,.014*u,.024*u),f,1.48*c),i(X(v,d,.013*u,.009),[.616,.59,.71],c),i(X(m,d,.022*u,-.007),f,.49),g.push(M,M+1,M+2,M+1,M+2,M+3,M+1,M+4,M+5,M+2,M+4,M+5,M+1,M+2,M+4)}}if(t==="daisy"){b(.68,.16,.22),b(4.02,.15,.27);for(let l=0;l<3;l++){let e=wt*l,n=X(pt,e,.055+.123*a(),.384+.201*a());h(pt,n,.0028);for(let m=0;m<3;m++)x(yt(pt,n,.34+m*.154),m*wt+e,.052,.047,.011,_t);let r=i(X(n,e,0,.006),[.61,.344,.041],1),s=Dt*a(),d=[.77,.755,.67];for(let m=0;m<9;m++){let u=s+m*Dt/9,c=.008*Math.sin(u-e),f=X(n,u,.005,c*.26),v=X(n,u,.019+.006*a(),c+.003),M=i(f,d,.65);i(X(v,u+1.57,-.005),d,.78),i(X(v,u+1.57,.005,.002),d,1);let z=i(f,_e,1);i(X(n,u+Dt/9,.005,.002*Math.sin(u+Dt/9-e)),_e,1),g.push(M,M+1,M+2,r,z,z+1)}}}if(t==="oats"){let l=yt([.19,.135,.046],[.42,.322,.149],a());for(let e=0;e<3;e++){let n=wt*e,r=X(pt,n,.021+.06*a(),.234+.166*a()),s=X(r,n,.038+.086*a(),.134+.097*a()),d=X(s,n,.068,.131);h(pt,r,.003),h(r,s,.0026,l),h(s,d,.0023,l);for(let m=0;m<10;m++){let u=n+m*wt,c=yt(s,d,m*.105),f=X(c,u,.009+.023*a(),.034+.016*a()),v=i(c,l,.69);i(X(f,u+1.57,-.003,-.019),l,1.36),i(X(f,u+1.57,.002,-.012),l,1),i(f,l,1.23),g.push(v,v+1,v+2,v+1,v+2,v+3)}}for(let e=0;e<13;e++){let n=e*wt,r=a()<.25?l:_t,s=X(pt,n,.029+.044*a(),.115+.126*a()),d=X(s,n,.039+.085*a(),.15-.23*a()),m=i(X(pt,n+1.57,-.009),r,.25);i(X(pt,n+1.57,.009),r,.39),i(X(s,n+1.57,-.006),r,1.34),i(X(s,n+1.57,.006),r,.82),i(d,r,1.07),g.push(m,m+1,m+2,m+1,m+2,m+3,m+2,m+3,m+4)}}let y=new lt.BufferGeometry;return y.setAttribute("position",new lt.Float32BufferAttribute(p,3)),y.setAttribute("color",new lt.Float32BufferAttribute(o,3)),y.setIndex(g),y}function Ce(t,a){let p=1853169,o=()=>(p=Math.imul(1664525,p)+1013904223>>>0)/4294967296,g={lupine:[],daisy:[],oats:[],rowan:[]},i=a.rocks.filter(([n,r])=>n>-27&&n<34&&r>-4&&r<35);function h(n,r,s,d,m,u){let c=o()*Dt;for(let f=0;f<d;f++){let v=c+f*wt+o()*.82,M=m*Math.sqrt(f/d),z=r+M*Math.cos(v),k=s+M*Math.sin(v),L=a.height(z,k);if(L-a.water(z)<.166||Math.hypot(z,k)<.68||Math.hypot(z+4,k-16.25)<.48||i.some(([w,T,S])=>(w-z)**2+(T-k)**2<S*S*1.29))continue;let A=u*(.68+.51*o())*(1-.18*M/m);k>4.5&&n!=="rowan"||g[n].push([z,L,-k,k>4.5?A*.68:A])}}for(let[n,r,s]of[[-10.68,18.64,1.13],[-9.93,19.46,.98],[-8.4,14.77,.94],[-3.2,19.2,.85],[.41,17.98,1.04],[1,18.33,.97],[4.1,14.4,.89],[-8.8,8.12,.89],[-13.8,9.7,.81],[4.81,4.42,.67],[9.4,6.5,.72],[12.3,27.6,.92],[7.3,29.04,.95],[5.28,26.32,.95],[-21.1,2.7,.8],[-12,2.31,.72]])h("lupine",n,r,3+Math.floor(3*o()),.46,s),h("rowan",n-.23,r+.24,4,.71,.96*s),h("oats",n+.26,r-.21,5,.64,s);for(let[n,r]of[[-12.4,17.39],[-11.6,15.3],[-8.9,18.9],[-6,15.4],[-.32,15.92],[1.25,17.35],[2.79,1.12],[4.4,2.02],[5.83,.48],[10.53,1.4],[-12,-.18],[-21,1.3]])h("daisy",n,r,4,.43,r<3?.54:1.03),h("rowan",n,r,5,.6,r<3?.54:1.03);for(let[n,r,s]of i)if(!(r<-.94))for(let d=0;d<3;d++){let m=.11+o()*3,u=1.35*s+.16,c=n+u*Math.cos(m),f=r+u*Math.sin(m);h(d?"rowan":"oats",c,f,5,.46,.52+.43*o())}for(let n=0;n<92;n++){let r=o()*28-16,s=n<39?13.7+o()*7.9:o()*26+4;n%4===0&&h("daisy",r,s,4,.65,.96),h("oats",r,s,5,.94,.84+.47*o()),n%2&&h("rowan",r,s,4,.74,1.12)}for(let n=0;n<68;n++){let r=n<32?o()*14-1:o()*37-21,s=.37+o()**1.48*5.16,d=.24+.41*o()+.066*s;h(n%3?"rowan":"oats",r,s,3,.31,d)}let x={value:0},b=new lt.MeshBasicMaterial({vertexColors:!0,side:lt.DoubleSide});b.customProgramCacheKey=()=>"krossaBotany",b.onBeforeCompile=n=>{n.uniforms.meadowTime=x,n.vertexShader=`uniform float meadowTime;
`+n.vertexShader.replace("#include <begin_vertex>",`
      vec3 anchor=instanceMatrix[3].xyz;
      float patchWind=sin(dot(anchor.xz,vec2(.53,-.27))-1.79*meadowTime+sin(anchor.z*.75));
      float ripple=sin(dot(anchor.xz,vec2(1.43,.72))-3.51*meadowTime);
      float tilt=.036+.062*patchWind+.038*ripple;
      float sway=max(0.,position.y);
      vec2 delta=vec2(tilt,.019*ripple-.017*patchWind)*sway*(.36+1.27*sway);
      vec3 transformed=position;
      transformed.xz+=vec2(dot(delta,instanceMatrix[0].xz),dot(delta,instanceMatrix[2].xz));
      transformed.y-=dot(delta,delta)*.68;
      transformed*=1.-smoothstep(20.,29.,distance(anchor,cameraPosition));
      vColor.rgb*=.94+.056*patchWind+.023*ripple;
    `)};let y=new lt.Matrix4,l=new lt.Color,e=new lt.Group;e.name="Krossá / riparian flora";for(let[n,r]of Object.entries(g))for(let s=0;s<3;s++){let d=r.filter((u,c)=>c%3===s);if(!d.length)continue;let m=new lt.InstancedMesh(Co(n,o),b,d.length);m.name="Krossá / "+n,d.forEach(([u,c,f,v],M)=>{let z=Dt*o(),k=v*(.88+.39*o()),L=k*Math.cos(z),A=k*Math.sin(z);y.set(L,0,A,u,0,v,0,c,-A,0,L,f,0,0,0,1),m.setMatrixAt(M,y);let w=.69+.52*o();l.setRGB(w*(.77+.52*o()),w,w*(.83+.28*o())),f<-4.5&&l.multiply(new lt.Color(.85,.6,.27)),m.setColorAt(M,l)}),e.add(m)}return t.add(e),(n,r)=>{x.value=n;let s=r.position;e.visible=Math.abs(s.x)<65&&Math.abs(s.z+13)<53&&s.y<38}}var it=vt(require("three"));async function Le(t,a){let p=44369,o=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296,{sin:g,cos:i,min:h,max:x}=Math;function b(m){let u=[],c=[],f=[],v=6+m,M=Array.from({length:v},()=>.76+o()*.36);for(let k=0;k<2;k++)for(let L=0;L<v;L++){let A=L*2*Math.PI/v+.09*o()+.11*k,w=M[L]*(k?.69+o()*.22:1);u.push(w*i(A),k?.31+.12*g(A)+.12*o():-.22,-w*g(A));let T=k?.67+o()*.41:.18;c.push(T,T,T);let S=(L+1)%v;k&&f.push(L,S,L+v,S,S+v,L+v,L+v,S+v,v*2)}u.push(-.07,.54,.019),c.push(1.23,1.24,1.25);let z=new it.BufferGeometry;return z.setAttribute("position",new it.Float32BufferAttribute(u,3)),z.setAttribute("color",new it.Float32BufferAttribute(c,3)),z.setIndex(f),z.computeVertexNormals(),z}let y=[b(0),b(1),b(2)],l=new it.MeshPhongMaterial({vertexColors:!0,shininess:32,specular:2304560});l.onBeforeCompile=m=>{m.uniforms.gravel={value:a.gritTexture},m.vertexShader=`varying vec3 stonePoint;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
stonePoint=(instanceMatrix*vec4(position,1.)).xyz;`),m.fragmentShader=`varying vec3 stonePoint; uniform sampler2D gravel;
`+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=.57+1.13*smoothstep(.03,.29,texture2D(gravel,(stonePoint.xz+stonePoint.y*.51)*5.6).r);`)};let e=new it.MeshBasicMaterial({color:198667,transparent:!0,opacity:.63,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});e.onBeforeCompile=m=>{m.vertexShader=`varying vec2 pShadow;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pShadow=uv*2.-1.;`),m.fragmentShader=`varying vec2 pShadow;
`+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a*=1.-smoothstep(.10,.93,dot(pShadow,pShadow));`)};let n=new it.PlaneGeometry(3.63,3.36);n.rotateX(-Math.PI/2);let r=[],s=new it.Matrix4,d=new it.Color;for(let m=-32;m<40;m+=4){a.busy()&&await a.breathe();let u=[],c=[],[f,v]=a.bank(m+2);for(let k=0;k<22;k++)c.push([m+o()*4,f+v+o()*5,.084+o()*.45]);for(let k=0;k<6700;k++){let[L,A,w]=c[k%c.length],T=m+4*o(),S=f+v-1.8+7.2*o();if(k>3750){let H=o()*6.283,I=w*Math.sqrt(o());T=L+I*i(H),S=A+.64*I*g(H)}let B=a.height(T,S),D=B-a.water(T);if(D<-.065||D>.755||a.cover(T,S)>.23)continue;let U=.41+.26*g(1.8*T-7*S+.6*g(4*T))+.13*g(16*T+10*S)+.12*i(.5*T+3*S);if(k<3750&&o()>.56+U)continue;let P=(.0058+o()**3*.029)*(.77+.87*U),_=(o()-.5)*2.1+.28*g(.3*T+S),F=.47+.51*o(),j=.43+.74*o(),V=P*i(_),W=P*g(_),q=(.015+.093*o()**2.45)*(D<.12?.64:1);u.push({x:T,y:S,z:B,s:P,q:F,v:j,a0:V,a1:W,lum:q})}let M=new it.InstancedMesh(y[(m+32)/4%3],l,u.length),z=new it.InstancedMesh(n,e,u.length);u.forEach(({x:k,y:L,z:A,s:w,q:T,v:S,a0:B,a1:D,lum:U},P)=>{s.set(B,0,D*T,k,0,w*S,0,A-6e-4,-D,0,B*T,-L,0,0,0,1),M.setMatrixAt(P,s);let _=o();M.setColorAt(P,d.setRGB(U*(.79+.45*_),U*(.95+.06*_),U*(1.14-.24*_))),s.setPosition(k-w*.14,A+.0024,-L+w*.15),z.setMatrixAt(P,s)}),t.add(M,z),r.push({x:m+2,y:f+v+2,pebbles:M,contact:z})}p=109774;for(let m=-160;m<440;m+=32){a.busy()&&await a.breathe();let u=new Map,c=m>=288&&m<=384?1350:420;for(let f=0;f<c;f++){let v=m+o()*32,[M,z]=a.bank(v),k=M+(o()-.5)*2.39*z,L=a.height(v,k)-a.water(v);if(L<-.13||L>1.18||a.cover(v,k)>.28||v>405||Math.abs(v)<44&&k>-14)continue;let A=Math.floor(k/32);u.has(A)||u.set(A,[]);let w=u.get(A),T=1.3+o()*6.5,S=.045+.173*o()**2,[B]=a.bank(v+3),D=(B-M)/3+(o()-.5)*.44;for(let U=0;U<32;U++){let P=o()**1.8,_=P*T,F=v-_,j=k-D*_+(o()+o()-1)*(.53+P*.89),V=(.028+S*o()**2)*(1.24-.68*P),W=a.height(F,j),q=W-a.water(F);if(q<-.37*V||q>1.45||a.cover(F,j)>.31)continue;let H=Math.atan(D)+(o()-.5)*2.47,I=.54+.47*o(),R=.53+.88*o(),G=V*i(H),K=V*g(H),N=.5*(a.height(F+V,j)-a.height(F-V,j)),C=.5*(a.height(F,j+V)-a.height(F,j-V)),O=(N*G+C*K)/V,Z=(N*K-C*G)*I/V;s.set(G,0,K*I,F,O,V*R,Z,W-.038*V,-K,0,G*I,-j,0,0,0,1);let Y=(.025+.134*o()**2)*(q<.085?.54:1),E=o();F>45&&V>.087&&q<.09&&(a.riffles??(a.riffles=[])).push([F,j,.82*V]),w.push([s.clone(),d.setRGB(Y*(.79+E*.51),Y,Y*(1.17-.38*E)).clone()])}}for(let[f,v]of u){if(!v.length)continue;let M=new it.InstancedMesh(y[Math.floor(o()*3)],l,v.length),z=new it.InstancedMesh(n,e,v.length);for(let k=0;k<v.length;k++){let[L,A]=v[k];M.setMatrixAt(k,L),M.setColorAt(k,A),L.elements[13]+=.006,z.setMatrixAt(k,L)}t.add(M,z),r.push({x:m+12,y:f*32+16,pebbles:M,contact:z,bar:!0})}}return(m,u)=>{let c=u.position;for(let f of r){let v=Math.hypot(f.x-c.x,f.y+c.z,c.y);f.pebbles.visible=v<(f.bar?95:31),f.contact.visible=v<(f.bar?66:16)}}}var st=vt(require("three")),Lo=`
uniform sampler2D source,depth;
uniform vec2 pixel,invScale;
uniform float zNear,zFar,focus,solar;
varying vec2 st;
float zAt(vec2 p){
  float d=textureLod(depth,p,0.).x;
  return (zNear*zFar)/(zFar-d*(zFar-zNear));
}
vec3 point(vec2 p){float z=zAt(p);return vec3((2.*p-1.)*invScale,-1.)*z;}
vec3 partial(vec2 axis,vec3 P){
  vec3 hi=point(st+axis)-P;
  vec3 lo=P-point(st-axis);
  return abs(lo.z)<abs(hi.z)?lo:hi;
}
float obscurance(vec3 P){
  float d=-P.z;
  if(d>1300.)return 1.;
  vec3 dx=partial(vec2(pixel.x,0.),P),dy=partial(vec2(0.,pixel.y),P);
  vec3 n=normalize(cross(dx,dy));
  float ao=0.;
  float footprint=2.*pixel.y*d*invScale.y;
  float radius=clamp(.53+(.0085*d),footprint*4.,max(footprint*21.,.97));
  float pixels=clamp(radius/footprint,5.,38.);
  float jitter=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));
  float theta=jitter*6.283;
  vec2 dir=vec2(cos(theta),sin(theta));
  for(int i=0;i<16;i++){
    float f=(float(i)+1.)/16.;
    vec2 du=pixel*round(dir*(1.+pixels*f*f));
    vec3 q=point(st+du)-P;
    float len=length(q);
    float h=max(dot(n,q)-max(.08*len,.22*footprint),0.)/max(.0001,len);
    ao+=h*(1.-smoothstep(0.,radius*1.48,len));
    dir=mat2(-.7373689,-.6754903,.6754903,-.7373689)*dir;
  }
  return 1.-min(.51,ao*.193)*(1.-smoothstep(70.,1100.,d));
}
void main(){
  if(textureLod(depth,st,0.).x>=1.){
    gl_FragColor=texture2D(source,st);
    #include <colorspace_fragment>
    return;
  }
  vec3 p=point(st);
  vec3 c=texture2D(source,st).rgb;
  vec3 avg=.25*(texture2D(source,st+pixel*vec2(1.4,0.)).rgb+texture2D(source,st-pixel*vec2(1.4,0.)).rgb+
    texture2D(source,st+pixel*vec2(0.,1.4)).rgb+texture2D(source,st-pixel*vec2(0.,1.4)).rgb);
  c+=clamp((c-avg)*.26,-.16*c,vec3(.018));
  float shade=obscurance(p);
  // Bright spray is translucent. Do not outline the submerged cliff through it.
  shade=mix(shade,1.,smoothstep(.06,.31,dot(c,vec3(.24,.64,.12))));
  if(focus>.1){
    // Finite aperture only for the two ground-level macro lenses.
    float radius=clamp(abs(1./max(.38,-p.z)-1./focus)*4.2,0.,5.5);
    vec3 blend=c;
    for(int i=0;i<12;i++){
      float a=float(i)*2.39996;
      vec2 du=sqrt((float(i)+.7)/12.)*radius*vec2(cos(a),sin(a));
      blend+=textureLod(source,st+du*pixel,0.).rgb;
    }
    c=mix(c,blend/13.,smoothstep(.31,1.6,radius)*.92);
    shade=mix(shade,1.,.32*smoothstep(.65,4.,radius));
  }
  c*=mix(vec3(.018,.025,.04),vec3(1.),shade);
  // Cool ambient light in the shadows and muted warm highlights.
  float lum=dot(c,vec3(.24,.64,.12));
  c*=mix(vec3(.94,1.035,1.116),vec3(1.035,1.042,.999),smoothstep(.018,.50,lum));
  c=mix(vec3(dot(c,vec3(.26,.61,.13))),c,1.057);
  c*=1.1;
  c=max(c,vec3(0.));
  c=c*(1.08+.12*c)/(1.+.295*c);
  c+=vec3(.0014,.0025,.0031);
  float daylight=smoothstep(-.19,.15,solar);
  float gold=1.-smoothstep(.02,.41,abs( solar ));
  c*=mix(vec3(.039,.072,.147),vec3(1.),daylight)*mix(vec3(1.),vec3(1.24,.78,.57),gold);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
}`;function Re(t,a,p){let o=new st.WebGLRenderTarget(1,1,{samples:Math.min(4,t.capabilities.maxSamples),depthTexture:new st.DepthTexture(1,1,st.UnsignedIntType),colorSpace:st.SRGBColorSpace,depthBuffer:!0}),g=new st.Scene,i=new st.OrthographicCamera(-1,1,1,-1,0,2),h={solar:{value:1},source:{value:o.texture},depth:{value:o.depthTexture},pixel:{value:new st.Vector2},focus:{value:0},invScale:{value:new st.Vector2},zNear:{value:1},zFar:{value:1e4}},x=new st.ShaderMaterial({depthTest:!1,depthWrite:!1,uniforms:h,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Lo}),b=new st.Mesh(new st.PlaneGeometry(2,2),x);b.frustumCulled=!1,g.add(b);function y(l,e,n=12){if(h.solar.value=Math.sin((n-6)*Math.PI/12),h.focus.value=e,!l){t.render(a,p);return}let r=t.getRenderTarget(),{width:s,height:d}=r||t.domElement;(s!==o.width||d!==o.height)&&o.setSize(s,d),h.pixel.value.set(1/s,1/d),h.invScale.value.set(1/p.projectionMatrix.elements[0],1/p.projectionMatrix.elements[5]),h.zNear.value=p.near,h.zFar.value=p.far;try{t.setRenderTarget(o),t.render(a,p)}finally{t.setRenderTarget(r)}t.render(g,i)}return y.prepare=()=>t.compile(g,i),y.depth=()=>o.depthTexture,y}var je=[[0,"草甸启程"],[6,"溯河而上"],[22,"双瀑环绕"],[37,"雪峰入云"],[52,"俯瞰河洲"],[64,"重返水面"],[75,"贴水入谷"],[88,"轻返草坡"]],Oe=[[0,-43,-30,.82,.9,5.3,57],[5,-34,-29,.8,.8,5.3,55],[9,-27,-22,1.26,3.4,4.1,56],[13,-21,-7,2.24,10.6,2.4,61],[17,-17,7,2.98,13.5,.4,63],[21,-14,16.7,2.29,4,1.8,59],[24,-9.6,18.7,2.09,-1.4,1.5,59],[27,1,17.9,3.38,-9.2,2.1,64],[31,44,10.5,7.6,-10,2.1,67],[35,141,-3,13.3,-8.8,1.4,67],[39,260,-8,13.2,-12.8,1.6,63],[43,335,-14,10.5,-24.2,5.1,64],[47,352,-30,11.5,-19.1,7.1,65],[51,362,-47,13.4,-2.5,6.6,70],[54,362,-59,17.7,11.4,2.1,71],[58,350,-70,33.4,19,-10,68],[62,325,-74,56,15,-14.3,69],[67,200,-57,96,6,-7.1,71],[73,-91,9,145,-3.6,-3.85,70],[78,-339,62,170,-3.7,-4.1,64],[81,-401,68,159,-3.3,-4.7,62],[85,-330,34,103,-4.4,-6.3,64],[89,-181,-6,45,-5.4,-5,65],[92,-91,-25,13.1,-1.6,-1.7,62],[94,-57,-29,3.9,-.2,2.5,60],[96,-43,-30,.82,.9,5.3,57]],zt=Oe.at(-1)[0],Ro=21,Mt=Oe.slice(0,-1).map(([t,...a])=>[(zt+t-Ro)%zt,...a]).sort((t,a)=>t[0]-a[0]);Mt.push([zt,...Mt[0].slice(1)]);var Ot=Mt.length-1;function Vo(t,a){let p=Mt[t?t-1:Ot-1],o=Mt[t],g=Mt[t<Ot?t+1:1],i=o[0]-p[0]+(t?0:zt),h=g[0]-o[0]+(t<Ot?0:zt),x=(o[a]-p[a])/i,b=(g[a]-o[a])/h;return x*b<=0?0:3*(i+h)/((2*h+i)/x+(h+2*i)/b)}var Ve=Mt.map((t,a)=>t.map((p,o)=>o?Vo(a,o):1));function Ie(t,a){let p=0;for(;p<Ot-1&&t>=Mt[p+1][0];)p++;let o=Mt[p],g=Mt[p+1],i=g[0]-o[0],h=Math.max(0,Math.min(1,(t-o[0])/i)),x=h*h*(3-2*h);function b(e){return o[e]+x*(g[e]-o[e])+i*h*(1-h)*((1-h)*Ve[p][e]-h*Ve[p+1][e])}let y=Math.PI/180,l=Math.max(.89,Math.min(1.95,a));return{x:b(1),y:b(2),z:b(3),yaw:b(4)*y,pitch:b(5)*y,fov:2*Math.atan(Math.tan(b(6)*.5*y)/l)/y}}async function Ne(t,a,p,o){let g=await fetch(a.url,{signal:p});if(!g.ok||!g.body)throw Error(t+" HTTP "+g.status);let i=g.body.pipeThrough(new TransformStream({transform(y,l){o(y.length),l.enqueue(y)}}));t.endsWith(".bin")&&(i=i.pipeThrough(new DecompressionStream("gzip")));let h=new Uint8Array(await new Response(i).arrayBuffer());if(h.length!==a.raw)throw Error("Incomplete asset "+t);if(t==="ground.bin"){let y=new Uint8Array(h.length),l=h.length/4;for(let e=0;e<y.length;e++)y[e]=h[e%4*l+(e>>>2)]+(e<4?0:y[e-4]);return y}if(!t.endsWith(".webp"))return h;let x=new Image,b=URL.createObjectURL(new Blob([h],{type:"image/webp"}));try{return x.src=b,await x.decode(),x}finally{URL.revokeObjectURL(b)}}var qe=[[-12.94,18.22,1.01,.032,-.113,.683,"草叶近景"],[13.08,-1.17,.826,-.1,-.132,.682,"黑石水线"],[-26.82,-25.92,.82,.055,-.082,.702,"冰河浅滩"],[-10.8,-10.9,5.05,1.328,-.039,.337,"风过草坡"],[352,-30,7.3,-.333,.124,.634,"双瀑潭"],[104,-18,74,-.103,.079,.454,"云中雪峰"]];function Ge(t){let{abs:a}=Math,p=new Map;for(let[g,i,h]of t.rocks)for(let x=Math.floor((g-h-.22)/5);x<=Math.floor((g+h+.22)/5);x++)for(let b=Math.floor((i-h-.22)/5);b<=Math.floor((i+h+.22)/5);b++){let y=x*1e4+b;p.has(y)||p.set(y,[]),p.get(y).push([g,i,(h+.21)**2])}function o(g,i,h){if(a(g)>4700||a(i)>4400)return null;let x=t.height(g,i);if(h!==void 0&&a(x-h)>.24||t.water(g)-x>.42)return null;let b=p.get(Math.floor(g/5)*1e4+Math.floor(i/5));if(b){for(let[y,l,e]of b)if((y-g)**2+(l-i)**2<e)return null}return x}return o}var It={"ground.bin":{raw:19899068,size:11713983},"scan.bin":{raw:270900,size:239336},"hiker.bin":{raw:392032,size:288651},"moss.webp":{raw:266196,size:266196},"cliff.webp":{raw:548262,size:548262},"grit.webp":{raw:297494,size:297494},"mossNormal.webp":{raw:604164,size:604164},"cliffNormal.webp":{raw:551250,size:551250},"gritNormal.webp":{raw:540760,size:540760},"cameras.json":{raw:249,size:249}};var{cos:Nt,sin:Ct,atan2:Ee,hypot:qt,abs:Lt}=Math,{clamp:St,damp:Oo}=Q.MathUtils,Qt=[...qe,[238,0,125,.45,-Math.PI/2,.96,"分汊正俯"],[29,-5.6,6.7,.16,-1.37,.99,"浅滩河床"]],Jt=["隔水黑岸","草甸望谷","分汊河洲","贴水双瀑","坡上回眸",...Qt.map(t=>t[6])];async function Io(t,a){let{x:p,y:o,z:g,w:i,h}=t,x=Q.MathUtils.smoothstep,b=new Float64Array(i),y=new Float64Array(i),l=new Float64Array(i);for(let e=0;e<i;e++)b[e]=50+p[e]*.001,y[e]=t.bank(p[e])[0],l[e]=x(Lt(p[e]),3250,4080);for(let e=0;e<h;e++){t.busy()&&await t.breathe();let n=o[e],r=13.692-n*.001;for(let s=0;s<i;s++){let d=Lt(n-y[s]);if(d<520&&!l[s])continue;let m=1-(1-l[s])*(1-x(d,520,1930));if(!m)continue;let u=s+e*i,c=1e3*(a(b[s],r)-.2237),f=(1-x(d,140,345))*(1-x(Lt(p[s]),3950,4900));g[u]+=(c-g[u])*m*(1-f)}}}async function No(t,a,p,o=!1,g,i){let h={},x=new AbortController,b=Object.values(It).reduce((C,O)=>C+O.size,0),y=0,l,e=-1;function n(C){y+=C,clearTimeout(l),l=setTimeout(()=>x.abort(),48e3);let O=Math.floor(y*100/b);O!==e&&(e=O,p("正在载入冰岛河谷　"+O+"%"))}try{n(0),await Promise.all(Object.keys(It).map(async C=>{h[C]=await Ne(C,{url:a[C],...It[C]},x.signal,n)}))}finally{clearTimeout(l),x.abort()}p("正在铺设河床、岩壁与草甸");let r={};for(let C of["moss","cliff","grit","mossNormal","cliffNormal","gritNormal"]){let O=r[C]=new Q.Texture(h[C+".webp"]);O.wrapS=O.wrapT=Q.RepeatWrapping,O.colorSpace=C.endsWith("Normal")?Q.NoColorSpace:Q.SRGBColorSpace,O.anisotropy=4,O.needsUpdate=!0}let s=JSON.parse(new TextDecoder().decode(h["cameras.json"])),d=0,m={busy:()=>o&&performance.now()>d,async breathe(){o?await new Promise(C=>requestAnimationFrame(C)):globalThis.scheduler?.yield?await globalThis.scheduler.yield():await new Promise(C=>setTimeout(C,0)),d=performance.now()+4}},u=await xe(h["ground.bin"],m);u.atmosphere=g,Object.assign(u,{scan:h["scan.bin"],cliffTexture:r.cliff,gritTexture:r.grit,cliffNormal:r.cliffNormal,gritNormal:r.gritNormal});let c=new Q.Scene,f=new Q.PerspectiveCamera(50,1,.12,14600);c.fog=new Q.FogExp2(11779782,8e-6);let v=new Q.DirectionalLight(16773589,1.7);v.position.set(.76,.79,-.65),c.add(v,new Q.HemisphereLight(15398143,9668217,1.8)),Object.assign(u,m),i&&Number.isFinite(i(50,13.692))&&await Io(u,i);let M=[];for(let C of[Ue,Ce,Le,be,Se])await new Promise(O=>setTimeout(O,0)),M.push(await C(c,u,r));let z=Re(t,c,f),k=Fe(c,u,h),L=Ge(u);for(let C of Object.keys(h))delete h[C];if(k(-1),o&&t.compileAsync){let C=t.getRenderTarget(),O=new Q.WebGLRenderTarget(4,4,{colorSpace:Q.SRGBColorSpace}),Z;try{t.setRenderTarget(O),z.prepare?.(),Z=t.compileAsync(c,f).catch(()=>{})}finally{t.setRenderTarget(C),O.dispose()}let Y=new Set(Object.values(r));c.traverse(ot=>{for(let ct of Object.values(ot.material?.uniforms||{}))ct.value?.isTexture&&ct.value.image&&!ct.value.isRenderTargetTexture&&Y.add(ct.value)});for(let ot of Y)await u.breathe(),t.initTexture(ot);await Z;let E=[];c.traverse(ot=>{ot.geometry&&ot.material&&E.push(ot)});let nt=new Q.WebGLRenderTarget(3,3,{colorSpace:Q.SRGBColorSpace}),ft=new Q.MeshBasicMaterial({colorWrite:!1,depthWrite:!1});try{for(let ot=0;ot<E.length;ot+=16){await new Promise(tt=>requestAnimationFrame(tt));let ct=t.getRenderTarget();try{t.setRenderTarget(nt);for(let tt of E.slice(ot,ot+16)){let dt=tt.frustumCulled,rt=tt.geometry,{start:ht,count:xt}=rt.drawRange,bt=tt.material;try{tt.frustumCulled=!1,tt.material=ft,rt.setDrawRange(0,0),t.render(tt,f)}finally{tt.material=bt,tt.frustumCulled=dt,rt.setDrawRange(ht,xt)}}}finally{t.setRenderTarget(ct)}}}finally{ft.dispose(),nt.dispose()}}let A=0,w=0,T=0,S=0,B=0,D=!1,U=!1,P=0,_=-1,F="",j=56,V=new Q.Vector2;function W(C){return C<5?2*Math.atan(18/s[C][2]/St(f.aspect,1.04,2.37))*180/Math.PI:(f.aspect<1?73:59)*Qt[C-5][5]}function q(C){if(Jt[C]){if(D=!0,U=!1,_=C,F=Jt[C],P=0,C<5){let[O,Z]=s[C];[A,w,T]=O,S=Ee(Z[1]-w,Z[0]-A),B=Ee(Z[2]-T,qt(Z[0]-A,Z[1]-w)),k(C)}else{let[O,Z,Y,E,nt]=Qt[C-5];A=O,w=Z,T=Math.max(u.height(A,w),u.water(A))+Y,S=E,B=nt,k(C===8?2:-1)}j=W(C)}}function H(){D=U=!1,_=-1,P=0,k(-1)}function I(){D||(D=!0,j=f.fov)}function R(){if(I(),U)return U=!1,!0;for(let C of[0,.65,1.5,3,6,12,24,46,80,120,160,230,320])for(let O=0;O<(C?24:1);O++){let Z=A+Nt(O*Math.PI/12)*C,Y=w+Ct(O*Math.PI/12)*C,E=L(Z,Y);if(E!=null)return A=Z,w=Y,T=E+1.63,P=0,U=!0,_=-1,k(-1),j=f.aspect<1?73:59,B=St(B,-.22,.22),!0}return!1}function G(C,O,Z,Y){let{keys:E,dx:nt,dy:ft,dt:ot,pulse:ct}=Z,tt=rt=>+E.has(rt);t.getDrawingBufferSize(V),f.aspect=V.x/V.y;let dt=0;if(Y){let rt=Y.position;A=rt.x,w=-rt.z,T=rt.y,f.fov=Y.fov,f.quaternion.copy(Y.quaternion);let ht=new Q.Euler().setFromQuaternion(f.quaternion,"YXZ");S=ht.y+Math.PI/2,B=ht.x}else if(D){S+=nt+ot*(tt("ArrowLeft")-tt("ArrowRight")),B=St(B+ft+.88*ot*(tt("ArrowUp")-tt("ArrowDown")),-Math.PI/2,Math.PI/2);let rt=tt("KeyW")-tt("KeyS")+ct,ht=tt("KeyD")-tt("KeyA"),xt=tt("KeyE")-tt("KeyQ"),bt=qt(rt,ht,xt),Ft=tt("ShiftLeft")||tt("ShiftRight");if(bt>.001){_>=0&&(k(-1),_=-1);let Bt=U?2.25:St(4+.38*(T-u.height(A,w)),4,76);Bt*=ot*(Ft?3:1)/Math.max(1,bt);let At=rt*(U?1:Nt(B)),Pt=Bt*(At*Nt(S)+ht*Ct(S)),Gt=Bt*(At*Ct(S)-ht*Nt(S));if(U){let Et=Math.max(1,Math.ceil(qt(Pt,Gt)/.12)),te=Pt/Et,ee=Gt/Et,We=A,Xe=w;for(let oe=0;oe<Et;oe++){let He=u.height(A,w);for(let[Wt,Xt]of[[te,ee],[te,0],[0,ee]])if(!(Lt(Wt)+Lt(Xt)<1e-7||L(A+Wt,w+Xt,He)==null)){A+=Wt,w+=Xt;break}}P+=qt(A-We,w-Xe)*4.4,dt=.018*Ct(P)}else A=St(A+Pt,-4700,4700),w=St(w+Gt,-4400,4400),T=St(T+Bt*(xt+Ct(B)*rt),Math.max(u.height(A,w)+1.16,u.water(A)+.62),1880)}U&&(T=Oo(T,u.height(A,w)+1.63,14,ot)),_<0&&(F=U?"河谷徒步":"河谷飞行"),f.fov=_>=0?W(_):j}else{let rt=(O+zt)%zt,ht=Ie(rt,f.aspect);({x:A,y:w,z:T,yaw:S,pitch:B}=ht),f.fov=ht.fov,F=je.reduce((xt,[bt,Ft])=>rt>=bt?Ft:xt,"")}return f.position.set(A,T+dt,-w),Y||f.rotation.set(B,S-Math.PI/2,0,"YXZ"),f.near=St((T-u.height(A,w))*.012,.105,3.5),f.updateProjectionMatrix(),"克罗萨　·　"+F}function K(C,O,Z,Y,E=!1){let nt=E?"克罗萨　·　"+F:G(C,O,Z,Y);v.position.copy(g.sun);for(let ft of M)ft(C,f);return g.place(f.position,.001,"valley"),z(!0,_===5?2.35:_===6?2.64:0,Z.hour),nt}function N(C,O){let Z=-O,Y=u.height(C,Z),[E,nt]=u.bank(C);return Math.abs(Z-E)<nt*1.05?Math.max(Y,u.water(C)):Y}return{cam:f,surface:N,rocks:u.rockSurfaces,frame:G,draw:K,depth:z.depth,resume:H,take:I,look:q,names:Jt,walkMode:R,get walking(){return U},get manual(){return D}}}

return module.exports.krossa;}