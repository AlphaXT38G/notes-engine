// The bridge at the last lamp: an old bridge of stone over a wide river, its leaning houses, the town and its church in the mist. Arnaud's arena.
import { ramp, rnd, lerp, lerp3, add, sub, mul, clamp, unit, hex } from "./facets.mjs";
import { at, then, box, beam, tube, lathe, chunk, noise2, quad, cells } from "./shapes.mjs";
import * as V from "./plants.mjs";
import * as T from "./town.mjs";
import { Wet } from "./water.mjs";
import * as K from "./sky.mjs";
import { strip } from "./ground.mjs";

const M = {
  stone: { c: ramp("#232b4a", "#3f4c6b", "#65778f", "#98abb8", "#dbe4e4"), jit: 0.16 },
  stone2: { c: ramp("#1f2643", "#39415f", "#5d667e", "#8c95a4", "#cbcfcf"), jit: 0.18 },
  joint: { c: ramp("#11162c", "#1c233f", "#2d3754") },
  plaster: { c: ramp("#45425f", "#777082", "#ac9f9a", "#dccbb0", "#f8ecd0"), jit: 0.12 },
  rose: { c: ramp("#4a3654", "#805b6c", "#b7877f", "#e2b79c", "#f8dfc0"), jit: 0.12 },
  ochre: { c: ramp("#4a3c50", "#836455", "#bd9160", "#e6c07c", "#fae6ae"), jit: 0.12 },
  blue: { c: ramp("#2b3a5c", "#4c6482", "#7a96a8", "#aec5c8", "#e0ece4"), jit: 0.12 },
  stain: { c: ramp("#38395a", "#625f75", "#8f8689", "#bcab9c"), jit: 0.14 },
  wood: { c: ramp("#181328", "#2f2439", "#4f3944", "#775750", "#a98668"), jit: 0.18 },
  wood2: { c: ramp("#1e1930", "#3a2c3e", "#5f4547", "#8b6853", "#bd9a70"), jit: 0.2 },
  plank: { c: ramp("#2a2338", "#4d3b48", "#7b5c52", "#ab8660", "#d9b888"), jit: 0.2 },
  door: { c: ramp("#1c2a40", "#2c4a5c", "#477378", "#7ba79a"), jit: 0.14 },
  shutter: { c: ramp("#1d2f48", "#31566a", "#548388", "#8db5a4"), jit: 0.16 },
  slate: { c: ramp("#18213f", "#2b3c60", "#486283", "#7896ae", "#bfd6de"), jit: 0.2 },
  slate2: { c: ramp("#1b1f3e", "#30355a", "#4e577c", "#7c89a6", "#b9c6d4"), jit: 0.2 },
  ridge: { c: ramp("#232a48", "#3f4a6a", "#667694", "#9eb0c2") },
  moss: { c: ramp("#1c3040", "#30504e", "#50735a", "#82996c"), jit: 0.2 },
  brick: { c: ramp("#321c36", "#5f3545", "#93564f", "#c48662", "#e8bb8c"), jit: 0.22 },
  iron: { c: ramp("#0e1226", "#1d2440", "#37435f", "#6c7e94", "#b9c8d0"), jit: 0.14 },
  bronze: { c: ramp("#11283a", "#1f4c57", "#3c7a78", "#76b09a", "#c8e6c4"), jit: 0.18 },
  bronze2: { c: ramp("#0f2134", "#1a3f4e", "#326669", "#649a8a", "#a8d0b4"), jit: 0.18 },
  gold: { c: ramp("#5c3a34", "#a06c3c", "#dca64c", "#ffdc88", "#fff4cc"), jit: 0.2 },
  silver: { c: ramp("#33436a", "#6b82a2", "#aac0cc", "#eef6f2"), jit: 0.2 },
  cloth: { c: ramp("#4c4a68", "#857f8e", "#bdb1a8", "#e8dcc4"), jit: 0.12 },
  sail: { c: ramp("#3c3450", "#6b5a68", "#9c8478", "#cbb394"), jit: 0.14 },
  hat: { c: ramp("#141c3c", "#24335c", "#3f5684", "#7c96b4"), jit: 0.14 },
  trim: { c: ramp("#4a1830", "#8a2c3c", "#c85448", "#ee9468"), jit: 0.16 },
  bloom: { c: ramp("#6c1838", "#b03048", "#e8605a", "#ffb090"), jit: 0.18 },
  sign: { c: ramp("#14304e", "#1f4f70", "#33738c"), jit: 0.1 },
  sign2: { c: ramp("#122a48", "#1b4666", "#2c6880"), jit: 0.1 },
  rope: { c: ramp("#3a3048", "#6d5a5c", "#a48c70", "#d4bf92") },
  leaf: { c: ramp("#152c3c", "#265448", "#4d8052", "#93ae66"), jit: 0.2 },
  leaf2: { c: ramp("#3c2838", "#7c4a40", "#c07f48", "#eebc6a"), jit: 0.2 },
  pane: { c: ramp("#1a2748", "#2c4268", "#4c6c90", "#8fb4c8"), jit: 0.3 },
  pane2: { c: ramp("#16203e", "#243658", "#3b5679"), jit: 0.3 },
  lit: { c: ramp("#ffa53e", "#ffca6a", "#ffe9a8"), glow: 0.55 },
  lit2: { c: ramp("#f07f30", "#ffab4c", "#ffd27c"), glow: 0.5 },
  lit3: { c: ramp("#ffd888", "#fff0be", "#fffbe6"), glow: 0.7 },
  lamp: hex("#ffa650")
};
const GLASS = [
    { c: ramp("#ff9a3c", "#ffc860", "#ffeaa8"), glow: 0.6 },
    { c: ramp("#4a9ad0", "#88ccec", "#d4f2fa"), glow: 0.55 },
    { c: ramp("#e0486a", "#ff8c8c", "#ffd0c0"), glow: 0.55 },
    { c: ramp("#ffb648", "#ffdc80", "#fff4c8"), glow: 0.6 },
    { c: ramp("#8a5ad0", "#bc94ee", "#e8d4fc"), glow: 0.55 }
  ],
  WATER = {
    skin: { c: ramp("#26395c", "#34507a", "#48688e"), glow: 0.5, sliver: true },
    skin2: { c: ramp("#51708f", "#7291aa", "#94b0c0"), glow: 0.5, sliver: true },
    glint: { c: ramp("#a8c0cc", "#d2e2e4", "#f4faf2"), glow: 0.5, sliver: true },
    warm: { c: ramp("#d87a40", "#ffae5c", "#ffe0a0"), glow: 0.5, sliver: true }
  };
