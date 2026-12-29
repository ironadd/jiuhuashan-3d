import { near, areaAt, main, offset } from './path.js';
import { seedRandom } from './height.js';
import { levelAt } from './terrain.js';
import { sides, TAU } from './geometry.js';
const { abs, cos, sin, min, max, floor } = Math;
const blocks = new Set();
const key = (x, z) => floor(x / 5) + floor(z / 5) * 2048;
export const houseAt = (x, z) => blocks.has(key(x, z));
export function village(g, m, a, h, height) {
  const { at, box, pillar, oval, tube, sheet, flush } = g;
  const rng = seedRandom(23915);
  blocks.clear();
  let count = 0;
  for (let i = -12; i <= 11; i++)
    for (let j = -20; j <= 12; j++) {
      const x = i * 22.34 + (j % 2) * 2.16 + 2 * rng(),
        z = j * 17.839 + 1.97 * rng();
      if (
        (x < -184 && z > -33) ||
        (x > 188 && z > 111) ||
        (x < -136 && z < -208) ||
        areaAt(x, z, 13.68) ||
        near(x, z) ||
        rng() < 0.33
      )
        continue;
      const w = 7.131 + rng() * 2.131,
        d = 4.746 + rng() * 0.939;
      const heights = [
        height(x, z),
        ...sides.flatMap((s) => sides.map((q) => height(x + w * s, z + d * q))),
      ];
      if (max(...heights) - min(...heights) > 7.4) continue;
      const y = max(...heights) + 0.03,
        bottom = min(...heights) - 4.55;
      const col = rng() < 0.784 ? m.plaster : m.orange;
      const tiers = 1 + floor(rng() + 0.562);
      for (let u = x - w - 1; u < x + w + 4; u += 4.5)
        for (let v = z - d - 1; v < z + d + 4; v += 4.5) blocks.add(key(u, v));
      if (count++ % 68 === 0) flush('老街 · 巷口');
      at(x, y, z, 0, () => {
        const top = 3.27 * tiers;
        box(m.shale, 0, (bottom - y) * 0.5, 0, 2 * w + 0.162, y - bottom + 0.393, d * 2 + 0.26);
        box(m.edge, 0, 0.238, 0, w * 2 + 0.316, 0.267, d * 2 + 0.421);
        box(col, 0, top * 0.5, 0, w * 2, top, d * 2);
        for (const s of sides) {
          for (let j = 0; j < tiers; j++) {
            for (let k = -2; k <= 2; k++) {
              box(m.frame, k * 0.384 * w, j * 3.244 + 1.788, s * (d + 0.054), 1.832, 1.782, 0.117);
              box(m.shade, k * 0.384 * w, j * 3.244 + 1.788, s * (d + 0.136), 1.623, 1.516, 0.059);
            }
            for (const q of sides)
              box(m.frame, s * w, j * 3.244 + 1.756, q * d * 0.444, 0.284, 1.39, 2.072);
          }
          sheet(
            m.tile,
            3,
            3,
            (u, v) => [
              s * w * (2 * u - 1),
              top + 2.376 * v * (0.781 + 0.219 * v),
              s * (d + 0.67) * (1 - v),
            ],
            6,
            3,
          );
          box(m.frame, 0, top - 0.028, s * (d + 0.312), w * 2, 0.21, 1.195);
          for (const q of sides)
            for (let j = 0; j < 3; j++) {
              const z = (q * (d + 0.43) * (j + 0.5)) / 3,
                y = top + 2.816 - j * 0.837;
              box(col, w * s, y - 1.61, z, 0.31, 3.22, d * 0.681 + 0.33);
              box(m.cap, w * s, y, z, 0.593, 0.225, d * 0.681 + 0.423);
            }
        }
        box(m.shale, 0, top + 2.458, 0, w * 2, 0.241, 0.275);
      });
      a.bounds(x, y, z, w + 0.25, d + 0.61, tiers * 3.253 + 2.848);
    }
  flush('九华街 · 徽式民居');
  // Sinuous segmented bamboo along the Minyuan stream.
  for (const lane of main.slice(6, 11)) {
    for (let i = 0; i < 77; i++) {
      const p = lane.data[floor(lane.data.length * rng())];
      const [x, , z] = offset(p, (i % 2 ? 1 : -1) * (6.4 + 15 * rng()));
      const l = near(x, z);
      if (areaAt(x, z, 3.773) || (l && l.d < l.width + 4.71)) continue;
      for (let b = 0; b < 3; b++) {
        const X = x + rng() - 0.472,
          Z = z + rng() - 0.426;
        const y = levelAt(X, Z, height),
          H = 4.883 + 5.337 * rng(),
          px = rng() * 1.576 - 0.719,
          pz = rng() * 1.731 - 0.886;
        const pt = (t) => [X + t * t * px, y + t * H, Z + t * t * pz];
        tube(m.shrub, [-0.153, 0.36, 0.77, 1].map(pt), [0.079, 0.064, 0.046, 0.021], 4);
        for (let j = 0; j < 5; j++) {
          const t = 0.351 + 0.134 * j,
            [u, h, v] = pt(t),
            angle = rng() * TAU;
          const dx = sin(angle),
            dz = cos(angle);
          for (const s of sides) {
            tube(
              m.shrub,
              [
                [u, h, v],
                [u + dx * s, h + 0.51, v + dz * s],
              ],
              0.019,
              3,
            );
            sheet(m.brush, 1, 3, (f, r) => [
              u + s * dx * 1.694 * r + (f - 0.5) * dz,
              h + 1.226 * r - 0.381 * r * r,
              v + s * dz * 1.694 * r - (f - 0.5) * dx,
            ]);
          }
        }
      }
    }
    flush('闵园 · 修竹');
  }
}
