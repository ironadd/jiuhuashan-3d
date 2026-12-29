import { areas, marks, areaAt, near } from './path.js';
import { sides, TAU } from './geometry.js';
import { oldTree } from './courtyard.js';
import { east } from './architecture.js';
import { seedRandom } from './height.js';
const { PI, cos, sin, max, min, floor } = Math;
function pond(g, m, a, k, h, rng) {
  const { box, sheet, tube, oval, at, flush } = g;
  const y = -28.09;
  for (const r of [
    [-57, 37, -22, 97, y],
    [22, 37, 27, 97, y],
    [-57, 97, 27, 122, y],
  ])
    a.pavement(r, 5);
  const water = y - 1.748;
  sheet(
    m.river,
    121,
    149,
    (u, v) => {
      const x = 44.242 * u - 22.121,
        z = 97.081 - 60.241 * v;
      return [
        x,
        water +
          0.014 * sin(v * 133 + u * 9) +
          0.009 * cos(v * 169 - u * 17) +
          0.0061 * sin(211 * u + 75 * v),
        z,
      ];
    },
    9,
    8,
  );
  for (let t = 0; t < 4; t++) {
    const x = [0, 22, 0, -22][t],
      z = [37, 67, 97, 67][t],
      w = t % 2 ? 30 : 22;
    at(x, y, z, -east * t, () => {
      box(m.shale, 0, -1.565, -0.29, 2 * w, 3.17, 0.659);
      box(m.edge, 0, -0.146, -0.033, 2 * w, 0.342, 0.874);
      for (let i = 0; i < 4; i++) {
        for (let b = -w; b < w;) {
          const d = min(0.513 + rng() * 0.748, w - b);
          box(
            (i + t) % 2 ? m.weathered : m.moss,
            b + d * 0.5,
            -0.517 - i * 0.417,
            0.04,
            d - 0.015,
            0.391,
            0.118 + rng() * 0.092,
            (rng() - 0.5) * 0.091,
          );
          b += d;
        }
      }
    });
  }
  for (const x of [-22, 22]) h.lowRail(x, 37, x, 97, y);
  for (const z of [37, 97]) h.lowRail(-22, z, 22, z, y);
  a.sign('放生池', 0, y - 0.881, 37.298, 0.631, false, 'stone');
  // Lotus pads are contiguous polygon fans rather than camera-facing cards.
  for (let i = 0; i < 144; i++) {
    const x = (i % 2 ? -1 : 1) * (19.99 - 6.22 * rng()),
      z = 40 + 4.14 * rng() + (i % 3) * 23.74;
    const r = 0.175 + 0.163 * rng();
    at(x, water + 0.056 + rng() * 0.022, z, TAU * rng(), () => {
      sheet(i % 2 ? m.shrub : m.moss, 10, 1, (u, v) => [
        r * sin(u * 6.08) * v,
        0.041 * v,
        r * cos(u * 6.08) * v,
      ]);
      if (i % 6 === 2) oval(m.worn, 0, 0.14, 0, 0.087, 0.137, 0.087, 0, 6, 4);
    });
  }
  a.bounds(0, y, 67, 22, 30, 1.12);
  flush('化城广场 · 放生池');
}
function monastery(g, m, a, k, h, rng) {
  const { box, pillar, oval, tube, sheet, turn, at, flush } = g;
  const y = -24.21;
  // The front hall has white fire walls, five bays, a shallow concave roof
  // and four large red lanterns. Its centre arch continues into the court.
  at(0, y, 0, 0, () => {
    const w = 12.645;
    h.roof(w, 5.548, 7.039, 2.066, 2);
    for (const s of sides) {
      box(m.lime, s * (w + 1.622) * 0.5, 2.999, 0, w - 1.622, 6.361, 6.11);
      box(m.weathered, s * (w + 1.622) * 0.5, 0.329, 0, w - 1.642, 0.691, 6.244);
      for (const x of [5.032, 10.079])
        h.archDoor(
          x * s,
          0.273 + (x > 6 ? 0.923 : 0),
          3.196,
          0.857,
          x > 6 ? 1.618 : 2.424,
          x > 6 ? m.shade : m.lacquer,
          x > 6,
        );
      box(m.worn, s * 1.744, 1.247, 3.092, 0.172, 2.49, 0.114);
      box(m.worn, s * 1.744, 1.247, -3.093, 0.172, 2.49, 0.114);
      for (const x of [2.566, 7.591, 12.552]) {
        box(m.stoneRail, x * s, 3.057, 4.825, 0.379, 6.21, 0.469);
        box(m.edge, x * s, 0.363, 4.825, 0.493, 0.766, 0.606);
        box(m.frame, x * s, 5.168, 4.832, 0.414, 2.906, 0.521);
        a.lintel(x * s, 6.313, 4.91, 0.971);
        box(m.jade, x * s, 5.994, 5.137, 0.166, 0.281, 0.076);
        if (x === 2.566)
          a.sign(
            s < 0 ? '華藏莊嚴世界' : '化成利益人天',
            x * s,
            2.942,
            5.084,
            0.254,
            true,
            'stone',
          );
      }
      for (const x of [1.371, 5.041]) {
        a.lamp(x * s, 3.924, 4.706, 1.614);
        tube(
          m.timber,
          [
            [x * s, 4.302, 4.706],
            [x * s, 5.371, 4.706],
          ],
          0.019,
          5,
        );
      }
      for (const x of [5.032, 10.049]) at(x * s, 0, 0, 0, () => k.beam(4.922, 5.477, 4.623, 1));
      for (const q of sides)
        box(m.vermilion, s * 5.032 + q * 0.426, 1.393, 3.336, 0.187, 1.853, 0.037);
      a.sign(s < 0 ? '藥師寶殿' : '九華聖境', s * 5.072, 5.243, 5.172, 1.134, false, 'red');
      for (const x of [4.251, 5.813]) a.lamp(x * s, 3.441, -4.151, 1.119);
    }
    k.tunnel(m.lime, 1.624, 2.471, 3.063);
    box(m.lime, 0, 5.479, 0, 3.264, 1.851, 6.119);
    box(m.frame, 0, 6.274, 4.799, 25.071, 0.56, 0.542);
    box(m.blue, 0, 6.452, 4.869, 25.116, 0.23, 0.621);
    box(m.frame, 0, 4.593, 4.851, 25.087, 0.169, 0.531);
    box(m.lacquer, 0, 4.399, 4.739, 25.037, 0.118, 0.631);
    box(m.lime, 0, 6.418, 0, 25.141, 0.601, 8.415);
    for (let j = -27; j <= 27; j++) box(m.blue, j * 0.459, 6.468, 4.751, 0.129, 0.162, 1.048);
    a.sign('化城寺', 0, 5.382, 5.172, 1.421, false, 'blue');
    for (const s of sides) {
      box(m.timber, s * 1.54, 1.467, -1.311, 0.121, 2.946, 1.912);
      for (let j = 0; j < 6; j++)
        box(m.lacquer, s * 1.471, 1.458, -0.529 - 0.322 * j, 0.064, 2.657, 0.263);
    }
  });
  a.bounds(0, y, 0, 13, 5.611, 10.311, 0, true);
  for (const s of sides) {
    a.bounds(7.12 * s, y, 0, 5.56, 5.157, 9.127);
    // Stone cheek walls retain the grassy verge on both sides of the steps.
    box(m.shale, s * 13.641, y - 2.446, 12.944, 1.976, 4.689, 10.003);
    box(m.edge, s * 13.641, y - 0.095, 12.944, 2.081, 0.281, 10.223);
    box(m.shale, s * 25.871, y - 2.446, 8.354, 22.611, 4.878, 1.337);
    for (let j = 0; j < 3; j++) {
      const z = 9.761 + j * 3.017;
      box(m.moss, s * 13.611, y + 0.131, z, 1.573, 0.39, 2.721);
      for (let i = 0; i < 6; i++)
        oval(
          m.shrub,
          s * 13.611 + (rng() - 0.5) * 0.862,
          y + 0.573 + 0.146 * rng(),
          z + (rng() - 0.5) * 1.972,
          0.561,
          0.434,
          0.637,
          0,
          7,
          4,
        );
    }
    for (let j = 0; j < 23; j++) {
      const c = y - 3.88 + ((j + 0.5) * 3.88) / 23;
      box(m.edge, s * 7.442, c - 2.772, 18 - (10 * (j + 0.5)) / 23, 10.553, 5.551, 0.451);
      box(m.weathered, s * 7.445, c + 0.019, 18 - (10 * (j + 0.5)) / 23, 10.577, 0.115, 0.451);
    }
    for (const x of [2.569, 6.759, 11.951])
      tube(
        m.edge,
        [
          [s * x, y - 3.858, 18],
          [s * x, y + 0.083, 8],
        ],
        0.216,
        6,
      );
    a.rail([s * 8.571, y, 8.122], [s * 8.571, y - 3.881, 17.783], 2.47, 0.93);
    h.wing(s * 22.924, y, -12.14, 14.111, 4.256, s < 0 ? east : -east, 2, m.worn, 1);
    h.wing(s * 25.763, -21.171, -58.201, 19.078, 4.466, -s * east, 1, m.lime, 1);
    a.censer(s * 4.722, y, -12.297, 1.109);
    a.bounds(s * 4.722, y, -12.297, 1.12, 1.12, 3.81);
    oldTree(g, m, rng, s * 12.552, y, -12.17, 1.277, true);
    oldTree(g, m, rng, s * 16.27, -21.171, -49.151, 1.453);
  }
  k.lions(0, y, 7.47);
  flush('化城寺 · 门楼与石阶');
  a.hall({
    x: 0,
    y,
    z: -24.831,
    w: 10.55,
    d: 4.714,
    h: 4.976,
    pass: true,
    bays: 5,
    name: '天王殿',
    plaster: true,
    bright: true,
  });
  a.hall({
    x: 0,
    y: -21.171,
    z: -62.571,
    w: 13.142,
    d: 6.749,
    h: 5.971,
    name: '大雄寶殿',
    upper: true,
    bright: true,
  });
  h.wing(0, -21.171, -76.487, 18.796, 3.393, 0, 2, m.lime, 1, '藏經樓');
}
export function huacheng(g, m, a, k, h, rng) {
  for (const [i, r] of areas.entries()) if (i !== 4) a.pavement(r, i >= 12 ? 8 : 5.7);
  g.flush('石砌月台');
  pond(g, m, a, k, h, rng);
  monastery(g, m, a, k, h, rng);
  // Historic shop fronts flank the square. Keep the short view north
  // across the pool open, as well as the lane passing behind both rows.
  for (const s of sides) {
    h.wing(s * 19, -28.09, 12.833, 4.419, 4.119, 0, 2, m.lime, 2, s < 0 ? '香燈' : '客舍', 5.89);
    h.wing(
      s * 30,
      -28.09,
      10.911,
      6.161,
      5.109,
      0,
      2,
      s > 0 ? m.worn : m.plaster,
      1,
      s > 0 ? '茶莊' : '素齋',
      6.57,
    );
    h.wing(
      s * 49,
      -28.09,
      49.731,
      11.421,
      4.644,
      -s * east,
      2,
      m.plaster,
      1,
      s < 0 ? '九華老街' : '齋堂',
    );
    h.wing(s * 48, -28.09, 78.612, 13.212, 5.617, -s * east, 2, m.worn, 1);
    oldTree(g, m, rng, s * 24.52, -28.09, 52.15, 1.31, true);
    oldTree(g, m, rng, s * 24.11, -28.09, 87.29, 1.062);
  }
  for (let j = 0; j < 3; j++)
    h.wing(52 + j * 25, -28.09, 12.675, 11.201, 4.151, 0, 2, j % 2 ? m.worn : m.lime, 1);
  a.hall({
    x: 123,
    z: 325,
    y: 12.23,
    w: 8.612,
    d: 4.184,
    h: 4.172,
    a: east,
    plaster: true,
    name: '通慧禪林',
  });
  g.flush('九华街 · 市巷');
}
