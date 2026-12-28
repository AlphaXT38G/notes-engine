// ── What stays: frost on a body, ice and plants standing on the ground ──
// STAND: things that stand in the room for a while, drawn over the fighters' feet: { x, t, life, draw(g, q, u) } (u: from 1 to 0 as it goes).
// under(view, u): what of it lies under their feet, drawn before them, with draw() of base.js.
// Extras are the small drawings of a fighter's sheet that are no part of his body (`x_<name>`, anime/pack.py).
const AMBER_ = "255,184,76"; // the light of the plant
let STAND = [];
const stand_ = o => {
  STAND.push({ t: 0, life: 1, seed: rnd(0, 9), ...o });
  if (STAND.length > 60) STAND[0].t = STAND[0].life; // too many: the oldest ends now
};
// an extra of his sheet at x, y (its middle), z times its size
const extra_ = (id, g, n, x, y, z, ro_ = 0, al = 1, f = 1) => {
  const I = IMGS[id],
    D = SHEETS[id] && SHEETS[id][SIDE0],
    r = D && D.places["x_" + n];
  if (!I || !r || al < 0.01) return false;
  const k = I.width / D.size[0];
  g.save();
  g.translate(x, y);
  g.rotate(ro_);
  g.scale(z * f, z);
  g.globalAlpha = al;
  g.drawImage(I, r[0] * k, r[1] * k, r[2] * k, r[3] * k, -r[6] / 2, -r[7] / 2, r[6], r[7]);
  g.restore();
  return true;
};
// ── ice ──
// a crystal standing at x, y: h high, w wide, leaning by a; three faces and the ink line of the drawings
// (thin: how much of its faces is left, for one who must be seen inside it; its line stays)
const shard_ = (g, x, y, h, w, a = 0, al = 1, thin = 1) => {
  if (h < 4 || al < 0.01) return;
  g.save();
  g.translate(x, y);
  g.rotate(a);
  g.globalAlpha = al * thin;
  const P = [
      [-w * 0.42, 0],
      [-w * 0.55, -h * 0.4],
      [-w * 0.08, -h],
      [w * 0.5, -h * 0.34],
      [w * 0.4, 0]
    ],
    face_ = (c, L) => {
      g.fillStyle = c;
      g.beginPath();
      L.forEach(p => g.lineTo(p[0], p[1]));
      g.fill();
    },
    M = [w * 0.06, -h * 0.3];
  face_("#8fd0f2", P);
  face_("#e6f7ff", [P[0], P[1], P[2], M, [0, 0]]);
  face_("#4f86c9", [P[2], P[3], P[4], [w * 0.16, 0], M]);
  g.globalAlpha = al * Math.sqrt(thin);
  face_("rgba(255,255,255,.95)", [
    [-w * 0.34, -h * 0.34],
    [-w * 0.1, -h * 0.86],
    [-w * 0.2, -h * 0.36]
  ]);
  g.globalAlpha = al;
  g.strokeStyle = "#1a1138";
  g.lineWidth = 7;
  g.lineJoin = "round";
  g.beginPath();
  P.forEach(p => g.lineTo(p[0], p[1]));
  g.closePath();
  g.stroke();
  g.restore();
};
// chips of ice thrown from a point
const chips_ = (x, y, n, v, o = {}) => {
  for (let i = 0; i < n; i++) {
    const a = rnd(0, TAU),
      s = v * rnd(0.3, 1.2);
    P_("leaf", x + rnd(-40, 40), y + rnd(-60, 60), rnd(0.35, 0.9), rnd(20, 58), 8, {
      add: 0,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s - (o.up || 400),
      g: 3200,
      ro: rnd(0, 6),
      vr: rnd(-16, 16),
      asp: rnd(0.5, 1),
      fade: 5,
      floor: 6,
      rgb: ["232,248,255", "150,210,244", "92,150,214"][i % 3]
    });
  }
  P_("glow", x, y, 0.3, 200, 460, { rgb: "130,205,255", al: 0.6 });
};
// a bush of crystals coming out of the ground at x, k times the usual; it stands a moment, then crumbles
const spikes_ = (x, k = 1, life = 0.7) => {
  const L = [-0.52, 0.5, -0.24, 0.27, 0].map((a, i) => ({
    a: a * rnd(0.8, 1.2),
    h: (i === 4 ? 640 : i > 1 ? 470 : 300) * k * rnd(0.88, 1.1),
    w: (i === 4 ? 170 : 130) * k,
    dx: a * 190 * k
  }));
  stand_({
    x,
    life,
    draw(g, q, u) {
      const up = 1 - Math.pow(1 - cl(q.t / 0.07), 3),
        al = cl(u * 5);
      for (const s of L) shard_(g, q.x + s.dx, F0 + 26, s.h * up * (0.86 + 0.14 * al), s.w, s.a, al);
    },
    end: q => chips_(q.x, F0 - 160 * k, (9 * k) | 0, 900)
  });
  chips_(x, F0 - 120, (12 * k) | 0, 1700, { up: 900 });
  smoke_(x, F0 - 20, (4 * k) | 0, 900, { flat: 1, rgb: [0.78, 0.9, 1], s: 100 });
  SND.ice(k);
};
Object.assign(SND, {
  ice(k = 1) {
    noise(0.09, 5200, "highpass", 0.35 * k, 0, 1, 2);
    tone(1900, 0.22, 0.1 * k, 0, 900);
    tone(2700, 0.3, 0.06 * k, 0.03, 1500);
    noise(0.25, 900, "bandpass", 0.25 * k, 0.02, 0.8, 1.6);
  },
  leaf(k = 1) {
    for (let i = 0; i < 4; i++) noise(0.06, 1500 + i * 700, "bandpass", 0.2 * k, i * 0.035, 2, 1.5);
  }
});
// ── frost ──
// Three blows of ice and he is ice himself for a moment. The marks are crystals growing on him; they melt when he is left alone.
// After it, the cold cannot take him again for a while: it opens one chance, never a loop.
const FROST_AT = [
  ["CHEST", 0.25, 0.2, -0.5],
  ["HIPS", 0.6, 0.4, 0.45],
  ["CHEST", 0.7, 0.7, 0.7]
];
// struck while he is ice: it breaks, and the harder the blow the more it costs him
const shatter = (p, o, m) => {
  const k = m.rank > 2 || m.big ? 1 : m.rank > 1 ? 0.7 : 0.4;
  o.iced = 0;
  hurt(p, o, 40 * k, 1);
  chips_(o.x, F0 + o.y - 760, (46 * k) | 0, 2600, { up: 700 });
  shk = Math.max(shk, 20 * k);
  hs = Math.max(hs, 12 * k);
  SND.ice(1.6 * k);
  ring(o.x, F0 + o.y - 760, 760, "190,232,255", 0.4);
  say4(p, "Shattered", "good");
};
const chill = (p, o) => {
  if (o.iced > 0 || o.warmT > 0) return;
  o.frost = (o.frost || 0) + 1;
  o.frostT = 5;
  SND.ice(0.5 + 0.2 * o.frost);
  if (o.frost < 3 || o.y < 0 || o.st !== "hit") {
    o.frost = Math.min(o.frost, 2);
    return;
  }
  o.frost = 0;
  o.iced = 1.15;
  o.ts = 0; // ice is enough: slowed as well, he would stand there for five seconds
  o.warmT = 6;
  setSt(o, "hit", "stun", 3);
  o.stunT = 68;
  o.push = 0;
  hs = 14;
  SND.ice(1.5);
  kanji("凍", "#d9f2ff", 420);
  say4(o, "Frozen", "bad");
  chips_(o.x, F0 - 700, 18, 1300);
};
const stepMarks = d => {
  // (a step may add or take away others)
  for (const q of STAND.slice()) {
    q.t += d;
    if (q.step) q.step(q, d);
  }
  const over_ = STAND.filter(q => q.t > q.life);
  if (over_.length) STAND = STAND.filter(q => q.t <= q.life);
  for (const q of over_) if (q.end) q.end(q);
  for (const p of [me, him]) {
    if (p.warmT > 0) p.warmT -= d;
    if (p.bound > 0) p.bound = p.st === "hit" ? p.bound - d : 0;
    if (p.iced > 0) {
      p.iced -= d * rate(p); // at his own pace, as the time he stays stunned
      if (p.iced <= 0 || p.st !== "hit") {
        p.iced = 0;
        chips_(p.x, F0 + p.y - 700, 20, 1100);
      }
    }
    if (p.frost > 0 && (p.frostT -= d) <= 0) {
      p.frost--;
      p.frostT = 2.5;
    }
  }
};
const drawMarks = g => {
  for (const q of STAND) q.draw(g, q, 1 - q.t / q.life);
  for (const p of [me, him])
    if (p.b && p.on) {
      const n = p.frost || 0,
        R = p.body.look.R;
      for (let i = 0; i < n; i++) {
        const [b, u, v, a] = FROST_AT[i],
          J = R.joints,
          s = J.sword[0],
          m = J.L[0],
          at = at2(p, p.b, ap(p.b[b], s[0] + (m[0] - s[0]) * u, s[1] + (m[1] - s[1]) * v)),
          k = 1 - 0.3 * cl(1 - p.frostT);
        for (const [da, h] of [
          [-0.5, 120],
          [0.45, 130],
          [0, 190]
        ])
          shard_(g, at[0], at[1], h * k, 56, a + da);
      }
      if (p.iced > 0) {
        const T = ((p.c.tall || 1420) / scaleOf(p)) * p.c.size,
          al = 0.62 * cl(p.iced * 6),
          z = p.iced < 0.35 ? rnd(-6, 6) : 0;
        for (const [dx, h, w, a] of [
          [-260, 0.62, 230, -0.2],
          [250, 0.7, 240, 0.18],
          [-90, 1.02, 300, -0.05],
          [110, 0.94, 290, 0.07],
          [0, 0.5, 330, 0]
        ])
          shard_(g, p.x + dx * p.c.size + z, F0 + p.y + 24, T * h, w * p.c.size, a, al);
      }
      g.globalAlpha = 1;
    }
};
