// What the drowned manor is made of (banquet.mjs), in facets: its vaults and its walls, its silver, its candles, what the sea has brought in.
import { add, sub, mul, lerp, lerp3, clamp, unit, hex } from "./facets.mjs";
import { at, then, box, beam, tube, curve, lathe, chunk, quad } from "./shapes.mjs";
import * as V from "./plants.mjs";

// the line of a pointed arch, 1 at its point, 0 at its two feet: t from -1 to 1
export const ogive = (t, c = 0.5) => Math.sqrt(Math.max(0, 1 - ((Math.abs(t) + c) / (1 + c)) ** 2)) / Math.sqrt(1 - (c / (1 + c)) ** 2);
// the outline of an opening: up one side, over, down the other. [across, up]
export const outline = (a, sill, spring, apex, n = 7) => {
  const O = [];
  for (let i = 0; i < 4; i++) O.push([-a, lerp(sill, spring, i / 4)]);
  for (let i = 0; i <= n * 2; i++) {
    const t = -1 + i / n;
    O.push([a * t, spring + (apex - spring) * ogive(t)]);
  }
  for (let i = 3; i >= 0; i--) O.push([a, lerp(sill, spring, i / 4)]);
  return O;
};
// a wall with an arch in it, under a vault: place(across, up, depth) puts a point; half: half of the bay; h0, H: the vault's foot and its top
export const archWall = (
  S,
  place,
  { half, a, sill, spring, apex, h0, H, m, m2 = m, trim = m, thick = 0.9, rings = 3, jag = 0.05, n = 7, floor = 0, N }
) => {
  const O = outline(a, sill, spring, apex, n),
    top = x => h0 + (H - h0) * ogive(clamp(x / half, -1, 1)),
    E = O.map(([x, y], i) => {
      if (i < 4) return [-half, y];
      if (i >= O.length - 4) return [half, y];
      const X = (x / a) * half;
      return [X, Math.max(top(X), y + 0.15)];
    }),
    G = O.map((o, i) =>
      Array.from({ length: rings + 1 }, (_, j) => {
        const k = j / rings,
          w = j && j < rings ? jag : 0;
        return place(lerp(o[0], E[i][0], k) + (S.r() - 0.5) * w * 4, lerp(o[1], E[i][1], k) + (S.r() - 0.5) * w * 4, (S.r() - 0.5) * w);
      })
    );
  for (let i = 0; i + 1 < O.length; i++)
    for (let j = 0; j < rings; j++)
      quad(
        S,
        G[i][j],
        G[i + 1][j],
        G[i + 1][j + 1],
        G[i][j + 1],
        (N ? N(i * 0.6 + place(0, 0, 0)[2], j * 0.9) > 0.55 : S.r() < 0.3) ? m2 : m
      );
  // its thickness, and two mouldings that follow it
  for (let i = 0; i + 1 < O.length; i++)
    quad(S, place(...O[i], 0), place(...O[i + 1], 0), place(...O[i + 1], thick), place(...O[i], thick), m2);
  tube(
    S,
    O.map(([x, y]) => place(x, y, -0.1)),
    0.15,
    trim,
    { n: 5 }
  );
  tube(
    S,
    O.map(([x, y]) => place(x * 1.13, y + (y > spring ? 0.42 : 0), -0.06)),
    0.1,
    trim,
    { n: 4 }
  );
  if (sill > floor) {
    const q = 6;
    for (let i = 0; i < q; i++)
      quad(
        S,
        place(lerp(-half, half, i / q), floor, 0),
        place(lerp(-half, half, (i + 1) / q), floor, 0),
        place(lerp(-half, half, (i + 1) / q), sill, 0),
        place(lerp(-half, half, i / q), sill, 0),
        m2
      );
  }
  return O;
};
// what is left of a window's stone and of its glass
export const tracery = (S, place, { a, sill, spring, apex, m, glass, broken = 0.35, bars = 2, r = S.r, R = 0.085, shards = 60 }) => {
  const d = 0.45,
    X = i => lerp(-a, a, i / (bars + 1)),
    pts = [];
  const rod = (P, q = R) => {
    // it stops where it broke
    const n = r() < broken ? 2 + ((r() * (P.length - 2)) | 0) : P.length;
    if (n > 1)
      tube(
        S,
        P.slice(0, n).map(p => place(p[0], p[1], d)),
        q,
        m,
        { n: 4 }
      );
    pts.push(...P.slice(0, n));
  };
  for (let i = 1; i <= bars; i++) {
    const P = Array.from({ length: 9 }, (_, j) => [X(i), lerp(sill, spring + 0.2, j / 8)]);
    rod(P, R * 1.2);
    if (r() < 0.6) rod(P.slice(4).reverse(), R * 1.2);
  }
  for (let i = 0; i <= bars; i++) {
    const c = (X(i) + X(i + 1)) / 2,
      h = (X(i + 1) - X(i)) / 2;
    rod(Array.from({ length: 9 }, (_, j) => [c + h * (-1 + j / 4), spring + h * 1.5 * ogive(-1 + j / 4)]));
  }
  const cy = spring + (apex - spring) * 0.56,
    q = a * 0.34;
  for (const [k, n] of [
    [1, 14],
    [0.5, 10]
  ])
    rod(Array.from({ length: n + 1 }, (_, j) => [Math.sin((j / n) * 6.283) * q * k, cy + Math.cos((j / n) * 6.283) * q * k]));
  for (let i = 0; i < 6; i++)
    rod(
      [0.5, 0.75, 1].map(k => [Math.sin(i * 1.047) * q * k, cy + Math.cos(i * 1.047) * q * k]),
      R * 0.7
    );
  for (let j = 1; j < 6; j++)
    for (let i = 0; i <= bars; i++)
      if (r() > broken)
        rod(
          [
            [X(i), lerp(sill, spring, j / 6)],
            [(X(i) + X(i + 1)) / 2, lerp(sill, spring, j / 6)],
            [X(i + 1), lerp(sill, spring, j / 6)]
          ],
          R * 0.45
        );
  // glass that has held on: splinters on the stone, brighter where the moon is behind
  const edge = [...outline(a * 0.98, sill, spring, apex, 8), ...pts];
  for (let i = 0; i < shards; i++) {
    const p = edge[(r() * edge.length) | 0],
      s = 0.22 + r() * 0.62,
      b = r() * 6.283,
      c = b + 0.5 + r() * 0.8,
      f = b2 => [clamp(p[0] + Math.cos(b2) * s, -a, a), Math.min(p[1] + Math.sin(b2) * s, apex - 0.3)];
    S.tri(place(...p, d), place(...f(b), d), place(...f(c), d), glass[(r() * glass.length) | 0]);
  }
};
// a small round window whose glass has held: place(across, up, depth)
export const rose = (S, place, R, { m, glass, n = 8, lost = 0.12, r = S.r }) => {
  const C = (a, q, d = 0.2) => place(Math.sin(a) * q * R, Math.cos(a) * q * R, d),
    t = 6.2832 / n,
    ring = (q, w) =>
      tube(
        S,
        Array.from({ length: n * 2 + 1 }, (_, i) => C((i * t) / 2, q, 0)),
        w,
        m,
        { n: 5 }
      );
  for (let i = 0; i < n; i++) {
    const a = i * t,
      g = k => glass[(i * k) % glass.length];
    if (r() > lost) S.face([C(a, 0.3), C(a + t * 0.5, 0.44), C(a + t, 0.3), C(a + t * 0.5, 0.18)], g(1));
    for (const s of [0.06, 0.52])
      if (r() > lost) {
        S.face([C(a + t * s, 0.42), C(a + t * (s + 0.21), 0.9), C(a + t * (s + 0.42), 0.46)], g(s < 0.1 ? 3 : 2));
        S.face([C(a + t * s, 0.5), C(a + t * s, 0.94), C(a + t * (s + 0.19), 0.94)], g(5));
      }
    tube(S, [C(a, 0.16, 0.05), C(a, 1, 0.05)], R * 0.03, m, { n: 4 });
  }
  ring(1.04, R * 0.075);
  ring(0.38, R * 0.03);
  ring(0.15, R * 0.05);
};
// one bay of the vault: four sails between their ribs. gone(x, z): where it has fallen in
export const vault = (S, { W, z0, z1, h0, H, m, m2, rib, boss, gone = () => false, dark, N, nu = 14, nv = 8 }) => {
  const zc = (z0 + z1) / 2,
    hz = (z1 - z0) / 2,
    y = (u, v) => h0 + (H - h0) * Math.max(ogive(u), ogive(v)),
    P = (u, v, j = 0) => [u * W + (S.r() - 0.5) * j, y(u, v) + (S.r() - 0.5) * j, zc + v * hz + (S.r() - 0.5) * j],
    G = Array.from({ length: nu + 1 }, (_, i) =>
      Array.from({ length: nv + 1 }, (_, j) => P(-1 + (2 * i) / nu, -1 + (2 * j) / nv, i && j && i < nu && j < nv ? 0.3 : 0))
    );
  for (let i = 0; i < nu; i++)
    for (let j = 0; j < nv; j++) {
      const c = lerp3(G[i][j], G[i + 1][j + 1], 0.5);
      if (gone(c[0], c[2])) continue;
      const k = N(c[0] * 0.22 + 5, c[2] * 0.22);
      quad(S, G[i][j], G[i + 1][j], G[i + 1][j + 1], G[i][j + 1], k > 0.56 ? m2 : m);
    }
  if (dark)
    for (let i = 0; i < 7; i++)
      crack(S, (u, v) => add(P(u, v), [0, -0.09, 0]), [S.r() * 1.7 - 0.85, S.r() * 1.7 - 0.85], S.r() * 6.283, dark, {
        n: 11,
        l: 0.075,
        w: 0.011
      });
  const line = (f, q, n = 22) => {
    let L = [];
    for (let i = 0; i <= n; i++) {
      const p = f(-1 + (2 * i) / n),
        cut = gone(p[0], p[2]) && N(p[0], p[2] * 1.3) > 0.4;
      if (!cut) L.push(add(p, [0, -0.12, 0]));
      if ((cut || i === n) && L.length > 1) tube(S, L, q, rib, { n: 6 });
      if (cut) L = [];
    }
  };
  line(t => P(t, t), 0.2);
  line(t => P(t, -t), 0.2);
  line(t => [t * W, h0 + (H - h0) * ogive(t), z0], 0.34, 26);
  if (!gone(0, zc))
    lathe(
      S,
      at(0, H - 0.95, zc),
      [
        [0.1, 0],
        [0.5, 0.2],
        [0.55, 0.5],
        [0.3, 0.8]
      ],
      8,
      boss
    );
};
// a crack that runs over a surface (on: (u, v) to a point), from [u, v], heading a, n steps of l; it forks
export const crack = (S, on, [u, v], a, m, { n = 9, l = 0.05, w = 0.007, r = S.r, fork = 0.3 } = {}) => {
  let W = w;
  for (let i = 0; i < n; i++) {
    const b = a + (r() - 0.5) * 1.5,
      [x, y] = [u + Math.cos(b) * l * (0.6 + r() * 0.8), v + Math.sin(b) * l * (0.6 + r() * 0.8)],
      e = i === n - 1 ? 0 : w * (1 - (i + 1) / n) * (0.6 + r() * 0.8),
      [p, q] = [-Math.sin(b), Math.cos(b)];
    if (Math.abs(x) > 1 || Math.abs(y) > 1) return;
    quad(S, on(u + p * W, v + q * W), on(x + p * e, y + q * e), on(x - p * e, y - q * e), on(u - p * W, v - q * W), m);
    if (r() < fork)
      crack(S, on, [x, y], b + (r() < 0.5 ? 1 : -1) * (0.5 + r() * 0.6), m, { n: (n - i) >> 1, l, w: e, r, fork: fork * 0.6 });
    [u, v, W] = [x, y, e];
  }
};
// a pier: a cluster of columns, its base, its capital of leaves
export const pier = (S, x, z, h, M, { R = 0.62, n = 8, low = -0.6 } = {}) => {
  const f = at(x, 0, z);
  lathe(
    S,
    f,
    [
      [R * 2, low],
      [R * 2, 0.5],
      [R * 1.75, 0.62],
      [R * 1.7, 0.9],
      [R * 1.35, 1.15]
    ],
    8,
    M.stone,
    { turn: 0.5 }
  );
  for (let j = 0; j < 9; j++) {
    const y = lerp(1.1, h - 1.1, j / 9),
      y2 = lerp(1.1, h - 1.1, (j + 1) / 9);
    lathe(
      S,
      f,
      [
        [R, y],
        [R, y2 - 0.02]
      ],
      10,
      S.r() < 0.35 ? M.stone2 : M.stone,
      { jag: 0.03 }
    );
  }
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283 + 0.39,
      c = [Math.cos(a) * R * 1.08, Math.sin(a) * R * 1.08];
    tube(
      S,
      [0, 1, 2, 3, 4, 5].map(j => f([c[0], lerp(1, h - 1, j / 5), c[1]])),
      R * 0.24,
      i % 2 ? M.stone : M.stone2,
      { n: 6, caps: false }
    );
  }
  lathe(
    S,
    f,
    [
      [R * 1.4, h * 0.5 - 0.12],
      [R * 1.52, h * 0.5],
      [R * 1.4, h * 0.5 + 0.12]
    ],
    10,
    M.gold
  );
  for (const [y, k, q] of [
    [h - 1.15, 1.25, 11],
    [h - 0.75, 1.45, 9]
  ])
    for (let i = 0; i < q; i++) {
      const a = (i / q) * 6.283 + k;
      V.leaf(
        S,
        f([Math.cos(a) * R * k * 0.9, y, Math.sin(a) * R * k * 0.9]),
        [Math.cos(a) * 0.5, 1, Math.sin(a) * 0.5],
        0.85,
        0.5,
        i % 2 ? M.gold : M.stone,
        { n: 3, droop: -0.5, up: [Math.cos(a), 0, Math.sin(a)], fold: 0.5 }
      );
    }
  lathe(
    S,
    f,
    [
      [R * 1.2, h - 1.1],
      [R * 1.5, h - 0.4],
      [R * 1.9, h - 0.1],
      [R * 1.9, h + 0.15]
    ],
    8,
    M.stone,
    { turn: 0.5 }
  );
};
// heavy cloth from a rail a-b down to y0: pleats; tie: [how far down, to what share of its width it is held, 0 the a side or 1 the b side]
export const drape = (
  S,
  a,
  b,
  y0,
  m,
  { folds = 9, deep = 0.22, rows = 12, tie, m2 = m, hem, torn = 0, out = [0, 0, -1], r = S.r, puddle = 0 } = {}
) => {
  const n = folds * 4,
    ph = Array.from({ length: folds + 1 }, () => 0.7 + r() * 0.6),
    end = Array.from({ length: n + 1 }, (_, i) => 1 - torn * Math.pow(r(), 2) * (i % 4 === 0 ? 1 : 0.7)),
    w = v => {
      if (!tie) return 1;
      const [at_, k] = tie,
        d = Math.abs(v - at_) / (v < at_ ? at_ : 1 - at_);
      return lerp(k, v < at_ ? 1 : k + (1 - k) * 0.45, Math.pow(clamp(d), v < at_ ? 1.6 : 0.8));
    },
    P = (i, v) => {
      const u = i / n,
        q = w(v),
        U = tie && tie[2] ? 1 - (1 - u) * q : u * q,
        p = lerp3(a, b, U),
        z = deep * ph[Math.floor(i / 4)] * [0, 0.8, 1, 0.45][i % 4] * (0.55 + 0.45 * v) * (0.6 + 0.4 / Math.max(0.35, q)),
        y = lerp(p[1], y0, v * end[i]);
      return [p[0] + out[0] * z + Math.sin(v * 5 + i) * 0.03, y, p[2] + out[2] * z - (v > 0.98 ? puddle : 0) * r()];
    };
  let A = Array.from({ length: n + 1 }, (_, i) => P(i, 0));
  for (let j = 1; j <= rows; j++) {
    const B = Array.from({ length: n + 1 }, (_, i) => P(i, j / rows));
    for (let i = 0; i < n; i++) quad(S, A[i], A[i + 1], B[i + 1], B[i], hem && j === rows ? hem : i % 4 === 3 ? m2 : m);
    A = B;
  }
  if (hem)
    for (let i = 0; i < n; i++) {
      const p = lerp3(A[i], A[i + 1], 0.5);
      S.tri(A[i], A[i + 1], add(p, [0, -0.16 - r() * 0.05, 0]), hem);
    }
  return P;
};
// a festoon between two points, its folds, its fringe
export const swag = (S, a, b, sag, deep, m, hem, { n = 14, rows = 5, out = [0, 0, -1] } = {}) => {
  const L = Array.from({ length: rows + 1 }, (_, j) =>
    curve(a, b, sag * (0.12 + 0.88 * (j / rows)), n).map((p, i) =>
      add(p, mul(out, deep * Math.sin((Math.PI * i) / n) * [0.2, 1, 0.5, 1.1, 0.6, 0.9][j]))
    )
  );
  for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) quad(S, L[j][i], L[j][i + 1], L[j + 1][i + 1], L[j + 1][i], m);
  for (let i = 0; i < n * 2; i++) {
    const p = lerp3(L[rows][i >> 1], L[rows][(i >> 1) + 1], (i % 2) / 2),
      q = lerp3(L[rows][i >> 1], L[rows][(i >> 1) + 1], (i % 2) / 2 + 0.5),
      k = Math.hypot(...sub(b, a)) * 0.035;
    S.tri(p, q, add(lerp3(p, q, 0.5), [0, -k, 0]), hem);
  }
};
export const tassel = (S, p, s, m) => {
  tube(S, [p, add(p, [0, -s * 0.4, 0])], s * 0.05, m, { n: 4 });
  chunk(S, at(p[0], p[1] - s * 0.62, p[2]), [s * 0.24, s * 0.26, s * 0.24], m, { cuts: 6 });
  tube(S, [add(p, [0, -s * 0.6, 0]), add(p, [0, -s * 1.3, 0])], k => s * (0.09 + 0.09 * k), m, { n: 8, twist: 0.2 });
};
// ── light and silver ──
export const flame = (S, p, s, M) => {
  const d = (S.r() - 0.5) * s * 0.3;
  for (const [x, z] of [
    [1, 0],
    [0.3, 1]
  ])
    for (const q of [-1, 1]) {
      S.tri(add(p, [0, 0, 0]), add(p, [q * x * s * 0.24, s * 0.42, q * z * s * 0.24]), add(p, [d, s * 1.25, 0]), M.fire);
    }
  S.tri(add(p, [-s * 0.1, s * 0.1, -s * 0.06]), add(p, [s * 0.1, s * 0.1, -s * 0.06]), add(p, [d * 0.5, s * 0.7, -s * 0.06]), M.white);
};
export const candle = (S, p, h, r, M, lit = true) => {
  tube(S, [p, add(p, [0, h, 0])], r, M.wax, { n: 6 });
  for (let i = 0; i < 3; i++) {
    const a = S.r() * 6.283,
      l = h * (0.2 + S.r() * 0.5);
    tube(
      S,
      [add(p, [Math.cos(a) * r, h, Math.sin(a) * r]), add(p, [Math.cos(a) * r * 1.1, h - l, Math.sin(a) * r * 1.1])],
      r * 0.28,
      M.wax,
      { n: 3 }
    );
  }
  if (lit) flame(S, add(p, [0, h + r * 0.4, 0]), r * 3.4, M);
};
// a candelabrum: s its height. halos: one over each flame, or one for all of them
export const candelabrum = (S, f, M, { arms = 4, lit = 1, m = M.silver, L = {}, each = false, rows = 1 } = {}) => {
  lathe(
    S,
    f,
    [
      [0.27, 0],
      [0.27, 0.04],
      [0.2, 0.08],
      [0.09, 0.13],
      [0.05, 0.22],
      [0.09, 0.3],
      [0.1, 0.36],
      [0.045, 0.44],
      [0.04, 0.6],
      [0.08, 0.66],
      [0.035, 0.72],
      [0.035, 0.9]
    ],
    9,
    m,
    { jag: 0.03 }
  );
  const tip = (x, y, z) => {
    lathe(
      S,
      then(f, at(x, y, z)),
      [
        [0.012, -0.06],
        [0.07, 0],
        [0.075, 0.02],
        [0.03, 0.025],
        [0.036, 0.09]
      ],
      7,
      m
    );
    const on = S.r() < lit,
      g = f([x, y + 0.08, z]),
      k = Math.hypot(...sub(f([0, 1, 0]), f([0, 0, 0])));
    candle(S, g, (0.14 + S.r() * 0.12) * k, 0.024 * k, M, on);
    if (on && each) S.light(add(g, [0, 0.3 * k, 0]), { R: 1, k: 0, hr: 0.26 * k, halo: 0.8 });
  };
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < arms; i++) {
      const a = (i / arms) * 6.283 + j * 0.5,
        q = 0.4 - j * 0.14,
        y = 0.62 + j * 0.2,
        P = [
          [0.03, y - 0.1],
          [q * 0.4, y - 0.18],
          [q * 0.8, y - 0.1],
          [q, y + 0.1]
        ].map(([d, h]) => f([Math.cos(a) * d, h, Math.sin(a) * d]));
      tube(S, V.smooth(P, 3), k => 0.02 * Math.hypot(...sub(f([0, 1, 0]), f([0, 0, 0]))), m, { n: 5 });
      const c = f([Math.cos(a) * q * 0.45, y - 0.08, Math.sin(a) * q * 0.45]);
      V.kite(S, c, [Math.cos(a) * 0.3, 0.8, Math.sin(a) * 0.3], 0.16 * Math.hypot(...sub(f([0, 1, 0]), f([0, 0, 0]))), 0.08, m);
      tip(Math.cos(a) * q, y + 0.14, Math.sin(a) * q);
    }
  tip(0, 0.92 + (rows - 1) * 0.12, 0);
  if (lit) S.light(f([0, 1.15, -0.1]), { R: 6, k: 0.9, hr: 1.5, halo: 0.6, ...L });
};
export const goblet = (S, f, M, m = M.silver) =>
  lathe(
    S,
    f,
    [
      [0.085, 0],
      [0.08, 0.015],
      [0.018, 0.04],
      [0.016, 0.13],
      [0.03, 0.15],
      [0.08, 0.2],
      [0.092, 0.28],
      [0.085, 0.36],
      [0.07, 0.355],
      [0.06, 0.3, M.wine]
    ],
    8,
    m
  );
