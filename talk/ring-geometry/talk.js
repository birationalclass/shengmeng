"use strict";

const get = (id) => document.getElementById(id);
const slides = Array.from(document.querySelectorAll(".scene"));
const notes = get("notes");
const outline = get("outline");
const fullscreen = get("fullscreen");
const state = { pointX: 1, pointY: 1, parameter: 1, containment: 0, axes: 0, intersection: 1 };
let current = 0;

const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
let motionFrame = 0;
let playbackTimer = 0;
let playing = null;
let visual;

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

const weakCases = [
  {
    height: 1, complex: 0, detail: 0,
    beat: "两点各在一边",
    formula: String.raw`c=1,\quad x=\pm1,\quad y=1`,
    text: "如果继续降下直线，这两点会怎样？",
    caption: "这里画的是实坐标 (x,y)，两个标记是真正的交点。"
  },
  {
    height: 0, complex: 0, detail: 0,
    beat: "两点在原点相遇",
    formula: String.raw`c=0,\quad V_{\mathbb R}(x^2,y)=\{(0,0)\}`,
    text: "只有一个不同的零点。消元得到的 x² 在这里有二重根。",
    caption: "直线与抛物线在原点相切。点的位置与重数是两件事。"
  },
  {
    height: -1, complex: 0, detail: 0,
    beat: "图上没有交点了",
    formula: String.raw`x^2=-1,\qquad V_{\mathbb R}(y-x^2,y+1)=\varnothing`,
    text: "问题留在这里。没有实数解，换一个底域会怎样？",
    caption: "仍在实平面观察。直线 y = −1 与这条抛物线没有实交点。"
  },
  {
    height: -1, complex: 1, detail: 0,
    beat: "同一个方程，重新看见两点",
    formula: String.raw`V_{\mathbb C}(y-x^2,y+1)=\{(i,-1),(-i,-1)\}`,
    text: "右图改画 x 的复数坐标，y 的值仍为 −1。",
    caption: "两点画在复数 x 平面的虚轴上。原系统的解是 ℂ² 中的 (±i,−1)。"
  },
  {
    height: -1, complex: 1, detail: 1,
    beat: "每个点都给出一个极大理想",
    formula: String.raw`\mathfrak m_\pm=(x\mp i,y+1)`,
    text: "",
    caption: "复数点与其代入同态的核相对应。"
  }
];

const strongCases = [
  {
    formula: String.raw`J=(x^2,y)\subseteq\mathbb C[x,y]`,
    text: "在抛物线与 y=0 相切时，消元给出两个关系 x²=0 和 y=0。",
    caption: "从相切的两个方程得到理想 J。"
  },
  {
    formula: String.raw`V_{\mathbb C}(J)=\{(0,0)\}`,
    text: "对复数坐标，x²=0 迫使 x=0，所以只有原点。",
    caption: "原点是唯一的不同零点。"
  },
  {
    formula: String.raw`x\in\mathcal I(V_{\mathbb C}(J)),\qquad x\notin J,\qquad x^2\in J`,
    text: "x 在原点消失，但其类在原商环中非零。原点评价在商环中只取余式的常数项。",
    caption: "商环中的一次项非零，平方为零。"
  },
  {
    formula: String.raw`\mathcal I(V_{\mathbb C}(J))=(x,y)=\sqrt J`,
    text: "零点仍是原点。把 x 也模掉，商环只剩常数项。",
    caption: "零点保持。由原商环到约化后的商环，一次项被送到零。"
  }
];

const sequences = { weak: weakCases, strong: strongCases };
state.weak = 0;
state.strong = 0;

function coordinateTerm(variable, value) {
  if (value === 0) return variable;
  return value > 0 ? `${variable}-${value}` : `${variable}+${-value}`;
}

