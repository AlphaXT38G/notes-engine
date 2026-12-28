// ── The chain of the kusarigama: a rope of iron links between the sickle's butt, the back hand and the weight ──
// The pose says where the hands and the weight are (ca, cr in pose.js); what hangs between them is simulated
// in the room, so it swings, whips and goes slack by itself. Its links are pieces of the fighter's sheet.
const ROPE = { a: 12, b: 26, slack: 560, step: 27 };
const makeRope = () => ({ A: null, B: null, len: 0 });
const line3 = (n, p, q) => {
  const x = new Float64Array(n * 2),
    o = new Float64Array(n * 2);
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1);
    x[2 * i] = o[2 * i] = p[0] + (q[0] - p[0]) * u;
    x[2 * i + 1] = o[2 * i + 1] = p[1] + (q[1] - p[1]) * u;
  }
  return { n, x, o };
};
// one part of it, held at both ends, `len` long
const hang = (r, p, q, len, dt, g, ground) => {
  const { n, x, o } = r,
    l = len / (n - 1),
    k = Math.exp(-dt * 2.2),
    h = Math.min(dt, 0.02);
  if (Math.hypot(x[0] - p[0], x[1] - p[1]) > 900) return Object.assign(r, line3(n, p, q));
  for (let i = 1; i < n - 1; i++) {
    const vx = (x[2 * i] - o[2 * i]) * k,
      vy = (x[2 * i + 1] - o[2 * i + 1]) * k;
    o[2 * i] = x[2 * i];
    o[2 * i + 1] = x[2 * i + 1];
    x[2 * i] += vx;
    x[2 * i + 1] += vy + g * h * h;
  }
  for (let it = 0; it < 14; it++) {
    x[0] = p[0];
    x[1] = p[1];
    x[2 * n - 2] = q[0];
    x[2 * n - 1] = q[1];
    for (let i = 0; i < n - 1; i++) {
      const a = 2 * i,
        dx = x[a + 2] - x[a],
        dy = x[a + 3] - x[a + 1],
        d = Math.hypot(dx, dy) || 1,
        e = (d - l) / d,
        wa = i ? 0.5 : 0,
        wb = i < n - 2 ? 0.5 : 0,
        w = wa + wb || 1;
      x[a] += (dx * e * wa) / w;
      x[a + 1] += (dy * e * wa) / w;
      x[a + 2] -= (dx * e * wb) / w;
      x[a + 3] -= (dy * e * wb) / w;
    }
    for (let i = 1; i < n - 1; i++)
      if (x[2 * i + 1] > ground - 6) {
        x[2 * i + 1] = ground - 6;
        o[2 * i] += (x[2 * i] - o[2 * i]) * 0.3;
      }
  }
  x[0] = p[0];
  x[1] = p[1];
  x[2 * n - 2] = q[0];
  x[2 * n - 1] = q[1];
};
// butt (none: a whip, which starts at the hand), hand, weight: points of the room; dt 0 while everything is stopped.
// rest: how long it is when nothing pulls on it (a whip hangs in curves)
const stepRope = (r, butt, hand, weight, dt, ground, rest = 0) => {
  const d1 = butt ? Math.hypot(butt[0] - hand[0], butt[1] - hand[1]) : 0,
    d2 = Math.hypot(weight[0] - hand[0], weight[1] - hand[1]);
  if (!r.B) {
    r.A = butt && line3(ROPE.a, butt, hand);
    r.B = line3(ROPE.b, hand, weight);
    r.len = d2;
    for (let i = 0; butt && i < 30; i++) {
      hang(r.A, butt, hand, Math.max(d1 * 1.02, ROPE.slack), 0.016, 5200, ground);
    }
  }
  r.len = Math.max(d2 * 1.005 + 6, rest, r.len - dt * 3400);
  r.w = weight;
  if (dt <= 0) dt = 1e-4;
  const n = Math.max(1, Math.ceil(dt / 0.009));
  for (let i = 0; i < n; i++) {
    if (butt) hang(r.A, butt, hand, Math.max(d1 * 1.02, ROPE.slack - r.len * 0.12), dt / n, 5200, ground);
    hang(r.B, hand, weight, r.len, dt / n, 3600, ground);
  }
};
// the links laid along it, then the weight, in one call
const drawRope = (r, o, M_, al, tint, s) => {
  const L = o.look,
    D = L.D.places;
  if (!r.B || !D.link) return;
  const v = [],
    uv = [],
    quad = (n, x, y, a, k) => {
      const p = D[n],
        c = Math.cos(a) * k,
        s_ = Math.sin(a) * k,
        [X, Y, W, H] = p.slice(4),
        pt = [
          [X, Y],
          [X + W, Y],
          [X, Y + H],
          [X + W, Y],
          [X + W, Y + H],
          [X, Y + H]
        ],
        W2 = L.D.size;
      for (const [i, j] of pt) {
        v.push(x + i * c - j * s_, y + i * s_ + j * c);
        uv.push((p[0] + (i - X)) / W2[0], (p[1] + (j - Y)) / W2[1]);
      }
    };
  let q = 0;
  for (const R of [r.A, r.B]) {
    if (!R) continue;
    let left = 0;
    for (let i = 0; i < R.n - 1; i++) {
      const x = R.x[2 * i],
        y = R.x[2 * i + 1],
        dx = R.x[2 * i + 2] - x,
        dy = R.x[2 * i + 3] - y,
        d = Math.hypot(dx, dy) || 1,
        a = Math.atan2(dy, dx);
      let u = left;
      for (; u < d; u += ROPE.step * s)
        // a whip is thick in the hand and thin at its end
        quad(q++ & 1 ? "linkSide" : "link", x + (dx * u) / d, y + (dy * u) / d, a, r.A ? s : s * (1.25 - (0.55 * i) / R.n));
      left = u - d;
    }
  }
  const B = r.B,
    n = B.n;
  quad("weight", r.w[0], r.w[1], Math.atan2(B.x[2 * n - 1] - B.x[2 * n - 5], B.x[2 * n - 2] - B.x[2 * n - 6]), s);
  const m = mul(CLIP, M_);
  r.vb = r.vb || gl.createBuffer();
  r.ub = r.ub || gl.createBuffer();
  gl.useProgram(P2);
  gl.enableVertexAttribArray(1);
  gl.uniform3f(U2.m0, m[0], m[1], m[2]);
  gl.uniform3f(U2.m1, m[3], m[4], m[5]);
  gl.uniform4f(U2.tint, tint[0], tint[1], tint[2], tint[3]);
  gl.uniform1f(U2.N, 0);
  gl.uniform1i(U2.T, 0);
  gl.uniform1f(U2.al, al);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, L.tex);
  gl.bindBuffer(gl.ARRAY_BUFFER, r.vb);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.DYNAMIC_DRAW);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, r.ub);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uv), gl.DYNAMIC_DRAW);
  gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 0, 0);
  gl.drawArrays(gl.TRIANGLES, 0, v.length / 2);
  gl.disableVertexAttribArray(1);
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
};
