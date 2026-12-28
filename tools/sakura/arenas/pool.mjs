// The deep pool: a gorge at night, its waterfall under the moon, a shrine whose gate stands in the water, a mill, lights set adrift. Fuchi's arena.
import { ramp, rnd, lerp, lerp3, add, sub, mul, clamp, unit, hex } from "./facets.mjs";
import { at, then, box, beam, tube, curve, lathe, chunk, land, noise2, lantern, toro, quad, crag, cells } from "./shapes.mjs";
import * as V from "./plants.mjs";
import * as B from "./riverside.mjs";
import { Wet } from "./water.mjs";
import * as K from "./sky.mjs";
import { strip } from "./ground.mjs";

const M = {
  rock: { c: ramp("#15153c", "#282b5c", "#454f82", "#7484ae", "#b9c9dc"), jit: 0.16 },
  rock2: { c: ramp("#101a3a", "#1d3358", "#34567a", "#5f8aa2", "#a9d0d4"), jit: 0.16 },
  stone: { c: ramp("#1b1a42", "#34355f", "#5a5d86", "#9094ae", "#cfd2da"), jit: 0.14 },
  stone2: { c: ramp("#15203c", "#28405c", "#4a6a7e", "#7f9fa6", "#bcd2cc"), jit: 0.14 },
  sunk: { c: ramp("#0d1b3e", "#14305a", "#1f4c76", "#347392", "#5fa3b0"), jit: 0.18 },
  moss: { c: ramp("#0f2b38", "#19494a", "#33745a", "#72a866", "#c2dc82"), jit: 0.2 },
  leaf: { c: ramp("#0b2533", "#124644", "#247355", "#55a062", "#aed67c"), jit: 0.22, lamp: 0.5 },
  leaf2: { c: ramp("#0c1e3a", "#143f58", "#20686e", "#43978e", "#8fd0b6"), jit: 0.2, lamp: 0.5 },
  leafDark: { c: ramp("#08182e", "#0e2c3e", "#174848", "#286a5a"), jit: 0.2, lamp: 0.3 },
  willow: { c: ramp("#0e2f3e", "#1a5a55", "#3f8f68", "#8cc27c", "#dcefa6"), jit: 0.2, lamp: 0.5 },
  willow2: { c: ramp("#12384a", "#25706e", "#57a98a", "#aedaa2"), jit: 0.2, lamp: 0.5 },
  pine: { c: ramp("#0a2036", "#123e4e", "#1f6462", "#3f9078", "#86c79a"), jit: 0.2, lamp: 0.4 },
  maple: { c: ramp("#421238", "#872644", "#cc4a50", "#f58a62", "#ffcf92"), jit: 0.24 },
  bark: { c: ramp("#150f2a", "#2b2040", "#4a3a56", "#766074", "#ab9298"), jit: 0.2 },
  vine: { c: ramp("#0d2832", "#1c4c44", "#35724e", "#649c56") },
  cat: { c: ramp("#2a1428", "#5a3038", "#925846", "#c98f62") },
  wood: { c: ramp("#1a1230", "#352440", "#583c50", "#866264", "#bd9484"), jit: 0.2 },
  wood2: { c: ramp("#130f28", "#271c38", "#412d44", "#66495a", "#917070"), jit: 0.2 },
  plank: { c: ramp("#261b3a", "#4a3550", "#785a64", "#aa8a80", "#dcc3a6"), jit: 0.2 },
  bamboo: { c: ramp("#12302f", "#3b6a4a", "#8bab64", "#dbe2a2"), jit: 0.12 },
  thatch: { c: ramp("#1c1836", "#383052", "#5d5068", "#8f8084", "#cbbda8"), jit: 0.26 },
  thatch2: { c: ramp("#17132e", "#2d2644", "#4a3f58", "#74676e"), jit: 0.26 },
  plaster2: { c: ramp("#2c2a50", "#565678", "#8b8a9c", "#c8c0b8", "#f2e8d2"), jit: 0.14 },
  red: { c: ramp("#451034", "#861f40", "#c93648", "#f06a58", "#ffa880"), jit: 0.16 },
  red2: { c: ramp("#3b0f30", "#731d3c", "#ad3244", "#dc5f54", "#f79a7a"), jit: 0.16 },
  black: { c: ramp("#0c0a22", "#191634", "#2b264a", "#494264") },
  gold: { c: ramp("#6e3a30", "#b8703a", "#eeb052", "#ffe39a"), jit: 0.2 },
  rope: { c: ramp("#332644", "#69505c", "#a5846e", "#d8b98c", "#f4e0b2"), jit: 0.26 },
  paper0: { c: ramp("#7c84b4", "#b4bcdc", "#e4e8f4", "#ffffff"), jit: 0.08 },
  cloth: { c: ramp("#171a4c", "#28357c", "#4560ac", "#7b98d2", "#c0d6f0"), jit: 0.14 },
  pane: { c: ramp("#e8863c", "#ffb14a", "#ffd27a", "#ffe7ac"), glow: 0.6 },
  paper: { c: ramp("#f08a3c", "#ffb14a", "#ffcf74", "#ffe9ae"), glow: 0.62 },
  paper2: { c: ramp("#d9682c", "#f08a3c", "#ffb14a", "#ffcf74"), glow: 0.5 },
  rose: { c: ramp("#f0607a", "#ff8f96", "#ffc4b4", "#fff0dc"), glow: 0.62 },
  fire: { c: ramp("#ffb14a", "#ffd680", "#fff0c4"), glow: 0.7 },
  petal: { c: ramp("#9a3a7e", "#dc6c9c", "#f9aebc", "#ffe0da", "#fff8f0"), jit: 0.2 },
  iris: { c: ramp("#2e1c78", "#5236b0", "#7d62dc", "#b29df4", "#e6dcff"), jit: 0.18 },
  iris2: { c: ramp("#5a5a9c", "#9aa0d4", "#d2d6f2", "#ffffff"), jit: 0.14 },
  // water: the falls carry their own light, or the night would put them out
  fall: { c: ramp("#8fd6e6", "#bdeef2", "#e6fdf8", "#ffffff"), glow: 0.5 },
  fall2: { c: ramp("#4f9fc4", "#79c4da", "#a8e2ea", "#d2f6f2"), glow: 0.5 },
  fall3: { c: ramp("#2c6a9a", "#4488b2", "#66a9c8", "#90cbdc"), glow: 0.5 },
  foam: { c: ramp("#8cc8dc", "#c0eaf0", "#f0fffb"), glow: 0.55 },
  skin: { c: ramp("#0e2850", "#153a66", "#1d4d7a"), glow: 0.5, sliver: true },
  skin2: { c: ramp("#1f5a86", "#2f7ba0", "#4a9cb8"), glow: 0.5, sliver: true },
  glint: { c: ramp("#74c4d4", "#a9e8e6", "#e2fff2"), glow: 0.5, sliver: true },
  warm: { c: ramp("#d9742f", "#ffab4e", "#ffdc94"), glow: 0.5, sliver: true }
};
const N = noise2(61),
  EYE = 1.3,
  LIGHT = { sun: [0.56, 0.62, -0.5], rimFrom: [-0.45, 0.4, 0.75] };

