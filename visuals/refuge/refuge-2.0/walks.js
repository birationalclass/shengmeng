import {origin,height} from './headland.js';

// Keep the four original shot IDs: saved visits and in-class breaks refer to them.
export const WALK_MENU = {name:'漫步', walk:true, rooms:[
  {name:'群岛俯瞰', shot:'曲线海岸总览'},
  {name:'冬园栈道', shot:'左环漫滩'},
  {name:'近海观潮', shot:'右上沙滩'},
  {name:'临海学院', shot:'右下沙滩'}
]};

const world = point => point.map((v,i)=>v+origin[i]);
export const ISLAND_OPENING = {
  position:world([-66,10,59]), target:world([33,9,0]), fov:57
};

// Approach the deck from the sea, then descend inside the line of lanterns.
// The break can end at any point, so the same waypoints also guide takeoff.
export function deckApproach(eye) {
  if (Math.abs(eye.z-origin[2]-3.3)>.1 || Math.abs(eye.x-origin[0])>50) return [];
  return [[18,24,36],[1,11,5],[0,4,0]].map(([x,y,z])=>
    eye.clone().set(eye.x+x,eye.y+y,eye.z+z));
}

// Sample the same bed as the rendered headland. The audio controller asks for
// distance only every 150 ms, so no separate coastline texture is needed.
export function shoreDistance(position) {
  const x=position.x-origin[0], y=position.y-origin[1], z=position.z-origin[2];
  const onLand=height(x,z)>0;
  let nearest=150;
  for (let j=0;j<12;j++) {
    const a=j*Math.PI/6,dx=Math.cos(a),dz=Math.sin(a);
    for (let r=2;r<nearest;r*=1.45) {
      if ((height(x+r*dx,z+r*dz)>0)!==onLand) {
        nearest=r;
        break;
      }
    }
  }
  return Math.hypot(nearest,y);
}

// Positions and targets run on separate arc-length parameterised splines in
// the campus player. Use a straight rail for the eye-level promenade so the
// camera keeps clear of the glass, lamps and balustrade along its entire run.
function route(index, description, fov, positions, targets) {
  const {name:title,shot:name}=WALK_MENU.rooms[index];
  return {name,title,coastLabel:title,description,walk:true,duration:300,fov,
          positions:positions.map(world),targets:targets.map(world)};
}

export function installCoastWalks(shots) {
  const routes = [
    route(0,'从外海看冬园与学院，沿岛岸向东飞行。',62,
      [[-168,85,91],[-108,98,134],[-25,107,152],[63,99,149],[150,85,123],[214,72,78]],
      [[-65,7,-14],[-24,9,-16],[17,10,-15],[57,12,-13],[94,15,-12],[126,19,-10]]),
    route(1,'沿海边木栈道穿过玻璃冬园，远处是临海学院。',68,
      [[-47,3.57,3.3],[-25,3.57,3.3],[0,3.57,3.3],[25,3.57,3.3],[47,3.57,3.3]],
      [[-33,4.2,2.1],[-9,4.8,-1.7],[16,3.45,5.9],[41,3.4,7.8],[65,6.8,2.7]]),
    route(2,'贴近水面，循着浪线看海墙与栈道。',60,
      [[-106,5.4,48],[-66,4.4,41],[-24,3.1,35],[19,2.8,34],[62,3.8,40],[103,5.8,53]],
      [[-74,2.2,23],[-37,2.6,11],[2,4,4],[40,4,6],[80,6,6],[114,9,8]]),
    route(3,'绕过东侧海岬，望向学院的塔楼和外廊。',58,
      [[27,11,65],[61,18,82],[102,25,86],[141,33,78],[172,38,59],[197,41,34]],
      [[87,17,-5],[94,20,-6],[102,22,-7],[110,23,-9],[115,24,-12],[120,23,-15]])
  ];
  for (const shot of routes) {
    const index=shots.findIndex(s=>s.name===shot.name);
    if (index<0) shots.push(shot);
    else shots[index]=shot;
  }
  // A legacy exterior viewpoint remains in the automatic tour.
  const extra=shots.find(s=>s.name==='主楼沙滩');
  if (extra) Object.assign(extra,{
    title:'海上冬园',coastLabel:'海上冬园',description:'从外海看玻璃穹顶与海边栈道。',
    positions:[ISLAND_OPENING.position,world([-48,9,56])],
    targets:[ISLAND_OPENING.target,world([30,9,0])],fov:ISLAND_OPENING.fov
  });
}

// Three-second ramps at either end with a constant cruising speed.
export function walkProgress(time,duration) {
  const t=Math.max(0,Math.min(duration,time)),r=Math.min(3,duration/3);
  const start=x=>{const u=x/r;return r*(u*u*u-.5*u*u*u*u);};
  return t<r ? start(t)/(duration-r)
       : t>duration-r ? 1-start(duration-t)/(duration-r)
       : (t-r/2)/(duration-r);
}
