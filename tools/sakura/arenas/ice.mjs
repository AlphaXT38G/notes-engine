// The frozen strait: a fishing boat held by the pack ice, seen from the mouth of an ice cave. Hyōga's arena.
import { Scene, ramp, rnd, lerp, lerp3, add, sub, mul, unit, clamp, hex } from "./facets.mjs";
import * as K from "./shapes.mjs";
import { strip } from "./ground.mjs";

const { at, then, box, beam, tube, curve, lathe, chunk, land, noise2, snow, icicle, icicles, lantern, toro, fir, cloth, quad } = K;
const M = {
  ice: { c: ramp("#1b2a5e", "#2c4f8f", "#4684bd", "#7cc0dc", "#c9f0f2") },
  // the cave we look from: dark, so that the bars of life are read on it
  cave: { c: ramp("#0a0d30", "#10174a", "#192661", "#2a4580", "#5b93bd"), jit: 0.16 },
  iceDeep: { c: ramp("#141a48", "#1e3270", "#2c5894", "#4a8cba", "#83c6da") },
  snow: { c: ramp("#4a4f98", "#7c84c4", "#aab6e2", "#d3def5", "#f6f8ff"), jit: 0.1 },
  rock: { c: ramp("#17143c", "#2a2558", "#423c78", "#625c9a", "#8f8bc0") },
  wood: { c: ramp("#1d1232", "#38204a", "#5c3557", "#8a5564", "#c08a7e"), jit: 0.2 },
  wood2: { c: ramp("#160f2c", "#2a1b42", "#45304f", "#6b4c5e", "#9a7472"), jit: 0.2 },
  bark: { c: ramp("#17102c", "#2c1d40", "#46304f", "#64485c") },
  needle: { c: ramp("#0f1c3c", "#16335a", "#1f5070", "#317487", "#5aa3a4"), jit: 0.2 },
  red: { c: ramp("#4a1238", "#8a1f42", "#c8374a", "#ee6a58", "#ffa27e"), jit: 0.16 },
  black: { c: ramp("#0e0a22", "#1b1534", "#2c2448", "#463b62") },
  sail: { c: ramp("#3e3568", "#6d6296", "#a096bd", "#d3c8d8", "#f6eee6"), jit: 0.14 },
  sail2: { c: ramp("#1a1846", "#28306a", "#3c4f92", "#5f7cba"), jit: 0.14 },
  rope: { c: ramp("#2b1f40", "#5c4557", "#977567", "#cda882", "#ecd3a4"), jit: 0.3 },
  thatch: { c: ramp("#1f1838", "#3b2d50", "#5e4a63", "#86707a"), jit: 0.3 },
  stone: { c: ramp("#1c1a44", "#34326a", "#565590", "#8482b6", "#b9bbdc"), jit: 0.16 },
  paper: { c: ramp("#f08a3c", "#ffb14a", "#ffcf74", "#ffe9ae"), glow: 0.62 },
  paper2: { c: ramp("#d9682c", "#f08a3c", "#ffb14a", "#ffcf74"), glow: 0.5 },
  fire: { c: ramp("#ffb14a", "#ffd680", "#fff0c4"), glow: 0.7 },
  pane: { c: ramp("#e07a34", "#ffb14a", "#ffd27a"), glow: 0.55 },
  bird: { c: ramp("#0f1030", "#1a2050", "#2b3a78", "#4a62a2"), jit: 0.1 },
  belly: { c: ramp("#6d74b4", "#aab6e2", "#e3e9fa", "#ffffff"), jit: 0.06 },
  gold: { c: ramp("#8a4a3a", "#d98a44", "#ffc26a") }
};
const N = noise2(7);

