import { coverSurfaces } from "./cover-surfaces.mjs?v=20261202-surface-cover";

// The first form, materials and continuous camera route are from Algebra I.
const figures = [{
  id: "torus",
  title: "环面",
  closed: true,
  ring: "\\mathbb R[x,y,z]/\\big((x^2+y^2+z^2+0.4089)^2-1.7956(x^2+y^2)\\big)"
}, ...coverSurfaces];
const holdTime = 7.6;
const changeTime = 3.6;
const stepTime = holdTime + changeTime;

function surfacePhase(time) {
  const clock = time % (figures.length * stepTime);
  const index = Math.floor(clock / stepTime);
  const within = clock - index * stepTime;
  const moving = within >= holdTime;
  return {
    index, moving,
    next: moving ? (index + 1) % figures.length : index,
    progress: moving ? (within - holdTime) / changeTime : 0
  };
}
const geometry = window.CourseOpeningGeometry;
const materials = window.CourseOpeningMaterials;
const camera = window.CourseOpeningCamera;
const stackedLayout = matchMedia("(max-width: 780px)");
const shortLandscapeLayout = matchMedia("(min-width: 781px) and (max-height: 600px)");
const spinRate = 1.2 * Math.PI / 180;
const route = { duration: 279600, phaseOffset: 0 };

function makeGrains(count) {
  let seed = 317129; // opening.js assigns these four stable material values to every grain.
  const grains = new Float32Array(4 * count);
  for (let i = 0; i < grains.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    grains[i] = seed / 4294967296;
  }
  return grains;
}

function ease(value) {
  const u = Math.max(0, Math.min(1, value));
  return u * u * u * (u * (u * 6 - 15) + 10);
}

function framing(time, w, h, shapeWeight = 0) {
  const renderHeight = 1.4 * h;
  const aspect = w / renderHeight;
  const fit = Math.min(.68, aspect * .84);
  const stacked = stackedLayout.matches;
  const shortLandscape = shortLandscapeLayout.matches;
  const anchorX = stacked ? .50 : shortLandscape ? .40 : .34;
  const anchorY = stacked ? .26 - .035 * shapeWeight
    : shortLandscape ? .50 : .40 - .084 * shapeWeight;
  // A shallow landscape viewport needs one clear strip above the particles
  // for the formula and room to the left for the verse.
  const unit = stacked ? Math.min(.35 * w, .178 * h)
    : Math.min(.145 * w, (shortLandscape ? .235 : .278) * h);
  const view = camera.sampleTimeline({
    scene: 5, from: 5, to: 5, moving: false,
    position: (119600 + time * 1000) % route.duration
  }, route);
  const phase = time % 18;
  const approach = ease((phase - .4) / 5.6) * (1 - ease((phase - 8.4) / 7.8));
  // Translate the camera along its current viewing axis. Its perspective and the
  // relative sizes of the near and far wall change together. Scene 5 retains its
  // native orbital angles, zoom and target underneath this repeating close pass.
  const travel = -.36 + 1.24 * approach;
  const [pitch, yaw] = view.angles;
  const forward = [-Math.sin(yaw)*Math.cos(pitch), Math.sin(pitch), Math.cos(yaw)*Math.cos(pitch)];
  const target = view.target.map((component, i) => component - travel * forward[i]);
  const zoom = 2 * unit * view.zoom / (fit * renderHeight);
  const mix = Math.max(0, Math.min(1, (aspect - .8) / .5));
  const centre = .05 + .15 * mix * mix * (3 - 2 * mix);
  const diameter = Math.min(1.48, Math.max(.60, unit / 229));
  return { aspect, unit: unit * view.zoom, zoom, centre, renderHeight, angles: view.angles,
    anchorX, anchorY, target, travel, spin: time * spinRate, diameter };
}

let source;
function ringSource() {
  if (!source) {
    const pos = geometry.create3D(5);
    source = { pos, normals: geometry.createNormals(5), grains: makeGrains(pos.length / 3) };
  }
  return source;
}

