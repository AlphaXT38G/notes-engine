// The garden gone wild: a temple a tree has broken through, in the hands of plants that eat. Utsubo's arena.
import { Scene, ramp, rnd, lerp, lerp3, add, mul, unit, clamp, hex } from "./facets.mjs";
import { at, then, box, beam, tube, lathe, chunk, land, noise2, lantern, toro, quad } from "./shapes.mjs";
import * as V from "./plants.mjs";
import { strip } from "./ground.mjs";

const M = {
  leaf: { c: ramp("#0a2430", "#12453f", "#22704f", "#4f9e58", "#a3d272"), jit: 0.22, lamp: 0.5 },
  leaf2: { c: ramp("#0b1c36", "#133c52", "#1f6468", "#3f938a", "#84cbb0"), jit: 0.2, lamp: 0.5 },
  leafDark: { c: ramp("#07162a", "#0c2a38", "#154544", "#256656"), jit: 0.2, lamp: 0.3 },
  autumn: { c: ramp("#3a1238", "#7a2348", "#bd4552", "#ee8262", "#ffc58c"), jit: 0.24 },
  moss: { c: ramp("#10282f", "#1f4a3c", "#3f7244", "#769a4c", "#b4c96a"), jit: 0.2 },
  bark: { c: ramp("#150f28", "#2b1f3c", "#4a3650", "#75586a", "#a98a8c"), jit: 0.2 },
  vine: { c: ramp("#0d2630", "#1c4a40", "#35704a", "#62994f") },
  bamboo: { c: ramp("#0f2f36", "#1d5348", "#3b7d54", "#79ab61", "#c5d98a"), jit: 0.16 },
  bamboo2: { c: ramp("#12302f", "#3b6a4a", "#8bab64", "#dbe2a2"), jit: 0.12 },
  stone: { c: ramp("#1b1a3a", "#323254", "#565676", "#8a8a9e", "#c6c4c6"), jit: 0.16 },
  stone2: { c: ramp("#17203a", "#2a3a52", "#4a6070", "#7b9496", "#b3c4b8"), jit: 0.16 },
  red: { c: ramp("#3c1030", "#74203c", "#b03a44", "#dd6c58", "#f6ab82"), jit: 0.18 },
  wood: { c: ramp("#1a1130", "#33213f", "#55374c", "#845a5e", "#b98a7c"), jit: 0.2 },
  tile: { c: ramp("#101735", "#1c2a50", "#304a74", "#557a9a", "#96bac4"), jit: 0.2 },
  tile2: { c: ramp("#0c1230", "#172244", "#273c62", "#46658a"), jit: 0.2 },
  black: { c: ramp("#0b0a20", "#171430", "#292444", "#443c5e") },
  plaster: { c: ramp("#3a3558", "#6a6480", "#a39a9c", "#d9ccb8", "#f7ecd2"), jit: 0.14 },
  pane: { c: ramp("#e8863c", "#ffb14a", "#ffd27a", "#ffe7ac"), glow: 0.6 },
  paper: { c: ramp("#f08a3c", "#ffb14a", "#ffcf74", "#ffe9ae"), glow: 0.62 },
  paper2: { c: ramp("#d9682c", "#f08a3c", "#ffb14a", "#ffcf74"), glow: 0.5 },
  fire: { c: ramp("#ffb14a", "#ffd680", "#fff0c4"), glow: 0.7 },
  gold: { c: ramp("#6e3a30", "#b8703a", "#eeb052", "#ffe39a"), jit: 0.2 },
  water: { c: ramp("#0a1936", "#102f4e", "#1b5468", "#4c9c9a", "#bff0d8"), jit: 0.3 },
  petal: { c: ramp("#8a2f6e", "#d0608e", "#f7a0b0", "#ffd9d0", "#fff6ec"), jit: 0.2 },
  pitcher: { c: ramp("#43124a", "#8c2460", "#cf4570", "#f58a82", "#ffcfa6"), jit: 0.26, lamp: 0.22 },
  pitcher2: { c: ramp("#1c2a40", "#356048", "#7f9450", "#cfc46c", "#f6eea6"), jit: 0.26, lamp: 0.22 },
  spot: { c: ramp("#3a0f3c", "#6f1a4c", "#a82c58"), lamp: 0.15 },
  lip: { c: ramp("#6c1040", "#c22a50", "#f2604e", "#ffb07a"), jit: 0.1, lamp: 0.3 },
  lip2: { c: ramp("#8a3a48", "#e08a5c", "#ffd08a", "#fff2c4"), jit: 0.1, lamp: 0.3 },
  lid: { c: ramp("#2a1c44", "#5c2c54", "#a84a5e", "#ec9470"), jit: 0.24, lamp: 0.4 },
  maw: { c: ramp("#ff7f9e", "#ffb0a0", "#ffe2b8"), glow: 0.5 },
  dew: { c: ramp("#8affd0", "#d6ffe6", "#ffffff"), glow: 0.5 },
  stem: { c: ramp("#3c4a6e", "#7f9ab0", "#c8e2dc") },
  cap: { c: ramp("#1f6e86", "#3cb4aa", "#93f0cc", "#e2ffe6"), glow: 0.45 }
};
const N = noise2(23);

