// The drowned banquet: the great hall of a manor the sea has taken, its table that goes on over the water, every candle lit. Silverine's arena.
import { ramp, rnd, lerp, lerp3, add, sub, mul, clamp, unit, hex } from "./facets.mjs";
import { at, then, box, beam, tube, lathe, chunk, noise2, quad } from "./shapes.mjs";
import * as V from "./plants.mjs";
import * as A from "./manor.mjs";
import { Wet } from "./water.mjs";
import * as K from "./sky.mjs";
import { strip } from "./ground.mjs";

const M = {
  stone: { c: ramp("#1b1240", "#322560", "#514284", "#8072ae", "#c0b6dc"), jit: 0.15 },
  stone2: { c: ramp("#151844", "#28326a", "#435893", "#7490bb", "#b6cce0"), jit: 0.15 },
  // the vault: a painted night, its stars of gold, and where the paint has gone
  vault: { c: ramp("#0f1140", "#1a2264", "#2c3c8c", "#4c66b2", "#8aa6d8"), jit: 0.16 },
  vault2: { c: ramp("#211a4c", "#3e3270", "#675a98", "#9c90c2", "#d0c8e4"), jit: 0.16 },
  rib: { c: ramp("#241848", "#46326c", "#735c92", "#ab95b4", "#e6d6d2"), jit: 0.12 },
  panel: { c: ramp("#1a0f34", "#34204c", "#573860", "#875e76", "#bd9498"), jit: 0.18 },
  damask: { c: ramp("#2a0d38", "#541a48", "#852f58", "#b85a70", "#e6a196"), jit: 0.18 },
  damask2: { c: ramp("#200a30", "#411540", "#69264e", "#974962"), jit: 0.18 },
  velvet: { c: ramp("#380c32", "#701a3e", "#ab3048", "#de6158", "#ffa684"), jit: 0.2 },
  velvet2: { c: ramp("#250824", "#4e1234", "#7e2140", "#b0424c"), jit: 0.18 },
  gold: { c: ramp("#5c2f3c", "#a5653e", "#e2a24c", "#ffd886", "#fff4cc"), jit: 0.22 },
  brass: { c: ramp("#3d2136", "#744440", "#b27a4a", "#e6b56c", "#ffe6ac"), jit: 0.24 },
  silver: { c: ramp("#23265a", "#4c568e", "#8b9ac6", "#d2dcf2", "#ffffff"), jit: 0.34 },
  silver2: { c: ramp("#1c1e4c", "#3a4278", "#66749e", "#a5b3d2"), jit: 0.3 },
  linen: { c: ramp("#54508c", "#8a88b8", "#c4c2dc", "#f0ecee", "#fffaf0"), jit: 0.1 },
  linen2: { c: ramp("#3f3d78", "#6f6ea2", "#a6a6c8", "#d6d4e2"), jit: 0.12 },
  marble: { c: ramp("#383a72", "#6468a2", "#9ba2cc", "#d2d8ec", "#ffffff"), jit: 0.14 },
  marble2: { c: ramp("#0c0b28", "#181742", "#2a2c5e", "#4a5088", "#8c98c4"), jit: 0.16 },
  black: { c: ramp("#0a0820", "#141030", "#221c48", "#3a3264") },
  wood: { c: ramp("#1c0e2a", "#3a1f3c", "#623948", "#96625a", "#cc9a7c"), jit: 0.2 },
  wax: { c: ramp("#8a7a94", "#c8b8b4", "#f4e6cc", "#fffaec"), jit: 0.1 },
  fire: { c: ramp("#ffb14a", "#ffd680", "#fff0c4"), glow: 0.6 },
  white: { c: ramp("#fff4d0", "#ffffff"), glow: 0.8 },
  crystal: { c: ramp("#6f8fd0", "#a6cbee", "#e4f8ff", "#ffffff"), glow: 0.45 },
  wine: { c: ramp("#5a0f34", "#a01f44", "#e0485a"), jit: 0.2 },
  navy: { c: ramp("#121644", "#222e72", "#3a50a0", "#6c88c8"), jit: 0.16 },
  oil: { c: ramp("#1b1436", "#2c2048", "#46324e", "#6a4c58"), jit: 0.2 },
  oil2: { c: ramp("#14182e", "#22303e", "#384e4e", "#5c7464"), jit: 0.2 },
  oil3: { c: ramp("#1d1a30", "#352e44", "#574c58", "#877868"), jit: 0.2 },
  skin: { c: ramp("#6a4664", "#a87880", "#e4b8a4", "#ffe4c8"), jit: 0.1 },
  skin2: { c: ramp("#4e3458", "#835a70", "#b98a88", "#e0b8a2"), jit: 0.1 },
  scale: { c: ramp("#1f3a4c", "#3f6c70", "#76a490", "#c2dcb0"), jit: 0.22 },
  dark: { c: ramp("#0c0820", "#1c1430", "#322440") },
  coral: { c: ramp("#7a1c4c", "#c63a5c", "#f8746a", "#ffb896", "#fff0d8"), jit: 0.18 },
  coral2: { c: ramp("#6a3a24", "#b8662f", "#f29c48", "#ffd488"), jit: 0.18 },
  coral3: { c: ramp("#3c2a7e", "#6e4cb8", "#a985e4", "#e2ccff"), jit: 0.18 },
  weed: { c: ramp("#0c2a34", "#17504a", "#357e5a", "#7cb06a", "#c8dc8c"), jit: 0.2 },
  bark: { c: ramp("#170f2c", "#2f2042", "#503a58", "#7e6278", "#b0989c"), jit: 0.2 },
  vine: { c: ramp("#12242e", "#234840", "#3f6e4c", "#6c9656") },
  leaf: { c: ramp("#0c2834", "#16483f", "#2f7250", "#66a058", "#b6d678"), jit: 0.2 },
  leaf2: { c: ramp("#10203c", "#1d425a", "#33706c", "#639c84"), jit: 0.2 },
  petal: { c: ramp("#6c1240", "#b82850", "#ee5a62", "#ffa890"), jit: 0.2 }
};
const GLASS = [
    // panes: the moon is behind them
    { c: ramp("#3f78c8", "#78b8ea", "#c4ecfa"), glow: 0.5 },
    { c: ramp("#3f78c8", "#78b8ea", "#c4ecfa"), glow: 0.5 },
    { c: ramp("#7a3fae", "#b26edc", "#e6b8f6"), glow: 0.5 },
    { c: ramp("#c03a68", "#f07888", "#ffc6b4"), glow: 0.5 },
    { c: ramp("#d98a3c", "#ffc466", "#ffecb0"), glow: 0.5 },
    { c: ramp("#2a8c8c", "#5cc8b4", "#bef2da"), glow: 0.5 }
  ],
  WATER = {
    skin: { c: ramp("#14184c", "#1d2462", "#2b3478"), glow: 0.5, sliver: true },
    skin2: { c: ramp("#2f4088", "#4a66a6", "#7294c4"), glow: 0.5, sliver: true },
    glint: { c: ramp("#8fb0dc", "#c4e0f4", "#f4ffff"), glow: 0.5, sliver: true },
    warm: { c: ramp("#d06a3a", "#ffa552", "#ffdc98"), glow: 0.5, sliver: true }
  };