// Index the points into a shared three-dimensional grid, interleaving the x/y/z
// bits to preserve neighbourhoods. Each grain keeps its original torus identity.
function spatialOrder(positions) {
  const level = value => Math.min(31, Math.max(0, Math.floor(16 + 12 * value)));
  const spread = value => (value & 1) | (value & 2) << 2 | (value & 4) << 4
    | (value & 8) << 6 | (value & 16) << 8;
  const keys = new Uint16Array(positions.length / 3);
  const starts = new Uint32Array(32768);
  for (let i = 0; i < keys.length; i++) {
    const offset = 3 * i;
    const key = spread(level(positions[offset])) | spread(level(positions[offset + 1])) << 1
      | spread(level(positions[offset + 2])) << 2;
    keys[i] = key;
    starts[key]++;
  }
  let offset = 0;
  for (let i = 0; i < starts.length; i++) {
    const count = starts[i];
    starts[i] = offset;
    offset += count;
  }
  const order = new Uint32Array(keys.length);
  for (let i = 0; i < keys.length; i++) order[starts[keys[i]]++] = i;
  return order;
}

function makeShapeCache(torus) {
  const shapes = [torus];
  let originalOrder;
  const cos = Math.cos(.99), sin = Math.sin(.99);
  const scale = .78;
  return index => {
    if (shapes[index]) return shapes[index];
    const model = figures[index];
    const { length } = torus.pos;
    const positions = new Float32Array(length);
    const directions = new Float32Array(length);
    for (let i = 0; i < length / 3; i++) {
      const [x, y, z] = model.sample(i, length / 3);
      const [nx, ny, nz] = model.normal(x, y, z);
      const normalLength = Math.hypot(nx, ny, nz) || 1;
      const offset = 3 * i;
      positions[offset] = scale * x;
      positions[offset + 1] = scale * (cos * y + sin * z);
      positions[offset + 2] = scale * (cos * z - sin * y);
      directions[offset] = nx / normalLength;
      directions[offset + 1] = (cos * ny + sin * nz) / normalLength;
      directions[offset + 2] = (cos * nz - sin * ny) / normalLength;
    }
    const sorted = spatialOrder(positions);
    originalOrder ??= spatialOrder(torus.pos);
    const pos = new Float32Array(length);
    const normals = new Float32Array(length);
    for (let i = 0; i < sorted.length; i++) {
      const src = 3 * sorted[i], dest = 3 * originalOrder[i];
      for (let axis = 0; axis < 3; axis++) {
        pos[dest + axis] = positions[src + axis];
        normals[dest + axis] = directions[src + axis];
      }
    }
    return shapes[index] = { pos, normals };
  };
}

// This is the vertex shader's CPU projection, shared with the software renderer.
// Coordinates are in camera units, before the responsive CSS framing is applied.
function grainProjector(view, time, from, grains, to = from, progress = 0, twoSided = 0) {
  const [ax, ay, az] = view.angles;
  const cs = Math.cos(view.spin), ss = Math.sin(view.spin);
  const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay), cz = Math.cos(az), sz = Math.sin(az);
  const [tx, ty, tz] = view.target;
  const weight = ease(progress), arc = Math.sin(Math.PI * weight);
  const { pos, normals } = from;
  return (index, point) => {
    const a = 3 * index, b = 4 * index;
    let x = pos[a], y = pos[a + 1], z = pos[a + 2];
    let nx = normals[a], ny = normals[a + 1], nz = normals[a + 2];
    const g0 = grains[b], g1 = grains[b+1], g2 = grains[b+2], g3 = grains[b+3];
    if (arc > 0) {
      const dx = to.pos[a] - x, dy = to.pos[a + 1] - y;
      const drift = arc * Math.min(.022, Math.hypot(dx, dy) * .16);
      x += dx * weight - dy * arc * .28 + Math.sin(g0 * 19 + weight * 6.283) * drift;
      y += dy * weight + dx * arc * .28 + Math.cos(g1 * 23 - weight * 6.283) * drift;
      z += (to.pos[a + 2] - z) * weight;
      nx += (to.normals[a] - nx) * weight;
      ny += (to.normals[a + 1] - ny) * weight;
      nz += (to.normals[a + 2] - nz) * weight;
      const n = Math.hypot(nx, ny, nz);
      if (n > .001) {
        nx /= n;
        ny /= n;
        nz /= n;
      } else {
        nx = 0;
        ny = 0;
        nz = 1;
      }
    }
    const radiation = materials.radiationOffset(x,y,z,g0,g1,g2,g3,time,.45,[nx,ny,nz],true);
    if (radiation.alpha < .075) return 0;
    const drift = radiation.chosen ? [0,0] : materials.localOffset(x,y,g0,g1,g2,g3,time,.22);
    x += radiation.offset[0] + drift[0];
    y += radiation.offset[1] + drift[1];
    z += radiation.offset[2] - tz;
    const ox = cs*x - ss*y - tx, oy = ss*x + cs*y - ty;
    const vx = cy*ox + sy*z, vz = -sy*ox + cy*z;
    const vy = cx*oy - sx*vz, dz = sx*oy + cx*vz;
    const perspective = 1 / (1 - dz / 3.9);
    point.x = (cz*vx - sz*vy) * perspective;
    point.y = (sz*vx + cz*vy) * perspective;
    point.depth = dz;
    point.perspective = perspective;
    const lambert = -.43*(cs*nx-ss*ny) + .55*(ss*nx+cs*ny) + .72*nz;
    point.light = Math.max(0, lambert) + twoSided * Math.max(0, -lambert);
    return radiation.alpha;
  };
}

