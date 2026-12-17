/* Diagrams in real dimension 3. The real curves and patches encode complex
   dimensions, not an embedding of the underlying complex varieties in R^3.
   The volume, exceptional set and fibre map share a single camera. */
(() => {
'use strict';
const {sin,cos,abs,min,max,PI,sqrt,hypot}=Math, tau=2*PI;
const clamp=(t,a=0,b=1)=>min(b,max(a,t));
const ease=t=>(t=clamp(t),t*t*t*(10+t*(-15+6*t)));
const mix=(a,b,t)=>a+t*(b-a);
const norm=([x,y,z])=>{const l=hypot(x,y,z)||1;return [x/l,y/l,z/l]};
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
const cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u];
const mult=(q,t)=>q.map(x=>x*t);
const color=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255);
const active=new WeakMap();

// A warped ball, parametrized over a perturbed disk. The map to the base
// is explicit, (u,v,w) -> (u,v,0), not a scaling of the projected picture.
function point(u,v,w,mori=false,extent=1){
 const r=1+.162*(u*u*u-3*u*v*v)+.068*(v*v-u*u)+.04*u*v;
 const x=1.42*u*r+.11*v*v+.12*v-.033;
 const y=1.065*v*r+.12*u*u-.055;
 const h=.176*sin(3.6*u+.5*v)-.117*cos(4.8*v-1.7*u)+.13*(v*v-u*u);
 const l=w*(.98+.18*sin(3.6*u-.8*v)+.105*cos(4.7*v+.5*u));
 if(!mori)return [x+.15*l*(.8+v),y+.12*l*(u-.32),.70*h+1.045*l+.095];
 // Shear the threefold and the base together. The GPU linearly interpolates
 // the two embeddings, so do the same in the canvas overlay and fallback.
 const z=1.5*h, top=z+.84*l;
 const sx=z=>.235*sin(3.68*z);
 const sy=z=>.155*(cos(3.35*z)-1);
 return [x+mix(sx(z),.13*l*(.9+v)+sx(top),extent),
         y+mix(sy(z),.12*l*(u-.5)+sy(top),extent),mix(z,top,extent)];
}
function shell(a,b,mori,q=1){
 const t=cos(b);return point(t*cos(a),t*sin(a),sin(b),mori,q);
}
function surface(a,r,q=1){
 const u=r*cos(a),v=r*sin(a),f=1+.085*sin(a*3+.41)*r*r; q*=.952;
 return [q*.812*u*f,q*.666*v*f,
  q*(.282*(u*u-v*v)+.105*sin(u*3.1-v*.9)-.076*v+.022)];
}
function base(a,r){return point(r*cos(a),r*sin(a),0,true)}
function curve(a,plus){
 const u=cos(a),v=sin(a),d=sin(2*a);
 return plus ? [.195*u+.195*v,.578*u-.145*v,-.32*u+.086*v+.073*d]
 : [.801*u+.155*v,-.085*u+.334*v,.306*u-.135*v+.108*d];
}
const VS=[
 '#version 300 es',
 'precision highp float;',
 'layout(location=0) in vec3 start;',
 'layout(location=1) in vec3 travel;',
 'layout(location=2) in vec3 normal0;',
 'layout(location=3) in vec3 normal1;',
 'layout(location=4) in vec2 uv;',
 'uniform vec4 cam; uniform vec3 placement; uniform float phase;',
 'out vec3 normal; out vec2 lattice; out vec3 coord;',
 'vec3 rotate(vec3 p){',
 ' float u=cam.y*p.x+cam.x*p.y;',
 ' return vec3(cam.x*p.x-cam.y*p.y,cam.z*p.z-cam.w*u,cam.w*p.z+cam.z*u);',
 '}',
 'void main(){',
 ' coord=rotate(start+phase*travel);',
 ' normal=rotate(mix(normal0,normal1,phase));',
 ' lattice=uv;',
 ' gl_Position=vec4(coord.xy*placement.xy+vec2(0.,placement.z),-.19*coord.z,1);',
 '}'
].join('\n');
const FS=[
 '#version 300 es',
 'precision highp float;',
 'in vec3 normal; in vec2 lattice; in vec3 coord;',
 'uniform float intensity,night;',
 'uniform int material;',
 'uniform vec3 tint[5]; uniform vec3 ore[4];',
 'out vec4 pixel;',
 'float stroke(float x, float w){',
 ' float a=max(fwidth(x),.000001);',
 ' float edge=abs(fract(x+.5)-.5)/a;',
 ' return (1.-smoothstep(w-.48,w+.58,edge))*(1.-smoothstep(.25,.77,a));',
 '}',
 'void main(){',
 ' vec3 n=normalize(normal); float nz=abs(n.z);',
 ' float facing=gl_FrontFacing?1.:0.;',
 ' if(n.z<0.)n=-n;',
 ' vec3 key=normalize(vec3(-.48,.72,.63));',
 ' vec3 halfv=normalize(key+vec3(0.,0.,1.));',
 ' float lit=clamp(.53+.50*dot(n,key)+.042*coord.y,0.,1.);',
 ' float halo=pow(max(0.,1.-nz),2.3);',
 ' float sheen=pow(max(0.,dot(n,halfv)),44.);',
 ' vec3 blue=mix(mix(tint[0],tint[2],smoothstep(0.,.8,lit)),tint[4],smoothstep(.73,1.,lit));',
 ' if(material==0){',
 '  float lines=max(stroke(22.*lattice.x,.50),stroke(16.*lattice.y,.47));',
 '  float ring=stroke(8.*lattice.y,.49);',
 '  float grid=max(lines*.63,ring);',
 '  vec3 c=mix(blue,tint[2],.42);',
 '  c=mix(c,mix(tint[0],tint[3],night),min(.79,.74*halo+.39*grid));',
 '  c=mix(c,tint[4],.4*sheen);',
 '  float alpha=.078+.045*facing+.115*(1.-lit)+.52*halo+.17*sheen;',
 '  alpha+=grid*(.094+.142*facing);',
 '  pixel=vec4(c,intensity*alpha);',
 ' }else{',
 '  float lines=max(stroke(8.*lattice.x,.48),stroke(8.*lattice.y,.48));',
 '  float edge=smoothstep(.981,1.,length(lattice));',
 '  vec3 c;',
 '  if(material==1){',
 '    c=mix(mix(ore[0],ore[1],smoothstep(0.,.61,lit)),ore[2],smoothstep(.42,1.,lit));',
 '    c=mix(c,ore[3],min(.89,.55*lines+sheen*.92));',
 '    c=mix(c,ore[0],edge*.76);',
 '  }else{',
 '    c=mix(blue,tint[2],.37);',
 '    c=mix(c,tint[4],.34*lines+.58*sheen);',
 '    c=mix(c,tint[0],edge*.7);',
 '  }',
 '  pixel=vec4(c,intensity*(.94+.06*lines));',
 ' }',
 '}'
].join('\n');
function renderGL(canvas,pal,metal,night,step){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,depth:false,stencil:false,
  preserveDrawingBuffer:false,premultipliedAlpha:true,powerPreference:'low-power'});
 if(!gl)return null;
 const release=[];
 const program=gl.createProgram();release.push(()=>gl.deleteProgram(program));
 function compile(type,src){
  const o=gl.createShader(type);gl.shaderSource(o,src);gl.compileShader(o);
  if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));
  gl.attachShader(program,o);gl.deleteShader(o);
 }
 compile(gl.VERTEX_SHADER,VS);compile(gl.FRAGMENT_SHADER,FS);gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 const U={};
 for(const name of ['cam','placement','phase','material','intensity','tint','ore','night'])
   U[name]=gl.getUniformLocation(program,name);
 gl.uniform3fv(U.tint,pal.surface.flatMap(color)); gl.uniform3fv(U.ore,metal.flatMap(color));
 gl.uniform1f(U.night,+night);
 gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 const mori=step===3;
 function mesh(material,N,M){
  const ball=material===0;
  const sample=(a,v,t)=>ball?shell(a,v,mori,mori?1-t:1):material===1?surface(a,v,1-t):base(a,v);
  // Smooth normals are computed on the 3D parametrisation, before projection.
  function normal(a,b,t){
   const d=.0001,v=ball?clamp(b,-PI/2+.0005,PI/2-.0005):max(.0005,b);
   const da=sub(sample(a+d,v,t),sample(a-d,v,t)),db=sub(sample(a,v+d,t),sample(a,v-d,t));
   // At r=0 the polar parameterization degenerates; normals use a limiting value.
   return norm(ball?cross(da,db):cross(db,da));
  }
  const V=new Float32Array((N+1)*(M+1)*14),I=new Uint16Array(N*M*6);
  let vi=0,ii=0;
  for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){
   const u=i/N,v=j/M,a=tau*u,b=ball?PI*(v-.5):v,p=sample(a,b,0),t=sub(sample(a,b,1),p);
   const n=normal(a,b,0),m=ball&&mori?normal(a,b,.996):n;
   const xy=ball?[u,v]:[cos(a)*v,sin(a)*v];
   V.set([...p,...t,...n,...m,...xy],vi);vi+=14;
   if(i<N&&j<M){
    const f=i+j*(N+1),r=f+N+1;
    I.set([f,f+1,r,r,f+1,r+1],ii);ii+=6;
   }
  }
  const vao=gl.createVertexArray(); gl.bindVertexArray(vao);
  const vb=gl.createBuffer(),ib=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,V,gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I,gl.STATIC_DRAW);
  for(let i=0;i<5;i++){
   gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,i===4?2:3,gl.FLOAT,false,56,12*i);
  }
  release.push(()=>{gl.deleteVertexArray(vao);gl.deleteBuffer(vb);gl.deleteBuffer(ib)});
  return (phase,opacity,pass=0)=>{
   if(opacity<.003)return;
   gl.bindVertexArray(vao);
   if(pass){gl.enable(gl.CULL_FACE);gl.cullFace(pass<0?gl.FRONT:gl.BACK)}
   else gl.disable(gl.CULL_FACE);
   gl.uniform1i(U.material,material); gl.uniform1f(U.intensity,opacity);
   gl.uniform1f(U.phase,phase); gl.drawElements(gl.TRIANGLES,I.length,gl.UNSIGNED_SHORT,0);
  };
 }
 const body=mesh(0,108,54),patch=step===1?mesh(1,86,30):mori?mesh(2,105,44):null;
 function draw(cam,place,t){
  gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT);
  gl.uniform4fv(U.cam,cam); gl.uniform3fv(U.placement,place);
  const strength=mori?1-ease((t-.50)/.49):1;
  body(t,strength,-1);
  if(step===1)patch(t,1-ease((t-.936)/.064));
  if(mori)patch(0,.33+.67*t);
  body(t,strength,1);
 }
 function close(){for(const f of release)f();gl.getExtension('WEBGL_lose_context')?.loseContext()}
 return {draw,close};
}

