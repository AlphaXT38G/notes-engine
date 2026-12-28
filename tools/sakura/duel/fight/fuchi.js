// ── 淵 Fuchi: the old wrestler of the deep pool. Low, wide, slow to walk, terribly fast on two steps; nothing in his hands ──
// His own rule: the water he carries in the dish on his skull (`p.k.w`, three thirds). His water skills (sp1, sp2, sp4) take one, a fall
// spills one; empty, he is slower and hits less hard. What he pours out stays on the ground as a puddle: crouched in it, he fills up again.
const POOL_ = "120,226,214";
// the colours of his water: its light, its body, its depth, its line (his own art has others: arts.js)
const wet_ = i => CH.fuchi.wet[i];
// drops thrown from a point
const drops_ = (x, y, n, v, o = {}) => {
  for (let i = 0; i < n; i++) {
    const a = o.an === undefined ? rnd(0, TAU) : o.an + rnd(-1, 1) * (o.sp || 0.5),
      s = v * rnd(0.25, 1.1);
    P_("splash", x + rnd(-1, 1) * (o.w || 30), y + rnd(-20, 20), rnd(0.35, 0.95), rnd(9, 30) * (o.s || 1), 4, {
      add: 0,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s - (o.up || 0),
      g: o.g || 3400,
      run: 0.028,
      asp: 0.72,
      fade: 4,
      back: o.back,
      w8: o.w8 ? rnd(0, o.w8) : 0,
      rgb: wet_([0, 1, 1, 0, 2][i % 5]),
      floor: 5
    });
  }
};
// water struck on the ground: a crown, a ring that runs away on it
const crown_ = (x, k = 1) => {
  for (const d of [-1, 1])
    drops_(x + d * 60 * k, F0 - 20, (13 * k) | 0, 1500 * Math.sqrt(k), { an: -Math.PI / 2 + d * 0.62, sp: 0.45, w: 90 * k, s: k });
  P_("shock", x, F0 + 4, 0.55, 90 * k, 760 * k, { flat: 0.17, rgb: wet_(0), al: 0.75, e: 0.4, back: 1 });
  SND.water(k);
};
Object.assign(SND, {
  water(k = 1) {
    noise(0.38, 1500, "lowpass", 0.5 * k, 0, 0.7, 2);
    noise(0.22, 3400, "bandpass", 0.22 * k, 0.03, 0.8, 1.6);
    tone(150, 0.2, 0.18 * k, 0, 70);
  },
  drip(k = 1) {
    tone(620, 0.09, 0.09 * k, 0, 1180);
    tone(900, 0.07, 0.05 * k, 0.07, 1500);
  }
});
// ── what his water looks like ──
// a puddle on the ground at x, r times the usual: his depth, the sky in it, rings that run
const poolDraw = (g, x, r, t, al) => {
  if (r < 0.03 || al < 0.01) return;
  const W = 350 * r,
    shape = (k, dy, w) => {
      g.beginPath();
      for (let i = 0; i <= 28; i++) {
        const a = (i / 28) * TAU,
          q = W * k * (1 + 0.07 * Math.sin(a * 3 + x) + 0.05 * Math.sin(a * 5 + t * 1.3 + w));
        g.lineTo(Math.cos(a) * q, Math.sin(a) * q + dy);
      }
      g.closePath();
    };
  g.save();
  g.translate(x, F0 + 20);
  g.scale(1, 0.125);
  g.globalAlpha = 0.9 * al;
  shape(1, 0, 0);
  g.fillStyle = `rgb(${wet_(2)})`;
  g.fill();
  g.lineWidth = 9;
  g.strokeStyle = `rgb(${wet_(3)})`;
  g.stroke();
  g.globalAlpha = 0.75 * al;
  shape(0.74, -W * 0.12, 2);
  g.fillStyle = `rgb(${wet_(1)})`;
  g.fill();
  shape(0.6, W * 0.1, 4);
  g.fillStyle = `rgb(${wet_(2)})`;
  g.fill();
  g.strokeStyle = `rgb(${wet_(0)})`;
  for (let i = 0; i < 2; i++) {
    const u = (t * 0.55 + i * 0.5) % 1;
    g.globalAlpha = al * (1 - u) * 0.8;
    g.lineWidth = 8;
    g.beginPath();
    g.ellipse(0, 0, W * (0.2 + 0.7 * u), W * (0.2 + 0.7 * u), 0, 0, TAU);
    g.stroke();
  }
  g.restore();
};
// an eddy: the drawing of his sheet, and its arms that turn
const eddyDraw = (g, x, z, t, al) => {
  if (z < 0.03 || al < 0.01) return;
  extra_("fuchi", g, "whirl", x, F0 + 12, z * (1 + 0.03 * Math.sin(t * 17)), 0, al, Math.floor(t * 9) & 1 ? 1 : -1);
  g.save();
  g.translate(x, F0 + 10);
  g.scale(z, z * 0.27);
  g.rotate(t * 11);
  g.lineCap = "round";
  for (let i = 0; i < 5; i++) {
    g.rotate(TAU / 5);
    g.strokeStyle = `rgba(${wet_(i % 2 ? 1 : 0)},${0.9 * al})`;
    g.lineWidth = 15;
    g.beginPath();
    for (let j = 0; j <= 9; j++) {
      const u = j / 9,
        r = 40 + 225 * u;
      g.lineTo(Math.cos(u * 2.3) * r, Math.sin(u * 2.3) * r);
    }
    g.stroke();
  }
  g.restore();
};
// a body of water thrown up at x, from `lo` up to `hi`, w wide: a waterfall that goes up. Bands of light and dark run along it, as in the
// old prints; its head breaks outwards, and here and there a crest leaves its side
const FALL_ = [0, 2, 1, 0, 3, 1, 0, 2, 0, 1, 3, 0, 1, 2, 0];
const pillarDraw = (g, x, lo, hi, w, t, al) => {
  const h = lo - hi;
  if (h < 20 || al < 0.01) return;
  const n = 16,
    half = u => w * (0.25 + 0.2 * Math.pow(1 - u, 4) + 0.17 * u * u * u) * (1 + 0.035 * Math.sin(u * 11 - t * 21)),
    mid = u => x + w * 0.05 * Math.sin(u * 5 - t * 9),
    Y = u => lo - (h - w * 0.2) * u,
    // the band between a and b of its width, thinner where the current thins it
    band = (a, b, k) => {
      g.beginPath();
      for (let i = 0; i <= n; i++) g.lineTo(mid(i / n) + half(i / n) * a, Y(i / n));
      for (let i = n; i >= 0; i--) {
        const u = i / n;
        g.lineTo(mid(u) + half(u) * (k === undefined ? b : lerp(a, b, 0.62 + 0.38 * Math.sin(u * 8 - t * 19 + k * 2.3))), Y(u));
      }
      g.closePath();
    },
    small = Math.min(1, h / (w * 1.3)),
    crest = (dx, u, z, d, ro_, a = 1) =>
      extra_("fuchi", g, "wave", mid(cl(u)) + dx, Y(u) - 90 * z * small, ((z * w) / 620) * (0.5 + 0.5 * small), d * ro_, al * a, -d);
  g.save();
  g.globalAlpha = al;
  g.lineJoin = g.lineCap = "round";
  band(-1, 1);
  g.lineWidth = 12;
  g.strokeStyle = `rgb(${wet_(3)})`;
  g.stroke();
  g.fillStyle = `rgb(${wet_(2)})`;
  g.fill();
  const N = FALL_.length;
  for (let i = 0; i < N; i++) {
    const a = ((i + 0.1) / N) * 2 - 1;
    band(a, a + (i % 3 ? 1.7 : 1.1) / N, i);
    g.fillStyle = `rgb(${wet_(FALL_[i])})`;
    g.fill();
  }
  // crests at its sides, never two at the same height
  for (const [d, u0, z, v] of [
    [-1, 0.1, 0.5, 0.5],
    [1, 0.42, 0.42, 0.62],
    [-1, 0.63, 0.36, 0.5],
    [1, 0.86, 0.46, 0.56]
  ]) {
    const u = (u0 + (t * v * 900) / Math.max(900, h)) % 1;
    crest(d * half(u) * 0.95, u, z * Math.min(1, u * 5) * (1 - 0.3 * u), d, 0.15, cl((1 - u) * 6));
  }
  // its head, then its foot
  for (const [d, dx, dy, z, r_] of [
    [-1, 0.2, 0.03, 0.66, -0.12],
    [1, 0.24, 0.02, 0.72, -0.1],
    [-1, 0.52, -0.05, 0.6, 0.34],
    [1, 0.56, -0.03, 0.54, 0.4],
    [-1, 0.02, 0.05, 0.5, 0.05]
  ])
    crest(d * dx * w, 1 + ((dy + 0.02 * Math.sin(t * 13 + dx * 20)) * w) / h, z, d, r_);
  for (const [d, dx, z] of [
    [-1, 0.44, 0.58],
    [1, 0.4, 0.66],
    [1, 0.7, 0.36],
    [-1, 0.74, 0.4],
    [-1, 0.08, 0.36]
  ])
    extra_(
      "fuchi",
      g,
      "wave",
      x + d * dx * w,
      lo - ((230 * z * w) / 620) * (0.94 + 0.06 * Math.sin(t * 15 + dx * 30)),
      (z * w) / 620,
      0,
      al,
      -d
    );
  g.restore();
};
// the same, for a while: up in a sixth of a second, then it falls back. o: h its height, w, x, life (to: the image of the scene where it is gone)
const pillar_ = o => {
  const l = o.to ? 9 : o.life || 0.7;
  stand_({
    ...o,
    life: l,
    draw(g, q, u) {
      const up = 1 - Math.pow(1 - cl(q.t / 0.15), 3),
        down = q.to ? cl((q.to - (scene_ ? scene_.t : q.to)) / 15) : cl(u / 0.45);
      pillarDraw(g, q.x, F0 + 26, F0 + 26 - q.h * up * (0.12 + 0.88 * Math.sqrt(down)), q.w * (0.55 + 0.45 * down), clk, cl(u * 7));
    },
    step(q, d) {
      if (q.to && (!scene_ || scene_.t >= q.to)) q.t = l;
      if (q.t < l * 0.7 && Math.random() < d * 50) drops_(q.x, F0 - q.h * rnd(0.6, 1), 2, 1100, { up: 500, w: q.w * 0.5 });
    }
  });
};
// where a throw ends: the ground gives water, no fire
const wham_ = (p, x, k, o = {}) => {
  impact(o.n || 6, p.c.glow);
  shk = Math.max(shk, 26 * k);
  hs = Math.max(hs, o.hs || 14);
  SND.boom(k);
  jolt_(x, F0 - 160, k);
  wave_(x, F0 - 160, k, 0.8);
  P_("glow", x, F0 - 120, 0.3, 300 * k, 1100 * k, { rgb: p.c.glow, al: 0.7, e: 0.3, back: 1 });
  P_("shock", x, F0, 0.6, 160, 1500 * k, { flat: 0.18, rgb: wet_(0), al: 0.9, e: 0.35 });
  for (const d of [-1, 1])
    stand_({
      x: x + d * 430 * k,
      life: 0.5,
      step(q, dt) {
        q.x += d * 2300 * k * dt * (1 - q.t);
      },
      draw: (g, q, u) => waveDraw(g, q.x, k * (0.34 + 0.6 * Math.sin(Math.min(1, u * 1.15) * Math.PI * 0.8)), clk, d, cl(u * 5))
    });
  crown_(x, 1.8 * k);
  drops_(x, F0 - 80, (34 * k) | 0, 2900 * Math.sqrt(k), { up: 1500, w: 300 * k, s: 1.3 });
};
// a wave that runs to the f side, k times the usual
const waveDraw = (g, x, k, t, f, al = 1) => {
  const z = k * (1 + 0.035 * Math.sin(t * 19));
  extra_("fuchi", g, "wave", x - f * 300 * k, F0 - 160 * k + 20, z * 0.64, f * 0.05, al * 0.95, -f);
  extra_("fuchi", g, "wave", x, F0 - 260 * z + 26, z, f * 0.03 * Math.sin(t * 15), al, -f);
};
// where the middle of his dish is
const dishAt = (p, dx = 0) => at2(p, p.b, ap(p.b.HAT, 450 + dx, 372));
// ── what only he can do ──
const FALL_W = 3; // thirds in a full dish
const fuchiKit = {
  left: p => (p.k.w === undefined ? FALL_W : p.k.w),
  pools: p => STAND.filter(q => q.pool && q.own === p && q.wet > 0.4 && q.t < q.life - 0.2),
  // his water skills ask for a third: true when there was one
  pay(p) {
    const w = fuchiKit.left(p);
    if (w <= 0) return false;
    p.k.w = w - 1;
    did(p, "water");
    if (p.k.w === 0) say4(p, "Dish empty", "bad");
    return true;
  },
  // his head is gone: it turns over in the air, and what was left in the dish falls out of it, then nothing more
  headless(p, o, H) {
    p.k.w = 0;
    SND.water(1);
    // from the middle of the head to its dish, when it is upright
    const e = dishAt(p),
      dx = e[0] - H.o.x,
      dy = e[1] - H.o.y;
    stand_({
      x: H.o.x,
      life: 30,
      L: [],
      n: 0,
      step(q, d) {
        const o = H.o,
          st = scene_ ? scene_.t : 999,
          k = q.st === undefined || !scene_ ? 0 : (Math.min(2, st - q.st) / 60) * (st < 158 ? 0.6 : 1.15), // (as slow as the head: scenes.js)
          s = Math.sin(o.a),
          c = Math.cos(o.a),
          X = o.x + dx * c - dy * s,
          Y = o.y + dx * s + dy * c;
        q.st = st;
        // a little at the blow, then all of it when the dish leans over
        q.n += k * (st < 106 ? 160 : st < 152 ? 16 + 80 * Math.abs(s) : 0);
        while (q.n > 1) {
          q.n--;
          const v = rnd(80, 900);
          q.L.push({
            x: X + rnd(-90, 90) * c,
            y: Y + rnd(-90, 90) * s,
            vx: H.vx * 0.6 + s * v + rnd(-320, 320),
            vy: H.vy * rnd(0.4, 0.8) - c * v,
            z: rnd(7, 21) * (Math.random() < 0.2 ? 1.7 : 1),
            a: 0
          });
        }
        for (const w of q.L) {
          if (w.a) {
            w.a += k * 3.4;
            continue;
          }
          w.vy += 4300 * k;
          w.x += w.vx * k;
          w.y += w.vy * k;
          if (w.y > F0) {
            w.y = F0 + rnd(0, 34);
            w.a = 0.01;
          }
        }
        q.L = q.L.filter(w => w.a < 1);
      },
      draw(g, q) {
        // drops of clear water with an edge of ink, drawn out along their way; each opens a ring on the ground
        g.save();
        for (const w of q.L) {
          g.save();
          g.translate(w.x, w.y);
          if (w.a) {
            g.strokeStyle = `rgba(${wet_(0)},${1 - w.a})`;
            g.lineWidth = 7 * (1 - w.a) + 1;
            g.beginPath();
            g.ellipse(0, 0, w.z * (0.6 + 4 * w.a), w.z * (0.1 + 0.6 * w.a), 0, 0, TAU);
            g.stroke();
          } else {
            const z = w.z,
              L = z * (1.5 + Math.hypot(w.vx, w.vy) / 900);
            g.rotate(Math.atan2(w.vy, w.vx));
            g.beginPath();
            g.moveTo(-L, 0);
            g.bezierCurveTo(-L * 0.4, -z * 0.35, -z * 0.5, -z, z * 0.15, -z * 0.92);
            g.bezierCurveTo(z * 1.25, -z * 0.7, z * 1.25, z * 0.7, z * 0.15, z * 0.92);
            g.bezierCurveTo(-z * 0.5, z, -L * 0.4, z * 0.35, -L, 0);
            g.lineWidth = 7;
            g.strokeStyle = "rgb(10,14,26)";
            g.stroke();
            g.fillStyle = "rgb(" + wet_(0) + ")";
            g.fill();
            g.fillStyle = "rgb(" + wet_(1) + ")";
            g.beginPath();
            g.ellipse(-z * 0.1, z * 0.32, z * 0.75, z * 0.3, 0.15, 0, TAU);
            g.fill();
          }
          g.restore();
        }
        g.restore();
      }
    });
  },
  spill(p) {
    if (!fuchiKit.pay(p)) return;
    p.kitN.water--;
    did(p, "spilt");
    drops_(p.x - p.f * 260, F0 - 160, 16, 1100, { up: 700 });
    SND.water(0.6);
  },
  puddle(p, x) {
    const L = fuchiKit.pools(p);
    if (L.length > 1) L[0].t = Math.max(L[0].t, L[0].life - 0.3);
    stand_({
      x: cl(x, -ARENA + 60, ARENA - 60),
      own: p,
      pool: 1,
      wet: FALL_W,
      r: 0,
      life: 8,
      step(q, d) {
        q.r += ((q.wet > 0 ? 0.46 + (0.54 * q.wet) / FALL_W : 0) - q.r) * Math.min(1, d * 7);
      },
      draw: (g, q, u) => poolDraw(g, q.x, q.r * Math.min(1, u * 9), clk + q.seed, 1)
    });
  },
  // the eddy under the other one's feet: it follows him, then no longer, and the hands come out of it
  eddy(p) {
    const o = other(p);
    if (STAND.some(q => q.eddy && q.own === p)) return;
    SND.water(0.7);
    stand_({
      x: cl(o.x, -ARENA, ARENA),
      own: p,
      eddy: 1,
      life: 0.62,
      step(q, d) {
        if (q.t < 0.23) q.x += cl(o.x - q.x, -560 * d, 560 * d);
        if (Math.random() < d * 40) drops_(q.x + rnd(-240, 240), F0 - 10, 1, 500, { up: 500, s: 0.7 });
      },
      draw: (g, q, u) => eddyDraw(g, q.x, 1.1 * cl(q.t / 0.13) * cl(u * 5), clk, cl(q.t * 12) * cl(u * 5))
    });
  },
  step(p, o, d) {
    const k = p.k,
      m = p.mv,
      K = p.body.pick || (p.body.pick = {});
    if (k.w === undefined) k.w = FALL_W;
    K.dish = k.w > 1 ? "glint" : k.w ? "dishLow" : "dishDry";
    p.weak = k.w ? 1 : 0.85;
    p.sunk = m && /^sp4/.test(m.key) && p.s > 9 && p.s < m.st + 4 ? F0 + 8 : 0;
    // thrown to the ground
    if (p.st === "down") {
      if (!k.fell && p.hp > 0) fuchiKit.spill(p);
      k.fell = 1;
    } else if (p.st !== "juggle" && p.st !== "rise") k.fell = 0;
    if ((p.st === "idle" || p.st === "run") && !k.w) {
      // dry: heavy steps
      const run = p.st === "run",
        G = p.c.G;
      p.x -= p.vx * d * 0.2;
      p.walk -= (0.2 * (p.vx * p.f * d * (run ? 0.48 : 0.6))) / (2 * (run ? G.run : G.s) * p.c.size);
    } else if (p.st === "dash" && p.stT < 9 && k.w) {
      // two steps, terribly fast
      const room = (o.x - p.x) * p.f - gapOf();
      if (room > 0) p.x += p.f * Math.min(room, 2100 * d);
    }
    // his shell bounces once
    if (p.st === "land" && k.shell) {
      k.shell = 0;
      p.y = -2;
      p.vy = -1650;
      p.vx = p.f * (p.touched ? -520 : 420);
      quake(p, 0, 16);
      startMove(p, p.c.mv.jB);
      p.vy = -1650;
    } else if (p.y === 0 || !m || !/^j[SB]$/.test(m.key)) k.shell = 0;
    // where his wave dies, its water stays
    if (k.wave && (k.wave.t >= k.wave.life - d * 2 || shots.indexOf(k.wave) < 0)) {
      const x = k.wave.x;
      crown_(x, 0.7);
      if (k.wave.wet) fuchiKit.puddle(p, x);
      k.wave = null;
    }
    // crouched in a puddle of his: the dish fills, a third at a time
    const q = p.st === "crouch" && p.y === 0 && k.w < FALL_W ? fuchiKit.pools(p).find(q => Math.abs(q.x - p.x) < 300 && q.t > 0.25) : null;
    if (q) {
      k.sip = (k.sip || 0) + d;
      if (p.b && Math.random() < d * 34) {
        const x = q.x + rnd(-150, 150),
          c = dishAt(p, rnd(-60, 60));
        P_("dot", x, F0 - 10, 0.34, rnd(9, 20), 8, { x0: x, y0: F0 - 10, to: c, add: 0, rgb: wet_(0) });
      }
      if (k.sip > 0.36) {
        k.sip = 0;
        k.w++;
        q.wet--;
        did(p, "drink");
        SND.drip(1);
        if (p.b) {
          const c = dishAt(p);
          drops_(c[0], c[1], 9, 520, { up: 420, s: 0.6 });
          ring(c[0], c[1], 210, p.c.glow, 0.3, 0.3);
        }
        if (k.w === FALL_W) say4(p, "Dish full", "good");
      }
    } else k.sip = 0;
    // it slops over when he moves, it drips when he does not
    if (k.w && p.b && p.y === 0 && Math.random() < d * k.w * (Math.abs(p.vx) > 200 || p.st === "dash" ? 4 : p.st === "hit" ? 9 : 0.5)) {
      const side = Math.random() < 0.5 ? -1 : 1,
        c = dishAt(p, side * 96);
      drops_(c[0], c[1] + 16, 1, 160, { up: 60, s: 0.62 });
    }
    // his entrance: the gourd emptied on his skull
    if (p.st === "intro" && p.po === "intro" && p.b && p.s > 17 && p.s < 40 && Math.random() < d * 90) {
      const c = dishAt(p, rnd(-30, 30));
      drops_(c[0], c[1] - rnd(20, 230), 1, 60, { s: 0.8, g: 2600 });
      if (Math.random() < 0.16) SND.drip(0.6);
    }
  },
  hurt(p) {
    p.sunk = p.dip = 0;
  },
  // full, the water stands above the rim
  draw(p, o, g, t) {
    if (!p.b || !p.on || fuchiKit.left(p) < FALL_W || p.sunk || /^(front|shell|kick)$/.test(p.q.o) || p.st === "down") return;
    const M = p.b.HAT,
      a = cl((p.vs - p.vx) / 900, -1, 1) * 13 + 4 * Math.sin(t * 5.1),
      P = (x, y) => at2(p, p.b, ap(M, x, y)),
      A = P(352, 372),
      B = P(548, 372),
      c1 = P(400, 344 - a),
      c2 = P(500, 344 + a);
    g.save();
    g.beginPath();
    g.moveTo(A[0], A[1]);
    g.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], B[0], B[1]);
    g.closePath();
    g.fillStyle = `rgba(${wet_(1)},.92)`;
    g.fill();
    g.lineWidth = 6;
    g.strokeStyle = `rgb(${wet_(0)})`;
    g.beginPath();
    g.moveTo(A[0], A[1]);
    g.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], B[0], B[1]);
    g.stroke();
    g.restore();
  },
  // the computer goes and drinks when it has the time; from three steps away, it takes him by the feet
  play(p, o, a, c, d) {
    const far = Math.abs(o.x - p.x);
    if (level && free(p) && !c.cmd && !(a.hold > 0) && !(a.rest > 0) && far > 800 && far < 1700 && !o.y && !down_(o))
      if (Math.random() < d * 0.65) c.cmd = { id: "sp4", s: pick([0, 1, 1]) };
    if (fuchiKit.left(p) > 1 || !free(p) || a.hold > 0 || (o.mv && !down_(o))) return;
    const q = fuchiKit.pools(p).sort((x, y) => Math.abs(x.x - p.x) - Math.abs(y.x - p.x))[0];
    if (!q || (far < 820 && !down_(o))) return;
    const g = q.x - p.x;
    if (Math.abs(g) < 170) {
      c.cmd = null;
      c.dir = 0;
      c.down = true;
    } else if (Math.abs(g) < 1300 && level) {
      c.cmd = null;
      c.down = false;
      c.dir = Math.sign(g);
    }
  },
  // the eddy at one's feet: jump
  against(p, o, a, c) {
    const q = STAND.find(q => q.eddy && q.own === p);
    if (!q) return;
    if (q.ai === undefined) q.ai = Math.random() < [0.12, 0.5, 0.75][level] ? rnd(0.1, 0.2) : 9;
    if (q.t > q.ai && free(o)) {
      q.ai = 9;
      c.cmd = { id: "jump", s: 0, dir: Math.random() < 0.5 ? -o.f : 0 };
    }
  }
};
// ── the bottom of the pool, for his super: the water, its shafts of light, the moon that trembles above, weeds, silt ──
const deepT = {};
const deepPics = () => {
  const key = wet_(3);
  if (deepT[key]) return deepT[key];
  const [lite, body, deep, line] = CH.fuchi.wet,
    r = R(41),
    pic = (w, h, f) => {
      const c = mk(w, h),
        g = c.getContext("2d");
      g.lineCap = g.lineJoin = "round";
      f(g);
      return tex(c);
    },
    water = pic(256, 512, g => {
      const q = g.createLinearGradient(0, 0, 0, 512);
      q.addColorStop(0, `rgb(${body})`);
      q.addColorStop(0.22, `rgb(${deep})`);
      q.addColorStop(0.7, `rgb(${line})`);
      q.addColorStop(1, `rgb(${line})`);
      g.fillStyle = `rgb(${line})`;
      g.fillRect(0, 0, 256, 512);
      g.fillStyle = q;
      g.fillRect(0, 0, 256, 512);
      g.fillStyle = "rgba(4,8,20,.34)";
      g.fillRect(0, 0, 256, 512);
    }),
    rays = pic(1024, 1024, g => {
      for (let i = 0; i < 15; i++) {
        const a = -0.62 + (i / 14) * 1.24 + (r() - 0.5) * 0.06,
          w = 0.008 + r() * 0.04,
          L = 700 + r() * 320,
          q = g.createLinearGradient(512, 0, 512 + Math.sin(a) * L, Math.cos(a) * L);
        q.addColorStop(0, `rgba(${lite},${0.16 + r() * 0.22})`);
        q.addColorStop(1, `rgba(${body},0)`);
        g.fillStyle = q;
        g.beginPath();
        g.moveTo(512 + Math.sin(a - w) * 60, 40);
        g.lineTo(512 + Math.sin(a + w) * 60, 40);
        g.lineTo(512 + Math.sin(a + w * 1.6) * L, Math.cos(a) * L);
        g.lineTo(512 + Math.sin(a - w * 1.6) * L, Math.cos(a) * L);
        g.fill();
      }
    }),
    moon = pic(512, 512, g => {
      const q = g.createRadialGradient(256, 256, 90, 256, 256, 254);
      q.addColorStop(0, `rgba(${lite},.55)`);
      q.addColorStop(1, `rgba(${body},0)`);
      g.fillStyle = q;
      g.fillRect(0, 0, 512, 512);
      // cut in slices that the surface has slid over one another
      for (let y = -128; y < 128; y += 8) {
        const w = Math.sqrt(Math.max(0, 128 * 128 - y * y)),
          k = Math.abs(y) / 128,
          x = Math.sin(y * 0.21) * 16 * (0.3 + k) + (r() - 0.5) * 10;
        g.fillStyle = r() < 0.16 ? `rgba(${body},.9)` : `rgb(${lite})`;
        g.beginPath();
        g.ellipse(256 + x, 256 + y + 4, w + 6, 5.4, 0, 0, TAU);
        g.fill();
      }
    }),
    weeds = pic(1024, 512, g => {
      for (let i = 0; i < 34; i++) {
        const x = r() * 1024,
          h = 120 + r() * 360,
          b = (r() - 0.5) * 130,
          z = 7 + r() * 15;
        g.fillStyle = i % 3 ? `rgba(${line},.96)` : `rgba(${deep},.75)`;
        g.beginPath();
        g.moveTo(x - z, 512);
        g.bezierCurveTo(x - z + b, 512 - h * 0.4, x - b, 512 - h * 0.7, x + b, 512 - h);
        g.bezierCurveTo(x + z - b, 512 - h * 0.7, x + z + b, 512 - h * 0.4, x + z, 512);
        g.fill();
      }
    }),
    bed = pic(1024, 256, g => {
      g.fillStyle = `rgb(${line})`;
      g.beginPath();
      g.moveTo(0, 256);
      for (let x = 0; x <= 1024; x += 16) g.lineTo(x, 34 + 9 * Math.sin((x / 1024) * TAU * 2) + 5 * Math.sin((x / 1024) * TAU * 7));
      g.lineTo(1024, 256);
      g.fill();
      g.strokeStyle = `rgba(${body},.55)`;
      g.lineWidth = 5;
      g.beginPath();
      for (let x = 0; x <= 1024; x += 16) g.lineTo(x, 36 + 9 * Math.sin((x / 1024) * TAU * 2) + 5 * Math.sin((x / 1024) * TAU * 7));
      g.stroke();
      for (let i = 0; i < 26; i++) {
        const x = 40 + r() * 940,
          y = 60 + r() * 120,
          w = 20 + r() * 60;
        g.strokeStyle = `rgba(${i % 2 ? deep : body},.4)`;
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(x - w, y);
        g.quadraticCurveTo(x, y - 9, x + w, y);
        g.stroke();
      }
      g.fillStyle = "rgba(2,5,14,.5)";
      const q = g.createLinearGradient(0, 40, 0, 256);
      q.addColorStop(0, "rgba(2,5,14,0)");
      q.addColorStop(1, "rgba(2,5,14,.8)");
      g.fillStyle = q;
      g.fillRect(0, 60, 1024, 196);
    });
  return (deepT[key] = { water, rays, moon, weeds, bed });
};
const deepStage = (W, H, gy, t, al, par) => {
  const T = deepPics(),
    o = { al, far: 0.001 },
    up = (scene_ && scene_.up) || 0, // how near the surface they are
    m = Math.min(W, H) * (0.4 + 0.75 * up),
    mx = W / 2 + par * 0.05,
    my = H * (0.13 + 0.1 * up) + 6 * Math.sin(t * 0.9);
  draw(T.water, [W / 256, 0, 0, 0, (H * (1.05 + 0.6 * up)) / 512, 0], 256, 512, 0, o);
  const z = (Math.max(W, H) * 1.5) / 1024;
  for (const [k, a] of [
    [0.05 * Math.sin(t * 0.5), 1],
    [-0.07 * Math.sin(t * 0.37 + 1), 0.6]
  ])
    draw(T.rays, mul(tr(mx, my), [z, k * z, -512 * z, 0, z, -40 * z]), 1024, 1024, 0, {
      al: al * a * (0.8 + 0.2 * Math.sin(t * 1.3)),
      far: 0.001
    });
  for (const [dx, k, a] of [
    [0, 1, 1],
    [Math.sin(t * 2.3) * 0.04, 1.06, 0.45]
  ]) {
    const s = (m / 512) * k;
    draw(
      T.moon,
      mul(tr(mx + dx * m, my), [
        s,
        0.07 * s * Math.sin(t * 3.1 + k * 4),
        -256 * s,
        0.02 * s * Math.sin(t * 2.2),
        s * (0.62 + 0.03 * Math.sin(t * 2.7)),
        -160 * s
      ]),
      512,
      512,
      0,
      { al: al * a, far: 0.001 }
    );
  }
  const s = Math.max(W / 900, H / 620);
  for (const [k, dy, x0, h, a] of [
    [0.35, -6, 0.2, 0.8, 0.55],
    [0.62, 10, 0.62, 1.05, 0.95]
  ])
    for (let i = -2; i < 3; i++) {
      const w = 1024 * s,
        x = W / 2 + par * k + (i + x0) * w - w / 2,
        sw = 0.05 * Math.sin(t * 0.8 + i + k * 9);
      if (x < W && x + w > 0)
        draw(T.weeds, [s, sw * s, x - 512 * sw * s, 0, s * h, gy + dy * s - 512 * s * h], 1024, 512, 0, { al: al * a, far: 0.001 });
    }
  const w = 1024 * s;
  for (let i = -3; i < 4; i++) {
    const x = W / 2 + par + i * w;
    if (x < W && x + w > 0) draw(T.bed, [s * 1.002, 0, x, 0, Math.max(s, (H - gy + 60) / 200), gy - 44 * s], 1024, 256, 0, o);
  }
};
// silt: it rises slowly from the bottom, and hangs
const MUD_ = [
  [0.2, 0.2, 0.12],
  [0.26, 0.29, 0.17]
];
const silt_ = (x, k = 1) => {
  // a low cloud without edges, that runs along the bottom behind them both and thins away
  for (let i = 0; i < 26 * k; i++) {
    const z = rnd(90, 190) * Math.sqrt(k);
    P_("glow", x + rnd(-170, 170), F0 - rnd(0, 90), rnd(0.8, 1.9), z * 0.6, z * 1.5, {
      add: 0,
      vx: (i % 2 ? 1 : -1) * rnd(200, 2600) * Math.sqrt(k),
      vy: -rnd(10, 190),
      drag: 3,
      asp: rnd(1.5, 2.4),
      rgb: MUD_[i % 3 ? 0 : 1],
      al: 0.34,
      in: 0.06,
      back: 1
    });
  }
  bubbles_(x, F0 - 120, (26 * k) | 0, 420, 1);
  P_("shock", x, F0, 0.7, 120, 1300 * k, { flat: 0.2, rgb: wet_(1), al: 0.8 });
};
const bubbles_ = (x, y, n, w = 200, fast = 0) => {
  for (let i = 0; i < n; i++)
    P_("ring", x + rnd(-w, w), y + rnd(-w, w) * 0.6, rnd(0.8, 2), rnd(8, 26), rnd(14, 40), {
      vx: rnd(-90, 90),
      vy: -rnd(260, 900) * (1 + fast * 0.7),
      drag: 0.4,
      rgb: wet_(i % 3 ? 0 : 1),
      al: 0.85,
      fade: 4,
      asp: 1
    });
};
// ── his staged moves ──
const fuchiScenes = {
  // the throw of the ring: held by the belt, turned over the hip, down on the other side
  throw: {
    len: 76,
    steps: o => [
      [
        0,
        (p, v) => {
          act(p, "belt", 2);
          act(v, "held", 2);
          v.f = -p.f;
          look_("mid", 700, 1800, 9);
          SND.fist(0.6);
        }
      ],
      [
        1,
        (p, v) => {
          p.x = v.x - p.f * 420;
        }
      ],
      [
        13,
        p => {
          act(p, "whirl", 3);
          SND.swish(1.2);
        }
      ],
      [16, (p, v) => act(v, "fly", 3)],
      [
        28,
        (p, v, k) => {
          v.y = 0;
          act(v, "fall", 1);
          v.s = 3;
          k(o.dmg);
          quake(p, -560, 24);
          crown_(v.x, 1);
          hs = 9;
        }
      ],
      [58, () => {}]
    ],
    each(p, v, t) {
      if (t > 1 && t <= 13) v.x = p.x + p.f * (420 - 30 * sm01(4, 12, t));
      else if (t > 13 && t <= 28) {
        const u = (t - 13) / 15,
          e = u * u * (3 - 2 * u);
        v.x = p.x + p.f * (390 * Math.cos(e * Math.PI) - 170 * e);
        v.y = -Math.sin(Math.min(1, u * 1.06) * Math.PI) * 470;
      }
    }
  },
  // Uzu: seized from below, held over his head, thrown down in front of him
  uzu: {
    len: 82,
    steps: o => [
      [
        0,
        (p, v) => {
          p.sunk = 0;
          act(p, "heave", 3);
          act(v, "held", 2);
          v.f = -p.f;
          pillar_({ x: p.x + p.f * 60, h: 560, w: 420, life: 0.45 });
          look_("mid", 940, 2300, 10);
          SND.fist();
          SND.water(1.4);
        }
      ],
      [
        22,
        p => {
          act(p, "dump", 2);
          SND.swish(1.5);
        }
      ],
      [24, (p, v) => act(v, "fly", 3)],
      [
        29,
        (p, v, k) => {
          v.y = 0;
          act(v, "fall", 1);
          v.s = 3;
          k(o.dmg);
          quake(p, (v.x - p.x) * p.f, 34);
          crown_(v.x, 1.7);
          wham_(p, v.x, 0.8, { hs: 11, n: 4 });
        }
      ],
      [60, () => {}]
    ],
    each(p, v, t, f) {
      if (t <= 22) {
        const u = sm01(1, 13, t);
        v.x = glide_(v.x, p.x + p.f * 190, 0.2, f);
        v.y = -720 * u;
      } else if (t < 29) {
        const u = (t - 22) / 7;
        v.x = p.x + p.f * (190 + 560 * Math.sin((u * Math.PI) / 2));
        v.y = -720 * (1 - u * u);
      }
    }
  },
  // Uzu, stronger: the eddy opens under both of them and takes the other one round and round, down; then the pool gives them back
  maelstrom: {
    len: 164,
    beats: [124],
    k: 2,
    steps: o =>
      steps_(
        [
          0,
          (p, v) => {
            v.f = -p.f;
            scene_.x = cl(v.x, -ARENA + 700, ARENA - 700);
            p.sunk = F0 + 8;
            act(p, "well", 5);
            act(v, "held", 2);
            stage_("pool");
            look_({ x: scene_.x }, 560, 2300, 9);
            SND.water(1.5);
            stand_({
              x: scene_.x,
              life: 6,
              step(q) {
                if (!scene_ || scene_.t > 89) q.t = q.life;
              },
              draw(g, q) {
                const t = scene_ ? scene_.t : 89,
                  u = cl((89 - t) / 9);
                eddyDraw(g, q.x, (1 + 2.3 * sm01(0, 28, t)) * (0.3 + 0.7 * u), clk * 0.9, cl(t / 7) * u);
              }
            });
          }
        ],
        ...[14, 30, 44, 56].map((t, i) => [
          t,
          (p, v, k) => {
            k(o.dmg * 0.08);
            act(v, i % 2 ? "fly" : "recoil", 5);
            drops_(v.x, F0 - 120, 14, 1500, { up: 900 });
            SND.water(0.8);
            shk = Math.max(shk, 7);
          }
        ]),
        [
          68,
          (p, v, k) => {
            k(o.dmg * 0.12);
            crown_(scene_.x, 2.2);
            v.on = false;
            v.sunk = v.dip = 0;
            p.dip = 2600;
            act(p, "lurk", 1);
            SND.boom(0.4);
            look_({ x: scene_.x }, 420, 1500, 9);
          }
        ],
        [
          82,
          (p, v) => {
            p.sunk = p.dip = 0;
            v.on = true;
            p.x = scene_.x - p.f * 420;
            v.x = scene_.x + p.f * 330;
            act(v, "fly", 1);
            act(p, "up", 1);
            pillar_({ x: scene_.x, h: 2500, w: 700, to: 122 });
            crown_(scene_.x, 2.6);
            shk = Math.max(shk, 34);
            jolt_(scene_.x, F0 - 200, 0.85);
            P_("shock", scene_.x, F0, 0.5, 160, 1400, { flat: 0.17, rgb: p.c.glow, e: 0.4, back: 1 });
            SND.drum(1);
            SND.water(2);
            SND.boom(1);
            look_("mid", () => -v.y + 500, 2700, 14);
          }
        ],
        [
          102,
          p => {
            act(p, "dump", 5);
            p.s = 1;
            slow_(0.25, 0.4);
          }
        ],
        [
          124,
          (p, v, k) => {
            v.y = 0;
            act(v, "fall", 1);
            v.s = 3;
            k(o.dmg * 0.7);
            kanji("渦", "rgb(" + p.c.glow + ")", 800);
            wham_(p, v.x, 1.3, { hs: 18, n: 7 });
            fxGround(v.x, 1.1, p.c.glow);
            look_("mid", 760, 2300, 14);
          }
        ],
        [130, p => act(p, "heavy", 5)],
        [148, () => stage_("pool", "", 0)]
      ),
    each(p, v, t, f) {
      const c = scene_.x;
      if (t < 68) {
        const u = t / 68,
          a = (scene_.a0 = scene_.a0 === undefined ? (v.x > c ? 0 : Math.PI) : scene_.a0) + 14.5 * u * u + 2.4 * u,
          R_ = 720 * sm01(0, 0.3, u) * (1 - 0.93 * sm01(0.62, 1, u));
        p.x = glide_(p.x, c, 0.2, f);
        v.x = glide_(v.x, c + Math.cos(a) * R_, 0.4, f);
        v.y = -(90 + 90 * Math.sin(a)) * sm01(0, 0.2, u) * (1 - u * 0.8);
        // the hands that wait in the middle of it, then take him under
        const w = sm01(56, 68, t);
        if (t > 56) v.sunk = F0 + 8;
        v.dip = 900 * w * w;
        p.dip = 60 * Math.sin(t * 0.31) + 700 * w * w;
      } else if (t < 82) {
        // nothing is left on the water but his dish and his eyes
        const u = sm01(67, 71, t) * (1 - sm01(80, 83, t));
        p.x = c;
        if (p.b) p.dip = F0 - 440 * u - dishAt(p)[1] + 8 * Math.sin(t * 0.5);
      } else if (t < 124) {
        const u = sm01(82, 100, t),
          w = cl((t - 106) / 18);
        v.y = -(260 + 1750 * u) * (1 - w * w);
        p.y = -(120 + 2150 * u) * (1 - w * w) - 120 * w;
        v.x = glide_(v.x, c + p.f * 240, 0.06, f);
        p.x = glide_(p.x, v.x - p.f * lerp(640, 430, u), 0.1, f);
      } else p.y = Math.min(0, p.y + 26 * f);
    }
  },
  // Nami, stronger: the wave takes the other one up on its shoulder, and Fuchi comes down with it
  nami: {
    len: 156,
    beats: [98],
    k: 1.6,
    steps: o =>
      steps_(
        [
          0,
          (p, v, k) => {
            k(o.dmg * 0.2);
            stage_("pool");
            v.f = -p.f;
            act(v, "recoil", 2);
            const f = p.f;
            scene_.x = cl(v.x, -ARENA + 300, ARENA - 300);
            scene_.wx = v.x - f * 420;
            look_("mid", 900, 2500, 9);
            SND.water(1.6);
            SND.boom(0.5);
            stand_({
              x: 0,
              life: 98 / 60 + 0.08,
              draw(g, q) {
                if (!scene_ || scene_.name !== "nami") return;
                const z = 0.9 + 1.7 * sm01(0, 46, scene_.t),
                  al = cl((100 - scene_.t) / 5);
                waveDraw(g, scene_.wx - f * 640, z * 0.7, clk + 2, f, al);
                waveDraw(g, scene_.wx, z, clk, f, al);
                waveDraw(g, scene_.wx + f * 520, z * 0.42, clk + 1, f, al);
              }
            });
          }
        ],
        [12, (p, v) => act(v, "fly", 4)],
        [34, p => (act(p, "leap", 3), (p.gT = 0.4), SND.swish(1.2), look_("mid", 1230, 3200, 5))],
        [
          74,
          p => {
            act(p, "fH", 6);
            jumpTo(p, 12);
            slow_(0.3, 0.4);
          }
        ],
        [90, p => jumpTo(p, 21)],
        [
          98,
          (p, v, k) => {
            jumpTo(p, 26.4);
            p.y = v.y = 0;
            act(v, "fall", 1);
            v.s = 3;
            k(o.dmg * 0.8);
            kanji("波", "rgb(" + p.c.glow + ")", 800);
            wham_(p, v.x, 1.3, { hs: 18, n: 7 });
            for (let i = -2; i < 3; i++) crown_(v.x + i * 330, 1.5);
            drops_(v.x, F0 - 900, 60, 2600, { up: 600, w: 700, s: 1.5 });
            SND.water(2);
            look_("mid", 760, 2300, 14);
          }
        ],
        [130, () => stage_("pool", "", 0)]
      ),
    each(p, v, t, f) {
      if (t < 98) {
        scene_.wx += p.f * 9.5 * f * (1 - 0.6 * sm01(50, 98, t));
        scene_.wx = cl(scene_.wx, -ARENA, ARENA);
        const u = sm01(6, 46, t),
          w = cl((t - 80) / 18);
        v.x = glide_(v.x, scene_.wx + p.f * 330 * (1 - 0.4 * u), 0.2, f);
        v.y = -(1050 * u + 40 * Math.sin(t * 0.2) * u) * (1 - w * w);
        if (t > 34) {
          const a = sm01(34, 70, t);
          p.x = glide_(p.x, v.x - p.f * lerp(700, 980, w), 0.14, f);
          p.y = -1420 * a * (1 - w * w);
        }
      }
    }
  },
  // Taki, stronger: the fall carries both of them up; he closes his shell over the other one, and comes down on him
  taki: {
    len: 178,
    beats: [112],
    k: 1.8,
    steps: o =>
      steps_(
        [
          0,
          (p, v, k) => {
            k(o.dmg * 0.2);
            stage_("pool");
            v.f = -p.f;
            scene_.x = v.x;
            act(v, "fly", 2);
            act(p, "up", 3);
            pillar_({ x: v.x, h: 3300, w: 700, to: 84 });
            crown_(v.x, 2.4);
            SND.water(2);
            SND.boom(0.8);
            shk = 20;
            look_(v, () => -v.y + 520, 2500, 9);
          }
        ],
        [
          48,
          (p, v) => {
            look_("mid", () => -v.y + 1130, 2500, 7, 0.04 * p.f);
            slow_(0.35, 0.45);
            SND.wind();
          }
        ],
        [
          58,
          p => {
            act(p, "shut", 2);
            SND.drum(0.7);
            ring(p.x, F0 + p.y - 560, 620, p.c.glow, 0.3);
          }
        ],
        [72, () => look_("mid", 1230, 3500, 8)],
        [
          90,
          (p, v, k) => {
            v.y = 0;
            act(v, "fall", 1);
            v.s = 3;
            k(o.dmg * 0.15);
            quake(p, (v.x - p.x) * p.f, 16);
          }
        ],
        [
          112,
          (p, v, k) => {
            k(o.dmg * 0.65);
            act(v, "fall", 1);
            v.s = 2;
            kanji("滝", "rgb(" + p.c.glow + ")", 800);
            wham_(p, v.x, 1.4, { hs: 20, n: 8 });
            fxGround(v.x, 1.3, p.c.glow);
            for (let i = -1; i < 2; i++) crown_(v.x + i * 420, 2);
            SND.water(1.6);
            look_("mid", 780, 2400, 14);
          }
        ],
        [130, p => act(p, "leapB", 3)],
        [146, p => (act(p, "heavy", 2), quake(p, 0, 9))],
        [150, () => stage_("pool", "", 0)]
      ),
    each(p, v, t, f) {
      const c = scene_.x;
      if (t < 112) {
        const u = sm01(0, 46, t),
          w = cl((t - 70) / 20),
          z = cl((t - 88) / 24);
        v.y = t < 90 ? -(80 + 2150 * u) * (1 - w * w) : 0;
        p.y = -2480 * sm01(4, 54, t) * (1 - z * z * z) - 40 * sm01(4, 54, t);
        p.x = glide_(p.x, c + (t > 50 ? 0 : -p.f * 380), 0.14, f);
        v.x = glide_(v.x, c, 0.1, f);
      } else if (t < 146) {
        const u = (t - 112) / 34;
        p.y = -40 * (1 - u) - 780 * Math.sin(u * Math.PI);
        p.x = c - p.f * 760 * u;
      } else p.y = 0;
    }
  },
  // Harite, stronger: palms without end, a silence, then both hands
  harite: {
    len: 150,
    beats: [92],
    k: 1.5,
    steps(o) {
      const T = [8, 15, 22, 28, 34, 40, 45, 50, 55, 60];
      return steps_(
        [
          0,
          (p, v) => {
            stage_("speed", p.c.glow);
            v.f = -p.f;
            act(v, "hitH", 2);
            look_("mid", 800, 1650, 10, 0.03 * p.f);
          }
        ],
        ...T.map((t, i) =>
          cut_(t, i % 2 ? "pN" : "pF", { dmg: o.dmg * 0.065, lead: 4, hs: 2, shk: 6, d: i % 2 ? 850 : 960, ghost: i % 3 ? 0 : 1, bl: 1 })
        ),
        [
          70,
          (p, v) => {
            stage_("void");
            act(p, "M", 5);
            act(v, "stun", 5);
            p.x = v.x - p.f * 700;
            look_(p, 760, 1500, 7, -0.04 * p.f);
            SND.wind();
            if (p.b) SND.drip(1.4);
          }
        ],
        [
          84,
          () => {
            look_("mid", 780, 1750, 12);
            slow_(0.12, 0.4);
          }
        ],
        [
          92,
          (p, v, k) => {
            jumpTo(p, p.c.mv.M.st + 1);
            k(o.dmg * 0.6);
            stage_("burst", p.c.glow);
            kanji("掌", "rgb(" + p.c.glow + ")", 800);
            crash_(p, v.x - p.f * 80, F0 - 820, 1.2, { hs: 20, n: 8 });
            drops_(v.x, F0 - 820, 40, 3000, { an: p.f > 0 ? 0 : Math.PI, sp: 0.7, up: 300, s: 1.3 });
            act(v, "fly", 1);
            v.y = -4;
            v.vy = -1250;
            v.vx = p.f * 2300;
            look_("mid", 860, 2500, 12);
          }
        ],
        [116, () => stage_("burst", scene_.p.c.glow, 0)]
      );
    },
    each(p, v, t, f) {
      if (t < 64) v.x = cl(v.x + p.f * 7 * f, -ARENA, ARENA);
      if (t > 70 && t < 91 && p.shown) p.s = Math.min(p.s, p.c.mv.M.st - 4 + 0.03 * (t - 70));
    }
  },
  // Fuchi no Soko, the bottom of the pool. He bows, politely; what was in his dish covers the ground, and both of them go down
  super: {
    len: 358,
    beats: [152, 202, 308],
    k: 2,
    steps: () => {
      // one throw on the bottom, at image t: dir, where he is thrown from (1: in front); to: how high he was held
      const fling = (t, dir, k_, big) => [
        [
          t - 24,
          (p, v) => {
            act(p, "belt", 5);
            act(v, "held", 5);
            v.f = -p.f;
            SND.fist(0.5);
          }
        ],
        [
          t - 13,
          p => {
            act(p, dir > 0 ? "dump" : "whirl", 4);
            SND.swish(0.9);
          }
        ],
        [t - 9, (p, v) => act(v, "fly", 4)],
        [
          t,
          (p, v, k) => {
            v.y = 0;
            act(v, "fall", 2);
            v.s = 3;
            k(k_);
            silt_(v.x, big ? 1.5 : 1);
            shk = Math.max(shk, big ? 30 : 18);
            hs = big ? 14 : 8;
            SND.boom(big ? 1 : 0.7);
            SND.drum(1);
            jolt_(v.x, F0 - 200, big ? 1 : 0.6);
            wave_(v.x, F0 - 200, big ? 1 : 0.6, 0.8);
            if (big) impact(5, p.c.glow);
          }
        ]
      ];
      return steps_(
        [
          0,
          (p, v) => {
            v.f = -p.f;
            v.ts = 9;
            v.tk = 0.3;
            act(v, "hitH", 3);
            act(p, "bow", 5);
            p.x = v.x - p.f * 760;
            look_(p, 620, 1350, 9, 0.02 * p.f);
            SND.bell();
          }
        ],
        [
          18,
          p => {
            p.body.pick.dish = "dishLow";
            SND.water(1);
          }
        ],
        [
          44,
          (p, v) => {
            p.body.pick.dish = "dishDry";
            look_("mid", 560, 2300, 6);
            SND.water(1.4);
            act(v, "stun", 8);
          }
        ],
        [62, () => (SND.boom(0.6), look_("mid", 160, 2300, 3.4))],
        [
          94,
          (p, v) => {
            stage_("deep");
            scene_.under = 1;
            scene_.x = (p.x + v.x) / 2;
            act(p, "swim", 1);
            act(v, "fly", 1);
            v.tk = 0.4;
            bubbles_(scene_.x, F0 - 600, 60, 800, 1);
            look_("mid", 940, 2500, 14);
            SND.slowIn();
          }
        ],
        // over one side, then over the other
        ...fling(152, 1, 34),
        ...fling(202, -1, 50, 1),
        // he takes him once more. The water draws itself in
        [
          224,
          (p, v) => {
            act(p, "belt", 8);
            act(v, "held", 8);
            v.f = -p.f;
            look_("mid", 620, 1500, 5);
            SND.gong();
          }
        ],
        [
          246,
          (p, v) => {
            act(p, "heave", 3);
            v.ts = 0;
            fxCharge((p.x + v.x) / 2, F0 - 500, 50, p.c.glow, 0.4);
            look_("mid", () => -v.y + 520, 2500, 16);
            SND.boom(1);
            SND.water(2);
            shk = 26;
            silt_(v.x, 1.6);
          }
        ],
        // the whole pool goes up with them
        [
          272,
          (p, v) => {
            stage_("deep", "", 0);
            bgA = 0;
            scene_.under = 0;
            scene_.up = 0;
            washIt(wet_(0), 0.9);
            pillar_({ x: (p.x + v.x) / 2, h: 2700, w: 760, to: 304 });
            for (let i = -2; i < 3; i++) crown_(v.x + i * 420, 2.4);
            drops_(v.x, F0 - 1600, 70, 3200, { up: 900, w: 700, s: 1.6 });
            SND.water(2.4);
            look_("mid", () => -v.y * 0.62 + 640, 3900, 14);
            shk = 30;
          }
        ],
        [286, p => (act(p, "dump", 4), (p.s = 1), slow_(0.22, 0.45))],
        [
          308,
          (p, v, k) => {
            v.y = 0;
            act(v, "fall", 1);
            v.s = 3;
            k(112);
            kanji("淵", "rgb(" + p.c.glow + ")", 1000);
            wham_(p, v.x, 1.7, { hs: 26, n: 11 });
            fxGround(v.x, 1.5, p.c.glow);
            for (let i = -3; i < 4; i++) crown_(v.x + i * 330, 2);
            SND.gong();
            p.k.w = FALL_W;
            p.body.pick.dish = "glint";
            scene_.rain = 1;
            look_("mid", 800, 2600, 14);
          }
        ],
        [316, p => act(p, "heavy", 6)]
      );
    },
    // what stands before them: the black water that rises
    over(g, p, v, t) {
      if (t < 22 || t > 104) return;
      const w = 5200 * sm01(20, 58, t),
        x = scene_.x === undefined ? lerp(p.x + p.f * 300, (p.x + v.x) / 2, sm01(30, 60, t)) : scene_.x,
        up = sm01(58, 92, t),
        lvl = F0 + 40 - 2900 * up * up,
        out = cl((104 - t) / 9);
      g.save();
      g.globalAlpha = out;
      // its skin, that runs outwards on the ground
      const h = 46 + 90 * sm01(20, 60, t);
      // (they are still seen through it when it has covered them)
      g.fillStyle = `rgba(${wet_(3)},${0.97 - 0.4 * up})`;
      g.beginPath();
      g.ellipse(x, lvl + h * 0.55, w / 2, h, 0, 0, TAU);
      g.fill();
      if (up > 0) g.fillRect(x - w / 2, lvl + h * 0.55, w, 4200);
      for (let i = 0; i < 4; i++) {
        const u = (t / 44 + i / 4) % 1;
        g.strokeStyle = `rgba(${wet_(i % 2 ? 1 : 0)},${0.7 * (1 - u)})`;
        g.lineWidth = 9;
        g.beginPath();
        g.ellipse(x, lvl + h * 0.5, (w / 2) * u * 0.8, h * u * 0.8, 0, 0, TAU);
        g.stroke();
      }
      // the moon is in it
      g.fillStyle = `rgba(${wet_(0)},${0.55 * sm01(34, 56, t)})`;
      for (let i = 0; i < 7; i++) {
        const c = i / 3 - 1;
        g.beginPath();
        g.ellipse(
          x + 130 + 22 * Math.sin(t * 0.3 + i * 1.7),
          lvl + h * (0.5 + 0.3 * c),
          210 * Math.sqrt(1.05 - c * c),
          h * 0.035,
          0,
          0,
          TAU
        );
        g.fill();
      }
      g.restore();
    },
    each(p, v, t, f) {
      const c = scene_.x;
      // it runs out of his bowed skull
      if (t > 14 && t < 58 && p.b && Math.random() < 0.9 * f) {
        const e = dishAt(p, -88);
        drops_(e[0], e[1], 3, 160, { up: -120, s: 0.9, w: 26 });
        if (t > 24 && Math.random() < 0.3) crown_(p.x + p.f * rnd(320, 460), 0.4);
      }
      if (t > 62 && t < 94) v.x = glide_(v.x, p.x + p.f * 620, 0.04, f);
      if (scene_.under) {
        if (Math.random() < 0.5 * f) bubbles_(c + rnd(-1500, 1500), F0 - rnd(0, 900), 1, 60);
        if (Math.random() < 0.2 * f && v.b) bubbles_(v.x, F0 + v.y - 1050, 1, 60);
      }
      const hold = (a, b, x, y) => {
        if (t < a || t >= b) return false;
        p.x = glide_(p.x, v.x - p.f * 400, 0.1, f);
        v.y = glide_(v.y, y, 0.08, f);
        v.x = glide_(v.x, x, 0.05, f);
        return true;
      };
      if (t >= 94 && t < 128) {
        // slowly down, face to face
        const u = sm01(94, 128, t);
        v.y = -1050 * (1 - u);
        p.y = -900 * (1 - sm01(94, 122, t));
        v.x = glide_(v.x, c + p.f * 300, 0.05, f);
        p.x = glide_(p.x, v.x - p.f * 420, 0.05, f);
      } else if (hold(128, 139, c + p.f * 260, -120) || hold(178, 189, v.x, -140)) {
        if (t > 128 && t < 129) look_("mid", 700, 2000, 5);
      } else if (t >= 139 && t < 152) {
        const u = (t - 139) / 13;
        v.x = p.x + p.f * (400 + 330 * Math.sin((u * Math.PI) / 2));
        v.y = -120 * (1 - u) - 560 * Math.sin(Math.pow(u, 0.8) * Math.PI);
      } else if (t >= 189 && t < 202) {
        const e = sm01(189, 202, t);
        v.x = p.x + p.f * (400 * Math.cos(e * Math.PI) - 170 * e);
        v.y = -Math.sin(e * Math.PI) * 860;
      } else if (t >= 224 && t < 246) {
        v.x = glide_(v.x, c, 0.05, f);
        p.x = glide_(p.x, v.x - p.f * 330, 0.1, f);
        v.y = glide_(v.y, -60, 0.1, f);
      } else if (t >= 246 && t < 272) {
        const u = (t - 246) / 26;
        scene_.up = u * u;
        v.y = -720 * sm01(0, 0.3, u) - 1500 * u * u;
        p.y = -1500 * u * u;
        v.x = glide_(v.x, p.x + p.f * 190, 0.2, f);
        if (Math.random() < 1.6 * f) bubbles_(v.x + rnd(-900, 900), F0 + v.y + rnd(-900, 500), 2, 60, 1);
        for (let i = 0; i < 2; i++)
          P_("streak", v.x + rnd(-1500, 1500), F0 + v.y - rnd(600, 2000), rnd(0.2, 0.4), rnd(20, 50), 6, {
            vy: rnd(3000, 5200),
            run: 0.05,
            rgb: wet_(i)
          });
      } else if (t >= 272 && t < 308) {
        const u = sm01(272, 284, t),
          w = cl((t - 292) / 16);
        v.y = -(2220 + 320 * u) * (1 - w * w);
        p.y = -(1500 + 420 * u) * (1 - w * w);
        v.x = glide_(v.x, p.x + p.f * lerp(560, 620, w), 0.08, f);
      } else if (t >= 308) p.y = 0;
      if (scene_.rain && t < 352)
        for (let i = 0; i < 3; i++)
          P_("streak", v.x + rnd(-2200, 2200), F0 - rnd(1700, 2700), rnd(0.35, 0.6), rnd(12, 26), 10, {
            vy: rnd(3400, 4600),
            vx: -200,
            run: 0.03,
            asp: 0.4,
            add: 0,
            rgb: wet_(i % 2),
            al: 0.8 * cl((352 - t) / 30)
          });
    }
  }
};
// in his shell: the dome alone, lying on the ground at y -340
const SHELL_ = { o: "shell", Lk: 1, Rk: 1, y: -340, x: 0, l: 0, p: 0, n: 0, tw: 0, rot: 0 };
// palms one after the other, far hand first: n of them from image st, one every `gap`; a foot is stamped with each
const harite_ = (st, n, gap, S) => {
  const L = [];
  for (let i = 0; i < n; i++) {
    const far = i % 2 === 0,
      t = st + i * gap;
    if (i)
      L.push([
        t - 2.4,
        {
          tw: far ? 0.5 : -0.5,
          l: 14,
          y: -170,
          ...(far ? { Su: -70, Sf: 128, Sh: 20, Lx: S.Lx + 90, Ly: 46 } : { Nu: -92, Nf: 124, Nh: 20, Rx: S.Rx + 70, Ry: 40 })
        }
      ]);
    L.push([
      t + 0.6,
      {
        x: 80,
        y: -200,
        l: 28,
        p: 10,
        n: -8,
        f: "shout",
        ...(far
          ? { tw: -0.8, Su: i % 4 ? 14 : 24, Sf: 2, Sh: 70, Nu: -100, Nf: 80, Lx: S.Lx + 110, Ly: 0 }
          : { tw: 0.9, Nu: i % 4 === 1 ? 6 : -8, Nf: 2, Nh: 70, Su: -80, Sf: 100, Rx: S.Rx + 40, Ry: 0 })
      },
      "x"
    ]);
  }
  return L;
};
CH.fuchi = {
  name: "FUCHI",
  kanji: "淵",
  style: "Wrestler",
  line: "An old wrestler of the deep pool: he grabs, he throws, and all his strength is the water on his skull.",
  superName: "Fuchi no Soko",
  own: {
    name: "The water in his dish",
    keys: ["S", "~then", "↓"],
    text: "His water skills spend it, a fall spills it: empty, he is weak. Crouch in a puddle of his to fill it."
  },
  kit: fuchiKit,
  place: "pool", // his arena (arenas.js)
  size: 1.14,
  hp: 1220,
  power: 1.16, // slow to walk, and his water runs out: once he has hold of you, it must count
  walk: 520,
  back: 430,
  jump: 2260,
  w: 700,
  tall: 1200,
  hurt: 250,
  eye: 84,
  leg: 0.62,
  lie: -95, // on the dome of his shell
  knees: { R: -1 },
  glow: POOL_,
  core: "226,252,246",
  wet: ["226,250,246", "104,206,200", "30,104,128", "12,34,58"],
  stars: [5, 2, 4],
  // (the gourd of his entrance; in a fight his hands are empty: `vis` 0)
  weapon: { tip: [330, 0], near: [120, 0] },
  S: {
    y: -130,
    p: 2,
    l: 12,
    n: 2,
    ht: 3,
    tw: 0.1,
    Su: 2,
    Sf: 46,
    Sh: 8,
    S: "open",
    w: -90,
    Nu: -62,
    Nf: 56,
    Nh: 8,
    N: "open",
    Lx: 250,
    Rx: -250,
    vis: 0
  },
  C: { y: -256, p: 4, l: 22, n: -2, Su: -26, Sf: 62, Nu: -76, Nf: 74, Lx: 272, Rx: -272 },
  AIR: { l: 18, p: 6, n: -6, Lh: -24, Ln: 74, Lr: -14, Rh: -152, Rn: -76, Rr: -14, Su: 8, Sf: 40, Nu: -30, Nf: 50, o: "main" },
  TUCK: { Lh: -6, Ln: 96, Rh: -170, Rn: -96, l: 26 },
  BALL: { Lh: 4, Ln: 116, Rh: -176, Rn: -112, l: 40, n: 24, Su: -60, Sf: 96, Nu: -70, Nf: 96 },
  DROP: { Lh: -56, Ln: 34, Lr: -20, Rh: -124, Rn: -34, Rr: -20, l: 10 },
  GUARD: { y: -164, p: 6, l: 20, n: 10, tw: 0.3, Su: 8, Sf: 80, Sh: 0, Nu: -26, Nf: 100, Nh: 0, N: "fist", Lx: 236, Rx: -250, o: "front" },
  CGUARD: { y: -262, p: 8, l: 28, n: 10, Su: 4, Sf: 82, Sh: 0, Nu: -28, Nf: 100, Nh: 0, N: "fist", o: "front" },
  JOLT: { Su: -4, Sf: 96, Nu: -36, Nf: 112 },
  PARRY: { y: -150, l: 2, tw: -0.3, Su: -24, Sf: 118, Nu: -56, Nf: 108, f: "calm", o: "front" },
  BEAT: [
    [{ Su: -66, Sf: 116 }, { y: -170, l: 22, tw: -0.5, Su: 10, Sf: 12, Sh: 60, x: 40, o: "main" }, { Su: 24 }],
    [{ Nu: -96, Nf: 90 }, { y: -110, l: 0, tw: 0.7, Nu: 58, Nf: 24, N: "open", x: 26 }, { Nu: 76 }],
    [{ Nu: -10, Nf: 116 }, { y: -220, l: 30, tw: 0.8, Nu: -54, Nf: 12, N: "open", x: 34 }, { Nu: -66 }]
  ],
  G: { s: 62, up: 22, run: 118, runUp: 40, heavy: 1, f: "leap", b: "leapB" },
  gait: { bob: 7, sway: 3, a: { Su: 8, Nu: -54 }, b: { Su: -6, Nu: -70 } },
  // he does not run: he charges, low, in small fast steps
  RUN: { y: -186, l: 44, p: 18, n: -18, Su: 12, Sf: 34, Nu: -16, Nf: 44 },
  stride: { tw: 0.3, bob: 12, a: { Nu: -28 }, b: { Nu: -4 } },
  last: { move: "H", from: 1150, line: -0.2, quake: 420, back: 2000 },
  ai: { far: ["sp1", "sp4", "sp1", "sp4"] },
  rush: { keys: ["L", "M", "L", "cM", "M", "K"], gap: 19, end: "cH", wait: 28 },
  // his wave on the ground
  shot(g, s, t, k) {
    if (s.kind !== "nami") return false;
    const out = cl((s.life - s.t) / 0.14);
    waveDraw(g, s.x, s.k * (0.4 + 0.6 * k) * (0.35 + 0.65 * out), t, s.f, cl(out * 2));
    if (Math.random() < 0.7)
      drops_(s.x + s.f * rnd(-60, 160) * s.k, F0 - rnd(60, 520) * s.k, 1, 500, { up: 420, an: s.f > 0 ? 0 : Math.PI, s: 0.8 });
    return true;
  },
  // what flies when he hits: water, more of it when his dish is full
  pop(p, x, y, k) {
    // (the water opens behind the one who is struck: his face stays seen)
    P_("splash", x + p.f * 90, y, 0.26, 150 * k, 360 * k, { rgb: wet_(0), al: 0.8, ro: rnd(0, 6), e: 0.25, back: 1 });
    P_("ring", x + p.f * 60, y, 0.32, 90 * k, 430 * k, { rgb: wet_(1), al: 0.7, e: 0.35, back: 1 });
    drops_(x, y, ((5 + 3 * fuchiKit.left(p)) * k) | 0, 1900 * k, { an: p.f > 0 ? 0 : Math.PI, sp: 1.1, up: 260 });
  },
  po(S, C, c, back) {
    const A = this.AIR,
      T = this.TUCK,
      D = this.DROP,
      air = { ...S, y: 0, Lk: 1, Rk: 1 },
      LIE = {
        ...S,
        Lk: 1,
        Rk: 1,
        rot: -86,
        y: this.lie,
        p: -4,
        l: -2,
        n: 10,
        Lh: -40,
        Ln: 60,
        Lr: 30,
        Rh: -70,
        Rn: 50,
        Rr: 30,
        Su: -150,
        Sf: 10,
        Nu: -30,
        Nf: 14,
        f: "closed"
      };
    return {
      // he breathes with his whole trunk; his hands never stop feeling for a hold
      stand: cycle(
        S,
        [
          [0, { y: S.y, l: S.l, n: S.n, Su: S.Su, Sf: S.Sf, Nu: S.Nu, Nf: S.Nf }],
          [0.25, { Su: S.Su + 7, Nu: S.Nu - 2 }],
          [0.5, { y: S.y - 10, l: S.l + 2.6, n: S.n - 3, Su: S.Su + 1, Sf: S.Sf + 9, Nu: S.Nu + 6, Nf: S.Nf - 6 }],
          [0.75, { Su: S.Su - 6, Nu: S.Nu + 5 }]
        ],
        190
      ),
      pre: c([[3.6, { y: -252, l: 30, p: 12, n: -6, Su: -110, Sf: 20, Nu: -130, Nf: 20 }]], 4),
      up: c(
        [
          [0, { Lh: -72, Ln: 8, Lr: -50, Rh: -112, Rn: -8, Rr: -50, y: 20, l: 4, Su: 62, Sf: 20, Nu: 50, Nf: 20 }],
          [6, { Lh: -60, Ln: 30, Rh: -122, Rn: -30, l: 6 }],
          [17, { ...A, ...T }],
          [30, { ...A }],
          [46, { ...A, ...D }]
        ],
        60,
        air
      ),
      drop: c(
        [
          [0, A],
          [10, { ...A, ...D }]
        ],
        40,
        air
      ),
      // no somersault for him: the long flat leap of a frog, hands first
      leap: c(
        [
          [0, { Lh: -118, Ln: 4, Lr: -60, Rh: -140, Rn: -2, Rr: -60, y: 20, l: 40, p: 20, n: -20, Su: 20, Sf: 12, Nu: 6, Nf: 14 }],
          [8, { l: 52, p: 26, n: -30, Lh: -136, Rh: -158, Su: 14, Nu: 0 }],
          [22, { ...A, ...T, l: 36, p: 14, n: -14, Su: 0, Nu: -20 }],
          [38, { ...A, l: 14 }],
          [48, { ...A, ...D }]
        ],
        60,
        air
      ),
      leapB: c(
        [
          [0, { Lh: -52, Ln: 6, Lr: -30, Rh: -84, Rn: -4, Rr: -40, y: 20, l: -8, p: -8, n: 8, Su: 40, Sf: 20, Nu: 20, Nf: 20 }],
          [12, { ...A, ...T, l: 6, p: 0, n: 6, Su: 30, Nu: 4 }],
          [34, { ...A, l: 8 }],
          [48, { ...A, ...D }]
        ],
        60,
        air
      ),
      land: c(
        [
          [0, { y: -160 }],
          [2.4, { y: -260, l: 26, p: 8, n: -4, Su: -30, Nu: -90 }],
          [12, back, "s"]
        ],
        12
      ),
      heavy: c(
        [
          [0, { y: -170 }],
          [2.4, { y: -268, l: 40, p: 14, n: -10, Lx: S.Lx + 34, Rx: S.Rx - 34, Su: -64, Sf: 6, Nu: -78, Nf: 8 }],
          [8, { y: -264 }],
          [21, back, "s"]
        ],
        21
      ),
      // two steps, and he is on you
      dash: c(
        [
          [2, { y: -220, l: 34, p: 16, n: -10, Rr: -26 }],
          [5, { y: -210, l: 50, p: 22, n: -24, Lx: S.Lx + 170, Ly: 40, Lr: 10, Rx: S.Rx - 90, Rr: -46, Su: 14, Sf: 16, Nu: -8, Nf: 22 }],
          [8, { Lx: S.Lx + 130, Ly: 0, Lr: 0, Rx: S.Rx - 40, Ry: 34 }],
          [12, { y: -220, l: 40, Lx: S.Lx + 60, Rx: S.Rx + 20, Ry: 0, Rr: 0 }],
          [19, back, "s"]
        ],
        19
      ),
      bdash: c(
        [
          [2, { y: -210, l: 22, p: 8 }],
          [7, { y: -70, l: -4, p: -4, n: 6, Lx: S.Lx + 70, Ly: 90, Lr: -20, Rx: S.Rx - 50, Ry: 64, Rr: -16, Su: 24, Nu: -30 }],
          [12, { y: -160, Lx: S.Lx + 40, Ly: 14, Lr: -6, Rx: S.Rx - 30, Ry: 0, Rr: 0 }],
          [15, { y: -240, l: 20, Ly: 0, Lr: 0 }],
          [23, back, "s"]
        ],
        23
      ),
      evade: c(
        [
          [1.6, { y: -200, l: -8, p: -6, x: -50 }],
          [
            6,
            {
              x: -210,
              y: -256,
              l: -38,
              p: -26,
              n: 30,
              tw: -0.5,
              Su: -140,
              Sf: 20,
              Nu: -150,
              Nf: 24,
              Lx: S.Lx - 40,
              Lr: 16,
              Rx: S.Rx - 230
            },
            "x"
          ],
          [14, { l: -34, Lx: S.Lx - 40, Rx: S.Rx - 230 }],
          [24, { ...S, x: -210, Lx: S.Lx - 210, Rx: S.Rx - 210 }, "s"]
        ],
        24
      ),
      fall: c(
        [
          [0, { ...LIE, y: LIE.y + 70, Lh: 10, Rh: -20, Su: 40, Nu: 50, n: -16, f: "hurt" }],
          [3, { ...LIE, l: 8, Lh: -10, Rh: -34, Su: -20, Nu: 20, f: "hurt" }, "x"],
          [9, { ...LIE, y: LIE.y + 60, rot: -98, Lh: -30, Rh: -60, Su: -110 }],
          [15, LIE, "x"]
        ],
        17,
        LIE
      ),
      // he rocks on the dome of his shell
      lie: cycle(
        LIE,
        [
          [0, { rot: -86, Lh: -40 }],
          [0.5, { rot: -91, Lh: -34 }]
        ],
        120
      ),
      grab: c(
        [
          [
            4,
            {
              x: 170,
              Lx: S.Lx + 180,
              y: -196,
              l: 36,
              p: 12,
              n: -10,
              tw: 0.3,
              Su: -8,
              Sf: 20,
              Sh: 0,
              Nu: -14,
              Nf: 18,
              Nh: 0,
              Rr: -20,
              f: "shout"
            },
            "x"
          ],
          [12, { Su: -6, Sf: 44, Nu: -12, Nf: 44, S: "fist", N: "grip" }],
          [19, { Lx: S.Lx + 180, Rx: S.Rx, Ry: 0 }],
          [24, { Ry: 24, Rx: S.Rx + 90 }],
          [29, { ...S, x: 170, Lx: S.Lx + 170, Rx: S.Rx + 170 }, "s"]
        ],
        29
      ),
      // the gourd over his skull: his dish is filled; then the foot of the ring
      intro: c(
        [
          [10, { Su: -60, Sf: 60, w: -80 }],
          [18, { Su: 74, Sf: 74, w: 190, y: -60, n: 6 }],
          [38, { Su: 80, Sf: 76, w: 202, n: 10, f: "closed" }],
          [47, { Su: 30, Sf: 20, w: 30, n: 0, f: "calm" }],
          [50, { vis: 0, S: "open" }],
          [57, { y: -30, l: -14, p: -8, n: 8, Rk: 1, Rh: 36, Rn: 44, Rr: 20, Su: 20, Sf: 20, Nu: 170, Nf: 10, N: "open", o: "kick" }],
          [61, { Rh: 46, y: -20 }],
          [66, { y: -240, l: 26, p: 8, n: -8, Rk: 0, Rx: S.Rx, Rr: 0, Su: -10, Nu: -80, Nf: 30, f: "shout", o: "main" }, "x"],
          [72, { y: -236, f: "calm" }],
          [86, S, "s"]
        ],
        88,
        { ...S, y: -40, l: 8, Su: -84, Sf: 20, w: -90, S: "grip", vis: 1, Nu: -100, Nf: 20, N: "rest", Lx: 150, Rx: -170 }
      ),
      // the old rite: the foot, then squatting, both arms wide: his hands are empty
      win: c(
        [
          [12, { y: -30, l: -14, p: -8, n: 8, Rk: 1, Rh: 30, Rn: 50, Rr: 20, Su: 20, Sf: 20, Nu: 170, Nf: 10, o: "kick" }],
          [20, { Rh: 46, Rn: 40, y: -20 }],
          [
            26,
            { y: -250, l: 26, p: 8, n: -8, Rk: 0, Rx: -280, Rr: 0, Lx: 280, Su: -50, Sf: 20, Nu: -100, Nf: 20, f: "shout", o: "main" },
            "x"
          ],
          [40, { y: -240, l: 16, Su: -70, Sf: 60, Nu: -80, Nf: 90, f: "calm" }],
          [58, { y: -246, l: 2, p: 0, n: 2, tw: 0, Su: 10, Sf: -6, Sh: 0, Nu: 170, Nf: 4, Nh: 0, f: "closed" }],
          [66, { Su: 6, Nu: 174 }]
        ],
        1e6
      ),
      // for his staged moves: at the belt, up, thrown down, bowed
      belt: c(
        [
          [
            3,
            {
              y: -204,
              l: 40,
              p: 12,
              n: -8,
              tw: 0.3,
              Su: -20,
              Sf: 8,
              Sh: 0,
              Nu: -24,
              Nf: 10,
              Nh: 0,
              S: "fist",
              N: "grip",
              Rr: -20,
              f: "shout"
            },
            "x"
          ],
          [14, { y: -240, l: 32, Su: -28, Nu: -32 }],
          [40, { l: 30 }]
        ],
        60
      ),
      heave: c(
        [
          [4, { y: -250, l: 30, p: 10, Su: -20, Sf: 14, Nu: -24, Nf: 16, S: "fist", N: "grip" }],
          [12, { y: -30, l: -18, p: -10, n: 14, Su: 56, Sf: 14, Nu: 50, Nf: 14, Rr: -10, f: "shout" }, "x"],
          [60, { l: -15 }]
        ],
        90
      ),
      dump: c(
        [
          [
            5,
            { y: -256, l: 64, p: 26, n: -26, tw: 0.6, Su: -56, Sf: 4, Nu: -60, Nf: 4, Lx: S.Lx + 60, Rx: S.Rx - 30, Rr: -40, f: "shout" },
            "x"
          ],
          [30, { l: 60 }],
          [44, { Lx: S.Lx + 60, Rx: S.Rx - 30 }],
          [58, back, "s"]
        ],
        60,
        { ...S, y: -30, l: -16, p: -10, n: 14, Su: 56, Sf: 14, Nu: 50, Nf: 14 }
      ),
      whirl: c(
        [
          [4, { y: -190, l: 14, p: 4, Su: -10, Sf: 20, Nu: -10, Nf: 20, Rx: S.Rx + 60, Ry: 40 }],
          [7, { flip: 0, y: -170, Ry: 0 }],
          [11, { flip: -1, y: -210, l: 40, p: 14, Su: -20, Nu: -24 }],
          [15, { y: -258, l: 64, p: 26, n: -24, Su: -56, Sf: 4, Nu: -60, Nf: 4, S: "open", N: "open", Rr: -40, f: "shout" }, "x"],
          [32, { l: 60 }],
          [38, { flip: -1, l: 26, y: -190, Rr: 0 }],
          [41, { flip: 0 }],
          [44, { flip: 1 }],
          [54, back, "s"]
        ],
        56,
        { ...S, y: -230, l: 34, p: 12, n: -8, Su: -26, Sf: 10, Nu: -30, Nf: 12, S: "fist", N: "grip", f: "shout" }
      ),
      bow: c(
        [
          [
            16,
            { y: -60, p: 12, l: 40, n: 60, ht: 16, Su: -76, Sf: 8, Sh: 0, Nu: -84, Nf: 8, Nh: 0, S: "open", N: "rest", f: "closed" },
            "s"
          ],
          [60, { l: 44, n: 66 }],
          [90, { n: 60 }]
        ],
        1e4,
        { ...S, y: -50, Lx: 180, Rx: -190 }
      ),
      // at the bottom of the water, before he takes hold again
      swim: c(
        [
          [8, { ...A, ...T, l: 30, Su: 10, Sf: 10, Nu: -10, Nf: 20, f: "calm" }],
          [30, { Lh: -100, Ln: 10, Lr: -50, Rh: -130, Rn: -10, Rr: -50, l: 50, p: 20, n: -30, Su: 16, Nu: 0 }],
          [60, { Lh: -70, Ln: 50, Rh: -140, Rn: -50, l: 34 }]
        ],
        90,
        air
      ),
      shut: c([[3, { ...SHELL_ }]], 1e4, air),
      // out of sight, down in the eddy
      lurk: cycle(
        { ...air, y: -300, l: 6, p: 0, n: -4, Su: -60, Sf: 30, Nu: -60, Nf: 30, f: "calm" },
        [
          [0, { n: -4 }],
          [0.5, { n: 0 }]
        ],
        40
      ),
      well: cycle(
        { ...air, y: -930, l: 0, p: 0, n: 16, Su: 66, Sf: 20, Nu: 60, Nf: 20, f: "shout" },
        [
          [0, { Su: 60, Sf: 26, Nu: 70, Nf: 8 }],
          [0.5, { Su: 78, Sf: 6, Nu: 52, Nf: 30 }]
        ],
        26
      )
    };
  },
  scenes: fuchiScenes,
  stages: { deep: deepStage },
  blows(S, C) {
    const F = this,
      B = o => blow(F, o),
      D = o => blow(F, o, C),
      J = o => blow(F, { air: 1, ...o });
    return {
      // the palm, at the face
      L: B({
        hi: 1,
        hit: "S",
        st: 6,
        ac: 3,
        rc: 11,
        dmg: 38,
        hs: 16,
        bs: 12,
        keys: [
          [3, { x: -6, l: 4, tw: 0.4, Su: -58, Sf: 122, Sh: 20 }],
          [6.6, { x: 80, Lx: S.Lx + 70, l: 26, p: 6, tw: -0.8, Su: 24, Sf: 4, Sh: 66, Nu: -110, Nf: 60, Rr: -14, f: "shout" }, "x"],
          [10, { l: 24 }]
        ]
      }),
      // both of them, with the step of a wrestler
      M: B({
        hit: ["S", "N"],
        st: 10,
        ac: 4,
        rc: 18,
        dmg: 70,
        hs: 21,
        bs: 15,
        push: 960,
        keys: [
          [5.6, { x: -10, y: -190, l: -2, tw: 0.1, Su: -96, Sf: 128, Nu: -120, Nf: 116, Lx: S.Lx + 30, Ly: 34 }],
          [8.6, { x: 20, l: 4, Lx: S.Lx + 130, Ly: 20 }],
          [
            11,
            {
              x: 210,
              Lx: S.Lx + 220,
              Ly: 0,
              y: -190,
              l: 34,
              p: 14,
              n: -10,
              tw: 0.1,
              Su: 4,
              Sf: 4,
              Sh: 74,
              Nu: -4,
              Nf: 2,
              Nh: 74,
              Rr: -34,
              f: "shout"
            },
            "x"
          ],
          [15, { x: 218, l: 32 }]
        ]
      }),
      // the slap that comes from behind him, his whole body with it
      H: B({
        hit: "N",
        st: 17,
        ac: 4,
        rc: 27,
        dmg: 118,
        hs: 28,
        bs: 18,
        push: 1000,
        big: 1,
        keys: [
          [8, { x: -40, y: -110, l: -16, p: -8, n: 8, tw: -0.9, Nu: 168, Nf: 26, Su: 6, Sf: 40, Lx: S.Lx - 20 }],
          [14.4, { x: -46, l: -20, Nu: 176, Nf: 14, tw: -1, Lx: S.Lx + 60, Ly: 44, y: -120 }],
          [
            18,
            {
              x: 190,
              Lx: S.Lx + 220,
              Ly: 0,
              y: -200,
              l: 34,
              p: 14,
              n: -8,
              tw: 1.1,
              Nu: 12,
              Nf: 2,
              Nh: 40,
              Su: -140,
              Sf: 40,
              Rr: -40,
              f: "shout"
            },
            "x"
          ],
          [21, { x: 206, l: 44, Nu: -34 }],
          [30, { Nu: -40, l: 42 }]
        ]
      }),
      // the foot of the ring: raised high, and the ground shakes under yours
      K: B({
        kick: 1,
        hit: "R",
        low: 1,
        st: 12,
        ac: 4,
        rc: 15,
        dmg: 58,
        hs: 19,
        bs: 13,
        reach: 760,
        keys: [
          [7, { x: 10, y: -30, l: -20, p: -10, n: 12, Rk: 1, Rh: 26, Rn: 40, Rr: 34, Su: 30, Sf: 30, Nu: 176, Nf: 10, o: "kick" }],
          [9.6, { y: -20, Rh: 38, Rn: 34 }],
          [12.6, { x: 90, y: -190, l: 22, p: 10, n: -6, Rk: 0, Rx: 300, Rr: 0, Su: -40, Sf: 20, Nu: -150, f: "shout" }, "x"],
          [18, { y: -200 }]
        ],
        ev: [[12.4, p => (quake(p, 420, 13), crown_(p.x + p.f * 420, 0.5))]]
      }),
      cL: D({
        low: 1,
        hit: "S",
        st: 6,
        ac: 3,
        rc: 10,
        dmg: 32,
        hs: 15,
        bs: 11,
        keys: [
          [3, { l: 14, tw: 0.4, Su: -70, Sf: 110 }],
          [6.6, { x: 60, Lx: C.Lx + 50, l: 42, p: 10, tw: -0.7, Su: -26, Sf: 2, Sh: 40, Nu: -120 }, "x"],
          [10, { l: 40 }]
        ]
      }),
      // the long arm, all along the ground
      cM: D({
        low: 1,
        hit: "N",
        st: 10,
        ac: 4,
        rc: 17,
        dmg: 62,
        hs: 21,
        bs: 14,
        keys: [
          [6, { x: -10, l: 6, tw: -0.9, Nu: -168, Nf: 26, Su: -20, Sf: 60 }],
          [
            11,
            { x: 120, Lx: C.Lx + 120, l: 58, p: 18, n: -26, tw: 1.1, Nu: -26, Nf: 0, Nh: 0, Su: -150, Sf: 20, Rr: -20, f: "shout" },
            "x"
          ],
          [14, { x: 130, tw: 1.2, Nu: -34 }],
          [18, { l: 56 }]
        ]
      }),
      // the shoulder, up from below
      cH: D({
        up: 1,
        hit: "Nf",
        st: 12,
        ac: 5,
        rc: 26,
        dmg: 96,
        hs: 26,
        bs: 16,
        launch: -2100,
        big: 1,
        reach: 690,
        keys: [
          [7, { x: -10, y: -268, l: 48, p: 16, n: -20, tw: -0.2, Nu: -90, Nf: 130, Su: -120, Sf: 60, Lx: C.Lx + 20 }],
          [9.6, { x: 0, l: 52 }],
          [
            13,
            {
              x: 150,
              Lx: C.Lx + 110,
              y: -120,
              l: 22,
              p: 8,
              tw: 1.1,
              n: -10,
              Nu: 0,
              Nf: 140,
              N: "fist",
              Su: -150,
              Sf: 30,
              Rr: -36,
              f: "shout"
            }
          ],
          [16.5, { x: 170, y: -20, l: -10, p: -6, n: 10, Nu: 58, Nf: 126, Rr: -46 }],
          [24, { l: -12 }]
        ]
      }),
      // seated on one hand, the leg mows
      cK: D({
        kick: 1,
        hit: "R",
        low: 1,
        kd: 1,
        st: 9,
        ac: 5,
        rc: 22,
        dmg: 58,
        hs: 20,
        bs: 12,
        reach: 640,
        keys: [
          [
            5,
            { y: -250, l: 0, p: -4, tw: -0.4, Lk: 1, Lh: -70, Ln: 60, Rk: 1, Rh: -96, Rn: 40, Nu: -120, Nf: 10, Su: -6, Sf: 60, o: "kick" }
          ],
          // (one leg under his shell, the other level and straight: it is short, nothing may hide it)
          [
            9,
            {
              x: 400,
              Lk: 1,
              Lh: -152,
              Ln: 34,
              Lr: -120,
              y: -228,
              l: -52,
              p: -34,
              n: 36,
              tw: 0.4,
              Rh: 5,
              Rn: 0,
              Rr: 20,
              Rz: 1.3,
              Nu: -146,
              Nf: 0,
              f: "shout"
            },
            "x"
          ],
          [17, { x: 426, Lk: 1, Rh: 3, l: -48, p: -34, n: 34, y: -230, Rz: 1.3, Rr: 20 }],
          [23, { x: 330, y: -250, Lk: 0, Lx: C.Lx + 200, Lr: 0, Rz: 1, Rh: -60, Rn: 60, Rr: 0, l: -10, p: -6, n: 6 }]
        ],
        // the wet foot throws a sheet of water along the ground before it
        ev: [
          [
            8,
            p => {
              for (let i = 0; i < 3; i++)
                P_("splash", p.x + p.f * (420 + 60 * i), F0 - 50 - 40 * i, 0.26, 90, 40, {
                  add: 0,
                  vx: p.f * (2300 + 500 * i),
                  vy: -120 * i,
                  drag: 5,
                  run: 0.12,
                  asp: 0.4,
                  rgb: wet_(i)
                });
              drops_(p.x + p.f * 520, F0 - 50, 9, 1900, { an: p.f > 0 ? -0.2 : Math.PI + 0.2, sp: 0.3, s: 0.9 });
            }
          ]
        ]
      }),
      // he lets himself fall on you, one hand flat: no guard of the legs holds that
      fH: B({
        over: 1,
        hit: "S",
        st: 23,
        ac: 4,
        rc: 27,
        dmg: 104,
        hs: 26,
        bs: 17,
        big: 1,
        keys: [
          [11, { x: 0, y: -30, l: -20, p: -10, n: 12, tw: 0.5, Su: 112, Sf: 12, Nu: -150, Nf: 30, Lx: S.Lx - 40, Rx: S.Rx + 20 }],
          [18, { x: 30, y: -16, l: -22, Su: 118, Lx: S.Lx + 60, Ly: 70 }],
          [21.6, { x: 120, l: 6, Lx: S.Lx + 170, Ly: 40 }],
          [24, { x: 300, Lx: S.Lx + 260, Ly: 0, y: -226, l: 62, p: 26, n: -30, tw: -0.8, Su: -10, Sf: 0, Rr: -56, f: "shout" }],
          [26.4, { x: 320, y: -262, l: 78, p: 30, n: -44, Su: -40, Rx: S.Rx + 40 }],
          [36, { l: 76 }]
        ],
        ev: [[26, p => (quake(p, 860, 15), crown_(p.x + p.f * 860, 0.8))]]
      }),
      jL: J({
        hit: "S",
        st: 5,
        ac: 7,
        rc: 9,
        dmg: 36,
        hs: 18,
        bs: 12,
        keys: [
          [3, { Su: -50, Sf: 120, tw: 0.4 }],
          [6, { Su: -28, Sf: 2, Sh: 50, l: 28, tw: -0.8 }, "x"],
          [13, { Su: -32 }]
        ]
      }),
      jM: J({
        hit: ["S", "N"],
        st: 8,
        ac: 6,
        rc: 13,
        dmg: 62,
        hs: 21,
        bs: 14,
        keys: [
          [5, { Su: 40, Sf: 110, Nu: 30, Nf: 110, l: -4 }],
          [9, { Su: -24, Sf: 4, Sh: 60, Nu: -32, Nf: 2, Nh: 60, l: 36, p: 12, f: "shout" }, "x"],
          [16, { l: 34 }]
        ]
      }),
      jH: J({
        hit: "N",
        st: 12,
        ac: 7,
        rc: 16,
        dmg: 96,
        hs: 25,
        bs: 17,
        spike: 1,
        big: 1,
        keys: [
          [7, { Nu: 150, Nf: 30, tw: -0.9, l: -18, p: -8, Su: 10, Sf: 30 }],
          [10, { Nu: 164, l: -22 }],
          [14, { Nu: 0, Nf: 2, tw: 1.1, l: 36, p: 14, Su: -140, f: "shout" }],
          [18, { Nu: -54, l: 48 }],
          [25, { Nu: -60 }]
        ]
      }),
      // both feet, all of him behind them
      jK: J({
        kick: 1,
        hit: ["L", "R"],
        st: 6,
        ac: 11,
        rc: 9,
        dmg: 58,
        hs: 20,
        bs: 12,
        keys: [
          [3, { ...F.TUCK, l: 12 }],
          [7, { Lh: -34, Ln: 0, Lr: 36, Rh: -46, Rn: 0, Rr: 36, l: -20, p: -14, Su: 150, Sf: 10, Nu: 160, Nf: 10, f: "shout" }, "x"],
          [17, {}]
        ]
      }),
      // Nami: he drives his water along the ground
      ...three("sp1", s =>
        B({
          name: "Nami",
          st: 15 - s,
          ac: 3,
          rc: 26,
          dmg: 0,
          noHit: 1,
          cine: s === 2 ? "nami" : 0,
          keys: [
            [8, { x: -20, y: -262, l: 26, p: 8, n: 0, tw: -0.8, Nu: -158, Nf: 14, Su: -140, Sf: 30 }],
            [12.6 - s, { x: -24 }],
            [
              16 - s,
              { x: 90, Lx: S.Lx + 90, y: -170, l: 18, p: 8, tw: 0.6, Nu: -2, Nf: 6, Nh: 50, Su: 6, Sf: 6, Sh: 50, Rr: -24, f: "shout" },
              "x"
            ],
            [28, { l: 16 }]
          ],
          ev: [
            [
              14 - s,
              p => {
                p.k.had = fuchiKit.pay(p);
              }
            ],
            [
              15 - s,
              p => {
                const k = p.k.had ? 0.8 + 0.16 * s : 0.62;
                crown_(p.x + p.f * 380, 0.8);
                shoot(p, {
                  kind: "nami",
                  h: 130,
                  x: p.x + p.f * 420,
                  v: 1500 + 380 * s,
                  dmg: 62 + 8 * s,
                  hs: 22,
                  bs: 15,
                  low: 1,
                  kd: s === 2 ? 1 : 0,
                  k,
                  life: p.k.had ? 1 + 0.2 * s : 0.6,
                  cine: s === 2 ? "nami" : 0,
                  wet: p.k.had
                });
                const w = shots[shots.length - 1];
                if (w && w.own === p) p.k.wave = w;
                SND.water(1.2);
              }
            ]
          ]
        })
      ),
      // Taki: the fall that goes up, and he with it
      ...three("sp2", s =>
        B({
          name: "Taki",
          up: 1,
          hit: ["S", "N"],
          st: 8,
          ac: 10,
          rc: 34 + 3 * s,
          dmg: 104 + 14 * s,
          hs: 30,
          bs: 18,
          reach: 640,
          launch: -2250,
          big: 1,
          inv: [0, 8 + 2 * s],
          leap: [8, 40, -560 - 120 * s],
          cine: s === 2 ? "taki" : 0,
          keys: [
            [5, { x: -10, y: -266, l: 34, p: 12, n: -4, Su: -70, Sf: 60, Nu: -90, Nf: 60, f: "closed" }],
            [
              9,
              {
                x: 110,
                y: -20,
                l: -8,
                p: -6,
                n: 12,
                tw: 0.3,
                Su: 78,
                Sf: 6,
                Sh: 60,
                Nu: 70,
                Nf: 6,
                Nh: 60,
                Lk: 1,
                Lh: -78,
                Ln: 10,
                Lr: -40,
                Rk: 1,
                Rh: -116,
                Rn: -10,
                Rr: -40,
                f: "shout"
              },
              "x"
            ],
            [22, { Lh: -40, Ln: 60, Rh: -140, Rn: -60 }],
            [36, { Lh: -60, Ln: 30, Rh: -120, Rn: -30, Su: 20, Sf: 30, Nu: 0, Nf: 40 }],
            [40, { Lk: 0, Rk: 0, Lr: 0, Rr: 0, y: -240, Lx: S.Lx + 110, Rx: S.Rx + 110 }]
          ],
          ev: [
            [
              7,
              p => {
                const x = p.x + p.f * 430,
                  had = fuchiKit.pay(p);
                p.k.had = had;
                pillar_({ x, h: had ? 1250 + 180 * s : 620, w: had ? 330 : 210, life: had ? 0.8 : 0.45 });
                crown_(x, had ? 1.5 : 0.8);
                quake(p, 230, 12);
                SND.water(1.6);
              }
            ],
            [36, p => p.k.had && fuchiKit.puddle(p, p.x + p.f * 120)]
          ]
        })
      ),
      // Harite: five palms, and a step with each
      ...three("sp3", s =>
        B({
          name: "Harite",
          hit: ["S", "N"],
          st: 9 - s,
          ac: 26,
          rc: 22,
          gap: 6,
          multi: 5,
          dmg: 22 + 2 * s,
          hs: 20,
          bs: 11,
          push: 420,
          big: 0,
          mark: 0.5,
          reach: 640,
          last: { dmg: 48 + 6 * s, hs: 28, big: 1, kd: 1, push: 1500, stage: 1, mark: 0.9 },
          cine: s === 2 ? "harite" : 0,
          keys: [
            [5, { x: -10, y: -190, l: 10, tw: 0.6, Su: -80, Sf: 126, Nu: -30, Nf: 50, Lx: S.Lx + 20 }],
            ...harite_(9 - s, 5, 6, S),
            [40, { l: 28 }]
          ],
          ev: Array.from({ length: 5 }, (_, i) => [
            9 - s + i * 6,
            p => {
              SND.swish(0.7);
              p.vx = p.f * 1900;
              smoke_(p.x + p.f * 200, F0 - 10, 2, 500, { flat: 1, s: 80 });
              if (p.b) drops_(...dishAt(p, 90), 2, 300, { up: 200, s: 0.7 });
            }
          ])
        })
      ),
      // Uzu: he goes down in an eddy. It opens again under the other one's feet, and his hands come out of it
      ...three("sp4", s =>
        B({
          name: "Uzu",
          noHit: 1,
          hit: "S",
          st: 52 - 5 * s,
          ac: 4,
          rc: 30,
          dmg: 0,
          gone: [23, 49 - 5 * s],
          inv: [10, 53 - 5 * s],
          grab: { range: 470, dmg: 128 + 16 * s, scene: s === 2 ? "maelstrom" : "uzu" },
          keys: [
            [7, { y: -262, l: 24, p: 6, n: 4, Su: -30, Sf: 10, Nu: -146, Nf: 6, f: "closed" }],
            [11, { y: -270, Su: 40, Sf: 20, Nu: 30, Nf: 20, l: 6 }],
            [12, { Lk: 1, Rk: 1, Lh: -90, Ln: 0, Rh: -90, Rn: 0 }],
            [23, { y: -1520, l: 0, p: 0, n: 0, Su: 86, Sf: 4, Nu: 80, Nf: 4 }],
            [48 - 5 * s, { y: -1520, Su: 76, Sf: 14, Nu: 70, Nf: 14, f: "shout" }],
            [52 - 5 * s, { y: -420, l: 4, n: 14 }],
            [56 - 5 * s, { y: -60, l: -8, p: -6, n: 14, Lk: 0, Rk: 0, Lx: S.Lx, Rx: S.Rx, Su: 66, Sf: 20, Nu: 60, Nf: 20 }, "s"],
            [62 - 5 * s, { Su: 62, Sf: 40, Nu: 56, Nf: 40, S: "fist", N: "fist" }],
            [70 - 5 * s, { y: -90, S: "open", N: "open" }]
          ],
          ev: [
            [
              9,
              p => {
                stand_({
                  x: p.x,
                  life: 0.5,
                  draw: (g, q, u) => eddyDraw(g, q.x, 1.25 * cl(q.t / 0.08) * cl(u * 4), clk, cl(q.t * 20) * cl(u * 4))
                });
                SND.water(1);
              }
            ],
            [
              20,
              p => {
                crown_(p.x, 1);
                if (!p.k.dived) p.k.had = fuchiKit.pay(p);
                p.k.dived = 1;
                if (p.k.had) fuchiKit.puddle(p, p.x);
              }
            ],
            [28 - 5 * s, p => fuchiKit.eddy(p)],
            [
              48 - 5 * s,
              p => {
                const o = other(p),
                  q = STAND.find(q => q.eddy && q.own === p),
                  x = q ? q.x : o.x;
                p.f = x > p.x ? 1 : -1;
                p.x = cl(x - p.f * 150, -ARENA, ARENA);
                p.k.dived = 0;
              }
            ],
            [
              51 - 5 * s,
              p => {
                crown_(p.x, 1.4);
                shk = Math.max(shk, 10);
                SND.water(1.4);
              }
            ]
          ]
        })
      ),
      // (the other palm, for his staged move)
      pF: B({
        hi: 1,
        hit: "S",
        mark: 0.4,
        st: 6,
        ac: 3,
        rc: 12,
        dmg: 38,
        keys: [
          [3, { x: 0, l: 6, tw: 0.6, Su: -80, Sf: 126, Sh: 20, Nu: -60, Nf: 90 }],
          [6.6, { x: 80, Lx: S.Lx + 110, l: 28, p: 10, n: -8, tw: -0.8, Su: 16, Sf: 2, Sh: 70, Nu: -100, Nf: 80, f: "shout" }, "x"],
          [10, { l: 26 }]
        ]
      }),
      pN: B({
        hi: 1,
        mark: 0.4,
        hit: "N",
        st: 6,
        ac: 3,
        rc: 12,
        dmg: 38,
        keys: [
          [3, { x: 0, l: 4, tw: -0.5, Nu: -92, Nf: 124, Nh: 20 }],
          [6.6, { x: 80, Rx: S.Rx + 60, l: 26, p: 6, tw: 0.9, Nu: -16, Nf: 2, Nh: 68, Su: -70, Sf: 100, f: "shout" }, "x"],
          [10, { l: 24 }]
        ]
      }),
      super: B({
        name: "",
        rank: 5,
        super: 1,
        hit: ["S", "N"],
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
          [5, { x: -30, y: -262, l: 20, p: 8, Su: -110, Sf: 60, Nu: -120, Nf: 50 }],
          [
            9.6,
            {
              x: 380,
              Lx: S.Lx + 400,
              Rx: S.Rx + 280,
              y: -220,
              l: 46,
              p: 18,
              n: -20,
              Su: 2,
              Sf: 6,
              Nu: -8,
              Nf: 6,
              Rr: -44,
              f: "shout"
            },
            "x"
          ],
          [18, { x: 400, S: "fist", N: "grip" }]
        ]
      }),
      // Kōra: into his shell, straight down; it bounces, once
      jS: J({
        name: "Kōra",
        rank: 4,
        dive: 1,
        hit: "L",
        st: 10,
        ac: 40,
        rc: 8,
        dmg: 88,
        hs: 27,
        bs: 16,
        big: 1,
        kd: 1,
        reach: 470,
        ev: [
          [
            1,
            p => {
              p.vy = Math.min(p.vy * 0.1, -260);
              p.vx *= 0.3;
              p.k.shell = 1;
            }
          ],
          [
            9,
            p => {
              p.vy = 3200;
              p.vx = p.f * 460;
              p.gT = 0.25;
            }
          ]
        ],
        keys: [
          [5, { ...F.BALL, y: -120, l: 44 }],
          [6, { ...SHELL_, rot: 14 }],
          [9, { rot: -8 }],
          [13, { rot: 4 }],
          [50, { rot: 0 }]
        ]
      }),
      jB: J({
        hit: "L",
        st: 2,
        ac: 14,
        rc: 40,
        dmg: 34,
        hs: 20,
        bs: 12,
        kd: 1,
        rank: 4,
        reach: 430,
        keys: [
          [0, SHELL_],
          [7, { rot: 13 }],
          [15, { rot: -4 }],
          [19, { ...F.BALL, y: -60, rot: 0, o: "main" }],
          [27, { ...F.AIR, ...F.DROP, y: 0 }]
        ]
      })
    };
  }
};
