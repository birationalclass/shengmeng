export const quad = `#version 300 es
out vec2 uv;
void main() {
    vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
    uv=p;
    gl_Position=vec4(p*2.-1.,0.,1.);
}`;

export const clouds = `#version 300 es
precision highp float;
precision highp sampler3D;
in vec2 uv;
out vec4 color;
uniform sampler3D volume,parcels;
uniform sampler2D occupied,history;
uniform vec2 resolution;
uniform float clock,frame,blend,detailed;
uniform vec3 light,phase;
uniform bool painting;
uniform sampler2D outlines;
uniform int formCount;
uniform vec4 cloudPose[3],cloudShape[3];
uniform vec3 cloudGrowth[3],convection;
uniform float overturn;

// Camera coordinates in kilometres. Ray parameter is distance along +Z.
uniform vec3 eye,anchor,sourceDir,oldEye;
uniform mat3 basis,axes,oldBasis;
float surfaceZ;
uniform float moonlight;
vec3 localEye,localSun;
const float skyline=.505;
float aspect,metric,viewX;
vec3 sun,wind,solar,fill,base,zenith,horizon,haze;
vec2 N(vec3 p){return textureLod(volume,p,0.).rg-.5;}
float sat(float x){return clamp(x,0.,1.);}
vec3 sq(vec3 c){return c*c;}
float grain(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 grade(vec3 a,vec3 b,vec3 c){return a*light.x+b*light.y+c*light.z;}
void atmosphere(){
    aspect=resolution.x/resolution.y;
    metric=min(1.,aspect);
    viewX=clamp(aspect,1.62,2.1)/aspect;
    sun=normalize(sourceDir);
    localSun=transpose(axes)*sun;
    localEye=transpose(axes)*(eye-anchor);
    wind=vec3(-clock*.014,0.,clock*.008);
    solar=grade(vec3(1.79,1.022,.496),vec3(1.14,1.1,1.033),vec3(1.89,.626,.249));
    fill=grade(vec3(.443,.566,.706),vec3(.433,.596,.748),vec3(.39,.338,.552));
    base=grade(vec3(.162,.239,.351),vec3(.169,.287,.436),vec3(.071,.073,.149));
    zenith=grade(vec3(.055,.211,.395),vec3(.042,.229,.435),vec3(.049,.107,.265));
    horizon=grade(vec3(1.064,.754,.526),vec3(.739,.89,1.01),vec3(1.03,.524,.338));
    haze=grade(vec3(.606,.693,.786),vec3(.716,.834,.925),vec3(.486,.34,.469));
    solar=mix(solar,vec3(.113,.189,.312),moonlight);
    fill=mix(fill,vec3(.192,.266,.413),moonlight);
    base=mix(base,vec3(.079,.115,.217),moonlight);
    haze=mix(haze,vec3(.248,.333,.472),moonlight);
}
vec3 sky(vec3 d,float a){
    float y=max(.0,d.y);
    vec3 c=mix(zenith,horizon,exp(-y*6.4));
    c+=vec3(.04,.076,.107)*smoothstep(.08,.29,y);
    vec3 amber=grade(vec3(1.,.643,.368),vec3(.75,.871,1.),vec3(1.,.286,.079));
    c+=amber*(.176*exp(-a*3.9)+.175*exp(-a*24.));
    c+=vec3(.052,.027,.045)*exp(-abs(y-.148)*13.)*(1.-light.y);
    float ice=0.;
    if(y>.03) {
        // Two bands with different wind directions, blended out at the
        // horizon. Shape follows the same world azimuth when looking back.
        vec2 plane=d.xz/(y+.048);
        vec3 q=vec3(plane.x*.121+clock*.00081,.33,plane.y*.172);
        q.z+=.186*sin(2.69*q.x)+.139*N(q*.76).x+.035*N(q*2.7).x;
        q.x+=.067*N(q*1.71).y;
        float lace=N(q*.627).r+.52*N(q*vec3(1.85,1.,5.8)).x;
        lace+=.26*N(q*vec3(4.1,1.,15.)).x+.129*N(q*vec3(6.3,1.,50.)).x;
        ice=smoothstep(.046,.56,lace)*.44*smoothstep(.04,.265,y);
        vec3 trail=vec3(plane.x*.104-.0007*clock,.14,plane.y*.196);
        trail.z+=.132*N(trail*.48).y+.047*N(trail*1.68).x+.013*N(trail*6.1).y+.18*trail.x;
        float streak=N(trail*vec3(.42,1.,.96)).x+.44*N(trail*vec3(1.6,1.5,3.34)).y;
        streak+=.176*N(trail*vec3(3.4,2.3,14.)).x;
        ice+=.26*smoothstep(.14,.53,streak)*smoothstep(.04,.238,y);
    }
    // Twilight keeps a warm horizon while the high sky cools first.
    float rest=1.-moonlight;
    vec3 nightSky=mix(vec3(.048,.091,.19),vec3(.292,.374,.56),exp(-y*6.));
    nightSky+=.138*exp(-a*3.8)*vec3(.54,.82,1.);
    c=mix(c,nightSky,smoothstep(.0,.98,moonlight));
    c=mix(c,fill*.69+.461*sqrt(solar),ice);
    vec3 l=sq(c)+amber*rest*(.013*exp(-a*2.7)/(a+.014)+.55*exp(-a*30.));
    l+=vec3(.52,.71,1.)*moonlight*.005*exp(-a*5.)/(a+.011);
    l+=mix(vec3(17.,13.,7.),vec3(1.04,1.38,1.76),moonlight)*(1.-smoothstep(.0062,.0081,a));
    if(moonlight>.18 && y>.018){
        // Stable celestial directions with a sparse, sub-pixel point profile.
        vec2 tile=d.xz/(1.+y)*264.;
        vec2 id=floor(tile);
        vec2 st=fract(tile)-.13-.74*vec2(grain(id),grain(id.yx+22.));
        float star=smoothstep(.977,1.,grain(id+vec2(63.,17.)+floor(id.yx*.26)*13.));
        float spread=max(.012,14000./(resolution.y*resolution.y));
        l+=vec3(.74,.85,1.)*(star*.38*exp(-dot(st,st)/spread)*min(1.,.022/spread))
           *smoothstep(.18,.9,moonlight)*smoothstep(.018,.21,y)*(1.-ice);
    }
    return l;
}

// Low stratocumulus and localized updrafts share one advected density
// field. All lengths, including the erosion bandwidth, are in kilometres.
float cell(vec3 p,vec3 center,vec3 axes){
    vec3 q=(p-center)/axes;
    return (1.-length(q))*min(axes.x,axes.z);
}
float deck(vec3 p,float lod,bool detail){
    vec3 q=p+wind;
    q.xz+=vec2(-.186,.092)*p.y;
    vec3 t=vec3(p.x*viewX+.54*wind.x,p.y,p.z+.361*wind.z);
    t.y*=mix(1.28,1.,smoothstep(.35,1.48,aspect));
    t.x-=.22*t.y;
    float c=-10.;
    if(abs(t.z-6.2)<4.2 && abs(t.x)<9.){
        c=cell(t,vec3(-4.12,.08,5.96),vec3(1.45,2.31,1.69));
        c=max(c,cell(t,vec3(-3.26,.26,6.33),vec3(.91,1.12,1.24)));
        c=max(c,cell(t,vec3(-5.38,.81,5.8),vec3(1.26,1.38,1.14)));
        c=max(c,cell(t,vec3(5.32,.05,5.88),vec3(1.64,1.23,1.52)));
        c=max(c,cell(t,vec3(4.68,.27,7.2),vec3(1.08,1.13,1.13)));
    }
    float farField=smoothstep(9.4,19.,length(p.xz));
    float bound=max(c,.48-p.y+farField*1.28);
    if(bound<-.98)return bound+.52;
    // Work in material coordinates. The broad cloud envelope travels with
    // the wind. Air enters from below, rises and bends into the downwind
    // side of the cloud. Sampling further upstream always brings new air.
    vec2 w=N(q*vec3(.047,.019,.058)+vec3(.16,.23,.33));
    float lift=smoothstep(-.18,.37,w.x+.62*w.y);
    float column=dot(w,vec2(.91,.41))+.198*lift;
    float activeAir=max(lift,smoothstep(-.39,.29,c));
    float cap=p.y-column*.63;
    // A steady bend in space gives the rising flow a horizontal component.
    // Keep the deformation bounded regardless of the elapsed time.
    float turn=smoothstep(-.17,.62,cap);
    vec3 stream=q;
    stream.xz-=vec2(.34,-.147)*turn*activeAir;
    stream.y+=(1.-activeAir)*.25*clamp(cap,-.7,1.2);
    vec3 columnFlow=mix(q,stream,.52);
    columnFlow.y-=convection.x;
    vec2 b=N(columnFlow*vec3(.117,.185,.149)+vec3(.03,.25,.041));
    float front=farField*smoothstep(-.03,.58,w.x+.47*w.y);
    float height=column-.206;
    height+=dot(b,vec2(.361,.346))*(.65+lift*.73)+front*(.592+.62*b.y+.412*b.x);
    // The upper bank thins out, revealing a wind-flattened lower deck.
    float channel=smoothstep(.04,.45,-w.y-.55*b.x);
    float layer=min(height-p.y,p.y+.72-channel*.66+.21*w.x);
    layer=max(layer,-1.17-p.y+.38*w.y+.29*b.x);
    float tower=.89*c+dot(w,vec2(.31,.22))+dot(b,vec2(.39,.471));
    // Moving shear fronts travel across the deck. Each independently
    // seeded patch spins up once, breaks downwind and loses cohesion.
    // Trace a sample back through that rotation to the rising cloud bank.
    float wave=-2.;
    if(p.y<1.33 && p.y>-.91 && farField<.9 && overturn>0.){
        const vec2 flow=vec2(.96,-.28);
        const vec2 span=vec2(.28,.96);
        vec2 st=vec2(dot(q.xz,flow),dot(q.xz,span));
        vec2 grid=(st-vec2(-1.592+overturn*.168,2.695))/vec2(2.48,2.66);
        vec2 tile=floor(grid+.5);
        vec2 local=(grid-tile)*vec2(2.48,2.66);
        float seed=fract(dot(tile,vec2(.637,.315))+.196);
        float strength=fract(dot(tile,vec2(.5621,.711))+.933);
        float age=fract(overturn*(.085+.028*strength)+seed);
        float edge=1.-smoothstep(.21,1.27,abs(local.y));
        float life=smoothstep(.015,.318,age)*(1.-smoothstep(.596,.98,age))*smoothstep(0.,1.28,overturn);
        // Below this threshold the cap is outside the erosion band.
        float fade=life*edge*(1.-farField);
        if(fade>.105){
            float top=.065+.093*lift+.128*w.y+.165*strength;
            float x=local.x+(.41-.62*strength)*local.y+.302*w.x+.249*b.y;
            x+=.13*local.y*local.y;
            float y=p.y-top;
            float size=.502+.081*lift+.168*b.x+.175*strength;
            float core=1.-smoothstep(.12,size,length(vec2(x+.112*b.x,(y+.138*b.y)*1.053)));
            float theta=(1.07+3.79*smoothstep(.08,.745,age))*core*edge*(.26+.80*strength);
            float cs=cos(theta),sn=sin(theta);
            vec2 back=vec2(cs*x-sn*y,sn*x+cs*y);
            float feed=.229+.212*w.x+.19*w.y+.165*b.x+.199*b.y;
            float root=(feed-top-back.y)*.68;
            wave=root-(1.-fade)*.68-.132*(1.-strength);
            wave=min(wave,min(.985-abs(local.x),.81-abs(y)));
            if(wave>-.29 && wave<.42){
                vec3 backflow=vec3(back.x,back.y,local.y)+vec3(seed*11.,-overturn*.033,seed*7.);
                vec2 puff=N(backflow*vec3(.358,.414,.36));
                wave+=dot(puff,vec2(.29,.373))*smoothstep(-.29,-.14,wave)*(1.-smoothstep(.28,.42,wave));
            }
            wave=min(wave,1.9*fade-.49);
        }
    }
    float d=max(max(layer,tower),wave);
    if(d<-.29)return d;
    // Wide eddies carry smaller curls with them. The inversion shreds
    // the tops into thin streamers while active cores keep rounded edges.
    float billow=max(lift,smoothstep(-.4,.2,max(tower,wave)));
    q=stream;
    q.y-=convection.y;
    vec3 r=q.zxy*vec3(.36,.324,.378)+vec3(.13,.7,0.);
    r+=vec3(w.y+b.x,b.y-.4*w.x,b.x-b.y)*.083;
    vec2 roll=N(r);
    d+=mix(.164*roll.g+.132*roll.r,.269*roll.g+.136*roll.r,billow);
    if(d>-.168){
        q.y-=convection.z;
        vec3 swirl=vec3(roll.y,-roll.x,roll.x-roll.y)*.074;
        vec2 cotton=textureLod(volume,q*vec3(.82,1.17,.93)+swirl+vec3(.32,0.,.43),lod).rg-.5;
        d+=dot(cotton,vec2(.101,.129))*(mix(.73,1.24,billow)+.54*smoothstep(-.18,.07,wave));
        if(detail && d>-.096){
            vec3 u=q.yzx*vec3(3.75,2.72,2.6)-vec3(.0,.003*clock,.2)+1.64*swirl.yzx;
            vec2 tuft=textureLod(volume,u,lod).rg-.5;
            d+=.061*tuft.g+.064*tuft.r;
            if(lod<1.6){
                vec2 tip=N(q*vec3(9.7,13.7,10.6)+vec3(.0,.0,.43));
                d+=.033*tip.r+.029*tip.g;
                if(lod<.5)d+=N(q.zxy*33.3).x*.013;
            }
        }
    }
    return d;
}
// Lift a closed curve from the cloud deck. A signed cross-section and true
// out-of-plane distance make a round tube with a flyable central opening.
// Condensing water is part of both the camera and the sun integrals.
float formation(vec3 p,float d,bool fine,vec4 pose,vec4 shape,vec3 stage){
    vec3 v=(p-pose.xyz)/pose.w;
    float dist=dot(v,v);
    if(dist>1.85)return fine?max(d,(1.145-sqrt(dist))*pose.w):d;
    vec3 u=vec3(dot(v.xz,shape.xy),v.y,dot(v.xz,vec2(-shape.y,shape.x)));
    if(fine)d=max(d,min(-.145,(.41-abs(u.z))*pose.w));
    if(abs(u.z)>.57)return d;
    float growth=stage.x;
    vec3 w=v+wind/pose.w;
    w.y-=.03*clock;
    vec2 swell=N(w*.51);
    u.xy+=swell*.076;
    u.z+=.063*swell.y;
    if(max(abs(u.x),abs(u.y))>1.24)return d;
    vec2 st=.5+u.xy*.4;
    st.y=(st.y+shape.z)*stage.z;
    float R=shape.w;
    float edge=R-(textureLod(outlines,st,0.).r-.5)*.8;
    float body=R-length(vec2(edge,.79*u.z));
    body=min(body,2.5*growth-1.23-u.y+.069*swell.x);
    // Smaller trailing updrafts support the rising outline, then detach.
    float stem=.142-length(vec2(u.x+u.y*.13,u.z));
    stem=min(stem,min(1.22+u.y,-.66-u.y))-.42*smoothstep(.53,.985,growth);
    body=max(body,stem);
    body-=.38*(1.-stage.y);
    if(body<-.184)return d;
    vec2 curl=N(w.zxy*1.48+vec3(.24,0.,.002*clock));
    body+=dot(swell,vec2(.084,.108))+dot(curl,vec2(.068,.102));
    if(fine && body>-.099){
        vec2 tuft=N(w*4.91+.108*curl.xyy);
        body+=.04*tuft.x+.051*tuft.y+.025*N(w.yzx*14.5).x;
    }
    return max(d,body*max(1.44,2.*pose.w));
}
float sampleCloud(vec3 p,float lod,bool fine){
    float d=deck(p,lod,fine);
    for(int i=0;i<3;i++){
        if(i>=formCount)break;
        d=formation(p,d,fine,cloudPose[i],cloudShape[i],cloudGrowth[i]);
    }
    return d;
}
float solarPath(vec3 p,float j){
    float mass=0.,stepSize=.0081;
    for(int i=0;i<10;i++){
        vec3 s=p+sun*stepSize*(1.23+.63*j);
        float d=sampleCloud(s,.45,false);
        mass+=sat(d*12.+.149)*stepSize;
        stepSize*=2.02;
    }
    return mass*38.4;
}
vec3 aerial(vec3 c,float depth,float a){
    // Blue skylight fills shadowed gaps. A warmer aerosol lobe dominates
    // the far horizon, reducing contrast gradually along the line of sight.
    float fog=1.-exp(-depth*(.023+.0039*min(14.,depth)));
    vec3 gold=solar*exp(-a*4.7);
    vec3 air=mix(sq(haze),sq(horizon)*.87,smoothstep(12.,34.,depth)*.72*(1.-moonlight));
    return mix(c,air+gold*.64,fog)+gold*(1.-exp(-depth*.108))*.29;
}
// A short stratified integral of sunlit haze. A droplet scatters toward
// the camera only if the solar ray actually clears the intervening puffs.
float airLight(vec3 dir,float j) {
    if(!painting || detailed>1.35 || dot(localEye,localEye)>.0001 || localSun.z<.18)return 1.;
    vec2 s=localSun.xy/localSun.z;
    float visibility=0.;
    for(int i=0;i<14;i++){
        float t=(float(i)+j)/15.2;
        vec2 ray=mix(s,dir.xy,t);
        vec2 xy=vec2(.5,1.-skyline)+ray/vec2(aspect,-1.);
        if(any(greaterThan(abs(xy-.5),vec2(.5)))||textureLod(occupied,xy,0.).r<.01){
            visibility+=1.;
        }else{
            float mass=0.;
            for(int k=0;k<7;k++){
                float v=(float(k)+fract(.618*float(i)+j))/7.;
                float z=(v-.5)*.205*metric;
                vec2 pos=(ray+z*s)/(1.+z);
                vec2 actual=vec2(.5,1.-skyline)+pos/vec2(aspect,-1.);
                mass+=textureLod(parcels,vec3(actual,.5+z/(.34*metric)),0.).x;
            }
            visibility+=exp(-mass*2.36);
        }
    }
    return visibility/14.;
}
// New condensate is sampled in a separate near-field volume. No subtraction
// is made from the cloud deck or the sky. A second light march self-shadows it.
float water(vec3 p,bool full) {
    vec3 q=p;
    vec3 tc=vec3(.5+q.x/(aspect*p.z),1.-skyline-q.y/p.z,.5+(q.z-1.)/(.34*metric));
    if(any(greaterThan(abs(tc-.5),vec3(.5)))) return 0.;
    // At the drawing viewpoint the ray's entire footprint was tested by
    // sea(). Only an off-axis flight needs per-sample coverage tests.
    if(dot(localEye,localEye)>=1.e-9 && textureLod(occupied,tc.xy,0.).r<.001)return 0.;
    vec3 curl=(q+wind*.41)/metric;
    vec2 a=N(curl*2.35+vec3(.5,.23,clock*.009));
    vec2 b=N(curl.zxy*6.95-vec3(.18,clock*.014,.48));
    vec2 eddy=a*.026+b*.012;
    tc.xy+=eddy*metric/vec2(aspect,1.);
    tc.z+=(b.g+a.x)*.034;
    float mass=textureLod(parcels,tc,0.).r;
    if(mass<.006)return 0.;
    float h=mass;
    h+=.37*a.y+.39*b.y+.16*b.x;
    if(full){
        vec2 tuft=N(curl.yzx*18.23+vec3(.14,.058*clock,.43));
        h+=.249*tuft.g+.185*tuft.r;
        h+=.151*N(curl*48.5+vec3(.0,.25,.073*clock)).x;
        h+=.089*N(curl.yzx*107.5+vec3(.17,.21,.137*clock)).y;
    }
    return smoothstep(.114,.651,h)*smoothstep(.004,.094,mass);
}
float parcelShadow(vec3 p,float j){
    float t=.003;
    float optical=0.;
    for(int k=0;k<8;k++){
        vec3 x=p+localSun*t*(1.08+.72*j)*metric;
        optical+=water(x,false)*t;
        t*=1.64;
    }
    return optical*105.;
}

// Ray/box test in the coordinates of the moment a drawing was placed.
// In flight we can see the original volume from either side, or from within.
vec2 span(vec3 dir) {
    vec3 box=vec3(.59*aspect,.6,.17*metric);
    vec3 inv=1./mix(dir,vec3(.000001),lessThan(abs(dir),vec3(.000001)));
    vec3 h=(vec3(0.,0.,1.)-localEye)*inv;
    vec3 r=box*abs(inv), u=h-r, v=h+r;
    return vec2(max(.0001,max(u.x,max(u.y,u.z))),min(v.x,min(v.y,v.z)));
}
vec4 gather(vec3 dir,float a,float j,vec2 segment){
    float trans=1.;
    vec3 radiance=vec3(0.);
    float gain=length(dir);
    float ds=max(.0033*max(.77,detailed)*metric/gain,(segment.y-segment.x)/136.);
    float phase=.94+1.69*exp(-a*4.)+2.*exp(-a*10.);
    for(int k=0;k<136;k++){
        float s=segment.x+(float(k)+j)*ds;
        if(s>segment.y||trans<.004)break;
        vec3 p=localEye+dir*s;
        float rho=water(p,true);
        if(rho<.001)continue;
        float tau=parcelShadow(p,fract(j+float(k)*.38196));
        float opacity=1.-exp(-rho*ds*gain*144./metric);
        float skyFacing=water(p+metric*vec3(0.,.022,-.007),false);
        float ambientOcclusion=sat(.46*skyFacing+.54*water(p+metric*vec3(.004,.009,-.006),false));
        vec3 diffuse=sq(fill)*(.297+.71*(1.-ambientOcclusion))+.012;
        float scatter=phase*exp(-tau*1.12)+.484*exp(-tau*.22)+.175*exp(-tau*.057);
        vec3 source=diffuse+solar*scatter*(1.-.45*exp(-rho*5.));
        radiance+=source*opacity*trans;
        trans*=1.-opacity;
    }
    return vec4(radiance,trans);
}
vec3 sea(vec3 dir,float a,float j,vec3 behind){
    vec3 local=transpose(axes)*dir;
    vec2 zone=vec2(40.,-1.);
    bool fixedEye=dot(localEye,localEye)<1.e-9;
    if(painting){
        vec2 at=vec2(uv.x,1.-uv.y);
        if(fixedEye && any(notEqual(basis[2],axes[2]))){
            at=vec2(.5,1.-skyline)+local.xy/(vec2(aspect,-1.)*max(.00001,local.z));
        }
        if(!fixedEye || (local.z>0. && textureLod(occupied,at,0.).r>.01))zone=span(local);
    }
    bool pending=zone.x<zone.y && zone.x<30.;
    float t=.001+j*.0058;
    float trans=1.,depth=0.;
    vec3 sum=vec3(0.);
    float beam=.49+1.22*exp(-a*3.8)+4.3*exp(-a*12.6);
    float scale=length(dir);
    float sampleT=-1.,sampleDepth=0.,sampleCover=0.;
    for(int k=0;k<158;k++){
        if(t>38. || trans<.006)break;
        if(pending && t>=zone.x) {
            vec4 fog=gather(local,a,j,zone);
            sum+=trans*fog.rgb;
            depth+=trans*(1.-fog.a)*.5*(zone.x+zone.y);
            trans*=fog.a;
            pending=false;
            if(trans<.006)break;
        }
        vec3 p=eye+t*dir;
        if(!pending && p.y>4.69 && dir.y>=0.)break;
        float dt=(.0058+.00405*t)*detailed;
        float lod=max(.0,log2(t*.153));
        float d=sampleCloud(p,lod,true);
        float rho=smoothstep(-.019,.117,d);
        if(rho>.0007){
            // Adjacent samples along a near ray share an incident-light
            // estimate over a distance shorter than the first shadow step.
            bool reuse=detailed>=1. && (k&1)!=0 && t-sampleT<.010 && t<1.1;
            float depthL=reuse?sampleDepth:solarPath(p,fract(j+float(k)*.38197));
            float nearEye=smoothstep(.0,.32,t*scale);
            float thickness=rho*dt*scale*mix(8.,52.,nearEye);
            float high=sat((p.y+.51)*.63+.17);
            float cover=sampleCover;
            if(!reuse){
                cover=smoothstep(-.07,.14,sampleCloud(p+vec3(-.004,.05,.006),1.,false));
                cover+=smoothstep(-.1,.15,sampleCloud(p+vec3(.042,.397,-.061),1.,false))*.74;
                sampleT=t; sampleDepth=depthL; sampleCover=cover;
            }
            float openSky=exp(-cover*.82);
            vec3 indirect=sq(mix(base,fill,high))*(.212+.61*openSky);
            // Forward scattering is strongly directional. At depth it gives
            // way to diffuse light from successive scattering events.
            float diffuse=.514*exp(-depthL*.19)+.152*exp(-depthL*.046);
            float phaseLight=beam*exp(-depthL*1.04);
            float powder=1.-.46*exp(-rho*5.1);
            vec3 L=indirect+solar*(phaseLight*powder+diffuse*(.404+.596*openSky));
            L+=sq(fill)*(.61*(1.-nearEye)*smoothstep(1.,8.,depthL));
            float weight=trans*(1.-exp(-thickness));
            sum+=L*weight;
            depth+=t*weight;
            trans-=weight;
        }
        float skip=clamp((-d-.022)*.36,0.,.225+.036*t);
        t+=(dt+skip)*(.9+.2*fract(j+float(k)*.75487766));
        if(pending)t=min(t,zone.x);
    }
    surfaceZ=depth+38.*trans;
    if(trans>.999)return behind;
    float distance=depth/(1.-trans);
    vec3 lit=aerial(sum/(1.-trans),distance*scale,a);
    // Scattering in the clear volume between the tops and the observer.
    if(a<1.1 && detailed<1.3 && distance>1.){
        float vis=0.;
        for(int i=0;i<7;i++){
            vec3 p=eye+dir*distance*((float(i)+j)/7.);
            float amount=sampleCloud(p+sun*(.37+.59*float(i)),1.,false);
            vis+=1.-smoothstep(-.063,.143,amount);
        }
        lit+=solar*exp(-a*4.06)*(.015*vis)*smoothstep(1.,8.,distance);
    }
    return mix(lit,behind,trans);
}
void main(){
    atmosphere();
    float noise=grain(gl_FragCoord.xy+floor(frame*.25)*vec2(18.12,5.693));
    float j=fract(noise+.618033989*frame);
    vec2 jitter=fract(vec2(frame*.75487766,frame*.5698403)+noise)-.5;
    vec2 offset=phase.z<.5 ? jitter*phase.z+phase.xy : jitter*.89;
    vec2 xy=(uv+offset/resolution-vec2(.5,skyline))*vec2(aspect,1.);
    vec3 dir=basis*vec3(xy,1.);
    vec3 ray=normalize(dir);
    float a=length(ray-sun);
    vec3 c=sky(ray,a);
    c=sea(dir,a,j,c);
    c=max(c-vec3(.006),vec3(0.));
    float glint=exp(-a*5.3)*(1.-light.y);
    float scattered=airLight(transpose(axes)*dir,j);
    c+=glint*solar*.077*scattered;
    c+=solar*.012*exp(-a*1.93)*scattered;
    vec3 rgb=sqrt(c);
    rgb*=mix(vec3(.96,.987,1.025),vec3(1.046,1.008,.973),smoothstep(.13,1.1,rgb.r))*(1.-light.y)+vec3(light.y);
    vec3 shoulder=max(rgb-.767,vec3(.0));
    rgb=min(rgb,vec3(.767))+.247*(1.-exp(-shoulder*3.99));
    rgb=clamp(rgb+(.5-noise)*.004,0.,1.);
    // Match the same world position in the last exposure. Reject history
    // at silhouette changes rather than dragging distant clouds into view.
    vec2 previous=uv;
    float alpha=blend;
    bool moved=any(notEqual(eye,oldEye))||any(notEqual(basis[2],oldBasis[2]));
    if(moved && blend<1.){
        vec3 v=basis*vec3((uv-vec2(.5,skyline))*vec2(aspect,1.),1.);
        vec3 past=transpose(oldBasis)*(eye-oldEye+v*surfaceZ);
        previous=vec2(.5,skyline)+(past.xy/vec2(aspect,1.))/max(.00001,past.z);
        if(past.z<.001 || any(greaterThan(abs(previous-.5),vec2(.5))))alpha=1.;
        else{
            float depth=exp2(texture(history,previous).a*10.)-1.;
            depth*=.04;
            float delta=abs(past.z-depth)/max(.2,past.z);
            // Sparse wisps alternate between short and long rays. Their
            // projection barely moves at distance, even if depth fluctuates.
            float drift=resolution.y*length(eye-oldEye)*abs(1./past.z-1./max(.05,depth));
            alpha=mix(blend,mix(.36,1.,smoothstep(.42,2.7,drift)),smoothstep(.085,.54,delta));
        }
    }
    vec3 prior=texture(history,previous).rgb;
    color=vec4(mix(prior,rgb,alpha),log2(1.+25.*surfaceZ)*.1);
}`;
export const copy = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform sampler2D source;
void main(){
    vec2 texel=1./vec2(textureSize(source,0));
    vec3 rgb=texture(source,uv).rgb;
    vec3 local=vec3(0.),bloom=vec3(0.);
    for(int i=0;i<4;i++){
        vec2 axis=vec2(i==0?1.:(i==1?-1.:0.),i==2?1.:(i==3?-1.:0.));
        local+=texture(source,uv+axis*texel*1.55).rgb*.25;
        vec3 near=texture(source,uv+axis*texel*3.42).rgb;
        vec3 far=texture(source,uv+axis*texel*8.26).rgb;
        bloom+=max(near-.72,0.)*.18+max(far-.76,0.)*.07;
    }
    // Denoise subpixel shadow samples before a gentle unsharp pass.
    vec3 nearby=vec3(0.);
    for(int i=0;i<4;i++){
        vec2 diagonal=vec2(i<2?-1.:1.,i%2==0?1.:-1.);
        nearby+=.25*texture(source,uv+diagonal*texel*.72).rgb;
    }
    rgb=mix(rgb,nearby,.51);
    rgb+=.42*(rgb-local)+.14*bloom*(1.-rgb);
    float edge=dot(uv-.5,uv-.5);
    rgb*=1.-.158*edge*edge;
    color=vec4(rgb,1.);
}`;

// Resolve an adaptive ray grid into a history buffer at the full output size.
// Each frame moves the grid by a fraction of a ray. At disocclusions, reject
// old samples using optical depth and a neighbourhood colour clamp.
export const resolve = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform sampler2D rays,history;
uniform vec2 offset,texel;
uniform float aspect,blend;
uniform mat3 camera;
uniform vec3 translation;
void main(){
    vec2 q=uv-offset;
    vec4 mid=texture(rays,q);
    vec3 left=texture(rays,q-vec2(texel.x,0.)).rgb;
    vec3 right=texture(rays,q+vec2(texel.x,0.)).rgb;
    vec3 down=texture(rays,q-vec2(0.,texel.y)).rgb;
    vec3 up=texture(rays,q+vec2(0.,texel.y)).rgb;
    vec3 avg=(left+right+down+up)*.25;
    vec3 cur=mid.rgb+clamp((mid.rgb-avg)*.31,vec3(-.037),vec3(.037));
    vec3 lo=min(min(left,right),min(down,up));
    vec3 hi=max(max(left,right),max(down,up));
    float z=(exp2(10.*mid.a)-1.)*.04;
    vec2 center=vec2(.5,.505);
    vec3 v=vec3((uv-center)*vec2(aspect,1.),1.);
    vec3 past=camera*v*z+translation;
    vec2 pos=center+past.xy/(vec2(aspect,1.)*max(past.z,.00001));
    vec4 old=texture(history,pos);
    float oldZ=(exp2(old.a*10.)-1.)*.04;
    float error=abs(past.z-oldZ)/max(.16,past.z);
    float drift=length(translation)*abs(1./max(.05,past.z)-1./max(.05,oldZ))/texel.y;
    float t=mix(blend,mix(.39,1.,smoothstep(.42,2.7,drift)),smoothstep(.075,.43,error));
    if(any(greaterThan(abs(pos-.5),vec2(.5)))||past.z<.001)t=1.;
    vec3 prior=clamp(old.rgb,min(cur,lo)-.038,max(cur,hi)+.038);
    color=vec4(mix(prior,cur,t),mid.a);
}`;
