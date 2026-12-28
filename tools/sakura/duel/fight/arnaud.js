// ── 剣 Arnaud: a musketeer, a rapier. Upright, light on his feet, the longest and thinnest line of all; he wins by the distance ──
// ── The measure ──
// The last hand's breadth of his blade is worth more: 1.35 times, a dry high note, a white star, and a guard wears twice.
// Nearer, the blade only pushes. When the other one stands where his thrust (M) would reach with that end, the point shines.
const POINT_ = 250, // how much of the blade it is
  PINK_ = "255,170,190";
Object.assign(SND, {
  // the steel sings: one high note, short
  ting(k = 1) {
    tone(2637, 0.3, 0.13 * k);
    tone(3951, 0.14, 0.05 * k);
    noise(0.02, 6400, "highpass", 0.2 * k);
  }
});
// a needle of light from A to B, thin at both ends, brightest two thirds of the way
const needle_ = (g, A, B, w, rgb, al, at = 0.66) => {
  const dx = B[0] - A[0],
    dy = B[1] - A[1],
    L = Math.hypot(dx, dy) || 1,
    nx = (-dy / L) * w,
    ny = (dx / L) * w,
    M = [A[0] + dx * at, A[1] + dy * at];
  g.fillStyle = `rgba(${rgb},${al})`;
  g.beginPath();
  g.moveTo(A[0], A[1]);
  g.lineTo(M[0] + nx, M[1] + ny);
  g.lineTo(B[0], B[1]);
  g.lineTo(M[0] - nx, M[1] - ny);
  g.fill();
};
// a star of four needles, thin
const glint_ = (g, x, y, r, rgb, al, ro = 0) => {
  for (let i = 0; i < 4; i++) {
    const a = ro + (i * Math.PI) / 2,
      z = r * (i % 2 ? 0.55 : 1),
      E = [x + Math.cos(a) * z, y + Math.sin(a) * z];
    needle_(g, [x, y], E, r * 0.075, rgb, al * 0.6, 0.06);
    needle_(g, [x, y], [x + (E[0] - x) * 0.7, y + (E[1] - y) * 0.7], r * 0.045, "255,255,255", al, 0.06);
  }
};
// where the point of his rapier is, and the way it looks
const point_ = p => {
  const A = at2(p, p.b, ap(p.b.blade, 100, -2)),
    B = at2(p, p.b, ap(p.b.blade, ...p.c.weapon.tip)),
    L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1;
  return { A, B, u: [(B[0] - A[0]) / L, (B[1] - A[1]) / L] };
};
// a thrust seen: the steel is a line of light, it goes on a little after the point. k: how far it has faded
const thrust_ = (g, p, k, z = 1) => {
  const { A, B, u } = point_(p),
    E = [B[0] + u[0] * 330 * z * k, B[1] + u[1] * 330 * z * k];
  needle_(g, A, E, 13 * k * z, p.c.glow, 0.5 * k, 0.8);
  needle_(g, A, E, 5 * k * z, "255,255,255", 0.95 * k, 0.8);
};
// his cape open in the air, thrown over the picture (the drawing of his sheet)
const cloak_ = (g, x, y, z, ro, al = 1, f = 1) => extra_("arnaud", g, "cape", x, y, z, ro, al, f);
// in a staged move: the needle of the thrust he is at
const needles_ = g => {
  const p = scene_ && scene_.p,
    m = p && p.shown;
  if (!m || !m.point || !p.b || p.b.q.vis < 0.5) return;
  const s = p.s - m.st;
  if (s > -1.2 && s < 9) thrust_(g, p, s < 0 ? 0.6 : 1 - s / 9, 1.5);
};
// the eight thrusts of his super: [image, blow, side (-1: from behind him), how far, how high]; the ninth is the lunge
const NINE_ = [
  [100, "M", 1, 0, 0],
  [118, "down_", 1, 70, -1500],
  [134, "jM", 1, 1010, -560],
  [148, "jM", -1, 1010, -560],
  [160, "cM", 1, 0, 0],
  [170, "L", -1, 0, 0],
  [179, "jM", -1, 1010, -640],
  [187, "L", 1, 0, 0]
];
// what they leave: threads through one point, one for each, then the figure they make, a compass rose. It closes at the end
const ROSE_AT = [0, 90, 45, -45, 22.5, 67.5, -67.5, -22.5].map(a => (a * Math.PI) / 180);
const rose_ = (g, p, x, y, t) => {
  const n = scene_.n || 0,
    art = p.c.engraved,
    shut = cl((t - 252) / 22),
    k = 1 - shut * shut * shut * 0.97,
    turn = shut * shut * 1.2,
    w = 1 / Math.max(0.12, k);
  if (!n || t > 274) return;
  g.save();
  g.translate(x, y);
  g.rotate(turn);
  g.scale(k, k);
  const thread = (a, R_, u) => {
    const s = Math.sin(t * 0.21 + a * 5) * 5 * (1 - shut),
      c = Math.cos(a) * R_,
      e = Math.sin(a) * R_;
    for (const [lw, cc] of art
      ? [
          [11, "rgba(246,238,220,.85)"],
          [4.4, "rgba(188,52,74,1)"]
        ]
      : [
          [30, `rgba(${PINK_},.24)`],
          [13, `rgba(${PINK_},.7)`],
          [5, "rgba(255,240,244,1)"]
        ]) {
      g.strokeStyle = cc;
      g.lineWidth = lw * w * 0.9;
      g.beginPath();
      g.moveTo(-c, -e);
      g.quadraticCurveTo(-Math.sin(a) * s, Math.cos(a) * s, -c + 2 * c * u, -e + 2 * e * u);
      g.stroke();
    }
  };
  const made = cl((t - 214) / 26);
  // the points of the rose: a light side, a dark one
  if (made > 0)
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8,
        z = i % 4 === 0 ? 1 : i % 2 === 0 ? 0.62 : 0.4,
        L_ = 640 * z * made,
        b = (art ? 104 : 132) * (i % 2 ? 0.8 : 1) * made;
      for (const q of [-1, 1]) {
        g.fillStyle = art
          ? q > 0
            ? `rgba(188,52,74,${0.75 * made})`
            : `rgba(246,238,220,${0.9 * made})`
          : `rgba(${q > 0 ? "255,232,238" : "214,58,98"},${(q > 0 ? 0.95 : 0.82) * made})`;
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(Math.cos(a) * L_, Math.sin(a) * L_);
        g.lineTo(Math.cos(a + (q * Math.PI) / 8) * b, Math.sin(a + (q * Math.PI) / 8) * b);
        g.fill();
      }
    }
  for (let i = 0; i < Math.min(8, n); i++)
    thread(ROSE_AT[i], i < 2 ? 760 : i < 4 ? 640 : 470, 1 - Math.pow(1 - cl((t - NINE_[i][0]) / 7), 3));
  if (made > 0)
    for (const q of [300, 326]) {
      g.strokeStyle = art ? "rgba(188,52,74,.9)" : "rgba(255,232,238,.95)";
      g.lineWidth = (q > 310 ? 3 : 6) * (art ? 1 : 1.7) * w;
      g.beginPath();
      g.arc(0, 0, q, -Math.PI / 2, -Math.PI / 2 + TAU * made);
      g.stroke();
    }
  g.restore();
  if (n > 8) glint_(g, x, y, 300 * (0.5 + 0.5 * shut + 0.1 * Math.sin(t * 0.5)), art ? "188,52,74" : PINK_, 1, turn);
};
// ── his hat, when it is not on his head (`bare`, body.js) ──
// where it sits, in the room; how it leans
const hatAt_ = p => {
  const J = p.body.look.R.joints.hat;
  return at2(p, p.b, ap(p.b.HAT, J[0], J[1] - 14));
};
// the hat alone, its plume behind it. f: the side it looks at
const hat_ = (g, x, y, f, ro) => {
  g.save();
  g.translate(x, y);
  g.rotate(ro);
  extra_("arnaud", g, "plume", -f * 250, -110, 2.1, 0, 1, f < 0 ? 1 : -1);
  extra_("arnaud", g, "hat", 0, 0, 1.62, 0, 1, f < 0 ? 1 : -1);
  g.restore();
};
// the same in ink, for the final blow, where everybody is a shape
let hatInk_ = null;
const hatShape_ = (g, x, y, f, ro, al) => {
  if (!hatInk_) {
    hatInk_ = mk(640, 480);
    const c = hatInk_.getContext("2d");
    c.scale(0.5, 0.5);
    hat_(c, 640, 560, 1, 0);
    c.globalCompositeOperation = "source-in";
    c.fillStyle = "rgb(11,8,15)";
    c.fillRect(0, 0, 1280, 960);
  }
  g.save();
  g.translate(x, y);
  g.rotate(ro);
  g.scale(2 * f, 2);
  g.globalAlpha = al;
  g.drawImage(hatInk_, -320, -280);
  g.restore();
};
// in his super: it goes up, out of sight, and is back on his head at HAT_ON
const HAT_ON = 354;
const flying_ = (g, p, t) => {
  const h = scene_.hat,
    f = p.f;
  if (!h) return;
  if (h.back) {
    const [x, y] = hatAt_(p),
      u = cl((t - HAT_ON + 42) / 42);
    // (a leaf: it swings, less and less, and lands straight)
    if (u > 0)
      hat_(g, x + Math.sin(u * 9.4) * 190 * (1 - u), lerp(y - 1350, y, u * (0.8 + 0.2 * u)), f, Math.cos(u * 9.4) * 0.34 * (1 - u));
    return;
  }
  const k = t - h.t;
  if (k < 60) hat_(g, h.at[0] - f * k * 5, h.at[1] - 92 * k + 0.52 * k * k, f, -f * k * 0.21);
};
// ── the lamps of the bridge: one light dies at each of the nine thrusts, the great rose of the church last; they are all lit again
// when his hat is back. Over each one the darker of two colours is kept, the picture's or the night's:
// the glass and its glow go out, the bars and the walls that were dark stay as they are
// [thrust, x, y, half width, half height, how far: 0 a pane near us, 1 one in the haze, 2 the glow of a lamp on what is around it] in the
// arena's `main` picture; `near`: in its near one (../arenas/)
const LAMPS_ = [
    [0, 602, 660, 19, 32, 1],
    [0, 590, 665, 120, 130, 2],
    [1, 1551, 655, 19, 32, 1],
    [1, 1560, 660, 125, 135, 2],
    [2, 376, 356, 34, 31, 0],
    [2, 370, 665, 40, 42, 0],
    [3, 1648, 521, 30, 31, 0],
    [3, 1800, 512, 30, 32, 0],
    [3, 1958, 505, 30, 33, 0],
    [4, 312, 810, 88, 44, 0],
    [4, 20, 632, 32, 50, 0],
    [5, 1884, 810, 140, 48, 0],
    [5, 1744, 762, 16, 20, 0],
    [6, 1604, 650, 36, 43, 0],
    [6, 1809, 642, 35, 42, 0],
    [6, 2022, 636, 36, 45, 0],
    [6, 1739, 378, 34, 12, 0],
    [6, 1956, 363, 38, 13, 0],
    [6, 1812, 342, 76, 80, 0, 1],
    [6, 1812, 342, 200, 200, 2, 1],
    [7, 705, 682, 138, 44, 1],
    [7, 1262, 716, 52, 38, 1],
    [7, 1465, 690, 38, 70, 1],
    [7, 887, 744, 9, 11, 1],
    [7, 1097, 743, 9, 11, 1],
    [7, 935, 790, 9, 11, 1],
    [7, 1143, 868, 20, 15, 1],
    [7, 1215, 795, 22, 10, 1],
    [8, 921, 610, 31, 31, 1],
    [8, 867, 628, 13, 31, 1],
    [8, 978, 623, 13, 31, 1],
    [8, 867, 742, 15, 21, 1],
    [8, 922, 737, 15, 27, 1],
    [8, 978, 742, 15, 21, 1],
    [8, 1122, 624, 64, 38, 1]
  ],
  outs_ = {};