// ── the boat: a coaster of the old times, its planks overlapping, its great rudder, one mast and one torn sail ──
const hull = (S, f) => {
  const L = 14, // half its length
    st = 22,
    rows = 9,
    beam_ = u => 3.7 * Math.pow(Math.sin(Math.PI * clamp(0.1 + u * 0.83)), 0.55),
    sheer = u => 4.3 + 2.9 * Math.pow(1 - u, 2.6) + 2.3 * Math.pow(u, 3.4),
    stem = y => 14.1 + 0.62 * (y - 1.9) - 0.018 * (y - 1.9) * (y - 1.9),
    keel = u => 0.2 + 1.9 * Math.pow(Math.max(0, u - 0.74) / 0.26, 2) + 0.7 * Math.pow(Math.max(0, 0.16 - u) / 0.16, 2),
    at_ = (u, v, side, out = 0) => {
      const w = beam_(u) * Math.pow(Math.sin((v * 0.94 + 0.06) * Math.PI * 0.5), 0.75) + out;
      // near the bow the planks come together on the stem
      const y = lerp(keel(u), sheer(u), v),
        t = Math.max(0, (u - 0.72) / 0.28);
      return f([lerp(-L, L, u) + t * t * (stem(y) - L), y, side * lerp(w, 0.24, Math.pow(t, 1.7))]);
    };
  for (const side of [-1, 1])
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < st; i++) {
        const [u0, u1] = [i / st, (i + 1) / st],
          [v0, v1] = [j / rows, (j + 1) / rows],
          // each plank stands out at its foot over the one below it
          a = at_(u0, v0, side, 0.13),
          b = at_(u1, v0, side, 0.13),
          c = at_(u1, v1, side, 0),
          d = at_(u0, v1, side, 0),
          frozen = v1 < 0.18 + 0.3 * N(u0 * 9, side * 3 + 5) + (S.r() < 0.08 ? 0.12 : 0);
        quad(
          S,
          a,
          b,
          c,
          d,
          frozen ? M.ice : j === rows - 1 ? M.red : j === rows - 2 ? M.wood2 : (i * 7 + j * 3) % 5 === 0 ? M.wood2 : M.wood
        );
        quad(S, a, b, at_(u1, v0, side, 0), at_(u0, v0, side, 0), M.black);
        if (i % 3 === 1 && j < rows - 1 && !frozen)
          box(S, p => add(at_(u0, (v0 + v1) / 2, side, 0.12), mul(p, 1)), [-0.05, -0.05, -0.06], [0.05, 0.05, 0.06], M.black);
      }
  // the rail: a beam, posts, and the lattice between them
  for (const side of [-1, 1]) {
    for (let i = 0; i < st; i++) {
      const p = u => at_(u, 1, side, 0.06),
        a = p(i / st),
        b = p((i + 1) / st);
      beam(S, a, b, 0.24, M.wood2, { h: 0.2, cut: 1 });
      if (i > 3 && i < 18) {
        const up = q => add(q, [0, 0.95, 0]);
        beam(S, a, up(a), 0.15, M.wood, { cut: 1 });
        beam(S, up(a), up(b), 0.16, M.wood, { cut: 1 });
        beam(S, add(a, [0, 0.5, 0]), add(b, [0, 0.5, 0]), 0.07, M.wood2, { cut: 1 });
        for (const k of [0.33, 0.66]) beam(S, lerp3(a, b, k), up(lerp3(a, b, k)), 0.06, M.wood2, { cut: 1 });
        snow(
          S,
          q => q,
          [Math.min(a[0], b[0]), Math.min(a[2], b[2]) - 0.09],
          [Math.max(a[0], b[0]), Math.max(a[2], b[2]) + 0.09],
          (up(a)[1] + up(b)[1]) / 2 + 0.05,
          0.13,
          M.snow,
          { n: 2, k: 1 }
        );
        icicles(S, add(a, [0, -0.1, 0]), add(b, [0, -0.1, 0]), 3, 0.95, 0.06, M.ice);
      }
    }
  }
  // the deck, white with snow
  for (let i = 1; i < st - 1; i++) {
    const [u0, u1] = [i / st, (i + 1) / st],
      d = u => at_(u, 0.9, -1),
      e = u => at_(u, 0.9, 1);
    quad(S, d(u0), d(u1), e(u1), e(u0), i % 4 ? M.snow : M.wood);
  }
  // the stem: a tall curved post, a tuft of red cords at its head
  const head = [1.6, 3.2, 4.8, 6.4, 7.9, 9.2].map(y => f([stem(y) + 0.1, y, 0]));
  tube(S, head, k => 0.42 - 0.16 * k, M.wood2, { n: 4, twist: 0 });
  for (let i = 0; i < 9; i++) {
    const a = head[5],
      d = (S.r() - 0.5) * 0.5;
    tube(S, [a, add(a, [d, -0.9, -0.3]), add(a, [d * 1.5, -2.1 - S.r() * 0.5, -0.35])], 0.075, M.red, { n: 3 });
  }
  // the stern: two beams that carry the rudder, a red cabin with a lit window
  beam(S, f([-13.2, 5.4, -2.6]), f([-13.2, 5.4, 2.6]), 0.5, M.red);
  beam(S, f([-14.4, 7.4, -3]), f([-14.4, 7.4, 3]), 0.4, M.wood2);
  for (const s of [-1, 1]) beam(S, f([-12, 4.6, s * 2.4]), f([-15.6, 8.4, s * 2.6]), 0.34, M.wood, { cut: 4 });
  const rud = [
    [-14.6, 7.8],
    [-13.6, 7.4],
    [-13.3, 1],
    [-15.7, 0.3],
    [-16.7, 2.6],
    [-15.6, 5.2]
  ];
  for (const z of [-0.14, 0.14])
    S.face(
      rud.map(([x, y]) => f([x, y, z])),
      M.wood2
    );
  rud.forEach((p, i) => {
    const q = rud[(i + 1) % rud.length];
    quad(S, f([...p, -0.14]), f([...q, -0.14]), f([...q, 0.14]), f([...p, 0.14]), M.wood);
  });
  icicles(S, f([-15.6, 5.2, -0.2]), f([-13.4, 1.4, -0.2]), 7, 1.1, 0.09, M.ice);
  const c = then(f, at(-9.2, 5.1, 0));
  box(S, c, [-2.6, 0, -2.3], [2.6, 2.3, 2.3], M.wood, { cut: 5 });
  for (const s of [-1, 1])
    for (let i = 0; i < 4; i++) {
      const x = -1.95 + i * 1.3;
      box(S, c, [x - 0.42, 0.75, s * 2.3 - 0.03], [x + 0.42, 1.75, s * 2.3 + 0.03], M.pane);
      for (const [a, b] of [
        [
          [x, 0.75],
          [x, 1.75]
        ],
        [
          [x - 0.42, 1.25],
          [x + 0.42, 1.25]
        ],
        [
          [x - 0.47, 0.7],
          [x + 0.47, 0.7]
        ],
        [
          [x - 0.47, 1.8],
          [x + 0.47, 1.8]
        ]
      ])
        beam(S, c([...a, s * 2.38]), c([...b, s * 2.38]), 0.07, M.black, { cut: 1 });
      if (s < 0) S.light(c([x, 1.2, -3]), { R: 3.4, k: 0.8, hr: 1.3, halo: i % 2 ? 0.55 : 0 });
    }
  // its roof: boards, and the snow on them
  for (const s of [-1, 1]) quad(S, c([-3.1, 2.2, s * 2.9]), c([3.1, 2.2, s * 2.9]), c([3.1, 3.5, 0]), c([-3.1, 3.5, 0]), M.wood2);
  for (const s of [-1, 1])
    for (let i = 0; i < 7; i++) {
      const x = i * 0.9 - 3.15,
        y = k => 2.3 + 1.32 * k + 0.16 + S.r() * 0.12,
        lo = S.r() * 0.16;
      quad(S, c([x, y(lo), s * 2.95 * (1 - lo)]), c([x + 0.9, y(lo), s * 2.95 * (1 - lo)]), c([x + 0.9, y(1), 0]), c([x, y(1), 0]), M.snow);
      quad(
        S,
        c([x, 2.42, s * 2.97]),
        c([x + 0.9, 2.42, s * 2.97]),
        c([x + 0.9, 2.05 - S.r() * 0.2, s * 2.99]),
        c([x, 2.05 - S.r() * 0.2, s * 2.99]),
        M.snow
      );
    }
  icicles(S, c([-3, 2.15, -2.95]), c([3, 2.15, -2.95]), 26, 1, 0.07, M.ice);
  // on the deck: barrels, crates, a coil of rope, the boat hook
  for (const [x, z, s] of [
    [2.6, -1.8, 1],
    [3.8, -1.5, 1.1],
    [3.1, -0.5, 1],
    [-3.6, -1.9, 0.95]
  ]) {
    const b = then(f, at(x, 4.1, z, { s, ry: S.r() * 90 }));
    lathe(
      S,
      b,
      [
        [0.42, 0],
        [0.54, 0.35],
        [0.56, 0.65, M.rope],
        [0.54, 0.95],
        [0.42, 1.3]
      ],
      9,
      M.wood
    );
    lathe(
      S,
      b,
      [
        [0.45, 1.3],
        [0.38, 1.46],
        [0.001, 1.52]
      ],
      7,
      M.snow,
      { jag: 0.2 }
    );
  }
  box(S, then(f, at(6.6, 4.3, -1.3, { ry: 14 })), [-0.9, 0, -0.7], [0.9, 1.1, 0.7], M.wood2, { cut: 3 });
  snow(S, then(f, at(6.6, 5.4, -1.3, { ry: 14 })), [-1, -0.8], [1, 0.8], 0, 0.22, M.snow);
};
const rig = (S, f) => {
  const foot = [-0.6, 4.2, 0],
    top = [-1.3, 18.4, 0],
    on = k => lerp3(foot, top, k);
  for (let i = 0; i < 9; i++) beam(S, f(on(i / 9)), f(on((i + 1) / 9)), 0.86 - i * 0.055, i % 2 ? M.wood : M.wood2, { cut: 2 });
  for (const k of [0.16, 0.36, 0.55, 0.72]) box(S, then(f, at(...on(k))), [-0.52, -0.16, -0.52], [0.52, 0.16, 0.52], M.rope);
  snow(S, then(f, at(...top)), [-0.4, -0.4], [0.4, 0.4], 0, 0.35, M.snow, { n: 2 });
  // the yard, across the boat and a little turned
  const y = (k, d = 0) => f([-1.1 + k * 7.4, 15.9 + k * 0.7 - Math.abs(k) * 0.3 + d, -1.1 - k * 2.2]);
  tube(
    S,
    [-1, -0.6, -0.2, 0.2, 0.6, 1].map(k => y(k)),
    k => 0.32 - Math.abs(k - 0.5) * 0.3,
    M.wood,
    { n: 6 }
  );
  for (let i = 0; i < 10; i++) {
    const a = y(-0.95 + i * 0.19, 0.24),
      b = y(-0.76 + i * 0.19, 0.24);
    beam(S, a, b, 0.42, M.snow, { h: 0.2, cut: 1 });
  }
  icicles(S, y(-0.98, -0.2), y(0.98, -0.2), 34, 1.5, 0.08, M.ice);
  // the sail: broad cloths sewn side by side, three dark ones; the wind has taken its foot
  const top_ = Array.from({ length: 19 }, (_, i) => y(-0.92 + (i / 18) * 1.84, -0.3));
  cloth(S, top_, 9.6, M.sail, {
    rows: 11,
    wave: 0.7,
    dir: [-0.5, 0, -0.9],
    tear: 0.55,
    pick: k => (/^(2|3|8|9|14|15)$/.test("" + Math.round(k * 18)) ? M.sail2 : M.sail)
  });
  // stays and shrouds, white with frost; the lanterns hung along them
  const stay = (a, b, sag, n, r = 0.07) => (
    tube(S, curve(f(a), f(b), sag, n), r, M.rope, { n: 3, twist: 1.1, m2: M.snow }),
    curve(f(a), f(b), sag, n)
  );
  const bow = stay(top, [17.6, 8.6, 0], 1.7, 22);
  const aft = stay(top, [-14.6, 8.6, 0], 1.3, 18);
  for (const s of [-1, 1]) for (const d of [-3.4, -1.6, 1.4, 3.2]) stay(on(0.93), [d, 4.6, s * 3.5], 0, 8, 0.05);
  for (const s of [-1])
    for (let i = 1; i < 11; i++)
      beam(
        S,
        f(lerp3(on(0.93), [-1.6, 4.6, s * 3.5], 0.25 + i * 0.066)),
        f(lerp3(on(0.93), [1.4, 4.6, s * 3.5], 0.25 + i * 0.066)),
        0.05,
        M.rope,
        { cut: 1 }
      );
  for (const i of [5, 8, 11, 14, 17, 20]) lantern(S, add(bow[i], [0, -0.1, 0]), 0.95, M);
  for (const i of [6, 9, 12, 15]) lantern(S, add(aft[i], [0, -0.1, 0]), 0.9, M);
  for (const [l, n] of [
    [bow, 21],
    [aft, 17]
  ])
    for (let i = 1; i < n; i++) icicles(S, l[i], l[i + 1], 2, 0.75, 0.045, M.ice);
};

