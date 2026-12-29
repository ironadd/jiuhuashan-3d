// Local metre coordinates from Huacheng Temple in Jiuhua Street.
// +x east, +z south, y above 630 m. Trail bends are reconstructed.
const { hypot, min, max, ceil, floor, abs } = Math;
export const marks = {
  street: [0, -28.09, 25],
  side: [36, -28.09, 26],
  exit: [68, -28.09, 121],
  tong: [139, 12.23, 325],
  south: [262, 91.34, 493],
  hui: [368, 151, 662],
  min: [527, 12.07, 812],
  pine: [704, -27.11, 699],
  huiju: [946, 8.63, 812],
  spring: [1114, 73.19, 1007],
  valley: [1286, 136.44, 1171],
  bridge: [1408, 207.79, 1251],
  temple: [1641, 264.12, 1317],
  shishi: [1752, 371.27, 1441],
  guan: [1894, 431.14, 1272],
  worship: [1992, 506, 1114],
  gate: [2176, 580.55, 1196],
  upper: [2176, 646.35, 1332],
  tian: [2176, 650.55, 1354],
  pagoda: [2217, 676, 1411],
  saddle: [2128, 622.09, 1604],
  king: [1992, 712, 1920],
  hall: [0, -24.21, 0],
  inside: [0, -24.21, -21.81],
  rear: [0, -21.171, -50],
  west: [-52, -28.09, 25],
  lin: [-152, -23.21, 25],
  zen: [-235, -10.98, 12],
  ridge: [-343, 3.217, -9],
  eighty: [-415, 39.45, 107],
  shrine: [-415, 53.22, 162],
  tower: [-420.8, 53.22, 188],
  east: [120, -28.09, 25],
  alley: [164, -38.17, -154],
  qiyuan: [202, -32.77, -332],
  gateEast: [263, -8.14, -395],
  niche: [351, 35.16, -357],
  arch: [451, 85.88, -323],
  theatre: [552, 151.41, -315],
  hundred: [609, 177.91, -292],
  cliff: [531, 151.44, -98],
  belvedere: [468, 104.57, 144],
  trail: [416, 85.663, 322],
};
const lanes = [];
export const main = [],
  branch = [],
  palace = [],
  climb = [];
