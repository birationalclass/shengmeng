export default function prefab(T){const module={exports:{}},require=()=>T;
var Le=Object.create;var At=Object.defineProperty;var qe=Object.getOwnPropertyDescriptor;var Ie=Object.getOwnPropertyNames;var Ge=Object.getPrototypeOf,Ne=Object.prototype.hasOwnProperty;var Re=(r,t)=>{for(var i in t)At(r,i,{get:t[i],enumerable:!0})},te=(r,t,i,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let h of Ie(t))!Ne.call(r,h)&&h!==i&&At(r,h,{get:()=>t[h],enumerable:!(a=qe(t,h))||a.enumerable});return r};var it=(r,t,i)=>(i=r!=null?Le(Ge(r)):{},te(t||!r||!r.__esModule?At(i,"default",{value:r,enumerable:!0}):i,r)),Oe=r=>te(At({},"__esModule",{value:!0}),r);var _o={};Re(_o,{krossa:()=>Uo});module.exports=Oe(_o);var Z=it(require("three"));var W=it(require("three"));var O=it(require("three")),ee=102.4,ut=512;function Nt(r){let t=r|0;return()=>((t=Math.imul(1664525,t)+1013904223|0)>>>0)/4294967296}var yt=O.MathUtils.smoothstep;function We(){let r=Nt(14087),t=Float32Array.from({length:65536},r);function i(c,u){let v=Math.floor(c),d=Math.floor(u),o=v&255,e=d&255,n=v+1&255,l=d+1&255,s=(c-v)**2*(3-2*(c-v)),g=(u-d)**2*(3-2*(u-d));return(1-g)*((1-s)*t[256*e+o]+s*t[256*e+n])+g*((1-s)*t[256*l+o]+s*t[256*l+n])}let a=new Uint8Array(ut*ut*4),h=c=>Math.round(255*Math.min(1,Math.max(0,c)));for(let c=0;c<ut;c++)for(let u=0;u<ut;u++){let v=(u+.5)*ee/ut-51.2,d=(c+.5)*ee/ut-51.2,o=v+.24*d,e=d-.11*v,n=i(o*.062+7,e*.086),l=i(o*.22,e*.44+2),s=i(o*1.05,e*.72),g=e+1.74*l+.52*s+1.85*n,p=i(o*.081+13,(e+.95*n+.57*l+.13*s)*.83),m=i(o*.42+4,g*1.61+35),x=i(o*.099+54,e*.22+72),b=yt(.27*n+.19*x+.43*p+.11*s,.235,.723),w=.1*n+.14*l+.35*p+.11*s+.13*m+.17*i(v*2.29,d*2.37),y=yt(w,.246,.692),D=yt(.37*i(o*.055,e*.063+3)+.15*x+.41*p+.07*m,.24,.77),T=4*(u+ut*c);a[T]=h(y),a[T+1]=h(.06+.87*b+.13*(m-.5)),a[T+2]=h(D),a[T+3]=h(.56*l+.3*s+.14*m)}let f=new O.DataTexture(a,ut,ut);return f.wrapS=f.wrapT=O.RepeatWrapping,f.magFilter=O.LinearFilter,f.minFilter=O.LinearMipmapLinearFilter,f.generateMipmaps=!0,f.needsUpdate=!0,f}var Rt=`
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
`;function Ee(r,t,i,a){let h=Nt(i),f=[],c=[],u=[],v=[];for(let o=0;o<t;o++){let e=o*2.399963+h()*.95,n=Math.cos(e),l=Math.sin(e),s=Math.sqrt(h()),g=.14+.185*h()+.084*(1-s),p=h()<.071,m=p?.345+h()*.109:g,x=p?.04+h()*.24:.11+.33*h()+.48*s*s,b=p?.025:.032+.33*s*s+.22*h(),w=(h()-.5)*2.9,y=(h()-.5)*1.14,D=(p?81e-5:.0022+.0021*h())*a,T=p?.99:h(),V=.68+.57*h(),C=n*s*.068*a,M=l*s*.068*a,k=f.length/3;for(let z=0;z<=r;z++){let A=z/r,B=m*x*A*(.16+.84*A),P=e+y*A*A,S=C+Math.cos(P)*B,U=M+Math.sin(P)*B,F=m*(A-b*A*A*A*A)-.019*(1-A),L=P+w*A,_=D*(.91+.28*Math.sin(3.8*A))*(1-.56*A);p&&(_=D*(.76+1.95*yt(A,.72,.83)));for(let j of z===r?[0]:[-1,1])f.push(S,F,U),c.push(A,T,V,o*.582),u.push(-Math.sin(L),Math.cos(L),j*_,j);if(z===r)break;let q=k+2*z;v.push(q,q+1,q+2),z<r-1&&v.push(q+1,q+3,q+2)}}let d=new O.BufferGeometry;return d.setAttribute("position",new O.Float32BufferAttribute(f,3)),d.setAttribute("leaf",new O.Float32BufferAttribute(c,4)),d.setAttribute("edge",new O.Float32BufferAttribute(u,4)),d.setIndex(v),d}var Xe=`
  attribute vec4 origin, traits;
  attribute vec4 leaf, edge;
  uniform vec2 fade;
  uniform sampler2D shadeField, clouds;
  uniform float px;
  varying vec3 dye;
  varying vec2 fold;
  #include <fog_pars_vertex>
  ${Rt}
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
`,Ze=`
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
`;function Ye(r,t,i,a,h,f){let[c,u,v,d,o,e,n]=h,l=Ee(v,d,7021+251*f,n),s=new O.ShaderMaterial({side:O.DoubleSide,fog:!0,vertexShader:Xe,fragmentShader:Ze,uniforms:{...O.UniformsUtils.clone(O.UniformsLib.fog),stand:{value:t.stand},windClock:i,px:a,clouds:t.grassCloud,shadeField:t.grassShade,fade:{value:new O.Vector2(o,e)}}}),g=new Map,p=[],m=Math.floor(c*c*u),x=new O.Group;x.name="Meadow / "+e+" m",r.add(x);function b(T,V){let C=Nt(Math.imul(T,73856093)^Math.imul(V,19349663)^Math.imul(1371+f,5711)),M=p.pop(),k=M?M.geometry:new O.InstancedBufferGeometry,z=Math.round(Math.sqrt(m)),A=Math.ceil(m/z);if(!M){for(let _ in l.attributes)k.setAttribute(_,l.attributes[_]);k.setIndex(l.index);for(let _ of["origin","traits"])k.setAttribute(_,new O.InstancedBufferAttribute(new Float32Array(A*z*4),4).setUsage(O.DynamicDrawUsage));k.boundingSphere=new O.Sphere}let B=k.attributes.origin,P=k.attributes.traits,S=0,U=1/0,F=-1/0;for(let _=0;_<A*z;_++){let q=(T+(_%z+C())/z)*c,j=(V+((_/z|0)+C())/A)*c,I=t.cover(q,j);if(I<.04||C()>1.16*I)continue;let G=t.height(q,j),E=(t.height(q+.13,j)-G)/.13,Y=(t.height(q,j-.13)-G)/.13;if(E*E+Y*Y>.86)continue;let $=C()*6.283185,et=Math.sqrt(((q+4)*.6)**2+(j-16.25)**2),mt=.82+.18*yt(et,.1,.62),Q=(.78+.46*C())*(.56+.49*I)*mt*(f===4?.63:1);B.setXYZW(S,q,G,-j,Q),P.setXYZW(S++,Math.cos($),Math.sin($),E,Y),U=Math.min(G,U),F=Math.max(G,F)}let L=M||new O.Mesh(k,s);return S?(k.instanceCount=S,B.needsUpdate=P.needsUpdate=!0,k.boundingSphere.center.set((T+.5)*c,(U+F)*.5,-(V+.5)*c),k.boundingSphere.radius=Math.hypot(c*.71,(F-U)*.5)+1.03,x.add(L),L):(p.push(L),null)}let w,y,D=Math.ceil(e/c+.52);return T=>{let V=T.position.x,C=-T.position.z;if(x.visible=T.position.y-t.height(V,C)<e+2,!x.visible)return;let M=Math.floor(V/c),k=Math.floor(C/c);if(!(w===M&&y===k)){w=M,y=k;for(let[z,A]of g){let B=Math.round(z/1e5),P=z-B*1e5;Math.hypot(B-M,P-k)<=e/c+1.42||(A&&(x.remove(A),p.push(A)),g.delete(z))}for(let z=-D;z<=D;z++)for(let A=-D;A<=D;A++){if(Math.hypot(z,A)>e/c+1.42)continue;let B=M+z,P=k+A,S=B*1e5+P;g.has(S)||g.set(S,b(B,P))}}}}function oe(r,t,i){t.stand=We(),t.grassShade={value:null},t.grassCloud={value:null};let a={value:6e-4},f=[[2,23,8,21,4.6,6.45,1.14],[4,17,6,19,10.8,15.8,1.38],[7,10.6,5,17,23,34,1.98],[14,3.7,3,17,39,65,2.61],[4,27,5,17,6,10.1,1.73]].map((c,u)=>Ye(r,t,i,a,c,u));return c=>{a.value=2/(Math.max(700,innerHeight)*c.projectionMatrix.elements[5]);for(let u of f)u(c)}}var Ot=`
  float turbulence(vec2 p){
    return textureLod(clouds,p,0.).r;
  }
  vec3 fogBank(vec3 c, vec3 ray, float d) {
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
    vec3 vapor=vec3(.421,.474,.526)*illum/(mass+.00001);
    return mix(c,vapor,w);
  }
`;function rt(r,t,i){let a=Math.max(0,Math.min(1,(i-r)/(t-r)));return a*a*(3-2*a)}function ae(r,t){let i=rt(-49,-32,t),a=398.4-11.1*i+1.18*Math.sin(t*.51+1),h=Math.hypot((r-a)/(3.48+1.46*i+.57*Math.sin(t*.97)),Math.max(0,-48-t,t+32)*.25),f=Math.hypot((r-399.76-.26*(t+53))/7.35,(t+53)/6.8),c=Math.hypot((r-402.15)/5.9,(t+44.1)/4.73),u=.069*Math.sin(1.19*r+.89*t)+.067*Math.cos(.6*r-1.66*t)+.046*Math.cos(2.34*r+3.19*t),v=Math.min(f,c,h)+u;return{head:.61*rt(-34,-46,t)*(1-rt(1,1.65,v)),r:v}}function ne(r){let{x:t,y:i,w:a,h,z:f,bio:c}=r;for(let u=0;u<h;u++){let v=i[u];if(!(v<-64||v>-30))for(let d=0;d<a;d++){let o=t[d];if(o<378||o>411)continue;let e=d+u*a,{head:n,r:l}=ae(o,v);if(l>=1.46||f[e]>9)continue;let s=r.water(o)+n,g=s+Math.min(.57,(l-.935)*2.84)+.094*Math.sin(3.1*o-1.93*v),p=(1-rt(1,1.46,l))*(1-rt(6.91,9,f[e]))*rt(-30,-36,v),m=g<f[e]?g:Math.min(g,f[e]+.32*rt(-36,-42,v));f[e]+=(m-f[e])*p,c[4*e]*=rt(.25,.94,f[e]-s),c[4*e+2]=Math.max(c[4*e+2],255*(1-rt(.02,.58,f[e]-s)))}}}function se(r,t,i,a,h){for(let u=0;u<=110;u++)for(let v=0;v<=126;v++){let d=379+v*.25,o=-63+u*.288,e=t.length/3,{head:n,r:l}=ae(d,o),[s,g]=r.bank(d),p=(1-rt(.83,1.28,l))*rt(-33,-42,o),m=r.water(d)+n-.079*rt(.16,.004,n);t.push(d,m,-o),i.push(Math.min(3.1,m-r.height(d,o)),p,(o-s)*72/(45+.44*g),(o-s)/g),h.push(0,.21),v*u&&a.push(e-126-2,e-1,e,e-126-2,e,e-126-1)}}var re=`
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
`;function Ke(r){let t=[],i=[];for(let a=0;a<r.length-1;a++){let h=r[a]>316&&r[a]<387?.24:r[a]>270?.48:.69,f=r[a]>-150&&r[a]<410?Math.ceil((r[a+1]-r[a])/h):1;for(let c=0;c<f;c++)t.push(a),i.push(c/f)}return t.push(r.length-2),i.push(1),a=>Float32Array.from(t,(h,f)=>a[h]+i[f]*(a[h+1]-a[h]))}function St(r,t){let i=Math.imul(r,702395091)^Math.imul(t,1052743021);return i=Math.imul(i^i>>>15,1597334677),(i^i>>>13)/2147483648}function Wt(r){return r*r*(3-2*r)}function ot(r){return Wt(Math.max(0,Math.min(1,r)))}function pt(r,t){let i=Math.floor(r),a=Math.floor(t),h=Wt(r-i),f=Wt(t-a);return(1-f)*((1-h)*St(i,a)+h*St(i+1,a))+f*((1-h)*St(i,a+1)+h*St(i+1,a+1))}function ie(r,t,i,a,h,f,c){let u=Ke(r),v=u(r),d=t,o=u(i),e=u(a),n=u(h),l=v.length,s=d.length,g=new Float32Array(l*s),p=new Uint8Array(4*l*s);for(let m=0,x=0;m<l;m++){let b=v[m];for(;x<r.length-2&&r[x+1]<=b;)x++;let w=(b-r[x])/(r[x+1]-r[x]),y=1-w;for(let D=0;D<s;D++){let T=m+l*D,V=x+D*r.length,C=d[D];g[T]=f[V]*y+f[V+1]*w;for(let q=0;q<4;q++)p[T*4+q]=Math.round(y*c[V*4+q]+w*c[V*4+q+4]);let M=g[T]-o[m],k=C-e[m];if(b<-590||b>840||M<-.45||M>1.7||p[T*4]>126||Math.abs(k)>n[m]*1.38)continue;let z=ot((M+.45)/.4)*ot((1.7-M)/1.08)*ot((129-p[T*4])/110)*ot((1.38-Math.abs(k)/n[m])*5)*ot((b+590)/150)*ot((840-b)/210),A=ot((b-369)/11)*ot((421-b)/11)*ot((C+73)/10)*ot((-20-C)/11),B=k+.19*b+3.4*pt(b*.052,C*.067)+.52*pt(b*.157,C*.18),P=pt(.061*b,.19*B),S=pt(.118*b,.47*B),U=pt(b*.47+C*.14,C*.81-b*.24),F=Math.max(0,1-3.3*Math.abs(S+.32*P)),L=.256*P+.156*S-.157*F*F+.092*U+.059*pt(1.44*b,1.96*C),_=ot((Math.abs(b)-24)/36);if(g[T]+=z*(1-A)*(.48+.52*_)*L,b>316&&b<366&&C>-35&&C<-10){let q=ot((b-316)/17)*ot((366-b)/8),j=-21.56-.166*(b-348)+1.3*pt(.21*b,12)+.47*U+.28*S,I=.88+.38*pt(.24*b,31)+.042*Math.max(0,b-345),G=(C-j)/I,E=Math.min(0,o[m]-.089+.094*S+.098*U-g[T]);g[T]+=q*E*ot(1.22-(G>0?.4:.57)*Math.abs(G));let Y=(C+26.75-.103*(b-348)+.71*pt(b*.24,18)+.23*U)/1.38;g[T]-=q*z*(.35+.12*S)*ot(1-.62*Math.abs(Y))}}}return{x:v,y:d,stage:o,riverY:e,radius:n,z:g,bio:p,w:l,h:s}}function ce(r){let t=8,[i,a]=new Uint32Array(r.buffer,r.byteOffset,2);function h(x){let b=new Float32Array(r.buffer,r.byteOffset+t,x);return t+=4*x,b}if(r.length!==8+4*(i*4+a+i*a*2))throw Error("地形数据不完整");let{x:f,y:c,z:u,bio:v,w:d,h:o,stage:e,riverY:n,radius:l}=ie(h(i),h(a),h(i),h(i),h(i),h(i*a),r.subarray(t));function s(x,b){let w=0,y=x.length-1;for(;y>w+1;){let D=w+y>>1;x[D]>b?y=D:w=D}return w+Math.min(.999999,Math.max(0,(b-x[w])/(x[y]-x[w])))}function g(x,b,w){let y=s(f,x),D=s(c,b),T=y|0,V=D|0,C=T+V*d;y-=T,D-=V;let M=w?v:u,k=w?4:1;C*=k;let z=C+k,A=C+d*k,B=y+D<1?M[C]*(1-y-D)+M[z]*y+M[A]*D:M[A]*(1-y)+M[z]*(1-D)+M[A+k]*(y+D-1);return w?B/255:B}function p(x,b){let w=b|0;return x[w]+(x[w+1]-x[w])*(b-w)}let m={x:f,y:c,z:u,bio:v,w:d,h:o,stage:e,rocks:[],height:(x,b)=>g(x,b,!1),cover:(x,b)=>g(x,b,!0),water:x=>p(e,s(f,x)),bank:x=>{let b=s(f,x);return[p(n,b),p(l,b)]}};return ne(m),m}function He(){let t=new Float32Array(262144),i=1743;for(let c=4;c<=256;c*=2){let u=Float32Array.from({length:c*c},()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296-.5);for(let v=0;v<512;v++)for(let d=0;d<512;d++){let o=d*c/512,e=v*c/512,n=o|0,l=e|0,s=(n+1)%c,g=(l+1)%c;o-=n,e-=l,o*=o*(3-2*o),e*=e*(3-2*e),t[v*512+d]+=((u[l*c+n]*(1-o)+u[l*c+s]*o)*(1-e)+(u[g*c+n]*(1-o)+u[g*c+s]*o)*e)*(4/c)**.82}}let a=new Uint8ClampedArray(4*512*512),h=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;for(let c=0;c<512*512;c++)a[c*4]=128+165*t[c],a[c*4+1]=59+h()*96;for(let c=0;c<6400;c++){let u=h()*512,v=h()*512,d=1.45+h()**3*7.3,o=h()*Math.PI,e=Math.cos(o)/d,n=Math.sin(o)/d,l=1+h()*.97,s=66+h()**1.75*118,g=h()*.29-.14;for(let p=Math.floor(v-1.32*d);p<=v+1.32*d;p++)for(let m=Math.floor(u-1.32*d);m<=u+1.32*d;m++){let x=(m-u)*e+(p-v)*n,b=((p-v)*e-(m-u)*n)*l,w=x*x+b*b+g*x*b*3;if(w>1.55)continue;let y=((p+512)%512*512+(m+512)%512)*4+1;w>1?a[y]*=.56+.8*(w-1):a[y]=s*(1.3-.54*w+.41*(m-u-p+v)/d+.22*h())}}let f=new W.DataTexture(new Uint8Array(a.buffer),512,512,W.RGBAFormat);return f.wrapS=f.wrapT=W.RepeatWrapping,f.minFilter=W.LinearMipmapLinearFilter,f.magFilter=W.LinearFilter,f.generateMipmaps=!0,f.needsUpdate=!0,f}function $e(r){let i=new Uint8Array(1048576).fill(255);for(let[h,f,c]of r){if(Math.abs(h)>103||Math.abs(f)>103)continue;let u=512+5*h,v=512+5*f,d=Math.max(2,5*c);for(let o=Math.max(0,Math.floor(v-2.5*d));o<Math.min(1024,v+1.7*d);o++)for(let e=Math.max(0,Math.floor(u-2.8*d));e<Math.min(1024,u+1.7*d);e++){let n=(e-u)/d,l=(o-v)/d,s=.6*Math.exp(-.96*(n*n+l*l))+.34*Math.exp(-((n+.7)**2+(l+.55)**2)*.83);i[o*1024+e]=Math.min(i[o*1024+e],Math.round(255*(1-s)))}}let a=new W.DataTexture(i,1024,1024,W.RedFormat);return a.magFilter=W.LinearFilter,a.generateMipmaps=!0,a.minFilter=W.LinearMipmapLinearFilter,a.needsUpdate=!0,a}var Je=`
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
`,Qe=`
  ${Rt}
  uniform sampler2D moss,grit,cliff,clouds;
  uniform sampler2D mossN,gritN,cliffN,occlusion;
  uniform float t;
  varying vec4 flora;
  varying vec3 land,slope;
  varying float heightOnBar;
  #include <fog_pars_fragment>
  float grain(vec3 c){return dot(c,vec3(.28,.57,.15));}
  ${Ot}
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
`;function to(r,t,i){let{w:a,h,x:f,y:c,z:u,bio:v}=t,d=80;for(let o=0;o<h-1;o+=d)for(let e=0;e<a-1;e+=d){let D=function(U,F,L){return Math.max(1,Math.min(8,Math.floor(y*(L-F)/(U[L]-U[F]))))},n=Math.min(a-1,e+d),l=Math.min(h-1,o+d),s=n-e+1,g=[],p=[],m=[],x=[],b=[],w=Math.hypot((f[e]+f[n])/2,(c[o]+c[l])/2),y=w<42?.235:w<80?.65:w<200?1.9:w<570?2.4:w<1270?5.4:w<3600?10:24,[T,V]=t.bank((f[e]+f[n])*.5),C=f[e]<414&&f[n]>-148&&c[o]<T+V+16&&c[l]>T-V-16,M=f[e]<316||f[n]>387?.52:.32,k=C?1:D(f,e,n),z=C?Math.max(1,Math.floor(M*(l-o)/(c[l]-c[o]))):D(c,o,l),A,B=[];for(let U=o;U<=l;U++){let F=[],L=U===o||U===l;for(let _=e;_<=n;_++){if(!L&&_!==e&&_!==n&&((U-o)%z||(_-e)%k))continue;let q=_+U*a,j=Math.max(0,_-1),I=Math.min(a-1,_+1),G=Math.max(0,U-1),E=Math.min(h-1,U+1),Y=(u[U*a+I]-u[U*a+j])/(f[I]-f[j]),$=(u[E*a+_]-u[G*a+_])/(c[E]-c[G]),et=1/Math.sqrt(1+Y*Y+$*$);F.push({i:_,idx:g.length/3}),g.push(f[_],u[q],-c[U]),b.push(u[q]-t.stage[_]),p.push(-Y*et,et,$*et),m.push(v[q*4],v[q*4+1],v[q*4+2],v[q*4+3])}if(F.length===2&&s!==2&&!L){B.push(F);continue}if(A){let _=0,q=0;for(;_+1<A.length||q+1<F.length;){let j=A[_].idx,I=F[q].idx;if(q+1===F.length||_+1<A.length&&A[_+1].i<=F[q+1].i){let G=A[++_].idx;if(_===1&&q===0)for(let E of B)x.push(j,G,E[0].idx),j=E[0].idx;x.push(j,G,I)}else{let G=F[++q].idx;if(q===1&&_===0)for(let E of B)x.push(j,G,E[0].idx),j=E[0].idx;if(q===F.length-1&&_===A.length-1)for(let E of B)x.push(j,E[1].idx,I),j=E[1].idx;x.push(j,G,I)}}}A=F,B=[]}let P=new W.BufferGeometry;P.setAttribute("position",new W.Float32BufferAttribute(g,3)),P.setAttribute("normal",new W.Float32BufferAttribute(p,3)),P.setAttribute("freeboard",new W.Float32BufferAttribute(b,1)),P.setAttribute("ecology",new W.Uint8BufferAttribute(m,4,!0)),P.setIndex(x);let S=new W.Mesh(P,i);S.name="Krossá · "+e+"/"+o,r.add(S)}}function le(r,t,i){let a={value:0},h={value:He()};t.sediment=h.value;let f={...W.UniformsUtils.clone(W.UniformsLib.fog),t:a,clouds:h,stand:{value:t.stand},windClock:a,moss:{value:i.moss},grit:{value:i.grit},cliff:{value:i.cliff},mossN:{value:i.mossNormal},cliffN:{value:i.cliffNormal},gritN:{value:i.gritNormal},occlusion:{value:$e(t.rocks)}};t.grassCloud.value=h.value,t.grassShade.value=f.occlusion.value;let c=new W.ShaderMaterial({uniforms:f,vertexShader:Je,fragmentShader:Qe,fog:!0});to(r,t,c);let u=new W.Mesh(new W.SphereGeometry(10800,48,32),new W.ShaderMaterial({depthWrite:!1,side:W.BackSide,uniforms:{sky:{value:i.sky},t:a,clouds:h},vertexShader:`varying vec3 ray;
      void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
      uniform sampler2D sky,clouds;
      uniform float t;
      varying vec3 ray;
      ${Ot}
      void main(){
        vec3 n=normalize(ray);
        float longitude=dot(n.xz,n.xz)>1.e-12?atan(n.z,n.x):0.;
        vec2 uv=vec2(longitude*.15915494+.317+fract(t*.000165),asin(clamp(n.y,-1.,1.))*.41+.517);
        // At the antimeridian neighbouring rays differ by almost one turn
        // in UV space. Use the short arc for mip selection in both axes.
        vec2 dx=dFdx(uv),dy=dFdy(uv);
        dx.x-=round(dx.x);
        dy.x-=round(dy.x);
        vec3 c=textureGrad(sky,uv,dx,dy).rgb;
        float cl=texture2D(clouds,n.xz/(.18+max(0.,n.y))*.365+vec2(t*.00031,0.)).r;
        vec2 st=n.xz/(max(0.,n.y)+.10)*.32-vec2(t*.00038,-t*.000063);
        float grey=turbulence(st*.48)*.58+turbulence(st*.939+cl*.09)*.27+turbulence(st*3.4)*.15;
        float lum=smoothstep(.18,.94,.45*c.g+.26*cl+.44*grey);
        c=mix(vec3(.094,.13,.165),vec3(.764,.783,.761),lum);
        c+=vec3(.109,.087,.049)*pow(max(0.,dot(n,normalize(vec3(.61,.35,-.69)))),9.);
        vec3 haze=vec3(.482,.534,.56);
        c=mix(haze,c,smoothstep(-.031,.276,n.y));
        c=fogBank(c,n,4600.);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}));return u.renderOrder=-10,u.frustumCulled=!1,r.add(u),(v,d)=>{a.value=v,u.position.copy(d.position)}}var at=it(require("three"));var Ft=[[[410.1,-53.6,2.67,31.56],[413,-53.6,2.77,31.65],[418,-53.2,3.24,31.83],[422,-52.4,3.19,32],[426,-52.2,2.85,32.35],[431,-52.55,3.21,32.93],[436,-53.22,2.89,33.52],[439,-53.03,2.58,33.8],[442,-51.9,2.35,33.96],[449,-50.94,2.82,35.86],[454,-51,2.71,36.92],[460,-53.68,2.23,37.85],[465,-54.89,2.95,38.92],[469,-54.56,2.6,39.64],[475,-55.3,2.18,40.84],[480,-57.7,2.09,41.57],[486,-62.3,1.82,42.21],[492,-66.6,1.55,42.58],[504,-71.1,.95,43.04]],[[413.1,-43.42,1.83,23.37],[415,-43.41,1.68,23.82],[418,-43.89,1.52,25.78],[419.6,-44.1,1.62,26.22],[422,-45.01,1.27,28.93],[424,-45.8,1.21,29.51],[427,-47.8,1.43,31.42],[430,-49.62,1.52,32.72],[432,-51.07,1.47,33]]];var dt=it(require("three")),fe=[[410.1,-53.58,31.56,5.1,4.18,.27,-.14,5.21,1],[410.18,-55.97,31.35,.93,4.6,-.45,-.25,5.26,.54],[410.13,-51.21,31.36,.96,3.44,.61,-.56,5.13,.47],[413.1,-43.46,23.37,3.43,4.73,-.23,-.28,14.68,.97],[413.16,-42.01,23.18,.81,5.51,.43,-.28,5.17,.62],[413.18,-45.03,23.14,.74,5.67,-.84,-.38,5.19,.48],[406.82,-44.06,15.32,2.65,3.89,-.87,.72,5.12,.91],[406.47,-42.53,15.18,1.47,3.18,.77,.19,5.16,.75],[406.17,-45.17,14.82,.74,3.26,-1.32,-.05,5.14,.4],[407.45,-56.38,24.23,.96,3.54,-.64,.44,5.18,.43]];function he([,,r,,,,t,i]){return(t+Math.sqrt(t*t+19.62*(r-i)))/9.81}function ue(r,t){let i=new dt.BufferGeometry;for(let[a,h,f]of r)i.setAttribute(a,new dt.Float32BufferAttribute(h,f));return i.setIndex(t),i.boundingSphere=new dt.Sphere(new dt.Vector3(404,17,49),35),i}function oo(){let r=[],t=[],i=[],a=[],h=[];for(let[f,c]of fe.entries()){let[u,v,d,o,e,n,l,,s]=c,g=he(c),p=Math.ceil(o*9),m=Math.ceil(g*46);for(let x=0;x<=m;x++)for(let b=0;b<=p;b++){let w=b/p-.5,y=w*o,D=y+f*5.35,T=.31*Math.sin(4.43*D)+.23*Math.sin(9.52*D)+.34*Math.cos(1.28*D),V=.27*Math.sin(2.41*D+.8)+.34*w,C=r.length/3,M=Math.max(0,x-1)*g/(m-1);r.push(u+(x===0?.29:0),d-.28*(2*w)**8,-(v+y)),t.push(-e-T,l-.12*T,-n-V),i.push(M,x/m,w*2,D),a.push(s),x*b&&h.push(C-p-2,C-p-1,C,C-p-2,C,C-1)}}return ue([["position",r,3],["velocity",t,3],["flow",i,4],["mass",a,1]],h)}var ao=`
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
  }`,no=`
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
  }`;function so(r){let t=[],i=[],a=[],h=[],f=[];function c(v,d,o,e,n,l,s,g,p){let m=t.length/3,x=r();for(let[b,w]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(v,o,-d),i.push(e,l,-n),a.push(s,g,p,x),h.push(b,w);f.push(m,m+1,m+2,m,m+2,m+3)}let u=()=>2*r()-1;for(let[v,d]of fe.entries()){let[o,e,n,l,s,g,p,,m]=d,x=he(d),b=Math.ceil(171*x*l*m);for(let w=0;w<b;w++){let y=u(),D=.5*l*y,T=D+v*5.35,V=.31*Math.sin(4.43*T)+.23*Math.sin(9.52*T)+.34*Math.cos(1.28*T),C=.12+.96*r()**2,M=w%4===0,k=g+.27*Math.sin(2.41*T+.8)+.17*y+u()*C,z=-s-V-.34+C*u(),A=M?.012+.044*r():(.032+.107*r()**1.45)*Math.min(1,.37+l*.23);c(o,e+D,n-.18*y**8,z,k,p+.53*u(),x,A,M?1:0)}}for(let[v,d,o,e]of[[400.13,-53.02,5.32,1],[401.76,-44,5.17,.71],[406.76,-43.79,15.2,.48],[407.38,-56.52,24.19,.23]]){for(let n=0;n<e*1360;n++){let l=r()*6.283,s=(.85+r()*4.69)*e,g=(1.91+r()**2*5.18)*Math.sqrt(e),p=n%4===1;c(v+u()*e*.98,d+u()*1.89*e,o,Math.cos(l)*s-1.31,Math.sin(l)*s,g,g*.208,(p?.079+.31*r():.012+.044*r()**1.6)*Math.sqrt(e),p?2:3)}for(let n=0;n<e*105;n++)c(v+u()*1.5*e,d+u()*2.3*e,o+.16,-.44+u()*.78,.49+u()*.76,.48+.72*r(),1.7+2.65*r(),(.71+r()*1.53)*e,4)}return ue([["position",t,3],["velocity",i,3],["life",a,4],["corner",h,2]],f)}var ro=`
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
  }`,io=`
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
  }`;function pe(r,t,i){let a=t("Krossá · 越岩水流",oo(),ao,no),h=t("Krossá · 飞溅与水雾",so(i),ro,io);for(let f of[a,h])f.transparent=!0,f.depthWrite=!1,f.forceSinglePass=!0;for(let f of r.children)f.material===a&&(f.renderOrder=2),f.material===h&&(f.renderOrder=3)}function co(r,t,i){let a=[],h=[],f=[1,2,3].map(o=>new at.IcosahedronGeometry(1,o).attributes.position);function c(o,e,n,l,s,g,p=0){let m=f[s>3?2:s>1.1?1:0],x=i()*6.283,b=i()*1.6-.8,w=Math.cos(b),y=Math.sin(b),D=.67+.39*i(),T=.46+.28*i(),V=M=>Math.sign(M)*Math.pow(Math.abs(M),T),C=Math.max(Math.exp(-((e+54)**2)/23),Math.exp(-((e+43)**2)/15));for(let M=0;M<m.count;M++){let k=V(m.getX(M)),z=V(m.getZ(M)),A=V(m.getY(M)),B=Math.sin(3.7*k+x-2.9*z+.61*A),P=.052*Math.sin(4*k+5*z+x+4*A),S=l-n>7,U=.99+.12*B+P-.22*Math.exp(-13*Math.abs(B))-(S?.014:.13)*A,F=s*k*U,L=g*z*U,_=F*w-L*y,q=F*y+L*w,j=.5+.5*Math.min(1,Math.max(-1,(S?A*1.33:A)+.116*k-.13*z+.94*P)),I=n+(l-n)*j,G=S?.17*Math.sin(I*1.12+.35*e+x)+.077*Math.sin(I*3.9+x):0;a.push(o+_+p*(j-.5)+G,I,-e+q-.57*G),h.push((.47+.62*j)*D,C,.5+.5*B)}}c(415.1,-53.8,24.2,31.33,5.13,3.75,.55),c(414.4,-43.6,12,23.13,2.21,2.49,.61),c(410.1,-48.2,4.4,26.92,2.56,1.71,4.56),c(407.6,-57.4,4.7,16.55,1.9,2.13,.29),c(409.2,-40.6,4.3,11.1,2.26,1.64,-.61);for(let o=0;o<131;o++){let e=-24-i()*61;if(Math.abs(e+53.5)<2.93||Math.abs(e+43.5)<1.89)continue;let n=8+i()*22.4,l=396;for(;l<421&&t.height(l,e)<n;)l+=.36;if(l>=421)continue;let s=.44+i()*1.61,g=(n-4)*(.21+.18*i()),p=l-g+.77*s,m=s*(.65+.37*i()),x=Math.max(1,Math.floor((n-3.2)/(3.7+s)));for(let b=0;b<x;b++){let w=(n-3.2)/x,y=(b+.5)/x,D=s*(1.44-.54*y+.17*Math.sin(b+n));c(p+y*g,e+.23*Math.sin(b+l),3.19+b*w-.62,3.2+(b+1)*w+.18*s,D,m*(1.18-.29*y),g/x)}}for(let o=0;o<48;o++){let e=-38-24*i(),n=403+i()*10,l=t.height(n,e),s=.38+i()*.9;c(n,e,l-2*s,l+.63*s,s,s*.74,.36)}for(let o=0;o<209;o++){let e=385+i()*25,n=-32-i()*38;if(Math.abs(e-401)<5&&Math.abs(n+48.5)<9||t.height(e,n)>12)continue;let l=t.height(e,n),s=.07+i()**3*1.17;c(e,n,l-.53*s,l+.74*s,s,.75*s)}for(let o of Ft)for(let e=1;e<o.length;e++){let[n,l,s]=o[e-1],[g,p,m]=o[e];for(let x=0;x<10;x++){let b=i(),w=n+(g-n)*b,y=l+(p-l)*b+(x%2?1:-1)*(.64+i()*.83)*(s+(m-s)*b),D=t.height(w,y),T=.16+i()**2*.78;c(w,y,D-.72*T,D+(.38+.46*i())*T,T,T*.84,.03)}}c(409.15,-43.35,5.17,15.38,2.28,1.92,-1.5),c(407.32,-43.95,4.82,14.84,1.59,1.26,.24),c(406.24,-41.8,4.33,12.5,1.48,1.51,1.12),c(406.01,-45.25,4.38,10.82,1.77,1.18,.65),c(406.72,-43.28,13.2,15.46,1.42,.58,.01),c(405.54,-42.06,6.72,10.18,1.35,1.48,.37),c(408.12,-56.32,16.32,24.43,1.05,.77,1.86),c(406.2,-56.47,10.45,18.24,1.4,1.23,.65);for(let o=0;o<114;o++){let e=i(),n=401+i()*3.94,l=-59+e*21;if(Math.abs(l+53)<2.4||Math.abs(l+43.5)<1.84)continue;let s=t.height(n,l),g=.25+i()**1.8*1.78;s>14||c(n,l,s-g,s+1.44*g,1.26*g,.9*g,.66*g)}let u=new at.BufferGeometry;u.setAttribute("position",new at.Float32BufferAttribute(a,3)),u.setAttribute("weathering",new at.Float32BufferAttribute(h,3)),u.computeVertexNormals();let v=new at.ShaderMaterial({uniforms:{...at.UniformsUtils.clone(at.UniformsLib.fog),scan:{value:t.cliffTexture},relief:{value:t.cliffNormal},grit:{value:t.gritTexture}},fog:!0,vertexShader:`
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
      }`}),d=new at.Mesh(u,v);d.name="Falls / broken basalt",r.add(d)}function me(r,t,i,a){co(r,t,a),pe(r,i,a)}var de=`