// ── a roof of round tiles: four sides that sag like cloth, the corners turned up ──
//   gone(u, v): where the front has fallen in; what is left there is the timber
const roof = (S, f, { w, d, y0, y1, rl, lift = 0.9, cols = 46, rows = 9, sag = 1.55, gone = () => false, top = 1 }) => {
  const hh = v => lerp(y0, y1, Math.pow(v, sag)),
    pt = (s, u, v, up = 0) => {
      const c = lift * Math.pow(Math.abs(u), 4) * Math.pow(1 - v, 1.6),
        y = hh(v) + c + up,
        W = lerp(w / 2, rl / 2, v) + c * 0.45,
        D = lerp(d / 2, 0.05, v) + c * 0.45;
      return f(s < 2 ? [u * W, y, s ? D : -D] : [s === 2 ? -W : W, y, u * D]);
    };
  for (let s = 0; s < 4; s++) {
    const n = s < 2 ? cols : Math.round((cols * d) / w);
    for (let i = 0; i < n; i++)
      for (let j = 0; j < rows; j++) {
        const [v0, v1] = [(j / rows) * top, ((j + 1) / rows) * top],
          U = k => -1 + (2 * (i + k)) / n,
          um = U(0.5);
        if (s === 0 && gone(um, (v0 + v1) / 2)) continue;
        const k = N(um * 5 + s * 9, v0 * 4),
          m = k > 0.62 ? M.moss : k > 0.36 && S.r() < 0.94 ? M.tile : M.tile2;
        // the hollow tile, then the round one that covers the joint
        quad(S, pt(s, U(0), v0), pt(s, U(1), v0), pt(s, U(1), v1), pt(s, U(0), v1), m === M.moss ? M.moss : M.tile2);
        const e = 0.17,
          a = [pt(s, U(-0.26), v0, 0.03), pt(s, U(0), v0, e), pt(s, U(0.26), v0, 0.03)],
          b = [pt(s, U(-0.22), v1, 0), pt(s, U(0), v1, e * 0.62), pt(s, U(0.22), v1, 0)];
        quad(S, a[0], a[1], b[1], b[0], m);
        quad(S, a[1], a[2], b[2], b[1], m);
        if (!j || (s === 0 && gone(um, v0 - 0.06))) S.tri(a[0], a[1], a[2], M.stone);
      }
    // the edge: a band of plaster, a beam of lacquer, the ends of the rafters
    for (let i = 0; i < n; i++) {
      const [u0, u1] = [-1 + (2 * i) / n, -1 + (2 * (i + 1)) / n],
        lo = (u, k, b) => add(pt(s, u, b), [0, -k, 0]);
      quad(S, lo(u0, 0, 0), lo(u1, 0, 0), lo(u1, 0.2, 0), lo(u0, 0.2, 0), M.plaster);
      quad(S, lo(u0, 0.2, 0.012), lo(u1, 0.2, 0.012), lo(u1, 0.4, 0.012), lo(u0, 0.4, 0.012), M.red);
      if (i % 2) beam(S, lo((u0 + u1) / 2, 0.42, 0.005), lo((u0 + u1) / 2, 0.42, 0.22), 0.13, i % 4 === 1 ? M.red : M.wood, { cut: 1 });
    }
  }
  // the four hips, and the ridge with its two fish
  for (const [x, z] of [
    [-1, 0],
    [1, 0],
    [-1, 1],
    [1, 1]
  ]) {
    const P = Array.from({ length: 9 }, (_, i) => pt(z, x, (i / 8) * top, 0.16));
    tube(S, P, 0.2, M.tile, { n: 5 });
    chunk(S, at(P[0][0], P[0][1] - 0.1, P[0][2], { ry: S.r() * 90 }), [0.6, 0.75, 0.6], M.stone, { cuts: 9 });
  }
  if (top === 1) {
    for (let i = 0; i < 22; i++) {
      const x = -1 + i / 11;
      if (gone(x * (rl / w), 0.97)) continue;
      box(
        S,
        f,
        [(x * rl) / 2, y1 - 0.1, -0.2],
        [((x + 1 / 11) * rl) / 2, y1 + 0.5 + 0.14 * Math.abs(x) ** 3, 0.2],
        i % 3 ? M.tile : M.tile2
      );
      box(S, f, [(x * rl) / 2, y1 + 0.5, -0.28], [((x + 1 / 11) * rl) / 2, y1 + 0.64 + 0.14 * Math.abs(x) ** 3, 0.28], M.tile);
    }
    for (const s of [-1, 1]) {
      const g = then(f, at((s * rl) / 2, y1 + 0.5, 0, { ry: s < 0 ? 180 : 0 }));
      tube(S, [g([-0.5, 0.1, 0]), g([-0.05, 0.45, 0]), g([0.1, 1, 0]), g([-0.15, 1.5, 0])], k => 0.3 - 0.2 * k, M.gold, { n: 6 });
      for (const q of [-0.35, 0, 0.35])
        S.tri(g([-0.15, 1.4, 0]), g([-0.5 + q, 2.05 - Math.abs(q) * 0.4, q * 0.4]), g([-0.05, 1.6, q * 0.5]), M.gold);
    }
  }
  return pt;
};
const bracket = (S, f, x, y, z) => {
  // the blocks and arms that carry an eave
  box(S, f, [x - 0.24, y, z - 0.24], [x + 0.24, y + 0.24, z + 0.24], M.wood);
  for (const [k, l] of [
    [0.24, 0.62],
    [0.56, 0.95]
  ]) {
    box(S, f, [x - l, y + k, z - 0.12], [x + l, y + k + 0.16, z + 0.12], M.red, { cut: 3 });
    box(S, f, [x - 0.12, y + k, z - l], [x + 0.12, y + k + 0.16, z + 0.3], M.red, { cut: 2 });
    for (const q of [-l + 0.1, 0, l - 0.1])
      box(S, f, [x + q - 0.12, y + k + 0.16, z - 0.14], [x + q + 0.12, y + k + 0.32, z + 0.14], M.wood);
  }
};
const temple = (S, f) => {
  // the terrace: two courses of dressed stone, its steps, the rail
  for (const [y, h, q, z] of [
    [0, 0.95, 14, 8.6],
    [0.95, 0.85, 12.9, 7.6]
  ]) {
    const n = 26;
    for (let i = 0; i < n; i++) {
      const x0 = -q + (i * 2 * q) / n;
      if (Math.abs(x0 + q / n) < 2.5) continue;
      const j = () => (S.r() - 0.5) * 0.07;
      box(S, f, [x0 + 0.02, y + j(), -z + j()], [x0 + (2 * q) / n - 0.02, y + h - 0.12, -z + 1.6], S.r() < 0.3 ? M.stone2 : M.stone, {
        wob: 0.04
      });
      box(S, f, [x0, y + h - 0.12, -z - 0.14], [x0 + (2 * q) / n, y + h + 0.05, -z + 1.4], N(x0, y * 3) > 0.52 ? M.moss : M.stone, {
        wob: 0.03
      });
    }
    box(S, f, [-q, y, -z + 1.2], [q, y + h, z], M.stone);
  }
  const st = 9;
  for (let i = 0; i < st; i++) {
    const z = -10.9 + i * 0.4;
    for (let j = 0; j < 6; j++) {
      const w = 4.8 / 6,
        x = -2.4 + j * w,
        t = (S.r() - 0.5) * 0.08;
      box(
        S,
        f,
        [x + 0.01, -0.1, z + t],
        [x + w - 0.01, (i + 1) * 0.2 + t, z + 0.6],
        N(x * 0.9 + 3, i * 0.5) > 0.56 ? M.moss : S.r() < 0.4 ? M.stone2 : M.stone,
        { wob: 0.03 }
      );
    }
  }
  for (const s of [-1, 1]) {
    quadPrism(
      S,
      f,
      s * 2.6,
      0.42,
      [
        [-11.2, 0],
        [-11.2, 0.55],
        [-7.2, 2.35],
        [-7.2, 0]
      ],
      M.stone
    );
    box(S, f, [s * 2.6 - 0.36, 0, -11.7], [s * 2.6 + 0.36, 1.25, -11.05], M.stone, { wob: 0.05 });
    lathe(
      S,
      then(f, at(s * 2.6, 1.25, -11.38)),
      [
        [0.24, 0],
        [0.4, 0.16],
        [0.36, 0.36],
        [0.16, 0.52],
        [0.001, 0.76]
      ],
      7,
      M.stone
    );
  }
  for (const s of [-1, 1])
    for (let i = 0; i < 8; i++) {
      const x = s * (3.2 + i * 1.32),
        nx = x + s * 1.32,
        y = 1.8;
      if (i === 5 && s > 0) continue; // a piece of it has gone
      beam(S, f([x, y, -7.3]), f([x, y + 1.15, -7.3]), 0.17, M.red, { cut: 1 });
      lathe(
        S,
        then(f, at(x, y + 1.15, -7.3)),
        [
          [0.09, 0],
          [0.13, 0.08],
          [0.1, 0.2],
          [0.001, 0.3]
        ],
        6,
        M.gold
      );
      if (i < 7 && !(i === 4 && s > 0)) {
        beam(S, f([x, y + 1, -7.3]), f([nx, y + 1, -7.3]), 0.13, M.red, { cut: 2 });
        beam(S, f([x, y + 0.6, -7.3]), f([nx, y + 0.6, -7.3]), 0.09, M.red, { cut: 2 });
        beam(S, f([x, y + 0.2, -7.3]), f([nx, y + 0.2, -7.3]), 0.09, M.red, { cut: 2 });
        for (const k of [0.33, 0.67])
          beam(S, f([lerp(x, nx, k), y + 0.2, -7.3]), f([lerp(x, nx, k), y + 0.98, -7.3]), 0.06, M.red, { cut: 1 });
      }
    }
  // the hall: posts, panels of lattice with the light behind them, doors ajar in the middle
  const Y = 1.8,
    H = 4.1,
    Z = -4.6,
    B = [-9, -6, -3.1, 3.1, 6, 9].flatMap((x, i, a) => (i === 2 ? [x, -1.05, 1.05] : [x]));
  box(S, f, [-9.2, Y, Z + 0.4], [9.2, Y + H, 5], M.black);
  for (const x of B) {
    tube(S, [f([x, Y, Z]), f([x, Y + H * 0.5, Z]), f([x, Y + H, Z])], 0.24, M.red, { n: 8 });
    lathe(
      S,
      then(f, at(x, Y, Z)),
      [
        [0.42, 0],
        [0.42, 0.14],
        [0.28, 0.24]
      ],
      8,
      M.stone
    );
    bracket(S, f, x, Y + H + 0.36, Z);
  }
  for (const y of [Y + H - 0.06, Y + H * 0.72, Y + 0.34])
    for (let i = 0; i + 1 < B.length; i++)
      if (!(y < Y + 1 && Math.abs(B[i] + B[i + 1]) < 1)) beam(S, f([B[i], y, Z]), f([B[i + 1], y, Z]), 0.22, M.red, { h: 0.28, cut: 3 });
  box(S, f, [-9.6, Y + H + 0.1, Z - 0.2], [9.6, Y + H + 0.4, Z + 0.3], M.wood, { cut: 12 });
  for (let i = 0; i + 1 < B.length; i++) {
    const [a, b] = [B[i] + 0.26, B[i + 1] - 0.26],
      mid = Math.abs(a + b) < 1;
    if (mid) {
      // the way in: dark, two leaves of gold-studded wood pushed open
      box(S, f, [a, Y, Z + 0.12], [b, Y + H * 0.7, Z + 0.3], M.black);
      for (const s of [-1, 1]) {
        const g = then(f, at(s * 0.82, Y + 0.02, Z - 0.05, { ry: s * 62 }));
        box(S, g, [s < 0 ? 0 : -0.78, 0, -0.05], [s < 0 ? 0.78 : 0, H * 0.68, 0.05], M.red, { cut: 5 });
        for (let q = 0; q < 6; q++)
          for (const x of [0.2, 0.56])
            box(S, g, [(s < 0 ? x : -x) - 0.045, 0.3 + q * 0.42, -0.1], [(s < 0 ? x : -x) + 0.045, 0.39 + q * 0.42, -0.04], M.gold);
      }
      continue;
    }
    box(S, f, [a, Y + 0.48, Z + 0.08], [b, Y + H * 0.68, Z + 0.14], M.pane, { cut: 4 });
    box(S, f, [a, Y + H * 0.76, Z + 0.08], [b, Y + H - 0.2, Z + 0.14], M.plaster, { cut: 3 });
    const n = Math.round((b - a) / 0.3);
    for (let q = 0; q <= n; q++)
      beam(S, f([lerp(a, b, q / n), Y + 0.46, Z]), f([lerp(a, b, q / n), Y + H * 0.7, Z]), q % 3 ? 0.045 : 0.1, M.wood, { cut: 1 });
    for (let q = 1; q < 7; q++) beam(S, f([a, Y + 0.48 + q * 0.33, Z]), f([b, Y + 0.48 + q * 0.33, Z]), 0.045, M.wood, { cut: 1 });
    S.light(f([(a + b) / 2, Y + 1.6, Z - 1.3]), { R: 5, k: 0.75, hr: 2.2, halo: 0.4 });
  }
  S.light(f([0, Y + 1.8, Z - 1]), { R: 6, k: 0.7, halo: 0 });
  // the lower roof, the upper hall seen between the two, and the great roof
  roof(S, f, {
    w: 25.5,
    d: 16.5,
    y0: 7.2,
    y1: 9.7,
    rl: 16,
    lift: 1.15,
    cols: 58,
    rows: 6,
    top: 0.82,
    gone: (u, v) => u > 0.16 && u < 0.36 + 0.12 * N(v * 9, 3) && v > 0.3 + 0.3 * N(u * 14, 8)
  });
  box(S, f, [-7.4, 8.9, -3.2], [7.4, 11, 4], M.black);
  for (let i = 0; i <= 10; i++) {
    const x = -7.2 + i * 1.44;
    beam(S, f([x, 8.9, -3.3]), f([x, 10.9, -3.3]), 0.24, M.red, { cut: 2 });
    if (i < 10 && i !== 6 && i !== 7) {
      box(S, f, [x + 0.2, 9.4, -3.27], [x + 1.24, 10.4, -3.21], i % 3 === 1 ? M.pane : M.plaster, { cut: 2 });
      for (let q = 1; q < 5; q++)
        beam(S, f([x + 0.2 + q * 0.21, 9.4, -3.32]), f([x + 0.2 + q * 0.21, 10.4, -3.32]), 0.05, M.wood, { cut: 1 });
    }
    if (i % 2 === 0) bracket(S, f, x, 10.7, -3.3);
  }
  box(S, f, [-8, 10.75, -3.5], [8, 11, -3.1], M.wood, { cut: 12 });
  // where the tree came out: broken edges, rafters bare
  const hole = (u, v) => u > 0.1 + 0.1 * N(v * 8, 1) && u < 0.62 - 0.12 * N(v * 11, 5) && v > 0.24 + 0.42 * N(u * 9, 2);
  roof(S, f, { w: 22, d: 13.5, y0: 11.9, y1: 16.6, rl: 10.5, lift: 1.5, cols: 50, rows: 10, gone: hole });
  for (let i = 0; i < 9; i++) {
    const x = 1 + i * 0.72;
    beam(
      S,
      f([x, 12.4 + S.r() * 0.3, -5.6 + S.r()]),
      f([x * 0.86 + (S.r() - 0.5) * 0.3, 14 + S.r() * 1.6, -2.6 + S.r() * 0.6]),
      0.17,
      M.wood,
      { cut: 3 }
    );
  }
  for (const y of [12.9, 14.2])
    beam(S, f([0.8, y, -5 + (y - 12.9) * 1.5]), f([7, y + 0.1, -5 + (y - 12.9) * 1.5]), 0.18, M.wood, { cut: 5 });
};
const quadPrism = (S, f, x, w, zy, m) => {
  for (const s of [-1, 1])
    S.face(
      zy.map(([z, y]) => f([x + (s * w) / 2, y, z])),
      m
    );
  zy.forEach(([z, y], i) => {
    const [z2, y2] = zy[(i + 1) % zy.length];
    quad(S, f([x - w / 2, y, z]), f([x - w / 2, y2, z2]), f([x + w / 2, y2, z2]), f([x + w / 2, y, z]), m);
  });
};
// ── a lion of stone, seated, one paw on its ball ──
const lion = (S, f, r) => {
  box(S, f, [-1.05, 0, -0.95], [1.05, 0.35, 0.95], M.stone2, { wob: 0.06 });
  box(S, f, [-0.86, 0.35, -0.78], [0.86, 1.25, 0.78], M.stone, { wob: 0.05 });
  box(S, f, [-1, 1.25, -0.9], [1, 1.45, 0.9], M.stone2, { wob: 0.06 });
  const g = then(f, at(0, 1.45, 0)),
    c = (x, y, z, s, m = M.stone, o = {}) => chunk(S, then(g, at(x, y, z, o)), s, m, { cuts: 11, bite: 0.36, r, ...o });
  c(0, 0, 0.34, [1.1, 0.85, 0.95]);
  c(0, 0.25, 0.02, [0.92, 1.3, 0.8], M.stone, { rx: -14 });
  for (const s of [-1, 1]) {
    c(s * 0.3, 0, -0.42, [0.3, 0.95, 0.32]);
    c(s * 0.32, 0, -0.6, [0.36, 0.2, 0.42]);
    c(s * 0.52, 0, 0.12, [0.36, 0.5, 0.8]);
  }
  c(0, 1.28, -0.26, [0.92, 0.85, 0.82]);
  c(0, 1.32, -0.7, [0.56, 0.4, 0.42]);
  c(0, 1.24, -0.66, [0.44, 0.12, 0.34], M.black);
  for (let i = 0; i < 26; i++) {
    const a = r() * 6.28,
      y = r();
    c(Math.cos(a) * 0.5, 0.95 + y * 0.95, 0.02 + Math.sin(a) * 0.3 + 0.12, [0.26, 0.26, 0.26], i % 4 ? M.stone : M.moss, { ry: r() * 90 });
  }
  for (const s of [-1, 1]) {
    c(s * 0.22, 1.72, -0.68, [0.18, 0.15, 0.12], M.gold);
    S.tri(g([s * 0.26, 2.02, -0.2]), g([s * 0.52, 2.0, -0.05]), g([s * 0.5, 2.36, -0.1]), M.stone);
  }
  tube(S, [g([0, 0.4, 0.75]), g([0, 0.95, 1.05]), g([0, 1.55, 0.85]), g([0, 1.95, 1])], k => 0.24 * (1 - 0.6 * k), M.stone, { n: 6 });
  V.ferns(S, f([1, 1.3, -0.4]), 0.5, M.leaf, 6);
  for (let i = 0; i < 4; i++) V.vine(S, f([-0.9 + i * 0.6, 1.4, -0.94]), 0.6 + r() * 0.5, M, { flower: 0.2, k: 0.7 });
};

