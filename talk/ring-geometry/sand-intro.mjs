import { makeTerrain } from "./sand-dunes.mjs?v=20261202-third-dune";

const intro = document.getElementById("sand-intro");
const stage = intro?.parentElement;
const cover = document.getElementById("cover");
const canvas = document.getElementById("sand-intro-canvas");
const ctx = canvas?.getContext("2d");
const bed = document.getElementById("sand-terrain");
const bedContext = bed?.getContext("2d");

const clamp = v => Math.min(1, Math.max(0, v));
const smooth = v => v * v * (3 - 2 * v);
const colors = ["#715334", "#89683e", "#a47c48", "#bb9156", "#cfab70", "#e0c28b"];

function generator(initial) {
  let seed = initial;
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function startSand() {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const lowFrameRate = matchMedia("(pointer: coarse)");
  const random = generator(529301);
  const fall = Array.from({length:500}, () => ({
    phase:random(), rate:.82 + random() * .33, drift:random() + random() + random() - 1.5,
    flutter:random() * 6.283, size:.4 + random() ** 1.7 * 1.05, shade:Math.floor(random() * colors.length),
  }));
  const slides = Array.from({length:100}, (_, i) => ({
    phase:random(), rate:.45 + random() * .72, side:random() < .60 ? -1 : 1,
    source:i < 56 ? -1 : random(), range:i % 3, distance:.3 + random() * .7,
    size:.45 + random() * .76, shade:colors[2 + Math.floor(random() * 4)], bounce:random(),
  }));
  const dust = Array.from({length:42}, () => ({
    x:random() * 2 - 1, height:random(), phase:random(), size:.35 + random() * .7,
  }));
  let width = 0, height = 0, pixelRatio = 1, terrain;
  let duration = 0, frame = 0, last = null, transfer;
  const captureDuration = 2.94;

  function fallRate(grain) {
    return (.66 + 90 / Math.max(320, height)) * grain.rate;
  }

  function fallPoint(grain, time, phase) {
    const spread = Math.min(11, Math.max(4.3, width * .009));
    const flutter = Math.sin(7 * phase + grain.flutter + time * 1.3);
    return [
      terrain.anchor + Math.sin(time * .7) * 1.2 * Math.sin(4 * phase)
        + grain.drift * spread * (.2 + .82 * phase) + flutter * (1 + 2 * phase),
      -3 + (height - terrain.summit + 3) * phase * (.28 + .72 * phase)
    ];
  }

  function paintFall(grain, time, phase, scale) {
    const [x, y] = fallPoint(grain, time, phase);
    ctx.fillStyle = colors[grain.shade];
    ctx.fillRect(x, y, grain.size * scale, (grain.size + phase * phase * 1.75) * scale);
  }

  function column(x) {
    return Math.max(0, Math.min(terrain.w - 1, Math.floor(x / width * terrain.w)));
  }

  function drawWaiting() {
    const grainScale = Math.max(.88, Math.min(1.25, height / 670));
    ctx.globalAlpha = .9;
    for (const grain of fall) {
      paintFall(grain, duration, (grain.phase + duration * fallRate(grain)) % 1, grainScale);
    }
    const {anchor, ridges, summit} = terrain;
    for (const grain of slides) {
      const p = (grain.phase + duration * .57 * grain.rate) % 1;
      const atStream = grain.source < 0;
      const source = atStream ? anchor : grain.source * width;
      const length = atStream ? Math.min(.18 * width, 172) : Math.min(.06 * width, 65);
      const ridge = atStream ? terrain.landingLayer : grain.range;
      const surface = ridges[ridge].top;
      const start = column(source);
      const upslope = surface[Math.max(0, start - 2)] < surface[Math.min(terrain.w - 1, start + 2)];
      const side = atStream ? grain.side : upslope ? -1 : 1;
      const x = source + side * p * (.45 + .55 * p) * length * grain.distance;
      if (x <= 0 || x >= width) continue;
      const col = column(x);
      if ((ridge < 2 && ridges[2].top[col] > surface[col])
        || (ridge === 0 && ridges[1].top[col] > surface[col])) continue;
      const bounce = (1 - p) * Math.abs(Math.sin(p * 10)) * (atStream ? 2 + 4 * grain.bounce : 1);
      ctx.globalAlpha = (atStream ? .84 : .46) * Math.sin(Math.PI * p);
      ctx.fillStyle = grain.shade;
      ctx.fillRect(x, height - surface[col] - bounce, grain.size * grainScale, grain.size * grainScale * .8);
    }
    for (const grain of dust) {
      const p = (grain.phase + duration * .5) % 1;
      ctx.globalAlpha = .37 * (1 - p) * Math.sin(p * Math.PI);
      ctx.fillStyle = "#e8ca91";
      ctx.fillRect(anchor + grain.x * (4 + 33 * p),
        height - summit - 2 - (4 + grain.height * 18) * Math.sin(p * Math.PI), grain.size, grain.size);
    }
  }

  function makeCaptureSources(limit, captureY) {
    // Only grains still above the ring are diverted. The lower part of the
    // current stream finishes falling onto the dune where it was headed.
    const next = generator(968129);
    const sources = [];
    const remaining = [];
    for (const grain of fall) {
      const phase = (grain.phase + duration * fallRate(grain)) % 1;
      const [x, y] = fallPoint(grain, duration, phase);
      if (y > captureY || sources.length === limit) {
        remaining.push({grain, phase});
      } else {
        sources.push({
          x: (x - terrain.anchor) / width, y: y / height, birth: 0,
          travel: .88 + .58 * (1 - phase) + next() * .19,
          size: grain.size, shade: grain.shade, drift: next()
        });
      }
    }
    const feederCount = limit - sources.length;
    for (let i = 0; i < feederCount; i++) {
      sources.push({
        x: (next() + next() - 1) * Math.min(8, width * .016) / width,
        y: -.009 - .026 * next(),
        birth: .025 + 1.09 * (i + next()) / feederCount,
        travel: 1.38 + .27 * next(),
        size: .34 + .89 * next() ** 1.6,
        shade: Math.floor(next() * colors.length),
        drift: next()
      });
    }
    return {sources, remaining};
  }

  function readDestinations() {
    const pairs = transfer.getTarget();
    if (!pairs || pairs.length < 4) return false;
    let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
    for (let i = 0; i < pairs.length; i += 2) {
      const x = pairs[i] * width, y = pairs[i + 1] * height;
      if (!Number.isFinite(x) || !Number.isFinite(y)) return false;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
    const centerX = (left + right) / 2, centerY = (top + bottom) / 2;
    const radiusX = Math.max(1, (right - left) / 2), radiusY = Math.max(1, (bottom - top) / 2);
    const gateAngle = terrain.anchor >= centerX ? -Math.PI * .31 : -Math.PI * .68;
    transfer.orbit = {centerX, centerY, radiusX, radiusY, gateAngle};
    const available = Math.floor(pairs.length / 2);
    transfer.input ??= makeCaptureSources(Math.min(available, 5200), centerY + radiusY * .13);
    const {sources} = transfer.input;
    const groups = colors.map(() => []);
    for (let i = 0; i < sources.length; i++) {
      const grain = sources[i];
      const j = 2 * Math.min(available - 1, Math.floor((i + .5) * available / sources.length));
      const endX = pairs[j] * width, endY = pairs[j + 1] * height;
      const dx = endX - centerX, dy = endY - centerY;
      const tx = -dy * radiusX / radiusY, ty = dx * radiusY / radiusX;
      const tangent = Math.hypot(tx, ty) || 1;
      const curl = (.30 + .53 * grain.drift) * Math.min(radiusX, radiusY * 2.1);
      const x = terrain.anchor + grain.x * width, y = grain.y * height;
      const gateRadius = 1.03 + .13 * grain.drift;
      const gateX = centerX + gateRadius * radiusX * Math.cos(gateAngle);
      const gateY = centerY + gateRadius * radiusY * Math.sin(gateAngle);
      const newlyFalling = grain.birth > 0;
      groups[grain.shade].push({
        ...grain, x, y,
        // The newly falling grains enter through a narrow common bend. Grains
        // that were already on screen take a shorter route from where they are.
        fallX: x + (grain.drift - .5) * 13,
        fallY: y + Math.max(12, .49 * (centerY - y)),
        turnX: newlyFalling ? gateX + .22 * radiusX * Math.sin(gateAngle) : endX - curl * tx / tangent + dx * .14,
        turnY: newlyFalling ? gateY - .22 * radiusY * Math.cos(gateAngle) : endY - curl * ty / tangent + dy * .14,
        endX: newlyFalling ? gateX : endX,
        endY: newlyFalling ? gateY : endY,
        gateRadius,
        endRadius: Math.hypot(dx / radiusX, dy / radiusY),
        sweep: (Math.atan2(dy / radiusY, dx / radiusX) - gateAngle + 2 * Math.PI) % (2 * Math.PI)
      });
    }
    transfer.groups = groups;
    return true;
  }

  function drawCapture() {
    const time = transfer.elapsed;
    const grainScale = Math.max(.88, Math.min(1.25, height / 670));
    ctx.globalAlpha = .9;
    for (const {grain, phase} of transfer.input.remaining) {
      const p = phase + time * fallRate(grain);
      if (p < 1) paintFall(grain, duration + time, p, grainScale);
    }

    const arrival = smooth(clamp((time - 2.60) / (captureDuration - 2.60)));
    stage.style.setProperty("--ring-arrival", arrival);
    ctx.globalAlpha = .86 * (1 - arrival);
    const {centerX, centerY, radiusX, radiusY, gateAngle} = transfer.orbit;
    const approach = .60;
    for (let shade = 0; shade < transfer.groups.length; shade++) {
      ctx.beginPath();
      for (const grain of transfer.groups[shade]) {
        if (time < grain.birth) continue;
        const elapsed = clamp((time - grain.birth) / grain.travel);
        const newlyFalling = grain.birth > 0;
        let x, y;
        if (newlyFalling && elapsed >= approach) {
          const p = smooth((elapsed - approach) / (1 - approach));
          const angle = gateAngle + grain.sweep * p;
          const radius = grain.gateRadius + (grain.endRadius - grain.gateRadius) * p;
          x = centerX + radiusX * radius * Math.cos(angle);
          y = centerY + radiusY * radius * Math.sin(angle);
        } else {
          const u = newlyFalling ? elapsed / approach : elapsed;
          const t = u * (.58 + u * (1.84 - 1.42 * u));
          const rest = 1 - t;
          const a = rest ** 3, b = 3 * t * rest ** 2;
          const c = 3 * rest * t * t, d = t ** 3;
          x = a * grain.x + b * grain.fallX + c * grain.turnX + d * grain.endX;
          y = a * grain.y + b * grain.fallY + c * grain.turnY + d * grain.endY;
        }
        const size = grain.size * grainScale * (newlyFalling ? .61 + .42 * elapsed : 1);
        ctx.rect(x, y, size, size * (1.35 - .35 * elapsed));
      }
      ctx.fillStyle = colors[shade];
      ctx.fill();
    }
  }

  function releaseTransfer() {
    const done = transfer?.complete;
    transfer = null;
    stage.style.removeProperty("--ring-arrival");
    return done;
  }

  function complete() {
    releaseTransfer()?.();
  }

  intro.addEventListener("ring-form", event => {
    const {detail} = event;
    if (intro.hidden || !event.cancelable || typeof detail?.target !== "function"
      || typeof detail.complete !== "function") return;
    event.preventDefault();
    if (transfer) return;
    transfer = {elapsed:0, complete:detail.complete, getTarget:detail.target, input:null};
    if (reduced.matches || !terrain || !readDestinations()) {
      complete();
      return;
    }
    last = null;
    if (!frame) frame = requestAnimationFrame(tick);
  });

  function tick(now) {
    frame = 0;
    if (intro.hidden || document.hidden || !terrain) return;
    const interval = lowFrameRate.matches ? 1000 / 30 : 1000 / 60;
    if (last === null || now - last >= interval - 1) {
      const dt = last === null ? 0 : Math.min(.1, (now - last) / 1000);
      last = now;
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      ctx.clearRect(0, 0, width, height);
      if (transfer) {
        transfer.elapsed += dt;
        drawCapture();
        if (transfer.elapsed >= captureDuration) { complete(); return; }
      } else {
        duration += dt;
        drawWaiting();
      }
      ctx.globalAlpha = 1;
    }
    if (!reduced.matches) frame = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(frame);
    frame = 0;
    last = null;
    if (intro.hidden && transfer) releaseTransfer();
    if (document.hidden) return;
    if (transfer && reduced.matches) { complete(); return; }

    const bounds = bed.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    if (!terrain || width !== bounds.width || height !== bounds.height || pixelRatio !== ratio) {
      width = bounds.width;
      height = bounds.height;
      pixelRatio = ratio;
      bed.width = canvas.width = Math.round(width * ratio);
      bed.height = canvas.height = Math.round(height * ratio);
      terrain = makeTerrain(width, height, ratio);
      bed.dataset.skyBottom = String(bounds.bottom - terrain.rasterHeight);
      bedContext.setTransform(ratio, 0, 0, ratio, 0, 0);
      bedContext.drawImage(terrain.raster, 0, height - terrain.rasterHeight, width, terrain.rasterHeight);
      if (transfer && !readDestinations()) { complete(); return; }
    } else if (transfer && !readDestinations()) {
      complete();
      return;
    }
    if (!intro.hidden) frame = requestAnimationFrame(tick);
  }

  const observer = new MutationObserver(sync);
  for (const element of [intro, cover]) observer.observe(element, {attributes:true, attributeFilter:["hidden"]});
  new ResizeObserver(sync).observe(bed);
  reduced.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  sync();
}

if (intro && cover && ctx && bedContext) startSand();