vec3 braided(vec3 source,vec2 p,vec4 crossSection,vec3 eye,float range,
             float bedDepth,vec2 horizon,vec3 normal,float time,vec2 bank) {
  float height=max(0.,cameraPosition.y-point.y);
  float longView=smoothstep(26.,125.,range);
  float aerial=smoothstep(3.,21.,height)*smoothstep(.014,.147,eye.y);
  float blend=max(aerial,longView*.93)*(1.-smoothstep(.0,.48,abs(crossSection.y)));
  if(blend<.001)return source;
  vec2 st=vec2(p.x,crossSection.z);
  float border=abs(crossSection.w);
  // s increases upstream. Turbulence and glacial fines are advected in -s.
  float s=st.x+time*1.03;
  vec4 bend=texture2D(tile,vec2(st.x*.0024,st.y*.0037));
  vec4 curl=texture2D(tile,vec2(s*.0042,st.y*.012)+.056*bend.ba);
  float q=st.y+8.*(bend.b-.5)+2.6*(curl.b-.5)+.57*(curl.a-.5);
  float shoal=1.-smoothstep(.03,1.11,bedDepth);
  q+=.83*shoal;
  vec4 plume=texture2D(tile,vec2(.00186*s,.009*q)+.081*curl.ba);
  vec4 sheet=texture2D(tile,vec2(.00827*s,.029*q)+.059*plume.ba);
  vec4 seam=texture2D(tile,vec2(.026*s,.13*q)+.049*sheet.ba);
  vec4 eddy=texture2D(tile,vec2(.044*(s+.36*time),q*.067)+.064*curl.ba);
  float grain=dot(vec4(plume.b,sheet.b,seam.b,eddy.a),vec4(.25,.26,.19,.30));
  float load=smoothstep(.13,.9,.31*grain+.21*curl.b+.27*bend.b+.21*sheet.b);
  float depth=bedDepth+.085*(seam.b-.5)+.14*(eddy.b-.5)+.105*(sheet.b-.5);
  float core=smoothstep(.13,2.9,depth);
  float shelf=1.-smoothstep(.03,.36,depth);
  // Suspended rock flour softens dark reflections. The centre is deeper
  // and cooler, shallow margins carry a warm tint from wet volcanic sand.
  vec3 sediment=mix(vec3(.039,.079,.072),vec3(.111,.162,.140),load);
  vec3 body=mix(sediment,vec3(.009,.038,.041)+.041*load*vec3(.48,.82,.93),core);
  body=mix(body,vec3(.041,.047,.041)*(.66+.81*grain),.75*shelf);
  float shoalShadow=1.-.30*smoothstep(.73,1.07,border);
  float cloud=texture2D(tile,p*.00054+vec2(-.00081,.00019)*time).b;
  float irradiance=.54+.57*cloud+.27*bend.a;
  body*=irradiance*shoalShadow*(.83+.31*grain);
  // The same horizon as the close water, with a broad lobe for wind
  // roughness. A slope-aware Fresnel term avoids a white band at altitude.
  float rough=.54+.23*sheet.b+.29*shoal;
  vec2 local=(eddy.rg-.5)*.092+(curl.rg-.5)*.044+(sheet.rg-.5)*.076;
  vec4 chops=texture2D(tile,mat2(.181,.037,-.034,.271)*vec2(s,q)+.07*eddy.ba);
  vec3 ripple=normalize(mix(vec3(0.,1.,0.),normal,.91)+vec3(local.x,0.,local.y)*rough
    +.092*vec3(chops.r-.5,0.,chops.g-.5));
  vec3 R=reflect(-eye,ripple);
  float cover=smoothstep(-.125,.119,R.y-horizon.x-.017);
  vec3 wall=mix(vec3(.019,.031,.032),vec3(.12,.154,.16),horizon.y);
  vec3 sky=vec3(.306,.359,.393)*(.51+.67*cloud+.21*bend.b);
  float fresnel=.018+.93*pow(1.-clamp(dot(eye,ripple),0.,1.),5.);
  float reflectivity=(.043+.59*fresnel)*(.92-.46*shelf)*(.94+.12*grain);
  float cliff=clamp(max(bank.x,bank.y)*.75+dot(bank,vec2(.19)),0.,1.);
  vec3 result=mix(body,mix(wall,sky,cover*(1.-.84*cliff)),reflectivity);
  result*=1.-.47*cliff;
  // Subpixel wavelets merge into glitter across exposed stretches. Dark
  // ripples persist under the cliffs where little of the sky is visible.
  float glint=smoothstep(.575,.814,.39*chops.b+.26*eddy.a+.35*chops.a);
  result+=vec3(.106,.121,.126)*glint*(.29+.71*cover)*(1.-.66*cliff);
  float slopePower=clamp((.81+sheet.b-.6*plume.b)*rough,0.,1.);
  float lee=smoothstep(.47,.83,.48*sheet.b+.35*seam.b+.17*curl.a);
  result+=vec3(.015,.017,.016)*lee*slopePower;
  // Breaking riffles over bar heads, and intermittent ribbons of white
  // water between the shoals. Break the rim instead of outlining the bank.
  vec4 rapids=texture2D(tile,vec2((s+time*.41)*.081,q*.155)+.044*seam.ba);
  float cap=smoothstep(.51,.78,.39*rapids.b+.31*eddy.a+.30*seam.b);
  float rapid=smoothstep(.31,.68,plume.b*.74+sheet.b*.26);
  float lip=1.-smoothstep(.008,.22,abs(depth-.148));
  float white=(.33*shoal+.44*lip)*cap*(.18+.75*rapid);
  float line=smoothstep(.55,.78,grain*.53+seam.b*.31+sheet.a*.16);
  white+=.063*line*rapid*(1.-shelf);
  white+=.22*smoothstep(.70,.91,eddy.b*.39+.34*chops.a+.27*rapids.b)*(.16+.8*shoal);
  result=mix(result,vec3(.47,.55,.55),white);
  // Retain skylight at the grazing horizon and fade together with the land.
  float distanceFog=1.-exp(-range*.00023);
  result=mix(result,vec3(.215,.271,.302),distanceFog*.76);
  return mix(source,result,blend);
}
`;var X=it(require("three")),lo=2*Math.PI,wt=(r,t,i)=>Math.min(i,Math.max(t,r));function ve(r){return()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296}function fo(){let t=ve(741021),i=new Float32Array(256*256),a=new Float32Array(256*256),h=new Uint8ClampedArray(256*256*4),f=u=>u*u*(3-2*u);for(let u=8;u<=128;u*=2){let v=Float32Array.from({length:u*u},()=>t()-.5);for(let d=0;d<i.length;d++){let o=d%256*u/256,e=(d>>8)*u/256,n=Math.floor(o),l=(n+1)%u,s=Math.floor(e)*u,g=(s+u)%v.length,p=f(o-n),m=f(e-Math.floor(e)),x=(v[s+n]*(1-p)+v[s+l]*p)*(1-m)+(v[g+n]*(1-p)+v[g+l]*p)*m;i[d]+=x*8/u,a[d]+=x*(u<32?.18:.56)}}for(let u=0;u<i.length;u++){let v=u&65280;h[4*u]=128+780*(i[v|u+1&255]-i[v|u-1&255]),h[4*u+1]=128+780*(i[u+256&65535]-i[u-256&65535]),h[4*u+2]=128+225*i[u],h[4*u+3]=128+208*a[u]}let c=new X.DataTexture(new Uint8Array(h.buffer),256,256);return c.wrapS=c.wrapT=X.RepeatWrapping,c.magFilter=X.LinearFilter,c.minFilter=X.LinearMipmapLinearFilter,c.generateMipmaps=!0,c.anisotropy=8,c.needsUpdate=!0,c}function ho(r,t){let h=new Uint8Array(2097152),f=8,c=new Float32Array(1024*512).fill(12),u=new Float32Array(1024*512);for(let o=0;o<1024;o++){let e=(o+.5)/f-64,n=r.water(e);for(let l=0;l<512;l++){let s=4*(o+l*1024);h[s+1]=wt(Math.round(64+121*(n-r.height(e,(l+.5)/f-60))),0,255)}}function v(o,e,n){let l=Math.max(0,Math.floor(o)-1),s=Math.min(1023,Math.ceil(o)+1),g=Math.max(0,Math.floor(e)-1),p=Math.min(511,Math.ceil(e)+1);for(let m=g;m<=p;m++)for(let x=l;x<=s;x++){let b=Math.sqrt((o-x)**2+(e-m)**2),w=x+m*1024;c[w]=Math.min(c[w],b),u[w]=Math.max(u[w],n*(1-.56*b))}}t.traverse(o=>{if(!o.isInstancedMesh||!o.name.startsWith("Basalt"))return;let e=o.instanceMatrix.array,n=o.geometry.attributes.position,l=o.geometry.index?.array,s=new Float32Array(n.count*3),g=l?l.length:n.count;for(let p=0;p<o.count;p++){let m=p*16,x=e[m+12],b=-e[m+14];if(x<-70||x>70||b<-60||b>5)continue;let w=Math.hypot(e[m],e[m+1],e[m+2]);if(w<.12)continue;let y=Math.hypot(e[m+4],e[m+5],e[m+6]),D=e[m+13]-r.water(x);if(D<-y*1.24||D>y*.85)continue;let T=(r.water(x+1)-r.water(x-1))*.5,V=Math.max(1,w*.15*f);for(let M=0;M<n.count;M++){let k=n.getX(M),z=n.getY(M),A=n.getZ(M),B=e[m]*k+e[m+4]*z+e[m+8]*A,P=e[m+1]*k+e[m+5]*z+e[m+9]*A,S=-e[m+2]*k-e[m+6]*z-e[m+10]*A,U=s[3*M]=(x+B+64)*f-.5,F=s[3*M+1]=(b+S+60)*f-.5,L=s[3*M+2]=D+P-T*B;if(L<=0)continue;let _=Math.max(0,Math.floor(U-V)),q=Math.min(1023,Math.ceil(U+V)),j=Math.max(0,Math.floor(F-V)),I=Math.min(511,Math.ceil(F+V));for(let G=j;G<=I;G++)for(let E=_;E<=q;E++){let Y=((E-U)**2+(G-F)**2)/(V*V),$=(E+G*1024)*4+2;h[$]=Math.min(255,Math.max(h[$],L*280*(1-Y)))}}let C=wt(w*.8,.14,1);for(let M=0;M<g;M+=3){let k,z;for(let A=0;A<3;A++){let B=M+A,P=M+(A+1)%3,S=3*(l?l[B]:B),U=3*(l?l[P]:P),F=s[S+2],L=s[U+2];if(F>0==L>0)continue;let _=F/(F-L),q=s[S]+_*(s[U]-s[S]),j=s[S+1]+_*(s[U+1]-s[S+1]);if(k===void 0){k=q,z=j;continue}let I=1+Math.floor(Math.hypot(q-k,j-z)*1.9);for(let G=0;G<=I;G++)v(k+(q-k)*G/I,z+(j-z)*G/I,C);break}}}});for(let o=1025;o<c.length-1024-1;o++)c[o]=Math.min(c[o],c[o-1]+1,c[o-1024]+1,c[o-1024-1]+1.414,c[o-1024+1]+1.414);for(let o=c.length-1024-2;o>1024;o--)c[o]=Math.min(c[o],c[o+1]+1,c[o+1024]+1,c[o+1024-1]+1.414,c[o+1024+1]+1.414);for(let o=1022;o>0;o--)for(let e=1;e<511;e++){let n=o+e*1024,l=.42*u[n+1]+.274*(u[n+1+1024]+u[n+1-1024]);u[n]=Math.max(u[n],l),h[4*n]=Math.round(255*(1-c[n]/12)),h[4*n+3]=Math.round(255*u[n])}let d=new X.DataTexture(h,1024,512);return d.magFilter=X.LinearFilter,d.minFilter=X.LinearMipmapLinearFilter,d.anisotropy=4,d.generateMipmaps=!0,d.needsUpdate=!0,d}function uo(r){let a=new Uint8Array(20480);for(let f=0;f<40;f++){let c=2*(f+.5)/40-1,u=5600*c*Math.abs(c),[v]=r.bank(u),d=r.water(u);for(let o=0;o<128;o++){let e=lo*((o+.5)/128-.5),n=Math.cos(e),l=Math.sin(e),s=0,g=3500;for(let m=44;m<3900;m*=1.32){let x=u+m*n,b=v+m*l;if(Math.abs(x)>5600||Math.abs(b)>5400)break;let w=(r.height(x,b)-d)/m;w>s&&(s=w,g=m)}let p=4*(o+f*128);a[p]=Math.round(255*s/Math.hypot(1,s)),a[p+1]=Math.min(255,Math.round(g*.072)),a[p+3]=255}}let h=new X.DataTexture(a,128,40);return h.wrapS=X.RepeatWrapping,h.magFilter=h.minFilter=X.LinearFilter,h.needsUpdate=!0,h}function po(r){let a=new Uint8Array(2101248),{x:h,y:f,z:c,stage:u,w:v}=r;for(let o=0,e=0;o<608;o++){let n=(o+.5)/4.5-74;for(;f[e+1]<n;)e++;let l=(n-f[e])/(f[e+1]-f[e]);for(let s=0,g=0;s<1728;s++){let p=(s+.5)/4.5+44;for(;h[g+1]<p;)g++;let m=(p-h[g])/(h[g+1]-h[g]),x=e*v+g,b=m+l<1?c[x]*(1-m-l)+c[x+1]*m+c[x+v]*l:c[x+v]*(1-m)+c[x+1]*(1-l)+c[x+v+1]*(m+l-1),w=u[g]*(1-m)+u[g+1]*m-b;a[2*(o*1728+s)]=wt(Math.round(w*160+41),0,255)}}for(let[o,e,n]of r.rocks.concat(r.riffles||[])){if(o<43||o>428||e<-74||e>61||r.height(o,e)+n<r.water(o))continue;let l=(o-44)*4.5,s=(e+74)*4.5,g=4.5*n+.2;for(let p=Math.max(0,Math.floor(s-g*1.6));p<608&&p<s+g*1.6;p++)for(let m=Math.max(0,Math.floor(l-g*2.14));m<1728&&m<l+g*1.56;m++){let x=1-Math.hypot((m+.5-l)/g+.27,(p+.5-s)/g+.14)*.61,b=2*(p*1728+m)+1;a[b]=Math.max(a[b],Math.min(255,Math.round(x*354)))}}let d=new X.DataTexture(a,1728,608,X.RGFormat);return d.magFilter=X.LinearFilter,d.minFilter=X.LinearMipmapLinearFilter,d.generateMipmaps=!0,d.needsUpdate=!0,d}function mo(r){let t=[],i=[],a=[],h=[];function c(v,d,o,e){let n=(r.height(v,d+e*6)-o)/6,l=(r.height(v,d+e*27)-o)/27,s=(r.height(v,d+e*94)-o)/94;return Math.min(1,Math.max(0,n*1.79,l*1.43,s))}for(let v=0;v<r.x.length;v++){let d=r.x[v],[o,e]=r.bank(d),n=r.water(d);for(let l=0;l<=128;l++){let s=o+e*(l/128-.5)*3.03,g=t.length/3,p=wt(n-r.height(d,s),-2.7,3.1);if(t.push(d,n,-s),i.push(p,0,(s-o)*72/(45+.44*e),(s-o)/e),h.push(c(d,s,n,-1),c(d,s,n,1)),v*l){let m=g-128-1;a.push(m-1,g-1,g,m-1,g,m)}}}se(r,t,i,a,h);for(let v of Ft){let d=1,o=Math.ceil((v.at(-1)[0]-v[0][0])/.33);for(let e=0;e<=o;e++){let n=v[0][0]+e/o*(v.at(-1)[0]-v[0][0]);for(;d<v.length-1&&n>v[d][0];)d++;let l=v[d-1],s=v[d],g=s[0]-l[0],p=x=>l[x]+(s[x]-l[x])*(n-l[0])/g,m=wt(.29+(s[3]-l[3])/g,0,.97);for(let x=0;x<=16;x++){let b=x/8-1,w=t.length/3,y=p(1)+b*p(2)*1.27,D=p(3)-.39*b**8+.046*m*Math.sin(n*4.7+y*2.81);t.push(n,D,-y),i.push(wt(D-r.height(n,y),0,.6),-m,0,0),e*x&&a.push(w-18,w-1,w,w-18,w,w-17)}}}let u=new X.BufferGeometry;for(u.setAttribute("position",new X.Float32BufferAttribute(t,3)),u.setAttribute("channel",new X.Float32BufferAttribute(i,4));h.length<t.length*2/3;)h.push(0,0);return u.setAttribute("bankSlope",new X.Float32BufferAttribute(h,2)),u.setIndex(a),u}var vo=`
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
`,go=`
    #include <logdepthbuf_fragment>
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`,xo=`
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
  ${de}
  ${re}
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
    float depth=max(0.,mix(field.x,(shore.g*255.-64.)/121.,nearby)+rise);
    vec2 bedCoord=(p-vec2(44.,-74.))*vec2(4.5/1728.,4.5/608.);
    vec2 useMap=1.-smoothstep(vec2(.43),vec2(.50),abs(bedCoord-.5));
    float detail=useMap.x*useMap.y*(1.-smoothstep(90.,210.,dist))*(1.-smoothstep(0.,.06,abs(field.y)));
    vec2 bank=texture2D(bed,bedCoord).rg;
    float sampleDepth=(bank.r*255.-41.)/160.;
    depth=mix(depth,max(0.,sampleDepth),detail*(1.-smoothstep(.94,1.33,sampleDepth)));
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
    vec2 a = (p + vec2(t*(.56+2.7*rush), t*(.051-outflow*1.23)))*vec2(.082,.171);
    vec2 b = (p + vec2(t*(.74+3.1*rush),-t*(.077+outflow*1.05)))*vec2(.268,.61);
    vec4 w1 = texture2D(tile, mat2(.993,.119,-.119,.993)*a + warp,-.24);
    vec4 w2 = texture2D(tile, mat2(.904,.428,-.428,.904)*b + w1.ba*.046+deflect*.21,-.55);
    vec4 w3 = texture2D(tile, (p+vec2(t*.86,.09*t))*vec2(.81,1.55) + w2.ba*.043+deflect*.44,-.91);
    vec4 cap = texture2D(tile,mat2(1.7,-.54,.82,3.04)*(p+vec2(.67*t,-.12*t)) + .081*w1.ba,-1.);
    vec2 slope = .21*(w1.rg-.502)+.23*(w2.rg-.502)+.175*(w3.rg-.502)+.11*(cap.rg-.502);
    slope *= mix(.77,1.18,basin.b);
    slope += .044*(w1.ba-.5)+.057*(w2.ba-.5);
    float rings=sin(29.*gap-4.25*t+4.1*w1.b+2.41*w2.a);
    slope+=normal2*(.079*rings+.104*normal2.x)*contact+.158*(cap.rg-.5)*lee;
    vec3 n = normalize(vec3(.69*slope.x-.012, 1., slope.y));
    vec3 reflected = reflect(-view,n);
    float fresnel = pow(1.-clamp(dot(mix(vec3(0.,1.,0.),n,.54),view),0.,1.),4.);

    // A rough overcast sky and the valley lip, resolved by position and angle.
    float u = atan(-reflected.z,reflected.x+1.0e-7)*.15915494+.5;
    float v = .5+.5*sign(p.x)*sqrt(abs(p.x)/5600.);
    vec2 horizon = texture2D(ridge,vec2(u,v)).rg;
    float inland=smoothstep(4.,34.,dist);
    float softness = mix(.214,.072,inland);
    float skyMask = smoothstep(-softness,softness,reflected.y-horizon.x-.04+.038*inland);
    vec3 mountain = mix(vec3(.016,.033,.035),vec3(.206,.243,.258),horizon.y);
    vec3 sky = mix(vec3(.334,.385,.424),vec3(.66,.692,.705),basin.a);
    vec3 env = mix(mountain,sky,skyMask);
    vec3 water = mix(vec3(.013,.052,.054),vec3(.045,.112,.110),basin.b);
    water*=mix(vec3(1.),vec3(.71,.62,.66),inland);
    // Shallow transmission through a refracted layer of wet black gravel.
    vec2 bedUV=point.xz*.299+(slope-view.xz*.71)*min(depth,.82)*.31;
    vec2 strata=texture2D(grit,bedUV*.31).rg;
    float gravel=texture2D(grit,bedUV+.096*strata).g;
    float fine=texture2D(grit,mat2(.9,1.51,-1.51,.9)*bedUV-.12*strata).g;
    float relief=.68*gravel+.32*fine;
    vec3 stones=mix(vec3(.012,.016,.019),vec3(.052,.048,.041),strata.r);
    stones*=clamp(.97+2.3*(relief-.42),.23,2.17);
    stones+=vec3(.003,.013,.013)*(.34+w2.b);
    float lightNet=1.-smoothstep(.008,.108,abs(.47*w2.a+.53*w1.b-.53));
    stones*=.76+.32*lightNet+.27*w3.b;
    float openWater=smoothstep(.014,.75,depth);
    water=mix(stones,water,openWater);
    float reflectivity=mix(.106+.26*fresnel,.15+.55*fresnel,inland);
    vec3 c = mix(water,env,reflectivity*(.31+.69*openWater));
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
    c += (.126+.17*fresnel)*(glint+.62*sparks)*vec3(.80,.95,1.);
    c += .125*pow(max(0.,dot(reflected,vec3(.56,.64,-.526))),96.);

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
    vec2 advect=(p+vec2(.72*t,.062*t)+deflect*.68+detail*.4*(surge.ba-.5))*vec2(.79,2.7);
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
    c=braided(c,p,field,view,dist,depth,horizon,n,t,banks);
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
`+go;function ge(r,t){let i={value:0},a={value:fo()};function h(c,u,v,d,o={}){let e=new X.ShaderMaterial({vertexShader:v,fragmentShader:d,side:X.DoubleSide,fog:!0,uniforms:{...X.UniformsUtils.clone(X.UniformsLib.fog),uTime:i,tile:a,...o}}),n=new X.Mesh(u,e);return n.name=c,r.add(n),e}let f={value:ho(t,r)};return h("Krossá · 冰河",mo(t),vo,xo,{ridge:{value:uo(t)},shoal:f,bed:{value:po(t)},grit:{value:t.sediment}}),me(r,t,h,ve(51034)),(c,u)=>{i.value=c}}var K=it(require("three")),xe=[{x:0,y:0,yaw:0,feet:[[-.139,-.095],[.174,.095]]},{x:-4,y:16.25,yaw:.1,feet:[[.018,-.117],[.106,.145]]}];function be(r,t){let a=[],h=[],f=[];for(let u=0;u<=32;++u)for(let v=0;v<=32;++v){let d=(v/32-.5)*1.7,o=(u/32-.5)*1.4;a.push(d,t(d,o)+.012,-o);let e=.38*Math.exp(-((d/.45)**2+(o/.31)**2));for(let[s,g]of r)e+=.58*Math.exp(-(((d-s)/.16)**2+((o-g)/.078)**2));if(h.push(0,0,0,Math.min(.84,e)),v===32||u===32)continue;let n=u*33+v,l=n+32+1;f.push(n,n+1,l,n+1,l+1,l)}let c=new K.BufferGeometry;return c.setIndex(f),c.setAttribute("position",new K.Float32BufferAttribute(a,3)),c.setAttribute("color",new K.Float32BufferAttribute(h,4)),new K.Mesh(c,new K.MeshBasicMaterial({transparent:!0,vertexColors:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}))}function we(r,t,i){let a=i["hiker.bin"],h=new DataView(a.buffer,a.byteOffset,a.byteLength),f=0,c=new K.MeshLambertMaterial({vertexColors:!0}),u=xe.map(({x:n,y:l,yaw:s,feet:g},p)=>{let m=new K.Group;m.name=p?"Trail · rest":"Trail · stride";let x=Math.cos(s),b=Math.sin(s),w=t.height(n,l),y=(P,S)=>t.height(n+P*x-S*b,l+P*b+S*x)-w,D=g.map(([P,S])=>y(P,S)-.011),T=h.getUint32(f,!0),V=h.getUint32(f+4,!0);f+=8;let C=new Float32Array(3*T),M=new Int8Array(3*T),k=new Float32Array(3*T),z=new Uint16Array(V),A=new K.Color;for(let P=0;P<T;++P,f+=12){let S=3*P;for(let F=0;F<3;++F)C[S+F]=h.getInt16(f+2*F,!0)/16384,M[S+F]=h.getInt8(f+6+F);let U=D[C[S+2]>0?0:1];C[S+1]+=U*(1-K.MathUtils.smoothstep(C[S+1],.17,.5)),A.setRGB(h.getUint8(f+9)/255,h.getUint8(f+10)/255,h.getUint8(f+11)/255).convertSRGBToLinear().toArray(k,S)}for(let P=0;P<V;++P,f+=2)z[P]=h.getUint16(f,!0);let B=new K.BufferGeometry;return B.setAttribute("position",new K.BufferAttribute(C,3)),B.setAttribute("normal",new K.BufferAttribute(M,3,!0)),B.setAttribute("color",new K.BufferAttribute(k,3)),B.setIndex(new K.BufferAttribute(z,1)),m.add(new K.Mesh(B,c),be(g,y)),m.position.set(n,w,-l),m.rotation.y=s,m.visible=!1,r.add(m),m}),v=new K.Group,d=-4,o=16.25,e=t.height(d,o);return v.add(u[0].children[0].clone(),be(xe[0].feet,(n,l)=>t.height(d+n,o+l)-e)),v.position.set(d,e,-o),v.visible=!1,r.add(v),u.push(v),n=>u.forEach((l,s)=>{l.visible=s===n})}var N=it(require("three")),Et=2*Math.PI;function Zt(r){let t=r|0;return()=>(t=Math.imul(1664525,t)+1013904223|0,(t>>>0)/4294967296)}function bo(r,t,i,a){let h=new N.BufferGeometry;return h.setAttribute("position",new N.Float32BufferAttribute(r,3)),t&&h.setAttribute("uv",new N.Float32BufferAttribute(t,2)),a&&h.setAttribute("color",new N.Float32BufferAttribute(a,3)),h.setIndex(i),h}var Xt=[[-13,-3,1.25],[-12,-3.68,.78],[4.3,-3.1,.45],[9.2,-1.64,.64],[16,-.69,.96],[18.1,-2.2,.51],[21,-.5,1.28],[-9,7,1.1],[-13,10,.62],[25,13,2.3],[-27,-19,3.42],[-26,-18,3],[-28,-21,2.86],[-12,-15,3.31],[-20,-38,3.67],[-23,-37,3.1],[-18,-36,3.35],[-14,-8,1.77],[12,34,1.76],[10,32,1.65],[7.35,30.35,1.31],[7,31,1.04],[-28,40,3.5],[-23,41,2.3],[36,17,2.26],[37,19,1.59],[48,34,3.06],[42,27,1.2],[64,-1,3.2],[51,-52,3.71],[54,-55,3.39],[19,-50,2.1],[-35,-15,2.54],[-36,-16,2.28],[-32,-36.8,4.04],[-30,-36,3.94],[-33,-36.5,3.45],[-31,-33,3.15],[-23,-26,3.21],[-23,-24,3.89],[-22,-22,4.28],[-18,-22,3.68],[409,-56,4],[409,-52,4.45],[408,-55,3.6],[407,-48,2.3],[408,-43,3.6],[403,-45,1.6],[402,-51,4],[401,-54,3.2],[400,-42,1.35]];function wo(r,t){let i=r<0?new N.OctahedronGeometry(1):new N.IcosahedronGeometry(1,r),a=i.attributes.position,h=[],f=Zt(t),c=.67+.19*f(),u=.31*(f()-.5),v=s=>Math.sign(s)*Math.pow(Math.abs(s),c);for(let s=0;s<a.count;s++){let g=v(a.getX(s)),p=v(a.getY(s)),m=v(a.getZ(s)),x=Math.abs(Math.sin(7*g-3*p+5*m+t)),b=r>=2?.035*Math.cos(18*g+9*p-15*m+t)-.093*Math.exp(-x*7):0,w=.96+.098*Math.sin(4*g+5*p-2*m+t)+.068*Math.cos(11*g-p+9*m+t)+b,y=Math.min(p,.78-.25*g-.19*m+b),D=Math.max(.19,Math.min(1,.52+y*.83))*(1+b*2.8);h.push(D,D,D),a.setXYZ(s,.79*g*w+u*y,.54*y*w+.22,.62*m*w+.07*g)}i.setAttribute("color",new N.Float32BufferAttribute(h,3)),i.computeVertexNormals();let d=i.attributes.normal,o=new N.Vector3,e=new N.Vector3,n=new Map,l=[];for(let s=0;s<a.count;s++){let g=[a.getX(s),a.getY(s),a.getZ(s)].map(p=>Math.round(p*1e4)).join("/");n.has(g)||n.set(g,new N.Vector3),l.push(n.get(g).add(e.fromBufferAttribute(d,s)))}for(let s of n.values())s.normalize();for(let s=0;s<a.count;s++)e.fromBufferAttribute(a,s),e.y=(e.y-.22)*1.4,o.fromBufferAttribute(d,s).lerp(l[s],.77).lerp(e.normalize(),r>=1?.13:.35).normalize(),d.setXYZ(s,o.x,o.y,o.z);return i}function yo(r){if(!r)return null;let t=new DataView(r.buffer,r.byteOffset,r.byteLength);if(t.getUint32(0)!==1263686449)throw Error("Unknown boulder scan format");let i=[],a=4;for(let h=0;h<4;h++){let f=t.getUint32(a,!0),c=t.getUint32(a+4,!0);if(a+=8,f>65535||c>65535||a+8*f+6*c>r.byteLength)throw Error("Truncated scan");let u=new Float32Array(f*3),v=new Float32Array(f*3);for(let e=0;e<f;e++,a+=8){let n=3*e;u[n]=t.getInt16(a,!0)/3e4,u[n+1]=t.getInt16(a+2,!0)/3e4,u[n+2]=t.getInt16(a+4,!0)/3e4;let l=t.getInt16(a+6,!0)/2e4,s=N.MathUtils.smoothstep(u[n+1],-.12,.265),g=l*(.49+.66*s);v[n]=v[n+1]=v[n+2]=g}let d=new Uint16Array(c*3);for(let e=0;e<d.length;e++,a+=2)d[e]=t.getUint16(a,!0);let o=new N.BufferGeometry;o.setIndex(new N.BufferAttribute(d,1)),o.setAttribute("position",new N.BufferAttribute(u,3)),o.setAttribute("color",new N.BufferAttribute(v,3)),o.computeVertexNormals(),o.computeBoundingSphere(),i.push(o)}return i}function Mo(r,t,i,a){if(!t||!a.length)return()=>{};let h=t.map((u,v)=>{let d=new N.InstancedMesh(u,i,a.length);return d.name="Basalt / Boulder 01 / LOD "+v,d.instanceMatrix.setUsage(N.DynamicDrawUsage),d.count=0,d.visible=!1,r.add(d),d}),f=[3.55,10.8,27.5];function c(u){let v=u?.4663/Math.tan(u.fov*Math.PI/360):1,d=!1;for(let o of a){let e=u?o.p.distanceTo(u.position)/(o.scale*v):8,n=0;for(;n<3&&e>f[n]*(o.level===n?1.14:1);)n++;n!==o.level&&(o.level=n,d=!0)}if(d){for(let o of h)o.count=0;for(let o of a){let e=h[o.level];e.setMatrixAt(e.count,o.matrix),e.setColorAt(e.count,o.tint),e.count++}for(let o of h)o.visible=o.count>0,o.visible&&(o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0,o.computeBoundingSphere())}}return c(null),c}function To(r){let t=r.cliffTexture,i=new N.MeshLambertMaterial({vertexColors:!0});return t&&(i.onBeforeCompile=a=>{a.uniforms.basaltScan={value:t},a.uniforms.basaltGrit={value:r.gritTexture||t},a.uniforms.basaltNormal={value:r.cliffNormal||t},a.uniforms.basaltBump={value:r.cliffNormal?1.4:0},a.vertexShader=`varying vec3 basaltCoord;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
basaltCoord = (instanceMatrix * vec4(position,1.0)).xyz;`),a.fragmentShader=`uniform sampler2D basaltScan, basaltGrit, basaltNormal;
       uniform float basaltBump;
       varying vec3 basaltCoord;
       `+a.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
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
         + vec3(.068,.073,.076)*glint*(.13+.87*wet);`)}),i}function ko(r,t){let i=Zt(41123),a=[],h=[],f=[];function c(M,k,z){let A=z>.39?3:1,B=A+1;for(let P=0;P<=A;P++)for(let S=0;S<=A;S++){let U=P/A,F=S/A,L=a.length/3,_=M+(U-.54)*z*2.4,q=k+(F-.53)*z*2.1;a.push(_,t.height(_,q)+Math.min(.031,z*.076),-q),h.push(U,F),P*S&&f.push(L-B-1,L-1,L,L-B-1,L,L-B)}}let u=To(t),v=new N.Matrix4,d=yo(t.scan),o=[],e=new N.Color,n=new N.Euler,l=new N.Vector3;function s(M,k,z){let A=d&&k>=8,B=A?null:new N.InstancedMesh(wo(k,z),u,M.length);B&&(B.name="Basalt / "+z);let P=0;for(let[S,U,F]of M){let L=t.height(S,U),_=L-t.water(S);if(_<-F*.93||S>405&&S<448&&U>-76&&U<-29||Math.hypot(S,U)>200&&_>27)continue;let q=.81+.31*i(),j=Math.min(1,Math.max(0,.7-_*1.1)),I=(.054+.091*i())*(1-.38*j),G=k<0?.61+.52*i():.85+.4*i();if(v.makeRotationFromEuler(n.set(.52*i()-.26,i()*Et,.58*i()-.29,"YXZ")),v.scale(l.set(F*(.89+i()*.35),F*G,F*(.8+i()*.27))),v.setPosition(S,L-(F>.46&&_>0?F*.09:0),-U),e.setRGB(I*q,I*.98,I*(.93+.14*j)),A||d&&S>7&&S<26&&U<4&&U>-7&&F>.27){let E=.5*F,Y=t.height(S+E,U)-t.height(S-E,U),$=t.height(S,U+E)-t.height(S,U-E),et=N.MathUtils.clamp($/F,-.42,.42),mt=N.MathUtils.clamp(Y/F,-.42,.42),Q=new N.Matrix4().makeRotationFromEuler(new N.Euler(et*.69,0,mt*.69));v.setPosition(0,0,0).premultiply(Q),v.scale(l.set(.94,1,.9));let xt=L-(_>0?.062*F:.014*F);v.setPosition(S,xt,-U),e.multiplyScalar(_<0?1.12:.98),o.push({matrix:v.clone(),tint:e.clone(),p:new N.Vector3(S,xt+.26*F,-U),scale:F})}else B.setMatrixAt(P,v),B.setColorAt(P++,e);F>.46&&_>-.6&&Math.abs(S)<450?t.rocks.push([S,U,.63*F]):F>.14&&S>45&&S<426&&_>-.7*F&&_<.28&&(t.riffles??(t.riffles=[])).push([S,U,.59*F]),F>.045&&_>-.02&&Math.abs(S)<140&&Math.abs(U)<127&&c(S,U,F)}B&&(B.count=P,r.add(B))}s(Xt.filter((M,k)=>k%2),8,33),s(Xt.filter((M,k)=>!(k%2)),8,77);let g=[[-18,-1],[0,0],[-4,16.25],[9,30]];function p(M,k,z){for(let A=1;A<g.length;A++){let[B,P]=g[A-1],[S,U]=g[A],F=S-B,L=U-P,_=Math.max(0,Math.min(1,((M-B)*F+(k-P)*L)/(F*F+L*L)));if(Math.hypot(M-B-F*_,k-P-L*_)<1+z)return!1}return!0}let m=[],x=[],b=[];for(let M=0;M<6100;M++){let k=M<2700?-11+i()*25:-36+i()*85,[z,A]=t.bank(k),B=z+A-1.6+i()*8.9,P=.023+Math.pow(i(),3)*.15;m.push([k,B,P])}for(let M=0;M<356;M++){let k=-144+310*i(),[z,A]=t.bank(k),B=z+(i()<.62?1:-1)*(A-4+12*i()),P=.11+Math.pow(i(),3)*.93;p(k,B,P)&&(P>.45?b:x).push([k,B,P])}for(let M=0;M<150;M++){let k=M<42?160:1020,z=(i()-.5)*k*2,A=(i()-.5)*k*2,[B,P]=t.bank(z);if(Math.abs(A-B)-P<11||Math.hypot(z,A)<34||z>370&&z<543&&A<5&&A>-190)continue;let S=(.0012+.003*i())*k;for(let U=0;U<5;U++){let F=z+(i()-.5)*S*5,L=A+(i()-.5)*S*2,_=S*(U?.22+.66*i():1);p(F,L,_)&&(Math.hypot(z,A)<85?b:x).push([F,L,_])}}s(b,3,138),s(x,1,933),s(m,0,225);let w=[],y=[];for(let[M,k,z]of Xt){if(M>100||t.height(M,k)<t.water(M)-.21)continue;let A=i()*Et;for(let B=0;B<31;B++){let P=A+(i()-.5)*(B<23?2.75:Et),S=z*(.54+.42*i())+i()*.48,U=Math.min(.405,z*(.047+.29*i()**3)),F=M+S*Math.cos(P),L=k+S*Math.sin(P);(p(F,L,U)||U<.18)&&(U>.123?w:y).push([F,L,U])}}for(let M=0;M<1070;M++){let k=-34+80*i(),[z,A]=t.bank(k),B=z+A+2.1+i()*9.3;i()>.2+t.cover(k,B)*.81&&y.push([k,B,.025+.133*i()**2])}s(w,2,71),s(y,0,268);let D=[],T=Zt(270197);for(let M=0;M<1880;M++){let k=(M%4===0?-1:1)*(77+T()*760),[z,A]=t.bank(k),B=z+(T()-.5)*A*2.17,P=t.height(k,B)-t.water(k);if(P<-.55||P>.95||Math.hypot(k-401,B+49)<37)continue;let S=.25+1.18*T()**3;for(let U=0;U<7;U++){let F=-T()*8.2*S,L=(T()-.5)*S*4.1,_=S*(U?.15+.48*T():1),q=t.height(k+F,B+L)-t.water(k+F);q>-.61*_&&q<1.24&&D.push([k+F,B+L,_])}}s(D,1,795);let V=new N.MeshBasicMaterial({transparent:!0,depthWrite:!1,color:395274,opacity:.72,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});V.onBeforeCompile=M=>{M.vertexShader=`varying vec2 footprint;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
footprint=uv*2.0-1.0;`),M.fragmentShader=`varying vec2 footprint;
`+M.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a *= 1.0-smoothstep(.21,1.0,dot(footprint,footprint));`)};let C=new N.Mesh(bo(a,h,f),V);return C.name="Basalt / contact shade",r.add(C),Mo(r,d,u,o)}function ye(r,t){let i={value:0},a=ko(r,t),h=oe(r,t,i);return(f,c)=>{i.value=f,a(c),h(c)}}var tt=it(require("three")),bt=Math.PI*2,lt=2.39996323,R=([r,t,i],a,h,f=0)=>[r+Math.cos(a)*h,t+Math.sin(a)*h,i+f],ct=(r,t,i)=>r.map((a,h)=>a+(t[h]-a)*i),Mt=[.072,.118,.035],Yt=[.056,.139,.068],Me=[.331,.238,.099],nt=[0,0,-.038];function zo(r,t){let i=[],a=[],h=[];function f([o,e,n],l,s){i.push(o,n,-e);let g=.11+.89*Math.min(1,Math.max(0,n)*3.9);return a.push(...l.map(p=>p*s*g)),i.length/3-1}function c(o,e,n,l=Mt){for(let s=0;s<2;s++){let g=s*1.571,p=f(R(o,g,-n),l,.61);f(R(o,g,n),l,.82),f(R(e,g,-n*.74),l,.84),f(R(e,g,n*.74),l,1.3),h.push(p,p+1,p+2,p+1,p+3,p+2)}}function u(o,e,n,l,s,g,p=1,m=.3){let x=R(o,e,n*.56,l*.6+n*m),b=f(o,g,p*.59);f(R(x,e+1.57,-s,-s*.31),g,p*.79),f(R(x,e+1.57,.1*s,.14*s),g,p*1.36),f(R(x,e+1.57,s,-s*.52),g,p*.56),f(R(o,e,n,l),g,p*1.05),h.push(b,b+1,b+2,b,b+2,b+3,b+1,b+2,b+4,b+2,b+3,b+4)}function v(o,e,n){let l=R(nt,o,e*.42,n*.8),s=R(nt,o,e,n);c(nt,l,.003),c(l,s,.002);let g=ct(Mt,Yt,t());for(let p=0;p<6;p++){let m=ct(l,s,p*.159);for(let x of[-1,1]){let b=1-p*.13,w=o+x*(1.1-.08*p),y=R(m,w,.075*b,.028*b),D=ct(m,y,.5),T=f(m,g,.77);f(R(D,w+1.57,-.01*b,.006),g,1.26),f(R(D,w+1.57,.01*b,-.001),g,.69),f(y,g,1.43),h.push(T,T+1,T+2,T+1,T+2,T+3)}}u(s,o,.041,.01,.011,g)}if(r==="rowan"){for(let o=0;o<5;o++)v(o*lt,.092+.137*t(),.15+.16*t());for(let o=0;o<6;o++)u(nt,1+o*lt,.12+.08*t(),.04+.085*t(),.009,Mt,.82,.17)}if(r==="lupine"){let o=R(nt,.82,.049,.333),e=R(o,.6,.054,.369);c(nt,o,.006),c(o,e,.004);for(let l=0;l<7;l++){let s=l*lt,g=ct(nt,o,.23+l*.127),p=R(g,s,.088+.075*t(),.1+.067*t());c(g,p,.0032,Yt);for(let m=0;m<7;m++){let x=m*bt/7+s;u(p,x,.065+.038*t(),.024+.034*Math.sin(x-s)+.012*t(),.014,Yt,.76+.51*t())}}let n=ct([.18,.117,.35],[.178,.194,.423],t());for(let l=0;l<47;l++){let s=l/47,g=l*lt,p=ct(o,e,.43+.57*s),m=1.07-.71*s*s,x=.77+.34*t(),b=ct(n,[.53,.5,.67],s*s),w=R(p,g,.012*m,-.004),y=f(p,b,.44);f(R(w,g+1.57,-.012*m,.006),b,x),f(R(w,g+1.57,.012*m,.006),b,x*.74),f(R(p,g,.014*m,.024*m),b,1.48*x),f(R(w,g,.013*m,.009),[.616,.59,.71],x),f(R(p,g,.022*m,-.007),b,.49),h.push(y,y+1,y+2,y+1,y+2,y+3,y+1,y+4,y+5,y+2,y+4,y+5,y+1,y+2,y+4)}}if(r==="daisy"){v(.68,.16,.22),v(4.02,.15,.27);for(let o=0;o<3;o++){let e=lt*o,n=R(nt,e,.055+.123*t(),.384+.201*t());c(nt,n,.0028);for(let p=0;p<3;p++)u(ct(nt,n,.34+p*.154),p*lt+e,.052,.047,.011,Mt);let l=f(R(n,e,0,.006),[.61,.344,.041],1),s=bt*t(),g=[.77,.755,.67];for(let p=0;p<9;p++){let m=s+p*bt/9,x=.008*Math.sin(m-e),b=R(n,m,.005,x*.26),w=R(n,m,.019+.006*t(),x+.003),y=f(b,g,.65);f(R(w,m+1.57,-.005),g,.78),f(R(w,m+1.57,.005,.002),g,1);let D=f(b,Me,1);f(R(n,m+bt/9,.005,.002*Math.sin(m+bt/9-e)),Me,1),h.push(y,y+1,y+2,l,D,D+1)}}}if(r==="oats"){let o=ct([.19,.135,.046],[.42,.322,.149],t());for(let e=0;e<3;e++){let n=lt*e,l=R(nt,n,.021+.06*t(),.234+.166*t()),s=R(l,n,.038+.086*t(),.134+.097*t()),g=R(s,n,.068,.131);c(nt,l,.003),c(l,s,.0026,o),c(s,g,.0023,o);for(let p=0;p<10;p++){let m=n+p*lt,x=ct(s,g,p*.105),b=R(x,m,.009+.023*t(),.034+.016*t()),w=f(x,o,.69);f(R(b,m+1.57,-.003,-.019),o,1.36),f(R(b,m+1.57,.002,-.012),o,1),f(b,o,1.23),h.push(w,w+1,w+2,w+1,w+2,w+3)}}for(let e=0;e<13;e++){let n=e*lt,l=t()<.25?o:Mt,s=R(nt,n,.029+.044*t(),.115+.126*t()),g=R(s,n,.039+.085*t(),.15-.23*t()),p=f(R(nt,n+1.57,-.009),l,.25);f(R(nt,n+1.57,.009),l,.39),f(R(s,n+1.57,-.006),l,1.34),f(R(s,n+1.57,.006),l,.82),f(g,l,1.07),h.push(p,p+1,p+2,p+1,p+2,p+3,p+2,p+3,p+4)}}let d=new tt.BufferGeometry;return d.setAttribute("position",new tt.Float32BufferAttribute(i,3)),d.setAttribute("color",new tt.Float32BufferAttribute(a,3)),d.setIndex(h),d}function Te(r,t){let i=1853169,a=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,h={lupine:[],daisy:[],oats:[],rowan:[]},f=t.rocks.filter(([n,l])=>n>-27&&n<34&&l>-4&&l<35);function c(n,l,s,g,p,m){let x=a()*bt;for(let b=0;b<g;b++){let w=x+b*lt+a()*.82,y=p*Math.sqrt(b/g),D=l+y*Math.cos(w),T=s+y*Math.sin(w),V=t.height(D,T);if(V-t.water(D)<.166||Math.hypot(D,T)<.68||Math.hypot(D+4,T-16.25)<.48||f.some(([M,k,z])=>(M-D)**2+(k-T)**2<z*z*1.29))continue;let C=m*(.68+.51*a())*(1-.18*y/p);T>4.5&&n!=="rowan"||h[n].push([D,V,-T,T>4.5?C*.68:C])}}for(let[n,l,s]of[[-10.68,18.64,1.13],[-9.93,19.46,.98],[-8.4,14.77,.94],[-3.2,19.2,.85],[.41,17.98,1.04],[1,18.33,.97],[4.1,14.4,.89],[-8.8,8.12,.89],[-13.8,9.7,.81],[4.81,4.42,.67],[9.4,6.5,.72],[12.3,27.6,.92],[7.3,29.04,.95],[5.28,26.32,.95],[-21.1,2.7,.8],[-12,2.31,.72]])c("lupine",n,l,3+Math.floor(3*a()),.46,s),c("rowan",n-.23,l+.24,4,.71,.96*s),c("oats",n+.26,l-.21,5,.64,s);for(let[n,l]of[[-12.4,17.39],[-11.6,15.3],[-8.9,18.9],[-6,15.4],[-.32,15.92],[1.25,17.35],[2.79,1.12],[4.4,2.02],[5.83,.48],[10.53,1.4],[-12,-.18],[-21,1.3]])c("daisy",n,l,4,.43,l<3?.54:1.03),c("rowan",n,l,5,.6,l<3?.54:1.03);for(let[n,l,s]of f)if(!(l<-.94))for(let g=0;g<3;g++){let p=.11+a()*3,m=1.35*s+.16,x=n+m*Math.cos(p),b=l+m*Math.sin(p);c(g?"rowan":"oats",x,b,5,.46,.52+.43*a())}for(let n=0;n<92;n++){let l=a()*28-16,s=n<39?13.7+a()*7.9:a()*26+4;n%4===0&&c("daisy",l,s,4,.65,.96),c("oats",l,s,5,.94,.84+.47*a()),n%2&&c("rowan",l,s,4,.74,1.12)}for(let n=0;n<68;n++){let l=n<32?a()*14-1:a()*37-21,s=.37+a()**1.48*5.16,g=.24+.41*a()+.066*s;c(n%3?"rowan":"oats",l,s,3,.31,g)}let u={value:0},v=new tt.MeshBasicMaterial({vertexColors:!0,side:tt.DoubleSide});v.customProgramCacheKey=()=>"krossaBotany",v.onBeforeCompile=n=>{n.uniforms.meadowTime=u,n.vertexShader=`uniform float meadowTime;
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
    `)};let d=new tt.Matrix4,o=new tt.Color,e=new tt.Group;e.name="Krossá / riparian flora";for(let[n,l]of Object.entries(h))for(let s=0;s<3;s++){let g=l.filter((m,x)=>x%3===s);if(!g.length)continue;let p=new tt.InstancedMesh(zo(n,a),v,g.length);p.name="Krossá / "+n,g.forEach(([m,x,b,w],y)=>{let D=bt*a(),T=w*(.88+.39*a()),V=T*Math.cos(D),C=T*Math.sin(D);d.set(V,0,C,m,0,w,0,x,-C,0,V,b,0,0,0,1),p.setMatrixAt(y,d);let M=.69+.52*a();o.setRGB(M*(.77+.52*a()),M,M*(.83+.28*a())),b<-4.5&&o.multiply(new tt.Color(.85,.6,.27)),p.setColorAt(y,o)}),e.add(p)}return r.add(e),(n,l)=>{u.value=n;let s=l.position;e.visible=Math.abs(s.x)<65&&Math.abs(s.z+13)<53&&s.y<38}}var J=it(require("three"));function ke(r,t){let i=44369,a=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,{sin:h,cos:f,min:c,max:u}=Math;function v(p){let m=[],x=[],b=[],w=6+p,y=Array.from({length:w},()=>.76+a()*.36);for(let T=0;T<2;T++)for(let V=0;V<w;V++){let C=V*2*Math.PI/w+.09*a()+.11*T,M=y[V]*(T?.69+a()*.22:1);m.push(M*f(C),T?.31+.12*h(C)+.12*a():-.22,-M*h(C));let k=T?.67+a()*.41:.18;x.push(k,k,k);let z=(V+1)%w;T&&b.push(V,z,V+w,z,z+w,V+w,V+w,z+w,w*2)}m.push(-.07,.54,.019),x.push(1.23,1.24,1.25);let D=new J.BufferGeometry;return D.setAttribute("position",new J.Float32BufferAttribute(m,3)),D.setAttribute("color",new J.Float32BufferAttribute(x,3)),D.setIndex(b),D.computeVertexNormals(),D}let d=[v(0),v(1),v(2)],o=new J.MeshPhongMaterial({vertexColors:!0,shininess:32,specular:2304560});o.onBeforeCompile=p=>{p.uniforms.gravel={value:t.gritTexture},p.vertexShader=`varying vec3 stonePoint;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
stonePoint=(instanceMatrix*vec4(position,1.)).xyz;`),p.fragmentShader=`varying vec3 stonePoint; uniform sampler2D gravel;
`+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=.57+1.13*smoothstep(.03,.29,texture2D(gravel,(stonePoint.xz+stonePoint.y*.51)*5.6).r);`)};let e=new J.MeshBasicMaterial({color:198667,transparent:!0,opacity:.63,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});e.onBeforeCompile=p=>{p.vertexShader=`varying vec2 pShadow;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pShadow=uv*2.-1.;`),p.fragmentShader=`varying vec2 pShadow;
`+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a*=1.-smoothstep(.10,.93,dot(pShadow,pShadow));`)};let n=new J.PlaneGeometry(3.63,3.36);n.rotateX(-Math.PI/2);let l=[],s=new J.Matrix4,g=new J.Color;for(let p=-32;p<40;p+=4){let m=[],x=[],[b,w]=t.bank(p+2);for(let T=0;T<22;T++)x.push([p+a()*4,b+w+a()*5,.084+a()*.45]);for(let T=0;T<6700;T++){let[V,C,M]=x[T%x.length],k=p+4*a(),z=b+w-1.8+7.2*a();if(T>3750){let I=a()*6.283,G=M*Math.sqrt(a());k=V+G*f(I),z=C+.64*G*h(I)}let A=t.height(k,z),B=A-t.water(k);if(B<-.065||B>.755||t.cover(k,z)>.23)continue;let P=.41+.26*h(1.8*k-7*z+.6*h(4*k))+.13*h(16*k+10*z)+.12*f(.5*k+3*z);if(T<3750&&a()>.56+P)continue;let S=(.0058+a()**3*.029)*(.77+.87*P),U=(a()-.5)*2.1+.28*h(.3*k+z),F=.47+.51*a(),L=.43+.74*a(),_=S*f(U),q=S*h(U),j=(.015+.093*a()**2.45)*(B<.12?.64:1);m.push({x:k,y:z,z:A,s:S,q:F,v:L,a0:_,a1:q,lum:j})}let y=new J.InstancedMesh(d[(p+32)/4%3],o,m.length),D=new J.InstancedMesh(n,e,m.length);m.forEach(({x:T,y:V,z:C,s:M,q:k,v:z,a0:A,a1:B,lum:P},S)=>{s.set(A,0,B*k,T,0,M*z,0,C-6e-4,-B,0,A*k,-V,0,0,0,1),y.setMatrixAt(S,s);let U=a();y.setColorAt(S,g.setRGB(P*(.79+.45*U),P*(.95+.06*U),P*(1.14-.24*U))),s.setPosition(T-M*.14,C+.0024,-V+M*.15),D.setMatrixAt(S,s)}),r.add(y,D),l.push({x:p+2,y:b+w+2,pebbles:y,contact:D})}i=109774;for(let p=-160;p<440;p+=32){let m=new Map,x=p>=288&&p<=384?1350:420;for(let b=0;b<x;b++){let w=p+a()*32,[y,D]=t.bank(w),T=y+(a()-.5)*2.39*D,V=t.height(w,T)-t.water(w);if(V<-.13||V>1.18||t.cover(w,T)>.28||w>405||Math.abs(w)<44&&T>-14)continue;let C=Math.floor(T/32);m.has(C)||m.set(C,[]);let M=m.get(C),k=1.3+a()*6.5,z=.045+.173*a()**2,[A]=t.bank(w+3),B=(A-y)/3+(a()-.5)*.44;for(let P=0;P<32;P++){let S=a()**1.8,U=S*k,F=w-U,L=T-B*U+(a()+a()-1)*(.53+S*.89),_=(.028+z*a()**2)*(1.24-.68*S),q=t.height(F,L),j=q-t.water(F);if(j<-.37*_||j>1.45||t.cover(F,L)>.31)continue;let I=Math.atan(B)+(a()-.5)*2.47,G=.54+.47*a(),E=.53+.88*a(),Y=_*f(I),$=_*h(I),et=.5*(t.height(F+_,L)-t.height(F-_,L)),mt=.5*(t.height(F,L+_)-t.height(F,L-_)),Q=(et*Y+mt*$)/_,xt=(et*$-mt*Y)*G/_;s.set(Y,0,$*G,F,Q,_*E,xt,q-.038*_,-$,0,Y*G,-L,0,0,0,1);let st=(.025+.134*a()**2)*(j<.085?.54:1),ht=a();F>45&&_>.087&&j<.09&&(t.riffles??(t.riffles=[])).push([F,L,.82*_]),M.push([s.clone(),g.setRGB(st*(.79+ht*.51),st,st*(1.17-.38*ht)).clone()])}}for(let[b,w]of m){if(!w.length)continue;let y=new J.InstancedMesh(d[Math.floor(a()*3)],o,w.length),D=new J.InstancedMesh(n,e,w.length);for(let T=0;T<w.length;T++){let[V,C]=w[T];y.setMatrixAt(T,V),y.setColorAt(T,C),V.elements[13]+=.006,D.setMatrixAt(T,V)}r.add(y,D),l.push({x:p+12,y:b*32+16,pebbles:y,contact:D,bar:!0})}}return(p,m)=>{let x=m.position;for(let b of l){let w=Math.hypot(b.x-x.x,b.y+x.z,x.y);b.pebbles.visible=w<(b.bar?95:31),b.contact.visible=w<(b.bar?66:16)}}}var H=it(require("three")),Do=`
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
}`;function ze(r,t,i){let a=new H.WebGLRenderTarget(1,1,{samples:Math.min(4,r.capabilities.maxSamples),depthTexture:new H.DepthTexture(1,1,H.UnsignedIntType),colorSpace:H.SRGBColorSpace,depthBuffer:!0}),h=new H.Scene,f=new H.OrthographicCamera(-1,1,1,-1,0,2),c={solar:{value:1},source:{value:a.texture},depth:{value:a.depthTexture},pixel:{value:new H.Vector2},focus:{value:0},invScale:{value:new H.Vector2},zNear:{value:1},zFar:{value:1e4}},u=new H.ShaderMaterial({depthTest:!1,depthWrite:!1,uniforms:c,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Do}),v=new H.Mesh(new H.PlaneGeometry(2,2),u);return v.frustumCulled=!1,h.add(v),(d,o,e=12)=>{if(c.solar.value=Math.sin((e-6)*Math.PI/12),c.focus.value=o,!d){r.render(t,i);return}let{width:n,height:l}=r.domElement;(n!==a.width||l!==a.height)&&a.setSize(n,l),c.pixel.value.set(1/n,1/l),c.invScale.value.set(1/i.projectionMatrix.elements[0],1/i.projectionMatrix.elements[5]),c.zNear.value=i.near,c.zFar.value=i.far,r.setRenderTarget(a),r.render(t,i),r.setRenderTarget(null),r.render(h,f)}}var Ae=[[0,"草甸启程"],[6,"溯河而上"],[22,"双瀑环绕"],[37,"雪峰入云"],[52,"俯瞰河洲"],[64,"重返水面"],[75,"贴水入谷"],[88,"轻返草坡"]],Se=[[0,-43,-30,.82,.9,5.3,57],[5,-34,-29,.8,.8,5.3,55],[9,-27,-22,1.26,3.4,4.1,56],[13,-21,-7,2.24,10.6,2.4,61],[17,-17,7,2.98,13.5,.4,63],[21,-14,16.7,2.29,4,1.8,59],[24,-9.6,18.7,2.09,-1.4,1.5,59],[27,1,17.9,3.38,-9.2,2.1,64],[31,44,10.5,7.6,-10,2.1,67],[35,141,-3,13.3,-8.8,1.4,67],[39,260,-8,13.2,-12.8,1.6,63],[43,335,-14,10.5,-24.2,5.1,64],[47,352,-30,11.5,-19.1,7.1,65],[51,362,-47,13.4,-2.5,6.6,70],[54,362,-59,17.7,11.4,2.1,71],[58,350,-70,33.4,19,-10,68],[62,325,-74,56,15,-14.3,69],[67,200,-57,96,6,-7.1,71],[73,-91,9,145,-3.6,-3.85,70],[78,-339,62,170,-3.7,-4.1,64],[81,-401,68,159,-3.3,-4.7,62],[85,-330,34,103,-4.4,-6.3,64],[89,-181,-6,45,-5.4,-5,65],[92,-91,-25,13.1,-1.6,-1.7,62],[94,-57,-29,3.9,-.2,2.5,60],[96,-43,-30,.82,.9,5.3,57]],vt=Se.at(-1)[0],Ao=21,ft=Se.slice(0,-1).map(([r,...t])=>[(vt+r-Ao)%vt,...t]).sort((r,t)=>r[0]-t[0]);ft.push([vt,...ft[0].slice(1)]);var Bt=ft.length-1;function So(r,t){let i=ft[r?r-1:Bt-1],a=ft[r],h=ft[r<Bt?r+1:1],f=a[0]-i[0]+(r?0:vt),c=h[0]-a[0]+(r<Bt?0:vt),u=(a[t]-i[t])/f,v=(h[t]-a[t])/c;return u*v<=0?0:3*(f+c)/((2*c+f)/u+(c+2*f)/v)}var De=ft.map((r,t)=>r.map((i,a)=>a?So(t,a):1));function Fe(r,t){let i=0;for(;i<Bt-1&&r>=ft[i+1][0];)i++;let a=ft[i],h=ft[i+1],f=h[0]-a[0],c=Math.max(0,Math.min(1,(r-a[0])/f)),u=c*c*(3-2*c);function v(e){return a[e]+u*(h[e]-a[e])+f*c*(1-c)*((1-c)*De[i][e]-c*De[i+1][e])}let d=Math.PI/180,o=Math.max(.89,Math.min(1.95,t));return{x:v(1),y:v(2),z:v(3),yaw:v(4)*d,pitch:v(5)*d,fov:2*Math.atan(Math.tan(v(6)*.5*d)/o)/d}}async function Be(r,t,i,a){let h=await fetch(t.url,{signal:i});if(!h.ok||!h.body)throw Error(r+" HTTP "+h.status);let f=h.body.pipeThrough(new TransformStream({transform(d,o){a(d.length),o.enqueue(d)}}));r.endsWith(".bin")&&(f=f.pipeThrough(new DecompressionStream("gzip")));let c=new Uint8Array(await new Response(f).arrayBuffer());if(c.length!==t.raw)throw Error("Incomplete asset "+r);if(r==="ground.bin"){let d=new Uint8Array(c.length),o=c.length/4;for(let e=0;e<d.length;e++)d[e]=c[e%4*o+(e>>>2)]+(e<4?0:d[e-4]);return d}if(!r.endsWith(".webp"))return c;let u=new Image,v=URL.createObjectURL(new Blob([c],{type:"image/webp"}));try{return u.src=v,await u.decode(),u}finally{URL.revokeObjectURL(v)}}var Ut=[[-12.94,18.22,1.01,.032,-.113,.683,"草叶近景"],[13.08,-1.17,.826,-.1,-.132,.682,"黑石水线"],[-26.82,-25.92,.82,.055,-.082,.702,"冰河浅滩"],[-10.8,-10.9,5.05,1.328,-.039,.337,"风过草坡"],[352,-30,7.3,-.333,.124,.634,"双瀑潭"],[104,-18,74,-.103,.079,.454,"云中雪峰"]];function Ue(r){let{abs:t}=Math,i=new Map;for(let[h,f,c]of r.rocks)for(let u=Math.floor((h-c-.22)/5);u<=Math.floor((h+c+.22)/5);u++)for(let v=Math.floor((f-c-.22)/5);v<=Math.floor((f+c+.22)/5);v++){let d=u*1e4+v;i.has(d)||i.set(d,[]),i.get(d).push([h,f,(c+.21)**2])}function a(h,f,c){if(t(h)>4700||t(f)>4400)return null;let u=r.height(h,f);if(c!==void 0&&t(u-c)>.24||r.water(h)-u>.42)return null;let v=i.get(Math.floor(h/5)*1e4+Math.floor(f/5));if(v){for(let[d,o,e]of v)if((d-h)**2+(o-f)**2<e)return null}return u}return a}var _t={"ground.bin":{raw:19899068,size:11713983},"scan.bin":{raw:270900,size:239336},"hiker.bin":{raw:392032,size:288651},"moss.webp":{raw:266196,size:266196},"cliff.webp":{raw:548262,size:548262},"grit.webp":{raw:297494,size:297494},"mossNormal.webp":{raw:604164,size:604164},"cliffNormal.webp":{raw:551250,size:551250},"gritNormal.webp":{raw:540760,size:540760},"sky.webp":{raw:21996,size:21996},"cameras.json":{raw:249,size:249}};var{cos:Pt,sin:Tt,atan2:_e,hypot:Ct,abs:Pe}=Math,{clamp:gt,damp:Bo}=Z.MathUtils,Kt=["隔水黑岸","草甸望谷","分汊河洲","贴水双瀑","坡上回眸",...Ut.map(r=>r[6])];async function Uo(r,t,i){let a={},h=new AbortController,f=Object.values(_t).reduce((j,I)=>j+I.size,0),c=0,u,v=-1;function d(j){c+=j,clearTimeout(u),u=setTimeout(()=>h.abort(),48e3);let I=Math.floor(c*100/f);I!==v&&(v=I,i("正在载入冰岛河谷　"+I+"%"))}try{d(0),await Promise.all(Object.keys(_t).map(async j=>{a[j]=await Be(j,{url:t[j],..._t[j]},h.signal,d)}))}finally{clearTimeout(u),h.abort()}i("正在铺设河床、岩壁与草甸");let o={};for(let j of["sky","moss","cliff","grit","mossNormal","cliffNormal","gritNormal"]){let I=o[j]=new Z.Texture(a[j+".webp"]);I.wrapS=Z.RepeatWrapping,I.wrapT=j==="sky"?Z.ClampToEdgeWrapping:Z.RepeatWrapping,I.colorSpace=j.endsWith("Normal")?Z.NoColorSpace:Z.SRGBColorSpace,I.anisotropy=j==="sky"?1:4,I.needsUpdate=!0}let e=JSON.parse(new TextDecoder().decode(a["cameras.json"])),n=ce(a["ground.bin"]);Object.assign(n,{scan:a["scan.bin"],cliffTexture:o.cliff,gritTexture:o.grit,cliffNormal:o.cliffNormal,gritNormal:o.gritNormal});let l=new Z.Scene,s=new Z.PerspectiveCamera(50,1,.12,14600);l.background=new Z.Color(13359840),l.fog=new Z.FogExp2(11779782,179e-6);let g=new Z.DirectionalLight(16773589,1.7);g.position.set(.76,.79,-.65),l.add(g,new Z.HemisphereLight(15398143,9668217,1.8));let p=[];for(let j of[ye,Te,ke,le,ge])await new Promise(I=>setTimeout(I,0)),p.push(j(l,n,o));let m=ze(r,l,s),x=we(l,n,a),b=Ue(n);for(let j of Object.keys(a))delete a[j];x(-1);let w=0,y=0,D=0,T=0,V=0,C=!1,M=!1,k=0,z=-1,A="",B=56,P=new Z.Vector2;function S(j){return j<5?2*Math.atan(18/e[j][2]/gt(s.aspect,1.04,2.37))*180/Math.PI:(s.aspect<1?73:59)*Ut[j-5][5]}function U(j){if(Kt[j]){if(C=!0,M=!1,z=j,A=Kt[j],k=0,j<5){let[I,G]=e[j];[w,y,D]=I,T=_e(G[1]-y,G[0]-w),V=_e(G[2]-D,Ct(G[0]-w,G[1]-y)),x(j)}else{let[I,G,E,Y,$]=Ut[j-5];w=I,y=G,D=Math.max(n.height(w,y),n.water(w))+E,T=Y,V=$,x(j===8?2:-1)}B=S(j)}}function F(){C=M=!1,z=-1,k=0,x(-1)}function L(){C||(C=!0,B=s.fov)}function _(){if(L(),M)return M=!1,!0;for(let j of[0,.65,1.5,3,6,12,24,46,80,120,160,230,320])for(let I=0;I<(j?24:1);I++){let G=w+Pt(I*Math.PI/12)*j,E=y+Tt(I*Math.PI/12)*j,Y=b(G,E);if(Y!=null)return w=G,y=E,D=Y+1.63,k=0,M=!0,z=-1,x(-1),B=s.aspect<1?73:59,V=gt(V,-.22,.22),!0}return!1}function q(j,I,G){let{keys:E,dx:Y,dy:$,dt:et,pulse:mt}=G,Q=st=>+E.has(st);r.getDrawingBufferSize(P),s.aspect=P.x/P.y;let xt=0;if(C){T+=Y+et*(Q("ArrowLeft")-Q("ArrowRight")),V=gt(V+$+.88*et*(Q("ArrowUp")-Q("ArrowDown")),-1.52,1.52);let st=Q("KeyW")-Q("KeyS")+mt,ht=Q("KeyD")-Q("KeyA"),kt=Q("KeyE")-Q("KeyQ"),zt=Ct(st,ht,kt),jt=Q("ShiftLeft")||Q("ShiftRight");if(zt>.001){z>=0&&(x(-1),z=-1);let Dt=M?2.25:gt(4+.38*(D-n.height(w,y)),4,76);Dt*=et*(jt?3:1)/Math.max(1,zt);let Ht=st*(M?1:Pt(V)),Vt=Dt*(Ht*Pt(T)+ht*Tt(T)),Lt=Dt*(Ht*Tt(T)-ht*Pt(T));if(M){let qt=Math.max(1,Math.ceil(Ct(Vt,Lt)/.12)),$t=Vt/qt,Jt=Lt/qt,Ce=w,je=y;for(let Qt=0;Qt<qt;Qt++){let Ve=n.height(w,y);for(let[It,Gt]of[[$t,Jt],[$t,0],[0,Jt]])if(!(Pe(It)+Pe(Gt)<1e-7||b(w+It,y+Gt,Ve)==null)){w+=It,y+=Gt;break}}k+=Ct(w-Ce,y-je)*4.4,xt=.018*Tt(k)}else w=gt(w+Vt,-4700,4700),y=gt(y+Lt,-4400,4400),D=gt(D+Dt*(kt+Tt(V)*st),Math.max(n.height(w,y)+1.16,n.water(w)+.62),1880)}M&&(D=Bo(D,n.height(w,y)+1.63,14,et)),z<0&&(A=M?"河谷徒步":"河谷飞行"),s.fov=z>=0?S(z):B}else{let st=(I+vt)%vt,ht=Fe(st,s.aspect);({x:w,y,z:D,yaw:T,pitch:V}=ht),s.fov=ht.fov,A=Ae.reduce((kt,[zt,jt])=>st>=zt?jt:kt,"")}s.position.set(w,D+xt,-y),s.rotation.set(V,T-Math.PI/2,0,"YXZ"),s.near=gt((D-n.height(w,y))*.012,.105,1.7),s.updateProjectionMatrix();for(let st of p)st(j,s);return m(!0,z===5?2.35:z===6?2.64:0,G.hour),"克罗萨　·　"+A}return{draw:q,resume:F,take:L,look:U,names:Kt,walkMode:_,get walking(){return M},get manual(){return C}}}

return module.exports.krossa;}