export const plate = (S, f, R, M, m = M.silver) =>
  lathe(
    S,
    f,
    [
      [R * 0.55, 0],
      [R, 0.045],
      [R * 0.98, 0.055],
      [R * 0.66, 0.022],
      [0.001, 0.02, M.silver2]
    ],
    12,
    m
  );
export const cloche = (S, f, R, M) => {
  plate(S, f, R * 1.25, M);
  lathe(
    S,
    f,
    [
      [R, 0.05],
      [R * 1.02, 0.12],
      [R * 0.94, R * 0.5],
      [R * 0.68, R * 0.82],
      [R * 0.3, R * 0.99],
      [0.03, R * 1.03],
      [0.028, R * 1.1],
      [0.06, R * 1.18],
      [0.04, R * 1.28],
      [0.001, R * 1.3]
    ],
    12,
    M.silver
  );
};
// a fork stuck where it fell, or lying: from p along d
export const fork = (S, p, d, l, M, up = [0, 1, 0]) => {
  const u = unit(d),
    s = unit([u[1] * up[2] - u[2] * up[1], u[2] * up[0] - u[0] * up[2], u[0] * up[1] - u[1] * up[0]]),
    P = (a, b, c = 0) => add(add(add(p, mul(u, a * l)), mul(s, b * l)), mul(up, c * l));
  quad(S, P(0, -0.035, 0.02), P(0, 0.035, 0.02), P(0.62, 0.012, 0.03), P(0.62, -0.012, 0.03), M.silver);
  quad(S, P(0.62, -0.012, 0.03), P(0.62, 0.012, 0.03), P(0.74, 0.06, 0.02), P(0.74, -0.06, 0.02), M.silver);
  for (let i = 0; i < 4; i++) {
    const b = -0.05 + i * 0.033;
    quad(S, P(0.73, b - 0.008, 0.02), P(0.73, b + 0.012, 0.02), P(1, b + 0.006, 0.04), P(1, b - 0.002, 0.04), M.silver);
  }
};
// ── the furniture ──
export const chair = (S, f, M, { broken = false } = {}) => {
  const w = 0.32;
  for (const [x, z] of [
    [-w, -w],
    [w, -w],
    [-w, w],
    [w, w]
  ]) {
    if (broken && x > 0 && z < 0) continue;
    lathe(
      S,
      then(f, at(x, 0, z)),
      [
        [0.05, 0],
        [0.055, 0.08],
        [0.03, 0.12],
        [0.05, 0.3],
        [0.035, 0.42],
        [0.05, 0.52]
      ],
      5,
      M.wood
    );
  }
  beam(S, f([-w, 0.2, -w]), f([w, 0.2, w]), 0.04, M.wood, { cut: 2 });
  beam(S, f([w, 0.2, -w]), f([-w, 0.2, w]), 0.04, M.wood, { cut: 2 });
  box(S, f, [-w - 0.05, 0.5, -w - 0.05], [w + 0.05, 0.58, w + 0.05], M.wood, { cut: 2 });
  chunk(S, then(f, at(0, 0.55, 0)), [w * 2.05, 0.16, w * 2.05], M.velvet, { cuts: 8, bite: 0.2 });
  // the high back: two posts, velvet between them, a crest that is a shell
  for (const x of [-w, w]) tube(S, [f([x, 0.55, w]), f([x * 1.02, 1.2, w + 0.05]), f([x, 1.86, w + 0.16])], 0.042, M.wood, { n: 5 });
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 3; i++) {
      const X = k => lerp(-w + 0.05, w - 0.05, k / 3),
        Y = k => lerp(0.76, 1.68, k / 4),
        Z = k => w + 0.02 + 0.1 * (k / 4) ** 1.5 - 0.03;
      quad(S, f([X(i), Y(j), Z(j)]), f([X(i + 1), Y(j), Z(j)]), f([X(i + 1), Y(j + 1), Z(j + 1)]), f([X(i), Y(j + 1), Z(j + 1)]), M.velvet);
      quad(
        S,
        f([X(i), Y(j), Z(j) + 0.07]),
        f([X(i + 1), Y(j), Z(j) + 0.07]),
        f([X(i + 1), Y(j + 1), Z(j + 1) + 0.07]),
        f([X(i), Y(j + 1), Z(j + 1) + 0.07]),
        M.velvet
      );
    }
  for (const y of [0.72, 1.72])
    beam(S, f([-w, y, w + (y > 1 ? 0.12 : 0.02)]), f([w, y, w + (y > 1 ? 0.12 : 0.02)]), 0.08, M.wood, { h: 0.07, cut: 3 });
  for (let i = 0; i < 7; i++) {
    const a = (i / 6) * Math.PI;
    V.kite(
      S,
      f([0, 1.74, w + 0.13]),
      sub(f([Math.cos(a), Math.sin(a) + 0.12, 0]), f([0, 0, 0])),
      0.27 * Math.hypot(...sub(f([0, 1, 0]), f([0, 0, 0]))),
      0.1,
      M.gold,
      [0, 0, 1]
    );
  }
  for (const x of [-w, w]) chunk(S, then(f, at(x, 1.84, w + 0.16)), [0.11, 0.15, 0.11], M.gold, { cuts: 6 });
};
// the great chandelier that has come down: two rings of brass, their arms, its candles, its drops of crystal, its chain
export const chandelier = (S, f, M, { R = 2.1, lit = 0.6 } = {}) => {
  const c = (a, r, y) => f([Math.cos(a) * r, y, Math.sin(a) * r]);
  for (const [r, y, n] of [
    [R, 0.55, 26],
    [R * 0.56, 1.35, 18]
  ]) {
    for (let i = 0; i < n; i++) {
      const [a, b] = [(i / n) * 6.283, ((i + 1) / n) * 6.283];
      beam(S, c(a, r, y), c(b, r, y), 0.09, M.brass, { h: 0.2, cut: 1 });
      beam(S, c(a, r * 1.03, y + 0.12), c(b, r * 1.03, y + 0.12), 0.05, M.gold, { cut: 1 });
      // a drop of crystal under it
      const p = c(a, r, y - 0.12),
        q = c(a, r, y - 0.42 - (i % 2) * 0.12);
      chunk(S, at(...lerp3(p, q, 0.8)), [0.08, 0.2, 0.08], M.crystal, { cuts: 6, foot: false });
      tube(S, [p, lerp3(p, q, 0.7)], 0.008, M.crystal, { n: 3 });
    }
    const k = r > R * 0.8 ? 12 : 7;
    for (let i = 0; i < k; i++) {
      const a = (i / k) * 6.283 + 0.2;
      tube(S, V.smooth([c(a, 0.14, y - 0.1), c(a, r * 0.4, y - 0.28), c(a, r * 0.8, y - 0.1), c(a, r, y + 0.05)], 3), 0.04, M.brass, {
        n: 5
      });
      lathe(
        S,
        then(f, at(Math.cos(a) * r, y + 0.1, Math.sin(a) * r)),
        [
          [0.05, 0],
          [0.15, 0.08],
          [0.16, 0.12],
          [0.05, 0.12]
        ],
        8,
        M.gold
      );
      const on = S.r() < lit,
        g = c(a, r, y + 0.2);
      candle(S, g, 0.24 + S.r() * 0.16, 0.05, M, on);
      if (on) S.light(add(g, [0, 0.55, 0]), { R: 3, k: 0.6, hr: 0.6, halo: 0.75 });
    }
  }
  lathe(
    S,
    f,
    [
      [0.001, -0.1],
      [0.2, 0.05],
      [0.3, 0.3],
      [0.2, 0.5],
      [0.1, 0.7],
      [0.16, 1],
      [0.24, 1.3],
      [0.1, 1.6],
      [0.07, 2.1],
      [0.16, 2.3],
      [0.02, 2.5]
    ],
    10,
    M.brass
  );
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * 6.283,
      P = curve(c(a, 0.12, 2.1), c(a, R, 0.7), 0.25, 9);
    tube(S, P, 0.02, M.gold, { n: 3 });
    for (let j = 1; j < 9; j++) chunk(S, at(...add(P[j], [0, -0.07, 0])), [0.075, 0.13, 0.075], M.crystal, { cuts: 6, foot: false });
  }
};
export const chain = (S, P, s, m) => {
  for (let i = 0; i + 1 < P.length; i++) {
    const a = P[i],
      b = P[i + 1],
      d = unit(sub(b, a)),
      u = i % 2 ? [0, 1, 0] : unit([-d[2], 0.01, d[0]]),
      c = lerp3(a, b, 0.5),
      l = Math.hypot(...sub(b, a)) * 0.68;
    tube(
      S,
      Array.from({ length: 9 }, (_, j) => add(c, add(mul(d, Math.cos(j * 0.7854) * l), mul(u, Math.sin(j * 0.7854) * s)))),
      s * 0.3,
      m,
      { n: 4 }
    );
  }
};
// one of the family, in oils: who: 0 a lady and her ruff, 1 an admiral who has the head of a pike, 2 an old man with a beard, 3 a child and a crab
export const portrait = (S, f, w, h, who, M) => {
  const a = w / 2,
    b = h / 2,
    z = -0.12;
  for (const [x0, y0, x1, y1] of [
    [-a - 0.28, -b - 0.28, a + 0.28, -b],
    [-a - 0.28, b, a + 0.28, b + 0.28],
    [-a - 0.28, -b, -a, b],
    [a, -b, a + 0.28, b]
  ]) {
    box(S, f, [x0, y0, -0.18], [x1, y1, 0.06], M.gold, { cut: 6, wob: 0.03 });
    box(S, f, [x0 + 0.08, y0 + 0.08, -0.25], [x1 - 0.08, y1 - 0.08, -0.1], M.brass, { cut: 5, wob: 0.02 });
  }
  for (const [x, y] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
    [0, 1.02]
  ])
    for (let i = 0; i < 6; i++)
      V.kite(
        S,
        f([x * (a + 0.14), y * (b + 0.14), -0.24]),
        sub(f([Math.cos(i * 1.047), Math.sin(i * 1.047), 0]), f([0, 0, 0])),
        0.3,
        0.16,
        M.gold,
        [0, 0, 1]
      );
  const T = (ps, m, d = 0) =>
      S.face(
        ps.map(([x, y]) => f([x * a, y * b, z - d])),
        m
      ),
    nx = 4,
    ny = 5;
  for (let i = 0; i < nx; i++)
    for (let j = 0; j < ny; j++)
      T(
        [
          [-1 + (2 * i) / nx, -1 + (2 * j) / ny],
          [-1 + (2 * (i + 1)) / nx, -1 + (2 * j) / ny],
          [-1 + (2 * (i + 1)) / nx, -1 + (2 * (j + 1)) / ny],
          [-1 + (2 * i) / nx, -1 + (2 * (j + 1)) / ny]
        ],
        S.r() < 0.5 ? M.oil : M.oil2
      );
  const coat = [M.velvet, M.navy, M.oil3, M.velvet][who];
  T(
    [
      [-0.86, -1],
      [-0.7, -0.35],
      [-0.3, -0.08],
      [0, -0.02],
      [0.3, -0.08],
      [0.7, -0.35],
      [0.86, -1]
    ],
    coat,
    0.02
  );
  T(
    [
      [-0.1, -0.1],
      [0.1, -0.1],
      [0.16, -1],
      [-0.16, -1]
    ],
    who === 1 ? M.linen : M.gold,
    0.03
  );
  if (who === 0 || who === 3) {
    for (let i = 0; i < 16; i++) {
      const t = (i / 16) * 6.283,
        t2 = ((i + 1) / 16) * 6.283,
        q = i % 2 ? 1 : 0.86;
      T(
        [
          [0, 0.06],
          [Math.cos(t) * 0.52 * q, 0.02 + Math.sin(t) * 0.2 * q],
          [Math.cos(t2) * 0.52, 0.02 + Math.sin(t2) * 0.2]
        ],
        i % 2 ? M.linen : M.linen2,
        0.04
      );
    }
  }
  if (who === 1) {
    // the pike looks to the left, his hat on
    T(
      [
        [-0.62, 0.3],
        [-0.15, 0.48],
        [0.22, 0.5],
        [0.34, 0.2],
        [0.2, -0.06],
        [-0.1, 0.08],
        [-0.6, 0.22]
      ],
      M.scale,
      0.05
    );
    T(
      [
        [-0.6, 0.22],
        [-0.1, 0.08],
        [-0.05, 0.16],
        [-0.55, 0.255]
      ],
      M.linen,
      0.06
    );
    T(
      [
        [-0.12, 0.33],
        [-0.04, 0.4],
        [0.03, 0.33],
        [-0.04, 0.27]
      ],
      M.gold,
      0.07
    );
    T(
      [
        [-0.42, 0.52],
        [0, 0.86],
        [0.46, 0.54],
        [0.1, 0.62],
        [-0.1, 0.62]
      ],
      M.navy,
      0.08
    );
    T(
      [
        [-0.42, 0.5],
        [-0.1, 0.6],
        [0.1, 0.6],
        [0.46, 0.52],
        [0.1, 0.54],
        [-0.1, 0.54]
      ],
      M.gold,
      0.09
    );
    for (const x of [-0.55, 0.55])
      T(
        [
          [x - 0.16, -0.24],
          [x + 0.16, -0.3],
          [x + 0.2, -0.46],
          [x - 0.2, -0.42]
        ],
        M.gold,
        0.05
      );
  } else {
    const y = who === 3 ? 0.24 : 0.36;
    T(
      [
        [-0.24, y + 0.14],
        [-0.12, y + 0.27],
        [0.12, y + 0.27],
        [0.24, y + 0.14],
        [0.2, y - 0.12],
        [0.06, y - 0.26],
        [-0.06, y - 0.26],
        [-0.2, y - 0.12]
      ],
      M.skin,
      0.05
    );
    T(
      [
        [0.02, y + 0.1],
        [0.24, y + 0.14],
        [0.2, y - 0.12],
        [0.06, y - 0.26],
        [0.03, y - 0.1]
      ],
      M.skin2,
      0.055
    );
    for (const x of [-0.1, 0.1])
      T(
        [
          [x - 0.05, y + 0.04],
          [x, y + 0.065],
          [x + 0.05, y + 0.04],
          [x, y + 0.02]
        ],
        M.dark,
        0.06
      );
    T(
      [
        [-0.07, y - 0.13],
        [0, y - 0.115],
        [0.07, y - 0.13],
        [0, y - 0.155]
      ],
      M.velvet,
      0.06
    );
    T(
      [
        [-0.3, y - 0.05],
        [-0.32, y + 0.22],
        [-0.12, y + 0.4],
        [0.14, y + 0.4],
        [0.32, y + 0.2],
        [0.3, y - 0.05],
        [0.22, y + 0.14],
        [0, y + 0.22],
        [-0.22, y + 0.14]
      ],
      who === 2 ? M.linen2 : who === 0 ? M.brass : M.dark,
      0.06
    );
    if (who === 2)
      T(
        [
          [-0.2, y - 0.08],
          [0.2, y - 0.08],
          [0.24, y - 0.3],
          [0, y - 0.66],
          [-0.24, y - 0.3]
        ],
        M.linen2,
        0.065
      );
    if (who === 3)
      T(
        [
          [-0.3, -0.5],
          [0, -0.38],
          [0.3, -0.5],
          [0.22, -0.66],
          [-0.22, -0.66]
        ],
        M.coral,
        0.05
      );
  }
};
// ── what the sea has brought ──
export const coral = (S, p, h, m, { d = [0, 1, 0], depth = 4, r = h * 0.075, spread = 0.75, flat = 0.4, m2 = m } = {}) => {
  const go = (q, v, l, w, n) => {
    const e = add(q, mul(v, l));
    tube(S, [q, lerp3(q, add(e, [(S.r() - 0.5) * l * 0.2, 0, 0]), 0.5), e], k => w * (1 - 0.25 * k), n % 2 ? m : m2, { n: 5, caps: !n });
    if (!n) return;
    const c = S.r() < 0.35 ? 3 : 2;
    for (let i = 0; i < c; i++) {
      const a = (i - (c - 1) / 2) * spread * (0.9 + S.r() * 0.5) + (S.r() - 0.5) * 0.3,
        w2 = unit([v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a), v[2] + (S.r() - 0.5) * flat]);
      go(e, w2, l * (0.66 + S.r() * 0.22), w * 0.7, n - 1);
    }
  };
  go(p, unit(d), h * 0.3, r, depth);
};
// a long weed that hangs or stands, waving
export const weed = (S, p, len, m, { up = 1, w = 0.12 } = {}) => {
  const n = 7,
    a = S.r() * 6.283,
    P = i => add(p, [Math.sin(a + i * 0.9) * len * 0.05 * i * 0.5, (up * len * i) / n, Math.cos(a + i) * len * 0.02 * i]);
  for (let i = 0; i < n; i++) {
    const q = k => w * Math.sin(Math.PI * Math.min(1, 0.12 + (k / n) * 0.88)) * (k % 2 ? 1 : 0.72),
      [x, y] = [P(i), P(i + 1)];
    quad(S, add(x, [-q(i), 0, 0]), x, y, add(y, [-q(i + 1), 0, 0]), m);
    quad(S, x, add(x, [q(i), 0, 0.02]), add(y, [q(i + 1), 0, 0.02]), y, m);
  }
};
export const shell = (S, f, s, m) => {
  const n = 9;
  for (let i = 0; i < n; i++) {
    const a = Math.PI * (0.08 + (i / n) * 0.84),
      b = Math.PI * (0.08 + ((i + 1) / n) * 0.84),
      q = (t, r, h) => f([Math.cos(t) * r * s, h * s, Math.sin(t) * r * s]);
    quad(S, q(a, 0.12, 0.06), q(b, 0.12, 0.06), q(b, 0.7, 0.3 + (i % 2) * 0.06), q(a, 0.7, 0.36 - (i % 2) * 0.06), m);
    S.tri(q(a, 0.7, 0.36 - (i % 2) * 0.06), q(b, 0.7, 0.3 + (i % 2) * 0.06), q((a + b) / 2, 1, 0.1), m);
  }
};
export const starfish = (S, f, s, m) => {
  for (let i = 0; i < 5; i++) {
    const a = i * 1.2566;
    for (const q of [-1, 1])
      S.tri(
        f([0, s * 0.18, 0]),
        f([Math.cos(a) * s, 0.01, Math.sin(a) * s]),
        f([Math.cos(a + q * 0.6283) * s * 0.36, 0.02, Math.sin(a + q * 0.6283) * s * 0.36]),
        m
      );
  }
};
