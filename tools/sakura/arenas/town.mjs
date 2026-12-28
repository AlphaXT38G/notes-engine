// What the old town on the river is made of (bridge.mjs), in facets: leaning houses, a church, bridges with arches, barges, lamps, a king on his horse.
//   A wall is a function P(across, up, out) that puts a point of it: the same windows and timbers go on any wall.
import { add, sub, mul, lerp, lerp3, clamp, unit, hex } from "./facets.mjs";
import { at, then, box, beam, tube, lathe, chunk, quad, gable, curve } from "./shapes.mjs";
import * as V from "./plants.mjs";
import { rose, outline, ogive } from "./manor.mjs";

// ── walls ──
// a flat piece of wood on a wall, from a to b [across, up]
export const bar = (S, P, a, b, w, m, { o = 0.09, cut = 2, from = 0 } = {}) => {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]],
    l = Math.hypot(dx, dy) || 1,
    [nx, ny] = [(-dy / l) * (w / 2), (dx / l) * (w / 2)],
    at_ = (k, s, q) => P(lerp(a[0], b[0], k) + nx * s, lerp(a[1], b[1], k) + ny * s, q);
  for (let i = 0; i < cut; i++) {
    const [u, v] = [i / cut, (i + 1) / cut];
    quad(S, at_(u, -1, o), at_(v, -1, o), at_(v, 1, o), at_(u, 1, o), m);
    for (const s of [-1, 1]) quad(S, at_(u, s, from), at_(v, s, from), at_(v, s, o), at_(u, s, o), m);
  }
};
// blocks in courses, their joints dark
export const masonry = (
  S,
  P,
  [x0, x1],
  [y0, y1],
  M,
  { h = 0.36, l = 0.7, m = M.stone, m2 = M.stone2, o = 0.05, hole = () => false } = {}
) => {
  quad(S, P(x0, y0, 0), P(x1, y0, 0), P(x1, y1, 0), P(x0, y1, 0), M.joint);
  const rows = Math.max(1, Math.round((y1 - y0) / h)),
    H = (y1 - y0) / rows,
    g = 0.022;
  for (let j = 0; j < rows; j++) {
    const n = Math.max(1, Math.round((x1 - x0) / l)),
      L = (x1 - x0) / n;
    for (let i = j % 2 ? -0.5 : 0; i < n; i++) {
      const a = Math.max(x0, x0 + i * L + g),
        b = Math.min(x1, x0 + (i + 1) * L - g),
        y = y0 + j * H;
      if (b - a < 0.05 || hole((a + b) / 2, y + H / 2)) continue;
      const q = o * (0.4 + S.r() * 1.2),
        c = [
          [a, y + g],
          [b, y + g],
          [b, y + H - g],
          [a, y + H - g]
        ].map(([x, v]) => P(x, v, q * (0.7 + S.r() * 0.6)));
      quad(S, ...c, S.r() < 0.34 ? m2 : m);
      quad(S, c[3], c[2], P(b, y + H - g, 0), P(a, y + H - g, 0), m);
    }
  }
};
// a leaded window. lit: how bright, 0 none; shut: its shutters; pots: flowers under it
export const window_ = (S, P, x, y, w, h, M, { lit = 1, shut = true, pots = false, nx = 3, ny = 4, light, wood = M.wood } = {}) => {
  const X = k => x + (k - 0.5) * w,
    Y = k => y + k * h,
    glass = lit ? [M.lit, M.lit2, M.lit3] : [M.pane, M.pane2],
    g = 0.016;
  quad(S, P(X(0), Y(0), 0.01), P(X(1), Y(0), 0.01), P(X(1), Y(1), 0.01), P(X(0), Y(1), 0.01), M.joint);
  for (let i = 0; i < nx * 2; i++)
    for (let j = 0; j < ny; j++) {
      // each pane a lozenge cut in two lights
      const [a, b] = [X(i / (nx * 2)) + g, X((i + 1) / (nx * 2)) - g],
        [c, d] = [Y(j / ny) + g, Y((j + 1) / ny) - g],
        q = () => glass[Math.min(glass.length - 1, (S.r() * S.r() * glass.length * 1.3) | 0)];
      S.tri(P(a, c, 0.03), P(b, c, 0.03), P((i + j) % 2 ? a : b, d, 0.03), q());
      S.tri(P(a, d, 0.03), P(b, d, 0.03), P((i + j) % 2 ? b : a, c, 0.03), q());
    }
  for (const k of [0, 0.5, 1]) bar(S, P, [X(k), Y(0)], [X(k), Y(1)], k === 0.5 ? 0.07 : 0.11, wood, { o: 0.12 });
  for (const k of [0, 0.66, 1]) bar(S, P, [X(0), Y(k)], [X(1), Y(k)], k === 0.66 ? 0.06 : 0.11, wood, { o: 0.12 });
  bar(S, P, [X(-0.12), Y(0) - 0.08], [X(1.12), Y(0) - 0.08], 0.1, wood, { o: 0.24 });
  if (shut)
    for (const s of [-1, 1]) {
      const e = s < 0 ? X(0) - 0.07 : X(1) + 0.07,
        W = w * 0.46,
        F = (k, v) => P(e + s * W * k, Y(v), 0.08 + 0.12 * k);
      for (let i = 0; i < 3; i++)
        quad(S, F(i / 3 + 0.01, 0), F((i + 1) / 3 - 0.01, 0), F((i + 1) / 3 - 0.01, 1), F(i / 3 + 0.01, 1), M.shutter);
      for (const v of [0.18, 0.8])
        quad(
          S,
          add(F(0, v), [0, 0, -0.03]),
          add(F(1, v), [0, 0, -0.03]),
          add(F(1, v + 0.07), [0, 0, -0.03]),
          add(F(0, v + 0.07), [0, 0, -0.03]),
          M.iron
        );
    }
  if (pots) {
    const Q = (k, v, o) => P(X(k), Y(0) - 0.1 + v, o);
    quad(S, Q(0, -0.18, 0.34), Q(1, -0.18, 0.34), Q(1, 0.04, 0.38), Q(0, 0.04, 0.38), wood);
    for (const k of [0, 1]) quad(S, Q(k, -0.18, 0.1), Q(k, -0.18, 0.34), Q(k, 0.04, 0.38), Q(k, 0.04, 0.1), wood);
    for (let i = 0; i < 26; i++) {
      const p = Q(S.r(), 0.02 + S.r() * 0.2, 0.2 + S.r() * 0.24);
      V.kite(S, p, unit([S.r() - 0.5, S.r() - 0.35, -0.6]), 0.16, 0.1, S.r() < 0.4 ? M.bloom : M.leaf);
    }
  }
  if (lit && light !== 0)
    S.light(P(x, y + h * 0.5, 0.5), { R: 2.6 + w, k: 0.5 * lit, hr: 0.9 + w * 0.5, halo: 0.22 * lit, c: M.lamp, ...light });
};
// plaster between timbers: n bays; what: for each bay, "w" a window, "x" "/" "\\" "|" how it is braced
export const timbered = (S, P, W, [y0, y1], what, M, { m = M.plaster, t = 0.17, lit = () => 1, o = {} } = {}) => {
  const n = what.length,
    X = i => (i / n - 0.5) * W,
    H = y1 - y0;
  for (let i = 0; i < n * 2; i++)
    for (let j = 0; j < 3; j++) {
      const p = (a, b) => P(X(a / 2), lerp(y0, y1, b / 3), 0);
      quad(S, p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1), S.r() < 0.16 ? M.stain : m);
    }
  [...what].forEach((k, i) => {
    const [a, b] = [X(i), X(i + 1)],
      c = (a + b) / 2;
    if (k === "w") {
      const w = (b - a) * 0.62;
      window_(S, P, c, y0 + H * 0.3, w, H * 0.54, M, { lit: lit(i), shut: (b - a) * 0.38 > 0.4 && S.r() < 0.5, pots: S.r() < 0.4, ...o });
      bar(S, P, [a, y0 + H * 0.26], [b, y0 + H * 0.26], t * 0.8, M.wood);
      for (const q of [0.33, 0.66]) bar(S, P, [lerp(a, b, q), y0], [lerp(a, b, q), y0 + H * 0.26], t * 0.7, M.wood);
      return;
    }
    if (k === "x" || k === "/") bar(S, P, [a, y0], [b, y1], t * 0.9, M.wood, { o: 0.07 });
    if (k === "x" || k === "\\") bar(S, P, [a, y1], [b, y0], t * 0.9, M.wood, { o: 0.075 });
    if (k !== "x") bar(S, P, [a, y0 + H * 0.52], [b, y0 + H * 0.52], t * 0.8, M.wood, { o: 0.08 });
    if (k === "|") bar(S, P, [c, y0], [c, y1], t * 0.8, M.wood);
    if (k === "o") {
      // a lozenge in the middle
      const y = y0 + H * 0.5,
        q = (b - a) * 0.4;
      [
        [-q, 0],
        [0, q],
        [q, 0],
        [0, -q]
      ].forEach((p, j, L) => {
        const e = L[(j + 1) % 4];
        bar(S, P, [c + p[0], y + p[1]], [c + e[0], y + e[1]], t * 0.6, M.wood, { o: 0.1 });
      });
    }
  });
  for (let i = 0; i <= n; i++) bar(S, P, [X(i), y0], [X(i), y1], t, M.wood, { o: 0.11 });
  for (const y of [y0, y1]) bar(S, P, [-W / 2 - t / 2, y], [W / 2 + t / 2, y], t * 1.25, M.wood, { o: 0.14, cut: n });
};
export const door = (S, P, x, y, w, h, M, { lit = 0 } = {}) => {
  const Q = outline(w / 2, 0, h * 0.72, h, 4).map(p => P(x + p[0], y + p[1], 0.03));
  S.face(Q, lit ? M.lit2 : M.joint);
  const n = 5;
  for (let i = 0; i < n; i++) {
    const X = k => x - w / 2 + (w * k) / n,
      top = k => h * 0.72 + h * 0.28 * ogive((k / n) * 2 - 1);
    quad(
      S,
      P(X(i) + 0.012, y, 0.06),
      P(X(i + 1) - 0.012, y, 0.06),
      P(X(i + 1) - 0.012, y + top(i + 1), 0.06),
      P(X(i) + 0.012, y + top(i), 0.06),
      M.door
    );
  }
  for (const k of [0.2, 0.62]) bar(S, P, [x - w / 2, y + h * k], [x + w * 0.34, y + h * k], 0.06, M.iron, { o: 0.09 });
  const O = outline(w / 2 + 0.08, 0, h * 0.72, h + 0.1, 4);
  for (let i = 0; i + 1 < O.length; i++)
    bar(S, P, [x + O[i][0], y + O[i][1]], [x + O[i + 1][0], y + O[i + 1][1]], 0.17, M.stone, { o: 0.14, cut: 1 });
};
export const smoke = (S, p, s, { n = 12, c = "#b6c2cc", wind = [0.55, 1, 0.1], al = 0.46, r = S.r } = {}) => {
  let q = p;
  for (let i = 0; i < n; i++) {
    const k = i / n;
    S.light(q, { k: 0, R: 0.1, c: hex(c), hr: s * (0.5 + k * 2.2), halo: al * (1 - k * 0.85) });
    q = add(q, [s * (wind[0] * (0.4 + k * 1.6) + (r() - 0.5) * 0.5), s * wind[1] * (0.9 - k * 0.3), s * wind[2]]);
  }
};
export const chimney = (S, f, [w, h, d], M, { puff = 0.5, pots = 2 } = {}) => {
  const n = Math.max(3, Math.round(h / 0.22));
  for (let j = 0; j < n; j++)
    box(
      S,
      f,
      [-w / 2 - (j % 2) * 0.015, (j / n) * h, -d / 2 - (j % 2) * 0.015],
      [w / 2 + (j % 2) * 0.015, ((j + 0.92) / n) * h, d / 2],
      M.brick,
      { cut: 3 }
    );
  box(S, f, [-w / 2 - 0.1, h, -d / 2 - 0.1], [w / 2 + 0.1, h + 0.13, d / 2 + 0.1], M.stone, { cut: 3 });
  for (let i = 0; i < pots; i++)
    lathe(
      S,
      then(f, at(pots > 1 ? (i / (pots - 1) - 0.5) * w * 0.6 : 0, h + 0.13, 0)),
      [
        [0.12, 0],
        [0.1, 0.28],
        [0.13, 0.3],
        [0.13, 0.36]
      ],
      7,
      M.brick
    );
  if (puff) smoke(S, f([0, h + 0.7, 0]), puff);
};