const actions={
 1:[['除子收缩','Divisorial contraction'],['X','Z']],
 2:[['翻转','Flip'],['X','Z','X^+']],
 3:[['森纤维化','Mori fibre space'],['X','A']]
};
function view(host,{step=0,lang=0,math,state}={}){
 active.get(host)?.();
 if(!actions[step])return ()=>{};
 const mori=step===3,flip=step===2;
 const pal=window.cqTheme.active,night=window.cqTheme.id==='night',plum=window.cqTheme.id==='plum';
 const {paper,ink,accent,surface:blues}=pal;
 const steel=plum?['#0d2559','#214d93','#609de3','#dbf4ff']:['#743213','#c35321','#f6a342','#fff2c8'];
 const other=plum?['#704016','#bb7317','#efb647','#fff1bb']:['#3b1950','#814878','#d082bf','#ffebf7'];
 const bg=night?blues[4]:blues[0],gold=night?steel[2]:steel[0];
 const [title,series]=actions[step];
 const description=title[+!!lang]+(lang?' · Drag to rotate, click to replay.':' · 拖动旋转，点击重播。');
 const ctrl=new AbortController(),on=(el,name,fn,opts={})=>el.addEventListener(name,fn,{...opts,signal:ctrl.signal});
 const root=document.createElement('div');root.className='mmp-viz';
 const tex=math||(s=>window.katex?.renderToString(s)||s);
 const arrows=['\\longrightarrow','\\longleftarrow'];
 const route=series.map((s,j)=>(j?'<span class="mm-via">'+tex(arrows[j-1])+'</span>':'')+
  '<span class="mm-target">'+tex(s)+'</span>').join('');
 root.innerHTML='<style>'+
 '.mmp-viz{position:relative;display:grid;width:100%;height:100%;isolation:isolate;grid-template-rows:minmax(0,1fr) auto;user-select:none;-webkit-user-select:none;color:var(--ink);overflow:hidden}'+
 '.mmp-viz .mm-pic{position:relative;min-height:0;cursor:grab;touch-action:none;-webkit-tap-highlight-color:transparent}'+
 '.mmp-viz .mm-pic:active{cursor:grabbing}'+
 '.mmp-viz .mm-pic canvas{position:absolute;display:block;inset:0;width:100%;height:100%;max-width:none}'+
 '.mmp-viz .mm-mat{position:absolute;inset:0;pointer-events:none}'+
 '.mmp-viz .mm-route{font-size:clamp(20px,min(2.2vw,4.4vh),32px);line-height:1.5;display:flex;align-items:center;gap:.45em;justify-content:center;min-height:1.8em;margin:0 auto .15em}'+
 '.mmp-viz .mm-route .katex{font-size:1em}'+
 '.mmp-viz .mm-via,.mmp-viz .mm-target{display:inline-flex;opacity:.47;color:var(--ink);transition:color .32s,opacity .32s}'+
 '.mmp-viz .mm-route .mm-now{color:var(--contrast);opacity:1}'+
 '.mmp-viz .mm-route .mm-past{opacity:.82}'+
 '.mmp-viz .mm-via.mm-now{color:var(--gold)}'+
 '@media(prefers-reduced-motion:reduce){.mmp-viz .mm-route span{transition:none}}'+
 '</style><div class="mm-pic"><div class="mm-mat"></div><canvas aria-hidden="true"></canvas><canvas role="img"></canvas></div>'+
 '<div aria-hidden="true" class="mm-route">'+route+'</div>';
 host.append(root);
 const area=root.querySelector('.mm-pic'),shade=root.querySelector('.mm-mat');
 const [stage,overlay]=area.querySelectorAll('canvas'),ctx=overlay.getContext('2d');
 const events=[...root.querySelector('.mm-route').children];
 area.title=description;overlay.setAttribute('aria-label',description);
 let gl=null,previousStage=-1;
 try{gl=renderGL(stage,pal,steel,night,step)}catch(e){console.warn('MMP · Canvas fallback',e.message)}
 const still=matchMedia('(prefers-reduced-motion: reduce)');
 let W=0,H=0,dpr=1,unit=1,s=1,project;
 let cam,placement,silhouette;
 const endpoints=[];
 for(let j=-9;j<=9;j++)for(let i=0;i<48;i++)endpoints.push(shell(tau*i/48,PI*j/18,mori));
 function camera(az,el){
  const ca=cos(az),sa=sin(az),cb=cos(el),sb=sin(el);
  cam=[ca,sa,cb,sb];
  let xmin=1e4,xmax=-1e4,ymin=1e4,ymax=-1e4;
  const coord=([x,y,z])=>[ca*x-sa*y,sb*(sa*x+ca*y)-cb*z,cb*(sa*x+ca*y)+sb*z];
  for(const v of endpoints){
   const [x,y]=coord(v);xmin=min(xmin,x);xmax=max(xmax,x);ymin=min(ymin,y);ymax=max(ymax,y);
  }
  // A fixed camera for each orientation keeps the fibres anchored while shrinking.
  s=min(.878*W/(2*max(-xmin,xmax)),.856*H/(ymax-ymin));
  const cy=.475*H-.5*s*(ymax+ymin);
  project=p=>{const [x,y,z]=coord(p);return [W*.5+s*x,cy+s*y,z]};
  placement=[2*s/W,2*s/H,1-2*cy/H];
  silhouette=[project([0,0,0])[0]+.5*s*(xmax+xmin),cy+s*ymax,s*(xmax-xmin),s*(ymax-ymin)];
 }
 function poly(q,end=false){
  ctx.beginPath();ctx.moveTo(q[0][0],q[0][1]);
  for(let j=1;j<q.length;j++)ctx.lineTo(q[j][0],q[j][1]);
  if(end)ctx.closePath();
 }
 function path(q,c,width=1,alpha=1,dash=false,end=false){
  if(alpha<=.001)return;
  poly(q,end);ctx.lineWidth=width*unit;ctx.globalAlpha=clamp(alpha);ctx.strokeStyle=c;
  if(dash)ctx.setLineDash([3*unit,4*unit]);ctx.stroke();
  if(dash)ctx.setLineDash([]);
 }
 function dot(p,r,c,a=1){
  if(r<=0||a<=0)return;
  ctx.beginPath();ctx.arc(p[0],p[1],r*unit,0,tau);ctx.fillStyle=c;ctx.globalAlpha=clamp(a);ctx.fill();
 }
 function spot(p,r=5,a=1,hue=steel){
  if(a<=.001)return;
  dot(p,r+1.65,hue[0],a*.61);dot(p,r+.85,paper,a);
  const q=r*unit,g=ctx.createRadialGradient(p[0]-.28*q,p[1]-.34*q,0,p[0],p[1],q);
  g.addColorStop(0,'#fffbf3');g.addColorStop(.25,hue[3]);g.addColorStop(.63,hue[2]);g.addColorStop(1,hue[0]);
  dot(p,r,g,a);
 }
 function range(n,fn){return Array.from({length:n+1},(_,i)=>fn(i/n))}
 function loop(fun,n=110){return range(n,u=>project(fun(tau*u)))}
 function rule(q,hue=steel,w=3,alpha=1){
  if(alpha<=.001)return;
  let xmin=Infinity,xmax=-Infinity,ymin=Infinity,ymax=-Infinity;
  for(const [x,y] of q){xmin=min(xmin,x);xmax=max(xmax,x);ymin=min(ymin,y);ymax=max(ymax,y)}
  const g=ctx.createLinearGradient(xmin,ymax,xmax,ymin);
  [hue[0],hue[2],hue[3],hue[2],hue[1],hue[2],hue[0]].forEach((c,i)=>g.addColorStop(i/6,c));
  path(q,paper,w+3,alpha*.65);path(q,hue[0],w+1.4,alpha);path(q,g,w,alpha);
 }
 function leader(p,text,dx,dy,a=1,c=ink){
  if(a<.001)return;
  const size=clamp(25*unit,16,min(36,H/7));
  const x=clamp(p[0]+dx*unit,size*.9,W-size*.9),y=clamp(p[1]+dy*unit,size*.8,H-size*.8);
  const side=x>=p[0]?1:-1;
  const q=[p,[x-1.24*size*side,y],[x-.58*size*side,y]];
  path(q,paper,3.2,.75*a);path(q,c,1.15,.9*a);
  ctx.font='italic '+size+'px "KaTeX_Main",Georgia,serif';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.globalAlpha=clamp(a);ctx.strokeStyle=paper;ctx.lineWidth=4*unit;
  ctx.fillStyle=c;
  const [letter,subscript]=text.split('_');
  ctx.strokeText(letter,x,y);ctx.fillText(letter,x,y);
  if(subscript){
   ctx.font='italic '+(.72*size)+'px Georgia,serif';
   ctx.strokeText(subscript,x+.42*size,y+.33*size);
   ctx.fillText(subscript,x+.42*size,y+.33*size);
  }
 }
 function highlight(p,a,t=0,name='p'){
  if(a<=.001)return;
  const r=9+20*t;
  dot(p,15,steel[2],.21*a);
  ctx.beginPath();ctx.arc(p[0],p[1],r*unit,0,tau);
  ctx.globalAlpha=a*(1-t)*.84;ctx.strokeStyle=gold;ctx.lineWidth=1.5*unit;ctx.stroke();
  spot(p,6.4,a);leader(p,name,77,-46,a,gold);
 }
 function guides(fn,r,a){
  if(a<.001)return;
  // The uncontracted locus stays as a faint dashed construction line.
  const q=loop(fn);path(q,gold,1.05,a*.5,true);
  for(let i=0;i<6;i++){
   const p=fn(tau*i/6),q0=project(p),q1=project(mult(p,r));
   path([q0,q1],gold,.9,a*.38,true);
   dot(q1,1.8,gold,a*.75);
  }
 }
 // The same 3D parametrisation is also used when WebGL2 is disabled.
 // Projected sheets can fold. A shared winding on all triangles avoids
 // cancellation (holes) and leaves no antialiased seams between neighbours.
 function cover(points,paint,alpha){
  ctx.beginPath();
  function triangle(a,b,c){
   if((b[0]-a[0])*(c[1]-a[1])<(c[0]-a[0])*(b[1]-a[1]))[b,c]=[c,b];
   ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.closePath();
  }
  for(let i=1;i<points.length;i++){
   const prev=points[i-1],curr=points[i];
   for(let j=1;j<prev.length;j++){
    triangle(prev[j-1],prev[j],curr[j]);triangle(prev[j-1],curr[j],curr[j-1]);
   }
  }
  ctx.globalAlpha=clamp(alpha);ctx.fillStyle=paint;ctx.fill();
 }
 function fallback(t){
  const g=ctx.createLinearGradient(.15*W,.18*H,.62*W,.89*H);
  g.addColorStop(0,blues[2]);g.addColorStop(.37,blues[4]);g.addColorStop(1,blues[1]);
  const strength=mori?1-ease((t-.42)/.57):1;
  if(strength>.005){
   const rows=range(44,q=>loop(a=>shell(a,PI*(q-.5),mori,mori?1-t:1),88));
   cover(rows,g,.36*strength);
   rows.forEach((line,i)=>{if(i%3===1)path(line,accent,.77,.27*strength)});
   for(let i=0;i<23;i++)path(range(84,u=>project(shell(tau*i/23,PI*(u-.5),mori,mori?1-t:1))),accent,.84,.24*strength);
  }
  if(flip)return;
  const pt=(u,v)=>project(mori?base(Math.atan2(v,u),hypot(u,v)):surface(Math.atan2(v,u),hypot(u,v),1-t));
  const sheet=ctx.createLinearGradient(.34*W,.27*H,.62*W,.7*H),shade=mori?blues:steel;
  [shade[1],shade[3],shade[2],shade[0]].forEach((c,i)=>sheet.addColorStop(i/3,c));
  const alpha=mori?.46+.54*t:1-ease((t-.95)/.05);
  cover(range(21,r=>range(84,a=>pt(r*cos(a*tau),r*sin(a*tau)))),sheet,alpha);
  for(let i=-7;i<=7;i++){
   const d=i/8,b=sqrt(1-d*d);
   for(const other of [true,false])
    path(range(34,t=>other?pt(d,(2*t-1)*b):pt((2*t-1)*b,d)),'#fff9f1',.88,.58*alpha);
  }
 }
 function contract(t,pulse){
  const r=1-t,a=1-ease((t-.93)/.07),b=ease((t-.90)/.09);
  const fn=q=>surface(q,1),rim=loop(q=>surface(q,1,r));
  guides(fn,r,ease((t-.14)/.55)*.78);
  if(a>.001){
   rule(rim,steel,1.88,a);
   const loc=rim.reduce((x,y)=>x[0]-.28*x[1]>y[0]-.28*y[1]?x:y);
   spot(loc,3.35,a);leader(loc,'E',66,-52,a,gold);
  }
  highlight(project([0,0,0]),b,pulse);
 }
 function change(t,pulse){
  const plus=t>.5,r=abs(2*t-1),hue=plus?other:steel;
  const fn=a=>curve(a,plus);
  const old=loop(q=>curve(q,false)),neo=loop(q=>curve(q,true));
  const g=ease((t-.068)/.308);
  path(old,gold,1.18,.49*g,true);
  if(plus)path(neo,night?other[2]:other[0],1.05,.47*(1-ease((t-.75)/.24)),true);
  if(r>.005){
   const line=loop(a=>mult(fn(a),r),155),a=ease(r/.13);
   for(let i=0;i<4;i++){
    const p=fn(.2+tau*i/4);
    path([project(p),project(mult(p,r))],hue[1],.94,.48*(1-r)*a,true);
   }
   rule(line,hue,4.9,a);
   for(let j=0;j<8;j++)spot(project(mult(fn(tau*j/8),r)),3.38,a*ease(r/.46),hue);
   const p=line.reduce((p,q)=>p[0]+(plus?.68:-.5)*p[1]>q[0]+(plus?.68:-.5)*q[1]?p:q);
   leader(p,plus?'C⁺':'C',74,plus?41:-47,a,night?hue[3]:hue[0]);
  }
  const center=project([0,0,0]);highlight(center,1-ease((r-.05)/.18),pulse);
 }
 function fibres(t,pulse){
  const rim=loop(a=>base(a,1),154);
  const intensity=.49+.51*t;
  path(rim,paper,3.3,.65*intensity);path(rim,accent,1.66,intensity);
  const F=[];
  for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){
   const u=i*.36+sin(j*3.8)*.064,v=j*.36+.06*cos(i*2.42);
   if(u*u+v*v>.80||(i===0&&Math.abs(j)===1))continue;
   const size=sqrt(1-u*u-v*v);
   const at=h=>project(point(u,v,h*size,true,1-t));
   const root=at(0);
   F.push({root,at,sel:i===0&&j===0});
  }
  F.sort((p,q)=>p.root[2]-q.root[2]);
  const b=1-ease((t-.899)/.096);
  const sample=F.find(v=>v.sel);
  for(const {at,root,sel} of F){
   if(sel)continue;
   if(b>.001){
    const q=range(56,k=>at(2*k-1));
    path(q,paper,3.15,b*.65);path(q,accent,1.58,b*.81);
    dot(q[0],2.18,accent,b);dot(q[q.length-1],2.18,accent,b);
   }
   dot(root,3.36,paper,.81);
   dot(root,2.32,night?blues[0]:ink,.88);
  }
  const trace=range(96,k=>sample.at(2*k-1));
  const a=trace[trace.length-1],z=trace[0];
  rule(trace,steel,4.2,b);
  spot(a,3.85,b);spot(z,3.85,b);
  dot(sample.root,5.1,paper,.88);dot(sample.root,3.7,gold,.86);
  leader(a,'F_y',74,-31,b,gold);
  highlight(sample.root,1-b,pulse,'y');
  const tip=rim.reduce((p,q)=>p[0]+.55*p[1]>q[0]+.55*q[1]?p:q);
  leader(tip,'A',52,34,.94,ink);
 }

 const duration=flip?8.5:6.2;
 const defaults=flip?[-.56,.43]:mori?[-.46,.60]:[-.66,.63];
 let [yaw,pitch]=defaults,elapsed=0,playing=!still.matches;
 let frame=0,last=0,pointer=null,velocity=[0,0],dead=false,card=false;
 if(state?.step===step){
  ({yaw,pitch,elapsed}=state);playing=state.playing&&!still.matches;
 }
 function draw(){
  if(dead||!W||!H)return;
  const t=flip?.5*ease((elapsed-1.25)/2.46)+.5*ease((elapsed-4.75)/2.6):ease((elapsed-1.32)/3.68);
  const pulse=ease((elapsed-(flip?3.15:4.38))/.96);
  const az=yaw+.205*ease(elapsed/duration);
  camera(az,pitch);
  const [cx,cy,w,h]=silhouette;
  const floor=mori?mix(cy,cy-.11*h,t):cy;
  const shadow=`radial-gradient(ellipse ${Math.round(.57*w)}px ${Math.round(.105*h)}px at ${Math.round(cx)}px ${Math.round(floor)}px, ${night?"rgba(1,5,14,.65)":"rgba(34,32,62,.128)"}, transparent 93%)`;
  if(shade.dataset.last!==shadow){shade.style.background=shadow;shade.dataset.last=shadow}
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
  ctx.lineCap='round';ctx.lineJoin='round';
  if(gl&&!card)gl.draw(cam,placement,t);else fallback(t);
  if(flip)change(t,pulse);else if(mori)fibres(t,pulse);else contract(t,pulse);
  const item=flip?(t<.13?0:t<.47?1:t<.54?2:t<.923?3:4):t<.11?0:t<.924?1:2;
  if(previousStage!==item){
   events.forEach((elem,i)=>{elem.classList.toggle('mm-now',i===item);elem.classList.toggle('mm-past',i<item)});
   previousStage=item;
  }
 }
 function resize(){
  const w=area.clientWidth,h=area.clientHeight;
  if(!w||!h||dead)return;
  W=w;H=h;
  dpr=min(2.5,max(1.6,window.devicePixelRatio||1),sqrt(2600000/(W*H)));
  unit=clamp(min(W/536,H/397),.72,1.66);
  for(const cv of [overlay,stage]){
   cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
  }
  draw();
 }
 function tick(ts){
  frame=0;if(dead||document.hidden)return;
  const dt=last?min((ts-last)*.001,.125):0;last=ts;
  if(!pointer&&hypot(...velocity)>.01){
   yaw+=dt*velocity[0];
   pitch=clamp(pitch+dt*velocity[1],-.94,1.50);
   const decay=Math.exp(-5.7*dt);velocity=velocity.map(v=>v*decay);
  }
  if(playing){elapsed=min(duration,elapsed+dt);if(elapsed===duration)playing=false}
  draw();
  if(playing||(!pointer&&hypot(...velocity)>.01))schedule();
 }
 function schedule(){
  if(!frame&&!dead&&!document.hidden)frame=requestAnimationFrame(tick);
 }
 function replay(){
  elapsed=0;playing=true;last=0;velocity=[0,0];schedule();
 }
 on(area,'pointerdown',e=>{
  if(e.button||pointer)return;
  pointer={id:e.pointerId,x:e.clientX,y:e.clientY,initialX:e.clientX,initialY:e.clientY,
   yaw,pitch,when:e.timeStamp,dragged:false};
  area.setPointerCapture(e.pointerId);velocity=[0,0];
 });
 on(area,'pointermove',e=>{
  if(!pointer||e.pointerId!==pointer.id)return;
  const p=pointer,dx=e.clientX-p.initialX,dy=e.clientY-p.initialY;
  if(!p.dragged&&hypot(dx,dy)<4)return;
  p.dragged=true;
  const gain=4.3/max(260,min(W,H)*1.21),dt=max(.012,(e.timeStamp-p.when)*.001);
  const nextYaw=p.yaw+dx*gain,nextPitch=clamp(p.pitch-dy*gain,-.94,1.50);
  velocity=[nextYaw-yaw,nextPitch-pitch].map((d,i)=>mix(velocity[i],clamp(d/dt,-4.8,4.8),.48));
  yaw=nextYaw;pitch=nextPitch;p.when=e.timeStamp;schedule();
 });
 on(area,'pointerup',e=>{
  if(!pointer||pointer.id!==e.pointerId)return;
  if(!pointer.dragged)replay();
  if(still.matches||e.timeStamp-pointer.when>75)velocity=[0,0];
  pointer=null;last=0;schedule();
 });
 for(const name of ['pointercancel','lostpointercapture'])on(area,name,e=>{
  if(!pointer||pointer.id!==e.pointerId)return;
  pointer=null;velocity=[0,0];
 });
 for(const name of ['pointerdown','pointerup','click','touchstart','touchend','dblclick'])
   on(root,name,e=>e.stopPropagation());
 on(stage,'webglcontextlost',e=>{if(!dead){card=true;schedule()}});
 on(document,'visibilitychange',()=>{
  last=0;
  if(document.hidden){cancelAnimationFrame(frame);frame=0}
  else schedule();
 });
 on(still,'change',()=>{if(still.matches){playing=false;velocity=[0,0]}});
 const observer=new ResizeObserver(resize);
 observer.observe(area);resize();schedule();
 function dispose(){
  if(dead)return;dead=true;
  cancelAnimationFrame(frame);ctrl.abort();observer.disconnect();
  gl?.close();gl=null;root.remove();active.delete(host);
 }
 dispose.snapshot=()=>({step,yaw,pitch,elapsed,playing});
 dispose.replay=replay;
 active.set(host,dispose);
 return dispose;
}
(window.cqMotions ||= {}).mmp=view;
window.mmpView=(host,k,en,state)=>view(host,{step:k+1,lang:+!!en,state});
})();
