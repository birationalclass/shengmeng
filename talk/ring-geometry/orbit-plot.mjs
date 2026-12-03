// Canvas paint shared with the NUS talk's plane orbit-closure examples.
export const orbitPalette = [
  "#21665c", "#6f4e9b", "#a4502b", "#2864a0", "#9a4665",
  "#4e6c36", "#a24a49", "#2a6476", "#525b95", "#7c5d2d"
];

export function paintAxes(ctx, {px, py, xMin, xMax, yMin, yMax, xTicks = [], yTicks = [], fontFamily = "system-ui, sans-serif"}) {
  const cx = px(0), cy = py(0);
  ctx.save();
  ctx.strokeStyle = "rgba(83,99,118,.47)";
  ctx.lineWidth = 1;
  ctx.lineCap = "butt";
  ctx.beginPath();
  ctx.moveTo(px(xMin), cy); ctx.lineTo(px(xMax), cy);
  ctx.moveTo(cx, py(yMin)); ctx.lineTo(cx, py(yMax));
  for (const x of xTicks) {
    ctx.moveTo(px(x), cy - 3); ctx.lineTo(px(x), cy + 3);
  }
  for (const y of yTicks) {
    ctx.moveTo(cx - 3, py(y)); ctx.lineTo(cx + 3, py(y));
  }
  ctx.stroke();
  ctx.fillStyle = "#435367";
  ctx.font = "500 12px " + fontFamily;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("x", px(xMax) + 8, cy - 8);
  ctx.fillText("y", cx + 8, py(yMax));
  ctx.restore();
}

// Distances skip the gaps between disconnected components. All charts that
// use these traces use a common x/y unit, so distance is screen arc length.
export function makeTrace(branches) {
  let distance = 0;
  const paths = branches.filter(branch => branch.length > 1).map(branch => {
    let previous = branch[0];
    return branch.map(([x, y]) => {
      distance += Math.hypot(x - previous[0], y - previous[1]);
      previous = [x, y];
      return {x, y, distance};
    });
  });
  return {paths, distance};
}

export function paintTrace(ctx, trace, px, py, fraction, tint, active = false) {
  if (fraction <= 0 || !trace.distance) return;
  const limit = trace.distance * Math.min(1, fraction);
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = tint;
  ctx.globalAlpha = active ? 1 : .71;
  ctx.lineWidth = active ? 2.5 : 1.4;
  ctx.shadowColor = active ? tint : "transparent";
  ctx.shadowBlur = active ? 12 : 0;
  ctx.beginPath();
  for (const branch of trace.paths) {
    let last = branch[0];
    if (last.distance >= limit) break;
    ctx.moveTo(px(last.x), py(last.y));
    for (let i = 1; i < branch.length; i++) {
      const point = branch[i];
      if (point.distance > limit) {
        const t = (limit - last.distance) / (point.distance - last.distance);
        ctx.lineTo(px(last.x + t * (point.x - last.x)), py(last.y + t * (point.y - last.y)));
        break;
      }
      ctx.lineTo(px(point.x), py(point.y));
      last = point;
    }
  }
  ctx.stroke();
  ctx.restore();
}