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
var $0=Object.defineProperty;var Q0=(s,e)=>{for(var t in e)$0(s,t,{get:e[t],enumerable:!0})};var Pf=`// Coordinates are kilometres. Directions, not spherical UVs, are the independent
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
}`;var ci={valley:[50,.2237,13.692],forest:[41.1,.147,12.55],lagoon:[23.937,0,36.5],moon:[14,0,39]};function If(s,e){let t=new s.Vector3,n=new s.Vector3,i=new s.Vector3,r={airSun:{value:t},airMoon:{value:n},airEye:{value:i},airSidereal:{value:new s.Vector2},airSeconds:{value:0},airPixels:{value:800},airZoom:{value:1}};function o(c,l){let h=(c-6)*Math.PI/12,u=(c-22)*Math.PI/12;t.set(-.88*Math.cos(h),.76*Math.sin(h),-.49).normalize(),n.set(Math.sin(u),Math.sin(.31)*Math.cos(u),Math.cos(.31)*Math.cos(u)),r.airSidereal.value.set(Math.cos(u),Math.sin(u)),r.airSeconds.value=l,r.airPixels.value=e.domElement.height,r.airZoom.value=1}function a(c,l=1,h){i.copy(c).multiplyScalar(l);let u=ci[h];u&&(i.x+=u[0],i.y+=u[1],i.z+=u[2])}return{glsl:Pf,uniforms:r,sun:t,moon:n,step:o,place:a}}var Pi={river:[[61.7,.7,1670,31],[61.72455,.912,1635,33.60175],[61.75778,1.20584,1600,36.47837],[61.92174,1.52614,1565,36.87245],[62.08763,1.87296,1530,35.03192],[62.11495,2.24895,1495,34.04587],[62.12,2.6,1460,36],[62.15232,2.93685,1411.66667,38.31368],[62.11707,3.27773,1363.33333,37.60136],[61.98464,3.61086,1315,35.08131],[61.94498,3.95409,1266.66667,34.34647],[61.94892,4.29299,1218.33333,36.85586],[61.85,4.6,1170,40],[61.68081,4.87645,1132.5,40.13341],[61.50673,5.1766,1095,38.94399],[61.27677,5.43898,1057.5,40.49532],[60.95409,5.6139,1020,45.69692],[60.71136,5.82629,982.5,50.81462],[60.6,6.1,945,52],[60.55261,6.38952,908.16667,49.87939],[60.55327,6.70002,871.33333,51.75616],[60.70753,6.99653,834.5,57.07297],[60.90443,7.28858,797.66667,60.85905],[60.96741,7.5992,760.83333,59.93075],[60.97,7.9,724,57],[60.97247,8.20102,701.5,59.26033],[60.91695,8.49906,679,64.15406],[60.75844,8.77024,656.5,66.18359],[60.65806,9.04941,634,63.2881],[60.61352,9.32486,611.5,59.51681],[60.5,9.55,589,60],[60.33825,9.7201,575.16667,63.98619],[60.16856,9.89295,561.33333,64.06448],[59.97516,10.03341,547.5,59.60911],[59.72788,10.08426,533.66667,55.69888],[59.5068,10.15731,519.83333,56.76076],[59.35,10.3,506,61],[59.22466,10.45771,498.33333,61.40373],[59.11023,10.61863,490.66667,57.88515],[59.07487,10.81699,483,56.22595],[59.07286,11.03531,475.33333,60.16881],[58.98686,11.22353,467.66667,66.52714],[58.85,11.4,460,69],[58.69787,11.60462,451.5,63.8988],[58.49704,11.80017,443,62.26747],[58.2171,11.92497,434.5,66.24044],[57.96914,12.08575,426,70.94641],[57.78628,12.29644,417.5,70.67495],[57.6,12.45,409,66],[57.42219,12.55185,403,65.38866],[57.27182,12.66047,397,69.54733],[57.13356,12.75841,391,72.90888],[56.9709,12.78502,385,70.88004],[56.81398,12.81584,379,65.55536],[56.68,12.9,373,63],[56.53979,12.99941,366.655,66.6719],[56.38142,13.09579,360.31,68.29949],[56.26202,13.23107,353.965,64.63063],[56.18361,13.39123,347.62,59.02886],[56.08716,13.50032,341.275,57.18607],[56,13.57,334.93,60],[55.94989,13.61989,334.29583,63.59463],[55.92222,13.6458,333.66167,62.0046],[55.9059,13.64926,333.0275,59.43692],[55.9008,13.64566,332.39333,61.76456],[55.90312,13.64577,331.75917,68.96759],[55.9,13.64884,331.125,74.744],[55.85,13.66586,329.2225,75.84022],[55.8,13.68651,327.36405,90.05158],[55.75,13.70753,325.65,112.45669],[55.7,13.72193,323.98,127.21896],[55.65,13.72818,322.31,121.58538],[55.6,13.73252,320.591,103.31137],[55.55,13.74486,318.6375,85.99528],[55.5,13.75471,316.635,79.09999],[55.45,13.75886,314.6325,77.29474],[55.4,13.75951,312.63,73.42299],[55.35,13.72022,311.35,64.12328],[55.3,13.68895,310.07,55.16223],[55.25,13.66589,308.79,53.46926],[55.2,13.64936,307.51,65.87005],[55.15,13.63772,306.23,87.80034],[55.1,13.63319,304.93605,108.82042],[55.05,13.6413,303.475,116.21711],[55,13.65617,302,110.0208],[54.95,13.67144,300.525,101.59528],[54.9,13.6824,299.05,101.43475],[54.85,13.68921,297.575,105.64024],[54.8,13.69767,296.1169,101.03798],[54.75,13.7222,294.75875,81.42206],[54.7,13.74581,293.4175,57.85139],[54.65,13.76414,292.07625,46.82436],[54.6,13.7793,290.735,53.46717],[54.55,13.79722,289.39375,69.19589],[54.5,13.82096,288.0525,80.98309],[54.45,13.84923,286.71125,86.06211],[54.4,13.87556,285.40017,89.2923],[54.35,13.88923,284.2125,96.74349],[54.3,13.90167,283.055,108.86247],[54.25,13.91756,281.8975,119.85256],[54.2,13.93312,280.74,120.83793],[54.15,13.94305,279.5825,107.52598],[54.1,13.94319,278.425,84.26157],[54.05,13.93604,277.2675,66.15306],[54,13.92491,276.15704,61.97922],[53.95,13.90592,275.418,67.89408],[53.9,13.88198,274.726,69.79142],[53.85,13.85383,274.034,63.34947],[53.8,13.82536,273.342,58.37969],[53.75,13.80356,272.65,69.00247],[53.7,13.79086,271.958,92.38637],[53.65,13.78586,271.266,114.87133],[53.6,13.78578,270.574,121.35438],[53.55,13.78954,269.882,114.40363],[53.5,13.7991,269.19,102.91947],[53.45,13.83243,268.44929,95.43583],[53.4,13.86801,267.70857,92.36951],[53.35,13.89945,266.96786,88.35446],[53.3,13.92385,266.22714,78.22443],[53.25,13.94359,265.48643,62.25475],[53.2,13.96193,264.74571,48.41811],[53.15,13.9787,264.005,48.0302],[53.1,13.99101,263.26429,64.97353],[53.05,13.99823,262.52357,88.52263],[53,14.00448,261.78286,102.4597],[52.95,14.01526,261.04214,102.03314],[52.9,14.03211,260.30143,98.40952],[52.85,14.05148,259.56071,103.98928],[52.8,14.06919,258.82532,115.91925],[52.75,14.08198,258.18714,118.97547],[52.7,14.09512,257.55429,103.99723],[52.65,14.10861,256.92143,78.89275],[52.6,14.11771,256.28857,59.60941],[52.55,14.11703,255.65569,54.68423],[52.5,14.1056,255.01878,60.47818],[52.45,14.08756,254.37456,68.11302],[52.4,14.06709,253.72407,72.12451],[52.35,14.04467,253.06838,73.49565],[52.3,14.01864,252.40843,78.06046],[52.25,13.99024,251.74516,91.34114],[52.2,13.96509,251.07943,111.33363],[52.15,13.94909,250.41207,126.18133],[52.1,13.9427,249.74357,123.56673],[52.05,13.93065,249.06944,104.5148],[52,13.92111,248.39622,84.3462],[51.95,13.91512,247.72483,76.77935],[51.9,13.9148,247.05587,79.00194],[51.85,13.91905,246.38986,76.85152],[51.8,13.92241,245.72723,63.93752],[51.75,13.91961,245.06838,50.40744],[51.7,13.91036,244.41363,51.05301],[51.65,13.89863,243.76323,68.6935],[51.6,13.88755,243.11737,92.12648],[51.55,13.87615,242.47617,108.17137],[51.5,13.86207,241.83976,112.26814],[51.45,13.84758,241.2095,108.62743],[51.4,13.83635,240.58335,104.44107],[51.35,13.83258,239.96117,104.01575],[51.3,13.83526,239.34283,105.03983],[51.25,13.8395,238.72817,99.5142],[51.2,13.8417,238.11695,81.89068],[51.15,13.84252,237.50889,58.44585],[51.1,13.84381,236.90365,45.04329],[51.05,13.84392,236.30083,51.60151],[51,13.83755,235.7,70.47935],[50.95,13.82085,235.1,84.39077],[50.9,13.7955,234.5,86.07203],[50.85,13.76689,233.9,85.14809],[50.8,13.73722,233.3,94.22013],[50.75,13.7053,232.7,112.07069],[50.7,13.67096,232.1,124.72718],[50.65,13.63852,231.5,121.0174],[50.6,13.61359,230.9,103.14461],[50.55,13.60118,230.3,83.23444],[50.5,13.60216,229.7,74.85206],[50.45,13.61451,229.1,85.37535],[50.4,13.63076,228.5,102.30374],[50.35,13.64248,227.9,99.50649],[50.3,13.65924,227.3,74.81734],[50.25,13.68208,226.7,53.66119],[50.2,13.70196,226.1,44.94945],[50.15,13.71179,225.5,40.06226],[50.1,13.71398,224.9,32.60531],[50.05,13.71561,224.3,26.23351],[50,13.72,223.7,24],[49.95,13.72439,223.1,22.24287],[49.9,13.72602,222.5,29.40515],[49.85,13.72823,221.9,43.75044],[49.8,13.73848,221.3,57.32157],[49.75,13.76193,220.7,60.89472],[49.7,13.79539,220.1,53.32139],[49.65,13.82842,219.5,46.36391],[49.6,13.8515,218.9,51.75173],[49.55,13.87182,218.3,68.58116],[49.5,13.89155,217.7,87.0765],[49.45,13.91334,217.1,98.76197],[49.4,13.92842,216.5,101.56788],[49.35,13.93452,215.9,100.99776],[49.3,13.93475,215.3,105.04111],[49.25,13.93382,214.7,114.33264],[49.2,13.93282,214.1,118.33226],[49.15,13.92874,213.5,105.74728],[49.1,13.922,212.9,79.5255],[49.05,13.91853,212.3,57.14839],[49,13.9237,211.7,52.85991],[48.95,13.93921,211.10276,62.91703],[48.9,13.96158,210.51248,71.73189],[48.85,13.99936,209.92531,71.21459],[48.8,14.03705,209.33999,68.80762],[48.75,14.07613,208.75495,76.3318],[48.7,14.11724,208.16871,95.20826],[48.65,14.1568,207.57989,115.15999],[48.6,14.1899,206.98732,124.60747],[48.55,14.21555,206.3899,119.28493],[48.5,14.23798,205.78672,103.75823],[48.45,14.26218,205.17696,87.47369],[48.4,14.28801,204.56223,78.5923],[48.35,14.28787,203.99943,77.34253],[48.3,14.28598,203.44672,75.29995],[48.25,14.28655,202.90202,65.0587],[48.2,14.29359,202.36527,51.52622],[48.15,14.30679,201.83629,49.50355],[48.1,14.32086,201.31476,67.03317],[48.05,14.33038,200.80022,93.9397],[48,14.33422,200.2921,111.29995],[47.95,14.33452,199.78968,111.50958],[47.9,14.33171,199.29212,104.34777],[47.85,14.32241,198.79844,102.86439],[47.8,14.30291,198.30754,107.84377],[47.75,14.27426,197.81818,108.89092],[47.7,14.24236,197.32898,97.78312],[47.65,14.21283,196.83846,77.21679],[47.6,14.18691,196.34497,57.56824],[47.55,14.16294,195.84677,48.68894],[47.5,14.1414,195.34192,54.09092],[47.45,14.12647,194.82847,68.68609],[47.4,14.12198,194.31273,81.95293],[47.35,14.12139,193.84833,86.70989],[47.3,14.12488,193.38667,86.87866],[47.25,14.12802,192.925,93.55355],[47.2,14.13063,192.46333,110.42622],[47.15,14.13495,192.00167,125.74588],[47.1,14.14075,191.54,123.55065],[47.05,14.14403,191.07833,102.56776],[47,14.14124,190.61667,78.47738],[46.95,14.13391,190.155,67.03387],[46.9,14.12756,189.69333,68.38759],[46.85,14.1263,189.23167,70.5381],[46.8,14.1289,188.76888,65.70377],[46.75,14.1226,188.28667,58.50846],[46.7,14.1171,187.80333,59.1033],[46.65,14.11626,187.32,72.17961],[46.6,14.12246,186.83667,93.59031],[46.55,14.13281,186.35333,113.2806],[46.5,14.1409,185.87,121.49482],[46.45,14.1418,185.38667,114.89013],[46.4,14.13688,184.90333,102.36251],[46.35,14.12814,184.42,93.74595],[46.3,14.11448,183.93667,93.46956],[46.25,14.0931,183.45333,91.66874],[46.2,14.06186,182.96979,79.07064],[46.15,14.01467,182.48375,57.88203],[46.1,13.96702,181.9975,45.07998],[46.05,13.92358,181.51125,51.05714],[46,13.88441,181.025,71.60294],[45.95,13.84771,180.53875,89.62151],[45.9,13.81431,180.0525,96.63614],[45.85,13.7882,179.56625,96.90119],[45.8,13.7728,179.07722,100.48167],[45.75,13.76619,178.57875,109.29252],[45.7,13.76083,178.0775,117.39497],[45.65,13.75202,177.57625,115.29634],[45.6,13.74136,177.075,101.34631],[45.55,13.73077,176.57375,79.53483],[45.5,13.71904,176.0725,60.94366],[45.45,13.70278,175.57125,54.76409],[45.4,13.68064,175.0732,61.2017],[45.35,13.65419,174.65333,70.52868],[45.3,13.63085,174.23667,72.39025],[45.25,13.6128,173.82,69.41266],[45.2,13.5985,173.40333,74.73772],[45.15,13.58496,172.98667,94.22282],[45.1,13.5726,172.57,117.4545],[45.05,13.56439,172.15333,127.06599],[45,13.5605,171.73667,117.1613],[44.95,13.5562,171.32,99.40954],[44.9,13.54539,170.90333,86.74794],[44.85,13.52478,170.48667,82.94808],[44.8,13.49728,170.05993,80.39564],[44.75,13.46473,169.585,72.98135],[44.7,13.42564,169.1,60.99868],[44.65,13.37832,168.615,51.9859],[44.6,13.32299,168.13,52.89003],[44.55,13.26427,167.645,69.00799],[44.5,13.20904,167.16,91.65643],[44.45,13.15951,166.675,109.62251],[44.4,13.11469,166.19,112.2475],[44.35,13.07245,165.705,105.61687],[44.3,13.03432,165.22,101.56813],[44.25,13.00434,164.735,106.34474],[44.2,12.98194,164.25,109.80265],[44.15,12.96226,163.765,99.94425],[44.1,12.93991,163.28,76.14259],[44.09653,12.94168,163.11833,76.9211],[44.09778,12.9501,162.95667,71.6556],[44.09626,12.96006,162.795,63.2023],[44.08445,12.95993,162.63333,58.18924],[44.05486,12.95259,162.47167,58.6749],[44,12.94,162.31,60],[43.91833,12.90889,160.75833,60.67229],[43.82095,12.84184,159.20667,59.08169],[43.69656,12.79972,157.655,61.42779],[43.54825,12.795,156.10333,69.45271],[43.40267,12.76103,154.55167,77.67937],[43.26,12.72,153,80],[43.1091,12.71185,150.5,78.84587],[42.9495,12.70654,148,83.77258],[42.78704,12.64315,145.5,94.75284],[42.61787,12.59899,143,103.8406],[42.43995,12.62576,140.5,104.95316],[42.26,12.65,138,102],[42.07039,12.66054,134.83333,107.91538],[41.87952,12.71931,131.66667,119.19858],[41.69166,12.81951,128.5,125.72525],[41.48701,12.85108,125.33333,122.76497],[41.28241,12.86122,122.16667,117.4026],[41.1,12.92,119,120],[40.92341,12.98194,115.66667,127.56095],[40.73118,13.01594,112.33333,127.61464],[40.56043,13.08502,109,118.49268],[40.42966,13.21611,105.66667,110.03826],[40.29698,13.31914,102.33333,111.24575],[40.17,13.4,99,119],[40.08988,13.50507,97.66667,117.92326],[40.0457,13.62157,96.33333,109.22412],[39.97576,13.71833,95,103.83063],[39.90443,13.81584,93.66667,108.76322],[39.85922,13.93647,92.33333,118.26772],[39.78,14.05,91,121],[39.65363,14.1455,88.16667,114.24242],[39.52592,14.2687,85.33333,113.08795],[39.40662,14.42599,82.5,122.37545],[39.24009,14.52348,79.66667,133.87209],[39.04287,14.57798,76.83333,136.40945],[38.86,14.65,74,130],[38.66098,14.70071,70.66667,131.8566],[38.43033,14.67896,67.33333,143.84231],[38.19407,14.6713,64,155.18072],[37.97602,14.75079,60.66667,155.33472],[37.77074,14.81363,57.33333,147.50238],[37.59,14.86,54,145],[37.46261,14.9592,51.33333,156.55485],[37.3796,15.09201,48.66667,164.15774],[37.27203,15.20032,46,159.03336],[37.15557,15.3022,43.33333,148.21726],[37.07054,15.43786,40.66667,146.0159],[36.96,15.56,38,156],[36.80005,15.63704,35.33333,161.18429],[36.63104,15.72198,32.66667,153.32359],[36.47527,15.85223,30,142.99799],[36.2904,15.93463,27.33333,144.3513],[36.08607,15.98098,24.66667,157.20884],[35.91,16.08,22,167],[35.74192,16.22303,18.33333,160.73289],[35.53091,16.35977,14.66667,155.34083],[35.33022,16.51399,11,164.23624],[35.20961,16.72577,7.33333,183.35011],[35.10379,16.90161,3.66667,195.52575],[35,17,0,192]],fjord:[[35,17,0,0],[34.1,17.83,.46,56],[33.5,19.65,.74,121],[32,22,.98,210],[29.35,22.6,1.18,271],[25,22,1.53,296],[21.1,22.65,1.21,291],[18.5,22.05,1.34,249],[16,23,1.71,203],[13.55,25,2.03,170],[12,28,2.59,139],[12.7,31.1,3.6,116],[11.9,35.4,4.15,127]],summits:[[0,2.36,4402.91667],[6.5,-2.61,4077.41667],[13,2.76625,4141.08333],[19.5,-2.65,4687.58333],[26,2.43,4234.58333],[32.5,-2.42,4130.33333],[39,2.54,4346.25],[45.5,-2.82,4704.75],[52,2.57,4361.58333],[58.5,-2.46,4371.66667],[65,2.68,4248.58333],[71.5,-2.52,4437.66667]]};function t1(s,e){let t=document.createElement("canvas"),n=t.getContext("2d"),i=s.name.length==1?161:113,r=s.name.length==1?164:94,o=s.name.length*r+78;t.width=408,t.height=o*2,n.scale(2,2);let a=9986,c=()=>((a=Math.imul(a,1664525)+1013904223|0)>>>0)/4294967296;function l(d,m,v,g){n.save(),n.translate(d,m),n.rotate([-.023,.03,-.064,-.013,.042,-.03][g]),n.font=i+"px Summit",n.textAlign="center",n.textBaseline="middle";let p=n.measureText(v),x=(p.actualBoundingBoxLeft-p.actualBoundingBoxRight)*.5,_=(p.actualBoundingBoxAscent-p.actualBoundingBoxDescent)*.5,y=n.createLinearGradient(-19,-50,8,54);y.addColorStop(0,"#0a192e"),y.addColorStop(.38,"#13263c"),y.addColorStop(1,"#203c56"),n.fillStyle=y,n.strokeStyle="rgba(255,232,179,.9)",n.lineWidth=1.7,n.strokeText(v,x,_),n.fillText(v,x,_),n.globalCompositeOperation="source-atop";for(let M=0;M<550;M++)n.fillStyle="rgba(254,202,118,"+(.035+c()*.45)+")",n.fillRect(c()*132-66,c()*108-54,c()*1.75,.32+c()*1.54);n.restore()}[...s.name].forEach((d,m)=>l(116+[0,-4,3,-2,0,-3][m],28+r*(.54+m),d,m)),n.save(),n.translate(34,37),n.rotate(Math.PI/2),n.font="bold 14px Georgia,serif",n.fillStyle="#16273e";let h=s.en.toUpperCase(),u=0,f=3.55;n.scale(Math.min(1,(o-107)/(n.measureText(h).width+f*h.length)),1);for(let d of h)n.fillText(d,u,0),u+=n.measureText(d).width+f;n.restore(),n.save(),n.translate(29,o-60),n.rotate(-.052),n.fillStyle="#aa3123",n.beginPath(),n.roundRect(-17,-30,34,59,4),n.fill(),n.strokeStyle="#ffebbf",n.lineWidth=1.4,n.strokeRect(-14,-27,28,53),n.fillStyle="#fff4da",n.font="bold 22px STKaiti,KaiTi,serif",n.textAlign="center",n.fillText("環",0,-4),n.fillText("論",0,20),n.globalCompositeOperation="destination-out";for(let d=0;d<174;d++)n.fillRect((c()-.5)*35,(c()-.5)*61,c()*1.35,c()*2);return n.restore(),t}function Df(s,e,t,n){let i=document.createElement("div");i.id="writing",e.append(i);let{clamp:r,smoothstep:o}=s.MathUtils,a=!1,c=null,l=0,h=Pi.summits.map(([m,v,g],p)=>({pos:new s.Vector3(m,g*.001,v),p:new s.Vector3,id:p,name:window.RINGS[p].name}));function u(m){let v=document.createElement("button");v.className="inscription",v.setAttribute("aria-label","查阅"+m.name),v.setAttribute("aria-haspopup","dialog");let g=window.RINGS[m.id];v.append(t1(g,m.id)),v.onclick=()=>{n(),t(`<small>${g.en}　·　${Math.round(m.pos.y*1e3)} m</small><h2>${g.name}</h2><p>${g.def}</p><p>${g.example}</p><p>${g.idea}</p><button class="action" data-go="p${m.id}">环绕这座山　↗</button>`)};let p=document.createElement("div");p.className="pin",p.innerHTML="<b></b><i></i>",i.append(p,v),m.tag=v,m.pin=p}function f(){c&&(c.pin.hidden=c.tag.hidden=!0),c=null}function d(m,v,g,p){let x=m?.cam;if(!x||x.position.y<2.1||!m.manual&&v!=="flight"&&!/^p\d/.test(v)){f();return}if(!a){l||(l=1,document.fonts.load("48px Summit","环").then(()=>a=!0).catch(()=>a=!0));return}let _=innerWidth,y=innerHeight,M=null,w=1/0;for(let G of h){if(v[0]==="p"&&!m.manual&&G.id!==+v.slice(1))continue;let ce=G.pos.distanceTo(x.position);if(ce>21)continue;let ie=G.p.copy(G.pos).project(x),ge=.5+.5*ie.x,he=.5-.5*ie.y;if(ie.z<0||ie.z>1||ge<.035||ge>.965||he<.105||he>.79)continue;let re=Math.hypot((ge-.5)*1.26,he-.37)+.024*ce-(c===G?.109:0);if(re>=w)continue;let pe=!0;for(let X=1;X<45;X++){let K=X/46,be=x.position;if(m.ground(be.x+(G.pos.x-be.x)*K,be.z+(G.pos.z-be.z)*K)>be.y+(G.pos.y-be.y)*K+.035){pe=!1;break}}pe&&(M=G,w=re,G.x=ge*_,G.y=he*y,G.d=ce)}if(!M){f();return}let S=M;c!==S&&(f(),c=S,S.tag||u(S),S.side=S.x>_*.64?-1:S.x<_*.36?1:S.id%2?-1:1,S.pin.hidden=S.tag.hidden=!1,S.since=g+(v==="flight"&&g<1&&!p?.9:0)),p&&(S.since=Math.min(S.since,g-1.3));let T=g-S.since,b=p?1:o(T,0,v==="flight"&&g>12?.7:1.27),E=p?1:o(T,0,.42)*(1-o(S.d,16.5,21))*o(S.y/y,.105,.155),C=Math.min(y*.154,_*(_/y<.82?.195:.121))*(S.name.length===1?1.35:1),D=C*S.tag.firstChild.height/S.tag.firstChild.width,O=Math.min(C*1.46,_*.234),q=r(S.x+O*S.side,C*.63,_-C*.63),B=r(S.y+D*.24,.143*y+.5*D,.801*y-.5*D),J=E*o(Math.abs(S.x-q)/C,.51,.87);S.tag.style.width=C+"px",S.tag.style.opacity=J,S.tag.style.pointerEvents=J>.34?"auto":"none",S.tag.style.transform=`translate3d(${q}px,${B}px,0) translate(-50%,-50%)`,S.tag.style.maskImage=b===1?"none":`linear-gradient(172deg,black ${b*138-26}%,transparent ${b*138-10}%)`,S.pin.style.transform=`translate3d(${S.x}px,${S.y}px,0)`,S.pin.style.opacity=J;let ae=q-S.x-(S.side>0?.478:-.37)*C,Y=B-S.y-.31*D;return S.pin.firstElementChild.style.transform=`rotate(${Math.atan2(Y,ae)}rad) scaleX(${Math.hypot(ae,Y)*Math.min(1,b*4)})`,J>.2?S.name:null}return{draw:d,clear:f}}var n1=[[0,57.65,4.36,-.31,85,-5,0,52],[2.7,59.25,4.58,.06,116,-9,-4,54],[5.2,60.84,4.38,1.33,151,-24,-5,59],[7.2,61.48,3.94,2.96,174,-47,-2,64],[8.8,61.58,3.27,3.96,179,-54,0,70],[10,61.6,2.8,4.4,181,-55,1,72],[11.2,61.55,2.18,5.16,186,-40,3,69],[12.8,61.36,1.72,6.22,191,-24,1,64],[15.4,60.58,1.19,9.39,203,-17,5,60],[21.2,55.84,.98,13.56,261,-12,2,55],[23.45,53.17,.931,13.9,274,-17,1,55],[25.4,51.7,.809,13.913,275,-26,1,58],[27.2,50.9,.641,13.776,277,-26,3,58],[29.5,50.49,.455,13.611,260,-27,-2,61],[32,50.24,.354,13.691,257,-34,-3,63],[34,50.113,.288,13.713,270,-28,0,62],[49,48.65,.656,14.23,277,-18,4,57],[52.4,46.23,.744,13.998,288,-11,0,58],[55.8,43.06,.558,12.77,269,-11,-4,57],[57.9,41.83,.389,12.744,284,-17,1,56],[59.4,41.334,.295,12.651,306,-29,4,55],[61.1,41.147,.224,12.586,331,-45,5,55],[62.5,41.106,.184,12.563,347,-58,2,55],[63.9,41.1,.164,12.554,360,-54,0,54],[65.5,41.09988,.155,12.5543,364,-33,0,52],[67.3,41.09976,.14831,12.5544,370,-7.5,0,52],[71,41.09979,.14833,12.55164,362,3.4,0,52],[74,41.10026,.14833,12.547,361,5.1,0,52],[77,41.10009,.14835,12.5412,369,5.9,0,53],[79,41.10005,.151,12.5397,358,1,1,54],[81.6,41.1,.164,12.535,334,-17,3,56],[83.3,41.084,.194,12.522,292,-30,5,57],[85.6,40.857,.342,12.78,232,-21,4,57],[88.4,40.04,.41,13.64,220,-10,-1,57],[91.5,37.69,.334,14.8,232,-9,2,56],[94.9,35,.196,17,206,-7,-3,57],[97.6,34.1,.136,17.83,199,-5,0,58],[99.8,33.5,.091,19.65,202,-3,1,58],[103,32,.051,22,242,-2,5,57],[106,29.35,.039,22.6,275,-1,1,55],[109.6,25,.049,22,268,-2,-2,54],[113.2,21.1,.144,22.65,277,-6,3,55],[116,18.51,.159,22.04,306,-8,3,52],[118,17.77,.095,21.24,314,-10,1,50],[120,17.533,.04,21.01,299,-12,0,49],[123,17.465,.015,20.932,263,-6,-1,50],[126,17.439,.012,20.975,319,-6,3,51],[128.6,17.394,.018,20.99,369,-9,4,54],[131,17.298,.082,21.04,461,-14,7,57],[134,16.47,.205,22.52,580,-9,6,56],[137,13.55,.19,25,565,-6,-2,57],[140,12,.153,28,534,-3,-2,56],[143,12.7,.31,31.1,487,-8,-3,56],[146,16,.651,34.5,468,-9,-4,57],[149,20.83,.821,36.45,459,-15,-1,56],[151.9,22.856,.567,36.57,439,-21,2,56],[154.6,23.76,.217,36.66,407,-35,4,55],[157.2,23.946,.086,36.485,364,-28,1,54],[160,23.969,.097,36.164,351,-23,0,54],[163.1,23.852,.184,35.9,382,-35,-3,55],[166.6,23.988,.46,35.582,368,-77,0,52],[168.5,24.02,.524,35.51,358,-86,0,51],[171.3,23.872,.657,35.383,285,-54,2,54],[174,23.267,.751,35.597,249,-21,4,57],[177,21.24,.658,36.279,252,-8,2,58],[181,16.47,.38,37.616,244,-6,-2,56],[184.5,14.581,.201,38.281,215,-6,-4,54],[188,14.053,.057,38.706,190,-3,-2,52],[191,14,.016,38.946,181,3,0,51],[194,14,.0088,39,175.073,6.704,0,51]],is=33;function iu(s){return s<15.4?s:s<46.2?15.4+(s-15.4)*5.8/30.8:s<59?s-25:s<82?34+(s-59)*15/23:s-is}var li=n1.map(([s,...e])=>[s<21.2?s:s+(s<49?25:is),...e]);li.push([17.55,59.727,.81,10.756,220,-21,4,60],[19.8,59.265,.597,11.19,228,-23,1,59],[21.6,59.138,.5152,11.316,231,-24,0,58],[23,59.113,.4908,11.341,233,-19,-1,55],[24.4,59.1035,.48485,11.348,234,-13,0,52],[26.4,59.1,.48423,11.35,236,-10,0,51],[29.2,59.093,.48349,11.354,242,-7,1,52],[30.8,59.081,.484,11.361,245,-5,1,55],[32.8,59.031,.487,11.385,252,-13,1,58],[34.7,58.925,.47095,11.407,252,-15,-3,58],[36,58.871,.4634,11.413,239,-12,-3,58],[38,58.841,.4611,11.419,222,-9,-1,58],[39,58.817,.46055,11.437,218,-8,0,59],[40.25,58.79,.462,11.48,217,-6,0,59],[42,58.66,.5,11.63,223,-11,1,59],[43.5,58.19,.679,12.1,237,-16,-1,58],[61.6,50.049,.238,13.689,293,-15,2,58],[64.1,50.012,.2278,13.676,278,-11,0,54],[66.2,50.001,.22652,13.6742,268,-10,0,54],[69.3,49.987,.22594,13.6738,254,-9,0,54],[71.8,49.973,.22557,13.68,229,-7,0,55],[74.4,49.945,.22515,13.712,242,-4,0,59],[76.6,49.902,.22565,13.73,257,-2,-1,59],[78.5,49.825,.237,13.732,260,-6,-2,60],[80.4,49.576,.329,13.85,256,-14,2,58]);li.sort((s,e)=>s[0]-e[0]);var ss={flight:-53,dive:0,estuary:92+is,fjord:104+is,moon:194+is},su=86,ru=ss.moon+su,Yn=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),Lf=s=>s<0?"flight":s<24?"dive":s<55?"valley":s<87?"forest":s<113.6?"fjord":s<132?"hall":s<149?"fjord":s<176?"lagoon":s<186?"fjord":"moon",Uf=s=>s<6?"云端 · 穿云山口":s<10?"云顶俯冲":s<12?"穿过云层":s<19?"冰川山口":s<26?"克罗萨河谷":s<36?"克罗萨 · 俯瞰河洲":s<45?"克罗萨 · 贴水入谷":s<55?"克罗萨 · 下游":s<87?"山麓森林":s<98?"冲积河口":s<115?"峡湾":s<133?"数学庇护所 · 01B":s<147?"峡湾 · 外海":s<164?"环礁浅海":s<175?"蓝洞":s<187?"日落 · 外海":s<207?"月下星河":"循星带登月";function Nf(s){let e=[[-53,6.52],[-37,6.92],[0,7.56],[12,8.38],[40,11.72],[74,12.7],[124,14.75],[165,15.7],[174,17.43],[185,19.26],[193,22]],t=1;for(;t<e.length-1&&e[t][0]<s;)t++;let[n,i]=e[t-1],[r,o]=e[t];return i+(o-i)*Math.min(1,Math.max(0,(s-n)/(r-n)))}function Ff(s){let e=li.map((i,r)=>i.map((o,a)=>{let c=li[r-1],l=li[r+1];if(!l)return 0;if(!c)return(l[a]-o)/(l[0]-i[0]);let h=(o-c[a])/(i[0]-c[0]),u=(l[a]-o)/(l[0]-i[0]);return h*u>0?2*h*u/(h+u):0})),t=new s.Euler(0,0,0,"YXZ"),n=Math.PI/180;return(i,r)=>{let o=0;for(;o<li.length-2&&r>li[o+1][0];)o++;let a=li[o],c=li[o+1],l=c[0]-a[0],h=Math.min(1,Math.max(0,(r-a[0])/l)),u=f=>a[f]+Yn(h)*(c[f]-a[f])+l*h*(1-h)*((1-h)*e[o][f]-h*e[o+1][f]);i.position.set(u(1),u(2),u(3)),i.quaternion.setFromEuler(t.set(n*u(5),-n*u(4),n*u(6),"YXZ")),i.fov=u(7)+Math.max(0,1.25-i.aspect)*30}}var qs=`
 uniform int inlay;
 float surveyEdge(vec3 p, float distanceM){
   if(inlay==1){
     float outer=max(abs(p.x)/5150.,abs(p.z)/4750.);
     return max(smoothstep(.774,1.,outer),smoothstep(2410.,3480.,distanceM));
   }
   return max(smoothstep(52.,75.,length(p.xz+vec2(0.,10.))),smoothstep(114.,205.,distanceM));
 }
`;function zf(s,e){let t=["valley","forest","lagoon"].map(d=>({id:d,origin:new s.Vector3(...ci[d]),p:new s.Vector3})),n={position:new s.Vector3,quaternion:new s.Quaternion,fov:52},i=new s.OrthographicCamera(-1,1,1,-1,0,1),r={normalView:{value:new s.Matrix3},pixelRay:{value:new s.Vector2},surveyEye:{value:new s.Vector3},clipPlanes:{value:new s.Vector4},surveyRGB:{value:null},surveyZ:{value:null},inlay:{value:0}},o=new s.ShaderMaterial({uniforms:r,transparent:!0,depthWrite:!0,depthTest:!0,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:qs+`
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
    }`}),a=new s.Mesh(new s.PlaneGeometry(2,2),o);a.frustumCulled=!1;function c(d){let m;for(let v of t){let{x:g,y:p,z:x}=v.p.copy(d).sub(v.origin).multiplyScalar(1e3);v.id==="valley"?(v.range=Math.hypot(Math.max(0,Math.abs(g)-5150),Math.max(0,Math.abs(x)-4750),Math.max(0,p-1950)),v.edge=Math.max(Math.abs(g)/5150,Math.abs(x)/4750),v.edge<1&&p<1940&&(m=v)):v.id==="forest"?(v.edge=Math.hypot(g,x+10)/75,v.range=Math.hypot(g,p,x+10),v.edge<1&&p<110&&(m=v)):Math.abs(g)<1050&&x>=-1730&&x<305&&p<1e3&&(m=v)}return m}function l(d,m,v){let g=c(d),p=g&&v[g.id];if(!p)return m;let x=p.surface(g.p.x,g.p.z)*.001+g.origin.y;return g.id==="lagoon"?Math.max(m,x):x+(m-x)*Yn((g.edge-.8)*5)}function h(d,m,v){let g=t.find(p=>p.id===d);v.position.copy(g.origin).addScaledVector(m.position,.001),v.quaternion.copy(m.quaternion),v.fov=m.fov}function u(d){let m=r.clipPlanes.value;m.z=d.near*1e3,m.w=d.far*1e3;let v=e.autoClear;e.autoClear=!1,e.render(a,i),e.autoClear=v}function f(d,m,v,g,p,x,_){let[y,M]=t,w=y.range<3485&&m.valley?y:M.range<281&&m.forest?M:null,S=d.coast.inlay.value=r.inlay.value=w?w===y?1:2:0;if(!S)return null;let T=m[w.id],{width:b,height:E}=e.domElement;w.target||(w.target=new s.WebGLRenderTarget(b,E,S===1?{colorSpace:s.SRGBColorSpace,depthBuffer:!1}:{depthTexture:new s.DepthTexture(b,E,s.UnsignedIntType)}));let C=w.target;(C.width!==b||C.height!==E)&&C.setSize(b,E),n.position.copy(w.p),n.quaternion.copy(v.quaternion),n.fov=v.fov;let D=e.getRenderTarget();e.setRenderTarget(C),e.setClearColor(0,0),S===1?T.draw(g,0,p,n,_):T.draw(g,x,0,0,p.hour,n),e.setRenderTarget(D);let O=T.cam;return r.surveyRGB.value=C.texture,r.surveyZ.value=S===1?T.depth():C.depthTexture,u.near=O.near*.001,r.surveyEye.value.copy(O.position),r.clipPlanes.value.set(O.near,O.far,0,0),r.normalView.value.setFromMatrix4(O.matrixWorld),r.pixelRay.value.set(1/O.projectionMatrix.elements[0],1/O.projectionMatrix.elements[5]),u}return{measure:c,toWorld:h,detail:f,floor:l,patches:t}}function Of(s,e){let t=new s.Euler(0,0,0,"YXZ"),n=new s.Vector3,i=new s.Vector3,r=i.clone();function o(){t.setFromQuaternion(e.quaternion,"YXZ"),n.set(0,0,0)}function a(c,l,h){let{keys:u,dx:f,dy:d,pulse:m,dt:v}=c,g=w=>Number(u.has(w));t.y+=f+v*(g("ArrowLeft")-g("ArrowRight")),t.x=s.MathUtils.clamp(t.x+d+(g("ArrowUp")-g("ArrowDown"))*v,-Math.PI/2,Math.PI/2),t.z*=Math.exp(-3.8*v),e.quaternion.setFromEuler(t);let p=e.position,x=Math.max(0,p.y-l),M=(h==="forest"||h==="hall"?Math.min(.16,.0024+x*.42):Math.min(2.34,.007+x*.77))*(g("ShiftLeft")||g("ShiftRight")?4:1);i.set(0,0,-1).applyQuaternion(e.quaternion).multiplyScalar(g("KeyW")-g("KeyS")+m),r.set(1,0,0).applyQuaternion(e.quaternion),i.addScaledVector(r,g("KeyD")-g("KeyA")),i.y+=g("KeyE")-g("KeyQ"),n.lerp(i.multiplyScalar(M),1-Math.exp(-v*6)),p.addScaledVector(n,v),p.x=s.MathUtils.clamp(p.x,-11,83),p.z=s.MathUtils.clamp(p.z,-11,47.7),p.y=Math.min(p.y,9)}return{take:o,steer:a}}var ri={};Q0(ri,{ACESFilmicToneMapping:()=>Rd,AddEquation:()=>yi,AddOperation:()=>Ad,AdditiveAnimationBlendMode:()=>Zh,AdditiveBlending:()=>Oh,AgXToneMapping:()=>Id,AlphaFormat:()=>Xh,AlwaysCompare:()=>Xd,AlwaysDepth:()=>Xa,AlwaysStencilFunc:()=>Rl,AmbientLight:()=>La,AnimationAction:()=>Wa,AnimationClip:()=>$i,AnimationLoader:()=>Zl,AnimationMixer:()=>ah,AnimationObjectGroup:()=>oh,AnimationUtils:()=>Yl,ArcCurve:()=>$o,ArrayCamera:()=>ka,ArrowHelper:()=>Ih,AttachedBindMode:()=>Cl,Audio:()=>Ga,AudioAnalyser:()=>rh,AudioContext:()=>Xr,AudioListener:()=>ih,AudioLoader:()=>th,AxesHelper:()=>Dh,BackSide:()=>en,BasicDepthPacking:()=>zd,BasicShadowMap:()=>Kp,BatchedMesh:()=>Wo,Bone:()=>Ar,BooleanKeyframeTrack:()=>$n,Box2:()=>xh,Box3:()=>Vt,Box3Helper:()=>Rh,BoxGeometry:()=>qi,BoxHelper:()=>Ch,BufferAttribute:()=>St,BufferGeometry:()=>ft,BufferGeometryLoader:()=>Ba,ByteType:()=>Gh,Cache:()=>kn,Camera:()=>Ss,CameraHelper:()=>Th,CanvasTexture:()=>ql,CapsuleGeometry:()=>Zo,CatmullRomCurve3:()=>Qo,CineonToneMapping:()=>Cd,CircleGeometry:()=>Ko,ClampToEdgeWrapping:()=>_n,Clock:()=>Va,Color:()=>Ke,ColorKeyframeTrack:()=>Hr,ColorManagement:()=>yt,CompressedArrayTexture:()=>Hl,CompressedCubeTexture:()=>Wl,CompressedTexture:()=>Ts,CompressedTextureLoader:()=>Kl,ConeGeometry:()=>Pr,ConstantAlphaFactor:()=>bd,ConstantColorFactor:()=>_d,Controls:()=>Uh,CubeCamera:()=>Lo,CubeReflectionMapping:()=>ni,CubeRefractionMapping:()=>Ai,CubeTexture:()=>Xi,CubeTextureLoader:()=>Jl,CubeUVReflectionMapping:()=>Ls,CubicBezierCurve:()=>Ir,CubicBezierCurve3:()=>ea,CubicInterpolant:()=>Aa,CullFaceBack:()=>Fh,CullFaceFront:()=>sd,CullFaceFrontBack:()=>Zp,CullFaceNone:()=>id,Curve:()=>mn,CurvePath:()=>na,CustomBlending:()=>od,CustomToneMapping:()=>Pd,CylinderGeometry:()=>Rr,Cylindrical:()=>gh,Data3DTexture:()=>_i,DataArrayTexture:()=>bs,DataTexture:()=>bn,DataTextureLoader:()=>jl,DataUtils:()=>Dl,DecrementStencilOp:()=>lm,DecrementWrapStencilOp:()=>um,DefaultLoadingManager:()=>ef,DepthFormat:()=>ys,DepthStencilFormat:()=>Os,DepthTexture:()=>Tr,DetachedBindMode:()=>Ld,DirectionalLight:()=>Da,DirectionalLightHelper:()=>Eh,DiscreteInterpolant:()=>Ea,DodecahedronGeometry:()=>Jo,DoubleSide:()=>qn,DstAlphaFactor:()=>md,DstColorFactor:()=>vd,DynamicCopyUsage:()=>Em,DynamicDrawUsage:()=>_m,DynamicReadUsage:()=>wm,EdgesGeometry:()=>jo,EllipseCurve:()=>Cs,EqualCompare:()=>Gd,EqualDepth:()=>Za,EqualStencilFunc:()=>mm,EquirectangularReflectionMapping:()=>Zr,EquirectangularRefractionMapping:()=>Kr,Euler:()=>fn,EventDispatcher:()=>wn,ExternalTexture:()=>Cr,ExtrudeGeometry:()=>oa,FileLoader:()=>In,Float16BufferAttribute:()=>Ol,Float32BufferAttribute:()=>et,FloatType:()=>an,Fog:()=>Fo,FogExp2:()=>No,FramebufferTexture:()=>Gl,FrontSide:()=>jn,Frustum:()=>wi,FrustumArray:()=>Ho,GLBufferAttribute:()=>dh,GLSL1:()=>Cm,GLSL3:()=>Jh,GreaterCompare:()=>Hd,GreaterDepth:()=>Ja,GreaterEqualCompare:()=>qd,GreaterEqualDepth:()=>Ka,GreaterEqualStencilFunc:()=>ym,GreaterStencilFunc:()=>vm,GridHelper:()=>Sh,Group:()=>vi,HalfFloatType:()=>Fs,HemisphereLight:()=>Ca,HemisphereLightHelper:()=>wh,IcosahedronGeometry:()=>aa,ImageBitmapLoader:()=>eh,ImageLoader:()=>Qi,ImageUtils:()=>Do,IncrementStencilOp:()=>cm,IncrementWrapStencilOp:()=>hm,InstancedBufferAttribute:()=>bi,InstancedBufferGeometry:()=>Oa,InstancedInterleavedBuffer:()=>uh,InstancedMesh:()=>Go,Int16BufferAttribute:()=>Fl,Int32BufferAttribute:()=>zl,Int8BufferAttribute:()=>Ll,IntType:()=>Qa,InterleavedBuffer:()=>Es,InterleavedBufferAttribute:()=>Yi,Interpolant:()=>Zi,InterpolateDiscrete:()=>mr,InterpolateLinear:()=>Io,InterpolateSmooth:()=>Ao,InterpolationSamplingMode:()=>Im,InterpolationSamplingType:()=>Pm,InvertStencilOp:()=>dm,KeepStencilOp:()=>Oi,KeyframeTrack:()=>cn,LOD:()=>Bo,LatheGeometry:()=>ca,Layers:()=>ws,LessCompare:()=>Vd,LessDepth:()=>Ya,LessEqualCompare:()=>Kh,LessEqualDepth:()=>Gi,LessEqualStencilFunc:()=>gm,LessStencilFunc:()=>pm,Light:()=>Hn,LightProbe:()=>Fa,Line:()=>Gn,Line3:()=>yh,LineBasicMaterial:()=>Zt,LineCurve:()=>Dr,LineCurve3:()=>ta,LineDashedMaterial:()=>Sa,LineLoop:()=>qo,LineSegments:()=>An,LinearFilter:()=>Nt,LinearInterpolant:()=>Gr,LinearMipMapLinearFilter:()=>Qp,LinearMipMapNearestFilter:()=>$p,LinearMipmapLinearFilter:()=>En,LinearMipmapNearestFilter:()=>Jr,LinearSRGBColorSpace:()=>Wi,LinearToneMapping:()=>Ed,LinearTransfer:()=>vr,Loader:()=>Kt,LoaderUtils:()=>qr,LoadingManager:()=>Wr,LoopOnce:()=>Ud,LoopPingPong:()=>Fd,LoopRepeat:()=>Nd,MOUSE:()=>Xp,Material:()=>Gt,MaterialLoader:()=>za,MathUtils:()=>Dm,Matrix2:()=>vh,Matrix3:()=>ht,Matrix4:()=>ot,MaxEquation:()=>hd,Mesh:()=>Dt,MeshBasicMaterial:()=>Vn,MeshDepthMaterial:()=>kr,MeshDistanceMaterial:()=>Vr,MeshLambertMaterial:()=>ba,MeshMatcapMaterial:()=>wa,MeshNormalMaterial:()=>Ma,MeshPhongMaterial:()=>ya,MeshPhysicalMaterial:()=>xa,MeshStandardMaterial:()=>Br,MeshToonMaterial:()=>_a,MinEquation:()=>ld,MirroredRepeatWrapping:()=>pr,MixOperation:()=>Sd,MultiplyBlending:()=>kh,MultiplyOperation:()=>Yr,NearestFilter:()=>Yt,NearestMipMapLinearFilter:()=>jp,NearestMipMapNearestFilter:()=>Jp,NearestMipmapLinearFilter:()=>Us,NearestMipmapNearestFilter:()=>Vh,NeutralToneMapping:()=>Dd,NeverCompare:()=>kd,NeverDepth:()=>qa,NeverStencilFunc:()=>fm,NoBlending:()=>ei,NoColorSpace:()=>si,NoToneMapping:()=>ti,NormalAnimationBlendMode:()=>Lc,NormalBlending:()=>Vi,NotEqualCompare:()=>Wd,NotEqualDepth:()=>ja,NotEqualStencilFunc:()=>xm,NumberKeyframeTrack:()=>Ki,Object3D:()=>wt,ObjectLoader:()=>Ql,ObjectSpaceNormalMap:()=>Bd,OctahedronGeometry:()=>zr,OneFactor:()=>dd,OneMinusConstantAlphaFactor:()=>wd,OneMinusConstantColorFactor:()=>Md,OneMinusDstAlphaFactor:()=>gd,OneMinusDstColorFactor:()=>xd,OneMinusSrcAlphaFactor:()=>Po,OneMinusSrcColorFactor:()=>pd,OrthographicCamera:()=>Ds,PCFShadowMap:()=>zh,PCFSoftShadowMap:()=>rd,PMREMGenerator:()=>Nc,Path:()=>Rs,PerspectiveCamera:()=>Ut,Plane:()=>zn,PlaneGeometry:()=>Is,PlaneHelper:()=>Ph,PointLight:()=>Ia,PointLightHelper:()=>bh,Points:()=>Xo,PointsMaterial:()=>Er,PolarGridHelper:()=>Ah,PolyhedronGeometry:()=>Si,PositionalAudio:()=>sh,PropertyBinding:()=>At,PropertyMixer:()=>Ha,QuadraticBezierCurve:()=>Lr,QuadraticBezierCurve3:()=>Ur,Quaternion:()=>kt,QuaternionKeyframeTrack:()=>Ji,QuaternionLinearInterpolant:()=>Ta,RED_GREEN_RGTC2_Format:()=>Ic,RED_RGTC1_Format:()=>Rc,REVISION:()=>nd,RGBADepthPacking:()=>Od,RGBAFormat:()=>Qt,RGBAIntegerFormat:()=>sc,RGBA_ASTC_10x10_Format:()=>wc,RGBA_ASTC_10x5_Format:()=>_c,RGBA_ASTC_10x6_Format:()=>Mc,RGBA_ASTC_10x8_Format:()=>bc,RGBA_ASTC_12x10_Format:()=>Sc,RGBA_ASTC_12x12_Format:()=>Ac,RGBA_ASTC_4x4_Format:()=>dc,RGBA_ASTC_5x4_Format:()=>fc,RGBA_ASTC_5x5_Format:()=>pc,RGBA_ASTC_6x5_Format:()=>mc,RGBA_ASTC_6x6_Format:()=>gc,RGBA_ASTC_8x5_Format:()=>vc,RGBA_ASTC_8x6_Format:()=>xc,RGBA_ASTC_8x8_Format:()=>yc,RGBA_BPTC_Format:()=>Ec,RGBA_ETC2_EAC_Format:()=>uc,RGBA_PVRTC_2BPPV1_Format:()=>cc,RGBA_PVRTC_4BPPV1_Format:()=>ac,RGBA_S3TC_DXT1_Format:()=>eo,RGBA_S3TC_DXT3_Format:()=>to,RGBA_S3TC_DXT5_Format:()=>no,RGBDepthPacking:()=>sm,RGBFormat:()=>Yh,RGBIntegerFormat:()=>em,RGB_BPTC_SIGNED_Format:()=>Tc,RGB_BPTC_UNSIGNED_Format:()=>Cc,RGB_ETC1_Format:()=>lc,RGB_ETC2_Format:()=>hc,RGB_PVRTC_2BPPV1_Format:()=>oc,RGB_PVRTC_4BPPV1_Format:()=>rc,RGB_S3TC_DXT1_Format:()=>Qr,RGDepthPacking:()=>rm,RGFormat:()=>$r,RGIntegerFormat:()=>ic,RawShaderMaterial:()=>va,Ray:()=>Mi,Raycaster:()=>fh,RectAreaLight:()=>Ua,RedFormat:()=>nc,RedIntegerFormat:()=>jr,ReinhardToneMapping:()=>Td,RenderTarget:()=>Mr,RenderTarget3D:()=>ch,RepeatWrapping:()=>Hi,ReplaceStencilOp:()=>am,ReverseSubtractEquation:()=>cd,RingGeometry:()=>la,SIGNED_RED_GREEN_RGTC2_Format:()=>Dc,SIGNED_RED_RGTC1_Format:()=>Pc,SRGBColorSpace:()=>rn,SRGBTransfer:()=>Et,Scene:()=>zo,ShaderChunk:()=>vt,ShaderLib:()=>Xn,ShaderMaterial:()=>pn,ShadowMaterial:()=>ga,Shape:()=>Jn,ShapeGeometry:()=>ha,ShapePath:()=>Lh,ShapeUtils:()=>Pn,ShortType:()=>Hh,Skeleton:()=>Vo,SkeletonHelper:()=>Mh,SkinnedMesh:()=>ko,Source:()=>Bn,Sphere:()=>Bt,SphereGeometry:()=>Or,Spherical:()=>mh,SphericalHarmonics3:()=>Na,SplineCurve:()=>Nr,SpotLight:()=>Pa,SpotLightHelper:()=>_h,Sprite:()=>Oo,SpriteMaterial:()=>Sr,SrcAlphaFactor:()=>Ro,SrcAlphaSaturateFactor:()=>yd,SrcColorFactor:()=>fd,StaticCopyUsage:()=>Am,StaticDrawUsage:()=>xr,StaticReadUsage:()=>bm,StereoCamera:()=>nh,StreamCopyUsage:()=>Tm,StreamDrawUsage:()=>Mm,StreamReadUsage:()=>Sm,StringKeyframeTrack:()=>Qn,SubtractEquation:()=>ad,SubtractiveBlending:()=>Bh,TOUCH:()=>Yp,TangentSpaceNormalMap:()=>Ei,TetrahedronGeometry:()=>ua,Texture:()=>It,TextureLoader:()=>$l,TextureUtils:()=>Nh,Timer:()=>ph,TimestampQuery:()=>Rm,TorusGeometry:()=>da,TorusKnotGeometry:()=>fa,Triangle:()=>On,TriangleFanDrawMode:()=>im,TriangleStripDrawMode:()=>nm,TrianglesDrawMode:()=>tm,TubeGeometry:()=>pa,UVMapping:()=>$a,Uint16BufferAttribute:()=>br,Uint32BufferAttribute:()=>wr,Uint8BufferAttribute:()=>Ul,Uint8ClampedBufferAttribute:()=>Nl,Uniform:()=>lh,UniformsGroup:()=>hh,UniformsLib:()=>Ze,UniformsUtils:()=>jd,UnsignedByteType:()=>Dn,UnsignedInt101111Type:()=>qh,UnsignedInt248Type:()=>zs,UnsignedInt5999Type:()=>Wh,UnsignedIntType:()=>ii,UnsignedShort4444Type:()=>ec,UnsignedShort5551Type:()=>tc,UnsignedShortType:()=>Ns,VSMShadowMap:()=>Wn,Vector2:()=>Fe,Vector3:()=>N,Vector4:()=>_t,VectorKeyframeTrack:()=>ji,VideoFrameTexture:()=>Vl,VideoTexture:()=>Yo,WebGL3DRenderTarget:()=>Il,WebGLArrayRenderTarget:()=>Pl,WebGLCoordinateSystem:()=>dn,WebGLCubeRenderTarget:()=>Uo,WebGLRenderTarget:()=>Sn,WebGLRenderer:()=>Fc,WebGLUtils:()=>v0,WebGPUCoordinateSystem:()=>_s,WebXRController:()=>As,WireframeGeometry:()=>ma,WrapAroundEnding:()=>gr,ZeroCurvatureEnding:()=>Bi,ZeroFactor:()=>ud,ZeroSlopeEnding:()=>ki,ZeroStencilOp:()=>om,createCanvasElement:()=>Kd});/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var nd="180",Xp={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Yp={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},id=0,Fh=1,sd=2,Zp=3,Kp=0,zh=1,rd=2,Wn=3,jn=0,en=1,qn=2,ei=0,Vi=1,Oh=2,Bh=3,kh=4,od=5,yi=100,ad=101,cd=102,ld=103,hd=104,ud=200,dd=201,fd=202,pd=203,Ro=204,Po=205,md=206,gd=207,vd=208,xd=209,yd=210,_d=211,Md=212,bd=213,wd=214,qa=0,Xa=1,Ya=2,Gi=3,Za=4,Ka=5,Ja=6,ja=7,Yr=0,Sd=1,Ad=2,ti=0,Ed=1,Td=2,Cd=3,Rd=4,Pd=5,Id=6,Dd=7,Cl="attached",Ld="detached",$a=300,ni=301,Ai=302,Zr=303,Kr=304,Ls=306,Hi=1e3,_n=1001,pr=1002,Yt=1003,Vh=1004,Jp=1004,Us=1005,jp=1005,Nt=1006,Jr=1007,$p=1007,En=1008,Qp=1008,Dn=1009,Gh=1010,Hh=1011,Ns=1012,Qa=1013,ii=1014,an=1015,Fs=1016,ec=1017,tc=1018,zs=1020,Wh=35902,qh=35899,Xh=1021,Yh=1022,Qt=1023,ys=1026,Os=1027,nc=1028,jr=1029,$r=1030,ic=1031,em=1032,sc=1033,Qr=33776,eo=33777,to=33778,no=33779,rc=35840,oc=35841,ac=35842,cc=35843,lc=36196,hc=37492,uc=37496,dc=37808,fc=37809,pc=37810,mc=37811,gc=37812,vc=37813,xc=37814,yc=37815,_c=37816,Mc=37817,bc=37818,wc=37819,Sc=37820,Ac=37821,Ec=36492,Tc=36494,Cc=36495,Rc=36283,Pc=36284,Ic=36285,Dc=36286,Ud=2200,Nd=2201,Fd=2202,mr=2300,Io=2301,Ao=2302,Bi=2400,ki=2401,gr=2402,Lc=2500,Zh=2501,tm=0,nm=1,im=2,zd=3200,Od=3201,sm=3202,rm=3203,Ei=0,Bd=1,si="",rn="srgb",Wi="srgb-linear",vr="linear",Et="srgb",om=0,Oi=7680,am=7681,cm=7682,lm=7683,hm=34055,um=34056,dm=5386,fm=512,pm=513,mm=514,gm=515,vm=516,xm=517,ym=518,Rl=519,kd=512,Vd=513,Gd=514,Kh=515,Hd=516,Wd=517,qd=518,Xd=519,xr=35044,_m=35048,Mm=35040,bm=35045,wm=35049,Sm=35041,Am=35046,Em=35050,Tm=35042,Cm="100",Jh="300 es",dn=2e3,_s=2001,Rm={COMPUTE:"compute",RENDER:"render"},Pm={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},Im={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},wn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bf=1234567,xs=Math.PI/180,Ms=180/Math.PI;function Mn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[s&255]+Jt[s>>8&255]+Jt[s>>16&255]+Jt[s>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function at(s,e,t){return Math.max(e,Math.min(t,s))}function Yd(s,e){return(s%e+e)%e}function i1(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function s1(s,e,t){return s!==e?(t-s)/(e-s):0}function Eo(s,e,t){return(1-t)*s+t*e}function r1(s,e,t,n){return Eo(s,e,1-Math.exp(-t*n))}function o1(s,e=1){return e-Math.abs(Yd(s,e*2)-e)}function a1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function c1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function l1(s,e){return s+Math.floor(Math.random()*(e-s+1))}function h1(s,e){return s+Math.random()*(e-s)}function u1(s){return s*(.5-Math.random())}function d1(s){s!==void 0&&(Bf=s);let e=Bf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function f1(s){return s*xs}function p1(s){return s*Ms}function m1(s){return(s&s-1)===0&&s!==0}function g1(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function v1(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function x1(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*m,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*m,a*l);break;case"ZYZ":s.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function on(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function pt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Dm={DEG2RAD:xs,RAD2DEG:Ms,generateUUID:Mn,clamp:at,euclideanModulo:Yd,mapLinear:i1,inverseLerp:s1,lerp:Eo,damp:r1,pingpong:o1,smoothstep:a1,smootherstep:c1,randInt:l1,randFloat:h1,randFloatSpread:u1,seededRandom:d1,degToRad:f1,radToDeg:p1,isPowerOfTwo:m1,ceilPowerOfTwo:g1,floorPowerOfTwo:v1,setQuaternionFromProperEuler:x1,normalize:pt,denormalize:on},Fe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(u!==v||c!==f||l!==d||h!==m){let g=1-a,p=c*f+l*d+h*m+u*v,x=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let M=Math.sqrt(_),w=Math.atan2(M,p*x);g=Math.sin(g*w)/M,a=Math.sin(a*w)/M}let y=a*x;if(c=c*g+f*y,l=l*g+d*y,h=h*g+m*y,u=u*g+v*y,g===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-a*d,e[t+2]=l*m+h*d+a*f-c*u,e[t+3]=h*m-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ou.copy(this).projectOnVector(e),this.sub(ou)}reflect(e){return this.sub(ou.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ou=new N,kf=new kt,ht=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],v=i[0],g=i[3],p=i[6],x=i[1],_=i[4],y=i[7],M=i[2],w=i[5],S=i[8];return r[0]=o*v+a*x+c*M,r[3]=o*g+a*_+c*w,r[6]=o*p+a*y+c*S,r[1]=l*v+h*x+u*M,r[4]=l*g+h*_+u*w,r[7]=l*p+h*y+u*S,r[2]=f*v+d*x+m*M,r[5]=f*g+d*_+m*w,r[8]=f*p+d*y+m*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=t*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(i*l-h*n)*v,e[2]=(a*n-i*o)*v,e[3]=f*v,e[4]=(h*t-i*c)*v,e[5]=(i*r-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(au.makeScale(e,t)),this}rotate(e){return this.premultiply(au.makeRotation(-e)),this}translate(e,t){return this.premultiply(au.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},au=new ht;function Zd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var y1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function dr(s,e){return new y1[s](e)}function yr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Kd(){let s=yr("canvas");return s.style.display="block",s}var Vf={};function _r(s){s in Vf||(Vf[s]=!0,console.warn(s))}function Lm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Gf=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hf=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _1(){let s={enabled:!0,workingColorSpace:Wi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Et&&(i.r=xi(i.r),i.g=xi(i.g),i.b=xi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(i.r=fr(i.r),i.g=fr(i.g),i.b=fr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===si?vr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return _r("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return _r("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Wi]:{primaries:e,whitePoint:n,transfer:vr,toXYZ:Gf,fromXYZ:Hf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:Gf,fromXYZ:Hf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),s}var yt=_1();function xi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function fr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Xs,Do=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xs===void 0&&(Xs=yr("canvas")),Xs.width=e.width,Xs.height=e.height;let i=Xs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=xi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(xi(t[n]/255)*255):t[n]=xi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},M1=0,Bn=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=Mn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(cu(i[o].image)):r.push(cu(i[o]))}else r=cu(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function cu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Do.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var b1=0,lu=new N,It=class s extends wn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=_n,i=_n,r=Nt,o=En,a=Qt,c=Dn,l=s.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:b1++}),this.uuid=Mn(),this.name="",this.source=new Bn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(lu).x}get height(){return this.source.getSize(lu).y}get depth(){return this.source.getSize(lu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$a)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hi:e.x=e.x-Math.floor(e.x);break;case _n:e.x=e.x<0?0:1;break;case pr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hi:e.y=e.y-Math.floor(e.y);break;case _n:e.y=e.y<0?0:1;break;case pr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=$a;It.DEFAULT_ANISOTROPY=1;var _t=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(d+1)/2,M=(p+1)/2,w=(h+f)/4,S=(u+v)/4,T=(m+g)/4;return _>y&&_>M?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=w/n,r=S/n):y>M?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=w/i,r=T/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=S/r,i=T/r),this.set(n,i,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-v)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mr=class extends wn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new It(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Bn(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends Mr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bs=class extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Pl=class extends Sn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new bs(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},_i=class extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Il=class extends Sn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new _i(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Vt=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kc.copy(n.boundingBox)),kc.applyMatrix4(e.matrixWorld),this.union(kc)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ho),Vc.subVectors(this.max,ho),Ys.subVectors(e.a,ho),Zs.subVectors(e.b,ho),Ks.subVectors(e.c,ho),Ii.subVectors(Zs,Ys),Di.subVectors(Ks,Zs),rs.subVectors(Ys,Ks);let t=[0,-Ii.z,Ii.y,0,-Di.z,Di.y,0,-rs.z,rs.y,Ii.z,0,-Ii.x,Di.z,0,-Di.x,rs.z,0,-rs.x,-Ii.y,Ii.x,0,-Di.y,Di.x,0,-rs.y,rs.x,0];return!hu(t,Ys,Zs,Ks,Vc)||(t=[1,0,0,0,1,0,0,0,1],!hu(t,Ys,Zs,Ks,Vc))?!1:(Gc.crossVectors(Ii,Di),t=[Gc.x,Gc.y,Gc.z],hu(t,Ys,Zs,Ks,Vc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hi=[new N,new N,new N,new N,new N,new N,new N,new N],Un=new N,kc=new Vt,Ys=new N,Zs=new N,Ks=new N,Ii=new N,Di=new N,rs=new N,ho=new N,Vc=new N,Gc=new N,os=new N;function hu(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){os.fromArray(s,r);let a=i.x*Math.abs(os.x)+i.y*Math.abs(os.y)+i.z*Math.abs(os.z),c=e.dot(os),l=t.dot(os),h=n.dot(os);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var w1=new Vt,uo=new N,uu=new N,Bt=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):w1.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uo.subVectors(e,this.center);let t=uo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(uo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uo.copy(e.center).add(uu)),this.expandByPoint(uo.copy(e.center).sub(uu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ui=new N,du=new N,Hc=new N,Li=new N,fu=new N,Wc=new N,pu=new N,Mi=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){du.copy(e).add(t).multiplyScalar(.5),Hc.copy(t).sub(e).normalize(),Li.copy(this.origin).sub(du);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Hc),a=Li.dot(this.direction),c=-Li.dot(Hc),l=Li.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(du).addScaledVector(Hc,f),d}intersectSphere(e,t){ui.subVectors(e.center,this.origin);let n=ui.dot(this.direction),i=ui.dot(ui)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,i,r){fu.subVectors(t,e),Wc.subVectors(n,e),pu.crossVectors(fu,Wc);let o=this.direction.dot(pu),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,e);let c=a*this.direction.dot(Wc.crossVectors(Li,Wc));if(c<0)return null;let l=a*this.direction.dot(fu.cross(Li));if(l<0||c+l>o)return null;let h=-a*Li.dot(pu);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,f,d,m,v,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,f,d,m,v,g)}set(e,t,n,i,r,o,a,c,l,h,u,f,d,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Js.setFromMatrixColumn(e,0).length(),r=1/Js.setFromMatrixColumn(e,1).length(),o=1/Js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,v=l*u;t[0]=f+v*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,v=l*u;t[0]=f-v*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,v=a*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=v-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(S1,e,A1)}lookAt(e,t,n){let i=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ui.crossVectors(n,xn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ui.crossVectors(n,xn)),Ui.normalize(),qc.crossVectors(xn,Ui),i[0]=Ui.x,i[4]=qc.x,i[8]=xn.x,i[1]=Ui.y,i[5]=qc.y,i[9]=xn.y,i[2]=Ui.z,i[6]=qc.z,i[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],x=n[3],_=n[7],y=n[11],M=n[15],w=i[0],S=i[4],T=i[8],b=i[12],E=i[1],C=i[5],D=i[9],O=i[13],q=i[2],B=i[6],J=i[10],ae=i[14],Y=i[3],G=i[7],ce=i[11],ie=i[15];return r[0]=o*w+a*E+c*q+l*Y,r[4]=o*S+a*C+c*B+l*G,r[8]=o*T+a*D+c*J+l*ce,r[12]=o*b+a*O+c*ae+l*ie,r[1]=h*w+u*E+f*q+d*Y,r[5]=h*S+u*C+f*B+d*G,r[9]=h*T+u*D+f*J+d*ce,r[13]=h*b+u*O+f*ae+d*ie,r[2]=m*w+v*E+g*q+p*Y,r[6]=m*S+v*C+g*B+p*G,r[10]=m*T+v*D+g*J+p*ce,r[14]=m*b+v*O+g*ae+p*ie,r[3]=x*w+_*E+y*q+M*Y,r[7]=x*S+_*C+y*B+M*G,r[11]=x*T+_*D+y*J+M*ce,r[15]=x*b+_*O+y*ae+M*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+v*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*h-r*c*h)+g*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*f+i*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],x=u*g*l-v*f*l+v*c*d-a*g*d-u*c*p+a*f*p,_=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,y=h*v*l-m*u*l+m*a*d-o*v*d-h*a*p+o*u*p,M=m*u*c-h*v*c-m*a*f+o*v*f+h*a*g-o*u*g,w=t*x+n*_+i*y+r*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/w;return e[0]=x*S,e[1]=(v*f*r-u*g*r-v*i*d+n*g*d+u*i*p-n*f*p)*S,e[2]=(a*g*r-v*c*r+v*i*l-n*g*l-a*i*p+n*c*p)*S,e[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*S,e[4]=_*S,e[5]=(h*g*r-m*f*r+m*i*d-t*g*d-h*i*p+t*f*p)*S,e[6]=(m*c*r-o*g*r-m*i*l+t*g*l+o*i*p-t*c*p)*S,e[7]=(o*f*r-h*c*r+h*i*l-t*f*l-o*i*d+t*c*d)*S,e[8]=y*S,e[9]=(m*u*r-h*v*r-m*n*d+t*v*d+h*n*p-t*u*p)*S,e[10]=(o*v*r-m*a*r+m*n*l-t*v*l-o*n*p+t*a*p)*S,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*S,e[12]=M*S,e[13]=(h*v*i-m*u*i+m*n*f-t*v*f-h*n*g+t*u*g)*S,e[14]=(m*a*i-o*v*i-m*n*c+t*v*c+o*n*g-t*a*g)*S,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*f+t*a*f)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,v=o*h,g=o*u,p=a*u,x=c*l,_=c*h,y=c*u,M=n.x,w=n.y,S=n.z;return i[0]=(1-(v+p))*M,i[1]=(d+y)*M,i[2]=(m-_)*M,i[3]=0,i[4]=(d-y)*w,i[5]=(1-(f+p))*w,i[6]=(g+x)*w,i[7]=0,i[8]=(m+_)*S,i[9]=(g-x)*S,i[10]=(1-(f+v))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Js.set(i[0],i[1],i[2]).length(),o=Js.set(i[4],i[5],i[6]).length(),a=Js.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Nn.copy(this);let l=1/r,h=1/o,u=1/a;return Nn.elements[0]*=l,Nn.elements[1]*=l,Nn.elements[2]*=l,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,t.setFromRotationMatrix(Nn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=dn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),m,v;if(c)m=r/(o-r),v=o*r/(o-r);else if(a===dn)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===_s)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=dn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),m,v;if(c)m=1/(o-r),v=o/(o-r);else if(a===dn)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===_s)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Js=new N,Nn=new ot,S1=new N(0,0,0),A1=new N(1,1,1),Ui=new N,qc=new N,xn=new N,Wf=new ot,qf=new kt,fn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(at(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qf.setFromEuler(this),this.setFromQuaternion(qf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var ws=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},E1=0,Xf=new N,js=new kt,di=new ot,Xc=new N,fo=new N,T1=new N,C1=new kt,Yf=new N(1,0,0),Zf=new N(0,1,0),Kf=new N(0,0,1),Jf={type:"added"},R1={type:"removed"},$s={type:"childadded",child:null},mu={type:"childremoved",child:null},wt=class s extends wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=Mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new N,t=new fn,n=new kt,i=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ot},normalMatrix:{value:new ht}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(Yf,e)}rotateY(e){return this.rotateOnAxis(Zf,e)}rotateZ(e){return this.rotateOnAxis(Kf,e)}translateOnAxis(e,t){return Xf.copy(e).applyQuaternion(this.quaternion),this.position.add(Xf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yf,e)}translateY(e){return this.translateOnAxis(Zf,e)}translateZ(e){return this.translateOnAxis(Kf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xc.copy(e):Xc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(fo,Xc,this.up):di.lookAt(Xc,fo,this.up),this.quaternion.setFromRotationMatrix(di),i&&(di.extractRotation(i.matrixWorld),js.setFromRotationMatrix(di),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jf),$s.child=e,this.dispatchEvent($s),$s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(R1),mu.child=e,this.dispatchEvent(mu),mu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jf),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,e,T1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,C1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};wt.DEFAULT_UP=new N(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new N,fi=new N,gu=new N,pi=new N,Qs=new N,er=new N,jf=new N,vu=new N,xu=new N,yu=new N,_u=new _t,Mu=new _t,bu=new _t,On=class s{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Fn.subVectors(e,t),i.cross(Fn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Fn.subVectors(i,t),fi.subVectors(n,t),gu.subVectors(e,t);let o=Fn.dot(Fn),a=Fn.dot(fi),c=Fn.dot(gu),l=fi.dot(fi),h=fi.dot(gu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,pi.x),c.addScaledVector(o,pi.y),c.addScaledVector(a,pi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return _u.setScalar(0),Mu.setScalar(0),bu.setScalar(0),_u.fromBufferAttribute(e,t),Mu.fromBufferAttribute(e,n),bu.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(_u,r.x),o.addScaledVector(Mu,r.y),o.addScaledVector(bu,r.z),o}static isFrontFacing(e,t,n,i){return Fn.subVectors(n,t),fi.subVectors(e,t),Fn.cross(fi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Fn.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Qs.subVectors(i,n),er.subVectors(r,n),vu.subVectors(e,n);let c=Qs.dot(vu),l=er.dot(vu);if(c<=0&&l<=0)return t.copy(n);xu.subVectors(e,i);let h=Qs.dot(xu),u=er.dot(xu);if(h>=0&&u<=h)return t.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Qs,o);yu.subVectors(e,r);let d=Qs.dot(yu),m=er.dot(yu);if(m>=0&&d<=m)return t.copy(r);let v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(er,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return jf.subVectors(r,i),a=(u-h)/(u-h+(d-m)),t.copy(i).addScaledVector(jf,a);let p=1/(g+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(Qs,o).addScaledVector(er,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Um={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},Yc={h:0,s:0,l:0};function wu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=yt.workingColorSpace){if(e=Yd(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=wu(o,r,e+1/3),this.g=wu(o,r,e),this.b=wu(o,r,e-1/3)}return yt.colorSpaceToWorking(this,i),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=Um[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return yt.workingToColorSpace(jt.copy(this),e),Math.round(at(jt.r*255,0,255))*65536+Math.round(at(jt.g*255,0,255))*256+Math.round(at(jt.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(jt.copy(this),t);let n=jt.r,i=jt.g,r=jt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=rn){yt.workingToColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,i=jt.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(Yc);let n=Eo(Ni.h,Yc.h,t),i=Eo(Ni.s,Yc.s,t),r=Eo(Ni.l,Yc.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Ke;Ke.NAMES=Um;var P1=0,Gt=class extends wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=Mn(),this.name="",this.type="Material",this.blending=Vi,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ro,this.blendDst=Po,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=Gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ro&&(n.blendSrc=this.blendSrc),this.blendDst!==Po&&(n.blendDst=this.blendDst),this.blendEquation!==yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Vn=class extends Gt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Yr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gi=I1();function I1(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function un(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=at(s,-65504,65504),gi.floatView[0]=s;let e=gi.uint32View[0],t=e>>23&511;return gi.baseTable[t]+((e&8388607)>>gi.shiftTable[t])}function wo(s){let e=s>>10;return gi.uint32View[0]=gi.mantissaTable[gi.offsetTable[e]+(s&1023)]+gi.exponentTable[e],gi.floatView[0]}var Dl=class{static toHalfFloat(e){return un(e)}static fromHalfFloat(e){return wo(e)}},Ot=new N,Zc=new Fe,D1=0,St=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:D1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xr,this.updateRanges=[],this.gpuType=an,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zc.fromBufferAttribute(this,t),Zc.applyMatrix3(e),this.setXY(t,Zc.x,Zc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=on(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=on(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=on(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=on(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=on(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xr&&(e.usage=this.usage),e}},Ll=class extends St{constructor(e,t,n){super(new Int8Array(e),t,n)}},Ul=class extends St{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Nl=class extends St{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},Fl=class extends St{constructor(e,t,n){super(new Int16Array(e),t,n)}},br=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}},zl=class extends St{constructor(e,t,n){super(new Int32Array(e),t,n)}},wr=class extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ol=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=wo(this.array[e*this.itemSize]);return this.normalized&&(t=on(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=un(t),this}getY(e){let t=wo(this.array[e*this.itemSize+1]);return this.normalized&&(t=on(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=un(t),this}getZ(e){let t=wo(this.array[e*this.itemSize+2]);return this.normalized&&(t=on(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=un(t),this}getW(e){let t=wo(this.array[e*this.itemSize+3]);return this.normalized&&(t=on(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=un(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.array[e+0]=un(t),this.array[e+1]=un(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array)),this.array[e+0]=un(t),this.array[e+1]=un(n),this.array[e+2]=un(i),this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array),r=pt(r,this.array)),this.array[e+0]=un(t),this.array[e+1]=un(n),this.array[e+2]=un(i),this.array[e+3]=un(r),this}},et=class extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}},L1=0,Rn=new ot,Su=new wt,tr=new N,yn=new Vt,po=new Vt,Xt=new N,ft=class s extends wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=Mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zd(e)?wr:br)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return Su.lookAt(e),Su.updateMatrix(),this.applyMatrix4(Su.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];po.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(yn.min,po.min),yn.expandByPoint(Xt),Xt.addVectors(yn.max,po.max),yn.expandByPoint(Xt)):(yn.expandByPoint(po.min),yn.expandByPoint(po.max))}yn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Xt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Xt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Xt.fromBufferAttribute(a,l),c&&(tr.fromBufferAttribute(e,l),Xt.add(tr)),i=Math.max(i,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new St(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new N,c[T]=new N;let l=new N,h=new N,u=new N,f=new Fe,d=new Fe,m=new Fe,v=new N,g=new N;function p(T,b,E){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,E),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,E),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(C),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(C),a[T].add(v),a[b].add(v),a[E].add(v),c[T].add(g),c[b].add(g),c[E].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let T=0,b=x.length;T<b;++T){let E=x[T],C=E.start,D=E.count;for(let O=C,q=C+D;O<q;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let _=new N,y=new N,M=new N,w=new N;function S(T){M.fromBufferAttribute(i,T),w.copy(M);let b=a[T];_.copy(b),_.sub(M.multiplyScalar(M.dot(b))).normalize(),y.crossVectors(w,b);let C=y.dot(c[T])<0?-1:1;o.setXYZW(T,_.x,_.y,_.z,C)}for(let T=0,b=x.length;T<b;++T){let E=x[T],C=E.start,D=E.count;for(let O=C,q=C+D;O<q;O+=3)S(e.getX(O+0)),S(e.getX(O+1)),S(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,u=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new St(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$f=new ot,as=new Mi,Kc=new Bt,Qf=new N,Jc=new N,jc=new N,$c=new N,Au=new N,Qc=new N,ep=new N,el=new N,Dt=class extends wt{constructor(e=new ft,t=new Vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Qc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Au.fromBufferAttribute(u,e),o?Qc.addScaledVector(Au,h):Qc.addScaledVector(Au.sub(t),h))}t.add(Qc)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kc.copy(n.boundingSphere),Kc.applyMatrix4(r),as.copy(e.ray).recast(e.near),!(Kc.containsPoint(as.origin)===!1&&(as.intersectSphere(Kc,Qf)===null||as.origin.distanceToSquared(Qf)>(e.far-e.near)**2))&&($f.copy(r).invert(),as.copy(e.ray).applyMatrix4($f),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,M=_;y<M;y+=3){let w=a.getX(y),S=a.getX(y+1),T=a.getX(y+2);i=tl(this,p,e,n,l,h,u,w,S,T),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let x=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);i=tl(this,o,e,n,l,h,u,x,_,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),_=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,M=_;y<M;y+=3){let w=y,S=y+1,T=y+2;i=tl(this,p,e,n,l,h,u,w,S,T),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let x=g,_=g+1,y=g+2;i=tl(this,o,e,n,l,h,u,x,_,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function U1(s,e,t,n,i,r,o,a){let c;if(e.side===en?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===jn,a),c===null)return null;el.copy(a),el.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(el);return l<t.near||l>t.far?null:{distance:l,point:el.clone(),object:s}}function tl(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Jc),s.getVertexPosition(c,jc),s.getVertexPosition(l,$c);let h=U1(s,e,t,n,Jc,jc,$c,ep);if(h){let u=new N;On.getBarycoord(ep,Jc,jc,$c,u),i&&(h.uv=On.getInterpolatedAttribute(i,a,c,l,u,new Fe)),r&&(h.uv1=On.getInterpolatedAttribute(r,a,c,l,u,new Fe)),o&&(h.normal=On.getInterpolatedAttribute(o,a,c,l,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new N,materialIndex:0};On.getNormal(Jc,jc,$c,f.normal),h.face=f,h.barycoord=u}return h}var qi=class s extends ft{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(u,2));function m(v,g,p,x,_,y,M,w,S,T,b){let E=y/S,C=M/T,D=y/2,O=M/2,q=w/2,B=S+1,J=T+1,ae=0,Y=0,G=new N;for(let ce=0;ce<J;ce++){let ie=ce*C-O;for(let ge=0;ge<B;ge++){let he=ge*E-D;G[v]=he*x,G[g]=ie*_,G[p]=q,l.push(G.x,G.y,G.z),G[v]=0,G[g]=0,G[p]=w>0?1:-1,h.push(G.x,G.y,G.z),u.push(ge/S),u.push(1-ce/T),ae+=1}}for(let ce=0;ce<T;ce++)for(let ie=0;ie<S;ie++){let ge=f+ie+B*ce,he=f+ie+B*(ce+1),re=f+(ie+1)+B*(ce+1),pe=f+(ie+1)+B*ce;c.push(ge,he,pe),c.push(he,re,pe),Y+=6}a.addGroup(d,Y,b),d+=Y,f+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Bs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function tn(s){let e={};for(let t=0;t<s.length;t++){let n=Bs(s[t]);for(let i in n)e[i]=n[i]}return e}function N1(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Jd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var jd={clone:Bs,merge:tn},F1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends Gt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=F1,this.fragmentShader=z1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=N1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ss=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fi=new N,tp=new Fe,np=new Fe,Ut=class extends Ss{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,tp,np),t.subVectors(np,tp)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},nr=-90,ir=1,Lo=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ut(nr,ir,e,t);i.layers=this.layers,this.add(i);let r=new Ut(nr,ir,e,t);r.layers=this.layers,this.add(r);let o=new Ut(nr,ir,e,t);o.layers=this.layers,this.add(o);let a=new Ut(nr,ir,e,t);a.layers=this.layers,this.add(a);let c=new Ut(nr,ir,e,t);c.layers=this.layers,this.add(c);let l=new Ut(nr,ir,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===dn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===_s)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Xi=class extends It{constructor(e=[],t=ni,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Uo=class extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Xi(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new qi(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:ei});r.uniforms.tEquirect.value=t;let o=new Dt(i,r),a=t.minFilter;return t.minFilter===En&&(t.minFilter=Nt),new Lo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},vi=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},O1={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(O1)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},No=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ke(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Fo=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ke(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zo=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Es=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xr,this.updateRanges=[],this.version=0,this.uuid=Mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sn=new N,Yi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=on(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=on(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=on(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=on(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=on(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new St(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Sr=class extends Gt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sr,mo=new N,rr=new N,or=new N,ar=new Fe,go=new Fe,Nm=new ot,nl=new N,vo=new N,il=new N,ip=new Fe,Eu=new Fe,sp=new Fe,Oo=class extends wt{constructor(e=new Sr){if(super(),this.isSprite=!0,this.type="Sprite",sr===void 0){sr=new ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Es(t,5);sr.setIndex([0,1,2,0,2,3]),sr.setAttribute("position",new Yi(n,3,0,!1)),sr.setAttribute("uv",new Yi(n,2,3,!1))}this.geometry=sr,this.material=e,this.center=new Fe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rr.setFromMatrixScale(this.matrixWorld),Nm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),or.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rr.multiplyScalar(-or.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;sl(nl.set(-.5,-.5,0),or,o,rr,i,r),sl(vo.set(.5,-.5,0),or,o,rr,i,r),sl(il.set(.5,.5,0),or,o,rr,i,r),ip.set(0,0),Eu.set(1,0),sp.set(1,1);let a=e.ray.intersectTriangle(nl,vo,il,!1,mo);if(a===null&&(sl(vo.set(-.5,.5,0),or,o,rr,i,r),Eu.set(0,1),a=e.ray.intersectTriangle(nl,il,vo,!1,mo),a===null))return;let c=e.ray.origin.distanceTo(mo);c<e.near||c>e.far||t.push({distance:c,point:mo.clone(),uv:On.getInterpolation(mo,nl,vo,il,ip,Eu,sp,new Fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function sl(s,e,t,n,i,r){ar.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(go.x=r*ar.x-i*ar.y,go.y=i*ar.x+r*ar.y):go.copy(ar),s.copy(e),s.x+=go.x,s.y+=go.y,s.applyMatrix4(Nm)}var rl=new N,rp=new N,Bo=class extends wt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){rl.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(rl);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){rl.setFromMatrixPosition(e.matrixWorld),rp.setFromMatrixPosition(this.matrixWorld);let n=rl.distanceTo(rp)/e.zoom;t[0].object.visible=!0;let i,r;for(i=1,r=t.length;i<r;i++){let o=t[i].distance;if(t[i].object.visible&&(o-=o*t[i].hysteresis),n>=o)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let o=n[i];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}},op=new N,ap=new _t,cp=new _t,B1=new N,lp=new ot,ol=new N,Tu=new Bt,hp=new ot,Cu=new Mi,ko=class extends Dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Cl,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ol),this.boundingBox.expandByPoint(ol)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ol),this.boundingSphere.expandByPoint(ol)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tu.copy(this.boundingSphere),Tu.applyMatrix4(i),e.ray.intersectsSphere(Tu)!==!1&&(hp.copy(i).invert(),Cu.copy(e.ray).applyMatrix4(hp),!(this.boundingBox!==null&&Cu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Cu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Cl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ld?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;ap.fromBufferAttribute(i.attributes.skinIndex,e),cp.fromBufferAttribute(i.attributes.skinWeight,e),op.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=cp.getComponent(r);if(o!==0){let a=ap.getComponent(r);lp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(B1.copy(op).applyMatrix4(lp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ar=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},bn=class extends It{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Yt,h=Yt,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},up=new ot,k1=new ot,Vo=class s{constructor(e=[],t=[]){this.uuid=Mn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ot;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:k1;up.multiplyMatrices(a,t[r]),up.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new bn(t,e,e,Qt,an);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ar),this.bones.push(o),this.boneInverses.push(new ot().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},bi=class extends St{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cr=new ot,dp=new ot,al=[],fp=new Vt,V1=new ot,xo=new Dt,yo=new Bt,Go=class extends Dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,V1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),fp.copy(e.boundingBox).applyMatrix4(cr),this.boundingBox.union(fp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),yo.copy(e.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(xo.geometry=this.geometry,xo.material=this.material,xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yo.copy(this.boundingSphere),yo.applyMatrix4(n),e.ray.intersectsSphere(yo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,cr),dp.multiplyMatrices(n,cr),xo.matrixWorld=dp,xo.raycast(e,al);for(let o=0,a=al.length;o<a;o++){let c=al[o];c.instanceId=r,c.object=this,t.push(c)}al.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new bn(new Float32Array(i*this.count),i,this.count,nc,an));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ru=new N,G1=new N,H1=new ht,zn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ru.subVectors(n,t).cross(G1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ru),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||H1.getNormalMatrix(e),i=this.coplanarPoint(Ru).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},cs=new Bt,W1=new Fe(.5,.5),cl=new N,wi=class{constructor(e=new zn,t=new zn,n=new zn,i=new zn,r=new zn,o=new zn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=dn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],v=r[9],g=r[10],p=r[11],x=r[12],_=r[13],y=r[14],M=r[15];if(i[0].setComponents(l-o,d-h,p-m,M-x).normalize(),i[1].setComponents(l+o,d+h,p+m,M+x).normalize(),i[2].setComponents(l+a,d+u,p+v,M+_).normalize(),i[3].setComponents(l-a,d-u,p-v,M-_).normalize(),n)i[4].setComponents(c,f,g,y).normalize(),i[5].setComponents(l-c,d-f,p-g,M-y).normalize();else if(i[4].setComponents(l-c,d-f,p-g,M-y).normalize(),t===dn)i[5].setComponents(l+c,d+f,p+g,M+y).normalize();else if(t===_s)i[5].setComponents(c,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(e){cs.center.set(0,0,0);let t=W1.distanceTo(e.center);return cs.radius=.7071067811865476+t,cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(cl.x=i.normal.x>0?e.max.x:e.min.x,cl.y=i.normal.y>0?e.max.y:e.min.y,cl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(cl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zn=new ot,Kn=new wi,Ho=class s{constructor(){this.coordinateSystem=dn}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Zn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Kn.setFromProjectionMatrix(Zn,i.coordinateSystem,i.reversedDepth),Kn.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Zn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Kn.setFromProjectionMatrix(Zn,i.coordinateSystem,i.reversedDepth),Kn.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Zn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Kn.setFromProjectionMatrix(Zn,i.coordinateSystem,i.reversedDepth),Kn.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Zn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Kn.setFromProjectionMatrix(Zn,i.coordinateSystem,i.reversedDepth),Kn.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Zn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Kn.setFromProjectionMatrix(Zn,i.coordinateSystem,i.reversedDepth),Kn.containsPoint(e))return!0}return!1}clone(){return new s}};function Pu(s,e){return s-e}function q1(s,e){return s.z-e.z}function X1(s,e){return e.z-s.z}var Wu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},hn=new ot,Y1=new Ke(1,1,1),pp=new wi,Z1=new Ho,ll=new Vt,ls=new Bt,_o=new N,mp=new N,K1=new N,Iu=new Wu,$t=new Dt,hl=[];function J1(s,e,t=0){let n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)e.setComponent(r+t,o,s.getComponent(r,o))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function hs(s,e){if(s.constructor!==e.constructor){let t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{let t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}var Wo=class extends Dt{constructor(e,t,n=t*2,i){super(new ft,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new bn(t,e,e,Qt,an);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new bn(t,e,e,jr,ii);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new bn(t,e,e,Qt,an);n.colorSpace=yt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let o=e.getAttribute(r),{array:a,itemSize:c,normalized:l}=o,h=new a.constructor(n*c),u=new St(h,c,l);t.setAttribute(r,u)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new St(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vt);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,hn),this.getBoundingBoxAt(r,ll).applyMatrix4(hn),e.union(ll)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,hn),this.getBoundingSphereAt(r,ls).applyMatrix4(hn),e.union(ls)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Pu),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;hn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(Y1.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Pu),c=this._availableGeometryIds.shift(),r[c]=i):(c=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(c,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(i&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let u=t.getAttribute(h),f=n.getAttribute(h);J1(u,f,c);let d=u.itemSize;for(let m=u.count,v=l;m<v;m++){let g=c+m;for(let p=0;p<d;p++)f.setComponent(g,p,0)}f.needsUpdate=!0,f.addUpdateRange(c*d,l*d)}if(i){let h=a.indexStart,u=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let f=0;f<o.count;f++)r.setX(h+f,c+o.getX(f));for(let f=o.count,d=u;f<d;f++)r.setX(h+f,c);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let c=i[o],l=n[c];if(l.active!==!1){if(r.index!==null){if(l.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=l,d=r.index,m=d.array,v=e-u;for(let g=h;g<h+f;g++)m[g]=m[g]+v;d.array.copyWithin(t,h,h+f),d.addUpdateRange(t,f),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=l,f=r.attributes;for(let d in f){let m=f[d],{array:v,itemSize:g}=m;v.copyWithin(e*g,h*g,(h+u)*g),m.addUpdateRange(e*g,u*g)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=r.index?l.indexStart:l.vertexStart,this._nextIndexStart=r.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let r=new Vt,o=n.index,a=n.attributes.position;for(let c=i.start,l=i.start+i.count;c<l;c++){let h=c;o&&(h=o.getX(h)),r.expandByPoint(_o.fromBufferAttribute(a,h))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let r=new Bt;this.getBoundingBoxAt(e,ll),ll.getCenter(r.center);let o=n.index,a=n.attributes.position,c=0;for(let l=i.start,h=i.start+i.count;l<h;l++){let u=l;o&&(u=o.getX(u)),_o.fromBufferAttribute(a,u),c=Math.max(c,r.center.distanceToSquared(_o))}r.radius=Math.sqrt(c),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Pu);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),r=new Int32Array(e);hs(this._multiDrawCounts,i),hs(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),hs(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),hs(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),hs(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new ft,this._initializeGeometry(r));let o=this.geometry;r.index&&hs(r.index.array,o.index.array);for(let a in r.attributes)hs(r.attributes[a].array,o.attributes[a].array)}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,o=this.geometry;$t.material=this.material,$t.geometry.index=o.index,$t.geometry.attributes=o.attributes,$t.geometry.boundingBox===null&&($t.geometry.boundingBox=new Vt),$t.geometry.boundingSphere===null&&($t.geometry.boundingSphere=new Bt);for(let a=0,c=n.length;a<c;a++){if(!n[a].visible||!n[a].active)continue;let l=n[a].geometryIndex,h=i[l];$t.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,$t.matrixWorld).premultiply(r),this.getBoundingBoxAt(l,$t.geometry.boundingBox),this.getBoundingSphereAt(l,$t.geometry.boundingSphere),$t.raycast(e,hl);for(let u=0,f=hl.length;u<f;u++){let d=hl[u];d.object=this,d.batchId=a,t.push(d)}hl.length=0}$t.material=null,$t.geometry.index=null,$t.geometry.attributes={},$t.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,f=this.perObjectFrustumCulled,d=this._indirectTexture,m=d.image.data,v=n.isArrayCamera?Z1:pp;f&&!n.isArrayCamera&&(hn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),pp.setFromProjectionMatrix(hn,n.coordinateSystem,n.reversedDepth));let g=0;if(this.sortObjects){hn.copy(this.matrixWorld).invert(),_o.setFromMatrixPosition(n.matrixWorld).applyMatrix4(hn),mp.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(hn);for(let _=0,y=c.length;_<y;_++)if(c[_].visible&&c[_].active){let M=c[_].geometryIndex;this.getMatrixAt(_,hn),this.getBoundingSphereAt(M,ls).applyMatrix4(hn);let w=!1;if(f&&(w=!v.intersectsSphere(ls,n)),!w){let S=u[M],T=K1.subVectors(ls.center,_o).dot(mp);Iu.push(S.start,S.count,T,_)}}let p=Iu.list,x=this.customSort;x===null?p.sort(r.transparent?X1:q1):x.call(this,p,n);for(let _=0,y=p.length;_<y;_++){let M=p[_];l[g]=M.start*a,h[g]=M.count,m[g]=M.index,g++}Iu.reset()}else for(let p=0,x=c.length;p<x;p++)if(c[p].visible&&c[p].active){let _=c[p].geometryIndex,y=!1;if(f&&(this.getMatrixAt(p,hn),this.getBoundingSphereAt(_,ls).applyMatrix4(hn),y=!v.intersectsSphere(ls,n)),!y){let M=u[_];l[g]=M.start*a,h[g]=M.count,m[g]=p,g++}}d.needsUpdate=!0,this._multiDrawCount=g,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,r,o){this.onBeforeRender(e,null,i,r,o)}},Zt=class extends Gt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bl=new N,kl=new N,gp=new ot,Mo=new Mi,ul=new Bt,Du=new N,vp=new N,Gn=class extends wt{constructor(e=new ft,t=new Zt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Bl.fromBufferAttribute(t,i-1),kl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Bl.distanceTo(kl);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(i),ul.radius+=r,e.ray.intersectsSphere(ul)===!1)return;gp.copy(i).invert(),Mo.copy(e.ray).applyMatrix4(gp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){let p=h.getX(v),x=h.getX(v+1),_=dl(this,e,Mo,c,p,x,v);_&&t.push(_)}if(this.isLineLoop){let v=h.getX(m-1),g=h.getX(d),p=dl(this,e,Mo,c,v,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){let p=dl(this,e,Mo,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=dl(this,e,Mo,c,m-1,d,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function dl(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Bl.fromBufferAttribute(a,i),kl.fromBufferAttribute(a,r),t.distanceSqToSegment(Bl,kl,Du,vp)>n)return;Du.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Du);if(!(l<e.near||l>e.far))return{distance:l,point:vp.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var xp=new N,yp=new N,An=class extends Gn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)xp.fromBufferAttribute(t,i),yp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+xp.distanceTo(yp);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},qo=class extends Gn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Er=class extends Gt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_p=new ot,qu=new Mi,fl=new Bt,pl=new N,Xo=class extends wt{constructor(e=new ft,t=new Er){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(i),fl.radius+=r,e.ray.intersectsSphere(fl)===!1)return;_p.copy(i).invert(),qu.copy(e.ray).applyMatrix4(_p);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,v=d;m<v;m++){let g=l.getX(m);pl.fromBufferAttribute(u,g),Mp(pl,g,c,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,v=d;m<v;m++)pl.fromBufferAttribute(u,m),Mp(pl,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mp(s,e,t,n,i,r,o){let a=qu.distanceSqToPoint(s);if(a<t){let c=new N;qu.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Yo=class extends It{constructor(e,t,n,i,r=Nt,o=Nt,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}},Vl=class extends Yo{constructor(e,t,n,i,r,o,a,c){super({},e,t,n,i,r,o,a,c),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},Gl=class extends It{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Yt,this.minFilter=Yt,this.generateMipmaps=!1,this.needsUpdate=!0}},Ts=class extends It{constructor(e,t,n,i,r,o,a,c,l,h,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Hl=class extends Ts{constructor(e,t,n,i,r,o){super(e,t,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=_n,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Wl=class extends Ts{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,ni),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},ql=class extends It{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Tr=class extends It{constructor(e,t,n=ii,i,r,o,a=Yt,c=Yt,l,h=ys,u=1){if(h!==ys&&h!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Cr=class extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zo=class s extends ft{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,m=n*2+r,v=i+1,g=new N,p=new N;for(let x=0;x<=m;x++){let _=0,y=0,M=0,w=0;if(x<=n){let b=x/n,E=b*Math.PI/2;y=-h-e*Math.cos(E),M=e*Math.sin(E),w=-e*Math.cos(E),_=b*u}else if(x<=n+r){let b=(x-n)/r;y=-h+b*t,M=e,w=0,_=u+b*f}else{let b=(x-n-r)/n,E=b*Math.PI/2;y=h+e*Math.sin(E),M=e*Math.cos(E),w=e*Math.sin(E),_=u+f+b*u}let S=Math.max(0,Math.min(1,_/d)),T=0;x===0?T=.5/i:x===m&&(T=-.5/i);for(let b=0;b<=i;b++){let E=b/i,C=E*Math.PI*2,D=Math.sin(C),O=Math.cos(C);p.x=-M*O,p.y=y,p.z=M*D,a.push(p.x,p.y,p.z),g.set(-M*O,w,M*D),g.normalize(),c.push(g.x,g.y,g.z),l.push(E+T,S)}if(x>0){let b=(x-1)*v;for(let E=0;E<i;E++){let C=b+E,D=b+E+1,O=x*v+E,q=x*v+E+1;o.push(C,D,O),o.push(D,q,O)}}}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ko=class s extends ft{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new N,h=new Fe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Rr=class s extends ft{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,v=[],g=n/2,p=0;x(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(f,3)),this.setAttribute("uv",new et(d,2));function x(){let y=new N,M=new N,w=0,S=(t-e)/n;for(let T=0;T<=r;T++){let b=[],E=T/r,C=E*(t-e)+e;for(let D=0;D<=i;D++){let O=D/i,q=O*c+a,B=Math.sin(q),J=Math.cos(q);M.x=C*B,M.y=-E*n+g,M.z=C*J,u.push(M.x,M.y,M.z),y.set(B,S,J).normalize(),f.push(y.x,y.y,y.z),d.push(O,1-E),b.push(m++)}v.push(b)}for(let T=0;T<i;T++)for(let b=0;b<r;b++){let E=v[b][T],C=v[b+1][T],D=v[b+1][T+1],O=v[b][T+1];(e>0||b!==0)&&(h.push(E,C,O),w+=3),(t>0||b!==r-1)&&(h.push(C,D,O),w+=3)}l.addGroup(p,w,0),p+=w}function _(y){let M=m,w=new Fe,S=new N,T=0,b=y===!0?e:t,E=y===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,g*E,0),f.push(0,E,0),d.push(.5,.5),m++;let C=m;for(let D=0;D<=i;D++){let q=D/i*c+a,B=Math.cos(q),J=Math.sin(q);S.x=b*J,S.y=g*E,S.z=b*B,u.push(S.x,S.y,S.z),f.push(0,E,0),w.x=B*.5+.5,w.y=J*.5*E+.5,d.push(w.x,w.y),m++}for(let D=0;D<i;D++){let O=M+D,q=C+D;y===!0?h.push(q,q+1,O):h.push(q+1,q,O),T+=3}l.addGroup(p,T,y===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pr=class s extends Rr{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Si=class s extends ft{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(r.slice(),3)),this.setAttribute("uv",new et(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let _=new N,y=new N,M=new N;for(let w=0;w<t.length;w+=3)d(t[w+0],_),d(t[w+1],y),d(t[w+2],M),c(_,y,M,x)}function c(x,_,y,M){let w=M+1,S=[];for(let T=0;T<=w;T++){S[T]=[];let b=x.clone().lerp(y,T/w),E=_.clone().lerp(y,T/w),C=w-T;for(let D=0;D<=C;D++)D===0&&T===w?S[T][D]=b:S[T][D]=b.clone().lerp(E,D/C)}for(let T=0;T<w;T++)for(let b=0;b<2*(w-T)-1;b++){let E=Math.floor(b/2);b%2===0?(f(S[T][E+1]),f(S[T+1][E]),f(S[T][E])):(f(S[T][E+1]),f(S[T+1][E+1]),f(S[T+1][E]))}}function l(x){let _=new N;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(x),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let x=new N;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let y=g(x)/2/Math.PI+.5,M=p(x)/Math.PI+.5;o.push(y,1-M)}m(),u()}function u(){for(let x=0;x<o.length;x+=6){let _=o[x+0],y=o[x+2],M=o[x+4],w=Math.max(_,y,M),S=Math.min(_,y,M);w>.9&&S<.1&&(_<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),M<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,_){let y=x*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function m(){let x=new N,_=new N,y=new N,M=new N,w=new Fe,S=new Fe,T=new Fe;for(let b=0,E=0;b<r.length;b+=9,E+=6){x.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),w.set(o[E+0],o[E+1]),S.set(o[E+2],o[E+3]),T.set(o[E+4],o[E+5]),M.copy(x).add(_).add(y).divideScalar(3);let C=g(M);v(w,E+0,x,C),v(S,E+2,_,C),v(T,E+4,y,C)}}function v(x,_,y,M){M<0&&x.x===1&&(o[_]=x.x-1),y.x===0&&y.z===0&&(o[_]=M/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},Jo=class s extends Si{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ml=new N,gl=new N,Lu=new N,vl=new On,jo=class extends ft{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(xs*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:v,b:g,c:p}=vl;if(v.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),vl.getNormal(Lu),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let x=0;x<3;x++){let _=(x+1)%3,y=u[x],M=u[_],w=vl[h[x]],S=vl[h[_]],T=`${y}_${M}`,b=`${M}_${y}`;b in f&&f[b]?(Lu.dot(f[b].normal)<=r&&(d.push(w.x,w.y,w.z),d.push(S.x,S.y,S.z)),f[b]=null):T in f||(f[T]={index0:l[x],index1:l[_],normal:Lu.clone()})}}for(let m in f)if(f[m]){let{index0:v,index1:g}=f[m];ml.fromBufferAttribute(a,v),gl.fromBufferAttribute(a,g),d.push(ml.x,ml.y,ml.z),d.push(gl.x,gl.y,gl.z)}this.setAttribute("position",new et(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Fe:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,i=[],r=[],o=[],a=new N,c=new ot;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(at(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(at(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Cs=class extends mn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Fe){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$o=class extends Cs{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $d(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var xl=new N,Uu=new $d,Nu=new $d,Fu=new $d,Qo=class extends mn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new N){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(xl.subVectors(i[0],i[1]).add(i[0]),l=xl);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(xl.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=xl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Uu.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,v,g),Nu.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,v,g),Fu.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Uu.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Nu.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Fu.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Uu.calc(c),Nu.calc(c),Fu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new N().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bp(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function j1(s,e){let t=1-s;return t*t*e}function $1(s,e){return 2*(1-s)*s*e}function Q1(s,e){return s*s*e}function To(s,e,t,n){return j1(s,e)+$1(s,t)+Q1(s,n)}function eg(s,e){let t=1-s;return t*t*t*e}function tg(s,e){let t=1-s;return 3*t*t*s*e}function ng(s,e){return 3*(1-s)*s*s*e}function ig(s,e){return s*s*s*e}function Co(s,e,t,n,i){return eg(s,e)+tg(s,t)+ng(s,n)+ig(s,i)}var Ir=class extends mn{constructor(e=new Fe,t=new Fe,n=new Fe,i=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Fe){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Co(e,i.x,r.x,o.x,a.x),Co(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ea=class extends mn{constructor(e=new N,t=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new N){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Co(e,i.x,r.x,o.x,a.x),Co(e,i.y,r.y,o.y,a.y),Co(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dr=class extends mn{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends mn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lr=class extends mn{constructor(e=new Fe,t=new Fe,n=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Fe){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(To(e,i.x,r.x,o.x),To(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ur=class extends mn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(To(e,i.x,r.x,o.x),To(e,i.y,r.y,o.y),To(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nr=class extends mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(bp(a,c.x,l.x,h.x,u.x),bp(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Fe().fromArray(i))}return this}},Xl=Object.freeze({__proto__:null,ArcCurve:$o,CatmullRomCurve3:Qo,CubicBezierCurve:Ir,CubicBezierCurve3:ea,EllipseCurve:Cs,LineCurve:Dr,LineCurve3:ta,QuadraticBezierCurve:Lr,QuadraticBezierCurve3:Ur,SplineCurve:Nr}),na=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Xl[i.type]().fromJSON(i))}return this}},Rs=class extends na{constructor(e){super(),this.type="Path",this.currentPoint=new Fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Dr(this.currentPoint.clone(),new Fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Lr(this.currentPoint.clone(),new Fe(e,t),new Fe(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Ir(this.currentPoint.clone(),new Fe(e,t),new Fe(n,i),new Fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Nr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new Cs(e,t,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Jn=class extends Rs{constructor(e){super(e),this.uuid=Mn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Rs().fromJSON(i))}return this}};function sg(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Fm(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=lg(s,e,r,t)),s.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<i;f+=t){let d=s[f],m=s[f+1];d<a&&(a=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return ia(r,o,t,a,c,l,0),o}function Fm(s,e,t,n,i){let r;if(i===_g(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=wp(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=wp(o/n|0,s[o],s[o+1],r);return r&&Fr(r,r.next)&&(ra(r),r=r.next),r}function Ps(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Fr(t,t.next)||Pt(t.prev,t,t.next)===0)){if(ra(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ia(s,e,t,n,i,r,o){if(!s)return;!o&&r&&pg(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?og(s,n,i,r):rg(s)){e.push(c.i,s.i,l.i),ra(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=ag(Ps(s),e),ia(s,e,t,n,i,r,2)):o===2&&cg(s,e,t,n,i,r):ia(Ps(s),e,t,n,i,r,1);break}}}function rg(s){let e=s.prev,t=s,n=s.next;if(Pt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(i,r,o),u=Math.min(a,c,l),f=Math.max(i,r,o),d=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&So(i,a,r,c,o,l,m.x,m.y)&&Pt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function og(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Pt(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(h,u,f),v=Math.max(a,c,l),g=Math.max(h,u,f),p=Xu(d,m,e,t,n),x=Xu(v,g,e,t,n),_=s.prevZ,y=s.nextZ;for(;_&&_.z>=p&&y&&y.z<=x;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&So(a,h,c,u,l,f,_.x,_.y)&&Pt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&So(a,h,c,u,l,f,y.x,y.y)&&Pt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&So(a,h,c,u,l,f,_.x,_.y)&&Pt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&So(a,h,c,u,l,f,y.x,y.y)&&Pt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ag(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Fr(n,i)&&Om(n,t,t.next,i)&&sa(n,i)&&sa(i,n)&&(e.push(n.i,t.i,i.i),ra(t),ra(t.next),t=s=i),t=t.next}while(t!==s);return Ps(t)}function cg(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&vg(o,a)){let c=Bm(o,a);o=Ps(o,o.next),c=Ps(c,c.next),ia(o,e,t,n,i,r,0),ia(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function lg(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Fm(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(gg(l))}i.sort(hg);for(let r=0;r<i.length;r++)t=ug(i[r],t);return t}function hg(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function ug(s,e){let t=dg(s,e);if(!t)return e;let n=Bm(t,s);return Ps(n,n.next),Ps(t,t.next)}function dg(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(Fr(s,t))return t;do{if(Fr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&zm(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);sa(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&fg(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function fg(s,e){return Pt(s.prev,s,e.prev)<0&&Pt(e.next,s,s.next)<0}function pg(s,e,t,n){let i=s;do i.z===0&&(i.z=Xu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,mg(i)}function mg(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function Xu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function gg(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function zm(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function So(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&zm(s,e,t,n,i,r,o,a)}function vg(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!xg(s,e)&&(sa(s,e)&&sa(e,s)&&yg(s,e)&&(Pt(s.prev,s,e.prev)||Pt(s,e.prev,e))||Fr(s,e)&&Pt(s.prev,s,s.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Fr(s,e){return s.x===e.x&&s.y===e.y}function Om(s,e,t,n){let i=_l(Pt(s,e,t)),r=_l(Pt(s,e,n)),o=_l(Pt(t,n,s)),a=_l(Pt(t,n,e));return!!(i!==r&&o!==a||i===0&&yl(s,t,e)||r===0&&yl(s,n,e)||o===0&&yl(t,s,n)||a===0&&yl(t,e,n))}function yl(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function _l(s){return s>0?1:s<0?-1:0}function xg(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Om(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function sa(s,e){return Pt(s.prev,s,s.next)<0?Pt(s,e,s.next)>=0&&Pt(s,s.prev,e)>=0:Pt(s,e,s.prev)<0||Pt(s,s.next,e)<0}function yg(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Bm(s,e){let t=Yu(s.i,s.x,s.y),n=Yu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function wp(s,e,t,n){let i=Yu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ra(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Yu(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _g(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Zu=class{static triangulate(e,t,n=2){return sg(e,t,n)}},Pn=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Sp(e),Ap(n,e);let o=e.length;t.forEach(Sp);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Ap(n,t[c]);let a=Zu.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Sp(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Ap(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var oa=class s extends ft{constructor(e=new Jn([new Fe(.5,.5),new Fe(-.5,.5),new Fe(-.5,-.5),new Fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new et(i,3)),this.setAttribute("uv",new et(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Mg,_,y=!1,M,w,S,T;p&&(_=p.getSpacedPoints(h),y=!0,f=!1,M=p.computeFrenetFrames(h,!1),w=new N,S=new N,T=new N),f||(g=0,d=0,m=0,v=0);let b=a.extractPoints(l),E=b.shape,C=b.holes;if(!Pn.isClockWise(E)){E=E.reverse();for(let ye=0,_e=C.length;ye<_e;ye++){let ee=C[ye];Pn.isClockWise(ee)&&(C[ye]=ee.reverse())}}function O(ye){let ee=10000000000000001e-36,te=ye[0];for(let de=1;de<=ye.length;de++){let ue=de%ye.length,fe=ye[ue],Re=fe.x-te.x,De=fe.y-te.y,I=Re*Re+De*De,A=Math.max(Math.abs(fe.x),Math.abs(fe.y),Math.abs(te.x),Math.abs(te.y)),z=ee*A*A;if(I<=z){ye.splice(ue,1),de--;continue}te=fe}}O(E),C.forEach(O);let q=C.length,B=E;for(let ye=0;ye<q;ye++){let _e=C[ye];E=E.concat(_e)}function J(ye,_e,ee){return _e||console.error("THREE.ExtrudeGeometry: vec does not exist"),ye.clone().addScaledVector(_e,ee)}let ae=E.length;function Y(ye,_e,ee){let te,de,ue,fe=ye.x-_e.x,Re=ye.y-_e.y,De=ee.x-ye.x,I=ee.y-ye.y,A=fe*fe+Re*Re,z=fe*I-Re*De;if(Math.abs(z)>Number.EPSILON){let Z=Math.sqrt(A),H=Math.sqrt(De*De+I*I),F=_e.x-Re/Z,oe=_e.y+fe/Z,j=ee.x-I/H,ne=ee.y+De/H,le=((j-F)*I-(ne-oe)*De)/(fe*I-Re*De);te=F+fe*le-ye.x,de=oe+Re*le-ye.y;let $=te*te+de*de;if($<=2)return new Fe(te,de);ue=Math.sqrt($/2)}else{let Z=!1;fe>Number.EPSILON?De>Number.EPSILON&&(Z=!0):fe<-Number.EPSILON?De<-Number.EPSILON&&(Z=!0):Math.sign(Re)===Math.sign(I)&&(Z=!0),Z?(te=-Re,de=fe,ue=Math.sqrt(A)):(te=fe,de=Re,ue=Math.sqrt(A/2))}return new Fe(te/ue,de/ue)}let G=[];for(let ye=0,_e=B.length,ee=_e-1,te=ye+1;ye<_e;ye++,ee++,te++)ee===_e&&(ee=0),te===_e&&(te=0),G[ye]=Y(B[ye],B[ee],B[te]);let ce=[],ie,ge=G.concat();for(let ye=0,_e=q;ye<_e;ye++){let ee=C[ye];ie=[];for(let te=0,de=ee.length,ue=de-1,fe=te+1;te<de;te++,ue++,fe++)ue===de&&(ue=0),fe===de&&(fe=0),ie[te]=Y(ee[te],ee[ue],ee[fe]);ce.push(ie),ge=ge.concat(ie)}let he;if(g===0)he=Pn.triangulateShape(B,C);else{let ye=[],_e=[];for(let ee=0;ee<g;ee++){let te=ee/g,de=d*Math.cos(te*Math.PI/2),ue=m*Math.sin(te*Math.PI/2)+v;for(let fe=0,Re=B.length;fe<Re;fe++){let De=J(B[fe],G[fe],ue);Ne(De.x,De.y,-de),te===0&&ye.push(De)}for(let fe=0,Re=q;fe<Re;fe++){let De=C[fe];ie=ce[fe];let I=[];for(let A=0,z=De.length;A<z;A++){let Z=J(De[A],ie[A],ue);Ne(Z.x,Z.y,-de),te===0&&I.push(Z)}te===0&&_e.push(I)}}he=Pn.triangulateShape(ye,_e)}let re=he.length,pe=m+v;for(let ye=0;ye<ae;ye++){let _e=f?J(E[ye],ge[ye],pe):E[ye];y?(S.copy(M.normals[0]).multiplyScalar(_e.x),w.copy(M.binormals[0]).multiplyScalar(_e.y),T.copy(_[0]).add(S).add(w),Ne(T.x,T.y,T.z)):Ne(_e.x,_e.y,0)}for(let ye=1;ye<=h;ye++)for(let _e=0;_e<ae;_e++){let ee=f?J(E[_e],ge[_e],pe):E[_e];y?(S.copy(M.normals[ye]).multiplyScalar(ee.x),w.copy(M.binormals[ye]).multiplyScalar(ee.y),T.copy(_[ye]).add(S).add(w),Ne(T.x,T.y,T.z)):Ne(ee.x,ee.y,u/h*ye)}for(let ye=g-1;ye>=0;ye--){let _e=ye/g,ee=d*Math.cos(_e*Math.PI/2),te=m*Math.sin(_e*Math.PI/2)+v;for(let de=0,ue=B.length;de<ue;de++){let fe=J(B[de],G[de],te);Ne(fe.x,fe.y,u+ee)}for(let de=0,ue=C.length;de<ue;de++){let fe=C[de];ie=ce[de];for(let Re=0,De=fe.length;Re<De;Re++){let I=J(fe[Re],ie[Re],te);y?Ne(I.x,I.y+_[h-1].y,_[h-1].x+ee):Ne(I.x,I.y,u+ee)}}}X(),K();function X(){let ye=i.length/3;if(f){let _e=0,ee=ae*_e;for(let te=0;te<re;te++){let de=he[te];Ue(de[2]+ee,de[1]+ee,de[0]+ee)}_e=h+g*2,ee=ae*_e;for(let te=0;te<re;te++){let de=he[te];Ue(de[0]+ee,de[1]+ee,de[2]+ee)}}else{for(let _e=0;_e<re;_e++){let ee=he[_e];Ue(ee[2],ee[1],ee[0])}for(let _e=0;_e<re;_e++){let ee=he[_e];Ue(ee[0]+ae*h,ee[1]+ae*h,ee[2]+ae*h)}}n.addGroup(ye,i.length/3-ye,0)}function K(){let ye=i.length/3,_e=0;be(B,_e),_e+=B.length;for(let ee=0,te=C.length;ee<te;ee++){let de=C[ee];be(de,_e),_e+=de.length}n.addGroup(ye,i.length/3-ye,1)}function be(ye,_e){let ee=ye.length;for(;--ee>=0;){let te=ee,de=ee-1;de<0&&(de=ye.length-1);for(let ue=0,fe=h+g*2;ue<fe;ue++){let Re=ae*ue,De=ae*(ue+1),I=_e+te+Re,A=_e+de+Re,z=_e+de+De,Z=_e+te+De;He(I,A,z,Z)}}}function Ne(ye,_e,ee){c.push(ye),c.push(_e),c.push(ee)}function Ue(ye,_e,ee){We(ye),We(_e),We(ee);let te=i.length/3,de=x.generateTopUV(n,i,te-3,te-2,te-1);L(de[0]),L(de[1]),L(de[2])}function He(ye,_e,ee,te){We(ye),We(_e),We(te),We(_e),We(ee),We(te);let de=i.length/3,ue=x.generateSideWallUV(n,i,de-6,de-3,de-2,de-1);L(ue[0]),L(ue[1]),L(ue[3]),L(ue[1]),L(ue[2]),L(ue[3])}function We(ye){i.push(c[ye*3+0]),i.push(c[ye*3+1]),i.push(c[ye*3+2])}function L(ye){r.push(ye.x),r.push(ye.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return bg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Xl[i.type]().fromJSON(i)),new s(n,e.options)}},Mg={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new Fe(r,o),new Fe(a,c),new Fe(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],v=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Fe(o,1-c),new Fe(l,1-u),new Fe(f,1-m),new Fe(v,1-p)]:[new Fe(a,1-c),new Fe(h,1-u),new Fe(d,1-m),new Fe(g,1-p)]}};function bg(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var aa=class s extends Si{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ca=class s extends ft{constructor(e=[new Fe(0,-.5),new Fe(.5,0),new Fe(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=at(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new N,f=new Fe,d=new N,m=new N,v=new N,g=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(m)}for(let x=0;x<=t;x++){let _=n+x*h*i,y=Math.sin(_),M=Math.cos(_);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*y,u.y=e[w].y,u.z=e[w].x*M,o.push(u.x,u.y,u.z),f.x=x/t,f.y=w/(e.length-1),a.push(f.x,f.y);let S=c[3*w+0]*y,T=c[3*w+1],b=c[3*w+0]*M;l.push(S,T,b)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let y=_+x*e.length,M=y,w=y+e.length,S=y+e.length+1,T=y+1;r.push(M,w,T),r.push(S,T,w)}this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("uv",new et(a,2)),this.setAttribute("normal",new et(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},zr=class s extends Si{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Is=class s extends ft{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,f=t/c,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let x=p*f-o;for(let _=0;_<l;_++){let y=_*u-r;m.push(y,-x,0),v.push(0,0,1),g.push(_/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){let _=x+l*p,y=x+l*(p+1),M=x+1+l*(p+1),w=x+1+l*p;d.push(_,y,w),d.push(y,M,w)}this.setIndex(d),this.setAttribute("position",new et(m,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},la=class s extends ft{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=e,f=(t-e)/i,d=new N,m=new Fe;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){let p=r+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let v=0;v<i;v++){let g=v*(n+1);for(let p=0;p<n;p++){let x=p+g,_=x,y=x+n+1,M=x+n+2,w=x+1;a.push(_,y,w),a.push(y,M,w)}}this.setIndex(a),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ha=class s extends ft{constructor(e=new Jn([new Fe(0,.5),new Fe(-.5,-.5),new Fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new et(i,3)),this.setAttribute("normal",new et(r,3)),this.setAttribute("uv",new et(o,2));function l(h){let u=i.length/3,f=h.extractPoints(t),d=f.shape,m=f.holes;Pn.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let x=m[g];Pn.isClockWise(x)===!0&&(m[g]=x.reverse())}let v=Pn.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let x=m[g];d=d.concat(x)}for(let g=0,p=d.length;g<p;g++){let x=d[g];i.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let g=0,p=v.length;g<p;g++){let x=v[g],_=x[0]+u,y=x[1]+u,M=x[2]+u;n.push(_,y,M),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return wg(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function wg(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Or=class s extends ft{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new N,f=new N,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let x=[],_=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let w=M/t;u.x=-e*Math.cos(i+w*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(i+w*r)*Math.sin(o+_*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(w+y,1-_),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let _=h[p][x+1],y=h[p][x],M=h[p+1][x],w=h[p+1][x+1];(p!==0||o>0)&&d.push(_,y,w),(p!==n-1||c<Math.PI)&&d.push(y,M,w)}this.setIndex(d),this.setAttribute("position",new et(m,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ua=class s extends Si{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},da=class s extends ft{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new N,u=new N,f=new N;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){let v=m/i*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(v),u.y=(e+t*Math.cos(g))*Math.sin(v),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){let v=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,x=(i+1)*d+m;o.push(v,g,x),o.push(g,p,x)}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},fa=class s extends ft{constructor(e=1,t=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],c=[],l=[],h=[],u=new N,f=new N,d=new N,m=new N,v=new N,g=new N,p=new N;for(let _=0;_<=n;++_){let y=_/n*r*Math.PI*2;x(y,r,o,e,d),x(y+.01,r,o,e,m),g.subVectors(m,d),p.addVectors(m,d),v.crossVectors(g,p),p.crossVectors(v,g),v.normalize(),p.normalize();for(let M=0;M<=i;++M){let w=M/i*Math.PI*2,S=-t*Math.cos(w),T=t*Math.sin(w);u.x=d.x+(S*p.x+T*v.x),u.y=d.y+(S*p.y+T*v.y),u.z=d.z+(S*p.z+T*v.z),c.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),l.push(f.x,f.y,f.z),h.push(_/n),h.push(M/i)}}for(let _=1;_<=n;_++)for(let y=1;y<=i;y++){let M=(i+1)*(_-1)+(y-1),w=(i+1)*_+(y-1),S=(i+1)*_+y,T=(i+1)*(_-1)+y;a.push(M,w,T),a.push(w,S,T)}this.setIndex(a),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(h,2));function x(_,y,M,w,S){let T=Math.cos(_),b=Math.sin(_),E=M/y*_,C=Math.cos(E);S.x=w*(2+C)*.5*T,S.y=w*(2+C)*b*.5,S.z=w*Math.sin(E)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},pa=class s extends ft{constructor(e=new Ur(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,c=new N,l=new Fe,h=new N,u=[],f=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(f,3)),this.setAttribute("uv",new et(d,2));function v(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),x(),p()}function g(_){h=e.getPointAt(_/t,h);let y=o.normals[_],M=o.binormals[_];for(let w=0;w<=i;w++){let S=w/i*Math.PI*2,T=Math.sin(S),b=-Math.cos(S);c.x=b*y.x+T*M.x,c.y=b*y.y+T*M.y,c.z=b*y.z+T*M.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let y=1;y<=i;y++){let M=(i+1)*(_-1)+(y-1),w=(i+1)*_+(y-1),S=(i+1)*_+y,T=(i+1)*(_-1)+y;m.push(M,w,T),m.push(w,S,T)}}function x(){for(let _=0;_<=t;_++)for(let y=0;y<=i;y++)l.x=_/t,l.y=y/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Xl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ma=class extends ft{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new N,r=new N;if(e.index!==null){let o=e.attributes.position,a=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],f=u.start,d=u.count;for(let m=f,v=f+d;m<v;m+=3)for(let g=0;g<3;g++){let p=a.getX(m+g),x=a.getX(m+(g+1)%3);i.fromBufferAttribute(o,p),r.fromBufferAttribute(o,x),Ep(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){let h=3*a+l,u=3*a+(l+1)%3;i.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),Ep(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new et(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Ep(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var Tp=Object.freeze({__proto__:null,BoxGeometry:qi,CapsuleGeometry:Zo,CircleGeometry:Ko,ConeGeometry:Pr,CylinderGeometry:Rr,DodecahedronGeometry:Jo,EdgesGeometry:jo,ExtrudeGeometry:oa,IcosahedronGeometry:aa,LatheGeometry:ca,OctahedronGeometry:zr,PlaneGeometry:Is,PolyhedronGeometry:Si,RingGeometry:la,ShapeGeometry:ha,SphereGeometry:Or,TetrahedronGeometry:ua,TorusGeometry:da,TorusKnotGeometry:fa,TubeGeometry:pa,WireframeGeometry:ma}),ga=class extends Gt{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ke(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},va=class extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Br=class extends Gt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ei,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xa=class extends Br{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ya=class extends Gt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ke(16777215),this.specular=new Ke(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ei,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Yr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_a=class extends Gt{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ke(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ei,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ma=class extends Gt{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ei,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},ba=class extends Gt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ei,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Yr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},kr=class extends Gt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vr=class extends Gt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},wa=class extends Gt{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Ke(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ei,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sa=class extends Zt{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function vs(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function km(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Vm(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Ku(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Qd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}function Sg(s,e,t,n,i=30){let r=s.clone();r.name=e;let o=[];for(let c=0;c<r.tracks.length;++c){let l=r.tracks[c],h=l.getValueSize(),u=[],f=[];for(let d=0;d<l.times.length;++d){let m=l.times[d]*i;if(!(m<t||m>=n)){u.push(l.times[d]);for(let v=0;v<h;++v)f.push(l.values[d*h+v])}}u.length!==0&&(l.times=vs(u,l.times.constructor),l.values=vs(f,l.values.constructor),o.push(l))}r.tracks=o;let a=1/0;for(let c=0;c<r.tracks.length;++c)a>r.tracks[c].times[0]&&(a=r.tracks[c].times[0]);for(let c=0;c<r.tracks.length;++c)r.tracks[c].shift(-1*a);return r.resetDuration(),r}function Ag(s,e=0,t=s,n=30){n<=0&&(n=30);let i=t.tracks.length,r=e/n;for(let o=0;o<i;++o){let a=t.tracks[o],c=a.ValueTypeName;if(c==="bool"||c==="string")continue;let l=s.tracks.find(function(p){return p.name===a.name&&p.ValueTypeName===c});if(l===void 0)continue;let h=0,u=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0,d=l.getValueSize();l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);let m=a.times.length-1,v;if(r<=a.times[0]){let p=h,x=u-h;v=a.values.slice(p,x)}else if(r>=a.times[m]){let p=m*u+h,x=p+u-h;v=a.values.slice(p,x)}else{let p=a.createInterpolant(),x=h,_=u-h;p.evaluate(r),v=p.resultBuffer.slice(x,_)}c==="quaternion"&&new kt().fromArray(v).normalize().conjugate().toArray(v);let g=l.times.length;for(let p=0;p<g;++p){let x=p*d+f;if(c==="quaternion")kt.multiplyQuaternionsFlat(l.values,x,v,0,l.values,x);else{let _=d-f*2;for(let y=0;y<_;++y)l.values[x+y]-=v[y]}}}return s.blendMode=Zh,s}var Yl=class{static convertArray(e,t){return vs(e,t)}static isTypedArray(e){return km(e)}static getKeyframeOrder(e){return Vm(e)}static sortedArray(e,t,n){return Ku(e,t,n)}static flattenJSON(e,t,n,i){Qd(e,t,n,i)}static subclip(e,t,n,i,r=30){return Sg(e,t,n,i,r)}static makeClipAdditive(e,t=0,n=e,i=30){return Ag(e,t,n,i)}},Zi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Aa=class extends Zi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bi,endingEnd:Bi}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ki:r=e,a=2*t-n;break;case gr:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ki:o=e,c=2*n-t;break;case gr:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,x=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,_=(-1-d)*g+(1.5+d)*v+.5*m,y=d*g-d*v;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+x*o[l+M]+_*o[c+M]+y*o[u+M];return r}},Gr=class extends Zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Ea=class extends Zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},cn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vs(t,this.TimeBufferType),this.values=vs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vs(e.times,Array),values:vs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Aa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case mr:t=this.InterpolantFactoryMethodDiscrete;break;case Io:t=this.InterpolantFactoryMethodLinear;break;case Ao:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return Io;case this.InterpolantFactoryMethodSmooth:return Ao}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&km(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ao,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let v=t[u+m];if(v!==t[f+m]||v!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=Io;var $n=class extends cn{constructor(e,t,n){super(e,t,n)}};$n.prototype.ValueTypeName="bool";$n.prototype.ValueBufferType=Array;$n.prototype.DefaultInterpolation=mr;$n.prototype.InterpolantFactoryMethodLinear=void 0;$n.prototype.InterpolantFactoryMethodSmooth=void 0;var Hr=class extends cn{constructor(e,t,n,i){super(e,t,n,i)}};Hr.prototype.ValueTypeName="color";var Ki=class extends cn{constructor(e,t,n,i){super(e,t,n,i)}};Ki.prototype.ValueTypeName="number";var Ta=class extends Zi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)kt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ji=class extends cn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ta(this.times,this.values,this.getValueSize(),e)}};Ji.prototype.ValueTypeName="quaternion";Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Qn=class extends cn{constructor(e,t,n){super(e,t,n)}};Qn.prototype.ValueTypeName="string";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=mr;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends cn{constructor(e,t,n,i){super(e,t,n,i)}};ji.prototype.ValueTypeName="vector";var $i=class{constructor(e="",t=-1,n=[],i=Lc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Mn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Tg(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(cn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Vm(c);c=Ku(c,1,h),l=Ku(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ki(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,v){if(d.length!==0){let g=[],p=[];Qd(d,g,p,m),g.length!==0&&v.push(new u(f,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let v=0;v<f[m].morphTargets.length;v++)d[f[m].morphTargets[v]]=-1;for(let v in d){let g=[],p=[];for(let x=0;x!==f[m].morphTargets.length;++x){let _=f[m];g.push(_.time),p.push(_.morphTarget===v?1:0)}i.push(new Ki(".morphTargetInfluence["+v+"]",g,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(ji,d+".position",f,"pos",i),n(Ji,d+".quaternion",f,"rot",i),n(ji,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Eg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ki;case"vector":case"vector2":case"vector3":case"vector4":return ji;case"color":return Hr;case"quaternion":return Ji;case"bool":case"boolean":return $n;case"string":return Qn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Tg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Eg(s.type);if(s.times===void 0){let t=[],n=[];Qd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var kn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Wr=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ef=new Wr,Kt=class{constructor(e){this.manager=e!==void 0?e:ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Kt.DEFAULT_MATERIAL_NAME="__DEFAULT";var mi={},Ju=class extends Error{constructor(e,t){super(e),this.response=t}},In=class extends Kt{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=kn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(mi[e]!==void 0){mi[e].push({onLoad:t,onProgress:n,onError:i});return}mi[e]=[],mi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=mi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,v=0,g=new ReadableStream({start(p){x();function x(){u.read().then(({done:_,value:y})=>{if(_)p.close();else{v+=y.byteLength;let M=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let w=0,S=h.length;w<S;w++){let T=h[w];T.onProgress&&T.onProgress(M)}p.enqueue(y),x()}},_=>{p.error(_)})}}});return new Response(g)}else throw new Ju(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{kn.add(`file:${e}`,l);let h=mi[e];delete mi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=mi[e];if(h===void 0)throw this.manager.itemError(e),l;delete mi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Zl=class extends Kt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new In(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(c){i?i(c):console.error(c),r.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=$i.parse(e[n]);t.push(i)}return t}},Kl=class extends Kt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=[],a=new Ts,c=new In(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(r.withCredentials);let l=0;function h(u){c.load(e[u],function(f){let d=r.parse(f,!0);o[u]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},l+=1,l===6&&(d.mipmapCount===1&&(a.minFilter=Nt),a.image=o,a.format=d.format,a.needsUpdate=!0,t&&t(a))},n,i)}if(Array.isArray(e))for(let u=0,f=e.length;u<f;++u)h(u);else c.load(e,function(u){let f=r.parse(u,!0);if(f.isCubemap){let d=f.mipmaps.length/f.mipmapCount;for(let m=0;m<d;m++){o[m]={mipmaps:[]};for(let v=0;v<f.mipmapCount;v++)o[m].mipmaps.push(f.mipmaps[m*f.mipmapCount+v]),o[m].format=f.format,o[m].width=f.width,o[m].height=f.height}a.image=o}else a.image.width=f.width,a.image.height=f.height,a.mipmaps=f.mipmaps;f.mipmapCount===1&&(a.minFilter=Nt),a.format=f.format,a.needsUpdate=!0,t&&t(a)},n,i);return a}},lr=new WeakMap,Qi=class extends Kt{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=kn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=lr.get(o);u===void 0&&(u=[],lr.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=yr("img");function c(){h(),t&&t(this);let u=lr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}lr.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),kn.remove(`image:${e}`);let f=lr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}lr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),kn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}},Jl=class extends Kt{constructor(e){super(e)}load(e,t,n,i){let r=new Xi;r.colorSpace=rn;let o=new Qi(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function c(l){o.load(e[l],function(h){r.images[l]=h,a++,a===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let l=0;l<e.length;++l)c(l);return r}},jl=class extends Kt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new bn,a=new In(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:_n,o.wrapT=l.wrapT!==void 0?l.wrapT:_n,o.magFilter=l.magFilter!==void 0?l.magFilter:Nt,o.minFilter=l.minFilter!==void 0?l.minFilter:Nt,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=En),l.mipmapCount===1&&(o.minFilter=Nt),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,i),o}},$l=class extends Kt{constructor(e){super(e)}load(e,t,n,i){let r=new It,o=new Qi(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Hn=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ca=class extends Hn{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},zu=new ot,Cp=new N,Rp=new N,Ra=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wi,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Cp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cp),Rp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rp),t.updateMatrixWorld(),zu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ju=class extends Ra{constructor(){super(new Ut(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ms*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Pa=class extends Hn{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ju}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Pp=new ot,bo=new N,Ou=new N,$u=class extends Ra{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Fe(4,2),this._viewportCount=6,this._viewports=[new _t(2,1,1,1),new _t(0,1,1,1),new _t(3,1,1,1),new _t(1,1,1,1),new _t(3,0,1,1),new _t(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),bo.setFromMatrixPosition(e.matrixWorld),n.position.copy(bo),Ou.copy(n.position),Ou.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ou),n.updateMatrixWorld(),i.makeTranslation(-bo.x,-bo.y,-bo.z),Pp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pp,n.coordinateSystem,n.reversedDepth)}},Ia=class extends Hn{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new $u}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ds=class extends Ss{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qu=class extends Ra{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Da=class extends Hn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Qu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},La=class extends Hn{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},Ua=class extends Hn{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},Na=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new N)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*i),t.addScaledVector(o[2],.488603*r),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*i)),t.addScaledVector(o[5],1.092548*(i*r)),t.addScaledVector(o[6],.315392*(3*r*r-1)),t.addScaledVector(o[7],1.092548*(n*r)),t.addScaledVector(o[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*i),t.addScaledVector(o[2],2*.511664*r),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*i),t.addScaledVector(o[5],2*.429043*i*r),t.addScaledVector(o[6],.743125*r*r-.247708),t.addScaledVector(o[7],2*.429043*n*r),t.addScaledVector(o[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}},Fa=class extends Hn{constructor(e=new Na,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},za=class s extends Kt{constructor(e){super(e),this.textures={}}load(e,t,n,i){let r=this,o=new In(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(c){i?i(c):console.error(c),r.manager.itemError(e)}},n,i)}parse(e){let t=this.textures;function n(r){return t[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),t[r]}let i=this.createMaterialFromType(e.type);if(e.uuid!==void 0&&(i.uuid=e.uuid),e.name!==void 0&&(i.name=e.name),e.color!==void 0&&i.color!==void 0&&i.color.setHex(e.color),e.roughness!==void 0&&(i.roughness=e.roughness),e.metalness!==void 0&&(i.metalness=e.metalness),e.sheen!==void 0&&(i.sheen=e.sheen),e.sheenColor!==void 0&&(i.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(i.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(e.emissive),e.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(e.specular),e.specularIntensity!==void 0&&(i.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(i.shininess=e.shininess),e.clearcoat!==void 0&&(i.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(i.dispersion=e.dispersion),e.iridescence!==void 0&&(i.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(i.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(i.transmission=e.transmission),e.thickness!==void 0&&(i.thickness=e.thickness),e.attenuationDistance!==void 0&&(i.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(i.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(i.fog=e.fog),e.flatShading!==void 0&&(i.flatShading=e.flatShading),e.blending!==void 0&&(i.blending=e.blending),e.combine!==void 0&&(i.combine=e.combine),e.side!==void 0&&(i.side=e.side),e.shadowSide!==void 0&&(i.shadowSide=e.shadowSide),e.opacity!==void 0&&(i.opacity=e.opacity),e.transparent!==void 0&&(i.transparent=e.transparent),e.alphaTest!==void 0&&(i.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(i.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(i.depthFunc=e.depthFunc),e.depthTest!==void 0&&(i.depthTest=e.depthTest),e.depthWrite!==void 0&&(i.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(i.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(i.blendSrc=e.blendSrc),e.blendDst!==void 0&&(i.blendDst=e.blendDst),e.blendEquation!==void 0&&(i.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(i.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(i.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(i.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(i.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(i.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(i.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(i.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(i.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(i.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(i.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(i.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(i.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(i.rotation=e.rotation),e.linewidth!==void 0&&(i.linewidth=e.linewidth),e.dashSize!==void 0&&(i.dashSize=e.dashSize),e.gapSize!==void 0&&(i.gapSize=e.gapSize),e.scale!==void 0&&(i.scale=e.scale),e.polygonOffset!==void 0&&(i.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(i.dithering=e.dithering),e.alphaToCoverage!==void 0&&(i.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(i.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(i.visible=e.visible),e.toneMapped!==void 0&&(i.toneMapped=e.toneMapped),e.userData!==void 0&&(i.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?i.vertexColors=e.vertexColors>0:i.vertexColors=e.vertexColors),e.uniforms!==void 0)for(let r in e.uniforms){let o=e.uniforms[r];switch(i.uniforms[r]={},o.type){case"t":i.uniforms[r].value=n(o.value);break;case"c":i.uniforms[r].value=new Ke().setHex(o.value);break;case"v2":i.uniforms[r].value=new Fe().fromArray(o.value);break;case"v3":i.uniforms[r].value=new N().fromArray(o.value);break;case"v4":i.uniforms[r].value=new _t().fromArray(o.value);break;case"m3":i.uniforms[r].value=new ht().fromArray(o.value);break;case"m4":i.uniforms[r].value=new ot().fromArray(o.value);break;default:i.uniforms[r].value=o.value}}if(e.defines!==void 0&&(i.defines=e.defines),e.vertexShader!==void 0&&(i.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(i.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(i.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)i.extensions[r]=e.extensions[r];if(e.lights!==void 0&&(i.lights=e.lights),e.clipping!==void 0&&(i.clipping=e.clipping),e.size!==void 0&&(i.size=e.size),e.sizeAttenuation!==void 0&&(i.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(i.map=n(e.map)),e.matcap!==void 0&&(i.matcap=n(e.matcap)),e.alphaMap!==void 0&&(i.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(i.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(i.bumpScale=e.bumpScale),e.normalMap!==void 0&&(i.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(i.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new Fe().fromArray(r)}return e.displacementMap!==void 0&&(i.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(i.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(i.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(i.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(i.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(i.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(i.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(i.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(i.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(i.envMap=n(e.envMap)),e.envMapRotation!==void 0&&i.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(i.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(i.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(i.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(i.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(i.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(i.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(i.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(i.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(i.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(i.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(i.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(i.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(i.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(i.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(e.sheenRoughnessMap)),i}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return s.createMaterialFromType(e)}static createMaterialFromType(e){let t={ShadowMaterial:ga,SpriteMaterial:Sr,RawShaderMaterial:va,ShaderMaterial:pn,PointsMaterial:Er,MeshPhysicalMaterial:xa,MeshStandardMaterial:Br,MeshPhongMaterial:ya,MeshToonMaterial:_a,MeshNormalMaterial:Ma,MeshLambertMaterial:ba,MeshDepthMaterial:kr,MeshDistanceMaterial:Vr,MeshBasicMaterial:Vn,MeshMatcapMaterial:wa,LineDashedMaterial:Sa,LineBasicMaterial:Zt,Material:Gt};return new t[e]}},qr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Oa=class extends ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Ba=class extends Kt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new In(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(c){i?i(c):console.error(c),r.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(d,m){if(t[m]!==void 0)return t[m];let g=d.interleavedBuffers[m],p=r(d,g.buffer),x=dr(g.type,p),_=new Es(x,g.stride);return _.uuid=g.uuid,t[m]=_,_}function r(d,m){if(n[m]!==void 0)return n[m];let g=d.arrayBuffers[m],p=new Uint32Array(g).buffer;return n[m]=p,p}let o=e.isInstancedBufferGeometry?new Oa:new ft,a=e.data.index;if(a!==void 0){let d=dr(a.type,a.array);o.setIndex(new St(d,1))}let c=e.data.attributes;for(let d in c){let m=c[d],v;if(m.isInterleavedBufferAttribute){let g=i(e.data,m.data);v=new Yi(g,m.itemSize,m.offset,m.normalized)}else{let g=dr(m.type,m.array),p=m.isInstancedBufferAttribute?bi:St;v=new p(g,m.itemSize,m.normalized)}m.name!==void 0&&(v.name=m.name),m.usage!==void 0&&v.setUsage(m.usage),o.setAttribute(d,v)}let l=e.data.morphAttributes;if(l)for(let d in l){let m=l[d],v=[];for(let g=0,p=m.length;g<p;g++){let x=m[g],_;if(x.isInterleavedBufferAttribute){let y=i(e.data,x.data);_=new Yi(y,x.itemSize,x.offset,x.normalized)}else{let y=dr(x.type,x.array);_=new St(y,x.itemSize,x.normalized)}x.name!==void 0&&(_.name=x.name),v.push(_)}o.morphAttributes[d]=v}e.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let u=e.data.groups||e.data.drawcalls||e.data.offsets;if(u!==void 0)for(let d=0,m=u.length;d!==m;++d){let v=u[d];o.addGroup(v.start,v.count,v.materialIndex)}let f=e.data.boundingSphere;return f!==void 0&&(o.boundingSphere=new Bt().fromJSON(f)),e.name&&(o.name=e.name),e.userData&&(o.userData=e.userData),o}},Ql=class extends Kt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=this.path===""?qr.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||o;let a=new In(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){let l=null;try{l=JSON.parse(c)}catch(u){i!==void 0&&i(u),console.error("THREE:ObjectLoader: Can't parse "+e+".",u.message);return}let h=l.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}r.parse(l,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?qr.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let r=new In(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let o=await r.loadAsync(e,t),a=JSON.parse(o),c=a.metadata;if(c===void 0||c.type===void 0||c.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(a)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),o=this.parseImages(e.images,function(){t!==void 0&&t(l)}),a=this.parseTextures(e.textures,o),c=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,r,c,a,n),h=this.parseSkeletons(e.skeletons,l);if(this.bindSkeletons(l,h),this.bindLightTargets(l),t!==void 0){let u=!1;for(let f in o)if(o[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&t(l)}return l}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),o=this.parseTextures(e.textures,r),a=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,i,a,o,t),l=this.parseSkeletons(e.skeletons,c);return this.bindSkeletons(c,l),this.bindLightTargets(c),c}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let r=new Jn().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),e!==void 0)for(let r=0,o=e.length;r<o;r++){let a=new Vo().fromJSON(e[r],i);n[a.uuid]=a}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new Ba;for(let r=0,o=e.length;r<o;r++){let a,c=e[r];switch(c.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(c);break;default:c.type in Tp?a=Tp[c.type].fromJSON(c,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${c.type}"`)}a.uuid=c.uuid,c.name!==void 0&&(a.name=c.name),c.userData!==void 0&&(a.userData=c.userData),n[c.uuid]=a}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let r=new za;r.setTextures(t);for(let o=0,a=e.length;o<a;o++){let c=e[o];n[c.uuid]===void 0&&(n[c.uuid]=r.parse(c)),i[c.uuid]=n[c.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],r=$i.parse(i);t[r.uuid]=r}return t}parseImages(e,t){let n=this,i={},r;function o(c){return n.manager.itemStart(c),r.load(c,function(){n.manager.itemEnd(c)},void 0,function(){n.manager.itemError(c),n.manager.itemEnd(c)})}function a(c){if(typeof c=="string"){let l=c,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(l)?l:n.resourcePath+l;return o(h)}else return c.data?{data:dr(c.type,c.data),width:c.width,height:c.height}:null}if(e!==void 0&&e.length>0){let c=new Wr(t);r=new Qi(c),r.setCrossOrigin(this.crossOrigin);for(let l=0,h=e.length;l<h;l++){let u=e[l],f=u.url;if(Array.isArray(f)){let d=[];for(let m=0,v=f.length;m<v;m++){let g=f[m],p=a(g);p!==null&&(p instanceof HTMLImageElement?d.push(p):d.push(new bn(p.data,p.width,p.height)))}i[u.uuid]=new Bn(d)}else{let d=a(u.url);i[u.uuid]=new Bn(d)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function r(o){if(typeof o=="string"){let a=o,c=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:t.resourcePath+a;return await i.loadAsync(c)}else return o.data?{data:dr(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){i=new Qi(this.manager),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=e.length;o<a;o++){let c=e[o],l=c.url;if(Array.isArray(l)){let h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u],m=await r(d);m!==null&&(m instanceof HTMLImageElement?h.push(m):h.push(new bn(m.data,m.width,m.height)))}n[c.uuid]=new Bn(h)}else{let h=await r(c.url);n[c.uuid]=new Bn(h)}}}return n}parseTextures(e,t){function n(r,o){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),o[r])}let i={};if(e!==void 0)for(let r=0,o=e.length;r<o;r++){let a=e[r];a.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',a.uuid),t[a.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",a.image);let c=t[a.image],l=c.data,h;Array.isArray(l)?(h=new Xi,l.length===6&&(h.needsUpdate=!0)):(l&&l.data?h=new bn:h=new It,l&&(h.needsUpdate=!0)),h.source=c,h.uuid=a.uuid,a.name!==void 0&&(h.name=a.name),a.mapping!==void 0&&(h.mapping=n(a.mapping,Cg)),a.channel!==void 0&&(h.channel=a.channel),a.offset!==void 0&&h.offset.fromArray(a.offset),a.repeat!==void 0&&h.repeat.fromArray(a.repeat),a.center!==void 0&&h.center.fromArray(a.center),a.rotation!==void 0&&(h.rotation=a.rotation),a.wrap!==void 0&&(h.wrapS=n(a.wrap[0],Ip),h.wrapT=n(a.wrap[1],Ip)),a.format!==void 0&&(h.format=a.format),a.internalFormat!==void 0&&(h.internalFormat=a.internalFormat),a.type!==void 0&&(h.type=a.type),a.colorSpace!==void 0&&(h.colorSpace=a.colorSpace),a.minFilter!==void 0&&(h.minFilter=n(a.minFilter,Dp)),a.magFilter!==void 0&&(h.magFilter=n(a.magFilter,Dp)),a.anisotropy!==void 0&&(h.anisotropy=a.anisotropy),a.flipY!==void 0&&(h.flipY=a.flipY),a.generateMipmaps!==void 0&&(h.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(h.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(h.compareFunction=a.compareFunction),a.userData!==void 0&&(h.userData=a.userData),i[a.uuid]=h}return i}parseObject(e,t,n,i,r){let o;function a(f){return t[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",f),t[f]}function c(f){if(f!==void 0){if(Array.isArray(f)){let d=[];for(let m=0,v=f.length;m<v;m++){let g=f[m];n[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),d.push(n[g])}return d}return n[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",f),n[f]}}function l(f){return i[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",f),i[f]}let h,u;switch(e.type){case"Scene":o=new zo,e.background!==void 0&&(Number.isInteger(e.background)?o.background=new Ke(e.background):o.background=l(e.background)),e.environment!==void 0&&(o.environment=l(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?o.fog=new Fo(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(o.fog=new No(e.fog.color,e.fog.density)),e.fog.name!==""&&(o.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(o.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(o.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&o.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":o=new Ut(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(o.focus=e.focus),e.zoom!==void 0&&(o.zoom=e.zoom),e.filmGauge!==void 0&&(o.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(o.filmOffset=e.filmOffset),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"OrthographicCamera":o=new Ds(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(o.zoom=e.zoom),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"AmbientLight":o=new La(e.color,e.intensity);break;case"DirectionalLight":o=new Da(e.color,e.intensity),o.target=e.target||"";break;case"PointLight":o=new Ia(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":o=new Ua(e.color,e.intensity,e.width,e.height);break;case"SpotLight":o=new Pa(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),o.target=e.target||"";break;case"HemisphereLight":o=new Ca(e.color,e.groundColor,e.intensity);break;case"LightProbe":o=new Fa().fromJSON(e);break;case"SkinnedMesh":h=a(e.geometry),u=c(e.material),o=new ko(h,u),e.bindMode!==void 0&&(o.bindMode=e.bindMode),e.bindMatrix!==void 0&&o.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(o.skeleton=e.skeleton);break;case"Mesh":h=a(e.geometry),u=c(e.material),o=new Dt(h,u);break;case"InstancedMesh":h=a(e.geometry),u=c(e.material);let f=e.count,d=e.instanceMatrix,m=e.instanceColor;o=new Go(h,u,f),o.instanceMatrix=new bi(new Float32Array(d.array),16),m!==void 0&&(o.instanceColor=new bi(new Float32Array(m.array),m.itemSize));break;case"BatchedMesh":h=a(e.geometry),u=c(e.material),o=new Wo(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,u),o.geometry=h,o.perObjectFrustumCulled=e.perObjectFrustumCulled,o.sortObjects=e.sortObjects,o._drawRanges=e.drawRanges,o._reservedRanges=e.reservedRanges,o._geometryInfo=e.geometryInfo.map(v=>{let g=null,p=null;return v.boundingBox!==void 0&&(g=new Vt().fromJSON(v.boundingBox)),v.boundingSphere!==void 0&&(p=new Bt().fromJSON(v.boundingSphere)),{...v,boundingBox:g,boundingSphere:p}}),o._instanceInfo=e.instanceInfo,o._availableInstanceIds=e._availableInstanceIds,o._availableGeometryIds=e._availableGeometryIds,o._nextIndexStart=e.nextIndexStart,o._nextVertexStart=e.nextVertexStart,o._geometryCount=e.geometryCount,o._maxInstanceCount=e.maxInstanceCount,o._maxVertexCount=e.maxVertexCount,o._maxIndexCount=e.maxIndexCount,o._geometryInitialized=e.geometryInitialized,o._matricesTexture=l(e.matricesTexture.uuid),o._indirectTexture=l(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(o._colorsTexture=l(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(o.boundingSphere=new Bt().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(o.boundingBox=new Vt().fromJSON(e.boundingBox));break;case"LOD":o=new Bo;break;case"Line":o=new Gn(a(e.geometry),c(e.material));break;case"LineLoop":o=new qo(a(e.geometry),c(e.material));break;case"LineSegments":o=new An(a(e.geometry),c(e.material));break;case"PointCloud":case"Points":o=new Xo(a(e.geometry),c(e.material));break;case"Sprite":o=new Oo(c(e.material));break;case"Group":o=new vi;break;case"Bone":o=new Ar;break;default:o=new wt}if(o.uuid=e.uuid,e.name!==void 0&&(o.name=e.name),e.matrix!==void 0?(o.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=e.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(e.position!==void 0&&o.position.fromArray(e.position),e.rotation!==void 0&&o.rotation.fromArray(e.rotation),e.quaternion!==void 0&&o.quaternion.fromArray(e.quaternion),e.scale!==void 0&&o.scale.fromArray(e.scale)),e.up!==void 0&&o.up.fromArray(e.up),e.castShadow!==void 0&&(o.castShadow=e.castShadow),e.receiveShadow!==void 0&&(o.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(o.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(o.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(o.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(o.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(o.visible=e.visible),e.frustumCulled!==void 0&&(o.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(o.renderOrder=e.renderOrder),e.userData!==void 0&&(o.userData=e.userData),e.layers!==void 0&&(o.layers.mask=e.layers),e.children!==void 0){let f=e.children;for(let d=0;d<f.length;d++)o.add(this.parseObject(f[d],t,n,i,r))}if(e.animations!==void 0){let f=e.animations;for(let d=0;d<f.length;d++){let m=f[d];o.animations.push(r[m])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(o.autoUpdate=e.autoUpdate);let f=e.levels;for(let d=0;d<f.length;d++){let m=f[d],v=o.getObjectByProperty("uuid",m.object);v!==void 0&&o.addLevel(v,m.distance,m.hysteresis)}}return o}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new wt}})}},Cg={UVMapping:$a,CubeReflectionMapping:ni,CubeRefractionMapping:Ai,EquirectangularReflectionMapping:Zr,EquirectangularRefractionMapping:Kr,CubeUVReflectionMapping:Ls},Ip={RepeatWrapping:Hi,ClampToEdgeWrapping:_n,MirroredRepeatWrapping:pr},Dp={NearestFilter:Yt,NearestMipmapNearestFilter:Vh,NearestMipmapLinearFilter:Us,LinearFilter:Nt,LinearMipmapNearestFilter:Jr,LinearMipmapLinearFilter:En},Bu=new WeakMap,eh=class extends Kt{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=kn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Bu.has(o)===!0)i&&i(Bu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return kn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Bu.set(c,l),kn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});kn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ml,Xr=class{static getContext(){return Ml===void 0&&(Ml=new(window.AudioContext||window.webkitAudioContext)),Ml}static setContext(e){Ml=e}},th=class extends Kt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new In(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{let l=c.slice(0);Xr.getContext().decodeAudioData(l,function(u){t(u)}).catch(a)}catch(l){a(l)}},n,i);function a(c){i?i(c):console.error(c),r.manager.itemError(e)}}},Lp=new ot,Up=new ot,us=new ot,nh=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Ut,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Ut,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,us.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,o=t.near*Math.tan(xs*t.fov*.5)/t.zoom,a,c;Up.elements[12]=-i,Lp.elements[12]=i,a=-o*t.aspect+r,c=o*t.aspect+r,us.elements[0]=2*t.near/(c-a),us.elements[8]=(c+a)/(c-a),this.cameraL.projectionMatrix.copy(us),a=-o*t.aspect-r,c=o*t.aspect-r,us.elements[0]=2*t.near/(c-a),us.elements[8]=(c+a)/(c-a),this.cameraR.projectionMatrix.copy(us)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(Up),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(Lp)}},ka=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Va=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},ds=new N,ku=new kt,Rg=new N,fs=new N,ps=new N,ih=class extends wt{constructor(){super(),this.type="AudioListener",this.context=Xr.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new Va}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);let t=this.context.listener;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(ds,ku,Rg),fs.set(0,0,-1).applyQuaternion(ku),ps.set(0,1,0).applyQuaternion(ku),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(ds.x,n),t.positionY.linearRampToValueAtTime(ds.y,n),t.positionZ.linearRampToValueAtTime(ds.z,n),t.forwardX.linearRampToValueAtTime(fs.x,n),t.forwardY.linearRampToValueAtTime(fs.y,n),t.forwardZ.linearRampToValueAtTime(fs.z,n),t.upX.linearRampToValueAtTime(ps.x,n),t.upY.linearRampToValueAtTime(ps.y,n),t.upZ.linearRampToValueAtTime(ps.z,n)}else t.setPosition(ds.x,ds.y,ds.z),t.setOrientation(fs.x,fs.y,fs.z,ps.x,ps.y,ps.z)}},Ga=class extends wt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(console.warn("THREE.Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},ms=new N,Np=new kt,Pg=new N,gs=new N,sh=class extends Ga{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(ms,Np,Pg),gs.set(0,0,1).applyQuaternion(Np);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(ms.x,n),t.positionY.linearRampToValueAtTime(ms.y,n),t.positionZ.linearRampToValueAtTime(ms.z,n),t.orientationX.linearRampToValueAtTime(gs.x,n),t.orientationY.linearRampToValueAtTime(gs.y,n),t.orientationZ.linearRampToValueAtTime(gs.z,n)}else t.setPosition(ms.x,ms.y,ms.z),t.setOrientation(gs.x,gs.y,gs.z)}},rh=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},Ha=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){kt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;kt.multiplyQuaternionsFlat(e,o,e,t,e,n),kt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},tf="\\[\\]\\.:\\/",Ig=new RegExp("["+tf+"]","g"),nf="[^"+tf+"]",Dg="[^"+tf.replace("\\.","")+"]",Lg=/((?:WC+[\/:])*)/.source.replace("WC",nf),Ug=/(WCOD+)?/.source.replace("WCOD",Dg),Ng=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nf),Fg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nf),zg=new RegExp("^"+Lg+Ug+Ng+Fg+"$"),Og=["material","materials","bones","map"],ed=class{constructor(e,t,n){let i=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ig,"")}static parseTrackName(e){let t=zg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Og.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=ed;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oh=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Mn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,o=r.length,a,c=e.length,l=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let f=arguments[h],d=f.uuid,m=t[d];if(m===void 0){m=c++,t[d]=m,e.push(f);for(let v=0,g=o;v!==g;++v)r[v].push(new At(f,n[v],i[v]))}else if(m<l){a=e[m];let v=--l,g=e[v];t[g.uuid]=m,e[m]=g,t[d]=v,e[v]=f;for(let p=0,x=o;p!==x;++p){let _=r[p],y=_[v],M=_[m];_[m]=y,M===void 0&&(M=new At(f,n[p],i[p])),_[v]=M}}else e[m]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let c=arguments[o],l=c.uuid,h=t[l];if(h!==void 0&&h>=r){let u=r++,f=e[u];t[f.uuid]=h,e[h]=f,t[l]=u,e[u]=c;for(let d=0,m=i;d!==m;++d){let v=n[d],g=v[u],p=v[h];v[h]=g,v[u]=p}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,o=e.length;for(let a=0,c=arguments.length;a!==c;++a){let l=arguments[a],h=l.uuid,u=t[h];if(u!==void 0)if(delete t[h],u<r){let f=--r,d=e[f],m=--o,v=e[m];t[d.uuid]=u,e[u]=d,t[v.uuid]=f,e[f]=v,e.pop();for(let g=0,p=i;g!==p;++g){let x=n[g],_=x[f],y=x[m];x[u]=_,x[f]=y,x.pop()}}else{let f=--o,d=e[f];f>0&&(t[d.uuid]=u),e[u]=d,e.pop();for(let m=0,v=i;m!==v;++m){let g=n[m];g[u]=g[f],g.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],r=this._bindings;if(i!==void 0)return r[i];let o=this._paths,a=this._parsedPaths,c=this._objects,l=c.length,h=this.nCachedObjects_,u=new Array(l);i=r.length,n[e]=i,o.push(e),a.push(t),r.push(u);for(let f=h,d=c.length;f!==d;++f){let m=c[f];u[f]=new At(m,e,t)}return u}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,r=this._parsedPaths,o=this._bindings,a=o.length-1,c=o[a],l=e[a];t[l]=n,o[n]=c,o.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}},Wa=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Bi,endingEnd:Bi};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Nd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Zh:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case Lc:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===Fd;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Ud){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=ki,i.endingEnd=ki):(e?i.endingStart=this.zeroSlopeAtStart?ki:Bi:i.endingStart=gr,t?i.endingEnd=this.zeroSlopeAtEnd?ki:Bi:i.endingEnd=gr)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},Bg=new Float32Array(1),ah=class extends wn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let f=i[u],d=f.name,m=h[d];if(m!==void 0)++m.referenceCount,o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,d));continue}let v=t&&t._propertyBindings[u].binding.parsedPath;m=new Ha(At.create(n,d,v),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,d),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Gr(new Float32Array(2),new Float32Array(2),1,Bg),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?$i.findByName(i,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Lc),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new Wa(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?$i.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},ch=class extends Mr{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n,this.texture=new _i(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},lh=class s{constructor(e){this.value=e}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},kg=0,hh=class extends wn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:kg++}),this.name="",this.usage=xr,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let r=Array.isArray(t[n])?t[n]:[t[n]];for(let o=0;o<r.length;o++)this.uniforms.push(r[o].clone())}return this}clone(){return new this.constructor().copy(this)}},uh=class extends Es{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},dh=class{constructor(e,t,n,i,r,o=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=o,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},Fp=new ot,fh=class{constructor(e,t,n=0,i=1/0){this.ray=new Mi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Fp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fp),this}intersectObject(e,t=!0,n=[]){return td(e,this,n,t),n.sort(zp),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)td(e[i],this,n,t);return n.sort(zp),n}};function zp(s,e){return s.distance-e.distance}function td(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)td(r[o],e,t,!0)}}var ph=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Vg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Vg(){this._document.hidden===!1&&this.reset()}var mh=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=at(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(at(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},gh=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},vh=class s{constructor(e,t,n,i){s.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}},Op=new Fe,xh=class{constructor(e=new Fe(1/0,1/0),t=new Fe(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Op.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Op).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Bp=new N,bl=new N,hr=new N,ur=new N,Vu=new N,Gg=new N,Hg=new N,yh=class{constructor(e=new N,t=new N){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Bp.subVectors(e,this.start),bl.subVectors(this.end,this.start);let n=bl.dot(bl),r=bl.dot(Bp)/n;return t&&(r=at(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=Gg,n=Hg){let i=10000000000000001e-32,r,o,a=this.start,c=e.start,l=this.end,h=e.end;hr.subVectors(l,a),ur.subVectors(h,c),Vu.subVectors(a,c);let u=hr.dot(hr),f=ur.dot(ur),d=ur.dot(Vu);if(u<=i&&f<=i)return t.copy(a),n.copy(c),t.sub(n),t.dot(t);if(u<=i)r=0,o=d/f,o=at(o,0,1);else{let m=hr.dot(Vu);if(f<=i)o=0,r=at(-m/u,0,1);else{let v=hr.dot(ur),g=u*f-v*v;g!==0?r=at((v*d-m*f)/g,0,1):r=0,o=(v*r+d)/f,o<0?(o=0,r=at(-m/u,0,1)):o>1&&(o=1,r=at((v-m)/u,0,1))}}return t.copy(a).add(hr.multiplyScalar(r)),n.copy(c).add(ur.multiplyScalar(o)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},kp=new N,_h=class extends wt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new ft,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,c=32;o<c;o++,a++){let l=o/c*Math.PI*2,h=a/c*Math.PI*2;i.push(Math.cos(l),Math.sin(l),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new et(i,3));let r=new Zt({fog:!1,toneMapped:!1});this.cone=new An(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),kp.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(kp),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},zi=new N,wl=new ot,Gu=new ot,Mh=class extends An{constructor(e){let t=Gm(e),n=new ft,i=[],r=[];for(let l=0;l<t.length;l++){let h=t[l];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new et(i,3)),n.setAttribute("color",new et(r,3));let o=new Zt({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let a=new Ke(255),c=new Ke(65280);this.setColors(a,c)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");Gu.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<t.length;r++){let a=t[r];a.parent&&a.parent.isBone&&(wl.multiplyMatrices(Gu,a.matrixWorld),zi.setFromMatrixPosition(wl),i.setXYZ(o,zi.x,zi.y,zi.z),wl.multiplyMatrices(Gu,a.parent.matrixWorld),zi.setFromMatrixPosition(wl),i.setXYZ(o+1,zi.x,zi.y,zi.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,e.r,e.g,e.b),i.setXYZ(r+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function Gm(s){let e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push(...Gm(s.children[t]));return e}var bh=class extends Dt{constructor(e,t,n){let i=new Or(t,4,2),r=new Vn({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},Wg=new N,Vp=new Ke,Gp=new Ke,wh=class extends wt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new zr(t);i.rotateY(Math.PI*.5),this.material=new Vn({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),o=new Float32Array(r.count*3);i.setAttribute("color",new St(o,3)),this.add(new Dt(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");Vp.copy(this.light.color),Gp.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let r=n<i/2?Vp:Gp;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(Wg.setFromMatrixPosition(this.light.matrixWorld).negate())}},Sh=class extends An{constructor(e=10,t=10,n=4473924,i=8947848){n=new Ke(n),i=new Ke(i);let r=t/2,o=e/t,a=e/2,c=[],l=[];for(let f=0,d=0,m=-a;f<=t;f++,m+=o){c.push(-a,0,m,a,0,m),c.push(m,0,-a,m,0,a);let v=f===r?n:i;v.toArray(l,d),d+=3,v.toArray(l,d),d+=3,v.toArray(l,d),d+=3,v.toArray(l,d),d+=3}let h=new ft;h.setAttribute("position",new et(c,3)),h.setAttribute("color",new et(l,3));let u=new Zt({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Ah=class extends An{constructor(e=10,t=16,n=8,i=64,r=4473924,o=8947848){r=new Ke(r),o=new Ke(o);let a=[],c=[];if(t>1)for(let u=0;u<t;u++){let f=u/t*(Math.PI*2),d=Math.sin(f)*e,m=Math.cos(f)*e;a.push(0,0,0),a.push(d,0,m);let v=u&1?r:o;c.push(v.r,v.g,v.b),c.push(v.r,v.g,v.b)}for(let u=0;u<n;u++){let f=u&1?r:o,d=e-e/n*u;for(let m=0;m<i;m++){let v=m/i*(Math.PI*2),g=Math.sin(v)*d,p=Math.cos(v)*d;a.push(g,0,p),c.push(f.r,f.g,f.b),v=(m+1)/i*(Math.PI*2),g=Math.sin(v)*d,p=Math.cos(v)*d,a.push(g,0,p),c.push(f.r,f.g,f.b)}}let l=new ft;l.setAttribute("position",new et(a,3)),l.setAttribute("color",new et(c,3));let h=new Zt({vertexColors:!0,toneMapped:!1});super(l,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Hp=new N,Sl=new N,Wp=new N,Eh=class extends wt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new ft;i.setAttribute("position",new et([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new Zt({fog:!1,toneMapped:!1});this.lightPlane=new Gn(i,r),this.add(this.lightPlane),i=new ft,i.setAttribute("position",new et([0,0,0,0,0,1],3)),this.targetLine=new Gn(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Hp.setFromMatrixPosition(this.light.matrixWorld),Sl.setFromMatrixPosition(this.light.target.matrixWorld),Wp.subVectors(Sl,Hp),this.lightPlane.lookAt(Sl),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Sl),this.targetLine.scale.z=Wp.length()}},Al=new N,Lt=new Ss,Th=class extends An{constructor(e){let t=new ft,n=new Zt({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(m,v){c(m),c(v)}function c(m){i.push(0,0,0),r.push(0,0,0),o[m]===void 0&&(o[m]=[]),o[m].push(i.length/3-1)}t.setAttribute("position",new et(i,3)),t.setAttribute("color",new et(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let l=new Ke(16755200),h=new Ke(16711680),u=new Ke(43775),f=new Ke(16777215),d=new Ke(3355443);this.setColors(l,h,u,f,d)}setColors(e,t,n,i,r){let a=this.geometry.getAttribute("color");return a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,t.r,t.g,t.b),a.setXYZ(25,t.r,t.g,t.b),a.setXYZ(26,t.r,t.g,t.b),a.setXYZ(27,t.r,t.g,t.b),a.setXYZ(28,t.r,t.g,t.b),a.setXYZ(29,t.r,t.g,t.b),a.setXYZ(30,t.r,t.g,t.b),a.setXYZ(31,t.r,t.g,t.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,i=1,r,o;if(Lt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,o=0;else if(this.camera.coordinateSystem===dn)r=-1,o=1;else if(this.camera.coordinateSystem===_s)r=0,o=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);zt("c",t,e,Lt,0,0,r),zt("t",t,e,Lt,0,0,o),zt("n1",t,e,Lt,-n,-i,r),zt("n2",t,e,Lt,n,-i,r),zt("n3",t,e,Lt,-n,i,r),zt("n4",t,e,Lt,n,i,r),zt("f1",t,e,Lt,-n,-i,o),zt("f2",t,e,Lt,n,-i,o),zt("f3",t,e,Lt,-n,i,o),zt("f4",t,e,Lt,n,i,o),zt("u1",t,e,Lt,n*.7,i*1.1,r),zt("u2",t,e,Lt,-n*.7,i*1.1,r),zt("u3",t,e,Lt,0,i*2,r),zt("cf1",t,e,Lt,-n,0,o),zt("cf2",t,e,Lt,n,0,o),zt("cf3",t,e,Lt,0,-i,o),zt("cf4",t,e,Lt,0,i,o),zt("cn1",t,e,Lt,-n,0,r),zt("cn2",t,e,Lt,n,0,r),zt("cn3",t,e,Lt,0,-i,r),zt("cn4",t,e,Lt,0,i,r),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function zt(s,e,t,n,i,r,o){Al.set(i,r,o).unproject(n);let a=e[s];if(a!==void 0){let c=t.getAttribute("position");for(let l=0,h=a.length;l<h;l++)c.setXYZ(a[l],Al.x,Al.y,Al.z)}}var El=new Vt,Ch=class extends An{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new ft;r.setIndex(new St(n,1)),r.setAttribute("position",new St(i,3)),super(r,new Zt({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&El.setFromObject(this.object),El.isEmpty())return;let e=El.min,t=El.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Rh=class extends An{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new ft;r.setIndex(new St(n,1)),r.setAttribute("position",new et(i,3)),super(r,new Zt({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},Ph=class extends Gn{constructor(e,t=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new ft;o.setAttribute("position",new et(r,3)),o.computeBoundingSphere(),super(o,new Zt({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],c=new ft;c.setAttribute("position",new et(a,3)),c.computeBoundingSphere(),this.add(new Dt(c,new Vn({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},qp=new N,Tl,Hu,Ih=class extends wt{constructor(e=new N(0,0,1),t=new N(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",Tl===void 0&&(Tl=new ft,Tl.setAttribute("position",new et([0,0,0,0,1,0],3)),Hu=new Pr(.5,1,5,1),Hu.translate(0,-.5,0)),this.position.copy(t),this.line=new Gn(Tl,new Zt({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Dt(Hu,new Vn({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{qp.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(qp,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Dh=class extends An{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new ft;i.setAttribute("position",new et(t,3)),i.setAttribute("color",new et(n,3));let r=new Zt({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){let i=new Ke,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Lh=class{constructor(){this.type="ShapePath",this.color=new Ke,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Rs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,o){return this.currentPath.bezierCurveTo(e,t,n,i,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(p){let x=[];for(let _=0,y=p.length;_<y;_++){let M=p[_],w=new Jn;w.curves=M.curves,x.push(w)}return x}function n(p,x){let _=x.length,y=!1;for(let M=_-1,w=0;w<_;M=w++){let S=x[M],T=x[w],b=T.x-S.x,E=T.y-S.y;if(Math.abs(E)>Number.EPSILON){if(E<0&&(S=x[w],b=-b,T=x[M],E=-E),p.y<S.y||p.y>T.y)continue;if(p.y===S.y){if(p.x===S.x)return!0}else{let C=E*(p.x-S.x)-b*(p.y-S.y);if(C===0)return!0;if(C<0)continue;y=!y}}else{if(p.y!==S.y)continue;if(T.x<=p.x&&p.x<=S.x||S.x<=p.x&&p.x<=T.x)return!0}}return y}let i=Pn.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,c,l=[];if(r.length===1)return a=r[0],c=new Jn,c.curves=a.curves,l.push(c),l;let h=!i(r[0].getPoints());h=e?!h:h;let u=[],f=[],d=[],m=0,v;f[m]=void 0,d[m]=[];for(let p=0,x=r.length;p<x;p++)a=r[p],v=a.getPoints(),o=i(v),o=e?!o:o,o?(!h&&f[m]&&m++,f[m]={s:new Jn,p:v},f[m].s.curves=a.curves,h&&m++,d[m]=[]):d[m].push({h:a,p:v[0]});if(!f[0])return t(r);if(f.length>1){let p=!1,x=0;for(let _=0,y=f.length;_<y;_++)u[_]=[];for(let _=0,y=f.length;_<y;_++){let M=d[_];for(let w=0;w<M.length;w++){let S=M[w],T=!0;for(let b=0;b<f.length;b++)n(S.p,f[b].p)&&(_!==b&&x++,T?(T=!1,u[b].push(S)):p=!0);T&&u[_].push(S)}}x>0&&p===!1&&(d=u)}let g;for(let p=0,x=f.length;p<x;p++){c=f[p].s,l.push(c),g=d[p];for(let _=0,y=g.length;_<y;_++)c.holes.push(g[_].h)}return l}},Uh=class extends wn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function qg(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function Xg(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function Yg(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function jh(s,e,t,n){let i=Zg(n);switch(t){case Xh:return s*e;case nc:return s*e/i.components*i.byteLength;case jr:return s*e/i.components*i.byteLength;case $r:return s*e*2/i.components*i.byteLength;case ic:return s*e*2/i.components*i.byteLength;case Yh:return s*e*3/i.components*i.byteLength;case Qt:return s*e*4/i.components*i.byteLength;case sc:return s*e*4/i.components*i.byteLength;case Qr:case eo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case to:case no:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case oc:case cc:return Math.max(s,16)*Math.max(e,8)/4;case rc:case ac:return Math.max(s,8)*Math.max(e,8)/2;case lc:case hc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case uc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case pc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case mc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case gc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case vc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case xc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case yc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case _c:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case bc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case wc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ec:case Tc:case Cc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Rc:case Pc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ic:case Dc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zg(s){switch(s){case Dn:case Gh:return{byteLength:1,components:1};case Ns:case Hh:case Fs:return{byteLength:2,components:1};case ec:case tc:return{byteLength:2,components:4};case ii:case Qa:case an:return{byteLength:4,components:1};case Wh:case qh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var Nh=class{static contain(e,t){return qg(e,t)}static cover(e,t){return Xg(e,t)}static fill(e){return Yg(e)}static getByteLength(e,t,n,i){return jh(e,t,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function d0(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Kg(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],v=u[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let v=u[d];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Jg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jg=`#ifdef USE_ALPHAHASH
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
#endif`,$g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ev=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nv=`#ifdef USE_AOMAP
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
#endif`,iv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sv=`#ifdef USE_BATCHING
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
#endif`,rv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ov=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,av=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lv=`#ifdef USE_IRIDESCENCE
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
#endif`,hv=`#ifdef USE_BUMPMAP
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
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yv=`#define PI 3.141592653589793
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
} // validated`,_v=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mv=`vec3 transformedNormal = objectNormal;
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
#endif`,bv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Av=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ev="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Rv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dv=`#ifdef USE_ENVMAP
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
#endif`,Lv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zv=`#ifdef USE_GRADIENTMAP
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
}`,Ov=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vv=`uniform bool receiveShadow;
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
#endif`,Gv=`#ifdef USE_ENVMAP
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
#endif`,Hv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yv=`PhysicalMaterial material;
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
#endif`,Zv=`struct PhysicalMaterial {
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
}`,Kv=`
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
#endif`,Jv=`#if defined( RE_IndirectDiffuse )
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
#endif`,jv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$v=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rx=`#if defined( USE_POINTS_UV )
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
#endif`,ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ax=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ux=`#ifdef USE_MORPHTARGETS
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
#endif`,dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,px=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xx=`#ifdef USE_NORMALMAP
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
#endif`,yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_x=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ax=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ex=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ux=`float getShadowMask() {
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
}`,Nx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fx=`#ifdef USE_SKINNING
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
#endif`,zx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ox=`#ifdef USE_SKINNING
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
#endif`,Bx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hx=`#ifdef USE_TRANSMISSION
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
#endif`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jx=`uniform sampler2D t2D;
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$x=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t2=`#include <common>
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
}`,n2=`#if DEPTH_PACKING == 3200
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
}`,i2=`#define DISTANCE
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
}`,s2=`#define DISTANCE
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
}`,r2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a2=`uniform float scale;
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
}`,c2=`uniform vec3 diffuse;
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
}`,l2=`#include <common>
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
}`,h2=`uniform vec3 diffuse;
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
}`,u2=`#define LAMBERT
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
}`,d2=`#define LAMBERT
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
}`,f2=`#define MATCAP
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
}`,p2=`#define MATCAP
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
}`,m2=`#define NORMAL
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
}`,g2=`#define NORMAL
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
}`,v2=`#define PHONG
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
}`,x2=`#define PHONG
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
}`,y2=`#define STANDARD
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
}`,_2=`#define STANDARD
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
}`,M2=`#define TOON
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
}`,b2=`#define TOON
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
}`,w2=`uniform float size;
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
}`,S2=`uniform vec3 diffuse;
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
}`,A2=`#include <common>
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
}`,E2=`uniform vec3 color;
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
}`,T2=`uniform float rotation;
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
}`,C2=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:Jg,alphahash_pars_fragment:jg,alphamap_fragment:$g,alphamap_pars_fragment:Qg,alphatest_fragment:ev,alphatest_pars_fragment:tv,aomap_fragment:nv,aomap_pars_fragment:iv,batching_pars_vertex:sv,batching_vertex:rv,begin_vertex:ov,beginnormal_vertex:av,bsdfs:cv,iridescence_fragment:lv,bumpmap_pars_fragment:hv,clipping_planes_fragment:uv,clipping_planes_pars_fragment:dv,clipping_planes_pars_vertex:fv,clipping_planes_vertex:pv,color_fragment:mv,color_pars_fragment:gv,color_pars_vertex:vv,color_vertex:xv,common:yv,cube_uv_reflection_fragment:_v,defaultnormal_vertex:Mv,displacementmap_pars_vertex:bv,displacementmap_vertex:wv,emissivemap_fragment:Sv,emissivemap_pars_fragment:Av,colorspace_fragment:Ev,colorspace_pars_fragment:Tv,envmap_fragment:Cv,envmap_common_pars_fragment:Rv,envmap_pars_fragment:Pv,envmap_pars_vertex:Iv,envmap_physical_pars_fragment:Gv,envmap_vertex:Dv,fog_vertex:Lv,fog_pars_vertex:Uv,fog_fragment:Nv,fog_pars_fragment:Fv,gradientmap_pars_fragment:zv,lightmap_pars_fragment:Ov,lights_lambert_fragment:Bv,lights_lambert_pars_fragment:kv,lights_pars_begin:Vv,lights_toon_fragment:Hv,lights_toon_pars_fragment:Wv,lights_phong_fragment:qv,lights_phong_pars_fragment:Xv,lights_physical_fragment:Yv,lights_physical_pars_fragment:Zv,lights_fragment_begin:Kv,lights_fragment_maps:Jv,lights_fragment_end:jv,logdepthbuf_fragment:$v,logdepthbuf_pars_fragment:Qv,logdepthbuf_pars_vertex:ex,logdepthbuf_vertex:tx,map_fragment:nx,map_pars_fragment:ix,map_particle_fragment:sx,map_particle_pars_fragment:rx,metalnessmap_fragment:ox,metalnessmap_pars_fragment:ax,morphinstance_vertex:cx,morphcolor_vertex:lx,morphnormal_vertex:hx,morphtarget_pars_vertex:ux,morphtarget_vertex:dx,normal_fragment_begin:fx,normal_fragment_maps:px,normal_pars_fragment:mx,normal_pars_vertex:gx,normal_vertex:vx,normalmap_pars_fragment:xx,clearcoat_normal_fragment_begin:yx,clearcoat_normal_fragment_maps:_x,clearcoat_pars_fragment:Mx,iridescence_pars_fragment:bx,opaque_fragment:wx,packing:Sx,premultiplied_alpha_fragment:Ax,project_vertex:Ex,dithering_fragment:Tx,dithering_pars_fragment:Cx,roughnessmap_fragment:Rx,roughnessmap_pars_fragment:Px,shadowmap_pars_fragment:Ix,shadowmap_pars_vertex:Dx,shadowmap_vertex:Lx,shadowmask_pars_fragment:Ux,skinbase_vertex:Nx,skinning_pars_vertex:Fx,skinning_vertex:zx,skinnormal_vertex:Ox,specularmap_fragment:Bx,specularmap_pars_fragment:kx,tonemapping_fragment:Vx,tonemapping_pars_fragment:Gx,transmission_fragment:Hx,transmission_pars_fragment:Wx,uv_pars_fragment:qx,uv_pars_vertex:Xx,uv_vertex:Yx,worldpos_vertex:Zx,background_vert:Kx,background_frag:Jx,backgroundCube_vert:jx,backgroundCube_frag:$x,cube_vert:Qx,cube_frag:e2,depth_vert:t2,depth_frag:n2,distanceRGBA_vert:i2,distanceRGBA_frag:s2,equirect_vert:r2,equirect_frag:o2,linedashed_vert:a2,linedashed_frag:c2,meshbasic_vert:l2,meshbasic_frag:h2,meshlambert_vert:u2,meshlambert_frag:d2,meshmatcap_vert:f2,meshmatcap_frag:p2,meshnormal_vert:m2,meshnormal_frag:g2,meshphong_vert:v2,meshphong_frag:x2,meshphysical_vert:y2,meshphysical_frag:_2,meshtoon_vert:M2,meshtoon_frag:b2,points_vert:w2,points_frag:S2,shadow_vert:A2,shadow_frag:E2,sprite_vert:T2,sprite_frag:C2},Ze={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Xn={basic:{uniforms:tn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:tn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new Ke(0)}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:tn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:tn([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:tn([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new Ke(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:tn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:tn([Ze.points,Ze.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:tn([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:tn([Ze.common,Ze.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:tn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:tn([Ze.sprite,Ze.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distanceRGBA:{uniforms:tn([Ze.common,Ze.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distanceRGBA_vert,fragmentShader:vt.distanceRGBA_frag},shadow:{uniforms:tn([Ze.lights,Ze.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Xn.physical={uniforms:tn([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var $h={r:0,b:0,g:0},ks=new fn,R2=new ot;function P2(s,e,t,n,i,r,o){let a=new Ke(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function v(_){let y=!1,M=m(_);M===null?p(a,c):M&&M.isColor&&(p(M,1),y=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,y){let M=m(y);M&&(M.isCubeTexture||M.mapping===Ls)?(h===void 0&&(h=new Dt(new qi(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Bs(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ks.copy(y.backgroundRotation),ks.x*=-1,ks.y*=-1,ks.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(R2.makeRotationFromEuler(ks)),h.material.toneMapped=yt.getTransfer(M.colorSpace)!==Et,(u!==M||f!==M.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Dt(new Is(2,2),new pn({name:"BackgroundMaterial",uniforms:Bs(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=yt.getTransfer(M.colorSpace)!==Et,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,y){_.getRGB($h,Jd(s)),n.buffers.color.setClear($h.r,$h.g,$h.b,y,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:v,addToRenderList:g,dispose:x}}function I2(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(E,C,D,O,q){let B=!1,J=u(O,D,C);r!==J&&(r=J,l(r.object)),B=d(E,O,D,q),B&&m(E,O,D,q),q!==null&&e.update(q,s.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,y(E,C,D,O),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return s.createVertexArray()}function l(E){return s.bindVertexArray(E)}function h(E){return s.deleteVertexArray(E)}function u(E,C,D){let O=D.wireframe===!0,q=n[E.id];q===void 0&&(q={},n[E.id]=q);let B=q[C.id];B===void 0&&(B={},q[C.id]=B);let J=B[O];return J===void 0&&(J=f(c()),B[O]=J),J}function f(E){let C=[],D=[],O=[];for(let q=0;q<t;q++)C[q]=0,D[q]=0,O[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:O,object:E,attributes:{},index:null}}function d(E,C,D,O){let q=r.attributes,B=C.attributes,J=0,ae=D.getAttributes();for(let Y in ae)if(ae[Y].location>=0){let ce=q[Y],ie=B[Y];if(ie===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(ie=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(ie=E.instanceColor)),ce===void 0||ce.attribute!==ie||ie&&ce.data!==ie.data)return!0;J++}return r.attributesNum!==J||r.index!==O}function m(E,C,D,O){let q={},B=C.attributes,J=0,ae=D.getAttributes();for(let Y in ae)if(ae[Y].location>=0){let ce=B[Y];ce===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(ce=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(ce=E.instanceColor));let ie={};ie.attribute=ce,ce&&ce.data&&(ie.data=ce.data),q[Y]=ie,J++}r.attributes=q,r.attributesNum=J,r.index=O}function v(){let E=r.newAttributes;for(let C=0,D=E.length;C<D;C++)E[C]=0}function g(E){p(E,0)}function p(E,C){let D=r.newAttributes,O=r.enabledAttributes,q=r.attributeDivisors;D[E]=1,O[E]===0&&(s.enableVertexAttribArray(E),O[E]=1),q[E]!==C&&(s.vertexAttribDivisor(E,C),q[E]=C)}function x(){let E=r.newAttributes,C=r.enabledAttributes;for(let D=0,O=C.length;D<O;D++)C[D]!==E[D]&&(s.disableVertexAttribArray(D),C[D]=0)}function _(E,C,D,O,q,B,J){J===!0?s.vertexAttribIPointer(E,C,D,q,B):s.vertexAttribPointer(E,C,D,O,q,B)}function y(E,C,D,O){v();let q=O.attributes,B=D.getAttributes(),J=C.defaultAttributeValues;for(let ae in B){let Y=B[ae];if(Y.location>=0){let G=q[ae];if(G===void 0&&(ae==="instanceMatrix"&&E.instanceMatrix&&(G=E.instanceMatrix),ae==="instanceColor"&&E.instanceColor&&(G=E.instanceColor)),G!==void 0){let ce=G.normalized,ie=G.itemSize,ge=e.get(G);if(ge===void 0)continue;let he=ge.buffer,re=ge.type,pe=ge.bytesPerElement,X=re===s.INT||re===s.UNSIGNED_INT||G.gpuType===Qa;if(G.isInterleavedBufferAttribute){let K=G.data,be=K.stride,Ne=G.offset;if(K.isInstancedInterleavedBuffer){for(let Ue=0;Ue<Y.locationSize;Ue++)p(Y.location+Ue,K.meshPerAttribute);E.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Ue=0;Ue<Y.locationSize;Ue++)g(Y.location+Ue);s.bindBuffer(s.ARRAY_BUFFER,he);for(let Ue=0;Ue<Y.locationSize;Ue++)_(Y.location+Ue,ie/Y.locationSize,re,ce,be*pe,(Ne+ie/Y.locationSize*Ue)*pe,X)}else{if(G.isInstancedBufferAttribute){for(let K=0;K<Y.locationSize;K++)p(Y.location+K,G.meshPerAttribute);E.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let K=0;K<Y.locationSize;K++)g(Y.location+K);s.bindBuffer(s.ARRAY_BUFFER,he);for(let K=0;K<Y.locationSize;K++)_(Y.location+K,ie/Y.locationSize,re,ce,ie*pe,ie/Y.locationSize*K*pe,X)}}else if(J!==void 0){let ce=J[ae];if(ce!==void 0)switch(ce.length){case 2:s.vertexAttrib2fv(Y.location,ce);break;case 3:s.vertexAttrib3fv(Y.location,ce);break;case 4:s.vertexAttrib4fv(Y.location,ce);break;default:s.vertexAttrib1fv(Y.location,ce)}}}}x()}function M(){T();for(let E in n){let C=n[E];for(let D in C){let O=C[D];for(let q in O)h(O[q].object),delete O[q];delete C[D]}delete n[E]}}function w(E){if(n[E.id]===void 0)return;let C=n[E.id];for(let D in C){let O=C[D];for(let q in O)h(O[q].object),delete O[q];delete C[D]}delete n[E.id]}function S(E){for(let C in n){let D=n[C];if(D[E.id]===void 0)continue;let O=D[E.id];for(let q in O)h(O[q].object),delete O[q];delete D[E.id]}}function T(){b(),o=!0,r!==i&&(r=i,l(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function D2(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*f[v];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function L2(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==Qt&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let T=S===Fs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Dn&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==an&&!T)}function c(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:M,maxSamples:w}}function U2(s){let e=this,t=null,n=0,i=!1,r=!1,o=new zn,a=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let x=r?0:n,_=x*4,y=p.clippingState||null;c.value=y,y=h(m,f,_,d);for(let M=0;M!==_;++M)y[M]=t[M];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let p=d+v*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,y=d;_!==v;++_,y+=4)o.copy(u[_]).applyMatrix4(x,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function N2(s){let e=new WeakMap;function t(o,a){return a===Zr?o.mapping=ni:a===Kr&&(o.mapping=Ai),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Zr||a===Kr)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Uo(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var so=4,Hm=[.125,.215,.35,.446,.526,.582],Hs=20,sf=new Ds,Wm=new Ke,rf=null,of=0,af=0,cf=!1,Gs=(1+Math.sqrt(5))/2,io=1/Gs,qm=[new N(-Gs,io,0),new N(Gs,io,0),new N(-io,0,Gs),new N(io,0,Gs),new N(0,Gs,-io),new N(0,Gs,io),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],F2=new N,Nc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=F2}=r;rf=this._renderer.getRenderTarget(),of=this._renderer.getActiveCubeFace(),af=this._renderer.getActiveMipmapLevel(),cf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ym(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(rf,of,af),this._renderer.xr.enabled=cf,e.scissorTest=!1,Qh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ni||e.mapping===Ai?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rf=this._renderer.getRenderTarget(),of=this._renderer.getActiveCubeFace(),af=this._renderer.getActiveMipmapLevel(),cf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nt,minFilter:Nt,generateMipmaps:!1,type:Fs,format:Qt,colorSpace:Wi,depthBuffer:!1},i=Xm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xm(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=z2(r)),this._blurMaterial=O2(r,e,t)}return i}_compileMaterial(e){let t=new Dt(this._lodPlanes[0],e);this._renderer.compile(t,sf)}_sceneToCubeUV(e,t,n,i,r){let c=new Ut(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Wm),u.toneMapping=ti,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let v=new Vn({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),g=new Dt(new qi,v),p=!1,x=e.background;x?x.isColor&&(v.color.copy(x),e.background=null,p=!0):(v.color.copy(Wm),p=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):y===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let M=this._cubeSize;Qh(i,y*M,_>2?M:0,M,M),u.setRenderTarget(i),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ni||e.mapping===Ai;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ym());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Dt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Qh(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,sf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=qm[(i-r-1)%qm.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Dt(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Hs-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):Hs;g>Hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Hs}`);let p=[],x=0;for(let S=0;S<Hs;++S){let T=S/v,b=Math.exp(-T*T/2);p.push(b),S===0?x+=b:S<g&&(x+=2*b)}for(let S=0;S<p.length;S++)p[S]=p[S]/x;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;let y=this._sizeLods[i],M=3*y*(i>_-so?i-_+so:0),w=4*(this._cubeSize-y);Qh(t,M,w,3*y,2*y),c.setRenderTarget(t),c.render(u,sf)}};function z2(s){let e=[],t=[],n=[],i=s,r=s-so+1+Hm.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-so?c=Hm[o-s+so-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,v=3,g=2,p=1,x=new Float32Array(v*m*d),_=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let w=0;w<d;w++){let S=w%3*2/3-1,T=w>2?0:-1,b=[S,T,0,S+2/3,T,0,S+2/3,T+1,0,S,T,0,S+2/3,T+1,0,S,T+1,0];x.set(b,v*m*w),_.set(f,g*m*w);let E=[w,w,w,w,w,w];y.set(E,p*m*w)}let M=new ft;M.setAttribute("position",new St(x,v)),M.setAttribute("uv",new St(_,g)),M.setAttribute("faceIndex",new St(y,p)),e.push(M),i>so&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Xm(s,e,t){let n=new Sn(s,e,t);return n.texture.mapping=Ls,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qh(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function O2(s,e,t){let n=new Float32Array(Hs),i=new N(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:xf(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Ym(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xf(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Zm(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function xf(){return`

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
	`}function B2(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Zr||c===Kr,h=c===ni||c===Ai;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Nc(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new Nc(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function k2(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&_r("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function V2(s,e,t,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,m=u.attributes.position,v=0;if(d!==null){let x=d.array;v=d.version;for(let _=0,y=x.length;_<y;_+=3){let M=x[_+0],w=x[_+1],S=x[_+2];f.push(M,w,w,S,S,M)}}else if(m!==void 0){let x=m.array;v=m.version;for(let _=0,y=x.length/3-1;_<y;_+=3){let M=_+0,w=_+1,S=_+2;f.push(M,w,w,S,S,M)}}else return;let g=new(Zd(f)?wr:br)(f,1);g.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function G2(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,m);let p=0;for(let x=0;x<m;x++)p+=d[x]*v[x];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function H2(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function W2(s,e,t){let n=new WeakMap,i=new _t;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),v===!0&&(_=3);let y=a.attributes.position.count*_,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*M*4*u),S=new bs(w,y,M,u);S.type=an,S.needsUpdate=!0;let T=_*4;for(let E=0;E<u;E++){let C=g[E],D=p[E],O=x[E],q=y*M*4*E;for(let B=0;B<C.count;B++){let J=B*T;d===!0&&(i.fromBufferAttribute(C,B),w[q+J+0]=i.x,w[q+J+1]=i.y,w[q+J+2]=i.z,w[q+J+3]=0),m===!0&&(i.fromBufferAttribute(D,B),w[q+J+4]=i.x,w[q+J+5]=i.y,w[q+J+6]=i.z,w[q+J+7]=0),v===!0&&(i.fromBufferAttribute(O,B),w[q+J+8]=i.x,w[q+J+9]=i.y,w[q+J+10]=i.z,w[q+J+11]=O.itemSize===4?i.w:1)}}f={count:u,texture:S,size:new Fe(y,M)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function q2(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var f0=new It,Km=new Tr(1,1),p0=new bs,m0=new _i,g0=new Xi,Jm=[],jm=[],$m=new Float32Array(16),Qm=new Float32Array(9),e0=new Float32Array(4);function oo(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Jm[i];if(r===void 0&&(r=new Float32Array(i),Jm[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Ht(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Wt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function tu(s,e){let t=jm[e];t===void 0&&(t=new Int32Array(e),jm[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function X2(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Y2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;s.uniform2fv(this.addr,e),Wt(t,e)}}function Z2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;s.uniform3fv(this.addr,e),Wt(t,e)}}function K2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;s.uniform4fv(this.addr,e),Wt(t,e)}}function J2(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;e0.set(n),s.uniformMatrix2fv(this.addr,!1,e0),Wt(t,n)}}function j2(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;Qm.set(n),s.uniformMatrix3fv(this.addr,!1,Qm),Wt(t,n)}}function $2(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;$m.set(n),s.uniformMatrix4fv(this.addr,!1,$m),Wt(t,n)}}function Q2(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function e3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;s.uniform2iv(this.addr,e),Wt(t,e)}}function t3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;s.uniform3iv(this.addr,e),Wt(t,e)}}function n3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;s.uniform4iv(this.addr,e),Wt(t,e)}}function i3(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function s3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;s.uniform2uiv(this.addr,e),Wt(t,e)}}function r3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;s.uniform3uiv(this.addr,e),Wt(t,e)}}function o3(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;s.uniform4uiv(this.addr,e),Wt(t,e)}}function a3(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Km.compareFunction=Kh,r=Km):r=f0,t.setTexture2D(e||r,i)}function c3(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||m0,i)}function l3(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||g0,i)}function h3(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||p0,i)}function u3(s){switch(s){case 5126:return X2;case 35664:return Y2;case 35665:return Z2;case 35666:return K2;case 35674:return J2;case 35675:return j2;case 35676:return $2;case 5124:case 35670:return Q2;case 35667:case 35671:return e3;case 35668:case 35672:return t3;case 35669:case 35673:return n3;case 5125:return i3;case 36294:return s3;case 36295:return r3;case 36296:return o3;case 35678:case 36198:case 36298:case 36306:case 35682:return a3;case 35679:case 36299:case 36307:return c3;case 35680:case 36300:case 36308:case 36293:return l3;case 36289:case 36303:case 36311:case 36292:return h3}}function d3(s,e){s.uniform1fv(this.addr,e)}function f3(s,e){let t=oo(e,this.size,2);s.uniform2fv(this.addr,t)}function p3(s,e){let t=oo(e,this.size,3);s.uniform3fv(this.addr,t)}function m3(s,e){let t=oo(e,this.size,4);s.uniform4fv(this.addr,t)}function g3(s,e){let t=oo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function v3(s,e){let t=oo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function x3(s,e){let t=oo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function y3(s,e){s.uniform1iv(this.addr,e)}function _3(s,e){s.uniform2iv(this.addr,e)}function M3(s,e){s.uniform3iv(this.addr,e)}function b3(s,e){s.uniform4iv(this.addr,e)}function w3(s,e){s.uniform1uiv(this.addr,e)}function S3(s,e){s.uniform2uiv(this.addr,e)}function A3(s,e){s.uniform3uiv(this.addr,e)}function E3(s,e){s.uniform4uiv(this.addr,e)}function T3(s,e,t){let n=this.cache,i=e.length,r=tu(t,i);Ht(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||f0,r[o])}function C3(s,e,t){let n=this.cache,i=e.length,r=tu(t,i);Ht(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||m0,r[o])}function R3(s,e,t){let n=this.cache,i=e.length,r=tu(t,i);Ht(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||g0,r[o])}function P3(s,e,t){let n=this.cache,i=e.length,r=tu(t,i);Ht(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||p0,r[o])}function I3(s){switch(s){case 5126:return d3;case 35664:return f3;case 35665:return p3;case 35666:return m3;case 35674:return g3;case 35675:return v3;case 35676:return x3;case 5124:case 35670:return y3;case 35667:case 35671:return _3;case 35668:case 35672:return M3;case 35669:case 35673:return b3;case 5125:return w3;case 36294:return S3;case 36295:return A3;case 36296:return E3;case 35678:case 36198:case 36298:case 36306:case 35682:return T3;case 35679:case 36299:case 36307:return C3;case 35680:case 36300:case 36308:case 36293:return R3;case 36289:case 36303:case 36311:case 36292:return P3}}var hf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u3(t.type)}},uf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I3(t.type)}},df=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},lf=/(\w+)(\])?(\[|\.)?/g;function t0(s,e){s.seq.push(e),s.map[e.id]=e}function D3(s,e,t){let n=s.name,i=n.length;for(lf.lastIndex=0;;){let r=lf.exec(n),o=lf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){t0(t,l===void 0?new hf(a,s,e):new uf(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new df(a),t0(t,u)),t=u}}}var ro=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);D3(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function n0(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var L3=37297,U3=0;function N3(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var i0=new ht;function F3(s){yt._getMatrix(i0,yt.workingColorSpace,s);let e=`mat3( ${i0.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(s)){case vr:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function s0(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+N3(s.getShaderSource(e),a)}else return r}function z3(s,e){let t=F3(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function O3(s,e){let t;switch(e){case Ed:t="Linear";break;case Td:t="Reinhard";break;case Cd:t="Cineon";break;case Rd:t="ACESFilmic";break;case Id:t="AgX";break;case Dd:t="Neutral";break;case Pd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var eu=new N;function B3(){yt.getLuminanceCoefficients(eu);let s=eu.x.toFixed(4),e=eu.y.toFixed(4),t=eu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k3(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uc).join(`
`)}function V3(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function G3(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Uc(s){return s!==""}function r0(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function o0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var H3=/^[ \t]*#include +<([\w\d./]+)>/gm;function ff(s){return s.replace(H3,q3)}var W3=new Map;function q3(s,e){let t=vt[e];if(t===void 0){let n=W3.get(e);if(n!==void 0)t=vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ff(t)}var X3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function a0(s){return s.replace(X3,Y3)}function Y3(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function c0(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Z3(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===zh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===rd?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Wn&&(e="SHADOWMAP_TYPE_VSM"),e}function K3(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ni:case Ai:e="ENVMAP_TYPE_CUBE";break;case Ls:e="ENVMAP_TYPE_CUBE_UV";break}return e}function J3(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ai&&(e="ENVMAP_MODE_REFRACTION"),e}function j3(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Yr:e="ENVMAP_BLENDING_MULTIPLY";break;case Sd:e="ENVMAP_BLENDING_MIX";break;case Ad:e="ENVMAP_BLENDING_ADD";break}return e}function $3(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Q3(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Z3(t),l=K3(t),h=J3(t),u=j3(t),f=$3(t),d=k3(t),m=V3(r),v=i.createProgram(),g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Uc).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Uc).join(`
`),p.length>0&&(p+=`
`)):(g=[c0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uc).join(`
`),p=[c0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?vt.tonemapping_pars_fragment:"",t.toneMapping!==ti?O3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,z3("linearToOutputTexel",t.outputColorSpace),B3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Uc).join(`
`)),o=ff(o),o=r0(o,t),o=o0(o,t),a=ff(a),a=r0(a,t),a=o0(a,t),o=a0(o),a=a0(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=x+g+o,y=x+p+a,M=n0(i,i.VERTEX_SHADER,_),w=n0(i,i.FRAGMENT_SHADER,y);i.attachShader(v,M),i.attachShader(v,w),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function S(C){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(v)||"",O=i.getShaderInfoLog(M)||"",q=i.getShaderInfoLog(w)||"",B=D.trim(),J=O.trim(),ae=q.trim(),Y=!0,G=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,M,w);else{let ce=s0(i,M,"vertex"),ie=s0(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+ce+`
`+ie)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(J===""||ae==="")&&(G=!1);G&&(C.diagnostics={runnable:Y,programLog:B,vertexShader:{log:J,prefix:g},fragmentShader:{log:ae,prefix:p}})}i.deleteShader(M),i.deleteShader(w),T=new ro(i,v),b=G3(i,v)}let T;this.getUniforms=function(){return T===void 0&&S(this),T};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(v,L3)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=U3++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=w,this}var ey=0,pf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new mf(e),t.set(e,n)),n}},mf=class{constructor(e){this.id=ey++,this.code=e,this.usedTimes=0}};function ty(s,e,t,n,i,r,o){let a=new ws,c=new pf,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,E,C,D,O){let q=D.fog,B=O.geometry,J=b.isMeshStandardMaterial?D.environment:null,ae=(b.isMeshStandardMaterial?t:e).get(b.envMap||J),Y=ae&&ae.mapping===Ls?ae.image.height:null,G=m[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let ce=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ie=ce!==void 0?ce.length:0,ge=0;B.morphAttributes.position!==void 0&&(ge=1),B.morphAttributes.normal!==void 0&&(ge=2),B.morphAttributes.color!==void 0&&(ge=3);let he,re,pe,X;if(G){let st=Xn[G];he=st.vertexShader,re=st.fragmentShader}else he=b.vertexShader,re=b.fragmentShader,c.update(b),pe=c.getVertexShaderID(b),X=c.getFragmentShaderID(b);let K=s.getRenderTarget(),be=s.state.buffers.depth.getReversed(),Ne=O.isInstancedMesh===!0,Ue=O.isBatchedMesh===!0,He=!!b.map,We=!!b.matcap,L=!!ae,ye=!!b.aoMap,_e=!!b.lightMap,ee=!!b.bumpMap,te=!!b.normalMap,de=!!b.displacementMap,ue=!!b.emissiveMap,fe=!!b.metalnessMap,Re=!!b.roughnessMap,De=b.anisotropy>0,I=b.clearcoat>0,A=b.dispersion>0,z=b.iridescence>0,Z=b.sheen>0,H=b.transmission>0,F=De&&!!b.anisotropyMap,oe=I&&!!b.clearcoatMap,j=I&&!!b.clearcoatNormalMap,ne=I&&!!b.clearcoatRoughnessMap,le=z&&!!b.iridescenceMap,$=z&&!!b.iridescenceThicknessMap,me=Z&&!!b.sheenColorMap,Ie=Z&&!!b.sheenRoughnessMap,Pe=!!b.specularMap,Me=!!b.specularColorMap,ke=!!b.specularIntensityMap,k=H&&!!b.transmissionMap,Se=H&&!!b.thicknessMap,Ae=!!b.gradientMap,Oe=!!b.alphaMap,Te=b.alphaTest>0,xe=!!b.alphaHash,Xe=!!b.extensions,Be=ti;b.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Be=s.toneMapping);let ut={shaderID:G,shaderType:b.type,shaderName:b.name,vertexShader:he,fragmentShader:re,defines:b.defines,customVertexShaderID:pe,customFragmentShaderID:X,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Ue,batchingColor:Ue&&O._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&O.instanceColor!==null,instancingMorph:Ne&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?s.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Wi,alphaToCoverage:!!b.alphaToCoverage,map:He,matcap:We,envMap:L,envMapMode:L&&ae.mapping,envMapCubeUVHeight:Y,aoMap:ye,lightMap:_e,bumpMap:ee,normalMap:te,displacementMap:f&&de,emissiveMap:ue,normalMapObjectSpace:te&&b.normalMapType===Bd,normalMapTangentSpace:te&&b.normalMapType===Ei,metalnessMap:fe,roughnessMap:Re,anisotropy:De,anisotropyMap:F,clearcoat:I,clearcoatMap:oe,clearcoatNormalMap:j,clearcoatRoughnessMap:ne,dispersion:A,iridescence:z,iridescenceMap:le,iridescenceThicknessMap:$,sheen:Z,sheenColorMap:me,sheenRoughnessMap:Ie,specularMap:Pe,specularColorMap:Me,specularIntensityMap:ke,transmission:H,transmissionMap:k,thicknessMap:Se,gradientMap:Ae,opaque:b.transparent===!1&&b.blending===Vi&&b.alphaToCoverage===!1,alphaMap:Oe,alphaTest:Te,alphaHash:xe,combine:b.combine,mapUv:He&&v(b.map.channel),aoMapUv:ye&&v(b.aoMap.channel),lightMapUv:_e&&v(b.lightMap.channel),bumpMapUv:ee&&v(b.bumpMap.channel),normalMapUv:te&&v(b.normalMap.channel),displacementMapUv:de&&v(b.displacementMap.channel),emissiveMapUv:ue&&v(b.emissiveMap.channel),metalnessMapUv:fe&&v(b.metalnessMap.channel),roughnessMapUv:Re&&v(b.roughnessMap.channel),anisotropyMapUv:F&&v(b.anisotropyMap.channel),clearcoatMapUv:oe&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:j&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:le&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:$&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:me&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&v(b.sheenRoughnessMap.channel),specularMapUv:Pe&&v(b.specularMap.channel),specularColorMapUv:Me&&v(b.specularColorMap.channel),specularIntensityMapUv:ke&&v(b.specularIntensityMap.channel),transmissionMapUv:k&&v(b.transmissionMap.channel),thicknessMapUv:Se&&v(b.thicknessMap.channel),alphaMapUv:Oe&&v(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(te||De),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!B.attributes.uv&&(He||Oe),fog:!!q,useFog:b.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:be,skinning:O.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:ge,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Be,decodeVideoTexture:He&&b.map.isVideoTexture===!0&&yt.getTransfer(b.map.colorSpace)===Et,decodeVideoTextureEmissive:ue&&b.emissiveMap.isVideoTexture===!0&&yt.getTransfer(b.emissiveMap.colorSpace)===Et,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===qn,flipSided:b.side===en,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Xe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&b.extensions.multiDraw===!0||Ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ut.vertexUv1s=l.has(1),ut.vertexUv2s=l.has(2),ut.vertexUv3s=l.has(3),l.clear(),ut}function p(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)E.push(C),E.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(x(E,b),_(E,b),E.push(s.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function x(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function _(b,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let E=m[b.type],C;if(E){let D=Xn[E];C=jd.clone(D.uniforms)}else C=b.uniforms;return C}function M(b,E){let C;for(let D=0,O=h.length;D<O;D++){let q=h[D];if(q.cacheKey===E){C=q,++C.usedTimes;break}}return C===void 0&&(C=new Q3(s,E,b,r),h.push(C)),C}function w(b){if(--b.usedTimes===0){let E=h.indexOf(b);h[E]=h[h.length-1],h.pop(),b.destroy()}}function S(b){c.remove(b)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:M,releaseProgram:w,releaseShaderCache:S,programs:h,dispose:T}}function ny(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function iy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function l0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function h0(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,m,v,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),e++,p}function a(u,f,d,m,v,g){let p=o(u,f,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(u,f,d,m,v,g){let p=o(u,f,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||iy),n.length>1&&n.sort(f||l0),i.length>1&&i.sort(f||l0)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function sy(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new h0,s.set(n,[o])):i>=r.length?(o=new h0,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function ry(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ke};break;case"SpotLight":t={position:new N,direction:new N,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new N,halfWidth:new N,halfHeight:new N};break}return s[e.id]=t,t}}}function oy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var ay=0;function cy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function ly(s){let e=new ry,t=oy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let i=new N,r=new ot,o=new ot;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,x=0,_=0,y=0,M=0,w=0,S=0;l.sort(cy);for(let b=0,E=l.length;b<E;b++){let C=l[b],D=C.color,O=C.intensity,q=C.distance,B=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*O,u+=D.g*O,f+=D.b*O;else if(C.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(C.sh.coefficients[J],O);S++}else if(C.isDirectionalLight){let J=e.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ae=C.shadow,Y=t.get(C);Y.shadowIntensity=ae.intensity,Y.shadowBias=ae.bias,Y.shadowNormalBias=ae.normalBias,Y.shadowRadius=ae.radius,Y.shadowMapSize=ae.mapSize,n.directionalShadow[d]=Y,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=C.shadow.matrix,x++}n.directional[d]=J,d++}else if(C.isSpotLight){let J=e.get(C);J.position.setFromMatrixPosition(C.matrixWorld),J.color.copy(D).multiplyScalar(O),J.distance=q,J.coneCos=Math.cos(C.angle),J.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),J.decay=C.decay,n.spot[v]=J;let ae=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,ae.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[v]=ae.matrix,C.castShadow){let Y=t.get(C);Y.shadowIntensity=ae.intensity,Y.shadowBias=ae.bias,Y.shadowNormalBias=ae.normalBias,Y.shadowRadius=ae.radius,Y.shadowMapSize=ae.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=B,y++}v++}else if(C.isRectAreaLight){let J=e.get(C);J.color.copy(D).multiplyScalar(O),J.halfWidth.set(C.width*.5,0,0),J.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=J,g++}else if(C.isPointLight){let J=e.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),J.distance=C.distance,J.decay=C.decay,C.castShadow){let ae=C.shadow,Y=t.get(C);Y.shadowIntensity=ae.intensity,Y.shadowBias=ae.bias,Y.shadowNormalBias=ae.normalBias,Y.shadowRadius=ae.radius,Y.shadowMapSize=ae.mapSize,Y.shadowCameraNear=ae.camera.near,Y.shadowCameraFar=ae.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=C.shadow.matrix,_++}n.point[m]=J,m++}else if(C.isHemisphereLight){let J=e.get(C);J.skyColor.copy(C.color).multiplyScalar(O),J.groundColor.copy(C.groundColor).multiplyScalar(O),n.hemi[p]=J,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ze.LTC_FLOAT_1,n.rectAreaLTC2=Ze.LTC_FLOAT_2):(n.rectAreaLTC1=Ze.LTC_HALF_1,n.rectAreaLTC2=Ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.directionalLength!==d||T.pointLength!==m||T.spotLength!==v||T.rectAreaLength!==g||T.hemiLength!==p||T.numDirectionalShadows!==x||T.numPointShadows!==_||T.numSpotShadows!==y||T.numSpotMaps!==M||T.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+M-w,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=S,T.directionalLength=d,T.pointLength=m,T.spotLength=v,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=x,T.numPointShadows=_,T.numSpotShadows=y,T.numSpotMaps=M,T.numLightProbes=S,n.version=ay++)}function c(l,h){let u=0,f=0,d=0,m=0,v=0,g=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let _=l[p];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),u++}else if(_.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function u0(s){let e=new ly(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function hy(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new u0(s),e.set(i,[a])):r>=o.length?(a=new u0(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var uy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dy=`uniform sampler2D shadow_pass;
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
}`;function fy(s,e,t){let n=new wi,i=new Fe,r=new Fe,o=new _t,a=new kr({depthPacking:Od}),c=new Vr,l={},h=t.maxTextureSize,u={[jn]:en,[en]:jn,[qn]:qn},f=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:uy,fragmentShader:dy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new ft;m.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Dt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zh;let p=this.type;this.render=function(w,S,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let b=s.getRenderTarget(),E=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),D=s.state;D.setBlending(ei),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=p!==Wn&&this.type===Wn,q=p===Wn&&this.type!==Wn;for(let B=0,J=w.length;B<J;B++){let ae=w[B],Y=ae.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);let G=Y.getFrameExtents();if(i.multiply(G),r.copy(Y.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/G.x),i.x=r.x*G.x,Y.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/G.y),i.y=r.y*G.y,Y.mapSize.y=r.y)),Y.map===null||O===!0||q===!0){let ie=this.type!==Wn?{minFilter:Yt,magFilter:Yt}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Sn(i.x,i.y,ie),Y.map.texture.name=ae.name+".shadowMap",Y.camera.updateProjectionMatrix()}s.setRenderTarget(Y.map),s.clear();let ce=Y.getViewportCount();for(let ie=0;ie<ce;ie++){let ge=Y.getViewport(ie);o.set(r.x*ge.x,r.y*ge.y,r.x*ge.z,r.y*ge.w),D.viewport(o),Y.updateMatrices(ae,ie),n=Y.getFrustum(),y(S,T,Y.camera,ae,this.type)}Y.isPointLightShadow!==!0&&this.type===Wn&&x(Y,T),Y.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(b,E,C)};function x(w,S){let T=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Sn(i.x,i.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(S,null,T,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(S,null,T,d,v,null)}function _(w,S,T,b){let E=null,C=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)E=C;else if(E=T.isPointLight===!0?c:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let D=E.uuid,O=S.uuid,q=l[D];q===void 0&&(q={},l[D]=q);let B=q[O];B===void 0&&(B=E.clone(),q[O]=B,S.addEventListener("dispose",M)),E=B}if(E.visible=S.visible,E.wireframe=S.wireframe,b===Wn?E.side=S.shadowSide!==null?S.shadowSide:S.side:E.side=S.shadowSide!==null?S.shadowSide:u[S.side],E.alphaMap=S.alphaMap,E.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,E.map=S.map,E.clipShadows=S.clipShadows,E.clippingPlanes=S.clippingPlanes,E.clipIntersection=S.clipIntersection,E.displacementMap=S.displacementMap,E.displacementScale=S.displacementScale,E.displacementBias=S.displacementBias,E.wireframeLinewidth=S.wireframeLinewidth,E.linewidth=S.linewidth,T.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=s.properties.get(E);D.light=T}return E}function y(w,S,T,b,E){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===Wn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let O=e.update(w),q=w.material;if(Array.isArray(q)){let B=O.groups;for(let J=0,ae=B.length;J<ae;J++){let Y=B[J],G=q[Y.materialIndex];if(G&&G.visible){let ce=_(w,G,b,E);w.onBeforeShadow(s,w,S,T,O,ce,Y),s.renderBufferDirect(T,null,O,ce,w,Y),w.onAfterShadow(s,w,S,T,O,ce,Y)}}}else if(q.visible){let B=_(w,q,b,E);w.onBeforeShadow(s,w,S,T,O,B,null),s.renderBufferDirect(T,null,O,B,w,null),w.onAfterShadow(s,w,S,T,O,B,null)}}let D=w.children;for(let O=0,q=D.length;O<q;O++)y(D[O],S,T,b,E)}function M(w){w.target.removeEventListener("dispose",M);for(let T in l){let b=l[T],E=w.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}var py={[qa]:Xa,[Ya]:Ja,[Za]:ja,[Gi]:Ka,[Xa]:qa,[Ja]:Ya,[ja]:Za,[Ka]:Gi};function my(s,e){function t(){let k=!1,Se=new _t,Ae=null,Oe=new _t(0,0,0,0);return{setMask:function(Te){Ae!==Te&&!k&&(s.colorMask(Te,Te,Te,Te),Ae=Te)},setLocked:function(Te){k=Te},setClear:function(Te,xe,Xe,Be,ut){ut===!0&&(Te*=Be,xe*=Be,Xe*=Be),Se.set(Te,xe,Xe,Be),Oe.equals(Se)===!1&&(s.clearColor(Te,xe,Xe,Be),Oe.copy(Se))},reset:function(){k=!1,Ae=null,Oe.set(-1,0,0,0)}}}function n(){let k=!1,Se=!1,Ae=null,Oe=null,Te=null;return{setReversed:function(xe){if(Se!==xe){let Xe=e.get("EXT_clip_control");xe?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),Se=xe;let Be=Te;Te=null,this.setClear(Be)}},getReversed:function(){return Se},setTest:function(xe){xe?K(s.DEPTH_TEST):be(s.DEPTH_TEST)},setMask:function(xe){Ae!==xe&&!k&&(s.depthMask(xe),Ae=xe)},setFunc:function(xe){if(Se&&(xe=py[xe]),Oe!==xe){switch(xe){case qa:s.depthFunc(s.NEVER);break;case Xa:s.depthFunc(s.ALWAYS);break;case Ya:s.depthFunc(s.LESS);break;case Gi:s.depthFunc(s.LEQUAL);break;case Za:s.depthFunc(s.EQUAL);break;case Ka:s.depthFunc(s.GEQUAL);break;case Ja:s.depthFunc(s.GREATER);break;case ja:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Oe=xe}},setLocked:function(xe){k=xe},setClear:function(xe){Te!==xe&&(Se&&(xe=1-xe),s.clearDepth(xe),Te=xe)},reset:function(){k=!1,Ae=null,Oe=null,Te=null,Se=!1}}}function i(){let k=!1,Se=null,Ae=null,Oe=null,Te=null,xe=null,Xe=null,Be=null,ut=null;return{setTest:function(st){k||(st?K(s.STENCIL_TEST):be(s.STENCIL_TEST))},setMask:function(st){Se!==st&&!k&&(s.stencilMask(st),Se=st)},setFunc:function(st,Ft,qt){(Ae!==st||Oe!==Ft||Te!==qt)&&(s.stencilFunc(st,Ft,qt),Ae=st,Oe=Ft,Te=qt)},setOp:function(st,Ft,qt){(xe!==st||Xe!==Ft||Be!==qt)&&(s.stencilOp(st,Ft,qt),xe=st,Xe=Ft,Be=qt)},setLocked:function(st){k=st},setClear:function(st){ut!==st&&(s.clearStencil(st),ut=st)},reset:function(){k=!1,Se=null,Ae=null,Oe=null,Te=null,xe=null,Xe=null,Be=null,ut=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,x=null,_=null,y=null,M=null,w=null,S=new Ke(0,0,0),T=0,b=!1,E=null,C=null,D=null,O=null,q=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ae=0,Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(Y)[1]),J=ae>=1):Y.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),J=ae>=2);let G=null,ce={},ie=s.getParameter(s.SCISSOR_BOX),ge=s.getParameter(s.VIEWPORT),he=new _t().fromArray(ie),re=new _t().fromArray(ge);function pe(k,Se,Ae,Oe){let Te=new Uint8Array(4),xe=s.createTexture();s.bindTexture(k,xe),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Xe=0;Xe<Ae;Xe++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(Se,0,s.RGBA,1,1,Oe,0,s.RGBA,s.UNSIGNED_BYTE,Te):s.texImage2D(Se+Xe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Te);return xe}let X={};X[s.TEXTURE_2D]=pe(s.TEXTURE_2D,s.TEXTURE_2D,1),X[s.TEXTURE_CUBE_MAP]=pe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[s.TEXTURE_2D_ARRAY]=pe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),X[s.TEXTURE_3D]=pe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(s.DEPTH_TEST),o.setFunc(Gi),ee(!1),te(Fh),K(s.CULL_FACE),ye(ei);function K(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function be(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function Ne(k,Se){return u[k]!==Se?(s.bindFramebuffer(k,Se),u[k]=Se,k===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Se),k===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Se),!0):!1}function Ue(k,Se){let Ae=d,Oe=!1;if(k){Ae=f.get(Se),Ae===void 0&&(Ae=[],f.set(Se,Ae));let Te=k.textures;if(Ae.length!==Te.length||Ae[0]!==s.COLOR_ATTACHMENT0){for(let xe=0,Xe=Te.length;xe<Xe;xe++)Ae[xe]=s.COLOR_ATTACHMENT0+xe;Ae.length=Te.length,Oe=!0}}else Ae[0]!==s.BACK&&(Ae[0]=s.BACK,Oe=!0);Oe&&s.drawBuffers(Ae)}function He(k){return m!==k?(s.useProgram(k),m=k,!0):!1}let We={[yi]:s.FUNC_ADD,[ad]:s.FUNC_SUBTRACT,[cd]:s.FUNC_REVERSE_SUBTRACT};We[ld]=s.MIN,We[hd]=s.MAX;let L={[ud]:s.ZERO,[dd]:s.ONE,[fd]:s.SRC_COLOR,[Ro]:s.SRC_ALPHA,[yd]:s.SRC_ALPHA_SATURATE,[vd]:s.DST_COLOR,[md]:s.DST_ALPHA,[pd]:s.ONE_MINUS_SRC_COLOR,[Po]:s.ONE_MINUS_SRC_ALPHA,[xd]:s.ONE_MINUS_DST_COLOR,[gd]:s.ONE_MINUS_DST_ALPHA,[_d]:s.CONSTANT_COLOR,[Md]:s.ONE_MINUS_CONSTANT_COLOR,[bd]:s.CONSTANT_ALPHA,[wd]:s.ONE_MINUS_CONSTANT_ALPHA};function ye(k,Se,Ae,Oe,Te,xe,Xe,Be,ut,st){if(k===ei){v===!0&&(be(s.BLEND),v=!1);return}if(v===!1&&(K(s.BLEND),v=!0),k!==od){if(k!==g||st!==b){if((p!==yi||y!==yi)&&(s.blendEquation(s.FUNC_ADD),p=yi,y=yi),st)switch(k){case Vi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oh:s.blendFunc(s.ONE,s.ONE);break;case Bh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case kh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Vi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Bh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}x=null,_=null,M=null,w=null,S.set(0,0,0),T=0,g=k,b=st}return}Te=Te||Se,xe=xe||Ae,Xe=Xe||Oe,(Se!==p||Te!==y)&&(s.blendEquationSeparate(We[Se],We[Te]),p=Se,y=Te),(Ae!==x||Oe!==_||xe!==M||Xe!==w)&&(s.blendFuncSeparate(L[Ae],L[Oe],L[xe],L[Xe]),x=Ae,_=Oe,M=xe,w=Xe),(Be.equals(S)===!1||ut!==T)&&(s.blendColor(Be.r,Be.g,Be.b,ut),S.copy(Be),T=ut),g=k,b=!1}function _e(k,Se){k.side===qn?be(s.CULL_FACE):K(s.CULL_FACE);let Ae=k.side===en;Se&&(Ae=!Ae),ee(Ae),k.blending===Vi&&k.transparent===!1?ye(ei):ye(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Oe=k.stencilWrite;a.setTest(Oe),Oe&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ue(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?K(s.SAMPLE_ALPHA_TO_COVERAGE):be(s.SAMPLE_ALPHA_TO_COVERAGE)}function ee(k){E!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),E=k)}function te(k){k!==id?(K(s.CULL_FACE),k!==C&&(k===Fh?s.cullFace(s.BACK):k===sd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):be(s.CULL_FACE),C=k}function de(k){k!==D&&(J&&s.lineWidth(k),D=k)}function ue(k,Se,Ae){k?(K(s.POLYGON_OFFSET_FILL),(O!==Se||q!==Ae)&&(s.polygonOffset(Se,Ae),O=Se,q=Ae)):be(s.POLYGON_OFFSET_FILL)}function fe(k){k?K(s.SCISSOR_TEST):be(s.SCISSOR_TEST)}function Re(k){k===void 0&&(k=s.TEXTURE0+B-1),G!==k&&(s.activeTexture(k),G=k)}function De(k,Se,Ae){Ae===void 0&&(G===null?Ae=s.TEXTURE0+B-1:Ae=G);let Oe=ce[Ae];Oe===void 0&&(Oe={type:void 0,texture:void 0},ce[Ae]=Oe),(Oe.type!==k||Oe.texture!==Se)&&(G!==Ae&&(s.activeTexture(Ae),G=Ae),s.bindTexture(k,Se||X[k]),Oe.type=k,Oe.texture=Se)}function I(){let k=ce[G];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function A(){try{s.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function z(){try{s.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{s.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function H(){try{s.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function F(){try{s.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{s.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function j(){try{s.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{s.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function le(){try{s.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{s.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function me(k){he.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),he.copy(k))}function Ie(k){re.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),re.copy(k))}function Pe(k,Se){let Ae=l.get(Se);Ae===void 0&&(Ae=new WeakMap,l.set(Se,Ae));let Oe=Ae.get(k);Oe===void 0&&(Oe=s.getUniformBlockIndex(Se,k.name),Ae.set(k,Oe))}function Me(k,Se){let Oe=l.get(Se).get(k);c.get(Se)!==Oe&&(s.uniformBlockBinding(Se,Oe,k.__bindingPointIndex),c.set(Se,Oe))}function ke(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},G=null,ce={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,x=null,_=null,y=null,M=null,w=null,S=new Ke(0,0,0),T=0,b=!1,E=null,C=null,D=null,O=null,q=null,he.set(0,0,s.canvas.width,s.canvas.height),re.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:be,bindFramebuffer:Ne,drawBuffers:Ue,useProgram:He,setBlending:ye,setMaterial:_e,setFlipSided:ee,setCullFace:te,setLineWidth:de,setPolygonOffset:ue,setScissorTest:fe,activeTexture:Re,bindTexture:De,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:z,texImage2D:le,texImage3D:$,updateUBOMapping:Pe,uniformBlockBinding:Me,texStorage2D:j,texStorage3D:ne,texSubImage2D:Z,texSubImage3D:H,compressedTexSubImage2D:F,compressedTexSubImage3D:oe,scissor:me,viewport:Ie,reset:ke}}function gy(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Fe,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,A){return d?new OffscreenCanvas(I,A):yr("canvas")}function v(I,A,z){let Z=1,H=De(I);if((H.width>z||H.height>z)&&(Z=z/Math.max(H.width,H.height)),Z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let F=Math.floor(Z*H.width),oe=Math.floor(Z*H.height);u===void 0&&(u=m(F,oe));let j=A?m(F,oe):u;return j.width=F,j.height=oe,j.getContext("2d").drawImage(I,0,0,F,oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+F+"x"+oe+")."),j}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){s.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(I,A,z,Z,H=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let F=A;if(A===s.RED&&(z===s.FLOAT&&(F=s.R32F),z===s.HALF_FLOAT&&(F=s.R16F),z===s.UNSIGNED_BYTE&&(F=s.R8)),A===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(F=s.R8UI),z===s.UNSIGNED_SHORT&&(F=s.R16UI),z===s.UNSIGNED_INT&&(F=s.R32UI),z===s.BYTE&&(F=s.R8I),z===s.SHORT&&(F=s.R16I),z===s.INT&&(F=s.R32I)),A===s.RG&&(z===s.FLOAT&&(F=s.RG32F),z===s.HALF_FLOAT&&(F=s.RG16F),z===s.UNSIGNED_BYTE&&(F=s.RG8)),A===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(F=s.RG8UI),z===s.UNSIGNED_SHORT&&(F=s.RG16UI),z===s.UNSIGNED_INT&&(F=s.RG32UI),z===s.BYTE&&(F=s.RG8I),z===s.SHORT&&(F=s.RG16I),z===s.INT&&(F=s.RG32I)),A===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(F=s.RGB8UI),z===s.UNSIGNED_SHORT&&(F=s.RGB16UI),z===s.UNSIGNED_INT&&(F=s.RGB32UI),z===s.BYTE&&(F=s.RGB8I),z===s.SHORT&&(F=s.RGB16I),z===s.INT&&(F=s.RGB32I)),A===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(F=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(F=s.RGBA16UI),z===s.UNSIGNED_INT&&(F=s.RGBA32UI),z===s.BYTE&&(F=s.RGBA8I),z===s.SHORT&&(F=s.RGBA16I),z===s.INT&&(F=s.RGBA32I)),A===s.RGB&&(z===s.UNSIGNED_INT_5_9_9_9_REV&&(F=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(F=s.R11F_G11F_B10F)),A===s.RGBA){let oe=H?vr:yt.getTransfer(Z);z===s.FLOAT&&(F=s.RGBA32F),z===s.HALF_FLOAT&&(F=s.RGBA16F),z===s.UNSIGNED_BYTE&&(F=oe===Et?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(F=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(F=s.RGB5_A1)}return(F===s.R16F||F===s.R32F||F===s.RG16F||F===s.RG32F||F===s.RGBA16F||F===s.RGBA32F)&&e.get("EXT_color_buffer_float"),F}function y(I,A){let z;return I?A===null||A===ii||A===zs?z=s.DEPTH24_STENCIL8:A===an?z=s.DEPTH32F_STENCIL8:A===Ns&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ii||A===zs?z=s.DEPTH_COMPONENT24:A===an?z=s.DEPTH_COMPONENT32F:A===Ns&&(z=s.DEPTH_COMPONENT16),z}function M(I,A){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Yt&&I.minFilter!==Nt?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function w(I){let A=I.target;A.removeEventListener("dispose",w),T(A),A.isVideoTexture&&h.delete(A)}function S(I){let A=I.target;A.removeEventListener("dispose",S),E(A)}function T(I){let A=n.get(I);if(A.__webglInit===void 0)return;let z=I.source,Z=f.get(z);if(Z){let H=Z[A.__cacheKey];H.usedTimes--,H.usedTimes===0&&b(I),Object.keys(Z).length===0&&f.delete(z)}n.remove(I)}function b(I){let A=n.get(I);s.deleteTexture(A.__webglTexture);let z=I.source,Z=f.get(z);delete Z[A.__cacheKey],o.memory.textures--}function E(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(A.__webglFramebuffer[Z]))for(let H=0;H<A.__webglFramebuffer[Z].length;H++)s.deleteFramebuffer(A.__webglFramebuffer[Z][H]);else s.deleteFramebuffer(A.__webglFramebuffer[Z]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[Z])}else{if(Array.isArray(A.__webglFramebuffer))for(let Z=0;Z<A.__webglFramebuffer.length;Z++)s.deleteFramebuffer(A.__webglFramebuffer[Z]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Z=0;Z<A.__webglColorRenderbuffer.length;Z++)A.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[Z]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let z=I.textures;for(let Z=0,H=z.length;Z<H;Z++){let F=n.get(z[Z]);F.__webglTexture&&(s.deleteTexture(F.__webglTexture),o.memory.textures--),n.remove(z[Z])}n.remove(I)}let C=0;function D(){C=0}function O(){let I=C;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),C+=1,I}function q(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function B(I,A){let z=n.get(I);if(I.isVideoTexture&&fe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&z.__version!==I.version){let Z=I.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(z,I,A);return}}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+A)}function J(I,A){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){X(z,I,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+A)}function ae(I,A){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){X(z,I,A);return}t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+A)}function Y(I,A){let z=n.get(I);if(I.version>0&&z.__version!==I.version){K(z,I,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+A)}let G={[Hi]:s.REPEAT,[_n]:s.CLAMP_TO_EDGE,[pr]:s.MIRRORED_REPEAT},ce={[Yt]:s.NEAREST,[Vh]:s.NEAREST_MIPMAP_NEAREST,[Us]:s.NEAREST_MIPMAP_LINEAR,[Nt]:s.LINEAR,[Jr]:s.LINEAR_MIPMAP_NEAREST,[En]:s.LINEAR_MIPMAP_LINEAR},ie={[kd]:s.NEVER,[Xd]:s.ALWAYS,[Vd]:s.LESS,[Kh]:s.LEQUAL,[Gd]:s.EQUAL,[qd]:s.GEQUAL,[Hd]:s.GREATER,[Wd]:s.NOTEQUAL};function ge(I,A){if(A.type===an&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Nt||A.magFilter===Jr||A.magFilter===Us||A.magFilter===En||A.minFilter===Nt||A.minFilter===Jr||A.minFilter===Us||A.minFilter===En)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,G[A.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,G[A.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,G[A.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,ce[A.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,ce[A.minFilter]),A.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,ie[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Yt||A.minFilter!==Us&&A.minFilter!==En||A.type===an&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function he(I,A){let z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",w));let Z=A.source,H=f.get(Z);H===void 0&&(H={},f.set(Z,H));let F=q(A);if(F!==I.__cacheKey){H[F]===void 0&&(H[F]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,z=!0),H[F].usedTimes++;let oe=H[I.__cacheKey];oe!==void 0&&(H[I.__cacheKey].usedTimes--,oe.usedTimes===0&&b(A)),I.__cacheKey=F,I.__webglTexture=H[F].texture}return z}function re(I,A,z){return Math.floor(Math.floor(I/z)/A)}function pe(I,A,z,Z){let F=I.updateRanges;if(F.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,z,Z,A.data);else{F.sort(($,me)=>$.start-me.start);let oe=0;for(let $=1;$<F.length;$++){let me=F[oe],Ie=F[$],Pe=me.start+me.count,Me=re(Ie.start,A.width,4),ke=re(me.start,A.width,4);Ie.start<=Pe+1&&Me===ke&&re(Ie.start+Ie.count-1,A.width,4)===Me?me.count=Math.max(me.count,Ie.start+Ie.count-me.start):(++oe,F[oe]=Ie)}F.length=oe+1;let j=s.getParameter(s.UNPACK_ROW_LENGTH),ne=s.getParameter(s.UNPACK_SKIP_PIXELS),le=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let $=0,me=F.length;$<me;$++){let Ie=F[$],Pe=Math.floor(Ie.start/4),Me=Math.ceil(Ie.count/4),ke=Pe%A.width,k=Math.floor(Pe/A.width),Se=Me,Ae=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ke),s.pixelStorei(s.UNPACK_SKIP_ROWS,k),t.texSubImage2D(s.TEXTURE_2D,0,ke,k,Se,Ae,z,Z,A.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,j),s.pixelStorei(s.UNPACK_SKIP_PIXELS,ne),s.pixelStorei(s.UNPACK_SKIP_ROWS,le)}}function X(I,A,z){let Z=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Z=s.TEXTURE_3D);let H=he(I,A),F=A.source;t.bindTexture(Z,I.__webglTexture,s.TEXTURE0+z);let oe=n.get(F);if(F.version!==oe.__version||H===!0){t.activeTexture(s.TEXTURE0+z);let j=yt.getPrimaries(yt.workingColorSpace),ne=A.colorSpace===si?null:yt.getPrimaries(A.colorSpace),le=A.colorSpace===si||j===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let $=v(A.image,!1,i.maxTextureSize);$=Re(A,$);let me=r.convert(A.format,A.colorSpace),Ie=r.convert(A.type),Pe=_(A.internalFormat,me,Ie,A.colorSpace,A.isVideoTexture);ge(Z,A);let Me,ke=A.mipmaps,k=A.isVideoTexture!==!0,Se=oe.__version===void 0||H===!0,Ae=F.dataReady,Oe=M(A,$);if(A.isDepthTexture)Pe=y(A.format===Os,A.type),Se&&(k?t.texStorage2D(s.TEXTURE_2D,1,Pe,$.width,$.height):t.texImage2D(s.TEXTURE_2D,0,Pe,$.width,$.height,0,me,Ie,null));else if(A.isDataTexture)if(ke.length>0){k&&Se&&t.texStorage2D(s.TEXTURE_2D,Oe,Pe,ke[0].width,ke[0].height);for(let Te=0,xe=ke.length;Te<xe;Te++)Me=ke[Te],k?Ae&&t.texSubImage2D(s.TEXTURE_2D,Te,0,0,Me.width,Me.height,me,Ie,Me.data):t.texImage2D(s.TEXTURE_2D,Te,Pe,Me.width,Me.height,0,me,Ie,Me.data);A.generateMipmaps=!1}else k?(Se&&t.texStorage2D(s.TEXTURE_2D,Oe,Pe,$.width,$.height),Ae&&pe(A,$,me,Ie)):t.texImage2D(s.TEXTURE_2D,0,Pe,$.width,$.height,0,me,Ie,$.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){k&&Se&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Oe,Pe,ke[0].width,ke[0].height,$.depth);for(let Te=0,xe=ke.length;Te<xe;Te++)if(Me=ke[Te],A.format!==Qt)if(me!==null)if(k){if(Ae)if(A.layerUpdates.size>0){let Xe=jh(Me.width,Me.height,A.format,A.type);for(let Be of A.layerUpdates){let ut=Me.data.subarray(Be*Xe/Me.data.BYTES_PER_ELEMENT,(Be+1)*Xe/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Te,0,0,Be,Me.width,Me.height,1,me,ut)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Te,0,0,0,Me.width,Me.height,$.depth,me,Me.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Te,Pe,Me.width,Me.height,$.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?Ae&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Te,0,0,0,Me.width,Me.height,$.depth,me,Ie,Me.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Te,Pe,Me.width,Me.height,$.depth,0,me,Ie,Me.data)}else{k&&Se&&t.texStorage2D(s.TEXTURE_2D,Oe,Pe,ke[0].width,ke[0].height);for(let Te=0,xe=ke.length;Te<xe;Te++)Me=ke[Te],A.format!==Qt?me!==null?k?Ae&&t.compressedTexSubImage2D(s.TEXTURE_2D,Te,0,0,Me.width,Me.height,me,Me.data):t.compressedTexImage2D(s.TEXTURE_2D,Te,Pe,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?Ae&&t.texSubImage2D(s.TEXTURE_2D,Te,0,0,Me.width,Me.height,me,Ie,Me.data):t.texImage2D(s.TEXTURE_2D,Te,Pe,Me.width,Me.height,0,me,Ie,Me.data)}else if(A.isDataArrayTexture)if(k){if(Se&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Oe,Pe,$.width,$.height,$.depth),Ae)if(A.layerUpdates.size>0){let Te=jh($.width,$.height,A.format,A.type);for(let xe of A.layerUpdates){let Xe=$.data.subarray(xe*Te/$.data.BYTES_PER_ELEMENT,(xe+1)*Te/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,xe,$.width,$.height,1,me,Ie,Xe)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,me,Ie,$.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Pe,$.width,$.height,$.depth,0,me,Ie,$.data);else if(A.isData3DTexture)k?(Se&&t.texStorage3D(s.TEXTURE_3D,Oe,Pe,$.width,$.height,$.depth),Ae&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,me,Ie,$.data)):t.texImage3D(s.TEXTURE_3D,0,Pe,$.width,$.height,$.depth,0,me,Ie,$.data);else if(A.isFramebufferTexture){if(Se)if(k)t.texStorage2D(s.TEXTURE_2D,Oe,Pe,$.width,$.height);else{let Te=$.width,xe=$.height;for(let Xe=0;Xe<Oe;Xe++)t.texImage2D(s.TEXTURE_2D,Xe,Pe,Te,xe,0,me,Ie,null),Te>>=1,xe>>=1}}else if(ke.length>0){if(k&&Se){let Te=De(ke[0]);t.texStorage2D(s.TEXTURE_2D,Oe,Pe,Te.width,Te.height)}for(let Te=0,xe=ke.length;Te<xe;Te++)Me=ke[Te],k?Ae&&t.texSubImage2D(s.TEXTURE_2D,Te,0,0,me,Ie,Me):t.texImage2D(s.TEXTURE_2D,Te,Pe,me,Ie,Me);A.generateMipmaps=!1}else if(k){if(Se){let Te=De($);t.texStorage2D(s.TEXTURE_2D,Oe,Pe,Te.width,Te.height)}Ae&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,me,Ie,$)}else t.texImage2D(s.TEXTURE_2D,0,Pe,me,Ie,$);g(A)&&p(Z),oe.__version=F.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function K(I,A,z){if(A.image.length!==6)return;let Z=he(I,A),H=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+z);let F=n.get(H);if(H.version!==F.__version||Z===!0){t.activeTexture(s.TEXTURE0+z);let oe=yt.getPrimaries(yt.workingColorSpace),j=A.colorSpace===si?null:yt.getPrimaries(A.colorSpace),ne=A.colorSpace===si||oe===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let le=A.isCompressedTexture||A.image[0].isCompressedTexture,$=A.image[0]&&A.image[0].isDataTexture,me=[];for(let xe=0;xe<6;xe++)!le&&!$?me[xe]=v(A.image[xe],!0,i.maxCubemapSize):me[xe]=$?A.image[xe].image:A.image[xe],me[xe]=Re(A,me[xe]);let Ie=me[0],Pe=r.convert(A.format,A.colorSpace),Me=r.convert(A.type),ke=_(A.internalFormat,Pe,Me,A.colorSpace),k=A.isVideoTexture!==!0,Se=F.__version===void 0||Z===!0,Ae=H.dataReady,Oe=M(A,Ie);ge(s.TEXTURE_CUBE_MAP,A);let Te;if(le){k&&Se&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,ke,Ie.width,Ie.height);for(let xe=0;xe<6;xe++){Te=me[xe].mipmaps;for(let Xe=0;Xe<Te.length;Xe++){let Be=Te[Xe];A.format!==Qt?Pe!==null?k?Ae&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe,0,0,Be.width,Be.height,Pe,Be.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe,ke,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe,0,0,Be.width,Be.height,Pe,Me,Be.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe,ke,Be.width,Be.height,0,Pe,Me,Be.data)}}}else{if(Te=A.mipmaps,k&&Se){Te.length>0&&Oe++;let xe=De(me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,ke,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if($){k?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,me[xe].width,me[xe].height,Pe,Me,me[xe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ke,me[xe].width,me[xe].height,0,Pe,Me,me[xe].data);for(let Xe=0;Xe<Te.length;Xe++){let ut=Te[Xe].image[xe].image;k?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe+1,0,0,ut.width,ut.height,Pe,Me,ut.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe+1,ke,ut.width,ut.height,0,Pe,Me,ut.data)}}else{k?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Pe,Me,me[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ke,Pe,Me,me[xe]);for(let Xe=0;Xe<Te.length;Xe++){let Be=Te[Xe];k?Ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe+1,0,0,Pe,Me,Be.image[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe+1,ke,Pe,Me,Be.image[xe])}}}g(A)&&p(s.TEXTURE_CUBE_MAP),F.__version=H.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function be(I,A,z,Z,H,F){let oe=r.convert(z.format,z.colorSpace),j=r.convert(z.type),ne=_(z.internalFormat,oe,j,z.colorSpace),le=n.get(A),$=n.get(z);if($.__renderTarget=A,!le.__hasExternalTextures){let me=Math.max(1,A.width>>F),Ie=Math.max(1,A.height>>F);H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?t.texImage3D(H,F,ne,me,Ie,A.depth,0,oe,j,null):t.texImage2D(H,F,ne,me,Ie,0,oe,j,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),ue(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,H,$.__webglTexture,0,de(A)):(H===s.TEXTURE_2D||H>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,H,$.__webglTexture,F),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ne(I,A,z){if(s.bindRenderbuffer(s.RENDERBUFFER,I),A.depthBuffer){let Z=A.depthTexture,H=Z&&Z.isDepthTexture?Z.type:null,F=y(A.stencilBuffer,H),oe=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=de(A);ue(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,j,F,A.width,A.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,j,F,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,F,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,I)}else{let Z=A.textures;for(let H=0;H<Z.length;H++){let F=Z[H],oe=r.convert(F.format,F.colorSpace),j=r.convert(F.type),ne=_(F.internalFormat,oe,j,F.colorSpace),le=de(A);z&&ue(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,le,ne,A.width,A.height):ue(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,le,ne,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,ne,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ue(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(A.depthTexture);Z.__renderTarget=A,(!Z.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),B(A.depthTexture,0);let H=Z.__webglTexture,F=de(A);if(A.depthTexture.format===ys)ue(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,H,0,F):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,H,0);else if(A.depthTexture.format===Os)ue(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,H,0,F):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,H,0);else throw new Error("Unknown depthTexture format")}function He(I){let A=n.get(I),z=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let Z=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Z){let H=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Z.removeEventListener("dispose",H)};Z.addEventListener("dispose",H),A.__depthDisposeCallback=H}A.__boundDepthTexture=Z}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let Z=I.texture.mipmaps;Z&&Z.length>0?Ue(A.__webglFramebuffer[0],I):Ue(A.__webglFramebuffer,I)}else if(z){A.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[Z]),A.__webglDepthbuffer[Z]===void 0)A.__webglDepthbuffer[Z]=s.createRenderbuffer(),Ne(A.__webglDepthbuffer[Z],I,!1);else{let H=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,F=A.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,F),s.framebufferRenderbuffer(s.FRAMEBUFFER,H,s.RENDERBUFFER,F)}}else{let Z=I.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),Ne(A.__webglDepthbuffer,I,!1);else{let H=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,F=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,F),s.framebufferRenderbuffer(s.FRAMEBUFFER,H,s.RENDERBUFFER,F)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function We(I,A,z){let Z=n.get(I);A!==void 0&&be(Z.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&He(I)}function L(I){let A=I.texture,z=n.get(I),Z=n.get(A);I.addEventListener("dispose",S);let H=I.textures,F=I.isWebGLCubeRenderTarget===!0,oe=H.length>1;if(oe||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=A.version,o.memory.textures++),F){z.__webglFramebuffer=[];for(let j=0;j<6;j++)if(A.mipmaps&&A.mipmaps.length>0){z.__webglFramebuffer[j]=[];for(let ne=0;ne<A.mipmaps.length;ne++)z.__webglFramebuffer[j][ne]=s.createFramebuffer()}else z.__webglFramebuffer[j]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){z.__webglFramebuffer=[];for(let j=0;j<A.mipmaps.length;j++)z.__webglFramebuffer[j]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(oe)for(let j=0,ne=H.length;j<ne;j++){let le=n.get(H[j]);le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&ue(I)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let j=0;j<H.length;j++){let ne=H[j];z.__webglColorRenderbuffer[j]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[j]);let le=r.convert(ne.format,ne.colorSpace),$=r.convert(ne.type),me=_(ne.internalFormat,le,$,ne.colorSpace,I.isXRRenderTarget===!0),Ie=de(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie,me,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,z.__webglColorRenderbuffer[j])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),Ne(z.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(F){t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),ge(s.TEXTURE_CUBE_MAP,A);for(let j=0;j<6;j++)if(A.mipmaps&&A.mipmaps.length>0)for(let ne=0;ne<A.mipmaps.length;ne++)be(z.__webglFramebuffer[j][ne],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ne);else be(z.__webglFramebuffer[j],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);g(A)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){for(let j=0,ne=H.length;j<ne;j++){let le=H[j],$=n.get(le),me=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(me=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,$.__webglTexture),ge(me,le),be(z.__webglFramebuffer,I,le,s.COLOR_ATTACHMENT0+j,me,0),g(le)&&p(me)}t.unbindTexture()}else{let j=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(j=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(j,Z.__webglTexture),ge(j,A),A.mipmaps&&A.mipmaps.length>0)for(let ne=0;ne<A.mipmaps.length;ne++)be(z.__webglFramebuffer[ne],I,A,s.COLOR_ATTACHMENT0,j,ne);else be(z.__webglFramebuffer,I,A,s.COLOR_ATTACHMENT0,j,0);g(A)&&p(j),t.unbindTexture()}I.depthBuffer&&He(I)}function ye(I){let A=I.textures;for(let z=0,Z=A.length;z<Z;z++){let H=A[z];if(g(H)){let F=x(I),oe=n.get(H).__webglTexture;t.bindTexture(F,oe),p(F),t.unbindTexture()}}}let _e=[],ee=[];function te(I){if(I.samples>0){if(ue(I)===!1){let A=I.textures,z=I.width,Z=I.height,H=s.COLOR_BUFFER_BIT,F=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=n.get(I),j=A.length>1;if(j)for(let le=0;le<A.length;le++)t.bindFramebuffer(s.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer);let ne=I.texture.mipmaps;ne&&ne.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let le=0;le<A.length;le++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(H|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(H|=s.STENCIL_BUFFER_BIT)),j){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,oe.__webglColorRenderbuffer[le]);let $=n.get(A[le]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,$,0)}s.blitFramebuffer(0,0,z,Z,0,0,z,Z,H,s.NEAREST),c===!0&&(_e.length=0,ee.length=0,_e.push(s.COLOR_ATTACHMENT0+le),I.depthBuffer&&I.resolveDepthBuffer===!1&&(_e.push(F),ee.push(F),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ee)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),j)for(let le=0;le<A.length;le++){t.bindFramebuffer(s.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,oe.__webglColorRenderbuffer[le]);let $=n.get(A[le]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.TEXTURE_2D,$,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let A=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function de(I){return Math.min(i.maxSamples,I.samples)}function ue(I){let A=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function fe(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function Re(I,A){let z=I.colorSpace,Z=I.format,H=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||z!==Wi&&z!==si&&(yt.getTransfer(z)===Et?(Z!==Qt||H!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),A}function De(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=D,this.setTexture2D=B,this.setTexture2DArray=J,this.setTexture3D=ae,this.setTextureCube=Y,this.rebindTextures=We,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=be,this.useMultisampledRTT=ue}function v0(s,e){function t(n,i=si){let r,o=yt.getTransfer(i);if(n===Dn)return s.UNSIGNED_BYTE;if(n===ec)return s.UNSIGNED_SHORT_4_4_4_4;if(n===tc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Wh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===qh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gh)return s.BYTE;if(n===Hh)return s.SHORT;if(n===Ns)return s.UNSIGNED_SHORT;if(n===Qa)return s.INT;if(n===ii)return s.UNSIGNED_INT;if(n===an)return s.FLOAT;if(n===Fs)return s.HALF_FLOAT;if(n===Xh)return s.ALPHA;if(n===Yh)return s.RGB;if(n===Qt)return s.RGBA;if(n===ys)return s.DEPTH_COMPONENT;if(n===Os)return s.DEPTH_STENCIL;if(n===nc)return s.RED;if(n===jr)return s.RED_INTEGER;if(n===$r)return s.RG;if(n===ic)return s.RG_INTEGER;if(n===sc)return s.RGBA_INTEGER;if(n===Qr||n===eo||n===to||n===no)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rc||n===oc||n===ac||n===cc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lc||n===hc||n===uc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lc||n===hc)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dc||n===fc||n===pc||n===mc||n===gc||n===vc||n===xc||n===yc||n===_c||n===Mc||n===bc||n===wc||n===Sc||n===Ac)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_c)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ac)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ec||n===Tc||n===Cc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ec)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rc||n===Pc||n===Ic||n===Dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ic)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xy=`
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

}`,gf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Cr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:vy,fragmentShader:xy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new Is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vf=class extends wn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,v=typeof XRWebGLBinding<"u",g=new gf,p={},x=t.getContextAttributes(),_=null,y=null,M=[],w=[],S=new Fe,T=null,b=new Ut;b.viewport=new _t;let E=new Ut;E.viewport=new _t;let C=[b,E],D=new ka,O=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let K=M[X];return K===void 0&&(K=new As,M[X]=K),K.getTargetRaySpace()},this.getControllerGrip=function(X){let K=M[X];return K===void 0&&(K=new As,M[X]=K),K.getGripSpace()},this.getHand=function(X){let K=M[X];return K===void 0&&(K=new As,M[X]=K),K.getHandSpace()};function B(X){let K=w.indexOf(X.inputSource);if(K===-1)return;let be=M[K];be!==void 0&&(be.update(X.inputSource,X.frame,l||o),be.dispatchEvent({type:X.type,data:X.inputSource}))}function J(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",J),i.removeEventListener("inputsourceschange",ae);for(let X=0;X<M.length;X++){let K=w[X];K!==null&&(w[X]=null,M[X].disconnect(K))}O=null,q=null,g.reset();for(let X in p)delete p[X];e.setRenderTarget(_),d=null,f=null,u=null,i=null,y=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",J),i.addEventListener("inputsourceschange",ae),x.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(S),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ne=null,Ue=null;x.depth&&(Ue=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=x.stencil?Os:ys,Ne=x.stencil?zs:ii);let He={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(He),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Sn(f.textureWidth,f.textureHeight,{format:Qt,type:Dn,depthTexture:new Tr(f.textureWidth,f.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let be={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,be),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Sn(d.framebufferWidth,d.framebufferHeight,{format:Qt,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),pe.setContext(i),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ae(X){for(let K=0;K<X.removed.length;K++){let be=X.removed[K],Ne=w.indexOf(be);Ne>=0&&(w[Ne]=null,M[Ne].disconnect(be))}for(let K=0;K<X.added.length;K++){let be=X.added[K],Ne=w.indexOf(be);if(Ne===-1){for(let He=0;He<M.length;He++)if(He>=w.length){w.push(be),Ne=He;break}else if(w[He]===null){w[He]=be,Ne=He;break}if(Ne===-1)break}let Ue=M[Ne];Ue&&Ue.connect(be)}}let Y=new N,G=new N;function ce(X,K,be){Y.setFromMatrixPosition(K.matrixWorld),G.setFromMatrixPosition(be.matrixWorld);let Ne=Y.distanceTo(G),Ue=K.projectionMatrix.elements,He=be.projectionMatrix.elements,We=Ue[14]/(Ue[10]-1),L=Ue[14]/(Ue[10]+1),ye=(Ue[9]+1)/Ue[5],_e=(Ue[9]-1)/Ue[5],ee=(Ue[8]-1)/Ue[0],te=(He[8]+1)/He[0],de=We*ee,ue=We*te,fe=Ne/(-ee+te),Re=fe*-ee;if(K.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Re),X.translateZ(fe),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ue[10]===-1)X.projectionMatrix.copy(K.projectionMatrix),X.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let De=We+fe,I=L+fe,A=de-Re,z=ue+(Ne-Re),Z=ye*L/I*De,H=_e*L/I*De;X.projectionMatrix.makePerspective(A,z,Z,H,De,I),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ie(X,K){K===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(K.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let K=X.near,be=X.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(be=g.depthFar)),D.near=E.near=b.near=K,D.far=E.far=b.far=be,(O!==D.near||q!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,q=D.far),D.layers.mask=X.layers.mask|6,b.layers.mask=D.layers.mask&3,E.layers.mask=D.layers.mask&5;let Ne=X.parent,Ue=D.cameras;ie(D,Ne);for(let He=0;He<Ue.length;He++)ie(Ue[He],Ne);Ue.length===2?ce(D,b,E):D.projectionMatrix.copy(b.projectionMatrix),ge(X,D,Ne)};function ge(X,K,be){be===null?X.matrix.copy(K.matrixWorld):(X.matrix.copy(be.matrixWorld),X.matrix.invert(),X.matrix.multiply(K.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(K.projectionMatrix),X.projectionMatrixInverse.copy(K.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ms*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(X){return p[X]};let he=null;function re(X,K){if(h=K.getViewerPose(l||o),m=K,h!==null){let be=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Ne=!1;be.length!==D.cameras.length&&(D.cameras.length=0,Ne=!0);for(let L=0;L<be.length;L++){let ye=be[L],_e=null;if(d!==null)_e=d.getViewport(ye);else{let te=u.getViewSubImage(f,ye);_e=te.viewport,L===0&&(e.setRenderTargetTextures(y,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(y))}let ee=C[L];ee===void 0&&(ee=new Ut,ee.layers.enable(L),ee.viewport=new _t,C[L]=ee),ee.matrix.fromArray(ye.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(ye.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(_e.x,_e.y,_e.width,_e.height),L===0&&(D.matrix.copy(ee.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ne===!0&&D.cameras.push(ee)}let Ue=i.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let L=u.getDepthInformation(be[0]);L&&L.isValid&&L.texture&&g.init(L,i.renderState)}if(Ue&&Ue.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let L=0;L<be.length;L++){let ye=be[L].camera;if(ye){let _e=p[ye];_e||(_e=new Cr,p[ye]=_e);let ee=u.getCameraImage(ye);_e.sourceTexture=ee}}}}for(let be=0;be<M.length;be++){let Ne=w[be],Ue=M[be];Ne!==null&&Ue!==void 0&&Ue.update(Ne,K,l||o)}he&&he(X,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),m=null}let pe=new d0;pe.setAnimationLoop(re),this.setAnimationLoop=function(X){he=X},this.dispose=function(){}}},Vs=new fn,yy=new ot;function _y(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Jd(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,x,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,x,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===en&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===en&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=e.get(p),_=x.envMap,y=x.envMapRotation;_&&(g.envMap.value=_,Vs.copy(y),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),g.envMapRotation.value.setFromMatrix4(yy.makeRotationFromEuler(Vs)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function My(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,_){let y=_.program;n.uniformBlockBinding(x,y)}function l(x,_){let y=i[x.id];y===void 0&&(m(x),y=h(x),i[x.id]=y,x.addEventListener("dispose",g));let M=_.program;n.updateUBOMapping(x,M);let w=e.render.frame;r[x.id]!==w&&(f(x),r[x.id]=w)}function h(x){let _=u();x.__bindingPointIndex=_;let y=s.createBuffer(),M=x.__size,w=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,M,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,y),y}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let _=i[x.id],y=x.uniforms,M=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let w=0,S=y.length;w<S;w++){let T=Array.isArray(y[w])?y[w]:[y[w]];for(let b=0,E=T.length;b<E;b++){let C=T[b];if(d(C,w,b,M)===!0){let D=C.__offset,O=Array.isArray(C.value)?C.value:[C.value],q=0;for(let B=0;B<O.length;B++){let J=O[B],ae=v(J);typeof J=="number"||typeof J=="boolean"?(C.__data[0]=J,s.bufferSubData(s.UNIFORM_BUFFER,D+q,C.__data)):J.isMatrix3?(C.__data[0]=J.elements[0],C.__data[1]=J.elements[1],C.__data[2]=J.elements[2],C.__data[3]=0,C.__data[4]=J.elements[3],C.__data[5]=J.elements[4],C.__data[6]=J.elements[5],C.__data[7]=0,C.__data[8]=J.elements[6],C.__data[9]=J.elements[7],C.__data[10]=J.elements[8],C.__data[11]=0):(J.toArray(C.__data,q),q+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(x,_,y,M){let w=x.value,S=_+"_"+y;if(M[S]===void 0)return typeof w=="number"||typeof w=="boolean"?M[S]=w:M[S]=w.clone(),!0;{let T=M[S];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return M[S]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function m(x){let _=x.uniforms,y=0,M=16;for(let S=0,T=_.length;S<T;S++){let b=Array.isArray(_[S])?_[S]:[_[S]];for(let E=0,C=b.length;E<C;E++){let D=b[E],O=Array.isArray(D.value)?D.value:[D.value];for(let q=0,B=O.length;q<B;q++){let J=O[q],ae=v(J),Y=y%M,G=Y%ae.boundary,ce=Y+G;y+=G,ce!==0&&M-ce<ae.storage&&(y+=M-ce),D.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=ae.storage}}}let w=y%M;return w>0&&(y+=M-w),x.__size=y,x.__cache={},this}function v(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function g(x){let _=x.target;_.removeEventListener("dispose",g);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(let x in i)s.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Fc=class{constructor(e={}){let{canvas:t=Kd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=rn;let w=0,S=0,T=null,b=-1,E=null,C=new _t,D=new _t,O=null,q=new Ke(0),B=0,J=t.width,ae=t.height,Y=1,G=null,ce=null,ie=new _t(0,0,J,ae),ge=new _t(0,0,J,ae),he=!1,re=new wi,pe=!1,X=!1,K=new ot,be=new N,Ne=new _t,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function We(){return T===null?Y:1}let L=n;function ye(R,Q){return t.getContext(R,Q)}try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Te,!1),L===null){let Q="webgl2";if(L=ye(Q,R),L===null)throw ye(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let _e,ee,te,de,ue,fe,Re,De,I,A,z,Z,H,F,oe,j,ne,le,$,me,Ie,Pe,Me,ke;function k(){_e=new k2(L),_e.init(),Pe=new v0(L,_e),ee=new L2(L,_e,e,Pe),te=new my(L,_e),ee.reversedDepthBuffer&&f&&te.buffers.depth.setReversed(!0),de=new H2(L),ue=new ny,fe=new gy(L,_e,te,ue,ee,Pe,de),Re=new N2(y),De=new B2(y),I=new Kg(L),Me=new I2(L,I),A=new V2(L,I,de,Me),z=new q2(L,A,I,de),$=new W2(L,ee,fe),j=new U2(ue),Z=new ty(y,Re,De,_e,ee,Me,j),H=new _y(y,ue),F=new sy,oe=new hy(_e),le=new P2(y,Re,De,te,z,d,c),ne=new fy(y,z,ee),ke=new My(L,de,ee,te),me=new D2(L,_e,de),Ie=new G2(L,_e,de),de.programs=Z.programs,y.capabilities=ee,y.extensions=_e,y.properties=ue,y.renderLists=F,y.shadowMap=ne,y.state=te,y.info=de}k();let Se=new vf(y,L);this.xr=Se,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let R=_e.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=_e.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(R){R!==void 0&&(Y=R,this.setSize(J,ae,!1))},this.getSize=function(R){return R.set(J,ae)},this.setSize=function(R,Q,P=!0){if(Se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=R,ae=Q,t.width=Math.floor(R*Y),t.height=Math.floor(Q*Y),P===!0&&(t.style.width=R+"px",t.style.height=Q+"px"),this.setViewport(0,0,R,Q)},this.getDrawingBufferSize=function(R){return R.set(J*Y,ae*Y).floor()},this.setDrawingBufferSize=function(R,Q,P){J=R,ae=Q,Y=P,t.width=Math.floor(R*P),t.height=Math.floor(Q*P),this.setViewport(0,0,R,Q)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(ie)},this.setViewport=function(R,Q,P,V){R.isVector4?ie.set(R.x,R.y,R.z,R.w):ie.set(R,Q,P,V),te.viewport(C.copy(ie).multiplyScalar(Y).round())},this.getScissor=function(R){return R.copy(ge)},this.setScissor=function(R,Q,P,V){R.isVector4?ge.set(R.x,R.y,R.z,R.w):ge.set(R,Q,P,V),te.scissor(D.copy(ge).multiplyScalar(Y).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(R){te.setScissorTest(he=R)},this.setOpaqueSort=function(R){G=R},this.setTransparentSort=function(R){ce=R},this.getClearColor=function(R){return R.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor(...arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha(...arguments)},this.clear=function(R=!0,Q=!0,P=!0){let V=0;if(R){let W=!1;if(T!==null){let we=T.texture.format;W=we===sc||we===ic||we===jr}if(W){let we=T.texture.type,ze=we===Dn||we===ii||we===Ns||we===zs||we===ec||we===tc,Ve=le.getClearColor(),qe=le.getClearAlpha(),$e=Ve.r,it=Ve.g,tt=Ve.b;ze?(m[0]=$e,m[1]=it,m[2]=tt,m[3]=qe,L.clearBufferuiv(L.COLOR,0,m)):(v[0]=$e,v[1]=it,v[2]=tt,v[3]=qe,L.clearBufferiv(L.COLOR,0,v))}else V|=L.COLOR_BUFFER_BIT}Q&&(V|=L.DEPTH_BUFFER_BIT),P&&(V|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),le.dispose(),F.dispose(),oe.dispose(),ue.dispose(),Re.dispose(),De.dispose(),z.dispose(),Me.dispose(),ke.dispose(),Z.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",qt),Se.removeEventListener("sessionend",ai),U.stop()};function Ae(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=de.autoReset,Q=ne.enabled,P=ne.autoUpdate,V=ne.needsUpdate,W=ne.type;k(),de.autoReset=R,ne.enabled=Q,ne.autoUpdate=P,ne.needsUpdate=V,ne.type=W}function Te(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function xe(R){let Q=R.target;Q.removeEventListener("dispose",xe),Xe(Q)}function Xe(R){Be(R),ue.remove(R)}function Be(R){let Q=ue.get(R).programs;Q!==void 0&&(Q.forEach(function(P){Z.releaseProgram(P)}),R.isShaderMaterial&&Z.releaseShaderCache(R))}this.renderBufferDirect=function(R,Q,P,V,W,we){Q===null&&(Q=Ue);let ze=W.isMesh&&W.matrixWorld.determinant()<0,Ve=Qe(R,Q,P,V,W);te.setMaterial(V,ze);let qe=P.index,$e=1;if(V.wireframe===!0){if(qe=A.getWireframeAttribute(P),qe===void 0)return;$e=2}let it=P.drawRange,tt=P.attributes.position,gt=it.start*$e,Mt=(it.start+it.count)*$e;we!==null&&(gt=Math.max(gt,we.start*$e),Mt=Math.min(Mt,(we.start+we.count)*$e)),qe!==null?(gt=Math.max(gt,0),Mt=Math.min(Mt,qe.count)):tt!=null&&(gt=Math.max(gt,0),Mt=Math.min(Mt,tt.count));let Ct=Mt-gt;if(Ct<0||Ct===1/0)return;Me.setup(W,V,Ve,P,qe);let dt,xt=me;if(qe!==null&&(dt=I.get(qe),xt=Ie,xt.setIndex(dt)),W.isMesh)V.wireframe===!0?(te.setLineWidth(V.wireframeLinewidth*We()),xt.setMode(L.LINES)):xt.setMode(L.TRIANGLES);else if(W.isLine){let rt=V.linewidth;rt===void 0&&(rt=1),te.setLineWidth(rt*We()),W.isLineSegments?xt.setMode(L.LINES):W.isLineLoop?xt.setMode(L.LINE_LOOP):xt.setMode(L.LINE_STRIP)}else W.isPoints?xt.setMode(L.POINTS):W.isSprite&&xt.setMode(L.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)_r("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(_e.get("WEBGL_multi_draw"))xt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let rt=W._multiDrawStarts,Tt=W._multiDrawCounts,bt=W._multiDrawCount,gn=qe?I.get(qe).bytesPerElement:1,Ws=ue.get(V).currentProgram.getUniforms();for(let vn=0;vn<bt;vn++)Ws.setValue(L,"_gl_DrawID",vn),xt.render(rt[vn]/gn,Tt[vn])}else if(W.isInstancedMesh)xt.renderInstances(gt,Ct,W.count);else if(P.isInstancedBufferGeometry){let rt=P._maxInstanceCount!==void 0?P._maxInstanceCount:1/0,Tt=Math.min(P.instanceCount,rt);xt.renderInstances(gt,Ct,Tt)}else xt.render(gt,Ct)};function ut(R,Q,P){R.transparent===!0&&R.side===qn&&R.forceSinglePass===!1?(R.side=en,R.needsUpdate=!0,Ge(R,Q,P),R.side=jn,R.needsUpdate=!0,Ge(R,Q,P),R.side=qn):Ge(R,Q,P)}this.compile=function(R,Q,P=null){P===null&&(P=R),p=oe.get(P),p.init(Q),_.push(p),P.traverseVisible(function(W){W.isLight&&W.layers.test(Q.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),R!==P&&R.traverseVisible(function(W){W.isLight&&W.layers.test(Q.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let V=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let we=W.material;if(we)if(Array.isArray(we))for(let ze=0;ze<we.length;ze++){let Ve=we[ze];ut(Ve,P,W),V.add(Ve)}else ut(we,P,W),V.add(we)}),p=_.pop(),V},this.compileAsync=function(R,Q,P=null){let V=this.compile(R,Q,P);return new Promise(W=>{function we(){if(V.forEach(function(ze){ue.get(ze).currentProgram.isReady()&&V.delete(ze)}),V.size===0){W(R);return}setTimeout(we,10)}_e.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let st=null;function Ft(R){st&&st(R)}function qt(){U.stop()}function ai(){U.start()}let U=new d0;U.setAnimationLoop(Ft),typeof self<"u"&&U.setContext(self),this.setAnimationLoop=function(R){st=R,Se.setAnimationLoop(R),R===null?U.stop():U.start()},Se.addEventListener("sessionstart",qt),Se.addEventListener("sessionend",ai),this.render=function(R,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(Q),Q=Se.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,Q,T),p=oe.get(R,_.length),p.init(Q),_.push(p),K.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),re.setFromProjectionMatrix(K,dn,Q.reversedDepth),X=this.localClippingEnabled,pe=j.init(this.clippingPlanes,X),g=F.get(R,x.length),g.init(),x.push(g),Se.enabled===!0&&Se.isPresenting===!0){let we=y.xr.getDepthSensingMesh();we!==null&&se(we,Q,-1/0,y.sortObjects)}se(R,Q,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(G,ce),He=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,He&&le.addToRenderList(g,R),this.info.render.frame++,pe===!0&&j.beginShadows();let P=p.state.shadowsArray;ne.render(P,R,Q),pe===!0&&j.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=g.opaque,W=g.transmissive;if(p.setupLights(),Q.isArrayCamera){let we=Q.cameras;if(W.length>0)for(let ze=0,Ve=we.length;ze<Ve;ze++){let qe=we[ze];Ee(V,W,R,qe)}He&&le.render(R);for(let ze=0,Ve=we.length;ze<Ve;ze++){let qe=we[ze];ve(g,R,qe,qe.viewport)}}else W.length>0&&Ee(V,W,R,Q),He&&le.render(R),ve(g,R,Q);T!==null&&S===0&&(fe.updateMultisampleRenderTarget(T),fe.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(y,R,Q),Me.resetDefaultState(),b=-1,E=null,_.pop(),_.length>0?(p=_[_.length-1],pe===!0&&j.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function se(R,Q,P,V){if(R.visible===!1)return;if(R.layers.test(Q.layers)){if(R.isGroup)P=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Q);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||re.intersectsSprite(R)){V&&Ne.setFromMatrixPosition(R.matrixWorld).applyMatrix4(K);let ze=z.update(R),Ve=R.material;Ve.visible&&g.push(R,ze,Ve,P,Ne.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||re.intersectsObject(R))){let ze=z.update(R),Ve=R.material;if(V&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ne.copy(R.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),Ne.copy(ze.boundingSphere.center)),Ne.applyMatrix4(R.matrixWorld).applyMatrix4(K)),Array.isArray(Ve)){let qe=ze.groups;for(let $e=0,it=qe.length;$e<it;$e++){let tt=qe[$e],gt=Ve[tt.materialIndex];gt&&gt.visible&&g.push(R,ze,gt,P,Ne.z,tt)}}else Ve.visible&&g.push(R,ze,Ve,P,Ne.z,null)}}let we=R.children;for(let ze=0,Ve=we.length;ze<Ve;ze++)se(we[ze],Q,P,V)}function ve(R,Q,P,V){let W=R.opaque,we=R.transmissive,ze=R.transparent;p.setupLightsView(P),pe===!0&&j.setGlobalState(y.clippingPlanes,P),V&&te.viewport(C.copy(V)),W.length>0&&Ce(W,Q,P),we.length>0&&Ce(we,Q,P),ze.length>0&&Ce(ze,Q,P),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function Ee(R,Q,P,V){if((P.isScene===!0?P.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new Sn(1,1,{generateMipmaps:!0,type:_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float")?Fs:Dn,minFilter:En,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));let we=p.state.transmissionRenderTarget[V.id],ze=V.viewport||C;we.setSize(ze.z*y.transmissionResolutionScale,ze.w*y.transmissionResolutionScale);let Ve=y.getRenderTarget(),qe=y.getActiveCubeFace(),$e=y.getActiveMipmapLevel();y.setRenderTarget(we),y.getClearColor(q),B=y.getClearAlpha(),B<1&&y.setClearColor(16777215,.5),y.clear(),He&&le.render(P);let it=y.toneMapping;y.toneMapping=ti;let tt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),pe===!0&&j.setGlobalState(y.clippingPlanes,V),Ce(R,P,V),fe.updateMultisampleRenderTarget(we),fe.updateRenderTargetMipmap(we),_e.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let Mt=0,Ct=Q.length;Mt<Ct;Mt++){let dt=Q[Mt],xt=dt.object,rt=dt.geometry,Tt=dt.material,bt=dt.group;if(Tt.side===qn&&xt.layers.test(V.layers)){let gn=Tt.side;Tt.side=en,Tt.needsUpdate=!0,Le(xt,P,V,rt,Tt,bt),Tt.side=gn,Tt.needsUpdate=!0,gt=!0}}gt===!0&&(fe.updateMultisampleRenderTarget(we),fe.updateRenderTargetMipmap(we))}y.setRenderTarget(Ve,qe,$e),y.setClearColor(q,B),tt!==void 0&&(V.viewport=tt),y.toneMapping=it}function Ce(R,Q,P){let V=Q.isScene===!0?Q.overrideMaterial:null;for(let W=0,we=R.length;W<we;W++){let ze=R[W],Ve=ze.object,qe=ze.geometry,$e=ze.group,it=ze.material;it.allowOverride===!0&&V!==null&&(it=V),Ve.layers.test(P.layers)&&Le(Ve,Q,P,qe,it,$e)}}function Le(R,Q,P,V,W,we){R.onBeforeRender(y,Q,P,V,W,we),R.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(y,Q,P,V,R,we),W.transparent===!0&&W.side===qn&&W.forceSinglePass===!1?(W.side=en,W.needsUpdate=!0,y.renderBufferDirect(P,Q,V,W,R,we),W.side=jn,W.needsUpdate=!0,y.renderBufferDirect(P,Q,V,W,R,we),W.side=qn):y.renderBufferDirect(P,Q,V,W,R,we),R.onAfterRender(y,Q,P,V,W,we)}function Ge(R,Q,P){Q.isScene!==!0&&(Q=Ue);let V=ue.get(R),W=p.state.lights,we=p.state.shadowsArray,ze=W.state.version,Ve=Z.getParameters(R,W.state,we,Q,P),qe=Z.getProgramCacheKey(Ve),$e=V.programs;V.environment=R.isMeshStandardMaterial?Q.environment:null,V.fog=Q.fog,V.envMap=(R.isMeshStandardMaterial?De:Re).get(R.envMap||V.environment),V.envMapRotation=V.environment!==null&&R.envMap===null?Q.environmentRotation:R.envMapRotation,$e===void 0&&(R.addEventListener("dispose",xe),$e=new Map,V.programs=$e);let it=$e.get(qe);if(it!==void 0){if(V.currentProgram===it&&V.lightsStateVersion===ze)return nt(R,Ve),it}else Ve.uniforms=Z.getUniforms(R),R.onBeforeCompile(Ve,y),it=Z.acquireProgram(Ve,qe),$e.set(qe,it),V.uniforms=Ve.uniforms;let tt=V.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(tt.clippingPlanes=j.uniform),nt(R,Ve),V.needsLights=je(R),V.lightsStateVersion=ze,V.needsLights&&(tt.ambientLightColor.value=W.state.ambient,tt.lightProbe.value=W.state.probe,tt.directionalLights.value=W.state.directional,tt.directionalLightShadows.value=W.state.directionalShadow,tt.spotLights.value=W.state.spot,tt.spotLightShadows.value=W.state.spotShadow,tt.rectAreaLights.value=W.state.rectArea,tt.ltc_1.value=W.state.rectAreaLTC1,tt.ltc_2.value=W.state.rectAreaLTC2,tt.pointLights.value=W.state.point,tt.pointLightShadows.value=W.state.pointShadow,tt.hemisphereLights.value=W.state.hemi,tt.directionalShadowMap.value=W.state.directionalShadowMap,tt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,tt.spotShadowMap.value=W.state.spotShadowMap,tt.spotLightMatrix.value=W.state.spotLightMatrix,tt.spotLightMap.value=W.state.spotLightMap,tt.pointShadowMap.value=W.state.pointShadowMap,tt.pointShadowMatrix.value=W.state.pointShadowMatrix),V.currentProgram=it,V.uniformsList=null,it}function Ye(R){if(R.uniformsList===null){let Q=R.currentProgram.getUniforms();R.uniformsList=ro.seqWithValue(Q.seq,R.uniforms)}return R.uniformsList}function nt(R,Q){let P=ue.get(R);P.outputColorSpace=Q.outputColorSpace,P.batching=Q.batching,P.batchingColor=Q.batchingColor,P.instancing=Q.instancing,P.instancingColor=Q.instancingColor,P.instancingMorph=Q.instancingMorph,P.skinning=Q.skinning,P.morphTargets=Q.morphTargets,P.morphNormals=Q.morphNormals,P.morphColors=Q.morphColors,P.morphTargetsCount=Q.morphTargetsCount,P.numClippingPlanes=Q.numClippingPlanes,P.numIntersection=Q.numClipIntersection,P.vertexAlphas=Q.vertexAlphas,P.vertexTangents=Q.vertexTangents,P.toneMapping=Q.toneMapping}function Qe(R,Q,P,V,W){Q.isScene!==!0&&(Q=Ue),fe.resetTextureUnits();let we=Q.fog,ze=V.isMeshStandardMaterial?Q.environment:null,Ve=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Wi,qe=(V.isMeshStandardMaterial?De:Re).get(V.envMap||ze),$e=V.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,it=!!P.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),tt=!!P.morphAttributes.position,gt=!!P.morphAttributes.normal,Mt=!!P.morphAttributes.color,Ct=ti;V.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ct=y.toneMapping);let dt=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,xt=dt!==void 0?dt.length:0,rt=ue.get(V),Tt=p.state.lights;if(pe===!0&&(X===!0||R!==E)){let nn=R===E&&V.id===b;j.setState(V,R,nn)}let bt=!1;V.version===rt.__version?(rt.needsLights&&rt.lightsStateVersion!==Tt.state.version||rt.outputColorSpace!==Ve||W.isBatchedMesh&&rt.batching===!1||!W.isBatchedMesh&&rt.batching===!0||W.isBatchedMesh&&rt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&rt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&rt.instancing===!1||!W.isInstancedMesh&&rt.instancing===!0||W.isSkinnedMesh&&rt.skinning===!1||!W.isSkinnedMesh&&rt.skinning===!0||W.isInstancedMesh&&rt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&rt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&rt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&rt.instancingMorph===!1&&W.morphTexture!==null||rt.envMap!==qe||V.fog===!0&&rt.fog!==we||rt.numClippingPlanes!==void 0&&(rt.numClippingPlanes!==j.numPlanes||rt.numIntersection!==j.numIntersection)||rt.vertexAlphas!==$e||rt.vertexTangents!==it||rt.morphTargets!==tt||rt.morphNormals!==gt||rt.morphColors!==Mt||rt.toneMapping!==Ct||rt.morphTargetsCount!==xt)&&(bt=!0):(bt=!0,rt.__version=V.version);let gn=rt.currentProgram;bt===!0&&(gn=Ge(V,Q,W));let Ws=!1,vn=!1,lo=!1,Rt=gn.getUniforms(),Tn=rt.uniforms;if(te.useProgram(gn.program)&&(Ws=!0,vn=!0,lo=!0),V.id!==b&&(b=V.id,vn=!0),Ws||E!==R){te.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Rt.setValue(L,"projectionMatrix",R.projectionMatrix),Rt.setValue(L,"viewMatrix",R.matrixWorldInverse);let ln=Rt.map.cameraPosition;ln!==void 0&&ln.setValue(L,be.setFromMatrixPosition(R.matrixWorld)),ee.logarithmicDepthBuffer&&Rt.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Rt.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),E!==R&&(E=R,vn=!0,lo=!0)}if(W.isSkinnedMesh){Rt.setOptional(L,W,"bindMatrix"),Rt.setOptional(L,W,"bindMatrixInverse");let nn=W.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Rt.setValue(L,"boneTexture",nn.boneTexture,fe))}W.isBatchedMesh&&(Rt.setOptional(L,W,"batchingTexture"),Rt.setValue(L,"batchingTexture",W._matricesTexture,fe),Rt.setOptional(L,W,"batchingIdTexture"),Rt.setValue(L,"batchingIdTexture",W._indirectTexture,fe),Rt.setOptional(L,W,"batchingColorTexture"),W._colorsTexture!==null&&Rt.setValue(L,"batchingColorTexture",W._colorsTexture,fe));let Cn=P.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&$.update(W,P,gn),(vn||rt.receiveShadow!==W.receiveShadow)&&(rt.receiveShadow=W.receiveShadow,Rt.setValue(L,"receiveShadow",W.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Tn.envMap.value=qe,Tn.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&Q.environment!==null&&(Tn.envMapIntensity.value=Q.environmentIntensity),vn&&(Rt.setValue(L,"toneMappingExposure",y.toneMappingExposure),rt.needsLights&&Je(Tn,lo),we&&V.fog===!0&&H.refreshFogUniforms(Tn,we),H.refreshMaterialUniforms(Tn,V,Y,ae,p.state.transmissionRenderTarget[R.id]),ro.upload(L,Ye(rt),Tn,fe)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ro.upload(L,Ye(rt),Tn,fe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Rt.setValue(L,"center",W.center),Rt.setValue(L,"modelViewMatrix",W.modelViewMatrix),Rt.setValue(L,"normalMatrix",W.normalMatrix),Rt.setValue(L,"modelMatrix",W.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let nn=V.uniformsGroups;for(let ln=0,nu=nn.length;ln<nu;ln++){let ns=nn[ln];ke.update(ns,gn),ke.bind(ns,gn)}}return gn}function Je(R,Q){R.ambientLightColor.needsUpdate=Q,R.lightProbe.needsUpdate=Q,R.directionalLights.needsUpdate=Q,R.directionalLightShadows.needsUpdate=Q,R.pointLights.needsUpdate=Q,R.pointLightShadows.needsUpdate=Q,R.spotLights.needsUpdate=Q,R.spotLightShadows.needsUpdate=Q,R.rectAreaLights.needsUpdate=Q,R.hemisphereLights.needsUpdate=Q}function je(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,Q,P){let V=ue.get(R);V.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),ue.get(R.texture).__webglTexture=Q,ue.get(R.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:P,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Q){let P=ue.get(R);P.__webglFramebuffer=Q,P.__useDefaultFramebuffer=Q===void 0};let ct=L.createFramebuffer();this.setRenderTarget=function(R,Q=0,P=0){T=R,w=Q,S=P;let V=!0,W=null,we=!1,ze=!1;if(R){let qe=ue.get(R);if(qe.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(L.FRAMEBUFFER,null),V=!1;else if(qe.__webglFramebuffer===void 0)fe.setupRenderTarget(R);else if(qe.__hasExternalTextures)fe.rebindTextures(R,ue.get(R.texture).__webglTexture,ue.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let tt=R.depthTexture;if(qe.__boundDepthTexture!==tt){if(tt!==null&&ue.has(tt)&&(R.width!==tt.image.width||R.height!==tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(R)}}let $e=R.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(ze=!0);let it=ue.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(it[Q])?W=it[Q][P]:W=it[Q],we=!0):R.samples>0&&fe.useMultisampledRTT(R)===!1?W=ue.get(R).__webglMultisampledFramebuffer:Array.isArray(it)?W=it[P]:W=it,C.copy(R.viewport),D.copy(R.scissor),O=R.scissorTest}else C.copy(ie).multiplyScalar(Y).floor(),D.copy(ge).multiplyScalar(Y).floor(),O=he;if(P!==0&&(W=ct),te.bindFramebuffer(L.FRAMEBUFFER,W)&&V&&te.drawBuffers(R,W),te.viewport(C),te.scissor(D),te.setScissorTest(O),we){let qe=ue.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+Q,qe.__webglTexture,P)}else if(ze){let qe=Q;for(let $e=0;$e<R.textures.length;$e++){let it=ue.get(R.textures[$e]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+$e,it.__webglTexture,P,qe)}}else if(R!==null&&P!==0){let qe=ue.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,qe.__webglTexture,P)}b=-1},this.readRenderTargetPixels=function(R,Q,P,V,W,we,ze,Ve=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ze!==void 0&&(qe=qe[ze]),qe){te.bindFramebuffer(L.FRAMEBUFFER,qe);try{let $e=R.textures[Ve],it=$e.format,tt=$e.type;if(!ee.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=R.width-V&&P>=0&&P<=R.height-W&&(R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ve),L.readPixels(Q,P,V,W,Pe.convert(it),Pe.convert(tt),we))}finally{let $e=T!==null?ue.get(T).__webglFramebuffer:null;te.bindFramebuffer(L.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(R,Q,P,V,W,we,ze,Ve=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ze!==void 0&&(qe=qe[ze]),qe)if(Q>=0&&Q<=R.width-V&&P>=0&&P<=R.height-W){te.bindFramebuffer(L.FRAMEBUFFER,qe);let $e=R.textures[Ve],it=$e.format,tt=$e.type;if(!ee.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,gt),L.bufferData(L.PIXEL_PACK_BUFFER,we.byteLength,L.STREAM_READ),R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ve),L.readPixels(Q,P,V,W,Pe.convert(it),Pe.convert(tt),0);let Mt=T!==null?ue.get(T).__webglFramebuffer:null;te.bindFramebuffer(L.FRAMEBUFFER,Mt);let Ct=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Lm(L,Ct,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,gt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,we),L.deleteBuffer(gt),L.deleteSync(Ct),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Q=null,P=0){let V=Math.pow(2,-P),W=Math.floor(R.image.width*V),we=Math.floor(R.image.height*V),ze=Q!==null?Q.x:0,Ve=Q!==null?Q.y:0;fe.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,P,0,0,ze,Ve,W,we),te.unbindTexture()};let mt=L.createFramebuffer(),lt=L.createFramebuffer();this.copyTextureToTexture=function(R,Q,P=null,V=null,W=0,we=null){we===null&&(W!==0?(_r("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),we=W,W=0):we=0);let ze,Ve,qe,$e,it,tt,gt,Mt,Ct,dt=R.isCompressedTexture?R.mipmaps[we]:R.image;if(P!==null)ze=P.max.x-P.min.x,Ve=P.max.y-P.min.y,qe=P.isBox3?P.max.z-P.min.z:1,$e=P.min.x,it=P.min.y,tt=P.isBox3?P.min.z:0;else{let Cn=Math.pow(2,-W);ze=Math.floor(dt.width*Cn),Ve=Math.floor(dt.height*Cn),R.isDataArrayTexture?qe=dt.depth:R.isData3DTexture?qe=Math.floor(dt.depth*Cn):qe=1,$e=0,it=0,tt=0}V!==null?(gt=V.x,Mt=V.y,Ct=V.z):(gt=0,Mt=0,Ct=0);let xt=Pe.convert(Q.format),rt=Pe.convert(Q.type),Tt;Q.isData3DTexture?(fe.setTexture3D(Q,0),Tt=L.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(fe.setTexture2DArray(Q,0),Tt=L.TEXTURE_2D_ARRAY):(fe.setTexture2D(Q,0),Tt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Q.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Q.unpackAlignment);let bt=L.getParameter(L.UNPACK_ROW_LENGTH),gn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ws=L.getParameter(L.UNPACK_SKIP_PIXELS),vn=L.getParameter(L.UNPACK_SKIP_ROWS),lo=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,dt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,dt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,$e),L.pixelStorei(L.UNPACK_SKIP_ROWS,it),L.pixelStorei(L.UNPACK_SKIP_IMAGES,tt);let Rt=R.isDataArrayTexture||R.isData3DTexture,Tn=Q.isDataArrayTexture||Q.isData3DTexture;if(R.isDepthTexture){let Cn=ue.get(R),nn=ue.get(Q),ln=ue.get(Cn.__renderTarget),nu=ue.get(nn.__renderTarget);te.bindFramebuffer(L.READ_FRAMEBUFFER,ln.__webglFramebuffer),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,nu.__webglFramebuffer);for(let ns=0;ns<qe;ns++)Rt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ue.get(R).__webglTexture,W,tt+ns),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ue.get(Q).__webglTexture,we,Ct+ns)),L.blitFramebuffer($e,it,ze,Ve,gt,Mt,ze,Ve,L.DEPTH_BUFFER_BIT,L.NEAREST);te.bindFramebuffer(L.READ_FRAMEBUFFER,null),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(W!==0||R.isRenderTargetTexture||ue.has(R)){let Cn=ue.get(R),nn=ue.get(Q);te.bindFramebuffer(L.READ_FRAMEBUFFER,mt),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,lt);for(let ln=0;ln<qe;ln++)Rt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Cn.__webglTexture,W,tt+ln):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Cn.__webglTexture,W),Tn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,nn.__webglTexture,we,Ct+ln):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,nn.__webglTexture,we),W!==0?L.blitFramebuffer($e,it,ze,Ve,gt,Mt,ze,Ve,L.COLOR_BUFFER_BIT,L.NEAREST):Tn?L.copyTexSubImage3D(Tt,we,gt,Mt,Ct+ln,$e,it,ze,Ve):L.copyTexSubImage2D(Tt,we,gt,Mt,$e,it,ze,Ve);te.bindFramebuffer(L.READ_FRAMEBUFFER,null),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Tn?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(Tt,we,gt,Mt,Ct,ze,Ve,qe,xt,rt,dt.data):Q.isCompressedArrayTexture?L.compressedTexSubImage3D(Tt,we,gt,Mt,Ct,ze,Ve,qe,xt,dt.data):L.texSubImage3D(Tt,we,gt,Mt,Ct,ze,Ve,qe,xt,rt,dt):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,we,gt,Mt,ze,Ve,xt,rt,dt.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,we,gt,Mt,dt.width,dt.height,xt,dt.data):L.texSubImage2D(L.TEXTURE_2D,we,gt,Mt,ze,Ve,xt,rt,dt);L.pixelStorei(L.UNPACK_ROW_LENGTH,bt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,gn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ws),L.pixelStorei(L.UNPACK_SKIP_ROWS,vn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,lo),we===0&&Q.generateMipmaps&&L.generateMipmap(Tt),te.unbindTexture()},this.initRenderTarget=function(R){ue.get(R).__webglFramebuffer===void 0&&fe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?fe.setTextureCube(R,0):R.isData3DTexture?fe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?fe.setTexture2DArray(R,0):fe.setTexture2D(R,0),te.unbindTexture()},this.resetState=function(){w=0,S=0,T=null,te.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};function x0(s,e,t,n){let i=new s.Vector3(14,0,39),r=new s.Group,o=new s.Group,a=new s.Group;r.add(a,o),e.add(r),r.position.copy(i),r.scale.setScalar(.001),r.rotation.y=Math.PI;let c=a,l=(ee,te,de)=>new s.Vector3(ee,te,de),h=new s.Vector2,u=20060715,f=()=>(u=1664525*u+1013904223>>>0)/4294967296,d=ee=>Math.max(0,Math.min(1,ee)),m=ee=>d(ee)**2*(3-2*d(ee)),v={...n.uniforms,starCentre:{value:l()},starDepth:{value:null},starEye:{value:new s.Vector3},tm:{value:0},lens:{value:new s.Vector2},solar:{value:new s.Vector3},localEye:{value:new s.Vector3},pixels:{value:960}},g=(ee,te,de,ue=0)=>{let fe=new ee(te,new s.ShaderMaterial({uniforms:v,...de}));return fe.renderOrder=ue,fe.frustumCulled=!1,c.add(fe),fe},p=[[-111,-51,42,30,30],[-144,-100,52,74,48],[-242,-201,77,99,52],[-277,-250,89,94,66],[-388,-377,160,175,85],[-590,-632,225,245,102],[-877,-931,453,247,142],[-71,-50,7,11,5],[-89,-74,10,17,13],[-173,-182,8,12,23],[-192,-235,9,13,18],[44,-30,13,14,3],[66,-40,20,27,10],[140,-98,50,37,23],[221,-157,88,60,63],[339,-280,144,90,90],[420,-449,178,110,70],[540,-671,228,199,105],[88,-124,8,10,23],[106,-128,14,18,11],[143,-239,11,9,19],[167,-249,8,10,31],[216,-344,36,34,11],[270,-490,29,28,26],[332,-817,62,89,44],[-383,-801,165,100,59]],x=[],_=[],y=[],M=matchMedia("(pointer:coarse)").matches,w=381734,S=()=>(w=1664525*w+1013904223>>>0)/4294967296;function T(ee,te,de,ue,fe,Re){let De=Re?6:5,I=6.283185/De,A=Re?-1.25:-.51*fe-.11,z=.61+S()*.48,Z=(S()-.55)*.39,H=(S()-.5)*.48,F=[];for(let j=0;j<De;j++){let ne=de+I*(j+.23*(S()-.5)),le=ue*(.81+.29*S()),$=Math.cos(ne)*le,me=Math.sin(ne)*le*z,Ie=fe+Math.min(ue,fe)*(.16*(S()-.5)+.24*Math.sin(ne+de)),Pe=Z*ue,Me=H*ue;F.push([[ee+1.16*$,A,te+1.16*me],[ee+$+Pe,Ie-Math.min(fe,ue)*(.17+.34*S()),te+me+Me],[ee+$*(Re?.86:.58)+Pe,Ie,te+me*(Re?.86:.58)+Me]])}let oe=(Re?1:2)+.4*S();for(let j=0;j<De;j++){let ne=F[j],le=F[(j+1)%De],$=x.length/3;for(let me=0;me<3;me++)x.push(...ne[me],...le[me]),y.push(oe,oe);x.push(ee+Z*ue,fe+.063*ue,te+H*ue),y.push(oe),_.push($,$+2,$+1,$+2,$+3,$+1,$+2,$+4,$+3,$+3,$+4,$+5,$+4,$+6,$+5)}}for(let[ee,te,de,ue,fe]of p){let Re=f()*8,De=74,I=24,A=x.length/3,z=F=>1+.127*Math.cos(3*F+Re)+.061*Math.cos(13*F+Re)+.045*Math.sin(25*F+Re);for(let F=0;F<=I;F++)for(let oe=0;oe<De;oe++){let j=oe/De*6.283185,ne=F/I,le=1.03-.24*ne-.18*ne*ne-.61*ne**7,$=Math.tanh(3.8*Math.sin(29*ne+.94*Math.sin(j*2+Re)+Re)),me=(z(j)+.059*Math.sin(7*j+3*ne+Re)+.026*f()+.013*$)*le,Ie=.14*Math.cos(3*j+Re+ne)+.17*Math.sin(j+Re),Pe=(ne-.066+Ie*le*m(ne/.41)+.022*f()*le)*fe-.7;if(x.push(ee+de*(me*Math.cos(j)+.12*ne),Pe,te+ue*(me*Math.sin(j)-.06*ne)),y.push(0),F<I){let Me=A+F*De+oe,ke=A+F*De+(oe+1)%De;_.push(Me,Me+De,ke,ke,Me+De,ke+De)}}if(te<-510)continue;let Z=Math.min(83,Math.ceil((de+ue)*(M?.77:1.22))),H=Math.atan2(-te*.26,-ee);for(let F=0;F<Z;F++){let oe=H+(F+.68*S())/Z*3.75-1.875,j=z(oe)+.059*Math.sin(7*oe+Re),ne=.5+.31*Math.sin(8*oe+Re)+.19*Math.cos(13*oe-Re),le=ee+de*Math.cos(oe)*j*1.022,$=te+ue*Math.sin(oe)*j*1.022,me=Math.min(1.96,.53+.016*de);if(ee<0&&le>-63&&$>-150||ee>0&&le<39&&$>-188)continue;if(ne>.23){let Pe=me*(.86+.48*S());T(le,$,.36+.29*S(),Pe,Math.min(.72*fe,(1.6+8.8*ne)*me)*(.68+.42*S()),!0)}let Ie=M?2:5;for(let Pe=0;Pe<Ie;Pe++){let Me=(1+10*S()**2)*me,ke=oe+.93*(S()-.5),k=(.23+1.58*S()**2)*me;T(le+Me*Math.cos(ke),$+Me*Math.sin(ke),ke,k,k*(.24+.69*S()),!1)}}}let b=new s.BufferGeometry;b.setAttribute("formation",new s.Float32BufferAttribute(y,1)),b.setAttribute("position",new s.Float32BufferAttribute(x,3)),b.setIndex(_),b.computeVertexNormals(),g(s.Mesh,b,{side:s.DoubleSide,vertexShader:`attribute float formation;varying float seam; varying vec3 p, n; void main(){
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
      }`}),c=o;let E=new s.CatmullRomCurve3([[0,4.6,0],[-2,4.45,-17],[-29,3.1,-66],[-33,3.4,-108],[14,5.1,-183],[63,9.5,-278],[42,11,-364],[-89,15,-523],[-122,29,-672],[-49,79,-880],[270,147,-1080],[645,251,-1260],[819,432,-1520],[675,714,-1740],[189,886,-1850],[-368,731,-1770],[-735,432,-1830],[-881,184,-2200],[-594,104,-2560],[74,194,-2820],[820,381,-3020],[1135,726,-3410],[812,1040,-3820],[136,1170,-4010],[-908,976,-4260],[-1920,1070,-4730],[-2440,1590,-5350],[-2030,2030,-5860],[-1060,2200,-6230],[-332,2110,-6520],[0,2140,-6800],[0,2315,-7330],[0,2390,-7510]].map(ee=>l(...ee)),!1,"centripetal");E.arcLengthDivisions=5600;let C=(ee,te)=>(2.7+Math.pow(-ee.z,.83)*.062)*(.94+.21*Math.sin(40*te+.3)+.16*Math.cos(69*te)+.22*Math.sin(13*te)),D=4096,O=E.getSpacedPoints(D),q=O.map((ee,te)=>l().subVectors(O[Math.min(te+1,D)],O[Math.max(0,te-1)]).normalize());function B(ee,te,de){let ue=d(te)*D,fe=Math.min(D-1,Math.floor(ue));return de.copy(ee[fe]).lerp(ee[fe+1],ue-fe)}let J=`uniform vec3 starCentre;
    float arrival(vec3 localPosition){
      vec3 world=(modelMatrix*vec4(localPosition,1.)).xyz;
      return smoothstep(1.16,1.38,distance(world,starCentre));
    }`,ae=`uniform highp sampler2D starDepth;
    void testCoast(){
      if(cameraPosition.y>=0.&&gl_FragCoord.z>texelFetch(starDepth,ivec2(gl_FragCoord.xy),0).r+.0000002)discard;
    }`;function Y(ee,te){let de=new Float32Array(te*3),ue=new Float32Array(te*4),fe=new Float32Array(te*3),Re=l(),De=l();for(let A=0;A<te;A++){let z=f(),Z=.075*z+.925*z**2.75;B(O,Z,Re),B(q,Z,De).normalize();let H=C(Re,Z),F=f()*6.28318,oe=f(),j=(ee===2?.47:ee===1?.63:1.04)*Math.sqrt(-Math.log(Math.max(1e-4,f()))),ne=A%6,$=(77*Z+3.4*Math.sin(16*Z)+1.5*Math.sin(52*Z)+.008*Re.z)*(1+.04*ne)+ne*1.0472,me=ee===2?.31:ee===1?.62:.88,Ie=H*(j*Math.cos(F)+me*Math.cos($)),Pe=(j*Math.sin(F)+me*Math.sin($))*.31*H,Me=Math.hypot(De.x,De.z),ke=De.x/Me,k=De.z/Me;de[3*A]=Re.x-Ie*k-Pe*ke*De.y,de[3*A+1]=Re.y+Pe*Me,de[3*A+2]=Re.z+Ie*ke-Pe*k*De.y,ue[4*A]=H,ue[4*A+1]=oe,ue[4*A+2]=Z,ue[4*A+3]=Math.cos($+.4)*.32+.35*f()+.325,De.toArray(fe,3*A)}let I=new s.BufferGeometry;I.setAttribute("position",new s.BufferAttribute(de,3)),I.setAttribute("bits",new s.BufferAttribute(ue,4)),I.setAttribute("dir",new s.BufferAttribute(fe,3)),g(s.Points,I,{transparent:!0,blending:s.AdditiveBlending,depthWrite:!1,defines:{BAND:ee},vertexShader:J+`attribute vec4 bits; attribute vec3 dir;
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
        }`},ee+1)}function G(){let ee=[],te=[],de=[],ue=M?6:11,fe=M?520:1060;for(let I=0;I<ue;I++){let A=I*2.39996;for(let z=0;z<=fe;z++){let Z=4e-4+.998*(z/fe)**1.62,H=ee.length/3,F=B(O,Z,l()),oe=B(q,Z,l()).normalize();for(let j of[-1,1])ee.push(F.x,F.y,F.z),te.push(oe.x,oe.y,oe.z),de.push(j,Z,A,C(F,Z))}}let Re=[];for(let I=0;I<ue;I++)for(let A=0;A<fe;A++){let z=(I*(fe+1)+A)*2;Re.push(z,z+1,z+2,z+2,z+1,z+3)}let De=new s.BufferGeometry;De.setAttribute("position",new s.Float32BufferAttribute(ee,3)),De.setAttribute("path",new s.Float32BufferAttribute(te,3)),De.setAttribute("flow",new s.Float32BufferAttribute(de,4)),De.setIndex(Re),g(s.Mesh,De,{side:s.DoubleSide,transparent:!0,depthWrite:!1,blending:s.AdditiveBlending,forceSinglePass:!0,vertexShader:J+`attribute vec3 path;attribute vec4 flow;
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
        }`},1)}G(),Y(2,M?2200:5e3),Y(1,M?7200:15e3),Y(0,M?48e3:94e3);for(let ee of o.children)ee.layers.set(1),(!ee.isPoints||ee.material.defines.BAND===2)&&ee.layers.enable(2);function ce(ee,te,de){if(!r.visible||!o.visible)return;let ue=te.layers.mask,fe=ee.autoClear;try{v.starDepth.value=de,te.layers.set(1),ee.autoClear=!1,ee.render(o,te)}finally{te.layers.mask=ue,ee.autoClear=fe}}let ie=l(),ge=l(),he=l(),re=l(),pe=l(),X=new s.Euler,K=2064,be=Array.from({length:K+1},(ee,te)=>{let de=te/K,ue=d((de-.93)/.07),fe=de-.07*ue**3*(1-.5*ue),Re=.903*(.022*fe*m(de/.018)+.978*fe**2.34);B(O,Re,pe);let De=m(de*6)*(1-m((de-.76)/.216)),I=.004+.053*de;B(O,Re-.54*I,ge),B(O,Re+I,ie),he.subVectors(ie,ge).normalize(),B(q,Re,re);let A=he.x*re.z-he.z*re.x,z=m((de-.06)/.34),Z=De*Math.atan2(he.x,-he.z)*(.42-.095*z),H=.117+.18*m(de*2.5)+De*(.33*he.y-.091),F=De*(.123*he.x-.18*A),oe=De*(9+136*de)*Math.sin(12*de+.38);pe.x-=oe*he.z,pe.z+=oe*he.x,pe.y+=4.2+m(de*3)*(29+68*de)+De*47*Math.sin(18*de)*z;let j=m((de-.33)/.62),ne=Math.atan2(-pe.x,8571+pe.z),le=Math.atan2(2745-pe.y,Math.hypot(8571+pe.z,pe.x));return[pe.x,pe.y,pe.z,H+(le-H)*j,Z*(1-.74*j),ne*j-.086*(1-m(de*6)),F,51+De*(6+7*Math.sqrt(he.x*he.x+.01))+6*j]}),Ne=be.map((ee,te)=>{let de=new Float64Array(ee.length),ue=0;for(let Re=-16;Re<=16;Re++){let De=be[Math.max(0,Math.min(K,te+Re))],I=1+Math.cos(Re*Math.PI/17);for(let A=0;A<ee.length;A++)de[A]+=De[A]*I;ue+=I}let fe=m(Math.min(K-te,te)/23);for(let Re=0;Re<ee.length;Re++)de[Re]=ee[Re]+(de[Re]/ue-ee[Re])*fe;return de}),Ue=new Float64Array(8);function He(ee,te){let de=d(ee)*K,ue=Math.min(K-1,Math.floor(de)),fe=Ne[ue],Re=Ne[ue+1];for(let De=0;De<fe.length;De++)Ue[De]=fe[De]+(Re[De]-fe[De])*(de-ue);te.position.copy(i).addScaledVector(pe.set(-Ue[0],Ue[1],-Ue[2]),.001),te.quaternion.setFromEuler(X.set(Ue[3],Math.PI-Ue[4]*Math.min(1,te.aspect)-Ue[5],Ue[6],"YXZ")),te.fov=Ue[7]+Math.max(0,1.25-te.aspect)*30}let We=l(),L=!1;function ye(ee,te,de){let ue=te.position,fe=ue.distanceTo(i);if(r.visible=fe<23,!r.visible)return;!L&&fe<18&&(L=!0,de.compile(o,te,e),fe>8&&de.compile(a,te,e)),a.visible=fe<8,o.visible=n.sun.y<.014,v.localEye.value.copy(ue).sub(i).multiplyScalar(1e3),v.localEye.value.x*=-1,v.localEye.value.z*=-1,v.starEye.value.copy(v.localEye.value),de.getDrawingBufferSize(h),v.tm.value=ee,v.pixels.value=h.y*.5/Math.tan(te.fov*Math.PI/360);let Re=v.starCentre.value.copy(i).addScaledVector(n.moon,9);We.subVectors(Re,ue);let De=We.length(),I=m((23-fe)/14)*m((.01-n.sun.y)/.155);De>.001&&n.moon.lerp(We.multiplyScalar(1/De),I).normalize();let A=2*Math.sin(.5*Math.asin(Math.min(.98,1.16/Math.max(De,.001))));n.uniforms.airZoom.value=1+I*(A/.029-1);let z=n.sun.y>0?n.sun:n.moon;v.solar.value.set(-z.x,z.y,-z.z)}function _e(ee){let te=(14-ee.x)*1e3,de=(39-ee.z)*1e3,ue=0;if(Math.abs(te)<1600&&Math.abs(de)<1600)for(let[fe,Re,De,I,A]of p){let z=Math.hypot((te-fe)/De,(de-Re)/I);ue=Math.max(ue,A*m((1.26-z)/.8))}return ue*.001}return{draw:ce,update:ye,sample:He,floor:_e}}var y0=`// Incident rays are in metres. Each band has four crossing wave trains.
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
}`;var _0=`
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
`;var{sin:es,cos:yf,floor:_f,min:bf,max:wf,hypot:wy,imul:Mf}=Math;function ao(s,e,t){let n=bf(1,wf(0,(t-s)/(e-s)));return n*n*(3-2*n)}function M0(s,e){let t=Mf(s,73856093)^Mf(e,19349663)^5490091;return()=>(t=Mf(t,1664525)+1013904223|0,(t>>>0)/4294967296)}function Sy(s,e){let t=[],n=[],i=[],r=M0(453,902);function o(a,c,l,h,u,f){return t.push(a,c,l),n.push(h,u,f),t.length/3-1}for(let a=0;a<3;a++){let c=a*2.399963,l=a?.86*yf(c):.23,h=a?.44*es(c):.01,u=.27+r()*.15;if(e){for(let d=0;d<3;d++){let m=r()*6.283,v=yf(m),g=es(m),p=l+.23*v,x=h+.21*g,_=d===0?.034:.069,y=d===0?u+.24:u+.071,M=o(p-g*_,-.04,x+v*_,0,.54,0);o(p+g*_,-.04,x-v*_,0,.69,.14),o(p+.21*v,y,x+.15*g,1,1.21,d===0?1:.39),i.push(M,M+1,M+2)}continue}let f=o(l+.07,u,h-.04,1,1.13,r()*.34);for(let d=0;d<6;d++){let m=1.047198*d+.35*r()+c,v=.68+.38*r(),g=l+yf(m)*v,p=h+es(m)*v*.68;o(g,-.09,p,0,.63+.15*r(),.04),i.push(f,f+1+d,f+1+(d+1)%6)}}return[new s.Float32BufferAttribute(t,3),new s.Float32BufferAttribute(n,3),new s.Uint16BufferAttribute(i,1)]}var Ay=`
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
  }`,Ey=`
  varying vec3 albedo;
  void main(){gl_FragColor=vec4(albedo,1.);}`;function Ty(s,e,t,n,i,r){let o=r?16:8,a=o*12.5,c=r?2:i?3:4,l=o*o*c*c,h=r?i?[[255,339,494,737]]:[[396,528,809,1090]]:i?[[19,44,237,355]]:[[19,44,367,550],[13,34,124,181]],u=h[0][3],f=new s.Group;f.name=r?"Krossá · heather stands":"Krossá · subalpine tussocks",e.add(f);let d=new Map,m=[],v=h.map((b,E)=>({shape:Sy(s,E>0),end:b[3]*.001,mat:new s.ShaderMaterial({vertexShader:Ay,fragmentShader:Ey,side:s.DoubleSide,uniforms:{...t,fade:{value:new s.Vector4(...b)}}})}));function g(){let b=new s.InstancedBufferAttribute(new Float32Array(4*l),4).setUsage(s.DynamicDrawUsage),E=new s.InstancedBufferAttribute(new Float32Array(4*l),4).setUsage(s.DynamicDrawUsage),C=new s.Sphere,D=v.map(({shape:O,mat:q})=>{let B=new s.InstancedBufferGeometry;return B.setAttribute("position",O[0]),B.setAttribute("tip",O[1]),B.setIndex(O[2]),B.setAttribute("site",b),B.setAttribute("habit",E),B.boundingSphere=C,new s.Mesh(B,q)});return{site:b,habit:E,sphere:C,meshes:D}}let p=[{},{}];function x(b,E){let C=b*a,D=E*a;if(Math.abs(C+a*.5-5e4)<4120&&Math.abs(D+a*.5-13692)<3760)return null;let O=m.pop()||g(),{site:q,habit:B,sphere:J,meshes:ae}=O,Y=0,G=1/0,ce=-1/0,ie=M0(b,E);for(let ge=0;ge<o;ge++)for(let he=0;he<o;he++){let re=C+he*12.5,pe=D+ge*12.5;for(let X=0;X<2;X++){let K=p[X],be=X?9.375:3.125,Ne=1e3*n((re+be)*.001,(pe+be)*.001,K),Ue=K.x*K.x+K.z*K.z;K.y=Ne,K.ok=Ne>3&&Ne<1190&&K.stream<.235&&Ue<.69,K.ok&&(K.cover=ao(3,37,Ne)*(1-ao(660,1190,Ne))*(1-ao(.1,.235,K.stream))*(1-ao(.083,.69,Ue)),K.angle=Math.atan2(-K.x,K.z))}if(!(!p[0].ok&&!p[1].ok))for(let X=0;X<c;X++)for(let K=0;K<c;K++){let be=(K+.033+.934*ie())*12.5/c,Ne=(X+.033+.934*ie())*12.5/c,Ue=be+Ne>=12.5?1:0,He=p[Ue];if(!He.ok)continue;let We=re+be,L=pe+Ne,ye=Ue?9.375:3.125,_e=He.y-(be-ye)*He.x-(Ne-ye)*He.z,ee=wf(Math.abs(We-5e4)/5150,Math.abs(L-13692)/4750);if(ee<.826||(We-41100)**2+(L-12544)**2<80**2)continue;let te=es(.051*We-.038*L+es(.162*L+.023*We)),de=es(_e*.93+.202*L+.064*We+1.84*te),ue=.5+.223*te+.18*de+.149*es(.31*We+.18*L+1.3*es(.13*We-.21*L));if(ie()>He.cover*ao(.826,1,ee)*(.167+.96*ue))continue;let fe=(.73+.76*ie())*(.65+.91*ue)*(r?1.95:i?1.14:1);q.setXYZW(Y,We,_e,L,fe),B.setXYZW(Y++,He.x,He.z,He.angle+(ie()-.5)*2.06,ao(.06,.94,.81-.67*ue+.46*(ie()-.5)+_e*18e-5)),G=bf(_e,G),ce=wf(_e,ce)}}if(!Y)return m.push(O),null;J.center.set((C+a*.5)*.001,(ce+G)*5e-4,(D+a*.5)*.001),J.radius=wy(a*71e-5,(ce-G)*5e-4)+.012,q.needsUpdate=B.needsUpdate=!0;for(let ge of ae)ge.geometry.instanceCount=Y,f.add(ge);return O}let _=u/a+1.42,y=Math.ceil(_),M,w,S=!1;function T(b,E,C){M=b,w=E,S=!1;for(let[D,O]of d){let q=_f(D/4096),B=D-4096*q;(q-b)**2+(B-E)**2<=_*_||(O&&(f.remove(...O.meshes),m.push(O)),d.delete(D))}for(let D=b-y;D<=b+y;D++)for(let O=E-y;O<=E+y;O++){if((D-b)**2+(O-E)**2>_*_)continue;let q=D*4096+O;if(!d.has(q)){if(!C){S=!0;return}d.set(q,x(D,O)),C--}}}return{update(b,E){let C=b.position;if(f.visible=!1,C.x<31||C.x>67||C.z<2||C.z>22||C.y<=0||C.y>(r?2.63:2.35))return;let D=_f(C.x*1e3/a),O=_f(C.z*1e3/a),q=C.y>=bf(1.79,1.19+u*.001);if((S||M!==D||w!==O)&&T(D,O,q?r?9:11:1/0),!q){f.visible=!0;for(let B of d.values())if(B){let J=B.sphere.distanceToPoint(C);for(let ae=0;ae<v.length;ae++){let Y=v[ae];B.meshes[ae].visible=J<Y.end&&J+2*B.sphere.radius>Y.mat.uniforms.fade.value.x*.001}}}},dispose(){e.remove(f);for(let b of[...d.values(),...m])if(b)for(let E of b.meshes)E.geometry.dispose();for(let b of v)b.mat.dispose()}}}function b0(s,e,t,n){let i=!!globalThis.matchMedia?.("(pointer: coarse)").matches,r=[!1,!0].map(o=>Ty(s,e,t,n,i,o));return{update(o,a){for(let c of r)c.update(o,a)},dispose(){for(let o of r)o.dispose()}}}function w0(s){function n(f){let d=f|0;return()=>((d=Math.imul(1664525,d)+1013904223|0)>>>0)/4294967296}let i=s.MathUtils.smoothstep;function r(){let f=n(14087),d=Float32Array.from({length:65536},f);function m(x,_){let y=Math.floor(x),M=Math.floor(_),w=y&255,S=M&255,T=y+1&255,b=M+1&255,E=(x-y)**2*(3-2*(x-y)),C=(_-M)**2*(3-2*(_-M));return(1-C)*((1-E)*d[256*S+w]+E*d[256*S+T])+C*((1-E)*d[256*b+w]+E*d[256*b+T])}let v=new Uint8Array(512*512*4),g=x=>Math.round(255*Math.min(1,Math.max(0,x)));for(let x=0;x<512;x++)for(let _=0;_<512;_++){let y=(_+.5)*102.4/512-51.2,M=(x+.5)*102.4/512-51.2,w=y+.24*M,S=M-.11*y,T=m(w*.062+7,S*.086),b=m(w*.22,S*.44+2),E=m(w*1.05,S*.72),C=S+1.74*b+.52*E+1.85*T,D=m(w*.081+13,(S+.95*T+.57*b+.13*E)*.83),O=m(w*.42+4,C*1.61+35),q=m(w*.099+54,S*.22+72),B=i(.27*T+.19*q+.43*D+.11*E,.235,.723),J=.1*T+.14*b+.35*D+.11*E+.13*O+.17*m(y*2.29,M*2.37),ae=i(J,.246,.692),Y=i(.37*m(w*.055,S*.063+3)+.15*q+.41*D+.07*O,.24,.77),G=4*(_+512*x);v[G]=g(ae),v[G+1]=g(.06+.87*B+.13*(O-.5)),v[G+2]=g(Y),v[G+3]=g(.56*b+.3*E+.14*O)}let p=new s.DataTexture(v,512,512);return p.wrapS=p.wrapT=s.RepeatWrapping,p.magFilter=s.LinearFilter,p.minFilter=s.LinearMipmapLinearFilter,p.generateMipmaps=!0,p.needsUpdate=!0,p}let o=`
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
`;function a(f,d,m,v){let g=n(m),p=[],x=[],_=[],y=[];for(let w=0;w<d;w++){let S=w*2.399963+g()*.95,T=Math.cos(S),b=Math.sin(S),E=Math.sqrt(g()),C=.14+.185*g()+.084*(1-E),D=g()<.071,O=D?.345+g()*.109:C,q=D?.04+g()*.24:.11+.33*g()+.48*E*E,B=D?.025:.032+.33*E*E+.22*g(),J=(g()-.5)*2.9,ae=(g()-.5)*1.14,Y=(D?81e-5:.0022+.0021*g())*v,G=D?.99:g(),ce=.68+.57*g(),ie=T*E*.068*v,ge=b*E*.068*v,he=p.length/3;for(let re=0;re<=f;re++){let pe=re/f,X=O*q*pe*(.16+.84*pe),K=S+ae*pe*pe,be=ie+Math.cos(K)*X,Ne=ge+Math.sin(K)*X,Ue=O*(pe-B*pe*pe*pe*pe)-.019*(1-pe),He=K+J*pe,We=Y*(.91+.28*Math.sin(3.8*pe))*(1-.56*pe);D&&(We=Y*(.76+1.95*i(pe,.72,.83)));for(let ye of re===f?[0]:[-1,1])p.push(be,Ue,Ne),x.push(pe,G,ce,w*.582),_.push(-Math.sin(He),Math.cos(He),ye*We,ye);if(re===f)break;let L=he+2*re;y.push(L,L+1,L+2),re<f-1&&y.push(L+1,L+3,L+2)}}let M=new s.BufferGeometry;return M.setAttribute("position",new s.Float32BufferAttribute(p,3)),M.setAttribute("leaf",new s.Float32BufferAttribute(x,4)),M.setAttribute("edge",new s.Float32BufferAttribute(_,4)),M.setIndex(y),M}let c=`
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
`;function h(f,d,m,v,g,p){let[x,_,y,M,w,S,T]=g,b=a(y,M,7021+251*p,T),E=new s.ShaderMaterial({side:s.DoubleSide,fog:!d.atlas,vertexShader:c,fragmentShader:l,defines:d.atlas?{ATLAS_MEADOW:1}:{},uniforms:{...s.UniformsUtils.clone(s.UniformsLib.fog),dusk:d.dusk||{value:0},stand:{value:d.stand},windClock:m,px:v,airSun:d.atmosphere.uniforms.airSun,clouds:d.grassCloud,shadeField:d.grassShade,fade:{value:new s.Vector2(w,S)}}}),C=new Map,D=[],O=Math.floor(x*x*_),q=new s.Group;q.name="Meadow / "+S+" m",f.add(q);function B(ce,ie){let ge=n(Math.imul(ce,73856093)^Math.imul(ie,19349663)^Math.imul(1371+p,5711)),he=D.pop(),re=he?he.geometry:new s.InstancedBufferGeometry,pe=Math.round(Math.sqrt(O)),X=Math.ceil(O/pe);if(!he){for(let L in b.attributes)re.setAttribute(L,b.attributes[L]);re.setIndex(b.index);for(let L of["origin","traits"])re.setAttribute(L,new s.InstancedBufferAttribute(new Float32Array(X*pe*4),4).setUsage(s.DynamicDrawUsage));re.boundingSphere=new s.Sphere}let K=re.attributes.origin,be=re.attributes.traits,Ne=0,Ue=1/0,He=-1/0;for(let L=0;L<X*pe;L++){let ye=(ce+(L%pe+ge())/pe)*x,_e=(ie+((L/pe|0)+ge())/X)*x,ee=d.cover(ye,_e);if(ee<.04||ge()>1.16*ee)continue;let te=d.height(ye,_e),de=(d.height(ye+.13,_e)-te)/.13,ue=(d.height(ye,_e-.13)-te)/.13;if(de*de+ue*ue>.86)continue;let fe=ge()*6.283185,Re=Math.sqrt(((ye+4)*.6)**2+(_e-16.25)**2),De=.82+.18*i(Re,.1,.62),I=(.78+.46*ge())*(.56+.49*ee)*De*(p===4?.63:1);K.setXYZW(Ne,ye,te,-_e,I),be.setXYZW(Ne++,Math.cos(fe),Math.sin(fe),de,ue),Ue=Math.min(te,Ue),He=Math.max(te,He)}let We=he||new s.Mesh(re,E);return Ne?(re.instanceCount=Ne,K.needsUpdate=be.needsUpdate=!0,re.boundingSphere.center.set((ce+.5)*x,(Ue+He)*.5,-(ie+.5)*x),re.boundingSphere.radius=Math.hypot(x*.71,(He-Ue)*.5)+1.03,q.add(We),We):(D.push(We),null)}let J,ae,Y=Math.ceil(S/x+.52),G=ce=>{let ie=d.atlas?1e3:1,ge=ce.position.x*ie,he=-ce.position.z*ie;if(q.visible=ce.position.y*ie-d.height(ge,he)<S+2,!q.visible)return;let re=Math.floor(ge/x),pe=Math.floor(he/x);if(!(J===re&&ae===pe)){J=re,ae=pe;for(let[X,K]of C){let be=Math.round(X/1e5),Ne=X-be*1e5;Math.hypot(be-re,Ne-pe)<=S/x+1.42||(K&&(q.remove(K),D.push(K)),C.delete(X))}for(let X=-Y;X<=Y;X++)for(let K=-Y;K<=Y;K++){if(Math.hypot(X,K)>S/x+1.42)continue;let be=re+X,Ne=pe+K,Ue=be*1e5+Ne;C.has(Ue)||C.set(Ue,B(be,Ne))}}};return G.dispose=()=>{for(let ce of[...C.values(),...D])ce&&ce.geometry.dispose();E.dispose(),b.dispose(),f.remove(q)},G}function u(f,d,m){d.stand=r(),d.grassShade={value:null},d.grassCloud={value:null};let v={value:6e-4},g=[[2,23,8,21,4.6,6.45,1.14],[4,17,6,19,10.8,15.8,1.38],[7,10.6,5,17,23,34,1.98],[14,3.7,3,17,39,65,2.61],[4,27,5,17,6,10.1,1.73]],p=d.atlas&&globalThis.matchMedia?.("(pointer: coarse)").matches,x=g.map((y,M)=>{let w=y.slice();return p&&(w[1]*=.56,w[6]*=1.21),h(f,d,m,v,w,M)}),_=y=>{v.value=2/(Math.max(700,innerHeight)*y.projectionMatrix.elements[5]);for(let M of x)M(y)};return _.dispose=()=>{x.forEach(y=>y.dispose()),d.stand.dispose()},_}return{grassesGLSL:o,addMeadow:u}}var zc=(s,e,t)=>{let n=Math.max(0,Math.min(1,(t-s)/(e-s)));return n*n*(3-2*n)};function S0(s,e,t,n){let i=new s.Group;i.name="Krossá / floodplain grass",i.scale.setScalar(.001),e.add(i);let r={},o={atlas:!0,dusk:t.dusk,atmosphere:{uniforms:{airSun:t.L}},height:(h,u)=>1e3*n(h*.001,-u*.001),cover(h,u){let f=h*.001,d=-u*.001;if(Math.max(Math.abs(f-50)/5.15,Math.abs(d-13.692)/4.75)<.835||(f-41.1)**2+(d-12.54)**2<.076**2||(f-17.41)**2+(d-20.934)**2<.086**2)return 0;let m=n(f,d,r);if(m<.003||m>=1.22||r.stream>=.24)return 0;let v=1/Math.sqrt(1+r.x**2+r.z**2),g=zc(.003,.035,m)*(1-zc(.66,1.22,m))*zc(.77,.959,v)*(1-zc(.09,.24,r.stream)),p=Math.sin(.31*h-.18*u+1.3*Math.sin(.13*h+.21*u)),x=.49+.2*p+.18*Math.sin(.11*h+.21*u+.8*p)+.12*Math.sin(.57*h+1.72*u)+.13*r.z;return g*(.53+.46*zc(.06,.72,x))}},a={value:0},{addMeadow:c}=w0(s),l=c(i,o,a);return o.grassCloud.value=t.moss.value,o.grassShade.value=t.shade.value,t.habitat={value:o.stand},{update(h,u){let f=h.position,d=1e3*(f.y-n(f.x,f.z));i.visible=d<70&&d>-.7&&f.y>0&&f.y<1.3&&f.x>-12&&f.x<84&&f.z>-12&&f.z<48&&(Math.abs(f.x-50)>4.19||Math.abs(f.z-13.692)>3.87),i.visible&&(a.value=u,l(h))},dispose(){l.dispose(),e.remove(i)}}}function A0(s=.45){let n=3+12*Math.max(0,Math.min(1,s)),i=[],r=Math.log(120/.65)/15;for(let c=0;c<16;c++){let l=120*Math.exp(-c*r),h=2*Math.PI/l,u=Math.sqrt(9.81*h*Math.tanh(h*8)),f=Math.sqrt(9.81*h*Math.exp(-r/2)),d=Math.sqrt(9.81*h*Math.exp(r/2)),m=.0081*9.81*9.81/Math.pow(u,5)*Math.exp(-.74*Math.pow(9.81/(n*u),4));for(let v=0;v<2;v++){let p=.2+(.15+.38*c/15)*(v===0?-1:1)+Math.sin(c*2.399+v)*.12,x=Math.sqrt(Math.max(0,m*(d-f)));i.push({x:Math.cos(p),z:Math.sin(p),k:h,omega:u,amplitude:x,phase:(c*2+v)*2.39996323+Math.sin(c*4.37+v)*2})}}let o=Math.sqrt(i.reduce((c,l)=>c+l.amplitude*l.amplitude/2,0)),a=.17/Math.max(1e-4,o);for(let c of i)c.amplitude*=a;return i}var E0=`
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
`;function T0(s){return A0(s).map((e,t)=>{let n=Math.atan2(e.z,e.x)+.29*Math.sin(87.471*t+1.23),i=e.k*Math.exp(.154*Math.cos(t*57.382+1.23));return{...e,k:i,x:Math.cos(n),z:Math.sin(n),omega:Math.sqrt(9.81*i*Math.tanh(8*i))}})}var co=E0+`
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
`;function Cy(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}function C0(s){let t=Cy(741021),n=new Float32Array(256*256),i=new Float32Array(256*256),r=new Uint8ClampedArray(256*256*4),o=c=>c*c*(3-2*c);for(let c=8;c<=128;c*=2){let l=Float32Array.from({length:c*c},()=>t()-.5);for(let h=0;h<n.length;h++){let u=h%256*c/256,f=(h>>8)*c/256,d=Math.floor(u),m=(d+1)%c,v=Math.floor(f)*c,g=(v+c)%l.length,p=o(u-d),x=o(f-Math.floor(f)),_=(l[v+d]*(1-p)+l[v+m]*p)*(1-x)+(l[g+d]*(1-p)+l[g+m]*p)*x;n[h]+=_*8/c,i[h]+=_*(c<32?.18:.56)}}for(let c=0;c<n.length;c++){let l=c&65280;r[4*c]=128+780*(n[l|c+1&255]-n[l|c-1&255]),r[4*c+1]=128+780*(n[c+256&65535]-n[c-256&65535]),r[4*c+2]=128+225*n[c],r[4*c+3]=128+208*i[c]}let a=new s.DataTexture(new Uint8Array(r.buffer),256,256);return a.wrapS=a.wrapT=s.RepeatWrapping,a.magFilter=s.LinearFilter,a.minFilter=s.LinearMipmapLinearFilter,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}function R0(s){let t=new Float32Array(262144),n=1743;for(let a=4;a<=256;a*=2){let c=Float32Array.from({length:a*a},()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296-.5);for(let l=0;l<512;l++)for(let h=0;h<512;h++){let u=h*a/512,f=l*a/512,d=u|0,m=f|0,v=(d+1)%a,g=(m+1)%a;u-=d,f-=m,u*=u*(3-2*u),f*=f*(3-2*f),t[l*512+h]+=((c[m*a+d]*(1-u)+c[m*a+v]*u)*(1-f)+(c[g*a+d]*(1-u)+c[g*a+v]*u)*f)*(4/a)**.82}}let i=new Uint8ClampedArray(4*512*512),r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<512*512;a++)i[a*4]=128+165*t[a],i[a*4+1]=59+r()*96;for(let a=0;a<6400;a++){let c=r()*512,l=r()*512,h=1.45+r()**3*7.3,u=r()*Math.PI,f=Math.cos(u)/h,d=Math.sin(u)/h,m=1+r()*.97,v=66+r()**1.75*118,g=r()*.29-.14;for(let p=Math.floor(l-1.32*h);p<=l+1.32*h;p++)for(let x=Math.floor(c-1.32*h);x<=c+1.32*h;x++){let _=(x-c)*f+(p-l)*d,y=((p-l)*f-(x-c)*d)*m,M=_*_+y*y+g*_*y*3;if(M>1.55)continue;let w=((p+512)%512*512+(x+512)%512)*4+1;M>1?i[w]*=.56+.8*(M-1):i[w]=v*(1.3-.54*M+.41*(x-c-p+l)/h+.22*r())}}let o=new s.DataTexture(new Uint8Array(i.buffer),512,512,s.RGBAFormat);return o.wrapS=o.wrapT=s.RepeatWrapping,o.minFilter=s.LinearMipmapLinearFilter,o.magFilter=s.LinearFilter,o.generateMipmaps=!0,o.needsUpdate=!0,o}function P0(s){let n=new Float32Array(262144),i=new Float32Array(512*512),r=2111919,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,a=new Uint8ClampedArray(4*512*512);for(let l=0;l<n.length;l++)i[l]=.23+.17*o();for(let[l,h,u]of[[5700,1.2,3.7],[1030,3.7,8.1],[222,8.1,17.7]])for(let f=0;f<l;f++){let d=512*o(),m=512*o(),v=h+(u-h)*o()**2,g=Math.PI*(o()-.5)*.85,p=.47+.49*o(),x=Math.sin(g),_=Math.cos(g),y=.14+.78*o()**1.82,M=v*(.34+.36*o());for(let w=Math.floor(d-v);w<=d+v;w++)for(let S=Math.floor(m-v);S<=m+v;S++){let T=(w-d)/v,b=(S-m)/v,E=_*T+x*b,C=(_*b-x*T)/p,D=1-E*E-C*C*(1+.23*E);if(D<=0)continue;let O=(w&511)+512*(S&511),q=M*Math.sqrt(D);q<=n[O]||(n[O]=q,i[O]=y*(.85+.14*o()+.11*E))}}for(let l=0;l<n.length;l++){let h=4*l,u=l&-512,f=n[u|l-1&511],d=n[u|l+1&511],m=n[l-512&n.length-1],v=n[l+512&n.length-1],g=Math.max(.21,1-.23*Math.max(0,f+d+m+v-4*n[l]));a[h]=128+68*(f-d),a[h+1]=128+68*(m-v),a[h+2]=255*i[l]*g,a[h+3]=22*n[l]}let c=new s.DataTexture(new Uint8Array(a.buffer),512,512);return c.wrapS=c.wrapT=s.RepeatWrapping,c.magFilter=s.LinearFilter,c.minFilter=s.LinearMipmapLinearFilter,c.generateMipmaps=!0,c.needsUpdate=!0,c}var I0=co+`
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
`;function D0(s){let n=2*Math.PI,i=new Float32Array(16384),r=new Float32Array(16384),o=11947379,a=()=>((o=Math.imul(o,1664525)+1013904223)>>>0)/4294967296;for(let p=0;p<128;p++)for(let x=1;x<128/2;x++){let _=p<64?p:p-128,y=Math.hypot(x,_);if(y<3||y>56)continue;let M=Math.atan2(_,x),w=.34+.28*y/56,S=y/7.5,T=Math.sqrt(-Math.log(a()+1e-9)*Math.exp(-1.3/(S*S*S*S)-.5*(M/w)**2))/S**2,b=a()*n,E=p*128+x,C=(128-p)%128*128+128-x;i[E]=i[C]=T*Math.cos(b),r[E]=T*Math.sin(b),r[C]=-r[E]}let c=Float32Array.from({length:128},(p,x)=>Math.sin(n*x/128)),l=Float32Array.from({length:128},(p,x)=>Math.cos(n*x/128));function h(p,x){for(let _=1,y=0;_<128;_++){let M=64;for(;y&M;M>>=1)y^=M;if(y^=M,_<y){let w=p+_*x,S=p+y*x,T=i[w],b=r[w];i[w]=i[S],r[w]=r[S],i[S]=T,r[S]=b}}for(let _=1;_<128;_*=2)for(let y=0;y<128;y+=2*_)for(let M=0;M<_;M++){let w=p+(y+M)*x,S=w+_*x,T=M*128/(2*_),b=i[S]*l[T]-r[S]*c[T],E=r[S]*l[T]+i[S]*c[T];i[S]=i[w]-b,r[S]=r[w]-E,i[w]+=b,r[w]+=E}}for(let p=0;p<128;p++)h(p*128,1),h(p,128);let u=new Uint8Array(16384*4),f=(p,x)=>i[(x&127)*128+(p&127)],d=p=>Math.max(0,Math.min(255,Math.round(128+39*p))),m=0;for(let p=0;p<16384;p++)m+=i[p]*i[p];let v=Math.sqrt(m/16384);for(let p=0;p<128;p++)for(let x=0;x<128;x++){let _=(p*128+x)*4,y=f(x-1,p),M=f(x+1,p),w=f(x,p-1),S=f(x,p+1),T=f(x,p);u[_]=d((M-y)/(.96*v)),u[_+1]=d((S-w)/(.96*v)),u[_+2]=d(T/v),u[_+3]=d((4*T-y-M-w-S)/(.66*v))}let g=new s.DataTexture(u,128,128,s.RGBAFormat);return g.magFilter=s.LinearFilter,g.minFilter=s.LinearMipmapLinearFilter,g.wrapS=g.wrapT=s.RepeatWrapping,g.generateMipmaps=g.needsUpdate=!0,g.anisotropy=4,g}function L0(){let s=v=>Math.max(0,Math.min(1,v)),e=(v,g,p)=>v+(g-v)*p,t=v=>s(v)**2*(3-2*s(v)),n=(v,g,p)=>t((p-v)/(g-v)),{sin:i,cos:r,sqrt:o,hypot:a,exp:c,abs:l}=Math,h=57381,u=()=>(h=Math.imul(1664525,h)+1013904223>>>0)/4294967296,f=new Uint8Array(256*256*4);for(let v=0;v<f.length;v++)f[v]=Math.floor(256*u());function d(v,g){let p=Math.floor(v),x=Math.floor(g),_=(p&255)*4,y=(p+1&255)*4,M=(x&255)*1024,w=(x+1&255)*1024,S=v-p,T=g-x,b=S*S*(3-2*S),E=T*T*(3-2*T);return e(e(f[_+M],f[y+M],b),e(f[_+w],f[y+w],b),E)/127.5-1}function m(v,g){let p=d(v*.009+6,g*.009),x=d(g*.023,v*.023+3),_=d(v*.061,g*.061),y=d(v*.167,g*.167),M=29*p+14*x+6*_+2.5*y,w=v-63,S=g+1e3,T=a(w,S),b=a(.93*w+.21*S+.55*M,S-.27*M)+2.7*i(v*.093+g*.033)+2*_,E=Math.abs(v+32*i(g*.016)+M*.95+8),C=-5+3*p+2*x+2*_+y;C-=8.6*n(200,62,a(v-26,g+248)+M),C+=3.9*n(170,47,a(v,g)+M)-1.98*n(235,60,a(v,g)),C-=36*n(-302,-473,g)*n(-838,-638,g)*n(119,31,E);let D=l(v-23+35*i(.012*g)+M);if(C-=36*n(230,470,D),C+=n(155,32,l(D-174))*(4.4+5.8*p+2.46*x+1.4*_),C+=n(-420,-482,g)*n(-755,-616,g)*n(110,36,l(D-175))*12,C+=26*n(61,18,l(D-152))*n(-393,-441,g)*n(-727,-601,g),C-=n(-603,-790,g)*36,T<590){let ie=n(65,13,l(w-.53*S+.67*M+17))+.82*n(57,2,l(S+.21*w-.43*M-79)),ge=b-173+18*i(.021*v+.013*g)+.49*M,he=.48+.52*i((g-.12*v)*.29+.62*_+.034*M),re=n(71,15,l(ge)),pe=n(49,1,l(b-354+1.33*M+29*i(.022*g))),X=-19+4.9*p+3.1*x+2.46*_+1.18*y;X+=n(122,46,l(ge))*(7.2+2.6*x),X+=re*(11.46+1.63*p+.5*_-2.3*he),X+=pe*(18.8+3.6*p+2.55*_+2.7*he),X-=ie*(9*re+15*pe),X-=n(299,451,b+.38*M)*(25+8*p),X-=n(38,1,l(b-96-.21*M))*7;let K=b+.18*M-5*i(.028*v);X-=n(133,112,K)*(19+8*x),X-=n(109,90,K+2*_+1.6*y)*(63+7*_),X-=n(89,59,K)*41,C=e(C,X,n(590,396,T))}if(C>-28&&C<0){let ie=d(v*.036+2.8*p,g*.027+.23*x),ge=n(.36,.013,l(ie+.15*x)),he=n(-.19,.55,ie+.42*_+.15*y),re=n(.1,2.65,-C)*n(28,15,-C);C+=re*(he*Math.min(-.57*C,5.9)+1.12*_+.51*y-3.2*ge)}let O=l(v-29*i(g*.014)+M*1.8)-308-65*i(.008*g);O-=n(-488,-938,g)*440;let q=n(0,144,O)*n(370,193,O);O>0&&(C=Math.max(C,-12+q*(115+39*p+23*x+12*_+5*y))),g<-1340&&(C+=n(-1340,-1550,g)*Math.max(0,67+75*p+26*x+11*_)),C-=33*n(213,314,g);let B=g+711,J=64*i(B*.0057)+39*i(B*.0127-.26),ae=a((v-J)*1.16,B+.096*v),Y=d(v*.003+.62,g*.0045)*119+1.62*M+46*i(.017*v+.006*g),G=941-ae+Y*n(1055,750,ae),ce=n(0,142,G)*n(0,153,Math.min(989-l(v),g+1718,302-g));return ce<1&&(C=e(-102+7*p+13*x,C,ce)),C>-.43&&T<307?C*.19-.35:C}return{bed:m,n:d,rnd:u,texels:f}}var U0=`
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

`,N0=`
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
`;function F0(s,e,t,n){let i=D0(s),r=matchMedia("(pointer:coarse)").matches?236:344,c=[[148,.62,.148],[93,1.15,.118],[125,-.92,.134],[64,-.51,.089],[78,.39,.092],[57,1.68,.063]].map(([w,S,T],b)=>{let E=2*Math.PI/w;return{k:E,amplitude:T,x:Math.cos(S),z:Math.sin(S),omega:Math.sqrt(9.81*E),phase:4.185*b}}).concat(T0(.45)),l=new s.PerspectiveCamera,h=new s.WebGLRenderTarget(2,2,{generateMipmaps:!0,minFilter:s.LinearMipmapLinearFilter}),u=new s.Vector3,f=new s.Vector3,d={wavelets:i,waveModes:c.map(w=>new s.Vector4(w.x,w.z,w.k,w.amplitude)),wavePhase:c.map(w=>new s.Vector2(w.omega,w.phase)),peakMirror:h.texture,peakVP:new s.Matrix4,peakStrength:0,seafloor:null,shelfVisibility:0,tex:null,contact:null};Object.assign(t,n.atmosphere.uniforms);for(let[w,S]of Object.entries(d))t[w]={value:S};l.layers.enable(2);let m=-100,v=-100,g=new s.Vector3,p=new s.Quaternion;function x(w,S,T,b,E,C){let D=b.position,q=(1-s.MathUtils.smoothstep(D.x,36,40)*(1-s.MathUtils.smoothstep(D.x,61,65))*(1-s.MathUtils.smoothstep(D.z,16,19)))*(1-s.MathUtils.smoothstep(D.y,.42,1.15))*s.MathUtils.smoothstep(D.z,9,14);if(t.peakStrength.value=w?q:0,!w||q<1e-4)return;let B=w.domElement.width<950?512:848;if(h.width===B&&Math.abs(C-v)<.035&&Math.abs(E-m)<.34&&g.distanceToSquared(D)<169e-6&&p.angleTo(b.quaternion)<.075&&Math.abs(l.aspect-b.aspect)<.01)return;m=E,v=C,g.copy(D),p.copy(b.quaternion),h.setSize(B,Math.min(848,Math.ceil(B/b.aspect))),l.position.copy(D),l.position.y=-D.y,b.getWorldDirection(f),f.y*=-1,u.set(0,1,0).applyQuaternion(b.quaternion),u.y*=-1,l.up.copy(u),l.lookAt(f.add(l.position)),l.fov=Math.min(128,b.fov*1.45),l.aspect=b.aspect,l.near=.001,l.far=48,l.updateProjectionMatrix(),l.updateMatrixWorld(!0),d.peakVP.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse);let J=w.getRenderTarget(),ae=T.visible;try{T.visible=!1,w.setRenderTarget(h),w.setClearColor(0,0),w.render(S,l)}finally{w.setRenderTarget(J),T.visible=ae}}let _=e+U0+`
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
`+_+co+N0+`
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
    }`;return{segments:r,seaVertex:y,seaShader:M,prepare:x,dispose(){h.dispose(),i.dispose()}}}var Sf=`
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
`,Af=Sf+`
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
`,z0=`
  uniform sampler2D stoneContours;
  uniform vec3 contourOrigin;
  vec2 contourUV(vec2 x){return (x-contourOrigin.xy)*15.625+.5;}
`,Ry=`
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
`,O0=Sf+z0+Ry+`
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
`,Py=`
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
`,Iy=`
  #define ATLAS_CHANNEL
  uniform sampler2D tile,grit;
  uniform float detailGrid;
  varying vec4 station;
  varying vec2 waveTilt;
  varying float heave;
  vec4 field;
  vec2 course;
`,Dy=`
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
`;function Ly(s){let e=[],t=new Map,n=.4,i=0,r=(a,c)=>Math.floor(a/n)*256+Math.floor(c/n),o=a=>{let c=s[Math.max(0,a-1)],l=s[Math.min(s.length-1,a+1)],h=Math.hypot(l[0]-c[0],l[1]-c[1])||1;return[(c[0]-l[0])/h,(c[1]-l[1])/h]};for(let a=0;a<s.length-1;a++){let[c,l]=s[a],[h,u]=s[a+1],f=h-c,d=u-l,m=Math.hypot(f,d);if(m<1e-6)continue;let v={x:c,y:l,dx:f,dy:d,l:m,chain:i,a:o(a),b:o(a+1)};e.push(v),i+=m;for(let g=Math.floor((Math.min(c,h)-.46)/n);g<=Math.floor((Math.max(c,h)+.46)/n);g++)for(let p=Math.floor((Math.min(l,u)-.46)/n);p<=Math.floor((Math.max(l,u)+.46)/n);p++){let x=g*256+p;t.has(x)||t.set(x,[]),t.get(x).push(v)}}return(a,c,l,h)=>{let u=1/0,f=0,d;for(let x of t.get(r(a,c))||e){let _=a-x.x,y=c-x.y,M=Math.max(0,Math.min(1,(_*x.dx+y*x.dy)/(x.l*x.l))),w=(_-M*x.dx)**2+(y-M*x.dy)**2;w<u&&(d=x,u=w,f=M)}let{a:m,b:v}=d,g=m[0]+f*(v[0]-m[0]),p=m[1]+f*(v[1]-m[1]);l[h]=1e3*(15-d.chain-f*d.l),l[h+1]=1e3*(-p*(a-d.x-f*d.dx)+g*(c-d.y-f*d.dy)),l[h+2]=g,l[h+3]=p}}function Uy(s,e,t,n){let{data:i,width:r,height:o}=t.uniforms.channel.value.image,a=globalThis.matchMedia?.("(pointer:coarse)").matches?12:20,c=new s.InstancedBufferGeometry,l=[],h=[];for(let y=0;y<=a;y++)for(let M=0;M<=a;M++)if(l.push(M/a,0,y/a),M*y){let w=M+y*(a+1);h.push(w-a-2,w-1,w-a-1,w-a-1,w-1,w)}c.setAttribute("position",new s.Float32BufferAttribute(l,3)),c.setIndex(h);let u=new s.InstancedInterleavedBuffer(new Float32Array(2662),22,1);u.setUsage(s.DynamicDrawUsage);for(let[y,M,w]of[["centre",0,4],["stages",4,2],["c0",6,4],["c1",10,4],["c2",14,4],["c3",18,4]])c.setAttribute(y,new s.InterleavedBufferAttribute(u,w,M));let f=new s.ShaderMaterial({uniforms:t.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,defines:{RIFFLES:1}}),d=new s.Mesh(c,f);d.frustumCulled=!1,d.visible=!1,d.renderOrder=1,d.name="克罗萨 · 近岸波面",e.add(d);let m=y=>(i[y+2]*256+i[y+3])*625e-7,v=-1,g=-1,p,x;function _(y){let M=Math.floor(80*(y.x-34)),w=Math.floor(80*y.z);if(d.visible=!1,f.uniforms.detailGrid.value=0,!(M<-5||M>=r+5||w<-5||w>=o+5||y.y>1.8)){if(M!==v||w!==g){v=M,g=w,p=1/0,x=-1/0;let S=0;for(let T=Math.max(w-5,0);T<=Math.min(o-2,w+5);T++)for(let b=Math.max(0,M-5);b<=Math.min(r-2,M+5);b++){let E=4*(b+T*r),C=E+4,D=E+4*r,O=D+4;if(Math.max(i[E],i[C],i[D],i[O])<119)continue;let q=22*S++,B=b/80+34,J=T/80;u.array.set([b+2720,T,m(E),m(O),m(C),m(D)],q),p=Math.min(p,m(E),m(C),m(D),m(O)),x=Math.max(x,m(E),m(C),m(D),m(O)),n(B,J,u.array,q+6),n(B+.0125,J,u.array,q+10),n(B,J+.0125,u.array,q+14),n(B+.0125,J+.0125,u.array,q+18)}c.instanceCount=S,u.needsUpdate=!0}!c.instanceCount||y.y<p-.051||y.y>x+.051||(d.visible=!0,f.uniforms.detailGrid.value=1)}}return{mesh:d,update:_,dispose(){e.remove(d),c.dispose(),f.dispose()}}}function B0(s,e,t,n,i,r){let{data:o,width:a,height:c}=t.channel.value.image,l=new Map,h=128,u=Ly(i.river);for(let y=0;y<c-1;y++)for(let M=0,w=y*a*4;M<a-1;M++,w+=4){if(o[w]<119&&o[w+4]<119&&o[w+a*4]<119&&o[w+a*4+4]<119)continue;let S=(y>>7)*32+(M>>7),T=l.get(S);T||(T={pos:[],basis:[],index:[],ids:new Uint16Array((h+1)*(h+1))},l.set(S,T));let b=y%128*(h+1)+M%128,E=f(T,b,M,y,w),C=f(T,b+1,M+1,y,w+4),D=f(T,b+h+1,M,y+1,w+a*4),O=f(T,b+h+2,M+1,y+1,w+a*4+4);T.index.push(E,D,C,C,D,O)}function f(y,M,w,S,T){if(y.ids[M])return y.ids[M]-1;let b=(o[T+2]*256+o[T+3])*625e-7;return u(34+w/80,S/80,y.basis,y.basis.length),y.pos.push(34+w/80,b,S/80),(y.ids[M]=y.pos.length/3)-1}let d=Ny(s,e,t,n,r),m=C0(s),v=R0(s),g=P0(s),p=new s.ShaderMaterial({uniforms:{...t,...i.atmosphere.uniforms,detailGrid:{value:0},tile:{value:m},grit:{value:v},riverStones:{value:g},basaltSand:t.gravelMap,basaltNormal:t.gravelN},vertexShader:n+Py,fragmentShader:n+qs+i.atmosphere.glsl+Sf+z0+Iy+I0+Oc+Dy}),x=Uy(s,e,p,u),_=[];for(let y of l.values()){let M=new s.BufferGeometry;M.setAttribute("position",new s.Float32BufferAttribute(y.pos,3)),M.setAttribute("basis",new s.Float32BufferAttribute(y.basis,4)),M.setIndex(y.index),M.computeBoundingSphere(),M.boundingSphere.radius+=.012;let w=new s.Mesh(M,p);w.name="克罗萨 · 冰水主槽与浅汊",w.renderOrder=1,w.matrixAutoUpdate=!1,e.add(w),_.push(w)}return l.clear(),{prepare(y,M,w){y.compile(_[0],M,w),y.compile(x.mesh,M,w)},update(y){d.update(y.position),x.update(y.position);for(let M of _){let w=M.geometry.boundingSphere;M.visible=!(t.inlay.value===1&&Math.abs(w.center.x-50)+w.radius<3.91&&Math.abs(w.center.z-13.692)+w.radius<3.57&&y.position.distanceTo(w.center)+w.radius<2.37)}},dispose(){d.dispose(),x.dispose(),p.dispose(),m.dispose(),v.dispose(),g.dispose();for(let y of _)e.remove(y),y.geometry.dispose()}}}function Ny(s,e,t,n,i){let{data:r,width:o,height:a}=t.channel.value.image,c=globalThis.matchMedia?.("(pointer: coarse)").matches,l=c?24:38,h=c?256:512,u=new Uint8Array(h*h*4),f=new s.DataTexture(u,h,h);f.magFilter=f.minFilter=s.LinearFilter,f.needsUpdate=!0;let d=new s.Vector3;t.stoneContours={value:f},t.contourOrigin={value:d};function m(D,O,q,B){let J=Math.abs(q)*1e3;if(J<.074)return;let ae=(D-d.x)*h/.064+h*.5-.5,Y=(O-d.y)*h/.064+h*.5-.5,G=Math.max(.67,J*h/64),ce=Math.cos(38*B),ie=Math.sin(38*B),ge=J*(.304+.36*B),he=1/(.69+.21*Math.sin(41*B)),re=G*1.52;for(let pe=Math.max(0,Math.floor(Y-re));pe<=Math.min(h-1,Y+re);pe++)for(let X=Math.max(0,Math.floor(ae-re));X<=Math.min(h-1,ae+re);X++){let K=X-ae,be=pe-Y,Ne=(K*ce+be*ie)/G,Ue=(be*ce-K*ie)*he/G,He=Ne*Ne+Ue*Ue;if(He>2.29)continue;let We=4*(X+pe*h);u[We]=Math.max(u[We],Math.min(255,212*ge*Math.sqrt(Math.max(0,1-He)))),u[We+1]=Math.max(u[We+1],Math.min(255,342-149*He)),u[We+2]=Math.max(u[We+2],Math.min(255,290-126*He))}}let v=new s.InstancedBufferGeometry,g=new s.IcosahedronGeometry(1,0),p=[],x=[],_=new Map,y=g.attributes.position.array;for(let D=0;D<y.length;D+=3){let O=y[D],q=y[D+1],B=y[D+2],J=O+","+q+","+B;_.has(J)||(_.set(J,p.length/3),p.push(O,q,B)),x.push(_.get(J))}g.dispose();let M=new s.InstancedBufferAttribute(new Float32Array(l*l*8),4);M.setUsage(s.DynamicDrawUsage);let w=new s.InstancedBufferAttribute(new Float32Array(l*l*8),4);w.setUsage(s.DynamicDrawUsage),v.setAttribute("uncut",w),v.setAttribute("position",new s.Float32BufferAttribute(p,3)),v.setIndex(x),v.setAttribute("stone",M);let S=new s.ShaderMaterial({uniforms:t,vertexShader:n+Af+`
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
  `}),T=new s.Mesh(v,S);T.frustumCulled=!1,T.visible=!1,T.name="克罗萨 · 滩洲砾石",e.add(T);let b,E;function C(D,O){let q=Math.round(80*(D-34)),B=Math.round(80*O);return q>=0&&q<o&&B>=0&&B<a?4*(q+o*B):-1}return{update(D){let O=D.x,q=D.z;if(d.z=0,O<34||O>64||q<0||q>18||t.inlay.value===1&&Math.abs(O-50)<4.34&&Math.abs(q-13.692)<3.83){T.visible=!1;return}let B=C(O,q);if(B<0||r[B]<32||Math.abs(D.y-(r[B+2]*256+r[B+3])/16e3)>.043){T.visible=!1;return}let J=Math.floor(O*500),ae=Math.floor(q*500);if(b!==J||E!==ae){b=J,E=ae;let Y=0;u.fill(0),d.set(J*.002,ae*.002,1);for(let G of[!0,!1]){let ce=(G?.086:.019)/l,ie=Math.round(O/ce)-l/2,ge=Math.round(q/ce)-l/2;for(let he=ge;he<ge+l;he++)for(let re=ie;re<ie+l;re++){let pe=Math.imul(re,2146121005)^Math.imul(he,2204935819);pe=Math.imul(pe^pe>>>16,668265261),pe^=pe>>>15;let X=(re+.062+.87*(pe&255)/255)*ce,K=(he+.062+.87*(pe>>>8&255)/255)*ce,be=C(X,K);if(be<0||r[be]<65)continue;let Ne=Math.floor(Math.fround(Math.fround(X)*80)),Ue=Math.floor(Math.fround(Math.fround(K)*80));w.setXYZW(Y,i(Ne,Ue),i(Ne+1,Ue),i(Ne,Ue+1),i(Ne+1,Ue+1));let He=(pe>>>16&255)/255,We=(pe>>>24)/255,L=.67+.21*Math.sin(X*214+K*313)+.17*Math.sin(K*407-X*151),ye=(G?.00164:-235e-6)*(.124+.86*He**3)*L;m(X,K,ye,We),M.setXYZW(Y++,X,K,ye,We)}}f.needsUpdate=!0,v.instanceCount=Y,M.needsUpdate=!0,w.needsUpdate=!0}T.visible=v.instanceCount>0,d.z=T.visible?1:0},dispose(){e.remove(T),v.dispose(),S.dispose(),f.dispose()}}}function k0(s){function e(i){let r=i|0;return()=>(r=Math.imul(1664525,r)+1013904223|0,(r>>>0)/4294967296)}function t(i,r){let o=i<0?new s.OctahedronGeometry(1):new s.IcosahedronGeometry(1,i),a=o.attributes.position,c=[],l=e(r),h=.67+.19*l(),u=.31*(l()-.5),f=x=>Math.sign(x)*Math.pow(Math.abs(x),h);for(let x=0;x<a.count;x++){let _=f(a.getX(x)),y=f(a.getY(x)),M=f(a.getZ(x)),w=Math.abs(Math.sin(7*_-3*y+5*M+r)),S=i>=2?.035*Math.cos(18*_+9*y-15*M+r)-.093*Math.exp(-w*7):0,T=.96+.098*Math.sin(4*_+5*y-2*M+r)+.068*Math.cos(11*_-y+9*M+r)+S,b=Math.min(y,.78-.25*_-.19*M+S),E=Math.max(.19,Math.min(1,.52+b*.83))*(1+S*2.8);c.push(E,E,E),a.setXYZ(x,.79*_*T+u*b,.54*b*T+.22,.62*M*T+.07*_)}o.setAttribute("color",new s.Float32BufferAttribute(c,3)),o.computeVertexNormals();let d=o.attributes.normal,m=new s.Vector3,v=new s.Vector3,g=new Map,p=[];for(let x=0;x<a.count;x++){let _=[a.getX(x),a.getY(x),a.getZ(x)].map(y=>Math.round(y*1e4)).join("/");g.has(_)||g.set(_,new s.Vector3),p.push(g.get(_).add(v.fromBufferAttribute(d,x)))}for(let x of g.values())x.normalize();for(let x=0;x<a.count;x++)v.fromBufferAttribute(a,x),v.y=(v.y-.22)*1.4,m.fromBufferAttribute(d,x).lerp(p[x],.77).lerp(v.normalize(),i>=1?.13:.35).normalize(),d.setXYZ(x,m.x,m.y,m.z);return o}function n(i){if(!i)return null;let r=new DataView(i.buffer,i.byteOffset,i.byteLength);if(r.getUint32(0)!==1263686449)throw Error("Unknown boulder scan format");let o=[],a=4;for(let c=0;c<4;c++){let l=r.getUint32(a,!0),h=r.getUint32(a+4,!0);if(a+=8,l>65535||h>65535||a+8*l+6*h>i.byteLength)throw Error("Truncated scan");let u=new Float32Array(l*3),f=new Float32Array(l*3);for(let v=0;v<l;v++,a+=8){let g=3*v;u[g]=r.getInt16(a,!0)/3e4,u[g+1]=r.getInt16(a+2,!0)/3e4,u[g+2]=r.getInt16(a+4,!0)/3e4;let p=r.getInt16(a+6,!0)/2e4,x=s.MathUtils.smoothstep(u[g+1],-.12,.265),_=p*(.49+.66*x);f[g]=f[g+1]=f[g+2]=_}let d=new Uint16Array(h*3);for(let v=0;v<d.length;v++,a+=2)d[v]=r.getUint16(a,!0);let m=new s.BufferGeometry;m.setIndex(new s.BufferAttribute(d,1)),m.setAttribute("position",new s.BufferAttribute(u,3)),m.setAttribute("color",new s.BufferAttribute(f,3)),m.computeVertexNormals(),m.computeBoundingSphere(),o.push(m)}return o}return{stoneShape:t,readBoulder:n}}var Fy=s=>Math.min(1,Math.max(0,s));function oi(s,e,t){let n=Fy((t-s)/(e-s));return n*n*(3-2*n)}function Ln(s,e,t){return s+(e-s)*t}function V0(s,e,t){let n=t.image.data;function i(h,u,f,d){let m=h*64-.5,v=u*64-.5,g=f*64-.5,p=Math.floor(m),x=Math.floor(v),_=Math.floor(g),y=(p&63)*2,M=(p+1&63)*2,w=(x&63)*128,S=(x+1&63)*128,T=(_&63)*8192+d,b=(_+1&63)*8192+d,E=m-p,C=v-x;return Ln(Ln(Ln(n[T+w+y],n[T+w+M],E),Ln(n[T+S+y],n[T+S+M],E),C),Ln(Ln(n[b+w+y],n[b+w+M],E),Ln(n[b+S+y],n[b+S+M],E),C),g-_)/255-.5}let r=new Map,o=new Map,a=1921*4;function c(h,u){let f=h+8192*u;if(r.has(f))return r.get(f);let d=h/80,m=u/80,v=Math.min(1919.999999,Math.max(0,h*.25+240)),g=Math.min(1199.999999,Math.max(0,u*.25+240)),p=v-(v|0),x=g-(g|0),_=4*((v|0)+(g|0)*1921),y=T=>Ln(Ln(s[_+T],s[_+4+T],p),Ln(s[_+a+T],s[_+a+4+T],p),x),M=y(0)*.256+y(1)*.001-1.024;if(M>0){let T=y(2)/127.5-1,b=y(3)/127.5-1,E=i(d*.047,m*.047,M*.021,0),C=i(d*.047,m*.047,M*.021,1),D=d*.134+.024*E,O=m*.134+.024*C,q=i(D,O,M*.046,0),B=i(D,O,M*.046,1),J=i(d*.294+.013*q,m*.294+.013*B,M*.12,1),ae=(.08*(Math.abs(q)-.16)+.048*B+.029*E+.026*J)*(T*T+b*b);M+=Math.min(.023,Math.max(-.023,ae))*oi(.005,.091,M)*Ln(1,.56,oi(1.65,2.12,M))*oi(.6,1,Math.max(Math.abs(d-50)/5.15,Math.abs(m-13.692)/4.75))}r.size>=16384&&(r.clear(),o.clear()),o.set(f,M);let w=4*(Math.min(2400,Math.max(0,h-2720))+2401*Math.min(1440,Math.max(0,u))),S=e[w]/255;if(S>.25){let T=(e[w+2]*256+e[w+3])/16e3;M=Ln(M,T+67e-5-58e-5*oi(.41,.71,S),oi(.25,.523,S))}return Math.abs(d-35)<.57&&Math.abs(m-17)<.57&&(M-=.0024*(1-oi(.13,.57,Math.hypot(d-35,m-17)))),r.set(f,M),M}function l(h,u,f){let d=h*80,m=u*80,v=Math.floor(d),g=Math.floor(m),p=d-v,x=m-g,_=c(v+1,g),y=c(v,g+1),M=p+x<1,w=M?c(v,g):c(v+1,g+1);if(f){f.x=80*(M?w-_:y-w),f.z=80*(M?w-y:_-w);let S=v-2720,T=4*(S+2401*g);f.stream=S>=0&&S<2400&&g>=0&&g<1440?Math.max(e[T+4],e[T+9604],e[M?T:T+9608])/255:0}return M?w*(1-p-x)+_*p+y*x:w*(p+x-1)+_*(1-x)+y*(1-p)}return l.upland=(h,u)=>(c(h,u),o.get(h+8192*u)),l}function G0(s,e,t,n){let i=`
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
    }`,o=new s.ShaderMaterial({uniforms:t,vertexShader:i,fragmentShader:r}),{stoneShape:a}=k0(s);function c(h,u,f,d,m=-1){let v=a(d,102+m*11),g=new s.InstancedBufferAttribute(new Float32Array(u*u*4),4),p=new s.InstancedBufferAttribute(new Float32Array(u*u*4),4);g.setUsage(s.DynamicDrawUsage),p.setUsage(s.DynamicDrawUsage);let x=new s.InstancedBufferGeometry;function _(C){x.setIndex(C.index),x.setAttribute("position",C.attributes.position),x.setAttribute("color",C.attributes.color)}_(v),x.setAttribute("seed",g),x.setAttribute("ground",p),x.instanceCount=0;let y=new s.Mesh(x,o);y.frustumCulled=!1,y.visible=!1,e.add(y);let M={},w=u*h*.365,S=Math.max(2,Math.floor(u*.152)),T=1/0,b=1/0;function E(C,D){if(D>w*3.5||D<-.002){y.visible=!1;return}let O=Math.round(C.x/(S*h))*S-u/2,q=Math.round(C.z/(S*h))*S-u/2;if(O!==T||q!==b){T=O,b=q;let B=0;for(let J=q;J<q+u;J++)for(let ae=O;ae<O+u;ae++){let Y=Math.imul(ae,1003724343)^Math.imul(J,2772081209)^582497675;Y=Math.imul(Y^Y>>>16,2146121005),Y=Math.imul(Y^Y>>>15,2221713035),Y^=Y>>>16;let G=(ae+.087+.826*(Y&255)/255)*h,ce=(J+.073+.854*(Y>>>8&255)/255)*h,ie=n(G,ce,M);if(ie<-48e-5||M.stream>.25||(G-17.41)**2+(ce-20.934)**2<.085**2)continue;let ge=M.x*M.x+M.z*M.z;if(ge>4.84)continue;let he=(Y>>>16&255)/255,re=(Y>>>24)/256,pe=.5+.25*Math.sin(G*379+ce*129)+.25*Math.sin(G*768-ce*605),X=oi(.003,.034,ie)*(1-oi(.61,1.196,ie+.21*pe))*(1-oi(.105,.56,ge))*(1-oi(.19,.48,M.stream)),K=.5+.24*Math.sin(G*58-ce*91)+.26*Math.sin(G*178+ce*74+3*pe);if(re>(.31+.61*pe)*(1-.79*X)*(f>.003?.2+.86*K:1))continue;let be=f*(.123+.91*he*he);g.setXYZW(B,G,ie,ce,be),p.setXYZW(B,M.x,M.z,he,w*(.6+.4*he)),B++}x.instanceCount=B,g.needsUpdate=p.needsUpdate=!0}y.visible=x.instanceCount>0}return{move:E,scan(C){m>=0&&_(C[m])},dispose(){x.dispose(),v.dispose()}}}let l=[c(.023,44,.0054,1,3),c(.008,52,.00156,1,3),c(.00175,52,405e-6,1),c(36e-5,54,91e-6,0)];return t.placeBasalt={value:h=>{for(let u of l)u.scan(h)}},{update(h,u){for(let f of l)f.move(h,u)},dispose(){for(let h of l)h.dispose();o.dispose()}}}var zy=s=>Math.max(0,Math.min(1,s)),Ef=s=>{let e=zy(s);return e*e*(3-2*e)},Ti=s=>-2.42+.42*Math.sin(s*.73+1.2)+.34*Math.cos(s*.23);function Tf(s){let{sin:e,cos:t,abs:n}=Math;return(i,r)=>{let o=Math.hypot(i,r+10),a=o>25?s(i,r):0;if(o>=63)return a;let c=Math.max(0,n(i)-1.1),l=Math.max(0,c-8),h=Math.min(8,c)+l/(1+.055*l),u=.07*e(r*.94+i)+.036*t(r*2.78-i*1.56)+.019*e(i*4.4+r*3.68)+h*(.27+.09*t(r*.52))+.038*t(9*i+6*r)*e(2.2*r)+Ef(l/12)*(.54*e(i*.41+r*.31)+.72*t(r*.22-i*.18)+.28*e(i*.78+r*.5))-(.78+.2*e(-r*.543))*Math.exp(-(((i-Ti(r))/.81)**2));return u+(a-u)*Ef((o-25)/38)}}function Cf(s){let e=887129,t=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296;for(let n=-20;n<=20;n++)for(let i=-20;i<=20;i++){let r=(i+t())*3.7,o=(n+t())*3.7-10;if(Math.hypot(r,o+10)>67||Math.abs(r)<16&&o>-43&&o<8||Math.abs(r-Ti(o))<1.45||Math.abs(r)<3.3&&o<14&&o>4||t()<.09+.045*Math.sin(r*.52+o*.087))continue;let a=7+13*t(),c=.17+.29*t(),l=t()*1.52-.76,h=Math.hypot(r,o+10)+7*Math.sin(.16*r+.19*o)+6*Math.cos(.32*r-.07*o);Math.sin(r*195.66+o*48.49)<-1+.97*Ef((h-28)/37)||s(r,o,a,c,l)}}function Oy(s){let e=Math.sin,t=Math.cos,n=421633;function i(){return n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296}function r(a){for(let c=0;c<a;c++)i()}r(201*401);for(let a=0;a<260;a++){let c=i()*32-16,l=i()*51-43,h=-2.42+.42*e(l*.73+1.2)+.34*t(l*.23);if(Math.abs(c)<3.22&&l>-19||Math.abs(c-h)<1.4)continue;let u=.14+.41*i(),f=7+12*i(),d=Math.abs(c)<5&&l>-22;s(c,l,f,u),r(2+(d?10:0)+(d?5:3)*(3+10*(d?22:8)))}s(-1.03,-4.15,12,.287),s(1.18,-6.86,12.7,.52);let o=n;n=3424865639;for(let a=0;a<11;a++){let c=1.3+i()*3.4,l=-16-i()*4,h=.079+i()*.13,u=4.2+4.8*i();s(c,l,u,h),r(1127)}n=1486226236;for(let a=0;a<168;a++){let c=i()*40-20,l=i()*24-46,h=.14+i()*.35,u=6+12*i();s(c,l,u,h),r(251)}n=o,Cf(s);for(let a=-35;a<=35;a++)for(let c=-62;c<=62;c++){let l=(c+i())*5.5+3.71*t(.341*a-.526*c),h=(a+i())*5.5-14+3.68*e(.53*c+.351*a);if(Math.hypot(l,h+10)<67)continue;let u=.15*e(.027*l+.018*h)+.11*e(.091*l-.058*h)+.08*t(.039*l+.125*h),f=Math.hypot((l+24*t(.017*h))/306,(h+15*e(l*.036))/142)+u;f+i()*.42>.98||i()<.108+.33*u||s(l,h,(6.1+13.3*i())*(1-.31*f),.14+.25*i())}for(let a=0;a<287;a++){let c=(i()-.5)*3760,l=183-.24*c+118*e(.004*c+1.2)+(i()<.71?-1:1)*(255+610*i()**2),h=21+97*i(),u=5+7*i();for(let f=0;f<h*.96;f++){let d=2.4*f,m=h*Math.sqrt(i()),v=c+m*1.55*e(d),g=l+m*.57*t(d)-m*.49*e(d);Math.hypot(v/167,g/91)<1||i()<.23||s(v,g,u*(.57+.48*i()),.08+.18*i())}}}function By(s){let e=document.createElement("canvas");e.width=e.height=192;let t=e.getContext("2d"),n=327179,i=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function r(a,c,l,h,u){let f=a+h*Math.cos(l),d=c+h*Math.sin(l);if(t.strokeStyle="#533f2f",t.lineWidth=.67+.66*u,t.beginPath(),t.moveTo(a,c),t.lineTo(f,d),t.stroke(),u){r(f,d,l+(i()-.5)*.36,h*.71,u-1);for(let m of[-1,1])r(a+.67*(f-a),c+.67*(d-c),l+m*(.59+i()*.42),h*.69,u-1)}else for(let m=0;m<9;m++){let v=i()*1.6,g=l+(i()-.5)*4.1;t.beginPath(),t.ellipse(a+v*(f-a),c+v*(d-c),6+4*i(),1.6+2.3*i(),g,0,2*Math.PI),t.fillStyle=["#bcb574","#e9e7a2","#99ac6b","#fbf8ba"][Math.floor(4*i())],t.fill()}}for(let a=-1;a<=1;a++)r(96,1,1.57+a*.51,57,3);let o=new s.CanvasTexture(e);return o.flipY=!1,o}function H0(s,e,t,n){let i=[],r=[],o={},c=new Uint8Array(1048576),[l,h,u]=ci.forest,f=Tf((w,S)=>(n(l+w*.001,u+S*.001)-h)*1e3);function d(w,S,T,b){let E=l+w*.001,C=u+S*.001,D=Math.hypot(w,S+10)<=67,O=D?h+f(w,S)*.001:n(E,C,o);if(!D&&(o.stream>.13||o.x**2+o.z**2>.49||O<.059||O>.39))return;let q=Math.sin(w*10+S*4.63)*617.172;q-=Math.floor(q),i.push(E,O,C,T*.001);let B=Math.min(1,Math.max(0,(Math.hypot(w,S)-18)/24)),J=(2.21+B*.84)/T+.082*q+.029*B;r.push(q,b/T,Math.min(.337,J),D?1:0);let ae=1024*.5+w*.225,Y=1024*.5+S*.225,G=.84+T*.054;for(let ce=Math.max(0,Math.floor(Y-G));ce<Math.min(1024,Y+G);ce++)for(let ie=Math.max(0,Math.floor(ae-G));ie<Math.min(1024,ae+G);ie++){let ge=Math.max(0,1-((ie-ae)**2+(ce-Y)**2)/(G*G));c[ie+ce*1024]=Math.min(255,c[ie+ce*1024]+Math.round(ge*254))}}Oy(d);let m=new s.DataTexture(c,1024,1024,s.RedFormat);m.generateMipmaps=!0,m.magFilter=s.LinearFilter,m.minFilter=s.LinearMipmapLinearFilter,m.needsUpdate=!0,t.thicket={value:m};let v=By(s),g=[],p=[],x=[];for(let w=0;w<=2;w++)for(let S=0;S<=5;S++){let T=S*1.256637,b=g.length/3;g.push((1.21-.51*w)*Math.cos(T),.476*w-.048,(1.21-.51*w)*Math.sin(T)),p.push(-1,0),w&&S&&x.push(b-7,b-1,b,b-7,b,b-6)}for(let w=0;w<19;w++){let S=w*2.4,T=g.length/3,b=Math.cos(S),E=Math.sin(S),C=w/19,D=.346+.516*C,O=(1.19-.69*C*C)*(1+.158*Math.cos(w*17.4));for(let q=0;q<=2;q++)for(let B of[-1,1]){let J=q*.5,ae=B*(.21+.49*Math.sin(J*2.46)),Y=O*(J+.04);if(g.push(b*Y-E*ae,D+.234*J+.052*Math.sin(w*13+J*4.4)+(.074+.064*Math.sin(w*15.3))*ae,E*Y+b*ae),p.push(.5+.5*B,J),q&&B===1){let G=T+2*q;x.push(G-2,G,G+1,G-2,G+1,G-1)}}}let _=new s.InstancedBufferGeometry;_.setAttribute("position",new s.Float32BufferAttribute(g,3)),_.setAttribute("uv",new s.Float32BufferAttribute(p,2)),_.setAttribute("site",new s.InstancedBufferAttribute(new Float32Array(i),4)),_.setAttribute("shape",new s.InstancedBufferAttribute(new Float32Array(r),4)),_.setIndex(x),_.instanceCount=i.length/4;let y=new s.ShaderMaterial({side:s.DoubleSide,uniforms:{...t,leaves:{value:v},standOrigin:{value:new s.Vector3(l,h,u)}},vertexShader:`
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
    }`}),M=new s.Mesh(_,y);return M.frustumCulled=!1,e.add(M),{update(w){let S=Math.hypot(w.x-l,w.y-h,w.z-u+.01);M.visible=S<6.25},dispose(){_.dispose(),y.dispose(),v.dispose(),m.dispose()}}}function W0(s,e,t){let{heights:n,cliff:i,moss:r,shade:o,noise:a,river:c}=t,l=1921,h=1201,u=new s.Group;u.name="群峰 · 冰川谷地与陆架",e.add(u);let f=H=>Math.min(1,Math.max(0,H));function d(H,F,oe){let j=new s.DataTexture(H,F,oe,s.RGBAFormat);return j.magFilter=j.minFilter=s.LinearFilter,j.needsUpdate=!0,j}let m=new Uint8Array(l*h*4);for(let H=0,F=0;H<h;H++)for(let oe=0;oe<l;oe++,F++){let j=0,ne=0;for(let me=1;me<=3;me++){let Ie=me===1?.69:me===2?.23:.08;j+=Ie*(n[F-Math.min(oe,me)]-n[F+Math.min(l-oe-1,me)])/(100*me),ne+=Ie*(n[F-l*Math.min(H,me)]-n[F+l*Math.min(h-H-1,me)])/(100*me)}let le=127/Math.sqrt(1+j*j+ne*ne),$=n[F]+1024;m[4*F]=$>>>8,m[4*F+1]=$&255,m[4*F+2]=Math.round(128+le*j),m[4*F+3]=Math.round(128+le*ne)}let v=2401,g=1441,p=new Uint8Array(v*g*4);for(let H=0;H<c.length-1;H++){let[F,oe,j,ne]=c[H],[le,$,me,Ie]=c[H+1],Pe=le-F,Me=$-oe,ke=1/Math.max(1e-9,Pe*Pe+Me*Me),k=Math.max(ne,Ie)*.0027+.06,Se=Math.max(0,Math.floor((Math.min(F,le)-k-34)*80)),Ae=Math.min(v-1,Math.ceil((Math.max(F,le)+k-34)*80)),Oe=Math.max(0,Math.floor((Math.min(oe,$)-k)*80)),Te=Math.min(g-1,Math.ceil((Math.max(oe,$)+k)*80));for(let xe=Oe;xe<=Te;xe++)for(let Xe=Se;Xe<=Ae;Xe++){let Be=Xe/80+34-F,ut=xe/80-oe,st=f((Be*Pe+ut*Me)*ke),qt=Math.sqrt((Be-st*Pe)**2+(ut-st*Me)**2)*1e3/Math.max(23,ne+(Ie-ne)*st),ai=Math.round(255*f(1-qt/2.75)),U=4*(xe*v+Xe);if(ai<=p[U])continue;let se=Math.round((j+(me-j)*st)*16);p[U]=ai,p[U+1]=Be*Me-ut*Pe>0?255:0,p[U+2]=se>>>8,p[U+3]=se&255}}let x=d(m,l,h),_=d(p,v,g),y=V0(m,p,a);function M(){let H=new Float32Array(262144),F=new Uint8Array(H.length*4),oe=17639,j=Float32Array.from({length:65536},()=>(oe=Math.imul(oe,1664525)+1013904223>>>0,oe/4294967296-.5)),ne=(Pe,Me)=>(Pe&511)+(Me&511)*512,le=(Pe,Me)=>j[Pe*181+Me*197&65535],$=(Pe,Me,ke,k)=>{let Se=Pe*ke,Ae=Me*k,Oe=Math.floor(Se),Te=Math.floor(Ae),xe=Se-Oe,Xe=Ae-Te,Be=(Oe+ke)%ke,ut=(Te+k)%k,st=(Be+1)%ke,Ft=(ut+1)%k;return(le(Be,ut)*(1-xe)+le(st,ut)*xe)*(1-Xe)+(le(Be,Ft)*(1-xe)+le(st,Ft)*xe)*Xe};for(let Pe=0;Pe<512;Pe++)for(let Me=0;Me<512;Me++){let ke=Me/512,k=Pe/512,Se=ne(Me,Pe),Ae=$(ke,k,41,24)*.021+$(ke,k,146,125)*.006,Oe=ke+.034*$(ke,k,6,7)+Ae,Te=k+.061*$(ke,k,9,8)+Ae*.6,xe=Math.abs($(Oe,Te,53,17)+.24*$(Oe,Te,91,29));H[Se]=.81*$(Oe,Te,16,52)+.39*$(Oe,Te,47,89)+.29*$(Oe,Te,12,191)+.21*$(Oe,Te,143,273)+.58*$(Oe,Te,68,13)+.28*$(Oe,Te,134,33)+.34*Math.min(1,13*xe)+.11*j[Se&65535]-.26}let me=Pe=>Math.round(255*f(.5+.5*Pe/(.86+Math.abs(Pe))));for(let Pe=0;Pe<512;Pe++)for(let Me=0;Me<512;Me++){let ke=ne(Me,Pe),k=0,Se=0,Ae=0;for(let Oe=1;Oe<=8;Oe*=2){let Te=H[ne(Me-Oe,Pe)],xe=H[ne(Me,Pe-Oe)],Xe=H[ne(Me+Oe,Pe)],Be=H[ne(Me,Pe+Oe)];k+=(Te-Xe)/Oe,Se+=(xe-Be)/Oe,Ae+=(H[ke]-.25*(Te+Xe+xe+Be))/Math.sqrt(Oe)}F[4*ke]=me(k*3.8),F[4*ke+1]=me(Se*3.8),F[4*ke+2]=me(Ae*5.1),F[4*ke+3]=me(H[ke]*3.15+Se)}let Ie=d(F,512,512);return Ie.wrapS=Ie.wrapT=s.RepeatWrapping,Ie.minFilter=s.LinearMipmapLinearFilter,Ie.generateMipmaps=!0,Ie.needsUpdate=!0,Ie}let w=M();for(let H of[i,r])H.wrapS=H.wrapT=s.RepeatWrapping,H.minFilter=s.LinearMipmapLinearFilter,H.generateMipmaps=!0,H.anisotropy=2,H.needsUpdate=!0;let S=Object.fromEntries(Object.entries({inlay:0,catchment:o,coverReady:0,cliffN:w,heathN:w,gravelN:w,gravelMap:r,rockScan:i,turfScan:r,scanBlend:0,dem:x,channel:_,shade:o,cliff:i,moss:r,veins:w,noise:a,reflected:null,reflection:0,apron:new s.Vector3,mirrorVP:new s.Matrix4,t:0,dusk:0,L:t.atmosphere.sun}).map(([H,F])=>[H,{value:F}])),T=[];function b(H,F){return new Promise(oe=>T.push(j=>{if(B){H.dispose(),oe();return}j.initTexture(H),F(H),oe()}))}async function E(H){if(!globalThis.createImageBitmap)return H;try{let F=await createImageBitmap(H.image,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"});H.image=F,H.flipY=!1,H.needsUpdate=!0}catch{}return H}let C=[],D=t.files?.iceAssets,O=!1,q=1/0,B=!1,J=1/0,ae=null;t.files?.coverField&&new s.TextureLoader().loadAsync(t.files.coverField).then(H=>{if(B){H.dispose();return}return E(H).then(F=>b(F,oe=>{ae=oe,S.catchment.value=oe,J=performance.now()}))}).catch(()=>{});function Y(){if(O=!0,!D||globalThis.navigator?.connection?.saveData)return;let H=new s.TextureLoader,F={rockScan:"cliff",turfScan:"moss",gravelMap:"grit",cliffN:"cliffNormal",heathN:"mossNormal",gravelN:"gritNormal"};Promise.all(Object.entries(F).map(async([oe,j])=>{let ne=D[j+".webp"];if(!ne)throw Error("missing map "+j);let le=await H.loadAsync(ne);if(B){le.dispose();return}le.wrapS=le.wrapT=s.RepeatWrapping,le.anisotropy=4,le.minFilter=s.LinearMipmapLinearFilter,le.needsUpdate=!0,await b(await E(le),$=>{C.push($),S[oe].value=$})})).then(()=>{q=performance.now()}).catch(()=>{})}let G=`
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
  `,ce=G+Af+`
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
    }`,ie=G+qs+co+t.atmosphere.glsl+Oc+`
    float offsetAt(vec2 x){vec2 v=riverAt(x).rg;return (1.-v.r)*(2.*v.g-1.);}
    varying float blocked;
    uniform sampler2D rockScan,turfScan,cliffN,heathN,gravelMap,gravelN;
    uniform sampler2D thicket,habitat;
    uniform float scanBlend;
    ${_0}
    ${O0}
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
    }`,ge=F0(s,G,S,t),{seaVertex:he,seaShader:re}=ge,pe=B0(s,u,S,G,t,y.upland),X=S0(s,u,S,y),K=b0(s,u,S,y),be=G0(s,u,S,y),Ne=H0(s,u,S,y,t.atmosphere),Ue=new s.ShaderMaterial({uniforms:S,vertexShader:ce,fragmentShader:ie}),He=new s.ShaderMaterial({uniforms:S,vertexShader:he,fragmentShader:re}),We=2.4,L=[],ye=new Map,_e=new Map,ee=[96,48,24,12,6,192],te=ee.map(H=>{let F=new s.PlaneGeometry(We,We,H,H);return F.rotateX(-Math.PI/2),F.boundingSphere=new s.Sphere(new s.Vector3(0,2,0),3.45),F});function de(H){let F=H.level,oe=ee[F],j=H.address,ne=Se=>Math.max(1,oe/ee[ye.get(j+Se)?.level??F]),le=ne(-1),$=ne(1),me=ne(-64),Ie=ne(64);if(le+$+me+Ie===4)return te[F];let Pe=(((oe*32+le)*32+$)*32+me)*32+Ie;if(_e.has(Pe))return _e.get(Pe);let Me=te[F],ke=new s.BufferGeometry;ke.setAttribute("position",Me.attributes.position),ke.boundingSphere=Me.boundingSphere;let k=Me.index.clone();for(let Se=0;Se<k.count;Se++){let Ae=k.array[Se],Oe=Math.floor(Ae/(oe+1)),Te=Ae-Oe*(oe+1);Oe?Oe===oe?k.array[Se]=Oe*(oe+1)+Math.round(Te/Ie)*Ie:Te?Te===oe&&(k.array[Se]=Math.round(Oe/$)*$*(oe+1)+oe):k.array[Se]=Math.round(Oe/le)*le*(oe+1):k.array[Se]=Math.round(Te/me)*me}return ke.setIndex(k),_e.set(Pe,ke),ke}for(let H=-7;H<25;H++)for(let F=-7;F<47;F++){let oe=(F+.5)*We-12,j=(H+.5)*We-12;if(H>11&&F>=0&&F<40){let le=-1;for(let $=48*H;$<=48*(H+1)&&le<=0;$++)for(let me=48*F;me<=48*(F+1);me++)le=Math.max(le,n[$*l+me]);if(le<=0)continue}let ne=new s.Mesh(te[4],Ue);ne.position.set(oe,0,j),ne.updateMatrix(),ne.matrixAutoUpdate=!1,ne.address=F+64*H,ye.set(ne.address,ne),L.push(ne),u.add(ne)}let ue=new s.PlaneGeometry(2,2,ge.segments,ge.segments);ue.rotateX(-Math.PI*.5);let fe=new s.Mesh(ue,He);fe.frustumCulled=!1,fe.renderOrder=1,u.add(fe);let Re=null,De,I,A=!1;function z(){let H=new Map,F=new s.Object3D,oe=97311,j=()=>(oe=Math.imul(oe,1664525)+1013904223>>>0)/4294967296;for(let ne=480;ne<861;ne++)for(let le=340;le<1010;le++){let $=ne*l+le,me=n[$];for(let Ie=0;Ie<2;Ie++){let Pe=n[$+(Ie?l:1)];if(Pe>0==me>0||me===Pe)continue;let Me=me/(me-Pe),ke=(le+(Ie?0:Me))*.05-12,k=(ne+(Ie?Me:0))*.05-12;if(j()<.51+.17*Math.sin(ke*8+k*4)||Math.hypot(ke-17.41,k-20.934)<.085)continue;let Se=Math.floor(ke/We)+64*Math.floor(k/We);H.has(Se)||H.set(Se,[]);let Ae=H.get(Se),Oe=.0022+.013*j()**2,Te=3+Math.floor(j()*5);for(let xe=0;xe<Te;xe++){let Xe=xe?Oe*(.13+.54*j()**2):Oe,Be=xe?(j()-.5)*.043:0,ut=xe?(j()-.5)*.041:0;F.position.set(ke+Be,-Xe*(.18+.27*j()),k+ut),F.scale.set(Xe*(.84+.72*j()),Xe*(.76+.68*j()),Xe*(.67+.32*j())),F.rotation.set(.41*(j()-.5),j()*6.28,.73*(j()-.5)),F.updateMatrix(),Ae.push(F.matrix.clone())}}}De=new s.IcosahedronGeometry(1,1),I=new s.ShaderMaterial({uniforms:S,vertexShader:G+`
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
      }`}),Re=[];for(let ne of H.values()){let le=new s.InstancedMesh(De,I,ne.length);ne.forEach(($,me)=>le.setMatrixAt(me,$)),le.computeBoundingSphere(),u.add(le),Re.push(le)}}let Z;return{coast:S,surface:y,prepare(H,F){Z=H.getRenderTarget(),H.compile(L[0],F,e),H.compile(fe,F,e)},update(H,F,oe=0,j=9,ne){S.t.value=H,S.dusk.value=oe;let le=F.position,$=le.y-y(le.x,le.z),me=S.inlay.value===1&&Math.abs(le.x-50)<3.97&&Math.abs(le.z-13.692)<3.62;if(be.update(le,me?10:$),X.update(F,H),K.update(F,H),Ne.update(le),!A&&ne&&le.z<29&&le.x>25){let Ie=ne.getRenderTarget();ne.setRenderTarget(Z);try{pe.prepare(ne,F,e),A=!0}finally{ne.setRenderTarget(Ie)}}if(pe.update(F),S.coverReady.value=f((performance.now()-J)*.001),T.length&&ne&&T.shift()(ne),!O&&le.z<33&&(le.z>2.7&&le.y<3.9||$<.29)&&Y(),S.scanBlend.value=f((performance.now()-q)*.0011),!Re&&le.y<1.2&&le.z>9&&le.x<44&&Math.hypot(le.x-24,le.z-35.5)>1.78&&(z(),ne&&Re.length)){let Ie=ne.getRenderTarget();try{ne.setRenderTarget(Z),ne.compile(Re[0],F,e)}finally{ne.setRenderTarget(Ie)}}if(Re)for(let Ie of Re)Ie.visible=Ie.boundingSphere.distanceToPoint(le)<4.2;for(let Ie of L){let Pe=Math.max(0,Math.abs(le.x-Ie.position.x)-We*.5),Me=Math.max(0,Math.abs(le.z-Ie.position.z)-We*.5),ke=Math.sqrt(Pe*Pe+Me*Me);Ie.visible=ke<66;let k=Math.abs(Ie.position.z)<11.4?17.1:6.4;Ie.level=ke<1.14&&(le.y<1.8||$<.32)?5:ke<3.8?0:ke<2*k?1:ke<4*k?2:ke<8*k?3:4}for(let Ie of L)Ie.visible&&(Ie.geometry=de(Ie));ge.prepare(ne,e,fe,F,H,j)},dispose(){B=!0;for(let H of C)H.dispose();if(Re){for(let H of Re)H.dispose();De.dispose(),I.dispose()}ge.dispose(),pe.dispose(),X.dispose(),K.dispose(),ae?.dispose(),be.dispose(),Ne.dispose(),e.remove(u);for(let H of[..._e.values(),...te,ue,Ue,He,x,_,w])H.dispose()}}}function q0(s,e,t,n,i){let r=new s.Vector3(17.41,.00425,20.934),o=r.clone().add(new s.Vector3(0,.0042,0)),a=null,c=null,l=!1,h=!1;async function u(){return c||(l=!1,c=Promise.all([import(n.files.refuge),n.get("surfaces")]).then(([d,m])=>d.default(s)(e,t,r,m,i,n.files.originals)).then(d=>{a=d}).catch(d=>{throw c=null,l=!0,d})),c}function f(d,m,v,g){let p=m.position.distanceTo(o);p<8.5&&!c&&!l&&u().catch(x=>console.warn("01B",x)),h=a&&p<6.15,i.reflection.value=0,h&&a.prepare(m,d,v,g)}return{center:o,prepare:u,update:f,get active(){return h},draw(d,m,v,g){h&&a(d,m,v,g)}}}var X0=`uniform sampler2D reliefLight, history;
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
`;function Y0(s,e,t,n,i,r){let o=new s.WebGLRenderTarget(4,4,{depthTexture:new s.DepthTexture(4,4,s.UnsignedIntType)}),a={...r.uniforms},c=new s.WebGLRenderTarget(4,4,{depthBuffer:!1}),l=c.clone(),h=-5,u=0,f=new s.PlaneGeometry(2,2),d=new s.OrthographicCamera(-1,1,1,-1,0,1),m={eye:n.position,tm:0,orient:n.matrixWorld,lens:new s.Vector2,nearFar:new s.Vector2,sun:r.sun,volume:i,picture:o.texture,depthTex:o.depthTexture,mist:c.texture,oldView:new s.Matrix4,pixel:new s.Vector2,history:l.texture,phase:0,delta:0,level:1,dusk:0,noon:0};for(let S in m)a[S]={value:m[S]};let v=S=>new s.Mesh(f,new s.ShaderMaterial({depthTest:!1,depthWrite:!1,uniforms:a,vertexShader:"varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 `+S})),g=v(X0),p=v(`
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
 }`),x=new s.Vector2,_=new s.Vector3,y=new s.Quaternion,M=-24;return w.prepare=S=>{let T=e.getRenderTarget();try{e.setRenderTarget(null),e.compile(p,d),e.setRenderTarget(o),S.prepare(e,n),e.compile(g,d)}finally{e.setRenderTarget(T)}},w;function w(S,T,b,E,C){let D=(b-6)*Math.PI/12;a.noon.value=Math.max(0,Math.sin(D))**2,e.getDrawingBufferSize(x);let O=x.x,q=x.y,B=E?.active&&n.position.distanceTo(E.center)<.18?Math.min(4,e.capabilities.maxSamples):0;if(B!==o.samples&&(o.dispose(),o.samples=B),O!==o.width||q!==o.height){o.setSize(O,q);let he=Math.min(.78,Math.sqrt(612e3/(O*q)));c.setSize(Math.ceil(O*he),Math.ceil(q*he)),l.setSize(c.width,c.height),a.pixel.value.set(1/c.width,1/c.height),h=-5}let J=S-h;h=S,n.updateProjectionMatrix(),n.updateMatrixWorld();let ae=Math.tan(n.fov*Math.PI/360);a.lens.value.set(n.aspect*ae,ae),a.nearFar.value.set(n.near,n.far);let Y=_.distanceToSquared(n.position)>.08||Math.abs(y.dot(n.quaternion))<.99||Math.abs(b-M)>.12;_.copy(n.position),y.copy(n.quaternion),M=b,a.dusk.value=T,a.tm.value=S,a.delta.value=Y?0:J,a.phase.value=++u*.618033989%1,a.history.value=l.texture,a.level.value=O<960?1.7:1.22,e.setRenderTarget(o),e.setClearColor(0,0),e.render(t,n),E?.draw(n,S,T,b),C&&C(n),e.setRenderTarget(c);let G=n.matrixWorld.elements,ce=n.aspect*ae,ie=-G[9]+Math.abs(G[1])*ce+Math.abs(G[5])*ae,ge=-G[10]-Math.abs(G[2])*ce-Math.abs(G[6])*ae;return n.position.y<1.383&&ie<=0||n.position.z>=28&&ge>=0?e.clear():e.render(g,d),a.mist.value=c.texture,a.oldView.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),e.setRenderTarget(null),e.render(p,d),[c,l]=[l,c],o.depthTexture}}var Ci=(s,e,t)=>Math.min(t,Math.max(e,s));function Z0(s,e,t){let n=(...G)=>new s.Vector3(...G),i=new s.Scene,r=new s.PerspectiveCamera(52,1,.003,135),o=(G,ce)=>{let ie=Ci((G+12)*20,0,1919.999),ge=Ci((ce+12)*20,0,1199.999),he=ie|0,re=ge|0,pe=he+re*1921,X=ie-he,K=ge-re,be=t.heights;return .001*((be[pe]*(1-X)+be[pe+1]*X)*(1-K)+(be[pe+1921]*(1-X)+be[pe+1922]*X)*K)},a=W0(s,i,{...t,river:Pi.river}),c=q0(s,e,i,t,a.coast),l=c.center,h=Y0(s,e,i,r,t.noise,t.atmosphere),u=[[-5.9,4.63,.1],[2.3,4.02,-.16],[9,4.55,.85],[15,3.94,-.63],[22.5,4.92,.2],[27.9,4.29,-.53],[34,4.64,.35],[40.95,4.1,-.63],[47.2,4.85,.15],[54.3,4.05,-.84],[59,4.58,.2],[61.6,3.72,2.4],[61.7,2.72,4.83],[60.81,1.87,7.8],[60.1,1.39,9.73],[58.9,1.05,11.23],[56,.763,13.57],[53.5,.56,13.8],[51.9,.44,13.93],[50,.345,13.72],[48.6,.32,14.15],[46.9,.356,14.23],[44.6,.411,13.18],[43,.54,12.66],[41.1,.523,12.9],[39.5,.392,14.22],[37.7,.331,14.89],[35,.251,17],...Pi.fjord.slice(1).map(([G,ce],ie)=>[G,[.19,.132,.152,.115,.124,.134,.128,.087,.047,.03,.022,.012][ie],ce])],f=x0(s,i,y0,t.atmosphere);h.prepare(a);function d(G){let ie=new s.CatmullRomCurve3(G.map(ge=>n(...ge)),!1,"catmullrom",.39).getPoints(40*(G.length-1));for(let ge=0;ge<ie.length;ge++){let he=ie[ge],re=o(he.x,he.z);for(let pe of[-.075,.075])re=Math.max(re,o(he.x+pe,he.z),o(he.x,he.z+pe));he.y=Math.max(he.y,re+(re>0?.076:.009))}for(let ge of[1,-1])for(let he=ge>0?1:ie.length-2;he>=0&&he<ie.length;he+=ge){let re=ie[he],pe=ie[he-ge];re.y=Math.max(re.y,pe.y-.42*Math.hypot(re.x-pe.x,re.z-pe.z))}for(let ge=0;ge<14;ge++)for(let he=1;he<ie.length-1;he++)ie[he].y=Math.max(ie[he].y,.25*ie[he-1].y+.5*ie[he].y+.25*ie[he+1].y);return ge=>{let he=Ci(ge*40,0,ie.length-1.00001);return ie[he|0].clone().lerp(ie[(he|0)+1],he%1)}}let m={flight:d(u)},v=u.length-1,g=.118,p=new s.CatmullRomCurve3([n(-10.7,4.087,12.18),n(-10.1,4.068,11.59),n(-8.9,4.06,10.34),n(-7.17,4.09,8.53),n(-5.22,4.14,6.21),n(-3.59,4.43,3.64),n(-2.13,4.81,1.26),n(-.22,4.67,.02),n(2.3,4.02,-.16),n(5.07,4.03,.03)],!1,"catmullrom",.46),x=G=>g+(G-1)*(1-g)/(v-1),_="flight",y=!1,M="",w=!1,S=(G,ce,ie)=>l.clone().add(n(.001*G,.001*(ce-4.2),.001*ie)),T=[];for(let G=0;G<=64;G++){let ce=G/64,ie=ce*ce*(3-2*ce),ge=Math.PI*(.5+1.5*ce);T.push([16.263-2.65+2.65*Math.sin(ge)+.825*(1-ie)+1.439*ie,1.66+5.579*ce,7.778+3.889*ie-2.65*Math.cos(ge)])}let b=new s.CatmullRomCurve3([[20.48,1.65,7.9],[18.55,1.65,7.78],...T,[15.86,7.24,10.12],[15.7,7.24,8.04],[14.76,7.24,6.41],[11.7,7.24,5.65],[6.69,7.24,5.5],[2.87,7.24,5.52],[.9,7.24,5],[.04,7.24,3.74],[0,7.24,2.45],[0,7.24,.42],[-.18,7.24,-.85]].map(G=>S(...G)));b.arcLengthDivisions=960;let E=new s.CatmullRomCurve3([[.11,2.32,22],[.08,2.09,17],[0,1.84,11],[0,1.82,8],[0,2.12,6.4],[0,2.38,2.14]].map(G=>S(...G))),C=(G,ce)=>Math.max(G,Math.min(116,Math.atan(Math.tan(ce*Math.PI/360)/r.aspect)*360/Math.PI));function D(G){let ce=G*(2-G);if(w){let ie=G<.85?G*.98:.833+.147*((G-.85)/.15-.5*((G-.85)/.15)**2);r.position.copy(b.getPointAt(ie));let ge=b.getPointAt(Math.min(1,ie+.068));ge.y=r.position.y+(ge.y-r.position.y)*.42-36e-5;let he=s.MathUtils.smoothstep(ie,.79,.913);ge.lerp(S(.58,6.82,-4.64),he),r.lookAt(ge),r.fov=C(69,87),M=ie<.49?"01B · 西南旋梯":ie<.79?"01B · 二层露台":"01B · 海景会客厅"}else if(y){let ie=G+G*G-G*G*G;r.position.copy(E.getPointAt(ie)),r.lookAt(S(0,2.4+.72*ie,-7.28)),r.fov=C(60-14*ie,60+14*ie),M="01B · 讲席"}else{let ie=1.707-1.16*G;r.position.copy(S((56-15*G)*Math.sin(ie),10.6-6.23*ce,(56-15*G)*Math.cos(ie))),r.lookAt(S(0,3.95,3+4*ce)),r.fov=C(45+5*G,76),M="数学庇护所 · 报告厅"}}function O(G){return _=G,y=w=!1,0}function q(G,ce){let ie=Ci((10.5-G)/2,0,1),ge=ie*ie*(3-2*ie),he=Ci(Math.floor(G),0,10),re=.5-.5*Math.cos((G-he)*Math.PI),pe=Pi.summits[he][1]*(1-re)+Pi.summits[he+1][1]*re;return ce.z+=(pe*.49-ce.z)*ge,ce.y+=(3.1-ce.y)*ge,ce}function B(G,ce){if(r.aspect=ce,r.fov=r.aspect<1?67:52,_==="blue"){let re=-1.08+G*2.38,X=.49*(1-G*G*(3-2*G))+.026;r.position.set(24+Math.sin(re)*X,.54-.29*Math.sin(G*Math.PI)+.028*G,35.5+Math.cos(re)*X),r.lookAt(24,0,35.5),M="蓝洞 · 外海";return}if(_==="hall"){D(G);return}if(/^p\d/.test(_)){let re=+_.slice(1),[pe,X,K]=Pi.summits[re],be=G*1.34-1.1;r.position.set(pe+5.25*Math.sin(be),K*.001+.6-.69*G,X+Math.sign(-X)*5.25*Math.cos(be)),r.lookAt(pe,K*.001-.74,X),M=window.RINGS[re].name;return}let ie=m.flight;r.fov=r.aspect<1?67:47+5*Ci(G/g,0,1);let ge=Math.max(0,1+(G-g)*(v-1)/(1-g));if(G<g){let re=G/g;r.position.copy(p.getPoint(re*8/9));let pe=Ci((re-.595)/.405,0,1),X=pe*pe*(3-2*pe),K=n(0,3.753-.42*re,2.36),be=q(ge,m.flight(ge+1.12));r.lookAt(K.lerp(be,X)),r.rotateZ(X*.029*Math.sin(ge*1.65)),M="十二峰 · "+window.RINGS[re<.96?0:1].name;return}r.position.copy(ie(ge));let he=ie(ge+1.12);q(ge,he),r.lookAt(he),r.rotateZ(.029*Math.sin(ge*1.65)),M="十二峰"}function J(G,ce,ie){return _=ie,B(ce,G.aspect),G.position.copy(r.position),G.quaternion.copy(r.quaternion),G.fov=r.fov,M}function ae(G){return Math.max(a.surface(G.x,G.z),f.floor(G),0)}function Y(G,ce,ie,ge){r.position.copy(ce.position),r.quaternion.copy(ce.quaternion),r.aspect=ce.aspect,r.fov=ce.fov;let he=r.position.distanceTo(l)<.35;r.near=he?9e-5:Ci((r.position.y-ae(r.position))*.032,9e-5,.004),ge&&(r.near=Math.min(r.near,ge.near)),r.far=he?46:135,t.atmosphere.place(r.position),f.update(G,r,e);let re=ie.hour,pe=Ci((.12-Math.sin((re-6)*Math.PI/12))/.36,0,1);a.update(G,r,pe,re,e),c.update(G,r,pe,re);let X=h(G,pe,re,c,ge);f.draw(e,r,X)}return{scene:i,coast:a.coast,prepareHall:c.prepare,draw:Y,select:O,cam:r,ground:o,surface:ae,survey:J,center:l,ascent:f.sample,overflight:G=>x(9.55)*G,get inside(){return y},get upper(){return w},toggle(G=!1){G?(w=!w,y=!1):(y=!y,w=!1)}}}function Rf(s){let e=performance.now()+4;async function t(){performance.now()<e||(await new Promise(r=>requestAnimationFrame(r)),e=performance.now()+4)}async function n(r){let o=r.attributes.position.array,a=r.index.array,c=new Float32Array(o.length);for(let u=0;u<a.length;u+=3){(u&32767)===0&&await t();let f=a[u]*3,d=a[u+1]*3,m=a[u+2]*3,v=o[d]-o[f],g=o[d+1]-o[f+1],p=o[d+2]-o[f+2],x=o[m]-o[f],_=o[m+1]-o[f+1],y=o[m+2]-o[f+2],M=g*y-p*_,w=p*x-v*y,S=v*_-g*x;c[f]+=M,c[f+1]+=w,c[f+2]+=S,c[d]+=M,c[d+1]+=w,c[d+2]+=S,c[m]+=M,c[m+1]+=w,c[m+2]+=S}let l=new s.Box3,h=new s.Vector3;for(let u=0;u<c.length;u+=3){(u&32767)===0&&await t();let f=c[u],d=c[u+1],m=c[u+2],v=1/(Math.sqrt(f*f+d*d+m*m)||1);c[u]=f*v,c[u+1]=d*v,c[u+2]=m*v,l.expandByPoint(h.fromArray(o,u))}r.setAttribute("normal",new s.BufferAttribute(c,3)),r.boundingBox=l,r.boundingSphere=l.getBoundingSphere(new s.Sphere)}async function i(r,o,a,c){await t();let l=new s.WebGLRenderTarget(4,4);function h(f){let d=r.getRenderTarget();try{return r.setRenderTarget(l),f()}finally{r.setRenderTarget(d)}}let u=h(()=>r.compileAsync?.(o,a));try{for(let d of c)await t(),r.initTexture?.(d);await u;let f=[];o.traverse(d=>{d.geometry&&d.material&&f.push(d)});for(let d of f){await t();let m=d.frustumCulled,v=d.geometry,{start:g,count:p}=v.drawRange;try{d.frustumCulled=!1,v.setDrawRange(0,3),h(()=>r.render(d,a))}finally{d.frustumCulled=m,v.setDrawRange(g,p)}}}finally{l.dispose()}}return{pause:t,normals:n,prepare:i}}async function K0(s,e,t,n){let{pause:i,normals:r,prepare:o}=Rf(s),a=matchMedia("(pointer:coarse)").matches,c=new s.Scene,l=new s.PerspectiveCamera(53,2,.018,580),h=new s.Vector2,u=(...U)=>new s.Vector3(...U),f=Math.PI,d=2*f,m=Math.sin,v=Math.cos,g=421633,p=()=>(g=Math.imul(1664525,g)+1013904223>>>0)/4294967296,x=(U,se)=>U+(se-U)*p(),_=U=>U*U,y=U=>Math.min(1,Math.max(0,U)),M=(U,se,ve)=>U+ve*(se-U),w=U=>_(y(U))*(3-2*y(U)),[S,T,b]=ci.forest,E=u(),C=Tf((U,se)=>1e3*(n(E.set(S+U*.001,T,b+se*.001))-T)),D=U=>{let se=Ti(U),ve=Math.min(C(se-1.47,U),C(se+1.47,U))-.045,Ee=-.145-.0035*(U+10);return Math.min(ve,M(Ee,ve,w((Math.abs(U+10)-24)/36)))},O=[],q=[],B=[];function J(U,se){let ve=C(U,se);if(Math.abs(U-Ti(se))<1.48&&se>=-72.95&&se<=54.84&&(ve=Math.max(ve,D(se)+.015)),Math.abs(U-Ti(se))<1.9)for(let Ee of q){let Ce=U-Ee.x,Le=se-Ee.z;if(Math.abs(Ce)>.4||Math.abs(Le)>.49)continue;let Ge=1-(Ce*Ce+.6*Le*Le)*Ee.k;Ge>0&&(ve=Math.max(ve,Ee.y+Ee.h*Math.sqrt(Ge)))}return ve}function ae(U){for(let se of O){let ve=U.y-se.y;if(ve<0||ve>se.h+.04||Math.abs(U.x-se.x)>2.35||Math.abs(U.z-se.z)>1.7)continue;let Ee=ve/se.h,Ce=U.x-se.x-se.lean*Ee*Ee-.16*m(Ee*5)*Ee,Le=U.z-se.z-.32*v(se.z+Ee*8)*Ee,Ge=se.r*(1.25-.77*Ee+.82*Math.max(0,1-ve/.6))+.15,Ye=Ce*Ce+Le*Le;if(Ye>=Ge*Ge)continue;let nt=Ge/Math.max(1e-7,Math.sqrt(Ye))-1;U.x+=Ye>1e-14?Ce*nt:Ge,U.z+=Le*nt}}let Y=(U,se,ve=0)=>u(U,C(U,se)+ve,se),G=u(0,1,0),ce=["stem","bud","branch","bark","grove","seed"].map(U=>({id:U,x:0,y:0,visible:!1})),ie=[],ge=[[0,.202],[.014,.221],[.242,.424],[.435,.598],[.626,.824],[.838,1.02]],he={...t.uniforms,tm:{value:0},px:{value:750},sprout:{value:1},rise:{value:1},baseY:{value:new s.Vector2(C(.51,1.16),C(.43,-15.35))}};he.solar={value:t.sun},he.lunar={value:t.moon},he.day={value:1},he.gold={value:0},he.flight={value:0};let re=[[202,1160],[a?143:201,a?508:653],[a?390:551,a?1080:1570],[41,145],[35,197],[1,4],[a?330:540,a?869:1438],[45,205],[3,12]].map(([U,se],ve)=>({count:0,indices:0,pos:new Float32Array(3e3*U),rgb:new Float32Array(3e3*U),uv:new Float32Array(2e3*U),ix:new Uint32Array(1e3*se),grow:ve===3||ve===5?new Float32Array(1e3*U):null}));function pe(U){let se=new U.constructor(Math.ceil(U.length*1.5));return se.set(U),se}let X=0,K=(U,se=1)=>[(U>>16)*se/255,(U>>8&255)*se/255,(U&255)*se/255],be=(U,se)=>[U[0]*se,U[1]*se,U[2]*se];function Ne(U,se,ve,Ee=0,Ce=0){let Le=U.count++,Ge=3*Le;return Ge+2>=U.pos.length&&(U.pos=pe(U.pos),U.rgb=pe(U.rgb),U.uv=pe(U.uv),U.grow&&(U.grow=pe(U.grow))),U.pos[Ge]=se.x,U.pos[Ge+1]=se.y,U.pos[Ge+2]=se.z,U.rgb[Ge]=ve[0],U.rgb[Ge+1]=ve[1],U.rgb[Ge+2]=ve[2],U.uv[Le*2]=Ee,U.uv[Le*2+1]=Ce,U.grow&&(U.grow[Le]=X),Le}function Ue(U,se,ve,Ee,Ce){let Le=U.indices;U.indices+=6,U.indices>U.ix.length&&(U.ix=pe(U.ix));let Ge=U.ix;Ge[Le]=se,Ge[Le+1]=ve,Ge[Le+2]=Ee,Ge[Le+3]=se,Ge[Le+4]=Ee,Ge[Le+5]=Ce}function He(U,se,ve=8544834,Ee=12,Ce=1){let Le=re[Ce],Ge=K(ve),Ye=x(0,15),nt=u(),Qe=u(1,0,0),Je=u(),je=0,ct;for(let mt=0;mt<U.length;mt++){let lt=U[mt],R=nt.copy(U[Math.min(mt+1,U.length-1)]).sub(U[Math.max(0,mt-1)]).normalize();Math.abs(Qe.dot(R))>.96&&(Qe=u(0,0,1)),Je.crossVectors(R,Qe).normalize(),Qe.crossVectors(Je,R).normalize(),mt&&(je+=lt.distanceTo(U[mt-1]));let Q=Le.count;for(let P=0;P<=Ee;P++){let V=P*d/Ee,W=se[mt]*(1+(Ce===1?.086:.015)*(m(5*V+Ye+je*.36)+.65*v(9*V-.44*je+Ye)+.4*v(16*V))),we=lt.clone().addScaledVector(Qe,W*v(V)).addScaledVector(Je,W*m(V));Ne(Le,we,be(Ge,Ce===1?.76+.13*m(V*9+je*.28)+.14*v(V*3):1),V*se[0]+Ye,je),mt&&P&&Ue(Le,ct+P-1,ct+P,Q+P,Q+P-1)}ct=Q}}function We(U,se,ve,Ee,Ce,Le=8,Ge=re[3],Ye=0){let nt=Ge.count,Qe=K(Ce),Je=Math.max(4,Math.floor(Le*.7));for(let je=0;je<=Je;je++)for(let ct=0;ct<=Le;ct++){let mt=d*ct/Le,lt=f*(je/Je-.5),R=v(lt),Q=se*v(mt)*R,P=Ee*m(mt)*R;if(Ge===re[7]){let we=1+(v(4*mt+U.z)*.124+m(3*mt+2*lt+U.x)*.084+v(7*mt-4*lt+U.x)*.048)*R,ze=u(U.x+Q*we+se*.18*m(lt)*v(U.z),U.y+ve*(m(lt)*(.9+R*.24)+.087*m(3*mt)*R*R)+Q*.13*v(U.x*8),U.z+P*we),Ve=Ne(Ge,ze,be(Qe,.6+.42*m(lt)),ct/Le,je/Je);je&&ct&&Ue(Ge,Ve-Le-2,Ve-1,Ve,Ve-Le-1);continue}let V=Ne(Ge,u(U.x+Q+Ye*m(lt),U.y+ve*m(lt),U.z+P),be(Qe,.72+.28*m(lt)),ct/Le,je/Je);je&&ct&&Ue(Ge,V-Le-2,V-1,V,V-Le-1)}}function L(U,se,ve,Ee,Ce,Le,Ge,Ye=4,nt=2){let Qe=re[nt],Je=K(Ge),je=v(se),ct=m(se),mt=x(-.18,.18);if(nt===6&&U.y>3.2&&Math.abs(U.x)<6){let lt=(Q,P)=>{let V=Math.min(ve,Math.max(0,(Q-U.x)*je+(P-U.z)*ct));return _(Q-U.x-je*V)+_(P-U.z-ct*V)},R=1.21+.72*Ee+.22*m(se*4.6+U.y);if(Math.min(lt(.14,4.51),lt(-.12,-11.48),lt(-.04,-14.73))<_(R))return}if(nt===2&&Ee>.006&&Ye===2&&Math.abs(U.x)<2.4&&Math.abs(Ce)<.06&&(Ye=a?3:5),!(nt===2&&Ye===2&&Math.abs(U.x)>(a?1.7:3.4)&&mt<(a?.047:-.027)))for(let lt=0;lt<=Ye;lt++){let R=lt/Ye,Q=m(f*R),P=Ee*(nt===6?1:Math.pow(Math.max(0,Q),.68)),V=U.y+Ce*R+Le*Q;for(let W=-1;W<=1;W++){let we=Ne(Qe,u(U.x+je*ve*R-W*ct*P,V+Math.abs(W)*P*.26+W*mt*P,U.z+ct*ve*R+W*je*P),be(Je,(.48+.56*R)*(W===0?1.14:1)),W,R);lt&&W!==-1&&Ue(Qe,we-4,we-3,we,we-1)}}}let[ye,_e,ee,te,de,ue,,fe]=re,Re=64,De=201+Re*2,I=U=>U<0?-.017*_(U):0;for(let U=-Re;U<=400+Re;U++)for(let se=-Re;se<=200+Re;se++){se===-Re&&(U&7)===0&&await i();let ve=(se-100)*.124+I(se)-I(200-se),Ee=7-U*.13-I(U)+I(400-U),Ce=se>=0&&se<=200&&U>=0&&U<=400?p():.5+.5*m(se*3+U*.8),Le=Ne(ye,Y(ve,Ee),K(7108928,.66+.15*m(ve+Ee)+.19*Ce),ve,Ee);U>-Re&&se>-Re&&Ue(ye,Le-De-1,Le-De,Le,Le-1)}for(let U=-688;U<=1112;U++)for(let se=0;se<=18;se++){!se&&(U&127)===0&&await i();let ve=6-U*.071,Ee=Ti(ve)+1.52*(se/9-1),Ce=Ne(de,u(Ee,D(ve),ve),K(4884099),Ee,ve);U>-688&&se&&Ue(de,Ce-20,Ce-19,Ce,Ce-1)}let A=320,z=640,Z=new Uint8Array(A*z*4);for(let U=0;U<z;U++)for(let se=0;se<A;se++){!se&&(U&15)===0&&await i();let ve=(se+.5)/16-10,Ee=(U+.5)/16-32,Ce=(U*A+se)*4;Z[Ce]=Math.round(255*y((C(ve,Ee)+1.15)/3.6))}function H(U,se,ve,Ee,Ce){let Le=(U.x+10)*16-.5,Ge=(U.z+32)*16-.5,Ye=se*16,nt=ve*16;for(let Qe=Math.max(0,Math.floor(Ge-nt));Qe<=Math.min(z-1,Ge+nt);Qe++)for(let Je=Math.max(0,Math.floor(Le-Ye));Je<=Math.min(A-1,Le+Ye);Je++){let je=(Je+Qe*A)*4+Ee;Z[je]=Math.max(Z[je],Math.round(Ce*255*_(y(1-_((Je-Le)/Ye)-_((Qe-Ge)/nt)))))}}function F(U,se,ve,Ee,Ce=0){let Le=Y(U,se);H(Le,3.75*ve,3.75*ve,1,1),H(Le,1.33*ve,1.33*ve,3,1);let Ge=Y(U,se,-.22),Ye=Math.abs(U)<5&&se>-22,nt=x(-1,1),Qe=je=>Ge.clone().add(u(nt*je*je+.16*m(je*5)*je,Ee*je,.32*v(se+je*8)*je));O.push({x:U,z:se,y:Ge.y,r:ve,h:Ee,lean:nt}),B.push({tip:Qe(1),r:ve});let Je=[0,.032,.083,.19,.33,.58,.81,1];if(He(Je.map(Qe),Je.map(je=>ve*(je===0?2.4:je<.05?1.4:1.09-.68*je)),Ce?9464653:7560009,Ce?36:Ye?18:9),Ye)for(let je=0;je<(Ce?11:5);je++){let ct=je*2.4,mt=x(2,4)*ve,lt=(R,Q)=>Y(U+v(ct+R*.21)*mt*R,se+m(ct+R*.21)*mt*R,Q);He([Ge.clone().add(u(0,ve*2.5,0)),lt(.24,ve*.56),lt(.52,ve*.17),lt(.87,0),lt(1.16,-.06)],[ve*.55,ve*.6,ve*.38,ve*.21,.02],7558718,8)}for(let je=0;je<(Ce?7:Ye?5:3);je++){let ct=je*2.4+se,mt=x(.44,.89),lt=Qe(mt),R=x(1.35,3.4),Q=P=>lt.clone().add(u(R*P*v(ct+.2*P),R*(P*.45+P*P*.33),R*P*m(ct+.2*P)));He([lt,Q(.27),Q(.61),Q(1)],[ve*.52,ve*.27,ve*.118,.019],6901821,6);for(let P=0;P<(Ye?22:8);P++){let V=Q(x(.42,1.28));V.y+=x(-.43,.6),V.x+=x(-.56,.56),L(V,x(0,d),x(.72,1.78),x(.38,.72),x(-.61,.76),x(.08,.29),p()>.6?11781461:7508539,2,6)}}}for(let U=0;U<260;U++){(U&15)===0&&await i();let se=x(-16,16),ve=x(-43,8);Math.abs(se)<3.22&&ve>-19||Math.abs(se-Ti(ve))<1.4||F(se,ve,x(.14,.55),x(7,19))}let oe=Y(-1.03,-4.15,2.3);F(-1.03,-4.15,.287,12,1),He([oe.clone().add(u(.04,-.54,0)),oe.clone().add(u(-.093,-.18,0)),oe.clone().add(u(-.24,.06,0)),oe.clone().add(u(-.64,.52,-.17)),u(-2.3,4.1,-4.5),u(-2.66,6.6,-4.28)],[.12,.237,.198,.18,.162,.071],8873548,24),ie[2]=oe.clone().add(u(-.21,.15,.21)),F(1.18,-6.86,.52,12.7,2),ie[3]=Y(.93,-6.47,1.16);for(let U=0;U<11;U++)F(1.3+p()*3.4,-16-p()*4,.079+p()*.13,4.2+4.8*p());ie[4]=Y(2.15,-16.91,1.92);for(let U=0;U<20200;U++){(U&255)===0&&await i();let se=x(-6.5,6.5),ve=x(-22,5),Ee=Y(se,ve,-.035),Ce=p()*d;if(Ee.y<-.105)continue;let Le=x(.074,.38)*(.36+.7*Math.min(1,Math.abs(se)*1.5))*M(.12,1,y((Math.hypot(se-.43,ve+15.35)-.14)*4)),Ge=[7774266,10467912,6913329,7835183,11640386][U%5];for(let Ye=0;Ye<3;Ye++){let nt=Ce+Ye*2.2,Qe=Le*x(.3,1);L(Ee,nt,Qe,.004+Qe*.039,Le*x(.4,1.18),Le*.21,Ge,Math.abs(se-.43)<.55&&Math.abs(ve+15)<1.8?6:2)}}for(let U=0;U<128;U++){(U&7)===0&&await i();let se=x(-3.2,4.4),ve=x(-19,4),Ee=Y(se,ve,-.02);if(Ee.y<-.11||Math.abs(se)<.65)continue;let Ce=x(.28,.74);for(let Le=0;Le<6;Le++){let Ge=Le*2.4+U,Ye=Ce*x(.51,1.1),nt=Ce*x(.1,.61);L(Ee,Ge,Ye,.008,nt,.42*Ye,10266676,6);for(let Qe=2;Qe<=11;Qe++){let Je=Qe/12,je=Ee.clone().add(u(Ye*v(Ge)*Je,nt*Je+.42*Ye*m(Je*f),Ye*m(Ge)*Je));for(let ct of[-1,1])L(je,Ge+ct*1.06,Ye*(.32-.265*Je),.016*Ye+.007,nt*.06,.018,U%2?8761157:10144337,2)}}}for(let U=0;U<630;U++){(U&63)===0&&await i();let se=x(-19,6),ve=Ti(se)+x(-1.42,1.42),Ee=x(.039,.26),Ce=Y(ve,se),Le=Ee*x(.51,1.05);q.push({x:ve,z:se,y:Ce.y,h:Le,k:1/_(1.13*Ee)}),We(Ce,Ee,Le,Ee*1.29,U%4?6906972:8550757,9,fe),H(Ce,Ee*2.1,Ee*2.65,1,.82),Ce.y+Le>-.2&&(H(Ce,Ee*1.7,Ee*1.94,2,.93),H(Ce.clone().add(u(.02,0,-Ee*1.6)),Ee*1.97,Ee*3.35,2,.62))}for(let U=0;U<359;U++){(U&63)===0&&await i();let se=x(-4.6,4.6),ve=x(-19,4),Ee=Y(se,ve),Ce=x(.16,.48);if(Ee.y<-.09||Math.abs(se)<.44)continue;let Le=Ee.clone().add(u(.037,Ce,0));He([Ee,Le],[.008,.003],9416527,4,3);let Ge=[16770996,16307059,11583487,15121633][U%4];for(let Ye=0;Ye<6;Ye++)L(Le,Ye*d/6,.037,.019,.014,-.006,Ge,3,3);We(Le,.018,.018,.018,16755789,5)}for(let U=0;U<59;U++){let se=x(-1.46,1.82),ve=x(-18,3),Ee=Y(se,ve),Ce=x(.052,.184);if(Ee.y<-.11||Math.abs(se)<.29)continue;let Le=Ee.clone().add(u(.012,Ce,0));He([Ee.clone().add(u(0,-.045,0)),Le],[Ce*.17,Ce*.08],15251333,7,3),We(Le,Ce*.56,Ce*.34,Ce*.55,U%2?12997930:14652985,11)}let j=[];function ne(U,se,ve,Ee){let Ce=Y(U,se),Le=Ye=>Ce.clone().add(u(m(Ye*f)*ve*.085,Ye*ve,.06*ve*m(Ye*d))),Ge=Array.from({length:19},(Ye,nt)=>nt/18);He(Ge.map(Le),Ge.map(Ye=>ve*(.016-.008*Ye)),11522130,12,3);for(let Ye=0;Ye<9;Ye++){let nt=Le(.08+Ye*.082),Qe=Ye*2.4,Je=(.39-Ye*.022)*ve;if(L(nt,Qe,Je,Je*.26,Je*.48,Je*.159,Ye%2?10148688:8108872,12,3),!Ee&&Ye%3!==1){let je=.49+.25*m(Ye*4),ct=nt.clone().add(u(Je*v(Qe)*je,Je*.48*je+Je*.159*m(f*je)+.01,Je*m(Qe)*je));ct.y+=.005,We(ct,.017,.015,.016,14547711,12,ue)}}if(Ee)ie[5]=Le(.35),We(Ce.clone().add(u(-.045,.041,.061)),.084,.047,.058,11823403,16),We(Ce.clone().add(u(-.102,.039,.061)),.033,.048,.056,8540466,16),j.push([Le(.73),.39,.65]);else{let Ye=Le(1);ie[0]=Le(.44),ie[1]=Ye.clone().add(u(0,.05,0));for(let nt=0;nt<9;nt++){let Qe=nt*2.4;L(Ye,Qe,.073,.06,.156,-.043,nt%2?16751765:16763281,12,3)}We(ie[1],.064,.112,.068,16762485,19),j.push([ie[1],.95,1])}}X=1,ne(.51,1.16,1.38,!1),X=2,ne(.43,-15.35,.286,!0),X=0;let le=document.createElement("canvas");le.width=le.height=512;let $=le.getContext("2d");function me(U,se,ve,Ee,Ce){let Le=U+v(ve)*Ee,Ge=se+m(ve)*Ee;if($.lineWidth=1+Ce*1.8,$.beginPath(),$.moveTo(U,se),$.lineTo(Le,Ge),$.strokeStyle="#483f31",$.stroke(),Ce>0){me(Le,Ge,ve+x(-.28,.28),Ee*.84,Ce-1);for(let Ye of[-1,1])me(M(U,Le,.67),M(se,Ge,.67),ve+x(.48,1)*Ye,Ee*.8,Ce-1)}else for(let Ye=0;Ye<8;Ye++){let nt=ve+x(-2,2),Qe=x(11,25),Je=x(.2,1);$.save(),$.translate(M(U,Le,Je),M(se,Ge,Je)),$.rotate(nt),$.beginPath(),$.moveTo(0,0),$.quadraticCurveTo(Qe*.24,Qe*.43,Qe,0),$.quadraticCurveTo(Qe*.46,-Qe*.48,0,0);let je=$.createLinearGradient(0,0,Qe,0);je.addColorStop(0,"#627055"),je.addColorStop(1,Ye%2?"#fffec6":"#cee5ae"),$.fillStyle=je,$.fill(),$.restore()}}me(256,0,f*.5,123,4),me(256,30,f*.364,116,4),me(256,36,f*.68,105,4);let Ie=new s.CanvasTexture(le);Ie.flipY=!1,he.canopy={value:Ie};for(let U=0;U<168;U++){(U&15)===0&&await i();let se=x(-20,20),ve=x(-46,-22);F(se,ve,x(.14,.49),x(6,18))}for(let U=0;U<178;U++){let se=x(-10,10),ve=x(-27,4);if(Math.abs(se)<3.4&&ve>-21)continue;let Ee=Y(se,ve,-.09);for(let Ce=0;Ce<7;Ce++)L(Ee,Ce*2.4,x(.75,1.74),.55,x(.62,1.84),.32,8495427,2,6)}for(let U=0;U<7;U++)p();for(let U=0;U<1390;U++){(U&127)===0&&await i();let se=.43+x(-.85,.85),ve=-15.35+x(-.53,.14),Ee=x(.0024,.018);U%3?We(Y(se,ve,-.001),Ee*1.25,Ee*.64,Ee,U%2?6841162:10385481,5,ye):L(Y(se,ve,.008),p()*d,Ee*3,.006,.002,.004,U%2?9071144:13472562,4)}let Pe=g;function Me(U,se,ve,Ee,Ce,Le){let Ge=re[8],Ye=u(U,se,ve);for(let nt=0;nt<=26;nt++){let Qe=nt/26,Je=Ce+(Qe-.5)*2.74,je=Ee*(.75+.24*m(Qe*f)+.049*v(Qe*25+Le)+.037*m(42*Qe)),ct=.11*v(2*Qe*f)+.029*v(18*Qe+.4*Le),mt=0;for(let[lt,R,Q]of[[0,.31,7353371],[.31,.29,6828832],[.53,.24,11691064],[.73,.18,10377001],[.84,.13,14195545],[.965,.09,15849642],[1,.026,16772541],[.94,-.057,15124887],[.45,-.17,14005891],[0,-.21,11305561]]){let P=u(v(Je)*je*lt,Ee*(R+ct*lt),m(Je)*je*lt).add(Ye),V=Ne(Ge,P,K(Q,.79+.22*lt),lt,Qe);mt++&&nt&&Ue(Ge,V-11,V-10,V,V-1)}}}for(let[U,se,ve,Ee,Ce]of[[.973,.88,-6.415,.201,2.1],[.843,.766,-6.367,.129,2.31],[1.113,.702,-6.343,.11,1.75],[.801,.574,-6.368,.108,2.48],[.758,1.512,-6.51,.114,2.23],[.731,1.428,-6.5,.088,2.46],[-.935,.97,-3.922,.09,1.09],[-.841,.927,-3.955,.071,1.21]])Me(U,se,ve,Ee,Ce,se*9);for(let[U,se,ve]of[[-1.19,2.19,.73],[-1.23,.31,.63],[1.37,1,.68],[.82,-1.78,.74],[-1.54,-3.13,.51],[.76,-6.4,.58],[-.94,-8.38,.95],[1.1,-11.8,.75],[-.94,-14.92,.55],[.93,-15.72,.32]]){let Ee=Y(U,se,-.01);if(!(Ee.y<-.11)){H(Ee,ve*.78,ve*.77,1,.72);for(let Ce=0;Ce<9;Ce++){let Le=Ce*2.4+x(-.37,.28),Ge=ve*x(.62,1.25),Ye=(1-Ce*.102)*ve*.65,nt=Je=>Ee.clone().add(u(v(Le)*Ge*Je*Je,Ye*Je+.45*Ge*m(Je*2.6),m(Le)*Ge*Je*Je)),Qe=Array.from({length:12},(Je,je)=>je/11);He(Qe.map(nt),Qe.map(Je=>Ge*(.007-.0058*Je)),8229684,4,3);for(let Je=3;Je<=19;Je++)for(let je of[-1,1]){let ct=(Je+je*.16)/20,mt=Ge*(.192-.128*ct)*m(ct*f)**.61;L(nt(ct),Le+je*x(.92,1.23),mt,Ge*(.022-.011*ct),mt*x(-.21,.41),mt*.17,[6521910,8427066,10266183,6785581][(Je+Ce)%4],3)}}}}for(let U=0;U<890;U++){let se=x(-18,4),ve=x(-2.5,2.4),Ee=Y(ve,se,.006);if(Ee.y<-.105||Math.abs(ve)<.41&&p()<.76)continue;let Ce=d*p(),Le=x(.028,.139);if(U%9===0){let Ge=Y(ve+.28*v(Ce),se+.28*m(Ce),.006);He([Ee,Ee.clone().lerp(Ge,.43).add(u(.016,.014,-.02)),Ge],[.009,.006,.003],6836533,5)}else L(Ee,Ce,Le,Le*.269,.008,.008,[11367992,8933417,9986344,6569764][U%4],3);H(Ee,.08,.08,1,.27)}let ke=[];Cf((...U)=>ke.push(U));for(let U=0;U<ke.length;U++){(U&31)===0&&await i();let[se,ve,Ee,Ce,Le]=ke[U],Ge=Y(se,ve,-.24),Ye=Ge.clone().add(u(Le,Ee,0));B.push({tip:Ye,r:Ce*.45}),O.push({x:se,z:ve,y:Ge.y,r:Ce,h:Ee,lean:Le}),He([Ge,Ge.clone().lerp(Ye,.22),Ye],[Ce*1.42,Ce*.95,.047],6640450,6);let nt=a?4:6;for(let Qe=0;Qe<nt;Qe++){let Je=Qe*2.4+se,je=.45+.54*Qe/nt,ct=Ge.clone().lerp(Ye,je),mt=x(1.24,2.95),lt=ct.clone().add(u(v(Je)*mt,1.3,m(Je)*mt));He([ct,lt],[.079,.028],6772280,3);for(let R=-1;R<=1;R++)L(lt,Je+.91*R,x(1.7,2.8),1.1,x(-.75,1.25),.46,Qe%3?9217863:11648094,2,6)}}for(let U=0;U<(a?2450:4100);U++){(U&255)===0&&await i();let se=x(-40,40),ve=x(-52,24);if(Math.abs(se)<5&&ve>-21&&ve<5)continue;let Ee=Y(se,ve,-.02);if(!(Ee.y<-.1))for(let Ce=0;Ce<4;Ce++)L(Ee,se+2.4*Ce,x(.4,1.13),.23,x(.23,1.06),.27,U%3?9546855:7244879,2,6)}for(let U=0;U<B.length;U++){(U&31)===0&&await i();let{tip:se,r:ve}=B[U],Ee=p()*d,Ce=se.clone().add(u(0,-.24,0)),Le=x(.88,1.6),Ge=se.clone().add(u(.09*v(Ee),Le*.42,.09*m(Ee))),Ye=Ge.clone().add(u(.23*v(Ee),Le*.68,.23*m(Ee)));He([Ce,Ge,Ye],[.55*ve,.235*ve,.018],7559489,5);for(let nt=0;nt<(a?3:5);nt++){let Qe=Ee+2.4*nt,Je=nt/5,je=Ge.clone().lerp(Ye,Je),ct=je.clone().add(u(1.26*v(Qe)*(1-.46*Je),.43,1.26*m(Qe)*(1-.46*Je)));He([je,ct],[.071*(1-.53*Je),.012],7430720,3);for(let mt of[-1,1]){let lt=Le*x(.95,1.54);L(ct,Qe+mt*.63,lt,.46*lt,x(-.36,.59),.34,nt%2?11716199:9414991,2,6)}L(Ye,Qe,Le*.89,Le*.42,x(.29,.83),.32,12044382,2,6)}}g=Pe;let k=new s.DataTexture(Z,A,z,s.RGBAFormat);k.minFilter=k.magFilter=s.LinearFilter,k.needsUpdate=!0,he.bath={value:k};let Se=`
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
    }`,Ae=`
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
    }`,Oe=Se+`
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
    }`;for(let U=0;U<re.length;U++){let se=re[U],ve=new s.BufferGeometry;ve.setAttribute("position",new s.BufferAttribute(se.pos.subarray(0,3*se.count),3)),ve.setAttribute("tint",new s.BufferAttribute(se.rgb.subarray(0,3*se.count),3)),ve.setAttribute("uv",new s.BufferAttribute(se.uv.subarray(0,2*se.count),2)),ve.setIndex(new s.BufferAttribute(se.ix.subarray(0,se.indices),1)),await r(ve),se.grow&&ve.setAttribute("growth",new s.BufferAttribute(se.grow.subarray(0,se.count),1));let Ee=new s.ShaderMaterial({side:s.DoubleSide,uniforms:he,vertexShader:Ae,fragmentShader:Oe,defines:{KIND:U}}),Ce=new s.Mesh(ve,Ee);Ce.userData.kind=U,c.add(Ce),se.pos=se.rgb=se.uv=se.ix=se.grow=null}for(let U=0;U<479;U++)j.push([u(x(-5,5),x(.16,4.8),x(-21,3)),x(.035,.18),p()]);let Te=new s.BufferGeometry;Te.setAttribute("position",new s.Float32BufferAttribute(j.flatMap(([U])=>U.toArray()),3)),Te.setAttribute("size",new s.Float32BufferAttribute(j.map(U=>U[1]),1)),Te.setAttribute("seed",new s.Float32BufferAttribute(j.map(U=>U[2]),1)),c.add(new s.Points(Te,new s.ShaderMaterial({blending:s.AdditiveBlending,depthWrite:!1,transparent:!0,uniforms:he,vertexShader:`attribute float size,seed;varying float power;uniform float tm,px,rise,sprout,flight;uniform vec2 baseY;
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
      void main(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q); gl_FragColor=vec4(1.-.17*flight,.83+.17*flight,.36,power*(.47*exp(-d*5.)+1.98*exp(-d*102.)));}`})));let xe=[[0,-.24,1.31,4.4,.34,.88,1.14],[.07,0,1.1,3.42,.46,.91,1.18],[.16,-.1,1.27,2.81,.46,1.19,1.16],[.23,-.21,1.33,1.64,-.11,1.52,-1.57],[.34,.015,1.45,-.72,-1,2.11,-4.04],[.435,.26,1.33,-3,.33,1.57,-5.7],[.52,.135,1.32,-5.12,1,1.22,-6.81],[.61,-.09,1.32,-7.24,.58,1.61,-11],[.72,0,1.56,-9.9,1.89,2.36,-16.73],[.825,.14,1.13,-12.28,.56,.91,-15.25],[.93,.04,.58,-13.89,.44,.23,-15.33],[1,.11,.38,-14.57,.43,.215,-15.35]],Xe=U=>new s.CatmullRomCurve3(xe.map(se=>u(...se.slice(U,U+3))),!1,"catmullrom",.46),Be=Xe(1),ut=Xe(4),st=u(),Ft=-1;function qt(U,se=0,ve=0,Ee=null){if(e.getDrawingBufferSize(h),Ft=U,l.aspect=h.x/Math.max(1,h.y),l.fov=Ee?.fov??52+Math.max(0,1.25-l.aspect)*30,Ee)l.position.copy(Ee.position),l.quaternion.copy(Ee.quaternion);else{let Ce=0;for(;Ce<xe.length-2&&U>xe[Ce+1][0];)Ce++;let Le=(Ce+y((U-xe[Ce][0])/(xe[Ce+1][0]-xe[Ce][0])))/(xe.length-1);Be.getPoint(Le,l.position),l.lookAt(ut.getPoint(Le,st)),l.rotation.reorder("YXZ"),l.rotation.y-=se,l.rotation.x+=ve}l.near=.018+.32*w((l.position.y-6)/57),l.updateProjectionMatrix(),l.updateMatrixWorld(),he.rise.value=.72+.28*w(U/.13),he.sprout.value=.43+.57*w((U-.841)/.135);for(let Ce=0;Ce<ce.length;Ce++){let Le=ce[Ce];st.copy(ie[Ce]),Ce<2&&(st.y=M(he.baseY.value.x,st.y,he.rise.value)),Ce===5&&(st.y=M(he.baseY.value.y,st.y,he.sprout.value)),st.project(l),Le.x=.5*st.x+.5,Le.y=.5-.5*st.y,Le.visible=U>=ge[Ce][0]&&U<=ge[Ce][1]&&Math.abs(st.z)<1&&Math.abs(st.x)<.91&&Math.abs(st.y)<.91}return l}function ai(U,se,ve=0,Ee=0,Ce=9,Le=null){let Ge=he.solar.value.y;he.day.value=w((Ge+.23)/.45),he.gold.value=1-w(Math.abs(Ge)/.53),he.flight.value=(1-w((Ge+.04)/.35))*(.64+.36*he.gold.value),Le&&se===Ft&&Le.fov===l.fov&&l.position.distanceToSquared(Le.position)<1e-15&&1-Math.abs(l.quaternion.dot(Le.quaternion))<1e-14&&h.x===e.domElement.width&&h.y===e.domElement.height||qt(se,ve,Ee,Le),he.tm.value=U,he.px.value=h.y,t.place(l.position,.001,"forest");for(let nt of c.children)nt.userData.kind===6&&(nt.visible=l.position.y<nt.geometry.boundingBox.max.y+28);e.render(c,l)}return await o(e,c,l,[k,Ie]),{draw:ai,frame:qt,markers:ce,cam:l,surface:J,collide:ae,dispose(){k.dispose(),Ie.dispose();for(let U of c.children)U.geometry.dispose(),U.material.dispose();c.clear()}}}async function J0(s,e,t){let{pause:n,normals:i,prepare:r}=Rf(s),o=(...A)=>new s.Vector3(...A),a=new s.Scene,c=new s.PerspectiveCamera(51,2,.35,42e3),l=new s.Vector2,h=A=>Math.max(0,Math.min(1,A)),u=(A,z,Z)=>A+(z-A)*Z,f=A=>h(A)**2*(3-2*h(A)),d=(A,z,Z)=>f((Z-A)/(z-A)),{sin:m,cos:v,sqrt:g,hypot:p,exp:x,abs:_}=Math,{bed:y,rnd:M,texels:w}=L0(),S=new s.DataTexture(w,256,256,s.RGBAFormat);S.magFilter=s.LinearFilter,S.minFilter=s.LinearMipmapLinearFilter,S.wrapS=S.wrapT=s.RepeatWrapping,S.generateMipmaps=!0,S.needsUpdate=!0;let T=720,b=950,E=new s.BufferGeometry,C=new Float32Array((T+1)*(b+1)*3),D=new Float32Array((T+1)*(b+1)*2),O=new Uint32Array(T*b*6),q=0;function B(A){let z=_(A);return Math.sign(A)*(z*1.68+Math.max(z-228,0)**2*.026)}for(let A=0;A<=b;A++)for(let z=0;z<=T;z++){!z&&(A&3)===0&&await n();let Z=B(z-T/2),H=305-2.14*A,F=y(Z,H),oe=z+(T+1)*A;if(C[3*oe]=Z,C[3*oe+1]=F,C[3*oe+2]=H,D[oe*2]=F,D[oe*2+1]=0,z&&A){let j=oe-T-2;if(Math.max(F,D[j*2],D[j*2+2],D[oe*2-2])<-1.7)continue;O[q++]=j,O[q++]=j+1,O[q++]=oe,O[q++]=j,O[q++]=oe,O[q++]=oe-1}}let J=[1,3,8];for(let A=9;A<b-9;A++)for(let z=9;z<T-9;z++){z===9&&(A&31)===0&&await n();let Z=0,H=z+(T+1)*A;for(let F of J){let oe=2*F,j=oe*(T+1),ne=H*2,le=D[ne+oe]+D[ne-oe]+D[ne+j]+D[ne-j]-4*D[ne];Z+=h(le/(oe*5))*(F===1?.43:.285)}D[H*2+1]=Z}E.setAttribute("position",new s.BufferAttribute(C,3)),E.setAttribute("bath",new s.BufferAttribute(D,2)),E.setIndex(new s.BufferAttribute(O.slice(0,q),1)),await i(E);let ae={tex:{value:S},day:{value:1},L:{value:t.sun},lunar:{value:t.moon},emerge:{value:1},cliff:{value:null},moss:{value:null}},Y=new Uint8Array((T+1)*(b+1)*4);for(let A=0;A<=b;A++)for(let z=0;z<=T;z++){!z&&(A&31)===0&&await n();let Z=z+(T+1)*A,H=Math.round(128*Math.max(0,Math.min(511,202-D[2*Z])));if(Y[4*Z]=H>>>8,Y[4*Z+1]=H&255,z&&z<T&&A&&A<b){let F=(D[2*(Z+1)]-D[2*(Z-1)])/(C[3*Z+3]-C[3*Z-3]),oe=(D[2*(Z-T-1)]-D[2*(Z+T+1)])/4.28;Y[4*Z+2]=Math.round(h(.5+.42*F)*255),Y[4*Z+3]=Math.round(h(.5+.42*oe)*255)}}let G=new s.DataTexture(Y,T+1,b+1,s.RGBAFormat);G.magFilter=s.LinearFilter,G.minFilter=s.LinearFilter,G.needsUpdate=!0;let ce=[],ie=[],ge=new Uint8Array(512*1536),he=new Uint16Array(ge.length);function re(A,z,Z,H,F,oe){let j=y(A,z);if(j<-2.25||j>1.35)return;let ne=Math.min(3.7,F)+Math.max(-.11,j)*.82,le=Math.min(-.5,j-.37),$=new s.Matrix4().makeRotationY(oe);$.scale(o(Z,.5*(ne-le),Z*H)).setPosition(A,(ne+le)*.5,z),ce.push($);let me=A+256,Ie=z+1320,Pe=2.3*Z+2,Me=v(oe),ke=m(oe);for(let k=Math.max(0,Math.floor(Ie-Pe));k<=Math.min(1535,Ie+Pe);k++)for(let Se=Math.max(0,Math.floor(me-Pe));Se<=Math.min(511,me+Pe);Se++){let Ae=Se+.5-me,Oe=k+.5-Ie,Te=p(Ae*Me-Oe*ke,(Oe*Me+Ae*ke)/H)-Z*.77,xe=d(1.18+.92*Z,-.29*Z,Te),Xe=k*512+Se;ge[Xe]=Math.max(ge[Xe],Math.round(255*xe));let Be=Math.max(0,p(Ae,Oe)-.82)/Z;if(Be<1.56){let ut=.5*(ne+le)+.74*(ne-le)*g(1-(Be/1.56)**2);he[Xe]=Math.max(he[Xe],Math.ceil(100*ut))}}}for(let A=0;A<3700&&ie.length<104;A++){(A&255)===0&&await n();let z=440*M()-220,Z=147-1387*M(),H=y(z,Z);if(H<-1.34||H>.43||ie.some(ne=>p(ne[0]-z,ne[1]-Z)<21)||p(z-63,Z+1e3)<160||p(z,Z)<24)continue;ie.push([z,Z]);let F=M()*Math.PI,oe=1.2+2.53*M(),j=5+Math.floor(9*M());for(let ne=0;ne<j;ne++){let le=ne?oe*(.58+2.43*M()):0,$=F+3.883*ne,me=ne?oe*(.21+.49*M()):oe;re(z+le*v($),Z+le*m($),me,.55+.43*M(),me*(.49+.68*M()),F+.66*M())}}for(let A=45;A<752;A+=2){(A&31)===15&&await n();for(let z=222;z<=498;z+=2){let Z=2*(A*(T+1)+z);if(_(D[Z])>1.2||M()>.13)continue;let H=C[3*Z/2],F=C[3*Z/2+2];if(p(H,F)<21||p(H-63,F+1e3)<113)continue;let oe=(D[Z+2]-D[Z-2])/3.36,j=(D[Z-2*(T+1)]-D[Z+2*(T+1)])/4.28,ne=Math.atan2(oe,-j),le=.41+1.07*M();for(let $=0;$<4;$++){let me=($-1.5)*(1.35+M()),Ie=le*(.38+.62*M());re(H+me*v(ne)+M()-.5,F+me*m(ne)+M()-.5,Ie,.45+.53*M(),Ie*(.37+.61*M()),-ne+M()*.49)}}}let pe=new s.DataTexture(ge,512,1536,s.RedFormat);pe.magFilter=s.LinearFilter,pe.minFilter=s.LinearMipmapLinearFilter,pe.generateMipmaps=!0,pe.needsUpdate=!0;function X(A,z){let Z=_(A),H=Math.min(T-1.001,Math.max(.001,T/2+Math.sign(A)*(Z<383.04?Z/1.68:228+(g(2.8224+.104*(Z-383.04))-1.68)/.052))),F=Math.min(b-1.001,Math.max(.001,(305-z)/2.14)),oe=Math.floor(H),j=Math.floor(F),ne=3*(j*(T+1)+oe),le=3*(T+1),$=h((A-C[ne])/(C[ne+3]-C[ne])),me=F-j,Ie=C[ne+1]*(1-Math.max($,me))+C[ne+le+4]*Math.min($,me)+C[ne+($>me?3:le)+1]*_($-me),Pe=0;if(A>-255&&A<255&&z>-1319&&z<215){let Me=A+255.5,ke=z+1319.5,k=Math.floor(Me),Se=Math.floor(ke),Ae=Se*512+k;Pe=u(u(he[Ae],he[Ae+1],Me-k),u(he[Ae+512],he[Ae+513],Me-k),ke-Se)*.01}return Math.max(.21,Ie,Pe)}let K=`
    uniform float day;
    uniform vec3 L,lunar;
    uniform sampler2D tex;
    float sat(float x){return clamp(x,0.,1.);}
    vec4 N(vec2 x){return texture2D(tex,(x+.5)/256.);}
    float fb(vec2 p){
      return .49*N(p).x+.26*N(p*2.39).y+.16*N(p*5.83).z+.09*N(p*14.1).w;
    }
  `,be=new s.ShaderMaterial({uniforms:ae,vertexShader:`attribute vec2 bath; varying float shade; varying vec3 P,A;
      uniform float emerge;
      void main(){
        P=position;shade=bath.y;A=normal;
        P.y=mix(-2.,P.y,emerge);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
      }`,fragmentShader:K+`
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
    }`});a.add(new s.Mesh(E,be));let Ne=new s.InstancedMesh(new s.IcosahedronGeometry(1,1),new s.ShaderMaterial({uniforms:ae,vertexShader:`uniform sampler2D tex;uniform float emerge;varying vec3 P;varying float lithology;
      void main(){
        vec2 centre=instanceMatrix[3].xz;
        vec4 r=textureLod(tex,(centre+position.xz*8.+position.y*4.)/256.,0.);
        lithology=textureLod(tex,centre/256.,0.).b;
        vec3 rock=position*(.81+.36*r.xyz);
        rock.y+=rock.x*.136-rock.z*.081;
        rock.x+=rock.y*(lithology-.5)*.54;
        P=(instanceMatrix*vec4(rock,1.)).xyz;
        P.y=mix(-2.,P.y,emerge);gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
      }`,fragmentShader:K+`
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
      }`}),ce.length);ce.forEach((A,z)=>Ne.setMatrixAt(z,A)),Ne.computeBoundingSphere(),a.add(Ne);let Ue=["two","four","eight","sixtyfour"],He=[o(0,0,0),o(26,0,-248),o(-32,0,-538),o(63,0,-1e3)],We=Ue.map(A=>({id:A,x:.5,y:.5,visible:!1})),L=[[0,.203],[.19,.42],[.41,.661],[.625,1.05]],ye=[[0,-46,33,141,10,0,29],[.1,-19,49,79,0,0,0],[.215,18,83,-22,46,0,-144],[.34,54,109,-161,26,0,-248],[.425,29,89,-277,-24,0,-417],[.56,-34,97,-428,-32,0,-538],[.677,-84,183,-586,10,0,-857],[.76,-50,284,-692,58,0,-959],[.89,31,465,-912,63,0,-1e3],[1,84,524,-993,61,0,-1007]],_e=A=>new s.CatmullRomCurve3(ye.map(z=>o(...z.slice(A,A+3))),!1,"catmullrom",.438),ee=_e(1),te=_e(4),de=o();function ue(A,z=0,Z=0,H=null){if(e.getDrawingBufferSize(l),c.aspect=l.x/Math.max(1,l.y),c.fov=H?.fov??51+Math.max(0,1.18-c.aspect)*58,c.near=H?.position.y<14?.055:.35,c.updateProjectionMatrix(),H)c.position.copy(H.position),c.quaternion.copy(H.quaternion);else{let F=0;for(;F<ye.length-2&&A>ye[F+1][0];)F++;let oe=(F+h((A-ye[F][0])/(ye[F+1][0]-ye[F][0])))/(ye.length-1);ee.getPoint(oe,c.position),te.getPoint(oe,de),de.sub(c.position);let j=Math.atan2(de.x,-de.z),ne=Math.atan2(de.y,p(de.x,de.z));c.rotation.set(ne+Z,-j*(1-d(.76,1,A))-z,0,"YXZ")}c.updateMatrixWorld();for(let F=0;F<We.length;F++)de.copy(He[F]).project(c),We[F].x=de.x*.5+.5,We[F].y=.5-de.y*.5,We[F].visible=A>=L[F][0]&&A<L[F][1]&&Math.abs(de.z)<1&&Math.abs(de.x)<.91&&Math.abs(de.y)<.91;return c}let fe=new s.Group;fe.name="环礁 · 火山岩脊与滨礁",fe.position.set(...ci.lagoon),fe.scale.setScalar(.001),fe.add(...a.children),a.add(fe);let Re=!1;function De(A,z,Z,H=t.uniforms.airEye.value){Re||(A.add(fe),z.seafloor.value=G,z.contact.value=pe,z.tex.value=S,z.shelfVisibility.value=1,ae.cliff.value=z.cliff.value,ae.moss.value=z.moss.value,Re=!0),ae.day.value=d(-.215,.055,ae.L.value.y);let F=p(H.x-23.937,H.y,H.z-35.8);fe.visible=F<26,ae.emerge.value=d(26,19,F)}function I(A,z,Z=0,H=0,F=12,oe=null){return ue(z,Z,H,oe)}return await r(e,a,c,[S,G,pe]),{draw:I,frame:ue,attach:De,markers:We,cam:c,surface:X,dispose(){fe.removeFromParent();for(let A of fe.children)A.geometry.dispose(),A.material.dispose();S.dispose(),G.dispose(),pe.dispose(),Ne.dispose(),fe.clear()}}}var Ri={stem:["茎","Stalk",.07,"只看茎秆上的一点，想想这个点附近能读到哪些函数。","设 ℱ 是空间 X 上的层。把点 x 的所有开邻域 U 上的截面取来，若两截面限制到某个更小的共同邻域后相等，就视为同一个元素。所得集合称为 ℱ 在 x 处的茎，记作 ℱₓ。","在仿射概型 X = Spec A 上，素理想 𝔭 对应点的结构层茎是局部环 A<sub>𝔭</sub>。分母可以取任何不在 𝔭 中的元素。"],bud:["芽","Germ",.16,"这颗芽对应茎里的一个元素。","若 x ∈ U 且 s ∈ ℱ(U)，则 (U, s) 在上述局部相等关系下的等价类 sₓ 称为 s 在 x 处的芽。判断两个芽是否相等，要看它们能否在某个共同邻域上一致。","在仿射直线原点，t 与 0 的函数值都是 0，但它们的芽不同。局部环 k[t]₍ₜ₎ 中的 t 仍然非零。"],branch:["局部分支","Local branches",.34,"树杈的两条枝在同一处分开。","看平面曲线 xy = 0。它由直线 x = 0 与 y = 0 组成，两条直线交于原点。原点附近有两条分支。","两条分支的并是可约曲线。按本图采用的约定，整条曲线不称为不可约代数簇。"],bark:["结构层","Structure sheaf",.52,"想象把一整片树皮分为局部重叠的小块。","结构层 𝒪<sub>X</sub> 给每个开集 U 指定函数环 𝒪<sub>X</sub>(U)，还给出从大开集到小开集的限制映射。各块上相容的局部函数，能唯一粘合为整体函数。","在 X = Spec A 中，基本开集 D(f) 由不包含 f 的素理想组成。其上的截面环是 A[1/f]。"],grove:["代数簇","Algebraic variety",.72,"枝叶聚成一簇，借这个字记住术语。","这里取代数闭域 k。仿射代数簇是仿射空间里非空、不可约的代数集，即由多项式的公共零点组成，且不能写成两个真闭子集之并。","抛物线 y = x² 的坐标环 k[x,y]/(y−x²) 同构于 k[x]，是整环，因此这条曲线不可约。"],seed:["概型","Scheme",.93,"一颗种子占据一个位置，内部却有更多结构。","仿射概型 Spec A 以交换环 A 的素理想为点，带有扎里斯基拓扑和结构层。概型是局部同构于仿射概型的局部环化空间。","Spec k 与 Spec(k[ε]/(ε²)) 的底空间都只有一个点。后者的函数环里有非零的 ε 满足 ε² = 0，这个非约化结构单看点集无法发现。"]};function j0(s){let[e,t,n,i,r,o]=Ri[s];return`<small>${t}</small><h2>${e}</h2><p>${i}</p><p>${r}</p><p>${o}</p><button class="action" id="nextPlant">前往${Object.values(Ri)[(Object.keys(Ri).indexOf(s)+1)%6][0]}　→</button>`}var ts=(s,e,t)=>Math.max(e,Math.min(t,s)),Bc=(s,e,t)=>new N(s,e,t);function Vy(s,e,t,n,i,r){let o=matchMedia("(pointer:coarse)").matches,a=matchMedia("(prefers-reduced-motion: reduce)").matches,c=new Fc({antialias:!0,powerPreference:"high-performance",alpha:!1}),l=s("stage"),h=s("play"),u=c.domElement,f=s("timeline"),d=s("subtitle"),m=new Set;l.appendChild(u);let v=Df(ri,h,n,()=>{X=!1,Ae()}),g=If(ri,c),p=zf(ri,c),x=Ff(ri),_=new Ut(52,1,.001,135),y=Of(ri,_),M={},w=new Set,S=new Fe,T="",b=!1,E=!1,C=!1,D=!1,O="",q="",B=null,J=()=>T==="valley"&&!!M.valley,ae=document.createElement("div");ae.id="marks",h.append(ae);let Y=async P=>{let V=new Image;V.src=i[P],await V.decode();let W=new It(V);return W.needsUpdate=!0,W},G={};function ce(P,V){return G[P]??(G[P]=V().catch(W=>{throw delete G[P],W}))}function ie(P,V){return ce(P,async()=>{let W=await he(),we;return P==="valley"?(we=await(await import(i.krossa)).default(ri)(c,i.iceAssets,V||(()=>{}),!V,g,W.ground),we.rocks&&W.coast.placeBasalt?.value(we.rocks)):we=await(P==="lagoon"?J0:K0)(ri,c,g,W.surface),M[P]=we})}function ge(P){G[P]||w.has(P)||(P==="world"?he():ie(P)).catch(V=>{w.add(P),console.warn(P,V),e("近景载入失败，继续沿大地图飞行。")})}let he=()=>ce("world",async()=>{let[P,V,W,we,ze]=await Promise.all([r("altitude"),r("air"),Y("cliff"),Y("moss"),Y("shade")]),Ve=new Uint8Array(await new Response(new Blob([P]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),qe=1921*1201;if(Ve.length!==2*qe)throw Error("terrain data");let $e=new Int16Array(qe);for(let tt=0;tt<qe;tt++)$e[tt]=Ve[tt]+Ve[tt+qe]*256+(tt%1921?$e[tt-1]:0);let it=new _i(new Uint8Array(V),64,64,64);return it.format=$r,it.magFilter=Nt,it.generateMipmaps=!0,it.minFilter=En,it.wrapS=it.wrapT=it.wrapR=Hi,it.needsUpdate=!0,M.world=Z0(ri,c,{heights:$e,cliff:W,moss:we,shade:ze,atmosphere:g,noise:it,files:i,get:r})}),re="",pe=!1,X=!0,K=0,be=0,Ne=1,Ue=0,He=null,We=0,L=0,ye=0,_e=0,ee=0,te=o?94e4:224e4,de=o?408e3:648e3,ue=te,fe=0,Re=0,De=0,I=0,A={keys:m},z=()=>Object.hasOwn(ss,re),Z=()=>ss[re]+K*Ne,H=()=>re==="hall"&&M.world,F=()=>re==="lagoon"||re==="forest"||re==="valley",oe={two:["素域",1],four:["数域",3],eight:["函数域",7],sixtyfour:["有限域",5]},j=8,ne=-1,le=null,$=0,me=0,Ie=s("hours"),Pe=performance.now();function Me(){Pe=performance.now(),h.classList.contains("idle")&&h.classList.remove("idle")}for(let P of["pointerdown","pointermove","keydown","wheel","focusin"])addEventListener(P,Me,{passive:!0});s("clock").onclick=()=>Ie.hidden=!Ie.hidden;function ke(P){j=+P,ne=0,s("speed").value="0"}s("dial").oninput=P=>ke(P.target.value/60),s("speed").onchange=P=>{ne=+P.target.value,$=0,le=null};for(let P of Ie.querySelectorAll("[data-hr]"))P.onclick=()=>ke(P.dataset.hr);function k(P){if(ne<0&&!b&&!E&&!D){let we=Z(),ze=z()?Nf(iu(we)):re==="hall"?H().inside||H().upper?16.55:15.95+K*.6:re==="valley"?10.4+K*4.1:re==="forest"?8+K*10.5:re==="lagoon"||re==="blue"?10.75+K*3.3:6.83+K*1.78;le!==null&&($=(le-ze+36)%24-12,le=null),j=(ze+$*(1-Yn((be-me)/(re==="moon"?8:13)))+24)%24}ne>0&&!s("detail").open&&(j=(j+P*ne/3600)%24),g.step(j,be);let V=Math.round(j*60)%1440,W=[Math.floor(V/60),V%60].map(we=>String(we).padStart(2,"0")).join(":");(s("clock").textContent!==W||!s("sunLabel").textContent)&&(s("clock").textContent=W,s("dial").value=V,s("sunLabel").textContent=j<5.5||j>18.5?"夜晚":j<7?"晨曦":j<16.8?"白昼":"黄昏"),A.hour=j}function Se(){let P=Math.min(devicePixelRatio,Math.sqrt(ue/(innerWidth*innerHeight))),V=Math.max(1,Math.round(innerWidth*P)),W=Math.max(1,Math.round(innerHeight*P));(u.width!==V||u.height!==W)&&c.setSize(V,W,!1)}Se(),addEventListener("resize",Se);function Ae(){X||h.classList.remove("idle");let P=b||E||D;s("stepper").hidden=!J(),s("stepper").textContent=E?"起飞":"徒步",s("pause").textContent=P?"回航":X?"暂停":K>=1?"重播":"继续",s("free").hidden=!1,s("free").textContent=P?"返回航线":H()?H().upper?"返回露台":"沿旋梯上楼":"自由飞行",s("pad").hidden=!o||!P,d.hidden=!1,J()?d.textContent="近看 · 机位":H()?d.textContent=H().inside?"返回露台":"走进报告厅":T==="forest"?d.textContent=re==="forest"?"林间词条":"进入林间":T==="lagoon"&&re!=="blue"?d.textContent="域论海图":re==="blue"?d.textContent="飞入环礁":O==="hall"?d.textContent="走近报告厅":O==="moon"?d.textContent="月夜 · 终章":O==="valley"?d.textContent="冰岛河谷":d.hidden=!0;for(let V of s("jumps").children)V.classList.toggle("here",V.dataset.go===(O||re))}function Oe(P){B=null,C=!1,D=E=b=!1,M.valley?.resume(),K=P,X=!1,L=ye=We=0,m.clear(),Ae()}function Te(P){re==="forest"?Oe(P):z()&&Oe((67.3+is+12*P-ss[re])/Ne)}function xe(P){X=!1,Ae(),n(j0(P)),s("nextPlant").onclick=()=>{let V=Object.keys(Ri),W=V[(V.indexOf(P)+1)%V.length];s("detail").close(),Te(Ri[W][2])}}function Xe(){if(!F()||re!==T||b||B||!M[re].markers){ae.hidden=!0;return}ae.hidden=!1;for(let P of M[re].markers){let V=s("f-"+P.id);V||(V=document.createElement("button"),V.id="f-"+P.id,V.textContent=(re==="lagoon"?oe:Ri)[P.id][0],V.onclick=()=>{re==="lagoon"?(X=!1,Ae(),window.lesson(oe[P.id][1])):xe(P.id)},ae.appendChild(V)),V.hidden=!P.visible,V.style.transform=`translate(${ts(P.x*innerWidth,18,innerWidth-112)}px,${ts(P.y*innerHeight,72,innerHeight-120)}px)`}}let Be=_.position,ut=Bc(),st=Bc(),Ft=new kt,qt=Bc(),ai=Bc(0,1,0);function U(P,V){let W=P.position.distanceTo(V.position);return{pos:P.position.clone(),q:P.quaternion.clone(),fov:P.fov,age:0,duration:ts(.85+1.72*Math.log1p(W),1.1,9.6),dist:W}}function se(P){if(!B)return;B.dist===void 0&&(B={...U(B,_),dest:B.dest});let V=B;X&&!s("detail").open&&(V.age+=P);let W=ts(V.age/V.duration,0,1),we=Yn(W),ze=Math.sin(Math.PI*we);ut.copy(Be).sub(V.pos),Be.lerpVectors(V.pos,Be,we);let Ve=Math.min(Math.max(.46,5.35-Math.min(V.pos.y,Be.y)),V.dist*.34),qe=Ve*ze*Yn(V.dist/.11);Be.y+=qe,_.fov=V.fov+(_.fov-V.fov)*we+ze*6,_.quaternion.slerp(V.q,1-we),V.dist>.2&&(st.copy(ut),st.y+=Math.PI*Ve*Math.cos(Math.PI*we),st.y=Math.min(.1*st.length(),st.y*.58),Ft.setFromRotationMatrix(ve.lookAt(st.set(-st.x,-st.y,-st.z),Ee,ai)),_.quaternion.slerp(Ft,Yn(W/.38)*Yn((1-W)/.43))),W===1&&(B=null)}let ve=new ot,Ee=Bc(),Ce=()=>M.world?.surface(Be)??0;function Le(P){P>Be.y&&(Be.y=P)}function Ge(P,V){let W=z()?iu(P):P,we=D||E||!b&&F()&&!B,ze=M.world,Ve="",qe=re;if(we){qe=D||E?"valley":re;let dt=M[qe];qe==="valley"?Ve=dt.frame(be,75+K*96,A):(dt.frame(K),Ve=qe==="lagoon"?"域论 · 环礁与蓝洞":"山麓森林"),p.toWorld(qe,dt.cam,_)}else if(b){Ve="自由飞行",qe="";let dt=p.floor(Be,Ce(),M);y.steer(A,dt,ze&&Be.distanceTo(ze.center)<.085?"hall":T)}else if(F()){let dt=M[re];if(!B.dest){re==="valley"?dt.frame(be,75+K*96,A):dt.frame(K);let rt=_.clone();p.toWorld(re,dt.cam,rt),B.dest=rt}let xt=B.dest;Be.copy(xt.position),_.quaternion.copy(xt.quaternion),_.fov=xt.fov,Ve=re==="valley"?"克罗萨河谷":re==="forest"?"山麓森林":"环礁浅海"}else if(!z())Ve=ze.survey(_,K,re);else if(W<0){if(Ve=ze.survey(_,ze.overflight(1+W/53),"flight"),W>-18&&ge("valley"),W>-2.8){let dt=Yn(1+W/2.8);qt.copy(Be),Ft.copy(_.quaternion);let xt=_.fov;x(_,0),Be.x+=W*.534,Be.z+=W*.081,Be.y+=W*.044,Be.lerp(qt,1-dt),_.quaternion.slerp(Ft,1-dt),_.fov+=(xt-_.fov)*(1-dt)}}else W>=194?ze.ascent(ts((W-194)/su,0,1),_):x(_,P),Ve=P>=21&&P<32?"上游 · 河岸草甸":P>=32&&P<42?"上游 · 冰河浅汊":P>=61&&P<72?"克罗萨 · 北岸草甸":Uf(W),qe=Lf(W),W>=1&&W<50&&ge("valley"),W>=32&&W<85&&ge("forest"),W>=98&&W<180&&ge("lagoon"),W>=74&&W<126&&!G.hall&&ce("hall",()=>ze.prepareHall()).catch(()=>{});se(V),B&&(Ve="飞向"+(re==="dive"?"穿云山口":re==="moon"?"月下星河":re==="hall"?"报告厅":Ve),qe=re),Be.distanceTo(ze.center)<10&&!G.hall&&ce("hall",()=>ze.prepareHall()).catch(()=>{}),(!z()||b||B||W>=98&&W<180)&&Math.hypot(Be.x-23.937,Be.y,Be.z-35.8)<19&&ge("lagoon"),Math.abs(Be.x-50)<(b?9.02:10.3)&&Math.abs(Be.z-13.692)<9.6&&Be.y<3.5&&ge("valley"),Math.hypot(Be.x-41.1,Be.y-.147,Be.z-12.54)<2.4&&ge("forest");let $e=p.measure(Be);if(C=!1,!b&&!B&&!we){let[dt,xt]=p.patches,rt=dt.range<3530?"valley":xt.range<311?"forest":Math.hypot(Be.x-23.937,Be.y,Be.z-35.8)<7?"lagoon":"";rt&&!M[rt]&&!w.has(rt)&&(ge(rt),C=!0)}if(!we&&(b||B||z()&&W>=0)){$e?.id==="forest"&&b&&M.forest&&$e.edge<.7&&(M.forest.collide?.($e.p),Be.copy($e.origin).addScaledVector($e.p,.001));let dt=p.floor(Be,Ce(),M),xt=$e?.id==="forest"?38e-5:$e?.id==="valley"||re==="hall"?8e-4:z()&&P>22&&P<42?82e-5:.005,rt=$e?.id==="forest"?52e-5:$e?.id==="valley"?83e-5:.00114,Tt=B&&F()&&B.age/B.duration>.94?32e-5:b?rt:xt;Le(dt+Tt)}$e=p.measure(Be);let it=we?qe:$e&&M[$e.id]?$e.id:"",tt=T!==it;T=it,O=T||(b?Be.distanceTo(ze.center)<.3?"hall":Be.z>37&&Math.abs(Be.x-14)<5?"moon":Be.y>2.2?"flight":"":qe),M.lagoon?.attach(ze.scene,ze.coast,be,Be);let gt=re==="forest"?K:z()?ts((W-67)/14,0,1):.63,Mt=p.detail(ze,M,_,be,A,gt,we&&qe==="valley");ze.draw(be,_,A,Mt),tt&&Ae();let Ct=ze&&!T&&(!z()||W<1.5)?v.draw(ze,re,be,!X&&!b||a):v.clear();return b?(T==="valley"?"河谷":T==="forest"?"林间":T==="lagoon"?"环礁":"自由飞行")+"　"+Math.round(Be.y*1e3)+" m":Ct&&re==="flight"&&W<0?"十二峰":Ve}function Ye(P){X&&!C&&!B&&!s("detail").open&&(K=ts(K+P/Ne,0,1)),K>=1&&X&&!B&&(X=!1,Ae()),k(P),Object.assign(A,{dx:L,dy:ye,pulse:We,dt:P}),c.getDrawingBufferSize(S),_.aspect=S.x/S.y;let V=O;q=Ge(Z(),P),V!==O&&Ae(),s("place").textContent!==q&&(s("place").textContent=q),Xe(),f.value=K,L=ye=0,We*=Math.exp(-4*P)}function nt(P){if(!pe)return;if(document.hidden){De=Ue=0,Re=requestAnimationFrame(nt);return}let V=Ue?Math.max(0,(P-Ue)/1e3):0;Ue=P;let W=Math.min(V,De?Math.min(.055,De*2+.008):.05);De+=De?(W-De)*.28:W;let we=b||He?Math.min(V,.05):De;if(be+=we,_e++,_e%10===0&&h.classList.toggle("idle",(re!=="hall"||H().inside||H().upper)&&X&&!b&&Ie.hidden&&!s("detail").open&&P-Pe>4400),_e>18&&(X||B||b)&&P>=I&&!C&&!s("detail").open){ee=V>.026?ee+1:Math.max(0,ee-1),fe=V>0&&V<.018?fe+1:Math.max(0,fe-5);let ze=Math.min(te,innerWidth*innerHeight*devicePixelRatio**2),Ve=ee>16?Math.max(Math.min(de,ze),Math.min(ue,ze)*.76):fe>175?Math.min(te,ue*1.16):ue;Math.abs(Math.min(Ve,ze)-Math.min(ue,ze))>1e3&&(ue=Ve,Se(),I=P+(ee>16?950:2800),ee=fe=0)}Ye(we),Re=requestAnimationFrame(nt)}function Qe(){v.clear(),pe=!1,C=!1,cancelAnimationFrame(Re),m.clear(),He=null,B=null}function Je(){D=E=b=!1,M.valley?.resume(),L=ye=We=0,m.clear()}async function je(P,V,W,we,ze){let Ve=pe;Ve&&(X=!1,Ae());let qe=["valley","lagoon","forest"].includes(P);if(qe?await ie(P,V):(V("正在载入群峰、河谷与峡湾"),await he()),P==="blue"&&W()&&await ie("lagoon"),P==="hall"&&W()&&(V("正在准备数学庇护所 · 01B 报告厅"),await M.world.prepareHall()),!W())return;let $e=Ve?_.clone():null;Qe(),Je(),le=Ve&&ne<0?j:null,$=0,me=be,re=P,O=P,T=qe?P:"",Ie.hidden=!0,s("clock").hidden=!1,h.classList.remove("clean"),ae.innerHTML="",M.world.select(P),K=0,X=!a;let it=!Ve&&new URLSearchParams(location.search).get("view");if(P==="dive"&&it==="meadow"){K=26.4/(ru-ss.dive);let tt=59.1,gt=11.35;Be.set(tt,0,gt),Be.y=Ce()+.00118;let Mt=Math.PI*.815;_.lookAt(tt+Math.cos(Mt),Be.y-.237,gt+Math.sin(Mt)),_.fov=56,ne<0&&(j=13.5,le=j),b=!0,X=!1,y.take()}P==="valley"&&it==="river"&&(ne<0&&(j=12.8),M.valley.look(M.valley.names.indexOf("分汊正俯")),X=!1,D=!0),(we!=null||ze)&&(we!=null&&(K=we),ze&&(M.world.toggle(),K=1),X=!1),Ne=z()?ru-ss[P]:P==="valley"?96:P==="forest"?78:P==="lagoon"?58:ze?11:24,Ue=_e=ee=fe=De=I=0,Ve&&X&&M.world&&(B=$e),V("正在准备第一帧"),await new Promise(requestAnimationFrame),W()&&(Me(),Se(),Ae(),Ye(0),Me(),pe=!0,Re=requestAnimationFrame(nt))}function ct(){C||E||b||(M.valley?.resume(),D=!1,B=null,b=!0,X=!1,y.take(),Ae())}function mt(){b||E||D?(Je(),B=M.world&&!a?_.clone():null,X=!0):(K>=1&&(K=0),X=!X),Ae()}function lt(P){let V=H();V&&(Je(),V.toggle(P),Ne=V.inside?11:V.upper?28:24,X=!a,K=a&&(V.inside||V.upper)?1:0,B=a?null:_.clone(),Ae())}function R(P){J()&&(Je(),B=null,D=!0,M.valley.look(P),X=!1,Ae(),Me())}function Q(){if(!J())return;let P=M.valley;if(!P.walking&&P.manual&&b&&P.resume(),B=null,!P.walkMode()){D||P.resume(),e("此处没有可落脚的岸线，请先移近河滩。");return}E=P.walking,D=!1,b=!E,b&&(y.take(),ge("world")),X=!1,Ae(),Me()}s("stepper").onclick=Q,s("pause").onclick=mt,s("free").onclick=()=>b||E||D?mt():H()?lt(!0):ct(),f.oninput=()=>Oe(+f.value),d.onclick=()=>{if(J()){X=!1,Ae(),n('<small>KROSSÁ　 /　 ICELAND</small><h2>冰岛河谷</h2><div class="stops">'+M.valley.names.map((P,V)=>'<button data-stop="'+V+'"><small>'+String(V+1).padStart(2,"0")+"</small>"+P+"</button>").join("")+"</div><p>切换机位后可拖动环顾。按 F 徒步或起飞，空格返回航线。</p>");for(let P of s("story").querySelectorAll("[data-stop]"))P.onclick=()=>{s("detail").close(),R(+P.dataset.stop)}}else if(O==="moon")X=!1,Ae(),window.lesson(13);else if(T==="lagoon"&&re!=="blue")X=!1,Ae(),window.fieldBook();else if(re==="blue")s("jumps").querySelector("[data-go=lagoon]").click();else if(re==="hall")lt(!1);else if(O==="hall")s("jumps").querySelector("[data-go=hall]").click();else if(T==="forest"&&re!=="forest")s("jumps").querySelector("[data-go=forest]").click();else if(T==="forest"){X=!1,Ae(),n("<small>BOTANY　/　ALGEBRAIC GEOMETRY</small><h2>林间词条</h2>"+Object.entries(Ri).map(([P,V])=>`<button class="botany" data-plant="${P}">${V[0]}　<small>${V[1]}</small></button>`).join(""));for(let P of s("story").children)P.dataset.plant&&(P.onclick=()=>{Te(Ri[P.dataset.plant][2]),s("detail").close(),xe(P.dataset.plant)})}else s("jumps").querySelector("[data-go=valley]").click()},s("help").onclick=()=>{X=!1,Ae(),n("<h2>漫游</h2><p>拖动环顾，滚轮进退，空格暂停或回到航线。按 H 隐藏或显示界面，Esc 回到地图。</p><p>点击雪峰旁的书法题字可阅读环的定义、例子和性质。全程可用 W / S 前后，A / D 横移，E / Q 升降，Shift 加速。将视线转向海面，按住 W 即可俯冲。触屏可使用自由飞行按钮。</p><p>在冰岛河谷按数字 1 至 5 切换原版机位，按 F 落地徒步或起飞。“近看”可切换至分汊正俯、浅滩河床、水线、草叶和双瀑潭。</p><p>从云端沿河谷、森林和峡湾飞向海上星带。任何地点都可拖动转向，拖动底部滑杆可停在任意位置。在森林点击植物旁的词条即可阅读。</p>")},l.onpointerdown=P=>{l.setPointerCapture(P.pointerId),He=[P.clientX,P.clientY]},l.onpointermove=P=>{if(!He)return;let V=P.clientX-He[0],W=P.clientY-He[1];!V&&!W||(ct(),L-=V*.003,ye+=W*.003,He=[P.clientX,P.clientY])},l.onpointercancel=l.onpointerup=()=>He=null,l.addEventListener("wheel",P=>{P.preventDefault(),ct(),We=ts(We-P.deltaY*.012,-5,5)},{passive:!1}),addEventListener("keydown",P=>{if(!(!pe||s("detail").open||P.altKey||P.ctrlKey||P.metaKey)){if(J()&&!P.repeat){if(P.code==="KeyF"){P.preventDefault(),Q();return}if(/^Digit[1-5]$/.test(P.code)){R(+P.code.slice(-1)-1);return}}P.code==="Space"&&(P.preventDefault(),P.repeat||mt()),P.code==="KeyH"&&!P.repeat&&h.classList.toggle("clean"),["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ShiftLeft","ShiftRight","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(P.code)&&(P.preventDefault(),ct(),m.add(P.code))}}),addEventListener("keyup",P=>m.delete(P.code)),addEventListener("blur",()=>{m.clear(),He=null});for(let P of s("pad").children)P.onpointerdown=V=>{V.preventDefault(),P.setPointerCapture(V.pointerId),ct(),m.add(P.dataset.key)},P.onpointercancel=P.onpointerup=()=>m.delete(P.dataset.key);return{open:je,stop:Qe,pause(){X=!1,Ae()}}}export{Vy as create};
