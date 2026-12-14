// The camera looks along +Z. Distances and cloud velocities use km and km/s.
export const quad = `#version 300 es
out vec2 uv;
void main() {
    vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
    uv = p;
    gl_Position = vec4(p*2.-1., 0., 1.);
}`;

export const clouds = `#version 300 es
precision highp float;
precision highp sampler3D;
in vec2 uv;
out vec4 color;
uniform sampler3D volume;
uniform sampler2D trail, history, peaks;
uniform vec2 resolution;
uniform float clock, frame, blend, detailed;
uniform vec3 light;
uniform bool painting;
const float horizon = .675;
float aspect, elevation;
vec3 sun, drift, direct, upper, lower, fog, topSky, lowSky;
float sat(float v) { return clamp(v,0.,1.); }
vec3 sq(vec3 c) { return c*c; }
vec2 field(vec3 p) { return textureLod(volume,p,0.).rg-.5; }
float random(vec2 p) { return fract(52.982*fract(dot(p, vec2(.06711056,.00583715)))); }
vec3 grade(vec3 a,vec3 b,vec3 c) { return a*light.x + b*light.y + c*light.z; }
void atmosphere() {
    float sx = min(.39, aspect*.224);
    elevation = dot(light,vec3(.082,.43,.034));
    sun = normalize(vec3(sx,elevation,1.));
    drift = vec3(-.013*clock,0.,.006*clock);
    topSky = grade(vec3(.093,.309,.591),vec3(.105,.358,.685),vec3(.103,.105,.318));
    lowSky = grade(vec3(1.05,.761,.57),vec3(.77,.89,.98),vec3(1.,.489,.34));
    fog = grade(vec3(.763,.743,.822),vec3(.70,.83,.96),vec3(.655,.434,.541));
    direct = grade(vec3(1.63,.824,.336),vec3(1.03,.96,.85),vec3(1.53,.39,.144));
    upper = grade(vec3(.297,.431,.666),vec3(.46,.613,.806),vec3(.324,.265,.49));
    lower = grade(vec3(.049,.126,.265),vec3(.16,.298,.51),vec3(.075,.066,.197));
}
vec3 sky(vec3 d) {
    float y = max(0.,d.y);
    float a = length(d-sun);
    vec3 c = mix(lowSky,topSky,1.-exp(-y*7.26));
    vec3 halo = grade(vec3(1.,.62,.306),vec3(.6,.78,1.),vec3(1.,.281,.123));
    c += halo*(.36*exp(-3.8*a) + .38*exp(-a*19.));
    c += vec3(.102,.079,.052)*exp(-abs(y-.115)*16.);
    // Stretched upper ice clouds, with a sheared, filamentary second octave.
    vec2 plane = d.xz / (y+.014);
    vec3 u = vec3(plane.x*.083 + clock*.00047, .34, plane.y*.094);
    u.z += .186*sin(2.75*u.x) + .114*field(u*.94).r + .037*field(u*2.63).r;
    u.x += .045*field(u*1.5).y;
    float veil = field(u*.68).x+.55*field(u*vec3(1.83,1.,3.36)).x;
    veil += .21*field(u*vec3(5.7,1.,13.7)).x;
    c = mix(c,vec3(1.,.865,.79)+light.y*.15,sat(veil+.035)*.69*smoothstep(.049,.205,y));
    float glow = (1.-light.y)*(.026/(a+.016)+.84*exp(-a*42.));
    vec3 radiance = sq(c) + halo*glow;
    radiance += vec3(14.,11.,6.)*(1.-smoothstep(.013,.0147,a));
    return radiance;
}
// One local disturbance map per brush history, projected back through the cloud.
// The same projection is used on the sun path, so lit rims cast their own shadows.
float stroke(vec2 uv) {
    vec3 noiseP = vec3(uv*vec2(aspect,1.)*3.2,clock*.02);
    vec2 distortion=field(noiseP)*.017+field(noiseP*3.5)*.008+field(noiseP*8.3)*.004;
    distortion*=min(1.,aspect*1.45);
    return textureLod(trail, vec2(uv.x,1.-uv.y)+distortion/vec2(aspect,1.),0.).r;
}
float cut(vec3 p) {
    if (!painting) return 0.;
    vec2 v = vec2(.5,horizon) + (p.xy-vec2(0.,1.24))/(p.z*vec2(aspect,1.));
    return textureLod(trail, vec2(v.x,1.-v.y),0.).r;
}
float bank(vec3 p, float scar, float lod, bool fine) {
    vec3 q = p + drift;
    q.x += p.y*.034;
    vec2 weather = field(q*vec3(.056,.018,.047)+vec3(.13,.25,.36));
    vec2 body = field(q*vec3(.147,.198,.151)+vec3(.0,.2,.1));
    float h = .018 + weather.x*.78 + weather.y*.43;
    h += body.x*.52 + body.y*.54;
    float den = h - p.y;
    if (den < -.29 && scar < .04) return den;
    vec2 billow = field(q.zxy*.49+vec3(.14,.72,-.0009*clock));
    den += billow.y*.221+billow.x*.136;
    if (fine && den > -.162) {
        vec2 wisps = textureLod(volume,q*1.473+vec3(.331,clock*.0021,.74),lod).rg-.5;
        den += wisps.g*.102+wisps.r*.075;
        if(den > -.087) {
            vec2 micro = textureLod(volume,q.yzx*4.85-vec3(.0,.007*clock,.2),lod).rg-.5;
            den += micro.g*.040 + micro.r*.034;
            if (lod<1.) den += field(q*15.7+vec3(.01*clock,0.,.4)).x*.023;
        }
    }
    if (scar > .001) {
        float m = scar + (billow.x*.36+billow.y*.48 + .28*field(q*3.).x)*min(scar*3.,1.);
        den += .104*smoothstep(-.025,.18,m)*(1.-smoothstep(.18,.46,m));
        den -= .358*smoothstep(.10,1.25,m);
    }
    return den;
}
float sunDepth(vec3 p, float j) {
    float optical = 0., stepSun=.016, t = stepSun*(.35+.6*j);
    for(int i=0;i<8;i++) {
        vec3 s = p+sun*t;
        float d = bank(s,0.,0.,false) - .066*cut(s);
        optical += sat(d*8.2+.029)*stepSun;
        t += stepSun*1.54;
        stepSun *= 1.93;
    }
    return optical*24.;
}
vec3 air(vec3 c, float t, float a) {
    float haze = 1.-exp(-max(t-1.72,0.)*.055);
    vec3 glow = direct*exp(-a*5.6);
    return mix(c,sq(fog)+glow*.6,haze) + glow*(1.-exp(-t*.102))*.58;
}
void main() {
    aspect = resolution.x/resolution.y;
    atmosphere();
    float r = random(gl_FragCoord.xy);
    float j = fract(r+frame*.61803399);
    vec2 xy=(uv-vec2(.5,horizon))*vec2(aspect,1.);
    vec3 rd=normalize(vec3(xy,1.));
    float a=length(rd-sun);
    vec3 bg=sky(rd);
    float end=39.;
    float slope = (xy.y+.036)*mix(1.57,1.01,smoothstep(.35,1.34,aspect));
    float mountainX = xy.x*clamp(aspect,1.48,3.1)/aspect;
    if(abs(slope)<.199 && abs(mountainX)<1.6) {
        vec3 ridge=textureLod(peaks,vec2(.5+mountainX/3.2,.5-slope/.4),0.).rgb;
        if(ridge.r<.982) {
            end = (ridge.r*37.+7.3)/rd.z;
            vec3 rock = mix(vec3(.115,.174,.31),upper*.96,ridge.b);
            vec3 mountain = sq(rock)+direct*max(0.,ridge.g-.25)*(.26+1.56*ridge.b);
            bg=air(mountain,end*.51,a);
            bg+=sq(fog)*.21*smoothstep(.0,.132,-xy.y);
        }
    }
    vec3 ro=vec3(0.,1.24,0.);
    float scar = painting ? stroke(uv):0.;
    if(rd.y<-.004) {
        float distanceToLayer=(ro.y-.79)/-rd.y;
        float t=distanceToLayer+j*(.018+.009*distanceToLayer);
        float trans=1.;
        vec3 scatter=vec3(0.);
        float weight=0.;
        float forward=.53+1.37*exp(-a*3.8)+2.58*exp(-a*10.);
        for(int k=0;k<132;k++) {
            if(t>=end || trans<.009) break;
            vec3 p=ro+rd*t;
            float ds=(.007+.0058*t)*detailed;
            float lod=max(0.,log2(t*.14));
            float d=bank(p,scar,lod,true);
            float rho=smoothstep(-.014,.137,d);
            if(rho>.001) {
                float shadow=sunDepth(p,fract(j+float(k)*.38196));
                float od=rho*ds*34.;
                float occ=sat((p.y+.42)*1.32 - rho*.11 - scar*.23);
                vec3 amb=sq(mix(lower,upper,occ*.83+.17));
                float lip = smoothstep(.015,.24,scar)*(1.-smoothstep(.24,.62,scar));
                amb += sq(upper)*scar*.17;
                // Single forward lobe and a broader multiply scattered component.
                float beam=exp(-shadow*1.21)*forward;
                float multiple=.39*exp(-shadow*.19)+.096*exp(-shadow*.056);
                float powder=1.-.49*exp(-rho*5.);
                vec3 radiance=amb + direct*(beam+multiple+lip*(.18+.27*exp(-shadow*.15)))*powder*exp(-scar*1.4);
                float opacity=1.-exp(-od);
                scatter += trans*opacity*radiance;
                weight += trans*opacity*t;
                trans *= 1.-opacity;
            }
            t+=ds+min(max(-d-.019,0.)*.335,.125+.036*t);
        }
        if(trans<.999) {
            float opacity=1.-trans;
            float depth=weight/opacity;
            vec3 cloud=air(scatter/opacity,depth,a);
            // A short integration through the gap above the cloud tops picks
            // up the shadow of upwind towers in the thin sunlit haze.
            float visible=0.;
            if (a<.95 && detailed<1.3) {
                for(int n=0;n<5;n++) {
                    vec3 mist=ro+rd*depth*(.57+.086*(float(n)+j));
                    vec3 lit=mist+sun*(.32+.43*float(n));
                    visible+=1.-smoothstep(-.075,.068,bank(lit,0.,0.,false));
                }
                float shaft=exp(-a*4.5)*smoothstep(1.,6.,depth);
                cloud+=direct*shaft*(visible-.97)*.039;
            }
            cloud *= 1.-.28*smoothstep(.08,1.,scar);
            bg=mix(bg,cloud,opacity);
        }
    }
    // Above the bank the brush leaves a narrow condensation trail.
    if(scar>.01 && xy.y<-.013) {
        float lip=smoothstep(.02,.24,scar)*(1.-smoothstep(.24,.56,scar));
        vec3 depthColor=sq(upper)*.61;
        depthColor+=sq(upper)*.48*field(vec3(xy*10.,clock*.015)).x;
        bg=mix(bg,depthColor,.59*scar*smoothstep(-.176,-.019,xy.y));
        bg+=direct*.095*lip;
    }
    if(scar>.01 && xy.y>-.105){
        float mist=field(vec3(xy*12.,clock*.023)).g;
        vec3 vapor = mix(upper,vec3(1.,.969,.91),.81+mist*.49);
        float weight = smoothstep(-.048,-.004,xy.y)*sat(scar*(.73+mist));
        bg=mix(bg,sq(vapor),weight);
    }
    // A soft shoulder retains hue in sunlit mist.
    vec3 c=sqrt(max(bg,vec3(0.)));
    vec3 bright=max(c-.8,vec3(0.));
    c=min(c,vec3(.8))+.22*(1.-exp(-bright*4.5));
    c=clamp(c+(.5-r)*.006,0.,1.);
    color=vec4(mix(texture(history,uv).rgb,c,blend),1.);
}`;
export const copy = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform sampler2D source;
void main() { color=texture(source,uv); }`;
