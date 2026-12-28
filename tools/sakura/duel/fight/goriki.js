// ── 鬼 Goriki: the giant and his iron club. Slow, armoured, and nothing under his blows stays where it was ──
// ── The ground he breaks ──
// H, -> H and the slam (sp1) that reach the ground leave a stone standing there (two at most, 5 s). His kick (K, low K) with a stone
// in front of him sends it: low and fast. Any blow of the other one breaks it, and so does the wave of a slam.
const STONE_KEY = /^(H|fH|sp1\d)$/,
  STONE_AT = 1050,
  STONES = [
    [
      [-150, 0],
      [-172, -120],
      [-84, -262],
      [40, -286],
      [150, -170],
      [164, -20],
      [110, 0]
    ],
    [
      [-170, 0],
      [-140, -170],
      [-30, -232],
      [96, -262],
      [178, -110],
      [150, 0]
    ]
  ];
const stoneDraw = (g, x, y, i, ro, al, c) => {
  const P = STONES[i % 2];
  g.save();
  g.translate(x, y);
  g.rotate(ro);
  g.globalAlpha = al;
  for (const [L, f] of [
    [P, "#5b5670"],
    [[P[1], P[2], P[3], [10, -150], [-60, -110]], "#8f8aa6"],
    [[P[3], P[4], P[5] || P[4], [40, -40], [10, -150]], "#3d394f"]
  ]) {
    g.fillStyle = f;
    g.beginPath();
    L.forEach(q => g.lineTo(q[0], q[1]));
    g.closePath();
    g.fill();
  }
  g.strokeStyle = "#1a1530";
  g.lineWidth = 11;
  g.lineJoin = "round";
  g.beginPath();
  P.forEach(q => g.lineTo(q[0], q[1]));
  g.closePath();
  g.stroke();
  // the heat of the club still in its cracks
  g.strokeStyle = `rgba(${c},.9)`;
  g.lineWidth = 9;
  g.beginPath();
  g.moveTo(-70, -20);
  g.lineTo(-30, -100);
  g.lineTo(20, -120);
  g.lineTo(60, -210);
  g.stroke();
  g.restore();
};
const gorikiKit = {
  mine: p => STAND.filter(q => q.stone && q.own === p && q.t < q.life),
  put(p, x) {
    const L = gorikiKit.mine(p);
    if (L.length > 1) L[0].t = L[0].life + 1;
    stand_({
      x: cl(x, -ARENA + 100, ARENA - 100),
      own: p,
      stone: did(p, "stone"),
      life: 5,
      // the other one's blows break it, if they come low enough
      step(q) {
        const o = other(p),
          m = o.mv;
        if (o.st !== "move" || !m || m.noHit || !m.reach || o.s < m.st || o.s > m.st + (m.ac || 0)) return;
        const dx = (q.x - o.x) * o.f;
        if (dx > -100 && dx < m.reach && (!m.span || m.span[0] < 300)) {
          q.t = q.life + 1; // (gone at once: it breaks only once)
          did(p, "broken");
        }
      },
      draw: (g, q, u) => stoneDraw(g, q.x, F0 + 10 + 260 * (1 - Math.min(1, q.t * 7)), q.stone, 0, cl(u * q.life * 2), p.c.glow),
      end(q) {
        if (q.sent) return;
        smoke_(q.x, F0 - 120, 10, 900, { s: 120 });
        for (let i = 0; i < 9; i++)
          P_("rock", q.x + rnd(-120, 120), F0 - rnd(40, 220), rnd(0.5, 0.9), rnd(20, 46), 14, {
            vx: rnd(-700, 700),
            vy: rnd(-1500, -500),
            g: 5200,
            vr: rnd(-12, 12),
            add: 0
          });
        SND.drum(0.6);
      }
    });
  },
  step(p, o, d) {
    const k = p.k,
      m = p.mv;
    if (p.st !== "move" || !m) {
      k.done = null;
      return;
    }
    if (STONE_KEY.test(m.key) && k.done !== m && p.s >= m.st + (m.ac || 0)) {
      k.done = m;
      gorikiKit.put(p, p.x + p.f * STONE_AT);
    }
    if (!/^c?K$/.test(m.key) || k.done === m) return;
    // his foot finds it: he steps to it while he winds up
    const q = gorikiKit.mine(p).find(q => q.t > 0.2 && (q.x - p.x) * p.f > 60 && (q.x - p.x) * p.f < 1250);
    if (!q) return;
    if (p.s < m.st) p.x += p.f * cl((q.x - p.x) * p.f - 620, 0, 3400 * d);
    else if ((q.x - p.x) * p.f < 960) {
      k.done = m;
      q.sent = 1;
      q.t = q.life + 1;
      shoot(p, { kind: "stone", x: q.x, v: 3300, h: 190, dmg: 52, hs: 26, bs: 15, low: m.key === "cK", life: 1.3, stone: q.stone });
      fxHit(q.x, F0 - 190, 1.2, p.c.glow, p.f);
      SND.boom(0.5);
      shk = Math.max(shk, 10);
      did(p, "kick");
    }
  },
  play(p, o, a, c) {
    const q = gorikiKit.mine(p).find(q => (q.x - p.x) * p.f > 60 && (q.x - p.x) * p.f < 1250);
    if (q && free(p) && !c.cmd && Math.abs(o.x - p.x) > 700 && Math.random() < 0.02 + level * 0.03) c.cmd = { id: "K", s: 0 };
  }
};
CH.goriki = {
  kit: gorikiKit,
  shot(g, s) {
    if (s.kind !== "stone") return false;
    stoneDraw(g, s.x, F0 - s.h + 130, s.stone, s.t * 14 * s.f, 1, CH.goriki.glow);
    return true;
  },
  name: "GORIKI",
  kanji: "鬼",
  style: "Giant iron club",
  line: "One blow of his is worth three of yours: he walks through hits, shakes the ground, throws you like a rag.",
  superName: "Jigoku-mon",
  // what only he can do, as the menu says it (L M H K S...: his keys; ~: a word between two)
  own: {
    name: "The stones he raises",
    keys: ["H", "~then", "K"],
    text: "A heavy blow leaves a stone standing. Kick it, and it flies.",
    did: "kick"
  },
  size: 1.07,
  under: 1,
  hp: 1120,
  walk: 560,
  back: 460,
  jump: 2260,
  w: 840,
  tall: 1640,
  duck: 0.64,
  hurt: 380,
  glow: "255,84,70",
  core: "255,214,170",
  stars: [5, 1, 3],
  weapon: { tip: [1070, 0], near: [470, 0] },
  blunt: 1,
  leg: 0.86,
  lie: -160,
  lieW: -176,
  eye: 20,
  S: { y: -26, p: 2, l: 12, n: -4, tw: 0.05, Su: -38, Sf: 100, w: 151, Nu: -104, Nf: 46, Lx: 150, Rx: -170, Rr: -14 },
  C: { y: -270, p: 12, l: 32, n: -10, Su: -26, Sf: 96, w: 148, Nu: -84, Nf: 60, Lx: 210, Rx: -200, Rr: -34 },
  AIR: { l: 14, p: 4, Lh: -46, Ln: 70, Rh: -98, Rn: 66, Lr: -16, Rr: -40, Nu: -20, Nf: 40 },
  TUCK: { Lh: -16, Ln: 96, Rh: -44, Rn: 100, l: 22 },
  BALL: { Lh: 0, Ln: 112, Rh: -20, Rn: 116, l: 40, n: 26, Nu: -40, Nf: 90 },
  DROP: { Lh: -68, Ln: 30, Rh: -98, Rn: 36, Lr: -20, Rr: -32, l: 8 },
  // the club stands between him and you
  GUARD: {
    y: -86,
    l: 12,
    p: 6,
    n: 6,
    tw: 0.5,
    Su: 4,
    Sf: 76,
    w: -84,
    Nu: -40,
    Nf: 86,
    N: "open",
    Lx: 160,
    Rx: -200,
    Rr: -20,
    wg: 200,
    o: "front"
  },
  CGUARD: { y: -280, l: 26, p: 12, n: 0, Su: 14, Sf: 78, w: -80, Nu: -40, Nf: 90, N: "open", wg: 330, o: "front" },
  JOLT: { Su: -6, Sf: 90, w: -92 },
  PARRY: { y: -90, l: 0, tw: -0.4, Su: -30, Sf: 116, w: 128, Nu: -70, Nf: 104, N: "open", o: "main" },
  BEAT: [
    [{ Nu: 40 }, { y: -110, l: 22, tw: 0.9, Nu: -6, Nf: 18, N: "open", x: 40 }, { Nu: -30 }],
    [{ Nu: -60 }, { y: -40, l: -6, tw: 0.6, Nu: 58, Nf: 20, N: "open", x: 30 }, { Nu: 80 }],
    [{ w: 120 }, { y: -150, l: 28, tw: -0.2, Su: -16, Sf: 14, w: -20, x: 36, o: "front" }, { w: -30 }]
  ],
  G: { s: 118, up: 38, run: 205, runUp: 92, heavy: 1 },
  gait: { bob: 16, sway: 3, a: { Nu: -112 }, b: { Nu: -94 } },
  RUN: { y: -70, l: 30, p: 12, n: -14, w: 158 },
  stride: { bob: 44, tw: 0.16, a: { Nu: -140, Nf: 60 }, b: { Nu: -60, Nf: 80 } },
  last: { move: "H", from: 1500, line: -1.1, quake: 900 },
  ai: { far: ["sp1", "sp5", "sp3", "sp5"] },
  mouth: [-82, 40],
  rush: { keys: ["L", "K", "L", "M", "cL", "H"], gap: 21, end: "cH", wait: 32 },
  po(S, C, c, back) {
    return {
      // a mountain that breathes
      stand: cycle(
        S,
        [
          [0, { y: S.y, l: S.l, Su: S.Su, Nu: S.Nu }],
          [0.5, { y: S.y - 15, l: S.l + 3.4, n: S.n - 4, Su: S.Su - 5, w: S.w - 3, Nu: S.Nu + 7, Nf: S.Nf + 6 }]
        ],
        168
      ),
      // the club falls, the ground answers, up it goes on the shoulder
      intro: c(
        [
          [10, {}],
          [18, { Su: -60, w: -52, f: "closed", o: "front" }, "x"],
          [34, {}],
          [44, { Su: -50, w: -50, l: 26, y: -120 }],
          [54, { Su: 40, Sf: 40, w: 96, l: -10, y: -20, f: "shout", o: "front" }],
          [62, { o: "main", Su: -30, Sf: 104, w: 156, l: 14, y: -110, f: "calm" }],
          [78, S, "s"]
        ],
        80,
        { ...S, y: -10, l: 2, n: -8, Su: -20, Sf: 70, w: 80, Lx: 120, Rx: -130, o: "front" }
      ),
      // both arms wide, he roars
      win: c(
        [
          [12, { y: -140, l: 36, n: -14, Nu: -60, Nf: 100 }],
          [
            26,
            {
              y: -20,
              l: -16,
              p: -6,
              n: 22,
              tw: 0,
              Su: 14,
              Sf: 50,
              w: 112,
              Nu: 24,
              Nf: 60,
              N: "fist",
              Lx: 190,
              Rx: -190,
              Rr: 0,
              f: "shout",
              o: "main"
            },
            "x"
          ],
          [70, { l: -12, n: 18 }],
          [96, { ...S, f: "calm" }, "s"]
        ],
        1e6
      ),
      hitH: c(
        [
          [2.4, { f: "hurt", y: S.y - 14, l: -16, p: -8, n: 26, tw: -0.3, Nu: -60, Nf: 70, Rx: S.Rx - 60, Lr: 8 }, "x"],
          [10, { l: -8 }],
          [20, { Rx: S.Rx - 60, Lr: 0 }],
          [24, { Ry: 18, f: "calm" }],
          [29, back, "s"]
        ],
        29
      ),
      heavy: c(
        [
          [0, { y: S.y - 60 }],
          [2.4, { y: -300, l: 44, p: 14, n: -14, Lx: S.Lx + 50, Rx: S.Rx - 60, Nu: -60, Nf: 30, N: "fist" }],
          [9, { y: -280 }],
          [23, back, "s"]
        ],
        23
      )
    };
  },
  blows(S, C) {
    const F = this,
      B = o => blow(F, o),
      D = o => blow(F, o, C),
      J = o => blow(F, { air: 1, ...o });
    const ground = (at, k) =>
      [
        p => {
          quake(p, at * p.c.size, k);
        }
      ][0];
    // earth and stones torn out along the way of the club
    const dig = (p, at) => {
      const x = p.x + p.f * at;
      fxGround(x, 0.9);
      for (let i = 0; i < 16; i++)
        P_("rock", x + rnd(-160, 160), F0 - 20, rnd(0.5, 1.1), rnd(50, 130), 40, {
          vx: p.f * rnd(200, 1800),
          vy: -rnd(1200, 3600),
          g: 6200,
          add: 0,
          vr: rnd(-9, 9),
          floor: 1
        });
      smoke_(x, F0 - 30, 14, 1900, { s: 150, up: 600 });
    };
    return {
      // the open hand, as wide as a door
      L: B({
        hit: "N",
        st: 7,
        ac: 4,
        rc: 12,
        dmg: 40,
        hs: 17,
        bs: 13,
        push: 700,
        keys: [
          [3.4, { x: -10, tw: -0.2, l: 4, Nu: -130, Nf: 110, N: "open" }],
          [
            6.8,
            { x: 96, Lx: S.Lx + 90, l: 26, p: 10, tw: 0.9, n: 8, Nu: -14, Nf: 6, Nz: 1.12, y: -70, Rr: -30, N: "open", f: "shout" },
            "x"
          ],
          [11, { l: 24 }]
        ]
      }),
      // straight ahead, from the shoulder
      M: B({
        hi: 1,
        st: 13,
        ac: 4,
        rc: 20,
        dmg: 80,
        hs: 22,
        bs: 16,
        push: 900,
        big: 1,
        keys: [
          [8, { x: -20, y: -90, l: -4, p: -4, tw: 0.4, Su: -6, Sf: 112, w: 138, Nu: -60, Nf: 70 }],
          [11, { Lx: S.Lx + 70, Ly: 44 }],
          [
            14,
            {
              x: 130,
              Lx: S.Lx + 170,
              Ly: 0,
              y: -130,
              l: 28,
              p: 10,
              tw: -0.4,
              Su: -6,
              Sf: 10,
              w: 6,
              Nu: -140,
              Nf: 40,
              Rr: -36,
              o: "front",
              f: "shout"
            }
          ],
          [17.5, { l: 34, Su: -22, w: -24 }],
          [24, { w: -30 }],
          [30, { Su: 0, Sf: 70, w: 60 }],
          [33, { o: "main" }]
        ]
      }),
      // both hands, over the head, into the ground
      H: B({
        next: "sp51",
        st: 19,
        ac: 4,
        rc: 30,
        dmg: 132,
        hs: 30,
        bs: 20,
        push: 1100,
        big: 1,
        kd: 1,
        armor: [9, 20],
        keys: [
          [7, { y: -150, l: 18, p: 8, tw: 0.2, Su: -20, Sf: 104, w: 146 }],
          [13, { x: 0, y: 6, l: -20, p: -8, n: 14, tw: 0, Su: 72, Sf: 54, w: 128, Nk: 1, Ng: -260, Lr: 14, f: "shout" }],
          [16, { Lx: S.Lx + 90, Ly: 90, w: 134 }],
          [20, { x: 180, Lx: S.Lx + 230, Ly: 0, Lr: 0, y: -240, l: 40, p: 14, n: -10, Su: -12, Sf: 10, w: -8, Rr: -44, o: "front" }],
          [22.4, { x: 190, y: -300, l: 54, Su: -34, w: -37 }, "x"],
          [34, { y: -280, l: 50 }],
          [42, { Nk: 0, Su: -10, Sf: 80, w: 70, l: 20 }],
          [45, { o: "main" }]
        ],
        ev: [
          [
            22,
            p => {
              quake(p, 1330, 34);
              dig(p, 1330);
            }
          ]
        ]
      }),
      // a foot like a ram
      K: B({
        kick: 1,
        hit: "R",
        st: 10,
        ac: 4,
        rc: 19,
        dmg: 74,
        hs: 22,
        bs: 16,
        push: 1500,
        keys: [
          [6, { x: 20, y: -20, l: -2, p: -4, Rk: 1, Rh: 0, Rn: 104, Rr: 0, Lx: S.Lx + 30, o: "kick" }],
          [10.8, { x: 210, y: 0, l: -20, p: -16, n: 10, Rh: 14, Rn: 2, Rr: 84, Rz: 1.3, Nu: -140, Nf: 50, f: "shout" }, "x"],
          [15, { Rh: 0 }],
          [21, { Rh: -46, Rn: 90, Rr: 10, l: 16 }],
          [27, { o: "main" }]
        ]
      }),
      cL: D({
        hit: "N",
        low: 1,
        st: 6,
        ac: 4,
        rc: 11,
        dmg: 36,
        hs: 15,
        bs: 12,
        keys: [
          [3.4, { Nu: -150, Nf: 100, N: "open", tw: -0.2 }],
          [6.8, { x: 70, l: 50, p: 18, tw: 1, Nu: -32, Nf: 4, N: "open", Nz: 1.1, Lx: C.Lx + 70 }, "x"],
          [11, { l: 48 }]
        ]
      }),
      // the end of the club, along the ground
      cM: D({
        low: 1,
        st: 13,
        ac: 4,
        rc: 21,
        dmg: 72,
        hs: 22,
        bs: 15,
        push: 900,
        big: 1,
        keys: [
          [7, { x: -40, l: 22, tw: -0.3, Su: -76, Sf: 92, w: -9, Nk: 1, Ng: -230, o: "front", y: -300 }],
          [13.6, { x: 150, l: 44, p: 18, tw: 0.4, Su: -26, Sf: 6, w: -17, Lx: C.Lx + 160, Rr: -50, f: "shout" }, "x"],
          [19, { l: 42 }],
          [29, { Nk: 0, Su: -10, Sf: 80, w: 70 }],
          [32, { o: "main" }]
        ],
        ev: [
          [
            13,
            p => {
              smoke_(p.x + p.f * 900, F0 - 10, 10, 1500, { flat: 1 });
            }
          ]
        ]
      }),
      // torn out of the earth, up to the sky
      cH: D({
        next: "sp51",
        up: 1,
        st: 14,
        ac: 5,
        rc: 31,
        dmg: 126,
        hs: 30,
        bs: 18,
        launch: -2700,
        big: 1,
        armor: [6, 15],
        keys: [
          [6, { y: -330, l: 48, p: 16, tw: -0.2, Su: -54, Sf: 18, w: -32, o: "front", Nk: 1, Ng: -240 }],
          [11, { y: -360, l: 54, w: -37, Su: -60 }],
          [15, { x: 70, y: -120, l: 14, p: 0, Su: 10, Sf: 10, w: 24, Lx: C.Lx + 60, f: "shout" }],
          [19, { x: 90, y: 20, l: -22, p: -10, n: 18, Su: 82, Sf: 14, w: 116, Lr: -14, Rr: -30 }],
          [28, { w: 132, Su: 88 }],
          [38, { Nk: 0, Su: 20, Sf: 80, w: 140, y: -120, l: 10 }],
          [41, { o: "main" }]
        ],
        ev: [[12.6, p => dig(p, 1150)]]
      }),
      cK: D({
        kick: 1,
        hit: "L",
        low: 1,
        kd: 1,
        st: 12,
        ac: 4,
        rc: 21,
        dmg: 76,
        hs: 22,
        bs: 14,
        keys: [
          [7, { y: -60, l: -10, p: -6, Lk: 1, Lh: 20, Ln: 76, Lr: 0, o: "main", f: "shout" }],
          [12.4, { x: 90, y: -230, l: 30, p: 12, Lk: 0, Lx: S.Lx + 250, Ly: 0, Lr: 0, Lz: 1.12, Rr: -44 }, "x"],
          [20, { l: 34 }]
        ],
        ev: [[12.4, p => quake(p, 430, 16)]]
      }),
      // a whole giant leaves the ground, and comes back
      fH: B({
        over: 1,
        st: 25,
        ac: 4,
        rc: 26,
        dmg: 122,
        hs: 28,
        bs: 17,
        big: 1,
        kd: 1,
        leap: [8, 24.5, -420],
        keys: [
          [6, { y: -260, l: 34, p: 14, w: 150, Su: -30 }],
          [
            11,
            {
              x: 80,
              y: -20,
              Lk: 1,
              Rk: 1,
              Lh: -40,
              Ln: 80,
              Rh: -90,
              Rn: 80,
              l: -16,
              p: -6,
              n: 12,
              Su: 76,
              Sf: 50,
              w: 126,
              Nk: 1,
              Ng: -260,
              f: "shout"
            }
          ],
          [20, { x: 300, l: -20, w: 138 }],
          [
            25.4,
            { x: 420, Lk: 0, Rk: 0, Lx: S.Lx + 440, Rx: S.Rx + 380, y: -330, l: 52, p: 16, Su: -30, Sf: 10, w: -36, o: "front", Rr: -40 },
            "x"
          ],
          [38, { y: -310 }],
          [46, { Nk: 0, Su: -10, Sf: 80, w: 80, l: 20 }],
          [49, { o: "main" }]
        ],
        ev: [
          [
            8,
            p => {
              smoke_(p.x, F0 - 10, 12, 1300, { flat: 1 });
              SND.drum(0.4);
            }
          ],
          [
            25,
            p => {
              quake(p, 1300, 38);
              dig(p, 1300);
            }
          ]
        ]
      }),
      jL: J({
        hit: "N",
        st: 6,
        ac: 7,
        rc: 9,
        dmg: 42,
        hs: 18,
        bs: 12,
        keys: [
          [3.4, { Nu: 60, Nf: 80, N: "open", tw: -0.2 }],
          [7, { Nu: -26, Nf: 8, N: "open", l: 28, tw: 1, Nz: 1.1 }, "x"],
          [14, { Nu: -34 }]
        ]
      }),
      jM: J({
        st: 11,
        ac: 6,
        rc: 13,
        dmg: 72,
        hs: 21,
        bs: 14,
        keys: [
          [7, { Su: 30, Sf: 90, w: 130, l: -4 }],
          [12, { Su: -16, Sf: 10, w: -10, l: 30, tw: -0.3, o: "front", f: "shout" }],
          [17, { Su: -34, w: -40 }],
          [24, { Sf: 70, w: 60 }],
          [28, { o: "main" }]
        ]
      }),
      jH: J({
        st: 15,
        ac: 7,
        rc: 15,
        dmg: 118,
        hs: 26,
        bs: 17,
        spike: 1,
        big: 1,
        keys: [
          [9, { Su: 84, Sf: 54, w: 132, Nk: 1, Ng: -260, l: -22, p: -8, n: 14, Lh: -66, Ln: 96, Rh: -118, Rn: 86, f: "shout" }],
          [16, { Su: -10, Sf: 10, w: -4, l: 40, p: 14, o: "front", Lh: -6, Ln: 86, Rh: -66, Rn: 76 }],
          [20, { Su: -46, w: -58, l: 54 }]
        ]
      }),
      // seated on you
      jK: J({
        kick: 1,
        hit: "L",
        st: 7,
        ac: 12,
        rc: 9,
        dmg: 70,
        hs: 21,
        bs: 14,
        keys: [
          [4, { Lh: 10, Ln: 110, Rh: 4, Rn: 114, l: 10 }],
          [8, { Lh: -24, Ln: 4, Lr: 50, Lz: 1.1, Rh: -32, Rn: 8, Rr: 50, l: -10, p: -10, f: "shout" }, "x"],
          [19, { Lh: -26 }]
        ]
      }),
      // Jinari: the ground growls, and runs at him
      ...three("sp1", s =>
        B({
          name: "Jinari",
          st: 21 - 2 * s,
          ac: 4,
          rc: 27,
          dmg: 86 + 10 * s,
          hs: 26,
          bs: 17,
          big: 1,
          kd: 1,
          armor: [8, 21 - 2 * s],
          push: 800,
          cine: s === 2 ? "earth" : 0,
          keys: [
            [7, { y: -170, l: 26, p: 10, w: 148 }],
            [14 - 2 * s, { y: 16, l: -22, p: -10, n: 16, Su: 84, Sf: 46, w: 124, Nk: 1, Ng: -260, f: "shout", Lr: 16 }],
            [18 - 2 * s, { Lx: S.Lx + 60, Ly: 100 }],
            [22 - 2 * s, { x: 130, Lx: S.Lx + 190, Ly: 0, Lr: 0, y: -330, l: 56, p: 16, Su: -36, Sf: 8, w: -38, o: "front", Rr: -48 }, "x"],
            [36, { y: -310 }],
            [44, { Nk: 0, Su: -10, Sf: 80, w: 80, l: 20 }],
            [47, { o: "main" }]
          ],
          ev: [
            [
              22 - 2 * s,
              p => {
                quake(p, 1300, 36);
                dig(p, 1300);
                shoot(p, {
                  kind: "quake",
                  v: 1250 + 420 * s,
                  dmg: 62 + 8 * s,
                  hs: 24,
                  bs: 17,
                  low: 1,
                  kd: 1,
                  x: p.x + p.f * 1250,
                  cine: s === 2 ? "earth" : 0
                });
              }
            ]
          ]
        })
      ),
      // Daisharin: the great wheel. Shots break on it
      ...three("sp2", s =>
        B({
          name: "Daisharin",
          hi: 1,
          st: 13 - s,
          ac: 26 + 4 * s,
          rc: 26,
          gap: 8,
          multi: 3 + s,
          dmg: 38,
          push: 300,
          last: { dmg: 70 + 10 * s, hs: 30, big: 1, kd: 1, push: 1900, stage: 1 },
          hs: 22,
          bs: 15,
          wheel: 1,
          armor: [4, 39 + 4 * s],
          big: 1,
          cine: s === 2 ? "typhoon" : 0,
          keys: [
            [6, { y: -190, l: 20, p: 8, tw: -0.6, Su: -20, Sf: 30, w: 168, Nu: -150, Nf: 20 }],
            [
              12 - s,
              { x: 60, y: -140, Su: 0, Sf: 8, w: 8, l: 10, p: 4, Nu: 178, Nf: 10, N: "open", f: "shout", o: "front", Lx: S.Lx + 60 }
            ],
            ...[...Array(7 + s)].map((_, i) => [
              16 - s + i * 4,
              {
                flip: i % 2 ? 1 : -1,
                x: 110 + i * 70,
                Lx: S.Lx + 110 + i * 70,
                Rx: S.Rx + 90 + i * 70,
                Ly: i % 2 ? 0 : 26,
                Ry: i % 2 ? 26 : 0,
                y: -140 - (i % 2) * 20,
                w: i % 2 ? 6 : -4
              },
              "l"
            ]),
            [46 + 3 * s, { flip: 1, y: -190, l: 26, w: -26, Su: -24, Ly: 0, Ry: 0 }],
            [54 + 3 * s, { Sf: 80, w: 70, Nu: -80, Nf: 60 }],
            [58 + 3 * s, { o: "main" }]
          ],
          ev: [...Array(4 + s)].map((_, i) => [
            13 - s + i * 8,
            p => {
              SND.swish(1.4);
              smoke_(p.x, F0 - 16, 8, 1700, { flat: 1 });
              P_("shock", p.x, F0 - 720, 0.34, 300, 1500, { flat: 0.3, rgb: p.c.glow, al: 0.8 });
            }
          ])
        })
      ),
      // Kattobashi: three steps nothing stops, then a home run
      ...three("sp3", s =>
        B({
          name: "Kattobashi",
          st: 25 - 2 * s,
          ac: 5,
          rc: 31,
          dmg: 138 + 14 * s,
          hs: 32,
          bs: 19,
          launch: -2500,
          push: 2300,
          big: 1,
          wall: 1,
          armor: [2, 29],
          cine: s === 2 ? "moon" : 0,
          keys: [
            [6, { y: -150, l: 26, p: 14, n: -10, tw: -0.5, Su: -150, Sf: 36, w: -166, o: "back", Lx: S.Lx + 150, Ly: 50, x: 80 }],
            [9, { Lx: S.Lx + 260, Ly: 0, x: 170, Rx: S.Rx + 40 }],
            [13, { Rx: S.Rx + 330, Ry: 70, x: 300 }],
            [16 - s, { Rx: S.Rx + 440, Ry: 0, x: 400, y: -210, l: 34, tw: -0.8, Su: -164, w: -172 }],
            [20 - s, { Lx: S.Lx + 640, Ly: 60, x: 520 }],
            [23 - 2 * s, { Su: -110, Sf: 14, w: -96, o: "front", Lx: S.Lx + 720, Ly: 0, x: 600, l: 20, tw: -0.2, Nk: 1, Ng: -220 }],
            [26 - 2 * s, { x: 650, y: -120, l: 0, p: -2, tw: 0.6, Su: -2, Sf: 8, w: 20, f: "shout", Rr: -50 }],
            [30 - 2 * s, { x: 670, y: -40, l: -18, p: -8, n: 16, tw: 1, Su: 86, Sf: 26, w: 124 }],
            [40, { w: 140, Su: 90, Sf: 40 }],
            [50, { Nk: 0, Su: 10, Sf: 90, w: 146, l: 8 }],
            [53, { o: "main" }]
          ],
          ev: [
            [9, p => quake(p, 250, 10)],
            [16 - s, p => quake(p, 60, 12)],
            [23.4 - 2 * s, p => dig(p, 60)]
          ]
        })
      ),
      // Gōka: he breathes in, and hell comes out of his mouth. The light one goes over whoever is crouched, the others aim at the belly;
      // against someone in the air it aims up
      ...three("sp5", s => {
        const st = 27 - 2 * s,
          n = s === 2 ? 1 : 5 + s,
          ac = s === 2 ? 14 : n * 5 + 2;
        return B({
          name: "Gōka",
          hit: "N",
          beam: 0.8 + 0.15 * s,
          hi: s ? 0 : 1,
          reach: ARENA * 2,
          st,
          ac,
          rc: 30,
          gap: 5,
          multi: s === 2 ? 0 : n,
          dmg: s === 2 ? 120 : 24,
          last: { dmg: 62 + 10 * s, hs: 30, big: 1, kd: 1, push: 1500 },
          hs: 24,
          bs: 13,
          push: 240,
          big: 1,
          armor: s ? [8, st] : 0,
          cine: s === 2 ? "goka" : 0,
          keys: [
            [8, { x: -30, y: -70, l: -14, p: -6, n: 14, Nu: -136, Nf: 96, N: "fist", Su: -30, Sf: 110, w: 146, Lx: S.Lx + 20 }],
            [st - 4, { x: -40, l: -21, p: -9, n: 22, y: -50 }],
            [st - 0.6, { x: 70, Lx: S.Lx + 130, y: -180, l: 30, p: 12, n: 2, Nu: -150, Nf: 70, Rr: -36, f: "shout" }, "x"],
            [st + ac, { x: 20, l: 23, n: 4 }],
            [st + ac + 7, { l: 18, n: -8, x: 30 }],
            [st + ac + 20, { f: "closed" }]
          ],
          ev: [
            [
              1,
              p => {
                SND.wind();
                noise(st / 60, 500, "lowpass", 0.5, 0, 1, 0.2);
              }
            ],
            [
              st - 1,
              p => {
                const M = mouthOf(p);
                SND.fire(1.3);
                SND.boom(0.8);
                noise(ac / 60 + 0.3, 900, "lowpass", 1, 0, 1, 0.6);
                tone(210, ac / 60 + 0.2, 0.22, 0, 70, "sawtooth");
                wave_(M[0], M[1], 0.9, 0.6);
                jolt_(M[0], M[1], 0.6);
                P_("shock", M[0] + p.f * 60, M[1], 0.4, 120, 900, { rgb: p.c.glow });
                smoke_(p.x - p.f * 60, F0 - 10, 12, 1900, { flat: 1 });
              }
            ],
            [
              st + ac + 6,
              p => {
                const M = mouthOf(p);
                smoke_(M[0], M[1], 6, 260, { s: 90, up: 260 });
              }
            ]
          ]
        });
      }),
      // Onitsukami: no guard holds against that hand
      ...three("sp4", s =>
        B({
          name: "Onitsukami",
          hit: "N",
          st: 9 - s,
          ac: 5,
          rc: 29,
          dmg: 0,
          noHit: 1,
          trace: "N",
          grab: { range: 1020 + 90 * s, dmg: 150 + 22 * s, scene: s === 2 ? "oni" : "slam" },
          armor: s ? [2, 12] : 0,
          keys: [
            [5, { x: -20, tw: -0.4, l: 0, Nu: -150, Nf: 70, N: "open" }],
            [
              9.4 - s,
              { x: 210, Lx: S.Lx + 230, l: 34, p: 16, tw: 1.1, Nu: -4, Nf: 4, N: "open", Nz: 1.2, y: -170, Rr: -46, f: "shout" },
              "x"
            ],
            [14, { N: "fist", l: 36 }],
            [24, { l: 30 }]
          ]
        })
      ),
      super: B({
        name: "",
        rank: 5,
        super: 1,
        st: 12,
        ac: 6,
        rc: 40,
        dmg: 70,
        hs: 44,
        bs: 26,
        big: 1,
        inv: [0, 16],
        armor: [0, 18],
        keys: [
          [6, { y: 20, l: -22, p: -10, n: 16, Su: 84, Sf: 46, w: 124, Nk: 1, Ng: -260, f: "shout" }],
          [9, { x: 200, Lx: S.Lx + 240, Ly: 60 }],
          [
            12.8,
            { x: 420, Lx: S.Lx + 470, Ly: 0, Rx: S.Rx + 240, y: -320, l: 54, p: 16, Su: -32, Sf: 8, w: -34, o: "front", Rr: -48 },
            "x"
          ],
          [24, {}],
          [40, { Nk: 0, Su: -10, Sf: 80, w: 80 }],
          [44, { o: "main" }]
        ],
        ev: [
          [
            12.6,
            p => {
              quake(p, 1300, 40);
              dig(p, 1300);
            }
          ]
        ]
      }),
      jS: J({
        name: "Ōiwa",
        hit: ["W", "L"],
        trace: "W",
        rank: 4,
        dive: 1,
        ghost: 1,
        st: 12,
        ac: 34,
        rc: 14,
        dmg: 112,
        hs: 28,
        bs: 17,
        big: 1,
        kd: 1,
        ev: DIVE,
        keys: [
          [7, { Su: 84, Sf: 50, w: 128, Nk: 1, Ng: -260, l: -20, p: -8, Lh: -10, Ln: 100, Rh: -30, Rn: 104, f: "shout" }],
          [13, { Su: -44, Sf: 6, w: -72, l: 34, p: 12, o: "front", Lh: -30, Ln: 70, Rh: -60, Rn: 80 }, "x"],
          [46, {}]
        ]
      }),
      // for his scene: he breathes in; it comes out
      inhale: B({
        noHit: 1,
        st: 30,
        ac: 3,
        rc: 60,
        dmg: 0,
        keys: [
          [14, { x: -20, y: -60, l: -16, p: -7, n: 16, Nu: -130, Nf: 96, N: "fist", Su: -26, Sf: 110, w: 144 }],
          [34, { y: -30, l: -24, p: -10, n: 24 }],
          [93, { l: -25 }]
        ]
      }),
      spit: B({
        noHit: 1,
        st: 3,
        ac: 3,
        rc: 200,
        dmg: 0,
        keys: [
          [3, { x: 60, Lx: S.Lx + 130, y: -190, l: 30, p: 12, n: 2, Nu: -150, Nf: 70, Rr: -36, f: "shout", o: "main" }, "x"],
          [60, { l: 27 }],
          [206, { l: 26 }]
        ]
      }),
      // for his scenes: arms up with someone in them, the club planted in the earth, the roar
      lift: B({
        noHit: 1,
        st: 10,
        ac: 3,
        rc: 90,
        dmg: 0,
        keys: [
          [4, { y: -160, l: 30, tw: 0.9, Nu: -6, Nf: 6, N: "fist", o: "main" }],
          [12, { y: -10, l: -12, p: -6, n: 18, tw: 0.6, Nu: 78, Nf: 8, N: "fist", f: "shout" }],
          [100, { l: -8 }]
        ]
      }),
      dash_: B({
        noHit: 1,
        st: 6,
        ac: 3,
        rc: 40,
        dmg: 0,
        keys: [
          [6, { y: -330, l: 62, p: 20, tw: 0.7, Nu: -58, Nf: 4, N: "fist", o: "main", f: "shout", Lx: S.Lx + 80 }, "x"],
          [40, {}]
        ]
      }),
      plant: B({
        noHit: 1,
        st: 12,
        ac: 3,
        rc: 200,
        dmg: 0,
        keys: [
          [7, { y: 20, l: -16, p: -8, n: 16, Su: 80, Sf: 50, w: 96, Nk: 1, Ng: -240, o: "front", f: "shout" }],
          [12.6, { y: -190, l: 30, p: 8, n: -8, Su: 0, Sf: 62, w: -90, wg: -60, o: "front" }, "x"],
          [60, { y: -180, l: 28 }],
          [210, {}]
        ]
      }),
      roar: B({
        noHit: 1,
        st: 10,
        ac: 3,
        rc: 60,
        dmg: 0,
        keys: [
          [6, { y: -170, l: 38, n: -20, Nu: -60, Nf: 100, N: "fist" }],
          [13, { y: -10, l: -18, p: -8, n: 26, tw: 0, Su: 14, Sf: 50, w: 112, Nu: 24, Nf: 60, N: "open", f: "shout" }, "x"],
          [60, { l: -14 }]
        ]
      })
    };
  },
  scenes: {
    // the plain grab: over his head, then into the ground
    slam: {
      len: 78,
      steps: o => [
        [
          0,
          (p, v) => {
            act(p, "lift", 2);
            act(v, "held", 2);
            v.f = -p.f;
            look_("mid", 1000, 2300, 10);
            SND.fist();
          }
        ],
        [
          12,
          () => {
            SND.wind();
            shk = 8;
          }
        ],
        [
          26,
          (p, v) => {
            act(p, "dash_", 2);
            act(v, "fly", 3);
            SND.swish(1.4);
          }
        ],
        [
          33,
          (p, v, k) => {
            v.y = 0;
            act(v, "fall", 1);
            v.s = 3;
            k(o.dmg);
            quake(p, (v.x - p.x) * p.f, 44);
            crash_(p, v.x, F0 - 120, 0.8, { hs: 14, n: 5 });
          }
        ],
        [56, () => {}]
      ],
      each(p, v, t) {
        if (t <= 26) {
          const u = sm01(3, 14, t);
          v.x = p.x + p.f * lerp(760, 560, u);
          v.y = -760 * u;
          v.q.rot = 0;
        } else if (t < 33) {
          const u = (t - 26) / 7;
          v.x = p.x + p.f * (560 + Math.sin(u * Math.PI * 0.5) * 330);
          v.y = -860 * (1 - u * u);
        }
      }
    },
    // Onitsukami, stronger: a rag doll. Left, right, left, right, then the club
    oni: {
      len: 196,
      beats: [128],
      k: 2,
      steps: o => {
        const T = [34, 48, 60, 71, 81];
        return steps_(
          [
            0,
            (p, v) => {
              act(p, "lift", 2);
              act(v, "held", 2);
              v.f = -p.f;
              stage_("void");
              look_("mid", 1080, 1250, 14, 0.05 * p.f);
              SND.fist();
              post.to = 0.5;
            }
          ],
          [
            10,
            p => {
              P_("flare", p.x + p.f * 150, F0 - 1350, 0.4, 60, 420, { rgb: "255,170,60" });
              SND.boom(0.6);
              shk = 14;
              wave_(p.x, F0 - 1300, 0.6, 0.6);
              fxAura(p, 1, p.c.glow, 2);
              say4(p, "Onitsukami");
            }
          ],
          [
            24,
            () => {
              look_("mid", 820, 2300, 12);
              stage_("burst", "160,20,30", 0.8);
            }
          ],
          ...T.map((t, i) => [
            t - 7,
            p => {
              act(p, "dash_", 1);
              p.f = (i % 2 ? -1 : 1) * scene_.f0;
              SND.swish(1.5);
            }
          ]),
          ...T.map((t, i) => [
            t,
            (p, v, k) => {
              k(o.dmg * 0.13);
              act(v, "fall", 1);
              v.s = 3;
              shk = 34 + i * 4;
              SND.drum(1);
              SND.boom(0.8);
              jolt_(v.x, F0 - 200, 0.8);
              P_("shock", v.x, F0 - 10, 0.45, 160, 1300, { flat: 0.22, rgb: p.c.glow });
              P_("burst", v.x, F0 - 260, 0.16, 300, 900, { rgb: p.c.glow });
              P_("crack", v.x, F0 + 14, 2.4, 240, 760, { flat: 0.2, add: 0, fade: 4, back: 1, e: 0.2 });
              hs = Math.max(hs, 5);
              for (let j = 0; j < 9; j++)
                P_("rock", v.x + rnd(-200, 200), F0 - 30, rnd(0.5, 1.2), rnd(50, 140), 30, {
                  vx: rnd(-1200, 1200),
                  vy: -rnd(1400, 3800),
                  g: 6400,
                  add: 0,
                  vr: rnd(-9, 9)
                });
              v.flash = 1;
            }
          ]),
          [
            92,
            (p, v) => {
              p.f = scene_.f0;
              act(p, "lift", 2);
              act(v, "fly", 2);
              SND.swish(1.4);
              look_(v, () => -v.y + 700, 2500, 10);
            }
          ],
          [
            100,
            p => {
              act(p, "sp31", 4);
              jumpTo(p, 15);
              stage_("void");
              SND.wind();
              slow_(0.4, 0.45);
            }
          ],
          [
            128,
            (p, v, k) => {
              jumpTo(p, 24.6);
              const x = v.x,
                y = F0 + v.y - 700;
              k(o.dmg * 0.6);
              kanji("鬼", "#ff5a46", 900);
              crash_(p, x, y, 1.4, { hs: 22, n: 9 });
              v.ts = 0;
              act(v, "fly", 1);
              v.vy = -1600;
              v.vx = p.f * 3800;
              stage_("speed", "255,84,70");
              look_("mid", 1000, 2600, 12);
            }
          ],
          [156, () => stage_("speed", "255,84,70", 0)],
          [164, () => {}]
        );
      },
      each(p, v, t, f) {
        const T = [34, 48, 60, 71, 81];
        if (t < 28) {
          const u = sm01(2, 14, t);
          v.x = p.x + p.f * lerp(620, 470, u);
          v.y = -560 * u;
          return;
        }
        if (t < 81) {
          let i = 0;
          while (T[i] < t) i++;
          const a = i ? T[i - 1] : 28,
            u = (t - a) / (T[i] - a),
            s = (i % 2 ? -1 : 1) * scene_.f0,
            x0 = i ? -s * 620 : s * 470,
            y0 = i ? 0 : -560;
          v.x = p.x + lerp(x0, s * 620, u);
          v.y = -Math.sin(u * Math.PI) * 1350 + y0 * (1 - u);
          return;
        }
        if (t >= 92 && t < 128) {
          const u = (t - 92) / 36;
          v.x = glide_(v.x, p.x + p.f * 820, 0.14, f);
          v.y = -Math.sin(u * Math.PI * 0.86) * 2100;
          v.vy = 0;
          if (p.s > 18 && t > 100) p.s = 18;
        }
      }
    },
    // Jinari, stronger: the earth opens under him, stones rise, the fire below comes up
    earth: {
      len: 152,
      beats: [92],
      k: 1.6,
      steps: () =>
        steps_(
          [
            0,
            (p, v) => {
              act(p, "plant", 2);
              stage_("void");
              act(v, "stun", 2);
              v.ts = 9;
              v.tk = 0.2;
              look_("mid", 760, 2300, 10);
              p.x = v.x - p.f * 1500;
              if (Math.abs(p.x) > ARENA) {
                const e = p.x - Math.sign(p.x) * ARENA;
                p.x -= e;
                v.x -= e;
              }
            }
          ],
          [
            12,
            p => {
              quake(p, 260, 40);
              scene_.open = 12;
            }
          ],
          ...[20, 30, 39, 47, 54].map((t, i) => [
            t,
            (p, v) => {
              const x = lerp(p.x + p.f * 300, v.x, (i + 1) / 5);
              fxGround(x, 0.9 + i * 0.12, "255,120,50");
              quake(p, (x - p.x) * p.f, 20 + i * 4);
              SND.fire(0.5);
              for (let j = 0; j < 12; j++)
                P_("flame", x + rnd(-120, 120), F0, rnd(0.4, 0.9), rnd(120, 230), 30, { vy: -rnd(1400, 4200), rgb: "255,130,50", al: 0.9 });
            }
          ]),
          [
            58,
            (p, v) => {
              act(v, "fly", 3);
              look_(v, () => -v.y + 640, 2000, 8);
              for (let i = 0; i < 22; i++)
                P_("rock", v.x + rnd(-620, 620), F0 - rnd(0, 120), rnd(1, 1.6), rnd(60, 210), 50, {
                  vy: -rnd(500, 1900),
                  g: 300,
                  add: 0,
                  vr: rnd(-3, 3)
                });
              SND.wind();
              slow_(0.3, 0.6);
            }
          ],
          [
            92,
            (p, v, k) => {
              k(74);
              const x = v.x;
              v.ts = 0;
              for (let i = 0; i < 70; i++)
                P_("flame", x + rnd(-260, 260), F0 - rnd(0, 2600), rnd(0.4, 1), rnd(180, 420), 40, {
                  vy: -rnd(1800, 5600),
                  rgb: i % 3 ? "255,110,40" : "255,220,130",
                  al: 0.9
                });
              for (let i = 0; i < 4; i++)
                P_("shock", x, F0 - 300 - i * 600, 0.6, 120, 900, { flat: 0.34, rgb: "255,150,60", w8: i * 0.05 });
              crash_(p, x, F0 + v.y - 700, 1.3, { hs: 20, n: 8, rgb: "255,84,40", glow: "255,130,50" });
              SND.fire(1.4);
              v.vy = -3000;
              v.vx = 0;
              stage_("burst", "255,84,40");
              scene_.shut = 92;
            }
          ],
          [120, () => stage_("burst", "255,84,40", 0)],
          [128, () => {}]
        ),
      each(p, v, t) {
        if (t > 58 && t < 92) {
          v.y = -620 * sm01(58, 92, t);
          if (Math.random() < 0.8) embers_(v.x, F0 - 10, 2, "255,150,60", { w: 300, h: 20 });
        }
      },
      // the crack of light on the ground, from his club to the other one's feet
      back(g, p, v, t) {
        crackLight(g, p.x + p.f * 300, v.x + p.f * 260, sm01(12, 54, t) * (1 - sm01(110, 140, t)), t);
      }
    },
    // Daisharin, stronger: he turns so fast the air turns with him
    typhoon: {
      len: 160,
      beats: [104],
      k: 1.6,
      steps: () =>
        steps_(
          [
            0,
            (p, v) => {
              act(p, "sp22", 2);
              jumpTo(p, 12);
              stage_("void");
              act(v, "fly", 2);
              v.y = -60;
              look_("mid", 900, 2300, 9);
              SND.wind();
              v.ts = 9;
              v.tk = 0.5;
            }
          ],
          ...[8, 17, 26, 34, 42, 49, 56, 62, 68, 74, 80].map((t, i) => [
            t,
            (p, v, k) => {
              k(6);
              act(p, "sp22", 1);
              jumpTo(p, 12);
              SND.swish(1.5);
              act(v, i % 2 ? "fly" : "hitH", 1);
              const x = v.x,
                y = F0 + v.y - 640;
              star_(x, y, 260, p.c.glow, rnd(-1, 1));
              shk = Math.max(shk, 10);
              for (let j = 0; j < 3; j++)
                P_("shock", p.x, F0 - 300 - j * 560 - i * 30, 0.42, 240, 1100 + i * 70 + j * 200, {
                  flat: 0.26,
                  rgb: j % 2 ? "255,255,255" : p.c.glow,
                  al: 0.8,
                  w8: j * 0.03
                });
              jolt_(x, y, 0.3);
            }
          ]),
          [
            88,
            (p, v) => {
              act(p, "sp31", 2);
              jumpTo(p, 15);
              stage_("burst", "160,30,40", 0.7);
              slow_(0.35, 0.4);
              look_(v, () => -v.y + 600, 1900, 9);
            }
          ],
          [
            104,
            (p, v, k) => {
              jumpTo(p, 24.6);
              k(66);
              const x = v.x,
                y = F0 + v.y - 700;
              crash_(p, x, y, 1.2, { hs: 18, n: 7 });
              v.ts = 0;
              act(v, "fly", 1);
              v.vy = -700;
              v.vx = p.f * 4600;
              stage_("speed", "255,84,70");
              look_("mid", 900, 2500, 12);
            }
          ],
          [132, () => stage_("speed", "255,84,70", 0)],
          [138, () => {}]
        ),
      each(p, v, t, f) {
        if (t < 88) {
          const u = t / 88,
            a = t * 0.34 + t * t * 0.0021;
          v.x = p.x + Math.cos(a) * (760 - 180 * u);
          v.y = -260 - 1300 * u - Math.sin(a) * 90;
          p.y = 0;
          if (p.s > 42) jumpTo(p, 14);
          for (let i = 0; i < 3; i++) {
            const h = rnd(0, 2300),
              r = 300 + h * 0.32,
              b = rnd(0, TAU);
            P_("streak", p.x + Math.cos(b) * r, F0 - h, 0.22, rnd(120, 360), 30, {
              asp: 3,
              al: 0.6,
              rgb: i ? "200,205,255" : p.c.glow,
              back: Math.sin(b) < 0
            });
          }
          if (Math.random() < 0.5) smoke_(p.x + rnd(-300, 300), F0 - 10, 1, 1400, { flat: 1, s: 130 });
        } else if (t < 104) {
          v.x = glide_(v.x, p.x + p.f * 900, 0.2, f);
          v.y = glide_(v.y, -620, 0.12, f);
          v.vy = 0;
          if (p.s > 18) p.s = 18;
        }
      }
    },
    // Kattobashi, stronger: out of the park
    moon: {
      len: 196,
      beats: [14],
      k: 2.4,
      steps: () =>
        steps_(
          [
            0,
            (p, v) => {
              act(p, "sp32", 2);
              jumpTo(p, 17);
              p.x = v.x - p.f * 960;
              stage_("void");
              v.ts = 9;
              v.tk = 0.05;
              act(v, "hitH", 2);
              look_("mid", 820, 1900, 20, -0.05 * p.f);
              slow_(0.5, 0.3);
              SND.wind();
              fxCharge(p.x - p.f * 600, F0 - 600, 26, p.c.glow, 0.3);
            }
          ],
          [
            14,
            (p, v, k) => {
              const x = v.x,
                y = F0 - 820;
              k(84);
              jumpTo(p, 22);
              kanji("本塁打", "#ffd27a", 900);
              SND.gong();
              SND.steel(1.4);
              crash_(p, x, y, 1.5, { hs: 26, n: 11 });
              v.ts = 0;
              act(v, "fly", 1);
              v.y = -200;
              scene_.fly = 1;
              stage_("speed", "255,84,70");
            }
          ],
          [
            24,
            (p, v) => {
              look_(v, () => -v.y + 700, 2600, 20, 0.18 * p.f);
            }
          ],
          [
            44,
            (p, v) => {
              stage_("moon", "255,170,190");
              look_(v, () => -scene_.top + 700, 2700, 9);
            }
          ],
          // a star, far away
          [
            78,
            (p, v) => {
              const x = v.x,
                y = F0 + v.y - 700;
              v.on = false;
              P_("flare", x, y, 0.7, 80, 900, { e: 0.4 });
              P_("leaf", x, y, 0.6, 200, 1700, { ro: 0 });
              P_("leaf", x, y, 0.6, 200, 1100, { ro: Math.PI / 2 });
              for (let i = 0; i < 5; i++) setTimeout(() => SND.star(i * 2), i * 45);
              SND.bell();
            }
          ],
          [
            104,
            p => {
              look_(p, 860, 1700, 40);
              stage_("void", "", 0);
              act(p, "win", 6);
              p.s = 20;
            }
          ],
          [
            122,
            p => {
              SND.wind();
              look_("mid", 760, 2300, 8);
            }
          ],
          [
            136,
            (p, v, k) => {
              v.on = true;
              v.y = 0;
              act(v, "fall", 1);
              v.s = 3;
              k(40);
              quake(p, (v.x - p.x) * p.f, 46);
              crash_(p, v.x, F0 - 80, 0.9, { hs: 12, n: 4 });
              for (let i = 0; i < 18; i++)
                P_("rock", v.x + rnd(-260, 260), F0 - 20, rnd(0.6, 1.3), rnd(50, 150), 30, {
                  vx: rnd(-1700, 1700),
                  vy: -rnd(1600, 4600),
                  g: 6400,
                  add: 0,
                  vr: rnd(-9, 9)
                });
            }
          ],
          [166, () => {}]
        ),
      each(p, v, t, f) {
        if (t >= 14 && t < 44) {
          const u = (t - 14) / 30;
          v.x += p.f * 120 * (1 - u) * f;
          v.y = -200 - 6800 * u;
          scene_.top = v.y;
          v.vy = 0;
          for (let i = 0; i < 2; i++) smoke_(v.x, F0 + v.y - 600, 1, 200, { s: 130 });
        } else if (t >= 44 && t < 78) {
          v.y -= 52 * f;
          v.vy = 0;
          scene_.top = v.y + 400;
          v.q.rot -= 0;
        } else if (t >= 104 && t < 136) {
          v.x = cl(p.x + p.f * 1050, -ARENA, ARENA);
          v.y = -60 * Math.pow(136 - t, 1.45);
          v.vy = 0;
          if (t > 124) {
            v.on = true;
            P_("leaf", v.x, F0 + v.y - 900, 0.16, 500, 300, { ro: Math.PI / 2, rgb: p.c.glow });
          }
        }
      }
    },
    // Gōka, stronger: the breath, the silence, the beam; it closes to a thread, and then all it went through blows up
    goka: {
      len: 190,
      beats: [136],
      k: 2,
      steps: () =>
        steps_(
          [
            0,
            (p, v) => {
              act(p, "inhale", 3);
              stage_("void");
              act(v, "stun", 2);
              v.ts = 9;
              v.tk = 0.2;
              p.x = v.x - p.f * 1750;
              if (Math.abs(p.x) > ARENA) {
                const e = p.x - Math.sign(p.x) * ARENA;
                p.x -= e;
                v.x -= e;
              }
              p.beam = null;
              look_(p, 1180, 1150, 20, 0.05 * p.f);
              SND.wind();
              hs = 0;
              post.to = 0.5;
            }
          ],
          [
            20,
            p => {
              const M = mouthOf(p);
              P_("leaf", M[0], M[1], 0.4, 200, 1500, { rgb: p.c.glow });
              SND.gong();
              kanji("業火", "#ff7a3c", 900);
              look_(p, 1200, 860, 9, 0.08 * p.f);
            }
          ],
          [
            36,
            () => {
              slow_(0.3, 0.35);
              post.to = 0.35;
            }
          ],
          [
            42,
            (p, v) => {
              act(p, "spit", 1);
              p.aim = -0.12;
              impact(6, "255,84,40");
              look_("mid", 820, 2700, 26);
              stage_("burst", "190,40,24", 0.9);
              SND.fire(1.6);
              SND.boom(1.4);
              noise(1.2, 900, "lowpass", 1.2, 0, 1, 0.5);
              tone(240, 1.1, 0.3, 0, 60, "sawtooth");
              const M = mouthOf(p);
              wave_(M[0], M[1], 1.3, 0.8);
              jolt_(M[0], M[1], 1);
              shk = 44;
              smoke_(p.x, F0 - 10, 18, 2600, { flat: 1 });
            }
          ],
          ...[46, 51, 56, 61, 66, 71, 76, 81, 86, 91].map((t, i) => [
            t,
            (p, v, k) => {
              k(6);
              v.ts = 9;
              v.tk = 0.4;
              act(v, i % 2 ? "hitH" : "hitL", 1);
              v.flash = 1;
              const y = F0 - 760 + rnd(-160, 160);
              star_(v.x - p.f * 60, y, 250 + i * 14, p.c.core, rnd(0, 3));
              sparks_(v.x, y, 12, 4200, p.c.glow, { an: p.f > 0 ? 0 : Math.PI, sp: 0.7 });
              shk = Math.max(shk, 14 + i * 2);
              SND.fire(0.4);
            }
          ]),
          // down to a thread; not a sound
          [
            96,
            (p, v) => {
              scene_.thin = 96;
              look_("mid", 760, 2500, 8);
              stage_("void");
              SND.bell();
              act(v, "stun", 3);
              v.ts = 9;
              v.tk = 0.12;
            }
          ],
          [
            108,
            p => {
              scene_.off = 108;
              scene_.line = 108;
            }
          ],
          ...[114, 118, 122, 126, 130].map((t, i) => [
            t,
            (p, v, k) => {
              const x = lerp(p.x + p.f * 520, v.x - p.f * 160, i / 4.4);
              pillar(x, 0.6 + i * 0.1);
              fxGround(x, 0.7 + i * 0.08, "255,120,50");
              shk = Math.max(shk, 14 + i * 4);
            }
          ]),
          [
            136,
            (p, v, k) => {
              k(66);
              v.ts = 0;
              const x = v.x;
              for (let i = -2; i <= 2; i++) pillar(x + i * 230, 1.5 - Math.abs(i) * 0.3, Math.abs(i) * 0.05);
              crash_(p, x, F0 - 620, 1.6, { hs: 22, n: 9, rgb: "255,84,40", glow: "255,130,50" });
              quake(p, (x - p.x) * p.f, 56);
              act(v, "fly", 1);
              v.y = -4;
              v.vy = -2600;
              v.vx = p.f * 900;
              stage_("burst", "255,84,40");
              look_("mid", 1000, 2900, 14);
              for (let i = 0; i < 24; i++)
                P_("rock", x + rnd(-420, 420), F0 - 20, rnd(0.7, 1.5), rnd(60, 190), 36, {
                  vx: rnd(-2200, 2200),
                  vy: -rnd(1800, 5400),
                  g: 6200,
                  add: 0,
                  vr: rnd(-9, 9)
                });
            }
          ],
          [
            160,
            p => {
              stage_("burst", "255,84,40", 0);
              const M = mouthOf(p);
              smoke_(M[0], M[1], 10, 300, { s: 120, up: 320 });
            }
          ],
          [168, () => {}]
        ),
      each(p, v, t, f) {
        const M = mouthOf(p);
        if (t < 40) {
          inhale_(p, 3, 1.25);
          P_("glow", M[0], M[1], 0.05, 70 + t * 6, 90 + t * 7, { rgb: p.c.glow, al: 0.65 });
          shk = Math.max(shk, t * 0.16);
        } else if (t >= 42 && t < 108) {
          const u = (t - 42) / 54,
            thin = scene_.thin ? 1 - sm01(96, 101, t) : 1;
          openBeam(p, 1, (1.1 + 0.9 * Math.min(1, u)) * Math.max(0.07, thin));
          if (t < 96) {
            v.x = cl(v.x + p.f * 9.2 * f, -ARENA, ARENA);
            v.y = 0;
            shk = Math.max(shk, 9);
          }
        }
      },
      back(g, p, v, t) {
        crackLight(g, p.x + p.f * 420, v.x + p.f * 200, sm01(96, 107, t) * (1 - sm01(150, 176, t)), t);
      }
    },
    // Jigoku-mon: the gate of hell. The earth opens, the fire climbs, and a club the size of the pagoda comes down from the sky
    super: {
      len: 330,
      beats: [246],
      k: 3,
      steps: () =>
        steps_(
          [
            0,
            (p, v) => {
              stage_("void");
              act(v, "fall", 2);
              v.ts = 0;
              act(p, "roar", 3);
              look_(p, 1050, 1500, 14);
              SND.boom();
              SND.wind();
              p.x = v.x - p.f * 1500;
              if (Math.abs(p.x) > ARENA) {
                const e = p.x - Math.sign(p.x) * ARENA;
                p.x -= e;
                v.x -= e;
              }
            }
          ],
          [
            12,
            p => {
              wave_(p.x, F0 - 1250, 1.2, 0.9);
              jolt_(p.x, F0 - 1250, 1);
              shk = 26;
              SND.fire(1);
              for (let i = 0; i < 5; i++)
                P_("ring", p.x + p.f * 150, F0 - 1300, 0.5, 120, 1200 + i * 260, { rgb: p.c.glow, w8: i * 0.05, al: 0.6 });
            }
          ],
          [
            44,
            p => {
              act(p, "plant", 4);
              look_("mid", 800, 2500, 12);
            }
          ],
          [
            57,
            p => {
              quake(p, 250, 50);
              scene_.open = 57;
              impact(5, "255,60,40");
              SND.gong();
            }
          ],
          ...[66, 74, 81, 88, 94, 100, 106, 112].map((t, i) => [
            t,
            (p, v) => {
              const x = v.x + (i % 2 ? 1 : -1) * (1500 - i * 170);
              pillar(x, 0.8 + i * 0.05);
              quake(p, (x - p.x) * p.f, 18 + i * 2);
            }
          ]),
          [
            70,
            (p, v) => {
              act(v, "stun", 4);
              v.ts = 9;
              v.tk = 0.4;
            }
          ],
          [
            118,
            (p, v, k) => {
              k(60);
              v.ts = 0;
              act(v, "fly", 2);
              pillar(v.x, 1.6);
              crash_(p, v.x, F0 - 500, 1, { hs: 12, n: 5, rgb: "255,84,40", glow: "255,130,50" });
              stage_("burst", "255,70,30", 0.8);
              look_(v, () => -v.y + 500, 2600, 12);
            }
          ],
          ...[128, 137, 146, 155].map(t => [
            t,
            (p, v, k) => {
              k(14);
              act(v, "fly", 1);
              pillar(v.x + rnd(-160, 160), 1.2);
              SND.fire(0.8);
              shk = Math.max(shk, 14);
            }
          ]),
          [
            170,
            (p, v) => {
              stage_("void");
              act(v, "stun", 4);
              v.y = 0;
              v.vy = 0;
              v.ts = 9;
              v.tk = 0.12;
              look_("mid", 1450, 3700, 7);
              act(p, "roar", 5);
              SND.wind();
              SND.bell();
            }
          ],
          [
            186,
            () => {
              scene_.fall = 186;
              kanji("地獄門", "#ff5a46", 1500);
              SND.gong();
            }
          ],
          [
            246,
            (p, v, k) => {
              scene_.hitT = 246;
              k(136);
              v.ts = 0;
              act(v, "fall", 1);
              v.s = 4;
              shk = 70;
              SND.boom(1.8);
              SND.gong();
              crash_(p, v.x, F0 - 260, 2, { hs: 32, n: 13, rgb: "255,60,40", glow: "255,110,50" });
              quake(p, (v.x - p.x) * p.f, 64);
              stage_("burst", "255,84,40");
              look_("mid", 900, 3000, 14);
              for (let i = -5; i <= 5; i++) if (i) pillar(v.x + i * 340, 1.1, Math.abs(i) * 0.05);
              for (let i = 0; i < 40; i++)
                P_("rock", v.x + rnd(-900, 900), F0 - 20, rnd(0.8, 1.7), rnd(70, 260), 40, {
                  vx: rnd(-2600, 2600),
                  vy: -rnd(2000, 6400),
                  g: 6200,
                  add: 0,
                  vr: rnd(-9, 9)
                });
            }
          ],
          [282, () => stage_("burst", "255,84,40", 0)],
          [290, () => {}]
        ),
      each(p, v, t) {
        if (t > 118 && t < 170) {
          v.y = -1500 * Math.sin(((t - 118) / 52) * Math.PI);
          v.vy = 0;
        }
        if (t > 57 && t < 246) {
          if (Math.random() < 0.9) embers_(v.x, F0 - 10, 2, "255,140,60", { w: 1500, h: 20 });
          shk = Math.max(shk, 2.5);
        }
        if (t >= 246 && p.shown && p.shown.key === "roar" && p.s > 40) p.s = 40;
      },
      back(g, p, v, t) {
        crackLight(g, v.x - p.f * 1900, v.x + p.f * 1700, sm01(57, 92, t) * (1 - sm01(292, 318, t)), t);
      },
      // the club: his own, seven times as big
      over(g, p, v, t) {
        if (!scene_.fall) return;
        const a = t - scene_.fall,
          h = scene_.hitT ? 0 : 1 - 0.42 * sm01(0, 34, a) - 0.58 * Math.pow(cl(a / 60), 7),
          q = scene_.hitT ? cl((t - scene_.hitT - 26) / 22) : 0;
        if (q >= 1) return;
        const S_ = SHEETS.goriki && SHEETS.goriki.front34,
          b = S_ && S_.places.blade;
        if (!b) return;
        const Z = 2.7,
          k = IMGS.goriki.width / S_.size[0];
        // its shadow grows on the ground
        g.save();
        g.globalAlpha = 0.55 * (1 - h * 0.8) * (1 - q);
        g.fillStyle = "#0b0620";
        g.beginPath();
        g.ellipse(v.x, F0 + 6, 760 - 260 * h, 90 - 40 * h, 0, 0, TAU);
        g.fill();
        g.globalAlpha = 1 - q;
        g.translate(v.x + p.f * -120, F0 + 60 - h * 3300 - q * 500);
        g.scale(p.f, 1);
        g.rotate(Math.PI / 2 + 0.12);
        g.drawImage(IMGS.goriki, b[0] * k, b[1] * k, b[2] * k, b[3] * k, (b[4] - 1080) * Z, b[5] * Z, b[6] * Z, b[7] * Z);
        g.restore();
      }
    }
  }
};
// a pillar of fire out of the ground; a crack in the earth, lit from below
const pillar = (x, k, w8 = 0) => {
  for (let i = 0; i < 38 * k; i++)
    P_("flame", x + rnd(-110, 110) * k, F0 - rnd(0, 500), rnd(0.45, 0.95), rnd(130, 300) * k, 40, {
      vy: -rnd(2600, 6400) * k,
      drag: 1.2,
      rgb: i % 4 ? "255,96,40" : "255,214,120",
      al: 0.9,
      w8: w8 + rnd(0, 0.12)
    });
  P_("shock", x, F0 - 20, 0.45, 80, 620 * k, { flat: 0.24, rgb: "255,130,50", w8 });
  SND.fire(0.6);
};
const crackLight = (g, x0, x1, k, t) => {
  if (k <= 0.01) return;
  const n = 26,
    P = [],
    r = R(77);
  for (let i = 0; i <= n; i++) P.push([lerp(x0, x1, (i / n) * k), (r() - 0.5) * 66]);
  const w = i => (16 + 34 * Math.sin((i / n) * Math.PI)) * (0.85 + 0.15 * Math.sin(t * 0.5 + i));
  g.save();
  g.lineJoin = "round";
  for (const [s, c] of [
    [2.7, "rgba(20,8,34,.95)"],
    [1.7, "#c22a1c"],
    [1.1, "#ff7a2e"],
    [0.5, "#ffe49a"]
  ]) {
    g.fillStyle = c;
    g.beginPath();
    P.forEach(([x, y], i) => g[i ? "lineTo" : "moveTo"](x, F0 + 22 + y * 0.5 - w(i) * s * 0.5));
    for (let i = n; i >= 0; i--) g.lineTo(P[i][0], F0 + 22 + P[i][1] * 0.5 + w(i) * s * 0.5);
    g.closePath();
    g.fill();
  }
  g.restore();
};