// ── a leap of the river: a curtain in long facets, its lip, its foam ──
const leap = (S, { x, z, w, y0, y1, n = 16, bulge = 3, r, tone = 0 }) => {
  const rows = 6,
    P = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n,
      dx = (r() - 0.5) * (w / n) * 0.7,
      arc = Math.sin(Math.PI * u);
    P.push(
      Array.from({ length: rows + 1 }, (_, j) => {
        const k = clamp((j + (j && j < rows ? (r() - 0.5) * 0.7 : 0)) / rows);
        return [
          x + (u - 0.5) * w * (0.86 + 0.2 * k) + dx,
          lerp(y1, y0, k),
          z - bulge * (Math.sqrt(k) * 0.9 + 0.35 * arc) + (r() - 0.5) * 0.8
        ];
      })
    );
  }
  for (let i = 0; i < n; i++) {
    const k = N(i * 0.55 + x, y0 * 0.1) + tone,
      m = k > 0.56 ? M.fall : k > 0.42 ? M.fall2 : M.fall3;
    for (let j = 0; j < rows; j++) quad(S, P[i][j], P[i + 1][j], P[i + 1][j + 1], P[i][j + 1], r() < 0.75 ? m : M.fall2);
  }
  // threads in front, that catch the moon
  for (let i = 0; i < n * 1.6; i++) {
    const u = r(),
      X = x + (u - 0.5) * w * 1.02,
      a = r() * 0.6,
      b = a + 0.2 + r() * 0.4,
      Y = k => lerp(y1, y0, Math.min(1, k)),
      Z = k => z - bulge * (Math.sqrt(Math.min(1, k)) * 0.9 + 0.35 * Math.sin(Math.PI * u)) - 0.7,
      e = (w / n) * (0.1 + r() * 0.2);
    S.tri([X, Y(a), Z(a)], [X + e, Y(lerp(a, b, 0.4)), Z(lerp(a, b, 0.4))], [X, Y(b), Z(b)], M.fall);
    S.tri([X, Y(a), Z(a)], [X - e, Y(lerp(a, b, 0.4)), Z(lerp(a, b, 0.4))], [X, Y(b), Z(b)], M.fall);
  }
  for (let i = 0; i < n * 1.5; i++) {
    const q = (w / n) * (0.5 + r() * 0.9);
    chunk(
      S,
      at(x + (r() - 0.5) * w * 1.15, y0 - q * 0.4, z - bulge * 1.1 - r() * bulge * 0.7, { ry: r() * 360 }),
      [q * 1.3, q * 0.8, q],
      r() < 0.7 ? M.foam : M.fall2,
      { cuts: 7, r }
    );
  }
};
// where a tree can hold on, the nearest to the place asked for
const root = (L, x, y, z) => {
  const d = g => Math.hypot(g[0] - x, (g[1] - y) * 0.8, (g[2] - z) * 0.4);
  return add(
    L.reduce((a, b) => (d(b) < d(a) ? b : a)),
    [0, -0.5, 0]
  );
};
const sky = S => {
  const { w, h } = S,
    r = rnd(16);
  K.night(S, ["#0a0b30", "#0f1240", "#152052", "#1c3266", "#26487a", "#33618c", "#477e9c", "#639cac"], { r, low: h * 0.76 });
  K.stars(S, 260, { r, low: h * 0.42 });
  K.moon(S, 1296, 330, 92, {
    r,
    t: ["#ffffff", "#f2fbf2", "#dcefe6", "#bcd9dc", "#9fc2d2"],
    halo: "#bfeee6",
    glow: 0.08,
    spots: [
      [0.2, -0.3, 0.2, 8],
      [-0.36, 0.2, 0.15, 7],
      [0.34, 0.3, 0.13, 7],
      [-0.1, -0.56, 0.1, 6],
      [0.04, 0.52, 0.18, 8]
    ]
  });
  K.bands(S, 34, { r, y: [210, 470], cs: ["#6f93b4", "#8ab4c2", "#4f6fa0"], al: 0.24 });
};
const far = S => {
  const r = rnd(43);
  // ranges behind the gorge, one paler than the other
  for (const [z, ht, sd] of [
    [900, 250, 3],
    [640, 150, 5]
  ]) {
    const n = noise2(sd);
    land(S, {
      x: [-z * 0.75, z * 0.75],
      z: [z, z * 1.3],
      nx: 70,
      nz: 8,
      h: (x, zz) => ht * (0.35 + 0.65 * n(x * 0.008, sd)) * Math.sin(Math.PI * clamp((zz - z) / (z * 0.3) + 0.12)) - 4,
      m: s => (s > 0.75 ? M.moss : M.rock2)
    });
  }
  // the gorge: walls that step in, one behind the other
  const wall = (path, top, out, o) =>
    crag(S, path, { top, out, m: M.rock, m2: M.rock2, mTop: M.moss, deep: 4.4, back: 0.2, n: 46, rows: 18, ledges: 5, r, N, y0: -3, ...o });
  const L = [
    ...wall(
      [
        [-30, 232],
        [-14, 210],
        [13, 210],
        [28, 232]
      ],
      k => 70 - 6 * Math.sin(k * Math.PI) + 7 * N(k * 7, 3),
      1,
      { deep: 2, back: 0.05, n: 38 }
    ),
    ...wall(
      [
        [-150, 150],
        [-78, 176],
        [-42, 196],
        [-19, 210]
      ],
      k => 122 - 40 * k + 20 * N(k * 6, 1),
      1,
      { n: 60 }
    ),
    ...wall(
      [
        [150, 160],
        [84, 186],
        [42, 198],
        [20, 210]
      ],
      k => 84 - 34 * k + 17 * N(k * 6, 9),
      -1,
      { n: 60 }
    ),
    ...wall(
      [
        [-110, 92],
        [-62, 112],
        [-42, 132],
        [-33, 160]
      ],
      k => 76 - 34 * k + 14 * N(k * 6, 4),
      1,
      { n: 50 }
    ),
    ...wall(
      [
        [110, 92],
        [62, 114],
        [45, 134],
        [35, 160]
      ],
      k => 58 - 26 * k + 13 * N(k * 6, 14),
      -1,
      { n: 50 }
    )
  ];
  for (const g of L) {
    if (r() < 0.5) continue;
    const s = 1.5 + r() * 2.6;
    if (Math.abs(g[0] + 1) < 12 && g[2] > 195) continue;
    V.clump(S, add(g, [0, s * 0.3, -0.6]), s, M, {
      r,
      n: 4,
      stray: 9,
      top: r() < 0.06 ? M.maple : r() < 0.5 ? M.pine : M.leaf,
      leaves: [M.pine, M.leaf, M.leaf2]
    });
  }
  for (const [x, y, z, h, l] of [
    [-27, 63, 200, 17, 0.9],
    [-44, 78, 190, 20, 0.7],
    [24, 58, 200, 15, -1],
    [37, 47, 192, 15, -0.7],
    [-37, 42, 146, 13, 1],
    [40, 36, 146, 12, -1],
    [-15, 68, 214, 12, 0.5]
  ])
    V.pine(S, root(L, x, y, z), h, l, M, { r, dense: 20 });
  // the river: three leaps and what they lose on the way
  for (const q of [
    { x: 1.5, z: 203.5, w: 11, y0: 49, y1: 68, n: 12, bulge: 2.4, tone: 0.06 },
    { x: -1, z: 201.5, w: 15.5, y0: 27, y1: 49, n: 15, bulge: 3, tone: 0.03 },
    { x: -2.5, z: 198.5, w: 23, y0: 0, y1: 27.4, n: 21, bulge: 4, tone: -0.02 }
  ])
    leap(S, { ...q, r });
  for (const [x, z, w, y0, y1] of [
    [-15, 203, 1.8, 26, 44],
    [11.4, 202, 1.5, 0, 25],
    [14.6, 202, 1, 0, 19],
    [-36, 128, 1.4, 0, 33],
    [47, 128, 1.6, 0, 30]
  ])
    leap(S, { x, z, w, y0, y1, n: 4, bulge: 2, r });
  // rocks between two leaps, trees that lean over them
  for (const [y, z, e, n, u] of [
    [48.4, 203, 8.4, 14, 1.7],
    [26.6, 200, 11.6, 20, 2],
    [0, 189, 15, 24, 2.7]
  ])
    for (let i = 0; i < n; i++) {
      const s = i % 2 ? 1 : -1,
        q = u * (0.6 + r() * 1.1);
      chunk(
        S,
        at(-1.2 + s * (e * 0.66 + r() * r() * e * 0.8), y - q * 0.6, z - r() * 2.5, { ry: r() * 360 }),
        [q * 1.5, q * 1.2, q * 1.3],
        r() < 0.5 ? M.rock : M.rock2,
        { cuts: 10, r, top: M.moss }
      );
    }
  for (let i = 0; i < 26; i++) {
    const s = i % 2 ? 1 : -1,
      y = [49, 27, 1][i % 3];
    V.foliage(S, [-1.5 + s * (9 + r() * 9 + (3 - (i % 3)) * -1.5), y + r() * 2, 199 - r() * 6], 1.2 + r() * 1.4, M, 22, () =>
      r() < 0.22 ? M.maple : M.leaf
    );
  }
  // the lip of the first leap, held between two heads of rock; the springs come out from under a bush
  for (const [x, y, z, q] of [
    [-6.6, 66, 203, 6],
    [-9.6, 68, 205, 7],
    [9.4, 66, 203, 6],
    [13, 67, 205, 8]
  ]) {
    chunk(S, at(x, y - q * 0.4, z, { ry: r() * 360 }), [q * 1.2, q * 0.9, q], M.rock, { cuts: 12, r, top: M.moss });
    V.clump(S, [x, y + q * 0.4, z - 1], 2.6 + r() * 1.4, M, { r, top: M.pine });
  }
  for (const [x, y, z] of [
    [-15, 44.6, 201],
    [11.4, 25.6, 200],
    [14.6, 19.6, 200],
    [-36, 33.6, 126],
    [47, 30.6, 126]
  ])
    V.clump(S, [x, y, z], 1.7 + r() * 0.7, M, { r });
  // spray at the foot of each leap
  for (const [x, y, z, R] of [
    [1, 51, 204, 9],
    [-1, 30, 197, 13],
    [-8, 4, 188, 17],
    [4, 4, 188, 19],
    [-2, 9, 187, 24]
  ])
    S.light([x, y, z], { R: 1, k: 0, hr: R, halo: 0.75, c: hex("#c4f0f0") });
};
// the river as the far plane has it: what stands over it, upside down, broken in slivers
const farWater = S => {
  const r = rnd(5),
    { w } = S,
    H = 803;
  S.flat(
    [
      [0, H],
      [w, H],
      [w, S.h],
      [0, S.h]
    ],
    "#17406a"
  );
  for (let i = 0; i < 900; i++) {
    const k = Math.pow(r(), 1.3),
      y = H + 2 + k * 210,
      L = (24 + r() * 90) * (0.6 + k * 1.6),
      t = 1.6 + k * 8 * (0.5 + r()),
      x = r() * w,
      d = Math.abs(x + (r() - 0.5) * 90 - 1006),
      e = Math.abs(x + (r() - 0.5) * 60 - 1296),
      c =
        d < 62
          ? ["#bfeef0", "#e4fff8", "#8fd2e0"]
          : d < 110
            ? ["#5fa8c4", "#8fd2e0", "#3a7ca6"]
            : e < 46
              ? ["#d9f6ea", "#a4d8dc", "#5a9dba"]
              : x > 640 && x < 1420
                ? ["#2c6890", "#1f5580", "#3d83a4", "#184872"]
                : ["#123258", "#184470", "#235a84", "#0f2a4e"];
    S.flat(
      [
        [x - L, y],
        [x - L * 0.3, y - t],
        [x + L * 0.4, y - t * 0.8],
        [x + L, y],
        [x + L * 0.3, y + t],
        [x - L * 0.4, y + t * 0.8]
      ],
      c[(r() * c.length) | 0],
      0.75
    );
  }
};

