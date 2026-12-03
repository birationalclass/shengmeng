"use strict";

(() => {
  const c = {
    bg: "#fbf8f1", grid: "#ddd8cc", axis: "#868374", ticks: "#526474",
    curve: "#294660", secondary: "#a38247", level: "#7c5d2d", ink: "#102a47", point: "#fffdf8", plane: "#e1e6e7", focus: "#ac8040"
  };
  const font = '"Avenir Next", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif';
  const number = n => String(n).replace("-", "−");

  function draw(canvas, kind, visual) {
    const { width: w, height: h } = canvas.getBoundingClientRect();
    if (w < 70 || h < 70) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const pw = Math.round(w * ratio), ph = Math.round(h * ratio);
    if (canvas.width !== pw) canvas.width = pw;
    if (canvas.height !== ph) canvas.height = ph;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(pw / w, 0, 0, ph / h, 0, 0);
    ctx.fillStyle = c.bg;
    ctx.fillRect(0, 0, w, h);

    const compact = w < 440 || h < 240;
    const symmetric = kind === "axes" || kind === "point";
    const high = symmetric ? 2.65 : kind === "parabola" ? 4.65 : kind === "linear" ? 4 : 3;
    const low = symmetric ? -2.65 : -1.55;
    const margin = compact ? 14 : 22;
    const scale = Math.min((w - 2 * margin) / 5.65, (h - 2 * margin) / (high - low));
    const y0 = h / 2 + (high + low) * scale / 2;
    const x = value => w / 2 + value * scale;
    const y = value => y0 - value * scale;
    const span = Math.min((w / 2 - margin) / scale, 4.5);
    const left = x(-span), right = x(span), top = y(high), bottom = y(low);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    function segment(a, b, d, e, color, weight = 1, dash = []) {
      ctx.beginPath();
      ctx.moveTo(a, b);
      ctx.lineTo(d, e);
      ctx.setLineDash(dash);
      ctx.strokeStyle = color;
      ctx.lineWidth = weight;
      ctx.stroke();
      ctx.setLineDash([]);
    }

    function text(value, xx, yy, color = c.ticks, align = "left", small = false) {
      const size = small ? (compact ? 11 : 12) : (compact ? 13 : 15);
      ctx.font = (small ? "500 " : "600 ") + size + "px " + font;
      const length = ctx.measureText(value).width;
      let start = xx - (align === "right" ? length : align === "center" ? length / 2 : 0);
      start = Math.max(4, Math.min(w - length - 4, start));
      yy = Math.max(size / 2 + 3, Math.min(h - size / 2 - 3, yy));
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.strokeStyle = c.bg;
      ctx.lineWidth = 4;
      ctx.strokeText(value, start, yy);
      ctx.fillStyle = color;
      ctx.fillText(value, start, yy);
    }

    function opacity(value, paint) {
      if (value <= 0) return;
      ctx.save();
      ctx.globalAlpha *= Math.min(value, 1);
      paint();
      ctx.restore();
    }

    function mark(xx, yy, tangent = false) {
      const cx = x(xx), cy = y(yy);
      ctx.save();
      if (tangent) {
        ctx.beginPath();
        ctx.arc(cx, cy, 9, 0, 2 * Math.PI);
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = c.focus;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(cx, cy, compact ? 4 : 4.7, 0, 2 * Math.PI);
      ctx.fillStyle = c.point;
      ctx.fill();
      ctx.strokeStyle = c.ink;
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.restore();
    }

    function parabola(tag = true) {
      const end = Math.sqrt(high);
      ctx.beginPath();
      ctx.moveTo(x(-end), top);
      // Under this affine projection the quadratic Bézier is exactly y = x².
      ctx.quadraticCurveTo(x(0), y(-high), x(end), top);
      ctx.strokeStyle = c.curve;
      ctx.lineWidth = compact ? 2.7 : 3.2;
      ctx.stroke();
      if (tag) {
        const labelY = high * .82;
        text("y = x²", x(-Math.sqrt(labelY)) - 7, y(labelY) - 2, c.curve, "right");
      }
    }

    if (kind === "jets") {
      const slope = visual.slope;
      const focus = Math.max(0, Math.min(1, Number(visual.jetDifferenceOnly) || 0));
      const split = h * .52;
      const top1 = compact ? 27 : 37, end1 = split - 9;
      const sharedTop = split + (compact ? 24 : 32), end2 = h - 21;
      const divider = split * (1 - focus);
      const top2 = sharedTop + (top1 - sharedTop) * focus;
      const extent = 1.5;
      // Keep the x coordinates fixed throughout the change of view. Only the
      // lower panel's independent vertical axis expands as the upper plot fades.
      const dx = Math.min(w - 2 * margin - 10, h * 1.65) / (2 * extent);
      const sharedUnit = Math.min(end1 - top1, end2 - sharedTop) / 6.8;
      const differenceUnit = sharedUnit + ((end2 - top1) / 6.8 - sharedUnit) * focus;
      const xx = a => w / 2 + a * dx;
      const valueAt = b => (top1 + end1) / 2 - (b - 1) * sharedUnit;
      const differenceAt = b => (top2 + end2) / 2 - b * differenceUnit;
      const lo = xx(-extent), hi = xx(extent);

      function axes(start, end, zeroY) {
        for (const tick of [-1, 1]) segment(xx(tick), start, xx(tick), end, c.grid);
        segment(xx(0), start, xx(0), end, c.axis);
        segment(lo, zeroY, hi, zeroY, c.axis);
        for (const tick of [-1, 0, 1]) segment(xx(tick), zeroY - 2, xx(tick), zeroY + 3, c.axis);
      }
      function sample(center) {
        ctx.save();
        ctx.fillStyle = c.point;
        ctx.beginPath();
        ctx.arc(xx(0), center, compact ? 3.8 : 4.5, 0, 2 * Math.PI);
        ctx.fill();
        ctx.strokeStyle = c.ink;
        ctx.lineWidth = 1.8;
        ctx.stroke();
        ctx.restore();
      }

      opacity(1 - focus, () => {
        axes(top1, end1, valueAt(0));
        text("f = 1", lo, top1 - 14, c.curve);
        text("g = 1 + bx", hi, top1 - 14, c.level, "right");
        segment(lo, valueAt(1), hi, valueAt(1), c.curve, 3.2);
        segment(lo, valueAt(1 - slope * extent), hi, valueAt(1 + slope * extent), c.secondary, 2.5, [7, 4]);
        sample(valueAt(1));
        text("(0, 1)", xx(0) + 8, valueAt(1) + (slope < 0 ? -14 : 15), c.ink);
        if (slope === 0) text("两线重合", xx(0), top1 - 14, c.ink, "center", true);
      });

      ctx.fillStyle = c.bg;
      ctx.fillRect(0, divider, w, h - divider);
      opacity(1 - focus, () => segment(lo, divider, hi, divider, c.grid));
      const headingY = divider + 12;
      text("Δ(x) = g(x) − f(x) = bx", lo, headingY, c.level);
      if (slope === 0) text("Δ ≡ 0", hi, headingY, c.ink, "right", true);
      axes(top2, end2, differenceAt(0));
      segment(lo, differenceAt(-slope * extent), hi, differenceAt(slope * extent), c.secondary, 2.4, [7, 4]);
      sample(differenceAt(0));
      text("(0, 0)", xx(0) + 8, differenceAt(0) + (slope < 0 ? -14 : 14), c.ink);
      text("x", hi, end2 + 9, c.ticks, "right", true);
      for (const tick of [-1, 1]) text(number(tick), xx(tick), end2 + 9, c.ticks, "center", true);
      return;
    }

    function affineLine(slope, intercept, color, dash) {
      const bounds = [(low - intercept) / slope, (high - intercept) / slope].sort((a,b) => a - b);
      const lower = Math.max(-span, bounds[0]);
      const upper = Math.min(span, bounds[1]);
      segment(x(lower), y(slope * lower + intercept), x(upper), y(slope * upper + intercept), color, 3, dash);
    }

    if (kind === "plane-curve-point") {
      ctx.fillStyle = c.plane;
      ctx.fillRect(left, top, right - left, bottom - top);
    }
    if (kind === "containment") opacity(visual.planeOpacity, () => {
      ctx.fillStyle = c.plane;
      ctx.fillRect(left, top, right - left, bottom - top);
    });
    for (let i = Math.ceil(-span); i <= span; i++)
      if (i !== 0) segment(x(i), top, x(i), bottom, c.grid);
    for (let i = Math.ceil(low); i <= high; i++)
      if (i !== 0) segment(left, y(i), right, y(i), c.grid);
    segment(left, y(0), right, y(0), c.axis);
    segment(x(0), bottom, x(0), top, c.axis);
    for (const i of [-2, -1, 1, 2]) {
      segment(x(i), y(0) - 2, x(i), y(0) + 3, c.axis);
      text(number(i), x(i), y(0) + 14, c.ticks, "center", true);
    }
    for (let i = Math.ceil(low); i <= Math.floor(high); i++) {
      if (i !== 0) {
        segment(x(0) - 3, y(i), x(0) + 3, y(i), c.axis);
        text(number(i), x(0) - 7, y(i) + 8, c.ticks, "right", true);
      }
    }
    text("x", right, y(0) - 10, c.ticks, "right", true);
    text("y", x(0) + 7, top + 4, c.ticks, "left", true);

    if (kind === "linear") {
      affineLine(-1, 3, c.curve, []);
      text("x + y = 3", x(.3), y(3.05), c.curve);
      if (visual.linear === 0) {
        affineLine(1, -1, c.secondary, [7, 4]);
        mark(2, 1);
        text("x − y = 1", x(.1), y(-1.05), c.level, "left", true);
        text("(2, 1)", x(2) + 10, y(1) + 14, c.ink);
      } else if (visual.linear === 1) {
        affineLine(-1, 1, c.secondary, [7, 4]);
        text("x + y = 1", x(-.35), y(1.6), c.level, "right", true);
      } else {
        affineLine(-1, 3, c.secondary, [7, 4]);
        text("2x + 2y = 6", x(1.4), y(1.25), c.level, "right", true);
      }
      return;
    }
    if (kind === "practice") {
      if (visual.ideal !== 1) affineLine(2, 0, c.curve, []);
      if (visual.ideal === 1) {
        mark(1, 2);
        text("(1, 2)", x(1) + 10, y(2) - 12, c.ink);
      }
      if (visual.ideal === 2) {
        segment(x(1), top, x(1), bottom, c.secondary, 2.5, [7,4]);
        text("x = 1", x(1) + 9, top + 12, c.level);
      }
      if (visual.ideal !== 1) text("y = 2x", x(.55) - 8, y(1.1) - 15, c.curve, "right");
      return;
    }
    if (kind === "curve-point" || kind === "plane-curve-point") {
      parabola();
      mark(1, 1);
      text("(1, 1)", x(1) + 10, y(1) + 14, c.ink);
      return;
    }
    if (["cover", "tangent", "intersection"].includes(kind)) {
      const level = kind === "cover" ? 1 : kind === "tangent" ? 0 : visual.intersection;
      parabola();
      segment(left, y(level), right, y(level), c.secondary, 2.5, [8, 4]);
      if ([-1, 0, 1].includes(level)) {
        text("y = " + number(level), right, y(level) - 13, c.level, "right");
      }
      if (level > 0) {
        const a = Math.sqrt(level);
        mark(-a, level);
        mark(a, level);
        if (level === 1) {
          text("(−1, 1)", x(-1) - 9, y(1) - 13, c.ink, "right");
          text("(1, 1)", x(1) + 8, y(1) + 16, c.ink);
        }
      } else if (level === 0) {
        mark(0, 0, true);
        text("(0, 0)", x(0) + 12, y(0) - 14, c.ink);
      }
      return;
    }
    if (kind === "point" || kind === "parabola") {
      const t = visual.parameter;
      const xx = kind === "point" ? visual.pointX : t;
      const yy = kind === "point" ? visual.pointY : t * t;
      if (kind === "parabola") parabola(false);
      segment(x(xx), y(0), x(xx), y(yy), c.secondary, 1.5, [3, 5]);
      segment(x(0), y(yy), x(xx), y(yy), c.secondary, 1.5, [3, 5]);
      mark(xx, yy);
      if (kind === "point" ? Number.isInteger(xx) && Number.isInteger(yy) : Number.isInteger(xx * 4)) {
        const nearRight = xx > 1;
        text("(" + number(xx) + ", " + number(yy) + ")", x(xx) + (nearRight ? -9 : 9),
          y(yy) + (yy > high - .9 ? 14 : -13), c.ink, nearRight ? "right" : "left");
      }
      return;
    }
    if (kind === "containment") {
      opacity(visual.curveOpacity, () => parabola(visual.curveOpacity > .6));
      opacity(visual.containmentPointOpacity, () => {
        mark(1, 1);
        text("(1, 1)", x(1) + 10, y(1) - 13, c.ink);
      });
      return;
    }
    if (kind === "axes") {
      opacity(visual.verticalOpacity, () => {
        segment(x(0), bottom, x(0), top, c.curve, 3.2);
        text("x = 0", x(0) + 11, top + 25, c.curve);
      });
      opacity(visual.horizontalOpacity, () => {
        segment(left, y(0), right, y(0), c.secondary, 2.8, [8, 4]);
        text("y = 0", right - 4, y(0) + 17, c.level, "right");
      });
    }
  }

  window.RealPlots = { draw };
})();