// ── a gate the sea has frozen in ──
const gate = (S, f) => {
  for (const s of [-1, 1]) {
    const foot = [s * 3.1, -1.2, 0],
      top = [s * 2.75, 7, 0];
    tube(S, [foot, lerp3(foot, top, 0.33), lerp3(foot, top, 0.66), top].map(f), k => 0.44 - 0.07 * k, M.red, { n: 8 });
    lathe(
      S,
      then(f, at(s * 3.05, 0, 0)),
      [
        [0.62, -0.4],
        [0.6, 0.5],
        [0.5, 0.75]
      ],
      8,
      M.black
    );
    for (let i = 0; i < 7; i++)
      chunk(
        S,
        then(f, at(s * 3 + (S.r() - 0.5) * 1.6, -0.3, (S.r() - 0.5) * 1.5, { ry: S.r() * 360, rz: (S.r() - 0.5) * 50 })),
        [0.9 + S.r(), 0.7 + S.r() * 1.1, 0.9],
        M.ice,
        { top: M.snow }
      );
  }
  // the lower beam goes through the posts; the upper one curves up at its ends
  beam(S, f([-3.9, 5.5, 0]), f([3.9, 5.5, 0]), 0.42, M.red, { h: 0.6, cut: 7 });
  box(S, then(f, at(0, 5.8, 0)), [-0.34, 0, -0.16], [0.34, 1.1, 0.16], M.black);
  const c = k => [k * 5, 7.05 + 0.75 * Math.pow(Math.abs(k), 2.6), 0];
  for (let i = 0; i < 10; i++) {
    const a = c(-1 + i / 5),
      b = c(-1 + (i + 1) / 5);
    beam(S, f(a), f(b), 0.62, M.red, { h: 0.5, cut: 1 });
    beam(S, f(add(a, [0, 0.4, 0])), f(add(b, [0, 0.4, 0])), 0.86, M.black, { h: 0.34, cut: 1 });
    quad(
      S,
      ...[
        [a, -0.5],
        [b, -0.5],
        [b, 0.5],
        [a, 0.5]
      ].map(([p, z]) => f([p[0], p[1] + 0.86 + S.r() * 0.16, z])),
      M.snow
    );
    for (const z of [-0.5, 0.5])
      quad(
        S,
        f([a[0], a[1] + 0.92, z]),
        f([b[0], b[1] + 0.92, z]),
        f([b[0], b[1] + 0.5 - S.r() * 0.2, z * 1.04]),
        f([a[0], a[1] + 0.5 - S.r() * 0.2, z * 1.04]),
        M.snow
      );
  }
  icicles(S, f([-4.6, 7.2, -0.3]), f([4.6, 7.2, -0.3]), 26, 1.35, 0.08, M.ice);
  icicles(S, f([-3.8, 5.25, -0.2]), f([3.8, 5.25, -0.2]), 20, 0.9, 0.07, M.ice);
  // the great twisted rope, its tassels and its folded papers
  const rope = curve(f([-2.7, 5, -0.5]), f([2.7, 5, -0.5]), 0.75, 22);
  tube(S, rope, k => 0.1 + 0.2 * Math.sin(Math.PI * k), M.rope, { n: 6, twist: 0.7 });
  for (const i of [4, 8, 11, 14, 18]) {
    const p = add(rope[i], [0, -0.2, -0.06]);
    if (i % 2 === 0) {
      let q = p;
      for (let j = 0; j < 4; j++) {
        const w = 0.2,
          d = j % 2 ? -0.16 : 0.16,
          a = q,
          b = add(q, [w, 0, 0]),
          e = add(q, [w + d, -0.42, -0.03]),
          g = add(q, [d, -0.42, -0.03]);
        quad(S, a, b, e, g, M.belly);
        q = g;
      }
    } else for (let j = 0; j < 7; j++) tube(S, [p, add(p, [(S.r() - 0.5) * 0.35, -0.95, (S.r() - 0.5) * 0.2])], 0.04, M.rope, { n: 3 });
  }
};
// ── fishermen's huts: boards, thatch, a lit window, smoke ──
const hut = (S, f, w = 5, d = 4) => {
  box(S, f, [-w / 2, 0, -d / 2], [w / 2, 2.3, d / 2], M.wood2, { cut: 6 });
  for (let i = 0; i <= 6; i++)
    beam(S, f([-w / 2 + (i * w) / 6, 0, -d / 2 - 0.05]), f([-w / 2 + (i * w) / 6, 2.3, -d / 2 - 0.05]), 0.13, M.wood, { cut: 1 });
  for (const x of [-w * 0.24, w * 0.2]) {
    box(S, f, [x - 0.5, 0.8, -d / 2 - 0.12], [x + 0.5, 1.7, -d / 2 - 0.06], M.pane);
    for (const k of [-0.5, 0, 0.5]) beam(S, f([x + k, 0.75, -d / 2 - 0.15]), f([x + k, 1.75, -d / 2 - 0.15]), 0.08, M.black, { cut: 1 });
    beam(S, f([x - 0.5, 1.25, -d / 2 - 0.15]), f([x + 0.5, 1.25, -d / 2 - 0.15]), 0.07, M.black, { cut: 1 });
    S.light(f([x, 1.2, -d / 2 - 0.9]), { R: 4.5, k: 0.8, hr: 1.6, halo: 0.6 });
  }
  const n = 9,
    H = 4.7;
  for (const s of [-1, 1])
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < n; i++) {
        const e = 0.55,
          x = k => (-w / 2 - e + ((w + 2 * e) * k) / n) * (1 - 0.06 * j),
          p = (k, v) => f([x(k), lerp(2, H, v / 4) + (S.r() - 0.5) * 0.1 + (j > 0 ? 0.14 : 0), s * lerp(d / 2 + 0.7, 0, v / 4)]);
        quad(S, p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1), S.r() < 0.72 ? M.snow : M.thatch);
      }
  for (const x of [-1, 1]) S.tri(f([(x * w) / 2, 2.2, -d / 2]), f([(x * w) / 2, 2.2, d / 2]), f([(x * w) / 2, H - 0.1, 0]), M.wood);
  for (let i = -2; i <= 2; i++)
    beam(S, f([i * w * 0.2 - 0.3, H - 0.4, -0.5]), f([i * w * 0.2 + 0.3, H + 0.5, 0.35]), 0.14, M.wood, { cut: 1 });
  icicles(S, f([-w / 2 - 0.4, 2, -d / 2 - 0.7]), f([w / 2 + 0.4, 2, -d / 2 - 0.7]), 18, 0.8, 0.07, M.ice);
};
// ── those who live here ──
const bird = (S, f, look = 0) => {
  const b = p => f(p);
  lathe(
    S,
    then(f, at(0, 0, 0)),
    [
      [0.2, 0.05],
      [0.33, 0.28],
      [0.34, 0.6],
      [0.25, 0.95],
      [0.16, 1.12]
    ],
    8,
    M.bird
  );
  // the white of the belly: a second shell, on the side we see
  const P = [
    [0.16, 0.1],
    [0.27, 0.3],
    [0.28, 0.58],
    [0.19, 0.9],
    [0.1, 1.04]
  ];
  for (let i = 0; i < 4; i++) {
    const [r0, y0] = P[i],
      [r1, y1] = P[i + 1];
    quad(S, b([-r0, y0, -r0 - 0.02]), b([0, y0, -r0 - 0.16]), b([0, y1, -r1 - 0.16]), b([-r1, y1, -r1 - 0.02]), M.belly);
    quad(S, b([0, y0, -r0 - 0.16]), b([r0, y0, -r0 - 0.02]), b([r1, y1, -r1 - 0.02]), b([0, y1, -r1 - 0.16]), M.belly);
  }
  const h = then(f, at(0, 1.1, 0, { ry: look }));
  lathe(
    S,
    h,
    [
      [0.15, 0],
      [0.18, 0.1],
      [0.15, 0.25],
      [0.001, 0.33]
    ],
    7,
    M.bird
  );
  const beak = [h([0, 0.1, -0.44]), h([-0.06, 0.13, -0.13]), h([0.06, 0.13, -0.13]), h([0, 0.19, -0.13])];
  S.tri(beak[0], beak[1], beak[3], M.black);
  S.tri(beak[0], beak[3], beak[2], M.gold);
  for (const s of [-1, 1]) {
    quad(S, h([s * 0.15, 0.08, -0.1]), h([s * 0.17, 0.2, -0.02]), h([s * 0.17, 0.14, 0.08]), h([s * 0.16, 0.02, 0.04]), M.gold);
    const a = b([s * 0.27, 0.9, 0]),
      t = b([s * (0.42 + S.r() * 0.12), 0.32, 0.03]);
    S.tri(a, t, b([s * 0.33, 0.6, -0.12]), M.bird);
    S.tri(a, t, b([s * 0.33, 0.6, 0.13]), M.bird);
    S.tri(b([s * 0.05, 0.02, -0.1]), b([s * 0.24, 0.02, -0.1]), b([s * 0.15, 0.03, -0.4]), M.gold);
  }
};

