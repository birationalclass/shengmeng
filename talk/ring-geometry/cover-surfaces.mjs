// All samples are in the defining relation's coordinates: x and y span the
// horizontal plane, and z is vertical. Open surfaces are cropped, without caps.
// No scaling or translation is necessary when substituting a sampled point.
const tau = 2 * Math.PI;
const goldenTurn = (Math.sqrt(5) - 1) / 2;
const step = (i, n) => (i + 0.5) / n;
const angle = i => ((i + 0.5) * goldenTurn) % 1;

function cumulative(weights) {
  const cdf = new Float64Array(weights.length + 1);
  for (let i = 0; i < weights.length; i++) cdf[i + 1] = cdf[i] + weights[i];
  return cdf;
}

function invert(cdf, fraction) {
  const last = cdf.length - 1;
  const mass = fraction * cdf[last];
  let lo = 0;
  let hi = last;
  while (hi - lo > 1) {
    const mid = (hi + lo) >>> 1;
    if (cdf[mid] < mass) lo = mid;
    else hi = mid;
  }
  return (lo + (mass - cdf[lo]) / (cdf[hi] - cdf[lo])) / last;
}

// The chart uses a stratified coordinate and a golden-angle coordinate.
// Weighting their distribution by the area element avoids polar pinching.
function chart(point, area, angularWeight = false) {
  if (!area) return (i, n) => point(step(i, n), angle(i));
  const edges = 96;
  const slices = angularWeight ? 64 : 1;
  const bands = [];
  const masses = [];
  for (let row = 0; row < edges; row++) {
    const u = step(row, edges);
    const weights = Array.from({length: slices}, (_, col) => area(u, step(col, slices)));
    const band = cumulative(weights);
    bands.push(band);
    masses.push(band[slices]);
  }
  const marginal = cumulative(masses);
  return (i, n) => {
    const u = invert(marginal, step(i, n));
    const v = angle(i);
    if (!angularWeight) return point(u, v);
    // Interpolate adjacent conditional quantiles so neighboring latitudes
    // follow the same smoothly varying surface density.
    const row = Math.max(0, Math.min(edges - 1, u * edges - 0.5));
    const lower = Math.floor(row);
    const first = invert(bands[lower], v);
    const second = invert(bands[Math.min(lower + 1, edges - 1)], v);
    return point(u, first + (row - lower) * (second - first));
  };
}

function aroundZ(radius, z, v) {
  return [radius * Math.cos(tau * v), radius * Math.sin(tau * v), z];
}

function surface(id, title, relation, sample, normal, closed = false) {
  return {id, title, ring: String.raw`\mathbb{R}[x,y,z]/\left(${relation}\right)`,
    sample, normal, closed};
}

const sphere = chart((u, v) => {
  const z = 2 * u - 1;
  return aroundZ(Math.sqrt(1 - z * z), z, v);
});
const cone = chart((u, v) => {
  const h = 2 * u - 1;
  const z = 0.85 * Math.sign(h) * Math.sqrt(Math.abs(h));
  return aroundZ(Math.abs(z), z, v);
});

const saddle = chart((u, v) => {
  const x = 0.75 * (2 * u - 1);
  const y = 0.75 * (2 * v - 1);
  return [x, y, x * y];
}, (u, v) => Math.hypot(1, 0.75 * (2 * u - 1), 0.75 * (2 * v - 1)), true);

const cylinder = chart((u, v) => aroundZ(1, 0.75 * (2 * u - 1), v));

function paraboloidPoint(u, v) {
  const x = Math.sqrt(0.75 * u) * Math.cos(tau * v);
  const y = Math.sqrt(0.5 * u) * Math.sin(tau * v);
  return [x, y, 1.5 * u - 0.75];
}
const paraboloid = chart(paraboloidPoint, (u, v) => {
  const [x, y] = paraboloidPoint(u, v);
  return Math.hypot(1, 4 * x, 6 * y);
}, true);

const a = Math.sqrt(1.5), b = Math.sqrt(0.75), c = Math.sqrt(0.375);
const ellipsoid = chart((u, v) => {
  const h = 2 * u - 1, r = Math.sqrt(1 - h * h);
  return [a * r * Math.cos(tau * v), b * r * Math.sin(tau * v), c * h];
}, (u, v) => {
  const h = 2 * u - 1, r = Math.sqrt(1 - h * h);
  return Math.hypot(r * Math.cos(tau * v) / a, r * Math.sin(tau * v) / b, h / c);
}, true);