function updateReadouts(key) {
  if (!key || key === "pointX" || key === "pointY") {
    get("point-x-value").value = state.pointX;
    get("point-y-value").value = state.pointY;
    get("point-caption").textContent = '在 (' + state.pointX + ', ' + state.pointY + ') 取值。';
    const x = coordinateTerm("x", state.pointX);
    const y = coordinateTerm("y", state.pointY);
    const point = '(' + state.pointX + ',' + state.pointY + ')';
    math(get("point-kernel"), "\\ker\\mathrm{ev}_{" + point + "}=(" + x + ",\\ " + y + ")", true);
  }
  if (!key || key === "parameter") {
    get("parameter-value").value = state.parameter;
    get("parameter-caption").textContent = '参数 t = ' + state.parameter + ' 给出点 (' + state.parameter + ', ' + (state.parameter ** 2) + ')。';
  }

  for (const [id, selection] of [
    ["containment", idealCases[state.containment]],
    ["axes", axisCases[state.axes]],
    ["intersection", lineCases[state.intersection]],
    ["weak", weakCases[state.weak]],
    ["strong", strongCases[state.strong]]
  ]) {
    if (key && key !== id) continue;
    if (selection.caption) get(id + "-caption").textContent = selection.caption;
    get(id + "-text").textContent = selection.text;
    math(get(id + "-formula"), selection.formula, true);
    const group = document.querySelector('[data-control="' + id + '"]');
    for (const button of group.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(Number(button.dataset.value) === state[id]));
    }
  }
  if (!key || key === "weak") {
    get("weak-beat").textContent = weakCases[state.weak].beat;
    const revealed = state.weak === weakCases.length - 1;
    get("weak-text").hidden = revealed;
    get("weak-theorem").hidden = !revealed;
    get("weak-equivalence").hidden = !revealed;
  }
}

function targetVisual() {
  return {
    pointX: state.pointX,
    pointY: state.pointY,
    parameter: state.parameter,
    intersection: state.intersection,
    planeOpacity: state.containment === 0 ? 1 : 0,
    curveOpacity: state.containment === 1 ? 1 : state.containment === 2 ? .16 : 0,
    containmentPointOpacity: state.containment === 2 ? 1 : 0,
    verticalOpacity: state.axes !== 2 ? 1 : 0,
    horizontalOpacity: state.axes !== 1 ? 1 : 0,
    height: weakCases[state.weak].height,
    complex: weakCases[state.weak].complex,
    detail: weakCases[state.weak].detail,
    phase: state.strong
  };
}

function parameterLabel(value, exact) {
  if (exact) return 'c = ' + String(value).replace("-", "−");
  if (value === 0) return "c = 0";
  const display = Math.abs(value) < .005 ? value.toExponential(1) : value.toFixed(2);
  return 'c ≈ ' + display.replaceAll("-", "−");
}

function drawCurrent() {
  const slide = slides[current];
  for (const canvas of slide.querySelectorAll("canvas")) {
    const kind = canvas.dataset.plot;
    if (kind === "weak-real" || kind === "weak") {
      const opacity = kind === "weak-real" ? 1 - visual.complex : visual.complex;
      canvas.style.opacity = opacity;
      canvas.setAttribute("aria-hidden", String(opacity < .5));
      if (opacity === 0) continue;
      if (kind === "weak-real") window.RealPlots?.draw(canvas, "intersection", { ...visual, intersection: visual.height });
      else window.NullstellensatzPlot?.draw(canvas, kind, visual);
    } else if (kind === "strong") {
      window.NullstellensatzPlot?.draw(canvas, kind, visual);
    } else {
      window.RealPlots?.draw(canvas, kind, visual);
    }
  }
  if (slide.id === "intersection") {
    get("intersection-parameter").textContent = parameterLabel(visual.intersection, visual.intersection === state.intersection);
  }
  if (slide.dataset.sequence === "weak") {
    get("weak-parameter").textContent = parameterLabel(visual.height, visual.height === weakCases[state.weak].height);
    const field = visual.complex === 0
      ? "实坐标 (x,y) 平面"
      : visual.complex === 1 ? "复数 x 平面" : "切换观察坐标";
    get("weak-plane-mode").textContent = field;
  }
}

function smoothStep(t) {
  return t * t * (3 - 2 * t);
}

function interpolateRootHeight(start, end, t) {
  const from = Math.sign(start) * Math.sqrt(Math.abs(start));
  const to = Math.sign(end) * Math.sqrt(Math.abs(end));
  let radius;
  if (from * to < 0) {
    // Stop at the origin before changing axes. The signed square remains c.
    const meet = Math.abs(from) / (Math.abs(from) + Math.abs(to));
    radius = t <= meet
      ? from * (1 - smoothStep(t / meet))
      : to * smoothStep((t - meet) / (1 - meet));
  } else {
    radius = from + (to - from) * smoothStep(t);
  }
  return Math.sign(radius) * radius * radius;
}

