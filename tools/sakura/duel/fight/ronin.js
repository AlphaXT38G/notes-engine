// ── 浪 The rōnin: a katana held in both hands. Balanced: measured steps, clean cuts, a scabbard to come back to ──
// ── His cuts stay in the air ──
// A heavy cut leaves its line where it passed (three at most, 5 s). H kept down after it: he puts the blade away,
// and at the click they all open, one after the other. Whoever stands in one is cut; struck before the click, he loses them.
const CUT_LIFE = 5,
  CUT_AT = { H: [860, 860, 0.62], fH: [900, 760, 1.05], cH: [620, 1080, -1.2], sp3: [900, 800, 0.08] };
const roninKit = {
  leave(p, m) {
    const c = CUT_AT[m.key] || CUT_AT[m.key.slice(0, 3)];
    if (!c) return;
    const K = (p.k.cuts = p.k.cuts || []);
    // (a dash cut leaves it where he came from, not where he ends)
    K.push({ x: cl((m.through ? p.fromX : p.x) + p.f * c[0], -ARENA, ARENA), y: F0 - c[1], an: c[2] * p.f, t: 0, id: m });
    if (K.length > 3) K.shift();
    did(p, "cut");
  },
  // where a cut runs along the ground, and how high at x
  touches(q, o) {
    const h = heights(o),
      half = Math.abs(Math.cos(q.an)) * 560 + 90,
      tall = Math.abs(Math.sin(q.an)) * 560 + 130;
    return !!h && Math.abs(o.x - q.x) < half + (o.c.hurt || 150) && h[0] < F0 - q.y + tall && h[1] > F0 - q.y - tall;
  },
  step(p, o, d) {
    const k = p.k,
      m = p.mv;
    if (
      p.st === "move" &&
      m &&
      m.key !== k.last &&
      p.s >= m.st + 2 &&
      (m.key === "H" || m.key === "fH" || m.key === "cH" || /^sp3/.test(m.key))
    ) {
      k.last = m.key;
      roninKit.leave(p, m);
    }
    if (p.st !== "move" || p.s < 2) k.last = "";
    for (const q of k.cuts || []) {
      q.t += d;
      // a petal (a drop of ink) slips off it now and then: the eye finds it again
      if (Math.random() < d * 5) {
        const u = rnd(-480, 480),
          x = q.x + Math.cos(q.an) * u,
          y = q.y + Math.sin(q.an) * u;
        if (p.c.brush) drop_(x, y, rnd(-40, 40), 60, rnd(9, 16));
        else petals_(x, y, 1, 160, { g: 260, s: 0.8 });
      }
    }
    k.cuts = (k.cuts || []).filter(q => q.t < CUT_LIFE && !q.gone);
    // H still down once the cut is over: the blade goes home
    const held_ = p.c0 && p.c0.hold && p.c0.hold.H;
    if (k.cuts.length && held_ && p.st === "move" && k.last && m.key !== "noto_" && p.s >= m.st + (m.ac || 0) + 5 && p.y === 0) {
      startMove(p, p.c.mv.noto_);
      did(p, "sheathe");
    }
    // they open one after the other (`wave`: those there were as the blade went home)
    if (k.open > 0) {
      k.open += d * 60;
      k.wave.forEach((q, i) => {
        if (k.open < 1 + i * 5 || q.gone) return;
        q.gone = 1;
        const last = i === k.wave.length - 1;
        fxSlash(q.x, q.y, q.an, 1500, p.c.glow, 1.3);
        line_(q.x, q.y, q.an, 1.5, "255,255,255", 0.3);
        SND.steel(0.8 + i * 0.15);
        shk = Math.max(shk, 9);
        if (roninKit.touches(q, o)) {
          const hit = {
            dmg: 44,
            hs: 26,
            bs: 16,
            rank: 3,
            big: last ? 1 : 0,
            push: 120,
            launch: last && k.wave.length > 1 ? -1500 : 0,
            hit: "W"
          };
          if (land(p, o, hit, { x: q.x - p.f, f: p.f })) did(p, "opened");
        }
      });
      if (!k.wave.some(q => !q.gone)) k.open = 0;
    }
  },
  // struck: the thread is lost
  hurt(p) {
    p.k.cuts = [];
    p.k.open = 0;
  },
  draw(p, o, g, t) {
    const K = p.k.cuts || [],
      ink = p.c.brush,
      s = p.mv && p.mv.key === "noto_" ? Math.min(1, p.s / 22) : 0;
    for (const q of K) {
      const u = Math.min(1, q.t * 8),
        old = cl((CUT_LIFE - q.t) / 1.2),
        L = 560 * u,
        w = (ink ? 34 : 24) * (1 + s * 0.9);
      g.save();
      g.translate(q.x, q.y);
      g.rotate(q.an);
      // thin at both ends, a little alive; brighter and wider as the blade goes home
      for (const [k, c, al] of ink
        ? [
            [2.1, "240,232,216", 0.9],
            [1.15, "16,16,34", 0.95],
            [0.34, s ? "214,52,38" : "120,126,190", 0.5 + 0.5 * s]
          ]
        : [
            [3.6, p.c.glow, 0.22 + 0.3 * s],
            [1.5, "255,120,190", 0.75],
            [0.6, "255,255,255", 1]
          ]) {
        g.fillStyle = `rgba(${c},${al * old})`;
        g.beginPath();
        g.moveTo(-L, 0);
        g.quadraticCurveTo(0, -w * k * (1 + 0.15 * Math.sin(t * 9 + q.x)), L, 0);
        g.quadraticCurveTo(0, w * k, -L, 0);
        g.fill();
      }
      g.restore();
    }
  },
  play(p, o, a, c) {
    // with the other one in a cut, he keeps the key down
    const K = p.k.cuts || [];
    if (p.st === "move" && p.k.last && K.some(q => roninKit.touches(q, o)) && Math.random() < 0.25 + level * 0.3) p.k.want = 1;
    if (p.st !== "move") p.k.want = 0;
    if (p.k.want) c.hold = { H: true };
  },
  against(p, o, a, c) {
    // he puts the blade away: out of the cuts, or a quick blow if he is near
    if (!p.mv || p.mv.key !== "noto_" || !free(o)) return;
    const q = (p.k.cuts || []).find(q => roninKit.touches(q, o));
    if (!q || Math.random() > 0.02 + level * 0.05) return;
    c.cmd = Math.abs(o.x - p.x) < o.c.mv.L.reach ? { id: "L", s: 0 } : { id: "bdash", s: 0 };
  }
};
CH.ronin = {
  name: "THE RŌNIN",
  kanji: "浪",
  style: "Balanced",
  line: "A wave from afar, a rising cut against jumps, a blade that turns blows back.",
  superName: "Senbonzakura",
  // what only he can do, as the menu says it (L M H K S...: his keys; ~: a word between two); did: what he counts once he has done it
  // (did(), engine.js), which ticks it in training. Without it, anything he counts does
  own: {
    name: "Cuts left in the air",
    keys: ["~hold", "H"],
    text: "His heavy cuts stay in the air. Keep the key down after one: the blade goes home, and they all open.",
    did: "sheathe"
  },
  size: 1,
  hp: 980,
  power: 0.82, // the quickest and the longest: each cut bites less
  walk: 700,
  back: 560,
  jump: 2380,
  w: 560,
  glow: "255,170,214",
  core: "255,236,246",
  stars: [3, 3, 3],
  saya: 1,
  kit: roninKit,
  weapon: { tip: [668, -4], near: [250, 0] },
  S: { y: -74, p: 5, l: 7, n: 1, tw: 0.12, Su: -72, Sf: 62, w: 44, Nk: 1, Ng: -92, Lx: 150, Rx: -165, Rr: -16 },
  C: { y: -330, p: 14, l: 20, n: 4, Su: -58, Sf: 58, w: 30, Lx: 190, Rx: -150, Rr: -34 },
  AIR: { l: 12, p: 4, Lh: -46, Ln: 62, Rh: -104, Rn: 54, Lr: -20, Rr: -44 },
  TUCK: { Lh: -6, Ln: 104, Rh: -40, Rn: 112, l: 18 },
  BALL: { Lh: 12, Ln: 124, Rh: -4, Rn: 126, l: 42, n: 34, Su: -60, Sf: 96, w: 70 },
  DROP: { Lh: -68, Ln: 28, Rh: -98, Rn: 34, Lr: -30, Rr: -40, l: 6 },
  GUARD: { y: -96, l: 2, p: 4, tw: 0.1, Su: -48, Sf: 88, w: 78, Lx: 140, Rx: -175, Rr: -14 },
  CGUARD: { y: -330, l: 12, p: 12, Su: -38, Sf: 84, w: 74, Lx: 180, Rx: -160, Rr: -34 },
  JOLT: { Su: -62, Sf: 104, w: 92 },
  PARRY: { y: -90, l: -2, tw: -0.25, Su: -60, Sf: 96, w: 104, Lx: 140, Rx: -175, f: "calm" },
  // each beat: how it starts, where the blades meet, how it ends
  BEAT: [
    [{ w: 116 }, { y: -104, l: 16, tw: 0.5, Su: -14, Sf: 28, w: 34, x: 46 }, { w: 26 }],
    [{ Su: -84, w: -40 }, { y: -60, l: -2, tw: 0.2, Su: 54, Sf: 30, w: 58, x: 30 }, { w: 70 }],
    [{ Su: 10, Sf: 80, w: 128 }, { y: -150, l: 26, tw: 0.4, Su: -58, Sf: 26, w: -44, x: 36 }, { w: -54 }]
  ],
  G: { s: 150, up: 44, run: 240, runUp: 120 },
  RUN: { y: -110, l: 36, p: 18, n: -6, Su: -146, Sf: 26, w: -172, Nk: 0, Nu: -70, Nf: 80 },
  stride: { a: { Nu: -34, Nf: 70 }, b: { Nu: -128, Nf: 60 } },
  last: { move: "sp31", from: 1250, to: 820, line: -0.22 },
  ai: { far: ["sp1", "sp3", "sp1"] },
  // the rush after a perfect dodge: what he strikes with, and with what he ends it
  rush: { keys: ["L", "M", "cM", "M", "L", "H"], gap: 17, end: "cH" },
  po(S, C, c, back) {
    return {
      stand: cycle(
        S,
        [
          [0, { y: S.y, l: S.l, w: S.w, Su: S.Su }],
          [0.46, { y: S.y - 9, l: S.l + 1.4, w: S.w - 3.5, Su: S.Su - 2 }],
          [0.5, { n: S.n - 1 }]
        ],
        170
      ),
      // from the scabbard: the thumb, the pull, the flash, on guard
      intro: c(
        [
          [26, {}],
          [36, { l: 12, y: -50, Sk: 1, n: 6 }],
          [42, { l: 15 }],
          [50, { vis: 1, Sk: 0, Su: 16, Sf: 12, w: 18, l: 4, tw: -0.3, Na: 0.6 }, "x"],
          [60, { w: 26, Su: 20 }],
          [80, { ...S, Na: 0 }, "s"]
        ],
        84,
        { ...S, y: -14, p: 0, l: 0, n: 4, tw: 0, vis: 0, Sk: 0, Nk: 0, Na: 1, Su: -96, Sf: 14, Lx: 96, Rx: -90, Rr: 0 }
      ),
      // the blood shaken off, the blade slid home, slowly, then the click
      noto: c(
        [
          [12, { y: -30, Nk: 0, Na: 1, Su: -30, Sf: 20, w: -20, l: 4, tw: 0 }],
          [17, { w: -74, Su: -52, Sf: 14 }, "x"],
          [28, { w: -70 }],
          [46, { Su: -66, Sf: 86, w: 142, l: 8 }],
          [52, {}],
          [78, { Su: -104, Sf: 70, w: 140, l: 14, n: 10 }],
          [79, { vis: 0, Sk: 1 }],
          [86, { l: 15 }],
          [89, { l: 12 }],
          [120, { l: 2, y: -14, n: 4, Sk: 0, Su: -98, Sf: 14, p: 0 }]
        ],
        1e6
      ),
      win: c(
        [
          [24, { y: -30, Nk: 0, Su: -28, Sf: 16, w: 20, l: 0 }],
          [60, { y: -14, Su: -86, Sf: 12, w: -58, l: -2, n: 6, Lx: 90, Rx: -80, Rr: 0, Nu: -96, Nf: 20 }]
        ],
        1e6
      )
    };
  },
  scenes: {
    // Shōryūzan, stronger: three cuts climbing before the moon, then the ground
    dragon: {
      len: 150,
      steps: () =>
        steps_(
          [
            0,
            (p, v, k) => {
              k(40);
              stage_("moon", "255,170,214");
              act(v, "fly", 2);
              act(p, "sp22", 2);
              jumpTo(p, 6);
              v.y = -120;
              look_(v, () => -v.y + 620, 2300, 9);
              SND.wind();
              slow_(0.25, 0.5);
            }
          ],
          [
            17,
            (p, v, k) => {
              act(p, "jM", 2);
              jumpTo(p, 4);
            }
          ],
          [
            22,
            (p, v, k) => {
              k(22);
              const y = F0 + v.y - 600;
              bang(p, v.x, y, 1.1, {});
              fxSlash(v.x, y, -0.7 * p.f, 1300, p.c.glow);
              act(v, "fly", 1);
              hs = 5;
            }
          ],
          [
            34,
            (p, v) => {
              act(p, "sp22", 2);
              jumpTo(p, 3);
              p.gT = 0.3;
            }
          ],
          [
            41,
            (p, v, k) => {
              k(22);
              bang(p, v.x, F0 + v.y - 600, 1.2, { up: 1 });
              fxSlash(v.x, F0 + v.y - 600, 1.1 * p.f, 1500, p.c.glow);
              hs = 5;
            }
          ],
          [
            58,
            (p, v) => {
              act(p, "jH", 2);
              slow_(0.42, 0.3);
              look_(v, () => -v.y + 700, 1700, 9, 0.07 * p.f);
              p.gT = 0.8;
            }
          ],
          [
            69,
            (p, v, k) => {
              k(34);
              const y = F0 + v.y - 560;
              bang(p, v.x, y, 1.3, {});
              fxSlash(v.x, y, -1.35 * p.f, 2600, p.c.glow, 1.6);
              crash_(p, v.x, y, 0.7, { hs: 15 });
              petals_(v.x, y, 50, 2600, { l: 1.6 });
              v.vy = 6200;
              v.y = Math.min(v.y, -4);
              look_(v, () => Math.max(760, -v.y + 500), 2500, 14);
              SND.boom(0.6);
            }
          ],
          [
            79,
            (p, v) => {
              quake(p, (v.x - p.x) * p.f, 42);
              petals_(v.x, F0 - 60, 40, 2400, { an: -Math.PI / 2, sp: 1.2, l: 1.4 });
              ring(v.x, F0, 1100, p.c.glow, 0.6, 0.2);
              p.drop = 1;
            }
          ],
          [
            96,
            p => {
              act(p, "heavy", 2);
              p.y = 0;
              SND.step();
            }
          ],
          [112, () => {}]
        ),
      each: (p, v, t, f) => {
        const up = t < 17 ? -900 * sm01(0, 17, t) : t < 58 ? -900 - 900 * sm01(17, 58, t) : -1800 - 160 * sm01(58, 69, t);
        if (t <= 69) {
          v.y = up - 120;
          v.x += p.f * 4 * f;
          p.y = Math.min(0, up + 60 + (t > 58 ? -620 * sm01(58, 64, t) + 260 * sm01(66, 69, t) : 0));
          p.x = glide_(p.x, v.x - p.f * (t > 58 ? 300 : 430), 0.2, f);
        } else if (t < 96) p.y = Math.min(0, p.y + (p.y < -900 ? 52 : 88) * f);
        // petals drawn up in a spiral around them
        if (t < 58)
          for (let i = 0; i < 3; i++) {
            const a = t * 0.42 + i * 2.1,
              h = rnd(0, 1100);
            P_("petal", p.x + Math.cos(a + h * 0.006) * (260 + h * 0.2), F0 + p.y + 200 - h, 0.7, 30, 14, {
              vy: -1700,
              vx: -Math.sin(a + h * 0.006) * 900,
              vr: 9,
              ro: a,
              add: 0,
              back: Math.sin(a + h * 0.006) < 0,
              drag: 0.6
            });
          }
      }
    },
    // Hayate, stronger: he is already behind him. The blade goes home, and only then the cuts open
    hayate: {
      len: 172,
      beats: [92],
      k: 1.5,
      steps: () =>
        steps_(
          [
            0,
            (p, v) => {
              act(v, "stun", 2);
              v.ts = 9;
              v.tk = 0.12;
              stage_("void");
              look_("mid", 760, 1900, 12);
              SND.wind();
              hs = 0;
              p.x = v.x + p.f * 820;
              act(p, "sp32", 2);
              jumpTo(p, 21);
              p.gT = 0.4;
            }
          ],
          ...[8, 13, 18, 24, 31].map((t, i) => [
            t,
            (p, v) => {
              const y = F0 - 820 + [60, -190, 210, -60, 120][i];
              const an = [-0.5, 0.62, -0.15, 1.05, -1.1][i] * p.f;
              line_(v.x, y, an, 1.7, "255,255,255", 1.9 - t / 60);
              P_("leaf", v.x, y, (92 - t) / 60, 760, 900, { ro: an, rgb: p.c.glow, al: 0.5, e: 0.1 });
              sparks_(v.x, y, 7, 2200, p.c.glow);
              SND.steel(0.5);
            }
          ]),
          [
            34,
            p => {
              act(p, "noto", 8);
              jumpTo(p, 34);
              look_(p, 800, 1150, 5);
            }
          ],
          [
            74,
            (p, v) => {
              look_("mid", 780, 1750, 8);
            }
          ],
          [
            92,
            (p, v, k) => {
              SND.steel(1.4);
              SND.bell();
              SND.boom(0.7);
              v.ts = 0;
              act(v, "hitH", 1);
              v.y = -4;
              v.vy = -1700;
              v.vx = -p.f * 260;
              k(78);
              for (let i = 0; i < 6; i++)
                line_(v.x + rnd(-60, 60), F0 - 820 + rnd(-300, 300), rnd(-1.4, 1.4), 2.2, i % 2 ? "255,255,255" : "255,140,190", 0.42);
              crash_(p, v.x, F0 - 820, 1, { n: 7 });
              for (let i = 0; i < 5; i++) fxSlash(v.x, F0 - 820, rnd(-1.4, 1.4), 1900, p.c.glow, 1.5);
              petals_(v.x, F0 - 820, 120, 4200, { l: 2, s: 1.2 });
              stage_("burst", "255,150,196");
            }
          ],
          [
            96,
            (p, v) => {
              act(v, "fly", 2);
              look_("mid", 900, 2300, 8);
            }
          ],
          [
            128,
            () => {
              stage_("void", "", 0);
            }
          ]
        ),
      each(p, v, t) {
        if (t > 34 && t < 92 && p.s > 88) p.s = 88;
      }
    },
    // Kaeshi: the blow turned back, blade against blade, then one step and one cut
    kaeshi: {
      len: 104,
      beats: [44],
      k: 1.4,
      steps: () =>
        steps_(
          [
            0,
            (p, v) => {
              stage_("speed", "170,200,255");
              act(p, "beat1", 1);
              act(v, "recoil", 2);
              v.f = -p.f;
              const x = (p.x + v.x) / 2;
              p.x = v.x - p.f * 760;
              clash(p.x + p.f * 420, F0 - 1000, 1.8);
              SND.steel(1.4);
              slow_(0.3, 0.35);
              look_("mid", 850, 1500, 12, 0.05 * p.f);
            }
          ],
          [
            16,
            p => {
              look_(p, 900, 1050, 8, -0.04 * p.f);
            }
          ],
          [
            28,
            (p, v) => {
              act(p, "M", 3);
              jumpTo(p, 1);
              look_("mid", 760, 1800, 14);
            }
          ],
          ...cut_(44, "H", {
            dmg: 0,
            lead: 9,
            hs: 14,
            shk: 26,
            v: "fly",
            big: 1,
            fx: (p, v, x, y) => {
              v.y = -4;
              v.vy = -1500;
              v.vx = p.f * 980;
              fxSlash(x, y, 0.05 * p.f, 2400, "170,200,255", 1.6);
              crash_(p, x, y, 0.6, { rgb: "170,200,255", glow: "170,200,255" });
            }
          }).map((e, i) =>
            i
              ? [
                  44,
                  (p, v, k) => {
                    e[1](p, v, k);
                    k(scene_.o.dmg * 0.85);
                  }
                ]
              : e
          ),
          [
            60,
            () => {
              stage_("speed", "170,200,255", 0);
            }
          ],
          [72, () => {}]
        )
    },
    // Senbonzakura: a thousand petals, each one an edge
    super: {
      len: 262,
      beats: [196],
      k: 3,
      steps: () => {
        const T = [14, 26, 37, 47, 56, 64, 71, 77, 83, 88, 93, 98, 103];
        return steps_(
          [
            0,
            (p, v) => {
              stage_("void");
              act(v, "hitH", 2);
              v.ts = 9;
              v.tk = 0.25;
              look_("mid", 780, 1700, 14);
              p.gT = 2;
              SND.wind();
            }
          ],
          ...T.map((t, i) =>
            cut_(t, ["M", "cM", "H", "L", "M", "cH", "H", "L", "M", "L", "cM", "M", "H"][i], {
              dmg: i < 12 ? 11 : 22,
              side: i % 2 ? -1 : 1,
              lead: 5,
              hs: i < 6 ? 4 : 2,
              shk: 9,
              d: i % 3 === 2 ? 430 : 560,
              v: i % 2 ? "hitH" : "hitL",
              fx: (p, v, x, y) => {
                fxSlash(x, y, rnd(-1.3, 1.3), 1500, p.c.glow);
                petals_(v.x, F0 - 760, 7, 2600);
                if (i === 12) impact(5, p.c.glow);
                if (i === 5) stage_("burst", "255,150,196");
                if (i % 3 === 0) look_("mid", 780, 1750 - i * 32, 20, (i % 2 ? 1 : -1) * 0.05);
              }
            })
          ),
          [
            112,
            (p, v) => {
              p.f = scene_.f0;
              p.x = v.x + p.f * 900;
              p.f = -p.f;
              p.f = scene_.f0;
              stage_("moon", "255,170,214");
              v.tk = 0.06;
              act(v, "stun", 4);
              act(p, "noto", 2);
              jumpTo(p, 18);
              look_(p, 820, 1250, 40);
              SND.wind();
              dimT = 0;
            }
          ],
          [150, () => look_("mid", 860, 2100, 3)],
          ...[120, 130, 141, 153, 166, 180].map(t => [
            t,
            (p, v) => {
              spk(v.x + rnd(-500, 500), F0 - rnd(500, 1500), 16, 700, "petal", -60, 60);
            }
          ]),
          [
            196,
            (p, v, k) => {
              SND.steel(1.6);
              SND.gong();
              SND.boom(1);
              v.ts = 0;
              k(96);
              kanji("散", "#ff9cc8", 900);
              stage_("burst", "255,150,196");
              for (let i = 0; i < 12; i++)
                line_(v.x + rnd(-90, 90), F0 - 820 + rnd(-420, 420), i * 0.26 - 1.5, 2.8, i % 3 ? "255,150,196" : "255,255,255", 0.55);
              crash_(p, v.x, F0 - 820, 1.5, { n: 10, hs: 24 });
              for (let i = 0; i < 8; i++)
                fxSlash(v.x + rnd(-80, 80), F0 - 820 + rnd(-200, 200), i * 0.39 - 1.4, 2600, i % 3 ? p.c.glow : "255,255,255", 1.8);
              petals_(v.x, F0 - 820, 220, 5200, { l: 2.6, s: 1.3, drag: 1.6 });
              act(v, "fly", 1);
              v.y = -4;
              v.vy = -2100;
              v.vx = -p.f * 200;
              look_("mid", 1100, 2900, 14);
            }
          ],
          [
            222,
            () => {
              stage_("moon", "255,170,214", 0);
            }
          ],
          [232, () => {}]
        );
      },
      each(p, v, t) {
        if (t > 112 && t < 196) {
          if (p.s > 88) p.s = 88;
          for (let i = 0; i < 2; i++) petals_(v.x + rnd(-1500, 1500), F0 - rnd(100, 1900), 1, 300, { l: 1.4, g: 60 });
        }
      }
    }
  },
  blows(S, C) {
    const F = this,
      B = o => blow(F, o),
      D = o => blow(F, o, C),
      J = o => blow(F, { air: 1, ...o });
    const HIGH = { l: -12, p: -2, tw: -0.45, Su: 74, Sf: 72, w: 142, y: -60 },
      LOW = { l: 32, p: 12, tw: 0.55, Su: -54, Sf: 22, w: -52, y: -150 };
    return {
      // a flick of the wrists, the point first
      L: B({
        hi: 1,
        st: 5,
        ac: 3,
        rc: 10,
        dmg: 34,
        hs: 15,
        bs: 11,
        keys: [
          [3, { l: 0, tw: -0.15, Su: -44, Sf: 96, w: 88, x: 10 }],
          [5.6, { x: 70, l: 16, p: 8, tw: 0.35, Su: -20, Sf: 22, w: 4, Lx: S.Lx + 66, Rr: -30, y: -96 }, "x"],
          [9, { w: -4, Su: -24 }]
        ]
      }),
      // from high, a step, down to the knee
      M: B({
        st: 8,
        ac: 3,
        rc: 16,
        dmg: 62,
        hs: 20,
        bs: 14,
        keys: [
          [5, { ...HIGH, x: -14, Lx: S.Lx + 30, Ly: 44 }],
          [6.6, { w: 150, l: -15 }],
          [9.4, { x: 120, Lx: S.Lx + 150, Ly: 0, l: 20, p: 9, tw: 0.4, Su: -10, Sf: 12, w: -6, y: -120, Rr: -38, f: "shout" }],
          [12, { ...LOW, x: 132 }],
          [16, { w: -58, l: 34 }]
        ]
      }),
      // one hand, the whole body behind it: from behind his back, a half turn of steel
      H: B({
        st: 14,
        ac: 4,
        rc: 22,
        dmg: 104,
        hs: 25,
        bs: 17,
        push: 900,
        big: 1,
        keys: [
          [8, { x: -40, y: -130, l: -6, p: -6, tw: -0.95, Su: -150, Sf: 30, w: 190, Nk: 0, Nu: -40, Nf: 70, Lx: S.Lx - 20 }],
          [11.6, { l: -10, w: 198, tw: -1 }],
          [13, { Lx: S.Lx + 90, Ly: 60 }],
          [
            15.6,
            { x: 230, Lx: S.Lx + 300, Ly: 0, y: -170, l: 24, p: 14, tw: 0.75, Su: 12, Sf: 4, w: 14, Nu: -150, Nf: 30, Rr: -52, f: "shout" }
          ],
          [19, { x: 262, l: 36, tw: 1, Su: -46, Sf: 8, w: -62 }],
          [26, { w: -74, l: 38, x: 266 }]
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
        push: 900,
        keys: [
          [5, { x: 20, y: -40, l: 2, p: -4, tw: -0.2, Rk: 1, Rh: 6, Rn: 118, Rr: 20, Su: -60, Sf: 96, w: 100, Lx: S.Lx + 10 }],
          [8, { x: 70, y: -20, l: -20, p: -22, n: 2, tw: 0.4, Rh: 14, Rn: 4, Rr: 84, Rz: 1.06, f: "shout" }, "x"],
          [11.5, { l: -18 }],
          [15, { Rh: -8, Rn: 96, Rr: 30, l: 4, p: 0 }]
        ]
      }),
      cL: D({
        low: 1,
        st: 5,
        ac: 3,
        rc: 10,
        dmg: 30,
        hs: 14,
        bs: 10,
        keys: [
          [3, { Su: -50, Sf: 104, w: 20, l: 12 }],
          [5.6, { x: 46, l: 34, tw: 0.4, Su: -34, Sf: 12, w: -14, Lx: C.Lx + 40 }, "x"],
          [9, { l: 32 }]
        ]
      }),
      cM: D({
        low: 1,
        st: 8,
        ac: 4,
        rc: 16,
        dmg: 56,
        hs: 20,
        bs: 13,
        keys: [
          [5.4, { l: 4, tw: -0.7, Su: -130, Sf: 44, w: 196, Nk: 0, Nu: -50, Nf: 60 }],
          [9.6, { x: 90, l: 38, tw: 0.6, Su: -40, Sf: 6, w: -22, Lx: C.Lx + 80, Nu: -140, f: "shout" }],
          [12, { l: 42, tw: 0.9, Su: -62, w: -40 }],
          [16, { w: -46 }]
        ]
      }),
      // from under, both hands, up through the moon
      cH: D({
        up: 1,
        st: 9,
        ac: 5,
        rc: 26,
        dmg: 92,
        hs: 26,
        bs: 16,
        launch: -2150,
        big: 1,
        keys: [
          [6, { y: -380, l: 36, tw: -0.5, Su: -120, Sf: 34, w: -160, Lx: C.Lx + 20 }],
          [7.6, { w: -164 }],
          [11, { x: 80, y: -70, l: -2, p: -6, tw: 0.4, Su: 24, Sf: 12, w: 34, Lx: C.Lx + 40, Rr: -50, f: "shout" }],
          [14.5, { x: 96, y: 10, l: -20, p: -12, n: -16, Su: 82, Sf: 10, w: 104, Rr: -62 }],
          [21, { w: 114, y: -10 }]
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
          [5, { y: -400, l: 26, p: 10, Rk: 1, Rh: -70, Rn: 110, Rr: -10, Su: -70, w: 70 }],
          [9, { x: 60, y: -420, l: -8, p: -22, tw: 0.5, Rh: -22, Rn: 2, Rr: 62, Rz: 1.06, Su: -50, f: "shout" }, "x"],
          [13, { Rh: -20 }],
          [18, { Rh: -60, Rn: 90, Rr: 0 }]
        ]
      }),
      // over his guard: a leap of the shoulders, everything comes down
      fH: B({
        over: 1,
        st: 21,
        ac: 4,
        rc: 20,
        dmg: 88,
        hs: 24,
        bs: 15,
        big: 1,
        keys: [
          [10, { y: -20, l: -20, p: -10, n: 4, tw: -0.4, Su: 96, Sf: 66, w: 168, x: 30, Rr: -40 }],
          [17, { y: -8, l: -24, w: 176, x: 50 }],
          [19.4, { Lx: S.Lx + 160, Ly: 70, x: 110 }],
          [22, { x: 190, Lx: S.Lx + 230, Ly: 0, y: -150, l: 28, p: 14, tw: 0.4, Su: 0, Sf: 8, w: 0, Rr: -50, f: "shout" }],
          [24.5, { x: 206, y: -240, l: 46, Su: -52, Sf: 10, w: -58 }],
          [32, { w: -62 }]
        ]
      }),
      jL: J({
        st: 5,
        ac: 6,
        rc: 9,
        dmg: 32,
        hs: 17,
        bs: 11,
        keys: [
          [3, { Su: -30, Sf: 100, w: 90, l: 6 }],
          [6, { Su: -24, Sf: 14, w: -20, l: 24, tw: 0.4 }, "x"],
          [12, { w: -26 }]
        ]
      }),
      jM: J({
        st: 7,
        ac: 6,
        rc: 13,
        dmg: 56,
        hs: 20,
        bs: 13,
        keys: [
          [5, { ...HIGH, y: 0, l: -10 }],
          [9, { Su: -14, Sf: 12, w: -12, l: 24, tw: 0.5, Lh: -30, f: "shout" }],
          [13, { Su: -60, Sf: 18, w: -70, l: 36 }],
          [18, { w: -78 }]
        ]
      }),
      // both hands over his head, the point straight down
      jH: J({
        st: 10,
        ac: 7,
        rc: 15,
        dmg: 84,
        hs: 24,
        bs: 16,
        spike: 1,
        big: 1,
        keys: [
          [7, { Su: 108, Sf: 60, w: 182, l: -24, p: -10, n: 0, Lh: -70, Ln: 100, Rh: -120, Rn: 90 }],
          [8.6, { w: 190, l: -27 }],
          [12, { Su: -10, Sf: 8, w: -14, l: 34, p: 14, tw: 0.4, Lh: 0, Ln: 90, Rh: -60, Rn: 80, f: "shout" }],
          [16, { Su: -70, Sf: 14, w: -88, l: 50 }],
          [24, { w: -94 }]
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
          [3, { Lh: 6, Ln: 110, Rh: -30, Rn: 110, l: 6 }],
          [6.5, { Lh: -22, Ln: 0, Lr: 36, Lz: 1.05, Rh: -50, Rn: 118, l: -16, p: -14, Su: -60, Sf: 60, w: 120, f: "shout" }, "x"],
          [16, { Lh: -24 }]
        ]
      }),
      // Kazekiri: a cut that lets go of a wave
      ...three("sp1", s =>
        B({
          name: "Kazekiri",
          st: 13 - s,
          ac: 3,
          rc: 25,
          dmg: 0,
          noHit: 1,
          trace: "W",
          keys: [
            [8, { y: -140, l: 4, p: 0, tw: -1, Su: -140, Sf: 36, w: -168, Nk: 0, Nu: -46, Nf: 66, x: -20 }],
            [10.6 - s, { w: -174, tw: -1.05 }],
            [
              14 - s,
              { x: 80, Lx: S.Lx + 110, y: -150, l: 20, p: 10, tw: 0.7, Su: 20, Sf: 6, w: 24, Nu: -150, Nf: 24, Rr: -46, f: "shout" }
            ],
            [17 - s, { l: 6, tw: 1, Su: 62, Sf: 16, w: 108 }],
            [25, { w: 118, Su: 66 }]
          ],
          ev: [[14 - s, p => shoot(p, { kind: "wave", hi: s ? 0 : 1, v: 1500 + 500 * s, dmg: 66 + 8 * s, hs: 22, bs: 16, y: 620 })]]
        })
      ),
      // Shōryūzan: the rising dragon, he leaves the ground with his blade
      ...three("sp2", s =>
        B({
          name: "Shōryūzan",
          up: 1,
          st: 5,
          ac: 13,
          rc: 31 + 3 * s,
          dmg: 108 + 16 * s,
          hs: 30,
          bs: 18,
          launch: -2300,
          big: 1,
          inv: [0, 9 + 2 * s],
          jump: [5, -1900 - 180 * s, 330],
          cine: s === 2 ? "dragon" : 0,
          keys: [
            [3.4, { y: -330, l: 44, p: 18, tw: -0.6, Su: -124, Sf: 30, w: -168 }],
            [
              6,
              {
                x: 80,
                y: -40,
                l: 12,
                tw: 0.2,
                Su: -20,
                Sf: 10,
                w: -20,
                Lk: 1,
                Rk: 1,
                Lh: -60,
                Ln: 40,
                Rh: -100,
                Rn: 12,
                Rr: -60,
                Lr: -40,
                f: "shout"
              }
            ],
            [10, { x: 130, y: 0, l: -18, p: -12, n: -20, tw: 0.6, Su: 78, Sf: 6, w: 92, Lh: -20, Ln: 110, Rh: -104, Rn: 8 }],
            [14, { Su: 104, w: 150, tw: 0.3 }],
            [24, { l: -6, w: 166, Lh: -40, Ln: 80, Rh: -96, Rn: 40 }],
            [36, { Lh: -70, Ln: 26, Rh: -98, Rn: 30, l: 14, w: 90, Su: 10, Sf: 60 }]
          ]
        })
      ),
      // Hayate: gone, and behind him, the blade already low
      ...three("sp3", s =>
        B({
          name: "Hayate",
          through: 1,
          ghost: 1,
          st: 15 - s,
          ac: 5,
          rc: 24,
          dmg: 92 + 12 * s,
          hs: 26,
          bs: 16,
          kd: 1,
          big: 1,
          cine: s === 2 ? "hayate" : 0,
          keys: [
            [
              9 - s,
              {
                y: -230,
                l: 44,
                p: 26,
                n: -14,
                tw: -0.7,
                Su: -116,
                Sf: 58,
                w: -176,
                Nk: 0,
                Nu: -60,
                Nf: 60,
                Lx: S.Lx + 60,
                Rx: S.Rx - 60,
                Rr: -46,
                x: -20
              }
            ],
            [13.4 - s, { x: -34, y: -240 }],
            [
              16.6 - s,
              {
                x: 700,
                y: -200,
                l: 46,
                p: 28,
                Su: -10,
                Sf: 6,
                w: 4,
                tw: 0.5,
                Lk: 1,
                Lh: -24,
                Ln: 36,
                Rk: 1,
                Rh: -140,
                Rn: 14,
                Rr: -80,
                f: "shout"
              }
            ],
            [
              20 - s,
              {
                x: 1150 + 150 * s,
                y: -230,
                l: 34,
                p: 16,
                tw: 1,
                Su: -60,
                Sf: 4,
                w: -150,
                Lk: 0,
                Rk: 0,
                Lx: S.Lx + 1290 + 150 * s,
                Rx: S.Rx + 1040 + 150 * s,
                Rr: -50,
                Nu: -150
              }
            ],
            [31, { w: -158, l: 30, x: 1170 + 150 * s }]
          ]
        })
      ),
      ...three("sp4", s =>
        waits(
          F,
          "Kaeshi",
          { y: -120, l: -4, p: 2, tw: -0.5, Su: -84, Sf: 100, w: 150, Lx: S.Lx + 20, Rx: S.Rx - 20, f: "closed" },
          { cdmg: 124 + 20 * s, staged: "kaeshi" }
        )
      ),
      super: B({
        name: "",
        rank: 5,
        super: 1,
        ghost: 1,
        st: 7,
        ac: 9,
        rc: 36,
        dmg: 60,
        hs: 40,
        bs: 24,
        big: 1,
        inv: [0, 12],
        keys: [
          [4, { y: -220, l: 44, p: 24, tw: -0.8, Su: -140, Sf: 30, w: -176, Nk: 0, Nu: -50, Nf: 60, x: -20 }],
          [7.6, { x: 500, y: -190, l: 38, tw: 0.4, Su: 0, Sf: 4, w: 6, Lk: 1, Lh: -20, Ln: 40, Rk: 1, Rh: -138, Rn: 14, f: "shout" }],
          [14, { x: 1200, Lk: 0, Rk: 0, Lx: S.Lx + 1320, Rx: S.Rx + 1110, tw: 1, Su: -52, w: -60 }]
        ]
      }),
      // the blade put away: the click opens the cuts he left in the air
      noto_: B({
        noHit: 1,
        rank: 3,
        st: 22,
        ac: 2,
        rc: 16,
        dmg: 0,
        ev: [
          [
            22,
            p => {
              SND.steel(1.2);
              SND.bell();
              P_("flare", p.x - p.f * 60, F0 - 640, 0.2, 60, 260, { e: 0.4 });
              p.k.open = 0.5;
              p.k.wave = (p.k.cuts || []).slice();
            }
          ]
        ],
        keys: [
          [5, { y: -40, Nk: 0, Na: 1, Su: -40, Sf: 30, w: 60, l: 4, tw: 0 }],
          [11, { Su: -66, Sf: 86, w: 142, l: 8 }],
          [20, { Su: -104, Sf: 70, w: 140, l: 14, n: 10 }],
          [21, { vis: 0, Sk: 1 }, "x"],
          [26, { l: 12 }],
          [29, { vis: 1, Sk: 0, Na: 0.4, Su: -60, w: 60 }]
        ]
      }),
      jS: J({
        name: "Rakuyō",
        rank: 4,
        dive: 1,
        ghost: 1,
        st: 9,
        ac: 34,
        rc: 8,
        dmg: 80,
        hs: 26,
        bs: 15,
        big: 1,
        kd: 1,
        ev: DIVE,
        keys: [
          [6, { ...F.BALL, Su: 100, Sf: 60, w: 176, l: -10, n: 0 }],
          [10, { l: 58, p: 40, n: -20, Su: -40, Sf: 10, w: -46, Lh: -60, Ln: 60, Rh: -150, Rn: 10, Rr: -90, Lr: -60, f: "shout" }, "x"],
          [43, {}]
        ]
      })
    };
  }
};
