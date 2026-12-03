// In local coordinates (u,v,w) = (x−2,y−1,z−1) all three planes pass
// through the origin. Chart axes and labels below use the original x,y,z.
const radius = 2.2;
const origin = [0,0,0];
const coordinateOrigin = [-2,-1,-1];
const dot = (a,b) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2];
const at = (a,b,t) => a.map((value,i) => value + t*(b[i]-value));
const scale = (point,s) => point.map(value => value*s);
const planes = [
  {name:"P₁", normal:[1,1,1], ink:"#355e80", rgb:"67,113,151",
   vertices:[[1,-1,0],[1,0,-1],[0,1,-1],[-1,1,0],[-1,0,1],[0,-1,1]]},
  {name:"P₂", normal:[1,-1,0], ink:"#926623", rgb:"182,132,65",
   vertices:[[-1,-1,-1],[1,1,-1],[1,1,1],[-1,-1,1]]},
  {name:"P₃", normal:[0,0,1], ink:"#296e62", rgb:"64,132,115",
   vertices:[[-1,-1,0],[1,-1,0],[1,1,0],[-1,1,0]]}
];
const polygons = planes.map(plane => plane.vertices.map(point => scale(point,radius)));
const corners = [-radius,radius].flatMap(x => [-radius,radius].flatMap(y => [-radius,radius].map(z => [x,y,z])));
const directions = [[1,0,0],[0,1,0],[0,0,1]];
const eps = 1e-8;

function clipPolygon(polygon, normal, sign) {
  const output=[];
  for (let i=0;i<polygon.length;i++) {
    const a=polygon[i], b=polygon[(i+1)%polygon.length];
    const da=sign*dot(a,normal), db=sign*dot(b,normal);
    if (da >= -eps) output.push(a);
    if (da*db < -eps*eps) output.push(at(a,b,da/(da-db)));
  }
  return output;
}

// Split each later plane by the preceding one. Traversing the pieces on
// the far side first gives correct translucent crossings at every view angle.
function partition(faces) {
  if (!faces.length) return null;
  const [face,...others]=faces;
  const normal=planes[face.id].normal;
  function side(sign) {
    const pieces=[];
    for (const other of others) {
      const poly=clipPolygon(other.poly,normal,sign);
      if (poly.length>=3) pieces.push({id:other.id,poly});
    }
    return partition(pieces);
  }
  return {face,minus:side(-1),plus:side(1)};
}
const sceneTree=partition(polygons.map((poly,id)=>({id,poly})));

// Intersect a true integer-coordinate grid with the bounded face.
function gridFor(id) {
  const polygon=polygons[id], lines=[];
  const axes=id===1?[0,2]:[0,1];
  for (const axis of axes) {
    for (let h=-2;h<=2;h++) {
      const hits=[];
      for (let i=0;i<polygon.length;i++) {
        const a=polygon[i], b=polygon[(i+1)%polygon.length];
        const da=a[axis]-h, db=b[axis]-h;
        if (da===0) hits.push(a);
        if (da*db<0) hits.push(at(a,b,da/(da-db)));
      }
      if (hits.length>=2) lines.push([hits[0],hits[1]]);
    }
  }
  return lines;
}
const grids=planes.map((_,i)=>gridFor(i));
const mounted=new WeakMap();