const N = noise2(47),
  EYE = 1.7,
  LIGHT = { sun: [-0.8, 0.34, -0.48], rimFrom: [0.45, 0.4, 0.75] },
  W = 14.6,
  H0 = 7.6,
  H = 16.6,
  BAYS = [8, 16.5, 25, 33.5, 42, 50.5, 59],
  FAR = 59,
  SEA = -0.05,
  AMBER = hex("#ff9a48");
// where the vault has come down
const gone = (x, z) =>
  Math.hypot((x - 3.4) / 4.6, (z - 47) / 6.4) + (N(x * 0.5, z * 0.5) - 0.5) * 0.9 < 0.86 ||
  Math.hypot((x + 7.4) / 2.6, (z - 39) / 3.4) + (N(x * 0.6, z * 0.6 + 7) - 0.5) < 0.72;
// a lozenge laid flat on the picture: a light on the water
const glow = (x, y, L, t) => [
  [x - L, y],
  [x - L * 0.3, y - t],
  [x + L * 0.4, y - t * 0.8],
  [x + L, y],
  [x + L * 0.3, y + t],
  [x - L * 0.4, y + t * 0.8]
];

const sky = S => {
  const { h } = S,
    r = rnd(26);
  K.night(S, ["#0b0a30", "#131242", "#1d1c58", "#2a2c70", "#3b4286", "#52609c", "#7084b2", "#94aac8"], { r, low: h * 0.92 });
  K.stars(S, 300, { r, low: h * 0.5, cs: ["#eef2ff", "#d8c8ff"] });
  K.moon(S, 1026, 548, 84, {
    r,
    t: ["#ffffff", "#f4f4ff", "#dfe4fa", "#c0c8ec", "#a3aede"],
    halo: "#cfd8ff",
    glow: 0.12,
    spots: [
      [0.24, -0.3, 0.24, 7],
      [-0.34, 0.24, 0.18, 7],
      [0.3, 0.36, 0.16, 6]
    ]
  });
  K.bands(S, 40, { r, y: [620, 750], cs: ["#8f9cc8", "#b4bcdc", "#6a70a8"], al: 0.24 });
  K.bands(S, 14, { r, y: [570, 690], x: [700, 1300], cs: ["#cdd2ee", "#a8b2da"], al: 0.2 });
};
const sea = S => {
  const r = rnd(15),
    { w } = S,
    Y = 794;
  S.flat(
    [
      [0, Y],
      [w, Y],
      [w, S.h],
      [0, S.h]
    ],
    "#26306e"
  );
  for (let i = 0; i < 1000; i++) {
    const k = Math.pow(r(), 1.4),
      y = Y + 2 + k * 200,
      L = (20 + r() * 80) * (0.6 + k * 1.8),
      t = 1.4 + k * 9 * (0.5 + r()),
      x = r() * w,
      d = Math.abs(x + (r() - 0.5) * 80 - 1026),
      c =
        d < 30 + k * 60
          ? ["#eef2ff", "#c6d2f4", "#93a6dc"]
          : d < 100 + k * 60
            ? ["#6f82c0", "#8ea2d4", "#4c5ca4"]
            : ["#1c2258", "#2e3a7e", "#3c4c92", "#161a4a", "#536ba8"];
    S.flat(glow(x, y, L, t), c[(r() * c.length) | 0], 0.72);
  }
};
// the rest of the manor and its village, out there: roofs and towers the water has not reached yet, rocks
const far = S => {
  const r = rnd(9),
    tower = (x, z, R, h, cone, lit) => {
      const f = at(x, 0, z);
      lathe(
        S,
        f,
        [
          [R * 1.1, -3],
          [R, h * 0.4],
          [R, h * 0.92],
          [R * 1.25, h * 0.94],
          [R * 1.25, h]
        ],
        9,
        M.stone2,
        { jag: 0.03 }
      );
      lathe(
        S,
        f,
        [
          [R * 1.35, h],
          [R * 0.7, h + cone * 0.45],
          [0.02, h + cone]
        ],
        9,
        M.navy,
        { jag: 0.05 }
      );
      for (let i = 0; i < lit; i++) {
        const y = h * (0.25 + (0.6 * i) / Math.max(1, lit)),
          a = -1.57 + (r() - 0.5) * 1.3,
          [c, s] = [Math.cos(a), Math.sin(a)];
        S.face(
          [
            [-1, 0],
            [1, 0],
            [1, 1.6],
            [0, 2.3],
            [-1, 1.6]
          ].map(([p, q]) => f([c * R * 1.03 - p * R * 0.13 * s, y + q * R * 0.24, s * R * 1.03 + p * R * 0.13 * c])),
          M.fire
        );
      }
    };
  for (const q of [
    [-31, 190, 5, 26, 15, 2],
    [-22, 200, 3.4, 17, 11, 1],
    [-44, 210, 6, 20, 17, 2],
    [27, 220, 4.4, 24, 14, 2],
    [38, 230, 6.4, 34, 19, 3],
    [50, 240, 4, 19, 12, 1],
    [-130, 200, 8, 44, 24, 3],
    [-112, 190, 5, 28, 16, 2],
    [-88, 170, 4, 20, 12, 1],
    [-160, 230, 9, 60, 26, 3]
  ])
    tower(...q);
  for (const [x, z, w, h] of [
    [-37, 205, 16, 9],
    [33, 226, 14, 10],
    [-120, 200, 24, 16],
    [-100, 182, 20, 10]
  ]) {
    box(S, at(x, 0, z), [-w / 2, -3, -5], [w / 2, h, 5], M.stone2, { cut: 7 });
    for (const s of [-1, 1])
      quad(S, [x - w / 2 - 1, h, z + s * 6], [x + w / 2 + 1, h, z + s * 6], [x + w / 2, h + 6, z], [x - w / 2, h + 6, z], M.navy);
  }
  for (let i = 0; i < 40; i++) {
    const z = 150 + r() * 260,
      s = i % 2 ? 1 : -1,
      q = 4 + r() * 12;
    chunk(S, at(s * (26 + r() * z * 0.8), -2, z, { ry: r() * 360 }), [q * 1.6, q * (0.5 + r() * 0.6), q], M.stone, {
      cuts: 12,
      r,
      top: M.stone2
    });
  }
};

export default () => {
  const w = 2048,
    h = 1096,
    S = new Wet({
      w,
      h,
      seed: 31,
      cam: { eye: [0, EYE, 0], at: [0, EYE, 10], fov: 40, sy: 244 },
      ...LIGHT,
      rim: 0.3,
      amb: 0.17,
      sky: 0.2,
      kd: 0.74,
      fog: { c: hex("#4a56a0"), from: 22, to: 150, max: 0.5, pow: 0.8, low: 3, lowk: 0.2 }
    });
  S.on("back", () => {
    sky(S);
    sea(S);
    far(S);
    K.bands(S, 30, {
      r: rnd(4),
      y: [755, 800],
      l: [100, 380],
      t: [4, 13],
      cs: ["#a9b6de", "#8493c8", "#cdd6f0"],
      al: 0.12,
      o: { over: true }
    });
  });
  S.on("main", () => hall(S));
  S.on("near", () => near(S));
  S.views = { near: { w: 2048, h: 1152, sy: 0 } };
  return S;
};

