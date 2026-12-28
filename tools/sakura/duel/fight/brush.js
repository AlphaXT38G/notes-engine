// ── Ink: strokes of a loaded brush, left in the air where he and his blade went ──
// For who is painted in ink (`brush` in his art, arts.js). A stroke is a ribbon: points left one after the other, each with the time it was
// laid. Its picture (inkTex) says how wet it is from left to right: all black on the right, a few bristles in the middle, nothing on the
// left. As a point grows old it slides to the left: the stroke dries bristle by bristle and is gone. No shader, one small picture.
const SUMI_ = "150,178,255",
  PAPER_ = [0.957, 0.933, 0.871],
  BLACK_ = [0.075, 0.075, 0.165],
  INDIGO_ = [0.24, 0.31, 0.68],
  BLOOD_ = [0.79, 0.07, 0.17];
let STK = [],
  inkT_ = null;
const inkV = new Float32Array(4 * 2 * 400);
let inkB = null;
const inkTex = () => {
  if (inkT_) return inkT_;
  const w = 512,
    h = 128,
    c = mk(w, h),
    g = c.getContext("2d"),
    I = g.createImageData(w, h),
    r = R(23),
    N = [...Array(h + 8)].map(() => r()),
    big = [...Array(18)].map(() => r()),
    hair = [...Array(h)].map((_, y) => Math.pow(0.5 * N[y] + 0.5 * N[(y >> 1) + 4], 1.6)),
    streak = [...Array(h)].map(() => [...Array(34)].map(() => r()));
  for (let y = 0; y < h; y++) {
    const e = Math.min(y, h - 1 - y) / h,
      b = lerp(big[y >> 3], big[(y >> 3) + 1], (y & 7) / 8),
      dry = 0.06 + 0.42 * b + 0.34 * N[y] * N[y + 3] + (e < 0.09 ? 0.75 * (1 - e / 0.09) * (0.35 + 0.65 * N[y + 2]) : 0);
    for (let x = 0; x < w; x++) {
      const u = x / w,
        q = (x / w) * 32,
        i = q | 0,
        s = lerp(streak[y][i], streak[y][i + 1], q - i),
        a = sm01(-0.02, 0.05, u - dry - (s - 0.5) * 0.3 * (1 - u)),
        k = 4 * (y * w + x);
      const h_ = hair[y],
        f = 0.5 + 0.5 * lerp(streak[(y * 7 + 11) % h][i], streak[(y * 7 + 11) % h][i + 1], q - i);
      I.data[k] = I.data[k + 1] = I.data[k + 2] = 255 * h_ * f;
      I.data[k + 3] = 255 * a * (N[y + 5] > 0.93 ? 0.35 : 1);
    }
  }
  g.putImageData(I, 0, 0);
  return (inkT_ = tex(c));
};
// what a stroke is laid down in, one over the other: colour, from where to where across it, how much wetter, how strong
const COATS = {
  blade: [
    [PAPER_, 0.2, 1.1, 0.05, 0.95],
    [INDIGO_, -0.06, 0.66, -0.16, 0.7],
    [BLACK_, 0.26, 1.04, 0, 0.98],
    [PAPER_, 0.86, 1.03, -0.3, 0.9]
  ],
  cloth: [
    [PAPER_, -0.13, 1.13, -0.04, 0.6],
    [BLACK_, 0, 1, 0.04, 0.97],
    [INDIGO_, 0.5, 1, -0.2, 0.8]
  ],
  cut: [
    [PAPER_, -0.3, 1.3, 0.1, 0.95],
    [BLACK_, 0, 1, 0.02, 0.98],
    [INDIGO_, 0.62, 1.02, -0.1, 0.8]
  ]
};
const stroke_ = (kind, o = {}) => {
  const s = { kind, P: [], life: 0.5, back: false, ...o };
  STK.push(s);
  if (STK.length > 64) STK.shift();
  return s;
};
const drawStrokes = (view, back) => {
  if (!STK.length) return;
  const red = inkT > 0.5;
  let on = false;
  for (let i = STK.length; i--;) {
    const s = STK[i],
      P = s.P,
      n = P.length;
    if (!n || clk - P[n - 1].t > s.life) {
      if (n || clk - (s.t0 || 0) > 0.2) STK.splice(i, 1);
      continue;
    }
  }
  for (const s of STK) {
    if (s.back !== back) continue;
    const P = s.P;
    let i0 = 0;
    while (i0 < P.length && clk - P[i0].t > s.life) i0++;
    i0 = Math.max(0, i0 - 1);
    const n = Math.min(P.length - i0, 400);
    if (n < 2) continue;
    if (!on) {
      on = true;
      if (!inkB) inkB = gl.createBuffer();
      gl.useProgram(P2);
      gl.enableVertexAttribArray(1);
      const m = mul(CLIP, view);
      gl.uniform3f(U2.m0, m[0], m[1], m[2]);
      gl.uniform3f(U2.m1, m[3], m[4], m[5]);
      gl.uniform1f(U2.N, 0);
      gl.uniform1i(U2.T, 0);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, inkTex());
      gl.bindBuffer(gl.ARRAY_BUFFER, inkB);
    }
    for (const [rgb, k0, k1, wet, al] of COATS[s.kind]) {
      if (red && rgb === PAPER_) continue;
      const c = red ? (s.kind === "cloth" ? BLACK_ : BLOOD_) : rgb;
      for (let j = 0; j < n; j++) {
        const q = P[i0 + j],
          age = (clk - q.t) / s.life,
          u = cl(1 - age + wet, 0.004, 0.996);
        let ax, ay, bx, by;
        if (q.b) {
          // thin where the brush came down and where it leaves
          const e = Math.pow(Math.min(1, (j + 0.6) / 6, (n - 1 - j + 0.9) / 4), 0.7);
          [bx, by] = q.b;
          ax = bx + (q.a[0] - bx) * e;
          ay = by + (q.a[1] - by) * e;
        } else {
          const p0 = P[Math.max(0, i0 + j - 1)],
            p1 = P[Math.min(P.length - 1, i0 + j + 1)],
            dx = p1.a[0] - p0.a[0],
            dy = p1.a[1] - p0.a[1],
            L = Math.hypot(dx, dy) || 1,
            e = q.w * Math.min(1, 0.25 + j * 0.4, 0.3 + (n - 1 - j) * 0.5);
          ax = q.a[0] + (dy / L) * e;
          ay = q.a[1] - (dx / L) * e;
          bx = q.a[0] - (dy / L) * e;
          by = q.a[1] + (dx / L) * e;
        }
        // it sags a little as it dries
        const sag = age * age * 34;
        for (const [z, k] of [
          [0, k0],
          [1, k1]
        ]) {
          const v = (j * 2 + z) * 4;
          inkV[v] = ax + (bx - ax) * k;
          inkV[v + 1] = ay + (by - ay) * k + sag;
          inkV[v + 2] = u;
          inkV[v + 3] = 0.02 + 0.96 * z;
        }
      }
      gl.uniform4f(U2.tint, c[0], c[1], c[2], rgb === BLACK_ && !red ? 0.8 : 0.93);
      gl.uniform1f(U2.al, al);
      gl.bufferData(gl.ARRAY_BUFFER, inkV.subarray(0, n * 8), gl.DYNAMIC_DRAW);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 16, 0);
      gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 16, 8);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, n * 2);
    }
  }
  if (on) {
    gl.disableVertexAttribArray(1);
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  }
};
// a drop thrown: ink, now and then paper or vermilion
const drop_ = (x, y, vx, vy, z, o = {}) =>
  P_("splash", x, y, rd(0.35, 0.8), z, 3, {
    add: 0,
    vx,
    vy,
    g: 3400,
    run: 0.03,
    asp: 0.7,
    rgb: Math.random() < 0.12 ? "214,52,38" : Math.random() < 0.3 ? "70,88,176" : "22,22,44",
    floor: 6,
    ...o
  });