export function mountPlanes(canvas) {
  if (mounted.has(canvas)) return mounted.get(canvas);
  const ctx=canvas.getContext("2d");
  if (!ctx) return {setStage(){},draw(){}};
  const scene=canvas.closest(".scene");
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  let azimuth=1.02, elevation=.68, stage=0;
  let levels=[0,0,0], transition=null, frame=0, pointer=null;

  function visible() {
    return !document.hidden && !scene?.hidden && canvas.clientWidth>0 && canvas.clientHeight>0;
  }
  function requestDraw() {
    if (!frame && visible()) frame=requestAnimationFrame(()=>{frame=0;draw();});
  }
  function updateLevels(now) {
    if (!transition) return;
    const t=Math.min(1,Math.max(0,(now-transition.start)/450));
    const eased=t*t*(3-2*t);
    levels=transition.from.map((level,i)=>level+(Number(i<stage)-level)*eased);
    if (t===1) transition=null;
  }
  function setStage(next) {
    next=Math.max(0,Math.min(3,Math.floor(next)));
    if (!Number.isFinite(next)||stage===next) return;
    const now=performance.now();
    updateLevels(now);
    stage=next;
    if (!reduced.matches && visible()) transition={from:levels.slice(),start:now};
    else {transition=null;levels=planes.map((_,i)=>Number(i<stage));}
    requestDraw();
  }

  function draw() {
    if (!visible()) return;
    const width=canvas.clientWidth,height=canvas.clientHeight;
    const ratio=Math.min(2,window.devicePixelRatio||1);
    const pw=Math.round(width*ratio),ph=Math.round(height*ratio);
    if (pw!==canvas.width) canvas.width=pw;
    if (ph!==canvas.height) canvas.height=ph;
    ctx.setTransform(pw/width,0,0,ph/height,0,0);
    ctx.clearRect(0,0,width,height);
    updateLevels(performance.now());
    if (!levels.some(Boolean) && !transition) return;

    const ca=Math.cos(azimuth),sa=Math.sin(azimuth),ce=Math.cos(elevation),se=Math.sin(elevation);
    const across=[ca,sa,0], up=[-sa*se,ca*se,ce], eye=[sa*ce,-ca*ce,se];
    const margin=Math.min(32,Math.max(19,Math.min(width,height)*.08));
    const maxX=Math.max(...corners.map(p=>dot(p,across)));
    const maxY=Math.max(...corners.map(p=>dot(p,up)));
    const unit=Math.min((width/2-margin)/maxX,(height/2-margin)/maxY);
    if (unit<=0) return;
    const project=p=>[width/2+unit*dot(p,across),height/2-unit*dot(p,up)];
    function line(a,b,color,weight=1) {
      ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);
      ctx.strokeStyle=color;ctx.lineWidth=weight;ctx.stroke();
    }
    function path(points) {
      ctx.beginPath();
      points.forEach((p,i)=>{const q=project(p);if(i)ctx.lineTo(...q);else ctx.moveTo(...q);});
      ctx.closePath();
    }
    const occupied=[];
    function text(string, anchor, dx,dy,color,size=14) {
      ctx.font='600 '+size+'px Georgia, "Times New Roman", serif';
      const w=ctx.measureText(string).width;
      const distance=Math.hypot(dx,dy)||1;
      const nx=dx/distance, ny=dy/distance;
      let candidate;
      for (const offset of [0,14,-14,26,-26]) {
        const x=Math.min(width-w/2-3,Math.max(w/2+3,anchor[0]+dx-offset*ny));
        const y=Math.min(height-size/2-3,Math.max(size/2+3,anchor[1]+dy+offset*nx));
        candidate={x,y,w:w/2+3,h:size/2+2};
        if (!occupied.some(b=>Math.abs(b.x-x)<b.w+candidate.w && Math.abs(b.y-y)<b.h+candidate.h)) break;
      }
      occupied.push(candidate);
      ctx.textBaseline="middle";ctx.textAlign="center";ctx.lineJoin="round";
      ctx.lineWidth=3.5;ctx.strokeStyle="rgba(251,248,241,.94)";
      ctx.strokeText(string,candidate.x,candidate.y);
      ctx.fillStyle=color;ctx.fillText(string,candidate.x,candidate.y);
    }

    // Draw axes through the true origin (0,0,0), including their positive ends.
    const axes=[];
    directions.forEach((dir,i)=>{
      const a=coordinateOrigin.slice(),b=coordinateOrigin.slice();
      a[i]=-radius;b[i]=radius+.12;
      const start=project(a),end=project(b),dx=end[0]-start[0],dy=end[1]-start[1];
      const len=Math.hypot(dx,dy);
      if (len<2) return;
      line(start,end,"#a09c91",.9);
      const ux=dx/len,uy=dy/len;
      line(end,[end[0]-5*ux+2*uy,end[1]-5*uy-2*ux],"#888477");
      line(end,[end[0]-5*ux-2*uy,end[1]-5*uy+2*ux],"#888477");
      axes.push({label:"xyz"[i],at:end,dx:9*ux,dy:9*uy});
    });

    function paint(node) {
      if (!node) return;
      const {id,poly}=node.face, plane=planes[id];
      const fromPlus=dot(eye,plane.normal)>=0;
      paint(fromPlus?node.minus:node.plus);
      if (levels[id]>.001) {
        ctx.save();ctx.globalAlpha=levels[id];
        path(poly);ctx.fillStyle='rgba('+plane.rgb+',.22)';ctx.fill();ctx.clip();
        for (const [a,b] of grids[id]) line(project(a),project(b),'rgba('+plane.rgb+',.42)',.8);
        // Stroke only the perimeter of the original face, never a cut made by the sorter.
        path(polygons[id]);ctx.strokeStyle=plane.ink;ctx.lineWidth=2.25;ctx.stroke();
        ctx.restore();
      }
      paint(fromPlus?node.plus:node.minus);
    }
    paint(sceneTree);

    // These directions are respectively n1×n2, n1×n3, n2×n3 up to scalar.
    const crossings=[{d:[1,1,-2],a:levels[1],ink:"#46516a"},
      {d:[1,-1,0],a:levels[2],ink:"#306f6d"},{d:[1,1,0],a:levels[2],ink:"#936424"}];
    for (const {d,a,ink} of crossings) {
      if (a<.001) continue;
      const length=radius/Math.max(...d.map(Math.abs));
      const start=project(scale(d,-length)),end=project(scale(d,length));
      ctx.globalAlpha=a;
      line(start,end,"#fffaf0",3.8);line(start,end,ink,2.2);
    }
    ctx.globalAlpha=1;
    const centre=project(origin);
    if (levels[2]>.01) {
      ctx.globalAlpha=levels[2];
      ctx.beginPath();ctx.arc(...centre,4.8,0,2*Math.PI);
      ctx.fillStyle="#fffdf8";ctx.fill();ctx.lineWidth=2.2;ctx.strokeStyle="#1f3b50";ctx.stroke();
      text("(2, 1, 1)",centre,32,-15,"#233c50",13);ctx.globalAlpha=1;
    }

    // Attach each plane label near a different projected edge.
    const targets=[[-.8,-.55],[.65,-.85],[.75,.60]];
    planes.forEach((plane,id)=>{
      if(levels[id]<.1) return;
      const pts=polygons[id].map(project);
      const mid=pts.map((p,i)=>[(p[0]+pts[(i+1)%pts.length][0])/2,(p[1]+pts[(i+1)%pts.length][1])/2]);
      const [tx,ty]=targets[id];
      const at=mid.reduce((best,p)=>p[0]*tx+p[1]*ty>best[0]*tx+best[1]*ty?p:best);
      ctx.globalAlpha=levels[id];text(plane.name,at,11*tx,12*ty,plane.ink);ctx.globalAlpha=1;
    });
    for(const axis of axes)text(axis.label,axis.at,axis.dx,axis.dy,"#66685e",12);
    if (transition) requestDraw();
  }

  function turn(dx,dy) {
    azimuth+=dx;elevation=Math.max(-1.34,Math.min(1.34,elevation+dy));requestDraw();
  }
  canvas.addEventListener("pointerdown",event=>{
    if (!event.isPrimary||event.button!==0) return;
    pointer={id:event.pointerId,x:event.clientX,y:event.clientY};
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener("pointermove",event=>{
    if(pointer?.id!==event.pointerId)return;
    turn((event.clientX-pointer.x)*.008,(pointer.y-event.clientY)*.008);
    pointer.x=event.clientX;pointer.y=event.clientY;
  });
  canvas.addEventListener("lostpointercapture",()=>{pointer=null;});
  canvas.addEventListener("keydown",event=>{
    if(event.altKey||event.metaKey||event.ctrlKey)return;
    const delta={ArrowLeft:[-.11,0],ArrowRight:[.11,0],ArrowUp:[0,.10],ArrowDown:[0,-.10]}[event.key];
    if(!delta)return;
    event.preventDefault();event.stopPropagation();
    turn(...delta);
  });
  reduced.addEventListener("change",()=>{
    if(reduced.matches){transition=null;levels=planes.map((_,i)=>Number(i<stage));}
    requestDraw();
  });
  new ResizeObserver(requestDraw).observe(canvas);
  function sync() {
    if(visible())requestDraw();
    else {cancelAnimationFrame(frame);frame=0;pointer=null;}
  }
  if(scene)new MutationObserver(sync).observe(scene,{attributes:true,attributeFilter:["hidden"]});
  document.addEventListener("visibilitychange",sync);
  const controller={setStage,draw};
  mounted.set(canvas,controller);
  requestDraw();
  return controller;
}
