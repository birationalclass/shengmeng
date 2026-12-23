export default function prefab(T){const module={exports:{}},require=()=>T;
var Ke=Object.create;var Ut=Object.defineProperty;var $e=Object.getOwnPropertyDescriptor;var Je=Object.getOwnPropertyNames;var Qe=Object.getPrototypeOf,to=Object.prototype.hasOwnProperty;var eo=(r,t)=>{for(var s in t)Ut(r,s,{get:t[s],enumerable:!0})},se=(r,t,s,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let u of Je(t))!to.call(r,u)&&u!==s&&Ut(r,u,{get:()=>t[u],enumerable:!(o=$e(t,u))||o.enumerable});return r};var ct=(r,t,s)=>(s=r!=null?Ke(Qe(r)):{},se(t||!r||!r.__esModule?Ut(s,"default",{value:r,enumerable:!0}):s,r)),oo=r=>se(Ut({},"__esModule",{value:!0}),r);var Wo={};eo(Wo,{krossa:()=>Eo});module.exports=oo(Wo);var K=ct(require("three"));var gt=ct(require("three"));var Wt=`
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
`,ie=`
  float turbulence(vec2 p){
    return textureLod(clouds,p,0.).r;
  }
`+Wt+`
  vec3 fogBank(vec3 c, vec3 ray, float d) {
    return fogBank(c,ray,d,vec3(.421,.474,.526));
  }
`;function ce(r,t,s){let o=new gt.Mesh(new gt.SphereGeometry(10800,48,32),new gt.ShaderMaterial({side:gt.BackSide,depthWrite:!1,uniforms:{...s.uniforms,t},vertexShader:`varying vec3 ray;
      void main(){
        ray=position;
        vec4 clip=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_Position=clip.xyww;
      }`,fragmentShader:`
  uniform float t;
  varying vec3 ray;
  ${s.glsl}
  float cloudNoise(vec2 p){
    vec2 cell=floor(p),f=fract(p);
    vec4 h=fract((dot(cell,vec2(1.,113.))+vec4(0.,1.,113.,114.))*.1031);
    h*=h+33.33;
    h=fract(h*(h+h));
    f=f*f*(3.-2.*f);
    return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);
  }
  float turbulence(vec2 p){
    return .66*cloudNoise(4.*p)+.34*cloudNoise(8.*p+3.7);
  }
  ${Wt}
  void main(){
    vec3 n=normalize(ray);
    vec3 c=sRGBTransferEOTF(vec4(worldSky(n),1.)).rgb;
    vec3 fogLight=sRGBTransferEOTF(vec4(worldHaze(n),1.)).rgb;
    gl_FragColor=vec4(fogBank(c,n,4600.,fogLight),1.);
    #include <colorspace_fragment>
  }`}));return o.renderOrder=100,o.frustumCulled=!1,r.add(o),(u,l)=>{t.value=u,o.position.copy(l.position)}}var Y=ct(require("three"));var q=ct(require("three")),le=102.4,dt=512;function Xt(r){let t=r|0;return()=>((t=Math.imul(1664525,t)+1013904223|0)>>>0)/4294967296}var Dt=q.MathUtils.smoothstep;function ao(){let r=Xt(14087),t=Float32Array.from({length:65536},r);function s(i,p){let d=Math.floor(i),v=Math.floor(p),c=d&255,e=v&255,n=d+1&255,f=v+1&255,a=(i-d)**2*(3-2*(i-d)),m=(p-v)**2*(3-2*(p-v));return(1-m)*((1-a)*t[256*e+c]+a*t[256*e+n])+m*((1-a)*t[256*f+c]+a*t[256*f+n])}let o=new Uint8Array(dt*dt*4),u=i=>Math.round(255*Math.min(1,Math.max(0,i)));for(let i=0;i<dt;i++)for(let p=0;p<dt;p++){let d=(p+.5)*le/dt-51.2,v=(i+.5)*le/dt-51.2,c=d+.24*v,e=v-.11*d,n=s(c*.062+7,e*.086),f=s(c*.22,e*.44+2),a=s(c*1.05,e*.72),m=e+1.74*f+.52*a+1.85*n,h=s(c*.081+13,(e+.95*n+.57*f+.13*a)*.83),b=s(c*.42+4,m*1.61+35),g=s(c*.099+54,e*.22+72),x=Dt(.27*n+.19*g+.43*h+.11*a,.235,.723),y=.1*n+.14*f+.35*h+.11*a+.13*b+.17*s(d*2.29,v*2.37),T=Dt(y,.246,.692),S=Dt(.37*s(c*.055,e*.063+3)+.15*g+.41*h+.07*b,.24,.77),w=4*(p+dt*i);o[w]=u(T),o[w+1]=u(.06+.87*x+.13*(b-.5)),o[w+2]=u(S),o[w+3]=u(.56*f+.3*a+.14*b)}let l=new q.DataTexture(o,dt,dt);return l.wrapS=l.wrapT=q.RepeatWrapping,l.magFilter=q.LinearFilter,l.minFilter=q.LinearMipmapLinearFilter,l.generateMipmaps=!0,l.needsUpdate=!0,l}var Ht=`
  uniform sampler2D stand;
  uniform float windClock;
  vec4 standAt(vec2 p){
    return textureLod(stand, p*vec2(1.,-1.)/102.4+.5,0.);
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
`;function no(r,t,s,o){let u=Xt(s),l=[],i=[],p=[],d=[];for(let c=0;c<t;c++){let e=c*2.399963+u()*.95,n=Math.cos(e),f=Math.sin(e),a=Math.sqrt(u()),m=.14+.185*u()+.084*(1-a),h=u()<.071,b=h?.345+u()*.109:m,g=h?.04+u()*.24:.11+.33*u()+.48*a*a,x=h?.025:.032+.33*a*a+.22*u(),y=(u()-.5)*2.9,T=(u()-.5)*1.14,S=(h?81e-5:.0022+.0021*u())*o,w=h?.99:u(),C=.68+.57*u(),A=n*a*.068*o,z=f*a*.068*o,M=l.length/3;for(let D=0;D<=r;D++){let k=D/r,B=b*g*k*(.16+.84*k),U=e+T*k*k,P=A+Math.cos(U)*B,_=z+Math.sin(U)*B,F=b*(k-x*k*k*k*k)-.019*(1-k),j=U+y*k,L=S*(.91+.28*Math.sin(3.8*k))*(1-.56*k);h&&(L=S*(.76+1.95*Dt(k,.72,.83)));for(let O of D===r?[0]:[-1,1])l.push(P,F,_),i.push(k,w,C,c*.582),p.push(-Math.sin(j),Math.cos(j),O*L,O);if(D===r)break;let R=M+2*D;d.push(R,R+1,R+2),D<r-1&&d.push(R+1,R+3,R+2)}}let v=new q.BufferGeometry;return v.setAttribute("position",new q.Float32BufferAttribute(l,3)),v.setAttribute("leaf",new q.Float32BufferAttribute(i,4)),v.setAttribute("edge",new q.Float32BufferAttribute(p,4)),v.setIndex(d),v}var ro=`
  attribute vec4 origin, traits;
  attribute vec4 leaf, edge;
  uniform vec2 fade;
  uniform sampler2D shadeField, clouds;
  uniform float px;
  varying vec3 dye;
  varying vec2 fold;
  #include <fog_pars_vertex>
  ${Ht}
  void main(){
    vec3 root=origin.xyz;
    float d=distance(cameraPosition,root);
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
    vec4 mvPosition=viewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mvPosition;
    #include <fog_vertex>
    float dry=smoothstep(.42,.98,leaf.y*.45+s.g*.62+.20*t);
    float distal=smoothstep(.03,.98,t);
    vec3 green=mix(vec3(.014,.023,.010),vec3(.121,.152,.047),distal);
    vec3 straw=mix(vec3(.033,.030,.012),vec3(.265,.214,.078),distal);
    vec3 c=mix(green,straw,dry);
    vec3 toEye=normalize(cameraPosition-root);
    vec3 sun=normalize(vec3(.76,.79,-.65));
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
`,so=`
  varying vec3 dye;
  varying vec2 fold;
  #include <fog_pars_fragment>
  void main(){
    float ridge=abs(fold.x);
    float slope=clamp(1.-fwidth(fold.x)*.64,0.,1.);
    float blade=1.+slope*(.28*fold.x*fold.y+.21*(1.-smoothstep(.0,.15,ridge))-.10*ridge);
    gl_FragColor=vec4(dye*blade,1.);
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;function io(r,t,s,o,u,l){let[i,p,d,v,c,e,n]=u,f=no(d,v,7021+251*l,n),a=new q.ShaderMaterial({side:q.DoubleSide,fog:!0,vertexShader:ro,fragmentShader:so,uniforms:{...q.UniformsUtils.clone(q.UniformsLib.fog),stand:{value:t.stand},windClock:s,px:o,clouds:t.grassCloud,shadeField:t.grassShade,fade:{value:new q.Vector2(c,e)}}}),m=new Map,h=[],b=Math.floor(i*i*p),g=new q.Group;g.name="Meadow / "+e+" m",r.add(g);function x(w,C){let A=Xt(Math.imul(w,73856093)^Math.imul(C,19349663)^Math.imul(1371+l,5711)),z=h.pop(),M=z?z.geometry:new q.InstancedBufferGeometry,D=Math.round(Math.sqrt(b)),k=Math.ceil(b/D);if(!z){for(let L in f.attributes)M.setAttribute(L,f.attributes[L]);M.setIndex(f.index);for(let L of["origin","traits"])M.setAttribute(L,new q.InstancedBufferAttribute(new Float32Array(k*D*4),4).setUsage(q.DynamicDrawUsage));M.boundingSphere=new q.Sphere}let B=M.attributes.origin,U=M.attributes.traits,P=0,_=1/0,F=-1/0;for(let L=0;L<k*D;L++){let R=(w+(L%D+A())/D)*i,O=(C+((L/D|0)+A())/k)*i,H=t.cover(R,O);if(H<.04||A()>1.16*H)continue;let E=t.height(R,O),W=(t.height(R+.13,O)-E)/.13,V=(t.height(R,O-.13)-E)/.13;if(W*W+V*V>.86)continue;let I=A()*6.283185,Z=Math.sqrt(((R+4)*.6)**2+(O-16.25)**2),J=.82+.18*Dt(Z,.1,.62),et=(.78+.46*A())*(.56+.49*H)*J*(l===4?.63:1);B.setXYZW(P,R,E,-O,et),U.setXYZW(P++,Math.cos(I),Math.sin(I),W,V),_=Math.min(E,_),F=Math.max(E,F)}let j=z||new q.Mesh(M,a);return P?(M.instanceCount=P,B.needsUpdate=U.needsUpdate=!0,M.boundingSphere.center.set((w+.5)*i,(_+F)*.5,-(C+.5)*i),M.boundingSphere.radius=Math.hypot(i*.71,(F-_)*.5)+1.03,g.add(j),j):(h.push(j),null)}let y,T,S=Math.ceil(e/i+.52);return w=>{let C=w.position.x,A=-w.position.z;if(g.visible=w.position.y-t.height(C,A)<e+2,!g.visible)return;let z=Math.floor(C/i),M=Math.floor(A/i);if(!(y===z&&T===M)){y=z,T=M;for(let[D,k]of m){let B=Math.round(D/1e5),U=D-B*1e5;Math.hypot(B-z,U-M)<=e/i+1.42||(k&&(g.remove(k),h.push(k)),m.delete(D))}for(let D=-S;D<=S;D++)for(let k=-S;k<=S;k++){if(Math.hypot(D,k)>e/i+1.42)continue;let B=z+D,U=M+k,P=B*1e5+U;m.has(P)||m.set(P,x(B,U))}}}}function fe(r,t,s){t.stand=ao(),t.grassShade={value:null},t.grassCloud={value:null};let o={value:6e-4},l=[[2,23,8,21,4.6,6.45,1.14],[4,17,6,19,10.8,15.8,1.38],[7,10.6,5,17,23,34,1.98],[14,3.7,3,17,39,65,2.61],[4,27,5,17,6,10.1,1.73]].map((i,p)=>io(r,t,s,o,i,p));return i=>{o.value=2/(Math.max(700,innerHeight)*i.projectionMatrix.elements[5]);for(let p of l)p(i)}}function ft(r,t,s){let o=Math.max(0,Math.min(1,(s-r)/(t-r)));return o*o*(3-2*o)}function he(r,t){let s=ft(-49,-32,t),o=398.4-11.1*s+1.18*Math.sin(t*.51+1),u=Math.hypot((r-o)/(3.48+1.46*s+.57*Math.sin(t*.97)),Math.max(0,-48-t,t+32)*.25),l=Math.hypot((r-399.76-.26*(t+53))/7.35,(t+53)/6.8),i=Math.hypot((r-402.15)/5.9,(t+44.1)/4.73),p=.069*Math.sin(1.19*r+.89*t)+.067*Math.cos(.6*r-1.66*t)+.046*Math.cos(2.34*r+3.19*t),d=Math.min(l,i,u)+p;return{head:.61*ft(-34,-46,t)*(1-ft(1,1.65,d)),r:d}}function ue(r){let{x:t,y:s,w:o,h:u,z:l,bio:i}=r;for(let p=0;p<u;p++){let d=s[p];if(!(d<-64||d>-30))for(let v=0;v<o;v++){let c=t[v];if(c<378||c>411)continue;let e=v+p*o,{head:n,r:f}=he(c,d);if(f>=1.46||l[e]>9)continue;let a=r.water(c)+n,m=a+Math.min(.57,(f-.935)*2.84)+.094*Math.sin(3.1*c-1.93*d),h=(1-ft(1,1.46,f))*(1-ft(6.91,9,l[e]))*ft(-30,-36,d),b=m<l[e]?m:Math.min(m,l[e]+.32*ft(-36,-42,d));l[e]+=(b-l[e])*h,i[4*e]*=ft(.25,.94,l[e]-a),i[4*e+2]=Math.max(i[4*e+2],255*(1-ft(.02,.58,l[e]-a)))}}}function me(r,t,s,o,u){for(let p=0;p<=110;p++)for(let d=0;d<=126;d++){let v=379+d*.25,c=-63+p*.288,e=t.length/3,{head:n,r:f}=he(v,c),[a,m]=r.bank(v),h=(1-ft(.83,1.28,f))*ft(-33,-42,c),b=r.water(v)+n-.079*ft(.16,.004,n);t.push(v,b,-c),s.push(Math.min(3.1,b-r.height(v,c)),h,(c-a)*72/(45+.44*m),(c-a)/m),u.push(0,.21),d*p&&o.push(e-126-2,e-1,e,e-126-2,e,e-126-1)}}var pe=`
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
`;function co(r){let t=[],s=[];for(let o=0;o<r.length-1;o++){let u=r[o]>316&&r[o]<387?.24:r[o]>270?.48:.69,l=r[o]>-150&&r[o]<410?Math.ceil((r[o+1]-r[o])/u):1;for(let i=0;i<l;i++)t.push(o),s.push(i/l)}return t.push(r.length-2),s.push(1),o=>Float32Array.from(t,(u,l)=>o[u]+s[l]*(o[u+1]-o[u]))}function _t(r,t){let s=Math.imul(r,702395091)^Math.imul(t,1052743021);return s=Math.imul(s^s>>>15,1597334677),(s^s>>>13)/2147483648}function Zt(r){return r*r*(3-2*r)}function nt(r){return Zt(Math.max(0,Math.min(1,r)))}function vt(r,t){let s=Math.floor(r),o=Math.floor(t),u=Zt(r-s),l=Zt(t-o);return(1-l)*((1-u)*_t(s,o)+u*_t(s+1,o))+l*((1-u)*_t(s,o+1)+u*_t(s+1,o+1))}function de(r,t,s,o,u,l,i){let p=co(r),d=p(r),v=t,c=p(s),e=p(o),n=p(u),f=d.length,a=v.length,m=new Float32Array(f*a),h=new Uint8Array(4*f*a);for(let b=0,g=0;b<f;b++){let x=d[b];for(;g<r.length-2&&r[g+1]<=x;)g++;let y=(x-r[g])/(r[g+1]-r[g]),T=1-y;for(let S=0;S<a;S++){let w=b+f*S,C=g+S*r.length,A=v[S];m[w]=l[C]*T+l[C+1]*y;for(let R=0;R<4;R++)h[w*4+R]=Math.round(T*i[C*4+R]+y*i[C*4+R+4]);let z=m[w]-c[b],M=A-e[b];if(x<-590||x>840||z<-.45||z>1.7||h[w*4]>126||Math.abs(M)>n[b]*1.38)continue;let D=nt((z+.45)/.4)*nt((1.7-z)/1.08)*nt((129-h[w*4])/110)*nt((1.38-Math.abs(M)/n[b])*5)*nt((x+590)/150)*nt((840-x)/210),k=nt((x-369)/11)*nt((421-x)/11)*nt((A+73)/10)*nt((-20-A)/11),B=M+.19*x+3.4*vt(x*.052,A*.067)+.52*vt(x*.157,A*.18),U=vt(.061*x,.19*B),P=vt(.118*x,.47*B),_=vt(x*.47+A*.14,A*.81-x*.24),F=Math.max(0,1-3.3*Math.abs(P+.32*U)),j=.256*U+.156*P-.157*F*F+.092*_+.059*vt(1.44*x,1.96*A),L=nt((Math.abs(x)-24)/36);if(m[w]+=D*(1-k)*(.48+.52*L)*j,x>316&&x<366&&A>-35&&A<-10){let R=nt((x-316)/17)*nt((366-x)/8),O=-21.56-.166*(x-348)+1.3*vt(.21*x,12)+.47*_+.28*P,H=.88+.38*vt(.24*x,31)+.042*Math.max(0,x-345),E=(A-O)/H,W=Math.min(0,c[b]-.089+.094*P+.098*_-m[w]);m[w]+=R*W*nt(1.22-(E>0?.4:.57)*Math.abs(E));let V=(A+26.75-.103*(x-348)+.71*vt(x*.24,18)+.23*_)/1.38;m[w]-=R*D*(.35+.12*P)*nt(1-.62*Math.abs(V))}}}return{x:d,y:v,stage:c,riverY:e,radius:n,z:m,bio:h,w:f,h:a}}function ve(r){let t=8,[s,o]=new Uint32Array(r.buffer,r.byteOffset,2);function u(g){let x=new Float32Array(r.buffer,r.byteOffset+t,g);return t+=4*g,x}if(r.length!==8+4*(s*4+o+s*o*2))throw Error("地形数据不完整");let{x:l,y:i,z:p,bio:d,w:v,h:c,stage:e,riverY:n,radius:f}=de(u(s),u(o),u(s),u(s),u(s),u(s*o),r.subarray(t));function a(g,x){let y=0,T=g.length-1;for(;T>y+1;){let S=y+T>>1;g[S]>x?T=S:y=S}return y+Math.min(.999999,Math.max(0,(x-g[y])/(g[T]-g[y])))}function m(g,x,y){let T=a(l,g),S=a(i,x),w=T|0,C=S|0,A=w+C*v;T-=w,S-=C;let z=y?d:p,M=y?4:1;A*=M;let D=A+M,k=A+v*M,B=T+S<1?z[A]*(1-T-S)+z[D]*T+z[k]*S:z[k]*(1-T)+z[D]*(1-S)+z[k+M]*(T+S-1);return y?B/255:B}function h(g,x){let y=x|0;return g[y]+(g[y+1]-g[y])*(x-y)}let b={x:l,y:i,z:p,bio:d,w:v,h:c,stage:e,rocks:[],height:(g,x)=>m(g,x,!1),cover:(g,x)=>m(g,x,!0),water:g=>h(e,a(l,g)),bank:g=>{let x=a(l,g);return[h(n,x),h(f,x)]}};return ue(b),b}function lo(){let t=new Float32Array(262144),s=1743;for(let i=4;i<=256;i*=2){let p=Float32Array.from({length:i*i},()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296-.5);for(let d=0;d<512;d++)for(let v=0;v<512;v++){let c=v*i/512,e=d*i/512,n=c|0,f=e|0,a=(n+1)%i,m=(f+1)%i;c-=n,e-=f,c*=c*(3-2*c),e*=e*(3-2*e),t[d*512+v]+=((p[f*i+n]*(1-c)+p[f*i+a]*c)*(1-e)+(p[m*i+n]*(1-c)+p[m*i+a]*c)*e)*(4/i)**.82}}let o=new Uint8ClampedArray(4*512*512),u=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let i=0;i<512*512;i++)o[i*4]=128+165*t[i],o[i*4+1]=59+u()*96;for(let i=0;i<6400;i++){let p=u()*512,d=u()*512,v=1.45+u()**3*7.3,c=u()*Math.PI,e=Math.cos(c)/v,n=Math.sin(c)/v,f=1+u()*.97,a=66+u()**1.75*118,m=u()*.29-.14;for(let h=Math.floor(d-1.32*v);h<=d+1.32*v;h++)for(let b=Math.floor(p-1.32*v);b<=p+1.32*v;b++){let g=(b-p)*e+(h-d)*n,x=((h-d)*e-(b-p)*n)*f,y=g*g+x*x+m*g*x*3;if(y>1.55)continue;let T=((h+512)%512*512+(b+512)%512)*4+1;y>1?o[T]*=.56+.8*(y-1):o[T]=a*(1.3-.54*y+.41*(b-p-h+d)/v+.22*u())}}let l=new Y.DataTexture(new Uint8Array(o.buffer),512,512,Y.RGBAFormat);return l.wrapS=l.wrapT=Y.RepeatWrapping,l.minFilter=Y.LinearMipmapLinearFilter,l.magFilter=Y.LinearFilter,l.generateMipmaps=!0,l.needsUpdate=!0,l}function fo(r){let s=new Uint8Array(1048576).fill(255);for(let[u,l,i]of r){if(Math.abs(u)>103||Math.abs(l)>103)continue;let p=512+5*u,d=512+5*l,v=Math.max(2,5*i);for(let c=Math.max(0,Math.floor(d-2.5*v));c<Math.min(1024,d+1.7*v);c++)for(let e=Math.max(0,Math.floor(p-2.8*v));e<Math.min(1024,p+1.7*v);e++){let n=(e-p)/v,f=(c-d)/v,a=.6*Math.exp(-.96*(n*n+f*f))+.34*Math.exp(-((n+.7)**2+(f+.55)**2)*.83);s[c*1024+e]=Math.min(s[c*1024+e],Math.round(255*(1-a)))}}let o=new Y.DataTexture(s,1024,1024,Y.RedFormat);return o.magFilter=Y.LinearFilter,o.generateMipmaps=!0,o.minFilter=Y.LinearMipmapLinearFilter,o.needsUpdate=!0,o}var ho=`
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
`,uo=`
  ${Ht}
  uniform sampler2D moss,grit,cliff,clouds;
  uniform sampler2D mossN,gritN,cliffN,occlusion;
  uniform float t;
  varying vec4 flora;
  varying vec3 land,slope;
  varying float heightOnBar;
  #include <fog_pars_fragment>
  float grain(vec3 c){return dot(c,vec3(.28,.57,.15));}
  ${ie}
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
    vec3 sun=normalize(vec3(.76,.79,-.65));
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
    float high=smoothstep(253.,495.,land.y);
    float streak=texture2D(clouds,stripe/383.+vec2(.71,.043)).r;
    float deposit=.47*micro.y+.25*n.y+.19*streak+.15*gully+.14*fracture+.18*mottled;
    float shelfHeight=land.y+134.*(streak-.5)+142.*(tuft-.45)+42.*(gully-.5);
    float ice=smoothstep(.801,.988,deposit+.31*smoothstep(315.,689.,shelfHeight))*high;
    vec3 iceColor=mix(vec3(.153,.217,.26),vec3(.613,.663,.688),faceLight*.63+.36*nl);
    color=mix(color,iceColor*(.65+.29*fracture+.14*gully),ice);
    vec3 air=mix(vec3(.187,.239,.287),vec3(.43,.5,.53),smoothstep(0.,.31,-view.y));
    float path=(1.-exp(-d*.000194))*smoothstep(55.,560.,d);
    color=mix(color,air,path*mix(.94,.49,high));
    color=fogBank(color,-view,d);
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;async function mo(r,t,s){let{w:o,h:u,x:l,y:i,z:p,bio:d}=t,v=80;for(let c=0;c<u-1;c+=v)for(let e=0;e<o-1;e+=v){let S=function(_,F,j){return Math.max(1,Math.min(8,Math.floor(T*(j-F)/(_[j]-_[F]))))};t.busy()&&await t.breathe();let n=Math.min(o-1,e+v),f=Math.min(u-1,c+v),a=n-e+1,m=[],h=[],b=[],g=[],x=[],y=Math.hypot((l[e]+l[n])/2,(i[c]+i[f])/2),T=y<42?.235:y<80?.65:y<200?1.9:y<570?2.4:y<1270?5.4:y<3600?10:24,[w,C]=t.bank((l[e]+l[n])*.5),A=l[e]<414&&l[n]>-148&&i[c]<w+C+16&&i[f]>w-C-16,z=l[e]<316||l[n]>387?.52:.32,M=A?1:S(l,e,n),D=A?Math.max(1,Math.floor(z*(f-c)/(i[f]-i[c]))):S(i,c,f),k,B=[];for(let _=c;_<=f;_++){let F=[],j=_===c||_===f;for(let L=e;L<=n;L++){if(!j&&L!==e&&L!==n&&((_-c)%D||(L-e)%M))continue;let R=L+_*o,O=Math.max(0,L-1),H=Math.min(o-1,L+1),E=Math.max(0,_-1),W=Math.min(u-1,_+1),V=(p[_*o+H]-p[_*o+O])/(l[H]-l[O]),I=(p[W*o+L]-p[E*o+L])/(i[W]-i[E]),Z=1/Math.sqrt(1+V*V+I*I);F.push({i:L,idx:m.length/3}),m.push(l[L],p[R],-i[_]),x.push(p[R]-t.stage[L]),h.push(-V*Z,Z,I*Z),b.push(d[R*4],d[R*4+1],d[R*4+2],d[R*4+3])}if(F.length===2&&a!==2&&!j){B.push(F);continue}if(k){let L=0,R=0;for(;L+1<k.length||R+1<F.length;){let O=k[L].idx,H=F[R].idx;if(R+1===F.length||L+1<k.length&&k[L+1].i<=F[R+1].i){let E=k[++L].idx;if(L===1&&R===0)for(let W of B)g.push(O,E,W[0].idx),O=W[0].idx;g.push(O,E,H)}else{let E=F[++R].idx;if(R===1&&L===0)for(let W of B)g.push(O,E,W[0].idx),O=W[0].idx;if(R===F.length-1&&L===k.length-1)for(let W of B)g.push(O,W[1].idx,H),O=W[1].idx;g.push(O,E,H)}}}k=F,B=[]}let U=new Y.BufferGeometry;U.setAttribute("position",new Y.Float32BufferAttribute(m,3)),U.setAttribute("normal",new Y.Float32BufferAttribute(h,3)),U.setAttribute("freeboard",new Y.Float32BufferAttribute(x,1)),U.setAttribute("ecology",new Y.Uint8BufferAttribute(b,4,!0)),U.setIndex(g);let P=new Y.Mesh(U,s);P.name="Krossá · "+e+"/"+c,r.add(P)}}async function ge(r,t,s){let o={value:0},u={value:lo()};t.sediment=u.value;let l={...Y.UniformsUtils.clone(Y.UniformsLib.fog),t:o,clouds:u,stand:{value:t.stand},windClock:o,moss:{value:s.moss},grit:{value:s.grit},cliff:{value:s.cliff},mossN:{value:s.mossNormal},cliffN:{value:s.cliffNormal},gritN:{value:s.gritNormal},occlusion:{value:fo(t.rocks)}};t.grassCloud.value=u.value,t.grassShade.value=l.occlusion.value;let i=new Y.ShaderMaterial({uniforms:l,vertexShader:ho,fragmentShader:uo,fog:!0});return await mo(r,t,i),ce(r,o,t.atmosphere)}var rt=ct(require("three"));var Ct=[[[410.1,-53.6,2.67,31.56],[413,-53.6,2.77,31.65],[418,-53.2,3.24,31.83],[422,-52.4,3.19,32],[426,-52.2,2.85,32.35],[431,-52.55,3.21,32.93],[436,-53.22,2.89,33.52],[439,-53.03,2.58,33.8],[442,-51.9,2.35,33.96],[449,-50.94,2.82,35.86],[454,-51,2.71,36.92],[460,-53.68,2.23,37.85],[465,-54.89,2.95,38.92],[469,-54.56,2.6,39.64],[475,-55.3,2.18,40.84],[480,-57.7,2.09,41.57],[486,-62.3,1.82,42.21],[492,-66.6,1.55,42.58],[504,-71.1,.95,43.04]],[[413.1,-43.42,1.83,23.37],[415,-43.41,1.68,23.82],[418,-43.89,1.52,25.78],[419.6,-44.1,1.62,26.22],[422,-45.01,1.27,28.93],[424,-45.8,1.21,29.51],[427,-47.8,1.43,31.42],[430,-49.62,1.52,32.72],[432,-51.07,1.47,33]]];var xt=ct(require("three")),xe=[[410.1,-53.58,31.56,5.1,4.18,.27,-.14,5.21,1],[410.18,-55.97,31.35,.93,4.6,-.45,-.25,5.26,.54],[410.13,-51.21,31.36,.96,3.44,.61,-.56,5.13,.47],[413.1,-43.46,23.37,3.43,4.73,-.23,-.28,14.68,.97],[413.16,-42.01,23.18,.81,5.51,.43,-.28,5.17,.62],[413.18,-45.03,23.14,.74,5.67,-.84,-.38,5.19,.48],[406.82,-44.06,15.32,2.65,3.89,-.87,.72,5.12,.91],[406.47,-42.53,15.18,1.47,3.18,.77,.19,5.16,.75],[406.17,-45.17,14.82,.74,3.26,-1.32,-.05,5.14,.4],[407.45,-56.38,24.23,.96,3.54,-.64,.44,5.18,.43]];function be([,,r,,,,t,s]){return(t+Math.sqrt(t*t+19.62*(r-s)))/9.81}function ye(r,t){let s=new xt.BufferGeometry;for(let[o,u,l]of r)s.setAttribute(o,new xt.Float32BufferAttribute(u,l));return s.setIndex(t),s.boundingSphere=new xt.Sphere(new xt.Vector3(404,17,49),35),s}function vo(){let r=[],t=[],s=[],o=[],u=[];for(let[l,i]of xe.entries()){let[p,d,v,c,e,n,f,,a]=i,m=be(i),h=Math.ceil(c*9),b=Math.ceil(m*46);for(let g=0;g<=b;g++)for(let x=0;x<=h;x++){let y=x/h-.5,T=y*c,S=T+l*5.35,w=.31*Math.sin(4.43*S)+.23*Math.sin(9.52*S)+.34*Math.cos(1.28*S),C=.27*Math.sin(2.41*S+.8)+.34*y,A=r.length/3,z=Math.max(0,g-1)*m/(b-1);r.push(p+(g===0?.29:0),v-.28*(2*y)**8,-(d+T)),t.push(-e-w,f-.12*w,-n-C),s.push(z,g/b,y*2,S),o.push(a),g*x&&u.push(A-h-2,A-h-1,A,A-h-2,A,A-1)}}return ye([["position",r,3],["velocity",t,3],["flow",s,4],["mass",o,1]],u)}var go=`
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
  }`,xo=`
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
  }`;function bo(r){let t=[],s=[],o=[],u=[],l=[];function i(d,v,c,e,n,f,a,m,h){let b=t.length/3,g=r();for(let[x,y]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(d,c,-v),s.push(e,f,-n),o.push(a,m,h,g),u.push(x,y);l.push(b,b+1,b+2,b,b+2,b+3)}let p=()=>2*r()-1;for(let[d,v]of xe.entries()){let[c,e,n,f,a,m,h,,b]=v,g=be(v),x=Math.ceil(171*g*f*b);for(let y=0;y<x;y++){let T=p(),S=.5*f*T,w=S+d*5.35,C=.31*Math.sin(4.43*w)+.23*Math.sin(9.52*w)+.34*Math.cos(1.28*w),A=.12+.96*r()**2,z=y%4===0,M=m+.27*Math.sin(2.41*w+.8)+.17*T+p()*A,D=-a-C-.34+A*p(),k=z?.012+.044*r():(.032+.107*r()**1.45)*Math.min(1,.37+f*.23);i(c,e+S,n-.18*T**8,D,M,h+.53*p(),g,k,z?1:0)}}for(let[d,v,c,e]of[[400.13,-53.02,5.32,1],[401.76,-44,5.17,.71],[406.76,-43.79,15.2,.48],[407.38,-56.52,24.19,.23]]){for(let n=0;n<e*1360;n++){let f=r()*6.283,a=(.85+r()*4.69)*e,m=(1.91+r()**2*5.18)*Math.sqrt(e),h=n%4===1;i(d+p()*e*.98,v+p()*1.89*e,c,Math.cos(f)*a-1.31,Math.sin(f)*a,m,m*.208,(h?.079+.31*r():.012+.044*r()**1.6)*Math.sqrt(e),h?2:3)}for(let n=0;n<e*105;n++)i(d+p()*1.5*e,v+p()*2.3*e,c+.16,-.44+p()*.78,.49+p()*.76,.48+.72*r(),1.7+2.65*r(),(.71+r()*1.53)*e,4)}return ye([["position",t,3],["velocity",s,3],["life",o,4],["corner",u,2]],l)}var yo=`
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
  }`,wo=`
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
  }`;function we(r,t,s){let o=t("Krossá · 越岩水流",vo(),go,xo),u=t("Krossá · 飞溅与水雾",bo(s),yo,wo);for(let l of[o,u])l.transparent=!0,l.depthWrite=!1,l.forceSinglePass=!0;for(let l of r.children)l.material===o&&(l.renderOrder=2),l.material===u&&(l.renderOrder=3)}function Mo(r,t,s){let o=[],u=[],l=[1,2,3].map(c=>new rt.IcosahedronGeometry(1,c).attributes.position);function i(c,e,n,f,a,m,h=0){let b=l[a>3?2:a>1.1?1:0],g=s()*6.283,x=s()*1.6-.8,y=Math.cos(x),T=Math.sin(x),S=.67+.39*s(),w=.46+.28*s(),C=z=>Math.sign(z)*Math.pow(Math.abs(z),w),A=Math.max(Math.exp(-((e+54)**2)/23),Math.exp(-((e+43)**2)/15));for(let z=0;z<b.count;z++){let M=C(b.getX(z)),D=C(b.getZ(z)),k=C(b.getY(z)),B=Math.sin(3.7*M+g-2.9*D+.61*k),U=.052*Math.sin(4*M+5*D+g+4*k),P=f-n>7,_=.99+.12*B+U-.22*Math.exp(-13*Math.abs(B))-(P?.014:.13)*k,F=a*M*_,j=m*D*_,L=F*y-j*T,R=F*T+j*y,O=.5+.5*Math.min(1,Math.max(-1,(P?k*1.33:k)+.116*M-.13*D+.94*U)),H=n+(f-n)*O,E=P?.17*Math.sin(H*1.12+.35*e+g)+.077*Math.sin(H*3.9+g):0;o.push(c+L+h*(O-.5)+E,H,-e+R-.57*E),u.push((.47+.62*O)*S,A,.5+.5*B)}}i(415.1,-53.8,24.2,31.33,5.13,3.75,.55),i(414.4,-43.6,12,23.13,2.21,2.49,.61),i(410.1,-48.2,4.4,26.92,2.56,1.71,4.56),i(407.6,-57.4,4.7,16.55,1.9,2.13,.29),i(409.2,-40.6,4.3,11.1,2.26,1.64,-.61);for(let c=0;c<131;c++){let e=-24-s()*61;if(Math.abs(e+53.5)<2.93||Math.abs(e+43.5)<1.89)continue;let n=8+s()*22.4,f=396;for(;f<421&&t.height(f,e)<n;)f+=.36;if(f>=421)continue;let a=.44+s()*1.61,m=(n-4)*(.21+.18*s()),h=f-m+.77*a,b=a*(.65+.37*s()),g=Math.max(1,Math.floor((n-3.2)/(3.7+a)));for(let x=0;x<g;x++){let y=(n-3.2)/g,T=(x+.5)/g,S=a*(1.44-.54*T+.17*Math.sin(x+n));i(h+T*m,e+.23*Math.sin(x+f),3.19+x*y-.62,3.2+(x+1)*y+.18*a,S,b*(1.18-.29*T),m/g)}}for(let c=0;c<48;c++){let e=-38-24*s(),n=403+s()*10,f=t.height(n,e),a=.38+s()*.9;i(n,e,f-2*a,f+.63*a,a,a*.74,.36)}for(let c=0;c<209;c++){let e=385+s()*25,n=-32-s()*38;if(Math.abs(e-401)<5&&Math.abs(n+48.5)<9||t.height(e,n)>12)continue;let f=t.height(e,n),a=.07+s()**3*1.17;i(e,n,f-.53*a,f+.74*a,a,.75*a)}for(let c of Ct)for(let e=1;e<c.length;e++){let[n,f,a]=c[e-1],[m,h,b]=c[e];for(let g=0;g<10;g++){let x=s(),y=n+(m-n)*x,T=f+(h-f)*x+(g%2?1:-1)*(.64+s()*.83)*(a+(b-a)*x),S=t.height(y,T),w=.16+s()**2*.78;i(y,T,S-.72*w,S+(.38+.46*s())*w,w,w*.84,.03)}}i(409.15,-43.35,5.17,15.38,2.28,1.92,-1.5),i(407.32,-43.95,4.82,14.84,1.59,1.26,.24),i(406.24,-41.8,4.33,12.5,1.48,1.51,1.12),i(406.01,-45.25,4.38,10.82,1.77,1.18,.65),i(406.72,-43.28,13.2,15.46,1.42,.58,.01),i(405.54,-42.06,6.72,10.18,1.35,1.48,.37),i(408.12,-56.32,16.32,24.43,1.05,.77,1.86),i(406.2,-56.47,10.45,18.24,1.4,1.23,.65);for(let c=0;c<114;c++){let e=s(),n=401+s()*3.94,f=-59+e*21;if(Math.abs(f+53)<2.4||Math.abs(f+43.5)<1.84)continue;let a=t.height(n,f),m=.25+s()**1.8*1.78;a>14||i(n,f,a-m,a+1.44*m,1.26*m,.9*m,.66*m)}let p=new rt.BufferGeometry;p.setAttribute("position",new rt.Float32BufferAttribute(o,3)),p.setAttribute("weathering",new rt.Float32BufferAttribute(u,3)),p.computeVertexNormals();let d=new rt.ShaderMaterial({uniforms:{...rt.UniformsUtils.clone(rt.UniformsLib.fog),scan:{value:t.cliffTexture},relief:{value:t.cliffNormal},grit:{value:t.gritTexture}},fog:!0,vertexShader:`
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
        vec3 sun=normalize(vec3(.76,.79,-.65));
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
      }`}),v=new rt.Mesh(p,d);v.name="Falls / broken basalt",r.add(v)}function Me(r,t,s,o){Mo(r,t,o),we(r,s,o)}var Te=`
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
`;var ke=Te+`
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
`;var bt=ct(require("three"));function ze(){let s=new Float32Array(262144),o=new Float32Array(512*512),u=2111919,l=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,i=new Uint8ClampedArray(4*512*512);for(let d=0;d<s.length;d++)o[d]=.23+.17*l();for(let[d,v,c]of[[5700,1.2,3.7],[1030,3.7,8.1],[222,8.1,17.7]])for(let e=0;e<d;e++){let n=512*l(),f=512*l(),a=v+(c-v)*l()**2,m=Math.PI*(l()-.5)*.85,h=.47+.49*l(),b=Math.sin(m),g=Math.cos(m),x=.14+.78*l()**1.82,y=a*(.34+.36*l());for(let T=Math.floor(n-a);T<=n+a;T++)for(let S=Math.floor(f-a);S<=f+a;S++){let w=(T-n)/a,C=(S-f)/a,A=g*w+b*C,z=(g*C-b*w)/h,M=1-A*A-z*z*(1+.23*A);if(M<=0)continue;let D=(T&511)+512*(S&511),k=y*Math.sqrt(M);k<=s[D]||(s[D]=k,o[D]=x*(.85+.14*l()+.11*A))}}for(let d=0;d<s.length;d++){let v=4*d,c=d&-512,e=s[c|d-1&511],n=s[c|d+1&511],f=s[d-512&s.length-1],a=s[d+512&s.length-1],m=Math.max(.21,1-.23*Math.max(0,e+n+f+a-4*s[d]));i[v]=128+68*(e-n),i[v+1]=128+68*(f-a),i[v+2]=255*o[d]*m,i[v+3]=22*s[d]}let p=new bt.DataTexture(new Uint8Array(i.buffer),512,512);return p.wrapS=p.wrapT=bt.RepeatWrapping,p.magFilter=bt.LinearFilter,p.minFilter=bt.LinearMipmapLinearFilter,p.generateMipmaps=!0,p.needsUpdate=!0,p}var De=ke+`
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
  vec2 strip=vec2(p.x,field.z);
  // The waterline is the actual terrain intersection. Below the surface,
  // elongated bars split the thalweg; they taper to zero on dry shoals.
  vec2 shelf=texture2D(tile,strip*vec2(.00131,.00318)).ba-.5;
  vec2 swale=vec2(p.x,field.z+8.2*shelf.x+2.7*shelf.y);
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
  float ground=mix(depth,(texture2D(shoal,shoalUV+offset/vec2(128.,64.)).g*255.-36.)/61.+rise,local);
  ground=mix(ground,(texture2D(bed,bedUV+offset*vec2(4.5/1728.,4.5/608.)).r*255.-36.)/61.,nearBed);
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
  vec2 run=vec2(p.x+1.38*time,swale.y+1.79*fan.y+.72*drift);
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
  vec2 swash=texture2D(tile,(p+vec2(.96*time,0.))*vec2(.162,.535)+.087*thread).ba;
  vec2 drifting=p+vec2(.91*time,.026*time);
  vec2 capillary=texture2D(tile,drifting*vec2(1.35,2.28)+.19*swash+.165*thread).ba;
  vec2 spray=texture2D(tile,mat2(1.79,2.65,-3.13,2.07)*drifting+.116*capillary).ba;
  float laceDetail=smoothstep(.28,.74,.38*swash.x+.34*swash.y+.28*capillary.x);
  float foam=shoalEnergy*(.32*spindrift+.29*lace*filament)*(.32+1.13*laceDetail);
  float bubbles=smoothstep(.723,.92,.29*capillary.x+.22*capillary.y+.27*spray.x+.22*spray.y);
  foam+=fine*open*bubbles*(.067+.38*lee+.11*laceDetail+.14*filament)*(.51+swash.y);
  result*=1.+.27*fine*(swash.y-.5)+.095*(capillary.x-.5);
  return mix(result,vec3(.58,.687,.702),min(.77,foam));
}
`;var X=ct(require("three")),To=2*Math.PI,kt=(r,t,s)=>Math.min(s,Math.max(t,r));function Se(r){return()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296}function ko(){let t=Se(741021),s=new Float32Array(256*256),o=new Float32Array(256*256),u=new Uint8ClampedArray(256*256*4),l=p=>p*p*(3-2*p);for(let p=8;p<=128;p*=2){let d=Float32Array.from({length:p*p},()=>t()-.5);for(let v=0;v<s.length;v++){let c=v%256*p/256,e=(v>>8)*p/256,n=Math.floor(c),f=(n+1)%p,a=Math.floor(e)*p,m=(a+p)%d.length,h=l(c-n),b=l(e-Math.floor(e)),g=(d[a+n]*(1-h)+d[a+f]*h)*(1-b)+(d[m+n]*(1-h)+d[m+f]*h)*b;s[v]+=g*8/p,o[v]+=g*(p<32?.18:.56)}}for(let p=0;p<s.length;p++){let d=p&65280;u[4*p]=128+780*(s[d|p+1&255]-s[d|p-1&255]),u[4*p+1]=128+780*(s[p+256&65535]-s[p-256&65535]),u[4*p+2]=128+225*s[p],u[4*p+3]=128+208*o[p]}let i=new X.DataTexture(new Uint8Array(u.buffer),256,256);return i.wrapS=i.wrapT=X.RepeatWrapping,i.magFilter=X.LinearFilter,i.minFilter=X.LinearMipmapLinearFilter,i.generateMipmaps=!0,i.anisotropy=8,i.needsUpdate=!0,i}async function zo(r,t){let u=new Uint8Array(2097152),l=8,i=new Float32Array(1024*512).fill(12),p=new Float32Array(1024*512);for(let e=0;e<1024;e++){r.busy()&&await r.breathe();let n=(e+.5)/l-64,f=r.water(n);for(let a=0;a<512;a++){let m=4*(e+a*1024);u[m+1]=kt(Math.round(36+61*(f-r.height(n,(a+.5)/l-60))),0,255)}}function d(e,n,f){let a=Math.max(0,Math.floor(e)-1),m=Math.min(1023,Math.ceil(e)+1),h=Math.max(0,Math.floor(n)-1),b=Math.min(511,Math.ceil(n)+1);for(let g=h;g<=b;g++)for(let x=a;x<=m;x++){let y=Math.sqrt((e-x)**2+(n-g)**2),T=x+g*1024;i[T]=Math.min(i[T],y),p[T]=Math.max(p[T],f*(1-.56*y))}}let v=[];t.traverse(e=>{e.isInstancedMesh&&e.name.startsWith("Basalt")&&v.push(e)});for(let e of v){let n=e.instanceMatrix.array,f=e.geometry.attributes.position,a=e.geometry.index?.array,m=new Float32Array(f.count*3),h=a?a.length:f.count;for(let b=0;b<e.count;b++){r.busy()&&await r.breathe();let g=b*16,x=n[g+12],y=-n[g+14];if(x<-70||x>70||y<-60||y>5)continue;let T=Math.hypot(n[g],n[g+1],n[g+2]);if(T<.12)continue;let S=Math.hypot(n[g+4],n[g+5],n[g+6]),w=n[g+13]-r.water(x);if(w<-S*1.24||w>S*.85)continue;let C=(r.water(x+1)-r.water(x-1))*.5,A=Math.max(1,T*.15*l);for(let M=0;M<f.count;M++){let D=f.getX(M),k=f.getY(M),B=f.getZ(M),U=n[g]*D+n[g+4]*k+n[g+8]*B,P=n[g+1]*D+n[g+5]*k+n[g+9]*B,_=-n[g+2]*D-n[g+6]*k-n[g+10]*B,F=m[3*M]=(x+U+64)*l-.5,j=m[3*M+1]=(y+_+60)*l-.5,L=m[3*M+2]=w+P-C*U;if(L<=0)continue;let R=Math.max(0,Math.floor(F-A)),O=Math.min(1023,Math.ceil(F+A)),H=Math.max(0,Math.floor(j-A)),E=Math.min(511,Math.ceil(j+A));for(let W=H;W<=E;W++)for(let V=R;V<=O;V++){let I=((V-F)**2+(W-j)**2)/(A*A),Z=(V+W*1024)*4+2;u[Z]=Math.min(255,Math.max(u[Z],L*280*(1-I)))}}let z=kt(T*.8,.14,1);for(let M=0;M<h;M+=3){let D,k;for(let B=0;B<3;B++){let U=M+B,P=M+(B+1)%3,_=3*(a?a[U]:U),F=3*(a?a[P]:P),j=m[_+2],L=m[F+2];if(j>0==L>0)continue;let R=j/(j-L),O=m[_]+R*(m[F]-m[_]),H=m[_+1]+R*(m[F+1]-m[_+1]);if(D===void 0){D=O,k=H;continue}let E=1+Math.floor(Math.hypot(O-D,H-k)*1.9);for(let W=0;W<=E;W++)d(D+(O-D)*W/E,k+(H-k)*W/E,z);break}}}}for(let e=1025;e<i.length-1024-1;e++)i[e]=Math.min(i[e],i[e-1]+1,i[e-1024]+1,i[e-1024-1]+1.414,i[e-1024+1]+1.414);for(let e=i.length-1024-2;e>1024;e--)i[e]=Math.min(i[e],i[e+1]+1,i[e+1024]+1,i[e+1024-1]+1.414,i[e+1024+1]+1.414);for(let e=1022;e>0;e--)for(let n=1;n<511;n++){let f=e+n*1024,a=.42*p[f+1]+.274*(p[f+1+1024]+p[f+1-1024]);p[f]=Math.max(p[f],a),u[4*f]=Math.round(255*(1-i[f]/12)),u[4*f+3]=Math.round(255*p[f])}let c=new X.DataTexture(u,1024,512);return c.magFilter=X.LinearFilter,c.minFilter=X.LinearMipmapLinearFilter,c.anisotropy=4,c.generateMipmaps=!0,c.needsUpdate=!0,c}function Do(r){let o=new Uint8Array(20480);for(let l=0;l<40;l++){let i=2*(l+.5)/40-1,p=5600*i*Math.abs(i),[d]=r.bank(p),v=r.water(p);for(let c=0;c<128;c++){let e=To*((c+.5)/128-.5),n=Math.cos(e),f=Math.sin(e),a=0,m=3500;for(let b=44;b<3900;b*=1.32){let g=p+b*n,x=d+b*f;if(Math.abs(g)>5600||Math.abs(x)>5400)break;let y=(r.height(g,x)-v)/b;y>a&&(a=y,m=b)}let h=4*(c+l*128);o[h]=Math.round(255*a/Math.hypot(1,a)),o[h+1]=Math.min(255,Math.round(m*.072)),o[h+3]=255}}let u=new X.DataTexture(o,128,40);return u.wrapS=X.RepeatWrapping,u.magFilter=u.minFilter=X.LinearFilter,u.needsUpdate=!0,u}function So(r){let o=new Uint8Array(2101248),{x:u,y:l,z:i,stage:p,w:d}=r;for(let c=0,e=0;c<608;c++){let n=(c+.5)/4.5-74;for(;l[e+1]<n;)e++;let f=(n-l[e])/(l[e+1]-l[e]);for(let a=0,m=0;a<1728;a++){let h=(a+.5)/4.5+44;for(;u[m+1]<h;)m++;let b=(h-u[m])/(u[m+1]-u[m]),g=e*d+m,x=b+f<1?i[g]*(1-b-f)+i[g+1]*b+i[g+d]*f:i[g+d]*(1-b)+i[g+1]*(1-f)+i[g+d+1]*(b+f-1),y=p[m]*(1-b)+p[m+1]*b-x;o[2*(c*1728+a)]=kt(Math.round(y*61+36),0,255)}}for(let[c,e,n]of r.rocks.concat(r.riffles||[])){if(c<43||c>428||e<-74||e>61||r.height(c,e)+n<r.water(c))continue;let f=(c-44)*4.5,a=(e+74)*4.5,m=4.5*n+.2;for(let h=Math.max(0,Math.floor(a-m*1.6));h<608&&h<a+m*1.6;h++)for(let b=Math.max(0,Math.floor(f-m*2.14));b<1728&&b<f+m*1.56;b++){let g=1-Math.hypot((b+.5-f)/m+.27,(h+.5-a)/m+.14)*.61,x=2*(h*1728+b)+1;o[x]=Math.max(o[x],Math.min(255,Math.round(g*354)))}}let v=new X.DataTexture(o,1728,608,X.RGFormat);return v.magFilter=X.LinearFilter,v.minFilter=X.LinearMipmapLinearFilter,v.generateMipmaps=!0,v.needsUpdate=!0,v}async function Ao(r){let t=[],s=[],o=[],u=[];function i(d,v,c,e){let n=(r.height(d,v+e*6)-c)/6,f=(r.height(d,v+e*27)-c)/27,a=(r.height(d,v+e*94)-c)/94;return Math.min(1,Math.max(0,n*1.79,f*1.43,a))}for(let d=0;d<r.x.length;d++){r.busy()&&await r.breathe();let v=r.x[d],[c,e]=r.bank(v),n=r.water(v);for(let f=0;f<=128;f++){let a=c+e*(f/128-.5)*3.03,m=t.length/3,h=kt(n-r.height(v,a),-2.7,3.58);if(t.push(v,n,-a),s.push(h,0,(a-c)*72/(45+.44*e),(a-c)/e),u.push(i(v,a,n,-1),i(v,a,n,1)),d*f){let b=m-128-1;o.push(b-1,m-1,m,b-1,m,b)}}}me(r,t,s,o,u);for(let d of Ct){let v=1,c=Math.ceil((d.at(-1)[0]-d[0][0])/.33);for(let e=0;e<=c;e++){let n=d[0][0]+e/c*(d.at(-1)[0]-d[0][0]);for(;v<d.length-1&&n>d[v][0];)v++;let f=d[v-1],a=d[v],m=a[0]-f[0],h=g=>f[g]+(a[g]-f[g])*(n-f[0])/m,b=kt(.29+(a[3]-f[3])/m,0,.97);for(let g=0;g<=16;g++){let x=g/8-1,y=t.length/3,T=h(1)+x*h(2)*1.27,S=h(3)-.39*x**8+.046*b*Math.sin(n*4.7+T*2.81);t.push(n,S,-T),s.push(kt(S-r.height(n,T),0,.6),-b,0,0),e*g&&o.push(y-18,y-1,y,y-18,y,y-17)}}}let p=new X.BufferGeometry;for(p.setAttribute("position",new X.Float32BufferAttribute(t,3)),p.setAttribute("channel",new X.Float32BufferAttribute(s,4));u.length<t.length*2/3;)u.push(0,0);return p.setAttribute("bankSlope",new X.Float32BufferAttribute(u,2)),p.setIndex(o),p}var Fo=`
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
`,Po=`
    #include <logdepthbuf_fragment>
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`,Bo=`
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
  ${De}
  ${pe}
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
`+Po;async function Ae(r,t){let s={value:0},o={value:ko()};function u(i,p,d,v,c={}){let e=new X.ShaderMaterial({vertexShader:d,fragmentShader:v,side:X.DoubleSide,fog:!0,uniforms:{...X.UniformsUtils.clone(X.UniformsLib.fog),uTime:s,tile:o,...c}}),n=new X.Mesh(p,e);return n.name=i,r.add(n),e}let l={value:await zo(t,r)};return u("Krossá · 冰河",await Ao(t),Fo,t.atmosphere.glsl+`
`+Bo,{...t.atmosphere.uniforms,riverStones:{value:ze()},basaltSand:{value:t.gritTexture},basaltNormal:{value:t.gritNormal},ridge:{value:Do(t)},shoal:l,bed:{value:So(t)},grit:{value:t.sediment}}),Me(r,t,u,Se(51034)),(i,p)=>{s.value=i}}var $=ct(require("three")),Fe=[{x:0,y:0,yaw:0,feet:[[-.139,-.095],[.174,.095]]},{x:-4,y:16.25,yaw:.1,feet:[[.018,-.117],[.106,.145]]}];function Pe(r,t){let o=[],u=[],l=[];for(let p=0;p<=32;++p)for(let d=0;d<=32;++d){let v=(d/32-.5)*1.7,c=(p/32-.5)*1.4;o.push(v,t(v,c)+.012,-c);let e=.38*Math.exp(-((v/.45)**2+(c/.31)**2));for(let[a,m]of r)e+=.58*Math.exp(-(((v-a)/.16)**2+((c-m)/.078)**2));if(u.push(0,0,0,Math.min(.84,e)),d===32||p===32)continue;let n=p*33+d,f=n+32+1;l.push(n,n+1,f,n+1,f+1,f)}let i=new $.BufferGeometry;return i.setIndex(l),i.setAttribute("position",new $.Float32BufferAttribute(o,3)),i.setAttribute("color",new $.Float32BufferAttribute(u,4)),new $.Mesh(i,new $.MeshBasicMaterial({transparent:!0,vertexColors:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}))}function Be(r,t,s){let o=s["hiker.bin"],u=new DataView(o.buffer,o.byteOffset,o.byteLength),l=0,i=new $.MeshLambertMaterial({vertexColors:!0}),p=Fe.map(({x:n,y:f,yaw:a,feet:m},h)=>{let b=new $.Group;b.name=h?"Trail · rest":"Trail · stride";let g=Math.cos(a),x=Math.sin(a),y=t.height(n,f),T=(U,P)=>t.height(n+U*g-P*x,f+U*x+P*g)-y,S=m.map(([U,P])=>T(U,P)-.011),w=u.getUint32(l,!0),C=u.getUint32(l+4,!0);l+=8;let A=new Float32Array(3*w),z=new Int8Array(3*w),M=new Float32Array(3*w),D=new Uint16Array(C),k=new $.Color;for(let U=0;U<w;++U,l+=12){let P=3*U;for(let F=0;F<3;++F)A[P+F]=u.getInt16(l+2*F,!0)/16384,z[P+F]=u.getInt8(l+6+F);let _=S[A[P+2]>0?0:1];A[P+1]+=_*(1-$.MathUtils.smoothstep(A[P+1],.17,.5)),k.setRGB(u.getUint8(l+9)/255,u.getUint8(l+10)/255,u.getUint8(l+11)/255).convertSRGBToLinear().toArray(M,P)}for(let U=0;U<C;++U,l+=2)D[U]=u.getUint16(l,!0);let B=new $.BufferGeometry;return B.setAttribute("position",new $.BufferAttribute(A,3)),B.setAttribute("normal",new $.BufferAttribute(z,3,!0)),B.setAttribute("color",new $.BufferAttribute(M,3)),B.setIndex(new $.BufferAttribute(D,1)),b.add(new $.Mesh(B,i),Pe(m,T)),b.position.set(n,y,-f),b.rotation.y=a,b.visible=!1,r.add(b),b}),d=new $.Group,v=-4,c=16.25,e=t.height(v,c);return d.add(p[0].children[0].clone(),Pe(Fe[0].feet,(n,f)=>t.height(v+n,c+f)-e)),d.position.set(v,e,-c),d.visible=!1,r.add(d),p.push(d),n=>p.forEach((f,a)=>{f.visible=a===n})}var G=ct(require("three")),Yt=2*Math.PI;function $t(r){let t=r|0;return()=>(t=Math.imul(1664525,t)+1013904223|0,(t>>>0)/4294967296)}function Uo(r,t,s,o){let u=new G.BufferGeometry;return u.setAttribute("position",new G.Float32BufferAttribute(r,3)),t&&u.setAttribute("uv",new G.Float32BufferAttribute(t,2)),o&&u.setAttribute("color",new G.Float32BufferAttribute(o,3)),u.setIndex(s),u}var Kt=[[-13,-3,1.25],[-12,-3.68,.78],[4.3,-3.1,.45],[9.2,-1.64,.64],[16,-.69,.96],[18.1,-2.2,.51],[21,-.5,1.28],[-9,7,1.1],[-13,10,.62],[25,13,2.3],[-27,-19,3.42],[-26,-18,3],[-28,-21,2.86],[-12,-15,3.31],[-20,-38,3.67],[-23,-37,3.1],[-18,-36,3.35],[-14,-8,1.77],[12,34,1.76],[10,32,1.65],[7.35,30.35,1.31],[7,31,1.04],[-28,40,3.5],[-23,41,2.3],[36,17,2.26],[37,19,1.59],[48,34,3.06],[42,27,1.2],[64,-1,3.2],[51,-52,3.71],[54,-55,3.39],[19,-50,2.1],[-35,-15,2.54],[-36,-16,2.28],[-32,-36.8,4.04],[-30,-36,3.94],[-33,-36.5,3.45],[-31,-33,3.15],[-23,-26,3.21],[-23,-24,3.89],[-22,-22,4.28],[-18,-22,3.68],[409,-56,4],[409,-52,4.45],[408,-55,3.6],[407,-48,2.3],[408,-43,3.6],[403,-45,1.6],[402,-51,4],[401,-54,3.2],[400,-42,1.35]];function _o(r,t){let s=r<0?new G.OctahedronGeometry(1):new G.IcosahedronGeometry(1,r),o=s.attributes.position,u=[],l=$t(t),i=.67+.19*l(),p=.31*(l()-.5),d=a=>Math.sign(a)*Math.pow(Math.abs(a),i);for(let a=0;a<o.count;a++){let m=d(o.getX(a)),h=d(o.getY(a)),b=d(o.getZ(a)),g=Math.abs(Math.sin(7*m-3*h+5*b+t)),x=r>=2?.035*Math.cos(18*m+9*h-15*b+t)-.093*Math.exp(-g*7):0,y=.96+.098*Math.sin(4*m+5*h-2*b+t)+.068*Math.cos(11*m-h+9*b+t)+x,T=Math.min(h,.78-.25*m-.19*b+x),S=Math.max(.19,Math.min(1,.52+T*.83))*(1+x*2.8);u.push(S,S,S),o.setXYZ(a,.79*m*y+p*T,.54*T*y+.22,.62*b*y+.07*m)}s.setAttribute("color",new G.Float32BufferAttribute(u,3)),s.computeVertexNormals();let v=s.attributes.normal,c=new G.Vector3,e=new G.Vector3,n=new Map,f=[];for(let a=0;a<o.count;a++){let m=[o.getX(a),o.getY(a),o.getZ(a)].map(h=>Math.round(h*1e4)).join("/");n.has(m)||n.set(m,new G.Vector3),f.push(n.get(m).add(e.fromBufferAttribute(v,a)))}for(let a of n.values())a.normalize();for(let a=0;a<o.count;a++)e.fromBufferAttribute(o,a),e.y=(e.y-.22)*1.4,c.fromBufferAttribute(v,a).lerp(f[a],.77).lerp(e.normalize(),r>=1?.13:.35).normalize(),v.setXYZ(a,c.x,c.y,c.z);return s}function Co(r){if(!r)return null;let t=new DataView(r.buffer,r.byteOffset,r.byteLength);if(t.getUint32(0)!==1263686449)throw Error("Unknown boulder scan format");let s=[],o=4;for(let u=0;u<4;u++){let l=t.getUint32(o,!0),i=t.getUint32(o+4,!0);if(o+=8,l>65535||i>65535||o+8*l+6*i>r.byteLength)throw Error("Truncated scan");let p=new Float32Array(l*3),d=new Float32Array(l*3);for(let e=0;e<l;e++,o+=8){let n=3*e;p[n]=t.getInt16(o,!0)/3e4,p[n+1]=t.getInt16(o+2,!0)/3e4,p[n+2]=t.getInt16(o+4,!0)/3e4;let f=t.getInt16(o+6,!0)/2e4,a=G.MathUtils.smoothstep(p[n+1],-.12,.265),m=f*(.49+.66*a);d[n]=d[n+1]=d[n+2]=m}let v=new Uint16Array(i*3);for(let e=0;e<v.length;e++,o+=2)v[e]=t.getUint16(o,!0);let c=new G.BufferGeometry;c.setIndex(new G.BufferAttribute(v,1)),c.setAttribute("position",new G.BufferAttribute(p,3)),c.setAttribute("color",new G.BufferAttribute(d,3)),c.computeVertexNormals(),c.computeBoundingSphere(),s.push(c)}return s}function Lo(r,t,s,o){if(!t||!o.length)return()=>{};let u=t.map((p,d)=>{let v=new G.InstancedMesh(p,s,o.length);return v.name="Basalt / Boulder 01 / LOD "+d,v.instanceMatrix.setUsage(G.DynamicDrawUsage),v.count=0,v.visible=!1,r.add(v),v}),l=[3.55,10.8,27.5];function i(p){let d=p?.4663/Math.tan(p.fov*Math.PI/360):1,v=!1;for(let c of o){let e=p?c.p.distanceTo(p.position)/(c.scale*d):8,n=0;for(;n<3&&e>l[n]*(c.level===n?1.14:1);)n++;n!==c.level&&(c.level=n,v=!0)}if(v){for(let c of u)c.count=0;for(let c of o){let e=u[c.level];e.setMatrixAt(e.count,c.matrix),e.setColorAt(e.count,c.tint),e.count++}for(let c of u)c.visible=c.count>0,c.visible&&(c.instanceMatrix.needsUpdate=!0,c.instanceColor.needsUpdate=!0,c.computeBoundingSphere())}}return i(null),i}function Vo(r){let t=r.cliffTexture,s=new G.MeshLambertMaterial({vertexColors:!0});return t&&(s.onBeforeCompile=o=>{o.uniforms.basaltScan={value:t},o.uniforms.basaltGrit={value:r.gritTexture||t},o.uniforms.basaltNormal={value:r.cliffNormal||t},o.uniforms.basaltBump={value:r.cliffNormal?1.4:0},o.vertexShader=`varying vec3 basaltCoord;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
basaltCoord = (instanceMatrix * vec4(position,1.0)).xyz;`),o.fragmentShader=`uniform sampler2D basaltScan, basaltGrit, basaltNormal;
       uniform float basaltBump;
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
       float glint = pow(max(0.,dot(reflection,normalize(vec3(.76,.79,-.65)))),18.);
       totalEmissiveRadiance += vec3(.056,.076,.082) * wet * reflectedSky*(.095+.62*rim)
         + vec3(.068,.073,.076)*glint*(.13+.87*wet);`)}),s}function jo(r,t){let s=$t(41123),o=[],u=[],l=[];function i(z,M,D){let k=D>.39?3:1,B=k+1;for(let U=0;U<=k;U++)for(let P=0;P<=k;P++){let _=U/k,F=P/k,j=o.length/3,L=z+(_-.54)*D*2.4,R=M+(F-.53)*D*2.1;o.push(L,t.height(L,R)+Math.min(.031,D*.076),-R),u.push(_,F),U*P&&l.push(j-B-1,j-1,j,j-B-1,j,j-B)}}let p=Vo(t),d=new G.Matrix4,v=Co(t.scan),c=[],e=new G.Color,n=new G.Euler,f=new G.Vector3;function a(z,M,D){let k=v&&M>=8,B=k?null:new G.InstancedMesh(_o(M,D),p,z.length);B&&(B.name="Basalt / "+D);let U=0;for(let[P,_,F]of z){let j=t.height(P,_),L=j-t.water(P);if(L<-F*.93||P>405&&P<448&&_>-76&&_<-29||Math.hypot(P,_)>200&&L>27)continue;let R=.81+.31*s(),O=Math.min(1,Math.max(0,.7-L*1.1)),H=(.054+.091*s())*(1-.38*O),E=M<0?.61+.52*s():.85+.4*s();if(d.makeRotationFromEuler(n.set(.52*s()-.26,s()*Yt,.58*s()-.29,"YXZ")),d.scale(f.set(F*(.89+s()*.35),F*E,F*(.8+s()*.27))),d.setPosition(P,j-(F>.46&&L>0?F*.09:0),-_),e.setRGB(H*R,H*.98,H*(.93+.14*O)),k||v&&P>7&&P<26&&_<4&&_>-7&&F>.27){let W=.5*F,V=t.height(P+W,_)-t.height(P-W,_),I=t.height(P,_+W)-t.height(P,_-W),Z=G.MathUtils.clamp(I/F,-.42,.42),J=G.MathUtils.clamp(V/F,-.42,.42),et=new G.Matrix4().makeRotationFromEuler(new G.Euler(Z*.69,0,J*.69));d.setPosition(0,0,0).premultiply(et),d.scale(f.set(.94,1,.9));let at=j-(L>0?.062*F:.014*F);d.setPosition(P,at,-_),e.multiplyScalar(L<0?1.12:.98),c.push({matrix:d.clone(),tint:e.clone(),p:new G.Vector3(P,at+.26*F,-_),scale:F})}else B.setMatrixAt(U,d),B.setColorAt(U++,e);F>.46&&L>-.6&&Math.abs(P)<450?t.rocks.push([P,_,.63*F]):F>.14&&P>45&&P<426&&L>-.7*F&&L<.28&&(t.riffles??(t.riffles=[])).push([P,_,.59*F]),F>.045&&L>-.02&&Math.abs(P)<140&&Math.abs(_)<127&&i(P,_,F)}B&&(B.count=U,r.add(B))}a(Kt.filter((z,M)=>M%2),8,33),a(Kt.filter((z,M)=>!(M%2)),8,77);let m=[[-18,-1],[0,0],[-4,16.25],[9,30]];function h(z,M,D){for(let k=1;k<m.length;k++){let[B,U]=m[k-1],[P,_]=m[k],F=P-B,j=_-U,L=Math.max(0,Math.min(1,((z-B)*F+(M-U)*j)/(F*F+j*j)));if(Math.hypot(z-B-F*L,M-U-j*L)<1+D)return!1}return!0}let b=[],g=[],x=[];for(let z=0;z<6100;z++){let M=z<2700?-11+s()*25:-36+s()*85,[D,k]=t.bank(M),B=D+k-1.6+s()*8.9,U=.023+Math.pow(s(),3)*.15;b.push([M,B,U])}for(let z=0;z<356;z++){let M=-144+310*s(),[D,k]=t.bank(M),B=D+(s()<.62?1:-1)*(k-4+12*s()),U=.11+Math.pow(s(),3)*.93;h(M,B,U)&&(U>.45?x:g).push([M,B,U])}for(let z=0;z<150;z++){let M=z<42?160:1020,D=(s()-.5)*M*2,k=(s()-.5)*M*2,[B,U]=t.bank(D);if(Math.abs(k-B)-U<11||Math.hypot(D,k)<34||D>370&&D<543&&k<5&&k>-190)continue;let P=(.0012+.003*s())*M;for(let _=0;_<5;_++){let F=D+(s()-.5)*P*5,j=k+(s()-.5)*P*2,L=P*(_?.22+.66*s():1);h(F,j,L)&&(Math.hypot(D,k)<85?x:g).push([F,j,L])}}a(x,3,138),a(g,1,933),a(b,0,225);let y=[],T=[];for(let[z,M,D]of Kt){if(z>100||t.height(z,M)<t.water(z)-.21)continue;let k=s()*Yt;for(let B=0;B<31;B++){let U=k+(s()-.5)*(B<23?2.75:Yt),P=D*(.54+.42*s())+s()*.48,_=Math.min(.405,D*(.047+.29*s()**3)),F=z+P*Math.cos(U),j=M+P*Math.sin(U);(h(F,j,_)||_<.18)&&(_>.123?y:T).push([F,j,_])}}for(let z=0;z<1070;z++){let M=-34+80*s(),[D,k]=t.bank(M),B=D+k+2.1+s()*9.3;s()>.2+t.cover(M,B)*.81&&T.push([M,B,.025+.133*s()**2])}a(y,2,71),a(T,0,268);let S=[],w=$t(270197);for(let z=0;z<1880;z++){let M=(z%4===0?-1:1)*(77+w()*760),[D,k]=t.bank(M),B=D+(w()-.5)*k*2.17,U=t.height(M,B)-t.water(M);if(U<-.55||U>.95||Math.hypot(M-401,B+49)<37)continue;let P=.25+1.18*w()**3;for(let _=0;_<7;_++){let F=-w()*8.2*P,j=(w()-.5)*P*4.1,L=P*(_?.15+.48*w():1),R=t.height(M+F,B+j)-t.water(M+F);R>-.61*L&&R<1.24&&S.push([M+F,B+j,L])}}a(S,1,795);let C=new G.MeshBasicMaterial({transparent:!0,depthWrite:!1,color:395274,opacity:.72,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});C.onBeforeCompile=z=>{z.vertexShader=`varying vec2 footprint;
`+z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
footprint=uv*2.0-1.0;`),z.fragmentShader=`varying vec2 footprint;
`+z.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a *= 1.0-smoothstep(.21,1.0,dot(footprint,footprint));`)};let A=new G.Mesh(Uo(o,u,l),C);return A.name="Basalt / contact shade",r.add(A),Lo(r,v,p,c)}function Ue(r,t){let s={value:0},o=jo(r,t),u=fe(r,t,s);return(l,i)=>{s.value=l,o(i),u(i)}}var ot=ct(require("three")),Tt=Math.PI*2,ut=2.39996323,N=([r,t,s],o,u,l=0)=>[r+Math.cos(o)*u,t+Math.sin(o)*u,s+l],ht=(r,t,s)=>r.map((o,u)=>o+(t[u]-o)*s),St=[.072,.118,.035],Jt=[.056,.139,.068],_e=[.331,.238,.099],st=[0,0,-.038];function Ro(r,t){let s=[],o=[],u=[];function l([c,e,n],f,a){s.push(c,n,-e);let m=.11+.89*Math.min(1,Math.max(0,n)*3.9);return o.push(...f.map(h=>h*a*m)),s.length/3-1}function i(c,e,n,f=St){for(let a=0;a<2;a++){let m=a*1.571,h=l(N(c,m,-n),f,.61);l(N(c,m,n),f,.82),l(N(e,m,-n*.74),f,.84),l(N(e,m,n*.74),f,1.3),u.push(h,h+1,h+2,h+1,h+3,h+2)}}function p(c,e,n,f,a,m,h=1,b=.3){let g=N(c,e,n*.56,f*.6+n*b),x=l(c,m,h*.59);l(N(g,e+1.57,-a,-a*.31),m,h*.79),l(N(g,e+1.57,.1*a,.14*a),m,h*1.36),l(N(g,e+1.57,a,-a*.52),m,h*.56),l(N(c,e,n,f),m,h*1.05),u.push(x,x+1,x+2,x,x+2,x+3,x+1,x+2,x+4,x+2,x+3,x+4)}function d(c,e,n){let f=N(st,c,e*.42,n*.8),a=N(st,c,e,n);i(st,f,.003),i(f,a,.002);let m=ht(St,Jt,t());for(let h=0;h<6;h++){let b=ht(f,a,h*.159);for(let g of[-1,1]){let x=1-h*.13,y=c+g*(1.1-.08*h),T=N(b,y,.075*x,.028*x),S=ht(b,T,.5),w=l(b,m,.77);l(N(S,y+1.57,-.01*x,.006),m,1.26),l(N(S,y+1.57,.01*x,-.001),m,.69),l(T,m,1.43),u.push(w,w+1,w+2,w+1,w+2,w+3)}}p(a,c,.041,.01,.011,m)}if(r==="rowan"){for(let c=0;c<5;c++)d(c*ut,.092+.137*t(),.15+.16*t());for(let c=0;c<6;c++)p(st,1+c*ut,.12+.08*t(),.04+.085*t(),.009,St,.82,.17)}if(r==="lupine"){let c=N(st,.82,.049,.333),e=N(c,.6,.054,.369);i(st,c,.006),i(c,e,.004);for(let f=0;f<7;f++){let a=f*ut,m=ht(st,c,.23+f*.127),h=N(m,a,.088+.075*t(),.1+.067*t());i(m,h,.0032,Jt);for(let b=0;b<7;b++){let g=b*Tt/7+a;p(h,g,.065+.038*t(),.024+.034*Math.sin(g-a)+.012*t(),.014,Jt,.76+.51*t())}}let n=ht([.18,.117,.35],[.178,.194,.423],t());for(let f=0;f<47;f++){let a=f/47,m=f*ut,h=ht(c,e,.43+.57*a),b=1.07-.71*a*a,g=.77+.34*t(),x=ht(n,[.53,.5,.67],a*a),y=N(h,m,.012*b,-.004),T=l(h,x,.44);l(N(y,m+1.57,-.012*b,.006),x,g),l(N(y,m+1.57,.012*b,.006),x,g*.74),l(N(h,m,.014*b,.024*b),x,1.48*g),l(N(y,m,.013*b,.009),[.616,.59,.71],g),l(N(h,m,.022*b,-.007),x,.49),u.push(T,T+1,T+2,T+1,T+2,T+3,T+1,T+4,T+5,T+2,T+4,T+5,T+1,T+2,T+4)}}if(r==="daisy"){d(.68,.16,.22),d(4.02,.15,.27);for(let c=0;c<3;c++){let e=ut*c,n=N(st,e,.055+.123*t(),.384+.201*t());i(st,n,.0028);for(let h=0;h<3;h++)p(ht(st,n,.34+h*.154),h*ut+e,.052,.047,.011,St);let f=l(N(n,e,0,.006),[.61,.344,.041],1),a=Tt*t(),m=[.77,.755,.67];for(let h=0;h<9;h++){let b=a+h*Tt/9,g=.008*Math.sin(b-e),x=N(n,b,.005,g*.26),y=N(n,b,.019+.006*t(),g+.003),T=l(x,m,.65);l(N(y,b+1.57,-.005),m,.78),l(N(y,b+1.57,.005,.002),m,1);let S=l(x,_e,1);l(N(n,b+Tt/9,.005,.002*Math.sin(b+Tt/9-e)),_e,1),u.push(T,T+1,T+2,f,S,S+1)}}}if(r==="oats"){let c=ht([.19,.135,.046],[.42,.322,.149],t());for(let e=0;e<3;e++){let n=ut*e,f=N(st,n,.021+.06*t(),.234+.166*t()),a=N(f,n,.038+.086*t(),.134+.097*t()),m=N(a,n,.068,.131);i(st,f,.003),i(f,a,.0026,c),i(a,m,.0023,c);for(let h=0;h<10;h++){let b=n+h*ut,g=ht(a,m,h*.105),x=N(g,b,.009+.023*t(),.034+.016*t()),y=l(g,c,.69);l(N(x,b+1.57,-.003,-.019),c,1.36),l(N(x,b+1.57,.002,-.012),c,1),l(x,c,1.23),u.push(y,y+1,y+2,y+1,y+2,y+3)}}for(let e=0;e<13;e++){let n=e*ut,f=t()<.25?c:St,a=N(st,n,.029+.044*t(),.115+.126*t()),m=N(a,n,.039+.085*t(),.15-.23*t()),h=l(N(st,n+1.57,-.009),f,.25);l(N(st,n+1.57,.009),f,.39),l(N(a,n+1.57,-.006),f,1.34),l(N(a,n+1.57,.006),f,.82),l(m,f,1.07),u.push(h,h+1,h+2,h+1,h+2,h+3,h+2,h+3,h+4)}}let v=new ot.BufferGeometry;return v.setAttribute("position",new ot.Float32BufferAttribute(s,3)),v.setAttribute("color",new ot.Float32BufferAttribute(o,3)),v.setIndex(u),v}function Ce(r,t){let s=1853169,o=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,u={lupine:[],daisy:[],oats:[],rowan:[]},l=t.rocks.filter(([n,f])=>n>-27&&n<34&&f>-4&&f<35);function i(n,f,a,m,h,b){let g=o()*Tt;for(let x=0;x<m;x++){let y=g+x*ut+o()*.82,T=h*Math.sqrt(x/m),S=f+T*Math.cos(y),w=a+T*Math.sin(y),C=t.height(S,w);if(C-t.water(S)<.166||Math.hypot(S,w)<.68||Math.hypot(S+4,w-16.25)<.48||l.some(([z,M,D])=>(z-S)**2+(M-w)**2<D*D*1.29))continue;let A=b*(.68+.51*o())*(1-.18*T/h);w>4.5&&n!=="rowan"||u[n].push([S,C,-w,w>4.5?A*.68:A])}}for(let[n,f,a]of[[-10.68,18.64,1.13],[-9.93,19.46,.98],[-8.4,14.77,.94],[-3.2,19.2,.85],[.41,17.98,1.04],[1,18.33,.97],[4.1,14.4,.89],[-8.8,8.12,.89],[-13.8,9.7,.81],[4.81,4.42,.67],[9.4,6.5,.72],[12.3,27.6,.92],[7.3,29.04,.95],[5.28,26.32,.95],[-21.1,2.7,.8],[-12,2.31,.72]])i("lupine",n,f,3+Math.floor(3*o()),.46,a),i("rowan",n-.23,f+.24,4,.71,.96*a),i("oats",n+.26,f-.21,5,.64,a);for(let[n,f]of[[-12.4,17.39],[-11.6,15.3],[-8.9,18.9],[-6,15.4],[-.32,15.92],[1.25,17.35],[2.79,1.12],[4.4,2.02],[5.83,.48],[10.53,1.4],[-12,-.18],[-21,1.3]])i("daisy",n,f,4,.43,f<3?.54:1.03),i("rowan",n,f,5,.6,f<3?.54:1.03);for(let[n,f,a]of l)if(!(f<-.94))for(let m=0;m<3;m++){let h=.11+o()*3,b=1.35*a+.16,g=n+b*Math.cos(h),x=f+b*Math.sin(h);i(m?"rowan":"oats",g,x,5,.46,.52+.43*o())}for(let n=0;n<92;n++){let f=o()*28-16,a=n<39?13.7+o()*7.9:o()*26+4;n%4===0&&i("daisy",f,a,4,.65,.96),i("oats",f,a,5,.94,.84+.47*o()),n%2&&i("rowan",f,a,4,.74,1.12)}for(let n=0;n<68;n++){let f=n<32?o()*14-1:o()*37-21,a=.37+o()**1.48*5.16,m=.24+.41*o()+.066*a;i(n%3?"rowan":"oats",f,a,3,.31,m)}let p={value:0},d=new ot.MeshBasicMaterial({vertexColors:!0,side:ot.DoubleSide});d.customProgramCacheKey=()=>"krossaBotany",d.onBeforeCompile=n=>{n.uniforms.meadowTime=p,n.vertexShader=`uniform float meadowTime;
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
    `)};let v=new ot.Matrix4,c=new ot.Color,e=new ot.Group;e.name="Krossá / riparian flora";for(let[n,f]of Object.entries(u))for(let a=0;a<3;a++){let m=f.filter((b,g)=>g%3===a);if(!m.length)continue;let h=new ot.InstancedMesh(Ro(n,o),d,m.length);h.name="Krossá / "+n,m.forEach(([b,g,x,y],T)=>{let S=Tt*o(),w=y*(.88+.39*o()),C=w*Math.cos(S),A=w*Math.sin(S);v.set(C,0,A,b,0,y,0,g,-A,0,C,x,0,0,0,1),h.setMatrixAt(T,v);let z=.69+.52*o();c.setRGB(z*(.77+.52*o()),z,z*(.83+.28*o())),x<-4.5&&c.multiply(new ot.Color(.85,.6,.27)),h.setColorAt(T,c)}),e.add(h)}return r.add(e),(n,f)=>{p.value=n;let a=f.position;e.visible=Math.abs(a.x)<65&&Math.abs(a.z+13)<53&&a.y<38}}var tt=ct(require("three"));async function Le(r,t){let s=44369,o=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,{sin:u,cos:l,min:i,max:p}=Math;function d(h){let b=[],g=[],x=[],y=6+h,T=Array.from({length:y},()=>.76+o()*.36);for(let w=0;w<2;w++)for(let C=0;C<y;C++){let A=C*2*Math.PI/y+.09*o()+.11*w,z=T[C]*(w?.69+o()*.22:1);b.push(z*l(A),w?.31+.12*u(A)+.12*o():-.22,-z*u(A));let M=w?.67+o()*.41:.18;g.push(M,M,M);let D=(C+1)%y;w&&x.push(C,D,C+y,D,D+y,C+y,C+y,D+y,y*2)}b.push(-.07,.54,.019),g.push(1.23,1.24,1.25);let S=new tt.BufferGeometry;return S.setAttribute("position",new tt.Float32BufferAttribute(b,3)),S.setAttribute("color",new tt.Float32BufferAttribute(g,3)),S.setIndex(x),S.computeVertexNormals(),S}let v=[d(0),d(1),d(2)],c=new tt.MeshPhongMaterial({vertexColors:!0,shininess:32,specular:2304560});c.onBeforeCompile=h=>{h.uniforms.gravel={value:t.gritTexture},h.vertexShader=`varying vec3 stonePoint;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
stonePoint=(instanceMatrix*vec4(position,1.)).xyz;`),h.fragmentShader=`varying vec3 stonePoint; uniform sampler2D gravel;
`+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=.57+1.13*smoothstep(.03,.29,texture2D(gravel,(stonePoint.xz+stonePoint.y*.51)*5.6).r);`)};let e=new tt.MeshBasicMaterial({color:198667,transparent:!0,opacity:.63,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});e.onBeforeCompile=h=>{h.vertexShader=`varying vec2 pShadow;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pShadow=uv*2.-1.;`),h.fragmentShader=`varying vec2 pShadow;
`+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a*=1.-smoothstep(.10,.93,dot(pShadow,pShadow));`)};let n=new tt.PlaneGeometry(3.63,3.36);n.rotateX(-Math.PI/2);let f=[],a=new tt.Matrix4,m=new tt.Color;for(let h=-32;h<40;h+=4){t.busy()&&await t.breathe();let b=[],g=[],[x,y]=t.bank(h+2);for(let w=0;w<22;w++)g.push([h+o()*4,x+y+o()*5,.084+o()*.45]);for(let w=0;w<6700;w++){let[C,A,z]=g[w%g.length],M=h+4*o(),D=x+y-1.8+7.2*o();if(w>3750){let H=o()*6.283,E=z*Math.sqrt(o());M=C+E*l(H),D=A+.64*E*u(H)}let k=t.height(M,D),B=k-t.water(M);if(B<-.065||B>.755||t.cover(M,D)>.23)continue;let U=.41+.26*u(1.8*M-7*D+.6*u(4*M))+.13*u(16*M+10*D)+.12*l(.5*M+3*D);if(w<3750&&o()>.56+U)continue;let P=(.0058+o()**3*.029)*(.77+.87*U),_=(o()-.5)*2.1+.28*u(.3*M+D),F=.47+.51*o(),j=.43+.74*o(),L=P*l(_),R=P*u(_),O=(.015+.093*o()**2.45)*(B<.12?.64:1);b.push({x:M,y:D,z:k,s:P,q:F,v:j,a0:L,a1:R,lum:O})}let T=new tt.InstancedMesh(v[(h+32)/4%3],c,b.length),S=new tt.InstancedMesh(n,e,b.length);b.forEach(({x:w,y:C,z:A,s:z,q:M,v:D,a0:k,a1:B,lum:U},P)=>{a.set(k,0,B*M,w,0,z*D,0,A-6e-4,-B,0,k*M,-C,0,0,0,1),T.setMatrixAt(P,a);let _=o();T.setColorAt(P,m.setRGB(U*(.79+.45*_),U*(.95+.06*_),U*(1.14-.24*_))),a.setPosition(w-z*.14,A+.0024,-C+z*.15),S.setMatrixAt(P,a)}),r.add(T,S),f.push({x:h+2,y:x+y+2,pebbles:T,contact:S})}s=109774;for(let h=-160;h<440;h+=32){t.busy()&&await t.breathe();let b=new Map,g=h>=288&&h<=384?1350:420;for(let x=0;x<g;x++){let y=h+o()*32,[T,S]=t.bank(y),w=T+(o()-.5)*2.39*S,C=t.height(y,w)-t.water(y);if(C<-.13||C>1.18||t.cover(y,w)>.28||y>405||Math.abs(y)<44&&w>-14)continue;let A=Math.floor(w/32);b.has(A)||b.set(A,[]);let z=b.get(A),M=1.3+o()*6.5,D=.045+.173*o()**2,[k]=t.bank(y+3),B=(k-T)/3+(o()-.5)*.44;for(let U=0;U<32;U++){let P=o()**1.8,_=P*M,F=y-_,j=w-B*_+(o()+o()-1)*(.53+P*.89),L=(.028+D*o()**2)*(1.24-.68*P),R=t.height(F,j),O=R-t.water(F);if(O<-.37*L||O>1.45||t.cover(F,j)>.31)continue;let H=Math.atan(B)+(o()-.5)*2.47,E=.54+.47*o(),W=.53+.88*o(),V=L*l(H),I=L*u(H),Z=.5*(t.height(F+L,j)-t.height(F-L,j)),J=.5*(t.height(F,j+L)-t.height(F,j-L)),et=(Z*V+J*I)/L,at=(Z*I-J*V)*E/L;a.set(V,0,I*E,F,et,L*W,at,R-.038*L,-I,0,V*E,-j,0,0,0,1);let zt=(.025+.134*o()**2)*(O<.085?.54:1),Mt=o();F>45&&L>.087&&O<.09&&(t.riffles??(t.riffles=[])).push([F,j,.82*L]),z.push([a.clone(),m.setRGB(zt*(.79+Mt*.51),zt,zt*(1.17-.38*Mt)).clone()])}}for(let[x,y]of b){if(!y.length)continue;let T=new tt.InstancedMesh(v[Math.floor(o()*3)],c,y.length),S=new tt.InstancedMesh(n,e,y.length);for(let w=0;w<y.length;w++){let[C,A]=y[w];T.setMatrixAt(w,C),T.setColorAt(w,A),C.elements[13]+=.006,S.setMatrixAt(w,C)}r.add(T,S),f.push({x:h+12,y:x*32+16,pebbles:T,contact:S,bar:!0})}}return(h,b)=>{let g=b.position;for(let x of f){let y=Math.hypot(x.x-g.x,x.y+g.z,g.y);x.pebbles.visible=y<(x.bar?95:31),x.contact.visible=y<(x.bar?66:16)}}}var Q=ct(require("three")),Oo=`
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
  vec2 off=2.*st-1.;
  c*=1.-.095*dot(off,off);
  float daylight=smoothstep(-.19,.15,solar);
  float gold=1.-smoothstep(.02,.41,abs( solar ));
  c*=mix(vec3(.039,.072,.147),vec3(1.),daylight)*mix(vec3(1.),vec3(1.24,.78,.57),gold);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  gl_FragColor.rgb+=(grain-.5)*.006;
}`;function Ve(r,t,s){let o=new Q.WebGLRenderTarget(1,1,{samples:Math.min(4,r.capabilities.maxSamples),depthTexture:new Q.DepthTexture(1,1,Q.UnsignedIntType),colorSpace:Q.SRGBColorSpace,depthBuffer:!0}),u=new Q.Scene,l=new Q.OrthographicCamera(-1,1,1,-1,0,2),i={solar:{value:1},source:{value:o.texture},depth:{value:o.depthTexture},pixel:{value:new Q.Vector2},focus:{value:0},invScale:{value:new Q.Vector2},zNear:{value:1},zFar:{value:1e4}},p=new Q.ShaderMaterial({depthTest:!1,depthWrite:!1,uniforms:i,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Oo}),d=new Q.Mesh(new Q.PlaneGeometry(2,2),p);return d.frustumCulled=!1,u.add(d),(v,c,e=12)=>{if(i.solar.value=Math.sin((e-6)*Math.PI/12),i.focus.value=c,!v){r.render(t,s);return}let{width:n,height:f}=r.domElement;(n!==o.width||f!==o.height)&&o.setSize(n,f),i.pixel.value.set(1/n,1/f),i.invScale.value.set(1/s.projectionMatrix.elements[0],1/s.projectionMatrix.elements[5]),i.zNear.value=s.near,i.zFar.value=s.far,r.setRenderTarget(o),r.render(t,s),r.setRenderTarget(null),r.render(u,l)}}var Re=[[0,"草甸启程"],[6,"溯河而上"],[22,"双瀑环绕"],[37,"雪峰入云"],[52,"俯瞰河洲"],[64,"重返水面"],[75,"贴水入谷"],[88,"轻返草坡"]],Oe=[[0,-43,-30,.82,.9,5.3,57],[5,-34,-29,.8,.8,5.3,55],[9,-27,-22,1.26,3.4,4.1,56],[13,-21,-7,2.24,10.6,2.4,61],[17,-17,7,2.98,13.5,.4,63],[21,-14,16.7,2.29,4,1.8,59],[24,-9.6,18.7,2.09,-1.4,1.5,59],[27,1,17.9,3.38,-9.2,2.1,64],[31,44,10.5,7.6,-10,2.1,67],[35,141,-3,13.3,-8.8,1.4,67],[39,260,-8,13.2,-12.8,1.6,63],[43,335,-14,10.5,-24.2,5.1,64],[47,352,-30,11.5,-19.1,7.1,65],[51,362,-47,13.4,-2.5,6.6,70],[54,362,-59,17.7,11.4,2.1,71],[58,350,-70,33.4,19,-10,68],[62,325,-74,56,15,-14.3,69],[67,200,-57,96,6,-7.1,71],[73,-91,9,145,-3.6,-3.85,70],[78,-339,62,170,-3.7,-4.1,64],[81,-401,68,159,-3.3,-4.7,62],[85,-330,34,103,-4.4,-6.3,64],[89,-181,-6,45,-5.4,-5,65],[92,-91,-25,13.1,-1.6,-1.7,62],[94,-57,-29,3.9,-.2,2.5,60],[96,-43,-30,.82,.9,5.3,57]],yt=Oe.at(-1)[0],Io=21,mt=Oe.slice(0,-1).map(([r,...t])=>[(yt+r-Io)%yt,...t]).sort((r,t)=>r[0]-t[0]);mt.push([yt,...mt[0].slice(1)]);var Lt=mt.length-1;function Go(r,t){let s=mt[r?r-1:Lt-1],o=mt[r],u=mt[r<Lt?r+1:1],l=o[0]-s[0]+(r?0:yt),i=u[0]-o[0]+(r<Lt?0:yt),p=(o[t]-s[t])/l,d=(u[t]-o[t])/i;return p*d<=0?0:3*(l+i)/((2*i+l)/p+(i+2*l)/d)}var je=mt.map((r,t)=>r.map((s,o)=>o?Go(t,o):1));function Ie(r,t){let s=0;for(;s<Lt-1&&r>=mt[s+1][0];)s++;let o=mt[s],u=mt[s+1],l=u[0]-o[0],i=Math.max(0,Math.min(1,(r-o[0])/l)),p=i*i*(3-2*i);function d(e){return o[e]+p*(u[e]-o[e])+l*i*(1-i)*((1-i)*je[s][e]-i*je[s+1][e])}let v=Math.PI/180,c=Math.max(.89,Math.min(1.95,t));return{x:d(1),y:d(2),z:d(3),yaw:d(4)*v,pitch:d(5)*v,fov:2*Math.atan(Math.tan(d(6)*.5*v)/c)/v}}async function Ge(r,t,s,o){let u=await fetch(t.url,{signal:s});if(!u.ok||!u.body)throw Error(r+" HTTP "+u.status);let l=u.body.pipeThrough(new TransformStream({transform(v,c){o(v.length),c.enqueue(v)}}));r.endsWith(".bin")&&(l=l.pipeThrough(new DecompressionStream("gzip")));let i=new Uint8Array(await new Response(l).arrayBuffer());if(i.length!==t.raw)throw Error("Incomplete asset "+r);if(r==="ground.bin"){let v=new Uint8Array(i.length),c=i.length/4;for(let e=0;e<v.length;e++)v[e]=i[e%4*c+(e>>>2)]+(e<4?0:v[e-4]);return v}if(!r.endsWith(".webp"))return i;let p=new Image,d=URL.createObjectURL(new Blob([i],{type:"image/webp"}));try{return p.src=d,await p.decode(),p}finally{URL.revokeObjectURL(d)}}var Ne=[[-12.94,18.22,1.01,.032,-.113,.683,"草叶近景"],[13.08,-1.17,.826,-.1,-.132,.682,"黑石水线"],[-26.82,-25.92,.82,.055,-.082,.702,"冰河浅滩"],[-10.8,-10.9,5.05,1.328,-.039,.337,"风过草坡"],[352,-30,7.3,-.333,.124,.634,"双瀑潭"],[104,-18,74,-.103,.079,.454,"云中雪峰"]];function qe(r){let{abs:t}=Math,s=new Map;for(let[u,l,i]of r.rocks)for(let p=Math.floor((u-i-.22)/5);p<=Math.floor((u+i+.22)/5);p++)for(let d=Math.floor((l-i-.22)/5);d<=Math.floor((l+i+.22)/5);d++){let v=p*1e4+d;s.has(v)||s.set(v,[]),s.get(v).push([u,l,(i+.21)**2])}function o(u,l,i){if(t(u)>4700||t(l)>4400)return null;let p=r.height(u,l);if(i!==void 0&&t(p-i)>.24||r.water(u)-p>.42)return null;let d=s.get(Math.floor(u/5)*1e4+Math.floor(l/5));if(d){for(let[v,c,e]of d)if((v-u)**2+(c-l)**2<e)return null}return p}return o}var Vt={"ground.bin":{raw:19899068,size:11713983},"scan.bin":{raw:270900,size:239336},"hiker.bin":{raw:392032,size:288651},"moss.webp":{raw:266196,size:266196},"cliff.webp":{raw:548262,size:548262},"grit.webp":{raw:297494,size:297494},"mossNormal.webp":{raw:604164,size:604164},"cliffNormal.webp":{raw:551250,size:551250},"gritNormal.webp":{raw:540760,size:540760},"cameras.json":{raw:249,size:249}};var{cos:jt,sin:At,atan2:Ee,hypot:Rt,abs:We}=Math,{clamp:wt,damp:qo}=K.MathUtils,te=[...Ne,[238,0,125,.45,-Math.PI/2,.96,"分汊正俯"],[29,-5.6,6.7,.16,-1.37,.99,"浅滩河床"]],Qt=["隔水黑岸","草甸望谷","分汊河洲","贴水双瀑","坡上回眸",...te.map(r=>r[6])];async function Eo(r,t,s,o=!1,u){let l={},i=new AbortController,p=Object.values(Vt).reduce((V,I)=>V+I.size,0),d=0,v,c=-1;function e(V){d+=V,clearTimeout(v),v=setTimeout(()=>i.abort(),48e3);let I=Math.floor(d*100/p);I!==c&&(c=I,s("正在载入冰岛河谷　"+I+"%"))}try{e(0),await Promise.all(Object.keys(Vt).map(async V=>{l[V]=await Ge(V,{url:t[V],...Vt[V]},i.signal,e)}))}finally{clearTimeout(v),i.abort()}s("正在铺设河床、岩壁与草甸");let n={};for(let V of["moss","cliff","grit","mossNormal","cliffNormal","gritNormal"]){let I=n[V]=new K.Texture(l[V+".webp"]);I.wrapS=I.wrapT=K.RepeatWrapping,I.colorSpace=V.endsWith("Normal")?K.NoColorSpace:K.SRGBColorSpace,I.anisotropy=4,I.needsUpdate=!0}let f=JSON.parse(new TextDecoder().decode(l["cameras.json"])),a=ve(l["ground.bin"]);a.atmosphere=u,Object.assign(a,{scan:l["scan.bin"],cliffTexture:n.cliff,gritTexture:n.grit,cliffNormal:n.cliffNormal,gritNormal:n.gritNormal});let m=new K.Scene,h=new K.PerspectiveCamera(50,1,.12,14600);m.background=new K.Color(13359840),m.fog=new K.FogExp2(11779782,179e-6);let b=new K.DirectionalLight(16773589,1.7);b.position.set(.76,.79,-.65),m.add(b,new K.HemisphereLight(15398143,9668217,1.8));let g=0;a.busy=()=>o&&performance.now()>g,a.breathe=async()=>{globalThis.scheduler?.yield?await globalThis.scheduler.yield():await new Promise(V=>setTimeout(V,0)),g=performance.now()+9};let x=[];for(let V of[Ue,Ce,Le,ge,Ae])await new Promise(I=>setTimeout(I,0)),x.push(await V(m,a,n));let y=Ve(r,m,h),T=Be(m,a,l),S=qe(a);for(let V of Object.keys(l))delete l[V];if(T(-1),o&&r.compileAsync){let V=r.getRenderTarget(),I=new K.WebGLRenderTarget(4,4,{colorSpace:K.SRGBColorSpace}),Z;try{r.setRenderTarget(I),Z=r.compileAsync(m,h).catch(()=>{})}finally{r.setRenderTarget(V),I.dispose()}let J=new Set(Object.values(n));m.traverse(et=>{for(let at of Object.values(et.material?.uniforms||{}))at.value?.isTexture&&at.value.image&&!at.value.isRenderTargetTexture&&J.add(at.value)});for(let et of J)await a.breathe(),r.initTexture(et);await Z}let w=0,C=0,A=0,z=0,M=0,D=!1,k=!1,B=0,U=-1,P="",_=56,F=new K.Vector2;function j(V){return V<5?2*Math.atan(18/f[V][2]/wt(h.aspect,1.04,2.37))*180/Math.PI:(h.aspect<1?73:59)*te[V-5][5]}function L(V){if(Qt[V]){if(D=!0,k=!1,U=V,P=Qt[V],B=0,V<5){let[I,Z]=f[V];[w,C,A]=I,z=Ee(Z[1]-C,Z[0]-w),M=Ee(Z[2]-A,Rt(Z[0]-w,Z[1]-C)),T(V)}else{let[I,Z,J,et,at]=te[V-5];w=I,C=Z,A=Math.max(a.height(w,C),a.water(w))+J,z=et,M=at,T(V===8?2:-1)}_=j(V)}}function R(){D=k=!1,U=-1,B=0,T(-1)}function O(){D||(D=!0,_=h.fov)}function H(){if(O(),k)return k=!1,!0;for(let V of[0,.65,1.5,3,6,12,24,46,80,120,160,230,320])for(let I=0;I<(V?24:1);I++){let Z=w+jt(I*Math.PI/12)*V,J=C+At(I*Math.PI/12)*V,et=S(Z,J);if(et!=null)return w=Z,C=J,A=et+1.63,B=0,k=!0,U=-1,T(-1),_=h.aspect<1?73:59,M=wt(M,-.22,.22),!0}return!1}function E(V,I,Z,J){let{keys:et,dx:at,dy:zt,dt:Mt,pulse:Xe}=Z,lt=it=>+et.has(it);r.getDrawingBufferSize(F),h.aspect=F.x/F.y;let ee=0;if(J){let it=J.position;w=it.x,C=-it.z,A=it.y,h.fov=J.fov,h.quaternion.copy(J.quaternion);let pt=new K.Euler().setFromQuaternion(h.quaternion,"YXZ");z=pt.y+Math.PI/2,M=pt.x}else if(D){z+=at+Mt*(lt("ArrowLeft")-lt("ArrowRight")),M=wt(M+zt+.88*Mt*(lt("ArrowUp")-lt("ArrowDown")),-Math.PI/2,Math.PI/2);let it=lt("KeyW")-lt("KeyS")+Xe,pt=lt("KeyD")-lt("KeyA"),Ft=lt("KeyE")-lt("KeyQ"),Pt=Rt(it,pt,Ft),Ot=lt("ShiftLeft")||lt("ShiftRight");if(Pt>.001){U>=0&&(T(-1),U=-1);let Bt=k?2.25:wt(4+.38*(A-a.height(w,C)),4,76);Bt*=Mt*(Ot?3:1)/Math.max(1,Pt);let oe=it*(k?1:jt(M)),It=Bt*(oe*jt(z)+pt*At(z)),Gt=Bt*(oe*At(z)-pt*jt(z));if(k){let Nt=Math.max(1,Math.ceil(Rt(It,Gt)/.12)),ae=It/Nt,ne=Gt/Nt,He=w,Ze=C;for(let re=0;re<Nt;re++){let Ye=a.height(w,C);for(let[qt,Et]of[[ae,ne],[ae,0],[0,ne]])if(!(We(qt)+We(Et)<1e-7||S(w+qt,C+Et,Ye)==null)){w+=qt,C+=Et;break}}B+=Rt(w-He,C-Ze)*4.4,ee=.018*At(B)}else w=wt(w+It,-4700,4700),C=wt(C+Gt,-4400,4400),A=wt(A+Bt*(Ft+At(M)*it),Math.max(a.height(w,C)+1.16,a.water(w)+.62),1880)}k&&(A=qo(A,a.height(w,C)+1.63,14,Mt)),U<0&&(P=k?"河谷徒步":"河谷飞行"),h.fov=U>=0?j(U):_}else{let it=(I+yt)%yt,pt=Ie(it,h.aspect);({x:w,y:C,z:A,yaw:z,pitch:M}=pt),h.fov=pt.fov,P=Re.reduce((Ft,[Pt,Ot])=>it>=Pt?Ot:Ft,"")}h.position.set(w,A+ee,-C),J||h.rotation.set(M,z-Math.PI/2,0,"YXZ"),h.near=wt((A-a.height(w,C))*.012,.105,1.7),h.updateProjectionMatrix();for(let it of x)it(V,h);return u.place(h.position,.001,"valley"),y(!0,U===5?2.35:U===6?2.64:0,Z.hour),"克罗萨　·　"+P}function W(V,I){let Z=-I,J=a.height(V,Z),[et,at]=a.bank(V);return Math.abs(Z-et)<at*1.05?Math.max(J,a.water(V)):J}return{cam:h,surface:W,draw:E,resume:R,take:O,look:L,names:Qt,walkMode:H,get walking(){return k},get manual(){return D}}}

return module.exports.krossa;}