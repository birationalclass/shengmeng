"use strict";

const get = (id) => document.getElementById(id);
const slides = Array.from(document.querySelectorAll(".scene"));
const notes = get("notes");
const outline = get("outline");
const fullscreen = get("fullscreen");
const state = { pointX: 1, pointY: 1, parameter: 1, containment: 0, axes: 0, intersection: 1 };
let current = 0;

function math(element, tex, displayMode = false) {
  if (!window.katex) {
    element.textContent = tex;
    return;
  }
  window.katex.render(tex, element, { displayMode, throwOnError: true });
}

for (const element of document.querySelectorAll("[data-m]")) {
  math(element, element.dataset.m, element.classList.contains("formula"));
}

const idealCases = [
  { formula: "(0),\\qquad V(0)=\\mathbb R^2", caption: "没有额外方程，保留整个平面。", text: "商环仍是二元多项式环。" },
  { formula: "(y-x^2),\\qquad V(y-x^2)=\\{(t,t^2):t\\in\\mathbb R\\}", caption: "令 y−x² 为零，保留整条抛物线。", text: "商环是 R[t]，参数仍可变化。" },
  { formula: "(x-1,y-1),\\qquad V(x-1,y-1)=\\{(1,1)\\}", caption: "固定两个坐标，只留下抛物线上的一点。", text: "商环是 R，函数只留下在 (1,1) 的值。" }
];

const axisCases = [
  { formula: "V(xy)=V(x)\\cup V(y)", caption: "选中两条坐标轴。", text: "每个点至少落在一条轴上。没有一条轴能代表整个零点集。" },
  { formula: "\\mathbb R[x,y]/(x)\\cong\\mathbb R[y]", caption: "选中竖轴 x = 0。", text: "只沿竖轴看，函数由 y 决定，商环没有非零零因子。" },
  { formula: "\\mathbb R[x,y]/(y)\\cong\\mathbb R[x]", caption: "选中横轴 y = 0。", text: "只沿横轴看，函数由 x 决定，商环没有非零零因子。" }
];

const lineCases = {
  1: { formula: "\\mathbb R[x]/(x^2-1)\\cong\\mathbb R\\times\\mathbb R", caption: "两个实交点 (−1, 1) 与 (1, 1)。", text: "在两个交点分别取值，得到两个实数。任意两组指定值都可由一次多项式插值实现。" },
  0: { formula: "\\mathbb R[x]/(x^2),\\qquad \\bar x\\ne0,\\quad \\bar x^2=0", caption: "直线与抛物线在原点相切。", text: "实图上只有原点。商环里仍有非零的一次项，记录了重根。" },
  "-1": { formula: "\\mathbb R[x]/(x^2+1)\\cong\\mathbb C", caption: "实坐标平面没有交点。", text: "令 x 取复数 i，代入同态的像是 C，核是 (x²+1)。这个理想在 R[x] 中是极大的。" }
};

function coordinateTerm(variable, value) {
  if (value === 0) return variable;
  return value > 0 ? `${variable}-${value}` : `${variable}+${-value}`;
}

function updateReadouts() {
  get("point-x-value").value = state.pointX;
  get("point-y-value").value = state.pointY;
  get("point-caption").textContent = `在 (${state.pointX}, ${state.pointY}) 取值。`;
  math(get("point-kernel"), String.raw`\ker\mathrm{ev}_{(${state.pointX},${state.pointY})}=(${coordinateTerm("x", state.pointX)},\ ${coordinateTerm("y", state.pointY)})`, true);
  get("parameter-value").value = state.parameter;
  get("parameter-caption").textContent = `参数 t = ${state.parameter} 给出点 (${state.parameter}, ${state.parameter ** 2})。`;

  for (const [id, selection] of [
    ["containment", idealCases[state.containment]],
    ["axes", axisCases[state.axes]],
    ["intersection", lineCases[state.intersection]]
  ]) {
    get(`${id}-caption`).textContent = selection.caption;
    get(`${id}-text`).textContent = selection.text;
    math(get(`${id}-formula`), selection.formula, true);
  }
}