export default () => {
  const w = 2048,
    h = 1096,
    S = new Wet({
      w,
      h,
      seed: 24,
      cam: { eye: [0, EYE, 0], at: [0, EYE, 10], fov: 40, sy: 252 },
      ...LIGHT,
      rim: 0.36,
      amb: 0.12,
      sky: 0.22,
      kd: 0.72,
      fog: { c: hex("#3b7796"), from: 24, to: 330, max: 0.62, pow: 0.75, low: 8, lowk: 0.42 }
    });
  S.on("back", () => {
    sky(S);
    farWater(S);
    far(S);
    // sheets of mist that lie on the river
    const r = rnd(71);
    K.bands(S, 46, {
      r,
      y: [742, 812],
      x: [420, 1620],
      l: [90, 330],
      t: [5, 17],
      cs: ["#a6dbe2", "#7fbccd", "#c8f0ec"],
      al: 0.1,
      o: { over: true }
    });
  });
  S.on("main", () => middle(S));
  S.on("near", () => near(S));
  S.views = { near: { w: 2048, h: 1152, sy: 0 } };
  return S;
};

// ── the pool and its two banks ──
const edgeL = z =>
    z < 16.4
      ? -4.7
      : z < 21
        ? lerp(-4.7, -8.6, (z - 16.4) / 4.6)
        : z < 30
          ? lerp(-8.6, -24, (z - 21) / 9)
          : z < 52
            ? -24
            : lerp(-24, -15, clamp((z - 52) / 40)),
  edgeR = z =>
    z < 15
      ? 8.2
      : z < 24
        ? lerp(8.2, 11.6, (z - 15) / 9)
        : z < 31
          ? lerp(11.6, 13.6, (z - 24) / 7)
          : z < 50
            ? lerp(13.6, 22, (z - 31) / 19)
            : lerp(22, 15, clamp((z - 50) / 45)),
  over = (x, z) => Math.max(edgeL(z) - x, x - edgeR(z)), // how far inside the land
  ground_ = (x, z) => {
    const d = over(x, z) + (N(x * 0.35, z * 0.35) - 0.5) * 1.6;
    return -0.7 + clamp(d / 1.1) * 1.05 + clamp(d / 14) * 2.4 + 0.45 * N(x * 0.6 + 9, z * 0.6);
  };
