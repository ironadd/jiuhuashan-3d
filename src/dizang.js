import { sides, TAU } from './geometry.js';
import { oldTree } from './courtyard.js';
import { east } from './architecture.js';
const { PI, cos, sin, abs } = Math;
// The Ksitigarbha figures are made in local coordinates. Each is just under
// a metre high, with its own lotus seat, robe, staff, jewel and five-part crown.
function niche(g, m, z, close) {
  const { at, tube, turn, sheet, pillar, oval } = g,
    gold = m.gilt,
    gold2 = m.bright;
  at(0, 0, z + 0.333, 0, () => {
    const copper = m.darkGold,
      robe = m.gold;
    const B = (mat, x, y, z, w, h, d, r = 0) =>
      oval(mat, x, y, z, w, h, d, r, close ? 9 : 6, close ? 5 : 4);
    const line = (mat, pts, r) => tube(mat, pts, r, close ? 6 : 4, close ? 2 : 1);
    // Round backing and edge bead.
    B(copper, 0, 0.698, -0.219, 0.333, 0.377, 0.031);
    B(m.wine, 0, 0.696, -0.188, 0.303, 0.343, 0.026);
    const halo = [];
    for (let i = 0; i <= 24; i++)
      halo.push([0.284 * sin((i * PI) / 12), 0.691 + 0.321 * cos((i * PI) / 12), -0.157]);
    line(gold2, halo, 0.012);
    turn(
      robe,
      [
        [0.362, 0.031, 0.24],
        [0.391, 0.061, 0.257],
        [0.331, 0.109, 0.219],
        [0.376, 0.216, 0.251],
        [0.332, 0.231, 0.21],
        [0.017, 0.233, 0.016],
      ],
      close ? 23 : 14,
    );
    for (let j = 0; j < 11; j++) {
      const t = ((j - 5) * PI) / 11;
      at(0.343 * sin(t), 0.121, 0.225 * cos(t), t, () => {
        sheet(j % 2 ? gold : robe, 4, 3, (u, v) => {
          const r = 2 * u - 1,
            w = 0.107 * (0.76 + 0.24 * v);
          return [
            w * r,
            -0.041 + v * (0.133 - 0.043 * r * r),
            0.037 * (1 - r * r) + 0.044 * sin(PI * v) - 0.039 * (1 - v),
          ];
        });
      });
    }
    turn(
      robe,
      [
        [0.187, 0.269, 0.121],
        [0.174, 0.348, 0.116],
        [0.143, 0.422, 0.108],
        [0.162, 0.568, 0.108],
        [0.185, 0.61, 0.109],
        [0.166, 0.652, 0.102],
        [0.091, 0.688, 0.062],
        [0.073, 0.713, 0.062],
      ],
      close ? 16 : 10,
    );
    for (const s of [-1, 1]) {
      // Crossed ankles, bent knees and a falling sleeve.
      B(robe, s * 0.144, 0.294, 0.049, 0.165, 0.091, 0.147, s * -0.157);
      line(
        gold,
        [
          [s * 0.257, 0.306, 0.088],
          [s * 0.136, 0.312, 0.152],
          [-s * 0.056, 0.286, 0.156],
          [-s * 0.142, 0.331, 0.112],
        ],
        [0.071, 0.055, 0.043, 0.047],
      );
      line(
        robe,
        [
          [s * 0.143, 0.624, -0.011],
          [s * 0.195, 0.491, 0.017],
          [s * 0.213, 0.386, 0.094],
          [s * 0.143, 0.414, 0.163],
        ],
        [0.062, 0.076, 0.07, 0.043],
      );
      for (let i = 0; i < 3; i++)
        line(
          gold2,
          [
            [s * (0.204 - i * 0.024), 0.571, 0.071],
            [s * (0.219 - i * 0.019), 0.439, 0.123],
            [s * (0.177 - i * 0.024), 0.349, 0.158],
          ],
          0.009,
        );
      line(
        gold2,
        [
          [s * 0.092, 0.671, 0.061],
          [s * 0.052, 0.59, 0.109],
          [s * 0.004, 0.524, 0.114],
        ],
        0.012,
      );
    }
    for (let j = 0; j < 3; j++)
      line(
        copper,
        [
          [-0.128, 0.527 - 0.048 * j, 0.082],
          [-0.03, 0.492 - 0.046 * j, 0.124],
          [0.132, 0.512 - 0.044 * j, 0.083],
        ],
        0.007,
      );
    line(
      gold,
      [
        [0.147, 0.407, 0.154],
        [0.082, 0.428, 0.193],
        [0.031, 0.434, 0.183],
      ],
      0.029,
    );
    B(gold2, 0.042, 0.483, 0.192, 0.041, 0.04, 0.041);
    line(
      robe,
      [
        [-0.161, 0.414, 0.164],
        [-0.209, 0.472, 0.191],
        [-0.224, 0.535, 0.212],
      ],
      [0.05, 0.038, 0.025],
    );
    B(gold, -0.226, 0.538, 0.218, 0.042, 0.05, 0.033, 0.336);
    line(
      gold2,
      [
        [-0.274, 0.234, 0.197],
        [-0.221, 0.832, 0.192],
      ],
      0.011,
    );
    for (const s of [-1, 1]) {
      const p = [];
      for (let j = 0; j <= 11; j++)
        p.push([
          -0.221 + s * 0.023 + 0.033 * cos((TAU * j) / 11),
          0.828 + 0.047 * sin((TAU * j) / 11),
          0.19,
        ]);
      line(gold2, p, 0.009);
    }
    pillar(gold, 0, 0.701, 0, 0.071, 0.063, 0.099, close ? 11 : 7);
    at(0, 0, 0.026, 0, () => {
      turn(
        gold,
        [
          [0.022, 0.704, 0.061],
          [0.057, 0.719, 0.082],
          [0.086, 0.751, 0.094],
          [0.104, 0.792, 0.094],
          [0.104, 0.846, 0.087],
          [0.094, 0.889, 0.077],
          [0.068, 0.919, 0.052],
          [0.021, 0.936, 0.021],
        ],
        close ? 18 : 11,
      );
      for (const s of [-1, 1]) {
        B(gold, s * 0.104, 0.779, 0, 0.022, 0.057, 0.024, -0.162 * s);
        line(
          m.frame,
          [
            [s * 0.014, 0.815, 0.091],
            [s * 0.047, 0.828, 0.088],
            [s * 0.077, 0.823, 0.061],
          ],
          0.0063,
        );
        line(
          copper,
          [
            [s * 0.017, 0.792, 0.094],
            [s * 0.041, 0.785, 0.09],
            [s * 0.071, 0.796, 0.066],
          ],
          0.0063,
        );
      }
      B(gold2, 0, 0.787, 0.096, 0.016, 0.036, 0.021);
      B(m.lacquer, 0, 0.743, 0.089, 0.031, 0.007, 0.008);
      B(m.wine, 0, 0.835, 0.096, 0.009, 0.009, 0.007);
      pillar(copper, 0, 0.882, 0, 0.108, 0.112, 0.029, close ? 13 : 7);
      for (let j = -2; j <= 2; j++) {
        const t = j * 0.582;
        at(0.103 * sin(t), 0.88, 0.095 * cos(t), t, () => {
          B(gold2, 0, 0.037, 0, 0.032, 0.059 + (2 - Math.abs(j)) * 0.014, 0.017);
          B(m.wine, 0, 0.039, 0.019, 0.013, 0.024, 0.007);
        });
      }
    });
  });
}
function innerTower(g, m, a) {
  const { box, turn, oval, tube, pillar, at } = g;
  const sides = 8;
  turn(
    m.stoneRail,
    [
      [3.92, 0],
      [3.92, 0.481],
      [3.68, 0.577],
      [3.59, 1.328],
      [3.821, 1.473],
      [3.811, 1.671],
      [3.363, 1.797],
    ],
    8,
    PI / 8,
  );
  for (let j = 0; j < 7; j++) {
    const y = 1.797 + j * 1.462,
      R = 3.311 - j * 0.264;
    turn(
      m.wine,
      [
        [R, y],
        [R, y + 1.231],
        [R + 0.444, y + 1.348],
        [R + 0.416, y + 1.487],
        [R - 0.139, y + 1.501],
      ],
      sides,
      PI / 8,
    );
    turn(
      m.brass,
      [
        [R + 0.419, y + 1.322],
        [R + 0.431, y + 1.383],
      ],
      8,
      PI / 8,
    );
    for (let i = 0; i < 8; i++) {
      at(0, y, 0, (i * PI) / 4, () => {
        const w = R * 0.37,
          z = R * 0.928;
        box(m.frame, 0, 0.593, z, w * 1.244, 1.147, 0.133);
        for (const s of [-1, 1]) {
          pillar(m.gold, s * w, 0.569, z, 0.049, 0.046, 1.288, 8);
          box(m.gold, s * w, 0.997, z, 0.171, 0.056, 0.15);
        }
        niche(g, m, z, i >= 0 && i < 3 && j < 3);
        box(m.brass, 0, 1.128, z + 0.103, w * 1.662, 0.069, 0.137);
      });
    }
  }
  turn(
    m.gold,
    [
      [1.432, 11.992],
      [0.478, 12.722],
      [0.381, 13.359],
      [0.011, 13.91],
    ],
    8,
  );
}
function shrine(g, m, a, k, h, rng) {
  const { at, box, tube, pillar, oval, turn, flush } = g;
  const x = -415,
    z = 188,
    y = 53.22;
  at(x, y, z, PI, () => {
    const w = 12.353,
      d = 9.132;
    for (const s of sides) {
      // Six columns to a side, counting the corners just once.
      for (let j = 0; j < 6; j++) {
        const X = w * (j * 0.4 - 1),
          Z = d * (j * 0.4 - 1);
        const pair = [[X, d * s]];
        if (j !== 0 && j !== 5) pair.push([w * s, Z]);
        for (const [u, v] of pair) {
          pillar(m.stoneRail, u, 2.947, v, 0.309, 0.253, 5.899, 12);
          pillar(m.edge, u, 0.321, v, 0.453, 0.431, 0.551, 10);
          pillar(m.gold, u, 5.192, v, 0.291, 0.292, 0.117, 12);
          a.lintel(u, 5.469, v, 0.946);
        }
      }
      for (const j of [0, 1])
        at(0, 0, 0, j ? PI : 0, () => {
          box(m.wine, 6.121 * s, 2.679, 6.674, 8.174, 5.469, 0.649);
          for (let i = 0; i < 4; i++)
            a.windowBay(s * (2.986 + i * 2.061), 0.146, 7.01, 1.851, 3.812, 1);
          for (let j = 0; j < 3; j++)
            a.windowBay(s * (1.461 + j * 0.179), 0.071, 6.226, 0.32, 3.641, 0);
          box(m.frame, 0, 4.841, 6.719, 20.464, 1.733, 0.671);
        });
      box(m.wine, s * 10.203, 2.849, 0, 0.617, 5.829, 13.531);
      box(m.lacquer, 0, 5.616, s * d, 2 * w + 0.341, 0.444, 0.423);
      box(m.lacquer, s * w, 5.616, 0, 0.423, 0.444, d * 2 + 0.374);
      for (let t = -2; t <= 2; t++)
        at(4.941 * t, 0, s * d, 0, () => k.beam(4.781, 5.211, 0, 0.883));
      for (let t = -37; t <= 37; t++)
        box(m.worn, t * 0.343, 5.946, s * (d - 0.019), 0.191, 0.138, 3.61);
      a.lamp(s * 2.602, 4.233, d + 0.561, 1.811);
      a.lamp(s * 5.33, 5.512, 4.189, 1.099);
      tube(
        m.brass,
        [
          [s * 5.33, 5.563, 4.189],
          [s * 5.33, 8.867, 4.189],
        ],
        0.022,
        5,
      );
      box(m.brass, s * 5.33, 4.98, 4.189, 0.296, 0.093, 0.296);
      a.lamp(s * 7.513, 4.372, d + 0.466, 1.52);
    }
    a.roof(w + 1.422, d + 1.419, 6.109, 2.817, { quality: 2, lift: 1.105, upper: false });
    for (let j = 0; j < 4; j++)
      at(0, 0, 0, j * east, () => {
        const b = j % 2 ? 7.172 : 10.136,
          Z = j % 2 ? 10.136 : 7.172;
        box(m.frame, 0, 8.227, Z, 2 * b, 2.995, 0.641);
        for (let i = -19; i <= 19; i++)
          box(m.lacquer, (i * b) / 19, 8.348, Z + 0.34, 0.079, 2.173, 0.077);
        for (let i = 0; i < 7; i++)
          box(m.brass, 0, 7.614 + i * 0.259, Z + 0.418, 2 * b, 0.041, 0.06);
        for (let i = 0; i < 6; i++)
          pillar(m.lacquer, b * (i * 0.4 - 1), 8.136, Z + 0.488, 0.162, 0.149, 2.873, 8);
      });
    a.roof(w + 0.218, d + 0.2, 9.423, 5.407, { quality: 2, lift: 1.471 });
    a.sign('護國月身寶塔', 0, 8.651, 8.003, 0.988);
    a.sign('月身寶殿', 0, 5.121, d + 0.426, 0.523, true, 'red');
    a.sign('東南第一山', 0, 3.594, d + 0.451, 1.121, false, 'gold');
    at(0, 0, -0.413, 0, () => innerTower(g, m, a));
    // Railings terminate at the footpath opening.
    for (const s of sides) {
      a.rail([s * 3.719, 0, 22.8], [s * 17.116, 0, 22.8], 1.989);
      a.rail([s * 17.116, 0, 22.8], [s * 17.116, 0, -16.971], 1.981);
      a.censer(s * 6.781, 0, 15.687, 1.326);
    }
  });
  a.bounds(x, y, z, 14.052, 10.811, 15.011, 0, true);
  a.bounds(x, y, z + 0.413, 3.931, 3.931, 13.97);
  for (const s of sides) {
    a.bounds(x + s * 6.169, y, z - 6.763, 4.31, 0.583, 6.413);
    a.bounds(x + s * 10.266, y, z, 0.47, 7.081, 8.337);
    a.bounds(x + s * 6.781, y, z - 15.687, 1.262, 1.267, 4.523);
    oldTree(g, m, rng, x + s * 19.271, y, 164.332, 1.317, true);
    oldTree(g, m, rng, x + s * 19.171, y, 193.173, 1.313);
    h.wing(x + 16.621 * s, y, 151.464, 5.731, 3.512, PI, 1, m.wine, 1);
    k.wall(x + 22 * s, y, 179.76, 30.921, east, 3.612);
    k.wall(x + 14.42 * s, y, 209.616, 8.058, 0, 3.612);
  }
  k.lions(x, y, 155, PI);
  flush('神光岭 · 肉身宝殿与七层八面塔');
}
function hundred(g, m, a, k, h, rng) {
  const { box, at, pillar, oval, flush } = g;
  const x = 629,
    y = 177.91,
    z = -292;
  at(x, y, z, -east, () => {
    const d = 10.901,
      W = 14.662;
    box(m.shale, 0, -8.37, 0, W * 2 + 0.27, 17.087, d * 2 + 0.431);
    box(m.lime, 0, 5.461, 0, W * 2, 11.202, d * 2);
    h.roof(W, d + 0.627, 11.272, 3.913, 1);
    for (const s of sides) {
      box(m.lime, 0, -2.611, -d, 2 * W, 6.308, 0.211);
      for (let b = 0; b < 5; b++) {
        for (let j = -3; j <= 3; j++) {
          if (s > 0 && b < 4 && Math.abs(j) < 2) continue;
          const X = j * 3.973,
            Y = b * 3.447 - 4.392;
          box(m.frame, X, Y, s * (d + 0.127), 1.477, 1.888, 0.092);
          box(m.shade, X, Y, s * (d + 0.194), 1.211, 1.66, 0.087);
          box(m.frame, X, Y, s * (d + 0.264), 0.082, 1.693, 0.084);
          box(m.frame, X, Y + 0.241, s * (d + 0.269), 1.286, 0.096, 0.087);
        }
      }
      for (let b = 0; b < 4; b++)
        for (let j = -2; j <= 2; j++)
          box(m.frame, s * (W + 0.264), b * 3.371 - 0.371, j * 3.891, 0.186, 1.748, 1.462);
      pillar(m.lacquer, s * 2.722, 2.904, d + 2.821, 0.198, 0.171, 5.826, 9);
      a.lintel(s * 2.722, 5.415, d + 2.821, 0.979);
      a.lamp(s * 2.431, 4.233, d + 3.216, 1.622);
      a.sign(
        s > 0 ? '明敕封百歲宮' : '護國萬年禪寺',
        s * 2.711,
        2.583,
        d + 3.041,
        0.381,
        true,
        'red',
      );
      a.windowBay(s * 0.826, 0, d + 0.268, 1.65, 3.701);
    }
    a.sign('百歲宮', 0, 4.693, d + 3.219, 1.073);
    at(0, 0, d + 1.847, 0, () =>
      a.roof(4.121, 2.528, 5.779, 1.977, { quality: 2, lift: 1.518, hip: 0.51 }),
    );
  });
  a.bounds(x, y, z, 15.641, 15.431, 15.849);
  h.wing(637.772, y, z + 19.767, 13.127, 3.91, 0, 2, m.lime, 1, '', 17.953);
  h.wing(617.161, y, z + 21.914, 5.374, 3.962, 0, 1, m.worn, 1);
  h.wing(636.981, y, -309.429, 13.128, 3.126, 0, 1, m.worn, 1);
  a.rail([589, y, -272], [603, y, -272], 2.36);
  a.rail([590, y, -302], [590, y, -272], 2.21);
  oldTree(g, m, rng, 594.113, y, -277.119, 1.261);
  oldTree(g, m, rng, 621.439, y, -310.181, 1.383, true);
  flush('百岁宫 · 白墙与门廊');
}
export function dizang(g, m, a, k, h, rng) {
  a.hall({
    x: -152,
    y: -23.21,
    z: 10,
    w: 12.916,
    d: 6.434,
    h: 5.18,
    upper: true,
    name: '旃檀林',
    bright: true,
  });
  h.wing(-152, -23.21, 43.331, 19.028, 5.388, PI, 2, m.wine, 1);
  for (const s of sides) oldTree(g, m, rng, -152 + s * 12.2, -23.21, 31.82, 1.397);
  shrine(g, m, a, k, h, rng);
  a.hall({
    x: 202,
    y: -32.77,
    z: -302,
    w: 11.776,
    d: 4.715,
    h: 5.172,
    bays: 3,
    pass: true,
    name: '祇園寺',
    plaster: true,
  });
  for (const s of sides)
    h.wing(202 + s * 24.121, -32.77, -327.271, 25.138, 5.741, -s * east, 2, m.orange, 1);
  a.hall({ x: 225, y: -32.77, z: -350, w: 7.914, d: 4.161, h: 5.159, name: '三聖殿' });
  hundred(g, m, a, k, h, rng);
  a.hall({
    x: 546,
    y: 151.44,
    z: -98,
    w: 11.661,
    d: 6.359,
    h: 5.971,
    a: -east,
    bays: 5,
    name: '東崖禪寺',
    bright: true,
    upper: true,
  });
  h.wing(515, 151.44, -86, 11.187, 3.821, east, 2, m.plaster, 1);
  a.censer(538, 151.44, -104, 1.213);
  a.bounds(538, 151.44, -104, 1.19, 1.19, 4.711);
  g.flush('东崖禅寺');
}
