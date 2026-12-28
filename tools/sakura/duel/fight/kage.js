// ── 影 Kage: a sickle, and a weight at the end of a long chain. She strikes from where no one reaches, binds, pulls, vanishes ──
// ── The weight stays where she sends it ──
// M or H kept down once the chain is out: the weight bites the ground there (2.5 s at most). Let go: it comes back to her
// through whoever stands on its way, from behind: it is guarded away from it, so TOWARDS her. D meanwhile: it pulls HER to it.
// Struck, she loses hold of it. Answers: strike her, jump the chain as it comes back, or step past the weight.
const TIE_KEY = { M: "M", cM: "M", H: "H" },
  TIE_BACK = 16;
const kageKit = {
  drop(p) {
    p.k.tie = null;
    p.lock = null;
  },
  ask(p, o, c) {
    const T = p.k.tie;
    if (!T) return false;
    if (/^b?dash$/.test(c.id) && !T.back && free(p)) {
      p.f = T.x > p.x ? 1 : -1;
      setSt(p, "dash", "dash", 2);
      T.zip = 1;
      p.gT = 0.4;
      SND.chain(1.2);
      did(p, "zip");
      return true;
    }
    // the chain is out: nothing else can be done with it. As it comes back, what is typed waits for it, without growing old
    const chain = /^(M|H|sp[1-4]|super)$/.test(c.id) && !(p.c0 && p.c0.down && c.id === "H");
    if (!chain || !T.back) return chain;
    if (c.t) c.t = Math.max(c.t, 0.1);
    return "wait";
  },
  step(p, o, d, r) {
    const k = p.k,
      m = p.mv,
      b = p.st === "move" && m && TIE_KEY[m.key],
      H = (p.c0 && p.c0.hold) || {};
    let T = k.tie;
    if (!p.combo) k.struck = 0;
    if (!T) {
      if (b && H[b] && p.y === 0 && p.s >= m.st + (m.ac || 0) && p.s < m.st + (m.ac || 0) + 3) {
        // (just behind him when he is within reach: it stays in the picture, on a phone held upright too)
        const D = (o.x - p.x) * p.f,
          far = m.reach * 0.96;
        T = k.tie = { x: cl(p.x + p.f * (D > 0 && D < far ? Math.min(far, D + 420) : far), -ARENA, ARENA), key: b, t: 0, f: p.f };
        p.lock = [T.x, F0 - 40];
        fxGround(T.x, 0.3, p.c.glow);
        SND.chain(1);
        did(p, "plant");
      }
      return;
    }
    if (p.st === "hit" || p.st === "juggle" || p.st === "down") return kageKit.drop(p);
    if (T.zip) {
      p.x += Math.sign(T.x - p.x) * Math.min(Math.abs(T.x - p.x), 3600 * d);
      if (Math.abs(T.x - p.x) < 160 || p.st !== "dash") kageKit.drop(p);
      return;
    }
    if (!T.back) {
      p.lock = p.lock || [T.x, F0 - 40]; // (a scene of hers lets go of the chain)
      T.t += d;
      if (!H[T.key] || T.t > 2.5) {
        T.back = 1;
        T.from = T.x;
        T.n = 0;
        SND.chain(1.5);
        SND.swish(1);
      }
      return;
    }
    const was = T.x;
    T.n += d * 60;
    const u = Math.min(1, T.n / TIE_BACK);
    T.x = T.from + (p.x - T.from) * u * u;
    p.lock = [T.x, F0 - 40 - 620 * Math.sin(u * 2.4)];
    if (Math.random() < d * 50) sparks_(T.x, p.lock[1], 2, 700, p.c.glow);
    const h = heights(o);
    if (!T.hit && h && h[0] < 900 && (o.x - was) * (o.x - T.x) <= 0) {
      T.hit = 1;
      const s = Math.sign(p.x - T.from) || 1;
      // (the second one of a combo stuns less: the same key again and again held him for ever)
      if (
        land(
          p,
          o,
          { dmg: 66, hs: k.struck++ ? 14 : 32, bs: 14, rank: 3, big: 1, push: 260, pull: 620, behind: 1, hit: "W" },
          { x: o.x - s * 90, f: s }
        )
      )
        did(p, "back-hit");
    }
    if (u >= 1) kageKit.drop(p);
  },
  hurt(p) {
    if (p.k.tie) kageKit.drop(p);
  },
  // where it is planted: a claw of light on the ground that beats faster as it is about to come back
  draw(p, o, g, t) {
    const T = p.k.tie;
    if (!T || T.back || T.zip) return;
    const z = 150 + 26 * Math.sin(t * (8 + T.t * 7)),
      x0 = p.x + p.f * 260,
      e = Math.min(1, T.t * 6);
    // the way it will come back, along the chain
    g.lineCap = "round";
    g.setLineDash([52, 40]);
    g.lineDashOffset = -t * 260;
    for (const [w, c, al] of [
      [34, p.c.glow, 0.22],
      [9, "255,255,255", 0.75]
    ]) {
      g.strokeStyle = `rgba(${c},${al * e})`;
      g.lineWidth = w;
      g.beginPath();
      g.moveTo(x0, F0 - 560);
      g.quadraticCurveTo((x0 + T.x) / 2, F0 - 250, T.x, F0 - 30);
      g.stroke();
    }
    g.setLineDash([]);
    g.save();
    g.translate(T.x, F0 + 2);
    g.scale(1, 0.24);
    g.strokeStyle = `rgba(${p.c.glow},.9)`;
    g.lineWidth = 26;
    for (let i = 0; i < 3; i++) {
      g.beginPath();
      g.arc(0, 0, z + 60, i * 2.09 + t * 2, i * 2.09 + t * 2 + 1.3);
      g.stroke();
    }
    g.restore();
  },
  play(p, o, a, c) {
    const T = p.k.tie,
      m = p.mv;
    if (T) {
      // (let go when he is on the way back, or drawn to it to go behind him)
      const on = (o.x - p.x) * (o.x - T.x) < 0;
      if (T.t < (on ? a.tie : 0.35)) c.hold = { M: true, H: true };
      if (T.t > 0.3 && !on && Math.random() < 0.02) c.cmd = { id: "dash" };
    } else if (p.st === "move" && m && TIE_KEY[m.key]) {
      if (p.s < 2) a.tie = Math.random() < 0.3 + level * 0.15 ? rnd(0.15, 0.8) : 0;
      if (a.tie) c.hold = { M: true, H: true };
    }
  },
  against(p, o, a, c) {
    const T = p.k.tie;
    if (!T || !free(o) || (o.x - p.x) * (o.x - T.x) > 0) return;
    if (T.back ? Math.random() < 0.05 + level * 0.09 : Math.random() < 0.004 + level * 0.008) c.cmd = { id: "jump", dir: o.f };
  }
};
CH.kage = {
  kit: kageKit,
  name: "KAGE",
  kanji: "影",
  style: "Sickle and chain",
  line: "She holds you at the end of her chain, pulls you in, and is already behind you.",
  superName: "Senja",
  // what only he can do, as the menu says it (L M H K S...: his keys; ~: a word between two)
  own: {
    name: "The planted weight",
    keys: ["~hold", "M"],
    text: "Medium or heavy kept down: the weight bites the ground behind the other. Let go, it comes back through.",
    did: "plant"
  },
  size: 1,
  steel: ["#8f88b8", "#e4e0f8"],
  hp: 980,
  walk: 800,
  back: 720,
  jump: 2480,
  w: 480,
  tall: 1330,
  glow: "176,132,255",
  core: "236,222,255",
  stars: [2, 4, 5],
  weapon: { tip: [160, -332], near: [262, -60] },
  chain: 1,
  spin: 21,
  S: { y: -176, p: 14, l: 20, n: -4, tw: -0.1, Su: -62, Sf: 74, w: 38, Nu: 104, Nf: 14, Lx: 190, Rx: -215, Rr: -34, ca: 0, cr: 225, cs: 1 },
  C: { y: -400, p: 20, l: 34, n: 2, Su: -44, Sf: 60, w: 26, Nu: 110, Nf: 12, Lx: 215, Rx: -190, Rr: -44, cr: 205 },
  AIR: { l: 14, p: 6, Lh: -30, Ln: 88, Rh: -100, Rn: 70, Lr: -24, Rr: -50, cs: 1 },
  TUCK: { Lh: 6, Ln: 120, Rh: -20, Rn: 124, l: 24 },
  BALL: { Lh: 18, Ln: 132, Rh: 4, Rn: 134, l: 54, n: 40, Su: -60, Sf: 110, w: 80, Nu: -60, Nf: 100 },
  DROP: { Lh: -62, Ln: 36, Rh: -94, Rn: 44, Lr: -34, Rr: -44, l: 8 },
  GUARD: {
    y: -196,
    l: 8,
    p: 8,
    n: 4,
    tw: 0.1,
    Su: -34,
    Sf: 92,
    w: 92,
    Nu: -34,
    Nf: 104,
    Nk: 0,
    Lx: 170,
    Rx: -225,
    Rr: -26,
    cs: 0,
    ca: -88,
    cr: 300,
    o: "face"
  },
  CGUARD: { y: -400, l: 22, p: 16, Su: -26, Sf: 88, w: 86, Nu: -26, Nf: 104, cs: 0, ca: -60, cr: 240, o: "face" },
  JOLT: { Su: -46, Sf: 106, w: 104 },
  PARRY: { y: -190, l: 2, tw: -0.3, Su: -60, Sf: 104, w: 110, Nu: -110, Nf: 50, cs: 0, ca: -90, cr: 260, f: "calm" },
  BEAT: [
    [{ w: 124 }, { y: -206, l: 22, tw: -0.5, Su: -8, Sf: 26, w: 20, x: 46 }, { w: 6 }],
    [{ Su: -80, w: -30 }, { y: -150, l: -4, tw: -0.3, Su: 62, Sf: 26, w: 70, x: 30 }, { w: 84 }],
    [{ Su: 0, w: 130 }, { y: -260, l: 34, tw: -0.4, Su: -56, Sf: 24, w: -40, x: 36 }, { w: -56 }]
  ],
  G: { s: 140, up: 36, run: 270, runUp: 130, ghost: 1 },
  gait: { bob: 9 },
  // she runs bent low, both arms thrown back
  RUN: { y: -190, l: 56, p: 24, n: -34, Su: -168, Sf: 10, w: -150, Nu: -176, Nf: 8, cs: 0, ca: 178, cr: 420, o: "far" },
  stride: { tw: 0.12, bob: 22 },
  last: { move: "sp31", from: 1300, to: 1050, line: 0.4 },
  ai: { far: ["M", "sp1", "sp4", "M"] },
  rush: { keys: ["L", "cL", "M", "L", "K", "H"], gap: 17, end: "cH" },
  po(S, C, c, back) {
    return {
      stand: cycle(
        S,
        [
          [0, { y: S.y, l: S.l, Nu: S.Nu }],
          [0.5, { y: S.y - 12, l: S.l + 2, n: S.n - 2, w: S.w - 4, Nu: S.Nu - 5 }]
        ],
        130
      ),
      // she drops from the sky, stands, lets the weight go round
      intro: c(
        [
          [0, { y: 500, Lk: 1, Rk: 1 }],
          [12, { y: -120, Lk: 0, Rk: 0 }],
          [15, { y: -470, l: 52, p: 24, n: -16, Lx: 230, Rx: -200 }, "x"],
          [34, { y: -460 }],
          [50, { y: -170, l: 14, Su: -70, Sf: 50, w: 30, Nu: -60, Nf: 60, cs: 0, ca: -90, cr: 300 }],
          [60, { Nu: 80, Nf: 20, cs: 1, cr: 225 }],
          [78, S, "s"]
        ],
        80,
        { ...S, y: 500, Nu: -100, Nf: 30, cs: 0, cr: 120, ca: 90, Su: -120, Sf: 30, w: -120 }
      ),
      win: c(
        [
          [16, { y: -120, cs: 0, ca: -90, cr: 300, Nu: -60, Nf: 70, l: 4 }],
          [
            30,
            { y: -30, l: -6, p: -2, n: 10, tw: -0.3, Su: -96, Sf: 20, w: -60, Nu: -30, Nf: 120, ca: -90, cr: 200, Lx: 110, Rx: -60, Rr: 0 }
          ],
          [70, { n: 4, f: "closed" }]
        ],
        1e6
      )
    };
  },
  blows(S, C) {
    const F = this,
      B = o => blow(F, o),
      D = o => blow(F, o, C),
      J = o => blow(F, { air: 1, ...o });
    // the chain goes out: hand, arm, weight in one line; then it comes back to her hand
    const out = (st, a, d, o) => [
      [st - 2.6, { cs: 0, ca: a + 150, cr: 240 }],
      [st - 1, { ca: a + 34, cr: 430 }],
      [st + 1, { ca: a, cr: d, ...o }, "x"],
      [st + 4, { cr: d * 0.98, ca: a - 1 }],
      [st + 13, { cr: 260, ca: a - 60 }],
      [st + 17, { cr: 225, cs: 1 }]
    ];
    return {
      L: B({
        st: 5,
        ac: 3,
        rc: 9,
        dmg: 30,
        hs: 15,
        bs: 11,
        keys: [
          [3, { tw: 0.1, Su: -20, Sf: 108, w: 140 }],
          [5.6, { x: 70, l: 30, p: 14, tw: -0.4, Su: -14, Sf: 14, w: 26, Lx: S.Lx + 66, Rr: -46, y: -206 }, "x"],
          [8.5, { Su: -34, w: -14 }]
        ]
      }),
      // the weight, straight as an arrow
      M: B({
        hi: 1,
        hit: "C",
        st: 10,
        ac: 4,
        rc: 20,
        dmg: 54,
        hs: 20,
        bs: 14,
        push: 560,
        keys: [
          [6, { y: -190, l: 2, tw: -0.4, Nu: 150, Nf: 20, x: -10 }],
          [10.6, { x: 60, l: 32, p: 16, tw: 0.9, Nu: 0, Nf: 3, Lx: S.Lx + 70, Rr: -52, y: -210, f: "shout" }, "x"],
          [15, { l: 30 }],
          ...out(10, -1, 1020)
        ]
      }),
      // the whole chain swung round over her head
      H: B({
        hit: "C",
        st: 15,
        ac: 5,
        rc: 24,
        dmg: 92,
        hs: 25,
        bs: 16,
        push: 900,
        big: 1,
        keys: [
          [7, { y: -150, l: -10, p: -4, tw: -0.8, Nu: 158, Nf: 14, cs: 0, ca: 200, cr: 420, x: -30, Lx: S.Lx - 20 }],
          [12, { ca: 120, cr: 700, Nu: 110, Lx: S.Lx + 60, Ly: 40 }],
          [16, { ca: 8, cr: 880, Nu: 6, Nf: 4, x: 120, Lx: S.Lx + 150, Ly: 0, l: 34, p: 16, tw: 1, y: -230, Rr: -54, f: "shout" }],
          [20, { ca: -46, cr: 860, Nu: -40, l: 44, tw: 1.2 }],
          [28, { ca: -120, cr: 320, Nu: -30, Nf: 60 }],
          [33, { cr: 225, cs: 1 }]
        ]
      }),
      // low, a full turn, the heel cuts the legs' height then the ribs
      K: B({
        kick: 1,
        hit: "R",
        st: 7,
        ac: 4,
        rc: 14,
        dmg: 48,
        hs: 19,
        bs: 13,
        push: 820,
        keys: [
          [4.5, { x: 30, y: -240, l: 26, tw: 0.4, Rk: 1, Rh: -30, Rn: 110, Rr: 0, Lx: S.Lx + 40 }],
          [
            7.6,
            {
              x: 110,
              y: -130,
              l: -28,
              p: -20,
              n: 12,
              tw: 0.6,
              Rh: 16,
              Rn: 2,
              Rr: 82,
              Rz: 1.06,
              Su: -130,
              Sf: 30,
              w: -120,
              o: "far",
              f: "shout"
            },
            "x"
          ],
          [11, { l: -26 }],
          [16, { Rh: -20, Rn: 100, Rr: 20, l: 14 }]
        ]
      }),
      cL: D({
        low: 1,
        st: 5,
        ac: 3,
        rc: 9,
        dmg: 28,
        hs: 14,
        bs: 10,
        keys: [
          [3, { Su: -10, Sf: 110, w: 120 }],
          [5.6, { x: 46, l: 48, tw: -0.4, Su: -34, Sf: 8, w: 4, Lx: C.Lx + 46 }, "x"],
          [9, { w: -22 }]
        ]
      }),
      // along the grass
      cM: D({
        hit: "C",
        low: 1,
        st: 10,
        ac: 4,
        rc: 19,
        dmg: 50,
        hs: 20,
        bs: 13,
        keys: [
          [6, { l: 16, tw: -0.4, Nu: 160, Nf: 20 }],
          [10.6, { x: 40, l: 48, p: 26, tw: 0.9, Nu: -34, Nf: 6, f: "shout" }, "x"],
          [15, { l: 46 }],
          ...out(10, -9, 880)
        ]
      }),
      // both of them upwards: the sickle first, the weight behind it
      cH: D({
        hit: ["W", "C"],
        trace: "W",
        up: 1,
        st: 8,
        ac: 6,
        rc: 25,
        dmg: 84,
        hs: 26,
        bs: 16,
        launch: -2150,
        big: 1,
        keys: [
          [5, { y: -430, l: 44, tw: 0.3, Su: -130, Sf: 30, w: -150, o: "far", cs: 0, ca: -120, cr: 300 }],
          [
            9.6,
            { x: 80, y: -120, l: 0, p: -4, tw: -0.6, Su: 40, Sf: 14, w: 60, Lx: C.Lx + 50, Rr: -60, f: "shout", Nu: -10, ca: 10, cr: 460 }
          ],
          [13, { x: 96, y: -10, l: -20, p: -12, n: -18, Su: 86, Sf: 8, w: 112, Nu: 70, ca: 74, cr: 640, Rr: -68 }],
          [20, { w: 124, ca: 120, cr: 360, Nu: 96 }],
          [26, { cs: 1, cr: 225 }]
        ]
      }),
      cK: D({
        kick: 1,
        hit: "R",
        low: 1,
        kd: 1,
        st: 8,
        ac: 4,
        rc: 18,
        dmg: 50,
        hs: 20,
        bs: 12,
        keys: [
          [5, { y: -440, l: 30, p: 10, Rk: 1, Rh: -80, Rn: 110, Rr: -10 }],
          [
            9,
            { x: 80, y: -460, l: -16, p: -30, tw: 0.6, Rh: -19, Rn: 2, Rr: 64, Rz: 1.06, Su: -150, Sf: 20, w: -160, o: "far", f: "shout" },
            "x"
          ],
          [13, { Rh: -15 }],
          [17, { Rh: -60, Rn: 90, Rr: 0 }]
        ]
      }),
      // over the guard: the weight comes down from behind her
      fH: B({
        hit: "C",
        over: 1,
        st: 21,
        ac: 4,
        rc: 21,
        dmg: 84,
        hs: 24,
        bs: 15,
        big: 1,
        keys: [
          [9, { y: -90, l: -16, p: -8, tw: -0.6, Nu: 140, Nf: 16, cs: 0, ca: 170, cr: 520, x: 20 }],
          [17, { ca: 100, cr: 780, Nu: 96, y: -60, l: -20 }],
          [22, { x: 120, ca: -14, cr: 820, Nu: 4, Nf: 4, l: 44, p: 20, tw: 1, y: -260, Lx: S.Lx + 140, Rr: -56, f: "shout" }],
          [25, { ca: -40, cr: 800, Nu: -26, l: 50 }],
          [33, { cr: 300, ca: -110 }],
          [38, { cr: 225, cs: 1 }]
        ],
        ev: [
          [
            23,
            p => {
              fxGround(p.x + p.f * 1180, 0.5, p.c.glow);
              SND.drum(0.6);
              shk = Math.max(shk, 10);
            }
          ]
        ]
      }),
      jL: J({
        st: 5,
        ac: 6,
        rc: 8,
        dmg: 28,
        hs: 17,
        bs: 11,
        keys: [
          [3, { Su: 0, Sf: 110, w: 130 }],
          [6, { Su: -20, Sf: 10, w: 0, l: 28, tw: -0.4 }, "x"],
          [12, { w: -16 }]
        ]
      }),
      jM: J({
        hit: "C",
        st: 8,
        ac: 6,
        rc: 13,
        dmg: 52,
        hs: 20,
        bs: 13,
        keys: [[5, { Nu: 150, Nf: 20, tw: -0.4, l: 0 }], [9, { Nu: -26, Nf: 4, tw: 0.9, l: 36, f: "shout" }, "x"], ...out(8, -28, 760)]
      }),
      jH: J({
        st: 9,
        ac: 7,
        rc: 14,
        dmg: 78,
        hs: 24,
        bs: 16,
        spike: 1,
        big: 1,
        keys: [
          [6, { Su: 110, Sf: 50, w: 190, l: -20, p: -10, Lh: -60, Ln: 110, Rh: -120, Rn: 90 }],
          [11, { Su: -8, Sf: 8, w: 16, l: 40, p: 18, tw: -0.6, Lh: 4, Ln: 100, Rh: -70, Rn: 80, f: "shout" }],
          [15, { Su: -70, w: -60, l: 56 }]
        ]
      }),
      jK: J({
        kick: 1,
        hit: "L",
        st: 5,
        ac: 10,
        rc: 8,
        dmg: 46,
        hs: 19,
        bs: 12,
        keys: [
          [3, { Lh: 10, Ln: 120, Rh: -20, Rn: 120 }],
          [6, { Lh: -24, Ln: 0, Lr: 34, Rh: -40, Rn: 130, l: -14, p: -12, f: "shout" }, "x"],
          [15, { Lh: -26 }]
        ]
      }),
      // Hebi: the snake bites and brings back what it holds
      ...three("sp1", s =>
        B({
          name: "Hebi",
          hit: "C",
          st: 12 - s,
          ac: 5,
          rc: 26,
          dmg: 70 + 10 * s,
          hs: 34,
          bs: 15,
          pull: 560,
          push: 1,
          big: 1,
          cine: s === 2 ? "hebi" : 0,
          keys: [
            [6, { y: -230, l: -4, p: 0, tw: -0.7, Nu: 160, Nf: 30, x: -30, Lx: S.Lx - 10 }],
            [12.6 - s, { x: 110, l: 44, p: 22, tw: 1.1, Nu: 1, Nf: 2, Lx: S.Lx + 130, Rx: S.Rx - 20, y: -260, Rr: -60, f: "shout" }, "x"],
            [19, { l: 40 }],
            [25, { Nu: -150, Nf: 60, l: -10, tw: -0.5, y: -220 }],
            ...out(12 - s, 0, 1500 + 120 * s).slice(0, 4),
            [25, { cr: 260, ca: 160 }],
            [36, { cr: 225, cs: 1 }]
          ],
          ev: [
            [
              12 - s,
              p => {
                SND.chain(1.2);
                const y = F0 - 900;
                for (let i = 0; i < 10; i++)
                  P_("streak", p.x + p.f * rnd(300, 1600), y + rnd(-50, 50), rnd(0.12, 0.3), rnd(60, 190), 20, {
                    asp: 3,
                    al: 0.8,
                    rgb: i % 3 ? p.c.glow : "255,255,255"
                  });
              }
            ]
          ]
        })
      ),
      // Tsubame: the swallow turns as it rises, sickle and chain around it
      ...three("sp2", s =>
        B({
          name: "Tsubame",
          hit: ["W", "C"],
          trace: "W",
          up: 1,
          st: 5,
          ac: 18,
          rc: 28,
          gap: 6,
          multi: 3,
          dmg: 32,
          last: { dmg: 52 + 12 * s, hs: 32, big: 1, stage: 1 },
          hs: 26,
          bs: 15,
          launch: -2300,
          inv: [0, 8 + 3 * s],
          jump: [5, -1950 - 160 * s, 360],
          cine: s === 2 ? "swallow" : 0,
          keys: [
            [3.4, { y: -420, l: 48, p: 18, tw: 0.3, Su: -140, Sf: 20, w: -150, cs: 0, ca: 180, cr: 300 }],
            [
              6,
              {
                x: 80,
                y: -40,
                l: 0,
                Lk: 1,
                Rk: 1,
                Lh: -30,
                Ln: 120,
                Rh: -100,
                Rn: 20,
                Rr: -60,
                Su: 10,
                Sf: 10,
                w: 30,
                Nu: 170,
                Nf: 6,
                ca: 176,
                cr: 420,
                f: "shout",
                flip: 1
              }
            ],
            [9, { flip: -1 }],
            [12, { flip: 1 }],
            [15, { flip: -1 }],
            [18, { flip: 1, Su: 60, w: 80 }],
            [22, { Su: 86, w: 110, Nu: 110 }],
            [32, { Lh: -66, Ln: 36, Rh: -96, Rn: 40, l: 12, Su: -50, Sf: 70, w: 40, cs: 1, cr: 225 }]
          ],
          ev: [...Array(4)].map((_, i) => [
            6 + i * 4,
            p => {
              P_("shock", p.x, F0 + p.y - 760, 0.3, 120, 520, { flat: 0.34, rgb: p.c.glow });
              SND.swish(0.6);
            }
          ])
        })
      ),
      // Kagerō: smoke, no one. Then the blade, from behind
      ...three("sp3", s =>
        B({
          name: "Kagerō",
          st: 23 - 2 * s,
          ac: 4,
          rc: 20,
          dmg: 84 + 12 * s,
          hs: 27,
          bs: 15,
          kd: 1,
          big: 1,
          gone: [6, 18 - 2 * s],
          inv: [4, 18 - 2 * s],
          turnOk: 1,
          cine: s === 2 ? "shades" : 0,
          keys: [
            [5, { y: -330, l: 50, p: 24, tw: 0.6, Su: -30, Sf: 120, w: 120, Nu: -20, Nf: 120, cs: 0, cr: 120, ca: -60 }],
            [17, { y: -300, l: 6, tw: 0.4, Su: 80, Sf: 60, w: 170, Nu: -150, Nf: 20, ca: -150, cr: 240 }],
            [24 - 2 * s, { x: 110, y: -230, l: 42, p: 18, tw: -0.7, Su: -10, Sf: 8, w: 16, Lx: S.Lx + 110, Rr: -56, f: "shout" }],
            [28 - 2 * s, { Su: -60, w: -50, l: 48 }],
            [36, { cs: 1, cr: 225 }]
          ],
          ev: [
            [5, p => vanish(p)],
            [
              17 - 2 * s,
              p => {
                const o = other(p);
                p.x = cl(o.x + o.f * -560 * (o.f === p.f ? 1 : 1), -ARENA, ARENA);
                const f = o.x > p.x ? 1 : -1;
                p.f = f;
                vanish(p, 1);
              }
            ]
          ]
        })
      ),
      // Kumo no su: she sends her chain into the ground; it comes out under him
      ...three("sp4", s =>
        B({
          name: "Kumo no su",
          noHit: 1,
          trace: "C",
          st: 12,
          ac: 3,
          rc: 22,
          dmg: 0,
          keys: [
            [7, { y: -130, l: -8, tw: -0.5, Nu: 120, Nf: 20, cs: 0, ca: 110, cr: 420 }],
            [12.6, { y: -330, l: 44, p: 22, tw: 0.9, Nu: -50, Nf: 6, ca: -62, cr: 330, x: 40, Lx: S.Lx + 60, Rr: -52, f: "shout" }, "x"],
            [22, { y: -320 }],
            [32, { cs: 1, cr: 225 }]
          ],
          ev: [
            [
              13,
              p => {
                fxGround(p.x + p.f * 420, 0.35, p.c.glow);
                SND.chain(1.3);
                const o = other(p);
                traps = traps.filter(q => q.own !== p);
                traps.push({
                  own: p,
                  t: 0,
                  kind: "web",
                  x: cl(p.x + p.f * (s === 0 ? 700 : s === 1 ? 1150 : Math.max(500, Math.abs(o.x - p.x))), -ARENA, ARENA),
                  dmg: 66 + 14 * s
                });
              }
            ]
          ]
        })
      ),
      super: B({
        name: "",
        hit: "C",
        rank: 5,
        super: 1,
        st: 8,
        ac: 8,
        rc: 34,
        dmg: 50,
        hs: 44,
        bs: 24,
        big: 1,
        inv: [0, 12],
        keys: [
          [4, { y: -250, l: -10, tw: -0.8, Nu: 164, Nf: 20, x: -20 }],
          [8.6, { x: 120, l: 46, p: 22, tw: 1.1, Nu: 2, Nf: 2, Lx: S.Lx + 130, y: -270, Rr: -60, f: "shout" }, "x"],
          [18, { l: 44 }],
          ...out(8, 0, 1700)
        ]
      }),
      jS: J({
        name: "Hayabusa",
        rank: 4,
        dive: 1,
        ghost: 1,
        st: 9,
        ac: 34,
        rc: 8,
        dmg: 76,
        hs: 26,
        bs: 15,
        big: 1,
        kd: 1,
        ev: DIVE,
        keys: [
          [5, { ...F.BALL, rot: 180, cs: 0, cr: 200 }],
          [
            9,
            {
              rot: 360,
              l: 64,
              p: 44,
              n: -40,
              Su: -46,
              Sf: 8,
              w: -22,
              Nu: 150,
              Nf: 10,
              ca: 140,
              cr: 420,
              Lh: -120,
              Ln: 20,
              Rh: -146,
              Rn: 10,
              Lr: -60,
              Rr: -80,
              f: "shout"
            },
            "x"
          ],
          [43, {}]
        ]
      }),
      // for her scenes: both arms spread, and the pull
      spread: B({
        noHit: 1,
        st: 8,
        ac: 3,
        rc: 60,
        dmg: 0,
        keys: [
          [8, { y: -60, l: -14, p: -8, n: -12, tw: 0, Su: 20, Sf: 20, w: 60, Nu: 150, Nf: 20, cs: 0, ca: 120, cr: 300, f: "shout" }, "x"],
          [60, { l: -12 }]
        ]
      }),
      tug: B({
        noHit: 1,
        st: 7,
        ac: 3,
        rc: 40,
        dmg: 0,
        keys: [
          [3, { l: 34, tw: 0.8, Nu: 0, Nf: 10, cs: 0 }],
          [8, { y: -250, l: -30, p: -10, tw: -0.7, Nu: -160, Nf: 90, Rx: S.Rx - 80, ca: 0, cr: 900, f: "shout" }, "x"],
          [36, { l: -26 }]
        ]
      })
    };
  },
  // the web that comes out of the ground
  trap(g, q, t) {
    const c = q.own.c.glow,
      on = q.t < 0.72,
      k = on ? q.t / 0.72 : cl(1 - (q.t - 0.72) / 0.38);
    g.lineCap = "round";
    for (let i = 0; i < 9; i++) {
      const a = (i - 4) / 4,
        h = on ? 30 + k * 90 * Math.abs(Math.sin(t * 23 + i)) : 1500 * (1 - Math.pow(1 - cl((q.t - 0.72) / 0.09), 2)),
        x0 = q.x + a * 330,
        x1 = q.x + a * (on ? 300 : 120) + Math.sin(i * 3) * 40;
      for (const [w, cc] of [
        [22, "#1a1138"],
        [11, on ? `rgba(${c},.9)` : q.own.c.steel[1]]
      ]) {
        g.strokeStyle = cc;
        g.globalAlpha = on ? 0.95 : k;
        g.lineWidth = w;
        g.setLineDash([26, 16]);
        g.beginPath();
        g.moveTo(x0, F0 + 8);
        g.quadraticCurveTo(x0 + a * 90, F0 - h * 0.5, x1, F0 - h);
        g.stroke();
      }
    }
    g.setLineDash([]);
    g.strokeStyle = `rgba(${c},${on ? 0.35 + 0.5 * k : k})`;
    g.lineWidth = on ? 8 : 18;
    g.beginPath();
    g.ellipse(q.x, F0, on ? 360 - 90 * k : 380, on ? 54 : 62, 0, 0, TAU);
    g.stroke();
    g.globalAlpha = 1;
    return true;
  },
  scenes: {
    // Hebi, stronger: the chain holds, lightning runs along it, she reels him in to the blade
    hebi: {
      len: 142,
      beats: [84],
      k: 1.5,
      steps: () =>
        steps_(
          [
            0,
            (p, v, k) => {
              k(24);
              stage_("void");
              v.ts = 9;
              v.tk = 0.3;
              p.x = v.x - p.f * 1650;
              if (Math.abs(p.x) > ARENA + 200) {
                const e = p.x - Math.sign(p.x) * (ARENA + 200);
                p.x -= e;
                v.x -= e;
              }
              act(p, "M", 2);
              jumpTo(p, 11);
              act(v, "held", 2);
              SND.chain(1.4);
              look_("mid", 820, 2000, 14);
            }
          ],
          ...[10, 16, 22, 28, 34, 40].map((t, i) => [
            t,
            (p, v, k) => {
              k(6);
              const h = p.b.hands.N,
                a = at2(p, p.b, h);
              fxBolt(a[0], a[1], v.x, F0 - 880, i % 2 ? "255,255,255" : p.c.glow);
              shk = Math.max(shk, 8);
              sparks_(v.x, F0 - 860, 8, 2600, p.c.glow);
              tone(1400 + i * 180, 0.08, 0.15, 0, 300, "sawtooth");
              noise(0.12, 3600, "highpass", 0.25);
              jolt_(v.x, F0 - 860, 0.3);
            }
          ]),
          [
            48,
            (p, v) => {
              act(p, "tug", 2);
              act(v, "fly", 2);
              SND.chain(1.6);
              SND.swish(1.2);
              stage_("speed", "176,132,255");
              look_("mid", 860, 1500, 9, 0.05 * p.f);
            }
          ],
          [
            70,
            p => {
              act(p, "H", 2);
              p.anim = p.c.mv.L.anim;
              jumpTo(p, 1);
            }
          ],
          ...cut_(84, "jH", { dmg: 0, lead: 8, d: 430, v: "fly", hs: 16, big: 1, fx: (p, v, x, y) => {} }).map((e, i) =>
            i
              ? [
                  84,
                  (p, v, k) => {
                    const x = v.x,
                      y = F0 - 860;
                    act(p, "jH", 1);
                    jumpTo(p, 11);
                    v.y = -300;
                    k(64);
                    fxSlash(x, y, -1.1 * p.f, 2400, p.c.glow, 1.6);
                    crash_(p, x, y, 1, { hs: 17 });
                    v.ts = 0;
                    act(v, "fly", 1);
                    v.vy = 2600;
                    v.vx = p.f * 700;
                    look_("mid", 820, 2200, 12);
                  }
                ]
              : e
          ),
          [
            92,
            (p, v) => {
              quake(p, (v.x - p.x) * p.f, 24);
            }
          ],
          [100, () => stage_("speed", "176,132,255", 0)]
        ),
      each(p, v, t, f) {
        if (t > 4 && t < 70) {
          const h = at2(p, p.b, p.b.hands.N);
          p.lock = [v.x, F0 + v.y - 880];
        } else p.lock = null;
        if (t >= 48 && t < 82) {
          v.x = glide_(v.x, p.x + p.f * 430, 0.13, f);
          v.y = -300 * sm01(48, 58, t);
          P_("leaf", v.x + rnd(-200, 200), F0 + v.y - rnd(400, 1200), 0.18, rnd(200, 460), 200, { al: 0.6 });
        }
      }
    },
    // Tsubame, stronger: a ring of blades around him, higher at each turn
    swallow: {
      len: 146,
      beats: [86],
      k: 1.4,
      steps: () =>
        steps_(
          [
            0,
            (p, v, k) => {
              k(20);
              stage_("moon");
              act(v, "fly", 2);
              v.y = -160;
              act(p, "sp22", 2);
              jumpTo(p, 6);
              SND.wind();
              look_(v, () => -v.y + 620, 2300, 9);
            }
          ],
          ...[8, 17, 26, 35, 44, 53, 62].map((t, i) => [
            t,
            (p, v, k) => {
              k(9);
              const y = F0 + v.y - 640,
                s = i % 2 ? -1 : 1;
              fxSlash(v.x, y, [0.4, -0.5, 1, -0.1, 0.8, -0.9, 0.2][i], 1500, p.c.glow);
              p.f = s * scene_.f0;
              p.x = v.x - p.f * 480;
              p.y = v.y + 120;
              act(p, "sp22", 1);
              jumpTo(p, 9);
              p.gT = 0.3;
              SND.steel(0.5);
              SND.swish(0.8);
              act(v, "fly", 1);
              hs = Math.max(hs, 3);
              P_("shock", v.x, y, 0.3, 120, 620, { flat: 0.34, rgb: p.c.glow });
            }
          ]),
          [
            70,
            (p, v) => {
              p.f = scene_.f0;
              act(p, "jH", 2);
              p.x = v.x - p.f * 330;
              p.y = v.y - 560;
              p.gT = 0.6;
              slow_(0.35, 0.3);
              look_(v, () => -v.y + 760, 1700, 10, 0.07 * p.f);
            }
          ],
          [
            86,
            (p, v, k) => {
              const y = F0 + v.y - 600;
              jumpTo(p, 11);
              k(56);
              fxSlash(v.x, y, -1.3 * p.f, 2700, p.c.glow, 1.7);
              crash_(p, v.x, y, 0.8, { hs: 15 });
              v.vy = 6400;
              v.y = Math.min(v.y, -10);
              look_(v, () => Math.max(760, -v.y + 500), 2500, 14);
            }
          ],
          [
            96,
            (p, v) => {
              quake(p, (v.x - p.x) * p.f, 40);
              act(p, "jS", 2);
              jumpTo(p, 9);
              p.vyS = 1;
            }
          ],
          [
            108,
            p => {
              act(p, "heavy", 2);
              p.y = 0;
            }
          ],
          [118, () => {}]
        ),
      each(p, v, t, f) {
        if (t < 86) {
          v.y = -160 - 1700 * sm01(0, 68, t);
          if (t < 70) p.y = v.y + 120 + Math.sin(t) * 20;
          else p.y = v.y - 560 + 160 * sm01(80, 86, t);
        } else if (t >= 96 && t < 108) p.y = Math.min(0, p.y + 440 * f);
      }
    },
    // Kagerō, stronger: there are five of her
    shades: {
      len: 138,
      beats: [82],
      k: 1.5,
      steps: () => {
        const at = [
          [1, 0],
          [-1, 0],
          [1, -520],
          [-1, -420],
          [1, 0],
          [-1, -600]
        ];
        return steps_(
          [
            0,
            (p, v) => {
              stage_("void");
              v.ts = 9;
              v.tk = 0.12;
              act(v, "stun", 2);
              look_("mid", 860, 1900, 14);
              post.to = 0.35;
              vanish(p);
              SND.wind();
            }
          ],
          ...at.map(([s, y], i) => [
            10 + i * 9,
            (p, v, k) => {
              p.f = s * scene_.f0;
              p.y = y;
              p.x = v.x - p.f * 440;
              vanish(p, 1);
              const m = ["L", "cL", "jH", "jL", "L", "jH"][i];
              act(p, m, 1);
              jumpTo(p, m_(p, m).st);
              p.gT = 1;
              k(11);
              fxSlash(v.x, F0 - 860 + rnd(-240, 240), rnd(-1.2, 1.2), 1700, i % 2 ? "255,255,255" : p.c.glow, 1.2);
              hs = Math.max(hs, 4);
              shk = 12;
              SND.steel(0.6);
              act(v, i % 2 ? "hitH" : "hitL", 1);
            }
          ]),
          [
            66,
            (p, v) => {
              p.f = scene_.f0;
              p.x = v.x + p.f * 760;
              p.y = 0;
              p.f *= -1;
              vanish(p, 1);
              act(p, "tug", 2);
              act(v, "held", 2);
              look_("mid", 820, 1650, 10);
              p.f0_ = 1;
              SND.chain(1.3);
            }
          ],
          [
            82,
            (p, v, k) => {
              k(50);
              const y = F0 - 840;
              for (let i = 0; i < 6; i++) fxSlash(v.x, y, i * 0.52 - 1.4, 2000, i % 2 ? p.c.glow : "255,255,255", 1.5);
              crash_(p, v.x, y, 1, { hs: 18, n: 8 });
              post.to = 1;
              v.ts = 0;
              act(v, "fly", 1);
              v.y = -4;
              v.vy = -1700;
              v.vx = p.f * 500;
              stage_("burst", "176,132,255");
            }
          ],
          [104, () => stage_("burst", "176,132,255", 0)]
        );
      },
      each(p, v, t) {
        p.lock = t > 66 && t < 84 ? [v.x, F0 - 860] : null;
        if (t > 112 && p.f0_) {
          p.f0_ = 0;
        }
      }
    },
    // Senja: a thousand snakes. Chains from everywhere; he hangs in the middle of the web, and she pulls
    super: {
      len: 300,
      beats: [214],
      k: 3,
      steps: () =>
        steps_(
          [
            0,
            (p, v) => {
              stage_("void");
              v.ts = 9;
              v.tk = 0.2;
              act(v, "held", 2);
              act(p, "M", 2);
              jumpTo(p, 11);
              p.x = v.x - p.f * 1300;
              look_("mid", 820, 2100, 14);
              SND.chain(1.5);
              scene_.C = [];
            }
          ],
          [
            16,
            p => {
              act(p, "spread", 3);
              SND.wind();
              fxCharge(p.x, F0 - 900, 40, p.c.glow, 0.5);
            }
          ],
          ...[...Array(22)].map((_, i) => [
            30 + i * 4.4 - (i > 8 ? (i - 8) * 1.2 : 0),
            (p, v, k) => {
              const a = i * 2.4 + 0.4,
                r = 2600,
                x = v.x + rnd(-110, 110),
                y = F0 + v.y - rnd(520, 1150);
              scene_.C.push({ a, x, y, X: x + Math.cos(a) * r, Y: y + Math.sin(a) * r * 0.8, t: scene_.t });
              k(7);
              SND.chain(0.8);
              SND.fist(0.5);
              sparks_(x, y, 9, 2600, p.c.glow);
              star_(x, y, 190, p.c.glow, a);
              shk = Math.max(shk, 8);
              jolt_(x, y, 0.25);
              if (i === 10) look_("mid", 1050, 2500, 6);
              if (i % 5 === 0) act(v, "held", 1);
            }
          ]),
          [
            122,
            (p, v) => {
              look_(p, 900, 1150, 40, -0.05 * p.f);
              act(p, "tug", 9);
              p.anim = p.c.mv.spread.anim;
              p.s = 10;
              stage_("burst", "120,70,200", 0.6);
            }
          ],
          ...[0, 1, 2, 3, 4, 5].map(i => [
            134 + i * 5,
            (p, v, k) => {
              for (let j = 0; j < 4; j++) {
                const c = scene_.C[(i * 4 + j) % 22];
                fxBolt(c.X * 0.4 + c.x * 0.6, c.Y * 0.4 + c.y * 0.6, c.x, c.y, j % 2 ? "255,255,255" : p.c.glow);
              }
              k(7);
              SND.beep(200 + i * 40, 0.08, 1.5);
              noise(0.12, 3600, "highpass", 0.3);
              shk = Math.max(shk, 10);
            }
          ]),
          [150, () => look_("mid", 1050, 2500, 9)],
          [
            176,
            (p, v) => {
              act(p, "tug", 3);
              jumpTo(p, 3);
              p.anim = p.c.mv.tug.anim;
              slow_(0.3, 0.5);
              SND.wind();
            }
          ],
          [
            214,
            (p, v, k) => {
              const y = F0 + v.y - 820;
              act(p, "tug", 1);
              jumpTo(p, 8);
              k(104);
              scene_.cut = scene_.t;
              kanji("千蛇", "#c9a6ff", 1200);
              SND.gong();
              SND.chain(2);
              for (let i = 0; i < 11; i++) fxSlash(v.x, y, i * 0.285 - 1.4, 2900, i % 3 ? p.c.glow : "255,255,255", 1.8);
              crash_(p, v.x, y, 1.6, { hs: 25, n: 11 });
              v.ts = 0;
              act(v, "fly", 1);
              v.vy = 5200;
              stage_("burst", "176,132,255");
              look_("mid", 900, 2500, 12);
            }
          ],
          [224, (p, v) => quake(p, (v.x - p.x) * p.f, 40)],
          [246, () => stage_("burst", "176,132,255", 0)],
          [262, () => {}]
        ),
      each(p, v, t) {
        if (t < 214) {
          v.y = -460 * sm01(20, 60, t) - 20 * Math.sin(t * 0.12);
          if (t > 176 && p.s > 3) p.s = 3;
        }
        p.lock = t < 16 ? [v.x, F0 + v.y - 860] : null;
      },
      // the chains themselves, over the picture
      over(g, p, v, t) {
        const C = scene_.C || [],
          q = scene_.cut ? cl((t - scene_.cut) / 14) : 0;
        if (q >= 1) return;
        g.lineCap = "round";
        for (const c of C) {
          const u = cl((t - c.t + 2) / 3),
            dy = v.y + 0,
            x = c.x,
            y = c.y + (scene_.cut ? 0 : v.y - (c.v0 === undefined ? (c.v0 = v.y) : c.v0)),
            X = lerp(c.X, x, q),
            Y = lerp(c.Y, y, q),
            ex = lerp(X, x, u),
            ey = lerp(Y, y, u);
          g.globalAlpha = 1 - q * q;
          for (const [w, cc, d] of [
            [30, "#1a1138", []],
            [17, p.c.steel[0], [34, 20]],
            [8, p.c.steel[1], [34, 20]]
          ]) {
            g.strokeStyle = cc;
            g.lineWidth = w;
            g.setLineDash(d);
            g.beginPath();
            g.moveTo(X, Y);
            g.lineTo(ex, ey);
            g.stroke();
          }
        }
        g.setLineDash([]);
        g.globalAlpha = 1;
      }
    }
  }
};
// she goes, or comes: a burst of violet smoke and a few leaves of light
const vanish = (p, back) => {
  const y = F0 + p.y - 720;
  smoke_(p.x, y + 300, back ? 6 : 12, 1500, { s: back ? 130 : 190, rgb: "120,92,190", back: 1 });
  for (let i = 0; i < 10; i++)
    P_("leaf", p.x + rnd(-120, 120), y + rnd(-500, 500), 0.25, rnd(100, 380), 60, { ro: Math.PI / 2, rgb: p.c.glow, al: 0.8 });
  P_("glow", p.x, y, 0.3, 300, 620, { rgb: p.c.glow, al: 0.8 });
  SND.swish(1);
  noise(0.3, 700, "lowpass", 0.4, 0, 0.8, 0.5);
};