const oneSheet = chart((u, v) => {
  const z = 0.78 * (2 * u - 1);
  return aroundZ(Math.hypot(0.5, z), z, v);
}, u => Math.sqrt(0.25 + 2 * (0.78 * (2 * u - 1)) ** 2));

const twoSheets = chart((u, v) => {
  const signed = 2 * u - 1, r = 0.74 * Math.abs(signed);
  return aroundZ(r, (signed < 0 ? -1 : 1) * Math.hypot(0.5, r), v);
}, u => {
  const r = 0.74 * Math.abs(2 * u - 1);
  return r * Math.hypot(1, r / Math.hypot(0.5, r));
});

const parabolicCylinder = chart((u, v) => {
  const x = 2 * u - 1;
  return [x, 0.57 * (2 * v - 1), x * x - 0.5];
}, u => Math.hypot(1, 2 * (2 * u - 1)));

const monkeySaddle = chart((u, v) => {
  const r = 0.92 * Math.sqrt(u);
  const x = r * Math.cos(tau * v), y = r * Math.sin(tau * v);
  return [x, y, x * (x * x - 3 * y * y)];
}, u => Math.hypot(1, 3 * 0.92 ** 2 * u));

// Cassini oval rotated around the x-axis. The product of the distances to
// the two foci is constant. Its positive waist connects both lobes.
const cassiniTip = Math.sqrt(0.5 + Math.sqrt(1 / 3));
function cassiniRadiusSquared(x) {
  return Math.sqrt(2 * x * x + 1 / 3) - 0.5 - x * x;
}
const cassini = chart((u, v) => {
  const x = cassiniTip * (2 * u - 1);
  const r = Math.sqrt(Math.max(0, cassiniRadiusSquared(x)));
  return [x, r * Math.cos(tau * v), r * Math.sin(tau * v)];
}, u => {
  const x = cassiniTip * (2 * u - 1);
  const r2 = cassiniRadiusSquared(x);
  const halfDerivative = x / Math.sqrt(2 * x * x + 1 / 3) - x;
  return Math.sqrt(r2 + halfDerivative * halfDerivative);
});

const tex = String.raw;
export const coverSurfaces = [
  surface("sphere", "球面", tex`x^2+y^2+z^2-1`,
    sphere, (x, y, z) => [2 * x, 2 * y, 2 * z], true),
  surface("cone", "双圆锥面", tex`x^2+y^2-z^2`,
    (i, n) => i === Math.floor(n / 2) ? [0, 0, 0] : cone(i, n),
    (x, y, z) => [2 * x, 2 * y, -2 * z]),
  surface("saddle", "马鞍面", tex`z-xy`,
    saddle, (x, y) => [-y, -x, 1]),
  surface("cylinder", "圆柱面", tex`x^2+y^2-1`,
    cylinder, (x, y) => [2 * x, 2 * y, 0]),
  surface("paraboloid", "椭圆抛物面", tex`z-2x^2-3y^2+\tfrac34`,
    paraboloid, (x, y) => [-4 * x, -6 * y, 1]),
  surface("ellipsoid", "三轴椭球面", tex`2x^2+4y^2+8z^2-3`,
    ellipsoid, (x, y, z) => [4 * x, 8 * y, 16 * z], true),
  surface("one-sheet", "单叶双曲面", tex`x^2+y^2-z^2-\tfrac14`,
    oneSheet, (x, y, z) => [2 * x, 2 * y, -2 * z]),
  surface("two-sheets", "双叶双曲面", tex`z^2-x^2-y^2-\tfrac14`,
    twoSheets, (x, y, z) => [-2 * x, -2 * y, 2 * z]),
  surface("parabolic-cylinder", "抛物柱面", tex`z-x^2+\tfrac12`,
    parabolicCylinder, x => [-2 * x, 0, 1]),
  surface("monkey-saddle", "猴鞍面", tex`z-x^3+3xy^2`,
    monkeySaddle, (x, y) => [-3 * x * x + 3 * y * y, 6 * x * y, 1]),
  surface("cassini", "卡西尼双心卵形面",
    tex`\bigl(x^2+y^2+z^2+\tfrac12\bigr)^2-2x^2-\tfrac13`,
    cassini, (x, y, z) => {
      const p = x * x + y * y + z * z + 0.5;
      return [4 * x * (p - 1), 4 * y * p, 4 * z * p];
    }, true)
];