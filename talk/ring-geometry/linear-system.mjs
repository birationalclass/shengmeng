import { mountPlanes } from "./linear-planes.mjs?v=20261203";

const page = document.getElementById("linear-system");
const canvas = document.getElementById("linear-planes");
const picture = page.querySelector(".linear-geometry");
const readout = document.getElementById("linear-geometry-caption");
const controller = mountPlanes(canvas);
const descriptions = [
  "",
  "第一张平面 P₁ 上的每个点都满足 x + y + z = 4。",
  "加入 P₂ 后，公共解组成一条直线 L₁₂ = {(t + 1, t, 3 − 2t) | t ∈ ℝ}。",
  "加入 P₃ 后，L₁₂ 上只有 t = 1 满足 z = 1。三条两两交线交于 P = (2, 1, 1)。"
];

function present() {
  const step = Number(page.dataset.step);
  const planes = Math.max(0, step - 3);
  page.classList.toggle("linear-split", planes > 0);
  for (const block of page.querySelectorAll("[data-linear-from]")) {
    block.hidden = step < Number(block.dataset.linearFrom) || step > Number(block.dataset.linearTo);
  }
  picture.setAttribute("aria-hidden", String(planes === 0));
  canvas.tabIndex = planes ? 0 : -1;
  readout.textContent = descriptions[planes];
  if (planes) canvas.setAttribute("aria-label", descriptions[planes]);
  controller.setStage(planes);
  if (!page.hidden) controller.draw();
}
new MutationObserver(present).observe(page, { attributes:true, attributeFilter:["data-step","hidden"] });
present();
