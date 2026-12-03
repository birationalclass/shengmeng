import {orbitPalette, makeTrace, paintTrace, paintAxes} from "./orbit-plot.mjs";

const scene = document.getElementById("conic-sections");
if (scene) mountConicChart(scene);

function mountConicChart(scene) {
  const plot = scene.querySelector(".conic-plot");
  const canvas = plot.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const font = getComputedStyle(scene).getPropertyValue("--sans").trim();
  const axes = {xMin:-3.35, xMax:3.35, yMin:-2.5, yMax:3.13,
    xTicks:[-3,-2,-1,1,2,3], yTicks:[-2,-1,1,2,3], fontFamily:font};
  const yBottom = -2.35, yTop = 3;
  const sample = fn => Array.from({length:241}, (_, i) => fn(i / 240));
  const traces = [
    makeTrace([sample(t => [2 * Math.cos(2 * Math.PI * t), Math.sin(2 * Math.PI * t)])]),
    makeTrace([sample(t => {
      const x = (2 * t - 1) * Math.sqrt(yTop);
      return [x, x * x];
    })]),
    makeTrace([-1,1].map(side => sample(t => {
      const y = yBottom + (yTop - yBottom) * t;
      return [side * Math.sqrt(1 + y * y), y];
    })))
  ];

  const drawMs = 930, holdMs = 850, span = drawMs + holdMs;
  const end = (traces.length - 1) * span + drawMs;
  let elapsed = 0, last = null, frame = 0;
  function paint() {
    const width = canvas.clientWidth, height = canvas.clientHeight;
    if (!ctx || !width || !height) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const w = Math.round(width * dpr), h = Math.round(height * dpr);
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const unit = Math.max(1, Math.min((width - 42) / (axes.xMax - axes.xMin),
      (height - 32) / (axes.yMax - axes.yMin)));
    const px = x => width / 2 + x * unit;
    const py = y => height / 2 + ((axes.yMin + axes.yMax) / 2 - y) * unit;
    paintAxes(ctx, {...axes, px, py});
    const time = motion.matches ? end : elapsed;
    const active = Math.min(traces.length - 1, Math.floor(time / span));
    for (let i = 0; i <= active; i++) {
      const current = i === active;
      const fraction = current ? Math.min(1, (time - i * span) / drawMs) : 1;
      paintTrace(ctx, traces[i], px, py, fraction, orbitPalette[i], current);
    }
  }

  function visible() { return !scene.hidden && !document.hidden && scene.dataset.step === "2"; }
  function tick(now) {
    frame = 0;
    if (!visible()) { last = null; return; }
    if (last !== null) elapsed = Math.min(end, elapsed + now - last);
    last = now;
    paint();
    if (!motion.matches && elapsed < end) frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    frame = 0;
    last = null;
    const step = Number(scene.dataset.step);
    for (const ideal of scene.querySelectorAll(".conic-ideal")) ideal.setAttribute("aria-hidden", step < 1);
    plot.setAttribute("aria-hidden", step < 2);
    scene.querySelector(".conic-ring").setAttribute("aria-hidden", step !== 1);
    scene.querySelector(".conic-locus").setAttribute("aria-hidden", step !== 2);
    if (scene.hidden || step !== 2) elapsed = 0;
    if (visible()) frame = requestAnimationFrame(tick);
  }
  new ResizeObserver(() => { if (visible()) paint(); }).observe(canvas);
  new MutationObserver(sync).observe(scene, {attributes:true, attributeFilter:["data-step","hidden"]});
  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", sync);
  sync();
}