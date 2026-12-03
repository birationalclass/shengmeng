// The rounded, full-width sand ranges from the third opening design.
const clamp = v => Math.min(1, Math.max(0, v));

function generator(initial) {
  let seed = initial;
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

// Each range crosses the viewport. The more distant dunes are smaller and
// cooler, with wider valleys breaking up the line behind the falling stream.
const ranges = [
  {spacing:270, shift:.17, base:.50, rise:.29, shadow:[61,54,46], light:[159,137,103]},
  {spacing:390, shift:0, base:.30, rise:.37, shadow:[73,52,34], light:[215,177,116]},
  {spacing:555, shift:.29, base:.10, rise:.28, shadow:[56,41,27], light:[186,142,88]},
];

function sampleColumn(values, index) {
  const position = Math.max(0, Math.min(values.length - 1, index));
  const left = Math.floor(position);
  const right = Math.min(left + 1, values.length - 1);
  return values[left] + (values[right] - values[left]) * (position - left);
}

export function makeTerrain(width, height, ratio) {
  const streamX = width * (width < 600 ? .36 : .39);
  const relief = Math.min(height * .32, width * .46, 310);
  const density = Math.min(ratio, 1.25, 2048 / width);
  const w = Math.max(2, Math.round(width * density));
  const unit = w / width;
  const ridges = ranges.map((range, depth) => {
    const rand = generator(17711 + 137 * depth);
    const count = Math.max(2, Math.round(width / range.spacing));
    const period = width / count;
    const origin = depth === 1 ? streamX : width * range.shift;
    const peaks = [];
    for (let i = -2; i <= count + 2; i++) {
      const main = depth === 1 && i === 0;
      const x = origin + i * period + (main ? 0 : (rand() - .5) * .38 * period);
      const left = period * (main ? 1.21 : .88 + .40 * rand());
      const right = period * (main ? .88 : .64 + .29 * rand());
      const elevation = main ? .60 : range.rise * (.72 + .43 * rand());
      peaks.push({x, left, right, elevation:Math.min(elevation * relief, .55 * Math.min(left, right))});
    }
    const top = new Float32Array(w), face = new Float32Array(w);
    for (let col = 0; col < w; col++) {
      const x = (col + .5) / unit;
      let elevation = 0;
      for (const peak of peaks) {
        const delta = x - peak.x;
        const s = delta / (delta < 0 ? peak.left : peak.right);
        if (Math.abs(s) >= 1) continue;
        // The tangent is flat at the crest, and the toe joins its neighbour
        // with zero curvature. Overlapping slopes continue through the saddle.
        elevation += peak.elevation * (1 - s * s) ** 3;
      }
      const swell = .026 * Math.sin(x / period * 2.7 + depth * 1.9)
        + .008 * Math.sin(x / period * 6.1 + .4 + depth);
      top[col] = relief * (range.base + swell) + elevation;
    }
    const span = Math.max(1, Math.round(Math.min(6, period * .022) * unit));
    for (let col = 0; col < w; col++) {
      const left = Math.max(0, col - span), right = Math.min(w - 1, col + span);
      const slope = (top[right] - top[left]) * unit / (right - left);
      const light = (.57 + .50 * slope) / Math.hypot(1, slope);
      face[col] = .17 + .64 * light + .027 * Math.sin(col / unit / period * 3.5 + depth * 2.1);
    }
    return {top, face, period};
  });

  // Let the stream follow the actual smooth crest instead of its seed point.
  let streamColumn = Math.min(w - 1, Math.floor(streamX * unit));
  const reach = Math.round(.16 * ridges[1].period * unit);
  const left = Math.max(0, streamColumn - reach), right = Math.min(w - 1, streamColumn + reach);
  for (let col = left; col <= right; col++) {
    if (ridges[1].top[col] > ridges[1].top[streamColumn]) streamColumn = col;
  }
  const anchor = (streamColumn + .5) / unit;
  const silhouette = new Float32Array(w);
  let maximum = 0;
  for (let col = 0; col < w; col++) {
    const top = Math.max(ridges[0].top[col], ridges[1].top[col], ridges[2].top[col]);
    silhouette[col] = top;
    maximum = Math.max(maximum, top);
  }

  const rows = Math.ceil(maximum * unit) + 2;
  const raster = document.createElement("canvas");
  raster.width = w;
  raster.height = rows;
  const ink = raster.getContext("2d");
  const pixels = ink.createImageData(w, rows);
  const rgba = pixels.data;
  const rand = generator(916370);
  // Bake the sloping light, small wind ripples and fine grains once per size.
  // Only fractional pixels at each crest are blended with the range behind it.
  for (let col = 0; col < w; col++) {
    for (let row = 0; row < rows; row++) {
      const elevation = (rows - row - .5) / unit;
      if (elevation > silhouette[col] + .5 / unit) continue;
      let red = 0, green = 0, blue = 0, remaining = 1;
      for (let d = ridges.length - 1; d >= 0 && remaining > 0; d--) {
        const layer = ridges[d], paint = ranges[d];
        const under = layer.top[col] - elevation;
        const coverage = clamp(under * unit + .5);
        if (!coverage) continue;
        const surfaceDepth = Math.max(0, under);
        const sweep = surfaceDepth * (.29 + d * .11) + .19 * surfaceDepth ** 2 / (relief + 1);
        const surfaceX = col - sweep * unit;
        const rippleX = surfaceX / unit / layer.period;
        const wave = surfaceDepth / (3.1 + .018 * surfaceDepth) + 7.5 * rippleX
          + 1.6 * Math.sin(4.3 * rippleX + surfaceDepth / (relief + 1) * 8);
        const edge = .085 * Math.exp(-surfaceDepth / (2.5 + .7 * d));
        const micro = (rand() - .5) * (.16 + .035 * d);
        const sand = clamp(sampleColumn(layer.face, surfaceX) + edge - .13 * Math.min(1, surfaceDepth / (.43 * relief))
          + .036 * Math.sin(wave) + .015 * Math.sin(wave * 2.27) + micro);
        const weight = coverage * remaining;
        red += weight * (paint.shadow[0] + (paint.light[0] - paint.shadow[0]) * sand);
        green += weight * (paint.shadow[1] + (paint.light[1] - paint.shadow[1]) * sand);
        blue += weight * (paint.shadow[2] + (paint.light[2] - paint.shadow[2]) * sand);
        remaining *= 1 - coverage;
      }
      const alpha = 1 - remaining;
      if (!alpha) continue;
      const pixel = (row * w + col) * 4;
      rgba[pixel] = red / alpha;
      rgba[pixel + 1] = green / alpha;
      rgba[pixel + 2] = blue / alpha;
      rgba[pixel + 3] = 255 * alpha;
    }
  }
  ink.putImageData(pixels, 0, 0);
  const summit = silhouette[streamColumn];
  const landingLayer = ridges.findLastIndex(layer => layer.top[streamColumn] >= summit - 1);
  return {raster, w, rasterHeight:rows / unit, anchor, summit, ridges, landingLayer};
}