const middle = S => {
  const r = rnd(33);
  // the banks: moss and stones; what would be under the water is taken away, the reflections are there
  const n0 = S.tris.length;
  land(S, {
    x: [-46, 46],
    z: [11, 96],
    nx: 120,
    nz: 84,
    bend: 1.7,
    h: ground_,
    m: s => (s < 0.62 ? M.rock : r() < 0.62 ? M.moss : r() < 0.5 ? M.leaf : M.leafDark)
  });
  S.tris = S.tris.filter((t, i) => i < n0 || Math.max(t.a[1], t.b[1], t.c[1]) > 0.02);
  // the cliffs that hold the bridge
  const crags = (path, top, out) =>
    crag(S, path, { top, out, m: M.rock, m2: M.rock2, mTop: M.moss, deep: 1.9, back: 0.13, n: 62, rows: 17, ledges: 4, r, N, y0: -1.5 });
  const L = [
    ...crags(
      [
        [-66, 34],
        [-37, 47],
        [-27, 57],
        [-21.5, 66],
        [-19, 80],
        [-17, 98]
      ],
      k => (k < 0.62 ? 36 - 24 * k : lerp(21, 9, (k - 0.62) / 0.38)) + 5 * N(k * 8, 2),
      1
    ),
    ...crags(
      [
        [66, 36],
        [40, 50],
        [29, 58],
        [22.5, 66],
        [20, 80],
        [17, 98]
      ],
      k => (k < 0.62 ? 33 - 20 * k : lerp(20.4, 8, (k - 0.62) / 0.38)) + 4 * N(k * 8, 12),
      -1
    )
  ];
  for (const g of L) {
    const q = r();
    if (q < 0.34)
      V.clump(S, add(g, [0, 0.3, -0.4]), 0.8 + r() * 1.2, M, { r, stray: 20, top: r() < 0.08 ? M.maple : r() < 0.6 ? M.leaf : M.pine });
    else if (q < 0.62) V.ferns(S, add(g, [0, 0, -0.3]), 1 + r() * 1.2, r() < 0.5 ? M.leaf : M.leaf2, 8);
    else if (q < 0.76) V.strand(S, add(g, [0, 0, -0.8]), 1.4 + r() * 3, M, { k: 2.2, step: 0.2 });
  }
  for (const [x, y, z, h, l] of [
    [-25.4, 21.5, 60, 9.5, 1.1],
    [-33, 25, 52, 12, 0.8],
    [-21, 13.4, 74, 6.5, 1.2],
    [27, 20.4, 59, 9.5, -1.1],
    [35, 23, 54, 12, -0.7],
    [21.6, 13, 75, 6.4, -1.1],
    [-24.6, 10, 58.5, 5.6, 1.3],
    [26, 10.5, 58.5, 5.2, -1.3]
  ])
    V.pine(S, root(L, x, y, z), h, l, M, { r, dense: 30 });
  for (const [x, y, z, s] of [
    [-29, 17, 55, 2.4],
    [31, 15, 56, 2.3],
    [-19.5, 9, 78, 1.8]
  ])
    V.grow(S, [x, y, z], [0.2, 1, -0.3], 2.6, 0.3, 2, M.bark, p =>
      V.foliage(S, p, s * (0.7 + r() * 0.4), M, 30, () => (r() < 0.86 ? M.maple : M.leaf))
    );
  B.ropeBridge(S, [-20.6, 18.6, 64], [21.4, 18.2, 64], 2.5, M, { r });
  for (const q of [0.2, 0.38, 0.62, 0.8]) {
    const p = curve([-20.6, 19.85, 63.1], [21.4, 19.45, 63.1], 2.55, 50)[Math.round(q * 50)];
    lantern(S, add(p, [0, 0, -0.1]), 0.85, M, { R: 4.5, halo: 0.8 });
  }
  // threads of water down the two cliffs
  leap(S, { x: -25.8, z: 55.6, w: 1.3, y0: 0, y1: 15.4, n: 4, bulge: 1.4, r });
  leap(S, { x: 24.6, z: 58.4, w: 1, y0: 0, y1: 13, n: 3, bulge: 1.2, r });
  // the gate in the water, the shrine on its rock behind it
  B.torii(S, at(-10.6, 0, 29.5, { ry: 14, rz: -1.4 }), M, { h: 7.6, w: 6 });
  const sh = at(-15.6, 1.1, 42, { ry: 20, s: 1.18 });
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * 6.283,
      q = 1.6 + r() * 1.8;
    chunk(
      S,
      at(-15.6 + Math.cos(a) * (4.4 + r()), -0.7, 42.4 + Math.sin(a) * (4 + r()), { ry: r() * 360 }),
      [q * 1.3, q * (0.7 + r() * 0.5), q * 1.2],
      r() < 0.5 ? M.rock : M.rock2,
      { cuts: 11, r, top: M.moss }
    );
  }
  B.shrine(S, sh, M, N);
  for (const x of [-2.7, 2.7]) toro(S, then(sh, at(x, 0.2, -3.3, { s: 0.72 })), M);
  for (let i = 0; i < 9; i++)
    V.clump(S, sh([-6 + i * 1.5, 2.2 + r() * 3, 3.6 + r() * 2]), 1.5 + r() * 1.1, M, {
      r,
      n: 7,
      stray: 46,
      top: i % 4 === 1 ? M.maple : M.leaf,
      leaves: i % 4 === 1 ? [M.maple, M.leaf] : [M.leaf, M.leaf2]
    });
  V.pine(S, sh([4.6, 0.4, 1.4]), 7.4, -0.7, M, { r, dense: 34 });
  // the mill and its wheel; the gutter that brings it the stream
  const T = at(18.2, 0.1, 37.6, { ry: -13 });
  B.mill(S, T, M, N);
  const W = [12, 2.45, 32.6];
  B.wheel(S, at(...W, { ry: -10 }), 3.05, M, { turn: 0.13 });
  for (const s of [-1, 1]) {
    beam(S, [W[0] + s * 1.5, -0.8, W[2] - 1.25], [W[0], W[1] + 0.35, W[2] - 1.25], 0.3, M.wood, { cut: 4 });
    beam(S, [W[0] + s * 1.5, -0.8, W[2] + 1.3], [W[0], W[1] + 0.35, W[2] + 1.3], 0.3, M.wood2, { cut: 4 });
  }
  beam(S, [W[0] - 1.1, 0.75, W[2] - 1.3], [W[0] + 1.1, 0.75, W[2] - 1.3], 0.2, M.wood, { cut: 3 });
  const g0 = [20.4, 8.4, 57],
    g1 = [12.4, 5.95, 33.2];
  for (let i = 0; i < 9; i++) {
    const a = lerp3(g0, g1, i / 9),
      b = lerp3(g0, g1, (i + 1) / 9);
    for (const s of [-0.45, 0.45]) beam(S, add(a, [s, 0.3, 0]), add(b, [s, 0.3, 0]), 0.12, M.plank, { h: 0.55, cut: 2 });
    quad(S, add(a, [-0.45, 0.12, 0]), add(a, [0.45, 0.12, 0]), add(b, [0.45, 0.12, 0]), add(b, [-0.45, 0.12, 0]), M.fall2);
    if (i > 2) {
      for (const s of [-0.7, 0.7]) beam(S, add(b, [s * 1.5, -b[1] - 0.8, 0]), add(b, [s, 0, 0]), 0.2, M.wood2, { cut: 4 });
      beam(S, add(b, [-0.9, -0.02, 0]), add(b, [0.9, -0.02, 0]), 0.18, M.wood, { cut: 1 });
      beam(S, add(b, [-1, -b[1] * 0.5, 0]), add(b, [1, -b[1] * 0.5, 0]), 0.14, M.wood, { cut: 1 });
    }
  }
  leap(S, { x: 11.6, z: 33.2, w: 1, y0: 4.8, y1: 6.05, n: 4, bulge: 0.7, r });
  for (let i = 0; i < 34; i++) {
    const q = 0.16 + r() * 0.4;
    chunk(
      S,
      at(W[0] - 2.6 + r() * 4.6, -q * 0.4, W[2] - 1.7 + r() * 1.4, { ry: r() * 360 }),
      [q * 1.5, q * 0.7, q],
      r() < 0.7 ? M.foam : M.fall2,
      { cuts: 7, r }
    );
  }
  S.light([W[0] - 1.4, 0.6, W[2] - 2], { R: 1, k: 0, hr: 2.4, halo: 0.5, c: hex("#c4f0f0") });
  // smoke from the roof of the mill
  for (let i = 0; i < 7; i++)
    S.light(T([-2.4 - i * 0.5 + Math.sin(i) * 0.5, 11.4 + i * 1.5, 0.4]), {
      R: 1,
      k: 0,
      hr: 1 + i * 0.42,
      halo: 0.34 - i * 0.03,
      c: hex("#a9b6d6")
    });
  for (const [x, y] of [
    [-3.9, 5.3],
    [0.1, 4.9],
    [3.7, 5.2]
  ])
    lantern(S, T([x, y + 0.2, -4.2]), 0.8, M, { R: 5 });
  V.willow(S, [24.4, 1, 41], 12, M, { r, n: 90, k: 1.7, lean: -0.3, reach: (x, y) => y - 1.4 });
  // left: the great willow, the little saints under it, a lantern of stone
  V.willow(S, [-12.4, 0.5, 21.6], 12.4, M, {
    r,
    n: 230,
    k: 1.25,
    lean: 0.25,
    wide: 1.05,
    reach: (x, y) => y - (x > -10 ? 6.7 : x > -11 ? 4.8 : 3.1)
  });
  [
    [-7.05, 16.3, 1.36, -8, { staff: true, bib: M.red }],
    [-8.15, 16.7, 1.14, -14, { hat: 1, bib: M.cloth }],
    [-6.02, 16, 1.16, -2, { bib: M.red2 }],
    [-5.2, 15.7, 0.96, 6, { hat: 1, bib: M.red }],
    [-6.5, 15, 0.66, 0, { bib: M.red }],
    [-5.62, 14.8, 0.54, 4, { hat: 1, bib: M.red2 }]
  ].forEach(([x, z, s, ry, o]) => B.jizo(S, at(x, ground_(x, z) - 0.06, z, { s, ry, rz: (r() - 0.5) * 5 }), M, o));
  // what is left before them: candles, small bowls, piles of pebbles
  for (let i = 0; i < 13; i++) {
    const x = -8.2 + i * 0.27,
      z = 14.9 - (i > 4 ? 0.5 : 0) + (r() - 0.5) * 0.3,
      y = ground_(x, z);
    if (i % 3 === 1) {
      let q = y;
      for (let j = 0; j < 5; j++) {
        const s = 0.24 - j * 0.04;
        chunk(S, at(x, q - 0.02, z, { ry: r() * 360 }), [s * 1.3, s * 0.62, s], j % 2 ? M.stone : M.stone2, { cuts: 8, foot: false, r });
        q += s * 0.52;
      }
      continue;
    }
    tube(
      S,
      [
        [x, y - 0.1, z],
        [x, y + 0.17, z]
      ],
      0.038,
      M.paper0,
      { n: 5 }
    );
    S.tri([x - 0.03, y + 0.18, z], [x + 0.03, y + 0.18, z], [x, y + 0.31, z], M.fire);
    S.light([x, y + 0.26, z - 0.1], { R: 1.05, k: 0.55, hr: 0.36, halo: 0.75 });
  }
  toro(S, at(-10.9, ground_(-10.9, 20) - 0.1, 20, { s: 1.2, ry: 10, rz: 2 }), M);
  toro(S, at(11.1, ground_(11.1, 19.4) - 0.1, 19.4, { s: 1.22, ry: -14, rz: -3 }), M);
  // the boat, tied to its post
  const boat = at(5.5, 0.03, 16.3, { ry: 188, rz: 0.6 }),
    hook = B.flatBoat(S, boat, M, { L: 6.3 });
  lantern(S, hook, 0.72, M, { R: 5 });
  const post = [9.1, 0, 15.9];
  beam(S, add(post, [0, -1, 0]), add(post, [0.05, 1.25, 0]), 0.2, M.wood, { cut: 3 });
  tube(S, curve(add(post, [0, 0.95, 0]), boat([-2.95, 0.95, 0]), 0.2, 8), 0.035, M.rope, { n: 4, twist: 1 });
  tube(S, [add(post, [0, 0.78, 0]), add(post, [0, 1.04, 0])], 0.16, M.rope, { n: 6 });
  // boulders: on the banks, in the water, their heads green
  for (let i = 0; i < 150; i++) {
    const s = i % 2 ? 1 : -1,
      z = 12.5 + Math.pow(r(), 1.5) * 46,
      e = s > 0 ? edgeR(z) : edgeL(z),
      x = e + s * (r() * 2.2 - 0.9),
      q = 0.35 + r() * r() * (0.9 + z * 0.045);
    if (s < 0 && z < 18.6) continue;
    if (s > 0 && z < 19) continue;
    if (Math.hypot(x - W[0], z - W[2]) < 3.8) continue;
    chunk(
      S,
      at(x, Math.max(-0.35, ground_(x, z) - 0.3), z, { ry: r() * 360 }),
      [q * 1.5, q * (0.8 + r() * 0.5), q * 1.2],
      r() < 0.5 ? M.rock : M.rock2,
      { cuts: 11, bite: 0.36, r, top: r() < 0.75 ? M.moss : M.stone2 }
    );
  }
  for (const [x, z, q] of [
    [3.2, 27, 1.25],
    [4.7, 27.8, 0.8],
    [-4.4, 25, 0.9],
    [-3.5, 25.8, 0.55],
    [7.4, 40, 2],
    [-6, 47, 2.3],
    [9.4, 52, 2.7],
    [-9, 60, 3],
    [2, 66, 1.8],
    [5, 78, 2.6]
  ]) {
    chunk(S, at(x, -0.4, z, { ry: r() * 360 }), [q * 1.7, q * 0.95, q * 1.3], M.rock2, { cuts: 13, bite: 0.36, r, top: M.moss });
    for (let i = 0; i < 5; i++) V.tuft(S, [x + (r() - 0.5) * q, q * 0.42, z + (r() - 0.5) * q * 0.6], 0.24 + r() * 0.3, M.moss, 6);
  }
  // reeds, irises, ferns, grass
  for (let i = 0; i < 150; i++) {
    const s = i % 2 ? 1 : -1,
      z = 12.6 + Math.pow(r(), 1.4) * 34,
      e = s > 0 ? edgeR(z) : edgeL(z),
      x = e - s * (0.3 - r() * 1.1);
    if ((s < 0 && z < 18.4 && x > -8.7) || (s > 0 && z > 14 && z < 18.4) || Math.hypot(x - W[0], z - W[2]) < 3.4) continue;
    V.reeds(S, [x, Math.max(-0.1, ground_(x, z) - 0.1), z], 1.1 + r() * 1.2, M, 13);
  }
  for (let i = 0; i < 74; i++) {
    const s = i % 2 ? 1 : -1,
      z = 12.4 + Math.pow(r(), 1.5) * 15,
      x = (s > 0 ? edgeR(z) : edgeL(z)) + s * (r() * 1.7 - 0.4);
    if (s < 0 && z < 18.4 && x > -8.6 && r() < 0.86) continue;
    V.iris(S, [x, Math.max(-0.05, ground_(x, z) - 0.05), z], 0.72 + r() * 0.42, M, {
      flower: r() < 0.72 ? 1 + ((r() * 2) | 0) : 0,
      m: r() < 0.24 ? M.iris2 : M.iris
    });
  }
  for (let i = 0; i < 90; i++) {
    const s = i % 2 ? 1 : -1,
      z = 13 + r() * 30,
      x = (s > 0 ? edgeR(z) : edgeL(z)) + s * (0.8 + r() * (3 + z * 0.12));
    if (s < 0 && z < 18.6 && x > -10.4) continue;
    V.ferns(S, [x, ground_(x, z) - 0.05, z], 0.6 + r() * 0.9, r() < 0.55 ? M.leaf : M.leaf2, 8);
  }
  for (let i = 0; i < 420; i++) {
    const s = i % 2 ? 1 : -1,
      z = 12.5 + r() * r() * 30,
      x = (s > 0 ? edgeR(z) : edgeL(z)) + s * r() * 5;
    V.tuft(S, [x, ground_(x, z) - 0.04, z], 0.22 + r() * 0.35, r() < 0.6 ? M.moss : M.leaf, 6);
  }
  // the slope under the little saints: clover, pebbles, ferns, small white flowers
  for (let i = 0; i < 210; i++) {
    const z = 11.6 + r() * 3.6,
      x = -4.6 - r() * 5.4,
      p = [x, ground_(x, z) - 0.02, z],
      k = r();
    if (p[1] < 0.02) continue;
    if (k < 0.5) V.tuft(S, p, 0.16 + r() * 0.24, r() < 0.5 ? M.moss : M.leaf, 7);
    else if (k < 0.66) V.ferns(S, p, 0.3 + r() * 0.4, r() < 0.5 ? M.leaf : M.leaf2, 7);
    else if (k < 0.82)
      chunk(S, at(...p, { ry: r() * 360 }), [0.2 + r() * 0.34, 0.1 + r() * 0.16, 0.2 + r() * 0.2], r() < 0.5 ? M.rock2 : M.stone, {
        cuts: 9,
        r,
        top: r() < 0.4 ? M.moss : M.stone
      });
    else
      for (let j = 0; j < 4; j++)
        V.bloom(S, add(p, [(r() - 0.5) * 0.3, 0.12 + r() * 0.12, (r() - 0.5) * 0.3]), 0.05, r() < 0.7 ? M.paper0 : M.iris, [0, 1, -0.7]);
  }
  // lotus: pads on the water, leaves held over it, their flowers
  const bed = (x, z, dx, dz, n, up) => {
    for (let i = 0; i < n; i++) {
      const X = x + (r() + r() - 1) * dx,
        Z = z + (r() + r() - 1) * dz;
      if (over(X, Z) > -0.2) continue;
      if (r() < up) V.lotusLeaf(S, [X, -0.1, Z], 0.35 + r() * 0.55, 0.3 + r() * 0.24, M, r() < 0.6 ? M.leaf : M.willow2);
      else V.pad(S, [X, 0.03 + r() * 0.03, Z], 0.24 + r() * 0.26, r() < 0.6 ? M.leaf : M.leaf2);
      if (r() < 0.16) {
        const y = up > 0.2 ? 0.45 + r() * 0.5 : 0.08;
        tube(
          S,
          [
            [X + 0.2, -0.1, Z - 0.2],
            [X + 0.22, y, Z - 0.2]
          ],
          0.016,
          M.vine,
          { n: 4 }
        );
        V.lotus(S, [X + 0.22, y, Z - 0.2], 0.2 + r() * 0.1, M);
      }
    }
  };
  bed(8, 13.6, 1.1, 0.8, 16, 0.4);
  bed(2.6, 20.4, 2.4, 2.2, 26, 0.06);
  bed(-3.4, 15, 1.3, 1.3, 20, 0.16);
  bed(-9.6, 24.6, 3, 2.6, 46, 0.12);
  bed(9.4, 25.4, 2, 2.4, 34, 0.14);
  bed(-17, 34, 4, 3, 40, 0.1);
  // the lights set adrift, one after the other, towards the falls
  const way = V.smooth(
    [
      [-3.7, 0, 16.4],
      [-3.4, 0, 19],
      [0, 0, 23],
      [2.6, 0, 29],
      [1.6, 0, 38],
      [-1.4, 0, 50],
      [-2.6, 0, 68],
      [-1.6, 0, 92]
    ],
    6
  );
  let last = null;
  way.forEach((p, i) => {
    if (last && Math.hypot(p[0] - last[0], p[2] - last[2]) < 1.5 + p[2] * 0.05) return;
    last = p;
    B.drift(S, add(p, [(r() - 0.5) * 0.5, 0.05, 0]), 0.74 + r() * 0.12 + p[2] * 0.003, M, i % 4 === 2 ? { m: M.rose, c: "#ff9a86" } : {});
  });
  // the water: all this upside down in it, then its skin
  S.mirror(0, { c: "#164a74", keep: 0.62, low: 1010 });
  S.skin(0, { n: 1500, top: 812, tall: 170, dry: p => over(p[0], p[2]) > 0.4, path: 1010, M, r });
  // the moon comes down into the gorge
  for (const [x, d] of [
    [1120, 60],
    [1230, 34],
    [1330, 90],
    [1480, 46]
  ])
    K.ray(S, [x, d], 150, [x - 330 - d * 0.6, d * 2.6], 860, "#c9f4ea", 0.045);
};

