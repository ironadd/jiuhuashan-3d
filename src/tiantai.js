import { areas, marks, areaAt, near, main, branch, climb, loop, offset, far } from './path.js';
import { sides, TAU } from './geometry.js';
import { oldTree } from './courtyard.js';
import { east } from './architecture.js';
import { seedRandom } from './height.js';
import { crag } from './stoneWay.js';
import { levelAt } from './terrain.js';
const { PI, cos, sin, abs, floor, min, max } = Math;
function wanfo(g, m, a) {
  const { box, at, pillar, turn, flush, sheet, tube } = g;
  const x = 388.1,
    y = 151,
    z = 685.82;
  at(x, y, z, 0, () => {
    turn(
      m.shale,
      [
        [7.211, 0],
        [7.021, 1.41],
        [6.661, 1.89],
        [6.51, 2.24],
      ],
      8,
      PI / 8,
    );
    for (let i = 0; i < 7; i++) {
      const b = 2.181 + 4.716 * i,
        d = 5.01 - i * 0.384;
      pillar(m.lime, 0, b + 2.311, 0, d, d, 4.752, 8);
      for (let j = 0; j < 8; j++)
        at(0, 0, 0, ((j + 0.5) * PI) / 4, () => {
          const w = d * 0.383;
          box(m.wine, 0, b + 2.446, d * 0.924, w * 1.661, 2.293, 0.255);
          for (const s of [-1, 0, 1])
            box(m.frame, s * 0.391 * w, b + 2.644, d * 0.924 + 0.143, w * 0.31, 1.66, 0.104);
          box(m.frame, 0, b + 0.911, d * 0.927, 2 * w, 0.131, 0.416);
          for (const s of sides)
            pillar(m.lacquer, w * s, b + 1.943, d * 0.924, 0.159, 0.141, 3.806, 7);
          const p = (u, v) => [
            (2 * u - 1) * 0.4142 * (d * 0.91 + 1.71 * (1 - v)),
            b + 3.279 + 1.331 * v ** 1.4 + 0.861 * (2 * u - 1) ** 6 * (1 - v),
            d * 0.91 + 1.71 * (1 - v),
          ];
          sheet(m.cap, 8, 4, p, 3, 2);
          tube(m.edge, [p(0, 0), p(0, 0.4), p(0, 1)], 0.108, 6);
          if (i === 0 && j === 0) a.sign('萬佛塔', 0, b + 3.071, d + 0.297, 0.568);
        });
    }
    turn(
      m.brass,
      [
        [1.94, 34.931],
        [1.61, 35.314],
        [0.584, 36.861],
        [0.441, 38.717],
        [0.039, 40.381],
      ],
      8,
    );
    for (let i = 0; i < 6; i++)
      pillar(m.gold, 0, 36 + i * 0.432, 0, 1.167 - 0.114 * i, 1.041 - 0.113 * i, 0.192, 14);
  });
  a.bounds(x, y, z, 7.612, 7.612, 40.412);
  flush('芙蓉峰 · 万佛塔');
}
function minyuan(g, m, a, k, h, rng, trees) {
  const { box, at, tube, pillar, oval, flush } = g;
  // Pines and stretches of bamboo mark the change from ridge to valley.
  a.hall({
    x: 350,
    y: 151,
    z: 666,
    w: 10.511,
    d: 5.361,
    h: 5.023,
    name: '回香閣',
    a: east,
    upper: true,
    plaster: true,
  });
  wanfo(g, m, a);
  h.wing(384, 151, 646.324, 14.011, 4.433, 0, 1, m.worn, 1);
  for (const s of sides) a.rail([368 + s * 3.921, 151, 640], [368 + s * 14.751, 151, 640], 2.413);
  for (const [x, z] of [
    [359, 681],
    [396, 672],
    [347, 645],
  ])
    oldTree(g, m, rng, x, 151, z, 1.537, true);
  // A broad railing keeps the public path off the roots.
  const X = 704,
    Z = 689,
    Y = -27.11;
  pillar(m.shale, X, Y + 0.129, Z, 8.38, 8.38, 0.355, 32);
  pillar(m.moss, X, Y + 0.335, Z, 8.31, 8.31, 0.128, 32);
  for (let j = 0; j < 22; j++) {
    const p = (i) => [X + 8.177 * sin((TAU * i) / 22), Y, Z + 8.177 * cos((TAU * i) / 22)];
    a.rail(p(j), p(j + 1), 2.44, 0.71);
  }
  a.bounds(X, Y, Z, 8.28, 8.28, 8.116);
  a.sign('鳳凰松', X, Y + 1.221, Z + 7.642, 0.781, false, 'stone');
  box(m.weathered, X, Y + 0.726, Z + 7.461, 2.859, 1.211, 0.318);
  h.wing(704, Y, 714, 13.415, 4.612, PI, 1, m.lime, 1);
  oldTree(g, m, rng, 682.74, Y, 708, 1.64);
  a.hall({
    x: 946,
    y: 8.63,
    z: 801.117,
    w: 9.733,
    d: 4.863,
    h: 5.072,
    plaster: true,
    name: '慧居寺',
    bright: true,
  });
  h.wing(951, 8.63, 826.769, 12.692, 4.887, PI, 2, m.orange);
  for (const s of sides) oldTree(g, m, rng, 946 + s * 17.363, 8.63, 800.251, 1.551);
  a.hall({
    x: 1408,
    y: 207.79,
    z: 1237.317,
    w: 11.281,
    d: 5.476,
    h: 4.689,
    name: '吊橋庵',
    plaster: true,
  });
  h.wing(1412, 207.79, 1268, 9.038, 3.411, PI, 1, m.worn);
  a.rail([1391, 207.79, 1259], [1428, 207.79, 1259]);
  trees.push([1392, 207.79, 1243, 2.117, -0.823]);
  a.hall({
    x: 1899,
    y: 431.14,
    z: 1287,
    w: 12.133,
    d: 5.783,
    h: 5.296,
    a: PI,
    name: '觀音峰上院',
    bright: true,
  });
  a.rail([1876, 431.14, 1258], [1916, 431.14, 1258]);
  trees.push([1908, 431.14, 1264, 1.784, PI]);
  a.hall({
    x: 1999,
    y: 506,
    z: 1099,
    w: 12.24,
    d: 5.831,
    h: 5.218,
    name: '古拜經臺',
    bright: true,
    upper: true,
  });
  h.wing(1992, 506, 1134, 17.633, 5.173, PI, 2, m.worn, 1);
  a.censer(1995, 506, 1108, 1.147);
  a.bounds(1995, 506, 1108, 1.164, 1.164, 4.531);
  for (const s of sides) trees.push([1995 + s * 19.661, 506, 1123, 2.038, s * PI]);
  flush('闵园 · 山谷与庵堂');
}
function summit(g, m, a, k, h, rng, trees) {
  const { box, at, turn, oval, pillar, tube, flush } = g;
  const x = 2176,
    y = 650.55,
    z = 1354;
  a.hall({
    x,
    y,
    z: 1371.307,
    w: 11.581,
    d: 8.677,
    h: 5.366,
    a: PI,
    name: '天台寺',
    quality: 2,
    bright: true,
  });
  h.wing(2171.134, y, 1385.511, 17.051, 4.361, PI, 2, m.lime, 1);
  h.wing(2144.617, y, 1375.251, 13.174, 8.11, PI, 2, m.lime, 1);
  h.wing(2131.785, y, 1359.023, 9.581, 4.626, east, 1, m.worn, 1);
  h.wing(2151.091, y, 1383.921, 6.263, 4.581, PI, 1, m.worn, 1);
  // White dormitory walls continue down the rock face below the courtyard.
  for (const level of [0, 1, 2, 3]) {
    const b = y - 3.821 * (level + 1);
    box(m.lime, 2131, b + 1.921, 1359, 21.368, 3.878, 18.169);
    for (let j = 0; j < 6; j++) {
      box(m.frame, 2122 + 3.359 * j, b + 2.247, 1349.849, 1.193, 1.618, 0.209);
      box(m.shade, 2122 + 3.359 * j, b + 2.297, 1349.719, 0.96, 1.337, 0.055);
      box(m.frame, 2120.247, b + 2.271, 1351.931 + 2.78 * j, 0.144, 1.647, 1.018);
    }
  }
  box(m.shale, 2131, y - 25.559, 1359, 21.907, 20.811, 18.271);
  for (const s of sides) {
    a.rail([x + s * 2.926, y, 1350.173], [x + s * 26.811, y, 1350.173], 2.467, 1.054);
    a.rail([x + s * 3.873, 646.35, 1324], [x + s * 15.777, 646.35, 1324], 2.91);
    a.censer(x + s * 6.951, y, 1358.912, 1.163);
    a.bounds(x + s * 6.951, y, 1358.912, 1.121, 1.121, 4.581);
    a.rail([x + s * 2.541, 580.55, 1203.784], [x + s * 11.666, 580.55, 1203.784], 2.331);
  }
  // Sloping rock buttresses and masonry courses follow the stair landings.
  for (const [x0, x1, Z, C] of [
    [2159, 2194, 1323, 646.35],
    [2121, 2211, 1350, 650.55],
  ]) {
    for (let j = 0; j < 6; j++) {
      const t = j * 0.837;
      box(
        j % 2 ? m.edge : m.shale,
        (x0 + x1) / 2,
        C - t - 0.492,
        Z + 0.089 - j * 0.106,
        x1 - x0,
        0.963,
        1.149,
      );
    }
    for (let j = 0; j < 3; j++)
      box(
        m.frame,
        (x0 + x1) / 2,
        C - 0.58 - j * 1.337,
        Z - 0.411 - j * 0.157,
        x1 - x0,
        0.137,
        0.314,
      );
    for (let xi = x0 + 1.47; xi <= x1 - 1; xi += 1.376 + rng() * 2.161) {
      if (abs(xi - 2176) < 6) continue;
      const X = xi + 0.74 * rng(),
        W = 2.731 + 2.117 * rng(),
        D = 4.516 + 2.113 * rng();
      const H = 14.673 + 9.837 * rng();
      crag(
        g,
        m,
        rng,
        X,
        C - H * 0.711 - 0.911,
        Z - 1.942,
        W,
        H,
        D,
        rng() < 0.59 ? m.weathered : m.rock,
        10,
        7,
        1.433,
      );
    }
  }
  k.pennants(2169.452, 648.671, 1324.527, 2163.334, 1324.527, 0.432);
  k.pennants(2180.126, 648.367, 1324.527, 2191.171, 1324.527, 0.377);
  for (const u of [2163.361, 2169.489, 2180.152, 2191.219])
    pillar(m.frame, u, 647.477, 1324.527, 0.061, 0.057, 2.521, 7);
  a.rail([2159.297, 646.35, 1325], [2159.297, 646.35, 1340]);
  a.rail([2193.641, 646.35, 1325], [2193.641, 646.35, 1340]);
  h.pavilion(2166.443, 646.35, 1332.661, '', 6, 2.48, 0.941);
  k.paifang(2176, 580.55, 1196, '天台正頂', PI);
  h.pavilion(2223.221, 676, 1412.813, '捧日亭', 6, 3.213);
  a.rail([2204, 676, 1405], [2204, 676, 1418]);
  trees.push([2206, 676, 1416, 1.584, PI]);
  const [u, v, w] = marks.king;
  a.rail([u - 14, v, w - 9], [u - 14, v, w + 10], 2.3);
  a.rail([u + 14, v, w - 9], [u + 14, v, w + 10], 2.3);
  a.rail([u - 14, v, w + 10], [u + 14, v, w + 10], 2.3);
  crag(g, m, rng, u + 1.625, v - 0.781, w + 5.44, 5.283, 7.326, 3.561, m.rock, 12, 7);
  at(u + 1.625, v, w + 2.442, PI, () => {
    box(m.edge, 0, 1.675, 0, 4.569, 3.813, 1.054);
    a.sign('十王峰', 0, 2.129, 0.594, 1.099, false, 'stone');
    a.sign('海拔一三四二米', 0, 0.916, 0.594, 0.481, false, 'stone');
  });
  a.bounds(u + 1.625, v, w + 5.441, 4.95, 3.494, 5.919);
  flush('九华山 · 天台正顶与十王峰');
}
function ledges(g, m, a, height, rng, trees) {
  // Gather fractured weathered slabs around the steepest parts of each ridge.
  const { sheet } = g;
  function stack(x, y, z, w, d, top, h) {
    const n = 4 + floor(rng() * 4),
      l = rng() * 0.216 - 0.067;
    for (let j = 0; j < n; j++) {
      const q = (TAU * j) / n,
        c = cos(q),
        s = sin(q);
      const X = x + w * c * (0.731 + 0.279 * rng()),
        Z = z + d * s * (0.67 + 0.371 * rng());
      const H = h * (0.83 + 0.251 * rng()),
        b = y + top * (0.671 + rng() * 0.341);
      const foot = min(height(X, Z) - 2.05, b - H),
        dy = (b - foot) * 1.211;
      crag(
        g,
        m,
        rng,
        X,
        foot + 0.199 * dy,
        Z,
        w * (0.551 + 0.478 * rng()),
        dy,
        d * (0.473 + 0.47 * rng()),
        j % 4 ? m.rock : m.weathered,
        9,
        7,
        d * l,
      );
    }
  }
  for (const lane of [...main.slice(3), ...branch.slice(3), ...climb.slice(3), ...loop]) {
    for (let i = 0; i < lane.length * 0.162; i++) {
      const p = lane.data[floor(rng() * lane.data.length)];
      const s = i % 2 ? -1 : 1,
        w = 1.425 + 3.768 * rng(),
        d = w * (0.582 + 0.832 * rng());
      const [x, , z] = offset(p, s * (w * 2.986 + 3.14 + rng() ** 2 * 73));
      if (areaAt(x, z, 2.155 * max(w, d))) continue;
      const r = far(x, z);
      if (r && r.d < r.width + 2.347 * max(w, d)) continue;
      const y = height(x, z),
        slope = height(x + w, z) - height(x - w, z);
      if (abs(slope) < 1.67 && rng() < 0.73) continue;
      stack(x, y - 0.69, z, w, d, 1.35 + w * (0.461 + rng()), 4.67 + w * 2.11);
    }
    g.flush(lane.name + ' · 花岗岩');
  }
  for (const [x, z, w, d, top, below] of [
    [2129, 1338, 7, 5, 14, 52],
    [2207, 1318, 9, 8, 9, 42],
    [2155, 1298, 6, 6, 11, 46],
    [2210, 1376, 4, 7, 8, 66],
    [2109, 1379, 6, 18, 19, 62],
    [2136, 1394, 9, 6, 9, 58],
    [2153, 1244, 9, 8, 8, 58],
    [622, -263, 5, 4, 11, 55],
    [642, -310, 7, 4, 8, 51],
    [657, -291, 4, 8, 10, 72],
  ]) {
    const y = height(x, z);
    stack(x, y, z, w, d, top, below);
  }
  g.flush('峰顶石壁 · 石隙与峰林');
}
export function tiantai(g, m, a, k, h, rng, height, trees) {
  minyuan(g, m, a, k, h, rng, trees);
  summit(g, m, a, k, h, rng, trees);
  ledges(g, m, a, height, seedRandom(99027), trees);
}