// a blot on the ground, its paper round it
const blot_ = (x, z, l = 1.5) => {
  const ro = rd(0, 6),
    L = { add: 0, flat: 0.2, back: 1, ro, e: 0.12, fade: 3 };
  P_("ink", x, F0 + 8, l, z * 0.7, z * 1.12, { ...L, rgb: "214,206,196", al: 0.5 });
  P_("ink", x, F0 + 8, l, z * 0.6, z, { ...L, rgb: "20,20,42" });
};
// one stroke across a point, there at once: a cut
const inkCut = (x, y, an, L, k = 1, life = 0.55) => {
  const s = stroke_("cut", { life: scene_ ? life * 0.5 : life }),
    n = 16,
    c = Math.cos(an),
    d = Math.sin(an),
    bow = rd(-0.09, 0.09) * L;
  for (let i = 0; i <= n; i++) {
    const u = i / n,
      v = (u - 0.5) * L,
      h = bow * (1 - 4 * (u - 0.5) * (u - 0.5));
    s.P.push({
      a: [x + c * v - d * h, y + d * v + c * h],
      w: k * rd(24, 31) * (0.3 + 1.15 * Math.sin(Math.pow(u, 0.62) * Math.PI)),
      t: clk - (1 - u) * 0.12
    });
  }
  for (let i = 0; i < 7 * k; i++) {
    const v = rd(-0.45, 0.5) * L,
      q = rd(300, 1500);
    drop_(x + c * v, y + d * v, c * q - d * rd(-500, 500), d * q + c * rd(-500, 500) - 250, rd(8, 24) * k);
  }
};
// what follows him: his blade first, then his hem, his sleeves and his hair, thicker as they go faster
const HEM = [
  ["backR", 96],
  ["backL", 84],
  ["gore5", 62],
  ["bagS", 66],
  ["bagN", 60],
  ["pony", 34]
];
const inkFollow = (p, o, d) => {
  let S = p.stk;
  if (!p.c.brush) {
    p.stk = null;
    return;
  }
  if (!S) S = p.stk = { T: 0, B: null, H: {}, drip: 0 };
  let cut = false;
  for (const q of p.trail) {
    if (!q) {
      cut = true;
      continue;
    }
    if (q.t <= S.T) {
      cut = false;
      continue;
    }
    if (cut || !q.j || q.sp < 2200) S.B = null;
    cut = false;
    if (q.sp >= 2200) {
      if (!S.B) S.B = stroke_("blade", { life: p.st === "scene" ? 0.26 : p.mv && p.mv.rank > 2 ? 0.52 : 0.4 });
      S.B.P.push({ a: q.a, b: q.p, t: q.t });
      if (Math.random() < 0.3) drop_(q.p[0], q.p[1], (q.p[0] - q.a[0]) * rd(1, 5), (q.p[1] - q.a[1]) * rd(1, 5) - 200, rd(7, 20));
    }
    S.T = q.t;
  }
  if (d <= 0 || !p.on) return;
  for (const [n, w] of HEM) {
    const c = o.look.chains.find(c => c.n === n),
      s = c && o.ch[n];
    if (!s || !s.on) continue;
    const j = c.m - 1,
      at = at2(p, p.b, [s.x[j] + c.len[j] * Math.cos(s.a[j]), s.y[j] + c.len[j] * Math.sin(s.a[j])]),
      h = S.H[n] || (S.H[n] = {}),
      v = h.at ? Math.hypot(at[0] - h.at[0], at[1] - h.at[1]) / d : 0;
    if (v > 9000 || v < 260) {
      h.s = null;
      h.at = at;
      continue;
    }
    if (!h.s) h.s = stroke_("cloth", { back: true, life: 0.62, t0: clk });
    const P = h.s.P,
      l = P[P.length - 1];
    if (!l || Math.hypot(at[0] - l.a[0], at[1] - l.a[1]) > 12)
      P.push({ a: at, w: w * (0.42 + 0.58 * cl((v - 260) / 1700)) * rd(0.88, 1.1), t: clk });
    if (v > 600 && Math.random() < d * 8) drop_(at[0], at[1], rd(-300, 300) - p.vx * 0.2, -rd(100, 700), rd(7, 17), { back: 1 });
    h.at = at;
  }
  // a drop falls from the point of his sword while he waits
  if ((S.drip -= d) < 0 && p.b.q.vis > 0.5) {
    S.drip = rd(0.7, 1.5);
    const t = at2(p, p.b, tipOf_(p));
    drop_(t[0], t[1], 0, 60, 13, { rgb: "22,22,44", l: 0.9 });
  }
};
const tipOf_ = p => ap(p.b.blade, ...tipOf(p.b, p.c.weapon));
// ── a crescent painted once, three times over: the wave he lets go trembles as a drawing does ──
let moons_ = null;
const inkMoon = () =>
  moons_ ||
  (moons_ = [1, 2, 3].map(n => {
    const c = mk(560, 1040),
      g = c.getContext("2d"),
      r = R(n * 17);
    g.translate(-20, 520);
    g.lineCap = "butt";
    const arc = (q, a, b, w, cc) => {
      g.strokeStyle = cc;
      g.lineWidth = w;
      g.beginPath();
      g.ellipse(-40, 0, q, q * 1.02, 0, a, b);
      g.stroke();
    };
    for (let i = 0; i < 30; i++) {
      const k = i / 29,
        q = 300 + k * 196,
        e = 0.28 + 0.78 * Math.pow(k, 0.8);
      arc(q, -e * (1 + r() * 0.08) - 0.02, e * (1 + r() * 0.08), 9, "rgba(244,238,222,.95)");
    }
    for (let i = 0; i < 64; i++) {
      const k = i / 63,
        q = 316 + k * 160,
        e = 0.2 + 0.8 * Math.pow(k, 0.75),
        h = r(),
        cc = h < 0.2 ? "rgba(70,88,176,.95)" : h > 0.93 ? "rgba(244,238,222,.9)" : "rgba(20,20,42,.97)";
      let a = -e * (0.8 + r() * 0.28);
      const z = e * (0.8 + r() * 0.28);
      while (a < z) {
        const l = k > 0.42 ? 9 : 0.5 + r() * 1.3;
        arc(q, a, Math.min(z, a + l), 2.6 + r() * 3.6, cc);
        a += l + 0.02 + r() * 0.08;
      }
    }
    g.fillStyle = "rgba(20,20,42,.95)";
    for (let i = 0; i < 34; i++) {
      const a = (r() - 0.5) * 2.1,
        q = 490 + r() * r() * 70,
        z = 2 + r() * r() * 9;
      g.beginPath();
      g.ellipse(-40 + Math.cos(a) * q, Math.sin(a) * q, z * 1.6, z, a, 0, TAU);
      g.fill();
    }
    return c;
  }));
