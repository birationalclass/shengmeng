import * as T from 'three';
import {headland,height,origin} from './headland.js';
import {breakwater} from './breakers.js';
import {buildLittoral} from './littoral.js';
import {buildGulls} from './gulls.js';
export const files={stone:'rock.webp',bump:'surface.webp',moss:'grass.webp',fir:'fir.png',ripples:'normals.jpg',clouds:'sky.webp',late:'dusk.webp'};

export function coast(scene,campus=false,progress=()=>{}){
 const root=new T.Group();root.name='Refuge 2 · Cape';if(campus)root.position.fromArray(origin);scene.add(root);
 const lite=campus||innerWidth<740||navigator.hardwareConcurrency<=4;
 const loader=new T.TextureLoader(),assets={};let loaded=0;
 const ready=Promise.all(Object.entries(files).map(([key,path])=>new Promise(resolve=>{
  function done(){progress(++loaded/7);resolve()}
  const tex=loader.load(new URL(path,import.meta.url).href,done,undefined,()=>{console.warn('Texture unavailable',path);done()});
  tex.wrapS=tex.wrapT=T.RepeatWrapping;
  if(!['bump','ripples'].includes(key))tex.colorSpace=T.SRGBColorSpace;
  if(key==='clouds'||key==='late')tex.wrapT=T.ClampToEdgeWrapping;
  tex.anisotropy=lite?2:4;assets[key]=tex;
 })));
 const u={tick:{value:0},level:{value:0},power:{value:1},quality:{value:1},eye:{value:new T.Vector3()},
  sundown:{value:.0},day:{value:1},sun:{value:new T.Vector3(.84,.22,.41).normalize()},breeze:{value:new T.Vector2(.45,-.64)},
  glitter:{value:1},clouds:{value:assets.clouds},late:{value:assets.late}};
 const {map,hills}=headland(root,assets,u.level,lite);
 const detail=new T.Group();root.add(detail);buildLittoral(detail);
 const gulls=buildGulls(detail), sea=breakwater(root,assets,map,u,lite);
 function frame(camera,t){
  u.tick.value=t;u.eye.value.copy(camera.position).sub(root.position);
  const d=u.eye.value.length();detail.visible=d<1250;hills.visible=d<2200;
  if(detail.visible)gulls(t);
 }
 function dispose(){
  const unique=new Set();
  root.traverse(o=>{if(o.geometry)unique.add(o.geometry);if(o.material)unique.add(o.material);if(o.isInstancedMesh)o.dispose()});
  for(const obj of unique)obj.dispose();
  for(const tex of Object.values(assets))tex.dispose();
  map.dispose();u.grain.value.dispose();scene.remove(root);
 }
 return {root,u,sea,frame,dispose,ready,detail};
}

export async function createCampusOcean(renderer,scene,water,onProgress=()=>{}){
 const c=coast(scene,true,onProgress),{root,u}=c;
 const settings={tide:2.55,tidal:true,grid:false,paused:false};
 const empty=new T.DataTexture(new Uint8Array(4),1,1);empty.needsUpdate=true;
 let t=0,last=-1;const log=renderer.domElement.dataset;
 log.coastVersion='2.0';
 return {root,settings,initialized:true,foam:{value:empty},enabled:{value:1},
  async prepare(report=()=>{},turn=()=>Promise.resolve()){await turn();report(1)},
  ground(x,z){return height(x-origin[0],z-origin[2])+origin[1]},
  setEnabled(){root.visible=true},setQuality(v){u.quality.value=v===2?1:0},
  update(camera,dt){
   if(!settings.paused)t+=Math.min(.1,Math.max(0,dt));
   u.level.value=settings.tide-2.55+(settings.tidal?.29*Math.sin(t*.157):0);
   u.sun.value.copy(water.sunDirection.value);u.day.value=water.skyDay.value;
   u.sundown.value=1-T.MathUtils.smoothstep(u.sun.value.y,.0,.32);
   u.glitter.value=water.sunStrength.value*water.sunReflection.value;
   u.breeze.value.copy(water.windFlow.value);
   u.showGrid.value=Number(settings.grid);
   const windy=Math.min(1,water.windSpeed.value*water.windWaves.value/14);
   u.power.value=(.93+.92*windy)*water.waveStrength.value;
   c.frame(camera,t);
   water.oceanLevel.value=u.level.value+origin[1];water.oceanStudy.value=1;
   if(performance.now()-last>120||last<0){
    log.coastCoordinates=[u.eye.value.x/1000,-u.eye.value.z/1000].map(v=>v.toFixed(3)).join(',');
    log.coastTide=(settings.tide+(u.level.value-settings.tide+2.55)).toFixed(2);last=performance.now();
   }
  },
  dispose(){empty.dispose();c.dispose()}
 };
}