function setCaptionPosition(caption, property, position) {
  const value = `${position.toFixed(2)}px`;
  if (caption.style.getPropertyValue(property) !== value) {
    caption.style.setProperty(property, value);
  }
}

// Reserve one caption slot for the viewport. Its position also defines the
// space available to every animated pose.
function layoutFigure(canvas) {
  const canvasBox = canvas.getBoundingClientRect();
  const heading = document.getElementById("ring-cover-title").getBoundingClientRect();
  if (!canvasBox.width || !canvasBox.height || !heading.height) return null;
  const {width, height} = canvasBox;
  const caption = document.getElementById("cover-shape-caption");
  const verse = document.getElementById("ring-verse").getBoundingClientRect();
  const skyBottom = Number(document.getElementById("sand-terrain").dataset.skyBottom) || Infinity;
  const gap = Math.max(15, Math.min(21, height * .023));
  const captionHeight = caption.offsetHeight;

  if (stackedLayout.matches) {
    const field = document.querySelector(".cover-particle-field").getBoundingClientRect();
    const fieldHeight = Math.max(1, Math.min(.90 * field.height,
      Math.min(skyBottom, verse.top) - field.top - captionHeight - 2 * gap));
    const captionTop = field.top + fieldHeight + gap;
    const rowTop = caption.parentElement.getBoundingClientRect().top;
    setCaptionPosition(caption, "--cover-caption-y", captionTop - rowTop);
    return {
      width, height, stacked: true,
      centreX: field.left - canvasBox.left + field.width / 2,
      centreY: field.top - canvasBox.top + fieldHeight / 2,
      fitWidth: Math.min(.95 * field.width, 1.6 * fieldHeight),
      room: .46 * fieldHeight
    };
  }

  const short = shortLandscapeLayout.matches;
  const centreX = width * (short ? .40 : .34);
  const centreY = heading.top - canvasBox.top + heading.height / 2;
  const textX = canvasBox.left + centreX;
  const halfWidth = caption.offsetWidth / 2;
  const verseOverlaps = verse.width > 0 && verse.left < textX + halfWidth && verse.right > textX - halfWidth;
  const floor = Math.min(height, skyBottom - canvasBox.top - 6,
    verseOverlaps ? verse.top - canvasBox.top : Infinity);
  const captionTop = short
    ? Math.max(gap / 2, centreY - .26 * height - captionHeight - gap)
    : Math.max(0, floor - captionHeight - gap);
  const room = short
    ? Math.min(centreY - captionTop - captionHeight, height - centreY) - gap
    : Math.min(centreY, captionTop - centreY) - gap;
  const container = caption.offsetParent;
  if (container) {
    const box = container.getBoundingClientRect();
    setCaptionPosition(caption, "--cover-figure-x", textX - box.left - container.clientLeft);
    setCaptionPosition(caption, "--cover-caption-y", canvasBox.top + captionTop - box.top - container.clientTop);
  }
  return {width, height, stacked: false, centreX, centreY, fitWidth: Infinity, room: Math.max(1, room)};
}

