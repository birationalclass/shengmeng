export default function prefab(T){const module={exports:{}},require=()=>T;
var Ge=Object.create;var Ft=Object.defineProperty;var Ie=Object.getOwnPropertyDescriptor;var Re=Object.getOwnPropertyNames;var Ne=Object.getPrototypeOf,Oe=Object.prototype.hasOwnProperty;var We=(a,e)=>{for(var i in e)Ft(a,i,{get:e[i],enumerable:!0})},oe=(a,e,i,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let h of Re(e))!Oe.call(a,h)&&h!==i&&Ft(a,h,{get:()=>e[h],enumerable:!(o=Ie(e,h))||o.enumerable});return a};var it=(a,e,i)=>(i=a!=null?Ge(Ne(a)):{},oe(e||!a||!a.__esModule?Ft(i,"default",{value:a,enumerable:!0}):i,a)),Ee=a=>oe(Ft({},"__esModule",{value:!0}),a);var Co={};We(Co,{krossa:()=>Po});module.exports=Ee(Co);var Y=it(require("three"));var E=it(require("three"));var W=it(require("three")),ae=102.4,mt=512;function Ot(a){let e=a|0;return()=>((e=Math.imul(1664525,e)+1013904223|0)>>>0)/4294967296}var Tt=W.MathUtils.smoothstep;function Xe(){let a=Ot(14087),e=Float32Array.from({length:65536},a);function i(c,m){let d=Math.floor(c),g=Math.floor(m),r=d&255,t=g&255,n=d+1&255,l=g+1&255,s=(c-d)**2*(3-2*(c-d)),u=(m-g)**2*(3-2*(m-g));return(1-u)*((1-s)*e[256*t+r]+s*e[256*t+n])+u*((1-s)*e[256*l+r]+s*e[256*l+n])}let o=new Uint8Array(mt*mt*4),h=c=>Math.round(255*Math.min(1,Math.max(0,c)));for(let c=0;c<mt;c++)for(let m=0;m<mt;m++){let d=(m+.5)*ae/mt-51.2,g=(c+.5)*ae/mt-51.2,r=d+.24*g,t=g-.11*d,n=i(r*.062+7,t*.086),l=i(r*.22,t*.44+2),s=i(r*1.05,t*.72),u=t+1.74*l+.52*s+1.85*n,p=i(r*.081+13,(t+.95*n+.57*l+.13*s)*.83),b=i(r*.42+4,u*1.61+35),v=i(r*.099+54,t*.22+72),x=Tt(.27*n+.19*v+.43*p+.11*s,.235,.723),w=.1*n+.14*l+.35*p+.11*s+.13*b+.17*i(d*2.29,g*2.37),T=Tt(w,.246,.692),k=Tt(.37*i(r*.055,t*.063+3)+.15*v+.41*p+.07*b,.24,.77),y=4*(m+mt*c);o[y]=h(T),o[y+1]=h(.06+.87*x+.13*(b-.5)),o[y+2]=h(k),o[y+3]=h(.56*l+.3*s+.14*b)}let f=new W.DataTexture(o,mt,mt);return f.wrapS=f.wrapT=W.RepeatWrapping,f.magFilter=W.LinearFilter,f.minFilter=W.LinearMipmapLinearFilter,f.generateMipmaps=!0,f.needsUpdate=!0,f}var Wt=`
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
`;function Ze(a,e,i,o){let h=Ot(i),f=[],c=[],m=[],d=[];for(let r=0;r<e;r++){let t=r*2.399963+h()*.95,n=Math.cos(t),l=Math.sin(t),s=Math.sqrt(h()),u=.14+.185*h()+.084*(1-s),p=h()<.071,b=p?.345+h()*.109:u,v=p?.04+h()*.24:.11+.33*h()+.48*s*s,x=p?.025:.032+.33*s*s+.22*h(),w=(h()-.5)*2.9,T=(h()-.5)*1.14,k=(p?81e-5:.0022+.0021*h())*o,y=p?.99:h(),V=.68+.57*h(),U=n*s*.068*o,D=l*s*.068*o,M=f.length/3;for(let z=0;z<=a;z++){let A=z/a,S=b*v*A*(.16+.84*A),C=t+T*A*A,B=U+Math.cos(C)*S,_=D+Math.sin(C)*S,F=b*(A-x*A*A*A*A)-.019*(1-A),L=C+w*A,P=k*(.91+.28*Math.sin(3.8*A))*(1-.56*A);p&&(P=k*(.76+1.95*Tt(A,.72,.83)));for(let I of z===a?[0]:[-1,1])f.push(B,F,_),c.push(A,y,V,r*.582),m.push(-Math.sin(L),Math.cos(L),I*P,I);if(z===a)break;let G=M+2*z;d.push(G,G+1,G+2),z<a-1&&d.push(G+1,G+3,G+2)}}let g=new W.BufferGeometry;return g.setAttribute("position",new W.Float32BufferAttribute(f,3)),g.setAttribute("leaf",new W.Float32BufferAttribute(c,4)),g.setAttribute("edge",new W.Float32BufferAttribute(m,4)),g.setIndex(d),g}var Ye=`
  attribute vec4 origin, traits;
  attribute vec4 leaf, edge;
  uniform vec2 fade;
  uniform sampler2D shadeField, clouds;
  uniform float px;
  varying vec3 dye;
  varying vec2 fold;
  #include <fog_pars_vertex>
  ${Wt}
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
`,Ke=`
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
`;function He(a,e,i,o,h,f){let[c,m,d,g,r,t,n]=h,l=Ze(d,g,7021+251*f,n),s=new W.ShaderMaterial({side:W.DoubleSide,fog:!0,vertexShader:Ye,fragmentShader:Ke,uniforms:{...W.UniformsUtils.clone(W.UniformsLib.fog),stand:{value:e.stand},windClock:i,px:o,clouds:e.grassCloud,shadeField:e.grassShade,fade:{value:new W.Vector2(r,t)}}}),u=new Map,p=[],b=Math.floor(c*c*m),v=new W.Group;v.name="Meadow / "+t+" m",a.add(v);function x(y,V){let U=Ot(Math.imul(y,73856093)^Math.imul(V,19349663)^Math.imul(1371+f,5711)),D=p.pop(),M=D?D.geometry:new W.InstancedBufferGeometry,z=Math.round(Math.sqrt(b)),A=Math.ceil(b/z);if(!D){for(let P in l.attributes)M.setAttribute(P,l.attributes[P]);M.setIndex(l.index);for(let P of["origin","traits"])M.setAttribute(P,new W.InstancedBufferAttribute(new Float32Array(A*z*4),4).setUsage(W.DynamicDrawUsage));M.boundingSphere=new W.Sphere}let S=M.attributes.origin,C=M.attributes.traits,B=0,_=1/0,F=-1/0;for(let P=0;P<A*z;P++){let G=(y+(P%z+U())/z)*c,I=(V+((P/z|0)+U())/A)*c,Z=e.cover(G,I);if(Z<.04||U()>1.16*Z)continue;let j=e.height(G,I),q=(e.height(G+.13,I)-j)/.13,O=(e.height(G,I-.13)-j)/.13;if(q*q+O*O>.86)continue;let K=U()*6.283185,$=Math.sqrt(((G+4)*.6)**2+(I-16.25)**2),ot=.82+.18*Tt($,.1,.62),ct=(.78+.46*U())*(.56+.49*Z)*ot*(f===4?.63:1);S.setXYZW(B,G,j,-I,ct),C.setXYZW(B++,Math.cos(K),Math.sin(K),q,O),_=Math.min(j,_),F=Math.max(j,F)}let L=D||new W.Mesh(M,s);return B?(M.instanceCount=B,S.needsUpdate=C.needsUpdate=!0,M.boundingSphere.center.set((y+.5)*c,(_+F)*.5,-(V+.5)*c),M.boundingSphere.radius=Math.hypot(c*.71,(F-_)*.5)+1.03,v.add(L),L):(p.push(L),null)}let w,T,k=Math.ceil(t/c+.52);return y=>{let V=y.position.x,U=-y.position.z;if(v.visible=y.position.y-e.height(V,U)<t+2,!v.visible)return;let D=Math.floor(V/c),M=Math.floor(U/c);if(!(w===D&&T===M)){w=D,T=M;for(let[z,A]of u){let S=Math.round(z/1e5),C=z-S*1e5;Math.hypot(S-D,C-M)<=t/c+1.42||(A&&(v.remove(A),p.push(A)),u.delete(z))}for(let z=-k;z<=k;z++)for(let A=-k;A<=k;A++){if(Math.hypot(z,A)>t/c+1.42)continue;let S=D+z,C=M+A,B=S*1e5+C;u.has(B)||u.set(B,x(S,C))}}}}function ne(a,e,i){e.stand=Xe(),e.grassShade={value:null},e.grassCloud={value:null};let o={value:6e-4},f=[[2,23,8,21,4.6,6.45,1.14],[4,17,6,19,10.8,15.8,1.38],[7,10.6,5,17,23,34,1.98],[14,3.7,3,17,39,65,2.61],[4,27,5,17,6,10.1,1.73]].map((c,m)=>He(a,e,i,o,c,m));return c=>{o.value=2/(Math.max(700,innerHeight)*c.projectionMatrix.elements[5]);for(let m of f)m(c)}}var Et=`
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
`;function rt(a,e,i){let o=Math.max(0,Math.min(1,(i-a)/(e-a)));return o*o*(3-2*o)}function se(a,e){let i=rt(-49,-32,e),o=398.4-11.1*i+1.18*Math.sin(e*.51+1),h=Math.hypot((a-o)/(3.48+1.46*i+.57*Math.sin(e*.97)),Math.max(0,-48-e,e+32)*.25),f=Math.hypot((a-399.76-.26*(e+53))/7.35,(e+53)/6.8),c=Math.hypot((a-402.15)/5.9,(e+44.1)/4.73),m=.069*Math.sin(1.19*a+.89*e)+.067*Math.cos(.6*a-1.66*e)+.046*Math.cos(2.34*a+3.19*e),d=Math.min(f,c,h)+m;return{head:.61*rt(-34,-46,e)*(1-rt(1,1.65,d)),r:d}}function re(a){let{x:e,y:i,w:o,h,z:f,bio:c}=a;for(let m=0;m<h;m++){let d=i[m];if(!(d<-64||d>-30))for(let g=0;g<o;g++){let r=e[g];if(r<378||r>411)continue;let t=g+m*o,{head:n,r:l}=se(r,d);if(l>=1.46||f[t]>9)continue;let s=a.water(r)+n,u=s+Math.min(.57,(l-.935)*2.84)+.094*Math.sin(3.1*r-1.93*d),p=(1-rt(1,1.46,l))*(1-rt(6.91,9,f[t]))*rt(-30,-36,d),b=u<f[t]?u:Math.min(u,f[t]+.32*rt(-36,-42,d));f[t]+=(b-f[t])*p,c[4*t]*=rt(.25,.94,f[t]-s),c[4*t+2]=Math.max(c[4*t+2],255*(1-rt(.02,.58,f[t]-s)))}}}function ie(a,e,i,o,h){for(let m=0;m<=110;m++)for(let d=0;d<=126;d++){let g=379+d*.25,r=-63+m*.288,t=e.length/3,{head:n,r:l}=se(g,r),[s,u]=a.bank(g),p=(1-rt(.83,1.28,l))*rt(-33,-42,r),b=a.water(g)+n-.079*rt(.16,.004,n);e.push(g,b,-r),i.push(Math.min(3.1,b-a.height(g,r)),p,(r-s)*72/(45+.44*u),(r-s)/u),h.push(0,.21),d*m&&o.push(t-126-2,t-1,t,t-126-2,t,t-126-1)}}var ce=`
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
`;function $e(a){let e=[],i=[];for(let o=0;o<a.length-1;o++){let h=a[o]>316&&a[o]<387?.24:a[o]>270?.48:.69,f=a[o]>-150&&a[o]<410?Math.ceil((a[o+1]-a[o])/h):1;for(let c=0;c<f;c++)e.push(o),i.push(c/f)}return e.push(a.length-2),i.push(1),o=>Float32Array.from(e,(h,f)=>o[h]+i[f]*(o[h+1]-o[h]))}function Bt(a,e){let i=Math.imul(a,702395091)^Math.imul(e,1052743021);return i=Math.imul(i^i>>>15,1597334677),(i^i>>>13)/2147483648}function Xt(a){return a*a*(3-2*a)}function at(a){return Xt(Math.max(0,Math.min(1,a)))}function pt(a,e){let i=Math.floor(a),o=Math.floor(e),h=Xt(a-i),f=Xt(e-o);return(1-f)*((1-h)*Bt(i,o)+h*Bt(i+1,o))+f*((1-h)*Bt(i,o+1)+h*Bt(i+1,o+1))}function le(a,e,i,o,h,f,c){let m=$e(a),d=m(a),g=e,r=m(i),t=m(o),n=m(h),l=d.length,s=g.length,u=new Float32Array(l*s),p=new Uint8Array(4*l*s);for(let b=0,v=0;b<l;b++){let x=d[b];for(;v<a.length-2&&a[v+1]<=x;)v++;let w=(x-a[v])/(a[v+1]-a[v]),T=1-w;for(let k=0;k<s;k++){let y=b+l*k,V=v+k*a.length,U=g[k];u[y]=f[V]*T+f[V+1]*w;for(let G=0;G<4;G++)p[y*4+G]=Math.round(T*c[V*4+G]+w*c[V*4+G+4]);let D=u[y]-r[b],M=U-t[b];if(x<-590||x>840||D<-.45||D>1.7||p[y*4]>126||Math.abs(M)>n[b]*1.38)continue;let z=at((D+.45)/.4)*at((1.7-D)/1.08)*at((129-p[y*4])/110)*at((1.38-Math.abs(M)/n[b])*5)*at((x+590)/150)*at((840-x)/210),A=at((x-369)/11)*at((421-x)/11)*at((U+73)/10)*at((-20-U)/11),S=M+.19*x+3.4*pt(x*.052,U*.067)+.52*pt(x*.157,U*.18),C=pt(.061*x,.19*S),B=pt(.118*x,.47*S),_=pt(x*.47+U*.14,U*.81-x*.24),F=Math.max(0,1-3.3*Math.abs(B+.32*C)),L=.256*C+.156*B-.157*F*F+.092*_+.059*pt(1.44*x,1.96*U),P=at((Math.abs(x)-24)/36);if(u[y]+=z*(1-A)*(.48+.52*P)*L,x>316&&x<366&&U>-35&&U<-10){let G=at((x-316)/17)*at((366-x)/8),I=-21.56-.166*(x-348)+1.3*pt(.21*x,12)+.47*_+.28*B,Z=.88+.38*pt(.24*x,31)+.042*Math.max(0,x-345),j=(U-I)/Z,q=Math.min(0,r[b]-.089+.094*B+.098*_-u[y]);u[y]+=G*q*at(1.22-(j>0?.4:.57)*Math.abs(j));let O=(U+26.75-.103*(x-348)+.71*pt(x*.24,18)+.23*_)/1.38;u[y]-=G*z*(.35+.12*B)*at(1-.62*Math.abs(O))}}}return{x:d,y:g,stage:r,riverY:t,radius:n,z:u,bio:p,w:l,h:s}}function fe(a){let e=8,[i,o]=new Uint32Array(a.buffer,a.byteOffset,2);function h(v){let x=new Float32Array(a.buffer,a.byteOffset+e,v);return e+=4*v,x}if(a.length!==8+4*(i*4+o+i*o*2))throw Error("地形数据不完整");let{x:f,y:c,z:m,bio:d,w:g,h:r,stage:t,riverY:n,radius:l}=le(h(i),h(o),h(i),h(i),h(i),h(i*o),a.subarray(e));function s(v,x){let w=0,T=v.length-1;for(;T>w+1;){let k=w+T>>1;v[k]>x?T=k:w=k}return w+Math.min(.999999,Math.max(0,(x-v[w])/(v[T]-v[w])))}function u(v,x,w){let T=s(f,v),k=s(c,x),y=T|0,V=k|0,U=y+V*g;T-=y,k-=V;let D=w?d:m,M=w?4:1;U*=M;let z=U+M,A=U+g*M,S=T+k<1?D[U]*(1-T-k)+D[z]*T+D[A]*k:D[A]*(1-T)+D[z]*(1-k)+D[A+M]*(T+k-1);return w?S/255:S}function p(v,x){let w=x|0;return v[w]+(v[w+1]-v[w])*(x-w)}let b={x:f,y:c,z:m,bio:d,w:g,h:r,stage:t,rocks:[],height:(v,x)=>u(v,x,!1),cover:(v,x)=>u(v,x,!0),water:v=>p(t,s(f,v)),bank:v=>{let x=s(f,v);return[p(n,x),p(l,x)]}};return re(b),b}function Je(){let e=new Float32Array(262144),i=1743;for(let c=4;c<=256;c*=2){let m=Float32Array.from({length:c*c},()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296-.5);for(let d=0;d<512;d++)for(let g=0;g<512;g++){let r=g*c/512,t=d*c/512,n=r|0,l=t|0,s=(n+1)%c,u=(l+1)%c;r-=n,t-=l,r*=r*(3-2*r),t*=t*(3-2*t),e[d*512+g]+=((m[l*c+n]*(1-r)+m[l*c+s]*r)*(1-t)+(m[u*c+n]*(1-r)+m[u*c+s]*r)*t)*(4/c)**.82}}let o=new Uint8ClampedArray(4*512*512),h=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;for(let c=0;c<512*512;c++)o[c*4]=128+165*e[c],o[c*4+1]=59+h()*96;for(let c=0;c<6400;c++){let m=h()*512,d=h()*512,g=1.45+h()**3*7.3,r=h()*Math.PI,t=Math.cos(r)/g,n=Math.sin(r)/g,l=1+h()*.97,s=66+h()**1.75*118,u=h()*.29-.14;for(let p=Math.floor(d-1.32*g);p<=d+1.32*g;p++)for(let b=Math.floor(m-1.32*g);b<=m+1.32*g;b++){let v=(b-m)*t+(p-d)*n,x=((p-d)*t-(b-m)*n)*l,w=v*v+x*x+u*v*x*3;if(w>1.55)continue;let T=((p+512)%512*512+(b+512)%512)*4+1;w>1?o[T]*=.56+.8*(w-1):o[T]=s*(1.3-.54*w+.41*(b-m-p+d)/g+.22*h())}}let f=new E.DataTexture(new Uint8Array(o.buffer),512,512,E.RGBAFormat);return f.wrapS=f.wrapT=E.RepeatWrapping,f.minFilter=E.LinearMipmapLinearFilter,f.magFilter=E.LinearFilter,f.generateMipmaps=!0,f.needsUpdate=!0,f}function Qe(a){let i=new Uint8Array(1048576).fill(255);for(let[h,f,c]of a){if(Math.abs(h)>103||Math.abs(f)>103)continue;let m=512+5*h,d=512+5*f,g=Math.max(2,5*c);for(let r=Math.max(0,Math.floor(d-2.5*g));r<Math.min(1024,d+1.7*g);r++)for(let t=Math.max(0,Math.floor(m-2.8*g));t<Math.min(1024,m+1.7*g);t++){let n=(t-m)/g,l=(r-d)/g,s=.6*Math.exp(-.96*(n*n+l*l))+.34*Math.exp(-((n+.7)**2+(l+.55)**2)*.83);i[r*1024+t]=Math.min(i[r*1024+t],Math.round(255*(1-s)))}}let o=new E.DataTexture(i,1024,1024,E.RedFormat);return o.magFilter=E.LinearFilter,o.generateMipmaps=!0,o.minFilter=E.LinearMipmapLinearFilter,o.needsUpdate=!0,o}var to=`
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
`,eo=`
  ${Wt}
  uniform sampler2D moss,grit,cliff,clouds;
  uniform sampler2D mossN,gritN,cliffN,occlusion;
  uniform float t;
  varying vec4 flora;
  varying vec3 land,slope;
  varying float heightOnBar;
  #include <fog_pars_fragment>
  float grain(vec3 c){return dot(c,vec3(.28,.57,.15));}
  ${Et}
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
`;async function oo(a,e,i){let{w:o,h,x:f,y:c,z:m,bio:d}=e,g=80;for(let r=0;r<h-1;r+=g)for(let t=0;t<o-1;t+=g){let k=function(_,F,L){return Math.max(1,Math.min(8,Math.floor(T*(L-F)/(_[L]-_[F]))))};e.busy()&&await e.breathe();let n=Math.min(o-1,t+g),l=Math.min(h-1,r+g),s=n-t+1,u=[],p=[],b=[],v=[],x=[],w=Math.hypot((f[t]+f[n])/2,(c[r]+c[l])/2),T=w<42?.235:w<80?.65:w<200?1.9:w<570?2.4:w<1270?5.4:w<3600?10:24,[y,V]=e.bank((f[t]+f[n])*.5),U=f[t]<414&&f[n]>-148&&c[r]<y+V+16&&c[l]>y-V-16,D=f[t]<316||f[n]>387?.52:.32,M=U?1:k(f,t,n),z=U?Math.max(1,Math.floor(D*(l-r)/(c[l]-c[r]))):k(c,r,l),A,S=[];for(let _=r;_<=l;_++){let F=[],L=_===r||_===l;for(let P=t;P<=n;P++){if(!L&&P!==t&&P!==n&&((_-r)%z||(P-t)%M))continue;let G=P+_*o,I=Math.max(0,P-1),Z=Math.min(o-1,P+1),j=Math.max(0,_-1),q=Math.min(h-1,_+1),O=(m[_*o+Z]-m[_*o+I])/(f[Z]-f[I]),K=(m[q*o+P]-m[j*o+P])/(c[q]-c[j]),$=1/Math.sqrt(1+O*O+K*K);F.push({i:P,idx:u.length/3}),u.push(f[P],m[G],-c[_]),x.push(m[G]-e.stage[P]),p.push(-O*$,$,K*$),b.push(d[G*4],d[G*4+1],d[G*4+2],d[G*4+3])}if(F.length===2&&s!==2&&!L){S.push(F);continue}if(A){let P=0,G=0;for(;P+1<A.length||G+1<F.length;){let I=A[P].idx,Z=F[G].idx;if(G+1===F.length||P+1<A.length&&A[P+1].i<=F[G+1].i){let j=A[++P].idx;if(P===1&&G===0)for(let q of S)v.push(I,j,q[0].idx),I=q[0].idx;v.push(I,j,Z)}else{let j=F[++G].idx;if(G===1&&P===0)for(let q of S)v.push(I,j,q[0].idx),I=q[0].idx;if(G===F.length-1&&P===A.length-1)for(let q of S)v.push(I,q[1].idx,Z),I=q[1].idx;v.push(I,j,Z)}}}A=F,S=[]}let C=new E.BufferGeometry;C.setAttribute("position",new E.Float32BufferAttribute(u,3)),C.setAttribute("normal",new E.Float32BufferAttribute(p,3)),C.setAttribute("freeboard",new E.Float32BufferAttribute(x,1)),C.setAttribute("ecology",new E.Uint8BufferAttribute(b,4,!0)),C.setIndex(v);let B=new E.Mesh(C,i);B.name="Krossá · "+t+"/"+r,a.add(B)}}async function he(a,e,i){let o={value:0},h={value:Je()};e.sediment=h.value;let f={...E.UniformsUtils.clone(E.UniformsLib.fog),t:o,clouds:h,stand:{value:e.stand},windClock:o,moss:{value:i.moss},grit:{value:i.grit},cliff:{value:i.cliff},mossN:{value:i.mossNormal},cliffN:{value:i.cliffNormal},gritN:{value:i.gritNormal},occlusion:{value:Qe(e.rocks)}};e.grassCloud.value=h.value,e.grassShade.value=f.occlusion.value;let c=new E.ShaderMaterial({uniforms:f,vertexShader:to,fragmentShader:eo,fog:!0});await oo(a,e,c);let m=new E.Mesh(new E.SphereGeometry(10800,48,32),new E.ShaderMaterial({depthWrite:!1,side:E.BackSide,uniforms:{sky:{value:i.sky},t:o,clouds:h},vertexShader:`varying vec3 ray;
      void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
      uniform sampler2D sky,clouds;
      uniform float t;
      varying vec3 ray;
      ${Et}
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
      }`}));return m.renderOrder=-10,m.frustumCulled=!1,a.add(m),(d,g)=>{o.value=d,m.position.copy(g.position)}}var nt=it(require("three"));var Ut=[[[410.1,-53.6,2.67,31.56],[413,-53.6,2.77,31.65],[418,-53.2,3.24,31.83],[422,-52.4,3.19,32],[426,-52.2,2.85,32.35],[431,-52.55,3.21,32.93],[436,-53.22,2.89,33.52],[439,-53.03,2.58,33.8],[442,-51.9,2.35,33.96],[449,-50.94,2.82,35.86],[454,-51,2.71,36.92],[460,-53.68,2.23,37.85],[465,-54.89,2.95,38.92],[469,-54.56,2.6,39.64],[475,-55.3,2.18,40.84],[480,-57.7,2.09,41.57],[486,-62.3,1.82,42.21],[492,-66.6,1.55,42.58],[504,-71.1,.95,43.04]],[[413.1,-43.42,1.83,23.37],[415,-43.41,1.68,23.82],[418,-43.89,1.52,25.78],[419.6,-44.1,1.62,26.22],[422,-45.01,1.27,28.93],[424,-45.8,1.21,29.51],[427,-47.8,1.43,31.42],[430,-49.62,1.52,32.72],[432,-51.07,1.47,33]]];var dt=it(require("three")),ue=[[410.1,-53.58,31.56,5.1,4.18,.27,-.14,5.21,1],[410.18,-55.97,31.35,.93,4.6,-.45,-.25,5.26,.54],[410.13,-51.21,31.36,.96,3.44,.61,-.56,5.13,.47],[413.1,-43.46,23.37,3.43,4.73,-.23,-.28,14.68,.97],[413.16,-42.01,23.18,.81,5.51,.43,-.28,5.17,.62],[413.18,-45.03,23.14,.74,5.67,-.84,-.38,5.19,.48],[406.82,-44.06,15.32,2.65,3.89,-.87,.72,5.12,.91],[406.47,-42.53,15.18,1.47,3.18,.77,.19,5.16,.75],[406.17,-45.17,14.82,.74,3.26,-1.32,-.05,5.14,.4],[407.45,-56.38,24.23,.96,3.54,-.64,.44,5.18,.43]];function me([,,a,,,,e,i]){return(e+Math.sqrt(e*e+19.62*(a-i)))/9.81}function pe(a,e){let i=new dt.BufferGeometry;for(let[o,h,f]of a)i.setAttribute(o,new dt.Float32BufferAttribute(h,f));return i.setIndex(e),i.boundingSphere=new dt.Sphere(new dt.Vector3(404,17,49),35),i}function no(){let a=[],e=[],i=[],o=[],h=[];for(let[f,c]of ue.entries()){let[m,d,g,r,t,n,l,,s]=c,u=me(c),p=Math.ceil(r*9),b=Math.ceil(u*46);for(let v=0;v<=b;v++)for(let x=0;x<=p;x++){let w=x/p-.5,T=w*r,k=T+f*5.35,y=.31*Math.sin(4.43*k)+.23*Math.sin(9.52*k)+.34*Math.cos(1.28*k),V=.27*Math.sin(2.41*k+.8)+.34*w,U=a.length/3,D=Math.max(0,v-1)*u/(b-1);a.push(m+(v===0?.29:0),g-.28*(2*w)**8,-(d+T)),e.push(-t-y,l-.12*y,-n-V),i.push(D,v/b,w*2,k),o.push(s),v*x&&h.push(U-p-2,U-p-1,U,U-p-2,U,U-1)}}return pe([["position",a,3],["velocity",e,3],["flow",i,4],["mass",o,1]],h)}var so=`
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
  }`,ro=`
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
  }`;function io(a){let e=[],i=[],o=[],h=[],f=[];function c(d,g,r,t,n,l,s,u,p){let b=e.length/3,v=a();for(let[x,w]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(d,r,-g),i.push(t,l,-n),o.push(s,u,p,v),h.push(x,w);f.push(b,b+1,b+2,b,b+2,b+3)}let m=()=>2*a()-1;for(let[d,g]of ue.entries()){let[r,t,n,l,s,u,p,,b]=g,v=me(g),x=Math.ceil(171*v*l*b);for(let w=0;w<x;w++){let T=m(),k=.5*l*T,y=k+d*5.35,V=.31*Math.sin(4.43*y)+.23*Math.sin(9.52*y)+.34*Math.cos(1.28*y),U=.12+.96*a()**2,D=w%4===0,M=u+.27*Math.sin(2.41*y+.8)+.17*T+m()*U,z=-s-V-.34+U*m(),A=D?.012+.044*a():(.032+.107*a()**1.45)*Math.min(1,.37+l*.23);c(r,t+k,n-.18*T**8,z,M,p+.53*m(),v,A,D?1:0)}}for(let[d,g,r,t]of[[400.13,-53.02,5.32,1],[401.76,-44,5.17,.71],[406.76,-43.79,15.2,.48],[407.38,-56.52,24.19,.23]]){for(let n=0;n<t*1360;n++){let l=a()*6.283,s=(.85+a()*4.69)*t,u=(1.91+a()**2*5.18)*Math.sqrt(t),p=n%4===1;c(d+m()*t*.98,g+m()*1.89*t,r,Math.cos(l)*s-1.31,Math.sin(l)*s,u,u*.208,(p?.079+.31*a():.012+.044*a()**1.6)*Math.sqrt(t),p?2:3)}for(let n=0;n<t*105;n++)c(d+m()*1.5*t,g+m()*2.3*t,r+.16,-.44+m()*.78,.49+m()*.76,.48+.72*a(),1.7+2.65*a(),(.71+a()*1.53)*t,4)}return pe([["position",e,3],["velocity",i,3],["life",o,4],["corner",h,2]],f)}var co=`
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
  }`,lo=`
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
  }`;function de(a,e,i){let o=e("Krossá · 越岩水流",no(),so,ro),h=e("Krossá · 飞溅与水雾",io(i),co,lo);for(let f of[o,h])f.transparent=!0,f.depthWrite=!1,f.forceSinglePass=!0;for(let f of a.children)f.material===o&&(f.renderOrder=2),f.material===h&&(f.renderOrder=3)}function fo(a,e,i){let o=[],h=[],f=[1,2,3].map(r=>new nt.IcosahedronGeometry(1,r).attributes.position);function c(r,t,n,l,s,u,p=0){let b=f[s>3?2:s>1.1?1:0],v=i()*6.283,x=i()*1.6-.8,w=Math.cos(x),T=Math.sin(x),k=.67+.39*i(),y=.46+.28*i(),V=D=>Math.sign(D)*Math.pow(Math.abs(D),y),U=Math.max(Math.exp(-((t+54)**2)/23),Math.exp(-((t+43)**2)/15));for(let D=0;D<b.count;D++){let M=V(b.getX(D)),z=V(b.getZ(D)),A=V(b.getY(D)),S=Math.sin(3.7*M+v-2.9*z+.61*A),C=.052*Math.sin(4*M+5*z+v+4*A),B=l-n>7,_=.99+.12*S+C-.22*Math.exp(-13*Math.abs(S))-(B?.014:.13)*A,F=s*M*_,L=u*z*_,P=F*w-L*T,G=F*T+L*w,I=.5+.5*Math.min(1,Math.max(-1,(B?A*1.33:A)+.116*M-.13*z+.94*C)),Z=n+(l-n)*I,j=B?.17*Math.sin(Z*1.12+.35*t+v)+.077*Math.sin(Z*3.9+v):0;o.push(r+P+p*(I-.5)+j,Z,-t+G-.57*j),h.push((.47+.62*I)*k,U,.5+.5*S)}}c(415.1,-53.8,24.2,31.33,5.13,3.75,.55),c(414.4,-43.6,12,23.13,2.21,2.49,.61),c(410.1,-48.2,4.4,26.92,2.56,1.71,4.56),c(407.6,-57.4,4.7,16.55,1.9,2.13,.29),c(409.2,-40.6,4.3,11.1,2.26,1.64,-.61);for(let r=0;r<131;r++){let t=-24-i()*61;if(Math.abs(t+53.5)<2.93||Math.abs(t+43.5)<1.89)continue;let n=8+i()*22.4,l=396;for(;l<421&&e.height(l,t)<n;)l+=.36;if(l>=421)continue;let s=.44+i()*1.61,u=(n-4)*(.21+.18*i()),p=l-u+.77*s,b=s*(.65+.37*i()),v=Math.max(1,Math.floor((n-3.2)/(3.7+s)));for(let x=0;x<v;x++){let w=(n-3.2)/v,T=(x+.5)/v,k=s*(1.44-.54*T+.17*Math.sin(x+n));c(p+T*u,t+.23*Math.sin(x+l),3.19+x*w-.62,3.2+(x+1)*w+.18*s,k,b*(1.18-.29*T),u/v)}}for(let r=0;r<48;r++){let t=-38-24*i(),n=403+i()*10,l=e.height(n,t),s=.38+i()*.9;c(n,t,l-2*s,l+.63*s,s,s*.74,.36)}for(let r=0;r<209;r++){let t=385+i()*25,n=-32-i()*38;if(Math.abs(t-401)<5&&Math.abs(n+48.5)<9||e.height(t,n)>12)continue;let l=e.height(t,n),s=.07+i()**3*1.17;c(t,n,l-.53*s,l+.74*s,s,.75*s)}for(let r of Ut)for(let t=1;t<r.length;t++){let[n,l,s]=r[t-1],[u,p,b]=r[t];for(let v=0;v<10;v++){let x=i(),w=n+(u-n)*x,T=l+(p-l)*x+(v%2?1:-1)*(.64+i()*.83)*(s+(b-s)*x),k=e.height(w,T),y=.16+i()**2*.78;c(w,T,k-.72*y,k+(.38+.46*i())*y,y,y*.84,.03)}}c(409.15,-43.35,5.17,15.38,2.28,1.92,-1.5),c(407.32,-43.95,4.82,14.84,1.59,1.26,.24),c(406.24,-41.8,4.33,12.5,1.48,1.51,1.12),c(406.01,-45.25,4.38,10.82,1.77,1.18,.65),c(406.72,-43.28,13.2,15.46,1.42,.58,.01),c(405.54,-42.06,6.72,10.18,1.35,1.48,.37),c(408.12,-56.32,16.32,24.43,1.05,.77,1.86),c(406.2,-56.47,10.45,18.24,1.4,1.23,.65);for(let r=0;r<114;r++){let t=i(),n=401+i()*3.94,l=-59+t*21;if(Math.abs(l+53)<2.4||Math.abs(l+43.5)<1.84)continue;let s=e.height(n,l),u=.25+i()**1.8*1.78;s>14||c(n,l,s-u,s+1.44*u,1.26*u,.9*u,.66*u)}let m=new nt.BufferGeometry;m.setAttribute("position",new nt.Float32BufferAttribute(o,3)),m.setAttribute("weathering",new nt.Float32BufferAttribute(h,3)),m.computeVertexNormals();let d=new nt.ShaderMaterial({uniforms:{...nt.UniformsUtils.clone(nt.UniformsLib.fog),scan:{value:e.cliffTexture},relief:{value:e.cliffNormal},grit:{value:e.gritTexture}},fog:!0,vertexShader:`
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
      }`}),g=new nt.Mesh(m,d);g.name="Falls / broken basalt",a.add(g)}function ve(a,e,i,o){fo(a,e,o),de(a,i,o)}var ge=`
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
`;var X=it(require("three")),ho=2*Math.PI,yt=(a,e,i)=>Math.min(i,Math.max(e,a));function xe(a){return()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296}function uo(){let e=xe(741021),i=new Float32Array(256*256),o=new Float32Array(256*256),h=new Uint8ClampedArray(256*256*4),f=m=>m*m*(3-2*m);for(let m=8;m<=128;m*=2){let d=Float32Array.from({length:m*m},()=>e()-.5);for(let g=0;g<i.length;g++){let r=g%256*m/256,t=(g>>8)*m/256,n=Math.floor(r),l=(n+1)%m,s=Math.floor(t)*m,u=(s+m)%d.length,p=f(r-n),b=f(t-Math.floor(t)),v=(d[s+n]*(1-p)+d[s+l]*p)*(1-b)+(d[u+n]*(1-p)+d[u+l]*p)*b;i[g]+=v*8/m,o[g]+=v*(m<32?.18:.56)}}for(let m=0;m<i.length;m++){let d=m&65280;h[4*m]=128+780*(i[d|m+1&255]-i[d|m-1&255]),h[4*m+1]=128+780*(i[m+256&65535]-i[m-256&65535]),h[4*m+2]=128+225*i[m],h[4*m+3]=128+208*o[m]}let c=new X.DataTexture(new Uint8Array(h.buffer),256,256);return c.wrapS=c.wrapT=X.RepeatWrapping,c.magFilter=X.LinearFilter,c.minFilter=X.LinearMipmapLinearFilter,c.generateMipmaps=!0,c.anisotropy=8,c.needsUpdate=!0,c}async function mo(a,e){let h=new Uint8Array(2097152),f=8,c=new Float32Array(1024*512).fill(12),m=new Float32Array(1024*512);for(let t=0;t<1024;t++){a.busy()&&await a.breathe();let n=(t+.5)/f-64,l=a.water(n);for(let s=0;s<512;s++){let u=4*(t+s*1024);h[u+1]=yt(Math.round(64+121*(l-a.height(n,(s+.5)/f-60))),0,255)}}function d(t,n,l){let s=Math.max(0,Math.floor(t)-1),u=Math.min(1023,Math.ceil(t)+1),p=Math.max(0,Math.floor(n)-1),b=Math.min(511,Math.ceil(n)+1);for(let v=p;v<=b;v++)for(let x=s;x<=u;x++){let w=Math.sqrt((t-x)**2+(n-v)**2),T=x+v*1024;c[T]=Math.min(c[T],w),m[T]=Math.max(m[T],l*(1-.56*w))}}let g=[];e.traverse(t=>{t.isInstancedMesh&&t.name.startsWith("Basalt")&&g.push(t)});for(let t of g){let n=t.instanceMatrix.array,l=t.geometry.attributes.position,s=t.geometry.index?.array,u=new Float32Array(l.count*3),p=s?s.length:l.count;for(let b=0;b<t.count;b++){a.busy()&&await a.breathe();let v=b*16,x=n[v+12],w=-n[v+14];if(x<-70||x>70||w<-60||w>5)continue;let T=Math.hypot(n[v],n[v+1],n[v+2]);if(T<.12)continue;let k=Math.hypot(n[v+4],n[v+5],n[v+6]),y=n[v+13]-a.water(x);if(y<-k*1.24||y>k*.85)continue;let V=(a.water(x+1)-a.water(x-1))*.5,U=Math.max(1,T*.15*f);for(let M=0;M<l.count;M++){let z=l.getX(M),A=l.getY(M),S=l.getZ(M),C=n[v]*z+n[v+4]*A+n[v+8]*S,B=n[v+1]*z+n[v+5]*A+n[v+9]*S,_=-n[v+2]*z-n[v+6]*A-n[v+10]*S,F=u[3*M]=(x+C+64)*f-.5,L=u[3*M+1]=(w+_+60)*f-.5,P=u[3*M+2]=y+B-V*C;if(P<=0)continue;let G=Math.max(0,Math.floor(F-U)),I=Math.min(1023,Math.ceil(F+U)),Z=Math.max(0,Math.floor(L-U)),j=Math.min(511,Math.ceil(L+U));for(let q=Z;q<=j;q++)for(let O=G;O<=I;O++){let K=((O-F)**2+(q-L)**2)/(U*U),$=(O+q*1024)*4+2;h[$]=Math.min(255,Math.max(h[$],P*280*(1-K)))}}let D=yt(T*.8,.14,1);for(let M=0;M<p;M+=3){let z,A;for(let S=0;S<3;S++){let C=M+S,B=M+(S+1)%3,_=3*(s?s[C]:C),F=3*(s?s[B]:B),L=u[_+2],P=u[F+2];if(L>0==P>0)continue;let G=L/(L-P),I=u[_]+G*(u[F]-u[_]),Z=u[_+1]+G*(u[F+1]-u[_+1]);if(z===void 0){z=I,A=Z;continue}let j=1+Math.floor(Math.hypot(I-z,Z-A)*1.9);for(let q=0;q<=j;q++)d(z+(I-z)*q/j,A+(Z-A)*q/j,D);break}}}}for(let t=1025;t<c.length-1024-1;t++)c[t]=Math.min(c[t],c[t-1]+1,c[t-1024]+1,c[t-1024-1]+1.414,c[t-1024+1]+1.414);for(let t=c.length-1024-2;t>1024;t--)c[t]=Math.min(c[t],c[t+1]+1,c[t+1024]+1,c[t+1024-1]+1.414,c[t+1024+1]+1.414);for(let t=1022;t>0;t--)for(let n=1;n<511;n++){let l=t+n*1024,s=.42*m[l+1]+.274*(m[l+1+1024]+m[l+1-1024]);m[l]=Math.max(m[l],s),h[4*l]=Math.round(255*(1-c[l]/12)),h[4*l+3]=Math.round(255*m[l])}let r=new X.DataTexture(h,1024,512);return r.magFilter=X.LinearFilter,r.minFilter=X.LinearMipmapLinearFilter,r.anisotropy=4,r.generateMipmaps=!0,r.needsUpdate=!0,r}function po(a){let o=new Uint8Array(20480);for(let f=0;f<40;f++){let c=2*(f+.5)/40-1,m=5600*c*Math.abs(c),[d]=a.bank(m),g=a.water(m);for(let r=0;r<128;r++){let t=ho*((r+.5)/128-.5),n=Math.cos(t),l=Math.sin(t),s=0,u=3500;for(let b=44;b<3900;b*=1.32){let v=m+b*n,x=d+b*l;if(Math.abs(v)>5600||Math.abs(x)>5400)break;let w=(a.height(v,x)-g)/b;w>s&&(s=w,u=b)}let p=4*(r+f*128);o[p]=Math.round(255*s/Math.hypot(1,s)),o[p+1]=Math.min(255,Math.round(u*.072)),o[p+3]=255}}let h=new X.DataTexture(o,128,40);return h.wrapS=X.RepeatWrapping,h.magFilter=h.minFilter=X.LinearFilter,h.needsUpdate=!0,h}function vo(a){let o=new Uint8Array(2101248),{x:h,y:f,z:c,stage:m,w:d}=a;for(let r=0,t=0;r<608;r++){let n=(r+.5)/4.5-74;for(;f[t+1]<n;)t++;let l=(n-f[t])/(f[t+1]-f[t]);for(let s=0,u=0;s<1728;s++){let p=(s+.5)/4.5+44;for(;h[u+1]<p;)u++;let b=(p-h[u])/(h[u+1]-h[u]),v=t*d+u,x=b+l<1?c[v]*(1-b-l)+c[v+1]*b+c[v+d]*l:c[v+d]*(1-b)+c[v+1]*(1-l)+c[v+d+1]*(b+l-1),w=m[u]*(1-b)+m[u+1]*b-x;o[2*(r*1728+s)]=yt(Math.round(w*160+41),0,255)}}for(let[r,t,n]of a.rocks.concat(a.riffles||[])){if(r<43||r>428||t<-74||t>61||a.height(r,t)+n<a.water(r))continue;let l=(r-44)*4.5,s=(t+74)*4.5,u=4.5*n+.2;for(let p=Math.max(0,Math.floor(s-u*1.6));p<608&&p<s+u*1.6;p++)for(let b=Math.max(0,Math.floor(l-u*2.14));b<1728&&b<l+u*1.56;b++){let v=1-Math.hypot((b+.5-l)/u+.27,(p+.5-s)/u+.14)*.61,x=2*(p*1728+b)+1;o[x]=Math.max(o[x],Math.min(255,Math.round(v*354)))}}let g=new X.DataTexture(o,1728,608,X.RGFormat);return g.magFilter=X.LinearFilter,g.minFilter=X.LinearMipmapLinearFilter,g.generateMipmaps=!0,g.needsUpdate=!0,g}async function go(a){let e=[],i=[],o=[],h=[];function c(d,g,r,t){let n=(a.height(d,g+t*6)-r)/6,l=(a.height(d,g+t*27)-r)/27,s=(a.height(d,g+t*94)-r)/94;return Math.min(1,Math.max(0,n*1.79,l*1.43,s))}for(let d=0;d<a.x.length;d++){a.busy()&&await a.breathe();let g=a.x[d],[r,t]=a.bank(g),n=a.water(g);for(let l=0;l<=128;l++){let s=r+t*(l/128-.5)*3.03,u=e.length/3,p=yt(n-a.height(g,s),-2.7,3.1);if(e.push(g,n,-s),i.push(p,0,(s-r)*72/(45+.44*t),(s-r)/t),h.push(c(g,s,n,-1),c(g,s,n,1)),d*l){let b=u-128-1;o.push(b-1,u-1,u,b-1,u,b)}}}ie(a,e,i,o,h);for(let d of Ut){let g=1,r=Math.ceil((d.at(-1)[0]-d[0][0])/.33);for(let t=0;t<=r;t++){let n=d[0][0]+t/r*(d.at(-1)[0]-d[0][0]);for(;g<d.length-1&&n>d[g][0];)g++;let l=d[g-1],s=d[g],u=s[0]-l[0],p=v=>l[v]+(s[v]-l[v])*(n-l[0])/u,b=yt(.29+(s[3]-l[3])/u,0,.97);for(let v=0;v<=16;v++){let x=v/8-1,w=e.length/3,T=p(1)+x*p(2)*1.27,k=p(3)-.39*x**8+.046*b*Math.sin(n*4.7+T*2.81);e.push(n,k,-T),i.push(yt(k-a.height(n,T),0,.6),-b,0,0),t*v&&o.push(w-18,w-1,w,w-18,w,w-17)}}}let m=new X.BufferGeometry;for(m.setAttribute("position",new X.Float32BufferAttribute(e,3)),m.setAttribute("channel",new X.Float32BufferAttribute(i,4));h.length<e.length*2/3;)h.push(0,0);return m.setAttribute("bankSlope",new X.Float32BufferAttribute(h,2)),m.setIndex(o),m}var xo=`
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
`,bo=`
    #include <logdepthbuf_fragment>
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`,wo=`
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
  ${ge}
  ${ce}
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
`+bo;async function be(a,e){let i={value:0},o={value:uo()};function h(c,m,d,g,r={}){let t=new X.ShaderMaterial({vertexShader:d,fragmentShader:g,side:X.DoubleSide,fog:!0,uniforms:{...X.UniformsUtils.clone(X.UniformsLib.fog),uTime:i,tile:o,...r}}),n=new X.Mesh(m,t);return n.name=c,a.add(n),t}let f={value:await mo(e,a)};return h("Krossá · 冰河",await go(e),xo,wo,{ridge:{value:po(e)},shoal:f,bed:{value:vo(e)},grit:{value:e.sediment}}),ve(a,e,h,xe(51034)),(c,m)=>{i.value=c}}var H=it(require("three")),we=[{x:0,y:0,yaw:0,feet:[[-.139,-.095],[.174,.095]]},{x:-4,y:16.25,yaw:.1,feet:[[.018,-.117],[.106,.145]]}];function ye(a,e){let o=[],h=[],f=[];for(let m=0;m<=32;++m)for(let d=0;d<=32;++d){let g=(d/32-.5)*1.7,r=(m/32-.5)*1.4;o.push(g,e(g,r)+.012,-r);let t=.38*Math.exp(-((g/.45)**2+(r/.31)**2));for(let[s,u]of a)t+=.58*Math.exp(-(((g-s)/.16)**2+((r-u)/.078)**2));if(h.push(0,0,0,Math.min(.84,t)),d===32||m===32)continue;let n=m*33+d,l=n+32+1;f.push(n,n+1,l,n+1,l+1,l)}let c=new H.BufferGeometry;return c.setIndex(f),c.setAttribute("position",new H.Float32BufferAttribute(o,3)),c.setAttribute("color",new H.Float32BufferAttribute(h,4)),new H.Mesh(c,new H.MeshBasicMaterial({transparent:!0,vertexColors:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}))}function Me(a,e,i){let o=i["hiker.bin"],h=new DataView(o.buffer,o.byteOffset,o.byteLength),f=0,c=new H.MeshLambertMaterial({vertexColors:!0}),m=we.map(({x:n,y:l,yaw:s,feet:u},p)=>{let b=new H.Group;b.name=p?"Trail · rest":"Trail · stride";let v=Math.cos(s),x=Math.sin(s),w=e.height(n,l),T=(C,B)=>e.height(n+C*v-B*x,l+C*x+B*v)-w,k=u.map(([C,B])=>T(C,B)-.011),y=h.getUint32(f,!0),V=h.getUint32(f+4,!0);f+=8;let U=new Float32Array(3*y),D=new Int8Array(3*y),M=new Float32Array(3*y),z=new Uint16Array(V),A=new H.Color;for(let C=0;C<y;++C,f+=12){let B=3*C;for(let F=0;F<3;++F)U[B+F]=h.getInt16(f+2*F,!0)/16384,D[B+F]=h.getInt8(f+6+F);let _=k[U[B+2]>0?0:1];U[B+1]+=_*(1-H.MathUtils.smoothstep(U[B+1],.17,.5)),A.setRGB(h.getUint8(f+9)/255,h.getUint8(f+10)/255,h.getUint8(f+11)/255).convertSRGBToLinear().toArray(M,B)}for(let C=0;C<V;++C,f+=2)z[C]=h.getUint16(f,!0);let S=new H.BufferGeometry;return S.setAttribute("position",new H.BufferAttribute(U,3)),S.setAttribute("normal",new H.BufferAttribute(D,3,!0)),S.setAttribute("color",new H.BufferAttribute(M,3)),S.setIndex(new H.BufferAttribute(z,1)),b.add(new H.Mesh(S,c),ye(u,T)),b.position.set(n,w,-l),b.rotation.y=s,b.visible=!1,a.add(b),b}),d=new H.Group,g=-4,r=16.25,t=e.height(g,r);return d.add(m[0].children[0].clone(),ye(we[0].feet,(n,l)=>e.height(g+n,r+l)-t)),d.position.set(g,t,-r),d.visible=!1,a.add(d),m.push(d),n=>m.forEach((l,s)=>{l.visible=s===n})}var R=it(require("three")),Zt=2*Math.PI;function Kt(a){let e=a|0;return()=>(e=Math.imul(1664525,e)+1013904223|0,(e>>>0)/4294967296)}function yo(a,e,i,o){let h=new R.BufferGeometry;return h.setAttribute("position",new R.Float32BufferAttribute(a,3)),e&&h.setAttribute("uv",new R.Float32BufferAttribute(e,2)),o&&h.setAttribute("color",new R.Float32BufferAttribute(o,3)),h.setIndex(i),h}var Yt=[[-13,-3,1.25],[-12,-3.68,.78],[4.3,-3.1,.45],[9.2,-1.64,.64],[16,-.69,.96],[18.1,-2.2,.51],[21,-.5,1.28],[-9,7,1.1],[-13,10,.62],[25,13,2.3],[-27,-19,3.42],[-26,-18,3],[-28,-21,2.86],[-12,-15,3.31],[-20,-38,3.67],[-23,-37,3.1],[-18,-36,3.35],[-14,-8,1.77],[12,34,1.76],[10,32,1.65],[7.35,30.35,1.31],[7,31,1.04],[-28,40,3.5],[-23,41,2.3],[36,17,2.26],[37,19,1.59],[48,34,3.06],[42,27,1.2],[64,-1,3.2],[51,-52,3.71],[54,-55,3.39],[19,-50,2.1],[-35,-15,2.54],[-36,-16,2.28],[-32,-36.8,4.04],[-30,-36,3.94],[-33,-36.5,3.45],[-31,-33,3.15],[-23,-26,3.21],[-23,-24,3.89],[-22,-22,4.28],[-18,-22,3.68],[409,-56,4],[409,-52,4.45],[408,-55,3.6],[407,-48,2.3],[408,-43,3.6],[403,-45,1.6],[402,-51,4],[401,-54,3.2],[400,-42,1.35]];function Mo(a,e){let i=a<0?new R.OctahedronGeometry(1):new R.IcosahedronGeometry(1,a),o=i.attributes.position,h=[],f=Kt(e),c=.67+.19*f(),m=.31*(f()-.5),d=s=>Math.sign(s)*Math.pow(Math.abs(s),c);for(let s=0;s<o.count;s++){let u=d(o.getX(s)),p=d(o.getY(s)),b=d(o.getZ(s)),v=Math.abs(Math.sin(7*u-3*p+5*b+e)),x=a>=2?.035*Math.cos(18*u+9*p-15*b+e)-.093*Math.exp(-v*7):0,w=.96+.098*Math.sin(4*u+5*p-2*b+e)+.068*Math.cos(11*u-p+9*b+e)+x,T=Math.min(p,.78-.25*u-.19*b+x),k=Math.max(.19,Math.min(1,.52+T*.83))*(1+x*2.8);h.push(k,k,k),o.setXYZ(s,.79*u*w+m*T,.54*T*w+.22,.62*b*w+.07*u)}i.setAttribute("color",new R.Float32BufferAttribute(h,3)),i.computeVertexNormals();let g=i.attributes.normal,r=new R.Vector3,t=new R.Vector3,n=new Map,l=[];for(let s=0;s<o.count;s++){let u=[o.getX(s),o.getY(s),o.getZ(s)].map(p=>Math.round(p*1e4)).join("/");n.has(u)||n.set(u,new R.Vector3),l.push(n.get(u).add(t.fromBufferAttribute(g,s)))}for(let s of n.values())s.normalize();for(let s=0;s<o.count;s++)t.fromBufferAttribute(o,s),t.y=(t.y-.22)*1.4,r.fromBufferAttribute(g,s).lerp(l[s],.77).lerp(t.normalize(),a>=1?.13:.35).normalize(),g.setXYZ(s,r.x,r.y,r.z);return i}function To(a){if(!a)return null;let e=new DataView(a.buffer,a.byteOffset,a.byteLength);if(e.getUint32(0)!==1263686449)throw Error("Unknown boulder scan format");let i=[],o=4;for(let h=0;h<4;h++){let f=e.getUint32(o,!0),c=e.getUint32(o+4,!0);if(o+=8,f>65535||c>65535||o+8*f+6*c>a.byteLength)throw Error("Truncated scan");let m=new Float32Array(f*3),d=new Float32Array(f*3);for(let t=0;t<f;t++,o+=8){let n=3*t;m[n]=e.getInt16(o,!0)/3e4,m[n+1]=e.getInt16(o+2,!0)/3e4,m[n+2]=e.getInt16(o+4,!0)/3e4;let l=e.getInt16(o+6,!0)/2e4,s=R.MathUtils.smoothstep(m[n+1],-.12,.265),u=l*(.49+.66*s);d[n]=d[n+1]=d[n+2]=u}let g=new Uint16Array(c*3);for(let t=0;t<g.length;t++,o+=2)g[t]=e.getUint16(o,!0);let r=new R.BufferGeometry;r.setIndex(new R.BufferAttribute(g,1)),r.setAttribute("position",new R.BufferAttribute(m,3)),r.setAttribute("color",new R.BufferAttribute(d,3)),r.computeVertexNormals(),r.computeBoundingSphere(),i.push(r)}return i}function ko(a,e,i,o){if(!e||!o.length)return()=>{};let h=e.map((m,d)=>{let g=new R.InstancedMesh(m,i,o.length);return g.name="Basalt / Boulder 01 / LOD "+d,g.instanceMatrix.setUsage(R.DynamicDrawUsage),g.count=0,g.visible=!1,a.add(g),g}),f=[3.55,10.8,27.5];function c(m){let d=m?.4663/Math.tan(m.fov*Math.PI/360):1,g=!1;for(let r of o){let t=m?r.p.distanceTo(m.position)/(r.scale*d):8,n=0;for(;n<3&&t>f[n]*(r.level===n?1.14:1);)n++;n!==r.level&&(r.level=n,g=!0)}if(g){for(let r of h)r.count=0;for(let r of o){let t=h[r.level];t.setMatrixAt(t.count,r.matrix),t.setColorAt(t.count,r.tint),t.count++}for(let r of h)r.visible=r.count>0,r.visible&&(r.instanceMatrix.needsUpdate=!0,r.instanceColor.needsUpdate=!0,r.computeBoundingSphere())}}return c(null),c}function zo(a){let e=a.cliffTexture,i=new R.MeshLambertMaterial({vertexColors:!0});return e&&(i.onBeforeCompile=o=>{o.uniforms.basaltScan={value:e},o.uniforms.basaltGrit={value:a.gritTexture||e},o.uniforms.basaltNormal={value:a.cliffNormal||e},o.uniforms.basaltBump={value:a.cliffNormal?1.4:0},o.vertexShader=`varying vec3 basaltCoord;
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
         + vec3(.068,.073,.076)*glint*(.13+.87*wet);`)}),i}function Do(a,e){let i=Kt(41123),o=[],h=[],f=[];function c(D,M,z){let A=z>.39?3:1,S=A+1;for(let C=0;C<=A;C++)for(let B=0;B<=A;B++){let _=C/A,F=B/A,L=o.length/3,P=D+(_-.54)*z*2.4,G=M+(F-.53)*z*2.1;o.push(P,e.height(P,G)+Math.min(.031,z*.076),-G),h.push(_,F),C*B&&f.push(L-S-1,L-1,L,L-S-1,L,L-S)}}let m=zo(e),d=new R.Matrix4,g=To(e.scan),r=[],t=new R.Color,n=new R.Euler,l=new R.Vector3;function s(D,M,z){let A=g&&M>=8,S=A?null:new R.InstancedMesh(Mo(M,z),m,D.length);S&&(S.name="Basalt / "+z);let C=0;for(let[B,_,F]of D){let L=e.height(B,_),P=L-e.water(B);if(P<-F*.93||B>405&&B<448&&_>-76&&_<-29||Math.hypot(B,_)>200&&P>27)continue;let G=.81+.31*i(),I=Math.min(1,Math.max(0,.7-P*1.1)),Z=(.054+.091*i())*(1-.38*I),j=M<0?.61+.52*i():.85+.4*i();if(d.makeRotationFromEuler(n.set(.52*i()-.26,i()*Zt,.58*i()-.29,"YXZ")),d.scale(l.set(F*(.89+i()*.35),F*j,F*(.8+i()*.27))),d.setPosition(B,L-(F>.46&&P>0?F*.09:0),-_),t.setRGB(Z*G,Z*.98,Z*(.93+.14*I)),A||g&&B>7&&B<26&&_<4&&_>-7&&F>.27){let q=.5*F,O=e.height(B+q,_)-e.height(B-q,_),K=e.height(B,_+q)-e.height(B,_-q),$=R.MathUtils.clamp(K/F,-.42,.42),ot=R.MathUtils.clamp(O/F,-.42,.42),ct=new R.Matrix4().makeRotationFromEuler(new R.Euler($*.69,0,ot*.69));d.setPosition(0,0,0).premultiply(ct),d.scale(l.set(.94,1,.9));let bt=L-(P>0?.062*F:.014*F);d.setPosition(B,bt,-_),t.multiplyScalar(P<0?1.12:.98),r.push({matrix:d.clone(),tint:t.clone(),p:new R.Vector3(B,bt+.26*F,-_),scale:F})}else S.setMatrixAt(C,d),S.setColorAt(C++,t);F>.46&&P>-.6&&Math.abs(B)<450?e.rocks.push([B,_,.63*F]):F>.14&&B>45&&B<426&&P>-.7*F&&P<.28&&(e.riffles??(e.riffles=[])).push([B,_,.59*F]),F>.045&&P>-.02&&Math.abs(B)<140&&Math.abs(_)<127&&c(B,_,F)}S&&(S.count=C,a.add(S))}s(Yt.filter((D,M)=>M%2),8,33),s(Yt.filter((D,M)=>!(M%2)),8,77);let u=[[-18,-1],[0,0],[-4,16.25],[9,30]];function p(D,M,z){for(let A=1;A<u.length;A++){let[S,C]=u[A-1],[B,_]=u[A],F=B-S,L=_-C,P=Math.max(0,Math.min(1,((D-S)*F+(M-C)*L)/(F*F+L*L)));if(Math.hypot(D-S-F*P,M-C-L*P)<1+z)return!1}return!0}let b=[],v=[],x=[];for(let D=0;D<6100;D++){let M=D<2700?-11+i()*25:-36+i()*85,[z,A]=e.bank(M),S=z+A-1.6+i()*8.9,C=.023+Math.pow(i(),3)*.15;b.push([M,S,C])}for(let D=0;D<356;D++){let M=-144+310*i(),[z,A]=e.bank(M),S=z+(i()<.62?1:-1)*(A-4+12*i()),C=.11+Math.pow(i(),3)*.93;p(M,S,C)&&(C>.45?x:v).push([M,S,C])}for(let D=0;D<150;D++){let M=D<42?160:1020,z=(i()-.5)*M*2,A=(i()-.5)*M*2,[S,C]=e.bank(z);if(Math.abs(A-S)-C<11||Math.hypot(z,A)<34||z>370&&z<543&&A<5&&A>-190)continue;let B=(.0012+.003*i())*M;for(let _=0;_<5;_++){let F=z+(i()-.5)*B*5,L=A+(i()-.5)*B*2,P=B*(_?.22+.66*i():1);p(F,L,P)&&(Math.hypot(z,A)<85?x:v).push([F,L,P])}}s(x,3,138),s(v,1,933),s(b,0,225);let w=[],T=[];for(let[D,M,z]of Yt){if(D>100||e.height(D,M)<e.water(D)-.21)continue;let A=i()*Zt;for(let S=0;S<31;S++){let C=A+(i()-.5)*(S<23?2.75:Zt),B=z*(.54+.42*i())+i()*.48,_=Math.min(.405,z*(.047+.29*i()**3)),F=D+B*Math.cos(C),L=M+B*Math.sin(C);(p(F,L,_)||_<.18)&&(_>.123?w:T).push([F,L,_])}}for(let D=0;D<1070;D++){let M=-34+80*i(),[z,A]=e.bank(M),S=z+A+2.1+i()*9.3;i()>.2+e.cover(M,S)*.81&&T.push([M,S,.025+.133*i()**2])}s(w,2,71),s(T,0,268);let k=[],y=Kt(270197);for(let D=0;D<1880;D++){let M=(D%4===0?-1:1)*(77+y()*760),[z,A]=e.bank(M),S=z+(y()-.5)*A*2.17,C=e.height(M,S)-e.water(M);if(C<-.55||C>.95||Math.hypot(M-401,S+49)<37)continue;let B=.25+1.18*y()**3;for(let _=0;_<7;_++){let F=-y()*8.2*B,L=(y()-.5)*B*4.1,P=B*(_?.15+.48*y():1),G=e.height(M+F,S+L)-e.water(M+F);G>-.61*P&&G<1.24&&k.push([M+F,S+L,P])}}s(k,1,795);let V=new R.MeshBasicMaterial({transparent:!0,depthWrite:!1,color:395274,opacity:.72,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});V.onBeforeCompile=D=>{D.vertexShader=`varying vec2 footprint;
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
footprint=uv*2.0-1.0;`),D.fragmentShader=`varying vec2 footprint;
`+D.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a *= 1.0-smoothstep(.21,1.0,dot(footprint,footprint));`)};let U=new R.Mesh(yo(o,h,f),V);return U.name="Basalt / contact shade",a.add(U),ko(a,g,m,r)}function Te(a,e){let i={value:0},o=Do(a,e),h=ne(a,e,i);return(f,c)=>{i.value=f,o(c),h(c)}}var tt=it(require("three")),xt=Math.PI*2,ht=2.39996323,N=([a,e,i],o,h,f=0)=>[a+Math.cos(o)*h,e+Math.sin(o)*h,i+f],ft=(a,e,i)=>a.map((o,h)=>o+(e[h]-o)*i),kt=[.072,.118,.035],Ht=[.056,.139,.068],ke=[.331,.238,.099],st=[0,0,-.038];function Ao(a,e){let i=[],o=[],h=[];function f([r,t,n],l,s){i.push(r,n,-t);let u=.11+.89*Math.min(1,Math.max(0,n)*3.9);return o.push(...l.map(p=>p*s*u)),i.length/3-1}function c(r,t,n,l=kt){for(let s=0;s<2;s++){let u=s*1.571,p=f(N(r,u,-n),l,.61);f(N(r,u,n),l,.82),f(N(t,u,-n*.74),l,.84),f(N(t,u,n*.74),l,1.3),h.push(p,p+1,p+2,p+1,p+3,p+2)}}function m(r,t,n,l,s,u,p=1,b=.3){let v=N(r,t,n*.56,l*.6+n*b),x=f(r,u,p*.59);f(N(v,t+1.57,-s,-s*.31),u,p*.79),f(N(v,t+1.57,.1*s,.14*s),u,p*1.36),f(N(v,t+1.57,s,-s*.52),u,p*.56),f(N(r,t,n,l),u,p*1.05),h.push(x,x+1,x+2,x,x+2,x+3,x+1,x+2,x+4,x+2,x+3,x+4)}function d(r,t,n){let l=N(st,r,t*.42,n*.8),s=N(st,r,t,n);c(st,l,.003),c(l,s,.002);let u=ft(kt,Ht,e());for(let p=0;p<6;p++){let b=ft(l,s,p*.159);for(let v of[-1,1]){let x=1-p*.13,w=r+v*(1.1-.08*p),T=N(b,w,.075*x,.028*x),k=ft(b,T,.5),y=f(b,u,.77);f(N(k,w+1.57,-.01*x,.006),u,1.26),f(N(k,w+1.57,.01*x,-.001),u,.69),f(T,u,1.43),h.push(y,y+1,y+2,y+1,y+2,y+3)}}m(s,r,.041,.01,.011,u)}if(a==="rowan"){for(let r=0;r<5;r++)d(r*ht,.092+.137*e(),.15+.16*e());for(let r=0;r<6;r++)m(st,1+r*ht,.12+.08*e(),.04+.085*e(),.009,kt,.82,.17)}if(a==="lupine"){let r=N(st,.82,.049,.333),t=N(r,.6,.054,.369);c(st,r,.006),c(r,t,.004);for(let l=0;l<7;l++){let s=l*ht,u=ft(st,r,.23+l*.127),p=N(u,s,.088+.075*e(),.1+.067*e());c(u,p,.0032,Ht);for(let b=0;b<7;b++){let v=b*xt/7+s;m(p,v,.065+.038*e(),.024+.034*Math.sin(v-s)+.012*e(),.014,Ht,.76+.51*e())}}let n=ft([.18,.117,.35],[.178,.194,.423],e());for(let l=0;l<47;l++){let s=l/47,u=l*ht,p=ft(r,t,.43+.57*s),b=1.07-.71*s*s,v=.77+.34*e(),x=ft(n,[.53,.5,.67],s*s),w=N(p,u,.012*b,-.004),T=f(p,x,.44);f(N(w,u+1.57,-.012*b,.006),x,v),f(N(w,u+1.57,.012*b,.006),x,v*.74),f(N(p,u,.014*b,.024*b),x,1.48*v),f(N(w,u,.013*b,.009),[.616,.59,.71],v),f(N(p,u,.022*b,-.007),x,.49),h.push(T,T+1,T+2,T+1,T+2,T+3,T+1,T+4,T+5,T+2,T+4,T+5,T+1,T+2,T+4)}}if(a==="daisy"){d(.68,.16,.22),d(4.02,.15,.27);for(let r=0;r<3;r++){let t=ht*r,n=N(st,t,.055+.123*e(),.384+.201*e());c(st,n,.0028);for(let p=0;p<3;p++)m(ft(st,n,.34+p*.154),p*ht+t,.052,.047,.011,kt);let l=f(N(n,t,0,.006),[.61,.344,.041],1),s=xt*e(),u=[.77,.755,.67];for(let p=0;p<9;p++){let b=s+p*xt/9,v=.008*Math.sin(b-t),x=N(n,b,.005,v*.26),w=N(n,b,.019+.006*e(),v+.003),T=f(x,u,.65);f(N(w,b+1.57,-.005),u,.78),f(N(w,b+1.57,.005,.002),u,1);let k=f(x,ke,1);f(N(n,b+xt/9,.005,.002*Math.sin(b+xt/9-t)),ke,1),h.push(T,T+1,T+2,l,k,k+1)}}}if(a==="oats"){let r=ft([.19,.135,.046],[.42,.322,.149],e());for(let t=0;t<3;t++){let n=ht*t,l=N(st,n,.021+.06*e(),.234+.166*e()),s=N(l,n,.038+.086*e(),.134+.097*e()),u=N(s,n,.068,.131);c(st,l,.003),c(l,s,.0026,r),c(s,u,.0023,r);for(let p=0;p<10;p++){let b=n+p*ht,v=ft(s,u,p*.105),x=N(v,b,.009+.023*e(),.034+.016*e()),w=f(v,r,.69);f(N(x,b+1.57,-.003,-.019),r,1.36),f(N(x,b+1.57,.002,-.012),r,1),f(x,r,1.23),h.push(w,w+1,w+2,w+1,w+2,w+3)}}for(let t=0;t<13;t++){let n=t*ht,l=e()<.25?r:kt,s=N(st,n,.029+.044*e(),.115+.126*e()),u=N(s,n,.039+.085*e(),.15-.23*e()),p=f(N(st,n+1.57,-.009),l,.25);f(N(st,n+1.57,.009),l,.39),f(N(s,n+1.57,-.006),l,1.34),f(N(s,n+1.57,.006),l,.82),f(u,l,1.07),h.push(p,p+1,p+2,p+1,p+2,p+3,p+2,p+3,p+4)}}let g=new tt.BufferGeometry;return g.setAttribute("position",new tt.Float32BufferAttribute(i,3)),g.setAttribute("color",new tt.Float32BufferAttribute(o,3)),g.setIndex(h),g}function ze(a,e){let i=1853169,o=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,h={lupine:[],daisy:[],oats:[],rowan:[]},f=e.rocks.filter(([n,l])=>n>-27&&n<34&&l>-4&&l<35);function c(n,l,s,u,p,b){let v=o()*xt;for(let x=0;x<u;x++){let w=v+x*ht+o()*.82,T=p*Math.sqrt(x/u),k=l+T*Math.cos(w),y=s+T*Math.sin(w),V=e.height(k,y);if(V-e.water(k)<.166||Math.hypot(k,y)<.68||Math.hypot(k+4,y-16.25)<.48||f.some(([D,M,z])=>(D-k)**2+(M-y)**2<z*z*1.29))continue;let U=b*(.68+.51*o())*(1-.18*T/p);y>4.5&&n!=="rowan"||h[n].push([k,V,-y,y>4.5?U*.68:U])}}for(let[n,l,s]of[[-10.68,18.64,1.13],[-9.93,19.46,.98],[-8.4,14.77,.94],[-3.2,19.2,.85],[.41,17.98,1.04],[1,18.33,.97],[4.1,14.4,.89],[-8.8,8.12,.89],[-13.8,9.7,.81],[4.81,4.42,.67],[9.4,6.5,.72],[12.3,27.6,.92],[7.3,29.04,.95],[5.28,26.32,.95],[-21.1,2.7,.8],[-12,2.31,.72]])c("lupine",n,l,3+Math.floor(3*o()),.46,s),c("rowan",n-.23,l+.24,4,.71,.96*s),c("oats",n+.26,l-.21,5,.64,s);for(let[n,l]of[[-12.4,17.39],[-11.6,15.3],[-8.9,18.9],[-6,15.4],[-.32,15.92],[1.25,17.35],[2.79,1.12],[4.4,2.02],[5.83,.48],[10.53,1.4],[-12,-.18],[-21,1.3]])c("daisy",n,l,4,.43,l<3?.54:1.03),c("rowan",n,l,5,.6,l<3?.54:1.03);for(let[n,l,s]of f)if(!(l<-.94))for(let u=0;u<3;u++){let p=.11+o()*3,b=1.35*s+.16,v=n+b*Math.cos(p),x=l+b*Math.sin(p);c(u?"rowan":"oats",v,x,5,.46,.52+.43*o())}for(let n=0;n<92;n++){let l=o()*28-16,s=n<39?13.7+o()*7.9:o()*26+4;n%4===0&&c("daisy",l,s,4,.65,.96),c("oats",l,s,5,.94,.84+.47*o()),n%2&&c("rowan",l,s,4,.74,1.12)}for(let n=0;n<68;n++){let l=n<32?o()*14-1:o()*37-21,s=.37+o()**1.48*5.16,u=.24+.41*o()+.066*s;c(n%3?"rowan":"oats",l,s,3,.31,u)}let m={value:0},d=new tt.MeshBasicMaterial({vertexColors:!0,side:tt.DoubleSide});d.customProgramCacheKey=()=>"krossaBotany",d.onBeforeCompile=n=>{n.uniforms.meadowTime=m,n.vertexShader=`uniform float meadowTime;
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
    `)};let g=new tt.Matrix4,r=new tt.Color,t=new tt.Group;t.name="Krossá / riparian flora";for(let[n,l]of Object.entries(h))for(let s=0;s<3;s++){let u=l.filter((b,v)=>v%3===s);if(!u.length)continue;let p=new tt.InstancedMesh(Ao(n,o),d,u.length);p.name="Krossá / "+n,u.forEach(([b,v,x,w],T)=>{let k=xt*o(),y=w*(.88+.39*o()),V=y*Math.cos(k),U=y*Math.sin(k);g.set(V,0,U,b,0,w,0,v,-U,0,V,x,0,0,0,1),p.setMatrixAt(T,g);let D=.69+.52*o();r.setRGB(D*(.77+.52*o()),D,D*(.83+.28*o())),x<-4.5&&r.multiply(new tt.Color(.85,.6,.27)),p.setColorAt(T,r)}),t.add(p)}return a.add(t),(n,l)=>{m.value=n;let s=l.position;t.visible=Math.abs(s.x)<65&&Math.abs(s.z+13)<53&&s.y<38}}var Q=it(require("three"));async function De(a,e){let i=44369,o=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,{sin:h,cos:f,min:c,max:m}=Math;function d(p){let b=[],v=[],x=[],w=6+p,T=Array.from({length:w},()=>.76+o()*.36);for(let y=0;y<2;y++)for(let V=0;V<w;V++){let U=V*2*Math.PI/w+.09*o()+.11*y,D=T[V]*(y?.69+o()*.22:1);b.push(D*f(U),y?.31+.12*h(U)+.12*o():-.22,-D*h(U));let M=y?.67+o()*.41:.18;v.push(M,M,M);let z=(V+1)%w;y&&x.push(V,z,V+w,z,z+w,V+w,V+w,z+w,w*2)}b.push(-.07,.54,.019),v.push(1.23,1.24,1.25);let k=new Q.BufferGeometry;return k.setAttribute("position",new Q.Float32BufferAttribute(b,3)),k.setAttribute("color",new Q.Float32BufferAttribute(v,3)),k.setIndex(x),k.computeVertexNormals(),k}let g=[d(0),d(1),d(2)],r=new Q.MeshPhongMaterial({vertexColors:!0,shininess:32,specular:2304560});r.onBeforeCompile=p=>{p.uniforms.gravel={value:e.gritTexture},p.vertexShader=`varying vec3 stonePoint;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
stonePoint=(instanceMatrix*vec4(position,1.)).xyz;`),p.fragmentShader=`varying vec3 stonePoint; uniform sampler2D gravel;
`+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=.57+1.13*smoothstep(.03,.29,texture2D(gravel,(stonePoint.xz+stonePoint.y*.51)*5.6).r);`)};let t=new Q.MeshBasicMaterial({color:198667,transparent:!0,opacity:.63,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});t.onBeforeCompile=p=>{p.vertexShader=`varying vec2 pShadow;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pShadow=uv*2.-1.;`),p.fragmentShader=`varying vec2 pShadow;
`+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a*=1.-smoothstep(.10,.93,dot(pShadow,pShadow));`)};let n=new Q.PlaneGeometry(3.63,3.36);n.rotateX(-Math.PI/2);let l=[],s=new Q.Matrix4,u=new Q.Color;for(let p=-32;p<40;p+=4){e.busy()&&await e.breathe();let b=[],v=[],[x,w]=e.bank(p+2);for(let y=0;y<22;y++)v.push([p+o()*4,x+w+o()*5,.084+o()*.45]);for(let y=0;y<6700;y++){let[V,U,D]=v[y%v.length],M=p+4*o(),z=x+w-1.8+7.2*o();if(y>3750){let Z=o()*6.283,j=D*Math.sqrt(o());M=V+j*f(Z),z=U+.64*j*h(Z)}let A=e.height(M,z),S=A-e.water(M);if(S<-.065||S>.755||e.cover(M,z)>.23)continue;let C=.41+.26*h(1.8*M-7*z+.6*h(4*M))+.13*h(16*M+10*z)+.12*f(.5*M+3*z);if(y<3750&&o()>.56+C)continue;let B=(.0058+o()**3*.029)*(.77+.87*C),_=(o()-.5)*2.1+.28*h(.3*M+z),F=.47+.51*o(),L=.43+.74*o(),P=B*f(_),G=B*h(_),I=(.015+.093*o()**2.45)*(S<.12?.64:1);b.push({x:M,y:z,z:A,s:B,q:F,v:L,a0:P,a1:G,lum:I})}let T=new Q.InstancedMesh(g[(p+32)/4%3],r,b.length),k=new Q.InstancedMesh(n,t,b.length);b.forEach(({x:y,y:V,z:U,s:D,q:M,v:z,a0:A,a1:S,lum:C},B)=>{s.set(A,0,S*M,y,0,D*z,0,U-6e-4,-S,0,A*M,-V,0,0,0,1),T.setMatrixAt(B,s);let _=o();T.setColorAt(B,u.setRGB(C*(.79+.45*_),C*(.95+.06*_),C*(1.14-.24*_))),s.setPosition(y-D*.14,U+.0024,-V+D*.15),k.setMatrixAt(B,s)}),a.add(T,k),l.push({x:p+2,y:x+w+2,pebbles:T,contact:k})}i=109774;for(let p=-160;p<440;p+=32){e.busy()&&await e.breathe();let b=new Map,v=p>=288&&p<=384?1350:420;for(let x=0;x<v;x++){let w=p+o()*32,[T,k]=e.bank(w),y=T+(o()-.5)*2.39*k,V=e.height(w,y)-e.water(w);if(V<-.13||V>1.18||e.cover(w,y)>.28||w>405||Math.abs(w)<44&&y>-14)continue;let U=Math.floor(y/32);b.has(U)||b.set(U,[]);let D=b.get(U),M=1.3+o()*6.5,z=.045+.173*o()**2,[A]=e.bank(w+3),S=(A-T)/3+(o()-.5)*.44;for(let C=0;C<32;C++){let B=o()**1.8,_=B*M,F=w-_,L=y-S*_+(o()+o()-1)*(.53+B*.89),P=(.028+z*o()**2)*(1.24-.68*B),G=e.height(F,L),I=G-e.water(F);if(I<-.37*P||I>1.45||e.cover(F,L)>.31)continue;let Z=Math.atan(S)+(o()-.5)*2.47,j=.54+.47*o(),q=.53+.88*o(),O=P*f(Z),K=P*h(Z),$=.5*(e.height(F+P,L)-e.height(F-P,L)),ot=.5*(e.height(F,L+P)-e.height(F,L-P)),ct=($*O+ot*K)/P,bt=($*K-ot*O)*j/P;s.set(O,0,K*j,F,ct,P*q,bt,G-.038*P,-K,0,O*j,-L,0,0,0,1);let et=(.025+.134*o()**2)*(I<.085?.54:1),Mt=o();F>45&&P>.087&&I<.09&&(e.riffles??(e.riffles=[])).push([F,L,.82*P]),D.push([s.clone(),u.setRGB(et*(.79+Mt*.51),et,et*(1.17-.38*Mt)).clone()])}}for(let[x,w]of b){if(!w.length)continue;let T=new Q.InstancedMesh(g[Math.floor(o()*3)],r,w.length),k=new Q.InstancedMesh(n,t,w.length);for(let y=0;y<w.length;y++){let[V,U]=w[y];T.setMatrixAt(y,V),T.setColorAt(y,U),V.elements[13]+=.006,k.setMatrixAt(y,V)}a.add(T,k),l.push({x:p+12,y:x*32+16,pebbles:T,contact:k,bar:!0})}}return(p,b)=>{let v=b.position;for(let x of l){let w=Math.hypot(x.x-v.x,x.y+v.z,v.y);x.pebbles.visible=w<(x.bar?95:31),x.contact.visible=w<(x.bar?66:16)}}}var J=it(require("three")),So=`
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
}`;function Ae(a,e,i){let o=new J.WebGLRenderTarget(1,1,{samples:Math.min(4,a.capabilities.maxSamples),depthTexture:new J.DepthTexture(1,1,J.UnsignedIntType),colorSpace:J.SRGBColorSpace,depthBuffer:!0}),h=new J.Scene,f=new J.OrthographicCamera(-1,1,1,-1,0,2),c={solar:{value:1},source:{value:o.texture},depth:{value:o.depthTexture},pixel:{value:new J.Vector2},focus:{value:0},invScale:{value:new J.Vector2},zNear:{value:1},zFar:{value:1e4}},m=new J.ShaderMaterial({depthTest:!1,depthWrite:!1,uniforms:c,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:So}),d=new J.Mesh(new J.PlaneGeometry(2,2),m);return d.frustumCulled=!1,h.add(d),(g,r,t=12)=>{if(c.solar.value=Math.sin((t-6)*Math.PI/12),c.focus.value=r,!g){a.render(e,i);return}let{width:n,height:l}=a.domElement;(n!==o.width||l!==o.height)&&o.setSize(n,l),c.pixel.value.set(1/n,1/l),c.invScale.value.set(1/i.projectionMatrix.elements[0],1/i.projectionMatrix.elements[5]),c.zNear.value=i.near,c.zFar.value=i.far,a.setRenderTarget(o),a.render(e,i),a.setRenderTarget(null),a.render(h,f)}}var Fe=[[0,"草甸启程"],[6,"溯河而上"],[22,"双瀑环绕"],[37,"雪峰入云"],[52,"俯瞰河洲"],[64,"重返水面"],[75,"贴水入谷"],[88,"轻返草坡"]],Be=[[0,-43,-30,.82,.9,5.3,57],[5,-34,-29,.8,.8,5.3,55],[9,-27,-22,1.26,3.4,4.1,56],[13,-21,-7,2.24,10.6,2.4,61],[17,-17,7,2.98,13.5,.4,63],[21,-14,16.7,2.29,4,1.8,59],[24,-9.6,18.7,2.09,-1.4,1.5,59],[27,1,17.9,3.38,-9.2,2.1,64],[31,44,10.5,7.6,-10,2.1,67],[35,141,-3,13.3,-8.8,1.4,67],[39,260,-8,13.2,-12.8,1.6,63],[43,335,-14,10.5,-24.2,5.1,64],[47,352,-30,11.5,-19.1,7.1,65],[51,362,-47,13.4,-2.5,6.6,70],[54,362,-59,17.7,11.4,2.1,71],[58,350,-70,33.4,19,-10,68],[62,325,-74,56,15,-14.3,69],[67,200,-57,96,6,-7.1,71],[73,-91,9,145,-3.6,-3.85,70],[78,-339,62,170,-3.7,-4.1,64],[81,-401,68,159,-3.3,-4.7,62],[85,-330,34,103,-4.4,-6.3,64],[89,-181,-6,45,-5.4,-5,65],[92,-91,-25,13.1,-1.6,-1.7,62],[94,-57,-29,3.9,-.2,2.5,60],[96,-43,-30,.82,.9,5.3,57]],vt=Be.at(-1)[0],Fo=21,ut=Be.slice(0,-1).map(([a,...e])=>[(vt+a-Fo)%vt,...e]).sort((a,e)=>a[0]-e[0]);ut.push([vt,...ut[0].slice(1)]);var _t=ut.length-1;function Bo(a,e){let i=ut[a?a-1:_t-1],o=ut[a],h=ut[a<_t?a+1:1],f=o[0]-i[0]+(a?0:vt),c=h[0]-o[0]+(a<_t?0:vt),m=(o[e]-i[e])/f,d=(h[e]-o[e])/c;return m*d<=0?0:3*(f+c)/((2*c+f)/m+(c+2*f)/d)}var Se=ut.map((a,e)=>a.map((i,o)=>o?Bo(e,o):1));function Ue(a,e){let i=0;for(;i<_t-1&&a>=ut[i+1][0];)i++;let o=ut[i],h=ut[i+1],f=h[0]-o[0],c=Math.max(0,Math.min(1,(a-o[0])/f)),m=c*c*(3-2*c);function d(t){return o[t]+m*(h[t]-o[t])+f*c*(1-c)*((1-c)*Se[i][t]-c*Se[i+1][t])}let g=Math.PI/180,r=Math.max(.89,Math.min(1.95,e));return{x:d(1),y:d(2),z:d(3),yaw:d(4)*g,pitch:d(5)*g,fov:2*Math.atan(Math.tan(d(6)*.5*g)/r)/g}}async function _e(a,e,i,o){let h=await fetch(e.url,{signal:i});if(!h.ok||!h.body)throw Error(a+" HTTP "+h.status);let f=h.body.pipeThrough(new TransformStream({transform(g,r){o(g.length),r.enqueue(g)}}));a.endsWith(".bin")&&(f=f.pipeThrough(new DecompressionStream("gzip")));let c=new Uint8Array(await new Response(f).arrayBuffer());if(c.length!==e.raw)throw Error("Incomplete asset "+a);if(a==="ground.bin"){let g=new Uint8Array(c.length),r=c.length/4;for(let t=0;t<g.length;t++)g[t]=c[t%4*r+(t>>>2)]+(t<4?0:g[t-4]);return g}if(!a.endsWith(".webp"))return c;let m=new Image,d=URL.createObjectURL(new Blob([c],{type:"image/webp"}));try{return m.src=d,await m.decode(),m}finally{URL.revokeObjectURL(d)}}var Pt=[[-12.94,18.22,1.01,.032,-.113,.683,"草叶近景"],[13.08,-1.17,.826,-.1,-.132,.682,"黑石水线"],[-26.82,-25.92,.82,.055,-.082,.702,"冰河浅滩"],[-10.8,-10.9,5.05,1.328,-.039,.337,"风过草坡"],[352,-30,7.3,-.333,.124,.634,"双瀑潭"],[104,-18,74,-.103,.079,.454,"云中雪峰"]];function Pe(a){let{abs:e}=Math,i=new Map;for(let[h,f,c]of a.rocks)for(let m=Math.floor((h-c-.22)/5);m<=Math.floor((h+c+.22)/5);m++)for(let d=Math.floor((f-c-.22)/5);d<=Math.floor((f+c+.22)/5);d++){let g=m*1e4+d;i.has(g)||i.set(g,[]),i.get(g).push([h,f,(c+.21)**2])}function o(h,f,c){if(e(h)>4700||e(f)>4400)return null;let m=a.height(h,f);if(c!==void 0&&e(m-c)>.24||a.water(h)-m>.42)return null;let d=i.get(Math.floor(h/5)*1e4+Math.floor(f/5));if(d){for(let[g,r,t]of d)if((g-h)**2+(r-f)**2<t)return null}return m}return o}var Ct={"ground.bin":{raw:19899068,size:11713983},"scan.bin":{raw:270900,size:239336},"hiker.bin":{raw:392032,size:288651},"moss.webp":{raw:266196,size:266196},"cliff.webp":{raw:548262,size:548262},"grit.webp":{raw:297494,size:297494},"mossNormal.webp":{raw:604164,size:604164},"cliffNormal.webp":{raw:551250,size:551250},"gritNormal.webp":{raw:540760,size:540760},"sky.webp":{raw:21996,size:21996},"cameras.json":{raw:249,size:249}};var{cos:jt,sin:zt,atan2:Ce,hypot:Vt,abs:je}=Math,{clamp:gt,damp:_o}=Y.MathUtils,$t=["隔水黑岸","草甸望谷","分汊河洲","贴水双瀑","坡上回眸",...Pt.map(a=>a[6])];async function Po(a,e,i,o=!1){let h={},f=new AbortController,c=Object.values(Ct).reduce((j,q)=>j+q.size,0),m=0,d,g=-1;function r(j){m+=j,clearTimeout(d),d=setTimeout(()=>f.abort(),48e3);let q=Math.floor(m*100/c);q!==g&&(g=q,i("正在载入冰岛河谷　"+q+"%"))}try{r(0),await Promise.all(Object.keys(Ct).map(async j=>{h[j]=await _e(j,{url:e[j],...Ct[j]},f.signal,r)}))}finally{clearTimeout(d),f.abort()}i("正在铺设河床、岩壁与草甸");let t={};for(let j of["sky","moss","cliff","grit","mossNormal","cliffNormal","gritNormal"]){let q=t[j]=new Y.Texture(h[j+".webp"]);q.wrapS=Y.RepeatWrapping,q.wrapT=j==="sky"?Y.ClampToEdgeWrapping:Y.RepeatWrapping,q.colorSpace=j.endsWith("Normal")?Y.NoColorSpace:Y.SRGBColorSpace,q.anisotropy=j==="sky"?1:4,q.needsUpdate=!0}let n=JSON.parse(new TextDecoder().decode(h["cameras.json"])),l=fe(h["ground.bin"]);Object.assign(l,{scan:h["scan.bin"],cliffTexture:t.cliff,gritTexture:t.grit,cliffNormal:t.cliffNormal,gritNormal:t.gritNormal});let s=new Y.Scene,u=new Y.PerspectiveCamera(50,1,.12,14600);s.background=new Y.Color(13359840),s.fog=new Y.FogExp2(11779782,179e-6);let p=new Y.DirectionalLight(16773589,1.7);p.position.set(.76,.79,-.65),s.add(p,new Y.HemisphereLight(15398143,9668217,1.8));let b=0;l.busy=()=>o&&performance.now()>b,l.breathe=async()=>{globalThis.scheduler?.yield?await globalThis.scheduler.yield():await new Promise(j=>setTimeout(j,0)),b=performance.now()+9};let v=[];for(let j of[Te,ze,De,he,be])await new Promise(q=>setTimeout(q,0)),v.push(await j(s,l,t));let x=Ae(a,s,u),w=Me(s,l,h),T=Pe(l);for(let j of Object.keys(h))delete h[j];if(w(-1),o&&a.compileAsync){let j=a.getRenderTarget(),q=new Y.WebGLRenderTarget(4,4,{colorSpace:Y.SRGBColorSpace}),O;try{a.setRenderTarget(q),O=a.compileAsync(s,u).catch(()=>{})}finally{a.setRenderTarget(j),q.dispose()}let K=new Set(Object.values(t));s.traverse($=>{for(let ot of Object.values($.material?.uniforms||{}))ot.value?.isTexture&&ot.value.image&&!ot.value.isRenderTargetTexture&&K.add(ot.value)});for(let $ of K)await l.breathe(),a.initTexture($);await O}let k=0,y=0,V=0,U=0,D=0,M=!1,z=!1,A=0,S=-1,C="",B=56,_=new Y.Vector2;function F(j){return j<5?2*Math.atan(18/n[j][2]/gt(u.aspect,1.04,2.37))*180/Math.PI:(u.aspect<1?73:59)*Pt[j-5][5]}function L(j){if($t[j]){if(M=!0,z=!1,S=j,C=$t[j],A=0,j<5){let[q,O]=n[j];[k,y,V]=q,U=Ce(O[1]-y,O[0]-k),D=Ce(O[2]-V,Vt(O[0]-k,O[1]-y)),w(j)}else{let[q,O,K,$,ot]=Pt[j-5];k=q,y=O,V=Math.max(l.height(k,y),l.water(k))+K,U=$,D=ot,w(j===8?2:-1)}B=F(j)}}function P(){M=z=!1,S=-1,A=0,w(-1)}function G(){M||(M=!0,B=u.fov)}function I(){if(G(),z)return z=!1,!0;for(let j of[0,.65,1.5,3,6,12,24,46,80,120,160,230,320])for(let q=0;q<(j?24:1);q++){let O=k+jt(q*Math.PI/12)*j,K=y+zt(q*Math.PI/12)*j,$=T(O,K);if($!=null)return k=O,y=K,V=$+1.63,A=0,z=!0,S=-1,w(-1),B=u.aspect<1?73:59,D=gt(D,-.22,.22),!0}return!1}function Z(j,q,O){let{keys:K,dx:$,dy:ot,dt:ct,pulse:bt}=O,et=lt=>+K.has(lt);a.getDrawingBufferSize(_),u.aspect=_.x/_.y;let Mt=0;if(M){U+=$+ct*(et("ArrowLeft")-et("ArrowRight")),D=gt(D+ot+.88*ct*(et("ArrowUp")-et("ArrowDown")),-1.52,1.52);let lt=et("KeyW")-et("KeyS")+bt,wt=et("KeyD")-et("KeyA"),Dt=et("KeyE")-et("KeyQ"),At=Vt(lt,wt,Dt),Lt=et("ShiftLeft")||et("ShiftRight");if(At>.001){S>=0&&(w(-1),S=-1);let St=z?2.25:gt(4+.38*(V-l.height(k,y)),4,76);St*=ct*(Lt?3:1)/Math.max(1,At);let Jt=lt*(z?1:jt(D)),qt=St*(Jt*jt(U)+wt*zt(U)),Gt=St*(Jt*zt(U)-wt*jt(U));if(z){let It=Math.max(1,Math.ceil(Vt(qt,Gt)/.12)),Qt=qt/It,te=Gt/It,Ve=k,Le=y;for(let ee=0;ee<It;ee++){let qe=l.height(k,y);for(let[Rt,Nt]of[[Qt,te],[Qt,0],[0,te]])if(!(je(Rt)+je(Nt)<1e-7||T(k+Rt,y+Nt,qe)==null)){k+=Rt,y+=Nt;break}}A+=Vt(k-Ve,y-Le)*4.4,Mt=.018*zt(A)}else k=gt(k+qt,-4700,4700),y=gt(y+Gt,-4400,4400),V=gt(V+St*(Dt+zt(D)*lt),Math.max(l.height(k,y)+1.16,l.water(k)+.62),1880)}z&&(V=_o(V,l.height(k,y)+1.63,14,ct)),S<0&&(C=z?"河谷徒步":"河谷飞行"),u.fov=S>=0?F(S):B}else{let lt=(q+vt)%vt,wt=Ue(lt,u.aspect);({x:k,y,z:V,yaw:U,pitch:D}=wt),u.fov=wt.fov,C=Fe.reduce((Dt,[At,Lt])=>lt>=At?Lt:Dt,"")}u.position.set(k,V+Mt,-y),u.rotation.set(D,U-Math.PI/2,0,"YXZ"),u.near=gt((V-l.height(k,y))*.012,.105,1.7),u.updateProjectionMatrix();for(let lt of v)lt(j,u);return x(!0,S===5?2.35:S===6?2.64:0,O.hour),"克罗萨　·　"+C}return{draw:Z,resume:P,take:G,look:L,names:$t,walkMode:I,get walking(){return z},get manual(){return M}}}

return module.exports.krossa;}