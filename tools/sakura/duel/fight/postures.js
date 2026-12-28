// ── What every fighter does, from his own stance: steps, jumps, guards, blows taken, falls ──
// A fighter's file (ronin.js, tetsu.js, kage.js, goriki.js) gives his stance and writes over any of these
// with `po`. Poses: see pose.js. Times in images (60 a second).
// ── a blow ──
// keys: the wind-up, the strike (at st: it can touch from there, for ac images), the follow-through. The way
// back to the stance is added: one foot after the other, each lifted, never slid.
// o: st ac rc (images), dmg, hs bs (images the other one stays stunned, hit or guarding), hit: what strikes (see strikeAt), and the rules of engine.js
const last_ = (K, p, d) => {
  let v = d;
  for (const k of K) if (p in k[1]) v = k[1][p];
  return v;
};
const home = (F, base, K, t0, len) => {
  const X = last_(K, "x", 0),
    out = [],
    go = (k, a, z) => {
      const at = last_(K, k + "x", base[k + "x"]),
        to = base[k + "x"] + X,
        ta = t0 + (len - t0) * a,
        tz = t0 + (len - t0) * z,
        y = last_(K, k + "y", 0);
      if (Math.abs(at - to) > 14 || y > 1) {
        out.push(
          [ta, { [k + "x"]: at, [k + "y"]: y }],
          [tz, { [k + "x"]: to, [k + "y"]: 0 }, "s"],
          [(ta + tz) / 2, { [k + "y"]: Math.max(y, Math.min(70, 14 + Math.abs(at - to) * 0.12)) }]
        );
      }
    };
  const dl = Math.abs(last_(K, "Lx", base.Lx) - base.Lx - X),
    dr = Math.abs(last_(K, "Rx", base.Rx) - base.Rx - X),
    kl = last_(K, "Lk", 0) > 0.5 || last_(K, "Ly", 0) > 1,
    first = kl || (dl > dr && !(last_(K, "Rk", 0) > 0.5)) ? ["L", "R"] : ["R", "L"];
  go(first[0], 0.04, 0.58);
  go(first[1], 0.42, 0.96);
  const { Lx, Rx, Ly, Ry, x, ...rest } = base;
  out.push([len, { ...rest, x: X }, "s"]);
  return out;
};
const blow = (F, o, base = F.S) => {
  const { st, ac, rc } = o,
    len = st + ac + rc,
    K = o.keys,
    t0 = K[K.length - 1][0],
    all = (o.air ? [...K, [len, { ...F.AIR, x: 0 }, "s"]] : [...K, ...home(F, base, K, t0, len)]).sort((a, b) => a[0] - b[0]);
  return {
    hit: F.weapon ? "W" : "S",
    ...o,
    len,
    anim: compile(o.air ? { ...base, ...F.AIR } : base, all, len, { ov: o.ov === undefined ? 1 : o.ov })
  };
};
// the three strengths of a special move, and what every dive does: a breath in the air, then down
const three = (k, f) => ({ [k + "0"]: f(0), [k + "1"]: f(1), [k + "2"]: f(2) });
const DIVE = [
  [
    1,
    p => {
      p.vy = Math.min(p.vy * 0.1, -250);
      p.vx *= 0.2;
    }
  ],
  [
    9,
    p => {
      p.vy = 2700;
      p.vx = p.f * 1750;
    }
  ]
];
// waits for a blow to turn it back
const waits = (F, name, pose, o) => ({
  name,
  rank: 4,
  st: 3,
  ac: 0,
  rc: 41,
  len: 44,
  noHit: 1,
  counter: [2, 26],
  ...o,
  anim: compile(
    F.S,
    [
      [4, pose, "x"],
      [27, pose],
      [44, F.S, "s"]
    ],
    44
  )
});
// ── the postures ──
const postures = F => {
  const S = F.S,
    C = F.C,
    c = (k, l, b = S, o) => compile(b, k, l, o),
    A = F.AIR,
    TUCK = F.TUCK,
    back = { ...S, x: 0 };
  // lying on his back, head away from the other: thrown there, then up again
  const LIE = {
    rot: -88,
    y: F.lie || -560,
    p: -4,
    l: -3,
    n: -8,
    Lk: 1,
    Lh: -78,
    Ln: 22,
    Lr: 60,
    Rk: 1,
    Rh: -96,
    Rn: 8,
    Rr: 66,
    Su: -150,
    Sf: 18,
    Nu: -40,
    Nf: 20,
    Nk: 0,
    Na: 0,
    w: F.lieW === undefined ? -140 : F.lieW,
    f: "closed",
    S: F.weapon ? "" : "open",
    N: "open",
    cr: 300,
    cs: 0,
    ca: -170
  };
  const HURT = { f: "hurt", Nk: 0, Na: 0, cs: 0 };
  return {
    stand: cycle(
      S,
      [
        [0, { y: S.y, l: S.l, n: S.n }],
        [0.5, { y: S.y - 9, l: S.l + 1.6, n: S.n - 1 }]
      ],
      150
    ),
    crouch: cycle(
      C,
      [
        [0, { y: C.y, l: C.l }],
        [0.5, { y: C.y - 7, l: C.l + 1.2 }]
      ],
      150
    ),
    pre: c([[3.6, { y: Math.min(S.y, -60) - 150, l: S.l + 20, p: S.p + 12, n: -6, Lr: -10, Rr: -26, sq: -0.03, Nk: S.Nk }]], 4),
    // jumps: the push, the knees drawn up at the top, the feet reaching for the ground
    up: c(
      [
        [0, { Lk: 1, Rk: 1, Lh: -84, Ln: 12, Rh: -100, Rn: 10, Lr: -52, Rr: -62, y: 30, sq: 0.05, l: 2 }],
        [5, { Lh: -70, Ln: 26, Rh: -108, Rn: 20, Lr: -50, Rr: -66, sq: 0.05, l: 0 }],
        [17, { ...A, ...TUCK, sq: -0.02 }],
        [30, { ...A, Lh: -34, Ln: 78, Rh: -72, Rn: 70 }],
        [46, { ...A, ...F.DROP }]
      ],
      60,
      { ...S, y: 0 }
    ),
    drop: c(
      [
        [0, A],
        [10, { ...A, ...F.DROP }]
      ],
      40,
      { ...S, y: 0 }
    ),
    flipF: c(
      [
        [0, { Lk: 1, Rk: 1, Lh: -80, Ln: 10, Rh: -104, Rn: 12, Lr: -52, Rr: -62, y: 30, sq: 0.05, l: 12 }],
        [7, { Lh: -50, Ln: 50, Rh: -80, Rn: 46, rot: 18 }],
        [13, { ...A, ...TUCK, ...F.BALL, rot: 62 }, "l"],
        [34, { ...A, ...F.BALL, rot: 300 }, "l"],
        [44, { ...A, ...F.DROP, rot: 356 }],
        [50, { rot: 360 }]
      ],
      60,
      { ...S, y: 0 }
    ),
    flipB: c(
      [
        [0, { Lk: 1, Rk: 1, Lh: -62, Ln: 14, Rh: -96, Rn: 10, Lr: -40, Rr: -62, y: 30, sq: 0.06, l: -14 }],
        [7, { Lh: -20, Ln: 40, Rh: -50, Rn: 50, rot: -20, n: -24 }],
        [13, { ...A, ...TUCK, ...F.BALL, l: 6, rot: -66 }, "l"],
        [34, { ...A, ...F.BALL, l: 6, rot: -300 }, "l"],
        [44, { ...A, ...F.DROP, rot: -354 }],
        [50, { rot: -360 }]
      ],
      60,
      { ...S, y: 0 }
    ),
    run: c([], 1),
    skid: c(
      [
        [3, { y: S.y - 120, l: -20, p: -12, n: 4, Lx: S.Lx + 120, Lr: 18, Rx: S.Rx + 10, Rr: -20 }],
        [10, { y: S.y - 110, l: -14, Lx: S.Lx + 110 }],
        [12, { Ly: 0 }],
        [15, { Ly: 26 }],
        [18, back, "s"]
      ],
      18
    ),
    land: c(
      [
        [0, { y: S.y - 40, Lr: -20, Rr: -24 }],
        [2.4, { y: S.y - 170, l: S.l + 18, p: S.p + 8, n: S.n - 6, Lr: 0, Rr: 0, Nk: S.Nk }],
        [12, back, "s"]
      ],
      12
    ),
    heavy: c(
      [
        [0, { y: S.y - 60 }],
        [2.4, { y: S.y - 250, l: S.l + 30, p: S.p + 14, n: -4, Lx: S.Lx + 50, Rx: S.Rx - 60, Su: S.Su - 24, Nu: S.Nu - 10 }],
        [8, { y: S.y - 230 }],
        [21, back, "s"]
      ],
      21
    ),
    // one long push of the back leg, low, then the feet close up
    dash: c(
      [
        [2, { y: S.y - 110, l: 20, p: 10, Rr: -30 }],
        [6, { y: S.y - 120, l: 34, p: 20, n: 8, Lx: S.Lx + 260, Ly: 46, Lr: 12, Rx: S.Rx - 190, Rr: -52, Su: S.Su - 26, Nu: S.Nu - 40 }],
        [11, { y: S.y - 130, l: 28, Lx: S.Lx + 190, Ly: 0, Lr: 0, Rx: S.Rx - 120, Ry: 30, Rr: -40 }],
        [15, { Ry: 46 }],
        [19, back, "s"]
      ],
      19
    ),
    // a hop back, both feet off the ground, eyes on him
    bdash: c(
      [
        [2, { y: S.y - 110, l: 12, p: 6 }],
        [7, { y: S.y + 60, l: -14, p: -8, n: 8, Lx: S.Lx + 130, Ly: 120, Lr: -26, Rx: S.Rx - 90, Ry: 90, Rr: -20 }],
        [12, { y: S.y - 60, Lx: S.Lx + 80, Ly: 26, Lr: -10, Rx: S.Rx - 60, Ry: 0, Rr: -6 }],
        [15, { y: S.y - 160, l: 16, Ly: 0, Lr: 0, Rr: 0 }],
        [23, back, "s"]
      ],
      23
    ),
    // the perfect dodge: the whole body bent back under the blow, then up again, ready
    evade: c(
      [
        [1.6, { y: S.y - 90, l: -24, p: -14, x: -50 }],
        [
          6,
          {
            x: -190,
            y: S.y - 210,
            l: -62,
            p: -40,
            n: 30,
            tw: -0.5,
            Nk: 0,
            Na: 0,
            Su: -150,
            Sf: 26,
            Nu: -128,
            Nf: 30,
            w: F.weapon ? -172 : S.w,
            Lx: S.Lx - 40,
            Rx: S.Rx - 230,
            Lr: 20,
            Rr: -12
          },
          "x"
        ],
        [14, { l: -58, y: S.y - 200, Lx: S.Lx - 40, Rx: S.Rx - 230 }],
        [24, { ...S, x: -190, Lx: S.Lx - 190, Rx: S.Rx - 190 }, "s"]
      ],
      24
    ),
    guard: c([[3, F.GUARD, "x"]], 1),
    cguard: c([[3, F.CGUARD, "x"]], 1, C),
    block: c(
      [
        [0, F.GUARD],
        [
          2.4,
          {
            ...F.GUARD,
            y: (F.GUARD.y === undefined ? S.y : F.GUARD.y) - 26,
            l: (F.GUARD.l || 0) - 13,
            p: -6,
            n: (F.GUARD.n || 0) + 8,
            ...F.JOLT
          },
          "x"
        ],
        [16, F.GUARD]
      ],
      16
    ),
    cblock: c(
      [
        [0, F.CGUARD],
        [2.4, { ...F.CGUARD, l: (F.CGUARD.l || 0) - 12, ...F.JOLT }, "x"],
        [16, F.CGUARD]
      ],
      16,
      C
    ),
    // the parry: he waits turned away, then beats the blow aside: high, low, or over the head
    parry: c(
      [
        [2.4, F.PARRY, "x"],
        [30, F.PARRY]
      ],
      30
    ),
    ...Object.fromEntries(
      F.BEAT.map((B, i) => [
        "beat" + i,
        c(
          [
            [0, { ...F.PARRY, f: "shout" }],
            [1.5, { ...F.PARRY, ...B[0] }],
            [4, B[1], "x"],
            [13, { ...B[1], ...B[2] }],
            [27, back, "s"]
          ],
          27
        )
      ])
    ),
    recoil: c(
      [
        [
          4,
          {
            ...HURT,
            y: S.y - 20,
            l: -34,
            p: -16,
            n: -30,
            tw: -0.5,
            Su: 128,
            Sf: 24,
            Nu: 150,
            Nf: 30,
            w: 150,
            Lx: S.Lx,
            Lr: 22,
            Rx: S.Rx - 130,
            Rr: -14
          },
          "x"
        ],
        [28, { l: -26, n: -20 }],
        [36, { Rx: S.Rx - 130, Lr: 0, f: "hurt" }],
        [40, { Ry: 24 }],
        [45, back, "s"]
      ],
      45
    ),
    // the head goes first, the arms are left behind, then he gathers himself
    hitH: c(
      [
        [
          2.4,
          {
            ...HURT,
            y: S.y - 22,
            l: -26,
            p: -12,
            n: -46,
            tw: -0.45,
            Su: -34,
            Sf: 36,
            Nu: -46,
            Nf: 46,
            Rx: S.Rx - 80,
            Lr: 10,
            w: F.weapon ? -30 : S.w
          },
          "x"
        ],
        [6, { l: -20, n: -34 }],
        [11, { l: -16, n: -22, f: "hurt" }],
        [18, { Rx: S.Rx - 80, Lr: 0 }],
        [22, { Ry: 20, f: "calm" }],
        [27, back, "s"]
      ],
      27
    ),
    hitL: c(
      [
        [
          2.4,
          {
            ...HURT,
            y: S.y - 90,
            l: 44,
            p: -14,
            n: 34,
            tw: 0.2,
            Su: -120,
            Sf: 70,
            Nu: -104,
            Nf: 84,
            Rx: S.Rx - 60,
            Rr: -12,
            w: F.weapon ? -64 : S.w
          },
          "x"
        ],
        [11, { l: 34, n: 22, f: "hurt" }],
        [19, { Rx: S.Rx - 60 }],
        [22, { Ry: 18, f: "calm" }],
        [27, back, "s"]
      ],
      27
    ),
    hitC: c(
      [
        [2.4, { ...HURT, l: C.l - 34, n: -40, Su: -40, Sf: 50, Nu: -50, Nf: 50, w: F.weapon ? -20 : C.w }, "x"],
        [10, { l: C.l - 24, f: "hurt" }],
        [25, C, "s"]
      ],
      25,
      C
    ),
    crumple: c(
      [
        [4, { ...HURT, y: S.y - 60, l: 32, n: 30, Su: -112, Sf: 80, Nu: -100, Nf: 96, w: -70 }, "x"],
        [22, { y: S.y - 120, l: 20 }],
        [40, { y: -430 * F.leg, l: 26, p: 8, n: 36, Rk: 0.9, Rh: -104, Rn: 92, Rr: -70, Lx: S.Lx + 60 }, "x"],
        [46, { l: 36, n: 44, f: "closed" }]
      ],
      60
    ),
    stun: c(
      [
        [4, { ...HURT, y: S.y - 60, l: -22, n: -34, Su: -60, Sf: 30, Nu: -112, Nf: 30, w: -52, Rx: S.Rx - 70 }, "x"],
        [24, { l: 14, n: 26, p: 4, Su: -84, Nu: -92 }],
        [44, { l: -10, n: -16 }],
        [64, { l: 12, n: 20 }],
        [84, { l: -4, n: -6 }]
      ],
      100
    ),
    // thrown in the air, on the ground, up again
    fly: c(
      [
        [0, { y: 0 }],
        [
          4,
          {
            ...HURT,
            rot: -34,
            l: -20,
            n: -40,
            Lk: 1,
            Rk: 1,
            Lh: -24,
            Ln: 28,
            Rh: -62,
            Rn: 44,
            Lr: 10,
            Rr: -34,
            Su: 18,
            Sf: 22,
            Nu: 60,
            Nf: 24,
            w: 40
          },
          "x"
        ],
        [18, { rot: -62, Lh: -14, Rh: -48, Su: 44, Nu: 88 }],
        [40, { rot: -96, l: -6, n: -14, Lh: -50, Ln: 34, Rh: -84, Rn: 24, Su: 70, Nu: 104 }]
      ],
      60,
      { ...S, y: 0, Lk: 1, Rk: 1 }
    ),
    fall: c(
      [
        [0, { ...LIE, y: LIE.y + 60, Lh: -40, Rh: -70, Su: 40, Nu: 70, n: -20, f: "hurt" }],
        [3, { ...LIE, l: 8, Lh: -52, Rh: -66, Su: -30, Nu: 10 }, "x"],
        [9, { ...LIE, y: LIE.y + 66, Lh: -58, Rh: -80, Su: -110 }],
        [15, LIE, "x"]
      ],
      17,
      { ...S, ...LIE }
    ),
    lie: cycle(
      { ...S, ...LIE },
      [
        [0, { l: LIE.l }],
        [0.5, { l: LIE.l + 2 }]
      ],
      110
    ),
    rise: c(
      [
        [0, LIE],
        [6, { rot: -52, y: LIE.y + 40, l: 30, n: 20, Lh: -30, Ln: 80, Rh: -70, Rn: 70, Su: -120, Nu: -150, f: "hurt" }],
        [12, { rot: -8, y: -430 * F.leg, l: 34, Lk: 0, Rk: 0, Lx: 150, Rx: -150, Rr: -40, Su: -80 }],
        [25, { ...S, rot: 0 }, "s"]
      ],
      25,
      { ...S, ...LIE }
    ),
    tech: c(
      [
        [0, LIE],
        [6, { ...TUCK, ...F.BALL, rot: -190, y: -260 * F.leg }],
        [13, { ...F.BALL, rot: -350, y: -240 * F.leg, Lk: 0.4, Rk: 0.4 }],
        [15, { rot: -360, Lk: 0, Rk: 0 }],
        [21, { ...back, rot: -360 }, "s"]
      ],
      21,
      { ...S, ...LIE, ...F.BALL }
    ),
    grab: c(
      [
        [4, { Lx: S.Lx + 90, x: 60, y: S.y - 40, l: 18, tw: 0.8, Nk: 0, Na: 0, Nu: -4, Nf: 14, N: "open", f: "shout", w: S.w }, "x"],
        [12, { Nu: -2 }],
        [18, { Lx: S.Lx + 90 }],
        [23, { Ly: 20 }],
        [29, { ...back, x: 60, Lx: S.Lx + 60, Rx: S.Rx + 60 }, "s"]
      ],
      29
    ),
    hurl: c(
      [
        [5, { y: S.y - 90, l: 26, tw: 0.9, Nk: 0, Na: 0, Nu: -20, Nf: 60, N: "fist", f: "shout" }],
        [12, { y: S.y - 40, l: -8, tw: 0.3, Nu: 60, Nf: 40, flip: 1 }],
        [16, { flip: 0, Nu: 110 }],
        [20, { flip: -1, l: 34, Nu: 20, Nf: 20, y: S.y - 120 }],
        [30, { l: 44, Nu: -40, Nf: 10, y: S.y - 150 }],
        [38, { flip: -1, l: 20 }],
        [42, { flip: 0 }],
        [46, { flip: 1 }],
        [52, back, "s"]
      ],
      52
    ),
    held: c([[3, { ...HURT, l: -10, n: -26, Su: -30, Sf: 80, Nu: -40, Nf: 90, w: -60, Lr: -30, Rr: -40, y: S.y + 10 }, "x"]], 1),
    intro: c(
      [
        [30, {}],
        [70, S, "s"]
      ],
      78
    ),
    win: c([[30, { y: -10, l: -4, n: -8, Su: -92, Sf: 12, Nu: -94, Nf: 14, Nk: 0, w: -70, Lx: 70, Rx: -70 }]], 1e6),
    lose: c(
      [
        [14, { ...HURT, y: S.y - 80, l: 24, n: 30, Su: -104, Sf: 40, Nu: -104, Nf: 60, w: -80 }],
        [42, { y: -430 * F.leg, l: 22, p: 6, n: 40, Rk: 0.95, Rh: -104, Rn: 96, Rr: -72, Lx: S.Lx + 50 }, "x"],
        [64, { l: 34, n: 52, f: "closed" }]
      ],
      1e6
    ),
    ...(F.po ? F.po(S, C, c, back) : {})
  };
};
// ── the four of them: filled by their files ──
const CH = {};
// what a fighter's file gives: name kanji style line stars, size hp walk back jump, weapon, S (stance) C (crouch) AIR TUCK BALL DROP GUARD CGUARD PARRY BEAT JOLT,
// G (his steps), idle walk run (cycles), po, mv (his blows), scene (his super)
const gait = (S, o = {}) => {
  const b = o.bob || 12,
    l = o.sway || 1.6;
  return cycle(
    S,
    [
      [0, { y: S.y - b * 0.4, l: S.l + l, tw: S.tw + 0.14, ...(o.a || {}) }],
      [0.12, { y: S.y - b }],
      [0.3, { y: S.y + b * 0.5 }],
      [0.5, { y: S.y - b * 0.4, l: S.l - l * 0.4, tw: S.tw - 0.1, ...(o.b || {}) }],
      [0.62, { y: S.y - b }],
      [0.8, { y: S.y + b * 0.5 }]
    ],
    1
  );
};
const sprint = (S, q, o = {}) => {
  const b = o.bob || 34,
    B = { ...S, ...q },
    t = o.tw === undefined ? 0.3 : o.tw;
  return cycle(
    B,
    [
      [0, { y: B.y - b * 0.3, tw: t, ...(o.a || {}) }],
      [0.13, { y: B.y - b, l: B.l + 2 }],
      [0.36, { y: B.y + b * 0.7, l: B.l - 2 }],
      [0.5, { y: B.y - b * 0.3, tw: -t, ...(o.b || {}) }],
      [0.63, { y: B.y - b, l: B.l + 2 }],
      [0.86, { y: B.y + b * 0.7, l: B.l - 2 }]
    ],
    1
  );
};
const buildFighter = id => {
  const F = CH[id];
  if (F.ready) return F;
  F.ready = true;
  F.id = id;
  F.S = { ...FULL, ...F.S };
  F.C = { ...F.S, ...F.C };
  F.leg = F.leg || 1;
  F.AIR = { Lk: 1, Rk: 1, y: 0, ...F.AIR };
  F.BALL = F.BALL || {};
  F.JOLT = F.JOLT || {};
  F.c = postures(F);
  F.po = F.c;
  F.goF = F.goF || gait(F.S, F.gait);
  F.goB = F.goB || F.goF;
  F.goR = F.goR || sprint(F.S, F.RUN || {}, F.stride);
  const M = F.blows(F.S, F.C);
  F.mv = M;
  for (const k in M) {
    const m = M[k];
    m.key = k;
    m.ex = /^sp\d2$/.test(k);
    m.rank = m.rank || (/^sp/.test(k) ? 4 : { L: 1, M: 2, K: 2, H: 3 }[k.slice(-1)]);
    if (!m.noHit) measure(F, m);
  }
  if (F.forms) F.forms = [F, ...F.forms.map(o => formOf(F, o))];
  return F;
};
// ── one whose body changes during the fight (varvara.js) ──
// `forms` in his file: what each later body is next to the first one: { k: its size, walk, power, haste (its blows go faster), ... }. Each is a
// sheet made on the first (what it does not say is found there), with his height, his width and the length of his blows at that size.
// p.c is the sheet of the moment (`become`, engine.js): the drawing, what he reaches, what reaches him, the scenes all read it there
const formOf = (F, o) => {
  const G = Object.create(F),
    k = o.k,
    mv = {},
    L = { ...F.last };
  for (const n in F.mv) {
    const m = (mv[n] = { ...F.mv[n] });
    if (m.reach) m.reach *= k;
    if (m.span) m.span = m.span.map(v => v * k);
  }
  for (const n of ["from", "to", "at", "back", "quake"]) if (L[n]) L[n] *= k;
  return Object.assign(G, {
    scale: k,
    size: F.size * k,
    tall: (F.tall || 1420) * k,
    w: F.w * k,
    hurt: (F.hurt || 150) * k,
    walk: F.walk * (o.walk || 1),
    back: F.back * (o.walk || 1),
    power: (F.power || 1) * (o.power || 1),
    haste: o.haste,
    last: L,
    mv
  });
};
// how far a blow goes, measured on the pose: what touches is what is seen
const measure = (F, m) => {
  const fk = (F.fk = F.fk || skel(RIGS[F.id].front34)),
    q = {};
  let far = 0,
    own = 0, // the same without the ground he covers meanwhile
    best_ = m.st, // the image where it reaches furthest: what the stop of a blow that lands must show
    lo = 1e9,
    hi = -1e9;
  const n = m.ac * 2;
  for (let i = 0; i <= n; i++) {
    const s = m.st + i / 2;
    evalAnim(m.anim, s, q);
    const x = q.x;
    q.Lx -= x;
    q.Rx -= x;
    q.x = 0;
    const b = fk(q, 0, F);
    for (const k of [].concat(m.hit)) {
      const v = strikeAt(b, k, F.weapon);
      if (555 + x - v[0] > far + 8 && s <= m.st + 2.5) best_ = s;
      far = Math.max(far, 555 + x - v[0]);
      own = Math.max(own, 555 - v[0]);
      lo = Math.min(lo, 1480 - v[1]);
      hi = Math.max(hi, 1480 - v[1]);
    }
  }
  // (`exact`, for one who lives by the distance: his blade goes where it is seen, no further)
  if (F.exact) far = own;
  m.reach = Math.max(m.reach || 0, far * F.size + (m.hit === "W" ? 20 : 70));
  m.span = [lo * F.size, hi * F.size];
  m.at = best_;
};