const N = noise2(63),
  EYE = 2.6,
  LIGHT = { sun: [-0.55, 0.62, -0.56], rimFrom: [0.5, 0.45, 0.74] },
  SEA = -3,
  EDGE = 25, // where the bridge ends, towards the river
  BANK = 132; // the other side of it

const sky = S => {
  const { h } = S,
    r = rnd(12);
  K.night(S, ["#1c2850", "#26355f", "#34486f", "#465e82", "#5d7896", "#7993a8", "#97adb8", "#b4c2c2"], {
    r,
    low: h * 0.72,
    n: 23,
    jag: 34
  });
  K.stars(S, 130, { r, low: h * 0.3, cs: ["#eef4ff", "#ffe6c8"] });
  // a thin moon, in the mist
  const [x, y, R] = [1196, 326, 47],
    n = 12;
  for (const [q, al] of [
    [3.6, 0.07],
    [2.4, 0.09],
    [1.6, 0.12]
  ])
    S.flat(K.ngon(x, y, R * q, 13, q), "#dce8ea", al);
  for (let i = 0; i < n; i++) {
    const p = (k, q) => {
      const a = -0.5 + (k / n) * Math.PI,
        [c, s] = [Math.cos(a - 1.2), Math.sin(a - 1.2)],
        w = Math.sin((k / n) * Math.PI);
      return [x + c * R - q * w * R * 0.46 * Math.cos(0.4), y + s * R + q * w * R * 0.46 * Math.sin(0.4) * -1];
    };
    S.flat([p(i, 0), p(i + 1, 0), p(i + 1, 1), p(i, 1)], i % 2 ? "#fff8e6" : "#f2f4ea", 1);
  }
  K.bands(S, 34, { r, y: [150, 520], l: [160, 520], t: [8, 26], cs: ["#5f7a98", "#7f98ae", "#425a80"], al: 0.26 });
  K.bands(S, 26, { r, y: [480, 760], l: [220, 620], t: [10, 34], cs: ["#b8c8ca", "#9cb2bc", "#d0d6cc"], al: 0.24 });
  // the hills
  for (const [Y, H, c, k] of [
    [700, 74, "#7f98aa", 1],
    [735, 60, "#6c879d", 2]
  ]) {
    const P = [[0, 800]];
    for (let i = 0; i <= 40; i++) P.push([(i / 40) * S.w, Y - H * N(i * 0.21 * k + k * 9, k) + (r() - 0.5) * 8]);
    for (let i = 1; i + 1 < P.length; i++) S.flat([P[i], P[i + 1], [P[i + 1][0], 800], [P[i][0], 800]], c, 0.9);
  }
  // crows
  for (const [a, b, s] of [
    [690, 262, 9],
    [742, 236, 7],
    [776, 286, 6],
    [1130, 214, 7],
    [1176, 246, 8],
    [628, 300, 6]
  ])
    for (const q of [-1, 1])
      S.flat(
        [
          [a, b],
          [a + q * s * 0.9, b - s * 0.7],
          [a + q * s * 2.1, b - s * 0.1],
          [a + q * s * 0.9, b - s * 0.2]
        ],
        "#1c2646",
        0.9
      );
};

