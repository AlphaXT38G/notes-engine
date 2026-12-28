// ── 時 Tick: the dandy of a liquid crystal screen. One flat ink, a step every few images, everything he needs out of nowhere ──
// He is drawn in a style of his own (anime/tick-*.js) and he moves in it: his poses jump from one to the next (`step`), the one before
// stays on the glass a moment. His weapon is what he holds: `prop` in a pose.
const PALE_ = "220,233,190",
  INK_ = "#171a1f";
// a small picture of his sheet (an egg, a digit, his hammer...), centred on x, y
const lcdPic = (g, n, x, y, z = 1, ro = 0, al = 1, f = 1) => {
  const S = SHEETS.tick && SHEETS.tick.front34,
    b = S && (S.places["x_" + n] || S.places[n]);
  if (!b || !IMGS.tick) return;
  const k = IMGS.tick.width / S.size[0];
  g.save();
  if (CH.tick.px) {
    g.imageSmoothingEnabled = false;
    ro = (Math.round((ro / TAU) * 16) * TAU) / 16;
  }
  g.translate(x, y);
  if (ro) g.rotate(ro);
  if (f < 0) g.scale(-1, 1);
  g.globalAlpha = al;
  g.drawImage(IMGS.tick, b[0] * k, b[1] * k, b[2] * k, b[3] * k, (-b[6] * z) / 2, (-b[7] * z) / 2, b[6] * z, b[7] * z);
  g.restore();
};
const lcdNum = (g, s, x, y, z, al = 1) => {
  s = String(s);
  for (let i = 0; i < s.length; i++) lcdPic(g, "digit" + s[i], x + (i - (s.length - 1) / 2) * 150 * z, y, z, 0, al);
};
const popLcd = (sp, x, y, z = 1, l = 0.22, ro = 0) => fx.push({ c: "lcd", sp, x, y, z, ro, a: 0, l });
// ── He stops his own image ──
// M or H kept down: the image stops two steps before the blow, up to 42 images. Let go, it strikes; the longer it was
// stopped the harder (up to x1.4, and from 24 images on it bites into the guard). P while stopped: the blow never comes.
// Meanwhile he is a target: any blow that touches him counts as a counter.
const STILL_MAX = 42,
  STILL_KEY = { M: "M", cM: "M", H: "H", cH: "H", fH: "H" };
