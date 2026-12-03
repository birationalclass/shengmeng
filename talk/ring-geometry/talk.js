"use strict";

const get = (id) => document.getElementById(id);
const slides = Array.from(document.querySelectorAll(".scene"));
const fullscreen = get("fullscreen");
const talkHome = get("talk-home");
const sandIntro = get("sand-intro");
const stage = get("stage");
let formingRing = false;
let current = 0;
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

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

function adjacentStep(slide, direction) {
  const step = Number(slide.dataset.step) + direction;
  return step >= 0 && step < Number(slide.dataset.steps) ? step : null;
}

function updateNavigation() {
  const slide = slides[current];
  const canStepBack = adjacentStep(slide, -1) !== null;
  const canStepAhead = adjacentStep(slide, 1) !== null;
  const buttons = [
    [get("previous"), canStepBack ? "上一步" : "上一页", current === 0 && !canStepBack],
    [get("next"), canStepAhead ? "下一步" : "下一页", current === slides.length - 1 && !canStepAhead]
  ];
  for (const [button, label, disabled] of buttons) {
    button.disabled = disabled;
    button.setAttribute("aria-label", label);
    button.title = label;
  }
  const page = current + 1;
  get("cover-advance").hidden = current !== 0;
  get("folio-number").textContent = page;
  get("folio-announcement").textContent = "第 " + page + " 页，共 " + slides.length + " 页";
}

function advance(direction, skipSteps = false) {
  const slide = slides[current];
  const step = skipSteps ? null : adjacentStep(slide, direction);
  if (step !== null) {
    slide.dataset.step = String(step);
    updateNavigation();
    return;
  }
  const next = current + direction;
  if (next >= 0 && next < slides.length) show(next);
}

const ringVerse = Array.from(get("ring-verse").querySelectorAll("[data-lang]"));
const verseHoldMs = 8000;
let verseLanguage = "en";
let verseTimer;

function scheduleVerseSwitch() {
  clearTimeout(verseTimer);
  if (!sandIntro.hidden || slides[current].id !== "cover" || document.hidden || !document.hasFocus()) return;
  verseTimer = setTimeout(switchVerse, verseHoldMs);
}

function switchVerse() {
  verseLanguage = verseLanguage === "en" ? "zh" : "en";
  for (const verse of ringVerse) {
    verse.setAttribute("aria-hidden", String(verse.dataset.lang !== verseLanguage));
  }
  scheduleVerseSwitch();
}

window.addEventListener("blur", () => clearTimeout(verseTimer));
window.addEventListener("focus", scheduleVerseSwitch);
document.addEventListener("visibilitychange", scheduleVerseSwitch);
window.addEventListener("pagehide", () => clearTimeout(verseTimer));
window.addEventListener("pageshow", scheduleVerseSwitch);

function show(index, { updateHash = true, focus = true } = {}) {
  sandIntro.hidden = true;
  formingRing = false;
  stage.classList.remove("is-sand-forming");
  slides[0].removeAttribute("inert");
  slides[0].classList.remove("is-cover-arriving");
  const next = Math.max(0, Math.min(slides.length - 1, index));
  stage.classList.toggle("is-daybreak", current === 0 && !slides[0].hidden && next > 0);
  slides[current].hidden = next !== current;
  current = next;
  const slide = slides[current];
  slide.hidden = false;
  scheduleVerseSwitch();
  updateNavigation();
  get("page-title").textContent = slide.dataset.title;
  if (updateHash) history.replaceState(null, "", `#${slide.id}`);
  if (focus) {
    slide.tabIndex = -1;
    slide.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

function showHash() {
  const index = slides.findIndex(slide => `#${slide.id}` === location.hash);
  show(index < 0 ? 0 : index, { updateHash: false, focus: false });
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
  const label = document.fullscreenElement ? "退出全屏" : "进入全屏";
  fullscreen.setAttribute("aria-label", label);
  fullscreen.title = label;
});
fullscreen.hidden = !document.fullscreenEnabled;
fullscreen.addEventListener("click", (event) => {
  // Native button activation from a keyboard produces a click with detail 0.
  if (event.pointerType || event.detail > 0) toggleFullscreen();
});
for (const control of [talkHome, fullscreen]) {
  control.addEventListener("pointerdown", event => {
    if (event.isPrimary && event.pointerType !== "mouse") control.classList.add("is-touch-pressed");
  });
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
    control.addEventListener(type, () => control.classList.remove("is-touch-pressed"));
  }
}
get("previous").addEventListener("click", () => advance(-1));
get("next").addEventListener("click", () => advance(1));
get("cover-advance").addEventListener("click", () => advance(1));

function showSandIntro() {
  sandIntro.hidden = false;
  get("previous").disabled = true;
  const next = get("next");
  next.setAttribute("aria-label", "进入封面");
  next.title = "进入封面";
}

function getRingFormationTarget() {
  const ringCanvas = get("ring-cover-animation").getBoundingClientRect();
  const introCanvas = get("sand-intro-canvas").getBoundingClientRect();
  if (!ringCanvas.width || !ringCanvas.height || !introCanvas.width || !introCanvas.height) {
    return new Float32Array(0);
  }
  const target = window.RingTalkCover.projectTarget({ width: ringCanvas.width, height: ringCanvas.height }).slice();
  for (let i = 0; i < target.length; i += 2) {
    target[i] = (ringCanvas.left - introCanvas.left + target[i] * ringCanvas.width) / introCanvas.width;
    target[i + 1] = (ringCanvas.top - introCanvas.top + target[i + 1] * ringCanvas.height) / introCanvas.height;
  }
  return target;
}

function startCover() {
  if (formingRing || sandIntro.hidden) return;
  formingRing = true;
  const complete = () => {
    if (!formingRing) return;
    const animated = stage.classList.contains("is-sand-forming");
    show(0);
    if (animated) slides[0].classList.add("is-cover-arriving");
  };
  const formRing = () => {
    if (!formingRing) return;
    if (!window.RingTalkCover || motionPreference.matches) {
      complete();
      return;
    }
    stage.classList.add("is-sand-forming");
    slides[0].setAttribute("inert", "");
    slides[0].hidden = false;
    const event = new CustomEvent("ring-form", {
      cancelable: true,
      detail: { target: getRingFormationTarget, complete }
    });
    if (sandIntro.dispatchEvent(event)) complete();
  };
  if (!window.RingTalkCover && document.readyState !== "complete") {
    window.addEventListener("load", formRing, { once: true });
  } else {
    formRing();
  }
}

document.addEventListener("click", event => {
  if (sandIntro.hidden || fullscreen.contains(event.target) || talkHome.contains(event.target)) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  startCover();
}, true);
window.addEventListener("hashchange", showHash);
document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
  if (!sandIntro.hidden) {
    const toolbarLink = event.target === fullscreen || event.target === talkHome;
    if (toolbarLink && (event.key === "Enter" || event.key === " ")) return;
    if (["Enter", " ", "ArrowRight", "PageDown"].includes(event.key)) {
      event.preventDefault();
      if (!event.repeat) startCover();
    }
    return;
  }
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
});

for (const slide of slides) slide.hidden = true;
if (!location.hash || location.hash === "#cover") showSandIntro();
else showHash();