function animateChange(key) {
  cancelAnimationFrame(motionFrame);
  const slide = slides[current];
  const from = visual;
  const to = targetVisual();
  const duration = ["pointX", "pointY", "parameter"].includes(key) ? 180 : 760;
  const fromTime = performance.now();
  const finish = () => {
    visual = to;
    slide.classList.remove("is-transitioning");
    updateReadouts(key);
    drawCurrent();
    updateNavigation();
  };

  updateNavigation();
  const group = slide.querySelector("[data-control]");
  if (group) {
    for (const button of group.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(Number(button.dataset.value) === state[group.dataset.control]));
    }
  }
  if (motionPreference.matches) {
    finish();
    return;
  }

  slide.classList.add("is-transitioning");
  const frame = (now) => {
    if (now - fromTime >= duration) {
      finish();
      return;
    }
    const t = Math.max(0, (now - fromTime) / duration);
    const progress = smoothStep(t);
    visual = Object.fromEntries(Object.entries(to).map(([name, end]) => [
      name, from[name] + (end - from[name]) * progress
    ]));
    visual.intersection = interpolateRootHeight(from.intersection, to.intersection, t);
    visual.height = interpolateRootHeight(from.height, to.height, t);
    drawCurrent();
    motionFrame = requestAnimationFrame(frame);
  };
  motionFrame = requestAnimationFrame(frame);
}

function setCase(key, value) {
  if (state[key] === value) return;
  state[key] = value;
  animateChange(key);
}

function stopPlayback() {
  clearTimeout(playbackTimer);
  playbackTimer = 0;
  if (!playing) return;
  const button = document.querySelector('[data-play="' + playing + '"]');
  button.setAttribute("aria-pressed", "false");
  button.textContent = "▶ 播放演示";
  playing = null;
}

function scheduleNextStep(name) {
  playbackTimer = setTimeout(() => {
    if (playing !== name) return;
    const next = state[name] + 1;
    if (next >= sequences[name].length) {
      stopPlayback();
      return;
    }
    setCase(name, next);
    scheduleNextStep(name);
  }, name === "weak" && state.weak === 2 ? 4900 : 3000);
}

for (const [id, key] of [["point-x", "pointX"], ["point-y", "pointY"], ["parameter", "parameter"]]) {
  get(id).addEventListener("input", (event) => setCase(key, Number(event.target.value)));
}
for (const group of document.querySelectorAll("[data-control]")) {
  group.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-value]");
    if (!button) return;
    stopPlayback();
    setCase(group.dataset.control, Number(button.dataset.value));
  });
}
for (const button of document.querySelectorAll("[data-play]")) {
  button.addEventListener("click", () => {
    if (playing) {
      stopPlayback();
      return;
    }
    const name = button.dataset.play;
    playing = name;
    button.setAttribute("aria-pressed", "true");
    button.textContent = "Ⅱ 暂停演示";
    if (state[name] === sequences[name].length - 1) setCase(name, 0);
    scheduleNextStep(name);
  });
}

function updateNavigation() {
  const slide = slides[current];
  const name = slide.dataset.sequence;
  const canStepBack = name && state[name] > 0;
  const canStepAhead = name && state[name] < sequences[name].length - 1;
  const buttons = [
    [get("previous"), canStepBack ? "上一步" : "上一页", current === 0 && !canStepBack],
    [get("next"), canStepAhead ? "下一步" : "下一页", current === slides.length - 1 && !canStepAhead]
  ];
  for (const [button, label, disabled] of buttons) {
    button.disabled = disabled;
    button.setAttribute("aria-label", label);
    button.title = label;
  }
  get("folio").textContent = (current + 1) + " / " + slides.length;
}

function advance(direction, skipSteps = false) {
  stopPlayback();
  const name = slides[current].dataset.sequence;
  if (name && !skipSteps) {
    const step = state[name] + direction;
    if (step >= 0 && step < sequences[name].length) {
      setCase(name, step);
      return;
    }
  }
  show(current + direction);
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
  stopPlayback();
  cancelAnimationFrame(motionFrame);
  slides[current].classList.remove("is-transitioning");
  visual = targetVisual();
  updateReadouts();
  const next = Math.max(0, Math.min(slides.length - 1, index));
  slides[current].hidden = next !== current;
  outlineButtons[current].removeAttribute("aria-current");
  current = next;
  const slide = slides[current];
  slide.hidden = false;
  outlineButtons[current].setAttribute("aria-current", "step");
  updateNavigation();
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
get("previous").addEventListener("click", () => advance(-1));
get("next").addEventListener("click", () => advance(1));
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
    advance(1, event.key === "PageDown");
  }
  if (["ArrowLeft", "PageUp"].includes(event.key)) {
    event.preventDefault();
    advance(-1, event.key === "PageUp");
  }
  if (event.key === "Escape") stopPlayback();
  if (event.key.toLowerCase() === "n") toggleNotes();
  if (event.key.toLowerCase() === "o") showOutline();
  if (event.key.toLowerCase() === "f" && !fullscreen.hidden) toggleFullscreen();
});

for (const slide of slides) slide.hidden = true;
showHash();
