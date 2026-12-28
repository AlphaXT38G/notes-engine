// ── The staged moves: a camera, a slower time, a list of [image, what happens] ──
// A scene takes both fighters away from their players for a moment: a throw, the stronger form of a special move once it has
// landed (`cine` of the move), a super, the rush that follows a perfect dodge, the final blow. A fighter's own are in his file
// (`scenes`), the shared ones here: { len, steps(o,p,v) -> [[image, (p,v,hurt) => ...]], each(p,v,t), beats }.
Object.assign(SND, {
  boom(k = 1) {
    tone(64, 1.1, 0.9 * k, 0, 30);
    noise(0.5, 240, "lowpass", 0.8 * k, 0, 0.8, 2);
    noise(0.12, 1800, "bandpass", 0.3 * k);
  },
  slowIn() {
    tone(520, 1.1, 0.16, 0, 70);
    noise(1, 900, "bandpass", 0.22, 0, 0.6, 1);
  },
  slowOut() {
    tone(90, 0.35, 0.2, 0, 620);
    noise(0.3, 1700, "bandpass", 0.25, 0, 0.7, 0.6);
  },
  fist(k = 1) {
    noise(0.07, 1500, "lowpass", 0.8 * k, 0, 0.8, 2);
    tone(120, 0.16, 0.5 * k, 0, 48);
  },
  chain(k = 1) {
    for (let i = 0; i < 5; i++) noise(0.03, 4200 + i * 500, "bandpass", 0.22 * k, i * 0.028, 3, 2);
  },
  fire(k = 1) {
    noise(0.7, 620, "lowpass", 0.5 * k, 0, 0.7, 1.4);
  },
  gong() {
    tone(110, 3.2, 0.5, 0, 104);
    tone(277, 2.6, 0.16);
    tone(415, 2, 0.09);
    tone(660, 1.4, 0.05);
    noise(0.05, 900, "bandpass", 0.4);
  },
  beep(f = 880, l = 0.07, k = 1) {
    tone(f, l, 0.14 * k, 0, f, "square");
  },
  star(i = 0) {
    tone(1047 * Math.pow(1.122, i), 0.35, 0.13);
    tone(1568 * Math.pow(1.122, i), 0.3, 0.07);
  }
});
// ── what a scene can ask for ──
// the camera: on whom (a fighter, both of them, a place), at what height, how many pixels of the room from top to bottom, how fast, how tilted
const look_ = (who, y = 760, vh = 1900, k = 10, roll = 0) => {
  if (scene_) scene_.look = { who, y, vh, k, roll };
};
// behind them: 'void', 'speed' (streaks along the way), 'burst' (streaks from the middle), 'moon', 'lcd', 'sea', 'garden' (stages.js)
// lines: the colour of his speed lines and rays, when his own art asks for another
const stage_ = (k, rgb, a = 1) => {
  if (scene_) scene_.bg = { k, rgb: scene_.p.c.lines && (k === "speed" || k === "burst") ? scene_.p.c.lines : rgb, a, t0: scene_.t };
};
// the one blow everything was for: an impact image, the shock, the explosion
const crash_ = (p, x, y, k = 1, o = {}) => {
  if (p.c.manga) return mgCrash(p, x, y, k, o);
  impact(o.n || 6, o.rgb || p.c.glow);
  fxBoom(x, y, k, o.glow || p.c.glow, o);
  shk = Math.max(shk, 26 * k);
  hs = Math.max(hs, o.hs === undefined ? 16 : o.hs);
  SND.boom(k);
};
const slow_ = (sec, k) => {
  slowF = Math.max(slowF, sec);
  slowK = k;
};
// where the blow meets him: at the height of what strikes, on his near side
const meet = (p, v) => {
  const m = p.shown,
    c = m && p.b ? at2(p, p.b, strikeAt(p.b, [].concat(m.hit)[0], p.c.weapon)) : [v.x, F0 - 820 * scaleOf(v)];
  return [v.x - p.f * rnd(-10, 70), cl(c[1], F0 + v.y - 1250 * scaleOf(v), F0 + v.y - 150)];
};
// one blow of a scene, landing at image T: he is put where it reaches. o: dmg, d (how far from him), lead (images of wind-up shown), v (his reaction), side -1: from behind him
const cut_ = (T, key, o = {}) => {
  const lead = o.lead === undefined ? 6 : o.lead;
  return [
    [
      T - lead,
      (p, v) => {
        const m = p.c.mv[key];
        if (o.side) p.f = (o.side < 0 ? -1 : 1) * scene_.f0;
        act(p, key, o.bl === undefined ? 2 : o.bl);
        jumpTo(p, Math.max(0, m.st - lead));
        p.x = v.x - p.f * ((o.d || Math.max(320, m.reach - 190)) - p.lastX * p.c.size);
        p.y = o.y === undefined ? p.y : o.y;
        if (o.ghost !== 0) p.gT = 0.2;
        SND.swish(0.7);
      }
    ],
    [
      T,
      (p, v, k) => {
        const [x, y] = meet(p, v);
        if (o.dmg) k(o.dmg);
        else v.flash = 1;
        hs = Math.max(hs, o.hs === undefined ? 4 : o.hs);
        shk = Math.max(shk, o.shk || 8);
        v.f = -p.f;
        if (o.v !== 0) act(v, o.v || (y > F0 - 700 ? "hitL" : "hitH"), 1);
        bang(p, x, y, o.big ? 1.7 : 1, m_(p, key));
        if (o.fx) o.fx(p, v, x, y);
      }
    ]
  ];
};
// a towards b, by k of the way at each of the 120 steps of a second, whatever the screen's own pace (f: the step, in images)
const glide_ = (a, b, k, f) => a + (b - a) * (1 - Math.pow(1 - k, 2 * f));
const m_ = (p, k) => p.c.mv[k] || {};
const steps_ = (...L) => [].concat(...L.map(s => (typeof s[0] === "number" ? [s] : s))).sort((a, b) => a[0] - b[0]);
// ── blows in rhythm: a ring closes, the key pressed on it makes the blow stronger ──
// D.beats: the images where a ring closes. grade: 2 on it, 1 near it
const press_ = c => {
  const B = scene_ && scene_.beats;
  if (!B) return;
  let k = -1,
    best = 9.5;
  for (let i = 0; i < B.length; i++)
    if (!B[i].got) {
      const e = Math.abs(scene_.t - B[i].t);
      if (e < best) {
        best = e;
        k = i;
      }
    }
  if (k < 0) return;
  const b = B[k],
    { p, v } = scene_;
  b.got = best <= 4 ? 2 : 1;
  if (b.got === 2) scene_.stars++;
  const x = v.x,
    y = F0 + v.y - 820 * scaleOf(v);
  SND.star(b.got === 2 ? scene_.stars : 0);
  ring(x, y, b.got === 2 ? 620 : 360, mgWorld() ? mgBeat(b.got === 2) : b.got === 2 ? "255,224,130" : "190,225,255", 0.35);
  if (b.got === 2) {
    spk(x, y, 14, 1500, "hot", 200);
    say4(p, "Perfect " + scene_.stars, "good");
  }
  const n = (b.got === 2 ? 26 : 9) * (scene_.D.k || 1);
  scene_.extra += n;
  p.combo++;
  hurt(p, v, n, 1);
  v.hp = Math.max(0, v.hp); // the scene's end says that he has lost
  UI.combo(p);
};
const SCENES = {
  // the throw all of them know: over the hip, onto the back
  throw: {
    len: 62,
    steps: o => [
      [
        0,
        (p, v) => {
          act(p, "hurl", 2);
          act(v, "held", 2);
          v.f = -p.f;
          look_("mid", 760, 1900, 9);
        }
      ],
      [
        1,
        (p, v) => {
          p.x = v.x - p.f * 430;
        }
      ],
      [
        14,
        (p, v) => {
          act(v, "fly", 3);
          SND.swish();
        }
      ],
      [
        27,
        (p, v, k) => {
          v.y = 0;
          act(v, "fall", 2);
          v.s = 6;
          quake(p, -560, 18);
          k(o.dmg);
        }
      ],
      [44, () => {}]
    ],
    each: (p, v, t) => {
      if (t > 6 && t <= 27) {
        const a = (t - 6) / 21;
        v.x = p.x + p.f * (430 * Math.cos(a * Math.PI) - 130 * a);
        v.y = -Math.sin(a * Math.PI) * 620 - 60 * (1 - a);
      }
    }
  },
  // after a perfect dodge: the other one hangs in slow time, and every blow has its moment
  flurry: {
    k: 1,
    len: 200,
    steps(o, p, v) {
      const R = p.c.rush || {},
        K = R.keys || ["L", "M", "cM", "L", "K", "H"],
        g = R.gap || 17,
        T = K.map((_, i) => 18 + i * g),
        end = T[T.length - 1] + (R.wait || 26),
        fin = R.end || "cH";
      this.beats = [...T, end];
      this.len = end + 70;
      return steps_(
        [
          0,
          (p, v) => {
            p.flurry = 0;
            v.ts = 9;
            v.tk = 0.3;
            act(p, "dash", 2);
            p.gT = 0.3;
            SND.slowOut();
            look_("mid", 780, 1650, 8);
            say4(p, "Flurry", "good");
          }
        ],
        ...K.map((k, i) => cut_(T[i], k, { dmg: 13, hs: 2, shk: 5, lead: Math.min(7, g - 5), v: i % 2 ? "hitL" : "hitH" })),
        [
          end - 22,
          (p, v) => {
            act(p, "stand", 5);
            p.x = v.x - p.f * Math.max(420, m_(p, fin).reach - 190);
            look_("mid", 820, 1450, 6);
          }
        ],
        cut_(end, fin, {
          dmg: 46,
          hs: 14,
          shk: 24,
          lead: 12,
          v: "fly",
          big: 1,
          fx: (p, v, x, y) => {
            v.tk = 1;
            const all = scene_.beats.every((b, i) => b.got === 2 || i === scene_.beats.length - 1);
            v.y = -4;
            v.vy = -1900;
            v.vx = p.f * 760;
            look_("mid", 1000, 2600, 8);
            SND.boom(0.8);
            line_(x, y, -0.7 * p.f, 2, p.c.glow, 0.5);
            ring(x, y, 900, p.c.glow, 0.5);
            washIt("255,255,255", 0.4);
            if (all) {
              scene_.flawless = true;
            }
          }
        }),
        [
          end + 9,
          (p, v, k) => {
            if (scene_.stars >= scene_.beats.length) {
              k(60);
              say4(p, "Flawless", "good");
              kanji("極", "#ffe49a", 700);
              SND.gong();
              spk(v.x, F0 + v.y - 600, 60, 2200, "petal", 500, 300);
            }
          }
        ]
      );
    },
    each: (p, v, t, f) => {
      if (t < 11) {
        const d = Math.max(320, m_(p, ((p.c.rush && p.c.rush.keys) || ["L"])[0]).reach - 190),
          to = v.x - p.f * d;
        p.x = glide_(p.x, to, 0.3, f);
      }
    }
  },
  // the final blow: ink on paper, two silhouettes, one stroke at the neck. Nothing moves; then the head leaves, and the eye goes with it
  finish: {
    len: 310,
    steps: () => [
      [
        0,
        (p, v) => {
          const Z = p.c.last;
          ink = 1;
          dim = dimT = 0;
          v.f = -p.f;
          p.x = v.x - p.f * (Z.from || 1250);
          if (Math.abs(p.x) > ARENA) {
            v.x -= p.x - Math.sign(p.x) * ARENA;
            p.x = Math.sign(p.x) * ARENA;
          }
          act(v, "stun", 6);
          act(p, "stand", 6);
          look_("mid", 820, 2300, 11);
          SND.wind();
          SND.drum(0.8);
        }
      ],
      [26, () => look_("mid", 860, 1950, 2.6)],
      [
        58,
        p => {
          const Z = p.c.last;
          act(p, Z.move, 4);
          jumpTo(p, Math.max(0, p.anim.hitAt - 12));
          SND.swish(1.3);
        }
      ],
      [
        70,
        (p, v) => {
          const Z = p.c.last;
          if (Z.to !== undefined) p.x = v.x + p.f * Z.to;
          p.gT = 0.3;
          const an = cl(Z.line * 0.42, -0.42, 0.3) * p.f,
            N = (scene_.N = at2(v, v.b, ap(v.b.HEAD, ...v.body.look.R.joints.neck)));
          line_(N[0], N[1], an, 5.5, "211,18,43", 0.62);
          line_(N[0], N[1], an, 5, "255,255,255", 0.25);
          washIt("211,18,43", 0.35);
          hs = 16;
          SND.steel(1.5);
          SND.drum(1);
          shk = 18;
          look_("mid", F0 - N[1] - 110, 1750, 26, 0.03 * p.f);
          if (Z.quake) {
            p.y = 0;
            quake(p, Z.quake, 40);
          }
        }
      ],
      [
        84,
        (p, v) => {
          look_({ x: v.x - p.f * 120 }, F0 - scene_.N[1] - 60, 1250, 7, 0.03 * p.f);
        }
      ],
      [
        100,
        (p, v) => {
          const o = v.body,
            [cx, cy, an] = headAt(o),
            c = at2(v, v.b, [cx, cy]),
            z = v.c.size,
            x = v.x + v.f * z * (555 - cx),
            y = v.y + F0 + (cy - F0) * z;
          o.cutAt = { x, y, a: 0, a0: an };
          scene_.H = { o: o.cutAt, x, vx: p.f * 330, vy: -2500, va: p.f * 5.4, t: 100, r: 125 * z, n: 0 };
          kit_(v, "headless", scene_.H);
          SND.flesh();
          SND.steel(0.7);
          SND.boom(0.5);
          shk = 14;
          spk(scene_.N[0], scene_.N[1], 70, 2300, "petal", 900, 320);
          spk(scene_.N[0], scene_.N[1], 34, 1500, "ink", 900, 500);
          look_(scene_.H, () => F0 - scene_.H.o.y, 1500, 10, -0.04 * p.f);
        }
      ],
      // the giant waits until it has landed to raise his club: it would cross the head's way
      [108, p => (p.c.G.heavy ? act(p, "stand", 18) : act(p, p.c.saya ? "noto" : "win", 10))],
      [
        172,
        p => {
          if (p.c.G.heavy) act(p, "win", 12);
        }
      ],
      [128, (p, v) => act(v, "lose", 12)],
      [
        168,
        p => {
          kanji(p.c.kanji, "#d3122b", 1500);
          SND.drum(1.4);
          SND.bell();
        }
      ],
      [206, (p, v) => (p.c.G.heavy || v.c.G.heavy ? look_("mid", 930, 2900, 5) : look_("mid", 700, 2350, 5))],
      [300, () => {}]
    ],
    each: (p, v, t, f) => {
      const Z = p.c.last,
        H = scene_.H;
      if (Z.leap && t > 58 && t < 70) {
        const a = (t - 58) / 12;
        p.y = -Z.leap * Math.sin(a * Math.PI);
        p.x = glide_(p.x, v.x - p.f * (Z.at || 560), 0.25, f);
      }
      // back: he draws away from the one he struck, whose head must be alone before the sun
      if (Z.back && t > 82 && t < 112) p.x = glide_(p.x, v.x - p.f * Z.back, 0.06, f);
      if (!H) return;
      // slow while it hangs before the sun, then it falls, bounces, rolls and stays there
      const d = (Math.min(2, t - H.t) / 60) * (t < 158 ? 0.6 : 1.15),
        o = H.o;
      H.t = t;
      if (!H.still) {
        H.vy += 4300 * d;
        o.x += H.vx * d;
        o.y += H.vy * d;
        o.a += H.va * d;
        const lo = F0 + 30 - H.r;
        if (o.y > lo) {
          o.y = lo;
          if (H.vy > 260) {
            H.vy *= -0.36;
            H.vx *= 0.72;
            SND.step();
            SND.drum(0.5 / (1 + H.n));
            shk = Math.max(shk, 13 / (1 + H.n));
            smoke_(o.x, F0 - 10, 5, 900, { flat: 1 });
            spk(o.x, F0 - 40, (12 / (1 + H.n)) | 0, 900, "petal", 420, 160);
            H.n++;
          } else {
            H.vy = 0;
            H.vx *= Math.exp(-d * 2.1);
          }
          H.va = (H.vx / H.r) * 1.1;
          if (Math.abs(H.vx) < 14 && !H.vy) H.still = true;
        }
        o.x = cl(o.x, -ARENA - 300, ARENA + 300);
        H.x = o.x;
      }
      // petals and ink rise from the neck, less and less
      if (t < 176 && Math.random() < 1.1 - (t - 100) / 76) {
        const N = at2(v, v.b, ap(v.b.CHEST, ...v.body.look.R.joints.neck));
        spk(N[0], N[1], 2, 1100 * (1.3 - (t - 100) / 90), "petal", 700, 60);
        if (Math.random() < 0.6) spk(N[0], N[1], 1, 520, "ink", 1100 - (t - 100) * 9, 60);
      }
    }
  }
};
const startScene = (p, name, o = {}) => {
  const v = other(p),
    D = (p.c.scenes && p.c.scenes[name]) || SCENES[name];
  if (!D) return;
  // still ice as it begins: it breaks first
  if (v.iced > 0 && name !== "finish") {
    shatter(p, v, { rank: 3 });
    v.hp = Math.max(1, v.hp);
  }
  scene_ = { p, v, name, D, t: 0, i: 0, f0: p.f, steps: [], each: D.each, o, stars: 0, extra: 0 };
  p.flurry = v.flurry = 0;
  // what he was at (his image stopped, his chain out) ends here
  p.still = v.still = false;
  kit_(v, "hurt");
  p.ts = v.ts = 0;
  p.st = v.st = "scene";
  p.mv = v.mv = null;
  p.vx = v.vx = p.push = v.push = 0;
  p.lock = null;
  forget(p, v);
  p.on = v.on = true;
  if (name === "throw" || name === "finish" || name === "flurry") p.y = 0;
  p.combo = Math.max(p.combo, 1);
  scene_.steps = D.steps(o, p, v).sort((a, b) => a[0] - b[0]);
  scene_.len = D.len;
  scene_.beats = D.beats ? D.beats.map(t => ({ t, got: 0 })) : null;
  if (o.name) UI.move(p, o.name);
};
const stepScene = f => {
  const c = scene_,
    { p, v } = c;
  c.t += f;
  const dm = n => {
    p.combo++;
    hurt(p, v, n, 1);
    UI.combo(p);
    if (v.hp <= 0 && c.name !== "finish") v.hp = 0;
    /* many small blows: he flickers, he is never white all along */ v.flash = n < 15 ? ((c.fl = (c.fl || 0) + 1) & 1 ? 0.55 : 0) : 1;
  };
  // the computer keeps the beat too, more or less
  if (c.beats && (p !== me || window.BOT))
    for (const b of c.beats)
      if (!b.ai && c.t >= b.t - 3) {
        b.ai = 1;
        if (Math.random() < [0.15, 0.4, 0.7][level]) press_();
      }
  mgExtras(c);
  while (c.i < c.steps.length && c.steps[c.i][0] <= c.t) {
    c.steps[c.i][1](p, v, dm);
    c.i++;
  }
  if (c.each) c.each(p, v, c.t, f);
  // (the computer gets away too; not the dummy of the training, nor one a check plays)
  if (c.name === "throw" && !c.ai && c.t >= 7 && (v === me ? window.BOT : mode !== "train" && !window.BOT2)) {
    c.ai = 1;
    if (Math.random() < [0.05, 0.25, 0.45][level]) return freed();
  }
  if (c.t >= c.len || (c.name !== "finish" && c.i >= c.steps.length && v.fell && c.t > c.steps[c.steps.length - 1][0] + 30)) {
    scene_ = null;
    dimT = 0;
    if (c.name !== "finish") ink = 0;
    p.y = 0;
    p.ts = v.ts = 0;
    v.fell = false;
    setSt(p, "idle", "stand", 10);
    p.f = v.x > p.x ? 1 : -1;
    if (c.name === "finish") {
      phase = "ko";
      pt = 1.2;
      p.wins++;
      UI.marks();
      v.st = "lose";
      p.st = "win";
      act(p, "win", 14);
      return;
    }
    v.y = 0;
    v.vy = v.vx = 0;
    if (v.hp <= 0) {
      v.st = "down";
      v.po = "lie";
      play_(v, v.c.po.lie, 4);
      v.stT = 0;
      endRound(p, v, {}, false);
      return;
    }
    v.st = "down";
    v.stT = 0;
    if (v.po !== "lie") {
      v.po = "lie";
      play_(v, v.c.po.lie, 5);
    }
    endCombo(p);
  }
};
const cineStart = p => {
  cine = { p, t: 0 };
  dim = 0.9;
  SND.bell();
  SND.drum(1);
  SND.boom(0.6);
  kanji(p.c.kanji, "rgb(" + p.c.glow + ")", 800);
  UI.super(p);
  p.aura = 1.3;
  if (p.c.manga && p.b) return mgOpening(p);
  const x = p.x,
    y = F0 - 780 * scaleOf(p);
  fxCharge(x, y, 60, p.c.glow, 0.42, 1);
  P_("burst", x, y - 200, 0.5, 500, 1500, { rgb: p.c.glow, al: 0.5, back: 1, e: 0.4 });
  // the eye catches the light: his face stays clear
  if (p.b) {
    const J = p.body.look.R.joints,
      e = at2(p, p.b, ap(p.b.HEAD, J.neck[0] - 34, J.neck[1] - (p.c.eye || 118)));
    P_("flare", e[0], e[1], 0.24, 40, 210, { w8: 0.14, e: 0.4 });
    P_("leaf", e[0], e[1], 0.26, 60, 620, { w8: 0.14, e: 0.35, rgb: p.c.glow });
  }
  wave_(x, y, 0.9, 0.7);
  jolt_(x, y, 0.7);
  smoke_(x, F0 - 10, 14, 1700, { flat: 1, s: 140 });
};