// how the near picture is seen: straight ahead, 2048 by 1152
const nearCam = S => ({ w: 2048, h: 1152, k: S.h / 2 / Math.tan((20 * Math.PI) / 180) });

export default () => {
  const w = 2048,
    h = 1096,
    S = new Scene({
      w,
      h,
      seed: 5,
      cam: { eye: [0, 0.95, 0], at: [0, 0.95, 10], fov: 40, sy: h * 0.245 },
      sun: [-0.62, 0.62, -0.5],
      rimFrom: [0.5, 0.35, 0.8],
      rim: 0.34,
      amb: 0.13,
      sky: 0.24,
      kd: 0.72,
      fog: { c: hex("#3f4f9e"), from: 30, to: 520, max: 0.6, pow: 0.7, low: 7, lowk: 0.4 }
    });
  // ── the sky, its aurora, its moon ──
  S.on("back", () => {
    const sky = ["#080a2c", "#0b1038", "#0f1846", "#142456", "#1a3368", "#22457a", "#2c5a8a", "#3a6f98"],
      r = rnd(3),
      Y = i => (i / sky.length) * h * 0.8;
    // broad facets of night, not a gradient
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
      const n = 9;
      for (let k = 0; k < n; k++) {
        const x0 = (k / n) * w,
          x1 = ((k + 1) / n) * w,
          j = () => (r() - 0.5) * 70;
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
    for (let i = 0; i < 420; i++) {
      const x = r() * w,
        y = Math.pow(r(), 1.3) * h * 0.62,
        s = r() > 0.94 ? 3.4 : 1.1 + r() * 0.9;
      S.flat(
        [
          [x, y - s],
          [x + s * 0.5, y],
          [x, y + s],
          [x - s * 0.5, y]
        ],
        r() > 0.8 ? "#bfe8ff" : "#eef2ff",
        0.5 + r() * 0.5
      );
    }
    // the aurora: curtains made of shards, bright at their hem and thinning upwards
    const curtain = (y0, amp, f1, ph, len, cs, al) => {
      const n = 74;
      let x = -40;
      for (let i = 0; i < n; i++) {
        const dx = ((w + 80) / n) * (0.6 + r() * 0.8),
          y = u => y0 + amp * Math.sin(u * f1 + ph) + amp * 0.45 * Math.sin(u * f1 * 2.3 + ph * 2) + amp * 0.2 * Math.sin(u * f1 * 5.1),
          a = y(x),
          b = y(x + dx),
          l = len * (0.55 + r() * 0.75),
          sl = 26 + r() * 20,
          at_ = (u, v, k) => [u + sl * k, v - l * k];
        const cut = [0, 0.1, 0.3, 0.58, 1];
        for (let k = 0; k < 4; k++) {
          const t = (r() - 0.5) * 0.08;
          S.flat(
            [
              at_(x, a, cut[k]),
              at_(x + dx + 1, b, cut[k] + (k ? t : 0)),
              at_(x + dx + 1, b, cut[k + 1]),
              at_(x, a, cut[k + 1] + (k < 3 ? t : 0))
            ],
            cs[k],
            al[k] * (0.55 + r() * 0.6),
            { add: true }
          );
        }
        x += dx;
        if (x > w + 40) break;
      }
    };
    const G = ["#c8ffe6", "#58f0b4", "#2cbfa6", "#4a62c8"],
      V = ["#ffd0f4", "#c87cf0", "#7a56d8", "#3a3a9e"];
    curtain(330, 70, 0.0043, 0.4, 330, V, [0.34, 0.3, 0.2, 0.1]);
    curtain(480, 92, 0.0036, 2.2, 400, G, [0.62, 0.46, 0.27, 0.13]);
    curtain(585, 48, 0.0052, 4.4, 250, ["#b8fff2", "#48d8d0", "#2f93c4", "#4a5ac8"], [0.42, 0.3, 0.17, 0.08]);
    // the moon, small and hard, high on the left
    const mx = 548,
      my = 316,
      R = 62,
      ngon = (n, q, a0 = 0, x = mx, y = my) =>
        Array.from({ length: n }, (_, i) => [x + Math.cos(a0 + (i / n) * 6.2832) * q, y + Math.sin(a0 + (i / n) * 6.2832) * q]);
    [2.6, 1.9, 1.4].forEach((k, i) => S.flat(ngon(16, R * k, i * 0.2), "#cfe6ff", 0.07, { add: true }));
    const O = ngon(18, R);
    O.forEach((p, i) => {
      const q = O[(i + 1) % 18],
        c = [mx - 12, my - 10],
        d = (p[0] + q[0]) / 2 - mx + ((p[1] + q[1]) / 2 - my);
      S.flat([c, p, q], d < -40 ? "#ffffff" : d < 30 ? "#eef2ff" : d < 70 ? "#d5dcf6" : "#b9c2ea");
    });
    for (const [x, y, q] of [
      [14, -20, 15],
      [-20, 18, 11],
      [24, 22, 9]
    ])
      S.flat(ngon(7, q, 0.4, mx + x, my + y), "#c3cdf0", 0.75);
    // ── what is far: peaks, a glacier that comes down to the sea ──
    const peak = (cx, wd, ht, z, seed) => {
      const n = noise2(seed);
      land(S, {
        x: [cx - wd, cx + wd],
        z: [z - wd * 0.42, z + wd * 0.5],
        nx: 26,
        nz: 13,
        h: (x, zz) => {
          const d = Math.hypot((x - cx) / wd, (zz - z) / (wd * 0.55)),
            rg = 1 - Math.abs(n(x * 0.012 + 3, zz * 0.012, 4) * 2 - 1);
          return ht * Math.pow(Math.max(0, 1 - d), 1.12) * (0.55 + 0.75 * rg) - 2;
        },
        m: (s, y) => (s > 0.26 + 0.3 * (1 - y / ht) ? M.snow : M.rock)
      });
    };
    peak(-350, 190, 170, 760, 11);
    peak(-90, 200, 150, 820, 12);
    peak(190, 260, 235, 800, 13);
    peak(470, 210, 180, 740, 14);
    peak(-560, 220, 150, 700, 15);
    // the wall of the glacier: columns of ice side by side, some fallen
    const r2 = rnd(21);
    for (let x = -330; x < 340;) {
      const wd = 9 + r2() * 15,
        e = Math.abs(x + 20) / 340,
        ht = (44 + 40 * N(x * 0.02, 4)) * (0.65 + 0.6 * e),
        z = 330 + 50 * N(x * 0.013, 9) - e * 60;
      chunk(S, at(x, -1, z, { ry: (r2() - 0.5) * 26, rz: (r2() - 0.5) * 5 }), [wd * 1.25, ht, 34], r2() < 0.28 ? M.iceDeep : M.ice, {
        cuts: 9,
        bite: 0.24,
        r: r2,
        top: M.snow
      });
      if (r2() < 0.7)
        chunk(
          S,
          at(x + r2() * 8, -1.5, z - 26 - r2() * 20, { ry: r2() * 90, rz: (r2() - 0.5) * 40 }),
          [6 + r2() * 9, 5 + r2() * 11, 9],
          M.ice,
          { cuts: 10, r: r2, top: M.snow }
        );
      x += wd * 0.86;
    }
    // icebergs, and the pack ice up to the horizon
    for (let i = 0; i < 26; i++) {
      const z = 110 + r2() * 170,
        x = (r2() - 0.5) * z * 1.5,
        q = 5 + r2() * 13;
      chunk(S, at(x, -1, z, { ry: r2() * 360, rz: (r2() - 0.5) * 16 }), [q, q * (0.35 + r2() * 0.7), q * 0.8], M.ice, {
        cuts: 13,
        bite: 0.42,
        r: r2,
        top: M.snow
      });
    }
    land(S, {
      x: [-420, 420],
      z: [60, 420],
      nx: 70,
      nz: 34,
      bend: 1.7,
      h: (x, z) => -0.05 + 1.3 * Math.pow(N(x * 0.05, z * 0.05), 3),
      m: s => (s > 0.97 ? M.snow : M.ice)
    });
  });
  // ── the middle: the boat and what surrounds it ──
  S.on("main", () => {
    const plates = noise2(31);
    // the ice: plates of it, a dark crack between two, snow blown over them
    land(S, {
      x: [-60, 60],
      z: [4.4, 74],
      nx: 84,
      nz: 58,
      bend: 1.8,
      jog: 0.85,
      h: (x, z) => 0.24 * Math.pow(plates(x * 0.16, z * 0.16), 2.2) - 0.08 + (z > 58 ? (z - 58) * 0.02 : 0),
      m: (s, y, x, z) => {
        const k = plates(x * 0.33 + 40, z * 0.22, 2);
        return k > 0.6 ? M.snow : k > 0.47 ? M.ice : M.iceDeep;
      }
    });
    const ship = at(-6.2, -0.7, 43, { ry: 22, rx: 0, rz: 3.4 });
    hull(S, ship);
    rig(S, ship);
    // the ice it broke, heaped along its side
    const r = rnd(8);
    for (let i = 0; i < 96; i++) {
      const u = r(),
        s = r() < 0.86 ? -1 : 1,
        p = ship([lerp(-16.5, 16, u), 0, s * (3.1 + r() * 2.6 + 1.1 * Math.sin(u * 3.1))]),
        q = 0.6 + r() * 1.6;
      chunk(
        S,
        at(p[0], -0.35, p[2], { ry: r() * 360, rz: (r() - 0.5) * 60, rx: (r() - 0.5) * 40 }),
        [q * 1.2, q * (0.6 + r() * 0.8), q * 0.9],
        r() < 0.25 ? M.iceDeep : M.ice,
        { cuts: 8, r, top: M.snow }
      );
    }
    gate(S, at(11.6, 0, 29, { ry: -20, rz: -4.5 }));
    // the shore on the right: a bank of snow, the huts, their racks, the firs behind
    land(S, {
      x: [22, 78],
      z: [44, 104],
      nx: 26,
      nz: 22,
      h: (x, z) => clamp((x - 24) / 14) * (1.6 + 5.5 * N(x * 0.07, z * 0.07)) - 0.2,
      m: s => (s > 0.75 ? M.snow : M.rock)
    });
    const ground = (x, z) => clamp((x - 24) / 14) * (1.6 + 5.5 * N(x * 0.07, z * 0.07)) - 0.3;
    for (const [x, z, ry, k] of [
      [32.5, 57, -24, 1.05],
      [40, 64, -12, 1.15],
      [31.5, 71, -34, 0.95],
      [48, 74, -18, 1.2]
    ])
      hut(S, at(x, ground(x, z), z, { ry, s: k }));
    for (let i = 0; i < 40; i++) {
      const x = 27 + r() * 48,
        z = 66 + r() * 38;
      fir(S, at(x, ground(x, z) - 0.2, z, { ry: r() * 360, rz: (r() - 0.5) * 5 }), 6 + r() * 7.5, M);
    }
    for (let i = 0; i < 4; i++) {
      // fish hung to dry
      const x = 24.5 + i * 2.1,
        z = 50.5 - i * 0.7,
        y = ground(x, z) + 0.2;
      beam(S, [x, y, z], [x, y + 3, z], 0.16, M.wood);
      if (i < 3) {
        const b = [x + 2.1, ground(x + 2.1, z - 0.7) + 0.2, z - 0.7];
        for (const k of [1.7, 2.8]) {
          beam(S, [x, y + k, z], [b[0], b[1] + k, b[2]], 0.09, M.rope);
          for (let j = 1; j < 7; j++) {
            const p = lerp3([x, y + k, z], [b[0], b[1] + k, b[2]], j / 7);
            chunk(S, at(p[0], p[1] - 0.72, p[2], { ry: 40 }), [0.16, 0.7, 0.09], j % 2 ? M.stone : M.belly, { cuts: 4, r });
          }
        }
      }
    }
    // a rock on the left, its firs, a lantern of stone and its little stair
    land(S, {
      x: [-66, -20],
      z: [40, 92],
      nx: 24,
      nz: 22,
      h: (x, z) => clamp((-21 - x) / 11) * (3 + 10 * N(x * 0.06 + 5, z * 0.06)) * clamp((z - 40) / 9) - 0.2,
      m: s => (s > 0.68 ? M.snow : M.rock)
    });
    const hill = (x, z) => clamp((-21 - x) / 11) * (3 + 10 * N(x * 0.06 + 5, z * 0.06)) * clamp((z - 40) / 9) - 0.4;
    for (let i = 0; i < 46; i++) {
      const x = -25 - r() * 38,
        z = 50 + r() * 40;
      fir(S, at(x, hill(x, z), z, { ry: r() * 360, rz: (r() - 0.5) * 5 }), 6 + r() * 8, M);
    }
    for (const [x, z, s, ry] of [
      [-10.6, 15.5, 1.25, 12],
      [-15.5, 27, 1.15, -8],
      [7.6, 15.8, 1.05, 24]
    ]) {
      toro(S, at(x, -0.15, z, { s, ry, rz: (r() - 0.5) * 7 }), M);
      const g = at(x, -0.15, z, { s, ry });
      for (let i = 0; i < 6; i++)
        S.tri(
          g([0, 3.1, 0]),
          g([Math.cos(i * 1.047) * 0.8, 2.66, Math.sin(i * 1.047) * 0.8]),
          g([Math.cos((i + 1) * 1.047) * 0.8, 2.66, Math.sin((i + 1) * 1.047) * 0.8]),
          M.snow
        );
      for (let i = 0; i < 5; i++)
        chunk(
          S,
          at(x + (r() - 0.5) * 2.4, -0.2, z + (r() - 0.5) * 2, { ry: r() * 360, rz: (r() - 0.5) * 40 }),
          [0.8 + r() * 0.8, 0.4 + r() * 0.7, 0.8],
          M.ice,
          { cuts: 8, r, top: M.snow }
        );
    }
    // ridges where two plates met
    for (let i = 0; i < 74; i++) {
      const k = r(),
        side = i % 2 ? 1 : -1,
        z = 10 + k * 24,
        x = side * (5.6 + k * 9 + (r() - 0.5) * 3 + z * 0.14),
        q = 0.3 + r() * r() * 1.3;
      chunk(
        S,
        at(x, -0.25, z, { ry: r() * 360, rz: (r() - 0.5) * 70, rx: (r() - 0.5) * 40 }),
        [q * 1.3, q * (0.5 + r()), q],
        r() < 0.3 ? M.iceDeep : M.ice,
        { cuts: 8, r, top: M.snow }
      );
    }
    // the colony: they came to see
    for (let i = 0; i < 30; i++) {
      const g = i < 18,
        x = g ? 5.4 + r() * 8 : -13 + r() * 5,
        z = g ? 20.5 + r() * 9 : 21 + r() * 8;
      bird(S, at(x, 0.02, z, { ry: (r() - 0.5) * 110, s: 0.92 + r() * 0.35, rz: (r() - 0.5) * 6 }), (r() - 0.5) * 90);
    }
    // the sledge and its load
    const sl = at(-6.4, 0.05, 18.5, { ry: 32 });
    for (const s of [-0.5, 0.5]) {
      tube(
        S,
        [
          [-1.5, 0.08, s],
          [0.9, 0.06, s],
          [1.5, 0.2, s],
          [1.85, 0.62, s]
        ].map(sl),
        0.07,
        M.wood,
        { n: 4 }
      );
      for (const q of [-1.1, -0.2, 0.7]) beam(S, sl([q, 0.08, s]), sl([q, 0.46, s]), 0.08, M.wood2, { cut: 1 });
    }
    for (let i = 0; i < 5; i++)
      box(S, sl, [-1.4, 0.46, -0.6 + i * 0.25], [1.1, 0.53, -0.38 + i * 0.25], i % 2 ? M.wood : M.wood2, { cut: 2 });
    chunk(S, then(sl, at(-0.7, 0.52, 0)), [1.1, 0.75, 0.95], M.rope, { cuts: 9, r });
    box(S, then(sl, at(0.55, 0.53, 0, { ry: 8 })), [-0.42, 0, -0.42], [0.42, 0.66, 0.42], M.wood, { cut: 2 });
    snow(S, then(sl, at(0.55, 1.19, 0, { ry: 8 })), [-0.46, -0.46], [0.46, 0.46], 0, 0.16, M.snow, { n: 3 });
  });
  // ── near us: the mouth of the cave, its teeth of ice, a lantern on a hook. Its own picture: 16 by 9, hung from the top of the window ──
  S.on("near", () => {
    const r = rnd(17),
      Z = 3.6,
      F = nearCam(S),
      X = px => ((px - F.w / 2) / F.k) * Z,
      Yp = py => 0.95 - ((py - F.h / 2) / F.k) * Z,
      // the edge of the opening, in points of that picture
      edge = [
        [-40, 1190],
        [-30, 900],
        [10, 640],
        [38, 430],
        [96, 286],
        [210, 190],
        [420, 138],
        [700, 112],
        [1000, 100],
        [1300, 112],
        [1560, 138],
        [1760, 186],
        [1890, 270],
        [1962, 400],
        [1992, 580],
        [2004, 800],
        [1996, 1000],
        [2070, 1190]
      ],
      P = edge.map(([a, b]) => [X(a), Yp(b)]);
    for (let i = 0; i + 1 < P.length; i++) {
      const [a, b] = [P[i], P[i + 1]],
        len = Math.hypot(b[0] - a[0], b[1] - a[1]),
        n = Math.max(2, Math.round(len / 0.17));
      for (let j = 0; j < n; j++) {
        const k = (j + r()) / n,
          p = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)],
          out = unit([p[0] * 0.75, p[1] - 0.95 + (Math.abs(p[0]) < 1.6 ? 1.2 : 0), 0]);
        // small at the edge, larger and darker behind
        for (const [d, q, z] of [
          [0.05, 0.17, -0.1],
          [0.16, 0.28, 0],
          [0.34, 0.42, 0.12],
          [0.6, 0.6, 0.3],
          [1, 0.9, 0.5],
          [1.5, 1.2, 0.8]
        ])
          chunk(
            S,
            at(p[0] + out[0] * d, p[1] + out[1] * d - q * 0.4, Z + z + (r() - 0.5) * 0.12, { ry: r() * 360, rz: r() * 360, rx: r() * 360 }),
            [q * (0.8 + r() * 0.7), q, q],
            d < 0.1 && r() < 0.35 ? M.iceDeep : M.cave,
            { cuts: 12, bite: 0.34, foot: false, r }
          );
      }
      if (i > 3 && i < 12) {
        icicles(S, [a[0], a[1] + 0.05, Z - 0.14], [b[0], b[1] + 0.05, Z - 0.1], 13, i % 2 ? 0.3 : 0.42, 0.018, M.ice);
        icicles(S, [a[0], a[1] + 0.12, Z + 0.12], [b[0], b[1] + 0.12, Z + 0.1], 7, 0.34, 0.03, M.cave);
      }
    }
    // the hook in the ice, the lantern
    const g = [X(1806), Yp(232), Z - 0.3];
    tube(S, [add(g, [0.2, 0.12, 0.2]), add(g, [0.04, 0.07, 0]), g, add(g, [-0.02, -0.04, 0])], 0.01, M.black, { n: 4 });
    tube(S, [add(g, [-0.02, -0.03, 0]), add(g, [-0.02, -0.14, 0])], 0.004, M.rope, { n: 3 });
    lantern(S, add(g, [-0.02, -0.135, 0]), 0.2, M, { R: 1.7, k: 1.2, hr: 0.36, halo: 1 });
  });
  S.views = { near: { w: 2048, h: 1152, sy: 0 } };
  return S;
};

