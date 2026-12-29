import { PointLight } from 'three';
import { workshop } from './geometry.js';
import { finishes } from './finishes.js';
import { pines } from './pines.js';
import { main, branch, palace, climb, loop, marks, trace, walkwayHeight, offset } from './path.js';
import { architecture } from './architecture.js';
import { buildRoad, vegetation } from './stoneWay.js';
import { templeKit } from './templeKit.js';
import { huiKit } from './huiKit.js';
import { huacheng } from './huacheng.js';
import { dizang } from './dizang.js';
import { tiantai } from './tiantai.js';
import { village } from './town.js';

function routes() {
  const labels = {
    street: '化城广场',
    side: '东巷',
    exit: '放生池东岸',
    tong: '通慧禅林',
    south: '芙蓉峰山道',
    hui: '回香阁',
    min: '闵园竹海',
    pine: '凤凰松',
    huiju: '慧居寺',
    spring: '山泉',
    valley: '竹径',
    bridge: '吊桥庵',
    temple: '石泉',
    shishi: '小狮峰',
    guan: '观音峰上院',
    worship: '古拜经台',
    gate: '云梯牌楼',
    upper: '天台广场',
    tian: '天台寺',
    pagoda: '捧日亭',
    saddle: '峰间鞍部',
    king: '十王峰',
    hall: '化城寺山门',
    inside: '天井',
    rear: '大雄宝殿前',
    west: '九华横街',
    lin: '旃檀林',
    zen: '禅林',
    ridge: '神光岭山道',
    eighty: '八十一级',
    shrine: '肉身宝殿前',
    tower: '殿内宝塔',
    east: '九华街',
    alley: '石板巷',
    qiyuan: '祇园寺',
    gateEast: '山脚',
    niche: '山腰',
    arch: '无瑕岭',
    theatre: '山脊',
    hundred: '百岁宫',
    cliff: '东崖禅寺',
    belvedere: '飞檐',
    trail: '林荫道',
  };
  function trail(name, lanes) {
    const first = Object.keys(marks).find((k) =>
      marks[k].every((n, i) => Math.abs(n - offset(lanes[0].data[0])[i]) < 0.01),
    );
    const stops = [[labels[first], marks[first]]];
    for (const lane of lanes) {
      const end = offset(lane.data.at(-1));
      const code = Object.keys(marks).find((k) =>
        marks[k].every((n, i) => Math.abs(n - end[i]) < 0.01),
      );
      stops.push([labels[code], end]);
    }
    return { name, stops, start: stops[0][0], end: stops.at(-1)[0], walk: trace(lanes) };
  }
  return [
    trail('九华主线 · 化城广场至十王峰', main),
    trail('化城寺 · 山门至大殿', palace),
    trail('神光岭 · 肉身宝殿', branch),
    trail('无瑕岭 · 九华街至百岁宫', [main[0], ...climb]),
    trail('东崖 · 百岁宫至回香阁', loop),
    trail('闵园 · 回香阁至凤凰松', main.slice(5, 7)),
    trail('天台古道 · 凤凰松至天台寺', main.slice(7, 18)),
    trail('云梯 · 古拜经台至十王峰', main.slice(15)),
    trail('越岭 · 九华街经百岁宫至天台寺', [main[0], ...climb, ...loop, ...main.slice(5, 18)]),
  ];
}
function cameras() {
  const views = [];
  const v = (id, name, desc, eye, target, trail = 0) =>
    views.push({ id, name, desc, eye, target, trail });
  v(
    'pool',
    '化城寺与放生池',
    '从放生池南侧望向化城寺，白墙、黛瓦与门前的青石阶组成九华街的中轴。',
    [0.631, -23.811, 56.79],
    [0, -24.611, 4.739],
    1,
  );
  v(
    'street',
    '九华街',
    '九华街位于山间盆地，化城寺前是广场和放生池，向两边可以找到上山的路。',
    [-77, 101, 202],
    [8, -29, -29],
  );
  v(
    'gate',
    '化城寺山门',
    '三块匾额悬在檐下，两侧的马头墙高出瓦面，门廊内有三座圆拱门。',
    [0, -22.671, 29.15],
    [0, -20.551, 4],
    1,
  );
  v(
    'court',
    '化城寺天井',
    '门厅与天王殿之间是天井，两旁的白色厢房围住院落。',
    [3.521, -20.221, -6.132],
    [0, -20.811, -24.631],
    1,
  );
  v(
    'hall',
    '化城寺大殿',
    '登上第二道石阶，越过檐下的木格门看大雄宝殿。',
    [-12.161, -12.132, -42.443],
    [0, -16.118, -62.521],
    1,
  );
  v(
    'chan',
    '旃檀林',
    '寺院前有一道石街相通，从这里向西开始爬升。',
    [-146.77, -14.417, 30.781],
    [-152, -18.26, 11],
    2,
  );
  v(
    'stairs',
    '神光岭',
    '在苍松和老树之间登上最后一段石阶，前方便是供奉地藏菩萨的肉身宝殿。',
    [-415, 42.671, 108],
    [-415, 54.242, 149],
    2,
  );
  v(
    'shrine',
    '肉身宝殿',
    '神光岭上的重檐大殿面向山道，石柱围成回廊，北面可看见东南第一山匾额。',
    [-402, 63.83, 152],
    [-415, 59.733, 187],
    2,
  );
  v(
    'gilt',
    '东南第一山',
    '抬头看月身宝殿竖额、彩绘梁枋和廊下的灯笼。',
    [-415, 55.331, 169.344],
    [-415, 57.551, 179],
    2,
  );
  v(
    'tower',
    '殿中宝塔',
    '白色塔座上有七层八面的木塔，沿回廊可看到每层金色的佛龛。',
    [-420.314, 56.062, 183.756],
    [-415, 57.831, 188.59],
    2,
  );
  v(
    'qiyuan',
    '祇园寺',
    '白墙黄壁夹着石板路，过殿后沿岭向百岁宫攀登。',
    [186, -19.317, -282],
    [202, -28.61, -311],
    3,
  );
  v(
    'hundred',
    '百岁宫',
    '山顶白墙随崖壁高低叠落，前方突出的木门廊有红柱和飞檐。',
    [588, 187.311, -298],
    [622, 180.674, -292],
    3,
  );
  v(
    'wood',
    '百岁宫门廊',
    '红灯笼挂在檐下，灰瓦向两角翘起，白墙上的黑匾从右向左读。',
    [606.194, 180.283, -291.778],
    [618, 181.279, -292],
    3,
  );
  v(
    'cliff',
    '东崖禅寺',
    '山脊上的殿堂可远眺西侧九华街。继续走向南面的芙蓉峰。',
    [501, 167.247, -85],
    [544, 156.23, -98],
    4,
  );
  v(
    'hui',
    '回香阁',
    '山间石阶汇合于回香阁，一侧向东崖，另一侧下行到闵园。',
    [409, 184.157, 622],
    [357, 156.264, 665],
    5,
  );
  v(
    'wanfo',
    '万佛塔',
    '八面檐角沿塔身逐层收拢，塔刹从芙蓉峰的松林中露出。',
    [411.967, 177.691, 735],
    [388, 170.111, 685],
    5,
  );
  v(
    'pine',
    '凤凰松',
    '闵园古松分出三股主枝，低处枝条向外舒展，树下有一块圆石。',
    [693.52, -22.821, 705.24],
    [704, -23.414, 688],
    6,
  );
  v(
    'huiju',
    '慧居寺',
    '越过谷底的竹林，白墙和门楼之间是通往天台的石阶。',
    [933.921, 14.93, 817.077],
    [946, 11.274, 802],
    6,
  );
  v(
    'bridge',
    '吊桥庵',
    '沿着石道穿过竹影，吊桥庵前可以稍作停歇。',
    [1423.919, 217.577, 1257.381],
    [1408, 210.37, 1237],
    6,
  );
  v(
    'guan',
    '观音峰上院',
    '山腰上的观音峰上院向北开门，阶前是陡坡和山松。',
    [1872, 445.291, 1249],
    [1899, 436.177, 1286],
    6,
  );
  v(
    'worship',
    '古拜经台',
    '殿后的山脊连着天台峰，登顶前还有一段长阶。',
    [1981.317, 515.317, 1123.211],
    [1999, 510.281, 1099],
    7,
  );
  v(
    'wisdom',
    '云梯牌楼',
    '穿过牌楼仰望石阶，天台寺就在山脊上方。',
    [2176, 582.227, 1188],
    [2176, 586.121, 1197],
    7,
  );
  v(
    'skyroad',
    '天台长阶',
    '从天台寺一侧俯视沿山脊铺开的陡阶，石道两边是裸露的花岗岩。',
    [2182, 659.219, 1321],
    [2176, 616.237, 1265],
    7,
  );
  v(
    'tiantai',
    '天台寺',
    '从长阶上方望向山顶，天台寺紧靠岩壁，东侧的白墙沿着山势向下延伸。',
    [2189, 682, 1276],
    [2173, 649.321, 1358],
    7,
  );
  v(
    'monastery',
    '天台寺殿前',
    '越过石砌月台，木匾悬在深檐下，远处的群峰环绕着山顶。',
    [2186.457, 654.662, 1352.14],
    [2176, 654.111, 1363],
    7,
  );
  v(
    'dawn',
    '捧日亭',
    '从天台正顶的石亭回望天台寺，沿南面山脊可达十王峰。',
    [2244, 690.731, 1429],
    [2213, 677.211, 1410],
    7,
  );
  v(
    'king',
    '十王峰',
    '十王峰在天台峰南面。越过峰顶石碑，四周是九华山的花岗岩峰林。',
    [1974, 724, 1898],
    [1992, 714.177, 1922],
    7,
  );
  return views;
}
export function buildLandmarks({ scene, height, random, season }) {
  const g = workshop(scene),
    m = finishes(),
    trails = routes();
  const site = {
    trails,
    walk: trails[0].walk,
    views: cameras(),
    obstacles: [],
    airObstacles: [],
    walkwayHeight,
  };
  const a = architecture(g, m, site, random),
    k = templeKit(g, m, a),
    h = huiKit(g, m, a, k, random);
  site.steps = buildRoad(g, m, random);
  const trees = vegetation(g, m, random, height);
  huacheng(g, m, a, k, h, random);
  dizang(g, m, a, k, h, random);
  tiantai(g, m, a, k, h, random, height, trees);
  village(g, m, a, h, height);
  g.flush('九华山');
  // Two pendants light the gilt niches inside the dark shrine. The GLB
  // carries both their physical housings and KHR_lights_punctual sources.
  for (const x of [-420.33, -409.67]) {
    const source = new PointLight(0xffc473, 21.67, 12.35, 2);
    source.position.set(x, 58.018, 183.811);
    source.name = '宝殿长明灯 ' + x;
    scene.add(source);
  }
  const update = pines(scene, g, m, random, season, trees);
  m.light.emissive.setHex(0xe88620);
  site.update = (seconds, camera, mode) => {
    update();
    m.light.emissiveIntensity = mode === 'night' ? 3.27 + 0.126 * Math.sin(seconds * 4.11) : 0.359;
    m.glass.emissive.setHex(mode === 'night' ? 0xc45517 : 0);
    m.glass.emissiveIntensity = 0.58;
  };
  return site;
}
