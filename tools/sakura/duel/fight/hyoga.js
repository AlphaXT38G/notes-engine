// ── 渡 Hyōga: the ferryman of a frozen sea. Slow, heavy, long: his pole keeps you away, the cold does the rest ──
// His own rule: the blows that carry ice (`frost`) leave a mark; three marks and the other one is ice himself for a second (marks.js).
// `slick`: he does not run, he slides on his belly.
const ICE_ = "140,214,255";
// ice bursts out of the ground around x, one bush after another
const burst_ = (x, n, k, dir = 0) => {
  for (let i = 0; i < n; i++) {
    const at = x + (dir ? dir * i * 190 : (i - (n - 1) / 2) * 260);
    if (Math.abs(at) < ARENA + 300) spikes_(at, k * (dir ? 0.7 + (0.5 * i) / n : 1 - Math.abs(i - (n - 1) / 2) * 0.16), 0.8);
  }
};
CH.hyoga = {
  name: "HYŌGA",
  kanji: "渡",
  style: "Glacier",
  line: "A boatman's long pole, and the cold: three marks of frost and you are ice.",
  superName: "Sanzu no Watashi",
  // what only he can do, as the menu says it (L M H K S...: his keys; ~: a word between two)
  own: {
    name: "Three marks of frost",
    keys: ["S"],
    text: "Blows of ice leave crystals. The third turns the other to ice: strike, and it shatters."
  },
  place: "ice", // his arena (arenas.js)
  size: 1.04,
  hp: 1180,
  walk: 560,
  back: 470,
  jump: 2260,
  w: 600,
  tall: 1360,
  hurt: 190,
  glow: ICE_,
  core: "232,250,255",
  stars: [4, 2, 5],
  // deep, slide: how far the pole sinks in the ground, how far it slides in his hand (pose.js)
  weapon: { tip: [840, 0], near: [330, 0], butt: -440, deep: 24, slide: 330 },
  S: { y: -40, p: 2, l: 4, n: 2, tw: 0.1, Su: -58, Sf: 50, w: 28, Nu: -96, Nf: 22, Lx: 110, Rx: -120, Rr: -8 },
  C: { y: -150, p: 12, l: 18, n: 8, Su: -46, Sf: 50, w: 12, Nu: -110, Nf: 40, Lx: 140, Rx: -120, Rr: -20 },
  AIR: { l: 10, p: 4, Lh: -60, Ln: 40, Rh: -100, Rn: 36, Lr: -20, Rr: -40, Nu: -150, Nf: 10 },
  TUCK: { Lh: -40, Ln: 70, Rh: -60, Rn: 76, l: 16 },
  BALL: { Lh: -20, Ln: 90, Rh: -30, Rn: 92, l: 34, n: 26, Su: -60, Sf: 80, w: 60 },
  DROP: { Lh: -74, Ln: 20, Rh: -98, Rn: 24, Lr: -26, Rr: -34, l: 6 },
  GUARD: { y: -56, l: -2, p: 0, tw: 0.2, Su: -40, Sf: 84, w: 84, Nu: -40, Nf: 60, Lx: 110, Rx: -130 },
  CGUARD: { y: -160, l: 10, p: 8, Su: -32, Sf: 84, w: 78, Nu: -40, Nf: 70, Lx: 140, Rx: -130, Rr: -20 },
  JOLT: { Su: -54, Sf: 98, w: 98 },
  PARRY: { y: -50, l: -8, tw: -0.3, Su: -50, Sf: 92, w: 112, Lx: 110, Rx: -140, f: "calm" },
  BEAT: [
    [{ w: 124 }, { y: -60, l: 14, tw: 0.5, Su: -10, Sf: 30, w: 26, x: 40 }, { w: 18 }],
    [{ Su: -80, w: -30 }, { y: -30, l: -4, tw: 0.2, Su: 48, Sf: 30, w: 52, x: 26 }, { w: 62 }],
    [{ Su: 8, Sf: 78, w: 128 }, { y: -90, l: 22, tw: 0.4, Su: -52, Sf: 26, w: -38, x: 30 }, { w: -46 }]
  ],
  G: { s: 110, up: 34, run: 170, runUp: 60 },
  // on his belly, the pole along his flank, the feet pushing behind
  RUN: {
    y: -170,
    rot: 74,
    l: 6,
    p: 4,
    n: -58,
    Su: -80,
    Sf: 6,
    w: 250,
    Nu: -160,
    Nf: 6,
    Lk: 1,
    Rk: 1,
    Lh: -92,
    Ln: 10,
    Rh: -96,
    Rn: 14,
    Lr: -60,
    Rr: -66
  },
  stride: { a: { Nu: -150, Nf: 10 }, b: { Nu: -168, Nf: 4 } },
  last: { move: "H", from: 1100, line: -0.1, quake: 520 },
  ai: { far: ["sp1", "sp1", "sp3"] },
  rush: { keys: ["L", "K", "M", "L", "cM", "M"], gap: 19, end: "cH", wait: 28 },
  // the ice that runs along the ground (sp1) is a row of crystals; the wave itself is not drawn
  shot(g, s) {
    if (s.kind !== "quake") return false;
    const n = Math.floor(Math.abs(s.x - (s.x0 === undefined ? (s.x0 = s.x) : s.x0)) / 175);
    while ((s.done = s.done || 0) <= n) {
      spikes_(s.x0 + s.f * s.done * 175, (s.k || 0.8) * (0.7 + 0.3 * Math.random()), 0.5);
      s.done++;
    }
    return true;
  },
  // what flies when he hits: chips of ice, and less light than the others
  pop(p, x, y, k) {
    chips_(x, y, (12 * k) | 0, 1500 * k);
  },
  po(S, C, c, back) {
    return {
      // he breathes slowly; the pole sways as on a boat
      stand: cycle(
        S,
        [
          [0, { y: S.y, l: S.l, w: S.w, Nu: S.Nu }],
          [0.5, { y: S.y - 8, l: S.l + 2, w: S.w - 3, Nu: S.Nu - 4, n: S.n - 3 }]
        ],
        210
      ),
      // he pushes his boat in, sets the pole down, looks up
      intro: c(
        [
          [22, { Su: -40, Sf: 40, w: -74, l: 22 }],
          [40, { Su: -70, Sf: 40, w: -84, l: 34, x: 60, Lx: S.Lx + 60 }],
          [56, { Su: 10, Sf: 30, w: 80, l: -4, n: -14, f: "shout" }],
          [64, { f: "calm" }],
          [84, { ...S }, "s"]
        ],
        86,
        { ...S, y: -24, Su: -30, Sf: 60, w: -66, l: 10, Lx: 90, Rx: -100 }
      ),
      // the pole planted, both flippers down, the head bowed: another one ferried
      win: c(
        [
          [18, { y: -30, Su: -10, Sf: 40, w: 60, l: 0 }],
          [34, { y: -18, Su: -30, Sf: 34, w: 92, l: -4, n: -22, Nu: -100, Nf: 8, Lx: 80, Rx: -80, Rr: 0, f: "shout" }],
          [60, { n: 18, f: "closed" }]
        ],
        1e6
      )
    };
  },
  scenes: {
    // Hyōzan, stronger: an iceberg under him, then the pole through it
    berg: {
      len: 140,
      beats: [84],
      k: 1.6,
      steps: () =>
        steps_(
          [
            0,
            (p, v, k) => {
              k(34);
              stage_("ice");
              v.f = -p.f;
              v.y = -60;
              act(v, "fly", 2);
              act(p, "win", 6);
              scene_.x = v.x;
              look_(v, () => -v.y + 560, 2300, 8);
              SND.ice(1.8);
              SND.boom(0.7);
              burst_(v.x, 5, 1.2);
              slow_(0.2, 0.5);
            }
          ],
          ...[10, 20, 30, 40].map((t, i) => [
            t,
            (p, v, k) => {
              k(11);
              stand_({
                x: scene_.x + (i - 1.5) * 110,
                life: 1.3 - t / 60,
                draw(g, q, u) {
                  const up = 1 - Math.pow(1 - cl(q.t / 0.1), 3);
                  shard_(g, q.x, F0 + 40, (900 + i * 330) * up, 420 - i * 40, (i - 1.5) * 0.1, cl(u * 8));
                }
              });
              chips_(v.x, F0 + v.y, 12, 1500);
              SND.ice(1);
              shk = Math.max(shk, 10);
            }
          ]),
          [
            62,
            (p, v) => {
              act(p, "H", 4);
              p.x = scene_.x - p.f * 700;
              look_("mid", 820, 2100, 10);
              act(v, "held", 3);
            }
          ],
          [70, p => jumpTo(p, Math.max(0, m_(p, "H").st - 14))],
          [
            84,
            (p, v, k) => {
              k(56);
              crash_(p, v.x, F0 - 700, 1, { n: 7 });
              for (let i = 0; i < 5; i++) chips_(scene_.x + (i - 2) * 120, F0 - 300 - i * 260, 26, 3000, { up: 900 });
              STAND = STAND.filter(q => q.own); // his ice: the other one's stones stay
              SND.ice(2);
              act(v, "fly", 1);
              v.y = Math.min(v.y, -300);
              v.vy = -900;
              v.vx = p.f * 1100;
              look_("mid", 900, 2400, 12);
            }
          ],
          [112, () => stage_("ice", "", 0)]
        ),
      each: (p, v, t, f) => {
        if (t < 84) {
          v.y = t < 44 ? -60 - 900 * sm01(0, 44, t) : t < 62 ? -960 : -960 + 420 * sm01(62, 82, t);
          v.x = glide_(v.x, scene_.x, 0.2, f);
        }
      }
    },
    // the blow stopped by his coat of ice: it bursts, and the other one is white with frost
    coat: {
      len: 74,
      steps: () =>
        steps_(
          [
            0,
            (p, v) => {
              stage_("speed", ICE_);
              v.f = -p.f;
              act(v, "recoil", 2);
              act(p, "beat1", 2);
              look_("mid", 800, 1500, 12, 0.04 * p.f);
              slow_(0.3, 0.3);
              SND.ice(1.4);
            }
          ],
          [
            20,
            (p, v, k) => {
              k(scene_.o.dmg);
              burst_((p.x + v.x) / 2, 5, 1.1);
              crash_(p, (p.x + v.x) / 2, F0 - 600, 0.6);
              v.frost = 2;
              v.frostT = 5;
              act(v, "fly", 1);
              v.y = -4;
              v.vy = -1500;
              v.vx = p.f * 900;
              look_("mid", 900, 2200, 12);
            }
          ],
          [44, () => stage_("speed", ICE_, 0)]
        )
    },
    // Sanzu no Watashi: the river of the dead freezes. He takes the other one across, in ice, and the pole breaks it
    super: {
      len: 330,
      beats: [250],
      k: 3,
      steps: () =>
        steps_(
          [
            0,
            (p, v) => {
              stage_("void");
              v.f = -p.f;
              act(v, "hitH", 2);
              v.ts = 9;
              v.tk = 0.3;
              look_("mid", 780, 1900, 12);
              SND.wind();
              p.gT = 0.6;
            }
          ],
          // the pole comes down: the cold runs along the ground to him, bush after bush
          [14, p => (act(p, "sp11", 3), look_(p, 640, 1450, 9, 0.03 * p.f))],
          [
            34,
            (p, v) => {
              quake(p, 420, 24);
              kanji("凍", "#d9f2ff", 700);
              scene_.x = v.x;
              look_("mid", 760, 2100, 7);
            }
          ],
          ...[38, 43, 48, 53, 58, 63].map((t, i) => [
            t,
            (p, v) => {
              spikes_(lerp(p.x + p.f * 420, v.x, (i + 1) / 6), 0.7 + i * 0.1, 1.2);
              shk = Math.max(shk, 8 + i);
            }
          ]),
          // the ice takes him, layer after layer
          ...[66, 76, 86, 96, 106].map((t, i) => [
            t,
            (p, v, k) => {
              k(14);
              v.tk = i > 1 ? 0 : 0.1;
              if (!i) act(v, "hitH", 2);
              const a = [-0.16, 0.18, -0.05, 0.08, 0][i],
                h = [900, 980, 1500, 1360, 1820][i],
                w = [420, 440, 560, 540, 760][i],
                dx = [-250, 260, -110, 130, 0][i];
              stand_({
                x: v.x + dx,
                // the first ones melt into the great one: he is seen in it, stopped in his gesture
                life: ((i < 4 ? 112 + i * 3 : 250) - t) / 60,
                draw(g, q, u) {
                  const up = 1 - Math.pow(1 - cl(q.t / 0.12), 3);
                  shard_(
                    g,
                    q.x + (q.t * 60 > 249 - t - 26 ? rnd(-5, 5) : 0),
                    F0 + 40,
                    h * up,
                    w,
                    a,
                    i < 4 ? cl(u * 4) : 1,
                    i < 4 ? 0.5 : 0.3
                  );
                }
              });
              chips_(v.x, F0 - 300 - i * 200, 16, 1700);
              SND.ice(1 + i * 0.2);
              hs = 3;
              shk = Math.max(shk, 12);
              look_(v, 760, 1700 - i * 60, 12, (i % 2 ? 1 : -1) * 0.03);
            }
          ]),
          // silence; he turns his back, walks away in the snow
          [
            126,
            p => {
              SND.wind();
              SND.bell();
              stage_("ice");
              act(p, "stand", 10);
              look_("mid", 820, 2500, 2.2);
            }
          ],
          [
            186,
            (p, v) => {
              p.f = scene_.f0;
              p.x = v.x - p.f * 760;
              act(p, "H", 12);
              look_(p, 860, 1500, 5, -0.04 * p.f);
              SND.drum(0.6);
            }
          ],
          [200, p => jumpTo(p, Math.max(0, m_(p, "H").st - 12))],
          [214, (p, v) => (slow_(0.5, 0.25), look_("mid", 800, 1700, 9))],
          [
            250,
            (p, v, k) => {
              v.ts = 0;
              v.tk = 1;
              STAND = STAND.filter(q => q.own); // his ice: the other one's stones stay
              k(118);
              kanji("渡", "#bfe8ff", 900);
              stage_("burst", ICE_);
              crash_(p, v.x, F0 - 780, 1.5, { n: 10, hs: 24 });
              for (let i = 0; i < 9; i++) chips_(v.x + rnd(-260, 260), F0 - i * 210, 30, 4200, { up: 1100 });
              burst_(v.x, 7, 1.3);
              SND.ice(2.4);
              SND.gong();
              SND.boom(1);
              act(v, "fly", 1);
              v.y = -4;
              v.vy = -2100;
              v.vx = p.f * 700;
              look_("mid", 1050, 2900, 14);
            }
          ],
          [290, () => stage_("ice", "", 0)]
        ),
      each(p, v, t) {
        // held in the ice, not a hair moves; the strike waits at the top of its swing
        if (t > 90 && t < 250) v.s = Math.min(v.s, 5);
        if (t > 200 && t < 238 && p.shown) p.s = Math.min(p.s, m_(p, "H").st - 8);
        if (t > 238 && t < 250 && p.s < m_(p, "H").st - 7) jumpTo(p, m_(p, "H").st - 7);
        // snow
        if (t > 40 && t < 300)
          for (let i = 0; i < 2; i++)
            P_("dot", (p.x + v.x) / 2 + rnd(-2200, 2200), F0 - rnd(600, 2300), 1.6, rnd(8, 22), 6, {
              vx: -260,
              vy: rnd(240, 520),
              add: 0,
              fade: 4,
              rgb: "236,248,255",
              back: i
            });
      }
    }
  },
  blows(S, C) {
    const F = this,
      B = o => blow(F, o),
      D = o => blow(F, o, C),
      J = o => blow(F, { air: 1, ...o });
    return {
      // the pole pushed out, short: get away from my boat
      L: B({
        hi: 1,
        st: 6,
        ac: 3,
        rc: 11,
        dmg: 34,
        hs: 15,
        bs: 11,
        keys: [
          [3, { l: -4, tw: -0.3, Su: -110, Sf: 88, w: 14, x: -6 }],
          [6.6, { x: 60, l: 14, p: 6, tw: 0.4, Su: -22, Sf: 16, w: 2, Lx: S.Lx + 56 }, "x"],
          [10, { w: -2 }]
        ]
      }),
      // the whole length of it, both feet behind
      M: B({
        st: 10,
        ac: 4,
        rc: 18,
        dmg: 64,
        hs: 20,
        bs: 14,
        push: 760,
        keys: [
          [6, { x: -40, l: -10, p: -4, tw: -0.6, Su: -140, Sf: 80, w: 10, Nu: -60, Nf: 40, Lx: S.Lx + 10 }],
          [8.4, { x: -48 }],
          [11, { x: 170, Lx: S.Lx + 190, l: 24, p: 10, tw: 0.7, Su: -8, Sf: 4, w: -2, Nu: -170, Nf: 10, y: -80, Rr: -36, f: "shout" }, "x"],
          [15, { x: 180, w: -6 }]
        ]
      }),
      // the hook, all the way round over his head, down through the ice
      H: B({
        frost: 1,
        st: 18,
        ac: 4,
        rc: 26,
        dmg: 112,
        hs: 27,
        bs: 18,
        push: 900,
        big: 1,
        keys: [
          [9, { x: -30, y: -30, l: -16, p: -8, tw: -0.7, Su: 100, Sf: 50, w: 168, Nu: -60, Nf: 60 }],
          [15.4, { l: -20, w: 178, x: -10, Lx: S.Lx + 60, Ly: 40 }],
          [19.4, { x: 170, Lx: S.Lx + 220, Ly: 0, y: -100, l: 28, p: 14, tw: 0.7, Su: -4, Sf: 6, w: -8, Rr: -44, f: "shout" }],
          [22, { x: 184, l: 42, Su: -46, w: -48, y: -130 }],
          [30, { w: -52 }]
        ],
        ev: [[22, p => chips_(p.x + p.f * 760, F0 - 60, 12, 1500, { up: 900 })]]
      }),
      // a flipper is a bone sheathed in muscle: the back of it, across the face
      K: B({
        hit: "N",
        st: 8,
        ac: 4,
        rc: 14,
        dmg: 54,
        hs: 19,
        bs: 13,
        push: 760,
        keys: [
          [5, { x: 10, l: -6, tw: -0.8, Nu: -160, Nf: 30, Su: -80, w: 60 }],
          [9, { x: 110, Lx: S.Lx + 120, l: 20, p: 10, tw: 1, Nu: 8, Nf: 4, Su: -110, w: 80, y: -70, Rr: -30, f: "shout" }],
          [12, { Nu: 40, tw: 1.15 }],
          [16, { Nu: 46 }]
        ]
      }),
      cL: D({
        low: 1,
        hit: "N",
        st: 6,
        ac: 3,
        rc: 11,
        dmg: 30,
        hs: 14,
        bs: 10,
        keys: [
          [3, { tw: -0.4, Nu: -130, Nf: 40 }],
          [6.6, { x: 50, l: 34, tw: 0.8, Nu: -40, Nf: 4, Lx: C.Lx + 40 }, "x"],
          [10, { l: 32 }]
        ]
      }),
      // the pole along the ground
      cM: D({
        low: 1,
        st: 10,
        ac: 4,
        rc: 17,
        dmg: 58,
        hs: 20,
        bs: 13,
        frost: 1,
        keys: [
          [6, { l: 2, tw: -0.8, Su: -150, Sf: 40, w: 196, Nu: -60, Nf: 50 }],
          [11, { x: 90, l: 34, tw: 0.7, Su: -40, Sf: 4, w: -24, Lx: C.Lx + 90, Nu: -150, f: "shout" }],
          [14, { l: 38, tw: 0.9, Su: -54, w: -34 }],
          [18, { w: -38 }]
        ]
      }),
      // hooked from under, thrown up
      cH: D({
        up: 1,
        st: 11,
        ac: 5,
        rc: 27,
        dmg: 92,
        hs: 26,
        bs: 16,
        launch: -2100,
        big: 1,
        keys: [
          [7, { y: -190, l: 34, tw: -0.5, Su: -110, Sf: 30, w: -150, Lx: C.Lx + 20 }],
          [9.4, { w: -156 }],
          [13, { x: 80, y: -50, l: 0, p: -4, tw: 0.4, Su: 20, Sf: 10, w: 28, Lx: C.Lx + 50, Rr: -40, f: "shout" }],
          [16.5, { x: 90, y: -16, l: -18, p: -10, n: -14, Su: 78, Sf: 10, w: 100, Rr: -44 }],
          [23, { w: 110 }]
        ]
      }),
      // both feet, a short slide
      cK: D({
        kick: 1,
        hit: "R",
        low: 1,
        kd: 1,
        st: 9,
        ac: 5,
        rc: 22,
        dmg: 54,
        hs: 20,
        bs: 12,
        keys: [
          [5, { y: -170, l: 10, Rk: 1, Rh: 0, Rn: 100, Rr: -10 }],
          [10, { x: 190, Lx: C.Lx + 150, y: -180, l: -26, p: -16, tw: 0.3, Rh: -16, Rn: 2, Rr: 60, f: "shout" }, "x"],
          [15, { x: 220, Lx: C.Lx + 180 }],
          [20, { y: -170, Rh: 0, Rn: 100, Rr: 0 }]
        ]
      }),
      // he falls forward with all his weight behind the pole
      fH: B({
        over: 1,
        st: 23,
        ac: 4,
        rc: 23,
        dmg: 96,
        hs: 25,
        bs: 16,
        big: 1,
        frost: 1,
        keys: [
          [12, { y: 10, l: -22, p: -10, n: -10, tw: -0.4, Su: 104, Sf: 40, w: 150, x: 20, Rr: -30 }],
          [19, { y: 14, l: -26, w: 158, x: 40 }],
          [21.6, { Lx: S.Lx + 160, Ly: 60, x: 100 }],
          [24, { x: 200, Lx: S.Lx + 240, Ly: 0, y: -110, l: 34, p: 16, tw: 0.5, Su: -6, Sf: 6, w: -14, Rr: -46, f: "shout" }],
          [26.5, { x: 214, y: -160, l: 52, Su: -56, w: -60 }],
          [35, { w: -64 }]
        ],
        ev: [[26, p => (quake(p, 620, 12), spikes_(p.x + p.f * 760, 0.7, 0.5))]]
      }),
      jL: J({
        hit: "N",
        st: 5,
        ac: 7,
        rc: 9,
        dmg: 32,
        hs: 17,
        bs: 11,
        keys: [
          [3, { Nu: -170, Nf: 30, tw: -0.4 }],
          [6, { Nu: -30, Nf: 4, l: 22, tw: 0.8 }, "x"],
          [13, { Nu: -40 }]
        ]
      }),
      jM: J({
        st: 8,
        ac: 6,
        rc: 13,
        dmg: 58,
        hs: 20,
        bs: 13,
        keys: [
          [5, { Su: -150, Sf: 80, w: -16, l: -6, tw: -0.5 }],
          [9, { Su: -34, Sf: 6, w: -34, l: 24, tw: 0.6, f: "shout" }, "x"],
          [16, { w: -38 }]
        ]
      }),
      jH: J({
        st: 11,
        ac: 7,
        rc: 16,
        dmg: 88,
        hs: 24,
        bs: 16,
        spike: 1,
        big: 1,
        frost: 1,
        keys: [
          [7, { Su: 104, Sf: 40, w: 172, l: -22, p: -8 }],
          [9.4, { w: 180, l: -25 }],
          [13, { Su: -8, Sf: 6, w: -14, l: 34, p: 12, tw: 0.5, f: "shout" }],
          [17, { Su: -62, w: -80, l: 46 }],
          [25, { w: -86 }]
        ]
      }),
      // both feet first, all his weight
      jK: J({
        kick: 1,
        hit: "L",
        st: 6,
        ac: 11,
        rc: 9,
        dmg: 54,
        hs: 19,
        bs: 12,
        keys: [
          [3, { Lh: -40, Ln: 70, Rh: -50, Rn: 70, l: 10 }],
          [7, { Lh: -44, Ln: 2, Lr: 30, Rh: -56, Rn: 4, Rr: 30, l: -18, p: -10, Nu: 160, Nf: 10, f: "shout" }, "x"],
          [17, {}]
        ]
      }),
      // Tsurara: the pole struck into the ground, and a row of ice runs under the other one's feet
      ...three("sp1", s =>
        B({
          name: "Tsurara",
          st: 16 - s,
          ac: 3,
          rc: 27,
          dmg: 0,
          noHit: 1,
          keys: [
            [9, { y: 0, l: -12, p: -6, tw: -0.2, Su: 96, Sf: 30, w: 100, Nu: 120, Nf: 30, x: 10 }],
            [13.4 - s, { y: 8, Su: 100 }],
            [
              17 - s,
              { x: 60, Lx: S.Lx + 70, y: -120, l: 34, p: 16, n: 10, tw: 0.3, Su: -30, Sf: 20, w: -78, Nu: -60, Nf: 20, f: "shout" },
              "x"
            ],
            [30, { y: -124 }]
          ],
          ev: [
            [
              17 - s,
              p => {
                quake(p, 380, 12);
                shoot(p, {
                  kind: "quake",
                  x: p.x + p.f * 520,
                  v: 1350 + 420 * s,
                  dmg: 58 + 8 * s,
                  hs: 22,
                  bs: 15,
                  low: s === 2 ? 1 : 0,
                  frost: 1,
                  k: 0.75 + 0.14 * s,
                  life: 1.1 + 0.25 * s
                });
              }
            ]
          ]
        })
      ),
      // Hyōzan: a mountain of ice right in front of him
      ...three("sp2", s =>
        B({
          name: "Hyōzan",
          up: 1,
          st: 8,
          ac: 9,
          rc: 34 + 3 * s,
          dmg: 100 + 14 * s,
          hs: 30,
          bs: 18,
          reach: 640,
          launch: -2250,
          big: 1,
          frost: 1,
          inv: [0, 9 + 2 * s],
          cine: s === 2 ? "berg" : 0,
          keys: [
            [4.6, { y: -130, l: 30, p: 12, Su: -90, Sf: 70, w: 60, Nu: -90, Nf: 70, f: "closed" }],
            [9, { x: 40, y: 10, l: -20, p: -10, n: -24, tw: 0.2, Su: 60, Sf: 20, w: 96, Nu: 84, Nf: 10, f: "shout" }, "x"],
            [20, { y: 0 }]
          ],
          ev: [[8, p => (burst_(p.x + p.f * 330, 3, 1.3 + 0.2 * s), quake(p, 330, 16))]]
        })
      ),
      // Suberi: on his belly, under everything that is high
      ...three("sp3", s =>
        B({
          name: "Suberi",
          low: 1,
          hit: "N",
          st: 14 - s,
          ac: 13,
          rc: 22,
          dmg: 84 + 12 * s,
          hs: 26,
          bs: 15,
          kd: 1,
          big: 1,
          reach: 560,
          slide: 1,
          keys: [
            [7, { y: 20, l: 20, p: 10, Nu: 150, Nf: 10, Su: 120, Sf: 10, w: 170 }],
            [13 - s, { ...F.RUN, x: 180 }],
            [27 - s, { ...F.RUN, x: 1150 + 220 * s }, "l"],
            [36, { ...F.RUN, rot: 40, y: -130, x: 1260 + 220 * s }],
            [41, { ...C, rot: 0, x: 1290 + 220 * s, Lk: 0, Rk: 0, Lx: C.Lx + 1290 + 220 * s, Rx: C.Rx + 1290 + 220 * s }]
          ],
          ev: Array.from({ length: 7 }, (_, i) => [
            13 - s + i * 2,
            p => {
              chips_(p.x + p.f * 260, F0 - 30, 5, 900, { up: 700 });
              smoke_(p.x, F0 - 20, 2, 500, { flat: 1, rgb: [0.8, 0.92, 1], s: 90 });
            }
          ])
        })
      ),
      // Kōri: he waits in a coat of ice; whoever strikes it is covered with frost
      ...three("sp4", s =>
        waits(
          F,
          "Kōri",
          { y: -60, l: 6, p: 4, n: 16, tw: 0.3, Su: -30, Sf: 90, w: 90, Nu: -20, Nf: 70, f: "closed" },
          { cdmg: 96 + 18 * s, staged: "coat", ev: [[2, p => (chips_(p.x + p.f * 200, F0 - 760, 10, 900), SND.ice(0.8))]] }
        )
      ),
      super: B({
        name: "",
        rank: 5,
        super: 1,
        st: 9,
        ac: 8,
        rc: 40,
        dmg: 50,
        hs: 40,
        bs: 24,
        big: 1,
        reach: 1150,
        inv: [0, 14],
        keys: [
          [5, { x: -30, l: -12, tw: -0.7, Su: -150, Sf: 70, w: 6, y: -60 }],
          [9.6, { x: 340, Lx: S.Lx + 360, Rx: S.Rx + 260, l: 28, p: 12, tw: 0.8, Su: -6, Sf: 2, w: 0, Nu: -170, y: -90, f: "shout" }, "x"],
          [18, { x: 360 }]
        ]
      }),
      // Hirafumi: flat on the ice, from the sky
      jS: J({
        name: "Hirafumi",
        rank: 4,
        dive: 1,
        hit: "N",
        st: 10,
        ac: 34,
        rc: 10,
        dmg: 84,
        hs: 27,
        bs: 16,
        big: 1,
        kd: 1,
        frost: 1,
        ev: DIVE,
        keys: [
          [7, { ...F.BALL, Nu: 150, Su: 140, w: 150, l: -10 }],
          [11, { rot: 58, l: 10, p: 6, n: -40, Nu: 170, Nf: 4, Su: 160, Sf: 6, w: 170, Lh: -90, Ln: 20, Rh: -96, Rn: 24, f: "shout" }, "x"],
          [44, {}]
        ]
      })
    };
  }
};
