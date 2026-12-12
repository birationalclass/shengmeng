import * as T from 'three';
import {coast} from './campus-ocean.js';
import {skySample} from './breakers.js';
const $=s=>document.querySelector(s), V=(...a)=>new T.Vector3(...a);
const site=$('#c'),scene=new T.Scene(), camera=new T.PerspectiveCamera(46,1,.12,7900);
const renderer=new T.WebGLRenderer({canvas:site,antialias:true,powerPreference:'high-performance'});
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false;
const mobile=innerWidth<720||navigator.hardwareConcurrency<=4;
const c=coast(scene,false,v=>$('#load').style.width=(10+90*v)+'%');
const {u}=c;
const sky=new T.Mesh(new T.SphereGeometry(4900,48,24),new T.ShaderMaterial({
 uniforms:u,side:T.BackSide,depthWrite:false,depthTest:false,
 vertexShader:`varying vec3 ray; void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}`,
 fragmentShader:skySample+`
 varying vec3 ray;
 void main(){
  vec3 dir=normalize(ray);
  vec3 col=vault(dir);
  gl_FragColor=vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`
}));
sky.frustumCulled=false;sky.renderOrder=-999;scene.add(sky);
const fill=new T.HemisphereLight(0xe1edff,0x928370,1.6), sun=new T.DirectionalLight(0xffdaac,3.15);
scene.add(sun,fill,sun.target);
const sc=sun.shadow.camera;
Object.assign(sc,{left:-132,right:132,top:85,bottom:-85,near:1,far:510});
sc.updateProjectionMatrix();sun.castShadow=true;
sun.shadow.mapSize.setScalar(mobile?1024:2048);
sun.shadow.bias=-.00016;sun.shadow.normalBias=.11;sun.shadow.radius=1.45;
scene.fog=new T.FogExp2(0xc0c5cb,.00192);
const surface=new T.WebGLRenderTarget(768,432,{type:renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType});
const reflection=new T.PerspectiveCamera();
u.mirror.value=surface.texture;
const user=new URL(location.href).searchParams;
if(user.get('testSilent')==='1')for(const el of document.querySelectorAll('a'))el.href+='?testSilent=1';
const views=[
 ['Winter Garden',[-65,14,54],[35,8,-16],38,[13,1.8,-10]],
 ['Reef & Swell',[23,3.7,38],[99,11,11],54,[8,.65,-3]],
 ['Point Academy',[161,20,78],[103,19,-6],46,[-11,4,2]],
 ['Ocean Promenade',[-49,3.75,3.3],[-19,4.8,6.65],66,[23,.06,0]],
 ['The Archipelago',[163,112,205],[11,12,-50],48,[-46,9,21]]
];
let current=0,playing=false,elapsed=0,clock=0,travel=0,dirty=true,cycle=0,scale=1,frames=0,elapsedReal=0;
const target=V(),eye=V(),from=V(),lookFrom=V(),mouse=new Map(),euler=new T.Euler(0,0,0,'YXZ');
let zoom=1,pitch=0,yaw=0,drag=0,last=0,tween=1,prevFov=44;
const names=[...document.querySelectorAll('nav button')];
function goto(i,now=false){
 current=(i+views.length)%views.length;
 const v=views[current];elapsed=0;tween=now?1:0;
 from.copy(camera.position);camera.getWorldDirection(lookFrom).multiplyScalar(Math.min(88,Math.max(24,eye.distanceTo(target)))).add(from);prevFov=camera.fov;
 yaw=pitch=0;zoom=1;
 names.forEach((el,k)=>el.setAttribute('aria-pressed',k===current));
 $('h1').textContent=names[current].lastChild.textContent;$('#place').textContent=v[0];
 $('#progress').setAttribute('stroke-dasharray','0 100');dirty=true;
}
function run(value){
 playing=value;$('#run').setAttribute('aria-pressed',value);$('#run').setAttribute('aria-label',value?'暂停巡游':'沿岸巡游');
}
function resize(){
 camera.aspect=innerWidth/innerHeight;
 const ratio=Math.min(devicePixelRatio*1.16,Math.sqrt((mobile?1120000:2750000)/(innerWidth*innerHeight)))*scale;
 renderer.setPixelRatio(ratio);renderer.setSize(innerWidth,innerHeight,false);
 const w=Math.min(mobile?380:850,Math.ceil(innerWidth*.64));
 surface.setSize(w,Math.min(860,Math.round(w/camera.aspect)));dirty=true;
}
function light(){
 const l=Number($('#light').value)/100;
 $('#hour').textContent=l<.28?'午后':l<.72?'落日':'薄暮';
 u.sundown.value=T.MathUtils.smoothstep(l,.4,.96);
 u.day.value=1-.72*T.MathUtils.smoothstep(l,.6,1);
 u.sun.value.set(.84,.74-.73*Math.pow(l,.56),.44-.36*l).normalize();
 sun.position.copy(u.sun.value).multiplyScalar(235);sun.target.position.set(30,8,0);sun.position.add(sun.target.position);
 sun.intensity=(3.9-l)*u.day.value;fill.intensity=(1.63-.16*l)*u.day.value;
 sun.color.set(0xfff6df).lerp(new T.Color(0xff9955),l);fill.color.set(0xe1eeff).lerp(new T.Color(0xb1c7ef),l);
 scene.fog.color.set(0x96a7b3).lerp(new T.Color(0x817d93),l*l);u.glitter.value=1.18*u.day.value;
 u.power.value=Number($('#wind').value)/77;
 $('#swell').textContent=$('#wind').value+'%';$('#mark').textContent=(+$('#tide').value).toFixed(2)+' m';
 renderer.shadowMap.needsUpdate=true;dirty=true;
}
function mirror(){
 reflection.copy(camera);const y=u.level.value;
 reflection.position.y=2*y-camera.position.y;
 reflection.up.set(0,1,0).applyQuaternion(camera.quaternion);reflection.up.y*=-1;
 const d=camera.getWorldDirection(V());d.y*=-1;
 reflection.lookAt(d.add(reflection.position));reflection.updateMatrixWorld();
 // An oblique near plane clips submerged rocks in the reflected frustum.
 const plane=new T.Plane(V(0,1,0),-y+.02).applyMatrix4(reflection.matrixWorldInverse);
 const v=new T.Vector4(...plane.normal.toArray(),plane.constant),p=reflection.projectionMatrix.elements;
 const q=new T.Vector4((Math.sign(v.x)+p[8])/p[0],(Math.sign(v.y)+p[9])/p[5],-1,(1+p[10])/p[14]);
 v.multiplyScalar(2/v.dot(q));p[2]=v.x;p[6]=v.y;p[10]=v.z+1;p[14]=v.w;
 u.projection.value.multiplyMatrices(reflection.projectionMatrix,reflection.matrixWorldInverse);
 c.sea.visible=false;renderer.setRenderTarget(surface);renderer.render(scene,reflection);renderer.setRenderTarget(null);c.sea.visible=true;
 u.hasMirror.value=1;dirty=false;
}
function draw(ms){
 const dt=Math.max(0,Math.min(.085,(ms-last)*.001));last=ms;clock+=dt;
 if(playing){
  elapsed+=dt;if(elapsed>=18)goto(current+1);
  $('#progress').setAttribute('stroke-dasharray',elapsed*100/18+' 100');
 }
 tween=Math.min(1,tween+dt*.45);
 const smooth=T.MathUtils.smootherstep(tween,0,1),[name,pos,focus,fov,move]=views[current];
 travel=T.MathUtils.smoothstep(elapsed,0,18);
 eye.fromArray(pos).addScaledVector(V(...move),travel);target.fromArray(focus);
 if(current===3)target.x+=travel*move[0];
 if(camera.aspect<1 && current===0){eye.x+=17;eye.z-=13;target.set(72,12,5)}
 if(tween<1){
  eye.lerp(from,1-smooth);target.lerp(lookFrom,1-smooth);
  // Lift over the roof line when crossing the cape, easing back to deck height.
  eye.y+=Math.sin(smooth*Math.PI)*Math.min(52,from.distanceTo(V(...pos))*.22);
 }
 camera.position.copy(eye);camera.lookAt(target);
 euler.setFromQuaternion(camera.quaternion,'YXZ');euler.y+=yaw;euler.x=T.MathUtils.clamp(euler.x+pitch,-1.53,1.49);
 camera.quaternion.setFromEuler(euler);camera.fov=T.MathUtils.lerp(prevFov,Math.min(99,(fov+Math.max(0,1.15-camera.aspect)*22)*zoom),smooth);
 camera.updateProjectionMatrix();camera.updateMatrixWorld();
 u.level.value+=(+$('#tide').value+.08*Math.sin(clock*.15)-u.level.value)*(1-Math.exp(-dt*1.4));
 c.frame(camera,clock);
 if(dirty||cycle++%(mobile?5:3)===0)mirror();
 renderer.render(scene,camera);
 if(!site.dataset.displayed){site.dataset.displayed='true';$('#poster').style.opacity='0'}
 if(site.dataset.ready){
  frames++;elapsedReal+=dt;
  if(frames===90){if(elapsedReal>4.3&&scale>.69){scale*=.84;resize()}frames=elapsedReal=0}
 }
}
function panel(open){$('#panel').hidden=!open;$('#weather').setAttribute('aria-expanded',open)}
function hide(){panel(false);document.body.classList.toggle('bare')}
function full(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.()}
function adjust(delta){zoom=T.MathUtils.clamp(zoom*delta,.33,1.92);dirty=true}
function pin(){const [a,b]=[...mouse.values()];return Math.hypot(a.x-b.x,a.y-b.y)}
site.onpointerdown=e=>{site.setPointerCapture(e.pointerId);mouse.set(e.pointerId,{x:e.clientX,y:e.clientY});drag=0;panel(false)};
site.onpointermove=e=>{
 if(!mouse.has(e.pointerId))return;
 const p=mouse.get(e.pointerId),dx=e.clientX-p.x,dy=e.clientY-p.y,before=mouse.size===2?pin():0;
 p.x=e.clientX;p.y=e.clientY;drag+=Math.abs(dx)+Math.abs(dy);
 if(before)adjust(before/Math.max(1,pin()));
 else {yaw-=dx*.003;pitch=T.MathUtils.clamp(pitch-dy*.003,-1.4,1.4)}
 dirty=true;
};
site.onpointercancel=e=>mouse.delete(e.pointerId);
site.onpointerup=e=>{mouse.delete(e.pointerId);if(drag<5&&document.body.classList.contains('bare'))hide()};
site.onwheel=e=>{e.preventDefault();adjust(Math.exp(e.deltaY*.001))};
site.ondblclick=()=>goto(current);
$('#weather').onclick=()=>panel($('#panel').hidden);$('#fs').onclick=full;$('#hide').onclick=hide;
$('#run').onclick=()=>run(!playing);
names.forEach((b,i)=>b.onclick=()=>{panel(false);goto(i)});
for(const input of document.querySelectorAll('input'))input.oninput=light;
$('#reset').onclick=()=>{for(const input of document.querySelectorAll('input'))input.value=input.defaultValue;light();run(false);goto(0);panel(false)};
addEventListener('keydown',e=>{
 if(e.target.matches('input')||e.altKey||e.metaKey||e.ctrlKey)return;
 if(e.code==='KeyH')hide();
 if(e.code==='KeyF')full();
 if(e.code==='Escape'){panel(false);document.body.classList.remove('bare')}
 if(e.code==='Space'&&!e.target.matches('button,a')){e.preventDefault();run(!playing)}
 if(e.code==='ArrowRight')goto(current+1);if(e.code==='ArrowLeft')goto(current-1);
});
site.addEventListener('webglcontextrestored',()=>{dirty=true;renderer.shadowMap.needsUpdate=true});
addEventListener('resize',resize);
resize();light();goto(0,true);
await Promise.race([c.ready,new Promise(resolve=>setTimeout(resolve,5500))]);
renderer.setAnimationLoop(draw);
c.ready.then(()=>{renderer.shadowMap.needsUpdate=true;dirty=true;requestAnimationFrame(()=>{$('#load').style.opacity='0';site.dataset.ready='true'})});