// ── the ground of the fight: a strip of the same ice, 1536 points long, that repeats ──
export const ground = () => {
  const { S, P, w, thrice } = strip({ sun: [-0.62, 0.62, -0.5], rimFrom: [0.5, 0.35, 0.8], rim: 0.24, amb: 0.06, sky: 0.16, kd: 0.6 }),
    n = noise2(3),
    wrap = (x, z, q) => {
      const u = (((x % P) + P) % P) / P;
      return lerp(n(u * P * q + 9, z * q), n((u - 1) * P * q + 9, z * q), clamp((u - 0.7) / 0.3));
    };
  S.on("ground", () => {
    // the sheet of ice: a grid that closes on itself, plates of three depths
    const nx = 44,
      nz = 13,
      r = rnd(12),
      G = Array.from({ length: nz + 1 }, () => Array.from({ length: nx }, () => [(r() - 0.5) * 0.09, (r() - 0.5) * 0.11, r()]));
    const at_ = (i, j) => {
        const g = G[j][((i % nx) + nx) % nx];
        return [((i + (j % 2) * 0.5) / nx) * P + g[0], g[2] * 0.012, 0.25 - (j / nz) * 3 + (j && j < nz ? g[1] : 0)];
      },
      pick = (A, B, C_) => {
        const x = (A[0] + B[0] + C_[0]) / 3,
          z = (A[2] + B[2] + C_[2]) / 3,
          v = wrap(x, z * 1.5, 1.5) - clamp(-z / 3) * 0.16;
        return v > 0.6 ? M.snow : v > 0.47 ? M.ice : M.iceDeep;
      };
    S.r = rnd(5);
    for (let j = 0; j < nz; j++)
      for (let i = -3; i < nx + 3; i++) {
        const [p, q, t, u] = [at_(i, j), at_(i + 1, j), at_(i + 1, j + 1), at_(i, j + 1)];
        for (const T of j % 2
          ? [
              [p, q, t],
              [p, t, u]
            ]
          : [
              [p, q, u],
              [q, t, u]
            ]) {
          S.tri(...T, pick(...T));
          // its tint is its own, the same at both ends of the tile
          const f = S.tris[S.tris.length - 1];
          f.j = ((Math.sin(((((i % nx) + nx) % nx) * 7.3 + j * 13.7 + (T[1] === t ? 3 : 0)) * 1.7) * 43758.5) % 1) * 0.5;
        }
      }
    thrice((d, q) => {
      // behind: the ridge where the plates met, snow blown against it. It hides where the land begins
      for (let i = 0; i < 74; i++) {
        const x = (i / 74) * P + (q() - 0.5) * 0.12,
          s = 0.07 + Math.pow(q(), 2.4) * 0.26;
        chunk(
          S,
          at(x + d, -0.03, 0.12 + q() * 0.3, { ry: q() * 360, rz: (q() - 0.5) * 60, rx: (q() - 0.5) * 40 }),
          [s * 1.5, s * (0.6 + q() * 0.8), s],
          q() < 0.3 ? M.iceDeep : M.ice,
          { cuts: 8, r: q, top: M.snow }
        );
      }
      for (let i = 0; i < 9; i++) {
        const x = (i / 9) * P + q() * 0.4,
          l = 0.5 + q() * 0.7,
          e = 0.05 + q() * 0.07,
          p = Array.from({ length: 6 }, (_, j) => [x + d - l / 2 + (l * j) / 5, 0, -0.06 - q() * 0.1]);
        for (let j = 0; j < 5; j++) {
          const top = v => [p[v][0], e * Math.sin((Math.PI * v) / 5), 0.12];
          quad(S, p[j], p[j + 1], top(j + 1), top(j), M.snow);
        }
      }
      // cracks: a dark line, its lit lip
      for (let i = 0; i < 7; i++) {
        const x = q() * P + d,
          dir = (q() - 0.5) * 1.6;
        const go = (X, Z, D, len, wd) => {
          for (let j = 0; j < len; j++) {
            const nx_ = X + D * 0.16 + (q() - 0.5) * 0.16,
              nz_ = Z - 0.12 - q() * 0.16,
              e = wd * (1 - j / len) + 0.002;
            quad(S, [X - e, 0.016, Z], [X + e, 0.016, Z], [nx_ + e * 0.8, 0.016, nz_], [nx_ - e * 0.8, 0.016, nz_], M.iceDeep);
            quad(S, [X + e, 0.017, Z], [X + e * 1.9, 0.017, Z], [nx_ + e * 1.5, 0.017, nz_], [nx_ + e * 0.8, 0.017, nz_], M.belly);
            if (q() < 0.2 && len > 5) go(nx_, nz_, D + (q() < 0.5 ? -1.6 : 1.6), 4, wd * 0.6);
            X = nx_;
            Z = nz_;
          }
        };
        go(x, 0, dir, 9 + ((q() * 7) | 0), 0.005 + q() * 0.006);
      }
      // blocks left here and there, low
      for (let i = 0; i < 7; i++) {
        const s = 0.06 + q() * 0.13;
        chunk(S, at(q() * P + d, -0.02, -1.5 - q() * 1.3, { ry: q() * 360, rz: (q() - 0.5) * 40 }), [s * 1.6, s, s * 1.2], M.ice, {
          cuts: 8,
          r: q,
          top: M.snow
        });
      }
    });
    // carp the frost caught under the ice, their colours still warm
    const fish = (x, y, s, dir, c, r2) => {
      for (const d of [-w, 0, w]) {
        const p = (u, v) => [x + d + u * s * dir, y + v * s * 0.34],
          bend = r2;
        S.flat(
          [
            p(-1, bend * 0.5),
            p(-0.55, -0.26),
            p(0.1, -0.36),
            p(0.68, -0.22),
            p(1, bend * 0.2),
            p(0.68, 0.24),
            p(0.1, 0.36),
            p(-0.55, 0.22)
          ],
          c[0],
          0.66,
          { over: true }
        );
        S.flat([p(-0.92, bend * 0.4), p(-1.5, -0.42 + bend), p(-1.3, bend * 0.7), p(-1.48, 0.46 + bend)], c[0], 0.5, { over: true });
        S.flat([p(0.1, -0.36), p(0.45, -0.29), p(0.36, 0.02), p(-0.06, 0.06)], c[1], 0.75, { over: true });
        S.flat([p(-0.5, -0.24), p(-0.2, -0.32), p(-0.26, 0.1), p(-0.52, 0.06)], c[1], 0.7, { over: true });
        S.flat([p(0.3, 0.3), p(0.05, 0.75), p(-0.05, 0.34)], c[0], 0.5, { over: true });
        S.flat([p(-0.7, -0.2), p(0.5, -0.32), p(0.42, -0.2), p(-0.6, -0.1)], "#ffffff", 0.22, { over: true });
      }
    };
    fish(420, 330, 92, 1, ["#ff9a4a", "#fff0dc"], 0.12);
    fish(735, 384, 78, -1, ["#fff0dc", "#e8483c"], -0.16);
    fish(1330, 318, 84, -1, ["#ffc25e", "#fff3e0"], 0.1);
    fish(1720, 392, 96, 1, ["#f6ead8", "#ff7a3c"], -0.1);
    fish(2110, 340, 70, 1, ["#ff7a4a", "#ffe2b0"], 0.18);
  });
  return S;
};