const lamps_ = (W, H, gy, par, al) => {
  const T = scene_.t,
    n = Math.max(W * 1.16, (H * 2048) / 1152) / 2048,
    bs = Math.max(W * 1.12, H * 1.42) / 1536,
    s = bs * 0.75;
  if (!outs_.t) {
    outs_.x = gl.getExtension("EXT_blend_minmax");
    // the night's colour in the middle, white at the edges: white changes nothing
    outs_.t = [
      [66, 74, 104],
      [112, 120, 138],
      [126, 104, 112]
    ].map((C, i) => {
      const c = mk(64, 64),
        g = c.getContext("2d"),
        I = g.createImageData(64, 64);
      for (let k = 0; k < 4096; k++) {
        const x = Math.abs((k % 64) - 31.5) / 31.5,
          y = Math.abs((k >> 6) - 31.5) / 31.5,
          d = i < 2 ? cl((Math.max(x, y) - 0.78) / 0.22) : cl(Math.hypot(x, y)),
          u = d * d * (3 - 2 * d);
        C.forEach((v, j) => (I.data[4 * k + j] = lerp(v, 255, u)));
        I.data[4 * k + 3] = 255;
      }
      g.putImageData(I, 0, 0);
      return tex(c);
    });
  }
  if (!outs_.x || al < 0.9) return;
  gl.blendEquation(outs_.x.MIN_EXT);
  LAMPS_.forEach(([i, x, y, w0, h0, far, near], j) => {
    const t = T - (i < 8 ? NINE_[i][0] : 212);
    // (it flickers once, then it is out; back, they run from one end of the quay to the other)
    if (t < 0 || (t > 2 && t < 5) || T > HAT_ON + 2 + j * 0.5) return;
    const z = near ? n : s,
      w = w0 * 1.2,
      h = h0 * 1.2,
      X_ = near ? W / 2 - 1024 * n + par * 0.3 : W / 2 - 768 * bs + par * 0.15,
      Y_ = near ? Math.min(0, (gy - H * 0.87) * 0.2) - H * 0.1 : gy - 800 * bs;
    draw(outs_.t[far], [(z * w) / 32, 0, X_ + z * (x - w), 0, (z * h) / 32, Y_ + z * (y - h)], 64, 64, 0, { far: 0.001 });
  });
  gl.blendEquation(gl.FUNC_ADD);
};
const GLOVE_LIFE = 6;
const arnaudKit = {
  // is the other one at the end of this thrust, neither nearer nor out of it?
  measured: (p, o, m) => !!m.point && (o.x - p.x) * p.f > m.reach + (o.c.hurt || 150) - POINT_,
  // how far from him his thrust touches, the step it takes included
  span: p => {
    const m = p.c.mv.M;
    return m.reach + (m.step_ = m.step_ || evalAnim(m.anim, m.st + 1, {}).x * p.c.size);
  },
  touch(p, o, m, g) {
    if (m.key === "jS") p.k.hop = 1;
    if (!g) arnaudKit.duel(p, o, m);
    if (!m.point) return;
    const far = arnaudKit.measured(p, o, m);
    // (read by land() right after: near, he is pushed back to where the blade is long enough)
    m.push = far ? 420 : 2100;
    if (!far) return;
    did(p, "measure");
    if (g) o.gd -= m.gd || (m.big ? 24 : m.rank > 1 ? 14 : 8);
    else hurt(p, o, m.dmg * 0.35);
    const { B } = point_(p);
    SND.ting(m.big ? 1.3 : 1);
    P_("flare", B[0], B[1], 0.26, 80, 420, { e: 0.3 });
    fx.push({ c: "line", x: B[0], y: B[1], an: Math.PI / 2, k: 0.42, a: 0, l: 0.2, rgb: "255,255,255" });
  },
  // the glove on the ground: whoever touches the other first hits harder
  duel(p, o, m) {
    const q = STAND.find(q => q.glove && q.t < q.life && q.down);
    if (!q) return;
    q.t = q.life + 1;
    hurt(p, o, ((m && m.dmg) || 40) * 0.3);
    did(p, "duel");
    washIt(PINK_, 0.35);
    ring(o.x, F0 + o.y - 820, 900, PINK_, 0.45);
    P_("shock", o.x, F0 + o.y - 820, 0.4, 100, 760, { rgb: PINK_, e: 0.4 });
    SND.ting(1.6);
    SND.bell();
    say4(p, "Touché", "good");
  },
  hurt(p, o, m) {
    if (m) arnaudKit.duel(o, p, m);
  },
  // the head is gone, and the hat before it: it goes its own way, and settles on the ground
  headless(p, o, H) {
    p.body.bare = true;
    const [x, y] = hatAt_(p),
      f = p.f;
    stand_({
      x,
      y,
      a: 0,
      vx: H.vx * 0.5 - f * 260,
      vy: H.vy * 0.8,
      life: 30,
      step(q, d) {
        if (q.y >= F0 - 60) return;
        q.vy = Math.min(q.vy + 3300 * d, 760);
        q.x += (q.vx + Math.sin(q.t * 5) * 300 * (q.vy > 0)) * d;
        q.y = Math.min(F0 - 60, q.y + q.vy * d);
        q.a = q.y < F0 - 60 ? (q.vy < 0 ? q.a - f * 8 * d : Math.cos(q.t * 5) * 0.4) : 0;
      },
      draw(g, q) {
        if (inkT < 0.99) hat_(g, q.x, q.y, f, q.a);
        if (inkT > 0.01) hatShape_(g, q.x, q.y, f, q.a, inkT);
      }
    });
  },
  step(p, o, d) {
    const k = p.k,
      m = p.mv;
    // (a staged move cut short leaves him his hat)
    if (p.body.bare && !p.body.cutAt) p.body.bare = false;
    // both boots on his head: he bounces off it, up and back, and may strike again
    if (k.hop) {
      k.hop = 0;
      if (p.st === "move" && m && m.dive) {
        setSt(p, "air", "flipB", 3);
        p.y = Math.min(p.y, -500);
        p.vy = -3300;
        p.vx = -p.f * 620;
        p.air = {};
        SND.swish(0.6);
        did(p, "bounce");
      }
    }
    // behind the cape: one blow, one shot, swallowed
    if (p.st === "move" && m && m.cloak && p.s >= m.cloak[0] && p.s <= m.cloak[1] && !k.ate) {
      const q = shots.find(q => q.own === o && q.t < 9 && Math.abs(q.x - p.x) < 620),
        w = o.mv,
        blow_ =
          o.st === "move" && w && !w.noHit && !w.counter && !w.grab && o.s >= w.st - 1 && o.s <= w.st + (w.ac || 0) && touches(o, p, w);
      if (q || blow_) {
        k.ate = 1;
        if (q) q.t = 99;
        else if (o.y === 0) {
          setSt(o, "hit", "recoil", 3);
          o.stunT = 40;
          o.vx = 0;
        }
        did(p, "swallow");
        gain(p, 16);
        hs = Math.max(hs, 7);
        SND.drum(0.5);
        SND.swish(1.4);
        say4(p, "Swallowed", "good");
        smoke_(p.x + p.f * 300, F0 - 760, 6, 900, { s: 120 });
      }
    }
    if (p.st !== "move") k.ate = 0;
  },
  draw(p, o, g, t) {
    const m = p.mv,
      art = p.c.engraved;
    if (!p.b || p.b.q.vis < 0.5) return;
    if (p.st === "move" && m && m.point) {
      const s = p.s - m.st;
      if (s > -1.2 && s < 8) thrust_(g, p, s < 0 ? 0.6 : 1 - s / 8, m.big ? 1.3 : 1);
    }
    // the measure: the point shines while the other one stands where it would bite
    const D = (o.x - p.x) * p.f - arnaudKit.span(p) - (o.c.hurt || 150);
    k_: if (free(p) && p.y === 0 && phase === "fight" && !down_(o)) {
      p.k.lit = (p.k.lit || 0) + ((D < 20 && D > -POINT_ ? 1 : 0) - (p.k.lit || 0)) * 0.3;
      if (p.k.lit < 0.05) break k_;
      const { B } = point_(p),
        z = p.k.lit * (0.86 + 0.14 * Math.sin(t * 17));
      glint_(g, B[0], B[1], 230 * z, art ? "150,40,60" : p.c.glow, 0.95 * p.k.lit, 0.12 * Math.sin(t * 3));
    } else p.k.lit = 0;
    if (p.st === "move" && m && m.cloak) arnaudKit.cloak(p, g, m);
  },
  // the cape goes over him, from behind his shoulder to the ground on the other side
  cloak(p, g, m) {
    const [a, z] = m.cloak,
      u = (p.s - a + 3) / (z - a + 6);
    if (u < 0 || u > 1) return;
    const e = u < 0.5 ? 2 * u * u : 1 - Math.pow(2 - 2 * u, 2) / 2,
      x0 = p.k.capeX === undefined ? p.x : p.k.capeX,
      f = p.k.capeF || p.f;
    cloak_(
      g,
      x0 + f * (-260 + 900 * e),
      F0 - 760 - 330 * Math.sin(u * Math.PI),
      1.1 + 1.5 * Math.sin(u * Math.PI),
      f * (-0.9 + 1.9 * e),
      cl(u * 7) * cl((1 - u) * 5),
      -f
    );
  },
  play(p, o, a, c, d) {
    if (!level || p.y < 0 || !free(p) || p.flurry > 0) return;
    const D = Math.abs(o.x - p.x),
      far = arnaudKit.span(p) + (o.c.hurt || 150),
      at = D < far && D > far - POINT_ + 30,
      open = !(o.inv > 0) && !down_(o) && o.y === 0;
    // too near for his blade: a boot, or a step back
    if (c.cmd && /^[LM]$/.test(c.cmd.id) && !c.down && D < far - POINT_ - 60 && !p.combo && Math.random() < 0.25 + 0.2 * level) {
      if (D < 900 && Math.random() < 0.5) c.cmd = { id: "K", s: 0 };
      else {
        c.cmd = null;
        c.dir = a.dir = -p.f;
      }
      return;
    }
    if (c.cmd || c.down || a.hold > 0) return;
    // at the measure: he does not wait
    if (at && open && Math.random() < d * (1.2 + 1.6 * level)) c.cmd = { id: Math.random() < 0.6 ? "M" : "L", s: 0 };
    else if (!at && D < far + 420 && D > far && Math.random() < 0.5) c.dir = p.f;
    else if (D < far - POINT_ - 200 && c.dir !== p.f && Math.random() < 0.6) c.dir = -p.f;
  },
  against(p, o, a, c, d) {
    // he stands where the point shines: in, under it, or away. While a glove lies there, the first to touch gains by it
    if (!level || c.cmd || !free(o) || o.y < 0 || o.flurry > 0) return;
    const D = Math.abs(o.x - p.x),
      far = arnaudKit.span(p) + (o.c.hurt || 150),
      glove = STAND.some(q => q.glove && q.down);
    if (D < far + 60 && D > far - POINT_ && Math.random() < d * (0.5 + 0.7 * level) * (glove ? 1.8 : 1)) c.cmd = { id: "dash", s: 0 };
  }
};
// the glove, thrown as a challenge: it turns in the air, falls between the two of them and lies there
const glove_ = (p, x1, sec) => {
  const x0 = p.x + p.f * 300,
    f = p.f;
  STAND = STAND.filter(q => !q.glove);
  stand_({
    glove: 1,
    own: p,
    x: x1,
    life: GLOVE_LIFE + sec,
    step(q) {
      if (q.t < sec || q.down) return;
      q.down = 1;
      SND.fist(0.5);
      SND.ting(0.5);
      smoke_(q.x, F0 - 20, 4, 500, { flat: 1, s: 70 });
      ring(q.x, F0 - 6, 420, PINK_, 0.5, 0.18);
    },
    draw(g, q, u) {
      const k = Math.min(1, q.t / sec),
        x = lerp(x0, q.x, k),
        y = q.down ? F0 - 26 : lerp(F0 - 980, F0 - 26, k * k) - 260 * Math.sin(k * Math.PI),
        al = cl((q.life - q.t) * 3);
      if (q.down) {
        // it is wanted: a ring of rose breathes on the ground around it
        const b = 0.5 + 0.5 * Math.sin(q.t * 6);
        g.strokeStyle = `rgba(${PINK_},${(0.35 + 0.35 * b) * al})`;
        g.lineWidth = 7;
        g.beginPath();
        g.ellipse(q.x, F0 + 2, 190 + 26 * b, 30 + 4 * b, 0, 0, TAU);
        g.stroke();
      }
      extra_("arnaud", g, "glove", x, y, q.down ? 1.15 : 1.25, q.down ? -0.25 * f : k * 11 * f, al, -f);
    }
  });
};
CH.arnaud = {
  name: "ARNAUD",
  kanji: "剣",
  style: "Rapier",
  line: "The longest and thinnest blade: he strikes from where you cannot answer, and fears you near him.",
  superName: "Neuf Points",
  own: {
    name: "The measure",
    keys: ["M"],
    text: "Touch with the very end of the blade: it bites harder, and a guard wears twice. The point shines when the other stands there.",
    did: "measure"
  },
  size: 1,
  hp: 940,
  power: 1.1, // little life, a guard that wears, slow to take his blade back: what lands must count
  walk: 780,
  back: 690,
  jump: 2400,
  w: 560,
  tall: 1400,
  hurt: 140,
  exact: 1,
  frail: 1.25, // a rapier stops little: his guard wears faster
  kit: arnaudKit,
  glow: PINK_,
  core: "255,240,244",
  stars: [3, 5, 2],
  // deep: a point that would go in the ground is held flatter (pose.js)
  weapon: { tip: [820, 0], near: [600, 0], butt: -78, deep: 4, slide: 0 },
  S: { y: -58, p: 3, l: 4, n: -3, tw: 0.15, Su: -34, Sf: 40, w: 8, Nu: -136, Nf: 74, N: "grip", Lx: 150, Rx: -150, Rr: -12 },
  C: { y: -330, p: 10, l: 24, n: -18, Su: -22, Sf: 40, w: 14, Lx: 190, Rx: -210, Rr: -30 },
  AIR: { l: 10, p: 4, Lh: -40, Ln: 60, Rh: -100, Rn: 56, Lr: -30, Rr: -46, Su: 6, Sf: 36, w: 26, Nu: 150, Nf: 20 },
  TUCK: { Lh: 0, Ln: 100, Rh: -30, Rn: 112, l: 18 },
  BALL: { Lh: 14, Ln: 122, Rh: -2, Rn: 126, l: 40, n: 26, Su: -50, Sf: 60, w: 40, Nu: -60, Nf: 80 },
  DROP: { Lh: -66, Ln: 26, Rh: -98, Rn: 34, Lr: -30, Rr: -42, l: 6 },
  GUARD: { y: -76, l: 6, p: 2, n: -4, tw: 0.4, Su: -30, Sf: 104, w: 108, Nu: -24, Nf: 96, Lx: 130, Rx: -165, o: "front" },
  CGUARD: { y: -330, l: 20, p: 10, n: -14, tw: 0.4, Su: -20, Sf: 98, w: 104, Nu: -20, Nf: 90, Lx: 180, Rx: -200, Rr: -30, o: "front" },
  JOLT: { Su: -44, Sf: 118, w: 122 },
  PARRY: { y: -70, l: -4, tw: -0.25, Su: -50, Sf: 92, w: 96, Nu: -150, Nf: 60, Lx: 130, Rx: -165, f: "calm" },
  BEAT: [
    [{ w: 112 }, { y: -80, l: 12, tw: 0.5, Su: -12, Sf: 26, w: 30, x: 40 }, { w: 22 }],
    [{ Su: -80, w: -30 }, { y: -40, l: -4, tw: 0.2, Su: 48, Sf: 30, w: 60, x: 24 }, { w: 72 }],
    [{ Su: 10, Sf: 76, w: 120 }, { y: -120, l: 24, tw: 0.4, Su: -52, Sf: 24, w: -34, x: 30 }, { w: -44 }]
  ],
  G: { s: 140, up: 40, run: 240, runUp: 120 },
  RUN: { y: -90, l: 30, p: 14, n: 4, Su: -140, Sf: 60, w: -20, Nu: -170, Nf: 30 },
  stride: { a: { Nu: -150, Nf: 40 }, b: { Nu: -180, Nf: 20 } },
  gait: { bob: 14, sway: 1.2 },
  place: "bridge",
  last: { move: "H", from: 1500, line: -0.04 },
  ai: { far: ["sp1", "sp1", "sp3"] },
  rush: { keys: ["L", "M", "cM", "L", "K", "M"], gap: 17, end: "cH" },
  shot(g, s, t) {
    if (s.kind !== "glove") return false;
    extra_("arnaud", g, "glove", s.x, F0 - s.h, 1.4, s.f * s.t * 26, 1, -s.f);
    if (Math.random() < 0.5) P_("dot", s.x, F0 - s.h, 0.3, 10, 2, { rgb: PINK_, vx: rnd(-90, 90), vy: rnd(-90, 90) });
    return true;
  },
  po(S, C, c, back) {
    return {
      // on the balls of his feet: he never quite stands still
      stand: cycle(
        S,
        [
          [0, { y: S.y, l: S.l, w: S.w, Su: S.Su, Nu: S.Nu }],
          [0.25, { y: S.y + 14, w: S.w + 2 }],
          [0.5, { y: S.y - 4, l: S.l + 1.4, w: S.w - 1.5, Su: S.Su - 2, Nu: S.Nu - 3 }],
          [0.75, { y: S.y + 12, w: S.w + 1 }]
        ],
        104
      ),
      // the salute: the hilt to his lips, the blade cuts the air, on guard
      intro: c(
        [
          [18, {}],
          [30, { Su: -40, Sf: 128, w: 92, l: -4, n: 2 }],
          [46, { n: 8, f: "closed" }],
          [52, { f: "calm" }],
          [57, { Su: -40, Sf: 14, w: -42, l: 4, N: "grip" }, "x"],
          [64, { w: -46 }],
          [80, { ...S }, "s"]
        ],
        84,
        { ...S, y: 0, p: 0, l: -2, n: 0, tw: 0, Su: -78, Sf: 20, w: -50, Nu: -124, Nf: 60, Lx: 84, Rx: -84, Rr: 0 }
      ),
      // a bow, the near arm open, then up again, the blade on his shoulder
      win: c(
        [
          [16, { y: 0, l: -4, n: 2, Su: -40, Sf: 128, w: 92, Nu: -130, Nf: 20, Lx: 100, Rx: -90, Rr: 0, f: "calm" }],
          [30, {}],
          [
            46,
            { y: -120, l: 50, p: 18, n: 26, ht: 6, Su: 168, Sf: 10, w: 200, Nu: -60, Nf: 60, N: "open", Lx: 220, Rx: -130, f: "closed" }
          ],
          [66, { l: 54 }],
          [88, { y: -4, l: -4, p: -2, n: -6, ht: 0, Su: -76, Sf: 26, w: -56, Nu: -124, Nf: 70, N: "rest", Lx: 110, Rx: -80, f: "calm" }]
        ],
        1e6
      ),
      // before a duel: the hilt to his lips, then the blade down
      salute_: c(
        [
          [9, { y: -8, l: -4, n: 2, tw: 0, Su: -40, Sf: 128, w: 92, Nu: -130, Nf: 40, Lx: 96, Rx: -96, Rr: 0 }],
          [26, { n: 9, f: "closed" }],
          [30, { f: "calm" }],
          [35, { Su: -36, Sf: 12, w: -40, n: 0 }, "x"],
          [50, { w: -44 }]
        ],
        1e6
      ),
      // two fingers under the brim, and the hat goes up over the houses; he looks at it leave
      toss_: c(
        [
          [7, { y: -30, l: 6, n: 6, Nu: 50, Nf: 84, N: "open", Su: -70, Sf: 30, w: -46, Lx: 110, Rx: -100, Rr: 0, o: "front" }],
          [10, { y: -90, l: 8, Nu: 40, Nf: 92 }],
          [15, { y: 0, l: -10, n: -16, Nu: 94, Nf: 6, f: "shout", o: "up" }, "x"],
          [30, { Nu: 98, n: -20 }],
          [44, { ...S, f: "calm", o: "" }, "s"]
        ],
        1e6
      ),
      // the blade goes home along his hip, without a look: the click
      sheathe_: c(
        [
          [10, { y: -30, p: 0, l: 2, n: 4, tw: 0, Su: -30, Sf: 70, w: 70, Nu: -128, Nf: 60, Lx: 100, Rx: -100, Rr: 0 }],
          [15, { Su: -40, Sf: 14, w: -34 }, "x"],
          [24, { w: -38 }],
          [36, { Su: -84, Sf: 96, w: -112, tw: -0.3, n: 14, f: "closed" }],
          [40, { w: -126 }],
          [41, { vis: 0, S: "grip" }],
          [48, { Su: -96, Sf: 92, l: 6 }],
          [52, { Su: -98, l: 4 }]
        ],
        1e6
      ),
      // all is over: the hat is back (2), he gives under it, then two fingers to the brim
      brim_: c(
        [
          [1, {}],
          [4, { y: -46, l: 6, n: 8, ht: 7 }, "x"],
          [9, { y: 0, l: 1, n: -2, ht: -3 }],
          [20, { y: -6, n: 8, ht: 2, Nu: 6, Nf: 72, N: "open", o: "front" }],
          [34, { n: 14, ht: 5, f: "calm" }]
        ],
        1e6,
        {
          ...S,
          y: -10,
          p: 0,
          l: 2,
          n: -6,
          tw: 0,
          Su: -98,
          Sf: 92,
          w: -126,
          vis: 0,
          S: "grip",
          Nu: -128,
          Nf: 60,
          Lx: 100,
          Rx: -100,
          Rr: 0,
          f: "closed"
        }
      ),
      // on one knee, the point in the ground
      kneel_: c(
        [
          [2.4, { y: -400, l: 30, n: 10, Su: -66, Sf: 10, w: -84, Lx: 190, Rk: 0.95, Rh: -104, Rn: 92, Rr: -76, Nu: -170, Nf: 20 }, "x"],
          [16, { y: -370, l: 22, n: 20, f: "closed" }],
          [34, { ...S, Rk: 0, f: "calm" }, "s"]
        ],
        1e6
      ),
      // the dagger goes to look for the other blade
      grab: c(
        [
          [4, { Lx: S.Lx + 110, x: 60, y: -110, l: 20, tw: -0.7, Nu: 2, Nf: 14, Su: -150, Sf: 70, w: 40, f: "shout" }, "x"],
          [12, { Nu: -4 }],
          [18, { Lx: S.Lx + 110 }],
          [23, { Ly: 20 }],
          [29, { ...back, x: 60, Lx: S.Lx + 60, Rx: S.Rx + 60 }, "s"]
        ],
        29
      ),
      // it holds: the other arm is pulled down, the hilt goes to the jaw, the boot sends him away
      lock_: c(
        [
          [6, { y: -150, l: 14, tw: -0.8, Nu: -34, Nf: 30, Su: -150, Sf: 100, w: 70 }],
          [14, { y: -190, l: 20, tw: -1, Nu: -60, Nf: 34, Su: -158, Sf: 110, w: 76 }],
          [19, { y: -60, l: 0, p: -4, n: -8, tw: 0.9, Su: 10, Sf: 64, w: 128, Nu: -110, Nf: 60, Lx: S.Lx + 90, Rr: -40, f: "shout" }, "x"],
          [27, { w: 134 }],
          [35, { Lk: 1, Lh: 14, Ln: 104, Lr: 10, l: 4, Su: -110, Sf: 60, w: 70, o: "kick" }],
          [39, { l: -22, p: -14, n: 10, Lh: 16, Ln: 2, Lr: 30, Su: -132, w: 60 }, "x"],
          [46, { l: -20 }],
          [52, { Lh: 0, Ln: 90, l: 2, p: 2 }],
          [62, { ...back, Lk: 0 }, "s"]
        ],
        62
      )
    };
  },
  scenes: {
    // the throw: his blade held in the dagger, the hilt in the jaw, the boot
    throw: {
      len: 74,
      steps: o =>
        steps_(
          [
            0,
            (p, v) => {
              act(p, "lock_", 2);
              act(v, "held", 3);
              v.f = -p.f;
              look_("mid", 800, 1750, 9);
              SND.steel(0.8);
            }
          ],
          [
            19,
            (p, v, k) => {
              const [x, y] = [v.x - p.f * 40, F0 - 1120];
              k(o.dmg * 0.45);
              act(v, "hitH", 1);
              bang(p, x, y, 1.2, { hit: "S" });
              SND.steel(1);
              hs = 9;
              shk = 14;
            }
          ],
          [
            39,
            (p, v, k) => {
              k(o.dmg * 0.55);
              bang(p, v.x - p.f * 60, F0 - 760, 1.5, { hit: "L" });
              act(v, "fly", 1);
              v.y = -4;
              v.vy = -1050;
              v.vx = p.f * 1300;
              hs = 9;
              shk = 18;
              look_("mid", 760, 2200, 9);
            }
          ],
          [66, () => {}]
        ),
      each: (p, v, t, f) => {
        if (t < 36) p.x = glide_(p.x, v.x - p.f * (t < 15 ? 560 : 470), 0.2, f);
      }
    },
    // Botte, stronger: the shoulder, the knee, the heart. Three lines of light, then he is still
    botte: {
      len: 128,
      beats: [66],
      k: 1.5,
      steps: () =>
        steps_(
          [
            0,
            (p, v) => {
              stage_("speed", PINK_);
              v.f = -p.f;
              act(v, "hitH", 2);
              v.ts = 9;
              v.tk = 0.24;
              look_("mid", 860, 1700, 12, 0.03 * p.f);
              SND.wind();
            }
          ],
          cut_(16, "M", { dmg: 22, lead: 5, hs: 5, v: "hitH", fx: (p, v, x, y) => (SND.ting(), line_(x, y, 0, 1.6, "255,255,255", 0.5)) }),
          cut_(33, "cM", {
            dmg: 22,
            lead: 5,
            hs: 5,
            v: "hitL",
            fx: (p, v, x, y) => (SND.ting(1.2), line_(x, y, 0.06, 1.6, "255,255,255", 0.5))
          }),
          [
            40,
            (p, v) => {
              act(p, "H", 5);
              p.x = v.x - p.f * (m_(p, "H").reach + 330);
              look_("mid", 860, 1750, 8, -0.05 * p.f);
              slow_(0.3, 0.45);
              SND.drum(0.6);
            }
          ],
          [60, () => look_("mid", 800, 2000, 16)],
          [
            66,
            (p, v, k) => {
              k(58);
              v.ts = 0;
              const y = F0 - 800;
              SND.ting(2);
              SND.steel(1.2);
              bang(p, v.x, y, 1.5, m_(p, "H"));
              line_(v.x, y, 0, 3.4, "255,255,255", 0.6);
              line_(v.x, y, 0, 2.6, p.c.glow, 0.7);
              crash_(p, v.x, y, 0.7, { hs: 15 });
              stage_("burst", PINK_);
              act(v, "fly", 1);
              v.y = -4;
              v.vy = -1300;
              v.vx = p.f * 1500;
            }
          ],
          [90, () => stage_("burst", PINK_, 0)]
        ),
      over: g => needles_(g),
      each: (p, v, t) => {
        // the last one waits at the end of its wind-up
        if (t > 40 && t < 60) p.s = Math.min(p.s, 13.6);
        if (t >= 60 && t < 64 && p.s < 14) jumpTo(p, 14);
      }
    },
    // Moulinet, stronger: they rise together, he turns round him, then the point straight down
    moulinet: {
      len: 146,
      beats: [78],
      k: 1.5,
      steps: () =>
        steps_(
          [
            0,
            (p, v) => {
              stage_("moon", PINK_);
              act(v, "fly", 2);
              v.y = Math.min(v.y, -300);
              v.vy = 0;
              act(p, "sp22", 2);
              jumpTo(p, 6);
              look_(v, () => -v.y + 640, 2300, 9);
              SND.wind();
              scene_.y0 = v.y;
            }
          ],
          ...[9, 16, 23, 30, 37, 44].map((t, i) => [
            t,
            (p, v, k) => {
              const y = F0 + v.y - 640,
                an = [-0.5, 0.7, -1.1, 0.15, 1.2, -0.2][i] * p.f;
              k(11);
              v.flash = 0.6;
              hs = 2;
              shk = Math.max(shk, 7);
              SND.steel(0.5);
              SND.swish(0.8);
              line_(v.x, y, an, 1.5, "255,255,255", 0.4);
              P_("leaf", v.x, y, 0.34, 300, 760, { ro: an, rgb: p.c.glow, al: 0.7, e: 0.25 });
              sparks_(v.x, y, 8, 2600, p.c.glow);
              if (i % 2) act(v, "fly", 2);
            }
          ]),
          [
            54,
            (p, v) => {
              act(p, "down_", 4);
              p.gT = 0.6;
              slow_(0.42, 0.32);
              look_(v, () => -v.y + 1150, 2900, 9, 0.06 * p.f);
              SND.slowIn();
            }
          ],
          [
            78,
            (p, v, k) => {
              const y = F0 + v.y - 620;
              k(52);
              SND.ting(1.8);
              bang(p, v.x, y, 1.4, { hit: "W" });
              line_(v.x, y, Math.PI / 2, 3, "255,255,255", 0.5);
              crash_(p, v.x, y, 0.7, { hs: 14 });
              v.vy = 6400;
              look_(v, () => Math.max(740, -v.y + 500), 2500, 14);
            }
          ],
          [
            89,
            p => {
              quake(p, 40, 34);
              ring(p.x, F0, 1000, p.c.glow, 0.6, 0.2);
              stage_("moon", PINK_, 0);
            }
          ],
          [
            96,
            p => {
              p.y = 0;
              act(p, "kneel_", 3);
              SND.step();
            }
          ],
          [116, () => {}]
        ),
      over: g => needles_(g),
      each: (p, v, t, f) => {
        if (t < 78) {
          v.y = scene_.y0 - 1150 * sm01(0, 52, t) - 60 * Math.sin(t * 0.1);
          v.vy = 0;
          // round and round, from one side to the other
          if (t < 52) {
            if (p.s > 19.8) jumpTo(p, 6 + ((p.s - 6) % 7.2));
            p.y = v.y + 60;
            p.x = glide_(p.x, v.x - p.f * 470 * Math.cos(t * 0.22), 0.4, f);
          } else {
            p.x = glide_(p.x, v.x - p.f * 60, 0.24, f);
            p.y = glide_(p.y, v.y - 1080, 0.2, f);
            if (t < 74) p.s = Math.min(p.s, 6);
            else if (p.s < 7) jumpTo(p, 7);
          }
          if (t >= 74) p.y = lerp(v.y - 1080, v.y - 860, cl((t - 74) / 4));
        } else if (t < 96) p.y = Math.min(0, p.y + 150 * f);
      }
    },
    // La Cape, stronger: it takes the whole picture. When it has passed, he is behind him, and it is over
    cape: {
      len: 150,
      beats: [84],
      k: 1.5,
      steps: () =>
        steps_(
          [
            0,
            (p, v) => {
              act(v, "stun", 3);
              v.ts = 9;
              v.tk = 0.2;
              v.f = -scene_.f0;
              scene_.x = v.x;
              look_("mid", 800, 2100, 12);
              SND.swish(1.6);
              SND.wind();
            }
          ],
          [
            15,
            (p, v) => {
              // under the cloth: he goes round him
              stage_("void");
              p.f = scene_.f0;
              p.x = v.x + p.f * 780;
              act(p, "sheathe_", 1);
              jumpTo(p, 15);
              SND.drum(0.7);
              hs = 0;
            }
          ],
          [34, p => look_(p, 860, 1300, 4, -0.02 * p.f)],
          [58, () => look_("mid", 800, 1700, 9)],
          [
            59,
            () => {
              SND.steel(0.7);
              SND.ting(0.8);
            }
          ],
          ...[64, 69, 74].map((t, i) => [
            t,
            (p, v) => {
              const y = F0 - 820 + [-230, 60, -80][i],
                an = [0.5, -0.62, 0.05][i] * p.f;
              line_(v.x, y, an, 2, "255,255,255", (90 - t) / 60);
              P_("leaf", v.x, y, (88 - t) / 60, 700, 860, { ro: an, rgb: p.c.glow, al: 0.6, e: 0.1 });
              SND.steel(0.4);
            }
          ]),
          [
            84,
            (p, v, k) => {
              k(74);
              v.ts = 0;
              SND.ting(2);
              SND.bell();
              stage_("burst", PINK_);
              crash_(p, v.x, F0 - 820, 0.9, { n: 7 });
              for (let i = 0; i < 3; i++) fxSlash(v.x, F0 - 820, [0.5, -0.62, 0.05][i], 1900, p.c.glow, 1.3);
              act(v, "fly", 1);
              v.y = -4;
              v.vy = -1500;
              v.vx = -p.f * 420;
              look_("mid", 860, 2200, 10);
            }
          ],
          [116, () => stage_("void", "", 0)]
        ),
      over(g, p, v, t) {
        // (in the room: from his side of it to the other, wide enough for any window)
        if (t > 31) return;
        const u = t / 31,
          f = scene_.f0,
          z = 3 + 6.5 * Math.sin(u * Math.PI),
          x = cam.x + f * lerp(-3300, 3300, u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u));
        cloak_(g, x, F0 - 760, z, f * (-0.5 + u * 1.2), 1, -f);
        cloak_(g, x - f * 900 * Math.sin(u * Math.PI), F0 - 900, z * 1.05, f * (0.4 + u * 1.1), 1, f);
      },
      each: (p, v, t) => {
        if (t < 84) v.x = scene_.x;
      }
    },
    // Le Gant, in his face: a duel, by the rules, on the quay. The first to touch
    gant: {
      len: 156,
      beats: [92],
      k: 1.6,
      steps: () =>
        steps_(
          [
            0,
            (p, v) => {
              v.f = -p.f;
              act(v, "hitH", 1);
              say4(p, "En garde", "good");
              SND.fist(1);
              look_(v, 1000, 1350, 14, 0.04 * p.f);
              slow_(0.3, 0.4);
              scene_.g = { x: v.x - p.f * 120, y: F0 - 1050 };
            }
          ],
          [
            20,
            (p, v) => {
              stage_("bridge");
              scene_.dusk = 0.2;
              scene_.x = v.x;
              act(p, "salute_", 5);
              act(v, "stand", 8);
              look_("mid", 800, 2450, 6);
              SND.bell();
            }
          ],
          [
            62,
            p => {
              act(p, "H", 7);
              look_("mid", 800, 2050, 3);
              SND.drum(0.8);
              SND.wind();
            }
          ],
          [
            82,
            (p, v) => {
              slow_(0.3, 0.35);
              // the other one starts too, a moment late
              act(v, "M", 5);
            }
          ],
          [
            92,
            (p, v, k) => {
              const y = F0 - 800;
              k(88);
              washIt(PINK_, 0.5);
              SND.ting(2);
              SND.steel(1.2);
              kanji("剣", "rgb(" + PINK_ + ")", 600);
              bang(p, v.x, y, 1.5, m_(p, "H"));
              line_(v.x, y, 0, 3.6, "255,255,255", 0.7);
              crash_(p, v.x, y, 0.8, { hs: 18 });
              ring(v.x, y, 1100, PINK_, 0.5);
              act(v, "fly", 1);
              v.y = -4;
              v.vy = -1350;
              v.vx = p.f * 1350;
              look_("mid", 820, 2300, 12);
            }
          ],
          [126, () => stage_("bridge", "", 0)]
        ),
      over(g, p, v, t) {
        needles_(g);
        const q = scene_.g;
        if (!q || t > 60) return;
        const k = cl(t / 26),
          al = cl((60 - t) / 8);
        extra_(
          "arnaud",
          g,
          "glove",
          q.x - p.f * 260 * k,
          k < 1 ? lerp(q.y, F0 - 26, k * k) - 160 * Math.sin(k * Math.PI) : F0 - 26,
          1.3,
          -p.f * k * 5.8,
          al,
          -p.f
        );
      },
      each: (p, v, t, f) => {
        if (t > 14 && t < 60) p.x = glide_(p.x, v.x - p.f * (m_(p, "H").reach + 330), 0.12, f);
        if (t > 62 && t < 84) p.s = Math.min(p.s, 13.6);
        if (t >= 84 && t < 91 && p.s < 14) jumpTo(p, 14);
        if (t > 82 && t < 92) v.s = Math.min(v.s, m_(v, "M").st - 3);
      }
    },
    // Neuf Points: he salutes; nine thrusts, each leaves a thread of rose hanging in the air of the quay and a lamp dies; he puts the
    // blade away, the threads close on him; then two fingers to the brim of the hat
    super: {
      len: 404,
      beats: [274],
      k: 3,
      steps: () =>
        steps_(
          [
            0,
            (p, v) => {
              stage_("bridge");
              v.f = -p.f;
              act(v, "hitH", 2);
              v.ts = 9;
              v.tk = 0.16;
              scene_.x = v.x;
              scene_.dusk = 0;
              scene_.n = 0;
              scene_.lamps = lamps_;
              p.gT = 0.5;
              look_("mid", 800, 2300, 10);
              SND.wind();
            }
          ],
          [
            12,
            p => {
              p.x = scene_.x - p.f * 1750;
              act(p, "salute_", 6);
              jumpTo(p, 4);
              look_(p, 960, 1200, 14, 0.02 * p.f);
              SND.bell();
            }
          ],
          [40, () => SND.swish(1)],
          // his hat, thrown as high as the houses: he will be done before it is back
          [50, p => act(p, "toss_", 5)],
          [
            63,
            p => {
              p.body.bare = true;
              scene_.hat = { t: 63, at: hatAt_(p) };
              look_(p, 1250, 1750, 12, 0.03 * p.f);
              SND.swish(1.3);
              SND.ting(0.8);
            }
          ],
          [
            84,
            p => {
              look_("mid", 830, 2050, 12);
              act(p, "stand", 6);
              SND.drum(0.9);
            }
          ],
          // eight, faster and faster
          ...NINE_.map(([T, key, side, d, y], i) =>
            cut_(T, key, {
              dmg: 13,
              side,
              d,
              y,
              lead: i < 2 ? 6 : 4,
              hs: i < 3 ? 6 : 3,
              shk: 8,
              v: i % 2 ? "hitL" : "hitH",
              fx: () => {
                scene_.n = i + 1;
                scene_.dusk = (i + 1) * 0.07;
                SND.ting(0.7 + i * 0.08);
                if (i % 2 === 0) look_("mid", 830, 2050 - i * 40, 18, (i % 4 ? 1 : -1) * 0.035);
              }
            })
          ),
          // the ninth, at the heart of it
          [
            193,
            p => {
              p.f = scene_.f0;
              p.y = 0;
              act(p, "H", 3);
              p.x = scene_.x - p.f * (m_(p, "H").reach + 260);
              look_("mid", 830, 1900, 10);
            }
          ],
          [
            212,
            (p, v, k) => {
              k(24);
              scene_.n = 9;
              scene_.dusk = 0.72;
              hs = 10;
              shk = 14;
              v.flash = 1;
              SND.ting(1.6);
              SND.steel(1);
              star_(v.x, F0 - 820, 380, p.c.glow);
            }
          ],
          // silence
          [
            224,
            (p, v) => {
              v.tk = 0;
              p.x = v.x - p.f * 900;
              act(p, "sheathe_", 8);
              jumpTo(p, 8);
              look_({ x: v.x - p.f * 330 }, 860, 2350, 3.4);
              SND.wind();
            }
          ],
          [
            266,
            () => {
              SND.steel(0.8);
              SND.star(5);
            }
          ],
          [
            274,
            (p, v, k) => {
              const y = F0 - 820;
              v.ts = 0;
              v.tk = 1;
              k(120);
              kanji("剣", "rgb(" + PINK_ + ")", 900);
              stage_("burst", PINK_);
              crash_(p, v.x, y, 1.4, { n: 9, hs: 22 });
              for (let i = 0; i < 8; i++) line_(v.x, y, (i * Math.PI) / 8, 3.2, i % 2 ? PINK_ : "255,255,255", 0.55);
              petals_(v.x, y, 70, 3600, { l: 1.6 });
              SND.gong();
              SND.boom(1);
              act(v, "fly", 1);
              v.y = -4;
              v.vy = -1900;
              v.vx = p.f * 1150;
              look_("mid", 960, 2700, 14);
            }
          ],
          [
            308,
            p => {
              stage_("bridge");
              scene_.dusk = 0.25;
              act(p, "brim_", 4);
              look_(p, 1180, 1850, 9);
              scene_.hat = { back: 1 };
            }
          ],
          // the hat comes down on his head, and the lamps light up again
          [
            HAT_ON,
            p => {
              p.body.bare = false;
              scene_.hat = null;
              jumpTo(p, 2);
              SND.fist(0.35);
              SND.ting(0.6);
            }
          ],
          [390, () => stage_("bridge", "", 0)]
        ),
      over(g, p, v, t) {
        flying_(g, p, t);
        needles_(g);
        rose_(g, p, scene_.x, F0 - 820, t);
      },
      each(p, v, t) {
        // bareheaded, his hands at rest, until it is back
        if (t > 309 && t < HAT_ON) p.s = Math.min(p.s, 1);
        if (t > 96 && t < 274) v.x = scene_.x;
        if (t > 193 && t < 205) p.s = Math.min(p.s, 13.6);
        if (t >= 205 && t < 211 && p.s < 14) jumpTo(p, 14);
        // the mist runs along the quay
        if (Math.random() < 0.25 && t < 267)
          P_("smoke", cam.x + rnd(-2200, 2200), F0 - rnd(20, 240), 2.2, 420, rnd(560, 800), {
            vx: -220,
            add: 0,
            al: 0.09,
            rgb: "150,170,200",
            back: 1,
            fade: 3,
            in: 0.5,
            ro: rnd(0, 6)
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
      // a flick of the wrist
      L: B({
        point: 1,
        st: 6,
        ac: 3,
        rc: 10,
        dmg: 26,
        hs: 15,
        bs: 10,
        keys: [
          [3, { x: -12, l: 0, tw: -0.1, Su: -62, Sf: 82, w: 10 }],
          [6.2, { x: 80, Lx: S.Lx + 90, l: 15, p: 5, tw: 0.55, Su: -4, Sf: 4, w: -1 }, "x"],
          [9.5, { w: -2 }]
        ]
      }),
      // the hand at the hip, the arm goes first, then the foot
      M: B({
        point: 1,
        st: 9,
        ac: 3,
        rc: 17,
        dmg: 50,
        hs: 20,
        bs: 13,
        keys: [
          [5, { x: -50, y: -120, l: -10, p: -4, n: 4, tw: -0.6, Su: -118, Sf: 108, w: 2, Nu: -70, Nf: 60, Lx: S.Lx - 10 }],
          [7, { x: -46, Su: -70, Sf: 66, w: 1 }],
          [
            9.4,
            { x: 190, Lx: S.Lx + 240, y: -170, l: 20, p: 8, n: -10, tw: 0.75, Su: 0, Sf: 2, w: 0, Nu: -172, Nf: 10, Rr: -40, f: "shout" },
            "x"
          ],
          [14, { x: 196, w: -1 }]
        ]
      }),
      // the lunge: the blade high and level before his eyes, then all of him behind the point, the back leg stretched
      H: B({
        point: 1,
        st: 17,
        ac: 4,
        rc: 33,
        dmg: 96,
        hs: 26,
        bs: 17,
        big: 1,
        keys: [
          [8, { x: -60, y: -150, l: -18, p: -8, n: 8, tw: -0.8, Su: 26, Sf: 52, w: -4, Nu: 14, Nf: 20, Lx: S.Lx - 30, Rx: S.Rx - 20 }],
          [13.6, { x: -80, y: -190, l: -21, w: -6 }],
          [15.4, { Su: 14, Sf: 30, w: -3, Lx: S.Lx + 90, Ly: 50 }],
          [
            17.4,
            {
              x: 270,
              y: -330,
              p: 14,
              l: 30,
              n: -18,
              tw: 0.85,
              Su: 4,
              Sf: 0,
              w: 0,
              Nu: -188,
              Nf: 8,
              Lx: 720,
              Ly: 0,
              Rx: S.Rx + 10,
              Rr: -44,
              f: "shout"
            },
            "x"
          ],
          [26, { x: 284, y: -340, w: -2 }]
        ]
      }),
      // a boot at the belly: back to where the blade is long enough
      K: B({
        kick: 1,
        hit: "L",
        st: 8,
        ac: 4,
        rc: 16,
        dmg: 46,
        hs: 20,
        bs: 13,
        push: 1700,
        keys: [
          [
            5,
            {
              x: 20,
              y: -40,
              l: 4,
              p: 4,
              Lk: 1,
              Lh: 14,
              Ln: 104,
              Lr: 10,
              Su: -120,
              Sf: 60,
              w: 76,
              Nu: -150,
              Nf: 40,
              Rx: S.Rx + 60,
              o: "kick"
            }
          ],
          [8, { x: 80, y: -20, l: -22, p: -14, n: 10, Lh: 10, Ln: 2, Lr: 30, Su: -132, Sf: 50, w: 66, f: "shout" }, "x"],
          [12, { l: -20 }],
          [16, { Lh: 0, Ln: 90, Lr: 10, l: 2, p: 2 }]
        ]
      }),
      cL: D({
        low: 1,
        point: 1,
        st: 5,
        ac: 3,
        rc: 11,
        dmg: 24,
        hs: 14,
        bs: 10,
        keys: [
          [2.6, { x: -8, l: 18, Su: -44, Sf: 74, w: 2 }],
          [5.4, { x: 70, Lx: C.Lx + 70, l: 38, tw: 0.5, Su: -30, Sf: 2, w: -17 }, "x"],
          [9, { l: 36 }]
        ]
      }),
      // under his blade, at the knee: one hand on the ground, the back leg thrown out behind (the passata sotto of the old masters)
      cM: D({
        low: 1,
        point: 1,
        st: 9,
        ac: 3,
        rc: 18,
        dmg: 46,
        hs: 20,
        bs: 13,
        keys: [
          [5, { x: -30, l: 10, tw: -0.6, Su: -120, Sf: 104, w: 0, Nu: -70, Nf: 60 }],
          [
            9.4,
            {
              x: 150,
              Lx: C.Lx + 190,
              y: -420,
              l: 66,
              p: 34,
              n: -58,
              tw: 0.9,
              Su: -8,
              Sf: 4,
              w: -5,
              Nu: -74,
              Nf: 8,
              Rx: C.Rx - 190,
              Rr: -56,
              f: "shout"
            },
            "x"
          ],
          [14, { x: 156, w: -6 }]
        ]
      }),
      // from the ground up, the edge this time
      cH: D({
        up: 1,
        st: 9,
        ac: 5,
        rc: 27,
        dmg: 82,
        hs: 26,
        bs: 16,
        launch: -2150,
        big: 1,
        keys: [
          [6, { y: -370, l: 34, tw: -0.6, Su: -128, Sf: 16, w: -146, Nu: -60, Nf: 70, Lx: C.Lx + 10 }],
          [7.6, { w: -150 }],
          [10.8, { x: 70, y: -80, l: 0, p: -4, tw: 0.5, Su: 14, Sf: 8, w: 18, Lx: C.Lx + 40, Rr: -46, f: "shout" }],
          [14, { x: 90, y: 6, l: -18, p: -10, n: -14, Su: 82, Sf: 6, w: 98, Nu: -150, Nf: 20, Rr: -60 }],
          [21, { w: 108, y: -14 }]
        ]
      }),
      // sitting on his heel, the other leg swept along the ground, the cape after it
      cK: D({
        kick: 1,
        hit: "R",
        low: 1,
        kd: 1,
        st: 9,
        ac: 4,
        rc: 21,
        dmg: 48,
        hs: 20,
        bs: 12,
        keys: [
          [5, { y: -390, l: 28, p: 10, Lx: 90, Rk: 1, Rh: -76, Rn: 112, Rr: -10, Su: -40, Sf: 60, w: 60 }],
          [
            9.4,
            {
              x: 90,
              y: -430,
              l: -24,
              p: -30,
              n: 24,
              tw: 0.5,
              Lx: 100,
              Lr: -40,
              Rh: -12,
              Rn: 2,
              Rr: 66,
              Su: -140,
              Sf: 40,
              w: 60,
              Nu: -112,
              Nf: 6,
              f: "shout"
            },
            "x"
          ],
          [14, { Rh: -10 }],
          [19, { Rh: -62, Rn: 92, Rr: 0, Lr: 0 }]
        ]
      }),
      // over his guard: a leap, and the point comes down from above
      fH: B({
        over: 1,
        point: 1,
        leap: [8, 24, -430],
        st: 21,
        ac: 4,
        rc: 24,
        dmg: 82,
        hs: 24,
        bs: 15,
        big: 1,
        keys: [
          [6, { x: 10, y: -260, l: 26, p: 10, tw: -0.3, Su: -80, Sf: 90, w: 30, Lr: -20, Rr: -40 }],
          [10, { x: 90, y: 10, Lk: 1, Rk: 1, Lh: -50, Ln: 40, Rh: -110, Rn: 20, l: -4, Su: 60, Sf: 60, w: 60 }],
          [16.5, { x: 250, l: -16, p: -6, n: 4, tw: -0.8, Su: 92, Sf: 66, w: 12, Nu: 0, Nf: 30, Lh: 4, Ln: 96, Rh: -60, Rn: 100 }],
          [19, { x: 300, w: -4 }],
          [
            21.4,
            {
              x: 380,
              l: 34,
              p: 16,
              n: -20,
              tw: 0.9,
              Su: -14,
              Sf: 2,
              w: -26,
              Nu: -184,
              Nf: 10,
              Lh: -36,
              Ln: 14,
              Rh: -140,
              Rn: 10,
              Rr: -70,
              f: "shout"
            },
            "x"
          ],
          [24, { x: 430, Lk: 0, Rk: 0, y: -300, Lx: 700, Rx: 130, Rr: -46 }],
          [30, { y: -340, w: -24 }]
        ]
      }),
      jL: J({
        st: 5,
        ac: 7,
        rc: 8,
        dmg: 28,
        hs: 17,
        bs: 11,
        point: 1,
        keys: [
          [2.6, { Su: -30, Sf: 96, w: 4, l: 2 }],
          [5.6, { Su: -20, Sf: 2, w: -18, l: 26, tw: 0.5 }, "x"],
          [12, { w: -20 }]
        ]
      }),
      jM: J({
        st: 8,
        ac: 6,
        rc: 13,
        dmg: 50,
        hs: 20,
        bs: 13,
        point: 1,
        keys: [
          [5, { Su: -120, Sf: 110, w: -6, l: -12, tw: -0.7, Nu: 214, Nf: 40, Lh: 4, Ln: 104, Rh: -40, Rn: 104 }],
          [
            8.6,
            {
              Su: -16,
              Sf: 2,
              w: -20,
              l: 36,
              p: 18,
              n: -20,
              tw: 0.9,
              Nu: 170,
              Nf: 8,
              Lh: -44,
              Ln: 14,
              Rh: -150,
              Rn: 10,
              Rr: -80,
              f: "shout"
            },
            "x"
          ],
          [14, { w: -22 }]
        ]
      }),
      // both blades crossed over his head, then down
      jH: J({
        st: 10,
        ac: 7,
        rc: 15,
        dmg: 78,
        hs: 24,
        bs: 16,
        spike: 1,
        big: 1,
        keys: [
          [7, { Su: 104, Sf: 40, w: 158, Nu: 100, Nf: 50, l: -20, p: -10, n: 2, Lh: -60, Ln: 100, Rh: -110, Rn: 100, o: "up" }],
          [8.6, { w: 164, l: -23 }],
          [12, { Su: -6, Sf: 8, w: -8, Nu: -20, Nf: 16, l: 38, p: 14, tw: 0.4, Lh: 0, Ln: 90, Rh: -66, Rn: 84, o: "front", f: "shout" }],
          [16, { Su: -66, Sf: 10, w: -80, Nu: -84, l: 52 }],
          [24, { w: -86 }]
        ]
      }),
      jK: J({
        kick: 1,
        hit: "L",
        st: 6,
        ac: 10,
        rc: 9,
        dmg: 46,
        hs: 19,
        bs: 12,
        keys: [
          [3.4, { Lh: 10, Ln: 116, Rh: -30, Rn: 116, l: 6, o: "kick" }],
          [6.6, { Lh: -20, Ln: 0, Lr: 34, Rh: -56, Rn: 124, l: -18, p: -14, Su: -130, Sf: 40, w: 60, Nu: 190, Nf: 20, f: "shout" }, "x"],
          [17, { Lh: -22 }]
        ]
      }),
      ...three("sp1", s =>
        B({
          name: "Botte",
          point: 1,
          ghost: 1,
          st: 19 - s,
          ac: 4,
          rc: 32,
          dmg: 80 + 10 * s,
          cine: s === 2 ? "botte" : 0,
          hs: 28,
          bs: 17,
          big: 1,
          keys: [
            [6, { x: -40, y: -170, l: 16, p: 8, n: -8, tw: -0.7, Su: -120, Sf: 100, w: 4, Nu: -60, Nf: 60, Rr: -40 }],
            [11, { x: 260, y: -90, l: 30, p: 14, Lk: 1, Lh: 0, Ln: 74, Rx: S.Rx + 330, Rr: -50 }],
            [15 - s, { x: 520 + 80 * s, y: -120, Lk: 0, Lx: S.Lx + 760 + 80 * s, Ly: 60, Rx: S.Rx + 560 + 80 * s, Su: -60, Sf: 60 }],
            [
              19.4 - s,
              {
                x: 820 + 90 * s,
                y: -330,
                p: 14,
                l: 30,
                n: -18,
                tw: 0.85,
                Su: 4,
                Sf: 0,
                w: 0,
                Nu: -188,
                Nf: 8,
                Lx: 1270 + 90 * s,
                Ly: 0,
                Rx: 420 + 90 * s,
                Rr: -44,
                f: "shout"
              },
              "x"
            ],
            [30, { x: 834 + 90 * s, w: -2 }]
          ]
        })
      ),
      // Moulinet: he rises, turning, a blade in each hand; what flies at him is swept away
      ...three("sp2", s =>
        B({
          name: "Moulinet",
          up: 1,
          wheel: 1,
          st: 5,
          ac: 17,
          rc: 30 + 3 * s,
          multi: 4,
          gap: 4,
          dmg: 27 + 4 * s,
          hs: 26,
          bs: 14,
          big: 1,
          launch: -1500,
          last: { dmg: 44 + 6 * s, launch: -2100, stage: 1 },
          inv: [0, 7 + 2 * s],
          jump: [5, -1800 - 150 * s, 300],
          cine: s === 2 ? "moulinet" : 0,
          keys: [
            [3.4, { y: -340, l: 34, p: 12, tw: -0.8, Su: -120, Sf: 30, w: -140, Nu: -60, Nf: 90, Rr: -40 }],
            [
              6,
              {
                x: 60,
                y: -40,
                l: 4,
                p: 0,
                tw: 0.4,
                Su: -8,
                Sf: 6,
                w: 0,
                Nu: -170,
                Nf: -4,
                Lk: 1,
                Rk: 1,
                Lh: -70,
                Ln: 20,
                Rh: -104,
                Rn: 20,
                Lr: -40,
                Rr: -60,
                f: "shout"
              }
            ],
            [7.6, { flip: 0 }],
            [9.4, { flip: -1, Su: 6, w: 8, Lh: -40, Ln: 80 }],
            [11.2, { flip: 0 }],
            [13, { flip: 1, Su: 14, w: 18 }],
            [14.8, { flip: 0 }],
            [16.6, { flip: -1, Su: 24, w: 30 }],
            [18.4, { flip: 0 }],
            [20.2, { flip: 1, Su: 44, w: 54, Nu: -160 }],
            [24, { Su: 80, w: 92, l: -14, n: -10, tw: 0.2 }],
            [38, { Su: 10, w: 40, l: 10, Lh: -70, Ln: 26, Rh: -98, Rn: 30, Nu: 150, Nf: 20, f: "calm" }]
          ]
        })
      ),
      // La Cape: it sweeps before him, swallows what comes, and he is on the other side
      ...three("sp3", s =>
        B({
          name: "La Cape",
          through: 1,
          cloak: [3, 14],
          inv: [2, 15],
          gone: [8, 13],
          st: 17,
          ac: 3,
          rc: 19 - 2 * s,
          dmg: 46 + 10 * s,
          hs: 24,
          bs: 15,
          big: 1,
          reach: 900,
          cine: s === 2 ? "cape" : 0,
          ev: [
            [
              1,
              p => {
                p.k.capeX = p.x;
                p.k.capeF = p.f;
                p.k.ate = 0;
                SND.swish(1.5);
              }
            ],
            [
              10,
              p => {
                // behind him if he is near enough, else as far as a long step goes
                const o = other(p),
                  D = (o.x - p.x) * p.f,
                  to = D > 0 && D < 1500 + 150 * s ? o.x + p.f * 640 : p.x + p.f * (900 + 120 * s);
                p.x = cl(to, -ARENA, ARENA);
                if ((o.x - p.x) * p.f < 0) p.f = -p.f;
                p.turn = 0;
                p.trail.push(null);
                smoke_(p.x, F0 - 20, 5, 700, { flat: 1, s: 90 });
              }
            ]
          ],
          keys: [
            [4, { y: -130, l: 14, tw: -0.9, Nu: 8, Nf: 30, N: "fist", Su: -120, Sf: 60, w: 30 }],
            [8, { y: -200, l: 26, tw: -1, Nu: 60, Nf: 20 }],
            [12, { y: -250, l: 10, tw: -0.7, Su: -112, Sf: 104, w: 2, Nu: -60, Nf: 60, N: "grip" }],
            [
              17.4,
              { x: 60, y: -180, Lx: S.Lx + 90, l: 22, p: 8, tw: 0.8, Su: -2, Sf: 4, w: 0, Nu: -170, Nf: 10, Rr: -36, f: "shout" },
              "x"
            ],
            [22, { w: -2 }]
          ]
        })
      ),
      // Le Gant: a challenge
      ...three("sp4", s =>
        B({
          name: "Le Gant",
          noHit: 1,
          st: 13 - 2 * s,
          ac: 2,
          rc: 18 - 2 * s,
          dmg: 0,
          keys: [
            [7 - s, { x: -20, y: -90, l: -12, tw: 0.5, n: 4, Nu: 150, Nf: 60, N: "fist", Su: -60, Sf: 50, w: 40 }],
            [
              13 - 2 * s,
              { x: 50, Lx: S.Lx + 60, y: -120, l: 26, p: 8, tw: -0.8, Nu: 6, Nf: 4, N: "open", Su: -140, Sf: 40, w: 50, f: "shout" },
              "x"
            ],
            [19 - 2 * s, { Nu: -8, l: 22 }]
          ],
          ev: [
            [
              13 - 2 * s,
              p => {
                const o = other(p);
                SND.swish(0.9);
                if (s === 2) shoot(p, { kind: "glove", v: 2700, dmg: 34, hs: 30, bs: 16, h: 980, vh: 0, g: 0, cine: "gant", life: 0.9 });
                else glove_(p, cl((p.x + o.x) / 2, p.x - 700, p.x + 700), 0.42 - 0.1 * s);
              }
            ]
          ]
        })
      ),
      super: B({
        name: "",
        point: 1,
        rank: 5,
        super: 1,
        ghost: 1,
        st: 8,
        ac: 7,
        rc: 38,
        dmg: 50,
        hs: 40,
        bs: 24,
        big: 1,
        inv: [0, 14],
        keys: [
          [4, { x: -30, y: -190, l: -14, tw: -0.8, Su: 26, Sf: 52, w: -4, Nu: 14, Nf: 20 }],
          [
            8.4,
            {
              x: 380,
              y: -330,
              p: 14,
              l: 30,
              n: -18,
              tw: 0.85,
              Su: 4,
              Sf: 0,
              w: 0,
              Nu: -188,
              Nf: 8,
              Lx: 830,
              Rx: S.Rx + 100,
              Rr: -44,
              f: "shout"
            },
            "x"
          ],
          [16, { x: 560, Lx: 1000, Rx: S.Rx + 280 }]
        ]
      }),
      // (of his staged moves only) hung above him, the point straight down
      down_: J({
        noHit: 1,
        trace: "W",
        st: 9,
        ac: 4,
        rc: 24,
        dmg: 0,
        keys: [
          [6, { Su: 96, Sf: 60, w: -80, l: -12, n: 20, tw: -0.4, Nu: 60, Nf: 60, Lh: 0, Ln: 120, Rh: -20, Rn: 124 }],
          [
            9.4,
            { Su: -84, Sf: 4, w: -89, l: 30, p: 16, n: -4, tw: 0.4, Nu: 150, Nf: 10, Lh: -70, Ln: 70, Rh: -120, Rn: 50, f: "shout" },
            "x"
          ],
          [37, {}]
        ]
      }),
      // both boots on his head
      jS: J({
        name: "À Pieds Joints",
        kick: 1,
        hit: ["L", "R"],
        rank: 4,
        dive: 1,
        ghost: 1,
        st: 9,
        ac: 34,
        rc: 8,
        dmg: 74,
        hs: 28,
        bs: 16,
        big: 1,
        ev: [
          DIVE[0],
          [
            9,
            p => {
              p.vy = 3100;
              p.vx = p.f * 1150;
            }
          ]
        ],
        keys: [
          [6, { Lh: 6, Ln: 126, Rh: -4, Rn: 126, l: 22, p: 8, n: 10, Su: 40, Sf: 40, w: 80, Nu: 130, Nf: 30, o: "kick" }],
          [
            10,
            { Lh: -74, Ln: 4, Lr: 6, Rh: -82, Rn: 4, Rr: 6, l: -6, p: -6, n: 26, Su: 120, Sf: 10, w: 110, Nu: 60, Nf: 14, f: "shout" },
            "x"
          ],
          [43, {}]
        ]
      })
    };
  }
};
