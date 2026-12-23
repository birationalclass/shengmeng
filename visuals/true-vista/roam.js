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
var M0=Object.defineProperty;var b0=(s,e)=>{for(var t in e)M0(s,t,{get:e[t],enumerable:!0})};var mf=`// Coordinates are kilometres. Directions, not spherical UVs, are the independent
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
}`;var $h={valley:[50,.2237,13.692],forest:[41.1,.147,12.55],lagoon:[23.937,0,36.5],moon:[14,0,39]};function gf(s,e){let t=new s.Vector3,n=new s.Vector3,i=new s.Vector3,r={airSun:{value:t},airMoon:{value:n},airEye:{value:i},airSidereal:{value:new s.Vector2},airSeconds:{value:0},airPixels:{value:800},airZoom:{value:1}};function a(l,c){let h=(l-6)*Math.PI/12,u=(l-22)*Math.PI/12;t.set(-.88*Math.cos(h),.76*Math.sin(h),-.49).normalize(),n.set(Math.sin(u),Math.sin(.31)*Math.cos(u),Math.cos(.31)*Math.cos(u)),r.airSidereal.value.set(Math.cos(u),Math.sin(u)),r.airSeconds.value=c,r.airPixels.value=e.domElement.height,r.airZoom.value=1}function o(l,c=1,h){i.copy(l).multiplyScalar(c);let u=$h[h];u&&(i.x+=u[0],i.y+=u[1],i.z+=u[2])}return{glsl:mf,uniforms:r,sun:t,moon:n,step:a,place:o}}var Ei={river:[[61.7,.7,1670,31],[61.72455,.912,1635,33.60175],[61.75778,1.20584,1600,36.47837],[61.92174,1.52614,1565,36.87245],[62.08763,1.87296,1530,35.03192],[62.11495,2.24895,1495,34.04587],[62.12,2.6,1460,36],[62.15232,2.93685,1411.66667,38.31368],[62.11707,3.27773,1363.33333,37.60136],[61.98464,3.61086,1315,35.08131],[61.94498,3.95409,1266.66667,34.34647],[61.94892,4.29299,1218.33333,36.85586],[61.85,4.6,1170,40],[61.68081,4.87645,1132.5,40.13341],[61.50673,5.1766,1095,38.94399],[61.27677,5.43898,1057.5,40.49532],[60.95409,5.6139,1020,45.69692],[60.71136,5.82629,982.5,50.81462],[60.6,6.1,945,52],[60.55261,6.38952,908.16667,49.87939],[60.55327,6.70002,871.33333,51.75616],[60.70753,6.99653,834.5,57.07297],[60.90443,7.28858,797.66667,60.85905],[60.96741,7.5992,760.83333,59.93075],[60.97,7.9,724,57],[60.97247,8.20102,701.5,59.26033],[60.91695,8.49906,679,64.15406],[60.75844,8.77024,656.5,66.18359],[60.65806,9.04941,634,63.2881],[60.61352,9.32486,611.5,59.51681],[60.5,9.55,589,60],[60.33825,9.7201,575.16667,63.98619],[60.16856,9.89295,561.33333,64.06448],[59.97516,10.03341,547.5,59.60911],[59.72788,10.08426,533.66667,55.69888],[59.5068,10.15731,519.83333,56.76076],[59.35,10.3,506,61],[59.22466,10.45771,498.33333,61.40373],[59.11023,10.61863,490.66667,57.88515],[59.07487,10.81699,483,56.22595],[59.07286,11.03531,475.33333,60.16881],[58.98686,11.22353,467.66667,66.52714],[58.85,11.4,460,69],[58.69787,11.60462,451.5,63.8988],[58.49704,11.80017,443,62.26747],[58.2171,11.92497,434.5,66.24044],[57.96914,12.08575,426,70.94641],[57.78628,12.29644,417.5,70.67495],[57.6,12.45,409,66],[57.42219,12.55185,403,65.38866],[57.27182,12.66047,397,69.54733],[57.13356,12.75841,391,72.90888],[56.9709,12.78502,385,70.88004],[56.81398,12.81584,379,65.55536],[56.68,12.9,373,63],[56.53979,12.99941,366.655,66.6719],[56.38142,13.09579,360.31,68.29949],[56.26202,13.23107,353.965,64.63063],[56.18361,13.39123,347.62,59.02886],[56.08716,13.50032,341.275,57.18607],[56,13.57,334.93,60],[55.94989,13.61989,334.29583,63.59463],[55.92222,13.6458,333.66167,62.0046],[55.9059,13.64926,333.0275,59.43692],[55.9008,13.64566,332.39333,61.76456],[55.90312,13.64577,331.75917,68.96759],[55.9,13.64884,331.125,74.744],[55.85,13.66586,329.2225,75.84022],[55.8,13.68651,327.36405,90.05158],[55.75,13.70753,325.65,112.45669],[55.7,13.72193,323.98,127.21896],[55.65,13.72818,322.31,121.58538],[55.6,13.73252,320.591,103.31137],[55.55,13.74486,318.6375,85.99528],[55.5,13.75471,316.635,79.09999],[55.45,13.75886,314.6325,77.29474],[55.4,13.75951,312.63,73.42299],[55.35,13.72022,311.35,64.12328],[55.3,13.68895,310.07,55.16223],[55.25,13.66589,308.79,53.46926],[55.2,13.64936,307.51,65.87005],[55.15,13.63772,306.23,87.80034],[55.1,13.63319,304.93605,108.82042],[55.05,13.6413,303.475,116.21711],[55,13.65617,302,110.0208],[54.95,13.67144,300.525,101.59528],[54.9,13.6824,299.05,101.43475],[54.85,13.68921,297.575,105.64024],[54.8,13.69767,296.1169,101.03798],[54.75,13.7222,294.75875,81.42206],[54.7,13.74581,293.4175,57.85139],[54.65,13.76414,292.07625,46.82436],[54.6,13.7793,290.735,53.46717],[54.55,13.79722,289.39375,69.19589],[54.5,13.82096,288.0525,80.98309],[54.45,13.84923,286.71125,86.06211],[54.4,13.87556,285.40017,89.2923],[54.35,13.88923,284.2125,96.74349],[54.3,13.90167,283.055,108.86247],[54.25,13.91756,281.8975,119.85256],[54.2,13.93312,280.74,120.83793],[54.15,13.94305,279.5825,107.52598],[54.1,13.94319,278.425,84.26157],[54.05,13.93604,277.2675,66.15306],[54,13.92491,276.15704,61.97922],[53.95,13.90592,275.418,67.89408],[53.9,13.88198,274.726,69.79142],[53.85,13.85383,274.034,63.34947],[53.8,13.82536,273.342,58.37969],[53.75,13.80356,272.65,69.00247],[53.7,13.79086,271.958,92.38637],[53.65,13.78586,271.266,114.87133],[53.6,13.78578,270.574,121.35438],[53.55,13.78954,269.882,114.40363],[53.5,13.7991,269.19,102.91947],[53.45,13.83243,268.44929,95.43583],[53.4,13.86801,267.70857,92.36951],[53.35,13.89945,266.96786,88.35446],[53.3,13.92385,266.22714,78.22443],[53.25,13.94359,265.48643,62.25475],[53.2,13.96193,264.74571,48.41811],[53.15,13.9787,264.005,48.0302],[53.1,13.99101,263.26429,64.97353],[53.05,13.99823,262.52357,88.52263],[53,14.00448,261.78286,102.4597],[52.95,14.01526,261.04214,102.03314],[52.9,14.03211,260.30143,98.40952],[52.85,14.05148,259.56071,103.98928],[52.8,14.06919,258.82532,115.91925],[52.75,14.08198,258.18714,118.97547],[52.7,14.09512,257.55429,103.99723],[52.65,14.10861,256.92143,78.89275],[52.6,14.11771,256.28857,59.60941],[52.55,14.11703,255.65569,54.68423],[52.5,14.1056,255.01878,60.47818],[52.45,14.08756,254.37456,68.11302],[52.4,14.06709,253.72407,72.12451],[52.35,14.04467,253.06838,73.49565],[52.3,14.01864,252.40843,78.06046],[52.25,13.99024,251.74516,91.34114],[52.2,13.96509,251.07943,111.33363],[52.15,13.94909,250.41207,126.18133],[52.1,13.9427,249.74357,123.56673],[52.05,13.93065,249.06944,104.5148],[52,13.92111,248.39622,84.3462],[51.95,13.91512,247.72483,76.77935],[51.9,13.9148,247.05587,79.00194],[51.85,13.91905,246.38986,76.85152],[51.8,13.92241,245.72723,63.93752],[51.75,13.91961,245.06838,50.40744],[51.7,13.91036,244.41363,51.05301],[51.65,13.89863,243.76323,68.6935],[51.6,13.88755,243.11737,92.12648],[51.55,13.87615,242.47617,108.17137],[51.5,13.86207,241.83976,112.26814],[51.45,13.84758,241.2095,108.62743],[51.4,13.83635,240.58335,104.44107],[51.35,13.83258,239.96117,104.01575],[51.3,13.83526,239.34283,105.03983],[51.25,13.8395,238.72817,99.5142],[51.2,13.8417,238.11695,81.89068],[51.15,13.84252,237.50889,58.44585],[51.1,13.84381,236.90365,45.04329],[51.05,13.84392,236.30083,51.60151],[51,13.83755,235.7,70.47935],[50.95,13.82085,235.1,84.39077],[50.9,13.7955,234.5,86.07203],[50.85,13.76689,233.9,85.14809],[50.8,13.73722,233.3,94.22013],[50.75,13.7053,232.7,112.07069],[50.7,13.67096,232.1,124.72718],[50.65,13.63852,231.5,121.0174],[50.6,13.61359,230.9,103.14461],[50.55,13.60118,230.3,83.23444],[50.5,13.60216,229.7,74.85206],[50.45,13.61451,229.1,85.37535],[50.4,13.63076,228.5,102.30374],[50.35,13.64248,227.9,99.50649],[50.3,13.65924,227.3,74.81734],[50.25,13.68208,226.7,53.66119],[50.2,13.70196,226.1,44.94945],[50.15,13.71179,225.5,40.06226],[50.1,13.71398,224.9,32.60531],[50.05,13.71561,224.3,26.23351],[50,13.72,223.7,24],[49.95,13.72439,223.1,22.24287],[49.9,13.72602,222.5,29.40515],[49.85,13.72823,221.9,43.75044],[49.8,13.73848,221.3,57.32157],[49.75,13.76193,220.7,60.89472],[49.7,13.79539,220.1,53.32139],[49.65,13.82842,219.5,46.36391],[49.6,13.8515,218.9,51.75173],[49.55,13.87182,218.3,68.58116],[49.5,13.89155,217.7,87.0765],[49.45,13.91334,217.1,98.76197],[49.4,13.92842,216.5,101.56788],[49.35,13.93452,215.9,100.99776],[49.3,13.93475,215.3,105.04111],[49.25,13.93382,214.7,114.33264],[49.2,13.93282,214.1,118.33226],[49.15,13.92874,213.5,105.74728],[49.1,13.922,212.9,79.5255],[49.05,13.91853,212.3,57.14839],[49,13.9237,211.7,52.85991],[48.95,13.93921,211.10276,62.91703],[48.9,13.96158,210.51248,71.73189],[48.85,13.99936,209.92531,71.21459],[48.8,14.03705,209.33999,68.80762],[48.75,14.07613,208.75495,76.3318],[48.7,14.11724,208.16871,95.20826],[48.65,14.1568,207.57989,115.15999],[48.6,14.1899,206.98732,124.60747],[48.55,14.21555,206.3899,119.28493],[48.5,14.23798,205.78672,103.75823],[48.45,14.26218,205.17696,87.47369],[48.4,14.28801,204.56223,78.5923],[48.35,14.28787,203.99943,77.34253],[48.3,14.28598,203.44672,75.29995],[48.25,14.28655,202.90202,65.0587],[48.2,14.29359,202.36527,51.52622],[48.15,14.30679,201.83629,49.50355],[48.1,14.32086,201.31476,67.03317],[48.05,14.33038,200.80022,93.9397],[48,14.33422,200.2921,111.29995],[47.95,14.33452,199.78968,111.50958],[47.9,14.33171,199.29212,104.34777],[47.85,14.32241,198.79844,102.86439],[47.8,14.30291,198.30754,107.84377],[47.75,14.27426,197.81818,108.89092],[47.7,14.24236,197.32898,97.78312],[47.65,14.21283,196.83846,77.21679],[47.6,14.18691,196.34497,57.56824],[47.55,14.16294,195.84677,48.68894],[47.5,14.1414,195.34192,54.09092],[47.45,14.12647,194.82847,68.68609],[47.4,14.12198,194.31273,81.95293],[47.35,14.12139,193.84833,86.70989],[47.3,14.12488,193.38667,86.87866],[47.25,14.12802,192.925,93.55355],[47.2,14.13063,192.46333,110.42622],[47.15,14.13495,192.00167,125.74588],[47.1,14.14075,191.54,123.55065],[47.05,14.14403,191.07833,102.56776],[47,14.14124,190.61667,78.47738],[46.95,14.13391,190.155,67.03387],[46.9,14.12756,189.69333,68.38759],[46.85,14.1263,189.23167,70.5381],[46.8,14.1289,188.76888,65.70377],[46.75,14.1226,188.28667,58.50846],[46.7,14.1171,187.80333,59.1033],[46.65,14.11626,187.32,72.17961],[46.6,14.12246,186.83667,93.59031],[46.55,14.13281,186.35333,113.2806],[46.5,14.1409,185.87,121.49482],[46.45,14.1418,185.38667,114.89013],[46.4,14.13688,184.90333,102.36251],[46.35,14.12814,184.42,93.74595],[46.3,14.11448,183.93667,93.46956],[46.25,14.0931,183.45333,91.66874],[46.2,14.06186,182.96979,79.07064],[46.15,14.01467,182.48375,57.88203],[46.1,13.96702,181.9975,45.07998],[46.05,13.92358,181.51125,51.05714],[46,13.88441,181.025,71.60294],[45.95,13.84771,180.53875,89.62151],[45.9,13.81431,180.0525,96.63614],[45.85,13.7882,179.56625,96.90119],[45.8,13.7728,179.07722,100.48167],[45.75,13.76619,178.57875,109.29252],[45.7,13.76083,178.0775,117.39497],[45.65,13.75202,177.57625,115.29634],[45.6,13.74136,177.075,101.34631],[45.55,13.73077,176.57375,79.53483],[45.5,13.71904,176.0725,60.94366],[45.45,13.70278,175.57125,54.76409],[45.4,13.68064,175.0732,61.2017],[45.35,13.65419,174.65333,70.52868],[45.3,13.63085,174.23667,72.39025],[45.25,13.6128,173.82,69.41266],[45.2,13.5985,173.40333,74.73772],[45.15,13.58496,172.98667,94.22282],[45.1,13.5726,172.57,117.4545],[45.05,13.56439,172.15333,127.06599],[45,13.5605,171.73667,117.1613],[44.95,13.5562,171.32,99.40954],[44.9,13.54539,170.90333,86.74794],[44.85,13.52478,170.48667,82.94808],[44.8,13.49728,170.05993,80.39564],[44.75,13.46473,169.585,72.98135],[44.7,13.42564,169.1,60.99868],[44.65,13.37832,168.615,51.9859],[44.6,13.32299,168.13,52.89003],[44.55,13.26427,167.645,69.00799],[44.5,13.20904,167.16,91.65643],[44.45,13.15951,166.675,109.62251],[44.4,13.11469,166.19,112.2475],[44.35,13.07245,165.705,105.61687],[44.3,13.03432,165.22,101.56813],[44.25,13.00434,164.735,106.34474],[44.2,12.98194,164.25,109.80265],[44.15,12.96226,163.765,99.94425],[44.1,12.93991,163.28,76.14259],[44.09653,12.94168,163.11833,76.9211],[44.09778,12.9501,162.95667,71.6556],[44.09626,12.96006,162.795,63.2023],[44.08445,12.95993,162.63333,58.18924],[44.05486,12.95259,162.47167,58.6749],[44,12.94,162.31,60],[43.91833,12.90889,160.75833,60.67229],[43.82095,12.84184,159.20667,59.08169],[43.69656,12.79972,157.655,61.42779],[43.54825,12.795,156.10333,69.45271],[43.40267,12.76103,154.55167,77.67937],[43.26,12.72,153,80],[43.1091,12.71185,150.5,78.84587],[42.9495,12.70654,148,83.77258],[42.78704,12.64315,145.5,94.75284],[42.61787,12.59899,143,103.8406],[42.43995,12.62576,140.5,104.95316],[42.26,12.65,138,102],[42.07039,12.66054,134.83333,107.91538],[41.87952,12.71931,131.66667,119.19858],[41.69166,12.81951,128.5,125.72525],[41.48701,12.85108,125.33333,122.76497],[41.28241,12.86122,122.16667,117.4026],[41.1,12.92,119,120],[40.92341,12.98194,115.66667,127.56095],[40.73118,13.01594,112.33333,127.61464],[40.56043,13.08502,109,118.49268],[40.42966,13.21611,105.66667,110.03826],[40.29698,13.31914,102.33333,111.24575],[40.17,13.4,99,119],[40.08988,13.50507,97.66667,117.92326],[40.0457,13.62157,96.33333,109.22412],[39.97576,13.71833,95,103.83063],[39.90443,13.81584,93.66667,108.76322],[39.85922,13.93647,92.33333,118.26772],[39.78,14.05,91,121],[39.65363,14.1455,88.16667,114.24242],[39.52592,14.2687,85.33333,113.08795],[39.40662,14.42599,82.5,122.37545],[39.24009,14.52348,79.66667,133.87209],[39.04287,14.57798,76.83333,136.40945],[38.86,14.65,74,130],[38.66098,14.70071,70.66667,131.8566],[38.43033,14.67896,67.33333,143.84231],[38.19407,14.6713,64,155.18072],[37.97602,14.75079,60.66667,155.33472],[37.77074,14.81363,57.33333,147.50238],[37.59,14.86,54,145],[37.46261,14.9592,51.33333,156.55485],[37.3796,15.09201,48.66667,164.15774],[37.27203,15.20032,46,159.03336],[37.15557,15.3022,43.33333,148.21726],[37.07054,15.43786,40.66667,146.0159],[36.96,15.56,38,156],[36.80005,15.63704,35.33333,161.18429],[36.63104,15.72198,32.66667,153.32359],[36.47527,15.85223,30,142.99799],[36.2904,15.93463,27.33333,144.3513],[36.08607,15.98098,24.66667,157.20884],[35.91,16.08,22,167],[35.74192,16.22303,18.33333,160.73289],[35.53091,16.35977,14.66667,155.34083],[35.33022,16.51399,11,164.23624],[35.20961,16.72577,7.33333,183.35011],[35.10379,16.90161,3.66667,195.52575],[35,17,0,192]],fjord:[[35,17,0,0],[34.1,17.83,.46,56],[33.5,19.65,.74,121],[32,22,.98,210],[29.35,22.6,1.18,271],[25,22,1.53,296],[21.1,22.65,1.21,291],[18.5,22.05,1.34,249],[16,23,1.71,203],[13.55,25,2.03,170],[12,28,2.59,139],[12.7,31.1,3.6,116],[11.9,35.4,4.15,127]],summits:[[0,2.36,4402.91667],[6.5,-2.61,4077.41667],[13,2.76625,4141.08333],[19.5,-2.65,4687.58333],[26,2.43,4234.58333],[32.5,-2.42,4130.33333],[39,2.54,4346.25],[45.5,-2.82,4704.75],[52,2.57,4361.58333],[58.5,-2.46,4371.66667],[65,2.68,4248.58333],[71.5,-2.52,4437.66667]]};function w0(s,e){let t=document.createElement("canvas"),n=t.getContext("2d"),i=s.name.length==1?161:113,r=s.name.length==1?164:94,a=s.name.length*r+78;t.width=408,t.height=a*2,n.scale(2,2);let o=9986,l=()=>((o=Math.imul(o,1664525)+1013904223|0)>>>0)/4294967296;function c(f,m,v,g){n.save(),n.translate(f,m),n.rotate([-.023,.03,-.064,-.013,.042,-.03][g]),n.font=i+"px Summit",n.textAlign="center",n.textBaseline="middle";let d=n.measureText(v),y=(d.actualBoundingBoxLeft-d.actualBoundingBoxRight)*.5,x=(d.actualBoundingBoxAscent-d.actualBoundingBoxDescent)*.5,_=n.createLinearGradient(-19,-50,8,54);_.addColorStop(0,"#0a192e"),_.addColorStop(.38,"#13263c"),_.addColorStop(1,"#203c56"),n.fillStyle=_,n.strokeStyle="rgba(255,232,179,.9)",n.lineWidth=1.7,n.strokeText(v,y,x),n.fillText(v,y,x),n.globalCompositeOperation="source-atop";for(let b=0;b<550;b++)n.fillStyle="rgba(254,202,118,"+(.035+l()*.45)+")",n.fillRect(l()*132-66,l()*108-54,l()*1.75,.32+l()*1.54);n.restore()}[...s.name].forEach((f,m)=>c(116+[0,-4,3,-2,0,-3][m],28+r*(.54+m),f,m)),n.save(),n.translate(34,37),n.rotate(Math.PI/2),n.font="bold 14px Georgia,serif",n.fillStyle="#16273e";let h=s.en.toUpperCase(),u=0,p=3.55;n.scale(Math.min(1,(a-107)/(n.measureText(h).width+p*h.length)),1);for(let f of h)n.fillText(f,u,0),u+=n.measureText(f).width+p;n.restore(),n.save(),n.translate(29,a-60),n.rotate(-.052),n.fillStyle="#aa3123",n.beginPath(),n.roundRect(-17,-30,34,59,4),n.fill(),n.strokeStyle="#ffebbf",n.lineWidth=1.4,n.strokeRect(-14,-27,28,53),n.fillStyle="#fff4da",n.font="bold 22px STKaiti,KaiTi,serif",n.textAlign="center",n.fillText("環",0,-4),n.fillText("論",0,20),n.globalCompositeOperation="destination-out";for(let f=0;f<174;f++)n.fillRect((l()-.5)*35,(l()-.5)*61,l()*1.35,l()*2);return n.restore(),t}function vf(s,e,t,n){let i=document.createElement("div");i.id="writing",e.append(i);let{clamp:r,smoothstep:a}=s.MathUtils,o=!1,l=null,c=0,h=Ei.summits.map(([m,v,g],d)=>({pos:new s.Vector3(m,g*.001,v),p:new s.Vector3,id:d,name:window.RINGS[d].name}));function u(m){let v=document.createElement("button");v.className="inscription",v.setAttribute("aria-label","查阅"+m.name),v.setAttribute("aria-haspopup","dialog");let g=window.RINGS[m.id];v.append(w0(g,m.id)),v.onclick=()=>{n(),t(`<small>${g.en}　·　${Math.round(m.pos.y*1e3)} m</small><h2>${g.name}</h2><p>${g.def}</p><p>${g.example}</p><p>${g.idea}</p><button class="action" data-go="p${m.id}">环绕这座山　↗</button>`)};let d=document.createElement("div");d.className="pin",d.innerHTML="<b></b><i></i>",i.append(d,v),m.tag=v,m.pin=d}function p(){l&&(l.pin.hidden=l.tag.hidden=!0),l=null}function f(m,v,g,d){let y=m?.cam;if(!y||y.position.y<2.1||!m.manual&&v!=="flight"&&!/^p\d/.test(v)){p();return}if(!o){c||(c=1,document.fonts.load("48px Summit","环").then(()=>o=!0).catch(()=>o=!0));return}let x=innerWidth,_=innerHeight,b=null,T=1/0;for(let q of h){if(v[0]==="p"&&!m.manual&&q.id!==+v.slice(1))continue;let J=q.pos.distanceTo(y.position);if(J>21)continue;let K=q.p.copy(q.pos).project(y),ue=.5+.5*K.x,de=.5-.5*K.y;if(K.z<0||K.z>1||ue<.035||ue>.965||de<.105||de>.79)continue;let re=Math.hypot((ue-.5)*1.26,de-.37)+.024*J-(l===q?.109:0);if(re>=T)continue;let Me=!0;for(let G=1;G<45;G++){let $=G/46,xe=y.position;if(m.ground(xe.x+(q.pos.x-xe.x)*$,xe.z+(q.pos.z-xe.z)*$)>xe.y+(q.pos.y-xe.y)*$+.035){Me=!1;break}}Me&&(b=q,T=re,q.x=ue*x,q.y=de*_,q.d=J)}if(!b){p();return}let E=b;l!==E&&(p(),l=E,E.tag||u(E),E.side=E.x>x*.64?-1:E.x<x*.36?1:E.id%2?-1:1,E.pin.hidden=E.tag.hidden=!1,E.since=g+(v==="flight"&&g<1&&!d?.9:0)),d&&(E.since=Math.min(E.since,g-1.3));let C=g-E.since,S=d?1:a(C,0,v==="flight"&&g>12?.7:1.27),w=d?1:a(C,0,.42)*(1-a(E.d,16.5,21))*a(E.y/_,.105,.155),L=Math.min(_*.154,x*(x/_<.82?.195:.121))*(E.name.length===1?1.35:1),F=L*E.tag.firstChild.height/E.tag.firstChild.width,H=Math.min(L*1.46,x*.234),Q=r(E.x+H*E.side,L*.63,x-L*.63),Y=r(E.y+F*.24,.143*_+.5*F,.801*_-.5*F),j=w*a(Math.abs(E.x-Q)/L,.51,.87);E.tag.style.width=L+"px",E.tag.style.opacity=j,E.tag.style.pointerEvents=j>.34?"auto":"none",E.tag.style.transform=`translate3d(${Q}px,${Y}px,0) translate(-50%,-50%)`,E.tag.style.maskImage=S===1?"none":`linear-gradient(172deg,black ${S*138-26}%,transparent ${S*138-10}%)`,E.pin.style.transform=`translate3d(${E.x}px,${E.y}px,0)`,E.pin.style.opacity=j;let me=Q-E.x-(E.side>0?.478:-.37)*L,Z=Y-E.y-.31*F;return E.pin.firstElementChild.style.transform=`rotate(${Math.atan2(Z,me)}rad) scaleX(${Math.hypot(me,Z)*Math.min(1,S*4)})`,j>.2?E.name:null}return{draw:f,clear:p}}var ji=[[0,57.65,4.36,-.31,85,-5,0,52],[2.7,59.25,4.58,.06,116,-9,-4,54],[5.2,60.84,4.38,1.33,151,-24,-5,59],[7.2,61.48,3.94,2.96,174,-47,-2,64],[8.8,61.58,3.27,3.96,179,-54,0,70],[10,61.6,2.8,4.4,181,-55,1,72],[11.2,61.55,2.18,5.16,186,-40,3,69],[12.8,61.36,1.72,6.22,191,-24,1,64],[15.4,60.58,1.19,9.39,203,-17,5,60],[18.25,58.8,.87,11.43,235,-13,4,57],[21.2,55.84,.98,13.56,261,-12,2,55],[23.45,53.17,.931,13.9,274,-17,1,55],[25.4,51.7,.809,13.913,275,-26,1,58],[27.2,50.9,.641,13.776,282,-33,4,58],[29.5,50.49,.455,13.611,254,-42,-3,61],[32,50.24,.354,13.691,252,-58,-4,63],[34,50.113,.288,13.713,264,-38,0,62],[36,50.052,.245,13.714,266,-22,3,62],[38.6,50.005,.2275,13.719,265,-5,0,60],[41.5,49.951,.2263,13.724,270,-1,-2,59],[44,49.825,.237,13.732,247,-6,-4,60],[46,49.576,.329,13.85,256,-14,2,58],[49,48.65,.656,14.23,277,-18,4,57],[52.4,46.23,.744,13.998,288,-11,0,58],[55.8,43.06,.558,12.77,269,-11,-4,57],[57.9,41.83,.389,12.744,284,-17,1,56],[59.4,41.334,.295,12.651,306,-29,4,55],[61.1,41.147,.224,12.586,331,-45,5,55],[62.5,41.106,.184,12.563,347,-58,2,55],[63.9,41.1,.164,12.554,360,-54,0,54],[65.5,41.09988,.155,12.5543,364,-33,0,52],[67.3,41.09976,.14831,12.5544,370,-7.5,0,52],[71,41.09979,.14833,12.55164,362,3.4,0,52],[74,41.10026,.14833,12.547,361,5.1,0,52],[77,41.10009,.14835,12.5412,369,5.9,0,53],[79,41.10005,.151,12.5397,358,1,1,54],[81.6,41.1,.164,12.535,334,-17,3,56],[83.3,41.084,.194,12.522,292,-30,5,57],[85.6,40.857,.342,12.78,232,-21,4,57],[88.4,40.04,.41,13.64,220,-10,-1,57],[91.5,37.69,.334,14.8,232,-9,2,56],[94.9,35,.196,17,206,-7,-3,57],[97.6,34.1,.136,17.83,199,-5,0,58],[99.8,33.5,.091,19.65,202,-3,1,58],[103,32,.051,22,242,-2,5,57],[106,29.35,.039,22.6,275,-1,1,55],[109.6,25,.049,22,268,-2,-2,54],[113.2,21.1,.144,22.65,277,-6,3,55],[116,18.51,.159,22.04,306,-8,3,52],[118,17.77,.095,21.24,314,-10,1,50],[120,17.533,.04,21.01,299,-12,0,49],[123,17.465,.015,20.932,263,-6,-1,50],[126,17.439,.012,20.975,319,-6,3,51],[128.6,17.394,.018,20.99,369,-9,4,54],[131,17.298,.082,21.04,461,-14,7,57],[134,16.47,.205,22.52,580,-9,6,56],[137,13.55,.19,25,565,-6,-2,57],[140,12,.153,28,534,-3,-2,56],[143,12.7,.31,31.1,487,-8,-3,56],[146,16,.651,34.5,468,-9,-4,57],[149,20.83,.821,36.45,459,-15,-1,56],[151.9,22.856,.567,36.57,439,-21,2,56],[154.6,23.76,.217,36.66,407,-35,4,55],[157.2,23.946,.086,36.485,364,-28,1,54],[160,23.969,.097,36.164,351,-23,0,54],[163.1,23.852,.184,35.9,382,-35,-3,55],[166.6,23.988,.46,35.582,368,-77,0,52],[168.5,24.02,.524,35.51,358,-86,0,51],[171.3,23.872,.657,35.383,285,-54,2,54],[174,23.267,.751,35.597,249,-21,4,57],[177,21.24,.658,36.279,252,-8,2,58],[181,16.47,.38,37.616,244,-6,-2,56],[184.5,14.581,.201,38.281,215,-6,-4,54],[188,14.053,.057,38.706,190,-3,-2,52],[191,14,.016,38.946,181,3,0,51],[194,14,.0088,39,175.073,6.704,0,51]],sa={flight:-53,dive:0,estuary:92,fjord:104,moon:194},jh=86,xf=194+jh,Yn=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),yf=s=>s<0?"flight":s<24?"dive":s<55?"valley":s<87?"forest":s<113.6?"fjord":s<132?"hall":s<149?"fjord":s<176?"lagoon":s<186?"fjord":"moon",_f=s=>s<6?"云端 · 穿云山口":s<10?"云顶俯冲":s<12?"穿过云层":s<19?"冰川山口":s<26?"克罗萨河谷":s<36?"克罗萨 · 俯瞰河洲":s<45?"克罗萨 · 贴水入谷":s<55?"克罗萨 · 下游":s<87?"山麓森林":s<98?"冲积河口":s<115?"峡湾":s<133?"数学庇护所 · 01B":s<147?"峡湾 · 外海":s<164?"环礁浅海":s<175?"蓝洞":s<187?"日落 · 外海":s<207?"月下星河":"循星带登月";function Mf(s){let e=[[-53,6.52],[-37,6.92],[0,7.56],[12,8.38],[40,11.72],[74,12.7],[124,14.75],[165,15.7],[174,17.43],[185,19.26],[193,22]],t=1;for(;t<e.length-1&&e[t][0]<s;)t++;let[n,i]=e[t-1],[r,a]=e[t];return i+(a-i)*Math.min(1,Math.max(0,(s-n)/(r-n)))}function bf(s){let e=ji.map((i,r)=>i.map((a,o)=>{let l=ji[r-1],c=ji[r+1];if(!c)return 0;if(!l)return(c[o]-a)/(c[0]-i[0]);let h=(a-l[o])/(i[0]-l[0]),u=(c[o]-a)/(c[0]-i[0]);return h*u>0?2*h*u/(h+u):0})),t=new s.Euler(0,0,0,"YXZ"),n=Math.PI/180;return(i,r)=>{let a=0;for(;a<ji.length-2&&r>ji[a+1][0];)a++;let o=ji[a],l=ji[a+1],c=l[0]-o[0],h=Math.min(1,Math.max(0,(r-o[0])/c)),u=p=>o[p]+Yn(h)*(l[p]-o[p])+c*h*(1-h)*((1-h)*e[a][p]-h*e[a+1][p]);i.position.set(u(1),u(2),u(3)),i.quaternion.setFromEuler(t.set(n*u(5),-n*u(4),n*u(6),"YXZ")),i.fov=u(7)+Math.max(0,1.25-i.aspect)*30}}function Sf(s,e){let t=["valley","forest","lagoon"].map(m=>({id:m,origin:new s.Vector3(...$h[m]),p:new s.Vector3})),n={position:new s.Vector3,quaternion:new s.Quaternion,fov:52},i=new s.OrthographicCamera(-1,1,1,-1,0,1),r=new s.ShaderMaterial({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{farView:{value:null},amount:{value:0}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 st;uniform sampler2D farView;uniform float amount;void main(){gl_FragColor=vec4(texture2D(farView,st).rgb,amount);}"}),a=new s.Mesh(new s.PlaneGeometry(2,2),r);a.frustumCulled=!1;let o=null;function l(m){for(let v of t){let{x:g,y:d,z:y}=v.p.copy(m).sub(v.origin).multiplyScalar(1e3),x=v.id==="valley"?Math.max(Math.abs(g)/2460,Math.abs(y)/1410,d/640):v.id==="forest"?Math.max(Math.abs(g)/40,Math.abs(y+10)/40,d/24):Math.max(Math.abs(g)/678,Math.abs(y+590)/851,d/790);if(v.distance=x,v.weight=1-Yn((x-.685)/.315),x<1)return v}}function c(){let{width:m,height:v}=e.domElement;(!o||o.image.width!==m||o.image.height!==v)&&(o?.dispose(),o=new s.FramebufferTexture(m,v),r.uniforms.farView.value=o),e.copyFramebufferToTexture(o)}function h(m){r.uniforms.amount.value=1-m;let v=e.autoClear;e.autoClear=!1,e.render(a,i),e.autoClear=v}function u(m,v,g){let d=t.find(y=>y.id===m);g.position.copy(d.origin).addScaledVector(v.position,.001),g.quaternion.copy(v.quaternion),g.fov=v.fov}function p(m,v){return n.position.copy(v.position).sub(m.origin).multiplyScalar(1e3),n.quaternion.copy(v.quaternion),n.fov=v.fov,n}function f(m,v,g){let d=l(m),y=d&&g[d.id];if(!y)return v;let x=y.surface(d.p.x,d.p.z)*.001+d.origin.y;return v+(x-v)*d.weight}return{measure:l,toWorld:u,project:p,save:c,paint:h,floor:f,patches:t}}function wf(s,e){let t=new s.Euler(0,0,0,"YXZ"),n=new s.Vector3,i=new s.Vector3,r=i.clone();function a(){t.setFromQuaternion(e.quaternion,"YXZ"),n.set(0,0,0)}function o(l,c,h){let{keys:u,dx:p,dy:f,pulse:m,dt:v}=l,g=T=>Number(u.has(T));t.y+=p+v*(g("ArrowLeft")-g("ArrowRight")),t.x=s.MathUtils.clamp(t.x+f+(g("ArrowUp")-g("ArrowDown"))*v,-Math.PI/2,Math.PI/2),t.z*=Math.exp(-3.8*v),e.quaternion.setFromEuler(t);let d=e.position,y=Math.max(0,d.y-c),b=(h==="forest"||h==="hall"?Math.min(.16,.0024+y*.42):Math.min(2.34,.007+y*.77))*(g("ShiftLeft")||g("ShiftRight")?4:1);i.set(0,0,-1).applyQuaternion(e.quaternion).multiplyScalar(g("KeyW")-g("KeyS")+m),r.set(1,0,0).applyQuaternion(e.quaternion),i.addScaledVector(r,g("KeyD")-g("KeyA")),i.y+=g("KeyE")-g("KeyQ"),n.lerp(i.multiplyScalar(b),1-Math.exp(-v*6)),d.addScaledVector(n,v),d.x=s.MathUtils.clamp(d.x,-11,83),d.z=s.MathUtils.clamp(d.z,-11,47.7),d.y=Math.min(d.y,9)}return{take:a,steer:o}}var ri={};b0(ri,{ACESFilmicToneMapping:()=>bd,AddEquation:()=>mi,AddOperation:()=>xd,AdditiveAnimationBlendMode:()=>kh,AdditiveBlending:()=>Ph,AgXToneMapping:()=>wd,AlphaFormat:()=>zh,AlwaysCompare:()=>Bd,AlwaysDepth:()=>Vo,AlwaysStencilFunc:()=>Mc,AmbientLight:()=>Co,AnimationAction:()=>Bo,AnimationClip:()=>Zi,AnimationLoader:()=>kc,AnimationMixer:()=>Qc,AnimationObjectGroup:()=>jc,AnimationUtils:()=>Bc,ArcCurve:()=>Xa,ArrayCamera:()=>Uo,ArrowHelper:()=>Sh,AttachedBindMode:()=>_c,Audio:()=>Oo,AudioAnalyser:()=>$c,AudioContext:()=>kr,AudioListener:()=>Jc,AudioLoader:()=>Yc,AxesHelper:()=>wh,BackSide:()=>Qt,BasicDepthPacking:()=>Pd,BasicShadowMap:()=>Up,BatchedMesh:()=>za,Bone:()=>yr,BooleanKeyframeTrack:()=>jn,Box2:()=>hh,Box3:()=>Vt,Box3Helper:()=>Mh,BoxGeometry:()=>Vi,BoxHelper:()=>_h,BufferAttribute:()=>_t,BufferGeometry:()=>ht,BufferGeometryLoader:()=>No,ByteType:()=>Nh,Cache:()=>kn,Camera:()=>xs,CameraHelper:()=>yh,CanvasTexture:()=>Oc,CapsuleGeometry:()=>Ha,CatmullRomCurve3:()=>Ya,CineonToneMapping:()=>Md,CircleGeometry:()=>Ga,ClampToEdgeWrapping:()=>_n,Clock:()=>Fo,Color:()=>We,ColorKeyframeTrack:()=>Or,ColorManagement:()=>gt,CompressedArrayTexture:()=>Uc,CompressedCubeTexture:()=>Fc,CompressedTexture:()=>Ms,CompressedTextureLoader:()=>Vc,ConeGeometry:()=>wr,ConstantAlphaFactor:()=>md,ConstantColorFactor:()=>fd,Controls:()=>Eh,CubeCamera:()=>Ta,CubeReflectionMapping:()=>ni,CubeRefractionMapping:()=>Mi,CubeTexture:()=>Hi,CubeTextureLoader:()=>Hc,CubeUVReflectionMapping:()=>Ts,CubicBezierCurve:()=>Ar,CubicBezierCurve3:()=>Za,CubicInterpolant:()=>_o,CullFaceBack:()=>Ch,CullFaceFront:()=>$u,CullFaceFrontBack:()=>Np,CullFaceNone:()=>Ku,Curve:()=>mn,CurvePath:()=>Ka,CustomBlending:()=>Qu,CustomToneMapping:()=>Sd,CylinderGeometry:()=>Sr,Cylindrical:()=>lh,Data3DTexture:()=>gi,DataArrayTexture:()=>gs,DataTexture:()=>bn,DataTextureLoader:()=>Gc,DataUtils:()=>wc,DecrementStencilOp:()=>Jp,DecrementWrapStencilOp:()=>$p,DefaultLoadingManager:()=>Yd,DepthFormat:()=>fs,DepthStencilFormat:()=>Ls,DepthTexture:()=>Mr,DetachedBindMode:()=>Ed,DirectionalLight:()=>To,DirectionalLightHelper:()=>xh,DiscreteInterpolant:()=>Mo,DodecahedronGeometry:()=>Wa,DoubleSide:()=>qn,DstAlphaFactor:()=>ld,DstColorFactor:()=>hd,DynamicCopyUsage:()=>dm,DynamicDrawUsage:()=>am,DynamicReadUsage:()=>cm,EdgesGeometry:()=>qa,EllipseCurve:()=>bs,EqualCompare:()=>Ud,EqualDepth:()=>Go,EqualStencilFunc:()=>tm,EquirectangularReflectionMapping:()=>Hr,EquirectangularRefractionMapping:()=>Gr,Euler:()=>fn,EventDispatcher:()=>Sn,ExternalTexture:()=>br,ExtrudeGeometry:()=>eo,FileLoader:()=>In,Float16BufferAttribute:()=>Pc,Float32BufferAttribute:()=>Ke,FloatType:()=>on,Fog:()=>Pa,FogExp2:()=>Ra,FramebufferTexture:()=>Nc,FrontSide:()=>$n,Frustum:()=>yi,FrustumArray:()=>Oa,GLBufferAttribute:()=>sh,GLSL1:()=>pm,GLSL3:()=>Hh,GreaterCompare:()=>Fd,GreaterDepth:()=>qo,GreaterEqualCompare:()=>zd,GreaterEqualDepth:()=>Wo,GreaterEqualStencilFunc:()=>rm,GreaterStencilFunc:()=>im,GridHelper:()=>gh,Group:()=>fi,HalfFloatType:()=>Ps,HemisphereLight:()=>So,HemisphereLightHelper:()=>mh,IcosahedronGeometry:()=>to,ImageBitmapLoader:()=>Xc,ImageLoader:()=>Ji,ImageUtils:()=>Ea,IncrementStencilOp:()=>Zp,IncrementWrapStencilOp:()=>Kp,InstancedBufferAttribute:()=>xi,InstancedBufferGeometry:()=>Do,InstancedInterleavedBuffer:()=>ih,InstancedMesh:()=>Fa,Int16BufferAttribute:()=>Cc,Int32BufferAttribute:()=>Rc,Int8BufferAttribute:()=>Ac,IntType:()=>Zo,InterleavedBuffer:()=>_s,InterleavedBufferAttribute:()=>Gi,Interpolant:()=>Wi,InterpolateDiscrete:()=>cr,InterpolateLinear:()=>Aa,InterpolateSmooth:()=>ya,InterpolationSamplingMode:()=>vm,InterpolationSamplingType:()=>gm,InvertStencilOp:()=>jp,KeepStencilOp:()=>Ni,KeyframeTrack:()=>ln,LOD:()=>Da,LatheGeometry:()=>no,Layers:()=>vs,LessCompare:()=>Nd,LessDepth:()=>Ho,LessEqualCompare:()=>Vh,LessEqualDepth:()=>zi,LessEqualStencilFunc:()=>nm,LessStencilFunc:()=>em,Light:()=>Gn,LightProbe:()=>Io,Line:()=>Hn,Line3:()=>uh,LineBasicMaterial:()=>Yt,LineCurve:()=>Er,LineCurve3:()=>Ja,LineDashedMaterial:()=>yo,LineLoop:()=>Ba,LineSegments:()=>An,LinearFilter:()=>Ut,LinearInterpolant:()=>Fr,LinearMipMapLinearFilter:()=>Bp,LinearMipMapNearestFilter:()=>zp,LinearMipmapLinearFilter:()=>En,LinearMipmapNearestFilter:()=>Wr,LinearSRGBColorSpace:()=>ki,LinearToneMapping:()=>yd,LinearTransfer:()=>ur,Loader:()=>Zt,LoaderUtils:()=>Br,LoadingManager:()=>zr,LoopOnce:()=>Td,LoopPingPong:()=>Rd,LoopRepeat:()=>Cd,MOUSE:()=>Lp,Material:()=>Ht,MaterialLoader:()=>Lo,MathUtils:()=>xm,Matrix2:()=>ch,Matrix3:()=>at,Matrix4:()=>st,MaxEquation:()=>id,Mesh:()=>Lt,MeshBasicMaterial:()=>Vn,MeshDepthMaterial:()=>Nr,MeshDistanceMaterial:()=>Ur,MeshLambertMaterial:()=>vo,MeshMatcapMaterial:()=>xo,MeshNormalMaterial:()=>go,MeshPhongMaterial:()=>po,MeshPhysicalMaterial:()=>fo,MeshStandardMaterial:()=>Dr,MeshToonMaterial:()=>mo,MinEquation:()=>nd,MirroredRepeatWrapping:()=>lr,MixOperation:()=>vd,MultiplyBlending:()=>Lh,MultiplyOperation:()=>Vr,NearestFilter:()=>Xt,NearestMipMapLinearFilter:()=>Op,NearestMipMapNearestFilter:()=>Fp,NearestMipmapLinearFilter:()=>Cs,NearestMipmapNearestFilter:()=>Dh,NeutralToneMapping:()=>Ad,NeverCompare:()=>Dd,NeverDepth:()=>ko,NeverStencilFunc:()=>Qp,NoBlending:()=>ei,NoColorSpace:()=>si,NoToneMapping:()=>ti,NormalAnimationBlendMode:()=>Cl,NormalBlending:()=>Oi,NotEqualCompare:()=>Od,NotEqualDepth:()=>Xo,NotEqualStencilFunc:()=>sm,NumberKeyframeTrack:()=>qi,Object3D:()=>yt,ObjectLoader:()=>qc,ObjectSpaceNormalMap:()=>Ld,OctahedronGeometry:()=>Ir,OneFactor:()=>rd,OneMinusConstantAlphaFactor:()=>gd,OneMinusConstantColorFactor:()=>pd,OneMinusDstAlphaFactor:()=>cd,OneMinusDstColorFactor:()=>ud,OneMinusSrcAlphaFactor:()=>wa,OneMinusSrcColorFactor:()=>od,OrthographicCamera:()=>Es,PCFShadowMap:()=>Rh,PCFSoftShadowMap:()=>ju,PMREMGenerator:()=>Pl,Path:()=>Ss,PerspectiveCamera:()=>Nt,Plane:()=>On,PlaneGeometry:()=>As,PlaneHelper:()=>bh,PointLight:()=>Eo,PointLightHelper:()=>ph,Points:()=>ka,PointsMaterial:()=>_r,PolarGridHelper:()=>vh,PolyhedronGeometry:()=>_i,PositionalAudio:()=>Kc,PropertyBinding:()=>Mt,PropertyMixer:()=>zo,QuadraticBezierCurve:()=>Tr,QuadraticBezierCurve3:()=>Cr,Quaternion:()=>kt,QuaternionKeyframeTrack:()=>Xi,QuaternionLinearInterpolant:()=>bo,RED_GREEN_RGTC2_Format:()=>El,RED_RGTC1_Format:()=>wl,REVISION:()=>Ju,RGBADepthPacking:()=>Id,RGBAFormat:()=>jt,RGBAIntegerFormat:()=>Qo,RGBA_ASTC_10x10_Format:()=>xl,RGBA_ASTC_10x5_Format:()=>ml,RGBA_ASTC_10x6_Format:()=>gl,RGBA_ASTC_10x8_Format:()=>vl,RGBA_ASTC_12x10_Format:()=>yl,RGBA_ASTC_12x12_Format:()=>_l,RGBA_ASTC_4x4_Format:()=>ol,RGBA_ASTC_5x4_Format:()=>ll,RGBA_ASTC_5x5_Format:()=>cl,RGBA_ASTC_6x5_Format:()=>hl,RGBA_ASTC_6x6_Format:()=>ul,RGBA_ASTC_8x5_Format:()=>dl,RGBA_ASTC_8x6_Format:()=>fl,RGBA_ASTC_8x8_Format:()=>pl,RGBA_BPTC_Format:()=>Ml,RGBA_ETC2_EAC_Format:()=>al,RGBA_PVRTC_2BPPV1_Format:()=>il,RGBA_PVRTC_4BPPV1_Format:()=>nl,RGBA_S3TC_DXT1_Format:()=>Zr,RGBA_S3TC_DXT3_Format:()=>Jr,RGBA_S3TC_DXT5_Format:()=>Kr,RGBDepthPacking:()=>Wp,RGBFormat:()=>Bh,RGBIntegerFormat:()=>kp,RGB_BPTC_SIGNED_Format:()=>bl,RGB_BPTC_UNSIGNED_Format:()=>Sl,RGB_ETC1_Format:()=>sl,RGB_ETC2_Format:()=>rl,RGB_PVRTC_2BPPV1_Format:()=>tl,RGB_PVRTC_4BPPV1_Format:()=>el,RGB_S3TC_DXT1_Format:()=>Yr,RGDepthPacking:()=>qp,RGFormat:()=>Xr,RGIntegerFormat:()=>jo,RawShaderMaterial:()=>uo,Ray:()=>vi,Raycaster:()=>rh,RectAreaLight:()=>Ro,RedFormat:()=>$o,RedIntegerFormat:()=>qr,ReinhardToneMapping:()=>_d,RenderTarget:()=>mr,RenderTarget3D:()=>eh,RepeatWrapping:()=>Bi,ReplaceStencilOp:()=>Yp,ReverseSubtractEquation:()=>td,RingGeometry:()=>io,SIGNED_RED_GREEN_RGTC2_Format:()=>Tl,SIGNED_RED_RGTC1_Format:()=>Al,SRGBColorSpace:()=>rn,SRGBTransfer:()=>bt,Scene:()=>Ia,ShaderChunk:()=>dt,ShaderLib:()=>Xn,ShaderMaterial:()=>pn,ShadowMaterial:()=>ho,Shape:()=>Kn,ShapeGeometry:()=>so,ShapePath:()=>Ah,ShapeUtils:()=>Pn,ShortType:()=>Uh,Skeleton:()=>Ua,SkeletonHelper:()=>fh,SkinnedMesh:()=>Na,Source:()=>Bn,Sphere:()=>Bt,SphereGeometry:()=>Lr,Spherical:()=>oh,SphericalHarmonics3:()=>Po,SplineCurve:()=>Rr,SpotLight:()=>Ao,SpotLightHelper:()=>dh,Sprite:()=>La,SpriteMaterial:()=>xr,SrcAlphaFactor:()=>Sa,SrcAlphaSaturateFactor:()=>dd,SrcColorFactor:()=>ad,StaticCopyUsage:()=>um,StaticDrawUsage:()=>dr,StaticReadUsage:()=>lm,StereoCamera:()=>Zc,StreamCopyUsage:()=>fm,StreamDrawUsage:()=>om,StreamReadUsage:()=>hm,StringKeyframeTrack:()=>Qn,SubtractEquation:()=>ed,SubtractiveBlending:()=>Ih,TOUCH:()=>Dp,TangentSpaceNormalMap:()=>bi,TetrahedronGeometry:()=>ro,Texture:()=>It,TextureLoader:()=>Wc,TextureUtils:()=>Th,Timer:()=>ah,TimestampQuery:()=>mm,TorusGeometry:()=>ao,TorusKnotGeometry:()=>oo,Triangle:()=>zn,TriangleFanDrawMode:()=>Gp,TriangleStripDrawMode:()=>Hp,TrianglesDrawMode:()=>Vp,TubeGeometry:()=>lo,UVMapping:()=>Yo,Uint16BufferAttribute:()=>gr,Uint32BufferAttribute:()=>vr,Uint8BufferAttribute:()=>Ec,Uint8ClampedBufferAttribute:()=>Tc,Uniform:()=>th,UniformsGroup:()=>nh,UniformsLib:()=>Ge,UniformsUtils:()=>Wd,UnsignedByteType:()=>Ln,UnsignedInt101111Type:()=>Oh,UnsignedInt248Type:()=>Is,UnsignedInt5999Type:()=>Fh,UnsignedIntType:()=>ii,UnsignedShort4444Type:()=>Jo,UnsignedShort5551Type:()=>Ko,UnsignedShortType:()=>Rs,VSMShadowMap:()=>Wn,Vector2:()=>Ce,Vector3:()=>D,Vector4:()=>vt,VectorKeyframeTrack:()=>Yi,VideoFrameTexture:()=>Dc,VideoTexture:()=>Va,WebGL3DRenderTarget:()=>Sc,WebGLArrayRenderTarget:()=>bc,WebGLCoordinateSystem:()=>dn,WebGLCubeRenderTarget:()=>Ca,WebGLRenderTarget:()=>wn,WebGLRenderer:()=>Il,WebGLUtils:()=>i0,WebGPUCoordinateSystem:()=>ps,WebXRController:()=>ys,WireframeGeometry:()=>co,WrapAroundEnding:()=>hr,ZeroCurvatureEnding:()=>Ui,ZeroFactor:()=>sd,ZeroSlopeEnding:()=>Fi,ZeroStencilOp:()=>Xp,createCanvasElement:()=>Hd});/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ju="180",Lp={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Dp={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ku=0,Ch=1,$u=2,Np=3,Up=0,Rh=1,ju=2,Wn=3,$n=0,Qt=1,qn=2,ei=0,Oi=1,Ph=2,Ih=3,Lh=4,Qu=5,mi=100,ed=101,td=102,nd=103,id=104,sd=200,rd=201,ad=202,od=203,Sa=204,wa=205,ld=206,cd=207,hd=208,ud=209,dd=210,fd=211,pd=212,md=213,gd=214,ko=0,Vo=1,Ho=2,zi=3,Go=4,Wo=5,qo=6,Xo=7,Vr=0,vd=1,xd=2,ti=0,yd=1,_d=2,Md=3,bd=4,Sd=5,wd=6,Ad=7,_c="attached",Ed="detached",Yo=300,ni=301,Mi=302,Hr=303,Gr=304,Ts=306,Bi=1e3,_n=1001,lr=1002,Xt=1003,Dh=1004,Fp=1004,Cs=1005,Op=1005,Ut=1006,Wr=1007,zp=1007,En=1008,Bp=1008,Ln=1009,Nh=1010,Uh=1011,Rs=1012,Zo=1013,ii=1014,on=1015,Ps=1016,Jo=1017,Ko=1018,Is=1020,Fh=35902,Oh=35899,zh=1021,Bh=1022,jt=1023,fs=1026,Ls=1027,$o=1028,qr=1029,Xr=1030,jo=1031,kp=1032,Qo=1033,Yr=33776,Zr=33777,Jr=33778,Kr=33779,el=35840,tl=35841,nl=35842,il=35843,sl=36196,rl=37492,al=37496,ol=37808,ll=37809,cl=37810,hl=37811,ul=37812,dl=37813,fl=37814,pl=37815,ml=37816,gl=37817,vl=37818,xl=37819,yl=37820,_l=37821,Ml=36492,bl=36494,Sl=36495,wl=36283,Al=36284,El=36285,Tl=36286,Td=2200,Cd=2201,Rd=2202,cr=2300,Aa=2301,ya=2302,Ui=2400,Fi=2401,hr=2402,Cl=2500,kh=2501,Vp=0,Hp=1,Gp=2,Pd=3200,Id=3201,Wp=3202,qp=3203,bi=0,Ld=1,si="",rn="srgb",ki="srgb-linear",ur="linear",bt="srgb",Xp=0,Ni=7680,Yp=7681,Zp=7682,Jp=7683,Kp=34055,$p=34056,jp=5386,Qp=512,em=513,tm=514,nm=515,im=516,sm=517,rm=518,Mc=519,Dd=512,Nd=513,Ud=514,Vh=515,Fd=516,Od=517,zd=518,Bd=519,dr=35044,am=35048,om=35040,lm=35045,cm=35049,hm=35041,um=35046,dm=35050,fm=35042,pm="100",Hh="300 es",dn=2e3,ps=2001,mm={COMPUTE:"compute",RENDER:"render"},gm={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},vm={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},Sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Af=1234567,ds=Math.PI/180,ms=180/Math.PI;function Mn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[s&255]+Jt[s>>8&255]+Jt[s>>16&255]+Jt[s>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function rt(s,e,t){return Math.max(e,Math.min(t,s))}function kd(s,e){return(s%e+e)%e}function A0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function E0(s,e,t){return s!==e?(t-s)/(e-s):0}function _a(s,e,t){return(1-t)*s+t*e}function T0(s,e,t,n){return _a(s,e,1-Math.exp(-t*n))}function C0(s,e=1){return e-Math.abs(kd(s,e*2)-e)}function R0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function P0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function I0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function L0(s,e){return s+Math.random()*(e-s)}function D0(s){return s*(.5-Math.random())}function N0(s){s!==void 0&&(Af=s);let e=Af+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function U0(s){return s*ds}function F0(s){return s*ms}function O0(s){return(s&s-1)===0&&s!==0}function z0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function B0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function k0(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),p=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*p,o*c);break;case"YZY":s.set(l*p,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*p,o*h,o*c);break;case"XZX":s.set(o*h,l*m,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*m,o*c);break;case"ZYZ":s.set(l*m,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function an(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ut(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var xm={DEG2RAD:ds,RAD2DEG:ms,generateUUID:Mn,clamp:rt,euclideanModulo:kd,mapLinear:A0,inverseLerp:E0,lerp:_a,damp:T0,pingpong:C0,smoothstep:R0,smootherstep:P0,randInt:I0,randFloat:L0,randFloatSpread:D0,seededRandom:N0,degToRad:U0,radToDeg:F0,isPowerOfTwo:O0,ceilPowerOfTwo:z0,floorPowerOfTwo:B0,setQuaternionFromProperEuler:k0,normalize:ut,denormalize:an},Ce=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],p=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=p,e[t+1]=f,e[t+2]=m,e[t+3]=v;return}if(u!==v||l!==p||c!==f||h!==m){let g=1-o,d=l*p+c*f+h*m+u*v,y=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){let b=Math.sqrt(x),T=Math.atan2(b,d*y);g=Math.sin(g*T)/b,o=Math.sin(o*T)/b}let _=o*y;if(l=l*g+p*_,c=c*g+f*_,h=h*g+m*_,u=u*g+v*_,g===1-o){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],p=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*f-c*p,e[t+1]=l*m+h*p+c*u-o*f,e[t+2]=c*m+h*f+o*p-l*u,e[t+3]=h*m-o*u-l*p-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),p=l(n/2),f=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=p*h*u+c*f*m,this._y=c*f*u-p*h*m,this._z=c*h*m+p*f*u,this._w=c*h*u-p*f*m;break;case"YXZ":this._x=p*h*u+c*f*m,this._y=c*f*u-p*h*m,this._z=c*h*m-p*f*u,this._w=c*h*u+p*f*m;break;case"ZXY":this._x=p*h*u-c*f*m,this._y=c*f*u+p*h*m,this._z=c*h*m+p*f*u,this._w=c*h*u-p*f*m;break;case"ZYX":this._x=p*h*u-c*f*m,this._y=c*f*u+p*h*m,this._z=c*h*m-p*f*u,this._w=c*h*u+p*f*m;break;case"YZX":this._x=p*h*u+c*f*m,this._y=c*f*u+p*h*m,this._z=c*h*m-p*f*u,this._w=c*h*u-p*f*m;break;case"XZY":this._x=p*h*u-c*f*m,this._y=c*f*u-p*h*m,this._z=c*h*m+p*f*u,this._w=c*h*u+p*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],p=n+o+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=a*u+this._w*p,this._x=n*u+this._x*p,this._y=i*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ef.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ef.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qh.copy(this).projectOnVector(e),this.sub(Qh)}reflect(e){return this.sub(Qh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qh=new D,Ef=new kt,at=class s{constructor(e,t,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],m=n[8],v=i[0],g=i[3],d=i[6],y=i[1],x=i[4],_=i[7],b=i[2],T=i[5],E=i[8];return r[0]=a*v+o*y+l*b,r[3]=a*g+o*x+l*T,r[6]=a*d+o*_+l*E,r[1]=c*v+h*y+u*b,r[4]=c*g+h*x+u*T,r[7]=c*d+h*_+u*E,r[2]=p*v+f*y+m*b,r[5]=p*g+f*x+m*T,r[8]=p*d+f*_+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,p=o*l-h*r,f=c*r-a*l,m=t*u+n*p+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(o*n-i*a)*v,e[3]=p*v,e[4]=(h*t-i*l)*v,e[5]=(i*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(eu.makeScale(e,t)),this}rotate(e){return this.premultiply(eu.makeRotation(-e)),this}translate(e,t){return this.premultiply(eu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},eu=new at;function Vd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var V0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function ar(s,e){return new V0[s](e)}function fr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Hd(){let s=fr("canvas");return s.style.display="block",s}var Tf={};function pr(s){s in Tf||(Tf[s]=!0,console.warn(s))}function ym(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Cf=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rf=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function H0(){let s={enabled:!0,workingColorSpace:ki,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===bt&&(i.r=pi(i.r),i.g=pi(i.g),i.b=pi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(i.r=or(i.r),i.g=or(i.g),i.b=or(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===si?ur:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return pr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return pr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ki]:{primaries:e,whitePoint:n,transfer:ur,toXYZ:Cf,fromXYZ:Rf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:Cf,fromXYZ:Rf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),s}var gt=H0();function pi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function or(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ks,Ea=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ks===void 0&&(ks=fr("canvas")),ks.width=e.width,ks.height=e.height;let i=ks.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ks}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=pi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pi(t[n]/255)*255):t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},G0=0,Bn=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Mn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(tu(i[a].image)):r.push(tu(i[a]))}else r=tu(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function tu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ea.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var W0=0,nu=new D,It=class s extends Sn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=_n,i=_n,r=Ut,a=En,o=jt,l=Ln,c=s.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Mn(),this.name="",this.source=new Bn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(nu).x}get height(){return this.source.getSize(nu).y}get depth(){return this.source.getSize(nu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bi:e.x=e.x-Math.floor(e.x);break;case _n:e.x=e.x<0?0:1;break;case lr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bi:e.y=e.y-Math.floor(e.y);break;case _n:e.y=e.y<0?0:1;break;case lr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=Yo;It.DEFAULT_ANISOTROPY=1;var vt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],m=l[9],v=l[2],g=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,_=(f+1)/2,b=(d+1)/2,T=(h+p)/4,E=(u+v)/4,C=(m+g)/4;return x>_&&x>b?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=T/n,r=E/n):_>b?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=T/i,r=C/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=E/r,i=C/r),this.set(n,i,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-v)/y,this.z=(p-h)/y,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mr=class extends Sn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new It(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Bn(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends mr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gs=class extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},bc=class extends wn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new gs(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},gi=class extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sc=class extends wn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new gi(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Vt=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ll.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ll.copy(n.boundingBox)),Ll.applyMatrix4(e.matrixWorld),this.union(Ll)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ra),Dl.subVectors(this.max,ra),Vs.subVectors(e.a,ra),Hs.subVectors(e.b,ra),Gs.subVectors(e.c,ra),Ti.subVectors(Hs,Vs),Ci.subVectors(Gs,Hs),Qi.subVectors(Vs,Gs);let t=[0,-Ti.z,Ti.y,0,-Ci.z,Ci.y,0,-Qi.z,Qi.y,Ti.z,0,-Ti.x,Ci.z,0,-Ci.x,Qi.z,0,-Qi.x,-Ti.y,Ti.x,0,-Ci.y,Ci.x,0,-Qi.y,Qi.x,0];return!iu(t,Vs,Hs,Gs,Dl)||(t=[1,0,0,0,1,0,0,0,1],!iu(t,Vs,Hs,Gs,Dl))?!1:(Nl.crossVectors(Ti,Ci),t=[Nl.x,Nl.y,Nl.z],iu(t,Vs,Hs,Gs,Dl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new D,new D,new D,new D,new D,new D,new D,new D],Nn=new D,Ll=new Vt,Vs=new D,Hs=new D,Gs=new D,Ti=new D,Ci=new D,Qi=new D,ra=new D,Dl=new D,Nl=new D,es=new D;function iu(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){es.fromArray(s,r);let o=i.x*Math.abs(es.x)+i.y*Math.abs(es.y)+i.z*Math.abs(es.z),l=e.dot(es),c=t.dot(es),h=n.dot(es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var q0=new Vt,aa=new D,su=new D,Bt=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):q0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;aa.subVectors(e,this.center);let t=aa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(aa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(su.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(aa.copy(e.center).add(su)),this.expandByPoint(aa.copy(e.center).sub(su))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},oi=new D,ru=new D,Ul=new D,Ri=new D,au=new D,Fl=new D,ou=new D,vi=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ru.copy(e).add(t).multiplyScalar(.5),Ul.copy(t).sub(e).normalize(),Ri.copy(this.origin).sub(ru);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ul),o=Ri.dot(this.direction),l=-Ri.dot(Ul),c=Ri.lengthSq(),h=Math.abs(1-a*a),u,p,f,m;if(h>0)if(u=a*l-o,p=a*o-l,m=r*h,u>=0)if(p>=-m)if(p<=m){let v=1/h;u*=v,p*=v,f=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p<=-m?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=m?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ru).addScaledVector(Ul,p),f}intersectSphere(e,t){oi.subVectors(e.center,this.origin);let n=oi.dot(this.direction),i=oi.dot(oi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,i=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,i=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(o=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,i,r){au.subVectors(t,e),Fl.subVectors(n,e),ou.crossVectors(au,Fl);let a=this.direction.dot(ou),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ri.subVectors(this.origin,e);let l=o*this.direction.dot(Fl.crossVectors(Ri,Fl));if(l<0)return null;let c=o*this.direction.dot(au.cross(Ri));if(c<0||l+c>a)return null;let h=-o*Ri.dot(ou);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},st=class s{constructor(e,t,n,i,r,a,o,l,c,h,u,p,f,m,v,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,p,f,m,v,g)}set(e,t,n,i,r,a,o,l,c,h,u,p,f,m,v,g){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=p,d[3]=f,d[7]=m,d[11]=v,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ws.setFromMatrixColumn(e,0).length(),r=1/Ws.setFromMatrixColumn(e,1).length(),a=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=a*h,f=a*u,m=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=p-v*c,t[9]=-o*l,t[2]=v-p*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let p=l*h,f=l*u,m=c*h,v=c*u;t[0]=p+v*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=v+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*h,f=l*u,m=c*h,v=c*u;t[0]=p-v*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=v-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*h,f=a*u,m=o*h,v=o*u;t[0]=l*h,t[4]=m*c-f,t[8]=p*c+v,t[1]=l*u,t[5]=v*c+p,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,f=a*c,m=o*l,v=o*c;t[0]=l*h,t[4]=v-p*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+m,t[10]=p-v*u}else if(e.order==="XZY"){let p=a*l,f=a*c,m=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=p*u+v,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=v*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(X0,e,Y0)}lookAt(e,t,n){let i=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Pi.crossVectors(n,xn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Pi.crossVectors(n,xn)),Pi.normalize(),Ol.crossVectors(xn,Pi),i[0]=Pi.x,i[4]=Ol.x,i[8]=xn.x,i[1]=Pi.y,i[5]=Ol.y,i[9]=xn.y,i[2]=Pi.z,i[6]=Ol.z,i[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],m=n[2],v=n[6],g=n[10],d=n[14],y=n[3],x=n[7],_=n[11],b=n[15],T=i[0],E=i[4],C=i[8],S=i[12],w=i[1],L=i[5],F=i[9],H=i[13],Q=i[2],Y=i[6],j=i[10],me=i[14],Z=i[3],q=i[7],J=i[11],K=i[15];return r[0]=a*T+o*w+l*Q+c*Z,r[4]=a*E+o*L+l*Y+c*q,r[8]=a*C+o*F+l*j+c*J,r[12]=a*S+o*H+l*me+c*K,r[1]=h*T+u*w+p*Q+f*Z,r[5]=h*E+u*L+p*Y+f*q,r[9]=h*C+u*F+p*j+f*J,r[13]=h*S+u*H+p*me+f*K,r[2]=m*T+v*w+g*Q+d*Z,r[6]=m*E+v*L+g*Y+d*q,r[10]=m*C+v*F+g*j+d*J,r[14]=m*S+v*H+g*me+d*K,r[3]=y*T+x*w+_*Q+b*Z,r[7]=y*E+x*L+_*Y+b*q,r[11]=y*C+x*F+_*j+b*J,r[15]=y*S+x*H+_*me+b*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],p=e[10],f=e[14],m=e[3],v=e[7],g=e[11],d=e[15];return m*(+r*l*u-i*c*u-r*o*p+n*c*p+i*o*f-n*l*f)+v*(+t*l*f-t*c*p+r*a*p-i*a*f+i*c*h-r*l*h)+g*(+t*c*u-t*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+d*(-i*o*h-t*l*u+t*o*p+i*a*u-n*a*p+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],p=e[10],f=e[11],m=e[12],v=e[13],g=e[14],d=e[15],y=u*g*c-v*p*c+v*l*f-o*g*f-u*l*d+o*p*d,x=m*p*c-h*g*c-m*l*f+a*g*f+h*l*d-a*p*d,_=h*v*c-m*u*c+m*o*f-a*v*f-h*o*d+a*u*d,b=m*u*l-h*v*l-m*o*p+a*v*p+h*o*g-a*u*g,T=t*y+n*x+i*_+r*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return e[0]=y*E,e[1]=(v*p*r-u*g*r-v*i*f+n*g*f+u*i*d-n*p*d)*E,e[2]=(o*g*r-v*l*r+v*i*c-n*g*c-o*i*d+n*l*d)*E,e[3]=(u*l*r-o*p*r-u*i*c+n*p*c+o*i*f-n*l*f)*E,e[4]=x*E,e[5]=(h*g*r-m*p*r+m*i*f-t*g*f-h*i*d+t*p*d)*E,e[6]=(m*l*r-a*g*r-m*i*c+t*g*c+a*i*d-t*l*d)*E,e[7]=(a*p*r-h*l*r+h*i*c-t*p*c-a*i*f+t*l*f)*E,e[8]=_*E,e[9]=(m*u*r-h*v*r-m*n*f+t*v*f+h*n*d-t*u*d)*E,e[10]=(a*v*r-m*o*r+m*n*c-t*v*c-a*n*d+t*o*d)*E,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*f-t*o*f)*E,e[12]=b*E,e[13]=(h*v*i-m*u*i+m*n*p-t*v*p-h*n*g+t*u*g)*E,e[14]=(m*o*i-a*v*i-m*n*l+t*v*l+a*n*g-t*o*g)*E,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*p+t*o*p)*E,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,p=r*c,f=r*h,m=r*u,v=a*h,g=a*u,d=o*u,y=l*c,x=l*h,_=l*u,b=n.x,T=n.y,E=n.z;return i[0]=(1-(v+d))*b,i[1]=(f+_)*b,i[2]=(m-x)*b,i[3]=0,i[4]=(f-_)*T,i[5]=(1-(p+d))*T,i[6]=(g+y)*T,i[7]=0,i[8]=(m+x)*E,i[9]=(g-y)*E,i[10]=(1-(p+v))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Ws.set(i[0],i[1],i[2]).length(),a=Ws.set(i[4],i[5],i[6]).length(),o=Ws.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Un.copy(this);let c=1/r,h=1/a,u=1/o;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,t.setFromRotationMatrix(Un),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=dn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),p=(t+e)/(t-e),f=(n+i)/(n-i),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===dn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ps)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=dn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),p=-(t+e)/(t-e),f=-(n+i)/(n-i),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===dn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===ps)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ws=new D,Un=new st,X0=new D(0,0,0),Y0=new D(1,1,1),Pi=new D,Ol=new D,xn=new D,Pf=new st,If=new kt,fn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],p=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return If.setFromEuler(this),this.setFromQuaternion(If,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var vs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Z0=0,Lf=new D,qs=new kt,li=new st,zl=new D,oa=new D,J0=new D,K0=new kt,Df=new D(1,0,0),Nf=new D(0,1,0),Uf=new D(0,0,1),Ff={type:"added"},$0={type:"removed"},Xs={type:"childadded",child:null},lu={type:"childremoved",child:null},yt=class s extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new D,t=new fn,n=new kt,i=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new st},normalMatrix:{value:new at}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(Df,e)}rotateY(e){return this.rotateOnAxis(Nf,e)}rotateZ(e){return this.rotateOnAxis(Uf,e)}translateOnAxis(e,t){return Lf.copy(e).applyQuaternion(this.quaternion),this.position.add(Lf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Df,e)}translateY(e){return this.translateOnAxis(Nf,e)}translateZ(e){return this.translateOnAxis(Uf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?zl.copy(e):zl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(oa,zl,this.up):li.lookAt(zl,oa,this.up),this.quaternion.setFromRotationMatrix(li),i&&(li.extractRotation(i.matrixWorld),qs.setFromRotationMatrix(li),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ff),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($0),lu.child=e,this.dispatchEvent(lu),lu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ff),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,e,J0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,K0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),p=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};yt.DEFAULT_UP=new D(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new D,ci=new D,cu=new D,hi=new D,Ys=new D,Zs=new D,Of=new D,hu=new D,uu=new D,du=new D,fu=new vt,pu=new vt,mu=new vt,zn=class s{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Fn.subVectors(e,t),i.cross(Fn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Fn.subVectors(i,t),ci.subVectors(n,t),cu.subVectors(e,t);let a=Fn.dot(Fn),o=Fn.dot(ci),l=Fn.dot(cu),c=ci.dot(ci),h=ci.dot(cu),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-o*h)*p,m=(a*h-o*l)*p;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(a,hi.y),l.addScaledVector(o,hi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return fu.setScalar(0),pu.setScalar(0),mu.setScalar(0),fu.fromBufferAttribute(e,t),pu.fromBufferAttribute(e,n),mu.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(fu,r.x),a.addScaledVector(pu,r.y),a.addScaledVector(mu,r.z),a}static isFrontFacing(e,t,n,i){return Fn.subVectors(n,t),ci.subVectors(e,t),Fn.cross(ci).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Fn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Ys.subVectors(i,n),Zs.subVectors(r,n),hu.subVectors(e,n);let l=Ys.dot(hu),c=Zs.dot(hu);if(l<=0&&c<=0)return t.copy(n);uu.subVectors(e,i);let h=Ys.dot(uu),u=Zs.dot(uu);if(h>=0&&u<=h)return t.copy(i);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ys,a);du.subVectors(e,r);let f=Ys.dot(du),m=Zs.dot(du);if(m>=0&&f<=m)return t.copy(r);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Zs,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Of.subVectors(r,i),o=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(Of,o);let d=1/(g+v+p);return a=v*d,o=p*d,t.copy(n).addScaledVector(Ys,a).addScaledVector(Zs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_m={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Bl={h:0,s:0,l:0};function gu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=gt.workingColorSpace){if(e=kd(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=gu(a,r,e+1/3),this.g=gu(a,r,e),this.b=gu(a,r,e-1/3)}return gt.colorSpaceToWorking(this,i),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=_m[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return gt.workingToColorSpace(Kt.copy(this),e),Math.round(rt(Kt.r*255,0,255))*65536+Math.round(rt(Kt.g*255,0,255))*256+Math.round(rt(Kt.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(Kt.copy(this),t);let n=Kt.r,i=Kt.g,r=Kt.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=rn){gt.workingToColorSpace(Kt.copy(this),e);let t=Kt.r,n=Kt.g,i=Kt.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(Bl);let n=_a(Ii.h,Bl.h,t),i=_a(Ii.s,Bl.s,t),r=_a(Ii.l,Bl.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new We;We.NAMES=_m;var j0=0,Ht=class extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Mn(),this.name="",this.type="Material",this.blending=Oi,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sa,this.blendDst=wa,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Oi&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sa&&(n.blendSrc=this.blendSrc),this.blendDst!==wa&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Vn=class extends Ht{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Vr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},di=Q0();function Q0(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function un(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=rt(s,-65504,65504),di.floatView[0]=s;let e=di.uint32View[0],t=e>>23&511;return di.baseTable[t]+((e&8388607)>>di.shiftTable[t])}function va(s){let e=s>>10;return di.uint32View[0]=di.mantissaTable[di.offsetTable[e]+(s&1023)]+di.exponentTable[e],di.floatView[0]}var wc=class{static toHalfFloat(e){return un(e)}static fromHalfFloat(e){return va(e)}},zt=new D,kl=new Ce,e1=0,_t=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:e1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=dr,this.updateRanges=[],this.gpuType=on,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)kl.fromBufferAttribute(this,t),kl.applyMatrix3(e),this.setXY(t,kl.x,kl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=an(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=an(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=an(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=an(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=an(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dr&&(e.usage=this.usage),e}},Ac=class extends _t{constructor(e,t,n){super(new Int8Array(e),t,n)}},Ec=class extends _t{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Tc=class extends _t{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},Cc=class extends _t{constructor(e,t,n){super(new Int16Array(e),t,n)}},gr=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Rc=class extends _t{constructor(e,t,n){super(new Int32Array(e),t,n)}},vr=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Pc=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=va(this.array[e*this.itemSize]);return this.normalized&&(t=an(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=un(t),this}getY(e){let t=va(this.array[e*this.itemSize+1]);return this.normalized&&(t=an(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=un(t),this}getZ(e){let t=va(this.array[e*this.itemSize+2]);return this.normalized&&(t=an(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=un(t),this}getW(e){let t=va(this.array[e*this.itemSize+3]);return this.normalized&&(t=an(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=un(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.array[e+0]=un(t),this.array[e+1]=un(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array)),this.array[e+0]=un(t),this.array[e+1]=un(n),this.array[e+2]=un(i),this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array),r=ut(r,this.array)),this.array[e+0]=un(t),this.array[e+1]=un(n),this.array[e+2]=un(i),this.array[e+3]=un(r),this}},Ke=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}},t1=0,Rn=new st,vu=new yt,Js=new D,yn=new Vt,la=new Vt,qt=new D,ht=class s extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=Mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vd(e)?vr:gr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return vu.lookAt(e),vu.updateMatrix(),this.applyMatrix4(vu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];la.setFromBufferAttribute(o),this.morphTargetsRelative?(qt.addVectors(yn.min,la.min),yn.expandByPoint(qt),qt.addVectors(yn.max,la.max),yn.expandByPoint(qt)):(yn.expandByPoint(la.min),yn.expandByPoint(la.max))}yn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)qt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(qt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qt.fromBufferAttribute(o,c),l&&(Js.fromBufferAttribute(e,c),qt.add(Js)),i=Math.max(i,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new D,l[C]=new D;let c=new D,h=new D,u=new D,p=new Ce,f=new Ce,m=new Ce,v=new D,g=new D;function d(C,S,w){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,w),p.fromBufferAttribute(r,C),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,w),h.sub(c),u.sub(c),f.sub(p),m.sub(p);let L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(L),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(L),o[C].add(v),o[S].add(v),o[w].add(v),l[C].add(g),l[S].add(g),l[w].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,S=y.length;C<S;++C){let w=y[C],L=w.start,F=w.count;for(let H=L,Q=L+F;H<Q;H+=3)d(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let x=new D,_=new D,b=new D,T=new D;function E(C){b.fromBufferAttribute(i,C),T.copy(b);let S=o[C];x.copy(S),x.sub(b.multiplyScalar(b.dot(S))).normalize(),_.crossVectors(T,S);let L=_.dot(l[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,L)}for(let C=0,S=y.length;C<S;++C){let w=y[C],L=w.start,F=w.count;for(let H=L,Q=L+F;H<Q;H+=3)E(e.getX(H+0)),E(e.getX(H+1)),E(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let i=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let p=0,f=e.count;p<f;p+=3){let m=e.getX(p+0),v=e.getX(p+1),g=e.getX(p+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,f=t.count;p<f;p+=3)i.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),f=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let d=0;d<h;d++)p[m++]=c[f++]}return new _t(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=e(p,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zf=new st,ts=new vi,Vl=new Bt,Bf=new D,Hl=new D,Gl=new D,Wl=new D,xu=new D,ql=new D,kf=new D,Xl=new D,Lt=class extends yt{constructor(e=new ht,t=new Vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){ql.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(xu.fromBufferAttribute(u,e),a?ql.addScaledVector(xu,h):ql.addScaledVector(xu.sub(t),h))}t.add(ql)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vl.copy(n.boundingSphere),Vl.applyMatrix4(r),ts.copy(e.ray).recast(e.near),!(Vl.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Vl,Bf)===null||ts.origin.distanceToSquared(Bf)>(e.far-e.near)**2))&&(zf.copy(r).invert(),ts.copy(e.ray).applyMatrix4(zf),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=p.length;m<v;m++){let g=p[m],d=a[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,b=x;_<b;_+=3){let T=o.getX(_),E=o.getX(_+1),C=o.getX(_+2);i=Yl(this,d,e,n,c,h,u,T,E,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=m,d=v;g<d;g+=3){let y=o.getX(g),x=o.getX(g+1),_=o.getX(g+2);i=Yl(this,a,e,n,c,h,u,y,x,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=p.length;m<v;m++){let g=p[m],d=a[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,b=x;_<b;_+=3){let T=_,E=_+1,C=_+2;i=Yl(this,d,e,n,c,h,u,T,E,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,d=v;g<d;g+=3){let y=g,x=g+1,_=g+2;i=Yl(this,a,e,n,c,h,u,y,x,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function n1(s,e,t,n,i,r,a,o){let l;if(e.side===Qt?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===$n,o),l===null)return null;Xl.copy(o),Xl.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Xl);return c<t.near||c>t.far?null:{distance:c,point:Xl.clone(),object:s}}function Yl(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Hl),s.getVertexPosition(l,Gl),s.getVertexPosition(c,Wl);let h=n1(s,e,t,n,Hl,Gl,Wl,kf);if(h){let u=new D;zn.getBarycoord(kf,Hl,Gl,Wl,u),i&&(h.uv=zn.getInterpolatedAttribute(i,o,l,c,u,new Ce)),r&&(h.uv1=zn.getInterpolatedAttribute(r,o,l,c,u,new Ce)),a&&(h.normal=zn.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new D,materialIndex:0};zn.getNormal(Hl,Gl,Wl,p.normal),h.face=p,h.barycoord=u}return h}var Vi=class s extends ht{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],p=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2));function m(v,g,d,y,x,_,b,T,E,C,S){let w=_/E,L=b/C,F=_/2,H=b/2,Q=T/2,Y=E+1,j=C+1,me=0,Z=0,q=new D;for(let J=0;J<j;J++){let K=J*L-H;for(let ue=0;ue<Y;ue++){let de=ue*w-F;q[v]=de*y,q[g]=K*x,q[d]=Q,c.push(q.x,q.y,q.z),q[v]=0,q[g]=0,q[d]=T>0?1:-1,h.push(q.x,q.y,q.z),u.push(ue/E),u.push(1-J/C),me+=1}}for(let J=0;J<C;J++)for(let K=0;K<E;K++){let ue=p+K+Y*J,de=p+K+Y*(J+1),re=p+(K+1)+Y*(J+1),Me=p+(K+1)+Y*J;l.push(ue,de,Me),l.push(de,re,Me),Z+=6}o.addGroup(f,Z,S),f+=Z,p+=me}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ds(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function en(s){let e={};for(let t=0;t<s.length;t++){let n=Ds(s[t]);for(let i in n)e[i]=n[i]}return e}function i1(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Gd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var Wd={clone:Ds,merge:en},s1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,r1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends Ht{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=s1,this.fragmentShader=r1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=i1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},xs=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Li=new D,Vf=new Ce,Hf=new Ce,Nt=class extends xs{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ds*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,Vf,Hf),t.subVectors(Hf,Vf)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ds*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ks=-90,$s=1,Ta=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Nt(Ks,$s,e,t);i.layers=this.layers,this.add(i);let r=new Nt(Ks,$s,e,t);r.layers=this.layers,this.add(r);let a=new Nt(Ks,$s,e,t);a.layers=this.layers,this.add(a);let o=new Nt(Ks,$s,e,t);o.layers=this.layers,this.add(o);let l=new Nt(Ks,$s,e,t);l.layers=this.layers,this.add(l);let c=new Nt(Ks,$s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===dn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,p,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Hi=class extends It{constructor(e=[],t=ni,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ca=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Hi(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Vi(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:ei});r.uniforms.tEquirect.value=t;let a=new Lt(i,r),o=t.minFilter;return t.minFilter===En&&(t.minFilter=Ut),new Ta(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},fi=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},a1={type:"move"},ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),d=this._getHandJoint(c,v);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&p>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(a1)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ra=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new We(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Pa=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new We(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ia=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},_s=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=dr,this.updateRanges=[],this.version=0,this.uuid=Mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sn=new D,Gi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=an(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=an(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=an(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=an(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=an(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new _t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},xr=class extends Ht{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},js,ca=new D,Qs=new D,er=new D,tr=new Ce,ha=new Ce,Mm=new st,Zl=new D,ua=new D,Jl=new D,Gf=new Ce,yu=new Ce,Wf=new Ce,La=class extends yt{constructor(e=new xr){if(super(),this.isSprite=!0,this.type="Sprite",js===void 0){js=new ht;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _s(t,5);js.setIndex([0,1,2,0,2,3]),js.setAttribute("position",new Gi(n,3,0,!1)),js.setAttribute("uv",new Gi(n,2,3,!1))}this.geometry=js,this.material=e,this.center=new Ce(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qs.setFromMatrixScale(this.matrixWorld),Mm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),er.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qs.multiplyScalar(-er.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Kl(Zl.set(-.5,-.5,0),er,a,Qs,i,r),Kl(ua.set(.5,-.5,0),er,a,Qs,i,r),Kl(Jl.set(.5,.5,0),er,a,Qs,i,r),Gf.set(0,0),yu.set(1,0),Wf.set(1,1);let o=e.ray.intersectTriangle(Zl,ua,Jl,!1,ca);if(o===null&&(Kl(ua.set(-.5,.5,0),er,a,Qs,i,r),yu.set(0,1),o=e.ray.intersectTriangle(Zl,Jl,ua,!1,ca),o===null))return;let l=e.ray.origin.distanceTo(ca);l<e.near||l>e.far||t.push({distance:l,point:ca.clone(),uv:zn.getInterpolation(ca,Zl,ua,Jl,Gf,yu,Wf,new Ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Kl(s,e,t,n,i,r){tr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(ha.x=r*tr.x-i*tr.y,ha.y=i*tr.x+r*tr.y):ha.copy(tr),s.copy(e),s.x+=ha.x,s.y+=ha.y,s.applyMatrix4(Mm)}var $l=new D,qf=new D,Da=class extends yt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){$l.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo($l);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){$l.setFromMatrixPosition(e.matrixWorld),qf.setFromMatrixPosition(this.matrixWorld);let n=$l.distanceTo(qf)/e.zoom;t[0].object.visible=!0;let i,r;for(i=1,r=t.length;i<r;i++){let a=t[i].distance;if(t[i].object.visible&&(a-=a*t[i].hysteresis),n>=a)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},Xf=new D,Yf=new vt,Zf=new vt,o1=new D,Jf=new st,jl=new D,_u=new Bt,Kf=new st,Mu=new vi,Na=class extends Lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_c,this.bindMatrix=new st,this.bindMatrixInverse=new st,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jl),this.boundingBox.expandByPoint(jl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jl),this.boundingSphere.expandByPoint(jl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_u.copy(this.boundingSphere),_u.applyMatrix4(i),e.ray.intersectsSphere(_u)!==!1&&(Kf.copy(i).invert(),Mu.copy(e.ray).applyMatrix4(Kf),!(this.boundingBox!==null&&Mu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Mu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_c?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ed?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Yf.fromBufferAttribute(i.attributes.skinIndex,e),Zf.fromBufferAttribute(i.attributes.skinWeight,e),Xf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Zf.getComponent(r);if(a!==0){let o=Yf.getComponent(r);Jf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(o1.copy(Xf).applyMatrix4(Jf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},yr=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},bn=class extends It{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Xt,h=Xt,u,p){super(null,a,o,l,c,h,i,r,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$f=new st,l1=new st,Ua=class s{constructor(e=[],t=[]){this.uuid=Mn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new st)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new st;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:l1;$f.multiplyMatrices(o,t[r]),$f.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new bn(t,e,e,jt,on);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new yr),this.bones.push(a),this.boneInverses.push(new st().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},xi=class extends _t{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},nr=new st,jf=new st,Ql=[],Qf=new Vt,c1=new st,da=new Lt,fa=new Bt,Fa=class extends Lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,c1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),Qf.copy(e.boundingBox).applyMatrix4(nr),this.boundingBox.union(Qf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),fa.copy(e.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(n),e.ray.intersectsSphere(fa)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,nr),jf.multiplyMatrices(n,nr),da.matrixWorld=jf,da.raycast(e,Ql);for(let a=0,o=Ql.length;a<o;a++){let l=Ql[a];l.instanceId=r,l.object=this,t.push(l)}Ql.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new xi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new bn(new Float32Array(i*this.count),i,this.count,$o,on));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bu=new D,h1=new D,u1=new at,On=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=bu.subVectors(n,t).cross(h1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(bu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||u1.getNormalMatrix(e),i=this.coplanarPoint(bu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new Bt,d1=new Ce(.5,.5),ec=new D,yi=class{constructor(e=new On,t=new On,n=new On,i=new On,r=new On,a=new On){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=dn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],f=r[7],m=r[8],v=r[9],g=r[10],d=r[11],y=r[12],x=r[13],_=r[14],b=r[15];if(i[0].setComponents(c-a,f-h,d-m,b-y).normalize(),i[1].setComponents(c+a,f+h,d+m,b+y).normalize(),i[2].setComponents(c+o,f+u,d+v,b+x).normalize(),i[3].setComponents(c-o,f-u,d-v,b-x).normalize(),n)i[4].setComponents(l,p,g,_).normalize(),i[5].setComponents(c-l,f-p,d-g,b-_).normalize();else if(i[4].setComponents(c-l,f-p,d-g,b-_).normalize(),t===dn)i[5].setComponents(c+l,f+p,d+g,b+_).normalize();else if(t===ps)i[5].setComponents(l,p,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){ns.center.set(0,0,0);let t=d1.distanceTo(e.center);return ns.radius=.7071067811865476+t,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ec.x=i.normal.x>0?e.max.x:e.min.x,ec.y=i.normal.y>0?e.max.y:e.min.y,ec.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ec)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zn=new st,Jn=new yi,Oa=class s{constructor(){this.coordinateSystem=dn}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Zn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Jn.setFromProjectionMatrix(Zn,i.coordinateSystem,i.reversedDepth),Jn.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Zn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Jn.setFromProjectionMatrix(Zn,i.coordinateSystem,i.reversedDepth),Jn.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Zn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Jn.setFromProjectionMatrix(Zn,i.coordinateSystem,i.reversedDepth),Jn.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Zn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Jn.setFromProjectionMatrix(Zn,i.coordinateSystem,i.reversedDepth),Jn.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Zn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Jn.setFromProjectionMatrix(Zn,i.coordinateSystem,i.reversedDepth),Jn.containsPoint(e))return!0}return!1}clone(){return new s}};function Su(s,e){return s-e}function f1(s,e){return s.z-e.z}function p1(s,e){return e.z-s.z}var Ou=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},hn=new st,m1=new We(1,1,1),ep=new yi,g1=new Oa,tc=new Vt,is=new Bt,pa=new D,tp=new D,v1=new D,wu=new Ou,$t=new Lt,nc=[];function x1(s,e,t=0){let n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)e.setComponent(r+t,a,s.getComponent(r,a))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function ss(s,e){if(s.constructor!==e.constructor){let t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{let t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}var za=class extends Lt{constructor(e,t,n=t*2,i){super(new ht,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new bn(t,e,e,jt,on);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new bn(t,e,e,qr,ii);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new bn(t,e,e,jt,on);n.colorSpace=gt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let a=e.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),u=new _t(h,l,c);t.setAttribute(r,u)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new _t(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vt);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,hn),this.getBoundingBoxAt(r,tc).applyMatrix4(hn),e.union(tc)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,hn),this.getBoundingSphereAt(r,is).applyMatrix4(hn),e.union(is)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Su),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;hn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(m1.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Su),l=this._availableGeometryIds.shift(),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(i&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let u=t.getAttribute(h),p=n.getAttribute(h);x1(u,p,l);let f=u.itemSize;for(let m=u.count,v=c;m<v;m++){let g=l+m;for(let d=0;d<f;d++)p.setComponent(g,d,0)}p.needsUpdate=!0,p.addUpdateRange(l*f,c*f)}if(i){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let p=0;p<a.count;p++)r.setX(h+p,l+a.getX(p));for(let p=a.count,f=u;p<f;p++)r.setX(h+p,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:p}=c,f=r.index,m=f.array,v=e-u;for(let g=h;g<h+p;g++)m[g]=m[g]+v;f.array.copyWithin(t,h,h+p),f.addUpdateRange(t,p),c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=c,p=r.attributes;for(let f in p){let m=p[f],{array:v,itemSize:g}=m;v.copyWithin(e*g,h*g,(h+u)*g),m.addUpdateRange(e*g,u*g)}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart,this._nextIndexStart=r.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let r=new Vt,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(pa.fromBufferAttribute(o,h))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let r=new Bt;this.getBoundingBoxAt(e,tc),tc.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;a&&(u=a.getX(u)),pa.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(pa))}r.radius=Math.sqrt(l),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Su);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),r=new Int32Array(e);ss(this._multiDrawCounts,i),ss(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=e;let a=this._indirectTexture,o=this._matricesTexture,l=this._colorsTexture;a.dispose(),this._initIndirectTexture(),ss(a.image.data,this._indirectTexture.image.data),o.dispose(),this._initMatricesTexture(),ss(o.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),ss(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new ht,this._initializeGeometry(r));let a=this.geometry;r.index&&ss(r.index.array,a.index.array);for(let o in r.attributes)ss(r.attributes[o].array,a.attributes[o].array)}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,a=this.geometry;$t.material=this.material,$t.geometry.index=a.index,$t.geometry.attributes=a.attributes,$t.geometry.boundingBox===null&&($t.geometry.boundingBox=new Vt),$t.geometry.boundingSphere===null&&($t.geometry.boundingSphere=new Bt);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=i[c];$t.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,$t.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,$t.geometry.boundingBox),this.getBoundingSphereAt(c,$t.geometry.boundingSphere),$t.raycast(e,nc);for(let u=0,p=nc.length;u<p;u++){let f=nc[u];f.object=this,f.batchId=o,t.push(f)}nc.length=0}$t.material=null,$t.geometry.index=null,$t.geometry.attributes={},$t.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=i.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,p=this.perObjectFrustumCulled,f=this._indirectTexture,m=f.image.data,v=n.isArrayCamera?g1:ep;p&&!n.isArrayCamera&&(hn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),ep.setFromProjectionMatrix(hn,n.coordinateSystem,n.reversedDepth));let g=0;if(this.sortObjects){hn.copy(this.matrixWorld).invert(),pa.setFromMatrixPosition(n.matrixWorld).applyMatrix4(hn),tp.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(hn);for(let x=0,_=l.length;x<_;x++)if(l[x].visible&&l[x].active){let b=l[x].geometryIndex;this.getMatrixAt(x,hn),this.getBoundingSphereAt(b,is).applyMatrix4(hn);let T=!1;if(p&&(T=!v.intersectsSphere(is,n)),!T){let E=u[b],C=v1.subVectors(is.center,pa).dot(tp);wu.push(E.start,E.count,C,x)}}let d=wu.list,y=this.customSort;y===null?d.sort(r.transparent?p1:f1):y.call(this,d,n);for(let x=0,_=d.length;x<_;x++){let b=d[x];c[g]=b.start*o,h[g]=b.count,m[g]=b.index,g++}wu.reset()}else for(let d=0,y=l.length;d<y;d++)if(l[d].visible&&l[d].active){let x=l[d].geometryIndex,_=!1;if(p&&(this.getMatrixAt(d,hn),this.getBoundingSphereAt(x,is).applyMatrix4(hn),_=!v.intersectsSphere(is,n)),!_){let b=u[x];c[g]=b.start*o,h[g]=b.count,m[g]=d,g++}}f.needsUpdate=!0,this._multiDrawCount=g,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,r,a){this.onBeforeRender(e,null,i,r,a)}},Yt=class extends Ht{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ic=new D,Lc=new D,np=new st,ma=new vi,ic=new Bt,Au=new D,ip=new D,Hn=class extends yt{constructor(e=new ht,t=new Yt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ic.fromBufferAttribute(t,i-1),Lc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ic.distanceTo(Lc);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(i),ic.radius+=r,e.ray.intersectsSphere(ic)===!1)return;np.copy(i).invert(),ma.copy(e.ray).applyMatrix4(np);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=f,g=m-1;v<g;v+=c){let d=h.getX(v),y=h.getX(v+1),x=sc(this,e,ma,l,d,y,v);x&&t.push(x)}if(this.isLineLoop){let v=h.getX(m-1),g=h.getX(f),d=sc(this,e,ma,l,v,g,m-1);d&&t.push(d)}}else{let f=Math.max(0,a.start),m=Math.min(p.count,a.start+a.count);for(let v=f,g=m-1;v<g;v+=c){let d=sc(this,e,ma,l,v,v+1,v);d&&t.push(d)}if(this.isLineLoop){let v=sc(this,e,ma,l,m-1,f,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function sc(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Ic.fromBufferAttribute(o,i),Lc.fromBufferAttribute(o,r),t.distanceSqToSegment(Ic,Lc,Au,ip)>n)return;Au.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Au);if(!(c<e.near||c>e.far))return{distance:c,point:ip.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var sp=new D,rp=new D,An=class extends Hn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)sp.fromBufferAttribute(t,i),rp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+sp.distanceTo(rp);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ba=class extends Hn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},_r=class extends Ht{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ap=new st,zu=new vi,rc=new Bt,ac=new D,ka=class extends yt{constructor(e=new ht,t=new _r){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rc.copy(n.boundingSphere),rc.applyMatrix4(i),rc.radius+=r,e.ray.intersectsSphere(rc)===!1)return;ap.copy(i).invert(),zu.copy(e.ray).applyMatrix4(ap);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=p,v=f;m<v;m++){let g=c.getX(m);ac.fromBufferAttribute(u,g),op(ac,g,l,i,e,t,this)}}else{let p=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=p,v=f;m<v;m++)ac.fromBufferAttribute(u,m),op(ac,m,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function op(s,e,t,n,i,r,a){let o=zu.distanceSqToPoint(s);if(o<t){let l=new D;zu.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Va=class extends It{constructor(e,t,n,i,r=Ut,a=Ut,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}},Dc=class extends Va{constructor(e,t,n,i,r,a,o,l){super({},e,t,n,i,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},Nc=class extends It{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Xt,this.minFilter=Xt,this.generateMipmaps=!1,this.needsUpdate=!0}},Ms=class extends It{constructor(e,t,n,i,r,a,o,l,c,h,u,p){super(null,a,o,l,c,h,i,r,u,p),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Uc=class extends Ms{constructor(e,t,n,i,r,a){super(e,t,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=_n,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Fc=class extends Ms{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,ni),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},Oc=class extends It{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mr=class extends It{constructor(e,t,n=ii,i,r,a,o=Xt,l=Xt,c,h=fs,u=1){if(h!==fs&&h!==Ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},br=class extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ha=class s extends ht{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,p=t,f=2*u+p,m=n*2+r,v=i+1,g=new D,d=new D;for(let y=0;y<=m;y++){let x=0,_=0,b=0,T=0;if(y<=n){let S=y/n,w=S*Math.PI/2;_=-h-e*Math.cos(w),b=e*Math.sin(w),T=-e*Math.cos(w),x=S*u}else if(y<=n+r){let S=(y-n)/r;_=-h+S*t,b=e,T=0,x=u+S*p}else{let S=(y-n-r)/n,w=S*Math.PI/2;_=h+e*Math.sin(w),b=e*Math.cos(w),T=e*Math.sin(w),x=u+p+S*u}let E=Math.max(0,Math.min(1,x/f)),C=0;y===0?C=.5/i:y===m&&(C=-.5/i);for(let S=0;S<=i;S++){let w=S/i,L=w*Math.PI*2,F=Math.sin(L),H=Math.cos(L);d.x=-b*H,d.y=_,d.z=b*F,o.push(d.x,d.y,d.z),g.set(-b*H,T,b*F),g.normalize(),l.push(g.x,g.y,g.z),c.push(w+C,E)}if(y>0){let S=(y-1)*v;for(let w=0;w<i;w++){let L=S+w,F=S+w+1,H=y*v+w,Q=y*v+w+1;a.push(L,F,H),a.push(F,Q,H)}}}this.setIndex(a),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ga=class s extends ht{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new D,h=new Ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/e+1)/2,h.y=(a[p+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(o,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Sr=class s extends ht{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],p=[],f=[],m=0,v=[],g=n/2,d=0;y(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(p,3)),this.setAttribute("uv",new Ke(f,2));function y(){let _=new D,b=new D,T=0,E=(t-e)/n;for(let C=0;C<=r;C++){let S=[],w=C/r,L=w*(t-e)+e;for(let F=0;F<=i;F++){let H=F/i,Q=H*l+o,Y=Math.sin(Q),j=Math.cos(Q);b.x=L*Y,b.y=-w*n+g,b.z=L*j,u.push(b.x,b.y,b.z),_.set(Y,E,j).normalize(),p.push(_.x,_.y,_.z),f.push(H,1-w),S.push(m++)}v.push(S)}for(let C=0;C<i;C++)for(let S=0;S<r;S++){let w=v[S][C],L=v[S+1][C],F=v[S+1][C+1],H=v[S][C+1];(e>0||S!==0)&&(h.push(w,L,H),T+=3),(t>0||S!==r-1)&&(h.push(L,F,H),T+=3)}c.addGroup(d,T,0),d+=T}function x(_){let b=m,T=new Ce,E=new D,C=0,S=_===!0?e:t,w=_===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,g*w,0),p.push(0,w,0),f.push(.5,.5),m++;let L=m;for(let F=0;F<=i;F++){let Q=F/i*l+o,Y=Math.cos(Q),j=Math.sin(Q);E.x=S*j,E.y=g*w,E.z=S*Y,u.push(E.x,E.y,E.z),p.push(0,w,0),T.x=Y*.5+.5,T.y=j*.5*w+.5,f.push(T.x,T.y),m++}for(let F=0;F<i;F++){let H=b+F,Q=L+F;_===!0?h.push(Q,Q+1,H):h.push(Q+1,Q,H),C+=3}c.addGroup(d,C,_===!0?1:2),d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wr=class s extends Sr{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_i=class s extends ht{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let x=new D,_=new D,b=new D;for(let T=0;T<t.length;T+=3)f(t[T+0],x),f(t[T+1],_),f(t[T+2],b),l(x,_,b,y)}function l(y,x,_,b){let T=b+1,E=[];for(let C=0;C<=T;C++){E[C]=[];let S=y.clone().lerp(_,C/T),w=x.clone().lerp(_,C/T),L=T-C;for(let F=0;F<=L;F++)F===0&&C===T?E[C][F]=S:E[C][F]=S.clone().lerp(w,F/L)}for(let C=0;C<T;C++)for(let S=0;S<2*(T-C)-1;S++){let w=Math.floor(S/2);S%2===0?(p(E[C][w+1]),p(E[C+1][w]),p(E[C][w])):(p(E[C][w+1]),p(E[C+1][w+1]),p(E[C+1][w]))}}function c(y){let x=new D;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(y),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){let y=new D;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let _=g(y)/2/Math.PI+.5,b=d(y)/Math.PI+.5;a.push(_,1-b)}m(),u()}function u(){for(let y=0;y<a.length;y+=6){let x=a[y+0],_=a[y+2],b=a[y+4],T=Math.max(x,_,b),E=Math.min(x,_,b);T>.9&&E<.1&&(x<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),b<.2&&(a[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function f(y,x){let _=y*3;x.x=e[_+0],x.y=e[_+1],x.z=e[_+2]}function m(){let y=new D,x=new D,_=new D,b=new D,T=new Ce,E=new Ce,C=new Ce;for(let S=0,w=0;S<r.length;S+=9,w+=6){y.set(r[S+0],r[S+1],r[S+2]),x.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),T.set(a[w+0],a[w+1]),E.set(a[w+2],a[w+3]),C.set(a[w+4],a[w+5]),b.copy(y).add(x).add(_).divideScalar(3);let L=g(b);v(T,w+0,y,L),v(E,w+2,x,L),v(C,w+4,_,L)}}function v(y,x,_,b){b<0&&y.x===1&&(a[x]=y.x-1),_.x===0&&_.z===0&&(a[x]=b/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},Wa=class s extends _i{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},oc=new D,lc=new D,Eu=new D,cc=new zn,qa=class extends ht{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(ds*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),p={},f=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:v,b:g,c:d}=cc;if(v.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),d.fromBufferAttribute(o,c[2]),cc.getNormal(Eu),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(d.x*i)},${Math.round(d.y*i)},${Math.round(d.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let x=(y+1)%3,_=u[y],b=u[x],T=cc[h[y]],E=cc[h[x]],C=`${_}_${b}`,S=`${b}_${_}`;S in p&&p[S]?(Eu.dot(p[S].normal)<=r&&(f.push(T.x,T.y,T.z),f.push(E.x,E.y,E.z)),p[S]=null):C in p||(p[C]={index0:c[y],index1:c[x],normal:Eu.clone()})}}for(let m in p)if(p[m]){let{index0:v,index1:g}=p[m];oc.fromBufferAttribute(o,v),lc.fromBufferAttribute(o,g),f.push(oc.x,oc.y,oc.z),f.push(lc.x,lc.y,lc.z)}this.setAttribute("position",new Ke(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],p=n[i+1]-h,f=(a-h)/p;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new Ce:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,i=[],r=[],a=[],o=new D,l=new st;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(rt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(rt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},bs=class extends mn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ce){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xa=class extends bs{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function qd(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;p*=h,f*=h,i(a,o,p,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var hc=new D,Tu=new qd,Cu=new qd,Ru=new qd,Ya=class extends mn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new D){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(hc.subVectors(i[0],i[1]).add(i[0]),c=hc);let u=i[o%r],p=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(hc.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=hc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(p),f),g=Math.pow(p.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Tu.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,m,v,g),Cu.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,m,v,g),Ru.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Tu.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),Cu.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),Ru.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(Tu.calc(l),Cu.calc(l),Ru.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new D().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lp(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function y1(s,e){let t=1-s;return t*t*e}function _1(s,e){return 2*(1-s)*s*e}function M1(s,e){return s*s*e}function Ma(s,e,t,n){return y1(s,e)+_1(s,t)+M1(s,n)}function b1(s,e){let t=1-s;return t*t*t*e}function S1(s,e){let t=1-s;return 3*t*t*s*e}function w1(s,e){return 3*(1-s)*s*s*e}function A1(s,e){return s*s*s*e}function ba(s,e,t,n,i){return b1(s,e)+S1(s,t)+w1(s,n)+A1(s,i)}var Ar=class extends mn{constructor(e=new Ce,t=new Ce,n=new Ce,i=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ce){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ba(e,i.x,r.x,a.x,o.x),ba(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Za=class extends mn{constructor(e=new D,t=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new D){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ba(e,i.x,r.x,a.x,o.x),ba(e,i.y,r.y,a.y,o.y),ba(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Er=class extends mn{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends mn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tr=class extends mn{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Ma(e,i.x,r.x,a.x),Ma(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cr=class extends mn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Ma(e,i.x,r.x,a.x),Ma(e,i.y,r.y,a.y),Ma(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rr=class extends mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(lp(o,l.x,c.x,h.x,u.x),lp(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ce().fromArray(i))}return this}},zc=Object.freeze({__proto__:null,ArcCurve:Xa,CatmullRomCurve3:Ya,CubicBezierCurve:Ar,CubicBezierCurve3:Za,EllipseCurve:bs,LineCurve:Er,LineCurve3:Ja,QuadraticBezierCurve:Tr,QuadraticBezierCurve3:Cr,SplineCurve:Rr}),Ka=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new zc[i.type]().fromJSON(i))}return this}},Ss=class extends Ka{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Er(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Tr(this.currentPoint.clone(),new Ce(e,t),new Ce(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new Ar(this.currentPoint.clone(),new Ce(e,t),new Ce(n,i),new Ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Rr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new bs(e,t,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Kn=class extends Ss{constructor(e){super(e),this.uuid=Mn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ss().fromJSON(i))}return this}};function E1(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=bm(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=I1(s,e,r,t)),s.length>80*t){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let p=t;p<i;p+=t){let f=s[p],m=s[p+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return $a(r,a,t,o,l,c,0),a}function bm(s,e,t,n,i){let r;if(i===H1(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=cp(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=cp(a/n|0,s[a],s[a+1],r);return r&&Pr(r,r.next)&&(Qa(r),r=r.next),r}function ws(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Pr(t,t.next)||Pt(t.prev,t,t.next)===0)){if(Qa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $a(s,e,t,n,i,r,a){if(!s)return;!a&&r&&F1(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?C1(s,n,i,r):T1(s)){e.push(l.i,s.i,c.i),Qa(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=R1(ws(s),e),$a(s,e,t,n,i,r,2)):a===2&&P1(s,e,t,n,i,r):$a(ws(s),e,t,n,i,r,1);break}}}function T1(s){let e=s.prev,t=s,n=s.next;if(Pt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),p=Math.max(i,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=p&&m.y>=u&&m.y<=f&&xa(i,o,r,l,a,c,m.x,m.y)&&Pt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function C1(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Pt(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,p=a.y,f=Math.min(o,l,c),m=Math.min(h,u,p),v=Math.max(o,l,c),g=Math.max(h,u,p),d=Bu(f,m,e,t,n),y=Bu(v,g,e,t,n),x=s.prevZ,_=s.nextZ;for(;x&&x.z>=d&&_&&_.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&xa(o,h,l,u,c,p,x.x,x.y)&&Pt(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=v&&_.y>=m&&_.y<=g&&_!==i&&_!==a&&xa(o,h,l,u,c,p,_.x,_.y)&&Pt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=d;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&xa(o,h,l,u,c,p,x.x,x.y)&&Pt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=m&&_.y<=g&&_!==i&&_!==a&&xa(o,h,l,u,c,p,_.x,_.y)&&Pt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function R1(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Pr(n,i)&&wm(n,t,t.next,i)&&ja(n,i)&&ja(i,n)&&(e.push(n.i,t.i,i.i),Qa(t),Qa(t.next),t=s=i),t=t.next}while(t!==s);return ws(t)}function P1(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&B1(a,o)){let l=Am(a,o);a=ws(a,a.next),l=ws(l,l.next),$a(a,e,t,n,i,r,0),$a(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function I1(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=bm(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(z1(c))}i.sort(L1);for(let r=0;r<i.length;r++)t=D1(i[r],t);return t}function L1(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function D1(s,e){let t=N1(s,e);if(!t)return e;let n=Am(t,s);return ws(n,n.next),ws(t,t.next)}function N1(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(Pr(s,t))return t;do{if(Pr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Sm(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);ja(t,s)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&U1(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function U1(s,e){return Pt(s.prev,s,e.prev)<0&&Pt(e.next,s,s.next)<0}function F1(s,e,t,n){let i=s;do i.z===0&&(i.z=Bu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,O1(i)}function O1(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function Bu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function z1(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Sm(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function xa(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&Sm(s,e,t,n,i,r,a,o)}function B1(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!k1(s,e)&&(ja(s,e)&&ja(e,s)&&V1(s,e)&&(Pt(s.prev,s,e.prev)||Pt(s,e.prev,e))||Pr(s,e)&&Pt(s.prev,s,s.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Pr(s,e){return s.x===e.x&&s.y===e.y}function wm(s,e,t,n){let i=dc(Pt(s,e,t)),r=dc(Pt(s,e,n)),a=dc(Pt(t,n,s)),o=dc(Pt(t,n,e));return!!(i!==r&&a!==o||i===0&&uc(s,t,e)||r===0&&uc(s,n,e)||a===0&&uc(t,s,n)||o===0&&uc(t,e,n))}function uc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function dc(s){return s>0?1:s<0?-1:0}function k1(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&wm(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ja(s,e){return Pt(s.prev,s,s.next)<0?Pt(s,e,s.next)>=0&&Pt(s,s.prev,e)>=0:Pt(s,e,s.prev)<0||Pt(s,s.next,e)<0}function V1(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Am(s,e){let t=ku(s.i,s.x,s.y),n=ku(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function cp(s,e,t,n){let i=ku(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Qa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ku(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function H1(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Vu=class{static triangulate(e,t,n=2){return E1(e,t,n)}},Pn=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];hp(e),up(n,e);let a=e.length;t.forEach(hp);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,up(n,t[l]);let o=Vu.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function hp(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function up(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var eo=class s extends ht{constructor(e=new Kn([new Ce(.5,.5),new Ce(-.5,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ke(i,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:G1,x,_=!1,b,T,E,C;d&&(x=d.getSpacedPoints(h),_=!0,p=!1,b=d.computeFrenetFrames(h,!1),T=new D,E=new D,C=new D),p||(g=0,f=0,m=0,v=0);let S=o.extractPoints(c),w=S.shape,L=S.holes;if(!Pn.isClockWise(w)){w=w.reverse();for(let ge=0,le=L.length;ge<le;ge++){let pe=L[ge];Pn.isClockWise(pe)&&(L[ge]=pe.reverse())}}function H(ge){let pe=10000000000000001e-36,B=ge[0];for(let ie=1;ie<=ge.length;ie++){let ae=ie%ge.length,ce=ge[ae],be=ce.x-B.x,_e=ce.y-B.y,A=be*be+_e*_e,M=Math.max(Math.abs(ce.x),Math.abs(ce.y),Math.abs(B.x),Math.abs(B.y)),U=pe*M*M;if(A<=U){ge.splice(ae,1),ie--;continue}B=ce}}H(w),L.forEach(H);let Q=L.length,Y=w;for(let ge=0;ge<Q;ge++){let le=L[ge];w=w.concat(le)}function j(ge,le,pe){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),ge.clone().addScaledVector(le,pe)}let me=w.length;function Z(ge,le,pe){let B,ie,ae,ce=ge.x-le.x,be=ge.y-le.y,_e=pe.x-ge.x,A=pe.y-ge.y,M=ce*ce+be*be,U=ce*A-be*_e;if(Math.abs(U)>Number.EPSILON){let X=Math.sqrt(M),se=Math.sqrt(_e*_e+A*A),W=le.x-be/X,fe=le.y+ce/X,te=pe.x-A/se,De=pe.y+_e/se,Ae=((te-W)*A-(De-fe)*_e)/(ce*A-be*_e);B=W+ce*Ae-ge.x,ie=fe+be*Ae-ge.y;let ve=B*B+ie*ie;if(ve<=2)return new Ce(B,ie);ae=Math.sqrt(ve/2)}else{let X=!1;ce>Number.EPSILON?_e>Number.EPSILON&&(X=!0):ce<-Number.EPSILON?_e<-Number.EPSILON&&(X=!0):Math.sign(be)===Math.sign(A)&&(X=!0),X?(B=-be,ie=ce,ae=Math.sqrt(M)):(B=ce,ie=be,ae=Math.sqrt(M/2))}return new Ce(B/ae,ie/ae)}let q=[];for(let ge=0,le=Y.length,pe=le-1,B=ge+1;ge<le;ge++,pe++,B++)pe===le&&(pe=0),B===le&&(B=0),q[ge]=Z(Y[ge],Y[pe],Y[B]);let J=[],K,ue=q.concat();for(let ge=0,le=Q;ge<le;ge++){let pe=L[ge];K=[];for(let B=0,ie=pe.length,ae=ie-1,ce=B+1;B<ie;B++,ae++,ce++)ae===ie&&(ae=0),ce===ie&&(ce=0),K[B]=Z(pe[B],pe[ae],pe[ce]);J.push(K),ue=ue.concat(K)}let de;if(g===0)de=Pn.triangulateShape(Y,L);else{let ge=[],le=[];for(let pe=0;pe<g;pe++){let B=pe/g,ie=f*Math.cos(B*Math.PI/2),ae=m*Math.sin(B*Math.PI/2)+v;for(let ce=0,be=Y.length;ce<be;ce++){let _e=j(Y[ce],q[ce],ae);we(_e.x,_e.y,-ie),B===0&&ge.push(_e)}for(let ce=0,be=Q;ce<be;ce++){let _e=L[ce];K=J[ce];let A=[];for(let M=0,U=_e.length;M<U;M++){let X=j(_e[M],K[M],ae);we(X.x,X.y,-ie),B===0&&A.push(X)}B===0&&le.push(A)}}de=Pn.triangulateShape(ge,le)}let re=de.length,Me=m+v;for(let ge=0;ge<me;ge++){let le=p?j(w[ge],ue[ge],Me):w[ge];_?(E.copy(b.normals[0]).multiplyScalar(le.x),T.copy(b.binormals[0]).multiplyScalar(le.y),C.copy(x[0]).add(E).add(T),we(C.x,C.y,C.z)):we(le.x,le.y,0)}for(let ge=1;ge<=h;ge++)for(let le=0;le<me;le++){let pe=p?j(w[le],ue[le],Me):w[le];_?(E.copy(b.normals[ge]).multiplyScalar(pe.x),T.copy(b.binormals[ge]).multiplyScalar(pe.y),C.copy(x[ge]).add(E).add(T),we(C.x,C.y,C.z)):we(pe.x,pe.y,u/h*ge)}for(let ge=g-1;ge>=0;ge--){let le=ge/g,pe=f*Math.cos(le*Math.PI/2),B=m*Math.sin(le*Math.PI/2)+v;for(let ie=0,ae=Y.length;ie<ae;ie++){let ce=j(Y[ie],q[ie],B);we(ce.x,ce.y,u+pe)}for(let ie=0,ae=L.length;ie<ae;ie++){let ce=L[ie];K=J[ie];for(let be=0,_e=ce.length;be<_e;be++){let A=j(ce[be],K[be],B);_?we(A.x,A.y+x[h-1].y,x[h-1].x+pe):we(A.x,A.y,u+pe)}}}G(),$();function G(){let ge=i.length/3;if(p){let le=0,pe=me*le;for(let B=0;B<re;B++){let ie=de[B];Ue(ie[2]+pe,ie[1]+pe,ie[0]+pe)}le=h+g*2,pe=me*le;for(let B=0;B<re;B++){let ie=de[B];Ue(ie[0]+pe,ie[1]+pe,ie[2]+pe)}}else{for(let le=0;le<re;le++){let pe=de[le];Ue(pe[2],pe[1],pe[0])}for(let le=0;le<re;le++){let pe=de[le];Ue(pe[0]+me*h,pe[1]+me*h,pe[2]+me*h)}}n.addGroup(ge,i.length/3-ge,0)}function $(){let ge=i.length/3,le=0;xe(Y,le),le+=Y.length;for(let pe=0,B=L.length;pe<B;pe++){let ie=L[pe];xe(ie,le),le+=ie.length}n.addGroup(ge,i.length/3-ge,1)}function xe(ge,le){let pe=ge.length;for(;--pe>=0;){let B=pe,ie=pe-1;ie<0&&(ie=ge.length-1);for(let ae=0,ce=h+g*2;ae<ce;ae++){let be=me*ae,_e=me*(ae+1),A=le+B+be,M=le+ie+be,U=le+ie+_e,X=le+B+_e;$e(A,M,U,X)}}}function we(ge,le,pe){l.push(ge),l.push(le),l.push(pe)}function Ue(ge,le,pe){Xe(ge),Xe(le),Xe(pe);let B=i.length/3,ie=y.generateTopUV(n,i,B-3,B-2,B-1);N(ie[0]),N(ie[1]),N(ie[2])}function $e(ge,le,pe,B){Xe(ge),Xe(le),Xe(B),Xe(le),Xe(pe),Xe(B);let ie=i.length/3,ae=y.generateSideWallUV(n,i,ie-6,ie-3,ie-2,ie-1);N(ae[0]),N(ae[1]),N(ae[3]),N(ae[1]),N(ae[2]),N(ae[3])}function Xe(ge){i.push(l[ge*3+0]),i.push(l[ge*3+1]),i.push(l[ge*3+2])}function N(ge){r.push(ge.x),r.push(ge.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return W1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new zc[i.type]().fromJSON(i)),new s(n,e.options)}},G1={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new Ce(r,a),new Ce(o,l),new Ce(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],p=e[i*3],f=e[i*3+1],m=e[i*3+2],v=e[r*3],g=e[r*3+1],d=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ce(a,1-l),new Ce(c,1-u),new Ce(p,1-m),new Ce(v,1-d)]:[new Ce(o,1-l),new Ce(h,1-u),new Ce(f,1-m),new Ce(g,1-d)]}};function W1(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var to=class s extends _i{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},no=class s extends ht{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=rt(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new D,p=new Ce,f=new D,m=new D,v=new D,g=0,d=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,d=e[y+1].y-e[y].y,f.x=d*1,f.y=-g,f.z=d*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:g=e[y+1].x-e[y].x,d=e[y+1].y-e[y].y,f.x=d*1,f.y=-g,f.z=d*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let y=0;y<=t;y++){let x=n+y*h*i,_=Math.sin(x),b=Math.cos(x);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*_,u.y=e[T].y,u.z=e[T].x*b,a.push(u.x,u.y,u.z),p.x=y/t,p.y=T/(e.length-1),o.push(p.x,p.y);let E=l[3*T+0]*_,C=l[3*T+1],S=l[3*T+0]*b;c.push(E,C,S)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let _=x+y*e.length,b=_,T=_+e.length,E=_+e.length+1,C=_+1;r.push(b,T,C),r.push(E,C,T)}this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("uv",new Ke(o,2)),this.setAttribute("normal",new Ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Ir=class s extends _i{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},As=class s extends ht{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,p=t/l,f=[],m=[],v=[],g=[];for(let d=0;d<h;d++){let y=d*p-a;for(let x=0;x<c;x++){let _=x*u-r;m.push(_,-y,0),v.push(0,0,1),g.push(x/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<o;y++){let x=y+c*d,_=y+c*(d+1),b=y+1+c*(d+1),T=y+1+c*d;f.push(x,_,T),f.push(_,b,T)}this.setIndex(f),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},io=class s extends ht{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=e,p=(t-e)/i,f=new D,m=new Ce;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){let d=r+g/n*a;f.x=u*Math.cos(d),f.y=u*Math.sin(d),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=p}for(let v=0;v<i;v++){let g=v*(n+1);for(let d=0;d<n;d++){let y=d+g,x=y,_=y+n+1,b=y+n+2,T=y+1;o.push(x,_,T),o.push(_,b,T)}}this.setIndex(o),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},so=class s extends ht{constructor(e=new Kn([new Ce(0,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ke(i,3)),this.setAttribute("normal",new Ke(r,3)),this.setAttribute("uv",new Ke(a,2));function c(h){let u=i.length/3,p=h.extractPoints(t),f=p.shape,m=p.holes;Pn.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,d=m.length;g<d;g++){let y=m[g];Pn.isClockWise(y)===!0&&(m[g]=y.reverse())}let v=Pn.triangulateShape(f,m);for(let g=0,d=m.length;g<d;g++){let y=m[g];f=f.concat(y)}for(let g=0,d=f.length;g<d;g++){let y=f[g];i.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,d=v.length;g<d;g++){let y=v[g],x=y[0]+u,_=y[1]+u,b=y[2]+u;n.push(x,_,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return q1(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function q1(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Lr=class s extends ht{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,p=new D,f=[],m=[],v=[],g=[];for(let d=0;d<=n;d++){let y=[],x=d/n,_=0;d===0&&a===0?_=.5/t:d===n&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let T=b/t;u.x=-e*Math.cos(i+T*r)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(i+T*r)*Math.sin(a+x*o),m.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),g.push(T+_,1-x),y.push(c++)}h.push(y)}for(let d=0;d<n;d++)for(let y=0;y<t;y++){let x=h[d][y+1],_=h[d][y],b=h[d+1][y],T=h[d+1][y+1];(d!==0||a>0)&&f.push(x,_,T),(d!==n-1||l<Math.PI)&&f.push(_,b,T)}this.setIndex(f),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ro=class s extends _i{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ao=class s extends ht{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new D,u=new D,p=new D;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){let v=m/i*r,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(v),u.y=(e+t*Math.cos(g))*Math.sin(v),u.z=t*Math.sin(g),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(m/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){let v=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,d=(i+1)*(f-1)+m,y=(i+1)*f+m;a.push(v,g,y),a.push(g,d,y)}this.setIndex(a),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},oo=class s extends ht{constructor(e=1,t=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new D,p=new D,f=new D,m=new D,v=new D,g=new D,d=new D;for(let x=0;x<=n;++x){let _=x/n*r*Math.PI*2;y(_,r,a,e,f),y(_+.01,r,a,e,m),g.subVectors(m,f),d.addVectors(m,f),v.crossVectors(g,d),d.crossVectors(v,g),v.normalize(),d.normalize();for(let b=0;b<=i;++b){let T=b/i*Math.PI*2,E=-t*Math.cos(T),C=t*Math.sin(T);u.x=f.x+(E*d.x+C*v.x),u.y=f.y+(E*d.y+C*v.y),u.z=f.z+(E*d.z+C*v.z),l.push(u.x,u.y,u.z),p.subVectors(u,f).normalize(),c.push(p.x,p.y,p.z),h.push(x/n),h.push(b/i)}}for(let x=1;x<=n;x++)for(let _=1;_<=i;_++){let b=(i+1)*(x-1)+(_-1),T=(i+1)*x+(_-1),E=(i+1)*x+_,C=(i+1)*(x-1)+_;o.push(b,T,C),o.push(T,E,C)}this.setIndex(o),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(h,2));function y(x,_,b,T,E){let C=Math.cos(x),S=Math.sin(x),w=b/_*x,L=Math.cos(w);E.x=T*(2+L)*.5*C,E.y=T*(2+L)*S*.5,E.z=T*Math.sin(w)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},lo=class s extends ht{constructor(e=new Cr(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new Ce,h=new D,u=[],p=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(p,3)),this.setAttribute("uv",new Ke(f,2));function v(){for(let x=0;x<t;x++)g(x);g(r===!1?t:0),y(),d()}function g(x){h=e.getPointAt(x/t,h);let _=a.normals[x],b=a.binormals[x];for(let T=0;T<=i;T++){let E=T/i*Math.PI*2,C=Math.sin(E),S=-Math.cos(E);l.x=S*_.x+C*b.x,l.y=S*_.y+C*b.y,l.z=S*_.z+C*b.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function d(){for(let x=1;x<=t;x++)for(let _=1;_<=i;_++){let b=(i+1)*(x-1)+(_-1),T=(i+1)*x+(_-1),E=(i+1)*x+_,C=(i+1)*(x-1)+_;m.push(b,T,C),m.push(T,E,C)}}function y(){for(let x=0;x<=t;x++)for(let _=0;_<=i;_++)c.x=x/t,c.y=_/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new zc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},co=class extends ht{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new D,r=new D;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],p=u.start,f=u.count;for(let m=p,v=p+f;m<v;m+=3)for(let g=0;g<3;g++){let d=o.getX(m+g),y=o.getX(m+(g+1)%3);i.fromBufferAttribute(a,d),r.fromBufferAttribute(a,y),dp(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),dp(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ke(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function dp(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var fp=Object.freeze({__proto__:null,BoxGeometry:Vi,CapsuleGeometry:Ha,CircleGeometry:Ga,ConeGeometry:wr,CylinderGeometry:Sr,DodecahedronGeometry:Wa,EdgesGeometry:qa,ExtrudeGeometry:eo,IcosahedronGeometry:to,LatheGeometry:no,OctahedronGeometry:Ir,PlaneGeometry:As,PolyhedronGeometry:_i,RingGeometry:io,ShapeGeometry:so,SphereGeometry:Lr,TetrahedronGeometry:ro,TorusGeometry:ao,TorusKnotGeometry:oo,TubeGeometry:lo,WireframeGeometry:co}),ho=class extends Ht{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new We(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},uo=class extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dr=class extends Ht{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bi,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fo=class extends Dr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},po=class extends Ht{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new We(16777215),this.specular=new We(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bi,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Vr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mo=class extends Ht{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new We(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bi,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},go=class extends Ht{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bi,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},vo=class extends Ht{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bi,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Vr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nr=class extends Ht{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ur=class extends Ht{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},xo=class extends Ht{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new We(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bi,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}},yo=class extends Yt{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function us(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Em(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Tm(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Hu(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function Xd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}function X1(s,e,t,n,i=30){let r=s.clone();r.name=e;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],p=[];for(let f=0;f<c.times.length;++f){let m=c.times[f]*i;if(!(m<t||m>=n)){u.push(c.times[f]);for(let v=0;v<h;++v)p.push(c.values[f*h+v])}}u.length!==0&&(c.times=us(u,c.times.constructor),c.values=us(p,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function Y1(s,e=0,t=s,n=30){n<=0&&(n=30);let i=t.tracks.length,r=e/n;for(let a=0;a<i;++a){let o=t.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(d){return d.name===o.name&&d.ValueTypeName===l});if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let p=0,f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(p=f/3);let m=o.times.length-1,v;if(r<=o.times[0]){let d=h,y=u-h;v=o.values.slice(d,y)}else if(r>=o.times[m]){let d=m*u+h,y=d+u-h;v=o.values.slice(d,y)}else{let d=o.createInterpolant(),y=h,x=u-h;d.evaluate(r),v=d.resultBuffer.slice(y,x)}l==="quaternion"&&new kt().fromArray(v).normalize().conjugate().toArray(v);let g=c.times.length;for(let d=0;d<g;++d){let y=d*f+p;if(l==="quaternion")kt.multiplyQuaternionsFlat(c.values,y,v,0,c.values,y);else{let x=f-p*2;for(let _=0;_<x;++_)c.values[y+_]-=v[_]}}}return s.blendMode=kh,s}var Bc=class{static convertArray(e,t){return us(e,t)}static isTypedArray(e){return Em(e)}static getKeyframeOrder(e){return Tm(e)}static sortedArray(e,t,n){return Hu(e,t,n)}static flattenJSON(e,t,n,i){Xd(e,t,n,i)}static subclip(e,t,n,i,r=30){return X1(e,t,n,i,r)}static makeClipAdditive(e,t=0,n=e,i=30){return Y1(e,t,n,i)}},Wi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_o=class extends Wi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ui,endingEnd:Ui}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fi:r=e,o=2*t-n;break;case hr:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fi:a=e,l=2*n-t;break;case hr:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),v=m*m,g=v*m,d=-p*g+2*p*v-p*m,y=(1+p)*g+(-1.5-2*p)*v+(-.5+p)*m+1,x=(-1-f)*g+(1.5+f)*v+.5*m,_=f*g-f*v;for(let b=0;b!==o;++b)r[b]=d*a[h+b]+y*a[c+b]+x*a[l+b]+_*a[u+b];return r}},Fr=class extends Wi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*u+a[l+p]*h;return r}},Mo=class extends Wi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ln=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=us(t,this.TimeBufferType),this.values=us(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:us(e.times,Array),values:us(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _o(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case cr:t=this.InterpolantFactoryMethodDiscrete;break;case Aa:t=this.InterpolantFactoryMethodLinear;break;case ya:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return Aa;case this.InterpolantFactoryMethodSmooth:return ya}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Em(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ya,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,p=u-n,f=u+n;for(let m=0;m!==n;++m){let v=t[u+m];if(v!==t[p+m]||v!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,p=a*n;for(let f=0;f!==n;++f)t[p+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=Aa;var jn=class extends ln{constructor(e,t,n){super(e,t,n)}};jn.prototype.ValueTypeName="bool";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=cr;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Or=class extends ln{constructor(e,t,n,i){super(e,t,n,i)}};Or.prototype.ValueTypeName="color";var qi=class extends ln{constructor(e,t,n,i){super(e,t,n,i)}};qi.prototype.ValueTypeName="number";var bo=class extends Wi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)kt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Xi=class extends ln{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new bo(this.times,this.values,this.getValueSize(),e)}};Xi.prototype.ValueTypeName="quaternion";Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qn=class extends ln{constructor(e,t,n){super(e,t,n)}};Qn.prototype.ValueTypeName="string";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=cr;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends ln{constructor(e,t,n,i){super(e,t,n,i)}};Yi.prototype.ValueTypeName="vector";var Zi=class{constructor(e="",t=-1,n=[],i=Cl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Mn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(J1(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(ln.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Tm(l);l=Hu(l,1,h),c=Hu(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new qi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],p=i[u];p||(i[u]=p=[]),p.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,p,f,m,v){if(f.length!==0){let g=[],d=[];Xd(f,g,d,m),g.length!==0&&v.push(new u(p,g,d))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let p=c[u].keys;if(!(!p||p.length===0))if(p[0].morphTargets){let f={},m;for(m=0;m<p.length;m++)if(p[m].morphTargets)for(let v=0;v<p[m].morphTargets.length;v++)f[p[m].morphTargets[v]]=-1;for(let v in f){let g=[],d=[];for(let y=0;y!==p[m].morphTargets.length;++y){let x=p[m];g.push(x.time),d.push(x.morphTarget===v?1:0)}i.push(new qi(".morphTargetInfluence["+v+"]",g,d))}l=f.length*a}else{let f=".bones["+t[u].name+"]";n(Yi,f+".position",p,"pos",i),n(Xi,f+".quaternion",p,"rot",i),n(Yi,f+".scale",p,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Z1(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qi;case"vector":case"vector2":case"vector3":case"vector4":return Yi;case"color":return Or;case"quaternion":return Xi;case"bool":case"boolean":return jn;case"string":return Qn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function J1(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Z1(s.type);if(s.times===void 0){let t=[],n=[];Xd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var kn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},zr=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Yd=new zr,Zt=class{constructor(e){this.manager=e!==void 0?e:Yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Zt.DEFAULT_MATERIAL_NAME="__DEFAULT";var ui={},Gu=class extends Error{constructor(e,t){super(e),this.response=t}},In=class extends Zt{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=kn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ui[e]!==void 0){ui[e].push({onLoad:t,onProgress:n,onError:i});return}ui[e]=[],ui[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ui[e],u=c.body.getReader(),p=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=p?parseInt(p):0,m=f!==0,v=0,g=new ReadableStream({start(d){y();function y(){u.read().then(({done:x,value:_})=>{if(x)d.close();else{v+=_.byteLength;let b=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:f});for(let T=0,E=h.length;T<E;T++){let C=h[T];C.onProgress&&C.onProgress(b)}d.enqueue(_),y()}},x=>{d.error(x)})}}});return new Response(g)}else throw new Gu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),p=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(p);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{kn.add(`file:${e}`,c);let h=ui[e];delete ui[e];for(let u=0,p=h.length;u<p;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=ui[e];if(h===void 0)throw this.manager.itemError(e),c;delete ui[e];for(let u=0,p=h.length;u<p;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},kc=class extends Zt{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new In(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=Zi.parse(e[n]);t.push(i)}return t}},Vc=class extends Zt{constructor(e){super(e)}load(e,t,n,i){let r=this,a=[],o=new Ms,l=new In(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(e[u],function(p){let f=r.parse(p,!0);a[u]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},c+=1,c===6&&(f.mipmapCount===1&&(o.minFilter=Ut),o.image=a,o.format=f.format,o.needsUpdate=!0,t&&t(o))},n,i)}if(Array.isArray(e))for(let u=0,p=e.length;u<p;++u)h(u);else l.load(e,function(u){let p=r.parse(u,!0);if(p.isCubemap){let f=p.mipmaps.length/p.mipmapCount;for(let m=0;m<f;m++){a[m]={mipmaps:[]};for(let v=0;v<p.mipmapCount;v++)a[m].mipmaps.push(p.mipmaps[m*p.mipmapCount+v]),a[m].format=p.format,a[m].width=p.width,a[m].height=p.height}o.image=a}else o.image.width=p.width,o.image.height=p.height,o.mipmaps=p.mipmaps;p.mipmapCount===1&&(o.minFilter=Ut),o.format=p.format,o.needsUpdate=!0,t&&t(o)},n,i);return o}},ir=new WeakMap,Ji=class extends Zt{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=kn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=ir.get(a);u===void 0&&(u=[],ir.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=fr("img");function l(){h(),t&&t(this);let u=ir.get(this)||[];for(let p=0;p<u.length;p++){let f=u[p];f.onLoad&&f.onLoad(this)}ir.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),kn.remove(`image:${e}`);let p=ir.get(this)||[];for(let f=0;f<p.length;f++){let m=p[f];m.onError&&m.onError(u)}ir.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),kn.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}},Hc=class extends Zt{constructor(e){super(e)}load(e,t,n,i){let r=new Hi;r.colorSpace=rn;let a=new Ji(this.manager);a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(e[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return r}},Gc=class extends Zt{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new bn,o=new In(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:_n,a.wrapT=c.wrapT!==void 0?c.wrapT:_n,a.magFilter=c.magFilter!==void 0?c.magFilter:Ut,a.minFilter=c.minFilter!==void 0?c.minFilter:Ut,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(a.colorSpace=c.colorSpace),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=En),c.mipmapCount===1&&(a.minFilter=Ut),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,t&&t(a,c)},n,i),a}},Wc=class extends Zt{constructor(e){super(e)}load(e,t,n,i){let r=new It,a=new Ji(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Gn=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},So=class extends Gn{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Pu=new st,pp=new D,mp=new D,wo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yi,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;pp.setFromMatrixPosition(e.matrixWorld),t.position.copy(pp),mp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mp),t.updateMatrixWorld(),Pu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wu=class extends wo{constructor(){super(new Nt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ms*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ao=class extends Gn{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Wu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},gp=new st,ga=new D,Iu=new D,qu=class extends wo{constructor(){super(new Nt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ce(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ga.setFromMatrixPosition(e.matrixWorld),n.position.copy(ga),Iu.copy(n.position),Iu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Iu),n.updateMatrixWorld(),i.makeTranslation(-ga.x,-ga.y,-ga.z),gp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gp,n.coordinateSystem,n.reversedDepth)}},Eo=class extends Gn{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new qu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Es=class extends xs{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xu=class extends wo{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},To=class extends Gn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new Xu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Co=class extends Gn{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},Ro=class extends Gn{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},Po=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new D)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*i),t.addScaledVector(a[2],.488603*r),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],1.092548*(n*i)),t.addScaledVector(a[5],1.092548*(i*r)),t.addScaledVector(a[6],.315392*(3*r*r-1)),t.addScaledVector(a[7],1.092548*(n*r)),t.addScaledVector(a[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],2*.511664*i),t.addScaledVector(a[2],2*.511664*r),t.addScaledVector(a[3],2*.511664*n),t.addScaledVector(a[4],2*.429043*n*i),t.addScaledVector(a[5],2*.429043*i*r),t.addScaledVector(a[6],.743125*r*r-.247708),t.addScaledVector(a[7],2*.429043*n*r),t.addScaledVector(a[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}},Io=class extends Gn{constructor(e=new Po,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},Lo=class s extends Zt{constructor(e){super(e),this.textures={}}load(e,t,n,i){let r=this,a=new In(r.manager);a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}parse(e){let t=this.textures;function n(r){return t[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),t[r]}let i=this.createMaterialFromType(e.type);if(e.uuid!==void 0&&(i.uuid=e.uuid),e.name!==void 0&&(i.name=e.name),e.color!==void 0&&i.color!==void 0&&i.color.setHex(e.color),e.roughness!==void 0&&(i.roughness=e.roughness),e.metalness!==void 0&&(i.metalness=e.metalness),e.sheen!==void 0&&(i.sheen=e.sheen),e.sheenColor!==void 0&&(i.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(i.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(e.emissive),e.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(e.specular),e.specularIntensity!==void 0&&(i.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(i.shininess=e.shininess),e.clearcoat!==void 0&&(i.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(i.dispersion=e.dispersion),e.iridescence!==void 0&&(i.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(i.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(i.transmission=e.transmission),e.thickness!==void 0&&(i.thickness=e.thickness),e.attenuationDistance!==void 0&&(i.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(i.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(i.fog=e.fog),e.flatShading!==void 0&&(i.flatShading=e.flatShading),e.blending!==void 0&&(i.blending=e.blending),e.combine!==void 0&&(i.combine=e.combine),e.side!==void 0&&(i.side=e.side),e.shadowSide!==void 0&&(i.shadowSide=e.shadowSide),e.opacity!==void 0&&(i.opacity=e.opacity),e.transparent!==void 0&&(i.transparent=e.transparent),e.alphaTest!==void 0&&(i.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(i.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(i.depthFunc=e.depthFunc),e.depthTest!==void 0&&(i.depthTest=e.depthTest),e.depthWrite!==void 0&&(i.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(i.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(i.blendSrc=e.blendSrc),e.blendDst!==void 0&&(i.blendDst=e.blendDst),e.blendEquation!==void 0&&(i.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(i.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(i.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(i.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(i.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(i.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(i.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(i.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(i.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(i.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(i.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(i.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(i.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(i.rotation=e.rotation),e.linewidth!==void 0&&(i.linewidth=e.linewidth),e.dashSize!==void 0&&(i.dashSize=e.dashSize),e.gapSize!==void 0&&(i.gapSize=e.gapSize),e.scale!==void 0&&(i.scale=e.scale),e.polygonOffset!==void 0&&(i.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(i.dithering=e.dithering),e.alphaToCoverage!==void 0&&(i.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(i.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(i.visible=e.visible),e.toneMapped!==void 0&&(i.toneMapped=e.toneMapped),e.userData!==void 0&&(i.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?i.vertexColors=e.vertexColors>0:i.vertexColors=e.vertexColors),e.uniforms!==void 0)for(let r in e.uniforms){let a=e.uniforms[r];switch(i.uniforms[r]={},a.type){case"t":i.uniforms[r].value=n(a.value);break;case"c":i.uniforms[r].value=new We().setHex(a.value);break;case"v2":i.uniforms[r].value=new Ce().fromArray(a.value);break;case"v3":i.uniforms[r].value=new D().fromArray(a.value);break;case"v4":i.uniforms[r].value=new vt().fromArray(a.value);break;case"m3":i.uniforms[r].value=new at().fromArray(a.value);break;case"m4":i.uniforms[r].value=new st().fromArray(a.value);break;default:i.uniforms[r].value=a.value}}if(e.defines!==void 0&&(i.defines=e.defines),e.vertexShader!==void 0&&(i.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(i.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(i.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)i.extensions[r]=e.extensions[r];if(e.lights!==void 0&&(i.lights=e.lights),e.clipping!==void 0&&(i.clipping=e.clipping),e.size!==void 0&&(i.size=e.size),e.sizeAttenuation!==void 0&&(i.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(i.map=n(e.map)),e.matcap!==void 0&&(i.matcap=n(e.matcap)),e.alphaMap!==void 0&&(i.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(i.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(i.bumpScale=e.bumpScale),e.normalMap!==void 0&&(i.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(i.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new Ce().fromArray(r)}return e.displacementMap!==void 0&&(i.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(i.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(i.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(i.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(i.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(i.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(i.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(i.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(i.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(i.envMap=n(e.envMap)),e.envMapRotation!==void 0&&i.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(i.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(i.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(i.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(i.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(i.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(i.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(i.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(i.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(i.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(i.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(i.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(i.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(i.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(i.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(e.sheenRoughnessMap)),i}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return s.createMaterialFromType(e)}static createMaterialFromType(e){let t={ShadowMaterial:ho,SpriteMaterial:xr,RawShaderMaterial:uo,ShaderMaterial:pn,PointsMaterial:_r,MeshPhysicalMaterial:fo,MeshStandardMaterial:Dr,MeshPhongMaterial:po,MeshToonMaterial:mo,MeshNormalMaterial:go,MeshLambertMaterial:vo,MeshDepthMaterial:Nr,MeshDistanceMaterial:Ur,MeshBasicMaterial:Vn,MeshMatcapMaterial:xo,LineDashedMaterial:yo,LineBasicMaterial:Yt,Material:Ht};return new t[e]}},Br=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Do=class extends ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},No=class extends Zt{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new In(r.manager);a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(f,m){if(t[m]!==void 0)return t[m];let g=f.interleavedBuffers[m],d=r(f,g.buffer),y=ar(g.type,d),x=new _s(y,g.stride);return x.uuid=g.uuid,t[m]=x,x}function r(f,m){if(n[m]!==void 0)return n[m];let g=f.arrayBuffers[m],d=new Uint32Array(g).buffer;return n[m]=d,d}let a=e.isInstancedBufferGeometry?new Do:new ht,o=e.data.index;if(o!==void 0){let f=ar(o.type,o.array);a.setIndex(new _t(f,1))}let l=e.data.attributes;for(let f in l){let m=l[f],v;if(m.isInterleavedBufferAttribute){let g=i(e.data,m.data);v=new Gi(g,m.itemSize,m.offset,m.normalized)}else{let g=ar(m.type,m.array),d=m.isInstancedBufferAttribute?xi:_t;v=new d(g,m.itemSize,m.normalized)}m.name!==void 0&&(v.name=m.name),m.usage!==void 0&&v.setUsage(m.usage),a.setAttribute(f,v)}let c=e.data.morphAttributes;if(c)for(let f in c){let m=c[f],v=[];for(let g=0,d=m.length;g<d;g++){let y=m[g],x;if(y.isInterleavedBufferAttribute){let _=i(e.data,y.data);x=new Gi(_,y.itemSize,y.offset,y.normalized)}else{let _=ar(y.type,y.array);x=new _t(_,y.itemSize,y.normalized)}y.name!==void 0&&(x.name=y.name),v.push(x)}a.morphAttributes[f]=v}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let u=e.data.groups||e.data.drawcalls||e.data.offsets;if(u!==void 0)for(let f=0,m=u.length;f!==m;++f){let v=u[f];a.addGroup(v.start,v.count,v.materialIndex)}let p=e.data.boundingSphere;return p!==void 0&&(a.boundingSphere=new Bt().fromJSON(p)),e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}},qc=class extends Zt{constructor(e){super(e)}load(e,t,n,i){let r=this,a=this.path===""?Br.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new In(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),console.error("THREE:ObjectLoader: Can't parse "+e+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}r.parse(c,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?Br.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let r=new In(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(e,t),o=JSON.parse(a),l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(o)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),a=this.parseImages(e.images,function(){t!==void 0&&t(c)}),o=this.parseTextures(e.textures,a),l=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,r,l,o,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),t!==void 0){let u=!1;for(let p in a)if(a[p].data instanceof HTMLImageElement){u=!0;break}u===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,r),o=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,i,o,a,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let r=new Kn().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=new Ua().fromJSON(e[r],i);n[o.uuid]=o}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new No;for(let r=0,a=e.length;r<a;r++){let o,l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in fp?o=fp[l.type].fromJSON(l,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let r=new Lo;r.setTextures(t);for(let a=0,o=e.length;a<o;a++){let l=e[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],r=Zi.parse(i);t[r.uuid]=r}return t}parseImages(e,t){let n=this,i={},r;function a(l){return n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:ar(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new zr(t);r=new Ji(l),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=e.length;c<h;c++){let u=e[c],p=u.url;if(Array.isArray(p)){let f=[];for(let m=0,v=p.length;m<v;m++){let g=p[m],d=o(g);d!==null&&(d instanceof HTMLImageElement?f.push(d):f.push(new bn(d.data,d.width,d.height)))}i[u.uuid]=new Bn(f)}else{let f=o(u.url);i[u.uuid]=new Bn(f)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:ar(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){i=new Ji(this.manager),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=e.length;a<o;a++){let l=e[a],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u],m=await r(f);m!==null&&(m instanceof HTMLImageElement?h.push(m):h.push(new bn(m.data,m.width,m.height)))}n[l.uuid]=new Bn(h)}else{let h=await r(l.url);n[l.uuid]=new Bn(h)}}}return n}parseTextures(e,t){function n(r,a){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let i={};if(e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=e[r];o.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",o.image);let l=t[o.image],c=l.data,h;Array.isArray(c)?(h=new Hi,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new bn:h=new It,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,K1)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],vp),h.wrapT=n(o.wrap[1],vp)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,xp)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,xp)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(e,t,n,i,r){let a;function o(p){return t[p]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",p),t[p]}function l(p){if(p!==void 0){if(Array.isArray(p)){let f=[];for(let m=0,v=p.length;m<v;m++){let g=p[m];n[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),f.push(n[g])}return f}return n[p]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",p),n[p]}}function c(p){return i[p]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",p),i[p]}let h,u;switch(e.type){case"Scene":a=new Ia,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new We(e.background):a.background=c(e.background)),e.environment!==void 0&&(a.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new Pa(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new Ra(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":a=new Nt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"OrthographicCamera":a=new Es(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"AmbientLight":a=new Co(e.color,e.intensity);break;case"DirectionalLight":a=new To(e.color,e.intensity),a.target=e.target||"";break;case"PointLight":a=new Eo(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new Ro(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new Ao(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||"";break;case"HemisphereLight":a=new So(e.color,e.groundColor,e.intensity);break;case"LightProbe":a=new Io().fromJSON(e);break;case"SkinnedMesh":h=o(e.geometry),u=l(e.material),a=new Na(h,u),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":h=o(e.geometry),u=l(e.material),a=new Lt(h,u);break;case"InstancedMesh":h=o(e.geometry),u=l(e.material);let p=e.count,f=e.instanceMatrix,m=e.instanceColor;a=new Fa(h,u,p),a.instanceMatrix=new xi(new Float32Array(f.array),16),m!==void 0&&(a.instanceColor=new xi(new Float32Array(m.array),m.itemSize));break;case"BatchedMesh":h=o(e.geometry),u=l(e.material),a=new za(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,u),a.geometry=h,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._geometryInfo=e.geometryInfo.map(v=>{let g=null,d=null;return v.boundingBox!==void 0&&(g=new Vt().fromJSON(v.boundingBox)),v.boundingSphere!==void 0&&(d=new Bt().fromJSON(v.boundingSphere)),{...v,boundingBox:g,boundingSphere:d}}),a._instanceInfo=e.instanceInfo,a._availableInstanceIds=e._availableInstanceIds,a._availableGeometryIds=e._availableGeometryIds,a._nextIndexStart=e.nextIndexStart,a._nextVertexStart=e.nextVertexStart,a._geometryCount=e.geometryCount,a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._matricesTexture=c(e.matricesTexture.uuid),a._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(a.boundingSphere=new Bt().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(a.boundingBox=new Vt().fromJSON(e.boundingBox));break;case"LOD":a=new Da;break;case"Line":a=new Hn(o(e.geometry),l(e.material));break;case"LineLoop":a=new Ba(o(e.geometry),l(e.material));break;case"LineSegments":a=new An(o(e.geometry),l(e.material));break;case"PointCloud":case"Points":a=new ka(o(e.geometry),l(e.material));break;case"Sprite":a=new La(l(e.material));break;case"Group":a=new fi;break;case"Bone":a=new yr;break;default:a=new yt}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&a.matrix.decompose(a.position,a.quaternion,a.scale)):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.up!==void 0&&a.up.fromArray(e.up),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let p=e.children;for(let f=0;f<p.length;f++)a.add(this.parseObject(p[f],t,n,i,r))}if(e.animations!==void 0){let p=e.animations;for(let f=0;f<p.length;f++){let m=p[f];a.animations.push(r[m])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate);let p=e.levels;for(let f=0;f<p.length;f++){let m=p[f],v=a.getObjectByProperty("uuid",m.object);v!==void 0&&a.addLevel(v,m.distance,m.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new yt}})}},K1={UVMapping:Yo,CubeReflectionMapping:ni,CubeRefractionMapping:Mi,EquirectangularReflectionMapping:Hr,EquirectangularRefractionMapping:Gr,CubeUVReflectionMapping:Ts},vp={RepeatWrapping:Bi,ClampToEdgeWrapping:_n,MirroredRepeatWrapping:lr},xp={NearestFilter:Xt,NearestMipmapNearestFilter:Dh,NearestMipmapLinearFilter:Cs,LinearFilter:Ut,LinearMipmapNearestFilter:Wr,LinearMipmapLinearFilter:En},Lu=new WeakMap,Xc=class extends Zt{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=kn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(Lu.has(a)===!0)i&&i(Lu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return kn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Lu.set(l,c),kn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});kn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},fc,kr=class{static getContext(){return fc===void 0&&(fc=new(window.AudioContext||window.webkitAudioContext)),fc}static setContext(e){fc=e}},Yc=class extends Zt{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new In(this.manager);a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{let c=l.slice(0);kr.getContext().decodeAudioData(c,function(u){t(u)}).catch(o)}catch(c){o(c)}},n,i);function o(l){i?i(l):console.error(l),r.manager.itemError(e)}}},yp=new st,_p=new st,rs=new st,Zc=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Nt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Nt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,rs.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,a=t.near*Math.tan(ds*t.fov*.5)/t.zoom,o,l;_p.elements[12]=-i,yp.elements[12]=i,o=-a*t.aspect+r,l=a*t.aspect+r,rs.elements[0]=2*t.near/(l-o),rs.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(rs),o=-a*t.aspect-r,l=a*t.aspect-r,rs.elements[0]=2*t.near/(l-o),rs.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(rs)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(_p),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(yp)}},Uo=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Fo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},as=new D,Du=new kt,$1=new D,os=new D,ls=new D,Jc=class extends yt{constructor(){super(),this.type="AudioListener",this.context=kr.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new Fo}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);let t=this.context.listener;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(as,Du,$1),os.set(0,0,-1).applyQuaternion(Du),ls.set(0,1,0).applyQuaternion(Du),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(as.x,n),t.positionY.linearRampToValueAtTime(as.y,n),t.positionZ.linearRampToValueAtTime(as.z,n),t.forwardX.linearRampToValueAtTime(os.x,n),t.forwardY.linearRampToValueAtTime(os.y,n),t.forwardZ.linearRampToValueAtTime(os.z,n),t.upX.linearRampToValueAtTime(ls.x,n),t.upY.linearRampToValueAtTime(ls.y,n),t.upZ.linearRampToValueAtTime(ls.z,n)}else t.setPosition(as.x,as.y,as.z),t.setOrientation(os.x,os.y,os.z,ls.x,ls.y,ls.z)}},Oo=class extends yt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(console.warn("THREE.Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},cs=new D,Mp=new kt,j1=new D,hs=new D,Kc=class extends Oo{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(cs,Mp,j1),hs.set(0,0,1).applyQuaternion(Mp);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(cs.x,n),t.positionY.linearRampToValueAtTime(cs.y,n),t.positionZ.linearRampToValueAtTime(cs.z,n),t.orientationX.linearRampToValueAtTime(hs.x,n),t.orientationY.linearRampToValueAtTime(hs.y,n),t.orientationZ.linearRampToValueAtTime(hs.z,n)}else t.setPosition(cs.x,cs.y,cs.z),t.setOrientation(hs.x,hs.y,hs.z)}},$c=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},zo=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){kt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let a=this._workIndex*r;kt.multiplyQuaternionsFlat(e,a,e,t,e,n),kt.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},Zd="\\[\\]\\.:\\/",Q1=new RegExp("["+Zd+"]","g"),Jd="[^"+Zd+"]",eg="[^"+Zd.replace("\\.","")+"]",tg=/((?:WC+[\/:])*)/.source.replace("WC",Jd),ng=/(WCOD+)?/.source.replace("WCOD",eg),ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jd),sg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jd),rg=new RegExp("^"+tg+ng+ig+sg+"$"),ag=["material","materials","bones","map"],Yu=class{constructor(e,t,n){let i=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Q1,"")}static parseTrackName(e){let t=rg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);ag.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=Yu;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jc=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Mn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length,o,l=e.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let p=arguments[h],f=p.uuid,m=t[f];if(m===void 0){m=l++,t[f]=m,e.push(p);for(let v=0,g=a;v!==g;++v)r[v].push(new Mt(p,n[v],i[v]))}else if(m<c){o=e[m];let v=--c,g=e[v];t[g.uuid]=m,e[m]=g,t[f]=v,e[v]=p;for(let d=0,y=a;d!==y;++d){let x=r[d],_=x[v],b=x[m];x[m]=_,b===void 0&&(b=new Mt(p,n[d],i[d])),x[v]=b}}else e[m]!==o&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=t[c];if(h!==void 0&&h>=r){let u=r++,p=e[u];t[p.uuid]=h,e[h]=p,t[c]=u,e[u]=l;for(let f=0,m=i;f!==m;++f){let v=n[f],g=v[u],d=v[h];v[h]=g,v[u]=d}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,a=e.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,u=t[h];if(u!==void 0)if(delete t[h],u<r){let p=--r,f=e[p],m=--a,v=e[m];t[f.uuid]=u,e[u]=f,t[v.uuid]=p,e[p]=v,e.pop();for(let g=0,d=i;g!==d;++g){let y=n[g],x=y[p],_=y[m];y[u]=x,y[p]=_,y.pop()}}else{let p=--a,f=e[p];p>0&&(t[f.uuid]=u),e[u]=f,e.pop();for(let m=0,v=i;m!==v;++m){let g=n[m];g[u]=g[p],g.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],r=this._bindings;if(i!==void 0)return r[i];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=r.length,n[e]=i,a.push(e),o.push(t),r.push(u);for(let p=h,f=l.length;p!==f;++p){let m=l[p];u[p]=new Mt(m,e,t)}return u}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=e[o];t[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}},Bo=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:Ui,endingEnd:Ui};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Cd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case kh:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Cl:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,a=n===Rd;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===Td){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Fi,i.endingEnd=Fi):(e?i.endingStart=this.zeroSlopeAtStart?Fi:Ui:i.endingStart=hr,t?i.endingEnd=this.zeroSlopeAtEnd?Fi:Ui:i.endingEnd=hr)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},og=new Float32Array(1),Qc=class extends Sn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let p=i[u],f=p.name,m=h[f];if(m!==void 0)++m.referenceCount,a[u]=m;else{if(m=a[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,f));continue}let v=t&&t._propertyBindings[u].binding.parsedPath;m=new zo(Mt.create(n,f,v),p.ValueTypeName,p.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,f),a[u]=m}o[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,p=(e._localRoot||this._root).uuid;delete u[p],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Fr(new Float32Array(2),new Float32Array(2),1,og),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,a=typeof e=="string"?Zi.findByName(i,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Cl),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Bo(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Zi.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},eh=class extends mr{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n,this.texture=new gi(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},th=class s{constructor(e){this.value=e}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},lg=0,nh=class extends Sn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:lg++}),this.name="",this.usage=dr,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let r=Array.isArray(t[n])?t[n]:[t[n]];for(let a=0;a<r.length;a++)this.uniforms.push(r[a].clone())}return this}clone(){return new this.constructor().copy(this)}},ih=class extends _s{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},sh=class{constructor(e,t,n,i,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},bp=new st,rh=class{constructor(e,t,n=0,i=1/0){this.ray=new vi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new vs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bp),this}intersectObject(e,t=!0,n=[]){return Zu(e,this,n,t),n.sort(Sp),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Zu(e[i],this,n,t);return n.sort(Sp),n}};function Sp(s,e){return s.distance-e.distance}function Zu(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Zu(r[a],e,t,!0)}}var ah=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=cg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function cg(){this._document.hidden===!1&&this.reset()}var oh=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=rt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(rt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},lh=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},ch=class s{constructor(e,t,n,i){s.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}},wp=new Ce,hh=class{constructor(e=new Ce(1/0,1/0),t=new Ce(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wp.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wp).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ap=new D,pc=new D,sr=new D,rr=new D,Nu=new D,hg=new D,ug=new D,uh=class{constructor(e=new D,t=new D){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Ap.subVectors(e,this.start),pc.subVectors(this.end,this.start);let n=pc.dot(pc),r=pc.dot(Ap)/n;return t&&(r=rt(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=hg,n=ug){let i=10000000000000001e-32,r,a,o=this.start,l=e.start,c=this.end,h=e.end;sr.subVectors(c,o),rr.subVectors(h,l),Nu.subVectors(o,l);let u=sr.dot(sr),p=rr.dot(rr),f=rr.dot(Nu);if(u<=i&&p<=i)return t.copy(o),n.copy(l),t.sub(n),t.dot(t);if(u<=i)r=0,a=f/p,a=rt(a,0,1);else{let m=sr.dot(Nu);if(p<=i)a=0,r=rt(-m/u,0,1);else{let v=sr.dot(rr),g=u*p-v*v;g!==0?r=rt((v*f-m*p)/g,0,1):r=0,a=(v*r+f)/p,a<0?(a=0,r=rt(-m/u,0,1)):a>1&&(a=1,r=rt((v-m)/u,0,1))}}return t.copy(o).add(sr.multiplyScalar(r)),n.copy(l).add(rr.multiplyScalar(a)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Ep=new D,dh=class extends yt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new ht,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Ke(i,3));let r=new Yt({fog:!1,toneMapped:!1});this.cone=new An(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),Ep.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Ep),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Di=new D,mc=new st,Uu=new st,fh=class extends An{constructor(e){let t=Cm(e),n=new ht,i=[],r=[];for(let c=0;c<t.length;c++){let h=t[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Ke(i,3)),n.setAttribute("color",new Ke(r,3));let a=new Yt({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let o=new We(255),l=new We(65280);this.setColors(o,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");Uu.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<t.length;r++){let o=t[r];o.parent&&o.parent.isBone&&(mc.multiplyMatrices(Uu,o.matrixWorld),Di.setFromMatrixPosition(mc),i.setXYZ(a,Di.x,Di.y,Di.z),mc.multiplyMatrices(Uu,o.parent.matrixWorld),Di.setFromMatrixPosition(mc),i.setXYZ(a+1,Di.x,Di.y,Di.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,e.r,e.g,e.b),i.setXYZ(r+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function Cm(s){let e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push(...Cm(s.children[t]));return e}var ph=class extends Lt{constructor(e,t,n){let i=new Lr(t,4,2),r=new Vn({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},dg=new D,Tp=new We,Cp=new We,mh=class extends yt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Ir(t);i.rotateY(Math.PI*.5),this.material=new Vn({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new _t(a,3)),this.add(new Lt(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");Tp.copy(this.light.color),Cp.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let r=n<i/2?Tp:Cp;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(dg.setFromMatrixPosition(this.light.matrixWorld).negate())}},gh=class extends An{constructor(e=10,t=10,n=4473924,i=8947848){n=new We(n),i=new We(i);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let p=0,f=0,m=-o;p<=t;p++,m+=a){l.push(-o,0,m,o,0,m),l.push(m,0,-o,m,0,o);let v=p===r?n:i;v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3}let h=new ht;h.setAttribute("position",new Ke(l,3)),h.setAttribute("color",new Ke(c,3));let u=new Yt({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},vh=class extends An{constructor(e=10,t=16,n=8,i=64,r=4473924,a=8947848){r=new We(r),a=new We(a);let o=[],l=[];if(t>1)for(let u=0;u<t;u++){let p=u/t*(Math.PI*2),f=Math.sin(p)*e,m=Math.cos(p)*e;o.push(0,0,0),o.push(f,0,m);let v=u&1?r:a;l.push(v.r,v.g,v.b),l.push(v.r,v.g,v.b)}for(let u=0;u<n;u++){let p=u&1?r:a,f=e-e/n*u;for(let m=0;m<i;m++){let v=m/i*(Math.PI*2),g=Math.sin(v)*f,d=Math.cos(v)*f;o.push(g,0,d),l.push(p.r,p.g,p.b),v=(m+1)/i*(Math.PI*2),g=Math.sin(v)*f,d=Math.cos(v)*f,o.push(g,0,d),l.push(p.r,p.g,p.b)}}let c=new ht;c.setAttribute("position",new Ke(o,3)),c.setAttribute("color",new Ke(l,3));let h=new Yt({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Rp=new D,gc=new D,Pp=new D,xh=class extends yt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new ht;i.setAttribute("position",new Ke([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new Yt({fog:!1,toneMapped:!1});this.lightPlane=new Hn(i,r),this.add(this.lightPlane),i=new ht,i.setAttribute("position",new Ke([0,0,0,0,0,1],3)),this.targetLine=new Hn(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Rp.setFromMatrixPosition(this.light.matrixWorld),gc.setFromMatrixPosition(this.light.target.matrixWorld),Pp.subVectors(gc,Rp),this.lightPlane.lookAt(gc),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(gc),this.targetLine.scale.z=Pp.length()}},vc=new D,Dt=new xs,yh=class extends An{constructor(e){let t=new ht,n=new Yt({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(m,v){l(m),l(v)}function l(m){i.push(0,0,0),r.push(0,0,0),a[m]===void 0&&(a[m]=[]),a[m].push(i.length/3-1)}t.setAttribute("position",new Ke(i,3)),t.setAttribute("color",new Ke(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new We(16755200),h=new We(16711680),u=new We(43775),p=new We(16777215),f=new We(3355443);this.setColors(c,h,u,p,f)}setColors(e,t,n,i,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,e.r,e.g,e.b),o.setXYZ(1,e.r,e.g,e.b),o.setXYZ(2,e.r,e.g,e.b),o.setXYZ(3,e.r,e.g,e.b),o.setXYZ(4,e.r,e.g,e.b),o.setXYZ(5,e.r,e.g,e.b),o.setXYZ(6,e.r,e.g,e.b),o.setXYZ(7,e.r,e.g,e.b),o.setXYZ(8,e.r,e.g,e.b),o.setXYZ(9,e.r,e.g,e.b),o.setXYZ(10,e.r,e.g,e.b),o.setXYZ(11,e.r,e.g,e.b),o.setXYZ(12,e.r,e.g,e.b),o.setXYZ(13,e.r,e.g,e.b),o.setXYZ(14,e.r,e.g,e.b),o.setXYZ(15,e.r,e.g,e.b),o.setXYZ(16,e.r,e.g,e.b),o.setXYZ(17,e.r,e.g,e.b),o.setXYZ(18,e.r,e.g,e.b),o.setXYZ(19,e.r,e.g,e.b),o.setXYZ(20,e.r,e.g,e.b),o.setXYZ(21,e.r,e.g,e.b),o.setXYZ(22,e.r,e.g,e.b),o.setXYZ(23,e.r,e.g,e.b),o.setXYZ(24,t.r,t.g,t.b),o.setXYZ(25,t.r,t.g,t.b),o.setXYZ(26,t.r,t.g,t.b),o.setXYZ(27,t.r,t.g,t.b),o.setXYZ(28,t.r,t.g,t.b),o.setXYZ(29,t.r,t.g,t.b),o.setXYZ(30,t.r,t.g,t.b),o.setXYZ(31,t.r,t.g,t.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,i=1,r,a;if(Dt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===dn)r=-1,a=1;else if(this.camera.coordinateSystem===ps)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Ot("c",t,e,Dt,0,0,r),Ot("t",t,e,Dt,0,0,a),Ot("n1",t,e,Dt,-n,-i,r),Ot("n2",t,e,Dt,n,-i,r),Ot("n3",t,e,Dt,-n,i,r),Ot("n4",t,e,Dt,n,i,r),Ot("f1",t,e,Dt,-n,-i,a),Ot("f2",t,e,Dt,n,-i,a),Ot("f3",t,e,Dt,-n,i,a),Ot("f4",t,e,Dt,n,i,a),Ot("u1",t,e,Dt,n*.7,i*1.1,r),Ot("u2",t,e,Dt,-n*.7,i*1.1,r),Ot("u3",t,e,Dt,0,i*2,r),Ot("cf1",t,e,Dt,-n,0,a),Ot("cf2",t,e,Dt,n,0,a),Ot("cf3",t,e,Dt,0,-i,a),Ot("cf4",t,e,Dt,0,i,a),Ot("cn1",t,e,Dt,-n,0,r),Ot("cn2",t,e,Dt,n,0,r),Ot("cn3",t,e,Dt,0,-i,r),Ot("cn4",t,e,Dt,0,i,r),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function Ot(s,e,t,n,i,r,a){vc.set(i,r,a).unproject(n);let o=e[s];if(o!==void 0){let l=t.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],vc.x,vc.y,vc.z)}}var xc=new Vt,_h=class extends An{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new ht;r.setIndex(new _t(n,1)),r.setAttribute("position",new _t(i,3)),super(r,new Yt({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&xc.setFromObject(this.object),xc.isEmpty())return;let e=xc.min,t=xc.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Mh=class extends An{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new ht;r.setIndex(new _t(n,1)),r.setAttribute("position",new Ke(i,3)),super(r,new Yt({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},bh=class extends Hn{constructor(e,t=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new ht;a.setAttribute("position",new Ke(r,3)),a.computeBoundingSphere(),super(a,new Yt({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new ht;l.setAttribute("position",new Ke(o,3)),l.computeBoundingSphere(),this.add(new Lt(l,new Vn({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Ip=new D,yc,Fu,Sh=class extends yt{constructor(e=new D(0,0,1),t=new D(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",yc===void 0&&(yc=new ht,yc.setAttribute("position",new Ke([0,0,0,0,1,0],3)),Fu=new wr(.5,1,5,1),Fu.translate(0,-.5,0)),this.position.copy(t),this.line=new Hn(yc,new Yt({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Lt(Fu,new Vn({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Ip.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Ip,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},wh=class extends An{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new ht;i.setAttribute("position",new Ke(t,3)),i.setAttribute("color",new Ke(n,3));let r=new Yt({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){let i=new We,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Ah=class{constructor(){this.type="ShapePath",this.color=new We,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Ss,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,a){return this.currentPath.bezierCurveTo(e,t,n,i,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(d){let y=[];for(let x=0,_=d.length;x<_;x++){let b=d[x],T=new Kn;T.curves=b.curves,y.push(T)}return y}function n(d,y){let x=y.length,_=!1;for(let b=x-1,T=0;T<x;b=T++){let E=y[b],C=y[T],S=C.x-E.x,w=C.y-E.y;if(Math.abs(w)>Number.EPSILON){if(w<0&&(E=y[T],S=-S,C=y[b],w=-w),d.y<E.y||d.y>C.y)continue;if(d.y===E.y){if(d.x===E.x)return!0}else{let L=w*(d.x-E.x)-S*(d.y-E.y);if(L===0)return!0;if(L<0)continue;_=!_}}else{if(d.y!==E.y)continue;if(C.x<=d.x&&d.x<=E.x||E.x<=d.x&&d.x<=C.x)return!0}}return _}let i=Pn.isClockWise,r=this.subPaths;if(r.length===0)return[];let a,o,l,c=[];if(r.length===1)return o=r[0],l=new Kn,l.curves=o.curves,c.push(l),c;let h=!i(r[0].getPoints());h=e?!h:h;let u=[],p=[],f=[],m=0,v;p[m]=void 0,f[m]=[];for(let d=0,y=r.length;d<y;d++)o=r[d],v=o.getPoints(),a=i(v),a=e?!a:a,a?(!h&&p[m]&&m++,p[m]={s:new Kn,p:v},p[m].s.curves=o.curves,h&&m++,f[m]=[]):f[m].push({h:o,p:v[0]});if(!p[0])return t(r);if(p.length>1){let d=!1,y=0;for(let x=0,_=p.length;x<_;x++)u[x]=[];for(let x=0,_=p.length;x<_;x++){let b=f[x];for(let T=0;T<b.length;T++){let E=b[T],C=!0;for(let S=0;S<p.length;S++)n(E.p,p[S].p)&&(x!==S&&y++,C?(C=!1,u[S].push(E)):d=!0);C&&u[x].push(E)}}y>0&&d===!1&&(f=u)}let g;for(let d=0,y=p.length;d<y;d++){l=p[d].s,c.push(l),g=f[d];for(let x=0,_=g.length;x<_;x++)l.holes.push(g[x].h)}return c}},Eh=class extends Sn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function fg(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function pg(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function mg(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function Gh(s,e,t,n){let i=gg(n);switch(t){case zh:return s*e;case $o:return s*e/i.components*i.byteLength;case qr:return s*e/i.components*i.byteLength;case Xr:return s*e*2/i.components*i.byteLength;case jo:return s*e*2/i.components*i.byteLength;case Bh:return s*e*3/i.components*i.byteLength;case jt:return s*e*4/i.components*i.byteLength;case Qo:return s*e*4/i.components*i.byteLength;case Yr:case Zr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Jr:case Kr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case tl:case il:return Math.max(s,16)*Math.max(e,8)/4;case el:case nl:return Math.max(s,8)*Math.max(e,8)/2;case sl:case rl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case al:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ol:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ll:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case cl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case hl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ul:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case dl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case fl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case pl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ml:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case gl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case vl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case xl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case yl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case _l:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ml:case bl:case Sl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case wl:case Al:return Math.ceil(s/4)*Math.ceil(e/4)*8;case El:case Tl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gg(s){switch(s){case Ln:case Nh:return{byteLength:1,components:1};case Rs:case Uh:case Ps:return{byteLength:2,components:1};case Jo:case Ko:return{byteLength:2,components:4};case ii:case Zo:case on:return{byteLength:4,components:1};case Fh:case Oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var Th=class{static contain(e,t){return fg(e,t)}static cover(e,t){return pg(e,t)}static fill(e){return mg(e)}static getByteLength(e,t,n,i){return Gh(e,t,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function jm(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function vg(s){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,p=s.createBuffer();s.bindBuffer(l,p),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let p=0;for(let f=1;f<u.length;f++){let m=u[p],v=u[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++p,u[p]=v)}u.length=p+1;for(let f=0,m=u.length;f<m;f++){let v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yg=`#ifdef USE_ALPHAHASH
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
#endif`,_g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wg=`#ifdef USE_AOMAP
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
#endif`,Ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Eg=`#ifdef USE_BATCHING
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
#endif`,Tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ig=`#ifdef USE_IRIDESCENCE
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
#endif`,Lg=`#ifdef USE_BUMPMAP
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
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Og=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vg=`#define PI 3.141592653589793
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
} // validated`,Hg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gg=`vec3 transformedNormal = objectNormal;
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
#endif`,Wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kg=`#ifdef USE_ENVMAP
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
#endif`,$g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ev=`#ifdef USE_ENVMAP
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
#endif`,tv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,iv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rv=`#ifdef USE_GRADIENTMAP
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
}`,av=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ov=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cv=`uniform bool receiveShadow;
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
#endif`,hv=`#ifdef USE_ENVMAP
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
#endif`,uv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mv=`PhysicalMaterial material;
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
#endif`,gv=`struct PhysicalMaterial {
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
}`,vv=`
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
#endif`,xv=`#if defined( RE_IndirectDiffuse )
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
#endif`,yv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_v=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Av=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ev=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tv=`#if defined( USE_POINTS_UV )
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
#endif`,Cv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Iv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dv=`#ifdef USE_MORPHTARGETS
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
#endif`,Nv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kv=`#ifdef USE_NORMALMAP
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
#endif`,Vv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$v=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nx=`float getShadowMask() {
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
}`,ix=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sx=`#ifdef USE_SKINNING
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
#endif`,rx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,ox=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ux=`#ifdef USE_TRANSMISSION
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
#endif`,dx=`#ifdef USE_TRANSMISSION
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xx=`uniform sampler2D t2D;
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`#include <common>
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
}`,wx=`#if DEPTH_PACKING == 3200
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
}`,Ax=`#define DISTANCE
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
}`,Ex=`#define DISTANCE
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`uniform float scale;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Ix=`#include <common>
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Dx=`#define LAMBERT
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
}`,Nx=`#define LAMBERT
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
}`,Ux=`#define MATCAP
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
}`,Fx=`#define MATCAP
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
}`,Ox=`#define NORMAL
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
}`,zx=`#define NORMAL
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
}`,Bx=`#define PHONG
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
}`,kx=`#define PHONG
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
}`,Vx=`#define STANDARD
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
}`,Hx=`#define STANDARD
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
}`,Gx=`#define TOON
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
}`,Wx=`#define TOON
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
}`,qx=`uniform float size;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,Zx=`uniform vec3 color;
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
}`,Jx=`uniform float rotation;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:xg,alphahash_pars_fragment:yg,alphamap_fragment:_g,alphamap_pars_fragment:Mg,alphatest_fragment:bg,alphatest_pars_fragment:Sg,aomap_fragment:wg,aomap_pars_fragment:Ag,batching_pars_vertex:Eg,batching_vertex:Tg,begin_vertex:Cg,beginnormal_vertex:Rg,bsdfs:Pg,iridescence_fragment:Ig,bumpmap_pars_fragment:Lg,clipping_planes_fragment:Dg,clipping_planes_pars_fragment:Ng,clipping_planes_pars_vertex:Ug,clipping_planes_vertex:Fg,color_fragment:Og,color_pars_fragment:zg,color_pars_vertex:Bg,color_vertex:kg,common:Vg,cube_uv_reflection_fragment:Hg,defaultnormal_vertex:Gg,displacementmap_pars_vertex:Wg,displacementmap_vertex:qg,emissivemap_fragment:Xg,emissivemap_pars_fragment:Yg,colorspace_fragment:Zg,colorspace_pars_fragment:Jg,envmap_fragment:Kg,envmap_common_pars_fragment:$g,envmap_pars_fragment:jg,envmap_pars_vertex:Qg,envmap_physical_pars_fragment:hv,envmap_vertex:ev,fog_vertex:tv,fog_pars_vertex:nv,fog_fragment:iv,fog_pars_fragment:sv,gradientmap_pars_fragment:rv,lightmap_pars_fragment:av,lights_lambert_fragment:ov,lights_lambert_pars_fragment:lv,lights_pars_begin:cv,lights_toon_fragment:uv,lights_toon_pars_fragment:dv,lights_phong_fragment:fv,lights_phong_pars_fragment:pv,lights_physical_fragment:mv,lights_physical_pars_fragment:gv,lights_fragment_begin:vv,lights_fragment_maps:xv,lights_fragment_end:yv,logdepthbuf_fragment:_v,logdepthbuf_pars_fragment:Mv,logdepthbuf_pars_vertex:bv,logdepthbuf_vertex:Sv,map_fragment:wv,map_pars_fragment:Av,map_particle_fragment:Ev,map_particle_pars_fragment:Tv,metalnessmap_fragment:Cv,metalnessmap_pars_fragment:Rv,morphinstance_vertex:Pv,morphcolor_vertex:Iv,morphnormal_vertex:Lv,morphtarget_pars_vertex:Dv,morphtarget_vertex:Nv,normal_fragment_begin:Uv,normal_fragment_maps:Fv,normal_pars_fragment:Ov,normal_pars_vertex:zv,normal_vertex:Bv,normalmap_pars_fragment:kv,clearcoat_normal_fragment_begin:Vv,clearcoat_normal_fragment_maps:Hv,clearcoat_pars_fragment:Gv,iridescence_pars_fragment:Wv,opaque_fragment:qv,packing:Xv,premultiplied_alpha_fragment:Yv,project_vertex:Zv,dithering_fragment:Jv,dithering_pars_fragment:Kv,roughnessmap_fragment:$v,roughnessmap_pars_fragment:jv,shadowmap_pars_fragment:Qv,shadowmap_pars_vertex:ex,shadowmap_vertex:tx,shadowmask_pars_fragment:nx,skinbase_vertex:ix,skinning_pars_vertex:sx,skinning_vertex:rx,skinnormal_vertex:ax,specularmap_fragment:ox,specularmap_pars_fragment:lx,tonemapping_fragment:cx,tonemapping_pars_fragment:hx,transmission_fragment:ux,transmission_pars_fragment:dx,uv_pars_fragment:fx,uv_pars_vertex:px,uv_vertex:mx,worldpos_vertex:gx,background_vert:vx,background_frag:xx,backgroundCube_vert:yx,backgroundCube_frag:_x,cube_vert:Mx,cube_frag:bx,depth_vert:Sx,depth_frag:wx,distanceRGBA_vert:Ax,distanceRGBA_frag:Ex,equirect_vert:Tx,equirect_frag:Cx,linedashed_vert:Rx,linedashed_frag:Px,meshbasic_vert:Ix,meshbasic_frag:Lx,meshlambert_vert:Dx,meshlambert_frag:Nx,meshmatcap_vert:Ux,meshmatcap_frag:Fx,meshnormal_vert:Ox,meshnormal_frag:zx,meshphong_vert:Bx,meshphong_frag:kx,meshphysical_vert:Vx,meshphysical_frag:Hx,meshtoon_vert:Gx,meshtoon_frag:Wx,points_vert:qx,points_frag:Xx,shadow_vert:Yx,shadow_frag:Zx,sprite_vert:Jx,sprite_frag:Kx},Ge={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Xn={basic:{uniforms:en([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:en([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new We(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:en([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:en([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:en([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new We(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:en([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:en([Ge.points,Ge.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:en([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:en([Ge.common,Ge.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:en([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:en([Ge.sprite,Ge.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:en([Ge.common,Ge.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:en([Ge.lights,Ge.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Xn.physical={uniforms:en([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Wh={r:0,b:0,g:0},Ns=new fn,$x=new st;function jx(s,e,t,n,i,r,a){let o=new We(0),l=r===!0?0:1,c,h,u=null,p=0,f=null;function m(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function v(x){let _=!1,b=m(x);b===null?d(o,l):b&&b.isColor&&(d(b,1),_=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(x,_){let b=m(_);b&&(b.isCubeTexture||b.mapping===Ts)?(h===void 0&&(h=new Lt(new Vi(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Ds(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ns.copy(_.backgroundRotation),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($x.makeRotationFromEuler(Ns)),h.material.toneMapped=gt.getTransfer(b.colorSpace)!==bt,(u!==b||p!==b.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=b,p=b.version,f=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Lt(new As(2,2),new pn({name:"BackgroundMaterial",uniforms:Ds(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=gt.getTransfer(b.colorSpace)!==bt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||p!==b.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=b,p=b.version,f=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function d(x,_){x.getRGB(Wh,Gd(s)),n.buffers.color.setClear(Wh.r,Wh.g,Wh.b,_,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),l=_,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,d(o,l)},render:v,addToRenderList:g,dispose:y}}function Qx(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null),r=i,a=!1;function o(w,L,F,H,Q){let Y=!1,j=u(H,F,L);r!==j&&(r=j,c(r.object)),Y=f(w,H,F,Q),Y&&m(w,H,F,Q),Q!==null&&e.update(Q,s.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,_(w,L,F,H),Q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function l(){return s.createVertexArray()}function c(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,L,F){let H=F.wireframe===!0,Q=n[w.id];Q===void 0&&(Q={},n[w.id]=Q);let Y=Q[L.id];Y===void 0&&(Y={},Q[L.id]=Y);let j=Y[H];return j===void 0&&(j=p(l()),Y[H]=j),j}function p(w){let L=[],F=[],H=[];for(let Q=0;Q<t;Q++)L[Q]=0,F[Q]=0,H[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:H,object:w,attributes:{},index:null}}function f(w,L,F,H){let Q=r.attributes,Y=L.attributes,j=0,me=F.getAttributes();for(let Z in me)if(me[Z].location>=0){let J=Q[Z],K=Y[Z];if(K===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(K=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(K=w.instanceColor)),J===void 0||J.attribute!==K||K&&J.data!==K.data)return!0;j++}return r.attributesNum!==j||r.index!==H}function m(w,L,F,H){let Q={},Y=L.attributes,j=0,me=F.getAttributes();for(let Z in me)if(me[Z].location>=0){let J=Y[Z];J===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(J=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(J=w.instanceColor));let K={};K.attribute=J,J&&J.data&&(K.data=J.data),Q[Z]=K,j++}r.attributes=Q,r.attributesNum=j,r.index=H}function v(){let w=r.newAttributes;for(let L=0,F=w.length;L<F;L++)w[L]=0}function g(w){d(w,0)}function d(w,L){let F=r.newAttributes,H=r.enabledAttributes,Q=r.attributeDivisors;F[w]=1,H[w]===0&&(s.enableVertexAttribArray(w),H[w]=1),Q[w]!==L&&(s.vertexAttribDivisor(w,L),Q[w]=L)}function y(){let w=r.newAttributes,L=r.enabledAttributes;for(let F=0,H=L.length;F<H;F++)L[F]!==w[F]&&(s.disableVertexAttribArray(F),L[F]=0)}function x(w,L,F,H,Q,Y,j){j===!0?s.vertexAttribIPointer(w,L,F,Q,Y):s.vertexAttribPointer(w,L,F,H,Q,Y)}function _(w,L,F,H){v();let Q=H.attributes,Y=F.getAttributes(),j=L.defaultAttributeValues;for(let me in Y){let Z=Y[me];if(Z.location>=0){let q=Q[me];if(q===void 0&&(me==="instanceMatrix"&&w.instanceMatrix&&(q=w.instanceMatrix),me==="instanceColor"&&w.instanceColor&&(q=w.instanceColor)),q!==void 0){let J=q.normalized,K=q.itemSize,ue=e.get(q);if(ue===void 0)continue;let de=ue.buffer,re=ue.type,Me=ue.bytesPerElement,G=re===s.INT||re===s.UNSIGNED_INT||q.gpuType===Zo;if(q.isInterleavedBufferAttribute){let $=q.data,xe=$.stride,we=q.offset;if($.isInstancedInterleavedBuffer){for(let Ue=0;Ue<Z.locationSize;Ue++)d(Z.location+Ue,$.meshPerAttribute);w.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Ue=0;Ue<Z.locationSize;Ue++)g(Z.location+Ue);s.bindBuffer(s.ARRAY_BUFFER,de);for(let Ue=0;Ue<Z.locationSize;Ue++)x(Z.location+Ue,K/Z.locationSize,re,J,xe*Me,(we+K/Z.locationSize*Ue)*Me,G)}else{if(q.isInstancedBufferAttribute){for(let $=0;$<Z.locationSize;$++)d(Z.location+$,q.meshPerAttribute);w.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let $=0;$<Z.locationSize;$++)g(Z.location+$);s.bindBuffer(s.ARRAY_BUFFER,de);for(let $=0;$<Z.locationSize;$++)x(Z.location+$,K/Z.locationSize,re,J,K*Me,K/Z.locationSize*$*Me,G)}}else if(j!==void 0){let J=j[me];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(Z.location,J);break;case 3:s.vertexAttrib3fv(Z.location,J);break;case 4:s.vertexAttrib4fv(Z.location,J);break;default:s.vertexAttrib1fv(Z.location,J)}}}}y()}function b(){C();for(let w in n){let L=n[w];for(let F in L){let H=L[F];for(let Q in H)h(H[Q].object),delete H[Q];delete L[F]}delete n[w]}}function T(w){if(n[w.id]===void 0)return;let L=n[w.id];for(let F in L){let H=L[F];for(let Q in H)h(H[Q].object),delete H[Q];delete L[F]}delete n[w.id]}function E(w){for(let L in n){let F=n[L];if(F[w.id]===void 0)continue;let H=F[w.id];for(let Q in H)h(H[Q].object),delete H[Q];delete F[w.id]}}function C(){S(),a=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function ey(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function l(c,h,u,p){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],p[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*p[v];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ty(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(E){return!(E!==jt&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let C=E===Ps&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Ln&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==on&&!C)}function l(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:b,maxSamples:T}}function ny(s){let e=this,t=null,n=0,i=!1,r=!1,a=new On,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||i;return i=p,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,f){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,d=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,x=y*4,_=d.clippingState||null;l.value=_,_=h(m,p,x,f);for(let b=0;b!==x;++b)_[b]=t[b];d.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,p,f,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let d=f+v*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<d)&&(g=new Float32Array(d));for(let x=0,_=f;x!==v;++x,_+=4)a.copy(u[x]).applyMatrix4(y,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function iy(s){let e=new WeakMap;function t(a,o){return o===Hr?a.mapping=ni:o===Gr&&(a.mapping=Mi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Hr||o===Gr)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Ca(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var jr=4,Rm=[.125,.215,.35,.446,.526,.582],Os=20,Kd=new Es,Pm=new We,$d=null,jd=0,Qd=0,ef=!1,Fs=(1+Math.sqrt(5))/2,$r=1/Fs,Im=[new D(-Fs,$r,0),new D(Fs,$r,0),new D(-$r,0,Fs),new D($r,0,Fs),new D(0,Fs,-$r),new D(0,Fs,$r),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],sy=new D,Pl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=sy}=r;$d=this._renderer.getRenderTarget(),jd=this._renderer.getActiveCubeFace(),Qd=this._renderer.getActiveMipmapLevel(),ef=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($d,jd,Qd),this._renderer.xr.enabled=ef,e.scissorTest=!1,qh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ni||e.mapping===Mi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$d=this._renderer.getRenderTarget(),jd=this._renderer.getActiveCubeFace(),Qd=this._renderer.getActiveMipmapLevel(),ef=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ut,minFilter:Ut,generateMipmaps:!1,type:Ps,format:jt,colorSpace:ki,depthBuffer:!1},i=Lm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lm(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ry(r)),this._blurMaterial=ay(r,e,t)}return i}_compileMaterial(e){let t=new Lt(this._lodPlanes[0],e);this._renderer.compile(t,Kd)}_sceneToCubeUV(e,t,n,i,r){let l=new Nt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,f=u.toneMapping;u.getClearColor(Pm),u.toneMapping=ti,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let v=new Vn({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),g=new Lt(new Vi,v),d=!1,y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,d=!0):(v.color.copy(Pm),d=!0);for(let x=0;x<6;x++){let _=x%3;_===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):_===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));let b=this._cubeSize;qh(i,_*b,x>2?b:0,b,b),u.setRenderTarget(i),d&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=p,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ni||e.mapping===Mi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dm());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Lt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;qh(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Kd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Im[(i-r-1)%Im.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Lt(this._lodPlanes[i],c),p=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Os-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):Os;g>Os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Os}`);let d=[],y=0;for(let E=0;E<Os;++E){let C=E/v,S=Math.exp(-C*C/2);d.push(S),E===0?y+=S:E<g&&(y+=2*S)}for(let E=0;E<d.length;E++)d[E]=d[E]/y;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:x}=this;p.dTheta.value=m,p.mipInt.value=x-n;let _=this._sizeLods[i],b=3*_*(i>x-jr?i-x+jr:0),T=4*(this._cubeSize-_);qh(t,b,T,3*_,2*_),l.setRenderTarget(t),l.render(u,Kd)}};function ry(s){let e=[],t=[],n=[],i=s,r=s-jr+1+Rm.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let l=1/o;a>s-jr?l=Rm[a-s+jr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,v=3,g=2,d=1,y=new Float32Array(v*m*f),x=new Float32Array(g*m*f),_=new Float32Array(d*m*f);for(let T=0;T<f;T++){let E=T%3*2/3-1,C=T>2?0:-1,S=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];y.set(S,v*m*T),x.set(p,g*m*T);let w=[T,T,T,T,T,T];_.set(w,d*m*T)}let b=new ht;b.setAttribute("position",new _t(y,v)),b.setAttribute("uv",new _t(x,g)),b.setAttribute("faceIndex",new _t(_,d)),e.push(b),i>jr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Lm(s,e,t){let n=new wn(s,e,t);return n.texture.mapping=Ts,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qh(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function ay(s,e,t){let n=new Float32Array(Os),i=new D(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:Os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:uf(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Dm(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uf(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Nm(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function uf(){return`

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
	`}function oy(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Hr||l===Gr,h=l===ni||l===Mi;if(c||h){let u=e.get(o),p=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Pl(s)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Pl(s)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function ly(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&pr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function cy(s,e,t,n){let i={},r=new WeakMap;function a(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id];let f=r.get(p);f&&(e.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(u,p){return i[p.id]===!0||(p.addEventListener("dispose",a),i[p.id]=!0,t.memory.geometries++),p}function l(u){let p=u.attributes;for(let f in p)e.update(p[f],s.ARRAY_BUFFER)}function c(u){let p=[],f=u.index,m=u.attributes.position,v=0;if(f!==null){let y=f.array;v=f.version;for(let x=0,_=y.length;x<_;x+=3){let b=y[x+0],T=y[x+1],E=y[x+2];p.push(b,T,T,E,E,b)}}else if(m!==void 0){let y=m.array;v=m.version;for(let x=0,_=y.length/3-1;x<_;x+=3){let b=x+0,T=x+1,E=x+2;p.push(b,T,T,E,E,b)}}else return;let g=new(Vd(p)?vr:gr)(p,1);g.version=v;let d=r.get(u);d&&e.remove(d),r.set(u,g)}function h(u){let p=r.get(u);if(p){let f=u.index;f!==null&&p.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function hy(s,e,t){let n;function i(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){s.drawElements(n,f,r,p*a),t.update(f,n,1)}function c(p,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,p*a,m),t.update(f,n,m))}function h(p,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,m);let g=0;for(let d=0;d<m;d++)g+=f[d];t.update(g,n,1)}function u(p,f,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<p.length;d++)c(p[d]/a,f[d],v[d]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,v,0,m);let d=0;for(let y=0;y<m;y++)d+=f[y]*v[y];t.update(d,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function uy(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function dy(s,e,t){let n=new WeakMap,i=new vt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==u){let S=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],x=0;f===!0&&(x=1),m===!0&&(x=2),v===!0&&(x=3);let _=o.attributes.position.count*x,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*b*4*u),E=new gs(T,_,b,u);E.type=on,E.needsUpdate=!0;let C=x*4;for(let w=0;w<u;w++){let L=g[w],F=d[w],H=y[w],Q=_*b*4*w;for(let Y=0;Y<L.count;Y++){let j=Y*C;f===!0&&(i.fromBufferAttribute(L,Y),T[Q+j+0]=i.x,T[Q+j+1]=i.y,T[Q+j+2]=i.z,T[Q+j+3]=0),m===!0&&(i.fromBufferAttribute(F,Y),T[Q+j+4]=i.x,T[Q+j+5]=i.y,T[Q+j+6]=i.z,T[Q+j+7]=0),v===!0&&(i.fromBufferAttribute(H,Y),T[Q+j+8]=i.x,T[Q+j+9]=i.y,T[Q+j+10]=i.z,T[Q+j+11]=H.itemSize===4?i.w:1)}}p={count:u,texture:E,size:new Ce(_,b)},n.set(o,p),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function fy(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;i.get(p)!==c&&(p.update(),i.set(p,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Qm=new It,Um=new Mr(1,1),e0=new gs,t0=new gi,n0=new Hi,Fm=[],Om=[],zm=new Float32Array(16),Bm=new Float32Array(9),km=new Float32Array(4);function ea(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Fm[i];if(r===void 0&&(r=new Float32Array(i),Fm[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Gt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Wt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Yh(s,e){let t=Om[e];t===void 0&&(t=new Int32Array(e),Om[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function py(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function my(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2fv(this.addr,e),Wt(t,e)}}function gy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;s.uniform3fv(this.addr,e),Wt(t,e)}}function vy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4fv(this.addr,e),Wt(t,e)}}function xy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;km.set(n),s.uniformMatrix2fv(this.addr,!1,km),Wt(t,n)}}function yy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;Bm.set(n),s.uniformMatrix3fv(this.addr,!1,Bm),Wt(t,n)}}function _y(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;zm.set(n),s.uniformMatrix4fv(this.addr,!1,zm),Wt(t,n)}}function My(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function by(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2iv(this.addr,e),Wt(t,e)}}function Sy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;s.uniform3iv(this.addr,e),Wt(t,e)}}function wy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4iv(this.addr,e),Wt(t,e)}}function Ay(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Ey(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2uiv(this.addr,e),Wt(t,e)}}function Ty(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;s.uniform3uiv(this.addr,e),Wt(t,e)}}function Cy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4uiv(this.addr,e),Wt(t,e)}}function Ry(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Um.compareFunction=Vh,r=Um):r=Qm,t.setTexture2D(e||r,i)}function Py(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||t0,i)}function Iy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||n0,i)}function Ly(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||e0,i)}function Dy(s){switch(s){case 5126:return py;case 35664:return my;case 35665:return gy;case 35666:return vy;case 35674:return xy;case 35675:return yy;case 35676:return _y;case 5124:case 35670:return My;case 35667:case 35671:return by;case 35668:case 35672:return Sy;case 35669:case 35673:return wy;case 5125:return Ay;case 36294:return Ey;case 36295:return Ty;case 36296:return Cy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ry;case 35679:case 36299:case 36307:return Py;case 35680:case 36300:case 36308:case 36293:return Iy;case 36289:case 36303:case 36311:case 36292:return Ly}}function Ny(s,e){s.uniform1fv(this.addr,e)}function Uy(s,e){let t=ea(e,this.size,2);s.uniform2fv(this.addr,t)}function Fy(s,e){let t=ea(e,this.size,3);s.uniform3fv(this.addr,t)}function Oy(s,e){let t=ea(e,this.size,4);s.uniform4fv(this.addr,t)}function zy(s,e){let t=ea(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function By(s,e){let t=ea(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ky(s,e){let t=ea(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Vy(s,e){s.uniform1iv(this.addr,e)}function Hy(s,e){s.uniform2iv(this.addr,e)}function Gy(s,e){s.uniform3iv(this.addr,e)}function Wy(s,e){s.uniform4iv(this.addr,e)}function qy(s,e){s.uniform1uiv(this.addr,e)}function Xy(s,e){s.uniform2uiv(this.addr,e)}function Yy(s,e){s.uniform3uiv(this.addr,e)}function Zy(s,e){s.uniform4uiv(this.addr,e)}function Jy(s,e,t){let n=this.cache,i=e.length,r=Yh(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Qm,r[a])}function Ky(s,e,t){let n=this.cache,i=e.length,r=Yh(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||t0,r[a])}function $y(s,e,t){let n=this.cache,i=e.length,r=Yh(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||n0,r[a])}function jy(s,e,t){let n=this.cache,i=e.length,r=Yh(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||e0,r[a])}function Qy(s){switch(s){case 5126:return Ny;case 35664:return Uy;case 35665:return Fy;case 35666:return Oy;case 35674:return zy;case 35675:return By;case 35676:return ky;case 5124:case 35670:return Vy;case 35667:case 35671:return Hy;case 35668:case 35672:return Gy;case 35669:case 35673:return Wy;case 5125:return qy;case 36294:return Xy;case 36295:return Yy;case 36296:return Zy;case 35678:case 36198:case 36298:case 36306:case 35682:return Jy;case 35679:case 36299:case 36307:return Ky;case 35680:case 36300:case 36308:case 36293:return $y;case 36289:case 36303:case 36311:case 36292:return jy}}var nf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dy(t.type)}},sf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qy(t.type)}},rf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},tf=/(\w+)(\])?(\[|\.)?/g;function Vm(s,e){s.seq.push(e),s.map[e.id]=e}function e2(s,e,t){let n=s.name,i=n.length;for(tf.lastIndex=0;;){let r=tf.exec(n),a=tf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Vm(t,c===void 0?new nf(o,s,e):new sf(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new rf(o),Vm(t,u)),t=u}}}var Qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);e2(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Hm(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var t2=37297,n2=0;function i2(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Gm=new at;function s2(s){gt._getMatrix(Gm,gt.workingColorSpace,s);let e=`mat3( ${Gm.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(s)){case ur:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Wm(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+i2(s.getShaderSource(e),o)}else return r}function r2(s,e){let t=s2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function a2(s,e){let t;switch(e){case yd:t="Linear";break;case _d:t="Reinhard";break;case Md:t="Cineon";break;case bd:t="ACESFilmic";break;case wd:t="AgX";break;case Ad:t="Neutral";break;case Sd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xh=new D;function o2(){gt.getLuminanceCoefficients(Xh);let s=Xh.x.toFixed(4),e=Xh.y.toFixed(4),t=Xh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rl).join(`
`)}function c2(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function h2(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Rl(s){return s!==""}function qm(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var u2=/^[ \t]*#include +<([\w\d./]+)>/gm;function af(s){return s.replace(u2,f2)}var d2=new Map;function f2(s,e){let t=dt[e];if(t===void 0){let n=d2.get(e);if(n!==void 0)t=dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return af(t)}var p2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ym(s){return s.replace(p2,m2)}function m2(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Zm(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function g2(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Rh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ju?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Wn&&(e="SHADOWMAP_TYPE_VSM"),e}function v2(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ni:case Mi:e="ENVMAP_TYPE_CUBE";break;case Ts:e="ENVMAP_TYPE_CUBE_UV";break}return e}function x2(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Mi&&(e="ENVMAP_MODE_REFRACTION"),e}function y2(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Vr:e="ENVMAP_BLENDING_MULTIPLY";break;case vd:e="ENVMAP_BLENDING_MIX";break;case xd:e="ENVMAP_BLENDING_ADD";break}return e}function _2(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function M2(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=g2(t),c=v2(t),h=x2(t),u=y2(t),p=_2(t),f=l2(t),m=c2(r),v=i.createProgram(),g,d,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Rl).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Rl).join(`
`),d.length>0&&(d+=`
`)):(g=[Zm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rl).join(`
`),d=[Zm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?dt.tonemapping_pars_fragment:"",t.toneMapping!==ti?a2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,r2("linearToOutputTexel",t.outputColorSpace),o2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rl).join(`
`)),a=af(a),a=qm(a,t),a=Xm(a,t),o=af(o),o=qm(o,t),o=Xm(o,t),a=Ym(a),o=Ym(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",t.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=y+g+a,_=y+d+o,b=Hm(i,i.VERTEX_SHADER,x),T=Hm(i,i.FRAGMENT_SHADER,_);i.attachShader(v,b),i.attachShader(v,T),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function E(L){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(v)||"",H=i.getShaderInfoLog(b)||"",Q=i.getShaderInfoLog(T)||"",Y=F.trim(),j=H.trim(),me=Q.trim(),Z=!0,q=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,b,T);else{let J=Wm(i,b,"vertex"),K=Wm(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+Y+`
`+J+`
`+K)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(j===""||me==="")&&(q=!1);q&&(L.diagnostics={runnable:Z,programLog:Y,vertexShader:{log:j,prefix:g},fragmentShader:{log:me,prefix:d}})}i.deleteShader(b),i.deleteShader(T),C=new Qr(i,v),S=h2(i,v)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(v,t2)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=n2++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=T,this}var b2=0,of=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lf(e),t.set(e,n)),n}},lf=class{constructor(e){this.id=b2++,this.code=e,this.usedTimes=0}};function S2(s,e,t,n,i,r,a){let o=new vs,l=new of,c=new Set,h=[],u=i.logarithmicDepthBuffer,p=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,w,L,F,H){let Q=F.fog,Y=H.geometry,j=S.isMeshStandardMaterial?F.environment:null,me=(S.isMeshStandardMaterial?t:e).get(S.envMap||j),Z=me&&me.mapping===Ts?me.image.height:null,q=m[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let J=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,K=J!==void 0?J.length:0,ue=0;Y.morphAttributes.position!==void 0&&(ue=1),Y.morphAttributes.normal!==void 0&&(ue=2),Y.morphAttributes.color!==void 0&&(ue=3);let de,re,Me,G;if(q){let oe=Xn[q];de=oe.vertexShader,re=oe.fragmentShader}else de=S.vertexShader,re=S.fragmentShader,l.update(S),Me=l.getVertexShaderID(S),G=l.getFragmentShaderID(S);let $=s.getRenderTarget(),xe=s.state.buffers.depth.getReversed(),we=H.isInstancedMesh===!0,Ue=H.isBatchedMesh===!0,$e=!!S.map,Xe=!!S.matcap,N=!!me,ge=!!S.aoMap,le=!!S.lightMap,pe=!!S.bumpMap,B=!!S.normalMap,ie=!!S.displacementMap,ae=!!S.emissiveMap,ce=!!S.metalnessMap,be=!!S.roughnessMap,_e=S.anisotropy>0,A=S.clearcoat>0,M=S.dispersion>0,U=S.iridescence>0,X=S.sheen>0,se=S.transmission>0,W=_e&&!!S.anisotropyMap,fe=A&&!!S.clearcoatMap,te=A&&!!S.clearcoatNormalMap,De=A&&!!S.clearcoatRoughnessMap,Ae=U&&!!S.iridescenceMap,ve=U&&!!S.iridescenceThicknessMap,Re=X&&!!S.sheenColorMap,Ve=X&&!!S.sheenRoughnessMap,ke=!!S.specularMap,Ne=!!S.specularColorMap,Ye=!!S.specularIntensityMap,z=se&&!!S.transmissionMap,Pe=se&&!!S.thicknessMap,Fe=!!S.gradientMap,He=!!S.alphaMap,Ee=S.alphaTest>0,he=!!S.alphaHash,P=!!S.extensions,O=ti;S.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(O=s.toneMapping);let ne={shaderID:q,shaderType:S.type,shaderName:S.name,vertexShader:de,fragmentShader:re,defines:S.defines,customVertexShaderID:Me,customFragmentShaderID:G,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ue,batchingColor:Ue&&H._colorsTexture!==null,instancing:we,instancingColor:we&&H.instanceColor!==null,instancingMorph:we&&H.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:$===null?s.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ki,alphaToCoverage:!!S.alphaToCoverage,map:$e,matcap:Xe,envMap:N,envMapMode:N&&me.mapping,envMapCubeUVHeight:Z,aoMap:ge,lightMap:le,bumpMap:pe,normalMap:B,displacementMap:p&&ie,emissiveMap:ae,normalMapObjectSpace:B&&S.normalMapType===Ld,normalMapTangentSpace:B&&S.normalMapType===bi,metalnessMap:ce,roughnessMap:be,anisotropy:_e,anisotropyMap:W,clearcoat:A,clearcoatMap:fe,clearcoatNormalMap:te,clearcoatRoughnessMap:De,dispersion:M,iridescence:U,iridescenceMap:Ae,iridescenceThicknessMap:ve,sheen:X,sheenColorMap:Re,sheenRoughnessMap:Ve,specularMap:ke,specularColorMap:Ne,specularIntensityMap:Ye,transmission:se,transmissionMap:z,thicknessMap:Pe,gradientMap:Fe,opaque:S.transparent===!1&&S.blending===Oi&&S.alphaToCoverage===!1,alphaMap:He,alphaTest:Ee,alphaHash:he,combine:S.combine,mapUv:$e&&v(S.map.channel),aoMapUv:ge&&v(S.aoMap.channel),lightMapUv:le&&v(S.lightMap.channel),bumpMapUv:pe&&v(S.bumpMap.channel),normalMapUv:B&&v(S.normalMap.channel),displacementMapUv:ie&&v(S.displacementMap.channel),emissiveMapUv:ae&&v(S.emissiveMap.channel),metalnessMapUv:ce&&v(S.metalnessMap.channel),roughnessMapUv:be&&v(S.roughnessMap.channel),anisotropyMapUv:W&&v(S.anisotropyMap.channel),clearcoatMapUv:fe&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:te&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&v(S.sheenRoughnessMap.channel),specularMapUv:ke&&v(S.specularMap.channel),specularColorMapUv:Ne&&v(S.specularColorMap.channel),specularIntensityMapUv:Ye&&v(S.specularIntensityMap.channel),transmissionMapUv:z&&v(S.transmissionMap.channel),thicknessMapUv:Pe&&v(S.thicknessMap.channel),alphaMapUv:He&&v(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(B||_e),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Y.attributes.uv&&($e||He),fog:!!Q,useFog:S.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xe,skinning:H.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ue,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:O,decodeVideoTexture:$e&&S.map.isVideoTexture===!0&&gt.getTransfer(S.map.colorSpace)===bt,decodeVideoTextureEmissive:ae&&S.emissiveMap.isVideoTexture===!0&&gt.getTransfer(S.emissiveMap.colorSpace)===bt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===qn,flipSided:S.side===Qt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:P&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(P&&S.extensions.multiDraw===!0||Ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ne.vertexUv1s=c.has(1),ne.vertexUv2s=c.has(2),ne.vertexUv3s=c.has(3),c.clear(),ne}function d(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let L in S.defines)w.push(L),w.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(y(w,S),x(w,S),w.push(s.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function y(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function x(S,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){let w=m[S.type],L;if(w){let F=Xn[w];L=Wd.clone(F.uniforms)}else L=S.uniforms;return L}function b(S,w){let L;for(let F=0,H=h.length;F<H;F++){let Q=h[F];if(Q.cacheKey===w){L=Q,++L.usedTimes;break}}return L===void 0&&(L=new M2(s,w,S,r),h.push(L)),L}function T(S){if(--S.usedTimes===0){let w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:_,acquireProgram:b,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:C}}function w2(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function A2(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Jm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Km(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,p,f,m,v,g){let d=s[e];return d===void 0?(d={id:u.id,object:u,geometry:p,material:f,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},s[e]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=f,d.groupOrder=m,d.renderOrder=u.renderOrder,d.z=v,d.group=g),e++,d}function o(u,p,f,m,v,g){let d=a(u,p,f,m,v,g);f.transmission>0?n.push(d):f.transparent===!0?i.push(d):t.push(d)}function l(u,p,f,m,v,g){let d=a(u,p,f,m,v,g);f.transmission>0?n.unshift(d):f.transparent===!0?i.unshift(d):t.unshift(d)}function c(u,p){t.length>1&&t.sort(u||A2),n.length>1&&n.sort(p||Jm),i.length>1&&i.sort(p||Jm)}function h(){for(let u=e,p=s.length;u<p;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function E2(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Km,s.set(n,[a])):i>=r.length?(a=new Km,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function T2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new We};break;case"SpotLight":t={position:new D,direction:new D,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new D,halfWidth:new D,halfHeight:new D};break}return s[e.id]=t,t}}}function C2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var R2=0;function P2(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function I2(s){let e=new T2,t=C2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let i=new D,r=new st,a=new st;function o(c){let h=0,u=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,v=0,g=0,d=0,y=0,x=0,_=0,b=0,T=0,E=0;c.sort(P2);for(let S=0,w=c.length;S<w;S++){let L=c[S],F=L.color,H=L.intensity,Q=L.distance,Y=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=F.r*H,u+=F.g*H,p+=F.b*H;else if(L.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(L.sh.coefficients[j],H);E++}else if(L.isDirectionalLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let me=L.shadow,Z=t.get(L);Z.shadowIntensity=me.intensity,Z.shadowBias=me.bias,Z.shadowNormalBias=me.normalBias,Z.shadowRadius=me.radius,Z.shadowMapSize=me.mapSize,n.directionalShadow[f]=Z,n.directionalShadowMap[f]=Y,n.directionalShadowMatrix[f]=L.shadow.matrix,y++}n.directional[f]=j,f++}else if(L.isSpotLight){let j=e.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(F).multiplyScalar(H),j.distance=Q,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,n.spot[v]=j;let me=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,me.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[v]=me.matrix,L.castShadow){let Z=t.get(L);Z.shadowIntensity=me.intensity,Z.shadowBias=me.bias,Z.shadowNormalBias=me.normalBias,Z.shadowRadius=me.radius,Z.shadowMapSize=me.mapSize,n.spotShadow[v]=Z,n.spotShadowMap[v]=Y,_++}v++}else if(L.isRectAreaLight){let j=e.get(L);j.color.copy(F).multiplyScalar(H),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=j,g++}else if(L.isPointLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){let me=L.shadow,Z=t.get(L);Z.shadowIntensity=me.intensity,Z.shadowBias=me.bias,Z.shadowNormalBias=me.normalBias,Z.shadowRadius=me.radius,Z.shadowMapSize=me.mapSize,Z.shadowCameraNear=me.camera.near,Z.shadowCameraFar=me.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=Y,n.pointShadowMatrix[m]=L.shadow.matrix,x++}n.point[m]=j,m++}else if(L.isHemisphereLight){let j=e.get(L);j.skyColor.copy(L.color).multiplyScalar(H),j.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[d]=j,d++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let C=n.hash;(C.directionalLength!==f||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==d||C.numDirectionalShadows!==y||C.numPointShadows!==x||C.numSpotShadows!==_||C.numSpotMaps!==b||C.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+b-T,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,C.directionalLength=f,C.pointLength=m,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=d,C.numDirectionalShadows=y,C.numPointShadows=x,C.numSpotShadows=_,C.numSpotMaps=b,C.numLightProbes=E,n.version=R2++)}function l(c,h){let u=0,p=0,f=0,m=0,v=0,g=h.matrixWorldInverse;for(let d=0,y=c.length;d<y;d++){let x=c[d];if(x.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(x.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),f++}else if(x.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){let _=n.point[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),p++}else if(x.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function $m(s){let e=new I2(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function L2(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new $m(s),e.set(i,[o])):r>=a.length?(o=new $m(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var D2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N2=`uniform sampler2D shadow_pass;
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
}`;function U2(s,e,t){let n=new yi,i=new Ce,r=new Ce,a=new vt,o=new Nr({depthPacking:Id}),l=new Ur,c={},h=t.maxTextureSize,u={[$n]:Qt,[Qt]:$n,[qn]:qn},p=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:D2,fragmentShader:N2}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let m=new ht;m.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Lt(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rh;let d=this.type;this.render=function(T,E,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let S=s.getRenderTarget(),w=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),F=s.state;F.setBlending(ei),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=d!==Wn&&this.type===Wn,Q=d===Wn&&this.type!==Wn;for(let Y=0,j=T.length;Y<j;Y++){let me=T[Y],Z=me.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",me,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;i.copy(Z.mapSize);let q=Z.getFrameExtents();if(i.multiply(q),r.copy(Z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/q.x),i.x=r.x*q.x,Z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/q.y),i.y=r.y*q.y,Z.mapSize.y=r.y)),Z.map===null||H===!0||Q===!0){let K=this.type!==Wn?{minFilter:Xt,magFilter:Xt}:{};Z.map!==null&&Z.map.dispose(),Z.map=new wn(i.x,i.y,K),Z.map.texture.name=me.name+".shadowMap",Z.camera.updateProjectionMatrix()}s.setRenderTarget(Z.map),s.clear();let J=Z.getViewportCount();for(let K=0;K<J;K++){let ue=Z.getViewport(K);a.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),F.viewport(a),Z.updateMatrices(me,K),n=Z.getFrustum(),_(E,C,Z.camera,me,this.type)}Z.isPointLightShadow!==!0&&this.type===Wn&&y(Z,C),Z.needsUpdate=!1}d=this.type,g.needsUpdate=!1,s.setRenderTarget(S,w,L)};function y(T,E){let C=e.update(v);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new wn(i.x,i.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(E,null,C,p,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(E,null,C,f,v,null)}function x(T,E,C,S){let w=null,L=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)w=L;else if(w=C.isPointLight===!0?l:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let F=w.uuid,H=E.uuid,Q=c[F];Q===void 0&&(Q={},c[F]=Q);let Y=Q[H];Y===void 0&&(Y=w.clone(),Q[H]=Y,E.addEventListener("dispose",b)),w=Y}if(w.visible=E.visible,w.wireframe=E.wireframe,S===Wn?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:u[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let F=s.properties.get(w);F.light=C}return w}function _(T,E,C,S,w){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===Wn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let H=e.update(T),Q=T.material;if(Array.isArray(Q)){let Y=H.groups;for(let j=0,me=Y.length;j<me;j++){let Z=Y[j],q=Q[Z.materialIndex];if(q&&q.visible){let J=x(T,q,S,w);T.onBeforeShadow(s,T,E,C,H,J,Z),s.renderBufferDirect(C,null,H,J,T,Z),T.onAfterShadow(s,T,E,C,H,J,Z)}}}else if(Q.visible){let Y=x(T,Q,S,w);T.onBeforeShadow(s,T,E,C,H,Y,null),s.renderBufferDirect(C,null,H,Y,T,null),T.onAfterShadow(s,T,E,C,H,Y,null)}}let F=T.children;for(let H=0,Q=F.length;H<Q;H++)_(F[H],E,C,S,w)}function b(T){T.target.removeEventListener("dispose",b);for(let C in c){let S=c[C],w=T.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var F2={[ko]:Vo,[Ho]:qo,[Go]:Xo,[zi]:Wo,[Vo]:ko,[qo]:Ho,[Xo]:Go,[Wo]:zi};function O2(s,e){function t(){let z=!1,Pe=new vt,Fe=null,He=new vt(0,0,0,0);return{setMask:function(Ee){Fe!==Ee&&!z&&(s.colorMask(Ee,Ee,Ee,Ee),Fe=Ee)},setLocked:function(Ee){z=Ee},setClear:function(Ee,he,P,O,ne){ne===!0&&(Ee*=O,he*=O,P*=O),Pe.set(Ee,he,P,O),He.equals(Pe)===!1&&(s.clearColor(Ee,he,P,O),He.copy(Pe))},reset:function(){z=!1,Fe=null,He.set(-1,0,0,0)}}}function n(){let z=!1,Pe=!1,Fe=null,He=null,Ee=null;return{setReversed:function(he){if(Pe!==he){let P=e.get("EXT_clip_control");he?P.clipControlEXT(P.LOWER_LEFT_EXT,P.ZERO_TO_ONE_EXT):P.clipControlEXT(P.LOWER_LEFT_EXT,P.NEGATIVE_ONE_TO_ONE_EXT),Pe=he;let O=Ee;Ee=null,this.setClear(O)}},getReversed:function(){return Pe},setTest:function(he){he?$(s.DEPTH_TEST):xe(s.DEPTH_TEST)},setMask:function(he){Fe!==he&&!z&&(s.depthMask(he),Fe=he)},setFunc:function(he){if(Pe&&(he=F2[he]),He!==he){switch(he){case ko:s.depthFunc(s.NEVER);break;case Vo:s.depthFunc(s.ALWAYS);break;case Ho:s.depthFunc(s.LESS);break;case zi:s.depthFunc(s.LEQUAL);break;case Go:s.depthFunc(s.EQUAL);break;case Wo:s.depthFunc(s.GEQUAL);break;case qo:s.depthFunc(s.GREATER);break;case Xo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}He=he}},setLocked:function(he){z=he},setClear:function(he){Ee!==he&&(Pe&&(he=1-he),s.clearDepth(he),Ee=he)},reset:function(){z=!1,Fe=null,He=null,Ee=null,Pe=!1}}}function i(){let z=!1,Pe=null,Fe=null,He=null,Ee=null,he=null,P=null,O=null,ne=null;return{setTest:function(oe){z||(oe?$(s.STENCIL_TEST):xe(s.STENCIL_TEST))},setMask:function(oe){Pe!==oe&&!z&&(s.stencilMask(oe),Pe=oe)},setFunc:function(oe,Te,ye){(Fe!==oe||He!==Te||Ee!==ye)&&(s.stencilFunc(oe,Te,ye),Fe=oe,He=Te,Ee=ye)},setOp:function(oe,Te,ye){(he!==oe||P!==Te||O!==ye)&&(s.stencilOp(oe,Te,ye),he=oe,P=Te,O=ye)},setLocked:function(oe){z=oe},setClear:function(oe){ne!==oe&&(s.clearStencil(oe),ne=oe)},reset:function(){z=!1,Pe=null,Fe=null,He=null,Ee=null,he=null,P=null,O=null,ne=null}}}let r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,f=[],m=null,v=!1,g=null,d=null,y=null,x=null,_=null,b=null,T=null,E=new We(0,0,0),C=0,S=!1,w=null,L=null,F=null,H=null,Q=null,Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,me=0,Z=s.getParameter(s.VERSION);Z.indexOf("WebGL")!==-1?(me=parseFloat(/^WebGL (\d)/.exec(Z)[1]),j=me>=1):Z.indexOf("OpenGL ES")!==-1&&(me=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),j=me>=2);let q=null,J={},K=s.getParameter(s.SCISSOR_BOX),ue=s.getParameter(s.VIEWPORT),de=new vt().fromArray(K),re=new vt().fromArray(ue);function Me(z,Pe,Fe,He){let Ee=new Uint8Array(4),he=s.createTexture();s.bindTexture(z,he),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let P=0;P<Fe;P++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(Pe,0,s.RGBA,1,1,He,0,s.RGBA,s.UNSIGNED_BYTE,Ee):s.texImage2D(Pe+P,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ee);return he}let G={};G[s.TEXTURE_2D]=Me(s.TEXTURE_2D,s.TEXTURE_2D,1),G[s.TEXTURE_CUBE_MAP]=Me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[s.TEXTURE_2D_ARRAY]=Me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),G[s.TEXTURE_3D]=Me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(s.DEPTH_TEST),a.setFunc(zi),pe(!1),B(Ch),$(s.CULL_FACE),ge(ei);function $(z){h[z]!==!0&&(s.enable(z),h[z]=!0)}function xe(z){h[z]!==!1&&(s.disable(z),h[z]=!1)}function we(z,Pe){return u[z]!==Pe?(s.bindFramebuffer(z,Pe),u[z]=Pe,z===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Pe),z===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Pe),!0):!1}function Ue(z,Pe){let Fe=f,He=!1;if(z){Fe=p.get(Pe),Fe===void 0&&(Fe=[],p.set(Pe,Fe));let Ee=z.textures;if(Fe.length!==Ee.length||Fe[0]!==s.COLOR_ATTACHMENT0){for(let he=0,P=Ee.length;he<P;he++)Fe[he]=s.COLOR_ATTACHMENT0+he;Fe.length=Ee.length,He=!0}}else Fe[0]!==s.BACK&&(Fe[0]=s.BACK,He=!0);He&&s.drawBuffers(Fe)}function $e(z){return m!==z?(s.useProgram(z),m=z,!0):!1}let Xe={[mi]:s.FUNC_ADD,[ed]:s.FUNC_SUBTRACT,[td]:s.FUNC_REVERSE_SUBTRACT};Xe[nd]=s.MIN,Xe[id]=s.MAX;let N={[sd]:s.ZERO,[rd]:s.ONE,[ad]:s.SRC_COLOR,[Sa]:s.SRC_ALPHA,[dd]:s.SRC_ALPHA_SATURATE,[hd]:s.DST_COLOR,[ld]:s.DST_ALPHA,[od]:s.ONE_MINUS_SRC_COLOR,[wa]:s.ONE_MINUS_SRC_ALPHA,[ud]:s.ONE_MINUS_DST_COLOR,[cd]:s.ONE_MINUS_DST_ALPHA,[fd]:s.CONSTANT_COLOR,[pd]:s.ONE_MINUS_CONSTANT_COLOR,[md]:s.CONSTANT_ALPHA,[gd]:s.ONE_MINUS_CONSTANT_ALPHA};function ge(z,Pe,Fe,He,Ee,he,P,O,ne,oe){if(z===ei){v===!0&&(xe(s.BLEND),v=!1);return}if(v===!1&&($(s.BLEND),v=!0),z!==Qu){if(z!==g||oe!==S){if((d!==mi||_!==mi)&&(s.blendEquation(s.FUNC_ADD),d=mi,_=mi),oe)switch(z){case Oi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ph:s.blendFunc(s.ONE,s.ONE);break;case Ih:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Lh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Oi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ph:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ih:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,x=null,b=null,T=null,E.set(0,0,0),C=0,g=z,S=oe}return}Ee=Ee||Pe,he=he||Fe,P=P||He,(Pe!==d||Ee!==_)&&(s.blendEquationSeparate(Xe[Pe],Xe[Ee]),d=Pe,_=Ee),(Fe!==y||He!==x||he!==b||P!==T)&&(s.blendFuncSeparate(N[Fe],N[He],N[he],N[P]),y=Fe,x=He,b=he,T=P),(O.equals(E)===!1||ne!==C)&&(s.blendColor(O.r,O.g,O.b,ne),E.copy(O),C=ne),g=z,S=!1}function le(z,Pe){z.side===qn?xe(s.CULL_FACE):$(s.CULL_FACE);let Fe=z.side===Qt;Pe&&(Fe=!Fe),pe(Fe),z.blending===Oi&&z.transparent===!1?ge(ei):ge(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let He=z.stencilWrite;o.setTest(He),He&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ae(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?$(s.SAMPLE_ALPHA_TO_COVERAGE):xe(s.SAMPLE_ALPHA_TO_COVERAGE)}function pe(z){w!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),w=z)}function B(z){z!==Ku?($(s.CULL_FACE),z!==L&&(z===Ch?s.cullFace(s.BACK):z===$u?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):xe(s.CULL_FACE),L=z}function ie(z){z!==F&&(j&&s.lineWidth(z),F=z)}function ae(z,Pe,Fe){z?($(s.POLYGON_OFFSET_FILL),(H!==Pe||Q!==Fe)&&(s.polygonOffset(Pe,Fe),H=Pe,Q=Fe)):xe(s.POLYGON_OFFSET_FILL)}function ce(z){z?$(s.SCISSOR_TEST):xe(s.SCISSOR_TEST)}function be(z){z===void 0&&(z=s.TEXTURE0+Y-1),q!==z&&(s.activeTexture(z),q=z)}function _e(z,Pe,Fe){Fe===void 0&&(q===null?Fe=s.TEXTURE0+Y-1:Fe=q);let He=J[Fe];He===void 0&&(He={type:void 0,texture:void 0},J[Fe]=He),(He.type!==z||He.texture!==Pe)&&(q!==Fe&&(s.activeTexture(Fe),q=Fe),s.bindTexture(z,Pe||G[z]),He.type=z,He.texture=Pe)}function A(){let z=J[q];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function M(){try{s.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function U(){try{s.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function X(){try{s.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(){try{s.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function W(){try{s.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function fe(){try{s.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(){try{s.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function De(){try{s.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ae(){try{s.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ve(){try{s.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Re(z){de.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),de.copy(z))}function Ve(z){re.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),re.copy(z))}function ke(z,Pe){let Fe=c.get(Pe);Fe===void 0&&(Fe=new WeakMap,c.set(Pe,Fe));let He=Fe.get(z);He===void 0&&(He=s.getUniformBlockIndex(Pe,z.name),Fe.set(z,He))}function Ne(z,Pe){let He=c.get(Pe).get(z);l.get(Pe)!==He&&(s.uniformBlockBinding(Pe,He,z.__bindingPointIndex),l.set(Pe,He))}function Ye(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},q=null,J={},u={},p=new WeakMap,f=[],m=null,v=!1,g=null,d=null,y=null,x=null,_=null,b=null,T=null,E=new We(0,0,0),C=0,S=!1,w=null,L=null,F=null,H=null,Q=null,de.set(0,0,s.canvas.width,s.canvas.height),re.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:xe,bindFramebuffer:we,drawBuffers:Ue,useProgram:$e,setBlending:ge,setMaterial:le,setFlipSided:pe,setCullFace:B,setLineWidth:ie,setPolygonOffset:ae,setScissorTest:ce,activeTexture:be,bindTexture:_e,unbindTexture:A,compressedTexImage2D:M,compressedTexImage3D:U,texImage2D:Ae,texImage3D:ve,updateUBOMapping:ke,uniformBlockBinding:Ne,texStorage2D:te,texStorage3D:De,texSubImage2D:X,texSubImage3D:se,compressedTexSubImage2D:W,compressedTexSubImage3D:fe,scissor:Re,viewport:Ve,reset:Ye}}function z2(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,h=new WeakMap,u,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,M){return f?new OffscreenCanvas(A,M):fr("canvas")}function v(A,M,U){let X=1,se=_e(A);if((se.width>U||se.height>U)&&(X=U/Math.max(se.width,se.height)),X<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let W=Math.floor(X*se.width),fe=Math.floor(X*se.height);u===void 0&&(u=m(W,fe));let te=M?m(W,fe):u;return te.width=W,te.height=fe,te.getContext("2d").drawImage(A,0,0,W,fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+W+"x"+fe+")."),te}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),A;return A}function g(A){return A.generateMipmaps}function d(A){s.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(A,M,U,X,se=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let W=M;if(M===s.RED&&(U===s.FLOAT&&(W=s.R32F),U===s.HALF_FLOAT&&(W=s.R16F),U===s.UNSIGNED_BYTE&&(W=s.R8)),M===s.RED_INTEGER&&(U===s.UNSIGNED_BYTE&&(W=s.R8UI),U===s.UNSIGNED_SHORT&&(W=s.R16UI),U===s.UNSIGNED_INT&&(W=s.R32UI),U===s.BYTE&&(W=s.R8I),U===s.SHORT&&(W=s.R16I),U===s.INT&&(W=s.R32I)),M===s.RG&&(U===s.FLOAT&&(W=s.RG32F),U===s.HALF_FLOAT&&(W=s.RG16F),U===s.UNSIGNED_BYTE&&(W=s.RG8)),M===s.RG_INTEGER&&(U===s.UNSIGNED_BYTE&&(W=s.RG8UI),U===s.UNSIGNED_SHORT&&(W=s.RG16UI),U===s.UNSIGNED_INT&&(W=s.RG32UI),U===s.BYTE&&(W=s.RG8I),U===s.SHORT&&(W=s.RG16I),U===s.INT&&(W=s.RG32I)),M===s.RGB_INTEGER&&(U===s.UNSIGNED_BYTE&&(W=s.RGB8UI),U===s.UNSIGNED_SHORT&&(W=s.RGB16UI),U===s.UNSIGNED_INT&&(W=s.RGB32UI),U===s.BYTE&&(W=s.RGB8I),U===s.SHORT&&(W=s.RGB16I),U===s.INT&&(W=s.RGB32I)),M===s.RGBA_INTEGER&&(U===s.UNSIGNED_BYTE&&(W=s.RGBA8UI),U===s.UNSIGNED_SHORT&&(W=s.RGBA16UI),U===s.UNSIGNED_INT&&(W=s.RGBA32UI),U===s.BYTE&&(W=s.RGBA8I),U===s.SHORT&&(W=s.RGBA16I),U===s.INT&&(W=s.RGBA32I)),M===s.RGB&&(U===s.UNSIGNED_INT_5_9_9_9_REV&&(W=s.RGB9_E5),U===s.UNSIGNED_INT_10F_11F_11F_REV&&(W=s.R11F_G11F_B10F)),M===s.RGBA){let fe=se?ur:gt.getTransfer(X);U===s.FLOAT&&(W=s.RGBA32F),U===s.HALF_FLOAT&&(W=s.RGBA16F),U===s.UNSIGNED_BYTE&&(W=fe===bt?s.SRGB8_ALPHA8:s.RGBA8),U===s.UNSIGNED_SHORT_4_4_4_4&&(W=s.RGBA4),U===s.UNSIGNED_SHORT_5_5_5_1&&(W=s.RGB5_A1)}return(W===s.R16F||W===s.R32F||W===s.RG16F||W===s.RG32F||W===s.RGBA16F||W===s.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function _(A,M){let U;return A?M===null||M===ii||M===Is?U=s.DEPTH24_STENCIL8:M===on?U=s.DEPTH32F_STENCIL8:M===Rs&&(U=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ii||M===Is?U=s.DEPTH_COMPONENT24:M===on?U=s.DEPTH_COMPONENT32F:M===Rs&&(U=s.DEPTH_COMPONENT16),U}function b(A,M){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==Xt&&A.minFilter!==Ut?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function T(A){let M=A.target;M.removeEventListener("dispose",T),C(M),M.isVideoTexture&&h.delete(M)}function E(A){let M=A.target;M.removeEventListener("dispose",E),w(M)}function C(A){let M=n.get(A);if(M.__webglInit===void 0)return;let U=A.source,X=p.get(U);if(X){let se=X[M.__cacheKey];se.usedTimes--,se.usedTimes===0&&S(A),Object.keys(X).length===0&&p.delete(U)}n.remove(A)}function S(A){let M=n.get(A);s.deleteTexture(M.__webglTexture);let U=A.source,X=p.get(U);delete X[M.__cacheKey],a.memory.textures--}function w(A){let M=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(M.__webglFramebuffer[X]))for(let se=0;se<M.__webglFramebuffer[X].length;se++)s.deleteFramebuffer(M.__webglFramebuffer[X][se]);else s.deleteFramebuffer(M.__webglFramebuffer[X]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[X])}else{if(Array.isArray(M.__webglFramebuffer))for(let X=0;X<M.__webglFramebuffer.length;X++)s.deleteFramebuffer(M.__webglFramebuffer[X]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let X=0;X<M.__webglColorRenderbuffer.length;X++)M.__webglColorRenderbuffer[X]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[X]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let U=A.textures;for(let X=0,se=U.length;X<se;X++){let W=n.get(U[X]);W.__webglTexture&&(s.deleteTexture(W.__webglTexture),a.memory.textures--),n.remove(U[X])}n.remove(A)}let L=0;function F(){L=0}function H(){let A=L;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),L+=1,A}function Q(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function Y(A,M){let U=n.get(A);if(A.isVideoTexture&&ce(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&U.__version!==A.version){let X=A.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(U,A,M);return}}else A.isExternalTexture&&(U.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,U.__webglTexture,s.TEXTURE0+M)}function j(A,M){let U=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&U.__version!==A.version){G(U,A,M);return}t.bindTexture(s.TEXTURE_2D_ARRAY,U.__webglTexture,s.TEXTURE0+M)}function me(A,M){let U=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&U.__version!==A.version){G(U,A,M);return}t.bindTexture(s.TEXTURE_3D,U.__webglTexture,s.TEXTURE0+M)}function Z(A,M){let U=n.get(A);if(A.version>0&&U.__version!==A.version){$(U,A,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+M)}let q={[Bi]:s.REPEAT,[_n]:s.CLAMP_TO_EDGE,[lr]:s.MIRRORED_REPEAT},J={[Xt]:s.NEAREST,[Dh]:s.NEAREST_MIPMAP_NEAREST,[Cs]:s.NEAREST_MIPMAP_LINEAR,[Ut]:s.LINEAR,[Wr]:s.LINEAR_MIPMAP_NEAREST,[En]:s.LINEAR_MIPMAP_LINEAR},K={[Dd]:s.NEVER,[Bd]:s.ALWAYS,[Nd]:s.LESS,[Vh]:s.LEQUAL,[Ud]:s.EQUAL,[zd]:s.GEQUAL,[Fd]:s.GREATER,[Od]:s.NOTEQUAL};function ue(A,M){if(M.type===on&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Ut||M.magFilter===Wr||M.magFilter===Cs||M.magFilter===En||M.minFilter===Ut||M.minFilter===Wr||M.minFilter===Cs||M.minFilter===En)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,q[M.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,q[M.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,q[M.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,J[M.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,J[M.minFilter]),M.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,K[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Xt||M.minFilter!==Cs&&M.minFilter!==En||M.type===on&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function de(A,M){let U=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",T));let X=M.source,se=p.get(X);se===void 0&&(se={},p.set(X,se));let W=Q(M);if(W!==A.__cacheKey){se[W]===void 0&&(se[W]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,U=!0),se[W].usedTimes++;let fe=se[A.__cacheKey];fe!==void 0&&(se[A.__cacheKey].usedTimes--,fe.usedTimes===0&&S(M)),A.__cacheKey=W,A.__webglTexture=se[W].texture}return U}function re(A,M,U){return Math.floor(Math.floor(A/U)/M)}function Me(A,M,U,X){let W=A.updateRanges;if(W.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,U,X,M.data);else{W.sort((ve,Re)=>ve.start-Re.start);let fe=0;for(let ve=1;ve<W.length;ve++){let Re=W[fe],Ve=W[ve],ke=Re.start+Re.count,Ne=re(Ve.start,M.width,4),Ye=re(Re.start,M.width,4);Ve.start<=ke+1&&Ne===Ye&&re(Ve.start+Ve.count-1,M.width,4)===Ne?Re.count=Math.max(Re.count,Ve.start+Ve.count-Re.start):(++fe,W[fe]=Ve)}W.length=fe+1;let te=s.getParameter(s.UNPACK_ROW_LENGTH),De=s.getParameter(s.UNPACK_SKIP_PIXELS),Ae=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let ve=0,Re=W.length;ve<Re;ve++){let Ve=W[ve],ke=Math.floor(Ve.start/4),Ne=Math.ceil(Ve.count/4),Ye=ke%M.width,z=Math.floor(ke/M.width),Pe=Ne,Fe=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ye),s.pixelStorei(s.UNPACK_SKIP_ROWS,z),t.texSubImage2D(s.TEXTURE_2D,0,Ye,z,Pe,Fe,U,X,M.data)}A.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,te),s.pixelStorei(s.UNPACK_SKIP_PIXELS,De),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ae)}}function G(A,M,U){let X=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(X=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(X=s.TEXTURE_3D);let se=de(A,M),W=M.source;t.bindTexture(X,A.__webglTexture,s.TEXTURE0+U);let fe=n.get(W);if(W.version!==fe.__version||se===!0){t.activeTexture(s.TEXTURE0+U);let te=gt.getPrimaries(gt.workingColorSpace),De=M.colorSpace===si?null:gt.getPrimaries(M.colorSpace),Ae=M.colorSpace===si||te===De?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let ve=v(M.image,!1,i.maxTextureSize);ve=be(M,ve);let Re=r.convert(M.format,M.colorSpace),Ve=r.convert(M.type),ke=x(M.internalFormat,Re,Ve,M.colorSpace,M.isVideoTexture);ue(X,M);let Ne,Ye=M.mipmaps,z=M.isVideoTexture!==!0,Pe=fe.__version===void 0||se===!0,Fe=W.dataReady,He=b(M,ve);if(M.isDepthTexture)ke=_(M.format===Ls,M.type),Pe&&(z?t.texStorage2D(s.TEXTURE_2D,1,ke,ve.width,ve.height):t.texImage2D(s.TEXTURE_2D,0,ke,ve.width,ve.height,0,Re,Ve,null));else if(M.isDataTexture)if(Ye.length>0){z&&Pe&&t.texStorage2D(s.TEXTURE_2D,He,ke,Ye[0].width,Ye[0].height);for(let Ee=0,he=Ye.length;Ee<he;Ee++)Ne=Ye[Ee],z?Fe&&t.texSubImage2D(s.TEXTURE_2D,Ee,0,0,Ne.width,Ne.height,Re,Ve,Ne.data):t.texImage2D(s.TEXTURE_2D,Ee,ke,Ne.width,Ne.height,0,Re,Ve,Ne.data);M.generateMipmaps=!1}else z?(Pe&&t.texStorage2D(s.TEXTURE_2D,He,ke,ve.width,ve.height),Fe&&Me(M,ve,Re,Ve)):t.texImage2D(s.TEXTURE_2D,0,ke,ve.width,ve.height,0,Re,Ve,ve.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){z&&Pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,He,ke,Ye[0].width,Ye[0].height,ve.depth);for(let Ee=0,he=Ye.length;Ee<he;Ee++)if(Ne=Ye[Ee],M.format!==jt)if(Re!==null)if(z){if(Fe)if(M.layerUpdates.size>0){let P=Gh(Ne.width,Ne.height,M.format,M.type);for(let O of M.layerUpdates){let ne=Ne.data.subarray(O*P/Ne.data.BYTES_PER_ELEMENT,(O+1)*P/Ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,O,Ne.width,Ne.height,1,Re,ne)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,0,Ne.width,Ne.height,ve.depth,Re,Ne.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Ee,ke,Ne.width,Ne.height,ve.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Fe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,0,Ne.width,Ne.height,ve.depth,Re,Ve,Ne.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Ee,ke,Ne.width,Ne.height,ve.depth,0,Re,Ve,Ne.data)}else{z&&Pe&&t.texStorage2D(s.TEXTURE_2D,He,ke,Ye[0].width,Ye[0].height);for(let Ee=0,he=Ye.length;Ee<he;Ee++)Ne=Ye[Ee],M.format!==jt?Re!==null?z?Fe&&t.compressedTexSubImage2D(s.TEXTURE_2D,Ee,0,0,Ne.width,Ne.height,Re,Ne.data):t.compressedTexImage2D(s.TEXTURE_2D,Ee,ke,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Fe&&t.texSubImage2D(s.TEXTURE_2D,Ee,0,0,Ne.width,Ne.height,Re,Ve,Ne.data):t.texImage2D(s.TEXTURE_2D,Ee,ke,Ne.width,Ne.height,0,Re,Ve,Ne.data)}else if(M.isDataArrayTexture)if(z){if(Pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,He,ke,ve.width,ve.height,ve.depth),Fe)if(M.layerUpdates.size>0){let Ee=Gh(ve.width,ve.height,M.format,M.type);for(let he of M.layerUpdates){let P=ve.data.subarray(he*Ee/ve.data.BYTES_PER_ELEMENT,(he+1)*Ee/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,he,ve.width,ve.height,1,Re,Ve,P)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Re,Ve,ve.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ke,ve.width,ve.height,ve.depth,0,Re,Ve,ve.data);else if(M.isData3DTexture)z?(Pe&&t.texStorage3D(s.TEXTURE_3D,He,ke,ve.width,ve.height,ve.depth),Fe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Re,Ve,ve.data)):t.texImage3D(s.TEXTURE_3D,0,ke,ve.width,ve.height,ve.depth,0,Re,Ve,ve.data);else if(M.isFramebufferTexture){if(Pe)if(z)t.texStorage2D(s.TEXTURE_2D,He,ke,ve.width,ve.height);else{let Ee=ve.width,he=ve.height;for(let P=0;P<He;P++)t.texImage2D(s.TEXTURE_2D,P,ke,Ee,he,0,Re,Ve,null),Ee>>=1,he>>=1}}else if(Ye.length>0){if(z&&Pe){let Ee=_e(Ye[0]);t.texStorage2D(s.TEXTURE_2D,He,ke,Ee.width,Ee.height)}for(let Ee=0,he=Ye.length;Ee<he;Ee++)Ne=Ye[Ee],z?Fe&&t.texSubImage2D(s.TEXTURE_2D,Ee,0,0,Re,Ve,Ne):t.texImage2D(s.TEXTURE_2D,Ee,ke,Re,Ve,Ne);M.generateMipmaps=!1}else if(z){if(Pe){let Ee=_e(ve);t.texStorage2D(s.TEXTURE_2D,He,ke,Ee.width,Ee.height)}Fe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Re,Ve,ve)}else t.texImage2D(s.TEXTURE_2D,0,ke,Re,Ve,ve);g(M)&&d(X),fe.__version=W.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function $(A,M,U){if(M.image.length!==6)return;let X=de(A,M),se=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+U);let W=n.get(se);if(se.version!==W.__version||X===!0){t.activeTexture(s.TEXTURE0+U);let fe=gt.getPrimaries(gt.workingColorSpace),te=M.colorSpace===si?null:gt.getPrimaries(M.colorSpace),De=M.colorSpace===si||fe===te?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Ae=M.isCompressedTexture||M.image[0].isCompressedTexture,ve=M.image[0]&&M.image[0].isDataTexture,Re=[];for(let he=0;he<6;he++)!Ae&&!ve?Re[he]=v(M.image[he],!0,i.maxCubemapSize):Re[he]=ve?M.image[he].image:M.image[he],Re[he]=be(M,Re[he]);let Ve=Re[0],ke=r.convert(M.format,M.colorSpace),Ne=r.convert(M.type),Ye=x(M.internalFormat,ke,Ne,M.colorSpace),z=M.isVideoTexture!==!0,Pe=W.__version===void 0||X===!0,Fe=se.dataReady,He=b(M,Ve);ue(s.TEXTURE_CUBE_MAP,M);let Ee;if(Ae){z&&Pe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,He,Ye,Ve.width,Ve.height);for(let he=0;he<6;he++){Ee=Re[he].mipmaps;for(let P=0;P<Ee.length;P++){let O=Ee[P];M.format!==jt?ke!==null?z?Fe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,P,0,0,O.width,O.height,ke,O.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,P,Ye,O.width,O.height,0,O.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,P,0,0,O.width,O.height,ke,Ne,O.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,P,Ye,O.width,O.height,0,ke,Ne,O.data)}}}else{if(Ee=M.mipmaps,z&&Pe){Ee.length>0&&He++;let he=_e(Re[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,He,Ye,he.width,he.height)}for(let he=0;he<6;he++)if(ve){z?Fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Re[he].width,Re[he].height,ke,Ne,Re[he].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ye,Re[he].width,Re[he].height,0,ke,Ne,Re[he].data);for(let P=0;P<Ee.length;P++){let ne=Ee[P].image[he].image;z?Fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,P+1,0,0,ne.width,ne.height,ke,Ne,ne.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,P+1,Ye,ne.width,ne.height,0,ke,Ne,ne.data)}}else{z?Fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ke,Ne,Re[he]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ye,ke,Ne,Re[he]);for(let P=0;P<Ee.length;P++){let O=Ee[P];z?Fe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,P+1,0,0,ke,Ne,O.image[he]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,P+1,Ye,ke,Ne,O.image[he])}}}g(M)&&d(s.TEXTURE_CUBE_MAP),W.__version=se.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function xe(A,M,U,X,se,W){let fe=r.convert(U.format,U.colorSpace),te=r.convert(U.type),De=x(U.internalFormat,fe,te,U.colorSpace),Ae=n.get(M),ve=n.get(U);if(ve.__renderTarget=M,!Ae.__hasExternalTextures){let Re=Math.max(1,M.width>>W),Ve=Math.max(1,M.height>>W);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,W,De,Re,Ve,M.depth,0,fe,te,null):t.texImage2D(se,W,De,Re,Ve,0,fe,te,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),ae(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,X,se,ve.__webglTexture,0,ie(M)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,X,se,ve.__webglTexture,W),t.bindFramebuffer(s.FRAMEBUFFER,null)}function we(A,M,U){if(s.bindRenderbuffer(s.RENDERBUFFER,A),M.depthBuffer){let X=M.depthTexture,se=X&&X.isDepthTexture?X.type:null,W=_(M.stencilBuffer,se),fe=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,te=ie(M);ae(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,te,W,M.width,M.height):U?s.renderbufferStorageMultisample(s.RENDERBUFFER,te,W,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,W,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,fe,s.RENDERBUFFER,A)}else{let X=M.textures;for(let se=0;se<X.length;se++){let W=X[se],fe=r.convert(W.format,W.colorSpace),te=r.convert(W.type),De=x(W.internalFormat,fe,te,W.colorSpace),Ae=ie(M);U&&ae(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae,De,M.width,M.height):ae(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ae,De,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,De,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ue(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(M.depthTexture);X.__renderTarget=M,(!X.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Y(M.depthTexture,0);let se=X.__webglTexture,W=ie(M);if(M.depthTexture.format===fs)ae(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0);else if(M.depthTexture.format===Ls)ae(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function $e(A){let M=n.get(A),U=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let X=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),X){let se=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,X.removeEventListener("dispose",se)};X.addEventListener("dispose",se),M.__depthDisposeCallback=se}M.__boundDepthTexture=X}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");let X=A.texture.mipmaps;X&&X.length>0?Ue(M.__webglFramebuffer[0],A):Ue(M.__webglFramebuffer,A)}else if(U){M.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[X]),M.__webglDepthbuffer[X]===void 0)M.__webglDepthbuffer[X]=s.createRenderbuffer(),we(M.__webglDepthbuffer[X],A,!1);else{let se=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,W=M.__webglDepthbuffer[X];s.bindRenderbuffer(s.RENDERBUFFER,W),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,W)}}else{let X=A.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),we(M.__webglDepthbuffer,A,!1);else{let se=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,W=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,W),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,W)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Xe(A,M,U){let X=n.get(A);M!==void 0&&xe(X.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),U!==void 0&&$e(A)}function N(A){let M=A.texture,U=n.get(A),X=n.get(M);A.addEventListener("dispose",E);let se=A.textures,W=A.isWebGLCubeRenderTarget===!0,fe=se.length>1;if(fe||(X.__webglTexture===void 0&&(X.__webglTexture=s.createTexture()),X.__version=M.version,a.memory.textures++),W){U.__webglFramebuffer=[];for(let te=0;te<6;te++)if(M.mipmaps&&M.mipmaps.length>0){U.__webglFramebuffer[te]=[];for(let De=0;De<M.mipmaps.length;De++)U.__webglFramebuffer[te][De]=s.createFramebuffer()}else U.__webglFramebuffer[te]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){U.__webglFramebuffer=[];for(let te=0;te<M.mipmaps.length;te++)U.__webglFramebuffer[te]=s.createFramebuffer()}else U.__webglFramebuffer=s.createFramebuffer();if(fe)for(let te=0,De=se.length;te<De;te++){let Ae=n.get(se[te]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&ae(A)===!1){U.__webglMultisampledFramebuffer=s.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let te=0;te<se.length;te++){let De=se[te];U.__webglColorRenderbuffer[te]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,U.__webglColorRenderbuffer[te]);let Ae=r.convert(De.format,De.colorSpace),ve=r.convert(De.type),Re=x(De.internalFormat,Ae,ve,De.colorSpace,A.isXRRenderTarget===!0),Ve=ie(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ve,Re,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+te,s.RENDERBUFFER,U.__webglColorRenderbuffer[te])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(U.__webglDepthRenderbuffer=s.createRenderbuffer(),we(U.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(W){t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture),ue(s.TEXTURE_CUBE_MAP,M);for(let te=0;te<6;te++)if(M.mipmaps&&M.mipmaps.length>0)for(let De=0;De<M.mipmaps.length;De++)xe(U.__webglFramebuffer[te][De],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+te,De);else xe(U.__webglFramebuffer[te],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);g(M)&&d(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(fe){for(let te=0,De=se.length;te<De;te++){let Ae=se[te],ve=n.get(Ae),Re=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Re=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Re,ve.__webglTexture),ue(Re,Ae),xe(U.__webglFramebuffer,A,Ae,s.COLOR_ATTACHMENT0+te,Re,0),g(Ae)&&d(Re)}t.unbindTexture()}else{let te=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(te=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(te,X.__webglTexture),ue(te,M),M.mipmaps&&M.mipmaps.length>0)for(let De=0;De<M.mipmaps.length;De++)xe(U.__webglFramebuffer[De],A,M,s.COLOR_ATTACHMENT0,te,De);else xe(U.__webglFramebuffer,A,M,s.COLOR_ATTACHMENT0,te,0);g(M)&&d(te),t.unbindTexture()}A.depthBuffer&&$e(A)}function ge(A){let M=A.textures;for(let U=0,X=M.length;U<X;U++){let se=M[U];if(g(se)){let W=y(A),fe=n.get(se).__webglTexture;t.bindTexture(W,fe),d(W),t.unbindTexture()}}}let le=[],pe=[];function B(A){if(A.samples>0){if(ae(A)===!1){let M=A.textures,U=A.width,X=A.height,se=s.COLOR_BUFFER_BIT,W=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=n.get(A),te=M.length>1;if(te)for(let Ae=0;Ae<M.length;Ae++)t.bindFramebuffer(s.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer);let De=A.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Ae=0;Ae<M.length;Ae++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),te){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,fe.__webglColorRenderbuffer[Ae]);let ve=n.get(M[Ae]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ve,0)}s.blitFramebuffer(0,0,U,X,0,0,U,X,se,s.NEAREST),l===!0&&(le.length=0,pe.length=0,le.push(s.COLOR_ATTACHMENT0+Ae),A.depthBuffer&&A.resolveDepthBuffer===!1&&(le.push(W),pe.push(W),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,pe)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),te)for(let Ae=0;Ae<M.length;Ae++){t.bindFramebuffer(s.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,fe.__webglColorRenderbuffer[Ae]);let ve=n.get(M[Ae]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,ve,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let M=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function ie(A){return Math.min(i.maxSamples,A.samples)}function ae(A){let M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ce(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function be(A,M){let U=A.colorSpace,X=A.format,se=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||U!==ki&&U!==si&&(gt.getTransfer(U)===bt?(X!==jt||se!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),M}function _e(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=F,this.setTexture2D=Y,this.setTexture2DArray=j,this.setTexture3D=me,this.setTextureCube=Z,this.rebindTextures=Xe,this.setupRenderTarget=N,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=B,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ae}function i0(s,e){function t(n,i=si){let r,a=gt.getTransfer(i);if(n===Ln)return s.UNSIGNED_BYTE;if(n===Jo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ko)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Fh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Oh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nh)return s.BYTE;if(n===Uh)return s.SHORT;if(n===Rs)return s.UNSIGNED_SHORT;if(n===Zo)return s.INT;if(n===ii)return s.UNSIGNED_INT;if(n===on)return s.FLOAT;if(n===Ps)return s.HALF_FLOAT;if(n===zh)return s.ALPHA;if(n===Bh)return s.RGB;if(n===jt)return s.RGBA;if(n===fs)return s.DEPTH_COMPONENT;if(n===Ls)return s.DEPTH_STENCIL;if(n===$o)return s.RED;if(n===qr)return s.RED_INTEGER;if(n===Xr)return s.RG;if(n===jo)return s.RG_INTEGER;if(n===Qo)return s.RGBA_INTEGER;if(n===Yr||n===Zr||n===Jr||n===Kr)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===tl||n===nl||n===il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sl||n===rl||n===al)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sl||n===rl)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===al)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===vl||n===xl||n===yl||n===_l)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ol)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ll)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ul)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ml)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_l)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ml||n===bl||n===Sl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ml)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wl||n===Al||n===El||n===Tl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var B2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k2=`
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

}`,cf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new br(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:B2,fragmentShader:k2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new As(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hf=class extends Sn{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,m=null,v=typeof XRWebGLBinding<"u",g=new cf,d={},y=t.getContextAttributes(),x=null,_=null,b=[],T=[],E=new Ce,C=null,S=new Nt;S.viewport=new vt;let w=new Nt;w.viewport=new vt;let L=[S,w],F=new Uo,H=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let $=b[G];return $===void 0&&($=new ys,b[G]=$),$.getTargetRaySpace()},this.getControllerGrip=function(G){let $=b[G];return $===void 0&&($=new ys,b[G]=$),$.getGripSpace()},this.getHand=function(G){let $=b[G];return $===void 0&&($=new ys,b[G]=$),$.getHandSpace()};function Y(G){let $=T.indexOf(G.inputSource);if($===-1)return;let xe=b[$];xe!==void 0&&(xe.update(G.inputSource,G.frame,c||a),xe.dispatchEvent({type:G.type,data:G.inputSource}))}function j(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",j),i.removeEventListener("inputsourceschange",me);for(let G=0;G<b.length;G++){let $=T[G];$!==null&&(T[G]=null,b[G].disconnect($))}H=null,Q=null,g.reset();for(let G in d)delete d[G];e.setRenderTarget(x),f=null,p=null,u=null,i=null,_=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",j),i.addEventListener("inputsourceschange",me),y.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,we=null,Ue=null;y.depth&&(Ue=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=y.stencil?Ls:fs,we=y.stencil?Is:ii);let $e={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer($e),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),_=new wn(p.textureWidth,p.textureHeight,{format:jt,type:Ln,depthTexture:new Mr(p.textureWidth,p.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let xe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,xe),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new wn(f.framebufferWidth,f.framebufferHeight,{format:jt,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Me.setContext(i),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function me(G){for(let $=0;$<G.removed.length;$++){let xe=G.removed[$],we=T.indexOf(xe);we>=0&&(T[we]=null,b[we].disconnect(xe))}for(let $=0;$<G.added.length;$++){let xe=G.added[$],we=T.indexOf(xe);if(we===-1){for(let $e=0;$e<b.length;$e++)if($e>=T.length){T.push(xe),we=$e;break}else if(T[$e]===null){T[$e]=xe,we=$e;break}if(we===-1)break}let Ue=b[we];Ue&&Ue.connect(xe)}}let Z=new D,q=new D;function J(G,$,xe){Z.setFromMatrixPosition($.matrixWorld),q.setFromMatrixPosition(xe.matrixWorld);let we=Z.distanceTo(q),Ue=$.projectionMatrix.elements,$e=xe.projectionMatrix.elements,Xe=Ue[14]/(Ue[10]-1),N=Ue[14]/(Ue[10]+1),ge=(Ue[9]+1)/Ue[5],le=(Ue[9]-1)/Ue[5],pe=(Ue[8]-1)/Ue[0],B=($e[8]+1)/$e[0],ie=Xe*pe,ae=Xe*B,ce=we/(-pe+B),be=ce*-pe;if($.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(be),G.translateZ(ce),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Ue[10]===-1)G.projectionMatrix.copy($.projectionMatrix),G.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let _e=Xe+ce,A=N+ce,M=ie-be,U=ae+(we-be),X=ge*N/A*_e,se=le*N/A*_e;G.projectionMatrix.makePerspective(M,U,X,se,_e,A),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function K(G,$){$===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices($.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let $=G.near,xe=G.far;g.texture!==null&&(g.depthNear>0&&($=g.depthNear),g.depthFar>0&&(xe=g.depthFar)),F.near=w.near=S.near=$,F.far=w.far=S.far=xe,(H!==F.near||Q!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),H=F.near,Q=F.far),F.layers.mask=G.layers.mask|6,S.layers.mask=F.layers.mask&3,w.layers.mask=F.layers.mask&5;let we=G.parent,Ue=F.cameras;K(F,we);for(let $e=0;$e<Ue.length;$e++)K(Ue[$e],we);Ue.length===2?J(F,S,w):F.projectionMatrix.copy(S.projectionMatrix),ue(G,F,we)};function ue(G,$,xe){xe===null?G.matrix.copy($.matrixWorld):(G.matrix.copy(xe.matrixWorld),G.matrix.invert(),G.matrix.multiply($.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy($.projectionMatrix),G.projectionMatrixInverse.copy($.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=ms*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(G){l=G,p!==null&&(p.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(G){return d[G]};let de=null;function re(G,$){if(h=$.getViewerPose(c||a),m=$,h!==null){let xe=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let we=!1;xe.length!==F.cameras.length&&(F.cameras.length=0,we=!0);for(let N=0;N<xe.length;N++){let ge=xe[N],le=null;if(f!==null)le=f.getViewport(ge);else{let B=u.getViewSubImage(p,ge);le=B.viewport,N===0&&(e.setRenderTargetTextures(_,B.colorTexture,B.depthStencilTexture),e.setRenderTarget(_))}let pe=L[N];pe===void 0&&(pe=new Nt,pe.layers.enable(N),pe.viewport=new vt,L[N]=pe),pe.matrix.fromArray(ge.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(ge.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(le.x,le.y,le.width,le.height),N===0&&(F.matrix.copy(pe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),we===!0&&F.cameras.push(pe)}let Ue=i.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let N=u.getDepthInformation(xe[0]);N&&N.isValid&&N.texture&&g.init(N,i.renderState)}if(Ue&&Ue.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let N=0;N<xe.length;N++){let ge=xe[N].camera;if(ge){let le=d[ge];le||(le=new br,d[ge]=le);let pe=u.getCameraImage(ge);le.sourceTexture=pe}}}}for(let xe=0;xe<b.length;xe++){let we=T[xe],Ue=b[xe];we!==null&&Ue!==void 0&&Ue.update(we,$,c||a)}de&&de(G,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),m=null}let Me=new jm;Me.setAnimationLoop(re),this.setAnimationLoop=function(G){de=G},this.dispose=function(){}}},Us=new fn,V2=new st;function H2(s,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,Gd(s)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function i(g,d,y,x,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),u(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),p(g,d),d.isMeshPhysicalMaterial&&f(g,d,_)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),v(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,y,x):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Qt&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Qt&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let y=e.get(d),x=y.envMap,_=y.envMapRotation;x&&(g.envMap.value=x,Us.copy(_),Us.x*=-1,Us.y*=-1,Us.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),g.envMapRotation.value.setFromMatrix4(V2.makeRotationFromEuler(Us)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,y,x){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*y,g.scale.value=x*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function p(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function f(g,d,y){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Qt&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function v(g,d){let y=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function G2(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){let _=x.program;n.uniformBlockBinding(y,_)}function c(y,x){let _=i[y.id];_===void 0&&(m(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",g));let b=x.program;n.updateUBOMapping(y,b);let T=e.render.frame;r[y.id]!==T&&(p(y),r[y.id]=T)}function h(y){let x=u();y.__bindingPointIndex=x;let _=s.createBuffer(),b=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,b,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,_),_}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){let x=i[y.id],_=y.uniforms,b=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let T=0,E=_.length;T<E;T++){let C=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,w=C.length;S<w;S++){let L=C[S];if(f(L,T,S,b)===!0){let F=L.__offset,H=Array.isArray(L.value)?L.value:[L.value],Q=0;for(let Y=0;Y<H.length;Y++){let j=H[Y],me=v(j);typeof j=="number"||typeof j=="boolean"?(L.__data[0]=j,s.bufferSubData(s.UNIFORM_BUFFER,F+Q,L.__data)):j.isMatrix3?(L.__data[0]=j.elements[0],L.__data[1]=j.elements[1],L.__data[2]=j.elements[2],L.__data[3]=0,L.__data[4]=j.elements[3],L.__data[5]=j.elements[4],L.__data[6]=j.elements[5],L.__data[7]=0,L.__data[8]=j.elements[6],L.__data[9]=j.elements[7],L.__data[10]=j.elements[8],L.__data[11]=0):(j.toArray(L.__data,Q),Q+=me.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,x,_,b){let T=y.value,E=x+"_"+_;if(b[E]===void 0)return typeof T=="number"||typeof T=="boolean"?b[E]=T:b[E]=T.clone(),!0;{let C=b[E];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return b[E]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function m(y){let x=y.uniforms,_=0,b=16;for(let E=0,C=x.length;E<C;E++){let S=Array.isArray(x[E])?x[E]:[x[E]];for(let w=0,L=S.length;w<L;w++){let F=S[w],H=Array.isArray(F.value)?F.value:[F.value];for(let Q=0,Y=H.length;Q<Y;Q++){let j=H[Q],me=v(j),Z=_%b,q=Z%me.boundary,J=Z+q;_+=q,J!==0&&b-J<me.storage&&(_+=b-J),F.__data=new Float32Array(me.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=me.storage}}}let T=_%b;return T>0&&(_+=b-T),y.__size=_,y.__cache={},this}function v(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){let x=y.target;x.removeEventListener("dispose",g);let _=a.indexOf(x.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function d(){for(let y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:l,update:c,dispose:d}}var Il=class{constructor(e={}){let{canvas:t=Hd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),v=new Int32Array(4),g=null,d=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,b=!1;this._outputColorSpace=rn;let T=0,E=0,C=null,S=-1,w=null,L=new vt,F=new vt,H=null,Q=new We(0),Y=0,j=t.width,me=t.height,Z=1,q=null,J=null,K=new vt(0,0,j,me),ue=new vt(0,0,j,me),de=!1,re=new yi,Me=!1,G=!1,$=new st,xe=new D,we=new vt,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function Xe(){return C===null?Z:1}let N=n;function ge(R,ee){return t.getContext(R,ee)}try{let R={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),N===null){let ee="webgl2";if(N=ge(ee,R),N===null)throw ge(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let le,pe,B,ie,ae,ce,be,_e,A,M,U,X,se,W,fe,te,De,Ae,ve,Re,Ve,ke,Ne,Ye;function z(){le=new ly(N),le.init(),ke=new i0(N,le),pe=new ty(N,le,e,ke),B=new O2(N,le),pe.reversedDepthBuffer&&p&&B.buffers.depth.setReversed(!0),ie=new uy(N),ae=new w2,ce=new z2(N,le,B,ae,pe,ke,ie),be=new iy(_),_e=new oy(_),A=new vg(N),Ne=new Qx(N,A),M=new cy(N,A,ie,Ne),U=new fy(N,M,A,ie),ve=new dy(N,pe,ce),te=new ny(ae),X=new S2(_,be,_e,le,pe,Ne,te),se=new H2(_,ae),W=new E2,fe=new L2(le),Ae=new jx(_,be,_e,B,U,f,l),De=new U2(_,U,pe),Ye=new G2(N,ie,pe,B),Re=new ey(N,le,ie),Ve=new hy(N,le,ie),ie.programs=X.programs,_.capabilities=pe,_.extensions=le,_.properties=ae,_.renderLists=W,_.shadowMap=De,_.state=B,_.info=ie}z();let Pe=new hf(_,N);this.xr=Pe,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let R=le.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=le.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(R){R!==void 0&&(Z=R,this.setSize(j,me,!1))},this.getSize=function(R){return R.set(j,me)},this.setSize=function(R,ee,I=!0){if(Pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=R,me=ee,t.width=Math.floor(R*Z),t.height=Math.floor(ee*Z),I===!0&&(t.style.width=R+"px",t.style.height=ee+"px"),this.setViewport(0,0,R,ee)},this.getDrawingBufferSize=function(R){return R.set(j*Z,me*Z).floor()},this.setDrawingBufferSize=function(R,ee,I){j=R,me=ee,Z=I,t.width=Math.floor(R*I),t.height=Math.floor(ee*I),this.setViewport(0,0,R,ee)},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(K)},this.setViewport=function(R,ee,I,V){R.isVector4?K.set(R.x,R.y,R.z,R.w):K.set(R,ee,I,V),B.viewport(L.copy(K).multiplyScalar(Z).round())},this.getScissor=function(R){return R.copy(ue)},this.setScissor=function(R,ee,I,V){R.isVector4?ue.set(R.x,R.y,R.z,R.w):ue.set(R,ee,I,V),B.scissor(F.copy(ue).multiplyScalar(Z).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(R){B.setScissorTest(de=R)},this.setOpaqueSort=function(R){q=R},this.setTransparentSort=function(R){J=R},this.getClearColor=function(R){return R.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(R=!0,ee=!0,I=!0){let V=0;if(R){let k=!1;if(C!==null){let Se=C.texture.format;k=Se===Qo||Se===jo||Se===qr}if(k){let Se=C.texture.type,Oe=Se===Ln||Se===ii||Se===Rs||Se===Is||Se===Jo||Se===Ko,Le=Ae.getClearColor(),Be=Ae.getClearAlpha(),tt=Le.r,et=Le.g,Qe=Le.b;Oe?(m[0]=tt,m[1]=et,m[2]=Qe,m[3]=Be,N.clearBufferuiv(N.COLOR,0,m)):(v[0]=tt,v[1]=et,v[2]=Qe,v[3]=Be,N.clearBufferiv(N.COLOR,0,v))}else V|=N.COLOR_BUFFER_BIT}ee&&(V|=N.DEPTH_BUFFER_BIT),I&&(V|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Ae.dispose(),W.dispose(),fe.dispose(),ae.dispose(),be.dispose(),_e.dispose(),U.dispose(),Ne.dispose(),Ye.dispose(),X.dispose(),Pe.dispose(),Pe.removeEventListener("sessionstart",ye),Pe.removeEventListener("sessionend",ze),Ie.stop()};function Fe(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function He(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let R=ie.autoReset,ee=De.enabled,I=De.autoUpdate,V=De.needsUpdate,k=De.type;z(),ie.autoReset=R,De.enabled=ee,De.autoUpdate=I,De.needsUpdate=V,De.type=k}function Ee(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function he(R){let ee=R.target;ee.removeEventListener("dispose",he),P(ee)}function P(R){O(R),ae.remove(R)}function O(R){let ee=ae.get(R).programs;ee!==void 0&&(ee.forEach(function(I){X.releaseProgram(I)}),R.isShaderMaterial&&X.releaseShaderCache(R))}this.renderBufferDirect=function(R,ee,I,V,k,Se){ee===null&&(ee=Ue);let Oe=k.isMesh&&k.matrixWorld.determinant()<0,Le=Tt(R,ee,I,V,k);B.setMaterial(V,Oe);let Be=I.index,tt=1;if(V.wireframe===!0){if(Be=M.getWireframeAttribute(I),Be===void 0)return;tt=2}let et=I.drawRange,Qe=I.attributes.position,nt=et.start*tt,pt=(et.start+et.count)*tt;Se!==null&&(nt=Math.max(nt,Se.start*tt),pt=Math.min(pt,(Se.start+Se.count)*tt)),Be!==null?(nt=Math.max(nt,0),pt=Math.min(pt,Be.count)):Qe!=null&&(nt=Math.max(nt,0),pt=Math.min(pt,Qe.count));let wt=pt-nt;if(wt<0||wt===1/0)return;Ne.setup(k,V,Le,I,Be);let At,Et=Re;if(Be!==null&&(At=A.get(Be),Et=Ve,Et.setIndex(At)),k.isMesh)V.wireframe===!0?(B.setLineWidth(V.wireframeLinewidth*Xe()),Et.setMode(N.LINES)):Et.setMode(N.TRIANGLES);else if(k.isLine){let it=V.linewidth;it===void 0&&(it=1),B.setLineWidth(it*Xe()),k.isLineSegments?Et.setMode(N.LINES):k.isLineLoop?Et.setMode(N.LINE_LOOP):Et.setMode(N.LINE_STRIP)}else k.isPoints?Et.setMode(N.POINTS):k.isSprite&&Et.setMode(N.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)pr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))Et.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let it=k._multiDrawStarts,Ct=k._multiDrawCounts,xt=k._multiDrawCount,gn=Be?A.get(Be).bytesPerElement:1,Bs=ae.get(V).currentProgram.getUniforms();for(let vn=0;vn<xt;vn++)Bs.setValue(N,"_gl_DrawID",vn),Et.render(it[vn]/gn,Ct[vn])}else if(k.isInstancedMesh)Et.renderInstances(nt,wt,k.count);else if(I.isInstancedBufferGeometry){let it=I._maxInstanceCount!==void 0?I._maxInstanceCount:1/0,Ct=Math.min(I.instanceCount,it);Et.renderInstances(nt,wt,Ct)}else Et.render(nt,wt)};function ne(R,ee,I){R.transparent===!0&&R.side===qn&&R.forceSinglePass===!1?(R.side=Qt,R.needsUpdate=!0,lt(R,ee,I),R.side=$n,R.needsUpdate=!0,lt(R,ee,I),R.side=qn):lt(R,ee,I)}this.compile=function(R,ee,I=null){I===null&&(I=R),d=fe.get(I),d.init(ee),x.push(d),I.traverseVisible(function(k){k.isLight&&k.layers.test(ee.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),R!==I&&R.traverseVisible(function(k){k.isLight&&k.layers.test(ee.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),d.setupLights();let V=new Set;return R.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let Se=k.material;if(Se)if(Array.isArray(Se))for(let Oe=0;Oe<Se.length;Oe++){let Le=Se[Oe];ne(Le,I,k),V.add(Le)}else ne(Se,I,k),V.add(Se)}),d=x.pop(),V},this.compileAsync=function(R,ee,I=null){let V=this.compile(R,ee,I);return new Promise(k=>{function Se(){if(V.forEach(function(Oe){ae.get(Oe).currentProgram.isReady()&&V.delete(Oe)}),V.size===0){k(R);return}setTimeout(Se,10)}le.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let oe=null;function Te(R){oe&&oe(R)}function ye(){Ie.stop()}function ze(){Ie.start()}let Ie=new jm;Ie.setAnimationLoop(Te),typeof self<"u"&&Ie.setContext(self),this.setAnimationLoop=function(R){oe=R,Pe.setAnimationLoop(R),R===null?Ie.stop():Ie.start()},Pe.addEventListener("sessionstart",ye),Pe.addEventListener("sessionend",ze),this.render=function(R,ee){if(ee!==void 0&&ee.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),Pe.enabled===!0&&Pe.isPresenting===!0&&(Pe.cameraAutoUpdate===!0&&Pe.updateCamera(ee),ee=Pe.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,ee,C),d=fe.get(R,x.length),d.init(ee),x.push(d),$.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),re.setFromProjectionMatrix($,dn,ee.reversedDepth),G=this.localClippingEnabled,Me=te.init(this.clippingPlanes,G),g=W.get(R,y.length),g.init(),y.push(g),Pe.enabled===!0&&Pe.isPresenting===!0){let Se=_.xr.getDepthSensingMesh();Se!==null&&je(Se,ee,-1/0,_.sortObjects)}je(R,ee,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(q,J),$e=Pe.enabled===!1||Pe.isPresenting===!1||Pe.hasDepthSensing()===!1,$e&&Ae.addToRenderList(g,R),this.info.render.frame++,Me===!0&&te.beginShadows();let I=d.state.shadowsArray;De.render(I,R,ee),Me===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=g.opaque,k=g.transmissive;if(d.setupLights(),ee.isArrayCamera){let Se=ee.cameras;if(k.length>0)for(let Oe=0,Le=Se.length;Oe<Le;Oe++){let Be=Se[Oe];Ze(V,k,R,Be)}$e&&Ae.render(R);for(let Oe=0,Le=Se.length;Oe<Le;Oe++){let Be=Se[Oe];Je(g,R,Be,Be.viewport)}}else k.length>0&&Ze(V,k,R,ee),$e&&Ae.render(R),Je(g,R,ee);C!==null&&E===0&&(ce.updateMultisampleRenderTarget(C),ce.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(_,R,ee),Ne.resetDefaultState(),S=-1,w=null,x.pop(),x.length>0?(d=x[x.length-1],Me===!0&&te.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function je(R,ee,I,V){if(R.visible===!1)return;if(R.layers.test(ee.layers)){if(R.isGroup)I=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(ee);else if(R.isLight)d.pushLight(R),R.castShadow&&d.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||re.intersectsSprite(R)){V&&we.setFromMatrixPosition(R.matrixWorld).applyMatrix4($);let Oe=U.update(R),Le=R.material;Le.visible&&g.push(R,Oe,Le,I,we.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||re.intersectsObject(R))){let Oe=U.update(R),Le=R.material;if(V&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),we.copy(R.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),we.copy(Oe.boundingSphere.center)),we.applyMatrix4(R.matrixWorld).applyMatrix4($)),Array.isArray(Le)){let Be=Oe.groups;for(let tt=0,et=Be.length;tt<et;tt++){let Qe=Be[tt],nt=Le[Qe.materialIndex];nt&&nt.visible&&g.push(R,Oe,nt,I,we.z,Qe)}}else Le.visible&&g.push(R,Oe,Le,I,we.z,null)}}let Se=R.children;for(let Oe=0,Le=Se.length;Oe<Le;Oe++)je(Se[Oe],ee,I,V)}function Je(R,ee,I,V){let k=R.opaque,Se=R.transmissive,Oe=R.transparent;d.setupLightsView(I),Me===!0&&te.setGlobalState(_.clippingPlanes,I),V&&B.viewport(L.copy(V)),k.length>0&&qe(k,ee,I),Se.length>0&&qe(Se,ee,I),Oe.length>0&&qe(Oe,ee,I),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function Ze(R,ee,I,V){if((I.isScene===!0?I.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[V.id]===void 0&&(d.state.transmissionRenderTarget[V.id]=new wn(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?Ps:Ln,minFilter:En,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let Se=d.state.transmissionRenderTarget[V.id],Oe=V.viewport||L;Se.setSize(Oe.z*_.transmissionResolutionScale,Oe.w*_.transmissionResolutionScale);let Le=_.getRenderTarget(),Be=_.getActiveCubeFace(),tt=_.getActiveMipmapLevel();_.setRenderTarget(Se),_.getClearColor(Q),Y=_.getClearAlpha(),Y<1&&_.setClearColor(16777215,.5),_.clear(),$e&&Ae.render(I);let et=_.toneMapping;_.toneMapping=ti;let Qe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),d.setupLightsView(V),Me===!0&&te.setGlobalState(_.clippingPlanes,V),qe(R,I,V),ce.updateMultisampleRenderTarget(Se),ce.updateRenderTargetMipmap(Se),le.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let pt=0,wt=ee.length;pt<wt;pt++){let At=ee[pt],Et=At.object,it=At.geometry,Ct=At.material,xt=At.group;if(Ct.side===qn&&Et.layers.test(V.layers)){let gn=Ct.side;Ct.side=Qt,Ct.needsUpdate=!0,ot(Et,I,V,it,Ct,xt),Ct.side=gn,Ct.needsUpdate=!0,nt=!0}}nt===!0&&(ce.updateMultisampleRenderTarget(Se),ce.updateRenderTargetMipmap(Se))}_.setRenderTarget(Le,Be,tt),_.setClearColor(Q,Y),Qe!==void 0&&(V.viewport=Qe),_.toneMapping=et}function qe(R,ee,I){let V=ee.isScene===!0?ee.overrideMaterial:null;for(let k=0,Se=R.length;k<Se;k++){let Oe=R[k],Le=Oe.object,Be=Oe.geometry,tt=Oe.group,et=Oe.material;et.allowOverride===!0&&V!==null&&(et=V),Le.layers.test(I.layers)&&ot(Le,ee,I,Be,et,tt)}}function ot(R,ee,I,V,k,Se){R.onBeforeRender(_,ee,I,V,k,Se),R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),k.onBeforeRender(_,ee,I,V,R,Se),k.transparent===!0&&k.side===qn&&k.forceSinglePass===!1?(k.side=Qt,k.needsUpdate=!0,_.renderBufferDirect(I,ee,V,k,R,Se),k.side=$n,k.needsUpdate=!0,_.renderBufferDirect(I,ee,V,k,R,Se),k.side=qn):_.renderBufferDirect(I,ee,V,k,R,Se),R.onAfterRender(_,ee,I,V,k,Se)}function lt(R,ee,I){ee.isScene!==!0&&(ee=Ue);let V=ae.get(R),k=d.state.lights,Se=d.state.shadowsArray,Oe=k.state.version,Le=X.getParameters(R,k.state,Se,ee,I),Be=X.getProgramCacheKey(Le),tt=V.programs;V.environment=R.isMeshStandardMaterial?ee.environment:null,V.fog=ee.fog,V.envMap=(R.isMeshStandardMaterial?_e:be).get(R.envMap||V.environment),V.envMapRotation=V.environment!==null&&R.envMap===null?ee.environmentRotation:R.envMapRotation,tt===void 0&&(R.addEventListener("dispose",he),tt=new Map,V.programs=tt);let et=tt.get(Be);if(et!==void 0){if(V.currentProgram===et&&V.lightsStateVersion===Oe)return ft(R,Le),et}else Le.uniforms=X.getUniforms(R),R.onBeforeCompile(Le,_),et=X.acquireProgram(Le,Be),tt.set(Be,et),V.uniforms=Le.uniforms;let Qe=V.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Qe.clippingPlanes=te.uniform),ft(R,Le),V.needsLights=St(R),V.lightsStateVersion=Oe,V.needsLights&&(Qe.ambientLightColor.value=k.state.ambient,Qe.lightProbe.value=k.state.probe,Qe.directionalLights.value=k.state.directional,Qe.directionalLightShadows.value=k.state.directionalShadow,Qe.spotLights.value=k.state.spot,Qe.spotLightShadows.value=k.state.spotShadow,Qe.rectAreaLights.value=k.state.rectArea,Qe.ltc_1.value=k.state.rectAreaLTC1,Qe.ltc_2.value=k.state.rectAreaLTC2,Qe.pointLights.value=k.state.point,Qe.pointLightShadows.value=k.state.pointShadow,Qe.hemisphereLights.value=k.state.hemi,Qe.directionalShadowMap.value=k.state.directionalShadowMap,Qe.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Qe.spotShadowMap.value=k.state.spotShadowMap,Qe.spotLightMatrix.value=k.state.spotLightMatrix,Qe.spotLightMap.value=k.state.spotLightMap,Qe.pointShadowMap.value=k.state.pointShadowMap,Qe.pointShadowMatrix.value=k.state.pointShadowMatrix),V.currentProgram=et,V.uniformsList=null,et}function ct(R){if(R.uniformsList===null){let ee=R.currentProgram.getUniforms();R.uniformsList=Qr.seqWithValue(ee.seq,R.uniforms)}return R.uniformsList}function ft(R,ee){let I=ae.get(R);I.outputColorSpace=ee.outputColorSpace,I.batching=ee.batching,I.batchingColor=ee.batchingColor,I.instancing=ee.instancing,I.instancingColor=ee.instancingColor,I.instancingMorph=ee.instancingMorph,I.skinning=ee.skinning,I.morphTargets=ee.morphTargets,I.morphNormals=ee.morphNormals,I.morphColors=ee.morphColors,I.morphTargetsCount=ee.morphTargetsCount,I.numClippingPlanes=ee.numClippingPlanes,I.numIntersection=ee.numClipIntersection,I.vertexAlphas=ee.vertexAlphas,I.vertexTangents=ee.vertexTangents,I.toneMapping=ee.toneMapping}function Tt(R,ee,I,V,k){ee.isScene!==!0&&(ee=Ue),ce.resetTextureUnits();let Se=ee.fog,Oe=V.isMeshStandardMaterial?ee.environment:null,Le=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ki,Be=(V.isMeshStandardMaterial?_e:be).get(V.envMap||Oe),tt=V.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,et=!!I.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Qe=!!I.morphAttributes.position,nt=!!I.morphAttributes.normal,pt=!!I.morphAttributes.color,wt=ti;V.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(wt=_.toneMapping);let At=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Et=At!==void 0?At.length:0,it=ae.get(V),Ct=d.state.lights;if(Me===!0&&(G===!0||R!==w)){let nn=R===w&&V.id===S;te.setState(V,R,nn)}let xt=!1;V.version===it.__version?(it.needsLights&&it.lightsStateVersion!==Ct.state.version||it.outputColorSpace!==Le||k.isBatchedMesh&&it.batching===!1||!k.isBatchedMesh&&it.batching===!0||k.isBatchedMesh&&it.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&it.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&it.instancing===!1||!k.isInstancedMesh&&it.instancing===!0||k.isSkinnedMesh&&it.skinning===!1||!k.isSkinnedMesh&&it.skinning===!0||k.isInstancedMesh&&it.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&it.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&it.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&it.instancingMorph===!1&&k.morphTexture!==null||it.envMap!==Be||V.fog===!0&&it.fog!==Se||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==te.numPlanes||it.numIntersection!==te.numIntersection)||it.vertexAlphas!==tt||it.vertexTangents!==et||it.morphTargets!==Qe||it.morphNormals!==nt||it.morphColors!==pt||it.toneMapping!==wt||it.morphTargetsCount!==Et)&&(xt=!0):(xt=!0,it.__version=V.version);let gn=it.currentProgram;xt===!0&&(gn=lt(V,ee,k));let Bs=!1,vn=!1,ia=!1,Rt=gn.getUniforms(),Tn=it.uniforms;if(B.useProgram(gn.program)&&(Bs=!0,vn=!0,ia=!0),V.id!==S&&(S=V.id,vn=!0),Bs||w!==R){B.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Rt.setValue(N,"projectionMatrix",R.projectionMatrix),Rt.setValue(N,"viewMatrix",R.matrixWorldInverse);let cn=Rt.map.cameraPosition;cn!==void 0&&cn.setValue(N,xe.setFromMatrixPosition(R.matrixWorld)),pe.logarithmicDepthBuffer&&Rt.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Rt.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,vn=!0,ia=!0)}if(k.isSkinnedMesh){Rt.setOptional(N,k,"bindMatrix"),Rt.setOptional(N,k,"bindMatrixInverse");let nn=k.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Rt.setValue(N,"boneTexture",nn.boneTexture,ce))}k.isBatchedMesh&&(Rt.setOptional(N,k,"batchingTexture"),Rt.setValue(N,"batchingTexture",k._matricesTexture,ce),Rt.setOptional(N,k,"batchingIdTexture"),Rt.setValue(N,"batchingIdTexture",k._indirectTexture,ce),Rt.setOptional(N,k,"batchingColorTexture"),k._colorsTexture!==null&&Rt.setValue(N,"batchingColorTexture",k._colorsTexture,ce));let Cn=I.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&ve.update(k,I,gn),(vn||it.receiveShadow!==k.receiveShadow)&&(it.receiveShadow=k.receiveShadow,Rt.setValue(N,"receiveShadow",k.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Tn.envMap.value=Be,Tn.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&ee.environment!==null&&(Tn.envMapIntensity.value=ee.environmentIntensity),vn&&(Rt.setValue(N,"toneMappingExposure",_.toneMappingExposure),it.needsLights&&mt(Tn,ia),Se&&V.fog===!0&&se.refreshFogUniforms(Tn,Se),se.refreshMaterialUniforms(Tn,V,Z,me,d.state.transmissionRenderTarget[R.id]),Qr.upload(N,ct(it),Tn,ce)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Qr.upload(N,ct(it),Tn,ce),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Rt.setValue(N,"center",k.center),Rt.setValue(N,"modelViewMatrix",k.modelViewMatrix),Rt.setValue(N,"normalMatrix",k.normalMatrix),Rt.setValue(N,"modelMatrix",k.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let nn=V.uniformsGroups;for(let cn=0,Kh=nn.length;cn<Kh;cn++){let $i=nn[cn];Ye.update($i,gn),Ye.bind($i,gn)}}return gn}function mt(R,ee){R.ambientLightColor.needsUpdate=ee,R.lightProbe.needsUpdate=ee,R.directionalLights.needsUpdate=ee,R.directionalLightShadows.needsUpdate=ee,R.pointLights.needsUpdate=ee,R.pointLightShadows.needsUpdate=ee,R.spotLights.needsUpdate=ee,R.spotLightShadows.needsUpdate=ee,R.rectAreaLights.needsUpdate=ee,R.hemisphereLights.needsUpdate=ee}function St(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,ee,I){let V=ae.get(R);V.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),ae.get(R.texture).__webglTexture=ee,ae.get(R.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:I,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,ee){let I=ae.get(R);I.__webglFramebuffer=ee,I.__useDefaultFramebuffer=ee===void 0};let Ft=N.createFramebuffer();this.setRenderTarget=function(R,ee=0,I=0){C=R,T=ee,E=I;let V=!0,k=null,Se=!1,Oe=!1;if(R){let Be=ae.get(R);if(Be.__useDefaultFramebuffer!==void 0)B.bindFramebuffer(N.FRAMEBUFFER,null),V=!1;else if(Be.__webglFramebuffer===void 0)ce.setupRenderTarget(R);else if(Be.__hasExternalTextures)ce.rebindTextures(R,ae.get(R.texture).__webglTexture,ae.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Qe=R.depthTexture;if(Be.__boundDepthTexture!==Qe){if(Qe!==null&&ae.has(Qe)&&(R.width!==Qe.image.width||R.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(R)}}let tt=R.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Oe=!0);let et=ae.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(et[ee])?k=et[ee][I]:k=et[ee],Se=!0):R.samples>0&&ce.useMultisampledRTT(R)===!1?k=ae.get(R).__webglMultisampledFramebuffer:Array.isArray(et)?k=et[I]:k=et,L.copy(R.viewport),F.copy(R.scissor),H=R.scissorTest}else L.copy(K).multiplyScalar(Z).floor(),F.copy(ue).multiplyScalar(Z).floor(),H=de;if(I!==0&&(k=Ft),B.bindFramebuffer(N.FRAMEBUFFER,k)&&V&&B.drawBuffers(R,k),B.viewport(L),B.scissor(F),B.setScissorTest(H),Se){let Be=ae.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Be.__webglTexture,I)}else if(Oe){let Be=ee;for(let tt=0;tt<R.textures.length;tt++){let et=ae.get(R.textures[tt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+tt,et.__webglTexture,I,Be)}}else if(R!==null&&I!==0){let Be=ae.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Be.__webglTexture,I)}S=-1},this.readRenderTargetPixels=function(R,ee,I,V,k,Se,Oe,Le=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=ae.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Oe!==void 0&&(Be=Be[Oe]),Be){B.bindFramebuffer(N.FRAMEBUFFER,Be);try{let tt=R.textures[Le],et=tt.format,Qe=tt.type;if(!pe.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pe.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=R.width-V&&I>=0&&I<=R.height-k&&(R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Le),N.readPixels(ee,I,V,k,ke.convert(et),ke.convert(Qe),Se))}finally{let tt=C!==null?ae.get(C).__webglFramebuffer:null;B.bindFramebuffer(N.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(R,ee,I,V,k,Se,Oe,Le=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=ae.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Oe!==void 0&&(Be=Be[Oe]),Be)if(ee>=0&&ee<=R.width-V&&I>=0&&I<=R.height-k){B.bindFramebuffer(N.FRAMEBUFFER,Be);let tt=R.textures[Le],et=tt.format,Qe=tt.type;if(!pe.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pe.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,nt),N.bufferData(N.PIXEL_PACK_BUFFER,Se.byteLength,N.STREAM_READ),R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Le),N.readPixels(ee,I,V,k,ke.convert(et),ke.convert(Qe),0);let pt=C!==null?ae.get(C).__webglFramebuffer:null;B.bindFramebuffer(N.FRAMEBUFFER,pt);let wt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await ym(N,wt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,nt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Se),N.deleteBuffer(nt),N.deleteSync(wt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,ee=null,I=0){let V=Math.pow(2,-I),k=Math.floor(R.image.width*V),Se=Math.floor(R.image.height*V),Oe=ee!==null?ee.x:0,Le=ee!==null?ee.y:0;ce.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,I,0,0,Oe,Le,k,Se),B.unbindTexture()};let tn=N.createFramebuffer(),zs=N.createFramebuffer();this.copyTextureToTexture=function(R,ee,I=null,V=null,k=0,Se=null){Se===null&&(k!==0?(pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Se=k,k=0):Se=0);let Oe,Le,Be,tt,et,Qe,nt,pt,wt,At=R.isCompressedTexture?R.mipmaps[Se]:R.image;if(I!==null)Oe=I.max.x-I.min.x,Le=I.max.y-I.min.y,Be=I.isBox3?I.max.z-I.min.z:1,tt=I.min.x,et=I.min.y,Qe=I.isBox3?I.min.z:0;else{let Cn=Math.pow(2,-k);Oe=Math.floor(At.width*Cn),Le=Math.floor(At.height*Cn),R.isDataArrayTexture?Be=At.depth:R.isData3DTexture?Be=Math.floor(At.depth*Cn):Be=1,tt=0,et=0,Qe=0}V!==null?(nt=V.x,pt=V.y,wt=V.z):(nt=0,pt=0,wt=0);let Et=ke.convert(ee.format),it=ke.convert(ee.type),Ct;ee.isData3DTexture?(ce.setTexture3D(ee,0),Ct=N.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(ce.setTexture2DArray(ee,0),Ct=N.TEXTURE_2D_ARRAY):(ce.setTexture2D(ee,0),Ct=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,ee.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,ee.unpackAlignment);let xt=N.getParameter(N.UNPACK_ROW_LENGTH),gn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Bs=N.getParameter(N.UNPACK_SKIP_PIXELS),vn=N.getParameter(N.UNPACK_SKIP_ROWS),ia=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,At.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,At.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,tt),N.pixelStorei(N.UNPACK_SKIP_ROWS,et),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Qe);let Rt=R.isDataArrayTexture||R.isData3DTexture,Tn=ee.isDataArrayTexture||ee.isData3DTexture;if(R.isDepthTexture){let Cn=ae.get(R),nn=ae.get(ee),cn=ae.get(Cn.__renderTarget),Kh=ae.get(nn.__renderTarget);B.bindFramebuffer(N.READ_FRAMEBUFFER,cn.__webglFramebuffer),B.bindFramebuffer(N.DRAW_FRAMEBUFFER,Kh.__webglFramebuffer);for(let $i=0;$i<Be;$i++)Rt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ae.get(R).__webglTexture,k,Qe+$i),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ae.get(ee).__webglTexture,Se,wt+$i)),N.blitFramebuffer(tt,et,Oe,Le,nt,pt,Oe,Le,N.DEPTH_BUFFER_BIT,N.NEAREST);B.bindFramebuffer(N.READ_FRAMEBUFFER,null),B.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(k!==0||R.isRenderTargetTexture||ae.has(R)){let Cn=ae.get(R),nn=ae.get(ee);B.bindFramebuffer(N.READ_FRAMEBUFFER,tn),B.bindFramebuffer(N.DRAW_FRAMEBUFFER,zs);for(let cn=0;cn<Be;cn++)Rt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Cn.__webglTexture,k,Qe+cn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Cn.__webglTexture,k),Tn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,nn.__webglTexture,Se,wt+cn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,nn.__webglTexture,Se),k!==0?N.blitFramebuffer(tt,et,Oe,Le,nt,pt,Oe,Le,N.COLOR_BUFFER_BIT,N.NEAREST):Tn?N.copyTexSubImage3D(Ct,Se,nt,pt,wt+cn,tt,et,Oe,Le):N.copyTexSubImage2D(Ct,Se,nt,pt,tt,et,Oe,Le);B.bindFramebuffer(N.READ_FRAMEBUFFER,null),B.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Tn?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(Ct,Se,nt,pt,wt,Oe,Le,Be,Et,it,At.data):ee.isCompressedArrayTexture?N.compressedTexSubImage3D(Ct,Se,nt,pt,wt,Oe,Le,Be,Et,At.data):N.texSubImage3D(Ct,Se,nt,pt,wt,Oe,Le,Be,Et,it,At):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Se,nt,pt,Oe,Le,Et,it,At.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Se,nt,pt,At.width,At.height,Et,At.data):N.texSubImage2D(N.TEXTURE_2D,Se,nt,pt,Oe,Le,Et,it,At);N.pixelStorei(N.UNPACK_ROW_LENGTH,xt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,gn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Bs),N.pixelStorei(N.UNPACK_SKIP_ROWS,vn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ia),Se===0&&ee.generateMipmaps&&N.generateMipmap(Ct),B.unbindTexture()},this.initRenderTarget=function(R){ae.get(R).__webglFramebuffer===void 0&&ce.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ce.setTextureCube(R,0):R.isData3DTexture?ce.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ce.setTexture2DArray(R,0):ce.setTexture2D(R,0),B.unbindTexture()},this.resetState=function(){T=0,E=0,C=null,B.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};function s0(s,e,t,n){let i=new s.Vector3(14,0,39),r=new s.Group,a=new s.Group,o=new s.Group;r.add(o,a),e.add(r),r.position.copy(i),r.scale.setScalar(.001),r.rotation.y=Math.PI;let l=o,c=(J,K,ue)=>new s.Vector3(J,K,ue),h=new s.Vector2,u=20060715,p=()=>(u=1664525*u+1013904223>>>0)/4294967296,f=J=>Math.max(0,Math.min(1,J)),m=J=>f(J)**2*(3-2*f(J)),v={...n.uniforms,starEye:{value:new s.Vector3},tm:{value:0},lens:{value:new s.Vector2},solar:{value:new s.Vector3},localEye:{value:new s.Vector3},pixels:{value:960}},g=(J,K,ue,de=0)=>{let re=new J(K,new s.ShaderMaterial({uniforms:v,...ue}));return re.renderOrder=de,re.frustumCulled=!1,l.add(re),re},d=[[-111,-51,42,30,30],[-144,-100,52,74,48],[-242,-201,77,99,52],[-277,-250,89,94,66],[-388,-377,160,175,85],[-590,-632,225,245,102],[-877,-931,453,247,142],[-71,-50,7,11,5],[-89,-74,10,17,13],[-173,-182,8,12,23],[-192,-235,9,13,18],[44,-30,13,14,3],[66,-40,20,27,10],[140,-98,50,37,23],[221,-157,88,60,63],[339,-280,144,90,90],[420,-449,178,110,70],[540,-671,228,199,105],[88,-124,8,10,23],[106,-128,14,18,11],[143,-239,11,9,19],[167,-249,8,10,31],[216,-344,36,34,11],[270,-490,29,28,26],[332,-817,62,89,44],[-383,-801,165,100,59]],y=[],x=[],_=[],b=matchMedia("(pointer:coarse)").matches,T=381734,E=()=>(T=1664525*T+1013904223>>>0)/4294967296;function C(J,K,ue,de,re,Me){let G=Me?6:5,$=6.283185/G,xe=Me?-1.25:-.51*re-.11,we=.61+E()*.48,Ue=(E()-.55)*.39,$e=(E()-.5)*.48,Xe=[];for(let ge=0;ge<G;ge++){let le=ue+$*(ge+.23*(E()-.5)),pe=de*(.81+.29*E()),B=Math.cos(le)*pe,ie=Math.sin(le)*pe*we,ae=re+Math.min(de,re)*(.16*(E()-.5)+.24*Math.sin(le+ue)),ce=Ue*de,be=$e*de;Xe.push([[J+1.16*B,xe,K+1.16*ie],[J+B+ce,ae-Math.min(re,de)*(.17+.34*E()),K+ie+be],[J+B*(Me?.86:.58)+ce,ae,K+ie*(Me?.86:.58)+be]])}let N=(Me?1:2)+.4*E();for(let ge=0;ge<G;ge++){let le=Xe[ge],pe=Xe[(ge+1)%G],B=y.length/3;for(let ie=0;ie<3;ie++)y.push(...le[ie],...pe[ie]),_.push(N,N);y.push(J+Ue*de,re+.063*de,K+$e*de),_.push(N),x.push(B,B+2,B+1,B+2,B+3,B+1,B+2,B+4,B+3,B+3,B+4,B+5,B+4,B+6,B+5)}}for(let[J,K,ue,de,re]of d){let Me=p()*8,G=74,$=24,xe=y.length/3,we=Xe=>1+.127*Math.cos(3*Xe+Me)+.061*Math.cos(13*Xe+Me)+.045*Math.sin(25*Xe+Me);for(let Xe=0;Xe<=$;Xe++)for(let N=0;N<G;N++){let ge=N/G*6.283185,le=Xe/$,pe=1.03-.24*le-.18*le*le-.61*le**7,B=Math.tanh(3.8*Math.sin(29*le+.94*Math.sin(ge*2+Me)+Me)),ie=(we(ge)+.059*Math.sin(7*ge+3*le+Me)+.026*p()+.013*B)*pe,ae=.14*Math.cos(3*ge+Me+le)+.17*Math.sin(ge+Me),ce=(le-.066+ae*pe*m(le/.41)+.022*p()*pe)*re-.7;if(y.push(J+ue*(ie*Math.cos(ge)+.12*le),ce,K+de*(ie*Math.sin(ge)-.06*le)),_.push(0),Xe<$){let be=xe+Xe*G+N,_e=xe+Xe*G+(N+1)%G;x.push(be,be+G,_e,_e,be+G,_e+G)}}if(K<-510)continue;let Ue=Math.min(83,Math.ceil((ue+de)*(b?.77:1.22))),$e=Math.atan2(-K*.26,-J);for(let Xe=0;Xe<Ue;Xe++){let N=$e+(Xe+.68*E())/Ue*3.75-1.875,ge=we(N)+.059*Math.sin(7*N+Me),le=.5+.31*Math.sin(8*N+Me)+.19*Math.cos(13*N-Me),pe=J+ue*Math.cos(N)*ge*1.022,B=K+de*Math.sin(N)*ge*1.022,ie=Math.min(1.96,.53+.016*ue);if(J<0&&pe>-63&&B>-150||J>0&&pe<39&&B>-188)continue;if(le>.23){let ce=ie*(.86+.48*E());C(pe,B,.36+.29*E(),ce,Math.min(.72*re,(1.6+8.8*le)*ie)*(.68+.42*E()),!0)}let ae=b?2:5;for(let ce=0;ce<ae;ce++){let be=(1+10*E()**2)*ie,_e=N+.93*(E()-.5),A=(.23+1.58*E()**2)*ie;C(pe+be*Math.cos(_e),B+be*Math.sin(_e),_e,A,A*(.24+.69*E()),!1)}}}let S=new s.BufferGeometry;S.setAttribute("formation",new s.Float32BufferAttribute(_,1)),S.setAttribute("position",new s.Float32BufferAttribute(y,3)),S.setIndex(x),S.computeVertexNormals(),g(s.Mesh,S,{side:s.DoubleSide,vertexShader:`attribute float formation;varying float seam; varying vec3 p, n; void main(){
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
      }`}),l=a;let w=new s.CatmullRomCurve3([[0,4.6,0],[-4,4.75,-18],[-25,5.9,-44],[-47,8.3,-87],[-18,12,-137],[56,20,-191],[83,27,-255],[28,35,-318],[-125,48,-384],[-198,66,-466],[-125,81,-553],[128,113,-673],[246,138,-780],[184,158,-902],[-175,194,-1010],[-327,242,-1168],[-222,291,-1308],[295,356,-1454],[415,400,-1628],[270,463,-1810],[-422,554,-2020],[-543,615,-2224],[-320,690,-2468],[388,748,-2687],[583,811,-2883],[484,895,-3110],[-272,952,-3298],[-513,1020,-3536],[-336,1103,-3788],[216,1208,-4110],[350,1290,-4426],[155,1411,-4800],[-80,1550,-5190],[0,1780,-5800],[0,2020,-6500]].map(J=>c(...J)));w.arcLengthDivisions=2800;let L=`uniform float airZoom;uniform vec3 airMoon;
    float arrival(vec3 localPosition){
      vec3 d=normalize((modelMatrix*vec4(localPosition,1.)).xyz-cameraPosition);
      float radius=.029*airZoom;
      return smoothstep(.76,1.01,length(d-airMoon)/radius);
    }`;function F(J,K){let ue=[],de=[],re=[];for(let G=0;G<K;G++){let $=p(),xe=.075*$+.925*$**2.75,we=w.getPointAt(xe),Ue=w.getTangentAt(xe),$e=2.6+Math.pow(-we.z,.82)*.055,Xe=p()*6.28318,N=p(),ge=(J===2?.47:J===1?.63:1.04)*Math.sqrt(-Math.log(Math.max(1e-4,p()))),le=G%6,B=(we.z*.028+Math.sin(.023*we.z))*(1+.04*le)+le*1.0472,ie=J===2?.31:J===1?.62:.88,ae=$e*(ge*Math.cos(Xe)+ie*Math.cos(B)),ce=(ge*Math.sin(Xe)+ie*Math.sin(B))*.31*$e;ue.push(we.x-ae*Ue.z,we.y+ce,we.z+ae*Ue.x),de.push($e,N,xe,Math.cos(B+.4)*.32+.35*p()+.325),re.push(Ue.x,Ue.y,Ue.z)}let Me=new s.BufferGeometry;Me.setAttribute("position",new s.Float32BufferAttribute(ue,3)),Me.setAttribute("bits",new s.Float32BufferAttribute(de,4)),Me.setAttribute("dir",new s.Float32BufferAttribute(re,3)),g(s.Points,Me,{transparent:!0,blending:s.AdditiveBlending,depthWrite:!1,defines:{BAND:J},vertexShader:L+`attribute vec4 bits; attribute vec3 dir;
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
        }`},J+1)}function H(){let J=[],K=[],ue=[],de=b?6:11,re=b?520:1060;for(let $=0;$<de;$++){let xe=$*2.39996;for(let we=0;we<=re;we++){let Ue=4e-4+.998*(we/re)**1.62,$e=J.length/3,Xe=w.getPointAt(Ue),N=w.getTangentAt(Ue);for(let ge of[-1,1])J.push(Xe.x,Xe.y,Xe.z),K.push(N.x,N.y,N.z),ue.push(ge,Ue,xe,2.6+Math.pow(-Xe.z,.82)*.055)}}let Me=[];for(let $=0;$<de;$++)for(let xe=0;xe<re;xe++){let we=($*(re+1)+xe)*2;Me.push(we,we+1,we+2,we+2,we+1,we+3)}let G=new s.BufferGeometry;G.setAttribute("position",new s.Float32BufferAttribute(J,3)),G.setAttribute("path",new s.Float32BufferAttribute(K,3)),G.setAttribute("flow",new s.Float32BufferAttribute(ue,4)),G.setIndex(Me),g(s.Mesh,G,{side:s.DoubleSide,transparent:!0,depthWrite:!1,blending:s.AdditiveBlending,forceSinglePass:!0,vertexShader:L+`attribute vec3 path;attribute vec4 flow;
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
        }`},1)}H(),F(2,b?2200:5e3),F(1,b?7200:15e3),F(0,b?48e3:94e3);let Q=c(),Y=c(0,1,0);function j(){let J=n.moon;a.rotation.y=Math.atan2(J.x,J.z),a.scale.y=Math.max(.08,Math.min(1.1,J.y/.305))}function me(J,K){j();let ue=.954*(.04*J+.96*J**2.08),de=w.getPointAt(ue),re=.008+.036*J;w.getPointAt(Math.min(ue+re,1),Q);let Me=w.getTangentAt(ue),G=Math.atan2(Q.x-de.x,de.z-Q.z),$=m(J*7)*(1-m((J-.76)/.23)),xe=4.2+44*J;de.y+=xe,de.multiply(a.scale).applyAxisAngle(Y,Math.PI+a.rotation.y),K.position.copy(i).addScaledVector(de,.001);let we=.117+.197*m(J*2.15)-.045*$,Ue=-.085*$*(Math.sin(G)-Me.x);K.quaternion.setFromEuler(new s.Euler(we,Math.PI+a.rotation.y-G*(K.aspect<1?.143:.39)*$*(1-.29*m((J-.45)/.31))+.086*(1-m(J*6)),Ue,"YXZ")),K.fov=51+Math.max(0,1.25-K.aspect)*30}function Z(J,K,ue){let de=K.position,re=de.distanceTo(i);if(r.visible=re<23,!r.visible)return;j(),o.visible=re<8,a.visible=n.sun.y<.014,v.localEye.value.copy(de).sub(i).multiplyScalar(1e3),v.localEye.value.x*=-1,v.localEye.value.z*=-1,v.starEye.value.copy(v.localEye.value).applyAxisAngle(Y,-a.rotation.y).divide(a.scale),ue.getDrawingBufferSize(h),v.tm.value=J,v.pixels.value=h.y*.5/Math.tan(K.fov*Math.PI/360);let Me=n.sun.y>0?n.sun:n.moon;v.solar.value.set(-Me.x,Me.y,-Me.z);let G=Math.max(0,de.z-39);n.uniforms.airZoom.value=1+m((14-re)/10)*m((-n.sun.y+.01)/.155)*(3.46+6.54*m((G-.25)/4.66))}function q(J){let K=(14-J.x)*1e3,ue=(39-J.z)*1e3,de=0;if(Math.abs(K)<1600&&Math.abs(ue)<1600)for(let[re,Me,G,$,xe]of d){let we=Math.hypot((K-re)/G,(ue-Me)/$);de=Math.max(de,xe*m((1.26-we)/.8))}return de*.001}return{update:Z,sample:me,floor:q}}var r0=`// Incident rays are in metres. Each band has four crossing wave trains.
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
}`;function a0(s=.45){let n=3+12*Math.max(0,Math.min(1,s)),i=[],r=Math.log(120/.65)/15;for(let l=0;l<16;l++){let c=120*Math.exp(-l*r),h=2*Math.PI/c,u=Math.sqrt(9.81*h*Math.tanh(h*8)),p=Math.sqrt(9.81*h*Math.exp(-r/2)),f=Math.sqrt(9.81*h*Math.exp(r/2)),m=.0081*9.81*9.81/Math.pow(u,5)*Math.exp(-.74*Math.pow(9.81/(n*u),4));for(let v=0;v<2;v++){let d=.2+(.15+.38*l/15)*(v===0?-1:1)+Math.sin(l*2.399+v)*.12,y=Math.sqrt(Math.max(0,m*(f-p)));i.push({x:Math.cos(d),z:Math.sin(d),k:h,omega:u,amplitude:y,phase:(l*2+v)*2.39996323+Math.sin(l*4.37+v)*2})}}let a=Math.sqrt(i.reduce((l,c)=>l+c.amplitude*c.amplitude/2,0)),o=.17/Math.max(1e-4,a);for(let l of i)l.amplitude*=o;return i}var o0=`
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
`;function Zh(s){return a0(s).map((e,t)=>{let n=Math.atan2(e.z,e.x)+.29*Math.sin(87.471*t+1.23),i=e.k*Math.exp(.154*Math.cos(t*57.382+1.23));return{...e,k:i,x:Math.cos(n),z:Math.sin(n),omega:Math.sqrt(9.81*i*Math.tanh(8*i))}})}var ta=o0+`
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
`;function df(){let s=v=>Math.max(0,Math.min(1,v)),e=(v,g,d)=>v+(g-v)*d,t=v=>s(v)**2*(3-2*s(v)),n=(v,g,d)=>t((d-v)/(g-v)),{sin:i,cos:r,sqrt:a,hypot:o,exp:l,abs:c}=Math,h=57381,u=()=>(h=Math.imul(1664525,h)+1013904223>>>0)/4294967296,p=new Uint8Array(256*256*4);for(let v=0;v<p.length;v++)p[v]=Math.floor(256*u());function f(v,g){let d=Math.floor(v),y=Math.floor(g),x=(d&255)*4,_=(d+1&255)*4,b=(y&255)*1024,T=(y+1&255)*1024,E=v-d,C=g-y,S=E*E*(3-2*E),w=C*C*(3-2*C);return e(e(p[x+b],p[_+b],S),e(p[x+T],p[_+T],S),w)/127.5-1}function m(v,g){let d=f(v*.009+6,g*.009),y=f(g*.023,v*.023+3),x=f(v*.061,g*.061),_=f(v*.167,g*.167),b=29*d+14*y+6*x+2.5*_,T=v-63,E=g+1e3,C=o(T,E),S=o(.93*T+.21*E+.55*b,E-.27*b)+2.7*i(v*.093+g*.033)+2*x,w=Math.abs(v+32*i(g*.016)+b*.95+8),L=-5+3*d+2*y+2*x+_;L-=8.6*n(200,62,o(v-26,g+248)+b),L+=3.9*n(170,47,o(v,g)+b)-1.98*n(235,60,o(v,g)),L-=36*n(-302,-473,g)*n(-838,-638,g)*n(119,31,w);let F=c(v-23+35*i(.012*g)+b);if(L-=36*n(230,470,F),L+=n(155,32,c(F-174))*(4.4+5.8*d+2.46*y+1.4*x),L+=n(-420,-482,g)*n(-755,-616,g)*n(110,36,c(F-175))*12,L+=26*n(61,18,c(F-152))*n(-393,-441,g)*n(-727,-601,g),L-=n(-603,-790,g)*36,C<590){let j=n(65,13,c(T-.53*E+.67*b+17))+.82*n(57,2,c(E+.21*T-.43*b-79)),me=S-173+18*i(.021*v+.013*g)+.49*b,Z=.48+.52*i((g-.12*v)*.29+.62*x+.034*b),q=n(71,15,c(me)),J=n(49,1,c(S-354+1.33*b+29*i(.022*g))),K=-19+4.9*d+3.1*y+2.46*x+1.18*_;K+=n(122,46,c(me))*(7.2+2.6*y),K+=q*(11.46+1.63*d+.5*x-2.3*Z),K+=J*(18.8+3.6*d+2.55*x+2.7*Z),K-=j*(9*q+15*J),K-=n(299,451,S+.38*b)*(25+8*d),K-=n(38,1,c(S-96-.21*b))*7;let ue=S+.18*b-5*i(.028*v);K-=n(133,112,ue)*(19+8*y),K-=n(109,90,ue+2*x+1.6*_)*(63+7*x),K-=n(89,59,ue)*41,L=e(L,K,n(590,396,C))}if(L>-28&&L<0){let j=f(v*.036+2.8*d,g*.027+.23*y),me=n(.36,.013,c(j+.15*y)),Z=n(-.19,.55,j+.42*x+.15*_),q=n(.1,2.65,-L)*n(28,15,-L);L+=q*(Z*Math.min(-.57*L,5.9)+1.12*x+.51*_-3.2*me)}let H=c(v-29*i(g*.014)+b*1.8)-308-65*i(.008*g);H-=n(-488,-938,g)*440;let Q=n(0,144,H)*n(370,193,H);H>0&&(L=Math.max(L,-12+Q*(115+39*d+23*y+12*x+5*_))),g<-1340&&(L+=n(-1340,-1550,g)*Math.max(0,67+75*d+26*y+11*x)),L-=33*n(213,314,g);let Y=Math.min(937-c(v),g+1680,255-g);return Y<240&&(L=e(-95,L,n(0,207,Y+.59*b*n(0,96,Y)))),L>-.43&&C<307?L*.19-.35:L}return{bed:m,n:f,rnd:u,texels:p}}function l0(s){let{bed:e,n:t}=df(),n=320,i=new Uint8Array(n*n*4);for(let a=0,o=0;a<n;a++)for(let l=0;l<n;l++,o+=4){let c=63+1200*((l+.5)/n-.5),h=-1e3+1200*((a+.5)/n-.5),u=Math.max(0,Math.min(65535,Math.round((48-e(c,h))*256)));i[o]=u>>>8,i[o+1]=u&255,i[o+2]=Math.round(127.5+127.5*t(c*.062,h*.062)),i[o+3]=Math.round(127.5+127.5*t(c*.136,h*.136))}let r=new s.DataTexture(i,n,n,s.RGBAFormat);return r.magFilter=s.LinearFilter,r.minFilter=s.LinearMipmapLinearFilter,r.generateMipmaps=!0,r.needsUpdate=!0,r}var ff=`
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
`;function c0(s,e,t,n){let i=Zh(.45),r=new s.PerspectiveCamera,a=new s.WebGLRenderTarget(2,2),o=new s.Vector3,l=new s.Vector3,c={waveModes:i.map(y=>new s.Vector4(y.x,y.z,y.k,y.amplitude)),wavePhase:i.map(y=>new s.Vector2(y.omega,y.phase)),peakMirror:a.texture,peakVP:new s.Matrix4,peakStrength:0,shelfHeights:null,shelfVisibility:0};Object.assign(t,n.atmosphere.uniforms);for(let[y,x]of Object.entries(c))t[y]={value:x};let h=-100,u=-100,p=new s.Vector3,f=new s.Quaternion;function m(y,x,_,b,T,E){let C=b.position,S=Math.hypot(C.x-24,C.z-35.5,C.y);S<3.2&&!t.shelfHeights.value&&(t.shelfHeights.value=l0(s)),t.shelfVisibility.value=1-s.MathUtils.smoothstep(S,1.65,3.1);let w=(1-s.MathUtils.smoothstep(C.y,.42,1.15))*s.MathUtils.smoothstep(C.z,9,14);if(t.peakStrength.value=y?w:0,!y||w<1e-4)return;let L=y.domElement.width<950?512:848;if(a.width===L&&Math.abs(E-u)<.035&&Math.abs(T-h)<.34&&p.distanceToSquared(C)<169e-6&&f.angleTo(b.quaternion)<.075&&Math.abs(r.aspect-b.aspect)<.01)return;h=T,u=E,p.copy(C),f.copy(b.quaternion),a.setSize(L,Math.min(848,Math.ceil(L/b.aspect))),r.position.copy(C),r.position.y=-C.y,b.getWorldDirection(l),l.y*=-1,o.set(0,1,0).applyQuaternion(b.quaternion),o.y*=-1,r.up.copy(o),r.lookAt(l.add(r.position)),r.fov=Math.min(128,b.fov*1.45),r.aspect=b.aspect,r.near=.001,r.far=48,r.updateProjectionMatrix(),r.updateMatrixWorld(!0),c.peakVP.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);let F=y.getRenderTarget(),H=_.visible;try{_.visible=!1,y.setRenderTarget(a),y.setClearColor(0,0),y.render(x,r)}finally{y.setRenderTarget(F),_.visible=H}}let v=e+`
    uniform vec4 waveModes[32];
    uniform vec2 wavePhase[32];
    vec2 localMetres(vec2 x){return (x-vec2(17.410,20.934))*1000.;}
    float fetchGain(vec2 x){
      return .52+.53*smoothstep(20.,30.,x.y)+.11*N(vec3(x*.037,t*.001)).x;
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
    }`,d=`#define WAVE_COUNT 32
`+v+ta+`
    uniform sampler2D peakMirror;
    uniform sampler2D shelfHeights;
    uniform float shelfVisibility;
    float shelfDepth(vec4 sounding){return dot(sounding.rg,vec2(255.,255./256.))-48.;}
    uniform float peakStrength;
    uniform mat4 peakVP;
    ${n.atmosphere.glsl}
    ${ff}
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
      // The local archipelago uses this same topography and centre in metres.
      // Do not invent a second perimeter with a radial colour gradient.
      vec2 basin=(x-vec2(24.,35.5))*1000.;
      float radial=length(basin);
      float reef=0.;
      float shoalBreak=0.;
      if(radial<597.&&shelfVisibility>.0){
        float lod=clamp(log2(max(.5*footprint/3.75,1.)),0.,5.);
        vec4 initial=textureLod(shelfHeights,basin/1200.+.5,lod);
        vec3 ray=refract(-v,n,WATER_OPTICS_IOR_RATIO);
        float eyePath=1./max(.56,-ray.y);
        vec2 offset=ray.xz*eyePath*clamp(shelfDepth(initial),0.,22.);
        vec2 hit=basin+offset;
        vec4 sampleBed=textureLod(shelfHeights,hit/1200.+.5,lod);
        float z=mix(shelfDepth(initial),shelfDepth(sampleBed),.8);
        float fine=1.-smoothstep(3.,21.,footprint);
        vec2 crust=textureLod(noise,vec3(hit*.00346,.638),lod).rg-.5;
        vec2 grainBed=textureLod(noise,vec3(hit*.0144+.041*crust,.36),clamp(log2(max(.5*footprint,1.)),0.,5.)).rg-.5;
        vec2 plates=textureLod(noise,vec3(hit*.021+.036*crust,.197),clamp(log2(max(.79*footprint,1.)),0.,5.)).rg-.5;
        float edgeDepth=shelfDepth(textureLod(shelfHeights,(hit+L.xz*5.)/1200.+.5,lod));
        float bedShade=clamp(.91+.097*(edgeDepth-z)+.48*plates.x,.47,1.16);
        float sediment=sampleBed.b*.64+.36*sampleBed.a;
        float cover=smoothstep(.42,.66,.31+.36*sediment+.49*crust.x+(.58*grainBed.x+.46*plates.y)*fine);
        float column=max(.0,z-(1.56*grainBed.y+.89*plates.x+.83*crust.y)*fine);
        vec3 sand=mix(vec3(.88,.842,.729),vec3(.145,.195,.163),cover)*bedShade;
        sand*=1.+.35*grainBed.y+.23*crust.y;
        vec3 volume=mix(vec3(.049,.638,.58),vec3(.014,.438,.527),smoothstep(1.,20.,column));
        volume=mix(volume,vec3(.012,.228,.394),smoothstep(12.,48.,column));
        volume=mix(volume,vec3(.008,.057,.149),smoothstep(37.,116.,column));
        volume*=.975+.146*(sediment-.5)+.159*crust.y+.066*grainBed.x;
        float sunPath=inversesqrt(1.-(1.-L.y*L.y)*WATER_OPTICS_IOR_RATIO*WATER_OPTICS_IOR_RATIO);
        vec3 transmission=waterTransmittance(.307*column*(eyePath+sunPath),.87+.12*sediment);
        float lens=waterCaustic(hit+.61*crust,t,column,.5*footprint);
        float gain=(.83+.23*L.y)*(1.+.33*lens*smoothstep(.0,.41,L.y));
        vec3 bank=sqrt(mix(volume*volume,sand*sand*gain,transmission));
        float dry=1.-smoothstep(-.74,.09,z-.91*grainBed.x-.69*plates.x);
        vec3 exposed=mix(vec3(.484,.434,.371),vec3(.329,.413,.199),smoothstep(.94,2.,-z+.52*crust.x));
        bank=mix(bank,exposed*bedShade*(1.04+.62*grainBed.x+.38*crust.x),dry);
        reef=shelfVisibility*(1.-smoothstep(416.,589.,radial));
        bottom=mix(bottom,bank,reef);
        // Only the shoals that actually intercept the swell can break.
        float runup=wave.z+.61*crest.y+.34*grainBed.x;
        shoalBreak=reef*(1.-smoothstep(.21,1.45,abs(z-runup)))*
          smoothstep(.09,.6,ripple.y+grainBed.y+.24*crest.x+.05)*fine;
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
      float foam=.69*wash*(.09+.91*lace)+.54*shoalBreak+.44*whitecap;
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
    }`;return{seaVertex:g,seaShader:d,prepare:m,dispose(){a.dispose(),t.shelfHeights.value?.dispose()}}}var q2=s=>Math.min(1,Math.max(0,s));function Ki(s,e,t){let n=q2((t-s)/(e-s));return n*n*(3-2*n)}function Dn(s,e,t){return s+(e-s)*t}function h0(s,e,t){let n=t.image.data;function i(l,c,h,u){let p=l*64-.5,f=c*64-.5,m=h*64-.5,v=Math.floor(p),g=Math.floor(f),d=Math.floor(m),y=(v&63)*2,x=(v+1&63)*2,_=(g&63)*128,b=(g+1&63)*128,T=(d&63)*8192+u,E=(d+1&63)*8192+u,C=p-v,S=f-g;return Dn(Dn(Dn(n[T+_+y],n[T+_+x],C),Dn(n[T+b+y],n[T+b+x],C),S),Dn(Dn(n[E+_+y],n[E+_+x],C),Dn(n[E+b+y],n[E+b+x],C),S),m-d)/255-.5}let r=new Map,a=1921*4;function o(l,c){let h=l+8192*c;if(r.has(h))return r.get(h);let u=l/80,p=c/80,f=Math.min(1919.999999,Math.max(0,l*.25+240)),m=Math.min(1199.999999,Math.max(0,c*.25+240)),v=f-(f|0),g=m-(m|0),d=4*((f|0)+(m|0)*1921),y=T=>Dn(Dn(s[d+T],s[d+4+T],v),Dn(s[d+a+T],s[d+a+4+T],v),g),x=y(0)*.256+y(1)*.001-1.024;if(x>0){let T=y(2)/127.5-1,E=y(3)/127.5-1,C=i(u*.047,p*.047,x*.021,0),S=i(u*.047,p*.047,x*.021,1),w=u*.134+.024*C,L=p*.134+.024*S,F=i(w,L,x*.046,0),H=i(w,L,x*.046,1),Q=i(u*.294+.013*F,p*.294+.013*H,x*.12,1),Y=(.08*(Math.abs(F)-.16)+.048*H+.029*C+.026*Q)*(T*T+E*E);x+=Math.min(.023,Math.max(-.023,Y))*Ki(.005,.091,x)*Dn(1,.56,Ki(1.65,2.12,x))}let _=4*(Math.min(2400,Math.max(0,l-2720))+2401*Math.min(1440,Math.max(0,c))),b=e[_]/255;return x=Dn(x,(e[_+2]*256+e[_+3])/16e3,Ki(.35,.68,b)),Math.abs(u-35)<.57&&Math.abs(p-17)<.57&&(x-=.0024*(1-Ki(.13,.57,Math.hypot(u-35,p-17)))),r.size>=16384&&r.clear(),r.set(h,x),x}return function(c,h,u){let p=c*80,f=h*80,m=Math.floor(p),v=Math.floor(f),g=p-m,d=f-v,y=o(m+1,v),x=o(m,v+1),_=g+d<1,b=_?o(m,v):o(m+1,v+1);if(u){u.x=80*(_?b-y:x-b),u.z=80*(_?b-x:y-b);let T=Math.round(p)-2720,E=Math.round(f);u.stream=T>=0&&T<=2400&&E>=0&&E<=1440?e[(T+2401*E)*4]/255:0}return _?b*(1-g-d)+y*g+x*d:b*(g+d-1)+y*(1-d)+x*(1-g)}}function u0(s,e,t,n){function i(){let f=[];for(let m=0;m<9;m++){let v=2.4*m+.5,g=.48*Math.sqrt(m/9),d=Math.cos(v),y=Math.sin(v),x=m<3?.046:.078,_=m<3?1.05-.07*m:.41+.34*Math.sin(m*.93)**2,b=(L,F)=>[d*g*(.4+.84*L*L)+y*F*x,_*L,y*g*(.4+.84*L*L)-d*F*x],T=b(0,-1),E=b(0,1),C=b(.61,-.57),S=b(.61,.57),w=b(1,0);f.push(...T,...E,...C,...C,...E,...S,...C,...S,...w)}return new s.Float32BufferAttribute(f,3)}let r=`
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
    }`,a=`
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
    }`,o=new s.ShaderMaterial({uniforms:t,vertexShader:r,fragmentShader:a,side:s.DoubleSide,defines:{HERB:1}}),l=new s.ShaderMaterial({uniforms:t,vertexShader:r,fragmentShader:a}),c=i(),h=new s.IcosahedronGeometry(1,0);function u(f,m,v,g=!1){let d=new s.InstancedBufferAttribute(new Float32Array(m*m*4),4),y=new s.InstancedBufferAttribute(new Float32Array(m*m*4),4);d.setUsage(s.DynamicDrawUsage),y.setUsage(s.DynamicDrawUsage);let x=new s.InstancedBufferGeometry;x.setAttribute("position",g?c:h.attributes.position),x.setAttribute("seed",d),x.setAttribute("ground",y),x.instanceCount=0;let _=new s.Mesh(x,g?o:l);_.frustumCulled=!1,_.visible=!1,e.add(_);let b={},T=m*f*.365,E=Math.max(2,Math.floor(m*.152)),C=1/0,S=1/0;function w(L,F){if(F>T*3.5||F<-.002){_.visible=!1;return}let H=Math.round(L.x/(E*f))*E-m/2,Q=Math.round(L.z/(E*f))*E-m/2;if(H!==C||Q!==S){C=H,S=Q;let Y=0;for(let j=Q;j<Q+m;j++)for(let me=H;me<H+m;me++){let Z=Math.imul(me,1003724343)^Math.imul(j,2772081209)^582497675;Z=Math.imul(Z^Z>>>16,2146121005),Z=Math.imul(Z^Z>>>15,2221713035),Z^=Z>>>16;let q=(me+.087+.826*(Z&255)/255)*f,J=(j+.073+.854*(Z>>>8&255)/255)*f,K=n(q,J,b);if(K<-48e-5||b.stream>.593||(q-17.41)**2+(J-20.934)**2<.085**2)continue;let ue=b.x*b.x+b.z*b.z;if(ue>4.84)continue;let de=(Z>>>16&255)/255,re=(Z>>>24)/256,Me=.5+.25*Math.sin(q*379+J*129)+.25*Math.sin(q*768-J*605),G=Ki(.003,.034,K)*(1-Ki(.61,1.196,K+.21*Me))*(1-Ki(.105,.56,ue))*(1-Ki(.19,.48,b.stream));if(g){if(re>G*(.38+.69*Me))continue}else if(re>(.31+.61*Me)*(1-.79*G))continue;let $=v*(g?.41+.61*de+.45*Me:.123+.91*de*de);d.setXYZW(Y,q,K,J,$),y.setXYZW(Y,b.x,b.z,de,T*(.6+.4*de)),Y++}x.instanceCount=Y,d.needsUpdate=y.needsUpdate=!0}_.visible=x.instanceCount>0}return{move:w,dispose(){x.dispose()}}}let p=[u(.008,54,.00156),u(.00175,52,405e-6),u(36e-5,54,91e-6),u(31e-5,76,204e-6,!0)];return{update(f,m){for(let v of p)v.move(f,m)},dispose(){for(let f of p)f.dispose();l.dispose(),o.dispose(),h.dispose()}}}function X2(s){let e=Math.sin,t=Math.cos,n=421633;function i(){return n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296}function r(a){for(let o=0;o<a;o++)i()}r(201*401);for(let a=0;a<260;a++){let o=i()*32-16,l=i()*51-43,c=-2.42+.42*e(l*.73+1.2)+.34*t(l*.23);if(Math.abs(o)<3.22&&l>-19||Math.abs(o-c)<1.4)continue;let h=.14+.41*i(),u=7+12*i(),p=Math.abs(o)<5&&l>-22;s(o,l,u,h),r(2+(p?10:0)+(p?5:3)*(3+11*(p?22:8)))}for(let a=-35;a<=35;a++)for(let o=-62;o<=62;o++){let l=(o+i())*5.5+3.71*t(.341*a-.526*o),c=(a+i())*5.5-14+3.68*e(.53*o+.351*a);if(Math.abs(l)<16&&c>-43&&c<8||Math.abs(l)<3.2&&c>-45&&c<21)continue;let h=.15*e(.027*l+.018*c)+.11*e(.091*l-.058*c)+.08*t(.039*l+.125*c),u=Math.hypot((l+24*t(.017*c))/306,(c+15*e(l*.036))/142)+h;u+i()*.42>.98||i()<.108+.33*h||s(l,c,(6.1+13.3*i())*(1-.31*u),.14+.25*i())}}function Y2(s){let e=document.createElement("canvas");e.width=e.height=192;let t=e.getContext("2d"),n=327179,i=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function r(o,l,c,h,u){let p=o+h*Math.cos(c),f=l+h*Math.sin(c);if(t.strokeStyle="#533f2f",t.lineWidth=.67+.66*u,t.beginPath(),t.moveTo(o,l),t.lineTo(p,f),t.stroke(),u){r(p,f,c+(i()-.5)*.36,h*.71,u-1);for(let m of[-1,1])r(o+.67*(p-o),l+.67*(f-l),c+m*(.59+i()*.42),h*.69,u-1)}else for(let m=0;m<9;m++){let v=i()*1.6,g=c+(i()-.5)*4.1;t.beginPath(),t.ellipse(o+v*(p-o),l+v*(f-l),6+4*i(),1.6+2.3*i(),g,0,2*Math.PI),t.fillStyle=["#bcb574","#e9e7a2","#99ac6b","#fbf8ba"][Math.floor(4*i())],t.fill()}}for(let o=-1;o<=1;o++)r(96,1,1.57+o*.51,57,3);let a=new s.CanvasTexture(e);return a.flipY=!1,a}function d0(s,e,t,n){let i=[],r=[],a={},l=new Uint8Array(262144);function c(y,x,_,b){let T=41.1+y*.001,E=12.55+x*.001,C=n(T,E,a);if(a.stream>.13||a.x**2+a.z**2>.49||C<.11)return;let S=Math.sin(y*10+x*4.63)*617.172;S-=Math.floor(S),i.push(T,C,E,_*.001);let w=Math.min(1,Math.max(0,(Math.hypot(y,x)-18)/24)),L=(2.21+w*.84)/_+.082*S+.029*w;r.push(S,b/_,Math.min(.337,L));let F=512*.5+y*.75,H=512*.5+x*.75,Q=2.95+_*.158;for(let Y=Math.floor(H-Q);Y<H+Q;Y++)for(let j=Math.floor(F-Q);j<F+Q;j++){let me=Math.max(0,1-((j-F)**2+(Y-H)**2)/(Q*Q));l[j+Y*512]=Math.min(255,l[j+Y*512]+Math.round(me*254))}}X2(c);let h=new s.DataTexture(l,512,512,s.RedFormat);h.generateMipmaps=!0,h.magFilter=s.LinearFilter,h.minFilter=s.LinearMipmapLinearFilter,h.needsUpdate=!0,t.thicket={value:h};let u=Y2(s),p=[],f=[],m=[];for(let y=0;y<=2;y++)for(let x=0;x<=5;x++){let _=x*1.256637,b=p.length/3;p.push((1.21-.51*y)*Math.cos(_),.476*y-.048,(1.21-.51*y)*Math.sin(_)),f.push(-1,0),y&&x&&m.push(b-7,b-1,b,b-7,b,b-6)}for(let y=0;y<19;y++){let x=y*2.4,_=p.length/3,b=Math.cos(x),T=Math.sin(x),E=y/19,C=.346+.516*E,S=1.19-.69*E*E;for(let w=0;w<=2;w++)for(let L of[-1,1]){let F=w*.5,H=L*(.21+.49*Math.sin(F*2.46)),Q=S*(F+.04);if(p.push(b*Q-T*H,C+.234*F+.052*Math.sin(y*13+F*4.4)+.054*H,T*Q+b*H),f.push(.5+.5*L,F),w&&L===1){let Y=_+2*w;m.push(Y-2,Y,Y+1,Y-2,Y+1,Y-1)}}}let v=new s.InstancedBufferGeometry;v.setAttribute("position",new s.Float32BufferAttribute(p,3)),v.setAttribute("uv",new s.Float32BufferAttribute(f,2)),v.setAttribute("site",new s.InstancedBufferAttribute(new Float32Array(i),4)),v.setAttribute("shape",new s.InstancedBufferAttribute(new Float32Array(r),3)),v.setIndex(m),v.instanceCount=i.length/4;let g=new s.ShaderMaterial({side:s.DoubleSide,uniforms:{...t,leaves:{value:u}},vertexShader:`
    attribute vec4 site;
    attribute vec3 shape;
    uniform float t;
    uniform vec3 L;
    varying vec2 st;
    varying vec4 v;
    void main(){
      st=uv;
      float a=shape.x*6.28;
      vec2 p=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xz;
      vec2 branch=p*(st.x<.0?shape.y:shape.z);
      vec3 q=vec3(branch.x,position.y,branch.y);
      q.x+=(.091*shape.x-.045+.009*sin(a+t*1.76))*q.y*q.y;
      q.z+=.028*sin(a+q.y*4.3)*q.y;
      vec3 world=site.xyz+site.w*q;
      float range=distance(world,cameraPosition);
      float side=dot(p,L.xz)*.36;
      v=vec4(shape.x,q.y,side,range);
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    }`,fragmentShader:`
    uniform sampler2D leaves;
    uniform float dusk;
    uniform vec3 L;
    varying vec2 st;
    varying vec4 v;
    void main(){
      vec4 s=texture2D(leaves,st);
      vec3 tint=vec3(.284,.211,.153);
      float fade=smoothstep(1.8,3.75,v.w);
      if(st.x>=0.){
        if(s.a<.37-.29*smoothstep(.03,.27,v.w)+.72*fade)discard;
        tint=mix(vec3(.109,.203,.116),vec3(.366,.439,.192),v.x);
        tint*=.34+.76*s.rgb;
      }else{
        tint*=.84+.143*sin(v.y*67.4+v.x*5.18)+.068*cos(v.x*19.+v.y*371.);
      }
      float d=smoothstep(.18,1.,v.y+.36*v.z);
      float sun=smoothstep(-.07,.25,L.y)*max(.0,v.z+L.y);
      vec3 col=tint*(.48+.61*d)*(vec3(.552,.614,.734)+vec3(1.1,.91,.68)*sun);
      gl_FragColor=vec4(col*mix(vec3(1.),vec3(.18,.27,.46),dusk),1.);
    }`}),d=new s.Mesh(v,g);return d.frustumCulled=!1,e.add(d),{update(y){d.visible=(y.x-41.1)**2+(y.y-.147)**2+(y.z-12.55)**2<15.21},dispose(){v.dispose(),g.dispose(),u.dispose(),h.dispose()}}}function f0(s,e,t){let{heights:n,cliff:i,moss:r,shade:a,noise:o,river:l}=t,c=1921,h=1201,u=new s.Group;u.name="群峰 · 冰川谷地与陆架",e.add(u);let p=B=>Math.min(1,Math.max(0,B));function f(B,ie,ae){let ce=new s.DataTexture(B,ie,ae,s.RGBAFormat);return ce.magFilter=ce.minFilter=s.LinearFilter,ce.needsUpdate=!0,ce}let m=new Uint8Array(c*h*4);for(let B=0,ie=0;B<h;B++)for(let ae=0;ae<c;ae++,ie++){let ce=0,be=0;for(let M=1;M<=3;M++){let U=M===1?.69:M===2?.23:.08;ce+=U*(n[ie-Math.min(ae,M)]-n[ie+Math.min(c-ae-1,M)])/(100*M),be+=U*(n[ie-c*Math.min(B,M)]-n[ie+c*Math.min(h-B-1,M)])/(100*M)}let _e=127/Math.sqrt(1+ce*ce+be*be),A=n[ie]+1024;m[4*ie]=A>>>8,m[4*ie+1]=A&255,m[4*ie+2]=Math.round(128+_e*ce),m[4*ie+3]=Math.round(128+_e*be)}let v=2401,g=1441,d=new Uint8Array(v*g*4);for(let B=0;B<l.length-1;B++){let[ie,ae,ce,be]=l[B],[_e,A,M,U]=l[B+1],X=_e-ie,se=A-ae,W=1/Math.max(1e-9,X*X+se*se),fe=Math.max(be,U)*.0027+.06,te=Math.max(0,Math.floor((Math.min(ie,_e)-fe-34)*80)),De=Math.min(v-1,Math.ceil((Math.max(ie,_e)+fe-34)*80)),Ae=Math.max(0,Math.floor((Math.min(ae,A)-fe)*80)),ve=Math.min(g-1,Math.ceil((Math.max(ae,A)+fe)*80));for(let Re=Ae;Re<=ve;Re++)for(let Ve=te;Ve<=De;Ve++){let ke=Ve/80+34-ie,Ne=Re/80-ae,Ye=p((ke*X+Ne*se)*W),Pe=Math.sqrt((ke-Ye*X)**2+(Ne-Ye*se)**2)*1e3/Math.max(23,be+(U-be)*Ye),Fe=Math.round(255*p(1-Pe/2.75)),He=4*(Re*v+Ve);if(Fe<=d[He])continue;let Ee=Math.round((ce+(M-ce)*Ye)*16);d[He]=Fe,d[He+1]=ke*se-Ne*X>0?255:0,d[He+2]=Ee>>>8,d[He+3]=Ee&255}}let y=f(m,c,h),x=f(d,v,g),_=h0(m,d,o);function b(){let B=new Float32Array(262144),ie=new Uint8Array(B.length*4),ae=17639,ce=Float32Array.from({length:65536},()=>(ae=Math.imul(ae,1664525)+1013904223>>>0,ae/4294967296-.5)),be=(X,se)=>(X&511)+(se&511)*512,_e=(X,se)=>ce[X*181+se*197&65535],A=(X,se,W,fe)=>{let te=X*W,De=se*fe,Ae=Math.floor(te),ve=Math.floor(De),Re=te-Ae,Ve=De-ve,ke=(Ae+W)%W,Ne=(ve+fe)%fe,Ye=(ke+1)%W,z=(Ne+1)%fe;return(_e(ke,Ne)*(1-Re)+_e(Ye,Ne)*Re)*(1-Ve)+(_e(ke,z)*(1-Re)+_e(Ye,z)*Re)*Ve};for(let X=0;X<512;X++)for(let se=0;se<512;se++){let W=se/512,fe=X/512,te=be(se,X),De=A(W,fe,41,24)*.021+A(W,fe,146,125)*.006,Ae=W+.034*A(W,fe,6,7)+De,ve=fe+.061*A(W,fe,9,8)+De*.6,Re=Math.abs(A(Ae,ve,53,17)+.24*A(Ae,ve,91,29));B[te]=.81*A(Ae,ve,16,52)+.39*A(Ae,ve,47,89)+.29*A(Ae,ve,12,191)+.21*A(Ae,ve,143,273)+.58*A(Ae,ve,68,13)+.28*A(Ae,ve,134,33)+.34*Math.min(1,13*Re)+.11*ce[te&65535]-.26}let M=X=>Math.round(255*p(.5+.5*X/(.86+Math.abs(X))));for(let X=0;X<512;X++)for(let se=0;se<512;se++){let W=be(se,X),fe=0,te=0,De=0;for(let Ae=1;Ae<=8;Ae*=2){let ve=B[be(se-Ae,X)],Re=B[be(se,X-Ae)],Ve=B[be(se+Ae,X)],ke=B[be(se,X+Ae)];fe+=(ve-Ve)/Ae,te+=(Re-ke)/Ae,De+=(B[W]-.25*(ve+Ve+Re+ke))/Math.sqrt(Ae)}ie[4*W]=M(fe*3.8),ie[4*W+1]=M(te*3.8),ie[4*W+2]=M(De*5.1),ie[4*W+3]=M(B[W]*3.15+te)}let U=f(ie,512,512);return U.wrapS=U.wrapT=s.RepeatWrapping,U.minFilter=s.LinearMipmapLinearFilter,U.generateMipmaps=!0,U.needsUpdate=!0,U}let T=b();for(let B of[i,r])B.wrapS=B.wrapT=s.RepeatWrapping,B.minFilter=s.LinearMipmapLinearFilter,B.generateMipmaps=!0,B.anisotropy=2,B.needsUpdate=!0;let E=Object.fromEntries(Object.entries({cliffN:T,heathN:T,gravelN:T,gravelMap:r,rockScan:i,turfScan:r,scanBlend:0,dem:y,channel:x,shade:a,cliff:i,moss:r,veins:T,noise:o,reflected:null,reflection:0,apron:new s.Vector3,mirrorVP:new s.Matrix4,t:0,dusk:0,L:t.atmosphere.sun}).map(([B,ie])=>[B,{value:ie}])),C=[],S=t.files?.iceAssets,w=!1,L=1/0,F=!1;function H(){if(w=!0,!S||globalThis.navigator?.connection?.saveData)return;let B=new s.TextureLoader,ie={rockScan:"cliff",turfScan:"moss",gravelMap:"grit",cliffN:"cliffNormal",heathN:"mossNormal",gravelN:"gritNormal"};Promise.all(Object.entries(ie).map(async([ae,ce])=>{let be=S[ce+".webp"];if(!be)throw Error("missing map "+ce);let _e=await B.loadAsync(be);if(F){_e.dispose();return}_e.wrapS=_e.wrapT=s.RepeatWrapping,_e.anisotropy=4,_e.minFilter=s.LinearMipmapLinearFilter,_e.needsUpdate=!0,C.push(_e),E[ae].value=_e})).then(()=>{L=performance.now()}).catch(()=>{})}let Q=`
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
  `,Y=Q+`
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
        z+=clamp(scarp*steep,-.023,.023)*fade*mix(1.,.56,smoothstep(1.65,2.12,z));
      }
      vec4 stream=riverAt(x);
      float stage=dot(stream.ba,vec2(4.08,.0159375));
      z=mix(z,stage,smoothstep(.35,.68,stream.r));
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
    }`,j=Q+ta+t.atmosphere.glsl+ff+`
    float offsetAt(vec2 x){vec2 v=riverAt(x).rg;return (1.-v.r)*(2.*v.g-1.);}
    varying float blocked;
    uniform sampler2D rockScan,turfScan,cliffN,heathN,gravelMap,gravelN;
    uniform sampler2D thicket;
    uniform float scanBlend;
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
        color=mix(color,lowland,coastMix);
      }
      // The gravel apron and braided channels share the same sub-grid
      // distance field as the displacement in the vertex stage.
      vec4 r=riverAt(x);
      float outflow=0.;
      if(r.r>.065){
        float crossStream=(1.-r.r)*2.75*(2.*r.g-1.);
        vec2 chips=N(vec3(x*.37,3.1));
        vec2 bar=N(vec3(.16*x.x,.23*x.y,crossStream*.084)+.025*chips.y);
        float apron=smoothstep(.079,.42,r.r+.14*chips.x);
        vec2 strand=N(vec3(.74*x.x,1.82*x.y,crossStream*.32)+.037*bar.x);
        float cut=crossStream+.76*bar.x+.35*chips.x+.11*grain.y+.075*strand.x;
        cut+=.16*sin(x.x*3.18+x.y*6.16+chips.g*2.9);
        float wide=max(.003,fwidth(cut)*.52);
        float slush=abs(cut+.43+1.41*chips.y+.27*strand.y);
        float stream=1.-smoothstep(.47-wide,.56+wide,abs(cut)+.49*bar.y);
        float part=(1.-smoothstep(.04,.18+wide,slush+.037*fine))*smoothstep(-.16,.27,bar.x);
        float extra=(1.-smoothstep(.034,.165+wide,abs(cut-.73+2.6*bar.y+.26*strand.y)))*smoothstep(-.07,.19,chips.y);
        stream=sat(stream*(1.-.81*part)+extra);
        vec3 gravel=mix(vec3(.111,.12,.141),vec3(.49,.43,.359),sat(.45+.82*fine+.42*bar.y));
        vec2 moraineUV=x*134.+.23*chips+.41*strand;
        vec2 gn=textureGrad(gravelN,moraineUV,dx.xz*134.,dz.xz*134.).xy*2.-1.;
        vec3 gg=textureGrad(gravelMap,moraineUV,dx.xz*134.,dz.xz*134.).rgb;
        gravel*=clamp(1.+scanBlend*(1.64*(lum(gg)-.355)+.28*dot(gn,L.xz)),.45,1.62);
        float wet=1.-smoothstep(.48,.76+wide,abs(cut)+.49*bar.y+.08*strand.g);
        gravel*=1.-.43*wet;
        // The high-altitude reach uses the same optical path as Krossá.
        // Estimate the local thalweg direction from signed lateral distance.
        float mainBed=1.-smoothstep(.015,.564,abs(cut)+.47*bar.y);
        float sideBed=1.-smoothstep(.012,.154,abs(cut-.73+2.6*bar.y+.26*strand.y));
        float bedM=max(.015,2.84*mainBed*(1.-.92*part)+.86*sideBed+.24*strand.g+.137*fine);
        float px=1000.*max(length(dx.xz),length(dz.xz));
        vec2 across=vec2(offsetAt(x+vec2(.013,0.))-offsetAt(x-vec2(.013,0.)),
                         offsetAt(x+vec2(0.,.013))-offsetAt(x-vec2(0.,.013)));
        vec2 flow=normalize(vec2(-across.y,across.x)+vec2(-.0001,.00003));
        vec2 run=vec2(-1000.*x.x+280.*x.y,47.*cut);
        run-=vec2(t*(.47+.68*mainBed),0.);
        float swift=smoothstep(.1,.79,abs(cut)+.67*part+.21*bar.x);
        vec2 shear=N(vec3(run*vec2(.00073,.0022)+.048*strand,.036));
        vec2 eddy=N(vec3(run*vec2(.004,.015)+.066*shear,.024*t));
        vec2 moving=1000.*x-flow*t*1.11+1.6*shear;
        vec2 curl=textureLod(noise,vec3(moving*.029,.061*t),clamp(log2(max(.001,px*1.85)),0.,6.)).rg-.5;
        vec2 slopes=.025*shear+.062*eddy+(.117+.15*swift)*curl;
        vec3 nWater=normalize(vec3(slopes.x,1.,slopes.y));
        vec3 V=eye/d;
        vec3 ray=refract(-V,nWater,WATER_OPTICS_IOR_RATIO);
        float rayM=bedM/max(.5,-ray.y);
        vec2 hit=1000.*x+ray.xz*rayM;
        vec3 bedRock=textureGrad(gravelMap,.134*hit+.17*chips,dx.xz*134.,dz.xz*134.).rgb;
        vec3 ash=mix(vec3(.096,.107,.118),vec3(.43,.374,.305),sat(.45+bar.y+.63*chips.x));
        ash*=clamp(1.+scanBlend*1.54*(lum(bedRock)-.354),.43,1.72);
        float sunM=bedM*inversesqrt(.438+.562*L.y*L.y);
        vec3 trans=waterTransmittance(.79*(rayM+sunM),.68+.12*shear.x);
        vec3 flour=mix(vec3(.134,.304,.33),vec3(.32,.53,.544),sat(.35+.83*shear.y+.48*eddy.x+.28*swift+.24*bar.y));
        vec3 water=mix(flour*flour,ash*ash*(1.+sun*.33*waterCaustic(hit,t,bedM,px)),trans);
        vec3 R=reflect(-V,nWater);
        vec3 reflected=worldReflection(normalize(vec3(R.x,max(.008,R.y),R.z)));
        float fres=waterOpticalFresnel(sat(dot(nWater,V)));
        water=mix(water,reflected*reflected,fres*(.25+.67*ao));
        float glint=waterOpticalGGX(nWater,V,L,.23+.112*swift);
        water=sqrt(max(water+sun*glint*.24,vec3(0.)));
        float streak=1.-smoothstep(.012,.11,abs(shear.y+.63*eddy.x+.25*curl.x));
        float rapid=smoothstep(.17,.53,eddy.y+.49*curl.y+.32*shear.x);
        water=mix(water,vec3(.804,.867,.893),(.35*streak+.54*rapid)*(.061+.94*swift));
        float mouth=1.-smoothstep(.0007,.0051,alt);
        stream=mix(stream,1.,mouth*smoothstep(.12,.68,r.r));
        outflow=stream*apron*mouth;
        color=mix(color,mix(gravel,water,stream)*(.68+.34*sun),apron);
      }
      vec2 grove=(x-vec2(41.1,12.55))*1000.;
      if(dot(grove,grove)<115600.){
        vec2 canopyUV=grove*(.75/512.)+.5;
        vec2 direction=L.xz*.0132/max(.41,L.y);
        float scatter=texture2D(thicket,canopyUV).r;
        float shadow=texture2D(thicket,canopyUV+direction).r;
        float coverage=(1.-smoothstep(285.,339.,length(grove)))*(1.-smoothstep(2.3,4.3,d));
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
    }`,me=c0(s,Q,E,t),{seaVertex:Z,seaShader:q}=me,J=u0(s,u,E,_),K=d0(s,u,E,_),ue=new s.ShaderMaterial({uniforms:E,vertexShader:Y,fragmentShader:j}),de=new s.ShaderMaterial({uniforms:E,vertexShader:Z,fragmentShader:q}),re=2.4,Me=[],G=new Map,$=new Map,xe=[96,48,24,12,6,192],we=xe.map(B=>{let ie=new s.PlaneGeometry(re,re,B,B);return ie.rotateX(-Math.PI/2),ie.boundingSphere=new s.Sphere(new s.Vector3(0,2,0),3.45),ie});function Ue(B){let ie=B.level,ae=xe[ie],ce=B.address,be=te=>Math.max(1,ae/xe[G.get(ce+te)?.level??ie]),_e=be(-1),A=be(1),M=be(-64),U=be(64);if(_e+A+M+U===4)return we[ie];let X=(((ae*32+_e)*32+A)*32+M)*32+U;if($.has(X))return $.get(X);let se=we[ie],W=new s.BufferGeometry;W.setAttribute("position",se.attributes.position),W.boundingSphere=se.boundingSphere;let fe=se.index.clone();for(let te=0;te<fe.count;te++){let De=fe.array[te],Ae=Math.floor(De/(ae+1)),ve=De-Ae*(ae+1);Ae?Ae===ae?fe.array[te]=Ae*(ae+1)+Math.round(ve/U)*U:ve?ve===ae&&(fe.array[te]=Math.round(Ae/A)*A*(ae+1)+ae):fe.array[te]=Math.round(Ae/_e)*_e*(ae+1):fe.array[te]=Math.round(ve/M)*M}return W.setIndex(fe),$.set(X,W),W}for(let B=-7;B<25;B++)for(let ie=-7;ie<47;ie++){let ae=(ie+.5)*re-12,ce=(B+.5)*re-12;if(B>11&&ie>=0&&ie<40){let _e=-1;for(let A=48*B;A<=48*(B+1)&&_e<=0;A++)for(let M=48*ie;M<=48*(ie+1);M++)_e=Math.max(_e,n[A*c+M]);if(_e<=0)continue}let be=new s.Mesh(we[4],ue);be.position.set(ae,0,ce),be.updateMatrix(),be.matrixAutoUpdate=!1,be.address=ie+64*B,G.set(be.address,be),Me.push(be),u.add(be)}let $e=new s.PlaneGeometry(2,2,232,232);$e.rotateX(-Math.PI*.5);let Xe=new s.Mesh($e,de);Xe.frustumCulled=!1,Xe.renderOrder=1,u.add(Xe);let N=null,ge,le;function pe(){let B=new Map,ie=new s.Object3D,ae=97311,ce=()=>(ae=Math.imul(ae,1664525)+1013904223>>>0)/4294967296;for(let be=480;be<861;be++)for(let _e=340;_e<1010;_e++){let A=be*c+_e,M=n[A];for(let U=0;U<2;U++){let X=n[A+(U?c:1)];if(X>0==M>0||M===X)continue;let se=M/(M-X),W=(_e+(U?0:se))*.05-12,fe=(be+(U?se:0))*.05-12;if(ce()<.51+.17*Math.sin(W*8+fe*4)||Math.hypot(W-17.41,fe-20.934)<.085)continue;let te=Math.floor(W/re)+64*Math.floor(fe/re);B.has(te)||B.set(te,[]);let De=B.get(te),Ae=.0022+.013*ce()**2,ve=3+Math.floor(ce()*5);for(let Re=0;Re<ve;Re++){let Ve=Re?Ae*(.13+.54*ce()**2):Ae,ke=Re?(ce()-.5)*.043:0,Ne=Re?(ce()-.5)*.041:0;ie.position.set(W+ke,-Ve*(.18+.27*ce()),fe+Ne),ie.scale.set(Ve*(.84+.72*ce()),Ve*(.76+.68*ce()),Ve*(.67+.32*ce())),ie.rotation.set(.41*(ce()-.5),ce()*6.28,.73*(ce()-.5)),ie.updateMatrix(),De.push(ie.matrix.clone())}}}ge=new s.IcosahedronGeometry(1,1),le=new s.ShaderMaterial({uniforms:E,vertexShader:Q+`
      void main(){
        vec3 a=position;
        float phase=instanceMatrix[3].x*137.+instanceMatrix[3].z*173.;
        a*=.96+.139*sin(dot(a,vec3(4.7,2.1,5.2))+phase);
        a.y=min(a.y,.68+.16*a.x-.18*a.z+.12*sin(phase));
        p=(instanceMatrix*vec4(a,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:Q+`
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
      }`}),N=[];for(let be of B.values()){let _e=new s.InstancedMesh(ge,le,be.length);be.forEach((A,M)=>_e.setMatrixAt(M,A)),_e.computeBoundingSphere(),u.add(_e),N.push(_e)}}return{coast:E,surface:_,update(B,ie,ae=0,ce=9,be){E.t.value=B,E.dusk.value=ae;let _e=ie.position,A=_e.y-_(_e.x,_e.z);if(J.update(_e,A),K.update(_e),!w&&(_e.z>6.8&&_e.y<2.2||A<.29)&&H(),E.scanBlend.value=p((performance.now()-L)*.0011),!N&&_e.y<.76&&_e.z>10&&Math.hypot(_e.x-24,_e.z-35.5)>1.78&&pe(),N)for(let M of N)M.visible=M.boundingSphere.distanceToPoint(_e)<4.2;for(let M of Me){let U=Math.max(0,Math.abs(_e.x-M.position.x)-re*.5),X=Math.max(0,Math.abs(_e.z-M.position.z)-re*.5),se=Math.sqrt(U*U+X*X);M.visible=se<87;let W=Math.abs(M.position.z)<11.4?17.1:6.4;M.level=se<1.14&&(_e.y<1.8||A<.32)?5:se<3.8?0:se<2*W?1:se<4*W?2:se<8*W?3:4}for(let M of Me)M.visible&&(M.geometry=Ue(M));me.prepare(be,e,Xe,ie,B,ce)},dispose(){F=!0;for(let B of C)B.dispose();if(N){for(let B of N)B.dispose();ge.dispose(),le.dispose()}me.dispose(),J.dispose(),K.dispose(),e.remove(u);for(let B of[...$.values(),...we,$e,ue,de,y,x,T])B.dispose()}}}function p0(s,e,t,n,i){let r=new s.Vector3(17.41,.00425,20.934),a=r.clone().add(new s.Vector3(0,.0042,0)),o=null,l=null,c=!1,h=!1;async function u(){return l||(c=!1,l=Promise.all([import(n.files.refuge),n.get("surfaces")]).then(([f,m])=>f.default(s)(e,t,r,m,i,n.files.originals)).then(f=>{o=f}).catch(f=>{throw l=null,c=!0,f})),l}function p(f,m,v,g){let d=m.position.distanceTo(a);d<1.8&&!l&&!c&&u().catch(y=>console.warn("01B",y)),h=o&&d<1.55,i.reflection.value=0,h&&o.prepare(m,f,v,g)}return{center:a,prepare:u,update:p,get active(){return h},draw(f,m,v,g){h&&o(f,m,v,g)}}}var m0=`uniform sampler2D reliefLight, history;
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
`;function g0(s,e,t,n,i,r){let a=new s.WebGLRenderTarget(4,4,{depthTexture:new s.DepthTexture(4,4,s.UnsignedIntType)}),o={...r.uniforms},l=new s.WebGLRenderTarget(4,4,{depthBuffer:!1}),c=l.clone(),h=-5,u=0,p=new s.PlaneGeometry(2,2),f=new s.OrthographicCamera(-1,1,1,-1,0,1),m={eye:n.position,tm:0,orient:n.matrixWorld,lens:new s.Vector2,nearFar:new s.Vector2,sun:r.sun,volume:i,picture:a.texture,depthTex:a.depthTexture,mist:l.texture,oldView:new s.Matrix4,pixel:new s.Vector2,history:c.texture,phase:0,delta:0,level:1,dusk:0,noon:0};for(let T in m)o[T]={value:m[T]};let v=T=>new s.Mesh(p,new s.ShaderMaterial({depthTest:!1,depthWrite:!1,uniforms:o,vertexShader:"varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
   return nearFar.x*nearFar.y/(nearFar.y-depth*(nearFar.y-nearFar.x))*length(vec3((uv0*2.-1.)*lens,-1.));
 }
 `+T})),g=v(m0),d=v(`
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
 }`),y=new s.Vector2,x=new s.Vector3,_=new s.Quaternion,b=-24;return function(E,C,S,w){let L=(S-6)*Math.PI/12;o.noon.value=Math.max(0,Math.sin(L))**2,e.getDrawingBufferSize(y);let F=y.x,H=y.y,Q=w?.active&&n.position.distanceTo(w.center)<.18?Math.min(4,e.capabilities.maxSamples):0;if(Q!==a.samples&&(a.dispose(),a.samples=Q),F!==a.width||H!==a.height){a.setSize(F,H);let ue=Math.min(.87,Math.sqrt(74e4/(F*H)));l.setSize(Math.ceil(F*ue),Math.ceil(H*ue)),c.setSize(l.width,l.height),o.pixel.value.set(1/l.width,1/l.height),h=-5}let Y=E-h;h=E,n.updateProjectionMatrix(),n.updateMatrixWorld();let j=Math.tan(n.fov*Math.PI/360);o.lens.value.set(n.aspect*j,j),o.nearFar.value.set(n.near,n.far);let me=x.distanceToSquared(n.position)>.08||Math.abs(_.dot(n.quaternion))<.99||Math.abs(S-b)>.12;x.copy(n.position),_.copy(n.quaternion),b=S,o.dusk.value=C,o.tm.value=E,o.delta.value=me?0:Y,o.phase.value=++u*.618033989%1,o.history.value=c.texture,o.level.value=F<960?1.7:1.22,e.setRenderTarget(a),e.setClearColor(0,0),e.render(t,n),w?.draw(n,E,C,S),e.setRenderTarget(l);let Z=n.matrixWorld.elements,q=n.aspect*j,J=-Z[9]+Math.abs(Z[1])*q+Math.abs(Z[5])*j,K=-Z[10]-Math.abs(Z[2])*q-Math.abs(Z[6])*j;n.position.y<1.383&&J<=0||n.position.z>=28&&K>=0?e.clear():e.render(g,f),o.mist.value=l.texture,o.oldView.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),e.setRenderTarget(null),e.render(d,f),[l,c]=[c,l]}}var Si=(s,e,t)=>Math.min(t,Math.max(e,s));function v0(s,e,t){let n=(...q)=>new s.Vector3(...q),i=new s.Scene,r=new s.PerspectiveCamera(52,1,.003,135),a=(q,J)=>{let K=Si((q+12)*20,0,1919.999),ue=Si((J+12)*20,0,1199.999),de=K|0,re=ue|0,Me=de+re*1921,G=K-de,$=ue-re,xe=t.heights;return .001*((xe[Me]*(1-G)+xe[Me+1]*G)*(1-$)+(xe[Me+1921]*(1-G)+xe[Me+1922]*G)*$)},o=f0(s,i,{...t,river:Ei.river}),l=p0(s,e,i,t,o.coast),c=l.center,h=g0(s,e,i,r,t.noise,t.atmosphere),u=[[-5.9,4.63,.1],[2.3,4.02,-.16],[9,4.55,.85],[15,3.94,-.63],[22.5,4.92,.2],[27.9,4.29,-.53],[34,4.64,.35],[40.95,4.1,-.63],[47.2,4.85,.15],[54.3,4.05,-.84],[59,4.58,.2],[61.6,3.72,2.4],[61.7,2.72,4.83],[60.81,1.87,7.8],[60.1,1.39,9.73],[58.9,1.05,11.23],[56,.763,13.57],[53.5,.56,13.8],[51.9,.44,13.93],[50,.345,13.72],[48.6,.32,14.15],[46.9,.356,14.23],[44.6,.411,13.18],[43,.54,12.66],[41.1,.523,12.9],[39.5,.392,14.22],[37.7,.331,14.89],[35,.251,17],...Ei.fjord.slice(1).map(([q,J],K)=>[q,[.19,.132,.152,.115,.124,.134,.128,.087,.047,.03,.022,.012][K],J])],p=s0(s,i,r0,t.atmosphere);function f(q){let K=new s.CatmullRomCurve3(q.map(ue=>n(...ue)),!1,"catmullrom",.39).getPoints(40*(q.length-1));for(let ue=0;ue<K.length;ue++){let de=K[ue],re=a(de.x,de.z);for(let Me of[-.075,.075])re=Math.max(re,a(de.x+Me,de.z),a(de.x,de.z+Me));de.y=Math.max(de.y,re+(re>0?.076:.009))}for(let ue of[1,-1])for(let de=ue>0?1:K.length-2;de>=0&&de<K.length;de+=ue){let re=K[de],Me=K[de-ue];re.y=Math.max(re.y,Me.y-.42*Math.hypot(re.x-Me.x,re.z-Me.z))}for(let ue=0;ue<14;ue++)for(let de=1;de<K.length-1;de++)K[de].y=Math.max(K[de].y,.25*K[de-1].y+.5*K[de].y+.25*K[de+1].y);return ue=>{let de=Si(ue*40,0,K.length-1.00001);return K[de|0].clone().lerp(K[(de|0)+1],de%1)}}let m={flight:f(u)},v=u.length-1,g=.118,d=new s.CatmullRomCurve3([n(-10.7,4.087,12.18),n(-10.1,4.068,11.59),n(-8.9,4.06,10.34),n(-7.17,4.09,8.53),n(-5.22,4.14,6.21),n(-3.59,4.43,3.64),n(-2.13,4.81,1.26),n(-.22,4.67,.02),n(2.3,4.02,-.16),n(5.07,4.03,.03)],!1,"catmullrom",.46),y=q=>g+(q-1)*(1-g)/(v-1),x="flight",_=!1,b="",T=!1,E=(q,J,K)=>c.clone().add(n(.001*q,.001*(J-4.2),.001*K)),C=[];for(let q=0;q<=64;q++){let J=q/64,K=J*J*(3-2*J),ue=Math.PI*(.5+1.5*J);C.push([16.263-2.65+2.65*Math.sin(ue)+.825*(1-K)+1.439*K,1.66+5.579*J,7.778+3.889*K-2.65*Math.cos(ue)])}let S=new s.CatmullRomCurve3([[20.48,1.65,7.9],[18.55,1.65,7.78],...C,[15.86,7.24,10.12],[15.7,7.24,8.04],[14.76,7.24,6.41],[11.7,7.24,5.65],[6.69,7.24,5.5],[2.87,7.24,5.52],[.9,7.24,5],[.04,7.24,3.74],[0,7.24,2.45],[0,7.24,.42],[-.18,7.24,-.85]].map(q=>E(...q)));S.arcLengthDivisions=960;let w=new s.CatmullRomCurve3([[.11,2.32,22],[.08,2.09,17],[0,1.84,11],[0,1.82,8],[0,2.12,6.4],[0,2.38,2.14]].map(q=>E(...q))),L=(q,J)=>Math.max(q,Math.min(116,Math.atan(Math.tan(J*Math.PI/360)/r.aspect)*360/Math.PI));function F(q){let J=q*(2-q);if(T){let K=q<.85?q*.98:.833+.147*((q-.85)/.15-.5*((q-.85)/.15)**2);r.position.copy(S.getPointAt(K));let ue=S.getPointAt(Math.min(1,K+.068));ue.y=r.position.y+(ue.y-r.position.y)*.42-36e-5;let de=s.MathUtils.smoothstep(K,.79,.913);ue.lerp(E(.58,6.82,-4.64),de),r.lookAt(ue),r.fov=L(69,87),b=K<.49?"01B · 西南旋梯":K<.79?"01B · 二层露台":"01B · 海景会客厅"}else if(_){let K=q+q*q-q*q*q;r.position.copy(w.getPointAt(K)),r.lookAt(E(0,2.4+.72*K,-7.28)),r.fov=L(60-14*K,60+14*K),b="01B · 讲席"}else{let K=1.707-1.16*q;r.position.copy(E((56-15*q)*Math.sin(K),10.6-6.23*J,(56-15*q)*Math.cos(K))),r.lookAt(E(0,3.95,3+4*J)),r.fov=L(45+5*q,76),b="数学庇护所 · 报告厅"}}function H(q){return x=q,_=T=!1,0}function Q(q,J){let K=Si((10.5-q)/2,0,1),ue=K*K*(3-2*K),de=Si(Math.floor(q),0,10),re=.5-.5*Math.cos((q-de)*Math.PI),Me=Ei.summits[de][1]*(1-re)+Ei.summits[de+1][1]*re;return J.z+=(Me*.49-J.z)*ue,J.y+=(3.1-J.y)*ue,J}function Y(q,J){if(r.aspect=J,r.fov=r.aspect<1?67:52,x==="blue"){let re=-1.08+q*2.38,G=.49*(1-q*q*(3-2*q))+.026;r.position.set(24+Math.sin(re)*G,.54-.29*Math.sin(q*Math.PI)+.028*q,35.5+Math.cos(re)*G),r.lookAt(24,0,35.5),b="蓝洞 · 外海";return}if(x==="hall"){F(q);return}if(/^p\d/.test(x)){let re=+x.slice(1),[Me,G,$]=Ei.summits[re],xe=q*1.34-1.1;r.position.set(Me+5.25*Math.sin(xe),$*.001+.6-.69*q,G+Math.sign(-G)*5.25*Math.cos(xe)),r.lookAt(Me,$*.001-.74,G),b=window.RINGS[re].name;return}let K=m.flight;r.fov=r.aspect<1?67:47+5*Si(q/g,0,1);let ue=Math.max(0,1+(q-g)*(v-1)/(1-g));if(q<g){let re=q/g;r.position.copy(d.getPoint(re*8/9));let Me=Si((re-.595)/.405,0,1),G=Me*Me*(3-2*Me),$=n(0,3.753-.42*re,2.36),xe=Q(ue,m.flight(ue+1.12));r.lookAt($.lerp(xe,G)),r.rotateZ(G*.029*Math.sin(ue*1.65)),b="十二峰 · "+window.RINGS[re<.96?0:1].name;return}r.position.copy(K(ue));let de=K(ue+1.12);Q(ue,de),r.lookAt(de),r.rotateZ(.029*Math.sin(ue*1.65)),b="十二峰"}function j(q,J,K){return x=K,Y(J,q.aspect),q.position.copy(r.position),q.quaternion.copy(r.quaternion),q.fov=r.fov,b}function me(q){return Math.max(o.surface(q.x,q.z),p.floor(q),0)}function Z(q,J,K){r.position.copy(J.position),r.quaternion.copy(J.quaternion),r.aspect=J.aspect,r.fov=J.fov;let ue=r.position.distanceTo(c)<.35;r.near=ue?9e-5:Si((r.position.y-me(r.position))*.032,9e-5,.004),r.far=ue?46:135,t.atmosphere.place(r.position),p.update(q,r,e);let de=K.hour,re=Si((.12-Math.sin((de-6)*Math.PI/12))/.36,0,1);o.update(q,r,re,de,e),l.update(q,r,re,de),h(q,re,de,l)}return{prepareHall:l.prepare,draw:Z,select:H,cam:r,ground:a,surface:me,survey:j,center:c,ascent:p.sample,overflight:q=>y(9.55)*q,get inside(){return _},get upper(){return T},toggle(q=!1){q?(T=!T,_=!1):(_=!_,T=!1)}}}function Jh(s,e,t){let n=new s.Mesh(new s.SphereGeometry(t,36,20),new s.ShaderMaterial({uniforms:e.uniforms,side:s.BackSide,depthWrite:!1,vertexShader:`varying vec3 rd;
      void main(){rd=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:e.glsl+`
      varying vec3 rd;
      void main(){gl_FragColor=vec4(worldSky(normalize(rd)),1.);}`}));return n.renderOrder=5,n}function pf(s){let e=performance.now()+5;async function t(){performance.now()<e||(globalThis.scheduler?.yield?await globalThis.scheduler.yield():await new Promise(r=>setTimeout(r,0)),e=performance.now()+5)}async function n(r){let a=r.attributes.position.array,o=r.index.array,l=new Float32Array(a.length);for(let u=0;u<o.length;u+=3){(u&32767)===0&&await t();let p=o[u]*3,f=o[u+1]*3,m=o[u+2]*3,v=a[f]-a[p],g=a[f+1]-a[p+1],d=a[f+2]-a[p+2],y=a[m]-a[p],x=a[m+1]-a[p+1],_=a[m+2]-a[p+2],b=g*_-d*x,T=d*y-v*_,E=v*x-g*y;l[p]+=b,l[p+1]+=T,l[p+2]+=E,l[f]+=b,l[f+1]+=T,l[f+2]+=E,l[m]+=b,l[m+1]+=T,l[m+2]+=E}let c=new s.Box3,h=new s.Vector3;for(let u=0;u<l.length;u+=3){(u&32767)===0&&await t();let p=l[u],f=l[u+1],m=l[u+2],v=1/(Math.sqrt(p*p+f*f+m*m)||1);l[u]=p*v,l[u+1]=f*v,l[u+2]=m*v,c.expandByPoint(h.fromArray(a,u))}r.setAttribute("normal",new s.BufferAttribute(l,3)),r.boundingSphere=c.getBoundingSphere(new s.Sphere)}async function i(r,a,o,l){await t();let c=r.compileAsync?.(a,o);for(let h of l)await t(),r.initTexture?.(h);await c}return{pause:t,normals:n,prepare:i}}async function x0(s,e,t){let{pause:n,normals:i,prepare:r}=pf(s),a=matchMedia("(pointer:coarse)").matches,o=new s.Scene,l=new s.PerspectiveCamera(53,2,.018,110),c=new s.Vector2,h=(...P)=>new s.Vector3(...P),u=Math.PI,p=2*u,f=Math.sin,m=Math.cos,v=421633,g=()=>(v=Math.imul(1664525,v)+1013904223>>>0)/4294967296,d=(P,O)=>P+(O-P)*g(),y=P=>P*P,x=P=>Math.min(1,Math.max(0,P)),_=(P,O,ne)=>P+ne*(O-P),b=P=>y(x(P))*(3-2*x(P)),T=P=>-2.42+.42*f(P*.73+1.2)+.34*m(P*.23),E=(P,O)=>{let ne=Math.max(0,Math.abs(P)-1.1),oe=Math.max(0,ne-8),Te=Math.min(8,ne)+oe/(1+.055*oe);return .07*f(O*.94+P)+.036*m(O*2.78-P*1.56)+.019*f(P*4.4+O*3.68)+Te*(.27+.09*m(O*.52))+.038*m(9*P+6*O)*f(2.2*O)+b(oe/12)*(.54*f(P*.41+O*.31)+.72*m(O*.22-P*.18)+.28*f(P*.78+O*.5))-(.78+.2*f(-O*.543))*Math.exp(-y((P-T(O))/.81))},C=[],S=[],w=[];function L(P,O){let ne=Math.max(-.13,E(P,O));if(Math.abs(P-T(O))<1.9)for(let oe of S){let Te=P-oe.x,ye=O-oe.z;if(Math.abs(Te)>.4||Math.abs(ye)>.49)continue;let ze=1-(Te*Te+.6*ye*ye)*oe.k;ze>0&&(ne=Math.max(ne,oe.y+oe.h*Math.sqrt(ze)))}return ne}function F(P){for(let O of C){let ne=P.y-O.y;if(ne<0||ne>O.h+.04||Math.abs(P.x-O.x)>2.35||Math.abs(P.z-O.z)>1.7)continue;let oe=ne/O.h,Te=P.x-O.x-O.lean*oe*oe-.16*f(oe*5)*oe,ye=P.z-O.z-.32*m(O.z+oe*8)*oe,ze=O.r*(1.25-.77*oe+.82*Math.max(0,1-ne/.6))+.15,Ie=Te*Te+ye*ye;if(Ie>=ze*ze)continue;let je=ze/Math.max(1e-7,Math.sqrt(Ie))-1;P.x+=Ie>1e-14?Te*je:ze,P.z+=ye*je}}let H=(P,O,ne=0)=>h(P,E(P,O)+ne,O),Q=h(0,1,0),Y=["stem","bud","branch","bark","grove","seed"].map(P=>({id:P,x:0,y:0,visible:!1})),j=[],me=[[0,.202],[.014,.221],[.242,.424],[.435,.598],[.626,.824],[.838,1.02]],Z={...t.uniforms,tm:{value:0},px:{value:750},sprout:{value:1},rise:{value:1},baseY:{value:new s.Vector2(E(.51,1.16),E(.43,-15.35))}};Z.solar={value:t.sun},Z.lunar={value:t.moon},Z.day={value:1},Z.gold={value:0},Z.flight={value:0};let q=Jh(s,t,85);o.add(q);let J=[[202,1160],[a?143:201,a?508:653],[a?390:551,a?1080:1570],[41,145],[35,197],[1,4],[a?330:540,a?869:1438],[45,205],[3,12]].map(([P,O],ne)=>({count:0,indices:0,pos:new Float32Array(3e3*P),rgb:new Float32Array(3e3*P),uv:new Float32Array(2e3*P),ix:new Uint32Array(1e3*O),grow:ne===3||ne===5?new Float32Array(1e3*P):null}));function K(P){let O=new P.constructor(Math.ceil(P.length*1.5));return O.set(P),O}let ue=0,de=(P,O=1)=>[(P>>16)*O/255,(P>>8&255)*O/255,(P&255)*O/255],re=(P,O)=>[P[0]*O,P[1]*O,P[2]*O];function Me(P,O,ne,oe=0,Te=0){let ye=P.count++,ze=3*ye;return ze+2>=P.pos.length&&(P.pos=K(P.pos),P.rgb=K(P.rgb),P.uv=K(P.uv),P.grow&&(P.grow=K(P.grow))),P.pos[ze]=O.x,P.pos[ze+1]=O.y,P.pos[ze+2]=O.z,P.rgb[ze]=ne[0],P.rgb[ze+1]=ne[1],P.rgb[ze+2]=ne[2],P.uv[ye*2]=oe,P.uv[ye*2+1]=Te,P.grow&&(P.grow[ye]=ue),ye}function G(P,O,ne,oe,Te){let ye=P.indices;P.indices+=6,P.indices>P.ix.length&&(P.ix=K(P.ix));let ze=P.ix;ze[ye]=O,ze[ye+1]=ne,ze[ye+2]=oe,ze[ye+3]=O,ze[ye+4]=oe,ze[ye+5]=Te}function $(P,O,ne=8544834,oe=12,Te=1){let ye=J[Te],ze=de(ne),Ie=d(0,15),je=h(),Je=h(1,0,0),Ze=h(),qe=0,ot;for(let lt=0;lt<P.length;lt++){let ct=P[lt],ft=je.copy(P[Math.min(lt+1,P.length-1)]).sub(P[Math.max(0,lt-1)]).normalize();Math.abs(Je.dot(ft))>.96&&(Je=h(0,0,1)),Ze.crossVectors(ft,Je).normalize(),Je.crossVectors(Ze,ft).normalize(),lt&&(qe+=ct.distanceTo(P[lt-1]));let Tt=ye.count;for(let mt=0;mt<=oe;mt++){let St=mt*p/oe,Ft=O[lt]*(1+(Te===1?.086:.015)*(f(5*St+Ie+qe*.36)+.65*m(9*St-.44*qe+Ie)+.4*m(16*St))),tn=ct.clone().addScaledVector(Je,Ft*m(St)).addScaledVector(Ze,Ft*f(St));Me(ye,tn,re(ze,Te===1?.76+.13*f(St*9+qe*.28)+.14*m(St*3):1),St*O[0]+Ie,qe),lt&&mt&&G(ye,ot+mt-1,ot+mt,Tt+mt,Tt+mt-1)}ot=Tt}}function xe(P,O,ne,oe,Te,ye=8,ze=J[3],Ie=0){let je=ze.count,Je=de(Te),Ze=Math.max(4,Math.floor(ye*.7));for(let qe=0;qe<=Ze;qe++)for(let ot=0;ot<=ye;ot++){let lt=p*ot/ye,ct=u*(qe/Ze-.5),ft=m(ct),Tt=O*m(lt)*ft,mt=oe*f(lt)*ft;if(ze===J[7]){let tn=1+(m(4*lt+P.z)*.124+f(3*lt+2*ct+P.x)*.084+m(7*lt-4*ct+P.x)*.048)*ft,zs=h(P.x+Tt*tn+O*.18*f(ct)*m(P.z),P.y+ne*(f(ct)*(.9+ft*.24)+.087*f(3*lt)*ft*ft)+Tt*.13*m(P.x*8),P.z+mt*tn),R=Me(ze,zs,re(Je,.6+.42*f(ct)),ot/ye,qe/Ze);qe&&ot&&G(ze,R-ye-2,R-1,R,R-ye-1);continue}let St=Me(ze,h(P.x+Tt+Ie*f(ct),P.y+ne*f(ct),P.z+mt),re(Je,.72+.28*f(ct)),ot/ye,qe/Ze);qe&&ot&&G(ze,St-ye-2,St-1,St,St-ye-1)}}function we(P,O,ne,oe,Te,ye,ze,Ie=4,je=2){let Je=J[je],Ze=de(ze),qe=m(O),ot=f(O),lt=d(-.18,.18);if(je===2&&oe>.006&&Ie===2&&Math.abs(P.x)<2.4&&Math.abs(Te)<.06&&(Ie=a?3:5),!(je===2&&Ie===2&&Math.abs(P.x)>(a?1.7:3.4)&&lt<(a?.047:-.027)))for(let ct=0;ct<=Ie;ct++){let ft=ct/Ie,Tt=f(u*ft),mt=oe*(je===6?1:Math.pow(Math.max(0,Tt),.68)),St=P.y+Te*ft+ye*Tt;for(let Ft=-1;Ft<=1;Ft++){let tn=Me(Je,h(P.x+qe*ne*ft-Ft*ot*mt,St+Math.abs(Ft)*mt*.26+Ft*lt*mt,P.z+ot*ne*ft+Ft*qe*mt),re(Ze,(.48+.56*ft)*(Ft===0?1.14:1)),Ft,ft);ct&&Ft!==-1&&G(Je,tn-4,tn-3,tn,tn-1)}}}let[Ue,$e,Xe,N,ge,le,,pe]=J,B=64,ie=201+B*2,ae=P=>P<0?-.017*y(P):0;for(let P=-B;P<=400+B;P++)for(let O=-B;O<=200+B;O++){O===-B&&(P&7)===0&&await n();let ne=(O-100)*.124+ae(O)-ae(200-O),oe=7-P*.13-ae(P)+ae(400-P),Te=O>=0&&O<=200&&P>=0&&P<=400?g():.5+.5*f(O*3+P*.8),ye=Me(Ue,H(ne,oe),de(7108928,.66+.15*f(ne+oe)+.19*Te),ne,oe);P>-B&&O>-B&&G(Ue,ye-ie-1,ye-ie,ye,ye-1)}for(let P=-688;P<=1112;P++)for(let O=0;O<=18;O++){!O&&(P&127)===0&&await n();let ne=6-P*.071,oe=T(ne)+1.52*(O/9-1),Te=Me(ge,h(oe,-.145,ne),de(4884099),oe,ne);P>-688&&O&&G(ge,Te-20,Te-19,Te,Te-1)}let ce=320,be=640,_e=new Uint8Array(ce*be*4);for(let P=0;P<be;P++)for(let O=0;O<ce;O++){!O&&(P&15)===0&&await n();let ne=(O+.5)/16-10,oe=(P+.5)/16-32,Te=(P*ce+O)*4;_e[Te]=Math.round(255*x((E(ne,oe)+1.15)/3.6))}function A(P,O,ne,oe,Te){let ye=(P.x+10)*16-.5,ze=(P.z+32)*16-.5,Ie=O*16,je=ne*16;for(let Je=Math.max(0,Math.floor(ze-je));Je<=Math.min(be-1,ze+je);Je++)for(let Ze=Math.max(0,Math.floor(ye-Ie));Ze<=Math.min(ce-1,ye+Ie);Ze++){let qe=(Ze+Je*ce)*4+oe;_e[qe]=Math.max(_e[qe],Math.round(Te*255*y(x(1-y((Ze-ye)/Ie)-y((Je-ze)/je)))))}}function M(P,O,ne,oe,Te=0){let ye=H(P,O);A(ye,3.75*ne,3.75*ne,1,1),A(ye,1.33*ne,1.33*ne,3,1);let ze=H(P,O,-.22),Ie=Math.abs(P)<5&&O>-22,je=d(-1,1),Je=qe=>ze.clone().add(h(je*qe*qe+.16*f(qe*5)*qe,oe*qe,.32*m(O+qe*8)*qe));C.push({x:P,z:O,y:ze.y,r:ne,h:oe,lean:je}),w.push({tip:Je(1),r:ne});let Ze=[0,.032,.083,.19,.33,.58,.81,1];if($(Ze.map(Je),Ze.map(qe=>ne*(qe===0?2.4:qe<.05?1.4:1.09-.68*qe)),Te?9464653:7560009,Te?36:Ie?18:9),Ie)for(let qe=0;qe<(Te?11:5);qe++){let ot=qe*2.4,lt=d(2,4)*ne,ct=(ft,Tt)=>H(P+m(ot+ft*.21)*lt*ft,O+f(ot+ft*.21)*lt*ft,Tt);$([ze.clone().add(h(0,ne*2.5,0)),ct(.24,ne*.56),ct(.52,ne*.17),ct(.87,0),ct(1.16,-.06)],[ne*.55,ne*.6,ne*.38,ne*.21,.02],7558718,8)}for(let qe=0;qe<(Te?7:Ie?5:3);qe++){let ot=qe*2.4+O,lt=d(.44,.89),ct=Je(lt),ft=d(1.35,3.4),Tt=mt=>ct.clone().add(h(ft*mt*m(ot+.2*mt),ft*(mt*.45+mt*mt*.33),ft*mt*f(ot+.2*mt)));$([ct,Tt(.27),Tt(.61),Tt(1)],[ne*.52,ne*.27,ne*.118,.019],6901821,6);for(let mt=0;mt<(Ie?22:8);mt++){let St=Tt(d(.42,1.28));St.y+=d(-.43,.6),St.x+=d(-.56,.56),we(St,d(0,p),d(.72,1.78),d(.38,.72),d(-.61,.76),d(.08,.29),g()>.6?11781461:7508539,2,6)}}}for(let P=0;P<260;P++){(P&15)===0&&await n();let O=d(-16,16),ne=d(-43,8);Math.abs(O)<3.22&&ne>-19||Math.abs(O-T(ne))<1.4||M(O,ne,d(.14,.55),d(7,19))}let U=H(-1.03,-4.15,2.3);M(-1.03,-4.15,.287,12,1),$([U.clone().add(h(.04,-.54,0)),U.clone().add(h(-.093,-.18,0)),U.clone().add(h(-.24,.06,0)),U.clone().add(h(-.64,.52,-.17)),h(-2.3,4.1,-4.5),h(-2.66,6.6,-4.28)],[.12,.237,.198,.18,.162,.071],8873548,24),j[2]=U.clone().add(h(-.21,.15,.21)),M(1.18,-6.86,.52,12.7,2),j[3]=H(.93,-6.47,1.16);for(let P=0;P<11;P++)M(1.3+g()*3.4,-16-g()*4,.079+g()*.13,4.2+4.8*g());j[4]=H(2.15,-16.91,1.92);for(let P=0;P<20200;P++){(P&255)===0&&await n();let O=d(-6.5,6.5),ne=d(-22,5),oe=H(O,ne,-.035),Te=g()*p;if(oe.y<-.105)continue;let ye=d(.074,.38)*(.36+.7*Math.min(1,Math.abs(O)*1.5))*_(.12,1,x((Math.hypot(O-.43,ne+15.35)-.14)*4)),ze=[7774266,10467912,6913329,7835183,11640386][P%5];for(let Ie=0;Ie<3;Ie++){let je=Te+Ie*2.2,Je=ye*d(.3,1);we(oe,je,Je,.004+Je*.039,ye*d(.4,1.18),ye*.21,ze,Math.abs(O-.43)<.55&&Math.abs(ne+15)<1.8?6:2)}}for(let P=0;P<128;P++){(P&7)===0&&await n();let O=d(-3.2,4.4),ne=d(-19,4),oe=H(O,ne,-.02);if(oe.y<-.11||Math.abs(O)<.65)continue;let Te=d(.28,.74);for(let ye=0;ye<6;ye++){let ze=ye*2.4+P,Ie=Te*d(.51,1.1),je=Te*d(.1,.61);we(oe,ze,Ie,.008,je,.42*Ie,10266676,6);for(let Je=2;Je<=11;Je++){let Ze=Je/12,qe=oe.clone().add(h(Ie*m(ze)*Ze,je*Ze+.42*Ie*f(Ze*u),Ie*f(ze)*Ze));for(let ot of[-1,1])we(qe,ze+ot*1.06,Ie*(.32-.265*Ze),.016*Ie+.007,je*.06,.018,P%2?8761157:10144337,2)}}}for(let P=0;P<630;P++){(P&63)===0&&await n();let O=d(-19,6),ne=T(O)+d(-1.42,1.42),oe=d(.039,.26),Te=H(ne,O),ye=oe*d(.51,1.05);S.push({x:ne,z:O,y:Te.y,h:ye,k:1/y(1.13*oe)}),xe(Te,oe,ye,oe*1.29,P%4?6906972:8550757,9,pe),A(Te,oe*2.1,oe*2.65,1,.82),Te.y+ye>-.2&&(A(Te,oe*1.7,oe*1.94,2,.93),A(Te.clone().add(h(.02,0,-oe*1.6)),oe*1.97,oe*3.35,2,.62))}for(let P=0;P<359;P++){(P&63)===0&&await n();let O=d(-4.6,4.6),ne=d(-19,4),oe=H(O,ne),Te=d(.16,.48);if(oe.y<-.09||Math.abs(O)<.44)continue;let ye=oe.clone().add(h(.037,Te,0));$([oe,ye],[.008,.003],9416527,4,3);let ze=[16770996,16307059,11583487,15121633][P%4];for(let Ie=0;Ie<6;Ie++)we(ye,Ie*p/6,.037,.019,.014,-.006,ze,3,3);xe(ye,.018,.018,.018,16755789,5)}for(let P=0;P<59;P++){let O=d(-1.46,1.82),ne=d(-18,3),oe=H(O,ne),Te=d(.052,.184);if(oe.y<-.11||Math.abs(O)<.29)continue;let ye=oe.clone().add(h(.012,Te,0));$([oe.clone().add(h(0,-.045,0)),ye],[Te*.17,Te*.08],15251333,7,3),xe(ye,Te*.56,Te*.34,Te*.55,P%2?12997930:14652985,11)}let X=[];function se(P,O,ne,oe){let Te=H(P,O),ye=Ie=>Te.clone().add(h(f(Ie*u)*ne*.085,Ie*ne,.06*ne*f(Ie*p))),ze=Array.from({length:19},(Ie,je)=>je/18);$(ze.map(ye),ze.map(Ie=>ne*(.016-.008*Ie)),11522130,12,3);for(let Ie=0;Ie<9;Ie++){let je=ye(.08+Ie*.082),Je=Ie*2.4,Ze=(.39-Ie*.022)*ne;if(we(je,Je,Ze,Ze*.26,Ze*.48,Ze*.159,Ie%2?10148688:8108872,12,3),!oe&&Ie%3!==1){let qe=.49+.25*f(Ie*4),ot=je.clone().add(h(Ze*m(Je)*qe,Ze*.48*qe+Ze*.159*f(u*qe)+.01,Ze*f(Je)*qe));ot.y+=.005,xe(ot,.017,.015,.016,14547711,12,le)}}if(oe)j[5]=ye(.35),xe(Te.clone().add(h(-.045,.041,.061)),.084,.047,.058,11823403,16),xe(Te.clone().add(h(-.102,.039,.061)),.033,.048,.056,8540466,16),X.push([ye(.73),.39,.65]);else{let Ie=ye(1);j[0]=ye(.44),j[1]=Ie.clone().add(h(0,.05,0));for(let je=0;je<9;je++){let Je=je*2.4;we(Ie,Je,.073,.06,.156,-.043,je%2?16751765:16763281,12,3)}xe(j[1],.064,.112,.068,16762485,19),X.push([j[1],.95,1])}}ue=1,se(.51,1.16,1.38,!1),ue=2,se(.43,-15.35,.286,!0),ue=0;let W=document.createElement("canvas");W.width=W.height=512;let fe=W.getContext("2d");function te(P,O,ne,oe,Te){let ye=P+m(ne)*oe,ze=O+f(ne)*oe;if(fe.lineWidth=1+Te*1.8,fe.beginPath(),fe.moveTo(P,O),fe.lineTo(ye,ze),fe.strokeStyle="#483f31",fe.stroke(),Te>0){te(ye,ze,ne+d(-.28,.28),oe*.84,Te-1);for(let Ie of[-1,1])te(_(P,ye,.67),_(O,ze,.67),ne+d(.48,1)*Ie,oe*.8,Te-1)}else for(let Ie=0;Ie<8;Ie++){let je=ne+d(-2,2),Je=d(11,25),Ze=d(.2,1);fe.save(),fe.translate(_(P,ye,Ze),_(O,ze,Ze)),fe.rotate(je),fe.beginPath(),fe.moveTo(0,0),fe.quadraticCurveTo(Je*.24,Je*.43,Je,0),fe.quadraticCurveTo(Je*.46,-Je*.48,0,0);let qe=fe.createLinearGradient(0,0,Je,0);qe.addColorStop(0,"#627055"),qe.addColorStop(1,Ie%2?"#fffec6":"#cee5ae"),fe.fillStyle=qe,fe.fill(),fe.restore()}}te(256,0,u*.5,123,4),te(256,30,u*.364,116,4),te(256,36,u*.68,105,4);let De=new s.CanvasTexture(W);De.flipY=!1,Z.canopy={value:De};for(let P=0;P<168;P++){(P&15)===0&&await n();let O=d(-20,20),ne=d(-46,-22);M(O,ne,d(.14,.49),d(6,18))}for(let P=0;P<178;P++){let O=d(-10,10),ne=d(-27,4);if(Math.abs(O)<3.4&&ne>-21)continue;let oe=H(O,ne,-.09);for(let Te=0;Te<7;Te++)we(oe,Te*2.4,d(.75,1.74),.55,d(.62,1.84),.32,8495427,2,6)}for(let P=0;P<7;P++)g();for(let P=0;P<1390;P++){(P&127)===0&&await n();let O=.43+d(-.85,.85),ne=-15.35+d(-.53,.14),oe=d(.0024,.018);P%3?xe(H(O,ne,-.001),oe*1.25,oe*.64,oe,P%2?6841162:10385481,5,Ue):we(H(O,ne,.008),g()*p,oe*3,.006,.002,.004,P%2?9071144:13472562,4)}let Ae=v;function ve(P,O,ne,oe,Te,ye){let ze=J[8],Ie=h(P,O,ne);for(let je=0;je<=26;je++){let Je=je/26,Ze=Te+(Je-.5)*2.74,qe=oe*(.75+.24*f(Je*u)+.049*m(Je*25+ye)+.037*f(42*Je)),ot=.11*m(2*Je*u)+.029*m(18*Je+.4*ye),lt=0;for(let[ct,ft,Tt]of[[0,.31,7353371],[.31,.29,6828832],[.53,.24,11691064],[.73,.18,10377001],[.84,.13,14195545],[.965,.09,15849642],[1,.026,16772541],[.94,-.057,15124887],[.45,-.17,14005891],[0,-.21,11305561]]){let mt=h(m(Ze)*qe*ct,oe*(ft+ot*ct),f(Ze)*qe*ct).add(Ie),St=Me(ze,mt,de(Tt,.79+.22*ct),ct,Je);lt++&&je&&G(ze,St-11,St-10,St,St-1)}}}for(let[P,O,ne,oe,Te]of[[.973,.88,-6.415,.201,2.1],[.843,.766,-6.367,.129,2.31],[1.113,.702,-6.343,.11,1.75],[.801,.574,-6.368,.108,2.48],[.758,1.512,-6.51,.114,2.23],[.731,1.428,-6.5,.088,2.46],[-.935,.97,-3.922,.09,1.09],[-.841,.927,-3.955,.071,1.21]])ve(P,O,ne,oe,Te,O*9);for(let[P,O,ne]of[[-1.19,2.19,.73],[-1.23,.31,.63],[1.37,1,.68],[.82,-1.78,.74],[-1.54,-3.13,.51],[.76,-6.4,.58],[-.94,-8.38,.95],[1.1,-11.8,.75],[-.94,-14.92,.55],[.93,-15.72,.32]]){let oe=H(P,O,-.01);if(!(oe.y<-.11)){A(oe,ne*.78,ne*.77,1,.72);for(let Te=0;Te<9;Te++){let ye=Te*2.4+d(-.37,.28),ze=ne*d(.62,1.25),Ie=(1-Te*.102)*ne*.65,je=Ze=>oe.clone().add(h(m(ye)*ze*Ze*Ze,Ie*Ze+.45*ze*f(Ze*2.6),f(ye)*ze*Ze*Ze)),Je=Array.from({length:12},(Ze,qe)=>qe/11);$(Je.map(je),Je.map(Ze=>ze*(.007-.0058*Ze)),8229684,4,3);for(let Ze=3;Ze<=19;Ze++)for(let qe of[-1,1]){let ot=(Ze+qe*.16)/20,lt=ze*(.192-.128*ot)*f(ot*u)**.61;we(je(ot),ye+qe*d(.92,1.23),lt,ze*(.022-.011*ot),lt*d(-.21,.41),lt*.17,[6521910,8427066,10266183,6785581][(Ze+Te)%4],3)}}}}for(let P=0;P<890;P++){let O=d(-18,4),ne=d(-2.5,2.4),oe=H(ne,O,.006);if(oe.y<-.105||Math.abs(ne)<.41&&g()<.76)continue;let Te=p*g(),ye=d(.028,.139);if(P%9===0){let ze=H(ne+.28*m(Te),O+.28*f(Te),.006);$([oe,oe.clone().lerp(ze,.43).add(h(.016,.014,-.02)),ze],[.009,.006,.003],6836533,5)}else we(oe,Te,ye,ye*.269,.008,.008,[11367992,8933417,9986344,6569764][P%4],3);A(oe,.08,.08,1,.27)}for(let P=0;P<(a?530:865);P++){(P&31)===0&&await n();let O=d(-58,58),ne=d(-68,44);if(Math.abs(O)<15.5&&ne>-43&&ne<7.5||Math.abs(O-T(ne))<1.45||Math.abs(O)<3.3&&ne<14&&ne>4)continue;let oe=d(7,20),Te=d(.17,.46),ye=H(O,ne,-.24),ze=d(-.76,.76),Ie=ye.clone().add(h(ze,oe,0));w.push({tip:Ie,r:Te*.45}),C.push({x:O,z:ne,y:ye.y,r:Te,h:oe,lean:ze}),$([ye,ye.clone().lerp(Ie,.22),Ie],[Te*1.42,Te*.95,.047],6640450,6);let je=a?4:6;for(let Je=0;Je<je;Je++){let Ze=Je*2.4+O,qe=.45+.54*Je/je,ot=ye.clone().lerp(Ie,qe),lt=d(1.24,2.95),ct=ot.clone().add(h(m(Ze)*lt,1.3,f(Ze)*lt));$([ot,ct],[.079,.028],6772280,3);for(let ft=-1;ft<=1;ft++)we(ct,Ze+.91*ft,d(1.7,2.8),1.1,d(-.75,1.25),.46,Je%3?9217863:11648094,2,6)}}for(let P=0;P<(a?2450:4100);P++){(P&255)===0&&await n();let O=d(-40,40),ne=d(-52,24);if(Math.abs(O)<5&&ne>-21&&ne<5)continue;let oe=H(O,ne,-.02);if(!(oe.y<-.1))for(let Te=0;Te<4;Te++)we(oe,O+2.4*Te,d(.4,1.13),.23,d(.23,1.06),.27,P%3?9546855:7244879,2,6)}for(let P=0;P<w.length;P++){(P&31)===0&&await n();let{tip:O,r:ne}=w[P],oe=g()*p,Te=O.clone().add(h(0,-.24,0)),ye=d(.88,1.6),ze=O.clone().add(h(.09*m(oe),ye*.42,.09*f(oe))),Ie=ze.clone().add(h(.23*m(oe),ye*.68,.23*f(oe)));$([Te,ze,Ie],[.55*ne,.235*ne,.018],7559489,5);for(let je=0;je<(a?3:5);je++){let Je=oe+2.4*je,Ze=je/5,qe=ze.clone().lerp(Ie,Ze),ot=qe.clone().add(h(1.26*m(Je)*(1-.46*Ze),.43,1.26*f(Je)*(1-.46*Ze)));$([qe,ot],[.071*(1-.53*Ze),.012],7430720,3);for(let lt of[-1,1]){let ct=ye*d(.95,1.54);we(ot,Je+lt*.63,ct,.46*ct,d(-.36,.59),.34,je%2?11716199:9414991,2,6)}we(Ie,Je,ye*.89,ye*.42,d(.29,.83),.32,12044382,2,6)}}v=Ae;let Re=new s.DataTexture(_e,ce,be,s.RGBAFormat);Re.minFilter=Re.magFilter=s.LinearFilter,Re.needsUpdate=!0,Z.bath={value:Re};let Ve=`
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
    }`,ke=`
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
    }`,Ne=Ve+`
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
      if(mask.a*smoothstep(.14,.52,length(P-cameraPosition))<.39)discard;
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
          c*=mask.rgb*1.35;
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
      c=mix(c,haze,1.-exp(-d*(.066+fr*.083*rays)));
      c+=sunTint*day*fr*rays*.23*smoothstep(.0,7.,d);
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
      c+=sunTint*day*shaft*(.48+.52*max(.0,V.z));
      c=c/(1.+max(c-.78,vec3(0.))*.87);
      c=pow(max(c,vec3(0.)),vec3(.917));
      gl_FragColor=vec4(c,1.);
    }`;for(let P=0;P<J.length;P++){let O=J[P],ne=new s.BufferGeometry;ne.setAttribute("position",new s.BufferAttribute(O.pos.subarray(0,3*O.count),3)),ne.setAttribute("tint",new s.BufferAttribute(O.rgb.subarray(0,3*O.count),3)),ne.setAttribute("uv",new s.BufferAttribute(O.uv.subarray(0,2*O.count),2)),ne.setIndex(new s.BufferAttribute(O.ix.subarray(0,O.indices),1)),await i(ne),O.grow&&ne.setAttribute("growth",new s.BufferAttribute(O.grow.subarray(0,O.count),1));let oe=new s.ShaderMaterial({side:s.DoubleSide,uniforms:Z,vertexShader:ke,fragmentShader:Ne,defines:{KIND:P}});o.add(new s.Mesh(ne,oe)),O.pos=O.rgb=O.uv=O.ix=O.grow=null}for(let P=0;P<479;P++)X.push([h(d(-5,5),d(.16,4.8),d(-21,3)),d(.035,.18),g()]);let Ye=new s.BufferGeometry;Ye.setAttribute("position",new s.Float32BufferAttribute(X.flatMap(([P])=>P.toArray()),3)),Ye.setAttribute("size",new s.Float32BufferAttribute(X.map(P=>P[1]),1)),Ye.setAttribute("seed",new s.Float32BufferAttribute(X.map(P=>P[2]),1)),o.add(new s.Points(Ye,new s.ShaderMaterial({blending:s.AdditiveBlending,depthWrite:!1,transparent:!0,uniforms:Z,vertexShader:`attribute float size,seed;varying float power;uniform float tm,px,rise,sprout,flight;uniform vec2 baseY;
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
      void main(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q); gl_FragColor=vec4(1.-.17*flight,.83+.17*flight,.36,power*(.47*exp(-d*5.)+1.98*exp(-d*102.)));}`})));let z=[[0,-.24,1.31,4.4,.34,.88,1.14],[.07,0,1.1,3.42,.46,.91,1.18],[.16,-.1,1.27,2.81,.46,1.19,1.16],[.23,-.21,1.33,1.64,-.11,1.52,-1.57],[.34,.015,1.45,-.72,-1,2.11,-4.04],[.435,.26,1.33,-3,.33,1.57,-5.7],[.52,.135,1.32,-5.12,1,1.22,-6.81],[.61,-.09,1.32,-7.24,.58,1.61,-11],[.72,0,1.56,-9.9,1.89,2.36,-16.73],[.825,.14,1.13,-12.28,.56,.91,-15.25],[.93,.04,.58,-13.89,.44,.23,-15.33],[1,.11,.38,-14.57,.43,.215,-15.35]],Pe=P=>new s.CatmullRomCurve3(z.map(O=>h(...O.slice(P,P+3))),!1,"catmullrom",.46),Fe=Pe(1),He=Pe(4),Ee=h();function he(P,O,ne=0,oe=0,Te=9,ye=null){let ze=Z.solar.value.y;if(Z.day.value=b((ze+.23)/.45),Z.gold.value=1-b(Math.abs(ze)/.53),Z.flight.value=(1-b((ze+.04)/.35))*(.64+.36*Z.gold.value),Z.rise.value=.72+.28*b(O/.13),Z.sprout.value=.43+.57*b((O-.841)/.135),Z.tm.value=P,e.getDrawingBufferSize(c),Z.px.value=c.y,l.aspect=c.x/Math.max(1,c.y),l.fov=ye?.fov??52+Math.max(0,1.25-l.aspect)*30,l.updateProjectionMatrix(),ye)l.position.copy(ye.position),l.quaternion.copy(ye.quaternion);else{let Ie=0;for(;Ie<z.length-2&&O>z[Ie+1][0];)Ie++;let je=(Ie+x((O-z[Ie][0])/(z[Ie+1][0]-z[Ie][0])))/(z.length-1);Fe.getPoint(je,l.position),l.lookAt(He.getPoint(je,Ee)),l.rotation.reorder("YXZ"),l.rotation.y-=ne,l.rotation.x+=oe}l.updateMatrixWorld(),q.position.copy(l.position),t.place(l.position,.001,"forest");for(let Ie=0;Ie<Y.length;Ie++){let je=Y[Ie];Ee.copy(j[Ie]),Ie<2&&(Ee.y=_(Z.baseY.value.x,Ee.y,Z.rise.value)),Ie===5&&(Ee.y=_(Z.baseY.value.y,Ee.y,Z.sprout.value)),Ee.project(l),je.x=.5*Ee.x+.5,je.y=.5-.5*Ee.y,je.visible=O>=me[Ie][0]&&O<=me[Ie][1]&&Math.abs(Ee.z)<1&&Math.abs(Ee.x)<.91&&Math.abs(Ee.y)<.91}e.render(o,l)}return await r(e,o,l,[Re,De]),{draw:he,markers:Y,cam:l,surface:L,collide:F,dispose(){Re.dispose(),De.dispose();for(let P of o.children)P.geometry.dispose(),P.material.dispose();o.clear()}}}async function y0(s,e,t){let{pause:n,normals:i,prepare:r}=pf(s),a=(...A)=>new s.Vector3(...A),o=new s.Scene,l=new s.PerspectiveCamera(51,2,.35,42e3),c=new s.Vector2,h=A=>Math.max(0,Math.min(1,A)),u=(A,M,U)=>A+(M-A)*U,p=A=>h(A)**2*(3-2*h(A)),f=(A,M,U)=>p((U-A)/(M-A)),{sin:m,cos:v,sqrt:g,hypot:d,exp:y,abs:x}=Math,{bed:_,rnd:b,texels:T}=df(),E=new s.DataTexture(T,256,256,s.RGBAFormat);E.magFilter=s.LinearFilter,E.minFilter=s.LinearMipmapLinearFilter,E.wrapS=E.wrapT=s.RepeatWrapping,E.generateMipmaps=!0,E.needsUpdate=!0;let C=720,S=950,w=new s.BufferGeometry,L=new Float32Array((C+1)*(S+1)*3),F=new Float32Array((C+1)*(S+1)*2),H=new Uint32Array(C*S*6),Q=A=>17300*Math.max(0,1-A)**4;function Y(A){let M=x(A);return Math.sign(A)*(M*1.68+Math.max(M-228,0)**2*.026)}for(let A=0,M=0;A<=S;A++)for(let U=0;U<=C;U++){!U&&(A&3)===0&&await n();let X=Y(U-C/2),se=305-2.14*A,W=_(X,se),fe=U+(C+1)*A;if(L[3*fe]=X+Math.sign(X)*Q(Math.min(U,C-U)/12),L[3*fe+1]=Math.max(0,W),L[3*fe+2]=se+Q(A/18)-Q((S-A)/18),F[fe*2]=W,F[fe*2+1]=0,U&&A){let te=fe-C-2;H[M++]=te,H[M++]=te+1,H[M++]=fe,H[M++]=te,H[M++]=fe,H[M++]=fe-1}}let j=[1,3,8];for(let A=9;A<S-9;A++)for(let M=9;M<C-9;M++){M===9&&(A&31)===0&&await n();let U=0,X=M+(C+1)*A;for(let se of j){let W=2*se,fe=W*(C+1),te=X*2,De=F[te+W]+F[te-W]+F[te+fe]+F[te-fe]-4*F[te];U+=h(De/(W*5))*(se===1?.43:.285)}F[X*2+1]=U}w.setAttribute("position",new s.BufferAttribute(L,3)),w.setAttribute("bath",new s.BufferAttribute(F,2)),w.setIndex(new s.BufferAttribute(H,1)),await i(w);let me={...t.uniforms,tex:{value:E},tm:{value:0},day:{value:1},dusk:{value:0},L:{value:t.sun},lunar:{value:t.moon}},Z=new Uint8Array((C+1)*(S+1)*4);for(let A=0;A<=S;A++)for(let M=0;M<=C;M++){!M&&(A&31)===0&&await n();let U=M+(C+1)*A,X=Math.round(128*Math.max(0,Math.min(511,202-F[2*U])));if(Z[4*U]=X>>>8,Z[4*U+1]=X&255,M&&M<C&&A&&A<S){let se=(F[2*(U+1)]-F[2*(U-1)])/(L[3*U+3]-L[3*U-3]),W=(F[2*(U-C-1)]-F[2*(U+C+1)])/4.28;Z[4*U+2]=Math.round(h(.5+.42*se)*255),Z[4*U+3]=Math.round(h(.5+.42*W)*255)}}let q=new s.DataTexture(Z,C+1,S+1,s.RGBAFormat);q.magFilter=s.LinearFilter,q.minFilter=s.LinearFilter,q.needsUpdate=!0,me.seafloor={value:q};let J=[],K=[],ue=new Uint8Array(512*1536),de=new Uint16Array(ue.length);function re(A,M,U,X,se,W){let fe=_(A,M);if(fe<-2.25||fe>1.35)return;let te=Math.min(3.7,se)+Math.max(-.11,fe)*.82,De=Math.min(-.5,fe-.37),Ae=new s.Matrix4().makeRotationY(W);Ae.scale(a(U,.5*(te-De),U*X)).setPosition(A,(te+De)*.5,M),J.push(Ae);let ve=A+256,Re=M+1320,Ve=2.3*U+2,ke=v(W),Ne=m(W);for(let Ye=Math.max(0,Math.floor(Re-Ve));Ye<=Math.min(1535,Re+Ve);Ye++)for(let z=Math.max(0,Math.floor(ve-Ve));z<=Math.min(511,ve+Ve);z++){let Pe=z+.5-ve,Fe=Ye+.5-Re,He=d(Pe*ke-Fe*Ne,(Fe*ke+Pe*Ne)/X)-U*.77,Ee=f(1.18+.92*U,-.29*U,He),he=Ye*512+z;ue[he]=Math.max(ue[he],Math.round(255*Ee));let P=Math.max(0,d(Pe,Fe)-.82)/U;if(P<1.56){let O=.5*(te+De)+.74*(te-De)*g(1-(P/1.56)**2);de[he]=Math.max(de[he],Math.ceil(100*O))}}}for(let A=0;A<3700&&K.length<104;A++){(A&255)===0&&await n();let M=440*b()-220,U=147-1387*b(),X=_(M,U);if(X<-1.34||X>.43||K.some(te=>d(te[0]-M,te[1]-U)<21)||d(M-63,U+1e3)<160||d(M,U)<24)continue;K.push([M,U]);let se=b()*Math.PI,W=1.2+2.53*b(),fe=5+Math.floor(9*b());for(let te=0;te<fe;te++){let De=te?W*(.58+2.43*b()):0,Ae=se+3.883*te,ve=te?W*(.21+.49*b()):W;re(M+De*v(Ae),U+De*m(Ae),ve,.55+.43*b(),ve*(.49+.68*b()),se+.66*b())}}let Me=new s.DataTexture(ue,512,1536,s.RedFormat);Me.magFilter=s.LinearFilter,Me.minFilter=s.LinearMipmapLinearFilter,Me.generateMipmaps=!0,Me.needsUpdate=!0,me.contact={value:Me};let G=Zh(.27);me.swells={value:G.map(A=>new s.Vector4(A.x*A.k,A.z*A.k,A.omega,A.amplitude))},me.phases={value:G.map(A=>A.phase)};function $(A,M){let U=x(A),X=Math.min(C-1.001,Math.max(.001,C/2+Math.sign(A)*(U<383.04?U/1.68:228+(g(2.8224+.104*(U-383.04))-1.68)/.052))),se=Math.min(S-1.001,Math.max(.001,(305-M)/2.14)),W=Math.floor(X),fe=Math.floor(se),te=3*(fe*(C+1)+W),De=3*(C+1),Ae=h((A-L[te])/(L[te+3]-L[te])),ve=se-fe,Re=L[te+1]*(1-Math.max(Ae,ve))+L[te+De+4]*Math.min(Ae,ve)+L[te+(Ae>ve?3:De)+1]*x(Ae-ve),Ve=0;if(A>-255&&A<255&&M>-1319&&M<215){let ke=A+255.5,Ne=M+1319.5,Ye=Math.floor(ke),z=Math.floor(Ne),Pe=z*512+Ye;Ve=u(u(de[Pe],de[Pe+1],ke-Ye),u(de[Pe+512],de[Pe+513],ke-Ye),Ne-z)*.01}return Math.max(.21,Re,Ve)}let xe=`
    uniform sampler2D tex;
    uniform float tm;
    uniform vec4 swells[32];
    uniform float phases[32];
    vec3 waterSurface(vec2 x,float z,float footprint){
      vec2 bend=textureLod(tex,(x*.013+vec2(.014,-.009)*tm)/256.,1.).rg-.5;
      vec2 eddy=textureLod(tex,(x*.076+vec2(.021,.029)*tm+1.3*bend)/256.,.5).gb-.5;
      vec2 wrinkling=textureLod(tex,(x*.288+vec2(.30,-.52)*tm+eddy*1.8)/256.,0.).ra-.5;
      vec2 q=x+24.*bend+4.59*eddy+1.17*wrinkling;
      float scale=smoothstep(.0,1.93,z)*(.42+.33*smoothstep(1.,37.,z));
      vec3 value=vec3(0.);
      for(int i=0;i<SWELL_COUNT;i++){
        vec4 w=swells[i];
        float r=phases[i];
        float freq=length(w.xy);
        float a=scale*w.w*(1.-smoothstep(.81,3.1,freq*footprint));
        float phi=dot(q,w.xy)-w.z*tm+r+dot(eddy,vec2(float(i%4)-1.5,float(i%7)-3.));
        float h=sin(phi);
        value+=vec3(w.xy*cos(phi)*(1.+.23*h),h+.115*(h*h-.5))*a;
      }
      return value;
    }
  `,we=`#define SWELL_COUNT 32
`+xe+`
    uniform float day,dusk;
    uniform vec3 L,lunar;
    float sat(float x){return clamp(x,0.,1.);}
    vec4 N(vec2 x){return texture2D(tex,(x+.5)/256.);}
    float fb(vec2 p){
      return .49*N(p).x+.26*N(p*2.39).y+.16*N(p*5.83).z+.09*N(p*14.1).w;
    }
    // Three crossing ripple fields and the bright caustic strands between them.
    vec3 ripples(vec2 p,float t){
      vec3 u=N(p*.18+vec2(.12,-.2)*t).rgb;
      vec3 v=N(p.yx*.49+vec2(.18,.26)*t+u.xy*.56).rgb;
      vec3 w=N(p*1.66+vec2(-.56,.48)*t+v.xy).rgb;
      return .48*u+.31*v+.21*w-.5;
    }
  `,Ue=new s.ShaderMaterial({uniforms:me,vertexShader:`#define SWELL_COUNT 14
`+xe+`attribute vec2 bath; varying float depth,shade;varying vec3 P,A;
      void main(){
        depth=-bath.x;shade=bath.y;P=position;A=normal;
        if(depth>0.)P.y+=waterSurface(P.xz,depth,1.7).z;
        gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
      }`,fragmentShader:we+ta+t.glsl+`
    varying float depth,shade; varying vec3 P,A;
    uniform sampler2D contact;
    uniform sampler2D seafloor;
    vec3 shelfAt(vec2 x){
      // Inverse of the non-uniform mesh spacing.
      float q=abs(x.x),u=q/1.68;
      if(q>383.04)u=228.+(sqrt(2.8224+.104*(q-383.04))-1.68)/.052;
      vec2 index=vec2(360.+sign(x.x)*u,(305.-x.y)/2.14);
      vec4 raw=texture2D(seafloor,(index+.5)/vec2(721.,951.));
      return vec3(dot(raw.rg,vec2(256.,1.))*(255./128.)-202.,(raw.ba-.5)/.42);
    }

    void main(){
      vec3 V=normalize(cameraPosition-P);
      float dist=length(cameraPosition-P);
      float nd=clamp(V.y,.0,1.);
      vec2 p=P.xz;
      float footprint=max(length(dFdx(p)),length(dFdy(p)));
      vec3 w=ripples(p,tm);
      float surf=depth+1.68*w.z+1.16*(N(p*.97).r-.5);
      vec3 col;
      if(surf>0.||depth>0.){
        vec3 swell=waterSurface(p,depth,footprint);
        // Short ripples have a moving, broken sun track. Decorrelate their
        // directions from the bed texture and filter out subpixel facets.
        vec2 drift=mat2(.844,.536,-.536,.844)*p;
        vec2 chop=ripples(drift*3.32+w.xy*1.34,tm*.87).yz;
        float puff=.71+.53*N(drift*vec2(.021,.068)+vec2(0.,-.12)*tm).x;
        // Suppress shortwave glitter when several facets fall into one pixel.
        // Use a filtered mean slope for refraction; retain capillaries in GGX.
        float closeDetail=1.-smoothstep(.1,.99,footprint);
        vec2 crossSea=N(drift*.224+vec2(.057,.231)*tm+1.48*w.yz).gb-.5;
        vec2 swellSlope=swell.xy*(.56+.44*closeDetail)+puff*(.099*w.xy+.039*chop+.107*crossSea);
        vec2 spray=(N(1.71*drift+1.47*w.xy+vec2(-.73,.48)*tm).rg-.5);
        vec2 slope=swellSlope+puff*(.245*chop*closeDetail+.117*spray+.090*w.yz);
        vec3 norm=normalize(vec3(-slope.x,1.,-slope.y));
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
        vec2 reefOffset=N(bent*.108).rg-.5;
        float beds=fb(.062*bent+reefOffset*.32);
        float f=fb(.261*bent+.59*reefOffset)+.21*(beds-.5);
        float reef=smoothstep(.441,.607,f+.089*length(floor2.yz)+.21*(beds-.5));
        D=max(.0,D+(.52-f)*.81*(1.-deep)+.11*w.x);
        // Large living mats are broken up by runnels of exposed calcareous
        // sand. Wave ripples and small coral heads fade out independently.
        vec3 sand=mix(vec3(.94,.886,.747),vec3(.628,.661,.508),smoothstep(.311,.499,f));
        vec3 rock=mix(vec3(.098,.119,.113),vec3(.354,.289,.193),N(bent*.58).g);
        float detail=(1.-smoothstep(.33,1.35,footprint))*(1.-smoothstep(10.,23.,D));
        if(detail>.008){
          vec2 u=bent+.53*N(bent*.53).yz;
          vec3 polyps=N(1.81*u).rgb;
          float ridges=abs(polyps.y-polyps.x);
          float coral=smoothstep(.33,.63,.47*polyps.z+.35*polyps.y+.18*f);
          float lip=1.-smoothstep(.008,.159+footprint*.37,ridges);
          float colonies=(.65+.35*coral)*(.81+.36*lip+.43*polyps.x);
          rock*=mix(1.,colonies,detail);
          float fringe=smoothstep(.16,.41,reef)*(1.-smoothstep(.41,.78,reef));
          reef=clamp(reef+detail*(.43*fringe*(coral-.46)+.21*(polyps.x-.56)),.0,1.);
          float stripe=dot(bent,vec2(10.2,-5.4))+8.8*reefOffset.y+5.7*N(u*.47).z;
          float ripple=cos(stripe)+.28*cos(stripe*2.-.78);
          float sediment=.199*(N(bent*3.8).x-.5)+.028*ripple*(1.-smoothstep(.08,.31,footprint));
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
        lens+=.33*N(bent*1.16+vec2(.31,-.21)*tm).ba;
        float caustic=waterCaustic(lens,tm,D,footprint);
        float incident=(.44+.72*bedLight)*(.84+.21*sunStrength)*(1.+.28*caustic*sunStrength);
        // The greater the path, the larger the column of scattered light.
        vec3 bedReturn=clamp(sand,.004,1.)*clamp(sand,.004,1.)*incident;
        col=mix(scatter*scatter,bedReturn,through);
        col*=1.-min(.75,.54*shelter+.36*lee);
        col*=mix(vec3(.023,.082,.179),mix(vec3(1.),vec3(.95,.67,.61),dusk),day);
        col*=mix(.78,1.06,smoothstep(.29,.83,N(p*.007+tm*.002).r));
        vec3 R=reflect(-V,norm);
        vec3 refl=worldReflection(normalize(vec3(R.x,max(.012,R.y),R.z)));
        col=mix(col,refl*refl,waterOpticalFresnel(dot(V,norm)));
        float rough=.197+.133*smoothstep(.06,1.48,footprint)+.047*puff;
        float spec=waterOpticalGGX(norm,V,L,rough);
        col+=mix(vec3(1.,.927,.823),vec3(1.,.587,.302),dusk)*.341*day*spec;
        if(day<1.&&lunar.y>.0){
          float lunarSpec=waterOpticalGGX(norm,V,lunar,rough+.033);
          col+=vec3(.097,.158,.236)*(1.-day)*smoothstep(.0,.19,lunar.y)*lunarSpec;
        }
        // Wave fronts bunch on the shallow side of the shoal. Fine bubbles
        // follow the seaward lip instead of painting a fixed white perimeter.
        float front=surf*3.12-tm*1.66+3.4*w.x+2.9*swell.z+2.11*reefOffset.y;
        float wash=.5+.5*cos(front);
        float surfZone=smoothstep(.33,1.35,length(floor1.yz)+.18*reef+.5*shelter);
        float breaker=pow(wash,4.)*smoothstep(.17,.73,surf)*exp(-.48*max(.0,surf));
        float laceField=fb(.53*p+vec2(.23,.13)*tm)+w.y*.57+.19*wash;
        float foam=smoothstep(.37,.71,laceField)*(.36+.53*wash)*exp(-1.57*abs(surf));
        foam+=breaker*surfZone*smoothstep(.31,.69,laceField)*.84;
        if(shelter>.012||depth<2.7){
          vec2 zone=p+vec2(-.58,.29)*tm+.73*w.xy;
          vec2 bubbles=N(zone*3.55+N(zone*.87).rg).rg;
          float lace=1.-smoothstep(.042,.31,abs(bubbles.x-bubbles.y+.14*w.z));
          float jet=smoothstep(.08,.72,shelter)*(1.-smoothstep(.82,1.,shelter));
          float breaking=smoothstep(.27,.72,.4*wash+.44*bubbles.x+.25*lace+.34*w.x);
          foam*=.79+.21*lace;
          foam+=breaking*(.28+.62*lace)*(.91*jet+.23*exp(-1.67*abs(surf)));
          foam=min(foam,.88);
        }
        col=mix(col,mix(vec3(.044,.083,.123),vec3(.83,.883,.871),day),foam);
        // A soft highlight shoulder leaves the reef shadows intact.
        vec3 hot=max(vec3(0.),col-.63);
        col=sqrt(max(vec3(0.),min(col,vec3(.63))+hot/(1.+2.71*hot)));
      }else{
        vec3 a=normalize(A);
        float scrub=smoothstep(.54,.93,a.y+.55*(fb(p*.52)-.48))*smoothstep(.28,1.69,P.y+.66*(fb(p)-.5));
        float f=fb(p*.3);
        col=mix(vec3(.234,.213,.19),vec3(.364,.436,.183),scrub);
        vec2 cliffs=vec2(P.x+.67*P.z+.4*P.y,.24*P.y+.015*P.x);
        col*=.28+.69*f+.32*N(p*2.).g+.53*fb(cliffs*.55);
        col=mix(col,vec3(.739,.69,.553),.78*exp(-P.y*2.47));
        col*=vec3(.39,.49,.64)+max(.0,dot(a,L))*vec3(.935,.838,.698);
        col*=mix(vec3(.174,.26,.394),vec3(1.),day);
        col+=vec3(.048,.072,.109)*(1.-day)*max(0.,dot(a,lunar))*smoothstep(.0,.22,lunar.y);
      }
      col*=1.-.40*shade*(1.-smoothstep(5.,24.,depth));
      vec3 mist=worldHaze(-V);
      float fog=1.-exp(-.00072*max(.0,dist-91.)*(1.-.92*nd));
      gl_FragColor=vec4(mix(col,mist,fog),1.);
    }`});o.add(new s.Mesh(w,Ue));let $e=new s.InstancedMesh(new s.IcosahedronGeometry(1,1),new s.ShaderMaterial({uniforms:me,vertexShader:`uniform sampler2D tex;varying vec3 P;varying float lithology;
      void main(){
        vec2 centre=instanceMatrix[3].xz;
        vec4 r=textureLod(tex,(centre+position.xz*8.+position.y*4.)/256.,0.);
        lithology=textureLod(tex,centre/256.,0.).b;
        vec3 rock=position*(.81+.36*r.xyz);
        rock.y+=rock.x*.136-rock.z*.081;
        rock.x+=rock.y*(lithology-.5)*.54;
        P=(instanceMatrix*vec4(rock,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
      }`,fragmentShader:we+`
      varying vec3 P;varying float lithology;
      void main(){
        vec3 normal=normalize(cross(dFdx(P),dFdy(P)));
        vec3 v=normalize(cameraPosition-P);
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
        float mist=1.-exp(-.00051*max(.0,length(cameraPosition-P)-91.)*(1.-.92*sat(v.y)));
        gl_FragColor=vec4(mix(rgb,mix(vec3(.1,.17,.29),vec3(.77,.84,.88),day),mist),1.);
      }`}),J.length);J.forEach((A,M)=>$e.setMatrixAt(M,A)),$e.computeBoundingSphere(),o.add($e);let Xe=Jh(s,t,27e3);o.add(Xe);let N=["two","four","eight","sixtyfour"],ge=[a(0,0,0),a(26,0,-248),a(-32,0,-538),a(63,0,-1e3)],le=N.map(A=>({id:A,x:.5,y:.5,visible:!1})),pe=[[0,.203],[.19,.42],[.41,.661],[.625,1.05]],B=[[0,-46,33,141,10,0,29],[.1,-19,49,79,0,0,0],[.215,18,83,-22,46,0,-144],[.34,54,109,-161,26,0,-248],[.425,29,89,-277,-24,0,-417],[.56,-34,97,-428,-32,0,-538],[.677,-84,183,-586,10,0,-857],[.76,-50,284,-692,58,0,-959],[.89,31,465,-912,63,0,-1e3],[1,84,524,-993,61,0,-1007]],ie=A=>new s.CatmullRomCurve3(B.map(M=>a(...M.slice(A,A+3))),!1,"catmullrom",.438),ae=ie(1),ce=ie(4),be=a();function _e(A,M,U=0,X=0,se=12,W=null){let fe=me.L.value.y;if(me.day.value=f(-.215,.055,fe),me.dusk.value=1-f(.015,.4,x(fe)),me.tm.value=A,e.getDrawingBufferSize(c),l.aspect=c.x/Math.max(1,c.y),l.fov=W?.fov??51+Math.max(0,1.18-l.aspect)*58,l.near=W?.position.y<14?.055:.35,l.updateProjectionMatrix(),W)l.position.copy(W.position),l.quaternion.copy(W.quaternion);else{let te=0;for(;te<B.length-2&&M>B[te+1][0];)te++;let De=(te+h((M-B[te][0])/(B[te+1][0]-B[te][0])))/(B.length-1);ae.getPoint(De,l.position),ce.getPoint(De,be),be.sub(l.position);let Ae=Math.atan2(be.x,-be.z),ve=Math.atan2(be.y,d(be.x,be.z));l.rotation.set(ve+X,-Ae*(1-f(.76,1,M))-U,0,"YXZ")}l.updateMatrixWorld(),Xe.position.copy(l.position),t.place(l.position,.001,"lagoon");for(let te=0;te<le.length;te++)be.copy(ge[te]).project(l),le[te].x=be.x*.5+.5,le[te].y=.5-be.y*.5,le[te].visible=M>=pe[te][0]&&M<pe[te][1]&&Math.abs(be.z)<1&&Math.abs(be.x)<.91&&Math.abs(be.y)<.91;e.render(o,l)}return await r(e,o,l,[E,q,Me]),{draw:_e,markers:le,cam:l,surface:$,dispose(){for(let A of o.children)A.geometry.dispose(),A.material.dispose();E.dispose(),q.dispose(),Me.dispose(),$e.dispose(),o.clear()}}}var wi={stem:["茎","Stalk",.07,"只看茎秆上的一点，想想这个点附近能读到哪些函数。","设 ℱ 是空间 X 上的层。把点 x 的所有开邻域 U 上的截面取来，若两截面限制到某个更小的共同邻域后相等，就视为同一个元素。所得集合称为 ℱ 在 x 处的茎，记作 ℱₓ。","在仿射概型 X = Spec A 上，素理想 𝔭 对应点的结构层茎是局部环 A<sub>𝔭</sub>。分母可以取任何不在 𝔭 中的元素。"],bud:["芽","Germ",.16,"这颗芽对应茎里的一个元素。","若 x ∈ U 且 s ∈ ℱ(U)，则 (U, s) 在上述局部相等关系下的等价类 sₓ 称为 s 在 x 处的芽。判断两个芽是否相等，要看它们能否在某个共同邻域上一致。","在仿射直线原点，t 与 0 的函数值都是 0，但它们的芽不同。局部环 k[t]₍ₜ₎ 中的 t 仍然非零。"],branch:["局部分支","Local branches",.34,"树杈的两条枝在同一处分开。","看平面曲线 xy = 0。它由直线 x = 0 与 y = 0 组成，两条直线交于原点。原点附近有两条分支。","两条分支的并是可约曲线。按本图采用的约定，整条曲线不称为不可约代数簇。"],bark:["结构层","Structure sheaf",.52,"想象把一整片树皮分为局部重叠的小块。","结构层 𝒪<sub>X</sub> 给每个开集 U 指定函数环 𝒪<sub>X</sub>(U)，还给出从大开集到小开集的限制映射。各块上相容的局部函数，能唯一粘合为整体函数。","在 X = Spec A 中，基本开集 D(f) 由不包含 f 的素理想组成。其上的截面环是 A[1/f]。"],grove:["代数簇","Algebraic variety",.72,"枝叶聚成一簇，借这个字记住术语。","这里取代数闭域 k。仿射代数簇是仿射空间里非空、不可约的代数集，即由多项式的公共零点组成，且不能写成两个真闭子集之并。","抛物线 y = x² 的坐标环 k[x,y]/(y−x²) 同构于 k[x]，是整环，因此这条曲线不可约。"],seed:["概型","Scheme",.93,"一颗种子占据一个位置，内部却有更多结构。","仿射概型 Spec A 以交换环 A 的素理想为点，带有扎里斯基拓扑和结构层。概型是局部同构于仿射概型的局部环化空间。","Spec k 与 Spec(k[ε]/(ε²)) 的底空间都只有一个点。后者的函数环里有非零的 ε 满足 ε² = 0，这个非约化结构单看点集无法发现。"]};function _0(s){let[e,t,n,i,r,a]=wi[s];return`<small>${t}</small><h2>${e}</h2><p>${i}</p><p>${r}</p><p>${a}</p><button class="action" id="nextPlant">前往${Object.values(wi)[(Object.keys(wi).indexOf(s)+1)%6][0]}　→</button>`}var Ai=(s,e,t)=>Math.max(e,Math.min(t,s)),na=(s,e,t)=>new D(s,e,t);function J2(s,e,t,n,i,r){let a=matchMedia("(pointer:coarse)").matches,o=matchMedia("(prefers-reduced-motion: reduce)").matches,l=new Il({antialias:!0,powerPreference:"high-performance",alpha:!1}),c=s("stage"),h=s("play"),u=l.domElement,p=s("timeline"),f=s("subtitle"),m=new Set;c.appendChild(u);let v=vf(ri,h,n,()=>{G=!1,z()}),g=gf(ri,l),d=Sf(ri,l),y=bf(ri),x=new Nt(52,1,.001,135),_=wf(ri,x),b={},T=new Set,E=new Ce,C="",S=!1,w=!1,L=!1,F=!1,H="",Q="",Y=null,j=()=>C==="valley"&&!!b.valley,me=document.createElement("div");me.id="marks",h.append(me);let Z=async I=>{let V=new Image;V.src=i[I],await V.decode();let k=new It(V);return k.needsUpdate=!0,k},q={};function J(I,V){return q[I]??(q[I]=V().catch(k=>{throw delete q[I],k}))}function K(I,V){return J(I,async()=>{let k;return I==="valley"?k=await(await import(i.krossa)).default(ri)(l,i.iceAssets,V||(()=>{}),!V,g):k=await(I==="lagoon"?y0:x0)(ri,l,g),b[I]=k})}function ue(I){q[I]||T.has(I)||(I==="world"?de():K(I)).catch(V=>{T.add(I),console.warn(I,V),e("近景载入失败，继续沿大地图飞行。")})}let de=()=>J("world",async()=>{let[I,V,k,Se,Oe]=await Promise.all([r("altitude"),r("air"),Z("cliff"),Z("moss"),Z("shade")]),Le=new Uint8Array(await new Response(new Blob([I]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),Be=1921*1201;if(Le.length!==2*Be)throw Error("terrain data");let tt=new Int16Array(Be);for(let Qe=0;Qe<Be;Qe++)tt[Qe]=Le[Qe]+Le[Qe+Be]*256+(Qe%1921?tt[Qe-1]:0);let et=new gi(new Uint8Array(V),64,64,64);return et.format=Xr,et.magFilter=Ut,et.generateMipmaps=!0,et.minFilter=En,et.wrapS=et.wrapT=et.wrapR=Bi,et.needsUpdate=!0,b.world=v0(ri,l,{heights:tt,cliff:k,moss:Se,shade:Oe,atmosphere:g,noise:et,files:i,get:r})}),re="",Me=!1,G=!0,$=0,xe=0,we=1,Ue=0,$e=null,Xe=0,N=0,ge=0,le=0,pe=0,B=a?94e4:224e4,ie=a?45e4:864e3,ae=B,ce=0,be=0,_e={keys:m},A=()=>Object.hasOwn(sa,re),M=()=>sa[re]+$*we,U=()=>re==="hall"&&b.world,X=()=>re==="lagoon"||re==="forest"||re==="valley",se={two:["素域",1],four:["数域",3],eight:["函数域",7],sixtyfour:["有限域",5]},W=8,fe=-1,te=null,De=0,Ae=0,ve=s("hours"),Re=performance.now();function Ve(){Re=performance.now(),h.classList.contains("idle")&&h.classList.remove("idle")}for(let I of["pointerdown","pointermove","keydown","wheel","focusin"])addEventListener(I,Ve,{passive:!0});s("clock").onclick=()=>ve.hidden=!ve.hidden;function ke(I){W=+I,fe=0,s("speed").value="0"}s("dial").oninput=I=>ke(I.target.value/60),s("speed").onchange=I=>{fe=+I.target.value,De=0,te=null};for(let I of ve.querySelectorAll("[data-hr]"))I.onclick=()=>ke(I.dataset.hr);function Ne(I){if(fe<0&&!S&&!w&&!F){let Se=M(),Oe=A()?Mf(Se):re==="hall"?U().inside||U().upper?16.55:15.95+$*.6:re==="valley"?10.4+$*4.1:re==="forest"?8+$*10.5:re==="lagoon"||re==="blue"?10.75+$*3.3:6.83+$*1.78;te!==null&&(De=(te-Oe+36)%24-12,te=null),W=(Oe+De*(1-Yn((xe-Ae)/(re==="moon"?8:13)))+24)%24}fe>0&&!s("detail").open&&(W=(W+I*fe/3600)%24),g.step(W,xe);let V=Math.round(W*60)%1440,k=[Math.floor(V/60),V%60].map(Se=>String(Se).padStart(2,"0")).join(":");(s("clock").textContent!==k||!s("sunLabel").textContent)&&(s("clock").textContent=k,s("dial").value=V,s("sunLabel").textContent=W<5.5||W>18.5?"夜晚":W<7?"晨曦":W<16.8?"白昼":"黄昏"),_e.hour=W}function Ye(){let I=Math.min(devicePixelRatio,Math.sqrt(ae/(innerWidth*innerHeight)));l.setSize(Math.round(innerWidth*I),Math.round(innerHeight*I),!1)}Ye(),addEventListener("resize",Ye);function z(){G||h.classList.remove("idle");let I=S||w||F;s("stepper").hidden=!j(),s("stepper").textContent=w?"起飞":"徒步",s("pause").textContent=I?"回航":G?"暂停":$>=1?"重播":"继续",s("free").hidden=!1,s("free").textContent=I?"返回航线":U()?U().upper?"返回露台":"沿旋梯上楼":"自由飞行",s("pad").hidden=!a||!I,f.hidden=!1,j()?f.textContent="近看 · 机位":U()?f.textContent=U().inside?"返回露台":"走进报告厅":C==="forest"?f.textContent=re==="forest"?"林间词条":"进入林间":C==="lagoon"&&re!=="blue"?f.textContent="域论海图":re==="blue"?f.textContent="飞入环礁":H==="hall"?f.textContent="走近报告厅":H==="moon"?f.textContent="月夜 · 终章":H==="valley"?f.textContent="冰岛河谷":f.hidden=!0;for(let V of s("jumps").children)V.classList.toggle("here",V.dataset.go===(H||re))}function Pe(I){Y=null,ye=null,L=!1,F=w=S=!1,b.valley?.resume(),$=I,G=!1,N=ge=Xe=0,m.clear(),z()}function Fe(I){re==="forest"?Pe(I):A()&&Pe((67.3+12*I-sa[re])/we)}function He(I){G=!1,z(),n(_0(I)),s("nextPlant").onclick=()=>{let V=Object.keys(wi),k=V[(V.indexOf(I)+1)%V.length];s("detail").close(),Fe(wi[k][2])}}function Ee(){if(!X()||re!==C||S||Y||!b[re].markers){me.hidden=!0;return}me.hidden=!1;for(let I of b[re].markers){let V=s("f-"+I.id);V||(V=document.createElement("button"),V.id="f-"+I.id,V.textContent=(re==="lagoon"?se:wi)[I.id][0],V.onclick=()=>{re==="lagoon"?(G=!1,z(),window.lesson(se[I.id][1])):He(I.id)},me.appendChild(V)),V.hidden=!I.visible,V.style.transform=`translate(${Ai(I.x*innerWidth,18,innerWidth-112)}px,${Ai(I.y*innerHeight,72,innerHeight-120)}px)`}}let he=x.position,P=na(),O=na(),ne=new kt,oe=na(),Te=na(0,1,0),ye=null;function ze(I,V){let k=I.position.distanceTo(V.position);return{pos:I.position.clone(),q:I.quaternion.clone(),fov:I.fov,age:0,duration:Ai(.85+1.72*Math.log1p(k),1.1,9.6),dist:k}}function Ie(I){if(!Y)return;Y.dist===void 0&&(Y={...ze(Y,x),dest:Y.dest});let V=Y;G&&!s("detail").open&&(V.age+=I);let k=Ai(V.age/V.duration,0,1),Se=Yn(k),Oe=Math.sin(Math.PI*Se);P.copy(he).sub(V.pos),he.lerpVectors(V.pos,he,Se);let Le=Math.min(Math.max(.46,5.35-Math.min(V.pos.y,he.y)),V.dist*.34),Be=Le*Oe*Yn(V.dist/.11);he.y+=Be,x.fov=V.fov+(x.fov-V.fov)*Se+Oe*6,x.quaternion.slerp(V.q,1-Se),V.dist>.2&&(O.copy(P),O.y+=Math.PI*Le*Math.cos(Math.PI*Se),O.y=Math.min(.1*O.length(),O.y*.58),ne.setFromRotationMatrix(je.lookAt(O.set(-O.x,-O.y,-O.z),Je,Te)),x.quaternion.slerp(ne,Yn(k/.38)*Yn((1-k)/.43))),k===1&&(Y=null)}let je=new st,Je=na(),Ze=()=>b.world?.surface(he)??0;function qe(I){I>he.y&&(he.y=I)}function ot(I,V){let k=b.world,Se="",Oe=re;if(S){Se="自由飞行",Oe="";let nt=d.floor(he,Ze(),b);_.steer(_e,nt,k&&he.distanceTo(k.center)<.085?"hall":C)}else if(X()){let nt=b[re];if(!Y.dest){re==="valley"?nt.draw(xe,75+$*96,_e):nt.draw(xe,$,0,0,W);let wt=x.clone();d.toWorld(re,nt.cam,wt),Y.dest=wt}let pt=Y.dest;he.copy(pt.position),x.quaternion.copy(pt.quaternion),x.fov=pt.fov,Se=re==="valley"?"克罗萨河谷":re==="forest"?"山麓森林":"环礁浅海"}else if(!A())Se=k.survey(x,$,re);else if(I<0){if(Se=k.survey(x,k.overflight(1+I/53),"flight"),I>-2.8){let nt=Yn(1+I/2.8);oe.copy(he),ne.copy(x.quaternion);let pt=x.fov;y(x,0),he.x+=I*.534,he.z+=I*.081,he.y+=I*.044,he.lerp(oe,1-nt),x.quaternion.slerp(ne,1-nt),x.fov+=(pt-x.fov)*(1-nt)}}else I>=194?k.ascent(Ai((I-194)/jh,0,1),x):y(x,I),Se=_f(I),Oe=yf(I),I>=1&&I<50&&ue("valley"),I>=50&&I<85&&ue("forest"),I>=132&&I<180&&ue("lagoon"),I>=95&&I<126&&!q.hall&&J("hall",()=>k.prepareHall()).catch(()=>{});if(Ie(V),Y&&(Se="飞向"+(re==="dive"?"穿云山口":re==="moon"?"月下星河":re==="hall"?"报告厅":Se),Oe=re),(S||Y)&&!X()&&k&&he.distanceTo(k.center)<2&&!q.hall&&J("hall",()=>k.prepareHall()).catch(()=>{}),S||Y){k||ue("world");for(let nt of d.patches)nt.origin.distanceTo(he)<(nt.id==="valley"?6.4:nt.id==="lagoon"?2.4:.51)&&ue(nt.id)}let Le=d.measure(he);if(Le&&!b[Le.id]&&!T.has(Le.id)?(ue(Le.id),L=!S&&!Y&&Le.weight>.48,L&&!ye&&(ye=x.clone())):L=!1,L&&ye?(he.copy(ye.position),x.quaternion.copy(ye.quaternion)):ye=null,S||Y||A()&&I>=0){Le?.id==="forest"&&S&&b.forest&&Le.weight>.75&&(b.forest.collide?.(Le.p),he.copy(Le.origin).addScaledVector(Le.p,.001));let nt=d.floor(he,Ze(),b),pt=Le?.id==="forest"?38e-5:Le?.id==="valley"?.0014:re==="hall"?8e-4:.005,wt=Le?.id==="forest"?52e-5:Le?.id==="valley"?83e-5:.0018,At=Y&&X()&&Y.age/Y.duration>.94?32e-5:S?wt:pt;qe(nt+At)}Le=d.measure(he);let Be=Le&&b[Le.id]?Le.weight:0;!k&&S&&b[re]&&((!Le||Le.id!==re)&&(he.copy(lt),Le=d.measure(he)),Be=1);let tt=Be>.5?Le.id:"",et=C!==tt;if(C=tt,H=C||(S?k&&he.distanceTo(k.center)<.3?"hall":he.z>37&&Math.abs(he.x-14)<5?"moon":he.y>2.2?"flight":"":Oe),Be<1&&k&&k.draw(xe,x,_e),Be>0&&Le){Be<1&&d.save();let nt=d.project(Le,x),pt=b[Le.id];Le.id==="valley"?pt.draw(xe,0,_e,nt):pt.draw(xe,S?.63:X()?$:Le.id==="forest"?Ai((I-67)/14,0,1):Ai((I-157)/11,0,1),0,0,W,nt),Be<1&&d.paint(Be)}et&&z();let Qe=k&&!C?v.draw(k,re,xe,!G&&!S||o):v.clear();return S?(C==="valley"?"河谷":C==="forest"?"林间":C==="lagoon"?"环礁":"自由飞行")+"　"+Math.round(he.y*1e3)+" m":Qe&&re==="flight"?"十二峰":Se}let lt=na();function ct(I){G&&!L&&!Y&&!s("detail").open&&($=Ai($+I/we,0,1)),$>=1&&G&&!Y&&(G=!1,z()),Ne(I),Object.assign(_e,{dx:N,dy:ge,pulse:Xe,dt:I}),l.getDrawingBufferSize(E),x.aspect=E.x/E.y;let V=H;if(lt.copy(he),F||w||!S&&X()&&!Y){v.clear(),C=H=F||w?"valley":re;let k=b[C];C==="valley"?Q=k.draw(xe,75+$*96,_e):(k.draw(xe,$,0,0,W),Q=C==="lagoon"?"域论 · 环礁与蓝洞":"山麓森林"),d.toWorld(C,k.cam,x)}else Q=ot(M(),I);V!==H&&z(),s("place").textContent!==Q&&(s("place").textContent=Q),Ee(),p.value=$,N=ge=0,Xe*=Math.exp(-4*I)}function ft(I){if(!Me)return;if(document.hidden){Ue=0,be=requestAnimationFrame(ft);return}let V=Ue?Math.min(.08,(I-Ue)/1e3):0;Ue=I,xe+=V,le++,le%10===0&&h.classList.toggle("idle",(re!=="hall"||U().inside||U().upper)&&G&&!S&&ve.hidden&&!s("detail").open&&I-Re>4400),le>18&&!L&&!s("detail").open&&(pe=V>.047?pe+1:Math.max(0,pe-1),ce=V<.029?ce+1:Math.max(0,ce-6),pe>25&&ae>ie&&(ae=Math.max(ie,ae*.76),Ye(),pe=ce=0),ce>145&&ae<B&&(ae=Math.min(B,ae*1.21),Ye(),pe=ce=0)),ct(V),be=requestAnimationFrame(ft)}function Tt(){v.clear(),Me=!1,L=!1,ye=null,cancelAnimationFrame(be),m.clear(),$e=null,Y=null}function mt(){F=w=S=!1,b.valley?.resume(),N=ge=Xe=0,m.clear()}async function St(I,V,k,Se,Oe){let Le=Me;Le&&(G=!1,z());let Be=["valley","lagoon","forest"].includes(I);if(Be?await Promise.all([K(I,V),Le?de():null]):(V("正在载入群峰、河谷与峡湾"),await de()),I==="blue"&&k()&&await K("lagoon"),I==="hall"&&k()&&(V("正在准备数学庇护所 · 01B 报告厅"),await b.world.prepareHall()),!k())return;let tt=Le?x.clone():null;Tt(),mt(),te=Le&&fe<0?W:null,De=0,Ae=xe,re=I,H=I,C=Be?I:"",ve.hidden=!0,s("clock").hidden=!1,h.classList.remove("clean"),me.innerHTML="",Be||b.world.select(I),$=0,G=!o,!Le&&I==="valley"&&new URLSearchParams(location.search).get("view")==="river"&&(fe<0&&(W=12.8),b.valley.look(b.valley.names.indexOf("分汊正俯")),G=!1,F=!0),(Se!=null||Oe)&&(Se!=null&&($=Se),Oe&&(b.world.toggle(),$=1),G=!1),we=A()?xf-sa[I]:I==="valley"?96:I==="forest"?78:I==="lagoon"?58:Oe?11:24,Ue=le=pe=ce=0,ae=B,Le&&G&&b.world&&(Y=tt),V("正在准备第一帧"),await new Promise(requestAnimationFrame),k()&&(Ve(),Ye(),z(),ct(0),Ve(),Me=!0,be=requestAnimationFrame(ft))}function Ft(){L||w||S||(b.world||ue("world"),b.valley?.resume(),F=!1,Y=null,S=!0,G=!1,_.take(),z())}function tn(){S||w||F?(mt(),Y=b.world&&!o?x.clone():null,G=!0):($>=1&&($=0),G=!G),z()}function zs(I){let V=U();V&&(mt(),V.toggle(I),we=V.inside?11:V.upper?28:24,G=!o,$=o&&(V.inside||V.upper)?1:0,Y=o?null:x.clone(),z())}function R(I){j()&&(mt(),Y=null,F=!0,b.valley.look(I),G=!1,z(),Ve())}function ee(){if(!j())return;let I=b.valley;if(!I.walking&&I.manual&&S&&I.resume(),Y=null,!I.walkMode()){F||I.resume(),e("此处没有可落脚的岸线，请先移近河滩。");return}w=I.walking,F=!1,S=!w,S&&(_.take(),ue("world")),G=!1,z(),Ve()}s("stepper").onclick=ee,s("pause").onclick=tn,s("free").onclick=()=>S||w||F?tn():U()?zs(!0):Ft(),p.oninput=()=>Pe(+p.value),f.onclick=()=>{if(j()){G=!1,z(),n('<small>KROSSÁ　 /　 ICELAND</small><h2>冰岛河谷</h2><div class="stops">'+b.valley.names.map((I,V)=>'<button data-stop="'+V+'"><small>'+String(V+1).padStart(2,"0")+"</small>"+I+"</button>").join("")+"</div><p>切换机位后可拖动环顾。按 F 徒步或起飞，空格返回航线。</p>");for(let I of s("story").querySelectorAll("[data-stop]"))I.onclick=()=>{s("detail").close(),R(+I.dataset.stop)}}else if(H==="moon")G=!1,z(),window.lesson(13);else if(C==="lagoon"&&re!=="blue")G=!1,z(),window.fieldBook();else if(re==="blue")s("jumps").querySelector("[data-go=lagoon]").click();else if(re==="hall")zs(!1);else if(H==="hall")s("jumps").querySelector("[data-go=hall]").click();else if(C==="forest"&&re!=="forest")s("jumps").querySelector("[data-go=forest]").click();else if(C==="forest"){G=!1,z(),n("<small>BOTANY　/　ALGEBRAIC GEOMETRY</small><h2>林间词条</h2>"+Object.entries(wi).map(([I,V])=>`<button class="botany" data-plant="${I}">${V[0]}　<small>${V[1]}</small></button>`).join(""));for(let I of s("story").children)I.dataset.plant&&(I.onclick=()=>{Fe(wi[I.dataset.plant][2]),s("detail").close(),He(I.dataset.plant)})}else s("jumps").querySelector("[data-go=valley]").click()},s("help").onclick=()=>{G=!1,z(),n("<h2>漫游</h2><p>拖动环顾，滚轮进退，空格暂停或回到航线。按 H 隐藏或显示界面，Esc 回到地图。</p><p>点击雪峰旁的书法题字可阅读环的定义、例子和性质。全程可用 W / S 前后，A / D 横移，E / Q 升降，Shift 加速。将视线转向海面，按住 W 即可俯冲。触屏可使用自由飞行按钮。</p><p>在冰岛河谷按数字 1 至 5 切换原版机位，按 F 落地徒步或起飞。“近看”可切换至分汊正俯、浅滩河床、水线、草叶和双瀑潭。</p><p>从云端沿河谷、森林和峡湾飞向海上星带。任何地点都可拖动转向，拖动底部滑杆可停在任意位置。在森林点击植物旁的词条即可阅读。</p>")},c.onpointerdown=I=>{c.setPointerCapture(I.pointerId),$e=[I.clientX,I.clientY]},c.onpointermove=I=>{if(!$e)return;let V=I.clientX-$e[0],k=I.clientY-$e[1];!V&&!k||(Ft(),N-=V*.003,ge+=k*.003,$e=[I.clientX,I.clientY])},c.onpointercancel=c.onpointerup=()=>$e=null,c.addEventListener("wheel",I=>{I.preventDefault(),Ft(),Xe=Ai(Xe-I.deltaY*.012,-5,5)},{passive:!1}),addEventListener("keydown",I=>{if(!(!Me||s("detail").open||I.altKey||I.ctrlKey||I.metaKey)){if(j()&&!I.repeat){if(I.code==="KeyF"){I.preventDefault(),ee();return}if(/^Digit[1-5]$/.test(I.code)){R(+I.code.slice(-1)-1);return}}I.code==="Space"&&(I.preventDefault(),I.repeat||tn()),I.code==="KeyH"&&!I.repeat&&h.classList.toggle("clean"),["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ShiftLeft","ShiftRight","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(I.code)&&(I.preventDefault(),Ft(),m.add(I.code))}}),addEventListener("keyup",I=>m.delete(I.code)),addEventListener("blur",()=>{m.clear(),$e=null});for(let I of s("pad").children)I.onpointerdown=V=>{V.preventDefault(),I.setPointerCapture(V.pointerId),Ft(),m.add(I.dataset.key)},I.onpointercancel=I.onpointerup=()=>m.delete(I.dataset.key);return{open:St,stop:Tt,pause(){G=!1,z()}}}export{J2 as create};