function frameFigure(view, shape, next, progress, layout) {
  const [pitch, yaw, roll] = view.angles;
  const cs = Math.cos(view.spin), ss = Math.sin(view.spin);
  const cy = Math.cos(yaw), sy = Math.sin(yaw), cx = Math.cos(pitch), sx = Math.sin(pitch);
  const cz = Math.cos(roll), sz = Math.sin(roll);
  const [tx,ty,tz] = view.target;
  const weight = ease(progress), twist = .28 * Math.sin(Math.PI * weight);
  let left=Infinity, right=-Infinity, low=Infinity, high=-Infinity;
  // A deterministic cross-section of the actual 72k grains. Omit the loose
  // emission beyond the body so a single escaping grain cannot shift the frame.
  for (let i=0; i<shape.pos.length; i+=3*31) {
    let x=shape.pos[i], y=shape.pos[i+1], z=shape.pos[i+2];
    if (shape!==next) {
      const dx=next.pos[i]-x, dy=next.pos[i+1]-y;
      x+=weight*dx-twist*dy; y+=weight*dy+twist*dx;
      z+=weight*(next.pos[i+2]-z);
    }
    const ox=cs*x-ss*y-tx, oy=ss*x+cs*y-ty;
    z-=tz;
    const vx=cy*ox+sy*z, vz=-sy*ox+cy*z;
    const vy=cx*oy-sx*vz, depth=sx*oy+cx*vz;
    const k=1/(1-depth/3.9), px=k*(cz*vx-sz*vy), py=k*(sz*vx+cz*vy);
    left=Math.min(left,px);right=Math.max(right,px);
    low=Math.min(low,py);high=Math.max(high,py);
  }
  const half = (high - low) / 2;
  if (!(half > 0)) return view;
  const {width, height, stacked, centreX, centreY, fitWidth, room} = layout;
  const maxUnit = Math.min(room / half, fitWidth / (right - left));
  const unit = stacked
    ? maxUnit * (.80 + .20 * (view.travel + .36) / 1.24)
    : Math.min(view.unit, maxUnit);
  const fit = unit / view.unit;
  view.unit = unit;
  view.zoom *= fit;
  view.diameter *= fit;
  view.anchorX = (centreX - unit * (left + right) / 2) / width;
  view.anchorY = (centreY + unit * (low + high) / 2) / height;
  return view;
}

function showShapeCaption(index, moving) {
  const caption=document.getElementById("cover-shape-caption");
  const figure=figures[index];
  if (caption.dataset.shape!==figure.id) {
    caption.querySelector(".cover-shape-name").textContent=figure.title;
    if(window.katex) window.katex.render(figure.ring,caption.querySelector(".cover-shape-ring"),{throwOnError:true});
    caption.dataset.shape=figure.id;
  }
  caption.classList.toggle("is-forming",moving);
  caption.hidden=false;
}

let frontSurface;
function openingSurface(view) {
  const {pos, normals, grains} = ringSource();
  const project = grainProjector(view, 0, { pos, normals }, grains);
  const point = {};
  const cells = new Map();
  // A depth buffer in camera units keeps the sampling stable across screen sizes.
  // In each small cell retain the actual course grain closest to the viewer.
  for (let i = 0; i < pos.length / 3; i++) {
    // Medium and coarse grains remain on the surface and survive subpixel rasterization.
    if (grains[4*i+2] < .64 || !project(i, point)) continue;
    const key = Math.floor(point.x * 112) + 1024 * Math.floor(point.y * 112);
    const previous = cells.get(key);
    if (!previous || point.depth > previous.depth) {
      cells.set(key, {x:point.x, y:point.y, depth:point.depth, seed:grains[4*i+3]});
    }
  }
  return [...cells.values()].sort((a,b) => a.seed - b.seed).slice(0,6400);
}

