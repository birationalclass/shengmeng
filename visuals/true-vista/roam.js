/* The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

Summit inscriptions
Copyright 2018 The Zhi Mang Xing Project Authors (https://github.com/googlefonts/zhimangxing)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
 */
var e1=Object.defineProperty;var t1=(s,e)=>{for(var t in e)e1(s,t,{get:e[t],enumerable:!0})};var kc={cloud:["cloudMusic","云间引",.37,0],valley:["riverMusic","溪与林",.48,0],forest:["riverMusic","溪与林",.46,60],fjord:["hallMusic","峡湾",.46,0],hall:["hallMusic","报告厅",.38,0],reef:["cloudMusic","云间引",.33,94],moon:["moonMusic","星潮",.56,0]};function n1(s,e,t){return s.z>37&&Math.abs(s.x-14)<9?"moon":s.y>2.5?"cloud":s.distanceTo(e)<.45?"hall":t==="forest"||Math.hypot(s.x-41.1,s.z-12.54)<1.55?"forest":t==="valley"||s.x>42&&s.z<21?"valley":t==="lagoon"||Math.hypot(s.x-23.937,s.z-35.8)<8?"reef":"fjord"}function Id(s,e){let t=new Map,n="true-vista:music",i=s.querySelector("span"),r,o=!1,a="",c="",l="",h=0,u=0,d=0,f=0,m=!1;try{o=localStorage.getItem(n)==="on"}catch{}function v(){let b=o&&!m&&r?.state==="running"&&!!a,T=b?c?kc[c][1]:"正在载入":m?"重试音乐":"开启音乐";i.textContent=T,s.title=(b?"关闭音乐 · "+T:T)+"　M",s.setAttribute("aria-label",s.title),s.setAttribute("aria-pressed",String(!!b)),s.dataset.track=b&&c?kc[c][0]:"",s.dataset.scene=a}function g(b){if(t.has(b))return t.get(b);let T=new Audio,w=r.createGain();T.preload="none",T.loop=!0,T.playsInline=!0,w.gain.value=0,r.createMediaElementSource(T).connect(w).connect(r.destination);let A={a:T,gain:w.gain,key:b,timer:0,level:0};return t.set(b,A),A}function p(b,T,w){let A=b.gain,C=r.currentTime;b.level===T&&(T>0||b.timer&&w>1)||(clearTimeout(b.timer),b.level=T,A.setTargetAtTime(T,C,w/5),T||(b.timer=setTimeout(()=>{b.level||(b.a.pause(),A.cancelScheduledValues(r.currentTime),A.value=0,(b.key==="hallMusic"||b.key==="surf")&&(b.a.removeAttribute("src"),b.a.load()))},w*1200)))}function x(b,T){return clearTimeout(b.timer),b.timer=0,b.a.getAttribute("src")||(b.a.src=e[b.key]),b.a.paused&&b.key!=="surf"&&(b.a.currentTime=T),b.a.play()}function _(){let b=t.get("surf");b&&b.level>0&&Math.abs(b.level-f)>.009&&p(b,f,1.5)}async function y(){let b=++d;if(!a||!o||document.hidden||r?.state!=="running"){if(r)for(let D of t.values())p(D,0,.55);c="",v();return}let[T,,w,A]=kc[a],C=g(T);try{let D=x(C,T==="moonMusic"?Math.max(0,Math.min(101,u-205)):A);if(f>0){let N=g("surf");x(N,0).then(()=>{b===d&&p(N,f,2.6)}).catch(()=>{})}if(await D,b!==d)return;for(let N of t.values())N!==C&&(N.key!=="surf"||!f)&&p(N,0,3.2);p(C,w,c?3.2:1.7),c=a,m=!1}catch{if(b!==d)return;m=!0,c="";for(let N of t.values())p(N,0,.5)}v()}function M(){try{r||(r=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"playback"}),r.onstatechange=v),m=!1,r.resume().then(()=>{o&&y()},()=>{m=!0,v()})}catch{m=!0,v()}}function S(){o=!(o&&r?.state==="running"&&!m);try{localStorage.setItem(n,o?"on":"off")}catch{}o?M():(m=!1,y())}return s.onclick=()=>{S(),s.blur()},document.addEventListener("visibilitychange",()=>{!r||!o||(document.hidden?r.suspend().catch(()=>{}):a&&M())}),v(),{toggle:S,stop(){l=a="",y()},update(b,T,w,A,C,D){let N=A?n1(b,T,w):Number.isFinite(C)?C<15?"cloud":C<88?"valley":C<118?"forest":C<147?"fjord":C<166?"hall":C<180?"fjord":C<205?"reef":"moon":D==="lagoon"||D==="blue"?"reef":D[0]==="p"?"cloud":D;if(kc[N]&&(u=Number.isFinite(C)?C:205,!(A&&N!==a&&(l!==N&&(h=performance.now(),l=N),performance.now()-h<800)))){if(l="",f=N==="reef"||N==="fjord"||N==="moon"?.14/(1+Math.max(0,b.y)*3.5):0,N===a){o&&c===a&&_();return}a=N,o&&(!r||r.state==="suspended"&&!document.hidden)?(M(),v()):y()}}}}var Dd=`// Coordinates are kilometres. Directions, not spherical UVs, are the independent
// variable. All water and land passes query this one atmosphere.
uniform vec3 airSun,airMoon,airEye;
uniform vec2 airSidereal;
uniform float airSeconds,airPixels,airZoom;
float airClip(float x){return clamp(x,0.,1.);}
float airNight(){return 1.-smoothstep(-.205,.046,airSun.y);}
float airHigh(){return smoothstep(.032,.54,airSun.y);}
float airMoonRadius(){return .029*airZoom;}
float airNoise(vec2 p){
  vec2 q=floor(p),u=fract(p);
  u=u*u*(3.-2.*u);
  vec4 x=q.x+vec4(0,1,0,1),y=q.y+vec4(0,0,1,1);
  vec4 r=fract(.1031*x+.1397*y),s=fract(.11369*y-.08133*x);
  vec4 h=fract((r+s)*(r*s+19.19)*17.);
  return mix(mix(h.x,h.y,u.x),mix(h.z,h.w,u.x),u.y);
}
const mat2 airSpin=mat2(1.61,1.26,-1.26,1.61);
float airField(vec2 p){
  float w=.54*airNoise(p);
  p=airSpin*p+12.7;w+=.266*airNoise(p);
  p=airSpin*p+7.36;w+=.131*airNoise(p);
  return w+.063*airNoise(airSpin*p);
}
vec3 worldHaze(vec3 dir){
  float mu=airClip(dot(dir,airSun)*.5+.5);
  float west=mu*mu*mu;
  float amber=smoothstep(.15,.91,mu);
  vec3 rose=mix(vec3(.703,.656,.801),vec3(1.12,.742,.432),amber);
  vec3 day=mix(rose,mix(vec3(.659,.766,.868),vec3(.961,.959,.963),west),airHigh());
  float silver=pow(airClip(dot(dir,airMoon)),9.);
  vec3 n=vec3(.123,.188,.30)+vec3(.188,.12,.076)*silver;
  return mix(day,n,airNight());
}
// Curved slant path through an exponential atmosphere, including altitude.
// Compress the spectral single-scattering estimate for display here.
vec3 airClear(vec3 d){
  float y=max(0.,d.y),m=dot(d,airSun),h=max(0.,airEye.y);
  float path=1.012/sqrt(y*y+.00195);
  float aer=exp(-h*.55),ray=exp(-h*.118);
  vec3 beta=vec3(.050,.115,.273);
  vec3 depth=beta*ray+.035*aer;
  vec3 tr=exp(-depth*path);
  float mie=.0073*inversesqrt(max(.01,1.8464-1.84*m));
  mie=mie*mie*mie*14800.;
  vec3 source=(.37+.19*m*m)*beta*ray+(.012+.009*aer)*mie;
  vec3 energy=source*(1.-tr)/depth;
  vec3 blue=sqrt(1.-exp(-energy*vec3(1.85,2.91,4.55)));
  vec3 hz=worldHaze(d);
  float day=airHigh(),night=airNight();
  vec3 upper=mix(blue*vec3(.91,.815,.971)+vec3(.099,.038,.04),blue,day);
  float rim=pow(airClip(.5+.5*m),4.);
  upper+=vec3(.255,.026,-.066)*exp(-y*3.9)*(1.-day);
  vec3 rayleigh=mix(hz,upper,1.-exp(-y*(4.8+day*2.1)));
  float glow=length(d-airSun);
  float sunlit=smoothstep(-.085,.05,airSun.y);
  vec3 light=mix(vec3(1.,.555,.195),vec3(1.,.92,.81),smoothstep(-.01,.31,airSun.y));
  rayleigh+=light*(.026/(glow*glow+.033)+.079*rim*exp(-y*3.))*sunlit;
  float a=max(0.,length(d-airMoon)-airMoonRadius());
  vec3 midnight=mix(hz,vec3(.024,.048,.126)+vec3(.021,.044,.096)*exp(-4.*y),1.-exp(-y*15.));
  midnight+=vec3(.38,.257,.212)*exp(-a*22.)+vec3(.164,.086,.10)*exp(-a*6.);
  return mix(rayleigh,midnight,night);
}
// Travel to a cloud layer on a spherical Earth. Wind and parallax are
// functions of the observer's absolute position, including in the metre scenes.
vec2 airLayer(vec3 d,float z,vec2 wind){
  float h=max(.01,z-airEye.y),y=max(.0,d.y);
  return airEye.xz + d.xz*(2.*h/(sqrt(y*y+.00031392*h)+y))-wind*airSeconds;
}
vec3 airClouds(vec3 color,vec3 d,bool reflected){
  if(d.y<.003)return color;
  float horizonFade=smoothstep(.003,.112,d.y);
  float high=airHigh(),night=airNight();
  float forward=airClip(dot(d,airSun));
  float dawn=1.-high;
  vec3 warm=mix(vec3(1.068,.71,.61),vec3(1.,.985,.972),high);
  vec3 cold=mix(vec3(.56,.488,.642),vec3(.588,.675,.767),high);
  vec3 light=mix(warm,vec3(.106,.144,.229)+vec3(.229,.199,.192)*pow(airClip(dot(d,airMoon)),6.),night);
  vec3 shade=mix(cold,vec3(.057,.087,.163),night);
  if(!reflected){
    // The wind shears the upper film into trails, warped on scales of 1–30 km.
    vec2 w=airLayer(d,11.8,vec2(.034,-.0093))*.092;
    w=mat2(.942,.335,-.335,.942)*w;
    float mass=airField(w*vec2(.62,.93)+1.);
    float stratum=airField(w*vec2(1.04,1.93)+.54*mass);
    w.y+=.88*mass+.31*stratum+.07*airField(w*2.1);
    float silk=airField(w*vec2(2.66,9.5)+.3*stratum);
    silk+=.19*(airField(w*vec2(4.7,27.8))-.5);
    float alpha=smoothstep(.50,.765,.31*mass+.25*stratum+.44*silk);
    color=mix(color,mix(light,vec3(1.,.68,.704),.316*dawn*(1.-night)),alpha*.52*horizonFade);
  }
  float atten=horizonFade*(1.-smoothstep(6.7,7.85,airEye.y));
  if(atten<.004)return color;
  vec2 q=airLayer(d,7.97,vec2(.019,-.006))*.254;
  float banks=airField(q*.32+vec2(19.4,6.9));
  vec2 cell=q*vec2(.82,1.41)+vec2(.51,-.62)*banks;
  float body=airField(cell);
  float shape=.54*body+.46*banks;
  if(shape<.393)return color;
  float opacity=0.,occlusion=0.;
  if(!reflected){
    vec2 churn=vec2(airNoise(cell*3.),airNoise(cell*3.+28.9))-.5;
    float rim=airField(cell*5.5+.95*churn+.018*airSeconds);
    float fibres=airField(cell*27.+1.19*churn);
    shape+=.19*(rim-.5)+.087*(fibres-.5);
    // Approximate optical thickness toward the light with a short
    // secondary march. Skim clouds catch a narrow, sun-facing rim.
    vec2 travel=airSun.xz*vec2(.116,.182);
    float lit=airField(cell+travel+.14*churn);
    float penumbra=airField(cell+travel*2.21+.17*churn);
    occlusion=airClip(.21+2.33*(lit-body)+.85*(penumbra-body)+.73*(.5-rim)+1.97*(shape-.55));
  }else occlusion=.39;
  opacity=smoothstep(.516,.693,shape)*atten;
  float highlight=(.118+.82*pow(forward,9.))*(1.-night);
  vec3 c=mix(light,shade,occlusion)+warm*highlight*(1.-opacity);
  return mix(color,c,opacity*(.92-.42*night));
}
vec3 worldReflection(vec3 d){return airClouds(airClear(d),d,true);}
vec3 airskyHash(vec3 p) {
  p=fract(p*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yxz+33.33);
  return fract((p.xxy+p.yxx)*p.zyx);
}
vec4 airsky4(vec4 p) {
  p=fract(p*.1031);
  p*=p+33.33;
  return fract(p*(p+p));
}
float airskyNoise(vec3 p) {
  vec3 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  vec4 a=dot(i,vec3(1,113,157))+vec4(0,1,113,114);
  vec4 k=mix(airsky4(a),airsky4(a+157.),f.z);
  return mix(mix(k.x,k.y,f.x),mix(k.z,k.w,f.x),f.y);
}
float aircloudsOfStars(vec3 p) {
  float r=0.,a=.5;
  for(int i=0;i<5;i++){
    r+=a*airskyNoise(p);
    p=mat3(.0,.8,.6,-.8,.36,-.48,-.6,-.48,.64)*p*2.12+7.1;
    a*=.51;
  }
  return r;
}
float airgalacticLatitude(vec3 d){return dot(d,normalize(vec3(-.365,1.,.606)));}
// Random centres are inset far enough for their point-spread functions
// to vanish at cell boundaries. Distances are measured in 3D, without UVs.
vec3 airstarDust(vec3 d,float scale,float density,float width){
  vec3 p=d*scale+23.71;
  vec3 id=floor(p), h=airskyHash(id);
  vec3 s=fract(p)-.5-(h-.5)*.58;
  float r=fract(dot(h,vec3(72.63,39.21,51.74)));
  float radius=min(.133,width+.32*scale/airPixels);
  float k=dot(s,s)/(radius*radius);
  float heat=fract(h.z*18.2);
  vec3 tint=mix(vec3(.46,.68,1.),vec3(1.,.81,.68),heat*heat);
  float power=pow(max(0.,1.-r/density),3.);
  return tint*power*(1.9*exp(-k*1.9)+.13*exp(-k*.36));
}
vec3 airgalaxy(vec3 d){
  float h=airgalacticLatitude(d);
  float belt=exp(-35.*h*h);
  vec3 s=airstarDust(d,118.,.31,.062)+.55*airstarDust(d,270.,.22+.6*belt,.039);
  if(abs(h)>.43)return s;
  float fold=aircloudsOfStars(8.2*d+3.71);
  float vapour=aircloudsOfStars(33.*d+fold*2.);
  float fine=aircloudsOfStars(146.*d);
  float lane=h+.235*(fold-.5)+.093*(vapour-.5)+.024*(fine-.5);
  float veil=exp(-54.*lane*lane), core=exp(-167.*lane*lane);
  float dust=1.-.87*exp(-1030.*lane*lane);
  float cloud=smoothstep(.19,.83,vapour*.72+fine*.42-.06);
  float spark=airskyNoise(d*610.);
  vec3 hue=mix(vec3(.91,.38,.63),vec3(.28,.76,1.),smoothstep(-.1,.08,lane+.34*(vapour-.5)));
  vec3 gas=hue*cloud*(.15*veil+.55*core)*dust*(.39+1.22*fine+.28*spark);
  gas+=vec3(.32,.44,.83)*pow(max(fine,0.),3.)*veil*.62;
  return s+(gas+airstarDust(d,434.,.88,.05)*cloud*.79*veil)*(1.-smoothstep(.29,.43,abs(h)));
}
float airmare(vec2 p,vec2 centre,vec2 radius){
  vec2 q=(p-centre)/radius;
  return 1.-smoothstep(.49,1.4,dot(q,q));
}
float aircraters(vec3 normal,float scale){
  vec3 p=normal*scale;
  vec3 r=airskyHash(floor(p)+.42);
  vec3 q=fract(p)-.5-.36*(r-.5);
  float t=length(q)/(.11+.123*r.y);
  return .13*exp(-36.*(t-1.)*(t-1.))-(1.-smoothstep(.54,1.,t))*(.11+.52*q.y);
}
vec3 airlunarSurface(vec2 p){
  float mu=sqrt(max(0.,1.-dot(p,p)));
  vec3 n=vec3(p,mu);
  float ground=aircloudsOfStars(16.*n+5.21);
  float grit=aircloudsOfStars(70.*n);
  vec2 q=p+.28*vec2(ground-.5,aircloudsOfStars(n*13.+9.)-.5)+.12*(grit-.5);
  float sea=airmare(q,vec2(-.58,.0),vec2(.24,.39))+airmare(q,vec2(-.33,.39),vec2(.29,.24))
    +airmare(q,vec2(.196,.387),vec2(.175,.20))+airmare(q,vec2(.39,.17),vec2(.184,.169))
    +airmare(q,vec2(.678,.352),vec2(.087,.118))+airmare(q,vec2(.57,-.04),vec2(.117,.142))
    +airmare(q,vec2(-.29,-.31),vec2(.21,.167))+airmare(q,vec2(-.15,.06),vec2(.128,.113));
  float a=1.07-.36*min(1.,sea)+.45*(ground-.5)+.53*(grit-.5)+.095*(airskyNoise(n*270.)-.5);
  a+=aircraters(n,9.)+aircraters(n,24.)+.63*aircraters(n,54.);
  vec2 ray=p-vec2(-.14,-.66);
  float dist=length(ray);
  float streak=airskyNoise(vec3(ray/max(.0001,dist)*42.,1.));
  a+=.21*exp(-dist*4.)*(streak+.42)+.25*exp(-1900.*dist*dist);
  a*=.93+.065*mu+.06*dot(n,vec3(.42,.9,.1));
  return vec3(1.09,.864,.699)*a+vec3(.03,.02,.055)+vec3(.33,.27,.17)*pow(1.-mu,2.);
}

vec3 worldSky(vec3 d){
  vec3 c=airClear(d);
  float night=airNight();
  float aa=.81/max(360.,airPixels);
  if(night<1.){
    vec3 sunHue=mix(vec3(1.,.741,.441),vec3(1.,.977,.923),smoothstep(.01,.30,airSun.y));
    c+=sunHue*(1.-smoothstep(.00465-aa,.00465+aa,length(d-airSun)))*smoothstep(-.013,.003,d.y);
  }
  if(night>.001&&d.y>-.02){
    float radius=airMoonRadius(),edge=length(d-airMoon)-radius;
    vec3 pole=vec3(0.,.746,-.66594);
    vec3 dir=d*airSidereal.x+cross(pole,d)*airSidereal.y+pole*(dot(pole,d)*(1.-airSidereal.x));
    if(edge>-.002)c+=airgalaxy(dir*vec3(-1.,1.,-1.))*night*smoothstep(.008,.16,d.y)*(.18+.82*smoothstep(0.,.10,edge));
    if(edge<aa){
      vec3 east=normalize(cross(airMoon,vec3(0,1,0)));
      vec2 p=vec2(dot(d,east),dot(d,cross(east,airMoon)))/(radius*sqrt(1.-radius*radius*.25));
      c=mix(c,airlunarSurface(p),night*smoothstep(-.01,.024,d.y)*(1.-smoothstep(-aa,aa,edge)));
    }
  }
  return airClouds(c,d,false);
}`;var ci={valley:[50,.2237,13.692],forest:[41.1,.147,12.55],lagoon:[23.937,0,36.5],moon:[14,0,39]};function Ld(s,e){let t=new s.Vector3,n=new s.Vector3,i=new s.Vector3,r={airSun:{value:t},airMoon:{value:n},airEye:{value:i},airSidereal:{value:new s.Vector2},airSeconds:{value:0},airPixels:{value:800},airZoom:{value:1}};function o(c,l){let h=(c-6)*Math.PI/12,u=(c-22)*Math.PI/12;t.set(-.88*Math.cos(h),.76*Math.sin(h),-.49).normalize(),n.set(Math.sin(u),Math.sin(.31)*Math.cos(u),Math.cos(.31)*Math.cos(u)),r.airSidereal.value.set(Math.cos(u),Math.sin(u)),r.airSeconds.value=l,r.airPixels.value=e.domElement.height,r.airZoom.value=1}function a(c,l=1,h){i.copy(c).multiplyScalar(l);let u=ci[h];u&&(i.x+=u[0],i.y+=u[1],i.z+=u[2])}return{glsl:Dd,uniforms:r,sun:t,moon:n,step:o,place:a}}var Pi={river:[[61.7,.7,1670,31],[61.72455,.912,1635,33.60175],[61.75778,1.20584,1600,36.47837],[61.92174,1.52614,1565,36.87245],[62.08763,1.87296,1530,35.03192],[62.11495,2.24895,1495,34.04587],[62.12,2.6,1460,36],[62.15232,2.93685,1411.66667,38.31368],[62.11707,3.27773,1363.33333,37.60136],[61.98464,3.61086,1315,35.08131],[61.94498,3.95409,1266.66667,34.34647],[61.94892,4.29299,1218.33333,36.85586],[61.85,4.6,1170,40],[61.68081,4.87645,1132.5,40.13341],[61.50673,5.1766,1095,38.94399],[61.27677,5.43898,1057.5,40.49532],[60.95409,5.6139,1020,45.69692],[60.71136,5.82629,982.5,50.81462],[60.6,6.1,945,52],[60.55261,6.38952,908.16667,49.87939],[60.55327,6.70002,871.33333,51.75616],[60.70753,6.99653,834.5,57.07297],[60.90443,7.28858,797.66667,60.85905],[60.96741,7.5992,760.83333,59.93075],[60.97,7.9,724,57],[60.97247,8.20102,701.5,59.26033],[60.91695,8.49906,679,64.15406],[60.75844,8.77024,656.5,66.18359],[60.65806,9.04941,634,63.2881],[60.61352,9.32486,611.5,59.51681],[60.5,9.55,589,60],[60.33825,9.7201,575.16667,63.98619],[60.16856,9.89295,561.33333,64.06448],[59.97516,10.03341,547.5,59.60911],[59.72788,10.08426,533.66667,55.69888],[59.5068,10.15731,519.83333,56.76076],[59.35,10.3,506,61],[59.22466,10.45771,498.33333,61.40373],[59.11023,10.61863,490.66667,57.88515],[59.07487,10.81699,483,56.22595],[59.07286,11.03531,475.33333,60.16881],[58.98686,11.22353,467.66667,66.52714],[58.85,11.4,460,69],[58.69787,11.60462,451.5,63.8988],[58.49704,11.80017,443,62.26747],[58.2171,11.92497,434.5,66.24044],[57.96914,12.08575,426,70.94641],[57.78628,12.29644,417.5,70.67495],[57.6,12.45,409,66],[57.42219,12.55185,403,65.38866],[57.27182,12.66047,397,69.54733],[57.13356,12.75841,391,72.90888],[56.9709,12.78502,385,70.88004],[56.81398,12.81584,379,65.55536],[56.68,12.9,373,63],[56.53979,12.99941,366.655,66.6719],[56.38142,13.09579,360.31,68.29949],[56.26202,13.23107,353.965,64.63063],[56.18361,13.39123,347.62,59.02886],[56.08716,13.50032,341.275,57.18607],[56,13.57,334.93,60],[55.94989,13.61989,334.29583,63.59463],[55.92222,13.6458,333.66167,62.0046],[55.9059,13.64926,333.0275,59.43692],[55.9008,13.64566,332.39333,61.76456],[55.90312,13.64577,331.75917,68.96759],[55.9,13.64884,331.125,74.744],[55.85,13.66586,329.2225,75.84022],[55.8,13.68651,327.36405,90.05158],[55.75,13.70753,325.65,112.45669],[55.7,13.72193,323.98,127.21896],[55.65,13.72818,322.31,121.58538],[55.6,13.73252,320.591,103.31137],[55.55,13.74486,318.6375,85.99528],[55.5,13.75471,316.635,79.09999],[55.45,13.75886,314.6325,77.29474],[55.4,13.75951,312.63,73.42299],[55.35,13.72022,311.35,64.12328],[55.3,13.68895,310.07,55.16223],[55.25,13.66589,308.79,53.46926],[55.2,13.64936,307.51,65.87005],[55.15,13.63772,306.23,87.80034],[55.1,13.63319,304.93605,108.82042],[55.05,13.6413,303.475,116.21711],[55,13.65617,302,110.0208],[54.95,13.67144,300.525,101.59528],[54.9,13.6824,299.05,101.43475],[54.85,13.68921,297.575,105.64024],[54.8,13.69767,296.1169,101.03798],[54.75,13.7222,294.75875,81.42206],[54.7,13.74581,293.4175,57.85139],[54.65,13.76414,292.07625,46.82436],[54.6,13.7793,290.735,53.46717],[54.55,13.79722,289.39375,69.19589],[54.5,13.82096,288.0525,80.98309],[54.45,13.84923,286.71125,86.06211],[54.4,13.87556,285.40017,89.2923],[54.35,13.88923,284.2125,96.74349],[54.3,13.90167,283.055,108.86247],[54.25,13.91756,281.8975,119.85256],[54.2,13.93312,280.74,120.83793],[54.15,13.94305,279.5825,107.52598],[54.1,13.94319,278.425,84.26157],[54.05,13.93604,277.2675,66.15306],[54,13.92491,276.15704,61.97922],[53.95,13.90592,275.418,67.89408],[53.9,13.88198,274.726,69.79142],[53.85,13.85383,274.034,63.34947],[53.8,13.82536,273.342,58.37969],[53.75,13.80356,272.65,69.00247],[53.7,13.79086,271.958,92.38637],[53.65,13.78586,271.266,114.87133],[53.6,13.78578,270.574,121.35438],[53.55,13.78954,269.882,114.40363],[53.5,13.7991,269.19,102.91947],[53.45,13.83243,268.44929,95.43583],[53.4,13.86801,267.70857,92.36951],[53.35,13.89945,266.96786,88.35446],[53.3,13.92385,266.22714,78.22443],[53.25,13.94359,265.48643,62.25475],[53.2,13.96193,264.74571,48.41811],[53.15,13.9787,264.005,48.0302],[53.1,13.99101,263.26429,64.97353],[53.05,13.99823,262.52357,88.52263],[53,14.00448,261.78286,102.4597],[52.95,14.01526,261.04214,102.03314],[52.9,14.03211,260.30143,98.40952],[52.85,14.05148,259.56071,103.98928],[52.8,14.06919,258.82532,115.91925],[52.75,14.08198,258.18714,118.97547],[52.7,14.09512,257.55429,103.99723],[52.65,14.10861,256.92143,78.89275],[52.6,14.11771,256.28857,59.60941],[52.55,14.11703,255.65569,54.68423],[52.5,14.1056,255.01878,60.47818],[52.45,14.08756,254.37456,68.11302],[52.4,14.06709,253.72407,72.12451],[52.35,14.04467,253.06838,73.49565],[52.3,14.01864,252.40843,78.06046],[52.25,13.99024,251.74516,91.34114],[52.2,13.96509,251.07943,111.33363],[52.15,13.94909,250.41207,126.18133],[52.1,13.9427,249.74357,123.56673],[52.05,13.93065,249.06944,104.5148],[52,13.92111,248.39622,84.3462],[51.95,13.91512,247.72483,76.77935],[51.9,13.9148,247.05587,79.00194],[51.85,13.91905,246.38986,76.85152],[51.8,13.92241,245.72723,63.93752],[51.75,13.91961,245.06838,50.40744],[51.7,13.91036,244.41363,51.05301],[51.65,13.89863,243.76323,68.6935],[51.6,13.88755,243.11737,92.12648],[51.55,13.87615,242.47617,108.17137],[51.5,13.86207,241.83976,112.26814],[51.45,13.84758,241.2095,108.62743],[51.4,13.83635,240.58335,104.44107],[51.35,13.83258,239.96117,104.01575],[51.3,13.83526,239.34283,105.03983],[51.25,13.8395,238.72817,99.5142],[51.2,13.8417,238.11695,81.89068],[51.15,13.84252,237.50889,58.44585],[51.1,13.84381,236.90365,45.04329],[51.05,13.84392,236.30083,51.60151],[51,13.83755,235.7,70.47935],[50.95,13.82085,235.1,84.39077],[50.9,13.7955,234.5,86.07203],[50.85,13.76689,233.9,85.14809],[50.8,13.73722,233.3,94.22013],[50.75,13.7053,232.7,112.07069],[50.7,13.67096,232.1,124.72718],[50.65,13.63852,231.5,121.0174],[50.6,13.61359,230.9,103.14461],[50.55,13.60118,230.3,83.23444],[50.5,13.60216,229.7,74.85206],[50.45,13.61451,229.1,85.37535],[50.4,13.63076,228.5,102.30374],[50.35,13.64248,227.9,99.50649],[50.3,13.65924,227.3,74.81734],[50.25,13.68208,226.7,53.66119],[50.2,13.70196,226.1,44.94945],[50.15,13.71179,225.5,40.06226],[50.1,13.71398,224.9,32.60531],[50.05,13.71561,224.3,26.23351],[50,13.72,223.7,24],[49.95,13.72439,223.1,22.24287],[49.9,13.72602,222.5,29.40515],[49.85,13.72823,221.9,43.75044],[49.8,13.73848,221.3,57.32157],[49.75,13.76193,220.7,60.89472],[49.7,13.79539,220.1,53.32139],[49.65,13.82842,219.5,46.36391],[49.6,13.8515,218.9,51.75173],[49.55,13.87182,218.3,68.58116],[49.5,13.89155,217.7,87.0765],[49.45,13.91334,217.1,98.76197],[49.4,13.92842,216.5,101.56788],[49.35,13.93452,215.9,100.99776],[49.3,13.93475,215.3,105.04111],[49.25,13.93382,214.7,114.33264],[49.2,13.93282,214.1,118.33226],[49.15,13.92874,213.5,105.74728],[49.1,13.922,212.9,79.5255],[49.05,13.91853,212.3,57.14839],[49,13.9237,211.7,52.85991],[48.95,13.93921,211.10276,62.91703],[48.9,13.96158,210.51248,71.73189],[48.85,13.99936,209.92531,71.21459],[48.8,14.03705,209.33999,68.80762],[48.75,14.07613,208.75495,76.3318],[48.7,14.11724,208.16871,95.20826],[48.65,14.1568,207.57989,115.15999],[48.6,14.1899,206.98732,124.60747],[48.55,14.21555,206.3899,119.28493],[48.5,14.23798,205.78672,103.75823],[48.45,14.26218,205.17696,87.47369],[48.4,14.28801,204.56223,78.5923],[48.35,14.28787,203.99943,77.34253],[48.3,14.28598,203.44672,75.29995],[48.25,14.28655,202.90202,65.0587],[48.2,14.29359,202.36527,51.52622],[48.15,14.30679,201.83629,49.50355],[48.1,14.32086,201.31476,67.03317],[48.05,14.33038,200.80022,93.9397],[48,14.33422,200.2921,111.29995],[47.95,14.33452,199.78968,111.50958],[47.9,14.33171,199.29212,104.34777],[47.85,14.32241,198.79844,102.86439],[47.8,14.30291,198.30754,107.84377],[47.75,14.27426,197.81818,108.89092],[47.7,14.24236,197.32898,97.78312],[47.65,14.21283,196.83846,77.21679],[47.6,14.18691,196.34497,57.56824],[47.55,14.16294,195.84677,48.68894],[47.5,14.1414,195.34192,54.09092],[47.45,14.12647,194.82847,68.68609],[47.4,14.12198,194.31273,81.95293],[47.35,14.12139,193.84833,86.70989],[47.3,14.12488,193.38667,86.87866],[47.25,14.12802,192.925,93.55355],[47.2,14.13063,192.46333,110.42622],[47.15,14.13495,192.00167,125.74588],[47.1,14.14075,191.54,123.55065],[47.05,14.14403,191.07833,102.56776],[47,14.14124,190.61667,78.47738],[46.95,14.13391,190.155,67.03387],[46.9,14.12756,189.69333,68.38759],[46.85,14.1263,189.23167,70.5381],[46.8,14.1289,188.76888,65.70377],[46.75,14.1226,188.28667,58.50846],[46.7,14.1171,187.80333,59.1033],[46.65,14.11626,187.32,72.17961],[46.6,14.12246,186.83667,93.59031],[46.55,14.13281,186.35333,113.2806],[46.5,14.1409,185.87,121.49482],[46.45,14.1418,185.38667,114.89013],[46.4,14.13688,184.90333,102.36251],[46.35,14.12814,184.42,93.74595],[46.3,14.11448,183.93667,93.46956],[46.25,14.0931,183.45333,91.66874],[46.2,14.06186,182.96979,79.07064],[46.15,14.01467,182.48375,57.88203],[46.1,13.96702,181.9975,45.07998],[46.05,13.92358,181.51125,51.05714],[46,13.88441,181.025,71.60294],[45.95,13.84771,180.53875,89.62151],[45.9,13.81431,180.0525,96.63614],[45.85,13.7882,179.56625,96.90119],[45.8,13.7728,179.07722,100.48167],[45.75,13.76619,178.57875,109.29252],[45.7,13.76083,178.0775,117.39497],[45.65,13.75202,177.57625,115.29634],[45.6,13.74136,177.075,101.34631],[45.55,13.73077,176.57375,79.53483],[45.5,13.71904,176.0725,60.94366],[45.45,13.70278,175.57125,54.76409],[45.4,13.68064,175.0732,61.2017],[45.35,13.65419,174.65333,70.52868],[45.3,13.63085,174.23667,72.39025],[45.25,13.6128,173.82,69.41266],[45.2,13.5985,173.40333,74.73772],[45.15,13.58496,172.98667,94.22282],[45.1,13.5726,172.57,117.4545],[45.05,13.56439,172.15333,127.06599],[45,13.5605,171.73667,117.1613],[44.95,13.5562,171.32,99.40954],[44.9,13.54539,170.90333,86.74794],[44.85,13.52478,170.48667,82.94808],[44.8,13.49728,170.05993,80.39564],[44.75,13.46473,169.585,72.98135],[44.7,13.42564,169.1,60.99868],[44.65,13.37832,168.615,51.9859],[44.6,13.32299,168.13,52.89003],[44.55,13.26427,167.645,69.00799],[44.5,13.20904,167.16,91.65643],[44.45,13.15951,166.675,109.62251],[44.4,13.11469,166.19,112.2475],[44.35,13.07245,165.705,105.61687],[44.3,13.03432,165.22,101.56813],[44.25,13.00434,164.735,106.34474],[44.2,12.98194,164.25,109.80265],[44.15,12.96226,163.765,99.94425],[44.1,12.93991,163.28,76.14259],[44.09653,12.94168,163.11833,76.9211],[44.09778,12.9501,162.95667,71.6556],[44.09626,12.96006,162.795,63.2023],[44.08445,12.95993,162.63333,58.18924],[44.05486,12.95259,162.47167,58.6749],[44,12.94,162.31,60],[43.91833,12.90889,160.75833,60.67229],[43.82095,12.84184,159.20667,59.08169],[43.69656,12.79972,157.655,61.42779],[43.54825,12.795,156.10333,69.45271],[43.40267,12.76103,154.55167,77.67937],[43.26,12.72,153,80],[43.1091,12.71185,150.5,78.84587],[42.9495,12.70654,148,83.77258],[42.78704,12.64315,145.5,94.75284],[42.61787,12.59899,143,103.8406],[42.43995,12.62576,140.5,104.95316],[42.26,12.65,138,102],[42.07039,12.66054,134.83333,107.91538],[41.87952,12.71931,131.66667,119.19858],[41.69166,12.81951,128.5,125.72525],[41.48701,12.85108,125.33333,122.76497],[41.28241,12.86122,122.16667,117.4026],[41.1,12.92,119,120],[40.92341,12.98194,115.66667,127.56095],[40.73118,13.01594,112.33333,127.61464],[40.56043,13.08502,109,118.49268],[40.42966,13.21611,105.66667,110.03826],[40.29698,13.31914,102.33333,111.24575],[40.17,13.4,99,119],[40.08988,13.50507,97.66667,117.92326],[40.0457,13.62157,96.33333,109.22412],[39.97576,13.71833,95,103.83063],[39.90443,13.81584,93.66667,108.76322],[39.85922,13.93647,92.33333,118.26772],[39.78,14.05,91,121],[39.65363,14.1455,88.16667,114.24242],[39.52592,14.2687,85.33333,113.08795],[39.40662,14.42599,82.5,122.37545],[39.24009,14.52348,79.66667,133.87209],[39.04287,14.57798,76.83333,136.40945],[38.86,14.65,74,130],[38.66098,14.70071,70.66667,131.8566],[38.43033,14.67896,67.33333,143.84231],[38.19407,14.6713,64,155.18072],[37.97602,14.75079,60.66667,155.33472],[37.77074,14.81363,57.33333,147.50238],[37.59,14.86,54,145],[37.46261,14.9592,51.33333,156.55485],[37.3796,15.09201,48.66667,164.15774],[37.27203,15.20032,46,159.03336],[37.15557,15.3022,43.33333,148.21726],[37.07054,15.43786,40.66667,146.0159],[36.96,15.56,38,156],[36.80005,15.63704,35.33333,161.18429],[36.63104,15.72198,32.66667,153.32359],[36.47527,15.85223,30,142.99799],[36.2904,15.93463,27.33333,144.3513],[36.08607,15.98098,24.66667,157.20884],[35.91,16.08,22,167],[35.74192,16.22303,18.33333,160.73289],[35.53091,16.35977,14.66667,155.34083],[35.33022,16.51399,11,164.23624],[35.20961,16.72577,7.33333,183.35011],[35.10379,16.90161,3.66667,195.52575],[35,17,0,192]],fjord:[[35,17,0,0],[34.1,17.83,.46,56],[33.5,19.65,.74,121],[32,22,.98,210],[29.35,22.6,1.18,271],[25,22,1.53,296],[21.1,22.65,1.21,291],[18.5,22.05,1.34,249],[16,23,1.71,203],[13.55,25,2.03,170],[12,28,2.59,139],[12.7,31.1,3.6,116],[11.9,35.4,4.15,127]],summits:[[0,2.36,4402.91667],[6.5,-2.61,4077.41667],[13,2.76625,4141.08333],[19.5,-2.65,4687.58333],[26,2.43,4234.58333],[32.5,-2.42,4130.33333],[39,2.54,4346.25],[45.5,-2.82,4704.75],[52,2.57,4361.58333],[58.5,-2.46,4371.66667],[65,2.68,4248.58333],[71.5,-2.52,4437.66667]]};function s1(s,e){let t=document.createElement("canvas"),n=t.getContext("2d"),i=s.name.length==1?161:113,r=s.name.length==1?164:94,o=s.name.length*r+78;t.width=408,t.height=o*2,n.scale(2,2);let a=9986,c=()=>((a=Math.imul(a,1664525)+1013904223|0)>>>0)/4294967296;function l(f,m,v,g){n.save(),n.translate(f,m),n.rotate([-.023,.03,-.064,-.013,.042,-.03][g]),n.font=i+"px Summit",n.textAlign="center",n.textBaseline="middle";let p=n.measureText(v),x=(p.actualBoundingBoxLeft-p.actualBoundingBoxRight)*.5,_=(p.actualBoundingBoxAscent-p.actualBoundingBoxDescent)*.5,y=n.createLinearGradient(-19,-50,8,54);y.addColorStop(0,"#0a192e"),y.addColorStop(.38,"#13263c"),y.addColorStop(1,"#203c56"),n.fillStyle=y,n.strokeStyle="rgba(255,232,179,.9)",n.lineWidth=1.7,n.strokeText(v,x,_),n.fillText(v,x,_),n.globalCompositeOperation="source-atop";for(let M=0;M<550;M++)n.fillStyle="rgba(254,202,118,"+(.035+c()*.45)+")",n.fillRect(c()*132-66,c()*108-54,c()*1.75,.32+c()*1.54);n.restore()}[...s.name].forEach((f,m)=>l(116+[0,-4,3,-2,0,-3][m],28+r*(.54+m),f,m)),n.save(),n.translate(34,37),n.rotate(Math.PI/2),n.font="bold 14px Georgia,serif",n.fillStyle="#16273e";let h=s.en.toUpperCase(),u=0,d=3.55;n.scale(Math.min(1,(o-107)/(n.measureText(h).width+d*h.length)),1);for(let f of h)n.fillText(f,u,0),u+=n.measureText(f).width+d;n.restore(),n.save(),n.translate(29,o-60),n.rotate(-.052),n.fillStyle="#aa3123",n.beginPath(),n.roundRect(-17,-30,34,59,4),n.fill(),n.strokeStyle="#ffebbf",n.lineWidth=1.4,n.strokeRect(-14,-27,28,53),n.fillStyle="#fff4da",n.font="bold 22px STKaiti,KaiTi,serif",n.textAlign="center",n.fillText("環",0,-4),n.fillText("論",0,20),n.globalCompositeOperation="destination-out";for(let f=0;f<174;f++)n.fillRect((c()-.5)*35,(c()-.5)*61,c()*1.35,c()*2);return n.restore(),t}function Nd(s,e,t,n){let i=document.createElement("div");i.id="writing",e.append(i);let{clamp:r,smoothstep:o}=s.MathUtils,a=!1,c=null,l=0,h=Pi.summits.map(([m,v,g],p)=>({pos:new s.Vector3(m,g*.001,v),p:new s.Vector3,id:p,name:window.RINGS[p].name}));function u(m){let v=document.createElement("button");v.className="inscription",v.setAttribute("aria-label","查阅"+m.name),v.setAttribute("aria-haspopup","dialog");let g=window.RINGS[m.id];v.append(s1(g,m.id)),v.onclick=()=>{n(),t(`<small>${g.en}　·　${Math.round(m.pos.y*1e3)} m</small><h2>${g.name}</h2><p>${g.def}</p><p>${g.example}</p><p>${g.idea}</p><button class="action" data-go="p${m.id}">环绕这座山　↗</button>`)};let p=document.createElement("div");p.className="pin",p.innerHTML="<b></b><i></i>",i.append(p,v),m.tag=v,m.pin=p}function d(){c&&(c.pin.hidden=c.tag.hidden=!0),c=null}function f(m,v,g,p){let x=m?.cam;if(!x||x.position.y<2.1||!m.manual&&v!=="flight"&&!/^p\d/.test(v)){d();return}if(!a){l||(l=1,document.fonts.load("48px Summit","环").then(()=>a=!0).catch(()=>a=!0));return}let _=innerWidth,y=innerHeight,M=null,S=1/0;for(let G of h){if(v[0]==="p"&&!m.manual&&G.id!==+v.slice(1))continue;let ce=G.pos.distanceTo(x.position);if(ce>21)continue;let ne=G.p.copy(G.pos).project(x),ve=.5+.5*ne.x,ue=.5-.5*ne.y;if(ne.z<0||ne.z>1||ve<.035||ve>.965||ue<.105||ue>.79)continue;let oe=Math.hypot((ve-.5)*1.26,ue-.37)+.024*ce-(c===G?.109:0);if(oe>=S)continue;let me=!0;for(let q=1;q<45;q++){let Z=q/46,we=x.position;if(m.ground(we.x+(G.pos.x-we.x)*Z,we.z+(G.pos.z-we.z)*Z)>we.y+(G.pos.y-we.y)*Z+.035){me=!1;break}}me&&(M=G,S=oe,G.x=ve*_,G.y=ue*y,G.d=ce)}if(!M){d();return}let b=M;c!==b&&(d(),c=b,b.tag||u(b),b.side=b.x>_*.64?-1:b.x<_*.36?1:b.id%2?-1:1,b.pin.hidden=b.tag.hidden=!1,b.since=g+(v==="flight"&&g<1&&!p?.9:0)),p&&(b.since=Math.min(b.since,g-1.3));let T=g-b.since,w=p?1:o(T,0,v==="flight"&&g>12?.7:1.27),A=p?1:o(T,0,.42)*(1-o(b.d,16.5,21))*o(b.y/y,.105,.155),C=Math.min(y*.154,_*(_/y<.82?.195:.121))*(b.name.length===1?1.35:1),D=C*b.tag.firstChild.height/b.tag.firstChild.width,N=Math.min(C*1.46,_*.234),W=r(b.x+N*b.side,C*.63,_-C*.63),k=r(b.y+D*.24,.143*y+.5*D,.801*y-.5*D),J=A*o(Math.abs(b.x-W)/C,.51,.87);b.tag.style.width=C+"px",b.tag.style.opacity=J,b.tag.style.pointerEvents=J>.34?"auto":"none",b.tag.style.transform=`translate3d(${W}px,${k}px,0) translate(-50%,-50%)`,b.tag.style.maskImage=w===1?"none":`linear-gradient(172deg,black ${w*138-26}%,transparent ${w*138-10}%)`,b.pin.style.transform=`translate3d(${b.x}px,${b.y}px,0)`,b.pin.style.opacity=J;let ae=W-b.x-(b.side>0?.478:-.37)*C,Y=k-b.y-.31*D;return b.pin.firstElementChild.style.transform=`rotate(${Math.atan2(Y,ae)}rad) scaleX(${Math.hypot(ae,Y)*Math.min(1,w*4)})`,J>.2?b.name:null}return{draw:f,clear:d}}var r1=[[0,57.65,4.36,-.31,85,-5,0,52],[2.7,59.25,4.58,.06,116,-9,-4,54],[5.2,60.84,4.38,1.33,151,-24,-5,59],[7.2,61.48,3.94,2.96,174,-47,-2,64],[8.8,61.58,3.27,3.96,179,-54,0,70],[10,61.6,2.8,4.4,181,-55,1,72],[11.2,61.55,2.18,5.16,186,-40,3,69],[12.8,61.36,1.72,6.22,191,-24,1,64],[15.4,60.58,1.19,9.39,203,-17,5,60],[21.2,55.84,.98,13.56,261,-12,2,55],[23.45,53.17,.931,13.9,274,-17,1,55],[25.4,51.7,.809,13.913,275,-26,1,58],[27.2,50.9,.641,13.776,277,-26,3,58],[29.5,50.49,.455,13.611,260,-27,-2,61],[32,50.24,.354,13.691,257,-34,-3,63],[34,50.113,.288,13.713,270,-28,0,62],[49,48.65,.656,14.23,277,-18,4,57],[52.4,46.23,.744,13.998,288,-11,0,58],[55.8,43.06,.558,12.77,269,-11,-4,57],[57.9,41.83,.389,12.744,284,-17,1,56],[59.4,41.334,.295,12.651,306,-29,4,55],[61.1,41.147,.224,12.586,331,-45,5,55],[62.5,41.106,.184,12.563,347,-58,2,55],[63.9,41.1,.164,12.554,360,-54,0,54],[65.5,41.09988,.155,12.5543,364,-33,0,52],[67.3,41.09976,.14831,12.5544,370,-7.5,0,52],[71,41.09979,.14833,12.55164,362,3.4,0,52],[74,41.10026,.14833,12.547,361,5.1,0,52],[77,41.10009,.14835,12.5412,369,5.9,0,53],[79,41.10005,.151,12.5397,358,1,1,54],[81.6,41.1,.164,12.535,334,-17,3,56],[83.3,41.084,.194,12.522,292,-30,5,57],[85.6,40.857,.342,12.78,232,-21,4,57],[88.4,40.04,.41,13.64,220,-10,-1,57],[91.5,37.69,.334,14.8,232,-9,2,56],[94.9,35,.196,17,206,-7,-3,57],[97.6,34.1,.136,17.83,199,-5,0,58],[99.8,33.5,.091,19.65,202,-3,1,58],[103,32,.051,22,242,-2,5,57],[106,29.35,.039,22.6,275,-1,1,55],[109.6,25,.049,22,268,-2,-2,54],[113.2,21.1,.144,22.65,277,-6,3,55],[116,18.51,.159,22.04,306,-8,3,52],[118,17.77,.095,21.24,314,-10,1,50],[120,17.533,.04,21.01,299,-12,0,49],[123,17.465,.015,20.932,263,-6,-1,50],[126,17.439,.012,20.975,319,-6,3,51],[128.6,17.394,.018,20.99,369,-9,4,54],[131,17.298,.082,21.04,461,-14,7,57],[134,16.47,.205,22.52,580,-9,6,56],[137,13.55,.19,25,565,-6,-2,57],[140,12,.153,28,534,-3,-2,56],[143,12.7,.31,31.1,487,-8,-3,56],[146,16,.651,34.5,468,-9,-4,57],[149,20.83,.821,36.45,459,-15,-1,56],[151.9,22.856,.567,36.57,439,-21,2,56],[154.6,23.76,.217,36.66,407,-35,4,55],[157.2,23.946,.086,36.485,364,-28,1,54],[160,23.969,.097,36.164,351,-23,0,54],[163.1,23.852,.184,35.9,382,-35,-3,55],[166.6,23.988,.46,35.582,368,-77,0,52],[168.5,24.02,.524,35.51,358,-86,0,51],[171.3,23.872,.657,35.383,285,-54,2,54],[174,23.267,.751,35.597,249,-21,4,57],[177,21.24,.658,36.279,252,-8,2,58],[181,16.47,.38,37.616,244,-6,-2,56],[184.5,14.581,.201,38.281,215,-6,-4,54],[188,14.053,.057,38.706,190,-3,-2,52],[191,14,.016,38.946,181,3,0,51],[194,14,.0088,39,175.073,6.704,0,51]],is=33;function su(s){return s<15.4?s:s<46.2?15.4+(s-15.4)*5.8/30.8:s<59?s-25:s<82?34+(s-59)*15/23:s-is}var li=r1.map(([s,...e])=>[s<21.2?s:s+(s<49?25:is),...e]);li.push([17.55,59.727,.81,10.756,220,-21,4,60],[19.8,59.265,.597,11.19,228,-23,1,59],[21.6,59.138,.5152,11.316,231,-24,0,58],[23,59.113,.4908,11.341,233,-19,-1,55],[24.4,59.1035,.48485,11.348,234,-13,0,52],[26.4,59.1,.48423,11.35,236,-10,0,51],[29.2,59.093,.48349,11.354,242,-7,1,52],[30.8,59.081,.484,11.361,245,-5,1,55],[32.8,59.031,.487,11.385,252,-13,1,58],[34.7,58.925,.47095,11.407,252,-15,-3,58],[36,58.871,.4634,11.413,239,-12,-3,58],[38,58.841,.4611,11.419,222,-9,-1,58],[39,58.817,.46055,11.437,218,-8,0,59],[40.25,58.79,.462,11.48,217,-6,0,59],[42,58.66,.5,11.63,223,-11,1,59],[43.5,58.19,.679,12.1,237,-16,-1,58],[61.6,50.049,.238,13.689,293,-15,2,58],[64.1,50.012,.2278,13.676,278,-11,0,54],[66.2,50.001,.22652,13.6742,268,-10,0,54],[69.3,49.987,.22594,13.6738,254,-9,0,54],[71.8,49.973,.22557,13.68,229,-7,0,55],[74.4,49.945,.22515,13.712,242,-4,0,59],[76.6,49.902,.22565,13.73,257,-2,-1,59],[78.5,49.825,.237,13.732,260,-6,-2,60],[80.4,49.576,.329,13.85,256,-14,2,58]);li.sort((s,e)=>s[0]-e[0]);var ss={flight:-53,dive:0,estuary:92+is,fjord:104+is,moon:194+is},ru=86,ou=ss.moon+ru,Zn=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),Ud=s=>s<0?"flight":s<24?"dive":s<55?"valley":s<87?"forest":s<113.6?"fjord":s<132?"hall":s<149?"fjord":s<176?"lagoon":s<186?"fjord":"moon",Fd=s=>s<6?"云端 · 穿云山口":s<10?"云顶俯冲":s<12?"穿过云层":s<19?"冰川山口":s<26?"克罗萨河谷":s<36?"克罗萨 · 俯瞰河洲":s<45?"克罗萨 · 贴水入谷":s<55?"克罗萨 · 下游":s<87?"山麓森林":s<98?"冲积河口":s<115?"峡湾":s<133?"数学庇护所 · 01B":s<147?"峡湾 · 外海":s<164?"环礁浅海":s<175?"蓝洞":s<187?"日落 · 外海":s<207?"月下星河":"循星带登月";function zd(s){let e=[[-53,6.52],[-37,6.92],[0,7.56],[12,8.38],[40,11.72],[74,12.7],[124,14.75],[165,15.7],[174,17.43],[185,19.26],[193,22]],t=1;for(;t<e.length-1&&e[t][0]<s;)t++;let[n,i]=e[t-1],[r,o]=e[t];return i+(o-i)*Math.min(1,Math.max(0,(s-n)/(r-n)))}function Od(s){let e=li.map((i,r)=>i.map((o,a)=>{let c=li[r-1],l=li[r+1];if(!l)return 0;if(!c)return(l[a]-o)/(l[0]-i[0]);let h=(o-c[a])/(i[0]-c[0]),u=(l[a]-o)/(l[0]-i[0]);return h*u>0?2*h*u/(h+u):0})),t=new s.Euler(0,0,0,"YXZ"),n=Math.PI/180;return(i,r)=>{let o=0;for(;o<li.length-2&&r>li[o+1][0];)o++;let a=li[o],c=li[o+1],l=c[0]-a[0],h=Math.min(1,Math.max(0,(r-a[0])/l)),u=d=>a[d]+Zn(h)*(c[d]-a[d])+l*h*(1-h)*((1-h)*e[o][d]-h*e[o+1][d]);i.position.set(u(1),u(2),u(3)),i.quaternion.setFromEuler(t.set(n*u(5),-n*u(4),n*u(6),"YXZ")),i.fov=u(7)+Math.max(0,1.25-i.aspect)*30}}var qs=`
 uniform int inlay;
 float surveyEdge(vec3 p, float distanceM){
   if(inlay==1){
     float outer=max(abs(p.x)/5150.,abs(p.z)/4750.);
     return max(smoothstep(.774,1.,outer),smoothstep(2410.,3480.,distanceM));
   }
   return max(smoothstep(52.,75.,length(p.xz+vec2(0.,10.))),smoothstep(114.,205.,distanceM));
 }
`;function Bd(s,e){let t=["valley","forest","lagoon"].map(f=>({id:f,origin:new s.Vector3(...ci[f]),p:new s.Vector3})),n={position:new s.Vector3,quaternion:new s.Quaternion,fov:52},i=new s.OrthographicCamera(-1,1,1,-1,0,1),r={normalView:{value:new s.Matrix3},pixelRay:{value:new s.Vector2},surveyEye:{value:new s.Vector3},clipPlanes:{value:new s.Vector4},surveyRGB:{value:null},surveyZ:{value:null},inlay:{value:0}},o=new s.ShaderMaterial({uniforms:r,transparent:!0,depthWrite:!0,depthTest:!0,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:qs+`
    varying vec2 st;
    uniform sampler2D surveyRGB,surveyZ;
    uniform vec4 clipPlanes;
    uniform vec2 pixelRay;
    uniform vec3 surveyEye;
    uniform mat3 normalView;
    void main(){
      float z=texture2D(surveyZ,st).x;
      if(z>=1.)discard;
      float n=clipPlanes.x,f=clipPlanes.y;
      float viewZ=n/(1.-z+z*n/f);
      vec3 v=normalView*vec3((2.*st-1.)*pixelRay,-1.)*viewZ;
      float edge=surveyEdge(surveyEye+v,length(v));
      if(edge>=1.)discard;
      vec3 c=texture2D(surveyRGB,st).rgb;
      if(inlay==1)c=sRGBTransferOETF(vec4(c,1.)).rgb;
      // Bias only in the collar shared with the 50 m DEM. This avoids
      // z-fighting between coincident survey and low-resolution triangles.
      float collar=inlay==1?33.:1.2;
      float d=max(viewZ-collar*smoothstep(0.,.45,edge),clipPlanes.z);
      gl_FragDepth=(1.-clipPlanes.z/d)/(1.-clipPlanes.z/clipPlanes.w);
      gl_FragColor=vec4(c,1.-edge);
    }`}),a=new s.Mesh(new s.PlaneGeometry(2,2),o);a.frustumCulled=!1;function c(f){let m;for(let v of t){let{x:g,y:p,z:x}=v.p.copy(f).sub(v.origin).multiplyScalar(1e3);v.id==="valley"?(v.range=Math.hypot(Math.max(0,Math.abs(g)-5150),Math.max(0,Math.abs(x)-4750),Math.max(0,p-1950)),v.edge=Math.max(Math.abs(g)/5150,Math.abs(x)/4750),v.edge<1&&p<1940&&(m=v)):v.id==="forest"?(v.edge=Math.hypot(g,x+10)/75,v.range=Math.hypot(g,p,x+10),v.edge<1&&p<110&&(m=v)):Math.abs(g)<1050&&x>=-1730&&x<305&&p<1e3&&(m=v)}return m}function l(f,m,v){let g=c(f),p=g&&v[g.id];if(!p)return m;let x=p.surface(g.p.x,g.p.z)*.001+g.origin.y;return g.id==="lagoon"?Math.max(m,x):x+(m-x)*Zn((g.edge-.8)*5)}function h(f,m,v){let g=t.find(p=>p.id===f);v.position.copy(g.origin).addScaledVector(m.position,.001),v.quaternion.copy(m.quaternion),v.fov=m.fov}function u(f){let m=r.clipPlanes.value;m.z=f.near*1e3,m.w=f.far*1e3;let v=e.autoClear;e.autoClear=!1,e.render(a,i),e.autoClear=v}function d(f,m,v,g,p,x,_){let[y,M]=t,S=y.range<3485&&m.valley?y:M.range<281&&m.forest?M:null,b=f.coast.inlay.value=r.inlay.value=S?S===y?1:2:0;if(!b)return null;let T=m[S.id],{width:w,height:A}=e.domElement;S.target||(S.target=new s.WebGLRenderTarget(w,A,b===1?{colorSpace:s.SRGBColorSpace,depthBuffer:!1}:{depthTexture:new s.DepthTexture(w,A,s.UnsignedIntType)}));let C=S.target;(C.width!==w||C.height!==A)&&C.setSize(w,A),n.position.copy(S.p),n.quaternion.copy(v.quaternion),n.fov=v.fov;let D=e.getRenderTarget();e.setRenderTarget(C),e.setClearColor(0,0),b===1?T.draw(g,0,p,n,_):T.draw(g,x,0,0,p.hour,n),e.setRenderTarget(D);let N=T.cam;return r.surveyRGB.value=C.texture,r.surveyZ.value=b===1?T.depth():C.depthTexture,u.near=N.near*.001,r.surveyEye.value.copy(N.position),r.clipPlanes.value.set(N.near,N.far,0,0),r.normalView.value.setFromMatrix4(N.matrixWorld),r.pixelRay.value.set(1/N.projectionMatrix.elements[0],1/N.projectionMatrix.elements[5]),u}return{measure:c,toWorld:h,detail:d,floor:l,patches:t}}function kd(s,e){let t=new s.Euler(0,0,0,"YXZ"),n=new s.Vector3,i=new s.Vector3,r=i.clone();function o(){t.setFromQuaternion(e.quaternion,"YXZ"),n.set(0,0,0)}function a(c,l,h){let{keys:u,dx:d,dy:f,pulse:m,dt:v}=c,g=S=>Number(u.has(S));t.y+=d+v*(g("ArrowLeft")-g("ArrowRight")),t.x=s.MathUtils.clamp(t.x+f+(g("ArrowUp")-g("ArrowDown"))*v,-Math.PI/2,Math.PI/2),t.z*=Math.exp(-3.8*v),e.quaternion.setFromEuler(t);let p=e.position,x=Math.max(0,p.y-l),M=(h==="forest"||h==="hall"?Math.min(.16,.0024+x*.42):Math.min(2.34,.007+x*.77))*(g("ShiftLeft")||g("ShiftRight")?4:1);i.set(0,0,-1).applyQuaternion(e.quaternion).multiplyScalar(g("KeyW")-g("KeyS")+m),r.set(1,0,0).applyQuaternion(e.quaternion),i.addScaledVector(r,g("KeyD")-g("KeyA")),i.y+=g("KeyE")-g("KeyQ"),n.lerp(i.multiplyScalar(M),1-Math.exp(-v*6)),p.addScaledVector(n,v),p.x=s.MathUtils.clamp(p.x,-11,83),p.z=s.MathUtils.clamp(p.z,-11,47.7),p.y=Math.min(p.y,9)}return{take:o,steer:a}}var oi={};t1(oi,{ACESFilmicToneMapping:()=>If,AddEquation:()=>yi,AddOperation:()=>Tf,AdditiveAnimationBlendMode:()=>Kh,AdditiveBlending:()=>Bh,AgXToneMapping:()=>Lf,AlphaFormat:()=>Yh,AlwaysCompare:()=>Zf,AlwaysDepth:()=>Xa,AlwaysStencilFunc:()=>Pl,AmbientLight:()=>La,AnimationAction:()=>Wa,AnimationClip:()=>$i,AnimationLoader:()=>Kl,AnimationMixer:()=>ch,AnimationObjectGroup:()=>ah,AnimationUtils:()=>Zl,ArcCurve:()=>$o,ArrayCamera:()=>ka,ArrowHelper:()=>Dh,AttachedBindMode:()=>Rl,Audio:()=>Ga,AudioAnalyser:()=>oh,AudioContext:()=>Xr,AudioListener:()=>sh,AudioLoader:()=>nh,AxesHelper:()=>Lh,BackSide:()=>en,BasicDepthPacking:()=>Bf,BasicShadowMap:()=>jp,BatchedMesh:()=>Wo,Bone:()=>Ar,BooleanKeyframeTrack:()=>Qn,Box2:()=>yh,Box3:()=>Gt,Box3Helper:()=>Ph,BoxGeometry:()=>qi,BoxHelper:()=>Rh,BufferAttribute:()=>St,BufferGeometry:()=>mt,BufferGeometryLoader:()=>Ba,ByteType:()=>Hh,Cache:()=>kn,Camera:()=>Ss,CameraHelper:()=>Ch,CanvasTexture:()=>Xl,CapsuleGeometry:()=>Zo,CatmullRomCurve3:()=>Qo,CineonToneMapping:()=>Pf,CircleGeometry:()=>Ko,ClampToEdgeWrapping:()=>_n,Clock:()=>Va,Color:()=>Je,ColorKeyframeTrack:()=>Hr,ColorManagement:()=>xt,CompressedArrayTexture:()=>Wl,CompressedCubeTexture:()=>ql,CompressedTexture:()=>Ts,CompressedTextureLoader:()=>Jl,ConeGeometry:()=>Pr,ConstantAlphaFactor:()=>Sf,ConstantColorFactor:()=>bf,Controls:()=>Uh,CubeCamera:()=>Lo,CubeReflectionMapping:()=>ii,CubeRefractionMapping:()=>Ai,CubeTexture:()=>Xi,CubeTextureLoader:()=>jl,CubeUVReflectionMapping:()=>Ls,CubicBezierCurve:()=>Ir,CubicBezierCurve3:()=>ea,CubicInterpolant:()=>Aa,CullFaceBack:()=>zh,CullFaceFront:()=>of,CullFaceFrontBack:()=>Jp,CullFaceNone:()=>rf,Curve:()=>mn,CurvePath:()=>na,CustomBlending:()=>cf,CustomToneMapping:()=>Df,CylinderGeometry:()=>Rr,Cylindrical:()=>vh,Data3DTexture:()=>_i,DataArrayTexture:()=>bs,DataTexture:()=>bn,DataTextureLoader:()=>$l,DataUtils:()=>Ll,DecrementStencilOp:()=>um,DecrementWrapStencilOp:()=>dm,DefaultLoadingManager:()=>nd,DepthFormat:()=>ys,DepthStencilFormat:()=>Os,DepthTexture:()=>Tr,DetachedBindMode:()=>Uf,DirectionalLight:()=>Da,DirectionalLightHelper:()=>Th,DiscreteInterpolant:()=>Ea,DodecahedronGeometry:()=>Jo,DoubleSide:()=>qn,DstAlphaFactor:()=>vf,DstColorFactor:()=>yf,DynamicCopyUsage:()=>Cm,DynamicDrawUsage:()=>bm,DynamicReadUsage:()=>Am,EdgesGeometry:()=>jo,EllipseCurve:()=>Cs,EqualCompare:()=>Wf,EqualDepth:()=>Za,EqualStencilFunc:()=>vm,EquirectangularReflectionMapping:()=>Zr,EquirectangularRefractionMapping:()=>Kr,Euler:()=>dn,EventDispatcher:()=>wn,ExternalTexture:()=>Cr,ExtrudeGeometry:()=>oa,FileLoader:()=>In,Float16BufferAttribute:()=>Bl,Float32BufferAttribute:()=>nt,FloatType:()=>an,Fog:()=>Fo,FogExp2:()=>Uo,FramebufferTexture:()=>Hl,FrontSide:()=>$n,Frustum:()=>wi,FrustumArray:()=>Ho,GLBufferAttribute:()=>dh,GLSL1:()=>Pm,GLSL3:()=>jh,GreaterCompare:()=>qf,GreaterDepth:()=>Ja,GreaterEqualCompare:()=>Yf,GreaterEqualDepth:()=>Ka,GreaterEqualStencilFunc:()=>Mm,GreaterStencilFunc:()=>ym,GridHelper:()=>Ah,Group:()=>vi,HalfFloatType:()=>Fs,HemisphereLight:()=>Ca,HemisphereLightHelper:()=>Sh,IcosahedronGeometry:()=>aa,ImageBitmapLoader:()=>th,ImageLoader:()=>Qi,ImageUtils:()=>Do,IncrementStencilOp:()=>hm,IncrementWrapStencilOp:()=>fm,InstancedBufferAttribute:()=>bi,InstancedBufferGeometry:()=>Oa,InstancedInterleavedBuffer:()=>fh,InstancedMesh:()=>Go,Int16BufferAttribute:()=>zl,Int32BufferAttribute:()=>Ol,Int8BufferAttribute:()=>Nl,IntType:()=>Qa,InterleavedBuffer:()=>Es,InterleavedBufferAttribute:()=>Yi,Interpolant:()=>Zi,InterpolateDiscrete:()=>mr,InterpolateLinear:()=>Io,InterpolateSmooth:()=>Ao,InterpolationSamplingMode:()=>Lm,InterpolationSamplingType:()=>Dm,InvertStencilOp:()=>pm,KeepStencilOp:()=>Oi,KeyframeTrack:()=>cn,LOD:()=>Bo,LatheGeometry:()=>ca,Layers:()=>ws,LessCompare:()=>Hf,LessDepth:()=>Ya,LessEqualCompare:()=>Jh,LessEqualDepth:()=>Gi,LessEqualStencilFunc:()=>xm,LessStencilFunc:()=>gm,Light:()=>Hn,LightProbe:()=>Fa,Line:()=>Gn,Line3:()=>_h,LineBasicMaterial:()=>Zt,LineCurve:()=>Dr,LineCurve3:()=>ta,LineDashedMaterial:()=>Sa,LineLoop:()=>qo,LineSegments:()=>An,LinearFilter:()=>Ft,LinearInterpolant:()=>Gr,LinearMipMapLinearFilter:()=>tm,LinearMipMapNearestFilter:()=>em,LinearMipmapLinearFilter:()=>En,LinearMipmapNearestFilter:()=>Jr,LinearSRGBColorSpace:()=>Wi,LinearToneMapping:()=>Cf,LinearTransfer:()=>vr,Loader:()=>Kt,LoaderUtils:()=>qr,LoadingManager:()=>Wr,LoopOnce:()=>Ff,LoopPingPong:()=>Of,LoopRepeat:()=>zf,MOUSE:()=>Zp,Material:()=>Ht,MaterialLoader:()=>za,MathUtils:()=>Nm,Matrix2:()=>xh,Matrix3:()=>dt,Matrix4:()=>at,MaxEquation:()=>ff,Mesh:()=>Lt,MeshBasicMaterial:()=>Vn,MeshDepthMaterial:()=>kr,MeshDistanceMaterial:()=>Vr,MeshLambertMaterial:()=>ba,MeshMatcapMaterial:()=>wa,MeshNormalMaterial:()=>Ma,MeshPhongMaterial:()=>ya,MeshPhysicalMaterial:()=>xa,MeshStandardMaterial:()=>Br,MeshToonMaterial:()=>_a,MinEquation:()=>uf,MirroredRepeatWrapping:()=>pr,MixOperation:()=>Ef,MultiplyBlending:()=>Vh,MultiplyOperation:()=>Yr,NearestFilter:()=>Yt,NearestMipMapLinearFilter:()=>Qp,NearestMipMapNearestFilter:()=>$p,NearestMipmapLinearFilter:()=>Ns,NearestMipmapNearestFilter:()=>Gh,NeutralToneMapping:()=>Nf,NeverCompare:()=>Gf,NeverDepth:()=>qa,NeverStencilFunc:()=>mm,NoBlending:()=>ti,NoColorSpace:()=>ri,NoToneMapping:()=>ni,NormalAnimationBlendMode:()=>Lc,NormalBlending:()=>Vi,NotEqualCompare:()=>Xf,NotEqualDepth:()=>ja,NotEqualStencilFunc:()=>_m,NumberKeyframeTrack:()=>Ki,Object3D:()=>wt,ObjectLoader:()=>eh,ObjectSpaceNormalMap:()=>Vf,OctahedronGeometry:()=>zr,OneFactor:()=>pf,OneMinusConstantAlphaFactor:()=>Af,OneMinusConstantColorFactor:()=>wf,OneMinusDstAlphaFactor:()=>xf,OneMinusDstColorFactor:()=>_f,OneMinusSrcAlphaFactor:()=>Po,OneMinusSrcColorFactor:()=>gf,OrthographicCamera:()=>Ds,PCFShadowMap:()=>Oh,PCFSoftShadowMap:()=>af,PMREMGenerator:()=>Uc,Path:()=>Rs,PerspectiveCamera:()=>Ut,Plane:()=>zn,PlaneGeometry:()=>Is,PlaneHelper:()=>Ih,PointLight:()=>Ia,PointLightHelper:()=>wh,Points:()=>Xo,PointsMaterial:()=>Er,PolarGridHelper:()=>Eh,PolyhedronGeometry:()=>Si,PositionalAudio:()=>rh,PropertyBinding:()=>At,PropertyMixer:()=>Ha,QuadraticBezierCurve:()=>Lr,QuadraticBezierCurve3:()=>Nr,Quaternion:()=>Vt,QuaternionKeyframeTrack:()=>Ji,QuaternionLinearInterpolant:()=>Ta,RED_GREEN_RGTC2_Format:()=>Ic,RED_RGTC1_Format:()=>Rc,REVISION:()=>sf,RGBADepthPacking:()=>kf,RGBAFormat:()=>Qt,RGBAIntegerFormat:()=>sc,RGBA_ASTC_10x10_Format:()=>wc,RGBA_ASTC_10x5_Format:()=>_c,RGBA_ASTC_10x6_Format:()=>Mc,RGBA_ASTC_10x8_Format:()=>bc,RGBA_ASTC_12x10_Format:()=>Sc,RGBA_ASTC_12x12_Format:()=>Ac,RGBA_ASTC_4x4_Format:()=>fc,RGBA_ASTC_5x4_Format:()=>dc,RGBA_ASTC_5x5_Format:()=>pc,RGBA_ASTC_6x5_Format:()=>mc,RGBA_ASTC_6x6_Format:()=>gc,RGBA_ASTC_8x5_Format:()=>vc,RGBA_ASTC_8x6_Format:()=>xc,RGBA_ASTC_8x8_Format:()=>yc,RGBA_BPTC_Format:()=>Ec,RGBA_ETC2_EAC_Format:()=>uc,RGBA_PVRTC_2BPPV1_Format:()=>cc,RGBA_PVRTC_4BPPV1_Format:()=>ac,RGBA_S3TC_DXT1_Format:()=>eo,RGBA_S3TC_DXT3_Format:()=>to,RGBA_S3TC_DXT5_Format:()=>no,RGBDepthPacking:()=>om,RGBFormat:()=>Zh,RGBIntegerFormat:()=>nm,RGB_BPTC_SIGNED_Format:()=>Tc,RGB_BPTC_UNSIGNED_Format:()=>Cc,RGB_ETC1_Format:()=>lc,RGB_ETC2_Format:()=>hc,RGB_PVRTC_2BPPV1_Format:()=>oc,RGB_PVRTC_4BPPV1_Format:()=>rc,RGB_S3TC_DXT1_Format:()=>Qr,RGDepthPacking:()=>am,RGFormat:()=>$r,RGIntegerFormat:()=>ic,RawShaderMaterial:()=>va,Ray:()=>Mi,Raycaster:()=>ph,RectAreaLight:()=>Na,RedFormat:()=>nc,RedIntegerFormat:()=>jr,ReinhardToneMapping:()=>Rf,RenderTarget:()=>Mr,RenderTarget3D:()=>lh,RepeatWrapping:()=>Hi,ReplaceStencilOp:()=>lm,ReverseSubtractEquation:()=>hf,RingGeometry:()=>la,SIGNED_RED_GREEN_RGTC2_Format:()=>Dc,SIGNED_RED_RGTC1_Format:()=>Pc,SRGBColorSpace:()=>rn,SRGBTransfer:()=>Et,Scene:()=>zo,ShaderChunk:()=>vt,ShaderLib:()=>Xn,ShaderMaterial:()=>pn,ShadowMaterial:()=>ga,Shape:()=>jn,ShapeGeometry:()=>ha,ShapePath:()=>Nh,ShapeUtils:()=>Pn,ShortType:()=>Wh,Skeleton:()=>Vo,SkeletonHelper:()=>bh,SkinnedMesh:()=>ko,Source:()=>Bn,Sphere:()=>kt,SphereGeometry:()=>Or,Spherical:()=>gh,SphericalHarmonics3:()=>Ua,SplineCurve:()=>Ur,SpotLight:()=>Pa,SpotLightHelper:()=>Mh,Sprite:()=>Oo,SpriteMaterial:()=>Sr,SrcAlphaFactor:()=>Ro,SrcAlphaSaturateFactor:()=>Mf,SrcColorFactor:()=>mf,StaticCopyUsage:()=>Tm,StaticDrawUsage:()=>xr,StaticReadUsage:()=>Sm,StereoCamera:()=>ih,StreamCopyUsage:()=>Rm,StreamDrawUsage:()=>wm,StreamReadUsage:()=>Em,StringKeyframeTrack:()=>ei,SubtractEquation:()=>lf,SubtractiveBlending:()=>kh,TOUCH:()=>Kp,TangentSpaceNormalMap:()=>Ei,TetrahedronGeometry:()=>ua,Texture:()=>Dt,TextureLoader:()=>Ql,TextureUtils:()=>Fh,Timer:()=>mh,TimestampQuery:()=>Im,TorusGeometry:()=>fa,TorusKnotGeometry:()=>da,Triangle:()=>On,TriangleFanDrawMode:()=>rm,TriangleStripDrawMode:()=>sm,TrianglesDrawMode:()=>im,TubeGeometry:()=>pa,UVMapping:()=>$a,Uint16BufferAttribute:()=>br,Uint32BufferAttribute:()=>wr,Uint8BufferAttribute:()=>Ul,Uint8ClampedBufferAttribute:()=>Fl,Uniform:()=>hh,UniformsGroup:()=>uh,UniformsLib:()=>Ze,UniformsUtils:()=>Qf,UnsignedByteType:()=>Dn,UnsignedInt101111Type:()=>Xh,UnsignedInt248Type:()=>zs,UnsignedInt5999Type:()=>qh,UnsignedIntType:()=>si,UnsignedShort4444Type:()=>ec,UnsignedShort5551Type:()=>tc,UnsignedShortType:()=>Us,VSMShadowMap:()=>Wn,Vector2:()=>ze,Vector3:()=>z,Vector4:()=>_t,VectorKeyframeTrack:()=>ji,VideoFrameTexture:()=>Gl,VideoTexture:()=>Yo,WebGL3DRenderTarget:()=>Dl,WebGLArrayRenderTarget:()=>Il,WebGLCoordinateSystem:()=>fn,WebGLCubeRenderTarget:()=>No,WebGLRenderTarget:()=>Sn,WebGLRenderer:()=>Fc,WebGLUtils:()=>y0,WebGPUCoordinateSystem:()=>_s,WebXRController:()=>As,WireframeGeometry:()=>ma,WrapAroundEnding:()=>gr,ZeroCurvatureEnding:()=>Bi,ZeroFactor:()=>df,ZeroSlopeEnding:()=>ki,ZeroStencilOp:()=>cm,createCanvasElement:()=>jf});/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var sf="180",Zp={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Kp={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},rf=0,zh=1,of=2,Jp=3,jp=0,Oh=1,af=2,Wn=3,$n=0,en=1,qn=2,ti=0,Vi=1,Bh=2,kh=3,Vh=4,cf=5,yi=100,lf=101,hf=102,uf=103,ff=104,df=200,pf=201,mf=202,gf=203,Ro=204,Po=205,vf=206,xf=207,yf=208,_f=209,Mf=210,bf=211,wf=212,Sf=213,Af=214,qa=0,Xa=1,Ya=2,Gi=3,Za=4,Ka=5,Ja=6,ja=7,Yr=0,Ef=1,Tf=2,ni=0,Cf=1,Rf=2,Pf=3,If=4,Df=5,Lf=6,Nf=7,Rl="attached",Uf="detached",$a=300,ii=301,Ai=302,Zr=303,Kr=304,Ls=306,Hi=1e3,_n=1001,pr=1002,Yt=1003,Gh=1004,$p=1004,Ns=1005,Qp=1005,Ft=1006,Jr=1007,em=1007,En=1008,tm=1008,Dn=1009,Hh=1010,Wh=1011,Us=1012,Qa=1013,si=1014,an=1015,Fs=1016,ec=1017,tc=1018,zs=1020,qh=35902,Xh=35899,Yh=1021,Zh=1022,Qt=1023,ys=1026,Os=1027,nc=1028,jr=1029,$r=1030,ic=1031,nm=1032,sc=1033,Qr=33776,eo=33777,to=33778,no=33779,rc=35840,oc=35841,ac=35842,cc=35843,lc=36196,hc=37492,uc=37496,fc=37808,dc=37809,pc=37810,mc=37811,gc=37812,vc=37813,xc=37814,yc=37815,_c=37816,Mc=37817,bc=37818,wc=37819,Sc=37820,Ac=37821,Ec=36492,Tc=36494,Cc=36495,Rc=36283,Pc=36284,Ic=36285,Dc=36286,Ff=2200,zf=2201,Of=2202,mr=2300,Io=2301,Ao=2302,Bi=2400,ki=2401,gr=2402,Lc=2500,Kh=2501,im=0,sm=1,rm=2,Bf=3200,kf=3201,om=3202,am=3203,Ei=0,Vf=1,ri="",rn="srgb",Wi="srgb-linear",vr="linear",Et="srgb",cm=0,Oi=7680,lm=7681,hm=7682,um=7683,fm=34055,dm=34056,pm=5386,mm=512,gm=513,vm=514,xm=515,ym=516,_m=517,Mm=518,Pl=519,Gf=512,Hf=513,Wf=514,Jh=515,qf=516,Xf=517,Yf=518,Zf=519,xr=35044,bm=35048,wm=35040,Sm=35045,Am=35049,Em=35041,Tm=35046,Cm=35050,Rm=35042,Pm="100",jh="300 es",fn=2e3,_s=2001,Im={COMPUTE:"compute",RENDER:"render"},Dm={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},Lm={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},wn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vd=1234567,xs=Math.PI/180,Ms=180/Math.PI;function Mn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[s&255]+Jt[s>>8&255]+Jt[s>>16&255]+Jt[s>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function lt(s,e,t){return Math.max(e,Math.min(t,s))}function Kf(s,e){return(s%e+e)%e}function o1(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function a1(s,e,t){return s!==e?(t-s)/(e-s):0}function Eo(s,e,t){return(1-t)*s+t*e}function c1(s,e,t,n){return Eo(s,e,1-Math.exp(-t*n))}function l1(s,e=1){return e-Math.abs(Kf(s,e*2)-e)}function h1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function u1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function f1(s,e){return s+Math.floor(Math.random()*(e-s+1))}function d1(s,e){return s+Math.random()*(e-s)}function p1(s){return s*(.5-Math.random())}function m1(s){s!==void 0&&(Vd=s);let e=Vd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function g1(s){return s*xs}function v1(s){return s*Ms}function x1(s){return(s&s-1)===0&&s!==0}function y1(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function _1(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function M1(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*m,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*m,a*l);break;case"ZYZ":s.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function on(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function gt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Nm={DEG2RAD:xs,RAD2DEG:Ms,generateUUID:Mn,clamp:lt,euclideanModulo:Kf,mapLinear:o1,inverseLerp:a1,lerp:Eo,damp:c1,pingpong:l1,smoothstep:h1,smootherstep:u1,randInt:f1,randFloat:d1,randFloatSpread:p1,seededRandom:m1,degToRad:g1,radToDeg:v1,isPowerOfTwo:x1,ceilPowerOfTwo:y1,floorPowerOfTwo:_1,setQuaternionFromProperEuler:M1,normalize:gt,denormalize:on},ze=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],m=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=v;return}if(u!==v||c!==d||l!==f||h!==m){let g=1-a,p=c*d+l*f+h*m+u*v,x=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let M=Math.sqrt(_),S=Math.atan2(M,p*x);g=Math.sin(g*S)/M,a=Math.sin(a*S)/M}let y=a*x;if(c=c*g+d*y,l=l*g+f*y,h=h*g+m*y,u=u*g+v*y,g===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-a*f,e[t+2]=l*m+h*f+a*d-c*u,e[t+3]=h*m-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return au.copy(this).projectOnVector(e),this.sub(au)}reflect(e){return this.sub(au.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},au=new z,Gd=new Vt,dt=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],v=i[0],g=i[3],p=i[6],x=i[1],_=i[4],y=i[7],M=i[2],S=i[5],b=i[8];return r[0]=o*v+a*x+c*M,r[3]=o*g+a*_+c*S,r[6]=o*p+a*y+c*b,r[1]=l*v+h*x+u*M,r[4]=l*g+h*_+u*S,r[7]=l*p+h*y+u*b,r[2]=d*v+f*x+m*M,r[5]=d*g+f*_+m*S,r[8]=d*p+f*y+m*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(i*l-h*n)*v,e[2]=(a*n-i*o)*v,e[3]=d*v,e[4]=(h*t-i*c)*v,e[5]=(i*r-a*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(cu.makeScale(e,t)),this}rotate(e){return this.premultiply(cu.makeRotation(-e)),this}translate(e,t){return this.premultiply(cu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cu=new dt;function Jf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var b1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function fr(s,e){return new b1[s](e)}function yr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function jf(){let s=yr("canvas");return s.style.display="block",s}var Hd={};function _r(s){s in Hd||(Hd[s]=!0,console.warn(s))}function Um(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Wd=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qd=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function w1(){let s={enabled:!0,workingColorSpace:Wi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Et&&(i.r=xi(i.r),i.g=xi(i.g),i.b=xi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(i.r=dr(i.r),i.g=dr(i.g),i.b=dr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ri?vr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return _r("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return _r("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Wi]:{primaries:e,whitePoint:n,transfer:vr,toXYZ:Wd,fromXYZ:qd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:Wd,fromXYZ:qd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),s}var xt=w1();function xi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function dr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Xs,Do=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xs===void 0&&(Xs=yr("canvas")),Xs.width=e.width,Xs.height=e.height;let i=Xs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=xi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(xi(t[n]/255)*255):t[n]=xi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},S1=0,Bn=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:S1++}),this.uuid=Mn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(lu(i[o].image)):r.push(lu(i[o]))}else r=lu(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function lu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Do.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var A1=0,hu=new z,Dt=class s extends wn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=_n,i=_n,r=Ft,o=En,a=Qt,c=Dn,l=s.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:A1++}),this.uuid=Mn(),this.name="",this.source=new Bn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(hu).x}get height(){return this.source.getSize(hu).y}get depth(){return this.source.getSize(hu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$a)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hi:e.x=e.x-Math.floor(e.x);break;case _n:e.x=e.x<0?0:1;break;case pr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hi:e.y=e.y-Math.floor(e.y);break;case _n:e.y=e.y<0?0:1;break;case pr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=$a;Dt.DEFAULT_ANISOTROPY=1;var _t=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(f+1)/2,M=(p+1)/2,S=(h+d)/4,b=(u+v)/4,T=(m+g)/4;return _>y&&_>M?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=S/n,r=b/n):y>M?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=S/i,r=T/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=b/r,i=T/r),this.set(n,i,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mr=class extends wn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Dt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Bn(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends Mr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bs=class extends Dt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Il=class extends Sn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new bs(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},_i=class extends Dt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Dl=class extends Sn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new _i(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Gt=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vc.copy(n.boundingBox)),Vc.applyMatrix4(e.matrixWorld),this.union(Vc)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ho),Gc.subVectors(this.max,ho),Ys.subVectors(e.a,ho),Zs.subVectors(e.b,ho),Ks.subVectors(e.c,ho),Ii.subVectors(Zs,Ys),Di.subVectors(Ks,Zs),rs.subVectors(Ys,Ks);let t=[0,-Ii.z,Ii.y,0,-Di.z,Di.y,0,-rs.z,rs.y,Ii.z,0,-Ii.x,Di.z,0,-Di.x,rs.z,0,-rs.x,-Ii.y,Ii.x,0,-Di.y,Di.x,0,-rs.y,rs.x,0];return!uu(t,Ys,Zs,Ks,Gc)||(t=[1,0,0,0,1,0,0,0,1],!uu(t,Ys,Zs,Ks,Gc))?!1:(Hc.crossVectors(Ii,Di),t=[Hc.x,Hc.y,Hc.z],uu(t,Ys,Zs,Ks,Gc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hi=[new z,new z,new z,new z,new z,new z,new z,new z],Nn=new z,Vc=new Gt,Ys=new z,Zs=new z,Ks=new z,Ii=new z,Di=new z,rs=new z,ho=new z,Gc=new z,Hc=new z,os=new z;function uu(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){os.fromArray(s,r);let a=i.x*Math.abs(os.x)+i.y*Math.abs(os.y)+i.z*Math.abs(os.z),c=e.dot(os),l=t.dot(os),h=n.dot(os);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var E1=new Gt,uo=new z,fu=new z,kt=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):E1.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uo.subVectors(e,this.center);let t=uo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(uo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uo.copy(e.center).add(fu)),this.expandByPoint(uo.copy(e.center).sub(fu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ui=new z,du=new z,Wc=new z,Li=new z,pu=new z,qc=new z,mu=new z,Mi=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){du.copy(e).add(t).multiplyScalar(.5),Wc.copy(t).sub(e).normalize(),Li.copy(this.origin).sub(du);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Wc),a=Li.dot(this.direction),c=-Li.dot(Wc),l=Li.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(du).addScaledVector(Wc,d),f}intersectSphere(e,t){ui.subVectors(e.center,this.origin);let n=ui.dot(this.direction),i=ui.dot(ui)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,i,r){pu.subVectors(t,e),qc.subVectors(n,e),mu.crossVectors(pu,qc);let o=this.direction.dot(mu),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,e);let c=a*this.direction.dot(qc.crossVectors(Li,qc));if(c<0)return null;let l=a*this.direction.dot(pu.cross(Li));if(l<0||c+l>o)return null;let h=-a*Li.dot(mu);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,d,f,m,v,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,d,f,m,v,g)}set(e,t,n,i,r,o,a,c,l,h,u,d,f,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Js.setFromMatrixColumn(e,0).length(),r=1/Js.setFromMatrixColumn(e,1).length(),o=1/Js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-v*l,t[9]=-a*c,t[2]=v-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,v=l*u;t[0]=d+v*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=v+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,v=l*u;t[0]=d-v*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,v=a*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=v-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-v*u}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(T1,e,C1)}lookAt(e,t,n){let i=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ni.crossVectors(n,xn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ni.crossVectors(n,xn)),Ni.normalize(),Xc.crossVectors(xn,Ni),i[0]=Ni.x,i[4]=Xc.x,i[8]=xn.x,i[1]=Ni.y,i[5]=Xc.y,i[9]=xn.y,i[2]=Ni.z,i[6]=Xc.z,i[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],x=n[3],_=n[7],y=n[11],M=n[15],S=i[0],b=i[4],T=i[8],w=i[12],A=i[1],C=i[5],D=i[9],N=i[13],W=i[2],k=i[6],J=i[10],ae=i[14],Y=i[3],G=i[7],ce=i[11],ne=i[15];return r[0]=o*S+a*A+c*W+l*Y,r[4]=o*b+a*C+c*k+l*G,r[8]=o*T+a*D+c*J+l*ce,r[12]=o*w+a*N+c*ae+l*ne,r[1]=h*S+u*A+d*W+f*Y,r[5]=h*b+u*C+d*k+f*G,r[9]=h*T+u*D+d*J+f*ce,r[13]=h*w+u*N+d*ae+f*ne,r[2]=m*S+v*A+g*W+p*Y,r[6]=m*b+v*C+g*k+p*G,r[10]=m*T+v*D+g*J+p*ce,r[14]=m*w+v*N+g*ae+p*ne,r[3]=x*S+_*A+y*W+M*Y,r[7]=x*b+_*C+y*k+M*G,r[11]=x*T+_*D+y*J+M*ce,r[15]=x*w+_*N+y*ae+M*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+v*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+g*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],v=e[13],g=e[14],p=e[15],x=u*g*l-v*d*l+v*c*f-a*g*f-u*c*p+a*d*p,_=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,y=h*v*l-m*u*l+m*a*f-o*v*f-h*a*p+o*u*p,M=m*u*c-h*v*c-m*a*d+o*v*d+h*a*g-o*u*g,S=t*x+n*_+i*y+r*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/S;return e[0]=x*b,e[1]=(v*d*r-u*g*r-v*i*f+n*g*f+u*i*p-n*d*p)*b,e[2]=(a*g*r-v*c*r+v*i*l-n*g*l-a*i*p+n*c*p)*b,e[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*b,e[4]=_*b,e[5]=(h*g*r-m*d*r+m*i*f-t*g*f-h*i*p+t*d*p)*b,e[6]=(m*c*r-o*g*r-m*i*l+t*g*l+o*i*p-t*c*p)*b,e[7]=(o*d*r-h*c*r+h*i*l-t*d*l-o*i*f+t*c*f)*b,e[8]=y*b,e[9]=(m*u*r-h*v*r-m*n*f+t*v*f+h*n*p-t*u*p)*b,e[10]=(o*v*r-m*a*r+m*n*l-t*v*l-o*n*p+t*a*p)*b,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*b,e[12]=M*b,e[13]=(h*v*i-m*u*i+m*n*d-t*v*d-h*n*g+t*u*g)*b,e[14]=(m*a*i-o*v*i-m*n*c+t*v*c+o*n*g-t*a*g)*b,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*d+t*a*d)*b,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,v=o*h,g=o*u,p=a*u,x=c*l,_=c*h,y=c*u,M=n.x,S=n.y,b=n.z;return i[0]=(1-(v+p))*M,i[1]=(f+y)*M,i[2]=(m-_)*M,i[3]=0,i[4]=(f-y)*S,i[5]=(1-(d+p))*S,i[6]=(g+x)*S,i[7]=0,i[8]=(m+_)*b,i[9]=(g-x)*b,i[10]=(1-(d+v))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Js.set(i[0],i[1],i[2]).length(),o=Js.set(i[4],i[5],i[6]).length(),a=Js.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Un.copy(this);let l=1/r,h=1/o,u=1/a;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,t.setFromRotationMatrix(Un),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=fn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),m,v;if(c)m=r/(o-r),v=o*r/(o-r);else if(a===fn)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===_s)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=fn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),m,v;if(c)m=1/(o-r),v=o/(o-r);else if(a===fn)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===_s)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Js=new z,Un=new at,T1=new z(0,0,0),C1=new z(1,1,1),Ni=new z,Xc=new z,xn=new z,Xd=new at,Yd=new Vt,dn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yd.setFromEuler(this),this.setFromQuaternion(Yd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var ws=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},R1=0,Zd=new z,js=new Vt,fi=new at,Yc=new z,fo=new z,P1=new z,I1=new Vt,Kd=new z(1,0,0),Jd=new z(0,1,0),jd=new z(0,0,1),$d={type:"added"},D1={type:"removed"},$s={type:"childadded",child:null},gu={type:"childremoved",child:null},wt=class s extends wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=Mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new z,t=new dn,n=new Vt,i=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new at},normalMatrix:{value:new dt}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(Kd,e)}rotateY(e){return this.rotateOnAxis(Jd,e)}rotateZ(e){return this.rotateOnAxis(jd,e)}translateOnAxis(e,t){return Zd.copy(e).applyQuaternion(this.quaternion),this.position.add(Zd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kd,e)}translateY(e){return this.translateOnAxis(Jd,e)}translateZ(e){return this.translateOnAxis(jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yc.copy(e):Yc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(fo,Yc,this.up):fi.lookAt(Yc,fo,this.up),this.quaternion.setFromRotationMatrix(fi),i&&(fi.extractRotation(i.matrixWorld),js.setFromRotationMatrix(fi),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($d),$s.child=e,this.dispatchEvent($s),$s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(D1),gu.child=e,this.dispatchEvent(gu),gu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($d),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,e,P1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,I1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};wt.DEFAULT_UP=new z(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new z,di=new z,vu=new z,pi=new z,Qs=new z,er=new z,Qd=new z,xu=new z,yu=new z,_u=new z,Mu=new _t,bu=new _t,wu=new _t,On=class s{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Fn.subVectors(e,t),i.cross(Fn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Fn.subVectors(i,t),di.subVectors(n,t),vu.subVectors(e,t);let o=Fn.dot(Fn),a=Fn.dot(di),c=Fn.dot(vu),l=di.dot(di),h=di.dot(vu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,pi.x),c.addScaledVector(o,pi.y),c.addScaledVector(a,pi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Mu.setScalar(0),bu.setScalar(0),wu.setScalar(0),Mu.fromBufferAttribute(e,t),bu.fromBufferAttribute(e,n),wu.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Mu,r.x),o.addScaledVector(bu,r.y),o.addScaledVector(wu,r.z),o}static isFrontFacing(e,t,n,i){return Fn.subVectors(n,t),di.subVectors(e,t),Fn.cross(di).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Fn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Qs.subVectors(i,n),er.subVectors(r,n),xu.subVectors(e,n);let c=Qs.dot(xu),l=er.dot(xu);if(c<=0&&l<=0)return t.copy(n);yu.subVectors(e,i);let h=Qs.dot(yu),u=er.dot(yu);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Qs,o);_u.subVectors(e,r);let f=Qs.dot(_u),m=er.dot(_u);if(m>=0&&f<=m)return t.copy(r);let v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(er,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Qd.subVectors(r,i),a=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(Qd,a);let p=1/(g+v+d);return o=v*p,a=d*p,t.copy(n).addScaledVector(Qs,o).addScaledVector(er,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Zc={h:0,s:0,l:0};function Su(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=xt.workingColorSpace){if(e=Kf(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Su(o,r,e+1/3),this.g=Su(o,r,e),this.b=Su(o,r,e-1/3)}return xt.colorSpaceToWorking(this,i),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=Fm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return xt.workingToColorSpace(jt.copy(this),e),Math.round(lt(jt.r*255,0,255))*65536+Math.round(lt(jt.g*255,0,255))*256+Math.round(lt(jt.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(jt.copy(this),t);let n=jt.r,i=jt.g,r=jt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=rn){xt.workingToColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,i=jt.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(Zc);let n=Eo(Ui.h,Zc.h,t),i=Eo(Ui.s,Zc.s,t),r=Eo(Ui.l,Zc.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Je;Je.NAMES=Fm;var L1=0,Ht=class extends wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=Mn(),this.name="",this.type="Material",this.blending=Vi,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ro,this.blendDst=Po,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ro&&(n.blendSrc=this.blendSrc),this.blendDst!==Po&&(n.blendDst=this.blendDst),this.blendEquation!==yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Vn=class extends Ht{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Yr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gi=N1();function N1(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function un(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=lt(s,-65504,65504),gi.floatView[0]=s;let e=gi.uint32View[0],t=e>>23&511;return gi.baseTable[t]+((e&8388607)>>gi.shiftTable[t])}function wo(s){let e=s>>10;return gi.uint32View[0]=gi.mantissaTable[gi.offsetTable[e]+(s&1023)]+gi.exponentTable[e],gi.floatView[0]}var Ll=class{static toHalfFloat(e){return un(e)}static fromHalfFloat(e){return wo(e)}},Bt=new z,Kc=new ze,U1=0,St=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xr,this.updateRanges=[],this.gpuType=an,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Kc.fromBufferAttribute(this,t),Kc.applyMatrix3(e),this.setXY(t,Kc.x,Kc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=on(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=on(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=on(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=on(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=on(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xr&&(e.usage=this.usage),e}},Nl=class extends St{constructor(e,t,n){super(new Int8Array(e),t,n)}},Ul=class extends St{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Fl=class extends St{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},zl=class extends St{constructor(e,t,n){super(new Int16Array(e),t,n)}},br=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ol=class extends St{constructor(e,t,n){super(new Int32Array(e),t,n)}},wr=class extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Bl=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=wo(this.array[e*this.itemSize]);return this.normalized&&(t=on(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=un(t),this}getY(e){let t=wo(this.array[e*this.itemSize+1]);return this.normalized&&(t=on(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=un(t),this}getZ(e){let t=wo(this.array[e*this.itemSize+2]);return this.normalized&&(t=on(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=un(t),this}getW(e){let t=wo(this.array[e*this.itemSize+3]);return this.normalized&&(t=on(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=un(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=un(t),this.array[e+1]=un(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.array[e+0]=un(t),this.array[e+1]=un(n),this.array[e+2]=un(i),this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),r=gt(r,this.array)),this.array[e+0]=un(t),this.array[e+1]=un(n),this.array[e+2]=un(i),this.array[e+3]=un(r),this}},nt=class extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}},F1=0,Rn=new at,Au=new wt,tr=new z,yn=new Gt,po=new Gt,Xt=new z,mt=class s extends wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:F1++}),this.uuid=Mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jf(e)?wr:br)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new dt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return Au.lookAt(e),Au.updateMatrix(),this.applyMatrix4(Au.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];po.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(yn.min,po.min),yn.expandByPoint(Xt),Xt.addVectors(yn.max,po.max),yn.expandByPoint(Xt)):(yn.expandByPoint(po.min),yn.expandByPoint(po.max))}yn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Xt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Xt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Xt.fromBufferAttribute(a,l),c&&(tr.fromBufferAttribute(e,l),Xt.add(tr)),i=Math.max(i,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new St(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new z,c[T]=new z;let l=new z,h=new z,u=new z,d=new ze,f=new ze,m=new ze,v=new z,g=new z;function p(T,w,A){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,A),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,A),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(C),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(C),a[T].add(v),a[w].add(v),a[A].add(v),c[T].add(g),c[w].add(g),c[A].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let T=0,w=x.length;T<w;++T){let A=x[T],C=A.start,D=A.count;for(let N=C,W=C+D;N<W;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let _=new z,y=new z,M=new z,S=new z;function b(T){M.fromBufferAttribute(i,T),S.copy(M);let w=a[T];_.copy(w),_.sub(M.multiplyScalar(M.dot(w))).normalize(),y.crossVectors(S,w);let C=y.dot(c[T])<0?-1:1;o.setXYZW(T,_.x,_.y,_.z,C)}for(let T=0,w=x.length;T<w;++T){let A=x[T],C=A.start,D=A.count;for(let N=C,W=C+D;N<W;N+=3)b(e.getX(N+0)),b(e.getX(N+1)),b(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new z,r=new z,o=new z,a=new z,c=new z,l=new z,h=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new St(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ep=new at,as=new Mi,Jc=new kt,tp=new z,jc=new z,$c=new z,Qc=new z,Eu=new z,el=new z,np=new z,tl=new z,Lt=class extends wt{constructor(e=new mt,t=new Vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){el.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Eu.fromBufferAttribute(u,e),o?el.addScaledVector(Eu,h):el.addScaledVector(Eu.sub(t),h))}t.add(el)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jc.copy(n.boundingSphere),Jc.applyMatrix4(r),as.copy(e.ray).recast(e.near),!(Jc.containsPoint(as.origin)===!1&&(as.intersectSphere(Jc,tp)===null||as.origin.distanceToSquared(tp)>(e.far-e.near)**2))&&(ep.copy(r).invert(),as.copy(e.ray).applyMatrix4(ep),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=o[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,M=_;y<M;y+=3){let S=a.getX(y),b=a.getX(y+1),T=a.getX(y+2);i=nl(this,p,e,n,l,h,u,S,b,T),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let x=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);i=nl(this,o,e,n,l,h,u,x,_,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=o[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,M=_;y<M;y+=3){let S=y,b=y+1,T=y+2;i=nl(this,p,e,n,l,h,u,S,b,T),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let x=g,_=g+1,y=g+2;i=nl(this,o,e,n,l,h,u,x,_,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function z1(s,e,t,n,i,r,o,a){let c;if(e.side===en?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===$n,a),c===null)return null;tl.copy(a),tl.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(tl);return l<t.near||l>t.far?null:{distance:l,point:tl.clone(),object:s}}function nl(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,jc),s.getVertexPosition(c,$c),s.getVertexPosition(l,Qc);let h=z1(s,e,t,n,jc,$c,Qc,np);if(h){let u=new z;On.getBarycoord(np,jc,$c,Qc,u),i&&(h.uv=On.getInterpolatedAttribute(i,a,c,l,u,new ze)),r&&(h.uv1=On.getInterpolatedAttribute(r,a,c,l,u,new ze)),o&&(h.normal=On.getInterpolatedAttribute(o,a,c,l,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new z,materialIndex:0};On.getNormal(jc,$c,Qc,d.normal),h.face=d,h.barycoord=u}return h}var qi=class s extends mt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2));function m(v,g,p,x,_,y,M,S,b,T,w){let A=y/b,C=M/T,D=y/2,N=M/2,W=S/2,k=b+1,J=T+1,ae=0,Y=0,G=new z;for(let ce=0;ce<J;ce++){let ne=ce*C-N;for(let ve=0;ve<k;ve++){let ue=ve*A-D;G[v]=ue*x,G[g]=ne*_,G[p]=W,l.push(G.x,G.y,G.z),G[v]=0,G[g]=0,G[p]=S>0?1:-1,h.push(G.x,G.y,G.z),u.push(ve/b),u.push(1-ce/T),ae+=1}}for(let ce=0;ce<T;ce++)for(let ne=0;ne<b;ne++){let ve=d+ne+k*ce,ue=d+ne+k*(ce+1),oe=d+(ne+1)+k*(ce+1),me=d+(ne+1)+k*ce;c.push(ve,ue,me),c.push(ue,oe,me),Y+=6}a.addGroup(f,Y,w),f+=Y,d+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Bs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function tn(s){let e={};for(let t=0;t<s.length;t++){let n=Bs(s[t]);for(let i in n)e[i]=n[i]}return e}function O1(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function $f(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var Qf={clone:Bs,merge:tn},B1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends Ht{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B1,this.fragmentShader=k1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=O1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ss=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fi=new z,ip=new ze,sp=new ze,Ut=class extends Ss{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,ip,sp),t.subVectors(sp,ip)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},nr=-90,ir=1,Lo=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ut(nr,ir,e,t);i.layers=this.layers,this.add(i);let r=new Ut(nr,ir,e,t);r.layers=this.layers,this.add(r);let o=new Ut(nr,ir,e,t);o.layers=this.layers,this.add(o);let a=new Ut(nr,ir,e,t);a.layers=this.layers,this.add(a);let c=new Ut(nr,ir,e,t);c.layers=this.layers,this.add(c);let l=new Ut(nr,ir,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===fn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===_s)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Xi=class extends Dt{constructor(e=[],t=ii,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},No=class extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Xi(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new qi(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:ti});r.uniforms.tEquirect.value=t;let o=new Lt(i,r),a=t.minFilter;return t.minFilter===En&&(t.minFilter=Ft),new Lo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},vi=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},V1={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(V1)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Uo=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Fo=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Je(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zo=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Es=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xr,this.updateRanges=[],this.version=0,this.uuid=Mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sn=new z,Yi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=on(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=on(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=on(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=on(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=on(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new St(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Sr=class extends Ht{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sr,mo=new z,rr=new z,or=new z,ar=new ze,go=new ze,zm=new at,il=new z,vo=new z,sl=new z,rp=new ze,Tu=new ze,op=new ze,Oo=class extends wt{constructor(e=new Sr){if(super(),this.isSprite=!0,this.type="Sprite",sr===void 0){sr=new mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Es(t,5);sr.setIndex([0,1,2,0,2,3]),sr.setAttribute("position",new Yi(n,3,0,!1)),sr.setAttribute("uv",new Yi(n,2,3,!1))}this.geometry=sr,this.material=e,this.center=new ze(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rr.setFromMatrixScale(this.matrixWorld),zm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),or.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rr.multiplyScalar(-or.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;rl(il.set(-.5,-.5,0),or,o,rr,i,r),rl(vo.set(.5,-.5,0),or,o,rr,i,r),rl(sl.set(.5,.5,0),or,o,rr,i,r),rp.set(0,0),Tu.set(1,0),op.set(1,1);let a=e.ray.intersectTriangle(il,vo,sl,!1,mo);if(a===null&&(rl(vo.set(-.5,.5,0),or,o,rr,i,r),Tu.set(0,1),a=e.ray.intersectTriangle(il,sl,vo,!1,mo),a===null))return;let c=e.ray.origin.distanceTo(mo);c<e.near||c>e.far||t.push({distance:c,point:mo.clone(),uv:On.getInterpolation(mo,il,vo,sl,rp,Tu,op,new ze),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function rl(s,e,t,n,i,r){ar.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(go.x=r*ar.x-i*ar.y,go.y=i*ar.x+r*ar.y):go.copy(ar),s.copy(e),s.x+=go.x,s.y+=go.y,s.applyMatrix4(zm)}var ol=new z,ap=new z,Bo=class extends wt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){ol.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(ol);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){ol.setFromMatrixPosition(e.matrixWorld),ap.setFromMatrixPosition(this.matrixWorld);let n=ol.distanceTo(ap)/e.zoom;t[0].object.visible=!0;let i,r;for(i=1,r=t.length;i<r;i++){let o=t[i].distance;if(t[i].object.visible&&(o-=o*t[i].hysteresis),n>=o)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let o=n[i];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}},cp=new z,lp=new _t,hp=new _t,G1=new z,up=new at,al=new z,Cu=new kt,fp=new at,Ru=new Mi,ko=class extends Lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rl,this.bindMatrix=new at,this.bindMatrixInverse=new at,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,al),this.boundingBox.expandByPoint(al)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,al),this.boundingSphere.expandByPoint(al)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cu.copy(this.boundingSphere),Cu.applyMatrix4(i),e.ray.intersectsSphere(Cu)!==!1&&(fp.copy(i).invert(),Ru.copy(e.ray).applyMatrix4(fp),!(this.boundingBox!==null&&Ru.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ru)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Rl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Uf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;lp.fromBufferAttribute(i.attributes.skinIndex,e),hp.fromBufferAttribute(i.attributes.skinWeight,e),cp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=hp.getComponent(r);if(o!==0){let a=lp.getComponent(r);up.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(G1.copy(cp).applyMatrix4(up),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ar=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},bn=class extends Dt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Yt,h=Yt,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dp=new at,H1=new at,Vo=class s{constructor(e=[],t=[]){this.uuid=Mn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new at)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new at;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:H1;dp.multiplyMatrices(a,t[r]),dp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new bn(t,e,e,Qt,an);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ar),this.bones.push(o),this.boneInverses.push(new at().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},bi=class extends St{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cr=new at,pp=new at,cl=[],mp=new Gt,W1=new at,xo=new Lt,yo=new kt,Go=class extends Lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,W1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),mp.copy(e.boundingBox).applyMatrix4(cr),this.boundingBox.union(mp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),yo.copy(e.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(xo.geometry=this.geometry,xo.material=this.material,xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yo.copy(this.boundingSphere),yo.applyMatrix4(n),e.ray.intersectsSphere(yo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,cr),pp.multiplyMatrices(n,cr),xo.matrixWorld=pp,xo.raycast(e,cl);for(let o=0,a=cl.length;o<a;o++){let c=cl[o];c.instanceId=r,c.object=this,t.push(c)}cl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new bn(new Float32Array(i*this.count),i,this.count,nc,an));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Pu=new z,q1=new z,X1=new dt,zn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Pu.subVectors(n,t).cross(q1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Pu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||X1.getNormalMatrix(e),i=this.coplanarPoint(Pu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},cs=new kt,Y1=new ze(.5,.5),ll=new z,wi=class{constructor(e=new zn,t=new zn,n=new zn,i=new zn,r=new zn,o=new zn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],v=r[9],g=r[10],p=r[11],x=r[12],_=r[13],y=r[14],M=r[15];if(i[0].setComponents(l-o,f-h,p-m,M-x).normalize(),i[1].setComponents(l+o,f+h,p+m,M+x).normalize(),i[2].setComponents(l+a,f+u,p+v,M+_).normalize(),i[3].setComponents(l-a,f-u,p-v,M-_).normalize(),n)i[4].setComponents(c,d,g,y).normalize(),i[5].setComponents(l-c,f-d,p-g,M-y).normalize();else if(i[4].setComponents(l-c,f-d,p-g,M-y).normalize(),t===fn)i[5].setComponents(l+c,f+d,p+g,M+y).normalize();else if(t===_s)i[5].setComponents(c,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(e){cs.center.set(0,0,0);let t=Y1.distanceTo(e.center);return cs.radius=.7071067811865476+t,cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ll.x=i.normal.x>0?e.max.x:e.min.x,ll.y=i.normal.y>0?e.max.y:e.min.y,ll.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ll)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kn=new at,Jn=new wi,Ho=class s{constructor(){this.coordinateSystem=fn}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Kn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Jn.setFromProjectionMatrix(Kn,i.coordinateSystem,i.reversedDepth),Jn.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Kn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Jn.setFromProjectionMatrix(Kn,i.coordinateSystem,i.reversedDepth),Jn.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Kn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Jn.setFromProjectionMatrix(Kn,i.coordinateSystem,i.reversedDepth),Jn.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Kn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Jn.setFromProjectionMatrix(Kn,i.coordinateSystem,i.reversedDepth),Jn.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Kn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Jn.setFromProjectionMatrix(Kn,i.coordinateSystem,i.reversedDepth),Jn.containsPoint(e))return!0}return!1}clone(){return new s}};function Iu(s,e){return s-e}function Z1(s,e){return s.z-e.z}function K1(s,e){return e.z-s.z}var qu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},hn=new at,J1=new Je(1,1,1),gp=new wi,j1=new Ho,hl=new Gt,ls=new kt,_o=new z,vp=new z,$1=new z,Du=new qu,$t=new Lt,ul=[];function Q1(s,e,t=0){let n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)e.setComponent(r+t,o,s.getComponent(r,o))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function hs(s,e){if(s.constructor!==e.constructor){let t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{let t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}var Wo=class extends Lt{constructor(e,t,n=t*2,i){super(new mt,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new bn(t,e,e,Qt,an);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new bn(t,e,e,jr,si);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new bn(t,e,e,Qt,an);n.colorSpace=xt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let o=e.getAttribute(r),{array:a,itemSize:c,normalized:l}=o,h=new a.constructor(n*c),u=new St(h,c,l);t.setAttribute(r,u)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new St(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gt);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,hn),this.getBoundingBoxAt(r,hl).applyMatrix4(hn),e.union(hl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,hn),this.getBoundingSphereAt(r,ls).applyMatrix4(hn),e.union(ls)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Iu),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;hn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(J1.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Iu),c=this._availableGeometryIds.shift(),r[c]=i):(c=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(c,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(i&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let u=t.getAttribute(h),d=n.getAttribute(h);Q1(u,d,c);let f=u.itemSize;for(let m=u.count,v=l;m<v;m++){let g=c+m;for(let p=0;p<f;p++)d.setComponent(g,p,0)}d.needsUpdate=!0,d.addUpdateRange(c*f,l*f)}if(i){let h=a.indexStart,u=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let d=0;d<o.count;d++)r.setX(h+d,c+o.getX(d));for(let d=o.count,f=u;d<f;d++)r.setX(h+d,c);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let c=i[o],l=n[c];if(l.active!==!1){if(r.index!==null){if(l.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:d}=l,f=r.index,m=f.array,v=e-u;for(let g=h;g<h+d;g++)m[g]=m[g]+v;f.array.copyWithin(t,h,h+d),f.addUpdateRange(t,d),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=l,d=r.attributes;for(let f in d){let m=d[f],{array:v,itemSize:g}=m;v.copyWithin(e*g,h*g,(h+u)*g),m.addUpdateRange(e*g,u*g)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=r.index?l.indexStart:l.vertexStart,this._nextIndexStart=r.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let r=new Gt,o=n.index,a=n.attributes.position;for(let c=i.start,l=i.start+i.count;c<l;c++){let h=c;o&&(h=o.getX(h)),r.expandByPoint(_o.fromBufferAttribute(a,h))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let r=new kt;this.getBoundingBoxAt(e,hl),hl.getCenter(r.center);let o=n.index,a=n.attributes.position,c=0;for(let l=i.start,h=i.start+i.count;l<h;l++){let u=l;o&&(u=o.getX(u)),_o.fromBufferAttribute(a,u),c=Math.max(c,r.center.distanceToSquared(_o))}r.radius=Math.sqrt(c),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Iu);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),r=new Int32Array(e);hs(this._multiDrawCounts,i),hs(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),hs(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),hs(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),hs(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new mt,this._initializeGeometry(r));let o=this.geometry;r.index&&hs(r.index.array,o.index.array);for(let a in r.attributes)hs(r.attributes[a].array,o.attributes[a].array)}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,o=this.geometry;$t.material=this.material,$t.geometry.index=o.index,$t.geometry.attributes=o.attributes,$t.geometry.boundingBox===null&&($t.geometry.boundingBox=new Gt),$t.geometry.boundingSphere===null&&($t.geometry.boundingSphere=new kt);for(let a=0,c=n.length;a<c;a++){if(!n[a].visible||!n[a].active)continue;let l=n[a].geometryIndex,h=i[l];$t.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,$t.matrixWorld).premultiply(r),this.getBoundingBoxAt(l,$t.geometry.boundingBox),this.getBoundingSphereAt(l,$t.geometry.boundingSphere),$t.raycast(e,ul);for(let u=0,d=ul.length;u<d;u++){let f=ul[u];f.object=this,f.batchId=a,t.push(f)}ul.length=0}$t.material=null,$t.geometry.index=null,$t.geometry.attributes={},$t.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,d=this.perObjectFrustumCulled,f=this._indirectTexture,m=f.image.data,v=n.isArrayCamera?j1:gp;d&&!n.isArrayCamera&&(hn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),gp.setFromProjectionMatrix(hn,n.coordinateSystem,n.reversedDepth));let g=0;if(this.sortObjects){hn.copy(this.matrixWorld).invert(),_o.setFromMatrixPosition(n.matrixWorld).applyMatrix4(hn),vp.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(hn);for(let _=0,y=c.length;_<y;_++)if(c[_].visible&&c[_].active){let M=c[_].geometryIndex;this.getMatrixAt(_,hn),this.getBoundingSphereAt(M,ls).applyMatrix4(hn);let S=!1;if(d&&(S=!v.intersectsSphere(ls,n)),!S){let b=u[M],T=$1.subVectors(ls.center,_o).dot(vp);Du.push(b.start,b.count,T,_)}}let p=Du.list,x=this.customSort;x===null?p.sort(r.transparent?K1:Z1):x.call(this,p,n);for(let _=0,y=p.length;_<y;_++){let M=p[_];l[g]=M.start*a,h[g]=M.count,m[g]=M.index,g++}Du.reset()}else for(let p=0,x=c.length;p<x;p++)if(c[p].visible&&c[p].active){let _=c[p].geometryIndex,y=!1;if(d&&(this.getMatrixAt(p,hn),this.getBoundingSphereAt(_,ls).applyMatrix4(hn),y=!v.intersectsSphere(ls,n)),!y){let M=u[_];l[g]=M.start*a,h[g]=M.count,m[g]=p,g++}}f.needsUpdate=!0,this._multiDrawCount=g,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,r,o){this.onBeforeRender(e,null,i,r,o)}},Zt=class extends Ht{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},kl=new z,Vl=new z,xp=new at,Mo=new Mi,fl=new kt,Lu=new z,yp=new z,Gn=class extends wt{constructor(e=new mt,t=new Zt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)kl.fromBufferAttribute(t,i-1),Vl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=kl.distanceTo(Vl);e.setAttribute("lineDistance",new nt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(i),fl.radius+=r,e.ray.intersectsSphere(fl)===!1)return;xp.copy(i).invert(),Mo.copy(e.ray).applyMatrix4(xp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=f,g=m-1;v<g;v+=l){let p=h.getX(v),x=h.getX(v+1),_=dl(this,e,Mo,c,p,x,v);_&&t.push(_)}if(this.isLineLoop){let v=h.getX(m-1),g=h.getX(f),p=dl(this,e,Mo,c,v,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let v=f,g=m-1;v<g;v+=l){let p=dl(this,e,Mo,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=dl(this,e,Mo,c,m-1,f,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function dl(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(kl.fromBufferAttribute(a,i),Vl.fromBufferAttribute(a,r),t.distanceSqToSegment(kl,Vl,Lu,yp)>n)return;Lu.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Lu);if(!(l<e.near||l>e.far))return{distance:l,point:yp.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var _p=new z,Mp=new z,An=class extends Gn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)_p.fromBufferAttribute(t,i),Mp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+_p.distanceTo(Mp);e.setAttribute("lineDistance",new nt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},qo=class extends Gn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Er=class extends Ht{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bp=new at,Xu=new Mi,pl=new kt,ml=new z,Xo=class extends wt{constructor(e=new mt,t=new Er){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pl.copy(n.boundingSphere),pl.applyMatrix4(i),pl.radius+=r,e.ray.intersectsSphere(pl)===!1)return;bp.copy(i).invert(),Xu.copy(e.ray).applyMatrix4(bp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,v=f;m<v;m++){let g=l.getX(m);ml.fromBufferAttribute(u,g),wp(ml,g,c,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,v=f;m<v;m++)ml.fromBufferAttribute(u,m),wp(ml,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wp(s,e,t,n,i,r,o){let a=Xu.distanceSqToPoint(s);if(a<t){let c=new z;Xu.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Yo=class extends Dt{constructor(e,t,n,i,r=Ft,o=Ft,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}},Gl=class extends Yo{constructor(e,t,n,i,r,o,a,c){super({},e,t,n,i,r,o,a,c),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},Hl=class extends Dt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Yt,this.minFilter=Yt,this.generateMipmaps=!1,this.needsUpdate=!0}},Ts=class extends Dt{constructor(e,t,n,i,r,o,a,c,l,h,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Wl=class extends Ts{constructor(e,t,n,i,r,o){super(e,t,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=_n,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ql=class extends Ts{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,ii),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},Xl=class extends Dt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Tr=class extends Dt{constructor(e,t,n=si,i,r,o,a=Yt,c=Yt,l,h=ys,u=1){if(h!==ys&&h!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Cr=class extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zo=class s extends mt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,m=n*2+r,v=i+1,g=new z,p=new z;for(let x=0;x<=m;x++){let _=0,y=0,M=0,S=0;if(x<=n){let w=x/n,A=w*Math.PI/2;y=-h-e*Math.cos(A),M=e*Math.sin(A),S=-e*Math.cos(A),_=w*u}else if(x<=n+r){let w=(x-n)/r;y=-h+w*t,M=e,S=0,_=u+w*d}else{let w=(x-n-r)/n,A=w*Math.PI/2;y=h+e*Math.sin(A),M=e*Math.cos(A),S=e*Math.sin(A),_=u+d+w*u}let b=Math.max(0,Math.min(1,_/f)),T=0;x===0?T=.5/i:x===m&&(T=-.5/i);for(let w=0;w<=i;w++){let A=w/i,C=A*Math.PI*2,D=Math.sin(C),N=Math.cos(C);p.x=-M*N,p.y=y,p.z=M*D,a.push(p.x,p.y,p.z),g.set(-M*N,S,M*D),g.normalize(),c.push(g.x,g.y,g.z),l.push(A+T,b)}if(x>0){let w=(x-1)*v;for(let A=0;A<i;A++){let C=w+A,D=w+A+1,N=x*v+A,W=x*v+A+1;o.push(C,D,N),o.push(D,W,N)}}}this.setIndex(o),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ko=class s extends mt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new z,h=new ze;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(a,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Rr=class s extends mt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,v=[],g=n/2,p=0;x(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(f,2));function x(){let y=new z,M=new z,S=0,b=(t-e)/n;for(let T=0;T<=r;T++){let w=[],A=T/r,C=A*(t-e)+e;for(let D=0;D<=i;D++){let N=D/i,W=N*c+a,k=Math.sin(W),J=Math.cos(W);M.x=C*k,M.y=-A*n+g,M.z=C*J,u.push(M.x,M.y,M.z),y.set(k,b,J).normalize(),d.push(y.x,y.y,y.z),f.push(N,1-A),w.push(m++)}v.push(w)}for(let T=0;T<i;T++)for(let w=0;w<r;w++){let A=v[w][T],C=v[w+1][T],D=v[w+1][T+1],N=v[w][T+1];(e>0||w!==0)&&(h.push(A,C,N),S+=3),(t>0||w!==r-1)&&(h.push(C,D,N),S+=3)}l.addGroup(p,S,0),p+=S}function _(y){let M=m,S=new ze,b=new z,T=0,w=y===!0?e:t,A=y===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,g*A,0),d.push(0,A,0),f.push(.5,.5),m++;let C=m;for(let D=0;D<=i;D++){let W=D/i*c+a,k=Math.cos(W),J=Math.sin(W);b.x=w*J,b.y=g*A,b.z=w*k,u.push(b.x,b.y,b.z),d.push(0,A,0),S.x=k*.5+.5,S.y=J*.5*A+.5,f.push(S.x,S.y),m++}for(let D=0;D<i;D++){let N=M+D,W=C+D;y===!0?h.push(W,W+1,N):h.push(W+1,W,N),T+=3}l.addGroup(p,T,y===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pr=class s extends Rr{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Si=class s extends mt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let _=new z,y=new z,M=new z;for(let S=0;S<t.length;S+=3)f(t[S+0],_),f(t[S+1],y),f(t[S+2],M),c(_,y,M,x)}function c(x,_,y,M){let S=M+1,b=[];for(let T=0;T<=S;T++){b[T]=[];let w=x.clone().lerp(y,T/S),A=_.clone().lerp(y,T/S),C=S-T;for(let D=0;D<=C;D++)D===0&&T===S?b[T][D]=w:b[T][D]=w.clone().lerp(A,D/C)}for(let T=0;T<S;T++)for(let w=0;w<2*(S-T)-1;w++){let A=Math.floor(w/2);w%2===0?(d(b[T][A+1]),d(b[T+1][A]),d(b[T][A])):(d(b[T][A+1]),d(b[T+1][A+1]),d(b[T+1][A]))}}function l(x){let _=new z;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(x),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let x=new z;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let y=g(x)/2/Math.PI+.5,M=p(x)/Math.PI+.5;o.push(y,1-M)}m(),u()}function u(){for(let x=0;x<o.length;x+=6){let _=o[x+0],y=o[x+2],M=o[x+4],S=Math.max(_,y,M),b=Math.min(_,y,M);S>.9&&b<.1&&(_<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),M<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,_){let y=x*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function m(){let x=new z,_=new z,y=new z,M=new z,S=new ze,b=new ze,T=new ze;for(let w=0,A=0;w<r.length;w+=9,A+=6){x.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),S.set(o[A+0],o[A+1]),b.set(o[A+2],o[A+3]),T.set(o[A+4],o[A+5]),M.copy(x).add(_).add(y).divideScalar(3);let C=g(M);v(S,A+0,x,C),v(b,A+2,_,C),v(T,A+4,y,C)}}function v(x,_,y,M){M<0&&x.x===1&&(o[_]=x.x-1),y.x===0&&y.z===0&&(o[_]=M/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},Jo=class s extends Si{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},gl=new z,vl=new z,Nu=new z,xl=new On,jo=class extends mt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(xs*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:v,b:g,c:p}=xl;if(v.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),xl.getNormal(Nu),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let x=0;x<3;x++){let _=(x+1)%3,y=u[x],M=u[_],S=xl[h[x]],b=xl[h[_]],T=`${y}_${M}`,w=`${M}_${y}`;w in d&&d[w]?(Nu.dot(d[w].normal)<=r&&(f.push(S.x,S.y,S.z),f.push(b.x,b.y,b.z)),d[w]=null):T in d||(d[T]={index0:l[x],index1:l[_],normal:Nu.clone()})}}for(let m in d)if(d[m]){let{index0:v,index1:g}=d[m];gl.fromBufferAttribute(a,v),vl.fromBufferAttribute(a,g),f.push(gl.x,gl.y,gl.z),f.push(vl.x,vl.y,vl.z)}this.setAttribute("position",new nt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new ze:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,i=[],r=[],o=[],a=new z,c=new at;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(lt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(lt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Cs=class extends mn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ze){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$o=class extends Cs{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ed(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var yl=new z,Uu=new ed,Fu=new ed,zu=new ed,Qo=class extends mn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new z){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(yl.subVectors(i[0],i[1]).add(i[0]),l=yl);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(yl.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=yl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Uu.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,v,g),Fu.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,v,g),zu.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Uu.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Fu.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),zu.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Uu.calc(c),Fu.calc(c),zu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new z().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sp(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function eg(s,e){let t=1-s;return t*t*e}function tg(s,e){return 2*(1-s)*s*e}function ng(s,e){return s*s*e}function To(s,e,t,n){return eg(s,e)+tg(s,t)+ng(s,n)}function ig(s,e){let t=1-s;return t*t*t*e}function sg(s,e){let t=1-s;return 3*t*t*s*e}function rg(s,e){return 3*(1-s)*s*s*e}function og(s,e){return s*s*s*e}function Co(s,e,t,n,i){return ig(s,e)+sg(s,t)+rg(s,n)+og(s,i)}var Ir=class extends mn{constructor(e=new ze,t=new ze,n=new ze,i=new ze){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ze){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Co(e,i.x,r.x,o.x,a.x),Co(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ea=class extends mn{constructor(e=new z,t=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new z){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Co(e,i.x,r.x,o.x,a.x),Co(e,i.y,r.y,o.y,a.y),Co(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dr=class extends mn{constructor(e=new ze,t=new ze){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ze){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ze){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends mn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lr=class extends mn{constructor(e=new ze,t=new ze,n=new ze){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ze){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(To(e,i.x,r.x,o.x),To(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nr=class extends mn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(To(e,i.x,r.x,o.x),To(e,i.y,r.y,o.y),To(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ur=class extends mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ze){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Sp(a,c.x,l.x,h.x,u.x),Sp(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ze().fromArray(i))}return this}},Yl=Object.freeze({__proto__:null,ArcCurve:$o,CatmullRomCurve3:Qo,CubicBezierCurve:Ir,CubicBezierCurve3:ea,EllipseCurve:Cs,LineCurve:Dr,LineCurve3:ta,QuadraticBezierCurve:Lr,QuadraticBezierCurve3:Nr,SplineCurve:Ur}),na=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Yl[i.type]().fromJSON(i))}return this}},Rs=class extends na{constructor(e){super(),this.type="Path",this.currentPoint=new ze,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Dr(this.currentPoint.clone(),new ze(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Lr(this.currentPoint.clone(),new ze(e,t),new ze(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Ir(this.currentPoint.clone(),new ze(e,t),new ze(n,i),new ze(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ur(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new Cs(e,t,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},jn=class extends Rs{constructor(e){super(e),this.uuid=Mn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Rs().fromJSON(i))}return this}};function ag(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Om(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=fg(s,e,r,t)),s.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<i;d+=t){let f=s[d],m=s[d+1];f<a&&(a=f),m<c&&(c=m),f>h&&(h=f),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return ia(r,o,t,a,c,l,0),o}function Om(s,e,t,n,i){let r;if(i===wg(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ap(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ap(o/n|0,s[o],s[o+1],r);return r&&Fr(r,r.next)&&(ra(r),r=r.next),r}function Ps(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Fr(t,t.next)||It(t.prev,t,t.next)===0)){if(ra(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ia(s,e,t,n,i,r,o){if(!s)return;!o&&r&&vg(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?lg(s,n,i,r):cg(s)){e.push(c.i,s.i,l.i),ra(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=hg(Ps(s),e),ia(s,e,t,n,i,r,2)):o===2&&ug(s,e,t,n,i,r):ia(Ps(s),e,t,n,i,r,1);break}}}function cg(s){let e=s.prev,t=s,n=s.next;if(It(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(i,r,o),u=Math.min(a,c,l),d=Math.max(i,r,o),f=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&So(i,a,r,c,o,l,m.x,m.y)&&It(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function lg(s,e,t,n){let i=s.prev,r=s,o=s.next;if(It(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,c,l),m=Math.min(h,u,d),v=Math.max(a,c,l),g=Math.max(h,u,d),p=Yu(f,m,e,t,n),x=Yu(v,g,e,t,n),_=s.prevZ,y=s.nextZ;for(;_&&_.z>=p&&y&&y.z<=x;){if(_.x>=f&&_.x<=v&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&So(a,h,c,u,l,d,_.x,_.y)&&It(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=v&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&So(a,h,c,u,l,d,y.x,y.y)&&It(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=v&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&So(a,h,c,u,l,d,_.x,_.y)&&It(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&So(a,h,c,u,l,d,y.x,y.y)&&It(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function hg(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Fr(n,i)&&km(n,t,t.next,i)&&sa(n,i)&&sa(i,n)&&(e.push(n.i,t.i,i.i),ra(t),ra(t.next),t=s=i),t=t.next}while(t!==s);return Ps(t)}function ug(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_g(o,a)){let c=Vm(o,a);o=Ps(o,o.next),c=Ps(c,c.next),ia(o,e,t,n,i,r,0),ia(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function fg(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Om(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(yg(l))}i.sort(dg);for(let r=0;r<i.length;r++)t=pg(i[r],t);return t}function dg(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function pg(s,e){let t=mg(s,e);if(!t)return e;let n=Vm(t,s);return Ps(n,n.next),Ps(t,t.next)}function mg(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(Fr(s,t))return t;do{if(Fr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Bm(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);sa(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&gg(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function gg(s,e){return It(s.prev,s,e.prev)<0&&It(e.next,s,s.next)<0}function vg(s,e,t,n){let i=s;do i.z===0&&(i.z=Yu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,xg(i)}function xg(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function Yu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function yg(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Bm(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function So(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&Bm(s,e,t,n,i,r,o,a)}function _g(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Mg(s,e)&&(sa(s,e)&&sa(e,s)&&bg(s,e)&&(It(s.prev,s,e.prev)||It(s,e.prev,e))||Fr(s,e)&&It(s.prev,s,s.next)>0&&It(e.prev,e,e.next)>0)}function It(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Fr(s,e){return s.x===e.x&&s.y===e.y}function km(s,e,t,n){let i=Ml(It(s,e,t)),r=Ml(It(s,e,n)),o=Ml(It(t,n,s)),a=Ml(It(t,n,e));return!!(i!==r&&o!==a||i===0&&_l(s,t,e)||r===0&&_l(s,n,e)||o===0&&_l(t,s,n)||a===0&&_l(t,e,n))}function _l(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ml(s){return s>0?1:s<0?-1:0}function Mg(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&km(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function sa(s,e){return It(s.prev,s,s.next)<0?It(s,e,s.next)>=0&&It(s,s.prev,e)>=0:It(s,e,s.prev)<0||It(s,s.next,e)<0}function bg(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Vm(s,e){let t=Zu(s.i,s.x,s.y),n=Zu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ap(s,e,t,n){let i=Zu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ra(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Zu(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wg(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Ku=class{static triangulate(e,t,n=2){return ag(e,t,n)}},Pn=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Ep(e),Tp(n,e);let o=e.length;t.forEach(Ep);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Tp(n,t[c]);let a=Ku.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Ep(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Tp(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var oa=class s extends mt{constructor(e=new jn([new ze(.5,.5),new ze(-.5,.5),new ze(-.5,-.5),new ze(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new nt(i,3)),this.setAttribute("uv",new nt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Sg,_,y=!1,M,S,b,T;p&&(_=p.getSpacedPoints(h),y=!0,d=!1,M=p.computeFrenetFrames(h,!1),S=new z,b=new z,T=new z),d||(g=0,f=0,m=0,v=0);let w=a.extractPoints(l),A=w.shape,C=w.holes;if(!Pn.isClockWise(A)){A=A.reverse();for(let _e=0,Me=C.length;_e<Me;_e++){let $=C[_e];Pn.isClockWise($)&&(C[_e]=$.reverse())}}function N(_e){let $=10000000000000001e-36,ee=_e[0];for(let de=1;de<=_e.length;de++){let fe=de%_e.length,pe=_e[fe],Re=pe.x-ee.x,De=pe.y-ee.y,I=Re*Re+De*De,E=Math.max(Math.abs(pe.x),Math.abs(pe.y),Math.abs(ee.x),Math.abs(ee.y)),B=$*E*E;if(I<=B){_e.splice(fe,1),de--;continue}ee=pe}}N(A),C.forEach(N);let W=C.length,k=A;for(let _e=0;_e<W;_e++){let Me=C[_e];A=A.concat(Me)}function J(_e,Me,$){return Me||console.error("THREE.ExtrudeGeometry: vec does not exist"),_e.clone().addScaledVector(Me,$)}let ae=A.length;function Y(_e,Me,$){let ee,de,fe,pe=_e.x-Me.x,Re=_e.y-Me.y,De=$.x-_e.x,I=$.y-_e.y,E=pe*pe+Re*Re,B=pe*I-Re*De;if(Math.abs(B)>Number.EPSILON){let X=Math.sqrt(E),H=Math.sqrt(De*De+I*I),F=Me.x-Re/X,re=Me.y+pe/X,te=$.x-I/H,Q=$.y+De/H,le=((te-F)*I-(Q-re)*De)/(pe*I-Re*De);ee=F+pe*le-_e.x,de=re+Re*le-_e.y;let K=ee*ee+de*de;if(K<=2)return new ze(ee,de);fe=Math.sqrt(K/2)}else{let X=!1;pe>Number.EPSILON?De>Number.EPSILON&&(X=!0):pe<-Number.EPSILON?De<-Number.EPSILON&&(X=!0):Math.sign(Re)===Math.sign(I)&&(X=!0),X?(ee=-Re,de=pe,fe=Math.sqrt(E)):(ee=pe,de=Re,fe=Math.sqrt(E/2))}return new ze(ee/fe,de/fe)}let G=[];for(let _e=0,Me=k.length,$=Me-1,ee=_e+1;_e<Me;_e++,$++,ee++)$===Me&&($=0),ee===Me&&(ee=0),G[_e]=Y(k[_e],k[$],k[ee]);let ce=[],ne,ve=G.concat();for(let _e=0,Me=W;_e<Me;_e++){let $=C[_e];ne=[];for(let ee=0,de=$.length,fe=de-1,pe=ee+1;ee<de;ee++,fe++,pe++)fe===de&&(fe=0),pe===de&&(pe=0),ne[ee]=Y($[ee],$[fe],$[pe]);ce.push(ne),ve=ve.concat(ne)}let ue;if(g===0)ue=Pn.triangulateShape(k,C);else{let _e=[],Me=[];for(let $=0;$<g;$++){let ee=$/g,de=f*Math.cos(ee*Math.PI/2),fe=m*Math.sin(ee*Math.PI/2)+v;for(let pe=0,Re=k.length;pe<Re;pe++){let De=J(k[pe],G[pe],fe);Fe(De.x,De.y,-de),ee===0&&_e.push(De)}for(let pe=0,Re=W;pe<Re;pe++){let De=C[pe];ne=ce[pe];let I=[];for(let E=0,B=De.length;E<B;E++){let X=J(De[E],ne[E],fe);Fe(X.x,X.y,-de),ee===0&&I.push(X)}ee===0&&Me.push(I)}}ue=Pn.triangulateShape(_e,Me)}let oe=ue.length,me=m+v;for(let _e=0;_e<ae;_e++){let Me=d?J(A[_e],ve[_e],me):A[_e];y?(b.copy(M.normals[0]).multiplyScalar(Me.x),S.copy(M.binormals[0]).multiplyScalar(Me.y),T.copy(_[0]).add(b).add(S),Fe(T.x,T.y,T.z)):Fe(Me.x,Me.y,0)}for(let _e=1;_e<=h;_e++)for(let Me=0;Me<ae;Me++){let $=d?J(A[Me],ve[Me],me):A[Me];y?(b.copy(M.normals[_e]).multiplyScalar($.x),S.copy(M.binormals[_e]).multiplyScalar($.y),T.copy(_[_e]).add(b).add(S),Fe(T.x,T.y,T.z)):Fe($.x,$.y,u/h*_e)}for(let _e=g-1;_e>=0;_e--){let Me=_e/g,$=f*Math.cos(Me*Math.PI/2),ee=m*Math.sin(Me*Math.PI/2)+v;for(let de=0,fe=k.length;de<fe;de++){let pe=J(k[de],G[de],ee);Fe(pe.x,pe.y,u+$)}for(let de=0,fe=C.length;de<fe;de++){let pe=C[de];ne=ce[de];for(let Re=0,De=pe.length;Re<De;Re++){let I=J(pe[Re],ne[Re],ee);y?Fe(I.x,I.y+_[h-1].y,_[h-1].x+$):Fe(I.x,I.y,u+$)}}}q(),Z();function q(){let _e=i.length/3;if(d){let Me=0,$=ae*Me;for(let ee=0;ee<oe;ee++){let de=ue[ee];Ne(de[2]+$,de[1]+$,de[0]+$)}Me=h+g*2,$=ae*Me;for(let ee=0;ee<oe;ee++){let de=ue[ee];Ne(de[0]+$,de[1]+$,de[2]+$)}}else{for(let Me=0;Me<oe;Me++){let $=ue[Me];Ne($[2],$[1],$[0])}for(let Me=0;Me<oe;Me++){let $=ue[Me];Ne($[0]+ae*h,$[1]+ae*h,$[2]+ae*h)}}n.addGroup(_e,i.length/3-_e,0)}function Z(){let _e=i.length/3,Me=0;we(k,Me),Me+=k.length;for(let $=0,ee=C.length;$<ee;$++){let de=C[$];we(de,Me),Me+=de.length}n.addGroup(_e,i.length/3-_e,1)}function we(_e,Me){let $=_e.length;for(;--$>=0;){let ee=$,de=$-1;de<0&&(de=_e.length-1);for(let fe=0,pe=h+g*2;fe<pe;fe++){let Re=ae*fe,De=ae*(fe+1),I=Me+ee+Re,E=Me+de+Re,B=Me+de+De,X=Me+ee+De;He(I,E,B,X)}}}function Fe(_e,Me,$){c.push(_e),c.push(Me),c.push($)}function Ne(_e,Me,$){We(_e),We(Me),We($);let ee=i.length/3,de=x.generateTopUV(n,i,ee-3,ee-2,ee-1);L(de[0]),L(de[1]),L(de[2])}function He(_e,Me,$,ee){We(_e),We(Me),We(ee),We(Me),We($),We(ee);let de=i.length/3,fe=x.generateSideWallUV(n,i,de-6,de-3,de-2,de-1);L(fe[0]),L(fe[1]),L(fe[3]),L(fe[1]),L(fe[2]),L(fe[3])}function We(_e){i.push(c[_e*3+0]),i.push(c[_e*3+1]),i.push(c[_e*3+2])}function L(_e){r.push(_e.x),r.push(_e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ag(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Yl[i.type]().fromJSON(i)),new s(n,e.options)}},Sg={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new ze(r,o),new ze(a,c),new ze(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],m=e[i*3+2],v=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ze(o,1-c),new ze(l,1-u),new ze(d,1-m),new ze(v,1-p)]:[new ze(a,1-c),new ze(h,1-u),new ze(f,1-m),new ze(g,1-p)]}};function Ag(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var aa=class s extends Si{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ca=class s extends mt{constructor(e=[new ze(0,-.5),new ze(.5,0),new ze(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=lt(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new z,d=new ze,f=new z,m=new z,v=new z,g=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-g,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(m)}for(let x=0;x<=t;x++){let _=n+x*h*i,y=Math.sin(_),M=Math.cos(_);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*y,u.y=e[S].y,u.z=e[S].x*M,o.push(u.x,u.y,u.z),d.x=x/t,d.y=S/(e.length-1),a.push(d.x,d.y);let b=c[3*S+0]*y,T=c[3*S+1],w=c[3*S+0]*M;l.push(b,T,w)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let y=_+x*e.length,M=y,S=y+e.length,b=y+e.length+1,T=y+1;r.push(M,S,T),r.push(b,T,S)}this.setIndex(r),this.setAttribute("position",new nt(o,3)),this.setAttribute("uv",new nt(a,2)),this.setAttribute("normal",new nt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},zr=class s extends Si{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Is=class s extends mt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,f=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let x=p*d-o;for(let _=0;_<l;_++){let y=_*u-r;m.push(y,-x,0),v.push(0,0,1),g.push(_/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){let _=x+l*p,y=x+l*(p+1),M=x+1+l*(p+1),S=x+1+l*p;f.push(_,y,S),f.push(y,M,S)}this.setIndex(f),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(v,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},la=class s extends mt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/i,f=new z,m=new ze;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<i;v++){let g=v*(n+1);for(let p=0;p<n;p++){let x=p+g,_=x,y=x+n+1,M=x+n+2,S=x+1;a.push(_,y,S),a.push(y,M,S)}}this.setIndex(a),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ha=class s extends mt{constructor(e=new jn([new ze(0,.5),new ze(-.5,-.5),new ze(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new nt(i,3)),this.setAttribute("normal",new nt(r,3)),this.setAttribute("uv",new nt(o,2));function l(h){let u=i.length/3,d=h.extractPoints(t),f=d.shape,m=d.holes;Pn.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let x=m[g];Pn.isClockWise(x)===!0&&(m[g]=x.reverse())}let v=Pn.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let x=m[g];f=f.concat(x)}for(let g=0,p=f.length;g<p;g++){let x=f[g];i.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let g=0,p=v.length;g<p;g++){let x=v[g],_=x[0]+u,y=x[1]+u,M=x[2]+u;n.push(_,y,M),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Eg(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function Eg(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Or=class s extends mt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new z,d=new z,f=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let x=[],_=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let S=M/t;u.x=-e*Math.cos(i+S*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(i+S*r)*Math.sin(o+_*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(S+y,1-_),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let _=h[p][x+1],y=h[p][x],M=h[p+1][x],S=h[p+1][x+1];(p!==0||o>0)&&f.push(_,y,S),(p!==n-1||c<Math.PI)&&f.push(y,M,S)}this.setIndex(f),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(v,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ua=class s extends Si{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},fa=class s extends mt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new z,u=new z,d=new z;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){let v=m/i*r,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(v),u.y=(e+t*Math.cos(g))*Math.sin(v),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){let v=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,x=(i+1)*f+m;o.push(v,g,x),o.push(g,p,x)}this.setIndex(o),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},da=class s extends mt{constructor(e=1,t=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],c=[],l=[],h=[],u=new z,d=new z,f=new z,m=new z,v=new z,g=new z,p=new z;for(let _=0;_<=n;++_){let y=_/n*r*Math.PI*2;x(y,r,o,e,f),x(y+.01,r,o,e,m),g.subVectors(m,f),p.addVectors(m,f),v.crossVectors(g,p),p.crossVectors(v,g),v.normalize(),p.normalize();for(let M=0;M<=i;++M){let S=M/i*Math.PI*2,b=-t*Math.cos(S),T=t*Math.sin(S);u.x=f.x+(b*p.x+T*v.x),u.y=f.y+(b*p.y+T*v.y),u.z=f.z+(b*p.z+T*v.z),c.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),l.push(d.x,d.y,d.z),h.push(_/n),h.push(M/i)}}for(let _=1;_<=n;_++)for(let y=1;y<=i;y++){let M=(i+1)*(_-1)+(y-1),S=(i+1)*_+(y-1),b=(i+1)*_+y,T=(i+1)*(_-1)+y;a.push(M,S,T),a.push(S,b,T)}this.setIndex(a),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(h,2));function x(_,y,M,S,b){let T=Math.cos(_),w=Math.sin(_),A=M/y*_,C=Math.cos(A);b.x=S*(2+C)*.5*T,b.y=S*(2+C)*w*.5,b.z=S*Math.sin(A)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},pa=class s extends mt{constructor(e=new Nr(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,c=new z,l=new ze,h=new z,u=[],d=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(f,2));function v(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),x(),p()}function g(_){h=e.getPointAt(_/t,h);let y=o.normals[_],M=o.binormals[_];for(let S=0;S<=i;S++){let b=S/i*Math.PI*2,T=Math.sin(b),w=-Math.cos(b);c.x=w*y.x+T*M.x,c.y=w*y.y+T*M.y,c.z=w*y.z+T*M.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let y=1;y<=i;y++){let M=(i+1)*(_-1)+(y-1),S=(i+1)*_+(y-1),b=(i+1)*_+y,T=(i+1)*(_-1)+y;m.push(M,S,T),m.push(S,b,T)}}function x(){for(let _=0;_<=t;_++)for(let y=0;y<=i;y++)l.x=_/t,l.y=y/i,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Yl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ma=class extends mt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new z,r=new z;if(e.index!==null){let o=e.attributes.position,a=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start,f=u.count;for(let m=d,v=d+f;m<v;m+=3)for(let g=0;g<3;g++){let p=a.getX(m+g),x=a.getX(m+(g+1)%3);i.fromBufferAttribute(o,p),r.fromBufferAttribute(o,x),Cp(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){let h=3*a+l,u=3*a+(l+1)%3;i.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),Cp(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new nt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Cp(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var Rp=Object.freeze({__proto__:null,BoxGeometry:qi,CapsuleGeometry:Zo,CircleGeometry:Ko,ConeGeometry:Pr,CylinderGeometry:Rr,DodecahedronGeometry:Jo,EdgesGeometry:jo,ExtrudeGeometry:oa,IcosahedronGeometry:aa,LatheGeometry:ca,OctahedronGeometry:zr,PlaneGeometry:Is,PolyhedronGeometry:Si,RingGeometry:la,ShapeGeometry:ha,SphereGeometry:Or,TetrahedronGeometry:ua,TorusGeometry:fa,TorusKnotGeometry:da,TubeGeometry:pa,WireframeGeometry:ma}),ga=class extends Ht{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Je(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},va=class extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Br=class extends Ht{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ei,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xa=class extends Br{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ya=class extends Ht{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Je(16777215),this.specular=new Je(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ei,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Yr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_a=class extends Ht{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Je(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ei,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ma=class extends Ht{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ei,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},ba=class extends Ht{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ei,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Yr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},kr=class extends Ht{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vr=class extends Ht{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},wa=class extends Ht{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Je(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ei,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sa=class extends Zt{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function vs(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Gm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Hm(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Ju(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function td(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}function Tg(s,e,t,n,i=30){let r=s.clone();r.name=e;let o=[];for(let c=0;c<r.tracks.length;++c){let l=r.tracks[c],h=l.getValueSize(),u=[],d=[];for(let f=0;f<l.times.length;++f){let m=l.times[f]*i;if(!(m<t||m>=n)){u.push(l.times[f]);for(let v=0;v<h;++v)d.push(l.values[f*h+v])}}u.length!==0&&(l.times=vs(u,l.times.constructor),l.values=vs(d,l.values.constructor),o.push(l))}r.tracks=o;let a=1/0;for(let c=0;c<r.tracks.length;++c)a>r.tracks[c].times[0]&&(a=r.tracks[c].times[0]);for(let c=0;c<r.tracks.length;++c)r.tracks[c].shift(-1*a);return r.resetDuration(),r}function Cg(s,e=0,t=s,n=30){n<=0&&(n=30);let i=t.tracks.length,r=e/n;for(let o=0;o<i;++o){let a=t.tracks[o],c=a.ValueTypeName;if(c==="bool"||c==="string")continue;let l=s.tracks.find(function(p){return p.name===a.name&&p.ValueTypeName===c});if(l===void 0)continue;let h=0,u=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let d=0,f=l.getValueSize();l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=f/3);let m=a.times.length-1,v;if(r<=a.times[0]){let p=h,x=u-h;v=a.values.slice(p,x)}else if(r>=a.times[m]){let p=m*u+h,x=p+u-h;v=a.values.slice(p,x)}else{let p=a.createInterpolant(),x=h,_=u-h;p.evaluate(r),v=p.resultBuffer.slice(x,_)}c==="quaternion"&&new Vt().fromArray(v).normalize().conjugate().toArray(v);let g=l.times.length;for(let p=0;p<g;++p){let x=p*f+d;if(c==="quaternion")Vt.multiplyQuaternionsFlat(l.values,x,v,0,l.values,x);else{let _=f-d*2;for(let y=0;y<_;++y)l.values[x+y]-=v[y]}}}return s.blendMode=Kh,s}var Zl=class{static convertArray(e,t){return vs(e,t)}static isTypedArray(e){return Gm(e)}static getKeyframeOrder(e){return Hm(e)}static sortedArray(e,t,n){return Ju(e,t,n)}static flattenJSON(e,t,n,i){td(e,t,n,i)}static subclip(e,t,n,i,r=30){return Tg(e,t,n,i,r)}static makeClipAdditive(e,t=0,n=e,i=30){return Cg(e,t,n,i)}},Zi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Aa=class extends Zi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bi,endingEnd:Bi}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ki:r=e,a=2*t-n;break;case gr:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ki:o=e,c=2*n-t;break;case gr:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),v=m*m,g=v*m,p=-d*g+2*d*v-d*m,x=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*m+1,_=(-1-f)*g+(1.5+f)*v+.5*m,y=f*g-f*v;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+x*o[l+M]+_*o[c+M]+y*o[u+M];return r}},Gr=class extends Zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Ea=class extends Zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},cn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vs(t,this.TimeBufferType),this.values=vs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vs(e.times,Array),values:vs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Aa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case mr:t=this.InterpolantFactoryMethodDiscrete;break;case Io:t=this.InterpolantFactoryMethodLinear;break;case Ao:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return Io;case this.InterpolantFactoryMethodSmooth:return Ao}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Gm(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ao,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let v=t[u+m];if(v!==t[d+m]||v!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=Io;var Qn=class extends cn{constructor(e,t,n){super(e,t,n)}};Qn.prototype.ValueTypeName="bool";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=mr;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Hr=class extends cn{constructor(e,t,n,i){super(e,t,n,i)}};Hr.prototype.ValueTypeName="color";var Ki=class extends cn{constructor(e,t,n,i){super(e,t,n,i)}};Ki.prototype.ValueTypeName="number";var Ta=class extends Zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)Vt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ji=class extends cn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ta(this.times,this.values,this.getValueSize(),e)}};Ji.prototype.ValueTypeName="quaternion";Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var ei=class extends cn{constructor(e,t,n){super(e,t,n)}};ei.prototype.ValueTypeName="string";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=mr;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends cn{constructor(e,t,n,i){super(e,t,n,i)}};ji.prototype.ValueTypeName="vector";var $i=class{constructor(e="",t=-1,n=[],i=Lc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Mn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Pg(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(cn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Hm(c);c=Ju(c,1,h),l=Ju(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ki(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,v){if(f.length!==0){let g=[],p=[];td(f,g,p,m),g.length!==0&&v.push(new u(d,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let v=0;v<d[m].morphTargets.length;v++)f[d[m].morphTargets[v]]=-1;for(let v in f){let g=[],p=[];for(let x=0;x!==d[m].morphTargets.length;++x){let _=d[m];g.push(_.time),p.push(_.morphTarget===v?1:0)}i.push(new Ki(".morphTargetInfluence["+v+"]",g,p))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(ji,f+".position",d,"pos",i),n(Ji,f+".quaternion",d,"rot",i),n(ji,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Rg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ki;case"vector":case"vector2":case"vector3":case"vector4":return ji;case"color":return Hr;case"quaternion":return Ji;case"bool":case"boolean":return Qn;case"string":return ei}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Pg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Rg(s.type);if(s.times===void 0){let t=[],n=[];td(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var kn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Wr=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},nd=new Wr,Kt=class{constructor(e){this.manager=e!==void 0?e:nd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Kt.DEFAULT_MATERIAL_NAME="__DEFAULT";var mi={},ju=class extends Error{constructor(e,t){super(e),this.response=t}},In=class extends Kt{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=kn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(mi[e]!==void 0){mi[e].push({onLoad:t,onProgress:n,onError:i});return}mi[e]=[],mi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=mi[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,v=0,g=new ReadableStream({start(p){x();function x(){u.read().then(({done:_,value:y})=>{if(_)p.close();else{v+=y.byteLength;let M=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:f});for(let S=0,b=h.length;S<b;S++){let T=h[S];T.onProgress&&T.onProgress(M)}p.enqueue(y),x()}},_=>{p.error(_)})}}});return new Response(g)}else throw new ju(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{kn.add(`file:${e}`,l);let h=mi[e];delete mi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=mi[e];if(h===void 0)throw this.manager.itemError(e),l;delete mi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Kl=class extends Kt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new In(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(c){i?i(c):console.error(c),r.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=$i.parse(e[n]);t.push(i)}return t}},Jl=class extends Kt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=[],a=new Ts,c=new In(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(r.withCredentials);let l=0;function h(u){c.load(e[u],function(d){let f=r.parse(d,!0);o[u]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},l+=1,l===6&&(f.mipmapCount===1&&(a.minFilter=Ft),a.image=o,a.format=f.format,a.needsUpdate=!0,t&&t(a))},n,i)}if(Array.isArray(e))for(let u=0,d=e.length;u<d;++u)h(u);else c.load(e,function(u){let d=r.parse(u,!0);if(d.isCubemap){let f=d.mipmaps.length/d.mipmapCount;for(let m=0;m<f;m++){o[m]={mipmaps:[]};for(let v=0;v<d.mipmapCount;v++)o[m].mipmaps.push(d.mipmaps[m*d.mipmapCount+v]),o[m].format=d.format,o[m].width=d.width,o[m].height=d.height}a.image=o}else a.image.width=d.width,a.image.height=d.height,a.mipmaps=d.mipmaps;d.mipmapCount===1&&(a.minFilter=Ft),a.format=d.format,a.needsUpdate=!0,t&&t(a)},n,i);return a}},lr=new WeakMap,Qi=class extends Kt{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=kn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=lr.get(o);u===void 0&&(u=[],lr.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=yr("img");function c(){h(),t&&t(this);let u=lr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}lr.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),kn.remove(`image:${e}`);let d=lr.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}lr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),kn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}},jl=class extends Kt{constructor(e){super(e)}load(e,t,n,i){let r=new Xi;r.colorSpace=rn;let o=new Qi(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function c(l){o.load(e[l],function(h){r.images[l]=h,a++,a===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let l=0;l<e.length;++l)c(l);return r}},$l=class extends Kt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new bn,a=new In(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:_n,o.wrapT=l.wrapT!==void 0?l.wrapT:_n,o.magFilter=l.magFilter!==void 0?l.magFilter:Ft,o.minFilter=l.minFilter!==void 0?l.minFilter:Ft,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=En),l.mipmapCount===1&&(o.minFilter=Ft),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,i),o}},Ql=class extends Kt{constructor(e){super(e)}load(e,t,n,i){let r=new Dt,o=new Qi(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Hn=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ca=class extends Hn{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ou=new at,Pp=new z,Ip=new z,Ra=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wi,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Pp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pp),Ip.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ip),t.updateMatrixWorld(),Ou.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ou,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ou)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$u=class extends Ra{constructor(){super(new Ut(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ms*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Pa=class extends Hn{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new $u}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Dp=new at,bo=new z,Bu=new z,Qu=class extends Ra{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ze(4,2),this._viewportCount=6,this._viewports=[new _t(2,1,1,1),new _t(0,1,1,1),new _t(3,1,1,1),new _t(1,1,1,1),new _t(3,0,1,1),new _t(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),bo.setFromMatrixPosition(e.matrixWorld),n.position.copy(bo),Bu.copy(n.position),Bu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Bu),n.updateMatrixWorld(),i.makeTranslation(-bo.x,-bo.y,-bo.z),Dp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dp,n.coordinateSystem,n.reversedDepth)}},Ia=class extends Hn{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Qu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ds=class extends Ss{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ef=class extends Ra{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Da=class extends Hn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new ef}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},La=class extends Hn{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},Na=class extends Hn{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},Ua=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new z)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*i),t.addScaledVector(o[2],.488603*r),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*i)),t.addScaledVector(o[5],1.092548*(i*r)),t.addScaledVector(o[6],.315392*(3*r*r-1)),t.addScaledVector(o[7],1.092548*(n*r)),t.addScaledVector(o[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*i),t.addScaledVector(o[2],2*.511664*r),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*i),t.addScaledVector(o[5],2*.429043*i*r),t.addScaledVector(o[6],.743125*r*r-.247708),t.addScaledVector(o[7],2*.429043*n*r),t.addScaledVector(o[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}},Fa=class extends Hn{constructor(e=new Ua,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},za=class s extends Kt{constructor(e){super(e),this.textures={}}load(e,t,n,i){let r=this,o=new In(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(c){i?i(c):console.error(c),r.manager.itemError(e)}},n,i)}parse(e){let t=this.textures;function n(r){return t[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),t[r]}let i=this.createMaterialFromType(e.type);if(e.uuid!==void 0&&(i.uuid=e.uuid),e.name!==void 0&&(i.name=e.name),e.color!==void 0&&i.color!==void 0&&i.color.setHex(e.color),e.roughness!==void 0&&(i.roughness=e.roughness),e.metalness!==void 0&&(i.metalness=e.metalness),e.sheen!==void 0&&(i.sheen=e.sheen),e.sheenColor!==void 0&&(i.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(i.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(e.emissive),e.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(e.specular),e.specularIntensity!==void 0&&(i.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(i.shininess=e.shininess),e.clearcoat!==void 0&&(i.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(i.dispersion=e.dispersion),e.iridescence!==void 0&&(i.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(i.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(i.transmission=e.transmission),e.thickness!==void 0&&(i.thickness=e.thickness),e.attenuationDistance!==void 0&&(i.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(i.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(i.fog=e.fog),e.flatShading!==void 0&&(i.flatShading=e.flatShading),e.blending!==void 0&&(i.blending=e.blending),e.combine!==void 0&&(i.combine=e.combine),e.side!==void 0&&(i.side=e.side),e.shadowSide!==void 0&&(i.shadowSide=e.shadowSide),e.opacity!==void 0&&(i.opacity=e.opacity),e.transparent!==void 0&&(i.transparent=e.transparent),e.alphaTest!==void 0&&(i.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(i.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(i.depthFunc=e.depthFunc),e.depthTest!==void 0&&(i.depthTest=e.depthTest),e.depthWrite!==void 0&&(i.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(i.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(i.blendSrc=e.blendSrc),e.blendDst!==void 0&&(i.blendDst=e.blendDst),e.blendEquation!==void 0&&(i.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(i.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(i.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(i.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(i.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(i.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(i.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(i.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(i.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(i.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(i.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(i.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(i.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(i.rotation=e.rotation),e.linewidth!==void 0&&(i.linewidth=e.linewidth),e.dashSize!==void 0&&(i.dashSize=e.dashSize),e.gapSize!==void 0&&(i.gapSize=e.gapSize),e.scale!==void 0&&(i.scale=e.scale),e.polygonOffset!==void 0&&(i.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(i.dithering=e.dithering),e.alphaToCoverage!==void 0&&(i.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(i.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(i.visible=e.visible),e.toneMapped!==void 0&&(i.toneMapped=e.toneMapped),e.userData!==void 0&&(i.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?i.vertexColors=e.vertexColors>0:i.vertexColors=e.vertexColors),e.uniforms!==void 0)for(let r in e.uniforms){let o=e.uniforms[r];switch(i.uniforms[r]={},o.type){case"t":i.uniforms[r].value=n(o.value);break;case"c":i.uniforms[r].value=new Je().setHex(o.value);break;case"v2":i.uniforms[r].value=new ze().fromArray(o.value);break;case"v3":i.uniforms[r].value=new z().fromArray(o.value);break;case"v4":i.uniforms[r].value=new _t().fromArray(o.value);break;case"m3":i.uniforms[r].value=new dt().fromArray(o.value);break;case"m4":i.uniforms[r].value=new at().fromArray(o.value);break;default:i.uniforms[r].value=o.value}}if(e.defines!==void 0&&(i.defines=e.defines),e.vertexShader!==void 0&&(i.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(i.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(i.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)i.extensions[r]=e.extensions[r];if(e.lights!==void 0&&(i.lights=e.lights),e.clipping!==void 0&&(i.clipping=e.clipping),e.size!==void 0&&(i.size=e.size),e.sizeAttenuation!==void 0&&(i.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(i.map=n(e.map)),e.matcap!==void 0&&(i.matcap=n(e.matcap)),e.alphaMap!==void 0&&(i.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(i.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(i.bumpScale=e.bumpScale),e.normalMap!==void 0&&(i.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(i.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new ze().fromArray(r)}return e.displacementMap!==void 0&&(i.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(i.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(i.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(i.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(i.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(i.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(i.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(i.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(i.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(i.envMap=n(e.envMap)),e.envMapRotation!==void 0&&i.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(i.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(i.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(i.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(i.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(i.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(i.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(i.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(i.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(i.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new ze().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(i.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(i.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(i.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(i.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(i.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(e.sheenRoughnessMap)),i}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return s.createMaterialFromType(e)}static createMaterialFromType(e){let t={ShadowMaterial:ga,SpriteMaterial:Sr,RawShaderMaterial:va,ShaderMaterial:pn,PointsMaterial:Er,MeshPhysicalMaterial:xa,MeshStandardMaterial:Br,MeshPhongMaterial:ya,MeshToonMaterial:_a,MeshNormalMaterial:Ma,MeshLambertMaterial:ba,MeshDepthMaterial:kr,MeshDistanceMaterial:Vr,MeshBasicMaterial:Vn,MeshMatcapMaterial:wa,LineDashedMaterial:Sa,LineBasicMaterial:Zt,Material:Ht};return new t[e]}},qr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Oa=class extends mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Ba=class extends Kt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new In(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(c){i?i(c):console.error(c),r.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(f,m){if(t[m]!==void 0)return t[m];let g=f.interleavedBuffers[m],p=r(f,g.buffer),x=fr(g.type,p),_=new Es(x,g.stride);return _.uuid=g.uuid,t[m]=_,_}function r(f,m){if(n[m]!==void 0)return n[m];let g=f.arrayBuffers[m],p=new Uint32Array(g).buffer;return n[m]=p,p}let o=e.isInstancedBufferGeometry?new Oa:new mt,a=e.data.index;if(a!==void 0){let f=fr(a.type,a.array);o.setIndex(new St(f,1))}let c=e.data.attributes;for(let f in c){let m=c[f],v;if(m.isInterleavedBufferAttribute){let g=i(e.data,m.data);v=new Yi(g,m.itemSize,m.offset,m.normalized)}else{let g=fr(m.type,m.array),p=m.isInstancedBufferAttribute?bi:St;v=new p(g,m.itemSize,m.normalized)}m.name!==void 0&&(v.name=m.name),m.usage!==void 0&&v.setUsage(m.usage),o.setAttribute(f,v)}let l=e.data.morphAttributes;if(l)for(let f in l){let m=l[f],v=[];for(let g=0,p=m.length;g<p;g++){let x=m[g],_;if(x.isInterleavedBufferAttribute){let y=i(e.data,x.data);_=new Yi(y,x.itemSize,x.offset,x.normalized)}else{let y=fr(x.type,x.array);_=new St(y,x.itemSize,x.normalized)}x.name!==void 0&&(_.name=x.name),v.push(_)}o.morphAttributes[f]=v}e.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let u=e.data.groups||e.data.drawcalls||e.data.offsets;if(u!==void 0)for(let f=0,m=u.length;f!==m;++f){let v=u[f];o.addGroup(v.start,v.count,v.materialIndex)}let d=e.data.boundingSphere;return d!==void 0&&(o.boundingSphere=new kt().fromJSON(d)),e.name&&(o.name=e.name),e.userData&&(o.userData=e.userData),o}},eh=class extends Kt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=this.path===""?qr.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||o;let a=new In(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){let l=null;try{l=JSON.parse(c)}catch(u){i!==void 0&&i(u),console.error("THREE:ObjectLoader: Can't parse "+e+".",u.message);return}let h=l.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}r.parse(l,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?qr.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let r=new In(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let o=await r.loadAsync(e,t),a=JSON.parse(o),c=a.metadata;if(c===void 0||c.type===void 0||c.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(a)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),o=this.parseImages(e.images,function(){t!==void 0&&t(l)}),a=this.parseTextures(e.textures,o),c=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,r,c,a,n),h=this.parseSkeletons(e.skeletons,l);if(this.bindSkeletons(l,h),this.bindLightTargets(l),t!==void 0){let u=!1;for(let d in o)if(o[d].data instanceof HTMLImageElement){u=!0;break}u===!1&&t(l)}return l}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),o=this.parseTextures(e.textures,r),a=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,i,a,o,t),l=this.parseSkeletons(e.skeletons,c);return this.bindSkeletons(c,l),this.bindLightTargets(c),c}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let r=new jn().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),e!==void 0)for(let r=0,o=e.length;r<o;r++){let a=new Vo().fromJSON(e[r],i);n[a.uuid]=a}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new Ba;for(let r=0,o=e.length;r<o;r++){let a,c=e[r];switch(c.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(c);break;default:c.type in Rp?a=Rp[c.type].fromJSON(c,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${c.type}"`)}a.uuid=c.uuid,c.name!==void 0&&(a.name=c.name),c.userData!==void 0&&(a.userData=c.userData),n[c.uuid]=a}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let r=new za;r.setTextures(t);for(let o=0,a=e.length;o<a;o++){let c=e[o];n[c.uuid]===void 0&&(n[c.uuid]=r.parse(c)),i[c.uuid]=n[c.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],r=$i.parse(i);t[r.uuid]=r}return t}parseImages(e,t){let n=this,i={},r;function o(c){return n.manager.itemStart(c),r.load(c,function(){n.manager.itemEnd(c)},void 0,function(){n.manager.itemError(c),n.manager.itemEnd(c)})}function a(c){if(typeof c=="string"){let l=c,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(l)?l:n.resourcePath+l;return o(h)}else return c.data?{data:fr(c.type,c.data),width:c.width,height:c.height}:null}if(e!==void 0&&e.length>0){let c=new Wr(t);r=new Qi(c),r.setCrossOrigin(this.crossOrigin);for(let l=0,h=e.length;l<h;l++){let u=e[l],d=u.url;if(Array.isArray(d)){let f=[];for(let m=0,v=d.length;m<v;m++){let g=d[m],p=a(g);p!==null&&(p instanceof HTMLImageElement?f.push(p):f.push(new bn(p.data,p.width,p.height)))}i[u.uuid]=new Bn(f)}else{let f=a(u.url);i[u.uuid]=new Bn(f)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function r(o){if(typeof o=="string"){let a=o,c=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:t.resourcePath+a;return await i.loadAsync(c)}else return o.data?{data:fr(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){i=new Qi(this.manager),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=e.length;o<a;o++){let c=e[o],l=c.url;if(Array.isArray(l)){let h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u],m=await r(f);m!==null&&(m instanceof HTMLImageElement?h.push(m):h.push(new bn(m.data,m.width,m.height)))}n[c.uuid]=new Bn(h)}else{let h=await r(c.url);n[c.uuid]=new Bn(h)}}}return n}parseTextures(e,t){function n(r,o){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),o[r])}let i={};if(e!==void 0)for(let r=0,o=e.length;r<o;r++){let a=e[r];a.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',a.uuid),t[a.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",a.image);let c=t[a.image],l=c.data,h;Array.isArray(l)?(h=new Xi,l.length===6&&(h.needsUpdate=!0)):(l&&l.data?h=new bn:h=new Dt,l&&(h.needsUpdate=!0)),h.source=c,h.uuid=a.uuid,a.name!==void 0&&(h.name=a.name),a.mapping!==void 0&&(h.mapping=n(a.mapping,Ig)),a.channel!==void 0&&(h.channel=a.channel),a.offset!==void 0&&h.offset.fromArray(a.offset),a.repeat!==void 0&&h.repeat.fromArray(a.repeat),a.center!==void 0&&h.center.fromArray(a.center),a.rotation!==void 0&&(h.rotation=a.rotation),a.wrap!==void 0&&(h.wrapS=n(a.wrap[0],Lp),h.wrapT=n(a.wrap[1],Lp)),a.format!==void 0&&(h.format=a.format),a.internalFormat!==void 0&&(h.internalFormat=a.internalFormat),a.type!==void 0&&(h.type=a.type),a.colorSpace!==void 0&&(h.colorSpace=a.colorSpace),a.minFilter!==void 0&&(h.minFilter=n(a.minFilter,Np)),a.magFilter!==void 0&&(h.magFilter=n(a.magFilter,Np)),a.anisotropy!==void 0&&(h.anisotropy=a.anisotropy),a.flipY!==void 0&&(h.flipY=a.flipY),a.generateMipmaps!==void 0&&(h.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(h.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(h.compareFunction=a.compareFunction),a.userData!==void 0&&(h.userData=a.userData),i[a.uuid]=h}return i}parseObject(e,t,n,i,r){let o;function a(d){return t[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",d),t[d]}function c(d){if(d!==void 0){if(Array.isArray(d)){let f=[];for(let m=0,v=d.length;m<v;m++){let g=d[m];n[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),f.push(n[g])}return f}return n[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",d),n[d]}}function l(d){return i[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",d),i[d]}let h,u;switch(e.type){case"Scene":o=new zo,e.background!==void 0&&(Number.isInteger(e.background)?o.background=new Je(e.background):o.background=l(e.background)),e.environment!==void 0&&(o.environment=l(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?o.fog=new Fo(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(o.fog=new Uo(e.fog.color,e.fog.density)),e.fog.name!==""&&(o.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(o.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(o.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&o.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":o=new Ut(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(o.focus=e.focus),e.zoom!==void 0&&(o.zoom=e.zoom),e.filmGauge!==void 0&&(o.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(o.filmOffset=e.filmOffset),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"OrthographicCamera":o=new Ds(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(o.zoom=e.zoom),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"AmbientLight":o=new La(e.color,e.intensity);break;case"DirectionalLight":o=new Da(e.color,e.intensity),o.target=e.target||"";break;case"PointLight":o=new Ia(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":o=new Na(e.color,e.intensity,e.width,e.height);break;case"SpotLight":o=new Pa(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),o.target=e.target||"";break;case"HemisphereLight":o=new Ca(e.color,e.groundColor,e.intensity);break;case"LightProbe":o=new Fa().fromJSON(e);break;case"SkinnedMesh":h=a(e.geometry),u=c(e.material),o=new ko(h,u),e.bindMode!==void 0&&(o.bindMode=e.bindMode),e.bindMatrix!==void 0&&o.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(o.skeleton=e.skeleton);break;case"Mesh":h=a(e.geometry),u=c(e.material),o=new Lt(h,u);break;case"InstancedMesh":h=a(e.geometry),u=c(e.material);let d=e.count,f=e.instanceMatrix,m=e.instanceColor;o=new Go(h,u,d),o.instanceMatrix=new bi(new Float32Array(f.array),16),m!==void 0&&(o.instanceColor=new bi(new Float32Array(m.array),m.itemSize));break;case"BatchedMesh":h=a(e.geometry),u=c(e.material),o=new Wo(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,u),o.geometry=h,o.perObjectFrustumCulled=e.perObjectFrustumCulled,o.sortObjects=e.sortObjects,o._drawRanges=e.drawRanges,o._reservedRanges=e.reservedRanges,o._geometryInfo=e.geometryInfo.map(v=>{let g=null,p=null;return v.boundingBox!==void 0&&(g=new Gt().fromJSON(v.boundingBox)),v.boundingSphere!==void 0&&(p=new kt().fromJSON(v.boundingSphere)),{...v,boundingBox:g,boundingSphere:p}}),o._instanceInfo=e.instanceInfo,o._availableInstanceIds=e._availableInstanceIds,o._availableGeometryIds=e._availableGeometryIds,o._nextIndexStart=e.nextIndexStart,o._nextVertexStart=e.nextVertexStart,o._geometryCount=e.geometryCount,o._maxInstanceCount=e.maxInstanceCount,o._maxVertexCount=e.maxVertexCount,o._maxIndexCount=e.maxIndexCount,o._geometryInitialized=e.geometryInitialized,o._matricesTexture=l(e.matricesTexture.uuid),o._indirectTexture=l(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(o._colorsTexture=l(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(o.boundingSphere=new kt().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(o.boundingBox=new Gt().fromJSON(e.boundingBox));break;case"LOD":o=new Bo;break;case"Line":o=new Gn(a(e.geometry),c(e.material));break;case"LineLoop":o=new qo(a(e.geometry),c(e.material));break;case"LineSegments":o=new An(a(e.geometry),c(e.material));break;case"PointCloud":case"Points":o=new Xo(a(e.geometry),c(e.material));break;case"Sprite":o=new Oo(c(e.material));break;case"Group":o=new vi;break;case"Bone":o=new Ar;break;default:o=new wt}if(o.uuid=e.uuid,e.name!==void 0&&(o.name=e.name),e.matrix!==void 0?(o.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=e.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(e.position!==void 0&&o.position.fromArray(e.position),e.rotation!==void 0&&o.rotation.fromArray(e.rotation),e.quaternion!==void 0&&o.quaternion.fromArray(e.quaternion),e.scale!==void 0&&o.scale.fromArray(e.scale)),e.up!==void 0&&o.up.fromArray(e.up),e.castShadow!==void 0&&(o.castShadow=e.castShadow),e.receiveShadow!==void 0&&(o.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(o.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(o.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(o.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(o.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(o.visible=e.visible),e.frustumCulled!==void 0&&(o.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(o.renderOrder=e.renderOrder),e.userData!==void 0&&(o.userData=e.userData),e.layers!==void 0&&(o.layers.mask=e.layers),e.children!==void 0){let d=e.children;for(let f=0;f<d.length;f++)o.add(this.parseObject(d[f],t,n,i,r))}if(e.animations!==void 0){let d=e.animations;for(let f=0;f<d.length;f++){let m=d[f];o.animations.push(r[m])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(o.autoUpdate=e.autoUpdate);let d=e.levels;for(let f=0;f<d.length;f++){let m=d[f],v=o.getObjectByProperty("uuid",m.object);v!==void 0&&o.addLevel(v,m.distance,m.hysteresis)}}return o}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new wt}})}},Ig={UVMapping:$a,CubeReflectionMapping:ii,CubeRefractionMapping:Ai,EquirectangularReflectionMapping:Zr,EquirectangularRefractionMapping:Kr,CubeUVReflectionMapping:Ls},Lp={RepeatWrapping:Hi,ClampToEdgeWrapping:_n,MirroredRepeatWrapping:pr},Np={NearestFilter:Yt,NearestMipmapNearestFilter:Gh,NearestMipmapLinearFilter:Ns,LinearFilter:Ft,LinearMipmapNearestFilter:Jr,LinearMipmapLinearFilter:En},ku=new WeakMap,th=class extends Kt{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=kn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(ku.has(o)===!0)i&&i(ku.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return kn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),ku.set(c,l),kn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});kn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},bl,Xr=class{static getContext(){return bl===void 0&&(bl=new(window.AudioContext||window.webkitAudioContext)),bl}static setContext(e){bl=e}},nh=class extends Kt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new In(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{let l=c.slice(0);Xr.getContext().decodeAudioData(l,function(u){t(u)}).catch(a)}catch(l){a(l)}},n,i);function a(c){i?i(c):console.error(c),r.manager.itemError(e)}}},Up=new at,Fp=new at,us=new at,ih=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Ut,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Ut,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,us.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,o=t.near*Math.tan(xs*t.fov*.5)/t.zoom,a,c;Fp.elements[12]=-i,Up.elements[12]=i,a=-o*t.aspect+r,c=o*t.aspect+r,us.elements[0]=2*t.near/(c-a),us.elements[8]=(c+a)/(c-a),this.cameraL.projectionMatrix.copy(us),a=-o*t.aspect-r,c=o*t.aspect-r,us.elements[0]=2*t.near/(c-a),us.elements[8]=(c+a)/(c-a),this.cameraR.projectionMatrix.copy(us)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(Fp),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(Up)}},ka=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Va=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},fs=new z,Vu=new Vt,Dg=new z,ds=new z,ps=new z,sh=class extends wt{constructor(){super(),this.type="AudioListener",this.context=Xr.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new Va}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);let t=this.context.listener;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(fs,Vu,Dg),ds.set(0,0,-1).applyQuaternion(Vu),ps.set(0,1,0).applyQuaternion(Vu),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(fs.x,n),t.positionY.linearRampToValueAtTime(fs.y,n),t.positionZ.linearRampToValueAtTime(fs.z,n),t.forwardX.linearRampToValueAtTime(ds.x,n),t.forwardY.linearRampToValueAtTime(ds.y,n),t.forwardZ.linearRampToValueAtTime(ds.z,n),t.upX.linearRampToValueAtTime(ps.x,n),t.upY.linearRampToValueAtTime(ps.y,n),t.upZ.linearRampToValueAtTime(ps.z,n)}else t.setPosition(fs.x,fs.y,fs.z),t.setOrientation(ds.x,ds.y,ds.z,ps.x,ps.y,ps.z)}},Ga=class extends wt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(console.warn("THREE.Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},ms=new z,zp=new Vt,Lg=new z,gs=new z,rh=class extends Ga{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(ms,zp,Lg),gs.set(0,0,1).applyQuaternion(zp);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(ms.x,n),t.positionY.linearRampToValueAtTime(ms.y,n),t.positionZ.linearRampToValueAtTime(ms.z,n),t.orientationX.linearRampToValueAtTime(gs.x,n),t.orientationY.linearRampToValueAtTime(gs.y,n),t.orientationZ.linearRampToValueAtTime(gs.z,n)}else t.setPosition(ms.x,ms.y,ms.z),t.setOrientation(gs.x,gs.y,gs.z)}},oh=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},Ha=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Vt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;Vt.multiplyQuaternionsFlat(e,o,e,t,e,n),Vt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},id="\\[\\]\\.:\\/",Ng=new RegExp("["+id+"]","g"),sd="[^"+id+"]",Ug="[^"+id.replace("\\.","")+"]",Fg=/((?:WC+[\/:])*)/.source.replace("WC",sd),zg=/(WCOD+)?/.source.replace("WCOD",Ug),Og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sd),Bg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sd),kg=new RegExp("^"+Fg+zg+Og+Bg+"$"),Vg=["material","materials","bones","map"],tf=class{constructor(e,t,n){let i=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ng,"")}static parseTrackName(e){let t=kg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Vg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=tf;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ah=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Mn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,o=r.length,a,c=e.length,l=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let d=arguments[h],f=d.uuid,m=t[f];if(m===void 0){m=c++,t[f]=m,e.push(d);for(let v=0,g=o;v!==g;++v)r[v].push(new At(d,n[v],i[v]))}else if(m<l){a=e[m];let v=--l,g=e[v];t[g.uuid]=m,e[m]=g,t[f]=v,e[v]=d;for(let p=0,x=o;p!==x;++p){let _=r[p],y=_[v],M=_[m];_[m]=y,M===void 0&&(M=new At(d,n[p],i[p])),_[v]=M}}else e[m]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let c=arguments[o],l=c.uuid,h=t[l];if(h!==void 0&&h>=r){let u=r++,d=e[u];t[d.uuid]=h,e[h]=d,t[l]=u,e[u]=c;for(let f=0,m=i;f!==m;++f){let v=n[f],g=v[u],p=v[h];v[h]=g,v[u]=p}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,o=e.length;for(let a=0,c=arguments.length;a!==c;++a){let l=arguments[a],h=l.uuid,u=t[h];if(u!==void 0)if(delete t[h],u<r){let d=--r,f=e[d],m=--o,v=e[m];t[f.uuid]=u,e[u]=f,t[v.uuid]=d,e[d]=v,e.pop();for(let g=0,p=i;g!==p;++g){let x=n[g],_=x[d],y=x[m];x[u]=_,x[d]=y,x.pop()}}else{let d=--o,f=e[d];d>0&&(t[f.uuid]=u),e[u]=f,e.pop();for(let m=0,v=i;m!==v;++m){let g=n[m];g[u]=g[d],g.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],r=this._bindings;if(i!==void 0)return r[i];let o=this._paths,a=this._parsedPaths,c=this._objects,l=c.length,h=this.nCachedObjects_,u=new Array(l);i=r.length,n[e]=i,o.push(e),a.push(t),r.push(u);for(let d=h,f=c.length;d!==f;++d){let m=c[d];u[d]=new At(m,e,t)}return u}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,r=this._parsedPaths,o=this._bindings,a=o.length-1,c=o[a],l=e[a];t[l]=n,o[n]=c,o.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}},Wa=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Bi,endingEnd:Bi};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=zf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Kh:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case Lc:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===Of;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Ff){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=ki,i.endingEnd=ki):(e?i.endingStart=this.zeroSlopeAtStart?ki:Bi:i.endingStart=gr,t?i.endingEnd=this.zeroSlopeAtEnd?ki:Bi:i.endingEnd=gr)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},Gg=new Float32Array(1),ch=class extends wn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let d=i[u],f=d.name,m=h[f];if(m!==void 0)++m.referenceCount,o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,f));continue}let v=t&&t._propertyBindings[u].binding.parsedPath;m=new Ha(At.create(n,f,v),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,f),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Gr(new Float32Array(2),new Float32Array(2),1,Gg),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?$i.findByName(i,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Lc),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new Wa(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?$i.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},lh=class extends Mr{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n,this.texture=new _i(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},hh=class s{constructor(e){this.value=e}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},Hg=0,uh=class extends wn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Hg++}),this.name="",this.usage=xr,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let r=Array.isArray(t[n])?t[n]:[t[n]];for(let o=0;o<r.length;o++)this.uniforms.push(r[o].clone())}return this}clone(){return new this.constructor().copy(this)}},fh=class extends Es{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},dh=class{constructor(e,t,n,i,r,o=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=o,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},Op=new at,ph=class{constructor(e,t,n=0,i=1/0){this.ray=new Mi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Op.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Op),this}intersectObject(e,t=!0,n=[]){return nf(e,this,n,t),n.sort(Bp),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)nf(e[i],this,n,t);return n.sort(Bp),n}};function Bp(s,e){return s.distance-e.distance}function nf(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)nf(r[o],e,t,!0)}}var mh=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Wg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Wg(){this._document.hidden===!1&&this.reset()}var gh=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=lt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(lt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},vh=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},xh=class s{constructor(e,t,n,i){s.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}},kp=new ze,yh=class{constructor(e=new ze(1/0,1/0),t=new ze(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=kp.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kp).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Vp=new z,wl=new z,hr=new z,ur=new z,Gu=new z,qg=new z,Xg=new z,_h=class{constructor(e=new z,t=new z){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Vp.subVectors(e,this.start),wl.subVectors(this.end,this.start);let n=wl.dot(wl),r=wl.dot(Vp)/n;return t&&(r=lt(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=qg,n=Xg){let i=10000000000000001e-32,r,o,a=this.start,c=e.start,l=this.end,h=e.end;hr.subVectors(l,a),ur.subVectors(h,c),Gu.subVectors(a,c);let u=hr.dot(hr),d=ur.dot(ur),f=ur.dot(Gu);if(u<=i&&d<=i)return t.copy(a),n.copy(c),t.sub(n),t.dot(t);if(u<=i)r=0,o=f/d,o=lt(o,0,1);else{let m=hr.dot(Gu);if(d<=i)o=0,r=lt(-m/u,0,1);else{let v=hr.dot(ur),g=u*d-v*v;g!==0?r=lt((v*f-m*d)/g,0,1):r=0,o=(v*r+f)/d,o<0?(o=0,r=lt(-m/u,0,1)):o>1&&(o=1,r=lt((v-m)/u,0,1))}}return t.copy(a).add(hr.multiplyScalar(r)),n.copy(c).add(ur.multiplyScalar(o)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Gp=new z,Mh=class extends wt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new mt,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,c=32;o<c;o++,a++){let l=o/c*Math.PI*2,h=a/c*Math.PI*2;i.push(Math.cos(l),Math.sin(l),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new nt(i,3));let r=new Zt({fog:!1,toneMapped:!1});this.cone=new An(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),Gp.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Gp),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},zi=new z,Sl=new at,Hu=new at,bh=class extends An{constructor(e){let t=Wm(e),n=new mt,i=[],r=[];for(let l=0;l<t.length;l++){let h=t[l];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new nt(i,3)),n.setAttribute("color",new nt(r,3));let o=new Zt({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let a=new Je(255),c=new Je(65280);this.setColors(a,c)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");Hu.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<t.length;r++){let a=t[r];a.parent&&a.parent.isBone&&(Sl.multiplyMatrices(Hu,a.matrixWorld),zi.setFromMatrixPosition(Sl),i.setXYZ(o,zi.x,zi.y,zi.z),Sl.multiplyMatrices(Hu,a.parent.matrixWorld),zi.setFromMatrixPosition(Sl),i.setXYZ(o+1,zi.x,zi.y,zi.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,e.r,e.g,e.b),i.setXYZ(r+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function Wm(s){let e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push(...Wm(s.children[t]));return e}var wh=class extends Lt{constructor(e,t,n){let i=new Or(t,4,2),r=new Vn({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},Yg=new z,Hp=new Je,Wp=new Je,Sh=class extends wt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new zr(t);i.rotateY(Math.PI*.5),this.material=new Vn({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),o=new Float32Array(r.count*3);i.setAttribute("color",new St(o,3)),this.add(new Lt(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");Hp.copy(this.light.color),Wp.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let r=n<i/2?Hp:Wp;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(Yg.setFromMatrixPosition(this.light.matrixWorld).negate())}},Ah=class extends An{constructor(e=10,t=10,n=4473924,i=8947848){n=new Je(n),i=new Je(i);let r=t/2,o=e/t,a=e/2,c=[],l=[];for(let d=0,f=0,m=-a;d<=t;d++,m+=o){c.push(-a,0,m,a,0,m),c.push(m,0,-a,m,0,a);let v=d===r?n:i;v.toArray(l,f),f+=3,v.toArray(l,f),f+=3,v.toArray(l,f),f+=3,v.toArray(l,f),f+=3}let h=new mt;h.setAttribute("position",new nt(c,3)),h.setAttribute("color",new nt(l,3));let u=new Zt({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Eh=class extends An{constructor(e=10,t=16,n=8,i=64,r=4473924,o=8947848){r=new Je(r),o=new Je(o);let a=[],c=[];if(t>1)for(let u=0;u<t;u++){let d=u/t*(Math.PI*2),f=Math.sin(d)*e,m=Math.cos(d)*e;a.push(0,0,0),a.push(f,0,m);let v=u&1?r:o;c.push(v.r,v.g,v.b),c.push(v.r,v.g,v.b)}for(let u=0;u<n;u++){let d=u&1?r:o,f=e-e/n*u;for(let m=0;m<i;m++){let v=m/i*(Math.PI*2),g=Math.sin(v)*f,p=Math.cos(v)*f;a.push(g,0,p),c.push(d.r,d.g,d.b),v=(m+1)/i*(Math.PI*2),g=Math.sin(v)*f,p=Math.cos(v)*f,a.push(g,0,p),c.push(d.r,d.g,d.b)}}let l=new mt;l.setAttribute("position",new nt(a,3)),l.setAttribute("color",new nt(c,3));let h=new Zt({vertexColors:!0,toneMapped:!1});super(l,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},qp=new z,Al=new z,Xp=new z,Th=class extends wt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new mt;i.setAttribute("position",new nt([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new Zt({fog:!1,toneMapped:!1});this.lightPlane=new Gn(i,r),this.add(this.lightPlane),i=new mt,i.setAttribute("position",new nt([0,0,0,0,0,1],3)),this.targetLine=new Gn(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),qp.setFromMatrixPosition(this.light.matrixWorld),Al.setFromMatrixPosition(this.light.target.matrixWorld),Xp.subVectors(Al,qp),this.lightPlane.lookAt(Al),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Al),this.targetLine.scale.z=Xp.length()}},El=new z,Nt=new Ss,Ch=class extends An{constructor(e){let t=new mt,n=new Zt({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(m,v){c(m),c(v)}function c(m){i.push(0,0,0),r.push(0,0,0),o[m]===void 0&&(o[m]=[]),o[m].push(i.length/3-1)}t.setAttribute("position",new nt(i,3)),t.setAttribute("color",new nt(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let l=new Je(16755200),h=new Je(16711680),u=new Je(43775),d=new Je(16777215),f=new Je(3355443);this.setColors(l,h,u,d,f)}setColors(e,t,n,i,r){let a=this.geometry.getAttribute("color");return a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,t.r,t.g,t.b),a.setXYZ(25,t.r,t.g,t.b),a.setXYZ(26,t.r,t.g,t.b),a.setXYZ(27,t.r,t.g,t.b),a.setXYZ(28,t.r,t.g,t.b),a.setXYZ(29,t.r,t.g,t.b),a.setXYZ(30,t.r,t.g,t.b),a.setXYZ(31,t.r,t.g,t.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,i=1,r,o;if(Nt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,o=0;else if(this.camera.coordinateSystem===fn)r=-1,o=1;else if(this.camera.coordinateSystem===_s)r=0,o=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);zt("c",t,e,Nt,0,0,r),zt("t",t,e,Nt,0,0,o),zt("n1",t,e,Nt,-n,-i,r),zt("n2",t,e,Nt,n,-i,r),zt("n3",t,e,Nt,-n,i,r),zt("n4",t,e,Nt,n,i,r),zt("f1",t,e,Nt,-n,-i,o),zt("f2",t,e,Nt,n,-i,o),zt("f3",t,e,Nt,-n,i,o),zt("f4",t,e,Nt,n,i,o),zt("u1",t,e,Nt,n*.7,i*1.1,r),zt("u2",t,e,Nt,-n*.7,i*1.1,r),zt("u3",t,e,Nt,0,i*2,r),zt("cf1",t,e,Nt,-n,0,o),zt("cf2",t,e,Nt,n,0,o),zt("cf3",t,e,Nt,0,-i,o),zt("cf4",t,e,Nt,0,i,o),zt("cn1",t,e,Nt,-n,0,r),zt("cn2",t,e,Nt,n,0,r),zt("cn3",t,e,Nt,0,-i,r),zt("cn4",t,e,Nt,0,i,r),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function zt(s,e,t,n,i,r,o){El.set(i,r,o).unproject(n);let a=e[s];if(a!==void 0){let c=t.getAttribute("position");for(let l=0,h=a.length;l<h;l++)c.setXYZ(a[l],El.x,El.y,El.z)}}var Tl=new Gt,Rh=class extends An{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new mt;r.setIndex(new St(n,1)),r.setAttribute("position",new St(i,3)),super(r,new Zt({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Tl.setFromObject(this.object),Tl.isEmpty())return;let e=Tl.min,t=Tl.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Ph=class extends An{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new mt;r.setIndex(new St(n,1)),r.setAttribute("position",new nt(i,3)),super(r,new Zt({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},Ih=class extends Gn{constructor(e,t=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new mt;o.setAttribute("position",new nt(r,3)),o.computeBoundingSphere(),super(o,new Zt({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],c=new mt;c.setAttribute("position",new nt(a,3)),c.computeBoundingSphere(),this.add(new Lt(c,new Vn({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Yp=new z,Cl,Wu,Dh=class extends wt{constructor(e=new z(0,0,1),t=new z(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",Cl===void 0&&(Cl=new mt,Cl.setAttribute("position",new nt([0,0,0,0,1,0],3)),Wu=new Pr(.5,1,5,1),Wu.translate(0,-.5,0)),this.position.copy(t),this.line=new Gn(Cl,new Zt({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Lt(Wu,new Vn({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Yp.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Yp,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Lh=class extends An{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new mt;i.setAttribute("position",new nt(t,3)),i.setAttribute("color",new nt(n,3));let r=new Zt({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){let i=new Je,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Nh=class{constructor(){this.type="ShapePath",this.color=new Je,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Rs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,o){return this.currentPath.bezierCurveTo(e,t,n,i,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(p){let x=[];for(let _=0,y=p.length;_<y;_++){let M=p[_],S=new jn;S.curves=M.curves,x.push(S)}return x}function n(p,x){let _=x.length,y=!1;for(let M=_-1,S=0;S<_;M=S++){let b=x[M],T=x[S],w=T.x-b.x,A=T.y-b.y;if(Math.abs(A)>Number.EPSILON){if(A<0&&(b=x[S],w=-w,T=x[M],A=-A),p.y<b.y||p.y>T.y)continue;if(p.y===b.y){if(p.x===b.x)return!0}else{let C=A*(p.x-b.x)-w*(p.y-b.y);if(C===0)return!0;if(C<0)continue;y=!y}}else{if(p.y!==b.y)continue;if(T.x<=p.x&&p.x<=b.x||b.x<=p.x&&p.x<=T.x)return!0}}return y}let i=Pn.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,c,l=[];if(r.length===1)return a=r[0],c=new jn,c.curves=a.curves,l.push(c),l;let h=!i(r[0].getPoints());h=e?!h:h;let u=[],d=[],f=[],m=0,v;d[m]=void 0,f[m]=[];for(let p=0,x=r.length;p<x;p++)a=r[p],v=a.getPoints(),o=i(v),o=e?!o:o,o?(!h&&d[m]&&m++,d[m]={s:new jn,p:v},d[m].s.curves=a.curves,h&&m++,f[m]=[]):f[m].push({h:a,p:v[0]});if(!d[0])return t(r);if(d.length>1){let p=!1,x=0;for(let _=0,y=d.length;_<y;_++)u[_]=[];for(let _=0,y=d.length;_<y;_++){let M=f[_];for(let S=0;S<M.length;S++){let b=M[S],T=!0;for(let w=0;w<d.length;w++)n(b.p,d[w].p)&&(_!==w&&x++,T?(T=!1,u[w].push(b)):p=!0);T&&u[_].push(b)}}x>0&&p===!1&&(f=u)}let g;for(let p=0,x=d.length;p<x;p++){c=d[p].s,l.push(c),g=f[p];for(let _=0,y=g.length;_<y;_++)c.holes.push(g[_].h)}return l}},Uh=class extends wn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Zg(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function Kg(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function Jg(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function $h(s,e,t,n){let i=jg(n);switch(t){case Yh:return s*e;case nc:return s*e/i.components*i.byteLength;case jr:return s*e/i.components*i.byteLength;case $r:return s*e*2/i.components*i.byteLength;case ic:return s*e*2/i.components*i.byteLength;case Zh:return s*e*3/i.components*i.byteLength;case Qt:return s*e*4/i.components*i.byteLength;case sc:return s*e*4/i.components*i.byteLength;case Qr:case eo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case to:case no:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case oc:case cc:return Math.max(s,16)*Math.max(e,8)/4;case rc:case ac:return Math.max(s,8)*Math.max(e,8)/2;case lc:case hc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case uc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case pc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case mc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case gc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case vc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case xc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case yc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case _c:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case bc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case wc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ec:case Tc:case Cc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Rc:case Pc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ic:case Dc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jg(s){switch(s){case Dn:case Hh:return{byteLength:1,components:1};case Us:case Wh:case Fs:return{byteLength:2,components:1};case ec:case tc:return{byteLength:2,components:4};case si:case Qa:case an:return{byteLength:4,components:1};case qh:case Xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var Fh=class{static contain(e,t){return Zg(e,t)}static cover(e,t){return Kg(e,t)}static fill(e){return Jg(e)}static getByteLength(e,t,n,i){return $h(e,t,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function p0(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function $g(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],v=u[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let v=u[f];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Qg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ev=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,tv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ov=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,av=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,cv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,fv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,dv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_v=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,bv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,wv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Sv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Av=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ev=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Iv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Dv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Nv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Fv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ov=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Vv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,qv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Xv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,jv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$v=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Qv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ex=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ox=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ax=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,cx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,vx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,bx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ax=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,zx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,kx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Yx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t2=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,r2=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,o2=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,a2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,c2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h2=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,u2=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,f2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,d2=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p2=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,m2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,g2=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,v2=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x2=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,y2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_2=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,M2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b2=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,w2=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S2=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,A2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E2=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,T2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,C2=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,R2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,P2=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,I2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,vt={alphahash_fragment:Qg,alphahash_pars_fragment:ev,alphamap_fragment:tv,alphamap_pars_fragment:nv,alphatest_fragment:iv,alphatest_pars_fragment:sv,aomap_fragment:rv,aomap_pars_fragment:ov,batching_pars_vertex:av,batching_vertex:cv,begin_vertex:lv,beginnormal_vertex:hv,bsdfs:uv,iridescence_fragment:fv,bumpmap_pars_fragment:dv,clipping_planes_fragment:pv,clipping_planes_pars_fragment:mv,clipping_planes_pars_vertex:gv,clipping_planes_vertex:vv,color_fragment:xv,color_pars_fragment:yv,color_pars_vertex:_v,color_vertex:Mv,common:bv,cube_uv_reflection_fragment:wv,defaultnormal_vertex:Sv,displacementmap_pars_vertex:Av,displacementmap_vertex:Ev,emissivemap_fragment:Tv,emissivemap_pars_fragment:Cv,colorspace_fragment:Rv,colorspace_pars_fragment:Pv,envmap_fragment:Iv,envmap_common_pars_fragment:Dv,envmap_pars_fragment:Lv,envmap_pars_vertex:Nv,envmap_physical_pars_fragment:qv,envmap_vertex:Uv,fog_vertex:Fv,fog_pars_vertex:zv,fog_fragment:Ov,fog_pars_fragment:Bv,gradientmap_pars_fragment:kv,lightmap_pars_fragment:Vv,lights_lambert_fragment:Gv,lights_lambert_pars_fragment:Hv,lights_pars_begin:Wv,lights_toon_fragment:Xv,lights_toon_pars_fragment:Yv,lights_phong_fragment:Zv,lights_phong_pars_fragment:Kv,lights_physical_fragment:Jv,lights_physical_pars_fragment:jv,lights_fragment_begin:$v,lights_fragment_maps:Qv,lights_fragment_end:ex,logdepthbuf_fragment:tx,logdepthbuf_pars_fragment:nx,logdepthbuf_pars_vertex:ix,logdepthbuf_vertex:sx,map_fragment:rx,map_pars_fragment:ox,map_particle_fragment:ax,map_particle_pars_fragment:cx,metalnessmap_fragment:lx,metalnessmap_pars_fragment:hx,morphinstance_vertex:ux,morphcolor_vertex:fx,morphnormal_vertex:dx,morphtarget_pars_vertex:px,morphtarget_vertex:mx,normal_fragment_begin:gx,normal_fragment_maps:vx,normal_pars_fragment:xx,normal_pars_vertex:yx,normal_vertex:_x,normalmap_pars_fragment:Mx,clearcoat_normal_fragment_begin:bx,clearcoat_normal_fragment_maps:wx,clearcoat_pars_fragment:Sx,iridescence_pars_fragment:Ax,opaque_fragment:Ex,packing:Tx,premultiplied_alpha_fragment:Cx,project_vertex:Rx,dithering_fragment:Px,dithering_pars_fragment:Ix,roughnessmap_fragment:Dx,roughnessmap_pars_fragment:Lx,shadowmap_pars_fragment:Nx,shadowmap_pars_vertex:Ux,shadowmap_vertex:Fx,shadowmask_pars_fragment:zx,skinbase_vertex:Ox,skinning_pars_vertex:Bx,skinning_vertex:kx,skinnormal_vertex:Vx,specularmap_fragment:Gx,specularmap_pars_fragment:Hx,tonemapping_fragment:Wx,tonemapping_pars_fragment:qx,transmission_fragment:Xx,transmission_pars_fragment:Yx,uv_pars_fragment:Zx,uv_pars_vertex:Kx,uv_vertex:Jx,worldpos_vertex:jx,background_vert:$x,background_frag:Qx,backgroundCube_vert:e2,backgroundCube_frag:t2,cube_vert:n2,cube_frag:i2,depth_vert:s2,depth_frag:r2,distanceRGBA_vert:o2,distanceRGBA_frag:a2,equirect_vert:c2,equirect_frag:l2,linedashed_vert:h2,linedashed_frag:u2,meshbasic_vert:f2,meshbasic_frag:d2,meshlambert_vert:p2,meshlambert_frag:m2,meshmatcap_vert:g2,meshmatcap_frag:v2,meshnormal_vert:x2,meshnormal_frag:y2,meshphong_vert:_2,meshphong_frag:M2,meshphysical_vert:b2,meshphysical_frag:w2,meshtoon_vert:S2,meshtoon_frag:A2,points_vert:E2,points_frag:T2,shadow_vert:C2,shadow_frag:R2,sprite_vert:P2,sprite_frag:I2},Ze={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Xn={basic:{uniforms:tn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:tn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new Je(0)}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:tn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:tn([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:tn([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new Je(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:tn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:tn([Ze.points,Ze.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:tn([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:tn([Ze.common,Ze.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:tn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:tn([Ze.sprite,Ze.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distanceRGBA:{uniforms:tn([Ze.common,Ze.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distanceRGBA_vert,fragmentShader:vt.distanceRGBA_frag},shadow:{uniforms:tn([Ze.lights,Ze.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Xn.physical={uniforms:tn([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var Qh={r:0,b:0,g:0},ks=new dn,D2=new at;function L2(s,e,t,n,i,r,o){let a=new Je(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function v(_){let y=!1,M=m(_);M===null?p(a,c):M&&M.isColor&&(p(M,1),y=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,y){let M=m(y);M&&(M.isCubeTexture||M.mapping===Ls)?(h===void 0&&(h=new Lt(new qi(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Bs(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ks.copy(y.backgroundRotation),ks.x*=-1,ks.y*=-1,ks.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(D2.makeRotationFromEuler(ks)),h.material.toneMapped=xt.getTransfer(M.colorSpace)!==Et,(u!==M||d!==M.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Lt(new Is(2,2),new pn({name:"BackgroundMaterial",uniforms:Bs(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=xt.getTransfer(M.colorSpace)!==Et,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,f=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,y){_.getRGB(Qh,$f(s)),n.buffers.color.setClear(Qh.r,Qh.g,Qh.b,y,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:v,addToRenderList:g,dispose:x}}function N2(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(A,C,D,N,W){let k=!1,J=u(N,D,C);r!==J&&(r=J,l(r.object)),k=f(A,N,D,W),k&&m(A,N,D,W),W!==null&&e.update(W,s.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,y(A,C,D,N),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return s.createVertexArray()}function l(A){return s.bindVertexArray(A)}function h(A){return s.deleteVertexArray(A)}function u(A,C,D){let N=D.wireframe===!0,W=n[A.id];W===void 0&&(W={},n[A.id]=W);let k=W[C.id];k===void 0&&(k={},W[C.id]=k);let J=k[N];return J===void 0&&(J=d(c()),k[N]=J),J}function d(A){let C=[],D=[],N=[];for(let W=0;W<t;W++)C[W]=0,D[W]=0,N[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:N,object:A,attributes:{},index:null}}function f(A,C,D,N){let W=r.attributes,k=C.attributes,J=0,ae=D.getAttributes();for(let Y in ae)if(ae[Y].location>=0){let ce=W[Y],ne=k[Y];if(ne===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(ne=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(ne=A.instanceColor)),ce===void 0||ce.attribute!==ne||ne&&ce.data!==ne.data)return!0;J++}return r.attributesNum!==J||r.index!==N}function m(A,C,D,N){let W={},k=C.attributes,J=0,ae=D.getAttributes();for(let Y in ae)if(ae[Y].location>=0){let ce=k[Y];ce===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(ce=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(ce=A.instanceColor));let ne={};ne.attribute=ce,ce&&ce.data&&(ne.data=ce.data),W[Y]=ne,J++}r.attributes=W,r.attributesNum=J,r.index=N}function v(){let A=r.newAttributes;for(let C=0,D=A.length;C<D;C++)A[C]=0}function g(A){p(A,0)}function p(A,C){let D=r.newAttributes,N=r.enabledAttributes,W=r.attributeDivisors;D[A]=1,N[A]===0&&(s.enableVertexAttribArray(A),N[A]=1),W[A]!==C&&(s.vertexAttribDivisor(A,C),W[A]=C)}function x(){let A=r.newAttributes,C=r.enabledAttributes;for(let D=0,N=C.length;D<N;D++)C[D]!==A[D]&&(s.disableVertexAttribArray(D),C[D]=0)}function _(A,C,D,N,W,k,J){J===!0?s.vertexAttribIPointer(A,C,D,W,k):s.vertexAttribPointer(A,C,D,N,W,k)}function y(A,C,D,N){v();let W=N.attributes,k=D.getAttributes(),J=C.defaultAttributeValues;for(let ae in k){let Y=k[ae];if(Y.location>=0){let G=W[ae];if(G===void 0&&(ae==="instanceMatrix"&&A.instanceMatrix&&(G=A.instanceMatrix),ae==="instanceColor"&&A.instanceColor&&(G=A.instanceColor)),G!==void 0){let ce=G.normalized,ne=G.itemSize,ve=e.get(G);if(ve===void 0)continue;let ue=ve.buffer,oe=ve.type,me=ve.bytesPerElement,q=oe===s.INT||oe===s.UNSIGNED_INT||G.gpuType===Qa;if(G.isInterleavedBufferAttribute){let Z=G.data,we=Z.stride,Fe=G.offset;if(Z.isInstancedInterleavedBuffer){for(let Ne=0;Ne<Y.locationSize;Ne++)p(Y.location+Ne,Z.meshPerAttribute);A.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Ne=0;Ne<Y.locationSize;Ne++)g(Y.location+Ne);s.bindBuffer(s.ARRAY_BUFFER,ue);for(let Ne=0;Ne<Y.locationSize;Ne++)_(Y.location+Ne,ne/Y.locationSize,oe,ce,we*me,(Fe+ne/Y.locationSize*Ne)*me,q)}else{if(G.isInstancedBufferAttribute){for(let Z=0;Z<Y.locationSize;Z++)p(Y.location+Z,G.meshPerAttribute);A.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Z=0;Z<Y.locationSize;Z++)g(Y.location+Z);s.bindBuffer(s.ARRAY_BUFFER,ue);for(let Z=0;Z<Y.locationSize;Z++)_(Y.location+Z,ne/Y.locationSize,oe,ce,ne*me,ne/Y.locationSize*Z*me,q)}}else if(J!==void 0){let ce=J[ae];if(ce!==void 0)switch(ce.length){case 2:s.vertexAttrib2fv(Y.location,ce);break;case 3:s.vertexAttrib3fv(Y.location,ce);break;case 4:s.vertexAttrib4fv(Y.location,ce);break;default:s.vertexAttrib1fv(Y.location,ce)}}}}x()}function M(){T();for(let A in n){let C=n[A];for(let D in C){let N=C[D];for(let W in N)h(N[W].object),delete N[W];delete C[D]}delete n[A]}}function S(A){if(n[A.id]===void 0)return;let C=n[A.id];for(let D in C){let N=C[D];for(let W in N)h(N[W].object),delete N[W];delete C[D]}delete n[A.id]}function b(A){for(let C in n){let D=n[C];if(D[A.id]===void 0)continue;let N=D[A.id];for(let W in N)h(N[W].object),delete N[W];delete D[A.id]}}function T(){w(),o=!0,r!==i&&(r=i,l(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function U2(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*d[v];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function F2(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(b){return!(b!==Qt&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let T=b===Fs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Dn&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==an&&!T)}function c(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:M,maxSamples:S}}function z2(s){let e=this,t=null,n=0,i=!1,r=!1,o=new zn,a=new dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let x=r?0:n,_=x*4,y=p.clippingState||null;c.value=y,y=h(m,d,_,f);for(let M=0;M!==_;++M)y[M]=t[M];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let p=f+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,y=f;_!==v;++_,y+=4)o.copy(u[_]).applyMatrix4(x,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function O2(s){let e=new WeakMap;function t(o,a){return a===Zr?o.mapping=ii:a===Kr&&(o.mapping=Ai),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Zr||a===Kr)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new No(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var so=4,qm=[.125,.215,.35,.446,.526,.582],Hs=20,rd=new Ds,Xm=new Je,od=null,ad=0,cd=0,ld=!1,Gs=(1+Math.sqrt(5))/2,io=1/Gs,Ym=[new z(-Gs,io,0),new z(Gs,io,0),new z(-io,0,Gs),new z(io,0,Gs),new z(0,Gs,-io),new z(0,Gs,io),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],B2=new z,Uc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=B2}=r;od=this._renderer.getRenderTarget(),ad=this._renderer.getActiveCubeFace(),cd=this._renderer.getActiveMipmapLevel(),ld=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Km(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(od,ad,cd),this._renderer.xr.enabled=ld,e.scissorTest=!1,eu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ii||e.mapping===Ai?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),od=this._renderer.getRenderTarget(),ad=this._renderer.getActiveCubeFace(),cd=this._renderer.getActiveMipmapLevel(),ld=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ft,minFilter:Ft,generateMipmaps:!1,type:Fs,format:Qt,colorSpace:Wi,depthBuffer:!1},i=Zm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zm(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=k2(r)),this._blurMaterial=V2(r,e,t)}return i}_compileMaterial(e){let t=new Lt(this._lodPlanes[0],e);this._renderer.compile(t,rd)}_sceneToCubeUV(e,t,n,i,r){let c=new Ut(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Xm),u.toneMapping=ni,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let v=new Vn({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),g=new Lt(new qi,v),p=!1,x=e.background;x?x.isColor&&(v.color.copy(x),e.background=null,p=!0):(v.color.copy(Xm),p=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):y===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let M=this._cubeSize;eu(i,y*M,_>2?M:0,M,M),u.setRenderTarget(i),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ii||e.mapping===Ai;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Km());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;eu(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,rd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ym[(i-r-1)%Ym.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Lt(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Hs-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):Hs;g>Hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Hs}`);let p=[],x=0;for(let b=0;b<Hs;++b){let T=b/v,w=Math.exp(-T*T/2);p.push(w),b===0?x+=w:b<g&&(x+=2*w)}for(let b=0;b<p.length;b++)p[b]=p[b]/x;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-n;let y=this._sizeLods[i],M=3*y*(i>_-so?i-_+so:0),S=4*(this._cubeSize-y);eu(t,M,S,3*y,2*y),c.setRenderTarget(t),c.render(u,rd)}};function k2(s){let e=[],t=[],n=[],i=s,r=s-so+1+qm.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-so?c=qm[o-s+so-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,v=3,g=2,p=1,x=new Float32Array(v*m*f),_=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let S=0;S<f;S++){let b=S%3*2/3-1,T=S>2?0:-1,w=[b,T,0,b+2/3,T,0,b+2/3,T+1,0,b,T,0,b+2/3,T+1,0,b,T+1,0];x.set(w,v*m*S),_.set(d,g*m*S);let A=[S,S,S,S,S,S];y.set(A,p*m*S)}let M=new mt;M.setAttribute("position",new St(x,v)),M.setAttribute("uv",new St(_,g)),M.setAttribute("faceIndex",new St(y,p)),e.push(M),i>so&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Zm(s,e,t){let n=new Sn(s,e,t);return n.texture.mapping=Ls,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function eu(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function V2(s,e,t){let n=new Float32Array(Hs),i=new z(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:yd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Km(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Jm(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function yd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function G2(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Zr||c===Kr,h=c===ii||c===Ai;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Uc(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Uc(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function H2(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&_r("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function W2(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,v=0;if(f!==null){let x=f.array;v=f.version;for(let _=0,y=x.length;_<y;_+=3){let M=x[_+0],S=x[_+1],b=x[_+2];d.push(M,S,S,b,b,M)}}else if(m!==void 0){let x=m.array;v=m.version;for(let _=0,y=x.length/3-1;_<y;_+=3){let M=_+0,S=_+1,b=_+2;d.push(M,S,S,b,b,M)}}else return;let g=new(Jf(d)?wr:br)(d,1);g.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function q2(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,m);let p=0;for(let x=0;x<m;x++)p+=f[x]*v[x];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function X2(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Y2(s,e,t){let n=new WeakMap,i=new _t;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let w=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],_=0;f===!0&&(_=1),m===!0&&(_=2),v===!0&&(_=3);let y=a.attributes.position.count*_,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*M*4*u),b=new bs(S,y,M,u);b.type=an,b.needsUpdate=!0;let T=_*4;for(let A=0;A<u;A++){let C=g[A],D=p[A],N=x[A],W=y*M*4*A;for(let k=0;k<C.count;k++){let J=k*T;f===!0&&(i.fromBufferAttribute(C,k),S[W+J+0]=i.x,S[W+J+1]=i.y,S[W+J+2]=i.z,S[W+J+3]=0),m===!0&&(i.fromBufferAttribute(D,k),S[W+J+4]=i.x,S[W+J+5]=i.y,S[W+J+6]=i.z,S[W+J+7]=0),v===!0&&(i.fromBufferAttribute(N,k),S[W+J+8]=i.x,S[W+J+9]=i.y,S[W+J+10]=i.z,S[W+J+11]=N.itemSize===4?i.w:1)}}d={count:u,texture:b,size:new ze(y,M)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Z2(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var m0=new Dt,jm=new Tr(1,1),g0=new bs,v0=new _i,x0=new Xi,$m=[],Qm=[],e0=new Float32Array(16),t0=new Float32Array(9),n0=new Float32Array(4);function oo(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=$m[i];if(r===void 0&&(r=new Float32Array(i),$m[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Wt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function qt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function nu(s,e){let t=Qm[e];t===void 0&&(t=new Int32Array(e),Qm[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function K2(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function J2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;s.uniform2fv(this.addr,e),qt(t,e)}}function j2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;s.uniform3fv(this.addr,e),qt(t,e)}}function $2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;s.uniform4fv(this.addr,e),qt(t,e)}}function Q2(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;n0.set(n),s.uniformMatrix2fv(this.addr,!1,n0),qt(t,n)}}function e3(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;t0.set(n),s.uniformMatrix3fv(this.addr,!1,t0),qt(t,n)}}function t3(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;e0.set(n),s.uniformMatrix4fv(this.addr,!1,e0),qt(t,n)}}function n3(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function i3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;s.uniform2iv(this.addr,e),qt(t,e)}}function s3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;s.uniform3iv(this.addr,e),qt(t,e)}}function r3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;s.uniform4iv(this.addr,e),qt(t,e)}}function o3(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function a3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;s.uniform2uiv(this.addr,e),qt(t,e)}}function c3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;s.uniform3uiv(this.addr,e),qt(t,e)}}function l3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;s.uniform4uiv(this.addr,e),qt(t,e)}}function h3(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(jm.compareFunction=Jh,r=jm):r=m0,t.setTexture2D(e||r,i)}function u3(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||v0,i)}function f3(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||x0,i)}function d3(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||g0,i)}function p3(s){switch(s){case 5126:return K2;case 35664:return J2;case 35665:return j2;case 35666:return $2;case 35674:return Q2;case 35675:return e3;case 35676:return t3;case 5124:case 35670:return n3;case 35667:case 35671:return i3;case 35668:case 35672:return s3;case 35669:case 35673:return r3;case 5125:return o3;case 36294:return a3;case 36295:return c3;case 36296:return l3;case 35678:case 36198:case 36298:case 36306:case 35682:return h3;case 35679:case 36299:case 36307:return u3;case 35680:case 36300:case 36308:case 36293:return f3;case 36289:case 36303:case 36311:case 36292:return d3}}function m3(s,e){s.uniform1fv(this.addr,e)}function g3(s,e){let t=oo(e,this.size,2);s.uniform2fv(this.addr,t)}function v3(s,e){let t=oo(e,this.size,3);s.uniform3fv(this.addr,t)}function x3(s,e){let t=oo(e,this.size,4);s.uniform4fv(this.addr,t)}function y3(s,e){let t=oo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function _3(s,e){let t=oo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function M3(s,e){let t=oo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function b3(s,e){s.uniform1iv(this.addr,e)}function w3(s,e){s.uniform2iv(this.addr,e)}function S3(s,e){s.uniform3iv(this.addr,e)}function A3(s,e){s.uniform4iv(this.addr,e)}function E3(s,e){s.uniform1uiv(this.addr,e)}function T3(s,e){s.uniform2uiv(this.addr,e)}function C3(s,e){s.uniform3uiv(this.addr,e)}function R3(s,e){s.uniform4uiv(this.addr,e)}function P3(s,e,t){let n=this.cache,i=e.length,r=nu(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||m0,r[o])}function I3(s,e,t){let n=this.cache,i=e.length,r=nu(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||v0,r[o])}function D3(s,e,t){let n=this.cache,i=e.length,r=nu(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||x0,r[o])}function L3(s,e,t){let n=this.cache,i=e.length,r=nu(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||g0,r[o])}function N3(s){switch(s){case 5126:return m3;case 35664:return g3;case 35665:return v3;case 35666:return x3;case 35674:return y3;case 35675:return _3;case 35676:return M3;case 5124:case 35670:return b3;case 35667:case 35671:return w3;case 35668:case 35672:return S3;case 35669:case 35673:return A3;case 5125:return E3;case 36294:return T3;case 36295:return C3;case 36296:return R3;case 35678:case 36198:case 36298:case 36306:case 35682:return P3;case 35679:case 36299:case 36307:return I3;case 35680:case 36300:case 36308:case 36293:return D3;case 36289:case 36303:case 36311:case 36292:return L3}}var ud=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=p3(t.type)}},fd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N3(t.type)}},dd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},hd=/(\w+)(\])?(\[|\.)?/g;function i0(s,e){s.seq.push(e),s.map[e.id]=e}function U3(s,e,t){let n=s.name,i=n.length;for(hd.lastIndex=0;;){let r=hd.exec(n),o=hd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){i0(t,l===void 0?new ud(a,s,e):new fd(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new dd(a),i0(t,u)),t=u}}}var ro=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);U3(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function s0(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var F3=37297,z3=0;function O3(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var r0=new dt;function B3(s){xt._getMatrix(r0,xt.workingColorSpace,s);let e=`mat3( ${r0.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(s)){case vr:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function o0(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+O3(s.getShaderSource(e),a)}else return r}function k3(s,e){let t=B3(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function V3(s,e){let t;switch(e){case Cf:t="Linear";break;case Rf:t="Reinhard";break;case Pf:t="Cineon";break;case If:t="ACESFilmic";break;case Lf:t="AgX";break;case Nf:t="Neutral";break;case Df:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var tu=new z;function G3(){xt.getLuminanceCoefficients(tu);let s=tu.x.toFixed(4),e=tu.y.toFixed(4),t=tu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H3(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nc).join(`
`)}function W3(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function q3(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Nc(s){return s!==""}function a0(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function c0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var X3=/^[ \t]*#include +<([\w\d./]+)>/gm;function pd(s){return s.replace(X3,Z3)}var Y3=new Map;function Z3(s,e){let t=vt[e];if(t===void 0){let n=Y3.get(e);if(n!==void 0)t=vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return pd(t)}var K3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l0(s){return s.replace(K3,J3)}function J3(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function h0(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function j3(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Oh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===af?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Wn&&(e="SHADOWMAP_TYPE_VSM"),e}function $3(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ii:case Ai:e="ENVMAP_TYPE_CUBE";break;case Ls:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Q3(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ai&&(e="ENVMAP_MODE_REFRACTION"),e}function ey(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Yr:e="ENVMAP_BLENDING_MULTIPLY";break;case Ef:e="ENVMAP_BLENDING_MIX";break;case Tf:e="ENVMAP_BLENDING_ADD";break}return e}function ty(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ny(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=j3(t),l=$3(t),h=Q3(t),u=ey(t),d=ty(t),f=H3(t),m=W3(r),v=i.createProgram(),g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Nc).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Nc).join(`
`),p.length>0&&(p+=`
`)):(g=[h0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nc).join(`
`),p=[h0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?vt.tonemapping_pars_fragment:"",t.toneMapping!==ni?V3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,k3("linearToOutputTexel",t.outputColorSpace),G3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Nc).join(`
`)),o=pd(o),o=a0(o,t),o=c0(o,t),a=pd(a),a=a0(a,t),a=c0(a,t),o=l0(o),a=l0(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=x+g+o,y=x+p+a,M=s0(i,i.VERTEX_SHADER,_),S=s0(i,i.FRAGMENT_SHADER,y);i.attachShader(v,M),i.attachShader(v,S),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function b(C){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(v)||"",N=i.getShaderInfoLog(M)||"",W=i.getShaderInfoLog(S)||"",k=D.trim(),J=N.trim(),ae=W.trim(),Y=!0,G=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,M,S);else{let ce=o0(i,M,"vertex"),ne=o0(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+ce+`
`+ne)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(J===""||ae==="")&&(G=!1);G&&(C.diagnostics={runnable:Y,programLog:k,vertexShader:{log:J,prefix:g},fragmentShader:{log:ae,prefix:p}})}i.deleteShader(M),i.deleteShader(S),T=new ro(i,v),w=q3(i,v)}let T;this.getUniforms=function(){return T===void 0&&b(this),T};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(v,F3)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=z3++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=S,this}var iy=0,md=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gd(e),t.set(e,n)),n}},gd=class{constructor(e){this.id=iy++,this.code=e,this.usedTimes=0}};function sy(s,e,t,n,i,r,o){let a=new ws,c=new md,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,A,C,D,N){let W=D.fog,k=N.geometry,J=w.isMeshStandardMaterial?D.environment:null,ae=(w.isMeshStandardMaterial?t:e).get(w.envMap||J),Y=ae&&ae.mapping===Ls?ae.image.height:null,G=m[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let ce=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ne=ce!==void 0?ce.length:0,ve=0;k.morphAttributes.position!==void 0&&(ve=1),k.morphAttributes.normal!==void 0&&(ve=2),k.morphAttributes.color!==void 0&&(ve=3);let ue,oe,me,q;if(G){let ot=Xn[G];ue=ot.vertexShader,oe=ot.fragmentShader}else ue=w.vertexShader,oe=w.fragmentShader,c.update(w),me=c.getVertexShaderID(w),q=c.getFragmentShaderID(w);let Z=s.getRenderTarget(),we=s.state.buffers.depth.getReversed(),Fe=N.isInstancedMesh===!0,Ne=N.isBatchedMesh===!0,He=!!w.map,We=!!w.matcap,L=!!ae,_e=!!w.aoMap,Me=!!w.lightMap,$=!!w.bumpMap,ee=!!w.normalMap,de=!!w.displacementMap,fe=!!w.emissiveMap,pe=!!w.metalnessMap,Re=!!w.roughnessMap,De=w.anisotropy>0,I=w.clearcoat>0,E=w.dispersion>0,B=w.iridescence>0,X=w.sheen>0,H=w.transmission>0,F=De&&!!w.anisotropyMap,re=I&&!!w.clearcoatMap,te=I&&!!w.clearcoatNormalMap,Q=I&&!!w.clearcoatRoughnessMap,le=B&&!!w.iridescenceMap,K=B&&!!w.iridescenceThicknessMap,ge=X&&!!w.sheenColorMap,Le=X&&!!w.sheenRoughnessMap,Se=!!w.specularMap,be=!!w.specularColorMap,Oe=!!w.specularIntensityMap,V=H&&!!w.transmissionMap,Ae=H&&!!w.thicknessMap,Ue=!!w.gradientMap,Ce=!!w.alphaMap,Ee=w.alphaTest>0,ye=!!w.alphaHash,qe=!!w.extensions,it=ni;w.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(it=s.toneMapping);let Xe={shaderID:G,shaderType:w.type,shaderName:w.name,vertexShader:ue,fragmentShader:oe,defines:w.defines,customVertexShaderID:me,customFragmentShaderID:q,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Ne,batchingColor:Ne&&N._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&N.instanceColor!==null,instancingMorph:Fe&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?s.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Wi,alphaToCoverage:!!w.alphaToCoverage,map:He,matcap:We,envMap:L,envMapMode:L&&ae.mapping,envMapCubeUVHeight:Y,aoMap:_e,lightMap:Me,bumpMap:$,normalMap:ee,displacementMap:d&&de,emissiveMap:fe,normalMapObjectSpace:ee&&w.normalMapType===Vf,normalMapTangentSpace:ee&&w.normalMapType===Ei,metalnessMap:pe,roughnessMap:Re,anisotropy:De,anisotropyMap:F,clearcoat:I,clearcoatMap:re,clearcoatNormalMap:te,clearcoatRoughnessMap:Q,dispersion:E,iridescence:B,iridescenceMap:le,iridescenceThicknessMap:K,sheen:X,sheenColorMap:ge,sheenRoughnessMap:Le,specularMap:Se,specularColorMap:be,specularIntensityMap:Oe,transmission:H,transmissionMap:V,thicknessMap:Ae,gradientMap:Ue,opaque:w.transparent===!1&&w.blending===Vi&&w.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Ee,alphaHash:ye,combine:w.combine,mapUv:He&&v(w.map.channel),aoMapUv:_e&&v(w.aoMap.channel),lightMapUv:Me&&v(w.lightMap.channel),bumpMapUv:$&&v(w.bumpMap.channel),normalMapUv:ee&&v(w.normalMap.channel),displacementMapUv:de&&v(w.displacementMap.channel),emissiveMapUv:fe&&v(w.emissiveMap.channel),metalnessMapUv:pe&&v(w.metalnessMap.channel),roughnessMapUv:Re&&v(w.roughnessMap.channel),anisotropyMapUv:F&&v(w.anisotropyMap.channel),clearcoatMapUv:re&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:te&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:le&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:K&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Le&&v(w.sheenRoughnessMap.channel),specularMapUv:Se&&v(w.specularMap.channel),specularColorMapUv:be&&v(w.specularColorMap.channel),specularIntensityMapUv:Oe&&v(w.specularIntensityMap.channel),transmissionMapUv:V&&v(w.transmissionMap.channel),thicknessMapUv:Ae&&v(w.thicknessMap.channel),alphaMapUv:Ce&&v(w.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ee||De),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(He||Ce),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:we,skinning:N.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ve,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,decodeVideoTexture:He&&w.map.isVideoTexture===!0&&xt.getTransfer(w.map.colorSpace)===Et,decodeVideoTextureEmissive:fe&&w.emissiveMap.isVideoTexture===!0&&xt.getTransfer(w.emissiveMap.colorSpace)===Et,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===qn,flipSided:w.side===en,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:qe&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&w.extensions.multiDraw===!0||Ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function p(w){let A=[];if(w.shaderID?A.push(w.shaderID):(A.push(w.customVertexShaderID),A.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)A.push(C),A.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(x(A,w),_(A,w),A.push(s.outputColorSpace)),A.push(w.customProgramCacheKey),A.join()}function x(w,A){w.push(A.precision),w.push(A.outputColorSpace),w.push(A.envMapMode),w.push(A.envMapCubeUVHeight),w.push(A.mapUv),w.push(A.alphaMapUv),w.push(A.lightMapUv),w.push(A.aoMapUv),w.push(A.bumpMapUv),w.push(A.normalMapUv),w.push(A.displacementMapUv),w.push(A.emissiveMapUv),w.push(A.metalnessMapUv),w.push(A.roughnessMapUv),w.push(A.anisotropyMapUv),w.push(A.clearcoatMapUv),w.push(A.clearcoatNormalMapUv),w.push(A.clearcoatRoughnessMapUv),w.push(A.iridescenceMapUv),w.push(A.iridescenceThicknessMapUv),w.push(A.sheenColorMapUv),w.push(A.sheenRoughnessMapUv),w.push(A.specularMapUv),w.push(A.specularColorMapUv),w.push(A.specularIntensityMapUv),w.push(A.transmissionMapUv),w.push(A.thicknessMapUv),w.push(A.combine),w.push(A.fogExp2),w.push(A.sizeAttenuation),w.push(A.morphTargetsCount),w.push(A.morphAttributeCount),w.push(A.numDirLights),w.push(A.numPointLights),w.push(A.numSpotLights),w.push(A.numSpotLightMaps),w.push(A.numHemiLights),w.push(A.numRectAreaLights),w.push(A.numDirLightShadows),w.push(A.numPointLightShadows),w.push(A.numSpotLightShadows),w.push(A.numSpotLightShadowsWithMaps),w.push(A.numLightProbes),w.push(A.shadowMapType),w.push(A.toneMapping),w.push(A.numClippingPlanes),w.push(A.numClipIntersection),w.push(A.depthPacking)}function _(w,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),A.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let A=m[w.type],C;if(A){let D=Xn[A];C=Qf.clone(D.uniforms)}else C=w.uniforms;return C}function M(w,A){let C;for(let D=0,N=h.length;D<N;D++){let W=h[D];if(W.cacheKey===A){C=W,++C.usedTimes;break}}return C===void 0&&(C=new ny(s,A,w,r),h.push(C)),C}function S(w){if(--w.usedTimes===0){let A=h.indexOf(w);h[A]=h[h.length-1],h.pop(),w.destroy()}}function b(w){c.remove(w)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:M,releaseProgram:S,releaseShaderCache:b,programs:h,dispose:T}}function ry(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function oy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function u0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function f0(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,m,v,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),e++,p}function a(u,d,f,m,v,g){let p=o(u,d,f,m,v,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,m,v,g){let p=o(u,d,f,m,v,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||oy),n.length>1&&n.sort(d||u0),i.length>1&&i.sort(d||u0)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function ay(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new f0,s.set(n,[o])):i>=r.length?(o=new f0,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function cy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Je};break;case"SpotLight":t={position:new z,direction:new z,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new z,halfWidth:new z,halfHeight:new z};break}return s[e.id]=t,t}}}function ly(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var hy=0;function uy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function fy(s){let e=new cy,t=ly(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let i=new z,r=new at,o=new at;function a(l){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,x=0,_=0,y=0,M=0,S=0,b=0;l.sort(uy);for(let w=0,A=l.length;w<A;w++){let C=l[w],D=C.color,N=C.intensity,W=C.distance,k=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*N,u+=D.g*N,d+=D.b*N;else if(C.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(C.sh.coefficients[J],N);b++}else if(C.isDirectionalLight){let J=e.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ae=C.shadow,Y=t.get(C);Y.shadowIntensity=ae.intensity,Y.shadowBias=ae.bias,Y.shadowNormalBias=ae.normalBias,Y.shadowRadius=ae.radius,Y.shadowMapSize=ae.mapSize,n.directionalShadow[f]=Y,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=C.shadow.matrix,x++}n.directional[f]=J,f++}else if(C.isSpotLight){let J=e.get(C);J.position.setFromMatrixPosition(C.matrixWorld),J.color.copy(D).multiplyScalar(N),J.distance=W,J.coneCos=Math.cos(C.angle),J.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),J.decay=C.decay,n.spot[v]=J;let ae=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,ae.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[v]=ae.matrix,C.castShadow){let Y=t.get(C);Y.shadowIntensity=ae.intensity,Y.shadowBias=ae.bias,Y.shadowNormalBias=ae.normalBias,Y.shadowRadius=ae.radius,Y.shadowMapSize=ae.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=k,y++}v++}else if(C.isRectAreaLight){let J=e.get(C);J.color.copy(D).multiplyScalar(N),J.halfWidth.set(C.width*.5,0,0),J.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=J,g++}else if(C.isPointLight){let J=e.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),J.distance=C.distance,J.decay=C.decay,C.castShadow){let ae=C.shadow,Y=t.get(C);Y.shadowIntensity=ae.intensity,Y.shadowBias=ae.bias,Y.shadowNormalBias=ae.normalBias,Y.shadowRadius=ae.radius,Y.shadowMapSize=ae.mapSize,Y.shadowCameraNear=ae.camera.near,Y.shadowCameraFar=ae.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=C.shadow.matrix,_++}n.point[m]=J,m++}else if(C.isHemisphereLight){let J=e.get(C);J.skyColor.copy(C.color).multiplyScalar(N),J.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[p]=J,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ze.LTC_FLOAT_1,n.rectAreaLTC2=Ze.LTC_FLOAT_2):(n.rectAreaLTC1=Ze.LTC_HALF_1,n.rectAreaLTC2=Ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.directionalLength!==f||T.pointLength!==m||T.spotLength!==v||T.rectAreaLength!==g||T.hemiLength!==p||T.numDirectionalShadows!==x||T.numPointShadows!==_||T.numSpotShadows!==y||T.numSpotMaps!==M||T.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+M-S,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=b,T.directionalLength=f,T.pointLength=m,T.spotLength=v,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=x,T.numPointShadows=_,T.numSpotShadows=y,T.numSpotMaps=M,T.numLightProbes=b,n.version=hy++)}function c(l,h){let u=0,d=0,f=0,m=0,v=0,g=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let _=l[p];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),u++}else if(_.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function d0(s){let e=new fy(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function dy(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new d0(s),e.set(i,[a])):r>=o.length?(a=new d0(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var py=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,my=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function gy(s,e,t){let n=new wi,i=new ze,r=new ze,o=new _t,a=new kr({depthPacking:kf}),c=new Vr,l={},h=t.maxTextureSize,u={[$n]:en,[en]:$n,[qn]:qn},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:py,fragmentShader:my}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new mt;m.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Lt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oh;let p=this.type;this.render=function(S,b,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let w=s.getRenderTarget(),A=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),D=s.state;D.setBlending(ti),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=p!==Wn&&this.type===Wn,W=p===Wn&&this.type!==Wn;for(let k=0,J=S.length;k<J;k++){let ae=S[k],Y=ae.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);let G=Y.getFrameExtents();if(i.multiply(G),r.copy(Y.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/G.x),i.x=r.x*G.x,Y.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/G.y),i.y=r.y*G.y,Y.mapSize.y=r.y)),Y.map===null||N===!0||W===!0){let ne=this.type!==Wn?{minFilter:Yt,magFilter:Yt}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Sn(i.x,i.y,ne),Y.map.texture.name=ae.name+".shadowMap",Y.camera.updateProjectionMatrix()}s.setRenderTarget(Y.map),s.clear();let ce=Y.getViewportCount();for(let ne=0;ne<ce;ne++){let ve=Y.getViewport(ne);o.set(r.x*ve.x,r.y*ve.y,r.x*ve.z,r.y*ve.w),D.viewport(o),Y.updateMatrices(ae,ne),n=Y.getFrustum(),y(b,T,Y.camera,ae,this.type)}Y.isPointLightShadow!==!0&&this.type===Wn&&x(Y,T),Y.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(w,A,C)};function x(S,b){let T=e.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Sn(i.x,i.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(b,null,T,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(b,null,T,f,v,null)}function _(S,b,T,w){let A=null,C=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)A=C;else if(A=T.isPointLight===!0?c:a,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let D=A.uuid,N=b.uuid,W=l[D];W===void 0&&(W={},l[D]=W);let k=W[N];k===void 0&&(k=A.clone(),W[N]=k,b.addEventListener("dispose",M)),A=k}if(A.visible=b.visible,A.wireframe=b.wireframe,w===Wn?A.side=b.shadowSide!==null?b.shadowSide:b.side:A.side=b.shadowSide!==null?b.shadowSide:u[b.side],A.alphaMap=b.alphaMap,A.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,A.map=b.map,A.clipShadows=b.clipShadows,A.clippingPlanes=b.clippingPlanes,A.clipIntersection=b.clipIntersection,A.displacementMap=b.displacementMap,A.displacementScale=b.displacementScale,A.displacementBias=b.displacementBias,A.wireframeLinewidth=b.wireframeLinewidth,A.linewidth=b.linewidth,T.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=s.properties.get(A);D.light=T}return A}function y(S,b,T,w,A){if(S.visible===!1)return;if(S.layers.test(b.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&A===Wn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let N=e.update(S),W=S.material;if(Array.isArray(W)){let k=N.groups;for(let J=0,ae=k.length;J<ae;J++){let Y=k[J],G=W[Y.materialIndex];if(G&&G.visible){let ce=_(S,G,w,A);S.onBeforeShadow(s,S,b,T,N,ce,Y),s.renderBufferDirect(T,null,N,ce,S,Y),S.onAfterShadow(s,S,b,T,N,ce,Y)}}}else if(W.visible){let k=_(S,W,w,A);S.onBeforeShadow(s,S,b,T,N,k,null),s.renderBufferDirect(T,null,N,k,S,null),S.onAfterShadow(s,S,b,T,N,k,null)}}let D=S.children;for(let N=0,W=D.length;N<W;N++)y(D[N],b,T,w,A)}function M(S){S.target.removeEventListener("dispose",M);for(let T in l){let w=l[T],A=S.target.uuid;A in w&&(w[A].dispose(),delete w[A])}}}var vy={[qa]:Xa,[Ya]:Ja,[Za]:ja,[Gi]:Ka,[Xa]:qa,[Ja]:Ya,[ja]:Za,[Ka]:Gi};function xy(s,e){function t(){let V=!1,Ae=new _t,Ue=null,Ce=new _t(0,0,0,0);return{setMask:function(Ee){Ue!==Ee&&!V&&(s.colorMask(Ee,Ee,Ee,Ee),Ue=Ee)},setLocked:function(Ee){V=Ee},setClear:function(Ee,ye,qe,it,Xe){Xe===!0&&(Ee*=it,ye*=it,qe*=it),Ae.set(Ee,ye,qe,it),Ce.equals(Ae)===!1&&(s.clearColor(Ee,ye,qe,it),Ce.copy(Ae))},reset:function(){V=!1,Ue=null,Ce.set(-1,0,0,0)}}}function n(){let V=!1,Ae=!1,Ue=null,Ce=null,Ee=null;return{setReversed:function(ye){if(Ae!==ye){let qe=e.get("EXT_clip_control");ye?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),Ae=ye;let it=Ee;Ee=null,this.setClear(it)}},getReversed:function(){return Ae},setTest:function(ye){ye?Z(s.DEPTH_TEST):we(s.DEPTH_TEST)},setMask:function(ye){Ue!==ye&&!V&&(s.depthMask(ye),Ue=ye)},setFunc:function(ye){if(Ae&&(ye=vy[ye]),Ce!==ye){switch(ye){case qa:s.depthFunc(s.NEVER);break;case Xa:s.depthFunc(s.ALWAYS);break;case Ya:s.depthFunc(s.LESS);break;case Gi:s.depthFunc(s.LEQUAL);break;case Za:s.depthFunc(s.EQUAL);break;case Ka:s.depthFunc(s.GEQUAL);break;case Ja:s.depthFunc(s.GREATER);break;case ja:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ce=ye}},setLocked:function(ye){V=ye},setClear:function(ye){Ee!==ye&&(Ae&&(ye=1-ye),s.clearDepth(ye),Ee=ye)},reset:function(){V=!1,Ue=null,Ce=null,Ee=null,Ae=!1}}}function i(){let V=!1,Ae=null,Ue=null,Ce=null,Ee=null,ye=null,qe=null,it=null,Xe=null;return{setTest:function(ot){V||(ot?Z(s.STENCIL_TEST):we(s.STENCIL_TEST))},setMask:function(ot){Ae!==ot&&!V&&(s.stencilMask(ot),Ae=ot)},setFunc:function(ot,Rt,Ot){(Ue!==ot||Ce!==Rt||Ee!==Ot)&&(s.stencilFunc(ot,Rt,Ot),Ue=ot,Ce=Rt,Ee=Ot)},setOp:function(ot,Rt,Ot){(ye!==ot||qe!==Rt||it!==Ot)&&(s.stencilOp(ot,Rt,Ot),ye=ot,qe=Rt,it=Ot)},setLocked:function(ot){V=ot},setClear:function(ot){Xe!==ot&&(s.clearStencil(ot),Xe=ot)},reset:function(){V=!1,Ae=null,Ue=null,Ce=null,Ee=null,ye=null,qe=null,it=null,Xe=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,x=null,_=null,y=null,M=null,S=null,b=new Je(0,0,0),T=0,w=!1,A=null,C=null,D=null,N=null,W=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ae=0,Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(Y)[1]),J=ae>=1):Y.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),J=ae>=2);let G=null,ce={},ne=s.getParameter(s.SCISSOR_BOX),ve=s.getParameter(s.VIEWPORT),ue=new _t().fromArray(ne),oe=new _t().fromArray(ve);function me(V,Ae,Ue,Ce){let Ee=new Uint8Array(4),ye=s.createTexture();s.bindTexture(V,ye),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qe=0;qe<Ue;qe++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(Ae,0,s.RGBA,1,1,Ce,0,s.RGBA,s.UNSIGNED_BYTE,Ee):s.texImage2D(Ae+qe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ee);return ye}let q={};q[s.TEXTURE_2D]=me(s.TEXTURE_2D,s.TEXTURE_2D,1),q[s.TEXTURE_CUBE_MAP]=me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[s.TEXTURE_2D_ARRAY]=me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),q[s.TEXTURE_3D]=me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(s.DEPTH_TEST),o.setFunc(Gi),$(!1),ee(zh),Z(s.CULL_FACE),_e(ti);function Z(V){h[V]!==!0&&(s.enable(V),h[V]=!0)}function we(V){h[V]!==!1&&(s.disable(V),h[V]=!1)}function Fe(V,Ae){return u[V]!==Ae?(s.bindFramebuffer(V,Ae),u[V]=Ae,V===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Ae),V===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Ae),!0):!1}function Ne(V,Ae){let Ue=f,Ce=!1;if(V){Ue=d.get(Ae),Ue===void 0&&(Ue=[],d.set(Ae,Ue));let Ee=V.textures;if(Ue.length!==Ee.length||Ue[0]!==s.COLOR_ATTACHMENT0){for(let ye=0,qe=Ee.length;ye<qe;ye++)Ue[ye]=s.COLOR_ATTACHMENT0+ye;Ue.length=Ee.length,Ce=!0}}else Ue[0]!==s.BACK&&(Ue[0]=s.BACK,Ce=!0);Ce&&s.drawBuffers(Ue)}function He(V){return m!==V?(s.useProgram(V),m=V,!0):!1}let We={[yi]:s.FUNC_ADD,[lf]:s.FUNC_SUBTRACT,[hf]:s.FUNC_REVERSE_SUBTRACT};We[uf]=s.MIN,We[ff]=s.MAX;let L={[df]:s.ZERO,[pf]:s.ONE,[mf]:s.SRC_COLOR,[Ro]:s.SRC_ALPHA,[Mf]:s.SRC_ALPHA_SATURATE,[yf]:s.DST_COLOR,[vf]:s.DST_ALPHA,[gf]:s.ONE_MINUS_SRC_COLOR,[Po]:s.ONE_MINUS_SRC_ALPHA,[_f]:s.ONE_MINUS_DST_COLOR,[xf]:s.ONE_MINUS_DST_ALPHA,[bf]:s.CONSTANT_COLOR,[wf]:s.ONE_MINUS_CONSTANT_COLOR,[Sf]:s.CONSTANT_ALPHA,[Af]:s.ONE_MINUS_CONSTANT_ALPHA};function _e(V,Ae,Ue,Ce,Ee,ye,qe,it,Xe,ot){if(V===ti){v===!0&&(we(s.BLEND),v=!1);return}if(v===!1&&(Z(s.BLEND),v=!0),V!==cf){if(V!==g||ot!==w){if((p!==yi||y!==yi)&&(s.blendEquation(s.FUNC_ADD),p=yi,y=yi),ot)switch(V){case Vi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bh:s.blendFunc(s.ONE,s.ONE);break;case kh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Vh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Vi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case kh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}x=null,_=null,M=null,S=null,b.set(0,0,0),T=0,g=V,w=ot}return}Ee=Ee||Ae,ye=ye||Ue,qe=qe||Ce,(Ae!==p||Ee!==y)&&(s.blendEquationSeparate(We[Ae],We[Ee]),p=Ae,y=Ee),(Ue!==x||Ce!==_||ye!==M||qe!==S)&&(s.blendFuncSeparate(L[Ue],L[Ce],L[ye],L[qe]),x=Ue,_=Ce,M=ye,S=qe),(it.equals(b)===!1||Xe!==T)&&(s.blendColor(it.r,it.g,it.b,Xe),b.copy(it),T=Xe),g=V,w=!1}function Me(V,Ae){V.side===qn?we(s.CULL_FACE):Z(s.CULL_FACE);let Ue=V.side===en;Ae&&(Ue=!Ue),$(Ue),V.blending===Vi&&V.transparent===!1?_e(ti):_e(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Ce=V.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),fe(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Z(s.SAMPLE_ALPHA_TO_COVERAGE):we(s.SAMPLE_ALPHA_TO_COVERAGE)}function $(V){A!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),A=V)}function ee(V){V!==rf?(Z(s.CULL_FACE),V!==C&&(V===zh?s.cullFace(s.BACK):V===of?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):we(s.CULL_FACE),C=V}function de(V){V!==D&&(J&&s.lineWidth(V),D=V)}function fe(V,Ae,Ue){V?(Z(s.POLYGON_OFFSET_FILL),(N!==Ae||W!==Ue)&&(s.polygonOffset(Ae,Ue),N=Ae,W=Ue)):we(s.POLYGON_OFFSET_FILL)}function pe(V){V?Z(s.SCISSOR_TEST):we(s.SCISSOR_TEST)}function Re(V){V===void 0&&(V=s.TEXTURE0+k-1),G!==V&&(s.activeTexture(V),G=V)}function De(V,Ae,Ue){Ue===void 0&&(G===null?Ue=s.TEXTURE0+k-1:Ue=G);let Ce=ce[Ue];Ce===void 0&&(Ce={type:void 0,texture:void 0},ce[Ue]=Ce),(Ce.type!==V||Ce.texture!==Ae)&&(G!==Ue&&(s.activeTexture(Ue),G=Ue),s.bindTexture(V,Ae||q[V]),Ce.type=V,Ce.texture=Ae)}function I(){let V=ce[G];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function E(){try{s.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function B(){try{s.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function X(){try{s.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function H(){try{s.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function F(){try{s.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function re(){try{s.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function te(){try{s.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Q(){try{s.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function le(){try{s.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function K(){try{s.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ge(V){ue.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),ue.copy(V))}function Le(V){oe.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),oe.copy(V))}function Se(V,Ae){let Ue=l.get(Ae);Ue===void 0&&(Ue=new WeakMap,l.set(Ae,Ue));let Ce=Ue.get(V);Ce===void 0&&(Ce=s.getUniformBlockIndex(Ae,V.name),Ue.set(V,Ce))}function be(V,Ae){let Ce=l.get(Ae).get(V);c.get(Ae)!==Ce&&(s.uniformBlockBinding(Ae,Ce,V.__bindingPointIndex),c.set(Ae,Ce))}function Oe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},G=null,ce={},u={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,x=null,_=null,y=null,M=null,S=null,b=new Je(0,0,0),T=0,w=!1,A=null,C=null,D=null,N=null,W=null,ue.set(0,0,s.canvas.width,s.canvas.height),oe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:we,bindFramebuffer:Fe,drawBuffers:Ne,useProgram:He,setBlending:_e,setMaterial:Me,setFlipSided:$,setCullFace:ee,setLineWidth:de,setPolygonOffset:fe,setScissorTest:pe,activeTexture:Re,bindTexture:De,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:B,texImage2D:le,texImage3D:K,updateUBOMapping:Se,uniformBlockBinding:be,texStorage2D:te,texStorage3D:Q,texSubImage2D:X,texSubImage3D:H,compressedTexSubImage2D:F,compressedTexSubImage3D:re,scissor:ge,viewport:Le,reset:Oe}}function yy(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ze,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,E){return f?new OffscreenCanvas(I,E):yr("canvas")}function v(I,E,B){let X=1,H=De(I);if((H.width>B||H.height>B)&&(X=B/Math.max(H.width,H.height)),X<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let F=Math.floor(X*H.width),re=Math.floor(X*H.height);u===void 0&&(u=m(F,re));let te=E?m(F,re):u;return te.width=F,te.height=re,te.getContext("2d").drawImage(I,0,0,F,re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+F+"x"+re+")."),te}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){s.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(I,E,B,X,H=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let F=E;if(E===s.RED&&(B===s.FLOAT&&(F=s.R32F),B===s.HALF_FLOAT&&(F=s.R16F),B===s.UNSIGNED_BYTE&&(F=s.R8)),E===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(F=s.R8UI),B===s.UNSIGNED_SHORT&&(F=s.R16UI),B===s.UNSIGNED_INT&&(F=s.R32UI),B===s.BYTE&&(F=s.R8I),B===s.SHORT&&(F=s.R16I),B===s.INT&&(F=s.R32I)),E===s.RG&&(B===s.FLOAT&&(F=s.RG32F),B===s.HALF_FLOAT&&(F=s.RG16F),B===s.UNSIGNED_BYTE&&(F=s.RG8)),E===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(F=s.RG8UI),B===s.UNSIGNED_SHORT&&(F=s.RG16UI),B===s.UNSIGNED_INT&&(F=s.RG32UI),B===s.BYTE&&(F=s.RG8I),B===s.SHORT&&(F=s.RG16I),B===s.INT&&(F=s.RG32I)),E===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(F=s.RGB8UI),B===s.UNSIGNED_SHORT&&(F=s.RGB16UI),B===s.UNSIGNED_INT&&(F=s.RGB32UI),B===s.BYTE&&(F=s.RGB8I),B===s.SHORT&&(F=s.RGB16I),B===s.INT&&(F=s.RGB32I)),E===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(F=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(F=s.RGBA16UI),B===s.UNSIGNED_INT&&(F=s.RGBA32UI),B===s.BYTE&&(F=s.RGBA8I),B===s.SHORT&&(F=s.RGBA16I),B===s.INT&&(F=s.RGBA32I)),E===s.RGB&&(B===s.UNSIGNED_INT_5_9_9_9_REV&&(F=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&(F=s.R11F_G11F_B10F)),E===s.RGBA){let re=H?vr:xt.getTransfer(X);B===s.FLOAT&&(F=s.RGBA32F),B===s.HALF_FLOAT&&(F=s.RGBA16F),B===s.UNSIGNED_BYTE&&(F=re===Et?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(F=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(F=s.RGB5_A1)}return(F===s.R16F||F===s.R32F||F===s.RG16F||F===s.RG32F||F===s.RGBA16F||F===s.RGBA32F)&&e.get("EXT_color_buffer_float"),F}function y(I,E){let B;return I?E===null||E===si||E===zs?B=s.DEPTH24_STENCIL8:E===an?B=s.DEPTH32F_STENCIL8:E===Us&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===si||E===zs?B=s.DEPTH_COMPONENT24:E===an?B=s.DEPTH_COMPONENT32F:E===Us&&(B=s.DEPTH_COMPONENT16),B}function M(I,E){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Yt&&I.minFilter!==Ft?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function S(I){let E=I.target;E.removeEventListener("dispose",S),T(E),E.isVideoTexture&&h.delete(E)}function b(I){let E=I.target;E.removeEventListener("dispose",b),A(E)}function T(I){let E=n.get(I);if(E.__webglInit===void 0)return;let B=I.source,X=d.get(B);if(X){let H=X[E.__cacheKey];H.usedTimes--,H.usedTimes===0&&w(I),Object.keys(X).length===0&&d.delete(B)}n.remove(I)}function w(I){let E=n.get(I);s.deleteTexture(E.__webglTexture);let B=I.source,X=d.get(B);delete X[E.__cacheKey],o.memory.textures--}function A(I){let E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(E.__webglFramebuffer[X]))for(let H=0;H<E.__webglFramebuffer[X].length;H++)s.deleteFramebuffer(E.__webglFramebuffer[X][H]);else s.deleteFramebuffer(E.__webglFramebuffer[X]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[X])}else{if(Array.isArray(E.__webglFramebuffer))for(let X=0;X<E.__webglFramebuffer.length;X++)s.deleteFramebuffer(E.__webglFramebuffer[X]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let X=0;X<E.__webglColorRenderbuffer.length;X++)E.__webglColorRenderbuffer[X]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[X]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let B=I.textures;for(let X=0,H=B.length;X<H;X++){let F=n.get(B[X]);F.__webglTexture&&(s.deleteTexture(F.__webglTexture),o.memory.textures--),n.remove(B[X])}n.remove(I)}let C=0;function D(){C=0}function N(){let I=C;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),C+=1,I}function W(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function k(I,E){let B=n.get(I);if(I.isVideoTexture&&pe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&B.__version!==I.version){let X=I.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(B,I,E);return}}else I.isExternalTexture&&(B.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+E)}function J(I,E){let B=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&B.__version!==I.version){q(B,I,E);return}t.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+E)}function ae(I,E){let B=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&B.__version!==I.version){q(B,I,E);return}t.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+E)}function Y(I,E){let B=n.get(I);if(I.version>0&&B.__version!==I.version){Z(B,I,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+E)}let G={[Hi]:s.REPEAT,[_n]:s.CLAMP_TO_EDGE,[pr]:s.MIRRORED_REPEAT},ce={[Yt]:s.NEAREST,[Gh]:s.NEAREST_MIPMAP_NEAREST,[Ns]:s.NEAREST_MIPMAP_LINEAR,[Ft]:s.LINEAR,[Jr]:s.LINEAR_MIPMAP_NEAREST,[En]:s.LINEAR_MIPMAP_LINEAR},ne={[Gf]:s.NEVER,[Zf]:s.ALWAYS,[Hf]:s.LESS,[Jh]:s.LEQUAL,[Wf]:s.EQUAL,[Yf]:s.GEQUAL,[qf]:s.GREATER,[Xf]:s.NOTEQUAL};function ve(I,E){if(E.type===an&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Ft||E.magFilter===Jr||E.magFilter===Ns||E.magFilter===En||E.minFilter===Ft||E.minFilter===Jr||E.minFilter===Ns||E.minFilter===En)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,G[E.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,G[E.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,G[E.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,ce[E.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,ce[E.minFilter]),E.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,ne[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Yt||E.minFilter!==Ns&&E.minFilter!==En||E.type===an&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ue(I,E){let B=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",S));let X=E.source,H=d.get(X);H===void 0&&(H={},d.set(X,H));let F=W(E);if(F!==I.__cacheKey){H[F]===void 0&&(H[F]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,B=!0),H[F].usedTimes++;let re=H[I.__cacheKey];re!==void 0&&(H[I.__cacheKey].usedTimes--,re.usedTimes===0&&w(E)),I.__cacheKey=F,I.__webglTexture=H[F].texture}return B}function oe(I,E,B){return Math.floor(Math.floor(I/B)/E)}function me(I,E,B,X){let F=I.updateRanges;if(F.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,B,X,E.data);else{F.sort((K,ge)=>K.start-ge.start);let re=0;for(let K=1;K<F.length;K++){let ge=F[re],Le=F[K],Se=ge.start+ge.count,be=oe(Le.start,E.width,4),Oe=oe(ge.start,E.width,4);Le.start<=Se+1&&be===Oe&&oe(Le.start+Le.count-1,E.width,4)===be?ge.count=Math.max(ge.count,Le.start+Le.count-ge.start):(++re,F[re]=Le)}F.length=re+1;let te=s.getParameter(s.UNPACK_ROW_LENGTH),Q=s.getParameter(s.UNPACK_SKIP_PIXELS),le=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let K=0,ge=F.length;K<ge;K++){let Le=F[K],Se=Math.floor(Le.start/4),be=Math.ceil(Le.count/4),Oe=Se%E.width,V=Math.floor(Se/E.width),Ae=be,Ue=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Oe),s.pixelStorei(s.UNPACK_SKIP_ROWS,V),t.texSubImage2D(s.TEXTURE_2D,0,Oe,V,Ae,Ue,B,X,E.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,te),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),s.pixelStorei(s.UNPACK_SKIP_ROWS,le)}}function q(I,E,B){let X=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(X=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(X=s.TEXTURE_3D);let H=ue(I,E),F=E.source;t.bindTexture(X,I.__webglTexture,s.TEXTURE0+B);let re=n.get(F);if(F.version!==re.__version||H===!0){t.activeTexture(s.TEXTURE0+B);let te=xt.getPrimaries(xt.workingColorSpace),Q=E.colorSpace===ri?null:xt.getPrimaries(E.colorSpace),le=E.colorSpace===ri||te===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let K=v(E.image,!1,i.maxTextureSize);K=Re(E,K);let ge=r.convert(E.format,E.colorSpace),Le=r.convert(E.type),Se=_(E.internalFormat,ge,Le,E.colorSpace,E.isVideoTexture);ve(X,E);let be,Oe=E.mipmaps,V=E.isVideoTexture!==!0,Ae=re.__version===void 0||H===!0,Ue=F.dataReady,Ce=M(E,K);if(E.isDepthTexture)Se=y(E.format===Os,E.type),Ae&&(V?t.texStorage2D(s.TEXTURE_2D,1,Se,K.width,K.height):t.texImage2D(s.TEXTURE_2D,0,Se,K.width,K.height,0,ge,Le,null));else if(E.isDataTexture)if(Oe.length>0){V&&Ae&&t.texStorage2D(s.TEXTURE_2D,Ce,Se,Oe[0].width,Oe[0].height);for(let Ee=0,ye=Oe.length;Ee<ye;Ee++)be=Oe[Ee],V?Ue&&t.texSubImage2D(s.TEXTURE_2D,Ee,0,0,be.width,be.height,ge,Le,be.data):t.texImage2D(s.TEXTURE_2D,Ee,Se,be.width,be.height,0,ge,Le,be.data);E.generateMipmaps=!1}else V?(Ae&&t.texStorage2D(s.TEXTURE_2D,Ce,Se,K.width,K.height),Ue&&me(E,K,ge,Le)):t.texImage2D(s.TEXTURE_2D,0,Se,K.width,K.height,0,ge,Le,K.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){V&&Ae&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,Se,Oe[0].width,Oe[0].height,K.depth);for(let Ee=0,ye=Oe.length;Ee<ye;Ee++)if(be=Oe[Ee],E.format!==Qt)if(ge!==null)if(V){if(Ue)if(E.layerUpdates.size>0){let qe=$h(be.width,be.height,E.format,E.type);for(let it of E.layerUpdates){let Xe=be.data.subarray(it*qe/be.data.BYTES_PER_ELEMENT,(it+1)*qe/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,it,be.width,be.height,1,ge,Xe)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,0,be.width,be.height,K.depth,ge,be.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Ee,Se,be.width,be.height,K.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Ue&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,0,be.width,be.height,K.depth,ge,Le,be.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Ee,Se,be.width,be.height,K.depth,0,ge,Le,be.data)}else{V&&Ae&&t.texStorage2D(s.TEXTURE_2D,Ce,Se,Oe[0].width,Oe[0].height);for(let Ee=0,ye=Oe.length;Ee<ye;Ee++)be=Oe[Ee],E.format!==Qt?ge!==null?V?Ue&&t.compressedTexSubImage2D(s.TEXTURE_2D,Ee,0,0,be.width,be.height,ge,be.data):t.compressedTexImage2D(s.TEXTURE_2D,Ee,Se,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Ue&&t.texSubImage2D(s.TEXTURE_2D,Ee,0,0,be.width,be.height,ge,Le,be.data):t.texImage2D(s.TEXTURE_2D,Ee,Se,be.width,be.height,0,ge,Le,be.data)}else if(E.isDataArrayTexture)if(V){if(Ae&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,Se,K.width,K.height,K.depth),Ue)if(E.layerUpdates.size>0){let Ee=$h(K.width,K.height,E.format,E.type);for(let ye of E.layerUpdates){let qe=K.data.subarray(ye*Ee/K.data.BYTES_PER_ELEMENT,(ye+1)*Ee/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ye,K.width,K.height,1,ge,Le,qe)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ge,Le,K.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Se,K.width,K.height,K.depth,0,ge,Le,K.data);else if(E.isData3DTexture)V?(Ae&&t.texStorage3D(s.TEXTURE_3D,Ce,Se,K.width,K.height,K.depth),Ue&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ge,Le,K.data)):t.texImage3D(s.TEXTURE_3D,0,Se,K.width,K.height,K.depth,0,ge,Le,K.data);else if(E.isFramebufferTexture){if(Ae)if(V)t.texStorage2D(s.TEXTURE_2D,Ce,Se,K.width,K.height);else{let Ee=K.width,ye=K.height;for(let qe=0;qe<Ce;qe++)t.texImage2D(s.TEXTURE_2D,qe,Se,Ee,ye,0,ge,Le,null),Ee>>=1,ye>>=1}}else if(Oe.length>0){if(V&&Ae){let Ee=De(Oe[0]);t.texStorage2D(s.TEXTURE_2D,Ce,Se,Ee.width,Ee.height)}for(let Ee=0,ye=Oe.length;Ee<ye;Ee++)be=Oe[Ee],V?Ue&&t.texSubImage2D(s.TEXTURE_2D,Ee,0,0,ge,Le,be):t.texImage2D(s.TEXTURE_2D,Ee,Se,ge,Le,be);E.generateMipmaps=!1}else if(V){if(Ae){let Ee=De(K);t.texStorage2D(s.TEXTURE_2D,Ce,Se,Ee.width,Ee.height)}Ue&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ge,Le,K)}else t.texImage2D(s.TEXTURE_2D,0,Se,ge,Le,K);g(E)&&p(X),re.__version=F.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Z(I,E,B){if(E.image.length!==6)return;let X=ue(I,E),H=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+B);let F=n.get(H);if(H.version!==F.__version||X===!0){t.activeTexture(s.TEXTURE0+B);let re=xt.getPrimaries(xt.workingColorSpace),te=E.colorSpace===ri?null:xt.getPrimaries(E.colorSpace),Q=E.colorSpace===ri||re===te?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let le=E.isCompressedTexture||E.image[0].isCompressedTexture,K=E.image[0]&&E.image[0].isDataTexture,ge=[];for(let ye=0;ye<6;ye++)!le&&!K?ge[ye]=v(E.image[ye],!0,i.maxCubemapSize):ge[ye]=K?E.image[ye].image:E.image[ye],ge[ye]=Re(E,ge[ye]);let Le=ge[0],Se=r.convert(E.format,E.colorSpace),be=r.convert(E.type),Oe=_(E.internalFormat,Se,be,E.colorSpace),V=E.isVideoTexture!==!0,Ae=F.__version===void 0||X===!0,Ue=H.dataReady,Ce=M(E,Le);ve(s.TEXTURE_CUBE_MAP,E);let Ee;if(le){V&&Ae&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,Oe,Le.width,Le.height);for(let ye=0;ye<6;ye++){Ee=ge[ye].mipmaps;for(let qe=0;qe<Ee.length;qe++){let it=Ee[qe];E.format!==Qt?Se!==null?V?Ue&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe,0,0,it.width,it.height,Se,it.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe,Oe,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe,0,0,it.width,it.height,Se,be,it.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe,Oe,it.width,it.height,0,Se,be,it.data)}}}else{if(Ee=E.mipmaps,V&&Ae){Ee.length>0&&Ce++;let ye=De(ge[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,Oe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(K){V?Ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ge[ye].width,ge[ye].height,Se,be,ge[ye].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Oe,ge[ye].width,ge[ye].height,0,Se,be,ge[ye].data);for(let qe=0;qe<Ee.length;qe++){let Xe=Ee[qe].image[ye].image;V?Ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe+1,0,0,Xe.width,Xe.height,Se,be,Xe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe+1,Oe,Xe.width,Xe.height,0,Se,be,Xe.data)}}else{V?Ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Se,be,ge[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Oe,Se,be,ge[ye]);for(let qe=0;qe<Ee.length;qe++){let it=Ee[qe];V?Ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe+1,0,0,Se,be,it.image[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe+1,Oe,Se,be,it.image[ye])}}}g(E)&&p(s.TEXTURE_CUBE_MAP),F.__version=H.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function we(I,E,B,X,H,F){let re=r.convert(B.format,B.colorSpace),te=r.convert(B.type),Q=_(B.internalFormat,re,te,B.colorSpace),le=n.get(E),K=n.get(B);if(K.__renderTarget=E,!le.__hasExternalTextures){let ge=Math.max(1,E.width>>F),Le=Math.max(1,E.height>>F);H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?t.texImage3D(H,F,Q,ge,Le,E.depth,0,re,te,null):t.texImage2D(H,F,Q,ge,Le,0,re,te,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),fe(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,X,H,K.__webglTexture,0,de(E)):(H===s.TEXTURE_2D||H>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,X,H,K.__webglTexture,F),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Fe(I,E,B){if(s.bindRenderbuffer(s.RENDERBUFFER,I),E.depthBuffer){let X=E.depthTexture,H=X&&X.isDepthTexture?X.type:null,F=y(E.stencilBuffer,H),re=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,te=de(E);fe(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,te,F,E.width,E.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,te,F,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,F,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,I)}else{let X=E.textures;for(let H=0;H<X.length;H++){let F=X[H],re=r.convert(F.format,F.colorSpace),te=r.convert(F.type),Q=_(F.internalFormat,re,te,F.colorSpace),le=de(E);B&&fe(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,le,Q,E.width,E.height):fe(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,le,Q,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Q,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ne(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(E.depthTexture);X.__renderTarget=E,(!X.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),k(E.depthTexture,0);let H=X.__webglTexture,F=de(E);if(E.depthTexture.format===ys)fe(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,H,0,F):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,H,0);else if(E.depthTexture.format===Os)fe(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,H,0,F):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,H,0);else throw new Error("Unknown depthTexture format")}function He(I){let E=n.get(I),B=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let X=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),X){let H=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,X.removeEventListener("dispose",H)};X.addEventListener("dispose",H),E.__depthDisposeCallback=H}E.__boundDepthTexture=X}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let X=I.texture.mipmaps;X&&X.length>0?Ne(E.__webglFramebuffer[0],I):Ne(E.__webglFramebuffer,I)}else if(B){E.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[X]),E.__webglDepthbuffer[X]===void 0)E.__webglDepthbuffer[X]=s.createRenderbuffer(),Fe(E.__webglDepthbuffer[X],I,!1);else{let H=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,F=E.__webglDepthbuffer[X];s.bindRenderbuffer(s.RENDERBUFFER,F),s.framebufferRenderbuffer(s.FRAMEBUFFER,H,s.RENDERBUFFER,F)}}else{let X=I.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Fe(E.__webglDepthbuffer,I,!1);else{let H=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,F=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,F),s.framebufferRenderbuffer(s.FRAMEBUFFER,H,s.RENDERBUFFER,F)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function We(I,E,B){let X=n.get(I);E!==void 0&&we(X.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&He(I)}function L(I){let E=I.texture,B=n.get(I),X=n.get(E);I.addEventListener("dispose",b);let H=I.textures,F=I.isWebGLCubeRenderTarget===!0,re=H.length>1;if(re||(X.__webglTexture===void 0&&(X.__webglTexture=s.createTexture()),X.__version=E.version,o.memory.textures++),F){B.__webglFramebuffer=[];for(let te=0;te<6;te++)if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer[te]=[];for(let Q=0;Q<E.mipmaps.length;Q++)B.__webglFramebuffer[te][Q]=s.createFramebuffer()}else B.__webglFramebuffer[te]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer=[];for(let te=0;te<E.mipmaps.length;te++)B.__webglFramebuffer[te]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(re)for(let te=0,Q=H.length;te<Q;te++){let le=n.get(H[te]);le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&fe(I)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let te=0;te<H.length;te++){let Q=H[te];B.__webglColorRenderbuffer[te]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[te]);let le=r.convert(Q.format,Q.colorSpace),K=r.convert(Q.type),ge=_(Q.internalFormat,le,K,Q.colorSpace,I.isXRRenderTarget===!0),Le=de(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Le,ge,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+te,s.RENDERBUFFER,B.__webglColorRenderbuffer[te])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),Fe(B.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(F){t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture),ve(s.TEXTURE_CUBE_MAP,E);for(let te=0;te<6;te++)if(E.mipmaps&&E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)we(B.__webglFramebuffer[te][Q],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+te,Q);else we(B.__webglFramebuffer[te],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);g(E)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(re){for(let te=0,Q=H.length;te<Q;te++){let le=H[te],K=n.get(le),ge=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ge=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ge,K.__webglTexture),ve(ge,le),we(B.__webglFramebuffer,I,le,s.COLOR_ATTACHMENT0+te,ge,0),g(le)&&p(ge)}t.unbindTexture()}else{let te=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(te=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(te,X.__webglTexture),ve(te,E),E.mipmaps&&E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)we(B.__webglFramebuffer[Q],I,E,s.COLOR_ATTACHMENT0,te,Q);else we(B.__webglFramebuffer,I,E,s.COLOR_ATTACHMENT0,te,0);g(E)&&p(te),t.unbindTexture()}I.depthBuffer&&He(I)}function _e(I){let E=I.textures;for(let B=0,X=E.length;B<X;B++){let H=E[B];if(g(H)){let F=x(I),re=n.get(H).__webglTexture;t.bindTexture(F,re),p(F),t.unbindTexture()}}}let Me=[],$=[];function ee(I){if(I.samples>0){if(fe(I)===!1){let E=I.textures,B=I.width,X=I.height,H=s.COLOR_BUFFER_BIT,F=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=n.get(I),te=E.length>1;if(te)for(let le=0;le<E.length;le++)t.bindFramebuffer(s.FRAMEBUFFER,re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer);let Q=I.texture.mipmaps;Q&&Q.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let le=0;le<E.length;le++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(H|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(H|=s.STENCIL_BUFFER_BIT)),te){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,re.__webglColorRenderbuffer[le]);let K=n.get(E[le]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,K,0)}s.blitFramebuffer(0,0,B,X,0,0,B,X,H,s.NEAREST),c===!0&&(Me.length=0,$.length=0,Me.push(s.COLOR_ATTACHMENT0+le),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Me.push(F),$.push(F),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,$)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Me))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),te)for(let le=0;le<E.length;le++){t.bindFramebuffer(s.FRAMEBUFFER,re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,re.__webglColorRenderbuffer[le]);let K=n.get(E[le]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.TEXTURE_2D,K,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let E=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function de(I){return Math.min(i.maxSamples,I.samples)}function fe(I){let E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function pe(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Re(I,E){let B=I.colorSpace,X=I.format,H=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||B!==Wi&&B!==ri&&(xt.getTransfer(B)===Et?(X!==Qt||H!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),E}function De(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=k,this.setTexture2DArray=J,this.setTexture3D=ae,this.setTextureCube=Y,this.rebindTextures=We,this.setupRenderTarget=L,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=we,this.useMultisampledRTT=fe}function y0(s,e){function t(n,i=ri){let r,o=xt.getTransfer(i);if(n===Dn)return s.UNSIGNED_BYTE;if(n===ec)return s.UNSIGNED_SHORT_4_4_4_4;if(n===tc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===qh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Xh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hh)return s.BYTE;if(n===Wh)return s.SHORT;if(n===Us)return s.UNSIGNED_SHORT;if(n===Qa)return s.INT;if(n===si)return s.UNSIGNED_INT;if(n===an)return s.FLOAT;if(n===Fs)return s.HALF_FLOAT;if(n===Yh)return s.ALPHA;if(n===Zh)return s.RGB;if(n===Qt)return s.RGBA;if(n===ys)return s.DEPTH_COMPONENT;if(n===Os)return s.DEPTH_STENCIL;if(n===nc)return s.RED;if(n===jr)return s.RED_INTEGER;if(n===$r)return s.RG;if(n===ic)return s.RG_INTEGER;if(n===sc)return s.RGBA_INTEGER;if(n===Qr||n===eo||n===to||n===no)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rc||n===oc||n===ac||n===cc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lc||n===hc||n===uc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lc||n===hc)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fc||n===dc||n===pc||n===mc||n===gc||n===vc||n===xc||n===yc||n===_c||n===Mc||n===bc||n===wc||n===Sc||n===Ac)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_c)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ac)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ec||n===Tc||n===Cc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ec)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rc||n===Pc||n===Ic||n===Dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ic)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var _y=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,My=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,vd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Cr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:_y,fragmentShader:My,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new Is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xd=class extends wn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,v=typeof XRWebGLBinding<"u",g=new vd,p={},x=t.getContextAttributes(),_=null,y=null,M=[],S=[],b=new ze,T=null,w=new Ut;w.viewport=new _t;let A=new Ut;A.viewport=new _t;let C=[w,A],D=new ka,N=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Z=M[q];return Z===void 0&&(Z=new As,M[q]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(q){let Z=M[q];return Z===void 0&&(Z=new As,M[q]=Z),Z.getGripSpace()},this.getHand=function(q){let Z=M[q];return Z===void 0&&(Z=new As,M[q]=Z),Z.getHandSpace()};function k(q){let Z=S.indexOf(q.inputSource);if(Z===-1)return;let we=M[Z];we!==void 0&&(we.update(q.inputSource,q.frame,l||o),we.dispatchEvent({type:q.type,data:q.inputSource}))}function J(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",J),i.removeEventListener("inputsourceschange",ae);for(let q=0;q<M.length;q++){let Z=S[q];Z!==null&&(S[q]=null,M[q].disconnect(Z))}N=null,W=null,g.reset();for(let q in p)delete p[q];e.setRenderTarget(_),f=null,d=null,u=null,i=null,y=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",J),i.addEventListener("inputsourceschange",ae),x.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Fe=null,Ne=null;x.depth&&(Ne=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=x.stencil?Os:ys,Fe=x.stencil?zs:si);let He={colorFormat:t.RGBA8,depthFormat:Ne,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(He),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Sn(d.textureWidth,d.textureHeight,{format:Qt,type:Dn,depthTexture:new Tr(d.textureWidth,d.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let we={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,we),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Sn(f.framebufferWidth,f.framebufferHeight,{format:Qt,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),me.setContext(i),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ae(q){for(let Z=0;Z<q.removed.length;Z++){let we=q.removed[Z],Fe=S.indexOf(we);Fe>=0&&(S[Fe]=null,M[Fe].disconnect(we))}for(let Z=0;Z<q.added.length;Z++){let we=q.added[Z],Fe=S.indexOf(we);if(Fe===-1){for(let He=0;He<M.length;He++)if(He>=S.length){S.push(we),Fe=He;break}else if(S[He]===null){S[He]=we,Fe=He;break}if(Fe===-1)break}let Ne=M[Fe];Ne&&Ne.connect(we)}}let Y=new z,G=new z;function ce(q,Z,we){Y.setFromMatrixPosition(Z.matrixWorld),G.setFromMatrixPosition(we.matrixWorld);let Fe=Y.distanceTo(G),Ne=Z.projectionMatrix.elements,He=we.projectionMatrix.elements,We=Ne[14]/(Ne[10]-1),L=Ne[14]/(Ne[10]+1),_e=(Ne[9]+1)/Ne[5],Me=(Ne[9]-1)/Ne[5],$=(Ne[8]-1)/Ne[0],ee=(He[8]+1)/He[0],de=We*$,fe=We*ee,pe=Fe/(-$+ee),Re=pe*-$;if(Z.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Re),q.translateZ(pe),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ne[10]===-1)q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let De=We+pe,I=L+pe,E=de-Re,B=fe+(Fe-Re),X=_e*L/I*De,H=Me*L/I*De;q.projectionMatrix.makePerspective(E,B,X,H,De,I),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ne(q,Z){Z===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Z.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let Z=q.near,we=q.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(we=g.depthFar)),D.near=A.near=w.near=Z,D.far=A.far=w.far=we,(N!==D.near||W!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),N=D.near,W=D.far),D.layers.mask=q.layers.mask|6,w.layers.mask=D.layers.mask&3,A.layers.mask=D.layers.mask&5;let Fe=q.parent,Ne=D.cameras;ne(D,Fe);for(let He=0;He<Ne.length;He++)ne(Ne[He],Fe);Ne.length===2?ce(D,w,A):D.projectionMatrix.copy(w.projectionMatrix),ve(q,D,Fe)};function ve(q,Z,we){we===null?q.matrix.copy(Z.matrixWorld):(q.matrix.copy(we.matrixWorld),q.matrix.invert(),q.matrix.multiply(Z.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ms*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(q){return p[q]};let ue=null;function oe(q,Z){if(h=Z.getViewerPose(l||o),m=Z,h!==null){let we=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Fe=!1;we.length!==D.cameras.length&&(D.cameras.length=0,Fe=!0);for(let L=0;L<we.length;L++){let _e=we[L],Me=null;if(f!==null)Me=f.getViewport(_e);else{let ee=u.getViewSubImage(d,_e);Me=ee.viewport,L===0&&(e.setRenderTargetTextures(y,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(y))}let $=C[L];$===void 0&&($=new Ut,$.layers.enable(L),$.viewport=new _t,C[L]=$),$.matrix.fromArray(_e.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(_e.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Me.x,Me.y,Me.width,Me.height),L===0&&(D.matrix.copy($.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Fe===!0&&D.cameras.push($)}let Ne=i.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let L=u.getDepthInformation(we[0]);L&&L.isValid&&L.texture&&g.init(L,i.renderState)}if(Ne&&Ne.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let L=0;L<we.length;L++){let _e=we[L].camera;if(_e){let Me=p[_e];Me||(Me=new Cr,p[_e]=Me);let $=u.getCameraImage(_e);Me.sourceTexture=$}}}}for(let we=0;we<M.length;we++){let Fe=S[we],Ne=M[we];Fe!==null&&Ne!==void 0&&Ne.update(Fe,Z,l||o)}ue&&ue(q,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),m=null}let me=new p0;me.setAnimationLoop(oe),this.setAnimationLoop=function(q){ue=q},this.dispose=function(){}}},Vs=new dn,by=new at;function wy(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,$f(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,x,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,x,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===en&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===en&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=e.get(p),_=x.envMap,y=x.envMapRotation;_&&(g.envMap.value=_,Vs.copy(y),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),g.envMapRotation.value.setFromMatrix4(by.makeRotationFromEuler(Vs)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Sy(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,_){let y=_.program;n.uniformBlockBinding(x,y)}function l(x,_){let y=i[x.id];y===void 0&&(m(x),y=h(x),i[x.id]=y,x.addEventListener("dispose",g));let M=_.program;n.updateUBOMapping(x,M);let S=e.render.frame;r[x.id]!==S&&(d(x),r[x.id]=S)}function h(x){let _=u();x.__bindingPointIndex=_;let y=s.createBuffer(),M=x.__size,S=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,M,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,y),y}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let _=i[x.id],y=x.uniforms,M=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let S=0,b=y.length;S<b;S++){let T=Array.isArray(y[S])?y[S]:[y[S]];for(let w=0,A=T.length;w<A;w++){let C=T[w];if(f(C,S,w,M)===!0){let D=C.__offset,N=Array.isArray(C.value)?C.value:[C.value],W=0;for(let k=0;k<N.length;k++){let J=N[k],ae=v(J);typeof J=="number"||typeof J=="boolean"?(C.__data[0]=J,s.bufferSubData(s.UNIFORM_BUFFER,D+W,C.__data)):J.isMatrix3?(C.__data[0]=J.elements[0],C.__data[1]=J.elements[1],C.__data[2]=J.elements[2],C.__data[3]=0,C.__data[4]=J.elements[3],C.__data[5]=J.elements[4],C.__data[6]=J.elements[5],C.__data[7]=0,C.__data[8]=J.elements[6],C.__data[9]=J.elements[7],C.__data[10]=J.elements[8],C.__data[11]=0):(J.toArray(C.__data,W),W+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(x,_,y,M){let S=x.value,b=_+"_"+y;if(M[b]===void 0)return typeof S=="number"||typeof S=="boolean"?M[b]=S:M[b]=S.clone(),!0;{let T=M[b];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return M[b]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function m(x){let _=x.uniforms,y=0,M=16;for(let b=0,T=_.length;b<T;b++){let w=Array.isArray(_[b])?_[b]:[_[b]];for(let A=0,C=w.length;A<C;A++){let D=w[A],N=Array.isArray(D.value)?D.value:[D.value];for(let W=0,k=N.length;W<k;W++){let J=N[W],ae=v(J),Y=y%M,G=Y%ae.boundary,ce=Y+G;y+=G,ce!==0&&M-ce<ae.storage&&(y+=M-ce),D.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=ae.storage}}}let S=y%M;return S>0&&(y+=M-S),x.__size=y,x.__cache={},this}function v(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function g(x){let _=x.target;_.removeEventListener("dispose",g);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(let x in i)s.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Fc=class{constructor(e={}){let{canvas:t=jf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=rn;let S=0,b=0,T=null,w=-1,A=null,C=new _t,D=new _t,N=null,W=new Je(0),k=0,J=t.width,ae=t.height,Y=1,G=null,ce=null,ne=new _t(0,0,J,ae),ve=new _t(0,0,J,ae),ue=!1,oe=new wi,me=!1,q=!1,Z=new at,we=new z,Fe=new _t,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function We(){return T===null?Y:1}let L=n;function _e(R,j){return t.getContext(R,j)}try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),L===null){let j="webgl2";if(L=_e(j,R),L===null)throw _e(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Me,$,ee,de,fe,pe,Re,De,I,E,B,X,H,F,re,te,Q,le,K,ge,Le,Se,be,Oe;function V(){Me=new H2(L),Me.init(),Se=new y0(L,Me),$=new F2(L,Me,e,Se),ee=new xy(L,Me),$.reversedDepthBuffer&&d&&ee.buffers.depth.setReversed(!0),de=new X2(L),fe=new ry,pe=new yy(L,Me,ee,fe,$,Se,de),Re=new O2(y),De=new G2(y),I=new $g(L),be=new N2(L,I),E=new W2(L,I,de,be),B=new Z2(L,E,I,de),K=new Y2(L,$,pe),te=new z2(fe),X=new sy(y,Re,De,Me,$,be,te),H=new wy(y,fe),F=new ay,re=new dy(Me),le=new L2(y,Re,De,ee,B,f,c),Q=new gy(y,B,$),Oe=new Sy(L,de,$,ee),ge=new U2(L,Me,de),Le=new q2(L,Me,de),de.programs=X.programs,y.capabilities=$,y.extensions=Me,y.properties=fe,y.renderLists=F,y.shadowMap=Q,y.state=ee,y.info=de}V();let Ae=new xd(y,L);this.xr=Ae,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let R=Me.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Me.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(R){R!==void 0&&(Y=R,this.setSize(J,ae,!1))},this.getSize=function(R){return R.set(J,ae)},this.setSize=function(R,j,se=!0){if(Ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=R,ae=j,t.width=Math.floor(R*Y),t.height=Math.floor(j*Y),se===!0&&(t.style.width=R+"px",t.style.height=j+"px"),this.setViewport(0,0,R,j)},this.getDrawingBufferSize=function(R){return R.set(J*Y,ae*Y).floor()},this.setDrawingBufferSize=function(R,j,se){J=R,ae=j,Y=se,t.width=Math.floor(R*se),t.height=Math.floor(j*se),this.setViewport(0,0,R,j)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(ne)},this.setViewport=function(R,j,se,P){R.isVector4?ne.set(R.x,R.y,R.z,R.w):ne.set(R,j,se,P),ee.viewport(C.copy(ne).multiplyScalar(Y).round())},this.getScissor=function(R){return R.copy(ve)},this.setScissor=function(R,j,se,P){R.isVector4?ve.set(R.x,R.y,R.z,R.w):ve.set(R,j,se,P),ee.scissor(D.copy(ve).multiplyScalar(Y).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(R){ee.setScissorTest(ue=R)},this.setOpaqueSort=function(R){G=R},this.setTransparentSort=function(R){ce=R},this.getClearColor=function(R){return R.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor(...arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha(...arguments)},this.clear=function(R=!0,j=!0,se=!0){let P=0;if(R){let O=!1;if(T!==null){let he=T.texture.format;O=he===sc||he===ic||he===jr}if(O){let he=T.texture.type,Be=he===Dn||he===si||he===Us||he===zs||he===ec||he===tc,ke=le.getClearColor(),Ge=le.getClearAlpha(),je=ke.r,tt=ke.g,Qe=ke.b;Be?(m[0]=je,m[1]=tt,m[2]=Qe,m[3]=Ge,L.clearBufferuiv(L.COLOR,0,m)):(v[0]=je,v[1]=tt,v[2]=Qe,v[3]=Ge,L.clearBufferiv(L.COLOR,0,v))}else P|=L.COLOR_BUFFER_BIT}j&&(P|=L.DEPTH_BUFFER_BIT),se&&(P|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(P)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),le.dispose(),F.dispose(),re.dispose(),fe.dispose(),Re.dispose(),De.dispose(),B.dispose(),be.dispose(),Oe.dispose(),X.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",Ot),Ae.removeEventListener("sessionend",Yn),U.stop()};function Ue(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=de.autoReset,j=Q.enabled,se=Q.autoUpdate,P=Q.needsUpdate,O=Q.type;V(),de.autoReset=R,Q.enabled=j,Q.autoUpdate=se,Q.needsUpdate=P,Q.type=O}function Ee(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ye(R){let j=R.target;j.removeEventListener("dispose",ye),qe(j)}function qe(R){it(R),fe.remove(R)}function it(R){let j=fe.get(R).programs;j!==void 0&&(j.forEach(function(se){X.releaseProgram(se)}),R.isShaderMaterial&&X.releaseShaderCache(R))}this.renderBufferDirect=function(R,j,se,P,O,he){j===null&&(j=Ne);let Be=O.isMesh&&O.matrixWorld.determinant()<0,ke=$e(R,j,se,P,O);ee.setMaterial(P,Be);let Ge=se.index,je=1;if(P.wireframe===!0){if(Ge=E.getWireframeAttribute(se),Ge===void 0)return;je=2}let tt=se.drawRange,Qe=se.attributes.position,ct=tt.start*je,Mt=(tt.start+tt.count)*je;he!==null&&(ct=Math.max(ct,he.start*je),Mt=Math.min(Mt,(he.start+he.count)*je)),Ge!==null?(ct=Math.max(ct,0),Mt=Math.min(Mt,Ge.count)):Qe!=null&&(ct=Math.max(ct,0),Mt=Math.min(Mt,Qe.count));let Tt=Mt-ct;if(Tt<0||Tt===1/0)return;be.setup(O,P,ke,se,Ge);let Ct,ut=ge;if(Ge!==null&&(Ct=I.get(Ge),ut=Le,ut.setIndex(Ct)),O.isMesh)P.wireframe===!0?(ee.setLineWidth(P.wireframeLinewidth*We()),ut.setMode(L.LINES)):ut.setMode(L.TRIANGLES);else if(O.isLine){let rt=P.linewidth;rt===void 0&&(rt=1),ee.setLineWidth(rt*We()),O.isLineSegments?ut.setMode(L.LINES):O.isLineLoop?ut.setMode(L.LINE_LOOP):ut.setMode(L.LINE_STRIP)}else O.isPoints?ut.setMode(L.POINTS):O.isSprite&&ut.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)_r("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Me.get("WEBGL_multi_draw"))ut.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let rt=O._multiDrawStarts,bt=O._multiDrawCounts,yt=O._multiDrawCount,gn=Ge?I.get(Ge).bytesPerElement:1,Ws=fe.get(P).currentProgram.getUniforms();for(let vn=0;vn<yt;vn++)Ws.setValue(L,"_gl_DrawID",vn),ut.render(rt[vn]/gn,bt[vn])}else if(O.isInstancedMesh)ut.renderInstances(ct,Tt,O.count);else if(se.isInstancedBufferGeometry){let rt=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,bt=Math.min(se.instanceCount,rt);ut.renderInstances(ct,Tt,bt)}else ut.render(ct,Tt)};function Xe(R,j,se){R.transparent===!0&&R.side===qn&&R.forceSinglePass===!1?(R.side=en,R.needsUpdate=!0,Ve(R,j,se),R.side=$n,R.needsUpdate=!0,Ve(R,j,se),R.side=qn):Ve(R,j,se)}this.compile=function(R,j,se=null){se===null&&(se=R),p=re.get(se),p.init(j),_.push(p),se.traverseVisible(function(O){O.isLight&&O.layers.test(j.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),R!==se&&R.traverseVisible(function(O){O.isLight&&O.layers.test(j.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let P=new Set;return R.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let he=O.material;if(he)if(Array.isArray(he))for(let Be=0;Be<he.length;Be++){let ke=he[Be];Xe(ke,se,O),P.add(ke)}else Xe(he,se,O),P.add(he)}),p=_.pop(),P},this.compileAsync=function(R,j,se=null){let P=this.compile(R,j,se);return new Promise(O=>{function he(){if(P.forEach(function(Be){fe.get(Be).currentProgram.isReady()&&P.delete(Be)}),P.size===0){O(R);return}setTimeout(he,10)}Me.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let ot=null;function Rt(R){ot&&ot(R)}function Ot(){U.stop()}function Yn(){U.start()}let U=new p0;U.setAnimationLoop(Rt),typeof self<"u"&&U.setContext(self),this.setAnimationLoop=function(R){ot=R,Ae.setAnimationLoop(R),R===null?U.stop():U.start()},Ae.addEventListener("sessionstart",Ot),Ae.addEventListener("sessionend",Yn),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(j),j=Ae.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,j,T),p=re.get(R,_.length),p.init(j),_.push(p),Z.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),oe.setFromProjectionMatrix(Z,fn,j.reversedDepth),q=this.localClippingEnabled,me=te.init(this.clippingPlanes,q),g=F.get(R,x.length),g.init(),x.push(g),Ae.enabled===!0&&Ae.isPresenting===!0){let he=y.xr.getDepthSensingMesh();he!==null&&ie(he,j,-1/0,y.sortObjects)}ie(R,j,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(G,ce),He=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,He&&le.addToRenderList(g,R),this.info.render.frame++,me===!0&&te.beginShadows();let se=p.state.shadowsArray;Q.render(se,R,j),me===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();let P=g.opaque,O=g.transmissive;if(p.setupLights(),j.isArrayCamera){let he=j.cameras;if(O.length>0)for(let Be=0,ke=he.length;Be<ke;Be++){let Ge=he[Be];Te(P,O,R,Ge)}He&&le.render(R);for(let Be=0,ke=he.length;Be<ke;Be++){let Ge=he[Be];xe(g,R,Ge,Ge.viewport)}}else O.length>0&&Te(P,O,R,j),He&&le.render(R),xe(g,R,j);T!==null&&b===0&&(pe.updateMultisampleRenderTarget(T),pe.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(y,R,j),be.resetDefaultState(),w=-1,A=null,_.pop(),_.length>0?(p=_[_.length-1],me===!0&&te.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function ie(R,j,se,P){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)se=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||oe.intersectsSprite(R)){P&&Fe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Z);let Be=B.update(R),ke=R.material;ke.visible&&g.push(R,Be,ke,se,Fe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||oe.intersectsObject(R))){let Be=B.update(R),ke=R.material;if(P&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Fe.copy(R.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),Fe.copy(Be.boundingSphere.center)),Fe.applyMatrix4(R.matrixWorld).applyMatrix4(Z)),Array.isArray(ke)){let Ge=Be.groups;for(let je=0,tt=Ge.length;je<tt;je++){let Qe=Ge[je],ct=ke[Qe.materialIndex];ct&&ct.visible&&g.push(R,Be,ct,se,Fe.z,Qe)}}else ke.visible&&g.push(R,Be,ke,se,Fe.z,null)}}let he=R.children;for(let Be=0,ke=he.length;Be<ke;Be++)ie(he[Be],j,se,P)}function xe(R,j,se,P){let O=R.opaque,he=R.transmissive,Be=R.transparent;p.setupLightsView(se),me===!0&&te.setGlobalState(y.clippingPlanes,se),P&&ee.viewport(C.copy(P)),O.length>0&&Pe(O,j,se),he.length>0&&Pe(he,j,se),Be.length>0&&Pe(Be,j,se),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function Te(R,j,se,P){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[P.id]===void 0&&(p.state.transmissionRenderTarget[P.id]=new Sn(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?Fs:Dn,minFilter:En,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));let he=p.state.transmissionRenderTarget[P.id],Be=P.viewport||C;he.setSize(Be.z*y.transmissionResolutionScale,Be.w*y.transmissionResolutionScale);let ke=y.getRenderTarget(),Ge=y.getActiveCubeFace(),je=y.getActiveMipmapLevel();y.setRenderTarget(he),y.getClearColor(W),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),He&&le.render(se);let tt=y.toneMapping;y.toneMapping=ni;let Qe=P.viewport;if(P.viewport!==void 0&&(P.viewport=void 0),p.setupLightsView(P),me===!0&&te.setGlobalState(y.clippingPlanes,P),Pe(R,se,P),pe.updateMultisampleRenderTarget(he),pe.updateRenderTargetMipmap(he),Me.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let Mt=0,Tt=j.length;Mt<Tt;Mt++){let Ct=j[Mt],ut=Ct.object,rt=Ct.geometry,bt=Ct.material,yt=Ct.group;if(bt.side===qn&&ut.layers.test(P.layers)){let gn=bt.side;bt.side=en,bt.needsUpdate=!0,Ie(ut,se,P,rt,bt,yt),bt.side=gn,bt.needsUpdate=!0,ct=!0}}ct===!0&&(pe.updateMultisampleRenderTarget(he),pe.updateRenderTargetMipmap(he))}y.setRenderTarget(ke,Ge,je),y.setClearColor(W,k),Qe!==void 0&&(P.viewport=Qe),y.toneMapping=tt}function Pe(R,j,se){let P=j.isScene===!0?j.overrideMaterial:null;for(let O=0,he=R.length;O<he;O++){let Be=R[O],ke=Be.object,Ge=Be.geometry,je=Be.group,tt=Be.material;tt.allowOverride===!0&&P!==null&&(tt=P),ke.layers.test(se.layers)&&Ie(ke,j,se,Ge,tt,je)}}function Ie(R,j,se,P,O,he){R.onBeforeRender(y,j,se,P,O,he),R.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),O.onBeforeRender(y,j,se,P,R,he),O.transparent===!0&&O.side===qn&&O.forceSinglePass===!1?(O.side=en,O.needsUpdate=!0,y.renderBufferDirect(se,j,P,O,R,he),O.side=$n,O.needsUpdate=!0,y.renderBufferDirect(se,j,P,O,R,he),O.side=qn):y.renderBufferDirect(se,j,P,O,R,he),R.onAfterRender(y,j,se,P,O,he)}function Ve(R,j,se){j.isScene!==!0&&(j=Ne);let P=fe.get(R),O=p.state.lights,he=p.state.shadowsArray,Be=O.state.version,ke=X.getParameters(R,O.state,he,j,se),Ge=X.getProgramCacheKey(ke),je=P.programs;P.environment=R.isMeshStandardMaterial?j.environment:null,P.fog=j.fog,P.envMap=(R.isMeshStandardMaterial?De:Re).get(R.envMap||P.environment),P.envMapRotation=P.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,je===void 0&&(R.addEventListener("dispose",ye),je=new Map,P.programs=je);let tt=je.get(Ge);if(tt!==void 0){if(P.currentProgram===tt&&P.lightsStateVersion===Be)return st(R,ke),tt}else ke.uniforms=X.getUniforms(R),R.onBeforeCompile(ke,y),tt=X.acquireProgram(ke,Ge),je.set(Ge,tt),P.uniforms=ke.uniforms;let Qe=P.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Qe.clippingPlanes=te.uniform),st(R,ke),P.needsLights=Ke(R),P.lightsStateVersion=Be,P.needsLights&&(Qe.ambientLightColor.value=O.state.ambient,Qe.lightProbe.value=O.state.probe,Qe.directionalLights.value=O.state.directional,Qe.directionalLightShadows.value=O.state.directionalShadow,Qe.spotLights.value=O.state.spot,Qe.spotLightShadows.value=O.state.spotShadow,Qe.rectAreaLights.value=O.state.rectArea,Qe.ltc_1.value=O.state.rectAreaLTC1,Qe.ltc_2.value=O.state.rectAreaLTC2,Qe.pointLights.value=O.state.point,Qe.pointLightShadows.value=O.state.pointShadow,Qe.hemisphereLights.value=O.state.hemi,Qe.directionalShadowMap.value=O.state.directionalShadowMap,Qe.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Qe.spotShadowMap.value=O.state.spotShadowMap,Qe.spotLightMatrix.value=O.state.spotLightMatrix,Qe.spotLightMap.value=O.state.spotLightMap,Qe.pointShadowMap.value=O.state.pointShadowMap,Qe.pointShadowMatrix.value=O.state.pointShadowMatrix),P.currentProgram=tt,P.uniformsList=null,tt}function Ye(R){if(R.uniformsList===null){let j=R.currentProgram.getUniforms();R.uniformsList=ro.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function st(R,j){let se=fe.get(R);se.outputColorSpace=j.outputColorSpace,se.batching=j.batching,se.batchingColor=j.batchingColor,se.instancing=j.instancing,se.instancingColor=j.instancingColor,se.instancingMorph=j.instancingMorph,se.skinning=j.skinning,se.morphTargets=j.morphTargets,se.morphNormals=j.morphNormals,se.morphColors=j.morphColors,se.morphTargetsCount=j.morphTargetsCount,se.numClippingPlanes=j.numClippingPlanes,se.numIntersection=j.numClipIntersection,se.vertexAlphas=j.vertexAlphas,se.vertexTangents=j.vertexTangents,se.toneMapping=j.toneMapping}function $e(R,j,se,P,O){j.isScene!==!0&&(j=Ne),pe.resetTextureUnits();let he=j.fog,Be=P.isMeshStandardMaterial?j.environment:null,ke=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Wi,Ge=(P.isMeshStandardMaterial?De:Re).get(P.envMap||Be),je=P.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,tt=!!se.attributes.tangent&&(!!P.normalMap||P.anisotropy>0),Qe=!!se.morphAttributes.position,ct=!!se.morphAttributes.normal,Mt=!!se.morphAttributes.color,Tt=ni;P.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Tt=y.toneMapping);let Ct=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,ut=Ct!==void 0?Ct.length:0,rt=fe.get(P),bt=p.state.lights;if(me===!0&&(q===!0||R!==A)){let nn=R===A&&P.id===w;te.setState(P,R,nn)}let yt=!1;P.version===rt.__version?(rt.needsLights&&rt.lightsStateVersion!==bt.state.version||rt.outputColorSpace!==ke||O.isBatchedMesh&&rt.batching===!1||!O.isBatchedMesh&&rt.batching===!0||O.isBatchedMesh&&rt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&rt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&rt.instancing===!1||!O.isInstancedMesh&&rt.instancing===!0||O.isSkinnedMesh&&rt.skinning===!1||!O.isSkinnedMesh&&rt.skinning===!0||O.isInstancedMesh&&rt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&rt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&rt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&rt.instancingMorph===!1&&O.morphTexture!==null||rt.envMap!==Ge||P.fog===!0&&rt.fog!==he||rt.numClippingPlanes!==void 0&&(rt.numClippingPlanes!==te.numPlanes||rt.numIntersection!==te.numIntersection)||rt.vertexAlphas!==je||rt.vertexTangents!==tt||rt.morphTargets!==Qe||rt.morphNormals!==ct||rt.morphColors!==Mt||rt.toneMapping!==Tt||rt.morphTargetsCount!==ut)&&(yt=!0):(yt=!0,rt.__version=P.version);let gn=rt.currentProgram;yt===!0&&(gn=Ve(P,j,O));let Ws=!1,vn=!1,lo=!1,Pt=gn.getUniforms(),Tn=rt.uniforms;if(ee.useProgram(gn.program)&&(Ws=!0,vn=!0,lo=!0),P.id!==w&&(w=P.id,vn=!0),Ws||A!==R){ee.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Pt.setValue(L,"projectionMatrix",R.projectionMatrix),Pt.setValue(L,"viewMatrix",R.matrixWorldInverse);let ln=Pt.map.cameraPosition;ln!==void 0&&ln.setValue(L,we.setFromMatrixPosition(R.matrixWorld)),$.logarithmicDepthBuffer&&Pt.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(P.isMeshPhongMaterial||P.isMeshToonMaterial||P.isMeshLambertMaterial||P.isMeshBasicMaterial||P.isMeshStandardMaterial||P.isShaderMaterial)&&Pt.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),A!==R&&(A=R,vn=!0,lo=!0)}if(O.isSkinnedMesh){Pt.setOptional(L,O,"bindMatrix"),Pt.setOptional(L,O,"bindMatrixInverse");let nn=O.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Pt.setValue(L,"boneTexture",nn.boneTexture,pe))}O.isBatchedMesh&&(Pt.setOptional(L,O,"batchingTexture"),Pt.setValue(L,"batchingTexture",O._matricesTexture,pe),Pt.setOptional(L,O,"batchingIdTexture"),Pt.setValue(L,"batchingIdTexture",O._indirectTexture,pe),Pt.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&Pt.setValue(L,"batchingColorTexture",O._colorsTexture,pe));let Cn=se.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&K.update(O,se,gn),(vn||rt.receiveShadow!==O.receiveShadow)&&(rt.receiveShadow=O.receiveShadow,Pt.setValue(L,"receiveShadow",O.receiveShadow)),P.isMeshGouraudMaterial&&P.envMap!==null&&(Tn.envMap.value=Ge,Tn.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),P.isMeshStandardMaterial&&P.envMap===null&&j.environment!==null&&(Tn.envMapIntensity.value=j.environmentIntensity),vn&&(Pt.setValue(L,"toneMappingExposure",y.toneMappingExposure),rt.needsLights&&et(Tn,lo),he&&P.fog===!0&&H.refreshFogUniforms(Tn,he),H.refreshMaterialUniforms(Tn,P,Y,ae,p.state.transmissionRenderTarget[R.id]),ro.upload(L,Ye(rt),Tn,pe)),P.isShaderMaterial&&P.uniformsNeedUpdate===!0&&(ro.upload(L,Ye(rt),Tn,pe),P.uniformsNeedUpdate=!1),P.isSpriteMaterial&&Pt.setValue(L,"center",O.center),Pt.setValue(L,"modelViewMatrix",O.modelViewMatrix),Pt.setValue(L,"normalMatrix",O.normalMatrix),Pt.setValue(L,"modelMatrix",O.matrixWorld),P.isShaderMaterial||P.isRawShaderMaterial){let nn=P.uniformsGroups;for(let ln=0,iu=nn.length;ln<iu;ln++){let ns=nn[ln];Oe.update(ns,gn),Oe.bind(ns,gn)}}return gn}function et(R,j){R.ambientLightColor.needsUpdate=j,R.lightProbe.needsUpdate=j,R.directionalLights.needsUpdate=j,R.directionalLightShadows.needsUpdate=j,R.pointLights.needsUpdate=j,R.pointLightShadows.needsUpdate=j,R.spotLights.needsUpdate=j,R.spotLightShadows.needsUpdate=j,R.rectAreaLights.needsUpdate=j,R.hemisphereLights.needsUpdate=j}function Ke(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,j,se){let P=fe.get(R);P.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,P.__autoAllocateDepthBuffer===!1&&(P.__useRenderToTexture=!1),fe.get(R.texture).__webglTexture=j,fe.get(R.depthTexture).__webglTexture=P.__autoAllocateDepthBuffer?void 0:se,P.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,j){let se=fe.get(R);se.__webglFramebuffer=j,se.__useDefaultFramebuffer=j===void 0};let ft=L.createFramebuffer();this.setRenderTarget=function(R,j=0,se=0){T=R,S=j,b=se;let P=!0,O=null,he=!1,Be=!1;if(R){let Ge=fe.get(R);if(Ge.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(L.FRAMEBUFFER,null),P=!1;else if(Ge.__webglFramebuffer===void 0)pe.setupRenderTarget(R);else if(Ge.__hasExternalTextures)pe.rebindTextures(R,fe.get(R.texture).__webglTexture,fe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Qe=R.depthTexture;if(Ge.__boundDepthTexture!==Qe){if(Qe!==null&&fe.has(Qe)&&(R.width!==Qe.image.width||R.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(R)}}let je=R.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Be=!0);let tt=fe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(tt[j])?O=tt[j][se]:O=tt[j],he=!0):R.samples>0&&pe.useMultisampledRTT(R)===!1?O=fe.get(R).__webglMultisampledFramebuffer:Array.isArray(tt)?O=tt[se]:O=tt,C.copy(R.viewport),D.copy(R.scissor),N=R.scissorTest}else C.copy(ne).multiplyScalar(Y).floor(),D.copy(ve).multiplyScalar(Y).floor(),N=ue;if(se!==0&&(O=ft),ee.bindFramebuffer(L.FRAMEBUFFER,O)&&P&&ee.drawBuffers(R,O),ee.viewport(C),ee.scissor(D),ee.setScissorTest(N),he){let Ge=fe.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ge.__webglTexture,se)}else if(Be){let Ge=j;for(let je=0;je<R.textures.length;je++){let tt=fe.get(R.textures[je]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+je,tt.__webglTexture,se,Ge)}}else if(R!==null&&se!==0){let Ge=fe.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ge.__webglTexture,se)}w=-1},this.readRenderTargetPixels=function(R,j,se,P,O,he,Be,ke=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=fe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Be!==void 0&&(Ge=Ge[Be]),Ge){ee.bindFramebuffer(L.FRAMEBUFFER,Ge);try{let je=R.textures[ke],tt=je.format,Qe=je.type;if(!$.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=R.width-P&&se>=0&&se<=R.height-O&&(R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ke),L.readPixels(j,se,P,O,Se.convert(tt),Se.convert(Qe),he))}finally{let je=T!==null?fe.get(T).__webglFramebuffer:null;ee.bindFramebuffer(L.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(R,j,se,P,O,he,Be,ke=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=fe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Be!==void 0&&(Ge=Ge[Be]),Ge)if(j>=0&&j<=R.width-P&&se>=0&&se<=R.height-O){ee.bindFramebuffer(L.FRAMEBUFFER,Ge);let je=R.textures[ke],tt=je.format,Qe=je.type;if(!$.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ct),L.bufferData(L.PIXEL_PACK_BUFFER,he.byteLength,L.STREAM_READ),R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ke),L.readPixels(j,se,P,O,Se.convert(tt),Se.convert(Qe),0);let Mt=T!==null?fe.get(T).__webglFramebuffer:null;ee.bindFramebuffer(L.FRAMEBUFFER,Mt);let Tt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Um(L,Tt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ct),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,he),L.deleteBuffer(ct),L.deleteSync(Tt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,j=null,se=0){let P=Math.pow(2,-se),O=Math.floor(R.image.width*P),he=Math.floor(R.image.height*P),Be=j!==null?j.x:0,ke=j!==null?j.y:0;pe.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,se,0,0,Be,ke,O,he),ee.unbindTexture()};let pt=L.createFramebuffer(),ht=L.createFramebuffer();this.copyTextureToTexture=function(R,j,se=null,P=null,O=0,he=null){he===null&&(O!==0?(_r("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=O,O=0):he=0);let Be,ke,Ge,je,tt,Qe,ct,Mt,Tt,Ct=R.isCompressedTexture?R.mipmaps[he]:R.image;if(se!==null)Be=se.max.x-se.min.x,ke=se.max.y-se.min.y,Ge=se.isBox3?se.max.z-se.min.z:1,je=se.min.x,tt=se.min.y,Qe=se.isBox3?se.min.z:0;else{let Cn=Math.pow(2,-O);Be=Math.floor(Ct.width*Cn),ke=Math.floor(Ct.height*Cn),R.isDataArrayTexture?Ge=Ct.depth:R.isData3DTexture?Ge=Math.floor(Ct.depth*Cn):Ge=1,je=0,tt=0,Qe=0}P!==null?(ct=P.x,Mt=P.y,Tt=P.z):(ct=0,Mt=0,Tt=0);let ut=Se.convert(j.format),rt=Se.convert(j.type),bt;j.isData3DTexture?(pe.setTexture3D(j,0),bt=L.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(pe.setTexture2DArray(j,0),bt=L.TEXTURE_2D_ARRAY):(pe.setTexture2D(j,0),bt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,j.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,j.unpackAlignment);let yt=L.getParameter(L.UNPACK_ROW_LENGTH),gn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ws=L.getParameter(L.UNPACK_SKIP_PIXELS),vn=L.getParameter(L.UNPACK_SKIP_ROWS),lo=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ct.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ct.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,je),L.pixelStorei(L.UNPACK_SKIP_ROWS,tt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Qe);let Pt=R.isDataArrayTexture||R.isData3DTexture,Tn=j.isDataArrayTexture||j.isData3DTexture;if(R.isDepthTexture){let Cn=fe.get(R),nn=fe.get(j),ln=fe.get(Cn.__renderTarget),iu=fe.get(nn.__renderTarget);ee.bindFramebuffer(L.READ_FRAMEBUFFER,ln.__webglFramebuffer),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,iu.__webglFramebuffer);for(let ns=0;ns<Ge;ns++)Pt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,fe.get(R).__webglTexture,O,Qe+ns),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,fe.get(j).__webglTexture,he,Tt+ns)),L.blitFramebuffer(je,tt,Be,ke,ct,Mt,Be,ke,L.DEPTH_BUFFER_BIT,L.NEAREST);ee.bindFramebuffer(L.READ_FRAMEBUFFER,null),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||R.isRenderTargetTexture||fe.has(R)){let Cn=fe.get(R),nn=fe.get(j);ee.bindFramebuffer(L.READ_FRAMEBUFFER,pt),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,ht);for(let ln=0;ln<Ge;ln++)Pt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Cn.__webglTexture,O,Qe+ln):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Cn.__webglTexture,O),Tn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,nn.__webglTexture,he,Tt+ln):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,nn.__webglTexture,he),O!==0?L.blitFramebuffer(je,tt,Be,ke,ct,Mt,Be,ke,L.COLOR_BUFFER_BIT,L.NEAREST):Tn?L.copyTexSubImage3D(bt,he,ct,Mt,Tt+ln,je,tt,Be,ke):L.copyTexSubImage2D(bt,he,ct,Mt,je,tt,Be,ke);ee.bindFramebuffer(L.READ_FRAMEBUFFER,null),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Tn?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(bt,he,ct,Mt,Tt,Be,ke,Ge,ut,rt,Ct.data):j.isCompressedArrayTexture?L.compressedTexSubImage3D(bt,he,ct,Mt,Tt,Be,ke,Ge,ut,Ct.data):L.texSubImage3D(bt,he,ct,Mt,Tt,Be,ke,Ge,ut,rt,Ct):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,he,ct,Mt,Be,ke,ut,rt,Ct.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,he,ct,Mt,Ct.width,Ct.height,ut,Ct.data):L.texSubImage2D(L.TEXTURE_2D,he,ct,Mt,Be,ke,ut,rt,Ct);L.pixelStorei(L.UNPACK_ROW_LENGTH,yt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,gn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ws),L.pixelStorei(L.UNPACK_SKIP_ROWS,vn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,lo),he===0&&j.generateMipmaps&&L.generateMipmap(bt),ee.unbindTexture()},this.initRenderTarget=function(R){fe.get(R).__webglFramebuffer===void 0&&pe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?pe.setTextureCube(R,0):R.isData3DTexture?pe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?pe.setTexture2DArray(R,0):pe.setTexture2D(R,0),ee.unbindTexture()},this.resetState=function(){S=0,b=0,T=null,ee.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};function _0(s,e,t,n){let i=new s.Vector3(14,0,39),r=new s.Group,o=new s.Group,a=new s.Group;r.add(a,o),e.add(r),r.position.copy(i),r.scale.setScalar(.001),r.rotation.y=Math.PI;let c=a,l=($,ee,de)=>new s.Vector3($,ee,de),h=new s.Vector2,u=20060715,d=()=>(u=1664525*u+1013904223>>>0)/4294967296,f=$=>Math.max(0,Math.min(1,$)),m=$=>f($)**2*(3-2*f($)),v={...n.uniforms,starCentre:{value:l()},starDepth:{value:null},starEye:{value:new s.Vector3},tm:{value:0},lens:{value:new s.Vector2},solar:{value:new s.Vector3},localEye:{value:new s.Vector3},pixels:{value:960}},g=($,ee,de,fe=0)=>{let pe=new $(ee,new s.ShaderMaterial({uniforms:v,...de}));return pe.renderOrder=fe,pe.frustumCulled=!1,c.add(pe),pe},p=[[-111,-51,42,30,30],[-144,-100,52,74,48],[-242,-201,77,99,52],[-277,-250,89,94,66],[-388,-377,160,175,85],[-590,-632,225,245,102],[-877,-931,453,247,142],[-71,-50,7,11,5],[-89,-74,10,17,13],[-173,-182,8,12,23],[-192,-235,9,13,18],[44,-30,13,14,3],[66,-40,20,27,10],[140,-98,50,37,23],[221,-157,88,60,63],[339,-280,144,90,90],[420,-449,178,110,70],[540,-671,228,199,105],[88,-124,8,10,23],[106,-128,14,18,11],[143,-239,11,9,19],[167,-249,8,10,31],[216,-344,36,34,11],[270,-490,29,28,26],[332,-817,62,89,44],[-383,-801,165,100,59]],x=[],_=[],y=[],M=matchMedia("(pointer:coarse)").matches,S=381734,b=()=>(S=1664525*S+1013904223>>>0)/4294967296;function T($,ee,de,fe,pe,Re){let De=Re?6:5,I=6.283185/De,E=Re?-1.25:-.51*pe-.11,B=.61+b()*.48,X=(b()-.55)*.39,H=(b()-.5)*.48,F=[];for(let te=0;te<De;te++){let Q=de+I*(te+.23*(b()-.5)),le=fe*(.81+.29*b()),K=Math.cos(Q)*le,ge=Math.sin(Q)*le*B,Le=pe+Math.min(fe,pe)*(.16*(b()-.5)+.24*Math.sin(Q+de)),Se=X*fe,be=H*fe;F.push([[$+1.16*K,E,ee+1.16*ge],[$+K+Se,Le-Math.min(pe,fe)*(.17+.34*b()),ee+ge+be],[$+K*(Re?.86:.58)+Se,Le,ee+ge*(Re?.86:.58)+be]])}let re=(Re?1:2)+.4*b();for(let te=0;te<De;te++){let Q=F[te],le=F[(te+1)%De],K=x.length/3;for(let ge=0;ge<3;ge++)x.push(...Q[ge],...le[ge]),y.push(re,re);x.push($+X*fe,pe+.063*fe,ee+H*fe),y.push(re),_.push(K,K+2,K+1,K+2,K+3,K+1,K+2,K+4,K+3,K+3,K+4,K+5,K+4,K+6,K+5)}}for(let[$,ee,de,fe,pe]of p){let Re=d()*8,De=74,I=24,E=x.length/3,B=F=>1+.127*Math.cos(3*F+Re)+.061*Math.cos(13*F+Re)+.045*Math.sin(25*F+Re);for(let F=0;F<=I;F++)for(let re=0;re<De;re++){let te=re/De*6.283185,Q=F/I,le=1.03-.24*Q-.18*Q*Q-.61*Q**7,K=Math.tanh(3.8*Math.sin(29*Q+.94*Math.sin(te*2+Re)+Re)),ge=(B(te)+.059*Math.sin(7*te+3*Q+Re)+.026*d()+.013*K)*le,Le=.14*Math.cos(3*te+Re+Q)+.17*Math.sin(te+Re),Se=(Q-.066+Le*le*m(Q/.41)+.022*d()*le)*pe-.7;if(x.push($+de*(ge*Math.cos(te)+.12*Q),Se,ee+fe*(ge*Math.sin(te)-.06*Q)),y.push(0),F<I){let be=E+F*De+re,Oe=E+F*De+(re+1)%De;_.push(be,be+De,Oe,Oe,be+De,Oe+De)}}if(ee<-510)continue;let X=Math.min(83,Math.ceil((de+fe)*(M?.77:1.22))),H=Math.atan2(-ee*.26,-$);for(let F=0;F<X;F++){let re=H+(F+.68*b())/X*3.75-1.875,te=B(re)+.059*Math.sin(7*re+Re),Q=.5+.31*Math.sin(8*re+Re)+.19*Math.cos(13*re-Re),le=$+de*Math.cos(re)*te*1.022,K=ee+fe*Math.sin(re)*te*1.022,ge=Math.min(1.96,.53+.016*de);if($<0&&le>-63&&K>-150||$>0&&le<39&&K>-188)continue;if(Q>.23){let Se=ge*(.86+.48*b());T(le,K,.36+.29*b(),Se,Math.min(.72*pe,(1.6+8.8*Q)*ge)*(.68+.42*b()),!0)}let Le=M?2:5;for(let Se=0;Se<Le;Se++){let be=(1+10*b()**2)*ge,Oe=re+.93*(b()-.5),V=(.23+1.58*b()**2)*ge;T(le+be*Math.cos(Oe),K+be*Math.sin(Oe),Oe,V,V*(.24+.69*b()),!1)}}}let w=new s.BufferGeometry;w.setAttribute("formation",new s.Float32BufferAttribute(y,1)),w.setAttribute("position",new s.Float32BufferAttribute(x,3)),w.setIndex(_),w.computeVertexNormals(),g(s.Mesh,w,{side:s.DoubleSide,vertexShader:`attribute float formation;varying float seam; varying vec3 p, n; void main(){
      p=position;n=normal;seam=formation;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,fragmentShader:`varying vec3 p,n;varying float seam; uniform float tm; uniform vec3 solar,airSun,localEye;
      ${t.slice(0,t.indexOf("void tdBand"))}
      float hash(vec2 i){
        vec3 f=fract(i.xyx*vec3(.1051,.1057,.1099));
        f+=dot(f,f.zxy+32.7);
        return fract((f.x+f.y)*f.z);
      }
      float stone(vec2 q){
        vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      void main(){
        vec3 delta=localEye-p;
        float dist=length(delta);
        vec3 eye=delta/dist;
        vec2 q=vec2(.59*p.x+p.z,.82*p.y+.039*p.z-.08*p.x);
        float toe=tdSwell(p.xz)*smoothstep(.018,.18,abs(eye.y))*(1.-smoothstep(330.,1330.,dist));
        float waterline=p.y-toe;
        float extent=max(.001,length(fwidth(p)));
        float wind=stone(q*vec2(.116,.32));
        vec2 joint=q*vec2(.72,.153)+wind*.31;
        float grain=stone(joint*2.22);
        float cut=stone(q*vec2(.096,.65)+wind*.36);
        float grit=stone(q*8.1+grain*.48)-.5;
        float bank=stone(p.xz*.58+vec2(.41*tm,.23*tm));
        float layer=p.y*.72-.043*p.z+.079*p.x+.5*cut+.091*grain;
        float jointShade=(1.-smoothstep(.0,.11+extent*.29,abs(fract(layer)-.5)))*(1.-smoothstep(.25,.92,extent));
        float relief=.29*wind+.41*grain+.3*cut+.26*grit*(1.-smoothstep(.022,.22,extent))-.138*jointShade;
        // Bump reconstruction from filtered, world-anchored fracture heights.
        vec3 norm=normalize(n),dx=dFdx(p),dy=dFdy(p);
        vec3 a=cross(dy,norm),b=cross(norm,dx);
        float det=dot(dx,a);
        vec3 slope=dFdx(relief)*a+dFdy(relief)*b;
        norm=normalize(norm-.098*sign(det)*slope/max(.00001,abs(det)));
        if(waterline<-.028)discard;
        float l=max(0.,dot(norm,solar));
        float rim=pow(1.-clamp(abs(dot(norm,eye)),0.,1.),3.);
        float wet=1.-smoothstep(.13,1.73,p.y-.59*wind);
        float top=smoothstep(.49,.92,norm.y+.39*(wind-.4))*(1.-wet)*(1.-step(.9,seam));
        vec3 c=mix(vec3(.048,.071,.123),vec3(.105,.175,.137),top);
        c+=vec3(.193,.198,.212)*l+vec3(.088,.103,.155)*rim;
        c*=clamp(.4+.99*relief+.24*fract(seam),.27,1.23)*(1.-.51*wet);
        vec3 H=normalize(eye+solar);
        c+=vec3(.447,.452,.518)*wet*pow(max(0.,dot(norm,H)),23.);
        float wash=exp(-4.9*max(waterline,0.))*(.18+.82*smoothstep(.18,.77,bank+.23*grit));
        c+=vec3(.29,.41,.55)*wash;
        float day=smoothstep(-.16,.11,airSun.y);
        vec3 cliff=mix(vec3(.214,.208,.202),vec3(.359,.399,.182),top);
        cliff*=clamp(.4+1.13*relief+.231*fract(seam),.28,1.26)*(.81+.72*l)*(1.-.48*wet);
        c=mix(c,cliff+.39*wash,day);
        c=mix(c,mix(vec3(.166,.228,.358),vec3(.653,.734,.835),day),1.-exp(-.00152*dist));
        gl_FragColor=vec4(c,1.);
      }`}),c=o;let A=new s.CatmullRomCurve3([[0,4.6,0],[-2,4.45,-17],[-29,3.1,-66],[-33,3.4,-108],[14,5.1,-183],[63,9.5,-278],[42,11,-364],[-89,15,-523],[-122,29,-672],[-49,79,-880],[270,147,-1080],[645,251,-1260],[819,432,-1520],[675,714,-1740],[189,886,-1850],[-368,731,-1770],[-735,432,-1830],[-881,184,-2200],[-594,104,-2560],[74,194,-2820],[820,381,-3020],[1135,726,-3410],[812,1040,-3820],[136,1170,-4010],[-908,976,-4260],[-1920,1070,-4730],[-2440,1590,-5350],[-2030,2030,-5860],[-1060,2200,-6230],[-332,2110,-6520],[0,2140,-6800],[0,2315,-7330],[0,2390,-7510]].map($=>l(...$)),!1,"centripetal");A.arcLengthDivisions=5600;let C=($,ee)=>(2.7+Math.pow(-$.z,.83)*.062)*(.94+.21*Math.sin(40*ee+.3)+.16*Math.cos(69*ee)+.22*Math.sin(13*ee)),D=4096,N=A.getSpacedPoints(D),W=N.map(($,ee)=>l().subVectors(N[Math.min(ee+1,D)],N[Math.max(0,ee-1)]).normalize());function k($,ee,de){let fe=f(ee)*D,pe=Math.min(D-1,Math.floor(fe));return de.copy($[pe]).lerp($[pe+1],fe-pe)}let J=`uniform vec3 starCentre;
    float arrival(vec3 localPosition){
      vec3 world=(modelMatrix*vec4(localPosition,1.)).xyz;
      return smoothstep(1.16,1.38,distance(world,starCentre));
    }`,ae=`uniform highp sampler2D starDepth;
    void testCoast(){
      if(cameraPosition.y>=0.&&gl_FragCoord.z>texelFetch(starDepth,ivec2(gl_FragCoord.xy),0).r+.0000002)discard;
    }`;function Y($,ee){let de=new Float32Array(ee*3),fe=new Float32Array(ee*4),pe=new Float32Array(ee*3),Re=l(),De=l();for(let E=0;E<ee;E++){let B=d(),X=.075*B+.925*B**2.75;k(N,X,Re),k(W,X,De).normalize();let H=C(Re,X),F=d()*6.28318,re=d(),te=($===2?.47:$===1?.63:1.04)*Math.sqrt(-Math.log(Math.max(1e-4,d()))),Q=E%6,K=(77*X+3.4*Math.sin(16*X)+1.5*Math.sin(52*X)+.008*Re.z)*(1+.04*Q)+Q*1.0472,ge=$===2?.31:$===1?.62:.88,Le=H*(te*Math.cos(F)+ge*Math.cos(K)),Se=(te*Math.sin(F)+ge*Math.sin(K))*.31*H,be=Math.hypot(De.x,De.z),Oe=De.x/be,V=De.z/be;de[3*E]=Re.x-Le*V-Se*Oe*De.y,de[3*E+1]=Re.y+Se*be,de[3*E+2]=Re.z+Le*Oe-Se*V*De.y,fe[4*E]=H,fe[4*E+1]=re,fe[4*E+2]=X,fe[4*E+3]=Math.cos(K+.4)*.32+.35*d()+.325,De.toArray(pe,3*E)}let I=new s.BufferGeometry;I.setAttribute("position",new s.BufferAttribute(de,3)),I.setAttribute("bits",new s.BufferAttribute(fe,4)),I.setAttribute("dir",new s.BufferAttribute(pe,3)),g(s.Points,I,{transparent:!0,blending:s.AdditiveBlending,depthWrite:!1,defines:{BAND:$},vertexShader:J+`attribute vec4 bits; attribute vec3 dir;
        varying vec3 col; varying float strength;
        uniform float tm,pixels;uniform vec3 airSun;
        void main(){
          float seed=bits.y, seg=bits.z, rad=bits.x;
          float ph=tm*(.35+seed*.09)+.044*position.z+seed*10.;
          vec3 side=vec3(-dir.z,0.,dir.x);
          vec3 p=position+rad*(side*cos(ph)+vec3(0.,.57*sin(ph),0.))*.22;
          p+=dir*rad*.29*sin(ph+tm*.24);
          vec4 pos=modelViewMatrix*vec4(p,1.);
          if(pos.z>=-.0015){
            strength=0.;col=vec3(0.);gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;
          }
          gl_Position=projectionMatrix*pos;
          float d=-pos.z*1000.;
          float size=pixels*rad/d;
          float shine=.55+.45*sin(seed*426.+tm*(.8+seed*2.8));
          float reach=smoothstep(.02,.55,seg);
          vec3 ice=mix(vec3(.13,.8,1.),vec3(.408,.25,1.),smoothstep(.14,.72,bits.w));
          ice=mix(ice,vec3(1.,.32,.76),smoothstep(.64,.93,bits.w));
          vec3 gold=mix(vec3(1.,.39,.11),vec3(1.,.81,.41),bits.w);
          col=mix(ice,gold,reach);
          float fade=smoothstep(1.5,4.6,d)*smoothstep(.00005,.0008,seg);
          float density=mix(.64,.57,smoothstep(.04,.24,seg));
          #if BAND == 2
            gl_PointSize=clamp(size*(.48+.6*seed),1.,155.);
            strength=.104*density*(.78+.22*shine);
          #elif BAND == 1
            gl_PointSize=clamp(size*(.063+.135*seed),1.,67.);
            strength=.44*density*(.38+.62*shine);
          #else
            float star=pow(seed,12.);
            gl_PointSize=clamp((size*.014+pixels*.00065)*(.51+star*2.7),1.,21.);
            strength=(.49+shine)*(.38+2.2*star)*clamp(size*.026,.14,1.);
            col=mix(col,vec3(1.,.96,.87),.18+star*.34);
          #endif
          strength*=mix(.46,1.,smoothstep(.005,.037,seg))*arrival(p)*fade*(1.-smoothstep(-.16,.011,airSun.y));
        }`,fragmentShader:ae+`varying vec3 col;varying float strength;
        void main(){
          testCoast();vec2 p=gl_PointCoord*2.-1.;
          float d=dot(p,p);
          #if BAND == 0
            float a=exp(-d*6.)+.31*exp(-d*1.7);
            a+=.2*exp(-24.*abs(p.x*p.y))*max(0.,1.-d);
          #else
            float a=exp(-d*4.5);
          #endif
          gl_FragColor=vec4(col,a*strength);
        }`},$+1)}function G(){let $=[],ee=[],de=[],fe=M?6:11,pe=M?520:1060;for(let I=0;I<fe;I++){let E=I*2.39996;for(let B=0;B<=pe;B++){let X=4e-4+.998*(B/pe)**1.62,H=$.length/3,F=k(N,X,l()),re=k(W,X,l()).normalize();for(let te of[-1,1])$.push(F.x,F.y,F.z),ee.push(re.x,re.y,re.z),de.push(te,X,E,C(F,X))}}let Re=[];for(let I=0;I<fe;I++)for(let E=0;E<pe;E++){let B=(I*(pe+1)+E)*2;Re.push(B,B+1,B+2,B+2,B+1,B+3)}let De=new s.BufferGeometry;De.setAttribute("position",new s.Float32BufferAttribute($,3)),De.setAttribute("path",new s.Float32BufferAttribute(ee,3)),De.setAttribute("flow",new s.Float32BufferAttribute(de,4)),De.setIndex(Re),g(s.Mesh,De,{side:s.DoubleSide,transparent:!0,depthWrite:!1,blending:s.AdditiveBlending,forceSinglePass:!0,vertexShader:J+`attribute vec3 path;attribute vec4 flow;
        varying vec4 tint;varying float edge;
        uniform float tm; uniform vec3 airSun,starEye;
        void main(){
          float spin=flow.z,seg=flow.y,scale=flow.w;
          float phi=spin+77.*seg+3.4*sin(16.*seg)+1.5*sin(52.*seg)+.008*position.z+.51*sin(27.*seg+spin)+.27*sin(.74*tm+spin);
          float r=scale*(.49+.23*sin(2.12*phi+spin));
          vec3 lateral=normalize(vec3(-path.z,0.,path.x));
          vec3 p=position+r*(lateral*cos(phi)+cross(lateral,path)*sin(phi)*.58);
          vec3 view=starEye-p;
          float d=length(view);
          float width=scale*(.083+.04*sin(1.6*phi));
          p+=flow.x*max(width,d*.0017)*normalize(cross(path,view)+vec3(.0001));
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
          vec3 cold=mix(vec3(.17,.75,1.),vec3(.74,.38,1.),.5+.5*sin(spin));
          vec3 c=mix(cold,vec3(1.,.55,.21),smoothstep(.02,.55,seg));
          float pulse=pow(.5+.5*cos(102.*seg-1.34*tm+spin),4.);
          float fade=smoothstep(.00005,.001,seg)*(1.-smoothstep(.9,1.,seg))*smoothstep(4.,14.,d);
          tint=vec4(c*(1.-smoothstep(-.16,.011,airSun.y)),arrival(p)*fade*(.119+.26*pulse)*(.7+.3*sin(phi)));edge=flow.x;
        }`,fragmentShader:ae+`varying vec4 tint;varying float edge;
        void main(){
          testCoast();float q=edge*edge;
          gl_FragColor=vec4(tint.rgb,tint.a*(exp(-q*25.)+.36*exp(-q*3.5)));
        }`},1)}G(),Y(2,M?2200:5e3),Y(1,M?7200:15e3),Y(0,M?48e3:94e3);for(let $ of o.children)$.layers.set(1),(!$.isPoints||$.material.defines.BAND===2)&&$.layers.enable(2);function ce($,ee,de){if(!r.visible||!o.visible)return;let fe=ee.layers.mask,pe=$.autoClear;try{v.starDepth.value=de,ee.layers.set(1),$.autoClear=!1,$.render(o,ee)}finally{ee.layers.mask=fe,$.autoClear=pe}}let ne=l(),ve=l(),ue=l(),oe=l(),me=l(),q=new s.Euler,Z=2064,we=Array.from({length:Z+1},($,ee)=>{let de=ee/Z,fe=f((de-.93)/.07),pe=de-.07*fe**3*(1-.5*fe),Re=.903*(.022*pe*m(de/.018)+.978*pe**2.34);k(N,Re,me);let De=m(de*6)*(1-m((de-.76)/.216)),I=.004+.053*de;k(N,Re-.54*I,ve),k(N,Re+I,ne),ue.subVectors(ne,ve).normalize(),k(W,Re,oe);let E=ue.x*oe.z-ue.z*oe.x,B=m((de-.06)/.34),X=De*Math.atan2(ue.x,-ue.z)*(.42-.095*B),H=.117+.18*m(de*2.5)+De*(.33*ue.y-.091),F=De*(.123*ue.x-.18*E),re=De*(9+136*de)*Math.sin(12*de+.38);me.x-=re*ue.z,me.z+=re*ue.x,me.y+=4.2+m(de*3)*(29+68*de)+De*47*Math.sin(18*de)*B;let te=m((de-.33)/.62),Q=Math.atan2(-me.x,8571+me.z),le=Math.atan2(2745-me.y,Math.hypot(8571+me.z,me.x));return[me.x,me.y,me.z,H+(le-H)*te,X*(1-.74*te),Q*te-.086*(1-m(de*6)),F,51+De*(6+7*Math.sqrt(ue.x*ue.x+.01))+6*te]}),Fe=we.map(($,ee)=>{let de=new Float64Array($.length),fe=0;for(let Re=-16;Re<=16;Re++){let De=we[Math.max(0,Math.min(Z,ee+Re))],I=1+Math.cos(Re*Math.PI/17);for(let E=0;E<$.length;E++)de[E]+=De[E]*I;fe+=I}let pe=m(Math.min(Z-ee,ee)/23);for(let Re=0;Re<$.length;Re++)de[Re]=$[Re]+(de[Re]/fe-$[Re])*pe;return de}),Ne=new Float64Array(8);function He($,ee){let de=f($)*Z,fe=Math.min(Z-1,Math.floor(de)),pe=Fe[fe],Re=Fe[fe+1];for(let De=0;De<pe.length;De++)Ne[De]=pe[De]+(Re[De]-pe[De])*(de-fe);ee.position.copy(i).addScaledVector(me.set(-Ne[0],Ne[1],-Ne[2]),.001),ee.quaternion.setFromEuler(q.set(Ne[3],Math.PI-Ne[4]*Math.min(1,ee.aspect)-Ne[5],Ne[6],"YXZ")),ee.fov=Ne[7]+Math.max(0,1.25-ee.aspect)*30}let We=l(),L=!1;function _e($,ee,de){let fe=ee.position,pe=fe.distanceTo(i);if(r.visible=pe<23,!r.visible)return;!L&&pe<18&&(L=!0,de.compile(o,ee,e),pe>8&&de.compile(a,ee,e)),a.visible=pe<8,o.visible=n.sun.y<.014,v.localEye.value.copy(fe).sub(i).multiplyScalar(1e3),v.localEye.value.x*=-1,v.localEye.value.z*=-1,v.starEye.value.copy(v.localEye.value),de.getDrawingBufferSize(h),v.tm.value=$,v.pixels.value=h.y*.5/Math.tan(ee.fov*Math.PI/360);let Re=v.starCentre.value.copy(i).addScaledVector(n.moon,9);We.subVectors(Re,fe);let De=We.length(),I=m((23-pe)/14)*m((.01-n.sun.y)/.155);De>.001&&n.moon.lerp(We.multiplyScalar(1/De),I).normalize();let E=2*Math.sin(.5*Math.asin(Math.min(.98,1.16/Math.max(De,.001))));n.uniforms.airZoom.value=1+I*(E/.029-1);let B=n.sun.y>0?n.sun:n.moon;v.solar.value.set(-B.x,B.y,-B.z)}function Me($){let ee=(14-$.x)*1e3,de=(39-$.z)*1e3,fe=0;if(Math.abs(ee)<1600&&Math.abs(de)<1600)for(let[pe,Re,De,I,E]of p){let B=Math.hypot((ee-pe)/De,(de-Re)/I);fe=Math.max(fe,E*m((1.26-B)/.8))}return fe*.001}return{draw:ce,update:_e,sample:He,floor:Me}}var M0=`// Incident rays are in metres. Each band has four crossing wave trains.
// Phase velocity follows the deep water dispersion relation, omega^2 = g k.
vec4 tdPhase(vec2 p, vec4 k, vec4 u, vec4 v) {
    return k * (u*p.x + v*p.y) - sqrt(9.81*k)*tm + vec4(.3, 4.7, 2.3, 1.2);
}
const vec4 tdK = vec4(.194,.315,.51,.728);
const vec4 tdX = vec4(-.338,.713,.124,-.830);
const vec4 tdZ = vec4(.941,.701,.992,.558);
const vec4 tdA = vec4(.256,.183,.118,.067);

float tdSwell(vec2 p) {
    return dot(sin(tdPhase(p,tdK,tdX,tdZ)),tdA);
}

// The horizontal orbital motion of the long waves carries the ripples.
// Filtering takes place in world space before the final normal is assembled.
void tdBand(inout vec2 p, inout vec2 grad, inout float crest, float foot,
            vec4 k, vec4 u, vec4 v, vec4 slope) {
    vec4 phase = tdPhase(p,k,u,v);
    vec4 visible = slope / (1.0 + .108*foot*foot*k*k);
    vec4 d = cos(phase)*visible;
    grad += vec2(dot(d,u),dot(d,v));
    crest += dot(sin(phase),visible);
    d /= k;
    p -= .76*vec2(dot(d,u),dot(d,v));
}

vec3 ocean(vec3 ro, vec3 rd, out float dist) {
    float g = max(.00001,-rd.y);
    float h = max(.075,ro.y);
    float t = h/g;
    // Two corrections on the long-wave surface. Flatten the displacement at
    // grazing incidence to keep the intersected facet temporally continuous.
    float weight = smoothstep(.018,.18,g)*(1.-smoothstep(330.,1330.,t));
    if (weight > .001) {
        float s = tdSwell(ro.xz+rd.xz*t);
        t = max(.05,(h-weight*s)/g);
        s = mix(s,tdSwell(ro.xz+rd.xz*t),.78);
        t = max(.05,(h-weight*s)/g);
    }
    dist = t;
    vec2 p = ro.xz + rd.xz*min(t,18000.);
    float foot = .0012*t/max(.015,g);
    float crest = .0;
    vec2 grad = vec2(0.);
    tdBand(p,grad,crest,foot,tdK,tdX,tdZ,tdK*tdA);
    tdBand(p,grad,crest,foot,vec4(.95,1.38,1.79,2.66),
           vec4(.918,-.198,.475,-.688),vec4(.397,.980,.880,.726),
           vec4(.052,.059,.045,.049));
    tdBand(p,grad,crest,foot,vec4(3.72,4.63,6.27,8.86),
           vec4(.279,.847,-.559,-.942),vec4(.960,.532,.829,.336),
           vec4(.048,.036,.039,.033));
    if (foot < 3.) {
        tdBand(p,grad,crest,foot,vec4(11.83,16.8,21.6,26.3),
               vec4(.542,-.375,.974,-.242),vec4(.840,.927,-.227,.970),
               vec4(.035,.041,.026,.025));
        tdBand(p,grad,crest,foot,vec4(35.,49.,65.,91.),
               vec4(-.806,.486,.094,.919),vec4(.592,.874,.996,.394),
               vec4(.023,.029,.023,.019));
    }
    // Compress the normals on the crests. Hide the far faces of steep waves.
    float chop = 1./max(.58,1.-1.06*crest);
    vec3 n = normalize(vec3(-grad.x*chop,1.,-grad.y*chop));
    float nv = dot(n,-rd);
    float vis = smoothstep(-.025,.074,nv);
    float nf = clamp(nv,0.,1.);
    float f = .02037+.97963*pow(1.-nf,5.);
    vec3 r = reflect(rd,n);
    float day=1.-airNight();
    vec3 sky = reflectedSky(normalize(vec3(r.x,max(.001,r.y),r.z)));
    // Subpixel roughness broadens the reflected lunar disc as the field recedes.
    float rough = clamp(.023+.042*log2(1.+foot*4.),.023,.227);
    float angle2 = max(0.,2.-2.*dot(lunar,r));
    // The apparent moon grows during the final approach. Spread its flux
    // over the unresolved slopes instead of clipping the reflected disc.
    float radius=mix(moonRadius(),.021,day);
    float variance=radius*radius+rough*rough;
    float glint=exp(-angle2/variance);
    float halo=exp(-angle2/(.046+variance));
    float disc=1.-smoothstep(max(.0,radius-rough),radius+rough,sqrt(angle2));
    float lobe=mix(disc,glint,.31+.69*smoothstep(.025,.12,rough));
    float energy=radius*radius/variance;
    float scatter=smoothstep(.015,.38,crest)*smoothstep(-.05,.46,dot(lunar,n));
    vec3 water = vec3(.019,.068,.125) + vec3(.027,.071,.081)*nf;
    water += vec3(.014,.086,.108)*scatter;
    // Linear radiance throughout the blend, then a soft shoulder for bright
    // fragments. The cap avoids counting the moon twice in the sky reflection.
    sky = min(sky,vec3(.53,.52,.63)+.59*day);
    vec3 c = mix(water*water,sky*sky*vec3(.47,.60,.72),.68*f*vis);
    vec3 litWater=vec3(.025,.192,.238)+vec3(.016,.069,.112)*nf+vec3(.034,.156,.161)*scatter;
    c=mix(c,mix(litWater*litWater,sky*sky,f*vis),day);
    vec3 silver = vec3(1.,.809,.645);
    float beam = energy*(lobe*3.76 + .042*halo);
    c += silver*vis*(.082+.87*f)*beam;
    // Break only on steep crests and tint the whitewater with moonlight.
    float foam = smoothstep(.295,.48,crest)*smoothstep(.16,.35,length(grad)*chop);
    vec3 rim=vec3(.025,.052,.093)+silver*.185*max(.0,dot(lunar,n));
    c += (rim+vec3(.57,.58,.594)*day)*foam + vec3(.001,.006,.012)*scatter;
    c = 1.-exp(-max(vec3(0.),c));
    vec3 outColor = sqrt(c);
    float veil = 1.-exp(-.00039*dist);
    float stripe = exp(-11.*max(0.,1.-dot(rd.xz/max(.001,length(rd.xz)),normalize(lunar.xz))));
    vec3 mist=worldHaze(worldRay(rd));
    // At the horizon most wave trains are smaller than the projected pixel
    // footprint. Integrate a smooth reflected sky instead of undersampling.
    float horizon=smoothstep(.018,.159,g);
    float distant=smoothstep(.0,.086,g);
    vec3 ambient=mix(mist,mix(vec3(.085,.15,.243),mix(mist,vec3(.15,.31,.443),.31),day),distant);
    ambient+=vec3(.255,.181,.111)*pow(stripe,4.);
    outColor=mix(ambient,outColor,horizon);
    return clamp(mix(outColor,mist,veil*.94),0.,1.);
}`;var b0=`
   uniform sampler2D catchment;
   uniform float coverReady;
   float basinExtent(vec2 x){
     float r=min(min(distance(x,vec2(61.,8.)),distance(x,vec2(54.,13.))),
                 min(distance(x,vec2(39.,14.)),distance(x,vec2(46.,14.))));
     r=min(r,distance(x,vec2(34.,17.)));
     return coverReady*(1.-smoothstep(4.21,6.56,r))*smoothstep(31.25,32.75,x.x)*(1.-smoothstep(65.,66.8,x.x))
               *smoothstep(1.68,4.2,x.y)*(1.-smoothstep(18.3,21.,x.y));
   }
   vec3 fell(vec3 old,vec3 q,vec3 micro,vec3 normal,vec3 dx,vec3 dy,float sun,float ao,
             float low,vec2 field,vec2 ridge,vec2 grain,float scarp,float strength){
     float amount=basinExtent(q.xz)*smoothstep(.004,.047,q.y)*(1.-smoothstep(1.12,1.73,q.y));
     if(amount<.001)return old;
     vec2 x=q.xz;
     vec3 soil=textureGrad(catchment,vec2(0.,1.)+((x-vec2(31.,0.))+.01)/vec2(36.,-22.),
                       dx.xz/vec2(36.,-22.),dy.xz/vec2(36.,-22.)).rgb;
     float rain=soil.r,depth=soil.b-.5;
     float verge=riverAt(x).r;
     float w=sat(.44*rain+.73*soil.g-.32*depth+.14*ridge.x+.26*verge);
     // Exposed heather responds to the drainage across the slope. A
     // second independent rotation breaks up repetitions of the 53m scan.
     vec2 warp=N(vec3(.085*x+.009*ridge,.131))*1.4;
     vec2 track=x+vec2(.028,.017)*warp+.0033*grain;
     mat2 turn=mat2(.734,-.679,.679,.734);
     vec3 spot=textureGrad(turfScan,track*18.87,dx.xz*18.87,dy.xz*18.87).rgb;
     vec3 heathPatch=textureGrad(turfScan,turn*track*5.6+.29*field,turn*dx.xz*5.6,turn*dy.xz*5.6).rgb;
     vec3 vein=textureGrad(turfScan,turn*x*vec2(172.,183.)+.38*warp,turn*dx.xz*vec2(172.,183.),turn*dy.xz*vec2(172.,183.)).rgb;
     vec3 blade=textureGrad(turfScan,(turn*x)*vec2(670.,1840.)+.24*warp,(turn*dx.xz)*vec2(670.,1840.),(turn*dy.xz)*vec2(670.,1840.)).rgb;
     float mottled=.51*lum(heathPatch)+.29*lum(spot)+.2*lum(vein);
     float fleck=.24*grain.y+.16*warp.x+.20*field.x+.17*ridge.x;
     float dale=1.-smoothstep(.68,1.34,q.y+.11*field.y-.105*w);
     float grow=smoothstep(.576,.897,normal.y+.079*grain.x+.16*(soil.g-.34)+.075*ridge.x+.057*warp.y);
     // Vary the colonisation front with moisture, drainage and ground cover.
     // This reuses the slope samples and leaves the close grass belt intact.
     float aerial=smoothstep(.2,.83,distance(cameraPosition,q));
     float alluvium=aerial*smoothstep(.04,.36,verge);
     float bank=verge+.039*grain.x-alluvium*(.315+.31*field.x+.23*warp.y+.19*depth);
     grow*=dale*(1.-smoothstep(.16,.45,bank));
     float peat=smoothstep(.27,.94,.60*w-.11*depth+.69*fleck+.26*ridge.x);
     float lichen=smoothstep(.16,.63,mottled+.14*ridge.y+.12*fleck);
     vec3 turf=mix(vec3(.178,.223,.123),vec3(.46,.425,.239),sat(.51+fleck+.23*ridge.x-.34*w+.31*lichen));
     turf=mix(turf,vec3(.081,.153,.118)*(.79+.45*lichen),.69*peat);
     turf*=clamp(.91+.91*(mottled-.34)+.38*(lum(blade)-.36)+.27*fleck+.19*depth,.4,1.48);
     // Horizontal strata are pinched into gullies. The two components of
     // the rock projection follow the actual altitude through a turn.
     vec2 face=vec2(x.x+.71*x.y,q.y+.16*x.y);
     vec2 bar=vec2(x.x*.47+x.y+.19*q.y,q.y*.36-.059*x.x);
     vec2 ripple=N(vec3(bar*vec2(.216,.294),.075*q.y)+vec3(.019*field,0.));
     float split=textureGrad(rockScan,face*7.87+.21*warp,
                   vec2(dx.x+.71*dx.z,dx.y+.16*dx.z)*7.87,vec2(dy.x+.71*dy.z,dy.y+.16*dy.z)*7.87).g;
     float ledge=textureGrad(rockScan,vec2(bar.x*3.,q.y*27.+ripple.x*.31),
                        vec2(dx.x*2.+dx.z*3.,dx.y*27.),vec2(dy.x*2.+dy.z*3.,dy.y*27.)).g;
     vec3 rock=mix(vec3(.124,.135,.141),vec3(.365,.322,.263),
                  sat(.335+scarp*.39+.25*ridge.x+.63*(split-.39)+.44*ripple.y+.18*field.y));
     rock*=clamp(.88+.71*(ledge-.36)+.18*grain.x+.69*depth-.30*rain+.26*warp.x,.35,1.43);
     vec3 moss=mix(rock,rock*vec3(.823,1.215,.585),smoothstep(.27,.76,normal.y)*smoothstep(.36,.79,w+.64*fleck));
     // Wind-scoured shelves: cross-slope striae follow the rock, not
     // the horizontal XZ projection. Use uninterrupted derivatives for
     // the scan maps and low-pass the smallest cuts at the horizon.
     vec3 g=vec3(.77*bar.x,bar.y,q.y*.12+.32*x.y);
     vec3 a0=texture(noise,g*vec3(.33,.57,.06)+.021*vec3(ridge,warp.x)).rgb-.5;
     vec2 ch=texture(noise,vec3(x*.86+warp*.018+.014*a0.xy,.17*q.y)).rg-.5;
     vec2 he=texture(noise,vec3(x*2.18+ch*.079,.61*q.y)).rg-.5;
     vec2 jag=x+.018*warp+.009*ch+.002*he;
     vec2 folds=vec2(bar.x+.012*ch.x+.003*he.x,bar.y+.007*a0.y+.0012*he.y);
     vec2 sandy=vec2(.715*jag.x-.57*jag.y,.45*jag.x+.61*jag.y+.28*q.y)+.28*folds;
     vec4 crag=mix(texture2D(veins,folds*vec2(.65,1.16)),texture2D(veins,sandy*1.44),.69)-.5;
     vec2 scree=texture2D(veins,turn*sandy*vec2(2.51,3.6)).ba-.5;
     float stria=texture2D(rockScan,folds*vec2(16.,33.)).g-.42;
     float cut=abs(.73*ch.x+.28*he.y+.31*crag.b+.23*depth);
     float mossy=smoothstep(-.04,.18,cut+.077*grain.x);
     float geo=sat(.13+(1.-normal.y)*1.86+.27*scarp-.38*depth+.19*he.x+.1*grain.x);
     float jagged=smoothstep(.155,.56,geo-.25*ch.y+.12*grain.r+.55*crag.a-.22*mossy);
     float chips=clamp(.77*crag.b+.48*crag.a+.52*stria+.29*scree.x+.24*ch.y+.19*he.y,-.56,.59);
     vec3 exposed=mix(vec3(.108,.12,.149),vec3(.408,.38,.339),sat(.47+.75*chips+.51*stria+.24*ledge-.24*rain));
     exposed*=clamp(1.+.52*chips+.47*depth+.29*he.x,.39,1.67);
     moss=mix(moss,exposed,.69);
     turf=mix(turf,exposed,.81*jagged);
     vec2 tufts=texture2D(veins,turn*(x*1.59+.069*ch+.037*he)).ba-.5;
     float grassLight=clamp(.99+.37*tufts.g+.35*tufts.r+.37*he.g+.33*ch.x+.26*crag.a+.53*depth-.15*rain,.45,1.67);
     turf*=grassLight;
     float cushion=smoothstep(.055,.283,.53*warp.y+.63*field.x+.36*tufts.x+.48*ch.y+.29*depth);
     turf=mix(turf,turf*vec3(1.22,1.12,.78)+vec3(.043,.032,.007),alluvium*cushion);
     vec3 rough=vec3(he.x*.17+crag.r*.48+.16*ch.x,ch.y*.18,he.y*.17+crag.g*.48+.16*ch.y);
     micro=normalize(micro+rough*(.46+.54*geo));
     vec3 N1=normalize(mix(micro,normal,.04)+vec3(ripple.x,.11*warp.x,ripple.y)*(.057+.2*(1.-grow)));
     float diffuse=pow(sat(dot(N1,L)),.83)*sun;
     vec3 sky=vec3(.491,.598,.72)*(.84+.24*N1.y)*(.56+.44*ao);
     vec3 noon=mix(vec3(1.036,.952,.741),vec3(1.33,.68,.378),low);
     vec3 albedo=mix(moss,turf,grow);
     vec3 color=albedo*(sky+noon*diffuse);
     color*=clamp(.974+.17*ridge.x+.18*field.x+.28*depth-.106*rain,.56,1.16);
     color*=clamp(1.+.27*chips+.19*tufts.y+.19*scree.y+.16*a0.y,.51,1.51);
     float meadow=1.-smoothstep(.21,.79,geo);
     float sheen=sat(.46+.57*grain.y+.52*ridge.x+.43*field.y+.4*he.x);
     vec3 sunlight=mix(vec3(.74,.85,.91),vec3(1.05,1.09,.98),sheen);
     color*=mix(vec3(.93,.938,.961),sunlight,meadow);
     return mix(old,color,amount*(.47+.35*strength));
   }
`;var{sin:es,cos:_d,floor:Md,min:wd,max:Sd,hypot:Ey,imul:bd}=Math;function ao(s,e,t){let n=wd(1,Sd(0,(t-s)/(e-s)));return n*n*(3-2*n)}function w0(s,e){let t=bd(s,73856093)^bd(e,19349663)^5490091;return()=>(t=bd(t,1664525)+1013904223|0,(t>>>0)/4294967296)}function Ty(s,e){let t=[],n=[],i=[],r=w0(453,902);function o(a,c,l,h,u,d){return t.push(a,c,l),n.push(h,u,d),t.length/3-1}for(let a=0;a<3;a++){let c=a*2.399963,l=a?.86*_d(c):.23,h=a?.44*es(c):.01,u=.27+r()*.15;if(e){for(let f=0;f<3;f++){let m=r()*6.283,v=_d(m),g=es(m),p=l+.23*v,x=h+.21*g,_=f===0?.034:.069,y=f===0?u+.24:u+.071,M=o(p-g*_,-.04,x+v*_,0,.54,0);o(p+g*_,-.04,x-v*_,0,.69,.14),o(p+.21*v,y,x+.15*g,1,1.21,f===0?1:.39),i.push(M,M+1,M+2)}continue}let d=o(l+.07,u,h-.04,1,1.13,r()*.34);for(let f=0;f<6;f++){let m=1.047198*f+.35*r()+c,v=.68+.38*r(),g=l+_d(m)*v,p=h+es(m)*v*.68;o(g,-.09,p,0,.63+.15*r(),.04),i.push(d,d+1+f,d+1+(f+1)%6)}}return[new s.Float32BufferAttribute(t,3),new s.Float32BufferAttribute(n,3),new s.Uint16BufferAttribute(i,1)]}var Cy=`
  uniform sampler2D shade,habitat;
  uniform vec3 L;
  uniform float t,dusk;
  uniform vec4 fade;
  attribute vec4 site,habit;
  attribute vec3 tip;
  varying vec3 albedo;
  void main(){
    vec3 v=site.xyz-cameraPosition*1000.;
    float d=length(v);
    float width=smoothstep(fade.x,fade.y,d)*(1.-smoothstep(fade.z,fade.w,d));
    // The closest land grid switches from 12.5 to 25 m above 1800 m.
    width*=1.-smoothstep(1.62,1.79,cameraPosition.y);
    if(width<.002){gl_Position=vec4(2.,2.,2.,1.);return;}
    float sn=sin(habit.z),cs=cos(habit.z);
    vec2 off=mat2(cs,sn,-sn,cs)*position.xz*site.w*width;
    float gust=sin(dot(site.xz,vec2(.136,.097))-.89*t+habit.w*1.7);
    float bend=.11+gust*.046+.035*sin(t*1.72+habit.z);
    // The outer crown represents a contiguous stand, not a larger plant.
    float h=position.y*clamp(site.w,.57,1.37)*width;
    off+=vec2(.82,.57)*bend*tip.x*width;
    // Use a tangent base even on a tilted crown. The grass tips grow up.
    h-=dot(off,habit.xy)+.026*(1.-width);
    gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*(v+vec3(off.x,h,off.y))*.001,1.);
    vec3 n=normalize(vec3(habit.x,1.,habit.y));
    vec2 uv=(site.xz*.001+12.)/vec2(96.,60.);
    vec2 occ=textureLod(shade,vec2(uv.x,1.-uv.y),0.).rg;
    float sky=smoothstep(-.044,.145,L.y);
    float baked=smoothstep(.921,.997,dot(L,vec3(-.648,.527,-.578)));
    float sun=sky*mix(1.,smoothstep(.1,.89,occ.r),baked)*max(0.,dot(n,L));
    vec3 lit=vec3(.49,.59,.736)*(.44+.54*smoothstep(.02,.95,occ.g));
    lit+=sun*mix(vec3(1.35,.69,.36),vec3(1.06,.948,.78),smoothstep(.02,.61,L.y));
    vec4 standData=textureLod(habitat,site.xz*vec2(1.,-1.)/102.4+.5,1.);
    vec3 grass=mix(vec3(.157,.213,.103),vec3(.341,.309,.158),.65*standData.g+.35*habit.w);
    grass*=.75+.43*standData.b;
    grass=mix(grass,vec3(.51,.435,.225),tip.z*.61);
    albedo=grass*lit*(tip.y+.034*gust*tip.x)*mix(vec3(1.),vec3(.23,.34,.54),dusk);
  }`,Ry=`
  varying vec3 albedo;
  void main(){gl_FragColor=vec4(albedo,1.);}`;function Py(s,e,t,n,i,r){let o=r?16:8,a=o*12.5,c=r?2:i?3:4,l=o*o*c*c,h=r?i?[[255,339,494,737]]:[[396,528,809,1090]]:i?[[19,44,237,355]]:[[19,44,367,550],[13,34,124,181]],u=h[0][3],d=new s.Group;d.name=r?"Krossá · heather stands":"Krossá · subalpine tussocks",e.add(d);let f=new Map,m=[],v=h.map((w,A)=>({shape:Ty(s,A>0),end:w[3]*.001,mat:new s.ShaderMaterial({vertexShader:Cy,fragmentShader:Ry,side:s.DoubleSide,uniforms:{...t,fade:{value:new s.Vector4(...w)}}})}));function g(){let w=new s.InstancedBufferAttribute(new Float32Array(4*l),4).setUsage(s.DynamicDrawUsage),A=new s.InstancedBufferAttribute(new Float32Array(4*l),4).setUsage(s.DynamicDrawUsage),C=new s.Sphere,D=v.map(({shape:N,mat:W})=>{let k=new s.InstancedBufferGeometry;return k.setAttribute("position",N[0]),k.setAttribute("tip",N[1]),k.setIndex(N[2]),k.setAttribute("site",w),k.setAttribute("habit",A),k.boundingSphere=C,new s.Mesh(k,W)});return{site:w,habit:A,sphere:C,meshes:D}}let p=[{},{}];function x(w,A){let C=w*a,D=A*a;if(Math.abs(C+a*.5-5e4)<4120&&Math.abs(D+a*.5-13692)<3760)return null;let N=m.pop()||g(),{site:W,habit:k,sphere:J,meshes:ae}=N,Y=0,G=1/0,ce=-1/0,ne=w0(w,A);for(let ve=0;ve<o;ve++)for(let ue=0;ue<o;ue++){let oe=C+ue*12.5,me=D+ve*12.5;for(let q=0;q<2;q++){let Z=p[q],we=q?9.375:3.125,Fe=1e3*n((oe+we)*.001,(me+we)*.001,Z),Ne=Z.x*Z.x+Z.z*Z.z;Z.y=Fe,Z.ok=Fe>3&&Fe<1190&&Z.stream<.235&&Ne<.69,Z.ok&&(Z.cover=ao(3,37,Fe)*(1-ao(660,1190,Fe))*(1-ao(.1,.235,Z.stream))*(1-ao(.083,.69,Ne)),Z.angle=Math.atan2(-Z.x,Z.z))}if(!(!p[0].ok&&!p[1].ok))for(let q=0;q<c;q++)for(let Z=0;Z<c;Z++){let we=(Z+.033+.934*ne())*12.5/c,Fe=(q+.033+.934*ne())*12.5/c,Ne=we+Fe>=12.5?1:0,He=p[Ne];if(!He.ok)continue;let We=oe+we,L=me+Fe,_e=Ne?9.375:3.125,Me=He.y-(we-_e)*He.x-(Fe-_e)*He.z,$=Sd(Math.abs(We-5e4)/5150,Math.abs(L-13692)/4750);if($<.826||(We-41100)**2+(L-12544)**2<80**2)continue;let ee=es(.051*We-.038*L+es(.162*L+.023*We)),de=es(Me*.93+.202*L+.064*We+1.84*ee),fe=.5+.223*ee+.18*de+.149*es(.31*We+.18*L+1.3*es(.13*We-.21*L));if(ne()>He.cover*ao(.826,1,$)*(.167+.96*fe))continue;let pe=(.73+.76*ne())*(.65+.91*fe)*(r?1.95:i?1.14:1);W.setXYZW(Y,We,Me,L,pe),k.setXYZW(Y++,He.x,He.z,He.angle+(ne()-.5)*2.06,ao(.06,.94,.81-.67*fe+.46*(ne()-.5)+Me*18e-5)),G=wd(Me,G),ce=Sd(Me,ce)}}if(!Y)return m.push(N),null;J.center.set((C+a*.5)*.001,(ce+G)*5e-4,(D+a*.5)*.001),J.radius=Ey(a*71e-5,(ce-G)*5e-4)+.012,W.needsUpdate=k.needsUpdate=!0;for(let ve of ae)ve.geometry.instanceCount=Y,d.add(ve);return N}let _=u/a+1.42,y=Math.ceil(_),M,S,b=!1;function T(w,A,C){M=w,S=A,b=!1;for(let[D,N]of f){let W=Md(D/4096),k=D-4096*W;(W-w)**2+(k-A)**2<=_*_||(N&&(d.remove(...N.meshes),m.push(N)),f.delete(D))}for(let D=w-y;D<=w+y;D++)for(let N=A-y;N<=A+y;N++){if((D-w)**2+(N-A)**2>_*_)continue;let W=D*4096+N;if(!f.has(W)){if(!C){b=!0;return}f.set(W,x(D,N)),C--}}}return{update(w,A){let C=w.position;if(d.visible=!1,C.x<31||C.x>67||C.z<2||C.z>22||C.y<=0||C.y>(r?2.63:2.35))return;let D=Md(C.x*1e3/a),N=Md(C.z*1e3/a),W=C.y>=wd(1.79,1.19+u*.001);if((b||M!==D||S!==N)&&T(D,N,W?r?9:11:1/0),!W){d.visible=!0;for(let k of f.values())if(k){let J=k.sphere.distanceToPoint(C);for(let ae=0;ae<v.length;ae++){let Y=v[ae];k.meshes[ae].visible=J<Y.end&&J+2*k.sphere.radius>Y.mat.uniforms.fade.value.x*.001}}}},dispose(){e.remove(d);for(let w of[...f.values(),...m])if(w)for(let A of w.meshes)A.geometry.dispose();for(let w of v)w.mat.dispose()}}}function S0(s,e,t,n){let i=!!globalThis.matchMedia?.("(pointer: coarse)").matches,r=[!1,!0].map(o=>Py(s,e,t,n,i,o));return{update(o,a){for(let c of r)c.update(o,a)},dispose(){for(let o of r)o.dispose()}}}function A0(s){function n(d){let f=d|0;return()=>((f=Math.imul(1664525,f)+1013904223|0)>>>0)/4294967296}let i=s.MathUtils.smoothstep;function r(){let d=n(14087),f=Float32Array.from({length:65536},d);function m(x,_){let y=Math.floor(x),M=Math.floor(_),S=y&255,b=M&255,T=y+1&255,w=M+1&255,A=(x-y)**2*(3-2*(x-y)),C=(_-M)**2*(3-2*(_-M));return(1-C)*((1-A)*f[256*b+S]+A*f[256*b+T])+C*((1-A)*f[256*w+S]+A*f[256*w+T])}let v=new Uint8Array(512*512*4),g=x=>Math.round(255*Math.min(1,Math.max(0,x)));for(let x=0;x<512;x++)for(let _=0;_<512;_++){let y=(_+.5)*102.4/512-51.2,M=(x+.5)*102.4/512-51.2,S=y+.24*M,b=M-.11*y,T=m(S*.062+7,b*.086),w=m(S*.22,b*.44+2),A=m(S*1.05,b*.72),C=b+1.74*w+.52*A+1.85*T,D=m(S*.081+13,(b+.95*T+.57*w+.13*A)*.83),N=m(S*.42+4,C*1.61+35),W=m(S*.099+54,b*.22+72),k=i(.27*T+.19*W+.43*D+.11*A,.235,.723),J=.1*T+.14*w+.35*D+.11*A+.13*N+.17*m(y*2.29,M*2.37),ae=i(J,.246,.692),Y=i(.37*m(S*.055,b*.063+3)+.15*W+.41*D+.07*N,.24,.77),G=4*(_+512*x);v[G]=g(ae),v[G+1]=g(.06+.87*k+.13*(N-.5)),v[G+2]=g(Y),v[G+3]=g(.56*w+.3*A+.14*N)}let p=new s.DataTexture(v,512,512);return p.wrapS=p.wrapT=s.RepeatWrapping,p.magFilter=s.LinearFilter,p.minFilter=s.LinearMipmapLinearFilter,p.generateMipmaps=!0,p.needsUpdate=!0,p}let o=`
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
`;function a(d,f,m,v){let g=n(m),p=[],x=[],_=[],y=[];for(let S=0;S<f;S++){let b=S*2.399963+g()*.95,T=Math.cos(b),w=Math.sin(b),A=Math.sqrt(g()),C=.14+.185*g()+.084*(1-A),D=g()<.071,N=D?.345+g()*.109:C,W=D?.04+g()*.24:.11+.33*g()+.48*A*A,k=D?.025:.032+.33*A*A+.22*g(),J=(g()-.5)*2.9,ae=(g()-.5)*1.14,Y=(D?81e-5:.0022+.0021*g())*v,G=D?.99:g(),ce=.68+.57*g(),ne=T*A*.068*v,ve=w*A*.068*v,ue=p.length/3;for(let oe=0;oe<=d;oe++){let me=oe/d,q=N*W*me*(.16+.84*me),Z=b+ae*me*me,we=ne+Math.cos(Z)*q,Fe=ve+Math.sin(Z)*q,Ne=N*(me-k*me*me*me*me)-.019*(1-me),He=Z+J*me,We=Y*(.91+.28*Math.sin(3.8*me))*(1-.56*me);D&&(We=Y*(.76+1.95*i(me,.72,.83)));for(let _e of oe===d?[0]:[-1,1])p.push(we,Ne,Fe),x.push(me,G,ce,S*.582),_.push(-Math.sin(He),Math.cos(He),_e*We,_e);if(oe===d)break;let L=ue+2*oe;y.push(L,L+1,L+2),oe<d-1&&y.push(L+1,L+3,L+2)}}let M=new s.BufferGeometry;return M.setAttribute("position",new s.Float32BufferAttribute(p,3)),M.setAttribute("leaf",new s.Float32BufferAttribute(x,4)),M.setAttribute("edge",new s.Float32BufferAttribute(_,4)),M.setIndex(y),M}let c=`
  attribute vec4 origin, traits;
  attribute vec4 leaf, edge;
  uniform vec2 fade;
  uniform sampler2D shadeField, clouds;
  uniform vec3 airSun;
  uniform float px;
  varying vec3 dye;
  varying vec2 fold;
  #include <fog_pars_vertex>
  ${o}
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
`,l=`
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
`;function h(d,f,m,v,g,p){let[x,_,y,M,S,b,T]=g,w=a(y,M,7021+251*p,T),A=new s.ShaderMaterial({side:s.DoubleSide,fog:!f.atlas,vertexShader:c,fragmentShader:l,defines:f.atlas?{ATLAS_MEADOW:1}:{},uniforms:{...s.UniformsUtils.clone(s.UniformsLib.fog),dusk:f.dusk||{value:0},stand:{value:f.stand},windClock:m,px:v,airSun:f.atmosphere.uniforms.airSun,clouds:f.grassCloud,shadeField:f.grassShade,fade:{value:new s.Vector2(S,b)}}}),C=new Map,D=[],N=Math.floor(x*x*_),W=new s.Group;W.name="Meadow / "+b+" m",d.add(W);function k(ce,ne){let ve=n(Math.imul(ce,73856093)^Math.imul(ne,19349663)^Math.imul(1371+p,5711)),ue=D.pop(),oe=ue?ue.geometry:new s.InstancedBufferGeometry,me=Math.round(Math.sqrt(N)),q=Math.ceil(N/me);if(!ue){for(let L in w.attributes)oe.setAttribute(L,w.attributes[L]);oe.setIndex(w.index);for(let L of["origin","traits"])oe.setAttribute(L,new s.InstancedBufferAttribute(new Float32Array(q*me*4),4).setUsage(s.DynamicDrawUsage));oe.boundingSphere=new s.Sphere}let Z=oe.attributes.origin,we=oe.attributes.traits,Fe=0,Ne=1/0,He=-1/0;for(let L=0;L<q*me;L++){let _e=(ce+(L%me+ve())/me)*x,Me=(ne+((L/me|0)+ve())/q)*x,$=f.cover(_e,Me);if($<.04||ve()>1.16*$)continue;let ee=f.height(_e,Me),de=(f.height(_e+.13,Me)-ee)/.13,fe=(f.height(_e,Me-.13)-ee)/.13;if(de*de+fe*fe>.86)continue;let pe=ve()*6.283185,Re=Math.sqrt(((_e+4)*.6)**2+(Me-16.25)**2),De=.82+.18*i(Re,.1,.62),I=(.78+.46*ve())*(.56+.49*$)*De*(p===4?.63:1);Z.setXYZW(Fe,_e,ee,-Me,I),we.setXYZW(Fe++,Math.cos(pe),Math.sin(pe),de,fe),Ne=Math.min(ee,Ne),He=Math.max(ee,He)}let We=ue||new s.Mesh(oe,A);return Fe?(oe.instanceCount=Fe,Z.needsUpdate=we.needsUpdate=!0,oe.boundingSphere.center.set((ce+.5)*x,(Ne+He)*.5,-(ne+.5)*x),oe.boundingSphere.radius=Math.hypot(x*.71,(He-Ne)*.5)+1.03,W.add(We),We):(D.push(We),null)}let J,ae,Y=Math.ceil(b/x+.52),G=ce=>{let ne=f.atlas?1e3:1,ve=ce.position.x*ne,ue=-ce.position.z*ne;if(W.visible=ce.position.y*ne-f.height(ve,ue)<b+2,!W.visible)return;let oe=Math.floor(ve/x),me=Math.floor(ue/x);if(!(J===oe&&ae===me)){J=oe,ae=me;for(let[q,Z]of C){let we=Math.round(q/1e5),Fe=q-we*1e5;Math.hypot(we-oe,Fe-me)<=b/x+1.42||(Z&&(W.remove(Z),D.push(Z)),C.delete(q))}for(let q=-Y;q<=Y;q++)for(let Z=-Y;Z<=Y;Z++){if(Math.hypot(q,Z)>b/x+1.42)continue;let we=oe+q,Fe=me+Z,Ne=we*1e5+Fe;C.has(Ne)||C.set(Ne,k(we,Fe))}}};return G.dispose=()=>{for(let ce of[...C.values(),...D])ce&&ce.geometry.dispose();A.dispose(),w.dispose(),d.remove(W)},G}function u(d,f,m){f.stand=r(),f.grassShade={value:null},f.grassCloud={value:null};let v={value:6e-4},g=[[2,23,8,21,4.6,6.45,1.14],[4,17,6,19,10.8,15.8,1.38],[7,10.6,5,17,23,34,1.98],[14,3.7,3,17,39,65,2.61],[4,27,5,17,6,10.1,1.73]],p=f.atlas&&globalThis.matchMedia?.("(pointer: coarse)").matches,x=g.map((y,M)=>{let S=y.slice();return p&&(S[1]*=.56,S[6]*=1.21),h(d,f,m,v,S,M)}),_=y=>{v.value=2/(Math.max(700,innerHeight)*y.projectionMatrix.elements[5]);for(let M of x)M(y)};return _.dispose=()=>{x.forEach(y=>y.dispose()),f.stand.dispose()},_}return{grassesGLSL:o,addMeadow:u}}var zc=(s,e,t)=>{let n=Math.max(0,Math.min(1,(t-s)/(e-s)));return n*n*(3-2*n)};function E0(s,e,t,n){let i=new s.Group;i.name="Krossá / floodplain grass",i.scale.setScalar(.001),e.add(i);let r={},o={atlas:!0,dusk:t.dusk,atmosphere:{uniforms:{airSun:t.L}},height:(h,u)=>1e3*n(h*.001,-u*.001),cover(h,u){let d=h*.001,f=-u*.001;if(Math.max(Math.abs(d-50)/5.15,Math.abs(f-13.692)/4.75)<.835||(d-41.1)**2+(f-12.54)**2<.076**2||(d-17.41)**2+(f-20.934)**2<.086**2)return 0;let m=n(d,f,r);if(m<.003||m>=1.22||r.stream>=.24)return 0;let v=1/Math.sqrt(1+r.x**2+r.z**2),g=zc(.003,.035,m)*(1-zc(.66,1.22,m))*zc(.77,.959,v)*(1-zc(.09,.24,r.stream)),p=Math.sin(.31*h-.18*u+1.3*Math.sin(.13*h+.21*u)),x=.49+.2*p+.18*Math.sin(.11*h+.21*u+.8*p)+.12*Math.sin(.57*h+1.72*u)+.13*r.z;return g*(.53+.46*zc(.06,.72,x))}},a={value:0},{addMeadow:c}=A0(s),l=c(i,o,a);return o.grassCloud.value=t.moss.value,o.grassShade.value=t.shade.value,t.habitat={value:o.stand},{update(h,u){let d=h.position,f=1e3*(d.y-n(d.x,d.z));i.visible=f<70&&f>-.7&&d.y>0&&d.y<1.3&&d.x>-12&&d.x<84&&d.z>-12&&d.z<48&&(Math.abs(d.x-50)>4.19||Math.abs(d.z-13.692)>3.87),i.visible&&(a.value=u,l(h))},dispose(){l.dispose(),e.remove(i)}}}function T0(s=.45){let n=3+12*Math.max(0,Math.min(1,s)),i=[],r=Math.log(120/.65)/15;for(let c=0;c<16;c++){let l=120*Math.exp(-c*r),h=2*Math.PI/l,u=Math.sqrt(9.81*h*Math.tanh(h*8)),d=Math.sqrt(9.81*h*Math.exp(-r/2)),f=Math.sqrt(9.81*h*Math.exp(r/2)),m=.0081*9.81*9.81/Math.pow(u,5)*Math.exp(-.74*Math.pow(9.81/(n*u),4));for(let v=0;v<2;v++){let p=.2+(.15+.38*c/15)*(v===0?-1:1)+Math.sin(c*2.399+v)*.12,x=Math.sqrt(Math.max(0,m*(f-d)));i.push({x:Math.cos(p),z:Math.sin(p),k:h,omega:u,amplitude:x,phase:(c*2+v)*2.39996323+Math.sin(c*4.37+v)*2})}}let o=Math.sqrt(i.reduce((c,l)=>c+l.amplitude*l.amplitude/2,0)),a=.17/Math.max(1e-4,o);for(let c of i)c.amplitude*=a;return i}var C0=`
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
`;function R0(s){return T0(s).map((e,t)=>{let n=Math.atan2(e.z,e.x)+.29*Math.sin(87.471*t+1.23),i=e.k*Math.exp(.154*Math.cos(t*57.382+1.23));return{...e,k:i,x:Math.cos(n),z:Math.sin(n),omega:Math.sqrt(9.81*i*Math.tanh(8*i))}})}var co=C0+`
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
`;function Iy(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}function P0(s){let t=Iy(741021),n=new Float32Array(256*256),i=new Float32Array(256*256),r=new Uint8ClampedArray(256*256*4),o=c=>c*c*(3-2*c);for(let c=8;c<=128;c*=2){let l=Float32Array.from({length:c*c},()=>t()-.5);for(let h=0;h<n.length;h++){let u=h%256*c/256,d=(h>>8)*c/256,f=Math.floor(u),m=(f+1)%c,v=Math.floor(d)*c,g=(v+c)%l.length,p=o(u-f),x=o(d-Math.floor(d)),_=(l[v+f]*(1-p)+l[v+m]*p)*(1-x)+(l[g+f]*(1-p)+l[g+m]*p)*x;n[h]+=_*8/c,i[h]+=_*(c<32?.18:.56)}}for(let c=0;c<n.length;c++){let l=c&65280;r[4*c]=128+780*(n[l|c+1&255]-n[l|c-1&255]),r[4*c+1]=128+780*(n[c+256&65535]-n[c-256&65535]),r[4*c+2]=128+225*n[c],r[4*c+3]=128+208*i[c]}let a=new s.DataTexture(new Uint8Array(r.buffer),256,256);return a.wrapS=a.wrapT=s.RepeatWrapping,a.magFilter=s.LinearFilter,a.minFilter=s.LinearMipmapLinearFilter,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}function I0(s){let t=new Float32Array(262144),n=1743;for(let a=4;a<=256;a*=2){let c=Float32Array.from({length:a*a},()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296-.5);for(let l=0;l<512;l++)for(let h=0;h<512;h++){let u=h*a/512,d=l*a/512,f=u|0,m=d|0,v=(f+1)%a,g=(m+1)%a;u-=f,d-=m,u*=u*(3-2*u),d*=d*(3-2*d),t[l*512+h]+=((c[m*a+f]*(1-u)+c[m*a+v]*u)*(1-d)+(c[g*a+f]*(1-u)+c[g*a+v]*u)*d)*(4/a)**.82}}let i=new Uint8ClampedArray(4*512*512),r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<512*512;a++)i[a*4]=128+165*t[a],i[a*4+1]=59+r()*96;for(let a=0;a<6400;a++){let c=r()*512,l=r()*512,h=1.45+r()**3*7.3,u=r()*Math.PI,d=Math.cos(u)/h,f=Math.sin(u)/h,m=1+r()*.97,v=66+r()**1.75*118,g=r()*.29-.14;for(let p=Math.floor(l-1.32*h);p<=l+1.32*h;p++)for(let x=Math.floor(c-1.32*h);x<=c+1.32*h;x++){let _=(x-c)*d+(p-l)*f,y=((p-l)*d-(x-c)*f)*m,M=_*_+y*y+g*_*y*3;if(M>1.55)continue;let S=((p+512)%512*512+(x+512)%512)*4+1;M>1?i[S]*=.56+.8*(M-1):i[S]=v*(1.3-.54*M+.41*(x-c-p+l)/h+.22*r())}}let o=new s.DataTexture(new Uint8Array(i.buffer),512,512,s.RGBAFormat);return o.wrapS=o.wrapT=s.RepeatWrapping,o.minFilter=s.LinearMipmapLinearFilter,o.magFilter=s.LinearFilter,o.generateMipmaps=!0,o.needsUpdate=!0,o}function D0(s){let n=new Float32Array(262144),i=new Float32Array(512*512),r=2111919,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,a=new Uint8ClampedArray(4*512*512);for(let l=0;l<n.length;l++)i[l]=.23+.17*o();for(let[l,h,u]of[[5700,1.2,3.7],[1030,3.7,8.1],[222,8.1,17.7]])for(let d=0;d<l;d++){let f=512*o(),m=512*o(),v=h+(u-h)*o()**2,g=Math.PI*(o()-.5)*.85,p=.47+.49*o(),x=Math.sin(g),_=Math.cos(g),y=.14+.78*o()**1.82,M=v*(.34+.36*o());for(let S=Math.floor(f-v);S<=f+v;S++)for(let b=Math.floor(m-v);b<=m+v;b++){let T=(S-f)/v,w=(b-m)/v,A=_*T+x*w,C=(_*w-x*T)/p,D=1-A*A-C*C*(1+.23*A);if(D<=0)continue;let N=(S&511)+512*(b&511),W=M*Math.sqrt(D);W<=n[N]||(n[N]=W,i[N]=y*(.85+.14*o()+.11*A))}}for(let l=0;l<n.length;l++){let h=4*l,u=l&-512,d=n[u|l-1&511],f=n[u|l+1&511],m=n[l-512&n.length-1],v=n[l+512&n.length-1],g=Math.max(.21,1-.23*Math.max(0,d+f+m+v-4*n[l]));a[h]=128+68*(d-f),a[h+1]=128+68*(m-v),a[h+2]=255*i[l]*g,a[h+3]=22*n[l]}let c=new s.DataTexture(new Uint8Array(a.buffer),512,512);return c.wrapS=c.wrapT=s.RepeatWrapping,c.magFilter=s.LinearFilter,c.minFilter=s.LinearMipmapLinearFilter,c.generateMipmaps=!0,c.needsUpdate=!0,c}var L0=co+`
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
`;function N0(s){let n=2*Math.PI,i=new Float32Array(16384),r=new Float32Array(16384),o=11947379,a=()=>((o=Math.imul(o,1664525)+1013904223)>>>0)/4294967296;for(let p=0;p<128;p++)for(let x=1;x<128/2;x++){let _=p<64?p:p-128,y=Math.hypot(x,_);if(y<3||y>56)continue;let M=Math.atan2(_,x),S=.34+.28*y/56,b=y/7.5,T=Math.sqrt(-Math.log(a()+1e-9)*Math.exp(-1.3/(b*b*b*b)-.5*(M/S)**2))/b**2,w=a()*n,A=p*128+x,C=(128-p)%128*128+128-x;i[A]=i[C]=T*Math.cos(w),r[A]=T*Math.sin(w),r[C]=-r[A]}let c=Float32Array.from({length:128},(p,x)=>Math.sin(n*x/128)),l=Float32Array.from({length:128},(p,x)=>Math.cos(n*x/128));function h(p,x){for(let _=1,y=0;_<128;_++){let M=64;for(;y&M;M>>=1)y^=M;if(y^=M,_<y){let S=p+_*x,b=p+y*x,T=i[S],w=r[S];i[S]=i[b],r[S]=r[b],i[b]=T,r[b]=w}}for(let _=1;_<128;_*=2)for(let y=0;y<128;y+=2*_)for(let M=0;M<_;M++){let S=p+(y+M)*x,b=S+_*x,T=M*128/(2*_),w=i[b]*l[T]-r[b]*c[T],A=r[b]*l[T]+i[b]*c[T];i[b]=i[S]-w,r[b]=r[S]-A,i[S]+=w,r[S]+=A}}for(let p=0;p<128;p++)h(p*128,1),h(p,128);let u=new Uint8Array(16384*4),d=(p,x)=>i[(x&127)*128+(p&127)],f=p=>Math.max(0,Math.min(255,Math.round(128+39*p))),m=0;for(let p=0;p<16384;p++)m+=i[p]*i[p];let v=Math.sqrt(m/16384);for(let p=0;p<128;p++)for(let x=0;x<128;x++){let _=(p*128+x)*4,y=d(x-1,p),M=d(x+1,p),S=d(x,p-1),b=d(x,p+1),T=d(x,p);u[_]=f((M-y)/(.96*v)),u[_+1]=f((b-S)/(.96*v)),u[_+2]=f(T/v),u[_+3]=f((4*T-y-M-S-b)/(.66*v))}let g=new s.DataTexture(u,128,128,s.RGBAFormat);return g.magFilter=s.LinearFilter,g.minFilter=s.LinearMipmapLinearFilter,g.wrapS=g.wrapT=s.RepeatWrapping,g.generateMipmaps=g.needsUpdate=!0,g.anisotropy=4,g}function U0(){let s=v=>Math.max(0,Math.min(1,v)),e=(v,g,p)=>v+(g-v)*p,t=v=>s(v)**2*(3-2*s(v)),n=(v,g,p)=>t((p-v)/(g-v)),{sin:i,cos:r,sqrt:o,hypot:a,exp:c,abs:l}=Math,h=57381,u=()=>(h=Math.imul(1664525,h)+1013904223>>>0)/4294967296,d=new Uint8Array(256*256*4);for(let v=0;v<d.length;v++)d[v]=Math.floor(256*u());function f(v,g){let p=Math.floor(v),x=Math.floor(g),_=(p&255)*4,y=(p+1&255)*4,M=(x&255)*1024,S=(x+1&255)*1024,b=v-p,T=g-x,w=b*b*(3-2*b),A=T*T*(3-2*T);return e(e(d[_+M],d[y+M],w),e(d[_+S],d[y+S],w),A)/127.5-1}function m(v,g){let p=f(v*.009+6,g*.009),x=f(g*.023,v*.023+3),_=f(v*.061,g*.061),y=f(v*.167,g*.167),M=29*p+14*x+6*_+2.5*y,S=v-63,b=g+1e3,T=a(S,b),w=a(.93*S+.21*b+.55*M,b-.27*M)+2.7*i(v*.093+g*.033)+2*_,A=Math.abs(v+32*i(g*.016)+M*.95+8),C=-5+3*p+2*x+2*_+y;C-=8.6*n(200,62,a(v-26,g+248)+M),C+=3.9*n(170,47,a(v,g)+M)-1.98*n(235,60,a(v,g)),C-=36*n(-302,-473,g)*n(-838,-638,g)*n(119,31,A);let D=l(v-23+35*i(.012*g)+M);if(C-=36*n(230,470,D),C+=n(155,32,l(D-174))*(4.4+5.8*p+2.46*x+1.4*_),C+=n(-420,-482,g)*n(-755,-616,g)*n(110,36,l(D-175))*12,C+=26*n(61,18,l(D-152))*n(-393,-441,g)*n(-727,-601,g),C-=n(-603,-790,g)*36,T<590){let ne=n(65,13,l(S-.53*b+.67*M+17))+.82*n(57,2,l(b+.21*S-.43*M-79)),ve=w-173+18*i(.021*v+.013*g)+.49*M,ue=.48+.52*i((g-.12*v)*.29+.62*_+.034*M),oe=n(71,15,l(ve)),me=n(49,1,l(w-354+1.33*M+29*i(.022*g))),q=-19+4.9*p+3.1*x+2.46*_+1.18*y;q+=n(122,46,l(ve))*(7.2+2.6*x),q+=oe*(11.46+1.63*p+.5*_-2.3*ue),q+=me*(18.8+3.6*p+2.55*_+2.7*ue),q-=ne*(9*oe+15*me),q-=n(299,451,w+.38*M)*(25+8*p),q-=n(38,1,l(w-96-.21*M))*7;let Z=w+.18*M-5*i(.028*v);q-=n(133,112,Z)*(19+8*x),q-=n(109,90,Z+2*_+1.6*y)*(63+7*_),q-=n(89,59,Z)*41,C=e(C,q,n(590,396,T))}if(C>-28&&C<0){let ne=f(v*.036+2.8*p,g*.027+.23*x),ve=n(.36,.013,l(ne+.15*x)),ue=n(-.19,.55,ne+.42*_+.15*y),oe=n(.1,2.65,-C)*n(28,15,-C);C+=oe*(ue*Math.min(-.57*C,5.9)+1.12*_+.51*y-3.2*ve)}let N=l(v-29*i(g*.014)+M*1.8)-308-65*i(.008*g);N-=n(-488,-938,g)*440;let W=n(0,144,N)*n(370,193,N);N>0&&(C=Math.max(C,-12+W*(115+39*p+23*x+12*_+5*y))),g<-1340&&(C+=n(-1340,-1550,g)*Math.max(0,67+75*p+26*x+11*_)),C-=33*n(213,314,g);let k=g+711,J=64*i(k*.0057)+39*i(k*.0127-.26),ae=a((v-J)*1.16,k+.096*v),Y=f(v*.003+.62,g*.0045)*119+1.62*M+46*i(.017*v+.006*g),G=941-ae+Y*n(1055,750,ae),ce=n(0,142,G)*n(0,153,Math.min(989-l(v),g+1718,302-g));return ce<1&&(C=e(-102+7*p+13*x,C,ce)),C>-.43&&T<307?C*.19-.35:C}return{bed:m,n:f,rnd:u,texels:d}}var F0=`
    uniform sampler2D seafloor;
    uniform float shelfVisibility;
    vec2 shelfMetres(vec2 x){return 1000.*(x-vec2(23.937,36.5));}
    float shelfCover(vec2 x){
      vec2 r=abs(x-vec2(0.,-712.5));
      return shelfVisibility*(1.-smoothstep(885.,1005.,max(r.x,r.y)));
    }
    vec3 shelfAt(vec2 x){
      // Inverse of the non-uniform mesh spacing.
      float q=abs(x.x),u=q/1.68;
      if(q>383.04)u=228.+(sqrt(2.8224+.104*(q-383.04))-1.68)/.052;
      vec2 index=vec2(360.+sign(x.x)*u,(305.-x.y)/2.14);
      vec4 raw=textureLod(seafloor,(index+.5)/vec2(721.,951.),0.);
      return vec3(dot(raw.rg,vec2(256.,1.))*(255./128.)-202.,(raw.ba-.5)/.42);
    }

`,z0=`
    uniform sampler2D tex,contact;
    vec4 reefNoise(vec2 x){return texture2D(tex,(x+.5)/256.);}
    float reefFB(vec2 p){
      return .49*reefNoise(p).x+.26*reefNoise(p*2.39).y+.16*reefNoise(p*5.83).z+.09*reefNoise(p*14.1).w;
    }
    vec3 ripples(vec2 p,float t){
      vec3 u=reefNoise(p*.18+vec2(.12,-.2)*t).rgb;
      vec3 v=reefNoise(p.yx*.49+vec2(.18,.26)*t+u.xy*.56).rgb;
      vec3 w=reefNoise(p*1.66+vec2(-.56,.48)*t+v.xy).rgb;
      return .48*u+.31*v+.21*w-.5;
    }
    vec3 reefBed(vec2 p, vec3 V, vec2 slope, vec2 swellSlope, float waveHeight,
                 float footprint, out float foam) {
      float depth=shelfAt(p).x+waveHeight;
      vec3 w=ripples(p,t);
      float surf=depth+1.68*w.z+1.16*(reefNoise(p*.97).r-.5);
      vec3 col;
      float deep=smoothstep(3.,20.,depth);
      vec2 refrSlope=mix(slope,swellSlope,.51+.46*deep)*(.91-.62*deep);
      vec3 transmitted=refract(-V,normalize(vec3(-refrSlope.x,1.,-refrSlope.y)),WATER_OPTICS_IOR_RATIO);
      float rayScale=1./max(.51,-transmitted.y);
      vec2 ray=transmitted.xz*rayScale;
      float distBed=clamp(depth,0.,29.);
      // First intercept on a horizontal shelf, then Newton correction
      // using the measured slope of the actual reef along the light ray.
      vec3 floor1=shelfAt(p+ray*distBed);
      float delta=(floor1.x-distBed)/max(.46,1.+dot(ray,floor1.yz));
      float range=.53*distBed;
      float hit=max(.0,distBed+clamp(delta,-range,range));
      vec2 bent=p+ray*hit;
      vec3 floor2=shelfAt(bent);
      float D=mix(max(.0,mix(hit,floor2.x,.38)),max(.0,depth),smoothstep(18.,37.,depth));
      vec2 atoll=(p+vec2(256.,1320.))/vec2(512.,1536.);
      float shelter=texture2D(contact,atoll).r;
      float lee=texture2D(contact,atoll+L.xz*vec2(1./512.,1./1536.)*2.8).r;
      vec2 reefOffset=reefNoise(bent*.108).rg-.5;
      float beds=reefFB(.062*bent+reefOffset*.32);
      float f=reefFB(.261*bent+.59*reefOffset)+.21*(beds-.5);
      float reef=smoothstep(.441,.607,f+.089*length(floor2.yz)+.21*(beds-.5));
      D=max(.0,D+(.52-f)*.81*(1.-deep)+.11*w.x);
      // Large living mats are broken up by runnels of exposed calcareous
      // sand. Wave ripples and small coral heads fade out independently.
      vec3 sand=mix(vec3(.94,.886,.747),vec3(.628,.661,.508),smoothstep(.311,.499,f));
      vec3 rock=mix(vec3(.098,.119,.113),vec3(.354,.289,.193),reefNoise(bent*.58).g);
      float detail=(1.-smoothstep(.33,1.35,footprint))*(1.-smoothstep(10.,23.,D));
      if(detail>.008){
        vec2 u=bent+.53*reefNoise(bent*.53).yz;
        vec3 polyps=reefNoise(1.81*u).rgb;
        float ridges=abs(polyps.y-polyps.x);
        float coral=smoothstep(.33,.63,.47*polyps.z+.35*polyps.y+.18*f);
        float lip=1.-smoothstep(.008,.159+footprint*.37,ridges);
        float colonies=(.65+.35*coral)*(.81+.36*lip+.43*polyps.x);
        rock*=mix(1.,colonies,detail);
        float fringe=smoothstep(.16,.41,reef)*(1.-smoothstep(.41,.78,reef));
        reef=clamp(reef+detail*(.43*fringe*(coral-.46)+.21*(polyps.x-.56)),.0,1.);
        float stripe=dot(bent,vec2(10.2,-5.4))+8.8*reefOffset.y+5.7*reefNoise(u*.47).z;
        float ripple=cos(stripe)+.28*cos(stripe*2.-.78);
        float sediment=.199*(reefNoise(bent*3.8).x-.5)+.028*ripple*(1.-smoothstep(.08,.31,footprint));
        sand*=1.+detail*sediment;
      }
      sand=mix(sand,rock,reef);
      // Entry through the water, terrain-facing light and return towards
      // the observer. The two paths are generally of different lengths.
      vec3 downRay=refract(-L,vec3(0.,1.,0.),WATER_OPTICS_IOR_RATIO);
      float lightScale=1./max(.56,-downRay.y);
      float sunStrength=smoothstep(.016,.42,L.y);
      float bedLight=max(0.,dot(normalize(vec3(-floor2.y,1.,-floor2.z)),-downRay));
      float clarity=.875+.12*beds;
      float pathLength=D*(lightScale+rayScale);
      vec3 through=waterTransmittance(.307*pathLength,clarity);
      vec3 scatter=mix(vec3(.042,.647,.571),vec3(.019,.447,.533),smoothstep(1.,20.,D));
      scatter=mix(scatter,vec3(.013,.245,.407),smoothstep(12.,48.,D));
      scatter=mix(scatter,vec3(.01,.071,.179),smoothstep(38.,117.,D));
      scatter*=1.+.18*(f-.49)+.16*(beds-.5);
      // Distort the light footprint with the same current as the short waves.
      vec2 lens=bent+downRay.xz*D*lightScale+.57*w.xy+1.21*reefOffset;
      lens+=.33*reefNoise(bent*1.16+vec2(.31,-.21)*t).ba;
      float caustic=waterCaustic(lens,t,D,footprint);
      float incident=(.44+.72*bedLight)*(.84+.21*sunStrength)*(1.+.28*caustic*sunStrength);
      // The greater the path, the larger the column of scattered light.
      vec3 bedReturn=clamp(sand,.004,1.)*clamp(sand,.004,1.)*incident;
      col=mix(scatter*scatter,bedReturn,through);
      col*=1.-min(.75,.54*shelter+.36*lee);

      // Breaking crests follow the same swell as the open sea.
      float front=surf*3.12-t*1.66+3.4*w.x+2.9*waveHeight+2.11*reefOffset.y;
      float wash=.5+.5*cos(front);
      float surfZone=smoothstep(.33,1.35,length(floor1.yz)+.18*reef+.5*shelter);
      float breaker=pow(wash,4.)*smoothstep(.17,.73,surf)*exp(-.48*max(.0,surf));
      float laceField=reefFB(.53*p+vec2(.23,.13)*t)+w.y*.57+.19*wash;
      foam=smoothstep(.37,.71,laceField)*(.36+.53*wash)*exp(-1.57*abs(surf));
      foam+=breaker*surfZone*smoothstep(.31,.69,laceField)*.84;
      if(shelter>.012||depth<2.7){
        vec2 zone=p+vec2(-.58,.29)*t+.73*w.xy;
        vec2 bubbles=reefNoise(zone*3.55+reefNoise(zone*.87).rg).rg;
        float lace=1.-smoothstep(.042,.31,abs(bubbles.x-bubbles.y+.14*w.z));
        float jet=smoothstep(.08,.72,shelter)*(1.-smoothstep(.82,1.,shelter));
        float breaking=smoothstep(.27,.72,.4*wash+.44*bubbles.x+.25*lace+.34*w.x);
        foam*=.79+.21*lace;
        foam+=breaking*(.28+.62*lace)*(.91*jet+.23*exp(-1.67*abs(surf)));
        foam=min(foam,.88);
      }

      return sqrt(max(col,vec3(.0)));
    }
`;var Oc=`
  vec3 tidalRun(vec2 x,vec3 col,float cover){
    vec2 d=x-vec2(35.,17.);
    if(dot(d,d)>.78||cover<=.001)return col;
    vec2 axis=vec2(-.699,.715);
    vec2 q=vec2(dot(d,axis),dot(d,vec2(.715,.699)));
    float mixIn=smoothstep(-.41,-.115,q.x)*(1.-smoothstep(.103,.61,q.x))*
       (1.-smoothstep(.094,.344,abs(q.y)));
    if(mixIn<.001)return col;
    vec2 streak=N(vec3(q*vec2(.059,.274),.57));
    vec2 chop=N(vec3(x*1.93-t*.0017*axis,.013*t));
    vec2 s=N(vec3(17.*x-.018*axis*t+.028*streak,.031*t));
    vec3 n=normalize(vec3(.049*chop.x+.166*s.x,1.,.068*chop.y+.145*s.y));
    vec3 v=normalize(cameraPosition-vec3(x.x,0.,x.y));
    vec3 ray=reflect(-v,n);
    vec3 sky=worldReflection(normalize(vec3(ray.x,max(.012,ray.y),ray.z)));
    float f=waterOpticalFresnel(sat(dot(v,n)));
    float silt=sat(.24+.84*streak.x+.33*streak.y+.36*chop.x);
    vec3 hue=mix(vec3(.078,.252,.302),vec3(.228,.426,.427),silt);
    hue*=mix(vec3(1.),vec3(.149,.299,.447),dusk);
    vec3 stream=sqrt(mix(hue*hue,sky*sky,f*.65));
    return mix(col,stream,cover*mixIn);
  }
`;function O0(s,e,t,n){let i=N0(s),r=matchMedia("(pointer:coarse)").matches?236:344,c=[[148,.62,.148],[93,1.15,.118],[125,-.92,.134],[64,-.51,.089],[78,.39,.092],[57,1.68,.063]].map(([S,b,T],w)=>{let A=2*Math.PI/S;return{k:A,amplitude:T,x:Math.cos(b),z:Math.sin(b),omega:Math.sqrt(9.81*A),phase:4.185*w}}).concat(R0(.45)),l=new s.PerspectiveCamera,h=new s.WebGLRenderTarget(2,2,{generateMipmaps:!0,minFilter:s.LinearMipmapLinearFilter}),u=new s.Vector3,d=new s.Vector3,f={wavelets:i,waveModes:c.map(S=>new s.Vector4(S.x,S.z,S.k,S.amplitude)),wavePhase:c.map(S=>new s.Vector2(S.omega,S.phase)),peakMirror:h.texture,peakVP:new s.Matrix4,peakStrength:0,seafloor:null,shelfVisibility:0,tex:null,contact:null};Object.assign(t,n.atmosphere.uniforms);for(let[S,b]of Object.entries(f))t[S]={value:b};l.layers.enable(2);let m=-100,v=-100,g=new s.Vector3,p=new s.Quaternion;function x(S,b,T,w,A,C){let D=w.position,W=(1-s.MathUtils.smoothstep(D.x,36,40)*(1-s.MathUtils.smoothstep(D.x,61,65))*(1-s.MathUtils.smoothstep(D.z,16,19)))*(1-s.MathUtils.smoothstep(D.y,.42,1.15))*s.MathUtils.smoothstep(D.z,9,14);if(t.peakStrength.value=S?W:0,!S||W<1e-4)return;let k=S.domElement.width<950?512:848;if(h.width===k&&Math.abs(C-v)<.035&&Math.abs(A-m)<.34&&g.distanceToSquared(D)<169e-6&&p.angleTo(w.quaternion)<.075&&Math.abs(l.aspect-w.aspect)<.01)return;m=A,v=C,g.copy(D),p.copy(w.quaternion),h.setSize(k,Math.min(848,Math.ceil(k/w.aspect))),l.position.copy(D),l.position.y=-D.y,w.getWorldDirection(d),d.y*=-1,u.set(0,1,0).applyQuaternion(w.quaternion),u.y*=-1,l.up.copy(u),l.lookAt(d.add(l.position)),l.fov=Math.min(128,w.fov*1.45),l.aspect=w.aspect,l.near=.001,l.far=48,l.updateProjectionMatrix(),l.updateMatrixWorld(!0),f.peakVP.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse);let J=S.getRenderTarget(),ae=T.visible;try{T.visible=!1,S.setRenderTarget(h),S.setClearColor(0,0),S.render(b,l)}finally{S.setRenderTarget(J),T.visible=ae}}let _=e+F0+`
    uniform vec4 waveModes[38];
    uniform vec2 wavePhase[38];
    vec2 localMetres(vec2 x){return (x-vec2(17.410,20.934))*1000.;}
    float fetchGain(vec2 x){
      float reach=smoothstep(20.,30.,x.y);
      float fetch=.40+.75*reach+.17*N(vec3(x*.016,t*.001)).x;
      // Sheltered water near the headlands and the landing.
      fetch*=.54+.46*smoothstep(.045,.82,distance(x,vec2(17.41,20.934)));
      fetch*=.68+.32*smoothstep(.04,1.8,distance(x,vec2(14.,39.)));
      vec2 reefXZ=shelfMetres(x);
      float cover=shelfCover(reefXZ);
      if(cover>0.){
        float depth=shelfAt(reefXZ).x;
        fetch*=mix(1.,.095+.39*smoothstep(.0,21.,depth)+.515*smoothstep(23.,75.,depth),cover);
      }
      return fetch;
    }
    vec3 gravity(vec2 q,vec2 dx,vec2 dz,float fetch){
      vec3 sum=vec3(0.);
      // Cross currents bend the phase fronts over hundreds of metres.
      vec2 bends=N(vec3(q*.000048,t*.0018));
      vec2 chop=N(vec3(q*.00039+.025*bends,.004*t));
      vec2 surge=N(vec3(q*.0024+.013*chop+vec2(-.00097,.00073)*t,t*.013));
      vec2 weather=N(vec3(q*.000125+vec2(-.00068,.00019)*t+.033*bends,t*.0027));
      q+=27.*bends+5.15*weather+2.46*chop+.38*surge;
      for(int i=0;i<WAVE_COUNT;i++){
        vec4 w=waveModes[i];
        vec2 k=w.xy*w.z;
        float bw=max(abs(dot(dx,k)),abs(dot(dz,k)));
        float group=dot(w.xy,weather)+.35*chop.y;
        float a=w.w*(1.-smoothstep(.61,2.94,bw))*
          (i<6?smoothstep(.27,.97,fetch)*(.92+.61*group):.81+.45*group);
        float phi=dot(k,q)+wavePhase[i].y-wavePhase[i].x*t+
          dot(weather,vec2(float(i%4)-1.5,float(i%7)-3.))+.52*group;
        float h=sin(phi);
        sum+=a*vec3(k*cos(phi)*(1.+.26*h),h+.13*(h*h-.5));
      }
      return sum;
    }
  `,y=`#define WAVE_COUNT 26
`+_+`
    void main(){
      vec2 a=position.xz;
      float r=max(.0001,max(abs(a.x),abs(a.y)));
      float dist=.006*(exp(10.3*r)-1.);
      vec2 x=cameraPosition.xz+a*(dist/r);
      float cell=(20.6/${r}.)*(dist+.006)*1000.;
      float fetch=fetchGain(x);
      float h=gravity(localMetres(x),vec2(cell,0.),vec2(0.,cell),fetch).z*fetch;
      p=vec3(x.x,h*.001,x.y);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,M=`#define WAVE_COUNT 38
`+_+co+z0+`
    uniform sampler2D peakMirror,wavelets;
    // Follow wave packets at their deep-water phase speeds. Each cascade
    // has its own heading, spatial period, and footprint in screen space.
    vec4 shortSea(vec2 p,vec2 heading,float width,float speed,vec2 dx,vec2 dy){
      mat2 rot=mat2(heading.x,-heading.y,heading.y,heading.x);
      vec4 value=(textureGrad(wavelets,(rot*p-vec2(t*speed,0.))/width,
                      rot*dx/width,rot*dy/width)-.502)*6.54;
      value.xy=value.xy*rot;
      return value;
    }
    uniform float peakStrength;
    uniform mat4 peakVP;
    ${n.atmosphere.glsl}
    ${Oc}
    float border(vec2 st){
      return smoothstep(.002,.053,min(min(st.x,st.y),1.-max(st.x,st.y)));
    }
    uniform float reflection;
    uniform vec3 apron;
    uniform mat4 mirrorVP;
    uniform sampler2D reflected;
    void main(){
      vec2 x=p.xz;vec3 v=cameraPosition-p;float dist=length(v);v/=dist;
      float height=H(texture2D(dem,tc(x)));
      height=mix(height,-.64,smoothstep(0.,1.6,max(max(-12.-x.x,x.x-84.),x.y-48.)));
      vec2 shelf=N(vec3(x*vec2(.023,.041),.615));
      vec2 swell=N(vec3(x*vec2(.037,.083),t*.005));
      vec2 wind=mat2(.81,.58,-.58,.81)*x;
      vec2 longWave=N(vec3(wind*vec2(.28,.77)+swell*.027,t*.014));
      vec2 crest=texture(noise,vec3(wind*vec2(2.71,6.37)+longWave*.041,t*.037)).rg-.5;
      vec2 meters=localMetres(x);
      vec2 dx=dFdx(meters),dz=dFdy(meters);
      float footprint=max(.0001,length(dx)+length(dz));
      float shortFoot=max(.001,min(length(dx),length(dz)));
      float energy=fetchGain(x);
      vec3 wave=gravity(meters,dx,dz,energy)*energy;
      // Wind-streaks control groups of short waves. A projected wavelength
      // smaller than a pixel contributes to roughness rather than to normals.
      vec2 current=wind*vec2(.59,2.32)-vec2(.0013,.00027)*t;
      vec2 packet=texture(noise,vec3(current+crest*.026,.0013*t)).rg-.5;
      float gust=sat(.54+.89*packet.x+.63*longWave.x+.27*swell.x);
      float sizeM=max(length(dx),length(dz));
      float streaks=sat(.56+1.25*swell.x+.91*longWave.y+.46*packet.x);
      float lift=sqrt(energy)*(.53+.67*gust+.29*streaks);
      vec2 drift=meters+1.65*longWave+2.25*swell;
      vec4 rollers=shortSea(drift,vec2(.944,.33),193.,5.35,dx,dz);
      vec4 swell2=shortSea(drift+.6*crest,vec2(.69,-.724),111.,4.07,dx,dz);
      vec4 riffle=shortSea(meters+.72*longWave,vec2(.973,.23),43.,2.46,dx,dz);
      vec4 choplet=shortSea(meters+.27*packet,vec2(.883,-.47),13.4,1.44,dx,dz);
      vec4 sheet=shortSea(meters+.04*crest,vec2(.737,.676),4.8,.89,dx,dz);
      vec2 rip=mat2(.6,.8,-.8,.6)*wind;
      vec2 ripple=texture(noise,vec3(rip*vec2(8.81,18.85)-t*vec2(.016,.021),t*.029)).rg-.5;
      vec2 grain=texture(noise,vec3(wind*vec2(43.,92.)-t*vec2(.052,.078),t*.08)).rg-.5;
      vec2 primary=wave.xy*(.68+.46*streaks)+(.026*rollers.xy+.023*swell2.xy)*lift;
      vec2 slopes=primary+lift*(.026*riffle.xy+.027*choplet.xy+.024*sheet.xy+.043*ripple+.083*grain);
      slopes+=.021*longWave+.011*swell;
      vec3 n=normalize(vec3(-slopes.x,1.,-slopes.y));
      float nv=max(.001,dot(n,v));
      float fres=waterOpticalFresnel(nv);
      // Shadowing of tilted facets at glancing angles.
      fres=mix(fres,waterOpticalFresnel(max(.065,v.y)),.48*(1.-smoothstep(.01,.17,v.y)));
      // Glacial flour near the outfalls, then turquoise shoals, oceanic blue.
      float depth=max(0.,-height)*(1.+.48*shelf.x+.34*shelf.y);

      vec3 bottom=mix(vec3(.016,.073,.142),vec3(.023,.178,.238),exp(-4.38*depth));
      bottom=mix(bottom,vec3(.051,.276,.291),exp(-depth*14.7));
      bottom=mix(bottom,vec3(.18,.466,.411),exp(-max(.0,depth+.007*longWave.x)*41.));
      vec2 silt=(x-vec2(34.9,17.1))*mat2(.61,-.79,.79,.61);
      float plume=exp(-length(silt*vec2(.21,.69)))*(.77+.55*shelf.x+.41*swell.y);
      bottom=mix(bottom,vec3(.21,.534,.522),sat(plume));
      bottom*=.94+.28*swell.x+.12*swell.y+.14*longWave.x;
      // Refract through the actual displaced surface. The islands and their
      // foam occupy fixed locations even while the eye crosses the lagoon.
      vec2 reefXZ=shelfMetres(x);
      float reef=shelfCover(reefXZ);
      float shoalBreak=0.;
      if(reef>0.) {
        // Past the drop-off, lose the bottom in the same offshore water.
        // The deep karst shaft is surrounded by the shallow central shelf.
        float rim=smoothstep(465.,705.,length(reefXZ-vec2(63.,-1000.)));
        reef*=1.-rim*smoothstep(52.,91.,shelfAt(reefXZ).x);
        vec3 chart=reefBed(reefXZ,v,slopes,wave.xy,p.y*1000.,max(length(dx),length(dz)),shoalBreak);
        bottom=mix(bottom,chart,reef);
        shoalBreak*=reef;
      }
      float morning=smoothstep(-.076,.097,L.y),high=smoothstep(.023,.59,L.y);
      vec3 lightRay=reflect(-v,n);
      vec3 hot=mix(vec3(1.,.49,.21),vec3(1.,.949,.813),high);
      vec3 reflectedSky=min(worldReflection(normalize(vec3(lightRay.x,max(.002,lightRay.y),lightRay.z))),vec3(1.04));
      vec3 env=reflectedSky;
      float landMask=0.;
      vec2 facets=mix(slopes,primary,.76*smoothstep(.016,.311,sizeM));
      vec2 jitter=vec2(dot(facets,vec2(viewMatrix[0].x,viewMatrix[2].x)),
                   dot(facets,vec2(viewMatrix[0].z,viewMatrix[2].z)));
      if(peakStrength>.001){
        vec4 proj=peakVP*vec4(x.x,0.,x.y,1.);
        vec2 coord=.5+.5*proj.xy/max(.0001,proj.w);
        coord+=jitter*vec2(.162,.54)*(.46+.52*sat(v.y*8.));
        float blurLevel=clamp(.63+.59*log2(1.+2.5*sizeM)+.44*gust,.8,3.05);
        vec4 hills=textureLod(peakMirror,coord,blurLevel);
        float coverage=border(coord)*step(0.,proj.w)*peakStrength;
        landMask=hills.a*coverage;
        env=env*(1.-landMask)+coverage*(hills.rgb*.84+hills.a*vec3(.075,.099,.14));
      }
      float delta=1.-smoothstep(.13,.57,length(x-vec2(35.,17.)));
      height-=delta*.0024;
      float depthM=max(0.,1000.*(p.y-height));
      // Near the volcanic coast, trace through the displaced interface.
      // Re-query the coastal DEM at the refracted position. The bed does
      // not drift with the crests. Red travels less far than green/blue.
      if(depthM<26. && reef<.01){
        vec3 ray=refract(-v,n,WATER_OPTICS_IOR_RATIO);
        float pathScale=1./max(.56,-ray.y);
        vec2 bent=x+.001*ray.xz*pathScale*depthM;
        float D=max(0.,1000.*(p.y-H(texture2D(dem,tc(bent))))+2.4*delta);
        D=mix(depthM,clamp(D,.39*depthM,depthM*1.58),.73);
        vec2 hit=1000.*x+ray.xz*pathScale*D;
        float ld=clamp(log2(max(.001,shortFoot*3.8)),0.,5.);
        vec2 grit=textureLod(noise,vec3(hit*.062,.077),ld).rg-.5;
        vec2 gravel=textureLod(noise,vec3(hit*.42+.04*grit,.303),min(6.,ld+1.)).rg-.5;
        vec2 bar=N(vec3(hit*.002,.131));
        float stain=sat(.52+.92*bar.x+.55*grit.x+.52*gravel.x);
        vec3 rock=mix(vec3(.089,.111,.116),vec3(.563,.518,.391),stain);
        float lightPath=inversesqrt(1.-(1.-L.y*L.y)*WATER_OPTICS_IOR_RATIO*WATER_OPTICS_IOR_RATIO);
        float focus=waterCaustic(hit-L.xz*D*.74+grit,t,D,footprint);
        vec3 through=waterTransmittance(.68*D*(pathScale+lightPath),.904-.23*sat(plume));
        vec3 bed=rock*rock*mix(.54,1.1+.34*focus,high);
        bottom=sqrt(mix(bottom*bottom,bed,through*(1.-.76*delta)));
      }
      float coast=1.-smoothstep(22.,31.,x.y);
      bottom=mix(bottom,vec3(.013,.115,.136)+.49*bottom,coast*.71);
      float crestLift=wave.z+.052*rollers.z+.039*swell2.z+.023*riffle.z;
      bottom*=.94+.08*high+.125*crestLift+.15*packet.x+.14*streaks;
      bottom+=vec3(.011,.109,.102)*max(0.,crestLift)*(.54+.46*high);
      // Both the light probe and the original terrain textures are display RGB.
      // Blend irradiances before converting to the atmosphere pass's encoding.
      vec3 color=sqrt(mix(bottom*bottom,env*env,sat(fres*(1.-reef*.29))));
      float shadeAt=texture2D(shade,vec2(tc(x).x,1.-tc(x).y)).r;
      float litBank=mix(1.,shadeAt,bake());
      color*=mix(.75,1.,litBank)*(.79+.21*high);
      float blur=smoothstep(.052,3.6,sizeM);
      float rough=.183+.118*blur+.072*gust;
      if(reef>.001 && L.y>.04){
        float lee=0.;
        for(int j=0;j<3;j++){
          float a=j==0?5.:j==1?17.:45.;
          float H=-shelfAt(reefXZ+L.xz*a).x;
          lee=max(lee,smoothstep(-.5,1.5,H-a*L.y));
        }
        litBank*=1.-.78*lee*reef;
        color*=1.-.34*lee*reef;
      }
      float spec=waterOpticalGGX(n,v,L,rough);
      vec3 moon=airMoon;
      float moonWidth=airMoonRadius();
      float lunar=waterOpticalGGX(n,v,moon,sqrt(rough*rough+.55*moonWidth));
      float disc=1.-smoothstep(.42*moonWidth,1.21*moonWidth+.03,length(lightRay-moon));
      color+=hot*(.56*spec+.051*pow(sat(dot(lightRay,L)),65.))*morning*litBank*(1.-landMask);
      vec3 deepNight=bottom*vec3(.18,.29,.49)+vec3(.007,.023,.047);
      vec3 night=sqrt(mix(deepNight*deepNight,env*env*.75,sat(fres)));
      night+=smoothstep(.0,.10,moon.y)*vec3(.76,.87,1.)*(1.-exp(-.42*lunar-.79*disc-.074*pow(sat(dot(lightRay,moon)),51.)))*(1.-landMask);
      color=mix(color,night,dusk);
      // A broken swash zone in metres, rather than a white band of deep sea.
      float surge=.68+.28*sin(t*1.53+crest.x*6.+longWave.y*8.)+.45*ripple.x;
      float wash=1.-smoothstep(.07,1.62,abs(depthM-surge));
      float lace=smoothstep(.044,.354,grain.x*.64+ripple.y+.41*crest.y);
      float breaker=.71*rollers.w+.53*swell2.w+.41*riffle.w+.29*choplet.w;
      float froth=sat(.31+.64*grain.x+.17*riffle.w+.13*sheet.a+.63*ripple.y);
      float whitecap=smoothstep(1.45,2.38,breaker+1.46*crestLift+.55*streaks)*
                      smoothstep(.08,.33,crestLift+.094*rollers.z)*smoothstep(.38,.93,energy);
      float foam=.69*wash*(.09+.91*lace)+.93*shoalBreak+.23*whitecap*froth;
      color=mix(color,vec3(.85,.921,.92)*mix(.65,.99,litBank)*(1.-.72*dusk),sat(foam));
      if(reflection>.001){
        vec3 local=(p-apron)*1000.;
        float fade=(1.-smoothstep(85.,200.,length(local.xz)))*reflection;
        vec4 refl=mirrorVP*vec4(local.x,-apron.y*1000.,local.z,1.);
        vec2 uv=.5+.5*refl.xy/max(.001,refl.w);
        uv+=jitter*vec2(.135,.365);
        float valid=border(uv)*step(0.,refl.w);
        vec4 lit=texture2D(reflected,uv);
        vec2 edge=abs(local.xz+vec2(0.,1.838))-vec2(23.33,21.21);
        float occl=1.-smoothstep(-2.,6.,max(edge.x,edge.y));
        color*=1.-.61*occl*fade;
        float k=valid*fade*sat(.36+.63*fres);
        color=color*(1.-lit.a*k)+k*lit.rgb*vec3(.76,.884,.932);
      }
      gl_FragColor=vec4(tidalRun(x,color,1.),1.);
    }`;return{segments:r,seaVertex:y,seaShader:M,prepare:x,dispose(){h.dispose(),i.dispose()}}}var Ad=`
  // Return signed water depth (m), cross-channel coordinate, riffle
  // energy and the longitudinal coordinate. The last is continuous even
  // where the course turns from the south to the west.
  vec4 riverProfile(vec2 x,vec4 reach){
    float side=(1.-reach.r)*2.75*(2.*reach.g-1.);
    float s=dot(vec2(62.-x.x,x.y),vec2(.797,.693));
    vec2 bend=N(vec3(s*.077,1.84,.094*x.y));
    vec2 fan=N(vec3(.263*s+.026*bend.x,.054*side,.397));
    vec2 grit=N(vec3(.67*x+.027*fan,.43));
    vec2 spit=N(vec3(.102*x+.034*bend,.107*side));
    float v=side+.61*bend.y+.64*fan.x+.232*grit.x+.191*spit.y;
    float mouth=1.-smoothstep(.074,.55,length(x-vec2(35.,17.)));
    float meander=.33*sin(4.77*s+3.*bend.y)+.18*sin(9.33*s+1.7*fan.y);
    float halfWidth=.56+.45*fan.y+.38*bend.y+.21*spit.x+.109*grit.g;
    float pool=(halfWidth-abs(v-meander))*4.85;
    // Each bar pinches out at its head and tail; subsidiary channels
    // weave across this surface and rejoin the deepest flow downstream.
    float path=.48*sin(6.73*s+.6+3.9*bend.x)+.61*fan.y;
    float gate=.68*bend.y+.7*fan.x+.41*sin(14.3*s-3.2*fan.y)+.14*spit.x;
    float breadth=clamp(.065+.43*gate,-.29,.277);
    float split=(abs(v+path+.081*grit.x)-breadth)*9.2;
    float left=abs(v+.49+.48*sin(s*6.8+1.2)+.47*bend.x+.67*spit.y);
    float right=abs(v-.52+.39*sin(s*4.1-.2)+.22*sin(s*9.1+1.86*bend.y)+.56*fan.x);
    float arm=max((.147-left)*8.+1.87*fan.y+.81*bend.y,(.209-right)*8.3+2.63*bend.x+1.24*fan.x);
    float barlet=abs(v-.075*grit.y+.58*spit.x+.51*sin(9.*s+.14+4.*fan.y));
    float wet=max(min(pool,split),arm);
    wet=min(wet,10.5*barlet-.16+2.62*fan.y+2.3*spit.x);
    wet=min(wet,7.1*(1.28-abs(side)))+.212*grit.g;
    wet=mix(wet,4.4*(1.21-abs(side)),mouth);
    float current=smoothstep(-.41,.32,fan.y-.77*bend.x);
    float drop=1.-smoothstep(10.,14.,x.y);
    return vec4(clamp(wet,-1.7,3.2),v,sat(.21+.54*current+.35*drop),s);
  }
`,Ed=Ad+`
  float channelFloor(vec2 x,float ground,float stage,vec4 reach){
    if(reach.r<=.25)return ground;
    vec4 b=riverProfile(x,reach);
    // Exposed berms stand above a channel incised up to 3.2 m below
    // gauge level. Lower the inner support slightly between DEM samples.
    float bed=stage-.001*max(-.67,b.x);
    // Bias the support under wet triangles only. The dry bars retain
    // the relief of the sorted alluvium, rather than sitting at gauge level.
    float dry=smoothstep(.12,.69,-b.x);
    float bar=N(vec3(.091*b.w,.23*b.y,.277)).r;
    float swale=N(vec3(.172*b.w,.37*b.y,.154)).g;
    bed-=.00058*smoothstep(.41,.71,reach.r)*(1.-.67*dry);
    bed+=.001*dry*(.347*bar+.21*swale-.24*max(0.,1.-3.3*abs(swale+.32*bar)));
    return mix(ground,bed,smoothstep(.25,.523,reach.r));
  }
`,B0=`
  uniform sampler2D stoneContours;
  uniform vec3 contourOrigin;
  vec2 contourUV(vec2 x){return (x-contourOrigin.xy)*15.625+.5;}
`,Dy=`
  vec3 fluvialGrain(vec2 xy,vec2 dx,vec2 dz,float open,float light){
    vec2 drift=N(vec3(xy*.0082,.91));
    vec2 sand=xy*.194+.124*drift;
    vec3 mineral=textureGrad(gravelMap,sand,dx*.194,dz*.194).rgb;
    vec2 slope=textureGrad(gravelN,sand,dx*.194,dz*.194).rg*2.-1.;
    float grey=clamp(1.+scanBlend*(1.79*(lum(mineral)-.363)+.47*light*dot(L.xz,slope)),.41,1.86);
    float sorting=.57+.65*drift.x+.57*drift.y;
    vec3 rock=mix(vec3(.234,.239,.251),vec3(.523,.492,.446),sat(sorting));
    float foot=max(length(dx),length(dz));
    // Weathered lines of differently sized shingle made visible at aerial
    // scale. The high band filters away before its grains become subpixel.
    vec2 bench=mat2(.72,-.67,.67,.72)*xy;
    vec4 coal=textureGrad(veins,.0041*bench+.019*drift,.0041*dx,.0041*dz)-.5;
    vec4 stone=textureGrad(veins,.0082*xy+.013*drift,.0082*dx,.0082*dz)-.5;
    grey*=clamp(1.+.48*dot(coal.xy,L.xz)+.51*stone.a+.54*coal.b+.27*stone.r,.47,1.64);
    if(foot<.24){
      mat2 turn=mat2(1.74,-2.64,2.64,1.74);
      vec4 grain=textureGrad(veins,turn*sand,turn*dx*.194,turn*dz*.194);
      vec2 fineShape=N(vec3(xy*.037,.445));
      vec2 pq=mat2(4.27,2.81,-2.81,4.27)*xy+.87*fineShape+.33*drift;
      pq.x+=.204*sin(.77*pq.y)+.194*sin(1.28*pq.y);
      vec2 j=floor(pq),v=fract(pq)-.5;
      vec2 key2=fract(79.15*fract(vec2(dot(j,vec2(.12731,.36973)),dot(j,vec2(.27747,.11926)))));
      vec2 axis=normalize(vec2(.18+key2.x,key2.y-.5));
      vec2 q=mat2(axis.x,-axis.y,axis.y,axis.x)*(v+.33*(key2-.5))*vec2(2.33,2.91);
      float key=key2.x;
      float dome=1.-dot(q,q);
      vec3 n=normalize(vec3(q.x,sqrt(max(.003,dome)),q.y));
      float direct=.62+.92*max(dot(n,L),0.)*light;
      float glints=pow(max(0.,dot(n,normalize(L+vec3(.1,1.,.1)))),37.)*.28;
      float amount=smoothstep(.08,.27,dome)*(1.-smoothstep(.011,.09,foot));
      grey*=mix(.67+.72*grain.a,direct*(.66+.81*key)+glints,.81*amount);
    }
    return rock*grey*(1.-.27*open);
  }
`,k0=Ad+B0+Dy+`
  vec3 riverBanks(vec2 x,vec3 color,float sun,out float outflow){
    outflow=0.;
    vec4 reach=riverAt(x);
    if(reach.r<=.065)return color;
    vec4 b=riverProfile(x,reach);
    vec2 chips=N(vec3(x*1.13,.083));
    vec2 bench=N(vec3(x*.307,.481));
    float band=smoothstep(.343,.613,reach.r+.096*chips.x+.14*chips.y+.121*bench.x);
    float ripples=N(vec3(b.w*.84,b.y*.76,.098)).x;
    float ribbons=N(vec3(b.w*.18,b.y*.174,.438)).x;
    float wet=smoothstep(-1.15,.48,b.x+1.46*chips.g+.61*ribbons+.39*ripples);
    vec2 m=1000.*x;
    vec3 gravel=fluvialGrain(m,dFdx(m),dFdy(m),wet,sun);
    // The same damp volcanic sand, oxidised gravel and water-line
    // rim as in iceland/land. Silt forms narrow bars along the channel.
    float level=1000.*(p.y-dot(reach.ba,vec2(4.08,.0159375)));
    vec2 strip=vec2(1000.*b.w,96.*b.y);
    vec2 sorter=N(vec3(strip*vec2(.00029,.00141)+.006*chips,.422));
    vec2 mottled=N(vec3(strip*vec2(.00087,.00487)+.011*sorter,.011));
    float ash=smoothstep(-.29,.27,.52*sorter.r+.32*mottled.r+.27*ripples-.23*sorter.g);
    float tide=level+.106*chips.x+.062*ripples+.043*mottled.y;
    float dry=smoothstep(.03,.57,tide+.16*sorter.r+.12*ripples);
    float rim=1.-smoothstep(.012,.062,abs(tide-.116));
    vec3 wetRock=mix(vec3(.012,.016,.018),vec3(.042,.041,.039),ash);
    vec3 dryRock=mix(vec3(.031,.033,.036),vec3(.117,.102,.083),ash);
    vec3 material=mix(wetRock,dryRock,dry)+vec3(.039,.033,.019)*rim*ash;
    float streak=smoothstep(.02,.23,abs(sorter.g+.35*mottled.x+.1*mottled.y));
    material*=clamp(.73+.26*streak+.54*mottled.g+.23*chips.y+.27*ribbons,.33,1.31);
    gravel=mix(gravel,sRGBTransferOETF(vec4(material,1.)).rgb,.65);
    gravel*=.65+.35*sun;
    float foot=max(length(dFdx(m)),length(dFdy(m)));
    // Beyond the surveyed foreground, model old channels in river coordinates.
    // Flood deposits taper parallel to the current. Only the wet rim follows
    // the live waterline; vegetation can occupy the higher abandoned bars.
    float aerial=smoothstep(.2,.83,distance(cameraPosition,p));
    if(aerial>0.){
      vec2 flood=N(vec3(vec2(.033*b.w,.047*b.y)+.008*bench,.697));
      float bankDry=smoothstep(.05,1.48,-b.x);
      float fine=1.-smoothstep(2.,13.,foot);
      float bar=reach.r+.48*flood.r+.29*bench.y+.23*sorter.x+.12*ribbons+.12*fine*chips.x;
      float fan=smoothstep(.14,.29,reach.r)*smoothstep(.44,.67,bar);
      band=mix(band,mix(1.,fan,bankDry),aerial);
      float seam=abs(sorter.y+.54*flood.g+.13*bench.x+.12*fine*mottled.g);
      float silt=1.-smoothstep(.017,.126,seam);
      vec3 tephra=mix(vec3(.202,.215,.232),vec3(.435,.389,.302),ash);
      tephra+=vec3(.116,.099,.066)*silt;
      tephra*=(.48+.52*sun)*clamp(.94+.6*flood.y+.49*bench.x+.33*ribbons,.51,1.41);
      gravel=mix(gravel,tephra,aerial*(.19+.47*bankDry+.23*silt));
    }
    if(foot<.16){
      vec2 uv=m*.71+chips*.082;
      vec2 gx=dFdx(m)*.71,gy=dFdy(m)*.71;
      vec3 basalt=textureGrad(gravelMap,uv,gx,gy).rgb;
      vec2 relief=textureGrad(gravelN,uv,gx,gy).xy*2.-1.;
      float incident=dot(normalize(vec3(relief.x,1.,relief.y)),L);
      float detail=clamp(.85+.52*(incident-L.y)*sun+1.67*(lum(basalt)-.26),.41,1.69);
      gravel*=mix(1.,detail,(1.-smoothstep(.054,.16,foot))*scanBlend);
      vec2 a=contourUV(x);
      if(contourOrigin.z>.5&&distance(a,vec2(.5))<.47){
        vec4 cover=texture2D(stoneContours,a);
        float shade=texture2D(stoneContours,a+.0031*L.xz).b;
        gravel*=1.-(.37*cover.b+.31*shade)*(1.-smoothstep(.18,.44,distance(a,vec2(.5))));
      }
    }
    return mix(color,gravel,band);
  }
`,Ly=`
  varying float exposure,heave;
  varying vec4 station;
  varying vec2 waveTilt;
  #ifdef RIFFLES
    attribute vec4 centre,c0,c1,c2,c3;
    attribute vec2 stages;
  #else
    attribute vec4 basis;
  #endif
  void main(){
    #ifdef RIFFLES
      vec2 uv0=position.xz;
      // Evaluate shared edges from the exact integer knot. Combining
      // kilometre offsets after rounding can open a millimetre-wide crack.
      vec2 x=(centre.xy+uv0)/80.;
      bool first=uv0.x+uv0.y<1.;
      vec3 f=first?vec3(1.-uv0.x-uv0.y,uv0.x,uv0.y):vec3(uv0.x+uv0.y-1.,1.-uv0.y,1.-uv0.x);
      station=f.x*(first?c0:c3)+f.y*c1+f.z*c2;
      float stage=dot(f,vec3(first?centre.z:centre.w,stages.x,stages.y));
    #else
      vec2 x=position.xz;
      station=basis;
      float stage=position.y;
    #endif
    float d=distance(cameraPosition,vec3(x.x,stage,x.y));
    heave=0.;waveTilt=vec2(.016,0.);
    #ifdef RIFFLES
      float a=station.x*1.83+station.y*1.76+1.14*t;
      float b=station.y*3.45-station.x*1.09-.77*t;
      float c=station.y*.84+station.x*2.1+3.67*t;
      float wave=sin(a)+.58*sin(b);
      float swell=.62*station.x+2.1*t+.54*wave;
      float gain=1.-smoothstep(17.,43.,1000.*d);
      heave=(.015*wave+.014*sin(c)+.022*sin(swell))*gain;
      // Derive local gradients analytically in metres. Differencing
      // world x near 59 km loses subpixel variation and creates NaNs.
      vec2 dw=cos(a)*vec2(1.83,1.76)+.58*cos(b)*vec2(-1.09,3.45);
      waveTilt+=gain*(.015*dw+.014*cos(c)*vec2(2.1,.84)+
        .022*cos(swell)*(vec2(.62,0.)+.54*dw));
    #endif
    stage-=.0024*(1.-smoothstep(.13,.57,length(x-vec2(35.,17.))));
    p=vec3(x.x,stage+heave*.001,x.y);
    float shadeAmount=0.;
    float ds=.096;
    for(int i=0;i<7;i++){
      float h=H(texture2D(dem,tc(x+ds*L.xz)));
      shadeAmount=max(shadeAmount,smoothstep(.01,.053+.071*ds,h-stage-ds*max(.015,L.y)));
      ds*=1.94;
    }
    exposure=(1.-.85*shadeAmount)*smoothstep(-.046,.15,L.y);
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }
`,Ny=`
  #define ATLAS_CHANNEL
  uniform sampler2D tile,grit;
  uniform float detailGrid;
  varying vec4 station;
  varying vec2 waveTilt;
  varying float heave;
  vec4 field;
  vec2 course;
`,Uy=`
  varying float exposure;
  vec3 rim(vec3 dir,float distanceKm){
    vec3 sky=sRGBTransferEOTF(vec4(worldReflection(normalize(vec3(dir.x,max(.006,dir.y),dir.z))),1.)).rgb;
    if(dir.y>.65||distanceKm>2.38)return sky;
    float mask=0.,ds=.047,tone=0.;
    for(int i=0;i<8;i++){
      vec2 x=p.xz+ds*dir.xz;
      vec4 rock=textureLod(dem,tc(x),0.);
      float occluded=smoothstep(-.006,.006+.038*ds,H(rock)-p.y-dir.y*ds);
      tone+=occluded*(1.-mask)*sat(.069+.49*ds+.092*dot(rock.ba*2.-1.,L.xz));
      mask=max(mask,occluded);
      ds*=1.83;
    }
    vec3 gorge=mix(vec3(.016,.033,.035),vec3(.206,.243,.258),tone);
    return mix(sky,gorge,mask*(1.-smoothstep(1.3,2.38,distanceKm))*(1.-smoothstep(.42,.65,dir.y)));
  }
  void main(){
    vec2 x=p.xz;
    vec4 r=riverAt(x);
    if(r.r<.504||p.y<-.00016)discard;
    vec3 eye=cameraPosition-p;
    float d=max(.000001,length(eye));
    eye/=d;
    #ifdef RIFFLES
      if(d>.047)discard;
    #else
      if(d<.0469&&detailGrid>.5)discard;
    #endif
    if(inlay==1&&surveyEdge((p-vec3(50.,.2237,13.692))*1000.,1000.*d)<=0.)discard;
    vec4 b=riverProfile(x,r);
    vec2 site=(x-vec2(50.,13.692))*vec2(1000.,-1000.);
    
    vec2 up=normalize(station.zw+vec2(.00001,0.));
    mat2 toWorld=mat2(up,vec2(-up.y,up.x));
    course=station.xy;
    // Sorting of the gravel across the current. Apply relief before
    // refraction, so moving water exposes the fixed ridges at the margins.
    vec2 swaleUV=course*vec2(.0057,.0216);
    vec2 bars=texture2D(tile,swaleUV).ba-.5;
    vec2 run=texture2D(tile,course*vec2(.018,.057)+.16*bars).ba-.5;
    float chute=max(0.,1.-3.3*abs(run.x+.32*bars.x));
    float depth0=b.x+heave+.28*bars.x+.207*run.x-.161*chute*chute+.075*run.y;
    float width=clamp(fwidth(depth0),.017,.64);
    if(depth0<-.25*width)discard;
    float depth=max(0.,depth0);
    float sill=(1.-smoothstep(.16,1.62,depth))*smoothstep(.009,.175,depth);
    vec2 wake=texture2D(tile,course*vec2(.039,.116)+.17*run).ba-.5;
    float lee=smoothstep(.11,.46,wake.x+.57*run.y)*sill;
    // Resolve the leading edge of the fixed basalt and its downstream
    // wake. Use the actual upstream tangent so eddies turn with the river.
    vec2 st=contourUV(x);
    float contact=0.,shoreShade=0.,breaking=0.;
    if(contourOrigin.z>.5&&d<.03&&depth<1.2){
      float fade=1.-smoothstep(.013,.028,d);
      vec2 shift=up/64.;
      vec4 rock=texture2D(stoneContours,st);
      float gap=depth-rock.r*1.2;
      contact=fade*(1.-smoothstep(.02,.22,gap))*rock.g;
      shoreShade=smoothstep(-.07,.21,rock.r*1.2-depth+.093)*rock.b*fade;
      breaking=(1.-smoothstep(.016,.103,abs(gap+.041*wake.x)))*rock.g*fade;
      vec2 q=st+shift*.49+.0012*wake;
      float back=texture2D(stoneContours,q).r*.92;
      back=max(back,.7*texture2D(stoneContours,q+.59*shift+.0025*wake).r);
      back=max(back,.52*texture2D(stoneContours,q+1.27*shift+.004*wake).r);
      lee=max(lee,fade*smoothstep(.0,.24,back*1.2-.46*depth));
    }
    float rough=sat(.53*b.z+.25*chute+.58*lee);
    field=vec4(depth,0.,course.y,0.);
    // Same four wavelength bands as the original Krossá reach, now
    // transported along the surveyed channel instead of world -X.
    vec4 basin=texture2D(tile,course*.004+vec2(t*.0018,0.));
    vec4 surge=texture2D(tile,course*vec2(.026,.047)+vec2(.037,-.008)*t);
    vec2 deflect=vec2(.27*contact+.13*lee,.14*lee*sin(t*2.76+course.x*3.02+4.2*basin.b));
    vec2 warp=(basin.ba-.5)*.14+deflect*.111+.114*(surge.ba-.5);
    vec2 a=(course+vec2(t*.56,t*.051))*vec2(.082,.171);
    vec2 z=(course+vec2(t*.74,-t*.077))*vec2(.268,.61);
    vec4 w1=texture2D(tile,mat2(.993,.119,-.119,.993)*a+warp,-.24);
    vec4 w2=texture2D(tile,mat2(.904,.428,-.428,.904)*z+w1.ba*.046+deflect*.21,-.55);
    vec4 w3=texture2D(tile,(course+vec2(t*.86,.09*t))*vec2(.81,1.55)+w2.ba*.043+deflect*.44,-.91);
    vec4 cap=texture2D(tile,mat2(1.7,-.54,.82,3.04)*(course+vec2(.67*t,-.12*t))+.081*w1.ba,-1.);
    vec2 slope=.21*(w1.rg-.502)+.23*(w2.rg-.502)+.175*(w3.rg-.502)+.11*(cap.rg-.502);
    slope*=mix(.77,1.18,basin.b);
    slope+=.044*(w1.ba-.5)+.057*(w2.ba-.5);
    vec2 broad=texture2D(tile,(course+vec2(1.41*t,0.))*vec2(.0087,.0205)+.033*basin.ba).rg-.5;
    slope+=broad*vec2(.154,.109);
    slope=toWorld*(slope*vec2(.69,1.))*(.91+.47*rough);
    slope-=toWorld*waveTilt;
    vec3 n=normalize(vec3(slope.x,1.,slope.y));
    vec3 env=rim(reflect(-eye,n),d);
    vec3 stones;
    vec3 c=glacialReach(site,eye,n,env,depth,vec2(0.),vec2(0.),0.,0.,heave,lee,exposure,t,stones);
    float fresnel=pow(1.-sat(dot(mix(vec3(0.,1.,0.),n,.54),eye)),4.);
    float wave=.22*w1.b+.41*w2.b+.24*w3.b+.13*cap.a;
    float glint=smoothstep(.623,.851,wave);
    float sparks=smoothstep(.65,.85,.31*w1.a+.23*w2.a+.25*w3.a+.21*cap.b);
    c*=.812+.28*wave+.092*cap.a;
    c+=(.056+.073*fresnel)*(glint+.62*sparks)*vec3(.80,.95,1.)*exposure;
    vec2 advect=(course+vec2(.72*t,.062*t)+deflect*.68+.4*(surge.ba-.5))*vec2(.79,2.7);
    vec4 froth=texture2D(tile,advect+.085*w2.ba+.025*w3.rg,-.55);
    float breakup=.34*froth.b+.19*cap.a+.31*w2.b+.16*w3.a;
    float flecks=smoothstep(.524,.757,breakup);
    float whitecap=smoothstep(.457,.769,.63*froth.a+.37*w3.b);
    float swash=depth+.023*(.5-w3.a)+.041*(.5-w1.b);
    float wash=1.-smoothstep(.008,.057,abs(swash-.027));
    float foam=(1.-smoothstep(.006,.22,depth))*(.225*flecks+.46*wash*(.058+.71*whitecap+flecks));
    foam+=lee*(.014+.65*flecks)*(.63+.41*whitecap);
    c*=1.-.61*shoreShade;
    foam+=breaking*(.19+.28*whitecap+.67*flecks)+contact*(.057+.25*flecks);
    foam+=sill*rough*(.034+.81*smoothstep(.42,.794,.57*w1.b+.43*w2.a));
    // Aeration persists in breaking bands on the long, steep inlet.
    vec2 cut=texture2D(tile,(course+vec2(1.65*t,0.))*vec2(.0021,.0089)+.048*bars).ba-.5;
    float crest=smoothstep(.08,.42,.73*cut.x+.63*run.y+.45*bars.x);
    foam+=.74*crest*(.12+.87*sill+.31*b.z);
    c=mix(c,vec3(.6,.73,.74),min(.76,.62*foam));
    c*=.71+.29*exposure;
    c=mix(stones,c,smoothstep(-.25*width,.042+width,depth0));
    vec3 col=sRGBTransferOETF(vec4(max(c,vec3(0.)),1.)).rgb;
    col*=mix(vec3(1.),vec3(.261,.436,.628),dusk);
    gl_FragColor=vec4(tidalRun(x,col,1.),1.);
  }
`;function Fy(s){let e=[],t=new Map,n=.4,i=0,r=(a,c)=>Math.floor(a/n)*256+Math.floor(c/n),o=a=>{let c=s[Math.max(0,a-1)],l=s[Math.min(s.length-1,a+1)],h=Math.hypot(l[0]-c[0],l[1]-c[1])||1;return[(c[0]-l[0])/h,(c[1]-l[1])/h]};for(let a=0;a<s.length-1;a++){let[c,l]=s[a],[h,u]=s[a+1],d=h-c,f=u-l,m=Math.hypot(d,f);if(m<1e-6)continue;let v={x:c,y:l,dx:d,dy:f,l:m,chain:i,a:o(a),b:o(a+1)};e.push(v),i+=m;for(let g=Math.floor((Math.min(c,h)-.46)/n);g<=Math.floor((Math.max(c,h)+.46)/n);g++)for(let p=Math.floor((Math.min(l,u)-.46)/n);p<=Math.floor((Math.max(l,u)+.46)/n);p++){let x=g*256+p;t.has(x)||t.set(x,[]),t.get(x).push(v)}}return(a,c,l,h)=>{let u=1/0,d=0,f;for(let x of t.get(r(a,c))||e){let _=a-x.x,y=c-x.y,M=Math.max(0,Math.min(1,(_*x.dx+y*x.dy)/(x.l*x.l))),S=(_-M*x.dx)**2+(y-M*x.dy)**2;S<u&&(f=x,u=S,d=M)}let{a:m,b:v}=f,g=m[0]+d*(v[0]-m[0]),p=m[1]+d*(v[1]-m[1]);l[h]=1e3*(15-f.chain-d*f.l),l[h+1]=1e3*(-p*(a-f.x-d*f.dx)+g*(c-f.y-d*f.dy)),l[h+2]=g,l[h+3]=p}}function zy(s,e,t,n){let{data:i,width:r,height:o}=t.uniforms.channel.value.image,a=globalThis.matchMedia?.("(pointer:coarse)").matches?12:20,c=new s.InstancedBufferGeometry,l=[],h=[];for(let y=0;y<=a;y++)for(let M=0;M<=a;M++)if(l.push(M/a,0,y/a),M*y){let S=M+y*(a+1);h.push(S-a-2,S-1,S-a-1,S-a-1,S-1,S)}c.setAttribute("position",new s.Float32BufferAttribute(l,3)),c.setIndex(h);let u=new s.InstancedInterleavedBuffer(new Float32Array(2662),22,1);u.setUsage(s.DynamicDrawUsage);for(let[y,M,S]of[["centre",0,4],["stages",4,2],["c0",6,4],["c1",10,4],["c2",14,4],["c3",18,4]])c.setAttribute(y,new s.InterleavedBufferAttribute(u,S,M));let d=new s.ShaderMaterial({uniforms:t.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,defines:{RIFFLES:1}}),f=new s.Mesh(c,d);f.frustumCulled=!1,f.visible=!1,f.renderOrder=1,f.name="克罗萨 · 近岸波面",e.add(f);let m=y=>(i[y+2]*256+i[y+3])*625e-7,v=-1,g=-1,p,x;function _(y){let M=Math.floor(80*(y.x-34)),S=Math.floor(80*y.z);if(f.visible=!1,d.uniforms.detailGrid.value=0,!(M<-5||M>=r+5||S<-5||S>=o+5||y.y>1.8)){if(M!==v||S!==g){v=M,g=S,p=1/0,x=-1/0;let b=0;for(let T=Math.max(S-5,0);T<=Math.min(o-2,S+5);T++)for(let w=Math.max(0,M-5);w<=Math.min(r-2,M+5);w++){let A=4*(w+T*r),C=A+4,D=A+4*r,N=D+4;if(Math.max(i[A],i[C],i[D],i[N])<119)continue;let W=22*b++,k=w/80+34,J=T/80;u.array.set([w+2720,T,m(A),m(N),m(C),m(D)],W),p=Math.min(p,m(A),m(C),m(D),m(N)),x=Math.max(x,m(A),m(C),m(D),m(N)),n(k,J,u.array,W+6),n(k+.0125,J,u.array,W+10),n(k,J+.0125,u.array,W+14),n(k+.0125,J+.0125,u.array,W+18)}c.instanceCount=b,u.needsUpdate=!0}!c.instanceCount||y.y<p-.051||y.y>x+.051||(f.visible=!0,d.uniforms.detailGrid.value=1)}}return{mesh:f,update:_,dispose(){e.remove(f),c.dispose(),d.dispose()}}}function V0(s,e,t,n,i,r){let{data:o,width:a,height:c}=t.channel.value.image,l=new Map,h=128,u=Fy(i.river);for(let y=0;y<c-1;y++)for(let M=0,S=y*a*4;M<a-1;M++,S+=4){if(o[S]<119&&o[S+4]<119&&o[S+a*4]<119&&o[S+a*4+4]<119)continue;let b=(y>>7)*32+(M>>7),T=l.get(b);T||(T={pos:[],basis:[],index:[],ids:new Uint16Array((h+1)*(h+1))},l.set(b,T));let w=y%128*(h+1)+M%128,A=d(T,w,M,y,S),C=d(T,w+1,M+1,y,S+4),D=d(T,w+h+1,M,y+1,S+a*4),N=d(T,w+h+2,M+1,y+1,S+a*4+4);T.index.push(A,D,C,C,D,N)}function d(y,M,S,b,T){if(y.ids[M])return y.ids[M]-1;let w=(o[T+2]*256+o[T+3])*625e-7;return u(34+S/80,b/80,y.basis,y.basis.length),y.pos.push(34+S/80,w,b/80),(y.ids[M]=y.pos.length/3)-1}let f=Oy(s,e,t,n,r),m=P0(s),v=I0(s),g=D0(s),p=new s.ShaderMaterial({uniforms:{...t,...i.atmosphere.uniforms,detailGrid:{value:0},tile:{value:m},grit:{value:v},riverStones:{value:g},basaltSand:t.gravelMap,basaltNormal:t.gravelN},vertexShader:n+Ly,fragmentShader:n+qs+i.atmosphere.glsl+Ad+B0+Ny+L0+Oc+Uy}),x=zy(s,e,p,u),_=[];for(let y of l.values()){let M=new s.BufferGeometry;M.setAttribute("position",new s.Float32BufferAttribute(y.pos,3)),M.setAttribute("basis",new s.Float32BufferAttribute(y.basis,4)),M.setIndex(y.index),M.computeBoundingSphere(),M.boundingSphere.radius+=.012;let S=new s.Mesh(M,p);S.name="克罗萨 · 冰水主槽与浅汊",S.renderOrder=1,S.matrixAutoUpdate=!1,e.add(S),_.push(S)}return l.clear(),{prepare(y,M,S){y.compile(_[0],M,S),y.compile(x.mesh,M,S)},update(y){f.update(y.position),x.update(y.position);for(let M of _){let S=M.geometry.boundingSphere;M.visible=!(t.inlay.value===1&&Math.abs(S.center.x-50)+S.radius<3.91&&Math.abs(S.center.z-13.692)+S.radius<3.57&&y.position.distanceTo(S.center)+S.radius<2.37)}},dispose(){f.dispose(),x.dispose(),p.dispose(),m.dispose(),v.dispose(),g.dispose();for(let y of _)e.remove(y),y.geometry.dispose()}}}function Oy(s,e,t,n,i){let{data:r,width:o,height:a}=t.channel.value.image,c=globalThis.matchMedia?.("(pointer: coarse)").matches,l=c?24:38,h=c?256:512,u=new Uint8Array(h*h*4),d=new s.DataTexture(u,h,h);d.magFilter=d.minFilter=s.LinearFilter,d.needsUpdate=!0;let f=new s.Vector3;t.stoneContours={value:d},t.contourOrigin={value:f};function m(D,N,W,k){let J=Math.abs(W)*1e3;if(J<.074)return;let ae=(D-f.x)*h/.064+h*.5-.5,Y=(N-f.y)*h/.064+h*.5-.5,G=Math.max(.67,J*h/64),ce=Math.cos(38*k),ne=Math.sin(38*k),ve=J*(.304+.36*k),ue=1/(.69+.21*Math.sin(41*k)),oe=G*1.52;for(let me=Math.max(0,Math.floor(Y-oe));me<=Math.min(h-1,Y+oe);me++)for(let q=Math.max(0,Math.floor(ae-oe));q<=Math.min(h-1,ae+oe);q++){let Z=q-ae,we=me-Y,Fe=(Z*ce+we*ne)/G,Ne=(we*ce-Z*ne)*ue/G,He=Fe*Fe+Ne*Ne;if(He>2.29)continue;let We=4*(q+me*h);u[We]=Math.max(u[We],Math.min(255,212*ve*Math.sqrt(Math.max(0,1-He)))),u[We+1]=Math.max(u[We+1],Math.min(255,342-149*He)),u[We+2]=Math.max(u[We+2],Math.min(255,290-126*He))}}let v=new s.InstancedBufferGeometry,g=new s.IcosahedronGeometry(1,0),p=[],x=[],_=new Map,y=g.attributes.position.array;for(let D=0;D<y.length;D+=3){let N=y[D],W=y[D+1],k=y[D+2],J=N+","+W+","+k;_.has(J)||(_.set(J,p.length/3),p.push(N,W,k)),x.push(_.get(J))}g.dispose();let M=new s.InstancedBufferAttribute(new Float32Array(l*l*8),4);M.setUsage(s.DynamicDrawUsage);let S=new s.InstancedBufferAttribute(new Float32Array(l*l*8),4);S.setUsage(s.DynamicDrawUsage),v.setAttribute("uncut",S),v.setAttribute("position",new s.Float32BufferAttribute(p,3)),v.setIndex(x),v.setAttribute("stone",M);let b=new s.ShaderMaterial({uniforms:t,vertexShader:n+Ed+`
    attribute vec4 stone,uncut;
    varying vec3 info;
    vec2 gravelLevel(vec2 x,float height){
      vec4 r=riverAt(x);
      float stage=dot(r.ba,vec2(4.08,.0159375));
      float y=channelFloor(x,height,stage,r);
      return vec2(y,stage)-.0024*(1.-smoothstep(.13,.57,length(x-vec2(35.,17.))));
    }
    void main(){
      vec2 x=stone.xy,st=x*80.,q=floor(st),ab=fract(st);
      vec2 b=gravelLevel((q+vec2(1.,0.))/80.,uncut.y);
      vec2 c=gravelLevel((q+vec2(0.,1.))/80.,uncut.z);
      bool first=ab.x+ab.y<1.;
      vec2 a=gravelLevel((q+(first?0.:1.))/80.,first?uncut.x:uncut.w);
      vec2 ground=first?a*(1.-ab.x-ab.y)+b*ab.x+c*ab.y:
        a*(ab.x+ab.y-1.)+b*(1.-ab.y)+c*(1.-ab.x);
      vec2 tilt=80.*(first?vec2(b.x-a.x,c.x-a.x):vec2(a.x-c.x,a.x-b.x));
      float d=distance(cameraPosition,vec3(x.x,ground.x,x.y));
      float k=stone.w;
      float size=abs(stone.z)*(1.-smoothstep(.47,1.,d/(stone.z>0.?.036:.0074)));
      vec3 aPos=position;
      aPos.y*=.42+.39*k;
      aPos.z*=.69+.21*sin(41.*k);
      float ct=cos(k*38.),sn=sin(k*38.);
      aPos.xz=mat2(ct,-sn,sn,ct)*aPos.xz;
      aPos.y+=dot(tilt,aPos.xz)-.072;
      p=vec3(x.x,ground.x,x.y)+size*aPos;
      info=vec3(k,position.y,1000.*(p.y-ground.y));
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }
  `,fragmentShader:n+`
    varying vec3 info;
    uniform sampler2D gravelMap;
    void main(){
      vec3 n=normalize(cross(dFdx(p),dFdy(p)));
      float fleck=texture2D(gravelMap,(p.xz+.47*p.y)*486.).r;
      vec3 col=mix(vec3(.119,.134,.152),vec3(.52,.498,.446),info.x);
      float light=max(0.,dot(n,L))*smoothstep(.01,.24,L.y);
      float wet=1.-smoothstep(.0,.43,info.z);
      col*=.59+.9*fleck;
      col*=.34+.38*smoothstep(-.27,.47,info.y)+.58*light;
      col*=1.-.38*wet;
      col+=vec3(.17)*wet*light*pow(max(0.,dot(n,normalize(L+normalize(cameraPosition-p)))),22.);
      gl_FragColor=vec4(col*mix(vec3(1.),vec3(.22,.35,.54),dusk),1.);
    }
  `}),T=new s.Mesh(v,b);T.frustumCulled=!1,T.visible=!1,T.name="克罗萨 · 滩洲砾石",e.add(T);let w,A;function C(D,N){let W=Math.round(80*(D-34)),k=Math.round(80*N);return W>=0&&W<o&&k>=0&&k<a?4*(W+o*k):-1}return{update(D){let N=D.x,W=D.z;if(f.z=0,N<34||N>64||W<0||W>18||t.inlay.value===1&&Math.abs(N-50)<4.34&&Math.abs(W-13.692)<3.83){T.visible=!1;return}let k=C(N,W);if(k<0||r[k]<32||Math.abs(D.y-(r[k+2]*256+r[k+3])/16e3)>.043){T.visible=!1;return}let J=Math.floor(N*500),ae=Math.floor(W*500);if(w!==J||A!==ae){w=J,A=ae;let Y=0;u.fill(0),f.set(J*.002,ae*.002,1);for(let G of[!0,!1]){let ce=(G?.086:.019)/l,ne=Math.round(N/ce)-l/2,ve=Math.round(W/ce)-l/2;for(let ue=ve;ue<ve+l;ue++)for(let oe=ne;oe<ne+l;oe++){let me=Math.imul(oe,2146121005)^Math.imul(ue,2204935819);me=Math.imul(me^me>>>16,668265261),me^=me>>>15;let q=(oe+.062+.87*(me&255)/255)*ce,Z=(ue+.062+.87*(me>>>8&255)/255)*ce,we=C(q,Z);if(we<0||r[we]<65)continue;let Fe=Math.floor(Math.fround(Math.fround(q)*80)),Ne=Math.floor(Math.fround(Math.fround(Z)*80));S.setXYZW(Y,i(Fe,Ne),i(Fe+1,Ne),i(Fe,Ne+1),i(Fe+1,Ne+1));let He=(me>>>16&255)/255,We=(me>>>24)/255,L=.67+.21*Math.sin(q*214+Z*313)+.17*Math.sin(Z*407-q*151),_e=(G?.00164:-235e-6)*(.124+.86*He**3)*L;m(q,Z,_e,We),M.setXYZW(Y++,q,Z,_e,We)}}d.needsUpdate=!0,v.instanceCount=Y,M.needsUpdate=!0,S.needsUpdate=!0}T.visible=v.instanceCount>0,f.z=T.visible?1:0},dispose(){e.remove(T),v.dispose(),b.dispose(),d.dispose()}}}function G0(s){function e(i){let r=i|0;return()=>(r=Math.imul(1664525,r)+1013904223|0,(r>>>0)/4294967296)}function t(i,r){let o=i<0?new s.OctahedronGeometry(1):new s.IcosahedronGeometry(1,i),a=o.attributes.position,c=[],l=e(r),h=.67+.19*l(),u=.31*(l()-.5),d=x=>Math.sign(x)*Math.pow(Math.abs(x),h);for(let x=0;x<a.count;x++){let _=d(a.getX(x)),y=d(a.getY(x)),M=d(a.getZ(x)),S=Math.abs(Math.sin(7*_-3*y+5*M+r)),b=i>=2?.035*Math.cos(18*_+9*y-15*M+r)-.093*Math.exp(-S*7):0,T=.96+.098*Math.sin(4*_+5*y-2*M+r)+.068*Math.cos(11*_-y+9*M+r)+b,w=Math.min(y,.78-.25*_-.19*M+b),A=Math.max(.19,Math.min(1,.52+w*.83))*(1+b*2.8);c.push(A,A,A),a.setXYZ(x,.79*_*T+u*w,.54*w*T+.22,.62*M*T+.07*_)}o.setAttribute("color",new s.Float32BufferAttribute(c,3)),o.computeVertexNormals();let f=o.attributes.normal,m=new s.Vector3,v=new s.Vector3,g=new Map,p=[];for(let x=0;x<a.count;x++){let _=[a.getX(x),a.getY(x),a.getZ(x)].map(y=>Math.round(y*1e4)).join("/");g.has(_)||g.set(_,new s.Vector3),p.push(g.get(_).add(v.fromBufferAttribute(f,x)))}for(let x of g.values())x.normalize();for(let x=0;x<a.count;x++)v.fromBufferAttribute(a,x),v.y=(v.y-.22)*1.4,m.fromBufferAttribute(f,x).lerp(p[x],.77).lerp(v.normalize(),i>=1?.13:.35).normalize(),f.setXYZ(x,m.x,m.y,m.z);return o}function n(i){if(!i)return null;let r=new DataView(i.buffer,i.byteOffset,i.byteLength);if(r.getUint32(0)!==1263686449)throw Error("Unknown boulder scan format");let o=[],a=4;for(let c=0;c<4;c++){let l=r.getUint32(a,!0),h=r.getUint32(a+4,!0);if(a+=8,l>65535||h>65535||a+8*l+6*h>i.byteLength)throw Error("Truncated scan");let u=new Float32Array(l*3),d=new Float32Array(l*3);for(let v=0;v<l;v++,a+=8){let g=3*v;u[g]=r.getInt16(a,!0)/3e4,u[g+1]=r.getInt16(a+2,!0)/3e4,u[g+2]=r.getInt16(a+4,!0)/3e4;let p=r.getInt16(a+6,!0)/2e4,x=s.MathUtils.smoothstep(u[g+1],-.12,.265),_=p*(.49+.66*x);d[g]=d[g+1]=d[g+2]=_}let f=new Uint16Array(h*3);for(let v=0;v<f.length;v++,a+=2)f[v]=r.getUint16(a,!0);let m=new s.BufferGeometry;m.setIndex(new s.BufferAttribute(f,1)),m.setAttribute("position",new s.BufferAttribute(u,3)),m.setAttribute("color",new s.BufferAttribute(d,3)),m.computeVertexNormals(),m.computeBoundingSphere(),o.push(m)}return o}return{stoneShape:t,readBoulder:n}}var By=s=>Math.min(1,Math.max(0,s));function ai(s,e,t){let n=By((t-s)/(e-s));return n*n*(3-2*n)}function Ln(s,e,t){return s+(e-s)*t}function H0(s,e,t){let n=t.image.data;function i(h,u,d,f){let m=h*64-.5,v=u*64-.5,g=d*64-.5,p=Math.floor(m),x=Math.floor(v),_=Math.floor(g),y=(p&63)*2,M=(p+1&63)*2,S=(x&63)*128,b=(x+1&63)*128,T=(_&63)*8192+f,w=(_+1&63)*8192+f,A=m-p,C=v-x;return Ln(Ln(Ln(n[T+S+y],n[T+S+M],A),Ln(n[T+b+y],n[T+b+M],A),C),Ln(Ln(n[w+S+y],n[w+S+M],A),Ln(n[w+b+y],n[w+b+M],A),C),g-_)/255-.5}let r=new Map,o=new Map,a=1921*4;function c(h,u){let d=h+8192*u;if(r.has(d))return r.get(d);let f=h/80,m=u/80,v=Math.min(1919.999999,Math.max(0,h*.25+240)),g=Math.min(1199.999999,Math.max(0,u*.25+240)),p=v-(v|0),x=g-(g|0),_=4*((v|0)+(g|0)*1921),y=T=>Ln(Ln(s[_+T],s[_+4+T],p),Ln(s[_+a+T],s[_+a+4+T],p),x),M=y(0)*.256+y(1)*.001-1.024;if(M>0){let T=y(2)/127.5-1,w=y(3)/127.5-1,A=i(f*.047,m*.047,M*.021,0),C=i(f*.047,m*.047,M*.021,1),D=f*.134+.024*A,N=m*.134+.024*C,W=i(D,N,M*.046,0),k=i(D,N,M*.046,1),J=i(f*.294+.013*W,m*.294+.013*k,M*.12,1),ae=(.08*(Math.abs(W)-.16)+.048*k+.029*A+.026*J)*(T*T+w*w);M+=Math.min(.023,Math.max(-.023,ae))*ai(.005,.091,M)*Ln(1,.56,ai(1.65,2.12,M))*ai(.6,1,Math.max(Math.abs(f-50)/5.15,Math.abs(m-13.692)/4.75))}r.size>=16384&&(r.clear(),o.clear()),o.set(d,M);let S=4*(Math.min(2400,Math.max(0,h-2720))+2401*Math.min(1440,Math.max(0,u))),b=e[S]/255;if(b>.25){let T=(e[S+2]*256+e[S+3])/16e3;M=Ln(M,T+67e-5-58e-5*ai(.41,.71,b),ai(.25,.523,b))}return Math.abs(f-35)<.57&&Math.abs(m-17)<.57&&(M-=.0024*(1-ai(.13,.57,Math.hypot(f-35,m-17)))),r.set(d,M),M}function l(h,u,d){let f=h*80,m=u*80,v=Math.floor(f),g=Math.floor(m),p=f-v,x=m-g,_=c(v+1,g),y=c(v,g+1),M=p+x<1,S=M?c(v,g):c(v+1,g+1);if(d){d.x=80*(M?S-_:y-S),d.z=80*(M?S-y:_-S);let b=v-2720,T=4*(b+2401*g);d.stream=b>=0&&b<2400&&g>=0&&g<1440?Math.max(e[T+4],e[T+9604],e[M?T:T+9608])/255:0}return M?S*(1-p-x)+_*p+y*x:S*(p+x-1)+_*(1-x)+y*(1-p)}return l.upland=(h,u)=>(c(h,u),o.get(h+8192*u)),l}function W0(s,e,t,n){let i=`
    attribute vec4 seed;
    attribute vec4 ground;
    attribute vec3 color;
    uniform float t;
    varying vec3 world;
    varying vec4 v;
    void main(){
      float d=distance(cameraPosition,seed.xyz);
      float f=1.-smoothstep(.59,1.,d/ground.a);
      if(f<=.0){gl_Position=vec4(2.,2.,2.,1.);return;}
      float a=ground.z,cs=cos(27.83*a),sn=sin(27.83*a);
      vec3 q=position;
      vec2 grad=ground.xy;
      vec2 pair=mat2(cs,-sn,sn,cs)*q.xz;
      q.xz=pair*vec2(1.08,.76+.32*a);
      q.y=q.y*(.81+.26*a)-.073-dot(q.xz,grad)*.71;
      q*=1.+.07*sin(4.*q.x+q.y*3.7+q.z*4.+13.*a);
      world=seed.xyz+q*(seed.w*f);
      v=vec4(a,color.r,grad);
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    }`,r=`
    varying vec3 world;
    varying vec4 v;
    uniform vec3 L;
    uniform float dusk,scanBlend;
    uniform sampler2D cliff,rockScan,gravelMap;
    void main(){
      if(cameraPosition.y<.0&&world.y<.0)discard;
      vec3 n=normalize(cross(dFdx(world),dFdy(world)));
      float sun=smoothstep(-.04,.18,L.y)*smoothstep(-.24,.32,dot(L,normalize(vec3(v.z,1.,v.w))));
      float y=world.y,k=v.x;
        vec2 st=vec2(world.x+.43*world.y,world.z-.86*world.y)*203.;
        vec3 img=mix(texture2D(cliff,st*.383).rgb,texture2D(rockScan,st).rgb,scanBlend);
        float grit=texture2D(gravelMap,st*3.7).g;
        vec3 col=mix(vec3(.129,.147,.164),vec3(.328,.304,.27),k);
        col*=.30+1.16*img+.39*grit;
        float moss=smoothstep(.55,.93,n.y+.41*(grit-.51)+.2*k)*smoothstep(.012,.061,y)*(1.-smoothstep(.48,1.42,y));
        col=mix(col,col*vec3(.79,1.16,.71),.75*moss);
        float ice=smoothstep(1.96,2.81,y+.19*(k-.5))*smoothstep(.28,.81,n.y+.26*(img.r-.46));
        col=mix(col,vec3(.84,.886,.967)*(.82+.18*k),ice);
        col*=.46+.65*clamp(v.y,.05,1.12);
        col*=.53+.47*smoothstep(.00013,.00172,y);
        float diffuse=max(0.,dot(n,L));

      col*=vec3(.481,.565,.69)+vec3(1.04,.846,.65)*sun*diffuse;
      gl_FragColor=vec4(mix(col,col*vec3(.18,.275,.43),dusk),1.);
    }`,o=new s.ShaderMaterial({uniforms:t,vertexShader:i,fragmentShader:r}),{stoneShape:a}=G0(s);function c(h,u,d,f,m=-1){let v=a(f,102+m*11),g=new s.InstancedBufferAttribute(new Float32Array(u*u*4),4),p=new s.InstancedBufferAttribute(new Float32Array(u*u*4),4);g.setUsage(s.DynamicDrawUsage),p.setUsage(s.DynamicDrawUsage);let x=new s.InstancedBufferGeometry;function _(C){x.setIndex(C.index),x.setAttribute("position",C.attributes.position),x.setAttribute("color",C.attributes.color)}_(v),x.setAttribute("seed",g),x.setAttribute("ground",p),x.instanceCount=0;let y=new s.Mesh(x,o);y.frustumCulled=!1,y.visible=!1,e.add(y);let M={},S=u*h*.365,b=Math.max(2,Math.floor(u*.152)),T=1/0,w=1/0;function A(C,D){if(D>S*3.5||D<-.002){y.visible=!1;return}let N=Math.round(C.x/(b*h))*b-u/2,W=Math.round(C.z/(b*h))*b-u/2;if(N!==T||W!==w){T=N,w=W;let k=0;for(let J=W;J<W+u;J++)for(let ae=N;ae<N+u;ae++){let Y=Math.imul(ae,1003724343)^Math.imul(J,2772081209)^582497675;Y=Math.imul(Y^Y>>>16,2146121005),Y=Math.imul(Y^Y>>>15,2221713035),Y^=Y>>>16;let G=(ae+.087+.826*(Y&255)/255)*h,ce=(J+.073+.854*(Y>>>8&255)/255)*h,ne=n(G,ce,M);if(ne<-48e-5||M.stream>.25||(G-17.41)**2+(ce-20.934)**2<.085**2)continue;let ve=M.x*M.x+M.z*M.z;if(ve>4.84)continue;let ue=(Y>>>16&255)/255,oe=(Y>>>24)/256,me=.5+.25*Math.sin(G*379+ce*129)+.25*Math.sin(G*768-ce*605),q=ai(.003,.034,ne)*(1-ai(.61,1.196,ne+.21*me))*(1-ai(.105,.56,ve))*(1-ai(.19,.48,M.stream)),Z=.5+.24*Math.sin(G*58-ce*91)+.26*Math.sin(G*178+ce*74+3*me);if(oe>(.31+.61*me)*(1-.79*q)*(d>.003?.2+.86*Z:1))continue;let we=d*(.123+.91*ue*ue);g.setXYZW(k,G,ne,ce,we),p.setXYZW(k,M.x,M.z,ue,S*(.6+.4*ue)),k++}x.instanceCount=k,g.needsUpdate=p.needsUpdate=!0}y.visible=x.instanceCount>0}return{move:A,scan(C){m>=0&&_(C[m])},dispose(){x.dispose(),v.dispose()}}}let l=[c(.023,44,.0054,1,3),c(.008,52,.00156,1,3),c(.00175,52,405e-6,1),c(36e-5,54,91e-6,0)];return t.placeBasalt={value:h=>{for(let u of l)u.scan(h)}},{update(h,u){for(let d of l)d.move(h,u)},dispose(){for(let h of l)h.dispose();o.dispose()}}}var ky=s=>Math.max(0,Math.min(1,s)),Td=s=>{let e=ky(s);return e*e*(3-2*e)},Ti=s=>-2.42+.42*Math.sin(s*.73+1.2)+.34*Math.cos(s*.23);function Cd(s){let{sin:e,cos:t,abs:n}=Math;return(i,r)=>{let o=Math.hypot(i,r+10),a=o>25?s(i,r):0;if(o>=63)return a;let c=Math.max(0,n(i)-1.1),l=Math.max(0,c-8),h=Math.min(8,c)+l/(1+.055*l),u=.07*e(r*.94+i)+.036*t(r*2.78-i*1.56)+.019*e(i*4.4+r*3.68)+h*(.27+.09*t(r*.52))+.038*t(9*i+6*r)*e(2.2*r)+Td(l/12)*(.54*e(i*.41+r*.31)+.72*t(r*.22-i*.18)+.28*e(i*.78+r*.5))-(.78+.2*e(-r*.543))*Math.exp(-(((i-Ti(r))/.81)**2));return u+(a-u)*Td((o-25)/38)}}function Rd(s){let e=887129,t=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296;for(let n=-20;n<=20;n++)for(let i=-20;i<=20;i++){let r=(i+t())*3.7,o=(n+t())*3.7-10;if(Math.hypot(r,o+10)>67||Math.abs(r)<16&&o>-43&&o<8||Math.abs(r-Ti(o))<1.45||Math.abs(r)<3.3&&o<14&&o>4||t()<.09+.045*Math.sin(r*.52+o*.087))continue;let a=7+13*t(),c=.17+.29*t(),l=t()*1.52-.76,h=Math.hypot(r,o+10)+7*Math.sin(.16*r+.19*o)+6*Math.cos(.32*r-.07*o);Math.sin(r*195.66+o*48.49)<-1+.97*Td((h-28)/37)||s(r,o,a,c,l)}}function Vy(s){let e=Math.sin,t=Math.cos,n=421633;function i(){return n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296}function r(a){for(let c=0;c<a;c++)i()}r(201*401);for(let a=0;a<260;a++){let c=i()*32-16,l=i()*51-43,h=-2.42+.42*e(l*.73+1.2)+.34*t(l*.23);if(Math.abs(c)<3.22&&l>-19||Math.abs(c-h)<1.4)continue;let u=.14+.41*i(),d=7+12*i(),f=Math.abs(c)<5&&l>-22;s(c,l,d,u),r(2+(f?10:0)+(f?5:3)*(3+10*(f?22:8)))}s(-1.03,-4.15,12,.287),s(1.18,-6.86,12.7,.52);let o=n;n=3424865639;for(let a=0;a<11;a++){let c=1.3+i()*3.4,l=-16-i()*4,h=.079+i()*.13,u=4.2+4.8*i();s(c,l,u,h),r(1127)}n=1486226236;for(let a=0;a<168;a++){let c=i()*40-20,l=i()*24-46,h=.14+i()*.35,u=6+12*i();s(c,l,u,h),r(251)}n=o,Rd(s);for(let a=-35;a<=35;a++)for(let c=-62;c<=62;c++){let l=(c+i())*5.5+3.71*t(.341*a-.526*c),h=(a+i())*5.5-14+3.68*e(.53*c+.351*a);if(Math.hypot(l,h+10)<67)continue;let u=.15*e(.027*l+.018*h)+.11*e(.091*l-.058*h)+.08*t(.039*l+.125*h),d=Math.hypot((l+24*t(.017*h))/306,(h+15*e(l*.036))/142)+u;d+i()*.42>.98||i()<.108+.33*u||s(l,h,(6.1+13.3*i())*(1-.31*d),.14+.25*i())}for(let a=0;a<287;a++){let c=(i()-.5)*3760,l=183-.24*c+118*e(.004*c+1.2)+(i()<.71?-1:1)*(255+610*i()**2),h=21+97*i(),u=5+7*i();for(let d=0;d<h*.96;d++){let f=2.4*d,m=h*Math.sqrt(i()),v=c+m*1.55*e(f),g=l+m*.57*t(f)-m*.49*e(f);Math.hypot(v/167,g/91)<1||i()<.23||s(v,g,u*(.57+.48*i()),.08+.18*i())}}}function Gy(s){let e=document.createElement("canvas");e.width=e.height=192;let t=e.getContext("2d"),n=327179,i=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function r(a,c,l,h,u){let d=a+h*Math.cos(l),f=c+h*Math.sin(l);if(t.strokeStyle="#533f2f",t.lineWidth=.67+.66*u,t.beginPath(),t.moveTo(a,c),t.lineTo(d,f),t.stroke(),u){r(d,f,l+(i()-.5)*.36,h*.71,u-1);for(let m of[-1,1])r(a+.67*(d-a),c+.67*(f-c),l+m*(.59+i()*.42),h*.69,u-1)}else for(let m=0;m<9;m++){let v=i()*1.6,g=l+(i()-.5)*4.1;t.beginPath(),t.ellipse(a+v*(d-a),c+v*(f-c),6+4*i(),1.6+2.3*i(),g,0,2*Math.PI),t.fillStyle=["#bcb574","#e9e7a2","#99ac6b","#fbf8ba"][Math.floor(4*i())],t.fill()}}for(let a=-1;a<=1;a++)r(96,1,1.57+a*.51,57,3);let o=new s.CanvasTexture(e);return o.flipY=!1,o}function q0(s,e,t,n){let i=[],r=[],o={},c=new Uint8Array(1048576),[l,h,u]=ci.forest,d=Cd((S,b)=>(n(l+S*.001,u+b*.001)-h)*1e3);function f(S,b,T,w){let A=l+S*.001,C=u+b*.001,D=Math.hypot(S,b+10)<=67,N=D?h+d(S,b)*.001:n(A,C,o);if(!D&&(o.stream>.13||o.x**2+o.z**2>.49||N<.059||N>.39))return;let W=Math.sin(S*10+b*4.63)*617.172;W-=Math.floor(W),i.push(A,N,C,T*.001);let k=Math.min(1,Math.max(0,(Math.hypot(S,b)-18)/24)),J=(2.21+k*.84)/T+.082*W+.029*k;r.push(W,w/T,Math.min(.337,J),D?1:0);let ae=1024*.5+S*.225,Y=1024*.5+b*.225,G=.84+T*.054;for(let ce=Math.max(0,Math.floor(Y-G));ce<Math.min(1024,Y+G);ce++)for(let ne=Math.max(0,Math.floor(ae-G));ne<Math.min(1024,ae+G);ne++){let ve=Math.max(0,1-((ne-ae)**2+(ce-Y)**2)/(G*G));c[ne+ce*1024]=Math.min(255,c[ne+ce*1024]+Math.round(ve*254))}}Vy(f);let m=new s.DataTexture(c,1024,1024,s.RedFormat);m.generateMipmaps=!0,m.magFilter=s.LinearFilter,m.minFilter=s.LinearMipmapLinearFilter,m.needsUpdate=!0,t.thicket={value:m};let v=Gy(s),g=[],p=[],x=[];for(let S=0;S<=2;S++)for(let b=0;b<=5;b++){let T=b*1.256637,w=g.length/3;g.push((1.21-.51*S)*Math.cos(T),.476*S-.048,(1.21-.51*S)*Math.sin(T)),p.push(-1,0),S&&b&&x.push(w-7,w-1,w,w-7,w,w-6)}for(let S=0;S<19;S++){let b=S*2.4,T=g.length/3,w=Math.cos(b),A=Math.sin(b),C=S/19,D=.346+.516*C,N=(1.19-.69*C*C)*(1+.158*Math.cos(S*17.4));for(let W=0;W<=2;W++)for(let k of[-1,1]){let J=W*.5,ae=k*(.21+.49*Math.sin(J*2.46)),Y=N*(J+.04);if(g.push(w*Y-A*ae,D+.234*J+.052*Math.sin(S*13+J*4.4)+(.074+.064*Math.sin(S*15.3))*ae,A*Y+w*ae),p.push(.5+.5*k,J),W&&k===1){let G=T+2*W;x.push(G-2,G,G+1,G-2,G+1,G-1)}}}let _=new s.InstancedBufferGeometry;_.setAttribute("position",new s.Float32BufferAttribute(g,3)),_.setAttribute("uv",new s.Float32BufferAttribute(p,2)),_.setAttribute("site",new s.InstancedBufferAttribute(new Float32Array(i),4)),_.setAttribute("shape",new s.InstancedBufferAttribute(new Float32Array(r),4)),_.setIndex(x),_.instanceCount=i.length/4;let y=new s.ShaderMaterial({side:s.DoubleSide,uniforms:{...t,leaves:{value:v},standOrigin:{value:new s.Vector3(l,h,u)}},vertexShader:`
    attribute vec4 site;
    attribute vec4 shape;
    uniform int inlay;
    uniform float t;
    uniform vec3 L;
    varying vec2 st;
    varying vec4 v;
    varying float closeTree;
    void main(){
      // One continuous crown, including at the edge of the detail mesh.
      // Only retract sprays near the lens where individual branches take
      // over. Keep every leaf test tied to the tree, never a pixel hash.
      st=uv;
      closeTree=inlay==2?shape.w:0.;
      float a=shape.x*6.28;
      vec2 p=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xz;
      float radius=st.x<.0?shape.y:shape.z;
      if(closeTree>0.){
        float range=distance(cameraPosition,site.xyz+vec3(0.,site.w*.58,0.));
        radius*=st.x<.0?smoothstep(.009,.026,range):.68+.32*smoothstep(.005,.018,range);
      }
      vec2 branch=p*radius;
      vec3 q=vec3(branch.x,position.y,branch.y);
      if(st.x>=0.)q.y+=.046*sin(a*3.+19.*position.y+2.*p.x)*st.y;
      q.x+=(.091*shape.x-.045+.009*sin(a+t*1.76))*q.y*q.y;
      q.z+=.028*sin(a+q.y*4.3)*q.y;
      vec3 world=site.xyz+site.w*q;
      float range=distance(world,cameraPosition);
      float side=dot(p,L.xz)*.36;
      v=vec4(shape.x,q.y,side,range);
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    }`,fragmentShader:`
    uniform sampler2D leaves;
    uniform vec3 standOrigin;
    uniform float dusk;
    uniform vec3 L;
    varying vec2 st;
    varying vec4 v;
    varying float closeTree;
    void main(){
      vec4 s=texture2D(leaves,st);
      vec3 tint=vec3(.284,.211,.153);
      float fade=smoothstep(1.7,3.68,v.w);
      if(st.x>=0.){
        float detail=closeTree*(1.-smoothstep(.004,.013+v.x*.004,v.w));
        if(s.a<.365-.29*smoothstep(.03,.27,v.w)+.72*fade+.73*detail)discard;
        tint=mix(vec3(.13,.21,.103),vec3(.311,.373,.132),v.x);
        tint*=.34+.76*s.rgb;
        tint*=.88+.18*st.y+.077*sin(v.x*13.+v.y*21.);
      }else{
        tint*=.84+.143*sin(v.y*67.4+v.x*5.18)+.068*cos(v.x*19.+v.y*371.);
      }
      float d=smoothstep(.18,1.,v.y+.36*v.z);
      float sun=smoothstep(-.07,.25,L.y)*max(.0,v.z+L.y);
      vec3 col=tint*(.48+.61*d)*(vec3(.552,.614,.734)+vec3(1.1,.91,.68)*sun);
      // Average the light across sub-pixel leaf clusters on the far bank.
      col=mix(col,vec3(.127,.192,.111)*(.77+.29*d+.34*sun),.82*smoothstep(.51,2.15,v.w));
      // The space under the boughs is the same humid air as the path.
      // A tree seen through a gap must not sit as a black silhouette in
      // front of more distant, sunlit mist on the high-resolution layer.
      vec3 eye=(cameraPosition-standOrigin)*1000.;
      float mist=(1.-smoothstep(2.,16.,eye.y))*(1.-smoothstep(16.,62.,length(eye.xz+vec2(0.,10.))));
      col=mix(col,vec3(.305,.453,.429),mist*(1.-exp(-min(1.22,v.w*28.)))*(1.-.63*d));
      gl_FragColor=vec4(col*mix(vec3(1.),vec3(.18,.27,.46),dusk),1.);
    }`}),M=new s.Mesh(_,y);return M.frustumCulled=!1,e.add(M),{update(S){let b=Math.hypot(S.x-l,S.y-h,S.z-u+.01);M.visible=b<6.25},dispose(){_.dispose(),y.dispose(),v.dispose(),m.dispose()}}}function X0(s,e,t){let{heights:n,cliff:i,moss:r,shade:o,noise:a,river:c}=t,l=1921,h=1201,u=new s.Group;u.name="群峰 · 冰川谷地与陆架",e.add(u);let d=H=>Math.min(1,Math.max(0,H));function f(H,F,re){let te=new s.DataTexture(H,F,re,s.RGBAFormat);return te.magFilter=te.minFilter=s.LinearFilter,te.needsUpdate=!0,te}let m=new Uint8Array(l*h*4);for(let H=0,F=0;H<h;H++)for(let re=0;re<l;re++,F++){let te=0,Q=0;for(let ge=1;ge<=3;ge++){let Le=ge===1?.69:ge===2?.23:.08;te+=Le*(n[F-Math.min(re,ge)]-n[F+Math.min(l-re-1,ge)])/(100*ge),Q+=Le*(n[F-l*Math.min(H,ge)]-n[F+l*Math.min(h-H-1,ge)])/(100*ge)}let le=127/Math.sqrt(1+te*te+Q*Q),K=n[F]+1024;m[4*F]=K>>>8,m[4*F+1]=K&255,m[4*F+2]=Math.round(128+le*te),m[4*F+3]=Math.round(128+le*Q)}let v=2401,g=1441,p=new Uint8Array(v*g*4);for(let H=0;H<c.length-1;H++){let[F,re,te,Q]=c[H],[le,K,ge,Le]=c[H+1],Se=le-F,be=K-re,Oe=1/Math.max(1e-9,Se*Se+be*be),V=Math.max(Q,Le)*.0027+.06,Ae=Math.max(0,Math.floor((Math.min(F,le)-V-34)*80)),Ue=Math.min(v-1,Math.ceil((Math.max(F,le)+V-34)*80)),Ce=Math.max(0,Math.floor((Math.min(re,K)-V)*80)),Ee=Math.min(g-1,Math.ceil((Math.max(re,K)+V)*80));for(let ye=Ce;ye<=Ee;ye++)for(let qe=Ae;qe<=Ue;qe++){let it=qe/80+34-F,Xe=ye/80-re,ot=d((it*Se+Xe*be)*Oe),Ot=Math.sqrt((it-ot*Se)**2+(Xe-ot*be)**2)*1e3/Math.max(23,Q+(Le-Q)*ot),Yn=Math.round(255*d(1-Ot/2.75)),U=4*(ye*v+qe);if(Yn<=p[U])continue;let ie=Math.round((te+(ge-te)*ot)*16);p[U]=Yn,p[U+1]=it*be-Xe*Se>0?255:0,p[U+2]=ie>>>8,p[U+3]=ie&255}}let x=f(m,l,h),_=f(p,v,g),y=H0(m,p,a);function M(){let H=new Float32Array(262144),F=new Uint8Array(H.length*4),re=17639,te=Float32Array.from({length:65536},()=>(re=Math.imul(re,1664525)+1013904223>>>0,re/4294967296-.5)),Q=(Se,be)=>(Se&511)+(be&511)*512,le=(Se,be)=>te[Se*181+be*197&65535],K=(Se,be,Oe,V)=>{let Ae=Se*Oe,Ue=be*V,Ce=Math.floor(Ae),Ee=Math.floor(Ue),ye=Ae-Ce,qe=Ue-Ee,it=(Ce+Oe)%Oe,Xe=(Ee+V)%V,ot=(it+1)%Oe,Rt=(Xe+1)%V;return(le(it,Xe)*(1-ye)+le(ot,Xe)*ye)*(1-qe)+(le(it,Rt)*(1-ye)+le(ot,Rt)*ye)*qe};for(let Se=0;Se<512;Se++)for(let be=0;be<512;be++){let Oe=be/512,V=Se/512,Ae=Q(be,Se),Ue=K(Oe,V,41,24)*.021+K(Oe,V,146,125)*.006,Ce=Oe+.034*K(Oe,V,6,7)+Ue,Ee=V+.061*K(Oe,V,9,8)+Ue*.6,ye=Math.abs(K(Ce,Ee,53,17)+.24*K(Ce,Ee,91,29));H[Ae]=.81*K(Ce,Ee,16,52)+.39*K(Ce,Ee,47,89)+.29*K(Ce,Ee,12,191)+.21*K(Ce,Ee,143,273)+.58*K(Ce,Ee,68,13)+.28*K(Ce,Ee,134,33)+.34*Math.min(1,13*ye)+.11*te[Ae&65535]-.26}let ge=Se=>Math.round(255*d(.5+.5*Se/(.86+Math.abs(Se))));for(let Se=0;Se<512;Se++)for(let be=0;be<512;be++){let Oe=Q(be,Se),V=0,Ae=0,Ue=0;for(let Ce=1;Ce<=8;Ce*=2){let Ee=H[Q(be-Ce,Se)],ye=H[Q(be,Se-Ce)],qe=H[Q(be+Ce,Se)],it=H[Q(be,Se+Ce)];V+=(Ee-qe)/Ce,Ae+=(ye-it)/Ce,Ue+=(H[Oe]-.25*(Ee+qe+ye+it))/Math.sqrt(Ce)}F[4*Oe]=ge(V*3.8),F[4*Oe+1]=ge(Ae*3.8),F[4*Oe+2]=ge(Ue*5.1),F[4*Oe+3]=ge(H[Oe]*3.15+Ae)}let Le=f(F,512,512);return Le.wrapS=Le.wrapT=s.RepeatWrapping,Le.minFilter=s.LinearMipmapLinearFilter,Le.generateMipmaps=!0,Le.needsUpdate=!0,Le}let S=M();for(let H of[i,r])H.wrapS=H.wrapT=s.RepeatWrapping,H.minFilter=s.LinearMipmapLinearFilter,H.generateMipmaps=!0,H.anisotropy=2,H.needsUpdate=!0;let b=Object.fromEntries(Object.entries({inlay:0,catchment:o,coverReady:0,cliffN:S,heathN:S,gravelN:S,gravelMap:r,rockScan:i,turfScan:r,scanBlend:0,dem:x,channel:_,shade:o,cliff:i,moss:r,veins:S,noise:a,reflected:null,reflection:0,apron:new s.Vector3,mirrorVP:new s.Matrix4,t:0,dusk:0,L:t.atmosphere.sun}).map(([H,F])=>[H,{value:F}])),T=[];function w(H,F){return new Promise(re=>T.push(te=>{if(k){H.dispose(),re();return}te.initTexture(H),F(H),re()}))}async function A(H){if(!globalThis.createImageBitmap)return H;try{let F=await createImageBitmap(H.image,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"});H.image=F,H.flipY=!1,H.needsUpdate=!0}catch{}return H}let C=[],D=t.files?.iceAssets,N=!1,W=1/0,k=!1,J=1/0,ae=null;t.files?.coverField&&new s.TextureLoader().loadAsync(t.files.coverField).then(H=>{if(k){H.dispose();return}return A(H).then(F=>w(F,re=>{ae=re,b.catchment.value=re,J=performance.now()}))}).catch(()=>{});function Y(){if(N=!0,!D||globalThis.navigator?.connection?.saveData)return;let H=new s.TextureLoader,F={rockScan:"cliff",turfScan:"moss",gravelMap:"grit",cliffN:"cliffNormal",heathN:"mossNormal",gravelN:"gritNormal"};Promise.all(Object.entries(F).map(async([re,te])=>{let Q=D[te+".webp"];if(!Q)throw Error("missing map "+te);let le=await H.loadAsync(Q);if(k){le.dispose();return}le.wrapS=le.wrapT=s.RepeatWrapping,le.anisotropy=4,le.minFilter=s.LinearMipmapLinearFilter,le.needsUpdate=!0,await w(await A(le),K=>{C.push(K),b[re].value=K})})).then(()=>{W=performance.now()}).catch(()=>{})}let G=`
    precision highp sampler3D;
    uniform sampler2D dem,channel,shade,cliff,moss,veins;
    uniform sampler3D noise;
    uniform float t,dusk;
    varying vec3 p;
    float sat(float x){return clamp(x,0.,1.);}
    uniform vec3 L;
    float bake(){return smoothstep(.921,.997,dot(L,vec3(-.648,.527,-.578)));}
    vec2 grid(vec2 x){return 1.-abs(mod((x+12.)/vec2(96.,60.),2.)-1.);}
    vec2 tc(vec2 x){return (grid(x)*vec2(1920.,1200.)+.5)/vec2(1921.,1201.);}
    float H(vec4 e){return dot(e.rg,vec2(65.28,.255))-1.024;}
    vec4 riverAt(vec2 x){return texture2D(channel,((x-vec2(34.,0.))*80.+.5)/vec2(2401.,1441.));}
    vec2 N(vec3 x){return textureLod(noise,x,0.).rg-.5;}
    float lum(vec3 a){return dot(a,vec3(.25,.62,.13));}
  `,ce=G+Ed+`
    varying float blocked;
    float elev(vec2 x){ return H(texture2D(dem,tc(x))); }
    float coarse(vec2 x,float g){
      vec2 cell=floor((x+12.)/g)*g-12.,f=clamp((x-cell)/g,0.,1.);
      float a=elev(cell),b=elev(cell+vec2(g,0.));
      float c=elev(cell+vec2(0.,g)),d=elev(cell+g);
      return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
    }
    void main(){
      vec2 x=(modelMatrix*vec4(position,1.)).xz;
      float dist=length(cameraPosition.xz-x);
      float alpine=1.-smoothstep(4.,10.,abs(x.y));
      float lod=clamp(log2(max(1.,dist/mix(6.4,17.1,alpine))),0.,3.);
      float g=.05*exp2(floor(lod));
      float z=mix(coarse(x,g),coarse(x,g*2.),smoothstep(.03,.97,fract(lod)));
      float falloff=smoothstep(0.,14.,max(max(-12.-x.x,x.x-84.),-12.-x.y));
      z*=1.-.29*falloff;
      if(z>.0&&dist<9.2){
        vec2 n=texture2D(dem,tc(x)).ba*2.-1.;
        // The former nine-metre chips aliased against a 25-50 m vertex grid.
        // Sample on the scale of buttresses, then add smaller rock steps
        // only where there are enough vertices to describe them.
        vec2 fold=N(vec3(x*.047,z*.021));
        vec2 sh=N(vec3(x*.134+.024*fold,z*.046));
        vec2 chip=N(vec3(x*.294+.013*sh,z*.12));
        float steep=dot(n,n);
        float scarp=.080*(abs(sh.x)-.16)+.048*sh.y+.029*fold.x;
        scarp+=.026*chip.y*(1.-smoothstep(1.85,3.72,dist));
        float fade=smoothstep(.005,.091,z)*(1.-smoothstep(4.,9.2,dist));
        fade*=smoothstep(.60,1.,max(abs(x.x-50.)/5.15,abs(x.y-13.692)/4.75));
        z+=clamp(scarp*steep,-.023,.023)*fade*mix(1.,.56,smoothstep(1.65,2.12,z));
      }
      vec4 stream=riverAt(x);
      float stage=dot(stream.ba,vec2(4.08,.0159375));
      z=channelFloor(x,z,stage,stream);
      // The last few hundred metres pass underneath the tidal surface.
      // A flat zero-height river cap otherwise fights the animated sea.
      float delta=1.-smoothstep(.13,.57,length(x-vec2(35.,17.)));
      z-=delta*.0024;
      blocked=0.;
      if(L.y>-.03&&bake()<.999&&z>-.02){
        float ds=.085;
        for(int i=0;i<10;i++){
          float dz=elev(x+ds*L.xz)-z-ds*max(.013,L.y);
          blocked=max(blocked,smoothstep(.009,.041+.083*ds,dz));
          ds*=1.81;
        }
      }
      p=vec3(x.x,z+position.y,x.y);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,ne=G+qs+co+t.atmosphere.glsl+Oc+`
    float offsetAt(vec2 x){vec2 v=riverAt(x).rg;return (1.-v.r)*(2.*v.g-1.);}
    varying float blocked;
    uniform sampler2D rockScan,turfScan,cliffN,heathN,gravelMap,gravelN;
    uniform sampler2D thicket,habitat;
    uniform float scanBlend;
    ${b0}
    ${k0}
    vec3 fragments(vec3 p,vec3 delta,vec3 du,vec3 dv,vec3 w,float s){
      // Distances remain tied to the cliffs, including ledges facing up.
      vec3 q=(p+delta)*s;
      vec3 a=textureGrad(rockScan,q.zy,du.zy*s,dv.zy*s).rgb;
      vec3 b=textureGrad(rockScan,q.xz,du.xz*s,dv.xz*s).rgb;
      vec3 c=textureGrad(rockScan,q.xy,du.xy*s,dv.xy*s).rgb;
      return a*w.x+b*w.y+c*w.z;
    }
    void main(){
      if(cameraPosition.y<0.&&p.y<0.)discard;
      // Remove the coarse ground in the surveyed footprint, including
      // terrain that otherwise occludes an incised channel from above.
      if(inlay!=0){
        vec3 origin=inlay==1?vec3(50.,.2237,13.692):vec3(41.1,.147,12.55);
        if(surveyEdge(1000.*(p-origin),1000.*distance(p,cameraPosition))<=0.)discard;
      }
      vec2 x=p.xz,uv=tc(x);
      vec4 e=texture2D(dem,uv);
      vec3 occ=texture2D(shade,vec2(uv.x,1.-uv.y)).rgb;
      vec2 slope=(e.ba*255.-128.)/127.;
      vec2 parity=sign(vec2(96.,60.)-mod(x+12.,vec2(192.,120.)));
      slope*=parity;
      vec3 norm=normalize(vec3(slope.x,sqrt(max(.008,1.-dot(slope,slope))),slope.y));
      vec3 eye=cameraPosition-p;
      float d=length(eye),alt=p.y;
      vec3 dx=dFdx(p),dz=dFdy(p);
      float face=dot(norm,L);
      float cranny=occ.b-.5;
      float ao=smoothstep(.03,.98,occ.g);
      float low=1.-smoothstep(.015,.67,L.y),day=smoothstep(-.044,.143,L.y);
      float sun=mix(1.-.93*blocked,smoothstep(.1,.89,occ.r),bake())*day;
      vec3 strata=vec3(p.x+.22*p.z,p.y+.14*p.x-.17*p.z,p.z-.23*p.x);
      vec2 drift=N(strata*vec3(.043,.042,.05));
      vec2 ridge=N(strata*vec3(.142,.059,.117)+.035*drift.x);
      vec2 rift=N(strata*vec3(.511,.156,.592)+.021*ridge.y);
      vec2 grain=texture(noise,strata*vec3(2.8,.84,2.56)+.069*rift.x).rg-.5;
      vec2 skew=drift*.14+ridge*.06+rift*.013;
      vec3 rockUV=strata+vec3(skew.x,.83*skew.y,skew.x+skew.y);
      vec3 coeff=pow(abs(norm),vec3(4.));coeff/=dot(coeff,vec3(1.));
      vec3 slab=rockUV*vec3(.91,1.29,.83);
      vec4 X=texture2D(veins,slab.zy)*2.-1.,Y=texture2D(veins,slab.xz)*2.-1.,Z=texture2D(veins,slab.xy)*2.-1.;
      vec4 facet=coeff.x*X+coeff.y*Y+coeff.z*Z;
      vec3 fault=vec3(0.,X.g,X.r)*coeff.x+vec3(Y.r,0.,Y.g)*coeff.y+vec3(Z.r,Z.g,0.)*coeff.z;
      vec4 flakes=texture2D(veins,vec2(slab.x-.69*slab.z,slab.y+.29*slab.z)*3.1)*2.-1.;
      float rock=smoothstep(.09,.91,1.-norm.y+.42*sat(alt-1.));
      float stone=lum(texture2D(cliff,rockUV.zy*2.48).rgb)*coeff.x+
                  lum(texture2D(cliff,rockUV.xz*2.31).rgb)*coeff.y+
                  lum(texture2D(cliff,rockUV.xy*2.78).rgb)*coeff.z;
      float seam=lum(texture2D(cliff,(rockUV.xy+vec2(.55*rockUV.z,.05*rockUV.z))*7.74).rgb);
      float heath=lum(texture2D(turfScan,(x+skew)*2.36).rgb);
      float grit=lum(texture2D(turfScan,mat2(.78,.626,-.626,.78)*(x+.36*skew)*11.).rgb);
      float flake=mix(stone,seam,.35)-.43;
      float structure=.45*rift.x+.35*grain.y+.43*ridge.x+.16*drift.x+flake*1.51+.23*facet.a;
      float fine=grain.x*.43+.4*rift.y+1.6*flake+.29*(seam-stone)+.32*facet.b+.13*flakes.b;
      vec3 bump=vec3(.56*grain.x+rift.x,.41*ridge.y,.52*grain.y+rift.y)*.56+(fault+.37*flakes.rgb)*mix(.32,.91,rock);
      float inc=dot(L,normalize(norm+bump-dot(bump,norm)*norm));
      float diffuse=smoothstep(-.22,.4,face)*pow(sat(.052+inc),.76)*sun;
      float relief=sat(.44+.52*structure-.28*cranny+.18*fine);
      // Wet basalt and ochre scree. Seasonal snow gathers in hollows.
      vec3 basalt=mix(vec3(.065,.079,.115),vec3(.483,.444,.413),relief);
      basalt*=1.+.33*fine+.39*flake+.28*facet.b+.095*flakes.b;
      float regolith=smoothstep(.55,.975,norm.y+.125*structure)*(1.-.81*rock);
      float atShore=smoothstep(.002,.068,alt+.016*fine);
      float landCover=(1.-smoothstep(.40,1.36,alt+.53*drift.y+.29*structure))*atShore;
      float growth=landCover*smoothstep(.51,.93,norm.y+.36*ridge.x+.34*grain.y+.17*facet.a+.21*structure);
      float bog=sat(.41+.86*drift.y+.49*ridge.x+.48*fine+.73*(heath-.41));
      vec3 grass=mix(vec3(.157,.204,.131),vec3(.629,.61,.334),bog);
      grass*=.42+.79*heath+.45*grit+.36*fine+.071*facet.b;
      vec3 moraine=mix(basalt,vec3(.47,.388,.307)*(.89+.62*structure),regolith*.49);
      vec3 ground=mix(moraine,grass,growth);
      float line=smoothstep(1.77,2.73,alt+.68*drift.x+.48*ridge.y+.31*structure);
      float pack=norm.y+.149*(alt-2.82)+.35*cranny+.33*structure+.155*fine-.06*dot(norm,vec3(-.58,.2,-.64))+.135*facet.g+.083*flakes.g;
      float iceCut=abs(rift.x+.47*grain.y+.075*facet.a+.163*ridge.y);
      float fissure=1.-smoothstep(.004,.043+fwidth(iceCut)*.61,iceCut);
      float snow=line*smoothstep(.265,.483,pack-.069*fissure);
      float direct=diffuse*(.84+.16*ao);
      vec3 ambient=mix(vec3(.59,.682,.802),vec3(.405,.453,.616),low)*(.64+.36*ao);
      float mica=smoothstep(.44,.69,facet.a+.47*grain.r)*pow(sat(dot(normalize(eye/d+L),normalize(norm+bump))),8.);
      ground+=vec3(.28,.202,.126)*mica*direct;
      ground*=mix(vec3(1.),vec3(.69,.78,.88),line*.52);
      vec3 color=ground*(ambient+direct*mix(vec3(.825,.762,.651),vec3(1.12,.568,.23),low));
      vec3 blue=mix(vec3(.193,.301,.42),vec3(.55,.666,.786),.18+.82*ao)*mix(1.,.669,low);
      vec3 sunSnow=mix(vec3(.937,.931,.898),vec3(.993,.668,.456),low);
      vec3 white=mix(blue,sunSnow,sqrt(direct)*.978);
      white*=1.-.11*fissure*sat(.69+cranny);
      white=mix(white,vec3(.24,.50,.596),sat(.41*cranny+.08*rift.g)*sat(3.95-alt));
      color=mix(color,white*(.964+.1*fine+.076*structure+.036*facet.b),snow);
      color*=.94+.11*ao-.132*cranny;
      if(alt>1.65){
        // Retain broad lee-side snowfields and dark rock ribs. Project the
        // fractures along the slope, leaving the lit planes of snow smooth.
        vec2 lateral=normalize(vec2(-norm.z,norm.x)+vec2(.00001));
        vec2 q=N(strata*vec3(.41,.137,.38)+.035*ridge.r);
        float fluting=.54*q.y+.42*ridge.r+.24*drift.x+.22*grain.g;
        // Tilt joint planes into the face. Narrow gullies retain snow below
        // the firn line. The clean lee side keeps its broad unbroken light.
        vec3 wall=vec3(p.x-.31*p.y+.48*p.z,p.z+.19*p.y-.52*p.x,p.y);
        vec3 joint=wall*vec3(.084,.066,.018)+vec3(.053*drift,.015*ridge.x);
        vec2 buttress=texture(noise,joint).rg-.5;
        vec2 channels=texture(noise,2.75*joint+.23*ridge.x*.16+.023*buttress.x).rg-.5;
        vec2 flake2=texture(noise,wall*vec3(.94,.62,.21)+.037*channels.y).rg-.5;
        float comb=.93*buttress.x+.63*channels.x+.27*flake2.x+.15*rift.y;
        float flakeShadow=smoothstep(-.26,.26,comb);
        float groove=abs(.73*buttress.y+.45*channels.y+.23*flake2.y+.089*grain.y);
        float lens=1.-smoothstep(.008,.074+fwidth(groove),groove);
        float cornice=.108*smoothstep(2.9,4.15,alt);
        float packLevel=norm.y+.06*(alt-2.7)-.13*cranny+.64*fluting+.04*facet.b+.095*fine+
           .09*dot(norm,vec3(-.41,.0,.77))+.33*comb+.105*lens+.07*rift.y+cornice;
        float cover=smoothstep(.483,.686,packLevel);
        vec3 crag=vec3(lateral.x,.33,lateral.y);
        float split=clamp(2.65*channels.x+1.54*buttress.y+.63*flake2.x,-.87,.87);
        vec3 srf=normalize(norm+mix(.196,.066,cover)*bump+crag*(fluting*.55+split*mix(.64,.164,cover)));
        float ib=sat(dot(srf,L));
        float lit=smoothstep(-.093,.129,face)*sun*pow(ib,.64);
        float bounce=sat(.089+srf.y*.95-.17*cranny+.09*structure);
        vec3 chalk=mix(vec3(.238,.318,.487),vec3(.766,.819,.961),bounce)*(.73+.27*ao);
        vec3 shadowRock=mix(vec3(.084,.098,.168),vec3(.424,.453,.551),sat(.39+structure+.27*fine));
        vec3 shadeIce=mix(shadowRock,chalk,cover);
        vec3 gold=mix(vec3(.981,.451,.219),vec3(1.108,.915,.742),sat(.83*ib+.134*bounce));
        vec3 lightIce=mix(vec3(.997,.987,.961),gold,low);
        vec3 lightRock=(.42+.51*relief+.34*flakeShadow)*mix(vec3(.62,.608,.608),vec3(.608,.419,.367),low);
        float dust=sat(.36*ridge.g+.61*rift.g+.45*fluting+.1);
        float alpineLight=smoothstep(.0,1.,lit+.08*dust);
        vec3 crest=mix(shadeIce,mix(lightRock,lightIce,cover),alpineLight);
        crest+=vec3(.087,.029,-.024)*alpineLight*low*smoothstep(3.18,4.,alt);
        crest*=1.+mix(.152,.043,cover)*(fine+.25*facet.b+.13*flakes.b);
        crest*=mix(.73+.26*flakeShadow+.18*split+.16*flake2.y,1.+.063*comb,cover);
        crest+=vec3(.05,.105,.138)*cover*(1.-alpineLight)*lens*.34;
        crest+=vec3(.095,.072,.032)*cover*alpineLight*smoothstep(.55,.96,ib)*.34;
        float alpineNear=1.-smoothstep(.136,.61,d);
        if(alpineNear>.001){
          // Wind-combed firn and exposed rock. A half-metre buried lens
          // gives the snow a cold shadow beneath each horizontal wind lip.
          vec2 bed=vec2(p.x-.412*p.z,p.z+.412*p.x+.21*p.y);
          vec2 du=vec2(dx.x-.412*dx.z,dx.z+.412*dx.x+.21*dx.y);
          vec2 dv=vec2(dz.x-.412*dz.z,dz.z+.412*dz.x+.21*dz.y);
          vec2 scale=vec2(83.,315.);
          vec4 firn=textureGrad(veins,bed*scale+rift*.13,du*scale,dv*scale)-.5;
          vec4 crystals=textureGrad(veins,bed*1107.,du*1107.,dv*1107.)-.5;
          float iceLight=dot(normalize(srf+vec3(firn.x,.0,firn.y)*.34),L)-dot(srf,L);
          vec3 plate=fragments(p,.0015*vec3(rift,grain.x),dx,dz,coeff,211.);
          vec3 rockRough=clamp(.36+1.51*plate,.57,1.58);
          vec3 windSnow=vec3(1.+sun*.38*iceLight+.093*crystals.b+.208*firn.b);
          windSnow-=vec3(.128,.077,.026)*smoothstep(.18,.42,-firn.a);
          crest*=mix(vec3(1.),mix(mix(vec3(1.),rockRough,scanBlend),windSnow,cover),alpineNear);
        }
        color=mix(color,crest,smoothstep(1.65,2.51,alt));
      }
      // Below the alpine belt, separate the scale of the lava beds from the
      // wind-weathered moss. Persistent drainage keeps the gullies darker.
      float coastMix=1.-smoothstep(1.08,1.8,alt);
      if(coastMix>.0){
        vec2 basin=N(vec3(.0083*x.x,.0095*x.y,.287));
        vec2 folded=N(vec3(x*.049+.014*basin,alt*.026));
        vec2 joints=N(vec3(x*.29+folded*.018,alt*.063));
        vec2 scars=N(vec3(x*1.36+joints*.044,alt*.27));
        float strataY=alt+.094*x.x-.061*x.y+.081*folded.x+.024*joints.y+.008*scars.x;
        vec2 bed=N(vec3(x*.042,strataY*.59));
        float layer=.61*bed.x+.29*bed.y+.24*joints.x;
        float ravine=1.-smoothstep(.015,.088,abs(joints.x+.062*scars.y+.046*grain.x));
        // Eroded ribs run down the drainage lines across the inclined lava beds.
        vec2 runnel=texture(noise,vec3(x*.187+.026*folded+.008*joints,alt*.031)).rg-.5;
        float groove=abs(runnel.x+.19*scars.x+.057*facet.a+.29*folded.y);
        float gully=(1.-smoothstep(.017,.092,groove))*smoothstep(.06,.52,alt);
        ravine=max(.65*ravine,gully);
        float wear=sat(.32+cranny*.86+ravine*.43+.18*scars.y-.39*folded.y);
        float exposure=sat(.48+.98*basin.x+.96*folded.x-.32*norm.z+.18*layer+.14*rift.y);
        float steep=1.-smoothstep(.64,.91,norm.y+.095*layer-.11*wear);
        vec3 cliffBed=mix(vec3(.097,.116,.148),vec3(.368,.313,.272),
                          sat(.47+.94*layer+.49*basin.x-.24*wear+.51*flake));
        cliffBed*=1.+.64*layer+.33*facet.b+.24*flakes.b+.31*fine-.28*wear;
        float shelf=smoothstep(-.11,.19,layer+.15*scars.x);
        vec3 turf=mix(vec3(.116,.181,.119),vec3(.423,.394,.176),exposure);
        turf=mix(turf,vec3(.38,.305,.221),.52*smoothstep(.49,.87,alt+.33*folded.y));
        turf*=.932+1.12*(heath-.39)+.87*(grit-.39)+.25*scars.y+.265*folded.y+.18*grain.g;
        float scrub=smoothstep(.014,.23,.36*folded.g+.38*rift.g+.3*grain.y+.44*fine+.16*facet.a);
        turf*=1.-.37*scrub;
        turf=mix(turf,vec3(.271,.219,.139)*(.633+.67*grit+.47*scars.x),.56*wear);
        float vegetation=smoothstep(.653,.807,norm.y+.124*folded.y+.092*scars.x+
                       .086*joints.y+.054*grain.y-.13*wear+.056*shelf)*
                       smoothstep(.009,.057,alt+.018*layer)*(1.-smoothstep(.67,1.27,alt-.48*basin.y));
        vec3 stoneBank=mix(cliffBed,vec3(.358,.294,.231)*(.81+.56*layer+.44*fine),
                             (1.-steep)*(.37+.32*wear));
        vec3 soil=mix(stoneBank,turf,vegetation*(1.-.39*wear));
        vec3 micro=normalize(norm+(.13+.21*steep)*bump+.17*steep*vec3(joints.x,layer,joints.y));
        float bedEdge=smoothstep(.02,.31,abs(bed.y+.29*scars.x+.11*grain.x));
        soil*=1.+steep*(.35*(bedEdge-.46)-.27*gully+.33*runnel.g)+.128*scars.g;
        // Axis-projected scan grain in metres. Derivatives taken from the
        // undistorted surface keep long-distance mip levels stable.
        float detail=scanBlend*(1.-smoothstep(2.1,6.4,d));
        if(detail>.001){
          vec3 v=p+vec3(.023*folded.x+.009*joints.x,.014*folded.y+.002*scars.x,.021*folded.y+.009*joints.y);
          vec2 u=v.zy*32.,w=v.xy*35.;
          float a=coeff.x/(.0001+coeff.x+coeff.z);
          vec3 stoneRGB=mix(textureGrad(rockScan,w,dx.xy*35.,dz.xy*35.).rgb,
                            textureGrad(rockScan,u,dx.zy*32.,dz.zy*32.).rgb,a);
          vec3 cap=textureGrad(rockScan,v.xz*27.,dx.xz*27.,dz.xz*27.).rgb;
          stoneRGB=mix(stoneRGB,cap,coeff.y);
          vec3 grassRGB=textureGrad(turfScan,v.xz*57.,dx.xz*57.,dz.xz*57.).rgb;
          vec2 nx=textureGrad(cliffN,u,dx.zy*32.,dz.zy*32.).rg*2.-1.;
          vec2 nz=textureGrad(cliffN,w,dx.xy*35.,dz.xy*35.).rg*2.-1.;
          vec2 nm=textureGrad(heathN,v.xz*57.,dx.xz*57.,dz.xz*57.).rg*2.-1.;
          vec2 ny=textureGrad(cliffN,v.xz*27.,dx.xz*27.,dz.xz*27.).rg*2.-1.;
          vec3 blocks=mix(mix(vec3(nz,0.),vec3(0.,nx.yx),a),vec3(ny.x,0.,ny.y),coeff.y);
          vec3 scanNormal=mix(blocks,vec3(nm.x,0.,nm.y),vegetation);
          micro=normalize(micro+detail*.58*(scanNormal-dot(micro,scanNormal)*micro));
          vec3 pigment=mix(stoneRGB-vec3(.514,.412,.314),grassRGB-vec3(.447,.38,.141),vegetation);
          soil*=clamp(1.+2.17*detail*pigment,.38,1.62);
          float foot=detail*(1.-smoothstep(.054,.262,d));
          if(foot>.001){
            // At walking height the matrix of scree is visible through
            // the turf. Separate its centimetre grains from metre patches.
            vec3 boulders=fragments(p,.00049*vec3(grain,rift.x),dx,dz,coeff,249.);
            vec2 pebble=x*491.+.12*scars+.137*rift;
            vec3 ash=textureGrad(gravelMap,pebble,dx.xz*491.,dz.xz*491.).rgb;
            vec2 grains=textureGrad(gravelN,pebble,dx.xz*491.,dz.xz*491.).rg*2.-1.;
            vec2 tufts=textureGrad(heathN,x*432.+grain*.146,dx.xz*432.,dz.xz*432.).rg*2.-1.;
            vec3 herb=textureGrad(turfScan,x*432.+grain*.146,dx.xz*432.,dz.xz*432.).rgb;
            float living=vegetation*smoothstep(.18,.41,grassRGB.g+.23*(grit-.36)+.21*grain.y);
            float erosion=smoothstep(.71,.98,norm.y)*(.42+.48*wear);
            vec3 pebbleTint=mix(boulders-vec3(.504,.423,.327),ash-vec3(.354),erosion);
            vec3 speckle=mix(pebbleTint,herb-vec3(.414,.37,.177),living);
            vec2 dt=mix(grains,tufts,living);
            vec3 fragmentN=vec3(dt.x,0.,dt.y);
            micro=normalize(micro+.54*foot*(fragmentN-micro*dot(micro,fragmentN)));
            soil*=clamp(1.+foot*(1.62*speckle+.31*(living-vegetation)),.43,1.74);
            // Darker cavities follow the same metre-scale furrows as the
            // moss, including the damp strip along a fjord.
            soil*=1.-.25*foot*(1.-smoothstep(.099,.346,lum(ash)+.12*scars.r));
          }
        }
        float beam=pow(sat(dot(micro,L)+.024),.86)*sun*smoothstep(-.17,.27,face);
        vec3 skyFill=mix(vec3(.322,.419,.58),vec3(.548,.64,.756),day)*(.46+.54*ao);
        skyFill*=.89+.18*micro.y+.18*sat(dot(micro,vec3(.48,.17,.71)));
        vec3 key=mix(vec3(1.31,1.116,.826),vec3(1.48,.707,.328),low);
        vec3 lowland=soil*(skyFill+key*beam)*clamp(.93+.16*ao-.28*cranny,.61,1.12);
        float wet=1.-smoothstep(.001,.013,alt+.004*scars.y);
        lowland=mix(lowland,lowland*vec3(.56,.64,.72)+vec3(.07,.083,.107)*
                     pow(1.-sat(dot(micro,eye/d)),3.),wet);
        lowland=fell(lowland,p,micro,norm,dx,dz,sun,ao,low,folded,ridge,grain,layer,scanBlend);
        color=mix(color,lowland,coastMix);
      }
      // The same 102.4 m lay field bends and lights the blades. At grazing
      // incidence, keep their shadow and root patches under the last LOD.
      if(d<.62 && alt>.003 && alt<1.24){
        float bank=riverAt(x).r;
        float green=smoothstep(.77,.963,norm.y)*(1.-smoothstep(.09,.25,bank))*
          smoothstep(.003,.035,alt)*(1.-smoothstep(.66,1.22,alt));
        vec2 coord=x*vec2(1.,-1.)/.1024+.5;
        vec2 furrow=N(vec3(.41*x,.135*alt));
        vec2 lines=N(vec3(.97*x+.007*furrow,.72*alt));
        vec2 soilWarp=.16*furrow+.042*lines;
        vec4 tuft=textureGrad(habitat,coord+soilWarp,dx.xz*vec2(1.,-1.)/.1024,dz.xz*vec2(1.,-1.)/.1024);
        float distanceFade=1.-smoothstep(.078,.6,d);
        float aged=smoothstep(.18,.79,tuft.g);
        float lay=tuft.r*.56+tuft.b*.44;
        lay=mix(lay,.5+.38*furrow.g+.4*lines.x,.44*smoothstep(.03,.13,d));
        vec3 straw=mix(vec3(.171,.222,.104),vec3(.376,.311,.169),aged);
        vec3 blades=straw*(.46+.73*lay)*(.57+.77*max(dot(norm,L),0.)*sun)*(.52+.49*ao);
        float root=1.-smoothstep(.01,.052,d);
        blades*=1.-root*.58;
        color=mix(color,blades,green*distanceFade*(.49+.34*root));
        float rushes=smoothstep(.115,.212,bank+.075*lines.x)*(1.-smoothstep(.25,.46,bank));
        color=mix(color,color*vec3(.91,.77,.74)+vec3(.028,.016,.015),rushes*distanceFade);
      }
      float outflow=0.;
      color=riverBanks(x,color,sun,outflow);
      vec2 grove=(x-vec2(41.1,12.55))*1000.;
      if(dot(grove,grove)<5120000.){
        vec2 canopyUV=grove*(.225/1024.)+.5;
        vec2 direction=L.xz*.002/max(.41,L.y);
        float scatter=texture2D(thicket,canopyUV).r;
        float shadow=texture2D(thicket,canopyUV+direction).r;
        float coverage=(1.-smoothstep(1940.,2250.,length(grove)))*(1.-smoothstep(2.3,4.3,d));
        color=mix(color,color*vec3(.74,.81,.66)+vec3(.073,.098,.032),coverage*scatter);
        color*=1.-coverage*(.13*scatter+.26*shadow*sun);
        // Register the footpath and the tributary in metre coordinates.
        if(abs(grove.x)<9.&&abs(grove.y)<87.){
          float creek=-2.42+.42*sin(grove.y*.73+1.2)+.34*cos(grove.y*.23);
          float mask=(1.-smoothstep(41.,86.,abs(grove.y)))*(1.-smoothstep(.059,.14,d));
          vec2 twig=textureGrad(gravelMap,x*216.+grain*.039,dx.xz*216.,dz.xz*216.).rg-.42;
          float grit=.87*twig.r+.14*grain.r+.36*twig.g;
          float track=1.-smoothstep(.23,1.12,abs(grove.x)+.34*grain.g+.52*twig.r+.21*rift.g);
          float bank=abs(grove.x-creek)+.26*grain.r+.36*twig.g+.13*twig.r;
          float rivulet=1.-smoothstep(.46,.65,bank);
          vec3 trail=mix(color,vec3(.28,.226,.128)*(.63+.21*sun+.68*grit),track);
          trail*=1.-.46*(1.-smoothstep(.5,1.06,bank));
          float light=smoothstep(.005,.062,abs(sin(grove.y*11.+1.24*t+8.*twig.r)));
          vec3 brook=mix(vec3(.185,.318,.31),vec3(.052,.113,.087),smoothstep(.14,.66,bank));
          color=mix(color,mix(trail,brook*(.72+sun*.22+.68*grit+.32*(1.-light)),rivulet),mask);
        }
      }
      float light=smoothstep(-.17,.31,N(vec3(.0085*x.x-t*.00026,.0097*x.y,.343)).x+.12*drift.y);
      color*=mix(vec3(1.),mix(vec3(.79,.848,.934),vec3(.61,.72,.843),coastMix),light*(1.-snow*.72));
      float nocturnal=sat(dot(airMoon,norm));
      color=mix(color,color*vec3(.28,.419,.576)*(.42+.58*nocturnal)+vec3(.005,.012,.025),dusk);
      gl_FragColor=vec4(tidalRun(x,color,outflow),1.);
    }`,ve=O0(s,G,b,t),{seaVertex:ue,seaShader:oe}=ve,me=V0(s,u,b,G,t,y.upland),q=E0(s,u,b,y),Z=S0(s,u,b,y),we=W0(s,u,b,y),Fe=q0(s,u,b,y,t.atmosphere),Ne=new s.ShaderMaterial({uniforms:b,vertexShader:ce,fragmentShader:ne}),He=new s.ShaderMaterial({uniforms:b,vertexShader:ue,fragmentShader:oe}),We=2.4,L=[],_e=new Map,Me=new Map,$=[96,48,24,12,6,192],ee=$.map(H=>{let F=new s.PlaneGeometry(We,We,H,H);return F.rotateX(-Math.PI/2),F.boundingSphere=new s.Sphere(new s.Vector3(0,2,0),3.45),F});function de(H){let F=H.level,re=$[F],te=H.address,Q=Ae=>Math.max(1,re/$[_e.get(te+Ae)?.level??F]),le=Q(-1),K=Q(1),ge=Q(-64),Le=Q(64);if(le+K+ge+Le===4)return ee[F];let Se=(((re*32+le)*32+K)*32+ge)*32+Le;if(Me.has(Se))return Me.get(Se);let be=ee[F],Oe=new s.BufferGeometry;Oe.setAttribute("position",be.attributes.position),Oe.boundingSphere=be.boundingSphere;let V=be.index.clone();for(let Ae=0;Ae<V.count;Ae++){let Ue=V.array[Ae],Ce=Math.floor(Ue/(re+1)),Ee=Ue-Ce*(re+1);Ce?Ce===re?V.array[Ae]=Ce*(re+1)+Math.round(Ee/Le)*Le:Ee?Ee===re&&(V.array[Ae]=Math.round(Ce/K)*K*(re+1)+re):V.array[Ae]=Math.round(Ce/le)*le*(re+1):V.array[Ae]=Math.round(Ee/ge)*ge}return Oe.setIndex(V),Me.set(Se,Oe),Oe}for(let H=-7;H<25;H++)for(let F=-7;F<47;F++){let re=(F+.5)*We-12,te=(H+.5)*We-12;if(H>11&&F>=0&&F<40){let le=-1;for(let K=48*H;K<=48*(H+1)&&le<=0;K++)for(let ge=48*F;ge<=48*(F+1);ge++)le=Math.max(le,n[K*l+ge]);if(le<=0)continue}let Q=new s.Mesh(ee[4],Ne);Q.position.set(re,0,te),Q.updateMatrix(),Q.matrixAutoUpdate=!1,Q.address=F+64*H,_e.set(Q.address,Q),L.push(Q),u.add(Q)}let fe=new s.PlaneGeometry(2,2,ve.segments,ve.segments);fe.rotateX(-Math.PI*.5);let pe=new s.Mesh(fe,He);pe.frustumCulled=!1,pe.renderOrder=1,u.add(pe);let Re=null,De,I,E=!1;function B(){let H=new Map,F=new s.Object3D,re=97311,te=()=>(re=Math.imul(re,1664525)+1013904223>>>0)/4294967296;for(let Q=480;Q<861;Q++)for(let le=340;le<1010;le++){let K=Q*l+le,ge=n[K];for(let Le=0;Le<2;Le++){let Se=n[K+(Le?l:1)];if(Se>0==ge>0||ge===Se)continue;let be=ge/(ge-Se),Oe=(le+(Le?0:be))*.05-12,V=(Q+(Le?be:0))*.05-12;if(te()<.51+.17*Math.sin(Oe*8+V*4)||Math.hypot(Oe-17.41,V-20.934)<.085)continue;let Ae=Math.floor(Oe/We)+64*Math.floor(V/We);H.has(Ae)||H.set(Ae,[]);let Ue=H.get(Ae),Ce=.0022+.013*te()**2,Ee=3+Math.floor(te()*5);for(let ye=0;ye<Ee;ye++){let qe=ye?Ce*(.13+.54*te()**2):Ce,it=ye?(te()-.5)*.043:0,Xe=ye?(te()-.5)*.041:0;F.position.set(Oe+it,-qe*(.18+.27*te()),V+Xe),F.scale.set(qe*(.84+.72*te()),qe*(.76+.68*te()),qe*(.67+.32*te())),F.rotation.set(.41*(te()-.5),te()*6.28,.73*(te()-.5)),F.updateMatrix(),Ue.push(F.matrix.clone())}}}De=new s.IcosahedronGeometry(1,1),I=new s.ShaderMaterial({uniforms:b,vertexShader:G+`
      void main(){
        vec3 a=position;
        float phase=instanceMatrix[3].x*137.+instanceMatrix[3].z*173.;
        a*=.96+.139*sin(dot(a,vec3(4.7,2.1,5.2))+phase);
        a.y=min(a.y,.68+.16*a.x-.18*a.z+.12*sin(phase));
        p=(instanceMatrix*vec4(a,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:G+`
      void main(){
        if(cameraPosition.y<0.&&p.y<0.)discard;
        vec3 n=normalize(cross(dFdx(p),dFdy(p)));
        vec2 uv=vec2(p.x+.62*p.z,p.y+.21*p.z)*132.;
        vec3 scan=texture2D(cliff,uv).rgb;
        float mossy=smoothstep(.49,1.,n.y+.34*(scan.g-.41))*smoothstep(.002,.009,p.y);
        float waterline=smoothstep(.0004,.0029,p.y+.0014*(scan.r-.4));
        vec3 mineral=mix(vec3(.137,.152,.164),vec3(.291,.279,.255),waterline);
        vec3 col=mix(mineral,vec3(.314,.344,.167),mossy);
        col*=.34+1.53*scan;
        col*=vec3(.49,.58,.69)+max(0.,dot(n,L))*smoothstep(-.04,.22,L.y)*vec3(.93,.84,.72);
        gl_FragColor=vec4(mix(col,col*vec3(.19,.29,.47),dusk),1.);
      }`}),Re=[];for(let Q of H.values()){let le=new s.InstancedMesh(De,I,Q.length);Q.forEach((K,ge)=>le.setMatrixAt(ge,K)),le.computeBoundingSphere(),u.add(le),Re.push(le)}}let X;return{coast:b,surface:y,prepare(H,F){X=H.getRenderTarget(),H.compile(L[0],F,e),H.compile(pe,F,e)},update(H,F,re=0,te=9,Q){b.t.value=H,b.dusk.value=re;let le=F.position,K=le.y-y(le.x,le.z),ge=b.inlay.value===1&&Math.abs(le.x-50)<3.97&&Math.abs(le.z-13.692)<3.62;if(we.update(le,ge?10:K),q.update(F,H),Z.update(F,H),Fe.update(le),!E&&Q&&le.z<29&&le.x>25){let Le=Q.getRenderTarget();Q.setRenderTarget(X);try{me.prepare(Q,F,e),E=!0}finally{Q.setRenderTarget(Le)}}if(me.update(F),b.coverReady.value=d((performance.now()-J)*.001),T.length&&Q&&T.shift()(Q),!N&&le.z<33&&(le.z>2.7&&le.y<3.9||K<.29)&&Y(),b.scanBlend.value=d((performance.now()-W)*.0011),!Re&&le.y<1.2&&le.z>9&&le.x<44&&Math.hypot(le.x-24,le.z-35.5)>1.78&&(B(),Q&&Re.length)){let Le=Q.getRenderTarget();try{Q.setRenderTarget(X),Q.compile(Re[0],F,e)}finally{Q.setRenderTarget(Le)}}if(Re)for(let Le of Re)Le.visible=Le.boundingSphere.distanceToPoint(le)<4.2;for(let Le of L){let Se=Math.max(0,Math.abs(le.x-Le.position.x)-We*.5),be=Math.max(0,Math.abs(le.z-Le.position.z)-We*.5),Oe=Math.sqrt(Se*Se+be*be);Le.visible=Oe<66;let V=Math.abs(Le.position.z)<11.4?17.1:6.4;Le.level=Oe<1.14&&(le.y<1.8||K<.32)?5:Oe<3.8?0:Oe<2*V?1:Oe<4*V?2:Oe<8*V?3:4}for(let Le of L)Le.visible&&(Le.geometry=de(Le));ve.prepare(Q,e,pe,F,H,te)},dispose(){k=!0;for(let H of C)H.dispose();if(Re){for(let H of Re)H.dispose();De.dispose(),I.dispose()}ve.dispose(),me.dispose(),q.dispose(),Z.dispose(),ae?.dispose(),we.dispose(),Fe.dispose(),e.remove(u);for(let H of[...Me.values(),...ee,fe,Ne,He,x,_,S])H.dispose()}}}function Y0(s,e,t,n,i){let r=new s.Vector3(17.41,.00425,20.934),o=r.clone().add(new s.Vector3(0,.0042,0)),a=null,c=null,l=!1,h=!1;async function u(){return c||(l=!1,c=Promise.all([import(n.files.refuge),n.get("surfaces")]).then(([f,m])=>f.default(s)(e,t,r,m,i,n.files.originals)).then(f=>{a=f}).catch(f=>{throw c=null,l=!0,f})),c}function d(f,m,v,g){let p=m.position.distanceTo(o);p<8.5&&!c&&!l&&u().catch(x=>console.warn("01B",x)),h=a&&p<6.15,i.reflection.value=0,h&&a.prepare(m,f,v,g)}return{center:o,prepare:u,update:d,get active(){return h},draw(f,m,v,g){h&&a(f,m,v,g)}}}var Z0=`uniform sampler2D reliefLight, history;
  uniform mat4 oldView;
  uniform float phase,delta;
  float densityAt(vec3 p,float lod,bool fine){
    float opening=smoothstep(5.,16.,p.z-12.*(1.-smoothstep(3.,18.,p.x)));vec3 q=p*vec3(1.15,1.06,1.15)+vec3(-.011*tm,0.,.0037*tm);
    vec2 w=N(q*vec3(.046,.019,.057)+vec3(.16,.23,.33));
    float lift=smoothstep(-.22,.41,w.x+.62*w.y);
    float column=dot(w,vec2(.93,.42))+.275*lift;
    float cap=q.y-column*.63;
    q.xz-=vec2(.19,-.074)*smoothstep(-.17,.62,cap)*lift;
    vec3 stream=q;
    stream.y-=.004*tm;
    vec2 b=N(stream*vec3(.122,.133,.149)+vec3(.04,.266,.041));
    vec2 cell=N(stream*vec3(.205,.134,.186)+.084*w.x+vec3(.316,.73,.626));
    float height=.57*column-.034+dot(b,vec2(.477,.463))*(.87+lift*.57);
    height+=.176*(.258-length(b-.072))+.208*(.253-length(w-.097))+.146*(.328-length(cell-.081))+.251*cell.x+.174*cell.y;
    // Clear channels between higher banks reveal a cooler lower layer.
    float clear=smoothstep(.13,.52,-w.y-.41*b.x);
    float d=min(.69*height-p.y,p.y+.71-.64*clear+.21*w.x);
    d-=opening*.98;
    // The deck is continuous across the passes. Its underside shears into
    // ragged tufts downwind of the divide, in the same moving density field.
    d=min(d,p.y+.58+.31*w.y);
    float lee=smoothstep(2.,4.1,p.z)*(1.-smoothstep(6.1,9.2,p.z));
    if(lee>.001 && p.y<-.23 && p.y> -1.2){
      float altitude=p.y+.748+.27*w.x+.23*b.x-.14*cell.y;
      float moisture=.031+.19*b.y+.29*cell.x-.135*cell.y;
      float scud=moisture-.66*abs(altitude)-.36*(1.-lee);
      d=max(d,min(scud,.041)-.18*smoothstep(.29,.48,abs(altitude)));
    }
    if(d<-.32)return d;
    vec3 r=stream.zxy*vec3(.357,.295,.405)+vec3(.13,.7,0.);
    r+=vec3(w.y+b.x,b.y-.4*w.x,b.x-b.y)*.069;
    vec2 roll=N(r);
    d+=mix(.072*roll.g+.161*roll.r,.108*roll.g+.206*roll.r,lift)+.086*(.231-length(roll));
    // Dry eddies in the lee break up the dense core as well as the edge.
    if(lee>.001 && d>-.06){
      float wet=.123+.34*roll.x-.28*roll.y+.19*cell.y+.13*b.x;
      d=min(d,wet+.66*(1.-lee));
    }
    if(d<-.168)return d;
    vec3 swirl=vec3(roll.y,-roll.x,roll.x-roll.y)*.064;
    stream.y-=.003*tm;
    vec2 cotton=textureLod(volume,stream*vec3(1.22,1.31,1.16)+swirl+vec3(.32,0.,.43),lod).rg-.5;
    d+=dot(cotton,vec2(.069,.052))*mix(.74,1.14,lift);
    if(fine&&d>-.108){
      vec2 tuft=textureLod(volume,stream.yzx*vec3(3.75,2.72,2.6)-vec3(.0,.003*tm,.2)+1.64*swirl.yzx,lod).rg-.5;
      d+=.031*tuft.g+.037*tuft.r+.014*(.232-length(tuft));
      if(lod<1.6){
        vec2 tip=N(stream*vec3(9.7,13.7,10.6)+vec3(.0,.0,.43));
        d+=(.014*tip.r+.012*tip.g)*(1.-smoothstep(.42,1.6,lod));
        if(lod<.6)d+=.007*N(stream.zxy*32.1+swirl.zxy*3.).r*(1.-smoothstep(0.,.6,lod));
      }
    }
    return d;
  }
  float lighting(vec3 p,float random){
    float path=.010, tau=0.;
    for(int j=0;j<8;j++){
      float d=densityAt(p+sun*path*(1.27+.46*random),.36,j<2);
      tau+=sat(d*14.+.18)*path;
      path*=2.02;
      if(tau>1.15||p.y+path*.33>1.25)break;
    }
    return 36.*tau;
  }
  void main(){
    vec3 dir=ray();
    float rand=fract(jitter(gl_FragCoord.xy)+phase);
    float end=min(lengthToPeak(),33.);
    vec3 origin=eye-vec3(0.,2.703,0.);float start=0.;
    if(origin.y>1.26)start=dir.y<0.?(1.26-origin.y)/dir.y:100.;
    if(dir.y>0.)end=min(end,(1.26-origin.y)/dir.y);
    if(dir.y<0.)end=min(end,(-1.32-origin.y)/dir.y);
    if(origin.y< -1.32)start=dir.y>0.?(-1.32-origin.y)/dir.y:100.;
    // Stop at the downwind limit of the banks, not the camera position.
    // Looking back from the sea still reveals the deck over the mountains.
    float shore=min(origin.x,origin.x+dir.x*end)>18.?16.:28.;
    if(dir.z>0.)end=min(end,(shore-origin.z)/dir.z);
    if(origin.z>shore)start=dir.z<0.?max(start,(shore-origin.z)/dir.z):100.;
    if(start>=end){gl_FragColor=vec4(0.);return;}
    float forward=length(dir-sun);
    float beam=.52+1.39*exp(-forward*1.88)+1.68*exp(-forward*7.);
    vec3 solar=mix(vec3(1.68,.802,.305),vec3(.797,.811,.852),smoothstep(.015,.54,noon));
    vec3 haze=tint(dir);
    float t=start+(.008+.004*start)*rand;
    vec3 L=vec3(0.);
    float T=1.,depth=0.,tau=0.,open=0.,litT=-5.;
    for(int i=0;i<118;i++){
      if(t>=end||T<.006)break;
      vec3 p=origin+t*dir;
      float lod=max(0.,log2(max(.001,t)*.144));
      float d=densityAt(p,lod,true);
      float ds=(.0038+.0036*t)*level;
      float skip=clamp((-d-.022)*.355,0.,.192+.046*t);
      float stepLen=(ds+skip)*(.91+.18*fract(rand+float(i)*.75487766));
      float ro=smoothstep(-.019,.081,d);
      if(ro>.0007){
        float inBank=1.-smoothstep(.085,.56,t);
        // Resolve wind-stretched filaments near the lens. They have physical
        // positions in the bank, so descent and looking around give parallax.
        float plume=0.;
        if(inBank>.001){
          vec3 tracer=p-vec3(.00956,.0038,-.00322)*tm;
          vec2 fold=N(tracer*vec3(1.25,1.51,.604));
          vec2 tuft=N(tracer*vec3(3.19,4.1,1.37)+vec3(fold,.0)*.09);
          plume=clamp(2.*dot(fold+.64*tuft,vec2(1.,.59)),-.95,.95);
        }
        float thickness=min(stepLen,end-t)*ro*mix(7.,55.,smoothstep(.03,.52,t))*(1.+.59*plume*inBank);
        float weight=T*(1.-exp(-thickness));
        if(t-litT>.012+.016*inBank*ro){
          tau=lighting(p,fract(rand+float(i)*.38197));
          float cover=smoothstep(-.074,.139,densityAt(p+vec3(-.004,.048,.006),.66,false));
          cover+=.72*smoothstep(-.106,.162,densityAt(p+vec3(.043,.394,-.062),1.,false));
          open=exp(-cover*.86);
          litT=t;
        }
        float rockShade=0.;
        float high=sat(.357+.89*p.y);
        vec3 ambient=mix(vec3(.39,.409,.593),vec3(.798,.757,.865),high);
        vec3 indirect=ambient*ambient*(.315+.482*open);
        float bounce=.31*exp(-.36*tau)+.109*exp(-.076*tau);
        float direct=.76*beam*exp(-tau*1.07)*(1.-.46*exp(-ro*5.1));
        vec3 radiance=indirect+solar*(direct*(1.-rockShade)+bounce*(.404+.596*open)*(1.-rockShade*.65));
        // Diffuse multiple scattering fills the nearby shaded droplets.
        // Its strength varies with optical depth and open sky between cells.
        vec3 fill=mix(vec3(.784,.661,.632),vec3(.639,.729,.834),smoothstep(.01,.47,noon));
        float shield=(1.-exp(-.45*tau))*(1.-.47*open);
        radiance+=fill*shield*inBank*max(.04,.41+.133*high+.1*dot(sun,dir)+.39*plume);
        L+=radiance*weight;
        depth+=t*weight;
        T-=weight;
      }
      t+=stepLen;
    }
    if(T>.999){gl_FragColor=vec4(0.);return;}
    float dist=depth/(1.-T);
    vec3 color=L/(1.-T);
    haze=mix(haze,vec3(.953,.773,.76),.26*smoothstep(3.,21.,dist));
    color=mix(color,haze*haze,1.-exp(-.033*dist-.0029*dist*dist));
    color=sqrt(color);
    color=min(color,vec3(.777))+.211*(1.-exp(-max(color-.777,vec3(0.))*4.64));
    vec4 f=vec4(color,1.)*(1.-T)*(1.-smoothstep(17.,32.7,dist));
    // Track advected droplets across frames. Reject disocclusions, cuts and
    // silhouettes, where the old light sample belongs to a different column.
    if(delta>0.&&delta<.080){
      vec3 prev=eye+dir*dist-delta*vec3(.0141,.0068,-.00474);
      vec4 old=oldView*vec4(prev,1.);
      vec2 uv=old.xy/old.w*.5+.5;
      if(old.w>0.&&all(lessThan(abs(uv-.5),vec2(.499)))){
        vec4 last=texture2D(history,uv);
        float prior=(1.-smoothstep(.035,.19,abs(f.a-last.a)))*(1.-smoothstep(.17,.42,length(f.rgb-last.rgb)));
        f=mix(f,last,mix(.36,.715,smoothstep(.09,.66,dist))*prior);
      }
    }
    gl_FragColor=f;
  }
`;function K0(s,e,t,n,i,r){let o=new s.WebGLRenderTarget(4,4,{depthTexture:new s.DepthTexture(4,4,s.UnsignedIntType)}),a={...r.uniforms},c=new s.WebGLRenderTarget(4,4,{depthBuffer:!1}),l=c.clone(),h=-5,u=0,d=new s.PlaneGeometry(2,2),f=new s.OrthographicCamera(-1,1,1,-1,0,1),m={eye:n.position,tm:0,orient:n.matrixWorld,lens:new s.Vector2,nearFar:new s.Vector2,sun:r.sun,volume:i,picture:o.texture,depthTex:o.depthTexture,mist:c.texture,oldView:new s.Matrix4,pixel:new s.Vector2,history:l.texture,phase:0,delta:0,level:1,dusk:0,noon:0};for(let b in m)a[b]={value:m[b]};let v=b=>new s.Mesh(d,new s.ShaderMaterial({depthTest:!1,depthWrite:!1,uniforms:a,vertexShader:"varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 precision highp sampler3D;
 varying vec2 uv0;
 uniform mat4 orient;
 uniform vec3 eye,sun;
 uniform sampler3D volume;
 uniform sampler2D picture,depthTex,mist;
 uniform float tm,level,dusk,noon;
 uniform vec2 nearFar,lens,pixel;
 vec2 N(vec3 p){return textureLod(volume,p,0.).rg-.5;}
 float sat(float x){return clamp(x,0.,1.);}
 ${r.glsl}
 vec3 tint(vec3 d){return worldHaze(d);}
 vec3 ray(){return mat3(orient)*normalize(vec3((uv0*2.-1.)*lens,-1.));}
 float jitter(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
 float lengthToPeak(){
   float depth=texture2D(depthTex,uv0).x;
   return nearFar.x/(1.-depth+depth*nearFar.x/nearFar.y)*length(vec3((uv0*2.-1.)*lens,-1.));
 }
 `+b})),g=v(Z0),p=v(`
 void main(){
   vec3 d=ray();float r=lengthToPeak();vec4 rock=texture2D(picture,uv0);
   vec3 hz=tint(d);
   float up=smoothstep(1.76,3.44,eye.y);
   float h=(eye+d*r).y;
   float slopeAir=1.-smoothstep(2.93,4.12,h);
   vec3 peakAir=mix(vec3(.615,.6,.776),vec3(.963,.737,.711),.36+.34*dot(d,sun));
   hz=mix(hz,mix(peakAir,tint(d),smoothstep(.01,.51,noon)),up*(1.-dusk));
   float air=1.-exp(-r*mix(.041,.004+.028*slopeAir,up)-mix(.00093,.00034,up)*r*r);
   air=mix(air,1.,up*smoothstep(14.,31.,r)*.85);
   float low=1.-smoothstep(.02,1.7,eye.y);
   air+=.12*low*(1.-air)*smoothstep(.06,3.,r);
   vec3 c=mix(rock.rgb,hz,air);
   float solid=rock.a*(1.-smoothstep(42.,63.,r));
   if(solid<.9999)c=mix(worldSky(d),c,solid);

   float horizon=up*(1.-smoothstep(-.04,.006,d.y))*(1.-smoothstep(2.74,3.29,h))*(1.-smoothstep(-.15,-.025,d.y)*.36);
   c=mix(c,hz,horizon*smoothstep(12.,26.,r));
   // Cool vapour settles in the entire glacial catchment, including the
   // surface of the river and the intervening air in front of distant hills.
   if(eye.z>5.&&eye.z<24.&&eye.x>29.&&eye.x<67.&&eye.y<3.2){
     float limitKm=min(5.6,r);
     float stepKm=limitKm/10.;
     float mass=0.;
     for(int i=0;i<10;i++){
       float s=stepKm*(float(i)+.5);
       vec3 m=eye+d*s;
       float axis=13.65-.58*max(m.x-55.,0.)+.42*max(41.-m.x,0.);
       float width=1.-smoothstep(1.24,4.7,abs(m.z-axis+.45*sin(m.x*1.3)));
       float weight=width*smoothstep(34.,42.,m.x)*(1.-smoothstep(60.,65.,m.x));
       float dy=m.y-(.41+.022*(m.x-50.)+.04*sin(m.x*1.3));
       if(weight<.001||abs(dy)>.42)continue;
       vec2 flow=N(m*vec3(.019,.035,.024)+vec3(tm*.00085,0.,tm*.00027));
       vec2 puff=N(m*.079+vec3(flow.x,0.,flow.y)*.048+vec3(tm*.002,0.,0.));
       float bank=1.-smoothstep(.012,.193,abs(dy+.16*flow.y+.07*puff.x));
       mass+=weight*bank*smoothstep(.24,.9,.47+.65*flow.x+puff.y)*stepKm;
     }
     c=mix(c,hz,1.-exp(-mass*.34));
   }
   vec4 f=texture2D(mist,uv0);
   vec2 ofs=pixel*.6;
   f=mix(f,.25*(texture2D(mist,uv0+ofs)+texture2D(mist,uv0-ofs)+texture2D(mist,uv0+vec2(ofs.x,-ofs.y))+texture2D(mist,uv0+vec2(-ofs.x,ofs.y))),.18);
   f.rgb*=mix(vec3(1),vec3(.17,.229,.36),dusk);
   c=f.rgb+(1.-f.a)*c;
   float glow=(1.-dusk)*(1.-smoothstep(.01,.45,noon))*up;
   c+=vec3(.17,.096,.016)*glow*pow(sat(.19+dot(d,sun)),2.)*f.a;
   c=mix(c,vec3(.494,.51,.684),glow*.46*smoothstep(.23,.6,-d.y)*f.a);
   c+=vec3(.048,.007,-.034)*glow*f.a*(smoothstep(.687,.87,c.g));
   c*=1.035-.21*dot(uv0-.5,uv0-.5);
   c=(c-.50)*1.073+.47;
   gl_FragColor=vec4(c+(jitter(gl_FragCoord.xy)-.5)*.006,1.);
 }`),x=new s.Vector2,_=new s.Vector3,y=new s.Quaternion,M=-24;return S.prepare=b=>{let T=e.getRenderTarget();try{e.setRenderTarget(null),e.compile(p,f),e.setRenderTarget(o),b.prepare(e,n),e.compile(g,f)}finally{e.setRenderTarget(T)}},S;function S(b,T,w,A,C){let D=(w-6)*Math.PI/12;a.noon.value=Math.max(0,Math.sin(D))**2,e.getDrawingBufferSize(x);let N=x.x,W=x.y,k=A?.active&&n.position.distanceTo(A.center)<.18?Math.min(4,e.capabilities.maxSamples):0;if(k!==o.samples&&(o.dispose(),o.samples=k),N!==o.width||W!==o.height){o.setSize(N,W);let ue=Math.min(.78,Math.sqrt(612e3/(N*W)));c.setSize(Math.ceil(N*ue),Math.ceil(W*ue)),l.setSize(c.width,c.height),a.pixel.value.set(1/c.width,1/c.height),h=-5}let J=b-h;h=b,n.updateProjectionMatrix(),n.updateMatrixWorld();let ae=Math.tan(n.fov*Math.PI/360);a.lens.value.set(n.aspect*ae,ae),a.nearFar.value.set(n.near,n.far);let Y=_.distanceToSquared(n.position)>.08||Math.abs(y.dot(n.quaternion))<.99||Math.abs(w-M)>.12;_.copy(n.position),y.copy(n.quaternion),M=w,a.dusk.value=T,a.tm.value=b,a.delta.value=Y?0:J,a.phase.value=++u*.618033989%1,a.history.value=l.texture,a.level.value=N<960?1.7:1.22,e.setRenderTarget(o),e.setClearColor(0,0),e.render(t,n),A?.draw(n,b,T,w),C&&C(n),e.setRenderTarget(c);let G=n.matrixWorld.elements,ce=n.aspect*ae,ne=-G[9]+Math.abs(G[1])*ce+Math.abs(G[5])*ae,ve=-G[10]-Math.abs(G[2])*ce-Math.abs(G[6])*ae;return n.position.y<1.383&&ne<=0||n.position.z>=28&&ve>=0?e.clear():e.render(g,f),a.mist.value=c.texture,a.oldView.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),e.setRenderTarget(null),e.render(p,f),[c,l]=[l,c],o.depthTexture}}var Ci=(s,e,t)=>Math.min(t,Math.max(e,s));function J0(s,e,t){let n=(...G)=>new s.Vector3(...G),i=new s.Scene,r=new s.PerspectiveCamera(52,1,.003,135),o=(G,ce)=>{let ne=Ci((G+12)*20,0,1919.999),ve=Ci((ce+12)*20,0,1199.999),ue=ne|0,oe=ve|0,me=ue+oe*1921,q=ne-ue,Z=ve-oe,we=t.heights;return .001*((we[me]*(1-q)+we[me+1]*q)*(1-Z)+(we[me+1921]*(1-q)+we[me+1922]*q)*Z)},a=X0(s,i,{...t,river:Pi.river}),c=Y0(s,e,i,t,a.coast),l=c.center,h=K0(s,e,i,r,t.noise,t.atmosphere),u=[[-5.9,4.63,.1],[2.3,4.02,-.16],[9,4.55,.85],[15,3.94,-.63],[22.5,4.92,.2],[27.9,4.29,-.53],[34,4.64,.35],[40.95,4.1,-.63],[47.2,4.85,.15],[54.3,4.05,-.84],[59,4.58,.2],[61.6,3.72,2.4],[61.7,2.72,4.83],[60.81,1.87,7.8],[60.1,1.39,9.73],[58.9,1.05,11.23],[56,.763,13.57],[53.5,.56,13.8],[51.9,.44,13.93],[50,.345,13.72],[48.6,.32,14.15],[46.9,.356,14.23],[44.6,.411,13.18],[43,.54,12.66],[41.1,.523,12.9],[39.5,.392,14.22],[37.7,.331,14.89],[35,.251,17],...Pi.fjord.slice(1).map(([G,ce],ne)=>[G,[.19,.132,.152,.115,.124,.134,.128,.087,.047,.03,.022,.012][ne],ce])],d=_0(s,i,M0,t.atmosphere);h.prepare(a);function f(G){let ne=new s.CatmullRomCurve3(G.map(ve=>n(...ve)),!1,"catmullrom",.39).getPoints(40*(G.length-1));for(let ve=0;ve<ne.length;ve++){let ue=ne[ve],oe=o(ue.x,ue.z);for(let me of[-.075,.075])oe=Math.max(oe,o(ue.x+me,ue.z),o(ue.x,ue.z+me));ue.y=Math.max(ue.y,oe+(oe>0?.076:.009))}for(let ve of[1,-1])for(let ue=ve>0?1:ne.length-2;ue>=0&&ue<ne.length;ue+=ve){let oe=ne[ue],me=ne[ue-ve];oe.y=Math.max(oe.y,me.y-.42*Math.hypot(oe.x-me.x,oe.z-me.z))}for(let ve=0;ve<14;ve++)for(let ue=1;ue<ne.length-1;ue++)ne[ue].y=Math.max(ne[ue].y,.25*ne[ue-1].y+.5*ne[ue].y+.25*ne[ue+1].y);return ve=>{let ue=Ci(ve*40,0,ne.length-1.00001);return ne[ue|0].clone().lerp(ne[(ue|0)+1],ue%1)}}let m={flight:f(u)},v=u.length-1,g=.118,p=new s.CatmullRomCurve3([n(-10.7,4.087,12.18),n(-10.1,4.068,11.59),n(-8.9,4.06,10.34),n(-7.17,4.09,8.53),n(-5.22,4.14,6.21),n(-3.59,4.43,3.64),n(-2.13,4.81,1.26),n(-.22,4.67,.02),n(2.3,4.02,-.16),n(5.07,4.03,.03)],!1,"catmullrom",.46),x=G=>g+(G-1)*(1-g)/(v-1),_="flight",y=!1,M="",S=!1,b=(G,ce,ne)=>l.clone().add(n(.001*G,.001*(ce-4.2),.001*ne)),T=[];for(let G=0;G<=64;G++){let ce=G/64,ne=ce*ce*(3-2*ce),ve=Math.PI*(.5+1.5*ce);T.push([16.263-2.65+2.65*Math.sin(ve)+.825*(1-ne)+1.439*ne,1.66+5.579*ce,7.778+3.889*ne-2.65*Math.cos(ve)])}let w=new s.CatmullRomCurve3([[20.48,1.65,7.9],[18.55,1.65,7.78],...T,[15.86,7.24,10.12],[15.7,7.24,8.04],[14.76,7.24,6.41],[11.7,7.24,5.65],[6.69,7.24,5.5],[2.87,7.24,5.52],[.9,7.24,5],[.04,7.24,3.74],[0,7.24,2.45],[0,7.24,.42],[-.18,7.24,-.85]].map(G=>b(...G)));w.arcLengthDivisions=960;let A=new s.CatmullRomCurve3([[.11,2.32,22],[.08,2.09,17],[0,1.84,11],[0,1.82,8],[0,2.12,6.4],[0,2.38,2.14]].map(G=>b(...G))),C=(G,ce)=>Math.max(G,Math.min(116,Math.atan(Math.tan(ce*Math.PI/360)/r.aspect)*360/Math.PI));function D(G){let ce=G*(2-G);if(S){let ne=G<.85?G*.98:.833+.147*((G-.85)/.15-.5*((G-.85)/.15)**2);r.position.copy(w.getPointAt(ne));let ve=w.getPointAt(Math.min(1,ne+.068));ve.y=r.position.y+(ve.y-r.position.y)*.42-36e-5;let ue=s.MathUtils.smoothstep(ne,.79,.913);ve.lerp(b(.58,6.82,-4.64),ue),r.lookAt(ve),r.fov=C(69,87),M=ne<.49?"01B · 西南旋梯":ne<.79?"01B · 二层露台":"01B · 海景会客厅"}else if(y){let ne=G+G*G-G*G*G;r.position.copy(A.getPointAt(ne)),r.lookAt(b(0,2.4+.72*ne,-7.28)),r.fov=C(60-14*ne,60+14*ne),M="01B · 讲席"}else{let ne=1.707-1.16*G;r.position.copy(b((56-15*G)*Math.sin(ne),10.6-6.23*ce,(56-15*G)*Math.cos(ne))),r.lookAt(b(0,3.95,3+4*ce)),r.fov=C(45+5*G,76),M="数学庇护所 · 报告厅"}}function N(G){return _=G,y=S=!1,0}function W(G,ce){let ne=Ci((10.5-G)/2,0,1),ve=ne*ne*(3-2*ne),ue=Ci(Math.floor(G),0,10),oe=.5-.5*Math.cos((G-ue)*Math.PI),me=Pi.summits[ue][1]*(1-oe)+Pi.summits[ue+1][1]*oe;return ce.z+=(me*.49-ce.z)*ve,ce.y+=(3.1-ce.y)*ve,ce}function k(G,ce){if(r.aspect=ce,r.fov=r.aspect<1?67:52,_==="blue"){let oe=-1.08+G*2.38,q=.49*(1-G*G*(3-2*G))+.026;r.position.set(24+Math.sin(oe)*q,.54-.29*Math.sin(G*Math.PI)+.028*G,35.5+Math.cos(oe)*q),r.lookAt(24,0,35.5),M="蓝洞 · 外海";return}if(_==="hall"){D(G);return}if(/^p\d/.test(_)){let oe=+_.slice(1),[me,q,Z]=Pi.summits[oe],we=G*1.34-1.1;r.position.set(me+5.25*Math.sin(we),Z*.001+.6-.69*G,q+Math.sign(-q)*5.25*Math.cos(we)),r.lookAt(me,Z*.001-.74,q),M=window.RINGS[oe].name;return}let ne=m.flight;r.fov=r.aspect<1?67:47+5*Ci(G/g,0,1);let ve=Math.max(0,1+(G-g)*(v-1)/(1-g));if(G<g){let oe=G/g;r.position.copy(p.getPoint(oe*8/9));let me=Ci((oe-.595)/.405,0,1),q=me*me*(3-2*me),Z=n(0,3.753-.42*oe,2.36),we=W(ve,m.flight(ve+1.12));r.lookAt(Z.lerp(we,q)),r.rotateZ(q*.029*Math.sin(ve*1.65)),M="十二峰 · "+window.RINGS[oe<.96?0:1].name;return}r.position.copy(ne(ve));let ue=ne(ve+1.12);W(ve,ue),r.lookAt(ue),r.rotateZ(.029*Math.sin(ve*1.65)),M="十二峰"}function J(G,ce,ne){return _=ne,k(ce,G.aspect),G.position.copy(r.position),G.quaternion.copy(r.quaternion),G.fov=r.fov,M}function ae(G){return Math.max(a.surface(G.x,G.z),d.floor(G),0)}function Y(G,ce,ne,ve){r.position.copy(ce.position),r.quaternion.copy(ce.quaternion),r.aspect=ce.aspect,r.fov=ce.fov;let ue=r.position.distanceTo(l)<.35;r.near=ue?9e-5:Ci((r.position.y-ae(r.position))*.032,9e-5,.004),ve&&(r.near=Math.min(r.near,ve.near)),r.far=ue?46:135,t.atmosphere.place(r.position),d.update(G,r,e);let oe=ne.hour,me=Ci((.12-Math.sin((oe-6)*Math.PI/12))/.36,0,1);a.update(G,r,me,oe,e),c.update(G,r,me,oe);let q=h(G,me,oe,c,ve);d.draw(e,r,q)}return{scene:i,coast:a.coast,prepareHall:c.prepare,draw:Y,select:N,cam:r,ground:o,surface:ae,survey:J,center:l,ascent:d.sample,overflight:G=>x(9.55)*G,get inside(){return y},get upper(){return S},toggle(G=!1){G?(S=!S,y=!1):(y=!y,S=!1)}}}function Pd(s){let e=performance.now()+4;async function t(){performance.now()<e||(await new Promise(r=>requestAnimationFrame(r)),e=performance.now()+4)}async function n(r){let o=r.attributes.position.array,a=r.index.array,c=new Float32Array(o.length);for(let u=0;u<a.length;u+=3){(u&32767)===0&&await t();let d=a[u]*3,f=a[u+1]*3,m=a[u+2]*3,v=o[f]-o[d],g=o[f+1]-o[d+1],p=o[f+2]-o[d+2],x=o[m]-o[d],_=o[m+1]-o[d+1],y=o[m+2]-o[d+2],M=g*y-p*_,S=p*x-v*y,b=v*_-g*x;c[d]+=M,c[d+1]+=S,c[d+2]+=b,c[f]+=M,c[f+1]+=S,c[f+2]+=b,c[m]+=M,c[m+1]+=S,c[m+2]+=b}let l=new s.Box3,h=new s.Vector3;for(let u=0;u<c.length;u+=3){(u&32767)===0&&await t();let d=c[u],f=c[u+1],m=c[u+2],v=1/(Math.sqrt(d*d+f*f+m*m)||1);c[u]=d*v,c[u+1]=f*v,c[u+2]=m*v,l.expandByPoint(h.fromArray(o,u))}r.setAttribute("normal",new s.BufferAttribute(c,3)),r.boundingBox=l,r.boundingSphere=l.getBoundingSphere(new s.Sphere)}async function i(r,o,a,c){await t();let l=new s.WebGLRenderTarget(4,4);function h(d){let f=r.getRenderTarget();try{return r.setRenderTarget(l),d()}finally{r.setRenderTarget(f)}}let u=h(()=>r.compileAsync?.(o,a));try{for(let f of c)await t(),r.initTexture?.(f);await u;let d=[];o.traverse(f=>{f.geometry&&f.material&&d.push(f)});for(let f of d){await t();let m=f.frustumCulled,v=f.geometry,{start:g,count:p}=v.drawRange;try{f.frustumCulled=!1,v.setDrawRange(0,3),h(()=>r.render(f,a))}finally{f.frustumCulled=m,v.setDrawRange(g,p)}}}finally{l.dispose()}}return{pause:t,normals:n,prepare:i}}async function j0(s,e,t,n){let{pause:i,normals:r,prepare:o}=Pd(s),a=matchMedia("(pointer:coarse)").matches,c=new s.Scene,l=new s.PerspectiveCamera(53,2,.018,580),h=new s.Vector2,u=(...U)=>new s.Vector3(...U),d=Math.PI,f=2*d,m=Math.sin,v=Math.cos,g=421633,p=()=>(g=Math.imul(1664525,g)+1013904223>>>0)/4294967296,x=(U,ie)=>U+(ie-U)*p(),_=U=>U*U,y=U=>Math.min(1,Math.max(0,U)),M=(U,ie,xe)=>U+xe*(ie-U),S=U=>_(y(U))*(3-2*y(U)),[b,T,w]=ci.forest,A=u(),C=Cd((U,ie)=>1e3*(n(A.set(b+U*.001,T,w+ie*.001))-T)),D=U=>{let ie=Ti(U),xe=Math.min(C(ie-1.47,U),C(ie+1.47,U))-.045,Te=-.145-.0035*(U+10);return Math.min(xe,M(Te,xe,S((Math.abs(U+10)-24)/36)))},N=[],W=[],k=[];function J(U,ie){let xe=C(U,ie);if(Math.abs(U-Ti(ie))<1.48&&ie>=-72.95&&ie<=54.84&&(xe=Math.max(xe,D(ie)+.015)),Math.abs(U-Ti(ie))<1.9)for(let Te of W){let Pe=U-Te.x,Ie=ie-Te.z;if(Math.abs(Pe)>.4||Math.abs(Ie)>.49)continue;let Ve=1-(Pe*Pe+.6*Ie*Ie)*Te.k;Ve>0&&(xe=Math.max(xe,Te.y+Te.h*Math.sqrt(Ve)))}return xe}function ae(U){for(let ie of N){let xe=U.y-ie.y;if(xe<0||xe>ie.h+.04||Math.abs(U.x-ie.x)>2.35||Math.abs(U.z-ie.z)>1.7)continue;let Te=xe/ie.h,Pe=U.x-ie.x-ie.lean*Te*Te-.16*m(Te*5)*Te,Ie=U.z-ie.z-.32*v(ie.z+Te*8)*Te,Ve=ie.r*(1.25-.77*Te+.82*Math.max(0,1-xe/.6))+.15,Ye=Pe*Pe+Ie*Ie;if(Ye>=Ve*Ve)continue;let st=Ve/Math.max(1e-7,Math.sqrt(Ye))-1;U.x+=Ye>1e-14?Pe*st:Ve,U.z+=Ie*st}}let Y=(U,ie,xe=0)=>u(U,C(U,ie)+xe,ie),G=u(0,1,0),ce=["stem","bud","branch","bark","grove","seed"].map(U=>({id:U,x:0,y:0,visible:!1})),ne=[],ve=[[0,.202],[.014,.221],[.242,.424],[.435,.598],[.626,.824],[.838,1.02]],ue={...t.uniforms,tm:{value:0},px:{value:750},sprout:{value:1},rise:{value:1},baseY:{value:new s.Vector2(C(.51,1.16),C(.43,-15.35))}};ue.solar={value:t.sun},ue.lunar={value:t.moon},ue.day={value:1},ue.gold={value:0},ue.flight={value:0};let oe=[[202,1160],[a?143:201,a?508:653],[a?390:551,a?1080:1570],[41,145],[35,197],[1,4],[a?330:540,a?869:1438],[45,205],[3,12]].map(([U,ie],xe)=>({count:0,indices:0,pos:new Float32Array(3e3*U),rgb:new Float32Array(3e3*U),uv:new Float32Array(2e3*U),ix:new Uint32Array(1e3*ie),grow:xe===3||xe===5?new Float32Array(1e3*U):null}));function me(U){let ie=new U.constructor(Math.ceil(U.length*1.5));return ie.set(U),ie}let q=0,Z=(U,ie=1)=>[(U>>16)*ie/255,(U>>8&255)*ie/255,(U&255)*ie/255],we=(U,ie)=>[U[0]*ie,U[1]*ie,U[2]*ie];function Fe(U,ie,xe,Te=0,Pe=0){let Ie=U.count++,Ve=3*Ie;return Ve+2>=U.pos.length&&(U.pos=me(U.pos),U.rgb=me(U.rgb),U.uv=me(U.uv),U.grow&&(U.grow=me(U.grow))),U.pos[Ve]=ie.x,U.pos[Ve+1]=ie.y,U.pos[Ve+2]=ie.z,U.rgb[Ve]=xe[0],U.rgb[Ve+1]=xe[1],U.rgb[Ve+2]=xe[2],U.uv[Ie*2]=Te,U.uv[Ie*2+1]=Pe,U.grow&&(U.grow[Ie]=q),Ie}function Ne(U,ie,xe,Te,Pe){let Ie=U.indices;U.indices+=6,U.indices>U.ix.length&&(U.ix=me(U.ix));let Ve=U.ix;Ve[Ie]=ie,Ve[Ie+1]=xe,Ve[Ie+2]=Te,Ve[Ie+3]=ie,Ve[Ie+4]=Te,Ve[Ie+5]=Pe}function He(U,ie,xe=8544834,Te=12,Pe=1){let Ie=oe[Pe],Ve=Z(xe),Ye=x(0,15),st=u(),$e=u(1,0,0),et=u(),Ke=0,ft;for(let pt=0;pt<U.length;pt++){let ht=U[pt],R=st.copy(U[Math.min(pt+1,U.length-1)]).sub(U[Math.max(0,pt-1)]).normalize();Math.abs($e.dot(R))>.96&&($e=u(0,0,1)),et.crossVectors(R,$e).normalize(),$e.crossVectors(et,R).normalize(),pt&&(Ke+=ht.distanceTo(U[pt-1]));let j=Ie.count;for(let se=0;se<=Te;se++){let P=se*f/Te,O=ie[pt]*(1+(Pe===1?.086:.015)*(m(5*P+Ye+Ke*.36)+.65*v(9*P-.44*Ke+Ye)+.4*v(16*P))),he=ht.clone().addScaledVector($e,O*v(P)).addScaledVector(et,O*m(P));Fe(Ie,he,we(Ve,Pe===1?.76+.13*m(P*9+Ke*.28)+.14*v(P*3):1),P*ie[0]+Ye,Ke),pt&&se&&Ne(Ie,ft+se-1,ft+se,j+se,j+se-1)}ft=j}}function We(U,ie,xe,Te,Pe,Ie=8,Ve=oe[3],Ye=0){let st=Ve.count,$e=Z(Pe),et=Math.max(4,Math.floor(Ie*.7));for(let Ke=0;Ke<=et;Ke++)for(let ft=0;ft<=Ie;ft++){let pt=f*ft/Ie,ht=d*(Ke/et-.5),R=v(ht),j=ie*v(pt)*R,se=Te*m(pt)*R;if(Ve===oe[7]){let he=1+(v(4*pt+U.z)*.124+m(3*pt+2*ht+U.x)*.084+v(7*pt-4*ht+U.x)*.048)*R,Be=u(U.x+j*he+ie*.18*m(ht)*v(U.z),U.y+xe*(m(ht)*(.9+R*.24)+.087*m(3*pt)*R*R)+j*.13*v(U.x*8),U.z+se*he),ke=Fe(Ve,Be,we($e,.6+.42*m(ht)),ft/Ie,Ke/et);Ke&&ft&&Ne(Ve,ke-Ie-2,ke-1,ke,ke-Ie-1);continue}let P=Fe(Ve,u(U.x+j+Ye*m(ht),U.y+xe*m(ht),U.z+se),we($e,.72+.28*m(ht)),ft/Ie,Ke/et);Ke&&ft&&Ne(Ve,P-Ie-2,P-1,P,P-Ie-1)}}function L(U,ie,xe,Te,Pe,Ie,Ve,Ye=4,st=2){let $e=oe[st],et=Z(Ve),Ke=v(ie),ft=m(ie),pt=x(-.18,.18);if(st===6&&U.y>3.2&&Math.abs(U.x)<6){let ht=(j,se)=>{let P=Math.min(xe,Math.max(0,(j-U.x)*Ke+(se-U.z)*ft));return _(j-U.x-Ke*P)+_(se-U.z-ft*P)},R=1.21+.72*Te+.22*m(ie*4.6+U.y);if(Math.min(ht(.14,4.51),ht(-.12,-11.48),ht(-.04,-14.73))<_(R))return}if(st===2&&Te>.006&&Ye===2&&Math.abs(U.x)<2.4&&Math.abs(Pe)<.06&&(Ye=a?3:5),!(st===2&&Ye===2&&Math.abs(U.x)>(a?1.7:3.4)&&pt<(a?.047:-.027)))for(let ht=0;ht<=Ye;ht++){let R=ht/Ye,j=m(d*R),se=Te*(st===6?1:Math.pow(Math.max(0,j),.68)),P=U.y+Pe*R+Ie*j;for(let O=-1;O<=1;O++){let he=Fe($e,u(U.x+Ke*xe*R-O*ft*se,P+Math.abs(O)*se*.26+O*pt*se,U.z+ft*xe*R+O*Ke*se),we(et,(.48+.56*R)*(O===0?1.14:1)),O,R);ht&&O!==-1&&Ne($e,he-4,he-3,he,he-1)}}}let[_e,Me,$,ee,de,fe,,pe]=oe,Re=64,De=201+Re*2,I=U=>U<0?-.017*_(U):0;for(let U=-Re;U<=400+Re;U++)for(let ie=-Re;ie<=200+Re;ie++){ie===-Re&&(U&7)===0&&await i();let xe=(ie-100)*.124+I(ie)-I(200-ie),Te=7-U*.13-I(U)+I(400-U),Pe=ie>=0&&ie<=200&&U>=0&&U<=400?p():.5+.5*m(ie*3+U*.8),Ie=Fe(_e,Y(xe,Te),Z(7108928,.66+.15*m(xe+Te)+.19*Pe),xe,Te);U>-Re&&ie>-Re&&Ne(_e,Ie-De-1,Ie-De,Ie,Ie-1)}for(let U=-688;U<=1112;U++)for(let ie=0;ie<=18;ie++){!ie&&(U&127)===0&&await i();let xe=6-U*.071,Te=Ti(xe)+1.52*(ie/9-1),Pe=Fe(de,u(Te,D(xe),xe),Z(4884099),Te,xe);U>-688&&ie&&Ne(de,Pe-20,Pe-19,Pe,Pe-1)}let E=320,B=640,X=new Uint8Array(E*B*4);for(let U=0;U<B;U++)for(let ie=0;ie<E;ie++){!ie&&(U&15)===0&&await i();let xe=(ie+.5)/16-10,Te=(U+.5)/16-32,Pe=(U*E+ie)*4;X[Pe]=Math.round(255*y((C(xe,Te)+1.15)/3.6))}function H(U,ie,xe,Te,Pe){let Ie=(U.x+10)*16-.5,Ve=(U.z+32)*16-.5,Ye=ie*16,st=xe*16;for(let $e=Math.max(0,Math.floor(Ve-st));$e<=Math.min(B-1,Ve+st);$e++)for(let et=Math.max(0,Math.floor(Ie-Ye));et<=Math.min(E-1,Ie+Ye);et++){let Ke=(et+$e*E)*4+Te;X[Ke]=Math.max(X[Ke],Math.round(Pe*255*_(y(1-_((et-Ie)/Ye)-_(($e-Ve)/st)))))}}function F(U,ie,xe,Te,Pe=0){let Ie=Y(U,ie);H(Ie,3.75*xe,3.75*xe,1,1),H(Ie,1.33*xe,1.33*xe,3,1);let Ve=Y(U,ie,-.22),Ye=Math.abs(U)<5&&ie>-22,st=x(-1,1),$e=Ke=>Ve.clone().add(u(st*Ke*Ke+.16*m(Ke*5)*Ke,Te*Ke,.32*v(ie+Ke*8)*Ke));N.push({x:U,z:ie,y:Ve.y,r:xe,h:Te,lean:st}),k.push({tip:$e(1),r:xe});let et=[0,.032,.083,.19,.33,.58,.81,1];if(He(et.map($e),et.map(Ke=>xe*(Ke===0?2.4:Ke<.05?1.4:1.09-.68*Ke)),Pe?9464653:7560009,Pe?36:Ye?18:9),Ye)for(let Ke=0;Ke<(Pe?11:5);Ke++){let ft=Ke*2.4,pt=x(2,4)*xe,ht=(R,j)=>Y(U+v(ft+R*.21)*pt*R,ie+m(ft+R*.21)*pt*R,j);He([Ve.clone().add(u(0,xe*2.5,0)),ht(.24,xe*.56),ht(.52,xe*.17),ht(.87,0),ht(1.16,-.06)],[xe*.55,xe*.6,xe*.38,xe*.21,.02],7558718,8)}for(let Ke=0;Ke<(Pe?7:Ye?5:3);Ke++){let ft=Ke*2.4+ie,pt=x(.44,.89),ht=$e(pt),R=x(1.35,3.4),j=se=>ht.clone().add(u(R*se*v(ft+.2*se),R*(se*.45+se*se*.33),R*se*m(ft+.2*se)));He([ht,j(.27),j(.61),j(1)],[xe*.52,xe*.27,xe*.118,.019],6901821,6);for(let se=0;se<(Ye?22:8);se++){let P=j(x(.42,1.28));P.y+=x(-.43,.6),P.x+=x(-.56,.56),L(P,x(0,f),x(.72,1.78),x(.38,.72),x(-.61,.76),x(.08,.29),p()>.6?11781461:7508539,2,6)}}}for(let U=0;U<260;U++){(U&15)===0&&await i();let ie=x(-16,16),xe=x(-43,8);Math.abs(ie)<3.22&&xe>-19||Math.abs(ie-Ti(xe))<1.4||F(ie,xe,x(.14,.55),x(7,19))}let re=Y(-1.03,-4.15,2.3);F(-1.03,-4.15,.287,12,1),He([re.clone().add(u(.04,-.54,0)),re.clone().add(u(-.093,-.18,0)),re.clone().add(u(-.24,.06,0)),re.clone().add(u(-.64,.52,-.17)),u(-2.3,4.1,-4.5),u(-2.66,6.6,-4.28)],[.12,.237,.198,.18,.162,.071],8873548,24),ne[2]=re.clone().add(u(-.21,.15,.21)),F(1.18,-6.86,.52,12.7,2),ne[3]=Y(.93,-6.47,1.16);for(let U=0;U<11;U++)F(1.3+p()*3.4,-16-p()*4,.079+p()*.13,4.2+4.8*p());ne[4]=Y(2.15,-16.91,1.92);for(let U=0;U<20200;U++){(U&255)===0&&await i();let ie=x(-6.5,6.5),xe=x(-22,5),Te=Y(ie,xe,-.035),Pe=p()*f;if(Te.y<-.105)continue;let Ie=x(.074,.38)*(.36+.7*Math.min(1,Math.abs(ie)*1.5))*M(.12,1,y((Math.hypot(ie-.43,xe+15.35)-.14)*4)),Ve=[7774266,10467912,6913329,7835183,11640386][U%5];for(let Ye=0;Ye<3;Ye++){let st=Pe+Ye*2.2,$e=Ie*x(.3,1);L(Te,st,$e,.004+$e*.039,Ie*x(.4,1.18),Ie*.21,Ve,Math.abs(ie-.43)<.55&&Math.abs(xe+15)<1.8?6:2)}}for(let U=0;U<128;U++){(U&7)===0&&await i();let ie=x(-3.2,4.4),xe=x(-19,4),Te=Y(ie,xe,-.02);if(Te.y<-.11||Math.abs(ie)<.65)continue;let Pe=x(.28,.74);for(let Ie=0;Ie<6;Ie++){let Ve=Ie*2.4+U,Ye=Pe*x(.51,1.1),st=Pe*x(.1,.61);L(Te,Ve,Ye,.008,st,.42*Ye,10266676,6);for(let $e=2;$e<=11;$e++){let et=$e/12,Ke=Te.clone().add(u(Ye*v(Ve)*et,st*et+.42*Ye*m(et*d),Ye*m(Ve)*et));for(let ft of[-1,1])L(Ke,Ve+ft*1.06,Ye*(.32-.265*et),.016*Ye+.007,st*.06,.018,U%2?8761157:10144337,2)}}}for(let U=0;U<630;U++){(U&63)===0&&await i();let ie=x(-19,6),xe=Ti(ie)+x(-1.42,1.42),Te=x(.039,.26),Pe=Y(xe,ie),Ie=Te*x(.51,1.05);W.push({x:xe,z:ie,y:Pe.y,h:Ie,k:1/_(1.13*Te)}),We(Pe,Te,Ie,Te*1.29,U%4?6906972:8550757,9,pe),H(Pe,Te*2.1,Te*2.65,1,.82),Pe.y+Ie>-.2&&(H(Pe,Te*1.7,Te*1.94,2,.93),H(Pe.clone().add(u(.02,0,-Te*1.6)),Te*1.97,Te*3.35,2,.62))}for(let U=0;U<359;U++){(U&63)===0&&await i();let ie=x(-4.6,4.6),xe=x(-19,4),Te=Y(ie,xe),Pe=x(.16,.48);if(Te.y<-.09||Math.abs(ie)<.44)continue;let Ie=Te.clone().add(u(.037,Pe,0));He([Te,Ie],[.008,.003],9416527,4,3);let Ve=[16770996,16307059,11583487,15121633][U%4];for(let Ye=0;Ye<6;Ye++)L(Ie,Ye*f/6,.037,.019,.014,-.006,Ve,3,3);We(Ie,.018,.018,.018,16755789,5)}for(let U=0;U<59;U++){let ie=x(-1.46,1.82),xe=x(-18,3),Te=Y(ie,xe),Pe=x(.052,.184);if(Te.y<-.11||Math.abs(ie)<.29)continue;let Ie=Te.clone().add(u(.012,Pe,0));He([Te.clone().add(u(0,-.045,0)),Ie],[Pe*.17,Pe*.08],15251333,7,3),We(Ie,Pe*.56,Pe*.34,Pe*.55,U%2?12997930:14652985,11)}let te=[];function Q(U,ie,xe,Te){let Pe=Y(U,ie),Ie=Ye=>Pe.clone().add(u(m(Ye*d)*xe*.085,Ye*xe,.06*xe*m(Ye*f))),Ve=Array.from({length:19},(Ye,st)=>st/18);He(Ve.map(Ie),Ve.map(Ye=>xe*(.016-.008*Ye)),11522130,12,3);for(let Ye=0;Ye<9;Ye++){let st=Ie(.08+Ye*.082),$e=Ye*2.4,et=(.39-Ye*.022)*xe;if(L(st,$e,et,et*.26,et*.48,et*.159,Ye%2?10148688:8108872,12,3),!Te&&Ye%3!==1){let Ke=.49+.25*m(Ye*4),ft=st.clone().add(u(et*v($e)*Ke,et*.48*Ke+et*.159*m(d*Ke)+.01,et*m($e)*Ke));ft.y+=.005,We(ft,.017,.015,.016,14547711,12,fe)}}if(Te)ne[5]=Ie(.35),We(Pe.clone().add(u(-.045,.041,.061)),.084,.047,.058,11823403,16),We(Pe.clone().add(u(-.102,.039,.061)),.033,.048,.056,8540466,16),te.push([Ie(.73),.39,.65]);else{let Ye=Ie(1);ne[0]=Ie(.44),ne[1]=Ye.clone().add(u(0,.05,0));for(let st=0;st<9;st++){let $e=st*2.4;L(Ye,$e,.073,.06,.156,-.043,st%2?16751765:16763281,12,3)}We(ne[1],.064,.112,.068,16762485,19),te.push([ne[1],.95,1])}}q=1,Q(.51,1.16,1.38,!1),q=2,Q(.43,-15.35,.286,!0),q=0;let le=document.createElement("canvas");le.width=le.height=512;let K=le.getContext("2d");function ge(U,ie,xe,Te,Pe){let Ie=U+v(xe)*Te,Ve=ie+m(xe)*Te;if(K.lineWidth=1+Pe*1.8,K.beginPath(),K.moveTo(U,ie),K.lineTo(Ie,Ve),K.strokeStyle="#483f31",K.stroke(),Pe>0){ge(Ie,Ve,xe+x(-.28,.28),Te*.84,Pe-1);for(let Ye of[-1,1])ge(M(U,Ie,.67),M(ie,Ve,.67),xe+x(.48,1)*Ye,Te*.8,Pe-1)}else for(let Ye=0;Ye<8;Ye++){let st=xe+x(-2,2),$e=x(11,25),et=x(.2,1);K.save(),K.translate(M(U,Ie,et),M(ie,Ve,et)),K.rotate(st),K.beginPath(),K.moveTo(0,0),K.quadraticCurveTo($e*.24,$e*.43,$e,0),K.quadraticCurveTo($e*.46,-$e*.48,0,0);let Ke=K.createLinearGradient(0,0,$e,0);Ke.addColorStop(0,"#627055"),Ke.addColorStop(1,Ye%2?"#fffec6":"#cee5ae"),K.fillStyle=Ke,K.fill(),K.restore()}}ge(256,0,d*.5,123,4),ge(256,30,d*.364,116,4),ge(256,36,d*.68,105,4);let Le=new s.CanvasTexture(le);Le.flipY=!1,ue.canopy={value:Le};for(let U=0;U<168;U++){(U&15)===0&&await i();let ie=x(-20,20),xe=x(-46,-22);F(ie,xe,x(.14,.49),x(6,18))}for(let U=0;U<178;U++){let ie=x(-10,10),xe=x(-27,4);if(Math.abs(ie)<3.4&&xe>-21)continue;let Te=Y(ie,xe,-.09);for(let Pe=0;Pe<7;Pe++)L(Te,Pe*2.4,x(.75,1.74),.55,x(.62,1.84),.32,8495427,2,6)}for(let U=0;U<7;U++)p();for(let U=0;U<1390;U++){(U&127)===0&&await i();let ie=.43+x(-.85,.85),xe=-15.35+x(-.53,.14),Te=x(.0024,.018);U%3?We(Y(ie,xe,-.001),Te*1.25,Te*.64,Te,U%2?6841162:10385481,5,_e):L(Y(ie,xe,.008),p()*f,Te*3,.006,.002,.004,U%2?9071144:13472562,4)}let Se=g;function be(U,ie,xe,Te,Pe,Ie){let Ve=oe[8],Ye=u(U,ie,xe);for(let st=0;st<=26;st++){let $e=st/26,et=Pe+($e-.5)*2.74,Ke=Te*(.75+.24*m($e*d)+.049*v($e*25+Ie)+.037*m(42*$e)),ft=.11*v(2*$e*d)+.029*v(18*$e+.4*Ie),pt=0;for(let[ht,R,j]of[[0,.31,7353371],[.31,.29,6828832],[.53,.24,11691064],[.73,.18,10377001],[.84,.13,14195545],[.965,.09,15849642],[1,.026,16772541],[.94,-.057,15124887],[.45,-.17,14005891],[0,-.21,11305561]]){let se=u(v(et)*Ke*ht,Te*(R+ft*ht),m(et)*Ke*ht).add(Ye),P=Fe(Ve,se,Z(j,.79+.22*ht),ht,$e);pt++&&st&&Ne(Ve,P-11,P-10,P,P-1)}}}for(let[U,ie,xe,Te,Pe]of[[.973,.88,-6.415,.201,2.1],[.843,.766,-6.367,.129,2.31],[1.113,.702,-6.343,.11,1.75],[.801,.574,-6.368,.108,2.48],[.758,1.512,-6.51,.114,2.23],[.731,1.428,-6.5,.088,2.46],[-.935,.97,-3.922,.09,1.09],[-.841,.927,-3.955,.071,1.21]])be(U,ie,xe,Te,Pe,ie*9);for(let[U,ie,xe]of[[-1.19,2.19,.73],[-1.23,.31,.63],[1.37,1,.68],[.82,-1.78,.74],[-1.54,-3.13,.51],[.76,-6.4,.58],[-.94,-8.38,.95],[1.1,-11.8,.75],[-.94,-14.92,.55],[.93,-15.72,.32]]){let Te=Y(U,ie,-.01);if(!(Te.y<-.11)){H(Te,xe*.78,xe*.77,1,.72);for(let Pe=0;Pe<9;Pe++){let Ie=Pe*2.4+x(-.37,.28),Ve=xe*x(.62,1.25),Ye=(1-Pe*.102)*xe*.65,st=et=>Te.clone().add(u(v(Ie)*Ve*et*et,Ye*et+.45*Ve*m(et*2.6),m(Ie)*Ve*et*et)),$e=Array.from({length:12},(et,Ke)=>Ke/11);He($e.map(st),$e.map(et=>Ve*(.007-.0058*et)),8229684,4,3);for(let et=3;et<=19;et++)for(let Ke of[-1,1]){let ft=(et+Ke*.16)/20,pt=Ve*(.192-.128*ft)*m(ft*d)**.61;L(st(ft),Ie+Ke*x(.92,1.23),pt,Ve*(.022-.011*ft),pt*x(-.21,.41),pt*.17,[6521910,8427066,10266183,6785581][(et+Pe)%4],3)}}}}for(let U=0;U<890;U++){let ie=x(-18,4),xe=x(-2.5,2.4),Te=Y(xe,ie,.006);if(Te.y<-.105||Math.abs(xe)<.41&&p()<.76)continue;let Pe=f*p(),Ie=x(.028,.139);if(U%9===0){let Ve=Y(xe+.28*v(Pe),ie+.28*m(Pe),.006);He([Te,Te.clone().lerp(Ve,.43).add(u(.016,.014,-.02)),Ve],[.009,.006,.003],6836533,5)}else L(Te,Pe,Ie,Ie*.269,.008,.008,[11367992,8933417,9986344,6569764][U%4],3);H(Te,.08,.08,1,.27)}let Oe=[];Rd((...U)=>Oe.push(U));for(let U=0;U<Oe.length;U++){(U&31)===0&&await i();let[ie,xe,Te,Pe,Ie]=Oe[U],Ve=Y(ie,xe,-.24),Ye=Ve.clone().add(u(Ie,Te,0));k.push({tip:Ye,r:Pe*.45}),N.push({x:ie,z:xe,y:Ve.y,r:Pe,h:Te,lean:Ie}),He([Ve,Ve.clone().lerp(Ye,.22),Ye],[Pe*1.42,Pe*.95,.047],6640450,6);let st=a?4:6;for(let $e=0;$e<st;$e++){let et=$e*2.4+ie,Ke=.45+.54*$e/st,ft=Ve.clone().lerp(Ye,Ke),pt=x(1.24,2.95),ht=ft.clone().add(u(v(et)*pt,1.3,m(et)*pt));He([ft,ht],[.079,.028],6772280,3);for(let R=-1;R<=1;R++)L(ht,et+.91*R,x(1.7,2.8),1.1,x(-.75,1.25),.46,$e%3?9217863:11648094,2,6)}}for(let U=0;U<(a?2450:4100);U++){(U&255)===0&&await i();let ie=x(-40,40),xe=x(-52,24);if(Math.abs(ie)<5&&xe>-21&&xe<5)continue;let Te=Y(ie,xe,-.02);if(!(Te.y<-.1))for(let Pe=0;Pe<4;Pe++)L(Te,ie+2.4*Pe,x(.4,1.13),.23,x(.23,1.06),.27,U%3?9546855:7244879,2,6)}for(let U=0;U<k.length;U++){(U&31)===0&&await i();let{tip:ie,r:xe}=k[U],Te=p()*f,Pe=ie.clone().add(u(0,-.24,0)),Ie=x(.88,1.6),Ve=ie.clone().add(u(.09*v(Te),Ie*.42,.09*m(Te))),Ye=Ve.clone().add(u(.23*v(Te),Ie*.68,.23*m(Te)));He([Pe,Ve,Ye],[.55*xe,.235*xe,.018],7559489,5);for(let st=0;st<(a?3:5);st++){let $e=Te+2.4*st,et=st/5,Ke=Ve.clone().lerp(Ye,et),ft=Ke.clone().add(u(1.26*v($e)*(1-.46*et),.43,1.26*m($e)*(1-.46*et)));He([Ke,ft],[.071*(1-.53*et),.012],7430720,3);for(let pt of[-1,1]){let ht=Ie*x(.95,1.54);L(ft,$e+pt*.63,ht,.46*ht,x(-.36,.59),.34,st%2?11716199:9414991,2,6)}L(Ye,$e,Ie*.89,Ie*.42,x(.29,.83),.32,12044382,2,6)}}g=Se;let V=new s.DataTexture(X,E,B,s.RGBAFormat);V.minFilter=V.magFilter=s.LinearFilter,V.needsUpdate=!0,ue.bath={value:V};let Ae=`
    float hash(vec2 a){
      vec3 p=fract(a.xyx*vec3(.1093,.1037,.0973));
      p+=dot(p,p.yzx+36.11);
      return fract((p.x+p.y)*p.z);
    }
    float N(vec2 a){
      vec2 f=fract(a),i=floor(a);f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
    }
    float sun(vec2 a){
      return smoothstep(.44,.76,N(a*.75)*.55+N(a*2.)*.27+N(a*6.)*.18);
    }`,Ue=`
    attribute vec3 tint;
    attribute float growth;
    uniform float rise,sprout;uniform vec2 baseY;
    varying vec3 col,P,n; varying vec2 st;
    uniform float tm;
    void main(){
      col=tint;P=position;n=normal;st=uv;
      #if KIND==3 || KIND==5
        if(growth==1.)P.y=mix(baseY.x,P.y,rise);
        if(growth==2.)P.y=mix(baseY.y,P.y,sprout);
      #endif
      #if KIND==2 || KIND==6
        float wind=sin(1.34*tm+position.x*.67+position.z*.76);
        P.x+=(.017*wind+.007*sin(tm*2.1+position.z*2.5))*uv.y*uv.y;
      #elif KIND==4
        P.y+=.008*sin(19.*P.x+28.*P.z+tm*5.3)+.006*cos(31.*P.z+tm*6.1);
      #endif
      gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
    }`,Ce=Ae+`
    #if KIND==4
      ${t.glsl}
    #endif
    varying vec3 col,P,n; varying vec2 st;
    uniform float tm,day,gold;
    uniform vec3 solar,lunar;
    uniform sampler2D canopy,bath;
    vec4 soilAt(vec2 x){
      vec2 uv=(x+vec2(10.,32.))/vec2(20.,40.);
      vec4 ground=texture2D(bath,uv);
      float rim=max(abs(uv.x-.5),abs(uv.y-.5));
      if(rim>.466){
        float c=-2.42+.42*sin(x.y*.73+1.2)+.34*cos(x.y*.23);
        float y=max(0.,abs(x.x)-1.1)*(.27+.09*cos(x.y*.52));
        float a=(x.x-c)/.81;
        y-=(.78+.2*sin(-x.y*.543))*exp(-a*a);
        ground=mix(ground,vec4(clamp((y+1.15)/3.6,0.,1.),0.,0.,0.),smoothstep(.466,.5,rim));
      }
      return ground;
    }
    // Recover a perturbed normal from derivatives of a height in metres.
    vec3 emboss(vec3 A,float h){
      vec3 du=dFdx(P),dv=dFdy(P),u=cross(dv,A),v=cross(A,du);
      float det=dot(du,u);
      vec3 dn=dFdx(h)*u+dFdy(h)*v;
      return normalize(A-sign(det)*dn/max(1.e-10,abs(det)));
    }
    float filtered(vec2 p){
      float m=length(fwidth(p));
      return mix(N(p),.5,smoothstep(.27,1.45,m));
    }
    void main(){
      #if KIND==6
      vec4 mask=texture2D(canopy,vec2(.5+.5*st.x,st.y));
      float leafDistance=length(P-cameraPosition);
      // The broad crown is present at every altitude. Only add translucent
      // spray silhouettes near the observer. Retire complete sprays before
      // they are subpixel, using the texture mask rather than screen noise.
      float buds=smoothstep(.37,1.38,leafDistance)*(1.-smoothstep(9.,28.,leafDistance));
      if(mask.a*buds<.39)discard;
      #endif
      vec3 V=normalize(cameraPosition-P),L=solar;
      vec3 warm=mix(vec3(1.,.725,.42),vec3(1.,.521,.254),smoothstep(-.1,.1,L.x));
      vec3 sunTint=mix(vec3(1.,.878,.657),warm,gold);
      vec3 A=normalize(n); A*=dot(A,V)<0.?-1.:1.;
      vec2 slope=L.xz/max(.34,L.y);
      vec2 domain=P.xz-P.y*slope;
      float sunlight=sun(domain+vec2(sin(tm*.61)*.063,.0)+slope*1.24)*day;
      vec4 floorField=soilAt(P.xz);
      float above=max(0.,P.y-(floorField.r*3.6-1.15));
      float contact=floorField.g*exp(-above*3.);
      // Trunks block direct sunlight with a soft penumbra on nearby plants.
      vec2 rayStep=slope*.38;
      float block=max(soilAt(P.xz+rayStep).a,max(soilAt(P.xz+rayStep*2.).a,soilAt(P.xz+rayStep*3.).a));
      sunlight*=1.-.87*smoothstep(.01,.34,block);
      vec3 c=col;
      float ndl=clamp(dot(A,L),0.,1.);
      #if KIND==0
        vec2 q=P.xz*8.4;
        float moss=N(q*.21)*.54+N(q*.73)*.32+filtered(q*3.4)*.14;
        float dust=filtered(q.yx*8.2)*.64+filtered(q*33.)*.36;
        float path=1.-smoothstep(.1,.74,abs(P.x)+.48*(moss-.52));
        vec3 loam=mix(vec3(.146,.095,.055),vec3(.414,.323,.193),dust);
        c=mix(loam,c*(.38+1.16*dust),smoothstep(.19,.65,moss-.41*path));
        c*=.67+.61*moss;
        A=emboss(A,.0055*dust+.023*moss);
        ndl=max(0.,dot(A,L));
        c*=1.-.67*exp(-43.*length(P.xz-vec2(.39,-15.30)));
      #elif KIND==7
        vec2 q=vec2(P.x-.36*P.z,P.z+.63*P.y)*28.;
        float strata=N(q*.44)+.45*filtered(q*3.)+.26*filtered(q*14.);
        float bed=filtered(q*.23+P.y*33.+.39*strata);
        float grain=filtered(q*7.7);
        float moss=smoothstep(.52,.95,.61*bed+.37*strata+.21*grain+.14*A.y)*smoothstep(-.127,-.021,P.y);
        float wet=1.-smoothstep(-.15,-.079,P.y-.012*strata);
        A=emboss(A,.0019*strata+.004*bed+.00048*grain);
        ndl=max(0.,dot(A,L));
        c=mix(c*(.37+.46*strata+.39*grain),vec3(.225,.337,.115)*(.47+.81*grain),moss);
        c*=1.-.43*wet;
        c+=vec3(.23,.33,.36)*wet*pow(1.-abs(dot(A,V)),3.);
      #elif KIND==8
        float band=sin(113.*st.x+3.*N(st*18.))+.41*sin(st.x*186.);
        float striae=filtered(st*vec2(37.,173.));
        ndl=.23+.71*abs(dot(A,L));
        c*=.944+.05*band+.16*striae;
      #elif KIND==1
        vec2 q=st*vec2(12.8,3.1);
        q.x+=2.2*N(q.yx*.29)+.68*N(q*.85)+.35*filtered(q*3.);
        q.y+=.51*N(q.xy*1.31);
        float ridge=abs(N(q)-.421)+.31*abs(filtered(q*3.2)-.42)+.21*filtered(q*8.);
        float fissure=smoothstep(.114,.28,ridge);
        float scratch=filtered(q*vec2(8.,2.))*.55+filtered(q*vec2(23.,8.))*.45;
        float stain=N(P.xz*4.+P.y*.94)+.34*filtered(q*2.)-.19*above;
        float moss=smoothstep(.59,.82,stain);
        float crust=smoothstep(.74,.85,N(st*17.)+.24*scratch)*smoothstep(.55,.76,stain);
        c=mix(c,vec3(.215,.307,.103),moss);
        c=mix(c,vec3(.478,.539,.396),crust*.58);
        c*=.29+.72*ridge+.73*scratch;
        c*=.36+.64*fissure;
        vec2 grainAxis=st*vec2(238.,104.);
        float pores=filtered(grainAxis+2.2*scratch);
        float scars=smoothstep(.448,.76,pores*.58+.46*scratch);
        float relief=.013*ridge+.0055*fissure+.0023*scratch+.00163*scars;
        c*=.68+.38*pores+.31*scars;
        float islands=smoothstep(.47,.82,filtered(st*112.)*.59+scratch*.45+.18*stain);
        c=mix(c,vec3(.417,.542,.182),moss*islands*.82);
        A=emboss(A,relief);
        ndl=max(0.,dot(A,L));
      #elif KIND==2 || KIND==3 || KIND==6
        ndl=.16+.84*abs(dot(A,L));
        float u=abs(st.x);
        float veins=st.y*12.-u*1.27-.31*u*u;
        float lightVein=(1.-smoothstep(.01,.083,abs(fract(veins)-.5)))*(1.-smoothstep(.24,.96,fwidth(veins)));
        float midrib=exp(-51.*u);
        float chlorophyll=filtered(st*vec2(32.,43.));
        float through=max(0.,dot(-A,L));
        c*=.882+.18*chlorophyll+.21*midrib+.092*lightVein+.12*pow(min(1.,u),5.);
        c+=vec3(.179,.119,.016)*through*sunlight*max(0.,1.-midrib);
        #if KIND==3
          if(st.x<0.||all(lessThan(abs(P.xz-vec2(.51,1.16)),vec2(.56)))){
            c=mix(c,vec3(.869,.764,.328),.211*midrib+.136*lightVein);
          }
        #endif
        #if KIND==6
        c*=mask.rgb*1.2;
        c=mix(c,vec3(.238,.317,.116)*(.81+.22*ndl),smoothstep(8.,18.,leafDistance)*.43);
        #endif
      #endif
      c*=vec3(.275,.353,.396)+vec3(.244,.23,.195)*max(.0,A.y)+1.18*sunTint*sunlight*(.32+.82*ndl);
      #if KIND==0 || KIND==2 || KIND==3
        c*=1.-.71*contact;
      #elif KIND==1
        // Skylight from the open side of the creek grazes ridges, even
        // when the opposite slope screens the trunk from the direct sun.
        float side=max(0.,dot(A,vec3(-.86,.46,.22)));
        c+=day*(.41*side+.112)*col*(.41+.74*fissure)*(.71+.61*scars);
        c*=.84+.39*side;
        if(P.z< -6.1&&P.z> -6.66&&P.x>.41&&P.x<1.46){
          vec2 d=(P.xy-vec2(.946,.817))*vec2(5.8,9.3);
          vec2 e=(P.xy-vec2(.761,1.45))*vec2(9.,10.);
          c*=1.-.55*exp(-min(dot(d,d),dot(e,e)));
        }
      #elif KIND==8
        c+=col*(.14+.22*max(0.,A.y));
      #endif
      #if KIND==3
        c+=col*.184;
        if(length(P.xz-vec2(.51,1.16))<.38&&P.y>.76&&col.r>col.g){
          float rib=exp(-4.*abs(st.x))+.61*filtered(st*vec2(41.,9.));
          c+=col*vec3(.35,.201,.153)*(.47+rib);
        }
        c+=sunTint*.17*day*pow(max(0.,dot(reflect(-V,A),L)),29.);
        if(P.z< -15.11 && P.z> -15.48 && P.y<.16 && P.x>.23 && P.x<.56) {
          float seam=sin(st.x*88.+.64*N(P.xy*180.));
          c*=.63+.071*seam+.34*N(P.xy*242.);
        }
      #elif KIND==4
        float z=P.z;
        float center=-2.42+.42*sin(z*.73+1.2)+.34*cos(z*.23);
        float bend=.3066*cos(z*.73+1.2)-.0782*sin(z*.23);
        vec2 p=vec2(P.x-center,z);
        float depth=max(0.,P.y-floorField.r*3.6+1.15);
        float w=floorField.b;
        float eddy=N(p*vec2(4.1,3.1)+vec2(0.,tm*1.56));
        vec2 run=p+vec2(0.,tm*.62)+.12*eddy+vec2(.15*w,0.);
        vec2 slopeW=vec2(.147,.094)*cos(dot(p,vec2(19.,28.))+5.3*tm+eddy*3.);
        slopeW+=vec2(-.063,.119)*cos(dot(p,vec2(-14.,31.))+6.1*tm+2.5*eddy);
        slopeW+=vec2(filtered(run*vec2(52.,37.)),filtered(run.yx*vec2(35.,78.)))-.5;
        slopeW*=.41+.51*w;
        A=normalize(vec3(-slopeW.x,1.,-slopeW.y+slopeW.x*bend));
        float F=.021+.979*pow(1.-max(.0,dot(A,V)),5.);
        vec3 R=reflect(-V,A);
        vec2 bed=P.xz+refract(-V,A,.749).xz*min(.41,depth);
        float grit=filtered(bed*61.)+.46*filtered(bed.yx*113.);
        float gravel=smoothstep(.13,.41,abs(filtered(bed*21.)-.47)+.19*grit);
        vec3 bedColor=mix(vec3(.105,.111,.099),vec3(.38,.307,.226),gravel)*(.47+.75*grit);
        vec3 transmission=exp(-depth*vec3(7.8,4.7,3.9));
        vec3 creek=mix(vec3(.024,.145,.141),bedColor,transmission);
        float bank=soilAt(P.xz+R.xz*.84).r*3.6-1.15-P.y;
        float gleam=smoothstep(.12,.91,R.y-bank)*(.22+.78*N((P.xz+R.xz*3.8)*1.44));
        c=mix(creek*(.74+.48*sunlight),vec3(.07,.127,.104),.14+.86*F);
        c+=sunTint*sunlight*1.36*pow(max(0.,dot(L,R)),92.);
        float foam=smoothstep(.57,.84,filtered(run*42.)*.72+eddy*.44);
        c=mix(c,vec3(.749,.839,.765),foam*min(1.,w+.13*exp(-depth*28.)));
      #elif KIND==5
        c=vec3(.16,.36,.21)+vec3(.79,.94,1.)*(pow(1.-abs(dot(A,V)),2.)+.86*smoothstep(.49,.81,A.y)+pow(max(0.,dot(A,L)),6.)+.94*smoothstep(.48,.81,-A.y));
      #endif
      vec3 moonlit=c*vec3(.18,.326,.58)+vec3(.007,.022,.046)*max(.0,A.y);
      moonlit+=vec3(.049,.077,.107)*max(.0,dot(A,lunar))*smoothstep(.0,.24,lunar.y);
      #if KIND==3
        // Keep the studied specimen legible in the cool ambient fill.
        moonlit+=col*vec3(.176,.15,.16)*exp(-.31*length(P-cameraPosition));
      #endif
      c=mix(moonlit,c*mix(vec3(1.),vec3(1.18,.858,.788),gold),day);
      #if KIND==4
        // The sky already accounts for dusk and night. Only blend through
        // openings in the canopy, after the river bed receives local light.
        vec3 reflected=worldReflection(normalize(vec3(R.x,max(.012,R.y),R.z)));
        c+=reflected*gleam*(.14+.86*F)*(1.-foam);
      #endif
      float d=length(P-cameraPosition),fr=pow(max(.0,dot(L,-V)),4.);
      float rays=.39+.61*sun(domain*.63+slope*1.3);
      vec3 haze=mix(mix(vec3(.29,.47,.468),warm,gold*.65),sunTint,clamp(fr*1.2,0.,1.));
      haze=mix(vec3(.045,.098,.173),haze,day);
      // Skylight diffuses below the canopy only. An aerial view of the
      // same trees should see the daylight on the crowns, not a fog disc.
      float layer=1.-smoothstep(2.,16.,max(P.y,cameraPosition.y));
      layer*=1.-smoothstep(16.,62.,length(P.xz+vec2(0.,10.)));
      float tau=min(1.31,d*(.032+fr*.039*rays))*layer+d*.000132;
      c=mix(c,haze,1.-exp(-tau));
      c+=sunTint*day*fr*rays*.14*smoothstep(.0,7.,d)*layer;
      // Closed-form integration of thin shafts through mist, at three
      // different depths along the stream. The beam cores fade near the eye.
      float shaft=0.;
      for(int i=0;i<3;i++){
        float z=3.3+float(i)*5.6;
        vec3 B=cameraPosition-V*z;
        vec2 shadow=B.xz-B.y*slope+slope*1.24;
        float hole=smoothstep(.49,.72,N(shadow*.71)*.67+N(shadow*2.26)*.33);
        shaft+=smoothstep(z-.78,z+1.24,d)*.047*hole;
      }
      c+=sunTint*day*shaft*(.48+.52*max(.0,V.z))*layer;
      c=c/(1.+max(c-.78,vec3(0.))*.87);
      c=pow(max(c,vec3(0.)),vec3(.917));
      gl_FragColor=vec4(c,1.);
    }`;for(let U=0;U<oe.length;U++){let ie=oe[U],xe=new s.BufferGeometry;xe.setAttribute("position",new s.BufferAttribute(ie.pos.subarray(0,3*ie.count),3)),xe.setAttribute("tint",new s.BufferAttribute(ie.rgb.subarray(0,3*ie.count),3)),xe.setAttribute("uv",new s.BufferAttribute(ie.uv.subarray(0,2*ie.count),2)),xe.setIndex(new s.BufferAttribute(ie.ix.subarray(0,ie.indices),1)),await r(xe),ie.grow&&xe.setAttribute("growth",new s.BufferAttribute(ie.grow.subarray(0,ie.count),1));let Te=new s.ShaderMaterial({side:s.DoubleSide,uniforms:ue,vertexShader:Ue,fragmentShader:Ce,defines:{KIND:U}}),Pe=new s.Mesh(xe,Te);Pe.userData.kind=U,c.add(Pe),ie.pos=ie.rgb=ie.uv=ie.ix=ie.grow=null}for(let U=0;U<479;U++)te.push([u(x(-5,5),x(.16,4.8),x(-21,3)),x(.035,.18),p()]);let Ee=new s.BufferGeometry;Ee.setAttribute("position",new s.Float32BufferAttribute(te.flatMap(([U])=>U.toArray()),3)),Ee.setAttribute("size",new s.Float32BufferAttribute(te.map(U=>U[1]),1)),Ee.setAttribute("seed",new s.Float32BufferAttribute(te.map(U=>U[2]),1)),c.add(new s.Points(Ee,new s.ShaderMaterial({blending:s.AdditiveBlending,depthWrite:!1,transparent:!0,uniforms:ue,vertexShader:`attribute float size,seed;varying float power;uniform float tm,px,rise,sprout,flight;uniform vec2 baseY;
      void main(){
        vec3 p=position;
        if(size>.9)p.y=mix(baseY.x,p.y,rise);else if(size>.3)p.y=mix(baseY.y,p.y,sprout);
        float a=seed*57.+tm*.72;
        if(size<.3)p+=vec3(.18*cos(a),.15*sin(a*1.27),.11*cos(a*1.36));
        vec4 q=modelViewMatrix*vec4(p,1.);
        float pulse=pow(.5+.5*sin(a*(1.81+1.96*seed)+sin(1.1*a)),2.);
        float insect=mix(.036,1.19,flight)*(.10+.90*pulse)*(1.-smoothstep(7.,18.,-q.z));
        power=(size>.3?.24+.08*sin(a*1.7):insect)*smoothstep(.1,.4,-q.z);
        gl_Position=projectionMatrix*q;gl_PointSize=clamp(size*px/max(.1,-q.z),1.,350.);
      }`,fragmentShader:`varying float power;uniform float flight;
      void main(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q); gl_FragColor=vec4(1.-.17*flight,.83+.17*flight,.36,power*(.47*exp(-d*5.)+1.98*exp(-d*102.)));}`})));let ye=[[0,-.24,1.31,4.4,.34,.88,1.14],[.07,0,1.1,3.42,.46,.91,1.18],[.16,-.1,1.27,2.81,.46,1.19,1.16],[.23,-.21,1.33,1.64,-.11,1.52,-1.57],[.34,.015,1.45,-.72,-1,2.11,-4.04],[.435,.26,1.33,-3,.33,1.57,-5.7],[.52,.135,1.32,-5.12,1,1.22,-6.81],[.61,-.09,1.32,-7.24,.58,1.61,-11],[.72,0,1.56,-9.9,1.89,2.36,-16.73],[.825,.14,1.13,-12.28,.56,.91,-15.25],[.93,.04,.58,-13.89,.44,.23,-15.33],[1,.11,.38,-14.57,.43,.215,-15.35]],qe=U=>new s.CatmullRomCurve3(ye.map(ie=>u(...ie.slice(U,U+3))),!1,"catmullrom",.46),it=qe(1),Xe=qe(4),ot=u(),Rt=-1;function Ot(U,ie=0,xe=0,Te=null){if(e.getDrawingBufferSize(h),Rt=U,l.aspect=h.x/Math.max(1,h.y),l.fov=Te?.fov??52+Math.max(0,1.25-l.aspect)*30,Te)l.position.copy(Te.position),l.quaternion.copy(Te.quaternion);else{let Pe=0;for(;Pe<ye.length-2&&U>ye[Pe+1][0];)Pe++;let Ie=(Pe+y((U-ye[Pe][0])/(ye[Pe+1][0]-ye[Pe][0])))/(ye.length-1);it.getPoint(Ie,l.position),l.lookAt(Xe.getPoint(Ie,ot)),l.rotation.reorder("YXZ"),l.rotation.y-=ie,l.rotation.x+=xe}l.near=.018+.32*S((l.position.y-6)/57),l.updateProjectionMatrix(),l.updateMatrixWorld(),ue.rise.value=.72+.28*S(U/.13),ue.sprout.value=.43+.57*S((U-.841)/.135);for(let Pe=0;Pe<ce.length;Pe++){let Ie=ce[Pe];ot.copy(ne[Pe]),Pe<2&&(ot.y=M(ue.baseY.value.x,ot.y,ue.rise.value)),Pe===5&&(ot.y=M(ue.baseY.value.y,ot.y,ue.sprout.value)),ot.project(l),Ie.x=.5*ot.x+.5,Ie.y=.5-.5*ot.y,Ie.visible=U>=ve[Pe][0]&&U<=ve[Pe][1]&&Math.abs(ot.z)<1&&Math.abs(ot.x)<.91&&Math.abs(ot.y)<.91}return l}function Yn(U,ie,xe=0,Te=0,Pe=9,Ie=null){let Ve=ue.solar.value.y;ue.day.value=S((Ve+.23)/.45),ue.gold.value=1-S(Math.abs(Ve)/.53),ue.flight.value=(1-S((Ve+.04)/.35))*(.64+.36*ue.gold.value),Ie&&ie===Rt&&Ie.fov===l.fov&&l.position.distanceToSquared(Ie.position)<1e-15&&1-Math.abs(l.quaternion.dot(Ie.quaternion))<1e-14&&h.x===e.domElement.width&&h.y===e.domElement.height||Ot(ie,xe,Te,Ie),ue.tm.value=U,ue.px.value=h.y,t.place(l.position,.001,"forest");for(let st of c.children)st.userData.kind===6&&(st.visible=l.position.y<st.geometry.boundingBox.max.y+28);e.render(c,l)}return await o(e,c,l,[V,Le]),{draw:Yn,frame:Ot,markers:ce,cam:l,surface:J,collide:ae,dispose(){V.dispose(),Le.dispose();for(let U of c.children)U.geometry.dispose(),U.material.dispose();c.clear()}}}async function $0(s,e,t){let{pause:n,normals:i,prepare:r}=Pd(s),o=(...E)=>new s.Vector3(...E),a=new s.Scene,c=new s.PerspectiveCamera(51,2,.35,42e3),l=new s.Vector2,h=E=>Math.max(0,Math.min(1,E)),u=(E,B,X)=>E+(B-E)*X,d=E=>h(E)**2*(3-2*h(E)),f=(E,B,X)=>d((X-E)/(B-E)),{sin:m,cos:v,sqrt:g,hypot:p,exp:x,abs:_}=Math,{bed:y,rnd:M,texels:S}=U0(),b=new s.DataTexture(S,256,256,s.RGBAFormat);b.magFilter=s.LinearFilter,b.minFilter=s.LinearMipmapLinearFilter,b.wrapS=b.wrapT=s.RepeatWrapping,b.generateMipmaps=!0,b.needsUpdate=!0;let T=720,w=950,A=new s.BufferGeometry,C=new Float32Array((T+1)*(w+1)*3),D=new Float32Array((T+1)*(w+1)*2),N=new Uint32Array(T*w*6),W=0;function k(E){let B=_(E);return Math.sign(E)*(B*1.68+Math.max(B-228,0)**2*.026)}for(let E=0;E<=w;E++)for(let B=0;B<=T;B++){!B&&(E&3)===0&&await n();let X=k(B-T/2),H=305-2.14*E,F=y(X,H),re=B+(T+1)*E;if(C[3*re]=X,C[3*re+1]=F,C[3*re+2]=H,D[re*2]=F,D[re*2+1]=0,B&&E){let te=re-T-2;if(Math.max(F,D[te*2],D[te*2+2],D[re*2-2])<-1.7)continue;N[W++]=te,N[W++]=te+1,N[W++]=re,N[W++]=te,N[W++]=re,N[W++]=re-1}}let J=[1,3,8];for(let E=9;E<w-9;E++)for(let B=9;B<T-9;B++){B===9&&(E&31)===0&&await n();let X=0,H=B+(T+1)*E;for(let F of J){let re=2*F,te=re*(T+1),Q=H*2,le=D[Q+re]+D[Q-re]+D[Q+te]+D[Q-te]-4*D[Q];X+=h(le/(re*5))*(F===1?.43:.285)}D[H*2+1]=X}A.setAttribute("position",new s.BufferAttribute(C,3)),A.setAttribute("bath",new s.BufferAttribute(D,2)),A.setIndex(new s.BufferAttribute(N.slice(0,W),1)),await i(A);let ae={tex:{value:b},day:{value:1},L:{value:t.sun},lunar:{value:t.moon},emerge:{value:1},cliff:{value:null},moss:{value:null}},Y=new Uint8Array((T+1)*(w+1)*4);for(let E=0;E<=w;E++)for(let B=0;B<=T;B++){!B&&(E&31)===0&&await n();let X=B+(T+1)*E,H=Math.round(128*Math.max(0,Math.min(511,202-D[2*X])));if(Y[4*X]=H>>>8,Y[4*X+1]=H&255,B&&B<T&&E&&E<w){let F=(D[2*(X+1)]-D[2*(X-1)])/(C[3*X+3]-C[3*X-3]),re=(D[2*(X-T-1)]-D[2*(X+T+1)])/4.28;Y[4*X+2]=Math.round(h(.5+.42*F)*255),Y[4*X+3]=Math.round(h(.5+.42*re)*255)}}let G=new s.DataTexture(Y,T+1,w+1,s.RGBAFormat);G.magFilter=s.LinearFilter,G.minFilter=s.LinearFilter,G.needsUpdate=!0;let ce=[],ne=[],ve=new Uint8Array(512*1536),ue=new Uint16Array(ve.length);function oe(E,B,X,H,F,re){let te=y(E,B);if(te<-2.25||te>1.35)return;let Q=Math.min(3.7,F)+Math.max(-.11,te)*.82,le=Math.min(-.5,te-.37),K=new s.Matrix4().makeRotationY(re);K.scale(o(X,.5*(Q-le),X*H)).setPosition(E,(Q+le)*.5,B),ce.push(K);let ge=E+256,Le=B+1320,Se=2.3*X+2,be=v(re),Oe=m(re);for(let V=Math.max(0,Math.floor(Le-Se));V<=Math.min(1535,Le+Se);V++)for(let Ae=Math.max(0,Math.floor(ge-Se));Ae<=Math.min(511,ge+Se);Ae++){let Ue=Ae+.5-ge,Ce=V+.5-Le,Ee=p(Ue*be-Ce*Oe,(Ce*be+Ue*Oe)/H)-X*.77,ye=f(1.18+.92*X,-.29*X,Ee),qe=V*512+Ae;ve[qe]=Math.max(ve[qe],Math.round(255*ye));let it=Math.max(0,p(Ue,Ce)-.82)/X;if(it<1.56){let Xe=.5*(Q+le)+.74*(Q-le)*g(1-(it/1.56)**2);ue[qe]=Math.max(ue[qe],Math.ceil(100*Xe))}}}for(let E=0;E<3700&&ne.length<104;E++){(E&255)===0&&await n();let B=440*M()-220,X=147-1387*M(),H=y(B,X);if(H<-1.34||H>.43||ne.some(Q=>p(Q[0]-B,Q[1]-X)<21)||p(B-63,X+1e3)<160||p(B,X)<24)continue;ne.push([B,X]);let F=M()*Math.PI,re=1.2+2.53*M(),te=5+Math.floor(9*M());for(let Q=0;Q<te;Q++){let le=Q?re*(.58+2.43*M()):0,K=F+3.883*Q,ge=Q?re*(.21+.49*M()):re;oe(B+le*v(K),X+le*m(K),ge,.55+.43*M(),ge*(.49+.68*M()),F+.66*M())}}for(let E=45;E<752;E+=2){(E&31)===15&&await n();for(let B=222;B<=498;B+=2){let X=2*(E*(T+1)+B);if(_(D[X])>1.2||M()>.13)continue;let H=C[3*X/2],F=C[3*X/2+2];if(p(H,F)<21||p(H-63,F+1e3)<113)continue;let re=(D[X+2]-D[X-2])/3.36,te=(D[X-2*(T+1)]-D[X+2*(T+1)])/4.28,Q=Math.atan2(re,-te),le=.41+1.07*M();for(let K=0;K<4;K++){let ge=(K-1.5)*(1.35+M()),Le=le*(.38+.62*M());oe(H+ge*v(Q)+M()-.5,F+ge*m(Q)+M()-.5,Le,.45+.53*M(),Le*(.37+.61*M()),-Q+M()*.49)}}}let me=new s.DataTexture(ve,512,1536,s.RedFormat);me.magFilter=s.LinearFilter,me.minFilter=s.LinearMipmapLinearFilter,me.generateMipmaps=!0,me.needsUpdate=!0;function q(E,B){let X=_(E),H=Math.min(T-1.001,Math.max(.001,T/2+Math.sign(E)*(X<383.04?X/1.68:228+(g(2.8224+.104*(X-383.04))-1.68)/.052))),F=Math.min(w-1.001,Math.max(.001,(305-B)/2.14)),re=Math.floor(H),te=Math.floor(F),Q=3*(te*(T+1)+re),le=3*(T+1),K=h((E-C[Q])/(C[Q+3]-C[Q])),ge=F-te,Le=C[Q+1]*(1-Math.max(K,ge))+C[Q+le+4]*Math.min(K,ge)+C[Q+(K>ge?3:le)+1]*_(K-ge),Se=0;if(E>-255&&E<255&&B>-1319&&B<215){let be=E+255.5,Oe=B+1319.5,V=Math.floor(be),Ae=Math.floor(Oe),Ue=Ae*512+V;Se=u(u(ue[Ue],ue[Ue+1],be-V),u(ue[Ue+512],ue[Ue+513],be-V),Oe-Ae)*.01}return Math.max(.21,Le,Se)}let Z=`
    uniform float day;
    uniform vec3 L,lunar;
    uniform sampler2D tex;
    float sat(float x){return clamp(x,0.,1.);}
    vec4 N(vec2 x){return texture2D(tex,(x+.5)/256.);}
    float fb(vec2 p){
      return .49*N(p).x+.26*N(p*2.39).y+.16*N(p*5.83).z+.09*N(p*14.1).w;
    }
  `,we=new s.ShaderMaterial({uniforms:ae,vertexShader:`attribute vec2 bath; varying float shade; varying vec3 P,A;
      uniform float emerge;
      void main(){
        P=position;shade=bath.y;A=normal;
        P.y=mix(-2.,P.y,emerge);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
      }`,fragmentShader:Z+`
    varying float shade;varying vec3 P,A;
    uniform sampler2D cliff,moss;
    void main(){
      if(cameraPosition.y<0. && P.y<0.)discard;
      vec2 p=P.xz;vec3 a=normalize(A);
      // Strata, vertical basalt joints and bryophytes, using the same
      // source scans as the fjord. Steep faces use vertical projection.
      vec2 strata=vec2(P.x+.67*P.z+.4*P.y,.24*P.y+.015*P.x);
      float g=fb(p*.3),ridge=fb(strata*vec2(.23,.52));
      vec3 weight=pow(abs(a),vec3(4.));weight/=max(.001,dot(weight,vec3(1.)));
      vec3 uv=P*.043;
      vec3 scan=weight.x*texture2D(cliff,uv.zy).rgb+weight.y*texture2D(cliff,uv.xz).rgb+weight.z*texture2D(cliff,uv.xy).rgb;
      float waterRun=fb(strata*vec2(.32,.05)+g*.22);
      float seam=abs(sin(1.79*P.y+.149*P.z+.38*P.x+5.7*ridge+g));
      float shelf=smoothstep(.03,.26,seam);
      vec3 basalt=mix(vec3(.185,.188,.201),vec3(.455,.378,.319),smoothstep(.17,.8,ridge));
      basalt*=mix(.74+.31*waterRun+.17*shelf,1.,smoothstep(.49,.81,a.y));
      basalt*=.39+1.4*scan+.34*(N(strata*.26).g-.5);
      float scrub=smoothstep(.49,.91,a.y+.57*(fb(p*.52)-.48))*smoothstep(.45,2.1,P.y+.66*(fb(p)-.5));
      vec3 turf=texture2D(moss,.067*p).rgb;
      vec3 col=mix(basalt,vec3(.287,.352,.166)*(.33+1.62*turf),scrub);
      col*=.49+.54*g+.26*N(p*2.).g+.36*ridge;
      float beach=exp(-max(P.y-.12*g,0.)*1.39)*smoothstep(.29,.89,a.y);
      col=mix(col,vec3(.659,.628,.477)*(.68+.58*g),beach);
      col*=.73+.27*smoothstep(.055,.53,P.y+.26*(g-.5));
      col*=vec3(.50,.58,.69)+max(.0,dot(a,L))*vec3(.935,.838,.698);
      col*=mix(vec3(.174,.26,.394),vec3(1.),day);
      col+=vec3(.048,.072,.109)*(1.-day)*max(0.,dot(a,lunar))*smoothstep(.0,.22,lunar.y);
      gl_FragColor=vec4(col*(1.-.40*shade),1.);
    }`});a.add(new s.Mesh(A,we));let Fe=new s.InstancedMesh(new s.IcosahedronGeometry(1,1),new s.ShaderMaterial({uniforms:ae,vertexShader:`uniform sampler2D tex;uniform float emerge;varying vec3 P;varying float lithology;
      void main(){
        vec2 centre=instanceMatrix[3].xz;
        vec4 r=textureLod(tex,(centre+position.xz*8.+position.y*4.)/256.,0.);
        lithology=textureLod(tex,centre/256.,0.).b;
        vec3 rock=position*(.81+.36*r.xyz);
        rock.y+=rock.x*.136-rock.z*.081;
        rock.x+=rock.y*(lithology-.5)*.54;
        P=(instanceMatrix*vec4(rock,1.)).xyz;
        P.y=mix(-2.,P.y,emerge);gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
      }`,fragmentShader:Z+`
      varying vec3 P;varying float lithology;
      void main(){
        vec3 normal=normalize(cross(dFdx(P),dFdy(P)));
        if(cameraPosition.y<0.&&P.y<0.)discard;
        vec3 v=normalize((cameraPosition-vec3(23.937,0.,36.5))*1000.-P);
        vec2 q=vec2(P.x+.64*P.z,P.y-.22*P.x+.067*P.z);
        float fracture=fb(q*vec2(.83,2.63));
        float salt=N(6.7*q).b;
        float wet=1.-smoothstep(.08,.57,P.y-.23*(salt-.5));
        vec3 base=mix(vec3(.138,.146,.129),vec3(.45,.419,.318),lithology);
        base*=.56+.78*fracture+.19*salt;
        base=mix(base,vec3(.4,.478,.213),.53*smoothstep(.81,1.22,normal.y+.37*fracture)*(1.-wet));
        vec3 rgb=base*(vec3(.48,.57,.68)+max(0.,dot(normal,L))*vec3(.92,.85,.76));
        rgb*=1.-.48*wet;
        rgb+=vec3(.51,.568,.61)*wet*pow(max(0.,dot(normal,normalize(v+L))),31.);
        rgb+=vec3(.73,.796,.74)*exp(-15.*abs(P.y))*(.23+.31*salt);
        rgb*=mix(vec3(.165,.251,.39),vec3(1.),day);
        gl_FragColor=vec4(rgb,1.);
      }`}),ce.length);ce.forEach((E,B)=>Fe.setMatrixAt(B,E)),Fe.computeBoundingSphere(),a.add(Fe);let Ne=["two","four","eight","sixtyfour"],He=[o(0,0,0),o(26,0,-248),o(-32,0,-538),o(63,0,-1e3)],We=Ne.map(E=>({id:E,x:.5,y:.5,visible:!1})),L=[[0,.203],[.19,.42],[.41,.661],[.625,1.05]],_e=[[0,-46,33,141,10,0,29],[.1,-19,49,79,0,0,0],[.215,18,83,-22,46,0,-144],[.34,54,109,-161,26,0,-248],[.425,29,89,-277,-24,0,-417],[.56,-34,97,-428,-32,0,-538],[.677,-84,183,-586,10,0,-857],[.76,-50,284,-692,58,0,-959],[.89,31,465,-912,63,0,-1e3],[1,84,524,-993,61,0,-1007]],Me=E=>new s.CatmullRomCurve3(_e.map(B=>o(...B.slice(E,E+3))),!1,"catmullrom",.438),$=Me(1),ee=Me(4),de=o();function fe(E,B=0,X=0,H=null){if(e.getDrawingBufferSize(l),c.aspect=l.x/Math.max(1,l.y),c.fov=H?.fov??51+Math.max(0,1.18-c.aspect)*58,c.near=H?.position.y<14?.055:.35,c.updateProjectionMatrix(),H)c.position.copy(H.position),c.quaternion.copy(H.quaternion);else{let F=0;for(;F<_e.length-2&&E>_e[F+1][0];)F++;let re=(F+h((E-_e[F][0])/(_e[F+1][0]-_e[F][0])))/(_e.length-1);$.getPoint(re,c.position),ee.getPoint(re,de),de.sub(c.position);let te=Math.atan2(de.x,-de.z),Q=Math.atan2(de.y,p(de.x,de.z));c.rotation.set(Q+X,-te*(1-f(.76,1,E))-B,0,"YXZ")}c.updateMatrixWorld();for(let F=0;F<We.length;F++)de.copy(He[F]).project(c),We[F].x=de.x*.5+.5,We[F].y=.5-de.y*.5,We[F].visible=E>=L[F][0]&&E<L[F][1]&&Math.abs(de.z)<1&&Math.abs(de.x)<.91&&Math.abs(de.y)<.91;return c}let pe=new s.Group;pe.name="环礁 · 火山岩脊与滨礁",pe.position.set(...ci.lagoon),pe.scale.setScalar(.001),pe.add(...a.children),a.add(pe);let Re=!1;function De(E,B,X,H=t.uniforms.airEye.value){Re||(E.add(pe),B.seafloor.value=G,B.contact.value=me,B.tex.value=b,B.shelfVisibility.value=1,ae.cliff.value=B.cliff.value,ae.moss.value=B.moss.value,Re=!0),ae.day.value=f(-.215,.055,ae.L.value.y);let F=p(H.x-23.937,H.y,H.z-35.8);pe.visible=F<26,ae.emerge.value=f(26,19,F)}function I(E,B,X=0,H=0,F=12,re=null){return fe(B,X,H,re)}return await r(e,a,c,[b,G,me]),{draw:I,frame:fe,attach:De,markers:We,cam:c,surface:q,dispose(){pe.removeFromParent();for(let E of pe.children)E.geometry.dispose(),E.material.dispose();b.dispose(),G.dispose(),me.dispose(),Fe.dispose(),pe.clear()}}}var Ri={stem:["茎","Stalk",.07,"只看茎秆上的一点，想想这个点附近能读到哪些函数。","设 ℱ 是空间 X 上的层。把点 x 的所有开邻域 U 上的截面取来，若两截面限制到某个更小的共同邻域后相等，就视为同一个元素。所得集合称为 ℱ 在 x 处的茎，记作 ℱₓ。","在仿射概型 X = Spec A 上，素理想 𝔭 对应点的结构层茎是局部环 A<sub>𝔭</sub>。分母可以取任何不在 𝔭 中的元素。"],bud:["芽","Germ",.16,"这颗芽对应茎里的一个元素。","若 x ∈ U 且 s ∈ ℱ(U)，则 (U, s) 在上述局部相等关系下的等价类 sₓ 称为 s 在 x 处的芽。判断两个芽是否相等，要看它们能否在某个共同邻域上一致。","在仿射直线原点，t 与 0 的函数值都是 0，但它们的芽不同。局部环 k[t]₍ₜ₎ 中的 t 仍然非零。"],branch:["局部分支","Local branches",.34,"树杈的两条枝在同一处分开。","看平面曲线 xy = 0。它由直线 x = 0 与 y = 0 组成，两条直线交于原点。原点附近有两条分支。","两条分支的并是可约曲线。按本图采用的约定，整条曲线不称为不可约代数簇。"],bark:["结构层","Structure sheaf",.52,"想象把一整片树皮分为局部重叠的小块。","结构层 𝒪<sub>X</sub> 给每个开集 U 指定函数环 𝒪<sub>X</sub>(U)，还给出从大开集到小开集的限制映射。各块上相容的局部函数，能唯一粘合为整体函数。","在 X = Spec A 中，基本开集 D(f) 由不包含 f 的素理想组成。其上的截面环是 A[1/f]。"],grove:["代数簇","Algebraic variety",.72,"枝叶聚成一簇，借这个字记住术语。","这里取代数闭域 k。仿射代数簇是仿射空间里非空、不可约的代数集，即由多项式的公共零点组成，且不能写成两个真闭子集之并。","抛物线 y = x² 的坐标环 k[x,y]/(y−x²) 同构于 k[x]，是整环，因此这条曲线不可约。"],seed:["概型","Scheme",.93,"一颗种子占据一个位置，内部却有更多结构。","仿射概型 Spec A 以交换环 A 的素理想为点，带有扎里斯基拓扑和结构层。概型是局部同构于仿射概型的局部环化空间。","Spec k 与 Spec(k[ε]/(ε²)) 的底空间都只有一个点。后者的函数环里有非零的 ε 满足 ε² = 0，这个非约化结构单看点集无法发现。"]};function Q0(s){let[e,t,n,i,r,o]=Ri[s];return`<small>${t}</small><h2>${e}</h2><p>${i}</p><p>${r}</p><p>${o}</p><button class="action" id="nextPlant">前往${Object.values(Ri)[(Object.keys(Ri).indexOf(s)+1)%6][0]}　→</button>`}var ts=(s,e,t)=>Math.max(e,Math.min(t,s)),Bc=(s,e,t)=>new z(s,e,t);function Wy(s,e,t,n,i,r){let o=matchMedia("(pointer:coarse)").matches,a=matchMedia("(prefers-reduced-motion: reduce)").matches,c=new Fc({antialias:!0,powerPreference:"high-performance",alpha:!1}),l=s("stage"),h=s("play"),u=c.domElement,d=s("timeline"),f=s("subtitle"),m=new Set;l.appendChild(u);let v=Nd(oi,h,n,()=>{q=!1,Ce()}),g=Ld(oi,c),p=Bd(oi,c),x=Od(oi),_=new Ut(52,1,.001,135),y=kd(oi,_),M={},S=new Set,b=new ze,T="",w=!1,A=!1,C=!1,D=!1,N="",W="",k=null,J=()=>T==="valley"&&!!M.valley,ae=document.createElement("div");ae.id="marks",h.append(ae);let Y=async P=>{let O=new Image;O.src=i[P],await O.decode();let he=new Dt(O);return he.needsUpdate=!0,he},G={};function ce(P,O){return G[P]??(G[P]=O().catch(he=>{throw delete G[P],he}))}function ne(P,O){return ce(P,async()=>{let he=await ue(),Be;return P==="valley"?(Be=await(await import(i.krossa)).default(oi)(c,i.iceAssets,O||(()=>{}),!O,g,he.ground),Be.rocks&&he.coast.placeBasalt?.value(Be.rocks)):Be=await(P==="lagoon"?$0:j0)(oi,c,g,he.surface),M[P]=Be})}function ve(P){G[P]||S.has(P)||(P==="world"?ue():ne(P)).catch(O=>{S.add(P),console.warn(P,O),e("近景载入失败，继续沿大地图飞行。")})}let ue=()=>ce("world",async()=>{let[P,O,he,Be,ke]=await Promise.all([r("altitude"),r("air"),Y("cliff"),Y("moss"),Y("shade")]),Ge=new Uint8Array(await new Response(new Blob([P]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),je=1921*1201;if(Ge.length!==2*je)throw Error("terrain data");let tt=new Int16Array(je);for(let ct=0;ct<je;ct++)tt[ct]=Ge[ct]+Ge[ct+je]*256+(ct%1921?tt[ct-1]:0);let Qe=new _i(new Uint8Array(O),64,64,64);return Qe.format=$r,Qe.magFilter=Ft,Qe.generateMipmaps=!0,Qe.minFilter=En,Qe.wrapS=Qe.wrapT=Qe.wrapR=Hi,Qe.needsUpdate=!0,M.world=J0(oi,c,{heights:tt,cliff:he,moss:Be,shade:ke,atmosphere:g,noise:Qe,files:i,get:r})}),oe="",me=!1,q=!0,Z=0,we=0,Fe=1,Ne=0,He=null,We=0,L=0,_e=0,Me=0,$=0,ee=o?94e4:224e4,de=o?408e3:648e3,fe=ee,pe=0,Re=0,De=0,I=0,E={keys:m},B=Id(s("music"),i),X=()=>Object.hasOwn(ss,oe),H=()=>ss[oe]+Z*Fe,F=()=>oe==="hall"&&M.world,re=()=>oe==="lagoon"||oe==="forest"||oe==="valley",te={two:["素域",1],four:["数域",3],eight:["函数域",7],sixtyfour:["有限域",5]},Q=8,le=-1,K=null,ge=0,Le=0,Se=s("hours"),be=performance.now();function Oe(){be=performance.now(),h.classList.contains("idle")&&h.classList.remove("idle")}for(let P of["pointerdown","pointermove","keydown","wheel","focusin"])addEventListener(P,Oe,{passive:!0});s("clock").onclick=()=>Se.hidden=!Se.hidden;function V(P){Q=+P,le=0,s("speed").value="0"}s("dial").oninput=P=>V(P.target.value/60),s("speed").onchange=P=>{le=+P.target.value,ge=0,K=null};for(let P of Se.querySelectorAll("[data-hr]"))P.onclick=()=>V(P.dataset.hr);function Ae(P){if(le<0&&!w&&!A&&!D){let Be=H(),ke=X()?zd(su(Be)):oe==="hall"?F().inside||F().upper?16.55:15.95+Z*.6:oe==="valley"?10.4+Z*4.1:oe==="forest"?8+Z*10.5:oe==="lagoon"||oe==="blue"?10.75+Z*3.3:6.83+Z*1.78;K!==null&&(ge=(K-ke+36)%24-12,K=null),Q=(ke+ge*(1-Zn((we-Le)/(oe==="moon"?8:13)))+24)%24}le>0&&!s("detail").open&&(Q=(Q+P*le/3600)%24),g.step(Q,we);let O=Math.round(Q*60)%1440,he=[Math.floor(O/60),O%60].map(Be=>String(Be).padStart(2,"0")).join(":");(s("clock").textContent!==he||!s("sunLabel").textContent)&&(s("clock").textContent=he,s("dial").value=O,s("sunLabel").textContent=Q<5.5||Q>18.5?"夜晚":Q<7?"晨曦":Q<16.8?"白昼":"黄昏"),E.hour=Q}function Ue(){let P=Math.min(devicePixelRatio,Math.sqrt(fe/(innerWidth*innerHeight))),O=Math.max(1,Math.round(innerWidth*P)),he=Math.max(1,Math.round(innerHeight*P));(u.width!==O||u.height!==he)&&c.setSize(O,he,!1)}Ue(),addEventListener("resize",Ue);function Ce(){q||h.classList.remove("idle");let P=w||A||D;s("stepper").hidden=!J(),s("stepper").textContent=A?"起飞":"徒步",s("pause").textContent=P?"回航":q?"暂停":Z>=1?"重播":"继续",s("free").hidden=!1,s("free").textContent=P?"返回航线":F()?F().upper?"返回露台":"沿旋梯上楼":"自由飞行",s("pad").hidden=!o||!P,f.hidden=!1,J()?f.textContent="近看 · 机位":F()?f.textContent=F().inside?"返回露台":"走进报告厅":T==="forest"?f.textContent=oe==="forest"?"林间词条":"进入林间":T==="lagoon"&&oe!=="blue"?f.textContent="域论海图":oe==="blue"?f.textContent="飞入环礁":N==="hall"?f.textContent="走近报告厅":N==="moon"?f.textContent="月夜 · 终章":N==="valley"?f.textContent="冰岛河谷":f.hidden=!0;for(let O of s("jumps").children)O.classList.toggle("here",O.dataset.go===(N||oe))}function Ee(P){k=null,C=!1,D=A=w=!1,M.valley?.resume(),Z=P,q=!1,L=_e=We=0,m.clear(),Ce()}function ye(P){oe==="forest"?Ee(P):X()&&Ee((67.3+is+12*P-ss[oe])/Fe)}function qe(P){q=!1,Ce(),n(Q0(P)),s("nextPlant").onclick=()=>{let O=Object.keys(Ri),he=O[(O.indexOf(P)+1)%O.length];s("detail").close(),ye(Ri[he][2])}}function it(){if(!re()||oe!==T||w||k||!M[oe].markers){ae.hidden=!0;return}ae.hidden=!1;for(let P of M[oe].markers){let O=s("f-"+P.id);O||(O=document.createElement("button"),O.id="f-"+P.id,O.textContent=(oe==="lagoon"?te:Ri)[P.id][0],O.onclick=()=>{oe==="lagoon"?(q=!1,Ce(),window.lesson(te[P.id][1])):qe(P.id)},ae.appendChild(O)),O.hidden=!P.visible,O.style.transform=`translate(${ts(P.x*innerWidth,18,innerWidth-112)}px,${ts(P.y*innerHeight,72,innerHeight-120)}px)`}}let Xe=_.position,ot=Bc(),Rt=Bc(),Ot=new Vt,Yn=Bc(),U=Bc(0,1,0);function ie(P,O){let he=P.position.distanceTo(O.position);return{pos:P.position.clone(),q:P.quaternion.clone(),fov:P.fov,age:0,duration:ts(.85+1.72*Math.log1p(he),1.1,9.6),dist:he}}function xe(P){if(!k)return;k.dist===void 0&&(k={...ie(k,_),dest:k.dest});let O=k;q&&!s("detail").open&&(O.age+=P);let he=ts(O.age/O.duration,0,1),Be=Zn(he),ke=Math.sin(Math.PI*Be);ot.copy(Xe).sub(O.pos),Xe.lerpVectors(O.pos,Xe,Be);let Ge=Math.min(Math.max(.46,5.35-Math.min(O.pos.y,Xe.y)),O.dist*.34),je=Ge*ke*Zn(O.dist/.11);Xe.y+=je,_.fov=O.fov+(_.fov-O.fov)*Be+ke*6,_.quaternion.slerp(O.q,1-Be),O.dist>.2&&(Rt.copy(ot),Rt.y+=Math.PI*Ge*Math.cos(Math.PI*Be),Rt.y=Math.min(.1*Rt.length(),Rt.y*.58),Ot.setFromRotationMatrix(Te.lookAt(Rt.set(-Rt.x,-Rt.y,-Rt.z),Pe,U)),_.quaternion.slerp(Ot,Zn(he/.38)*Zn((1-he)/.43))),he===1&&(k=null)}let Te=new at,Pe=Bc(),Ie=()=>M.world?.surface(Xe)??0;function Ve(P){P>Xe.y&&(Xe.y=P)}function Ye(P,O){let he=X()?su(P):P,Be=D||A||!w&&re()&&!k,ke=M.world,Ge="",je=oe;if(Be){je=D||A?"valley":oe;let ut=M[je];je==="valley"?Ge=ut.frame(we,75+Z*96,E):(ut.frame(Z),Ge=je==="lagoon"?"域论 · 环礁与蓝洞":"山麓森林"),p.toWorld(je,ut.cam,_)}else if(w){Ge="自由飞行",je="";let ut=p.floor(Xe,Ie(),M);y.steer(E,ut,ke&&Xe.distanceTo(ke.center)<.085?"hall":T)}else if(re()){let ut=M[oe];if(!k.dest){oe==="valley"?ut.frame(we,75+Z*96,E):ut.frame(Z);let bt=_.clone();p.toWorld(oe,ut.cam,bt),k.dest=bt}let rt=k.dest;Xe.copy(rt.position),_.quaternion.copy(rt.quaternion),_.fov=rt.fov,Ge=oe==="valley"?"克罗萨河谷":oe==="forest"?"山麓森林":"环礁浅海"}else if(!X())Ge=ke.survey(_,Z,oe);else if(he<0){if(Ge=ke.survey(_,ke.overflight(1+he/53),"flight"),he>-18&&ve("valley"),he>-2.8){let ut=Zn(1+he/2.8);Yn.copy(Xe),Ot.copy(_.quaternion);let rt=_.fov;x(_,0),Xe.x+=he*.534,Xe.z+=he*.081,Xe.y+=he*.044,Xe.lerp(Yn,1-ut),_.quaternion.slerp(Ot,1-ut),_.fov+=(rt-_.fov)*(1-ut)}}else he>=194?ke.ascent(ts((he-194)/ru,0,1),_):x(_,P),Ge=P>=21&&P<32?"上游 · 河岸草甸":P>=32&&P<42?"上游 · 冰河浅汊":P>=61&&P<72?"克罗萨 · 北岸草甸":Fd(he),je=Ud(he),he>=1&&he<50&&ve("valley"),he>=32&&he<85&&ve("forest"),he>=98&&he<180&&ve("lagoon"),he>=74&&he<126&&!G.hall&&ce("hall",()=>ke.prepareHall()).catch(()=>{});xe(O),k&&(Ge="飞向"+(oe==="dive"?"穿云山口":oe==="moon"?"月下星河":oe==="hall"?"报告厅":Ge),je=oe),Xe.distanceTo(ke.center)<10&&!G.hall&&ce("hall",()=>ke.prepareHall()).catch(()=>{}),(!X()||w||k||he>=98&&he<180)&&Math.hypot(Xe.x-23.937,Xe.y,Xe.z-35.8)<19&&ve("lagoon"),Math.abs(Xe.x-50)<(w?9.02:10.3)&&Math.abs(Xe.z-13.692)<9.6&&Xe.y<3.5&&ve("valley"),Math.hypot(Xe.x-41.1,Xe.y-.147,Xe.z-12.54)<2.4&&ve("forest");let tt=p.measure(Xe);if(C=!1,!w&&!k&&!Be){let[ut,rt]=p.patches,bt=ut.range<3530?"valley":rt.range<311?"forest":Math.hypot(Xe.x-23.937,Xe.y,Xe.z-35.8)<7?"lagoon":"";bt&&!M[bt]&&!S.has(bt)&&(ve(bt),C=!0)}if(!Be&&(w||k||X()&&he>=0)){tt?.id==="forest"&&w&&M.forest&&tt.edge<.7&&(M.forest.collide?.(tt.p),Xe.copy(tt.origin).addScaledVector(tt.p,.001));let ut=p.floor(Xe,Ie(),M),rt=tt?.id==="forest"?38e-5:tt?.id==="valley"||oe==="hall"?8e-4:X()&&P>22&&P<42?82e-5:.005,bt=tt?.id==="forest"?52e-5:tt?.id==="valley"?83e-5:.00114,yt=k&&re()&&k.age/k.duration>.94?32e-5:w?bt:rt;Ve(ut+yt)}tt=p.measure(Xe);let Qe=Be?je:tt&&M[tt.id]?tt.id:"",ct=T!==Qe;T=Qe,N=T||(w?Xe.distanceTo(ke.center)<.3?"hall":Xe.z>37&&Math.abs(Xe.x-14)<5?"moon":Xe.y>2.2?"flight":"":je),M.lagoon?.attach(ke.scene,ke.coast,we,Xe),k||B.update(Xe,ke.center,T,w,X()?P:NaN,oe);let Mt=oe==="forest"?Z:X()?ts((he-67)/14,0,1):.63,Tt=p.detail(ke,M,_,we,E,Mt,Be&&je==="valley");ke.draw(we,_,E,Tt),ct&&Ce();let Ct=ke&&!T&&(!X()||he<1.5)?v.draw(ke,oe,we,!q&&!w||a):v.clear();return w?(T==="valley"?"河谷":T==="forest"?"林间":T==="lagoon"?"环礁":"自由飞行")+"　"+Math.round(Xe.y*1e3)+" m":Ct&&oe==="flight"&&he<0?"十二峰":Ge}function st(P){q&&!C&&!k&&!s("detail").open&&(Z=ts(Z+P/Fe,0,1)),Z>=1&&q&&!k&&(q=!1,Ce()),Ae(P),Object.assign(E,{dx:L,dy:_e,pulse:We,dt:P}),c.getDrawingBufferSize(b),_.aspect=b.x/b.y;let O=N;W=Ye(H(),P),O!==N&&Ce(),s("place").textContent!==W&&(s("place").textContent=W),it(),d.value=Z,L=_e=0,We*=Math.exp(-4*P)}function $e(P){if(!me)return;if(document.hidden){De=Ne=0,Re=requestAnimationFrame($e);return}let O=Ne?Math.max(0,(P-Ne)/1e3):0;Ne=P;let he=Math.min(O,De?Math.min(.055,De*2+.008):.05);De+=De?(he-De)*.28:he;let Be=w||He?Math.min(O,.05):De;if(we+=Be,Me++,Me%10===0&&h.classList.toggle("idle",(oe!=="hall"||F().inside||F().upper)&&q&&!w&&Se.hidden&&!s("detail").open&&P-be>4400),Me>18&&(q||k||w)&&P>=I&&!C&&!s("detail").open){$=O>.026?$+1:Math.max(0,$-1),pe=O>0&&O<.018?pe+1:Math.max(0,pe-5);let ke=Math.min(ee,innerWidth*innerHeight*devicePixelRatio**2),Ge=$>16?Math.max(Math.min(de,ke),Math.min(fe,ke)*.76):pe>175?Math.min(ee,fe*1.16):fe;Math.abs(Math.min(Ge,ke)-Math.min(fe,ke))>1e3&&(fe=Ge,Ue(),I=P+($>16?950:2800),$=pe=0)}st(Be),Re=requestAnimationFrame($e)}function et(P=!0){P&&B.stop(),v.clear(),me=!1,C=!1,cancelAnimationFrame(Re),m.clear(),He=null,k=null}function Ke(){D=A=w=!1,M.valley?.resume(),L=_e=We=0,m.clear()}async function ft(P,O,he,Be,ke){let Ge=me;Ge&&(q=!1,Ce());let je=["valley","lagoon","forest"].includes(P);if(je?await ne(P,O):(O("正在载入群峰、河谷与峡湾"),await ue()),P==="blue"&&he()&&await ne("lagoon"),P==="hall"&&he()&&(O("正在准备数学庇护所 · 01B 报告厅"),await M.world.prepareHall()),!he())return;let tt=Ge?_.clone():null;et(!1),Ke(),K=Ge&&le<0?Q:null,ge=0,Le=we,oe=P,N=P,T=je?P:"",Se.hidden=!0,s("clock").hidden=!1,h.classList.remove("clean"),ae.innerHTML="",M.world.select(P),Z=0,q=!a;let Qe=!Ge&&new URLSearchParams(location.search).get("view");if(P==="dive"&&Qe==="meadow"){Z=26.4/(ou-ss.dive);let ct=59.1,Mt=11.35;Xe.set(ct,0,Mt),Xe.y=Ie()+.00118;let Tt=Math.PI*.815;_.lookAt(ct+Math.cos(Tt),Xe.y-.237,Mt+Math.sin(Tt)),_.fov=56,le<0&&(Q=13.5,K=Q),w=!0,q=!1,y.take()}P==="valley"&&Qe==="river"&&(le<0&&(Q=12.8),M.valley.look(M.valley.names.indexOf("分汊正俯")),q=!1,D=!0),(Be!=null||ke)&&(Be!=null&&(Z=Be),ke&&(M.world.toggle(),Z=1),q=!1),Fe=X()?ou-ss[P]:P==="valley"?96:P==="forest"?78:P==="lagoon"?58:ke?11:24,Ne=Me=$=pe=De=I=0,Ge&&q&&M.world&&(k=tt),O("正在准备第一帧"),await new Promise(requestAnimationFrame),he()&&(Oe(),Ue(),Ce(),st(0),Oe(),me=!0,Re=requestAnimationFrame($e))}function pt(){C||A||w||(M.valley?.resume(),D=!1,k=null,w=!0,q=!1,y.take(),Ce())}function ht(){w||A||D?(Ke(),k=M.world&&!a?_.clone():null,q=!0):(Z>=1&&(Z=0),q=!q),Ce()}function R(P){let O=F();O&&(Ke(),O.toggle(P),Fe=O.inside?11:O.upper?28:24,q=!a,Z=a&&(O.inside||O.upper)?1:0,k=a?null:_.clone(),Ce())}function j(P){J()&&(Ke(),k=null,D=!0,M.valley.look(P),q=!1,Ce(),Oe())}function se(){if(!J())return;let P=M.valley;if(!P.walking&&P.manual&&w&&P.resume(),k=null,!P.walkMode()){D||P.resume(),e("此处没有可落脚的岸线，请先移近河滩。");return}A=P.walking,D=!1,w=!A,w&&(y.take(),ve("world")),q=!1,Ce(),Oe()}s("stepper").onclick=se,s("pause").onclick=ht,s("free").onclick=()=>w||A||D?ht():F()?R(!0):pt(),d.oninput=()=>Ee(+d.value),f.onclick=()=>{if(J()){q=!1,Ce(),n('<small>KROSSÁ　 /　 ICELAND</small><h2>冰岛河谷</h2><div class="stops">'+M.valley.names.map((P,O)=>'<button data-stop="'+O+'"><small>'+String(O+1).padStart(2,"0")+"</small>"+P+"</button>").join("")+"</div><p>切换机位后可拖动环顾。按 F 徒步或起飞，空格返回航线。</p>");for(let P of s("story").querySelectorAll("[data-stop]"))P.onclick=()=>{s("detail").close(),j(+P.dataset.stop)}}else if(N==="moon")q=!1,Ce(),window.lesson(13);else if(T==="lagoon"&&oe!=="blue")q=!1,Ce(),window.fieldBook();else if(oe==="blue")s("jumps").querySelector("[data-go=lagoon]").click();else if(oe==="hall")R(!1);else if(N==="hall")s("jumps").querySelector("[data-go=hall]").click();else if(T==="forest"&&oe!=="forest")s("jumps").querySelector("[data-go=forest]").click();else if(T==="forest"){q=!1,Ce(),n("<small>BOTANY　/　ALGEBRAIC GEOMETRY</small><h2>林间词条</h2>"+Object.entries(Ri).map(([P,O])=>`<button class="botany" data-plant="${P}">${O[0]}　<small>${O[1]}</small></button>`).join(""));for(let P of s("story").children)P.dataset.plant&&(P.onclick=()=>{ye(Ri[P.dataset.plant][2]),s("detail").close(),qe(P.dataset.plant)})}else s("jumps").querySelector("[data-go=valley]").click()},s("help").onclick=()=>{q=!1,Ce(),n("<h2>漫游</h2><p>拖动环顾，滚轮进退，空格暂停或回到航线。按 M 开关音乐，H 隐藏或显示界面，Esc 回到地图。</p><p>点击雪峰旁的书法题字可阅读环的定义、例子和性质。全程可用 W / S 前后，A / D 横移，E / Q 升降，Shift 加速。将视线转向海面，按住 W 即可俯冲。触屏可使用自由飞行按钮。</p><p>在冰岛河谷按数字 1 至 5 切换原版机位，按 F 落地徒步或起飞。“近看”可切换至分汊正俯、浅滩河床、水线、草叶和双瀑潭。</p><p>从云端沿河谷、森林和峡湾飞向海上星带。任何地点都可拖动转向，拖动底部滑杆可停在任意位置。在森林点击植物旁的词条即可阅读。</p>")},l.onpointerdown=P=>{l.setPointerCapture(P.pointerId),He=[P.clientX,P.clientY]},l.onpointermove=P=>{if(!He)return;let O=P.clientX-He[0],he=P.clientY-He[1];!O&&!he||(pt(),L-=O*.003,_e+=he*.003,He=[P.clientX,P.clientY])},l.onpointercancel=l.onpointerup=()=>He=null,l.addEventListener("wheel",P=>{P.preventDefault(),pt(),We=ts(We-P.deltaY*.012,-5,5)},{passive:!1}),addEventListener("keydown",P=>{if(!(!me||s("detail").open||P.altKey||P.ctrlKey||P.metaKey)){if(P.code==="KeyM"&&!P.repeat){P.preventDefault(),B.toggle();return}if(J()&&!P.repeat){if(P.code==="KeyF"){P.preventDefault(),se();return}if(/^Digit[1-5]$/.test(P.code)){j(+P.code.slice(-1)-1);return}}P.code==="Space"&&(P.preventDefault(),P.repeat||ht()),P.code==="KeyH"&&!P.repeat&&h.classList.toggle("clean"),["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ShiftLeft","ShiftRight","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(P.code)&&(P.preventDefault(),pt(),m.add(P.code))}}),addEventListener("keyup",P=>m.delete(P.code)),addEventListener("blur",()=>{m.clear(),He=null});for(let P of s("pad").children)P.onpointerdown=O=>{O.preventDefault(),P.setPointerCapture(O.pointerId),pt(),m.add(P.dataset.key)},P.onpointercancel=P.onpointerup=()=>m.delete(P.dataset.key);return{open:ft,stop:et,pause(){q=!1,Ce()}}}export{Wy as create};