// ── the table: laid for guests who do not come ──
const T0 = 18.6, // where it begins
  TY = 1.06,
  TW = 1.85,
  on = (f, p) => at(...f(p));
// a ship of silver, for the salt
const nef = (S, f) => {
  A.plate(S, f, 0.42, M);
  lathe(
    S,
    f,
    [
      [0.12, 0],
      [0.05, 0.1],
      [0.05, 0.2],
      [0.14, 0.28]
    ],
    8,
    M.silver
  );
  const n = 10,
    P = (i, v, s) => {
      const u = i / n,
        q = 0.2 * Math.sin(Math.PI * clamp(0.1 + u * 0.82)) * (0.5 + 0.5 * v);
      return f([(u - 0.5) * 1.15, 0.3 + v * 0.2 + 0.22 * Math.pow(Math.abs(u - 0.45) * 2, 2.4), s * q]);
    };
  for (let i = 0; i < n; i++)
    for (const s of [-1, 1])
      for (let j = 0; j < 3; j++)
        quad(S, P(i, j / 3, s), P(i + 1, j / 3, s), P(i + 1, (j + 1) / 3, s), P(i, (j + 1) / 3, s), j === 1 ? M.gold : M.silver);
  for (const [x, h, w] of [
    [-0.2, 1.35, 0.44],
    [0.18, 1.15, 0.36]
  ]) {
    tube(S, [f([x, 0.4, 0]), f([x, h, 0])], 0.02, M.silver, { n: 5 });
    for (let j = 0; j < 2; j++)
      for (let i = 0; i < 3; i++) {
        const X = k => x + (k / 3 - 0.5) * w * (1 - j * 0.25),
          Y = k => 0.62 + j * 0.34 + k * 0.3,
          Z = (k, v) => -0.05 - 0.1 * Math.sin((Math.PI * k) / 3) * (1 - v * 0.7);
        quad(
          S,
          f([X(i), Y(0), Z(i, 0)]),
          f([X(i + 1), Y(0), Z(i + 1, 0)]),
          f([X(i + 1), Y(1), Z(i + 1, 1)]),
          f([X(i), Y(1), Z(i, 1)]),
          M.silver
        );
      }
    S.tri(f([x, h, 0]), f([x, h - 0.09, 0]), f([x + 0.24, h - 0.03, 0.03]), M.velvet);
  }
};
// what is served: a dish under its bell, fruit in a cup, a fish that does not look dead
const dish = (S, f, k, s, r) => {
  if (k < 0.42) return A.cloche(S, f, 0.3, M);
  if (k < 0.7) {
    lathe(
      S,
      f,
      [
        [0.16, 0],
        [0.04, 0.05],
        [0.04, 0.22],
        [0.26, 0.32],
        [0.34, 0.42],
        [0.32, 0.42]
      ],
      10,
      M.silver
    );
    for (let i = 0; i < 16; i++) {
      const a = r() * 6.283,
        q = r() * 0.24;
      chunk(
        S,
        on(f, [Math.cos(a) * q, 0.4 + (0.24 - q) * 0.9, Math.sin(a) * q]),
        [0.15, 0.15, 0.15],
        [M.velvet, M.coral2, M.weed, M.coral3][(r() * 4) | 0],
        { cuts: 8, foot: false, r }
      );
    }
    for (let i = 0; i < 16; i++)
      chunk(S, on(f, [s * -0.3 + (r() - 0.5) * 0.12, 0.42 - r() * 0.34, -0.1 + (r() - 0.5) * 0.12]), [0.065, 0.065, 0.065], M.coral3, {
        cuts: 6,
        foot: false,
        r
      });
    return;
  }
  const g = then(f, at(0, 0, 0, { ry: r() * 50 - 25 }));
  A.plate(S, then(g, at(0, 0, 0, { s: [1.7, 1, 0.8] })), 0.36, M);
  tube(
    S,
    [
      [-0.5, 0.1, 0],
      [-0.32, 0.12, 0],
      [-0.05, 0.15, 0],
      [0.22, 0.13, 0],
      [0.42, 0.11, 0]
    ].map(g),
    q => [0.03, 0.09, 0.14, 0.1, 0.03][Math.round(q * 4)],
    M.scale,
    { n: 7 }
  );
  S.tri(g([0.38, 0.1, 0]), g([0.62, 0.26, 0.05]), g([0.6, 0.02, -0.03]), M.scale);
};
const table = (S, r) => {
  const y = TY,
    n = 46,
    Z = i => T0 + (FAR + 210 - T0) * Math.pow(i / n, 2.2);
  // the cloth on it, white and long; its end comes down to the water in pleats
  for (let i = 0; i < n; i++) {
    const [a, b] = [Z(i), Z(i + 1)],
      X = k => lerp(-TW, TW, k / 4);
    for (let j = 0; j < 4; j++)
      quad(S, [X(j), y, a], [X(j + 1), y, a], [X(j + 1), y, b], [X(j), y, b], j === 1 || j === 2 ? M.linen : M.linen2);
    for (const s of [-1, 1]) {
      const e = (z, v) => [s * (TW + 0.03 + 0.12 * v * (0.6 + 0.4 * Math.sin(z * 5))), lerp(y, a > 58 ? 0.12 : 0.34, v), z];
      quad(S, e(a, 0), e(b, 0), e(b, 1), e(a, 1), M.linen2);
    }
  }
  const E = k => lerp(-TW - 0.08, TW + 0.08, k / 3);
  A.drape(S, [E(0), y + 0.01, T0], [E(3), y + 0.01, T0], 0.02, M.linen, { folds: 13, deep: 0.13, rows: 7, m2: M.linen2, hem: M.gold, r });
  for (let i = 0; i < 3; i++) A.swag(S, [E(i), y + 0.02, T0 - 0.16], [E(i + 1), y + 0.02, T0 - 0.16], 0.42, 0.14, M.velvet, M.gold);
  for (let i = 0; i <= 3; i++) {
    for (let j = 0; j < 5; j++)
      V.kite(S, [E(i), y - 0.04, T0 - 0.28], unit([Math.cos(j * 1.2566), Math.sin(j * 1.2566), -0.3]), 0.17, 0.12, M.gold, [0, 0, 1]);
    A.tassel(S, [E(i), y - 0.08, T0 - 0.26], 0.34, M.gold);
  }
  nef(S, at(-0.72, y, T0 + 0.62, { ry: 18, s: 0.86 }));
  // silver from here to where one cannot see any more
  for (let z = T0 + 1.9, i = 0; z < 58; z += 3.1, i++)
    A.candelabrum(S, at((i % 2 ? 0.12 : -0.1) + (r() - 0.5) * 0.1, y, z, { s: 1.62, ry: r() * 60, rz: (r() - 0.5) * 5 }), M, {
      arms: 5,
      rows: i < 5 ? 2 : 1,
      lit: 0.96,
      each: i < 3,
      L: { R: 6.5, k: 0.72, hr: 1.2, halo: 0.3, c: AMBER }
    });
  for (let z = T0 + 0.5; z < 44; z += 0.72)
    for (const s of [-1, 1]) {
      const x = s * (1.32 + (r() - 0.5) * 0.12);
      A.plate(S, at(x, y, z), 0.25, M);
      if (r() < 0.8)
        A.goblet(
          S,
          r() < 0.16 ? at(x - s * 0.34, y + 0.06, z + 0.24, { rz: 80 }) : at(x - s * 0.34, y, z + 0.24, { s: 1.15 }),
          M,
          r() < 0.6 ? M.silver : M.gold
        );
      A.fork(S, [x + 0.26, y + 0.01, z - 0.18], [0, 0, 1], 0.36, M);
      if (r() < 0.26) chunk(S, at(x, y + 0.03, z), [0.2, 0.2, 0.2], M.linen, { cuts: 8, r });
    }
  for (let z = T0 + 0.9; z < 40; z += 1.55) {
    const s = r() < 0.5 ? 1 : -1;
    dish(S, at(s * (0.55 + r() * 0.2), y, z, { s: 0.9 + r() * 0.4 }), r(), s, r);
  }
  // out on the water the candles go on, smaller and smaller
  for (let i = 0, z = 61; z < 270; i++, z += 4 + i * 0.7) {
    A.candelabrum(S, at(0, y, z, { s: 1.7 }), M, { arms: 4, lit: 1, L: { R: 5, k: 0.5, hr: 1.2 + z * 0.006, halo: 0.4, c: AMBER } });
    for (const s of [-1, 1])
      if (r() < 0.75) A.chair(S, at(s * 2.7, -0.2, z + 1.5 + r(), { ry: s * 90 + (r() - 0.5) * 30, s: 1.12, rz: (r() - 0.5) * 14 }), M);
  }
  // the guests' chairs
  for (let z = T0 + 1.6; z < 57; z += 1.5)
    for (const s of [-1, 1]) {
      const k = r();
      if (k < 0.12) continue;
      if (k < 0.22) A.chair(S, at(s * (3.3 + r()), 0.35, z, { ry: r() * 360, rz: 88, s: 1.12 }), M, { broken: r() < 0.5 });
      else A.chair(S, at(s * (2.62 + r() * 0.3), 0, z, { ry: s * 90 + (r() - 0.5) * 24, s: 1.14 }), M);
    }
};