const inkShot = (g, s, t, k) => {
  if (s.kind !== "wave") return false;
  const m = inkMoon()[Math.floor(t * 14) % 3],
    z = s.hi ? 0.56 : 1,
    y0 = F0 - (s.hi ? 1240 : 740);
  g.save();
  g.translate(s.x, y0);
  g.scale(s.f * 1.25 * (s.hi ? 0.7 : 1), z * (0.4 + 0.72 * k) * (1 + 0.03 * Math.sin(t * 31)));
  g.drawImage(m, -330, -520);
  g.restore();
  s.ink =
    s.ink ||
    [
      [-300, 46],
      [-40, 58],
      [250, 50]
    ].map(([y, w]) => ({ y: y * z, w: w * (s.hi ? 0.7 : 1), s: stroke_("cloth", { back: true, life: 0.36, t0: clk }) }));
  for (const h of s.ink) {
    const l = h.s.P[h.s.P.length - 1];
    if (!l || Math.abs(s.x - l.a[0] - s.f * -150) > 30)
      h.s.P.push({ a: [s.x - s.f * 150, y0 + h.y + rd(-9, 9)], w: h.w * rd(0.7, 1.1), t: clk });
  }
  if (Math.random() < 0.5) drop_(s.x - s.f * 120, y0 + rd(-330, 330) * z, -s.f * rd(100, 700), -rd(0, 500), rd(8, 22));
  return true;
};
// ── his staged moves happen on paper: washes, a ring in one stroke, brushed streaks ──
const inkBacks = {};
const inkBack = k =>
  inkBacks[k] ||
  (inkBacks[k] = (() => {
    const c = mk(k === "speed" ? 1024 : 1024, k === "speed" ? 512 : 1024),
      g = c.getContext("2d"),
      r = R(k.length * 13 + 5),
      ink = a => `rgba(24,24,52,${a})`,
      ind = a => `rgba(74,92,170,${a})`;
    if (k === "speed") {
      for (let i = 0; i < 230; i++) {
        const y = r() * 512,
          w = 0.8 + Math.pow(r(), 4) * 20,
          l = 150 + r() * 640,
          x = r() * 1024,
          q = r();
        for (const dx of [-1024, 0]) {
          g.fillStyle = q < 0.35 ? ind(0.3 + q) : ink(0.3 + q * 0.6);
          g.beginPath();
          g.moveTo(x + dx, y);
          g.quadraticCurveTo(x + dx + l * 0.3, y - w, x + dx + l, y);
          g.quadraticCurveTo(x + dx + l * 0.3, y + w, x + dx, y);
          g.fill();
        }
      }
      return tex(c);
    }
    g.translate(512, 512);
    if (k === "burst") {
      for (let i = 0; i < 260; i++) {
        const a = r() * TAU,
          q = r(),
          s = 230 + q * 190,
          w = 0.004 + Math.pow(r(), 3) * 0.045;
        g.fillStyle = q < 0.3 ? ind(0.45) : ink(0.35 + q * 0.6);
        g.beginPath();
        g.moveTo(Math.cos(a) * s, Math.sin(a) * s);
        g.lineTo(Math.cos(a - w) * 760, Math.sin(a - w) * 760);
        g.lineTo(Math.cos(a + w) * 760, Math.sin(a + w) * 760);
        g.fill();
      }
      for (let i = 0; i < 70; i++) {
        const a = r() * TAU,
          q = 230 + r() * 230,
          z = 2 + r() * r() * 13;
        g.fillStyle = ink(0.9);
        g.beginPath();
        g.ellipse(Math.cos(a) * q, Math.sin(a) * q, z * 2, z, a, 0, TAU);
        g.fill();
      }
      return tex(c);
    }
    // the ring: begun heavy, ended dry; a pale wash inside it
    const h = g.createRadialGradient(0, 0, 120, 0, 0, 400);
    h.addColorStop(0, ind(0));
    h.addColorStop(0.75, ind(0.1));
    h.addColorStop(1, ind(0));
    g.fillStyle = h;
    g.fillRect(-512, -512, 1024, 1024);
    for (let i = 0; i < 78; i++) {
      const e = i / 77,
        q = 330 + e * 92 + r() * 3,
        dry = 0.55 + 0.42 * Math.pow(r(), 0.6),
        z = TAU * 0.93 * dry;
      g.strokeStyle = r() < 0.2 ? ind(0.7) : ink(0.85);
      g.lineWidth = 1.2 + r() * 2.6;
      let a = -2.2 + r() * 0.05;
      const end = a + z;
      while (a < end) {
        const u = (a + 2.2) / (TAU * 0.93),
          l = u < 0.45 ? 9 : 0.1 + r() * 0.7 * (1.3 - u);
        g.beginPath();
        g.ellipse(0, 0, q + u * 14, q - u * 8, 0, a, Math.min(end, a + l));
        g.stroke();
        a += l + r() * 0.16 * u;
      }
    }
    g.fillStyle = ink(0.9);
    for (let i = 0; i < 40; i++) {
      const a = r() * TAU,
        q = 430 + r() * r() * 70,
        z = 1.5 + r() * r() * 9;
      g.beginPath();
      g.arc(Math.cos(a) * q, Math.sin(a) * q, z, 0, TAU);
      g.fill();
    }
    return tex(c);
  })());
