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
var O0=Object.defineProperty;var B0=(s,e)=>{for(var t in e)O0(s,t,{get:e[t],enumerable:!0})};var Sf=`// Coordinates are kilometres. Directions, not spherical UVs, are the independent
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
}`;var ci={valley:[50,.2237,13.692],forest:[41.1,.147,12.55],lagoon:[23.937,0,36.5],moon:[14,0,39]};function Af(s,e){let t=new s.Vector3,n=new s.Vector3,i=new s.Vector3,r={airSun:{value:t},airMoon:{value:n},airEye:{value:i},airSidereal:{value:new s.Vector2},airSeconds:{value:0},airPixels:{value:800},airZoom:{value:1}};function o(c,l){let u=(c-6)*Math.PI/12,h=(c-22)*Math.PI/12;t.set(-.88*Math.cos(u),.76*Math.sin(u),-.49).normalize(),n.set(Math.sin(h),Math.sin(.31)*Math.cos(h),Math.cos(.31)*Math.cos(h)),r.airSidereal.value.set(Math.cos(h),Math.sin(h)),r.airSeconds.value=l,r.airPixels.value=e.domElement.height,r.airZoom.value=1}function a(c,l=1,u){i.copy(c).multiplyScalar(l);let h=ci[u];h&&(i.x+=h[0],i.y+=h[1],i.z+=h[2])}return{glsl:Sf,uniforms:r,sun:t,moon:n,step:o,place:a}}var Ri={river:[[61.7,.7,1670,31],[61.72455,.912,1635,33.60175],[61.75778,1.20584,1600,36.47837],[61.92174,1.52614,1565,36.87245],[62.08763,1.87296,1530,35.03192],[62.11495,2.24895,1495,34.04587],[62.12,2.6,1460,36],[62.15232,2.93685,1411.66667,38.31368],[62.11707,3.27773,1363.33333,37.60136],[61.98464,3.61086,1315,35.08131],[61.94498,3.95409,1266.66667,34.34647],[61.94892,4.29299,1218.33333,36.85586],[61.85,4.6,1170,40],[61.68081,4.87645,1132.5,40.13341],[61.50673,5.1766,1095,38.94399],[61.27677,5.43898,1057.5,40.49532],[60.95409,5.6139,1020,45.69692],[60.71136,5.82629,982.5,50.81462],[60.6,6.1,945,52],[60.55261,6.38952,908.16667,49.87939],[60.55327,6.70002,871.33333,51.75616],[60.70753,6.99653,834.5,57.07297],[60.90443,7.28858,797.66667,60.85905],[60.96741,7.5992,760.83333,59.93075],[60.97,7.9,724,57],[60.97247,8.20102,701.5,59.26033],[60.91695,8.49906,679,64.15406],[60.75844,8.77024,656.5,66.18359],[60.65806,9.04941,634,63.2881],[60.61352,9.32486,611.5,59.51681],[60.5,9.55,589,60],[60.33825,9.7201,575.16667,63.98619],[60.16856,9.89295,561.33333,64.06448],[59.97516,10.03341,547.5,59.60911],[59.72788,10.08426,533.66667,55.69888],[59.5068,10.15731,519.83333,56.76076],[59.35,10.3,506,61],[59.22466,10.45771,498.33333,61.40373],[59.11023,10.61863,490.66667,57.88515],[59.07487,10.81699,483,56.22595],[59.07286,11.03531,475.33333,60.16881],[58.98686,11.22353,467.66667,66.52714],[58.85,11.4,460,69],[58.69787,11.60462,451.5,63.8988],[58.49704,11.80017,443,62.26747],[58.2171,11.92497,434.5,66.24044],[57.96914,12.08575,426,70.94641],[57.78628,12.29644,417.5,70.67495],[57.6,12.45,409,66],[57.42219,12.55185,403,65.38866],[57.27182,12.66047,397,69.54733],[57.13356,12.75841,391,72.90888],[56.9709,12.78502,385,70.88004],[56.81398,12.81584,379,65.55536],[56.68,12.9,373,63],[56.53979,12.99941,366.655,66.6719],[56.38142,13.09579,360.31,68.29949],[56.26202,13.23107,353.965,64.63063],[56.18361,13.39123,347.62,59.02886],[56.08716,13.50032,341.275,57.18607],[56,13.57,334.93,60],[55.94989,13.61989,334.29583,63.59463],[55.92222,13.6458,333.66167,62.0046],[55.9059,13.64926,333.0275,59.43692],[55.9008,13.64566,332.39333,61.76456],[55.90312,13.64577,331.75917,68.96759],[55.9,13.64884,331.125,74.744],[55.85,13.66586,329.2225,75.84022],[55.8,13.68651,327.36405,90.05158],[55.75,13.70753,325.65,112.45669],[55.7,13.72193,323.98,127.21896],[55.65,13.72818,322.31,121.58538],[55.6,13.73252,320.591,103.31137],[55.55,13.74486,318.6375,85.99528],[55.5,13.75471,316.635,79.09999],[55.45,13.75886,314.6325,77.29474],[55.4,13.75951,312.63,73.42299],[55.35,13.72022,311.35,64.12328],[55.3,13.68895,310.07,55.16223],[55.25,13.66589,308.79,53.46926],[55.2,13.64936,307.51,65.87005],[55.15,13.63772,306.23,87.80034],[55.1,13.63319,304.93605,108.82042],[55.05,13.6413,303.475,116.21711],[55,13.65617,302,110.0208],[54.95,13.67144,300.525,101.59528],[54.9,13.6824,299.05,101.43475],[54.85,13.68921,297.575,105.64024],[54.8,13.69767,296.1169,101.03798],[54.75,13.7222,294.75875,81.42206],[54.7,13.74581,293.4175,57.85139],[54.65,13.76414,292.07625,46.82436],[54.6,13.7793,290.735,53.46717],[54.55,13.79722,289.39375,69.19589],[54.5,13.82096,288.0525,80.98309],[54.45,13.84923,286.71125,86.06211],[54.4,13.87556,285.40017,89.2923],[54.35,13.88923,284.2125,96.74349],[54.3,13.90167,283.055,108.86247],[54.25,13.91756,281.8975,119.85256],[54.2,13.93312,280.74,120.83793],[54.15,13.94305,279.5825,107.52598],[54.1,13.94319,278.425,84.26157],[54.05,13.93604,277.2675,66.15306],[54,13.92491,276.15704,61.97922],[53.95,13.90592,275.418,67.89408],[53.9,13.88198,274.726,69.79142],[53.85,13.85383,274.034,63.34947],[53.8,13.82536,273.342,58.37969],[53.75,13.80356,272.65,69.00247],[53.7,13.79086,271.958,92.38637],[53.65,13.78586,271.266,114.87133],[53.6,13.78578,270.574,121.35438],[53.55,13.78954,269.882,114.40363],[53.5,13.7991,269.19,102.91947],[53.45,13.83243,268.44929,95.43583],[53.4,13.86801,267.70857,92.36951],[53.35,13.89945,266.96786,88.35446],[53.3,13.92385,266.22714,78.22443],[53.25,13.94359,265.48643,62.25475],[53.2,13.96193,264.74571,48.41811],[53.15,13.9787,264.005,48.0302],[53.1,13.99101,263.26429,64.97353],[53.05,13.99823,262.52357,88.52263],[53,14.00448,261.78286,102.4597],[52.95,14.01526,261.04214,102.03314],[52.9,14.03211,260.30143,98.40952],[52.85,14.05148,259.56071,103.98928],[52.8,14.06919,258.82532,115.91925],[52.75,14.08198,258.18714,118.97547],[52.7,14.09512,257.55429,103.99723],[52.65,14.10861,256.92143,78.89275],[52.6,14.11771,256.28857,59.60941],[52.55,14.11703,255.65569,54.68423],[52.5,14.1056,255.01878,60.47818],[52.45,14.08756,254.37456,68.11302],[52.4,14.06709,253.72407,72.12451],[52.35,14.04467,253.06838,73.49565],[52.3,14.01864,252.40843,78.06046],[52.25,13.99024,251.74516,91.34114],[52.2,13.96509,251.07943,111.33363],[52.15,13.94909,250.41207,126.18133],[52.1,13.9427,249.74357,123.56673],[52.05,13.93065,249.06944,104.5148],[52,13.92111,248.39622,84.3462],[51.95,13.91512,247.72483,76.77935],[51.9,13.9148,247.05587,79.00194],[51.85,13.91905,246.38986,76.85152],[51.8,13.92241,245.72723,63.93752],[51.75,13.91961,245.06838,50.40744],[51.7,13.91036,244.41363,51.05301],[51.65,13.89863,243.76323,68.6935],[51.6,13.88755,243.11737,92.12648],[51.55,13.87615,242.47617,108.17137],[51.5,13.86207,241.83976,112.26814],[51.45,13.84758,241.2095,108.62743],[51.4,13.83635,240.58335,104.44107],[51.35,13.83258,239.96117,104.01575],[51.3,13.83526,239.34283,105.03983],[51.25,13.8395,238.72817,99.5142],[51.2,13.8417,238.11695,81.89068],[51.15,13.84252,237.50889,58.44585],[51.1,13.84381,236.90365,45.04329],[51.05,13.84392,236.30083,51.60151],[51,13.83755,235.7,70.47935],[50.95,13.82085,235.1,84.39077],[50.9,13.7955,234.5,86.07203],[50.85,13.76689,233.9,85.14809],[50.8,13.73722,233.3,94.22013],[50.75,13.7053,232.7,112.07069],[50.7,13.67096,232.1,124.72718],[50.65,13.63852,231.5,121.0174],[50.6,13.61359,230.9,103.14461],[50.55,13.60118,230.3,83.23444],[50.5,13.60216,229.7,74.85206],[50.45,13.61451,229.1,85.37535],[50.4,13.63076,228.5,102.30374],[50.35,13.64248,227.9,99.50649],[50.3,13.65924,227.3,74.81734],[50.25,13.68208,226.7,53.66119],[50.2,13.70196,226.1,44.94945],[50.15,13.71179,225.5,40.06226],[50.1,13.71398,224.9,32.60531],[50.05,13.71561,224.3,26.23351],[50,13.72,223.7,24],[49.95,13.72439,223.1,22.24287],[49.9,13.72602,222.5,29.40515],[49.85,13.72823,221.9,43.75044],[49.8,13.73848,221.3,57.32157],[49.75,13.76193,220.7,60.89472],[49.7,13.79539,220.1,53.32139],[49.65,13.82842,219.5,46.36391],[49.6,13.8515,218.9,51.75173],[49.55,13.87182,218.3,68.58116],[49.5,13.89155,217.7,87.0765],[49.45,13.91334,217.1,98.76197],[49.4,13.92842,216.5,101.56788],[49.35,13.93452,215.9,100.99776],[49.3,13.93475,215.3,105.04111],[49.25,13.93382,214.7,114.33264],[49.2,13.93282,214.1,118.33226],[49.15,13.92874,213.5,105.74728],[49.1,13.922,212.9,79.5255],[49.05,13.91853,212.3,57.14839],[49,13.9237,211.7,52.85991],[48.95,13.93921,211.10276,62.91703],[48.9,13.96158,210.51248,71.73189],[48.85,13.99936,209.92531,71.21459],[48.8,14.03705,209.33999,68.80762],[48.75,14.07613,208.75495,76.3318],[48.7,14.11724,208.16871,95.20826],[48.65,14.1568,207.57989,115.15999],[48.6,14.1899,206.98732,124.60747],[48.55,14.21555,206.3899,119.28493],[48.5,14.23798,205.78672,103.75823],[48.45,14.26218,205.17696,87.47369],[48.4,14.28801,204.56223,78.5923],[48.35,14.28787,203.99943,77.34253],[48.3,14.28598,203.44672,75.29995],[48.25,14.28655,202.90202,65.0587],[48.2,14.29359,202.36527,51.52622],[48.15,14.30679,201.83629,49.50355],[48.1,14.32086,201.31476,67.03317],[48.05,14.33038,200.80022,93.9397],[48,14.33422,200.2921,111.29995],[47.95,14.33452,199.78968,111.50958],[47.9,14.33171,199.29212,104.34777],[47.85,14.32241,198.79844,102.86439],[47.8,14.30291,198.30754,107.84377],[47.75,14.27426,197.81818,108.89092],[47.7,14.24236,197.32898,97.78312],[47.65,14.21283,196.83846,77.21679],[47.6,14.18691,196.34497,57.56824],[47.55,14.16294,195.84677,48.68894],[47.5,14.1414,195.34192,54.09092],[47.45,14.12647,194.82847,68.68609],[47.4,14.12198,194.31273,81.95293],[47.35,14.12139,193.84833,86.70989],[47.3,14.12488,193.38667,86.87866],[47.25,14.12802,192.925,93.55355],[47.2,14.13063,192.46333,110.42622],[47.15,14.13495,192.00167,125.74588],[47.1,14.14075,191.54,123.55065],[47.05,14.14403,191.07833,102.56776],[47,14.14124,190.61667,78.47738],[46.95,14.13391,190.155,67.03387],[46.9,14.12756,189.69333,68.38759],[46.85,14.1263,189.23167,70.5381],[46.8,14.1289,188.76888,65.70377],[46.75,14.1226,188.28667,58.50846],[46.7,14.1171,187.80333,59.1033],[46.65,14.11626,187.32,72.17961],[46.6,14.12246,186.83667,93.59031],[46.55,14.13281,186.35333,113.2806],[46.5,14.1409,185.87,121.49482],[46.45,14.1418,185.38667,114.89013],[46.4,14.13688,184.90333,102.36251],[46.35,14.12814,184.42,93.74595],[46.3,14.11448,183.93667,93.46956],[46.25,14.0931,183.45333,91.66874],[46.2,14.06186,182.96979,79.07064],[46.15,14.01467,182.48375,57.88203],[46.1,13.96702,181.9975,45.07998],[46.05,13.92358,181.51125,51.05714],[46,13.88441,181.025,71.60294],[45.95,13.84771,180.53875,89.62151],[45.9,13.81431,180.0525,96.63614],[45.85,13.7882,179.56625,96.90119],[45.8,13.7728,179.07722,100.48167],[45.75,13.76619,178.57875,109.29252],[45.7,13.76083,178.0775,117.39497],[45.65,13.75202,177.57625,115.29634],[45.6,13.74136,177.075,101.34631],[45.55,13.73077,176.57375,79.53483],[45.5,13.71904,176.0725,60.94366],[45.45,13.70278,175.57125,54.76409],[45.4,13.68064,175.0732,61.2017],[45.35,13.65419,174.65333,70.52868],[45.3,13.63085,174.23667,72.39025],[45.25,13.6128,173.82,69.41266],[45.2,13.5985,173.40333,74.73772],[45.15,13.58496,172.98667,94.22282],[45.1,13.5726,172.57,117.4545],[45.05,13.56439,172.15333,127.06599],[45,13.5605,171.73667,117.1613],[44.95,13.5562,171.32,99.40954],[44.9,13.54539,170.90333,86.74794],[44.85,13.52478,170.48667,82.94808],[44.8,13.49728,170.05993,80.39564],[44.75,13.46473,169.585,72.98135],[44.7,13.42564,169.1,60.99868],[44.65,13.37832,168.615,51.9859],[44.6,13.32299,168.13,52.89003],[44.55,13.26427,167.645,69.00799],[44.5,13.20904,167.16,91.65643],[44.45,13.15951,166.675,109.62251],[44.4,13.11469,166.19,112.2475],[44.35,13.07245,165.705,105.61687],[44.3,13.03432,165.22,101.56813],[44.25,13.00434,164.735,106.34474],[44.2,12.98194,164.25,109.80265],[44.15,12.96226,163.765,99.94425],[44.1,12.93991,163.28,76.14259],[44.09653,12.94168,163.11833,76.9211],[44.09778,12.9501,162.95667,71.6556],[44.09626,12.96006,162.795,63.2023],[44.08445,12.95993,162.63333,58.18924],[44.05486,12.95259,162.47167,58.6749],[44,12.94,162.31,60],[43.91833,12.90889,160.75833,60.67229],[43.82095,12.84184,159.20667,59.08169],[43.69656,12.79972,157.655,61.42779],[43.54825,12.795,156.10333,69.45271],[43.40267,12.76103,154.55167,77.67937],[43.26,12.72,153,80],[43.1091,12.71185,150.5,78.84587],[42.9495,12.70654,148,83.77258],[42.78704,12.64315,145.5,94.75284],[42.61787,12.59899,143,103.8406],[42.43995,12.62576,140.5,104.95316],[42.26,12.65,138,102],[42.07039,12.66054,134.83333,107.91538],[41.87952,12.71931,131.66667,119.19858],[41.69166,12.81951,128.5,125.72525],[41.48701,12.85108,125.33333,122.76497],[41.28241,12.86122,122.16667,117.4026],[41.1,12.92,119,120],[40.92341,12.98194,115.66667,127.56095],[40.73118,13.01594,112.33333,127.61464],[40.56043,13.08502,109,118.49268],[40.42966,13.21611,105.66667,110.03826],[40.29698,13.31914,102.33333,111.24575],[40.17,13.4,99,119],[40.08988,13.50507,97.66667,117.92326],[40.0457,13.62157,96.33333,109.22412],[39.97576,13.71833,95,103.83063],[39.90443,13.81584,93.66667,108.76322],[39.85922,13.93647,92.33333,118.26772],[39.78,14.05,91,121],[39.65363,14.1455,88.16667,114.24242],[39.52592,14.2687,85.33333,113.08795],[39.40662,14.42599,82.5,122.37545],[39.24009,14.52348,79.66667,133.87209],[39.04287,14.57798,76.83333,136.40945],[38.86,14.65,74,130],[38.66098,14.70071,70.66667,131.8566],[38.43033,14.67896,67.33333,143.84231],[38.19407,14.6713,64,155.18072],[37.97602,14.75079,60.66667,155.33472],[37.77074,14.81363,57.33333,147.50238],[37.59,14.86,54,145],[37.46261,14.9592,51.33333,156.55485],[37.3796,15.09201,48.66667,164.15774],[37.27203,15.20032,46,159.03336],[37.15557,15.3022,43.33333,148.21726],[37.07054,15.43786,40.66667,146.0159],[36.96,15.56,38,156],[36.80005,15.63704,35.33333,161.18429],[36.63104,15.72198,32.66667,153.32359],[36.47527,15.85223,30,142.99799],[36.2904,15.93463,27.33333,144.3513],[36.08607,15.98098,24.66667,157.20884],[35.91,16.08,22,167],[35.74192,16.22303,18.33333,160.73289],[35.53091,16.35977,14.66667,155.34083],[35.33022,16.51399,11,164.23624],[35.20961,16.72577,7.33333,183.35011],[35.10379,16.90161,3.66667,195.52575],[35,17,0,192]],fjord:[[35,17,0,0],[34.1,17.83,.46,56],[33.5,19.65,.74,121],[32,22,.98,210],[29.35,22.6,1.18,271],[25,22,1.53,296],[21.1,22.65,1.21,291],[18.5,22.05,1.34,249],[16,23,1.71,203],[13.55,25,2.03,170],[12,28,2.59,139],[12.7,31.1,3.6,116],[11.9,35.4,4.15,127]],summits:[[0,2.36,4402.91667],[6.5,-2.61,4077.41667],[13,2.76625,4141.08333],[19.5,-2.65,4687.58333],[26,2.43,4234.58333],[32.5,-2.42,4130.33333],[39,2.54,4346.25],[45.5,-2.82,4704.75],[52,2.57,4361.58333],[58.5,-2.46,4371.66667],[65,2.68,4248.58333],[71.5,-2.52,4437.66667]]};function V0(s,e){let t=document.createElement("canvas"),n=t.getContext("2d"),i=s.name.length==1?161:113,r=s.name.length==1?164:94,o=s.name.length*r+78;t.width=408,t.height=o*2,n.scale(2,2);let a=9986,c=()=>((a=Math.imul(a,1664525)+1013904223|0)>>>0)/4294967296;function l(d,m,v,g){n.save(),n.translate(d,m),n.rotate([-.023,.03,-.064,-.013,.042,-.03][g]),n.font=i+"px Summit",n.textAlign="center",n.textBaseline="middle";let p=n.measureText(v),x=(p.actualBoundingBoxLeft-p.actualBoundingBoxRight)*.5,y=(p.actualBoundingBoxAscent-p.actualBoundingBoxDescent)*.5,_=n.createLinearGradient(-19,-50,8,54);_.addColorStop(0,"#0a192e"),_.addColorStop(.38,"#13263c"),_.addColorStop(1,"#203c56"),n.fillStyle=_,n.strokeStyle="rgba(255,232,179,.9)",n.lineWidth=1.7,n.strokeText(v,x,y),n.fillText(v,x,y),n.globalCompositeOperation="source-atop";for(let b=0;b<550;b++)n.fillStyle="rgba(254,202,118,"+(.035+c()*.45)+")",n.fillRect(c()*132-66,c()*108-54,c()*1.75,.32+c()*1.54);n.restore()}[...s.name].forEach((d,m)=>l(116+[0,-4,3,-2,0,-3][m],28+r*(.54+m),d,m)),n.save(),n.translate(34,37),n.rotate(Math.PI/2),n.font="bold 14px Georgia,serif",n.fillStyle="#16273e";let u=s.en.toUpperCase(),h=0,f=3.55;n.scale(Math.min(1,(o-107)/(n.measureText(u).width+f*u.length)),1);for(let d of u)n.fillText(d,h,0),h+=n.measureText(d).width+f;n.restore(),n.save(),n.translate(29,o-60),n.rotate(-.052),n.fillStyle="#aa3123",n.beginPath(),n.roundRect(-17,-30,34,59,4),n.fill(),n.strokeStyle="#ffebbf",n.lineWidth=1.4,n.strokeRect(-14,-27,28,53),n.fillStyle="#fff4da",n.font="bold 22px STKaiti,KaiTi,serif",n.textAlign="center",n.fillText("環",0,-4),n.fillText("論",0,20),n.globalCompositeOperation="destination-out";for(let d=0;d<174;d++)n.fillRect((c()-.5)*35,(c()-.5)*61,c()*1.35,c()*2);return n.restore(),t}function Ef(s,e,t,n){let i=document.createElement("div");i.id="writing",e.append(i);let{clamp:r,smoothstep:o}=s.MathUtils,a=!1,c=null,l=0,u=Ri.summits.map(([m,v,g],p)=>({pos:new s.Vector3(m,g*.001,v),p:new s.Vector3,id:p,name:window.RINGS[p].name}));function h(m){let v=document.createElement("button");v.className="inscription",v.setAttribute("aria-label","查阅"+m.name),v.setAttribute("aria-haspopup","dialog");let g=window.RINGS[m.id];v.append(V0(g,m.id)),v.onclick=()=>{n(),t(`<small>${g.en}　·　${Math.round(m.pos.y*1e3)} m</small><h2>${g.name}</h2><p>${g.def}</p><p>${g.example}</p><p>${g.idea}</p><button class="action" data-go="p${m.id}">环绕这座山　↗</button>`)};let p=document.createElement("div");p.className="pin",p.innerHTML="<b></b><i></i>",i.append(p,v),m.tag=v,m.pin=p}function f(){c&&(c.pin.hidden=c.tag.hidden=!0),c=null}function d(m,v,g,p){let x=m?.cam;if(!x||x.position.y<2.1||!m.manual&&v!=="flight"&&!/^p\d/.test(v)){f();return}if(!a){l||(l=1,document.fonts.load("48px Summit","环").then(()=>a=!0).catch(()=>a=!0));return}let y=innerWidth,_=innerHeight,b=null,T=1/0;for(let B of u){if(v[0]==="p"&&!m.manual&&B.id!==+v.slice(1))continue;let q=B.pos.distanceTo(x.position);if(q>21)continue;let J=B.p.copy(B.pos).project(x),ae=.5+.5*J.x,te=.5-.5*J.y;if(J.z<0||J.z>1||ae<.035||ae>.965||te<.105||te>.79)continue;let ne=Math.hypot((ae-.5)*1.26,te-.37)+.024*q-(c===B?.109:0);if(ne>=T)continue;let ge=!0;for(let V=1;V<45;V++){let $=V/46,ve=x.position;if(m.ground(ve.x+(B.pos.x-ve.x)*$,ve.z+(B.pos.z-ve.z)*$)>ve.y+(B.pos.y-ve.y)*$+.035){ge=!1;break}}ge&&(b=B,T=ne,B.x=ae*y,B.y=te*_,B.d=q)}if(!b){f();return}let E=b;c!==E&&(f(),c=E,E.tag||h(E),E.side=E.x>y*.64?-1:E.x<y*.36?1:E.id%2?-1:1,E.pin.hidden=E.tag.hidden=!1,E.since=g+(v==="flight"&&g<1&&!p?.9:0)),p&&(E.since=Math.min(E.since,g-1.3));let C=g-E.since,S=p?1:o(C,0,v==="flight"&&g>12?.7:1.27),A=p?1:o(C,0,.42)*(1-o(E.d,16.5,21))*o(E.y/_,.105,.155),R=Math.min(_*.154,y*(y/_<.82?.195:.121))*(E.name.length===1?1.35:1),F=R*E.tag.firstChild.height/E.tag.firstChild.width,k=Math.min(R*1.46,y*.234),H=r(E.x+k*E.side,R*.63,y-R*.63),Z=r(E.y+F*.24,.143*_+.5*F,.801*_-.5*F),ee=A*o(Math.abs(E.x-H)/R,.51,.87);E.tag.style.width=R+"px",E.tag.style.opacity=ee,E.tag.style.pointerEvents=ee>.34?"auto":"none",E.tag.style.transform=`translate3d(${H}px,${Z}px,0) translate(-50%,-50%)`,E.tag.style.maskImage=S===1?"none":`linear-gradient(172deg,black ${S*138-26}%,transparent ${S*138-10}%)`,E.pin.style.transform=`translate3d(${E.x}px,${E.y}px,0)`,E.pin.style.opacity=ee;let ce=H-E.x-(E.side>0?.478:-.37)*R,Y=Z-E.y-.31*F;return E.pin.firstElementChild.style.transform=`rotate(${Math.atan2(Y,ce)}rad) scaleX(${Math.hypot(ce,Y)*Math.min(1,S*4)})`,ee>.2?E.name:null}return{draw:d,clear:f}}var ts=[[0,57.65,4.36,-.31,85,-5,0,52],[2.7,59.25,4.58,.06,116,-9,-4,54],[5.2,60.84,4.38,1.33,151,-24,-5,59],[7.2,61.48,3.94,2.96,174,-47,-2,64],[8.8,61.58,3.27,3.96,179,-54,0,70],[10,61.6,2.8,4.4,181,-55,1,72],[11.2,61.55,2.18,5.16,186,-40,3,69],[12.8,61.36,1.72,6.22,191,-24,1,64],[15.4,60.58,1.19,9.39,203,-17,5,60],[18.25,58.8,.87,11.43,235,-13,4,57],[21.2,55.84,.98,13.56,261,-12,2,55],[23.45,53.17,.931,13.9,274,-17,1,55],[25.4,51.7,.809,13.913,275,-26,1,58],[27.2,50.9,.641,13.776,282,-33,4,58],[29.5,50.49,.455,13.611,254,-42,-3,61],[32,50.24,.354,13.691,252,-58,-4,63],[34,50.113,.288,13.713,264,-38,0,62],[36,50.052,.245,13.714,266,-22,3,62],[38.6,50.005,.2275,13.719,265,-5,0,60],[41.5,49.951,.2263,13.724,270,-1,-2,59],[44,49.825,.237,13.732,247,-6,-4,60],[46,49.576,.329,13.85,256,-14,2,58],[49,48.65,.656,14.23,277,-18,4,57],[52.4,46.23,.744,13.998,288,-11,0,58],[55.8,43.06,.558,12.77,269,-11,-4,57],[57.9,41.83,.389,12.744,284,-17,1,56],[59.4,41.334,.295,12.651,306,-29,4,55],[61.1,41.147,.224,12.586,331,-45,5,55],[62.5,41.106,.184,12.563,347,-58,2,55],[63.9,41.1,.164,12.554,360,-54,0,54],[65.5,41.09988,.155,12.5543,364,-33,0,52],[67.3,41.09976,.14831,12.5544,370,-7.5,0,52],[71,41.09979,.14833,12.55164,362,3.4,0,52],[74,41.10026,.14833,12.547,361,5.1,0,52],[77,41.10009,.14835,12.5412,369,5.9,0,53],[79,41.10005,.151,12.5397,358,1,1,54],[81.6,41.1,.164,12.535,334,-17,3,56],[83.3,41.084,.194,12.522,292,-30,5,57],[85.6,40.857,.342,12.78,232,-21,4,57],[88.4,40.04,.41,13.64,220,-10,-1,57],[91.5,37.69,.334,14.8,232,-9,2,56],[94.9,35,.196,17,206,-7,-3,57],[97.6,34.1,.136,17.83,199,-5,0,58],[99.8,33.5,.091,19.65,202,-3,1,58],[103,32,.051,22,242,-2,5,57],[106,29.35,.039,22.6,275,-1,1,55],[109.6,25,.049,22,268,-2,-2,54],[113.2,21.1,.144,22.65,277,-6,3,55],[116,18.51,.159,22.04,306,-8,3,52],[118,17.77,.095,21.24,314,-10,1,50],[120,17.533,.04,21.01,299,-12,0,49],[123,17.465,.015,20.932,263,-6,-1,50],[126,17.439,.012,20.975,319,-6,3,51],[128.6,17.394,.018,20.99,369,-9,4,54],[131,17.298,.082,21.04,461,-14,7,57],[134,16.47,.205,22.52,580,-9,6,56],[137,13.55,.19,25,565,-6,-2,57],[140,12,.153,28,534,-3,-2,56],[143,12.7,.31,31.1,487,-8,-3,56],[146,16,.651,34.5,468,-9,-4,57],[149,20.83,.821,36.45,459,-15,-1,56],[151.9,22.856,.567,36.57,439,-21,2,56],[154.6,23.76,.217,36.66,407,-35,4,55],[157.2,23.946,.086,36.485,364,-28,1,54],[160,23.969,.097,36.164,351,-23,0,54],[163.1,23.852,.184,35.9,382,-35,-3,55],[166.6,23.988,.46,35.582,368,-77,0,52],[168.5,24.02,.524,35.51,358,-86,0,51],[171.3,23.872,.657,35.383,285,-54,2,54],[174,23.267,.751,35.597,249,-21,4,57],[177,21.24,.658,36.279,252,-8,2,58],[181,16.47,.38,37.616,244,-6,-2,56],[184.5,14.581,.201,38.281,215,-6,-4,54],[188,14.053,.057,38.706,190,-3,-2,52],[191,14,.016,38.946,181,3,0,51],[194,14,.0088,39,175.073,6.704,0,51]],Ws={flight:-53,dive:0,estuary:92,fjord:104,moon:194},iu=86,su=194+iu,Zn=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),Tf=s=>s<0?"flight":s<24?"dive":s<55?"valley":s<87?"forest":s<113.6?"fjord":s<132?"hall":s<149?"fjord":s<176?"lagoon":s<186?"fjord":"moon",Cf=s=>s<6?"云端 · 穿云山口":s<10?"云顶俯冲":s<12?"穿过云层":s<19?"冰川山口":s<26?"克罗萨河谷":s<36?"克罗萨 · 俯瞰河洲":s<45?"克罗萨 · 贴水入谷":s<55?"克罗萨 · 下游":s<87?"山麓森林":s<98?"冲积河口":s<115?"峡湾":s<133?"数学庇护所 · 01B":s<147?"峡湾 · 外海":s<164?"环礁浅海":s<175?"蓝洞":s<187?"日落 · 外海":s<207?"月下星河":"循星带登月";function Rf(s){let e=[[-53,6.52],[-37,6.92],[0,7.56],[12,8.38],[40,11.72],[74,12.7],[124,14.75],[165,15.7],[174,17.43],[185,19.26],[193,22]],t=1;for(;t<e.length-1&&e[t][0]<s;)t++;let[n,i]=e[t-1],[r,o]=e[t];return i+(o-i)*Math.min(1,Math.max(0,(s-n)/(r-n)))}function Pf(s){let e=ts.map((i,r)=>i.map((o,a)=>{let c=ts[r-1],l=ts[r+1];if(!l)return 0;if(!c)return(l[a]-o)/(l[0]-i[0]);let u=(o-c[a])/(i[0]-c[0]),h=(l[a]-o)/(l[0]-i[0]);return u*h>0?2*u*h/(u+h):0})),t=new s.Euler(0,0,0,"YXZ"),n=Math.PI/180;return(i,r)=>{let o=0;for(;o<ts.length-2&&r>ts[o+1][0];)o++;let a=ts[o],c=ts[o+1],l=c[0]-a[0],u=Math.min(1,Math.max(0,(r-a[0])/l)),h=f=>a[f]+Zn(u)*(c[f]-a[f])+l*u*(1-u)*((1-u)*e[o][f]-u*e[o+1][f]);i.position.set(h(1),h(2),h(3)),i.quaternion.setFromEuler(t.set(n*h(5),-n*h(4),n*h(6),"YXZ")),i.fov=h(7)+Math.max(0,1.25-i.aspect)*30}}var qs=`
 uniform int inlay;
 float surveyEdge(vec3 p, float distanceM){
   if(inlay==1){
     float outer=max(abs(p.x)/5150.,abs(p.z)/4750.);
     return max(smoothstep(.774,1.,outer),smoothstep(2410.,3480.,distanceM));
   }
   return max(smoothstep(52.,75.,length(p.xz+vec2(0.,10.))),smoothstep(114.,205.,distanceM));
 }
`;function If(s,e){let t=["valley","forest","lagoon"].map(d=>({id:d,origin:new s.Vector3(...ci[d]),p:new s.Vector3})),n={position:new s.Vector3,quaternion:new s.Quaternion,fov:52},i=new s.OrthographicCamera(-1,1,1,-1,0,1),r={normalView:{value:new s.Matrix3},pixelRay:{value:new s.Vector2},surveyEye:{value:new s.Vector3},clipPlanes:{value:new s.Vector4},surveyRGB:{value:null},surveyZ:{value:null},inlay:{value:0}},o=new s.ShaderMaterial({uniforms:r,transparent:!0,depthWrite:!0,depthTest:!0,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:qs+`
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
    }`}),a=new s.Mesh(new s.PlaneGeometry(2,2),o);a.frustumCulled=!1;function c(d){let m;for(let v of t){let{x:g,y:p,z:x}=v.p.copy(d).sub(v.origin).multiplyScalar(1e3);v.id==="valley"?(v.range=Math.hypot(Math.max(0,Math.abs(g)-5150),Math.max(0,Math.abs(x)-4750),Math.max(0,p-1950)),v.edge=Math.max(Math.abs(g)/5150,Math.abs(x)/4750),v.edge<1&&p<1940&&(m=v)):v.id==="forest"?(v.edge=Math.hypot(g,x+10)/75,v.range=Math.hypot(g,p,x+10),v.edge<1&&p<110&&(m=v)):Math.abs(g)<1050&&x>=-1730&&x<305&&p<1e3&&(m=v)}return m}function l(d,m,v){let g=c(d),p=g&&v[g.id];if(!p)return m;let x=p.surface(g.p.x,g.p.z)*.001+g.origin.y;return g.id==="lagoon"?Math.max(m,x):x+(m-x)*Zn((g.edge-.8)*5)}function u(d,m,v){let g=t.find(p=>p.id===d);v.position.copy(g.origin).addScaledVector(m.position,.001),v.quaternion.copy(m.quaternion),v.fov=m.fov}function h(d){let m=r.clipPlanes.value;m.z=d.near*1e3,m.w=d.far*1e3;let v=e.autoClear;e.autoClear=!1,e.render(a,i),e.autoClear=v}function f(d,m,v,g,p,x,y){let[_,b]=t,T=_.range<3485&&m.valley?_:b.range<281&&m.forest?b:null,E=d.coast.inlay.value=r.inlay.value=T?T===_?1:2:0;if(!E)return null;let C=m[T.id],{width:S,height:A}=e.domElement;T.target||(T.target=new s.WebGLRenderTarget(S,A,E===1?{colorSpace:s.SRGBColorSpace,depthBuffer:!1}:{depthTexture:new s.DepthTexture(S,A,s.UnsignedIntType)}));let R=T.target;(R.width!==S||R.height!==A)&&R.setSize(S,A),n.position.copy(T.p),n.quaternion.copy(v.quaternion),n.fov=v.fov;let F=e.getRenderTarget();e.setRenderTarget(R),e.setClearColor(0,0),E===1?C.draw(g,0,p,n,y):C.draw(g,x,0,0,p.hour,n),e.setRenderTarget(F);let k=C.cam;return r.surveyRGB.value=R.texture,r.surveyZ.value=E===1?C.depth():R.depthTexture,h.near=k.near*.001,r.surveyEye.value.copy(k.position),r.clipPlanes.value.set(k.near,k.far,0,0),r.normalView.value.setFromMatrix4(k.matrixWorld),r.pixelRay.value.set(1/k.projectionMatrix.elements[0],1/k.projectionMatrix.elements[5]),h}return{measure:c,toWorld:u,detail:f,floor:l,patches:t}}function Lf(s,e){let t=new s.Euler(0,0,0,"YXZ"),n=new s.Vector3,i=new s.Vector3,r=i.clone();function o(){t.setFromQuaternion(e.quaternion,"YXZ"),n.set(0,0,0)}function a(c,l,u){let{keys:h,dx:f,dy:d,pulse:m,dt:v}=c,g=T=>Number(h.has(T));t.y+=f+v*(g("ArrowLeft")-g("ArrowRight")),t.x=s.MathUtils.clamp(t.x+d+(g("ArrowUp")-g("ArrowDown"))*v,-Math.PI/2,Math.PI/2),t.z*=Math.exp(-3.8*v),e.quaternion.setFromEuler(t);let p=e.position,x=Math.max(0,p.y-l),b=(u==="forest"||u==="hall"?Math.min(.16,.0024+x*.42):Math.min(2.34,.007+x*.77))*(g("ShiftLeft")||g("ShiftRight")?4:1);i.set(0,0,-1).applyQuaternion(e.quaternion).multiplyScalar(g("KeyW")-g("KeyS")+m),r.set(1,0,0).applyQuaternion(e.quaternion),i.addScaledVector(r,g("KeyD")-g("KeyA")),i.y+=g("KeyE")-g("KeyQ"),n.lerp(i.multiplyScalar(b),1-Math.exp(-v*6)),p.addScaledVector(n,v),p.x=s.MathUtils.clamp(p.x,-11,83),p.z=s.MathUtils.clamp(p.z,-11,47.7),p.y=Math.min(p.y,9)}return{take:o,steer:a}}var oi={};B0(oi,{ACESFilmicToneMapping:()=>Cd,AddEquation:()=>xi,AddOperation:()=>Sd,AdditiveAnimationBlendMode:()=>Yh,AdditiveBlending:()=>zh,AgXToneMapping:()=>Pd,AlphaFormat:()=>qh,AlwaysCompare:()=>qd,AlwaysDepth:()=>qa,AlwaysStencilFunc:()=>Cl,AmbientLight:()=>La,AnimationAction:()=>Ha,AnimationClip:()=>$i,AnimationLoader:()=>Yl,AnimationMixer:()=>oh,AnimationObjectGroup:()=>rh,AnimationUtils:()=>Xl,ArcCurve:()=>$o,ArrayCamera:()=>Ba,ArrowHelper:()=>Ph,AttachedBindMode:()=>Tl,Audio:()=>Va,AudioAnalyser:()=>sh,AudioContext:()=>Xr,AudioListener:()=>nh,AudioLoader:()=>eh,AxesHelper:()=>Ih,BackSide:()=>jt,BasicDepthPacking:()=>Fd,BasicShadowMap:()=>Hp,BatchedMesh:()=>Ho,Bone:()=>Ar,BooleanKeyframeTrack:()=>Qn,Box2:()=>vh,Box3:()=>kt,Box3Helper:()=>Ch,BoxGeometry:()=>Wi,BoxHelper:()=>Th,BufferAttribute:()=>wt,BufferGeometry:()=>dt,BufferGeometryLoader:()=>Oa,ByteType:()=>Vh,Cache:()=>Vn,Camera:()=>Ms,CameraHelper:()=>Eh,CanvasTexture:()=>Wl,CapsuleGeometry:()=>Yo,CatmullRomCurve3:()=>jo,CineonToneMapping:()=>Td,CircleGeometry:()=>Zo,ClampToEdgeWrapping:()=>_n,Clock:()=>ka,Color:()=>Ze,ColorKeyframeTrack:()=>Hr,ColorManagement:()=>xt,CompressedArrayTexture:()=>Gl,CompressedCubeTexture:()=>Hl,CompressedTexture:()=>Ss,CompressedTextureLoader:()=>Zl,ConeGeometry:()=>Pr,ConstantAlphaFactor:()=>Md,ConstantColorFactor:()=>yd,Controls:()=>Dh,CubeCamera:()=>Lo,CubeReflectionMapping:()=>ii,CubeRefractionMapping:()=>Si,CubeTexture:()=>qi,CubeTextureLoader:()=>Kl,CubeUVReflectionMapping:()=>Ps,CubicBezierCurve:()=>Ir,CubicBezierCurve3:()=>Qo,CubicInterpolant:()=>Sa,CullFaceBack:()=>Uh,CullFaceFront:()=>id,CullFaceFrontBack:()=>Gp,CullFaceNone:()=>nd,Curve:()=>mn,CurvePath:()=>ta,CustomBlending:()=>rd,CustomToneMapping:()=>Rd,CylinderGeometry:()=>Rr,Cylindrical:()=>mh,Data3DTexture:()=>yi,DataArrayTexture:()=>ys,DataTexture:()=>bn,DataTextureLoader:()=>Jl,DataUtils:()=>Il,DecrementStencilOp:()=>im,DecrementWrapStencilOp:()=>rm,DefaultLoadingManager:()=>Qd,DepthFormat:()=>gs,DepthStencilFormat:()=>Us,DepthTexture:()=>Tr,DetachedBindMode:()=>Ld,DirectionalLight:()=>Ia,DirectionalLightHelper:()=>Ah,DiscreteInterpolant:()=>Aa,DodecahedronGeometry:()=>Ko,DoubleSide:()=>Xn,DstAlphaFactor:()=>pd,DstColorFactor:()=>gd,DynamicCopyUsage:()=>_m,DynamicDrawUsage:()=>pm,DynamicReadUsage:()=>vm,EdgesGeometry:()=>Jo,EllipseCurve:()=>As,EqualCompare:()=>Vd,EqualDepth:()=>Ya,EqualStencilFunc:()=>lm,EquirectangularReflectionMapping:()=>Zr,EquirectangularRefractionMapping:()=>Kr,Euler:()=>fn,EventDispatcher:()=>wn,ExternalTexture:()=>Cr,ExtrudeGeometry:()=>ra,FileLoader:()=>Ln,Float16BufferAttribute:()=>zl,Float32BufferAttribute:()=>je,FloatType:()=>on,Fog:()=>Uo,FogExp2:()=>No,FramebufferTexture:()=>Vl,FrontSide:()=>jn,Frustum:()=>bi,FrustumArray:()=>Go,GLBufferAttribute:()=>uh,GLSL1:()=>bm,GLSL3:()=>Kh,GreaterCompare:()=>Gd,GreaterDepth:()=>Ka,GreaterEqualCompare:()=>Wd,GreaterEqualDepth:()=>Za,GreaterEqualStencilFunc:()=>fm,GreaterStencilFunc:()=>um,GridHelper:()=>wh,Group:()=>gi,HalfFloatType:()=>Ds,HemisphereLight:()=>Ta,HemisphereLightHelper:()=>bh,IcosahedronGeometry:()=>oa,ImageBitmapLoader:()=>Ql,ImageLoader:()=>ji,ImageUtils:()=>Io,IncrementStencilOp:()=>nm,IncrementWrapStencilOp:()=>sm,InstancedBufferAttribute:()=>Mi,InstancedBufferGeometry:()=>za,InstancedInterleavedBuffer:()=>hh,InstancedMesh:()=>Vo,Int16BufferAttribute:()=>Ul,Int32BufferAttribute:()=>Fl,Int8BufferAttribute:()=>Ll,IntType:()=>ja,InterleavedBuffer:()=>ws,InterleavedBufferAttribute:()=>Xi,Interpolant:()=>Yi,InterpolateDiscrete:()=>mr,InterpolateLinear:()=>Po,InterpolateSmooth:()=>So,InterpolationSamplingMode:()=>Am,InterpolationSamplingType:()=>Sm,InvertStencilOp:()=>om,KeepStencilOp:()=>zi,KeyframeTrack:()=>an,LOD:()=>Oo,LatheGeometry:()=>aa,Layers:()=>_s,LessCompare:()=>kd,LessDepth:()=>Xa,LessEqualCompare:()=>Zh,LessEqualDepth:()=>Vi,LessEqualStencilFunc:()=>hm,LessStencilFunc:()=>cm,Light:()=>Wn,LightProbe:()=>Ua,Line:()=>Hn,Line3:()=>xh,LineBasicMaterial:()=>Xt,LineCurve:()=>Lr,LineCurve3:()=>ea,LineDashedMaterial:()=>wa,LineLoop:()=>Wo,LineSegments:()=>An,LinearFilter:()=>Ut,LinearInterpolant:()=>Gr,LinearMipMapLinearFilter:()=>Yp,LinearMipMapNearestFilter:()=>Xp,LinearMipmapLinearFilter:()=>En,LinearMipmapNearestFilter:()=>Jr,LinearSRGBColorSpace:()=>Hi,LinearToneMapping:()=>Ad,LinearTransfer:()=>vr,Loader:()=>Yt,LoaderUtils:()=>qr,LoadingManager:()=>Wr,LoopOnce:()=>Dd,LoopPingPong:()=>Ud,LoopRepeat:()=>Nd,MOUSE:()=>kp,Material:()=>Vt,MaterialLoader:()=>Fa,MathUtils:()=>Em,Matrix2:()=>gh,Matrix3:()=>ut,Matrix4:()=>ot,MaxEquation:()=>ld,Mesh:()=>Lt,MeshBasicMaterial:()=>Gn,MeshDepthMaterial:()=>kr,MeshDistanceMaterial:()=>Vr,MeshLambertMaterial:()=>Ma,MeshMatcapMaterial:()=>ba,MeshNormalMaterial:()=>_a,MeshPhongMaterial:()=>xa,MeshPhysicalMaterial:()=>va,MeshStandardMaterial:()=>Br,MeshToonMaterial:()=>ya,MinEquation:()=>cd,MirroredRepeatWrapping:()=>pr,MixOperation:()=>wd,MultiplyBlending:()=>Bh,MultiplyOperation:()=>Yr,NearestFilter:()=>qt,NearestMipMapLinearFilter:()=>qp,NearestMipMapNearestFilter:()=>Wp,NearestMipmapLinearFilter:()=>Is,NearestMipmapNearestFilter:()=>kh,NeutralToneMapping:()=>Id,NeverCompare:()=>Bd,NeverDepth:()=>Wa,NeverStencilFunc:()=>am,NoBlending:()=>ti,NoColorSpace:()=>ri,NoToneMapping:()=>ni,NormalAnimationBlendMode:()=>Lc,NormalBlending:()=>ki,NotEqualCompare:()=>Hd,NotEqualDepth:()=>Ja,NotEqualStencilFunc:()=>dm,NumberKeyframeTrack:()=>Zi,Object3D:()=>bt,ObjectLoader:()=>jl,ObjectSpaceNormalMap:()=>Od,OctahedronGeometry:()=>zr,OneFactor:()=>ud,OneMinusConstantAlphaFactor:()=>bd,OneMinusConstantColorFactor:()=>_d,OneMinusDstAlphaFactor:()=>md,OneMinusDstColorFactor:()=>vd,OneMinusSrcAlphaFactor:()=>Ro,OneMinusSrcColorFactor:()=>fd,OrthographicCamera:()=>Rs,PCFShadowMap:()=>Fh,PCFSoftShadowMap:()=>sd,PMREMGenerator:()=>Nc,Path:()=>Es,PerspectiveCamera:()=>Nt,Plane:()=>On,PlaneGeometry:()=>Cs,PlaneHelper:()=>Rh,PointLight:()=>Pa,PointLightHelper:()=>Mh,Points:()=>qo,PointsMaterial:()=>Er,PolarGridHelper:()=>Sh,PolyhedronGeometry:()=>wi,PositionalAudio:()=>ih,PropertyBinding:()=>St,PropertyMixer:()=>Ga,QuadraticBezierCurve:()=>Dr,QuadraticBezierCurve3:()=>Nr,Quaternion:()=>Bt,QuaternionKeyframeTrack:()=>Ki,QuaternionLinearInterpolant:()=>Ea,RED_GREEN_RGTC2_Format:()=>Pc,RED_RGTC1_Format:()=>Cc,REVISION:()=>td,RGBADepthPacking:()=>zd,RGBAFormat:()=>$t,RGBAIntegerFormat:()=>ic,RGBA_ASTC_10x10_Format:()=>bc,RGBA_ASTC_10x5_Format:()=>yc,RGBA_ASTC_10x6_Format:()=>_c,RGBA_ASTC_10x8_Format:()=>Mc,RGBA_ASTC_12x10_Format:()=>wc,RGBA_ASTC_12x12_Format:()=>Sc,RGBA_ASTC_4x4_Format:()=>uc,RGBA_ASTC_5x4_Format:()=>dc,RGBA_ASTC_5x5_Format:()=>fc,RGBA_ASTC_6x5_Format:()=>pc,RGBA_ASTC_6x6_Format:()=>mc,RGBA_ASTC_8x5_Format:()=>gc,RGBA_ASTC_8x6_Format:()=>vc,RGBA_ASTC_8x8_Format:()=>xc,RGBA_BPTC_Format:()=>Ac,RGBA_ETC2_EAC_Format:()=>hc,RGBA_PVRTC_2BPPV1_Format:()=>ac,RGBA_PVRTC_4BPPV1_Format:()=>oc,RGBA_S3TC_DXT1_Format:()=>eo,RGBA_S3TC_DXT3_Format:()=>to,RGBA_S3TC_DXT5_Format:()=>no,RGBDepthPacking:()=>jp,RGBFormat:()=>Xh,RGBIntegerFormat:()=>Zp,RGB_BPTC_SIGNED_Format:()=>Ec,RGB_BPTC_UNSIGNED_Format:()=>Tc,RGB_ETC1_Format:()=>cc,RGB_ETC2_Format:()=>lc,RGB_PVRTC_2BPPV1_Format:()=>rc,RGB_PVRTC_4BPPV1_Format:()=>sc,RGB_S3TC_DXT1_Format:()=>Qr,RGDepthPacking:()=>Qp,RGFormat:()=>jr,RGIntegerFormat:()=>nc,RawShaderMaterial:()=>ga,Ray:()=>_i,Raycaster:()=>dh,RectAreaLight:()=>Da,RedFormat:()=>tc,RedIntegerFormat:()=>$r,ReinhardToneMapping:()=>Ed,RenderTarget:()=>Mr,RenderTarget3D:()=>ah,RepeatWrapping:()=>Gi,ReplaceStencilOp:()=>tm,ReverseSubtractEquation:()=>ad,RingGeometry:()=>ca,SIGNED_RED_GREEN_RGTC2_Format:()=>Ic,SIGNED_RED_RGTC1_Format:()=>Rc,SRGBColorSpace:()=>sn,SRGBTransfer:()=>At,Scene:()=>Fo,ShaderChunk:()=>pt,ShaderLib:()=>Yn,ShaderMaterial:()=>pn,ShadowMaterial:()=>ma,Shape:()=>$n,ShapeGeometry:()=>la,ShapePath:()=>Lh,ShapeUtils:()=>In,ShortType:()=>Gh,Skeleton:()=>ko,SkeletonHelper:()=>_h,SkinnedMesh:()=>Bo,Source:()=>kn,Sphere:()=>Ot,SphereGeometry:()=>Or,Spherical:()=>ph,SphericalHarmonics3:()=>Na,SplineCurve:()=>Ur,SpotLight:()=>Ra,SpotLightHelper:()=>yh,Sprite:()=>zo,SpriteMaterial:()=>Sr,SrcAlphaFactor:()=>Co,SrcAlphaSaturateFactor:()=>xd,SrcColorFactor:()=>dd,StaticCopyUsage:()=>ym,StaticDrawUsage:()=>xr,StaticReadUsage:()=>gm,StereoCamera:()=>th,StreamCopyUsage:()=>Mm,StreamDrawUsage:()=>mm,StreamReadUsage:()=>xm,StringKeyframeTrack:()=>ei,SubtractEquation:()=>od,SubtractiveBlending:()=>Oh,TOUCH:()=>Vp,TangentSpaceNormalMap:()=>Ai,TetrahedronGeometry:()=>ha,Texture:()=>It,TextureLoader:()=>$l,TextureUtils:()=>Nh,Timer:()=>fh,TimestampQuery:()=>wm,TorusGeometry:()=>ua,TorusKnotGeometry:()=>da,Triangle:()=>Bn,TriangleFanDrawMode:()=>$p,TriangleStripDrawMode:()=>Jp,TrianglesDrawMode:()=>Kp,TubeGeometry:()=>fa,UVMapping:()=>$a,Uint16BufferAttribute:()=>br,Uint32BufferAttribute:()=>wr,Uint8BufferAttribute:()=>Dl,Uint8ClampedBufferAttribute:()=>Nl,Uniform:()=>ch,UniformsGroup:()=>lh,UniformsLib:()=>qe,UniformsUtils:()=>Jd,UnsignedByteType:()=>Dn,UnsignedInt101111Type:()=>Wh,UnsignedInt248Type:()=>Ns,UnsignedInt5999Type:()=>Hh,UnsignedIntType:()=>si,UnsignedShort4444Type:()=>Qa,UnsignedShort5551Type:()=>ec,UnsignedShortType:()=>Ls,VSMShadowMap:()=>qn,Vector2:()=>Re,Vector3:()=>N,Vector4:()=>yt,VectorKeyframeTrack:()=>Ji,VideoFrameTexture:()=>kl,VideoTexture:()=>Xo,WebGL3DRenderTarget:()=>Pl,WebGLArrayRenderTarget:()=>Rl,WebGLCoordinateSystem:()=>dn,WebGLCubeRenderTarget:()=>Do,WebGLRenderTarget:()=>Sn,WebGLRenderer:()=>Uc,WebGLUtils:()=>u0,WebGPUCoordinateSystem:()=>vs,WebXRController:()=>bs,WireframeGeometry:()=>pa,WrapAroundEnding:()=>gr,ZeroCurvatureEnding:()=>Oi,ZeroFactor:()=>hd,ZeroSlopeEnding:()=>Bi,ZeroStencilOp:()=>em,createCanvasElement:()=>Zd});/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var td="180",kp={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Vp={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},nd=0,Uh=1,id=2,Gp=3,Hp=0,Fh=1,sd=2,qn=3,jn=0,jt=1,Xn=2,ti=0,ki=1,zh=2,Oh=3,Bh=4,rd=5,xi=100,od=101,ad=102,cd=103,ld=104,hd=200,ud=201,dd=202,fd=203,Co=204,Ro=205,pd=206,md=207,gd=208,vd=209,xd=210,yd=211,_d=212,Md=213,bd=214,Wa=0,qa=1,Xa=2,Vi=3,Ya=4,Za=5,Ka=6,Ja=7,Yr=0,wd=1,Sd=2,ni=0,Ad=1,Ed=2,Td=3,Cd=4,Rd=5,Pd=6,Id=7,Tl="attached",Ld="detached",$a=300,ii=301,Si=302,Zr=303,Kr=304,Ps=306,Gi=1e3,_n=1001,pr=1002,qt=1003,kh=1004,Wp=1004,Is=1005,qp=1005,Ut=1006,Jr=1007,Xp=1007,En=1008,Yp=1008,Dn=1009,Vh=1010,Gh=1011,Ls=1012,ja=1013,si=1014,on=1015,Ds=1016,Qa=1017,ec=1018,Ns=1020,Hh=35902,Wh=35899,qh=1021,Xh=1022,$t=1023,gs=1026,Us=1027,tc=1028,$r=1029,jr=1030,nc=1031,Zp=1032,ic=1033,Qr=33776,eo=33777,to=33778,no=33779,sc=35840,rc=35841,oc=35842,ac=35843,cc=36196,lc=37492,hc=37496,uc=37808,dc=37809,fc=37810,pc=37811,mc=37812,gc=37813,vc=37814,xc=37815,yc=37816,_c=37817,Mc=37818,bc=37819,wc=37820,Sc=37821,Ac=36492,Ec=36494,Tc=36495,Cc=36283,Rc=36284,Pc=36285,Ic=36286,Dd=2200,Nd=2201,Ud=2202,mr=2300,Po=2301,So=2302,Oi=2400,Bi=2401,gr=2402,Lc=2500,Yh=2501,Kp=0,Jp=1,$p=2,Fd=3200,zd=3201,jp=3202,Qp=3203,Ai=0,Od=1,ri="",sn="srgb",Hi="srgb-linear",vr="linear",At="srgb",em=0,zi=7680,tm=7681,nm=7682,im=7683,sm=34055,rm=34056,om=5386,am=512,cm=513,lm=514,hm=515,um=516,dm=517,fm=518,Cl=519,Bd=512,kd=513,Vd=514,Zh=515,Gd=516,Hd=517,Wd=518,qd=519,xr=35044,pm=35048,mm=35040,gm=35045,vm=35049,xm=35041,ym=35046,_m=35050,Mm=35042,bm="100",Kh="300 es",dn=2e3,vs=2001,wm={COMPUTE:"compute",RENDER:"render"},Sm={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},Am={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},wn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Df=1234567,ms=Math.PI/180,xs=180/Math.PI;function Mn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[s&255]+Zt[s>>8&255]+Zt[s>>16&255]+Zt[s>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function at(s,e,t){return Math.max(e,Math.min(t,s))}function Xd(s,e){return(s%e+e)%e}function G0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function H0(s,e,t){return s!==e?(t-s)/(e-s):0}function Ao(s,e,t){return(1-t)*s+t*e}function W0(s,e,t,n){return Ao(s,e,1-Math.exp(-t*n))}function q0(s,e=1){return e-Math.abs(Xd(s,e*2)-e)}function X0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Y0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Z0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function K0(s,e){return s+Math.random()*(e-s)}function J0(s){return s*(.5-Math.random())}function $0(s){s!==void 0&&(Df=s);let e=Df+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function j0(s){return s*ms}function Q0(s){return s*xs}function e1(s){return(s&s-1)===0&&s!==0}function t1(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function n1(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function i1(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*h,c*f,a*l);break;case"YZY":s.set(c*f,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*f,a*u,a*l);break;case"XZX":s.set(a*u,c*m,c*d,a*l);break;case"YXY":s.set(c*d,a*u,c*m,a*l);break;case"ZYZ":s.set(c*m,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function rn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ft(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Em={DEG2RAD:ms,RAD2DEG:xs,generateUUID:Mn,clamp:at,euclideanModulo:Xd,mapLinear:G0,inverseLerp:H0,lerp:Ao,damp:W0,pingpong:q0,smoothstep:X0,smootherstep:Y0,randInt:Z0,randFloat:K0,randFloatSpread:J0,seededRandom:$0,degToRad:j0,radToDeg:Q0,isPowerOfTwo:e1,ceilPowerOfTwo:t1,floorPowerOfTwo:n1,setQuaternionFromProperEuler:i1,normalize:ft,denormalize:rn},Re=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(h!==v||c!==f||l!==d||u!==m){let g=1-a,p=c*f+l*d+u*m+h*v,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let b=Math.sqrt(y),T=Math.atan2(b,p*x);g=Math.sin(g*T)/b,a=Math.sin(a*T)/b}let _=a*x;if(c=c*g+f*_,l=l*g+d*_,u=u*g+m*_,h=h*g+v*_,g===1-a){let b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*h+c*d-l*f,e[t+1]=c*m+u*f+l*h-a*d,e[t+2]=l*m+u*d+a*f-c*h,e[t+3]=u*m-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(r/2),f=c(n/2),d=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=i+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ru.copy(this).projectOnVector(e),this.sub(ru)}reflect(e){return this.sub(ru.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ru=new N,Nf=new Bt,ut=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],v=i[0],g=i[3],p=i[6],x=i[1],y=i[4],_=i[7],b=i[2],T=i[5],E=i[8];return r[0]=o*v+a*x+c*b,r[3]=o*g+a*y+c*T,r[6]=o*p+a*_+c*E,r[1]=l*v+u*x+h*b,r[4]=l*g+u*y+h*T,r[7]=l*p+u*_+h*E,r[2]=f*v+d*x+m*b,r[5]=f*g+d*y+m*T,r[8]=f*p+d*_+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,m=t*h+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=h*v,e[1]=(i*l-u*n)*v,e[2]=(a*n-i*o)*v,e[3]=f*v,e[4]=(u*t-i*c)*v,e[5]=(i*r-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ou.makeScale(e,t)),this}rotate(e){return this.premultiply(ou.makeRotation(-e)),this}translate(e,t){return this.premultiply(ou.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ou=new ut;function Yd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var s1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function dr(s,e){return new s1[s](e)}function yr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Zd(){let s=yr("canvas");return s.style.display="block",s}var Uf={};function _r(s){s in Uf||(Uf[s]=!0,console.warn(s))}function Tm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ff=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zf=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function r1(){let s={enabled:!0,workingColorSpace:Hi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===At&&(i.r=vi(i.r),i.g=vi(i.g),i.b=vi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(i.r=fr(i.r),i.g=fr(i.g),i.b=fr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ri?vr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return _r("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return _r("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Hi]:{primaries:e,whitePoint:n,transfer:vr,toXYZ:Ff,fromXYZ:zf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:n,transfer:At,toXYZ:Ff,fromXYZ:zf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),s}var xt=r1();function vi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function fr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Xs,Io=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xs===void 0&&(Xs=yr("canvas")),Xs.width=e.width,Xs.height=e.height;let i=Xs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=vi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},o1=0,kn=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=Mn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(au(i[o].image)):r.push(au(i[o]))}else r=au(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function au(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Io.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var a1=0,cu=new N,It=class s extends wn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=_n,i=_n,r=Ut,o=En,a=$t,c=Dn,l=s.DEFAULT_ANISOTROPY,u=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=Mn(),this.name="",this.source=new kn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(cu).x}get height(){return this.source.getSize(cu).y}get depth(){return this.source.getSize(cu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$a)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gi:e.x=e.x-Math.floor(e.x);break;case _n:e.x=e.x<0?0:1;break;case pr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gi:e.y=e.y-Math.floor(e.y);break;case _n:e.y=e.y<0?0:1;break;case pr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=$a;It.DEFAULT_ANISOTROPY=1;var yt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(d+1)/2,b=(p+1)/2,T=(u+f)/4,E=(h+v)/4,C=(m+g)/4;return y>_&&y>b?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=T/n,r=E/n):_>b?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=T/i,r=C/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=E/r,i=C/r),this.set(n,i,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(h-v)/x,this.z=(f-u)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mr=class extends wn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new It(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new kn(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends Mr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ys=class extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=qt,this.minFilter=qt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Rl=class extends Sn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new ys(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},yi=class extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=qt,this.minFilter=qt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pl=class extends Sn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new yi(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},kt=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bc.copy(n.boundingBox)),Bc.applyMatrix4(e.matrixWorld),this.union(Bc)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lo),kc.subVectors(this.max,lo),Ys.subVectors(e.a,lo),Zs.subVectors(e.b,lo),Ks.subVectors(e.c,lo),Pi.subVectors(Zs,Ys),Ii.subVectors(Ks,Zs),ns.subVectors(Ys,Ks);let t=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-ns.z,ns.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,ns.z,0,-ns.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-ns.y,ns.x,0];return!lu(t,Ys,Zs,Ks,kc)||(t=[1,0,0,0,1,0,0,0,1],!lu(t,Ys,Zs,Ks,kc))?!1:(Vc.crossVectors(Pi,Ii),t=[Vc.x,Vc.y,Vc.z],lu(t,Ys,Zs,Ks,kc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},li=[new N,new N,new N,new N,new N,new N,new N,new N],Un=new N,Bc=new kt,Ys=new N,Zs=new N,Ks=new N,Pi=new N,Ii=new N,ns=new N,lo=new N,kc=new N,Vc=new N,is=new N;function lu(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){is.fromArray(s,r);let a=i.x*Math.abs(is.x)+i.y*Math.abs(is.y)+i.z*Math.abs(is.z),c=e.dot(is),l=t.dot(is),u=n.dot(is);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var c1=new kt,ho=new N,hu=new N,Ot=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):c1.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ho,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(hu)),this.expandByPoint(ho.copy(e.center).sub(hu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hi=new N,uu=new N,Gc=new N,Li=new N,du=new N,Hc=new N,fu=new N,_i=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){uu.copy(e).add(t).multiplyScalar(.5),Gc.copy(t).sub(e).normalize(),Li.copy(this.origin).sub(uu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Gc),a=Li.dot(this.direction),c=-Li.dot(Gc),l=Li.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*c-a,f=o*a-c,m=r*u,h>=0)if(f>=-m)if(f<=m){let v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(uu).addScaledVector(Gc,f),d}intersectSphere(e,t){hi.subVectors(e.center,this.origin);let n=hi.dot(this.direction),i=hi.dot(hi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,i,r){du.subVectors(t,e),Hc.subVectors(n,e),fu.crossVectors(du,Hc);let o=this.direction.dot(fu),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,e);let c=a*this.direction.dot(Hc.crossVectors(Li,Hc));if(c<0)return null;let l=a*this.direction.dot(du.cross(Li));if(l<0||c+l>o)return null;let u=-a*Li.dot(fu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class s{constructor(e,t,n,i,r,o,a,c,l,u,h,f,d,m,v,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,h,f,d,m,v,g)}set(e,t,n,i,r,o,a,c,l,u,h,f,d,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Js.setFromMatrixColumn(e,0).length(),r=1/Js.setFromMatrixColumn(e,1).length(),o=1/Js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,m=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+m*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,m=l*u,v=l*h;t[0]=f+v*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,m=l*u,v=l*h;t[0]=f-v*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,m=a*u,v=a*h;t[0]=c*u,t[4]=m*l-d,t[8]=f*l+v,t[1]=c*h,t[5]=v*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=v-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+m,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(l1,e,h1)}lookAt(e,t,n){let i=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Di.crossVectors(n,xn),Di.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Di.crossVectors(n,xn)),Di.normalize(),Wc.crossVectors(xn,Di),i[0]=Di.x,i[4]=Wc.x,i[8]=xn.x,i[1]=Di.y,i[5]=Wc.y,i[9]=xn.y,i[2]=Di.z,i[6]=Wc.z,i[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],x=n[3],y=n[7],_=n[11],b=n[15],T=i[0],E=i[4],C=i[8],S=i[12],A=i[1],R=i[5],F=i[9],k=i[13],H=i[2],Z=i[6],ee=i[10],ce=i[14],Y=i[3],B=i[7],q=i[11],J=i[15];return r[0]=o*T+a*A+c*H+l*Y,r[4]=o*E+a*R+c*Z+l*B,r[8]=o*C+a*F+c*ee+l*q,r[12]=o*S+a*k+c*ce+l*J,r[1]=u*T+h*A+f*H+d*Y,r[5]=u*E+h*R+f*Z+d*B,r[9]=u*C+h*F+f*ee+d*q,r[13]=u*S+h*k+f*ce+d*J,r[2]=m*T+v*A+g*H+p*Y,r[6]=m*E+v*R+g*Z+p*B,r[10]=m*C+v*F+g*ee+p*q,r[14]=m*S+v*k+g*ce+p*J,r[3]=x*T+y*A+_*H+b*Y,r[7]=x*E+y*R+_*Z+b*B,r[11]=x*C+y*F+_*ee+b*q,r[15]=x*S+y*k+_*ce+b*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+r*c*h-i*l*h-r*a*f+n*l*f+i*a*d-n*c*d)+v*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*u-r*c*u)+g*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-i*a*u-t*c*h+t*a*f+i*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],x=h*g*l-v*f*l+v*c*d-a*g*d-h*c*p+a*f*p,y=m*f*l-u*g*l-m*c*d+o*g*d+u*c*p-o*f*p,_=u*v*l-m*h*l+m*a*d-o*v*d-u*a*p+o*h*p,b=m*h*c-u*v*c-m*a*f+o*v*f+u*a*g-o*h*g,T=t*x+n*y+i*_+r*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return e[0]=x*E,e[1]=(v*f*r-h*g*r-v*i*d+n*g*d+h*i*p-n*f*p)*E,e[2]=(a*g*r-v*c*r+v*i*l-n*g*l-a*i*p+n*c*p)*E,e[3]=(h*c*r-a*f*r-h*i*l+n*f*l+a*i*d-n*c*d)*E,e[4]=y*E,e[5]=(u*g*r-m*f*r+m*i*d-t*g*d-u*i*p+t*f*p)*E,e[6]=(m*c*r-o*g*r-m*i*l+t*g*l+o*i*p-t*c*p)*E,e[7]=(o*f*r-u*c*r+u*i*l-t*f*l-o*i*d+t*c*d)*E,e[8]=_*E,e[9]=(m*h*r-u*v*r-m*n*d+t*v*d+u*n*p-t*h*p)*E,e[10]=(o*v*r-m*a*r+m*n*l-t*v*l-o*n*p+t*a*p)*E,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*E,e[12]=b*E,e[13]=(u*v*i-m*h*i+m*n*f-t*v*f-u*n*g+t*h*g)*E,e[14]=(m*a*i-o*v*i-m*n*c+t*v*c+o*n*g-t*a*g)*E,e[15]=(o*h*i-u*a*i+u*n*c-t*h*c-o*n*f+t*a*f)*E,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,m=r*h,v=o*u,g=o*h,p=a*h,x=c*l,y=c*u,_=c*h,b=n.x,T=n.y,E=n.z;return i[0]=(1-(v+p))*b,i[1]=(d+_)*b,i[2]=(m-y)*b,i[3]=0,i[4]=(d-_)*T,i[5]=(1-(f+p))*T,i[6]=(g+x)*T,i[7]=0,i[8]=(m+y)*E,i[9]=(g-x)*E,i[10]=(1-(f+v))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Js.set(i[0],i[1],i[2]).length(),o=Js.set(i[4],i[5],i[6]).length(),a=Js.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Fn.copy(this);let l=1/r,u=1/o,h=1/a;return Fn.elements[0]*=l,Fn.elements[1]*=l,Fn.elements[2]*=l,Fn.elements[4]*=u,Fn.elements[5]*=u,Fn.elements[6]*=u,Fn.elements[8]*=h,Fn.elements[9]*=h,Fn.elements[10]*=h,t.setFromRotationMatrix(Fn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=dn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),m,v;if(c)m=r/(o-r),v=o*r/(o-r);else if(a===dn)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===vs)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=dn,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),m,v;if(c)m=1/(o-r),v=o/(o-r);else if(a===dn)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===vs)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Js=new N,Fn=new ot,l1=new N(0,0,0),h1=new N(1,1,1),Di=new N,Wc=new N,xn=new N,Of=new ot,Bf=new Bt,fn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(at(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Of.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Of,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bf.setFromEuler(this),this.setFromQuaternion(Bf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var _s=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},u1=0,kf=new N,$s=new Bt,ui=new ot,qc=new N,uo=new N,d1=new N,f1=new Bt,Vf=new N(1,0,0),Gf=new N(0,1,0),Hf=new N(0,0,1),Wf={type:"added"},p1={type:"removed"},js={type:"childadded",child:null},pu={type:"childremoved",child:null},bt=class s extends wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u1++}),this.uuid=Mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new N,t=new fn,n=new Bt,i=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ot},normalMatrix:{value:new ut}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(Vf,e)}rotateY(e){return this.rotateOnAxis(Gf,e)}rotateZ(e){return this.rotateOnAxis(Hf,e)}translateOnAxis(e,t){return kf.copy(e).applyQuaternion(this.quaternion),this.position.add(kf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vf,e)}translateY(e){return this.translateOnAxis(Gf,e)}translateZ(e){return this.translateOnAxis(Hf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qc.copy(e):qc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(uo,qc,this.up):ui.lookAt(qc,uo,this.up),this.quaternion.setFromRotationMatrix(ui),i&&(ui.extractRotation(i.matrixWorld),$s.setFromRotationMatrix(ui),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wf),js.child=e,this.dispatchEvent(js),js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(p1),pu.child=e,this.dispatchEvent(pu),pu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wf),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,e,d1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,f1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};bt.DEFAULT_UP=new N(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=new N,di=new N,mu=new N,fi=new N,Qs=new N,er=new N,qf=new N,gu=new N,vu=new N,xu=new N,yu=new yt,_u=new yt,Mu=new yt,Bn=class s{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),zn.subVectors(e,t),i.cross(zn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){zn.subVectors(i,t),di.subVectors(n,t),mu.subVectors(e,t);let o=zn.dot(zn),a=zn.dot(di),c=zn.dot(mu),l=di.dot(di),u=di.dot(mu),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,m=(o*u-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fi.x),c.addScaledVector(o,fi.y),c.addScaledVector(a,fi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return yu.setScalar(0),_u.setScalar(0),Mu.setScalar(0),yu.fromBufferAttribute(e,t),_u.fromBufferAttribute(e,n),Mu.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(yu,r.x),o.addScaledVector(_u,r.y),o.addScaledVector(Mu,r.z),o}static isFrontFacing(e,t,n,i){return zn.subVectors(n,t),di.subVectors(e,t),zn.cross(di).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),zn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Qs.subVectors(i,n),er.subVectors(r,n),gu.subVectors(e,n);let c=Qs.dot(gu),l=er.dot(gu);if(c<=0&&l<=0)return t.copy(n);vu.subVectors(e,i);let u=Qs.dot(vu),h=er.dot(vu);if(u>=0&&h<=u)return t.copy(i);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Qs,o);xu.subVectors(e,r);let d=Qs.dot(xu),m=er.dot(xu);if(m>=0&&d<=m)return t.copy(r);let v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(er,a);let g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return qf.subVectors(r,i),a=(h-u)/(h-u+(d-m)),t.copy(i).addScaledVector(qf,a);let p=1/(g+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(Qs,o).addScaledVector(er,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},Xc={h:0,s:0,l:0};function bu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=xt.workingColorSpace){if(e=Xd(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=bu(o,r,e+1/3),this.g=bu(o,r,e),this.b=bu(o,r,e-1/3)}return xt.colorSpaceToWorking(this,i),this}setStyle(e,t=sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let n=Cm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return xt.workingToColorSpace(Kt.copy(this),e),Math.round(at(Kt.r*255,0,255))*65536+Math.round(at(Kt.g*255,0,255))*256+Math.round(at(Kt.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(Kt.copy(this),t);let n=Kt.r,i=Kt.g,r=Kt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=sn){xt.workingToColorSpace(Kt.copy(this),e);let t=Kt.r,n=Kt.g,i=Kt.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(Xc);let n=Ao(Ni.h,Xc.h,t),i=Ao(Ni.s,Xc.s,t),r=Ao(Ni.l,Xc.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new Ze;Ze.NAMES=Cm;var m1=0,Vt=class extends wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=Mn(),this.name="",this.type="Material",this.blending=ki,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Co,this.blendDst=Ro,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zi,this.stencilZFail=zi,this.stencilZPass=zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ki&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Co&&(n.blendSrc=this.blendSrc),this.blendDst!==Ro&&(n.blendDst=this.blendDst),this.blendEquation!==xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Gn=class extends Vt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Yr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mi=g1();function g1(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function un(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=at(s,-65504,65504),mi.floatView[0]=s;let e=mi.uint32View[0],t=e>>23&511;return mi.baseTable[t]+((e&8388607)>>mi.shiftTable[t])}function bo(s){let e=s>>10;return mi.uint32View[0]=mi.mantissaTable[mi.offsetTable[e]+(s&1023)]+mi.exponentTable[e],mi.floatView[0]}var Il=class{static toHalfFloat(e){return un(e)}static fromHalfFloat(e){return bo(e)}},zt=new N,Yc=new Re,v1=0,wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:v1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xr,this.updateRanges=[],this.gpuType=on,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yc.fromBufferAttribute(this,t),Yc.applyMatrix3(e),this.setXY(t,Yc.x,Yc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=rn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=rn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=rn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=rn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=rn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xr&&(e.usage=this.usage),e}},Ll=class extends wt{constructor(e,t,n){super(new Int8Array(e),t,n)}},Dl=class extends wt{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Nl=class extends wt{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},Ul=class extends wt{constructor(e,t,n){super(new Int16Array(e),t,n)}},br=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Fl=class extends wt{constructor(e,t,n){super(new Int32Array(e),t,n)}},wr=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},zl=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=bo(this.array[e*this.itemSize]);return this.normalized&&(t=rn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=un(t),this}getY(e){let t=bo(this.array[e*this.itemSize+1]);return this.normalized&&(t=rn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=un(t),this}getZ(e){let t=bo(this.array[e*this.itemSize+2]);return this.normalized&&(t=rn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=un(t),this}getW(e){let t=bo(this.array[e*this.itemSize+3]);return this.normalized&&(t=rn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=un(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=un(t),this.array[e+1]=un(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.array[e+0]=un(t),this.array[e+1]=un(n),this.array[e+2]=un(i),this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.array[e+0]=un(t),this.array[e+1]=un(n),this.array[e+2]=un(i),this.array[e+3]=un(r),this}},je=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},x1=0,Pn=new ot,wu=new bt,tr=new N,yn=new kt,fo=new kt,Wt=new N,dt=class s extends wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=Mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yd(e)?wr:br)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,n){return Pn.makeTranslation(e,t,n),this.applyMatrix4(Pn),this}scale(e,t,n){return Pn.makeScale(e,t,n),this.applyMatrix4(Pn),this}lookAt(e){return wu.lookAt(e),wu.updateMatrix(),this.applyMatrix4(wu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ot);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];fo.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(yn.min,fo.min),yn.expandByPoint(Wt),Wt.addVectors(yn.max,fo.max),yn.expandByPoint(Wt)):(yn.expandByPoint(fo.min),yn.expandByPoint(fo.max))}yn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Wt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Wt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Wt.fromBufferAttribute(a,l),c&&(tr.fromBufferAttribute(e,l),Wt.add(tr)),i=Math.max(i,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new N,c[C]=new N;let l=new N,u=new N,h=new N,f=new Re,d=new Re,m=new Re,v=new N,g=new N;function p(C,S,A){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,A),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,S),m.fromBufferAttribute(r,A),u.sub(l),h.sub(l),d.sub(f),m.sub(f);let R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(R),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(R),a[C].add(v),a[S].add(v),a[A].add(v),c[C].add(g),c[S].add(g),c[A].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,S=x.length;C<S;++C){let A=x[C],R=A.start,F=A.count;for(let k=R,H=R+F;k<H;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let y=new N,_=new N,b=new N,T=new N;function E(C){b.fromBufferAttribute(i,C),T.copy(b);let S=a[C];y.copy(S),y.sub(b.multiplyScalar(b.dot(S))).normalize(),_.crossVectors(T,S);let R=_.dot(c[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,R)}for(let C=0,S=x.length;C<S;++C){let A=x[C],R=A.start,F=A.count;for(let k=R,H=R+F;k<H;k+=3)E(e.getX(k+0)),E(e.getX(k+1)),E(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new N,r=new N,o=new N,a=new N,c=new N,l=new N,u=new N,h=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new wt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xf=new ot,ss=new _i,Zc=new Ot,Yf=new N,Kc=new N,Jc=new N,$c=new N,Su=new N,jc=new N,Zf=new N,Qc=new N,Lt=class extends bt{constructor(e=new dt,t=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){jc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Su.fromBufferAttribute(h,e),o?jc.addScaledVector(Su,u):jc.addScaledVector(Su.sub(t),u))}t.add(jc)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zc.copy(n.boundingSphere),Zc.applyMatrix4(r),ss.copy(e.ray).recast(e.near),!(Zc.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Zc,Yf)===null||ss.origin.distanceToSquared(Yf)>(e.far-e.near)**2))&&(Xf.copy(r).invert(),ss.copy(e.ray).applyMatrix4(Xf),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=x,b=y;_<b;_+=3){let T=a.getX(_),E=a.getX(_+1),C=a.getX(_+2);i=el(this,p,e,n,l,u,h,T,E,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let x=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);i=el(this,o,e,n,l,u,h,x,y,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),y=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=x,b=y;_<b;_+=3){let T=_,E=_+1,C=_+2;i=el(this,p,e,n,l,u,h,T,E,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let x=g,y=g+1,_=g+2;i=el(this,o,e,n,l,u,h,x,y,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function y1(s,e,t,n,i,r,o,a){let c;if(e.side===jt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===jn,a),c===null)return null;Qc.copy(a),Qc.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Qc);return l<t.near||l>t.far?null:{distance:l,point:Qc.clone(),object:s}}function el(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Kc),s.getVertexPosition(c,Jc),s.getVertexPosition(l,$c);let u=y1(s,e,t,n,Kc,Jc,$c,Zf);if(u){let h=new N;Bn.getBarycoord(Zf,Kc,Jc,$c,h),i&&(u.uv=Bn.getInterpolatedAttribute(i,a,c,l,h,new Re)),r&&(u.uv1=Bn.getInterpolatedAttribute(r,a,c,l,h,new Re)),o&&(u.normal=Bn.getInterpolatedAttribute(o,a,c,l,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new N,materialIndex:0};Bn.getNormal(Kc,Jc,$c,f.normal),u.face=f,u.barycoord=h}return u}var Wi=class s extends dt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(h,2));function m(v,g,p,x,y,_,b,T,E,C,S){let A=_/E,R=b/C,F=_/2,k=b/2,H=T/2,Z=E+1,ee=C+1,ce=0,Y=0,B=new N;for(let q=0;q<ee;q++){let J=q*R-k;for(let ae=0;ae<Z;ae++){let te=ae*A-F;B[v]=te*x,B[g]=J*y,B[p]=H,l.push(B.x,B.y,B.z),B[v]=0,B[g]=0,B[p]=T>0?1:-1,u.push(B.x,B.y,B.z),h.push(ae/E),h.push(1-q/C),ce+=1}}for(let q=0;q<C;q++)for(let J=0;J<E;J++){let ae=f+J+Z*q,te=f+J+Z*(q+1),ne=f+(J+1)+Z*(q+1),ge=f+(J+1)+Z*q;c.push(ae,te,ge),c.push(te,ne,ge),Y+=6}a.addGroup(d,Y,S),d+=Y,f+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Qt(s){let e={};for(let t=0;t<s.length;t++){let n=Fs(s[t]);for(let i in n)e[i]=n[i]}return e}function _1(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Kd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var Jd={clone:Fs,merge:Qt},M1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends Vt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=M1,this.fragmentShader=b1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=_1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ms=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new N,Kf=new Re,Jf=new Re,Nt=class extends Ms{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ms*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xs*2*Math.atan(Math.tan(ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,Kf,Jf),t.subVectors(Jf,Kf)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ms*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},nr=-90,ir=1,Lo=class extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Nt(nr,ir,e,t);i.layers=this.layers,this.add(i);let r=new Nt(nr,ir,e,t);r.layers=this.layers,this.add(r);let o=new Nt(nr,ir,e,t);o.layers=this.layers,this.add(o);let a=new Nt(nr,ir,e,t);a.layers=this.layers,this.add(a);let c=new Nt(nr,ir,e,t);c.layers=this.layers,this.add(c);let l=new Nt(nr,ir,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===dn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},qi=class extends It{constructor(e=[],t=ii,n,i,r,o,a,c,l,u){super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Do=class extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new qi(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Wi(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:ti});r.uniforms.tEquirect.value=t;let o=new Lt(i,r),a=t.minFilter;return t.minFilter===En&&(t.minFilter=Ut),new Lo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},gi=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},w1={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(w1)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},No=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ze(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Uo=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ze(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fo=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ws=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xr,this.updateRanges=[],this.version=0,this.uuid=Mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},nn=new N,Xi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=rn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=rn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=rn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=rn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=rn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Sr=class extends Vt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sr,po=new N,rr=new N,or=new N,ar=new Re,mo=new Re,Rm=new ot,tl=new N,go=new N,nl=new N,$f=new Re,Au=new Re,jf=new Re,zo=class extends bt{constructor(e=new Sr){if(super(),this.isSprite=!0,this.type="Sprite",sr===void 0){sr=new dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ws(t,5);sr.setIndex([0,1,2,0,2,3]),sr.setAttribute("position",new Xi(n,3,0,!1)),sr.setAttribute("uv",new Xi(n,2,3,!1))}this.geometry=sr,this.material=e,this.center=new Re(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rr.setFromMatrixScale(this.matrixWorld),Rm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),or.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rr.multiplyScalar(-or.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;il(tl.set(-.5,-.5,0),or,o,rr,i,r),il(go.set(.5,-.5,0),or,o,rr,i,r),il(nl.set(.5,.5,0),or,o,rr,i,r),$f.set(0,0),Au.set(1,0),jf.set(1,1);let a=e.ray.intersectTriangle(tl,go,nl,!1,po);if(a===null&&(il(go.set(-.5,.5,0),or,o,rr,i,r),Au.set(0,1),a=e.ray.intersectTriangle(tl,nl,go,!1,po),a===null))return;let c=e.ray.origin.distanceTo(po);c<e.near||c>e.far||t.push({distance:c,point:po.clone(),uv:Bn.getInterpolation(po,tl,go,nl,$f,Au,jf,new Re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function il(s,e,t,n,i,r){ar.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(mo.x=r*ar.x-i*ar.y,mo.y=i*ar.x+r*ar.y):mo.copy(ar),s.copy(e),s.x+=mo.x,s.y+=mo.y,s.applyMatrix4(Rm)}var sl=new N,Qf=new N,Oo=class extends bt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){sl.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(sl);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){sl.setFromMatrixPosition(e.matrixWorld),Qf.setFromMatrixPosition(this.matrixWorld);let n=sl.distanceTo(Qf)/e.zoom;t[0].object.visible=!0;let i,r;for(i=1,r=t.length;i<r;i++){let o=t[i].distance;if(t[i].object.visible&&(o-=o*t[i].hysteresis),n>=o)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let o=n[i];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}},ep=new N,tp=new yt,np=new yt,S1=new N,ip=new ot,rl=new N,Eu=new Ot,sp=new ot,Tu=new _i,Bo=class extends Lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tl,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new kt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rl),this.boundingBox.expandByPoint(rl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ot),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rl),this.boundingSphere.expandByPoint(rl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eu.copy(this.boundingSphere),Eu.applyMatrix4(i),e.ray.intersectsSphere(Eu)!==!1&&(sp.copy(i).invert(),Tu.copy(e.ray).applyMatrix4(sp),!(this.boundingBox!==null&&Tu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Tu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Tl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ld?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;tp.fromBufferAttribute(i.attributes.skinIndex,e),np.fromBufferAttribute(i.attributes.skinWeight,e),ep.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=np.getComponent(r);if(o!==0){let a=tp.getComponent(r);ip.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(S1.copy(ep).applyMatrix4(ip),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ar=class extends bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},bn=class extends It{constructor(e=null,t=1,n=1,i,r,o,a,c,l=qt,u=qt,h,f){super(null,o,a,c,l,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rp=new ot,A1=new ot,ko=class s{constructor(e=[],t=[]){this.uuid=Mn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ot;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:A1;rp.multiplyMatrices(a,t[r]),rp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new bn(t,e,e,$t,on);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ar),this.bones.push(o),this.boneInverses.push(new ot().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Mi=class extends wt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cr=new ot,op=new ot,ol=[],ap=new kt,E1=new ot,vo=new Lt,xo=new Ot,Vo=class extends Lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,E1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),ap.copy(e.boundingBox).applyMatrix4(cr),this.boundingBox.union(ap)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ot),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),xo.copy(e.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(vo.geometry=this.geometry,vo.material=this.material,vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xo.copy(this.boundingSphere),xo.applyMatrix4(n),e.ray.intersectsSphere(xo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,cr),op.multiplyMatrices(n,cr),vo.matrixWorld=op,vo.raycast(e,ol);for(let o=0,a=ol.length;o<a;o++){let c=ol[o];c.instanceId=r,c.object=this,t.push(c)}ol.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new bn(new Float32Array(i*this.count),i,this.count,tc,on));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cu=new N,T1=new N,C1=new ut,On=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Cu.subVectors(n,t).cross(T1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Cu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||C1.getNormalMatrix(e),i=this.coplanarPoint(Cu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},rs=new Ot,R1=new Re(.5,.5),al=new N,bi=class{constructor(e=new On,t=new On,n=new On,i=new On,r=new On,o=new On){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=dn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],v=r[9],g=r[10],p=r[11],x=r[12],y=r[13],_=r[14],b=r[15];if(i[0].setComponents(l-o,d-u,p-m,b-x).normalize(),i[1].setComponents(l+o,d+u,p+m,b+x).normalize(),i[2].setComponents(l+a,d+h,p+v,b+y).normalize(),i[3].setComponents(l-a,d-h,p-v,b-y).normalize(),n)i[4].setComponents(c,f,g,_).normalize(),i[5].setComponents(l-c,d-f,p-g,b-_).normalize();else if(i[4].setComponents(l-c,d-f,p-g,b-_).normalize(),t===dn)i[5].setComponents(l+c,d+f,p+g,b+_).normalize();else if(t===vs)i[5].setComponents(c,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){rs.center.set(0,0,0);let t=R1.distanceTo(e.center);return rs.radius=.7071067811865476+t,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(al.x=i.normal.x>0?e.max.x:e.min.x,al.y=i.normal.y>0?e.max.y:e.min.y,al.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(al)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kn=new ot,Jn=new bi,Go=class s{constructor(){this.coordinateSystem=dn}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Kn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Jn.setFromProjectionMatrix(Kn,i.coordinateSystem,i.reversedDepth),Jn.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Kn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Jn.setFromProjectionMatrix(Kn,i.coordinateSystem,i.reversedDepth),Jn.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Kn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Jn.setFromProjectionMatrix(Kn,i.coordinateSystem,i.reversedDepth),Jn.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Kn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Jn.setFromProjectionMatrix(Kn,i.coordinateSystem,i.reversedDepth),Jn.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Kn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Jn.setFromProjectionMatrix(Kn,i.coordinateSystem,i.reversedDepth),Jn.containsPoint(e))return!0}return!1}clone(){return new s}};function Ru(s,e){return s-e}function P1(s,e){return s.z-e.z}function I1(s,e){return e.z-s.z}var Hu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},hn=new ot,L1=new Ze(1,1,1),cp=new bi,D1=new Go,cl=new kt,os=new Ot,yo=new N,lp=new N,N1=new N,Pu=new Hu,Jt=new Lt,ll=[];function U1(s,e,t=0){let n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)e.setComponent(r+t,o,s.getComponent(r,o))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function as(s,e){if(s.constructor!==e.constructor){let t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{let t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}var Ho=class extends Lt{constructor(e,t,n=t*2,i){super(new dt,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new bn(t,e,e,$t,on);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new bn(t,e,e,$r,si);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new bn(t,e,e,$t,on);n.colorSpace=xt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let o=e.getAttribute(r),{array:a,itemSize:c,normalized:l}=o,u=new a.constructor(n*c),h=new wt(u,c,l);t.setAttribute(r,h)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new wt(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kt);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,hn),this.getBoundingBoxAt(r,cl).applyMatrix4(hn),e.union(cl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ot);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,hn),this.getBoundingSphereAt(r,os).applyMatrix4(hn),e.union(os)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Ru),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;hn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(L1.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Ru),c=this._availableGeometryIds.shift(),r[c]=i):(c=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(c,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(i&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let u in n.attributes){let h=t.getAttribute(u),f=n.getAttribute(u);U1(h,f,c);let d=h.itemSize;for(let m=h.count,v=l;m<v;m++){let g=c+m;for(let p=0;p<d;p++)f.setComponent(g,p,0)}f.needsUpdate=!0,f.addUpdateRange(c*d,l*d)}if(i){let u=a.indexStart,h=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let f=0;f<o.count;f++)r.setX(u+f,c+o.getX(f));for(let f=o.count,d=h;f<d;f++)r.setX(u+f,c);r.needsUpdate=!0,r.addUpdateRange(u,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let c=i[o],l=n[c];if(l.active!==!1){if(r.index!==null){if(l.indexStart!==t){let{indexStart:u,vertexStart:h,reservedIndexCount:f}=l,d=r.index,m=d.array,v=e-h;for(let g=u;g<u+f;g++)m[g]=m[g]+v;d.array.copyWithin(t,u,u+f),d.addUpdateRange(t,f),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:u,reservedVertexCount:h}=l,f=r.attributes;for(let d in f){let m=f[d],{array:v,itemSize:g}=m;v.copyWithin(e*g,u*g,(u+h)*g),m.addUpdateRange(e*g,h*g)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=r.index?l.indexStart:l.vertexStart,this._nextIndexStart=r.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let r=new kt,o=n.index,a=n.attributes.position;for(let c=i.start,l=i.start+i.count;c<l;c++){let u=c;o&&(u=o.getX(u)),r.expandByPoint(yo.fromBufferAttribute(a,u))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let r=new Ot;this.getBoundingBoxAt(e,cl),cl.getCenter(r.center);let o=n.index,a=n.attributes.position,c=0;for(let l=i.start,u=i.start+i.count;l<u;l++){let h=l;o&&(h=o.getX(h)),yo.fromBufferAttribute(a,h),c=Math.max(c,r.center.distanceToSquared(yo))}r.radius=Math.sqrt(c),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Ru);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),r=new Int32Array(e);as(this._multiDrawCounts,i),as(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),as(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),as(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),as(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new dt,this._initializeGeometry(r));let o=this.geometry;r.index&&as(r.index.array,o.index.array);for(let a in r.attributes)as(r.attributes[a].array,o.attributes[a].array)}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,o=this.geometry;Jt.material=this.material,Jt.geometry.index=o.index,Jt.geometry.attributes=o.attributes,Jt.geometry.boundingBox===null&&(Jt.geometry.boundingBox=new kt),Jt.geometry.boundingSphere===null&&(Jt.geometry.boundingSphere=new Ot);for(let a=0,c=n.length;a<c;a++){if(!n[a].visible||!n[a].active)continue;let l=n[a].geometryIndex,u=i[l];Jt.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,Jt.matrixWorld).premultiply(r),this.getBoundingBoxAt(l,Jt.geometry.boundingBox),this.getBoundingSphereAt(l,Jt.geometry.boundingSphere),Jt.raycast(e,ll);for(let h=0,f=ll.length;h<f;h++){let d=ll[h];d.object=this,d.batchId=a,t.push(d)}ll.length=0}Jt.material=null,Jt.geometry.index=null,Jt.geometry.attributes={},Jt.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,u=this._multiDrawCounts,h=this._geometryInfo,f=this.perObjectFrustumCulled,d=this._indirectTexture,m=d.image.data,v=n.isArrayCamera?D1:cp;f&&!n.isArrayCamera&&(hn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),cp.setFromProjectionMatrix(hn,n.coordinateSystem,n.reversedDepth));let g=0;if(this.sortObjects){hn.copy(this.matrixWorld).invert(),yo.setFromMatrixPosition(n.matrixWorld).applyMatrix4(hn),lp.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(hn);for(let y=0,_=c.length;y<_;y++)if(c[y].visible&&c[y].active){let b=c[y].geometryIndex;this.getMatrixAt(y,hn),this.getBoundingSphereAt(b,os).applyMatrix4(hn);let T=!1;if(f&&(T=!v.intersectsSphere(os,n)),!T){let E=h[b],C=N1.subVectors(os.center,yo).dot(lp);Pu.push(E.start,E.count,C,y)}}let p=Pu.list,x=this.customSort;x===null?p.sort(r.transparent?I1:P1):x.call(this,p,n);for(let y=0,_=p.length;y<_;y++){let b=p[y];l[g]=b.start*a,u[g]=b.count,m[g]=b.index,g++}Pu.reset()}else for(let p=0,x=c.length;p<x;p++)if(c[p].visible&&c[p].active){let y=c[p].geometryIndex,_=!1;if(f&&(this.getMatrixAt(p,hn),this.getBoundingSphereAt(y,os).applyMatrix4(hn),_=!v.intersectsSphere(os,n)),!_){let b=h[y];l[g]=b.start*a,u[g]=b.count,m[g]=p,g++}}d.needsUpdate=!0,this._multiDrawCount=g,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,r,o){this.onBeforeRender(e,null,i,r,o)}},Xt=class extends Vt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ol=new N,Bl=new N,hp=new ot,_o=new _i,hl=new Ot,Iu=new N,up=new N,Hn=class extends bt{constructor(e=new dt,t=new Xt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ol.fromBufferAttribute(t,i-1),Bl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ol.distanceTo(Bl);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(i),hl.radius+=r,e.ray.intersectsSphere(hl)===!1)return;hp.copy(i).invert(),_o.copy(e.ray).applyMatrix4(hp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){let p=u.getX(v),x=u.getX(v+1),y=ul(this,e,_o,c,p,x,v);y&&t.push(y)}if(this.isLineLoop){let v=u.getX(m-1),g=u.getX(d),p=ul(this,e,_o,c,v,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){let p=ul(this,e,_o,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=ul(this,e,_o,c,m-1,d,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ul(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Ol.fromBufferAttribute(a,i),Bl.fromBufferAttribute(a,r),t.distanceSqToSegment(Ol,Bl,Iu,up)>n)return;Iu.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Iu);if(!(l<e.near||l>e.far))return{distance:l,point:up.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var dp=new N,fp=new N,An=class extends Hn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)dp.fromBufferAttribute(t,i),fp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+dp.distanceTo(fp);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Wo=class extends Hn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Er=class extends Vt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pp=new ot,Wu=new _i,dl=new Ot,fl=new N,qo=class extends bt{constructor(e=new dt,t=new Er){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(i),dl.radius+=r,e.ray.intersectsSphere(dl)===!1)return;pp.copy(i).invert(),Wu.copy(e.ray).applyMatrix4(pp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,v=d;m<v;m++){let g=l.getX(m);fl.fromBufferAttribute(h,g),mp(fl,g,c,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,v=d;m<v;m++)fl.fromBufferAttribute(h,m),mp(fl,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function mp(s,e,t,n,i,r,o){let a=Wu.distanceSqToPoint(s);if(a<t){let c=new N;Wu.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Xo=class extends It{constructor(e,t,n,i,r=Ut,o=Ut,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function h(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}},kl=class extends Xo{constructor(e,t,n,i,r,o,a,c){super({},e,t,n,i,r,o,a,c),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},Vl=class extends It{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=qt,this.minFilter=qt,this.generateMipmaps=!1,this.needsUpdate=!0}},Ss=class extends It{constructor(e,t,n,i,r,o,a,c,l,u,h,f){super(null,o,a,c,l,u,i,r,h,f),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Gl=class extends Ss{constructor(e,t,n,i,r,o){super(e,t,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=_n,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Hl=class extends Ss{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,ii),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},Wl=class extends It{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Tr=class extends It{constructor(e,t,n=si,i,r,o,a=qt,c=qt,l,u=gs,h=1){if(u!==gs&&u!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new kn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Cr=class extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yo=class s extends dt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,m=n*2+r,v=i+1,g=new N,p=new N;for(let x=0;x<=m;x++){let y=0,_=0,b=0,T=0;if(x<=n){let S=x/n,A=S*Math.PI/2;_=-u-e*Math.cos(A),b=e*Math.sin(A),T=-e*Math.cos(A),y=S*h}else if(x<=n+r){let S=(x-n)/r;_=-u+S*t,b=e,T=0,y=h+S*f}else{let S=(x-n-r)/n,A=S*Math.PI/2;_=u+e*Math.sin(A),b=e*Math.cos(A),T=e*Math.sin(A),y=h+f+S*h}let E=Math.max(0,Math.min(1,y/d)),C=0;x===0?C=.5/i:x===m&&(C=-.5/i);for(let S=0;S<=i;S++){let A=S/i,R=A*Math.PI*2,F=Math.sin(R),k=Math.cos(R);p.x=-b*k,p.y=_,p.z=b*F,a.push(p.x,p.y,p.z),g.set(-b*k,T,b*F),g.normalize(),c.push(g.x,g.y,g.z),l.push(A+C,E)}if(x>0){let S=(x-1)*v;for(let A=0;A<i;A++){let R=S+A,F=S+A+1,k=x*v+A,H=x*v+A+1;o.push(R,F,k),o.push(F,H,k)}}}this.setIndex(o),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Zo=class s extends dt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new N,u=new Re;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(a,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Rr=class s extends dt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,v=[],g=n/2,p=0;x(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new je(h,3)),this.setAttribute("normal",new je(f,3)),this.setAttribute("uv",new je(d,2));function x(){let _=new N,b=new N,T=0,E=(t-e)/n;for(let C=0;C<=r;C++){let S=[],A=C/r,R=A*(t-e)+e;for(let F=0;F<=i;F++){let k=F/i,H=k*c+a,Z=Math.sin(H),ee=Math.cos(H);b.x=R*Z,b.y=-A*n+g,b.z=R*ee,h.push(b.x,b.y,b.z),_.set(Z,E,ee).normalize(),f.push(_.x,_.y,_.z),d.push(k,1-A),S.push(m++)}v.push(S)}for(let C=0;C<i;C++)for(let S=0;S<r;S++){let A=v[S][C],R=v[S+1][C],F=v[S+1][C+1],k=v[S][C+1];(e>0||S!==0)&&(u.push(A,R,k),T+=3),(t>0||S!==r-1)&&(u.push(R,F,k),T+=3)}l.addGroup(p,T,0),p+=T}function y(_){let b=m,T=new Re,E=new N,C=0,S=_===!0?e:t,A=_===!0?1:-1;for(let F=1;F<=i;F++)h.push(0,g*A,0),f.push(0,A,0),d.push(.5,.5),m++;let R=m;for(let F=0;F<=i;F++){let H=F/i*c+a,Z=Math.cos(H),ee=Math.sin(H);E.x=S*ee,E.y=g*A,E.z=S*Z,h.push(E.x,E.y,E.z),f.push(0,A,0),T.x=Z*.5+.5,T.y=ee*.5*A+.5,d.push(T.x,T.y),m++}for(let F=0;F<i;F++){let k=b+F,H=R+F;_===!0?u.push(H,H+1,k):u.push(H+1,H,k),C+=3}l.addGroup(p,C,_===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pr=class s extends Rr{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wi=class s extends dt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let y=new N,_=new N,b=new N;for(let T=0;T<t.length;T+=3)d(t[T+0],y),d(t[T+1],_),d(t[T+2],b),c(y,_,b,x)}function c(x,y,_,b){let T=b+1,E=[];for(let C=0;C<=T;C++){E[C]=[];let S=x.clone().lerp(_,C/T),A=y.clone().lerp(_,C/T),R=T-C;for(let F=0;F<=R;F++)F===0&&C===T?E[C][F]=S:E[C][F]=S.clone().lerp(A,F/R)}for(let C=0;C<T;C++)for(let S=0;S<2*(T-C)-1;S++){let A=Math.floor(S/2);S%2===0?(f(E[C][A+1]),f(E[C+1][A]),f(E[C][A])):(f(E[C][A+1]),f(E[C+1][A+1]),f(E[C+1][A]))}}function l(x){let y=new N;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(x),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function u(){let x=new N;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let _=g(x)/2/Math.PI+.5,b=p(x)/Math.PI+.5;o.push(_,1-b)}m(),h()}function h(){for(let x=0;x<o.length;x+=6){let y=o[x+0],_=o[x+2],b=o[x+4],T=Math.max(y,_,b),E=Math.min(y,_,b);T>.9&&E<.1&&(y<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),b<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,y){let _=x*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function m(){let x=new N,y=new N,_=new N,b=new N,T=new Re,E=new Re,C=new Re;for(let S=0,A=0;S<r.length;S+=9,A+=6){x.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),T.set(o[A+0],o[A+1]),E.set(o[A+2],o[A+3]),C.set(o[A+4],o[A+5]),b.copy(x).add(y).add(_).divideScalar(3);let R=g(b);v(T,A+0,x,R),v(E,A+2,y,R),v(C,A+4,_,R)}}function v(x,y,_,b){b<0&&x.x===1&&(o[y]=x.x-1),_.x===0&&_.z===0&&(o[y]=b/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},Ko=class s extends wi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},pl=new N,ml=new N,Lu=new N,gl=new Bn,Jo=class extends dt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(ms*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),f={},d=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:v,b:g,c:p}=gl;if(v.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),gl.getNormal(Lu),h[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,h[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,h[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let x=0;x<3;x++){let y=(x+1)%3,_=h[x],b=h[y],T=gl[u[x]],E=gl[u[y]],C=`${_}_${b}`,S=`${b}_${_}`;S in f&&f[S]?(Lu.dot(f[S].normal)<=r&&(d.push(T.x,T.y,T.z),d.push(E.x,E.y,E.z)),f[S]=null):C in f||(f[C]={index0:l[x],index1:l[y],normal:Lu.clone()})}}for(let m in f)if(f[m]){let{index0:v,index1:g}=f[m];pl.fromBufferAttribute(a,v),ml.fromBufferAttribute(a,g),d.push(pl.x,pl.y,pl.z),d.push(ml.x,ml.y,ml.z)}this.setAttribute("position",new je(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Re:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,i=[],r=[],o=[],a=new N,c=new ot;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(at(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(at(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},As=class extends mn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Re){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$o=class extends As{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $d(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var vl=new N,Du=new $d,Nu=new $d,Uu=new $d,jo=class extends mn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new N){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(vl.subVectors(i[0],i[1]).add(i[0]),l=vl);let h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(vl.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=vl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Du.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,v,g),Nu.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,v,g),Uu.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(Du.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Nu.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Uu.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Du.calc(c),Nu.calc(c),Uu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new N().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gp(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function F1(s,e){let t=1-s;return t*t*e}function z1(s,e){return 2*(1-s)*s*e}function O1(s,e){return s*s*e}function Eo(s,e,t,n){return F1(s,e)+z1(s,t)+O1(s,n)}function B1(s,e){let t=1-s;return t*t*t*e}function k1(s,e){let t=1-s;return 3*t*t*s*e}function V1(s,e){return 3*(1-s)*s*s*e}function G1(s,e){return s*s*s*e}function To(s,e,t,n,i){return B1(s,e)+k1(s,t)+V1(s,n)+G1(s,i)}var Ir=class extends mn{constructor(e=new Re,t=new Re,n=new Re,i=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Re){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(To(e,i.x,r.x,o.x,a.x),To(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qo=class extends mn{constructor(e=new N,t=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new N){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(To(e,i.x,r.x,o.x,a.x),To(e,i.y,r.y,o.y,a.y),To(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lr=class extends mn{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends mn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dr=class extends mn{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Eo(e,i.x,r.x,o.x),Eo(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nr=class extends mn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Eo(e,i.x,r.x,o.x),Eo(e,i.y,r.y,o.y),Eo(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ur=class extends mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(gp(a,c.x,l.x,u.x,h.x),gp(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Re().fromArray(i))}return this}},ql=Object.freeze({__proto__:null,ArcCurve:$o,CatmullRomCurve3:jo,CubicBezierCurve:Ir,CubicBezierCurve3:Qo,EllipseCurve:As,LineCurve:Lr,LineCurve3:ea,QuadraticBezierCurve:Dr,QuadraticBezierCurve3:Nr,SplineCurve:Ur}),ta=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ql[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ql[i.type]().fromJSON(i))}return this}},Es=class extends ta{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Lr(this.currentPoint.clone(),new Re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Dr(this.currentPoint.clone(),new Re(e,t),new Re(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Ir(this.currentPoint.clone(),new Re(e,t),new Re(n,i),new Re(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ur(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new As(e,t,n,i,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},$n=class extends Es{constructor(e){super(e),this.uuid=Mn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Es().fromJSON(i))}return this}};function H1(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Pm(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Z1(s,e,r,t)),s.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=t;f<i;f+=t){let d=s[f],m=s[f+1];d<a&&(a=d),m<c&&(c=m),d>u&&(u=d),m>h&&(h=m)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return na(r,o,t,a,c,l,0),o}function Pm(s,e,t,n,i){let r;if(i===rg(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=vp(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=vp(o/n|0,s[o],s[o+1],r);return r&&Fr(r,r.next)&&(sa(r),r=r.next),r}function Ts(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Fr(t,t.next)||Pt(t.prev,t,t.next)===0)){if(sa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function na(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Q1(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?q1(s,n,i,r):W1(s)){e.push(c.i,s.i,l.i),sa(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=X1(Ts(s),e),na(s,e,t,n,i,r,2)):o===2&&Y1(s,e,t,n,i,r):na(Ts(s),e,t,n,i,r,1);break}}}function W1(s){let e=s.prev,t=s,n=s.next;if(Pt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(i,r,o),h=Math.min(a,c,l),f=Math.max(i,r,o),d=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&wo(i,a,r,c,o,l,m.x,m.y)&&Pt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function q1(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Pt(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,u=i.y,h=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(u,h,f),v=Math.max(a,c,l),g=Math.max(u,h,f),p=qu(d,m,e,t,n),x=qu(v,g,e,t,n),y=s.prevZ,_=s.nextZ;for(;y&&y.z>=p&&_&&_.z<=x;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&wo(a,u,c,h,l,f,y.x,y.y)&&Pt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&wo(a,u,c,h,l,f,_.x,_.y)&&Pt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&wo(a,u,c,h,l,f,y.x,y.y)&&Pt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=x;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&wo(a,u,c,h,l,f,_.x,_.y)&&Pt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function X1(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Fr(n,i)&&Lm(n,t,t.next,i)&&ia(n,i)&&ia(i,n)&&(e.push(n.i,t.i,i.i),sa(t),sa(t.next),t=s=i),t=t.next}while(t!==s);return Ts(t)}function Y1(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ng(o,a)){let c=Dm(o,a);o=Ts(o,o.next),c=Ts(c,c.next),na(o,e,t,n,i,r,0),na(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Z1(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Pm(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(tg(l))}i.sort(K1);for(let r=0;r<i.length;r++)t=J1(i[r],t);return t}function K1(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function J1(s,e){let t=$1(s,e);if(!t)return e;let n=Dm(t,s);return Ts(n,n.next),Ts(t,t.next)}function $1(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(Fr(s,t))return t;do{if(Fr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Im(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let h=Math.abs(i-t.y)/(n-t.x);ia(t,s)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&j1(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function j1(s,e){return Pt(s.prev,s,e.prev)<0&&Pt(e.next,s,s.next)<0}function Q1(s,e,t,n){let i=s;do i.z===0&&(i.z=qu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,eg(i)}function eg(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function qu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function tg(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Im(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function wo(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&Im(s,e,t,n,i,r,o,a)}function ng(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!ig(s,e)&&(ia(s,e)&&ia(e,s)&&sg(s,e)&&(Pt(s.prev,s,e.prev)||Pt(s,e.prev,e))||Fr(s,e)&&Pt(s.prev,s,s.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Fr(s,e){return s.x===e.x&&s.y===e.y}function Lm(s,e,t,n){let i=yl(Pt(s,e,t)),r=yl(Pt(s,e,n)),o=yl(Pt(t,n,s)),a=yl(Pt(t,n,e));return!!(i!==r&&o!==a||i===0&&xl(s,t,e)||r===0&&xl(s,n,e)||o===0&&xl(t,s,n)||a===0&&xl(t,e,n))}function xl(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function yl(s){return s>0?1:s<0?-1:0}function ig(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Lm(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ia(s,e){return Pt(s.prev,s,s.next)<0?Pt(s,e,s.next)>=0&&Pt(s,s.prev,e)>=0:Pt(s,e,s.prev)<0||Pt(s,s.next,e)<0}function sg(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Dm(s,e){let t=Xu(s.i,s.x,s.y),n=Xu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function vp(s,e,t,n){let i=Xu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function sa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Xu(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rg(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Yu=class{static triangulate(e,t,n=2){return H1(e,t,n)}},In=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];xp(e),yp(n,e);let o=e.length;t.forEach(xp);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,yp(n,t[c]);let a=Yu.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function xp(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function yp(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var ra=class s extends dt{constructor(e=new $n([new Re(.5,.5),new Re(-.5,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new je(i,3)),this.setAttribute("uv",new je(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:og,y,_=!1,b,T,E,C;p&&(y=p.getSpacedPoints(u),_=!0,f=!1,b=p.computeFrenetFrames(u,!1),T=new N,E=new N,C=new N),f||(g=0,d=0,m=0,v=0);let S=a.extractPoints(l),A=S.shape,R=S.holes;if(!In.isClockWise(A)){A=A.reverse();for(let le=0,de=R.length;le<de;le++){let fe=R[le];In.isClockWise(fe)&&(R[le]=fe.reverse())}}function k(le){let fe=10000000000000001e-36,re=le[0];for(let _e=1;_e<=le.length;_e++){let Ae=_e%le.length,Te=le[Ae],pe=Te.x-re.x,Me=Te.y-re.y,P=pe*pe+Me*Me,w=Math.max(Math.abs(Te.x),Math.abs(Te.y),Math.abs(re.x),Math.abs(re.y)),L=fe*w*w;if(P<=L){le.splice(Ae,1),_e--;continue}re=Te}}k(A),R.forEach(k);let H=R.length,Z=A;for(let le=0;le<H;le++){let de=R[le];A=A.concat(de)}function ee(le,de,fe){return de||console.error("THREE.ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(de,fe)}let ce=A.length;function Y(le,de,fe){let re,_e,Ae,Te=le.x-de.x,pe=le.y-de.y,Me=fe.x-le.x,P=fe.y-le.y,w=Te*Te+pe*pe,L=Te*P-pe*Me;if(Math.abs(L)>Number.EPSILON){let z=Math.sqrt(w),j=Math.sqrt(Me*Me+P*P),G=de.x-pe/z,he=de.y+Te/z,oe=fe.x-P/j,me=fe.y+Me/j,we=((oe-G)*P-(me-he)*Me)/(Te*P-pe*Me);re=G+Te*we-le.x,_e=he+pe*we-le.y;let ie=re*re+_e*_e;if(ie<=2)return new Re(re,_e);Ae=Math.sqrt(ie/2)}else{let z=!1;Te>Number.EPSILON?Me>Number.EPSILON&&(z=!0):Te<-Number.EPSILON?Me<-Number.EPSILON&&(z=!0):Math.sign(pe)===Math.sign(P)&&(z=!0),z?(re=-pe,_e=Te,Ae=Math.sqrt(w)):(re=Te,_e=pe,Ae=Math.sqrt(w/2))}return new Re(re/Ae,_e/Ae)}let B=[];for(let le=0,de=Z.length,fe=de-1,re=le+1;le<de;le++,fe++,re++)fe===de&&(fe=0),re===de&&(re=0),B[le]=Y(Z[le],Z[fe],Z[re]);let q=[],J,ae=B.concat();for(let le=0,de=H;le<de;le++){let fe=R[le];J=[];for(let re=0,_e=fe.length,Ae=_e-1,Te=re+1;re<_e;re++,Ae++,Te++)Ae===_e&&(Ae=0),Te===_e&&(Te=0),J[re]=Y(fe[re],fe[Ae],fe[Te]);q.push(J),ae=ae.concat(J)}let te;if(g===0)te=In.triangulateShape(Z,R);else{let le=[],de=[];for(let fe=0;fe<g;fe++){let re=fe/g,_e=d*Math.cos(re*Math.PI/2),Ae=m*Math.sin(re*Math.PI/2)+v;for(let Te=0,pe=Z.length;Te<pe;Te++){let Me=ee(Z[Te],B[Te],Ae);Pe(Me.x,Me.y,-_e),re===0&&le.push(Me)}for(let Te=0,pe=H;Te<pe;Te++){let Me=R[Te];J=q[Te];let P=[];for(let w=0,L=Me.length;w<L;w++){let z=ee(Me[w],J[w],Ae);Pe(z.x,z.y,-_e),re===0&&P.push(z)}re===0&&de.push(P)}}te=In.triangulateShape(le,de)}let ne=te.length,ge=m+v;for(let le=0;le<ce;le++){let de=f?ee(A[le],ae[le],ge):A[le];_?(E.copy(b.normals[0]).multiplyScalar(de.x),T.copy(b.binormals[0]).multiplyScalar(de.y),C.copy(y[0]).add(E).add(T),Pe(C.x,C.y,C.z)):Pe(de.x,de.y,0)}for(let le=1;le<=u;le++)for(let de=0;de<ce;de++){let fe=f?ee(A[de],ae[de],ge):A[de];_?(E.copy(b.normals[le]).multiplyScalar(fe.x),T.copy(b.binormals[le]).multiplyScalar(fe.y),C.copy(y[le]).add(E).add(T),Pe(C.x,C.y,C.z)):Pe(fe.x,fe.y,h/u*le)}for(let le=g-1;le>=0;le--){let de=le/g,fe=d*Math.cos(de*Math.PI/2),re=m*Math.sin(de*Math.PI/2)+v;for(let _e=0,Ae=Z.length;_e<Ae;_e++){let Te=ee(Z[_e],B[_e],re);Pe(Te.x,Te.y,h+fe)}for(let _e=0,Ae=R.length;_e<Ae;_e++){let Te=R[_e];J=q[_e];for(let pe=0,Me=Te.length;pe<Me;pe++){let P=ee(Te[pe],J[pe],re);_?Pe(P.x,P.y+y[u-1].y,y[u-1].x+fe):Pe(P.x,P.y,h+fe)}}}V(),$();function V(){let le=i.length/3;if(f){let de=0,fe=ce*de;for(let re=0;re<ne;re++){let _e=te[re];Ue(_e[2]+fe,_e[1]+fe,_e[0]+fe)}de=u+g*2,fe=ce*de;for(let re=0;re<ne;re++){let _e=te[re];Ue(_e[0]+fe,_e[1]+fe,_e[2]+fe)}}else{for(let de=0;de<ne;de++){let fe=te[de];Ue(fe[2],fe[1],fe[0])}for(let de=0;de<ne;de++){let fe=te[de];Ue(fe[0]+ce*u,fe[1]+ce*u,fe[2]+ce*u)}}n.addGroup(le,i.length/3-le,0)}function $(){let le=i.length/3,de=0;ve(Z,de),de+=Z.length;for(let fe=0,re=R.length;fe<re;fe++){let _e=R[fe];ve(_e,de),de+=_e.length}n.addGroup(le,i.length/3-le,1)}function ve(le,de){let fe=le.length;for(;--fe>=0;){let re=fe,_e=fe-1;_e<0&&(_e=le.length-1);for(let Ae=0,Te=u+g*2;Ae<Te;Ae++){let pe=ce*Ae,Me=ce*(Ae+1),P=de+re+pe,w=de+_e+pe,L=de+_e+Me,z=de+re+Me;He(P,w,L,z)}}}function Pe(le,de,fe){c.push(le),c.push(de),c.push(fe)}function Ue(le,de,fe){ke(le),ke(de),ke(fe);let re=i.length/3,_e=x.generateTopUV(n,i,re-3,re-2,re-1);I(_e[0]),I(_e[1]),I(_e[2])}function He(le,de,fe,re){ke(le),ke(de),ke(re),ke(de),ke(fe),ke(re);let _e=i.length/3,Ae=x.generateSideWallUV(n,i,_e-6,_e-3,_e-2,_e-1);I(Ae[0]),I(Ae[1]),I(Ae[3]),I(Ae[1]),I(Ae[2]),I(Ae[3])}function ke(le){i.push(c[le*3+0]),i.push(c[le*3+1]),i.push(c[le*3+2])}function I(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ag(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ql[i.type]().fromJSON(i)),new s(n,e.options)}},og={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new Re(r,o),new Re(a,c),new Re(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],v=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Re(o,1-c),new Re(l,1-h),new Re(f,1-m),new Re(v,1-p)]:[new Re(a,1-c),new Re(u,1-h),new Re(d,1-m),new Re(g,1-p)]}};function ag(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var oa=class s extends wi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},aa=class s extends dt{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=at(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new N,f=new Re,d=new N,m=new N,v=new N,g=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(m)}for(let x=0;x<=t;x++){let y=n+x*u*i,_=Math.sin(y),b=Math.cos(y);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*_,h.y=e[T].y,h.z=e[T].x*b,o.push(h.x,h.y,h.z),f.x=x/t,f.y=T/(e.length-1),a.push(f.x,f.y);let E=c[3*T+0]*_,C=c[3*T+1],S=c[3*T+0]*b;l.push(E,C,S)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let _=y+x*e.length,b=_,T=_+e.length,E=_+e.length+1,C=_+1;r.push(b,T,C),r.push(E,C,T)}this.setIndex(r),this.setAttribute("position",new je(o,3)),this.setAttribute("uv",new je(a,2)),this.setAttribute("normal",new je(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},zr=class s extends wi{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Cs=class s extends dt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=e/a,f=t/c,d=[],m=[],v=[],g=[];for(let p=0;p<u;p++){let x=p*f-o;for(let y=0;y<l;y++){let _=y*h-r;m.push(_,-x,0),v.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){let y=x+l*p,_=x+l*(p+1),b=x+1+l*(p+1),T=x+1+l*p;d.push(y,_,T),d.push(_,b,T)}this.setIndex(d),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(v,3)),this.setAttribute("uv",new je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},ca=class s extends dt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],u=[],h=e,f=(t-e)/i,d=new N,m=new Re;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){let p=r+g/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,u.push(m.x,m.y)}h+=f}for(let v=0;v<i;v++){let g=v*(n+1);for(let p=0;p<n;p++){let x=p+g,y=x,_=x+n+1,b=x+n+2,T=x+1;a.push(y,_,T),a.push(_,b,T)}}this.setIndex(a),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},la=class s extends dt{constructor(e=new $n([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new je(i,3)),this.setAttribute("normal",new je(r,3)),this.setAttribute("uv",new je(o,2));function l(u){let h=i.length/3,f=u.extractPoints(t),d=f.shape,m=f.holes;In.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let x=m[g];In.isClockWise(x)===!0&&(m[g]=x.reverse())}let v=In.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let x=m[g];d=d.concat(x)}for(let g=0,p=d.length;g<p;g++){let x=d[g];i.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let g=0,p=v.length;g<p;g++){let x=v[g],y=x[0]+h,_=x[1]+h,b=x[2]+h;n.push(y,_,b),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return cg(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function cg(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Or=class s extends dt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new N,f=new N,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let x=[],y=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let T=b/t;h.x=-e*Math.cos(i+T*r)*Math.sin(o+y*a),h.y=e*Math.cos(o+y*a),h.z=e*Math.sin(i+T*r)*Math.sin(o+y*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(T+_,1-y),x.push(l++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let y=u[p][x+1],_=u[p][x],b=u[p+1][x],T=u[p+1][x+1];(p!==0||o>0)&&d.push(y,_,T),(p!==n-1||c<Math.PI)&&d.push(_,b,T)}this.setIndex(d),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(v,3)),this.setAttribute("uv",new je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ha=class s extends wi{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ua=class s extends dt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],u=new N,h=new N,f=new N;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){let v=m/i*r,g=d/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(v),h.y=(e+t*Math.cos(g))*Math.sin(v),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(m/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){let v=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,x=(i+1)*d+m;o.push(v,g,x),o.push(g,p,x)}this.setIndex(o),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},da=class s extends dt{constructor(e=1,t=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],c=[],l=[],u=[],h=new N,f=new N,d=new N,m=new N,v=new N,g=new N,p=new N;for(let y=0;y<=n;++y){let _=y/n*r*Math.PI*2;x(_,r,o,e,d),x(_+.01,r,o,e,m),g.subVectors(m,d),p.addVectors(m,d),v.crossVectors(g,p),p.crossVectors(v,g),v.normalize(),p.normalize();for(let b=0;b<=i;++b){let T=b/i*Math.PI*2,E=-t*Math.cos(T),C=t*Math.sin(T);h.x=d.x+(E*p.x+C*v.x),h.y=d.y+(E*p.y+C*v.y),h.z=d.z+(E*p.z+C*v.z),c.push(h.x,h.y,h.z),f.subVectors(h,d).normalize(),l.push(f.x,f.y,f.z),u.push(y/n),u.push(b/i)}}for(let y=1;y<=n;y++)for(let _=1;_<=i;_++){let b=(i+1)*(y-1)+(_-1),T=(i+1)*y+(_-1),E=(i+1)*y+_,C=(i+1)*(y-1)+_;a.push(b,T,C),a.push(T,E,C)}this.setIndex(a),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(u,2));function x(y,_,b,T,E){let C=Math.cos(y),S=Math.sin(y),A=b/_*y,R=Math.cos(A);E.x=T*(2+R)*.5*C,E.y=T*(2+R)*S*.5,E.z=T*Math.sin(A)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},fa=class s extends dt{constructor(e=new Nr(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,c=new N,l=new Re,u=new N,h=[],f=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new je(h,3)),this.setAttribute("normal",new je(f,3)),this.setAttribute("uv",new je(d,2));function v(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),x(),p()}function g(y){u=e.getPointAt(y/t,u);let _=o.normals[y],b=o.binormals[y];for(let T=0;T<=i;T++){let E=T/i*Math.PI*2,C=Math.sin(E),S=-Math.cos(E);c.x=S*_.x+C*b.x,c.y=S*_.y+C*b.y,c.z=S*_.z+C*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let _=1;_<=i;_++){let b=(i+1)*(y-1)+(_-1),T=(i+1)*y+(_-1),E=(i+1)*y+_,C=(i+1)*(y-1)+_;m.push(b,T,C),m.push(T,E,C)}}function x(){for(let y=0;y<=t;y++)for(let _=0;_<=i;_++)l.x=y/t,l.y=_/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new ql[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},pa=class extends dt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new N,r=new N;if(e.index!==null){let o=e.attributes.position,a=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,u=c.length;l<u;++l){let h=c[l],f=h.start,d=h.count;for(let m=f,v=f+d;m<v;m+=3)for(let g=0;g<3;g++){let p=a.getX(m+g),x=a.getX(m+(g+1)%3);i.fromBufferAttribute(o,p),r.fromBufferAttribute(o,x),_p(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){let u=3*a+l,h=3*a+(l+1)%3;i.fromBufferAttribute(o,u),r.fromBufferAttribute(o,h),_p(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new je(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function _p(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var Mp=Object.freeze({__proto__:null,BoxGeometry:Wi,CapsuleGeometry:Yo,CircleGeometry:Zo,ConeGeometry:Pr,CylinderGeometry:Rr,DodecahedronGeometry:Ko,EdgesGeometry:Jo,ExtrudeGeometry:ra,IcosahedronGeometry:oa,LatheGeometry:aa,OctahedronGeometry:zr,PlaneGeometry:Cs,PolyhedronGeometry:wi,RingGeometry:ca,ShapeGeometry:la,SphereGeometry:Or,TetrahedronGeometry:ha,TorusGeometry:ua,TorusKnotGeometry:da,TubeGeometry:fa,WireframeGeometry:pa}),ma=class extends Vt{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ze(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},ga=class extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Br=class extends Vt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ai,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},va=class extends Br{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},xa=class extends Vt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ze(16777215),this.specular=new Ze(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ai,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Yr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ya=class extends Vt{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ze(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ai,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_a=class extends Vt{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ai,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Ma=class extends Vt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ai,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Yr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},kr=class extends Vt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vr=class extends Vt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},ba=class extends Vt{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Ze(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ai,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}},wa=class extends Xt{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function ps(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Nm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Um(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Zu(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function jd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}function lg(s,e,t,n,i=30){let r=s.clone();r.name=e;let o=[];for(let c=0;c<r.tracks.length;++c){let l=r.tracks[c],u=l.getValueSize(),h=[],f=[];for(let d=0;d<l.times.length;++d){let m=l.times[d]*i;if(!(m<t||m>=n)){h.push(l.times[d]);for(let v=0;v<u;++v)f.push(l.values[d*u+v])}}h.length!==0&&(l.times=ps(h,l.times.constructor),l.values=ps(f,l.values.constructor),o.push(l))}r.tracks=o;let a=1/0;for(let c=0;c<r.tracks.length;++c)a>r.tracks[c].times[0]&&(a=r.tracks[c].times[0]);for(let c=0;c<r.tracks.length;++c)r.tracks[c].shift(-1*a);return r.resetDuration(),r}function hg(s,e=0,t=s,n=30){n<=0&&(n=30);let i=t.tracks.length,r=e/n;for(let o=0;o<i;++o){let a=t.tracks[o],c=a.ValueTypeName;if(c==="bool"||c==="string")continue;let l=s.tracks.find(function(p){return p.name===a.name&&p.ValueTypeName===c});if(l===void 0)continue;let u=0,h=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=h/3);let f=0,d=l.getValueSize();l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);let m=a.times.length-1,v;if(r<=a.times[0]){let p=u,x=h-u;v=a.values.slice(p,x)}else if(r>=a.times[m]){let p=m*h+u,x=p+h-u;v=a.values.slice(p,x)}else{let p=a.createInterpolant(),x=u,y=h-u;p.evaluate(r),v=p.resultBuffer.slice(x,y)}c==="quaternion"&&new Bt().fromArray(v).normalize().conjugate().toArray(v);let g=l.times.length;for(let p=0;p<g;++p){let x=p*d+f;if(c==="quaternion")Bt.multiplyQuaternionsFlat(l.values,x,v,0,l.values,x);else{let y=d-f*2;for(let _=0;_<y;++_)l.values[x+_]-=v[_]}}}return s.blendMode=Yh,s}var Xl=class{static convertArray(e,t){return ps(e,t)}static isTypedArray(e){return Nm(e)}static getKeyframeOrder(e){return Um(e)}static sortedArray(e,t,n){return Zu(e,t,n)}static flattenJSON(e,t,n,i){jd(e,t,n,i)}static subclip(e,t,n,i,r=30){return lg(e,t,n,i,r)}static makeClipAdditive(e,t=0,n=e,i=30){return hg(e,t,n,i)}},Yi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sa=class extends Yi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oi,endingEnd:Oi}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bi:r=e,a=2*t-n;break;case gr:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Bi:o=e,c=2*n-t;break;case gr:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,x=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,y=(-1-d)*g+(1.5+d)*v+.5*m,_=d*g-d*v;for(let b=0;b!==a;++b)r[b]=p*o[u+b]+x*o[l+b]+y*o[c+b]+_*o[h+b];return r}},Gr=class extends Yi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Aa=class extends Yi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},an=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ps(t,this.TimeBufferType),this.values=ps(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ps(e.times,Array),values:ps(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case mr:t=this.InterpolantFactoryMethodDiscrete;break;case Po:t=this.InterpolantFactoryMethodLinear;break;case So:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return Po;case this.InterpolantFactoryMethodSmooth:return So}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Nm(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===So,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){let v=t[h+m];if(v!==t[f+m]||v!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=Po;var Qn=class extends an{constructor(e,t,n){super(e,t,n)}};Qn.prototype.ValueTypeName="bool";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=mr;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Hr=class extends an{constructor(e,t,n,i){super(e,t,n,i)}};Hr.prototype.ValueTypeName="color";var Zi=class extends an{constructor(e,t,n,i){super(e,t,n,i)}};Zi.prototype.ValueTypeName="number";var Ea=class extends Yi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let u=l+a;l!==u;l+=4)Bt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ki=class extends an{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ea(this.times,this.values,this.getValueSize(),e)}};Ki.prototype.ValueTypeName="quaternion";Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var ei=class extends an{constructor(e,t,n){super(e,t,n)}};ei.prototype.ValueTypeName="string";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=mr;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends an{constructor(e,t,n,i){super(e,t,n,i)}};Ji.prototype.ValueTypeName="vector";var $i=class{constructor(e="",t=-1,n=[],i=Lc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Mn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(dg(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(an.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=Um(c);c=Zu(c,1,u),l=Zu(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Zi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,m,v){if(d.length!==0){let g=[],p=[];jd(d,g,p,m),g.length!==0&&v.push(new h(f,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let v=0;v<f[m].morphTargets.length;v++)d[f[m].morphTargets[v]]=-1;for(let v in d){let g=[],p=[];for(let x=0;x!==f[m].morphTargets.length;++x){let y=f[m];g.push(y.time),p.push(y.morphTarget===v?1:0)}i.push(new Zi(".morphTargetInfluence["+v+"]",g,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";n(Ji,d+".position",f,"pos",i),n(Ki,d+".quaternion",f,"rot",i),n(Ji,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ug(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Zi;case"vector":case"vector2":case"vector3":case"vector4":return Ji;case"color":return Hr;case"quaternion":return Ki;case"bool":case"boolean":return Qn;case"string":return ei}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function dg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ug(s.type);if(s.times===void 0){let t=[],n=[];jd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Vn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Wr=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Qd=new Wr,Yt=class{constructor(e){this.manager=e!==void 0?e:Qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Yt.DEFAULT_MATERIAL_NAME="__DEFAULT";var pi={},Ku=class extends Error{constructor(e,t){super(e),this.response=t}},Ln=class extends Yt{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Vn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(pi[e]!==void 0){pi[e].push({onLoad:t,onProgress:n,onError:i});return}pi[e]=[],pi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=pi[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,v=0,g=new ReadableStream({start(p){x();function x(){h.read().then(({done:y,value:_})=>{if(y)p.close();else{v+=_.byteLength;let b=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let T=0,E=u.length;T<E;T++){let C=u[T];C.onProgress&&C.onProgress(b)}p.enqueue(_),x()}},y=>{p.error(y)})}}});return new Response(g)}else throw new Ku(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{Vn.add(`file:${e}`,l);let u=pi[e];delete pi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=pi[e];if(u===void 0)throw this.manager.itemError(e),l;delete pi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Yl=class extends Yt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new Ln(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(c){i?i(c):console.error(c),r.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=$i.parse(e[n]);t.push(i)}return t}},Zl=class extends Yt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=[],a=new Ss,c=new Ln(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(r.withCredentials);let l=0;function u(h){c.load(e[h],function(f){let d=r.parse(f,!0);o[h]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},l+=1,l===6&&(d.mipmapCount===1&&(a.minFilter=Ut),a.image=o,a.format=d.format,a.needsUpdate=!0,t&&t(a))},n,i)}if(Array.isArray(e))for(let h=0,f=e.length;h<f;++h)u(h);else c.load(e,function(h){let f=r.parse(h,!0);if(f.isCubemap){let d=f.mipmaps.length/f.mipmapCount;for(let m=0;m<d;m++){o[m]={mipmaps:[]};for(let v=0;v<f.mipmapCount;v++)o[m].mipmaps.push(f.mipmaps[m*f.mipmapCount+v]),o[m].format=f.format,o[m].width=f.width,o[m].height=f.height}a.image=o}else a.image.width=f.width,a.image.height=f.height,a.mipmaps=f.mipmaps;f.mipmapCount===1&&(a.minFilter=Ut),a.format=f.format,a.needsUpdate=!0,t&&t(a)},n,i);return a}},lr=new WeakMap,ji=class extends Yt{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Vn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=lr.get(o);h===void 0&&(h=[],lr.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=yr("img");function c(){u(),t&&t(this);let h=lr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}lr.delete(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),Vn.remove(`image:${e}`);let f=lr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(h)}lr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Vn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}},Kl=class extends Yt{constructor(e){super(e)}load(e,t,n,i){let r=new qi;r.colorSpace=sn;let o=new ji(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function c(l){o.load(e[l],function(u){r.images[l]=u,a++,a===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let l=0;l<e.length;++l)c(l);return r}},Jl=class extends Yt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new bn,a=new Ln(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(u){if(i!==void 0)i(u);else{console.error(u);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:_n,o.wrapT=l.wrapT!==void 0?l.wrapT:_n,o.magFilter=l.magFilter!==void 0?l.magFilter:Ut,o.minFilter=l.minFilter!==void 0?l.minFilter:Ut,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=En),l.mipmapCount===1&&(o.minFilter=Ut),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,i),o}},$l=class extends Yt{constructor(e){super(e)}load(e,t,n,i){let r=new It,o=new ji(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Wn=class extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ta=class extends Wn{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Fu=new ot,bp=new N,wp=new N,Ca=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bi,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;bp.setFromMatrixPosition(e.matrixWorld),t.position.copy(bp),wp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wp),t.updateMatrixWorld(),Fu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ju=class extends Ca{constructor(){super(new Nt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=xs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ra=class extends Wn{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ju}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Sp=new ot,Mo=new N,zu=new N,$u=class extends Ca{constructor(){super(new Nt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Re(4,2),this._viewportCount=6,this._viewports=[new yt(2,1,1,1),new yt(0,1,1,1),new yt(3,1,1,1),new yt(1,1,1,1),new yt(3,0,1,1),new yt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Mo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Mo),zu.copy(n.position),zu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(zu),n.updateMatrixWorld(),i.makeTranslation(-Mo.x,-Mo.y,-Mo.z),Sp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sp,n.coordinateSystem,n.reversedDepth)}},Pa=class extends Wn{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new $u}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Rs=class extends Ms{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ju=class extends Ca{constructor(){super(new Rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ia=class extends Wn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new ju}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},La=class extends Wn{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},Da=class extends Wn{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},Na=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new N)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*i),t.addScaledVector(o[2],.488603*r),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*i)),t.addScaledVector(o[5],1.092548*(i*r)),t.addScaledVector(o[6],.315392*(3*r*r-1)),t.addScaledVector(o[7],1.092548*(n*r)),t.addScaledVector(o[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*i),t.addScaledVector(o[2],2*.511664*r),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*i),t.addScaledVector(o[5],2*.429043*i*r),t.addScaledVector(o[6],.743125*r*r-.247708),t.addScaledVector(o[7],2*.429043*n*r),t.addScaledVector(o[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}},Ua=class extends Wn{constructor(e=new Na,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},Fa=class s extends Yt{constructor(e){super(e),this.textures={}}load(e,t,n,i){let r=this,o=new Ln(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(c){i?i(c):console.error(c),r.manager.itemError(e)}},n,i)}parse(e){let t=this.textures;function n(r){return t[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),t[r]}let i=this.createMaterialFromType(e.type);if(e.uuid!==void 0&&(i.uuid=e.uuid),e.name!==void 0&&(i.name=e.name),e.color!==void 0&&i.color!==void 0&&i.color.setHex(e.color),e.roughness!==void 0&&(i.roughness=e.roughness),e.metalness!==void 0&&(i.metalness=e.metalness),e.sheen!==void 0&&(i.sheen=e.sheen),e.sheenColor!==void 0&&(i.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(i.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(e.emissive),e.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(e.specular),e.specularIntensity!==void 0&&(i.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(i.shininess=e.shininess),e.clearcoat!==void 0&&(i.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(i.dispersion=e.dispersion),e.iridescence!==void 0&&(i.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(i.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(i.transmission=e.transmission),e.thickness!==void 0&&(i.thickness=e.thickness),e.attenuationDistance!==void 0&&(i.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(i.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(i.fog=e.fog),e.flatShading!==void 0&&(i.flatShading=e.flatShading),e.blending!==void 0&&(i.blending=e.blending),e.combine!==void 0&&(i.combine=e.combine),e.side!==void 0&&(i.side=e.side),e.shadowSide!==void 0&&(i.shadowSide=e.shadowSide),e.opacity!==void 0&&(i.opacity=e.opacity),e.transparent!==void 0&&(i.transparent=e.transparent),e.alphaTest!==void 0&&(i.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(i.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(i.depthFunc=e.depthFunc),e.depthTest!==void 0&&(i.depthTest=e.depthTest),e.depthWrite!==void 0&&(i.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(i.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(i.blendSrc=e.blendSrc),e.blendDst!==void 0&&(i.blendDst=e.blendDst),e.blendEquation!==void 0&&(i.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(i.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(i.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(i.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(i.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(i.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(i.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(i.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(i.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(i.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(i.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(i.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(i.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(i.rotation=e.rotation),e.linewidth!==void 0&&(i.linewidth=e.linewidth),e.dashSize!==void 0&&(i.dashSize=e.dashSize),e.gapSize!==void 0&&(i.gapSize=e.gapSize),e.scale!==void 0&&(i.scale=e.scale),e.polygonOffset!==void 0&&(i.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(i.dithering=e.dithering),e.alphaToCoverage!==void 0&&(i.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(i.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(i.visible=e.visible),e.toneMapped!==void 0&&(i.toneMapped=e.toneMapped),e.userData!==void 0&&(i.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?i.vertexColors=e.vertexColors>0:i.vertexColors=e.vertexColors),e.uniforms!==void 0)for(let r in e.uniforms){let o=e.uniforms[r];switch(i.uniforms[r]={},o.type){case"t":i.uniforms[r].value=n(o.value);break;case"c":i.uniforms[r].value=new Ze().setHex(o.value);break;case"v2":i.uniforms[r].value=new Re().fromArray(o.value);break;case"v3":i.uniforms[r].value=new N().fromArray(o.value);break;case"v4":i.uniforms[r].value=new yt().fromArray(o.value);break;case"m3":i.uniforms[r].value=new ut().fromArray(o.value);break;case"m4":i.uniforms[r].value=new ot().fromArray(o.value);break;default:i.uniforms[r].value=o.value}}if(e.defines!==void 0&&(i.defines=e.defines),e.vertexShader!==void 0&&(i.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(i.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(i.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)i.extensions[r]=e.extensions[r];if(e.lights!==void 0&&(i.lights=e.lights),e.clipping!==void 0&&(i.clipping=e.clipping),e.size!==void 0&&(i.size=e.size),e.sizeAttenuation!==void 0&&(i.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(i.map=n(e.map)),e.matcap!==void 0&&(i.matcap=n(e.matcap)),e.alphaMap!==void 0&&(i.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(i.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(i.bumpScale=e.bumpScale),e.normalMap!==void 0&&(i.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(i.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new Re().fromArray(r)}return e.displacementMap!==void 0&&(i.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(i.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(i.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(i.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(i.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(i.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(i.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(i.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(i.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(i.envMap=n(e.envMap)),e.envMapRotation!==void 0&&i.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(i.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(i.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(i.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(i.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(i.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(i.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(i.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(i.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(i.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(i.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(i.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(i.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(i.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(i.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(e.sheenRoughnessMap)),i}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return s.createMaterialFromType(e)}static createMaterialFromType(e){let t={ShadowMaterial:ma,SpriteMaterial:Sr,RawShaderMaterial:ga,ShaderMaterial:pn,PointsMaterial:Er,MeshPhysicalMaterial:va,MeshStandardMaterial:Br,MeshPhongMaterial:xa,MeshToonMaterial:ya,MeshNormalMaterial:_a,MeshLambertMaterial:Ma,MeshDepthMaterial:kr,MeshDistanceMaterial:Vr,MeshBasicMaterial:Gn,MeshMatcapMaterial:ba,LineDashedMaterial:wa,LineBasicMaterial:Xt,Material:Vt};return new t[e]}},qr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},za=class extends dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Oa=class extends Yt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new Ln(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(c){i?i(c):console.error(c),r.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(d,m){if(t[m]!==void 0)return t[m];let g=d.interleavedBuffers[m],p=r(d,g.buffer),x=dr(g.type,p),y=new ws(x,g.stride);return y.uuid=g.uuid,t[m]=y,y}function r(d,m){if(n[m]!==void 0)return n[m];let g=d.arrayBuffers[m],p=new Uint32Array(g).buffer;return n[m]=p,p}let o=e.isInstancedBufferGeometry?new za:new dt,a=e.data.index;if(a!==void 0){let d=dr(a.type,a.array);o.setIndex(new wt(d,1))}let c=e.data.attributes;for(let d in c){let m=c[d],v;if(m.isInterleavedBufferAttribute){let g=i(e.data,m.data);v=new Xi(g,m.itemSize,m.offset,m.normalized)}else{let g=dr(m.type,m.array),p=m.isInstancedBufferAttribute?Mi:wt;v=new p(g,m.itemSize,m.normalized)}m.name!==void 0&&(v.name=m.name),m.usage!==void 0&&v.setUsage(m.usage),o.setAttribute(d,v)}let l=e.data.morphAttributes;if(l)for(let d in l){let m=l[d],v=[];for(let g=0,p=m.length;g<p;g++){let x=m[g],y;if(x.isInterleavedBufferAttribute){let _=i(e.data,x.data);y=new Xi(_,x.itemSize,x.offset,x.normalized)}else{let _=dr(x.type,x.array);y=new wt(_,x.itemSize,x.normalized)}x.name!==void 0&&(y.name=x.name),v.push(y)}o.morphAttributes[d]=v}e.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let h=e.data.groups||e.data.drawcalls||e.data.offsets;if(h!==void 0)for(let d=0,m=h.length;d!==m;++d){let v=h[d];o.addGroup(v.start,v.count,v.materialIndex)}let f=e.data.boundingSphere;return f!==void 0&&(o.boundingSphere=new Ot().fromJSON(f)),e.name&&(o.name=e.name),e.userData&&(o.userData=e.userData),o}},jl=class extends Yt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=this.path===""?qr.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||o;let a=new Ln(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){let l=null;try{l=JSON.parse(c)}catch(h){i!==void 0&&i(h),console.error("THREE:ObjectLoader: Can't parse "+e+".",h.message);return}let u=l.metadata;if(u===void 0||u.type===void 0||u.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}r.parse(l,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?qr.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let r=new Ln(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let o=await r.loadAsync(e,t),a=JSON.parse(o),c=a.metadata;if(c===void 0||c.type===void 0||c.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(a)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),o=this.parseImages(e.images,function(){t!==void 0&&t(l)}),a=this.parseTextures(e.textures,o),c=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,r,c,a,n),u=this.parseSkeletons(e.skeletons,l);if(this.bindSkeletons(l,u),this.bindLightTargets(l),t!==void 0){let h=!1;for(let f in o)if(o[f].data instanceof HTMLImageElement){h=!0;break}h===!1&&t(l)}return l}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),o=this.parseTextures(e.textures,r),a=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,i,a,o,t),l=this.parseSkeletons(e.skeletons,c);return this.bindSkeletons(c,l),this.bindLightTargets(c),c}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let r=new $n().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),e!==void 0)for(let r=0,o=e.length;r<o;r++){let a=new ko().fromJSON(e[r],i);n[a.uuid]=a}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new Oa;for(let r=0,o=e.length;r<o;r++){let a,c=e[r];switch(c.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(c);break;default:c.type in Mp?a=Mp[c.type].fromJSON(c,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${c.type}"`)}a.uuid=c.uuid,c.name!==void 0&&(a.name=c.name),c.userData!==void 0&&(a.userData=c.userData),n[c.uuid]=a}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let r=new Fa;r.setTextures(t);for(let o=0,a=e.length;o<a;o++){let c=e[o];n[c.uuid]===void 0&&(n[c.uuid]=r.parse(c)),i[c.uuid]=n[c.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],r=$i.parse(i);t[r.uuid]=r}return t}parseImages(e,t){let n=this,i={},r;function o(c){return n.manager.itemStart(c),r.load(c,function(){n.manager.itemEnd(c)},void 0,function(){n.manager.itemError(c),n.manager.itemEnd(c)})}function a(c){if(typeof c=="string"){let l=c,u=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(l)?l:n.resourcePath+l;return o(u)}else return c.data?{data:dr(c.type,c.data),width:c.width,height:c.height}:null}if(e!==void 0&&e.length>0){let c=new Wr(t);r=new ji(c),r.setCrossOrigin(this.crossOrigin);for(let l=0,u=e.length;l<u;l++){let h=e[l],f=h.url;if(Array.isArray(f)){let d=[];for(let m=0,v=f.length;m<v;m++){let g=f[m],p=a(g);p!==null&&(p instanceof HTMLImageElement?d.push(p):d.push(new bn(p.data,p.width,p.height)))}i[h.uuid]=new kn(d)}else{let d=a(h.url);i[h.uuid]=new kn(d)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function r(o){if(typeof o=="string"){let a=o,c=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:t.resourcePath+a;return await i.loadAsync(c)}else return o.data?{data:dr(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){i=new ji(this.manager),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=e.length;o<a;o++){let c=e[o],l=c.url;if(Array.isArray(l)){let u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h],m=await r(d);m!==null&&(m instanceof HTMLImageElement?u.push(m):u.push(new bn(m.data,m.width,m.height)))}n[c.uuid]=new kn(u)}else{let u=await r(c.url);n[c.uuid]=new kn(u)}}}return n}parseTextures(e,t){function n(r,o){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),o[r])}let i={};if(e!==void 0)for(let r=0,o=e.length;r<o;r++){let a=e[r];a.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',a.uuid),t[a.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",a.image);let c=t[a.image],l=c.data,u;Array.isArray(l)?(u=new qi,l.length===6&&(u.needsUpdate=!0)):(l&&l.data?u=new bn:u=new It,l&&(u.needsUpdate=!0)),u.source=c,u.uuid=a.uuid,a.name!==void 0&&(u.name=a.name),a.mapping!==void 0&&(u.mapping=n(a.mapping,fg)),a.channel!==void 0&&(u.channel=a.channel),a.offset!==void 0&&u.offset.fromArray(a.offset),a.repeat!==void 0&&u.repeat.fromArray(a.repeat),a.center!==void 0&&u.center.fromArray(a.center),a.rotation!==void 0&&(u.rotation=a.rotation),a.wrap!==void 0&&(u.wrapS=n(a.wrap[0],Ap),u.wrapT=n(a.wrap[1],Ap)),a.format!==void 0&&(u.format=a.format),a.internalFormat!==void 0&&(u.internalFormat=a.internalFormat),a.type!==void 0&&(u.type=a.type),a.colorSpace!==void 0&&(u.colorSpace=a.colorSpace),a.minFilter!==void 0&&(u.minFilter=n(a.minFilter,Ep)),a.magFilter!==void 0&&(u.magFilter=n(a.magFilter,Ep)),a.anisotropy!==void 0&&(u.anisotropy=a.anisotropy),a.flipY!==void 0&&(u.flipY=a.flipY),a.generateMipmaps!==void 0&&(u.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(u.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(u.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(u.compareFunction=a.compareFunction),a.userData!==void 0&&(u.userData=a.userData),i[a.uuid]=u}return i}parseObject(e,t,n,i,r){let o;function a(f){return t[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",f),t[f]}function c(f){if(f!==void 0){if(Array.isArray(f)){let d=[];for(let m=0,v=f.length;m<v;m++){let g=f[m];n[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),d.push(n[g])}return d}return n[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",f),n[f]}}function l(f){return i[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",f),i[f]}let u,h;switch(e.type){case"Scene":o=new Fo,e.background!==void 0&&(Number.isInteger(e.background)?o.background=new Ze(e.background):o.background=l(e.background)),e.environment!==void 0&&(o.environment=l(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?o.fog=new Uo(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(o.fog=new No(e.fog.color,e.fog.density)),e.fog.name!==""&&(o.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(o.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(o.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&o.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":o=new Nt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(o.focus=e.focus),e.zoom!==void 0&&(o.zoom=e.zoom),e.filmGauge!==void 0&&(o.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(o.filmOffset=e.filmOffset),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"OrthographicCamera":o=new Rs(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(o.zoom=e.zoom),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"AmbientLight":o=new La(e.color,e.intensity);break;case"DirectionalLight":o=new Ia(e.color,e.intensity),o.target=e.target||"";break;case"PointLight":o=new Pa(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":o=new Da(e.color,e.intensity,e.width,e.height);break;case"SpotLight":o=new Ra(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),o.target=e.target||"";break;case"HemisphereLight":o=new Ta(e.color,e.groundColor,e.intensity);break;case"LightProbe":o=new Ua().fromJSON(e);break;case"SkinnedMesh":u=a(e.geometry),h=c(e.material),o=new Bo(u,h),e.bindMode!==void 0&&(o.bindMode=e.bindMode),e.bindMatrix!==void 0&&o.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(o.skeleton=e.skeleton);break;case"Mesh":u=a(e.geometry),h=c(e.material),o=new Lt(u,h);break;case"InstancedMesh":u=a(e.geometry),h=c(e.material);let f=e.count,d=e.instanceMatrix,m=e.instanceColor;o=new Vo(u,h,f),o.instanceMatrix=new Mi(new Float32Array(d.array),16),m!==void 0&&(o.instanceColor=new Mi(new Float32Array(m.array),m.itemSize));break;case"BatchedMesh":u=a(e.geometry),h=c(e.material),o=new Ho(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,h),o.geometry=u,o.perObjectFrustumCulled=e.perObjectFrustumCulled,o.sortObjects=e.sortObjects,o._drawRanges=e.drawRanges,o._reservedRanges=e.reservedRanges,o._geometryInfo=e.geometryInfo.map(v=>{let g=null,p=null;return v.boundingBox!==void 0&&(g=new kt().fromJSON(v.boundingBox)),v.boundingSphere!==void 0&&(p=new Ot().fromJSON(v.boundingSphere)),{...v,boundingBox:g,boundingSphere:p}}),o._instanceInfo=e.instanceInfo,o._availableInstanceIds=e._availableInstanceIds,o._availableGeometryIds=e._availableGeometryIds,o._nextIndexStart=e.nextIndexStart,o._nextVertexStart=e.nextVertexStart,o._geometryCount=e.geometryCount,o._maxInstanceCount=e.maxInstanceCount,o._maxVertexCount=e.maxVertexCount,o._maxIndexCount=e.maxIndexCount,o._geometryInitialized=e.geometryInitialized,o._matricesTexture=l(e.matricesTexture.uuid),o._indirectTexture=l(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(o._colorsTexture=l(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(o.boundingSphere=new Ot().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(o.boundingBox=new kt().fromJSON(e.boundingBox));break;case"LOD":o=new Oo;break;case"Line":o=new Hn(a(e.geometry),c(e.material));break;case"LineLoop":o=new Wo(a(e.geometry),c(e.material));break;case"LineSegments":o=new An(a(e.geometry),c(e.material));break;case"PointCloud":case"Points":o=new qo(a(e.geometry),c(e.material));break;case"Sprite":o=new zo(c(e.material));break;case"Group":o=new gi;break;case"Bone":o=new Ar;break;default:o=new bt}if(o.uuid=e.uuid,e.name!==void 0&&(o.name=e.name),e.matrix!==void 0?(o.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=e.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(e.position!==void 0&&o.position.fromArray(e.position),e.rotation!==void 0&&o.rotation.fromArray(e.rotation),e.quaternion!==void 0&&o.quaternion.fromArray(e.quaternion),e.scale!==void 0&&o.scale.fromArray(e.scale)),e.up!==void 0&&o.up.fromArray(e.up),e.castShadow!==void 0&&(o.castShadow=e.castShadow),e.receiveShadow!==void 0&&(o.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(o.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(o.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(o.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(o.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(o.visible=e.visible),e.frustumCulled!==void 0&&(o.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(o.renderOrder=e.renderOrder),e.userData!==void 0&&(o.userData=e.userData),e.layers!==void 0&&(o.layers.mask=e.layers),e.children!==void 0){let f=e.children;for(let d=0;d<f.length;d++)o.add(this.parseObject(f[d],t,n,i,r))}if(e.animations!==void 0){let f=e.animations;for(let d=0;d<f.length;d++){let m=f[d];o.animations.push(r[m])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(o.autoUpdate=e.autoUpdate);let f=e.levels;for(let d=0;d<f.length;d++){let m=f[d],v=o.getObjectByProperty("uuid",m.object);v!==void 0&&o.addLevel(v,m.distance,m.hysteresis)}}return o}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new bt}})}},fg={UVMapping:$a,CubeReflectionMapping:ii,CubeRefractionMapping:Si,EquirectangularReflectionMapping:Zr,EquirectangularRefractionMapping:Kr,CubeUVReflectionMapping:Ps},Ap={RepeatWrapping:Gi,ClampToEdgeWrapping:_n,MirroredRepeatWrapping:pr},Ep={NearestFilter:qt,NearestMipmapNearestFilter:kh,NearestMipmapLinearFilter:Is,LinearFilter:Ut,LinearMipmapNearestFilter:Jr,LinearMipmapLinearFilter:En},Ou=new WeakMap,Ql=class extends Yt{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Vn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Ou.has(o)===!0)i&&i(Ou.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Vn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Ou.set(c,l),Vn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Vn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},_l,Xr=class{static getContext(){return _l===void 0&&(_l=new(window.AudioContext||window.webkitAudioContext)),_l}static setContext(e){_l=e}},eh=class extends Yt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new Ln(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{let l=c.slice(0);Xr.getContext().decodeAudioData(l,function(h){t(h)}).catch(a)}catch(l){a(l)}},n,i);function a(c){i?i(c):console.error(c),r.manager.itemError(e)}}},Tp=new ot,Cp=new ot,cs=new ot,th=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Nt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Nt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,cs.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,o=t.near*Math.tan(ms*t.fov*.5)/t.zoom,a,c;Cp.elements[12]=-i,Tp.elements[12]=i,a=-o*t.aspect+r,c=o*t.aspect+r,cs.elements[0]=2*t.near/(c-a),cs.elements[8]=(c+a)/(c-a),this.cameraL.projectionMatrix.copy(cs),a=-o*t.aspect-r,c=o*t.aspect-r,cs.elements[0]=2*t.near/(c-a),cs.elements[8]=(c+a)/(c-a),this.cameraR.projectionMatrix.copy(cs)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(Cp),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(Tp)}},Ba=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},ka=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},ls=new N,Bu=new Bt,pg=new N,hs=new N,us=new N,nh=class extends bt{constructor(){super(),this.type="AudioListener",this.context=Xr.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new ka}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);let t=this.context.listener;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(ls,Bu,pg),hs.set(0,0,-1).applyQuaternion(Bu),us.set(0,1,0).applyQuaternion(Bu),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(ls.x,n),t.positionY.linearRampToValueAtTime(ls.y,n),t.positionZ.linearRampToValueAtTime(ls.z,n),t.forwardX.linearRampToValueAtTime(hs.x,n),t.forwardY.linearRampToValueAtTime(hs.y,n),t.forwardZ.linearRampToValueAtTime(hs.z,n),t.upX.linearRampToValueAtTime(us.x,n),t.upY.linearRampToValueAtTime(us.y,n),t.upZ.linearRampToValueAtTime(us.z,n)}else t.setPosition(ls.x,ls.y,ls.z),t.setOrientation(hs.x,hs.y,hs.z,us.x,us.y,us.z)}},Va=class extends bt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(console.warn("THREE.Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},ds=new N,Rp=new Bt,mg=new N,fs=new N,ih=class extends Va{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(ds,Rp,mg),fs.set(0,0,1).applyQuaternion(Rp);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(ds.x,n),t.positionY.linearRampToValueAtTime(ds.y,n),t.positionZ.linearRampToValueAtTime(ds.z,n),t.orientationX.linearRampToValueAtTime(fs.x,n),t.orientationY.linearRampToValueAtTime(fs.y,n),t.orientationZ.linearRampToValueAtTime(fs.z,n)}else t.setPosition(ds.x,ds.y,ds.z),t.setOrientation(fs.x,fs.y,fs.z)}},sh=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},Ga=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Bt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;Bt.multiplyQuaternionsFlat(e,o,e,t,e,n),Bt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},ef="\\[\\]\\.:\\/",gg=new RegExp("["+ef+"]","g"),tf="[^"+ef+"]",vg="[^"+ef.replace("\\.","")+"]",xg=/((?:WC+[\/:])*)/.source.replace("WC",tf),yg=/(WCOD+)?/.source.replace("WCOD",vg),_g=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tf),Mg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tf),bg=new RegExp("^"+xg+yg+_g+Mg+"$"),wg=["material","materials","bones","map"],Qu=class{constructor(e,t,n){let i=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gg,"")}static parseTrackName(e){let t=bg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);wg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Qu;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rh=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Mn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,o=r.length,a,c=e.length,l=this.nCachedObjects_;for(let u=0,h=arguments.length;u!==h;++u){let f=arguments[u],d=f.uuid,m=t[d];if(m===void 0){m=c++,t[d]=m,e.push(f);for(let v=0,g=o;v!==g;++v)r[v].push(new St(f,n[v],i[v]))}else if(m<l){a=e[m];let v=--l,g=e[v];t[g.uuid]=m,e[m]=g,t[d]=v,e[v]=f;for(let p=0,x=o;p!==x;++p){let y=r[p],_=y[v],b=y[m];y[m]=_,b===void 0&&(b=new St(f,n[p],i[p])),y[v]=b}}else e[m]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let c=arguments[o],l=c.uuid,u=t[l];if(u!==void 0&&u>=r){let h=r++,f=e[h];t[f.uuid]=u,e[u]=f,t[l]=h,e[h]=c;for(let d=0,m=i;d!==m;++d){let v=n[d],g=v[h],p=v[u];v[u]=g,v[h]=p}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,o=e.length;for(let a=0,c=arguments.length;a!==c;++a){let l=arguments[a],u=l.uuid,h=t[u];if(h!==void 0)if(delete t[u],h<r){let f=--r,d=e[f],m=--o,v=e[m];t[d.uuid]=h,e[h]=d,t[v.uuid]=f,e[f]=v,e.pop();for(let g=0,p=i;g!==p;++g){let x=n[g],y=x[f],_=x[m];x[h]=y,x[f]=_,x.pop()}}else{let f=--o,d=e[f];f>0&&(t[d.uuid]=h),e[h]=d,e.pop();for(let m=0,v=i;m!==v;++m){let g=n[m];g[h]=g[f],g.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],r=this._bindings;if(i!==void 0)return r[i];let o=this._paths,a=this._parsedPaths,c=this._objects,l=c.length,u=this.nCachedObjects_,h=new Array(l);i=r.length,n[e]=i,o.push(e),a.push(t),r.push(h);for(let f=u,d=c.length;f!==d;++f){let m=c[f];h[f]=new St(m,e,t)}return h}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,r=this._parsedPaths,o=this._bindings,a=o.length-1,c=o[a],l=e[a];t[l]=n,o[n]=c,o.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}},Ha=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Oi,endingEnd:Oi};for(let l=0;l!==o;++l){let u=r[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Nd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Yh:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case Lc:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===Ud;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Dd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Bi,i.endingEnd=Bi):(e?i.endingStart=this.zeroSlopeAtStart?Bi:Oi:i.endingStart=gr,t?i.endingEnd=this.zeroSlopeAtEnd?Bi:Oi:i.endingEnd=gr)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},Sg=new Float32Array(1),oh=class extends wn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){let f=i[h],d=f.name,m=u[d];if(m!==void 0)++m.referenceCount,o[h]=m;else{if(m=o[h],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,d));continue}let v=t&&t._propertyBindings[h].binding.parsedPath;m=new Ga(St.create(n,d,v),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,d),o[h]=m}a[h].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Gr(new Float32Array(2),new Float32Array(2),1,Sg),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?$i.findByName(i,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Lc),c!==void 0){let h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let u=new Ha(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?$i.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},ah=class extends Mr{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n,this.texture=new yi(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},ch=class s{constructor(e){this.value=e}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},Ag=0,lh=class extends wn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Ag++}),this.name="",this.usage=xr,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let r=Array.isArray(t[n])?t[n]:[t[n]];for(let o=0;o<r.length;o++)this.uniforms.push(r[o].clone())}return this}clone(){return new this.constructor().copy(this)}},hh=class extends ws{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},uh=class{constructor(e,t,n,i,r,o=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=o,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},Pp=new ot,dh=class{constructor(e,t,n=0,i=1/0){this.ray=new _i(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new _s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pp),this}intersectObject(e,t=!0,n=[]){return ed(e,this,n,t),n.sort(Ip),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)ed(e[i],this,n,t);return n.sort(Ip),n}};function Ip(s,e){return s.distance-e.distance}function ed(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)ed(r[o],e,t,!0)}}var fh=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Eg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Eg(){this._document.hidden===!1&&this.reset()}var ph=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=at(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(at(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},mh=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},gh=class s{constructor(e,t,n,i){s.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}},Lp=new Re,vh=class{constructor(e=new Re(1/0,1/0),t=new Re(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Lp.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Lp).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Dp=new N,Ml=new N,hr=new N,ur=new N,ku=new N,Tg=new N,Cg=new N,xh=class{constructor(e=new N,t=new N){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Dp.subVectors(e,this.start),Ml.subVectors(this.end,this.start);let n=Ml.dot(Ml),r=Ml.dot(Dp)/n;return t&&(r=at(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=Tg,n=Cg){let i=10000000000000001e-32,r,o,a=this.start,c=e.start,l=this.end,u=e.end;hr.subVectors(l,a),ur.subVectors(u,c),ku.subVectors(a,c);let h=hr.dot(hr),f=ur.dot(ur),d=ur.dot(ku);if(h<=i&&f<=i)return t.copy(a),n.copy(c),t.sub(n),t.dot(t);if(h<=i)r=0,o=d/f,o=at(o,0,1);else{let m=hr.dot(ku);if(f<=i)o=0,r=at(-m/h,0,1);else{let v=hr.dot(ur),g=h*f-v*v;g!==0?r=at((v*d-m*f)/g,0,1):r=0,o=(v*r+d)/f,o<0?(o=0,r=at(-m/h,0,1)):o>1&&(o=1,r=at((v-m)/h,0,1))}}return t.copy(a).add(hr.multiplyScalar(r)),n.copy(c).add(ur.multiplyScalar(o)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Np=new N,yh=class extends bt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new dt,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,c=32;o<c;o++,a++){let l=o/c*Math.PI*2,u=a/c*Math.PI*2;i.push(Math.cos(l),Math.sin(l),1,Math.cos(u),Math.sin(u),1)}n.setAttribute("position",new je(i,3));let r=new Xt({fog:!1,toneMapped:!1});this.cone=new An(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),Np.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Np),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Fi=new N,bl=new ot,Vu=new ot,_h=class extends An{constructor(e){let t=Fm(e),n=new dt,i=[],r=[];for(let l=0;l<t.length;l++){let u=t[l];u.parent&&u.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new je(i,3)),n.setAttribute("color",new je(r,3));let o=new Xt({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let a=new Ze(255),c=new Ze(65280);this.setColors(a,c)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");Vu.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<t.length;r++){let a=t[r];a.parent&&a.parent.isBone&&(bl.multiplyMatrices(Vu,a.matrixWorld),Fi.setFromMatrixPosition(bl),i.setXYZ(o,Fi.x,Fi.y,Fi.z),bl.multiplyMatrices(Vu,a.parent.matrixWorld),Fi.setFromMatrixPosition(bl),i.setXYZ(o+1,Fi.x,Fi.y,Fi.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,e.r,e.g,e.b),i.setXYZ(r+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function Fm(s){let e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push(...Fm(s.children[t]));return e}var Mh=class extends Lt{constructor(e,t,n){let i=new Or(t,4,2),r=new Gn({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},Rg=new N,Up=new Ze,Fp=new Ze,bh=class extends bt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new zr(t);i.rotateY(Math.PI*.5),this.material=new Gn({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),o=new Float32Array(r.count*3);i.setAttribute("color",new wt(o,3)),this.add(new Lt(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");Up.copy(this.light.color),Fp.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let r=n<i/2?Up:Fp;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(Rg.setFromMatrixPosition(this.light.matrixWorld).negate())}},wh=class extends An{constructor(e=10,t=10,n=4473924,i=8947848){n=new Ze(n),i=new Ze(i);let r=t/2,o=e/t,a=e/2,c=[],l=[];for(let f=0,d=0,m=-a;f<=t;f++,m+=o){c.push(-a,0,m,a,0,m),c.push(m,0,-a,m,0,a);let v=f===r?n:i;v.toArray(l,d),d+=3,v.toArray(l,d),d+=3,v.toArray(l,d),d+=3,v.toArray(l,d),d+=3}let u=new dt;u.setAttribute("position",new je(c,3)),u.setAttribute("color",new je(l,3));let h=new Xt({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Sh=class extends An{constructor(e=10,t=16,n=8,i=64,r=4473924,o=8947848){r=new Ze(r),o=new Ze(o);let a=[],c=[];if(t>1)for(let h=0;h<t;h++){let f=h/t*(Math.PI*2),d=Math.sin(f)*e,m=Math.cos(f)*e;a.push(0,0,0),a.push(d,0,m);let v=h&1?r:o;c.push(v.r,v.g,v.b),c.push(v.r,v.g,v.b)}for(let h=0;h<n;h++){let f=h&1?r:o,d=e-e/n*h;for(let m=0;m<i;m++){let v=m/i*(Math.PI*2),g=Math.sin(v)*d,p=Math.cos(v)*d;a.push(g,0,p),c.push(f.r,f.g,f.b),v=(m+1)/i*(Math.PI*2),g=Math.sin(v)*d,p=Math.cos(v)*d,a.push(g,0,p),c.push(f.r,f.g,f.b)}}let l=new dt;l.setAttribute("position",new je(a,3)),l.setAttribute("color",new je(c,3));let u=new Xt({vertexColors:!0,toneMapped:!1});super(l,u),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},zp=new N,wl=new N,Op=new N,Ah=class extends bt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new dt;i.setAttribute("position",new je([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new Xt({fog:!1,toneMapped:!1});this.lightPlane=new Hn(i,r),this.add(this.lightPlane),i=new dt,i.setAttribute("position",new je([0,0,0,0,0,1],3)),this.targetLine=new Hn(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),zp.setFromMatrixPosition(this.light.matrixWorld),wl.setFromMatrixPosition(this.light.target.matrixWorld),Op.subVectors(wl,zp),this.lightPlane.lookAt(wl),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(wl),this.targetLine.scale.z=Op.length()}},Sl=new N,Dt=new Ms,Eh=class extends An{constructor(e){let t=new dt,n=new Xt({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(m,v){c(m),c(v)}function c(m){i.push(0,0,0),r.push(0,0,0),o[m]===void 0&&(o[m]=[]),o[m].push(i.length/3-1)}t.setAttribute("position",new je(i,3)),t.setAttribute("color",new je(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let l=new Ze(16755200),u=new Ze(16711680),h=new Ze(43775),f=new Ze(16777215),d=new Ze(3355443);this.setColors(l,u,h,f,d)}setColors(e,t,n,i,r){let a=this.geometry.getAttribute("color");return a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,t.r,t.g,t.b),a.setXYZ(25,t.r,t.g,t.b),a.setXYZ(26,t.r,t.g,t.b),a.setXYZ(27,t.r,t.g,t.b),a.setXYZ(28,t.r,t.g,t.b),a.setXYZ(29,t.r,t.g,t.b),a.setXYZ(30,t.r,t.g,t.b),a.setXYZ(31,t.r,t.g,t.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,i=1,r,o;if(Dt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,o=0;else if(this.camera.coordinateSystem===dn)r=-1,o=1;else if(this.camera.coordinateSystem===vs)r=0,o=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Ft("c",t,e,Dt,0,0,r),Ft("t",t,e,Dt,0,0,o),Ft("n1",t,e,Dt,-n,-i,r),Ft("n2",t,e,Dt,n,-i,r),Ft("n3",t,e,Dt,-n,i,r),Ft("n4",t,e,Dt,n,i,r),Ft("f1",t,e,Dt,-n,-i,o),Ft("f2",t,e,Dt,n,-i,o),Ft("f3",t,e,Dt,-n,i,o),Ft("f4",t,e,Dt,n,i,o),Ft("u1",t,e,Dt,n*.7,i*1.1,r),Ft("u2",t,e,Dt,-n*.7,i*1.1,r),Ft("u3",t,e,Dt,0,i*2,r),Ft("cf1",t,e,Dt,-n,0,o),Ft("cf2",t,e,Dt,n,0,o),Ft("cf3",t,e,Dt,0,-i,o),Ft("cf4",t,e,Dt,0,i,o),Ft("cn1",t,e,Dt,-n,0,r),Ft("cn2",t,e,Dt,n,0,r),Ft("cn3",t,e,Dt,0,-i,r),Ft("cn4",t,e,Dt,0,i,r),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function Ft(s,e,t,n,i,r,o){Sl.set(i,r,o).unproject(n);let a=e[s];if(a!==void 0){let c=t.getAttribute("position");for(let l=0,u=a.length;l<u;l++)c.setXYZ(a[l],Sl.x,Sl.y,Sl.z)}}var Al=new kt,Th=class extends An{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new dt;r.setIndex(new wt(n,1)),r.setAttribute("position",new wt(i,3)),super(r,new Xt({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Al.setFromObject(this.object),Al.isEmpty())return;let e=Al.min,t=Al.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Ch=class extends An{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new dt;r.setIndex(new wt(n,1)),r.setAttribute("position",new je(i,3)),super(r,new Xt({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},Rh=class extends Hn{constructor(e,t=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new dt;o.setAttribute("position",new je(r,3)),o.computeBoundingSphere(),super(o,new Xt({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],c=new dt;c.setAttribute("position",new je(a,3)),c.computeBoundingSphere(),this.add(new Lt(c,new Gn({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Bp=new N,El,Gu,Ph=class extends bt{constructor(e=new N(0,0,1),t=new N(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",El===void 0&&(El=new dt,El.setAttribute("position",new je([0,0,0,0,1,0],3)),Gu=new Pr(.5,1,5,1),Gu.translate(0,-.5,0)),this.position.copy(t),this.line=new Hn(El,new Xt({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Lt(Gu,new Gn({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Bp.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Bp,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Ih=class extends An{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new dt;i.setAttribute("position",new je(t,3)),i.setAttribute("color",new je(n,3));let r=new Xt({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){let i=new Ze,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Lh=class{constructor(){this.type="ShapePath",this.color=new Ze,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Es,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,o){return this.currentPath.bezierCurveTo(e,t,n,i,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(p){let x=[];for(let y=0,_=p.length;y<_;y++){let b=p[y],T=new $n;T.curves=b.curves,x.push(T)}return x}function n(p,x){let y=x.length,_=!1;for(let b=y-1,T=0;T<y;b=T++){let E=x[b],C=x[T],S=C.x-E.x,A=C.y-E.y;if(Math.abs(A)>Number.EPSILON){if(A<0&&(E=x[T],S=-S,C=x[b],A=-A),p.y<E.y||p.y>C.y)continue;if(p.y===E.y){if(p.x===E.x)return!0}else{let R=A*(p.x-E.x)-S*(p.y-E.y);if(R===0)return!0;if(R<0)continue;_=!_}}else{if(p.y!==E.y)continue;if(C.x<=p.x&&p.x<=E.x||E.x<=p.x&&p.x<=C.x)return!0}}return _}let i=In.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,c,l=[];if(r.length===1)return a=r[0],c=new $n,c.curves=a.curves,l.push(c),l;let u=!i(r[0].getPoints());u=e?!u:u;let h=[],f=[],d=[],m=0,v;f[m]=void 0,d[m]=[];for(let p=0,x=r.length;p<x;p++)a=r[p],v=a.getPoints(),o=i(v),o=e?!o:o,o?(!u&&f[m]&&m++,f[m]={s:new $n,p:v},f[m].s.curves=a.curves,u&&m++,d[m]=[]):d[m].push({h:a,p:v[0]});if(!f[0])return t(r);if(f.length>1){let p=!1,x=0;for(let y=0,_=f.length;y<_;y++)h[y]=[];for(let y=0,_=f.length;y<_;y++){let b=d[y];for(let T=0;T<b.length;T++){let E=b[T],C=!0;for(let S=0;S<f.length;S++)n(E.p,f[S].p)&&(y!==S&&x++,C?(C=!1,h[S].push(E)):p=!0);C&&h[y].push(E)}}x>0&&p===!1&&(d=h)}let g;for(let p=0,x=f.length;p<x;p++){c=f[p].s,l.push(c),g=d[p];for(let y=0,_=g.length;y<_;y++)c.holes.push(g[y].h)}return l}},Dh=class extends wn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Pg(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function Ig(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function Lg(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function Jh(s,e,t,n){let i=Dg(n);switch(t){case qh:return s*e;case tc:return s*e/i.components*i.byteLength;case $r:return s*e/i.components*i.byteLength;case jr:return s*e*2/i.components*i.byteLength;case nc:return s*e*2/i.components*i.byteLength;case Xh:return s*e*3/i.components*i.byteLength;case $t:return s*e*4/i.components*i.byteLength;case ic:return s*e*4/i.components*i.byteLength;case Qr:case eo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case to:case no:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case rc:case ac:return Math.max(s,16)*Math.max(e,8)/4;case sc:case oc:return Math.max(s,8)*Math.max(e,8)/2;case cc:case lc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case hc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case fc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case pc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case mc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case gc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case vc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case xc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case yc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case _c:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case bc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case wc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ac:case Ec:case Tc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Cc:case Rc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Pc:case Ic:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dg(s){switch(s){case Dn:case Vh:return{byteLength:1,components:1};case Ls:case Gh:case Ds:return{byteLength:2,components:1};case Qa:case ec:return{byteLength:2,components:4};case si:case ja:case on:return{byteLength:4,components:1};case Hh:case Wh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var Nh=class{static contain(e,t){return Pg(e,t)}static cover(e,t){return Ig(e,t)}static fill(e){return Lg(e)}static getByteLength(e,t,n,i){return Jh(e,t,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function o0(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Ng(s){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],v=h[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let v=h[d];s.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Ug=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fg=`#ifdef USE_ALPHAHASH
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
#endif`,zg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Og=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vg=`#ifdef USE_AOMAP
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
#endif`,Gg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hg=`#ifdef USE_BATCHING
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
#endif`,Wg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zg=`#ifdef USE_IRIDESCENCE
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
#endif`,Kg=`#ifdef USE_BUMPMAP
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
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ev=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,iv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sv=`#define PI 3.141592653589793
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
} // validated`,rv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ov=`vec3 transformedNormal = objectNormal;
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
#endif`,av=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uv="gl_FragColor = linearToOutputTexel( gl_FragColor );",dv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fv=`#ifdef USE_ENVMAP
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
#endif`,pv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mv=`#ifdef USE_ENVMAP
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
#endif`,gv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vv=`#ifdef USE_ENVMAP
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
#endif`,xv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_v=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bv=`#ifdef USE_GRADIENTMAP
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
}`,wv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ev=`uniform bool receiveShadow;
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
#endif`,Tv=`#ifdef USE_ENVMAP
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
#endif`,Cv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lv=`PhysicalMaterial material;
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
#endif`,Dv=`struct PhysicalMaterial {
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
}`,Nv=`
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
#endif`,Uv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ov=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wv=`#if defined( USE_POINTS_UV )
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
#endif`,qv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jv=`#ifdef USE_MORPHTARGETS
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
#endif`,$v=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ix=`#ifdef USE_NORMALMAP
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
#endif`,sx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ox=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ax=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ux=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yx=`float getShadowMask() {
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
}`,_x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,bx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wx=`#ifdef USE_SKINNING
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
#endif`,Sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ax=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ex=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cx=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#ifdef USE_TRANSMISSION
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ux=`uniform sampler2D t2D;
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`#include <common>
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
}`,Vx=`#if DEPTH_PACKING == 3200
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
}`,Gx=`#define DISTANCE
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
}`,Hx=`#define DISTANCE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`uniform float scale;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Zx=`#include <common>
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
}`,Kx=`uniform vec3 diffuse;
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
}`,Jx=`#define LAMBERT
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
}`,$x=`#define LAMBERT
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
}`,jx=`#define MATCAP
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
}`,Qx=`#define MATCAP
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
}`,e2=`#define NORMAL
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
}`,t2=`#define NORMAL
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
}`,n2=`#define PHONG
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
}`,i2=`#define PHONG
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
}`,s2=`#define STANDARD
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
}`,r2=`#define STANDARD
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
}`,o2=`#define TOON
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
}`,a2=`#define TOON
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
}`,c2=`uniform float size;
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
}`,l2=`uniform vec3 diffuse;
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
}`,h2=`#include <common>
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
}`,u2=`uniform vec3 color;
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
}`,d2=`uniform float rotation;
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
}`,f2=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:Ug,alphahash_pars_fragment:Fg,alphamap_fragment:zg,alphamap_pars_fragment:Og,alphatest_fragment:Bg,alphatest_pars_fragment:kg,aomap_fragment:Vg,aomap_pars_fragment:Gg,batching_pars_vertex:Hg,batching_vertex:Wg,begin_vertex:qg,beginnormal_vertex:Xg,bsdfs:Yg,iridescence_fragment:Zg,bumpmap_pars_fragment:Kg,clipping_planes_fragment:Jg,clipping_planes_pars_fragment:$g,clipping_planes_pars_vertex:jg,clipping_planes_vertex:Qg,color_fragment:ev,color_pars_fragment:tv,color_pars_vertex:nv,color_vertex:iv,common:sv,cube_uv_reflection_fragment:rv,defaultnormal_vertex:ov,displacementmap_pars_vertex:av,displacementmap_vertex:cv,emissivemap_fragment:lv,emissivemap_pars_fragment:hv,colorspace_fragment:uv,colorspace_pars_fragment:dv,envmap_fragment:fv,envmap_common_pars_fragment:pv,envmap_pars_fragment:mv,envmap_pars_vertex:gv,envmap_physical_pars_fragment:Tv,envmap_vertex:vv,fog_vertex:xv,fog_pars_vertex:yv,fog_fragment:_v,fog_pars_fragment:Mv,gradientmap_pars_fragment:bv,lightmap_pars_fragment:wv,lights_lambert_fragment:Sv,lights_lambert_pars_fragment:Av,lights_pars_begin:Ev,lights_toon_fragment:Cv,lights_toon_pars_fragment:Rv,lights_phong_fragment:Pv,lights_phong_pars_fragment:Iv,lights_physical_fragment:Lv,lights_physical_pars_fragment:Dv,lights_fragment_begin:Nv,lights_fragment_maps:Uv,lights_fragment_end:Fv,logdepthbuf_fragment:zv,logdepthbuf_pars_fragment:Ov,logdepthbuf_pars_vertex:Bv,logdepthbuf_vertex:kv,map_fragment:Vv,map_pars_fragment:Gv,map_particle_fragment:Hv,map_particle_pars_fragment:Wv,metalnessmap_fragment:qv,metalnessmap_pars_fragment:Xv,morphinstance_vertex:Yv,morphcolor_vertex:Zv,morphnormal_vertex:Kv,morphtarget_pars_vertex:Jv,morphtarget_vertex:$v,normal_fragment_begin:jv,normal_fragment_maps:Qv,normal_pars_fragment:ex,normal_pars_vertex:tx,normal_vertex:nx,normalmap_pars_fragment:ix,clearcoat_normal_fragment_begin:sx,clearcoat_normal_fragment_maps:rx,clearcoat_pars_fragment:ox,iridescence_pars_fragment:ax,opaque_fragment:cx,packing:lx,premultiplied_alpha_fragment:hx,project_vertex:ux,dithering_fragment:dx,dithering_pars_fragment:fx,roughnessmap_fragment:px,roughnessmap_pars_fragment:mx,shadowmap_pars_fragment:gx,shadowmap_pars_vertex:vx,shadowmap_vertex:xx,shadowmask_pars_fragment:yx,skinbase_vertex:_x,skinning_pars_vertex:Mx,skinning_vertex:bx,skinnormal_vertex:wx,specularmap_fragment:Sx,specularmap_pars_fragment:Ax,tonemapping_fragment:Ex,tonemapping_pars_fragment:Tx,transmission_fragment:Cx,transmission_pars_fragment:Rx,uv_pars_fragment:Px,uv_pars_vertex:Ix,uv_vertex:Lx,worldpos_vertex:Dx,background_vert:Nx,background_frag:Ux,backgroundCube_vert:Fx,backgroundCube_frag:zx,cube_vert:Ox,cube_frag:Bx,depth_vert:kx,depth_frag:Vx,distanceRGBA_vert:Gx,distanceRGBA_frag:Hx,equirect_vert:Wx,equirect_frag:qx,linedashed_vert:Xx,linedashed_frag:Yx,meshbasic_vert:Zx,meshbasic_frag:Kx,meshlambert_vert:Jx,meshlambert_frag:$x,meshmatcap_vert:jx,meshmatcap_frag:Qx,meshnormal_vert:e2,meshnormal_frag:t2,meshphong_vert:n2,meshphong_frag:i2,meshphysical_vert:s2,meshphysical_frag:r2,meshtoon_vert:o2,meshtoon_frag:a2,points_vert:c2,points_frag:l2,shadow_vert:h2,shadow_frag:u2,sprite_vert:d2,sprite_frag:f2},qe={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Yn={basic:{uniforms:Qt([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Qt([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Ze(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Qt([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Qt([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Qt([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Ze(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Qt([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Qt([qe.points,qe.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Qt([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Qt([qe.common,qe.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Qt([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Qt([qe.sprite,qe.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:Qt([qe.common,qe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:Qt([qe.lights,qe.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Yn.physical={uniforms:Qt([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var $h={r:0,b:0,g:0},zs=new fn,p2=new ot;function m2(s,e,t,n,i,r,o){let a=new Ze(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function v(y){let _=!1,b=m(y);b===null?p(a,c):b&&b.isColor&&(p(b,1),_=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,_){let b=m(_);b&&(b.isCubeTexture||b.mapping===Ps)?(u===void 0&&(u=new Lt(new Wi(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Fs(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),zs.copy(_.backgroundRotation),zs.x*=-1,zs.y*=-1,zs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(p2.makeRotationFromEuler(zs)),u.material.toneMapped=xt.getTransfer(b.colorSpace)!==At,(h!==b||f!==b.version||d!==s.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,d=s.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Lt(new Cs(2,2),new pn({name:"BackgroundMaterial",uniforms:Fs(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=xt.getTransfer(b.colorSpace)!==At,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,d=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,_){y.getRGB($h,Kd(s)),n.buffers.color.setClear($h.r,$h.g,$h.b,_,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:v,addToRenderList:g,dispose:x}}function g2(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(A,R,F,k,H){let Z=!1,ee=h(k,F,R);r!==ee&&(r=ee,l(r.object)),Z=d(A,k,F,H),Z&&m(A,k,F,H),H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,_(A,R,F,k),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return s.createVertexArray()}function l(A){return s.bindVertexArray(A)}function u(A){return s.deleteVertexArray(A)}function h(A,R,F){let k=F.wireframe===!0,H=n[A.id];H===void 0&&(H={},n[A.id]=H);let Z=H[R.id];Z===void 0&&(Z={},H[R.id]=Z);let ee=Z[k];return ee===void 0&&(ee=f(c()),Z[k]=ee),ee}function f(A){let R=[],F=[],k=[];for(let H=0;H<t;H++)R[H]=0,F[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:k,object:A,attributes:{},index:null}}function d(A,R,F,k){let H=r.attributes,Z=R.attributes,ee=0,ce=F.getAttributes();for(let Y in ce)if(ce[Y].location>=0){let q=H[Y],J=Z[Y];if(J===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(J=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(J=A.instanceColor)),q===void 0||q.attribute!==J||J&&q.data!==J.data)return!0;ee++}return r.attributesNum!==ee||r.index!==k}function m(A,R,F,k){let H={},Z=R.attributes,ee=0,ce=F.getAttributes();for(let Y in ce)if(ce[Y].location>=0){let q=Z[Y];q===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(q=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(q=A.instanceColor));let J={};J.attribute=q,q&&q.data&&(J.data=q.data),H[Y]=J,ee++}r.attributes=H,r.attributesNum=ee,r.index=k}function v(){let A=r.newAttributes;for(let R=0,F=A.length;R<F;R++)A[R]=0}function g(A){p(A,0)}function p(A,R){let F=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;F[A]=1,k[A]===0&&(s.enableVertexAttribArray(A),k[A]=1),H[A]!==R&&(s.vertexAttribDivisor(A,R),H[A]=R)}function x(){let A=r.newAttributes,R=r.enabledAttributes;for(let F=0,k=R.length;F<k;F++)R[F]!==A[F]&&(s.disableVertexAttribArray(F),R[F]=0)}function y(A,R,F,k,H,Z,ee){ee===!0?s.vertexAttribIPointer(A,R,F,H,Z):s.vertexAttribPointer(A,R,F,k,H,Z)}function _(A,R,F,k){v();let H=k.attributes,Z=F.getAttributes(),ee=R.defaultAttributeValues;for(let ce in Z){let Y=Z[ce];if(Y.location>=0){let B=H[ce];if(B===void 0&&(ce==="instanceMatrix"&&A.instanceMatrix&&(B=A.instanceMatrix),ce==="instanceColor"&&A.instanceColor&&(B=A.instanceColor)),B!==void 0){let q=B.normalized,J=B.itemSize,ae=e.get(B);if(ae===void 0)continue;let te=ae.buffer,ne=ae.type,ge=ae.bytesPerElement,V=ne===s.INT||ne===s.UNSIGNED_INT||B.gpuType===ja;if(B.isInterleavedBufferAttribute){let $=B.data,ve=$.stride,Pe=B.offset;if($.isInstancedInterleavedBuffer){for(let Ue=0;Ue<Y.locationSize;Ue++)p(Y.location+Ue,$.meshPerAttribute);A.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Ue=0;Ue<Y.locationSize;Ue++)g(Y.location+Ue);s.bindBuffer(s.ARRAY_BUFFER,te);for(let Ue=0;Ue<Y.locationSize;Ue++)y(Y.location+Ue,J/Y.locationSize,ne,q,ve*ge,(Pe+J/Y.locationSize*Ue)*ge,V)}else{if(B.isInstancedBufferAttribute){for(let $=0;$<Y.locationSize;$++)p(Y.location+$,B.meshPerAttribute);A.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let $=0;$<Y.locationSize;$++)g(Y.location+$);s.bindBuffer(s.ARRAY_BUFFER,te);for(let $=0;$<Y.locationSize;$++)y(Y.location+$,J/Y.locationSize,ne,q,J*ge,J/Y.locationSize*$*ge,V)}}else if(ee!==void 0){let q=ee[ce];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(Y.location,q);break;case 3:s.vertexAttrib3fv(Y.location,q);break;case 4:s.vertexAttrib4fv(Y.location,q);break;default:s.vertexAttrib1fv(Y.location,q)}}}}x()}function b(){C();for(let A in n){let R=n[A];for(let F in R){let k=R[F];for(let H in k)u(k[H].object),delete k[H];delete R[F]}delete n[A]}}function T(A){if(n[A.id]===void 0)return;let R=n[A.id];for(let F in R){let k=R[F];for(let H in k)u(k[H].object),delete k[H];delete R[F]}delete n[A.id]}function E(A){for(let R in n){let F=n[R];if(F[A.id]===void 0)continue;let k=F[A.id];for(let H in k)u(k[H].object),delete k[H];delete F[A.id]}}function C(){S(),o=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function v2(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v]*f[v];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function x2(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==$t&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===Ds&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Dn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==on&&!C)}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:b,maxSamples:T}}function y2(s){let e=this,t=null,n=0,i=!1,r=!1,o=new On,a=new ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=s.get(h);if(!i||m===null||m.length===0||r&&!g)r?u(null):l();else{let x=r?0:n,y=x*4,_=p.clippingState||null;c.value=_,_=u(m,f,y,d);for(let b=0;b!==y;++b)_[b]=t[b];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let p=d+v*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,_=d;y!==v;++y,_+=4)o.copy(h[y]).applyMatrix4(x,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function _2(s){let e=new WeakMap;function t(o,a){return a===Zr?o.mapping=ii:a===Kr&&(o.mapping=Si),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Zr||a===Kr)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Do(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var so=4,zm=[.125,.215,.35,.446,.526,.582],ks=20,nf=new Rs,Om=new Ze,sf=null,rf=0,of=0,af=!1,Bs=(1+Math.sqrt(5))/2,io=1/Bs,Bm=[new N(-Bs,io,0),new N(Bs,io,0),new N(-io,0,Bs),new N(io,0,Bs),new N(0,Bs,-io),new N(0,Bs,io),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],M2=new N,Nc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=M2}=r;sf=this._renderer.getRenderTarget(),rf=this._renderer.getActiveCubeFace(),of=this._renderer.getActiveMipmapLevel(),af=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sf,rf,of),this._renderer.xr.enabled=af,e.scissorTest=!1,jh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ii||e.mapping===Si?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sf=this._renderer.getRenderTarget(),rf=this._renderer.getActiveCubeFace(),of=this._renderer.getActiveMipmapLevel(),af=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ut,minFilter:Ut,generateMipmaps:!1,type:Ds,format:$t,colorSpace:Hi,depthBuffer:!1},i=km(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=km(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=b2(r)),this._blurMaterial=w2(r,e,t)}return i}_compileMaterial(e){let t=new Lt(this._lodPlanes[0],e);this._renderer.compile(t,nf)}_sceneToCubeUV(e,t,n,i,r){let c=new Nt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Om),h.toneMapping=ni,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let v=new Gn({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),g=new Lt(new Wi,v),p=!1,x=e.background;x?x.isColor&&(v.color.copy(x),e.background=null,p=!0):(v.color.copy(Om),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));let b=this._cubeSize;jh(i,_*b,y>2?b:0,b,b),h.setRenderTarget(i),p&&h.render(g,c),h.render(e,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ii||e.mapping===Si;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vm());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;jh(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,nf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Bm[(i-r-1)%Bm.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Lt(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ks-1),v=r/m,g=isFinite(r)?1+Math.floor(u*v):ks;g>ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ks}`);let p=[],x=0;for(let E=0;E<ks;++E){let C=E/v,S=Math.exp(-C*C/2);p.push(S),E===0?x+=S:E<g&&(x+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/x;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;let _=this._sizeLods[i],b=3*_*(i>y-so?i-y+so:0),T=4*(this._cubeSize-_);jh(t,b,T,3*_,2*_),c.setRenderTarget(t),c.render(h,nf)}};function b2(s){let e=[],t=[],n=[],i=s,r=s-so+1+zm.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-so?c=zm[o-s+so-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,v=3,g=2,p=1,x=new Float32Array(v*m*d),y=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let T=0;T<d;T++){let E=T%3*2/3-1,C=T>2?0:-1,S=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];x.set(S,v*m*T),y.set(f,g*m*T);let A=[T,T,T,T,T,T];_.set(A,p*m*T)}let b=new dt;b.setAttribute("position",new wt(x,v)),b.setAttribute("uv",new wt(y,g)),b.setAttribute("faceIndex",new wt(_,p)),e.push(b),i>so&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function km(s,e,t){let n=new Sn(s,e,t);return n.texture.mapping=Ps,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jh(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function w2(s,e,t){let n=new Float32Array(ks),i=new N(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:vf(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Vm(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vf(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Gm(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function vf(){return`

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
	`}function S2(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Zr||c===Kr,u=c===ii||c===Si;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Nc(s)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&i(d)?(t===null&&(t=new Nc(s)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function A2(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&_r("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function E2(s,e,t,n){let i={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,m=h.attributes.position,v=0;if(d!==null){let x=d.array;v=d.version;for(let y=0,_=x.length;y<_;y+=3){let b=x[y+0],T=x[y+1],E=x[y+2];f.push(b,T,T,E,E,b)}}else if(m!==void 0){let x=m.array;v=m.version;for(let y=0,_=x.length/3-1;y<_;y+=3){let b=y+0,T=y+1,E=y+2;f.push(b,T,T,E,E,b)}}else return;let g=new(Yd(f)?wr:br)(f,1);g.version=v;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function T2(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function h(f,d,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,m);let p=0;for(let x=0;x<m;x++)p+=d[x]*v[x];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function C2(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function R2(s,e,t){let n=new WeakMap,i=new yt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),v===!0&&(y=3);let _=a.attributes.position.count*y,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*b*4*h),E=new ys(T,_,b,h);E.type=on,E.needsUpdate=!0;let C=y*4;for(let A=0;A<h;A++){let R=g[A],F=p[A],k=x[A],H=_*b*4*A;for(let Z=0;Z<R.count;Z++){let ee=Z*C;d===!0&&(i.fromBufferAttribute(R,Z),T[H+ee+0]=i.x,T[H+ee+1]=i.y,T[H+ee+2]=i.z,T[H+ee+3]=0),m===!0&&(i.fromBufferAttribute(F,Z),T[H+ee+4]=i.x,T[H+ee+5]=i.y,T[H+ee+6]=i.z,T[H+ee+7]=0),v===!0&&(i.fromBufferAttribute(k,Z),T[H+ee+8]=i.x,T[H+ee+9]=i.y,T[H+ee+10]=i.z,T[H+ee+11]=k.itemSize===4?i.w:1)}}f={count:h,texture:E,size:new Re(_,b)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function P2(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return h}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var a0=new It,Hm=new Tr(1,1),c0=new ys,l0=new yi,h0=new qi,Wm=[],qm=[],Xm=new Float32Array(16),Ym=new Float32Array(9),Zm=new Float32Array(4);function oo(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Wm[i];if(r===void 0&&(r=new Float32Array(i),Wm[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Gt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ht(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function eu(s,e){let t=qm[e];t===void 0&&(t=new Int32Array(e),qm[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function I2(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function L2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2fv(this.addr,e),Ht(t,e)}}function D2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;s.uniform3fv(this.addr,e),Ht(t,e)}}function N2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4fv(this.addr,e),Ht(t,e)}}function U2(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;Zm.set(n),s.uniformMatrix2fv(this.addr,!1,Zm),Ht(t,n)}}function F2(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;Ym.set(n),s.uniformMatrix3fv(this.addr,!1,Ym),Ht(t,n)}}function z2(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;Xm.set(n),s.uniformMatrix4fv(this.addr,!1,Xm),Ht(t,n)}}function O2(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function B2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2iv(this.addr,e),Ht(t,e)}}function k2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;s.uniform3iv(this.addr,e),Ht(t,e)}}function V2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4iv(this.addr,e),Ht(t,e)}}function G2(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function H2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2uiv(this.addr,e),Ht(t,e)}}function W2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;s.uniform3uiv(this.addr,e),Ht(t,e)}}function q2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4uiv(this.addr,e),Ht(t,e)}}function X2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Hm.compareFunction=Zh,r=Hm):r=a0,t.setTexture2D(e||r,i)}function Y2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||l0,i)}function Z2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||h0,i)}function K2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||c0,i)}function J2(s){switch(s){case 5126:return I2;case 35664:return L2;case 35665:return D2;case 35666:return N2;case 35674:return U2;case 35675:return F2;case 35676:return z2;case 5124:case 35670:return O2;case 35667:case 35671:return B2;case 35668:case 35672:return k2;case 35669:case 35673:return V2;case 5125:return G2;case 36294:return H2;case 36295:return W2;case 36296:return q2;case 35678:case 36198:case 36298:case 36306:case 35682:return X2;case 35679:case 36299:case 36307:return Y2;case 35680:case 36300:case 36308:case 36293:return Z2;case 36289:case 36303:case 36311:case 36292:return K2}}function $2(s,e){s.uniform1fv(this.addr,e)}function j2(s,e){let t=oo(e,this.size,2);s.uniform2fv(this.addr,t)}function Q2(s,e){let t=oo(e,this.size,3);s.uniform3fv(this.addr,t)}function ey(s,e){let t=oo(e,this.size,4);s.uniform4fv(this.addr,t)}function ty(s,e){let t=oo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function ny(s,e){let t=oo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function iy(s,e){let t=oo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function sy(s,e){s.uniform1iv(this.addr,e)}function ry(s,e){s.uniform2iv(this.addr,e)}function oy(s,e){s.uniform3iv(this.addr,e)}function ay(s,e){s.uniform4iv(this.addr,e)}function cy(s,e){s.uniform1uiv(this.addr,e)}function ly(s,e){s.uniform2uiv(this.addr,e)}function hy(s,e){s.uniform3uiv(this.addr,e)}function uy(s,e){s.uniform4uiv(this.addr,e)}function dy(s,e,t){let n=this.cache,i=e.length,r=eu(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a0,r[o])}function fy(s,e,t){let n=this.cache,i=e.length,r=eu(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||l0,r[o])}function py(s,e,t){let n=this.cache,i=e.length,r=eu(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||h0,r[o])}function my(s,e,t){let n=this.cache,i=e.length,r=eu(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||c0,r[o])}function gy(s){switch(s){case 5126:return $2;case 35664:return j2;case 35665:return Q2;case 35666:return ey;case 35674:return ty;case 35675:return ny;case 35676:return iy;case 5124:case 35670:return sy;case 35667:case 35671:return ry;case 35668:case 35672:return oy;case 35669:case 35673:return ay;case 5125:return cy;case 36294:return ly;case 36295:return hy;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return dy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return py;case 36289:case 36303:case 36311:case 36292:return my}}var lf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=J2(t.type)}},hf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gy(t.type)}},uf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},cf=/(\w+)(\])?(\[|\.)?/g;function Km(s,e){s.seq.push(e),s.map[e.id]=e}function vy(s,e,t){let n=s.name,i=n.length;for(cf.lastIndex=0;;){let r=cf.exec(n),o=cf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Km(t,l===void 0?new lf(a,s,e):new hf(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new uf(a),Km(t,h)),t=h}}}var ro=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);vy(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Jm(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var xy=37297,yy=0;function _y(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var $m=new ut;function My(s){xt._getMatrix($m,xt.workingColorSpace,s);let e=`mat3( ${$m.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(s)){case vr:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function jm(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+_y(s.getShaderSource(e),a)}else return r}function by(s,e){let t=My(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function wy(s,e){let t;switch(e){case Ad:t="Linear";break;case Ed:t="Reinhard";break;case Td:t="Cineon";break;case Cd:t="ACESFilmic";break;case Pd:t="AgX";break;case Id:t="Neutral";break;case Rd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qh=new N;function Sy(){xt.getLuminanceCoefficients(Qh);let s=Qh.x.toFixed(4),e=Qh.y.toFixed(4),t=Qh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ay(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dc).join(`
`)}function Ey(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ty(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Dc(s){return s!==""}function Qm(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function e0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Cy=/^[ \t]*#include +<([\w\d./]+)>/gm;function df(s){return s.replace(Cy,Py)}var Ry=new Map;function Py(s,e){let t=pt[e];if(t===void 0){let n=Ry.get(e);if(n!==void 0)t=pt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return df(t)}var Iy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function t0(s){return s.replace(Iy,Ly)}function Ly(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function n0(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Dy(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Fh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===sd?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===qn&&(e="SHADOWMAP_TYPE_VSM"),e}function Ny(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ii:case Si:e="ENVMAP_TYPE_CUBE";break;case Ps:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Uy(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Si&&(e="ENVMAP_MODE_REFRACTION"),e}function Fy(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Yr:e="ENVMAP_BLENDING_MULTIPLY";break;case wd:e="ENVMAP_BLENDING_MIX";break;case Sd:e="ENVMAP_BLENDING_ADD";break}return e}function zy(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Oy(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Dy(t),l=Ny(t),u=Uy(t),h=Fy(t),f=zy(t),d=Ay(t),m=Ey(r),v=i.createProgram(),g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Dc).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Dc).join(`
`),p.length>0&&(p+=`
`)):(g=[n0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dc).join(`
`),p=[n0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?pt.tonemapping_pars_fragment:"",t.toneMapping!==ni?wy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,by("linearToOutputTexel",t.outputColorSpace),Sy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Dc).join(`
`)),o=df(o),o=Qm(o,t),o=e0(o,t),a=df(a),a=Qm(a,t),a=e0(a,t),o=t0(o),a=t0(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=x+g+o,_=x+p+a,b=Jm(i,i.VERTEX_SHADER,y),T=Jm(i,i.FRAGMENT_SHADER,_);i.attachShader(v,b),i.attachShader(v,T),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function E(R){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(v)||"",k=i.getShaderInfoLog(b)||"",H=i.getShaderInfoLog(T)||"",Z=F.trim(),ee=k.trim(),ce=H.trim(),Y=!0,B=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,b,T);else{let q=jm(i,b,"vertex"),J=jm(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+Z+`
`+q+`
`+J)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(ee===""||ce==="")&&(B=!1);B&&(R.diagnostics={runnable:Y,programLog:Z,vertexShader:{log:ee,prefix:g},fragmentShader:{log:ce,prefix:p}})}i.deleteShader(b),i.deleteShader(T),C=new ro(i,v),S=Ty(i,v)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(v,xy)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yy++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=T,this}var By=0,ff=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pf(e),t.set(e,n)),n}},pf=class{constructor(e){this.id=By++,this.code=e,this.usedTimes=0}};function ky(s,e,t,n,i,r,o){let a=new _s,c=new ff,l=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,A,R,F,k){let H=F.fog,Z=k.geometry,ee=S.isMeshStandardMaterial?F.environment:null,ce=(S.isMeshStandardMaterial?t:e).get(S.envMap||ee),Y=ce&&ce.mapping===Ps?ce.image.height:null,B=m[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let q=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,J=q!==void 0?q.length:0,ae=0;Z.morphAttributes.position!==void 0&&(ae=1),Z.morphAttributes.normal!==void 0&&(ae=2),Z.morphAttributes.color!==void 0&&(ae=3);let te,ne,ge,V;if(B){let ct=Yn[B];te=ct.vertexShader,ne=ct.fragmentShader}else te=S.vertexShader,ne=S.fragmentShader,c.update(S),ge=c.getVertexShaderID(S),V=c.getFragmentShaderID(S);let $=s.getRenderTarget(),ve=s.state.buffers.depth.getReversed(),Pe=k.isInstancedMesh===!0,Ue=k.isBatchedMesh===!0,He=!!S.map,ke=!!S.matcap,I=!!ce,le=!!S.aoMap,de=!!S.lightMap,fe=!!S.bumpMap,re=!!S.normalMap,_e=!!S.displacementMap,Ae=!!S.emissiveMap,Te=!!S.metalnessMap,pe=!!S.roughnessMap,Me=S.anisotropy>0,P=S.clearcoat>0,w=S.dispersion>0,L=S.iridescence>0,z=S.sheen>0,j=S.transmission>0,G=Me&&!!S.anisotropyMap,he=P&&!!S.clearcoatMap,oe=P&&!!S.clearcoatNormalMap,me=P&&!!S.clearcoatRoughnessMap,we=L&&!!S.iridescenceMap,ie=L&&!!S.iridescenceThicknessMap,Se=z&&!!S.sheenColorMap,Be=z&&!!S.sheenRoughnessMap,Le=!!S.specularMap,Ie=!!S.specularColorMap,We=!!S.specularIntensityMap,O=j&&!!S.transmissionMap,Ce=j&&!!S.thicknessMap,Ne=!!S.gradientMap,Ve=!!S.alphaMap,De=S.alphaTest>0,se=!!S.alphaHash,Ye=!!S.extensions,et=ni;S.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(et=s.toneMapping);let gt={shaderID:B,shaderType:S.type,shaderName:S.name,vertexShader:te,fragmentShader:ne,defines:S.defines,customVertexShaderID:ge,customFragmentShaderID:V,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Ue,batchingColor:Ue&&k._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&k.instanceColor!==null,instancingMorph:Pe&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?s.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Hi,alphaToCoverage:!!S.alphaToCoverage,map:He,matcap:ke,envMap:I,envMapMode:I&&ce.mapping,envMapCubeUVHeight:Y,aoMap:le,lightMap:de,bumpMap:fe,normalMap:re,displacementMap:f&&_e,emissiveMap:Ae,normalMapObjectSpace:re&&S.normalMapType===Od,normalMapTangentSpace:re&&S.normalMapType===Ai,metalnessMap:Te,roughnessMap:pe,anisotropy:Me,anisotropyMap:G,clearcoat:P,clearcoatMap:he,clearcoatNormalMap:oe,clearcoatRoughnessMap:me,dispersion:w,iridescence:L,iridescenceMap:we,iridescenceThicknessMap:ie,sheen:z,sheenColorMap:Se,sheenRoughnessMap:Be,specularMap:Le,specularColorMap:Ie,specularIntensityMap:We,transmission:j,transmissionMap:O,thicknessMap:Ce,gradientMap:Ne,opaque:S.transparent===!1&&S.blending===ki&&S.alphaToCoverage===!1,alphaMap:Ve,alphaTest:De,alphaHash:se,combine:S.combine,mapUv:He&&v(S.map.channel),aoMapUv:le&&v(S.aoMap.channel),lightMapUv:de&&v(S.lightMap.channel),bumpMapUv:fe&&v(S.bumpMap.channel),normalMapUv:re&&v(S.normalMap.channel),displacementMapUv:_e&&v(S.displacementMap.channel),emissiveMapUv:Ae&&v(S.emissiveMap.channel),metalnessMapUv:Te&&v(S.metalnessMap.channel),roughnessMapUv:pe&&v(S.roughnessMap.channel),anisotropyMapUv:G&&v(S.anisotropyMap.channel),clearcoatMapUv:he&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:oe&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Be&&v(S.sheenRoughnessMap.channel),specularMapUv:Le&&v(S.specularMap.channel),specularColorMapUv:Ie&&v(S.specularColorMap.channel),specularIntensityMapUv:We&&v(S.specularIntensityMap.channel),transmissionMapUv:O&&v(S.transmissionMap.channel),thicknessMapUv:Ce&&v(S.thicknessMap.channel),alphaMapUv:Ve&&v(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(re||Me),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Z.attributes.uv&&(He||Ve),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:k.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ae,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:et,decodeVideoTexture:He&&S.map.isVideoTexture===!0&&xt.getTransfer(S.map.colorSpace)===At,decodeVideoTextureEmissive:Ae&&S.emissiveMap.isVideoTexture===!0&&xt.getTransfer(S.emissiveMap.colorSpace)===At,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Xn,flipSided:S.side===jt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ye&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&S.extensions.multiDraw===!0||Ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function p(S){let A=[];if(S.shaderID?A.push(S.shaderID):(A.push(S.customVertexShaderID),A.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)A.push(R),A.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(x(A,S),y(A,S),A.push(s.outputColorSpace)),A.push(S.customProgramCacheKey),A.join()}function x(S,A){S.push(A.precision),S.push(A.outputColorSpace),S.push(A.envMapMode),S.push(A.envMapCubeUVHeight),S.push(A.mapUv),S.push(A.alphaMapUv),S.push(A.lightMapUv),S.push(A.aoMapUv),S.push(A.bumpMapUv),S.push(A.normalMapUv),S.push(A.displacementMapUv),S.push(A.emissiveMapUv),S.push(A.metalnessMapUv),S.push(A.roughnessMapUv),S.push(A.anisotropyMapUv),S.push(A.clearcoatMapUv),S.push(A.clearcoatNormalMapUv),S.push(A.clearcoatRoughnessMapUv),S.push(A.iridescenceMapUv),S.push(A.iridescenceThicknessMapUv),S.push(A.sheenColorMapUv),S.push(A.sheenRoughnessMapUv),S.push(A.specularMapUv),S.push(A.specularColorMapUv),S.push(A.specularIntensityMapUv),S.push(A.transmissionMapUv),S.push(A.thicknessMapUv),S.push(A.combine),S.push(A.fogExp2),S.push(A.sizeAttenuation),S.push(A.morphTargetsCount),S.push(A.morphAttributeCount),S.push(A.numDirLights),S.push(A.numPointLights),S.push(A.numSpotLights),S.push(A.numSpotLightMaps),S.push(A.numHemiLights),S.push(A.numRectAreaLights),S.push(A.numDirLightShadows),S.push(A.numPointLightShadows),S.push(A.numSpotLightShadows),S.push(A.numSpotLightShadowsWithMaps),S.push(A.numLightProbes),S.push(A.shadowMapType),S.push(A.toneMapping),S.push(A.numClippingPlanes),S.push(A.numClipIntersection),S.push(A.depthPacking)}function y(S,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),A.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let A=m[S.type],R;if(A){let F=Yn[A];R=Jd.clone(F.uniforms)}else R=S.uniforms;return R}function b(S,A){let R;for(let F=0,k=u.length;F<k;F++){let H=u[F];if(H.cacheKey===A){R=H,++R.usedTimes;break}}return R===void 0&&(R=new Oy(s,A,S,r),u.push(R)),R}function T(S){if(--S.usedTimes===0){let A=u.indexOf(S);u[A]=u[u.length-1],u.pop(),S.destroy()}}function E(S){c.remove(S)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:b,releaseProgram:T,releaseShaderCache:E,programs:u,dispose:C}}function Vy(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Gy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function i0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function s0(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,d,m,v,g){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},s[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=g),e++,p}function a(h,f,d,m,v,g){let p=o(h,f,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(h,f,d,m,v,g){let p=o(h,f,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||Gy),n.length>1&&n.sort(f||i0),i.length>1&&i.sort(f||i0)}function u(){for(let h=e,f=s.length;h<f;h++){let d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function Hy(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new s0,s.set(n,[o])):i>=r.length?(o=new s0,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Wy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ze};break;case"SpotLight":t={position:new N,direction:new N,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new N,halfWidth:new N,halfHeight:new N};break}return s[e.id]=t,t}}}function qy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Xy=0;function Yy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Zy(s){let e=new Wy,t=qy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let i=new N,r=new ot,o=new ot;function a(l){let u=0,h=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,x=0,y=0,_=0,b=0,T=0,E=0;l.sort(Yy);for(let S=0,A=l.length;S<A;S++){let R=l[S],F=R.color,k=R.intensity,H=R.distance,Z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=F.r*k,h+=F.g*k,f+=F.b*k;else if(R.isLightProbe){for(let ee=0;ee<9;ee++)n.probe[ee].addScaledVector(R.sh.coefficients[ee],k);E++}else if(R.isDirectionalLight){let ee=e.get(R);if(ee.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ce=R.shadow,Y=t.get(R);Y.shadowIntensity=ce.intensity,Y.shadowBias=ce.bias,Y.shadowNormalBias=ce.normalBias,Y.shadowRadius=ce.radius,Y.shadowMapSize=ce.mapSize,n.directionalShadow[d]=Y,n.directionalShadowMap[d]=Z,n.directionalShadowMatrix[d]=R.shadow.matrix,x++}n.directional[d]=ee,d++}else if(R.isSpotLight){let ee=e.get(R);ee.position.setFromMatrixPosition(R.matrixWorld),ee.color.copy(F).multiplyScalar(k),ee.distance=H,ee.coneCos=Math.cos(R.angle),ee.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),ee.decay=R.decay,n.spot[v]=ee;let ce=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,ce.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[v]=ce.matrix,R.castShadow){let Y=t.get(R);Y.shadowIntensity=ce.intensity,Y.shadowBias=ce.bias,Y.shadowNormalBias=ce.normalBias,Y.shadowRadius=ce.radius,Y.shadowMapSize=ce.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=Z,_++}v++}else if(R.isRectAreaLight){let ee=e.get(R);ee.color.copy(F).multiplyScalar(k),ee.halfWidth.set(R.width*.5,0,0),ee.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=ee,g++}else if(R.isPointLight){let ee=e.get(R);if(ee.color.copy(R.color).multiplyScalar(R.intensity),ee.distance=R.distance,ee.decay=R.decay,R.castShadow){let ce=R.shadow,Y=t.get(R);Y.shadowIntensity=ce.intensity,Y.shadowBias=ce.bias,Y.shadowNormalBias=ce.normalBias,Y.shadowRadius=ce.radius,Y.shadowMapSize=ce.mapSize,Y.shadowCameraNear=ce.camera.near,Y.shadowCameraFar=ce.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=Z,n.pointShadowMatrix[m]=R.shadow.matrix,y++}n.point[m]=ee,m++}else if(R.isHemisphereLight){let ee=e.get(R);ee.skyColor.copy(R.color).multiplyScalar(k),ee.groundColor.copy(R.groundColor).multiplyScalar(k),n.hemi[p]=ee,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==x||C.numPointShadows!==y||C.numSpotShadows!==_||C.numSpotMaps!==b||C.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+b-T,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,C.directionalLength=d,C.pointLength=m,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=x,C.numPointShadows=y,C.numSpotShadows=_,C.numSpotMaps=b,C.numLightProbes=E,n.version=Xy++)}function c(l,u){let h=0,f=0,d=0,m=0,v=0,g=u.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let y=l[p];if(y.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),h++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function r0(s){let e=new Zy(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ky(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new r0(s),e.set(i,[a])):r>=o.length?(a=new r0(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Jy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$y=`uniform sampler2D shadow_pass;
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
}`;function jy(s,e,t){let n=new bi,i=new Re,r=new Re,o=new yt,a=new kr({depthPacking:zd}),c=new Vr,l={},u=t.maxTextureSize,h={[jn]:jt,[jt]:jn,[Xn]:Xn},f=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:Jy,fragmentShader:$y}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new dt;m.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Lt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fh;let p=this.type;this.render=function(T,E,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let S=s.getRenderTarget(),A=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),F=s.state;F.setBlending(ti),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=p!==qn&&this.type===qn,H=p===qn&&this.type!==qn;for(let Z=0,ee=T.length;Z<ee;Z++){let ce=T[Z],Y=ce.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);let B=Y.getFrameExtents();if(i.multiply(B),r.copy(Y.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/B.x),i.x=r.x*B.x,Y.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/B.y),i.y=r.y*B.y,Y.mapSize.y=r.y)),Y.map===null||k===!0||H===!0){let J=this.type!==qn?{minFilter:qt,magFilter:qt}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Sn(i.x,i.y,J),Y.map.texture.name=ce.name+".shadowMap",Y.camera.updateProjectionMatrix()}s.setRenderTarget(Y.map),s.clear();let q=Y.getViewportCount();for(let J=0;J<q;J++){let ae=Y.getViewport(J);o.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),F.viewport(o),Y.updateMatrices(ce,J),n=Y.getFrustum(),_(E,C,Y.camera,ce,this.type)}Y.isPointLightShadow!==!0&&this.type===qn&&x(Y,C),Y.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(S,A,R)};function x(T,E){let C=e.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Sn(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(E,null,C,f,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(E,null,C,d,v,null)}function y(T,E,C,S){let A=null,R=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)A=R;else if(A=C.isPointLight===!0?c:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let F=A.uuid,k=E.uuid,H=l[F];H===void 0&&(H={},l[F]=H);let Z=H[k];Z===void 0&&(Z=A.clone(),H[k]=Z,E.addEventListener("dispose",b)),A=Z}if(A.visible=E.visible,A.wireframe=E.wireframe,S===qn?A.side=E.shadowSide!==null?E.shadowSide:E.side:A.side=E.shadowSide!==null?E.shadowSide:h[E.side],A.alphaMap=E.alphaMap,A.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,A.map=E.map,A.clipShadows=E.clipShadows,A.clippingPlanes=E.clippingPlanes,A.clipIntersection=E.clipIntersection,A.displacementMap=E.displacementMap,A.displacementScale=E.displacementScale,A.displacementBias=E.displacementBias,A.wireframeLinewidth=E.wireframeLinewidth,A.linewidth=E.linewidth,C.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=s.properties.get(A);F.light=C}return A}function _(T,E,C,S,A){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&A===qn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let k=e.update(T),H=T.material;if(Array.isArray(H)){let Z=k.groups;for(let ee=0,ce=Z.length;ee<ce;ee++){let Y=Z[ee],B=H[Y.materialIndex];if(B&&B.visible){let q=y(T,B,S,A);T.onBeforeShadow(s,T,E,C,k,q,Y),s.renderBufferDirect(C,null,k,q,T,Y),T.onAfterShadow(s,T,E,C,k,q,Y)}}}else if(H.visible){let Z=y(T,H,S,A);T.onBeforeShadow(s,T,E,C,k,Z,null),s.renderBufferDirect(C,null,k,Z,T,null),T.onAfterShadow(s,T,E,C,k,Z,null)}}let F=T.children;for(let k=0,H=F.length;k<H;k++)_(F[k],E,C,S,A)}function b(T){T.target.removeEventListener("dispose",b);for(let C in l){let S=l[C],A=T.target.uuid;A in S&&(S[A].dispose(),delete S[A])}}}var Qy={[Wa]:qa,[Xa]:Ka,[Ya]:Ja,[Vi]:Za,[qa]:Wa,[Ka]:Xa,[Ja]:Ya,[Za]:Vi};function e3(s,e){function t(){let O=!1,Ce=new yt,Ne=null,Ve=new yt(0,0,0,0);return{setMask:function(De){Ne!==De&&!O&&(s.colorMask(De,De,De,De),Ne=De)},setLocked:function(De){O=De},setClear:function(De,se,Ye,et,gt){gt===!0&&(De*=et,se*=et,Ye*=et),Ce.set(De,se,Ye,et),Ve.equals(Ce)===!1&&(s.clearColor(De,se,Ye,et),Ve.copy(Ce))},reset:function(){O=!1,Ne=null,Ve.set(-1,0,0,0)}}}function n(){let O=!1,Ce=!1,Ne=null,Ve=null,De=null;return{setReversed:function(se){if(Ce!==se){let Ye=e.get("EXT_clip_control");se?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),Ce=se;let et=De;De=null,this.setClear(et)}},getReversed:function(){return Ce},setTest:function(se){se?$(s.DEPTH_TEST):ve(s.DEPTH_TEST)},setMask:function(se){Ne!==se&&!O&&(s.depthMask(se),Ne=se)},setFunc:function(se){if(Ce&&(se=Qy[se]),Ve!==se){switch(se){case Wa:s.depthFunc(s.NEVER);break;case qa:s.depthFunc(s.ALWAYS);break;case Xa:s.depthFunc(s.LESS);break;case Vi:s.depthFunc(s.LEQUAL);break;case Ya:s.depthFunc(s.EQUAL);break;case Za:s.depthFunc(s.GEQUAL);break;case Ka:s.depthFunc(s.GREATER);break;case Ja:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ve=se}},setLocked:function(se){O=se},setClear:function(se){De!==se&&(Ce&&(se=1-se),s.clearDepth(se),De=se)},reset:function(){O=!1,Ne=null,Ve=null,De=null,Ce=!1}}}function i(){let O=!1,Ce=null,Ne=null,Ve=null,De=null,se=null,Ye=null,et=null,gt=null;return{setTest:function(ct){O||(ct?$(s.STENCIL_TEST):ve(s.STENCIL_TEST))},setMask:function(ct){Ce!==ct&&!O&&(s.stencilMask(ct),Ce=ct)},setFunc:function(ct,cn,en){(Ne!==ct||Ve!==cn||De!==en)&&(s.stencilFunc(ct,cn,en),Ne=ct,Ve=cn,De=en)},setOp:function(ct,cn,en){(se!==ct||Ye!==cn||et!==en)&&(s.stencilOp(ct,cn,en),se=ct,Ye=cn,et=en)},setLocked:function(ct){O=ct},setClear:function(ct){gt!==ct&&(s.clearStencil(ct),gt=ct)},reset:function(){O=!1,Ce=null,Ne=null,Ve=null,De=null,se=null,Ye=null,et=null,gt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,x=null,y=null,_=null,b=null,T=null,E=new Ze(0,0,0),C=0,S=!1,A=null,R=null,F=null,k=null,H=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,ce=0,Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(Y)[1]),ee=ce>=1):Y.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),ee=ce>=2);let B=null,q={},J=s.getParameter(s.SCISSOR_BOX),ae=s.getParameter(s.VIEWPORT),te=new yt().fromArray(J),ne=new yt().fromArray(ae);function ge(O,Ce,Ne,Ve){let De=new Uint8Array(4),se=s.createTexture();s.bindTexture(O,se),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ye=0;Ye<Ne;Ye++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(Ce,0,s.RGBA,1,1,Ve,0,s.RGBA,s.UNSIGNED_BYTE,De):s.texImage2D(Ce+Ye,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,De);return se}let V={};V[s.TEXTURE_2D]=ge(s.TEXTURE_2D,s.TEXTURE_2D,1),V[s.TEXTURE_CUBE_MAP]=ge(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[s.TEXTURE_2D_ARRAY]=ge(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),V[s.TEXTURE_3D]=ge(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(s.DEPTH_TEST),o.setFunc(Vi),fe(!1),re(Uh),$(s.CULL_FACE),le(ti);function $(O){u[O]!==!0&&(s.enable(O),u[O]=!0)}function ve(O){u[O]!==!1&&(s.disable(O),u[O]=!1)}function Pe(O,Ce){return h[O]!==Ce?(s.bindFramebuffer(O,Ce),h[O]=Ce,O===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=Ce),O===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=Ce),!0):!1}function Ue(O,Ce){let Ne=d,Ve=!1;if(O){Ne=f.get(Ce),Ne===void 0&&(Ne=[],f.set(Ce,Ne));let De=O.textures;if(Ne.length!==De.length||Ne[0]!==s.COLOR_ATTACHMENT0){for(let se=0,Ye=De.length;se<Ye;se++)Ne[se]=s.COLOR_ATTACHMENT0+se;Ne.length=De.length,Ve=!0}}else Ne[0]!==s.BACK&&(Ne[0]=s.BACK,Ve=!0);Ve&&s.drawBuffers(Ne)}function He(O){return m!==O?(s.useProgram(O),m=O,!0):!1}let ke={[xi]:s.FUNC_ADD,[od]:s.FUNC_SUBTRACT,[ad]:s.FUNC_REVERSE_SUBTRACT};ke[cd]=s.MIN,ke[ld]=s.MAX;let I={[hd]:s.ZERO,[ud]:s.ONE,[dd]:s.SRC_COLOR,[Co]:s.SRC_ALPHA,[xd]:s.SRC_ALPHA_SATURATE,[gd]:s.DST_COLOR,[pd]:s.DST_ALPHA,[fd]:s.ONE_MINUS_SRC_COLOR,[Ro]:s.ONE_MINUS_SRC_ALPHA,[vd]:s.ONE_MINUS_DST_COLOR,[md]:s.ONE_MINUS_DST_ALPHA,[yd]:s.CONSTANT_COLOR,[_d]:s.ONE_MINUS_CONSTANT_COLOR,[Md]:s.CONSTANT_ALPHA,[bd]:s.ONE_MINUS_CONSTANT_ALPHA};function le(O,Ce,Ne,Ve,De,se,Ye,et,gt,ct){if(O===ti){v===!0&&(ve(s.BLEND),v=!1);return}if(v===!1&&($(s.BLEND),v=!0),O!==rd){if(O!==g||ct!==S){if((p!==xi||_!==xi)&&(s.blendEquation(s.FUNC_ADD),p=xi,_=xi),ct)switch(O){case ki:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case zh:s.blendFunc(s.ONE,s.ONE);break;case Oh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Bh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ki:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case zh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Oh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}x=null,y=null,b=null,T=null,E.set(0,0,0),C=0,g=O,S=ct}return}De=De||Ce,se=se||Ne,Ye=Ye||Ve,(Ce!==p||De!==_)&&(s.blendEquationSeparate(ke[Ce],ke[De]),p=Ce,_=De),(Ne!==x||Ve!==y||se!==b||Ye!==T)&&(s.blendFuncSeparate(I[Ne],I[Ve],I[se],I[Ye]),x=Ne,y=Ve,b=se,T=Ye),(et.equals(E)===!1||gt!==C)&&(s.blendColor(et.r,et.g,et.b,gt),E.copy(et),C=gt),g=O,S=!1}function de(O,Ce){O.side===Xn?ve(s.CULL_FACE):$(s.CULL_FACE);let Ne=O.side===jt;Ce&&(Ne=!Ne),fe(Ne),O.blending===ki&&O.transparent===!1?le(ti):le(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Ve=O.stencilWrite;a.setTest(Ve),Ve&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ae(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?$(s.SAMPLE_ALPHA_TO_COVERAGE):ve(s.SAMPLE_ALPHA_TO_COVERAGE)}function fe(O){A!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),A=O)}function re(O){O!==nd?($(s.CULL_FACE),O!==R&&(O===Uh?s.cullFace(s.BACK):O===id?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ve(s.CULL_FACE),R=O}function _e(O){O!==F&&(ee&&s.lineWidth(O),F=O)}function Ae(O,Ce,Ne){O?($(s.POLYGON_OFFSET_FILL),(k!==Ce||H!==Ne)&&(s.polygonOffset(Ce,Ne),k=Ce,H=Ne)):ve(s.POLYGON_OFFSET_FILL)}function Te(O){O?$(s.SCISSOR_TEST):ve(s.SCISSOR_TEST)}function pe(O){O===void 0&&(O=s.TEXTURE0+Z-1),B!==O&&(s.activeTexture(O),B=O)}function Me(O,Ce,Ne){Ne===void 0&&(B===null?Ne=s.TEXTURE0+Z-1:Ne=B);let Ve=q[Ne];Ve===void 0&&(Ve={type:void 0,texture:void 0},q[Ne]=Ve),(Ve.type!==O||Ve.texture!==Ce)&&(B!==Ne&&(s.activeTexture(Ne),B=Ne),s.bindTexture(O,Ce||V[O]),Ve.type=O,Ve.texture=Ce)}function P(){let O=q[B];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function w(){try{s.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function L(){try{s.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function z(){try{s.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{s.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function G(){try{s.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function he(){try{s.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{s.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function me(){try{s.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function we(){try{s.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ie(){try{s.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Se(O){te.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),te.copy(O))}function Be(O){ne.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),ne.copy(O))}function Le(O,Ce){let Ne=l.get(Ce);Ne===void 0&&(Ne=new WeakMap,l.set(Ce,Ne));let Ve=Ne.get(O);Ve===void 0&&(Ve=s.getUniformBlockIndex(Ce,O.name),Ne.set(O,Ve))}function Ie(O,Ce){let Ve=l.get(Ce).get(O);c.get(Ce)!==Ve&&(s.uniformBlockBinding(Ce,Ve,O.__bindingPointIndex),c.set(Ce,Ve))}function We(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},B=null,q={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,x=null,y=null,_=null,b=null,T=null,E=new Ze(0,0,0),C=0,S=!1,A=null,R=null,F=null,k=null,H=null,te.set(0,0,s.canvas.width,s.canvas.height),ne.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:ve,bindFramebuffer:Pe,drawBuffers:Ue,useProgram:He,setBlending:le,setMaterial:de,setFlipSided:fe,setCullFace:re,setLineWidth:_e,setPolygonOffset:Ae,setScissorTest:Te,activeTexture:pe,bindTexture:Me,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:L,texImage2D:we,texImage3D:ie,updateUBOMapping:Le,uniformBlockBinding:Ie,texStorage2D:oe,texStorage3D:me,texSubImage2D:z,texSubImage3D:j,compressedTexSubImage2D:G,compressedTexSubImage3D:he,scissor:Se,viewport:Be,reset:We}}function t3(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Re,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,w){return d?new OffscreenCanvas(P,w):yr("canvas")}function v(P,w,L){let z=1,j=Me(P);if((j.width>L||j.height>L)&&(z=L/Math.max(j.width,j.height)),z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let G=Math.floor(z*j.width),he=Math.floor(z*j.height);h===void 0&&(h=m(G,he));let oe=w?m(G,he):h;return oe.width=G,oe.height=he,oe.getContext("2d").drawImage(P,0,0,G,he),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+G+"x"+he+")."),oe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){s.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(P,w,L,z,j=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let G=w;if(w===s.RED&&(L===s.FLOAT&&(G=s.R32F),L===s.HALF_FLOAT&&(G=s.R16F),L===s.UNSIGNED_BYTE&&(G=s.R8)),w===s.RED_INTEGER&&(L===s.UNSIGNED_BYTE&&(G=s.R8UI),L===s.UNSIGNED_SHORT&&(G=s.R16UI),L===s.UNSIGNED_INT&&(G=s.R32UI),L===s.BYTE&&(G=s.R8I),L===s.SHORT&&(G=s.R16I),L===s.INT&&(G=s.R32I)),w===s.RG&&(L===s.FLOAT&&(G=s.RG32F),L===s.HALF_FLOAT&&(G=s.RG16F),L===s.UNSIGNED_BYTE&&(G=s.RG8)),w===s.RG_INTEGER&&(L===s.UNSIGNED_BYTE&&(G=s.RG8UI),L===s.UNSIGNED_SHORT&&(G=s.RG16UI),L===s.UNSIGNED_INT&&(G=s.RG32UI),L===s.BYTE&&(G=s.RG8I),L===s.SHORT&&(G=s.RG16I),L===s.INT&&(G=s.RG32I)),w===s.RGB_INTEGER&&(L===s.UNSIGNED_BYTE&&(G=s.RGB8UI),L===s.UNSIGNED_SHORT&&(G=s.RGB16UI),L===s.UNSIGNED_INT&&(G=s.RGB32UI),L===s.BYTE&&(G=s.RGB8I),L===s.SHORT&&(G=s.RGB16I),L===s.INT&&(G=s.RGB32I)),w===s.RGBA_INTEGER&&(L===s.UNSIGNED_BYTE&&(G=s.RGBA8UI),L===s.UNSIGNED_SHORT&&(G=s.RGBA16UI),L===s.UNSIGNED_INT&&(G=s.RGBA32UI),L===s.BYTE&&(G=s.RGBA8I),L===s.SHORT&&(G=s.RGBA16I),L===s.INT&&(G=s.RGBA32I)),w===s.RGB&&(L===s.UNSIGNED_INT_5_9_9_9_REV&&(G=s.RGB9_E5),L===s.UNSIGNED_INT_10F_11F_11F_REV&&(G=s.R11F_G11F_B10F)),w===s.RGBA){let he=j?vr:xt.getTransfer(z);L===s.FLOAT&&(G=s.RGBA32F),L===s.HALF_FLOAT&&(G=s.RGBA16F),L===s.UNSIGNED_BYTE&&(G=he===At?s.SRGB8_ALPHA8:s.RGBA8),L===s.UNSIGNED_SHORT_4_4_4_4&&(G=s.RGBA4),L===s.UNSIGNED_SHORT_5_5_5_1&&(G=s.RGB5_A1)}return(G===s.R16F||G===s.R32F||G===s.RG16F||G===s.RG32F||G===s.RGBA16F||G===s.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function _(P,w){let L;return P?w===null||w===si||w===Ns?L=s.DEPTH24_STENCIL8:w===on?L=s.DEPTH32F_STENCIL8:w===Ls&&(L=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===si||w===Ns?L=s.DEPTH_COMPONENT24:w===on?L=s.DEPTH_COMPONENT32F:w===Ls&&(L=s.DEPTH_COMPONENT16),L}function b(P,w){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==qt&&P.minFilter!==Ut?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function T(P){let w=P.target;w.removeEventListener("dispose",T),C(w),w.isVideoTexture&&u.delete(w)}function E(P){let w=P.target;w.removeEventListener("dispose",E),A(w)}function C(P){let w=n.get(P);if(w.__webglInit===void 0)return;let L=P.source,z=f.get(L);if(z){let j=z[w.__cacheKey];j.usedTimes--,j.usedTimes===0&&S(P),Object.keys(z).length===0&&f.delete(L)}n.remove(P)}function S(P){let w=n.get(P);s.deleteTexture(w.__webglTexture);let L=P.source,z=f.get(L);delete z[w.__cacheKey],o.memory.textures--}function A(P){let w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(w.__webglFramebuffer[z]))for(let j=0;j<w.__webglFramebuffer[z].length;j++)s.deleteFramebuffer(w.__webglFramebuffer[z][j]);else s.deleteFramebuffer(w.__webglFramebuffer[z]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[z])}else{if(Array.isArray(w.__webglFramebuffer))for(let z=0;z<w.__webglFramebuffer.length;z++)s.deleteFramebuffer(w.__webglFramebuffer[z]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let z=0;z<w.__webglColorRenderbuffer.length;z++)w.__webglColorRenderbuffer[z]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[z]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let L=P.textures;for(let z=0,j=L.length;z<j;z++){let G=n.get(L[z]);G.__webglTexture&&(s.deleteTexture(G.__webglTexture),o.memory.textures--),n.remove(L[z])}n.remove(P)}let R=0;function F(){R=0}function k(){let P=R;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),R+=1,P}function H(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function Z(P,w){let L=n.get(P);if(P.isVideoTexture&&Te(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&L.__version!==P.version){let z=P.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(L,P,w);return}}else P.isExternalTexture&&(L.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,L.__webglTexture,s.TEXTURE0+w)}function ee(P,w){let L=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&L.__version!==P.version){V(L,P,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,L.__webglTexture,s.TEXTURE0+w)}function ce(P,w){let L=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&L.__version!==P.version){V(L,P,w);return}t.bindTexture(s.TEXTURE_3D,L.__webglTexture,s.TEXTURE0+w)}function Y(P,w){let L=n.get(P);if(P.version>0&&L.__version!==P.version){$(L,P,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+w)}let B={[Gi]:s.REPEAT,[_n]:s.CLAMP_TO_EDGE,[pr]:s.MIRRORED_REPEAT},q={[qt]:s.NEAREST,[kh]:s.NEAREST_MIPMAP_NEAREST,[Is]:s.NEAREST_MIPMAP_LINEAR,[Ut]:s.LINEAR,[Jr]:s.LINEAR_MIPMAP_NEAREST,[En]:s.LINEAR_MIPMAP_LINEAR},J={[Bd]:s.NEVER,[qd]:s.ALWAYS,[kd]:s.LESS,[Zh]:s.LEQUAL,[Vd]:s.EQUAL,[Wd]:s.GEQUAL,[Gd]:s.GREATER,[Hd]:s.NOTEQUAL};function ae(P,w){if(w.type===on&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Ut||w.magFilter===Jr||w.magFilter===Is||w.magFilter===En||w.minFilter===Ut||w.minFilter===Jr||w.minFilter===Is||w.minFilter===En)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,B[w.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,B[w.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,B[w.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,q[w.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,q[w.minFilter]),w.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,J[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===qt||w.minFilter!==Is&&w.minFilter!==En||w.type===on&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let L=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function te(P,w){let L=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",T));let z=w.source,j=f.get(z);j===void 0&&(j={},f.set(z,j));let G=H(w);if(G!==P.__cacheKey){j[G]===void 0&&(j[G]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,L=!0),j[G].usedTimes++;let he=j[P.__cacheKey];he!==void 0&&(j[P.__cacheKey].usedTimes--,he.usedTimes===0&&S(w)),P.__cacheKey=G,P.__webglTexture=j[G].texture}return L}function ne(P,w,L){return Math.floor(Math.floor(P/L)/w)}function ge(P,w,L,z){let G=P.updateRanges;if(G.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,L,z,w.data);else{G.sort((ie,Se)=>ie.start-Se.start);let he=0;for(let ie=1;ie<G.length;ie++){let Se=G[he],Be=G[ie],Le=Se.start+Se.count,Ie=ne(Be.start,w.width,4),We=ne(Se.start,w.width,4);Be.start<=Le+1&&Ie===We&&ne(Be.start+Be.count-1,w.width,4)===Ie?Se.count=Math.max(Se.count,Be.start+Be.count-Se.start):(++he,G[he]=Be)}G.length=he+1;let oe=s.getParameter(s.UNPACK_ROW_LENGTH),me=s.getParameter(s.UNPACK_SKIP_PIXELS),we=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let ie=0,Se=G.length;ie<Se;ie++){let Be=G[ie],Le=Math.floor(Be.start/4),Ie=Math.ceil(Be.count/4),We=Le%w.width,O=Math.floor(Le/w.width),Ce=Ie,Ne=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,We),s.pixelStorei(s.UNPACK_SKIP_ROWS,O),t.texSubImage2D(s.TEXTURE_2D,0,We,O,Ce,Ne,L,z,w.data)}P.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,oe),s.pixelStorei(s.UNPACK_SKIP_PIXELS,me),s.pixelStorei(s.UNPACK_SKIP_ROWS,we)}}function V(P,w,L){let z=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(z=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(z=s.TEXTURE_3D);let j=te(P,w),G=w.source;t.bindTexture(z,P.__webglTexture,s.TEXTURE0+L);let he=n.get(G);if(G.version!==he.__version||j===!0){t.activeTexture(s.TEXTURE0+L);let oe=xt.getPrimaries(xt.workingColorSpace),me=w.colorSpace===ri?null:xt.getPrimaries(w.colorSpace),we=w.colorSpace===ri||oe===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let ie=v(w.image,!1,i.maxTextureSize);ie=pe(w,ie);let Se=r.convert(w.format,w.colorSpace),Be=r.convert(w.type),Le=y(w.internalFormat,Se,Be,w.colorSpace,w.isVideoTexture);ae(z,w);let Ie,We=w.mipmaps,O=w.isVideoTexture!==!0,Ce=he.__version===void 0||j===!0,Ne=G.dataReady,Ve=b(w,ie);if(w.isDepthTexture)Le=_(w.format===Us,w.type),Ce&&(O?t.texStorage2D(s.TEXTURE_2D,1,Le,ie.width,ie.height):t.texImage2D(s.TEXTURE_2D,0,Le,ie.width,ie.height,0,Se,Be,null));else if(w.isDataTexture)if(We.length>0){O&&Ce&&t.texStorage2D(s.TEXTURE_2D,Ve,Le,We[0].width,We[0].height);for(let De=0,se=We.length;De<se;De++)Ie=We[De],O?Ne&&t.texSubImage2D(s.TEXTURE_2D,De,0,0,Ie.width,Ie.height,Se,Be,Ie.data):t.texImage2D(s.TEXTURE_2D,De,Le,Ie.width,Ie.height,0,Se,Be,Ie.data);w.generateMipmaps=!1}else O?(Ce&&t.texStorage2D(s.TEXTURE_2D,Ve,Le,ie.width,ie.height),Ne&&ge(w,ie,Se,Be)):t.texImage2D(s.TEXTURE_2D,0,Le,ie.width,ie.height,0,Se,Be,ie.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){O&&Ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ve,Le,We[0].width,We[0].height,ie.depth);for(let De=0,se=We.length;De<se;De++)if(Ie=We[De],w.format!==$t)if(Se!==null)if(O){if(Ne)if(w.layerUpdates.size>0){let Ye=Jh(Ie.width,Ie.height,w.format,w.type);for(let et of w.layerUpdates){let gt=Ie.data.subarray(et*Ye/Ie.data.BYTES_PER_ELEMENT,(et+1)*Ye/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,De,0,0,et,Ie.width,Ie.height,1,Se,gt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,De,0,0,0,Ie.width,Ie.height,ie.depth,Se,Ie.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,De,Le,Ie.width,Ie.height,ie.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?Ne&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,De,0,0,0,Ie.width,Ie.height,ie.depth,Se,Be,Ie.data):t.texImage3D(s.TEXTURE_2D_ARRAY,De,Le,Ie.width,Ie.height,ie.depth,0,Se,Be,Ie.data)}else{O&&Ce&&t.texStorage2D(s.TEXTURE_2D,Ve,Le,We[0].width,We[0].height);for(let De=0,se=We.length;De<se;De++)Ie=We[De],w.format!==$t?Se!==null?O?Ne&&t.compressedTexSubImage2D(s.TEXTURE_2D,De,0,0,Ie.width,Ie.height,Se,Ie.data):t.compressedTexImage2D(s.TEXTURE_2D,De,Le,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?Ne&&t.texSubImage2D(s.TEXTURE_2D,De,0,0,Ie.width,Ie.height,Se,Be,Ie.data):t.texImage2D(s.TEXTURE_2D,De,Le,Ie.width,Ie.height,0,Se,Be,Ie.data)}else if(w.isDataArrayTexture)if(O){if(Ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ve,Le,ie.width,ie.height,ie.depth),Ne)if(w.layerUpdates.size>0){let De=Jh(ie.width,ie.height,w.format,w.type);for(let se of w.layerUpdates){let Ye=ie.data.subarray(se*De/ie.data.BYTES_PER_ELEMENT,(se+1)*De/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,se,ie.width,ie.height,1,Se,Be,Ye)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Se,Be,ie.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Le,ie.width,ie.height,ie.depth,0,Se,Be,ie.data);else if(w.isData3DTexture)O?(Ce&&t.texStorage3D(s.TEXTURE_3D,Ve,Le,ie.width,ie.height,ie.depth),Ne&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Se,Be,ie.data)):t.texImage3D(s.TEXTURE_3D,0,Le,ie.width,ie.height,ie.depth,0,Se,Be,ie.data);else if(w.isFramebufferTexture){if(Ce)if(O)t.texStorage2D(s.TEXTURE_2D,Ve,Le,ie.width,ie.height);else{let De=ie.width,se=ie.height;for(let Ye=0;Ye<Ve;Ye++)t.texImage2D(s.TEXTURE_2D,Ye,Le,De,se,0,Se,Be,null),De>>=1,se>>=1}}else if(We.length>0){if(O&&Ce){let De=Me(We[0]);t.texStorage2D(s.TEXTURE_2D,Ve,Le,De.width,De.height)}for(let De=0,se=We.length;De<se;De++)Ie=We[De],O?Ne&&t.texSubImage2D(s.TEXTURE_2D,De,0,0,Se,Be,Ie):t.texImage2D(s.TEXTURE_2D,De,Le,Se,Be,Ie);w.generateMipmaps=!1}else if(O){if(Ce){let De=Me(ie);t.texStorage2D(s.TEXTURE_2D,Ve,Le,De.width,De.height)}Ne&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Se,Be,ie)}else t.texImage2D(s.TEXTURE_2D,0,Le,Se,Be,ie);g(w)&&p(z),he.__version=G.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function $(P,w,L){if(w.image.length!==6)return;let z=te(P,w),j=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+L);let G=n.get(j);if(j.version!==G.__version||z===!0){t.activeTexture(s.TEXTURE0+L);let he=xt.getPrimaries(xt.workingColorSpace),oe=w.colorSpace===ri?null:xt.getPrimaries(w.colorSpace),me=w.colorSpace===ri||he===oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let we=w.isCompressedTexture||w.image[0].isCompressedTexture,ie=w.image[0]&&w.image[0].isDataTexture,Se=[];for(let se=0;se<6;se++)!we&&!ie?Se[se]=v(w.image[se],!0,i.maxCubemapSize):Se[se]=ie?w.image[se].image:w.image[se],Se[se]=pe(w,Se[se]);let Be=Se[0],Le=r.convert(w.format,w.colorSpace),Ie=r.convert(w.type),We=y(w.internalFormat,Le,Ie,w.colorSpace),O=w.isVideoTexture!==!0,Ce=G.__version===void 0||z===!0,Ne=j.dataReady,Ve=b(w,Be);ae(s.TEXTURE_CUBE_MAP,w);let De;if(we){O&&Ce&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ve,We,Be.width,Be.height);for(let se=0;se<6;se++){De=Se[se].mipmaps;for(let Ye=0;Ye<De.length;Ye++){let et=De[Ye];w.format!==$t?Le!==null?O?Ne&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ye,0,0,et.width,et.height,Le,et.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ye,We,et.width,et.height,0,et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?Ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ye,0,0,et.width,et.height,Le,Ie,et.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ye,We,et.width,et.height,0,Le,Ie,et.data)}}}else{if(De=w.mipmaps,O&&Ce){De.length>0&&Ve++;let se=Me(Se[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ve,We,se.width,se.height)}for(let se=0;se<6;se++)if(ie){O?Ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Se[se].width,Se[se].height,Le,Ie,Se[se].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,We,Se[se].width,Se[se].height,0,Le,Ie,Se[se].data);for(let Ye=0;Ye<De.length;Ye++){let gt=De[Ye].image[se].image;O?Ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ye+1,0,0,gt.width,gt.height,Le,Ie,gt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ye+1,We,gt.width,gt.height,0,Le,Ie,gt.data)}}else{O?Ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Le,Ie,Se[se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,We,Le,Ie,Se[se]);for(let Ye=0;Ye<De.length;Ye++){let et=De[Ye];O?Ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ye+1,0,0,Le,Ie,et.image[se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ye+1,We,Le,Ie,et.image[se])}}}g(w)&&p(s.TEXTURE_CUBE_MAP),G.__version=j.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ve(P,w,L,z,j,G){let he=r.convert(L.format,L.colorSpace),oe=r.convert(L.type),me=y(L.internalFormat,he,oe,L.colorSpace),we=n.get(w),ie=n.get(L);if(ie.__renderTarget=w,!we.__hasExternalTextures){let Se=Math.max(1,w.width>>G),Be=Math.max(1,w.height>>G);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?t.texImage3D(j,G,me,Se,Be,w.depth,0,he,oe,null):t.texImage2D(j,G,me,Se,Be,0,he,oe,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),Ae(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,z,j,ie.__webglTexture,0,_e(w)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,z,j,ie.__webglTexture,G),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Pe(P,w,L){if(s.bindRenderbuffer(s.RENDERBUFFER,P),w.depthBuffer){let z=w.depthTexture,j=z&&z.isDepthTexture?z.type:null,G=_(w.stencilBuffer,j),he=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=_e(w);Ae(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,oe,G,w.width,w.height):L?s.renderbufferStorageMultisample(s.RENDERBUFFER,oe,G,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,G,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,P)}else{let z=w.textures;for(let j=0;j<z.length;j++){let G=z[j],he=r.convert(G.format,G.colorSpace),oe=r.convert(G.type),me=y(G.internalFormat,he,oe,G.colorSpace),we=_e(w);L&&Ae(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,we,me,w.width,w.height):Ae(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we,me,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,me,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ue(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=n.get(w.depthTexture);z.__renderTarget=w,(!z.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Z(w.depthTexture,0);let j=z.__webglTexture,G=_e(w);if(w.depthTexture.format===gs)Ae(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0,G):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0);else if(w.depthTexture.format===Us)Ae(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0,G):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function He(P){let w=n.get(P),L=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let z=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),z){let j=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,z.removeEventListener("dispose",j)};z.addEventListener("dispose",j),w.__depthDisposeCallback=j}w.__boundDepthTexture=z}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");let z=P.texture.mipmaps;z&&z.length>0?Ue(w.__webglFramebuffer[0],P):Ue(w.__webglFramebuffer,P)}else if(L){w.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[z]),w.__webglDepthbuffer[z]===void 0)w.__webglDepthbuffer[z]=s.createRenderbuffer(),Pe(w.__webglDepthbuffer[z],P,!1);else{let j=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,G=w.__webglDepthbuffer[z];s.bindRenderbuffer(s.RENDERBUFFER,G),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,G)}}else{let z=P.texture.mipmaps;if(z&&z.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Pe(w.__webglDepthbuffer,P,!1);else{let j=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,G=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,G),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,G)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ke(P,w,L){let z=n.get(P);w!==void 0&&ve(z.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),L!==void 0&&He(P)}function I(P){let w=P.texture,L=n.get(P),z=n.get(w);P.addEventListener("dispose",E);let j=P.textures,G=P.isWebGLCubeRenderTarget===!0,he=j.length>1;if(he||(z.__webglTexture===void 0&&(z.__webglTexture=s.createTexture()),z.__version=w.version,o.memory.textures++),G){L.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(w.mipmaps&&w.mipmaps.length>0){L.__webglFramebuffer[oe]=[];for(let me=0;me<w.mipmaps.length;me++)L.__webglFramebuffer[oe][me]=s.createFramebuffer()}else L.__webglFramebuffer[oe]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){L.__webglFramebuffer=[];for(let oe=0;oe<w.mipmaps.length;oe++)L.__webglFramebuffer[oe]=s.createFramebuffer()}else L.__webglFramebuffer=s.createFramebuffer();if(he)for(let oe=0,me=j.length;oe<me;oe++){let we=n.get(j[oe]);we.__webglTexture===void 0&&(we.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&Ae(P)===!1){L.__webglMultisampledFramebuffer=s.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let oe=0;oe<j.length;oe++){let me=j[oe];L.__webglColorRenderbuffer[oe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,L.__webglColorRenderbuffer[oe]);let we=r.convert(me.format,me.colorSpace),ie=r.convert(me.type),Se=y(me.internalFormat,we,ie,me.colorSpace,P.isXRRenderTarget===!0),Be=_e(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Be,Se,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.RENDERBUFFER,L.__webglColorRenderbuffer[oe])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(L.__webglDepthRenderbuffer=s.createRenderbuffer(),Pe(L.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(G){t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture),ae(s.TEXTURE_CUBE_MAP,w);for(let oe=0;oe<6;oe++)if(w.mipmaps&&w.mipmaps.length>0)for(let me=0;me<w.mipmaps.length;me++)ve(L.__webglFramebuffer[oe][me],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,me);else ve(L.__webglFramebuffer[oe],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);g(w)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(he){for(let oe=0,me=j.length;oe<me;oe++){let we=j[oe],ie=n.get(we),Se=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Se=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Se,ie.__webglTexture),ae(Se,we),ve(L.__webglFramebuffer,P,we,s.COLOR_ATTACHMENT0+oe,Se,0),g(we)&&p(Se)}t.unbindTexture()}else{let oe=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(oe=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(oe,z.__webglTexture),ae(oe,w),w.mipmaps&&w.mipmaps.length>0)for(let me=0;me<w.mipmaps.length;me++)ve(L.__webglFramebuffer[me],P,w,s.COLOR_ATTACHMENT0,oe,me);else ve(L.__webglFramebuffer,P,w,s.COLOR_ATTACHMENT0,oe,0);g(w)&&p(oe),t.unbindTexture()}P.depthBuffer&&He(P)}function le(P){let w=P.textures;for(let L=0,z=w.length;L<z;L++){let j=w[L];if(g(j)){let G=x(P),he=n.get(j).__webglTexture;t.bindTexture(G,he),p(G),t.unbindTexture()}}}let de=[],fe=[];function re(P){if(P.samples>0){if(Ae(P)===!1){let w=P.textures,L=P.width,z=P.height,j=s.COLOR_BUFFER_BIT,G=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=n.get(P),oe=w.length>1;if(oe)for(let we=0;we<w.length;we++)t.bindFramebuffer(s.FRAMEBUFFER,he.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,he.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer);let me=P.texture.mipmaps;me&&me.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let we=0;we<w.length;we++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),oe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,he.__webglColorRenderbuffer[we]);let ie=n.get(w[we]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ie,0)}s.blitFramebuffer(0,0,L,z,0,0,L,z,j,s.NEAREST),c===!0&&(de.length=0,fe.length=0,de.push(s.COLOR_ATTACHMENT0+we),P.depthBuffer&&P.resolveDepthBuffer===!1&&(de.push(G),fe.push(G),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,fe)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,de))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),oe)for(let we=0;we<w.length;we++){t.bindFramebuffer(s.FRAMEBUFFER,he.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,he.__webglColorRenderbuffer[we]);let ie=n.get(w[we]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,he.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,ie,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let w=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function _e(P){return Math.min(i.maxSamples,P.samples)}function Ae(P){let w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Te(P){let w=o.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function pe(P,w){let L=P.colorSpace,z=P.format,j=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||L!==Hi&&L!==ri&&(xt.getTransfer(L)===At?(z!==$t||j!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),w}function Me(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=F,this.setTexture2D=Z,this.setTexture2DArray=ee,this.setTexture3D=ce,this.setTextureCube=Y,this.rebindTextures=ke,this.setupRenderTarget=I,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Ae}function u0(s,e){function t(n,i=ri){let r,o=xt.getTransfer(i);if(n===Dn)return s.UNSIGNED_BYTE;if(n===Qa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ec)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Hh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Wh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vh)return s.BYTE;if(n===Gh)return s.SHORT;if(n===Ls)return s.UNSIGNED_SHORT;if(n===ja)return s.INT;if(n===si)return s.UNSIGNED_INT;if(n===on)return s.FLOAT;if(n===Ds)return s.HALF_FLOAT;if(n===qh)return s.ALPHA;if(n===Xh)return s.RGB;if(n===$t)return s.RGBA;if(n===gs)return s.DEPTH_COMPONENT;if(n===Us)return s.DEPTH_STENCIL;if(n===tc)return s.RED;if(n===$r)return s.RED_INTEGER;if(n===jr)return s.RG;if(n===nc)return s.RG_INTEGER;if(n===ic)return s.RGBA_INTEGER;if(n===Qr||n===eo||n===to||n===no)if(o===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sc||n===rc||n===oc||n===ac)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cc||n===lc||n===hc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cc||n===lc)return o===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===vc||n===xc||n===yc||n===_c||n===Mc||n===bc||n===wc||n===Sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ac||n===Ec||n===Tc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ac)return o===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cc||n===Rc||n===Pc||n===Ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var n3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i3=`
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

}`,mf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Cr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:n3,fragmentShader:i3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new Cs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gf=class extends wn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null,v=typeof XRWebGLBinding<"u",g=new mf,p={},x=t.getContextAttributes(),y=null,_=null,b=[],T=[],E=new Re,C=null,S=new Nt;S.viewport=new yt;let A=new Nt;A.viewport=new yt;let R=[S,A],F=new Ba,k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let $=b[V];return $===void 0&&($=new bs,b[V]=$),$.getTargetRaySpace()},this.getControllerGrip=function(V){let $=b[V];return $===void 0&&($=new bs,b[V]=$),$.getGripSpace()},this.getHand=function(V){let $=b[V];return $===void 0&&($=new bs,b[V]=$),$.getHandSpace()};function Z(V){let $=T.indexOf(V.inputSource);if($===-1)return;let ve=b[$];ve!==void 0&&(ve.update(V.inputSource,V.frame,l||o),ve.dispatchEvent({type:V.type,data:V.inputSource}))}function ee(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",ee),i.removeEventListener("inputsourceschange",ce);for(let V=0;V<b.length;V++){let $=T[V];$!==null&&(T[V]=null,b[V].disconnect($))}k=null,H=null,g.reset();for(let V in p)delete p[V];e.setRenderTarget(y),d=null,f=null,h=null,i=null,_=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",ee),i.addEventListener("inputsourceschange",ce),x.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Pe=null,Ue=null;x.depth&&(Ue=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=x.stencil?Us:gs,Pe=x.stencil?Ns:si);let He={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(He),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Sn(f.textureWidth,f.textureHeight,{format:$t,type:Dn,depthTexture:new Tr(f.textureWidth,f.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ve={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,ve),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Sn(d.framebufferWidth,d.framebufferHeight,{format:$t,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ge.setContext(i),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ce(V){for(let $=0;$<V.removed.length;$++){let ve=V.removed[$],Pe=T.indexOf(ve);Pe>=0&&(T[Pe]=null,b[Pe].disconnect(ve))}for(let $=0;$<V.added.length;$++){let ve=V.added[$],Pe=T.indexOf(ve);if(Pe===-1){for(let He=0;He<b.length;He++)if(He>=T.length){T.push(ve),Pe=He;break}else if(T[He]===null){T[He]=ve,Pe=He;break}if(Pe===-1)break}let Ue=b[Pe];Ue&&Ue.connect(ve)}}let Y=new N,B=new N;function q(V,$,ve){Y.setFromMatrixPosition($.matrixWorld),B.setFromMatrixPosition(ve.matrixWorld);let Pe=Y.distanceTo(B),Ue=$.projectionMatrix.elements,He=ve.projectionMatrix.elements,ke=Ue[14]/(Ue[10]-1),I=Ue[14]/(Ue[10]+1),le=(Ue[9]+1)/Ue[5],de=(Ue[9]-1)/Ue[5],fe=(Ue[8]-1)/Ue[0],re=(He[8]+1)/He[0],_e=ke*fe,Ae=ke*re,Te=Pe/(-fe+re),pe=Te*-fe;if($.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(pe),V.translateZ(Te),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),Ue[10]===-1)V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Me=ke+Te,P=I+Te,w=_e-pe,L=Ae+(Pe-pe),z=le*I/P*Me,j=de*I/P*Me;V.projectionMatrix.makePerspective(w,L,z,j,Me,P),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function J(V,$){$===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices($.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let $=V.near,ve=V.far;g.texture!==null&&(g.depthNear>0&&($=g.depthNear),g.depthFar>0&&(ve=g.depthFar)),F.near=A.near=S.near=$,F.far=A.far=S.far=ve,(k!==F.near||H!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),k=F.near,H=F.far),F.layers.mask=V.layers.mask|6,S.layers.mask=F.layers.mask&3,A.layers.mask=F.layers.mask&5;let Pe=V.parent,Ue=F.cameras;J(F,Pe);for(let He=0;He<Ue.length;He++)J(Ue[He],Pe);Ue.length===2?q(F,S,A):F.projectionMatrix.copy(S.projectionMatrix),ae(V,F,Pe)};function ae(V,$,ve){ve===null?V.matrix.copy($.matrixWorld):(V.matrix.copy(ve.matrixWorld),V.matrix.invert(),V.matrix.multiply($.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=xs*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(V){c=V,f!==null&&(f.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(V){return p[V]};let te=null;function ne(V,$){if(u=$.getViewerPose(l||o),m=$,u!==null){let ve=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Pe=!1;ve.length!==F.cameras.length&&(F.cameras.length=0,Pe=!0);for(let I=0;I<ve.length;I++){let le=ve[I],de=null;if(d!==null)de=d.getViewport(le);else{let re=h.getViewSubImage(f,le);de=re.viewport,I===0&&(e.setRenderTargetTextures(_,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(_))}let fe=R[I];fe===void 0&&(fe=new Nt,fe.layers.enable(I),fe.viewport=new yt,R[I]=fe),fe.matrix.fromArray(le.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(le.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(de.x,de.y,de.width,de.height),I===0&&(F.matrix.copy(fe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Pe===!0&&F.cameras.push(fe)}let Ue=i.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let I=h.getDepthInformation(ve[0]);I&&I.isValid&&I.texture&&g.init(I,i.renderState)}if(Ue&&Ue.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let I=0;I<ve.length;I++){let le=ve[I].camera;if(le){let de=p[le];de||(de=new Cr,p[le]=de);let fe=h.getCameraImage(le);de.sourceTexture=fe}}}}for(let ve=0;ve<b.length;ve++){let Pe=T[ve],Ue=b[ve];Pe!==null&&Ue!==void 0&&Ue.update(Pe,$,l||o)}te&&te(V,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),m=null}let ge=new o0;ge.setAnimationLoop(ne),this.setAnimationLoop=function(V){te=V},this.dispose=function(){}}},Os=new fn,s3=new ot;function r3(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Kd(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,x,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,x,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===jt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===jt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=e.get(p),y=x.envMap,_=x.envMapRotation;y&&(g.envMap.value=y,Os.copy(_),Os.x*=-1,Os.y*=-1,Os.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),g.envMapRotation.value.setFromMatrix4(s3.makeRotationFromEuler(Os)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function o3(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,y){let _=y.program;n.uniformBlockBinding(x,_)}function l(x,y){let _=i[x.id];_===void 0&&(m(x),_=u(x),i[x.id]=_,x.addEventListener("dispose",g));let b=y.program;n.updateUBOMapping(x,b);let T=e.render.frame;r[x.id]!==T&&(f(x),r[x.id]=T)}function u(x){let y=h();x.__bindingPointIndex=y;let _=s.createBuffer(),b=x.__size,T=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,b,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let y=i[x.id],_=x.uniforms,b=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let T=0,E=_.length;T<E;T++){let C=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,A=C.length;S<A;S++){let R=C[S];if(d(R,T,S,b)===!0){let F=R.__offset,k=Array.isArray(R.value)?R.value:[R.value],H=0;for(let Z=0;Z<k.length;Z++){let ee=k[Z],ce=v(ee);typeof ee=="number"||typeof ee=="boolean"?(R.__data[0]=ee,s.bufferSubData(s.UNIFORM_BUFFER,F+H,R.__data)):ee.isMatrix3?(R.__data[0]=ee.elements[0],R.__data[1]=ee.elements[1],R.__data[2]=ee.elements[2],R.__data[3]=0,R.__data[4]=ee.elements[3],R.__data[5]=ee.elements[4],R.__data[6]=ee.elements[5],R.__data[7]=0,R.__data[8]=ee.elements[6],R.__data[9]=ee.elements[7],R.__data[10]=ee.elements[8],R.__data[11]=0):(ee.toArray(R.__data,H),H+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(x,y,_,b){let T=x.value,E=y+"_"+_;if(b[E]===void 0)return typeof T=="number"||typeof T=="boolean"?b[E]=T:b[E]=T.clone(),!0;{let C=b[E];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return b[E]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function m(x){let y=x.uniforms,_=0,b=16;for(let E=0,C=y.length;E<C;E++){let S=Array.isArray(y[E])?y[E]:[y[E]];for(let A=0,R=S.length;A<R;A++){let F=S[A],k=Array.isArray(F.value)?F.value:[F.value];for(let H=0,Z=k.length;H<Z;H++){let ee=k[H],ce=v(ee),Y=_%b,B=Y%ce.boundary,q=Y+B;_+=B,q!==0&&b-q<ce.storage&&(_+=b-q),F.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=ce.storage}}}let T=_%b;return T>0&&(_+=b-T),x.__size=_,x.__cache={},this}function v(x){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function g(x){let y=x.target;y.removeEventListener("dispose",g);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(let x in i)s.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Uc=class{constructor(e={}){let{canvas:t=Zd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,b=!1;this._outputColorSpace=sn;let T=0,E=0,C=null,S=-1,A=null,R=new yt,F=new yt,k=null,H=new Ze(0),Z=0,ee=t.width,ce=t.height,Y=1,B=null,q=null,J=new yt(0,0,ee,ce),ae=new yt(0,0,ee,ce),te=!1,ne=new bi,ge=!1,V=!1,$=new ot,ve=new N,Pe=new yt,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function ke(){return C===null?Y:1}let I=n;function le(M,U){return t.getContext(M,U)}try{let M={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",De,!1),I===null){let U="webgl2";if(I=le(U,M),I===null)throw le(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let de,fe,re,_e,Ae,Te,pe,Me,P,w,L,z,j,G,he,oe,me,we,ie,Se,Be,Le,Ie,We;function O(){de=new A2(I),de.init(),Le=new u0(I,de),fe=new x2(I,de,e,Le),re=new e3(I,de),fe.reversedDepthBuffer&&f&&re.buffers.depth.setReversed(!0),_e=new C2(I),Ae=new Vy,Te=new t3(I,de,re,Ae,fe,Le,_e),pe=new _2(_),Me=new S2(_),P=new Ng(I),Ie=new g2(I,P),w=new E2(I,P,_e,Ie),L=new P2(I,w,P,_e),ie=new R2(I,fe,Te),oe=new y2(Ae),z=new ky(_,pe,Me,de,fe,Ie,oe),j=new r3(_,Ae),G=new Hy,he=new Ky(de),we=new m2(_,pe,Me,re,L,d,c),me=new jy(_,L,fe),We=new o3(I,_e,fe,re),Se=new v2(I,de,_e),Be=new T2(I,de,_e),_e.programs=z.programs,_.capabilities=fe,_.extensions=de,_.properties=Ae,_.renderLists=G,_.shadowMap=me,_.state=re,_.info=_e}O();let Ce=new gf(_,I);this.xr=Ce,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let M=de.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=de.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(M){M!==void 0&&(Y=M,this.setSize(ee,ce,!1))},this.getSize=function(M){return M.set(ee,ce)},this.setSize=function(M,U,W=!0){if(Ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ee=M,ce=U,t.width=Math.floor(M*Y),t.height=Math.floor(U*Y),W===!0&&(t.style.width=M+"px",t.style.height=U+"px"),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(ee*Y,ce*Y).floor()},this.setDrawingBufferSize=function(M,U,W){ee=M,ce=U,Y=W,t.width=Math.floor(M*W),t.height=Math.floor(U*W),this.setViewport(0,0,M,U)},this.getCurrentViewport=function(M){return M.copy(R)},this.getViewport=function(M){return M.copy(J)},this.setViewport=function(M,U,W,K){M.isVector4?J.set(M.x,M.y,M.z,M.w):J.set(M,U,W,K),re.viewport(R.copy(J).multiplyScalar(Y).round())},this.getScissor=function(M){return M.copy(ae)},this.setScissor=function(M,U,W,K){M.isVector4?ae.set(M.x,M.y,M.z,M.w):ae.set(M,U,W,K),re.scissor(F.copy(ae).multiplyScalar(Y).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(M){re.setScissorTest(te=M)},this.setOpaqueSort=function(M){B=M},this.setTransparentSort=function(M){q=M},this.getClearColor=function(M){return M.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,W=!0){let K=0;if(M){let X=!1;if(C!==null){let ye=C.texture.format;X=ye===ic||ye===nc||ye===$r}if(X){let ye=C.texture.type,Fe=ye===Dn||ye===si||ye===Ls||ye===Ns||ye===Qa||ye===ec,Xe=we.getClearColor(),Ge=we.getClearAlpha(),tt=Xe.r,st=Xe.g,nt=Xe.b;Fe?(m[0]=tt,m[1]=st,m[2]=nt,m[3]=Ge,I.clearBufferuiv(I.COLOR,0,m)):(v[0]=tt,v[1]=st,v[2]=nt,v[3]=Ge,I.clearBufferiv(I.COLOR,0,v))}else K|=I.COLOR_BUFFER_BIT}U&&(K|=I.DEPTH_BUFFER_BIT),W&&(K|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",De,!1),we.dispose(),G.dispose(),he.dispose(),Ae.dispose(),pe.dispose(),Me.dispose(),L.dispose(),Ie.dispose(),We.dispose(),z.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",en),Ce.removeEventListener("sessionend",Gs),D.stop()};function Ne(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ve(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let M=_e.autoReset,U=me.enabled,W=me.autoUpdate,K=me.needsUpdate,X=me.type;O(),_e.autoReset=M,me.enabled=U,me.autoUpdate=W,me.needsUpdate=K,me.type=X}function De(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function se(M){let U=M.target;U.removeEventListener("dispose",se),Ye(U)}function Ye(M){et(M),Ae.remove(M)}function et(M){let U=Ae.get(M).programs;U!==void 0&&(U.forEach(function(W){z.releaseProgram(W)}),M.isShaderMaterial&&z.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,W,K,X,ye){U===null&&(U=Ue);let Fe=X.isMesh&&X.matrixWorld.determinant()<0,Xe=$e(M,U,W,K,X);re.setMaterial(K,Fe);let Ge=W.index,tt=1;if(K.wireframe===!0){if(Ge=w.getWireframeAttribute(W),Ge===void 0)return;tt=2}let st=W.drawRange,nt=W.attributes.position,it=st.start*tt,vt=(st.start+st.count)*tt;ye!==null&&(it=Math.max(it,ye.start*tt),vt=Math.min(vt,(ye.start+ye.count)*tt)),Ge!==null?(it=Math.max(it,0),vt=Math.min(vt,Ge.count)):nt!=null&&(it=Math.max(it,0),vt=Math.min(vt,nt.count));let _t=vt-it;if(_t<0||_t===1/0)return;Ie.setup(X,K,Xe,W,Ge);let Et,Tt=Se;if(Ge!==null&&(Et=P.get(Ge),Tt=Be,Tt.setIndex(Et)),X.isMesh)K.wireframe===!0?(re.setLineWidth(K.wireframeLinewidth*ke()),Tt.setMode(I.LINES)):Tt.setMode(I.TRIANGLES);else if(X.isLine){let rt=K.linewidth;rt===void 0&&(rt=1),re.setLineWidth(rt*ke()),X.isLineSegments?Tt.setMode(I.LINES):X.isLineLoop?Tt.setMode(I.LINE_LOOP):Tt.setMode(I.LINE_STRIP)}else X.isPoints?Tt.setMode(I.POINTS):X.isSprite&&Tt.setMode(I.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)_r("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(de.get("WEBGL_multi_draw"))Tt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let rt=X._multiDrawStarts,Ct=X._multiDrawCounts,Mt=X._multiDrawCount,gn=Ge?P.get(Ge).bytesPerElement:1,Hs=Ae.get(K).currentProgram.getUniforms();for(let vn=0;vn<Mt;vn++)Hs.setValue(I,"_gl_DrawID",vn),Tt.render(rt[vn]/gn,Ct[vn])}else if(X.isInstancedMesh)Tt.renderInstances(it,_t,X.count);else if(W.isInstancedBufferGeometry){let rt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ct=Math.min(W.instanceCount,rt);Tt.renderInstances(it,_t,Ct)}else Tt.render(it,_t)};function gt(M,U,W){M.transparent===!0&&M.side===Xn&&M.forceSinglePass===!1?(M.side=jt,M.needsUpdate=!0,ze(M,U,W),M.side=jn,M.needsUpdate=!0,ze(M,U,W),M.side=Xn):ze(M,U,W)}this.compile=function(M,U,W=null){W===null&&(W=M),p=he.get(W),p.init(U),y.push(p),W.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),M!==W&&M.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let K=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ye=X.material;if(ye)if(Array.isArray(ye))for(let Fe=0;Fe<ye.length;Fe++){let Xe=ye[Fe];gt(Xe,W,X),K.add(Xe)}else gt(ye,W,X),K.add(ye)}),p=y.pop(),K},this.compileAsync=function(M,U,W=null){let K=this.compile(M,U,W);return new Promise(X=>{function ye(){if(K.forEach(function(Fe){Ae.get(Fe).currentProgram.isReady()&&K.delete(Fe)}),K.size===0){X(M);return}setTimeout(ye,10)}de.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let ct=null;function cn(M){ct&&ct(M)}function en(){D.stop()}function Gs(){D.start()}let D=new o0;D.setAnimationLoop(cn),typeof self<"u"&&D.setContext(self),this.setAnimationLoop=function(M){ct=M,Ce.setAnimationLoop(M),M===null?D.stop():D.start()},Ce.addEventListener("sessionstart",en),Ce.addEventListener("sessionend",Gs),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(U),U=Ce.getCamera()),M.isScene===!0&&M.onBeforeRender(_,M,U,C),p=he.get(M,y.length),p.init(U),y.push(p),$.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),ne.setFromProjectionMatrix($,dn,U.reversedDepth),V=this.localClippingEnabled,ge=oe.init(this.clippingPlanes,V),g=G.get(M,x.length),g.init(),x.push(g),Ce.enabled===!0&&Ce.isPresenting===!0){let ye=_.xr.getDepthSensingMesh();ye!==null&&Q(ye,U,-1/0,_.sortObjects)}Q(M,U,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(B,q),He=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,He&&we.addToRenderList(g,M),this.info.render.frame++,ge===!0&&oe.beginShadows();let W=p.state.shadowsArray;me.render(W,M,U),ge===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=g.opaque,X=g.transmissive;if(p.setupLights(),U.isArrayCamera){let ye=U.cameras;if(X.length>0)for(let Fe=0,Xe=ye.length;Fe<Xe;Fe++){let Ge=ye[Fe];xe(K,X,M,Ge)}He&&we.render(M);for(let Fe=0,Xe=ye.length;Fe<Xe;Fe++){let Ge=ye[Fe];ue(g,M,Ge,Ge.viewport)}}else X.length>0&&xe(K,X,M,U),He&&we.render(M),ue(g,M,U);C!==null&&E===0&&(Te.updateMultisampleRenderTarget(C),Te.updateRenderTargetMipmap(C)),M.isScene===!0&&M.onAfterRender(_,M,U),Ie.resetDefaultState(),S=-1,A=null,y.pop(),y.length>0?(p=y[y.length-1],ge===!0&&oe.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Q(M,U,W,K){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)W=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||ne.intersectsSprite(M)){K&&Pe.setFromMatrixPosition(M.matrixWorld).applyMatrix4($);let Fe=L.update(M),Xe=M.material;Xe.visible&&g.push(M,Fe,Xe,W,Pe.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||ne.intersectsObject(M))){let Fe=L.update(M),Xe=M.material;if(K&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Pe.copy(M.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Pe.copy(Fe.boundingSphere.center)),Pe.applyMatrix4(M.matrixWorld).applyMatrix4($)),Array.isArray(Xe)){let Ge=Fe.groups;for(let tt=0,st=Ge.length;tt<st;tt++){let nt=Ge[tt],it=Xe[nt.materialIndex];it&&it.visible&&g.push(M,Fe,it,W,Pe.z,nt)}}else Xe.visible&&g.push(M,Fe,Xe,W,Pe.z,null)}}let ye=M.children;for(let Fe=0,Xe=ye.length;Fe<Xe;Fe++)Q(ye[Fe],U,W,K)}function ue(M,U,W,K){let X=M.opaque,ye=M.transmissive,Fe=M.transparent;p.setupLightsView(W),ge===!0&&oe.setGlobalState(_.clippingPlanes,W),K&&re.viewport(R.copy(K)),X.length>0&&be(X,U,W),ye.length>0&&be(ye,U,W),Fe.length>0&&be(Fe,U,W),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function xe(M,U,W,K){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Sn(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float")?Ds:Dn,minFilter:En,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));let ye=p.state.transmissionRenderTarget[K.id],Fe=K.viewport||R;ye.setSize(Fe.z*_.transmissionResolutionScale,Fe.w*_.transmissionResolutionScale);let Xe=_.getRenderTarget(),Ge=_.getActiveCubeFace(),tt=_.getActiveMipmapLevel();_.setRenderTarget(ye),_.getClearColor(H),Z=_.getClearAlpha(),Z<1&&_.setClearColor(16777215,.5),_.clear(),He&&we.render(W);let st=_.toneMapping;_.toneMapping=ni;let nt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),ge===!0&&oe.setGlobalState(_.clippingPlanes,K),be(M,W,K),Te.updateMultisampleRenderTarget(ye),Te.updateRenderTargetMipmap(ye),de.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let vt=0,_t=U.length;vt<_t;vt++){let Et=U[vt],Tt=Et.object,rt=Et.geometry,Ct=Et.material,Mt=Et.group;if(Ct.side===Xn&&Tt.layers.test(K.layers)){let gn=Ct.side;Ct.side=jt,Ct.needsUpdate=!0,Ee(Tt,W,K,rt,Ct,Mt),Ct.side=gn,Ct.needsUpdate=!0,it=!0}}it===!0&&(Te.updateMultisampleRenderTarget(ye),Te.updateRenderTargetMipmap(ye))}_.setRenderTarget(Xe,Ge,tt),_.setClearColor(H,Z),nt!==void 0&&(K.viewport=nt),_.toneMapping=st}function be(M,U,W){let K=U.isScene===!0?U.overrideMaterial:null;for(let X=0,ye=M.length;X<ye;X++){let Fe=M[X],Xe=Fe.object,Ge=Fe.geometry,tt=Fe.group,st=Fe.material;st.allowOverride===!0&&K!==null&&(st=K),Xe.layers.test(W.layers)&&Ee(Xe,U,W,Ge,st,tt)}}function Ee(M,U,W,K,X,ye){M.onBeforeRender(_,U,W,K,X,ye),M.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(_,U,W,K,M,ye),X.transparent===!0&&X.side===Xn&&X.forceSinglePass===!1?(X.side=jt,X.needsUpdate=!0,_.renderBufferDirect(W,U,K,X,M,ye),X.side=jn,X.needsUpdate=!0,_.renderBufferDirect(W,U,K,X,M,ye),X.side=Xn):_.renderBufferDirect(W,U,K,X,M,ye),M.onAfterRender(_,U,W,K,X,ye)}function ze(M,U,W){U.isScene!==!0&&(U=Ue);let K=Ae.get(M),X=p.state.lights,ye=p.state.shadowsArray,Fe=X.state.version,Xe=z.getParameters(M,X.state,ye,U,W),Ge=z.getProgramCacheKey(Xe),tt=K.programs;K.environment=M.isMeshStandardMaterial?U.environment:null,K.fog=U.fog,K.envMap=(M.isMeshStandardMaterial?Me:pe).get(M.envMap||K.environment),K.envMapRotation=K.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,tt===void 0&&(M.addEventListener("dispose",se),tt=new Map,K.programs=tt);let st=tt.get(Ge);if(st!==void 0){if(K.currentProgram===st&&K.lightsStateVersion===Fe)return Qe(M,Xe),st}else Xe.uniforms=z.getUniforms(M),M.onBeforeCompile(Xe,_),st=z.acquireProgram(Xe,Ge),tt.set(Ge,st),K.uniforms=Xe.uniforms;let nt=K.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(nt.clippingPlanes=oe.uniform),Qe(M,Xe),K.needsLights=Je(M),K.lightsStateVersion=Fe,K.needsLights&&(nt.ambientLightColor.value=X.state.ambient,nt.lightProbe.value=X.state.probe,nt.directionalLights.value=X.state.directional,nt.directionalLightShadows.value=X.state.directionalShadow,nt.spotLights.value=X.state.spot,nt.spotLightShadows.value=X.state.spotShadow,nt.rectAreaLights.value=X.state.rectArea,nt.ltc_1.value=X.state.rectAreaLTC1,nt.ltc_2.value=X.state.rectAreaLTC2,nt.pointLights.value=X.state.point,nt.pointLightShadows.value=X.state.pointShadow,nt.hemisphereLights.value=X.state.hemi,nt.directionalShadowMap.value=X.state.directionalShadowMap,nt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,nt.spotShadowMap.value=X.state.spotShadowMap,nt.spotLightMatrix.value=X.state.spotLightMatrix,nt.spotLightMap.value=X.state.spotLightMap,nt.pointShadowMap.value=X.state.pointShadowMap,nt.pointShadowMatrix.value=X.state.pointShadowMatrix),K.currentProgram=st,K.uniformsList=null,st}function Oe(M){if(M.uniformsList===null){let U=M.currentProgram.getUniforms();M.uniformsList=ro.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function Qe(M,U){let W=Ae.get(M);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function $e(M,U,W,K,X){U.isScene!==!0&&(U=Ue),Te.resetTextureUnits();let ye=U.fog,Fe=K.isMeshStandardMaterial?U.environment:null,Xe=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Hi,Ge=(K.isMeshStandardMaterial?Me:pe).get(K.envMap||Fe),tt=K.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,st=!!W.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),nt=!!W.morphAttributes.position,it=!!W.morphAttributes.normal,vt=!!W.morphAttributes.color,_t=ni;K.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(_t=_.toneMapping);let Et=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Tt=Et!==void 0?Et.length:0,rt=Ae.get(K),Ct=p.state.lights;if(ge===!0&&(V===!0||M!==A)){let tn=M===A&&K.id===S;oe.setState(K,M,tn)}let Mt=!1;K.version===rt.__version?(rt.needsLights&&rt.lightsStateVersion!==Ct.state.version||rt.outputColorSpace!==Xe||X.isBatchedMesh&&rt.batching===!1||!X.isBatchedMesh&&rt.batching===!0||X.isBatchedMesh&&rt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&rt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&rt.instancing===!1||!X.isInstancedMesh&&rt.instancing===!0||X.isSkinnedMesh&&rt.skinning===!1||!X.isSkinnedMesh&&rt.skinning===!0||X.isInstancedMesh&&rt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&rt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&rt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&rt.instancingMorph===!1&&X.morphTexture!==null||rt.envMap!==Ge||K.fog===!0&&rt.fog!==ye||rt.numClippingPlanes!==void 0&&(rt.numClippingPlanes!==oe.numPlanes||rt.numIntersection!==oe.numIntersection)||rt.vertexAlphas!==tt||rt.vertexTangents!==st||rt.morphTargets!==nt||rt.morphNormals!==it||rt.morphColors!==vt||rt.toneMapping!==_t||rt.morphTargetsCount!==Tt)&&(Mt=!0):(Mt=!0,rt.__version=K.version);let gn=rt.currentProgram;Mt===!0&&(gn=ze(K,U,X));let Hs=!1,vn=!1,co=!1,Rt=gn.getUniforms(),Cn=rt.uniforms;if(re.useProgram(gn.program)&&(Hs=!0,vn=!0,co=!0),K.id!==S&&(S=K.id,vn=!0),Hs||A!==M){re.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Rt.setValue(I,"projectionMatrix",M.projectionMatrix),Rt.setValue(I,"viewMatrix",M.matrixWorldInverse);let ln=Rt.map.cameraPosition;ln!==void 0&&ln.setValue(I,ve.setFromMatrixPosition(M.matrixWorld)),fe.logarithmicDepthBuffer&&Rt.setValue(I,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Rt.setValue(I,"isOrthographic",M.isOrthographicCamera===!0),A!==M&&(A=M,vn=!0,co=!0)}if(X.isSkinnedMesh){Rt.setOptional(I,X,"bindMatrix"),Rt.setOptional(I,X,"bindMatrixInverse");let tn=X.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Rt.setValue(I,"boneTexture",tn.boneTexture,Te))}X.isBatchedMesh&&(Rt.setOptional(I,X,"batchingTexture"),Rt.setValue(I,"batchingTexture",X._matricesTexture,Te),Rt.setOptional(I,X,"batchingIdTexture"),Rt.setValue(I,"batchingIdTexture",X._indirectTexture,Te),Rt.setOptional(I,X,"batchingColorTexture"),X._colorsTexture!==null&&Rt.setValue(I,"batchingColorTexture",X._colorsTexture,Te));let Rn=W.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&ie.update(X,W,gn),(vn||rt.receiveShadow!==X.receiveShadow)&&(rt.receiveShadow=X.receiveShadow,Rt.setValue(I,"receiveShadow",X.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Cn.envMap.value=Ge,Cn.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&U.environment!==null&&(Cn.envMapIntensity.value=U.environmentIntensity),vn&&(Rt.setValue(I,"toneMappingExposure",_.toneMappingExposure),rt.needsLights&&Ke(Cn,co),ye&&K.fog===!0&&j.refreshFogUniforms(Cn,ye),j.refreshMaterialUniforms(Cn,K,Y,ce,p.state.transmissionRenderTarget[M.id]),ro.upload(I,Oe(rt),Cn,Te)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ro.upload(I,Oe(rt),Cn,Te),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Rt.setValue(I,"center",X.center),Rt.setValue(I,"modelViewMatrix",X.modelViewMatrix),Rt.setValue(I,"normalMatrix",X.normalMatrix),Rt.setValue(I,"modelMatrix",X.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let tn=K.uniformsGroups;for(let ln=0,nu=tn.length;ln<nu;ln++){let es=tn[ln];We.update(es,gn),We.bind(es,gn)}}return gn}function Ke(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function Je(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(M,U,W){let K=Ae.get(M);K.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ae.get(M.texture).__webglTexture=U,Ae.get(M.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:W,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){let W=Ae.get(M);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0};let ht=I.createFramebuffer();this.setRenderTarget=function(M,U=0,W=0){C=M,T=U,E=W;let K=!0,X=null,ye=!1,Fe=!1;if(M){let Ge=Ae.get(M);if(Ge.__useDefaultFramebuffer!==void 0)re.bindFramebuffer(I.FRAMEBUFFER,null),K=!1;else if(Ge.__webglFramebuffer===void 0)Te.setupRenderTarget(M);else if(Ge.__hasExternalTextures)Te.rebindTextures(M,Ae.get(M.texture).__webglTexture,Ae.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let nt=M.depthTexture;if(Ge.__boundDepthTexture!==nt){if(nt!==null&&Ae.has(nt)&&(M.width!==nt.image.width||M.height!==nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Te.setupDepthRenderbuffer(M)}}let tt=M.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Fe=!0);let st=Ae.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(st[U])?X=st[U][W]:X=st[U],ye=!0):M.samples>0&&Te.useMultisampledRTT(M)===!1?X=Ae.get(M).__webglMultisampledFramebuffer:Array.isArray(st)?X=st[W]:X=st,R.copy(M.viewport),F.copy(M.scissor),k=M.scissorTest}else R.copy(J).multiplyScalar(Y).floor(),F.copy(ae).multiplyScalar(Y).floor(),k=te;if(W!==0&&(X=ht),re.bindFramebuffer(I.FRAMEBUFFER,X)&&K&&re.drawBuffers(M,X),re.viewport(R),re.scissor(F),re.setScissorTest(k),ye){let Ge=Ae.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ge.__webglTexture,W)}else if(Fe){let Ge=U;for(let tt=0;tt<M.textures.length;tt++){let st=Ae.get(M.textures[tt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+tt,st.__webglTexture,W,Ge)}}else if(M!==null&&W!==0){let Ge=Ae.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ge.__webglTexture,W)}S=-1},this.readRenderTargetPixels=function(M,U,W,K,X,ye,Fe,Xe=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=Ae.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ge=Ge[Fe]),Ge){re.bindFramebuffer(I.FRAMEBUFFER,Ge);try{let tt=M.textures[Xe],st=tt.format,nt=tt.type;if(!fe.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!fe.textureTypeReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-K&&W>=0&&W<=M.height-X&&(M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Xe),I.readPixels(U,W,K,X,Le.convert(st),Le.convert(nt),ye))}finally{let tt=C!==null?Ae.get(C).__webglFramebuffer:null;re.bindFramebuffer(I.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(M,U,W,K,X,ye,Fe,Xe=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=Ae.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ge=Ge[Fe]),Ge)if(U>=0&&U<=M.width-K&&W>=0&&W<=M.height-X){re.bindFramebuffer(I.FRAMEBUFFER,Ge);let tt=M.textures[Xe],st=tt.format,nt=tt.type;if(!fe.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!fe.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,it),I.bufferData(I.PIXEL_PACK_BUFFER,ye.byteLength,I.STREAM_READ),M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Xe),I.readPixels(U,W,K,X,Le.convert(st),Le.convert(nt),0);let vt=C!==null?Ae.get(C).__webglFramebuffer:null;re.bindFramebuffer(I.FRAMEBUFFER,vt);let _t=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Tm(I,_t,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,it),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ye),I.deleteBuffer(it),I.deleteSync(_t),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,W=0){let K=Math.pow(2,-W),X=Math.floor(M.image.width*K),ye=Math.floor(M.image.height*K),Fe=U!==null?U.x:0,Xe=U!==null?U.y:0;Te.setTexture2D(M,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,Fe,Xe,X,ye),re.unbindTexture()};let mt=I.createFramebuffer(),lt=I.createFramebuffer();this.copyTextureToTexture=function(M,U,W=null,K=null,X=0,ye=null){ye===null&&(X!==0?(_r("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=X,X=0):ye=0);let Fe,Xe,Ge,tt,st,nt,it,vt,_t,Et=M.isCompressedTexture?M.mipmaps[ye]:M.image;if(W!==null)Fe=W.max.x-W.min.x,Xe=W.max.y-W.min.y,Ge=W.isBox3?W.max.z-W.min.z:1,tt=W.min.x,st=W.min.y,nt=W.isBox3?W.min.z:0;else{let Rn=Math.pow(2,-X);Fe=Math.floor(Et.width*Rn),Xe=Math.floor(Et.height*Rn),M.isDataArrayTexture?Ge=Et.depth:M.isData3DTexture?Ge=Math.floor(Et.depth*Rn):Ge=1,tt=0,st=0,nt=0}K!==null?(it=K.x,vt=K.y,_t=K.z):(it=0,vt=0,_t=0);let Tt=Le.convert(U.format),rt=Le.convert(U.type),Ct;U.isData3DTexture?(Te.setTexture3D(U,0),Ct=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Te.setTexture2DArray(U,0),Ct=I.TEXTURE_2D_ARRAY):(Te.setTexture2D(U,0),Ct=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);let Mt=I.getParameter(I.UNPACK_ROW_LENGTH),gn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Hs=I.getParameter(I.UNPACK_SKIP_PIXELS),vn=I.getParameter(I.UNPACK_SKIP_ROWS),co=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Et.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Et.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,tt),I.pixelStorei(I.UNPACK_SKIP_ROWS,st),I.pixelStorei(I.UNPACK_SKIP_IMAGES,nt);let Rt=M.isDataArrayTexture||M.isData3DTexture,Cn=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){let Rn=Ae.get(M),tn=Ae.get(U),ln=Ae.get(Rn.__renderTarget),nu=Ae.get(tn.__renderTarget);re.bindFramebuffer(I.READ_FRAMEBUFFER,ln.__webglFramebuffer),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,nu.__webglFramebuffer);for(let es=0;es<Ge;es++)Rt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ae.get(M).__webglTexture,X,nt+es),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ae.get(U).__webglTexture,ye,_t+es)),I.blitFramebuffer(tt,st,Fe,Xe,it,vt,Fe,Xe,I.DEPTH_BUFFER_BIT,I.NEAREST);re.bindFramebuffer(I.READ_FRAMEBUFFER,null),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(X!==0||M.isRenderTargetTexture||Ae.has(M)){let Rn=Ae.get(M),tn=Ae.get(U);re.bindFramebuffer(I.READ_FRAMEBUFFER,mt),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,lt);for(let ln=0;ln<Ge;ln++)Rt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Rn.__webglTexture,X,nt+ln):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Rn.__webglTexture,X),Cn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,tn.__webglTexture,ye,_t+ln):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,tn.__webglTexture,ye),X!==0?I.blitFramebuffer(tt,st,Fe,Xe,it,vt,Fe,Xe,I.COLOR_BUFFER_BIT,I.NEAREST):Cn?I.copyTexSubImage3D(Ct,ye,it,vt,_t+ln,tt,st,Fe,Xe):I.copyTexSubImage2D(Ct,ye,it,vt,tt,st,Fe,Xe);re.bindFramebuffer(I.READ_FRAMEBUFFER,null),re.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Cn?M.isDataTexture||M.isData3DTexture?I.texSubImage3D(Ct,ye,it,vt,_t,Fe,Xe,Ge,Tt,rt,Et.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(Ct,ye,it,vt,_t,Fe,Xe,Ge,Tt,Et.data):I.texSubImage3D(Ct,ye,it,vt,_t,Fe,Xe,Ge,Tt,rt,Et):M.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ye,it,vt,Fe,Xe,Tt,rt,Et.data):M.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ye,it,vt,Et.width,Et.height,Tt,Et.data):I.texSubImage2D(I.TEXTURE_2D,ye,it,vt,Fe,Xe,Tt,rt,Et);I.pixelStorei(I.UNPACK_ROW_LENGTH,Mt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,gn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Hs),I.pixelStorei(I.UNPACK_SKIP_ROWS,vn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,co),ye===0&&U.generateMipmaps&&I.generateMipmap(Ct),re.unbindTexture()},this.initRenderTarget=function(M){Ae.get(M).__webglFramebuffer===void 0&&Te.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Te.setTextureCube(M,0):M.isData3DTexture?Te.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Te.setTexture2DArray(M,0):Te.setTexture2D(M,0),re.unbindTexture()},this.resetState=function(){T=0,E=0,C=null,re.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};function d0(s,e,t,n){let i=new s.Vector3(14,0,39),r=new s.Group,o=new s.Group,a=new s.Group;r.add(a,o),e.add(r),r.position.copy(i),r.scale.setScalar(.001),r.rotation.y=Math.PI;let c=a,l=(q,J,ae)=>new s.Vector3(q,J,ae),u=new s.Vector2,h=20060715,f=()=>(h=1664525*h+1013904223>>>0)/4294967296,d=q=>Math.max(0,Math.min(1,q)),m=q=>d(q)**2*(3-2*d(q)),v={...n.uniforms,starEye:{value:new s.Vector3},tm:{value:0},lens:{value:new s.Vector2},solar:{value:new s.Vector3},localEye:{value:new s.Vector3},pixels:{value:960}},g=(q,J,ae,te=0)=>{let ne=new q(J,new s.ShaderMaterial({uniforms:v,...ae}));return ne.renderOrder=te,ne.frustumCulled=!1,c.add(ne),ne},p=[[-111,-51,42,30,30],[-144,-100,52,74,48],[-242,-201,77,99,52],[-277,-250,89,94,66],[-388,-377,160,175,85],[-590,-632,225,245,102],[-877,-931,453,247,142],[-71,-50,7,11,5],[-89,-74,10,17,13],[-173,-182,8,12,23],[-192,-235,9,13,18],[44,-30,13,14,3],[66,-40,20,27,10],[140,-98,50,37,23],[221,-157,88,60,63],[339,-280,144,90,90],[420,-449,178,110,70],[540,-671,228,199,105],[88,-124,8,10,23],[106,-128,14,18,11],[143,-239,11,9,19],[167,-249,8,10,31],[216,-344,36,34,11],[270,-490,29,28,26],[332,-817,62,89,44],[-383,-801,165,100,59]],x=[],y=[],_=[],b=matchMedia("(pointer:coarse)").matches,T=381734,E=()=>(T=1664525*T+1013904223>>>0)/4294967296;function C(q,J,ae,te,ne,ge){let V=ge?6:5,$=6.283185/V,ve=ge?-1.25:-.51*ne-.11,Pe=.61+E()*.48,Ue=(E()-.55)*.39,He=(E()-.5)*.48,ke=[];for(let le=0;le<V;le++){let de=ae+$*(le+.23*(E()-.5)),fe=te*(.81+.29*E()),re=Math.cos(de)*fe,_e=Math.sin(de)*fe*Pe,Ae=ne+Math.min(te,ne)*(.16*(E()-.5)+.24*Math.sin(de+ae)),Te=Ue*te,pe=He*te;ke.push([[q+1.16*re,ve,J+1.16*_e],[q+re+Te,Ae-Math.min(ne,te)*(.17+.34*E()),J+_e+pe],[q+re*(ge?.86:.58)+Te,Ae,J+_e*(ge?.86:.58)+pe]])}let I=(ge?1:2)+.4*E();for(let le=0;le<V;le++){let de=ke[le],fe=ke[(le+1)%V],re=x.length/3;for(let _e=0;_e<3;_e++)x.push(...de[_e],...fe[_e]),_.push(I,I);x.push(q+Ue*te,ne+.063*te,J+He*te),_.push(I),y.push(re,re+2,re+1,re+2,re+3,re+1,re+2,re+4,re+3,re+3,re+4,re+5,re+4,re+6,re+5)}}for(let[q,J,ae,te,ne]of p){let ge=f()*8,V=74,$=24,ve=x.length/3,Pe=ke=>1+.127*Math.cos(3*ke+ge)+.061*Math.cos(13*ke+ge)+.045*Math.sin(25*ke+ge);for(let ke=0;ke<=$;ke++)for(let I=0;I<V;I++){let le=I/V*6.283185,de=ke/$,fe=1.03-.24*de-.18*de*de-.61*de**7,re=Math.tanh(3.8*Math.sin(29*de+.94*Math.sin(le*2+ge)+ge)),_e=(Pe(le)+.059*Math.sin(7*le+3*de+ge)+.026*f()+.013*re)*fe,Ae=.14*Math.cos(3*le+ge+de)+.17*Math.sin(le+ge),Te=(de-.066+Ae*fe*m(de/.41)+.022*f()*fe)*ne-.7;if(x.push(q+ae*(_e*Math.cos(le)+.12*de),Te,J+te*(_e*Math.sin(le)-.06*de)),_.push(0),ke<$){let pe=ve+ke*V+I,Me=ve+ke*V+(I+1)%V;y.push(pe,pe+V,Me,Me,pe+V,Me+V)}}if(J<-510)continue;let Ue=Math.min(83,Math.ceil((ae+te)*(b?.77:1.22))),He=Math.atan2(-J*.26,-q);for(let ke=0;ke<Ue;ke++){let I=He+(ke+.68*E())/Ue*3.75-1.875,le=Pe(I)+.059*Math.sin(7*I+ge),de=.5+.31*Math.sin(8*I+ge)+.19*Math.cos(13*I-ge),fe=q+ae*Math.cos(I)*le*1.022,re=J+te*Math.sin(I)*le*1.022,_e=Math.min(1.96,.53+.016*ae);if(q<0&&fe>-63&&re>-150||q>0&&fe<39&&re>-188)continue;if(de>.23){let Te=_e*(.86+.48*E());C(fe,re,.36+.29*E(),Te,Math.min(.72*ne,(1.6+8.8*de)*_e)*(.68+.42*E()),!0)}let Ae=b?2:5;for(let Te=0;Te<Ae;Te++){let pe=(1+10*E()**2)*_e,Me=I+.93*(E()-.5),P=(.23+1.58*E()**2)*_e;C(fe+pe*Math.cos(Me),re+pe*Math.sin(Me),Me,P,P*(.24+.69*E()),!1)}}}let S=new s.BufferGeometry;S.setAttribute("formation",new s.Float32BufferAttribute(_,1)),S.setAttribute("position",new s.Float32BufferAttribute(x,3)),S.setIndex(y),S.computeVertexNormals(),g(s.Mesh,S,{side:s.DoubleSide,vertexShader:`attribute float formation;varying float seam; varying vec3 p, n; void main(){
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
      }`}),c=o;let A=new s.CatmullRomCurve3([[0,4.6,0],[-4,4.75,-18],[-25,5.9,-44],[-47,8.3,-87],[-18,12,-137],[56,20,-191],[83,27,-255],[28,35,-318],[-125,48,-384],[-198,66,-466],[-125,81,-553],[128,113,-673],[246,138,-780],[184,158,-902],[-175,194,-1010],[-327,242,-1168],[-222,291,-1308],[295,356,-1454],[415,400,-1628],[270,463,-1810],[-422,554,-2020],[-543,615,-2224],[-320,690,-2468],[388,748,-2687],[583,811,-2883],[484,895,-3110],[-272,952,-3298],[-513,1020,-3536],[-336,1103,-3788],[216,1208,-4110],[350,1290,-4426],[155,1411,-4800],[-80,1550,-5190],[0,1780,-5800],[0,2020,-6500]].map(q=>l(...q)));A.arcLengthDivisions=2800;let R=`uniform float airZoom;uniform vec3 airMoon;
    float arrival(vec3 localPosition){
      vec3 d=normalize((modelMatrix*vec4(localPosition,1.)).xyz-cameraPosition);
      float radius=.029*airZoom;
      return smoothstep(.76,1.01,length(d-airMoon)/radius);
    }`;function F(q,J){let ae=[],te=[],ne=[];for(let V=0;V<J;V++){let $=f(),ve=.075*$+.925*$**2.75,Pe=A.getPointAt(ve),Ue=A.getTangentAt(ve),He=2.6+Math.pow(-Pe.z,.82)*.055,ke=f()*6.28318,I=f(),le=(q===2?.47:q===1?.63:1.04)*Math.sqrt(-Math.log(Math.max(1e-4,f()))),de=V%6,re=(Pe.z*.028+Math.sin(.023*Pe.z))*(1+.04*de)+de*1.0472,_e=q===2?.31:q===1?.62:.88,Ae=He*(le*Math.cos(ke)+_e*Math.cos(re)),Te=(le*Math.sin(ke)+_e*Math.sin(re))*.31*He;ae.push(Pe.x-Ae*Ue.z,Pe.y+Te,Pe.z+Ae*Ue.x),te.push(He,I,ve,Math.cos(re+.4)*.32+.35*f()+.325),ne.push(Ue.x,Ue.y,Ue.z)}let ge=new s.BufferGeometry;ge.setAttribute("position",new s.Float32BufferAttribute(ae,3)),ge.setAttribute("bits",new s.Float32BufferAttribute(te,4)),ge.setAttribute("dir",new s.Float32BufferAttribute(ne,3)),g(s.Points,ge,{transparent:!0,blending:s.AdditiveBlending,depthWrite:!1,defines:{BAND:q},vertexShader:R+`attribute vec4 bits; attribute vec3 dir;
        varying vec3 col; varying float strength;
        uniform float tm,pixels;uniform vec3 airSun;
        void main(){
          float seed=bits.y, seg=bits.z, rad=bits.x;
          float ph=tm*(.35+seed*.09)+.044*position.z+seed*10.;
          vec3 side=vec3(-dir.z,0.,dir.x);
          vec3 p=position+rad*(side*cos(ph)+vec3(0.,.57*sin(ph),0.))*.22;
          p+=dir*rad*.29*sin(ph+tm*.24);
          vec4 pos=modelViewMatrix*vec4(p,1.);
          gl_Position=projectionMatrix*pos;
          float d=max(.01,-pos.z*1000.);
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
            gl_PointSize=clamp(size*(.48+.6*seed),1.,500.);
            strength=.104*density*(.78+.22*shine);
          #elif BAND == 1
            gl_PointSize=clamp(size*(.063+.135*seed),1.,114.);
            strength=.44*density*(.38+.62*shine);
          #else
            float star=pow(seed,12.);
            gl_PointSize=clamp((size*.014+pixels*.00065)*(.51+star*2.7),1.,21.);
            strength=(.49+shine)*(.38+2.2*star)*clamp(size*.026,.14,1.);
            col=mix(col,vec3(1.,.96,.87),.18+star*.34);
          #endif
          strength*=arrival(p)*fade*(1.-smoothstep(-.16,.011,airSun.y));
        }`,fragmentShader:`varying vec3 col;varying float strength;
        void main(){
          vec2 p=gl_PointCoord*2.-1.;
          float d=dot(p,p);
          #if BAND == 0
            float a=exp(-d*6.)+.31*exp(-d*1.7);
            a+=.2*exp(-24.*abs(p.x*p.y))*max(0.,1.-d);
          #else
            float a=exp(-d*4.5);
          #endif
          gl_FragColor=vec4(col,a*strength);
        }`},q+1)}function k(){let q=[],J=[],ae=[],te=b?6:11,ne=b?520:1060;for(let $=0;$<te;$++){let ve=$*2.39996;for(let Pe=0;Pe<=ne;Pe++){let Ue=4e-4+.998*(Pe/ne)**1.62,He=q.length/3,ke=A.getPointAt(Ue),I=A.getTangentAt(Ue);for(let le of[-1,1])q.push(ke.x,ke.y,ke.z),J.push(I.x,I.y,I.z),ae.push(le,Ue,ve,2.6+Math.pow(-ke.z,.82)*.055)}}let ge=[];for(let $=0;$<te;$++)for(let ve=0;ve<ne;ve++){let Pe=($*(ne+1)+ve)*2;ge.push(Pe,Pe+1,Pe+2,Pe+2,Pe+1,Pe+3)}let V=new s.BufferGeometry;V.setAttribute("position",new s.Float32BufferAttribute(q,3)),V.setAttribute("path",new s.Float32BufferAttribute(J,3)),V.setAttribute("flow",new s.Float32BufferAttribute(ae,4)),V.setIndex(ge),g(s.Mesh,V,{side:s.DoubleSide,transparent:!0,depthWrite:!1,blending:s.AdditiveBlending,forceSinglePass:!0,vertexShader:R+`attribute vec3 path;attribute vec4 flow;
        varying vec4 tint;varying float edge;
        uniform float tm; uniform vec3 airSun,starEye;
        void main(){
          float spin=flow.z,seg=flow.y,scale=flow.w;
          float phi=spin+position.z*.033+.51*sin(position.z*.026+spin)+.27*sin(.74*tm+spin);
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
        }`,fragmentShader:`varying vec4 tint;varying float edge;
        void main(){
          float q=edge*edge;
          gl_FragColor=vec4(tint.rgb,tint.a*(exp(-q*25.)+.36*exp(-q*3.5)));
        }`},1)}k(),F(2,b?2200:5e3),F(1,b?7200:15e3),F(0,b?48e3:94e3);let H=l(),Z=l(0,1,0);function ee(){let q=n.moon;o.rotation.y=Math.atan2(q.x,q.z),o.scale.y=Math.max(.08,Math.min(1.1,q.y/.305))}function ce(q,J){ee();let ae=.954*(.04*q+.96*q**2.08),te=A.getPointAt(ae),ne=.008+.036*q;A.getPointAt(Math.min(ae+ne,1),H);let ge=A.getTangentAt(ae),V=Math.atan2(H.x-te.x,te.z-H.z),$=m(q*7)*(1-m((q-.76)/.23)),ve=4.2+44*q;te.y+=ve,te.multiply(o.scale).applyAxisAngle(Z,Math.PI+o.rotation.y),J.position.copy(i).addScaledVector(te,.001);let Pe=.117+.197*m(q*2.15)-.045*$,Ue=-.085*$*(Math.sin(V)-ge.x);J.quaternion.setFromEuler(new s.Euler(Pe,Math.PI+o.rotation.y-V*(J.aspect<1?.143:.39)*$*(1-.29*m((q-.45)/.31))+.086*(1-m(q*6)),Ue,"YXZ")),J.fov=51+Math.max(0,1.25-J.aspect)*30}function Y(q,J,ae){let te=J.position,ne=te.distanceTo(i);if(r.visible=ne<23,!r.visible)return;ee(),a.visible=ne<8,o.visible=n.sun.y<.014,v.localEye.value.copy(te).sub(i).multiplyScalar(1e3),v.localEye.value.x*=-1,v.localEye.value.z*=-1,v.starEye.value.copy(v.localEye.value).applyAxisAngle(Z,-o.rotation.y).divide(o.scale),ae.getDrawingBufferSize(u),v.tm.value=q,v.pixels.value=u.y*.5/Math.tan(J.fov*Math.PI/360);let ge=n.sun.y>0?n.sun:n.moon;v.solar.value.set(-ge.x,ge.y,-ge.z);let V=Math.max(0,te.z-39);n.uniforms.airZoom.value=1+m((14-ne)/10)*m((-n.sun.y+.01)/.155)*(3.46+6.54*m((V-.25)/4.66))}function B(q){let J=(14-q.x)*1e3,ae=(39-q.z)*1e3,te=0;if(Math.abs(J)<1600&&Math.abs(ae)<1600)for(let[ne,ge,V,$,ve]of p){let Pe=Math.hypot((J-ne)/V,(ae-ge)/$);te=Math.max(te,ve*m((1.26-Pe)/.8))}return te*.001}return{update:Y,sample:ce,floor:B}}var f0=`// Incident rays are in metres. Each band has four crossing wave trains.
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
}`;var p0=`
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
     grow*=dale*(1.-smoothstep(.16,.45,verge+.039*grain.x));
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
`;var c3=2*Math.PI,tu=2.39996323,{sin:Tn,cos:Vs,hypot:l3}=Math;function m0(s){return()=>((s=Math.imul(s,1664525)+1013904223|0)>>>0)/4294967296}function Fc(s,e,t){let n=Math.max(0,Math.min(1,(t-s)/(e-s)));return n*n*(3-2*n)}function h3(s,e){let t=m0(917+e*127),n=[],i=[],r=[];function o(l,u,h,f,d,m,v=0){return n.push(l,u,h),i.push(f,d,m,v),n.length/3-1}let a=[14,11,8,5,0][e],c=[5,3,2,3,0][e];for(let l=0;l<a;l++){let u=tu*l+t()*.92,h=Math.sqrt(t()),f=.029+.171*h*h,d=.125+.56*h,m=t()*2.93-1.4,v=.158+.172*t()+.108*(1-h),g=(.0027+.0038*t())*[1,1.67,2.94,1.32][e],p=t(),x=.65+.64*t(),y;for(let _=0;_<=c;_++){let b=_/c,T=u+m*b,E=.067*h+f*b*(.26+b*.74),C=Vs(u)*E,S=Tn(u)*E,A=v*b*(1-d*b*b*b)-.035*(1-b),R=g*(1.04+.31*Tn(b*4.9)-.46*b);if(_===c){let F=o(C,A,S,b,x,p);r.push(y,y+1,F),e===0&&r.push(y+1,y+2,F)}else{let F=o(C-Tn(T)*R,A,S+Vs(T)*R,b,.78*x,p);if(e===0&&o(C,A+.58*R,S,b,1.26*x,p),o(C+Tn(T)*R,A,S-Vs(T)*R,b,x,p),_)for(let k=0;k<=(e===0?1:0);k++){let H=y+k,Z=F+k;r.push(H,H+1,Z,Z,H+1,Z+1)}y=F}}}if(e===4)for(let l=0;l<5;l++){let u=tu*l,h=.32*Vs(u),f=.32*Tn(u),d=Vs(u+.67),m=Tn(u+.67),v=.16+.21*t(),g=.14+.17*t(),p=t(),x=o(h-d*v,-.055,f-m*v,0,.38,p);o(h+d*v,-.055,f+m*v,0,.48,p),o(h-d*v*.61,.76*g,f-m*v*.61,.65,.71,p),o(h+d*v*.56,g,f+m*v*.56,.91,1.1,p),o(h+.065,.97*g,f+.07,.92,1.07,p),r.push(x,x+1,x+2,x+1,x+3,x+4,x+2,x+4,x+1)}if(e===3)for(let l=0;l<3;l++){let m=function(g,p,x,y,_){let b=.029+.171*g*g+x;return o(h*b-f*p,d*g-.031,f*b+h*p,g,y,1,_)},u=l*tu,h=Vs(u),f=Tn(u),d=.48+.22*t(),v;for(let g=0;g<5;g++){let p=.25*g,x=.0031-.0015*p,y=m(p,-x,0,.88,p*p);m(p,x,0,1.19,p*p),g&&r.push(v,v+1,y,y,v+1,y+1),v=y}for(let g=0;g<13;g++){let p=.725+g*.0202,x=.014+.017*t(),y=g*tu,_=Vs(y)*x,b=Tn(y)*x,T=p+.042+.016*t(),E=m(p,0,0,.81,.82);m(p+.023,_*.6-.004,.43*b,1.27,1),m(p+.024,_*.6+.004,.58*b,.95,1),m(T,_,b,1.13,.97),r.push(E,E+1,E+2,E+1,E+2,E+3)}}return{position:new s.Float32BufferAttribute(n,3),tone:new s.Float32BufferAttribute(i,4),index:new s.Uint16BufferAttribute(r,1)}}var u3=`
  uniform vec3 L;
  uniform float dusk,t;
  uniform sampler2D shade;
  uniform vec3 range;
  attribute vec4 origin, stand, tone;
  varying vec3 colour;
  void main(){
    vec3 eye=(origin.xyz-cameraPosition)*1000.;
    float d=length(eye);
    float growth=1.-smoothstep(range.x,range.y,d);
    growth*=range.z>1.5?smoothstep(8.,22.,d):mix(1.,.18+.82*smoothstep(3.,10.,d),range.z);
    if(growth<=.001){ gl_Position=vec4(2.,2.,2.,1.);return; }
    float f=tone.x;
    vec2 m=origin.xz*1000.;
    float heading=stand.z;
    float sn=sin(heading),cs=cos(heading);
    vec2 xz=mat2(cs,sn,-sn,cs)*position.xz;
    // Same wind direction as the survey meadow. The gust reaches one
    // clump before the next, with faster eddies bending the free ends.
    float along=dot(m,vec2(.82,.57)),across=dot(m,vec2(-.57,.82));
    float gust=sin(1.18*along-2.24*t+1.25*sin(.52*across+stand.w));
    float eddy=sin(2.57*along+.84*across-4.17*t+stand.w*2.4);
    float bend=.28+.21*gust+.09*eddy+.066*sn;
    float h=position.y;
    float offset=bend*f*max(h,0.);
    vec2 drift=offset*vec2(.82+.093*eddy,.57-.17*eddy);
    h-=offset*f*bend*.47;
    h-=dot(xz,stand.xy)*(1.-.74*f);
    vec3 p=vec3(xz.x+drift.x,h,xz.y+drift.y)*(growth*origin.w);
    p.y-=.04*(1.-growth);
    gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*((eye+p)*.001),1.);
    float dry=smoothstep(.26,.93,.74*stand.w+.34*tone.z+.16*f);
    vec3 green=mix(vec3(.155,.187,.081),vec3(.363,.447,.214),f);
    vec3 straw=mix(vec3(.212,.181,.085),vec3(.583,.497,.251),f);
    vec3 leaf=mix(mix(green,straw,dry),vec3(.674,.56,.319),tone.w);
    vec3 n=normalize(vec3(stand.x,1.,stand.y));
    vec2 uv=(origin.xz+12.)/vec2(96.,60.);
    vec3 occ=textureLod(shade,vec2(uv.x,1.-uv.y),0.).rgb;
    float ao=smoothstep(.02,.95,occ.g);
    float sky=smoothstep(-.044,.145,L.y);
    float baked=smoothstep(.921,.997,dot(L,vec3(-.648,.527,-.578)));
    float light=sky*mix(1.,smoothstep(.1,.89,occ.r),baked);
    float back=pow(max(0.,dot(normalize(eye),L)),4.);
    float through=.11+.78*max(0.,dot(L,n))+.36*back*f+.053*gust;
    vec3 fill=mix(vec3(.33,.42,.58),vec3(.55,.64,.756),sky)*(.46+.54*ao);
    vec3 sun=mix(vec3(1.47,.71,.33),vec3(1.28,1.09,.81),smoothstep(.01,.67,L.y));
    // Subpixel blades blend into the hillside palette. Damp their
    // individual glints before the tip of a leaf falls below a sample.
    float farField=smoothstep(4.,26.,d);
    float detail=smoothstep(1.,9.,d)*tone.w;
    leaf=mix(leaf,mix(vec3(.197,.26,.112),vec3(.344,.302,.135),dry),farField*.72);
    colour=leaf*(fill+sun*light*through)*mix(tone.y,1.,.75*max(detail,farField));
    colour*=mix(.61+.376*smoothstep(.0,.79,f),.941,farField);
    if(range.z>1.5)colour*=.60+.33*f;
    colour*=mix(vec3(1.),vec3(.18,.275,.43),dusk);
  }
`,d3=`
  varying vec3 colour;
  void main(){ gl_FragColor=vec4(colour,1.); }
`;function g0(s,e,t,n,i){let r=globalThis.matchMedia?.("(pointer: coarse)")?.matches,o=new s.Group;o.name="Hillside / wind, sedges and seed heads",e.add(o);let a={};function c(h,f,d,m,v){let g=h3(s,h),p=new s.ShaderMaterial({vertexShader:u3,fragmentShader:d3,uniforms:{...t,range:{value:new s.Vector3(m,v,h===4?2:h===2?1:0)}},side:s.DoubleSide}),x=new Map,y=[],_,b;function T(A,R){let F=m0(Math.imul(A,73856093)^Math.imul(R,19349663)^Math.imul(h+271,83492791)),k=y.pop();if(!k){let q=new s.InstancedBufferGeometry;q.setAttribute("position",g.position),q.setAttribute("tone",g.tone),q.setIndex(g.index);for(let J of["origin","stand"])q.setAttribute(J,new s.InstancedBufferAttribute(new Float32Array(d*d*4),4).setUsage(s.DynamicDrawUsage));q.boundingSphere=new s.Sphere,k=new s.Mesh(q,p)}let H=k.geometry,{origin:Z,stand:ee}=H.attributes,ce=0,Y=1/0,B=-1/0;for(let q=0;q<d;q++)for(let J=0;J<d;J++){let ae=(A+(J+F())/d)*f,te=(R+(q+F())/d)*f,ne=ae*.001,ge=te*.001;if(Math.max(Math.abs(ne-50)/5.15,Math.abs(ge-13.692)/4.75)<.835||(ne-41.1)**2+(ge-12.54)**2<.076**2||(ne-17.41)**2+(ge-20.934)**2<.086**2)continue;let V=n(ne,ge,a);if(V<.003||V>=1.22||a.stream>=.18)continue;let $=1/Math.sqrt(1+a.x**2+a.z**2),ve=Fc(.003,.035,V)*(1-Fc(.66,1.22,V))*Fc(.77,.958,$)*(1-Fc(.08,.18,a.stream));if(ve<.01)continue;let Pe=Tn(.31*ae+.18*te+1.3*Tn(.13*ae-.21*te)),Ue=Tn(.11*ae-.21*te+.8*Pe),He=Tn(.57*ae-1.72*te+.76*Ue+.53*Tn(3.01*te+1.61*ae)),ke=.5+.21*Pe+.14*He+.11*Ue+.19*a.stream+.13*a.z,I=Fc(.23,.75,ke+.18*(F()-.5));if(h===3&&(Ue<.32||He<-.17||ke>.76)||F()>ve*(.235+.82*I))continue;let le=(.64+.54*F())*(.59+.71*I)*(h===2?1.18:1);Z.setXYZW(ce,ne,V,ge,le),ee.setXYZW(ce++,a.x,a.z,F()*c3,1-ke+.34*V+.29*(F()-.5)),Y=Math.min(Y,V),B=Math.max(B,V)}return ce?(Z.needsUpdate=ee.needsUpdate=!0,H.instanceCount=ce,H.boundingSphere.center.set((A+.5)*f*.001,(Y+B)*.5,(R+.5)*f*.001),H.boundingSphere.radius=l3(f*.71,(B-Y)*500)*.001+.00125,o.add(k),k):(y.push(k),null)}let E=Math.ceil(v/f);function C(A,R){if(R>v*2.1){if(_!==void 0){for(let H of x.values())H&&(H.visible=!1);_=b=void 0}return}let F=Math.floor(A.x*1e3/f),k=Math.floor(A.z*1e3/f);(_!==F||b!==k)&&S(F,k);for(let H of x.values())H&&(H.visible=H.geometry.boundingSphere.distanceToPoint(A)<v*.001)}function S(A,R){_=A,b=R;for(let[F,k]of x){let H=Math.round(F/1e6),Z=F-H*1e6;Math.abs(H-A)<=E&&Math.abs(Z-R)<=E||(k&&(o.remove(k),y.push(k)),x.delete(F))}for(let F=A-E;F<=A+E;F++)for(let k=R-E;k<=R+E;k++){let H=F*1e6+k;x.has(H)||x.set(H,T(F,k))}}return{update:C,dispose(){for(let A of[...x.values(),...y])A&&A.geometry.dispose();p.dispose()}}}let u=(r?[[0,1.6,7,2.9,4.5],[1,4.2,9,7,12],[2,9,8,16,26],[3,3.7,5,6,11],[4,22,11,34,64]]:[[0,2,10,3.7,5.9],[1,5,13,9,14.8],[2,13,13,24,38],[3,5,8,9,14],[4,32,21,62,95]]).map(h=>c(...h));return{update(h,f){let d=h.position,m=(d.y-n(d.x,d.z))*1e3;if(o.visible=m<(r?82:112)&&m>-.7&&d.y<1.3&&d.y>0&&d.x>-12&&d.x<84&&d.z>-12&&d.z<48,o.visible)for(let v of u)v.update(d,m)},dispose(){for(let h of u)h.dispose();e.remove(o)}}}function v0(s=.45){let n=3+12*Math.max(0,Math.min(1,s)),i=[],r=Math.log(120/.65)/15;for(let c=0;c<16;c++){let l=120*Math.exp(-c*r),u=2*Math.PI/l,h=Math.sqrt(9.81*u*Math.tanh(u*8)),f=Math.sqrt(9.81*u*Math.exp(-r/2)),d=Math.sqrt(9.81*u*Math.exp(r/2)),m=.0081*9.81*9.81/Math.pow(h,5)*Math.exp(-.74*Math.pow(9.81/(n*h),4));for(let v=0;v<2;v++){let p=.2+(.15+.38*c/15)*(v===0?-1:1)+Math.sin(c*2.399+v)*.12,x=Math.sqrt(Math.max(0,m*(d-f)));i.push({x:Math.cos(p),z:Math.sin(p),k:u,omega:h,amplitude:x,phase:(c*2+v)*2.39996323+Math.sin(c*4.37+v)*2})}}let o=Math.sqrt(i.reduce((c,l)=>c+l.amplitude*l.amplitude/2,0)),a=.17/Math.max(1e-4,o);for(let c of i)c.amplitude*=a;return i}var x0=`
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
`;function y0(s){return v0(s).map((e,t)=>{let n=Math.atan2(e.z,e.x)+.29*Math.sin(87.471*t+1.23),i=e.k*Math.exp(.154*Math.cos(t*57.382+1.23));return{...e,k:i,x:Math.cos(n),z:Math.sin(n),omega:Math.sqrt(9.81*i*Math.tanh(8*i))}})}var ao=x0+`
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
`;function _0(){let s=v=>Math.max(0,Math.min(1,v)),e=(v,g,p)=>v+(g-v)*p,t=v=>s(v)**2*(3-2*s(v)),n=(v,g,p)=>t((p-v)/(g-v)),{sin:i,cos:r,sqrt:o,hypot:a,exp:c,abs:l}=Math,u=57381,h=()=>(u=Math.imul(1664525,u)+1013904223>>>0)/4294967296,f=new Uint8Array(256*256*4);for(let v=0;v<f.length;v++)f[v]=Math.floor(256*h());function d(v,g){let p=Math.floor(v),x=Math.floor(g),y=(p&255)*4,_=(p+1&255)*4,b=(x&255)*1024,T=(x+1&255)*1024,E=v-p,C=g-x,S=E*E*(3-2*E),A=C*C*(3-2*C);return e(e(f[y+b],f[_+b],S),e(f[y+T],f[_+T],S),A)/127.5-1}function m(v,g){let p=d(v*.009+6,g*.009),x=d(g*.023,v*.023+3),y=d(v*.061,g*.061),_=d(v*.167,g*.167),b=29*p+14*x+6*y+2.5*_,T=v-63,E=g+1e3,C=a(T,E),S=a(.93*T+.21*E+.55*b,E-.27*b)+2.7*i(v*.093+g*.033)+2*y,A=Math.abs(v+32*i(g*.016)+b*.95+8),R=-5+3*p+2*x+2*y+_;R-=8.6*n(200,62,a(v-26,g+248)+b),R+=3.9*n(170,47,a(v,g)+b)-1.98*n(235,60,a(v,g)),R-=36*n(-302,-473,g)*n(-838,-638,g)*n(119,31,A);let F=l(v-23+35*i(.012*g)+b);if(R-=36*n(230,470,F),R+=n(155,32,l(F-174))*(4.4+5.8*p+2.46*x+1.4*y),R+=n(-420,-482,g)*n(-755,-616,g)*n(110,36,l(F-175))*12,R+=26*n(61,18,l(F-152))*n(-393,-441,g)*n(-727,-601,g),R-=n(-603,-790,g)*36,C<590){let J=n(65,13,l(T-.53*E+.67*b+17))+.82*n(57,2,l(E+.21*T-.43*b-79)),ae=S-173+18*i(.021*v+.013*g)+.49*b,te=.48+.52*i((g-.12*v)*.29+.62*y+.034*b),ne=n(71,15,l(ae)),ge=n(49,1,l(S-354+1.33*b+29*i(.022*g))),V=-19+4.9*p+3.1*x+2.46*y+1.18*_;V+=n(122,46,l(ae))*(7.2+2.6*x),V+=ne*(11.46+1.63*p+.5*y-2.3*te),V+=ge*(18.8+3.6*p+2.55*y+2.7*te),V-=J*(9*ne+15*ge),V-=n(299,451,S+.38*b)*(25+8*p),V-=n(38,1,l(S-96-.21*b))*7;let $=S+.18*b-5*i(.028*v);V-=n(133,112,$)*(19+8*x),V-=n(109,90,$+2*y+1.6*_)*(63+7*y),V-=n(89,59,$)*41,R=e(R,V,n(590,396,C))}if(R>-28&&R<0){let J=d(v*.036+2.8*p,g*.027+.23*x),ae=n(.36,.013,l(J+.15*x)),te=n(-.19,.55,J+.42*y+.15*_),ne=n(.1,2.65,-R)*n(28,15,-R);R+=ne*(te*Math.min(-.57*R,5.9)+1.12*y+.51*_-3.2*ae)}let k=l(v-29*i(g*.014)+b*1.8)-308-65*i(.008*g);k-=n(-488,-938,g)*440;let H=n(0,144,k)*n(370,193,k);k>0&&(R=Math.max(R,-12+H*(115+39*p+23*x+12*y+5*_))),g<-1340&&(R+=n(-1340,-1550,g)*Math.max(0,67+75*p+26*x+11*y)),R-=33*n(213,314,g);let Z=g+711,ee=64*i(Z*.0057)+39*i(Z*.0127-.26),ce=a((v-ee)*1.16,Z+.096*v),Y=d(v*.003+.62,g*.0045)*119+1.62*b+46*i(.017*v+.006*g),B=941-ce+Y*n(1055,750,ce),q=n(0,142,B)*n(0,153,Math.min(989-l(v),g+1718,302-g));return q<1&&(R=e(-102+7*p+13*x,R,q)),R>-.43&&C<307?R*.19-.35:R}return{bed:m,n:d,rnd:h,texels:f}}var M0=`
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

`,b0=`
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
`;var zc=`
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
`;function w0(s,e,t,n){let i=y0(.45),r=new s.PerspectiveCamera,o=new s.WebGLRenderTarget(2,2),a=new s.Vector3,c=new s.Vector3,l={waveModes:i.map(x=>new s.Vector4(x.x,x.z,x.k,x.amplitude)),wavePhase:i.map(x=>new s.Vector2(x.omega,x.phase)),peakMirror:o.texture,peakVP:new s.Matrix4,peakStrength:0,seafloor:null,shelfVisibility:0,tex:null,contact:null};Object.assign(t,n.atmosphere.uniforms);for(let[x,y]of Object.entries(l))t[x]={value:y};let u=-100,h=-100,f=new s.Vector3,d=new s.Quaternion;function m(x,y,_,b,T,E){let C=b.position,S=(1-s.MathUtils.smoothstep(C.y,.42,1.15))*s.MathUtils.smoothstep(C.z,9,14);if(t.peakStrength.value=x?S:0,!x||S<1e-4)return;let A=x.domElement.width<950?512:848;if(o.width===A&&Math.abs(E-h)<.035&&Math.abs(T-u)<.34&&f.distanceToSquared(C)<169e-6&&d.angleTo(b.quaternion)<.075&&Math.abs(r.aspect-b.aspect)<.01)return;u=T,h=E,f.copy(C),d.copy(b.quaternion),o.setSize(A,Math.min(848,Math.ceil(A/b.aspect))),r.position.copy(C),r.position.y=-C.y,b.getWorldDirection(c),c.y*=-1,a.set(0,1,0).applyQuaternion(b.quaternion),a.y*=-1,r.up.copy(a),r.lookAt(c.add(r.position)),r.fov=Math.min(128,b.fov*1.45),r.aspect=b.aspect,r.near=.001,r.far=48,r.updateProjectionMatrix(),r.updateMatrixWorld(!0),l.peakVP.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);let R=x.getRenderTarget(),F=_.visible;try{_.visible=!1,x.setRenderTarget(o),x.setClearColor(0,0),x.render(y,r)}finally{x.setRenderTarget(R),_.visible=F}}let v=e+M0+`
    uniform vec4 waveModes[32];
    uniform vec2 wavePhase[32];
    vec2 localMetres(vec2 x){return (x-vec2(17.410,20.934))*1000.;}
    float fetchGain(vec2 x){
      float fetch=.52+.53*smoothstep(20.,30.,x.y)+.11*N(vec3(x*.037,t*.001)).x;
      vec2 reefXZ=shelfMetres(x);
      float cover=shelfCover(reefXZ);
      if(cover>0.){
        float depth=shelfAt(reefXZ).x;
        fetch*=mix(1.,.095+.39*smoothstep(.0,21.,depth)+.515*smoothstep(23.,75.,depth),cover);
      }
      return fetch;
    }
    vec3 gravity(vec2 q,vec2 dx,vec2 dz){
      vec3 sum=vec3(0.);
      // Cross currents bend the phase fronts over hundreds of metres.
      vec2 bends=N(vec3(q*.000048,t*.0018));
      vec2 chop=N(vec3(q*.00039+.025*bends,.004*t));
      vec2 surge=N(vec3(q*.0024+.013*chop+vec2(-.00097,.00073)*t,t*.013));
      q+=47.*bends+7.21*chop+1.88*surge;
      for(int i=0;i<WAVE_COUNT;i++){
        vec4 w=waveModes[i];
        vec2 k=w.xy*w.z;
        float bw=max(abs(dot(dx,k)),abs(dot(dz,k)));
        float a=w.w*(1.-smoothstep(.78,3.26,bw));
        float phi=dot(k,q)+wavePhase[i].y-wavePhase[i].x*t+
          dot(chop,vec2(float(i%4)-1.5,float(i%7)-3.));
        float h=sin(phi);
        sum+=a*vec3(k*cos(phi)*(1.+.26*h),h+.13*(h*h-.5));
      }
      return sum;
    }
  `,g=`#define WAVE_COUNT 20
`+v+`
    void main(){
      vec2 a=position.xz;
      float r=max(.0001,max(abs(a.x),abs(a.y)));
      float dist=.006*(exp(10.3*r)-1.);
      vec2 x=cameraPosition.xz+a*(dist/r);
      float cell=.094*(dist+.006)*1000.;
      float h=gravity(localMetres(x),vec2(cell,0.),vec2(0.,cell)).z*fetchGain(x);
      p=vec3(x.x,h*.001,x.y);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,p=`#define WAVE_COUNT 32
`+v+ao+b0+`
    uniform sampler2D peakMirror;
    uniform float peakStrength;
    uniform mat4 peakVP;
    ${n.atmosphere.glsl}
    ${zc}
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
      vec3 wave=gravity(meters,dx,dz)*energy;
      // Wind-streaks control groups of short waves. A projected wavelength
      // smaller than a pixel contributes to roughness rather than to normals.
      vec2 current=wind*vec2(.59,2.32)-vec2(.0013,.00027)*t;
      vec2 packet=texture(noise,vec3(current+crest*.026,.0013*t)).rg-.5;
      float gust=sat(.54+.89*packet.x+.63*longWave.x+.27*swell.x);
      vec2 capillary=vec2(0.);
      if(shortFoot<.65){
        float k=8.8;
        vec2 dir=vec2(.872,.49);
        float amp=.021;
        for(int j=0;j<9;j++){
          float i=float(j);
          float bw=k*max(abs(dot(dx,dir)),abs(dot(dz,dir)));
          float phi=dot(meters,dir)*k-t*sqrt(9.81*k+.000074*k*k*k)
                   +i*17.31+4.4*(packet.x+crest.y);
          capillary+=amp*dir*cos(phi)*(1.-smoothstep(.82,3.15,bw));
          k*=1.52;dir=mat2(-.737,.676,-.676,-.737)*dir;amp*=.84;
        }
      }
      vec2 streak=mat2(.6,.8,-.8,.6)*wind;
      vec2 ripple=texture(noise,vec3(streak*vec2(8.81,18.85)+crest*.043-t*vec2(.016,.021),t*.029)).rg-.5;
      vec2 scatter=texture(noise,vec3(streak*vec2(.52,1.72)+packet*.051,.022*t)).rg-.5;
      vec2 grain=texture(noise,vec3(wind*vec2(43.,92.)-t*vec2(.052,.078)+ripple*.04,t*.08)).rg-.5;
      vec2 slopes=wave.xy*(.81+.36*gust)+(.74+.77*gust)*capillary;
      slopes+=(.56+.77*gust)*(.105*ripple+.146*grain+.041*crest+.019*scatter);
      slopes+=.014*longWave+.006*swell;
      vec2 rip=mat2(.867,.498,-.498,.867)*meters;
      vec2 gustlets=textureLod(noise,vec3(.084*rip+.061*scatter+.044*ripple-vec2(.045,-.032)*t,.032*t),clamp(log2(5.*shortFoot),0.,5.)).rg-.5;
      slopes+=.202*gustlets*(1.-smoothstep(.51,1.6,shortFoot));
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
      vec2 jitter=vec2(dot(slopes,vec2(viewMatrix[0].x,viewMatrix[2].x)),
                   dot(slopes,vec2(viewMatrix[0].z,viewMatrix[2].z)));
      if(peakStrength>.001){
        vec4 proj=peakVP*vec4(x.x,0.,x.y,1.);
        vec2 coord=.5+.5*proj.xy/max(.0001,proj.w);
        coord+=jitter*vec2(.146,.51)*(.51+.48*sat(v.y*8.));
        vec4 hills=texture2D(peakMirror,coord);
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
      bottom*=.92+.10*high+.19*wave.z+.13*packet.x;
      // Both the light probe and the original terrain textures are display RGB.
      // Blend irradiances before converting to the atmosphere pass's encoding.
      vec3 color=sqrt(mix(bottom*bottom,env*env,sat(fres*(1.-reef*.29))));
      float shadeAt=texture2D(shade,vec2(tc(x).x,1.-tc(x).y)).r;
      float litBank=mix(1.,shadeAt,bake());
      color*=mix(.75,1.,litBank)*(.79+.21*high);
      float blur=smoothstep(.028,2.5,shortFoot);
      float rough=.187+.145*blur+.066*gust;
      float spec=waterOpticalGGX(n,v,L,rough);
      vec3 moon=airMoon;
      float lunar=waterOpticalGGX(n,v,moon,rough);
      color+=hot*(.56*spec+.051*pow(sat(dot(lightRay,L)),65.))*morning*litBank*(1.-landMask);
      vec3 deepNight=bottom*vec3(.18,.29,.49)+vec3(.007,.023,.047);
      vec3 night=sqrt(mix(deepNight*deepNight,env*env*.75,sat(fres)));
      night+=smoothstep(.0,.10,moon.y)*vec3(.268,.383,.472)*(lunar+.09*pow(sat(dot(lightRay,moon)),51.))*(1.-landMask);
      color=mix(color,night,dusk);
      // A broken swash zone in metres, rather than a white band of deep sea.
      float surge=.68+.28*sin(t*1.53+crest.x*6.+longWave.y*8.)+.45*ripple.x;
      float wash=1.-smoothstep(.07,1.62,abs(depthM-surge));
      float lace=smoothstep(.044,.354,grain.x*.64+ripple.y+.41*crest.y);
      float whitecap=smoothstep(.37,.68,wave.z+.26*crest.y)*smoothstep(.052,.163,length(slopes))*lace;
      float foam=.69*wash*(.09+.91*lace)+.93*shoalBreak+.44*whitecap;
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
    }`;return{seaVertex:g,seaShader:p,prepare:m,dispose(){o.dispose()}}}var xf=`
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
`,yf=xf+`
  float channelFloor(vec2 x,float ground,float stage,vec4 reach){
    if(reach.r<=.25)return ground;
    vec4 b=riverProfile(x,reach);
    // Exposed berms stand above a channel incised up to 3.2 m below
    // gauge level. Lower the inner support slightly between DEM samples.
    float bed=stage-.001*max(-.67,b.x);
    bed-=.00058*smoothstep(.41,.71,reach.r);
    return mix(ground,bed,smoothstep(.25,.523,reach.r));
  }
`,S0=`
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
`,A0=xf+S0+`
  vec3 riverBanks(vec2 x,vec3 color,float sun,out float outflow){
    outflow=0.;
    vec4 reach=riverAt(x);
    if(reach.r<=.065)return color;
    vec4 b=riverProfile(x,reach);
    vec2 chips=N(vec3(x*1.13,.083));
    float band=smoothstep(.252,.603,reach.r+.24*chips.x+.28*chips.y+.087*N(vec3(x*.307,.481)).x);
    float ripples=N(vec3(b.w*.84,b.y*.76,.098)).x;
    float ribbons=N(vec3(b.w*.18,b.y*.174,.438)).x;
    float wet=smoothstep(-1.15,.48,b.x+1.46*chips.g+.61*ribbons+.39*ripples);
    vec2 m=1000.*x;
    vec3 gravel=fluvialGrain(m,dFdx(m),dFdy(m),wet,sun);
    gravel*=.765+.28*sun+.45*chips.y+.16*b.z+
      .58*ripples+.83*ribbons;
    gravel*=1.-.052*(1.-smoothstep(.06,.33,abs(b.x+.22*chips.y)));
    return mix(color,gravel,band);
  }
`,f3=`
  varying float exposure;
  void main(){
    vec2 x=position.xz;
    vec4 r=riverAt(x);
    float stage=dot(r.ba,vec2(4.08,.0159375));
    float d=distance(cameraPosition,vec3(x.x,stage,x.y));
    float wave=0.;
    if(d<.21){
      vec2 m=1000.*(x-vec2(50.,13.692));
      wave=(.016*sin(.88*m.x-.67*m.y+1.36*t)+.018*sin(1.32*m.x+.87*m.y+1.83*t))*
        (1.-smoothstep(.066,.21,d));
    }
    stage-=.0024*(1.-smoothstep(.13,.57,length(x-vec2(35.,17.))));
    p=vec3(x.x,stage+wave*.001,x.y);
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
`,p3=`
  varying float exposure;
  vec3 rim(vec3 dir,float distanceKm){
    vec3 sky=worldReflection(normalize(vec3(dir.x,max(.006,dir.y),dir.z)));
    if(dir.y>.65||distanceKm>2.38)return sky;
    float mask=0.;
    float ds=.084;
    float tone=0.;
    for(int i=0;i<7;i++){
      vec2 x=p.xz+ds*dir.xz;
      vec4 rock=textureLod(dem,tc(x),0.);
      float occluded=smoothstep(-.014,.014+.045*ds,H(rock)-p.y-dir.y*ds);
      tone+=occluded*(1.-mask)*sat(.43+.28*dot(rock.ba*2.-1.,L.xz)+.09*ds);
      mask=max(mask,occluded);
      ds*=1.79;
    }
    vec3 gorge=mix(vec3(.105,.171,.167),vec3(.439,.52,.56),tone);
    return mix(sky,gorge,mask*(1.-smoothstep(1.3,2.38,distanceKm))*(1.-smoothstep(.42,.65,dir.y)));
  }
  void main(){
    vec2 x=p.xz;
    vec4 r=riverAt(x);
    if(r.r<.504||p.y<-.00016)discard;
    vec3 eye=cameraPosition-p;
    float d=max(.000001,length(eye));
    eye/=d;
    if(inlay==1&&surveyEdge((p-vec3(50.,.2237,13.692))*1000.,1000.*d)<=0.)discard;
    vec4 b=riverProfile(x,r);
    vec2 m=1000.*x;
    vec2 dx=dFdx(m),dz=dFdy(m);
    float foot=max(length(dx),length(dz));
    b.x+=.371*N(vec3(2.32*x,.68)).x+.47*N(vec3(.86*b.w,.51*b.y,.149)).y;
    float width=clamp(fwidth(b.x),.017,.81);
    if(b.x<-.25*width)discard;
    float depth=max(.013,b.x+.41*N(vec3(1.67*x,.481)).y);
    vec3 normal=normalize(cross(dFdx(p),dFdy(p)));
    if(normal.y<0.)normal=-normal;
    vec2 flow=vec2(1000.*b.w-1.43*t,66.*b.y);
    vec2 plume=N(vec3(flow*vec2(.00037,.00128),.377));
    vec2 eddy=N(vec3(flow*vec2(.00118,.00343)+.042*plume,.126));
    vec2 shear=N(vec3(flow*vec2(.00374,.00986)+.019*eddy,.04*t));
    vec2 moving=m+vec2(.88,-.64)*t+.23*shear;
    float scale=clamp(log2(max(.001,foot*4.1)),0.,6.);
    vec2 ripple=textureLod(noise,vec3(moving*.023,.068*t),scale).rg-.5;
    vec2 small=textureLod(noise,vec3(moving*.083+.039*ripple,.13*t),scale+1.).rg-.5;
    vec2 sl=.071*eddy+.106*shear+.19*ripple+.152*small;
    normal=normalize(normal+(.76+.72*b.z)*vec3(sl.x,0.,sl.y));
    vec3 ray=refract(-eye,normal,WATER_OPTICS_IOR_RATIO);
    float column=depth/max(.52,-ray.y);
    vec2 hit=m+ray.xz*column;
    vec3 bed=fluvialGrain(hit,dx,dz,1.,exposure);
    // Flow-aligned streaks at the scale of a shoal. At grazing angles
    // derive the anisotropic footprint from the projected channel itself.
    vec2 a=flow*vec2(.00092,.0042);
    vec2 da=dFdx(a),db=dFdy(a);
    vec4 crests=textureGrad(veins,a+.024*eddy+.019*shear,da,db)-.5;
    vec2 g=vec2(.0027,.0068)*flow;
    vec4 spray=textureGrad(veins,g+.009*shear+.012*crests.xy,dFdx(g),dFdy(g))-.5;
    float turbulent=smoothstep(.02,.29,crests.x+.44*crests.b+.91*spray.g+.31*shear.x);
    float channelFoam=smoothstep(.04,.36,.68*crests.g+spray.x+.57*spray.b+.37*eddy.y);
    float load=sat(.49+.53*plume.x+.38*eddy.y+.14*shear.x+.08*b.z+.61*crests.x+.52*spray.b);
    vec3 clr=mix(vec3(.275,.528,.524),vec3(.435,.613,.613),load);
    vec3 deep=mix(vec3(.081,.248,.296),vec3(.222,.409,.448),load);
    vec3 body=mix(clr,deep,smoothstep(.52,2.78,depth+.33*crests.y+.31*spray.b));
    vec3 trans=waterTransmittance(1.18*column,.76-.4*load)*exp(-column*(.13+.4*load));
    vec3 water=mix(body*body,bed*bed*(1.+.44*exposure*waterCaustic(hit,t,depth,foot)),trans);
    water*=.63+.39*exposure+.16*plume.y;
    vec3 R=reflect(-eye,normal);
    vec3 reflected=rim(R,d);
    float fres=waterOpticalFresnel(sat(mix(dot(eye,normal),eye.y,.54)));
    water=mix(water,reflected*reflected,fres*(.29+.71*smoothstep(.03,.32,depth)));
    water+=vec3(.99,.955,.86)*exposure*waterOpticalGGX(normal,eye,L,.22+.108*b.z)*.23;
    float shallow=(1.-smoothstep(.12,1.49,depth))*smoothstep(.018,.27,depth);
    float streak=1.-smoothstep(.025,.126,abs(eddy.x+.69*plume.y+.37*shear.x));
    float lace=smoothstep(.054,.43,shear.y+.71*eddy.x+.46*ripple.x);
    float foam=(.67*shallow+.28*b.z)*(.32*lace+.41*streak*lace+.18*streak);
    foam+=.105*shallow*smoothstep(.029,.319,eddy.x+.51*plume.y+.42*ripple.y);
    float lane=smoothstep(-.11,.32,eddy.x+.54*shear.y+.2*crests.g);
    foam+=min(.61,(.093+.49*shallow+.248*b.z+.196*streak)*(.42*turbulent+.82*channelFoam)*(.51+.75*lane));
    water*=clamp(1.+.54*crests.y+.38*spray.a+.31*crests.b,.59,1.52);
    vec3 col=sqrt(mix(water,vec3(.56,.693,.71),min(.66,foam)));
    col=mix(bed,col,smoothstep(-.25*width,.09+width,b.x));
    col*=mix(vec3(1.),vec3(.261,.436,.628),dusk);
    gl_FragColor=vec4(tidalRun(x,col,1.),1.);
  }
`;function E0(s,e,t,n,i,r){let{data:o,width:a,height:c}=t.channel.value.image,l=new Map,u=128;for(let v=0;v<c-1;v++)for(let g=0,p=v*a*4;g<a-1;g++,p+=4){if(o[p]<119&&o[p+4]<119&&o[p+a*4]<119&&o[p+a*4+4]<119)continue;let x=(v>>7)*32+(g>>7),y=l.get(x);y||(y={pos:[],index:[],ids:new Uint16Array((u+1)*(u+1))},l.set(x,y));let _=v%128*(u+1)+g%128,b=h(y,_,g,v,p),T=h(y,_+1,g+1,v,p+4),E=h(y,_+u+1,g,v+1,p+a*4),C=h(y,_+u+2,g+1,v+1,p+a*4+4);y.index.push(b,E,T,T,E,C)}function h(v,g,p,x,y){if(v.ids[g])return v.ids[g]-1;let _=(o[y+2]*256+o[y+3])*625e-7;return v.pos.push(34+p/80,_,x/80),(v.ids[g]=v.pos.length/3)-1}let f=new s.ShaderMaterial({uniforms:t,vertexShader:n+f3,fragmentShader:n+ao+qs+i.atmosphere.glsl+zc+xf+`uniform sampler2D gravelN,gravelMap; uniform float scanBlend;
`+S0+p3}),d=[],m=m3(s,e,t,n,r);for(let v of l.values()){let g=new s.BufferGeometry;g.setAttribute("position",new s.Float32BufferAttribute(v.pos,3)),g.setIndex(v.index),g.computeBoundingSphere(),g.boundingSphere.radius+=.012;let p=new s.Mesh(g,f);p.name="克罗萨 · 冰水主槽与浅汊",p.renderOrder=1,p.matrixAutoUpdate=!1,e.add(p),d.push(p)}return l.clear(),{update(v){m.update(v.position);for(let g of d){let p=g.geometry.boundingSphere;g.visible=!(t.inlay.value===1&&Math.abs(p.center.x-50)+p.radius<3.91&&Math.abs(p.center.z-13.692)+p.radius<3.57&&v.position.distanceTo(p.center)+p.radius<2.37)}},dispose(){m.dispose(),f.dispose();for(let v of d)e.remove(v),v.geometry.dispose()}}}function m3(s,e,t,n,i){let{data:r,width:o,height:a}=t.channel.value.image,c=globalThis.matchMedia?.("(pointer: coarse)").matches?21:31,l=new s.InstancedBufferGeometry,u=new s.IcosahedronGeometry(1,0),h=[],f=[],d=new Map,m=u.attributes.position.array;for(let T=0;T<m.length;T+=3){let E=m[T],C=m[T+1],S=m[T+2],A=E+","+C+","+S;d.has(A)||(d.set(A,h.length/3),h.push(E,C,S)),f.push(d.get(A))}u.dispose();let v=new s.InstancedBufferAttribute(new Float32Array(c*c*8),4);v.setUsage(s.DynamicDrawUsage);let g=new s.InstancedBufferAttribute(new Float32Array(c*c*8),4);g.setUsage(s.DynamicDrawUsage),l.setAttribute("uncut",g),l.setAttribute("position",new s.Float32BufferAttribute(h,3)),l.setIndex(f),l.setAttribute("stone",v);let p=new s.ShaderMaterial({uniforms:t,vertexShader:n+yf+`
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
  `}),x=new s.Mesh(l,p);x.frustumCulled=!1,x.visible=!1,x.name="克罗萨 · 滩洲砾石",e.add(x);let y,_;function b(T,E){let C=Math.round(80*(T-34)),S=Math.round(80*E);return C>=0&&C<o&&S>=0&&S<a?4*(C+o*S):-1}return{update(T){let E=T.x,C=T.z;if(E<34||E>64||C<0||C>18||t.inlay.value===1&&Math.abs(E-50)<4.34&&Math.abs(C-13.692)<3.83){x.visible=!1;return}let S=b(E,C);if(S<0||r[S]<32||Math.abs(T.y-(r[S+2]*256+r[S+3])/16e3)>.043){x.visible=!1;return}let A=Math.floor(E*500),R=Math.floor(C*500);if(y!==A||_!==R){y=A,_=R;let F=0;for(let k of[!0,!1]){let H=(k?.086:.019)/c,Z=Math.round(E/H)-c/2,ee=Math.round(C/H)-c/2;for(let ce=ee;ce<ee+c;ce++)for(let Y=Z;Y<Z+c;Y++){let B=Math.imul(Y,2146121005)^Math.imul(ce,2204935819);B=Math.imul(B^B>>>16,668265261),B^=B>>>15;let q=(Y+.062+.87*(B&255)/255)*H,J=(ce+.062+.87*(B>>>8&255)/255)*H,ae=b(q,J);if(ae<0||r[ae]<65)continue;let te=Math.floor(Math.fround(Math.fround(q)*80)),ne=Math.floor(Math.fround(Math.fround(J)*80));g.setXYZW(F,i(te,ne),i(te+1,ne),i(te,ne+1),i(te+1,ne+1));let ge=(B>>>16&255)/255,V=(B>>>24)/255,$=(k?.00104:-215e-6)*(.13+.84*ge**3);v.setXYZW(F++,q,J,$,V)}}l.instanceCount=F,v.needsUpdate=!0,g.needsUpdate=!0}x.visible=l.instanceCount>0},dispose(){e.remove(x),l.dispose(),p.dispose()}}}var g3=s=>Math.min(1,Math.max(0,s));function ai(s,e,t){let n=g3((t-s)/(e-s));return n*n*(3-2*n)}function Nn(s,e,t){return s+(e-s)*t}function T0(s,e,t){let n=t.image.data;function i(u,h,f,d){let m=u*64-.5,v=h*64-.5,g=f*64-.5,p=Math.floor(m),x=Math.floor(v),y=Math.floor(g),_=(p&63)*2,b=(p+1&63)*2,T=(x&63)*128,E=(x+1&63)*128,C=(y&63)*8192+d,S=(y+1&63)*8192+d,A=m-p,R=v-x;return Nn(Nn(Nn(n[C+T+_],n[C+T+b],A),Nn(n[C+E+_],n[C+E+b],A),R),Nn(Nn(n[S+T+_],n[S+T+b],A),Nn(n[S+E+_],n[S+E+b],A),R),g-y)/255-.5}let r=new Map,o=new Map,a=1921*4;function c(u,h){let f=u+8192*h;if(r.has(f))return r.get(f);let d=u/80,m=h/80,v=Math.min(1919.999999,Math.max(0,u*.25+240)),g=Math.min(1199.999999,Math.max(0,h*.25+240)),p=v-(v|0),x=g-(g|0),y=4*((v|0)+(g|0)*1921),_=C=>Nn(Nn(s[y+C],s[y+4+C],p),Nn(s[y+a+C],s[y+a+4+C],p),x),b=_(0)*.256+_(1)*.001-1.024;if(b>0){let C=_(2)/127.5-1,S=_(3)/127.5-1,A=i(d*.047,m*.047,b*.021,0),R=i(d*.047,m*.047,b*.021,1),F=d*.134+.024*A,k=m*.134+.024*R,H=i(F,k,b*.046,0),Z=i(F,k,b*.046,1),ee=i(d*.294+.013*H,m*.294+.013*Z,b*.12,1),ce=(.08*(Math.abs(H)-.16)+.048*Z+.029*A+.026*ee)*(C*C+S*S);b+=Math.min(.023,Math.max(-.023,ce))*ai(.005,.091,b)*Nn(1,.56,ai(1.65,2.12,b))*ai(.6,1,Math.max(Math.abs(d-50)/5.15,Math.abs(m-13.692)/4.75))}r.size>=16384&&(r.clear(),o.clear()),o.set(f,b);let T=4*(Math.min(2400,Math.max(0,u-2720))+2401*Math.min(1440,Math.max(0,h))),E=e[T]/255;if(E>.25){let C=(e[T+2]*256+e[T+3])/16e3;b=Nn(b,C+67e-5-58e-5*ai(.41,.71,E),ai(.25,.523,E))}return Math.abs(d-35)<.57&&Math.abs(m-17)<.57&&(b-=.0024*(1-ai(.13,.57,Math.hypot(d-35,m-17)))),r.set(f,b),b}function l(u,h,f){let d=u*80,m=h*80,v=Math.floor(d),g=Math.floor(m),p=d-v,x=m-g,y=c(v+1,g),_=c(v,g+1),b=p+x<1,T=b?c(v,g):c(v+1,g+1);if(f){f.x=80*(b?T-y:_-T),f.z=80*(b?T-_:y-T);let E=v-2720,C=4*(E+2401*g);f.stream=E>=0&&E<2400&&g>=0&&g<1440?Math.max(e[C+4],e[C+9604],e[b?C:C+9608])/255:0}return b?T*(1-p-x)+y*p+_*x:T*(p+x-1)+y*(1-x)+_*(1-p)}return l.upland=(u,h)=>(c(u,h),o.get(u+8192*h)),l}function C0(s,e,t,n){function i(){let d=[];for(let m=0;m<9;m++){let v=2.4*m+.5,g=.48*Math.sqrt(m/9),p=Math.cos(v),x=Math.sin(v),y=m<3?.046:.078,_=m<3?1.05-.07*m:.41+.34*Math.sin(m*.93)**2,b=(R,F)=>[p*g*(.4+.84*R*R)+x*F*y,_*R,x*g*(.4+.84*R*R)-p*F*y],T=b(0,-1),E=b(0,1),C=b(.61,-.57),S=b(.61,.57),A=b(1,0);d.push(...T,...E,...C,...C,...E,...S,...C,...S,...A)}return new s.Float32BufferAttribute(d,3)}let r=`
    attribute vec4 seed;
    attribute vec4 ground;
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
      #ifdef HERB
        q.xz=pair;
        float wave=sin(dot(seed.xz,vec2(131.,213.))+t*1.4);
        q.xz+=vec2(.23+.103*wave,.017+.119*sin(t*2.36+wave*3.+a*5.))*q.y*q.y;
        q.y-=.063+dot(q.xz,grad);
      #else
        // A fractured crown plane, and a broad base buried into the slope.
        q.xz=pair*vec2(1.09,.63+.37*a);
        q.y=min(.55+.19*cs+.16*q.x-.06*q.z,q.y);
        q.y=q.y*(.42+.42*a)-.125-dot(q.xz,grad)*.59;
        q*=1.+.114*sin(4.*q.x+q.y*3.7+q.z*4.+13.*a);
      #endif
      world=seed.xyz+q*(seed.w*f);
      v=vec4(a,position.y,grad);
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    }`,o=`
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
      #ifdef HERB
        vec3 col=mix(vec3(.122,.191,.074),vec3(.398,.415,.183),k);
        col=mix(col,vec3(.77,.624,.327),.52*smoothstep(.61,1.,v.y));
        col*=.44+.57*smoothstep(0.,.85,v.y);
        float diffuse=.23+.47*abs(dot(n,L))+.44*smoothstep(.21,.9,v.y);
      #else
        vec2 st=vec2(world.x+.43*world.y,world.z-.86*world.y)*203.;
        vec3 img=mix(texture2D(cliff,st*.383).rgb,texture2D(rockScan,st).rgb,scanBlend);
        float grit=texture2D(gravelMap,st*3.7).g;
        vec3 col=mix(vec3(.129,.147,.164),vec3(.328,.304,.27),k);
        col*=.30+1.16*img+.39*grit;
        float moss=smoothstep(.55,.93,n.y+.41*(grit-.51)+.2*k)*smoothstep(.012,.061,y)*(1.-smoothstep(.48,1.42,y));
        col=mix(col,col*vec3(1.04,1.32,.61),moss);
        float ice=smoothstep(1.96,2.81,y+.19*(k-.5))*smoothstep(.28,.81,n.y+.26*(img.r-.46));
        col=mix(col,vec3(.84,.886,.967)*(.82+.18*k),ice);
        col*=.72+.31*smoothstep(-.49,.42,v.y);
        col*=.53+.47*smoothstep(.00013,.00172,y);
        float diffuse=max(0.,dot(n,L));
      #endif
      col*=vec3(.481,.565,.69)+vec3(1.04,.846,.65)*sun*diffuse;
      gl_FragColor=vec4(mix(col,col*vec3(.18,.275,.43),dusk),1.);
    }`,a=new s.ShaderMaterial({uniforms:t,vertexShader:r,fragmentShader:o,side:s.DoubleSide,defines:{HERB:1}}),c=new s.ShaderMaterial({uniforms:t,vertexShader:r,fragmentShader:o}),l=i(),u=new s.IcosahedronGeometry(1,0);function h(d,m,v,g=!1){let p=new s.InstancedBufferAttribute(new Float32Array(m*m*4),4),x=new s.InstancedBufferAttribute(new Float32Array(m*m*4),4);p.setUsage(s.DynamicDrawUsage),x.setUsage(s.DynamicDrawUsage);let y=new s.InstancedBufferGeometry;y.setAttribute("position",g?l:u.attributes.position),y.setAttribute("seed",p),y.setAttribute("ground",x),y.instanceCount=0;let _=new s.Mesh(y,g?a:c);_.frustumCulled=!1,_.visible=!1,e.add(_);let b={},T=m*d*.365,E=Math.max(2,Math.floor(m*.152)),C=1/0,S=1/0;function A(R,F){if(F>T*3.5||F<-.002){_.visible=!1;return}let k=Math.round(R.x/(E*d))*E-m/2,H=Math.round(R.z/(E*d))*E-m/2;if(k!==C||H!==S){C=k,S=H;let Z=0;for(let ee=H;ee<H+m;ee++)for(let ce=k;ce<k+m;ce++){let Y=Math.imul(ce,1003724343)^Math.imul(ee,2772081209)^582497675;Y=Math.imul(Y^Y>>>16,2146121005),Y=Math.imul(Y^Y>>>15,2221713035),Y^=Y>>>16;let B=(ce+.087+.826*(Y&255)/255)*d,q=(ee+.073+.854*(Y>>>8&255)/255)*d,J=n(B,q,b);if(J<-48e-5||b.stream>.25||(B-17.41)**2+(q-20.934)**2<.085**2)continue;let ae=b.x*b.x+b.z*b.z;if(ae>4.84)continue;let te=(Y>>>16&255)/255,ne=(Y>>>24)/256,ge=.5+.25*Math.sin(B*379+q*129)+.25*Math.sin(B*768-q*605),V=ai(.003,.034,J)*(1-ai(.61,1.196,J+.21*ge))*(1-ai(.105,.56,ae))*(1-ai(.19,.48,b.stream));if(g){if(ne>V*(.38+.69*ge))continue}else if(ne>(.31+.61*ge)*(1-.79*V))continue;let $=v*(g?.41+.61*te+.45*ge:.123+.91*te*te);p.setXYZW(Z,B,J,q,$),x.setXYZW(Z,b.x,b.z,te,T*(.6+.4*te)),Z++}y.instanceCount=Z,p.needsUpdate=x.needsUpdate=!0}_.visible=y.instanceCount>0}return{move:A,dispose(){y.dispose()}}}let f=[h(.008,54,.00156),h(.00175,52,405e-6),h(36e-5,54,91e-6)];return{update(d,m){for(let v of f)v.move(d,m)},dispose(){for(let d of f)d.dispose();c.dispose(),a.dispose(),u.dispose()}}}var v3=s=>Math.max(0,Math.min(1,s)),_f=s=>{let e=v3(s);return e*e*(3-2*e)},Ei=s=>-2.42+.42*Math.sin(s*.73+1.2)+.34*Math.cos(s*.23);function Mf(s){let{sin:e,cos:t,abs:n}=Math;return(i,r)=>{let o=Math.hypot(i,r+10),a=o>25?s(i,r):0;if(o>=63)return a;let c=Math.max(0,n(i)-1.1),l=Math.max(0,c-8),u=Math.min(8,c)+l/(1+.055*l),h=.07*e(r*.94+i)+.036*t(r*2.78-i*1.56)+.019*e(i*4.4+r*3.68)+u*(.27+.09*t(r*.52))+.038*t(9*i+6*r)*e(2.2*r)+_f(l/12)*(.54*e(i*.41+r*.31)+.72*t(r*.22-i*.18)+.28*e(i*.78+r*.5))-(.78+.2*e(-r*.543))*Math.exp(-(((i-Ei(r))/.81)**2));return h+(a-h)*_f((o-25)/38)}}function bf(s){let e=887129,t=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296;for(let n=-20;n<=20;n++)for(let i=-20;i<=20;i++){let r=(i+t())*3.7,o=(n+t())*3.7-10;if(Math.hypot(r,o+10)>67||Math.abs(r)<16&&o>-43&&o<8||Math.abs(r-Ei(o))<1.45||Math.abs(r)<3.3&&o<14&&o>4||t()<.09+.045*Math.sin(r*.52+o*.087))continue;let a=7+13*t(),c=.17+.29*t(),l=t()*1.52-.76,u=Math.hypot(r,o+10)+7*Math.sin(.16*r+.19*o)+6*Math.cos(.32*r-.07*o);Math.sin(r*195.66+o*48.49)<-1+.97*_f((u-28)/37)||s(r,o,a,c,l)}}function x3(s){let e=Math.sin,t=Math.cos,n=421633;function i(){return n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296}function r(a){for(let c=0;c<a;c++)i()}r(201*401);for(let a=0;a<260;a++){let c=i()*32-16,l=i()*51-43,u=-2.42+.42*e(l*.73+1.2)+.34*t(l*.23);if(Math.abs(c)<3.22&&l>-19||Math.abs(c-u)<1.4)continue;let h=.14+.41*i(),f=7+12*i(),d=Math.abs(c)<5&&l>-22;s(c,l,f,h),r(2+(d?10:0)+(d?5:3)*(3+10*(d?22:8)))}s(-1.03,-4.15,12,.287),s(1.18,-6.86,12.7,.52);let o=n;n=3424865639;for(let a=0;a<11;a++){let c=1.3+i()*3.4,l=-16-i()*4,u=.079+i()*.13,h=4.2+4.8*i();s(c,l,h,u),r(1127)}n=1486226236;for(let a=0;a<168;a++){let c=i()*40-20,l=i()*24-46,u=.14+i()*.35,h=6+12*i();s(c,l,h,u),r(251)}n=o,bf(s);for(let a=-35;a<=35;a++)for(let c=-62;c<=62;c++){let l=(c+i())*5.5+3.71*t(.341*a-.526*c),u=(a+i())*5.5-14+3.68*e(.53*c+.351*a);if(Math.hypot(l,u+10)<67)continue;let h=.15*e(.027*l+.018*u)+.11*e(.091*l-.058*u)+.08*t(.039*l+.125*u),f=Math.hypot((l+24*t(.017*u))/306,(u+15*e(l*.036))/142)+h;f+i()*.42>.98||i()<.108+.33*h||s(l,u,(6.1+13.3*i())*(1-.31*f),.14+.25*i())}for(let a=0;a<287;a++){let c=(i()-.5)*3760,l=183-.24*c+118*e(.004*c+1.2)+(i()<.71?-1:1)*(255+610*i()**2),u=21+97*i(),h=5+7*i();for(let f=0;f<u*.96;f++){let d=2.4*f,m=u*Math.sqrt(i()),v=c+m*1.55*e(d),g=l+m*.57*t(d)-m*.49*e(d);Math.hypot(v/167,g/91)<1||i()<.23||s(v,g,h*(.57+.48*i()),.08+.18*i())}}}function y3(s){let e=document.createElement("canvas");e.width=e.height=192;let t=e.getContext("2d"),n=327179,i=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function r(a,c,l,u,h){let f=a+u*Math.cos(l),d=c+u*Math.sin(l);if(t.strokeStyle="#533f2f",t.lineWidth=.67+.66*h,t.beginPath(),t.moveTo(a,c),t.lineTo(f,d),t.stroke(),h){r(f,d,l+(i()-.5)*.36,u*.71,h-1);for(let m of[-1,1])r(a+.67*(f-a),c+.67*(d-c),l+m*(.59+i()*.42),u*.69,h-1)}else for(let m=0;m<9;m++){let v=i()*1.6,g=l+(i()-.5)*4.1;t.beginPath(),t.ellipse(a+v*(f-a),c+v*(d-c),6+4*i(),1.6+2.3*i(),g,0,2*Math.PI),t.fillStyle=["#bcb574","#e9e7a2","#99ac6b","#fbf8ba"][Math.floor(4*i())],t.fill()}}for(let a=-1;a<=1;a++)r(96,1,1.57+a*.51,57,3);let o=new s.CanvasTexture(e);return o.flipY=!1,o}function R0(s,e,t,n){let i=[],r=[],o={},c=new Uint8Array(1048576),[l,u,h]=ci.forest,f=Mf((T,E)=>(n(l+T*.001,h+E*.001)-u)*1e3);function d(T,E,C,S){let A=l+T*.001,R=h+E*.001,F=Math.hypot(T,E+10)<=67,k=F?u+f(T,E)*.001:n(A,R,o);if(!F&&(o.stream>.13||o.x**2+o.z**2>.49||k<.059||k>.39))return;let H=Math.sin(T*10+E*4.63)*617.172;H-=Math.floor(H),i.push(A,k,R,C*.001);let Z=Math.min(1,Math.max(0,(Math.hypot(T,E)-18)/24)),ee=(2.21+Z*.84)/C+.082*H+.029*Z;r.push(H,S/C,Math.min(.337,ee),F?1:0);let ce=1024*.5+T*.225,Y=1024*.5+E*.225,B=.84+C*.054;for(let q=Math.max(0,Math.floor(Y-B));q<Math.min(1024,Y+B);q++)for(let J=Math.max(0,Math.floor(ce-B));J<Math.min(1024,ce+B);J++){let ae=Math.max(0,1-((J-ce)**2+(q-Y)**2)/(B*B));c[J+q*1024]=Math.min(255,c[J+q*1024]+Math.round(ae*254))}}x3(d);let m=new s.DataTexture(c,1024,1024,s.RedFormat);m.generateMipmaps=!0,m.magFilter=s.LinearFilter,m.minFilter=s.LinearMipmapLinearFilter,m.needsUpdate=!0,t.thicket={value:m};let v=y3(s),g=[],p=[],x=[];for(let T=0;T<=2;T++)for(let E=0;E<=5;E++){let C=E*1.256637,S=g.length/3;g.push((1.21-.51*T)*Math.cos(C),.476*T-.048,(1.21-.51*T)*Math.sin(C)),p.push(-1,0),T&&E&&x.push(S-7,S-1,S,S-7,S,S-6)}for(let T=0;T<19;T++){let E=T*2.4,C=g.length/3,S=Math.cos(E),A=Math.sin(E),R=T/19,F=.346+.516*R,k=(1.19-.69*R*R)*(1+.158*Math.cos(T*17.4));for(let H=0;H<=2;H++)for(let Z of[-1,1]){let ee=H*.5,ce=Z*(.21+.49*Math.sin(ee*2.46)),Y=k*(ee+.04);if(g.push(S*Y-A*ce,F+.234*ee+.052*Math.sin(T*13+ee*4.4)+(.074+.064*Math.sin(T*15.3))*ce,A*Y+S*ce),p.push(.5+.5*Z,ee),H&&Z===1){let B=C+2*H;x.push(B-2,B,B+1,B-2,B+1,B-1)}}}let y=new s.InstancedBufferGeometry;y.setAttribute("position",new s.Float32BufferAttribute(g,3)),y.setAttribute("uv",new s.Float32BufferAttribute(p,2)),y.setAttribute("site",new s.InstancedBufferAttribute(new Float32Array(i),4)),y.setAttribute("shape",new s.InstancedBufferAttribute(new Float32Array(r),4)),y.setIndex(x),y.instanceCount=i.length/4;let _=new s.ShaderMaterial({side:s.DoubleSide,uniforms:{...t,leaves:{value:v},standOrigin:{value:new s.Vector3(l,u,h)}},vertexShader:`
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
    }`}),b=new s.Mesh(y,_);return b.frustumCulled=!1,e.add(b),{update(T){let E=Math.hypot(T.x-l,T.y-u,T.z-h+.01);b.visible=E<6.25},dispose(){y.dispose(),_.dispose(),v.dispose(),m.dispose()}}}function P0(s,e,t){let{heights:n,cliff:i,moss:r,shade:o,noise:a,river:c}=t,l=1921,u=1201,h=new s.Group;h.name="群峰 · 冰川谷地与陆架",e.add(h);let f=pe=>Math.min(1,Math.max(0,pe));function d(pe,Me,P){let w=new s.DataTexture(pe,Me,P,s.RGBAFormat);return w.magFilter=w.minFilter=s.LinearFilter,w.needsUpdate=!0,w}let m=new Uint8Array(l*u*4);for(let pe=0,Me=0;pe<u;pe++)for(let P=0;P<l;P++,Me++){let w=0,L=0;for(let G=1;G<=3;G++){let he=G===1?.69:G===2?.23:.08;w+=he*(n[Me-Math.min(P,G)]-n[Me+Math.min(l-P-1,G)])/(100*G),L+=he*(n[Me-l*Math.min(pe,G)]-n[Me+l*Math.min(u-pe-1,G)])/(100*G)}let z=127/Math.sqrt(1+w*w+L*L),j=n[Me]+1024;m[4*Me]=j>>>8,m[4*Me+1]=j&255,m[4*Me+2]=Math.round(128+z*w),m[4*Me+3]=Math.round(128+z*L)}let v=2401,g=1441,p=new Uint8Array(v*g*4);for(let pe=0;pe<c.length-1;pe++){let[Me,P,w,L]=c[pe],[z,j,G,he]=c[pe+1],oe=z-Me,me=j-P,we=1/Math.max(1e-9,oe*oe+me*me),ie=Math.max(L,he)*.0027+.06,Se=Math.max(0,Math.floor((Math.min(Me,z)-ie-34)*80)),Be=Math.min(v-1,Math.ceil((Math.max(Me,z)+ie-34)*80)),Le=Math.max(0,Math.floor((Math.min(P,j)-ie)*80)),Ie=Math.min(g-1,Math.ceil((Math.max(P,j)+ie)*80));for(let We=Le;We<=Ie;We++)for(let O=Se;O<=Be;O++){let Ce=O/80+34-Me,Ne=We/80-P,Ve=f((Ce*oe+Ne*me)*we),se=Math.sqrt((Ce-Ve*oe)**2+(Ne-Ve*me)**2)*1e3/Math.max(23,L+(he-L)*Ve),Ye=Math.round(255*f(1-se/2.75)),et=4*(We*v+O);if(Ye<=p[et])continue;let gt=Math.round((w+(G-w)*Ve)*16);p[et]=Ye,p[et+1]=Ce*me-Ne*oe>0?255:0,p[et+2]=gt>>>8,p[et+3]=gt&255}}let x=d(m,l,u),y=d(p,v,g),_=T0(m,p,a);function b(){let pe=new Float32Array(262144),Me=new Uint8Array(pe.length*4),P=17639,w=Float32Array.from({length:65536},()=>(P=Math.imul(P,1664525)+1013904223>>>0,P/4294967296-.5)),L=(oe,me)=>(oe&511)+(me&511)*512,z=(oe,me)=>w[oe*181+me*197&65535],j=(oe,me,we,ie)=>{let Se=oe*we,Be=me*ie,Le=Math.floor(Se),Ie=Math.floor(Be),We=Se-Le,O=Be-Ie,Ce=(Le+we)%we,Ne=(Ie+ie)%ie,Ve=(Ce+1)%we,De=(Ne+1)%ie;return(z(Ce,Ne)*(1-We)+z(Ve,Ne)*We)*(1-O)+(z(Ce,De)*(1-We)+z(Ve,De)*We)*O};for(let oe=0;oe<512;oe++)for(let me=0;me<512;me++){let we=me/512,ie=oe/512,Se=L(me,oe),Be=j(we,ie,41,24)*.021+j(we,ie,146,125)*.006,Le=we+.034*j(we,ie,6,7)+Be,Ie=ie+.061*j(we,ie,9,8)+Be*.6,We=Math.abs(j(Le,Ie,53,17)+.24*j(Le,Ie,91,29));pe[Se]=.81*j(Le,Ie,16,52)+.39*j(Le,Ie,47,89)+.29*j(Le,Ie,12,191)+.21*j(Le,Ie,143,273)+.58*j(Le,Ie,68,13)+.28*j(Le,Ie,134,33)+.34*Math.min(1,13*We)+.11*w[Se&65535]-.26}let G=oe=>Math.round(255*f(.5+.5*oe/(.86+Math.abs(oe))));for(let oe=0;oe<512;oe++)for(let me=0;me<512;me++){let we=L(me,oe),ie=0,Se=0,Be=0;for(let Le=1;Le<=8;Le*=2){let Ie=pe[L(me-Le,oe)],We=pe[L(me,oe-Le)],O=pe[L(me+Le,oe)],Ce=pe[L(me,oe+Le)];ie+=(Ie-O)/Le,Se+=(We-Ce)/Le,Be+=(pe[we]-.25*(Ie+O+We+Ce))/Math.sqrt(Le)}Me[4*we]=G(ie*3.8),Me[4*we+1]=G(Se*3.8),Me[4*we+2]=G(Be*5.1),Me[4*we+3]=G(pe[we]*3.15+Se)}let he=d(Me,512,512);return he.wrapS=he.wrapT=s.RepeatWrapping,he.minFilter=s.LinearMipmapLinearFilter,he.generateMipmaps=!0,he.needsUpdate=!0,he}let T=b();for(let pe of[i,r])pe.wrapS=pe.wrapT=s.RepeatWrapping,pe.minFilter=s.LinearMipmapLinearFilter,pe.generateMipmaps=!0,pe.anisotropy=2,pe.needsUpdate=!0;let E=Object.fromEntries(Object.entries({inlay:0,catchment:o,coverReady:0,cliffN:T,heathN:T,gravelN:T,gravelMap:r,rockScan:i,turfScan:r,scanBlend:0,dem:x,channel:y,shade:o,cliff:i,moss:r,veins:T,noise:a,reflected:null,reflection:0,apron:new s.Vector3,mirrorVP:new s.Matrix4,t:0,dusk:0,L:t.atmosphere.sun}).map(([pe,Me])=>[pe,{value:Me}])),C=[],S=t.files?.iceAssets,A=!1,R=1/0,F=!1,k=1/0,H=null;t.files?.coverField&&new s.TextureLoader().loadAsync(t.files.coverField).then(pe=>{if(F){pe.dispose();return}H=pe,E.catchment.value=pe,k=performance.now()}).catch(()=>{});function Z(){if(A=!0,!S||globalThis.navigator?.connection?.saveData)return;let pe=new s.TextureLoader,Me={rockScan:"cliff",turfScan:"moss",gravelMap:"grit",cliffN:"cliffNormal",heathN:"mossNormal",gravelN:"gritNormal"};Promise.all(Object.entries(Me).map(async([P,w])=>{let L=S[w+".webp"];if(!L)throw Error("missing map "+w);let z=await pe.loadAsync(L);if(F){z.dispose();return}z.wrapS=z.wrapT=s.RepeatWrapping,z.anisotropy=4,z.minFilter=s.LinearMipmapLinearFilter,z.needsUpdate=!0,C.push(z),E[P].value=z})).then(()=>{R=performance.now()}).catch(()=>{})}let ee=`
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
  `,ce=ee+yf+`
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
    }`,Y=ee+qs+ao+t.atmosphere.glsl+zc+`
    float offsetAt(vec2 x){vec2 v=riverAt(x).rg;return (1.-v.r)*(2.*v.g-1.);}
    varying float blocked;
    uniform sampler2D rockScan,turfScan,cliffN,heathN,gravelMap,gravelN;
    uniform sampler2D thicket;
    uniform float scanBlend;
    ${p0}
    ${A0}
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
      float heath=lum(texture2D(moss,(x+skew)*2.36).rgb);
      float grit=lum(texture2D(moss,mat2(.78,.626,-.626,.78)*(x+.36*skew)*11.).rgb);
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
    }`,B=w0(s,ee,E,t),{seaVertex:q,seaShader:J}=B,ae=E0(s,h,E,ee,t,_.upland),te=g0(s,h,E,_,t.atmosphere),ne=C0(s,h,E,_),ge=R0(s,h,E,_,t.atmosphere),V=new s.ShaderMaterial({uniforms:E,vertexShader:ce,fragmentShader:Y}),$=new s.ShaderMaterial({uniforms:E,vertexShader:q,fragmentShader:J}),ve=2.4,Pe=[],Ue=new Map,He=new Map,ke=[96,48,24,12,6,192],I=ke.map(pe=>{let Me=new s.PlaneGeometry(ve,ve,pe,pe);return Me.rotateX(-Math.PI/2),Me.boundingSphere=new s.Sphere(new s.Vector3(0,2,0),3.45),Me});function le(pe){let Me=pe.level,P=ke[Me],w=pe.address,L=Se=>Math.max(1,P/ke[Ue.get(w+Se)?.level??Me]),z=L(-1),j=L(1),G=L(-64),he=L(64);if(z+j+G+he===4)return I[Me];let oe=(((P*32+z)*32+j)*32+G)*32+he;if(He.has(oe))return He.get(oe);let me=I[Me],we=new s.BufferGeometry;we.setAttribute("position",me.attributes.position),we.boundingSphere=me.boundingSphere;let ie=me.index.clone();for(let Se=0;Se<ie.count;Se++){let Be=ie.array[Se],Le=Math.floor(Be/(P+1)),Ie=Be-Le*(P+1);Le?Le===P?ie.array[Se]=Le*(P+1)+Math.round(Ie/he)*he:Ie?Ie===P&&(ie.array[Se]=Math.round(Le/j)*j*(P+1)+P):ie.array[Se]=Math.round(Le/z)*z*(P+1):ie.array[Se]=Math.round(Ie/G)*G}return we.setIndex(ie),He.set(oe,we),we}for(let pe=-7;pe<25;pe++)for(let Me=-7;Me<47;Me++){let P=(Me+.5)*ve-12,w=(pe+.5)*ve-12;if(pe>11&&Me>=0&&Me<40){let z=-1;for(let j=48*pe;j<=48*(pe+1)&&z<=0;j++)for(let G=48*Me;G<=48*(Me+1);G++)z=Math.max(z,n[j*l+G]);if(z<=0)continue}let L=new s.Mesh(I[4],V);L.position.set(P,0,w),L.updateMatrix(),L.matrixAutoUpdate=!1,L.address=Me+64*pe,Ue.set(L.address,L),Pe.push(L),h.add(L)}let de=new s.PlaneGeometry(2,2,232,232);de.rotateX(-Math.PI*.5);let fe=new s.Mesh(de,$);fe.frustumCulled=!1,fe.renderOrder=1,h.add(fe);let re=null,_e,Ae;function Te(){let pe=new Map,Me=new s.Object3D,P=97311,w=()=>(P=Math.imul(P,1664525)+1013904223>>>0)/4294967296;for(let L=480;L<861;L++)for(let z=340;z<1010;z++){let j=L*l+z,G=n[j];for(let he=0;he<2;he++){let oe=n[j+(he?l:1)];if(oe>0==G>0||G===oe)continue;let me=G/(G-oe),we=(z+(he?0:me))*.05-12,ie=(L+(he?me:0))*.05-12;if(w()<.51+.17*Math.sin(we*8+ie*4)||Math.hypot(we-17.41,ie-20.934)<.085)continue;let Se=Math.floor(we/ve)+64*Math.floor(ie/ve);pe.has(Se)||pe.set(Se,[]);let Be=pe.get(Se),Le=.0022+.013*w()**2,Ie=3+Math.floor(w()*5);for(let We=0;We<Ie;We++){let O=We?Le*(.13+.54*w()**2):Le,Ce=We?(w()-.5)*.043:0,Ne=We?(w()-.5)*.041:0;Me.position.set(we+Ce,-O*(.18+.27*w()),ie+Ne),Me.scale.set(O*(.84+.72*w()),O*(.76+.68*w()),O*(.67+.32*w())),Me.rotation.set(.41*(w()-.5),w()*6.28,.73*(w()-.5)),Me.updateMatrix(),Be.push(Me.matrix.clone())}}}_e=new s.IcosahedronGeometry(1,1),Ae=new s.ShaderMaterial({uniforms:E,vertexShader:ee+`
      void main(){
        vec3 a=position;
        float phase=instanceMatrix[3].x*137.+instanceMatrix[3].z*173.;
        a*=.96+.139*sin(dot(a,vec3(4.7,2.1,5.2))+phase);
        a.y=min(a.y,.68+.16*a.x-.18*a.z+.12*sin(phase));
        p=(instanceMatrix*vec4(a,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:ee+`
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
      }`}),re=[];for(let L of pe.values()){let z=new s.InstancedMesh(_e,Ae,L.length);L.forEach((j,G)=>z.setMatrixAt(G,j)),z.computeBoundingSphere(),h.add(z),re.push(z)}}return{coast:E,surface:_,update(pe,Me,P=0,w=9,L){E.t.value=pe,E.dusk.value=P;let z=Me.position,j=z.y-_(z.x,z.z),G=E.inlay.value===1&&Math.abs(z.x-50)<3.97&&Math.abs(z.z-13.692)<3.62;if(ne.update(z,G?10:j),te.update(Me,pe),ge.update(z),ae.update(Me),E.coverReady.value=f((performance.now()-k)*.001),!A&&(z.z>2.7&&z.y<3.9||j<.29)&&Z(),E.scanBlend.value=f((performance.now()-R)*.0011),!re&&z.y<.76&&z.z>10&&Math.hypot(z.x-24,z.z-35.5)>1.78&&Te(),re)for(let he of re)he.visible=he.boundingSphere.distanceToPoint(z)<4.2;for(let he of Pe){let oe=Math.max(0,Math.abs(z.x-he.position.x)-ve*.5),me=Math.max(0,Math.abs(z.z-he.position.z)-ve*.5),we=Math.sqrt(oe*oe+me*me);he.visible=we<87;let ie=Math.abs(he.position.z)<11.4?17.1:6.4;he.level=we<1.14&&(z.y<1.8||j<.32)?5:we<3.8?0:we<2*ie?1:we<4*ie?2:we<8*ie?3:4}for(let he of Pe)he.visible&&(he.geometry=le(he));B.prepare(L,e,fe,Me,pe,w)},dispose(){F=!0;for(let pe of C)pe.dispose();if(re){for(let pe of re)pe.dispose();_e.dispose(),Ae.dispose()}B.dispose(),ae.dispose(),te.dispose(),H?.dispose(),ne.dispose(),ge.dispose(),e.remove(h);for(let pe of[...He.values(),...I,de,V,$,x,y,T])pe.dispose()}}}function I0(s,e,t,n,i){let r=new s.Vector3(17.41,.00425,20.934),o=r.clone().add(new s.Vector3(0,.0042,0)),a=null,c=null,l=!1,u=!1;async function h(){return c||(l=!1,c=Promise.all([import(n.files.refuge),n.get("surfaces")]).then(([d,m])=>d.default(s)(e,t,r,m,i,n.files.originals)).then(d=>{a=d}).catch(d=>{throw c=null,l=!0,d})),c}function f(d,m,v,g){let p=m.position.distanceTo(o);p<8.5&&!c&&!l&&h().catch(x=>console.warn("01B",x)),u=a&&p<6.15,i.reflection.value=0,u&&a.prepare(m,d,v,g)}return{center:o,prepare:h,update:f,get active(){return u},draw(d,m,v,g){u&&a(d,m,v,g)}}}var L0=`uniform sampler2D reliefLight, history;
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
`;function D0(s,e,t,n,i,r){let o=new s.WebGLRenderTarget(4,4,{depthTexture:new s.DepthTexture(4,4,s.UnsignedIntType)}),a={...r.uniforms},c=new s.WebGLRenderTarget(4,4,{depthBuffer:!1}),l=c.clone(),u=-5,h=0,f=new s.PlaneGeometry(2,2),d=new s.OrthographicCamera(-1,1,1,-1,0,1),m={eye:n.position,tm:0,orient:n.matrixWorld,lens:new s.Vector2,nearFar:new s.Vector2,sun:r.sun,volume:i,picture:o.texture,depthTex:o.depthTexture,mist:c.texture,oldView:new s.Matrix4,pixel:new s.Vector2,history:l.texture,phase:0,delta:0,level:1,dusk:0,noon:0};for(let T in m)a[T]={value:m[T]};let v=T=>new s.Mesh(f,new s.ShaderMaterial({depthTest:!1,depthWrite:!1,uniforms:a,vertexShader:"varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 `+T})),g=v(L0),p=v(`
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
   if(texture2D(depthTex,uv0).x>=1.)c+=rock.rgb; // additive particles beyond the coastline, over the sky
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
       float width=1.-smoothstep(1.15,4.2,abs(m.z-13.72+.45*sin(m.x*1.3)));
       float weight=width*smoothstep(36.,46.,m.x)*(1.-smoothstep(55.,61.,m.x));
       float dy=m.y-(.407+.013*(m.x-50.));
       if(weight<.001||abs(dy)>.42)continue;
       vec2 flow=N(m*vec3(.019,.035,.024)+vec3(tm*.00085,0.,tm*.00027));
       vec2 puff=N(m*.079+vec3(flow.x,0.,flow.y)*.048+vec3(tm*.002,0.,0.));
       float bank=1.-smoothstep(.012,.193,abs(dy+.16*flow.y+.07*puff.x));
       mass+=weight*bank*smoothstep(.24,.9,.47+.65*flow.x+puff.y)*stepKm;
     }
     c=mix(c,hz,1.-exp(-mass*.26));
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
 }`),x=new s.Vector2,y=new s.Vector3,_=new s.Quaternion,b=-24;return function(E,C,S,A,R){let F=(S-6)*Math.PI/12;a.noon.value=Math.max(0,Math.sin(F))**2,e.getDrawingBufferSize(x);let k=x.x,H=x.y,Z=A?.active&&n.position.distanceTo(A.center)<.18?Math.min(4,e.capabilities.maxSamples):0;if(Z!==o.samples&&(o.dispose(),o.samples=Z),k!==o.width||H!==o.height){o.setSize(k,H);let te=Math.min(.87,Math.sqrt(74e4/(k*H)));c.setSize(Math.ceil(k*te),Math.ceil(H*te)),l.setSize(c.width,c.height),a.pixel.value.set(1/c.width,1/c.height),u=-5}let ee=E-u;u=E,n.updateProjectionMatrix(),n.updateMatrixWorld();let ce=Math.tan(n.fov*Math.PI/360);a.lens.value.set(n.aspect*ce,ce),a.nearFar.value.set(n.near,n.far);let Y=y.distanceToSquared(n.position)>.08||Math.abs(_.dot(n.quaternion))<.99||Math.abs(S-b)>.12;y.copy(n.position),_.copy(n.quaternion),b=S,a.dusk.value=C,a.tm.value=E,a.delta.value=Y?0:ee,a.phase.value=++h*.618033989%1,a.history.value=l.texture,a.level.value=k<960?1.7:1.22,e.setRenderTarget(o),e.setClearColor(0,0),e.render(t,n),A?.draw(n,E,C,S),R&&R(n),e.setRenderTarget(c);let B=n.matrixWorld.elements,q=n.aspect*ce,J=-B[9]+Math.abs(B[1])*q+Math.abs(B[5])*ce,ae=-B[10]-Math.abs(B[2])*q-Math.abs(B[6])*ce;n.position.y<1.383&&J<=0||n.position.z>=28&&ae>=0?e.clear():e.render(g,d),a.mist.value=c.texture,a.oldView.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),e.setRenderTarget(null),e.render(p,d),[c,l]=[l,c]}}var Ti=(s,e,t)=>Math.min(t,Math.max(e,s));function N0(s,e,t){let n=(...B)=>new s.Vector3(...B),i=new s.Scene,r=new s.PerspectiveCamera(52,1,.003,135),o=(B,q)=>{let J=Ti((B+12)*20,0,1919.999),ae=Ti((q+12)*20,0,1199.999),te=J|0,ne=ae|0,ge=te+ne*1921,V=J-te,$=ae-ne,ve=t.heights;return .001*((ve[ge]*(1-V)+ve[ge+1]*V)*(1-$)+(ve[ge+1921]*(1-V)+ve[ge+1922]*V)*$)},a=P0(s,i,{...t,river:Ri.river}),c=I0(s,e,i,t,a.coast),l=c.center,u=D0(s,e,i,r,t.noise,t.atmosphere),h=[[-5.9,4.63,.1],[2.3,4.02,-.16],[9,4.55,.85],[15,3.94,-.63],[22.5,4.92,.2],[27.9,4.29,-.53],[34,4.64,.35],[40.95,4.1,-.63],[47.2,4.85,.15],[54.3,4.05,-.84],[59,4.58,.2],[61.6,3.72,2.4],[61.7,2.72,4.83],[60.81,1.87,7.8],[60.1,1.39,9.73],[58.9,1.05,11.23],[56,.763,13.57],[53.5,.56,13.8],[51.9,.44,13.93],[50,.345,13.72],[48.6,.32,14.15],[46.9,.356,14.23],[44.6,.411,13.18],[43,.54,12.66],[41.1,.523,12.9],[39.5,.392,14.22],[37.7,.331,14.89],[35,.251,17],...Ri.fjord.slice(1).map(([B,q],J)=>[B,[.19,.132,.152,.115,.124,.134,.128,.087,.047,.03,.022,.012][J],q])],f=d0(s,i,f0,t.atmosphere);function d(B){let J=new s.CatmullRomCurve3(B.map(ae=>n(...ae)),!1,"catmullrom",.39).getPoints(40*(B.length-1));for(let ae=0;ae<J.length;ae++){let te=J[ae],ne=o(te.x,te.z);for(let ge of[-.075,.075])ne=Math.max(ne,o(te.x+ge,te.z),o(te.x,te.z+ge));te.y=Math.max(te.y,ne+(ne>0?.076:.009))}for(let ae of[1,-1])for(let te=ae>0?1:J.length-2;te>=0&&te<J.length;te+=ae){let ne=J[te],ge=J[te-ae];ne.y=Math.max(ne.y,ge.y-.42*Math.hypot(ne.x-ge.x,ne.z-ge.z))}for(let ae=0;ae<14;ae++)for(let te=1;te<J.length-1;te++)J[te].y=Math.max(J[te].y,.25*J[te-1].y+.5*J[te].y+.25*J[te+1].y);return ae=>{let te=Ti(ae*40,0,J.length-1.00001);return J[te|0].clone().lerp(J[(te|0)+1],te%1)}}let m={flight:d(h)},v=h.length-1,g=.118,p=new s.CatmullRomCurve3([n(-10.7,4.087,12.18),n(-10.1,4.068,11.59),n(-8.9,4.06,10.34),n(-7.17,4.09,8.53),n(-5.22,4.14,6.21),n(-3.59,4.43,3.64),n(-2.13,4.81,1.26),n(-.22,4.67,.02),n(2.3,4.02,-.16),n(5.07,4.03,.03)],!1,"catmullrom",.46),x=B=>g+(B-1)*(1-g)/(v-1),y="flight",_=!1,b="",T=!1,E=(B,q,J)=>l.clone().add(n(.001*B,.001*(q-4.2),.001*J)),C=[];for(let B=0;B<=64;B++){let q=B/64,J=q*q*(3-2*q),ae=Math.PI*(.5+1.5*q);C.push([16.263-2.65+2.65*Math.sin(ae)+.825*(1-J)+1.439*J,1.66+5.579*q,7.778+3.889*J-2.65*Math.cos(ae)])}let S=new s.CatmullRomCurve3([[20.48,1.65,7.9],[18.55,1.65,7.78],...C,[15.86,7.24,10.12],[15.7,7.24,8.04],[14.76,7.24,6.41],[11.7,7.24,5.65],[6.69,7.24,5.5],[2.87,7.24,5.52],[.9,7.24,5],[.04,7.24,3.74],[0,7.24,2.45],[0,7.24,.42],[-.18,7.24,-.85]].map(B=>E(...B)));S.arcLengthDivisions=960;let A=new s.CatmullRomCurve3([[.11,2.32,22],[.08,2.09,17],[0,1.84,11],[0,1.82,8],[0,2.12,6.4],[0,2.38,2.14]].map(B=>E(...B))),R=(B,q)=>Math.max(B,Math.min(116,Math.atan(Math.tan(q*Math.PI/360)/r.aspect)*360/Math.PI));function F(B){let q=B*(2-B);if(T){let J=B<.85?B*.98:.833+.147*((B-.85)/.15-.5*((B-.85)/.15)**2);r.position.copy(S.getPointAt(J));let ae=S.getPointAt(Math.min(1,J+.068));ae.y=r.position.y+(ae.y-r.position.y)*.42-36e-5;let te=s.MathUtils.smoothstep(J,.79,.913);ae.lerp(E(.58,6.82,-4.64),te),r.lookAt(ae),r.fov=R(69,87),b=J<.49?"01B · 西南旋梯":J<.79?"01B · 二层露台":"01B · 海景会客厅"}else if(_){let J=B+B*B-B*B*B;r.position.copy(A.getPointAt(J)),r.lookAt(E(0,2.4+.72*J,-7.28)),r.fov=R(60-14*J,60+14*J),b="01B · 讲席"}else{let J=1.707-1.16*B;r.position.copy(E((56-15*B)*Math.sin(J),10.6-6.23*q,(56-15*B)*Math.cos(J))),r.lookAt(E(0,3.95,3+4*q)),r.fov=R(45+5*B,76),b="数学庇护所 · 报告厅"}}function k(B){return y=B,_=T=!1,0}function H(B,q){let J=Ti((10.5-B)/2,0,1),ae=J*J*(3-2*J),te=Ti(Math.floor(B),0,10),ne=.5-.5*Math.cos((B-te)*Math.PI),ge=Ri.summits[te][1]*(1-ne)+Ri.summits[te+1][1]*ne;return q.z+=(ge*.49-q.z)*ae,q.y+=(3.1-q.y)*ae,q}function Z(B,q){if(r.aspect=q,r.fov=r.aspect<1?67:52,y==="blue"){let ne=-1.08+B*2.38,V=.49*(1-B*B*(3-2*B))+.026;r.position.set(24+Math.sin(ne)*V,.54-.29*Math.sin(B*Math.PI)+.028*B,35.5+Math.cos(ne)*V),r.lookAt(24,0,35.5),b="蓝洞 · 外海";return}if(y==="hall"){F(B);return}if(/^p\d/.test(y)){let ne=+y.slice(1),[ge,V,$]=Ri.summits[ne],ve=B*1.34-1.1;r.position.set(ge+5.25*Math.sin(ve),$*.001+.6-.69*B,V+Math.sign(-V)*5.25*Math.cos(ve)),r.lookAt(ge,$*.001-.74,V),b=window.RINGS[ne].name;return}let J=m.flight;r.fov=r.aspect<1?67:47+5*Ti(B/g,0,1);let ae=Math.max(0,1+(B-g)*(v-1)/(1-g));if(B<g){let ne=B/g;r.position.copy(p.getPoint(ne*8/9));let ge=Ti((ne-.595)/.405,0,1),V=ge*ge*(3-2*ge),$=n(0,3.753-.42*ne,2.36),ve=H(ae,m.flight(ae+1.12));r.lookAt($.lerp(ve,V)),r.rotateZ(V*.029*Math.sin(ae*1.65)),b="十二峰 · "+window.RINGS[ne<.96?0:1].name;return}r.position.copy(J(ae));let te=J(ae+1.12);H(ae,te),r.lookAt(te),r.rotateZ(.029*Math.sin(ae*1.65)),b="十二峰"}function ee(B,q,J){return y=J,Z(q,B.aspect),B.position.copy(r.position),B.quaternion.copy(r.quaternion),B.fov=r.fov,b}function ce(B){return Math.max(a.surface(B.x,B.z),f.floor(B),0)}function Y(B,q,J,ae){r.position.copy(q.position),r.quaternion.copy(q.quaternion),r.aspect=q.aspect,r.fov=q.fov;let te=r.position.distanceTo(l)<.35;r.near=te?9e-5:Ti((r.position.y-ce(r.position))*.032,9e-5,.004),ae&&(r.near=Math.min(r.near,ae.near)),r.far=te?46:135,t.atmosphere.place(r.position),f.update(B,r,e);let ne=J.hour,ge=Ti((.12-Math.sin((ne-6)*Math.PI/12))/.36,0,1);a.update(B,r,ge,ne,e),c.update(B,r,ge,ne),u(B,ge,ne,c,ae)}return{scene:i,coast:a.coast,prepareHall:c.prepare,draw:Y,select:k,cam:r,ground:o,surface:ce,survey:ee,center:l,ascent:f.sample,overflight:B=>x(9.55)*B,get inside(){return _},get upper(){return T},toggle(B=!1){B?(T=!T,_=!1):(_=!_,T=!1)}}}function wf(s){let e=performance.now()+5;async function t(){performance.now()<e||(globalThis.scheduler?.yield?await globalThis.scheduler.yield():await new Promise(r=>setTimeout(r,0)),e=performance.now()+5)}async function n(r){let o=r.attributes.position.array,a=r.index.array,c=new Float32Array(o.length);for(let h=0;h<a.length;h+=3){(h&32767)===0&&await t();let f=a[h]*3,d=a[h+1]*3,m=a[h+2]*3,v=o[d]-o[f],g=o[d+1]-o[f+1],p=o[d+2]-o[f+2],x=o[m]-o[f],y=o[m+1]-o[f+1],_=o[m+2]-o[f+2],b=g*_-p*y,T=p*x-v*_,E=v*y-g*x;c[f]+=b,c[f+1]+=T,c[f+2]+=E,c[d]+=b,c[d+1]+=T,c[d+2]+=E,c[m]+=b,c[m+1]+=T,c[m+2]+=E}let l=new s.Box3,u=new s.Vector3;for(let h=0;h<c.length;h+=3){(h&32767)===0&&await t();let f=c[h],d=c[h+1],m=c[h+2],v=1/(Math.sqrt(f*f+d*d+m*m)||1);c[h]=f*v,c[h+1]=d*v,c[h+2]=m*v,l.expandByPoint(u.fromArray(o,h))}r.setAttribute("normal",new s.BufferAttribute(c,3)),r.boundingBox=l,r.boundingSphere=l.getBoundingSphere(new s.Sphere)}async function i(r,o,a,c){await t();let l=new s.WebGLRenderTarget(4,4);function u(f){let d=r.getRenderTarget();try{return r.setRenderTarget(l),f()}finally{r.setRenderTarget(d)}}let h=u(()=>r.compileAsync?.(o,a));try{for(let d of c)await t(),r.initTexture?.(d);await h;let f=[];o.traverse(d=>{d.geometry&&d.material&&f.push(d)});for(let d of f){await t();let m=d.frustumCulled,v=d.geometry,{start:g,count:p}=v.drawRange;try{d.frustumCulled=!1,v.setDrawRange(0,3),u(()=>r.render(d,a))}finally{d.frustumCulled=m,v.setDrawRange(g,p)}}}finally{l.dispose()}}return{pause:t,normals:n,prepare:i}}async function U0(s,e,t,n){let{pause:i,normals:r,prepare:o}=wf(s),a=matchMedia("(pointer:coarse)").matches,c=new s.Scene,l=new s.PerspectiveCamera(53,2,.018,580),u=new s.Vector2,h=(...D)=>new s.Vector3(...D),f=Math.PI,d=2*f,m=Math.sin,v=Math.cos,g=421633,p=()=>(g=Math.imul(1664525,g)+1013904223>>>0)/4294967296,x=(D,Q)=>D+(Q-D)*p(),y=D=>D*D,_=D=>Math.min(1,Math.max(0,D)),b=(D,Q,ue)=>D+ue*(Q-D),T=D=>y(_(D))*(3-2*_(D)),[E,C,S]=ci.forest,A=h(),R=Mf((D,Q)=>1e3*(n(A.set(E+D*.001,C,S+Q*.001))-C)),F=D=>{let Q=Ei(D),ue=Math.min(R(Q-1.47,D),R(Q+1.47,D))-.045,xe=-.145-.0035*(D+10);return Math.min(ue,b(xe,ue,T((Math.abs(D+10)-24)/36)))},k=[],H=[],Z=[];function ee(D,Q){let ue=R(D,Q);if(Math.abs(D-Ei(Q))<1.48&&Q>=-72.95&&Q<=54.84&&(ue=Math.max(ue,F(Q)+.015)),Math.abs(D-Ei(Q))<1.9)for(let xe of H){let be=D-xe.x,Ee=Q-xe.z;if(Math.abs(be)>.4||Math.abs(Ee)>.49)continue;let ze=1-(be*be+.6*Ee*Ee)*xe.k;ze>0&&(ue=Math.max(ue,xe.y+xe.h*Math.sqrt(ze)))}return ue}function ce(D){for(let Q of k){let ue=D.y-Q.y;if(ue<0||ue>Q.h+.04||Math.abs(D.x-Q.x)>2.35||Math.abs(D.z-Q.z)>1.7)continue;let xe=ue/Q.h,be=D.x-Q.x-Q.lean*xe*xe-.16*m(xe*5)*xe,Ee=D.z-Q.z-.32*v(Q.z+xe*8)*xe,ze=Q.r*(1.25-.77*xe+.82*Math.max(0,1-ue/.6))+.15,Oe=be*be+Ee*Ee;if(Oe>=ze*ze)continue;let Qe=ze/Math.max(1e-7,Math.sqrt(Oe))-1;D.x+=Oe>1e-14?be*Qe:ze,D.z+=Ee*Qe}}let Y=(D,Q,ue=0)=>h(D,R(D,Q)+ue,Q),B=h(0,1,0),q=["stem","bud","branch","bark","grove","seed"].map(D=>({id:D,x:0,y:0,visible:!1})),J=[],ae=[[0,.202],[.014,.221],[.242,.424],[.435,.598],[.626,.824],[.838,1.02]],te={...t.uniforms,tm:{value:0},px:{value:750},sprout:{value:1},rise:{value:1},baseY:{value:new s.Vector2(R(.51,1.16),R(.43,-15.35))}};te.solar={value:t.sun},te.lunar={value:t.moon},te.day={value:1},te.gold={value:0},te.flight={value:0};let ne=[[202,1160],[a?143:201,a?508:653],[a?390:551,a?1080:1570],[41,145],[35,197],[1,4],[a?330:540,a?869:1438],[45,205],[3,12]].map(([D,Q],ue)=>({count:0,indices:0,pos:new Float32Array(3e3*D),rgb:new Float32Array(3e3*D),uv:new Float32Array(2e3*D),ix:new Uint32Array(1e3*Q),grow:ue===3||ue===5?new Float32Array(1e3*D):null}));function ge(D){let Q=new D.constructor(Math.ceil(D.length*1.5));return Q.set(D),Q}let V=0,$=(D,Q=1)=>[(D>>16)*Q/255,(D>>8&255)*Q/255,(D&255)*Q/255],ve=(D,Q)=>[D[0]*Q,D[1]*Q,D[2]*Q];function Pe(D,Q,ue,xe=0,be=0){let Ee=D.count++,ze=3*Ee;return ze+2>=D.pos.length&&(D.pos=ge(D.pos),D.rgb=ge(D.rgb),D.uv=ge(D.uv),D.grow&&(D.grow=ge(D.grow))),D.pos[ze]=Q.x,D.pos[ze+1]=Q.y,D.pos[ze+2]=Q.z,D.rgb[ze]=ue[0],D.rgb[ze+1]=ue[1],D.rgb[ze+2]=ue[2],D.uv[Ee*2]=xe,D.uv[Ee*2+1]=be,D.grow&&(D.grow[Ee]=V),Ee}function Ue(D,Q,ue,xe,be){let Ee=D.indices;D.indices+=6,D.indices>D.ix.length&&(D.ix=ge(D.ix));let ze=D.ix;ze[Ee]=Q,ze[Ee+1]=ue,ze[Ee+2]=xe,ze[Ee+3]=Q,ze[Ee+4]=xe,ze[Ee+5]=be}function He(D,Q,ue=8544834,xe=12,be=1){let Ee=ne[be],ze=$(ue),Oe=x(0,15),Qe=h(),$e=h(1,0,0),Ke=h(),Je=0,ht;for(let mt=0;mt<D.length;mt++){let lt=D[mt],M=Qe.copy(D[Math.min(mt+1,D.length-1)]).sub(D[Math.max(0,mt-1)]).normalize();Math.abs($e.dot(M))>.96&&($e=h(0,0,1)),Ke.crossVectors(M,$e).normalize(),$e.crossVectors(Ke,M).normalize(),mt&&(Je+=lt.distanceTo(D[mt-1]));let U=Ee.count;for(let W=0;W<=xe;W++){let K=W*d/xe,X=Q[mt]*(1+(be===1?.086:.015)*(m(5*K+Oe+Je*.36)+.65*v(9*K-.44*Je+Oe)+.4*v(16*K))),ye=lt.clone().addScaledVector($e,X*v(K)).addScaledVector(Ke,X*m(K));Pe(Ee,ye,ve(ze,be===1?.76+.13*m(K*9+Je*.28)+.14*v(K*3):1),K*Q[0]+Oe,Je),mt&&W&&Ue(Ee,ht+W-1,ht+W,U+W,U+W-1)}ht=U}}function ke(D,Q,ue,xe,be,Ee=8,ze=ne[3],Oe=0){let Qe=ze.count,$e=$(be),Ke=Math.max(4,Math.floor(Ee*.7));for(let Je=0;Je<=Ke;Je++)for(let ht=0;ht<=Ee;ht++){let mt=d*ht/Ee,lt=f*(Je/Ke-.5),M=v(lt),U=Q*v(mt)*M,W=xe*m(mt)*M;if(ze===ne[7]){let ye=1+(v(4*mt+D.z)*.124+m(3*mt+2*lt+D.x)*.084+v(7*mt-4*lt+D.x)*.048)*M,Fe=h(D.x+U*ye+Q*.18*m(lt)*v(D.z),D.y+ue*(m(lt)*(.9+M*.24)+.087*m(3*mt)*M*M)+U*.13*v(D.x*8),D.z+W*ye),Xe=Pe(ze,Fe,ve($e,.6+.42*m(lt)),ht/Ee,Je/Ke);Je&&ht&&Ue(ze,Xe-Ee-2,Xe-1,Xe,Xe-Ee-1);continue}let K=Pe(ze,h(D.x+U+Oe*m(lt),D.y+ue*m(lt),D.z+W),ve($e,.72+.28*m(lt)),ht/Ee,Je/Ke);Je&&ht&&Ue(ze,K-Ee-2,K-1,K,K-Ee-1)}}function I(D,Q,ue,xe,be,Ee,ze,Oe=4,Qe=2){let $e=ne[Qe],Ke=$(ze),Je=v(Q),ht=m(Q),mt=x(-.18,.18);if(Qe===6&&D.y>3.2&&Math.abs(D.x)<6){let lt=(U,W)=>{let K=Math.min(ue,Math.max(0,(U-D.x)*Je+(W-D.z)*ht));return y(U-D.x-Je*K)+y(W-D.z-ht*K)},M=1.21+.72*xe+.22*m(Q*4.6+D.y);if(Math.min(lt(.14,4.51),lt(-.12,-11.48),lt(-.04,-14.73))<y(M))return}if(Qe===2&&xe>.006&&Oe===2&&Math.abs(D.x)<2.4&&Math.abs(be)<.06&&(Oe=a?3:5),!(Qe===2&&Oe===2&&Math.abs(D.x)>(a?1.7:3.4)&&mt<(a?.047:-.027)))for(let lt=0;lt<=Oe;lt++){let M=lt/Oe,U=m(f*M),W=xe*(Qe===6?1:Math.pow(Math.max(0,U),.68)),K=D.y+be*M+Ee*U;for(let X=-1;X<=1;X++){let ye=Pe($e,h(D.x+Je*ue*M-X*ht*W,K+Math.abs(X)*W*.26+X*mt*W,D.z+ht*ue*M+X*Je*W),ve(Ke,(.48+.56*M)*(X===0?1.14:1)),X,M);lt&&X!==-1&&Ue($e,ye-4,ye-3,ye,ye-1)}}}let[le,de,fe,re,_e,Ae,,Te]=ne,pe=64,Me=201+pe*2,P=D=>D<0?-.017*y(D):0;for(let D=-pe;D<=400+pe;D++)for(let Q=-pe;Q<=200+pe;Q++){Q===-pe&&(D&7)===0&&await i();let ue=(Q-100)*.124+P(Q)-P(200-Q),xe=7-D*.13-P(D)+P(400-D),be=Q>=0&&Q<=200&&D>=0&&D<=400?p():.5+.5*m(Q*3+D*.8),Ee=Pe(le,Y(ue,xe),$(7108928,.66+.15*m(ue+xe)+.19*be),ue,xe);D>-pe&&Q>-pe&&Ue(le,Ee-Me-1,Ee-Me,Ee,Ee-1)}for(let D=-688;D<=1112;D++)for(let Q=0;Q<=18;Q++){!Q&&(D&127)===0&&await i();let ue=6-D*.071,xe=Ei(ue)+1.52*(Q/9-1),be=Pe(_e,h(xe,F(ue),ue),$(4884099),xe,ue);D>-688&&Q&&Ue(_e,be-20,be-19,be,be-1)}let w=320,L=640,z=new Uint8Array(w*L*4);for(let D=0;D<L;D++)for(let Q=0;Q<w;Q++){!Q&&(D&15)===0&&await i();let ue=(Q+.5)/16-10,xe=(D+.5)/16-32,be=(D*w+Q)*4;z[be]=Math.round(255*_((R(ue,xe)+1.15)/3.6))}function j(D,Q,ue,xe,be){let Ee=(D.x+10)*16-.5,ze=(D.z+32)*16-.5,Oe=Q*16,Qe=ue*16;for(let $e=Math.max(0,Math.floor(ze-Qe));$e<=Math.min(L-1,ze+Qe);$e++)for(let Ke=Math.max(0,Math.floor(Ee-Oe));Ke<=Math.min(w-1,Ee+Oe);Ke++){let Je=(Ke+$e*w)*4+xe;z[Je]=Math.max(z[Je],Math.round(be*255*y(_(1-y((Ke-Ee)/Oe)-y(($e-ze)/Qe)))))}}function G(D,Q,ue,xe,be=0){let Ee=Y(D,Q);j(Ee,3.75*ue,3.75*ue,1,1),j(Ee,1.33*ue,1.33*ue,3,1);let ze=Y(D,Q,-.22),Oe=Math.abs(D)<5&&Q>-22,Qe=x(-1,1),$e=Je=>ze.clone().add(h(Qe*Je*Je+.16*m(Je*5)*Je,xe*Je,.32*v(Q+Je*8)*Je));k.push({x:D,z:Q,y:ze.y,r:ue,h:xe,lean:Qe}),Z.push({tip:$e(1),r:ue});let Ke=[0,.032,.083,.19,.33,.58,.81,1];if(He(Ke.map($e),Ke.map(Je=>ue*(Je===0?2.4:Je<.05?1.4:1.09-.68*Je)),be?9464653:7560009,be?36:Oe?18:9),Oe)for(let Je=0;Je<(be?11:5);Je++){let ht=Je*2.4,mt=x(2,4)*ue,lt=(M,U)=>Y(D+v(ht+M*.21)*mt*M,Q+m(ht+M*.21)*mt*M,U);He([ze.clone().add(h(0,ue*2.5,0)),lt(.24,ue*.56),lt(.52,ue*.17),lt(.87,0),lt(1.16,-.06)],[ue*.55,ue*.6,ue*.38,ue*.21,.02],7558718,8)}for(let Je=0;Je<(be?7:Oe?5:3);Je++){let ht=Je*2.4+Q,mt=x(.44,.89),lt=$e(mt),M=x(1.35,3.4),U=W=>lt.clone().add(h(M*W*v(ht+.2*W),M*(W*.45+W*W*.33),M*W*m(ht+.2*W)));He([lt,U(.27),U(.61),U(1)],[ue*.52,ue*.27,ue*.118,.019],6901821,6);for(let W=0;W<(Oe?22:8);W++){let K=U(x(.42,1.28));K.y+=x(-.43,.6),K.x+=x(-.56,.56),I(K,x(0,d),x(.72,1.78),x(.38,.72),x(-.61,.76),x(.08,.29),p()>.6?11781461:7508539,2,6)}}}for(let D=0;D<260;D++){(D&15)===0&&await i();let Q=x(-16,16),ue=x(-43,8);Math.abs(Q)<3.22&&ue>-19||Math.abs(Q-Ei(ue))<1.4||G(Q,ue,x(.14,.55),x(7,19))}let he=Y(-1.03,-4.15,2.3);G(-1.03,-4.15,.287,12,1),He([he.clone().add(h(.04,-.54,0)),he.clone().add(h(-.093,-.18,0)),he.clone().add(h(-.24,.06,0)),he.clone().add(h(-.64,.52,-.17)),h(-2.3,4.1,-4.5),h(-2.66,6.6,-4.28)],[.12,.237,.198,.18,.162,.071],8873548,24),J[2]=he.clone().add(h(-.21,.15,.21)),G(1.18,-6.86,.52,12.7,2),J[3]=Y(.93,-6.47,1.16);for(let D=0;D<11;D++)G(1.3+p()*3.4,-16-p()*4,.079+p()*.13,4.2+4.8*p());J[4]=Y(2.15,-16.91,1.92);for(let D=0;D<20200;D++){(D&255)===0&&await i();let Q=x(-6.5,6.5),ue=x(-22,5),xe=Y(Q,ue,-.035),be=p()*d;if(xe.y<-.105)continue;let Ee=x(.074,.38)*(.36+.7*Math.min(1,Math.abs(Q)*1.5))*b(.12,1,_((Math.hypot(Q-.43,ue+15.35)-.14)*4)),ze=[7774266,10467912,6913329,7835183,11640386][D%5];for(let Oe=0;Oe<3;Oe++){let Qe=be+Oe*2.2,$e=Ee*x(.3,1);I(xe,Qe,$e,.004+$e*.039,Ee*x(.4,1.18),Ee*.21,ze,Math.abs(Q-.43)<.55&&Math.abs(ue+15)<1.8?6:2)}}for(let D=0;D<128;D++){(D&7)===0&&await i();let Q=x(-3.2,4.4),ue=x(-19,4),xe=Y(Q,ue,-.02);if(xe.y<-.11||Math.abs(Q)<.65)continue;let be=x(.28,.74);for(let Ee=0;Ee<6;Ee++){let ze=Ee*2.4+D,Oe=be*x(.51,1.1),Qe=be*x(.1,.61);I(xe,ze,Oe,.008,Qe,.42*Oe,10266676,6);for(let $e=2;$e<=11;$e++){let Ke=$e/12,Je=xe.clone().add(h(Oe*v(ze)*Ke,Qe*Ke+.42*Oe*m(Ke*f),Oe*m(ze)*Ke));for(let ht of[-1,1])I(Je,ze+ht*1.06,Oe*(.32-.265*Ke),.016*Oe+.007,Qe*.06,.018,D%2?8761157:10144337,2)}}}for(let D=0;D<630;D++){(D&63)===0&&await i();let Q=x(-19,6),ue=Ei(Q)+x(-1.42,1.42),xe=x(.039,.26),be=Y(ue,Q),Ee=xe*x(.51,1.05);H.push({x:ue,z:Q,y:be.y,h:Ee,k:1/y(1.13*xe)}),ke(be,xe,Ee,xe*1.29,D%4?6906972:8550757,9,Te),j(be,xe*2.1,xe*2.65,1,.82),be.y+Ee>-.2&&(j(be,xe*1.7,xe*1.94,2,.93),j(be.clone().add(h(.02,0,-xe*1.6)),xe*1.97,xe*3.35,2,.62))}for(let D=0;D<359;D++){(D&63)===0&&await i();let Q=x(-4.6,4.6),ue=x(-19,4),xe=Y(Q,ue),be=x(.16,.48);if(xe.y<-.09||Math.abs(Q)<.44)continue;let Ee=xe.clone().add(h(.037,be,0));He([xe,Ee],[.008,.003],9416527,4,3);let ze=[16770996,16307059,11583487,15121633][D%4];for(let Oe=0;Oe<6;Oe++)I(Ee,Oe*d/6,.037,.019,.014,-.006,ze,3,3);ke(Ee,.018,.018,.018,16755789,5)}for(let D=0;D<59;D++){let Q=x(-1.46,1.82),ue=x(-18,3),xe=Y(Q,ue),be=x(.052,.184);if(xe.y<-.11||Math.abs(Q)<.29)continue;let Ee=xe.clone().add(h(.012,be,0));He([xe.clone().add(h(0,-.045,0)),Ee],[be*.17,be*.08],15251333,7,3),ke(Ee,be*.56,be*.34,be*.55,D%2?12997930:14652985,11)}let oe=[];function me(D,Q,ue,xe){let be=Y(D,Q),Ee=Oe=>be.clone().add(h(m(Oe*f)*ue*.085,Oe*ue,.06*ue*m(Oe*d))),ze=Array.from({length:19},(Oe,Qe)=>Qe/18);He(ze.map(Ee),ze.map(Oe=>ue*(.016-.008*Oe)),11522130,12,3);for(let Oe=0;Oe<9;Oe++){let Qe=Ee(.08+Oe*.082),$e=Oe*2.4,Ke=(.39-Oe*.022)*ue;if(I(Qe,$e,Ke,Ke*.26,Ke*.48,Ke*.159,Oe%2?10148688:8108872,12,3),!xe&&Oe%3!==1){let Je=.49+.25*m(Oe*4),ht=Qe.clone().add(h(Ke*v($e)*Je,Ke*.48*Je+Ke*.159*m(f*Je)+.01,Ke*m($e)*Je));ht.y+=.005,ke(ht,.017,.015,.016,14547711,12,Ae)}}if(xe)J[5]=Ee(.35),ke(be.clone().add(h(-.045,.041,.061)),.084,.047,.058,11823403,16),ke(be.clone().add(h(-.102,.039,.061)),.033,.048,.056,8540466,16),oe.push([Ee(.73),.39,.65]);else{let Oe=Ee(1);J[0]=Ee(.44),J[1]=Oe.clone().add(h(0,.05,0));for(let Qe=0;Qe<9;Qe++){let $e=Qe*2.4;I(Oe,$e,.073,.06,.156,-.043,Qe%2?16751765:16763281,12,3)}ke(J[1],.064,.112,.068,16762485,19),oe.push([J[1],.95,1])}}V=1,me(.51,1.16,1.38,!1),V=2,me(.43,-15.35,.286,!0),V=0;let we=document.createElement("canvas");we.width=we.height=512;let ie=we.getContext("2d");function Se(D,Q,ue,xe,be){let Ee=D+v(ue)*xe,ze=Q+m(ue)*xe;if(ie.lineWidth=1+be*1.8,ie.beginPath(),ie.moveTo(D,Q),ie.lineTo(Ee,ze),ie.strokeStyle="#483f31",ie.stroke(),be>0){Se(Ee,ze,ue+x(-.28,.28),xe*.84,be-1);for(let Oe of[-1,1])Se(b(D,Ee,.67),b(Q,ze,.67),ue+x(.48,1)*Oe,xe*.8,be-1)}else for(let Oe=0;Oe<8;Oe++){let Qe=ue+x(-2,2),$e=x(11,25),Ke=x(.2,1);ie.save(),ie.translate(b(D,Ee,Ke),b(Q,ze,Ke)),ie.rotate(Qe),ie.beginPath(),ie.moveTo(0,0),ie.quadraticCurveTo($e*.24,$e*.43,$e,0),ie.quadraticCurveTo($e*.46,-$e*.48,0,0);let Je=ie.createLinearGradient(0,0,$e,0);Je.addColorStop(0,"#627055"),Je.addColorStop(1,Oe%2?"#fffec6":"#cee5ae"),ie.fillStyle=Je,ie.fill(),ie.restore()}}Se(256,0,f*.5,123,4),Se(256,30,f*.364,116,4),Se(256,36,f*.68,105,4);let Be=new s.CanvasTexture(we);Be.flipY=!1,te.canopy={value:Be};for(let D=0;D<168;D++){(D&15)===0&&await i();let Q=x(-20,20),ue=x(-46,-22);G(Q,ue,x(.14,.49),x(6,18))}for(let D=0;D<178;D++){let Q=x(-10,10),ue=x(-27,4);if(Math.abs(Q)<3.4&&ue>-21)continue;let xe=Y(Q,ue,-.09);for(let be=0;be<7;be++)I(xe,be*2.4,x(.75,1.74),.55,x(.62,1.84),.32,8495427,2,6)}for(let D=0;D<7;D++)p();for(let D=0;D<1390;D++){(D&127)===0&&await i();let Q=.43+x(-.85,.85),ue=-15.35+x(-.53,.14),xe=x(.0024,.018);D%3?ke(Y(Q,ue,-.001),xe*1.25,xe*.64,xe,D%2?6841162:10385481,5,le):I(Y(Q,ue,.008),p()*d,xe*3,.006,.002,.004,D%2?9071144:13472562,4)}let Le=g;function Ie(D,Q,ue,xe,be,Ee){let ze=ne[8],Oe=h(D,Q,ue);for(let Qe=0;Qe<=26;Qe++){let $e=Qe/26,Ke=be+($e-.5)*2.74,Je=xe*(.75+.24*m($e*f)+.049*v($e*25+Ee)+.037*m(42*$e)),ht=.11*v(2*$e*f)+.029*v(18*$e+.4*Ee),mt=0;for(let[lt,M,U]of[[0,.31,7353371],[.31,.29,6828832],[.53,.24,11691064],[.73,.18,10377001],[.84,.13,14195545],[.965,.09,15849642],[1,.026,16772541],[.94,-.057,15124887],[.45,-.17,14005891],[0,-.21,11305561]]){let W=h(v(Ke)*Je*lt,xe*(M+ht*lt),m(Ke)*Je*lt).add(Oe),K=Pe(ze,W,$(U,.79+.22*lt),lt,$e);mt++&&Qe&&Ue(ze,K-11,K-10,K,K-1)}}}for(let[D,Q,ue,xe,be]of[[.973,.88,-6.415,.201,2.1],[.843,.766,-6.367,.129,2.31],[1.113,.702,-6.343,.11,1.75],[.801,.574,-6.368,.108,2.48],[.758,1.512,-6.51,.114,2.23],[.731,1.428,-6.5,.088,2.46],[-.935,.97,-3.922,.09,1.09],[-.841,.927,-3.955,.071,1.21]])Ie(D,Q,ue,xe,be,Q*9);for(let[D,Q,ue]of[[-1.19,2.19,.73],[-1.23,.31,.63],[1.37,1,.68],[.82,-1.78,.74],[-1.54,-3.13,.51],[.76,-6.4,.58],[-.94,-8.38,.95],[1.1,-11.8,.75],[-.94,-14.92,.55],[.93,-15.72,.32]]){let xe=Y(D,Q,-.01);if(!(xe.y<-.11)){j(xe,ue*.78,ue*.77,1,.72);for(let be=0;be<9;be++){let Ee=be*2.4+x(-.37,.28),ze=ue*x(.62,1.25),Oe=(1-be*.102)*ue*.65,Qe=Ke=>xe.clone().add(h(v(Ee)*ze*Ke*Ke,Oe*Ke+.45*ze*m(Ke*2.6),m(Ee)*ze*Ke*Ke)),$e=Array.from({length:12},(Ke,Je)=>Je/11);He($e.map(Qe),$e.map(Ke=>ze*(.007-.0058*Ke)),8229684,4,3);for(let Ke=3;Ke<=19;Ke++)for(let Je of[-1,1]){let ht=(Ke+Je*.16)/20,mt=ze*(.192-.128*ht)*m(ht*f)**.61;I(Qe(ht),Ee+Je*x(.92,1.23),mt,ze*(.022-.011*ht),mt*x(-.21,.41),mt*.17,[6521910,8427066,10266183,6785581][(Ke+be)%4],3)}}}}for(let D=0;D<890;D++){let Q=x(-18,4),ue=x(-2.5,2.4),xe=Y(ue,Q,.006);if(xe.y<-.105||Math.abs(ue)<.41&&p()<.76)continue;let be=d*p(),Ee=x(.028,.139);if(D%9===0){let ze=Y(ue+.28*v(be),Q+.28*m(be),.006);He([xe,xe.clone().lerp(ze,.43).add(h(.016,.014,-.02)),ze],[.009,.006,.003],6836533,5)}else I(xe,be,Ee,Ee*.269,.008,.008,[11367992,8933417,9986344,6569764][D%4],3);j(xe,.08,.08,1,.27)}let We=[];bf((...D)=>We.push(D));for(let D=0;D<We.length;D++){(D&31)===0&&await i();let[Q,ue,xe,be,Ee]=We[D],ze=Y(Q,ue,-.24),Oe=ze.clone().add(h(Ee,xe,0));Z.push({tip:Oe,r:be*.45}),k.push({x:Q,z:ue,y:ze.y,r:be,h:xe,lean:Ee}),He([ze,ze.clone().lerp(Oe,.22),Oe],[be*1.42,be*.95,.047],6640450,6);let Qe=a?4:6;for(let $e=0;$e<Qe;$e++){let Ke=$e*2.4+Q,Je=.45+.54*$e/Qe,ht=ze.clone().lerp(Oe,Je),mt=x(1.24,2.95),lt=ht.clone().add(h(v(Ke)*mt,1.3,m(Ke)*mt));He([ht,lt],[.079,.028],6772280,3);for(let M=-1;M<=1;M++)I(lt,Ke+.91*M,x(1.7,2.8),1.1,x(-.75,1.25),.46,$e%3?9217863:11648094,2,6)}}for(let D=0;D<(a?2450:4100);D++){(D&255)===0&&await i();let Q=x(-40,40),ue=x(-52,24);if(Math.abs(Q)<5&&ue>-21&&ue<5)continue;let xe=Y(Q,ue,-.02);if(!(xe.y<-.1))for(let be=0;be<4;be++)I(xe,Q+2.4*be,x(.4,1.13),.23,x(.23,1.06),.27,D%3?9546855:7244879,2,6)}for(let D=0;D<Z.length;D++){(D&31)===0&&await i();let{tip:Q,r:ue}=Z[D],xe=p()*d,be=Q.clone().add(h(0,-.24,0)),Ee=x(.88,1.6),ze=Q.clone().add(h(.09*v(xe),Ee*.42,.09*m(xe))),Oe=ze.clone().add(h(.23*v(xe),Ee*.68,.23*m(xe)));He([be,ze,Oe],[.55*ue,.235*ue,.018],7559489,5);for(let Qe=0;Qe<(a?3:5);Qe++){let $e=xe+2.4*Qe,Ke=Qe/5,Je=ze.clone().lerp(Oe,Ke),ht=Je.clone().add(h(1.26*v($e)*(1-.46*Ke),.43,1.26*m($e)*(1-.46*Ke)));He([Je,ht],[.071*(1-.53*Ke),.012],7430720,3);for(let mt of[-1,1]){let lt=Ee*x(.95,1.54);I(ht,$e+mt*.63,lt,.46*lt,x(-.36,.59),.34,Qe%2?11716199:9414991,2,6)}I(Oe,$e,Ee*.89,Ee*.42,x(.29,.83),.32,12044382,2,6)}}g=Le;let O=new s.DataTexture(z,w,L,s.RGBAFormat);O.minFilter=O.magFilter=s.LinearFilter,O.needsUpdate=!0,te.bath={value:O};let Ce=`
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
    }`,Ne=`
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
    }`,Ve=Ce+`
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
    }`;for(let D=0;D<ne.length;D++){let Q=ne[D],ue=new s.BufferGeometry;ue.setAttribute("position",new s.BufferAttribute(Q.pos.subarray(0,3*Q.count),3)),ue.setAttribute("tint",new s.BufferAttribute(Q.rgb.subarray(0,3*Q.count),3)),ue.setAttribute("uv",new s.BufferAttribute(Q.uv.subarray(0,2*Q.count),2)),ue.setIndex(new s.BufferAttribute(Q.ix.subarray(0,Q.indices),1)),await r(ue),Q.grow&&ue.setAttribute("growth",new s.BufferAttribute(Q.grow.subarray(0,Q.count),1));let xe=new s.ShaderMaterial({side:s.DoubleSide,uniforms:te,vertexShader:Ne,fragmentShader:Ve,defines:{KIND:D}}),be=new s.Mesh(ue,xe);be.userData.kind=D,c.add(be),Q.pos=Q.rgb=Q.uv=Q.ix=Q.grow=null}for(let D=0;D<479;D++)oe.push([h(x(-5,5),x(.16,4.8),x(-21,3)),x(.035,.18),p()]);let De=new s.BufferGeometry;De.setAttribute("position",new s.Float32BufferAttribute(oe.flatMap(([D])=>D.toArray()),3)),De.setAttribute("size",new s.Float32BufferAttribute(oe.map(D=>D[1]),1)),De.setAttribute("seed",new s.Float32BufferAttribute(oe.map(D=>D[2]),1)),c.add(new s.Points(De,new s.ShaderMaterial({blending:s.AdditiveBlending,depthWrite:!1,transparent:!0,uniforms:te,vertexShader:`attribute float size,seed;varying float power;uniform float tm,px,rise,sprout,flight;uniform vec2 baseY;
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
      void main(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q); gl_FragColor=vec4(1.-.17*flight,.83+.17*flight,.36,power*(.47*exp(-d*5.)+1.98*exp(-d*102.)));}`})));let se=[[0,-.24,1.31,4.4,.34,.88,1.14],[.07,0,1.1,3.42,.46,.91,1.18],[.16,-.1,1.27,2.81,.46,1.19,1.16],[.23,-.21,1.33,1.64,-.11,1.52,-1.57],[.34,.015,1.45,-.72,-1,2.11,-4.04],[.435,.26,1.33,-3,.33,1.57,-5.7],[.52,.135,1.32,-5.12,1,1.22,-6.81],[.61,-.09,1.32,-7.24,.58,1.61,-11],[.72,0,1.56,-9.9,1.89,2.36,-16.73],[.825,.14,1.13,-12.28,.56,.91,-15.25],[.93,.04,.58,-13.89,.44,.23,-15.33],[1,.11,.38,-14.57,.43,.215,-15.35]],Ye=D=>new s.CatmullRomCurve3(se.map(Q=>h(...Q.slice(D,D+3))),!1,"catmullrom",.46),et=Ye(1),gt=Ye(4),ct=h(),cn=-1;function en(D,Q=0,ue=0,xe=null){if(e.getDrawingBufferSize(u),cn=D,l.aspect=u.x/Math.max(1,u.y),l.fov=xe?.fov??52+Math.max(0,1.25-l.aspect)*30,xe)l.position.copy(xe.position),l.quaternion.copy(xe.quaternion);else{let be=0;for(;be<se.length-2&&D>se[be+1][0];)be++;let Ee=(be+_((D-se[be][0])/(se[be+1][0]-se[be][0])))/(se.length-1);et.getPoint(Ee,l.position),l.lookAt(gt.getPoint(Ee,ct)),l.rotation.reorder("YXZ"),l.rotation.y-=Q,l.rotation.x+=ue}l.near=.018+.32*T((l.position.y-6)/57),l.updateProjectionMatrix(),l.updateMatrixWorld(),te.rise.value=.72+.28*T(D/.13),te.sprout.value=.43+.57*T((D-.841)/.135);for(let be=0;be<q.length;be++){let Ee=q[be];ct.copy(J[be]),be<2&&(ct.y=b(te.baseY.value.x,ct.y,te.rise.value)),be===5&&(ct.y=b(te.baseY.value.y,ct.y,te.sprout.value)),ct.project(l),Ee.x=.5*ct.x+.5,Ee.y=.5-.5*ct.y,Ee.visible=D>=ae[be][0]&&D<=ae[be][1]&&Math.abs(ct.z)<1&&Math.abs(ct.x)<.91&&Math.abs(ct.y)<.91}return l}function Gs(D,Q,ue=0,xe=0,be=9,Ee=null){let ze=te.solar.value.y;te.day.value=T((ze+.23)/.45),te.gold.value=1-T(Math.abs(ze)/.53),te.flight.value=(1-T((ze+.04)/.35))*(.64+.36*te.gold.value),Ee&&Q===cn&&Ee.fov===l.fov&&l.position.distanceToSquared(Ee.position)<1e-15&&1-Math.abs(l.quaternion.dot(Ee.quaternion))<1e-14&&u.x===e.domElement.width&&u.y===e.domElement.height||en(Q,ue,xe,Ee),te.tm.value=D,te.px.value=u.y,t.place(l.position,.001,"forest");for(let Qe of c.children)Qe.userData.kind===6&&(Qe.visible=l.position.y<Qe.geometry.boundingBox.max.y+28);e.render(c,l)}return await o(e,c,l,[O,Be]),{draw:Gs,frame:en,markers:q,cam:l,surface:ee,collide:ce,dispose(){O.dispose(),Be.dispose();for(let D of c.children)D.geometry.dispose(),D.material.dispose();c.clear()}}}async function F0(s,e,t){let{pause:n,normals:i,prepare:r}=wf(s),o=(...w)=>new s.Vector3(...w),a=new s.Scene,c=new s.PerspectiveCamera(51,2,.35,42e3),l=new s.Vector2,u=w=>Math.max(0,Math.min(1,w)),h=(w,L,z)=>w+(L-w)*z,f=w=>u(w)**2*(3-2*u(w)),d=(w,L,z)=>f((z-w)/(L-w)),{sin:m,cos:v,sqrt:g,hypot:p,exp:x,abs:y}=Math,{bed:_,rnd:b,texels:T}=_0(),E=new s.DataTexture(T,256,256,s.RGBAFormat);E.magFilter=s.LinearFilter,E.minFilter=s.LinearMipmapLinearFilter,E.wrapS=E.wrapT=s.RepeatWrapping,E.generateMipmaps=!0,E.needsUpdate=!0;let C=720,S=950,A=new s.BufferGeometry,R=new Float32Array((C+1)*(S+1)*3),F=new Float32Array((C+1)*(S+1)*2),k=new Uint32Array(C*S*6),H=0;function Z(w){let L=y(w);return Math.sign(w)*(L*1.68+Math.max(L-228,0)**2*.026)}for(let w=0;w<=S;w++)for(let L=0;L<=C;L++){!L&&(w&3)===0&&await n();let z=Z(L-C/2),j=305-2.14*w,G=_(z,j),he=L+(C+1)*w;if(R[3*he]=z,R[3*he+1]=G,R[3*he+2]=j,F[he*2]=G,F[he*2+1]=0,L&&w){let oe=he-C-2;if(Math.max(G,F[oe*2],F[oe*2+2],F[he*2-2])<-1.7)continue;k[H++]=oe,k[H++]=oe+1,k[H++]=he,k[H++]=oe,k[H++]=he,k[H++]=he-1}}let ee=[1,3,8];for(let w=9;w<S-9;w++)for(let L=9;L<C-9;L++){L===9&&(w&31)===0&&await n();let z=0,j=L+(C+1)*w;for(let G of ee){let he=2*G,oe=he*(C+1),me=j*2,we=F[me+he]+F[me-he]+F[me+oe]+F[me-oe]-4*F[me];z+=u(we/(he*5))*(G===1?.43:.285)}F[j*2+1]=z}A.setAttribute("position",new s.BufferAttribute(R,3)),A.setAttribute("bath",new s.BufferAttribute(F,2)),A.setIndex(new s.BufferAttribute(k.slice(0,H),1)),await i(A);let ce={tex:{value:E},day:{value:1},L:{value:t.sun},lunar:{value:t.moon},emerge:{value:1},cliff:{value:null},moss:{value:null}},Y=new Uint8Array((C+1)*(S+1)*4);for(let w=0;w<=S;w++)for(let L=0;L<=C;L++){!L&&(w&31)===0&&await n();let z=L+(C+1)*w,j=Math.round(128*Math.max(0,Math.min(511,202-F[2*z])));if(Y[4*z]=j>>>8,Y[4*z+1]=j&255,L&&L<C&&w&&w<S){let G=(F[2*(z+1)]-F[2*(z-1)])/(R[3*z+3]-R[3*z-3]),he=(F[2*(z-C-1)]-F[2*(z+C+1)])/4.28;Y[4*z+2]=Math.round(u(.5+.42*G)*255),Y[4*z+3]=Math.round(u(.5+.42*he)*255)}}let B=new s.DataTexture(Y,C+1,S+1,s.RGBAFormat);B.magFilter=s.LinearFilter,B.minFilter=s.LinearFilter,B.needsUpdate=!0;let q=[],J=[],ae=new Uint8Array(512*1536),te=new Uint16Array(ae.length);function ne(w,L,z,j,G,he){let oe=_(w,L);if(oe<-2.25||oe>1.35)return;let me=Math.min(3.7,G)+Math.max(-.11,oe)*.82,we=Math.min(-.5,oe-.37),ie=new s.Matrix4().makeRotationY(he);ie.scale(o(z,.5*(me-we),z*j)).setPosition(w,(me+we)*.5,L),q.push(ie);let Se=w+256,Be=L+1320,Le=2.3*z+2,Ie=v(he),We=m(he);for(let O=Math.max(0,Math.floor(Be-Le));O<=Math.min(1535,Be+Le);O++)for(let Ce=Math.max(0,Math.floor(Se-Le));Ce<=Math.min(511,Se+Le);Ce++){let Ne=Ce+.5-Se,Ve=O+.5-Be,De=p(Ne*Ie-Ve*We,(Ve*Ie+Ne*We)/j)-z*.77,se=d(1.18+.92*z,-.29*z,De),Ye=O*512+Ce;ae[Ye]=Math.max(ae[Ye],Math.round(255*se));let et=Math.max(0,p(Ne,Ve)-.82)/z;if(et<1.56){let gt=.5*(me+we)+.74*(me-we)*g(1-(et/1.56)**2);te[Ye]=Math.max(te[Ye],Math.ceil(100*gt))}}}for(let w=0;w<3700&&J.length<104;w++){(w&255)===0&&await n();let L=440*b()-220,z=147-1387*b(),j=_(L,z);if(j<-1.34||j>.43||J.some(me=>p(me[0]-L,me[1]-z)<21)||p(L-63,z+1e3)<160||p(L,z)<24)continue;J.push([L,z]);let G=b()*Math.PI,he=1.2+2.53*b(),oe=5+Math.floor(9*b());for(let me=0;me<oe;me++){let we=me?he*(.58+2.43*b()):0,ie=G+3.883*me,Se=me?he*(.21+.49*b()):he;ne(L+we*v(ie),z+we*m(ie),Se,.55+.43*b(),Se*(.49+.68*b()),G+.66*b())}}for(let w=45;w<752;w+=2){(w&31)===15&&await n();for(let L=222;L<=498;L+=2){let z=2*(w*(C+1)+L);if(y(F[z])>1.2||b()>.13)continue;let j=R[3*z/2],G=R[3*z/2+2];if(p(j,G)<21||p(j-63,G+1e3)<113)continue;let he=(F[z+2]-F[z-2])/3.36,oe=(F[z-2*(C+1)]-F[z+2*(C+1)])/4.28,me=Math.atan2(he,-oe),we=.41+1.07*b();for(let ie=0;ie<4;ie++){let Se=(ie-1.5)*(1.35+b()),Be=we*(.38+.62*b());ne(j+Se*v(me)+b()-.5,G+Se*m(me)+b()-.5,Be,.45+.53*b(),Be*(.37+.61*b()),-me+b()*.49)}}}let ge=new s.DataTexture(ae,512,1536,s.RedFormat);ge.magFilter=s.LinearFilter,ge.minFilter=s.LinearMipmapLinearFilter,ge.generateMipmaps=!0,ge.needsUpdate=!0;function V(w,L){let z=y(w),j=Math.min(C-1.001,Math.max(.001,C/2+Math.sign(w)*(z<383.04?z/1.68:228+(g(2.8224+.104*(z-383.04))-1.68)/.052))),G=Math.min(S-1.001,Math.max(.001,(305-L)/2.14)),he=Math.floor(j),oe=Math.floor(G),me=3*(oe*(C+1)+he),we=3*(C+1),ie=u((w-R[me])/(R[me+3]-R[me])),Se=G-oe,Be=R[me+1]*(1-Math.max(ie,Se))+R[me+we+4]*Math.min(ie,Se)+R[me+(ie>Se?3:we)+1]*y(ie-Se),Le=0;if(w>-255&&w<255&&L>-1319&&L<215){let Ie=w+255.5,We=L+1319.5,O=Math.floor(Ie),Ce=Math.floor(We),Ne=Ce*512+O;Le=h(h(te[Ne],te[Ne+1],Ie-O),h(te[Ne+512],te[Ne+513],Ie-O),We-Ce)*.01}return Math.max(.21,Be,Le)}let $=`
    uniform float day;
    uniform vec3 L,lunar;
    uniform sampler2D tex;
    float sat(float x){return clamp(x,0.,1.);}
    vec4 N(vec2 x){return texture2D(tex,(x+.5)/256.);}
    float fb(vec2 p){
      return .49*N(p).x+.26*N(p*2.39).y+.16*N(p*5.83).z+.09*N(p*14.1).w;
    }
  `,ve=new s.ShaderMaterial({uniforms:ce,vertexShader:`attribute vec2 bath; varying float shade; varying vec3 P,A;
      uniform float emerge;
      void main(){
        P=position;shade=bath.y;A=normal;
        P.y=mix(-2.,P.y,emerge);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
      }`,fragmentShader:$+`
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
    }`});a.add(new s.Mesh(A,ve));let Pe=new s.InstancedMesh(new s.IcosahedronGeometry(1,1),new s.ShaderMaterial({uniforms:ce,vertexShader:`uniform sampler2D tex;uniform float emerge;varying vec3 P;varying float lithology;
      void main(){
        vec2 centre=instanceMatrix[3].xz;
        vec4 r=textureLod(tex,(centre+position.xz*8.+position.y*4.)/256.,0.);
        lithology=textureLod(tex,centre/256.,0.).b;
        vec3 rock=position*(.81+.36*r.xyz);
        rock.y+=rock.x*.136-rock.z*.081;
        rock.x+=rock.y*(lithology-.5)*.54;
        P=(instanceMatrix*vec4(rock,1.)).xyz;
        P.y=mix(-2.,P.y,emerge);gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
      }`,fragmentShader:$+`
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
      }`}),q.length);q.forEach((w,L)=>Pe.setMatrixAt(L,w)),Pe.computeBoundingSphere(),a.add(Pe);let Ue=["two","four","eight","sixtyfour"],He=[o(0,0,0),o(26,0,-248),o(-32,0,-538),o(63,0,-1e3)],ke=Ue.map(w=>({id:w,x:.5,y:.5,visible:!1})),I=[[0,.203],[.19,.42],[.41,.661],[.625,1.05]],le=[[0,-46,33,141,10,0,29],[.1,-19,49,79,0,0,0],[.215,18,83,-22,46,0,-144],[.34,54,109,-161,26,0,-248],[.425,29,89,-277,-24,0,-417],[.56,-34,97,-428,-32,0,-538],[.677,-84,183,-586,10,0,-857],[.76,-50,284,-692,58,0,-959],[.89,31,465,-912,63,0,-1e3],[1,84,524,-993,61,0,-1007]],de=w=>new s.CatmullRomCurve3(le.map(L=>o(...L.slice(w,w+3))),!1,"catmullrom",.438),fe=de(1),re=de(4),_e=o();function Ae(w,L=0,z=0,j=null){if(e.getDrawingBufferSize(l),c.aspect=l.x/Math.max(1,l.y),c.fov=j?.fov??51+Math.max(0,1.18-c.aspect)*58,c.near=j?.position.y<14?.055:.35,c.updateProjectionMatrix(),j)c.position.copy(j.position),c.quaternion.copy(j.quaternion);else{let G=0;for(;G<le.length-2&&w>le[G+1][0];)G++;let he=(G+u((w-le[G][0])/(le[G+1][0]-le[G][0])))/(le.length-1);fe.getPoint(he,c.position),re.getPoint(he,_e),_e.sub(c.position);let oe=Math.atan2(_e.x,-_e.z),me=Math.atan2(_e.y,p(_e.x,_e.z));c.rotation.set(me+z,-oe*(1-d(.76,1,w))-L,0,"YXZ")}c.updateMatrixWorld();for(let G=0;G<ke.length;G++)_e.copy(He[G]).project(c),ke[G].x=_e.x*.5+.5,ke[G].y=.5-_e.y*.5,ke[G].visible=w>=I[G][0]&&w<I[G][1]&&Math.abs(_e.z)<1&&Math.abs(_e.x)<.91&&Math.abs(_e.y)<.91;return c}let Te=new s.Group;Te.name="环礁 · 火山岩脊与滨礁",Te.position.set(...ci.lagoon),Te.scale.setScalar(.001),Te.add(...a.children),a.add(Te);let pe=!1;function Me(w,L,z,j=t.uniforms.airEye.value){pe||(w.add(Te),L.seafloor.value=B,L.contact.value=ge,L.tex.value=E,L.shelfVisibility.value=1,ce.cliff.value=L.cliff.value,ce.moss.value=L.moss.value,pe=!0),ce.day.value=d(-.215,.055,ce.L.value.y);let G=p(j.x-23.937,j.y,j.z-35.8);Te.visible=G<26,ce.emerge.value=d(26,19,G)}function P(w,L,z=0,j=0,G=12,he=null){return Ae(L,z,j,he)}return await r(e,a,c,[E,B,ge]),{draw:P,frame:Ae,attach:Me,markers:ke,cam:c,surface:V,dispose(){Te.removeFromParent();for(let w of Te.children)w.geometry.dispose(),w.material.dispose();E.dispose(),B.dispose(),ge.dispose(),Pe.dispose(),Te.clear()}}}var Ci={stem:["茎","Stalk",.07,"只看茎秆上的一点，想想这个点附近能读到哪些函数。","设 ℱ 是空间 X 上的层。把点 x 的所有开邻域 U 上的截面取来，若两截面限制到某个更小的共同邻域后相等，就视为同一个元素。所得集合称为 ℱ 在 x 处的茎，记作 ℱₓ。","在仿射概型 X = Spec A 上，素理想 𝔭 对应点的结构层茎是局部环 A<sub>𝔭</sub>。分母可以取任何不在 𝔭 中的元素。"],bud:["芽","Germ",.16,"这颗芽对应茎里的一个元素。","若 x ∈ U 且 s ∈ ℱ(U)，则 (U, s) 在上述局部相等关系下的等价类 sₓ 称为 s 在 x 处的芽。判断两个芽是否相等，要看它们能否在某个共同邻域上一致。","在仿射直线原点，t 与 0 的函数值都是 0，但它们的芽不同。局部环 k[t]₍ₜ₎ 中的 t 仍然非零。"],branch:["局部分支","Local branches",.34,"树杈的两条枝在同一处分开。","看平面曲线 xy = 0。它由直线 x = 0 与 y = 0 组成，两条直线交于原点。原点附近有两条分支。","两条分支的并是可约曲线。按本图采用的约定，整条曲线不称为不可约代数簇。"],bark:["结构层","Structure sheaf",.52,"想象把一整片树皮分为局部重叠的小块。","结构层 𝒪<sub>X</sub> 给每个开集 U 指定函数环 𝒪<sub>X</sub>(U)，还给出从大开集到小开集的限制映射。各块上相容的局部函数，能唯一粘合为整体函数。","在 X = Spec A 中，基本开集 D(f) 由不包含 f 的素理想组成。其上的截面环是 A[1/f]。"],grove:["代数簇","Algebraic variety",.72,"枝叶聚成一簇，借这个字记住术语。","这里取代数闭域 k。仿射代数簇是仿射空间里非空、不可约的代数集，即由多项式的公共零点组成，且不能写成两个真闭子集之并。","抛物线 y = x² 的坐标环 k[x,y]/(y−x²) 同构于 k[x]，是整环，因此这条曲线不可约。"],seed:["概型","Scheme",.93,"一颗种子占据一个位置，内部却有更多结构。","仿射概型 Spec A 以交换环 A 的素理想为点，带有扎里斯基拓扑和结构层。概型是局部同构于仿射概型的局部环化空间。","Spec k 与 Spec(k[ε]/(ε²)) 的底空间都只有一个点。后者的函数环里有非零的 ε 满足 ε² = 0，这个非约化结构单看点集无法发现。"]};function z0(s){let[e,t,n,i,r,o]=Ci[s];return`<small>${t}</small><h2>${e}</h2><p>${i}</p><p>${r}</p><p>${o}</p><button class="action" id="nextPlant">前往${Object.values(Ci)[(Object.keys(Ci).indexOf(s)+1)%6][0]}　→</button>`}var Qi=(s,e,t)=>Math.max(e,Math.min(t,s)),Oc=(s,e,t)=>new N(s,e,t);function M3(s,e,t,n,i,r){let o=matchMedia("(pointer:coarse)").matches,a=matchMedia("(prefers-reduced-motion: reduce)").matches,c=new Uc({antialias:!0,powerPreference:"high-performance",alpha:!1}),l=s("stage"),u=s("play"),h=c.domElement,f=s("timeline"),d=s("subtitle"),m=new Set;l.appendChild(h);let v=Ef(oi,u,n,()=>{V=!1,O()}),g=Af(oi,c),p=If(oi,c),x=Pf(oi),y=new Nt(52,1,.001,135),_=Lf(oi,y),b={},T=new Set,E=new Re,C="",S=!1,A=!1,R=!1,F=!1,k="",H="",Z=null,ee=()=>C==="valley"&&!!b.valley,ce=document.createElement("div");ce.id="marks",u.append(ce);let Y=async M=>{let U=new Image;U.src=i[M],await U.decode();let W=new It(U);return W.needsUpdate=!0,W},B={};function q(M,U){return B[M]??(B[M]=U().catch(W=>{throw delete B[M],W}))}function J(M,U){return q(M,async()=>{let W=await te(),K;return M==="valley"?K=await(await import(i.krossa)).default(oi)(c,i.iceAssets,U||(()=>{}),!U,g,W.ground):K=await(M==="lagoon"?F0:U0)(oi,c,g,W.surface),b[M]=K})}function ae(M){B[M]||T.has(M)||(M==="world"?te():J(M)).catch(U=>{T.add(M),console.warn(M,U),e("近景载入失败，继续沿大地图飞行。")})}let te=()=>q("world",async()=>{let[M,U,W,K,X]=await Promise.all([r("altitude"),r("air"),Y("cliff"),Y("moss"),Y("shade")]),ye=new Uint8Array(await new Response(new Blob([M]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),Fe=1921*1201;if(ye.length!==2*Fe)throw Error("terrain data");let Xe=new Int16Array(Fe);for(let tt=0;tt<Fe;tt++)Xe[tt]=ye[tt]+ye[tt+Fe]*256+(tt%1921?Xe[tt-1]:0);let Ge=new yi(new Uint8Array(U),64,64,64);return Ge.format=jr,Ge.magFilter=Ut,Ge.generateMipmaps=!0,Ge.minFilter=En,Ge.wrapS=Ge.wrapT=Ge.wrapR=Gi,Ge.needsUpdate=!0,b.world=N0(oi,c,{heights:Xe,cliff:W,moss:K,shade:X,atmosphere:g,noise:Ge,files:i,get:r})}),ne="",ge=!1,V=!0,$=0,ve=0,Pe=1,Ue=0,He=null,ke=0,I=0,le=0,de=0,fe=0,re=o?94e4:224e4,_e=o?45e4:864e3,Ae=re,Te=0,pe=0,Me={keys:m},P=()=>Object.hasOwn(Ws,ne),w=()=>Ws[ne]+$*Pe,L=()=>ne==="hall"&&b.world,z=()=>ne==="lagoon"||ne==="forest"||ne==="valley",j={two:["素域",1],four:["数域",3],eight:["函数域",7],sixtyfour:["有限域",5]},G=8,he=-1,oe=null,me=0,we=0,ie=s("hours"),Se=performance.now();function Be(){Se=performance.now(),u.classList.contains("idle")&&u.classList.remove("idle")}for(let M of["pointerdown","pointermove","keydown","wheel","focusin"])addEventListener(M,Be,{passive:!0});s("clock").onclick=()=>ie.hidden=!ie.hidden;function Le(M){G=+M,he=0,s("speed").value="0"}s("dial").oninput=M=>Le(M.target.value/60),s("speed").onchange=M=>{he=+M.target.value,me=0,oe=null};for(let M of ie.querySelectorAll("[data-hr]"))M.onclick=()=>Le(M.dataset.hr);function Ie(M){if(he<0&&!S&&!A&&!F){let K=w(),X=P()?Rf(K):ne==="hall"?L().inside||L().upper?16.55:15.95+$*.6:ne==="valley"?10.4+$*4.1:ne==="forest"?8+$*10.5:ne==="lagoon"||ne==="blue"?10.75+$*3.3:6.83+$*1.78;oe!==null&&(me=(oe-X+36)%24-12,oe=null),G=(X+me*(1-Zn((ve-we)/(ne==="moon"?8:13)))+24)%24}he>0&&!s("detail").open&&(G=(G+M*he/3600)%24),g.step(G,ve);let U=Math.round(G*60)%1440,W=[Math.floor(U/60),U%60].map(K=>String(K).padStart(2,"0")).join(":");(s("clock").textContent!==W||!s("sunLabel").textContent)&&(s("clock").textContent=W,s("dial").value=U,s("sunLabel").textContent=G<5.5||G>18.5?"夜晚":G<7?"晨曦":G<16.8?"白昼":"黄昏"),Me.hour=G}function We(){let M=Math.min(devicePixelRatio,Math.sqrt(Ae/(innerWidth*innerHeight)));c.setSize(Math.round(innerWidth*M),Math.round(innerHeight*M),!1)}We(),addEventListener("resize",We);function O(){V||u.classList.remove("idle");let M=S||A||F;s("stepper").hidden=!ee(),s("stepper").textContent=A?"起飞":"徒步",s("pause").textContent=M?"回航":V?"暂停":$>=1?"重播":"继续",s("free").hidden=!1,s("free").textContent=M?"返回航线":L()?L().upper?"返回露台":"沿旋梯上楼":"自由飞行",s("pad").hidden=!o||!M,d.hidden=!1,ee()?d.textContent="近看 · 机位":L()?d.textContent=L().inside?"返回露台":"走进报告厅":C==="forest"?d.textContent=ne==="forest"?"林间词条":"进入林间":C==="lagoon"&&ne!=="blue"?d.textContent="域论海图":ne==="blue"?d.textContent="飞入环礁":k==="hall"?d.textContent="走近报告厅":k==="moon"?d.textContent="月夜 · 终章":k==="valley"?d.textContent="冰岛河谷":d.hidden=!0;for(let U of s("jumps").children)U.classList.toggle("here",U.dataset.go===(k||ne))}function Ce(M){Z=null,R=!1,F=A=S=!1,b.valley?.resume(),$=M,V=!1,I=le=ke=0,m.clear(),O()}function Ne(M){ne==="forest"?Ce(M):P()&&Ce((67.3+12*M-Ws[ne])/Pe)}function Ve(M){V=!1,O(),n(z0(M)),s("nextPlant").onclick=()=>{let U=Object.keys(Ci),W=U[(U.indexOf(M)+1)%U.length];s("detail").close(),Ne(Ci[W][2])}}function De(){if(!z()||ne!==C||S||Z||!b[ne].markers){ce.hidden=!0;return}ce.hidden=!1;for(let M of b[ne].markers){let U=s("f-"+M.id);U||(U=document.createElement("button"),U.id="f-"+M.id,U.textContent=(ne==="lagoon"?j:Ci)[M.id][0],U.onclick=()=>{ne==="lagoon"?(V=!1,O(),window.lesson(j[M.id][1])):Ve(M.id)},ce.appendChild(U)),U.hidden=!M.visible,U.style.transform=`translate(${Qi(M.x*innerWidth,18,innerWidth-112)}px,${Qi(M.y*innerHeight,72,innerHeight-120)}px)`}}let se=y.position,Ye=Oc(),et=Oc(),gt=new Bt,ct=Oc(),cn=Oc(0,1,0);function en(M,U){let W=M.position.distanceTo(U.position);return{pos:M.position.clone(),q:M.quaternion.clone(),fov:M.fov,age:0,duration:Qi(.85+1.72*Math.log1p(W),1.1,9.6),dist:W}}function Gs(M){if(!Z)return;Z.dist===void 0&&(Z={...en(Z,y),dest:Z.dest});let U=Z;V&&!s("detail").open&&(U.age+=M);let W=Qi(U.age/U.duration,0,1),K=Zn(W),X=Math.sin(Math.PI*K);Ye.copy(se).sub(U.pos),se.lerpVectors(U.pos,se,K);let ye=Math.min(Math.max(.46,5.35-Math.min(U.pos.y,se.y)),U.dist*.34),Fe=ye*X*Zn(U.dist/.11);se.y+=Fe,y.fov=U.fov+(y.fov-U.fov)*K+X*6,y.quaternion.slerp(U.q,1-K),U.dist>.2&&(et.copy(Ye),et.y+=Math.PI*ye*Math.cos(Math.PI*K),et.y=Math.min(.1*et.length(),et.y*.58),gt.setFromRotationMatrix(D.lookAt(et.set(-et.x,-et.y,-et.z),Q,cn)),y.quaternion.slerp(gt,Zn(W/.38)*Zn((1-W)/.43))),W===1&&(Z=null)}let D=new ot,Q=Oc(),ue=()=>b.world?.surface(se)??0;function xe(M){M>se.y&&(se.y=M)}function be(M,U){let W=F||A||!S&&z()&&!Z,K=b.world,X="",ye=ne;if(W){ye=F||A?"valley":ne;let it=b[ye];ye==="valley"?X=it.frame(ve,75+$*96,Me):(it.frame($),X=ye==="lagoon"?"域论 · 环礁与蓝洞":"山麓森林"),p.toWorld(ye,it.cam,y)}else if(S){X="自由飞行",ye="";let it=p.floor(se,ue(),b);_.steer(Me,it,K&&se.distanceTo(K.center)<.085?"hall":C)}else if(z()){let it=b[ne];if(!Z.dest){ne==="valley"?it.frame(ve,75+$*96,Me):it.frame($);let _t=y.clone();p.toWorld(ne,it.cam,_t),Z.dest=_t}let vt=Z.dest;se.copy(vt.position),y.quaternion.copy(vt.quaternion),y.fov=vt.fov,X=ne==="valley"?"克罗萨河谷":ne==="forest"?"山麓森林":"环礁浅海"}else if(!P())X=K.survey(y,$,ne);else if(M<0){if(X=K.survey(y,K.overflight(1+M/53),"flight"),M>-2.8){let it=Zn(1+M/2.8);ct.copy(se),gt.copy(y.quaternion);let vt=y.fov;x(y,0),se.x+=M*.534,se.z+=M*.081,se.y+=M*.044,se.lerp(ct,1-it),y.quaternion.slerp(gt,1-it),y.fov+=(vt-y.fov)*(1-it)}}else M>=194?K.ascent(Qi((M-194)/iu,0,1),y):x(y,M),X=Cf(M),ye=Tf(M),M>=1&&M<50&&ae("valley"),M>=32&&M<85&&ae("forest"),M>=90&&M<180&&ae("lagoon"),M>=87&&M<126&&!B.hall&&q("hall",()=>K.prepareHall()).catch(()=>{});Gs(U),Z&&(X="飞向"+(ne==="dive"?"穿云山口":ne==="moon"?"月下星河":ne==="hall"?"报告厅":X),ye=ne),se.distanceTo(K.center)<10&&!B.hall&&q("hall",()=>K.prepareHall()).catch(()=>{}),Math.hypot(se.x-23.937,se.y,se.z-35.8)<23&&ae("lagoon"),Math.abs(se.x-50)<(S?9.02:10.3)&&Math.abs(se.z-13.692)<9.6&&se.y<3.5&&ae("valley"),Math.hypot(se.x-41.1,se.y-.147,se.z-12.54)<2.4&&ae("forest");let Fe=p.measure(se);if(R=!1,!S&&!Z&&!W){let[it,vt]=p.patches,_t=it.range<3530?"valley":vt.range<311?"forest":Math.hypot(se.x-23.937,se.y,se.z-35.8)<7?"lagoon":"";_t&&!b[_t]&&!T.has(_t)&&(ae(_t),R=!0)}if(!W&&(S||Z||P()&&M>=0)){Fe?.id==="forest"&&S&&b.forest&&Fe.edge<.7&&(b.forest.collide?.(Fe.p),se.copy(Fe.origin).addScaledVector(Fe.p,.001));let it=p.floor(se,ue(),b),vt=Fe?.id==="forest"?38e-5:Fe?.id==="valley"?.0014:ne==="hall"?8e-4:.005,_t=Fe?.id==="forest"?52e-5:Fe?.id==="valley"?83e-5:.00114,Et=Z&&z()&&Z.age/Z.duration>.94?32e-5:S?_t:vt;xe(it+Et)}Fe=p.measure(se);let Xe=W?ye:Fe&&b[Fe.id]?Fe.id:"",Ge=C!==Xe;C=Xe,k=C||(S?se.distanceTo(K.center)<.3?"hall":se.z>37&&Math.abs(se.x-14)<5?"moon":se.y>2.2?"flight":"":ye),b.lagoon?.attach(K.scene,K.coast,ve,se);let tt=ne==="forest"?$:P()?Qi((M-67)/14,0,1):.63,st=p.detail(K,b,y,ve,Me,tt,W&&ye==="valley");K.draw(ve,y,Me,st),Ge&&O();let nt=K&&!C&&(!P()||M<1.5)?v.draw(K,ne,ve,!V&&!S||a):v.clear();return S?(C==="valley"?"河谷":C==="forest"?"林间":C==="lagoon"?"环礁":"自由飞行")+"　"+Math.round(se.y*1e3)+" m":nt&&ne==="flight"&&M<0?"十二峰":X}function Ee(M){V&&!R&&!Z&&!s("detail").open&&($=Qi($+M/Pe,0,1)),$>=1&&V&&!Z&&(V=!1,O()),Ie(M),Object.assign(Me,{dx:I,dy:le,pulse:ke,dt:M}),c.getDrawingBufferSize(E),y.aspect=E.x/E.y;let U=k;H=be(w(),M),U!==k&&O(),s("place").textContent!==H&&(s("place").textContent=H),De(),f.value=$,I=le=0,ke*=Math.exp(-4*M)}function ze(M){if(!ge)return;if(document.hidden){Ue=0,pe=requestAnimationFrame(ze);return}let U=Ue?Math.min(.08,(M-Ue)/1e3):0;Ue=M,ve+=U,de++,de%10===0&&u.classList.toggle("idle",(ne!=="hall"||L().inside||L().upper)&&V&&!S&&ie.hidden&&!s("detail").open&&M-Se>4400),de>18&&!R&&!s("detail").open&&(fe=U>.047?fe+1:Math.max(0,fe-1),Te=U<.029?Te+1:Math.max(0,Te-6),fe>25&&Ae>_e&&(Ae=Math.max(_e,Ae*.76),We(),fe=Te=0),Te>145&&Ae<re&&(Ae=Math.min(re,Ae*1.21),We(),fe=Te=0)),Ee(U),pe=requestAnimationFrame(ze)}function Oe(){v.clear(),ge=!1,R=!1,cancelAnimationFrame(pe),m.clear(),He=null,Z=null}function Qe(){F=A=S=!1,b.valley?.resume(),I=le=ke=0,m.clear()}async function $e(M,U,W,K,X){let ye=ge;ye&&(V=!1,O());let Fe=["valley","lagoon","forest"].includes(M);if(Fe?await J(M,U):(U("正在载入群峰、河谷与峡湾"),await te()),M==="blue"&&W()&&await J("lagoon"),M==="hall"&&W()&&(U("正在准备数学庇护所 · 01B 报告厅"),await b.world.prepareHall()),!W())return;let Xe=ye?y.clone():null;Oe(),Qe(),oe=ye&&he<0?G:null,me=0,we=ve,ne=M,k=M,C=Fe?M:"",ie.hidden=!0,s("clock").hidden=!1,u.classList.remove("clean"),ce.innerHTML="",b.world.select(M),$=0,V=!a;let Ge=!ye&&new URLSearchParams(location.search).get("view");if(M==="dive"&&Ge==="meadow"){$=18.25/(su-Ws.dive);let tt=59.1,st=11.35;se.set(tt,0,st),se.y=ue()+.00118;let nt=Math.PI*.815;y.lookAt(tt+Math.cos(nt),se.y-.237,st+Math.sin(nt)),y.fov=56,he<0&&(G=13.5,oe=G),S=!0,V=!1,_.take()}M==="valley"&&Ge==="river"&&(he<0&&(G=12.8),b.valley.look(b.valley.names.indexOf("分汊正俯")),V=!1,F=!0),(K!=null||X)&&(K!=null&&($=K),X&&(b.world.toggle(),$=1),V=!1),Pe=P()?su-Ws[M]:M==="valley"?96:M==="forest"?78:M==="lagoon"?58:X?11:24,Ue=de=fe=Te=0,Ae=re,ye&&V&&b.world&&(Z=Xe),U("正在准备第一帧"),await new Promise(requestAnimationFrame),W()&&(Be(),We(),O(),Ee(0),Be(),ge=!0,pe=requestAnimationFrame(ze))}function Ke(){R||A||S||(b.valley?.resume(),F=!1,Z=null,S=!0,V=!1,_.take(),O())}function Je(){S||A||F?(Qe(),Z=b.world&&!a?y.clone():null,V=!0):($>=1&&($=0),V=!V),O()}function ht(M){let U=L();U&&(Qe(),U.toggle(M),Pe=U.inside?11:U.upper?28:24,V=!a,$=a&&(U.inside||U.upper)?1:0,Z=a?null:y.clone(),O())}function mt(M){ee()&&(Qe(),Z=null,F=!0,b.valley.look(M),V=!1,O(),Be())}function lt(){if(!ee())return;let M=b.valley;if(!M.walking&&M.manual&&S&&M.resume(),Z=null,!M.walkMode()){F||M.resume(),e("此处没有可落脚的岸线，请先移近河滩。");return}A=M.walking,F=!1,S=!A,S&&(_.take(),ae("world")),V=!1,O(),Be()}s("stepper").onclick=lt,s("pause").onclick=Je,s("free").onclick=()=>S||A||F?Je():L()?ht(!0):Ke(),f.oninput=()=>Ce(+f.value),d.onclick=()=>{if(ee()){V=!1,O(),n('<small>KROSSÁ　 /　 ICELAND</small><h2>冰岛河谷</h2><div class="stops">'+b.valley.names.map((M,U)=>'<button data-stop="'+U+'"><small>'+String(U+1).padStart(2,"0")+"</small>"+M+"</button>").join("")+"</div><p>切换机位后可拖动环顾。按 F 徒步或起飞，空格返回航线。</p>");for(let M of s("story").querySelectorAll("[data-stop]"))M.onclick=()=>{s("detail").close(),mt(+M.dataset.stop)}}else if(k==="moon")V=!1,O(),window.lesson(13);else if(C==="lagoon"&&ne!=="blue")V=!1,O(),window.fieldBook();else if(ne==="blue")s("jumps").querySelector("[data-go=lagoon]").click();else if(ne==="hall")ht(!1);else if(k==="hall")s("jumps").querySelector("[data-go=hall]").click();else if(C==="forest"&&ne!=="forest")s("jumps").querySelector("[data-go=forest]").click();else if(C==="forest"){V=!1,O(),n("<small>BOTANY　/　ALGEBRAIC GEOMETRY</small><h2>林间词条</h2>"+Object.entries(Ci).map(([M,U])=>`<button class="botany" data-plant="${M}">${U[0]}　<small>${U[1]}</small></button>`).join(""));for(let M of s("story").children)M.dataset.plant&&(M.onclick=()=>{Ne(Ci[M.dataset.plant][2]),s("detail").close(),Ve(M.dataset.plant)})}else s("jumps").querySelector("[data-go=valley]").click()},s("help").onclick=()=>{V=!1,O(),n("<h2>漫游</h2><p>拖动环顾，滚轮进退，空格暂停或回到航线。按 H 隐藏或显示界面，Esc 回到地图。</p><p>点击雪峰旁的书法题字可阅读环的定义、例子和性质。全程可用 W / S 前后，A / D 横移，E / Q 升降，Shift 加速。将视线转向海面，按住 W 即可俯冲。触屏可使用自由飞行按钮。</p><p>在冰岛河谷按数字 1 至 5 切换原版机位，按 F 落地徒步或起飞。“近看”可切换至分汊正俯、浅滩河床、水线、草叶和双瀑潭。</p><p>从云端沿河谷、森林和峡湾飞向海上星带。任何地点都可拖动转向，拖动底部滑杆可停在任意位置。在森林点击植物旁的词条即可阅读。</p>")},l.onpointerdown=M=>{l.setPointerCapture(M.pointerId),He=[M.clientX,M.clientY]},l.onpointermove=M=>{if(!He)return;let U=M.clientX-He[0],W=M.clientY-He[1];!U&&!W||(Ke(),I-=U*.003,le+=W*.003,He=[M.clientX,M.clientY])},l.onpointercancel=l.onpointerup=()=>He=null,l.addEventListener("wheel",M=>{M.preventDefault(),Ke(),ke=Qi(ke-M.deltaY*.012,-5,5)},{passive:!1}),addEventListener("keydown",M=>{if(!(!ge||s("detail").open||M.altKey||M.ctrlKey||M.metaKey)){if(ee()&&!M.repeat){if(M.code==="KeyF"){M.preventDefault(),lt();return}if(/^Digit[1-5]$/.test(M.code)){mt(+M.code.slice(-1)-1);return}}M.code==="Space"&&(M.preventDefault(),M.repeat||Je()),M.code==="KeyH"&&!M.repeat&&u.classList.toggle("clean"),["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ShiftLeft","ShiftRight","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(M.code)&&(M.preventDefault(),Ke(),m.add(M.code))}}),addEventListener("keyup",M=>m.delete(M.code)),addEventListener("blur",()=>{m.clear(),He=null});for(let M of s("pad").children)M.onpointerdown=U=>{U.preventDefault(),M.setPointerCapture(U.pointerId),Ke(),m.add(M.dataset.key)},M.onpointercancel=M.onpointerup=()=>m.delete(M.dataset.key);return{open:$e,stop:Oe,pause(){V=!1,O()}}}export{M3 as create};