// ── one bay of the hall: its vault, its window on the sea at the left, the wall of the family at the right ──
const bay = (S, i, r) => {
  const [z0, z1] = [BAYS[i], BAYS[i + 1]],
    zc = (z0 + z1) / 2,
    half = (z1 - z0) / 2,
    o = { half, a: 2.75, sill: 2.7, spring: 8.4, apex: 13.7, h0: H0, H, N },
    L = (x, y, d) => [-W - d, y, zc + x],
    R = (x, y, d) => [W + d, y, zc + x];
  A.vault(S, { W, z0, z1, h0: H0, H, m: M.vault, m2: M.vault2, rib: M.rib, boss: M.gold, gone, dark: M.black, N, nu: 18, nv: 10 });
  for (let j = 0; j < 40; j++) {
    const x = (r() - 0.5) * 2 * W * 0.96,
      z = lerp(z0, z1, r());
    if (gone(x, z)) continue;
    const y = H0 + (H - H0) * Math.max(A.ogive(x / W), A.ogive((z - zc) / half)) - 0.14;
    for (let q = 0; q < 4; q++) V.kite(S, [x, y, z], [Math.cos(q * 1.571), 0, Math.sin(q * 1.571)], 0.22, 0.1, M.gold);
  }
  A.archWall(S, L, { ...o, m: M.stone, m2: M.stone2, trim: M.rib, thick: 1 });
  A.tracery(S, L, { ...o, m: M.stone, glass: GLASS, broken: 0.36, bars: 2, r, shards: 74 });
  if (i > 0) {
    // its curtains, their rail, their festoons
    const x = -W + 0.55;
    for (const s of [-1, 1]) {
      const a = [x, 9.3, zc + s * 3.75],
        b = [x, 9.3, zc + s * 1.35];
      A.drape(S, a, b, 0, M.velvet, {
        folds: 6,
        deep: 0.36,
        rows: 12,
        tie: [0.55, 0.34, 0],
        m2: M.velvet2,
        hem: M.gold,
        torn: 0.3,
        out: [1, 0, 0],
        r
      });
      A.tassel(S, add(lerp3(a, b, 0.16), [0.5, -5.2, 0]), 0.9, M.gold);
      A.swag(S, [x + 0.05, 9.4, s < 0 ? zc - 3.6 : zc], [x + 0.05, 9.4, s < 0 ? zc : zc + 3.6], 1.3, 0.4, M.velvet, M.gold, {
        out: [1, 0, 0]
      });
    }
    beam(S, [x, 9.42, z0 + 0.6], [x, 9.42, z1 - 0.6], 0.14, M.gold, { cut: 8 });
  }
  A.archWall(S, R, { ...o, m: M.stone, m2: M.stone2, trim: M.rib, thick: 0.6 });
  for (let a = 0; a < 6; a++)
    for (let b = 0; b < 9; b++) {
      const X = k => lerp(-3, 3, k / 6),
        Y = k => lerp(2.6, 13.8, k / 9),
        odd = (a + b) % 2;
      quad(
        S,
        R(X(a), Y(b), 0.55),
        R(X(a + 1), Y(b), 0.55),
        R(X(a + 1), Y(b + 1), 0.55),
        R(X(a), Y(b + 1), 0.55),
        odd ? M.damask : M.damask2
      );
      if (odd)
        for (let q = 0; q < 4; q++)
          V.kite(S, R(X(a + 0.5), Y(b + 0.5), 0.5), [0, Math.cos(q * 1.571), Math.sin(q * 1.571)], 0.4, 0.2, M.gold, [1, 0, 0]);
    }
  A.portrait(
    S,
    then(at(W + 0.2, 6.5 + (i % 2) * 0.3, zc, { ry: 90 }), at(0, 0, 0, { rz: [7, -9, 6, -12, 8, -6][i] })),
    3.1,
    4.3,
    [2, 1, 0, 3, 2, 1][i],
    M
  );
  if (i)
    for (const s of [-1, 1]) {
      // a hand of brass that holds two candles
      const g = [W - 0.1, 5.4, zc + s * 3.4];
      for (const q of [-1, 1]) {
        tube(
          S,
          V.smooth([g, add(g, [-0.35, -0.3, q * 0.1]), add(g, [-0.7, -0.1, q * 0.35]), add(g, [-0.75, 0.2, q * 0.4])], 3),
          0.05,
          M.brass,
          { n: 5 }
        );
        A.candle(S, add(g, [-0.75, 0.25, q * 0.4]), 0.42, 0.07, M);
      }
      chunk(S, at(...add(g, [-0.05, -0.5, 0])), [0.14, 0.9, 0.6], M.gold, { cuts: 9, r });
      S.light(add(g, [-0.95, 0.9, 0]), { R: 5.6, k: 0.85, hr: 1.3, halo: 0.5 });
    }
  // the panels under it all, on both sides
  for (const s of [-1, 1]) {
    const x = s * (W - 0.14);
    for (let j = 0; j < 5; j++) {
      const a = lerp(z0 + 0.7, z1 - 0.7, j / 5),
        b = lerp(z0 + 0.7, z1 - 0.7, (j + 1) / 5) - 0.12;
      box(S, p => p, [Math.min(x, x + s * 0.1), -0.5, a], [Math.max(x, x + s * 0.1), 2.5, b], M.panel, { cut: 3 });
      for (const [y0, y1] of [
        [0.4, 1.3],
        [1.5, 2.3]
      ]) {
        const P = [
          [x - s * 0.08, y0, a + 0.14],
          [x - s * 0.08, y0, b - 0.14],
          [x - s * 0.08, y1, b - 0.14],
          [x - s * 0.08, y1, a + 0.14]
        ];
        P.forEach((p, q) => beam(S, p, P[(q + 1) % 4], 0.07, M.brass, { cut: 1 }));
      }
    }
    A.pier(S, s * (W - 0.9), z0, H0 + 0.3, M, { R: 0.6 });
  }
};
// ── the far wall: a window as wide as a ship, its foot gone, and the table that goes through ──
const farWall = (S, r) => {
  const E = (x, y, d) => [x, y, FAR + d],
    e = { half: W, a: 7.6, sill: 0, spring: 7.2, apex: 14.2, h0: H0, H, N };
  A.archWall(S, E, { ...e, m: M.stone, m2: M.stone2, trim: M.rib, thick: 1.4, rings: 4, n: 11, jag: 0.12 });
  A.tracery(S, E, { ...e, sill: 3.6, m: M.rib, glass: GLASS, broken: 0.3, bars: 4, r, R: 0.13, shards: 190 });
  for (const s of [-1, 1]) {
    A.pier(S, s * 8.4, FAR - 0.7, H0 + 0.4, M, { R: 0.5 });
    A.portrait(S, at(s * 11.1, 6, FAR - 0.25, { rz: s * 6 }), 2.8, 3.8, s > 0 ? 0 : 2, M);
    A.rose(S, (x, y, d) => [s * 10.9 + x, 10.7 + y, FAR - 0.2 - d], 1.35, { m: M.rib, glass: GLASS, n: 8, r });
    for (let i = 0; i < 5; i++)
      A.crack(S, (u, v) => [s * (10.8 + u * 3), 6.4 + v * 6, FAR - 0.12], [r() * 1.6 - 0.8, r() * 1.6 - 0.8], r() * 6.283, M.black, {
        n: 10,
        l: 0.1,
        w: 0.018,
        r
      });
    S.light([s * 11, 3.4, FAR - 2], { R: 6, k: 0.7, hr: 1.2, halo: 0.3, c: AMBER });
    A.drape(S, [s * 7.4, 12.4, FAR - 0.6], [s * 3.6, 13.6, FAR - 0.6], 0.2, M.velvet, {
      folds: 7,
      deep: 0.4,
      rows: 13,
      tie: [0.56, 0.3, 0],
      m2: M.velvet2,
      hem: M.gold,
      torn: 0.34,
      r
    });
  }
};
// ── the floor: black and white, and the sea on it ──
const floor = (S, r) => {
  const q = 1.42,
    wet = (x, z) => N(x * 0.34 + 4, z * 0.3) + clamp((Math.abs(x) - 5.6) / 5) * 0.8;
  for (let j = 0; j < 34; j++)
    for (let i = -8; i < 8; i++) {
      const x = i * q,
        z = 11.4 + j * q;
      if (z > FAR - 1 || wet(x + q / 2, z + q / 2) > 0.86) continue;
      // each tile in four: what is under the film of water is left open
      const t = (r() - 0.5) * 0.03,
        g = 0.022,
        C = [
          [x + g, t, z + g],
          [x + q - g, t + (r() - 0.5) * 0.02, z + g],
          [x + q - g, t, z + q - g],
          [x + g, t + (r() - 0.5) * 0.02, z + q - g]
        ],
        c = [x + q * (0.35 + r() * 0.3), t, z + q * (0.35 + r() * 0.3)];
      for (let k = 0; k < 4; k++) {
        const [a, b] = [C[k], C[(k + 1) % 4]],
          mid = lerp3(lerp3(a, b, 0.5), c, 0.33);
        if (wet(mid[0], mid[2]) + (r() - 0.5) * 0.2 < 0.64) S.tri(a, b, c, (i + j) % 2 ? M.marble2 : M.marble);
      }
      quad(S, C[0], C[1], add(C[1], [0, -0.12, 0]), add(C[0], [0, -0.12, 0]), M.black);
    }
};
// ── what lies about, near us ──
const wreck = (S, r) => {
  A.chandelier(S, at(8.1, -0.15, 22.6, { rz: 21, rx: -17, ry: 20 }), M, { R: 2.25, lit: 0.62 });
  A.chain(
    S,
    V.smooth(
      [
        [9.6, 2.3, 22.2],
        [10.6, 1.5, 21.4],
        [10.2, 0.25, 20.2],
        [8.4, 0.1, 19.4],
        [6.4, 0.1, 19.2],
        [5.2, 0.12, 20],
        [4.9, 0.1, 21.2]
      ],
      5
    ),
    0.11,
    M.brass
  );
  A.chain(
    S,
    Array.from({ length: 14 }, (_, i) => [6.8 + Math.sin(i * 0.5) * 0.05, 15.6 - i * 0.36, 33]),
    0.12,
    M.brass
  );
  for (const [x, y, z, o, broken] of [
    [-5.4, 0.36, 18, { ry: 24, rz: 90, s: 1.2 }],
    [-7.8, -0.05, 20.6, { ry: 130, rx: -62, s: 1.2 }, true],
    [5.3, 0.05, 17.9, { ry: -150, rx: 78, s: 1.2 }, true],
    [-10.4, -0.4, 24.5, { ry: 70, rz: 24, s: 1.2 }],
    [11.6, -0.2, 27.5, { ry: 250, rz: -30, s: 1.2 }],
    [-6.3, 0.36, 25.6, { ry: 200, rz: 88, s: 1.2 }]
  ])
    A.chair(S, at(x, y, z, o), M, { broken });
  // a portrait that has come off, leaning on a pier
  A.portrait(S, at(-9.9, 1.72, 22.6, { ry: 24, rx: 12, rz: 5 }), 2.3, 3, 1, M);
  // pieces of the vault, where they fell
  for (let i = 0; i < 64; i++) {
    const k = r(),
      a = r() * 6.283,
      d = Math.pow(r(), 0.7) * (k < 0.5 ? 4.4 : 3),
      x = (k < 0.5 ? 6.2 : k < 0.8 ? -7.4 : 10) + Math.cos(a) * d,
      z = (k < 0.5 ? 36 : k < 0.8 ? 33 : 19.6) + Math.sin(a) * d,
      s = 0.25 + r() * r() * 1.5;
    if (Math.abs(x) < 3.6) continue;
    chunk(
      S,
      at(x, -0.12, z, { ry: r() * 360, rz: (r() - 0.5) * 50 }),
      [s * 1.5, s * 0.8, s],
      r() < 0.4 ? M.vault2 : r() < 0.6 ? M.stone : M.rib,
      {
        cuts: 9,
        r
      }
    );
  }
  for (const [x, z, ry] of [
    [9.2, 34, 30],
    [-9.4, 30, -40]
  ])
    lathe(
      S,
      at(x, 0.5, z, { rx: 84, ry }),
      [
        [0.62, -1.7],
        [0.6, 0.2],
        [0.62, 0.22],
        [0.6, 1.6]
      ],
      10,
      M.stone,
      { jag: 0.05 }
    );
  // silver and candles on the floor, roses
  for (let i = 0; i < 54; i++) {
    const x = (i % 2 ? 1 : -1) * (2.6 + r() * 7.4),
      z = 16.4 + r() * r() * 16,
      k = r();
    if (k < 0.26) A.plate(S, at(x, 0.03, z, { rx: (r() - 0.5) * 20, s: 1.2 }), 0.26, M);
    else if (k < 0.46) A.goblet(S, at(x, 0.09, z, { rz: 84, ry: r() * 360, s: 1.4 }), M);
    else if (k < 0.62) A.fork(S, [x, 0.03, z], [r() - 0.5, 0, r() - 0.5], 0.62, M);
    else if (k < 0.84) {
      A.candle(S, [x, 0, z], 0.2 + r() * 0.3, 0.06, M);
      S.light([x, 0.55, z - 0.1], { R: 2.4, k: 0.7, hr: 0.7, halo: 0.7 });
    } else
      for (let j = 0; j < 7; j++)
        V.kite(S, [x + (r() - 0.5) * 0.8, 0.03, z + (r() - 0.5) * 0.8], unit([r() - 0.5, 0.1, r() - 0.5]), 0.12, 0.09, M.petal);
  }
  const tall = (x, y, z, s, arms, L) => A.candelabrum(S, at(x, y, z, { s, ry: 20 }), M, { arms, rows: 2, m: M.brass, each: true, L });
  tall(-4.3, 0, 20.4, 2.5, 5, { R: 5, k: 0.7, hr: 1.2, halo: 0.25, c: AMBER });
  tall(-11.6, -0.1, 28.8, 3.4, 6, { R: 8, k: 0.9, hr: 2, halo: 0.22, c: AMBER });
  tall(11.9, -0.1, 30.6, 3.4, 6, { R: 8, k: 0.9, hr: 2, halo: 0.22, c: AMBER });
};
// ── the sea at home: corals on the piers, weeds that hang from the ribs, roots through the vault ──
const drowned = (S, r) => {
  const C = [M.coral, M.coral2, M.coral3];
  for (let i = 1; i < BAYS.length; i++)
    for (const s of [-1, 1])
      for (let j = 0; j < 5; j++) {
        const p = [s * (W - 1.7 - r() * 1.4), -0.1, BAYS[i] - 0.7 + (r() - 0.5) * 2.4];
        A.coral(S, p, 0.9 + r() * 1.7, C[(i + j + (s > 0 ? 2 : 0)) % 3], { d: [(r() - 0.5) * 0.5, 1, -0.2], depth: 4, r: 0.085 });
        if (j < 3) A.weed(S, add(p, [(r() - 0.5) * 1.6, 0, -0.3]), 0.9 + r() * 1.5, M.weed, { w: 0.09 });
      }
  for (const [x, y, z, h, m] of [
    [-13.2, 7.4, 24.6, 1.8, M.coral],
    [13.2, 7.2, 24.6, 2, M.coral3],
    [13.1, 4.2, 33, 1.5, M.coral2],
    [-13.1, 3.6, 33, 1.5, M.coral2]
  ])
    A.coral(S, [x, y, z], h, m, { d: [x > 0 ? -0.8 : 0.8, 0.5, -0.5], depth: 4, r: 0.09 });
  for (let i = 0; i < 70; i++) {
    const z = BAYS[2 + ((r() * 4) | 0)] - 0.2,
      x = (r() - 0.5) * 2 * W * 0.94;
    if (gone(x, z)) continue;
    A.weed(S, [x, H0 + (H - H0) * A.ogive(x / W) - 0.2, z], 0.8 + r() * 2.6, r() < 0.7 ? M.weed : M.leaf2, { up: -1, w: 0.1 });
  }
  for (let i = 0; i < 46; i++) {
    const a = r() * 6.283,
      big = r() < 0.75,
      x = big ? 3.4 + Math.cos(a) * 4.3 : -7.4 + Math.cos(a) * 2.3,
      z = big ? 47 + Math.sin(a) * 6 : 39 + Math.sin(a) * 3,
      l = 1.4 + r() * 4.4;
    let p = [x, H0 + (H - H0) * Math.max(A.ogive(x / W), 0.4) + 0.4, z];
    const P = [add(p, [(3.4 - x) * -0.3, 1.2, 0]), p];
    for (let j = 0; j < 5; j++) P.push((p = add(p, [(r() - 0.5) * 0.8, -l / 5, (r() - 0.5) * 0.6])));
    V.trunk(S, P, k => (0.17 - 0.14 * k) * (0.5 + l * 0.14), M.bark, { n: 6, m2: r() < 0.4 ? M.weed : M.bark, sub: 2 });
    for (let j = 2; j < 6; j++)
      tube(S, [P[j], add(P[j], [(r() - 0.5) * 0.9, -0.5 - r() * 0.8, (r() - 0.5) * 0.4])], k => 0.035 * (1.1 - k), M.bark, {
        n: 3,
        caps: false
      });
  }
  for (let i = 0; i < 9; i++)
    A.coral(S, [3.4 + Math.cos(i * 0.7) * 4.6, 14.4 + (i % 3) * 0.6, 47 - Math.abs(Math.sin(i * 0.7)) * 6], 1.2 + r(), C[i % 3], {
      d: [0, -1, -0.2],
      depth: 3,
      r: 0.1
    });
};
const hall = S => {
  const r = rnd(52);
  for (let i = 0; i + 1 < BAYS.length; i++) bay(S, i, r);
  farWall(S, r);
  floor(S, r);
  table(S, r);
  wreck(S, r);
  drowned(S, r);
  // the cold of the moon, at the windows and under the hole
  for (const [p, R, k] of [
    [[-11.6, 7, 29], 8, 0.7],
    [[-11.6, 7, 37.6], 8, 0.7],
    [[-11.6, 7, 21], 7, 0.6],
    [[3.6, 15.4, 45.6], 9, 1]
  ])
    S.light(p, { R, k, c: hex("#9fbcff"), hr: 3.4, halo: p[1] > 9 ? 0.4 : 0.16 });
  // all this in the water
  S.mirror(SEA, { c: "#1c2260", keep: 0.6, low: 1000 });
  S.skin(SEA, { n: 1100, top: 806, tall: 180, far: 58, path: 1026, wide: 60, M: WATER, r, high: 6 });
  // the moon through the broken windows, and through the vault
  for (const [x, d, y, X, D, Y, al] of [
    [170, 130, 170, 560, 330, 900, 0.25],
    [398, 74, 340, 760, 230, 900, 0.26],
    [524, 44, 436, 820, 140, 880, 0.26],
    [1050, 170, 262, 1190, 330, 880, 0.3]
  ])
    for (const k of [0, 0.22]) K.ray(S, [x + d * k, d * (1 - 2 * k)], y, [X + D * k, D * (1 - 2 * k)], Y, "#b9ccff", al * 0.6, 9);
};