function projectTarget({width, height} = {}) {
  if (!(width > 0 && height > 0) || !camera || !geometry || !materials) return new Float32Array();
  const torus=ringSource();
  showShapeCaption(0,false);
  const layout = layoutFigure(document.getElementById("ring-cover-animation"));
  if (!layout) return new Float32Array();
  const view=frameFigure(framing(0,width,height),torus,torus,0,layout);
  frontSurface ??= openingSurface(view);
  const samples = new Float32Array(2 * frontSurface.length);
  for (let i = 0; i < frontSurface.length; i++) {
    const point = frontSurface[i];
    samples[2*i] = view.anchorX + view.unit * point.x / width;
    samples[2*i+1] = view.anchorY - view.unit * point.y / height;
  }
  return samples;
}

window.RingTalkCover = Object.freeze({ projectTarget });

function webglRenderer(gl, grains) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, materials.vertex], [gl.FRAGMENT_SHADER, materials.fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error("Opening grain shader unavailable");
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error("Opening grain material unavailable");
  gl.useProgram(program);

  function bufferWith(values, usage) {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, values, usage);
    return buffer;
  }

  function bindAttribute(buffer, attribute, size) {
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.enableVertexAttribArray(attribute);
    gl.vertexAttribPointer(attribute, size, gl.FLOAT, false, 0, 0);
  }

  bindAttribute(bufferWith(grains, gl.STATIC_DRAW), gl.getAttribLocation(program, "grain"), 4);
  const slots = Array.from({ length: 2 }, () => ({
    shape: null, position: gl.createBuffer(), normal: gl.createBuffer()
  }));
  const attributes = ["start", "finish", "normalStart", "normalFinish"]
    .map(name => gl.getAttribLocation(program, name));
  let boundFrom, boundTo;

  function setShape(slot, shape) {
    if (slot.shape === shape) return;
    gl.bindBuffer(gl.ARRAY_BUFFER, slot.position);
    gl.bufferData(gl.ARRAY_BUFFER, shape.pos, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, slot.normal);
    gl.bufferData(gl.ARRAY_BUFFER, shape.normals, gl.STATIC_DRAW);
    slot.shape = shape;
  }

  function bindShapes(from, to) {
    if (boundFrom === from && boundTo === to) return;
    const first = slots.find(slot => slot.shape === from) || slots.find(slot => slot.shape !== to) || slots[0];
    const second = from === to ? first : slots.find(slot => slot !== first);
    setShape(first, from);
    setShape(second, to);
    bindAttribute(first.position, attributes[0], 3);
    bindAttribute(second.position, attributes[1], 3);
    bindAttribute(first.normal, attributes[2], 3);
    bindAttribute(second.normal, attributes[3], 3);
    boundFrom = from;
    boundTo = to;
  }
  gl.vertexAttrib4f(gl.getAttribLocation(program, "inscription"), 0, 0, 0, 0);

  const loc = {};
  const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < count; i++) {
    const { name } = gl.getActiveUniform(program, i);
    loc[name] = gl.getUniformLocation(program, name);
  }
  const defaults = {
    progress: 1, complexity: .5, depth: 1, wander: .22, radiation: .45,
    radiationFineOnly: 1, camera: 1, spotlight: 1, narrativeLight: 1,
    inscriptionScale: 1, signatureScale: 1, gemShare: .015, gemSparkle: 1,
    outroExit: -1, galoisLeavesFrom: -1, galoisLeavesTo: -1
  };
  for (const [name, value] of Object.entries(defaults)) gl.uniform1f(loc[name], value);
  gl.uniform1fv(loc["grainTypes[0]"], [1, 1, 1, 1, 1, 1]);
  gl.clearColor(0, 0, 0, 0);
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.enable(gl.BLEND);
  // Preserve transparent paper between sprites, including their antialiased edges.
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  return (time, view, ratio, from, to, progress, twoSided) => {
    bindShapes(from, to);
    gl.uniform1f(loc.progress, progress);
    gl.uniform1f(loc.twoSided, twoSided);
    const width = gl.drawingBufferWidth, height = gl.drawingBufferHeight;
    // Crop the original caption-safe source viewport into the cover's open area.
    const renderHeight = Math.round(view.renderHeight * ratio);
    const originX = Math.round(width * (view.anchorX - .5));
    const originY = Math.round(height * (1 - view.anchorY) - renderHeight * (1 + view.centre) / 2);
    gl.viewport(originX, originY, width, renderHeight);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform2f(loc.viewportSize, width, renderHeight);
    gl.uniform3fv(loc.viewAngles, view.angles);
    gl.uniform3fv(loc.viewTarget, view.target);
    gl.uniform1f(loc.aspect, view.aspect);
    gl.uniform1f(loc.viewZoom, view.zoom);
    gl.uniform1f(loc.dpr, ratio * view.diameter / Math.pow(view.zoom, .84));
    gl.uniform1f(loc.objectSpin, view.spin);
    gl.uniform1f(loc.time, time);
    gl.drawArrays(gl.POINTS, 0, grains.length / 4);
  };
}