export default () => {
  const S = new Wet({
    w: 2048,
    h: 1096,
    seed: 77,
    cam: { eye: [0, EYE, 0], at: [0, EYE, 10], fov: 40, sy: 190 },
    ...LIGHT,
    rim: 0.32,
    amb: 0.2,
    sky: 0.24,
    kd: 0.72,
    fog: { c: hex("#8aa4b8"), from: 26, to: 175, max: 0.72, pow: 0.75, low: 3, lowk: 0.18 }
  });
  S.on("back", () => {
    sky(S);
    // under the horizon: the river, very far
    S.flat(
      [
        [0, 738],
        [2048, 738],
        [2048, 1096],
        [0, 1096]
      ],
      "#4d6b8a"
    );
  });
  S.on("main", () => town(S));
  S.on("near", () => near(S));
  S.views = { near: { w: 2048, h: 1152, sy: 0 } };
  return S;
};

const FACES = [M.plaster, M.rose, M.ochre, M.blue, M.plaster];
const town = S => {
  const r = rnd(5),
    pick = () => FACES[(r() * FACES.length) | 0];
  // ── over there: the quay, two rows of houses, the church ──
  for (let i = 0; i < 46; i++) {
    const x = -104 + i * 4.6;
    box(S, at(x, 0, BANK), [0, SEA - 1, 0], [4.5, 0.6 + (i % 3) * 0.04, 3], i % 2 ? M.stone : M.stone2, { cut: 3, wob: 0.1 });
    if (i % 4 === 0) T.oil(S, at(x, 1.6, BANK + 0.4), 1.5, M, { R: 7, k: 0.8, hr: 2.6, halo: 0.55 });
  }
  for (let i = 0, x = -100; x < 100; i++) {
    const w = 5.4 + r() * 4,
      f = at(x + w / 2, 0.6, BANK + 3 + r() * 2, { ry: (r() - 0.5) * 12, rz: (r() - 0.5) * 3 });
    if (x + w < -21 || x > 14) T.far(S, f, w, 7, 5 + r() * 5, 4 + r() * 3, M, { m: pick(), r, puff: r() < 0.3 ? 1.3 : 0, lit: 0.5 });
    x += w + (r() < 0.2 ? 2 : 0.2);
  }
  for (let i = 0, x = -118; x < 118; i++) {
    const w = 6 + r() * 5;
    if (x + w < -24 || x > 24)
      T.far(S, at(x + w / 2, 3, BANK + 16 + r() * 6, { ry: (r() - 0.5) * 30 }), w, 8, 8 + r() * 6, 5 + r() * 3, M, {
        m: pick(),
        r,
        puff: r() < 0.35 ? 1.6 : 0,
        lit: 0.36
      });
    x += w;
  }
  T.church(S, at(-10, 0.6, BANK + 15, { ry: 33 }), M, { glass: GLASS, r, spire: 48 });
  // towers of the wall, a mill on its hill
  for (const [x, z, R, h] of [
    [41, BANK + 8, 4.4, 17],
    [54, BANK + 14, 3.4, 21],
    [-58, BANK + 12, 4, 20]
  ]) {
    lathe(
      S,
      at(x, 0, z),
      [
        [R, -3],
        [R * 0.96, h * 0.5],
        [R * 0.96, h],
        [R * 1.2, h + 0.6],
        [R * 1.2, h + 2]
      ],
      12,
      M.stone,
      { jag: 0.03 }
    );
    lathe(
      S,
      at(x, 0, z),
      [
        [R * 1.32, h + 2],
        [R * 0.7, h + 6],
        [0.05, h + 11.5]
      ],
      12,
      M.slate,
      { jag: 0.05 }
    );
    for (let i = 0; i < 4; i++)
      quad(
        S,
        ...[
          [-0.3, 0],
          [0.3, 0],
          [0.3, 1.5],
          [-0.3, 1.5]
        ].map(([a, b]) => [x + a + (i % 2) * 1.4 - 0.7, h * (0.24 + i * 0.2) + b, z - R * 1.02]),
        M.lit2
      );
  }
  // ── the next bridge up the river, with all that is built on it ──
  const B = T.arches(S, [-46, 66], [-14, BANK + 1], M, { n: 6, deck: 1.6, sea: SEA, wide: 7, pier: 2.4 });
  for (let x = 3; x < B.L - 4;) {
    const w = 4.6 + r() * 2.4;
    if (r() < 0.82)
      T.far(
        S,
        then(at(...B.P(x + w / 2, 1.7, -0.4)), at(0, 0, 0, { ry: -64, rz: (r() - 0.5) * 4 })),
        w,
        6,
        4.6 + r() * 4,
        3.4 + r() * 2,
        M,
        { m: pick(), r, puff: r() < 0.4 ? 0.9 : 0, lit: 0.6 }
      );
    else T.oil(S, at(...B.P(x + w / 2, 3.4, 0)), 1.2, M, { R: 7, k: 1, hr: 2.6, halo: 0.6 });
    x += w + 0.2;
  }
  // ── on the river ──
  T.barge(S, at(1.6, SEA, 47, { ry: 9 }), M, { L: 12, mast: 7.4, load: 5, r });
  T.barge(S, at(17, SEA, 63, { ry: -14 }), M, { L: 15, mast: 10, load: 7, r });
  T.barge(S, at(-11, SEA, 86, { ry: 24 }), M, { L: 13, mast: 8.6, load: 5, r });
  T.barge(S, at(9, SEA, 104, { ry: 4 }), M, { L: 14, mast: 9, load: 5, r });
  T.barge(S, at(30, SEA, 118, { ry: -8 }), M, { L: 15, mast: 11, load: 6, r });
  // ── our side of it ──
  street(S, r);
  T.house(S, at(-10.7, 0, 24.4, { ry: -13, rz: -2.2 }), M, {
    w: 5.2,
    d: 6,
    g: 2.5,
    floors: [2.25, 2.1],
    roof: 3.9,
    bays: ["/w\\", "ow|"],
    side: "xwx",
    doors: [0.76],
    shop: [0.1, 0.58],
    plaster: M.plaster,
    N,
    puff: 0.5,
    moss: M.moss
  });
  T.house(S, at(-16.9, 0, 21.8, { ry: -22, rz: 1.8 }), M, {
    w: 5.8,
    d: 6,
    g: 2.7,
    floors: [2.5, 2.3, 2.2],
    roof: 4.6,
    bays: ["w|w", "/ww\\", "xwx"],
    side: "|w/",
    doors: [0.5],
    plaster: M.blue,
    N,
    puff: 0
  });
  T.house(S, at(17.2, 0, 31.5, { ry: 8, rz: 2.4 }), M, {
    w: 6.2,
    d: 7,
    g: 3,
    floors: [2.7, 2.5, 2.4],
    roof: 4.8,
    bays: ["wxw", "/w\\", "w|w"],
    side: "xwx",
    plaster: M.ochre,
    N,
    puff: 0.7,
    moss: M.moss
  });
  T.house(S, at(12.3, 0, 23.6, { ry: 13, rz: 1.4 }), M, {
    w: 7.4,
    d: 6,
    g: 2.7,
    floors: [2.4],
    front: "eave",
    roof: 3.6,
    bays: ["w/w\\w"],
    side: "xwx",
    doors: [0.2],
    shop: [0.36, 0.9],
    plaster: M.rose,
    lit: 0.9,
    N,
    puff: 0.6,
    stack: [0.8, 0.62],
    moss: M.moss
  });
  // the sign of the tavern
  {
    const f = at(12.3, 0, 23.6, { ry: 13, rz: 1.4 }),
      [a, b] = [f([-3.4, 3.5, -0.35]), f([-3.5, 3.5, -1.8])];
    T.bracket(S, a, b, M, 0.07);
    T.sign(S, then(at(...lerp3(a, b, 0.62)), at(0, 0, 0, { ry: 62, rz: 4 })), 1.05, M);
    T.oil(S, then(f, at(-1.05, 2.05, -0.75)), 0.6, M, { R: 5, k: 0.9, hr: 1.4, halo: 0.6 });
  }
  T.lamppost(S, at(-6.6, 0, 23.6), M, { h: 3.5, s: 1.1, L: { R: 8, k: 1.1, hr: 2, halo: 0.7 } });
  T.lamppost(S, at(8, 0, 22.8), M, { h: 3.5, s: 1.1, L: { R: 8, k: 1.1, hr: 2, halo: 0.7 } });
  T.rider(S, at(5.1, 0, 24, { ry: 10 }), M, { h: 2.2 });
  // what waits to be taken on board
  for (const [k, x, y, z, a, s] of [
    [0, -8.3, 0, 21.8, 14, 1.05],
    [0, -9.4, 0, 21.4, -8, 0.95],
    [0, -8.8, 1, 21.6, 30, 0.8],
    [1, -7.2, 0, 22.2, 0, 1.05],
    [1, -7.5, 0, 21.2, 0, 0.95],
    [2, -6.6, 0, 21.4, 0, 1.1],
    [2, -5.9, 0, 21.9, 0, 0.95],
    [1, 9.4, 0, 21.2, 0, 1.05],
    [1, 10.3, 0, 21, 0, 1.05],
    [1, 9.85, 0.98, 21.1, 0, 0.95],
    [0, 12.2, 0, 20.8, 20, 0.95],
    [1, 13.2, 0, 20.6, 0, 1],
    [2, 11.3, 0, 20.7, 0, 1.1],
    [2, 7.1, 0, 21.8, 0, 1]
  ]) {
    const f = at(x, y, z, { ry: a });
    if (k === 0) T.crate(S, f, s, M);
    else if (k === 1) T.barrel(S, f, M, { s: s * 1.1 });
    else T.sack(S, f, s, M);
  }
  // ── the mist on the river ──
  for (let i = 0; i < 60; i++) {
    const z = 60 + r() * 72;
    S.light([(r() - 0.5) * z * 1.5, SEA + 1 + r() * 3.4, z], {
      k: 0,
      R: 0.1,
      c: hex(r() < 0.5 ? "#b9cbd0" : "#9db6c4"),
      hr: 5 + r() * 8,
      halo: 0.13
    });
  }
  S.mirror(SEA, { c: "#3a5878", keep: 0.5, low: 1000, only: t => t.a[2] > EDGE + 6 });
  S.skin(SEA, { n: 1500, top: 772, tall: 190, far: BANK - 1, dry: p => p[2] < EDGE + 2, path: 1196, wide: 50, M: WATER, r, high: 9 });
  // the street shines under the lamps
  S.skin(0.03, {
    n: 900,
    top: 878,
    tall: 120,
    far: EDGE - 0.8,
    dry: p => N(p[0] * 0.5 + 3, p[2] * 0.6) < 0.5,
    M: { ...WATER, skin: WATER.skin2, glint: WATER.warm },
    r,
    high: 5
  });
};
// the paving, the parapet and its landing
const street = (S, r) => {
  const s = 0.46;
  quad(S, [-24, -0.06, 14], [24, -0.06, 14], [24, -0.06, EDGE + 0.4], [-24, -0.06, EDGE + 0.4], M.joint);
  for (let j = 0; j < 22; j++)
    for (let i = -46; i < 46; i++) {
      const x = (i + (j % 2 ? 0.5 : 0) + (r() - 0.5) * 0.12) * s,
        z = 15 + j * s,
        y = () => 0.02 + r() * 0.035,
        g = 0.03,
        w = s * (0.94 + r() * 0.1);
      quad(
        S,
        [x + g, y(), z + g],
        [x + w - g, y(), z + g],
        [x + w - g, y(), z + s - g],
        [x + g, y(), z + s - g],
        r() < 0.4 ? M.stone2 : M.stone
      );
    }
  const side = (x0, x1) => {
    const P = (x, y, o) => [x, y, EDGE - o];
    box(S, p => p, [x0, 0, EDGE - 0.2], [x1, 0.2, EDGE + 0.24], M.stone, { cut: 9, wob: 0.02 });
    for (let x = x0 + 0.22; x < x1; x += 0.36)
      if (r() < 0.95)
        lathe(
          S,
          at(x, 0.2, EDGE),
          [
            [0.12, 0],
            [0.12, 0.05],
            [0.06, 0.1],
            [0.115, 0.24],
            [0.07, 0.38],
            [0.055, 0.46],
            [0.11, 0.52]
          ],
          7,
          r() < 0.4 ? M.stone2 : M.stone
        );
    box(S, p => p, [x0, 0.72, EDGE - 0.26], [x1, 0.92, EDGE + 0.3], M.stone2, { cut: 9, wob: 0.03 });
    for (let x = x0; x <= x1 + 0.01; x += (x1 - x0) / Math.max(1, Math.round((x1 - x0) / 2.4))) {
      box(S, at(x, 0, EDGE), [-0.3, 0, -0.32], [0.3, 1.02, 0.34], M.stone, { cut: 3, wob: 0.02 });
      box(S, at(x, 0, EDGE), [-0.38, 1.02, -0.4], [0.38, 1.14, 0.42], M.stone2, { cut: 2 });
    }
    for (let i = 0; i < 7; i++) V.tuft(S, P(lerp(x0, x1, r()), 0.03, 0.3), 0.2, M.moss, 6);
  };
  side(-24, -2.7);
  side(2.7, 24);
  // the two posts of the landing, their balls of stone, a chain
  for (const q of [-1, 1]) {
    const f = at(q * 2.7, 0, EDGE);
    box(S, f, [-0.4, 0, -0.42], [0.4, 1.3, 0.42], M.stone, { cut: 4, wob: 0.03 });
    box(S, f, [-0.5, 1.3, -0.52], [0.5, 1.44, 0.52], M.stone2, { cut: 3 });
    lathe(
      S,
      f,
      [
        [0.16, 1.44],
        [0.12, 1.54],
        [0.28, 1.68],
        [0.34, 1.86],
        [0.26, 2.06],
        [0.02, 2.18]
      ],
      10,
      M.stone,
      { jag: 0.03 }
    );
  }
  for (let i = 0; i < 22; i++) {
    const p = k => [lerp(-2.3, 2.3, k), 0.95 - 0.34 * 4 * k * (1 - k), EDGE - 0.3];
    tube(S, [p(i / 22), p((i + 0.7) / 22)], i % 2 ? 0.035 : 0.05, M.iron, { n: 4 });
  }
};