// ── near us: a tree the village has tied a rope around, its branches that rain; on the left two lanterns on a pole ──
const near = S => {
  const r = rnd(38),
    Z = 3.6,
    F = S.h / 2 / Math.tan((20 * Math.PI) / 180),
    P = (px, py, z = 0) => [((px - 1024) / F) * Z, EYE - ((py - 576) / F) * Z, Z + z];
  V.trunk(
    S,
    [P(1935, 1260), P(1946, 930), P(1984, 640), P(1958, 380), P(1986, 100), P(2060, -160)],
    k => 0.27 - 0.06 * k + 0.6 * Math.max(0, 0.16 - k),
    M.bark,
    { n: 23, m2: M.moss, sub: 7, deep: 0.13 }
  );
  V.trunk(
    S,
    [P(1980, 400), P(1900, 262, -0.05), P(1770, 176, -0.1), P(1540, 96, -0.05), P(1280, 60), P(1020, 20, 0.1), P(820, -40, 0.1)],
    k => 0.12 - 0.085 * k,
    M.bark,
    { n: 13, m2: M.moss, deep: 0.16 }
  );
  V.trunk(S, [P(-60, 330), P(80, 170, -0.05), P(280, 84), P(520, 30), P(760, -40)], k => 0.085 - 0.055 * k, M.bark, {
    n: 11,
    m2: M.moss,
    deep: 0.16
  });
  V.trunk(S, [P(-90, 1240), P(-40, 860), P(-70, 480), P(-50, 160), P(-90, -100)], k => 0.17 - 0.04 * k, M.bark, {
    n: 19,
    m2: M.moss,
    sub: 7,
    deep: 0.13
  });
  // the rope of the tree that is sacred
  const rope = Array.from({ length: 17 }, (_, i) => {
    const a = Math.PI * (1.08 + (i / 16) * 0.84);
    return add(P(1966, 548, 0), [Math.cos(a) * 0.31, -0.035 * Math.sin((i / 16) * Math.PI) - 0.02 * (i / 16), Math.sin(a) * 0.29]);
  });
  tube(S, rope, k => 0.03 + 0.024 * Math.sin(Math.PI * k), M.rope, { n: 7, twist: 0.8 });
  tube(
    S,
    rope.map(p => add(p, [0, 0.03, 0.02])),
    0.024,
    M.rope,
    { n: 6, twist: -0.8 }
  );
  for (const i of [4, 7, 10, 13]) {
    const p = add(rope[i], [-0.02, -0.03, -0.03]);
    if (i % 2) for (let j = 0; j < 9; j++) tube(S, [p, add(p, [(r() - 0.5) * 0.06, -0.17, (r() - 0.5) * 0.03])], 0.008, M.rope, { n: 3 });
    else B.shide(S, p, 0.034, M.paper0);
  }
  // what rains from the boughs: long at the sides, short over the two of them
  const rain = (a, b, n, len, k = 0.4) => {
    for (let i = 0; i < n; i++) {
      const q = (i + r()) / n,
        p = lerp3(a, b, q);
      V.strand(S, add(p, [0, 0.02, (r() - 0.6) * 0.22]), len(q) * (0.45 + r() * 0.7), M, { k: k * (0.85 + r() * 0.4), sway: 0.16 });
    }
  };
  rain(P(-40, 260), P(280, 70), 40, q => 0.66 - 0.2 * q);
  rain(P(280, 74), P(760, -30), 44, q => 0.46 - 0.14 * q);
  rain(P(760, -20), P(1040, 10), 20, q => 0.26);
  rain(P(1040, 14), P(1540, 90), 52, q => 0.24 + 0.16 * q);
  rain(P(1540, 90), P(1900, 250), 40, q => 0.36 + 0.24 * q);
  // two lanterns, one under the other, hung from the left bough
  const hang = P(214, 122, -0.12);
  tube(S, [hang, add(hang, [0.004, -0.2, 0])], 0.005, M.rope, { n: 3 });
  lantern(S, add(hang, [0.004, -0.18, 0]), 0.24, M, { R: 1.2, k: 0.85, hr: 0.4, halo: 1 });
  lantern(S, add(hang, [0.012, -0.5, -0.02]), 0.19, { ...M, paper: M.rose }, { R: 1.1, k: 0.9, hr: 0.3, halo: 0.8, c: hex("#ff9a86") });
  const h2 = P(1716, 190, -0.2);
  tube(S, [h2, add(h2, [0, -0.13, 0])], 0.004, M.rope, { n: 3 });
  lantern(S, add(h2, [0, -0.12, 0]), 0.2, M, { R: 1.05, k: 0.75, hr: 0.34, halo: 0.9 });
  for (let i = 0; i < 18; i++) {
    const p = P(i % 3 ? 1880 + r() * 60 : 14 + r() * 40, 330 + r() * 560, -0.24);
    if (i % 2) V.ferns(S, p, 0.1 + r() * 0.1, r() < 0.5 ? M.leaf : M.leaf2, 6);
    else for (let j = 0; j < 5; j++) V.leaf(S, p, [r() - 0.5, r() - 0.7, -0.5], 0.09 + r() * 0.07, 0.05, M.leaf, { n: 2 });
  }
};