// The software path also projects source grains, each with its own coverage and
// depth. The seeded subset keeps the whole ring visible on a low-power device.
function softwareRenderer(ctx, grains) {
  const ids = [];
  for (let i = 0; i < grains.length / 4; i++) {
    if ((grains[4 * i] * 41.19 + grains[4 * i + 3] * 19.71) % 1 < .44) ids.push(i);
  }
  let pixels, depth;
  return (time, view, ratio, from, to, progress, twoSided) => {
    const width = ctx.canvas.width, height = ctx.canvas.height;
    if (!pixels || pixels.width !== width || pixels.height !== height) {
      pixels = ctx.createImageData(width, height);
      depth = new Float32Array(width * height);
    }
    pixels.data.fill(0);
    depth.fill(-Infinity);
    const project = grainProjector(view, time, from, grains, to, progress, twoSided);
    const point = {};
    for (const index of ids) {
      const alpha = project(index, point);
      if (!alpha) continue;
      const b = 4 * index;
      const g0 = grains[b], g2 = grains[b+2], g3 = grains[b+3];
      const {depth:dz, perspective} = point;
      const k = view.unit * ratio;
      const px = width*view.anchorX + k*point.x, py = height*view.anchorY - k*point.y;
      const radius = Math.max(.55, view.diameter*ratio*perspective*(.56+.46*g2));
      const x0 = Math.max(0,Math.floor(px-radius)), x1 = Math.min(width-1,Math.floor(px+radius));
      const y0 = Math.max(0,Math.floor(py-radius)), y1 = Math.min(height-1,Math.floor(py+radius));
      const tone = .46 + .61*point.light;
      for (let yy=y0; yy<=y1; yy++) for (let xx=x0; xx<=x1; xx++) {
        const xDist = xx+.5-px, yDist = yy+.5-py;
        const edge = (xDist*xDist+yDist*yDist)/(radius*radius);
        const p = yy*width+xx;
        if(edge>=1 || dz<depth[p])continue;
        const coverage = (.63+.25*g0)*alpha*(1-edge*.62);
        depth[p]=dz;
        pixels.data[4*p]=Math.round((117+112*g3)*tone);
        pixels.data[4*p+1]=Math.round((84+111*g3)*tone);
        pixels.data[4*p+2]=Math.round((41+83*g3)*tone);
        pixels.data[4*p+3]=Math.round(255*coverage);
      }
    }
    ctx.putImageData(pixels,0,0);
  };
}

