import { makeTrace, orbitPalette, paintAxes, paintTrace } from "./orbit-plot.mjs";

const scene = document.getElementById("ideal-geometry");
const canvas = document.getElementById("ideal-plane");
const ctx = canvas.getContext("2d");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const planeStage = 2;
const curveStage = 3;
const pointStage = 4;
const yMax = 3;
const end = Math.sqrt(yMax);
const parabola = makeTrace([Array.from({length: 161}, (_, index) => {
  const x = end * (index / 80 - 1);
  return [x, x * x];
})]);
let animationFrame = 0;
let started = 0;

function draw(time) {
  animationFrame = 0;
  const step = Number(scene.dataset.step);
  if (scene.hidden || document.hidden || step < planeStage || !ctx) return;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) return;
  const dpr = Math.min(2, devicePixelRatio || 1);
  if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  const xMin = -2.4, xMax = 2.4, yMin = -.95;
  const scale = Math.min((width - 30) / (xMax - xMin), (height - 19) / (yMax - yMin));
  const px = x => width / 2 + x * scale;
  const py = y => height / 2 + ((yMax + yMin) / 2 - y) * scale;
  const progress = !motion.matches && started ? Math.min(1, (time - started) / 850) : 1;
  if (step === planeStage) {
    const wash = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, Math.max(width, height) * .56);
    wash.addColorStop(0, "rgba(44,100,138,.15)");
    wash.addColorStop(.65, "rgba(44,100,138,.065)");
    wash.addColorStop(1, "rgba(44,100,138,0)");
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, width, height);
  }
  paintAxes(ctx, {px, py, xMin, xMax, yMin, yMax, xTicks:[-2,-1,1,2], yTicks:[1,2], fontFamily:"Georgia,serif"});
  if (step >= curveStage) paintTrace(ctx, parabola, px, py, step === curveStage ? progress : 1, orbitPalette[1], step === curveStage && progress < 1);
  if (step === pointStage) {
    const atX = px(1), atY = py(1);
    ctx.save();
    ctx.strokeStyle = "rgba(33,102,92,.56)";
    ctx.setLineDash([5,5]);
    ctx.beginPath(); ctx.moveTo(atX, py(yMin)); ctx.lineTo(atX, py(yMax)); ctx.stroke();
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = progress;
    ctx.beginPath(); ctx.arc(atX, atY, 4.4, 0, 2 * Math.PI);
    ctx.fillStyle = orbitPalette[0]; ctx.fill();
    ctx.strokeStyle = "#fffaf0"; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.font = "italic 14px Georgia,serif"; ctx.textAlign = "left";
    ctx.lineWidth = 3; ctx.strokeText("(1, 1)", atX + 10, atY + 12);
    ctx.fillStyle = orbitPalette[0]; ctx.fillText("(1, 1)", atX + 10, atY + 12);
    ctx.restore();
  }
  if (progress < 1) animationFrame = requestAnimationFrame(draw);
}

function update(animate = true) {
  cancelAnimationFrame(animationFrame);
  const step = Number(scene.dataset.step);
  scene.classList.toggle("ideal-split", step >= planeStage);
  const geometry = scene.querySelector(".ideal-plot");
  geometry.setAttribute("aria-hidden", String(step < planeStage));
  for (const item of scene.querySelectorAll("[data-from]")) {
    item.hidden = step < Number(item.dataset.from) || step > Number(item.dataset.until);
  }
  const captions = ["整个实坐标平面", "平面内的抛物线 y=x²", "直线 x=1 与抛物线相交于保留下来的点 (1,1)"];
  canvas.setAttribute("aria-label", captions[step-planeStage] || "实切片");
  started = animate && step >= curveStage && !motion.matches ? performance.now() : 0;
  if (!scene.hidden && step >= planeStage) animationFrame = requestAnimationFrame(draw);
}
new MutationObserver(() => update()).observe(scene, {attributes:true, attributeFilter:["hidden", "data-step"]});
new ResizeObserver(() => { if (!animationFrame) animationFrame = requestAnimationFrame(draw); }).observe(canvas);
motion.addEventListener("change", () => update(false));
document.addEventListener("visibilitychange", () => update(false));
update(false);
