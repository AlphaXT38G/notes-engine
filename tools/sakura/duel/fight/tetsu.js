// ── 拳 Tetsu: bare fists. He is never still, never far: short blows that follow each other, a shoulder that goes through ──
// ── On the beat ──
// The next blow pressed as the one before lands (from the impact to 5 images after the stop), on a body or on a guard:
// his fists heat up, four times at most. Each step: +8 % and two images sooner; at four, his next heavy blow bites the guard
// and throws to the wall, and the heat is spent. A key hit before the impact breaks the beat. Lost when he is hit, or after 2 s without touching.
const HEAT_MAX = 4;
const tetsuKit = {
  ask(p, o, c) {
    if (c.seen || !/^[LMHK]$/.test(c.id)) return false;
    c.seen = 1;
    const k = p.k,
      m = p.mv;
    if (p.st !== "move" || !m || m.rank > 3) return false;
    if (p.touched && clk - k.at <= 0.085 && !k.early && k.on !== m) {
      k.on = m;
      k.n = Math.min(HEAT_MAX, (k.n || 0) + 1);
      k.t = 0;
      did(p, "beat" + k.n);
      SND.drum(0.35 + 0.12 * k.n);
      if (k.n === HEAT_MAX) SND.bell();
      const h = p.b && at2(p, p.b, p.b.hands.S);
      if (h) {
        ring(h[0], h[1], 150 + 50 * k.n, p.c.glow, 0.26);
        sparks_(h[0], h[1], 5 + 4 * k.n, 1500, "255,120,60");
      }
    } else if (!p.touched) k.early = 1;
    return false;
  },
  step(p, o, d) {
    const k = p.k,
      m = p.mv;
    k.t = (k.t || 0) + d;
    if (k.n && k.t > 2) k.n = 0;
    if (p.st !== "move" || m !== k.mv) k.early = 0;
    if (p.st === "move" && m && m !== k.mv) {
      if (k.n && !m.heat && /^[cfj]?[LMHK]$/.test(m.key)) {
        const full = k.n === HEAT_MAX && /H$/.test(m.key) && !m.air;
        p.mv = {
          ...m,
          heat: k.n,
          dmg: Math.round(m.dmg * (1 + 0.08 * k.n)),
          ...(full ? { wall: 1, push: 1500, big: 1, launch: 0, full: 1 } : {})
        };
        if (p.s < m.st - 3) jumpTo(p, p.s + 2);
        if (full) {
          k.n = 0;
          p.flash = 1;
          did(p, "full");
        }
      }
      k.mv = p.mv;
    }
    if (k.n && p.b && Math.random() < d * 14 * k.n) {
      const h = at2(p, p.b, p.b.hands[Math.random() < 0.5 ? "S" : "N"]);
      embers_(h[0], h[1], 1, "255,120,60", { w: 50, h: 50 });
    }
  },
  touch(p, o, m, guarded) {
    p.k.at = clk;
    p.k.t = 0;
    if (guarded && m.full) o.gd -= 40;
  },
  hurt(p) {
    p.k.n = 0;
  },
  // his fists glow, more and more; four strokes at his feet say how many, without a number
  draw(p, o, g, t) {
    const n = p.k.n || 0;
    if (!n) return;
    const full = n === HEAT_MAX && Math.floor(t * 10) & 1;
    if (p.b)
      for (const s of ["S", "N"]) {
        const h = at2(p, p.b, p.b.hands[s]);
        for (const [r, c, al] of [
          [62 + 16 * n, "232,50,43", 0.16 + 0.09 * n],
          [30 + 9 * n, full ? "255,255,255" : "255,150,70", 0.3 + 0.12 * n]
        ]) {
          g.fillStyle = `rgba(${c},${al})`;
          g.beginPath();
          g.arc(h[0], h[1], r * (1 + 0.08 * Math.sin(t * 22)), 0, TAU);
          g.fill();
        }
      }
    for (let i = 0; i < HEAT_MAX; i++) {
      const x = p.x + (i - 1.5) * 190;
      g.fillStyle = i < n ? (full ? "#fff" : "#e8322b") : "rgba(20,10,30,.45)";
      g.strokeStyle = "rgba(20,10,30,.8)";
      g.lineWidth = 8;
      g.beginPath();
      g.moveTo(x - 82, F0 + 96);
      g.lineTo(x + 46, F0 + 46);
      g.lineTo(x + 82, F0 + 56);
      g.lineTo(x - 46, F0 + 106);
      g.closePath();
      g.fill();
      if (i < n) g.stroke();
    }
  },
  play(p, o, a, c) {
    // on a guard too he goes on, in rhythm
    if (p.st === "move" && p.touched && !c.cmd && clk - p.k.at < 0.05 && p.k.on !== p.mv && Math.random() < [0.05, 0.12, 0.25][level])
      c.cmd = { id: p.k.n >= 3 ? "H" : p.mv.rank === 1 ? "M" : "H", s: 0 };
  }
};
CH.tetsu = {
  kit: tetsuKit,
  name: "TETSU",
  kanji: "拳",
  style: "Fists",
  line: "Always in your face: the fastest blows, a charge nothing stops, a fist that slips under yours.",
  superName: "Hyakuhachi",
  // what only he can do, as the menu says it (L M H K S...: his keys; ~: a word between two)
  own: {
    name: "On the beat",
    keys: ["L", "~as it lands", "M"],
    text: "Press the next blow as the one before lands: his fists heat up. After four, a heavy throws to the wall."
  },
  size: 1.02,
  hp: 1100,
  walk: 820,
  back: 640,
  jump: 2440,
  w: 540,
  tall: 1440,
  glow: "255,150,60",
  core: "255,232,190",
  stars: [3, 5, 1],
  blunt: 1,
  lieW: 0,
  S: { y: -92, p: 5, l: 10, n: 6, tw: 0.1, Su: -54, Sf: 120, Nu: -84, Nf: 134, Lx: 125, Rx: -150, Rr: -30, w: 0 },
  C: { y: -330, p: 14, l: 26, n: 4, Su: -36, Sf: 118, Nu: -66, Nf: 130, Lx: 170, Rx: -150, Rr: -38 },
  AIR: { l: 12, p: 4, Lh: -40, Ln: 74, Rh: -96, Rn: 64, Lr: -20, Rr: -44, Su: -30, Sf: 104, Nu: -70, Nf: 120 },
  TUCK: { Lh: 0, Ln: 112, Rh: -34, Rn: 118, l: 20 },
  BALL: { Lh: 14, Ln: 128, Rh: 0, Rn: 130, l: 46, n: 36, Su: -50, Sf: 110, Nu: -60, Nf: 116 },
  DROP: { Lh: -66, Ln: 30, Rh: -98, Rn: 38, Lr: -30, Rr: -40, l: 6 },
  GUARD: { y: -104, l: 16, p: 4, n: 10, tw: 0.05, Su: -30, Sf: 122, Nu: -46, Nf: 128, Lx: 118, Rx: -165, Rr: -20 },
  CGUARD: { y: -340, l: 26, p: 12, n: 8, Su: -20, Sf: 116, Nu: -36, Nf: 122 },
  JOLT: { Su: -38, Sf: 130, Nu: -52, Nf: 134 },
  PARRY: { y: -100, l: 0, tw: -0.3, Su: -60, Sf: 130, Nu: -20, Nf: 110, f: "calm" },
  BEAT: [
    [{ Nu: -10 }, { y: -116, l: 18, tw: 0.6, Nu: 14, Nf: 40, Su: -70, Sf: 130, x: 46 }, { Nu: 4 }],
    [{ Su: -20 }, { y: -60, l: -4, tw: -0.2, Su: 62, Sf: 50, x: 30 }, { Su: 70 }],
    [{ Nu: -40 }, { y: -160, l: 30, tw: 0.5, Nu: -52, Nf: 20, x: 36 }, { Nu: -60 }]
  ],
  G: { s: 118, up: 56, run: 255, runUp: 150 },
  gait: { bob: 26 },
  RUN: { y: -120, l: 30, p: 14, n: -2 },
  stride: { a: { Su: -124, Sf: 88, Nu: -24, Nf: 96 }, b: { Su: -18, Sf: 96, Nu: -128, Nf: 84 } },
  last: { move: "fin", from: 1250, to: -820, line: 0.05 },
  ai: { far: ["sp3", "sp3", "sp1"] },
  rush: { keys: ["L", "M", "cM", "L", "M", "H", "K"], gap: 14, end: "cH" },
  po(S, C, c, back) {
    return {
      // on his toes, always
      stand: cycle(
        S,
        [
          [0, { y: S.y + 6, l: S.l, Lr: 0, Su: S.Su, Nu: S.Nu }],
          [0.25, { y: S.y - 20, l: S.l + 2.6, tw: 0.16, Su: S.Su - 5 }],
          [0.5, { y: S.y + 8, Lr: 4, l: S.l + 0.6, Nu: S.Nu - 5 }],
          [0.75, { y: S.y - 20, l: S.l + 2, tw: 0.04, Su: S.Su + 3 }]
        ],
        76
      ),
      // cracks his knuckles, rolls his neck, up go the fists
      intro: c(
        [
          [12, {}],
          [24, { Su: -60, Sf: 104, Nu: -64, Nf: 100, l: 14, n: 16 }],
          [30, { n: 24 }],
          [36, { n: -14, Su: -60, Nu: -64 }],
          [44, { n: 0, Nu: -20, Nf: 60, tw: 0.7, l: 16, f: "shout" }, "x"],
          [50, { Nu: -40, Nf: 110, tw: 0.2 }],
          [56, { Su: -6, Sf: 10, tw: -0.4, l: 14 }, "x"],
          [62, { f: "calm" }],
          [76, S, "s"]
        ],
        80,
        { ...S, y: -14, p: 0, l: 0, n: 4, tw: 0, Su: -96, Sf: 24, Nu: -94, Nf: 24, Lx: 90, Rx: -90, Rr: 0 }
      ),
      // one fist to the sky
      win: c(
        [
          [14, { y: -60, l: 12, Nu: -110, Nf: 100, n: 10 }],
          [26, { y: -6, l: -8, p: -4, n: -16, tw: 0.4, Nu: 86, Nf: 6, Su: -108, Sf: 70, Lx: 100, Rx: -100, Rr: 0, f: "shout" }, "x"],
          [60, { l: -6, Nu: 88 }],
          [90, { f: "calm", n: -10 }]
        ],
        1e6
      )
    };
  },
  blows(S, C) {
    const F = this,
      B = o => blow(F, { hit: "S", ...o }),
      D = o => blow(F, { hit: "S", ...o }, C),
      J = o => blow(F, { air: 1, hit: "S", ...o });
    // the hundred fists: one then the other, never at the same height
    const barrage = (t0, n, g, x0, dx) => {
      const K = [],
        H = [2, -10, 9, -4, 14, -14, 5, 0];
      for (let i = 0; i < n; i++) {
        const t = t0 + i * g,
          h = H[i % 8],
          x = x0 + dx * i;
        K.push(
          i % 2
            ? [t, { x, Nu: h, Nf: 4, Su: -76, Sf: 136, tw: 0.95, l: 20 + h * 0.3, Nz: 1.12, Sz: 1 }]
            : [t, { x, Su: h + 4, Sf: 4, Nu: -96, Nf: 138, tw: -0.35, l: 16 + h * 0.3, Sz: 1.12, Nz: 1 }]
        );
      }
      return K;
    };
    const comets = (p, n = 3) => {
      for (let i = 0; i < n; i++) {
        const y = F0 + p.y - 840 + rnd(-330, 280),
          v = rnd(4200, 6200);
        P_("splash", p.x + p.f * rnd(180, 380), y, rnd(0.09, 0.15), rnd(46, 74), 40, {
          vx: p.f * v,
          ro: 0,
          run: 0.012,
          asp: 0.62,
          rgb: i % 3 || p.c.manga ? p.c.glow : "255,255,255",
          al: 0.9
        });
      }
    };
    return {
      L: B({
        hi: 1,
        st: 4,
        ac: 3,
        rc: 7,
        dmg: 28,
        hs: 15,
        bs: 11,
        keys: [
          [2, { x: 6, tw: 0.1, Su: -40, Sf: 112 }],
          [4.4, { x: 56, l: 16, p: 8, tw: -0.42, Su: -3, Sf: 5, Nu: -80, Nf: 138, Lx: S.Lx + 60, y: -104, Rr: -38, Sz: 1.08 }, "x"],
          [7, { Su: -5 }]
        ]
      }),
      M: B({
        hit: "N",
        st: 7,
        ac: 3,
        rc: 12,
        dmg: 58,
        hs: 20,
        bs: 14,
        keys: [
          [4, { x: -10, tw: -0.35, l: 4, Nu: -128, Nf: 120, Lx: S.Lx + 20, Ly: 30 }],
          [
            7.6,
            {
              x: 110,
              Lx: S.Lx + 120,
              Ly: 0,
              l: 26,
              p: 12,
              tw: 1.05,
              Nu: -1,
              Nf: 3,
              Su: -70,
              Sf: 134,
              y: -130,
              Rr: -52,
              Nz: 1.12,
              f: "shout"
            },
            "x"
          ],
          [12, { l: 28, Nu: -4 }]
        ]
      }),
      // from the hips to the fist, the whole body turning: a hook that ends across him
      H: B({
        hi: 1,
        hit: "N",
        st: 12,
        ac: 4,
        rc: 20,
        dmg: 100,
        hs: 26,
        bs: 17,
        push: 1000,
        big: 1,
        keys: [
          [7.5, { x: -30, y: -170, l: -4, p: -4, tw: -0.9, Nu: -168, Nf: 60, Su: -44, Sf: 110, Lx: S.Lx - 10 }],
          [9.5, { Lx: S.Lx + 80, Ly: 50 }],
          [
            13,
            {
              x: 200,
              Lx: S.Lx + 250,
              Ly: 0,
              y: -150,
              l: 22,
              p: 12,
              tw: 1.1,
              Nu: 8,
              Nf: 20,
              Su: -110,
              Sf: 120,
              Rr: -56,
              Nz: 1.25,
              f: "shout"
            }
          ],
          [16.5, { x: 226, l: 34, tw: 1.3, Nu: -14, Nf: 78, Nz: 1.1 }],
          [23, { l: 36, Nu: -20, Nf: 92 }]
        ]
      }),
      // a roundhouse to the head
      K: B({
        kick: 1,
        hit: "R",
        st: 9,
        ac: 4,
        rc: 17,
        dmg: 62,
        hs: 21,
        bs: 14,
        push: 950,
        keys: [
          [5, { x: 30, y: -60, l: 6, p: -4, tw: 0.3, Rk: 1, Rh: -20, Rn: 120, Rr: 0, Lx: S.Lx + 40 }],
          [
            9.6,
            {
              x: 90,
              y: -26,
              l: -34,
              p: -26,
              n: 14,
              tw: 0.7,
              Rh: 36,
              Rn: 2,
              Rr: 88,
              Rz: 1.12,
              Su: -60,
              Sf: 120,
              Nu: -130,
              Nf: 40,
              f: "shout"
            },
            "x"
          ],
          [13, { Rh: 32, l: -32 }],
          [18, { Rh: -10, Rn: 110, Rr: 20, l: 4, p: 0 }]
        ]
      }),
      cL: D({
        low: 1,
        st: 4,
        ac: 3,
        rc: 8,
        dmg: 26,
        hs: 14,
        bs: 10,
        keys: [
          [2.4, { Su: -60, Sf: 120 }],
          [4.6, { x: 46, l: 42, tw: -0.3, Su: -26, Sf: 6, Lx: C.Lx + 44 }, "x"],
          [8, { l: 40 }]
        ]
      }),
      // to the liver
      cM: D({
        hit: "N",
        st: 7,
        ac: 3,
        rc: 13,
        dmg: 56,
        hs: 21,
        bs: 13,
        keys: [
          [4.4, { l: 14, tw: -0.6, Nu: -140, Nf: 100 }],
          [7.8, { x: 96, l: 36, p: 14, tw: 1.1, Nu: -10, Nf: 30, Lx: C.Lx + 90, y: -300, Su: -50, Nz: 1.12, f: "shout" }, "x"],
          [12, { l: 38 }]
        ]
      }),
      // the uppercut: from the knees to the sky
      cH: D({
        hit: "N",
        up: 1,
        st: 8,
        ac: 5,
        rc: 25,
        dmg: 92,
        hs: 26,
        bs: 16,
        launch: -2200,
        big: 1,
        keys: [
          [5.4, { y: -400, l: 40, tw: -0.4, Nu: -110, Nf: 70, Su: -40 }],
          [9.6, { x: 100, y: -60, l: 4, p: -2, tw: 1, Nu: 34, Nf: 50, Lx: C.Lx + 60, Rr: -58, Su: -90, Sf: 120, Nz: 1.15, f: "shout" }],
          [13, { x: 120, y: 30, l: -20, p: -12, n: -22, tw: 0.9, Nu: 80, Nf: 8, Rr: -70, Lr: -20 }],
          [19, { Nu: 84, y: 0 }]
        ]
      }),
      cK: D({
        kick: 1,
        hit: "R",
        low: 1,
        kd: 1,
        st: 7,
        ac: 4,
        rc: 19,
        dmg: 52,
        hs: 20,
        bs: 12,
        keys: [
          [4.4, { y: -410, l: 24, p: 10, Rk: 1, Rh: -70, Rn: 110, Rr: -10 }],
          [8, { x: 60, y: -430, l: -14, p: -26, tw: 0.5, Rh: -20, Rn: 2, Rr: 66, Rz: 1.08, Su: -100, Sf: 70, f: "shout" }, "x"],
          [12, { Rh: -16 }],
          [17, { Rh: -60, Rn: 90, Rr: 0 }]
        ]
      }),
      // over the guard: a heel that comes down
      fH: B({
        kick: 1,
        over: 1,
        hit: "R",
        st: 20,
        ac: 4,
        rc: 19,
        dmg: 86,
        hs: 24,
        bs: 15,
        big: 1,
        keys: [
          [8, { x: 60, y: -40, l: 4, Rk: 1, Rh: -10, Rn: 90, Lx: S.Lx + 60 }],
          [14, { x: 120, y: -4, l: -22, p: -20, n: 20, tw: 0.4, Rh: 84, Rn: 4, Rr: 60, Su: -90, Sf: 90, Nu: -140, Nf: 50, Lr: -20 }],
          [17, { Rh: 90 }],
          [21, { x: 160, y: -60, l: 14, p: 8, Rh: -8, Rn: 2, Rr: 20, Rz: 1.12, Lr: 0, f: "shout" }],
          [23.5, { y: -170, l: 26, Rh: -34, Rn: 10, Rr: 0 }]
        ]
      }),
      jL: J({
        st: 4,
        ac: 6,
        rc: 8,
        dmg: 30,
        hs: 17,
        bs: 11,
        keys: [
          [2.4, { Su: -40, Sf: 120 }],
          [5, { Su: -16, Sf: 6, l: 22, tw: -0.3 }, "x"],
          [11, { Su: -18 }]
        ]
      }),
      jM: J({
        hit: "N",
        st: 6,
        ac: 7,
        rc: 11,
        dmg: 54,
        hs: 20,
        bs: 13,
        keys: [
          [4, { Nu: -150, Nf: 90, tw: -0.5, l: -4 }],
          [7, { Nu: -18, Nf: 8, l: 30, tw: 1, Nz: 1.12, Lh: -20, Ln: 90, f: "shout" }, "x"],
          [13, { Nu: -24 }]
        ]
      }),
      // both fists as a hammer
      jH: J({
        hit: "N",
        st: 10,
        ac: 6,
        rc: 14,
        dmg: 82,
        hs: 24,
        bs: 16,
        spike: 1,
        big: 1,
        keys: [
          [7, { Su: 104, Sf: 50, Nu: 108, Nf: 44, l: -26, p: -10, Lh: -60, Ln: 100, Rh: -116, Rn: 90 }],
          [11.6, { Su: -16, Sf: 6, Nu: -14, Nf: 6, l: 38, p: 14, Lh: 0, Ln: 90, Rh: -60, Rn: 80, Nz: 1.15, f: "shout" }],
          [15, { Su: -60, Nu: -58, l: 52 }]
        ]
      }),
      jK: J({
        kick: 1,
        hit: "R",
        st: 5,
        ac: 10,
        rc: 9,
        dmg: 52,
        hs: 19,
        bs: 12,
        keys: [
          [3, { Rh: 10, Rn: 120, Lh: -10, Ln: 120, l: 6 }],
          [6, { Rh: -14, Rn: 0, Rr: 40, Rz: 1.1, Lh: -34, Ln: 124, l: -22, p: -16, f: "shout" }, "x"],
          [16, { Rh: -16 }]
        ]
      }),
      ...three("sp1", s =>
        B({
          name: "Hyakuretsu",
          hit: ["S", "N"],
          st: 7,
          ac: 27 + 4 * s,
          rc: 18,
          gap: 4,
          multi: 7 + s,
          dmg: 15,
          hs: 16,
          bs: 9,
          push: 250,
          last: { dmg: 44, hs: 28, big: 1, kd: 1, push: 1300, stage: 1 },
          cine: s === 2 ? "rain" : 0,
          keys: [
            [4, { x: -10, y: -130, l: 2, tw: 0.8, Su: -120, Sf: 120, Lx: S.Lx + 40 }],
            ...barrage(8, 7 + s, 4, 60, 16).map(k => [
              k[0],
              { ...k[1], y: -140, p: 10, Lx: S.Lx + 110, Rx: S.Rx + 20, Rr: -48, f: "shout" }
            ]),
            [37 + 4 * s, { l: 30 }]
          ],
          ev: [...Array(7 + s)].map((_, i) => [
            7 + i * 4,
            p => {
              comets(p);
              SND.swish(0.5);
            }
          ])
        })
      ),
      // straight up, turning on himself
      ...three("sp2", s =>
        B({
          name: "Shōtenken",
          hit: "N",
          reach: 640, // two bodies are never closer than 505
          up: 1,
          st: 5,
          ac: 16,
          rc: 29 + 2 * s,
          gap: 6,
          multi: 3,
          dmg: 34,
          last: { dmg: 58 + 14 * s, hs: 32, big: 1, stage: 1 },
          hs: 26,
          bs: 16,
          launch: -2350,
          inv: [0, 8 + 3 * s],
          jump: [5, -1980 - 160 * s, 300],
          cine: s === 2 ? "heaven" : 0,
          keys: [
            [3.4, { y: -380, l: 44, p: 14, tw: -0.5, Nu: -110, Nf: 80, Su: -40 }],
            [
              6,
              {
                x: 90,
                y: 0,
                l: 0,
                tw: 1,
                Nu: 50,
                Nf: 40,
                Lk: 1,
                Rk: 1,
                Lh: -20,
                Ln: 110,
                Rh: -98,
                Rn: 8,
                Rr: -66,
                Nz: 1.18,
                f: "shout",
                flip: 1
              }
            ],
            [8.5, { Nu: 84, Nf: 4, l: -10, n: -16, flip: 0 }],
            [11, { flip: -1 }],
            [13.5, { flip: 0 }],
            [16, { flip: 1, Nu: 88 }],
            [24, { l: -6, Nu: 70, Nf: 50 }],
            [36, { Lh: -70, Ln: 30, Rh: -98, Rn: 34, l: 12, Nu: -60, Nf: 110, Su: -40, Sf: 110 }]
          ],
          ev: [
            [
              6,
              p => {
                for (let i = 0; i < 14; i++)
                  P_("flame", p.x + rnd(-120, 120), F0 - rnd(0, 300), rnd(0.3, 0.6), rnd(90, 170), 20, {
                    vy: -rnd(1500, 3600),
                    rgb: p.c.glow,
                    al: 0.8
                  });
                SND.fire(0.6);
              }
            ]
          ]
        })
      ),
      // the iron mountain: nothing stops the shoulder, and the wall sends him back
      ...three("sp3", s =>
        B({
          name: "Tetsuzan",
          hit: "N",
          st: 14 - s,
          ac: 5,
          rc: 23,
          dmg: 98 + 12 * s,
          hs: 30,
          bs: 17,
          armor: [2, 17],
          big: 1,
          wall: 1,
          push: 2600,
          ghost: 1,
          cine: s === 2 ? "inch" : 0,
          keys: [
            [
              8 - s,
              { y: -230, l: 30, p: 16, n: -8, tw: -0.8, Nu: -150, Nf: 70, Su: -60, Sf: 120, Lx: S.Lx + 40, Rx: S.Rx - 40, Rr: -46, x: -30 }
            ],
            [12 - s, { Lx: S.Lx + 300, Ly: 60, x: 240 }],
            [
              14.4 - s,
              {
                x: 560 + 110 * s,
                Lx: S.Lx + 560 + 110 * s,
                Ly: 0,
                Rx: S.Rx + 330 + 110 * s,
                y: -210,
                l: 34,
                p: 18,
                tw: 1.15,
                Nu: -8,
                Nf: 14,
                Su: -110,
                Sf: 110,
                Rr: -58,
                Nz: 1.25,
                f: "shout"
              },
              "x"
            ],
            [21, { x: 580 + 110 * s }]
          ],
          ev: [
            [
              11 - s,
              p => {
                smoke_(p.x, F0 - 20, 8, 1400, { flat: 1 });
                SND.drum(0.5);
              }
            ],
            [
              14 - s,
              p => {
                P_("shock", p.x + p.f * 320, F0 - 840, 0.3, 60, 460, { asp: 0.4, rgb: p.c.glow });
                for (let i = 0; i < 9; i++)
                  P_("leaf", p.x + p.f * rnd(-300, 300), F0 - rnd(300, 1300), 0.22, rnd(200, 480), 300, {
                    asp: 1,
                    vx: p.f * 2400,
                    al: 0.7
                  });
              }
            ]
          ]
        })
      ),
      ...three("sp4", s =>
        waits(
          F,
          "Nagare",
          { y: -150, l: 24, p: 8, n: 12, tw: -0.3, Su: -100, Sf: 40, Nu: -104, Nf: 36, Lx: S.Lx + 20, f: "calm" },
          { cdmg: 120 + 20 * s, staged: "cross", back: "H" }
        )
      ),
      super: B({
        name: "",
        hit: "N",
        rank: 5,
        super: 1,
        ghost: 1,
        st: 7,
        ac: 9,
        rc: 34,
        dmg: 60,
        hs: 40,
        bs: 24,
        big: 1,
        inv: [0, 12],
        keys: [
          [4, { y: -220, l: 36, p: 20, tw: -0.8, Nu: -160, Nf: 70, x: -20 }],
          [7.6, { x: 480, y: -190, l: 34, tw: 1, Nu: -4, Nf: 6, Lk: 1, Lh: -20, Ln: 40, Rk: 1, Rh: -138, Rn: 14, Nz: 1.2, f: "shout" }],
          [14, { x: 900, Lk: 0, Rk: 0, Lx: S.Lx + 960, Rx: S.Rx + 840 }]
        ]
      }),
      jS: J({
        name: "Kakato-otoshi",
        kick: 1,
        hit: "R",
        rank: 4,
        dive: 1,
        ghost: 1,
        st: 9,
        ac: 34,
        rc: 8,
        dmg: 82,
        hs: 26,
        bs: 15,
        big: 1,
        kd: 1,
        ev: DIVE,
        keys: [
          [4, { ...F.BALL, rot: 150 }],
          [
            9,
            {
              rot: 360,
              l: -10,
              p: -10,
              n: 10,
              Rh: -26,
              Rn: 2,
              Rr: 50,
              Rz: 1.15,
              Lh: -10,
              Ln: 128,
              Su: -120,
              Sf: 60,
              Nu: -150,
              Nf: 40,
              f: "shout"
            },
            "x"
          ],
          [43, {}]
        ]
      }),
      // only for his scenes: the straight that ends everything, the blow behind his back
      fin: B({
        hit: "N",
        st: 14,
        ac: 4,
        rc: 40,
        dmg: 0,
        big: 1,
        keys: [
          [9, { x: -40, y: -200, l: -6, p: -4, tw: -0.9, Nu: -172, Nf: 70, Su: -20, Sf: 60, Lx: S.Lx - 20 }],
          [
            14.6,
            { x: 300, Lx: S.Lx + 340, y: -170, l: 32, p: 16, tw: 1.2, Nu: -2, Nf: 2, Su: -130, Sf: 80, Rr: -58, Nz: 1.3, f: "shout" },
            "x"
          ],
          [40, { x: 310, Nu: -3 }]
        ]
      }),
      behind: B({
        hit: "N",
        st: 10,
        ac: 4,
        rc: 30,
        dmg: 0,
        big: 1,
        keys: [
          [1, { flip: -1, y: -40, l: -4, Nu: -96, Nf: 20, Su: -96, Sf: 20, tw: 0, n: 16 }],
          [7, { flip: -1, y: -120, l: 10, tw: 0.6, Nu: -60, Nf: 120 }],
          [10.4, { flip: -1, y: -90, l: -26, p: -10, tw: -0.9, Nu: 178, Nf: 4, n: 8, Nz: 1.25, f: "shout" }, "x"],
          [26, { flip: -1 }],
          [34, { flip: 0 }],
          [40, { flip: 1 }]
        ]
      })
    };
  },
  scenes: {
    // Hyakuretsu, stronger: the fists become a storm
    rain: {
      len: 128,
      beats: [84],
      k: 1.4,
      steps: () => {
        const T = [...Array(20)].map((_, i) => 4 + i * 3.2);
        return steps_(
          [
            0,
            (p, v) => {
              stage_("burst", "255,150,60");
              act(p, "sp12", 2);
              p.x = v.x - p.f * 690;
              v.ts = 9;
              v.tk = 0.3;
              look_("mid", 840, 1500, 12, -0.05 * p.f);
              SND.fire();
            }
          ],
          ...T.map((t, i) => [
            t,
            (p, v, k) => {
              if (i % 7 === 0) {
                act(p, "sp12", 1);
                jumpTo(p, 7);
              }
              const x = v.x - p.f * rnd(20, 130),
                y = F0 - rnd(420, 1240);
              k(i < 19 ? 5 : 8);
              act(v, i % 2 ? "hitH" : "hitL", 1);
              star_(x, y, 220, p.c.glow, rnd(-1, 1));
              P_("shock", x, y, 0.2, 40, 190, { rgb: p.c.glow });
              for (let j = 0; j < 4; j++) {
                const yy = F0 - rnd(380, 1280);
                P_("splash", p.x + p.f * rnd(150, 350), yy, rnd(0.08, 0.14), rnd(52, 84), 40, {
                  vx: p.f * rnd(4600, 6800),
                  run: 0.012,
                  asp: 0.62,
                  rgb: j % 3 ? p.c.glow : "255,255,255"
                });
              }
              SND.fist(0.7);
              shk = Math.max(shk, 9);
              jolt_(x, y, 0.25);
            }
          ]),
          [
            70,
            (p, v) => {
              stage_("void");
              p.x = v.x - p.f * 850;
              act(p, "fin", 2);
              slow_(0.2, 0.5);
              look_("mid", 820, 1700, 14, 0.04 * p.f);
              fxCharge(p.x - p.f * 260, F0 - 820, 22, p.c.glow, 0.2);
            }
          ],
          [
            84,
            (p, v, k) => {
              const x = v.x - p.f * 40,
                y = F0 - 860;
              k(52);
              crash_(p, x, y, 0.9, { hs: 15 });
              act(v, "fly", 1);
              v.ts = 0;
              v.y = -4;
              v.vy = -1300;
              v.vx = p.f * 2300;
              stage_("speed", "255,150,60");
              look_("mid", 900, 2300, 10);
              P_("shock", x, y, 0.4, 80, 900, { asp: 0.45, rgb: p.c.glow });
            }
          ],
          [104, () => stage_("speed", "255,150,60", 0)]
        );
      }
    },
    // Shōtenken, stronger: he sends him to the sky, turns his back, and waits
    heaven: {
      len: 172,
      beats: [112],
      k: 1.6,
      steps: () =>
        steps_(
          [
            0,
            (p, v, k) => {
              k(34);
              stage_("burst", "255,150,60");
              act(p, "cH", 1);
              jumpTo(p, 9);
              p.y = 0;
              p.x = v.x - p.f * 470;
              v.y = -90;
              act(v, "fly", 2);
              crash_(p, v.x, F0 - 1180, 0.55, { hs: 22, n: 7 });
              look_("mid", 1150, 1500, 16, -0.07 * p.f);
              slow_(0.25, 0.4);
            }
          ],
          [
            6,
            (p, v) => {
              v.vy = -6100;
              v.vx = 0;
              SND.boom(0.6);
              for (let i = 0; i < 34; i++) {
                const a = i * 0.7;
                P_("flame", v.x + Math.cos(a) * 180, F0 - i * 70, rnd(0.4, 0.8), rnd(110, 200), 20, {
                  vy: -rnd(1200, 3800),
                  vx: -Math.sin(a) * 900,
                  rgb: p.c.glow,
                  al: 0.85,
                  back: i % 2,
                  w8: i * 0.012
                });
              }
              look_(v, () => -v.y + 500, 2300, 12);
            }
          ],
          [30, () => stage_("moon", "255,170,214")],
          [
            58,
            p => {
              look_(p, 800, 1500, 40);
              stage_("void");
              act(p, "behind", 4);
              SND.wind();
            }
          ],
          [66, () => look_("mid", 900, 2100, 5)],
          [
            102,
            p => {
              p.hold_ = 0;
            }
          ],
          [
            112,
            (p, v, k) => {
              const y = F0 - 860;
              v.y = -250;
              v.vy = 0;
              k(74);
              crash_(p, v.x, y, 1.1, { hs: 20 });
              act(v, "fly", 1);
              v.vy = -900;
              v.vx = p.f * 2700;
              kanji("天", "#ffc46b", 700);
              stage_("speed", "255,150,60");
              look_("mid", 900, 2500, 12);
            }
          ],
          [136, () => stage_("speed", "255,150,60", 0)]
        ),
      each(p, v, t, f) {
        if (t > 6 && t < 58 && v.y > -7000) v.vy = Math.min(v.vy, -3000);
        if (t >= 58 && t < 112) {
          p.x = glide_(p.x, v.x - p.f * 560, 0.2, f);
          const u = (112 - t) / 54;
          v.y = -250 - 5200 * u * u - 900 * u;
          v.vy = 0;
          if (p.s > 7 && t < 104) p.s = 7;
          if (t > 84)
            for (let i = 0; i < 2; i++)
              P_("leaf", v.x + rnd(-160, 160), F0 + v.y - rnd(700, 1500), 0.2, rnd(160, 360), 200, { ro: Math.PI / 2, al: 0.6 });
        }
      }
    },
    // Tetsuzan, stronger: the fist rests on him. One inch.
    inch: {
      len: 150,
      beats: [62],
      k: 2,
      steps: () =>
        steps_(
          [
            0,
            (p, v) => {
              stage_("void");
              act(v, "stun", 2);
              v.ts = 9;
              v.tk = 0.06;
              act(p, "fin", 3);
              jumpTo(p, 13);
              p.x = v.x - p.f * 850;
              look_("mid", 860, 1350, 9);
              SND.wind();
              hs = 6;
            }
          ],
          ...[14, 30, 46].map((t, i) => [
            t,
            (p, v) => {
              tone(58, 0.5, 0.8, 0, 40);
              P_("ring", v.x - p.f * 120, F0 - 850, 0.5, 900 - i * 160, 60, { rgb: p.c.glow, e: 1.5, in: 0.1 });
              post.to = 0.2;
              shk = Math.max(shk, 4);
              fxCharge(v.x - p.f * 200, F0 - 850, 12, p.c.glow, 0.2);
            }
          ]),
          [
            62,
            (p, v, k) => {
              const x = v.x,
                y = F0 - 850;
              k(88);
              act(p, "fin", 1);
              jumpTo(p, 14.6);
              impact(9, "255,120,40");
              hs = 22;
              shk = 44;
              SND.boom(1.3);
              SND.gong();
              SND.fist(1.4);
              wave_(x, y, 1.3, 0.8);
              jolt_(x, y, 1.8);
              stage_("speed", "255,150,60");
              // the blow comes out of his back
              for (let i = 0; i < 5; i++)
                P_("shock", x + p.f * (80 + i * 190), y, 0.5, 60 + i * 30, 360 + i * 150, {
                  asp: 0.32,
                  rgb: i % 2 ? "255,255,255" : p.c.glow,
                  w8: i * 0.03
                });
              for (let i = 0; i < 60; i++) {
                const a = rnd(-0.38, 0.38);
                P_("streak", x, y, rnd(0.3, 0.8), rnd(10, 26), 2, {
                  vx: p.f * Math.cos(a) * rnd(3000, 9000),
                  vy: Math.sin(a) * rnd(2000, 6000),
                  drag: 2.4,
                  run: 0.03,
                  asp: 0.5,
                  rgb: i % 3 ? p.c.glow : "255,255,255"
                });
              }
              fxBoom(x + p.f * 200, y, 0.7, p.c.glow);
              v.ts = 0;
              act(v, "fly", 1);
              v.y = -120;
              v.vy = -700;
              v.vx = p.f * 6200;
              look_(v, 850, 2300, 14, 0.05 * p.f);
            }
          ],
          [
            80,
            (p, v) => {
              if (Math.abs(v.x) >= ARENA) scene_.hitWall = 1;
            }
          ],
          [104, () => stage_("speed", "255,150,60", 0)],
          [112, () => look_("mid", 820, 2100, 6)]
        ),
      each(p, v, t) {
        if (t > 62 && !scene_.wall && (Math.abs(v.x) >= ARENA + 120 || t > 90)) {
          scene_.wall = 1;
          v.x = cl(v.x, -ARENA - 120, ARENA + 120);
          v.vx = -p.f * 500;
          v.vy = -900;
          fxBoom(v.x, F0 + v.y - 700, 0.7, p.c.glow);
          quake(v, 0, 34);
          P_("crack", v.x + p.f * 100, F0 - 800, 0.5, 500, 900, { rgb: "255,244,226", back: 1 });
        }
      }
    },
    // Nagare: his blow slides past the cheek; ours was already on its way
    cross: {
      len: 112,
      beats: [30],
      k: 1.6,
      steps: () =>
        steps_(
          [
            0,
            (p, v) => {
              stage_("void");
              slow_(0.5, 0.3);
              act(v, "grab", 2);
              jumpTo(v, 5);
              v.ts = 9;
              v.tk = 0.1;
              act(p, "fin", 2);
              jumpTo(p, 6);
              p.x = v.x - p.f * 840;
              look_("mid", 1000, 1250, 14, 0.09 * p.f);
              P_("leaf", p.x, F0 - 1130, 0.5, 700, 900, { al: 0.8, rgb: "200,220,255" });
              post.to = 0.3;
              SND.wind();
            }
          ],
          [
            30,
            (p, v, k) => {
              const x = v.x - p.f * 30,
                y = F0 - 1090;
              jumpTo(p, 14.6);
              k(scene_.o.dmg * 0.85);
              crash_(p, x, y, 1, { hs: 20, n: 8 });
              sparks_(x, y, 30, 5200, "255,240,220", { an: p.f > 0 ? 0 : Math.PI, sp: 0.5 });
              v.ts = 0;
              act(v, "fly", 1);
              v.y = -20;
              v.vy = -1500;
              v.vx = p.f * 1500;
              stage_("burst", "255,150,60");
              look_("mid", 900, 1900, 12);
              kanji("返", "#ffc46b", 500);
            }
          ],
          [60, () => stage_("burst", "255,150,60", 0)],
          [74, () => {}]
        ),
      each(p, v, t) {
        if (t < 30 && p.s > 12.5) p.s = 12.5;
        if (t > 30 && t < 56) {
          v.q.flip = Math.cos((t - 30) * 0.6);
        }
      }
    },
    // Hyakuhachi: a hundred and eight blows, as the bell of the new year. The last one is counted
    super: {
      len: 300,
      beats: [218],
      k: 3,
      steps: () => {
        const N = 107,
          T = [];
        let t = 10;
        for (let i = 0; i < N; i++) {
          T.push(t);
          t += Math.max(0.95, 4.4 - i * 0.09);
        }
        const end = T[N - 1];
        const L = [
          [
            0,
            (p, v) => {
              stage_("void");
              v.ts = 9;
              v.tk = 0.3;
              look_("mid", 800, 1700, 14);
              p.gT = 1;
              act(p, "sp12", 2);
              SND.fire();
              scene_.n = 0;
            }
          ]
        ];
        T.forEach((t, i) =>
          L.push([
            t,
            (p, v, k) => {
              const n = ++scene_.n,
                x = v.x - p.f * rnd(0, 150),
                y = F0 - rnd(330, 1290);
              if (i < 12 ? i % 2 === 0 : i % 7 === 0) {
                if (i % 14 === 0) {
                  const s = i < 10 ? 1 : Math.random() < 0.5 ? 1 : -1;
                  p.f = s * scene_.f0;
                  p.x = v.x - p.f * 700;
                  p.gT = 0.2;
                }
                act(p, i < 12 ? ["L", "M", "cM", "H"][(i / 2) & 3] : "sp12", 1);
                jumpTo(p, i < 12 ? m_(p, ["L", "M", "cM", "H"][(i / 2) & 3]).st : 7);
                p.x = v.x - p.f * 700;
              }
              k(i < 12 ? 4 : 2);
              if (i % 2 === 0 || i < 12) {
                star_(x, y, i < 12 ? 300 : 190, p.c.glow, rnd(-1, 1));
                SND.fist(i < 12 ? 0.9 : 0.5);
              }
              if (i % 3 === 0) act(v, i % 2 ? "hitH" : "hitL", 1);
              P_("shock", x, y, 0.18, 40, i < 12 ? 300 : 170, { rgb: p.c.glow });
              for (let j = 0; j < (i < 12 ? 2 : 4); j++)
                P_("splash", v.x - p.f * rnd(480, 760), F0 - rnd(330, 1300), rnd(0.07, 0.13), rnd(56, 96), 46, {
                  vx: p.f * rnd(5000, 8000),
                  run: 0.011,
                  asp: 0.62,
                  rgb: j % 3 ? p.c.glow : "255,255,255"
                });
              shk = Math.max(shk, i < 12 ? 10 : 7);
              jolt_(x, y, 0.3);
              if (i === 12) stage_("burst", "255,150,60");
              if (i % 9 === 0) {
                look_("mid", 820, 1700 - i * 5, 18, (i % 18 ? 1 : -1) * 0.05);
                v.y = -Math.min(260, i * 3);
              }
              kanji(String(n), "rgba(255,214,150,.9)", 200);
            }
          ])
        );
        L.push(
          [
            end + 4,
            (p, v) => {
              stage_("void");
              post.to = 0.15;
              p.f = scene_.f0;
              p.x = v.x - p.f * 880;
              act(p, "fin", 3);
              v.tk = 0.03;
              v.y = 0;
              act(v, "stun", 4);
              look_(p, 900, 1250, 40);
              SND.wind();
              fxCharge(p.x - p.f * 280, F0 - 840, 70, p.c.glow, 0.9);
              p.aura = 1.4;
            }
          ],
          [end + 34, () => look_("mid", 860, 1900, 3)],
          [
            218,
            (p, v, k) => {
              const x = v.x - p.f * 20,
                y = F0 - 880;
              jumpTo(p, 14.6);
              k(110);
              post.to = 1;
              kanji("百八", "#ffc46b", 1300);
              SND.gong();
              SND.boom(1.4);
              crash_(p, x, y, 1.7, { n: 11, hs: 26 });
              for (let i = 0; i < 6; i++)
                P_("shock", x + p.f * i * 170, y, 0.6, 80, 480 + i * 190, {
                  asp: 0.36,
                  rgb: i % 2 ? "255,255,255" : p.c.glow,
                  w8: i * 0.035
                });
              v.ts = 0;
              act(v, "fly", 1);
              v.y = -60;
              v.vy = -1500;
              v.vx = p.f * 4600;
              shk = 46;
              stage_("speed", "255,150,60");
              look_("mid", 1000, 2900, 10);
            }
          ],
          [252, () => stage_("speed", "255,150,60", 0)],
          [262, () => {}]
        );
        return L;
      },
      each(p, v, t) {
        if (t > 150 && t < 218 && p.s > 9) p.s = 9;
      }
    }
  }
};