function mount(initialCanvas) {
  let canvas = initialCanvas;
  const cover = canvas.closest(".scene") || canvas.parentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let inView = true, elapsed = 0, last = 0, raf = 0;
  let renderer, software = false, contextLost = false;
  const torus = ringSource();
  const { grains } = torus;
  const shape = makeShapeCache(torus);
  let gl;
  try {
    gl = canvas.getContext("webgl", { alpha:true, antialias:true, depth:true, powerPreference:"low-power" });
    if(gl)renderer = webglRenderer(gl,grains);
  } catch {
    const replacement = canvas.cloneNode(true);
    canvas.replaceWith(replacement);
    canvas = replacement;
    gl = null;
  }
  if(!renderer) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    renderer = softwareRenderer(ctx,grains);
    software = true;
  }
  let layout;
  function draw() {
    if (!layout || contextLost) return;
    const {width:w, height:h} = layout;
    const displayRatio = software ? Math.min(devicePixelRatio || 1, 1.5) : Math.min(2, Math.max(1.5, devicePixelRatio || 1));
    const ratio = Math.min(displayRatio, Math.sqrt((software ? 1100000 : 4200000) / (w*h)));
    const pw=Math.max(1,Math.round(w*ratio)), ph=Math.max(1,Math.round(h*ratio));
    if(canvas.width!==pw)canvas.width=pw;
    if(canvas.height!==ph)canvas.height=ph;
    const time = elapsed / 1000;
    const phase = surfacePhase(time);
    const from = figures[phase.index], to = figures[phase.next];
    const backsideLight = from.closed ? 0 : .72;
    const nextBackside = to.closed ? 0 : .72;
    const progressWeight = ease(phase.progress);
    const twoSided = backsideLight + (nextBackside - backsideLight) * progressWeight;
    const fromWeight = phase.index === 0 ? 0 : 1;
    const toWeight = phase.next === 0 ? 0 : 1;
    const view = framing(time, w, h, fromWeight + (toWeight - fromWeight) * progressWeight);
    const source=shape(phase.index), destination=shape(phase.next);
    showShapeCaption(phase.index,phase.moving);
    frameFigure(view,source,destination,phase.progress,layout);
    renderer(time, view, ratio, source, destination, phase.progress, twoSided);
  }
  function visible() { return inView && !document.hidden && !cover.hidden && !contextLost; }
  function playing() { return !reduced.matches && document.hasFocus() && !forming(); }
  function advance(now) {
    raf=0;
    if (!playing() || !visible()) { last=0; return; }
    if (!last || now-last >= (software ? 80 : 32)) {
      if(last)elapsed+=Math.min(now-last,160);
      last=now;
      draw();
    }
    raf=requestAnimationFrame(advance);
  }
  function update() {
    cancelAnimationFrame(raf); raf=0; last=0;
    if(visible()) { draw(); if(playing())raf=requestAnimationFrame(advance); }
  }
  function updateLayout() {
    layout = layoutFigure(canvas);
    update();
  }
  if(gl) {
    canvas.addEventListener("webglcontextlost", e=>{e.preventDefault();contextLost=true;update();});
    canvas.addEventListener("webglcontextrestored", ()=>{
      renderer=webglRenderer(gl,grains);contextLost=false;update();
    });
  }
  reduced.addEventListener("change",update);
  window.addEventListener("blur",update);
  window.addEventListener("focus",update);
  document.addEventListener("visibilitychange",update);
  window.addEventListener("pageshow",update);
  if (stage) {
    let held = forming();
    new MutationObserver(() => {
      if (held === forming()) return;
      held = forming();
      if (held) elapsed = 0;
      update();
    }).observe(stage, {attributes:true, attributeFilter:["class"]});
  }
  const layoutObserver = new ResizeObserver(updateLayout);
  for (const element of [canvas, document.getElementById("ring-cover-title"), document.querySelector(".cover-particle-field")]) {
    layoutObserver.observe(element);
  }
  new MutationObserver(updateLayout).observe(document.getElementById("sand-terrain"),
    {attributes:true,attributeFilter:["data-sky-bottom"]});
  new MutationObserver(updateLayout).observe(cover,{attributes:true,attributeFilter:["hidden"]});
  if("IntersectionObserver" in window) new IntersectionObserver(([entry])=>{
    inView=entry.isIntersecting;update();
  }).observe(canvas);
  showShapeCaption(0,false);
  updateLayout();
}

const stage = document.getElementById("stage");
const forming = () => stage?.classList.contains("is-sand-forming");
const canvas = document.getElementById("ring-cover-animation");
if (canvas && geometry && materials && camera) {
  const cover = canvas.closest(".scene");
  if (cover?.hidden) {
    const firstVisit = new MutationObserver(() => {
      if (!cover.hidden) {
        firstVisit.disconnect();
        mount(canvas);
      }
    });
    firstVisit.observe(cover, { attributes: true, attributeFilter: ["hidden"] });

  } else {
    mount(canvas);
  }
}