const colors = { grid: "#dedcd3", axis: "#758392", blue: "#102a47", green: "#21665c", rust: "#a4502b" };

function drawPlot(canvas) {
  const { width, height } = canvas.getBoundingClientRect();
  if (!width || !height) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext("2d");
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  const kind = canvas.dataset.plot;
  const wideY = kind === "parabola";
  const symmetric = kind === "point" || kind === "axes";
  const bounds = { left: -2.6, right: 2.6, bottom: symmetric ? -2.6 : -1.5, top: symmetric ? 2.6 : wideY ? 4.7 : 3 };
  const scale = Math.min((width - 18) / (bounds.right - bounds.left), (height - 18) / (bounds.top - bounds.bottom));
  const ox = width / 2;
  const oy = height / 2 + scale * (bounds.top + bounds.bottom) / 2;
  const px = x => ox + x * scale;
  const py = y => oy - y * scale;

  function line(x1, y1, x2, y2, color, weight = 1) {
    ctx.strokeStyle = color;
    ctx.lineWidth = weight;
    ctx.beginPath();
    ctx.moveTo(px(x1), py(y1));
    ctx.lineTo(px(x2), py(y2));
    ctx.stroke();
  }
  function label(text, x, y, color, shiftX = 7, shiftY = -9) {
    ctx.font = "14px system-ui";
    ctx.fillStyle = color;
    ctx.fillText(text, px(x) + shiftX, py(y) + shiftY);
  }
  function point(x, y, text = "") {
    ctx.fillStyle = colors.rust;
    ctx.beginPath();
    ctx.arc(px(x), py(y), 5.5, 0, 2 * Math.PI);
    ctx.fill();
    if (text) label(text, x, y, colors.rust);
  }
  function parabola(color = colors.green, weight = 3) {
    ctx.beginPath();
    const end = Math.sqrt(bounds.top);
    for (let step = 0; step <= 180; step++) {
      const t = -end + (2 * end * step) / 180;
      if (step === 0) ctx.moveTo(px(t), py(t * t));
      else ctx.lineTo(px(t), py(t * t));
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = weight;
    ctx.stroke();
  }
  function intersection(c) {
    parabola();
    line(bounds.left, c, bounds.right, c, colors.blue, 2);
    if (c > 0) {
      point(-Math.sqrt(c), c, "(−1, 1)");
      point(Math.sqrt(c), c, "(1, 1)");
    } else if (c === 0) {
      point(0, 0, "(0, 0)");
    }
  }
  if (kind === "containment" && state.containment === 0) {
    ctx.fillStyle = "#e0eae0";
    ctx.fillRect(px(bounds.left), py(bounds.top), (bounds.right - bounds.left) * scale, (bounds.top - bounds.bottom) * scale);
  }
  for (let x = -2; x <= 2; x++) line(x, bounds.bottom, x, bounds.top, colors.grid);
  for (let y = Math.ceil(bounds.bottom); y <= bounds.top; y++) line(bounds.left, y, bounds.right, y, colors.grid);
  line(bounds.left, 0, bounds.right, 0, colors.axis);
  line(0, bounds.bottom, 0, bounds.top, colors.axis);
  label("x", bounds.right, 0, colors.axis, -10);
  label("y", 0, bounds.top, colors.axis, 8, 8);

  if (kind === "cover") intersection(1);
  if (kind === "intersection") intersection(state.intersection);
  if (kind === "point") {
    line(state.pointX, 0, state.pointX, state.pointY, colors.rust);
    line(0, state.pointY, state.pointX, state.pointY, colors.rust);
    const pointLabel = `(${state.pointX}, ${state.pointY})`;
    point(state.pointX, state.pointY);
    label(pointLabel, state.pointX, state.pointY, colors.rust, state.pointX > 1 ? -59 : 8);
  }
  if (kind === "parabola") {
    parabola();
    point(state.parameter, state.parameter ** 2);
  }
  if (kind === "containment") {
    if (state.containment === 1) parabola();
    if (state.containment === 2) {
      parabola(colors.grid, 2);
      point(1, 1, "(1, 1)");
    }
  }
  if (kind === "axes") {
    if (state.axes !== 2) line(0, bounds.bottom, 0, bounds.top, colors.green, 4);
    if (state.axes !== 1) line(bounds.left, 0, bounds.right, 0, colors.blue, 4);
  }
}

function drawCurrent() {
  for (const canvas of slides[current].querySelectorAll("canvas")) drawPlot(canvas);
}

for (const [id, key] of [["point-x", "pointX"], ["point-y", "pointY"], ["parameter", "parameter"]]) {
  get(id).addEventListener("input", (event) => {
    state[key] = Number(event.target.value);
    updateReadouts();
    drawCurrent();
  });
}
for (const group of document.querySelectorAll("[data-control]")) {
  group.addEventListener("click", (event) => {
    const target = event.target.closest("button[data-value]");
    if (!target) return;
    state[group.dataset.control] = Number(target.dataset.value);
    for (const button of group.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(button === target));
    }
    updateReadouts();
    drawCurrent();
  });
}

