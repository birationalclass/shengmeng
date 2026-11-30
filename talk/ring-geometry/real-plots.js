"use strict";

(() => {
  const colors = {
    grid: "#e3ded2",
    axis: "#738496",
    ink: "#102a47",
    green: "#21665c",
    rust: "#a4502b",
    paper: "#fbf8f1",
    plane: "#dce9df",
    guide: "#a4502b99"
  };

  function draw(canvas, kind, visual) {
    const { width, height } = canvas.getBoundingClientRect();
    if (width < 70 || height < 70) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pixelWidth = Math.round(width * dpr);
    const pixelHeight = Math.round(height * dpr);
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(pixelWidth / width, 0, 0, pixelHeight / height, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const symmetric = kind === "point" || kind === "axes";
    const left = -2.65;
    const right = 2.65;
    const bottom = symmetric ? -2.6 : -1.4;
    const top = symmetric ? 2.6 : kind === "parabola" ? 4.45 : 3.05;
    const scale = Math.min((width - 26) / (right - left), (height - 28) / (top - bottom));
    const originX = width / 2;
    const originY = height / 2 + scale * (top + bottom) / 2;
    const px = x => originX + x * scale;
    const py = y => originY - y * scale;
    const compact = width < 420;

    function segment(x1, y1, x2, y2) {
      ctx.moveTo(px(x1), py(y1));
      ctx.lineTo(px(x2), py(y2));
    }
    function line(x1, y1, x2, y2, color, weight = 1) {
      ctx.beginPath();
      segment(x1, y1, x2, y2);
      ctx.strokeStyle = color;
      ctx.lineWidth = weight;
      ctx.stroke();
    }
    function label(value, x, y, {
      color = colors.ink, align = "left", dx = 8, dy = -10, size = compact ? 12 : 14, back = false
    } = {}) {
      ctx.font = size + "px system-ui, sans-serif";
      ctx.textAlign = align;
      ctx.textBaseline = "middle";
      const lx = px(x) + dx;
      const ly = py(y) + dy;
      if (back) {
        ctx.strokeStyle = colors.paper;
        ctx.lineWidth = 4;
        ctx.lineJoin = "round";
        ctx.strokeText(value, lx, ly);
      }
      ctx.fillStyle = color;
      ctx.fillText(value, lx, ly);
    }
    function circle(x, y, radius) {
      ctx.beginPath();
      ctx.arc(px(x), py(y), radius, 0, Math.PI * 2);
    }
    function mark(x, y, tangent = false) {
      const radius = compact ? 4.6 : 5.4;
      if (tangent) {
        circle(x, y, radius + 3.2);
        ctx.strokeStyle = colors.rust;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
      circle(x, y, radius);
      ctx.fillStyle = colors.rust;
      ctx.fill();
      ctx.strokeStyle = colors.paper;
      ctx.lineWidth = 1.35;
      ctx.stroke();
    }
    function opacity(value, render) {
      if (value <= 0) return;
      ctx.save();
      ctx.globalAlpha = Math.min(value, 1);
      render();
      ctx.restore();
    }
    function parabola() {
      const end = Math.sqrt(top);
      ctx.beginPath();
      ctx.moveTo(px(-end), py(top));
      // This quadratic Bézier traces y = x² exactly in the affine canvas coordinates.
      ctx.quadraticCurveTo(px(0), py(-top), px(end), py(top));
      ctx.strokeStyle = colors.green;
      ctx.lineWidth = 2.8;
      ctx.stroke();
      label("y = x²", Math.sqrt(top * .76), top * .76, {
        color: colors.green, dx: 9, dy: -7, back: true
      });
    }

    if (kind === "containment") {
      opacity(visual.planeOpacity, () => {
        ctx.fillStyle = colors.plane;
        ctx.fillRect(px(left), py(top), (right - left) * scale, (top - bottom) * scale);
      });
    }
    ctx.beginPath();
    for (let x = -2; x <= 2; x++) if (x !== 0) segment(x, bottom, x, top);
    for (let y = Math.ceil(bottom); y < top; y++) if (y !== 0) segment(left, y, right, y);
    ctx.strokeStyle = colors.grid;
    ctx.lineWidth = 1;
    ctx.stroke();

    line(left, 0, right, 0, colors.axis);
    line(0, bottom, 0, top, colors.axis);
    for (const x of [-2, -1, 1, 2]) {
      label(String(x).replace("-", "−"), x, 0, {
        color: colors.axis, align: "center", dx: 0, dy: 13, size: 10, back: true
      });
    }
    label("x", right, 0, { color: colors.axis, align: "right", dx: -1, dy: -14 });
    label("y", 0, top, { color: colors.axis, dx: 8, dy: 1 });

    if (kind === "cover" || kind === "intersection") {
      const c = kind === "cover" ? 1 : visual.intersection;
      parabola();
      line(left, c, right, c, colors.ink, 2);
      if (c === 1 || c === 0 || c === -1) {
        label("y = " + String(c).replace("-", "−"), left, c, {
          dx: 7, dy: -12, color: colors.ink, back: true
        });
      }
      if (c > 0) {
        const root = Math.sqrt(c);
        mark(-root, c);
        mark(root, c);
        if (c === 1) {
          label("(−1, 1)", -1, 1, { color: colors.rust, dx: -8, align: "right", back: true });
          label("(1, 1)", 1, 1, { color: colors.rust, back: true });
        }
      } else if (c === 0) {
        mark(0, 0, true);
        label("(0, 0)", 0, 0, { dx: 12, dy: -13, color: colors.rust, back: true });
      }
      return;
    }

    if (kind === "point") {
      const { pointX: x, pointY: y } = visual;
      ctx.setLineDash([4, 4]);
      line(x, 0, x, y, colors.guide);
      line(0, y, x, y, colors.guide);
      ctx.setLineDash([]);
      mark(x, y);
      if (Number.isInteger(x) && Number.isInteger(y)) {
        label("(" + x + ", " + y + ")", x, y, {
          color: colors.rust, align: x > 1 ? "right" : "left", dx: x > 1 ? -9 : 9, back: true
        });
      }
      return;
    }

    if (kind === "parabola") {
      const t = visual.parameter;
      parabola();
      mark(t, t * t);
      if (Number.isInteger(t * 4)) {
        label("(" + t + ", " + t * t + ")", t, t * t, {
          color: colors.rust, align: t > 1 ? "right" : "left",
          dx: t > 1 ? -9 : 9, dy: t > 1 ? 15 : -11, back: true
        });
      }
      return;
    }

    if (kind === "containment") {
      opacity(visual.curveOpacity, parabola);
      opacity(visual.containmentPointOpacity, () => {
        mark(1, 1);
        label("(1, 1)", 1, 1, { color: colors.rust, back: true });
      });
      return;
    }

    if (kind === "axes") {
      opacity(visual.verticalOpacity, () => {
        line(0, bottom, 0, top, colors.green, 3.5);
        label("x = 0", 0, top, { color: colors.green, dx: 10, dy: 24, back: true });
      });
      opacity(visual.horizontalOpacity, () => {
        line(left, 0, right, 0, colors.ink, 3.5);
        label("y = 0", right, 0, { color: colors.ink, align: "right", dx: -7, dy: 17, back: true });
      });
    }
  }

  window.RealPlots = { draw };
})();
