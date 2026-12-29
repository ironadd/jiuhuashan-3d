import * as T from 'three';
import { seedRandom } from './height.js';
import { TAU } from './geometry.js';

// A single small spray of needles, drawn from the woody stem towards the tips.
// Each spray is used in several intersecting planes at an actual twig endpoint.
export function sprayMap() {
  if (typeof document === 'undefined') return null;
  const image = document.createElement('canvas');
  image.width = 384;
  image.height = 256;
  const ctx = image.getContext('2d'),
    random = seedRandom(19817);
  function line(x, y, X, Y, tint, width) {
    ctx.strokeStyle = tint;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(X, Y);
    ctx.stroke();
  }
  const colours = ['#5c7846', '#809746', '#94ac4c', '#426a3a', '#344d2b', '#bfd476'];
  for (let i = 0; i < 14; i++) {
    const u = (i + 0.2 * random()) / 13;
    const a = (u - 0.5) * 2.5;
    const x = 192 + Math.sin(a) * (119 + 39 * random()),
      y = 226 - Math.cos(a) * (144 + 40 * random());
    line(192, 248, x, y, '#665b39', 3);
    for (let j = 0; j < 11; j++) {
      const t = 0.24 + j * 0.075,
        side = j % 2 ? 1 : -1;
      const b = a + 0.64 * side * random();
      const xx = 192 + t * (x - 192) + Math.sin(b) * 19,
        yy = 245 + t * (y - 245) - Math.cos(b) * 19;
      line(192 + t * (x - 192), 245 + t * (y - 245), xx, yy, '#364723', 1.6);
      for (let k = 0; k < 17; k++) {
        const len = 11 + random() * 23,
          angle = b + (random() - 0.5) * 3.6;
        const colour = colours[random() < 0.09 ? 5 : Math.floor(random() * 5)];
        line(
          xx,
          yy,
          xx + Math.sin(angle) * len,
          yy - Math.cos(angle) * len,
          colour,
          1.12 + random() * 0.94,
        );
      }
    }
  }
  const map = new T.CanvasTexture(image);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

function needles(random, scene, season) {
  const positions = [],
    normals = [],
    uv = [],
    colors = [],
    indices = [];
  const map = sprayMap();
  const sharp = new T.MeshStandardMaterial({
    name: '山松 · 松针',
    map,
    side: T.DoubleSide,
    vertexColors: true,
    alphaTest: 0.38,
    roughness: 0.95,
    emissive: 0x101b08,
  });
  function spray(origin, width, length, bearing, slope, tone) {
    const c = Math.cos(bearing),
      s = Math.sin(bearing);
    const start = positions.length / 3;
    const a = Math.sin(slope),
      b = Math.cos(slope);
    for (const [du, dv] of [
      [-1, 0],
      [1, 0],
      [1, 1],
      [-1, 1],
    ]) {
      const side = du * width * 0.5;
      positions.push(
        origin.x + c * side + dv * b * s * length,
        origin.y + dv * a * length,
        origin.z - s * side + dv * b * c * length,
      );
      normals.push(-a * s, b, -a * c);
      uv.push(0.5 + 0.5 * du, dv);
      const lum = Math.min(1 / 0.92, (dv ? 1.02 : 0.67) * tone);
      colors.push(0.86 * lum, 0.92 * lum, 0.78 * lum);
    }
    indices.push(start, start + 2, start + 1, start, start + 3, start + 2);
  }
  function pad(p, r, quality) {
    const count = quality ? 16 : 7;
    for (let i = 0; i < count; i++) {
      const theta = TAU * (i / count + random() * 0.2);
      const d = random() * 0.71 * r;
      const foot = p
        .clone()
        .add(new T.Vector3(Math.sin(theta) * d, (random() - 0.67) * 0.28 * r, Math.cos(theta) * d));
      const tone = 0.77 + random() * 0.44;
      const size = (0.47 + random() * 0.44) * r;
      spray(foot, size, size * 0.71, theta, 0.03 + random() * 0.68, tone);
      spray(foot, size * 0.77, size * 0.51, theta + 0.78, 1.12 + random() * 0.56, tone);
      if (quality) spray(foot, size * 0.62, size * 0.53, theta - 0.4, 0.47 + random() * 0.53, tone);
    }
  }
  function flush() {
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
    geo.setAttribute('normal', new T.Float32BufferAttribute(normals, 3));
    geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
    geo.setIndex(indices);
    const obj = new T.Mesh(geo, sharp);
    obj.name = '山松 · 针叶簇';
    obj.userData.landmark = true;
    obj.castShadow = obj.receiveShadow = true;
    scene.add(obj);
    return () => {
      sharp.color.setScalar(season?.value > 0.5 ? 1.48 : 1);
    };
  }
  return { pad, flush };
}

export function pines(scene, g, m, random, season, positions) {
  const { tube, flush, oval } = g;
  const canopy = needles(random, scene, season);
  function bough(path, radius, size, quality = true) {
    const pts = path.map((p) => new T.Vector3(...p));
    const curve = new T.CatmullRomCurve3(pts);
    const weights = pts.map((_, i) => radius * (1 - (0.93 * i) / (pts.length - 1)));
    tube(m.pineLight, path, weights, quality ? 8 : 5, quality ? 3 : 1);
    const count = quality ? Math.ceil(curve.getLength() * 1.85 + 3) : 3;
    for (let i = 0; i < count; i++) {
      const t = 0.29 + (0.706 * (i + 0.43)) / count;
      const root = curve.getPointAt(t),
        tangent = curve.getTangentAt(t);
      const d = size * (1.17 - 0.35 * t) * (0.73 + random() * 0.52);
      const u = new T.Vector3(-tangent.z, 0.12, tangent.x)
        .normalize()
        .multiplyScalar((i % 2 ? 1 : -1) * d);
      const tip = root.clone().addScaledVector(u, 0.43 + random() * 0.63);
      tip.addScaledVector(tangent, d * 0.48);
      tip.y += d * (0.22 + random() * 0.45);
      const elbow = root.clone().lerp(tip, 0.56);
      elbow.y -= d * 0.16;
      tube(
        m.sap,
        [root.toArray(), elbow.toArray(), tip.toArray()],
        [d * 0.051, d * 0.027, 0.009],
        5,
      );
      const fork = elbow
        .clone()
        .addScaledVector(tangent, -0.18 * d)
        .addScaledVector(u, 0.54);
      fork.y += d * 0.33;
      tube(m.sap, [elbow.toArray(), fork.toArray()], [d * 0.023, 0.006], 4);
      canopy.pad(tip, d * 0.87, quality);
      canopy.pad(fork, d * 0.64, false);
    }
    canopy.pad(pts.at(-1), size, quality);
  }
  function cliffPine(x, h, z, scale, bearing) {
    const shift = (u, v, w) => [
      x + scale * (u * Math.cos(bearing) + w * Math.sin(bearing)),
      h + v * scale,
      z + scale * (w * Math.cos(bearing) - u * Math.sin(bearing)),
    ];
    const trunk = [
      [0, -0.63, 0],
      [0.26, 0.84, 0.18],
      [0.87, 1.86, 0.29],
      [0.79, 2.86, 0.36],
      [1.31, 3.7, 0.24],
    ];
    tube(
      m.pine,
      trunk.map((p) => shift(...p)),
      [0.25, 0.207, 0.149, 0.109, 0.066].map((v) => v * scale),
      7,
      2,
    );
    for (let i = 0; i < 6; i++) {
      const a = i * 2.395,
        dx = (2.25 - i * 0.16) * Math.cos(a),
        dz = (2.12 - i * 0.15) * Math.sin(a);
      const y = 1.78 + i * 0.36,
        k = i * 0.105;
      bough(
        [
          shift(0.8 + k, y, 0.27),
          shift(0.83 + k + dx * 0.54, y + 0.24, 0.26 + dz * 0.58),
          shift(0.83 + k + dx, y + 0.41, 0.24 + dz),
        ],
        0.091 * scale,
        0.78 * scale,
        false,
      );
    }
    canopy.pad(new T.Vector3(...shift(1.23, 4, 0.33)), 1.02 * scale, false);
  }

  // The Phoenix Pine at Minyuan. Its three main limbs form a raised crown,
  // a long lower tail and a middle branch in front of the old trunk.
  function phoenix() {
    const point = (x, y, z) => [704 + x, -26.717 + y, 689 + z];
    const points = (a) => a.map(([x, y, z]) => point(x, y, z));
    const limbs = [
      [
        [0, -0.65, 0],
        [-0.34, 0.57, -0.29],
        [0.23, 1.687, -0.11],
        [0.19, 2.24, -0.47],
        [-0.691, 3.11, -0.511],
        [-1.226, 3.612, -0.477],
        [-1.517, 4.872, -0.17],
        [-2.447, 5.247, -0.079],
        [-3.617, 5.663, -0.183],
        [-4.757, 6.267, -0.19],
      ],
      [
        [0, 1.595, 0],
        [0.916, 1.991, 0.602],
        [1.296, 2.712, 0.869],
        [2.37, 2.476, 0.738],
        [3.781, 2.966, 0.217],
        [4.33, 3.634, 0.517],
        [5.731, 3.652, 0.632],
        [6.477, 4.52, 1.146],
      ],
      [
        [-0.023, 1.962, -0.134],
        [0.498, 2.88, -0.871],
        [0.421, 3.94, -1.026],
        [1.37, 4.18, -1.811],
        [2.681, 5.111, -2.53],
        [3.81, 5.331, -2.316],
        [4.833, 6.207, -2.093],
      ],
    ];
    const seed = seedRandom(4999);
    for (let i = 0; i < 8; i++) {
      const b = i * 0.782;
      tube(
        m.pine,
        points([
          [0, 0.985, 0],
          [Math.sin(b), 0.09, Math.cos(b)],
          [Math.sin(b + 0.32) * 2.3, -0.166, Math.cos(b + 0.32) * 2.3],
        ]),
        [0.341, 0.227, 0.113],
        7,
        2,
      );
    }
    for (const [i, p] of limbs.entries()) {
      tube(
        m.pine,
        points(p),
        p.map((u, j) => (i ? 0.38 : 0.616) * (1 - (0.857 * j) / (p.length - 1))),
        12,
        4,
      );
      for (let j = 2; j < p.length; j++) {
        const [x, y, z] = p[j],
          s = i === 0 ? -1 : 1;
        const k = 2.291 * j + i * 2.14,
          rx = s * Math.cos(k),
          rz = Math.sin(k);
        bough(
          points([
            p[j],
            [x + 0.539 * rx, y + 0.694, z + 0.917 * rz],
            [x + 1.369 * rx + 0.662 * s, y + 1.159, z + 1.871 * rz],
          ]),
          0.126,
          1.233 + seed() * 0.479,
          true,
        );
      }
    }
    oval(m.rock, ...point(4.871, 0.56, 1.83), 0.872, 0.732, 0.721, 0.39, 11, 7);
    flush('闵园 · 凤凰松与凤凰蛋');
  }
  phoenix();
  for (const [x, h, z, scale, bearing] of positions) cliffPine(x, h, z, scale, bearing);
  flush('山松');
  return canopy.flush();
}