// ── near us: the curtain of the hall, held back; on the right a pier the corals have taken, and its light ──
const near = S => {
  const r = rnd(88),
    Z = 3.6,
    F = S.h / 2 / Math.tan((20 * Math.PI) / 180),
    P = (px, py, z = 0) => [((px - 1024) / F) * Z, EYE - ((py - 576) / F) * Z, Z + z];
  A.drape(S, P(-60, -30, 0.05), P(560, -30, 0.05), P(0, 1250)[1], M.velvet, {
    folds: 11,
    deep: 0.13,
    rows: 22,
    tie: [0.5, 0.33, 0],
    m2: M.velvet2,
    hem: M.gold,
    r
  });
  // the cord that holds it, its tassels
  const cord = Array.from({ length: 11 }, (_, i) => {
    const s = Math.sin((i / 10) * Math.PI);
    return P(-30 + i * 25, 596 + 26 * s, -0.2 - 0.03 * s);
  });
  for (const d of [0, 0.026])
    tube(
      S,
      cord.map(p => add(p, [0, d, 0])),
      0.016,
      M.gold,
      { n: 6, twist: 0.8, m2: M.brass }
    );
  A.tassel(S, P(176, 628, -0.24), 0.25, M.gold);
  A.tassel(S, P(128, 634, -0.25), 0.2, M.gold);
  // the festoons across the top
  const X = [-80, 330, 720, 1130, 1540, 1930];
  for (let i = 0; i + 1 < X.length; i++)
    A.swag(S, P(X[i], -24, -0.12), P(X[i + 1], -24, -0.12), 0.36, 0.13, M.velvet, M.gold, { n: 18, rows: 7 });
  for (let i = 1; i + 1 < X.length; i++) {
    for (let j = 0; j < 3; j++)
      A.swag(S, P(X[i] - 34 + j * 6, -20, -0.2), P(X[i] + 34 - j * 6, -20, -0.2), 0.26 + j * 0.05, 0.04, M.velvet, M.gold, {
        n: 6,
        rows: 3
      });
    A.tassel(S, P(X[i], 84, -0.28), 0.17, M.gold);
  }
  // the pier: courses of stone, a colonnette, a ring of gold
  const f = at(P(1985, 0)[0] + 0.05, 0, Z + 0.1),
    lo = P(0, 1240)[1],
    hi = P(0, -80)[1];
  for (let j = 0; j < 16; j++)
    lathe(
      S,
      f,
      [
        [0.24, lerp(lo, hi, j / 16)],
        [0.24, lerp(lo, hi, (j + 1) / 16) - 0.006]
      ],
      12,
      j % 3 === 1 ? M.stone2 : M.stone,
      { jag: 0.03 }
    );
  for (const a of [2.5, 3.5, 4.5])
    for (let j = 0; j < 12; j++) {
      const [c, s] = [Math.cos(a) * 0.25, Math.sin(a) * 0.25];
      tube(S, [f([c, lerp(lo, hi, j / 12), s]), f([c, lerp(lo, hi, (j + 1) / 12), s])], 0.062, j % 2 ? M.stone : M.stone2, {
        n: 8,
        caps: false
      });
    }
  for (const y of [P(0, 690)[1], P(0, 236)[1]])
    lathe(
      S,
      f,
      [
        [0.31, y - 0.02],
        [0.335, y],
        [0.31, y + 0.02]
      ],
      14,
      M.gold
    );
  // its light: an arm of silver, three candles
  const g = P(1846, 452, -0.18);
  for (const [x, y, h] of [
    [-0.2, 0.02, 0.13],
    [0, 0.07, 0.17],
    [0.17, 0.01, 0.12]
  ]) {
    const t = add(g, [x - 0.06, y, -0.06]);
    tube(S, V.smooth([P(1930, 520, -0.12), add(g, [0.03, -0.1, 0]), add(t, [0, -0.09, 0]), t], 4), 0.011, M.silver, { n: 5 });
    lathe(
      S,
      at(...t),
      [
        [0.008, -0.01],
        [0.045, 0.015],
        [0.048, 0.022],
        [0.012, 0.024]
      ],
      10,
      M.silver
    );
    A.candle(S, add(t, [0, 0.02, 0]), h, 0.0155, M);
    S.light(add(t, [0, h + 0.06, 0]), { R: 0.95, k: 0.6, hr: 0.17, halo: 0.9 });
  }
  A.shell(S, at(...P(1922, 545, -0.2), { rx: 66 }), 0.1, M.silver);
  // corals and weeds on it
  for (let i = 0; i < 15; i++) {
    const y = 150 + r() * 760,
      p = P(1836 + r() * 80 + (y > 330 && y < 560 ? 40 : 0), y, -0.14 - r() * 0.06);
    A.coral(S, p, 0.16 + r() * 0.17, [M.coral, M.coral2, M.coral3][i % 3], { d: [-0.7, 0.6 + r() * 0.5, -0.4], depth: 4, r: 0.012 });
    if (i % 2) A.weed(S, add(p, [0.04, 0, 0]), 0.2 + r() * 0.24, M.weed, { up: -1, w: 0.014 });
    if (i % 3 === 0) A.starfish(S, at(...add(p, [0.07, -0.05, -0.03]), { rx: -80, ry: r() * 90 }), 0.045, M.coral2);
  }
  // roots that have come down from the vault, behind the festoons
  for (let i = 0; i < 17; i++) {
    let p = P(420 + r() * 1360, 40, 0.1);
    const l = 0.12 + r() * r() * 0.42,
      L = [add(p, [0, 0.2, 0]), p];
    for (let j = 0; j < 5; j++) L.push((p = add(p, [(r() - 0.5) * 0.07, -l / 5, (r() - 0.5) * 0.04])));
    tube(S, L, k => 0.013 * (1.15 - k), M.bark, { n: 5 });
    if (i % 2) A.weed(S, L[3], l * 0.8, M.weed, { up: -1, w: 0.012 });
  }
};