const dot = (a, b, t) => a + (b - a) * t;
const blend = (a, b, t) => [dot(a[0], b[0], t), dot(a[1], b[1], t)];
const len = (a, b) => hypot(a[0] - b[0], a[1] - b[1]);
const xz = ([x, y, z]) => [x, z];
function curve(nodes) {
  const path = [nodes[0]];
  for (let i = 1; i < nodes.length - 1; i++) {
    const a = nodes[i - 1],
      b = nodes[i],
      c = nodes[i + 1];
    const r = min(45, len(a, b) * 0.36, len(b, c) * 0.36);
    const p = blend(b, a, r / len(b, a)),
      q = blend(b, c, r / len(b, c));
    for (let j = 0, n = ceil(1.6 * r); j <= n; j++) {
      const t = j / n;
      path.push(blend(blend(p, b, t), blend(b, q, t), t));
    }
  }
  path.push(nodes.at(-1));
  const distances = [0];
  for (let i = 1; i < path.length; i++)
    distances.push(distances[i - 1] + len(path[i - 1], path[i]));
  return {
    length: distances.at(-1),
    at(d) {
      let lo = 0,
        hi = path.length - 1;
      while (hi - lo > 1) {
        const i = (lo + hi) >> 1;
        if (distances[i] < d) lo = i;
        else hi = i;
      }
      return blend(path[lo], path[hi], (d - distances[lo]) / (distances[hi] - distances[lo]));
    },
  };
}
export function offset(p, d = 0, h = 0) {
  return [p.x + p.nz * d, p.y + h, p.z - p.nx * d];
}
function stage(
  route,
  name,
  a,
  b,
  nodes,
  steps = 0,
  width = 2.21,
  flatIn = 0,
  flatOut = 0,
  railing = true,
) {
  const start = typeof a === 'string' ? marks[a] : a,
    end = typeof b === 'string' ? marks[b] : b;
  const { length, at } = curve([xz(start), ...nodes, xz(end)]);
  const count = steps || ceil(length / 1.93);
  const climb = length - flatIn - flatOut;
  const data = [];
  function sample(d, y) {
    const [x, z] = at(d),
      [ax, az] = at(max(0, d - 0.31)),
      [bx, bz] = at(min(length, d + 0.31));
    const dl = hypot(bx - ax, bz - az);
    data.push({ x, y, z, nx: (bx - ax) / dl, nz: (bz - az) / dl, d });
  }
  for (let i = 0, n = ceil(flatIn / 2); i < n; i++) sample((i * flatIn) / n, start[1]);
  for (let i = 0; i <= count; i++)
    sample(flatIn + (climb * i) / count, dot(start[1], end[1], i / count));
  for (let i = 1, n = ceil(flatOut / 2); i <= n; i++)
    sample(length - flatOut + (i * flatOut) / n, end[1]);
  const lane = { name, data, width, steps, length, railing };
  lanes.push(lane);
  route.push(lane);
  return lane;
}
export const loop = [];
function chain(route, first, segments) {
  for (const [name, end, steps, entry, exit, bends, width = 1.921, railing = true] of segments) {
    stage(route, name, first, end, bends, steps, width, entry, exit, railing);
    first = end;
  }
}
chain(main, 'street', [
  ['化城广场', 'side', 0, 0, 0, [], 2.464, false],
  ['放生池东岸', 'exit', 0, 0, 0, [[36, 117]], 2.331, false],
  [
    '通慧禅林',
    'tong',
    237,
    12,
    15,
    [
      [100, 163],
      [88, 193],
      [116, 251],
      [108, 276],
      [139, 302],
    ],
  ],
  [
    '石磴',
    'south',
    461,
    22,
    4,
    [
      [170, 357],
      [158, 407],
      [249, 381],
      [216, 442],
      [270, 422],
      [243, 485],
      [277, 463],
    ],
  ],
  [
    '回香阁',
    'hui',
    347,
    3,
    26,
    [
      [287, 515],
      [274, 552],
      [325, 562],
      [314, 583],
      [368, 613],
    ],
  ],
  [
    '下闵园',
    'min',
    796,
    43,
    4,
    [
      [368, 708],
      [434, 711],
      [397, 751],
      [474, 716],
      [427, 787],
      [486, 763],
      [458, 817],
      [520, 779],
    ],
    1.793,
  ],
  [
    '凤凰松',
    'pine',
    228,
    4,
    28,
    [
      [601, 843],
      [596, 749],
      [631, 775],
      [652, 718],
      [678, 699],
    ],
  ],
  [
    '慧居寺',
    'huiju',
    211,
    32,
    26,
    [
      [757, 699],
      [824, 725],
      [863, 784],
      [890, 812],
    ],
  ],
  [
    '闵园水路',
    'spring',
    377,
    27,
    6,
    [
      [989, 812],
      [1039, 894],
      [1094, 917],
      [1061, 980],
      [1122, 939],
      [1101, 989],
    ],
  ],
  [
    '竹径',
    'valley',
    369,
    5,
    6,
    [
      [1142, 1041],
      [1181, 1034],
      [1176, 1119],
      [1204, 1106],
      [1216, 1158],
      [1242, 1138],
    ],
  ],
  [
    '吊桥庵',
    'bridge',
    411,
    5,
    24,
    [
      [1312, 1210],
      [1328, 1168],
      [1366, 1235],
      [1311, 1239],
      [1328, 1269],
      [1377, 1251],
    ],
    1.84,
  ],
  [
    '石泉',
    'temple',
    333,
    28,
    8,
    [
      [1468, 1251],
      [1532, 1272],
      [1541, 1241],
      [1588, 1256],
      [1607, 1314],
    ],
  ],
  [
    '小狮峰',
    'shishi',
    628,
    7,
    6,
    [
      [1689, 1289],
      [1643, 1357],
      [1712, 1329],
      [1673, 1417],
      [1742, 1365],
      [1710, 1447],
    ],
    1.88,
  ],
  [
    '观音峰',
    'guan',
    353,
    4,
    22,
    [
      [1812, 1419],
      [1824, 1359],
      [1854, 1355],
      [1855, 1272],
    ],
  ],
  [
    '古拜经台',
    'worship',
    443,
    26,
    24,
    [
      [1928, 1272],
      [1987, 1247],
      [1946, 1223],
      [2013, 1191],
      [1957, 1168],
      [1959, 1119],
    ],
    2.021,
  ],
  [
    '云梯',
    'gate',
    426,
    31,
    13,
    [
      [2029, 1114],
      [2031, 1172],
      [2088, 1144],
      [2074, 1194],
      [2142, 1161],
      [2176, 1161],
    ],
  ],
  ['天台长阶', 'upper', 376, 10, 10, [], 2.105],
  ['天台寺', 'tian', 24, 9, 4, [], 2.168],
  [
    '天台正顶',
    'pagoda',
    149,
    34,
    9,
    [
      [2214, 1354],
      [2232, 1369],
      [2217, 1393],
    ],
    1.86,
  ],
  [
    '越岭',
    'saddle',
    318,
    11,
    4,
    [
      [2217, 1441],
      [2176, 1480],
      [2194, 1511],
      [2154, 1557],
    ],
    1.735,
  ],
  [
    '十王峰',
    'king',
    529,
    3,
    13,
    [
      [2089, 1654],
      [2137, 1693],
      [2056, 1771],
      [2069, 1804],
      [1992, 1888],
    ],
    1.84,
  ],
]);
chain(palace, 'street', [
  ['山门', 'hall', 23, 7, 8, [], 2.155, false],
  ['天井', 'inside', 0, 0, 0, [], 2.169, false],
  ['化城寺大殿', 'rear', 18, 9, 11, [], 2.104, false],
]);
chain(branch, 'street', [
  ['九华横街', 'west', 0, 0, 0, [], 2.28, false],
  ['旃檀林', 'lin', 29, 37, 28, [], 2.267, false],
  [
    '禅林',
    'zen',
    72,
    33,
    4,
    [
      [-191, 25],
      [-214, 12],
    ],
  ],
  [
    '神光岭',
    'ridge',
    83,
    5,
    3,
    [
      [-301, 21],
      [-314, -13],
    ],
  ],
  [
    '肉身宝殿北道',
    'eighty',
    211,
    3,
    8,
    [
      [-387, 4],
      [-412, 37],
      [-384, 64],
      [-415, 74],
    ],
  ],
  ['八十一级', 'shrine', 81, 4, 17, [], 2.296],
  [
    '木塔',
    'tower',
    0,
    0,
    0,
    [
      [-415, 181.872],
      [-415, 183.027],
      [-420.8, 183.027],
      [-420.8, 184.89],
    ],
    1.171,
    false,
  ],
]);
chain(climb, 'east', [
  [
    '老街',
    'alley',
    61,
    36,
    12,
    [
      [157, 23],
      [172, -41],
      [146, -78],
    ],
    2.24,
    false,
  ],
  [
    '祇园寺',
    'qiyuan',
    32,
    12,
    46,
    [
      [154, -204],
      [177, -242],
      [202, -269],
    ],
    2.323,
  ],
  [
    '山脚',
    'gateEast',
    146,
    31,
    4,
    [
      [202, -358],
      [243, -395],
    ],
  ],
  [
    '青石道',
    'niche',
    255,
    4,
    6,
    [
      [290, -421],
      [328, -409],
      [303, -364],
    ],
  ],
  [
    '无瑕岭',
    'arch',
    296,
    5,
    6,
    [
      [396, -401],
      [436, -383],
      [390, -331],
    ],
  ],
  [
    '山腰',
    'theatre',
    379,
    5,
    5,
    [
      [475, -286],
      [462, -251],
      [518, -264],
      [525, -341],
      [554, -350],
    ],
  ],
  [
    '百岁宫',
    'hundred',
    154,
    3,
    35,
    [
      [557, -293],
      [575, -285],
      [588, -311],
      [609, -307],
    ],
  ],
]);
stage(climb, '九华街', 'side', 'east', [], 0, 2.519, 0, 0, false);
climb.unshift(climb.pop());
chain(loop, 'hundred', [
  [
    '东崖禅寺',
    'cliff',
    154,
    27,
    22,
    [
      [609, -258],
      [546, -178],
      [531, -137],
    ],
  ],
  [
    '飞檐',
    'belvedere',
    271,
    29,
    5,
    [
      [531, -52],
      [465, 8],
      [485, 47],
    ],
  ],
  [
    '山脊道',
    'trail',
    112,
    3,
    4,
    [
      [482, 196],
      [452, 271],
    ],
  ],
  [
    '回香古道',
    'hui',
    384,
    4,
    39,
    [
      [364, 447],
      [397, 529],
      [440, 575],
      [406, 647],
      [391, 662],
    ],
  ],
]);
export const areas = [
  [-55, 18, 123, 37, -28.09, 20],
  [-33, -30.81, 33, 8, -24.21, 18],
  [-35, -82, 35, -39, -21.171, 17],
  [27, 37, 87, 122, -28.09, 23],
  [-57, 37, 27, 122, -28.09, 23],
  [117, 312, 162, 338, 12.23, 21],
  [338, 639, 402, 698, 151, 21],
  [679, 676, 734, 723, -27.11, 26],
  [922, 793, 971, 836, 8.63, 22],
  [1386, 1228, 1434, 1273, 207.79, 17],
  [1874, 1257, 1919, 1296, 431.14, 15],
  [1970, 1090, 2021, 1145, 506, 21],
  [2162, 1185, 2189, 1204, 580.55, 14],
  [2159, 1323, 2194, 1341, 646.35, 18],
  [2121, 1350, 2206, 1391, 650.55, 23],
  [2202, 1403, 2230, 1421, 676, 21],
  [1975, 1908, 2009, 1934, 712, 15],
  [-184, 2, -126, 54, -23.21, 22],
  [-438, 147, -391, 213, 53.22, 19],
  [169, -360, 238, -288, -32.77, 22],
  [589, -313, 652, -266, 177.91, 25],
  [508, -118, 557, -70, 151.44, 24],
];
const range = (x, z, r) => max(0, r[0] - x, x - r[2], r[1] - z, z - r[3]);
export function areaAt(x, z, extra = 0) {
  for (const r of areas) if (range(x, z, r) <= extra) return r;
  return null;
}
// Build two local spatial indexes. Ground vertices outside the path region
// need no expensive closest-point search. The detailed index uses a maximum
// chord length of two metres and includes both end points at every junction.
function index(span, reach, targetLength) {
  const cells = new Map(),
    id = (x, z) => x + 4096 * z;
  for (const lane of lanes) {
    const l = lane.data;
    for (let i = 0, j; i < l.length - 1; i = j) {
      j = i + 1;
      while (j < l.length - 1 && l[j + 1].d - l[i].d < targetLength) j++;
      const a = l[i],
        b = l[j],
        n = ceil((b.d - a.d) / targetLength);
      for (let k = 0; k < n; k++) {
        const x = dot(a.x, b.x, k / n),
          y = dot(a.y, b.y, k / n),
          z = dot(a.z, b.z, k / n);
        const dx = (b.x - a.x) / n,
          dz = (b.z - a.z) / n,
          dy = (b.y - a.y) / n,
          inv = 1 / (dx * dx + dz * dz);
        const link = { x, y, z, dx, dy, dz, inv, width: lane.width };
        for (
          let v = floor((min(z, z + dz) - reach) / span);
          v <= floor((max(z, z + dz) + reach) / span);
          v++
        )
          for (
            let u = floor((min(x, x + dx) - reach) / span);
            u <= floor((max(x, x + dx) + reach) / span);
            u++
          ) {
            const key = id(u, v);
            if (!cells.has(key)) cells.set(key, []);
            cells.get(key).push(link);
          }
      }
    }
  }
  return function find(x, z, average = false) {
    const list = cells.get(id(floor(x / span), floor(z / span)));
    if (!list) return null;
    let best = reach * reach,
      h,
      w,
      sum = 0,
      weights = 0;
    for (let i = 0; i < list.length; i++) {
      const a = list[i],
        rx = x - a.x,
        rz = z - a.z,
        t = min(1, max(0, (rx * a.dx + rz * a.dz) * a.inv));
      const d = (rx - t * a.dx) ** 2 + (rz - t * a.dz) ** 2;
      if (average && d < reach * reach) {
        const k = (1 - d / (reach * reach)) / (d + 320);
        const share = k * k;
        sum += (a.y + a.dy * t) * share;
        weights += share;
      }
      if (d < best) {
        best = d;
        h = a.y + a.dy * t;
        w = a.width;
      }
    }
    return h === undefined
      ? null
      : { y: average ? sum / weights : h, width: w, d: Math.sqrt(best) };
  };
}
export const near = index(12, 14, 1.91);
export const far = index(60, 162, 16);
export function detailed(x, z, r) {
  if (x < -560 - r || x > 2490 + r || z < -590 - r || z > 2100 + r) return false;
  if (areaAt(x, z, r + 9)) return true;
  const p = far(x, z);
  return !!p && p.d < r + 14;
}
export function walkwayHeight(x, z) {
  const p = near(x, z);
  if (p && p.d < p.width + 0.15) return p.y;
  const c = areaAt(x, z);
  return c ? c[4] : null;
}
export function trace(path) {
  const result = [];
  for (const lane of path) {
    for (let i = result.length ? 1 : 0; i < lane.data.length; i++) {
      const p = lane.data[i];
      if (lane.steps && i % 2 && i > 1 && i < lane.data.length - 2) continue;
      result.push(offset(p));
    }
  }
  return result;
}