const inkStage = (W, H, gy, t, s, k, F, al, par) => {
  draw(X.paper, [W / 1024, 0, 0, 0, H / 640, 0], 1024, 640, 0, { al, far: 0.001 });
  if (k === "speed") {
    const w = Math.max(W, H * 1.6),
      x = (-F * s * w * 3.1) % w;
    for (const i of [-1, 0, 1]) draw(inkBack("speed"), [w / 1024, 0, x + i * w, 0, H / 512, 0], 1024, 512, 0, { al: al * 0.8, far: 0.001 });
  } else if (k === "burst") {
    const z = (Math.hypot(W, H) * 1.12) / 1024,
      a = Math.floor(t * 14) * 1.7;
    draw(inkBack("burst"), mul(mul(tr(W / 2, H / 2), ro(a)), mul(sc(z * (1 + 0.05 * Math.sin(a * 3))), tr(-512, -512))), 1024, 1024, 0, {
      al: al * 0.85,
      far: 0.001
    });
  } else {
    const r = Math.min(H * (k === "moon" ? 0.56 : 0.46), W * 0.6);
    draw(inkBack("ring"), mul(mul(tr(W / 2 + par * 0.05, H * 0.45), ro(s * 0.05)), mul(sc(r / 440), tr(-512, -512))), 1024, 1024, 0, {
      al: al * (k === "moon" ? 0.95 : 0.6),
      far: 0.001
    });
  }
  // the ground: one wide wash
  draw(X.dark, [W / 4, 0, 0, 0, H / 4, gy + (5 * H) / 810], 4, 4, 0, { al: al * 0.93, far: 0.001 });
};
