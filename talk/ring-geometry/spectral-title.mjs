// Adapted from study/spectral/boot.js. Each moving band contains a copy of
// the whole shaped line, so the stationary and animated glyphs align exactly.
function assembleTitle(cover, title) {
  const face = title.querySelector(":scope > .loader-title-face");
  const depth = title.querySelector(":scope > .loader-title-depth");
  const text = face?.firstChild;
  if (!depth || text?.nodeType !== Node.TEXT_NODE || !text.textContent.trim()) return () => {};

  const letters = [], animations = [];
  let cancelled = false;
  function cancel() {
    if (cancelled) return;
    cancelled = true;
    for (const animation of animations) animation.cancel();
    for (const letter of letters) letter.remove();
    title.classList.remove("is-assembling", "is-assembled");
    cover.classList.remove("cover-intro");
    window.removeEventListener("resize", cancel);
  }

  cover.classList.add("cover-intro");
  title.classList.add("is-assembling");
  window.addEventListener("resize", cancel, {once:true});

  async function enter() {
    // Measure the actual display font, including this Talk's own glyph subset.
    const style = getComputedStyle(title);
    try {
      await document.fonts?.load(style.fontWeight + " " + style.fontSize + " " + style.fontFamily, text.data);
    } catch { /* Use the already available fallback face. */ }
    if (cancelled) return;

    const bounds = title.getBoundingClientRect();
    if (!bounds.width) { cancel(); return; }
    const starts = [];
    const range = document.createRange();
    let offset = 0;
    for (const glyph of text.data) {
      range.setStart(text, offset);
      offset += glyph.length;
      range.setEnd(text, offset);
      if (glyph.trim()) starts.push(range.getBoundingClientRect().left - bounds.left);
    }

    const bleed = .12 * parseFloat(style.fontSize);
    for (const [i, start] of starts.entries()) {
      const band = document.createElement("span");
      band.className = "loader-title-letter";
      band.setAttribute("aria-hidden", "true");
      const left = i === 0 ? -bleed : start;
      const right = i === starts.length - 1 ? bounds.width + bleed : starts[i + 1];
      band.style.clipPath = `inset(-.12em ${bounds.width - right}px -.12em ${left}px)`;
      band.append(depth.cloneNode(true), face.cloneNode(true));
      letters.push(band);
    }
    title.append(...letters);

    for (const band of letters) {
      const distance = (Math.random() < .5 ? -1 : 1) * (55 + Math.random() * Math.min(170, innerHeight * .2));
      animations.push(band.animate([
        {transform:`translateY(${distance}px)`, opacity:0},
        {transform:"none", opacity:1}
      ], {
        duration:1300 + Math.random() * 500, delay:Math.random() * 320,
        easing:"cubic-bezier(.16,1,.3,1)", fill:"both"
      }));
    }
    try { await Promise.all(animations.map(animation => animation.finished)); }
    catch { return; }
    if (cancelled) return;
    // The original starts its synchronous twelve-second metallic sweep on these
    // same settled faces, avoiding a last-frame jump in the glyphs or their shadow.
    title.classList.replace("is-assembling", "is-assembled");
    cover.classList.remove("cover-intro");
  }

  enter().catch(cancel);
  return cancel;
}

const title = document.getElementById("ring-cover-title");
const cover = title?.closest("#cover");
const stage = cover?.closest("#stage");
if (stage) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let entered = false;
  let stop = () => {};
  function sync() {
    const visible = !cover.hidden && !stage.classList.contains("is-sand-forming");
    if (!visible) {
      stop();
      entered = false;
    } else if (document.hidden || reduced.matches) {
      stop();
    } else if (!entered && Element.prototype.animate) {
      entered = true;
      stop = assembleTitle(cover, title);
    }
  }
  const observer = new MutationObserver(sync);
  observer.observe(cover, {attributes:true, attributeFilter:["hidden"]});
  observer.observe(stage, {attributes:true, attributeFilter:["class"]});
  document.addEventListener("visibilitychange", sync);
  reduced.addEventListener("change", sync);
  sync();
}