// a house of the bridge: a floor of stone, floors of timber that go out one over the other, a steep roof of slates
export const house = (
  S,
  f,
  M,
  {
    w = 5,
    d = 6,
    g = 2.7,
    floors = [2.5, 2.3],
    jet = 0.34,
    roof = 4.4,
    front = "gable",
    bays = ["w/w\\"],
    side = "x|",
    plaster = M.plaster,
    lit = 0.7,
    shop,
    doors = [0.24],
    N,
    puff = 0.5,
    moss,
    sides = [-1, 1],
    stack = [0.24, 0.6],
    back = false
  } = {}
) => {
  const glow = () => (S.r() < lit ? 1 : 0),
    walls = [
      [w, (o0, w0) => (x, y, o) => f([x, y, -o0 - o]), 1],
      ...sides.map(s => [d, (o0, w0) => (x, y, o) => f([s * (w / 2 + w0 + o), y, (x / d + 0.5) * (d + o0) - o0]), 0])
    ];
  if (back) box(S, f, [-w / 2 + 0.1, -4, 0.1], [w / 2 - 0.1, g, d], M.stone2);
  // the ground floor: its openings first, the stones around them
  for (const [W, at_, isFront] of walls) {
    const P = at_(0, 0),
      [a, b] = (shop || [0, 0]).map(k => (k - 0.5) * W),
      little = [-0.25, 0.22].map(k => k * W),
      hole = (x, v) =>
        isFront
          ? doors.some(k => Math.abs(x - (k - 0.5) * W) < 0.62 && v < 2.1) ||
            (x > a - 0.12 && x < b + 0.12 && v > 0.62 && v < 0.82 + g * 0.52)
          : little.some(k => Math.abs(x - k) < 0.42 && v > 0.9 && v < 2);
    masonry(S, P, [-W / 2, W / 2], [-0.2, g], M, { h: 0.34, l: 0.62, hole });
    if (isFront) {
      for (const k of doors) door(S, P, (k - 0.5) * W, 0, 1.05, 2.15, M);
      if (shop) {
        const light = { R: 5, k: 0.8, hr: 1.8, halo: 0.3 };
        window_(S, P, (a + b) / 2, 0.75, b - a, g * 0.52, M, { lit: 1, shut: false, nx: 5, ny: 5, light });
        bar(S, P, [a - 0.1, 0.6], [b + 0.1, 0.6], 0.16, M.wood, { o: 0.5 });
        bar(S, P, [a - 0.15, 0.86 + g * 0.52], [b + 0.15, 0.86 + g * 0.52], 0.2, M.wood, { o: 0.2, cut: 4 });
      }
    } else for (const k of little) window_(S, P, k, 1, 0.7, 0.95, M, { lit: glow(), shut: false, nx: 2, ny: 3 });
  }
  let y = g,
    o0 = 0;
  floors.forEach((h, i) => {
    o0 += jet;
    const w0 = i * 0.04;
    // the ends of the joists that hold it, and their brackets
    const n = Math.round(w / 0.55);
    for (let k = 0; k <= n; k++) {
      const x = lerp(-w / 2 + 0.1, w / 2 - 0.1, k / n);
      box(S, f, [x - 0.08, y - 0.17, -o0 - 0.12], [x + 0.08, y + 0.02, -o0 + jet + 0.05], M.wood, { cut: 2 });
      if (k % 3 === 0) beam(S, f([x, y - 0.62, -o0 + jet]), f([x, y - 0.12, -o0 - 0.02]), 0.13, M.wood, { cut: 2 });
    }
    quad(
      S,
      f([-w / 2, y - 0.02, -o0]),
      f([w / 2, y - 0.02, -o0]),
      f([w / 2, y - 0.02, -o0 + jet]),
      f([-w / 2, y - 0.02, -o0 + jet]),
      M.joint
    );
    for (const [W, at_, isFront] of walls)
      timbered(S, at_(o0, w0), W, [y, y + h], isFront ? bays[i % bays.length] : side, M, { m: plaster, lit: glow });
    y += h;
  });
  // the roof
  const e = 0.42,
    zc = (d - o0) / 2,
    D = d + o0,
    slate = {
      rows: Math.round((roof * 1.25) / 0.3),
      m: M.slate,
      m2: M.slate2,
      moss,
      N,
      sag: 0.94,
      lap: 0.05,
      rag: 0.4,
      ends: false,
      ridge: M.ridge
    };
  if (front === "gable") {
    gable(S, then(f, at(0, 0, zc, { ry: 90 })), {
      ...slate,
      w: D + e * 2,
      d: w + e * 2,
      y0: y - 0.3,
      y1: y + roof,
      cols: Math.round((D + 1) / 0.3)
    });
    const P = (x, v, o) => f([x, v, -o0 - o]),
      T = k => [(w / 2) * (1 - k), y + roof * k * 0.97];
    for (let j = 0; j < 7; j++)
      for (const s of [-1, 1]) {
        const [a, b] = [T(j / 7), T((j + 1) / 7)];
        quad(S, P(0, a[1], 0), P(s * a[0], a[1], 0), P(s * b[0], b[1], 0), P(0, b[1], 0), S.r() < 0.2 ? M.stain : plaster);
      }
    bar(S, P, [0, y], [0, y + roof * 0.95], 0.17, M.wood, { o: 0.12, cut: 4 });
    for (const k of [0.32, 0.62]) bar(S, P, [-T(k)[0], T(k)[1]], [T(k)[0], T(k)[1]], 0.15, M.wood, { o: 0.1, cut: 3 });
    for (const s of [-1, 1]) {
      bar(S, P, [s * w * 0.42, y], [s * w * 0.12, y + roof * 0.62], 0.13, M.wood, { o: 0.08 });
      bar(S, P, [s * w * 0.12, y], [s * w * 0.33, y + roof * 0.32], 0.13, M.wood, { o: 0.09 });
      bar(S, P, [s * (w / 2 + e), y - 0.34], [0, y + roof + 0.02], 0.26, M.wood, { o: e + 0.06, from: e - 0.06, cut: 7 });
    }
    window_(S, P, 0, y + roof * 0.36, w * 0.17, roof * 0.2, M, { lit: glow(), shut: false, nx: 2, ny: 3 });
    tube(S, [f([0, y + roof, -o0 - e]), f([0, y + roof + 0.9, -o0 - e])], 0.03, M.iron, { n: 5 });
    chunk(S, then(f, at(0, y + roof + 0.4, -o0 - e)), [0.16, 0.18, 0.16], M.iron, { cuts: 6 });
  } else {
    gable(S, then(f, at(0, 0, zc)), {
      ...slate,
      w: w + e * 1.4,
      d: D + e * 2,
      y0: y - 0.3,
      y1: y + roof,
      cols: Math.round((w + 1) / 0.3),
      ends: true,
      mEnd: plaster
    });
    // dormers in the slope
    const n = Math.max(1, Math.round(w / 2.4));
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n - 0.5) * w * 0.9,
        y1 = y + roof * 0.12,
        z = -o0 + (D / 2) * 0.1,
        q = 0.62,
        P = (a, v, o) => f([x + a, v, z - o]);
      for (const s of [-1, 1]) quad(S, P(s * q, y1, 0), P(s * q, y1, -1.8), P(s * q, y1 + 1.15, -1.8), P(s * q, y1 + 1.15, 0), M.slate2);
      quad(S, P(-q, y1, 0), P(q, y1, 0), P(q, y1 + 1.15, 0), P(-q, y1 + 1.15, 0), plaster);
      S.tri(P(-q, y1 + 1.15, 0), P(q, y1 + 1.15, 0), P(0, y1 + 1.95, 0), plaster);
      window_(S, P, 0, y1 + 0.14, 0.72, 0.9, M, { lit: glow(), shut: false, nx: 2, ny: 3 });
      gable(S, then(f, at(x, 0, z + 0.8, { ry: 90 })), {
        w: 2.3,
        d: q * 2 + 0.5,
        y0: y1 + 1,
        y1: y1 + 2.05,
        rows: 5,
        cols: 8,
        m: M.slate,
        m2: M.slate2,
        lap: 0.04,
        ends: false,
        ridge: M.ridge
      });
      for (const s of [-1, 1]) bar(S, P, [s * (q + 0.22), y1 + 1], [0, y1 + 2.05], 0.13, M.wood, { o: 0.4, from: 0.3, cut: 2 });
    }
  }
  if (stack) chimney(S, then(f, at((stack[0] - 0.5) * w, y + roof * 0.45, d * stack[1])), [0.95, roof * 0.55 + 1, 0.7], M, { puff });
  return { y, o0 };
};
// a house far away: what it looks like and no more
export const far = (S, f, w, d, h, roof, M, { lit = 0.5, m = M.plaster, front = S.r() < 0.6, puff = 0, r = S.r } = {}) => {
  box(S, f, [-w / 2, -3, 0], [w / 2, h, d], m, { cut: 5 });
  const n = Math.max(2, Math.round(w / 1.6)),
    fl = Math.max(1, Math.round(h / 2.7)),
    P = (x, y, o) => f([x, y, -o]);
  for (let j = 0; j < fl; j++) {
    bar(S, P, [-w / 2, ((j + 1) / fl) * h], [w / 2, ((j + 1) / fl) * h], 0.24, M.wood, { o: 0.14, cut: 1 });
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n - 0.5) * w,
        y = ((j + 0.28) / fl) * h,
        c = r() < lit ? (r() < 0.5 ? M.lit : M.lit2) : M.pane;
      for (const s of [-1, 1])
        quad(
          S,
          P(x + s * 0.24 - 0.2, y, 0.1),
          P(x + s * 0.24 + 0.2, y, 0.1),
          P(x + s * 0.24 + 0.2, y + 1.3, 0.1),
          P(x + s * 0.24 - 0.2, y + 1.3, 0.1),
          c
        );
      bar(S, P, [((i + 1) / n - 0.5) * w, (j / fl) * h], [((i + 1) / n - 0.5) * w, ((j + 1) / fl) * h], 0.2, M.wood, { o: 0.12, cut: 1 });
      if (r() < 0.4)
        bar(S, P, [(i / n - 0.5) * w, (j / fl) * h], [((i + 1) / n - 0.5) * w, ((j + 0.28) / fl) * h], 0.16, M.wood, { o: 0.1, cut: 1 });
    }
  }
  const s = { rows: 7, m: M.slate, m2: M.slate2, lap: 0.12, y0: h - 0.3, y1: h + roof, ends: !front, mEnd: m, ridge: M.ridge };
  if (front) {
    gable(S, then(f, at(0, 0, d / 2, { ry: 90 })), { ...s, w: d + 1, d: w + 1, cols: Math.round(d / 0.9) });
    S.tri(P(-w / 2, h, 0.02), P(w / 2, h, 0.02), P(0, h + roof * 0.96, 0.02), m);
    for (const q of [-1, 1]) bar(S, P, [(q * (w + 1)) / 2, h - 0.3], [0, h + roof], 0.34, M.wood, { o: 0.5, from: 0.3, cut: 2 });
    bar(S, P, [0, h], [0, h + roof * 0.9], 0.22, M.wood, { o: 0.1, cut: 1 });
  } else gable(S, then(f, at(0, 0, d / 2)), { ...s, w: w + 0.7, d: d + 1, cols: Math.round(w / 0.8) });
  const c = then(f, at((r() - 0.5) * w * 0.6, h + roof * 0.3, d * 0.5));
  box(S, c, [-0.5, 0, -0.4], [0.5, roof * 0.7 + 1.2, 0.4], M.brick, { cut: 3 });
  if (puff) smoke(S, c([0, roof * 0.7 + 2, 0]), puff);
};

