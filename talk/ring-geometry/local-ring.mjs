import {orbitPalette, makeTrace, paintTrace, paintAxes} from "./orbit-plot.mjs";

const scene = document.getElementById("local-ring");
if (scene) mountLocalRing(scene);

function mountLocalRing(scene) {
  const plot = scene.querySelector(".local-plot");
  const canvas = plot.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const parts = scene.querySelectorAll("[data-local-from]");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const fontFamily = getComputedStyle(scene).getPropertyValue("--sans").trim();
  const axes = {xMin: -2.2, xMax: 2.2, yMin: -.6, yMax: 3.17,
    xTicks: [-2, -1, 1, 2], yTicks: [1, 2, 3], fontFamily};
  const extent = Math.sqrt(3.04);
  const trace = makeTrace([Array.from({length: 201}, (_, i) => {
    const x = extent * (i / 100 - 1);
    return [x, x * x];
  })]);
  const traceMs = 930;
  let active = false;
  let start = null;
  let frame = 0;

  function mark(x, y, label, tint, open, labelY) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, 6.6, 0, 2 * Math.PI);
    ctx.fillStyle = "#fbf8f1";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y, open ? 4.8 : 3.8, 0, 2 * Math.PI);
    ctx.lineWidth = 1.65;
    ctx.strokeStyle = tint;
    if (open) ctx.stroke();
    else {
      ctx.fillStyle = tint;
      ctx.fill();
    }
    ctx.textBaseline = "middle";
    ctx.font = "500 12px " + fontFamily;
    ctx.fillStyle = tint;
    ctx.fillText(label, x + 11, y + labelY);
    ctx.restore();
  }

  function requestDraw() {
    if (ctx && active && !document.hidden && !frame) frame = requestAnimationFrame(draw);
  }

  function draw(now) {
    frame = 0;
    if (!active || document.hidden) return;
    const width = canvas.clientWidth, height = canvas.clientHeight;
    if (!width || !height) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const pw = Math.round(width * dpr), ph = Math.round(height * dpr);
    if (canvas.width !== pw) canvas.width = pw;
    if (canvas.height !== ph) canvas.height = ph;
    ctx.setTransform(pw / width, 0, 0, ph / height, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const unit = Math.min((width - 48) / (axes.xMax - axes.xMin),
      (height - 22) / (axes.yMax - axes.yMin));
    const originY = (height + unit * (axes.yMax + axes.yMin)) / 2;
    const px = x => width / 2 + unit * x;
    const py = y => originY - unit * y;
    paintAxes(ctx, {...axes, px, py});
    start ??= now;
    const t = reduced.matches ? 1 : Math.min(1, (now - start) / traceMs);
    paintTrace(ctx, trace, px, py, t, orbitPalette[1], true);
    if (t < 1) {
      requestDraw();
      return;
    }

    const poleAtP = scene.dataset.step === "3";
    mark(px(0), py(0), "p = (0,0)", poleAtP ? orbitPalette[2] : orbitPalette[0], poleAtP, 15);
    if (!poleAtP) mark(px(1), py(1), "q = (1,1)", orbitPalette[2], true, -11);
  }

  function updateStep() {
    const step = Number(scene.dataset.step);
    for (const part of parts) {
      part.hidden = step < Number(part.dataset.localFrom) || step > Number(part.dataset.localTo);
    }
    const showPlot = step >= 2;
    plot.setAttribute("aria-hidden", !showPlot);
    const nextActive = showPlot && !scene.hidden;
    if (nextActive && !active) start = null;
    active = nextActive;
    if (!active) {
      cancelAnimationFrame(frame);
      frame = 0;
      return;
    }
    canvas.setAttribute("aria-label", step === 2
      ? "抛物线上，分母 x 减一的零点 q 是空心，p 是实心"
      : "抛物线上，分母 x 的零点就是 p，p 是空心");
    requestDraw();
  }

  new MutationObserver(updateStep).observe(scene, {attributes: true, attributeFilter: ["data-step", "hidden"]});
  new ResizeObserver(requestDraw).observe(canvas);
  reduced.addEventListener("change", requestDraw);
  document.addEventListener("visibilitychange", requestDraw);
  updateStep();
}
