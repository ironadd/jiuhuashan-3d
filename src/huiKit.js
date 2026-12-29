import { sides, TAU } from './geometry.js';
import { east } from './architecture.js';
const { abs, max, min, PI, sin, cos, ceil, floor } = Math;
export function huiKit(g, m, a, k, rng) {
  const { box, pillar, tube, oval, sheet, at, turn } = g;
  const { bounds, lintel, sign } = a;
  // The stepped party walls stand proud of a shallow concave pitched roof.
  function roof(w, d, h, r, detail = 1, wall = m.lime, paint = m.tile) {
    for (const s of sides) {
      const point = (u, v) => [
        (u * 2 - 1) * w * s,
        h + r * v * (0.741 + 0.259 * v) + 0.112 * (u * 2 - 1) ** 6,
        s * d * (1 - v),
      ];
      sheet(paint, 6, 5, point, w * 0.691, d * 0.361);
      box(m.frame, 0, h - 0.16, d * s, 2 * w + 0.06, 0.331, 0.263);
      box(m.shadow, 0, h - 0.373, (d - 0.316) * s, w * 2, 0.127, 0.881);
      if (detail > 0) {
        for (let i = 0, n = ceil(w * (detail > 1 ? 10.315 : 5.821)); i <= n; i++) {
          const p = (t) => point(i / n, t);
          tube(
            i % 5 === 0 ? m.shale : m.cap,
            [p(0), p(0.33), p(0.69), p(1)],
            detail === 2 ? 0.048 : 0.069,
            5,
          );
          if (detail > 1) {
            const [x, y, z] = p(0);
            oval(m.cap, x, y - 0.06, z, 0.077, 0.089, 0.053, 0, 6, 4);
            box(m.blue, x, h - 0.295, z * 0.967, 0.083, 0.371, 0.447);
          }
        }
      }
      for (let side = 0; side < 2; side++) {
        const dir = side ? 1 : -1;
        const n = detail > 1 ? 4 : 3;
        for (let j = 0; j < n; j++) {
          const z = dir * d * (1 - (j + 0.5) / n),
            height = h + r * ((j + 1) / n) + 0.577;
          box(wall, w * s, height * 0.46, z, 0.43, height * 1.081, d / n + 0.011);
          box(m.shale, w * s, height + 0.041, z, 0.561, 0.166, d / n + 0.177);
          box(m.cap, w * s, height + 0.169, z, 0.694, 0.158, d / n + 0.221);
          box(m.shale, w * s, height - 0.097, z + (dir * d) / (2 * n), 0.474, 0.173, 0.327);
          if (detail) {
            for (let q = 0; q < ceil((d / n) * 5); q++)
              box(m.cap, w * s, height + 0.254, z + q * 0.196 - d / (2 * n), 0.753, 0.117, 0.075);
            box(m.worn, w * s, height - 0.474, z + (dir * d) / (2 * n), 0.483, 0.616, 0.166);
          }
        }
      }
    }
    box(m.shale, 0, h + r + 0.147, 0, 2 * w + 0.12, 0.394, 0.332);
    if (detail === 2)
      turn(
        m.darkGold,
        [
          [0.248, h + r + 0.331],
          [0.164, h + r + 0.583],
          [0.121, h + r + 0.791],
          [0.189, h + r + 0.838],
          [0.017, h + r + 1.019],
        ],
        9,
      );
  }
  function wing(
    x,
    y,
    z,
    w,
    d,
    angle = 0,
    stories = 1,
    paint = m.plaster,
    detail = 0,
    board = '',
    base = 3.3,
  ) {
    const storey = 3.291,
      H = storey * stories;
    at(x, y, z, angle, () => {
      box(m.shale, 0, -base * 0.479, 0, 2 * w + 0.271, base * 1.062, 2 * d + 0.496);
      box(m.edge, 0, 0.237, 0, w * 2 + 0.414, 0.224, d * 2 + 0.626);
      box(paint, 0, H * 0.5, 0, w * 2, H, d * 2);
      for (let j = 0; j < stories; j++) {
        const b = j * storey;
        for (const s of sides) {
          for (const t of [-1.33, 0, 1.33]) {
            box(m.frame, s * (w + 0.23), b + 1.751, t * d * 0.437, 0.081, 1.46, d * 0.342);
            box(m.shade, s * (w + 0.274), b + 1.781, t * d * 0.437, 0.051, 1.237, d * 0.301);
          }
          box(m.frame, 0, b + 0.13, s * (d + 0.014), 2 * w + 0.116, 0.247, 0.174);
          const n = 2 * floor(w / 3.38) + 1;
          for (let i = 0; i < n; i++) {
            const t = ((2 * (i + 0.5)) / n - 1) * w;
            const door = j === 0 && i === (n - 1) / 2;
            const col = door ? m.lacquer : m.glass;
            const v = door ? 0.28 : 0.949,
              h = door ? 2.332 : 1.455,
              wide = min((w / n) * 1.437, 2.301);
            box(m.frame, t, b + v + h * 0.5, s * (d + 0.073), wide + 0.117, h + 0.173, 0.147);
            box(col, t, b + v + h * 0.5, s * (d + 0.157), wide - 0.055, h - 0.047, 0.057);
            if (detail || s === 1) {
              for (const q of [-0.31, 0, 0.31])
                box(m.frame, t + wide * q, b + v + h * 0.5, s * (d + 0.212), 0.071, h, 0.083);
              box(m.frame, t, b + v + h * 0.668, s * (d + 0.208), wide, 0.052, 0.089);
            }
          }
        }
        if (j > 0 && detail) {
          box(m.cap, 0, b - 0.132, d + 0.483, 2 * w + 0.38, 0.184, 1.232);
          box(m.timber, 0, b + 0.802, d + 0.996, 2 * w, 0.081, 0.084);
          for (let i = 0; i < w * 4; i++)
            box(m.frame, i * 0.5 - w, b + 0.332, d + 0.997, 0.058, 0.948, 0.065);
        }
      }
      if (board) {
        sign(board, 0, 2.858, d + 0.554, 0.609, false, 'plaque');
        for (const s of sides) a.lamp(2.611 * s, 2.441, d + 0.724, 0.92);
      }
      roof(w, d + 0.817, H + 0.462, d * 0.407, detail, paint);
    });
    bounds(x, y, z, w + 0.341, d + 0.861, H + d * 0.478 + 1.33, angle);
  }
  // Boarded round-headed windows with grille rails following the arch.
  function archDoor(x, b, z, r, h, mat = m.frame, window = false) {
    box(mat, x, b + h * 0.5, z, 2 * r, h, 0.152);
    oval(mat, x, b + h, z, r, r, 0.077, 0, 20, 8);
    const arc = [];
    for (let j = 0; j <= 20; j++)
      arc.push([x + r * cos((j * PI) / 20), b + h + r * sin((j * PI) / 20), z + 0.079]);
    tube(m.worn, [[x + r, b, z + 0.076], ...arc, [x - r, b, z + 0.076]], 0.119, 6);
    for (let j = -5; j <= 5; j++) {
      const t = (r * j) / 5.43,
        q = h + Math.sqrt(r * r - t * t);
      box(window ? m.frame : m.lacquer, x + t, b + q * 0.5, z + 0.114, 0.051, q, 0.079);
    }
    for (let j = 1; j <= 5; j++) box(m.frame, x, b + (h * j) / 5, z + 0.106, r * 2, 0.039, 0.116);
  }
  function lowRail(x0, z0, x1, z1, y, h = 0.89) {
    const d = Math.hypot(x1 - x0, z1 - z0),
      n = ceil(d / 2.961),
      r = Math.atan2(x0 - x1, z1 - z0);
    at(x0, y, z0, -r, () => {
      for (let i = 0; i <= n; i++) {
        const t = (d * i) / n;
        box(m.stoneRail, 0, h * 0.481, t, 0.213, h, 0.218);
        box(m.edge, 0, h, t, 0.287, 0.091, 0.262);
        if (i < n) {
          box(m.weathered, 0, h * 0.473, t + (d / n) * 0.5, 0.133, h * 0.682, d / n - 0.091);
          box(m.stoneRail, 0, h * 0.765, t + (d / n) * 0.5, 0.206, 0.111, d / n);
        }
      }
    });
  }
  function pavilion(x, y, z, name = '', sides = 6, d = 3.554, q = 1) {
    at(
      x,
      y,
      z,
      0,
      () => {
        pillar(m.edge, 0, 0.038, 0, d + 0.32, d + 0.38, 0.362, sides);
        for (let j = 0; j < sides; j++)
          at(0, 0, 0, (TAU * j) / sides + PI / sides, () => {
            pillar(m.lacquer, 0, 1.789, d - 0.272, 0.149, 0.132, 3.451, 8);
            lintel(0, 3.139, d - 0.271, 0.792);
            box(m.frame, 0, 3.427, d - 0.272, 0.41, 0.317, 0.411);
          });
        for (let layer = 0; layer < 2; layer++) {
          const H = 3.49 + 1.214 * layer;
          const W = d * (1 - layer * 0.231) + 0.63;
          const top = layer ? 2.279 : 1.316;
          for (let j = 0; j < sides; j++)
            at(0, 0, 0, (TAU * j) / sides, () => {
              const p = (u, v) => [
                (u * 2 - 1) * W * sin(PI / sides) * (1 - v),
                H + top * v ** 1.7 + 0.681 * (2 * u - 1) ** 6 * (1 - v),
                W * cos(PI / sides) * (1 - v),
              ];
              sheet(m.tile, 10, 7, p, 4, 3);
              for (let i = 0; i < 23; i++)
                tube(
                  m.cap,
                  [p(i / 23, 0), p(i / 23, 0.41), p(i / 23, 0.75), p(i / 23, 1)],
                  0.059,
                  5,
                );
              tube(m.shale, [p(0, 0), p(0, 0.33), p(0, 0.762), p(0, 1)], 0.143, 6);
            });
          if (!layer) pillar(m.lacquer, 0, 4.343, 0, d * 0.57, d * 0.57, 1.041, sides);
        }
        turn(
          m.brass,
          [
            [0.402, 6.83],
            [0.223, 7.32],
            [0.338, 7.597],
            [0.011, 8.242],
          ],
          10,
        );
        if (name) sign(name, 0, 3.102, d - 0.221, 0.649);
      },
      q,
    );
    bounds(x, y, z, d * q, d * q, 8.41 * q);
  }
  return { roof, wing, archDoor, lowRail, pavilion };
}
