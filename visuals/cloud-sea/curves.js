const tau = 2 * Math.PI;
const { sin, cos } = Math;

function sample(fn) {
  return Array.from({ length: 4097 }, (_, i) => fn(tau * i / 4096));
}

function outline(name) {
  switch (name) {
    case 'heart':
      return sample(t => [16 * sin(t) ** 3,
        -13 * cos(t) + 5 * cos(2 * t) + 2 * cos(3 * t) + cos(4 * t)]);
    case 'infinity':
      return sample(t => {
        const x = sin(t) / (1 + cos(t) ** 2);
        return [x, x * cos(t)];
      });
    case 'spiral':
      return sample(t => [t * cos(2.3 * (t - tau)), t * sin(2.3 * (t - tau))]);
    case 'star':
      return Array.from({ length: 6 }, (_, i) => {
        const t = tau * 2 * i / 5;
        return [sin(t), -cos(t)];
      });
    case 'rose':
      return sample(t => {
        const a = t - tau / 8;
        return [cos(2 * a) * cos(a), cos(2 * a) * sin(a)];
      });
    default:
      throw new RangeError('Unknown curve: ' + name);
  }
}

function bounds(points) {
  const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
  const l = Math.min(...xs), r = Math.max(...xs);
  const t = Math.min(...ys), b = Math.max(...ys);
  return [(l + r) / 2, (t + b) / 2, Math.max(r - l, b - t)];
}

// Screen coordinates, y down. One step advances ~0.006 of the longer side.
export function curve(name) {
  const path = outline(name);
  const arc = [0];
  for (let i = 1; i < path.length; i++) {
    const [x, y] = path[i], [u, v] = path[i - 1];
    arc.push(arc[i - 1] + Math.hypot(x - u, y - v));
  }
  // Keep the star's vertices, heart's cusps and lobe junctions on samples.
  const parts = { star: 5, heart: 2, infinity: 4, rose: 8, spiral: 1 }[name];
  const length = arc[arc.length - 1];
  const count = parts * Math.round(length / bounds(path)[2] / 0.006 / parts);
  const points = [path[0]];
  let j = 1;
  for (let i = 1; i < count; i++) {
    const s = length * i / count;
    while (arc[j] < s) j++;
    const f = (s - arc[j - 1]) / (arc[j] - arc[j - 1]);
    const [x, y] = path[j - 1], [u, v] = path[j];
    points.push([x + (u - x) * f, y + (v - y) * f]);
  }
  points.push(name === 'spiral' ? path[path.length - 1] : path[0]);
  const [cx, cy, size] = bounds(points);
  return points.map(([x, y]) => [(x - cx) / size, (y - cy) / size]);
}
