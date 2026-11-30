"use strict";

(() => {
  const colors = {
    ink: "#102a47",
    teal: "#21665c",
    rust: "#a4502b",
    muted: "#526474",
    axis: "#7c8991",
    grid: "#dedcd3",
    paper: "#fbf8f1",
    strip: "#f0e9db",
    tint: "#e0eae0",
    edge: "#c9c8bd"
  };
  const font = '"Avenir Next", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif';

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function configure(canvas) {
    const { width, height } = canvas.getBoundingClientRect();
    if (width < 1 || height < 1) return null;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const pixelWidth = Math.round(width * ratio);
    const pixelHeight = Math.round(height * ratio);
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    return { ctx, width, height };
  }

  function label(ctx, text, x, y, options = {}) {
    const { color = colors.ink, size = 13, align = "left", weight = 500 } = options;
    ctx.font = weight + " " + size + "px " + font;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
  }

  function line(ctx, x1, y1, x2, y2, color, width = 1) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function dot(ctx, x, y, color, radius = 4.8) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fillStyle = color;
    ctx.fill();
  }

  function rootMarker(ctx, x, y, name, options = {}) {
    const { dx = 9, dy = -13, align = "left", color = colors.rust } = options;
    ctx.save();
    dot(ctx, x, y, colors.paper, 7.7);
    dot(ctx, x, y, color);
    if (name) label(ctx, name, x + dx, y + dy, { color, align, weight: 650 });
    ctx.restore();
  }

  function plane({ ctx, width }, top, bottom, names) {
    const left = Math.max(16, width * .055);
    const right = width - left;
    const centerX = width / 2;
    const centerY = (top + bottom) / 2;
    const unit = Math.max(3, Math.min((bottom - top) / 3.1, (right - left) / 4.7));
    const x = value => centerX + unit * value;
    const y = value => centerY - unit * value;
    const maxX = Math.floor((right - centerX) / unit);
    const maxY = Math.floor((centerY - top) / unit);

    for (let i = -maxX; i <= maxX; i++) line(ctx, x(i), top, x(i), bottom, colors.grid);
    for (let j = -maxY; j <= maxY; j++) line(ctx, left, y(j), right, y(j), colors.grid);
    line(ctx, left, centerY, right, centerY, colors.axis);
    line(ctx, centerX, top, centerX, bottom, colors.axis);
    for (const t of [-1, 1]) {
      line(ctx, x(t), centerY - 3, x(t), centerY + 3, colors.axis);
      line(ctx, centerX - 3, y(t), centerX + 3, y(t), colors.axis);
    }

    label(ctx, names[0], right, centerY + 13, { color: colors.muted, align: "right", size: 11 });
    label(ctx, names[1], centerX + 8, top + 6, { color: colors.muted, size: 11 });
    return { x, y, left, right, top, bottom };
  }

  function drawWeak(surface, visual) {
    const { ctx, width, height } = surface;
    const c = clamp(visual.height ?? 0, -1, 1);
    const detail = clamp(visual.detail ?? 0, 0, 1);
    const compact = width < 370;
    const quoteSize = compact ? 12 : 14;
    const marker = plane(surface, 39, height - 47, ["Re x", "Im x"]);
    const { x, y, left, right } = marker;

    label(ctx, "y = c", right, 20, { align: "right", size: quoteSize });

    if (c === 0) {
      rootMarker(ctx, x(0), y(0), "0");
    } else {
      const value = Math.sqrt(Math.abs(c));
      const onReal = c > 0;
      const symbol = onReal ? c === 1 ? "1" : "√c" : c === -1 ? "i" : "i√(−c)";
      const distance = Math.abs(x(value) - x(0));
      const showLabels = distance > 11;
      const rightLabel = onReal ? { dx: 9 } : { dx: 11, dy: 0 };
      const leftLabel = onReal ? { dx: -9, align: "right" } : { dx: -9, dy: 14, align: "right" };
      rootMarker(ctx, x(onReal ? -value : 0), y(onReal ? 0 : -value), showLabels ? "−" + symbol : "", leftLabel);
      rootMarker(ctx, x(onReal ? value : 0), y(onReal ? 0 : value), showLabels ? symbol : "", rightLabel);
    }

    const footer = height - 22;
    if (detail < 1) {
      ctx.save();
      ctx.globalAlpha = 1 - detail;
      label(ctx, "交点 (a, c) 的横坐标 a 满足 x² = c", width / 2, footer, { color: colors.muted, align: "center", size: quoteSize });
      ctx.restore();
    }
    if (detail > 0) {
      ctx.save();
      ctx.globalAlpha = detail;
      ctx.fillStyle = colors.tint;
      ctx.fillRect(left, footer - 15, right - left, 30);
      label(ctx, "根 a  ↔  点理想 (x − a, y − c)", width / 2, footer, {
        align: "center", color: colors.teal, size: quoteSize, weight: 650
      });
      ctx.restore();
    }
  }

  function token(ctx, text, x, y, opacity, accent = false) {
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.fillStyle = accent ? colors.tint : colors.paper;
    ctx.fillRect(x - 21, y - 13, 42, 26);
    ctx.strokeStyle = accent ? colors.teal : colors.edge;
    ctx.strokeRect(x - 21, y - 13, 42, 26);
    label(ctx, text, x, y, { size: 15, align: "center", color: accent ? colors.teal : colors.ink, weight: 650 });
    ctx.restore();
  }

  function drawStrong(surface, visual) {
    const { ctx, width, height } = surface;
    const phase = clamp(visual.phase ?? 0, 0, 3);
    const compact = width < 400;
    const textSize = compact ? 11 : 13;
    const stripHeight = compact ? 88 : 91;
    const gap = 13;
    const stripY = height - stripHeight - 12;
    const plot = plane(surface, 39, stripY - gap, ["x", "y"]);
    const { x, y, left, right } = plot;
    const reveal = clamp(phase, 0, 1);
    const vanishing = clamp(phase - 1, 0, 1);
    const radical = clamp(phase - 2, 0, 1);

    label(ctx, "零点集（实截面）", left, 20, { color: colors.teal, size: textSize, weight: 650 });
    ctx.save();
    ctx.globalAlpha = radical;
    label(ctx, "V(J) = V(√J)", right, 20, { align: "right", size: textSize });
    ctx.globalAlpha = reveal;
    rootMarker(ctx, x(0), y(0), "(0, 0)");
    ctx.restore();

    ctx.fillStyle = colors.strip;
    ctx.fillRect(left, stripY, right - left, stripHeight);
    line(ctx, left, stripY, right, stripY, colors.edge);

    const start = left + 11;
    const finish = right - 11;
    const headingY = stripY + 16;
    const tokenY = stripY + 44;
    const tokenX = left + 33;
    if (reveal < 1) {
      ctx.save();
      ctx.globalAlpha = 1 - reveal;
      label(ctx, "方程约束", start, headingY, { color: colors.teal, size: textSize, weight: 650 });
      label(ctx, "x² = 0，y = 0", start, tokenY, { size: 15 });
      ctx.restore();
    }
    if (reveal > 0) {
      ctx.save();
      ctx.globalAlpha = reveal * (1 - radical);
      label(ctx, "商环 A/J 的 ℂ-向量空间基", start, headingY, { color: colors.teal, size: textSize, weight: 650 });
      ctx.globalAlpha = reveal * radical;
      label(ctx, "商环 A/√J 的 ℂ-向量空间基", start, headingY, { color: colors.teal, size: textSize, weight: 650 });
      ctx.restore();
      token(ctx, "1", tokenX, tokenY, reveal);
      token(ctx, "x̄", tokenX + 53, tokenY, reveal * (1 - radical), true);
      ctx.save();
      ctx.globalAlpha = vanishing * (1 - radical);
      const hint = compact ? "x̄ 在点上取值 0" : "在点上取值 0，商环中 x̄ ≠ 0";
      label(ctx, hint, finish, stripY + stripHeight - 13, { color: colors.muted, align: "right", size: textSize });
      ctx.globalAlpha = radical;
      label(ctx, "模掉 √J 后，x̄ = 0", finish, stripY + stripHeight - 13, { color: colors.rust, align: "right", size: textSize });
      ctx.restore();
    }
  }

  window.NullstellensatzPlot = {
    draw(canvas, kind, visual) {
      const surface = configure(canvas);
      if (!surface) return;
      if (kind === "weak") drawWeak(surface, visual);
      else if (kind === "strong") drawStrong(surface, visual);
    }
  };
})();
