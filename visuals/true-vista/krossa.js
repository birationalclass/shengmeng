export default function prefab(T){const module={exports:{}},require=()=>T;
var He=Object.create;var _t=Object.defineProperty;var Ze=Object.getOwnPropertyDescriptor;var Ye=Object.getOwnPropertyNames;var Ke=Object.getPrototypeOf,$e=Object.prototype.hasOwnProperty;var Je=(t,a)=>{for(var u in a)_t(t,u,{get:a[u],enumerable:!0})},oe=(t,a,u,r)=>{if(a&&typeof a=="object"||typeof a=="function")for(let v of Ye(a))!$e.call(t,v)&&v!==u&&_t(t,v,{get:()=>a[v],enumerable:!(r=Ze(a,v))||r.enumerable});return t};var pt=(t,a,u)=>(u=t!=null?He(Ke(t)):{},oe(a||!t||!t.__esModule?_t(u,"default",{value:t,enumerable:!0}):u,t)),Qe=t=>oe(_t({},"__esModule",{value:!0}),t);var No={};Je(No,{krossa:()=>Io});module.exports=Qe(No);var Y=pt(require("three"));var ae=`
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
`;var ne=ae+`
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
`;function to(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function re(t){let u=to(741021),r=new Float32Array(256*256),v=new Float32Array(256*256),f=new Uint8ClampedArray(256*256*4),m=x=>x*x*(3-2*x);for(let x=8;x<=128;x*=2){let b=Float32Array.from({length:x*x},()=>u()-.5);for(let i=0;i<r.length;i++){let e=i%256*x/256,o=(i>>8)*x/256,n=Math.floor(e),s=(n+1)%x,l=Math.floor(o)*x,h=(l+x)%b.length,d=m(e-n),c=m(o-Math.floor(o)),p=(b[l+n]*(1-d)+b[l+s]*d)*(1-c)+(b[h+n]*(1-d)+b[h+s]*d)*c;r[i]+=p*8/x,v[i]+=p*(x<32?.18:.56)}}for(let x=0;x<r.length;x++){let b=x&65280;f[4*x]=128+780*(r[b|x+1&255]-r[b|x-1&255]),f[4*x+1]=128+780*(r[x+256&65535]-r[x-256&65535]),f[4*x+2]=128+225*r[x],f[4*x+3]=128+208*v[x]}let g=new t.DataTexture(new Uint8Array(f.buffer),256,256);return g.wrapS=g.wrapT=t.RepeatWrapping,g.magFilter=t.LinearFilter,g.minFilter=t.LinearMipmapLinearFilter,g.generateMipmaps=!0,g.anisotropy=8,g.needsUpdate=!0,g}function se(t){let u=new Float32Array(262144),r=1743;for(let g=4;g<=256;g*=2){let x=Float32Array.from({length:g*g},()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296-.5);for(let b=0;b<512;b++)for(let i=0;i<512;i++){let e=i*g/512,o=b*g/512,n=e|0,s=o|0,l=(n+1)%g,h=(s+1)%g;e-=n,o-=s,e*=e*(3-2*e),o*=o*(3-2*o),u[b*512+i]+=((x[s*g+n]*(1-e)+x[s*g+l]*e)*(1-o)+(x[h*g+n]*(1-e)+x[h*g+l]*e)*o)*(4/g)**.82}}let v=new Uint8ClampedArray(4*512*512),f=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let g=0;g<512*512;g++)v[g*4]=128+165*u[g],v[g*4+1]=59+f()*96;for(let g=0;g<6400;g++){let x=f()*512,b=f()*512,i=1.45+f()**3*7.3,e=f()*Math.PI,o=Math.cos(e)/i,n=Math.sin(e)/i,s=1+f()*.97,l=66+f()**1.75*118,h=f()*.29-.14;for(let d=Math.floor(b-1.32*i);d<=b+1.32*i;d++)for(let c=Math.floor(x-1.32*i);c<=x+1.32*i;c++){let p=(c-x)*o+(d-b)*n,y=((d-b)*o-(c-x)*n)*s,w=p*p+y*y+h*p*y*3;if(w>1.55)continue;let z=((d+512)%512*512+(c+512)%512)*4+1;w>1?v[z]*=.56+.8*(w-1):v[z]=l*(1.3-.54*w+.41*(c-x-d+b)/i+.22*f())}}let m=new t.DataTexture(new Uint8Array(v.buffer),512,512,t.RGBAFormat);return m.wrapS=m.wrapT=t.RepeatWrapping,m.minFilter=t.LinearMipmapLinearFilter,m.magFilter=t.LinearFilter,m.generateMipmaps=!0,m.needsUpdate=!0,m}function ie(t){let r=new Float32Array(262144),v=new Float32Array(512*512),f=2111919,m=()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296,g=new Uint8ClampedArray(4*512*512);for(let b=0;b<r.length;b++)v[b]=.23+.17*m();for(let[b,i,e]of[[5700,1.2,3.7],[1030,3.7,8.1],[222,8.1,17.7]])for(let o=0;o<b;o++){let n=512*m(),s=512*m(),l=i+(e-i)*m()**2,h=Math.PI*(m()-.5)*.85,d=.47+.49*m(),c=Math.sin(h),p=Math.cos(h),y=.14+.78*m()**1.82,w=l*(.34+.36*m());for(let z=Math.floor(n-l);z<=n+l;z++)for(let k=Math.floor(s-l);k<=s+l;k++){let B=(z-n)/l,S=(k-s)/l,M=p*B+c*S,T=(p*S-c*B)/d,A=1-M*M-T*T*(1+.23*M);if(A<=0)continue;let U=(z&511)+512*(k&511),D=w*Math.sqrt(A);D<=r[U]||(r[U]=D,v[U]=y*(.85+.14*m()+.11*M))}}for(let b=0;b<r.length;b++){let i=4*b,e=b&-512,o=r[e|b-1&511],n=r[e|b+1&511],s=r[b-512&r.length-1],l=r[b+512&r.length-1],h=Math.max(.21,1-.23*Math.max(0,o+n+s+l-4*r[b]));g[i]=128+68*(o-n),g[i+1]=128+68*(s-l),g[i+2]=255*v[b]*h,g[i+3]=22*r[b]}let x=new t.DataTexture(new Uint8Array(g.buffer),512,512);return x.wrapS=x.wrapT=t.RepeatWrapping,x.magFilter=t.LinearFilter,x.minFilter=t.LinearMipmapLinearFilter,x.generateMipmaps=!0,x.needsUpdate=!0,x}var Wt=ne+`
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
`;var et=pt(require("three"));var eo=pt(require("three"));function ce(t){function r(o){let n=o|0;return()=>((n=Math.imul(1664525,n)+1013904223|0)>>>0)/4294967296}let v=t.MathUtils.smoothstep;function f(){let o=r(14087),n=Float32Array.from({length:65536},o);function s(c,p){let y=Math.floor(c),w=Math.floor(p),z=y&255,k=w&255,B=y+1&255,S=w+1&255,M=(c-y)**2*(3-2*(c-y)),T=(p-w)**2*(3-2*(p-w));return(1-T)*((1-M)*n[256*k+z]+M*n[256*k+B])+T*((1-M)*n[256*S+z]+M*n[256*S+B])}let l=new Uint8Array(512*512*4),h=c=>Math.round(255*Math.min(1,Math.max(0,c)));for(let c=0;c<512;c++)for(let p=0;p<512;p++){let y=(p+.5)*102.4/512-51.2,w=(c+.5)*102.4/512-51.2,z=y+.24*w,k=w-.11*y,B=s(z*.062+7,k*.086),S=s(z*.22,k*.44+2),M=s(z*1.05,k*.72),T=k+1.74*S+.52*M+1.85*B,A=s(z*.081+13,(k+.95*B+.57*S+.13*M)*.83),U=s(z*.42+4,T*1.61+35),D=s(z*.099+54,k*.22+72),L=v(.27*B+.19*D+.43*A+.11*M,.235,.723),P=.1*B+.14*S+.35*A+.11*M+.13*U+.17*s(y*2.29,w*2.37),_=v(P,.246,.692),F=v(.37*s(z*.055,k*.063+3)+.15*D+.41*A+.07*U,.24,.77),V=4*(p+512*c);l[V]=h(_),l[V+1]=h(.06+.87*L+.13*(U-.5)),l[V+2]=h(F),l[V+3]=h(.56*S+.3*M+.14*U)}let d=new t.DataTexture(l,512,512);return d.wrapS=d.wrapT=t.RepeatWrapping,d.magFilter=t.LinearFilter,d.minFilter=t.LinearMipmapLinearFilter,d.generateMipmaps=!0,d.needsUpdate=!0,d}let m=`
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
`;function g(o,n,s,l){let h=r(s),d=[],c=[],p=[],y=[];for(let z=0;z<n;z++){let k=z*2.399963+h()*.95,B=Math.cos(k),S=Math.sin(k),M=Math.sqrt(h()),T=.14+.185*h()+.084*(1-M),A=h()<.071,U=A?.345+h()*.109:T,D=A?.04+h()*.24:.11+.33*h()+.48*M*M,L=A?.025:.032+.33*M*M+.22*h(),P=(h()-.5)*2.9,_=(h()-.5)*1.14,F=(A?81e-5:.0022+.0021*h())*l,V=A?.99:h(),C=.68+.57*h(),O=B*M*.068*l,G=S*M*.068*l,E=d.length/3;for(let I=0;I<=o;I++){let j=I/o,W=U*D*j*(.16+.84*j),$=k+_*j*j,R=O+Math.cos($)*W,N=G+Math.sin($)*W,X=U*(j-L*j*j*j*j)-.019*(1-j),K=$+P*j,tt=F*(.91+.28*Math.sin(3.8*j))*(1-.56*j);A&&(tt=F*(.76+1.95*v(j,.72,.83)));for(let ct of I===o?[0]:[-1,1])d.push(R,X,N),c.push(j,V,C,z*.582),p.push(-Math.sin(K),Math.cos(K),ct*tt,ct);if(I===o)break;let J=E+2*I;y.push(J,J+1,J+2),I<o-1&&y.push(J+1,J+3,J+2)}}let w=new t.BufferGeometry;return w.setAttribute("position",new t.Float32BufferAttribute(d,3)),w.setAttribute("leaf",new t.Float32BufferAttribute(c,4)),w.setAttribute("edge",new t.Float32BufferAttribute(p,4)),w.setIndex(y),w}let x=`
  attribute vec4 origin, traits;
  attribute vec4 leaf, edge;
  uniform vec2 fade;
  uniform sampler2D shadeField, clouds;
  uniform vec3 airSun;
  uniform float px;
  varying vec3 dye;
  varying vec2 fold;
  #include <fog_pars_vertex>
  ${m}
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
`,b=`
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
`;function i(o,n,s,l,h,d){let[c,p,y,w,z,k,B]=h,S=g(y,w,7021+251*d,B),M=new t.ShaderMaterial({side:t.DoubleSide,fog:!n.atlas,vertexShader:x,fragmentShader:b,defines:n.atlas?{ATLAS_MEADOW:1}:{},uniforms:{...t.UniformsUtils.clone(t.UniformsLib.fog),dusk:n.dusk||{value:0},stand:{value:n.stand},windClock:s,px:l,airSun:n.atmosphere.uniforms.airSun,clouds:n.grassCloud,shadeField:n.grassShade,fade:{value:new t.Vector2(z,k)}}}),T=new Map,A=[],U=Math.floor(c*c*p),D=new t.Group;D.name="Meadow / "+k+" m",o.add(D);function L(C,O){let G=r(Math.imul(C,73856093)^Math.imul(O,19349663)^Math.imul(1371+d,5711)),E=A.pop(),I=E?E.geometry:new t.InstancedBufferGeometry,j=Math.round(Math.sqrt(U)),W=Math.ceil(U/j);if(!E){for(let J in S.attributes)I.setAttribute(J,S.attributes[J]);I.setIndex(S.index);for(let J of["origin","traits"])I.setAttribute(J,new t.InstancedBufferAttribute(new Float32Array(W*j*4),4).setUsage(t.DynamicDrawUsage));I.boundingSphere=new t.Sphere}let $=I.attributes.origin,R=I.attributes.traits,N=0,X=1/0,K=-1/0;for(let J=0;J<W*j;J++){let ct=(C+(J%j+G())/j)*c,at=(O+((J/j|0)+G())/W)*c,mt=n.cover(ct,at);if(mt<.04||G()>1.16*mt)continue;let Q=n.height(ct,at),yt=(n.height(ct+.13,at)-Q)/.13,rt=(n.height(ct,at-.13)-Q)/.13;if(yt*yt+rt*rt>.86)continue;let ut=G()*6.283185,wt=Math.sqrt(((ct+4)*.6)**2+(at-16.25)**2),Mt=.82+.18*v(wt,.1,.62),Dt=(.78+.46*G())*(.56+.49*mt)*Mt*(d===4?.63:1);$.setXYZW(N,ct,Q,-at,Dt),R.setXYZW(N++,Math.cos(ut),Math.sin(ut),yt,rt),X=Math.min(Q,X),K=Math.max(Q,K)}let tt=E||new t.Mesh(I,M);return N?(I.instanceCount=N,$.needsUpdate=R.needsUpdate=!0,I.boundingSphere.center.set((C+.5)*c,(X+K)*.5,-(O+.5)*c),I.boundingSphere.radius=Math.hypot(c*.71,(K-X)*.5)+1.03,D.add(tt),tt):(A.push(tt),null)}let P,_,F=Math.ceil(k/c+.52),V=C=>{let O=n.atlas?1e3:1,G=C.position.x*O,E=-C.position.z*O;if(D.visible=C.position.y*O-n.height(G,E)<k+2,!D.visible)return;let I=Math.floor(G/c),j=Math.floor(E/c);if(!(P===I&&_===j)){P=I,_=j;for(let[W,$]of T){let R=Math.round(W/1e5),N=W-R*1e5;Math.hypot(R-I,N-j)<=k/c+1.42||($&&(D.remove($),A.push($)),T.delete(W))}for(let W=-F;W<=F;W++)for(let $=-F;$<=F;$++){if(Math.hypot(W,$)>k/c+1.42)continue;let R=I+W,N=j+$,X=R*1e5+N;T.has(X)||T.set(X,L(R,N))}}};return V.dispose=()=>{for(let C of[...T.values(),...A])C&&C.geometry.dispose();M.dispose(),S.dispose(),o.remove(D)},V}function e(o,n,s){n.stand=f(),n.grassShade={value:null},n.grassCloud={value:null};let l={value:6e-4},h=[[2,23,8,21,4.6,6.45,1.14],[4,17,6,19,10.8,15.8,1.38],[7,10.6,5,17,23,34,1.98],[14,3.7,3,17,39,65,2.61],[4,27,5,17,6,10.1,1.73]],d=n.atlas&&globalThis.matchMedia?.("(pointer: coarse)").matches,c=h.map((y,w)=>{let z=y.slice();return d&&(z[1]*=.56,z[6]*=1.21),i(o,n,s,l,z,w)}),p=y=>{l.value=2/(Math.max(700,innerHeight)*y.projectionMatrix.elements[5]);for(let w of c)w(y)};return p.dispose=()=>{c.forEach(y=>y.dispose()),n.stand.dispose()},p}return{grassesGLSL:m,addMeadow:e}}var{addMeadow:le,grassesGLSL:fe}=ce(eo);var oo=`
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
`,he=`
  float turbulence(vec2 p){
    return textureLod(clouds,p,0.).r;
  }
`+oo+`
  vec3 fogBank(vec3 c, vec3 ray, float d) {
    return fogBank(c,ray,d,vec3(.421,.474,.526));
  }
`;function dt(t,a,u){let r=Math.max(0,Math.min(1,(u-t)/(a-t)));return r*r*(3-2*r)}function ue(t,a){let u=dt(-49,-32,a),r=398.4-11.1*u+1.18*Math.sin(a*.51+1),v=Math.hypot((t-r)/(3.48+1.46*u+.57*Math.sin(a*.97)),Math.max(0,-48-a,a+32)*.25),f=Math.hypot((t-399.76-.26*(a+53))/7.35,(a+53)/6.8),m=Math.hypot((t-402.15)/5.9,(a+44.1)/4.73),g=.069*Math.sin(1.19*t+.89*a)+.067*Math.cos(.6*t-1.66*a)+.046*Math.cos(2.34*t+3.19*a),x=Math.min(f,m,v)+g;return{head:.61*dt(-34,-46,a)*(1-dt(1,1.65,x)),r:x}}function me(t){let{x:a,y:u,w:r,h:v,z:f,bio:m}=t;for(let g=0;g<v;g++){let x=u[g];if(!(x<-64||x>-30))for(let b=0;b<r;b++){let i=a[b];if(i<378||i>411)continue;let e=b+g*r,{head:o,r:n}=ue(i,x);if(n>=1.46||f[e]>9)continue;let s=t.water(i)+o,l=s+Math.min(.57,(n-.935)*2.84)+.094*Math.sin(3.1*i-1.93*x),h=(1-dt(1,1.46,n))*(1-dt(6.91,9,f[e]))*dt(-30,-36,x),d=l<f[e]?l:Math.min(l,f[e]+.32*dt(-36,-42,x));f[e]+=(d-f[e])*h,m[4*e]*=dt(.25,.94,f[e]-s),m[4*e+2]=Math.max(m[4*e+2],255*(1-dt(.02,.58,f[e]-s)))}}}function pe(t,a,u,r,v){for(let g=0;g<=110;g++)for(let x=0;x<=126;x++){let b=379+x*.25,i=-63+g*.288,e=a.length/3,{head:o,r:n}=ue(b,i),[s,l]=t.bank(b),h=(1-dt(.83,1.28,n))*dt(-33,-42,i),d=t.water(b)+o-.079*dt(.16,.004,o);a.push(b,d,-i),u.push(Math.min(3.1,d-t.height(b,i)),h,(i-s)*72/(45+.44*l),(i-s)/l),v.push(0,.21),x*g&&r.push(e-126-2,e-1,e,e-126-2,e,e-126-1)}}var de=`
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
`;function ao(t){let a=[],u=[];for(let r=0;r<t.length-1;r++){let v=t[r]>316&&t[r]<387?.24:t[r]>270?.48:.69,f=t[r]>-150&&t[r]<410?Math.ceil((t[r+1]-t[r])/v):1;for(let m=0;m<f;m++)a.push(r),u.push(m/f)}return a.push(t.length-2),u.push(1),r=>Float32Array.from(a,(v,f)=>r[v]+u[f]*(r[v+1]-r[v]))}function Ct(t,a){let u=Math.imul(t,702395091)^Math.imul(a,1052743021);return u=Math.imul(u^u>>>15,1597334677),(u^u>>>13)/2147483648}function Xt(t){return t*t*(3-2*t)}function lt(t){return Xt(Math.max(0,Math.min(1,t)))}function bt(t,a){let u=Math.floor(t),r=Math.floor(a),v=Xt(t-u),f=Xt(a-r);return(1-f)*((1-v)*Ct(u,r)+v*Ct(u+1,r))+f*((1-v)*Ct(u,r+1)+v*Ct(u+1,r+1))}function ve(t,a,u,r,v,f,m){let g=ao(t),x=g(t),b=a,i=g(u),e=g(r),o=g(v),n=x.length,s=b.length,l=new Float32Array(n*s),h=new Uint8Array(4*n*s);for(let d=0,c=0;d<n;d++){let p=x[d];for(;c<t.length-2&&t[c+1]<=p;)c++;let y=(p-t[c])/(t[c+1]-t[c]),w=1-y;for(let z=0;z<s;z++){let k=d+n*z,B=c+z*t.length,S=b[z];l[k]=f[B]*w+f[B+1]*y;for(let O=0;O<4;O++)h[k*4+O]=Math.round(w*m[B*4+O]+y*m[B*4+O+4]);let M=l[k]-i[d],T=S-e[d];if(p<-590||p>840||M<-.45||M>1.7||h[k*4]>126||Math.abs(T)>o[d]*1.38)continue;let A=lt((M+.45)/.4)*lt((1.7-M)/1.08)*lt((129-h[k*4])/110)*lt((1.38-Math.abs(T)/o[d])*5)*lt((p+590)/150)*lt((840-p)/210),U=lt((p-369)/11)*lt((421-p)/11)*lt((S+73)/10)*lt((-20-S)/11),D=T+.19*p+3.4*bt(p*.052,S*.067)+.52*bt(p*.157,S*.18),L=bt(.061*p,.19*D),P=bt(.118*p,.47*D),_=bt(p*.47+S*.14,S*.81-p*.24),F=Math.max(0,1-3.3*Math.abs(P+.32*L)),V=.256*L+.156*P-.157*F*F+.092*_+.059*bt(1.44*p,1.96*S),C=lt((Math.abs(p)-24)/36);if(l[k]+=A*(1-U)*(.48+.52*C)*V,p>316&&p<366&&S>-35&&S<-10){let O=lt((p-316)/17)*lt((366-p)/8),G=-21.56-.166*(p-348)+1.3*bt(.21*p,12)+.47*_+.28*P,E=.88+.38*bt(.24*p,31)+.042*Math.max(0,p-345),I=(S-G)/E,j=Math.min(0,i[d]-.089+.094*P+.098*_-l[k]);l[k]+=O*j*lt(1.22-(I>0?.4:.57)*Math.abs(I));let W=(S+26.75-.103*(p-348)+.71*bt(p*.24,18)+.23*_)/1.38;l[k]-=O*A*(.35+.12*P)*lt(1-.62*Math.abs(W))}}}return{x,y:b,stage:i,riverY:e,radius:o,z:l,bio:h,w:n,h:s}}function ge(t){let a=8,[u,r]=new Uint32Array(t.buffer,t.byteOffset,2);function v(c){let p=new Float32Array(t.buffer,t.byteOffset+a,c);return a+=4*c,p}if(t.length!==8+4*(u*4+r+u*r*2))throw Error("地形数据不完整");let{x:f,y:m,z:g,bio:x,w:b,h:i,stage:e,riverY:o,radius:n}=ve(v(u),v(r),v(u),v(u),v(u),v(u*r),t.subarray(a));function s(c,p){let y=0,w=c.length-1;for(;w>y+1;){let z=y+w>>1;c[z]>p?w=z:y=z}return y+Math.min(.999999,Math.max(0,(p-c[y])/(c[w]-c[y])))}function l(c,p,y){let w=s(f,c),z=s(m,p),k=w|0,B=z|0,S=k+B*b;w-=k,z-=B;let M=y?x:g,T=y?4:1;S*=T;let A=S+T,U=S+b*T,D=w+z<1?M[S]*(1-w-z)+M[A]*w+M[U]*z:M[U]*(1-w)+M[A]*(1-z)+M[U+T]*(w+z-1);return y?D/255:D}function h(c,p){let y=p|0;return c[y]+(c[y+1]-c[y])*(p-y)}let d={x:f,y:m,z:g,bio:x,w:b,h:i,stage:e,rocks:[],height:(c,p)=>l(c,p,!1),cover:(c,p)=>l(c,p,!0),water:c=>h(e,s(f,c)),bank:c=>{let p=s(f,c);return[h(o,p),h(n,p)]}};return me(d),d}function no(t){let u=new Uint8Array(1048576).fill(255);for(let[v,f,m]of t){if(Math.abs(v)>103||Math.abs(f)>103)continue;let g=512+5*v,x=512+5*f,b=Math.max(2,5*m);for(let i=Math.max(0,Math.floor(x-2.5*b));i<Math.min(1024,x+1.7*b);i++)for(let e=Math.max(0,Math.floor(g-2.8*b));e<Math.min(1024,g+1.7*b);e++){let o=(e-g)/b,n=(i-x)/b,s=.6*Math.exp(-.96*(o*o+n*n))+.34*Math.exp(-((o+.7)**2+(n+.55)**2)*.83);u[i*1024+e]=Math.min(u[i*1024+e],Math.round(255*(1-s)))}}let r=new et.DataTexture(u,1024,1024,et.RedFormat);return r.magFilter=et.LinearFilter,r.generateMipmaps=!0,r.minFilter=et.LinearMipmapLinearFilter,r.needsUpdate=!0,r}var ro=`
  attribute vec4 ecology;
  attribute float freeboard;
  varying float heightOnBar;
  varying vec4 flora;
  varying vec3 land, slope;
  #include <fog_pars_vertex>
  void main(){
    land=position; slope=normal; flora=ecology;
    heightOnBar=freeboard;
    vec4 mvPosition=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*mvPosition;
    #include <fog_vertex>
  }
`,so=`
  ${fe}
  uniform sampler2D moss,grit,cliff,clouds;
  uniform vec3 airSun;
  uniform sampler2D mossN,gritN,cliffN,occlusion;
  uniform float t;
  varying vec4 flora;
  varying vec3 land,slope;
  varying float heightOnBar;
  #include <fog_pars_fragment>
  float grain(vec3 c){return dot(c,vec3(.28,.57,.15));}
  ${he}
  void main(){
    vec3 n=normalize(slope);
    vec2 uv=land.xz;
    float d=distance(land,cameraPosition);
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
    float illumination=flora.w*flora.w*(.47+.86*light);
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
    color*=ao*(.51+.68*macro+.26*f);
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
    float hillside=smoothstep(29.,88.,d)*(1.-smoothstep(260.,880.,d))*grow;
    float dapple=texture2D(clouds,uv/143.+wind*.45).r;
    float opening=smoothstep(.42,.77,.69*dapple+.31*tuft);
    float roughPatch=smoothstep(.34,.66,.49*f+.24*tuft+.27*mottled);
    color*=mix(vec3(1.),mix(vec3(.46,.50,.61),vec3(.95,.90,.84),opening),hillside);
    color+=vec3(.055,.039,.015)*opening*opening*nl*hillside;
    color+=vec3(.014,.009,.003)*hillside*roughPatch;
    color*=1.-.19*hillside*smoothstep(.49,.74,.55*tuft+.45*f);
    color+=.044*vec3(1.,.83,.43)*fleck*nl*grow*(1.-meadow);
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
    color+=mossLine*rockFace*(1.-smoothstep(190.,387.,land.y))*(.3+.9*nl)*vec3(.053,.069,.012);
    float faceLight=smoothstep(-.57,.87,dot(n,normalize(vec3(-.22,.34,-.81))));
    color*=mix(vec3(1.),vec3(.59,.62,.68)+vec3(.67,.69,.68)*faceLight,rockFace);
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
`;async function io(t,a,u){let{w:r,h:v,x:f,y:m,z:g,bio:x}=a,b=80;for(let i=0;i<v-1;i+=b)for(let e=0;e<r-1;e+=b){let z=function(_,F,V){return Math.max(1,Math.min(8,Math.floor(w*(V-F)/(_[V]-_[F]))))};a.busy()&&await a.breathe();let o=Math.min(r-1,e+b),n=Math.min(v-1,i+b),s=o-e+1,l=[],h=[],d=[],c=[],p=[],y=Math.hypot((f[e]+f[o])/2,(m[i]+m[n])/2),w=y<42?.235:y<80?.65:y<200?1.9:y<570?2.4:y<1270?5.4:y<3600?10:24,[k,B]=a.bank((f[e]+f[o])*.5),S=f[e]<414&&f[o]>-148&&m[i]<k+B+16&&m[n]>k-B-16,M=f[e]<316||f[o]>387?.52:.32,T=S?1:z(f,e,o),A=S?Math.max(1,Math.floor(M*(n-i)/(m[n]-m[i]))):z(m,i,n),U,D=[];for(let _=i;_<=n;_++){let F=[],V=_===i||_===n;for(let C=e;C<=o;C++){if(!V&&C!==e&&C!==o&&((_-i)%A||(C-e)%T))continue;let O=C+_*r,G=Math.max(0,C-1),E=Math.min(r-1,C+1),I=Math.max(0,_-1),j=Math.min(v-1,_+1),W=(g[_*r+E]-g[_*r+G])/(f[E]-f[G]),$=(g[j*r+C]-g[I*r+C])/(m[j]-m[I]),R=1/Math.sqrt(1+W*W+$*$);F.push({i:C,idx:l.length/3}),l.push(f[C],g[O],-m[_]),p.push(g[O]-a.stage[C]),h.push(-W*R,R,$*R),d.push(x[O*4],x[O*4+1],x[O*4+2],x[O*4+3])}if(F.length===2&&s!==2&&!V){D.push(F);continue}if(U){let C=0,O=0;for(;C+1<U.length||O+1<F.length;){let G=U[C].idx,E=F[O].idx;if(O+1===F.length||C+1<U.length&&U[C+1].i<=F[O+1].i){let I=U[++C].idx;if(C===1&&O===0)for(let j of D)c.push(G,I,j[0].idx),G=j[0].idx;c.push(G,I,E)}else{let I=F[++O].idx;if(O===1&&C===0)for(let j of D)c.push(G,I,j[0].idx),G=j[0].idx;if(O===F.length-1&&C===U.length-1)for(let j of D)c.push(G,j[1].idx,E),G=j[1].idx;c.push(G,I,E)}}}U=F,D=[]}let L=new et.BufferGeometry;L.setAttribute("position",new et.Float32BufferAttribute(l,3)),L.setAttribute("normal",new et.Float32BufferAttribute(h,3)),L.setAttribute("freeboard",new et.Float32BufferAttribute(p,1)),L.setAttribute("ecology",new et.Uint8BufferAttribute(d,4,!0)),L.setIndex(c);let P=new et.Mesh(L,u);P.name="Krossá · "+e+"/"+i,t.add(P)}}async function xe(t,a,u){let r={value:0},v={value:se(et)};a.sediment=v.value;let f={...et.UniformsUtils.clone(et.UniformsLib.fog),t:r,clouds:v,stand:{value:a.stand},windClock:r,airSun:a.atmosphere.uniforms.airSun,moss:{value:u.moss},grit:{value:u.grit},cliff:{value:u.cliff},mossN:{value:u.mossNormal},cliffN:{value:u.cliffNormal},gritN:{value:u.gritNormal},occlusion:{value:no(a.rocks)}};a.grassCloud.value=v.value,a.grassShade.value=f.occlusion.value;let m=new et.ShaderMaterial({uniforms:f,vertexShader:ro,fragmentShader:so,fog:!0});return await io(t,a,m),g=>{r.value=g}}var ft=pt(require("three"));var Lt=[[[410.1,-53.6,2.67,31.56],[413,-53.6,2.77,31.65],[418,-53.2,3.24,31.83],[422,-52.4,3.19,32],[426,-52.2,2.85,32.35],[431,-52.55,3.21,32.93],[436,-53.22,2.89,33.52],[439,-53.03,2.58,33.8],[442,-51.9,2.35,33.96],[449,-50.94,2.82,35.86],[454,-51,2.71,36.92],[460,-53.68,2.23,37.85],[465,-54.89,2.95,38.92],[469,-54.56,2.6,39.64],[475,-55.3,2.18,40.84],[480,-57.7,2.09,41.57],[486,-62.3,1.82,42.21],[492,-66.6,1.55,42.58],[504,-71.1,.95,43.04]],[[413.1,-43.42,1.83,23.37],[415,-43.41,1.68,23.82],[418,-43.89,1.52,25.78],[419.6,-44.1,1.62,26.22],[422,-45.01,1.27,28.93],[424,-45.8,1.21,29.51],[427,-47.8,1.43,31.42],[430,-49.62,1.52,32.72],[432,-51.07,1.47,33]]];var kt=pt(require("three")),be=[[410.1,-53.58,31.56,5.1,4.18,.27,-.14,5.21,1],[410.18,-55.97,31.35,.93,4.6,-.45,-.25,5.26,.54],[410.13,-51.21,31.36,.96,3.44,.61,-.56,5.13,.47],[413.1,-43.46,23.37,3.43,4.73,-.23,-.28,14.68,.97],[413.16,-42.01,23.18,.81,5.51,.43,-.28,5.17,.62],[413.18,-45.03,23.14,.74,5.67,-.84,-.38,5.19,.48],[406.82,-44.06,15.32,2.65,3.89,-.87,.72,5.12,.91],[406.47,-42.53,15.18,1.47,3.18,.77,.19,5.16,.75],[406.17,-45.17,14.82,.74,3.26,-1.32,-.05,5.14,.4],[407.45,-56.38,24.23,.96,3.54,-.64,.44,5.18,.43]];function ye([,,t,,,,a,u]){return(a+Math.sqrt(a*a+19.62*(t-u)))/9.81}function we(t,a){let u=new kt.BufferGeometry;for(let[r,v,f]of t)u.setAttribute(r,new kt.Float32BufferAttribute(v,f));return u.setIndex(a),u.boundingSphere=new kt.Sphere(new kt.Vector3(404,17,49),35),u}function lo(){let t=[],a=[],u=[],r=[],v=[];for(let[f,m]of be.entries()){let[g,x,b,i,e,o,n,,s]=m,l=ye(m),h=Math.ceil(i*9),d=Math.ceil(l*46);for(let c=0;c<=d;c++)for(let p=0;p<=h;p++){let y=p/h-.5,w=y*i,z=w+f*5.35,k=.31*Math.sin(4.43*z)+.23*Math.sin(9.52*z)+.34*Math.cos(1.28*z),B=.27*Math.sin(2.41*z+.8)+.34*y,S=t.length/3,M=Math.max(0,c-1)*l/(d-1);t.push(g+(c===0?.29:0),b-.28*(2*y)**8,-(x+w)),a.push(-e-k,n-.12*k,-o-B),u.push(M,c/d,y*2,z),r.push(s),c*p&&v.push(S-h-2,S-h-1,S,S-h-2,S,S-1)}}return we([["position",t,3],["velocity",a,3],["flow",u,4],["mass",r,1]],v)}var fo=`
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
  }`,ho=`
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
  }`;function uo(t){let a=[],u=[],r=[],v=[],f=[];function m(x,b,i,e,o,n,s,l,h){let d=a.length/3,c=t();for(let[p,y]of[[-1,-1],[1,-1],[1,1],[-1,1]])a.push(x,i,-b),u.push(e,n,-o),r.push(s,l,h,c),v.push(p,y);f.push(d,d+1,d+2,d,d+2,d+3)}let g=()=>2*t()-1;for(let[x,b]of be.entries()){let[i,e,o,n,s,l,h,,d]=b,c=ye(b),p=Math.ceil(171*c*n*d);for(let y=0;y<p;y++){let w=g(),z=.5*n*w,k=z+x*5.35,B=.31*Math.sin(4.43*k)+.23*Math.sin(9.52*k)+.34*Math.cos(1.28*k),S=.12+.96*t()**2,M=y%4===0,T=l+.27*Math.sin(2.41*k+.8)+.17*w+g()*S,A=-s-B-.34+S*g(),U=M?.012+.044*t():(.032+.107*t()**1.45)*Math.min(1,.37+n*.23);m(i,e+z,o-.18*w**8,A,T,h+.53*g(),c,U,M?1:0)}}for(let[x,b,i,e]of[[400.13,-53.02,5.32,1],[401.76,-44,5.17,.71],[406.76,-43.79,15.2,.48],[407.38,-56.52,24.19,.23]]){for(let o=0;o<e*1360;o++){let n=t()*6.283,s=(.85+t()*4.69)*e,l=(1.91+t()**2*5.18)*Math.sqrt(e),h=o%4===1;m(x+g()*e*.98,b+g()*1.89*e,i,Math.cos(n)*s-1.31,Math.sin(n)*s,l,l*.208,(h?.079+.31*t():.012+.044*t()**1.6)*Math.sqrt(e),h?2:3)}for(let o=0;o<e*105;o++)m(x+g()*1.5*e,b+g()*2.3*e,i+.16,-.44+g()*.78,.49+g()*.76,.48+.72*t(),1.7+2.65*t(),(.71+t()*1.53)*e,4)}return we([["position",a,3],["velocity",u,3],["life",r,4],["corner",v,2]],f)}var mo=`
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
  }`,po=`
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
  }`;function Me(t,a,u){let r=a("Krossá · 越岩水流",lo(),fo,ho),v=a("Krossá · 飞溅与水雾",uo(u),mo,po);for(let f of[r,v])f.transparent=!0,f.depthWrite=!1,f.forceSinglePass=!0;for(let f of t.children)f.material===r&&(f.renderOrder=2),f.material===v&&(f.renderOrder=3)}function vo(t,a,u){let r=[],v=[],f=[1,2,3].map(i=>new ft.IcosahedronGeometry(1,i).attributes.position);function m(i,e,o,n,s,l,h=0){let d=f[s>3?2:s>1.1?1:0],c=u()*6.283,p=u()*1.6-.8,y=Math.cos(p),w=Math.sin(p),z=.67+.39*u(),k=.46+.28*u(),B=M=>Math.sign(M)*Math.pow(Math.abs(M),k),S=Math.max(Math.exp(-((e+54)**2)/23),Math.exp(-((e+43)**2)/15));for(let M=0;M<d.count;M++){let T=B(d.getX(M)),A=B(d.getZ(M)),U=B(d.getY(M)),D=Math.sin(3.7*T+c-2.9*A+.61*U),L=.052*Math.sin(4*T+5*A+c+4*U),P=n-o>7,_=.99+.12*D+L-.22*Math.exp(-13*Math.abs(D))-(P?.014:.13)*U,F=s*T*_,V=l*A*_,C=F*y-V*w,O=F*w+V*y,G=.5+.5*Math.min(1,Math.max(-1,(P?U*1.33:U)+.116*T-.13*A+.94*L)),E=o+(n-o)*G,I=P?.17*Math.sin(E*1.12+.35*e+c)+.077*Math.sin(E*3.9+c):0;r.push(i+C+h*(G-.5)+I,E,-e+O-.57*I),v.push((.47+.62*G)*z,S,.5+.5*D)}}m(415.1,-53.8,24.2,31.33,5.13,3.75,.55),m(414.4,-43.6,12,23.13,2.21,2.49,.61),m(410.1,-48.2,4.4,26.92,2.56,1.71,4.56),m(407.6,-57.4,4.7,16.55,1.9,2.13,.29),m(409.2,-40.6,4.3,11.1,2.26,1.64,-.61);for(let i=0;i<131;i++){let e=-24-u()*61;if(Math.abs(e+53.5)<2.93||Math.abs(e+43.5)<1.89)continue;let o=8+u()*22.4,n=396;for(;n<421&&a.height(n,e)<o;)n+=.36;if(n>=421)continue;let s=.44+u()*1.61,l=(o-4)*(.21+.18*u()),h=n-l+.77*s,d=s*(.65+.37*u()),c=Math.max(1,Math.floor((o-3.2)/(3.7+s)));for(let p=0;p<c;p++){let y=(o-3.2)/c,w=(p+.5)/c,z=s*(1.44-.54*w+.17*Math.sin(p+o));m(h+w*l,e+.23*Math.sin(p+n),3.19+p*y-.62,3.2+(p+1)*y+.18*s,z,d*(1.18-.29*w),l/c)}}for(let i=0;i<48;i++){let e=-38-24*u(),o=403+u()*10,n=a.height(o,e),s=.38+u()*.9;m(o,e,n-2*s,n+.63*s,s,s*.74,.36)}for(let i=0;i<209;i++){let e=385+u()*25,o=-32-u()*38;if(Math.abs(e-401)<5&&Math.abs(o+48.5)<9||a.height(e,o)>12)continue;let n=a.height(e,o),s=.07+u()**3*1.17;m(e,o,n-.53*s,n+.74*s,s,.75*s)}for(let i of Lt)for(let e=1;e<i.length;e++){let[o,n,s]=i[e-1],[l,h,d]=i[e];for(let c=0;c<10;c++){let p=u(),y=o+(l-o)*p,w=n+(h-n)*p+(c%2?1:-1)*(.64+u()*.83)*(s+(d-s)*p),z=a.height(y,w),k=.16+u()**2*.78;m(y,w,z-.72*k,z+(.38+.46*u())*k,k,k*.84,.03)}}m(409.15,-43.35,5.17,15.38,2.28,1.92,-1.5),m(407.32,-43.95,4.82,14.84,1.59,1.26,.24),m(406.24,-41.8,4.33,12.5,1.48,1.51,1.12),m(406.01,-45.25,4.38,10.82,1.77,1.18,.65),m(406.72,-43.28,13.2,15.46,1.42,.58,.01),m(405.54,-42.06,6.72,10.18,1.35,1.48,.37),m(408.12,-56.32,16.32,24.43,1.05,.77,1.86),m(406.2,-56.47,10.45,18.24,1.4,1.23,.65);for(let i=0;i<114;i++){let e=u(),o=401+u()*3.94,n=-59+e*21;if(Math.abs(n+53)<2.4||Math.abs(n+43.5)<1.84)continue;let s=a.height(o,n),l=.25+u()**1.8*1.78;s>14||m(o,n,s-l,s+1.44*l,1.26*l,.9*l,.66*l)}let g=new ft.BufferGeometry;g.setAttribute("position",new ft.Float32BufferAttribute(r,3)),g.setAttribute("weathering",new ft.Float32BufferAttribute(v,3)),g.computeVertexNormals();let x=new ft.ShaderMaterial({uniforms:{...ft.UniformsUtils.clone(ft.UniformsLib.fog),airSun:a.atmosphere.uniforms.airSun,scan:{value:a.cliffTexture},relief:{value:a.cliffNormal},grit:{value:a.gritTexture}},fog:!0,vertexShader:`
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
      }`}),b=new ft.Mesh(g,x);b.name="Falls / broken basalt",t.add(b)}function ke(t,a,u,r){vo(t,a,r),Me(t,u,r)}var go=pt(require("three"));var Te=()=>ie(go);var H=pt(require("three")),xo=2*Math.PI,At=(t,a,u)=>Math.min(u,Math.max(a,t));function bo(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}async function yo(t,a){let v=new Uint8Array(2097152),f=8,m=new Float32Array(1024*512).fill(12),g=new Float32Array(1024*512);for(let e=0;e<1024;e++){t.busy()&&await t.breathe();let o=(e+.5)/f-64,n=t.water(o);for(let s=0;s<512;s++){let l=4*(e+s*1024);v[l+1]=At(Math.round(36+61*(n-t.height(o,(s+.5)/f-60))),0,255)}}function x(e,o,n){let s=Math.max(0,Math.floor(e)-1),l=Math.min(1023,Math.ceil(e)+1),h=Math.max(0,Math.floor(o)-1),d=Math.min(511,Math.ceil(o)+1);for(let c=h;c<=d;c++)for(let p=s;p<=l;p++){let y=Math.sqrt((e-p)**2+(o-c)**2),w=p+c*1024;m[w]=Math.min(m[w],y),g[w]=Math.max(g[w],n*(1-.56*y))}}let b=[];a.traverse(e=>{e.isInstancedMesh&&e.name.startsWith("Basalt")&&b.push(e)});for(let e of b){let o=e.instanceMatrix.array,n=e.geometry.attributes.position,s=e.geometry.index?.array,l=new Float32Array(n.count*3),h=s?s.length:n.count;for(let d=0;d<e.count;d++){t.busy()&&await t.breathe();let c=d*16,p=o[c+12],y=-o[c+14];if(p<-70||p>70||y<-60||y>5)continue;let w=Math.hypot(o[c],o[c+1],o[c+2]);if(w<.12)continue;let z=Math.hypot(o[c+4],o[c+5],o[c+6]),k=o[c+13]-t.water(p);if(k<-z*1.24||k>z*.85)continue;let B=(t.water(p+1)-t.water(p-1))*.5,S=Math.max(1,w*.15*f);for(let T=0;T<n.count;T++){let A=n.getX(T),U=n.getY(T),D=n.getZ(T),L=o[c]*A+o[c+4]*U+o[c+8]*D,P=o[c+1]*A+o[c+5]*U+o[c+9]*D,_=-o[c+2]*A-o[c+6]*U-o[c+10]*D,F=l[3*T]=(p+L+64)*f-.5,V=l[3*T+1]=(y+_+60)*f-.5,C=l[3*T+2]=k+P-B*L;if(C<=0)continue;let O=Math.max(0,Math.floor(F-S)),G=Math.min(1023,Math.ceil(F+S)),E=Math.max(0,Math.floor(V-S)),I=Math.min(511,Math.ceil(V+S));for(let j=E;j<=I;j++)for(let W=O;W<=G;W++){let $=((W-F)**2+(j-V)**2)/(S*S),R=(W+j*1024)*4+2;v[R]=Math.min(255,Math.max(v[R],C*280*(1-$)))}}let M=At(w*.8,.14,1);for(let T=0;T<h;T+=3){let A,U;for(let D=0;D<3;D++){let L=T+D,P=T+(D+1)%3,_=3*(s?s[L]:L),F=3*(s?s[P]:P),V=l[_+2],C=l[F+2];if(V>0==C>0)continue;let O=V/(V-C),G=l[_]+O*(l[F]-l[_]),E=l[_+1]+O*(l[F+1]-l[_+1]);if(A===void 0){A=G,U=E;continue}let I=1+Math.floor(Math.hypot(G-A,E-U)*1.9);for(let j=0;j<=I;j++)x(A+(G-A)*j/I,U+(E-U)*j/I,M);break}}}}for(let e=1025;e<m.length-1024-1;e++)m[e]=Math.min(m[e],m[e-1]+1,m[e-1024]+1,m[e-1024-1]+1.414,m[e-1024+1]+1.414);for(let e=m.length-1024-2;e>1024;e--)m[e]=Math.min(m[e],m[e+1]+1,m[e+1024]+1,m[e+1024-1]+1.414,m[e+1024+1]+1.414);for(let e=1022;e>0;e--)for(let o=1;o<511;o++){let n=e+o*1024,s=.42*g[n+1]+.274*(g[n+1+1024]+g[n+1-1024]);g[n]=Math.max(g[n],s),v[4*n]=Math.round(255*(1-m[n]/12)),v[4*n+3]=Math.round(255*g[n])}let i=new H.DataTexture(v,1024,512);return i.magFilter=H.LinearFilter,i.minFilter=H.LinearMipmapLinearFilter,i.anisotropy=4,i.generateMipmaps=!0,i.needsUpdate=!0,i}function wo(t){let r=new Uint8Array(20480);for(let f=0;f<40;f++){let m=2*(f+.5)/40-1,g=5600*m*Math.abs(m),[x]=t.bank(g),b=t.water(g);for(let i=0;i<128;i++){let e=xo*((i+.5)/128-.5),o=Math.cos(e),n=Math.sin(e),s=0,l=3500;for(let d=44;d<3900;d*=1.32){let c=g+d*o,p=x+d*n;if(Math.abs(c)>5600||Math.abs(p)>5400)break;let y=(t.height(c,p)-b)/d;y>s&&(s=y,l=d)}let h=4*(i+f*128);r[h]=Math.round(255*s/Math.hypot(1,s)),r[h+1]=Math.min(255,Math.round(l*.072)),r[h+3]=255}}let v=new H.DataTexture(r,128,40);return v.wrapS=H.RepeatWrapping,v.magFilter=v.minFilter=H.LinearFilter,v.needsUpdate=!0,v}function Mo(t){let r=new Uint8Array(2101248),{x:v,y:f,z:m,stage:g,w:x}=t;for(let i=0,e=0;i<608;i++){let o=(i+.5)/4.5-74;for(;f[e+1]<o;)e++;let n=(o-f[e])/(f[e+1]-f[e]);for(let s=0,l=0;s<1728;s++){let h=(s+.5)/4.5+44;for(;v[l+1]<h;)l++;let d=(h-v[l])/(v[l+1]-v[l]),c=e*x+l,p=d+n<1?m[c]*(1-d-n)+m[c+1]*d+m[c+x]*n:m[c+x]*(1-d)+m[c+1]*(1-n)+m[c+x+1]*(d+n-1),y=g[l]*(1-d)+g[l+1]*d-p;r[2*(i*1728+s)]=At(Math.round(y*61+36),0,255)}}for(let[i,e,o]of t.rocks.concat(t.riffles||[])){if(i<43||i>428||e<-74||e>61||t.height(i,e)+o<t.water(i))continue;let n=(i-44)*4.5,s=(e+74)*4.5,l=4.5*o+.2;for(let h=Math.max(0,Math.floor(s-l*1.6));h<608&&h<s+l*1.6;h++)for(let d=Math.max(0,Math.floor(n-l*2.14));d<1728&&d<n+l*1.56;d++){let c=1-Math.hypot((d+.5-n)/l+.27,(h+.5-s)/l+.14)*.61,p=2*(h*1728+d)+1;r[p]=Math.max(r[p],Math.min(255,Math.round(c*354)))}}let b=new H.DataTexture(r,1728,608,H.RGFormat);return b.magFilter=H.LinearFilter,b.minFilter=H.LinearMipmapLinearFilter,b.generateMipmaps=!0,b.needsUpdate=!0,b}async function ko(t){let a=[],u=[],r=[],v=[];function m(x,b,i,e){let o=(t.height(x,b+e*6)-i)/6,n=(t.height(x,b+e*27)-i)/27,s=(t.height(x,b+e*94)-i)/94;return Math.min(1,Math.max(0,o*1.79,n*1.43,s))}for(let x=0;x<t.x.length;x++){t.busy()&&await t.breathe();let b=t.x[x],[i,e]=t.bank(b),o=t.water(b);for(let n=0;n<=128;n++){let s=i+e*(n/128-.5)*3.03,l=a.length/3,h=At(o-t.height(b,s),-2.7,3.58);if(a.push(b,o,-s),u.push(h,0,(s-i)*72/(45+.44*e),(s-i)/e),v.push(m(b,s,o,-1),m(b,s,o,1)),x*n){let d=l-128-1;r.push(d-1,l-1,l,d-1,l,d)}}}pe(t,a,u,r,v);for(let x of Lt){let b=1,i=Math.ceil((x.at(-1)[0]-x[0][0])/.33);for(let e=0;e<=i;e++){let o=x[0][0]+e/i*(x.at(-1)[0]-x[0][0]);for(;b<x.length-1&&o>x[b][0];)b++;let n=x[b-1],s=x[b],l=s[0]-n[0],h=c=>n[c]+(s[c]-n[c])*(o-n[0])/l,d=At(.29+(s[3]-n[3])/l,0,.97);for(let c=0;c<=16;c++){let p=c/8-1,y=a.length/3,w=h(1)+p*h(2)*1.27,z=h(3)-.39*p**8+.046*d*Math.sin(o*4.7+w*2.81);a.push(o,z,-w),u.push(At(z-t.height(o,w),0,.6),-d,0,0),e*c&&r.push(y-18,y-1,y,y-18,y,y-17)}}}let g=new H.BufferGeometry;for(g.setAttribute("position",new H.Float32BufferAttribute(a,3)),g.setAttribute("channel",new H.Float32BufferAttribute(u,4));v.length<a.length*2/3;)v.push(0,0);return g.setAttribute("bankSlope",new H.Float32BufferAttribute(v,2)),g.setIndex(r),g}var To=`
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
`,zo=`
    #include <logdepthbuf_fragment>
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`,So=`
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
  ${Wt}
  ${de}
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
`+zo;async function ze(t,a){let u={value:0},r={value:re(H)};function v(m,g,x,b,i={}){let e=new H.ShaderMaterial({vertexShader:x,fragmentShader:b,side:H.DoubleSide,fog:!0,uniforms:{...H.UniformsUtils.clone(H.UniformsLib.fog),uTime:u,tile:r,...i}}),o=new H.Mesh(g,e);return o.name=m,t.add(o),e}let f={value:await yo(a,t)};return v("Krossá · 冰河",await ko(a),To,a.atmosphere.glsl+`
`+So,{...a.atmosphere.uniforms,riverStones:{value:Te()},basaltSand:{value:a.gritTexture},basaltNormal:{value:a.gritNormal},ridge:{value:wo(a)},shoal:f,bed:{value:Mo(a)},grit:{value:a.sediment}}),ke(t,a,v,bo(51034)),(m,g)=>{u.value=m}}var ot=pt(require("three")),Se=[{x:0,y:0,yaw:0,feet:[[-.139,-.095],[.174,.095]]},{x:-4,y:16.25,yaw:.1,feet:[[.018,-.117],[.106,.145]]}];function Ae(t,a){let r=[],v=[],f=[];for(let g=0;g<=32;++g)for(let x=0;x<=32;++x){let b=(x/32-.5)*1.7,i=(g/32-.5)*1.4;r.push(b,a(b,i)+.012,-i);let e=.38*Math.exp(-((b/.45)**2+(i/.31)**2));for(let[s,l]of t)e+=.58*Math.exp(-(((b-s)/.16)**2+((i-l)/.078)**2));if(v.push(0,0,0,Math.min(.84,e)),x===32||g===32)continue;let o=g*33+x,n=o+32+1;f.push(o,o+1,n,o+1,n+1,n)}let m=new ot.BufferGeometry;return m.setIndex(f),m.setAttribute("position",new ot.Float32BufferAttribute(r,3)),m.setAttribute("color",new ot.Float32BufferAttribute(v,4)),new ot.Mesh(m,new ot.MeshBasicMaterial({transparent:!0,vertexColors:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}))}function De(t,a,u){let r=u["hiker.bin"],v=new DataView(r.buffer,r.byteOffset,r.byteLength),f=0,m=new ot.MeshLambertMaterial({vertexColors:!0}),g=Se.map(({x:o,y:n,yaw:s,feet:l},h)=>{let d=new ot.Group;d.name=h?"Trail · rest":"Trail · stride";let c=Math.cos(s),p=Math.sin(s),y=a.height(o,n),w=(L,P)=>a.height(o+L*c-P*p,n+L*p+P*c)-y,z=l.map(([L,P])=>w(L,P)-.011),k=v.getUint32(f,!0),B=v.getUint32(f+4,!0);f+=8;let S=new Float32Array(3*k),M=new Int8Array(3*k),T=new Float32Array(3*k),A=new Uint16Array(B),U=new ot.Color;for(let L=0;L<k;++L,f+=12){let P=3*L;for(let F=0;F<3;++F)S[P+F]=v.getInt16(f+2*F,!0)/16384,M[P+F]=v.getInt8(f+6+F);let _=z[S[P+2]>0?0:1];S[P+1]+=_*(1-ot.MathUtils.smoothstep(S[P+1],.17,.5)),U.setRGB(v.getUint8(f+9)/255,v.getUint8(f+10)/255,v.getUint8(f+11)/255).convertSRGBToLinear().toArray(T,P)}for(let L=0;L<B;++L,f+=2)A[L]=v.getUint16(f,!0);let D=new ot.BufferGeometry;return D.setAttribute("position",new ot.BufferAttribute(S,3)),D.setAttribute("normal",new ot.BufferAttribute(M,3,!0)),D.setAttribute("color",new ot.BufferAttribute(T,3)),D.setIndex(new ot.BufferAttribute(A,1)),d.add(new ot.Mesh(D,m),Ae(l,w)),d.position.set(o,y,-n),d.rotation.y=s,d.visible=!1,t.add(d),d}),x=new ot.Group,b=-4,i=16.25,e=a.height(b,i);return x.add(g[0].children[0].clone(),Ae(Se[0].feet,(o,n)=>a.height(b+o,i+n)-e)),x.position.set(b,e,-i),x.visible=!1,t.add(x),g.push(x),o=>g.forEach((n,s)=>{n.visible=s===o})}var Z=pt(require("three"));function Fe(t){function a(v){let f=v|0;return()=>(f=Math.imul(1664525,f)+1013904223|0,(f>>>0)/4294967296)}function u(v,f){let m=v<0?new t.OctahedronGeometry(1):new t.IcosahedronGeometry(1,v),g=m.attributes.position,x=[],b=a(f),i=.67+.19*b(),e=.31*(b()-.5),o=c=>Math.sign(c)*Math.pow(Math.abs(c),i);for(let c=0;c<g.count;c++){let p=o(g.getX(c)),y=o(g.getY(c)),w=o(g.getZ(c)),z=Math.abs(Math.sin(7*p-3*y+5*w+f)),k=v>=2?.035*Math.cos(18*p+9*y-15*w+f)-.093*Math.exp(-z*7):0,B=.96+.098*Math.sin(4*p+5*y-2*w+f)+.068*Math.cos(11*p-y+9*w+f)+k,S=Math.min(y,.78-.25*p-.19*w+k),M=Math.max(.19,Math.min(1,.52+S*.83))*(1+k*2.8);x.push(M,M,M),g.setXYZ(c,.79*p*B+e*S,.54*S*B+.22,.62*w*B+.07*p)}m.setAttribute("color",new t.Float32BufferAttribute(x,3)),m.computeVertexNormals();let n=m.attributes.normal,s=new t.Vector3,l=new t.Vector3,h=new Map,d=[];for(let c=0;c<g.count;c++){let p=[g.getX(c),g.getY(c),g.getZ(c)].map(y=>Math.round(y*1e4)).join("/");h.has(p)||h.set(p,new t.Vector3),d.push(h.get(p).add(l.fromBufferAttribute(n,c)))}for(let c of h.values())c.normalize();for(let c=0;c<g.count;c++)l.fromBufferAttribute(g,c),l.y=(l.y-.22)*1.4,s.fromBufferAttribute(n,c).lerp(d[c],.77).lerp(l.normalize(),v>=1?.13:.35).normalize(),n.setXYZ(c,s.x,s.y,s.z);return m}function r(v){if(!v)return null;let f=new DataView(v.buffer,v.byteOffset,v.byteLength);if(f.getUint32(0)!==1263686449)throw Error("Unknown boulder scan format");let m=[],g=4;for(let x=0;x<4;x++){let b=f.getUint32(g,!0),i=f.getUint32(g+4,!0);if(g+=8,b>65535||i>65535||g+8*b+6*i>v.byteLength)throw Error("Truncated scan");let e=new Float32Array(b*3),o=new Float32Array(b*3);for(let l=0;l<b;l++,g+=8){let h=3*l;e[h]=f.getInt16(g,!0)/3e4,e[h+1]=f.getInt16(g+2,!0)/3e4,e[h+2]=f.getInt16(g+4,!0)/3e4;let d=f.getInt16(g+6,!0)/2e4,c=t.MathUtils.smoothstep(e[h+1],-.12,.265),p=d*(.49+.66*c);o[h]=o[h+1]=o[h+2]=p}let n=new Uint16Array(i*3);for(let l=0;l<n.length;l++,g+=2)n[l]=f.getUint16(g,!0);let s=new t.BufferGeometry;s.setIndex(new t.BufferAttribute(n,1)),s.setAttribute("position",new t.BufferAttribute(e,3)),s.setAttribute("color",new t.BufferAttribute(o,3)),s.computeVertexNormals(),s.computeBoundingSphere(),m.push(s)}return m}return{stoneShape:u,readBoulder:r}}var Ht=2*Math.PI;function Pe(t){let a=t|0;return()=>(a=Math.imul(1664525,a)+1013904223|0,(a>>>0)/4294967296)}function Ao(t,a,u,r){let v=new Z.BufferGeometry;return v.setAttribute("position",new Z.Float32BufferAttribute(t,3)),a&&v.setAttribute("uv",new Z.Float32BufferAttribute(a,2)),r&&v.setAttribute("color",new Z.Float32BufferAttribute(r,3)),v.setIndex(u),v}var Zt=[[-13,-3,1.25],[-12,-3.68,.78],[4.3,-3.1,.45],[9.2,-1.64,.64],[16,-.69,.96],[18.1,-2.2,.51],[21,-.5,1.28],[-9,7,1.1],[-13,10,.62],[25,13,2.3],[-27,-19,3.42],[-26,-18,3],[-28,-21,2.86],[-12,-15,3.31],[-20,-38,3.67],[-23,-37,3.1],[-18,-36,3.35],[-14,-8,1.77],[12,34,1.76],[10,32,1.65],[7.35,30.35,1.31],[7,31,1.04],[-28,40,3.5],[-23,41,2.3],[36,17,2.26],[37,19,1.59],[48,34,3.06],[42,27,1.2],[64,-1,3.2],[51,-52,3.71],[54,-55,3.39],[19,-50,2.1],[-35,-15,2.54],[-36,-16,2.28],[-32,-36.8,4.04],[-30,-36,3.94],[-33,-36.5,3.45],[-31,-33,3.15],[-23,-26,3.21],[-23,-24,3.89],[-22,-22,4.28],[-18,-22,3.68],[409,-56,4],[409,-52,4.45],[408,-55,3.6],[407,-48,2.3],[408,-43,3.6],[403,-45,1.6],[402,-51,4],[401,-54,3.2],[400,-42,1.35]],{stoneShape:Do,readBoulder:Fo}=Fe(Z);function Po(t,a,u,r){if(!a||!r.length)return()=>{};let v=a.map((g,x)=>{let b=new Z.InstancedMesh(g,u,r.length);return b.name="Basalt / Boulder 01 / LOD "+x,b.instanceMatrix.setUsage(Z.DynamicDrawUsage),b.count=0,b.visible=!1,t.add(b),b}),f=[3.55,10.8,27.5];function m(g){let x=g?.4663/Math.tan(g.fov*Math.PI/360):1,b=!1;for(let i of r){let e=g?i.p.distanceTo(g.position)/(i.scale*x):8,o=0;for(;o<3&&e>f[o]*(i.level===o?1.14:1);)o++;o!==i.level&&(i.level=o,b=!0)}if(b){for(let i of v)i.count=0;for(let i of r){let e=v[i.level];e.setMatrixAt(e.count,i.matrix),e.setColorAt(e.count,i.tint),e.count++}for(let i of v)i.visible=i.count>0,i.visible&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0,i.computeBoundingSphere())}}return m(null),m}function Bo(t){let a=t.cliffTexture,u=new Z.MeshLambertMaterial({vertexColors:!0});return a&&(u.onBeforeCompile=r=>{r.uniforms.basaltScan={value:a},r.uniforms.airSun=t.atmosphere.uniforms.airSun,r.uniforms.basaltGrit={value:t.gritTexture||a},r.uniforms.basaltNormal={value:t.cliffNormal||a},r.uniforms.basaltBump={value:t.cliffNormal?1.4:0},r.vertexShader=`varying vec3 basaltCoord;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
basaltCoord = (instanceMatrix * vec4(position,1.0)).xyz;`),r.fragmentShader=`uniform sampler2D basaltScan, basaltGrit, basaltNormal;
       uniform float basaltBump;
       uniform vec3 airSun;
       varying vec3 basaltCoord;
       `+r.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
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
         + vec3(.068,.073,.076)*glint*(.13+.87*wet);`)}),u}function Uo(t,a){let u=Pe(41123),r=[],v=[],f=[];function m(M,T,A){let U=A>.39?3:1,D=U+1;for(let L=0;L<=U;L++)for(let P=0;P<=U;P++){let _=L/U,F=P/U,V=r.length/3,C=M+(_-.54)*A*2.4,O=T+(F-.53)*A*2.1;r.push(C,a.height(C,O)+Math.min(.031,A*.076),-O),v.push(_,F),L*P&&f.push(V-D-1,V-1,V,V-D-1,V,V-D)}}let g=Bo(a),x=new Z.Matrix4,b=Fo(a.scan),i=[];a.rockSurfaces=b;let e=new Z.Color,o=new Z.Euler,n=new Z.Vector3;function s(M,T,A){let U=b&&T>=8,D=U?null:new Z.InstancedMesh(Do(T,A),g,M.length);D&&(D.name="Basalt / "+A);let L=0;for(let[P,_,F]of M){let V=a.height(P,_),C=V-a.water(P);if(C<-F*.93||P>405&&P<448&&_>-76&&_<-29||Math.hypot(P,_)>200&&C>27)continue;let O=.81+.31*u(),G=Math.min(1,Math.max(0,.7-C*1.1)),E=(.054+.091*u())*(1-.38*G),I=T<0?.61+.52*u():.85+.4*u();if(x.makeRotationFromEuler(o.set(.52*u()-.26,u()*Ht,.58*u()-.29,"YXZ")),x.scale(n.set(F*(.89+u()*.35),F*I,F*(.8+u()*.27))),x.setPosition(P,V-(F>.46&&C>0?F*.09:0),-_),e.setRGB(E*O,E*.98,E*(.93+.14*G)),U||b&&P>7&&P<26&&_<4&&_>-7&&F>.27){let j=.5*F,W=a.height(P+j,_)-a.height(P-j,_),$=a.height(P,_+j)-a.height(P,_-j),R=Z.MathUtils.clamp($/F,-.42,.42),N=Z.MathUtils.clamp(W/F,-.42,.42),X=new Z.Matrix4().makeRotationFromEuler(new Z.Euler(R*.69,0,N*.69));x.setPosition(0,0,0).premultiply(X),x.scale(n.set(.94,1,.9));let K=V-(C>0?.062*F:.014*F);x.setPosition(P,K,-_),e.multiplyScalar(C<0?1.12:.98),i.push({matrix:x.clone(),tint:e.clone(),p:new Z.Vector3(P,K+.26*F,-_),scale:F})}else D.setMatrixAt(L,x),D.setColorAt(L++,e);F>.46&&C>-.6&&Math.abs(P)<450?a.rocks.push([P,_,.63*F]):F>.14&&P>45&&P<426&&C>-.7*F&&C<.28&&(a.riffles??(a.riffles=[])).push([P,_,.59*F]),F>.045&&C>-.02&&Math.abs(P)<140&&Math.abs(_)<127&&m(P,_,F)}D&&(D.count=L,t.add(D))}s(Zt.filter((M,T)=>T%2),8,33),s(Zt.filter((M,T)=>!(T%2)),8,77);let l=[[-18,-1],[0,0],[-4,16.25],[9,30]];function h(M,T,A){for(let U=1;U<l.length;U++){let[D,L]=l[U-1],[P,_]=l[U],F=P-D,V=_-L,C=Math.max(0,Math.min(1,((M-D)*F+(T-L)*V)/(F*F+V*V)));if(Math.hypot(M-D-F*C,T-L-V*C)<1+A)return!1}return!0}let d=[],c=[],p=[];for(let M=0;M<6100;M++){let T=M<2700?-11+u()*25:-36+u()*85,[A,U]=a.bank(T),D=A+U-1.6+u()*8.9,L=.023+Math.pow(u(),3)*.15;d.push([T,D,L])}for(let M=0;M<356;M++){let T=-144+310*u(),[A,U]=a.bank(T),D=A+(u()<.62?1:-1)*(U-4+12*u()),L=.11+Math.pow(u(),3)*.93;h(T,D,L)&&(L>.45?p:c).push([T,D,L])}for(let M=0;M<150;M++){let T=M<42?160:1020,A=(u()-.5)*T*2,U=(u()-.5)*T*2,[D,L]=a.bank(A);if(Math.abs(U-D)-L<11||Math.hypot(A,U)<34||A>370&&A<543&&U<5&&U>-190)continue;let P=(.0012+.003*u())*T;for(let _=0;_<5;_++){let F=A+(u()-.5)*P*5,V=U+(u()-.5)*P*2,C=P*(_?.22+.66*u():1);h(F,V,C)&&(Math.hypot(A,U)<85?p:c).push([F,V,C])}}s(p,3,138),s(c,1,933),s(d,0,225);let y=[],w=[];for(let[M,T,A]of Zt){if(M>100||a.height(M,T)<a.water(M)-.21)continue;let U=u()*Ht;for(let D=0;D<31;D++){let L=U+(u()-.5)*(D<23?2.75:Ht),P=A*(.54+.42*u())+u()*.48,_=Math.min(.405,A*(.047+.29*u()**3)),F=M+P*Math.cos(L),V=T+P*Math.sin(L);(h(F,V,_)||_<.18)&&(_>.123?y:w).push([F,V,_])}}for(let M=0;M<1070;M++){let T=-34+80*u(),[A,U]=a.bank(T),D=A+U+2.1+u()*9.3;u()>.2+a.cover(T,D)*.81&&w.push([T,D,.025+.133*u()**2])}s(y,2,71),s(w,0,268);let z=[],k=Pe(270197);for(let M=0;M<1880;M++){let T=(M%4===0?-1:1)*(77+k()*760),[A,U]=a.bank(T),D=A+(k()-.5)*U*2.17,L=a.height(T,D)-a.water(T);if(L<-.55||L>.95||Math.hypot(T-401,D+49)<37)continue;let P=.25+1.18*k()**3;for(let _=0;_<7;_++){let F=-k()*8.2*P,V=(k()-.5)*P*4.1,C=P*(_?.15+.48*k():1),O=a.height(T+F,D+V)-a.water(T+F);O>-.61*C&&O<1.24&&z.push([T+F,D+V,C])}}s(z,1,795);let B=new Z.MeshBasicMaterial({transparent:!0,depthWrite:!1,color:395274,opacity:.72,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});B.onBeforeCompile=M=>{M.vertexShader=`varying vec2 footprint;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
footprint=uv*2.0-1.0;`),M.fragmentShader=`varying vec2 footprint;
`+M.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a *= 1.0-smoothstep(.21,1.0,dot(footprint,footprint));`)};let S=new Z.Mesh(Ao(r,v,f),B);return S.name="Basalt / contact shade",t.add(S),Po(t,b,g,i)}function Be(t,a){let u={value:0},r=Uo(t,a),v=le(t,a,u);return(f,m)=>{u.value=f,r(m),v(m)}}var it=pt(require("three")),St=Math.PI*2,gt=2.39996323,q=([t,a,u],r,v,f=0)=>[t+Math.cos(r)*v,a+Math.sin(r)*v,u+f],vt=(t,a,u)=>t.map((r,v)=>r+(a[v]-r)*u),Ft=[.072,.118,.035],Yt=[.056,.139,.068],Ue=[.331,.238,.099],ht=[0,0,-.038];function _o(t,a){let u=[],r=[],v=[];function f([i,e,o],n,s){u.push(i,o,-e);let l=.11+.89*Math.min(1,Math.max(0,o)*3.9);return r.push(...n.map(h=>h*s*l)),u.length/3-1}function m(i,e,o,n=Ft){for(let s=0;s<2;s++){let l=s*1.571,h=f(q(i,l,-o),n,.61);f(q(i,l,o),n,.82),f(q(e,l,-o*.74),n,.84),f(q(e,l,o*.74),n,1.3),v.push(h,h+1,h+2,h+1,h+3,h+2)}}function g(i,e,o,n,s,l,h=1,d=.3){let c=q(i,e,o*.56,n*.6+o*d),p=f(i,l,h*.59);f(q(c,e+1.57,-s,-s*.31),l,h*.79),f(q(c,e+1.57,.1*s,.14*s),l,h*1.36),f(q(c,e+1.57,s,-s*.52),l,h*.56),f(q(i,e,o,n),l,h*1.05),v.push(p,p+1,p+2,p,p+2,p+3,p+1,p+2,p+4,p+2,p+3,p+4)}function x(i,e,o){let n=q(ht,i,e*.42,o*.8),s=q(ht,i,e,o);m(ht,n,.003),m(n,s,.002);let l=vt(Ft,Yt,a());for(let h=0;h<6;h++){let d=vt(n,s,h*.159);for(let c of[-1,1]){let p=1-h*.13,y=i+c*(1.1-.08*h),w=q(d,y,.075*p,.028*p),z=vt(d,w,.5),k=f(d,l,.77);f(q(z,y+1.57,-.01*p,.006),l,1.26),f(q(z,y+1.57,.01*p,-.001),l,.69),f(w,l,1.43),v.push(k,k+1,k+2,k+1,k+2,k+3)}}g(s,i,.041,.01,.011,l)}if(t==="rowan"){for(let i=0;i<5;i++)x(i*gt,.092+.137*a(),.15+.16*a());for(let i=0;i<6;i++)g(ht,1+i*gt,.12+.08*a(),.04+.085*a(),.009,Ft,.82,.17)}if(t==="lupine"){let i=q(ht,.82,.049,.333),e=q(i,.6,.054,.369);m(ht,i,.006),m(i,e,.004);for(let n=0;n<7;n++){let s=n*gt,l=vt(ht,i,.23+n*.127),h=q(l,s,.088+.075*a(),.1+.067*a());m(l,h,.0032,Yt);for(let d=0;d<7;d++){let c=d*St/7+s;g(h,c,.065+.038*a(),.024+.034*Math.sin(c-s)+.012*a(),.014,Yt,.76+.51*a())}}let o=vt([.18,.117,.35],[.178,.194,.423],a());for(let n=0;n<47;n++){let s=n/47,l=n*gt,h=vt(i,e,.43+.57*s),d=1.07-.71*s*s,c=.77+.34*a(),p=vt(o,[.53,.5,.67],s*s),y=q(h,l,.012*d,-.004),w=f(h,p,.44);f(q(y,l+1.57,-.012*d,.006),p,c),f(q(y,l+1.57,.012*d,.006),p,c*.74),f(q(h,l,.014*d,.024*d),p,1.48*c),f(q(y,l,.013*d,.009),[.616,.59,.71],c),f(q(h,l,.022*d,-.007),p,.49),v.push(w,w+1,w+2,w+1,w+2,w+3,w+1,w+4,w+5,w+2,w+4,w+5,w+1,w+2,w+4)}}if(t==="daisy"){x(.68,.16,.22),x(4.02,.15,.27);for(let i=0;i<3;i++){let e=gt*i,o=q(ht,e,.055+.123*a(),.384+.201*a());m(ht,o,.0028);for(let h=0;h<3;h++)g(vt(ht,o,.34+h*.154),h*gt+e,.052,.047,.011,Ft);let n=f(q(o,e,0,.006),[.61,.344,.041],1),s=St*a(),l=[.77,.755,.67];for(let h=0;h<9;h++){let d=s+h*St/9,c=.008*Math.sin(d-e),p=q(o,d,.005,c*.26),y=q(o,d,.019+.006*a(),c+.003),w=f(p,l,.65);f(q(y,d+1.57,-.005),l,.78),f(q(y,d+1.57,.005,.002),l,1);let z=f(p,Ue,1);f(q(o,d+St/9,.005,.002*Math.sin(d+St/9-e)),Ue,1),v.push(w,w+1,w+2,n,z,z+1)}}}if(t==="oats"){let i=vt([.19,.135,.046],[.42,.322,.149],a());for(let e=0;e<3;e++){let o=gt*e,n=q(ht,o,.021+.06*a(),.234+.166*a()),s=q(n,o,.038+.086*a(),.134+.097*a()),l=q(s,o,.068,.131);m(ht,n,.003),m(n,s,.0026,i),m(s,l,.0023,i);for(let h=0;h<10;h++){let d=o+h*gt,c=vt(s,l,h*.105),p=q(c,d,.009+.023*a(),.034+.016*a()),y=f(c,i,.69);f(q(p,d+1.57,-.003,-.019),i,1.36),f(q(p,d+1.57,.002,-.012),i,1),f(p,i,1.23),v.push(y,y+1,y+2,y+1,y+2,y+3)}}for(let e=0;e<13;e++){let o=e*gt,n=a()<.25?i:Ft,s=q(ht,o,.029+.044*a(),.115+.126*a()),l=q(s,o,.039+.085*a(),.15-.23*a()),h=f(q(ht,o+1.57,-.009),n,.25);f(q(ht,o+1.57,.009),n,.39),f(q(s,o+1.57,-.006),n,1.34),f(q(s,o+1.57,.006),n,.82),f(l,n,1.07),v.push(h,h+1,h+2,h+1,h+2,h+3,h+2,h+3,h+4)}}let b=new it.BufferGeometry;return b.setAttribute("position",new it.Float32BufferAttribute(u,3)),b.setAttribute("color",new it.Float32BufferAttribute(r,3)),b.setIndex(v),b}function _e(t,a){let u=1853169,r=()=>(u=Math.imul(1664525,u)+1013904223>>>0)/4294967296,v={lupine:[],daisy:[],oats:[],rowan:[]},f=a.rocks.filter(([o,n])=>o>-27&&o<34&&n>-4&&n<35);function m(o,n,s,l,h,d){let c=r()*St;for(let p=0;p<l;p++){let y=c+p*gt+r()*.82,w=h*Math.sqrt(p/l),z=n+w*Math.cos(y),k=s+w*Math.sin(y),B=a.height(z,k);if(B-a.water(z)<.166||Math.hypot(z,k)<.68||Math.hypot(z+4,k-16.25)<.48||f.some(([M,T,A])=>(M-z)**2+(T-k)**2<A*A*1.29))continue;let S=d*(.68+.51*r())*(1-.18*w/h);k>4.5&&o!=="rowan"||v[o].push([z,B,-k,k>4.5?S*.68:S])}}for(let[o,n,s]of[[-10.68,18.64,1.13],[-9.93,19.46,.98],[-8.4,14.77,.94],[-3.2,19.2,.85],[.41,17.98,1.04],[1,18.33,.97],[4.1,14.4,.89],[-8.8,8.12,.89],[-13.8,9.7,.81],[4.81,4.42,.67],[9.4,6.5,.72],[12.3,27.6,.92],[7.3,29.04,.95],[5.28,26.32,.95],[-21.1,2.7,.8],[-12,2.31,.72]])m("lupine",o,n,3+Math.floor(3*r()),.46,s),m("rowan",o-.23,n+.24,4,.71,.96*s),m("oats",o+.26,n-.21,5,.64,s);for(let[o,n]of[[-12.4,17.39],[-11.6,15.3],[-8.9,18.9],[-6,15.4],[-.32,15.92],[1.25,17.35],[2.79,1.12],[4.4,2.02],[5.83,.48],[10.53,1.4],[-12,-.18],[-21,1.3]])m("daisy",o,n,4,.43,n<3?.54:1.03),m("rowan",o,n,5,.6,n<3?.54:1.03);for(let[o,n,s]of f)if(!(n<-.94))for(let l=0;l<3;l++){let h=.11+r()*3,d=1.35*s+.16,c=o+d*Math.cos(h),p=n+d*Math.sin(h);m(l?"rowan":"oats",c,p,5,.46,.52+.43*r())}for(let o=0;o<92;o++){let n=r()*28-16,s=o<39?13.7+r()*7.9:r()*26+4;o%4===0&&m("daisy",n,s,4,.65,.96),m("oats",n,s,5,.94,.84+.47*r()),o%2&&m("rowan",n,s,4,.74,1.12)}for(let o=0;o<68;o++){let n=o<32?r()*14-1:r()*37-21,s=.37+r()**1.48*5.16,l=.24+.41*r()+.066*s;m(o%3?"rowan":"oats",n,s,3,.31,l)}let g={value:0},x=new it.MeshBasicMaterial({vertexColors:!0,side:it.DoubleSide});x.customProgramCacheKey=()=>"krossaBotany",x.onBeforeCompile=o=>{o.uniforms.meadowTime=g,o.vertexShader=`uniform float meadowTime;
`+o.vertexShader.replace("#include <begin_vertex>",`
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
    `)};let b=new it.Matrix4,i=new it.Color,e=new it.Group;e.name="Krossá / riparian flora";for(let[o,n]of Object.entries(v))for(let s=0;s<3;s++){let l=n.filter((d,c)=>c%3===s);if(!l.length)continue;let h=new it.InstancedMesh(_o(o,r),x,l.length);h.name="Krossá / "+o,l.forEach(([d,c,p,y],w)=>{let z=St*r(),k=y*(.88+.39*r()),B=k*Math.cos(z),S=k*Math.sin(z);b.set(B,0,S,d,0,y,0,c,-S,0,B,p,0,0,0,1),h.setMatrixAt(w,b);let M=.69+.52*r();i.setRGB(M*(.77+.52*r()),M,M*(.83+.28*r())),p<-4.5&&i.multiply(new it.Color(.85,.6,.27)),h.setColorAt(w,i)}),e.add(h)}return t.add(e),(o,n)=>{g.value=o;let s=n.position;e.visible=Math.abs(s.x)<65&&Math.abs(s.z+13)<53&&s.y<38}}var st=pt(require("three"));async function Ce(t,a){let u=44369,r=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,{sin:v,cos:f,min:m,max:g}=Math;function x(h){let d=[],c=[],p=[],y=6+h,w=Array.from({length:y},()=>.76+r()*.36);for(let k=0;k<2;k++)for(let B=0;B<y;B++){let S=B*2*Math.PI/y+.09*r()+.11*k,M=w[B]*(k?.69+r()*.22:1);d.push(M*f(S),k?.31+.12*v(S)+.12*r():-.22,-M*v(S));let T=k?.67+r()*.41:.18;c.push(T,T,T);let A=(B+1)%y;k&&p.push(B,A,B+y,A,A+y,B+y,B+y,A+y,y*2)}d.push(-.07,.54,.019),c.push(1.23,1.24,1.25);let z=new st.BufferGeometry;return z.setAttribute("position",new st.Float32BufferAttribute(d,3)),z.setAttribute("color",new st.Float32BufferAttribute(c,3)),z.setIndex(p),z.computeVertexNormals(),z}let b=[x(0),x(1),x(2)],i=new st.MeshPhongMaterial({vertexColors:!0,shininess:32,specular:2304560});i.onBeforeCompile=h=>{h.uniforms.gravel={value:a.gritTexture},h.vertexShader=`varying vec3 stonePoint;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
stonePoint=(instanceMatrix*vec4(position,1.)).xyz;`),h.fragmentShader=`varying vec3 stonePoint; uniform sampler2D gravel;
`+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=.57+1.13*smoothstep(.03,.29,texture2D(gravel,(stonePoint.xz+stonePoint.y*.51)*5.6).r);`)};let e=new st.MeshBasicMaterial({color:198667,transparent:!0,opacity:.63,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});e.onBeforeCompile=h=>{h.vertexShader=`varying vec2 pShadow;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pShadow=uv*2.-1.;`),h.fragmentShader=`varying vec2 pShadow;
`+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a*=1.-smoothstep(.10,.93,dot(pShadow,pShadow));`)};let o=new st.PlaneGeometry(3.63,3.36);o.rotateX(-Math.PI/2);let n=[],s=new st.Matrix4,l=new st.Color;for(let h=-32;h<40;h+=4){a.busy()&&await a.breathe();let d=[],c=[],[p,y]=a.bank(h+2);for(let k=0;k<22;k++)c.push([h+r()*4,p+y+r()*5,.084+r()*.45]);for(let k=0;k<6700;k++){let[B,S,M]=c[k%c.length],T=h+4*r(),A=p+y-1.8+7.2*r();if(k>3750){let E=r()*6.283,I=M*Math.sqrt(r());T=B+I*f(E),A=S+.64*I*v(E)}let U=a.height(T,A),D=U-a.water(T);if(D<-.065||D>.755||a.cover(T,A)>.23)continue;let L=.41+.26*v(1.8*T-7*A+.6*v(4*T))+.13*v(16*T+10*A)+.12*f(.5*T+3*A);if(k<3750&&r()>.56+L)continue;let P=(.0058+r()**3*.029)*(.77+.87*L),_=(r()-.5)*2.1+.28*v(.3*T+A),F=.47+.51*r(),V=.43+.74*r(),C=P*f(_),O=P*v(_),G=(.015+.093*r()**2.45)*(D<.12?.64:1);d.push({x:T,y:A,z:U,s:P,q:F,v:V,a0:C,a1:O,lum:G})}let w=new st.InstancedMesh(b[(h+32)/4%3],i,d.length),z=new st.InstancedMesh(o,e,d.length);d.forEach(({x:k,y:B,z:S,s:M,q:T,v:A,a0:U,a1:D,lum:L},P)=>{s.set(U,0,D*T,k,0,M*A,0,S-6e-4,-D,0,U*T,-B,0,0,0,1),w.setMatrixAt(P,s);let _=r();w.setColorAt(P,l.setRGB(L*(.79+.45*_),L*(.95+.06*_),L*(1.14-.24*_))),s.setPosition(k-M*.14,S+.0024,-B+M*.15),z.setMatrixAt(P,s)}),t.add(w,z),n.push({x:h+2,y:p+y+2,pebbles:w,contact:z})}u=109774;for(let h=-160;h<440;h+=32){a.busy()&&await a.breathe();let d=new Map,c=h>=288&&h<=384?1350:420;for(let p=0;p<c;p++){let y=h+r()*32,[w,z]=a.bank(y),k=w+(r()-.5)*2.39*z,B=a.height(y,k)-a.water(y);if(B<-.13||B>1.18||a.cover(y,k)>.28||y>405||Math.abs(y)<44&&k>-14)continue;let S=Math.floor(k/32);d.has(S)||d.set(S,[]);let M=d.get(S),T=1.3+r()*6.5,A=.045+.173*r()**2,[U]=a.bank(y+3),D=(U-w)/3+(r()-.5)*.44;for(let L=0;L<32;L++){let P=r()**1.8,_=P*T,F=y-_,V=k-D*_+(r()+r()-1)*(.53+P*.89),C=(.028+A*r()**2)*(1.24-.68*P),O=a.height(F,V),G=O-a.water(F);if(G<-.37*C||G>1.45||a.cover(F,V)>.31)continue;let E=Math.atan(D)+(r()-.5)*2.47,I=.54+.47*r(),j=.53+.88*r(),W=C*f(E),$=C*v(E),R=.5*(a.height(F+C,V)-a.height(F-C,V)),N=.5*(a.height(F,V+C)-a.height(F,V-C)),X=(R*W+N*$)/C,K=(R*$-N*W)*I/C;s.set(W,0,$*I,F,X,C*j,K,O-.038*C,-$,0,W*I,-V,0,0,0,1);let tt=(.025+.134*r()**2)*(G<.085?.54:1),J=r();F>45&&C>.087&&G<.09&&(a.riffles??(a.riffles=[])).push([F,V,.82*C]),M.push([s.clone(),l.setRGB(tt*(.79+J*.51),tt,tt*(1.17-.38*J)).clone()])}}for(let[p,y]of d){if(!y.length)continue;let w=new st.InstancedMesh(b[Math.floor(r()*3)],i,y.length),z=new st.InstancedMesh(o,e,y.length);for(let k=0;k<y.length;k++){let[B,S]=y[k];w.setMatrixAt(k,B),w.setColorAt(k,S),B.elements[13]+=.006,z.setMatrixAt(k,B)}t.add(w,z),n.push({x:h+12,y:p*32+16,pebbles:w,contact:z,bar:!0})}}return(h,d)=>{let c=d.position;for(let p of n){let y=Math.hypot(p.x-c.x,p.y+c.z,c.y);p.pebbles.visible=y<(p.bar?95:31),p.contact.visible=y<(p.bar?66:16)}}}var nt=pt(require("three")),Co=`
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
}`;function Le(t,a,u){let r=new nt.WebGLRenderTarget(1,1,{samples:Math.min(4,t.capabilities.maxSamples),depthTexture:new nt.DepthTexture(1,1,nt.UnsignedIntType),colorSpace:nt.SRGBColorSpace,depthBuffer:!0}),v=new nt.Scene,f=new nt.OrthographicCamera(-1,1,1,-1,0,2),m={solar:{value:1},source:{value:r.texture},depth:{value:r.depthTexture},pixel:{value:new nt.Vector2},focus:{value:0},invScale:{value:new nt.Vector2},zNear:{value:1},zFar:{value:1e4}},g=new nt.ShaderMaterial({depthTest:!1,depthWrite:!1,uniforms:m,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Co}),x=new nt.Mesh(new nt.PlaneGeometry(2,2),g);x.frustumCulled=!1,v.add(x);function b(i,e,o=12){if(m.solar.value=Math.sin((o-6)*Math.PI/12),m.focus.value=e,!i){t.render(a,u);return}let n=t.getRenderTarget(),{width:s,height:l}=n||t.domElement;(s!==r.width||l!==r.height)&&r.setSize(s,l),m.pixel.value.set(1/s,1/l),m.invScale.value.set(1/u.projectionMatrix.elements[0],1/u.projectionMatrix.elements[5]),m.zNear.value=u.near,m.zFar.value=u.far;try{t.setRenderTarget(r),t.render(a,u)}finally{t.setRenderTarget(n)}t.render(v,f)}return b.depth=()=>r.depthTexture,b}var Ve=[[0,"草甸启程"],[6,"溯河而上"],[22,"双瀑环绕"],[37,"雪峰入云"],[52,"俯瞰河洲"],[64,"重返水面"],[75,"贴水入谷"],[88,"轻返草坡"]],je=[[0,-43,-30,.82,.9,5.3,57],[5,-34,-29,.8,.8,5.3,55],[9,-27,-22,1.26,3.4,4.1,56],[13,-21,-7,2.24,10.6,2.4,61],[17,-17,7,2.98,13.5,.4,63],[21,-14,16.7,2.29,4,1.8,59],[24,-9.6,18.7,2.09,-1.4,1.5,59],[27,1,17.9,3.38,-9.2,2.1,64],[31,44,10.5,7.6,-10,2.1,67],[35,141,-3,13.3,-8.8,1.4,67],[39,260,-8,13.2,-12.8,1.6,63],[43,335,-14,10.5,-24.2,5.1,64],[47,352,-30,11.5,-19.1,7.1,65],[51,362,-47,13.4,-2.5,6.6,70],[54,362,-59,17.7,11.4,2.1,71],[58,350,-70,33.4,19,-10,68],[62,325,-74,56,15,-14.3,69],[67,200,-57,96,6,-7.1,71],[73,-91,9,145,-3.6,-3.85,70],[78,-339,62,170,-3.7,-4.1,64],[81,-401,68,159,-3.3,-4.7,62],[85,-330,34,103,-4.4,-6.3,64],[89,-181,-6,45,-5.4,-5,65],[92,-91,-25,13.1,-1.6,-1.7,62],[94,-57,-29,3.9,-.2,2.5,60],[96,-43,-30,.82,.9,5.3,57]],Tt=je.at(-1)[0],Lo=21,xt=je.slice(0,-1).map(([t,...a])=>[(Tt+t-Lo)%Tt,...a]).sort((t,a)=>t[0]-a[0]);xt.push([Tt,...xt[0].slice(1)]);var Rt=xt.length-1;function Ro(t,a){let u=xt[t?t-1:Rt-1],r=xt[t],v=xt[t<Rt?t+1:1],f=r[0]-u[0]+(t?0:Tt),m=v[0]-r[0]+(t<Rt?0:Tt),g=(r[a]-u[a])/f,x=(v[a]-r[a])/m;return g*x<=0?0:3*(f+m)/((2*m+f)/g+(m+2*f)/x)}var Re=xt.map((t,a)=>t.map((u,r)=>r?Ro(a,r):1));function Oe(t,a){let u=0;for(;u<Rt-1&&t>=xt[u+1][0];)u++;let r=xt[u],v=xt[u+1],f=v[0]-r[0],m=Math.max(0,Math.min(1,(t-r[0])/f)),g=m*m*(3-2*m);function x(e){return r[e]+g*(v[e]-r[e])+f*m*(1-m)*((1-m)*Re[u][e]-m*Re[u+1][e])}let b=Math.PI/180,i=Math.max(.89,Math.min(1.95,a));return{x:x(1),y:x(2),z:x(3),yaw:x(4)*b,pitch:x(5)*b,fov:2*Math.atan(Math.tan(x(6)*.5*b)/i)/b}}async function Ie(t,a,u,r){let v=await fetch(a.url,{signal:u});if(!v.ok||!v.body)throw Error(t+" HTTP "+v.status);let f=v.body.pipeThrough(new TransformStream({transform(b,i){r(b.length),i.enqueue(b)}}));t.endsWith(".bin")&&(f=f.pipeThrough(new DecompressionStream("gzip")));let m=new Uint8Array(await new Response(f).arrayBuffer());if(m.length!==a.raw)throw Error("Incomplete asset "+t);if(t==="ground.bin"){let b=new Uint8Array(m.length),i=m.length/4;for(let e=0;e<b.length;e++)b[e]=m[e%4*i+(e>>>2)]+(e<4?0:b[e-4]);return b}if(!t.endsWith(".webp"))return m;let g=new Image,x=URL.createObjectURL(new Blob([m],{type:"image/webp"}));try{return g.src=x,await g.decode(),g}finally{URL.revokeObjectURL(x)}}var Ne=[[-12.94,18.22,1.01,.032,-.113,.683,"草叶近景"],[13.08,-1.17,.826,-.1,-.132,.682,"黑石水线"],[-26.82,-25.92,.82,.055,-.082,.702,"冰河浅滩"],[-10.8,-10.9,5.05,1.328,-.039,.337,"风过草坡"],[352,-30,7.3,-.333,.124,.634,"双瀑潭"],[104,-18,74,-.103,.079,.454,"云中雪峰"]];function Ge(t){let{abs:a}=Math,u=new Map;for(let[v,f,m]of t.rocks)for(let g=Math.floor((v-m-.22)/5);g<=Math.floor((v+m+.22)/5);g++)for(let x=Math.floor((f-m-.22)/5);x<=Math.floor((f+m+.22)/5);x++){let b=g*1e4+x;u.has(b)||u.set(b,[]),u.get(b).push([v,f,(m+.21)**2])}function r(v,f,m){if(a(v)>4700||a(f)>4400)return null;let g=t.height(v,f);if(m!==void 0&&a(g-m)>.24||t.water(v)-g>.42)return null;let x=u.get(Math.floor(v/5)*1e4+Math.floor(f/5));if(x){for(let[b,i,e]of x)if((b-v)**2+(i-f)**2<e)return null}return g}return r}var Vt={"ground.bin":{raw:19899068,size:11713983},"scan.bin":{raw:270900,size:239336},"hiker.bin":{raw:392032,size:288651},"moss.webp":{raw:266196,size:266196},"cliff.webp":{raw:548262,size:548262},"grit.webp":{raw:297494,size:297494},"mossNormal.webp":{raw:604164,size:604164},"cliffNormal.webp":{raw:551250,size:551250},"gritNormal.webp":{raw:540760,size:540760},"cameras.json":{raw:249,size:249}};var{cos:jt,sin:Pt,atan2:qe,hypot:Ot,abs:Bt}=Math,{clamp:zt,damp:jo}=Y.MathUtils,$t=[...Ne,[238,0,125,.45,-Math.PI/2,.96,"分汊正俯"],[29,-5.6,6.7,.16,-1.37,.99,"浅滩河床"]],Kt=["隔水黑岸","草甸望谷","分汊河洲","贴水双瀑","坡上回眸",...$t.map(t=>t[6])];async function Oo(t,a){let{x:u,y:r,z:v,w:f,h:m}=t,g=Y.MathUtils.smoothstep,x=new Float64Array(f),b=new Float64Array(f),i=new Float64Array(f);for(let e=0;e<f;e++)x[e]=50+u[e]*.001,b[e]=t.bank(u[e])[0],i[e]=g(Bt(u[e]),3250,4080);for(let e=0;e<m;e++){t.busy()&&await t.breathe();let o=r[e],n=13.692-o*.001;for(let s=0;s<f;s++){let l=Bt(o-b[s]);if(l<520&&!i[s])continue;let h=1-(1-i[s])*(1-g(l,520,1930));if(!h)continue;let d=s+e*f,c=1e3*(a(x[s],n)-.2237),p=(1-g(l,140,345))*(1-g(Bt(u[s]),3950,4900));v[d]+=(c-v[d])*h*(1-p)}}}async function Io(t,a,u,r=!1,v,f){let m={},g=new AbortController,x=Object.values(Vt).reduce((R,N)=>R+N.size,0),b=0,i,e=-1;function o(R){b+=R,clearTimeout(i),i=setTimeout(()=>g.abort(),48e3);let N=Math.floor(b*100/x);N!==e&&(e=N,u("正在载入冰岛河谷　"+N+"%"))}try{o(0),await Promise.all(Object.keys(Vt).map(async R=>{m[R]=await Ie(R,{url:a[R],...Vt[R]},g.signal,o)}))}finally{clearTimeout(i),g.abort()}u("正在铺设河床、岩壁与草甸");let n={};for(let R of["moss","cliff","grit","mossNormal","cliffNormal","gritNormal"]){let N=n[R]=new Y.Texture(m[R+".webp"]);N.wrapS=N.wrapT=Y.RepeatWrapping,N.colorSpace=R.endsWith("Normal")?Y.NoColorSpace:Y.SRGBColorSpace,N.anisotropy=4,N.needsUpdate=!0}let s=JSON.parse(new TextDecoder().decode(m["cameras.json"])),l=ge(m["ground.bin"]);l.atmosphere=v,Object.assign(l,{scan:m["scan.bin"],cliffTexture:n.cliff,gritTexture:n.grit,cliffNormal:n.cliffNormal,gritNormal:n.gritNormal});let h=new Y.Scene,d=new Y.PerspectiveCamera(50,1,.12,14600);h.fog=new Y.FogExp2(11779782,8e-6);let c=new Y.DirectionalLight(16773589,1.7);c.position.set(.76,.79,-.65),h.add(c,new Y.HemisphereLight(15398143,9668217,1.8));let p=0;l.busy=()=>r&&performance.now()>p,l.breathe=async()=>{globalThis.scheduler?.yield?await globalThis.scheduler.yield():await new Promise(R=>setTimeout(R,0)),p=performance.now()+9},f&&Number.isFinite(f(50,13.692))&&await Oo(l,f);let y=[];for(let R of[Be,_e,Ce,xe,ze])await new Promise(N=>setTimeout(N,0)),y.push(await R(h,l,n));let w=Le(t,h,d),z=De(h,l,m),k=Ge(l);for(let R of Object.keys(m))delete m[R];if(z(-1),r&&t.compileAsync){let R=t.getRenderTarget(),N=new Y.WebGLRenderTarget(4,4,{colorSpace:Y.SRGBColorSpace}),X;try{t.setRenderTarget(N),X=t.compileAsync(h,d).catch(()=>{})}finally{t.setRenderTarget(R),N.dispose()}let K=new Set(Object.values(n));h.traverse(at=>{for(let mt of Object.values(at.material?.uniforms||{}))mt.value?.isTexture&&mt.value.image&&!mt.value.isRenderTargetTexture&&K.add(mt.value)});for(let at of K)await l.breathe(),t.initTexture(at);await X;let tt=[];h.traverse(at=>{at.geometry&&at.material&&tt.push(at)});let J=new Y.WebGLRenderTarget(3,3,{colorSpace:Y.SRGBColorSpace}),ct=new Y.MeshBasicMaterial({colorWrite:!1,depthWrite:!1});try{for(let at=0;at<tt.length;at+=40){await new Promise(Q=>requestAnimationFrame(Q));let mt=t.getRenderTarget();try{t.setRenderTarget(J);for(let Q of tt.slice(at,at+40)){let yt=Q.frustumCulled,rt=Q.geometry,{start:ut,count:wt}=rt.drawRange,Mt=Q.material;try{Q.frustumCulled=!1,Q.material=ct,rt.setDrawRange(0,0),t.render(Q,d)}finally{Q.material=Mt,Q.frustumCulled=yt,rt.setDrawRange(ut,wt)}}}finally{t.setRenderTarget(mt)}}}finally{ct.dispose(),J.dispose()}}let B=0,S=0,M=0,T=0,A=0,U=!1,D=!1,L=0,P=-1,_="",F=56,V=new Y.Vector2;function C(R){return R<5?2*Math.atan(18/s[R][2]/zt(d.aspect,1.04,2.37))*180/Math.PI:(d.aspect<1?73:59)*$t[R-5][5]}function O(R){if(Kt[R]){if(U=!0,D=!1,P=R,_=Kt[R],L=0,R<5){let[N,X]=s[R];[B,S,M]=N,T=qe(X[1]-S,X[0]-B),A=qe(X[2]-M,Ot(X[0]-B,X[1]-S)),z(R)}else{let[N,X,K,tt,J]=$t[R-5];B=N,S=X,M=Math.max(l.height(B,S),l.water(B))+K,T=tt,A=J,z(R===8?2:-1)}F=C(R)}}function G(){U=D=!1,P=-1,L=0,z(-1)}function E(){U||(U=!0,F=d.fov)}function I(){if(E(),D)return D=!1,!0;for(let R of[0,.65,1.5,3,6,12,24,46,80,120,160,230,320])for(let N=0;N<(R?24:1);N++){let X=B+jt(N*Math.PI/12)*R,K=S+Pt(N*Math.PI/12)*R,tt=k(X,K);if(tt!=null)return B=X,S=K,M=tt+1.63,L=0,D=!0,P=-1,z(-1),F=d.aspect<1?73:59,A=zt(A,-.22,.22),!0}return!1}function j(R,N,X,K){let{keys:tt,dx:J,dy:ct,dt:at,pulse:mt}=X,Q=rt=>+tt.has(rt);t.getDrawingBufferSize(V),d.aspect=V.x/V.y;let yt=0;if(K){let rt=K.position;B=rt.x,S=-rt.z,M=rt.y,d.fov=K.fov,d.quaternion.copy(K.quaternion);let ut=new Y.Euler().setFromQuaternion(d.quaternion,"YXZ");T=ut.y+Math.PI/2,A=ut.x}else if(U){T+=J+at*(Q("ArrowLeft")-Q("ArrowRight")),A=zt(A+ct+.88*at*(Q("ArrowUp")-Q("ArrowDown")),-Math.PI/2,Math.PI/2);let rt=Q("KeyW")-Q("KeyS")+mt,ut=Q("KeyD")-Q("KeyA"),wt=Q("KeyE")-Q("KeyQ"),Mt=Ot(rt,ut,wt),Dt=Q("ShiftLeft")||Q("ShiftRight");if(Mt>.001){P>=0&&(z(-1),P=-1);let Ut=D?2.25:zt(4+.38*(M-l.height(B,S)),4,76);Ut*=at*(Dt?3:1)/Math.max(1,Mt);let Jt=rt*(D?1:jt(A)),It=Ut*(Jt*jt(T)+ut*Pt(T)),Nt=Ut*(Jt*Pt(T)-ut*jt(T));if(D){let Gt=Math.max(1,Math.ceil(Ot(It,Nt)/.12)),Qt=It/Gt,te=Nt/Gt,Ee=B,We=S;for(let ee=0;ee<Gt;ee++){let Xe=l.height(B,S);for(let[qt,Et]of[[Qt,te],[Qt,0],[0,te]])if(!(Bt(qt)+Bt(Et)<1e-7||k(B+qt,S+Et,Xe)==null)){B+=qt,S+=Et;break}}L+=Ot(B-Ee,S-We)*4.4,yt=.018*Pt(L)}else B=zt(B+It,-4700,4700),S=zt(S+Nt,-4400,4400),M=zt(M+Ut*(wt+Pt(A)*rt),Math.max(l.height(B,S)+1.16,l.water(B)+.62),1880)}D&&(M=jo(M,l.height(B,S)+1.63,14,at)),P<0&&(_=D?"河谷徒步":"河谷飞行"),d.fov=P>=0?C(P):F}else{let rt=(N+Tt)%Tt,ut=Oe(rt,d.aspect);({x:B,y:S,z:M,yaw:T,pitch:A}=ut),d.fov=ut.fov,_=Ve.reduce((wt,[Mt,Dt])=>rt>=Mt?Dt:wt,"")}return d.position.set(B,M+yt,-S),K||d.rotation.set(A,T-Math.PI/2,0,"YXZ"),d.near=zt((M-l.height(B,S))*.012,.105,3.5),d.updateProjectionMatrix(),"克罗萨　·　"+_}function W(R,N,X,K,tt=!1){let J=tt?"克罗萨　·　"+_:j(R,N,X,K);c.position.copy(v.sun);for(let ct of y)ct(R,d);return v.place(d.position,.001,"valley"),w(!0,P===5?2.35:P===6?2.64:0,X.hour),J}function $(R,N){let X=-N,K=l.height(R,X),[tt,J]=l.bank(R);return Math.abs(X-tt)<J*1.05?Math.max(K,l.water(R)):K}return{cam:d,surface:$,rocks:l.rockSurfaces,frame:j,draw:W,depth:w.depth,resume:G,take:E,look:O,names:Kt,walkMode:I,get walking(){return D},get manual(){return U}}}

return module.exports.krossa;}