// ── the church: its two towers, its rose, the spire over the crossing, the arches that hold the nave ──
export const church = (S, f, M, { w = 20, tower = 26, nave = 44, spire = 47, glass, r = S.r } = {}) => {
  const lancet = (P, x, y, a, h, m, d = 0.12) => {
      S.face(
        outline(a, 0, h * 0.66, h, 4).map(p => P(x + p[0], y + p[1], d)),
        m
      );
      const O = outline(a * 1.25, 0, h * 0.66, h * 1.06, 4);
      for (let i = 0; i + 1 < O.length; i++)
        bar(S, P, [x + O[i][0], y + O[i][1]], [x + O[i + 1][0], y + O[i + 1][1]], 0.22, M.stone, { o: 0.3, cut: 1 });
      bar(S, P, [x, y], [x, y + h * 0.9], 0.14, M.stone, { o: 0.2, cut: 1 });
    },
    pinnacle = (p, s) => {
      const g = then(f, at(...p));
      box(S, g, [-0.34 * s, -1.6 * s, -0.34 * s], [0.34 * s, 0, 0.34 * s], M.stone, { cut: 3 });
      lathe(
        S,
        g,
        [
          [0.46 * s, 0],
          [0.4 * s, 0.2 * s],
          [0.02, 2.9 * s]
        ],
        6,
        M.stone2
      );
      for (let i = 1; i < 4; i++)
        for (const q of [-1, 1]) V.kite(S, g([q * 0.4 * s * (1 - i / 4), i * 0.7 * s, -0.1]), [q, 0.7, 0], 0.42 * s, 0.24 * s, M.stone);
    },
    F = (x, y, o) => f([x, y, -o]),
    T = w * 0.32, // a tower's width
    tx = w / 2 - T / 2;
  for (const s of [-1, 1]) {
    box(S, f, [s * tx - T / 2, -3, 0], [s * tx + T / 2, tower, T * 1.1], M.stone, { cut: 14, wob: 0.06 });
    // the corners stepped out
    for (const q of [-1, 1])
      for (const [y0, y1, o] of [
        [-3, tower * 0.36, 1.1],
        [tower * 0.36, tower * 0.68, 0.8],
        [tower * 0.68, tower, 0.5]
      ]) {
        const x = s * tx + (q * T) / 2;
        box(S, f, [x - 0.55, y0, -o], [x + 0.55, y1, 0.4], M.stone2, { cut: 6 });
        if (s > 0 && q > 0) for (const z of [0.3, T * 1.1]) box(S, f, [x, y0, z - 0.55], [x + o, y1, z + 0.55], M.stone2, { cut: 6 });
      }
    for (const q of [-1, 1]) lancet(F, s * tx + q * T * 0.22, tower * 0.7, T * 0.13, tower * 0.25, M.pane);
    lancet(F, s * tx, tower * 0.4, T * 0.16, tower * 0.2, M.lit2);
    if (s > 0)
      for (const q of [0.3, 0.7]) lancet((x, y, o) => f([w / 2 + o, y, x]), T * 1.1 * q, tower * 0.7, T * 0.12, tower * 0.25, M.pane);
    // the gallery on top, its pinnacles
    for (const y of [tower, tower * 0.68, tower * 0.36])
      box(S, f, [s * tx - T / 2 - 0.5, y, -0.7], [s * tx + T / 2 + 0.5, y + 0.4, T * 1.1 + 0.4], M.stone2, { cut: 8 });
    for (let i = 0; i <= 8; i++)
      box(S, f, [s * tx + (i / 8 - 0.5) * T - 0.12, tower + 0.4, -0.6], [s * tx + (i / 8 - 0.5) * T + 0.12, tower + 1.4, -0.3], M.stone);
    box(S, f, [s * tx - T / 2 - 0.4, tower + 1.4, -0.65], [s * tx + T / 2 + 0.4, tower + 1.65, -0.2], M.stone2, { cut: 6 });
    for (const q of [-1, 1]) for (const z of [-0.2, T * 1.1]) pinnacle([s * tx + (q * T) / 2, tower + 2.2, z], 1.15);
    // side portal
    portal(S, F, s * tx, T * 0.3, 5.4, M);
  }
  const c = w - 2 * T,
    ry = tower * 0.56,
    R = c * 0.41;
  box(S, f, [-c / 2, -3, 0.5], [c / 2, tower * 0.8, 3], M.stone, { cut: 10, wob: 0.06 });
  portal(S, (x, y, o) => F(x, y, o - 0.5), 0, c * 0.34, 7.4, M);
  // a row of kings under the rose
  for (let i = 0; i < 9; i++) {
    const x = (i / 8 - 0.5) * c * 0.9,
      P = (a, y, o) => F(a, y, o - 0.5);
    S.face(
      outline(0.32, 0, 1.3, 1.9, 3).map(p => P(x + p[0], tower * 0.345 + p[1], 0.1)),
      M.joint
    );
    chunk(S, then(f, at(x, tower * 0.345, 0.25)), [0.42, 1.5, 0.4], M.stone2, { cuts: 6 });
  }
  rose(S, (x, y, d) => f([x, ry + y, 0.25 - d * 0.3]), R, { m: M.stone2, glass, n: 12, lost: 0, r });
  S.light(f([0, ry, -3]), { R: 11, k: 0.5, hr: R * 1.7, halo: 0.5, c: M.lamp });
  box(S, f, [-c / 2, tower * 0.8, -0.2], [c / 2, tower * 0.8 + 0.5, 1], M.stone2, { cut: 7 });
  // the gable between the towers
  S.tri(F(-c / 2, tower * 0.82, 0), F(c / 2, tower * 0.82, 0), F(0, tower * 1.08, 0), M.stone);
  for (const s of [-1, 1]) bar(S, F, [(s * c) / 2, tower * 0.82], [0, tower * 1.09], 0.5, M.stone2, { o: 0.4, cut: 4 });
  // the nave behind, its roof of lead, its windows, what holds it up at the right
  const n0 = T,
    H = tower * 0.72,
    hw = c / 2 + 0.4;
  box(S, f, [-hw, -3, n0], [hw, H, n0 + nave], M.stone, { cut: 12 });
  gable(S, then(f, at(0, 0, n0 + nave / 2, { ry: 90 })), {
    w: nave,
    d: hw * 2 + 1,
    y0: H - 0.2,
    y1: H + 8.4,
    rows: 11,
    cols: 34,
    m: M.slate,
    m2: M.slate2,
    lap: 0.14,
    ends: true,
    mEnd: M.stone,
    ridge: M.ridge
  });
  box(S, f, [hw, -3, n0 + 1], [hw + 6, H * 0.42, n0 + nave - 3], M.stone, { cut: 10 });
  quad(
    S,
    f([hw, H * 0.6, n0 + 1]),
    f([hw, H * 0.6, n0 + nave - 3]),
    f([hw + 6.4, H * 0.42, n0 + nave - 3]),
    f([hw + 6.4, H * 0.42, n0 + 1]),
    M.slate
  );
  const N = 7,
    A = (x, y, o) => f([hw + o, y, x]),
    B = (x, y, o) => f([hw + 6 + o, y, x]);
  for (let i = 0; i <= N; i++) {
    const z = n0 + 2 + (i / N) * (nave - 6),
      zz = z + (nave - 6) / N / 2;
    if (i < N) {
      lancet(A, zz, H * 0.62, 1.05, H * 0.33, r() < 0.55 ? M.lit2 : M.pane);
      lancet(B, zz, H * 0.08, 1.05, H * 0.27, r() < 0.6 ? M.lit : M.pane);
    }
    box(S, f, [hw + 6, -3, z - 0.5], [hw + 8, H * 0.62, z + 0.5], M.stone2, { cut: 8 });
    pinnacle([hw + 7.2, H * 0.62 + 1.6, z], 1.1);
    const P = Array.from({ length: 8 }, (_, j) => [lerp(hw + 7, hw, j / 7), H * (0.56 + 0.32 * Math.sin((j / 7) * 1.5)), z]);
    for (let j = 0; j < 7; j++) beam(S, f(P[j]), f(P[j + 1]), 0.55, M.stone, { h: 0.7, cut: 1 });
    pinnacle([hw + 0.2, H + 1.7, z], 0.8);
  }
  // the spire: a lantern of stone, then lead, with its hooks, up to the cock
  const g = then(f, at(0, 0, n0 + nave * 0.5)),
    y0 = H + 6;
  lathe(
    S,
    g,
    [
      [2.5, y0],
      [2.5, y0 + 4.6],
      [2.9, y0 + 4.8],
      [2.9, y0 + 5.2]
    ],
    8,
    M.slate2
  );
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * 6.283 + 0.39;
    pinnacle([Math.cos(a) * 2.7, y0 + 6.2, n0 + nave * 0.5 + Math.sin(a) * 2.7], 0.8);
  }
  const top = spire - y0 - 5.2;
  for (let j = 0; j < 9; j++) {
    const q = k => 2.35 * Math.pow(1 - k / 9, 1.08) + 0.05;
    lathe(
      S,
      g,
      [
        [q(j), y0 + 5.2 + (top * j) / 9],
        [q(j + 1) * 1.02, y0 + 5.2 + (top * (j + 0.98)) / 9]
      ],
      8,
      j % 2 ? M.slate : M.slate2
    );
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * 6.283,
        d = [Math.cos(a), 0.6, Math.sin(a)];
      V.kite(S, g([Math.cos(a) * q(j), y0 + 5.2 + (top * j) / 9, Math.sin(a) * q(j)]), d, 0.7 * (1 - j / 12), 0.34, M.ridge);
    }
  }
  tube(S, [g([0, spire - 0.4, 0]), g([0, spire + 2.6, 0])], 0.1, M.iron, { n: 5 });
  beam(S, g([-0.8, spire + 1.5, 0]), g([0.8, spire + 1.5, 0]), 0.18, M.iron, { cut: 1 });
};
const portal = (S, P, x, a, h, M) => {
  // three arches one in the other, light under the door, a gable over them
  for (let i = 0; i < 4; i++) {
    const O = outline(a * (1 - i * 0.16), -1.5, h * (0.5 - i * 0.03), h * (0.8 - i * 0.07), 5);
    if (i === 3)
      S.face(
        O.map(p => P(x + p[0], p[1], 0.12)),
        M.lit2
      );
    else
      for (let j = 0; j + 1 < O.length; j++)
        bar(S, P, [x + O[j][0], O[j][1]], [x + O[j + 1][0], O[j + 1][1]], a * 0.17, i % 2 ? M.stone2 : M.stone, {
          o: 0.9 - i * 0.24,
          cut: 1
        });
  }
  for (const s of [-1, 1]) bar(S, P, [x + s * a * 1.2, h * 0.62], [x, h * 1.12], 0.34, M.stone2, { o: 1.05, cut: 2 });
};

