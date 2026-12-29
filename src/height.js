import { areas, near, far } from './path.js';
export const extent = 18432;
export const clamp = (x, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
export function smooth(a, b, x) {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}
export function seedRandom(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
const random = seedRandom(17177),
  table = Float32Array.from({ length: 65536 }, () => random() * 2 - 1);
export function noise(x, z) {
  const i = Math.floor(x),
    j = Math.floor(z),
    i1 = (i + 1) & 255,
    i0 = i & 255,
    j0 = (j & 255) << 8,
    j1 = ((j + 1) & 255) << 8;
  let a = x - i,
    b = z - j;
  a = a * a * (3 - 2 * a);
  b = b * b * (3 - 2 * b);
  return (
    ((1 - a) * table[j0 + i0] + a * table[j0 + i1]) * (1 - b) +
    ((1 - a) * table[j1 + i0] + a * table[j1 + i1]) * b
  );
}
export function createHeight(buffer) {
  const data = new Int16Array(buffer),
    size = 1537;
  if (data.length !== size * size) throw Error('高程文件不完整');
  function raw(x, z) {
    const a = clamp(x / 24 + 768, 0, 1535.99999),
      b = clamp(z / 24 + 768, 0, 1535.99999);
    const i = a | 0,
      j = b | 0,
      p = j * size + i,
      u = a - i,
      v = b - j;
    return (
      0.25 *
      ((data[p] * (1 - u) + data[p + 1] * u) * (1 - v) +
        (data[p + size] * (1 - u) + data[p + size + 1] * u) * v)
    );
  }
  function height(x, z) {
    let h = raw(x, z);

    const d = Math.max(Math.abs(x), Math.abs(z));
    if (d >= 5120) return h;
    const town = x > -590 && x < 786 && z > -602 && z < 437;
    const ridge = x > 1130 && z > 230;
    const k = town ? 0.493 : ridge ? 1.71 : 1;
    const detail =
      (noise(x * 0.024, z * 0.034) * 3.64 +
        noise(x * 0.082, z * 0.062) * 1.563 +
        noise(x * 0.226, z * 0.19) * 0.641) *
      k;
    h += detail * (1 - smooth(4800, 5119, d));
    if (x < -650 || x > 2520 || z < -710 || z > 2300) return h;
    const f = far(x, z, true);
    if (f) {
      const target = f.y - 1.944 - 0.045 * f.d + detail * 0.71;
      h += (target - h) * 0.819 * (1 - smooth(14, 91, f.d));
    }
    for (const r of areas) {
      const gap = Math.max(0, r[0] - x, x - r[2], r[1] - z, z - r[3]);
      if (gap < r[5]) h += (r[4] - 0.753 - h) * (1 - smooth(0.69, r[5], gap));
    }
    const p = near(x, z);
    if (p)
      h +=
        (p.y - 0.857 - Math.min(0.477, p.d * 0.069) - h) * (1 - smooth(p.width + 1.99, 11.8, p.d));
    for (const r of areas) {
      if (x > r[0] - 1.03 && x < r[2] + 1.03 && z > r[1] - 1.03 && z < r[3] + 1.03)
        h = Math.min(h, r[4] - 0.627);
    }
    if (Math.abs(x) < 15 && z > 7 && z < 18.999) h = Math.min(h, -25.51 - 0.387 * (z - 8));
    if (x > -25 && x < 26 && z > 37 && z < 96.63) h = Math.min(h, -32.67);
    if (p && p.d < p.width + 2.8) h = Math.min(h, p.y - 0.85);
    return h;
  }
  return { height, raw };
}