// ── near us: at the left the corner of a house, its window, the sign of an inn; at the right the last lamp ──
const near = S => {
  const r = rnd(31),
    Z = 3.6,
    F = S.h / 2 / Math.tan((20 * Math.PI) / 180),
    P = (px, py, z = 0) => [((px - 1024) / F) * Z, EYE - ((py - 576) / F) * Z, Z + z],
    k = F / Z,
    W = (x, y, o) => [(x - 1024) / k, EYE - (y - 576) / k, Z - o]; // a wall that faces us, in points of the picture
  // the floor over the street: timbers, plaster, a window that is lit
  const X1 = 318,
    Y1 = 336,
    m = v => v / k; // from points to metres
  const Q = (x, y, o) => [x, y, Z - o - 0.1];
  const [xa, xb] = [P(-40, 0)[0], P(X1, 0)[0]],
    U = (x, y, o) => Q((xa + xb) / 2 + x, y, o);
  T.timbered(S, U, xb - xa, [P(0, Y1)[1], P(0, -60)[1]], "xw/", M, {
    m: M.ochre,
    t: m(26),
    o: { shut: false, pots: false, light: { R: 1.6, k: 0.8, hr: 0.36, halo: 0.4 } }
  });
  // scale of the relief: the joists that carry it, and the brackets
  for (let i = 0; i < 6; i++) {
    const x = lerp(10, X1 - 14, i / 5);
    box(S, p => p, [P(x - 15, 0)[0], P(0, Y1 + 34)[1], Z - 0.24], [P(x + 15, 0)[0], P(0, Y1 + 2)[1], Z + 0.1], M.wood, { cut: 2 });
  }
  T.bar(S, Q, [xa, P(0, Y1 + 44)[1]], [xb + m(10), P(0, Y1 + 44)[1]], m(24), M.wood, { o: 0.05, from: -0.1, cut: 6 });
  // under it: a wall of stone, its corner post, a door that is ajar on the light
  T.masonry(S, (x, y, o) => [x, y, Z + 0.12 - o * 0.4], [xa, P(214, 0)[0]], [P(0, 1240)[1], P(0, Y1 + 54)[1]], M, {
    h: m(36),
    l: m(62),
    o: 0.03
  });
  T.bar(S, (x, y, o) => [x, y, Z + 0.1 - o], [P(214, 0)[0], P(0, 1240)[1]], [P(214, 0)[0], P(0, Y1 + 50)[1]], m(40), M.wood, {
    o: 0.12,
    cut: 9
  });
  beam(S, P(216, 560, -0.03), P(304, 384, -0.09), m(30), M.wood, { cut: 5 });
  // the ivy that has climbed there
  for (let i = 0; i < 150; i++) {
    const t = r(),
      y = 860 - t * 560,
      x = 150 + 40 * Math.sin(t * 7) + (r() - 0.5) * 90 * (1.1 - t * 0.6);
    V.leaf(
      S,
      P(x, y, -0.1 - r() * 0.05),
      unit([r() - 0.5, -0.5 - r() * 0.5, -0.5]),
      m(26 + r() * 14),
      m(20 + r() * 8),
      r() < 0.72 ? M.leaf : M.leaf2,
      { n: 3, droop: 0.4 }
    );
  }
  for (const a of [0, 2])
    tube(
      S,
      Array.from({ length: 12 }, (_, i) => P(150 + a * 16 + 40 * Math.sin((i / 11) * 7), 870 - (i / 11) * 570, -0.07)),
      0.006,
      M.wood,
      { n: 4 }
    );
  // the sign, on its iron
  T.bracket(S, P(X1 + 6, 188, -0.05), P(X1 + 178, 188, -0.16), M, 0.022);
  T.sign(S, at(...P(X1 + 98, 196, -0.12), { ry: -16, rz: 3 }), m(170), M);
  // slates over it all: the edge of the roof
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 12; i++) {
      const x = -60 + (i + (j % 2) * 0.5) * 40 + j * 4,
        y = 92 - j * 26;
      quad(
        S,
        P(x, y, -0.3 + j * 0.04),
        P(x + 38, y + (r() - 0.5) * 6, -0.3 + j * 0.04),
        P(x + 38, y - 40, -0.2 + j * 0.04),
        P(x, y - 40, -0.2 + j * 0.04),
        r() < 0.3 ? M.slate2 : M.slate
      );
    }
  // ── the lamp ──
  const lx = P(1800, 0)[0],
    f = at(lx, 0, Z - 0.05),
    Y = py => P(0, py)[1];
  lathe(
    S,
    f,
    [
      [0.12, Y(1240)],
      [0.12, Y(980)],
      [0.07, Y(930)],
      [0.075, Y(900)],
      [0.036, Y(872)],
      [0.032, Y(700)],
      [0.05, Y(694)],
      [0.05, Y(684)],
      [0.03, Y(676)],
      [0.026, Y(500)],
      [0.045, Y(490)],
      [0.045, Y(478)],
      [0.022, Y(466)],
      [0.026, Y(414)]
    ],
    12,
    M.iron
  );
  for (const s of [-1, 1]) {
    tube(
      S,
      V.smooth(
        [
          P(1800, 560, -0.05),
          P(1800 + s * 60, 540, -0.05),
          P(1800 + s * 84, 492, -0.05),
          P(1800 + s * 52, 456, -0.05),
          P(1800 + s * 30, 480, -0.05),
          P(1800 + s * 46, 500, -0.05)
        ],
        4
      ),
      0.0085,
      M.iron,
      { n: 6 }
    );
    for (let i = 0; i < 3; i++)
      V.leaf(S, P(1800 + s * (20 + i * 26), 552 - i * 10, -0.06), unit([s, 0.5 - i * 0.7, -0.2]), m(34), m(16), M.iron, { n: 3 });
  }
  T.oil(S, at(lx, Y(414), Z - 0.05), m(222), M, { R: 1.7, k: 1, hr: 0.5, halo: 0.8 });
  // the plane tree of the quay, over it all: autumn has left it a few leaves
  const end = (p, d, q) => {
    tube(S, [p, add(p, add(mul(d, m(60)), [(r() - 0.5) * m(30), -m(8), 0]))], k => q * 0.5 * (1.1 - k), M.wood, { n: 4, caps: false });
    for (let i = 0; i < 4 + r() * 4; i++) {
      const a = add(p, [(r() - 0.5) * m(70), (r() - 0.6) * m(50), (r() - 0.5) * 0.05]);
      V.leaf(S, a, unit([r() - 0.5, -0.7 - r() * 0.5, -0.4]), m(27 + r() * 13), m(21 + r() * 9), r() < 0.84 ? M.leaf2 : M.leaf, {
        n: 3,
        droop: 0.5
      });
      if (r() < 0.3) chunk(S, at(...add(a, [m(10), -m(40), 0])), [m(17), m(17), m(17)], M.wood2, { cuts: 9, foot: false });
    }
  };
  S.r = rnd(8);
  for (const [x, y, d, l, q, n] of [
    [2090, 130, [-1, 0.14, -0.1], 0.44, 0.036, 4],
    [2070, 40, [-1, -0.05, 0.05], 0.48, 0.03, 4],
    [1760, 20, [-1, -0.12, 0], 0.36, 0.02, 3]
  ])
    V.grow(S, P(x, y, 0.12), d, l, q, n, M.wood, end, { spread: 0.5, lift: -0.02 });
  // barrels at its foot
  T.barrel(S, at(P(1690, 0)[0], Y(1130), Z + 0.1), M, { s: m(300), h: 0.95 });
  T.barrel(S, at(P(1900, 0)[0], Y(1120), Z + 0.14), M, { s: m(330), h: 0.95 });
};

