// ── A beam out of someone's mouth ──
// A ribbon from the mouth to the edge of the arena, drawn on the graphics card in layers added to one another: a wide halo, two
// layers of streaks running at two speeds, a white heart, two strands turning around it. `p.beam` is what is seen: a its angle
// (up is positive), k how open it is (0 to 1), w how wide; who opened it says so (`hold`), it closes by itself.
const mouthOf = p => {
  const n = p.body.look.R.joints.neck,
    m = p.c.mouth || [-80, 40];
  return at2(p, p.b, ap(p.b.HEAD, n[0] + m[0], n[1] + m[1]));
};
let beamT_ = null,
  beamB = null;
const beamV = new Float32Array(4 * 2 * 48);
// two pictures in one: the upper half streaks that repeat along the beam, the lower half a plain soft band
const beamTex = () => {
  if (beamT_) return beamT_;
  const w = 512,
    h = 128,
    c = mk(w, h),
    g = c.getContext("2d"),
    I = g.createImageData(w, h),
    r = R(41),
    row = n => {
      const L = [...Array(n)].map(() => r());
      return x => {
        const q = x * n,
          i = q | 0,
          f = q - i,
          s = f * f * (3 - 2 * f);
        return lerp(L[i % n], L[(i + 1) % n], s);
      };
    },
    A = [...Array(66)].map(() => [row(5), row(17)]);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const u = x / w,
        top = y < 64,
        v = ((top ? y : y - 64) + 0.5) / 64,
        e = 1 - Math.abs(v * 2 - 1);
      let a;
      if (top) {
        const n = 0.6 * A[y][0](u) + 0.4 * A[y + 1][1](u);
        a = cl(Math.pow(e, 0.7) * 1.5) * cl((n - 0.36) * 3.1);
      } else a = Math.pow(e, 2.1);
      const k = 4 * (y * w + x);
      I.data[k] = I.data[k + 1] = I.data[k + 2] = I.data[k + 3] = 255 * a;
    }
  g.putImageData(I, 0, 0);
  beamT_ = tex(c);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  return beamT_;
};
// one layer: how wide, how fast it runs, from where to where in the picture, its colour; off: how far from the axis, along it
const beamLayer = (B, L, W, run, v0, v1, rgb, al, off) => {
  const n = 40,
    c = Math.cos(B.a) * B.f,
    s = -Math.sin(B.a);
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1),
      d = L * u * u,
      w = W * Math.min(1, 0.2 + d / 520) * (1 + 0.07 * Math.sin(d * 0.012 - clk * 46) + 0.05 * Math.sin(d * 0.031 - clk * 71)),
      o = off ? off(d) : 0,
      x = B.x + c * d,
      y = B.y + s * d,
      k = i * 8,
      U = d / 1500 - clk * run;
    beamV[k] = x - s * (o - w);
    beamV[k + 1] = y + c * (o - w);
    beamV[k + 2] = U;
    beamV[k + 3] = v0;
    beamV[k + 4] = x - s * (o + w);
    beamV[k + 5] = y + c * (o + w);
    beamV[k + 6] = U;
    beamV[k + 7] = v1;
  }
  gl.uniform4f(U2.tint, rgb[0], rgb[1], rgb[2], 1);
  gl.uniform1f(U2.al, al);
  gl.bufferData(gl.ARRAY_BUFFER, beamV.subarray(0, n * 8), gl.DYNAMIC_DRAW);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 16, 0);
  gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 16, 8);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, n * 2);
};
const drawBeam = (view, p, dt) => {
  const B = p.beam;
  if (!B) return;
  // (while a blow stops the picture nobody holds it open: it must not close for that)
  if (!B.hold && hs <= 0) B.k -= dt * 7;
  B.hold = false;
  if (B.k <= 0) {
    p.beam = null;
    return;
  }
  [B.x, B.y] = mouthOf(p);
  B.f = p.f;
  const k = B.k,
    w = 112 * B.w * p.c.size * (k < 0.5 ? k * 1.3 : 0.65 + (k - 0.5) * 0.7),
    L = ARENA * 2.4,
    G = rgbOf(p.c.glow),
    K = rgbOf(p.c.core),
    ink = inkT > 0.5,
    m = mul(CLIP, view);
  if (!beamB) beamB = gl.createBuffer();
  gl.useProgram(P2);
  gl.enableVertexAttribArray(1);
  gl.uniform3f(U2.m0, m[0], m[1], m[2]);
  gl.uniform3f(U2.m1, m[3], m[4], m[5]);
  gl.uniform1f(U2.N, 0);
  gl.uniform1i(U2.T, 0);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, beamTex());
  gl.bindBuffer(gl.ARRAY_BUFFER, beamB);
  if (ink) beamLayer(B, L, w * 1.4, 3, 0.01, 0.49, [0.79, 0.07, 0.17], 1);
  else {
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    beamLayer(B, L, w * 1.75, 0, 0.51, 0.99, [G[0] * 0.62, G[1] * 0.3, G[2] * 0.34], 0.85);
    gl.blendFunc(gl.ONE, gl.ONE);
    beamLayer(B, L, w * 4.6, 0, 0.51, 0.99, G, 0.34 * k);
    beamLayer(B, L, w * 1.7, 3.1, 0.01, 0.49, G, 0.95);
    beamLayer(B, L, w * 1.25, 5.3, 0.49, 0.01, K, 0.8);
    for (const q of [0, Math.PI])
      beamLayer(B, L, w * 0.3, 2, 0.51, 0.99, K, 0.75, d => Math.sin(d * 0.0052 - clk * 34 + q) * w * 1.22 * Math.min(1, d / 500));
    beamLayer(B, L, w * 0.78, 0, 0.51, 0.99, [1, 1, 1], 1);
    beamLayer(B, L, w * 0.5, 0, 0.51, 0.99, [1, 1, 1], 0.9);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }
  gl.disableVertexAttribArray(1);
  quads_();
  // at the mouth, and what it tears off on its way
  const c = Math.cos(B.a) * B.f,
    s = -Math.sin(B.a);
  if (!ink) {
    P_("flare", B.x + c * 60, B.y + s * 60, 0.05, 250 * B.w * k, 290 * B.w * k, { rgb: p.c.core, al: 0.6 });
    P_("glow", B.x + c * 90, B.y + s * 90, 0.06, 300 * B.w * k, 340 * B.w * k, { rgb: p.c.glow, al: 0.5 });
    if (Math.random() < dt * 40)
      P_("burst", B.x + c * 120, B.y + s * 120, 0.09, 110 * B.w, 230 * B.w, { ro: rnd(0, 6), rgb: p.c.core, al: 0.8 });
  }
  for (let i = 0; i < 3; i++)
    if (Math.random() < dt * 60 * k) {
      const d = rnd(200, 3200),
        o = rnd(-1, 1) * w * 1.4;
      P_("streak", B.x + c * d - s * o, B.y + s * d + c * o, rnd(0.14, 0.34), rnd(16, 42), 4, {
        vx: c * rnd(1800, 5200) - s * o * 3,
        vy: s * 3000 + c * o * 3,
        run: 0.05,
        rgb: i ? p.c.glow : p.c.core
      });
    }
  // where it meets the ground it digs
  if (s > 0.02) {
    const d = (F0 - B.y) / s;
    if (d < 3600 && Math.random() < dt * 50)
      P_("flame", B.x + c * d + rnd(-120, 120), F0, rnd(0.3, 0.7), rnd(120, 260), 30, { vy: -rnd(900, 2800), rgb: p.c.glow, al: 0.9 });
  }
};
// the air and the light drawn into the mouth before it
const inhale_ = (p, n, k = 1) => {
  const M = mouthOf(p);
  for (let i = 0; i < n; i++) {
    const a = (p.f > 0 ? 0 : Math.PI) + rnd(-1.5, 1.5),
      d = rnd(320, 950) * k,
      x = M[0] + Math.cos(a) * d,
      y = M[1] + Math.sin(a) * d * 0.8;
    P_("streak", x, y, rnd(0.16, 0.34), rnd(22, 60), 4, { x0: x, y0: y, to: M, ro: a, asp: 3, rgb: i % 3 ? p.c.glow : p.c.core, in: 0.08 });
  }
  return M;
};
const openBeam = (p, k, w) => {
  const B = p.beam || (p.beam = { k: 0, w, a: 0, f: p.f });
  B.k = Math.max(B.k, k);
  B.w = w;
  B.a = p.aim || 0;
  B.hold = true;
  return B;
};
// how high the beam is where the other one stands; does it meet him
const beamHits = (p, o, m) => {
  const h = heights(o),
    M = mouthOf(p),
    d = (o.x - M[0]) * p.f;
  if (!h || d < -200) return false;
  const y = F0 - M[1] + Math.tan(p.aim || 0) * Math.max(0, d),
    r = m.hi ? 110 : 165;
  return h[0] < y + r && h[1] > y - r;
};
// the blow itself: he takes aim until the last images, then the beam only follows whom it holds
const stepBeam = (p, o, s, d, m) => {
  const M = mouthOf(p),
    ty = m.hi && o.y === 0 ? 1190 : -o.y + (o.st === "crouch" ? 430 : 680);
  // he aims at a point, not along a line: his mouth comes down as he leans forward
  if (s < m.st - 4 || !p.aimAt) p.aimAt = [o.x, ty];
  else if (p.touched && s < m.st + m.ac) {
    p.aimAt[0] = o.x;
    p.aimAt[1] += cl(ty - p.aimAt[1], -d * 2600, d * 2600);
  }
  p.aim = cl(Math.atan2(p.aimAt[1] - (F0 - M[1]), Math.max(260, (p.aimAt[0] - M[0]) * p.f)), -0.5, 0.95);
  if (s < m.st - 1) {
    if (Math.random() < d * 52) inhale_(p, 3);
    if (s > 5) P_("glow", M[0], M[1], 0.05, 70 + s * 7, 90 + s * 8, { rgb: p.c.glow, al: 0.7 });
    return;
  }
  if (s < m.st + m.ac) {
    openBeam(p, Math.min(1, (s - m.st + 1.5) / 4), m.beam);
    shk = Math.max(shk, 5 + 3 * m.beam);
    for (const q of shots)
      if (q.own !== p && q.t < 9 && (q.x - M[0]) * p.f > 0) {
        q.t = 99;
        clash(q.x, F0 - 760, 1);
      }
  }
};