// ── a bridge on arches from a to b, the face we see; deck: the height of its street, sea: of the water ──
export const arches = (S, a, b, M, { n = 5, deck = 2, sea = -3, wide = 6, pier = 1.6, side = 1, wall = 1 } = {}) => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]),
    d = [(b[0] - a[0]) / L, 0, (b[1] - a[1]) / L],
    o = [d[2] * side, 0, -d[0] * side], // out, towards us
    P = (x, y, q) => [a[0] + d[0] * x + o[0] * q, y, a[1] + d[2] * x + o[2] * q],
    W = L / n,
    rise = deck - 0.5;
  for (let i = 0; i < n; i++) {
    const c = (i + 0.5) * W,
      h = W / 2 - pier / 2,
      q = 16,
      A = Array.from({ length: q + 1 }, (_, j) => [
        c - h * Math.cos((j / q) * Math.PI),
        sea - 0.4 + (rise - sea + 0.4) * Math.pow(Math.sin((j / q) * Math.PI), 0.8)
      ]);
    for (let j = 0; j < q; j++) {
      const [p, e] = [A[j], A[j + 1]];
      // the vault under it, the ring of stones, the wall over it in courses
      quad(S, P(...p, 0), P(...e, 0), P(...e, -wide), P(...p, -wide), M.stone2);
      const out = ([x, y]) => [c + (x - c) * 1.1, y + 0.62 * Math.sin(Math.acos(clamp((c - x) / h, -1, 1)))],
        [p2, e2] = [out(p), out(e)];
      quad(S, P(...p, 0.12), P(...e, 0.12), P(...e2, 0.12), P(...p2, 0.12), j % 2 ? M.stone : M.stone2);
      const k = 3;
      for (let v = 0; v < k; v++) {
        const y = (t, z) => lerp(t[1], deck, z / k);
        quad(
          S,
          P(p[0], y(p, v), 0),
          P(e[0], y(e, v), 0),
          P(e[0], y(e, v + 1), 0),
          P(p[0], y(p, v + 1), 0),
          S.r() < 0.4 ? M.stone2 : M.stone
        );
      }
    }
    for (const x of [i * W, (i + 1) * W]) {
      // the pier and its beak against the stream
      const r = pier / 2;
      for (let v = 0; v < 6; v++) {
        const [y0, y1] = [lerp(sea - 1, deck, v / 6), lerp(sea - 1, deck, (v + 1) / 6)],
          m = v % 2 ? M.stone : M.stone2,
          e = v < 4 ? 1.5 : 1.5 - (v - 3) * 0.45,
          e2 = v < 3 ? 1.5 : 1.5 - (v - 2) * 0.45;
        for (const s of [-1, 1]) quad(S, P(x + s * r, y0, 0), P(x, y0, e), P(x, y1, e2), P(x + s * r, y1, 0), m);
      }
    }
  }
  // its cornice, its parapet
  const g = Math.round(L / 1.6);
  for (let i = 0; i < g; i++) {
    const [x, y] = [(i / g) * L, ((i + 0.97) / g) * L],
      F = (p, q, u) => P(p, q, u);
    for (const [y0, y1, q] of [
      [deck - 0.2, deck + 0.1, 0.35],
      [deck + 0.1, deck + 0.1 + wall, 0.15],
      [deck + 0.1 + wall, deck + 0.32 + wall, 0.3]
    ]) {
      quad(S, F(x, y0, q), F(y, y0, q), F(y, y1, q), F(x, y1, q), S.r() < 0.4 ? M.stone2 : M.stone);
      quad(S, F(x, y1, q), F(y, y1, q), F(y, y1, q - 0.5), F(x, y1, q - 0.5), M.stone);
    }
  }
  quad(S, P(0, deck, 0), P(L, deck, 0), P(L, deck, -wide), P(0, deck, -wide), M.stone2);
  return { P, L, turn: (Math.atan2(-d[2] * 1, d[0]) * 180) / Math.PI };
};

