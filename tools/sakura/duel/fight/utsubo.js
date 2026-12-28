// ── 靫 Utsubo: an old carnivorous plant that learned to dance. She sows the ground, binds with her whip, and drinks ──
// Her own rule: the seeds she throws open into jaws on the ground (`garden_`); whoever walks on one is held, and what she strikes
// while he is held she drinks: a third of it comes back to her (`struck`). A low blow or a heavy one cuts the plant.
// drops of amber drawn from one to the other
const sips_ = (o, p, n) => {
  for (let i = 0; i < n; i++) {
    const x = o.x + rnd(-120, 120),
      y = F0 + o.y - rnd(500, 1100),
      l = rnd(0.35, 0.6),
      X = p.x + p.f * 60,
      Y = F0 + p.y - 1250;
    P_("dot", x, y, l, rnd(18, 40), 10, { vx: (X - x) / l, vy: (Y - y) / l - 500 * l, g: 1000, rgb: AMBER_ });
    P_("streak", x, y, l, rnd(30, 60), 6, { vx: (X - x) / l, vy: (Y - y) / l - 500 * l, g: 1000, rgb: AMBER_, al: 0.7 });
  }
};
// leaves thrown from a point: jade and plum, some petals
const leaves_ = (x, y, n, v, o = {}) => {
  for (let i = 0; i < n; i++) {
    const a = o.an === undefined ? rnd(0, TAU) : o.an + rnd(-0.9, 0.9),
      s = v * rnd(0.3, 1.2);
    P_("leaf", x + rnd(-50, 50), y + rnd(-50, 50), rnd(0.5, 1.2), rnd(34, 84), 14, {
      add: 0,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s - (o.up || 300),
      g: 1300,
      drag: 1.6,
      ro: rnd(0, 6),
      vr: rnd(-9, 9),
      asp: rnd(0.28, 0.5),
      fade: 3,
      floor: 6,
      rgb: ["63,154,120", "36,104,88", "107,47,92", "236,224,200"][i % 4]
    });
  }
};
// one plant: it comes out of the seed, waits with its jaws open, bites once
const GARDEN = 2;
const garden_ = (p, x, life = 9) => {
  const L = STAND.filter(q => q.bites && q.own === p);
  if (L.length >= GARDEN) L[0].t = Math.max(L[0].t, L[0].life - 0.25);
  leaves_(x, F0 - 30, 9, 900, { up: 800 });
  smoke_(x, F0 - 20, 3, 500, { flat: 1, rgb: [0.5, 0.4, 0.45], s: 80 });
  SND.leaf(1);
  stand_({
    x: cl(x, -ARENA, ARENA),
    own: p,
    life,
    bites: 1,
    step(q, d) {
      const o = other(p),
        m = o.mv;
      if (q.shut !== undefined) {
        q.shut += d;
        return;
      }
      // cut: by what sweeps the ground or comes down on it
      if (o.st === "move" && m && !m.noHit && o.s >= m.st && o.s <= m.st + m.ac && (m.low || m.over || m.rank > 2)) {
        const dx = (q.x - o.x) * o.f;
        if (dx > -100 && dx < (m.reach || 700) + 60 && q.t > 0.3) {
          q.t = q.life;
          q.cut = 1;
          return;
        }
      }
      if (phase !== "fight" || scene_ || q.t < 0.42 || o.y < -60 || Math.abs(o.x - q.x) > 175 || o.inv > 0 || down_(o)) return;
      q.shut = 0;
      q.t = Math.max(q.t, q.life - 1);
      SND.leaf(1.6);
      SND.fist(0.8);
      if (land(p, o, { dmg: 42, hs: 50, bs: 20, rank: 3, low: 1, push: 1, hit: "N" }, { x: q.x - o.f, f: p.f }) && o.st === "hit") {
        setSt(o, "hit", "held", 2);
        o.stunT = 54;
        o.push = 0;
        o.bound = 0.95;
        o.x += (q.x - o.x) * 0.5;
        say4(o, "Bitten", "bad");
      }
    },
    draw(g, q, u) {
      const up = 1 - Math.pow(1 - cl(q.t / 0.4), 3),
        al = cl(u * q.life * 4),
        sway = Math.sin(clk * 2.4 + q.seed) * 0.03;
      if (q.shut === undefined) extra_("utsubo", g, "trap", q.x, F0 - 84 * up, up * (1 + sway), sway, al, p.f);
      else extra_("utsubo", g, "trapShut", q.x, F0 - 170, 1 + 0.12 * Math.exp(-q.shut * 9) * Math.sin(q.shut * 60), 0, al, p.f);
    },
    end: q => {
      leaves_(q.x, F0 - 90, q.cut ? 22 : 8, q.cut ? 1500 : 600);
      if (q.cut) SND.leaf(1.4);
    }
  });
};
CH.utsubo = {
  name: "UTSUBO",
  kanji: "靫",
  style: "Garden",
  line: "She sows jaws on the ground, binds you with her whip, and drinks what you lose.",
  superName: "Hyakka",
  // what only he can do, as the menu says it (L M H K S...: his keys; ~: a word between two)
  own: { name: "The seeds", keys: ["S"], text: "They open into jaws on the ground. She drinks the life of whoever is held in one." },
  place: "garden", // her arena (arenas.js)
  size: 1.02,
  hp: 1100,
  power: 1.35, // a short jab, slow blows: what lands hurts
  walk: 640,
  back: 600,
  jump: 2420,
  w: 480,
  tall: 1430,
  glow: AMBER_,
  core: "255,240,210",
  stars: [2, 3, 5],
  weapon: { tip: [300, 6], near: [120, -12] },
  chain: 1,
  whip: 640,
  blunt: 0,
  S: { y: -90, p: 4, l: 6, n: 4, tw: 0.1, Su: -50, Sf: 40, w: -35, Nu: -20, Nf: 70, Lx: 120, Rx: -150, Rr: -16, ca: -80, cr: 380, cs: 0 },
  C: { y: -330, p: 14, l: 24, n: 2, Su: -40, Sf: 44, w: -6, Nu: -30, Nf: 80, Lx: 170, Rx: -150, Rr: -30, ca: -30, cr: 420 },
  AIR: { l: 10, p: 4, Lh: -40, Ln: 60, Rh: -104, Rn: 50, Lr: -20, Rr: -40, ca: -110, cr: 420 },
  TUCK: { Lh: -4, Ln: 100, Rh: -36, Rn: 110, l: 16 },
  BALL: { Lh: 10, Ln: 120, Rh: -4, Rn: 122, l: 40, n: 30, Su: -60, Sf: 90, w: 60 },
  DROP: { Lh: -68, Ln: 26, Rh: -98, Rn: 32, Lr: -30, Rr: -40, l: 6 },
  GUARD: { y: -110, l: -2, p: 2, n: 10, tw: 0.1, Su: -34, Sf: 96, w: 60, Nu: -28, Nf: 100, Lx: 110, Rx: -170, ca: -50, cr: 460 },
  CGUARD: { y: -330, l: 14, p: 12, n: 10, Su: -28, Sf: 92, w: 84, Nu: -24, Nf: 100, Lx: 160, Rx: -160, ca: -60, cr: 380 },
  JOLT: { Su: -48, Sf: 110, w: 104 },
  PARRY: { y: -100, l: -6, tw: -0.3, Su: -40, Sf: 100, w: 110, Nu: -50, Nf: 90, f: "closed", ca: -40, cr: 420 },
  BEAT: [
    [{ w: 120 }, { y: -110, l: 16, tw: 0.5, Su: -6, Sf: 24, w: 20, x: 40, ca: 10, cr: 560 }, { w: 10 }],
    [{ Su: -80, w: -30 }, { y: -70, l: -4, tw: 0.2, Su: 60, Sf: 26, w: 64, x: 26, ca: 60, cr: 560 }, { w: 76 }],
    [{ Su: 6, w: 126 }, { y: -160, l: 26, tw: 0.4, Su: -56, Sf: 24, w: -44, x: 32, ca: -30, cr: 560 }, { w: -52 }]
  ],
  G: { s: 120, up: 22, run: 220, runUp: 70 },
  gait: { bob: 5 },
  RUN: { y: -150, l: 34, p: 16, n: -14, Su: -160, Sf: 10, w: -170, Nu: -150, Nf: 20, ca: 178, cr: 600 },
  stride: { tw: 0.1, bob: 12 },
  last: { move: "H", from: 1300, line: -0.3 },
  ai: { far: ["sp1", "sp1", "M", "sp4"] },
  rush: { keys: ["L", "M", "K", "L", "cM", "M"], gap: 18, end: "cH" },
  struck(p, o, m, d) {
    if (!(o.bound > 0)) return;
    p.hp = Math.min(p.max, p.hp + d / 3);
    sips_(o, p, 7);
  },
  // the seed on its way
  shot(g, s, t) {
    if (s.kind !== "seed") return false;
    extra_("utsubo", g, "seed", s.x, F0 - s.h, 1, t * 9 * s.f);
    if (Math.random() < 0.5) P_("dot", s.x, F0 - s.h, 0.4, 26, 6, { rgb: AMBER_, al: 0.7 });
    return true;
  },
  pop(p, x, y, k) {
    leaves_(x, y, (8 * k) | 0, 1300 * k);
  },
  po(S, C, c, back) {
    return {
      // she never stands still: a slow figure of eight, from the roots up
      stand: cycle(
        S,
        [
          [0, { y: S.y, l: S.l, Su: S.Su, Nu: S.Nu, ca: S.ca }],
          [0.25, { l: S.l + 2.4, n: S.n - 3, tw: S.tw + 0.05, ca: S.ca + 14 }],
          [0.5, { y: S.y - 12, l: S.l, Su: S.Su + 5, Nu: S.Nu + 6, ca: S.ca + 22, cr: S.cr - 40 }],
          [0.75, { l: S.l - 2, n: S.n + 2, tw: S.tw - 0.05, ca: S.ca + 8 }]
        ],
        190
      ),
      // a closed flower on the ground; it rises and opens
      intro: c(
        [
          [18, { y: -420 }],
          [44, { y: -120, l: 4, p: 2, n: 20, Su: -60, Sf: 60, Nu: -60, Nf: 60, f: "calm" }],
          [56, { y: -60, l: -8, n: -16, Su: 30, Sf: 20, w: 40, Nu: 40, Nf: 20, ca: 60, cr: 520, f: "shout" }, "x"],
          [66, {}],
          [86, { ...S, f: "calm" }, "s"]
        ],
        88,
        { ...S, y: -440, l: 40, p: 24, n: 40, Su: -40, Sf: 120, w: 100, Nu: -40, Nf: 120, ca: -80, cr: 300, f: "closed" }
      ),
      win: c(
        [
          [20, { y: -60, Su: -70, Sf: 20, Nu: -70, Nf: 20, w: -40, l: 0, ca: -80 }],
          [44, { y: -40, l: -10, n: -20, Su: 50, Sf: 30, w: 60, Nu: 56, Nf: 30, Lx: 70, Rx: -80, Rr: 0, ca: 40, cr: 500, f: "shout" }],
          [80, { l: 0, n: 16, Su: -40, Sf: 100, Nu: -40, Nf: 104, w: 90, ca: -80, cr: 420, f: "closed" }]
        ],
        1e6
      )
    };
  },
  scenes: {
    // Karami, stronger: bound from head to foot, she drinks, and throws away what is left
    drink: {
      len: 150,
      beats: [104],
      k: 1.4,
      steps: () =>
        steps_(
          [
            0,
            (p, v, k) => {
              k(26);
              stage_("garden");
              v.f = -p.f;
              act(v, "held", 3);
              act(p, "sp31", 2);
              jumpTo(p, m_(p, "sp31").st + 2);
              look_("mid", 780, 1900, 10);
              SND.leaf(1.6);
            }
          ],
          [22, p => (act(p, "win", 8), jumpTo(p, 26), look_("mid", 900, 1450, 7))],
          ...[34, 46, 58, 70].map((t, i) => [
            t,
            (p, v, k) => {
              k(15);
              p.hp = Math.min(p.max, p.hp + 10);
              v.flash = 0.6;
              sips_(v, p, 16);
              P_("glow", p.x, F0 - 1280, 0.5, 260 + i * 60, 420 + i * 80, { rgb: AMBER_, al: 0.7 });
              SND.star(i);
              hs = 3;
            }
          ]),
          [84, (p, v) => (act(p, "H", 6), look_("mid", 860, 2000, 9))],
          [92, p => jumpTo(p, Math.max(0, m_(p, "H").st - 12))],
          [
            104,
            (p, v, k) => {
              k(44);
              act(v, "fly", 1);
              v.y = -4;
              v.vy = -1700;
              v.vx = p.f * 1300;
              crash_(p, v.x, F0 - 760, 0.8);
              leaves_(v.x, F0 - 760, 50, 3000);
              look_("mid", 950, 2400, 12);
            }
          ],
          [128, () => stage_("garden", "", 0)]
        ),
      each: (p, v, t, f) => {
        if (t < 84) {
          v.x = glide_(v.x, p.x + p.f * 560, 0.12, f);
          p.lock = at2(v, v.b, v.b.hands.N);
        } else p.lock = null;
      }
    },
    // Hyakka: a hundred flowers open in the dark, and the ground closes its jaws
    super: {
      len: 340,
      beats: [262],
      k: 3,
      steps: () => {
        const FL = Array.from({ length: 16 }, (_, i) => [
          (i % 2 ? 1 : -1) * (260 + (i >> 1) * 330 + (i % 3) * 60),
          0.7 + ((i * 7) % 5) * 0.13
        ]);
        return steps_(
          [
            0,
            (p, v) => {
              stage_("void");
              v.f = -p.f;
              v.ts = 9;
              v.tk = 0.3;
              act(v, "hitH", 2);
              scene_.x = v.x;
              look_("mid", 780, 1900, 12);
              SND.wind();
            }
          ],
          // she closes; the light goes out
          [16, p => (act(p, "crouch", 8), look_(p, 620, 1300, 7), SND.bell())],
          [
            44,
            p => {
              stage_("garden");
              act(p, "win", 10);
              jumpTo(p, 24);
              kanji("花", "#ffd9a0", 700);
              look_("mid", 800, 2300, 6);
              SND.gong();
            }
          ],
          // flowers, one after the other, from her to him and beyond
          ...FL.map(([dx, z], i) => [
            52 + i * 5,
            (p, v) => {
              const x = scene_.x + dx;
              stand_({
                x,
                life: (262 - 52 - i * 5) / 60,
                draw(g, q) {
                  const up = 1 - Math.pow(1 - cl(q.t / 0.35), 3),
                    a = Math.sin(clk * 1.7 + q.seed) * 0.05,
                    h = (330 + ((i * 53) % 260)) * up;
                  g.strokeStyle = "#1c4a40";
                  g.lineWidth = 16;
                  g.beginPath();
                  g.moveTo(q.x, F0 + 10);
                  g.quadraticCurveTo(q.x + 40 * Math.sin(q.seed), F0 - h * 0.5, q.x + a * 300, F0 - h);
                  g.stroke();
                  extra_("utsubo", g, "flower", q.x + a * 300, F0 - h, z * up, a * 3);
                }
              });
              P_("glow", x, F0 - 420, 0.6, 200, 460, { rgb: AMBER_, al: 0.5 });
              SND.star(i % 8);
            }
          ]),
          // the vines take him
          ...[76, 92, 108, 124, 140].map((t, i) => [
            t,
            (p, v, k) => {
              k(13);
              p.hp = Math.min(p.max, p.hp + 9);
              v.tk = 0.05;
              act(v, "held", 3);
              sips_(v, p, 14);
              leaves_(v.x, F0 + v.y - 500, 10, 1300);
              SND.leaf(1.2);
              hs = 3;
              shk = Math.max(shk, 8);
            }
          ]),
          // under him, enormous, it opens
          [
            156,
            (p, v) => {
              look_(v, 780, 2500, 5);
              SND.drum(1);
              SND.fire(1);
              stand_({
                x: scene_.x,
                life: (340 - 156) / 60,
                draw(g, q) {
                  const up = 1 - Math.pow(1 - cl(q.t / 0.5), 3),
                    s = q.t * 60 + 156;
                  if (s < 262) extra_("utsubo", g, "trap", q.x + (s > 236 ? rnd(-8, 8) : 0), F0 + 60 - 300 * up, 4.4 * up, 0);
                  else if (s < 300)
                    extra_(
                      "utsubo",
                      g,
                      "trapShut",
                      q.x,
                      F0 - 640,
                      4.2 * (1 + 0.08 * Math.exp(-(s - 262) / 7) * Math.sin(s)),
                      0,
                      cl((300 - s) / 14)
                    );
                }
              });
              smoke_(scene_.x, F0 - 20, 14, 1500, { flat: 1, rgb: [0.42, 0.32, 0.4], s: 160 });
            }
          ],
          [196, p => (act(p, "stand", 10), look_(p, 1000, 1200, 5, -0.03 * p.f))],
          [222, (p, v) => (act(p, "sp21", 6), look_(v, 760, 2300, 9), slow_(0.4, 0.35), SND.slowIn())],
          [
            262,
            (p, v, k) => {
              v.ts = 0;
              v.tk = 1;
              k(120);
              p.hp = Math.min(p.max, p.hp + 40);
              kanji("喰", "#ffb84c", 900);
              stage_("burst", AMBER_);
              crash_(p, v.x, F0 - 720, 1.5, { n: 10, hs: 24 });
              leaves_(v.x, F0 - 720, 130, 4600, { up: 900 });
              petals_(v.x, F0 - 720, 120, 4200, { l: 2.2, s: 1.3 });
              SND.gong();
              SND.boom(1.1);
              act(v, "fly", 1);
              v.y = -300;
              v.vy = -2100;
              v.vx = p.f * 700;
              look_("mid", 1050, 2900, 14);
            }
          ],
          [304, () => stage_("garden", "", 0)]
        );
      },
      each(p, v, t, f) {
        if (t > 76 && t < 262) {
          v.x = glide_(v.x, scene_.x, 0.2, f);
          v.y = -Math.min(420, (t - 76) * 4.4) - 14 * Math.sin(t * 0.09);
        }
      }
    }
  },
  blows(S, C) {
    const F = this,
      B = o => blow(F, o),
      D = o => blow(F, o, C),
      J = o => blow(F, { air: 1, ...o }),
      // the whip goes out: hand, arm and vine in one line; then it falls back in curves
      out = (st, a, d, o) => [
        [st - 3, { ca: a + 150, cr: 420 }],
        [st - 1.2, { ca: a + 46, cr: 560 }],
        [st + 1, { ca: a, cr: d, ...o }, "x"],
        [st + 4, { cr: d * 0.98, ca: a - 2 }],
        [st + 14, { cr: 430, ca: -64 }]
      ];
    return {
      // the jaws of her hand, closed on him
      L: B({
        hit: "N",
        hi: 1,
        st: 5,
        ac: 3,
        rc: 10,
        dmg: 32,
        hs: 15,
        bs: 11,
        keys: [
          [3, { l: 0, tw: -0.4, Nu: -100, Nf: 100, N: "open" }],
          [5.6, { x: 60, l: 18, p: 8, tw: 0.7, Nu: 2, Nf: 6, N: "fist", Lx: S.Lx + 56, y: -110 }, "x"],
          [9, { Nu: -6 }]
        ]
      }),
      M: B({
        hit: "C",
        st: 11,
        ac: 4,
        rc: 19,
        dmg: 56,
        hs: 20,
        bs: 14,
        push: 420,
        keys: [
          [6, { l: -10, p: -4, tw: -0.5, Su: 120, Sf: 40, w: 150, Nu: -50, Nf: 40, x: -20 }],
          ...out(11, -4, 620, { x: 60, l: 22, p: 10, tw: 0.6, Su: 4, Sf: 6, w: 0, Lx: S.Lx + 90, Rr: -34, f: "shout" })
        ].sort((a, b) => a[0] - b[0])
      }),
      // round over her head, down, from very far
      H: B({
        hit: "C",
        over: 1,
        st: 19,
        ac: 4,
        rc: 26,
        dmg: 98,
        hs: 26,
        bs: 17,
        push: 800,
        big: 1,
        keys: [
          [8, { x: -30, y: -70, l: -16, p: -8, tw: -0.7, Su: 130, Sf: 30, w: 170, Nu: -40, Nf: 60, ca: 190, cr: 560 }],
          [15, { Su: 110, w: 120, ca: 120, cr: 620, l: -18 }],
          [20, { x: 130, Lx: S.Lx + 170, y: -150, l: 30, p: 14, tw: 0.8, Su: 0, Sf: 4, w: -8, ca: -8, cr: 680, Rr: -46, f: "shout" }],
          [23, { l: 42, Su: -40, w: -44, ca: -34 }],
          [34, { ca: -64, cr: 430 }]
        ]
      }),
      K: B({
        kick: 1,
        hit: "R",
        st: 7,
        ac: 4,
        rc: 15,
        dmg: 52,
        hs: 19,
        bs: 13,
        push: 860,
        keys: [
          [5, { x: 20, y: -50, l: 0, p: -4, tw: -0.2, Rk: 1, Rh: 4, Rn: 112, Rr: 20 }],
          [8, { x: 60, y: -30, l: -20, p: -20, tw: 0.4, Rh: 12, Rn: 4, Rr: 80, f: "shout" }, "x"],
          [11.5, { l: -18 }],
          [15, { Rh: -8, Rn: 92, Rr: 30, l: 4, p: 0 }]
        ]
      }),
      cL: D({
        hit: "N",
        low: 1,
        st: 5,
        ac: 3,
        rc: 10,
        dmg: 28,
        hs: 14,
        bs: 10,
        keys: [
          [3, { tw: -0.4, Nu: -110, Nf: 90, N: "open" }],
          [5.6, { x: 46, l: 38, tw: 0.8, Nu: -34, Nf: 6, N: "fist", Lx: C.Lx + 40 }, "x"],
          [9, { l: 36 }]
        ]
      }),
      // the whip runs along the ground
      cM: D({
        hit: "C",
        low: 1,
        st: 11,
        ac: 4,
        rc: 18,
        dmg: 52,
        hs: 20,
        bs: 13,
        keys: [
          [6, { l: 4, tw: -0.7, Su: -150, Sf: 30, w: 190 }],
          ...out(11, -8, 640, { x: 60, l: 36, tw: 0.7, Su: -44, Sf: 4, w: -16, Lx: C.Lx + 70, f: "shout" })
        ].sort((a, b) => a[0] - b[0])
      }),
      // both sleeves thrown up, and the vine with them
      cH: D({
        up: 1,
        st: 10,
        ac: 5,
        rc: 26,
        dmg: 88,
        hs: 26,
        bs: 16,
        launch: -2150,
        big: 1,
        keys: [
          [6, { y: -370, l: 38, tw: -0.4, Su: -120, Sf: 30, w: -150, Nu: -120, Nf: 40, ca: -150, cr: 460 }],
          [
            12,
            {
              x: 80,
              y: -80,
              l: 0,
              p: -4,
              tw: 0.4,
              Su: 24,
              Sf: 10,
              w: 34,
              Nu: 20,
              Nf: 20,
              ca: 30,
              cr: 480,
              Lx: C.Lx + 50,
              Rr: -46,
              f: "shout"
            }
          ],
          [15.5, { x: 92, y: -10, l: -18, p: -10, n: -14, Su: 84, Sf: 8, w: 96, Nu: 80, Nf: 14, ca: 84, cr: 560, o: "up" }],
          [24, { ca: 130, cr: 460 }],
          [32, { ca: -70, cr: 400 }]
        ]
      }),
      cK: D({
        kick: 1,
        hit: "R",
        low: 1,
        kd: 1,
        st: 8,
        ac: 4,
        rc: 21,
        dmg: 54,
        hs: 20,
        bs: 12,
        keys: [
          [5, { y: -390, l: 24, p: 10, Rk: 1, Rh: -70, Rn: 106, Rr: -10 }],
          [9, { x: 60, y: -410, l: -8, p: -20, tw: 0.5, Rh: -22, Rn: 2, Rr: 60, f: "shout" }, "x"],
          [13, { Rh: -20 }],
          [18, { Rh: -60, Rn: 86, Rr: 0 }]
        ]
      }),
      // the two jaws come down together
      fH: B({
        hit: ["N", "S"],
        over: 1,
        st: 21,
        ac: 4,
        rc: 20,
        dmg: 86,
        hs: 24,
        bs: 15,
        big: 1,
        keys: [
          [
            11,
            {
              y: -50,
              l: -20,
              p: -10,
              tw: 0,
              Su: 110,
              Sf: 40,
              w: 130,
              Nu: 116,
              Nf: 40,
              N: "open",
              x: 30,
              Rr: -34,
              ca: 150,
              cr: 460,
              o: "up"
            }
          ],
          [18, { l: -24, x: 50 }],
          [20, { Lx: S.Lx + 160, Ly: 60, x: 110 }],
          [
            22,
            {
              x: 210,
              Lx: S.Lx + 240,
              Ly: 0,
              y: -170,
              l: 32,
              p: 16,
              Su: 0,
              Sf: 6,
              w: -20,
              Nu: 0,
              Nf: 6,
              N: "fist",
              Rr: -48,
              f: "shout",
              ca: -40
            }
          ],
          [24.5, { y: -230, l: 46, Su: -50, Nu: -48, w: -60 }],
          [32, {}]
        ]
      }),
      jL: J({
        hit: "N",
        st: 5,
        ac: 6,
        rc: 9,
        dmg: 30,
        hs: 17,
        bs: 11,
        keys: [
          [3, { Nu: -90, Nf: 90, N: "open", tw: -0.3 }],
          [6, { Nu: -26, Nf: 6, N: "fist", l: 24, tw: 0.7 }, "x"],
          [12, {}]
        ]
      }),
      jM: J({
        hit: "C",
        st: 9,
        ac: 5,
        rc: 13,
        dmg: 52,
        hs: 20,
        bs: 13,
        keys: [
          [5, { Su: 120, Sf: 40, w: 150, l: -8, tw: -0.5 }],
          ...out(9, -32, 560, { Su: -20, Sf: 6, w: -26, l: 24, tw: 0.6, f: "shout" })
        ].sort((a, b) => a[0] - b[0])
      }),
      jH: J({
        hit: ["N", "S"],
        st: 10,
        ac: 7,
        rc: 15,
        dmg: 82,
        hs: 24,
        bs: 16,
        spike: 1,
        big: 1,
        keys: [
          [7, { Su: 120, Sf: 40, w: 140, Nu: 124, Nf: 40, N: "open", l: -22, p: -8, ca: 150, o: "up" }],
          [12, { Su: -20, Sf: 6, w: -30, Nu: -16, Nf: 6, N: "fist", l: 36, p: 12, f: "shout", ca: -50 }],
          [16, { Su: -66, Nu: -60, w: -76, l: 48 }],
          [24, {}]
        ]
      }),
      jK: J({
        kick: 1,
        hit: "L",
        st: 5,
        ac: 10,
        rc: 9,
        dmg: 50,
        hs: 19,
        bs: 12,
        keys: [
          [3, { Lh: 6, Ln: 106, Rh: -30, Rn: 106, l: 6 }],
          [6.5, { Lh: -34, Ln: 0, Lr: 36, Rh: -50, Rn: 112, l: -14, p: -12, f: "shout" }, "x"],
          [16, { Lh: -36 }]
        ]
      }),
      // Tane: a seed thrown in an arc; where it falls, jaws open and wait
      ...three("sp1", s =>
        B({
          name: "Tane",
          st: 13,
          ac: 3,
          rc: 22,
          dmg: 0,
          noHit: 1,
          keys: [
            [8, { l: -12, p: -4, tw: -0.6, Nu: -140, Nf: 60, N: "fist", x: -20 }],
            [13.6, { x: 50, Lx: S.Lx + 60, l: 18, p: 8, tw: 0.7, Nu: 50, Nf: 6, N: "open", f: "shout" }, "x"],
            [18, { Nu: 70 }]
          ],
          ev: [
            [
              13,
              p => {
                const n = s === 2 ? 2 : 1;
                for (let i = 0; i < n; i++)
                  shots.push({
                    own: p,
                    kind: "seed",
                    x: p.x + p.f * 330,
                    f: p.f,
                    t: 0,
                    life: 2,
                    v: [560, 1150, 700][s] + i * 760,
                    h: 1150,
                    vh: 900,
                    g: 4200,
                    dmg: 30,
                    hs: 18,
                    bs: 12,
                    hit: "N",
                    end: q => garden_(p, q.x)
                  });
                SND.swish(1);
                SND.leaf(0.8);
              }
            ]
          ]
        })
      ),
      // Hanagasa: she turns as she rises, sleeves and skirt open like a parasol
      ...three("sp2", s =>
        B({
          name: "Hanagasa",
          up: 1,
          hit: "S",
          st: 5,
          ac: 15,
          rc: 30 + 3 * s,
          dmg: 100 + 15 * s,
          hs: 30,
          bs: 18,
          launch: -2250,
          big: 1,
          reach: 520,
          inv: [0, 8 + 2 * s],
          jump: [5, -1750 - 180 * s, 260],
          keys: [
            [3.4, { y: -330, l: 36, p: 14, tw: -0.8, Su: -60, Sf: 80, w: 20, Nu: -60, Nf: 80, ca: -150, cr: 420, f: "closed" }],
            [
              6,
              {
                y: 0,
                l: 0,
                p: 0,
                tw: 0.4,
                Su: 14,
                Sf: 6,
                w: 10,
                Nu: 170,
                Nf: 6,
                Lk: 1,
                Rk: 1,
                Lh: -80,
                Ln: 30,
                Rh: -96,
                Rn: 40,
                ca: 10,
                cr: 560,
                f: "shout"
              }
            ],
            [20, { flip: s > 1 ? 5 : 3, ca: 370, l: -8, n: -10 }, "l"],
            [24, { Su: -20, Nu: 200, ca: 400 }],
            [36, { Lh: -70, Ln: 26, Rh: -98, Rn: 30, l: 12, Su: -40, Sf: 40, Nu: -30, Nf: 60, ca: 290, cr: 420 }]
          ],
          ev: [6, 10, 14, 18].map(t => [t, p => leaves_(p.x, F0 + p.y - 800, 9, 1700)])
        })
      ),
      // Karami: the vine goes round him and brings him to her
      ...three("sp3", s =>
        B({
          name: "Karami",
          hit: "C",
          st: 15,
          ac: 4,
          rc: 28,
          dmg: 58 + 10 * s,
          hs: 40,
          bs: 14,
          pull: 520,
          cine: s === 2 ? "drink" : 0,
          keys: [
            [8, { l: -14, p: -6, tw: -0.8, Su: -150, Sf: 30, w: -170, x: -30 }],
            ...out(15, 0, 760 + 90 * s, {
              x: 90,
              Lx: S.Lx + 120,
              l: 30,
              p: 14,
              tw: 0.9,
              Su: -2,
              Sf: 4,
              w: 0,
              y: -140,
              Rr: -46,
              f: "shout"
            }),
            [23, { l: -14, Su: -70, Sf: 80, w: 20, x: 40, cr: 420 }]
          ].sort((a, b) => a[0] - b[0]),
          ev: [
            [
              17,
              p => {
                if (!p.touched) return;
                const o = other(p);
                const k = Math.min(20, o.ki);
                o.ki -= k;
                gain(p, k);
                sips_(o, p, 12);
              }
            ]
          ]
        })
      ),
      // Kafun: a breath of pollen that hangs in the air; whoever stands in it falls half asleep
      ...three("sp4", s =>
        B({
          name: "Kafun",
          st: 14,
          ac: 3,
          rc: 22,
          dmg: 0,
          noHit: 1,
          keys: [
            [9, { l: -16, p: -8, n: -20, Su: -70, Sf: 60, Nu: -70, Nf: 60, f: "closed" }],
            [14.6, { x: 40, Lx: S.Lx + 50, l: 30, p: 14, n: 16, Su: -140, Sf: 10, Nu: -140, Nf: 10, f: "shout" }, "x"],
            [24, {}]
          ],
          ev: [
            [
              14,
              p => {
                const w = 420 + 90 * s;
                STAND = STAND.filter(q => !(q.pollen && q.own === p));
                SND.wind();
                stand_({
                  x: cl(p.x + p.f * (560 + 60 * s), -ARENA, ARENA),
                  own: p,
                  life: 2.4 + 0.7 * s,
                  pollen: 1,
                  step(q, d) {
                    const o = other(p);
                    if (Math.random() < d * 46) {
                      const x = q.x + rnd(-w, w);
                      P_("dot", x, F0 - rnd(60, 1250), rnd(0.8, 1.6), rnd(10, 26), 4, {
                        vx: rnd(-90, 90),
                        vy: rnd(-120, 40),
                        rgb: AMBER_,
                        al: 0.9
                      });
                    }
                    if (Math.abs(o.x - q.x) < w && !scene_ && phase === "fight" && !(o.ts > 0.2)) {
                      o.ts = 0.08;
                      o.tk = 0.62;
                      if (!q.told) {
                        q.told = 1;
                        say4(o, "Drowsy", "bad");
                      }
                    }
                  },
                  draw(g, q, u) {
                    const al = 0.3 * cl(u * 5) * cl(q.t * 5);
                    for (let i = 0; i < 5; i++) {
                      const x = q.x + (i - 2) * w * 0.42,
                        y = F0 - 420 - 160 * Math.sin(clk * 0.9 + i * 1.9),
                        r = w * (0.62 + 0.08 * Math.sin(clk * 1.3 + i)),
                        G = g.createRadialGradient(x, y, 0, x, y, r);
                      G.addColorStop(0, `rgba(${AMBER_},${al.toFixed(3)})`);
                      G.addColorStop(1, `rgba(${AMBER_},0)`);
                      g.fillStyle = G;
                      g.fillRect(x - r, y - r, 2 * r, 2 * r);
                    }
                  }
                });
              }
            ]
          ]
        })
      ),
      super: B({
        name: "",
        rank: 5,
        super: 1,
        hit: "C",
        st: 9,
        ac: 8,
        rc: 40,
        dmg: 46,
        hs: 40,
        bs: 24,
        big: 1,
        inv: [0, 14],
        keys: [
          [5, { x: -20, l: -14, tw: -0.8, Su: -150, Sf: 30, w: -170 }],
          ...out(9, 0, 820, { x: 160, Lx: S.Lx + 190, l: 30, p: 14, tw: 0.9, Su: 0, Sf: 4, w: 0, y: -140, f: "shout" })
        ].sort((a, b) => a[0] - b[0])
      }),
      // Ochiba: a dead leaf turning as it falls
      jS: J({
        name: "Ochiba",
        rank: 4,
        dive: 1,
        hit: "R",
        st: 10,
        ac: 34,
        rc: 8,
        dmg: 78,
        hs: 26,
        bs: 15,
        big: 1,
        kd: 1,
        ev: DIVE,
        keys: [
          [7, { ...F.BALL, l: -6, n: 0, Su: 120, Nu: 130, o: "up" }],
          [
            11,
            {
              l: -24,
              p: -14,
              Rh: -50,
              Rn: 0,
              Rr: 50,
              Lh: -20,
              Ln: 90,
              Su: 150,
              Sf: 6,
              w: 160,
              Nu: 160,
              Nf: 6,
              ca: 150,
              cr: 560,
              f: "shout",
              o: "up"
            },
            "x"
          ],
          [44, {}]
        ]
      })
    };
  }
};