// ── the ground of the fight: marble in lozenges, cracked, a film of water where the candles are seen again ──
export const ground = () => {
  const { S, P, w, thrice } = strip({ sun: [-0.62, 0.6, -0.5], rimFrom: LIGHT.rimFrom, rim: 0.22, amb: 0.1, sky: 0.12, kd: 0.45 }),
    n = 7,
    d0 = P / n, // a lozenge, from tip to tip
    B = 0.34, // where the step ends
    wet = (x, z) => {
      const u = (((x % P) + P) % P) / P,
        f = v => N(v * 5.2 + 7, z * 1.2 + 3, 2);
      return lerp(f(u), f(u - 1), clamp((u - 0.7) / 0.3));
    };
  S.on("ground", () => {
    thrice((d, q) => {
      quad(S, [d, -0.06, 0.36], [d + P, -0.06, 0.36], [d + P, -0.06, -3.4], [d, -0.06, -3.4], M.black);
      for (let j = -1; j < 9; j++)
        for (let i = 0; i < n; i++) {
          const cx = (i + (j % 2 ? 0.5 : 0)) * d0,
            cz = 0.3 - j * d0 * 0.5,
            m = (j + 20) % 2 ? M.marble2 : M.marble,
            e = d0 / 2 - 0.012,
            t = (q() - 0.5) * 0.014,
            C = [
              [cx, t, cz + e],
              [cx + e, t, cz],
              [cx, t, cz - e],
              [cx - e, t, cz]
            ],
            broken = q() < 0.34,
            hit = [cx + (q() - 0.5) * e * 0.7, t, cz + (q() - 0.5) * e * 0.7],
            edge = [];
          // each lozenge cut in facets from the point where something fell on it; when it is broken, its pieces have moved
          for (let k = 0; k < 4; k++) edge.push(C[k], lerp3(C[k], C[(k + 1) % 4], 0.3 + q() * 0.4));
          edge.forEach((a, k) => {
            const b = edge[(k + 1) % 8],
              g = mul(add(add(a, b), hit), 1 / 3),
              s = broken ? [(g[0] - hit[0]) * 0.09, (q() - 0.6) * 0.03, (g[2] - hit[2]) * 0.09] : [0, 0, 0],
              c = p => {
                const v = add(add(broken ? lerp3(p, g, 0.03) : p, s), [d, 0, 0]);
                return [v[0], v[1], Math.min(v[2], B)];
              };
            if (a[2] < B || b[2] < B) S.tri(c(a), c(b), c(hit), m);
          });
          // a line of gold in the joints
          for (let k = 0; k < 2; k++) {
            const [a, b] = [C[k + 1], C[k]].map(p => [p[0] + d, 0.004, Math.min(p[2], B)]);
            if (q() < 0.74)
              quad(S, add(a, [0, 0, 0.006]), add(b, [0, 0, 0.006]), add(b, [0.012, 0, -0.006]), add(a, [0.012, 0, -0.006]), M.brass);
          }
        }
      // the edge of the step behind: a line of gilded stone, and all that has been left on it
      box(S, at(d, 0, 0), [0, -0.05, 0.3], [P, 0.03, 0.4], M.rib, { cut: 14 });
      box(S, at(d, 0, 0), [0, 0.03, 0.31], [P, 0.045, 0.34], M.gold, { cut: 18 });
      for (let i = 0; i < 30; i++) {
        const x = ((i + q() * 0.8) / 30) * P + d,
          z = 0.14 + q() * 0.18,
          k = q(),
          y = 0.01;
        if (k < 0.2) {
          const s = 0.07 + q() * 0.13;
          chunk(
            S,
            at(x, -0.02, z + 0.04, { ry: q() * 360, rz: (q() - 0.5) * 50 }),
            [s * 1.8, s, s * 1.2],
            q() < 0.5 ? M.stone : q() < 0.5 ? M.vault2 : M.rib,
            { cuts: 10, r: q }
          );
        } else if (k < 0.34) A.plate(S, at(x, y, z, { rx: -q() * 60, ry: q() * 90 }), 0.1 + q() * 0.04, M);
        else if (k < 0.5)
          A.goblet(
            S,
            q() < 0.5 ? at(x, y, z, { s: 0.6 }) : at(x, 0.05, z, { s: 0.6, rz: 80, ry: q() * 360 }),
            M,
            q() < 0.7 ? M.silver : M.gold
          );
        else if (k < 0.72) {
          const h = 0.06 + q() * 0.14;
          A.candle(S, [x, y, z], h, 0.018 + q() * 0.01, M);
          S.light([x, h + 0.06, z - 0.06], { R: 0.75, k: 0.75, hr: 0.2, halo: 0.8 });
        } else if (k < 0.86)
          A.coral(S, [x, 0, z + 0.06], 0.14 + q() * 0.12, [M.coral, M.coral2, M.coral3][(q() * 3) | 0], { depth: 3, r: 0.014, flat: 0.8 });
        else A.shell(S, at(x, y, z, { ry: q() * 360 }), 0.07, M.silver);
      }
      for (let i = 0; i < 9; i++) A.fork(S, [q() * P + d, 0.02, 0.1 - q() * 1.5], [q() - 0.5, 0, (q() - 0.5) * 1.2], 0.24 + q() * 0.06, M);
      for (let i = 0; i < 6; i++) A.weed(S, [q() * P + d, 0, 0.32], 0.14 + q() * 0.12, M.weed, { w: 0.018 });
      for (let i = 0; i < 3; i++) A.starfish(S, at(q() * P + d, 0.01, -0.1 - q() * 1.2, { ry: q() * 90 }), 0.08, M.coral2);
      for (let i = 0; i < 34; i++)
        V.kite(
          S,
          [q() * P + d, 0.03, 0.2 - q() * 2.4],
          unit([q() - 0.5, 0.05, q() - 0.5]),
          0.04 + q() * 0.04,
          0.035,
          M.petal,
          [0, 1, 0.01]
        );
    });
    // the film: long lights, the candles upside down
    const r = rnd(63),
      k = (w / P) * Math.sin((20 * Math.PI) / 180),
      put = (x, y, L, t, c, al) => {
        for (const e of [-w, 0, w]) S.flat(glow(x + e, y, L, t), c, al, { over: true });
      };
    for (let i = 0; i < 1500; i++) {
      const x = r() * w,
        y = 100 + r() * 345,
        v = wet((x / w) * P, -(y - 135) / k);
      if (v < 0.52) continue;
      put(
        x,
        y,
        14 + r() * 50,
        1 + r() * 3.4,
        r() < 0.42 ? "#27336f" : r() < 0.6 ? "#5a70b4" : "#b7caf0",
        (0.16 + r() * 0.3) * Math.min(1, (v - 0.52) * 9)
      );
    }
    for (const [x, y] of [
      [310, 206],
      [905, 178],
      [1390, 224],
      [1960, 190]
    ])
      for (let i = 0; i < 9; i++)
        put(
          x + (r() - 0.5) * 9,
          y + i * 7,
          20 * Math.sin(((i + 1) / 10) * Math.PI) + r() * 12,
          2.2,
          i < 3 ? "#fff0c4" : i < 6 ? "#ffc871" : "#f08a4a",
          0.75 - i * 0.05
        );
  });
  return S;
};