// ── the ground of the fight: flat stones the river has polished, water between them, the moon in it ──
export const ground = () => {
  const { S, P, w, thrice } = strip({ ...LIGHT, rim: 0.26, amb: 0.06, sky: 0.16, kd: 0.6 });
  S.on("ground", () => {
    const q0 = rnd(19),
      pts = [];
    // smaller far, larger near
    for (let row = 0, z = 0.12; z > -3.1; row++) {
      const s = 0.3 + 0.17 * row,
        n = Math.round(P / (s * 1.5));
      for (let i = 0; i < n; i++) pts.push([((i + (row % 2) * 0.5 + (q0() - 0.5) * 0.62) / n) * P, z - (q0() - 0.5) * s * 0.55]);
      z -= s * 0.92;
    }
    const C = cells(pts, P, [0.42, -3.6], { gap: 0.035, round: 0.24 }),
      wet = (x, z) => {
        const u = (((x % P) + P) % P) / P,
          f = v => N(v * 6.4 + 3.9, z * 1.3 + 8, 2);
        return lerp(f(u), f(u - 1), clamp((u - 0.7) / 0.3));
      };
    thrice((d, q) => {
      quad(S, [d, -0.09, 0.6], [d + P, -0.09, 0.6], [d + P, -0.09, -3.4], [d, -0.09, -3.4], M.sunk);
      for (const { x, z, c } of C) {
        const v = wet(x, z),
          low = v > 0.56,
          t = low ? -0.045 : (q() - 0.4) * 0.03,
          m = low ? M.sunk : q() < 0.36 ? M.stone2 : q() < 0.5 ? M.stone : M.rock,
          n = c.length,
          mid = [x + (q() - 0.5) * 0.12, t + 0.026 + q() * 0.014, z + (q() - 0.5) * 0.08],
          rim = c.map(p => [p[0], t - 0.012, p[1]]),
          top = rim.map(p => add(lerp3(p, mid, 0.17 + q() * 0.1), [0, 0.022, 0])),
          G = p => [p[0] + d, p[1], p[2]];
        c.forEach((_, i) => {
          const j = (i + 1) % n;
          quad(S, G(rim[i]), G(rim[j]), G(top[j]), G(top[i]), m);
          S.tri(G(top[i]), G(top[j]), G(mid), m);
          quad(S, G(rim[i]), G(rim[j]), G(add(rim[j], [0, -0.08, 0])), G(add(rim[i], [0, -0.08, 0])), low ? M.sunk : M.black);
        });
        if (low) continue;
        // moss in the joints and over the edges
        const k = 1 + ((q() * 4) | 0);
        for (let i = 0; i < k; i++) {
          const e = c[(q() * n) | 0],
            R = (0.03 + q() * 0.07) * (1 - z * 0.25),
            ps = Array.from({ length: 7 }, (_, v_) => [
              e[0] + d + Math.cos(v_ * 0.8976) * R * (1 + q() * 0.9),
              t + 0.012,
              e[1] + Math.sin(v_ * 0.8976) * R * (0.6 + q() * 0.5)
            ]),
            o = [e[0] + d, t + 0.03 + R * 0.2, e[1]];
          ps.forEach((p, y) => S.tri(o, p, ps[(y + 1) % 7], M.moss));
          if (q() < 0.6) V.tuft(S, [e[0] + d, t, e[1]], 0.06 + q() * 0.07, q() < 0.5 ? M.moss : M.leaf, 5);
        }
      }
      // the bank behind: boulders, ferns, reeds, irises
      for (let i = 0; i < 40; i++) {
        const x = (i / 40) * P + q() * 0.12,
          s = 0.09 + Math.pow(q(), 2) * 0.25,
          z = 0.24 + q() * 0.26;
        chunk(
          S,
          at(x + d, -0.06, z, { ry: q() * 360 }),
          [s * 1.8, Math.min(s * (0.6 + q() * 0.6), 0.36 - z * 0.4), s],
          q() < 0.5 ? M.rock : M.rock2,
          { cuts: 11, bite: 0.36, r: q, top: q() < 0.72 ? M.moss : M.stone2 }
        );
      }
      for (let i = 0; i < 22; i++)
        V.ferns(S, [(i / 22) * P + q() * 0.2 + d, 0, 0.2 + q() * 0.16], 0.14 + q() * 0.15, q() < 0.6 ? M.leaf : M.leaf2, 7);
      for (let i = 0; i < 70; i++) V.tuft(S, [(i / 70) * P + d, 0, 0.12 + q() * 0.12], 0.11 + q() * 0.13, q() < 0.6 ? M.moss : M.leaf, 6);
      for (let i = 0; i < 9; i++) V.reeds(S, [q() * P + d, -0.02, 0.16 + q() * 0.1], 0.2 + q() * 0.05, M, 9);
      for (let i = 0; i < 11; i++)
        V.iris(S, [((i + q()) / 11) * P + d, -0.02, 0.1 + q() * 0.1], 0.18 + q() * 0.05, M, {
          flower: 1 + ((q() * 2) | 0),
          m: q() < 0.3 ? M.iris2 : M.iris
        });
      for (let i = 0; i < 26; i++)
        V.kite(
          S,
          [q() * P + d, 0.035, -q() * 2.6],
          unit([q() - 0.5, 0.05, q() - 0.5]),
          0.05 + q() * 0.05,
          0.022,
          q() < 0.7 ? M.willow : M.petal,
          [0, 1, 0.01]
        );
    });
    // on the water: lines of light, and the moon, broken by a ripple. x, y: points of the tile
    const r = rnd(27),
      s = (P / w) * 1,
      spot = (x, y) => {
        // the stone that is there: under the water, or not
        const X = x * s,
          Z = -(y - 135) / ((w / P) * Math.sin((20 * Math.PI) / 180));
        let d0 = 1e9,
          v = 0;
        for (const c of C)
          for (const e of [-P, 0, P]) {
            const l = Math.hypot(c.x + e - X, c.z - Z);
            if (l < d0) [d0, v] = [l, wet(c.x, c.z) > 0.56 ? 1 - Math.min(0.4, l) : 0];
          }
        return v;
      },
      put = (x, y, L, t, c, al) => {
        for (const e of [-w, 0, w])
          S.flat(
            [
              [x + e - L, y],
              [x + e - L * 0.3, y - t],
              [x + e + L * 0.4, y - t * 0.8],
              [x + e + L, y],
              [x + e + L * 0.3, y + t],
              [x + e - L * 0.4, y + t * 0.8]
            ],
            c,
            al,
            { over: true }
          );
      };
    let best = [0, 0, 0];
    for (let i = 0; i < 1500; i++) {
      const x = r() * w,
        y = 150 + r() * 290,
        v = spot(x, y);
      if (y > 186 && y < 238 && v > best[2]) best = [x, y, v];
      if (!v) continue;
      put(x, y, 8 + r() * 30, 0.8 + r() * 2, r() < 0.3 ? "#b9f0ec" : r() < 0.5 ? "#5fb0c4" : "#122e58", 0.3 + r() * 0.4);
    }
    const [mx, my] = best;
    for (let i = -5; i <= 5; i++) {
      const l = 62 * Math.sqrt(1 - (i / 5.6) ** 2);
      put(mx + (r() - 0.5) * 12, my + i * 5.4, l, 3.1, i % 3 === 0 ? "#fff8e4" : "#e2fbf0", 0.86);
      if (i % 2) put(mx + (r() - 0.5) * 60, my + i * 7, 26 + r() * 20, 1.4, "#c8f6ec", 0.5);
    }
  });
  return S;
};