export default () => {
  const w = 2048,
    h = 1096,
    S = new Scene({
      w,
      h,
      seed: 14,
      cam: { eye: [0, 0.95, 0], at: [0, 0.95, 10], fov: 40, sy: h * 0.245 },
      sun: [-0.66, 0.6, -0.46],
      rimFrom: [0.55, 0.4, 0.75],
      rim: 0.36,
      amb: 0.12,
      sky: 0.22,
      kd: 0.72,
      fog: { c: hex("#2f5f78"), from: 26, to: 420, max: 0.56, pow: 0.7, low: 7, lowk: 0.4 }
    });
  S.on("back", () => {
    const sky = ["#0b0b2e", "#111440", "#1a2052", "#243166", "#2f4678", "#3d5f88", "#4f7a94", "#67959c"],
      r = rnd(6),
      Y = i => (i / sky.length) * h * 0.82;
    S.flat(
      [
        [0, 0],
        [w, 0],
        [w, h],
        [0, h]
      ],
      sky[7]
    );
    sky.forEach((c, i) => {
      for (let k = 0; k < 9; k++) {
        const x0 = (k / 9) * w,
          x1 = ((k + 1) / 9) * w,
          j = () => (r() - 0.5) * 80;
        S.flat(
          [
            [x0 - 2, Y(i) - 4 + (i ? j() : -20)],
            [x1 + 2, Y(i) - 4 + (i ? j() : -20)],
            [x1 + 2, Y(i + 1) + 60],
            [(x0 + x1) / 2, Y(i + 1) + 80 + j()],
            [x0 - 2, Y(i + 1) + 60]
          ],
          c
        );
      }
    });
    for (let i = 0; i < 300; i++) {
      const x = r() * w,
        y = Math.pow(r(), 1.4) * h * 0.5,
        s = r() > 0.94 ? 3.4 : 1.1 + r() * 0.9;
      S.flat(
        [
          [x, y - s],
          [x + s * 0.5, y],
          [x, y + s],
          [x - s * 0.5, y]
        ],
        r() > 0.8 ? "#ffd9c8" : "#eef2ff",
        0.4 + r() * 0.5
      );
    }
    // a great moon behind the roofs, warm: the garden's own
    const mx = 560,
      my = 330,
      R = 172,
      ngon = (n, q, a0 = 0, x = mx, y = my) =>
        Array.from({ length: n }, (_, i) => [x + Math.cos(a0 + (i / n) * 6.2832) * q, y + Math.sin(a0 + (i / n) * 6.2832) * q]);
    [2.1, 1.6, 1.25].forEach((k, i) => S.flat(ngon(18, R * k, i * 0.2), "#ffd9a8", 0.09, { add: true }));
    const O = ngon(26, R),
      I = ngon(13, R * 0.55, 0.2);
    O.forEach((p, i) => {
      const q = O[(i + 1) % 26],
        a = I[(i / 2) | 0],
        b = I[((i / 2) | 0) + 1 > 12 ? 0 : ((i / 2) | 0) + 1],
        d = p[0] - mx + (p[1] - my) + (r() - 0.5) * 60,
        t = v => (v < -90 ? "#fff6dc" : v < 20 ? "#ffecc4" : v < 120 ? "#fbdcae" : "#efc598");
      S.flat([p, q, i % 2 ? b : a], t(d));
      if (i % 2 === 0) {
        S.flat([O[(i + 1) % 26], a, b], t(d + 24));
        S.flat([a, b, [mx - 20, my - 14]], t(d * 0.4));
      }
    });
    for (const [x, y, q, n] of [
      [40, -48, 34, 8],
      [-62, 34, 26, 7],
      [66, 48, 22, 7],
      [-20, -96, 16, 6],
      [6, 84, 30, 8]
    ])
      S.flat(ngon(n, q, 0.4, mx + x, my + y), "#eec79c", 0.55);
    // bands of cloud, cut in shards
    for (let i = 0; i < 30; i++) {
      const y = 250 + r() * 330,
        x = r() * w,
        l = 120 + r() * 340,
        t = 8 + r() * 20;
      S.flat(
        [
          [x - l, y],
          [x - l * 0.3, y - t],
          [x + l * 0.4, y - t * 0.7],
          [x + l, y + 3],
          [x + l * 0.3, y + t * 0.5],
          [x - l * 0.5, y + t * 0.4]
        ],
        r() < 0.5 ? "#6d86a8" : "#8d8fb4",
        0.28
      );
    }
    // pillars of rock in the mist, trees on their heads, threads of water down their sides
    const r2 = rnd(31);
    const pillar = (x, z, wd, ht) => {
      const n = 9,
        lv = 11,
        P = [];
      for (let j = 0; j <= lv; j++) {
        const k = j / lv,
          q = wd * (1.15 - 0.35 * k + 0.25 * (N(x * 0.1 + 5, k * 6) - 0.5)) * (j === lv ? 0.55 : 1);
        P.push(
          Array.from({ length: n }, (_, i) => [
            x + Math.cos((i / n) * 6.283) * q * (0.75 + r2() * 0.5) + k * wd * 0.2,
            -3 + (ht + 3) * k + (r2() - 0.5) * 3,
            z + Math.sin((i / n) * 6.283) * q * (0.75 + r2() * 0.5)
          ])
        );
      }
      for (let j = 0; j < lv; j++)
        for (let i = 0; i < n; i++)
          quad(S, P[j][i], P[j][(i + 1) % n], P[j + 1][(i + 1) % n], P[j + 1][i], r2() < 0.2 + 0.4 * (j / lv) ? M.moss : M.stone2);
      S.face(P[lv], M.moss);
      const s = wd / 16;
      for (let i = 0; i < 15; i++) {
        const a = r2() * 6.28,
          q = Math.sqrt(r2()) * wd * 0.8;
        V.foliage(S, [x + wd * 0.2 + Math.cos(a) * q, ht + r2() * 5 * s, z + Math.sin(a) * q], (3.4 + r2() * 3.6) * s, M, 9);
      }
      for (let i = 0; i < 12; i++)
        V.foliage(S, [x + (r2() - 0.4) * wd * 2, ht * r2() * 0.9, z - wd * (0.7 + r2() * 0.4)], (2 + r2() * 2) * s, M, 8);
    };
    pillar(-215, 420, 34, 150);
    pillar(-128, 520, 40, 118);
    pillar(232, 470, 40, 176);
    pillar(150, 560, 30, 132);
    pillar(330, 560, 46, 128);
    pillar(-330, 560, 50, 140);
    pillar(60, 640, 34, 108);
    pillar(-40, 660, 36, 120);
    // the forest that rolls up to the temple
    for (let i = 0; i < 230; i++) {
      const z = 84 + r2() * 190,
        x = (r2() - 0.5) * z * 1.6;
      V.foliage(S, [x, 1 + (z - 80) * 0.045 + 7 * N(x * 0.03, z * 0.03), z], 3.2 + r2() * 3.4, M, 9, () =>
        r2() < 0.06 ? M.autumn : r2() < 0.5 ? M.leaf : M.leaf2
      );
    }
    land(S, {
      x: [-400, 400],
      z: [70, 400],
      nx: 50,
      nz: 20,
      bend: 1.6,
      h: (x, z) => (z - 80) * 0.04 + 5 * N(x * 0.03, z * 0.03),
      m: () => M.leafDark
    });
  });
  S.on("main", () => {
    const r = rnd(12);
    land(S, {
      x: [-60, 60],
      z: [4.4, 90],
      nx: 90,
      nz: 60,
      bend: 1.8,
      h: (x, z) =>
        0.3 * Math.pow(N(x * 0.2, z * 0.2), 2) -
        0.12 +
        (x < -6 && z > 14 && z < 34 && x > -26 ? -0.5 : 0) +
        clamp((Math.abs(x) - 16) / 26) * 4 * N(x * 0.1, z * 0.1),
      m: () => (r() < 0.55 ? M.moss : r() < 0.7 ? M.leafDark : M.leaf)
    });
    const T = at(3.2, -0.05, 45, { ry: -9 });
    temple(S, T);
    // the tree that came up through it: its trunk out of the great roof, its roots down the front and over the steps
    grow(S, T([4.1, 10.5, -1.6]));
    // the roots: over the lower roof, down the wall, along the steps
    for (let i = 0; i < 15; i++) {
      const x = 2.4 + r() * 4,
        o = (r() - 0.5) * 2.6;
      const P = [
        [x * 0.5 + 2, 12.8, -3.6],
        [x + 0.3, 11.9, -5.6],
        [x + o * 0.3, 10.2, -5.4],
        [x + o * 0.6, 8.6, -7.2],
        [x + o, 7.4, -8.6],
        [x + o * 1.1, 5.2, -7.9],
        [x + o * 1.5, 2.2, -7.8],
        [x + o * 2, 1.2, -9.2],
        [x + o * 2.7, 0.15, -10.6],
        [x + o * 3.6, 0.05, -12.6]
      ].slice(0, i < 6 ? 10 : 4 + (i % 4));
      const q = 0.55 + r() * 0.5;
      V.trunk(
        S,
        P.map(p => add(T(p), [(r() - 0.5) * 0.9, (r() - 0.5) * 0.2, 0])),
        k => (0.4 - 0.31 * k) * q,
        M.bark,
        { n: 7, m2: r() < 0.5 ? M.moss : M.bark, sub: 4 }
      );
    }
    // lanterns under the eaves, leaves and vines all along them
    for (const x of [-11, -8.2, -5.4, -2.5, 2.5, 8.2, 11]) lantern(S, T([x, 7.15, -8.1]), 1.1, M, { R: 7 });
    for (const x of [-8.6, -5, -1.2, 8.4]) lantern(S, T([x, 11.7, -6.6]), 0.8, M, { R: 5 });
    for (let i = 0; i < 80; i++) V.vine(S, T([-12 + r() * 24, 7.2, -8.3 + r() * 0.3]), 0.6 + Math.pow(r(), 2) * 3.4, M, { k: 1.7 });
    for (let i = 0; i < 64; i++) V.vine(S, T([-10.5 + r() * 21, 11.95, -6.8 + r() * 0.3]), 0.5 + Math.pow(r(), 2) * 2.6, M, { k: 1.6 });
    for (let i = 0; i < 26; i++) {
      const x = -11 + r() * 22,
        v = r();
      V.foliage(S, T([x, 7.5 + v * 1.9, -8 + v * 3.4]), 0.45 + r() * 0.5, M, 12);
    }
    // the two lions, the stone lanterns of the way
    lion(S, at(-4.6, -0.05, 27.5, { ry: -22, s: 1.15 }), rnd(4));
    lion(S, at(8.6, -0.05, 27, { ry: 20, s: 1.15 }), rnd(5));
    for (const [x, z, s, ry, rz] of [
      [-8.2, 17.4, 1.15, 12, 3],
      [9.7, 17.2, 1.2, -8, -4],
      [-6, 35, 1.2, 0, 0],
      [12.4, 34, 1.2, 0, 2]
    ]) {
      const g = at(x, -0.15, z, { s, ry, rz });
      toro(S, g, M);
      for (let i = 0; i < 7; i++) V.vine(S, g([Math.cos(i) * 0.8, 2.6, Math.sin(i) * 0.8]), 0.3 + r() * 0.8, M, { k: 0.8 });
      for (let i = 0; i < 5; i++) V.leaf(S, g([0, 2.9, 0]), [r() - 0.5, 0.2, r() - 0.5], 0.8, 0.34, M.moss, { n: 3 });
    }
    // the way: flagstones the roots have lifted
    for (let z = 6.5; z < 34; z += 1.15)
      for (let i = -3; i < 3; i++) {
        const x = i * 1.05 + 0.5 + (r() - 0.5) * 0.3 + z * 0.045;
        if (r() < 0.12) continue;
        chunk(
          S,
          at(x, -0.16, z + (r() - 0.5) * 0.3, { ry: (r() - 0.5) * 26, rz: (r() - 0.5) * 7, rx: (r() - 0.5) * 5 }),
          [1.02, 0.26, 1.04],
          M.stone,
          { cuts: 5, bite: 0.2, r, top: N(x, z * 0.7) > 0.54 ? M.moss : M.stone }
        );
      }
    // the pond on the left, its bridge
    const W = -0.12;
    land(S, {
      x: [-27, -5.4],
      z: [14, 34],
      nx: 46,
      nz: 34,
      h: () => W,
      jog: 0.9,
      m: (s, y, x, z) => (N(x * 0.5, z * 1.6) > 0.63 ? M.moon : M.water)
    });
    for (let i = 0; i < 90; i++) {
      const a = r() * 6.28,
        e = 0.94 + r() * 0.1;
      chunk(
        S,
        at(-16 + Math.cos(a) * 10.6 * e, -0.3, 24 + Math.sin(a) * 9.6 * e, { ry: r() * 360 }),
        [0.7 + r() * 1.3, 0.4 + r() * 0.7, 0.7 + r()],
        r() < 0.4 ? M.stone2 : M.stone,
        { cuts: 9, r, top: r() < 0.6 ? M.moss : M.stone }
      );
    }
    for (let i = 0; i < 64; i++)
      V.pad(S, [-24 + r() * 17, W + 0.03 + r() * 0.03, 16 + r() * 15], 0.25 + r() * 0.5, r() < 0.7 ? M.leaf : M.leaf2);
    for (let i = 0; i < 15; i++) V.lotus(S, [-23 + r() * 16, W + 0.1 + r() * 0.2, 16.5 + r() * 13], 0.3 + r() * 0.22, M);
    const br = at(-15.4, 0, 29.5, { ry: 8 }),
      arc = x => 0.35 + 2.3 * (1 - (x / 5.4) ** 2);
    for (let i = 0; i < 20; i++) {
      const x0 = -5.4 + i * 0.54,
        x1 = x0 + 0.54;
      quad(S, br([x0, arc(x0), -1]), br([x1, arc(x1), -1]), br([x1, arc(x1), 1]), br([x0, arc(x0), 1]), M.wood);
      for (const s of [-1, 1]) {
        beam(S, br([x0, arc(x0) - 0.14, s]), br([x1, arc(x1) - 0.14, s]), 0.2, M.red, { h: 0.34, cut: 1 });
        beam(S, br([x0, arc(x0) + 0.95, s]), br([x1, arc(x1) + 0.95, s]), 0.13, M.red, { cut: 1 });
        beam(S, br([x0, arc(x0) + 0.5, s]), br([x1, arc(x1) + 0.5, s]), 0.08, M.red, { cut: 1 });
        if (i % 3 === 0) {
          beam(S, br([x0, arc(x0) - 0.1, s]), br([x0, arc(x0) + 1.15, s]), 0.17, M.red, { cut: 2 });
          lathe(
            S,
            then(br, at(x0, arc(x0) + 1.15, s)),
            [
              [0.1, 0],
              [0.15, 0.1],
              [0.11, 0.24],
              [0.001, 0.36]
            ],
            6,
            M.gold
          );
        }
      }
    }
    for (const x of [-2.9, 2.9]) for (const s of [-0.85, 0.85]) beam(S, br([x, -0.5, s]), br([x, arc(x), s]), 0.26, M.red, { cut: 2 });
    for (let i = 0; i < 14; i++) V.vine(S, br([-4.6 + r() * 9.2, 1.4 + r() * 0.6, -1.05]), 0.5 + r() * 1.2, M, { k: 1.1 });
    // those that eat: the great pitchers of the way, their clumps, the sundews
    const big = (x, z, s, ry, rz, o) => {
      const g = at(x, 1.32 * s - 0.1, z, { s, ry, rz });
      V.pitcher(S, g, M, { R: s * 2.6, hr: s * 1.1, light: 0.85, ...o });
      for (let i = 0; i < 6; i++) {
        const a = r() * 6.28;
        V.leaf(
          S,
          [x + Math.cos(a) * 0.2, 0, z + Math.sin(a) * 0.2],
          [Math.cos(a), 0.7 + r() * 0.6, Math.sin(a) * 0.7],
          s * (1.2 + r() * 0.7),
          s * 0.46,
          r() < 0.6 ? M.leaf : M.leaf2,
          { n: 5, droop: 0.7 }
        );
      }
    };
    big(-6.5, 21.5, 2, 18, 5);
    big(-7.9, 23.4, 1.35, 30, -8);
    big(-5.6, 19.6, 1.05, 4, 8);
    big(10.2, 21.8, 2.15, -16, -6);
    big(12.4, 23.2, 1.5, -30, 7);
    big(11.6, 19.4, 1.1, -6, -9);
    big(8.7, 20, 0.85, 8, 4);
    big(15.6, 27, 2.3, -20, 4);
    big(-11.2, 34.6, 2, 24, -4);
    for (const [x, z, q] of [
      [-9.6, 16.4, 0.5],
      [8.2, 15.4, -0.5],
      [12.6, 17.6, -0.4],
      [-4.4, 23.6, 0.3],
      [-12, 15.6, 0.4],
      [14.6, 20.4, -0.4]
    ])
      for (let i = 0; i < 4; i++) V.sundew(S, [x + (r() - 0.5) * 1.6, -0.05, z + (r() - 0.5)], 1.1 + r() * 1.2, M, q * (0.6 + r()));
    // ferns, grass, mushrooms, everywhere the feet do not go
    for (let i = 0; i < 96; i++) {
      const s = i % 2 ? 1 : -1,
        z = 11 + r() * 28,
        x = s * (4.6 + r() * (5 + z * 0.3)) + 1;
      if (x < -7 && x > -26 && z > 15 && z < 33) continue;
      V.ferns(S, [x, -0.05, z], 0.7 + r() * 1.1, r() < 0.6 ? M.leaf : M.leaf2, 8);
    }
    for (let i = 0; i < 620; i++) {
      const z = 6 + r() * r() * 34,
        x = (r() - 0.5) * (12 + z * 1.2);
      if (x < -7 && z > 15 && z < 33) continue;
      V.tuft(S, [x, -0.06, z], (Math.abs(x - z * 0.045) < 3.2 ? 0.2 : 0.42) + r() * 0.35, r() < 0.6 ? M.moss : M.leaf, 6);
    }
    for (let i = 0; i < 70; i++) {
      const s = i % 2 ? 1 : -1,
        z = 9.5 + r() * 18,
        x = s * (3.8 + r() * 7);
      if (x < -6 && z > 15) continue;
      V.shroom(S, [x, -0.05, z], 0.16 + r() * 0.34, M);
      if (i % 5 === 0) S.light([x, 0.4, z - 0.2], { R: 1.7, k: 0.8, hr: 0.6, halo: 0.6, c: hex("#7af0cc"), via: [40, 110, 130] });
    }
    // the bamboo on both sides
    for (let i = 0; i < 74; i++) {
      const s = i % 2 ? 1 : -1,
        z = 22 + r() * 34,
        x = s * (13.5 + r() * 15 + z * 0.16) + (s > 0 ? 3 : -3);
      if (x > -27 && x < -5 && z < 34) continue;
      V.bamboo(S, [x, -0.1, z], 11 + r() * 8, -s * (0.04 + r() * 0.12), M);
    }
    // a hum of light over the ground where they grow
    for (const [x, z] of [
      [-6.8, 20.4],
      [10.8, 20.4]
    ])
      S.light([x, 1, z - 1.2], { R: 5, k: 0.35, halo: 0, c: hex("#ff7f9e"), via: [130, 50, 120] });
    // the moon's rays, across the garden
    for (const [x, d] of [
      [640, 70],
      [780, 34],
      [930, 96],
      [1210, 50],
      [1420, 80]
    ])
      S.flat(
        [
          [x, 120],
          [x + d, 120],
          [x + d * 2.4 + 330, 900],
          [x + 330 - d * 0.6, 900]
        ],
        "#fff0cc",
        0.055,
        { over: true, add: true }
      );
  });
  S.on("near", () => near(S));
  S.views = { near: { w: 2048, h: 1152, sy: 0 } };
  return S;
};
// the trunk, its forks and its heads of leaves; pitchers hang from the lowest boughs
const grow = (S, base) => {
  const r = rnd(50),
    tips = [],
    end = p => tips.push([p]);
  V.trunk(S, [add(base, [-0.4, -3, 0]), add(base, [0, 0, 0]), add(base, [0.5, 2.6, -0.4])], k => 1.5 - 0.35 * k, M.bark, {
    n: 17,
    m2: M.moss
  });
  const top = add(base, [0.5, 2.6, -0.4]);
  for (const [d, l, q] of [
    [[-0.95, 0.62, -0.1], 5.4, 0.8],
    [[-0.35, 1, 0.1], 4.8, 0.74],
    [[0.55, 0.95, -0.1], 4.6, 0.78],
    [[1, 0.45, 0.05], 5, 0.7],
    [[0.1, 0.8, -0.7], 3.6, 0.6]
  ])
    V.grow(S, top, d, l, q, 3, M.bark, end, { spread: 0.66, lift: 0.02 });
  for (const [p] of tips) {
    V.foliage(S, p, 1.15 + r() * 0.85, M, 30, d => (r() < 0.07 ? M.autumn : d[1] > -0.1 && r() < 0.8 ? M.leaf : M.leaf2));
    if (r() < 0.55) V.vine(S, add(p, [0, -0.6, -0.5]), 1.4 + r() * 3, M, { k: 1.7, flower: 0.6 });
    if (r() < 0.3) {
      const s = 0.75 + r() * 0.5,
        l = 1 + r() * 1.6,
        g = at(p[0] + 0.3, p[1] - l - 0.2, p[2] - 1.4, { s, ry: (r() - 0.5) * 60 });
      V.pitcher(S, g, M, {
        R: 3,
        hr: 0.9,
        light: 0.9,
        foot: a => [add(p, [0, 0, -1]), add(p, [-0.5, -l * 0.7, -1.3]), add(a, [-0.35, -0.35, 0]), add(a, [-0.05, -0.12, 0]), a]
      });
    }
  }
};
// near us: a trunk and its roots on the right, broad leaves, hanging vines, one pitcher that serves as a lamp
const near = S => {
  const r = rnd(29),
    Z = 3.6,
    F = { w: 2048, h: 1152, k: S.h / 2 / Math.tan((20 * Math.PI) / 180) },
    X = px => ((px - F.w / 2) / F.k) * Z,
    Y = py => 0.95 - ((py - F.h / 2) / F.k) * Z,
    P = (px, py, z = 0) => [X(px), Y(py), Z + z];
  // the trunk, and the bough that crosses the top
  V.trunk(
    S,
    [P(1960, 1240), P(1962, 900), P(1992, 600), P(1968, 330), P(2000, 60), P(2050, -160)],
    k => 0.25 - 0.05 * k + 0.12 * Math.max(0, 0.2 - k) * 5,
    M.bark,
    { n: 23, m2: M.moss, sub: 7, deep: 0.13 }
  );
  V.trunk(
    S,
    [P(1990, 360), P(1920, 250, -0.05), P(1800, 190, -0.1), P(1560, 120, -0.05), P(1290, 76), P(1050, 30, 0.1), P(820, -30, 0.1)],
    k => 0.13 - 0.09 * k,
    M.bark,
    { n: 13, m2: M.moss, deep: 0.16 }
  );
  tube(S, [P(1560, 120, -0.05), P(1450, 40), P(1330, -60)], 0.06, M.bark, { n: 6 });
  V.trunk(S, [P(-60, 1240), P(-34, 860), P(-58, 480), P(-30, 160), P(-80, -100)], k => 0.17 - 0.04 * k, M.bark, {
    n: 19,
    m2: M.moss,
    sub: 7,
    deep: 0.13
  });
  V.trunk(S, [P(-40, 300), P(120, 130, -0.05), P(330, 60), P(560, -20)], k => 0.08 - 0.05 * k, M.bark, { n: 11, m2: M.moss, deep: 0.16 });
  for (const [x, y, z] of [
    [1880, 1160, -0.2],
    [2050, 1130, -0.35],
    [1770, 1190, 0]
  ])
    V.trunk(S, [P(1950, 880), P((1950 + x) / 2, 1000, z / 2), P(x, y, z), P(x - 60, 1260, z)], k => 0.11 - 0.05 * k, M.bark, {
      n: 11,
      m2: M.moss
    });
  // leaves along the bough, vines from it
  const row = (a, b, n, q) => {
    for (let i = 0; i < n; i++) {
      const p = lerp3(a, b, (i + r() * 0.9) / n);
      V.leaf(
        S,
        add(p, [0, (r() - 0.4) * 0.08, -0.05 + r() * 0.1]),
        [(r() - 0.5) * 1.6, r() * 1.1 - 0.75, -0.3 - r() * 0.4],
        q * (0.7 + r() * 0.6),
        q * 0.42,
        r() < 0.55 ? M.leafDark : r() < 0.6 ? M.leaf : M.leaf2,
        { n: 4, droop: 0.4 }
      );
    }
  };
  row(P(1985, 330), P(1800, 180), 22, 0.26);
  row(P(1800, 180), P(1290, 60), 74, 0.24);
  row(P(1290, 60), P(820, -40), 62, 0.22);
  row(P(-40, 300), P(120, 120), 26, 0.26);
  row(P(120, 120), P(560, -30), 52, 0.24);
  row(P(560, -20), P(860, -50), 26, 0.2);
  for (let i = 0; i < 46; i++) {
    const x = r() < 0.6 ? 1180 + r() * 760 : r() * 520,
      y = x > 1000 ? 60 + clamp((x - 1290) / 600) * 180 : 130 * clamp(1 - x / 460) + 20;
    V.vine(S, P(x, y, -0.02 + r() * 0.1), 0.1 + Math.pow(r(), 2) * 0.62, M, { k: 0.42, flower: 0.5 });
  }
  // broad torn leaves in the two lower corners
  for (const [x, y, dx, dy, l, m] of [
    [-20, 1150, 0.75, 1.1, 0.95, M.leafDark],
    [40, 1190, 1.1, 0.75, 0.9, M.leaf],
    [-60, 1040, 0.5, 1.4, 0.95, M.leaf2],
    [120, 1210, 1.5, 0.5, 0.72, M.leafDark],
    [-40, 900, 0.9, 0.9, 0.7, M.leaf],
    [2010, 1180, -0.8, 1, 0.86, M.leafDark],
    [1900, 1210, -1.3, 0.62, 0.78, M.leaf],
    [2070, 1040, -0.6, 0.9, 0.7, M.leaf2]
  ]) {
    tube(S, [P(x, y), add(P(x, y), [dx * 0.1, dy * 0.1, 0])], 0.014, M.vine, { n: 4 });
    V.leaf(S, add(P(x, y), [dx * 0.1, dy * 0.1, 0]), [dx, dy, -0.16], l, l * 0.62, m, {
      n: 9,
      droop: 0.42,
      notch: 0.62,
      fold: 0.22,
      m2: m === M.leaf ? M.leaf : M.leaf2
    });
  }
  for (const [x, y, d, l] of [
    [60, 1170, 0.8, 0.6],
    [-20, 1130, 1.3, 0.75],
    [1960, 1170, -0.9, 0.62],
    [1840, 1200, -0.3, 0.5],
    [170, 1200, 0.3, 0.46]
  ])
    for (let i = 0; i < 4; i++)
      V.fern(S, P(x, y, -0.2), [d + (r() - 0.5) * 0.9, 1 + r() * 0.4, -0.2], l * (0.7 + r() * 0.5), r() < 0.5 ? M.leaf : M.leaf2, {
        pairs: 17
      });
  // the lamp of the place
  const g = P(1764, 420, -0.3),
    s = 0.25;
  V.pitcher(S, at(g[0], g[1], g[2], { s, ry: -14, rz: 4 }), M, {
    R: 1.15,
    hr: 0.34,
    light: 0.8,
    halo: 1,
    foot: a => [P(1800, 190, -0.2), P(1850, 330, -0.3), P(1840, 480, -0.3), add(a, [0.05, -0.05, 0]), a]
  });
  V.pitcher(S, at(...P(148, 330, -0.2), { s: 0.17, ry: 20, rz: -5 }), M, {
    R: 0.8,
    hr: 0.25,
    light: 0.7,
    halo: 0.8,
    foot: a => [P(140, 120, -0.1), P(96, 260, -0.2), P(100, 380, -0.2), add(a, [-0.03, -0.03, 0]), a]
  });
  // what lives on the bark
  for (let i = 0; i < 16; i++) {
    const right = i % 3 > 0,
      y = 330 + r() * 640,
      p = P(right ? 1905 + r() * 90 + (y > 850 ? -20 : 0) : 14 + r() * 26, y, -0.2);
    if (i % 2) V.ferns(S, p, 0.1 + r() * 0.1, r() < 0.5 ? M.leaf : M.leaf2, 6);
    else for (let j = 0; j < 5; j++) V.leaf(S, p, [r() - 0.5, r() - 0.7, -0.5], 0.1 + r() * 0.08, 0.06, M.leaf, { n: 2 });
  }
};
M.moon = { c: ramp("#3c7f8c", "#8fcab8", "#ffe9bd"), jit: 0.5 };