// ── what stands in the street ──
// a lantern of iron and glass; its light
export const oil = (S, f, s, M, L = {}) => {
  const n = 6,
    R = (a, r, y) => f([Math.cos((a / n) * 6.283) * r * s, y * s, Math.sin((a / n) * 6.283) * r * s]);
  for (let i = 0; i < n; i++) {
    for (const [r0, y0, r1, y1, m] of [
      [0.17, 0, 0.29, 0.56, M.lit],
      [0.35, 0.56, 0.22, 0.72, M.iron],
      [0.22, 0.72, 0.05, 0.86, M.iron],
      [0.08, -0.12, 0.19, 0, M.iron]
    ])
      if (m === M.lit) {
        const g = 0.06;
        quad(S, R(i + g, r0, y0), R(i + 1 - g, r0, y0), R(i + 1 - g, r1, y1), R(i + g, r1, y1), i % 2 ? M.lit : M.lit3);
      } else quad(S, R(i, r0, y0), R(i + 1, r0, y0), R(i + 1, r1, y1), R(i, r1, y1), m);
    beam(S, R(i, 0.18, -0.02), R(i, 0.31, 0.58), 0.035 * s, M.iron, { cut: 1 });
    V.kite(S, R(i, 0.34, 0.56), sub(R(i, 0.5, 0.8), R(i, 0.34, 0.56)), 0.15 * s, 0.07 * s, M.iron);
  }
  lathe(
    S,
    f,
    [
      [0.05 * s, 0.86 * s],
      [0.08 * s, 0.92 * s],
      [0.02 * s, 1.02 * s],
      [0.045 * s, 1.08 * s],
      [0.004, 1.22 * s]
    ],
    6,
    M.iron
  );
  S.light(f([0, 0.3 * s, 0]), { R: 7, k: 1, hr: 1.7 * s, halo: 0.8, c: M.lamp, ...L });
};
export const lamppost = (S, f, M, { h = 3.4, s = 1, L } = {}) => {
  lathe(
    S,
    f,
    [
      [0.34, 0],
      [0.34, 0.12],
      [0.24, 0.2],
      [0.22, 0.5],
      [0.13, 0.66],
      [0.15, 0.74],
      [0.075, 0.86],
      [0.065, h * 0.5],
      [0.1, h * 0.5 + 0.05],
      [0.055, h * 0.5 + 0.12],
      [0.05, h - 0.5],
      [0.1, h - 0.42],
      [0.045, h - 0.34],
      [0.05, h - 0.1]
    ],
    8,
    M.iron
  );
  for (let i = 0; i < 6; i++)
    V.leaf(
      S,
      f([Math.cos(i * 1.047) * 0.13, 0.66, Math.sin(i * 1.047) * 0.13]),
      [Math.cos(i * 1.047), 1.2, Math.sin(i * 1.047)],
      0.36,
      0.17,
      M.iron,
      { n: 3 }
    );
  beam(S, f([-0.42, h - 0.55, 0]), f([0.42, h - 0.55, 0]), 0.05, M.iron, { cut: 2 });
  for (const q of [-1, 1]) {
    chunk(S, then(f, at(q * 0.44, h - 0.6, 0)), [0.09, 0.1, 0.09], M.iron, { cuts: 5 });
    tube(
      S,
      Array.from({ length: 9 }, (_, i) => f([q * (0.06 + 0.17 * Math.sin(i * 0.5)), h - 0.42 + i * 0.045 - 0.1, 0.0])),
      0.018,
      M.iron,
      { n: 4 }
    );
  }
  oil(S, then(f, at(0, h, 0)), s, M, L);
};
export const barrel = (S, f, M, { s = 1, h = 0.95 } = {}) => {
  const R = k => (0.31 + 0.09 * Math.sin(Math.PI * k)) * s,
    n = 14;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < 4; j++) {
      const p = (a, k, q = 0.96) => f([Math.cos((a / n) * 6.283) * R(k) * q, k * h * s, Math.sin((a / n) * 6.283) * R(k) * q]);
      quad(
        S,
        p(i + 0.05, j / 4),
        p(i + 0.95, j / 4),
        p(i + 0.95, (j + 1) / 4),
        p(i + 0.05, (j + 1) / 4),
        (i * 7) % 5 < 2 ? M.plank : M.wood2
      );
    }
  for (const k of [0.04, 0.26, 0.7, 0.92])
    lathe(
      S,
      f,
      [
        [R(k) * 1.02, k * h * s - 0.03 * s],
        [R(k + 0.02) * 1.03, k * h * s + 0.035 * s]
      ],
      n,
      M.iron
    );
  S.face(
    Array.from({ length: n }, (_, i) => f([Math.cos((i / n) * 6.283) * R(1) * 0.9, h * s * 0.97, Math.sin((i / n) * 6.283) * R(1) * 0.9])),
    M.plank
  );
};
export const crate = (S, f, s, M) => {
  const a = s / 2;
  box(S, f, [-a * 0.94, 0.02, -a * 0.94], [a * 0.94, s * 0.98, a * 0.94], M.joint);
  for (const q of [0, 1, 2, 3]) {
    const F = then(f, at(0, 0, 0, { ry: q * 90 })),
      P = (x, y, o) => F([x, y, -a - o]);
    for (let i = 0; i < 4; i++)
      bar(S, P, [-a, s * (0.13 + i * 0.247)], [a, s * (0.13 + i * 0.247)], s * 0.22, i % 2 ? M.plank : M.wood2, {
        o: 0.0,
        from: -0.03,
        cut: 2
      });
    for (const x of [-1, 1]) bar(S, P, [x * a * 0.88, 0], [x * a * 0.88, s], s * 0.12, M.wood2, { o: 0.035 });
    bar(S, P, [-a * 0.8, s * 0.06], [a * 0.8, s * 0.94], s * 0.11, M.wood2, { o: 0.03 });
  }
  for (let i = 0; i < 4; i++)
    quad(
      S,
      ...[
        [-1, i],
        [1, i],
        [1, i + 0.94],
        [-1, i + 0.94]
      ].map(([x, k]) => f([x * a, s, (k / 4) * s - a])),
      i % 2 ? M.plank : M.wood2
    );
};
export const sack = (S, f, s, M) => {
  lathe(
    S,
    f,
    [
      [0.2 * s, 0],
      [0.32 * s, 0.12 * s],
      [0.33 * s, 0.34 * s],
      [0.22 * s, 0.56 * s],
      [0.08 * s, 0.66 * s],
      [0.16 * s, 0.8 * s]
    ],
    9,
    M.cloth,
    { jag: 0.12 }
  );
};
// a board that hangs from its iron: what is painted on it: a hat with a plume over a fish
export const sign = (S, f, s, M) => {
  const O = (q, z) =>
    Array.from({ length: 12 }, (_, i) =>
      f([Math.cos((i / 12) * 6.283) * 0.5 * s * q, (Math.sin((i / 12) * 6.283) * 0.42 - 0.62) * s, z * s])
    );
  const [a, b] = [O(1, -0.04), O(1, 0.04)];
  S.face(b, M.wood);
  for (let i = 0; i < 12; i++) quad(S, a[i], a[(i + 1) % 12], b[(i + 1) % 12], b[i], M.gold);
  const c = f([0, -0.62 * s, -0.045 * s]),
    e = O(0.98, -0.045).map(p => lerp3(p, c, 0.02));
  e.forEach((p, i) => S.tri(c, p, e[(i + 1) % 12], i % 2 ? M.sign : M.sign2));
  const T = (ps, m, z = -0.06) =>
    S.face(
      ps.map(([x, y]) => f([x * s, (y - 0.62) * s, z * s])),
      m
    );
  // the hat
  T(
    [
      [-0.34, 0.06],
      [-0.1, 0.0],
      [0.16, 0.02],
      [0.33, 0.13],
      [0.1, 0.1],
      [-0.12, 0.1]
    ],
    M.gold
  );
  T(
    [
      [-0.14, 0.09],
      [0.12, 0.1],
      [0.1, 0.25],
      [-0.08, 0.26]
    ],
    M.gold,
    -0.065
  );
  T(
    [
      [-0.14, 0.09],
      [0.12, 0.1],
      [0.115, 0.14],
      [-0.13, 0.135]
    ],
    M.bloom,
    -0.07
  );
  for (const [x, y, k] of [
    [0.02, 0.18, 0],
    [0.12, 0.24, 0.3],
    [0.22, 0.24, 0.8]
  ])
    V.kite(
      S,
      f([x * s, (y - 0.62) * s, -0.075 * s]),
      sub(f([Math.cos(k), Math.sin(1.1 - k * 1.6), 0]), f([0, 0, 0])),
      0.17 * s,
      0.1 * s,
      M.bloom,
      [0, 0, 1]
    );
  // the fish
  T(
    [
      [-0.28, -0.14],
      [-0.12, -0.05],
      [0.08, -0.07],
      [0.2, -0.13],
      [0.08, -0.2],
      [-0.12, -0.22]
    ],
    M.silver
  );
  T(
    [
      [0.17, -0.13],
      [0.32, -0.04],
      [0.28, -0.13],
      [0.32, -0.23]
    ],
    M.silver
  );
  T(
    [
      [-0.2, -0.11],
      [-0.17, -0.09],
      [-0.15, -0.12],
      [-0.18, -0.14]
    ],
    M.joint,
    -0.07
  );
  for (const x of [-0.3, 0.3])
    for (let i = 0; i < 3; i++)
      tube(
        S,
        Array.from({ length: 7 }, (_, j) =>
          f([
            (x + (i % 2 ? 0 : Math.cos(j * 1.047) * 0.025)) * s,
            (-0.02 - i * 0.075 - Math.sin(j * 1.047) * 0.04) * s - 0.03 * s,
            (i % 2 ? Math.cos(j * 1.047) * 0.025 : 0) * s
          ])
        ),
        0.009 * s,
        M.iron,
        { n: 3 }
      );
};
export const bracket = (S, a, b, M, w = 0.05) => {
  // a scroll of iron from the wall a out to b, under it
  beam(S, a, b, w, M.iron, { cut: 3 });
  const L = Math.hypot(...sub(b, a)),
    d = unit(sub(b, a)),
    P = (x, y) => add(add(a, mul(d, x * L)), [0, y * L, 0]);
  tube(S, V.smooth([P(0, -0.62), P(0.2, -0.5), P(0.42, -0.24), P(0.7, -0.06), P(0.86, 0)], 4), w * 0.4, M.iron, { n: 5 });
  tube(
    S,
    Array.from({ length: 13 }, (_, i) =>
      P(0.24 + Math.cos(i * 0.62) * 0.15 * (1 - i / 16), -0.19 + Math.sin(i * 0.62) * 0.15 * (1 - i / 16))
    ),
    w * 0.3,
    M.iron,
    { n: 4 }
  );
  V.kite(S, b, d, w * 4, w * 2.4, M.iron, [0, 1, 0.01]);
};