const outlineButtons = slides.map((slide, index) => {
  const li = document.createElement("li");
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = slide.dataset.title;
  button.addEventListener("click", () => {
    outline.close();
    show(index);
  });
  li.append(button);
  get("outline-items").append(li);
  return button;
});

function show(index, { updateHash = true, focus = true } = {}) {
  const next = Math.max(0, Math.min(slides.length - 1, index));
  slides[current].hidden = next !== current;
  outlineButtons[current].removeAttribute("aria-current");
  current = next;
  const slide = slides[current];
  slide.hidden = false;
  outlineButtons[current].setAttribute("aria-current", "step");
  get("previous").disabled = current === 0;
  get("next").disabled = current === slides.length - 1;
  get("folio").textContent = `${current + 1} / ${slides.length}`;
  get("page-title").textContent = slide.dataset.title;
  get("notes-text").textContent = slide.querySelector("template.speaker").content.textContent.trim();
  if (updateHash) history.replaceState(null, "", `#${slide.id}`);
  if (focus) {
    slide.tabIndex = -1;
    slide.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  drawCurrent();
}

function showHash() {
  const index = slides.findIndex(slide => `#${slide.id}` === location.hash);
  show(index < 0 ? 0 : index, { updateHash: false, focus: false });
}

function toggleNotes(force) {
  const open = force ?? notes.hidden;
  notes.hidden = !open;
  get("notes-button").setAttribute("aria-expanded", String(open));
}

function showOutline() {
  if (outline.open) outline.close();
  else {
    outline.showModal();
    outlineButtons[current].focus();
  }
}

async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    fullscreen.title = "此浏览器未能进入全屏";
  }
}

document.addEventListener("fullscreenchange", () => {
  fullscreen.setAttribute("aria-label", document.fullscreenElement ? "退出全屏" : "进入全屏");
});
fullscreen.hidden = !document.fullscreenEnabled;
fullscreen.addEventListener("click", toggleFullscreen);
get("previous").addEventListener("click", () => show(current - 1));
get("next").addEventListener("click", () => show(current + 1));
get("outline-button").addEventListener("click", showOutline);
get("notes-button").addEventListener("click", () => toggleNotes());
get("close-notes").addEventListener("click", () => {
  toggleNotes(false);
  get("notes-button").focus();
});
window.addEventListener("hashchange", showHash);
window.addEventListener("resize", drawCurrent);
document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented || outline.open) return;
  const target = event.target;
  if (target instanceof HTMLElement && (target.isContentEditable || target.closest("input,textarea,select"))) return;
  const interactive = target instanceof HTMLElement && Boolean(target.closest("button,summary,a"));
  if (["ArrowRight", "PageDown"].includes(event.key) || (!interactive && event.key === " ")) {
    event.preventDefault();
    show(current + 1);
  }
  if (["ArrowLeft", "PageUp"].includes(event.key)) {
    event.preventDefault();
    show(current - 1);
  }
  if (event.key.toLowerCase() === "n") toggleNotes();
  if (event.key.toLowerCase() === "o") showOutline();
  if (event.key.toLowerCase() === "f" && !fullscreen.hidden) toggleFullscreen();
});

for (const slide of slides) slide.hidden = true;
updateReadouts();
showHash();