const apple = (S, f, s) => {
  lathe(
    S,
    f,
    [
      [s * 0.35, 0.02 * s],
      [s * 0.92, s * 0.5],
      [s, s],
      [s * 0.82, s * 1.5],
      [s * 0.35, s * 1.72],
      [0.001, s * 1.55]
    ],
    9,
    M.bloom,
    { jag: 0.05 }
  );
  tube(S, [f([0, s * 1.5, 0]), f([s * 0.2, s * 2.1, 0])], s * 0.08, M.wood, { n: 4 });
};
// ── the ground of the fight: worn paving, wet; the lamps are seen in it ──
export const ground = () => {
  const { S, P, w, thrice } = strip({ ...LIGHT, rim: 0.26, amb: 0.1, sky: 0.2, kd: 0.5 });
  S.on("ground", () => {
    const q0 = rnd(23),
      pts = [];
    // in rows, as a paviour lays them, smaller at the back
    for (let row = 0, z = 0.26; z > -3.2; row++) {
      const s = 0.2 + 0.035 * row,
        n = Math.round(P / (s * 1.45));
      for (let i = 0; i < n; i++) pts.push([((i + (row % 2) * 0.5 + (q0() - 0.5) * 0.22) / n) * P, z - (q0() - 0.5) * s * 0.16]);
      z -= s * 0.96;
    }
    const C = cells(pts, P, [0.4, -3.6], { gap: 0.026, round: 0.2, near: 1 }),
      wet = (x, z) => {
        const u = (((x % P) + P) % P) / P,
          f = v => N(v * 5.4 + 2.2, z * 1.4 + 5, 2);
        return lerp(f(u), f(u - 1), clamp((u - 0.7) / 0.3));
      };
    thrice((d, q) => {
      quad(S, [d, -0.05, 0.6], [d + P, -0.05, 0.6], [d + P, -0.05, -3.4], [d, -0.05, -3.4], M.joint);
      for (const { x, z, c } of C) {
        const v = wet(x, z),
          low = v > 0.55,
          t = low ? -0.03 : (q() - 0.4) * 0.024,
          m = q() < 0.42 ? M.stone2 : M.stone,
          n = c.length,
          mid = [x + (q() - 0.5) * 0.07, t + 0.018 + q() * 0.012, z + (q() - 0.5) * 0.05],
          rim = c.map(p => [p[0], t - 0.012, p[1]]),
          top = rim.map(p => add(lerp3(p, mid, 0.2 + q() * 0.1), [0, 0.02, 0])),
          G = p => [p[0] + d, p[1], p[2]];
        c.forEach((_, i) => {
          const j = (i + 1) % n;
          quad(S, G(rim[i]), G(rim[j]), G(top[j]), G(top[i]), m);
          S.tri(G(top[i]), G(top[j]), G(mid), m);
        });
        if (q() < 0.14) V.tuft(S, [c[0][0] + d, t, c[0][1]], 0.05 + q() * 0.05, M.moss, 5);
        else if (q() < 0.3) chunk(S, at(c[0][0] + d, t - 0.01, c[0][1], { ry: q() * 360 }), [0.09, 0.03, 0.06], M.moss, { cuts: 6, r: q });
      }
      // the kerb behind, and what the day has left against it
      for (let i = 0; i < 8; i++)
        box(
          S,
          at(d, 0, 0),
          [(i / 8) * P + 0.012, -0.05, 0.27],
          [((i + 1) / 8) * P - 0.012, 0.075 + q() * 0.02, 0.42],
          i % 2 ? M.stone : M.stone2,
          { cut: 3, wob: 0.012 }
        );
      for (let i = 0; i < 26; i++) {
        const x = ((i + q() * 0.7) / 26) * P + d,
          z = 0.12 + q() * 0.12,
          k = q();
        if (k < 0.16)
          lathe(
            S,
            at(x, 0.04, z, { rz: 88, ry: q() * 360 }),
            [
              [0.035, 0],
              [0.04, 0.01],
              [0.04, 0.13],
              [0.014, 0.18],
              [0.014, 0.23],
              [0.02, 0.235]
            ],
            8,
            M.door
          );
        else if (k < 0.3)
          lathe(
            S,
            at(x, 0, z),
            [
              [0.045, 0],
              [0.05, 0.02],
              [0.044, 0.1],
              [0.05, 0.12],
              [0.035, 0.115]
            ],
            9,
            q() < 0.5 ? M.silver : M.plank
          );
        else if (k < 0.5)
          for (let j = 0; j < 5; j++)
            V.leaf(S, [x + (q() - 0.5) * 0.24, 0.02, z + (q() - 0.5) * 0.14], unit([q() - 0.5, 0.25, q() - 0.5]), 0.08, 0.055, M.leaf2, {
              n: 3
            });
        else if (k < 0.62) chunk(S, at(x, -0.01, z + 0.05, { ry: q() * 360 }), [0.2, 0.1, 0.14], M.stone, { cuts: 10, r: q });
        else if (k < 0.72) for (let j = 0; j < 3; j++) apple(S, at(x + j * 0.085, 0, z - (j % 2) * 0.05, { rz: q() * 40 - 20 }), 0.042);
        else if (k < 0.86) V.tuft(S, [x, 0, 0.24], 0.11 + q() * 0.06, M.moss, 8);
      }
      // a coil of rope, a hat that has lost its owner, cards, a glove of leaves
      for (let i = 0; i < 4; i++)
        tube(
          S,
          Array.from({ length: 15 }, (_, j) => [
            P * 0.31 + d + Math.cos(j * 0.4488) * (0.17 - i * 0.012),
            0.025 + i * 0.034,
            0.16 + Math.sin(j * 0.4488) * (0.13 - i * 0.01)
          ]),
          0.021,
          M.rope,
          { n: 5 }
        );
      const f = at(P * 0.77 + d, 0.01, 0.12, { rz: 8, ry: 20 });
      lathe(
        S,
        f,
        [
          [0.09, 0],
          [0.23, 0.02],
          [0.24, 0.035],
          [0.1, 0.025],
          [0.095, 0.1],
          [0.07, 0.13],
          [0.001, 0.125]
        ],
        12,
        M.hat
      );
      lathe(
        S,
        f,
        [
          [0.101, 0.026],
          [0.1, 0.05]
        ],
        12,
        M.gold
      );
      for (let i = 0; i < 3; i++)
        V.leaf(S, f([-0.08, 0.06, -0.06]), unit([-0.6 - i * 0.2, 0.9 - i * 0.3, -0.3]), 0.26, 0.09, M.cloth, { n: 5, droop: 1 });
      for (let i = 0; i < 5; i++) {
        const g = at(P * 0.545 + d + i * 0.075, 0.035, -0.32 - (i % 3) * 0.06, { ry: q() * 180, rx: (q() - 0.5) * 12 });
        quad(S, g([-0.035, 0, -0.05]), g([0.035, 0, -0.05]), g([0.035, 0, 0.05]), g([-0.035, 0, 0.05]), M.cloth);
        V.kite(S, g([0, 0.004, -0.02]), [0, 0, 1], 0.045, 0.03, i % 2 ? M.bloom : M.joint, [0, 1, 0.01]);
      }
      for (let i = 0; i < 26; i++)
        V.leaf(S, [q() * P + d, 0.035, -q() * 2.6], unit([q() - 0.5, 0.12, q() - 0.5]), 0.07 + q() * 0.04, 0.05, M.leaf2, { n: 3 });
    });
    // the water that stands between the stones: the mist in it, and the lamps, long and broken
    const r = rnd(29),
      k = (w / P) * Math.sin((20 * Math.PI) / 180),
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
    for (let i = 0; i < 2300; i++) {
      const x = r() * w,
        y = 122 + r() * 325,
        v = wet((x / w) * P, -(y - 135) / k);
      if (v < 0.53) continue;
      put(
        x,
        y,
        10 + r() * 38,
        0.9 + r() * 2.6,
        r() < 0.4 ? "#2c4468" : r() < 0.6 ? "#6f90a8" : "#c4d8dc",
        (0.2 + r() * 0.36) * Math.min(1, (v - 0.53) * 10)
      );
    }
    for (const [x, W] of [
      [430, 1],
      [1210, 0.8],
      [1850, 1]
    ])
      for (let i = 0; i < 34; i++) {
        const y = 128 + i * 6.4 + r() * 3;
        put(
          x + (r() - 0.5) * 26 * W,
          y,
          (12 + r() * 26) * W * (1 - i / 60),
          1 + r() * 1.8,
          r() < 0.3 ? "#fff0c0" : r() < 0.6 ? "#ffc070" : "#e8874a",
          0.62 * (1 - i / 36)
        );
      }
  });
  return S;
};