const tickKit = {
  ask(p, o, c) {
    if (!p.still || c.id !== "parry") return false;
    tickKit.go(p);
    setSt(p, "idle", "stand", 1);
    SND.swish(0.4);
    did(p, "feint");
    return true;
  },
  go(p) {
    p.still = false;
    p.k.n = 0;
  },
  step(p, o, d, r) {
    const k = p.k,
      m = p.mv,
      b = p.st === "move" && m && STILL_KEY[m.key],
      down = b && p.c0 && p.c0.hold && p.c0.hold[b];
    if (p.still) {
      const was = k.n;
      k.n += r * 60;
      if (Math.floor(was / 6) !== Math.floor(k.n / 6)) SND.step();
      if (was < 24 && k.n >= 24) {
        SND.bell();
        p.flash = 1;
      }
      if (p.st !== "move") tickKit.go(p);
      else if (!down || k.n >= STILL_MAX) {
        // what the wait was worth, on a copy: the blow itself does not change
        const u = Math.min(1, k.n / 30);
        p.mv = { ...m, dmg: Math.round(m.dmg * (1 + 0.4 * u)), bs: (m.bs || 13) + Math.round(6 * u), held_: k.n };
        p.still = false;
        k.done = 1;
        SND.swish(1);
        did(p, k.n >= 24 ? "still-long" : "still");
      }
      return;
    }
    if (!b) k.done = 0;
    // (never in the middle of a string: only the first blow can be held)
    if (b && !k.done && !p.touched && p.chain <= 1 && p.y === 0 && p.s >= m.st - 3 && p.s < m.st) {
      if (down) {
        p.still = true;
        k.n = 0;
      } else k.done = 1;
    }
  },
  touch(p, o, m, guarded) {
    if (m.held_ >= 24 && guarded) {
      o.gd -= 26;
      say4(p, "Late!", "good");
    }
  },
  hurt(p) {
    if (p.still) tickKit.go(p);
  },
  // a dial on the ground, round his feet: its marks go dark one by one; from 24 images on they are red and blink
  draw(p, o, g, t) {
    if (!p.still) return;
    const n = p.k.n,
      hot = n >= 24,
      N = 12;
    g.save();
    g.translate(p.x, F0 + 4);
    g.scale(1, 0.2);
    g.fillStyle = `rgba(${PALE_},.5)`;
    g.beginPath();
    g.arc(0, 0, 470, 0, TAU);
    g.arc(0, 0, 300, 0, TAU, true);
    g.fill();
    for (let i = 0; i < N; i++) {
      const on = i / N < n / STILL_MAX,
        big = hot && on && Math.floor(t * 12) & 1;
      g.save();
      g.rotate(-Math.PI / 2 + (i * TAU) / N);
      g.fillStyle = on ? (hot ? "#e5302f" : INK_) : "rgba(23,26,31,.25)";
      g.fillRect(big ? 300 : 322, big ? -52 : -40, big ? 170 : 126, big ? 104 : 80);
      g.restore();
    }
    g.restore();
  },
  play(p, o, a, c, d) {
    const m = p.mv;
    if (p.st !== "move" || !m || !STILL_KEY[m.key]) {
      a.wait = 0;
      return;
    }
    // against a guard or a parry he waits longer, against anything else he does not wait
    if (!a.wait) a.wait = Math.random() < [0.1, 0.3, 0.45][level] ? rnd(8, o.st === "guard" || o.st === "crouch" ? 34 : 20) : -1;
    if (a.wait > 0 && (p.k.n || 0) < a.wait) c.hold = { M: true, H: true };
  },
  against(p, o, a, c) {
    if (!p.still || !free(o) || p.k.n < 14 - level * 4) return;
    if (Math.random() > 0.03 + level * 0.05) return;
    const D = Math.abs(o.x - p.x);
    c.cmd =
      D < 700 && Math.random() < 0.4
        ? { id: "throw" }
        : D < o.c.mv.L.reach
          ? { id: "L", s: 0 }
          : D < o.c.mv.M.reach
            ? { id: "M", s: 0 }
            : { id: "bdash" };
  }
};
CH.tick = {
  name: "TICK",
  kanji: "時",
  style: "Tricks and time",
  line: "A dandy off an old pocket game: an umbrella, a hammer, a frying pan, and one second he can always take back.",
  superName: "Time up",
  // what only he can do, as the menu says it (L M H K S...: his keys; ~: a word between two)
  own: {
    name: "The stopped image",
    keys: ["~hold", "H"],
    text: "Medium or heavy kept down: he stops before the blow, and it grows. Parry calls it off."
  },
  size: 1.05,
  hp: 1110,
  power: 1.1,
  walk: 760,
  back: 700,
  jump: 2440,
  w: 470,
  tall: 1330,
  glow: PALE_,
  core: "244,250,226",
  stars: [2, 3, 5],
  blunt: 1,
  breath: 0,
  step: 3,
  past: 1,
  kit: tickKit,
  lieW: -150,
  weapon: { tip: [600, 0], near: [260, 0], tips: (RIGS.tick && RIGS.tick.front34.tips) || {} },
  pop: (p, x, y, k) => popLcd("impact", x + rnd(-60, 60), y - 60, 0.7 + 0.55 * k, 0.2, rnd(-0.4, 0.4)),
  S: { y: -46, l: 8, p: 4, n: 2, Lx: 130, Rx: -110, Su: -52, Sf: 78, prop: "cane", w: 62, Nu: -128, Nf: -62, Nh: -20, N: "fist" },
  C: {
    y: -300,
    l: 22,
    p: 8,
    n: -8,
    Lx: 120,
    Rx: -90,
    Rr: -30,
    Su: -30,
    Sf: 60,
    prop: "umbrella",
    w: 28,
    Nu: -120,
    Nf: 70,
    Nh: 0,
    N: "open"
  },
  // in the air his umbrella holds him
  AIR: {
    l: 6,
    Lh: -34,
    Ln: 70,
    Rh: -92,
    Rn: 52,
    Lr: -20,
    Rr: -50,
    prop: "",
    S: "open",
    N: "open",
    Su: 20,
    Sf: 40,
    Nu: 150,
    Nf: 30,
    o: "front"
  },
  TUCK: { Lh: 6, Ln: 120, Rh: -20, Rn: 120, l: 30, Su: -50, Sf: 90, Nu: -60, Nf: 90 },
  BALL: { Lh: 20, Ln: 134, Rh: 6, Rn: 136, l: 58, n: 34, Su: -60, Sf: 116, Nu: -60, Nf: 110, prop: "" },
  DROP: { Lh: -64, Ln: 30, Rh: -96, Rn: 40, Lr: -30, Rr: -40, l: 4 },
  GUARD: { y: -120, l: 6, p: 2, n: 4, Lx: 140, Rx: -140, Rr: -20, Su: 2, Sf: 34, prop: "open", w: 14, Nu: -110, Nf: 60, N: "open" },
  CGUARD: { y: -310, l: 16, p: 8, Su: 4, Sf: 30, prop: "open", w: 16, Nu: -110, Nf: 60, N: "open" },
  JOLT: { Su: -4, Sf: 56, w: 30 },
  PARRY: { y: -60, l: -6, tw: -0.2, Su: -20, Sf: 100, prop: "fan", w: 86, Nu: -128, Nf: -62, N: "fist", f: "calm" },
  BEAT: [
    [{ w: 90 }, { y: -120, l: 18, tw: -0.3, Su: 4, Sf: 20, w: 16, x: 40 }, { w: 0 }],
    [{ w: 70 }, { y: -30, l: -4, Su: 60, Sf: 20, w: 96, x: 26, o: "up" }, { w: 110 }],
    [{ w: 110 }, { y: -200, l: 30, Su: -44, Sf: 20, w: -30, x: 30 }, { w: -46 }]
  ],
  G: { s: 130, up: 60, run: 250, runUp: 150 },
  gait: { bob: 14, a: { Nu: -118 }, b: { Nu: -134 } },
  RUN: { y: -40, l: 34, p: 14, n: -18, prop: "", S: "open", N: "open" },
  stride: { bob: 30, a: { Su: -150, Sf: 84, Nu: -12, Nf: 84 }, b: { Su: -10, Sf: 84, Nu: -150, Nf: 84 } },
  last: { move: "H", from: 1090, line: -1.2, quake: 860 },
  ai: { far: ["sp1", "sp1", "sp4", "sp3"] },
  rush: { keys: ["L", "M", "K", "cL", "M", "H"], gap: 17, end: "cH" },
  po(S, C, c, back) {
    return {
      // he looks at his watch, twirls his cane
      stand: cycle(
        S,
        [
          [0, { y: S.y, w: S.w, l: S.l }],
          [0.25, { y: S.y - 10, w: S.w + 10 }],
          [0.5, { y: S.y, w: S.w, n: S.n + 4 }],
          [0.75, { y: S.y - 10, w: S.w - 10, n: S.n }]
        ],
        96
      ),
      up: c(
        [
          [0, { ...this.AIR, Lh: -84, Ln: 10, Rh: -100, Rn: 10, Lr: -50, Rr: -60, y: 30 }],
          [8, { ...this.AIR, Lh: -10, Ln: 100 }],
          [26, { ...this.AIR, prop: "open", S: "grip", Su: 62, Sf: 26, w: 96, o: "up", Nu: -100, Nf: 40, Lh: -50, Ln: 50, Rh: -90, Rn: 40 }]
        ],
        60,
        { ...S, y: 0 }
      ),
      // out of a box of light, one segment after the other; he takes off his hat
      intro: c(
        [
          [10, { y: -300, l: 30 }],
          [16, { y: -10, l: 0, Su: 30, Sf: 110, prop: "", S: "open", o: "front" }],
          [30, { Su: 60, Sf: 120, l: 26, n: 20, ht: 34, f: "closed" }],
          [48, { ht: 0, Su: 20, Sf: 90, l: 4, n: 0, f: "calm" }],
          [56, { prop: "cane", S: "", w: 150, Su: -20 }],
          [62, { w: -60 }],
          [70, { w: -210 }],
          [78, { ...S, w: -298 }, "s"]
        ],
        80,
        { ...S, y: -560, l: 60, n: 30, Lk: 0 }
      ),
      // he winds himself up, laughs, bows
      win: c(
        [
          [10, { prop: "", S: "open", N: "open", Su: 60, Nu: 110, Sf: 20, Nf: 20, y: 40, l: -6, f: "shout", o: "up" }],
          [22, { y: -60 }],
          [32, { y: 40 }],
          [44, { y: -60 }],
          [56, { ...S, y: -40, l: 44, n: 26, Nu: -170, Nf: 20, N: "open", prop: "", S: "open", Su: -60, Sf: 90, f: "closed" }],
          [96, {}],
          [106, { ...S, f: "calm" }]
        ],
        1e6
      ),
      held: c(
        [
          [
            3,
            { f: "hurt", l: -10, n: -26, Su: 40, Sf: 40, Nu: 140, Nf: 40, prop: "", S: "open", N: "open", Lr: -30, Rr: -40, y: S.y + 10 },
            "x"
          ]
        ],
        1
      ),
      hitH: c(
        [
          [
            2.4,
            {
              f: "hurt",
              y: S.y - 20,
              l: -26,
              p: -10,
              n: -40,
              ht: -24,
              Su: 10,
              Sf: 36,
              prop: "",
              S: "open",
              Nu: -40,
              Nf: 46,
              N: "open",
              Rx: S.Rx - 80,
              Lr: 10
            },
            "x"
          ],
          [11, { l: -16, n: -22 }],
          [18, { Rx: S.Rx - 80, Lr: 0, ht: 0 }],
          [22, { Ry: 20, f: "calm" }],
          [27, back, "s"]
        ],
        27
      ),
      fly: c(
        [
          [0, { y: 0 }],
          [
            4,
            {
              f: "hurt",
              rot: -34,
              l: -20,
              n: -40,
              ht: -40,
              Lk: 1,
              Rk: 1,
              Lh: -24,
              Ln: 28,
              Rh: -62,
              Rn: 44,
              Su: 18,
              Sf: 22,
              Nu: 60,
              Nf: 24,
              prop: "",
              S: "open",
              N: "open"
            },
            "x"
          ],
          [18, { rot: -62, Lh: -14, Rh: -48, Su: 44, Nu: 88 }],
          [40, { rot: -96, l: -6, n: -14, Lh: -50, Ln: 34, Rh: -84, Rn: 24, Su: 70, Nu: 104 }]
        ],
        60,
        { ...S, y: 0, Lk: 1, Rk: 1 }
      ),
      lie: cycle(
        {
          ...S,
          rot: -88,
          y: -560,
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
          prop: "",
          S: "open",
          N: "open",
          f: "closed",
          wind: "off"
        },
        [
          [0, { l: -3 }],
          [0.5, { l: -1 }]
        ],
        110
      )
    };
  },
  blows(S, C) {
    const F = this,
      B = o => blow(F, { ov: 0, ...o }),
      D = o => blow(F, { ov: 0, ...o }, C),
      J = o => blow(F, { air: 1, ov: 0, ...o });
    const food = ["egg", "fish", "bacon"],
      // what each plate takes of a guard: one, two, or three and the pan
      PLATE = [24, 18, 9],
      toss = (p, i, v, vh, gd) => {
        shots.push({
          own: p,
          x: p.x + p.f * 420,
          f: p.f,
          t: 0,
          life: 2.4,
          kind: "food",
          sp: food[i % 3],
          v,
          h: 900,
          vh,
          g: 5200,
          dmg: 34,
          gd,
          hs: 22,
          bs: 13,
          bounce: 1,
          ph: i,
          end: q => popLcd("star", q.x, F0 - 60, 0.7)
        });
        SND.beep(620 + i * 150, 0.06, 1.2);
      };
    return {
      L: B({
        hi: 1,
        st: 5,
        ac: 3,
        rc: 9,
        dmg: 32,
        hs: 15,
        bs: 11,
        keys: [
          [3, { prop: "bell", Su: 20, Sf: 110, w: 110, l: 0 }],
          [6, { x: 60, l: 18, p: 6, Lx: S.Lx + 60, Su: 6, Sf: 12, w: 8, y: -80, Nu: -160, Nf: 20, N: "open", f: "shout" }, "x"],
          [12, { Su: -8, w: -12 }]
        ],
        ev: [
          [
            6,
            () => {
              tone(1318, 0.5, 0.2);
              tone(2637, 0.35, 0.1);
            }
          ]
        ]
      }),
      M: B({
        st: 8,
        ac: 4,
        rc: 14,
        dmg: 62,
        hs: 20,
        bs: 14,
        keys: [
          [4, { x: -10, prop: "umbrella", Su: -150, Sf: 80, w: 4, l: -2, y: -120 }],
          [
            9,
            {
              x: 130,
              y: -215,
              l: 40,
              p: 18,
              n: -26,
              tw: -0.3,
              Lx: S.Lx + 210,
              Rx: S.Rx - 120,
              Rr: -26,
              Su: 4,
              Sf: 2,
              w: 2,
              Nu: -168,
              Nf: 8,
              N: "open",
              f: "shout"
            },
            "x"
          ],
          [17, { l: 38 }]
        ]
      }),
      H: B({
        st: 17,
        ac: 5,
        rc: 22,
        dmg: 106,
        hs: 26,
        bs: 17,
        big: 1,
        push: 1000,
        kd: 1,
        keys: [
          [6, { prop: "hammer", y: 20, l: -14, Su: 80, Sf: 50, w: 130, Nu: 120, Nf: 60, N: "open", f: "shout", o: "up" }],
          [12, { w: 146, l: -18 }],
          [15, { x: 60, Su: 50, Sf: 20, w: 64, Lx: S.Lx + 90 }],
          [
            18,
            {
              x: 130,
              y: -250,
              l: 46,
              p: 16,
              n: -22,
              Lx: S.Lx + 210,
              Rx: S.Rx - 60,
              Rr: -40,
              Su: -14,
              Sf: 14,
              w: -24,
              Nu: 178,
              Nf: 10,
              o: "main"
            },
            "x"
          ],
          [30, { y: -240 }]
        ],
        ev: [
          [
            18,
            p => {
              quake(p, 800, 20);
              popLcd("boom", p.x + p.f * 850, F0 - 170, 1.2, 0.24);
            }
          ]
        ]
      }),
      // the pointed shoe
      K: B({
        kick: 1,
        hit: "L",
        st: 8,
        ac: 4,
        rc: 14,
        dmg: 50,
        hs: 19,
        bs: 13,
        push: 850,
        keys: [
          [4, { x: 20, y: -20, prop: "", S: "open", Lk: 1, Lh: -10, Ln: 100, l: -4, N: "open" }],
          [8, { x: 80, y: 0, l: -24, p: -16, n: 12, Lh: 20, Ln: 0, Lr: 14, Lz: 1.12, Su: -160, Sf: 20, Nu: 178, Nf: 10, f: "shout" }, "x"],
          [15, { Lh: 16 }],
          [19, { Lh: -30, Ln: 80 }]
        ]
      }),
      cL: D({
        low: 1,
        st: 5,
        ac: 3,
        rc: 9,
        dmg: 26,
        hs: 14,
        bs: 10,
        keys: [
          [2, { prop: "cane", w: 40, Su: -60, Sf: 90 }],
          [5, { x: 40, l: 34, Su: -24, Sf: 8, w: -14, Lx: C.Lx + 40 }, "x"],
          [10, { w: -20 }]
        ]
      }),
      cM: D({
        low: 1,
        st: 8,
        ac: 4,
        rc: 14,
        dmg: 54,
        hs: 20,
        bs: 13,
        keys: [
          [4, { prop: "key", Su: -150, Sf: 40, w: 170, l: 8 }],
          [9, { x: 90, l: 44, p: 16, Su: -28, Sf: 6, w: -16, Lx: C.Lx + 110, Rr: -46, f: "shout" }, "x"],
          [16, { w: -24 }]
        ]
      }),
      // the barbell of the strong man, thrown up at arm's length
      cH: D({
        up: 1,
        st: 9,
        ac: 6,
        rc: 24,
        dmg: 88,
        hs: 26,
        bs: 16,
        launch: -2200,
        big: 1,
        keys: [
          [4, { prop: "weight", Su: -10, Sf: 120, w: 4, wg: -60, y: -360, l: 20, N: "fist", Nu: -10, Nf: 110 }],
          [9, { x: 80, y: -20, l: -2, p: 0, Su: 50, Sf: 30, w: 10, wg: 0, Lx: C.Lx + 30, f: "shout", o: "up" }, "x"],
          [12, { y: 40, Su: 84, Sf: 6, w: 6, Nu: 92, Nf: 10 }],
          [22, { y: 20 }]
        ]
      }),
      cK: D({
        kick: 1,
        hit: "L",
        low: 1,
        kd: 1,
        st: 8,
        ac: 4,
        rc: 17,
        dmg: 50,
        hs: 20,
        bs: 12,
        keys: [
          [4, { y: -420, prop: "", S: "open", Lk: 1, Lh: -40, Ln: 90 }],
          [8, { x: 70, y: -450, l: 6, p: -10, Lh: -14, Ln: 0, Lr: 60, Lz: 1.1, Su: 4, Sf: 24, Nu: -150, Nf: 30, f: "shout" }, "x"],
          [16, { Lh: -14 }],
          [20, { Lh: -50, Ln: 80 }]
        ]
      }),
      // over the guard: the pan, from high above
      fH: B({
        over: 1,
        st: 21,
        ac: 4,
        rc: 19,
        dmg: 82,
        hs: 24,
        bs: 15,
        big: 1,
        keys: [
          [6, { prop: "pan", y: 30, l: -10, Su: 84, Sf: 30, w: 110, Nu: 130, Nf: 40, N: "open", o: "up" }],
          [15, { y: 50, w: 128, Su: 92, f: "shout" }],
          [18, { x: 80, Su: 50, w: 50 }],
          [21, { x: 140, y: -190, l: 38, p: 14, Su: -6, Sf: 10, w: -10, Lx: S.Lx + 190, Rr: -44, o: "main" }, "x"],
          [30, { w: -18 }]
        ],
        ev: [
          [
            21,
            () => {
              tone(330, 0.6, 0.4, 0, 300);
              tone(1240, 0.5, 0.12);
            }
          ]
        ]
      }),
      jL: J({
        st: 5,
        ac: 7,
        rc: 8,
        dmg: 28,
        hs: 17,
        bs: 11,
        keys: [
          [2, { prop: "fan", S: "grip", Su: 50, Sf: 90, w: 120 }],
          [5, { Su: -16, Sf: 10, w: -10, l: 20 }, "x"],
          [12, { w: -24 }]
        ]
      }),
      jM: J({
        st: 8,
        ac: 6,
        rc: 12,
        dmg: 52,
        hs: 20,
        bs: 13,
        keys: [
          [4, { prop: "key", S: "grip", Su: 110, Sf: 40, w: 170 }],
          [8, { Su: -12, Sf: 8, w: -14, l: 30, f: "shout" }, "x"],
          [15, { w: -40 }]
        ]
      }),
      jH: J({
        st: 12,
        ac: 6,
        rc: 14,
        dmg: 84,
        hs: 24,
        bs: 16,
        spike: 1,
        big: 1,
        keys: [
          [6, { prop: "hammer", S: "grip", Su: 100, Sf: 40, w: 160, l: -20, f: "shout" }],
          [12, { Su: -20, Sf: 8, w: -30, l: 44, p: 14, Lh: 0, Ln: 100, Rh: -60, Rn: 90 }, "x"],
          [20, { w: -60 }]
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
          [2, { Lh: 10, Ln: 120 }],
          [5, { Lh: -20, Ln: 0, Lr: 20, Lz: 1.1, Rh: -40, Rn: 120, l: -14, p: -12, f: "shout" }, "x"],
          [15, { Lh: -24 }]
        ]
      }),
      // Breakfast: what comes out of the pan, one after the other
      ...three("sp1", s =>
        B({
          name: "Breakfast",
          noHit: s < 2,
          gd: PLATE[s],
          st: 12 - s,
          ac: 3,
          rc: 22 + 3 * s,
          dmg: 40,
          hs: 24,
          bs: 15,
          big: 1,
          cine: s === 2 ? "kitchen" : 0,
          keys: [
            [6, { prop: "pan", Su: -40, Sf: 40, w: -20, y: -140, l: 20 }],
            [12 - s, { Su: 26, Sf: 20, w: 50, y: -10, l: -6, f: "shout", N: "open", Nu: 150, Nf: 20, x: 30 }, "x"],
            [17 - s, { w: 20, Su: 4, y: -60 }],
            [20 - s, { w: 56, Su: 26, y: -10 }],
            [24 - s, { w: 20, Su: 4, y: -60 }],
            [27 - s, { w: 56, Su: 26, y: -10 }]
          ],
          ev: [
            [
              1,
              p => {
                shots = shots.filter(q => q.own !== p);
              }
            ],
            ...[...Array(s + 1)].map((_, i) => [
              12 - s + i * 7,
              p => toss(p, i + ((Math.random() * 3) | 0), 1150 + 520 * (i % 3) + 200 * s, 900 - i * 160, PLATE[s])
            ])
          ]
        })
      ),
      // Up she goes: the open umbrella carries him, and sets him down slowly
      ...three("sp2", s =>
        B({
          name: "Parasol",
          up: 1,
          st: 6,
          ac: 16,
          rc: 34,
          gap: 6,
          multi: 3,
          dmg: 30,
          last: { dmg: 54 + 12 * s, hs: 32, big: 1, stage: 1 },
          hs: 26,
          bs: 15,
          launch: -2300,
          inv: [0, 8 + 3 * s],
          jump: [6, -1950 - 150 * s, 200],
          cine: s === 2 ? "weather" : 0,
          keys: [
            [3, { y: -380, l: 26, prop: "umbrella", Su: -30, Sf: 80, w: 60 }],
            [
              6,
              {
                x: 60,
                y: 0,
                l: 0,
                prop: "open",
                Su: 80,
                Sf: 10,
                w: 92,
                Lk: 1,
                Rk: 1,
                Lh: -60,
                Ln: 20,
                Rh: -100,
                Rn: 20,
                Lr: -50,
                Rr: -60,
                Nu: -110,
                Nf: 20,
                N: "open",
                f: "shout",
                o: "up"
              },
              "x"
            ],
            [26, { Lh: -30, Ln: 60, Rh: -80, Rn: 60 }],
            [40, { Lh: -64, Ln: 24, Rh: -92, Rn: 30 }],
            [52, { prop: "cane", o: "main" }]
          ],
          ev: [
            [
              6,
              () => {
                SND.swish(1);
                SND.beep(990, 0.08);
              }
            ],
            [
              24,
              p => {
                p.float = 1;
              }
            ]
          ]
        })
      ),
      // Again: he takes the last second back, and leaves something where he stood
      ...three("sp3", s =>
        B({
          name: "Again",
          noHit: 1,
          st: 9,
          ac: 3,
          rc: 15 - 3 * s,
          dmg: 0,
          gone: [6, 12],
          inv: [4, 19 + 3 * s],
          keys: [
            [3, { prop: "", S: "point", Su: 60, Sf: 60, y: -20, l: -8, f: "shout", o: "up" }],
            [6, { Su: 80 }],
            [12, { y: -340, l: 40, n: 10, Su: -20, Sf: 60, S: "open", o: "main", f: "calm" }],
            [18, { y: -60, prop: "cane" }]
          ],
          ev: [
            [
              5,
              p => {
                const o = other(p),
                  h = (p.past && p.past[0]) || [0, p.x, 0, p.hp],
                  // (the stronger form goes back again: from where he was, not from where he has just landed)
                  x0 = p.again && clk - p.again.t < 0.2 ? p.again.x : p.x,
                  far = Math.abs(h[1] - x0) < 160;
                p.again = { t: clk, x: x0 };
                traps = traps.filter(q => q.own !== p);
                for (let i = 0; i <= (s === 2 ? 2 : 0); i++)
                  traps.push({
                    own: p,
                    t: s === 2 ? -0.12 * i : 0.12 * s,
                    kind: "bomb",
                    x: cl(x0 + p.f * (i * 420), -ARENA, ARENA),
                    r: 400,
                    dmg: 74 + 12 * s,
                    boom: q => {
                      popLcd("boom", q.x, F0 - 380, 2.6, 0.3);
                      fxBoom(q.x, F0 - 320, 0.8, PALE_);
                      SND.boom(0.8);
                      shk = Math.max(shk, 18);
                    }
                  });
                SND.beep(1200, 0.05);
                SND.beep(900, 0.05);
                tone(1500, 0.4, 0.18, 0, 240, "square");
                for (let i = 0; i < 4; i++) popLcd("clock", x0 + rnd(-200, 200), F0 - rnd(400, 1200), 0.8, 0.3 + i * 0.05);
                p.x = far ? cl(x0 - p.f * 620, -ARENA, ARENA) : h[1];
                if (s === 2) p.hp = Math.min(p.max, Math.max(p.hp, p.hp + (h[3] - p.hp) * 0.6));
                p.gT = 0.2;
              }
            ],
            [
              12,
              p => {
                popLcd("star", p.x, F0 - 760, 1.6, 0.2);
                tone(300, 0.25, 0.18, 0, 1300, "square");
              }
            ]
          ]
        })
      ),
      // Wake up: when it rings, time holds its breath for whoever stands there
      ...three("sp4", s =>
        B({
          name: "Wake up",
          noHit: 1,
          trace: "W",
          st: 12,
          ac: 3,
          rc: 18 - 2 * s,
          dmg: 0,
          keys: [
            [6, { prop: "alarm", Su: -140, Sf: 40, w: 170, l: -4, y: -100 }],
            [12, { x: 40, Su: -10, Sf: 12, w: 6, l: 26, y: -150, Lx: S.Lx + 60, N: "open", Nu: 160, Nf: 20, f: "shout" }, "x"],
            [13, { prop: "", S: "open" }],
            [24, {}]
          ],
          ev: [
            [
              12,
              p => {
                const o = other(p);
                traps = traps.filter(q => q.own !== p);
                traps.push({
                  own: p,
                  t: 0,
                  kind: "alarm",
                  x: cl(p.x + p.f * (s === 0 ? 800 : s === 1 ? 1250 : Math.max(500, Math.abs(o.x - p.x))), -ARENA, ARENA),
                  r: 380,
                  dmg: 46 + 10 * s,
                  slow: 1 + 0.4 * s,
                  boom: q => {
                    for (let i = 0; i < 6; i++) tone(i % 2 ? 1760 : 2093, 0.07, 0.2, i * 0.06, undefined, "square");
                    popLcd("boom", q.x, F0 - 420, 2, 0.3);
                    popLcd("clock", q.x, F0 - 900, 1.8, 0.5);
                    ring(q.x, F0 - 500, 900, PALE_, 0.4);
                    wave_(q.x, F0 - 500, 0.7, 0.6);
                    const v = other(q.own),
                      h = heights(v);
                    const safe = phase !== "fight" || scene_ || v.inv > 0 || v.flurry > 0 || v.st === "block" || v.st === "parry";
                    if (Math.abs(v.x - q.x) < 520 && h && h[0] < 1300 && !safe) {
                      v.ts = q.slow;
                      v.tk = 0.22;
                      say4(q.own, "Slowed", "good");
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
        hit: "W",
        rank: 5,
        super: 1,
        st: 9,
        ac: 7,
        rc: 36,
        dmg: 50,
        hs: 44,
        bs: 24,
        big: 1,
        inv: [0, 14],
        ghost: 1,
        keys: [
          [4, { prop: "alarm", Su: 80, Sf: 30, w: 100, y: 20, l: -10, f: "shout", o: "up" }],
          [
            9,
            {
              x: 560,
              y: -215,
              l: 40,
              p: 18,
              n: -26,
              Lx: S.Lx + 640,
              Rx: S.Rx + 330,
              Rr: -26,
              Su: 4,
              Sf: 2,
              w: 2,
              Nu: -168,
              Nf: 8,
              N: "open",
              o: "main"
            },
            "x"
          ],
          [18, {}]
        ],
        ev: [
          [
            8,
            () => {
              for (let i = 0; i < 8; i++) tone(i % 2 ? 1760 : 2093, 0.06, 0.2, i * 0.05, undefined, "square");
            }
          ]
        ]
      }),
      jS: J({
        name: "Mind the gap",
        rank: 4,
        dive: 1,
        st: 9,
        ac: 34,
        rc: 8,
        dmg: 74,
        hs: 26,
        bs: 15,
        big: 1,
        kd: 1,
        ev: DIVE,
        keys: [
          [4, { ...F.BALL, rot: 200 }],
          [
            9,
            {
              rot: 360,
              prop: "umbrella",
              S: "grip",
              o: "main",
              l: 60,
              p: 40,
              n: -30,
              Su: -40,
              Sf: 4,
              w: -40,
              Nu: -170,
              Nf: 10,
              Lh: -130,
              Ln: 10,
              Rh: -150,
              Rn: 10,
              Lr: -60,
              Rr: -70,
              f: "shout"
            },
            "x"
          ],
          [43, {}]
        ]
      }),
      // for his scenes
      whistle: B({
        noHit: 1,
        st: 6,
        ac: 3,
        rc: 240,
        dmg: 0,
        keys: [
          [6, { prop: "open", Su: 66, Sf: 30, w: 94, y: -30, l: -2, f: "calm", o: "up" }],
          [40, { y: -50 }],
          [60, { y: -30 }],
          [80, { y: -50 }],
          [100, { y: -30 }],
          [250, {}]
        ]
      }),
      flip_: B({
        noHit: 1,
        st: 6,
        ac: 3,
        rc: 40,
        dmg: 0,
        keys: [
          [3, { prop: "pan", Su: -40, Sf: 30, w: -14, y: -200, l: 26, Lx: S.Lx + 50 }],
          [6, { Su: 40, Sf: 10, w: 44, y: 10, l: -8, f: "shout" }, "x"],
          [15, { Su: -10, w: 4, y: -90, l: 10 }],
          [40, {}]
        ]
      })
    };
  },
  shot(g, s, t) {
    if (s.kind !== "food") return false;
    lcdPic(g, s.sp, s.x, F0 - s.h, 1.25, ((Math.floor(s.t * 14) * Math.PI) / 4) * s.f);
    return true;
  },
  trap(g, q, t) {
    const on = q.t < 0.72,
      u = q.t / 0.72,
      b = Math.floor(q.t * q.t * 34) & 1;
    if (!on) return true;
    if (q.kind === "bomb") lcdPic(g, "propBomb", q.x, F0 - 150, 0.8 + b * 0.08, 0, 1);
    else if (q.kind === "alarm") lcdPic(g, "propAlarm", q.x, F0 - 190, 0.95, (Math.floor(q.t * 26) & 1 ? 1 : -1) * 0.12 * u);
    else return false;
    g.strokeStyle = `rgba(${PALE_},${0.4 + 0.5 * u})`;
    g.lineWidth = 8;
    g.setLineDash([34, 26]);
    g.beginPath();
    g.ellipse(q.x, F0, (q.r || 380) * (1.1 - 0.1 * b), 56, 0, 0, TAU);
    g.stroke();
    g.setLineDash([]);
    return true;
  },
  scenes: {
    // Breakfast, stronger: an opponent, sunny side up
    kitchen: {
      len: 158,
      beats: [44, 76, 112],
      k: 1.2,
      steps: () =>
        steps_(
          [
            0,
            (p, v) => {
              stage_("lcd", "", 0.94);
              act(p, "flip_", 2);
              act(v, "fly", 2);
              v.y = -80;
              p.x = v.x - p.f * 560;
              look_("mid", 1000, 2300, 12);
              SND.beep(700);
            }
          ],
          ...[10, 44, 76].map((t, i) => [
            t,
            (p, v, k) => {
              k(18 + i * 6);
              act(p, "flip_", 1);
              jumpTo(p, 6);
              SND.fist(1);
              tone(330 + i * 60, 0.4, 0.35, 0, 300);
              SND.beep(880 + i * 220, 0.08, 1.4);
              popLcd("impact", v.x, F0 - 640, 2, 0.24);
              shk = 14;
              v.flash = 1;
              look_("mid", 1100 + i * 160, 2400 + i * 160, 9);
            }
          ]),
          [
            96,
            p => {
              act(p, "H", 2);
              jumpTo(p, 9);
              look_("mid", 900, 2200, 12);
            }
          ],
          [
            112,
            (p, v, k) => {
              k(60);
              v.y = -10;
              jumpTo(p, 18);
              act(v, "fall", 1);
              v.s = 3;
              quake(p, (v.x - p.x) * p.f, 34);
              popLcd("boom", v.x, F0 - 300, 3.2, 0.4);
              crash_(p, v.x, F0 - 200, 1, { hs: 16, n: 7, rgb: PALE_ });
              for (let i = 0; i < 8; i++)
                popLcd(["egg", "fish", "bacon", "star"][i & 3], v.x + rnd(-900, 900), F0 - rnd(200, 1300), 1.1, 0.5 + i * 0.05, i);
            }
          ],
          [132, () => stage_("lcd", "", 0)],
          [138, () => {}]
        ),
      each(p, v, t) {
        const q = Math.floor(t / 3) * 3,
          T = [10, 44, 76, 112],
          i = T.findIndex(a => q < a) - 1;
        if (i >= 0) {
          const u = (q - T[i]) / (T[i + 1] - T[i]);
          v.y = -120 - Math.sin(u * Math.PI) * (900 + i * 300);
          v.q.rot = -u * 360 * (i + 1);
          v.vy = 0;
        }
        v.x = p.x + p.f * (i >= 2 ? 760 : 640);
      },
      over(g, p, v, t) {
        if (t < 132) {
          const n = Math.min(3, [10, 44, 76].filter(a => t >= a).length);
          lcdNum(g, "0" + n + "0", cam.x, F0 - 2050, 1.2);
        }
      }
    },
    // Parasol, stronger: a change in the weather. Everything falls, except on him
    weather: {
      len: 196,
      beats: [142],
      k: 2,
      steps: () => {
        const L = [
          "propBell",
          "egg",
          "propKey",
          "fish",
          "propWeight",
          "bacon",
          "propPan",
          "propAlarm",
          "propCane",
          "propHammer",
          "egg",
          "propBomb",
          "fish",
          "propBell"
        ];
        return steps_(
          [
            0,
            (p, v) => {
              stage_("lcd", "", 0.9);
              act(p, "whistle", 2);
              act(v, "stun", 2);
              v.y = 0;
              p.x = v.x - p.f * 900;
              look_("mid", 900, 2300, 12);
              scene_.R = [];
              for (let i = 0; i < 5; i++) tone([784, 988, 1175, 988, 1319][i], 0.12, 0.14, i * 0.13, undefined, "square");
            }
          ],
          ...L.map((n, i) => [
            14 + i * 7.4,
            (p, v) => {
              scene_.R.push({ n, x: v.x + rnd(-170, 170), t0: scene_.t, ro: i, go: i % 2 ? 1 : -1 });
            }
          ]),
          ...L.map((n, i) => [
            14 + i * 7.4 + 14,
            (p, v, k) => {
              k(9);
              act(v, i % 2 ? "hitH" : "hitL", 1);
              SND.fist(0.7);
              SND.beep(300 + (i % 5) * 110, 0.05, 1.3);
              popLcd(i % 3 ? "impact" : "star", v.x + rnd(-140, 140), F0 - rnd(900, 1300), 1.2, 0.2, i);
              shk = Math.max(shk, 9);
              hs = Math.max(hs, 2);
            }
          ]),
          [
            128,
            (p, v) => {
              act(v, "stun", 2);
              scene_.big = 128;
              look_("mid", 1150, 2700, 9);
              SND.wind();
            }
          ],
          [
            142,
            (p, v, k) => {
              k(74);
              scene_.hitT = 142;
              act(v, "fall", 1);
              v.s = 3;
              v.y = 0;
              quake(p, (v.x - p.x) * p.f, 46);
              popLcd("boom", v.x, F0 - 420, 4, 0.45);
              crash_(p, v.x, F0 - 240, 1.3, { hs: 20, n: 8, rgb: PALE_ });
              SND.gong();
            }
          ],
          [168, () => stage_("lcd", "", 0)],
          [176, () => {}]
        );
      },
      each(p, v, t) {},
      over(g, p, v, t) {
        if (t > 168) return;
        const q = Math.floor(t / 2) * 2;
        for (const r of scene_.R || []) {
          const u = (q - r.t0) / 14;
          if (u < 1) lcdPic(g, r.n, r.x, F0 - 3000 + u * 1950, 1.1, r.ro + u * 3 * r.go);
          else if (u < 2)
            lcdPic(
              g,
              r.n,
              r.x + r.go * (u - 1) * 620,
              F0 - 1050 + Math.sin((u - 1) * Math.PI * 0.8) * -300 + (u - 1) * 900,
              1.1,
              r.ro + u * 4 * r.go,
              u < 1.8 || q % 4 < 2 ? 1 : 0
            );
        }
        for (let i = 0; i < 26; i++) {
          const x = p.x + p.f * (-900 + ((i * 379) % 2900)),
            d = Math.abs(x - p.x) < 330,
            y = (i * 733 + Math.floor(t / 2) * 210) % 3000;
          if (!d || y < 1300) lcdPic(g, "rain", x, F0 - 3000 + y, 1, 0, 0.8);
        }
        // the big one
        if (scene_.big) {
          const u = scene_.hitT ? 1 : cl((q - scene_.big) / 14);
          lcdPic(g, "propWeight", v.x, F0 - 3600 + u * u * 3400, 2.7, 0, scene_.hitT && t - scene_.hitT > 14 && q % 4 < 2 ? 0 : 1);
        }
      }
    },
    // Time up: the whole picture becomes the glass he comes from. Three places, a score, and midnight
    super: {
      len: 330,
      beats: [118, 150, 238],
      k: 3,
      steps: () => {
        const T = [];
        let t = 26;
        for (let i = 0; i < 17; i++) {
          T.push(t);
          t += Math.max(3.6, 8 - i * 0.34);
        }
        return steps_(
          [
            0,
            (p, v) => {
              stage_("lcd");
              v.ts = 0;
              SND.gong();
              look_(cam.x, 1000, 2900, 60);
              scene_.cx = cl((p.x + v.x) / 2, -900, 900);
              scene_.n = 0;
              for (let i = 0; i < 8; i++) SND.beep(400 + i * 110, 0.05);
              act(p, "stand", 1);
              act(v, "stun", 1);
              wave_(p.x, F0 - 800, 1.2, 0.9);
            }
          ],
          ...T.map((t, i) => [
            t,
            (p, v, k) => {
              const at = [-1, 1, 0, 1, -1, 0][i % 6],
                K = ["L", "M", "K", "cH", "jL", "cM", "H", "jM"][i % 8],
                M = m_(p, K),
                s = at ? -at : scene_.f0;
              k(6 + i * 0.5);
              scene_.n += 7 + i * 3;
              p.f = s;
              act(v, i % 3 === 2 ? "fly" : i % 2 ? "hitH" : "hitL", 0);
              v.f = -s;
              v.x = scene_.cx + at * 760;
              v.y = i % 3 === 2 ? -520 : 0;
              act(p, K, 0);
              jumpTo(p, M.st);
              p.x = v.x - s * Math.max(380, M.reach - 260);
              p.y = K[0] === "j" ? -360 : 0;
              SND.beep([523, 659, 784, 988, 1047, 1319][i % 6], 0.06, 1.5);
              SND.fist(0.6);
              popLcd("impact", v.x, F0 + v.y - 760, 1.8, 0.16, i);
              shk = Math.max(shk, 8);
              hs = Math.max(hs, 2);
            }
          ]),
          [
            118,
            (p, v, k) => {
              k(26);
              scene_.n += 88;
              act(p, "cH", 0);
              jumpTo(p, 12);
              p.x = v.x - p.f * 420;
              p.y = 0;
              act(v, "fly", 0);
              v.y = -900;
              popLcd("star", v.x, F0 - 1500, 2.4, 0.3);
              SND.beep(1568, 0.2, 1.6);
              shk = 16;
              hs = 5;
            }
          ],
          [
            134,
            (p, v) => {
              v.x = scene_.cx;
              p.x = scene_.cx - p.f * 620;
              act(p, "flip_", 0);
              jumpTo(p, 3);
            }
          ],
          [
            150,
            (p, v, k) => {
              k(26);
              scene_.n += 99;
              jumpTo(p, 6);
              popLcd("impact", v.x, F0 - 800, 2.6, 0.3);
              SND.beep(1760, 0.2, 1.6);
              tone(330, 0.5, 0.4, 0, 300);
              shk = 16;
              hs = 5;
              v.y = -200;
            }
          ],
          // five to midnight: the clock comes down between them
          [
            176,
            (p, v) => {
              scene_.clock = 176;
              act(v, "stun", 0);
              v.y = 0;
              v.x = scene_.cx + p.f * 330;
              p.x = scene_.cx - p.f * 900;
              p.f = scene_.f0;
              act(p, "H", 0);
              jumpTo(p, 6);
              SND.bell();
              look_(scene_.cx, 1050, 2700, 8);
            }
          ],
          ...[186, 196, 206, 216, 226].map((t, i) => [
            t,
            () => {
              SND.beep(i % 2 ? 660 : 880, 0.05, 1.6);
              tone(60, 0.12, 0.6, 0, 50);
              shk = Math.max(shk, 5);
            }
          ]),
          [
            238,
            (p, v, k) => {
              k(134);
              scene_.clock = 0;
              scene_.n = 999;
              scene_.out = 238;
              p.x = v.x - p.f * 760;
              jumpTo(p, 18);
              act(v, "fall", 0);
              v.s = 3;
              for (let i = 0; i < 10; i++) tone(i % 2 ? 1760 : 2093, 0.09, 0.2, i * 0.07, undefined, "square");
              SND.gong();
              SND.boom(1.4);
              quake(p, (v.x - p.x) * p.f, 60);
              popLcd("boom", v.x, F0 - 500, 5, 0.6);
              crash_(p, v.x, F0 - 300, 1.6, { hs: 26, n: 12, rgb: PALE_ });
            }
          ],
          [
            276,
            () => {
              SND.beep(988, 0.1);
              SND.beep(784, 0.1);
            }
          ],
          [292, () => stage_("lcd", "", 0)],
          [300, () => {}]
        );
      },
      each(p, v, t) {
        if (t > 134 && t < 150) v.y = -1100 + Math.floor((t - 134) / 3) * 160;
        if (t > 150 && t < 176) v.y = -200 - Math.sin(((Math.floor((t - 150) / 3) * 3) / 26) * Math.PI) * 900;
      },
      over(g, p, v, t) {
        if (t > 294) return;
        const x = scene_.cx,
          q = scene_.clock ? (t - scene_.clock) / 62 : 0;
        lcdNum(g, ("00" + scene_.n).slice(-3), x + 900, F0 - 2080, 1.5, scene_.out && Math.floor(t / 7) & 1 ? 0.15 : 1);
        // the places where nobody is now stay on the glass, very pale
        if (t < 176)
          for (const a of [-1, 0, 1]) {
            g.globalAlpha = 0.09;
            g.fillStyle = INK_;
            g.beginPath();
            g.ellipse(x + a * 760, F0 - 700, 190, 620, 0, 0, TAU);
            g.fill();
            g.globalAlpha = 1;
          }
        if (scene_.clock) {
          const n = Math.min(5, Math.floor(q * 6)),
            z = 2.6;
          lcdPic(g, "clockFace", x - p.f * 160, F0 - 1650, z);
          lcdPic2(g, "clockHour", x - p.f * 160, F0 - 1650, z, -0.09 + n * 0.016);
          lcdPic2(g, "clockMinute", x - p.f * 160, F0 - 1650, z, -Math.PI / 6 + (n * Math.PI) / 30);
        }
      }
    }
  }
};
// a hand of the clock turns round the point its drawing is told from
const lcdPic2 = (g, n, x, y, z, ro) => {
  const S = SHEETS.tick && SHEETS.tick.front34,
    b = S && S.places["x_" + n];
  if (!b || !IMGS.tick) return;
  const k = IMGS.tick.width / S.size[0];
  g.save();
  if (CH.tick.px) g.imageSmoothingEnabled = false;
  g.translate(x, y);
  g.rotate(ro);
  g.drawImage(IMGS.tick, b[0] * k, b[1] * k, b[2] * k, b[3] * k, b[4] * z, b[5] * z, b[6] * z, b[7] * z);
  g.restore();
};
