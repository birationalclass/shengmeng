export default function prefab(T){const module={exports:{}},require=()=>T;
var Ye=Object.create;var Rt=Object.defineProperty;var Ke=Object.getOwnPropertyDescriptor;var $e=Object.getOwnPropertyNames;var Je=Object.getPrototypeOf,Qe=Object.prototype.hasOwnProperty;var to=(n,e)=>{for(var s in e)Rt(n,s,{get:e[s],enumerable:!0})},ce=(n,e,s,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let u of $e(e))!Qe.call(n,u)&&u!==s&&Rt(n,u,{get:()=>e[u],enumerable:!(o=Ke(e,u))||o.enumerable});return n};var ut=(n,e,s)=>(s=n!=null?Ye(Je(n)):{},ce(e||!n||!n.__esModule?Rt(s,"default",{value:n,enumerable:!0}):s,n)),eo=n=>ce(Rt({},"__esModule",{value:!0}),n);var Xo={};to(Xo,{krossa:()=>Wo});module.exports=eo(Xo);var Z=ut(require("three"));var Y=ut(require("three"));var G=ut(require("three")),le=102.4,xt=512;function Yt(n){let e=n|0;return()=>((e=Math.imul(1664525,e)+1013904223|0)>>>0)/4294967296}var Pt=G.MathUtils.smoothstep;function oo(){let n=Yt(14087),e=Float32Array.from({length:65536},n);function s(i,m){let d=Math.floor(i),g=Math.floor(m),c=d&255,t=g&255,r=d+1&255,l=g+1&255,a=(i-d)**2*(3-2*(i-d)),h=(m-g)**2*(3-2*(m-g));return(1-h)*((1-a)*e[256*t+c]+a*e[256*t+r])+h*((1-a)*e[256*l+c]+a*e[256*l+r])}let o=new Uint8Array(xt*xt*4),u=i=>Math.round(255*Math.min(1,Math.max(0,i)));for(let i=0;i<xt;i++)for(let m=0;m<xt;m++){let d=(m+.5)*le/xt-51.2,g=(i+.5)*le/xt-51.2,c=d+.24*g,t=g-.11*d,r=s(c*.062+7,t*.086),l=s(c*.22,t*.44+2),a=s(c*1.05,t*.72),h=t+1.74*l+.52*a+1.85*r,p=s(c*.081+13,(t+.95*r+.57*l+.13*a)*.83),v=s(c*.42+4,h*1.61+35),x=s(c*.099+54,t*.22+72),b=Pt(.27*r+.19*x+.43*p+.11*a,.235,.723),y=.1*r+.14*l+.35*p+.11*a+.13*v+.17*s(d*2.29,g*2.37),M=Pt(y,.246,.692),A=Pt(.37*s(c*.055,t*.063+3)+.15*x+.41*p+.07*v,.24,.77),T=4*(m+xt*i);o[T]=u(M),o[T+1]=u(.06+.87*b+.13*(v-.5)),o[T+2]=u(A),o[T+3]=u(.56*l+.3*a+.14*v)}let f=new G.DataTexture(o,xt,xt);return f.wrapS=f.wrapT=G.RepeatWrapping,f.magFilter=G.LinearFilter,f.minFilter=G.LinearMipmapLinearFilter,f.generateMipmaps=!0,f.needsUpdate=!0,f}var Kt=`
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
`;function ao(n,e,s,o){let u=Yt(s),f=[],i=[],m=[],d=[];for(let c=0;c<e;c++){let t=c*2.399963+u()*.95,r=Math.cos(t),l=Math.sin(t),a=Math.sqrt(u()),h=.14+.185*u()+.084*(1-a),p=u()<.071,v=p?.345+u()*.109:h,x=p?.04+u()*.24:.11+.33*u()+.48*a*a,b=p?.025:.032+.33*a*a+.22*u(),y=(u()-.5)*2.9,M=(u()-.5)*1.14,A=(p?81e-5:.0022+.0021*u())*o,T=p?.99:u(),_=.68+.57*u(),D=r*a*.068*o,k=l*a*.068*o,w=f.length/3;for(let z=0;z<=n;z++){let S=z/n,P=v*x*S*(.16+.84*S),L=t+M*S*S,F=D+Math.cos(L)*P,U=k+Math.sin(L)*P,B=v*(S-b*S*S*S*S)-.019*(1-S),R=L+y*S,C=A*(.91+.28*Math.sin(3.8*S))*(1-.56*S);p&&(C=A*(.76+1.95*Pt(S,.72,.83)));for(let I of z===n?[0]:[-1,1])f.push(F,B,U),i.push(S,T,_,c*.582),m.push(-Math.sin(R),Math.cos(R),I*C,I);if(z===n)break;let V=w+2*z;d.push(V,V+1,V+2),z<n-1&&d.push(V+1,V+3,V+2)}}let g=new G.BufferGeometry;return g.setAttribute("position",new G.Float32BufferAttribute(f,3)),g.setAttribute("leaf",new G.Float32BufferAttribute(i,4)),g.setAttribute("edge",new G.Float32BufferAttribute(m,4)),g.setIndex(d),g}var no=`
  attribute vec4 origin, traits;
  attribute vec4 leaf, edge;
  uniform vec2 fade;
  uniform sampler2D shadeField, clouds;
  uniform vec3 airSun;
  uniform float px;
  varying vec3 dye;
  varying vec2 fold;
  #include <fog_pars_vertex>
  ${Kt}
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
`,ro=`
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
`;function so(n,e,s,o,u,f){let[i,m,d,g,c,t,r]=u,l=ao(d,g,7021+251*f,r),a=new G.ShaderMaterial({side:G.DoubleSide,fog:!0,vertexShader:no,fragmentShader:ro,uniforms:{...G.UniformsUtils.clone(G.UniformsLib.fog),stand:{value:e.stand},windClock:s,px:o,airSun:e.atmosphere.uniforms.airSun,clouds:e.grassCloud,shadeField:e.grassShade,fade:{value:new G.Vector2(c,t)}}}),h=new Map,p=[],v=Math.floor(i*i*m),x=new G.Group;x.name="Meadow / "+t+" m",n.add(x);function b(T,_){let D=Yt(Math.imul(T,73856093)^Math.imul(_,19349663)^Math.imul(1371+f,5711)),k=p.pop(),w=k?k.geometry:new G.InstancedBufferGeometry,z=Math.round(Math.sqrt(v)),S=Math.ceil(v/z);if(!k){for(let C in l.attributes)w.setAttribute(C,l.attributes[C]);w.setIndex(l.index);for(let C of["origin","traits"])w.setAttribute(C,new G.InstancedBufferAttribute(new Float32Array(S*z*4),4).setUsage(G.DynamicDrawUsage));w.boundingSphere=new G.Sphere}let P=w.attributes.origin,L=w.attributes.traits,F=0,U=1/0,B=-1/0;for(let C=0;C<S*z;C++){let V=(T+(C%z+D())/z)*i,I=(_+((C/z|0)+D())/S)*i,X=e.cover(V,I);if(X<.04||D()>1.16*X)continue;let E=e.height(V,I),W=(e.height(V+.13,I)-E)/.13,J=(e.height(V,I-.13)-E)/.13;if(W*W+J*J>.86)continue;let rt=D()*6.283185,j=Math.sqrt(((V+4)*.6)**2+(I-16.25)**2),N=.82+.18*Pt(j,.1,.62),K=(.78+.46*D())*(.56+.49*X)*N*(f===4?.63:1);P.setXYZW(F,V,E,-I,K),L.setXYZW(F++,Math.cos(rt),Math.sin(rt),W,J),U=Math.min(E,U),B=Math.max(E,B)}let R=k||new G.Mesh(w,a);return F?(w.instanceCount=F,P.needsUpdate=L.needsUpdate=!0,w.boundingSphere.center.set((T+.5)*i,(U+B)*.5,-(_+.5)*i),w.boundingSphere.radius=Math.hypot(i*.71,(B-U)*.5)+1.03,x.add(R),R):(p.push(R),null)}let y,M,A=Math.ceil(t/i+.52);return T=>{let _=T.position.x,D=-T.position.z;if(x.visible=T.position.y-e.height(_,D)<t+2,!x.visible)return;let k=Math.floor(_/i),w=Math.floor(D/i);if(!(y===k&&M===w)){y=k,M=w;for(let[z,S]of h){let P=Math.round(z/1e5),L=z-P*1e5;Math.hypot(P-k,L-w)<=t/i+1.42||(S&&(x.remove(S),p.push(S)),h.delete(z))}for(let z=-A;z<=A;z++)for(let S=-A;S<=A;S++){if(Math.hypot(z,S)>t/i+1.42)continue;let P=k+z,L=w+S,F=P*1e5+L;h.has(F)||h.set(F,b(P,L))}}}}function fe(n,e,s){e.stand=oo(),e.grassShade={value:null},e.grassCloud={value:null};let o={value:6e-4},f=[[2,23,8,21,4.6,6.45,1.14],[4,17,6,19,10.8,15.8,1.38],[7,10.6,5,17,23,34,1.98],[14,3.7,3,17,39,65,2.61],[4,27,5,17,6,10.1,1.73]].map((i,m)=>so(n,e,s,o,i,m));return i=>{o.value=2/(Math.max(700,innerHeight)*i.projectionMatrix.elements[5]);for(let m of f)m(i)}}var io=`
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
`+io+`
  vec3 fogBank(vec3 c, vec3 ray, float d) {
    return fogBank(c,ray,d,vec3(.421,.474,.526));
  }
`;function mt(n,e,s){let o=Math.max(0,Math.min(1,(s-n)/(e-n)));return o*o*(3-2*o)}function ue(n,e){let s=mt(-49,-32,e),o=398.4-11.1*s+1.18*Math.sin(e*.51+1),u=Math.hypot((n-o)/(3.48+1.46*s+.57*Math.sin(e*.97)),Math.max(0,-48-e,e+32)*.25),f=Math.hypot((n-399.76-.26*(e+53))/7.35,(e+53)/6.8),i=Math.hypot((n-402.15)/5.9,(e+44.1)/4.73),m=.069*Math.sin(1.19*n+.89*e)+.067*Math.cos(.6*n-1.66*e)+.046*Math.cos(2.34*n+3.19*e),d=Math.min(f,i,u)+m;return{head:.61*mt(-34,-46,e)*(1-mt(1,1.65,d)),r:d}}function me(n){let{x:e,y:s,w:o,h:u,z:f,bio:i}=n;for(let m=0;m<u;m++){let d=s[m];if(!(d<-64||d>-30))for(let g=0;g<o;g++){let c=e[g];if(c<378||c>411)continue;let t=g+m*o,{head:r,r:l}=ue(c,d);if(l>=1.46||f[t]>9)continue;let a=n.water(c)+r,h=a+Math.min(.57,(l-.935)*2.84)+.094*Math.sin(3.1*c-1.93*d),p=(1-mt(1,1.46,l))*(1-mt(6.91,9,f[t]))*mt(-30,-36,d),v=h<f[t]?h:Math.min(h,f[t]+.32*mt(-36,-42,d));f[t]+=(v-f[t])*p,i[4*t]*=mt(.25,.94,f[t]-a),i[4*t+2]=Math.max(i[4*t+2],255*(1-mt(.02,.58,f[t]-a)))}}}function pe(n,e,s,o,u){for(let m=0;m<=110;m++)for(let d=0;d<=126;d++){let g=379+d*.25,c=-63+m*.288,t=e.length/3,{head:r,r:l}=ue(g,c),[a,h]=n.bank(g),p=(1-mt(.83,1.28,l))*mt(-33,-42,c),v=n.water(g)+r-.079*mt(.16,.004,r);e.push(g,v,-c),s.push(Math.min(3.1,v-n.height(g,c)),p,(c-a)*72/(45+.44*h),(c-a)/h),u.push(0,.21),d*m&&o.push(t-126-2,t-1,t,t-126-2,t,t-126-1)}}var de=`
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
`;function co(n){let e=[],s=[];for(let o=0;o<n.length-1;o++){let u=n[o]>316&&n[o]<387?.24:n[o]>270?.48:.69,f=n[o]>-150&&n[o]<410?Math.ceil((n[o+1]-n[o])/u):1;for(let i=0;i<f;i++)e.push(o),s.push(i/f)}return e.push(n.length-2),s.push(1),o=>Float32Array.from(e,(u,f)=>o[u]+s[f]*(o[u+1]-o[u]))}function Vt(n,e){let s=Math.imul(n,702395091)^Math.imul(e,1052743021);return s=Math.imul(s^s>>>15,1597334677),(s^s>>>13)/2147483648}function $t(n){return n*n*(3-2*n)}function ct(n){return $t(Math.max(0,Math.min(1,n)))}function bt(n,e){let s=Math.floor(n),o=Math.floor(e),u=$t(n-s),f=$t(e-o);return(1-f)*((1-u)*Vt(s,o)+u*Vt(s+1,o))+f*((1-u)*Vt(s,o+1)+u*Vt(s+1,o+1))}function ve(n,e,s,o,u,f,i){let m=co(n),d=m(n),g=e,c=m(s),t=m(o),r=m(u),l=d.length,a=g.length,h=new Float32Array(l*a),p=new Uint8Array(4*l*a);for(let v=0,x=0;v<l;v++){let b=d[v];for(;x<n.length-2&&n[x+1]<=b;)x++;let y=(b-n[x])/(n[x+1]-n[x]),M=1-y;for(let A=0;A<a;A++){let T=v+l*A,_=x+A*n.length,D=g[A];h[T]=f[_]*M+f[_+1]*y;for(let V=0;V<4;V++)p[T*4+V]=Math.round(M*i[_*4+V]+y*i[_*4+V+4]);let k=h[T]-c[v],w=D-t[v];if(b<-590||b>840||k<-.45||k>1.7||p[T*4]>126||Math.abs(w)>r[v]*1.38)continue;let z=ct((k+.45)/.4)*ct((1.7-k)/1.08)*ct((129-p[T*4])/110)*ct((1.38-Math.abs(w)/r[v])*5)*ct((b+590)/150)*ct((840-b)/210),S=ct((b-369)/11)*ct((421-b)/11)*ct((D+73)/10)*ct((-20-D)/11),P=w+.19*b+3.4*bt(b*.052,D*.067)+.52*bt(b*.157,D*.18),L=bt(.061*b,.19*P),F=bt(.118*b,.47*P),U=bt(b*.47+D*.14,D*.81-b*.24),B=Math.max(0,1-3.3*Math.abs(F+.32*L)),R=.256*L+.156*F-.157*B*B+.092*U+.059*bt(1.44*b,1.96*D),C=ct((Math.abs(b)-24)/36);if(h[T]+=z*(1-S)*(.48+.52*C)*R,b>316&&b<366&&D>-35&&D<-10){let V=ct((b-316)/17)*ct((366-b)/8),I=-21.56-.166*(b-348)+1.3*bt(.21*b,12)+.47*U+.28*F,X=.88+.38*bt(.24*b,31)+.042*Math.max(0,b-345),E=(D-I)/X,W=Math.min(0,c[v]-.089+.094*F+.098*U-h[T]);h[T]+=V*W*ct(1.22-(E>0?.4:.57)*Math.abs(E));let J=(D+26.75-.103*(b-348)+.71*bt(b*.24,18)+.23*U)/1.38;h[T]-=V*z*(.35+.12*F)*ct(1-.62*Math.abs(J))}}}return{x:d,y:g,stage:c,riverY:t,radius:r,z:h,bio:p,w:l,h:a}}function ge(n){let e=8,[s,o]=new Uint32Array(n.buffer,n.byteOffset,2);function u(x){let b=new Float32Array(n.buffer,n.byteOffset+e,x);return e+=4*x,b}if(n.length!==8+4*(s*4+o+s*o*2))throw Error("地形数据不完整");let{x:f,y:i,z:m,bio:d,w:g,h:c,stage:t,riverY:r,radius:l}=ve(u(s),u(o),u(s),u(s),u(s),u(s*o),n.subarray(e));function a(x,b){let y=0,M=x.length-1;for(;M>y+1;){let A=y+M>>1;x[A]>b?M=A:y=A}return y+Math.min(.999999,Math.max(0,(b-x[y])/(x[M]-x[y])))}function h(x,b,y){let M=a(f,x),A=a(i,b),T=M|0,_=A|0,D=T+_*g;M-=T,A-=_;let k=y?d:m,w=y?4:1;D*=w;let z=D+w,S=D+g*w,P=M+A<1?k[D]*(1-M-A)+k[z]*M+k[S]*A:k[S]*(1-M)+k[z]*(1-A)+k[S+w]*(M+A-1);return y?P/255:P}function p(x,b){let y=b|0;return x[y]+(x[y+1]-x[y])*(b-y)}let v={x:f,y:i,z:m,bio:d,w:g,h:c,stage:t,rocks:[],height:(x,b)=>h(x,b,!1),cover:(x,b)=>h(x,b,!0),water:x=>p(t,a(f,x)),bank:x=>{let b=a(f,x);return[p(r,b),p(l,b)]}};return me(v),v}function lo(){let e=new Float32Array(262144),s=1743;for(let i=4;i<=256;i*=2){let m=Float32Array.from({length:i*i},()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296-.5);for(let d=0;d<512;d++)for(let g=0;g<512;g++){let c=g*i/512,t=d*i/512,r=c|0,l=t|0,a=(r+1)%i,h=(l+1)%i;c-=r,t-=l,c*=c*(3-2*c),t*=t*(3-2*t),e[d*512+g]+=((m[l*i+r]*(1-c)+m[l*i+a]*c)*(1-t)+(m[h*i+r]*(1-c)+m[h*i+a]*c)*t)*(4/i)**.82}}let o=new Uint8ClampedArray(4*512*512),u=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let i=0;i<512*512;i++)o[i*4]=128+165*e[i],o[i*4+1]=59+u()*96;for(let i=0;i<6400;i++){let m=u()*512,d=u()*512,g=1.45+u()**3*7.3,c=u()*Math.PI,t=Math.cos(c)/g,r=Math.sin(c)/g,l=1+u()*.97,a=66+u()**1.75*118,h=u()*.29-.14;for(let p=Math.floor(d-1.32*g);p<=d+1.32*g;p++)for(let v=Math.floor(m-1.32*g);v<=m+1.32*g;v++){let x=(v-m)*t+(p-d)*r,b=((p-d)*t-(v-m)*r)*l,y=x*x+b*b+h*x*b*3;if(y>1.55)continue;let M=((p+512)%512*512+(v+512)%512)*4+1;y>1?o[M]*=.56+.8*(y-1):o[M]=a*(1.3-.54*y+.41*(v-m-p+d)/g+.22*u())}}let f=new Y.DataTexture(new Uint8Array(o.buffer),512,512,Y.RGBAFormat);return f.wrapS=f.wrapT=Y.RepeatWrapping,f.minFilter=Y.LinearMipmapLinearFilter,f.magFilter=Y.LinearFilter,f.generateMipmaps=!0,f.needsUpdate=!0,f}function fo(n){let s=new Uint8Array(1048576).fill(255);for(let[u,f,i]of n){if(Math.abs(u)>103||Math.abs(f)>103)continue;let m=512+5*u,d=512+5*f,g=Math.max(2,5*i);for(let c=Math.max(0,Math.floor(d-2.5*g));c<Math.min(1024,d+1.7*g);c++)for(let t=Math.max(0,Math.floor(m-2.8*g));t<Math.min(1024,m+1.7*g);t++){let r=(t-m)/g,l=(c-d)/g,a=.6*Math.exp(-.96*(r*r+l*l))+.34*Math.exp(-((r+.7)**2+(l+.55)**2)*.83);s[c*1024+t]=Math.min(s[c*1024+t],Math.round(255*(1-a)))}}let o=new Y.DataTexture(s,1024,1024,Y.RedFormat);return o.magFilter=Y.LinearFilter,o.generateMipmaps=!0,o.minFilter=Y.LinearMipmapLinearFilter,o.needsUpdate=!0,o}var ho=`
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
  ${Kt}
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
`;async function mo(n,e,s){let{w:o,h:u,x:f,y:i,z:m,bio:d}=e,g=80;for(let c=0;c<u-1;c+=g)for(let t=0;t<o-1;t+=g){let A=function(U,B,R){return Math.max(1,Math.min(8,Math.floor(M*(R-B)/(U[R]-U[B]))))};e.busy()&&await e.breathe();let r=Math.min(o-1,t+g),l=Math.min(u-1,c+g),a=r-t+1,h=[],p=[],v=[],x=[],b=[],y=Math.hypot((f[t]+f[r])/2,(i[c]+i[l])/2),M=y<42?.235:y<80?.65:y<200?1.9:y<570?2.4:y<1270?5.4:y<3600?10:24,[T,_]=e.bank((f[t]+f[r])*.5),D=f[t]<414&&f[r]>-148&&i[c]<T+_+16&&i[l]>T-_-16,k=f[t]<316||f[r]>387?.52:.32,w=D?1:A(f,t,r),z=D?Math.max(1,Math.floor(k*(l-c)/(i[l]-i[c]))):A(i,c,l),S,P=[];for(let U=c;U<=l;U++){let B=[],R=U===c||U===l;for(let C=t;C<=r;C++){if(!R&&C!==t&&C!==r&&((U-c)%z||(C-t)%w))continue;let V=C+U*o,I=Math.max(0,C-1),X=Math.min(o-1,C+1),E=Math.max(0,U-1),W=Math.min(u-1,U+1),J=(m[U*o+X]-m[U*o+I])/(f[X]-f[I]),rt=(m[W*o+C]-m[E*o+C])/(i[W]-i[E]),j=1/Math.sqrt(1+J*J+rt*rt);B.push({i:C,idx:h.length/3}),h.push(f[C],m[V],-i[U]),b.push(m[V]-e.stage[C]),p.push(-J*j,j,rt*j),v.push(d[V*4],d[V*4+1],d[V*4+2],d[V*4+3])}if(B.length===2&&a!==2&&!R){P.push(B);continue}if(S){let C=0,V=0;for(;C+1<S.length||V+1<B.length;){let I=S[C].idx,X=B[V].idx;if(V+1===B.length||C+1<S.length&&S[C+1].i<=B[V+1].i){let E=S[++C].idx;if(C===1&&V===0)for(let W of P)x.push(I,E,W[0].idx),I=W[0].idx;x.push(I,E,X)}else{let E=B[++V].idx;if(V===1&&C===0)for(let W of P)x.push(I,E,W[0].idx),I=W[0].idx;if(V===B.length-1&&C===S.length-1)for(let W of P)x.push(I,W[1].idx,X),I=W[1].idx;x.push(I,E,X)}}}S=B,P=[]}let L=new Y.BufferGeometry;L.setAttribute("position",new Y.Float32BufferAttribute(h,3)),L.setAttribute("normal",new Y.Float32BufferAttribute(p,3)),L.setAttribute("freeboard",new Y.Float32BufferAttribute(b,1)),L.setAttribute("ecology",new Y.Uint8BufferAttribute(v,4,!0)),L.setIndex(x);let F=new Y.Mesh(L,s);F.name="Krossá · "+t+"/"+c,n.add(F)}}async function xe(n,e,s){let o={value:0},u={value:lo()};e.sediment=u.value;let f={...Y.UniformsUtils.clone(Y.UniformsLib.fog),t:o,clouds:u,stand:{value:e.stand},windClock:o,airSun:e.atmosphere.uniforms.airSun,moss:{value:s.moss},grit:{value:s.grit},cliff:{value:s.cliff},mossN:{value:s.mossNormal},cliffN:{value:s.cliffNormal},gritN:{value:s.gritNormal},occlusion:{value:fo(e.rocks)}};e.grassCloud.value=u.value,e.grassShade.value=f.occlusion.value;let i=new Y.ShaderMaterial({uniforms:f,vertexShader:ho,fragmentShader:uo,fog:!0});return await mo(n,e,i),m=>{o.value=m}}var lt=ut(require("three"));var jt=[[[410.1,-53.6,2.67,31.56],[413,-53.6,2.77,31.65],[418,-53.2,3.24,31.83],[422,-52.4,3.19,32],[426,-52.2,2.85,32.35],[431,-52.55,3.21,32.93],[436,-53.22,2.89,33.52],[439,-53.03,2.58,33.8],[442,-51.9,2.35,33.96],[449,-50.94,2.82,35.86],[454,-51,2.71,36.92],[460,-53.68,2.23,37.85],[465,-54.89,2.95,38.92],[469,-54.56,2.6,39.64],[475,-55.3,2.18,40.84],[480,-57.7,2.09,41.57],[486,-62.3,1.82,42.21],[492,-66.6,1.55,42.58],[504,-71.1,.95,43.04]],[[413.1,-43.42,1.83,23.37],[415,-43.41,1.68,23.82],[418,-43.89,1.52,25.78],[419.6,-44.1,1.62,26.22],[422,-45.01,1.27,28.93],[424,-45.8,1.21,29.51],[427,-47.8,1.43,31.42],[430,-49.62,1.52,32.72],[432,-51.07,1.47,33]]];var wt=ut(require("three")),be=[[410.1,-53.58,31.56,5.1,4.18,.27,-.14,5.21,1],[410.18,-55.97,31.35,.93,4.6,-.45,-.25,5.26,.54],[410.13,-51.21,31.36,.96,3.44,.61,-.56,5.13,.47],[413.1,-43.46,23.37,3.43,4.73,-.23,-.28,14.68,.97],[413.16,-42.01,23.18,.81,5.51,.43,-.28,5.17,.62],[413.18,-45.03,23.14,.74,5.67,-.84,-.38,5.19,.48],[406.82,-44.06,15.32,2.65,3.89,-.87,.72,5.12,.91],[406.47,-42.53,15.18,1.47,3.18,.77,.19,5.16,.75],[406.17,-45.17,14.82,.74,3.26,-1.32,-.05,5.14,.4],[407.45,-56.38,24.23,.96,3.54,-.64,.44,5.18,.43]];function ye([,,n,,,,e,s]){return(e+Math.sqrt(e*e+19.62*(n-s)))/9.81}function we(n,e){let s=new wt.BufferGeometry;for(let[o,u,f]of n)s.setAttribute(o,new wt.Float32BufferAttribute(u,f));return s.setIndex(e),s.boundingSphere=new wt.Sphere(new wt.Vector3(404,17,49),35),s}function vo(){let n=[],e=[],s=[],o=[],u=[];for(let[f,i]of be.entries()){let[m,d,g,c,t,r,l,,a]=i,h=ye(i),p=Math.ceil(c*9),v=Math.ceil(h*46);for(let x=0;x<=v;x++)for(let b=0;b<=p;b++){let y=b/p-.5,M=y*c,A=M+f*5.35,T=.31*Math.sin(4.43*A)+.23*Math.sin(9.52*A)+.34*Math.cos(1.28*A),_=.27*Math.sin(2.41*A+.8)+.34*y,D=n.length/3,k=Math.max(0,x-1)*h/(v-1);n.push(m+(x===0?.29:0),g-.28*(2*y)**8,-(d+M)),e.push(-t-T,l-.12*T,-r-_),s.push(k,x/v,y*2,A),o.push(a),x*b&&u.push(D-p-2,D-p-1,D,D-p-2,D,D-1)}}return we([["position",n,3],["velocity",e,3],["flow",s,4],["mass",o,1]],u)}var go=`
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
  }`;function bo(n){let e=[],s=[],o=[],u=[],f=[];function i(d,g,c,t,r,l,a,h,p){let v=e.length/3,x=n();for(let[b,y]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(d,c,-g),s.push(t,l,-r),o.push(a,h,p,x),u.push(b,y);f.push(v,v+1,v+2,v,v+2,v+3)}let m=()=>2*n()-1;for(let[d,g]of be.entries()){let[c,t,r,l,a,h,p,,v]=g,x=ye(g),b=Math.ceil(171*x*l*v);for(let y=0;y<b;y++){let M=m(),A=.5*l*M,T=A+d*5.35,_=.31*Math.sin(4.43*T)+.23*Math.sin(9.52*T)+.34*Math.cos(1.28*T),D=.12+.96*n()**2,k=y%4===0,w=h+.27*Math.sin(2.41*T+.8)+.17*M+m()*D,z=-a-_-.34+D*m(),S=k?.012+.044*n():(.032+.107*n()**1.45)*Math.min(1,.37+l*.23);i(c,t+A,r-.18*M**8,z,w,p+.53*m(),x,S,k?1:0)}}for(let[d,g,c,t]of[[400.13,-53.02,5.32,1],[401.76,-44,5.17,.71],[406.76,-43.79,15.2,.48],[407.38,-56.52,24.19,.23]]){for(let r=0;r<t*1360;r++){let l=n()*6.283,a=(.85+n()*4.69)*t,h=(1.91+n()**2*5.18)*Math.sqrt(t),p=r%4===1;i(d+m()*t*.98,g+m()*1.89*t,c,Math.cos(l)*a-1.31,Math.sin(l)*a,h,h*.208,(p?.079+.31*n():.012+.044*n()**1.6)*Math.sqrt(t),p?2:3)}for(let r=0;r<t*105;r++)i(d+m()*1.5*t,g+m()*2.3*t,c+.16,-.44+m()*.78,.49+m()*.76,.48+.72*n(),1.7+2.65*n(),(.71+n()*1.53)*t,4)}return we([["position",e,3],["velocity",s,3],["life",o,4],["corner",u,2]],f)}var yo=`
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
  }`;function Me(n,e,s){let o=e("Krossá · 越岩水流",vo(),go,xo),u=e("Krossá · 飞溅与水雾",bo(s),yo,wo);for(let f of[o,u])f.transparent=!0,f.depthWrite=!1,f.forceSinglePass=!0;for(let f of n.children)f.material===o&&(f.renderOrder=2),f.material===u&&(f.renderOrder=3)}function Mo(n,e,s){let o=[],u=[],f=[1,2,3].map(c=>new lt.IcosahedronGeometry(1,c).attributes.position);function i(c,t,r,l,a,h,p=0){let v=f[a>3?2:a>1.1?1:0],x=s()*6.283,b=s()*1.6-.8,y=Math.cos(b),M=Math.sin(b),A=.67+.39*s(),T=.46+.28*s(),_=k=>Math.sign(k)*Math.pow(Math.abs(k),T),D=Math.max(Math.exp(-((t+54)**2)/23),Math.exp(-((t+43)**2)/15));for(let k=0;k<v.count;k++){let w=_(v.getX(k)),z=_(v.getZ(k)),S=_(v.getY(k)),P=Math.sin(3.7*w+x-2.9*z+.61*S),L=.052*Math.sin(4*w+5*z+x+4*S),F=l-r>7,U=.99+.12*P+L-.22*Math.exp(-13*Math.abs(P))-(F?.014:.13)*S,B=a*w*U,R=h*z*U,C=B*y-R*M,V=B*M+R*y,I=.5+.5*Math.min(1,Math.max(-1,(F?S*1.33:S)+.116*w-.13*z+.94*L)),X=r+(l-r)*I,E=F?.17*Math.sin(X*1.12+.35*t+x)+.077*Math.sin(X*3.9+x):0;o.push(c+C+p*(I-.5)+E,X,-t+V-.57*E),u.push((.47+.62*I)*A,D,.5+.5*P)}}i(415.1,-53.8,24.2,31.33,5.13,3.75,.55),i(414.4,-43.6,12,23.13,2.21,2.49,.61),i(410.1,-48.2,4.4,26.92,2.56,1.71,4.56),i(407.6,-57.4,4.7,16.55,1.9,2.13,.29),i(409.2,-40.6,4.3,11.1,2.26,1.64,-.61);for(let c=0;c<131;c++){let t=-24-s()*61;if(Math.abs(t+53.5)<2.93||Math.abs(t+43.5)<1.89)continue;let r=8+s()*22.4,l=396;for(;l<421&&e.height(l,t)<r;)l+=.36;if(l>=421)continue;let a=.44+s()*1.61,h=(r-4)*(.21+.18*s()),p=l-h+.77*a,v=a*(.65+.37*s()),x=Math.max(1,Math.floor((r-3.2)/(3.7+a)));for(let b=0;b<x;b++){let y=(r-3.2)/x,M=(b+.5)/x,A=a*(1.44-.54*M+.17*Math.sin(b+r));i(p+M*h,t+.23*Math.sin(b+l),3.19+b*y-.62,3.2+(b+1)*y+.18*a,A,v*(1.18-.29*M),h/x)}}for(let c=0;c<48;c++){let t=-38-24*s(),r=403+s()*10,l=e.height(r,t),a=.38+s()*.9;i(r,t,l-2*a,l+.63*a,a,a*.74,.36)}for(let c=0;c<209;c++){let t=385+s()*25,r=-32-s()*38;if(Math.abs(t-401)<5&&Math.abs(r+48.5)<9||e.height(t,r)>12)continue;let l=e.height(t,r),a=.07+s()**3*1.17;i(t,r,l-.53*a,l+.74*a,a,.75*a)}for(let c of jt)for(let t=1;t<c.length;t++){let[r,l,a]=c[t-1],[h,p,v]=c[t];for(let x=0;x<10;x++){let b=s(),y=r+(h-r)*b,M=l+(p-l)*b+(x%2?1:-1)*(.64+s()*.83)*(a+(v-a)*b),A=e.height(y,M),T=.16+s()**2*.78;i(y,M,A-.72*T,A+(.38+.46*s())*T,T,T*.84,.03)}}i(409.15,-43.35,5.17,15.38,2.28,1.92,-1.5),i(407.32,-43.95,4.82,14.84,1.59,1.26,.24),i(406.24,-41.8,4.33,12.5,1.48,1.51,1.12),i(406.01,-45.25,4.38,10.82,1.77,1.18,.65),i(406.72,-43.28,13.2,15.46,1.42,.58,.01),i(405.54,-42.06,6.72,10.18,1.35,1.48,.37),i(408.12,-56.32,16.32,24.43,1.05,.77,1.86),i(406.2,-56.47,10.45,18.24,1.4,1.23,.65);for(let c=0;c<114;c++){let t=s(),r=401+s()*3.94,l=-59+t*21;if(Math.abs(l+53)<2.4||Math.abs(l+43.5)<1.84)continue;let a=e.height(r,l),h=.25+s()**1.8*1.78;a>14||i(r,l,a-h,a+1.44*h,1.26*h,.9*h,.66*h)}let m=new lt.BufferGeometry;m.setAttribute("position",new lt.Float32BufferAttribute(o,3)),m.setAttribute("weathering",new lt.Float32BufferAttribute(u,3)),m.computeVertexNormals();let d=new lt.ShaderMaterial({uniforms:{...lt.UniformsUtils.clone(lt.UniformsLib.fog),airSun:e.atmosphere.uniforms.airSun,scan:{value:e.cliffTexture},relief:{value:e.cliffNormal},grit:{value:e.gritTexture}},fog:!0,vertexShader:`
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
      }`}),g=new lt.Mesh(m,d);g.name="Falls / broken basalt",n.add(g)}function Te(n,e,s,o){Mo(n,e,o),Me(n,s,o)}var ke=`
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
`;var ze=ke+`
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
`;var Mt=ut(require("three"));function Se(){let s=new Float32Array(262144),o=new Float32Array(512*512),u=2111919,f=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,i=new Uint8ClampedArray(4*512*512);for(let d=0;d<s.length;d++)o[d]=.23+.17*f();for(let[d,g,c]of[[5700,1.2,3.7],[1030,3.7,8.1],[222,8.1,17.7]])for(let t=0;t<d;t++){let r=512*f(),l=512*f(),a=g+(c-g)*f()**2,h=Math.PI*(f()-.5)*.85,p=.47+.49*f(),v=Math.sin(h),x=Math.cos(h),b=.14+.78*f()**1.82,y=a*(.34+.36*f());for(let M=Math.floor(r-a);M<=r+a;M++)for(let A=Math.floor(l-a);A<=l+a;A++){let T=(M-r)/a,_=(A-l)/a,D=x*T+v*_,k=(x*_-v*T)/p,w=1-D*D-k*k*(1+.23*D);if(w<=0)continue;let z=(M&511)+512*(A&511),S=y*Math.sqrt(w);S<=s[z]||(s[z]=S,o[z]=b*(.85+.14*f()+.11*D))}}for(let d=0;d<s.length;d++){let g=4*d,c=d&-512,t=s[c|d-1&511],r=s[c|d+1&511],l=s[d-512&s.length-1],a=s[d+512&s.length-1],h=Math.max(.21,1-.23*Math.max(0,t+r+l+a-4*s[d]));i[g]=128+68*(t-r),i[g+1]=128+68*(l-a),i[g+2]=255*o[d]*h,i[g+3]=22*s[d]}let m=new Mt.DataTexture(new Uint8Array(i.buffer),512,512);return m.wrapS=m.wrapT=Mt.RepeatWrapping,m.magFilter=Mt.LinearFilter,m.minFilter=Mt.LinearMipmapLinearFilter,m.generateMipmaps=!0,m.needsUpdate=!0,m}var De=ze+`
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
`;var H=ut(require("three")),To=2*Math.PI,Ft=(n,e,s)=>Math.min(s,Math.max(e,n));function Ae(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function ko(){let e=Ae(741021),s=new Float32Array(256*256),o=new Float32Array(256*256),u=new Uint8ClampedArray(256*256*4),f=m=>m*m*(3-2*m);for(let m=8;m<=128;m*=2){let d=Float32Array.from({length:m*m},()=>e()-.5);for(let g=0;g<s.length;g++){let c=g%256*m/256,t=(g>>8)*m/256,r=Math.floor(c),l=(r+1)%m,a=Math.floor(t)*m,h=(a+m)%d.length,p=f(c-r),v=f(t-Math.floor(t)),x=(d[a+r]*(1-p)+d[a+l]*p)*(1-v)+(d[h+r]*(1-p)+d[h+l]*p)*v;s[g]+=x*8/m,o[g]+=x*(m<32?.18:.56)}}for(let m=0;m<s.length;m++){let d=m&65280;u[4*m]=128+780*(s[d|m+1&255]-s[d|m-1&255]),u[4*m+1]=128+780*(s[m+256&65535]-s[m-256&65535]),u[4*m+2]=128+225*s[m],u[4*m+3]=128+208*o[m]}let i=new H.DataTexture(new Uint8Array(u.buffer),256,256);return i.wrapS=i.wrapT=H.RepeatWrapping,i.magFilter=H.LinearFilter,i.minFilter=H.LinearMipmapLinearFilter,i.generateMipmaps=!0,i.anisotropy=8,i.needsUpdate=!0,i}async function zo(n,e){let u=new Uint8Array(2097152),f=8,i=new Float32Array(1024*512).fill(12),m=new Float32Array(1024*512);for(let t=0;t<1024;t++){n.busy()&&await n.breathe();let r=(t+.5)/f-64,l=n.water(r);for(let a=0;a<512;a++){let h=4*(t+a*1024);u[h+1]=Ft(Math.round(36+61*(l-n.height(r,(a+.5)/f-60))),0,255)}}function d(t,r,l){let a=Math.max(0,Math.floor(t)-1),h=Math.min(1023,Math.ceil(t)+1),p=Math.max(0,Math.floor(r)-1),v=Math.min(511,Math.ceil(r)+1);for(let x=p;x<=v;x++)for(let b=a;b<=h;b++){let y=Math.sqrt((t-b)**2+(r-x)**2),M=b+x*1024;i[M]=Math.min(i[M],y),m[M]=Math.max(m[M],l*(1-.56*y))}}let g=[];e.traverse(t=>{t.isInstancedMesh&&t.name.startsWith("Basalt")&&g.push(t)});for(let t of g){let r=t.instanceMatrix.array,l=t.geometry.attributes.position,a=t.geometry.index?.array,h=new Float32Array(l.count*3),p=a?a.length:l.count;for(let v=0;v<t.count;v++){n.busy()&&await n.breathe();let x=v*16,b=r[x+12],y=-r[x+14];if(b<-70||b>70||y<-60||y>5)continue;let M=Math.hypot(r[x],r[x+1],r[x+2]);if(M<.12)continue;let A=Math.hypot(r[x+4],r[x+5],r[x+6]),T=r[x+13]-n.water(b);if(T<-A*1.24||T>A*.85)continue;let _=(n.water(b+1)-n.water(b-1))*.5,D=Math.max(1,M*.15*f);for(let w=0;w<l.count;w++){let z=l.getX(w),S=l.getY(w),P=l.getZ(w),L=r[x]*z+r[x+4]*S+r[x+8]*P,F=r[x+1]*z+r[x+5]*S+r[x+9]*P,U=-r[x+2]*z-r[x+6]*S-r[x+10]*P,B=h[3*w]=(b+L+64)*f-.5,R=h[3*w+1]=(y+U+60)*f-.5,C=h[3*w+2]=T+F-_*L;if(C<=0)continue;let V=Math.max(0,Math.floor(B-D)),I=Math.min(1023,Math.ceil(B+D)),X=Math.max(0,Math.floor(R-D)),E=Math.min(511,Math.ceil(R+D));for(let W=X;W<=E;W++)for(let J=V;J<=I;J++){let rt=((J-B)**2+(W-R)**2)/(D*D),j=(J+W*1024)*4+2;u[j]=Math.min(255,Math.max(u[j],C*280*(1-rt)))}}let k=Ft(M*.8,.14,1);for(let w=0;w<p;w+=3){let z,S;for(let P=0;P<3;P++){let L=w+P,F=w+(P+1)%3,U=3*(a?a[L]:L),B=3*(a?a[F]:F),R=h[U+2],C=h[B+2];if(R>0==C>0)continue;let V=R/(R-C),I=h[U]+V*(h[B]-h[U]),X=h[U+1]+V*(h[B+1]-h[U+1]);if(z===void 0){z=I,S=X;continue}let E=1+Math.floor(Math.hypot(I-z,X-S)*1.9);for(let W=0;W<=E;W++)d(z+(I-z)*W/E,S+(X-S)*W/E,k);break}}}}for(let t=1025;t<i.length-1024-1;t++)i[t]=Math.min(i[t],i[t-1]+1,i[t-1024]+1,i[t-1024-1]+1.414,i[t-1024+1]+1.414);for(let t=i.length-1024-2;t>1024;t--)i[t]=Math.min(i[t],i[t+1]+1,i[t+1024]+1,i[t+1024-1]+1.414,i[t+1024+1]+1.414);for(let t=1022;t>0;t--)for(let r=1;r<511;r++){let l=t+r*1024,a=.42*m[l+1]+.274*(m[l+1+1024]+m[l+1-1024]);m[l]=Math.max(m[l],a),u[4*l]=Math.round(255*(1-i[l]/12)),u[4*l+3]=Math.round(255*m[l])}let c=new H.DataTexture(u,1024,512);return c.magFilter=H.LinearFilter,c.minFilter=H.LinearMipmapLinearFilter,c.anisotropy=4,c.generateMipmaps=!0,c.needsUpdate=!0,c}function So(n){let o=new Uint8Array(20480);for(let f=0;f<40;f++){let i=2*(f+.5)/40-1,m=5600*i*Math.abs(i),[d]=n.bank(m),g=n.water(m);for(let c=0;c<128;c++){let t=To*((c+.5)/128-.5),r=Math.cos(t),l=Math.sin(t),a=0,h=3500;for(let v=44;v<3900;v*=1.32){let x=m+v*r,b=d+v*l;if(Math.abs(x)>5600||Math.abs(b)>5400)break;let y=(n.height(x,b)-g)/v;y>a&&(a=y,h=v)}let p=4*(c+f*128);o[p]=Math.round(255*a/Math.hypot(1,a)),o[p+1]=Math.min(255,Math.round(h*.072)),o[p+3]=255}}let u=new H.DataTexture(o,128,40);return u.wrapS=H.RepeatWrapping,u.magFilter=u.minFilter=H.LinearFilter,u.needsUpdate=!0,u}function Do(n){let o=new Uint8Array(2101248),{x:u,y:f,z:i,stage:m,w:d}=n;for(let c=0,t=0;c<608;c++){let r=(c+.5)/4.5-74;for(;f[t+1]<r;)t++;let l=(r-f[t])/(f[t+1]-f[t]);for(let a=0,h=0;a<1728;a++){let p=(a+.5)/4.5+44;for(;u[h+1]<p;)h++;let v=(p-u[h])/(u[h+1]-u[h]),x=t*d+h,b=v+l<1?i[x]*(1-v-l)+i[x+1]*v+i[x+d]*l:i[x+d]*(1-v)+i[x+1]*(1-l)+i[x+d+1]*(v+l-1),y=m[h]*(1-v)+m[h+1]*v-b;o[2*(c*1728+a)]=Ft(Math.round(y*61+36),0,255)}}for(let[c,t,r]of n.rocks.concat(n.riffles||[])){if(c<43||c>428||t<-74||t>61||n.height(c,t)+r<n.water(c))continue;let l=(c-44)*4.5,a=(t+74)*4.5,h=4.5*r+.2;for(let p=Math.max(0,Math.floor(a-h*1.6));p<608&&p<a+h*1.6;p++)for(let v=Math.max(0,Math.floor(l-h*2.14));v<1728&&v<l+h*1.56;v++){let x=1-Math.hypot((v+.5-l)/h+.27,(p+.5-a)/h+.14)*.61,b=2*(p*1728+v)+1;o[b]=Math.max(o[b],Math.min(255,Math.round(x*354)))}}let g=new H.DataTexture(o,1728,608,H.RGFormat);return g.magFilter=H.LinearFilter,g.minFilter=H.LinearMipmapLinearFilter,g.generateMipmaps=!0,g.needsUpdate=!0,g}async function Ao(n){let e=[],s=[],o=[],u=[];function i(d,g,c,t){let r=(n.height(d,g+t*6)-c)/6,l=(n.height(d,g+t*27)-c)/27,a=(n.height(d,g+t*94)-c)/94;return Math.min(1,Math.max(0,r*1.79,l*1.43,a))}for(let d=0;d<n.x.length;d++){n.busy()&&await n.breathe();let g=n.x[d],[c,t]=n.bank(g),r=n.water(g);for(let l=0;l<=128;l++){let a=c+t*(l/128-.5)*3.03,h=e.length/3,p=Ft(r-n.height(g,a),-2.7,3.58);if(e.push(g,r,-a),s.push(p,0,(a-c)*72/(45+.44*t),(a-c)/t),u.push(i(g,a,r,-1),i(g,a,r,1)),d*l){let v=h-128-1;o.push(v-1,h-1,h,v-1,h,v)}}}pe(n,e,s,o,u);for(let d of jt){let g=1,c=Math.ceil((d.at(-1)[0]-d[0][0])/.33);for(let t=0;t<=c;t++){let r=d[0][0]+t/c*(d.at(-1)[0]-d[0][0]);for(;g<d.length-1&&r>d[g][0];)g++;let l=d[g-1],a=d[g],h=a[0]-l[0],p=x=>l[x]+(a[x]-l[x])*(r-l[0])/h,v=Ft(.29+(a[3]-l[3])/h,0,.97);for(let x=0;x<=16;x++){let b=x/8-1,y=e.length/3,M=p(1)+b*p(2)*1.27,A=p(3)-.39*b**8+.046*v*Math.sin(r*4.7+M*2.81);e.push(r,A,-M),s.push(Ft(A-n.height(r,M),0,.6),-v,0,0),t*x&&o.push(y-18,y-1,y,y-18,y,y-17)}}}let m=new H.BufferGeometry;for(m.setAttribute("position",new H.Float32BufferAttribute(e,3)),m.setAttribute("channel",new H.Float32BufferAttribute(s,4));u.length<e.length*2/3;)u.push(0,0);return m.setAttribute("bankSlope",new H.Float32BufferAttribute(u,2)),m.setIndex(o),m}var Fo=`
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
`+Po;async function Fe(n,e){let s={value:0},o={value:ko()};function u(i,m,d,g,c={}){let t=new H.ShaderMaterial({vertexShader:d,fragmentShader:g,side:H.DoubleSide,fog:!0,uniforms:{...H.UniformsUtils.clone(H.UniformsLib.fog),uTime:s,tile:o,...c}}),r=new H.Mesh(m,t);return r.name=i,n.add(r),t}let f={value:await zo(e,n)};return u("Krossá · 冰河",await Ao(e),Fo,e.atmosphere.glsl+`
`+Bo,{...e.atmosphere.uniforms,riverStones:{value:Se()},basaltSand:{value:e.gritTexture},basaltNormal:{value:e.gritNormal},ridge:{value:So(e)},shoal:f,bed:{value:Do(e)},grit:{value:e.sediment}}),Te(n,e,u,Ae(51034)),(i,m)=>{s.value=i}}var $=ut(require("three")),Pe=[{x:0,y:0,yaw:0,feet:[[-.139,-.095],[.174,.095]]},{x:-4,y:16.25,yaw:.1,feet:[[.018,-.117],[.106,.145]]}];function Be(n,e){let o=[],u=[],f=[];for(let m=0;m<=32;++m)for(let d=0;d<=32;++d){let g=(d/32-.5)*1.7,c=(m/32-.5)*1.4;o.push(g,e(g,c)+.012,-c);let t=.38*Math.exp(-((g/.45)**2+(c/.31)**2));for(let[a,h]of n)t+=.58*Math.exp(-(((g-a)/.16)**2+((c-h)/.078)**2));if(u.push(0,0,0,Math.min(.84,t)),d===32||m===32)continue;let r=m*33+d,l=r+32+1;f.push(r,r+1,l,r+1,l+1,l)}let i=new $.BufferGeometry;return i.setIndex(f),i.setAttribute("position",new $.Float32BufferAttribute(o,3)),i.setAttribute("color",new $.Float32BufferAttribute(u,4)),new $.Mesh(i,new $.MeshBasicMaterial({transparent:!0,vertexColors:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}))}function Ue(n,e,s){let o=s["hiker.bin"],u=new DataView(o.buffer,o.byteOffset,o.byteLength),f=0,i=new $.MeshLambertMaterial({vertexColors:!0}),m=Pe.map(({x:r,y:l,yaw:a,feet:h},p)=>{let v=new $.Group;v.name=p?"Trail · rest":"Trail · stride";let x=Math.cos(a),b=Math.sin(a),y=e.height(r,l),M=(L,F)=>e.height(r+L*x-F*b,l+L*b+F*x)-y,A=h.map(([L,F])=>M(L,F)-.011),T=u.getUint32(f,!0),_=u.getUint32(f+4,!0);f+=8;let D=new Float32Array(3*T),k=new Int8Array(3*T),w=new Float32Array(3*T),z=new Uint16Array(_),S=new $.Color;for(let L=0;L<T;++L,f+=12){let F=3*L;for(let B=0;B<3;++B)D[F+B]=u.getInt16(f+2*B,!0)/16384,k[F+B]=u.getInt8(f+6+B);let U=A[D[F+2]>0?0:1];D[F+1]+=U*(1-$.MathUtils.smoothstep(D[F+1],.17,.5)),S.setRGB(u.getUint8(f+9)/255,u.getUint8(f+10)/255,u.getUint8(f+11)/255).convertSRGBToLinear().toArray(w,F)}for(let L=0;L<_;++L,f+=2)z[L]=u.getUint16(f,!0);let P=new $.BufferGeometry;return P.setAttribute("position",new $.BufferAttribute(D,3)),P.setAttribute("normal",new $.BufferAttribute(k,3,!0)),P.setAttribute("color",new $.BufferAttribute(w,3)),P.setIndex(new $.BufferAttribute(z,1)),v.add(new $.Mesh(P,i),Be(h,M)),v.position.set(r,y,-l),v.rotation.y=a,v.visible=!1,n.add(v),v}),d=new $.Group,g=-4,c=16.25,t=e.height(g,c);return d.add(m[0].children[0].clone(),Be(Pe[0].feet,(r,l)=>e.height(g+r,c+l)-t)),d.position.set(g,t,-c),d.visible=!1,n.add(d),m.push(d),r=>m.forEach((l,a)=>{l.visible=a===r})}var O=ut(require("three")),Jt=2*Math.PI;function te(n){let e=n|0;return()=>(e=Math.imul(1664525,e)+1013904223|0,(e>>>0)/4294967296)}function Uo(n,e,s,o){let u=new O.BufferGeometry;return u.setAttribute("position",new O.Float32BufferAttribute(n,3)),e&&u.setAttribute("uv",new O.Float32BufferAttribute(e,2)),o&&u.setAttribute("color",new O.Float32BufferAttribute(o,3)),u.setIndex(s),u}var Qt=[[-13,-3,1.25],[-12,-3.68,.78],[4.3,-3.1,.45],[9.2,-1.64,.64],[16,-.69,.96],[18.1,-2.2,.51],[21,-.5,1.28],[-9,7,1.1],[-13,10,.62],[25,13,2.3],[-27,-19,3.42],[-26,-18,3],[-28,-21,2.86],[-12,-15,3.31],[-20,-38,3.67],[-23,-37,3.1],[-18,-36,3.35],[-14,-8,1.77],[12,34,1.76],[10,32,1.65],[7.35,30.35,1.31],[7,31,1.04],[-28,40,3.5],[-23,41,2.3],[36,17,2.26],[37,19,1.59],[48,34,3.06],[42,27,1.2],[64,-1,3.2],[51,-52,3.71],[54,-55,3.39],[19,-50,2.1],[-35,-15,2.54],[-36,-16,2.28],[-32,-36.8,4.04],[-30,-36,3.94],[-33,-36.5,3.45],[-31,-33,3.15],[-23,-26,3.21],[-23,-24,3.89],[-22,-22,4.28],[-18,-22,3.68],[409,-56,4],[409,-52,4.45],[408,-55,3.6],[407,-48,2.3],[408,-43,3.6],[403,-45,1.6],[402,-51,4],[401,-54,3.2],[400,-42,1.35]];function _o(n,e){let s=n<0?new O.OctahedronGeometry(1):new O.IcosahedronGeometry(1,n),o=s.attributes.position,u=[],f=te(e),i=.67+.19*f(),m=.31*(f()-.5),d=a=>Math.sign(a)*Math.pow(Math.abs(a),i);for(let a=0;a<o.count;a++){let h=d(o.getX(a)),p=d(o.getY(a)),v=d(o.getZ(a)),x=Math.abs(Math.sin(7*h-3*p+5*v+e)),b=n>=2?.035*Math.cos(18*h+9*p-15*v+e)-.093*Math.exp(-x*7):0,y=.96+.098*Math.sin(4*h+5*p-2*v+e)+.068*Math.cos(11*h-p+9*v+e)+b,M=Math.min(p,.78-.25*h-.19*v+b),A=Math.max(.19,Math.min(1,.52+M*.83))*(1+b*2.8);u.push(A,A,A),o.setXYZ(a,.79*h*y+m*M,.54*M*y+.22,.62*v*y+.07*h)}s.setAttribute("color",new O.Float32BufferAttribute(u,3)),s.computeVertexNormals();let g=s.attributes.normal,c=new O.Vector3,t=new O.Vector3,r=new Map,l=[];for(let a=0;a<o.count;a++){let h=[o.getX(a),o.getY(a),o.getZ(a)].map(p=>Math.round(p*1e4)).join("/");r.has(h)||r.set(h,new O.Vector3),l.push(r.get(h).add(t.fromBufferAttribute(g,a)))}for(let a of r.values())a.normalize();for(let a=0;a<o.count;a++)t.fromBufferAttribute(o,a),t.y=(t.y-.22)*1.4,c.fromBufferAttribute(g,a).lerp(l[a],.77).lerp(t.normalize(),n>=1?.13:.35).normalize(),g.setXYZ(a,c.x,c.y,c.z);return s}function Co(n){if(!n)return null;let e=new DataView(n.buffer,n.byteOffset,n.byteLength);if(e.getUint32(0)!==1263686449)throw Error("Unknown boulder scan format");let s=[],o=4;for(let u=0;u<4;u++){let f=e.getUint32(o,!0),i=e.getUint32(o+4,!0);if(o+=8,f>65535||i>65535||o+8*f+6*i>n.byteLength)throw Error("Truncated scan");let m=new Float32Array(f*3),d=new Float32Array(f*3);for(let t=0;t<f;t++,o+=8){let r=3*t;m[r]=e.getInt16(o,!0)/3e4,m[r+1]=e.getInt16(o+2,!0)/3e4,m[r+2]=e.getInt16(o+4,!0)/3e4;let l=e.getInt16(o+6,!0)/2e4,a=O.MathUtils.smoothstep(m[r+1],-.12,.265),h=l*(.49+.66*a);d[r]=d[r+1]=d[r+2]=h}let g=new Uint16Array(i*3);for(let t=0;t<g.length;t++,o+=2)g[t]=e.getUint16(o,!0);let c=new O.BufferGeometry;c.setIndex(new O.BufferAttribute(g,1)),c.setAttribute("position",new O.BufferAttribute(m,3)),c.setAttribute("color",new O.BufferAttribute(d,3)),c.computeVertexNormals(),c.computeBoundingSphere(),s.push(c)}return s}function Lo(n,e,s,o){if(!e||!o.length)return()=>{};let u=e.map((m,d)=>{let g=new O.InstancedMesh(m,s,o.length);return g.name="Basalt / Boulder 01 / LOD "+d,g.instanceMatrix.setUsage(O.DynamicDrawUsage),g.count=0,g.visible=!1,n.add(g),g}),f=[3.55,10.8,27.5];function i(m){let d=m?.4663/Math.tan(m.fov*Math.PI/360):1,g=!1;for(let c of o){let t=m?c.p.distanceTo(m.position)/(c.scale*d):8,r=0;for(;r<3&&t>f[r]*(c.level===r?1.14:1);)r++;r!==c.level&&(c.level=r,g=!0)}if(g){for(let c of u)c.count=0;for(let c of o){let t=u[c.level];t.setMatrixAt(t.count,c.matrix),t.setColorAt(t.count,c.tint),t.count++}for(let c of u)c.visible=c.count>0,c.visible&&(c.instanceMatrix.needsUpdate=!0,c.instanceColor.needsUpdate=!0,c.computeBoundingSphere())}}return i(null),i}function Ro(n){let e=n.cliffTexture,s=new O.MeshLambertMaterial({vertexColors:!0});return e&&(s.onBeforeCompile=o=>{o.uniforms.basaltScan={value:e},o.uniforms.airSun=n.atmosphere.uniforms.airSun,o.uniforms.basaltGrit={value:n.gritTexture||e},o.uniforms.basaltNormal={value:n.cliffNormal||e},o.uniforms.basaltBump={value:n.cliffNormal?1.4:0},o.vertexShader=`varying vec3 basaltCoord;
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
         + vec3(.068,.073,.076)*glint*(.13+.87*wet);`)}),s}function Vo(n,e){let s=te(41123),o=[],u=[],f=[];function i(k,w,z){let S=z>.39?3:1,P=S+1;for(let L=0;L<=S;L++)for(let F=0;F<=S;F++){let U=L/S,B=F/S,R=o.length/3,C=k+(U-.54)*z*2.4,V=w+(B-.53)*z*2.1;o.push(C,e.height(C,V)+Math.min(.031,z*.076),-V),u.push(U,B),L*F&&f.push(R-P-1,R-1,R,R-P-1,R,R-P)}}let m=Ro(e),d=new O.Matrix4,g=Co(e.scan),c=[],t=new O.Color,r=new O.Euler,l=new O.Vector3;function a(k,w,z){let S=g&&w>=8,P=S?null:new O.InstancedMesh(_o(w,z),m,k.length);P&&(P.name="Basalt / "+z);let L=0;for(let[F,U,B]of k){let R=e.height(F,U),C=R-e.water(F);if(C<-B*.93||F>405&&F<448&&U>-76&&U<-29||Math.hypot(F,U)>200&&C>27)continue;let V=.81+.31*s(),I=Math.min(1,Math.max(0,.7-C*1.1)),X=(.054+.091*s())*(1-.38*I),E=w<0?.61+.52*s():.85+.4*s();if(d.makeRotationFromEuler(r.set(.52*s()-.26,s()*Jt,.58*s()-.29,"YXZ")),d.scale(l.set(B*(.89+s()*.35),B*E,B*(.8+s()*.27))),d.setPosition(F,R-(B>.46&&C>0?B*.09:0),-U),t.setRGB(X*V,X*.98,X*(.93+.14*I)),S||g&&F>7&&F<26&&U<4&&U>-7&&B>.27){let W=.5*B,J=e.height(F+W,U)-e.height(F-W,U),rt=e.height(F,U+W)-e.height(F,U-W),j=O.MathUtils.clamp(rt/B,-.42,.42),N=O.MathUtils.clamp(J/B,-.42,.42),K=new O.Matrix4().makeRotationFromEuler(new O.Euler(j*.69,0,N*.69));d.setPosition(0,0,0).premultiply(K),d.scale(l.set(.94,1,.9));let Q=R-(C>0?.062*B:.014*B);d.setPosition(F,Q,-U),t.multiplyScalar(C<0?1.12:.98),c.push({matrix:d.clone(),tint:t.clone(),p:new O.Vector3(F,Q+.26*B,-U),scale:B})}else P.setMatrixAt(L,d),P.setColorAt(L++,t);B>.46&&C>-.6&&Math.abs(F)<450?e.rocks.push([F,U,.63*B]):B>.14&&F>45&&F<426&&C>-.7*B&&C<.28&&(e.riffles??(e.riffles=[])).push([F,U,.59*B]),B>.045&&C>-.02&&Math.abs(F)<140&&Math.abs(U)<127&&i(F,U,B)}P&&(P.count=L,n.add(P))}a(Qt.filter((k,w)=>w%2),8,33),a(Qt.filter((k,w)=>!(w%2)),8,77);let h=[[-18,-1],[0,0],[-4,16.25],[9,30]];function p(k,w,z){for(let S=1;S<h.length;S++){let[P,L]=h[S-1],[F,U]=h[S],B=F-P,R=U-L,C=Math.max(0,Math.min(1,((k-P)*B+(w-L)*R)/(B*B+R*R)));if(Math.hypot(k-P-B*C,w-L-R*C)<1+z)return!1}return!0}let v=[],x=[],b=[];for(let k=0;k<6100;k++){let w=k<2700?-11+s()*25:-36+s()*85,[z,S]=e.bank(w),P=z+S-1.6+s()*8.9,L=.023+Math.pow(s(),3)*.15;v.push([w,P,L])}for(let k=0;k<356;k++){let w=-144+310*s(),[z,S]=e.bank(w),P=z+(s()<.62?1:-1)*(S-4+12*s()),L=.11+Math.pow(s(),3)*.93;p(w,P,L)&&(L>.45?b:x).push([w,P,L])}for(let k=0;k<150;k++){let w=k<42?160:1020,z=(s()-.5)*w*2,S=(s()-.5)*w*2,[P,L]=e.bank(z);if(Math.abs(S-P)-L<11||Math.hypot(z,S)<34||z>370&&z<543&&S<5&&S>-190)continue;let F=(.0012+.003*s())*w;for(let U=0;U<5;U++){let B=z+(s()-.5)*F*5,R=S+(s()-.5)*F*2,C=F*(U?.22+.66*s():1);p(B,R,C)&&(Math.hypot(z,S)<85?b:x).push([B,R,C])}}a(b,3,138),a(x,1,933),a(v,0,225);let y=[],M=[];for(let[k,w,z]of Qt){if(k>100||e.height(k,w)<e.water(k)-.21)continue;let S=s()*Jt;for(let P=0;P<31;P++){let L=S+(s()-.5)*(P<23?2.75:Jt),F=z*(.54+.42*s())+s()*.48,U=Math.min(.405,z*(.047+.29*s()**3)),B=k+F*Math.cos(L),R=w+F*Math.sin(L);(p(B,R,U)||U<.18)&&(U>.123?y:M).push([B,R,U])}}for(let k=0;k<1070;k++){let w=-34+80*s(),[z,S]=e.bank(w),P=z+S+2.1+s()*9.3;s()>.2+e.cover(w,P)*.81&&M.push([w,P,.025+.133*s()**2])}a(y,2,71),a(M,0,268);let A=[],T=te(270197);for(let k=0;k<1880;k++){let w=(k%4===0?-1:1)*(77+T()*760),[z,S]=e.bank(w),P=z+(T()-.5)*S*2.17,L=e.height(w,P)-e.water(w);if(L<-.55||L>.95||Math.hypot(w-401,P+49)<37)continue;let F=.25+1.18*T()**3;for(let U=0;U<7;U++){let B=-T()*8.2*F,R=(T()-.5)*F*4.1,C=F*(U?.15+.48*T():1),V=e.height(w+B,P+R)-e.water(w+B);V>-.61*C&&V<1.24&&A.push([w+B,P+R,C])}}a(A,1,795);let _=new O.MeshBasicMaterial({transparent:!0,depthWrite:!1,color:395274,opacity:.72,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});_.onBeforeCompile=k=>{k.vertexShader=`varying vec2 footprint;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
footprint=uv*2.0-1.0;`),k.fragmentShader=`varying vec2 footprint;
`+k.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a *= 1.0-smoothstep(.21,1.0,dot(footprint,footprint));`)};let D=new O.Mesh(Uo(o,u,f),_);return D.name="Basalt / contact shade",n.add(D),Lo(n,g,m,c)}function _e(n,e){let s={value:0},o=Vo(n,e),u=fe(n,e,s);return(f,i)=>{s.value=f,o(i),u(i)}}var nt=ut(require("three")),zt=Math.PI*2,vt=2.39996323,q=([n,e,s],o,u,f=0)=>[n+Math.cos(o)*u,e+Math.sin(o)*u,s+f],dt=(n,e,s)=>n.map((o,u)=>o+(e[u]-o)*s),Bt=[.072,.118,.035],ee=[.056,.139,.068],Ce=[.331,.238,.099],ft=[0,0,-.038];function jo(n,e){let s=[],o=[],u=[];function f([c,t,r],l,a){s.push(c,r,-t);let h=.11+.89*Math.min(1,Math.max(0,r)*3.9);return o.push(...l.map(p=>p*a*h)),s.length/3-1}function i(c,t,r,l=Bt){for(let a=0;a<2;a++){let h=a*1.571,p=f(q(c,h,-r),l,.61);f(q(c,h,r),l,.82),f(q(t,h,-r*.74),l,.84),f(q(t,h,r*.74),l,1.3),u.push(p,p+1,p+2,p+1,p+3,p+2)}}function m(c,t,r,l,a,h,p=1,v=.3){let x=q(c,t,r*.56,l*.6+r*v),b=f(c,h,p*.59);f(q(x,t+1.57,-a,-a*.31),h,p*.79),f(q(x,t+1.57,.1*a,.14*a),h,p*1.36),f(q(x,t+1.57,a,-a*.52),h,p*.56),f(q(c,t,r,l),h,p*1.05),u.push(b,b+1,b+2,b,b+2,b+3,b+1,b+2,b+4,b+2,b+3,b+4)}function d(c,t,r){let l=q(ft,c,t*.42,r*.8),a=q(ft,c,t,r);i(ft,l,.003),i(l,a,.002);let h=dt(Bt,ee,e());for(let p=0;p<6;p++){let v=dt(l,a,p*.159);for(let x of[-1,1]){let b=1-p*.13,y=c+x*(1.1-.08*p),M=q(v,y,.075*b,.028*b),A=dt(v,M,.5),T=f(v,h,.77);f(q(A,y+1.57,-.01*b,.006),h,1.26),f(q(A,y+1.57,.01*b,-.001),h,.69),f(M,h,1.43),u.push(T,T+1,T+2,T+1,T+2,T+3)}}m(a,c,.041,.01,.011,h)}if(n==="rowan"){for(let c=0;c<5;c++)d(c*vt,.092+.137*e(),.15+.16*e());for(let c=0;c<6;c++)m(ft,1+c*vt,.12+.08*e(),.04+.085*e(),.009,Bt,.82,.17)}if(n==="lupine"){let c=q(ft,.82,.049,.333),t=q(c,.6,.054,.369);i(ft,c,.006),i(c,t,.004);for(let l=0;l<7;l++){let a=l*vt,h=dt(ft,c,.23+l*.127),p=q(h,a,.088+.075*e(),.1+.067*e());i(h,p,.0032,ee);for(let v=0;v<7;v++){let x=v*zt/7+a;m(p,x,.065+.038*e(),.024+.034*Math.sin(x-a)+.012*e(),.014,ee,.76+.51*e())}}let r=dt([.18,.117,.35],[.178,.194,.423],e());for(let l=0;l<47;l++){let a=l/47,h=l*vt,p=dt(c,t,.43+.57*a),v=1.07-.71*a*a,x=.77+.34*e(),b=dt(r,[.53,.5,.67],a*a),y=q(p,h,.012*v,-.004),M=f(p,b,.44);f(q(y,h+1.57,-.012*v,.006),b,x),f(q(y,h+1.57,.012*v,.006),b,x*.74),f(q(p,h,.014*v,.024*v),b,1.48*x),f(q(y,h,.013*v,.009),[.616,.59,.71],x),f(q(p,h,.022*v,-.007),b,.49),u.push(M,M+1,M+2,M+1,M+2,M+3,M+1,M+4,M+5,M+2,M+4,M+5,M+1,M+2,M+4)}}if(n==="daisy"){d(.68,.16,.22),d(4.02,.15,.27);for(let c=0;c<3;c++){let t=vt*c,r=q(ft,t,.055+.123*e(),.384+.201*e());i(ft,r,.0028);for(let p=0;p<3;p++)m(dt(ft,r,.34+p*.154),p*vt+t,.052,.047,.011,Bt);let l=f(q(r,t,0,.006),[.61,.344,.041],1),a=zt*e(),h=[.77,.755,.67];for(let p=0;p<9;p++){let v=a+p*zt/9,x=.008*Math.sin(v-t),b=q(r,v,.005,x*.26),y=q(r,v,.019+.006*e(),x+.003),M=f(b,h,.65);f(q(y,v+1.57,-.005),h,.78),f(q(y,v+1.57,.005,.002),h,1);let A=f(b,Ce,1);f(q(r,v+zt/9,.005,.002*Math.sin(v+zt/9-t)),Ce,1),u.push(M,M+1,M+2,l,A,A+1)}}}if(n==="oats"){let c=dt([.19,.135,.046],[.42,.322,.149],e());for(let t=0;t<3;t++){let r=vt*t,l=q(ft,r,.021+.06*e(),.234+.166*e()),a=q(l,r,.038+.086*e(),.134+.097*e()),h=q(a,r,.068,.131);i(ft,l,.003),i(l,a,.0026,c),i(a,h,.0023,c);for(let p=0;p<10;p++){let v=r+p*vt,x=dt(a,h,p*.105),b=q(x,v,.009+.023*e(),.034+.016*e()),y=f(x,c,.69);f(q(b,v+1.57,-.003,-.019),c,1.36),f(q(b,v+1.57,.002,-.012),c,1),f(b,c,1.23),u.push(y,y+1,y+2,y+1,y+2,y+3)}}for(let t=0;t<13;t++){let r=t*vt,l=e()<.25?c:Bt,a=q(ft,r,.029+.044*e(),.115+.126*e()),h=q(a,r,.039+.085*e(),.15-.23*e()),p=f(q(ft,r+1.57,-.009),l,.25);f(q(ft,r+1.57,.009),l,.39),f(q(a,r+1.57,-.006),l,1.34),f(q(a,r+1.57,.006),l,.82),f(h,l,1.07),u.push(p,p+1,p+2,p+1,p+2,p+3,p+2,p+3,p+4)}}let g=new nt.BufferGeometry;return g.setAttribute("position",new nt.Float32BufferAttribute(s,3)),g.setAttribute("color",new nt.Float32BufferAttribute(o,3)),g.setIndex(u),g}function Le(n,e){let s=1853169,o=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,u={lupine:[],daisy:[],oats:[],rowan:[]},f=e.rocks.filter(([r,l])=>r>-27&&r<34&&l>-4&&l<35);function i(r,l,a,h,p,v){let x=o()*zt;for(let b=0;b<h;b++){let y=x+b*vt+o()*.82,M=p*Math.sqrt(b/h),A=l+M*Math.cos(y),T=a+M*Math.sin(y),_=e.height(A,T);if(_-e.water(A)<.166||Math.hypot(A,T)<.68||Math.hypot(A+4,T-16.25)<.48||f.some(([k,w,z])=>(k-A)**2+(w-T)**2<z*z*1.29))continue;let D=v*(.68+.51*o())*(1-.18*M/p);T>4.5&&r!=="rowan"||u[r].push([A,_,-T,T>4.5?D*.68:D])}}for(let[r,l,a]of[[-10.68,18.64,1.13],[-9.93,19.46,.98],[-8.4,14.77,.94],[-3.2,19.2,.85],[.41,17.98,1.04],[1,18.33,.97],[4.1,14.4,.89],[-8.8,8.12,.89],[-13.8,9.7,.81],[4.81,4.42,.67],[9.4,6.5,.72],[12.3,27.6,.92],[7.3,29.04,.95],[5.28,26.32,.95],[-21.1,2.7,.8],[-12,2.31,.72]])i("lupine",r,l,3+Math.floor(3*o()),.46,a),i("rowan",r-.23,l+.24,4,.71,.96*a),i("oats",r+.26,l-.21,5,.64,a);for(let[r,l]of[[-12.4,17.39],[-11.6,15.3],[-8.9,18.9],[-6,15.4],[-.32,15.92],[1.25,17.35],[2.79,1.12],[4.4,2.02],[5.83,.48],[10.53,1.4],[-12,-.18],[-21,1.3]])i("daisy",r,l,4,.43,l<3?.54:1.03),i("rowan",r,l,5,.6,l<3?.54:1.03);for(let[r,l,a]of f)if(!(l<-.94))for(let h=0;h<3;h++){let p=.11+o()*3,v=1.35*a+.16,x=r+v*Math.cos(p),b=l+v*Math.sin(p);i(h?"rowan":"oats",x,b,5,.46,.52+.43*o())}for(let r=0;r<92;r++){let l=o()*28-16,a=r<39?13.7+o()*7.9:o()*26+4;r%4===0&&i("daisy",l,a,4,.65,.96),i("oats",l,a,5,.94,.84+.47*o()),r%2&&i("rowan",l,a,4,.74,1.12)}for(let r=0;r<68;r++){let l=r<32?o()*14-1:o()*37-21,a=.37+o()**1.48*5.16,h=.24+.41*o()+.066*a;i(r%3?"rowan":"oats",l,a,3,.31,h)}let m={value:0},d=new nt.MeshBasicMaterial({vertexColors:!0,side:nt.DoubleSide});d.customProgramCacheKey=()=>"krossaBotany",d.onBeforeCompile=r=>{r.uniforms.meadowTime=m,r.vertexShader=`uniform float meadowTime;
`+r.vertexShader.replace("#include <begin_vertex>",`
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
    `)};let g=new nt.Matrix4,c=new nt.Color,t=new nt.Group;t.name="Krossá / riparian flora";for(let[r,l]of Object.entries(u))for(let a=0;a<3;a++){let h=l.filter((v,x)=>x%3===a);if(!h.length)continue;let p=new nt.InstancedMesh(jo(r,o),d,h.length);p.name="Krossá / "+r,h.forEach(([v,x,b,y],M)=>{let A=zt*o(),T=y*(.88+.39*o()),_=T*Math.cos(A),D=T*Math.sin(A);g.set(_,0,D,v,0,y,0,x,-D,0,_,b,0,0,0,1),p.setMatrixAt(M,g);let k=.69+.52*o();c.setRGB(k*(.77+.52*o()),k,k*(.83+.28*o())),b<-4.5&&c.multiply(new nt.Color(.85,.6,.27)),p.setColorAt(M,c)}),t.add(p)}return n.add(t),(r,l)=>{m.value=r;let a=l.position;t.visible=Math.abs(a.x)<65&&Math.abs(a.z+13)<53&&a.y<38}}var ot=ut(require("three"));async function Re(n,e){let s=44369,o=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,{sin:u,cos:f,min:i,max:m}=Math;function d(p){let v=[],x=[],b=[],y=6+p,M=Array.from({length:y},()=>.76+o()*.36);for(let T=0;T<2;T++)for(let _=0;_<y;_++){let D=_*2*Math.PI/y+.09*o()+.11*T,k=M[_]*(T?.69+o()*.22:1);v.push(k*f(D),T?.31+.12*u(D)+.12*o():-.22,-k*u(D));let w=T?.67+o()*.41:.18;x.push(w,w,w);let z=(_+1)%y;T&&b.push(_,z,_+y,z,z+y,_+y,_+y,z+y,y*2)}v.push(-.07,.54,.019),x.push(1.23,1.24,1.25);let A=new ot.BufferGeometry;return A.setAttribute("position",new ot.Float32BufferAttribute(v,3)),A.setAttribute("color",new ot.Float32BufferAttribute(x,3)),A.setIndex(b),A.computeVertexNormals(),A}let g=[d(0),d(1),d(2)],c=new ot.MeshPhongMaterial({vertexColors:!0,shininess:32,specular:2304560});c.onBeforeCompile=p=>{p.uniforms.gravel={value:e.gritTexture},p.vertexShader=`varying vec3 stonePoint;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
stonePoint=(instanceMatrix*vec4(position,1.)).xyz;`),p.fragmentShader=`varying vec3 stonePoint; uniform sampler2D gravel;
`+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=.57+1.13*smoothstep(.03,.29,texture2D(gravel,(stonePoint.xz+stonePoint.y*.51)*5.6).r);`)};let t=new ot.MeshBasicMaterial({color:198667,transparent:!0,opacity:.63,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});t.onBeforeCompile=p=>{p.vertexShader=`varying vec2 pShadow;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pShadow=uv*2.-1.;`),p.fragmentShader=`varying vec2 pShadow;
`+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a*=1.-smoothstep(.10,.93,dot(pShadow,pShadow));`)};let r=new ot.PlaneGeometry(3.63,3.36);r.rotateX(-Math.PI/2);let l=[],a=new ot.Matrix4,h=new ot.Color;for(let p=-32;p<40;p+=4){e.busy()&&await e.breathe();let v=[],x=[],[b,y]=e.bank(p+2);for(let T=0;T<22;T++)x.push([p+o()*4,b+y+o()*5,.084+o()*.45]);for(let T=0;T<6700;T++){let[_,D,k]=x[T%x.length],w=p+4*o(),z=b+y-1.8+7.2*o();if(T>3750){let X=o()*6.283,E=k*Math.sqrt(o());w=_+E*f(X),z=D+.64*E*u(X)}let S=e.height(w,z),P=S-e.water(w);if(P<-.065||P>.755||e.cover(w,z)>.23)continue;let L=.41+.26*u(1.8*w-7*z+.6*u(4*w))+.13*u(16*w+10*z)+.12*f(.5*w+3*z);if(T<3750&&o()>.56+L)continue;let F=(.0058+o()**3*.029)*(.77+.87*L),U=(o()-.5)*2.1+.28*u(.3*w+z),B=.47+.51*o(),R=.43+.74*o(),C=F*f(U),V=F*u(U),I=(.015+.093*o()**2.45)*(P<.12?.64:1);v.push({x:w,y:z,z:S,s:F,q:B,v:R,a0:C,a1:V,lum:I})}let M=new ot.InstancedMesh(g[(p+32)/4%3],c,v.length),A=new ot.InstancedMesh(r,t,v.length);v.forEach(({x:T,y:_,z:D,s:k,q:w,v:z,a0:S,a1:P,lum:L},F)=>{a.set(S,0,P*w,T,0,k*z,0,D-6e-4,-P,0,S*w,-_,0,0,0,1),M.setMatrixAt(F,a);let U=o();M.setColorAt(F,h.setRGB(L*(.79+.45*U),L*(.95+.06*U),L*(1.14-.24*U))),a.setPosition(T-k*.14,D+.0024,-_+k*.15),A.setMatrixAt(F,a)}),n.add(M,A),l.push({x:p+2,y:b+y+2,pebbles:M,contact:A})}s=109774;for(let p=-160;p<440;p+=32){e.busy()&&await e.breathe();let v=new Map,x=p>=288&&p<=384?1350:420;for(let b=0;b<x;b++){let y=p+o()*32,[M,A]=e.bank(y),T=M+(o()-.5)*2.39*A,_=e.height(y,T)-e.water(y);if(_<-.13||_>1.18||e.cover(y,T)>.28||y>405||Math.abs(y)<44&&T>-14)continue;let D=Math.floor(T/32);v.has(D)||v.set(D,[]);let k=v.get(D),w=1.3+o()*6.5,z=.045+.173*o()**2,[S]=e.bank(y+3),P=(S-M)/3+(o()-.5)*.44;for(let L=0;L<32;L++){let F=o()**1.8,U=F*w,B=y-U,R=T-P*U+(o()+o()-1)*(.53+F*.89),C=(.028+z*o()**2)*(1.24-.68*F),V=e.height(B,R),I=V-e.water(B);if(I<-.37*C||I>1.45||e.cover(B,R)>.31)continue;let X=Math.atan(P)+(o()-.5)*2.47,E=.54+.47*o(),W=.53+.88*o(),J=C*f(X),rt=C*u(X),j=.5*(e.height(B+C,R)-e.height(B-C,R)),N=.5*(e.height(B,R+C)-e.height(B,R-C)),K=(j*J+N*rt)/C,Q=(j*rt-N*J)*E/C;a.set(J,0,rt*E,B,K,C*W,Q,V-.038*C,-rt,0,J*E,-R,0,0,0,1);let at=(.025+.134*o()**2)*(I<.085?.54:1),ht=o();B>45&&C>.087&&I<.09&&(e.riffles??(e.riffles=[])).push([B,R,.82*C]),k.push([a.clone(),h.setRGB(at*(.79+ht*.51),at,at*(1.17-.38*ht)).clone()])}}for(let[b,y]of v){if(!y.length)continue;let M=new ot.InstancedMesh(g[Math.floor(o()*3)],c,y.length),A=new ot.InstancedMesh(r,t,y.length);for(let T=0;T<y.length;T++){let[_,D]=y[T];M.setMatrixAt(T,_),M.setColorAt(T,D),_.elements[13]+=.006,A.setMatrixAt(T,_)}n.add(M,A),l.push({x:p+12,y:b*32+16,pebbles:M,contact:A,bar:!0})}}return(p,v)=>{let x=v.position;for(let b of l){let y=Math.hypot(b.x-x.x,b.y+x.z,x.y);b.pebbles.visible=y<(b.bar?95:31),b.contact.visible=y<(b.bar?66:16)}}}var et=ut(require("three")),Io=`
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
}`;function Ve(n,e,s){let o=new et.WebGLRenderTarget(1,1,{samples:Math.min(4,n.capabilities.maxSamples),depthTexture:new et.DepthTexture(1,1,et.UnsignedIntType),colorSpace:et.SRGBColorSpace,depthBuffer:!0}),u=new et.Scene,f=new et.OrthographicCamera(-1,1,1,-1,0,2),i={solar:{value:1},source:{value:o.texture},depth:{value:o.depthTexture},pixel:{value:new et.Vector2},focus:{value:0},invScale:{value:new et.Vector2},zNear:{value:1},zFar:{value:1e4}},m=new et.ShaderMaterial({depthTest:!1,depthWrite:!1,uniforms:i,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Io}),d=new et.Mesh(new et.PlaneGeometry(2,2),m);d.frustumCulled=!1,u.add(d);function g(c,t,r=12){if(i.solar.value=Math.sin((r-6)*Math.PI/12),i.focus.value=t,!c){n.render(e,s);return}let l=n.getRenderTarget(),{width:a,height:h}=l||n.domElement;(a!==o.width||h!==o.height)&&o.setSize(a,h),i.pixel.value.set(1/a,1/h),i.invScale.value.set(1/s.projectionMatrix.elements[0],1/s.projectionMatrix.elements[5]),i.zNear.value=s.near,i.zFar.value=s.far;try{n.setRenderTarget(o),n.render(e,s)}finally{n.setRenderTarget(l)}n.render(u,f)}return g.depth=()=>o.depthTexture,g}var Ie=[[0,"草甸启程"],[6,"溯河而上"],[22,"双瀑环绕"],[37,"雪峰入云"],[52,"俯瞰河洲"],[64,"重返水面"],[75,"贴水入谷"],[88,"轻返草坡"]],Oe=[[0,-43,-30,.82,.9,5.3,57],[5,-34,-29,.8,.8,5.3,55],[9,-27,-22,1.26,3.4,4.1,56],[13,-21,-7,2.24,10.6,2.4,61],[17,-17,7,2.98,13.5,.4,63],[21,-14,16.7,2.29,4,1.8,59],[24,-9.6,18.7,2.09,-1.4,1.5,59],[27,1,17.9,3.38,-9.2,2.1,64],[31,44,10.5,7.6,-10,2.1,67],[35,141,-3,13.3,-8.8,1.4,67],[39,260,-8,13.2,-12.8,1.6,63],[43,335,-14,10.5,-24.2,5.1,64],[47,352,-30,11.5,-19.1,7.1,65],[51,362,-47,13.4,-2.5,6.6,70],[54,362,-59,17.7,11.4,2.1,71],[58,350,-70,33.4,19,-10,68],[62,325,-74,56,15,-14.3,69],[67,200,-57,96,6,-7.1,71],[73,-91,9,145,-3.6,-3.85,70],[78,-339,62,170,-3.7,-4.1,64],[81,-401,68,159,-3.3,-4.7,62],[85,-330,34,103,-4.4,-6.3,64],[89,-181,-6,45,-5.4,-5,65],[92,-91,-25,13.1,-1.6,-1.7,62],[94,-57,-29,3.9,-.2,2.5,60],[96,-43,-30,.82,.9,5.3,57]],Tt=Oe.at(-1)[0],Oo=21,gt=Oe.slice(0,-1).map(([n,...e])=>[(Tt+n-Oo)%Tt,...e]).sort((n,e)=>n[0]-e[0]);gt.push([Tt,...gt[0].slice(1)]);var It=gt.length-1;function qo(n,e){let s=gt[n?n-1:It-1],o=gt[n],u=gt[n<It?n+1:1],f=o[0]-s[0]+(n?0:Tt),i=u[0]-o[0]+(n<It?0:Tt),m=(o[e]-s[e])/f,d=(u[e]-o[e])/i;return m*d<=0?0:3*(f+i)/((2*i+f)/m+(i+2*f)/d)}var je=gt.map((n,e)=>n.map((s,o)=>o?qo(e,o):1));function qe(n,e){let s=0;for(;s<It-1&&n>=gt[s+1][0];)s++;let o=gt[s],u=gt[s+1],f=u[0]-o[0],i=Math.max(0,Math.min(1,(n-o[0])/f)),m=i*i*(3-2*i);function d(t){return o[t]+m*(u[t]-o[t])+f*i*(1-i)*((1-i)*je[s][t]-i*je[s+1][t])}let g=Math.PI/180,c=Math.max(.89,Math.min(1.95,e));return{x:d(1),y:d(2),z:d(3),yaw:d(4)*g,pitch:d(5)*g,fov:2*Math.atan(Math.tan(d(6)*.5*g)/c)/g}}async function Ne(n,e,s,o){let u=await fetch(e.url,{signal:s});if(!u.ok||!u.body)throw Error(n+" HTTP "+u.status);let f=u.body.pipeThrough(new TransformStream({transform(g,c){o(g.length),c.enqueue(g)}}));n.endsWith(".bin")&&(f=f.pipeThrough(new DecompressionStream("gzip")));let i=new Uint8Array(await new Response(f).arrayBuffer());if(i.length!==e.raw)throw Error("Incomplete asset "+n);if(n==="ground.bin"){let g=new Uint8Array(i.length),c=i.length/4;for(let t=0;t<g.length;t++)g[t]=i[t%4*c+(t>>>2)]+(t<4?0:g[t-4]);return g}if(!n.endsWith(".webp"))return i;let m=new Image,d=URL.createObjectURL(new Blob([i],{type:"image/webp"}));try{return m.src=d,await m.decode(),m}finally{URL.revokeObjectURL(d)}}var Ge=[[-12.94,18.22,1.01,.032,-.113,.683,"草叶近景"],[13.08,-1.17,.826,-.1,-.132,.682,"黑石水线"],[-26.82,-25.92,.82,.055,-.082,.702,"冰河浅滩"],[-10.8,-10.9,5.05,1.328,-.039,.337,"风过草坡"],[352,-30,7.3,-.333,.124,.634,"双瀑潭"],[104,-18,74,-.103,.079,.454,"云中雪峰"]];function Ee(n){let{abs:e}=Math,s=new Map;for(let[u,f,i]of n.rocks)for(let m=Math.floor((u-i-.22)/5);m<=Math.floor((u+i+.22)/5);m++)for(let d=Math.floor((f-i-.22)/5);d<=Math.floor((f+i+.22)/5);d++){let g=m*1e4+d;s.has(g)||s.set(g,[]),s.get(g).push([u,f,(i+.21)**2])}function o(u,f,i){if(e(u)>4700||e(f)>4400)return null;let m=n.height(u,f);if(i!==void 0&&e(m-i)>.24||n.water(u)-m>.42)return null;let d=s.get(Math.floor(u/5)*1e4+Math.floor(f/5));if(d){for(let[g,c,t]of d)if((g-u)**2+(c-f)**2<t)return null}return m}return o}var Ot={"ground.bin":{raw:19899068,size:11713983},"scan.bin":{raw:270900,size:239336},"hiker.bin":{raw:392032,size:288651},"moss.webp":{raw:266196,size:266196},"cliff.webp":{raw:548262,size:548262},"grit.webp":{raw:297494,size:297494},"mossNormal.webp":{raw:604164,size:604164},"cliffNormal.webp":{raw:551250,size:551250},"gritNormal.webp":{raw:540760,size:540760},"cameras.json":{raw:249,size:249}};var{cos:qt,sin:Ut,atan2:We,hypot:Nt,abs:_t}=Math,{clamp:kt,damp:Go}=Z.MathUtils,ae=[...Ge,[238,0,125,.45,-Math.PI/2,.96,"分汊正俯"],[29,-5.6,6.7,.16,-1.37,.99,"浅滩河床"]],oe=["隔水黑岸","草甸望谷","分汊河洲","贴水双瀑","坡上回眸",...ae.map(n=>n[6])];async function Eo(n,e){let{x:s,y:o,z:u,w:f,h:i}=n,m=Z.MathUtils.smoothstep,d=new Float64Array(f),g=new Float64Array(f),c=new Float64Array(f);for(let t=0;t<f;t++)d[t]=50+s[t]*.001,g[t]=n.bank(s[t])[0],c[t]=m(_t(s[t]),3250,4080);for(let t=0;t<i;t++){n.busy()&&await n.breathe();let r=o[t],l=13.692-r*.001;for(let a=0;a<f;a++){let h=_t(r-g[a]);if(h<520&&!c[a])continue;let p=1-(1-c[a])*(1-m(h,520,1930));if(!p)continue;let v=a+t*f,x=1e3*(e(d[a],l)-.2237),b=(1-m(h,140,345))*(1-m(_t(s[a]),3950,4900));u[v]+=(x-u[v])*p*(1-b)}}}async function Wo(n,e,s,o=!1,u,f){let i={},m=new AbortController,d=Object.values(Ot).reduce((j,N)=>j+N.size,0),g=0,c,t=-1;function r(j){g+=j,clearTimeout(c),c=setTimeout(()=>m.abort(),48e3);let N=Math.floor(g*100/d);N!==t&&(t=N,s("正在载入冰岛河谷　"+N+"%"))}try{r(0),await Promise.all(Object.keys(Ot).map(async j=>{i[j]=await Ne(j,{url:e[j],...Ot[j]},m.signal,r)}))}finally{clearTimeout(c),m.abort()}s("正在铺设河床、岩壁与草甸");let l={};for(let j of["moss","cliff","grit","mossNormal","cliffNormal","gritNormal"]){let N=l[j]=new Z.Texture(i[j+".webp"]);N.wrapS=N.wrapT=Z.RepeatWrapping,N.colorSpace=j.endsWith("Normal")?Z.NoColorSpace:Z.SRGBColorSpace,N.anisotropy=4,N.needsUpdate=!0}let a=JSON.parse(new TextDecoder().decode(i["cameras.json"])),h=ge(i["ground.bin"]);h.atmosphere=u,Object.assign(h,{scan:i["scan.bin"],cliffTexture:l.cliff,gritTexture:l.grit,cliffNormal:l.cliffNormal,gritNormal:l.gritNormal});let p=new Z.Scene,v=new Z.PerspectiveCamera(50,1,.12,14600);p.fog=new Z.FogExp2(11779782,8e-6);let x=new Z.DirectionalLight(16773589,1.7);x.position.set(.76,.79,-.65),p.add(x,new Z.HemisphereLight(15398143,9668217,1.8));let b=0;h.busy=()=>o&&performance.now()>b,h.breathe=async()=>{globalThis.scheduler?.yield?await globalThis.scheduler.yield():await new Promise(j=>setTimeout(j,0)),b=performance.now()+9},f&&Number.isFinite(f(50,13.692))&&await Eo(h,f);let y=[];for(let j of[_e,Le,Re,xe,Fe])await new Promise(N=>setTimeout(N,0)),y.push(await j(p,h,l));let M=Ve(n,p,v),A=Ue(p,h,i),T=Ee(h);for(let j of Object.keys(i))delete i[j];if(A(-1),o&&n.compileAsync){let j=n.getRenderTarget(),N=new Z.WebGLRenderTarget(4,4,{colorSpace:Z.SRGBColorSpace}),K;try{n.setRenderTarget(N),K=n.compileAsync(p,v).catch(()=>{})}finally{n.setRenderTarget(j),N.dispose()}let Q=new Set(Object.values(l));p.traverse(st=>{for(let yt of Object.values(st.material?.uniforms||{}))yt.value?.isTexture&&yt.value.image&&!yt.value.isRenderTargetTexture&&Q.add(yt.value)});for(let st of Q)await h.breathe(),n.initTexture(st);await K;let at=[];p.traverse(st=>{st.geometry&&st.material&&at.push(st)});let ht=new Z.WebGLRenderTarget(3,3,{colorSpace:Z.SRGBColorSpace}),St=new Z.MeshBasicMaterial({colorWrite:!1,depthWrite:!1});try{for(let st=0;st<at.length;st+=40){await new Promise(tt=>requestAnimationFrame(tt));let yt=n.getRenderTarget();try{n.setRenderTarget(ht);for(let tt of at.slice(st,st+40)){let Ct=tt.frustumCulled,it=tt.geometry,{start:pt,count:Dt}=it.drawRange,At=tt.material;try{tt.frustumCulled=!1,tt.material=St,it.setDrawRange(0,0),n.render(tt,v)}finally{tt.material=At,tt.frustumCulled=Ct,it.setDrawRange(pt,Dt)}}}finally{n.setRenderTarget(yt)}}}finally{St.dispose(),ht.dispose()}}let _=0,D=0,k=0,w=0,z=0,S=!1,P=!1,L=0,F=-1,U="",B=56,R=new Z.Vector2;function C(j){return j<5?2*Math.atan(18/a[j][2]/kt(v.aspect,1.04,2.37))*180/Math.PI:(v.aspect<1?73:59)*ae[j-5][5]}function V(j){if(oe[j]){if(S=!0,P=!1,F=j,U=oe[j],L=0,j<5){let[N,K]=a[j];[_,D,k]=N,w=We(K[1]-D,K[0]-_),z=We(K[2]-k,Nt(K[0]-_,K[1]-D)),A(j)}else{let[N,K,Q,at,ht]=ae[j-5];_=N,D=K,k=Math.max(h.height(_,D),h.water(_))+Q,w=at,z=ht,A(j===8?2:-1)}B=C(j)}}function I(){S=P=!1,F=-1,L=0,A(-1)}function X(){S||(S=!0,B=v.fov)}function E(){if(X(),P)return P=!1,!0;for(let j of[0,.65,1.5,3,6,12,24,46,80,120,160,230,320])for(let N=0;N<(j?24:1);N++){let K=_+qt(N*Math.PI/12)*j,Q=D+Ut(N*Math.PI/12)*j,at=T(K,Q);if(at!=null)return _=K,D=Q,k=at+1.63,L=0,P=!0,F=-1,A(-1),B=v.aspect<1?73:59,z=kt(z,-.22,.22),!0}return!1}function W(j,N,K,Q){let{keys:at,dx:ht,dy:St,dt:st,pulse:yt}=K,tt=it=>+at.has(it);n.getDrawingBufferSize(R),v.aspect=R.x/R.y;let Ct=0;if(Q){let it=Q.position;_=it.x,D=-it.z,k=it.y,v.fov=Q.fov,v.quaternion.copy(Q.quaternion);let pt=new Z.Euler().setFromQuaternion(v.quaternion,"YXZ");w=pt.y+Math.PI/2,z=pt.x}else if(S){w+=ht+st*(tt("ArrowLeft")-tt("ArrowRight")),z=kt(z+St+.88*st*(tt("ArrowUp")-tt("ArrowDown")),-Math.PI/2,Math.PI/2);let it=tt("KeyW")-tt("KeyS")+yt,pt=tt("KeyD")-tt("KeyA"),Dt=tt("KeyE")-tt("KeyQ"),At=Nt(it,pt,Dt),Gt=tt("ShiftLeft")||tt("ShiftRight");if(At>.001){F>=0&&(A(-1),F=-1);let Lt=P?2.25:kt(4+.38*(k-h.height(_,D)),4,76);Lt*=st*(Gt?3:1)/Math.max(1,At);let ne=it*(P?1:qt(z)),Et=Lt*(ne*qt(w)+pt*Ut(w)),Wt=Lt*(ne*Ut(w)-pt*qt(w));if(P){let Xt=Math.max(1,Math.ceil(Nt(Et,Wt)/.12)),re=Et/Xt,se=Wt/Xt,Xe=_,He=D;for(let ie=0;ie<Xt;ie++){let Ze=h.height(_,D);for(let[Ht,Zt]of[[re,se],[re,0],[0,se]])if(!(_t(Ht)+_t(Zt)<1e-7||T(_+Ht,D+Zt,Ze)==null)){_+=Ht,D+=Zt;break}}L+=Nt(_-Xe,D-He)*4.4,Ct=.018*Ut(L)}else _=kt(_+Et,-4700,4700),D=kt(D+Wt,-4400,4400),k=kt(k+Lt*(Dt+Ut(z)*it),Math.max(h.height(_,D)+1.16,h.water(_)+.62),1880)}P&&(k=Go(k,h.height(_,D)+1.63,14,st)),F<0&&(U=P?"河谷徒步":"河谷飞行"),v.fov=F>=0?C(F):B}else{let it=(N+Tt)%Tt,pt=qe(it,v.aspect);({x:_,y:D,z:k,yaw:w,pitch:z}=pt),v.fov=pt.fov,U=Ie.reduce((Dt,[At,Gt])=>it>=At?Gt:Dt,"")}return v.position.set(_,k+Ct,-D),Q||v.rotation.set(z,w-Math.PI/2,0,"YXZ"),v.near=kt((k-h.height(_,D))*.012,.105,3.5),v.updateProjectionMatrix(),"克罗萨　·　"+U}function J(j,N,K,Q,at=!1){let ht=at?"克罗萨　·　"+U:W(j,N,K,Q);x.position.copy(u.sun);for(let St of y)St(j,v);return u.place(v.position,.001,"valley"),M(!0,F===5?2.35:F===6?2.64:0,K.hour),ht}function rt(j,N){let K=-N,Q=h.height(j,K),[at,ht]=h.bank(j);return Math.abs(K-at)<ht*1.05?Math.max(Q,h.water(j)):Q}return{cam:v,surface:rt,frame:W,draw:J,depth:M.depth,resume:I,take:X,look:V,names:oe,walkMode:E,get walking(){return P},get manual(){return S}}}

return module.exports.krossa;}