// ── the ground of the fight: flagstones, moss between them ──
export const ground = () => {
  const { S, P, thrice } = strip({ sun: [-0.66, 0.6, -0.46], rimFrom: [0.55, 0.4, 0.75], rim: 0.24, amb: 0.06, sky: 0.16, kd: 0.6 });
  S.on("ground", () => {
    thrice((d, q) => {
      quad(S, [d, -0.05, 0.5], [d + P, -0.05, 0.5], [d + P, -0.05, -3.2], [d, -0.05, -3.2], M.leafDark);
      // rows of stones of uneven length, cut in facets, one here and there sunk or split
      const T = Math.PI * 2,
        line = Array.from({ length: 5 }, () => [q() * T, q() * T, q() * T]),
        at_z = (k, x) =>
          [0.17, -0.2, -0.72, -1.42, -2.5][k] +
          (k
            ? 0.045 *
              k *
              (Math.sin((x / P) * T * 2 + line[k][0]) +
                0.8 * Math.sin((x / P) * T * 5 + line[k][1]) +
                0.6 * Math.sin((x / P) * T * 9 + line[k][2]))
            : 0);
      [9, 7, 6, 5].forEach((n, row) => {
        const off = q(),
          cut = Array.from({ length: n }, (_, i) => ((i + (q() - 0.5) * 0.5) / n) * P + off),
          slant = cut.map(() => (q() - 0.5) * 0.16 * (1 + row));
        for (let i = 0; i < n; i++) {
          const e = (i + 1) % n,
            w = e ? 0 : P,
            g = 0.02 + row * 0.006,
            t = (q() - 0.6) * 0.04,
            m = q() < 0.32 ? M.stone2 : M.stone,
            [a, b] = [cut[i], cut[e] + w],
            far = k => {
              const x = lerp(a + slant[i] + g, b + slant[e] - g, k);
              return [x + d, t, at_z(row, x) - g];
            },
            close = k => {
              const x = lerp(a - slant[i] + g, b - slant[e] - g, k);
              return [x + d, t, at_z(row + 1, x) + g];
            },
            u = [0.3 + q() * 0.15, 0.6 + q() * 0.15, 0.3 + q() * 0.15, 0.6 + q() * 0.15],
            // two corners the years have rounded
            r0 = 0.06 + q() * 0.08,
            c = [
              lerp3(far(0), close(0), r0),
              far(r0),
              far(u[0]),
              far(u[1]),
              far(1),
              lerp3(far(1), close(1), 0.5),
              lerp3(close(1), far(1), r0),
              close(1 - r0),
              close(u[3]),
              close(u[2]),
              close(0),
              lerp3(close(0), far(0), 0.45)
            ],
            N_ = c.length,
            mid = add(mul(c.reduce(add), 1 / N_), [(q() - 0.5) * 0.2, 0.012 + q() * 0.012, (q() - 0.5) * 0.12]),
            wear = c.map(p => add(lerp3(p, mid, 0.14 + q() * 0.1), [0, 0.017, 0]));
          c.forEach((p, k) => {
            const z = c[(k + 1) % N_],
              v = wear[(k + 1) % N_];
            quad(S, p, z, v, wear[k], m);
            S.tri(wear[k], v, mid, m);
            quad(S, p, z, add(z, [0, -0.08, 0]), add(p, [0, -0.08, 0]), M.black);
          });
          // moss that has got over the edges
          for (let k = 0; k < 4 + row; k++) {
            const p = q() < 0.7 ? close(q()) : lerp3(far(0), close(0), q()),
              R = (0.03 + q() * 0.07) * (1 + row * 0.25),
              ps = Array.from({ length: 7 }, (_, v) => [
                p[0] + Math.cos(v * 0.8976) * R * (1 + q() * 0.9),
                t + 0.018,
                p[2] + Math.sin(v * 0.8976) * R * (0.6 + q() * 0.5)
              ]),
              o = [p[0], t + 0.03 + R * 0.2, p[2]];
            ps.forEach((v, y) => S.tri(o, v, ps[(y + 1) % 7], M.moss));
          }
          for (let k = 0; k < 2; k++) V.tuft(S, add(close(q()), [0, -0.02, -0.02]), 0.07 + q() * 0.08, q() < 0.5 ? M.moss : M.leaf, 5);
        }
      });
      // behind: the bank the garden begins with, its ferns and its lights
      for (let i = 0; i < 46; i++) {
        const x = (i / 46) * P + q() * 0.1,
          s = 0.08 + Math.pow(q(), 2) * 0.24;
        chunk(
          S,
          at(x + d, -0.05, 0.22 + q() * 0.26, { ry: q() * 360 }),
          [s * 1.6, s * (0.6 + q() * 0.6), s],
          q() < 0.5 ? M.stone : M.stone2,
          { cuts: 9, r: q, top: q() < 0.7 ? M.moss : M.stone }
        );
      }
      for (let i = 0; i < 26; i++)
        V.ferns(S, [(i / 26) * P + q() * 0.16 + d, 0, 0.2 + q() * 0.16], 0.16 + q() * 0.17, q() < 0.6 ? M.leaf : M.leaf2, 7);
      for (let i = 0; i < 80; i++) V.tuft(S, [(i / 80) * P + d, 0, 0.12 + q() * 0.12], 0.12 + q() * 0.14, q() < 0.6 ? M.moss : M.leaf, 6);
      for (let i = 0; i < 11; i++) {
        const x = q() * P + d,
          s = 0.07 + q() * 0.09;
        V.shroom(S, [x, 0, 0.08], s, M);
        if (i % 2) S.light([x, 0.1, 0], { R: 0.5, k: 0.8, halo: 0, c: hex("#7af0cc"), via: [40, 110, 130] });
      }
      // leaves and petals the wind has left
      for (let i = 0; i < 34; i++)
        V.kite(
          S,
          [q() * P + d, 0.035, -q() * 2.6],
          unit([q() - 0.5, 0.05, q() - 0.5]),
          0.05 + q() * 0.05,
          0.035,
          q() < 0.45 ? M.petal : q() < 0.6 ? M.autumn : M.leaf,
          [0, 1, 0.01]
        );
    });
  });
  return S;
};
