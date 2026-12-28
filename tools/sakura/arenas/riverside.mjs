// What people have left by the deep pool (pool.mjs), in facets: a gate in the water and its shrine, the little saints of stone, a mill and
// its wheel, a bridge of ropes, a flat boat, lights set adrift.
import { add, mul, lerp, lerp3, clamp, unit, sub, hex } from "./facets.mjs";
import { at, then, box, beam, tube, curve, lathe, chunk, quad, gable } from "./shapes.mjs";
import * as V from "./plants.mjs";

// a folded paper, as on a sacred rope
export const shide = (S, p, s, m) => {
  let q = p;
  for (let j = 0; j < 4; j++) {
    const d = (j % 2 ? -0.7 : 0.7) * s,
      b = add(q, [s, 0, 0]);
    quad(S, q, b, add(q, [s + d, -1.7 * s, -0.12 * s]), add(q, [d, -1.7 * s, -0.12 * s]), m);
    q = add(q, [d, -1.7 * s, -0.12 * s]);
  }
};
// a rope of straw between two points: twisted, thicker in the middle, its papers and tassels
export const sacred = (S, a, b, sag, R, M, { n = 22, papers = 5, s = 0.2 } = {}) => {
  const P = curve(a, b, sag, n);
  tube(S, P, k => R * (0.4 + 0.75 * Math.sin(Math.PI * k)), M.rope, { n: 6, twist: 0.7 });
  for (let i = 0; i < papers; i++) {
    const p = add(P[Math.round(((i + 0.5) / papers) * n)], [0, -R * 0.6, -R * 0.4]);
    if (i % 2 === 0) shide(S, p, s, M.paper0);
    else
      for (let j = 0; j < 7; j++) tube(S, [p, add(p, [(S.r() - 0.5) * s * 1.6, -s * 4.6, (S.r() - 0.5) * s])], s * 0.19, M.rope, { n: 3 });
  }
};
// a gate that stands in the water: h from the water to its lintel
export const torii = (S, f, M, { h = 7, w = 6, wet = 1.4, low = -1 } = {}) => {
  const W = w / 2,
    R = h * 0.058;
  for (const s of [-1, 1]) {
    const foot = [s * (W + h * 0.03), low, 0],
      top = [s * W, h, 0],
      P = Array.from({ length: 9 }, (_, i) => lerp3(foot, top, i / 8));
    // red above, black with the water's mark below, a collar of weed
    for (let i = 0; i < 8; i++)
      tube(S, [f(P[i]), f(P[i + 1])], R * (1.06 - 0.02 * i), P[i][1] < wet * 0.55 ? M.black : i % 3 === 1 ? M.red2 : M.red, {
        n: 9,
        caps: i === 7
      });
    lathe(
      S,
      then(f, at(s * (W + h * 0.02), 0, 0)),
      [
        [R * 1.5, low],
        [R * 1.45, wet * 0.5],
        [R * 1.15, wet * 0.72]
      ],
      9,
      M.black,
      { jag: 0.06 }
    );
    for (let i = 0; i < 16; i++) {
      const a = S.r() * 6.283;
      V.kite(
        S,
        f([s * (W + h * 0.02) + Math.cos(a) * R * 1.4, wet * (0.3 + S.r() * 0.5), Math.sin(a) * R * 1.4]),
        [Math.cos(a) * 0.3, -1, Math.sin(a) * 0.3 - 0.1],
        wet * (0.3 + S.r() * 0.3),
        R * 0.5,
        M.moss
      );
    }
    // the small posts that hold it up, before and behind
    for (const z of [-1, 1]) {
      const zz = z * h * 0.19;
      tube(S, [f([s * (W + h * 0.03), low, zz * 1.06]), f([s * W, h * 0.36, zz])], R * 0.6, M.red, { n: 7 });
      box(S, f, [s * W - R * 0.95, h * 0.36, zz - R * 0.95], [s * W + R * 0.95, h * 0.36 + R * 0.35, zz + R * 0.95], M.black);
    }
    for (const y of [0.17, 0.29])
      beam(S, f([s * W, h * y, -h * 0.23]), f([s * W, h * y, h * 0.23]), R * 0.55, M.red, { h: R * 0.8, cut: 3 });
    lathe(
      S,
      then(f, at(s * W, h - R * 0.5, 0)),
      [
        [R * 1.25, 0],
        [R * 1.4, R * 0.5]
      ],
      9,
      M.black
    );
  }
  beam(S, f([-W * 1.28, h * 0.78, 0]), f([W * 1.28, h * 0.78, 0]), R * 0.85, M.red, { h: R * 1.35, cut: 9 });
  for (const s of [-1, 1])
    for (const q of [-1, 1])
      box(
        S,
        f,
        [s * W + q * R * 1.35 - R * 0.4, h * 0.78 + R * 0.6, -R * 0.55],
        [s * W + q * R * 1.35 + R * 0.4, h * 0.78 + R, R * 0.55],
        M.black
      );
  // the name of the place, between the two beams
  box(S, f, [-h * 0.055, h * 0.8, -R * 0.75], [h * 0.055, h * 0.985, -R * 0.2], M.black);
  box(S, f, [-h * 0.038, h * 0.815, -R * 0.85], [h * 0.038, h * 0.965, -R * 0.7], M.gold, { cut: 3 });
  // the two great beams, one over the other, that rise at their ends; the roof of planks, its moss
  const c = (k, y) => [k * W * 1.62, h + y + h * 0.085 * Math.pow(Math.abs(k), 2.4), 0],
    n = 14;
  for (let i = 0; i < n; i++) {
    const a = -1 + (2 * i) / n,
      b = -1 + (2 * (i + 1)) / n;
    beam(S, f(c(a, R * 0.45)), f(c(b, R * 0.45)), R * 1.35, i % 4 === 2 ? M.red2 : M.red, { h: R * 1.05, cut: 1 });
    beam(S, f(c(a * 1.03, R * 1.4)), f(c(b * 1.03, R * 1.4)), R * 1.75, M.red, { h: R * 0.9, cut: 1 });
    beam(S, f(c(a * 1.06, R * 2.1)), f(c(b * 1.06, R * 2.1)), R * 2.3, S.r() < 0.4 ? M.moss : M.black, { h: R * 0.55, cut: 1 });
    if (S.r() < 0.7) V.tuft(S, f(c((a + b) / 2, R * 2.3)), h * 0.04, M.moss, 6);
  }
  sacred(S, f([-W * 0.93, h * 0.75, -R * 1.2]), f([W * 0.93, h * 0.75, -R * 1.2]), h * 0.09, h * 0.03, M, { papers: 7, s: h * 0.024 });
};
// a small shrine on its rock: steps, a box of old wood, its doors of lattice and the light behind, a roof of bark that bends
export const shrine = (S, f, M, N) => {
  for (const [y, h, w, d] of [
    [-0.6, 1, 3.1, 2.7],
    [0.4, 0.5, 2.7, 2.35]
  ])
    for (let i = 0; i < 9; i++) {
      const x = -w + (i * 2 * w) / 9;
      box(
        S,
        f,
        [x + 0.02, y, -d],
        [x + (2 * w) / 9 - 0.02, y + h + (S.r() - 0.5) * 0.06, d],
        N(x, y * 3) > 0.55 ? M.moss : S.r() < 0.4 ? M.stone2 : M.stone,
        { wob: 0.05 }
      );
    }
  for (let i = 0; i < 6; i++) {
    const y = -0.9 + i * 0.3;
    for (let j = 0; j < 3; j++)
      box(
        S,
        f,
        [-1.05 + j * 0.7, y - 0.3, -4.5 + i * 0.36],
        [-0.37 + j * 0.7, y + (S.r() - 0.5) * 0.04, -2.2],
        S.r() < 0.4 ? M.moss : M.stone,
        { wob: 0.05 }
      );
  }
  const Y = 0.95,
    H = 2.5,
    w = 1.75,
    d = 1.35;
  box(S, f, [-w - 0.5, Y, -d - 0.7], [w + 0.5, Y + 0.2, d + 0.5], M.wood, { cut: 8 });
  box(S, f, [-w + 0.1, Y + 0.2, -d + 0.15], [w - 0.1, Y + H, d], M.wood2, { cut: 5 });
  for (const x of [-w, -0.72, 0.72, w]) {
    beam(S, f([x, Y + 0.2, -d]), f([x, Y + H, -d]), 0.2, M.red, { cut: 4 });
    box(S, f, [x - 0.2, Y + H - 0.02, -d - 0.2], [x + 0.2, Y + H + 0.18, -d + 0.2], M.gold);
  }
  for (const y of [0.34, H * 0.8, H - 0.05]) beam(S, f([-w, Y + y, -d]), f([w, Y + y, -d]), 0.15, M.red, { h: 0.2, cut: 6 });
  // the doors: lattice, the lamp of the god behind it
  for (const [a, b] of [
    [-w + 0.12, -0.84],
    [-0.62, 0.62],
    [0.84, w - 0.12]
  ]) {
    box(S, f, [a, Y + 0.44, -d + 0.07], [b, Y + H * 0.78, -d + 0.13], M.pane, { cut: 4 });
    const n = Math.round((b - a) / 0.13);
    for (let i = 1; i < n; i++)
      beam(
        S,
        f([lerp(a, b, i / n), Y + 0.44, -d + 0.02]),
        f([lerp(a, b, i / n), Y + H * 0.78, -d + 0.02]),
        i === n / 2 ? 0.09 : 0.032,
        M.wood,
        { cut: 1 }
      );
    for (let i = 1; i < 7; i++)
      beam(S, f([a, Y + 0.44 + i * 0.22, -d + 0.02]), f([b, Y + 0.44 + i * 0.22, -d + 0.02]), 0.032, M.wood, { cut: 1 });
  }
  S.light(f([0, Y + 1.3, -d - 0.9]), { R: 5.2, k: 1, hr: 2, halo: 0.55 });
  // brackets, rafters, the roof; its two horns and its log
  for (let i = 0; i <= 12; i++)
    beam(
      S,
      f([-w - 0.7 + (i * (2 * w + 1.4)) / 12, Y + H + 0.16, -d - 1.05]),
      f([-w - 0.7 + (i * (2 * w + 1.4)) / 12, Y + H + 1, 0]),
      0.09,
      i % 2 ? M.red : M.wood,
      { cut: 2 }
    );
  gable(S, f, {
    w: 5.3,
    d: 5,
    y0: Y + H + 0.12,
    y1: Y + H + 2.05,
    rows: 9,
    cols: 22,
    m: M.thatch,
    m2: M.wood2,
    moss: M.moss,
    N,
    sag: 1.55,
    lap: 0.1,
    mEnd: M.wood
  });
  for (const x of [-2.5, 2.5])
    for (const s of [-1, 1]) beam(S, f([x, Y + H + 1.5, s * 0.62]), f([x, Y + H + 3, -s * 0.68]), 0.13, M.red, { h: 0.2, cut: 3 });
  for (let i = -2; i <= 2; i++) tube(S, [f([i * 0.95, Y + H + 2.2, -0.42]), f([i * 0.95, Y + H + 2.2, 0.42])], 0.17, M.gold, { n: 7 });
  sacred(S, f([-w + 0.1, Y + H * 0.93, -d - 0.25]), f([w - 0.1, Y + H * 0.93, -d - 0.25]), 0.3, 0.15, M, { papers: 5, s: 0.13, n: 16 });
  // the box for the coins, two vases, the bell's cord
  box(S, f, [-0.55, Y + 0.2, -d - 0.62], [0.55, Y + 0.62, -d - 0.2], M.wood, { cut: 3 });
  for (let i = 0; i < 6; i++)
    beam(S, f([-0.45 + i * 0.18, Y + 0.65, -d - 0.6]), f([-0.45 + i * 0.18, Y + 0.65, -d - 0.22]), 0.05, M.black, { cut: 1 });
  tube(S, [f([0.02, Y + H * 0.92, -d - 0.45]), f([0, Y + 1.6, -d - 0.5]), f([0.03, Y + 0.85, -d - 0.48])], 0.06, M.red, {
    n: 5,
    twist: 0.8,
    m2: M.paper0
  });
};
// a little saint of stone: robe, hands joined, a bib somebody has sewn for him
export const jizo = (S, f, M, { hat = 0, staff = false, moss = 0.4, bib = M.red } = {}) => {
  const c = (r, y) => [r, y];
  // his lotus
  lathe(S, f, [c(0.42, 0), c(0.43, 0.14), c(0.34, 0.2), c(0.3, 0.26)], 8, M.stone2, { jag: 0.05 });
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * 6.283;
    V.leaf(
      S,
      f([Math.cos(a) * 0.27, 0.24, Math.sin(a) * 0.27]),
      sub(f([Math.cos(a), 0.55, Math.sin(a)]), f([0, 0, 0])),
      0.24,
      0.2,
      M.stone,
      { n: 2, droop: -0.5, fold: 0.6 }
    );
  }
  const g = then(f, at(0, 0, 0, { s: [1, 1, 0.82] }));
  lathe(S, g, [c(0.27, 0.26), c(0.31, 0.45), c(0.29, 0.75), c(0.3, 0.98), c(0.27, 1.14), c(0.15, 1.23), c(0.1, 1.27)], 10, M.stone, {
    jag: 0.05
  });
  // sleeves that fall from the joined hands
  for (const s of [-1, 1]) {
    tube(S, [g([s * 0.27, 1.08, -0.04]), g([s * 0.31, 0.85, -0.14]), g([s * 0.06, 0.83, -0.36])], k => 0.1 - 0.03 * k, M.stone, { n: 6 });
    quad(S, g([s * 0.3, 0.86, -0.12]), g([s * 0.08, 0.8, -0.33]), g([s * 0.1, 0.42, -0.35]), g([s * 0.27, 0.48, -0.24]), M.stone2);
  }
  chunk(S, then(g, at(0, 0.78, -0.4)), [0.12, 0.2, 0.09], M.stone, { cuts: 6 });
  // his head: round, long ears, eyes closed
  const h = then(f, at(0, 1.2, -0.02, { s: 1.34 }));
  lathe(S, h, [c(0.1, 0), c(0.19, 0.07), c(0.225, 0.2), c(0.21, 0.34), c(0.13, 0.44), c(0.001, 0.48)], 10, M.stone, { jag: 0.03 });
  for (const s of [-1, 1]) {
    chunk(S, then(h, at(s * 0.215, 0.1, 0)), [0.05, 0.2, 0.09], M.stone, { cuts: 4 });
    quad(S, h([s * 0.035, 0.225, -0.244]), h([s * 0.09, 0.19, -0.238]), h([s * 0.15, 0.228, -0.2]), h([s * 0.09, 0.218, -0.238]), M.black);
    quad(
      S,
      h([s * 0.022, 0.285, -0.235]),
      h([s * 0.09, 0.318, -0.222]),
      h([s * 0.16, 0.285, -0.18]),
      h([s * 0.09, 0.292, -0.228]),
      M.black
    );
  }
  S.tri(h([0, 0.26, -0.235]), h([-0.032, 0.145, -0.262]), h([0.032, 0.145, -0.262]), M.paper0);
  quad(S, h([-0.055, 0.108, -0.226]), h([0, 0.084, -0.238]), h([0.055, 0.108, -0.226]), h([0, 0.103, -0.238]), M.black);
  chunk(S, then(h, at(0, 0.335, -0.215)), [0.035, 0.035, 0.03], M.gold, { cuts: 4 });
  // the bib: pleats, a white hem, its strings
  const n = 7,
    e = (i, k) => {
      const a = (i / n - 0.5) * 2.3;
      return f([
        Math.sin(a) * (0.19 + 0.11 * k),
        1.23 - k * (0.27 + 0.08 * Math.cos(a)),
        -Math.cos(a) * (0.18 + 0.12 * k + (i % 2) * 0.018) - 0.03
      ]);
    };
  for (let i = 0; i < n; i++) {
    quad(S, e(i, 0), e(i + 1, 0), e(i + 1, 0.86), e(i, 0.86), bib);
    quad(S, e(i, 0.86), e(i + 1, 0.86), e(i + 1, 1), e(i, 1), M.paper0);
  }
  if (hat) {
    // a cap of wool
    lathe(
      S,
      then(h, at(0, 0.25, 0, { rx: -8 })),
      [c(0.25, 0), c(0.255, 0.07), c(0.225, 0.09), c(0.2, 0.2), c(0.09, 0.29), c(0.001, 0.31)],
      10,
      bib,
      { jag: 0.05 }
    );
    lathe(S, then(h, at(0, 0.24, 0, { rx: -8 })), [c(0.245, 0), c(0.265, 0.02), c(0.262, 0.075)], 10, M.paper0);
  } else if (S.r() < moss)
    for (let i = 0; i < 9; i++) {
      const a = S.r() * 6.283,
        q = S.r() * 0.13;
      V.tuft(S, h([Math.cos(a) * q, 0.44 - q * 0.5, Math.sin(a) * q]), 0.06, M.moss, 5);
    }
  if (staff) {
    tube(S, [f([0.36, 0, -0.26]), f([0.36, 1.86, -0.26])], 0.022, M.gold, { n: 5 });
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * 6.283,
        b = ((i + 1) / 10) * 6.283,
        q = t => f([0.36 + Math.sin(t) * 0.12, 1.98 - Math.cos(t) * 0.14, -0.26]);
      beam(S, q(a), q(b), 0.024, M.gold, { cut: 1 });
    }
    for (const s of [-1, 1])
      for (const k of [0, 0.05])
        beam(S, f([0.36 + s * (0.08 + k), 1.9, -0.26]), f([0.36 + s * (0.1 + k), 1.8, -0.27]), 0.018, M.gold, { cut: 1 });
  }
};
// a light set adrift: a raft of wood, four posts, its paper box
export const drift = (S, p, s, M, { c = "#ffb14a", via, m = M.paper, R = 3.4, k = 0.9, halo = 0.9 } = {}) => {
  const f = at(p[0], p[1], p[2], { s, ry: 20 + S.r() * 50, rz: (S.r() - 0.5) * 5 });
  box(S, f, [-0.34, -0.06, -0.34], [0.34, 0.05, 0.34], M.wood, { cut: 2 });
  for (const x of [-1, 1])
    for (const z of [-1, 1]) beam(S, f([x * 0.24, 0.05, z * 0.24]), f([x * 0.24, 0.74, z * 0.24]), 0.035, M.wood, { cut: 1 });
  for (let i = 0; i < 4; i++) {
    const g = then(f, at(0, 0, 0, { ry: i * 90 }));
    for (let j = 0; j < 3; j++)
      quad(
        S,
        g([-0.23, 0.08 + j * 0.21, -0.235]),
        g([0.23, 0.08 + j * 0.21, -0.235]),
        g([0.23, 0.29 + j * 0.21, -0.235]),
        g([-0.23, 0.29 + j * 0.21, -0.235]),
        j === 1 ? m : M.paper2
      );
    beam(S, g([-0.25, 0.72, -0.24]), g([0.25, 0.72, -0.24]), 0.035, M.wood, { cut: 1 });
  }
  S.light(f([0, 0.42, 0]), { R: R * s, k, hr: 1.25 * s, halo, c: hex(c), ...(via ? { via } : {}) });
};
// a bridge of ropes from a to b, high over the water
export const ropeBridge = (S, a, b, sag, M, { n = 56, w = 1.5, r = S.r } = {}) => {
  const P = curve(a, b, sag, n),
    H = curve(add(a, [0, 1.25, 0]), add(b, [0, 1.25, 0]), sag * 1.02, n),
    z = (p, q) => add(p, [0, 0, q]);
  for (const s of [-w / 2, w / 2]) {
    tube(
      S,
      P.map(p => z(p, s)),
      0.085,
      M.rope,
      { n: 4, twist: 1 }
    );
    tube(
      S,
      H.map(p => z(p, s * 1.15)),
      0.07,
      M.rope,
      { n: 4, twist: 1 }
    );
    for (let i = 1; i < n; i++) {
      const j = Math.min(n, i + 1);
      tube(S, [z(P[i], s), z(H[i], s * 1.15)], 0.028, M.rope, { n: 3, caps: false });
      if (i % 2) tube(S, [z(P[i], s), z(H[j], s * 1.15)], 0.022, M.rope, { n: 3, caps: false });
    }
    // the posts at both ends, bound with rope
    for (const [q, d] of [
      [a, -1],
      [b, 1]
    ]) {
      beam(S, add(q, [d * 0.3, -1.6, s * 1.15]), add(q, [d * 0.5, 2, s * 1.15]), 0.36, M.wood, { cut: 4 });
      tube(S, [add(q, [d * 0.4, 1.05, s * 1.15]), add(q, [d * 0.42, 1.5, s * 1.15])], 0.26, M.rope, { n: 6 });
    }
  }
  for (let i = 0; i < n; i++) {
    if (r() < 0.07) continue; // a plank has gone
    const p = lerp3(P[i], P[i + 1], 0.5),
      t = (r() - 0.5) * 0.12,
      d = Math.abs(P[i + 1][0] - P[i][0]) * 0.42;
    box(
      S,
      at(p[0], p[1] + 0.05, p[2], { rz: r() < 0.06 ? 26 : (r() - 0.5) * 7 }),
      [-d, -0.05, -w / 2 - 0.15 + t],
      [d, 0.05, w / 2 + 0.15 + t],
      r() < 0.4 ? M.wood2 : M.wood
    );
  }
  // strips of cloth, knotted by those who got across
  for (let i = 0; i < 30; i++) {
    const p = H[2 + ((r() * (n - 4)) | 0)],
      l = 0.5 + r() * 0.9,
      m = [M.red, M.paper0, M.cloth][(r() * 3) | 0],
      x = (r() - 0.7) * 0.5;
    quad(
      S,
      add(p, [0, 0, -w * 0.6]),
      add(p, [0.17, 0, -w * 0.6]),
      add(p, [0.17 + x * 0.6, -l * 0.6, -w * 0.65]),
      add(p, [x * 0.6, -l * 0.6, -w * 0.65]),
      m
    );
    S.tri(add(p, [0.17 + x * 0.6, -l * 0.6, -w * 0.65]), add(p, [x * 0.6, -l * 0.6, -w * 0.65]), add(p, [0.06 + x, -l, -w * 0.62]), m);
  }
};
// a flat boat, moored: its bow to -x; an oar, a lamp on its pole, a basket of cucumbers for the one who lives here
export const flatBoat = (S, f, M, { L = 6.4, lamp = true } = {}) => {
  const n = 14,
    h = u => 0.5 + 0.62 * Math.pow(1 - u, 3) + 0.34 * Math.pow(u, 4),
    wd = u => 0.28 + 0.62 * Math.pow(Math.sin(Math.PI * clamp(0.12 + u * 0.72)), 0.7),
    ke = u => 0.55 * Math.pow(Math.max(0, 0.32 - u) / 0.32, 1.7) + 0.22 * Math.pow(Math.max(0, u - 0.76) / 0.24, 2) - 0.16,
    P = (u, v, s) => f([(u - 0.5) * L, lerp(ke(u), h(u), v), s * wd(u) * (0.8 + 0.2 * v)]);
  for (let i = 0; i < n; i++) {
    const [a, b] = [i / n, (i + 1) / n];
    for (const s of [-1, 1]) {
      for (let j = 0; j < 4; j++)
        quad(
          S,
          P(a, j / 4, s),
          P(b, j / 4, s),
          P(b, (j + 1) / 4, s),
          P(a, (j + 1) / 4, s),
          j === 0 ? M.wood2 : (i * 3 + j) % 5 === 0 ? M.wood : M.plank
        );
      beam(S, P(a, 1.02, s), P(b, 1.02, s), 0.1, i % 3 ? M.plank : M.wood, { h: 0.12, cut: 1 });
    }
    quad(S, P(a, 0.22, -0.95), P(b, 0.22, -0.95), P(b, 0.22, 0.95), P(a, 0.22, 0.95), i % 3 ? M.plank : M.wood);
  }
  for (const u of [0, 1]) quad(S, P(u, 0, -1), P(u, 0, 1), P(u, 1.05, 1), P(u, 1.05, -1), M.wood);
  for (const u of [0.24, 0.5, 0.76])
    box(S, f, [(u - 0.5) * L - 0.14, h(u) - 0.14, -wd(u)], [(u - 0.5) * L + 0.14, h(u) - 0.05, wd(u)], M.plank, { cut: 4 });
  // the oar across it, a coil of rope, the net
  tube(S, [f([-L * 0.42, 0.98, -0.52]), f([L * 0.1, 0.72, 0.1]), f([L * 0.44, 1.02, 0.5])], 0.04, M.plank, { n: 5 });
  quad(S, f([L * 0.42, 0.95, 0.4]), f([L * 0.44, 1.1, 0.6]), f([L * 0.66, 1.18, 0.86]), f([L * 0.65, 1.02, 0.66]), M.plank);
  for (let i = 0; i < 3; i++)
    tube(
      S,
      Array.from({ length: 11 }, (_, j) =>
        f([L * 0.33 + Math.cos(j * 0.6283) * (0.27 - i * 0.03), 0.34 + i * 0.07, Math.sin(j * 0.6283) * (0.27 - i * 0.03)])
      ),
      0.045,
      M.rope,
      { n: 4 }
    );
  const b = then(f, at(-L * 0.12, 0.05, 0, { ry: 20 }));
  lathe(
    S,
    b,
    [
      [0.3, 0],
      [0.4, 0.2, M.wood2],
      [0.42, 0.28, M.rope],
      [0.45, 0.46],
      [0.47, 0.56, M.wood2]
    ],
    10,
    M.rope
  );
  for (let i = 0; i < 9; i++) {
    const a = S.r() * 6.283,
      q = S.r() * 0.24,
      o = [Math.cos(a) * q, 0.52 + S.r() * 0.12, Math.sin(a) * q],
      d = [Math.cos(a + 1) * 0.2, 0.12 + S.r() * 0.22, Math.sin(a + 1) * 0.2];
    tube(S, [b(o), b(add(o, mul(d, 0.5))), b(add(o, d))], k => 0.055 * (0.75 + Math.sin(Math.PI * k) * 0.4), M.leaf, { n: 6 });
  }
  if (lamp) {
    const q = -L * 0.4;
    tube(
      S,
      [f([q, 0.4, 0]), f([q - 0.05, 1.9, 0]), f([q - 0.18, 2.5, 0]), f([q - 0.5, 2.72, 0]), f([q - 0.78, 2.6, 0])],
      0.035,
      M.bamboo || M.plank,
      { n: 5 }
    );
    return f([q - 0.78, 2.58, 0]); // where its lantern hangs
  }
};
// the wheel of the mill: R its radius, its face to us; the water it carries falls on its left
export const wheel = (S, f, R, M, { w = 1.5, n = 20, turn = 0.1 } = {}) => {
  const c = (a, r, z) => f([Math.cos(a) * r, Math.sin(a) * r, z]);
  tube(S, [f([0, 0, -w / 2 - 0.5]), f([0, 0, w / 2 + 1.6])], R * 0.11, M.wood2, { n: 8 });
  for (const z of [-w / 2, w / 2]) {
    lathe(
      S,
      p => f([p[0], p[2], z + p[1]]),
      [
        [R * 0.2, -0.09],
        [R * 0.2, 0.09]
      ],
      10,
      M.wood
    );
    for (let i = 0; i < 8; i++) {
      const a = turn + (i / 8) * 6.283;
      beam(S, c(a, R * 0.12, z), c(a, R * 0.95, z), R * 0.06, i % 3 ? M.wood : M.plank, { cut: 4, h: 0.12 });
      beam(S, c(a, R * 0.5, z), c(a + 0.785, R * 0.5, z), R * 0.04, M.wood2, { cut: 2 });
    }
    // the rim: two rings of boards, moss where it is always wet
    for (let i = 0; i < n; i++) {
      const [a, b] = [turn + (i / n) * 6.283, turn + ((i + 1) / n) * 6.283],
        m = S.r() < 0.28 ? M.moss : i % 2 ? M.wood : M.plank;
      quad(S, c(a, R * 0.8, z), c(b, R * 0.8, z), c(b, R, z), c(a, R, z), m);
      for (const q of [0.8, 1])
        quad(S, c(a, R * q, z - 0.06), c(b, R * q, z - 0.06), c(b, R * q, z + 0.06), c(a, R * q, z + 0.06), M.wood2);
    }
  }
  for (let i = 0; i < n; i++) {
    const a = turn + (i / n) * 6.283;
    quad(
      S,
      c(a, R * 0.79, -w / 2),
      c(a, R * 0.79, w / 2),
      c(a + 0.16, R * 1.06, w / 2),
      c(a + 0.16, R * 1.06, -w / 2),
      i % 3 ? M.wood : M.moss
    );
    quad(S, c(a, R * 0.79, -w / 2), c(a, R * 0.79, w / 2), c(a + 0.314, R * 0.79, w / 2), c(a + 0.314, R * 0.79, -w / 2), M.wood2);
    // the water its buckets hold and lose, on the side that goes down
    const up = Math.sin(a),
      side = -Math.cos(a);
    if (side > -0.15 && up > -0.75)
      for (let j = 0; j < 3; j++) {
        const p = c(a + 0.16, R * 1.05, -w / 2 + w * S.r()),
          l = R * (0.18 + S.r() * 0.5);
        S.tri(add(p, [-0.05, 0, 0]), add(p, [0.07, 0, 0]), add(p, [-0.03 - S.r() * 0.1, -l, 0]), S.r() < 0.6 ? M.fall : M.fall2);
      }
  }
};
// the mill: walls of plaster between their posts, a floor of boards above, windows lit, a roof of straw as thick as an arm
export const mill = (S, f, M, N, { w = 8.4, d = 5.6, lights = true } = {}) => {
  const W = w / 2,
    D = d / 2;
  // its foot in the water: stones without mortar
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 11; i++) {
      const s = w / 10.4,
        x = -W - 0.2 + (i + (j % 2) * 0.5 - 0.25) * s;
      chunk(
        S,
        then(f, at(x + s / 2, -1 + j * 0.52, -D + 0.15, { ry: (S.r() - 0.5) * 8 })),
        [s * 1.04, 0.62, 0.9],
        N(x, j * 2) > 0.58 ? M.moss : S.r() < 0.4 ? M.stone2 : M.stone,
        { cuts: 6, bite: 0.2 }
      );
    }
  box(S, f, [-W, -1, -D + 0.3], [W, 1.05, D], M.stone2, { cut: 6 });
  const Y = 1.1,
    H1 = 2.7,
    H2 = 2.2;
  box(S, f, [-W + 0.1, Y, -D + 0.1], [W - 0.1, Y + H1 + H2, D], M.plaster2, { cut: 7 });
  box(S, f, [-W - 0.15, Y - 0.1, -D - 0.12], [W + 0.15, Y + 0.18, -D + 0.3], M.wood, { cut: 9 });
  const X = [-W, -W * 0.52, 0, W * 0.5, W];
  for (const x of X) beam(S, f([x, Y, -D]), f([x, Y + H1 + H2, -D]), 0.26, M.wood, { cut: 6 });
  for (const y of [H1, H1 + H2 - 0.1])
    beam(S, f([-W - 0.2, Y + y, -D - 0.03]), f([W + 0.2, Y + y, -D - 0.03]), 0.26, M.wood, { h: 0.3, cut: 9 });
  beam(S, f([-W, Y + H1 * 0.52, -D]), f([W, Y + H1 * 0.52, -D]), 0.14, M.wood, { cut: 8 });
  const pane = (x0, x1, y0, y1, bars, rows, lit = true) => {
    box(S, f, [x0, y0, -D - 0.03], [x1, y1, -D + 0.05], M.pane, { cut: 3 });
    for (let i = 0; i <= bars; i++)
      beam(S, f([lerp(x0, x1, i / bars), y0, -D - 0.08]), f([lerp(x0, x1, i / bars), y1, -D - 0.08]), i % bars ? 0.045 : 0.1, M.wood2, {
        cut: 1
      });
    for (let i = 0; i <= rows; i++)
      beam(S, f([x0, lerp(y0, y1, i / rows), -D - 0.08]), f([x1, lerp(y0, y1, i / rows), -D - 0.08]), i % rows ? 0.045 : 0.1, M.wood2, {
        cut: 1
      });
    if (lights && lit) S.light(f([(x0 + x1) / 2, (y0 + y1) / 2, -D - 1.1]), { R: 4.6, k: 0.85, hr: 1.7, halo: 0.55 });
  };
  pane(X[1] + 0.25, X[2] - 0.25, Y + 0.4, Y + H1 - 0.35, 6, 6);
  pane(X[3] + 0.2, X[4] - 0.3, Y + H1 * 0.56, Y + H1 - 0.35, 6, 2);
  pane(X[0] + 0.3, X[1] - 0.25, Y + H1 + 0.45, Y + H1 + H2 - 0.45, 6, 2);
  pane(X[2] + 0.3, X[3] - 0.3, Y + H1 + 0.4, Y + H1 + H2 - 0.4, 5, 3);
  // the door ajar, the half curtain before it
  box(S, f, [X[2] + 0.2, Y + 0.18, -D - 0.02], [X[3] - 0.2, Y + H1 - 0.3, -D + 0.04], M.pane, { cut: 4 });
  box(S, f, [X[2] + 0.2, Y + 0.18, -D - 0.1], [X[2] + 0.95, Y + H1 - 0.3, -D - 0.04], M.wood2, { cut: 5 });
  for (let i = 0; i < 4; i++) {
    const a = lerp(X[2] + 0.2, X[3] - 0.2, i / 4) + 0.03,
      b = lerp(X[2] + 0.2, X[3] - 0.2, (i + 1) / 4) - 0.03,
      t = Y + H1 - 0.3,
      q = (S.r() - 0.5) * 0.14;
    quad(S, f([a, t, -D - 0.16]), f([b, t, -D - 0.16]), f([b + q, t - 0.85, -D - 0.26]), f([a + q, t - 0.82, -D - 0.24]), M.cloth);
    S.face(
      Array.from({ length: 7 }, (_, j) =>
        f([(a + b) / 2 + q * 0.5 + Math.cos(j * 0.8976) * 0.12, t - 0.42 + Math.sin(j * 0.8976) * 0.12, -D - 0.25])
      ),
      M.paper0
    );
  }
  // boards on the upper wall where the plaster has gone
  for (let i = 0; i < 12; i++) {
    const x = X[3] + 0.2 + i * 0.16;
    if (x < X[4] - 0.2)
      box(
        S,
        f,
        [x, Y + H1 + 0.2, -D - 0.03],
        [x + 0.14, Y + H1 + H2 - 0.2 + (S.r() - 0.5) * 0.1, -D + 0.02],
        S.r() < 0.5 ? M.wood : M.wood2
      );
  }
  // the roof: three coats of straw one over the other, a skylight that smokes
  const R0 = Y + H1 + H2 - 0.25;
  for (const [o, y] of [
    [0, 0],
    [-0.35, 0.22],
    [-0.7, 0.42]
  ])
    gable(S, then(f, at(0, y, 0)), {
      w: w + 2.4 + o,
      d: d + 3 + o,
      y0: R0,
      y1: R0 + 4.1,
      rows: 11,
      cols: 44,
      m: M.thatch,
      m2: M.thatch2,
      moss: M.moss,
      N,
      sag: 1.12,
      lap: 0.13,
      rag: 0.8,
      mEnd: M.thatch2
    });
  for (let i = -3; i <= 3; i++) {
    const x = i * w * 0.15;
    for (const s of [-1, 1])
      beam(S, f([x - s * 0.1, R0 + 3.5, s * 1.05]), f([x + s * 0.12, R0 + 5.1, -s * 0.42]), 0.15, M.wood, { cut: 2 });
  }
  tube(S, [f([-W - 1.1, R0 + 4.75, 0]), f([0, R0 + 4.7, 0]), f([W + 1.1, R0 + 4.75, 0])], 0.17, M.plank, { n: 6 });
  // a landing on piles, sacks, tubs, a broom
  for (let i = 0; i < 15; i++)
    box(S, f, [-W + 0.4 + i * 0.5, 0.94, -D - 1.9], [-W + 0.86 + i * 0.5, 1.05, -D], i % 3 ? M.plank : M.wood, { wob: 0.03 });
  for (let i = 0; i < 6; i++)
    beam(S, f([-W + 0.6 + i * 1.4, -1.4, -D - 1.7]), f([-W + 0.6 + i * 1.4, i % 2 ? 1.9 : 1, -D - 1.7]), 0.17, M.wood2, { cut: 3 });
  for (const [x, z, s] of [
    [-2.4, -0.7, 1],
    [-3, -0.9, 0.9],
    [-2.7, -0.75, 0.8],
    [1.6, -0.7, 0.95]
  ])
    chunk(S, then(f, at(x, x === -2.7 ? 1.7 : 1.05, -D + z, { ry: S.r() * 60 })), [0.7 * s, 0.75 * s, 0.6 * s], M.rope, {
      cuts: 10,
      bite: 0.36
    });
  for (const [x, z] of [
    [2.4, -0.7],
    [3.1, -0.8]
  ])
    lathe(
      S,
      then(f, at(x, 1.05, -D + z)),
      [
        [0.32, 0],
        [0.36, 0.25, M.wood],
        [0.37, 0.32, M.rope],
        [0.38, 0.55],
        [0.4, 0.62, M.rope]
      ],
      10,
      M.wood
    );
};