// ── a king of bronze on his horse, that looks to the left; h: of his pedestal ──
export const rider = (S, f, M, { h = 2.3 } = {}) => {
  const B = M.bronze;
  for (const [w, y0, y1, d] of [
    [3.5, 0, 0.26, 2],
    [3.1, 0.26, 0.46, 1.7],
    [2.6, 0.46, h - 0.34, 1.3],
    [2.8, h - 0.34, h - 0.2, 1.5],
    [3.05, h - 0.2, h, 1.7]
  ])
    box(S, f, [-w / 2, y0, -d / 2], [w / 2, y1, d / 2], y1 - y0 > 0.6 ? M.stone : M.stone2, { cut: 6, wob: 0.02 });
  // a plate on it, its letters worn
  const P = (x, y, o) => f([x, y, -0.65 - o]);
  bar(S, P, [-0.85, h * 0.5], [0.85, h * 0.5], h * 0.34, M.iron, { o: 0.05, cut: 5 });
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 7; j++)
      if (S.r() < 0.8)
        bar(S, P, [-0.7 + j * 0.2, h * (0.4 + i * 0.1)], [-0.57 + j * 0.2, h * (0.4 + i * 0.1)], 0.04, M.bronze, { o: 0.07, cut: 1 });
  const g = then(f, at(0, h, 0)),
    limb = (P_, R, z, m = B, n = 7) => {
      const Q = V.smooth(
        P_.map(([x, y]) => g([x, y, z])),
        3
      );
      tube(
        S,
        Q,
        k => {
          const q = k * (R.length - 1),
            i = Math.min(R.length - 2, q | 0);
          return lerp(R[i], R[i + 1], q - i);
        },
        m,
        { n }
      );
    };
  limb(
    [
      [1.02, 1.42],
      [0.78, 1.5],
      [0.3, 1.41],
      [-0.2, 1.39],
      [-0.62, 1.47],
      [-0.95, 1.56]
    ],
    [0.2, 0.41, 0.39, 0.4, 0.42, 0.28],
    0,
    B,
    10
  );
  limb(
    [
      [-0.7, 1.58],
      [-1, 1.95],
      [-1.16, 2.28],
      [-1.16, 2.5]
    ],
    [0.36, 0.28, 0.2, 0.15],
    0,
    B,
    8
  );
  limb(
    [
      [-1.06, 2.56],
      [-1.34, 2.4],
      [-1.58, 2.12],
      [-1.68, 1.98]
    ],
    [0.13, 0.17, 0.11, 0.09],
    0,
    B,
    7
  );
  for (const z of [-0.07, 0.07]) V.kite(S, g([-1.08, 2.62, z]), [-0.15, 1, 0], 0.22, 0.09, B, [0, 0, 1]);
  for (let i = 0; i < 11; i++)
    V.kite(
      S,
      g([lerp(-0.62, -1.02, i / 10), lerp(1.95, 2.66, i / 10), -0.1]),
      unit([0.7, -0.35 + S.r() * 0.3, -0.25]),
      0.36,
      0.16,
      i % 2 ? B : M.bronze2,
      [0, 0, 1]
    );
  for (const [z, L, R] of [
    [
      -0.24,
      [
        [0.82, 1.4],
        [0.62, 1.04],
        [0.95, 0.68],
        [0.86, 0.3],
        [0.84, 0.08]
      ],
      [0.3, 0.2, 0.1, 0.07, 0.09]
    ],
    [
      0.24,
      [
        [0.82, 1.4],
        [0.9, 1.04],
        [1.26, 0.7],
        [1.2, 0.32],
        [1.24, 0.08]
      ],
      [0.3, 0.2, 0.1, 0.07, 0.09]
    ],
    [
      0.22,
      [
        [-0.66, 1.4],
        [-0.66, 0.94],
        [-0.64, 0.7],
        [-0.66, 0.3],
        [-0.68, 0.07]
      ],
      [0.24, 0.13, 0.095, 0.06, 0.085]
    ],
    [
      -0.22,
      [
        [-0.72, 1.4],
        [-1.08, 1.12],
        [-1.34, 1.02],
        [-1.22, 0.7],
        [-1.3, 0.54]
      ],
      [0.24, 0.14, 0.1, 0.06, 0.08]
    ]
  ]) {
    limb(L, R, z);
    const e = L[L.length - 1];
    chunk(S, then(g, at(e[0] - 0.03, e[1] - 0.09, z)), [0.22, 0.13, 0.18], M.bronze2, { cuts: 5 });
  }
  limb(
    [
      [1.1, 1.58],
      [1.36, 1.5],
      [1.5, 1.1],
      [1.42, 0.66]
    ],
    [0.07, 0.13, 0.14, 0.02],
    0,
    M.bronze2,
    6
  );
  // the cloth under the saddle, the reins
  for (const s of [-1, 1]) {
    const q = (x, y, z) => g([x, y, s * z]);
    quad(S, q(-0.36, 1.82, 0.12), q(0.5, 1.84, 0.12), q(0.6, 1.2, 0.47), q(-0.42, 1.18, 0.47), M.bronze2);
    for (let i = 0; i < 6; i++) V.kite(S, q(-0.36 + i * 0.18, 1.2, 0.48), [0, -1, 0], 0.17, 0.1, M.gold, [0, 0, 1]);
    tube(S, V.smooth([q(-1.55, 2.12, 0.12), q(-1.1, 1.98, 0.3), q(-0.4, 2.14, 0.14)], 3), 0.018, M.gold, { n: 4 });
    limb(
      [
        [0.02, 1.92],
        [-0.36, 1.66],
        [-0.22, 1.2],
        [-0.24, 1.06],
        [-0.44, 1.02]
      ],
      [0.17, 0.14, 0.1, 0.09, 0.05],
      s * 0.44
    );
  }
  // him: his breastplate, his cape in the wind, his hat and its plumes, his sword that shows the river
  limb(
    [
      [0.04, 1.84],
      [0, 2.14],
      [-0.03, 2.44],
      [-0.03, 2.66]
    ],
    [0.2, 0.23, 0.26, 0.12],
    0,
    B,
    9
  );
  chunk(S, then(g, at(-0.06, 2.74, 0)), [0.26, 0.32, 0.25], B, { cuts: 9, foot: false });
  lathe(
    S,
    then(g, at(-0.05, 3, 0, { rz: -9 })),
    [
      [0.16, -0.03],
      [0.44, 0.03],
      [0.44, 0.06],
      [0.17, 0.05],
      [0.16, 0.2],
      [0.1, 0.22]
    ],
    11,
    M.bronze2
  );
  for (let i = 0; i < 5; i++) V.leaf(S, g([0.06, 3.12, -0.1]), unit([1, 0.75 - i * 0.3, -0.1]), 0.6, 0.2, B, { n: 4, droop: 0.9 });
  const C = (u, v) =>
    g([
      0.12 + v * (0.72 + 0.12 * Math.sin(u * 7)),
      2.56 - v * (0.62 + 0.25 * v) + 0.1 * Math.sin(u * 9 + v * 4),
      (u - 0.5) * (0.5 + v * 0.5)
    ]);
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 5; j++)
      quad(S, C(i / 6, j / 5), C((i + 1) / 6, j / 5), C((i + 1) / 6, (j + 1) / 5), C(i / 6, (j + 1) / 5), M.bronze2);
  limb(
    [
      [-0.05, 2.52],
      [-0.34, 2.46],
      [-0.62, 2.66]
    ],
    [0.12, 0.1, 0.07],
    -0.27
  );
  limb(
    [
      [-0.02, 2.5],
      [-0.12, 2.2],
      [-0.36, 2.14]
    ],
    [0.12, 0.09, 0.06],
    0.27
  );
  beam(S, g([-0.56, 2.6, -0.27]), g([-1.34, 3.42, -0.3]), 0.06, B, { cut: 3, taper: 0.3 });
  beam(S, g([-0.74, 2.66, -0.27]), g([-0.6, 2.82, -0.27]), 0.05, M.gold, { cut: 1 });
};

// ── a river barge, its bow to the left: a cabin that is lit, a mast and its furled sail, a lamp at the stern ──
export const barge = (S, f, M, { L = 14, mast = 8, cabin = true, lamp = {}, load = 6, sail = true, r = S.r } = {}) => {
  const n = 18,
    B = L * 0.13,
    h = u => 1.1 + 0.9 * Math.pow(1 - u, 4) + 0.5 * Math.pow(u, 5),
    wd = u => B * Math.pow(Math.sin(Math.PI * clamp(0.06 + u * 0.8)), 0.5),
    P = (u, v, s) => f([(u - 0.5) * L - (1 - v) * -0.5 * Math.pow(1 - u, 3), lerp(-0.5, h(u), v), s * wd(u) * (0.76 + 0.24 * v)]);
  for (let i = 0; i < n; i++) {
    const [a, b] = [i / n, (i + 1) / n];
    for (const s of [-1, 1]) {
      for (let j = 0; j < 5; j++)
        quad(
          S,
          P(a, j / 5, s),
          P(b, j / 5, s),
          P(b, (j + 1) / 5, s),
          P(a, (j + 1) / 5, s),
          j === 3 ? M.trim : (i + j * 2) % 4 ? M.wood2 : M.plank
        );
      beam(S, P(a, 1.02, s), P(b, 1.02, s), 0.16, M.plank, { cut: 1 });
    }
    quad(S, P(a, 0.62, -0.96), P(b, 0.62, -0.96), P(b, 0.62, 0.96), P(a, 0.62, 0.96), i % 2 ? M.plank : M.wood2);
  }
  quad(S, P(1, 0, -1), P(1, 0, 1), P(1, 1, 1), P(1, 1, -1), M.wood2);
  if (cabin) {
    const [x0, x1] = [L * 0.14, L * 0.38],
      w = B * 0.72;
    box(S, f, [x0, 0.4, -w], [x1, 2.3, w], M.wood2, { cut: 5 });
    for (let i = 0; i < 3; i++)
      window_(S, (x, y, o) => f([x, y, -w - o]), lerp(x0, x1, (i + 0.5) / 3), 1.25, 0.62, 0.72, M, {
        shut: false,
        nx: 1,
        ny: 2,
        light: i === 1 ? { R: 4, k: 0.7, hr: 1.8, halo: 0.4 } : 0
      });
    for (let i = 0; i < 8; i++) {
      const a = k => [Math.cos((k / 8) * Math.PI) * w * 1.15, 2.3 + Math.sin((k / 8) * Math.PI) * 0.6];
      quad(
        S,
        f([x0 - 0.3, a(i)[1], a(i)[0]]),
        f([x1 + 0.3, a(i)[1], a(i)[0]]),
        f([x1 + 0.3, a(i + 1)[1], a(i + 1)[0]]),
        f([x0 - 0.3, a(i + 1)[1], a(i + 1)[0]]),
        i % 2 ? M.slate : M.slate2
      );
    }
    tube(S, [f([x1 - 0.6, 2.7, 0.2]), f([x1 - 0.6, 3.9, 0.2])], 0.13, M.iron, { n: 6 });
    smoke(S, f([x1 - 0.6, 4.3, 0.2]), 0.42, { n: 9, r });
  }
  if (mast) {
    const x = -L * 0.08;
    tube(S, [f([x, 0.5, 0]), f([x, mast, 0])], k => 0.13 * (1 - k * 0.5), M.plank, { n: 6 });
    if (sail) {
      const a = [x - 0.2, mast * 0.92, 0.1],
        b = [x + L * 0.3, mast * 0.34, 0.1];
      tube(S, [f(a), f(b)], 0.08, M.plank, { n: 5 });
      // rolled on its yard, tied from place to place
      tube(
        S,
        Array.from({ length: 23 }, (_, i) => f(add(lerp3(a, b, 0.03 + (i / 22) * 0.94), [0, -0.2, 0]))),
        k => (Math.round(k * 22) % 4 ? 0.25 + r() * 0.04 : 0.2) * (1.15 - k * 0.45),
        M.sail,
        { n: 7, twist: 0.2 }
      );
    }
    for (const e of [-L * 0.46, L * 0.12, L * 0.44]) tube(S, [f([x, mast * 0.95, 0]), f([e, 1.3, -B * 0.3])], 0.022, M.rope, { n: 3 });
    for (let i = 0; i < 5; i++)
      S.tri(
        f([x + i * 0.22, mast + 0.1 - 0.03 * i + 0.06 * Math.sin(i), 0]),
        f([x + i * 0.22, mast - 0.32 + 0.06 * Math.sin(i), 0]),
        f([x + (i + 1.3) * 0.22, mast - 0.12 + 0.07 * Math.sin(i + 1), 0]),
        M.bloom
      );
  }
  for (let i = 0; i < load; i++) {
    const g = then(f, at(lerp(-L * 0.36, L * 0.08, (i + 0.5) / load), 0.55, (r() - 0.5) * B * 0.7, { ry: r() * 360 }));
    if (i % 3 === 0) crate(S, g, 0.95, M);
    else if (i % 3 === 1) barrel(S, g, M, { s: 1.2 });
    else sack(S, g, 1.4, M);
  }
  const q = f([L * 0.47, 1.2, 0]),
    t = add(q, [0, 1.9, 0]);
  tube(S, [q, t, add(t, [0.45, 0.2, 0])], 0.05, M.iron, { n: 5 });
  oil(S, at(...add(t, [0.45, -0.75, 0])), 0.8, M, { R: 6, k: 0.8, hr: 2.2, halo: 0.6, ...lamp });
};
