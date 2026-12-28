// ── A fighter's body: a cut-out puppet of some forty pieces, drawn in one call ──
// Each fighter is drawn from one or more sides (../../anime/<fighter>-<side>.js), cut into pieces. Nothing is ever stretched:
// - a rigid piece (an arm's half, a shin, a hand, the chest...) turns with ONE bone, round its joint (pose.js);
// - a piece of cloth, of hair, a cord is a chain of two to four links hung from a bone: each link turns, with
//   its own weight and swing, and keeps its length;
// - faces, hands and feet are changed for another drawing of them (RIG.swaps), as cartoons do.
// RIGS (made by ../../anime/bodies.mjs) says, for each side of each fighter, the joints, the pieces, the chains and the order of drawing.
// the pictures of the sheets, for what is drawn on the flat canvas too
const IMGS = {};
const potTex = c => {
  const x = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, x);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
  gl.generateMipmap(gl.TEXTURE_2D);
  for (const [k, v] of [
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]
  ])
    gl.texParameteri(gl.TEXTURE_2D, k, v);
  const e = gl.getExtension("EXT_texture_filter_anisotropic");
  if (e) gl.texParameteri(gl.TEXTURE_2D, e.TEXTURE_MAX_ANISOTROPY_EXT, 2);
  return x;
};
// ── what never changes for a side of a fighter: his pieces, their bones, the order, the picture ──
// R: its rig; D: {size, places} of its sheet (places: x, y, w, h in the sheet, then in the drawing); blade: the weapon's place from the hand
const makeLook = (R, D, blade, image, px = 0) => {
  const alt = {},
    pos = [],
    uv = [],
    car = [],
    at = {},
    idx = [],
    lists = {},
    chains = [],
    ci = {};
  for (const n in R.chains) {
    const c = R.chains[n],
      p = c.pts,
      m = p.length - 1,
      rest = [],
      len = [];
    for (let i = 0; i < m; i++) {
      const x = p[i + 1][0] - p[i][0],
        y = p[i + 1][1] - p[i][1];
      rest.push(Math.atan2(y, x));
      len.push(Math.hypot(x, y));
    }
    const k = c.k === undefined ? 0.4 : c.k,
      K = c.legs === undefined ? lerp(42, 360, k * k) : c.soft ? lerp(120, 260, k) : lerp(240, 420, k);
    ci[n] = chains.length;
    chains.push({
      n,
      on: BI[c.on] * 6,
      p,
      rest,
      len,
      m,
      legs: c.legs,
      // soft: a heavy cloth cut in many short links. It bends little by little from the thigh to the shin, comes a little late, and lies
      // flat on the ground instead of going under it
      soft: c.soft,
      nest: c.nest, // hard rings one over the other, not a cloth: they never lie down, they go into one another (how far the last one goes past its joint)
      led: c.led, // the pose may lead it (`ca` its direction, `cs` how much, 0 to 1): a napkin that is snapped
      k,
      K,
      C: 2 * (c.legs === undefined ? 0.3 : 0.46) * Math.sqrt(K),
      lim: c.legs === undefined ? lerp(1.5, 0.5, k) : 0.5,
      ph: chains.length * 1.7,
      // where a point of the cloth is: near a joint it turns between its two links (a piece that names its `link` is stiff)
      spot(x, y) {
        let j = 0,
          w = 1,
          best = 1e9;
        for (let i = 1; i < m; i++) {
          const tx = Math.cos(rest[i - 1]) + Math.cos(rest[i]),
            ty = Math.sin(rest[i - 1]) + Math.sin(rest[i]),
            u = ((x - p[i][0]) * tx + (y - p[i][1]) * ty) / Math.hypot(tx, ty),
            z = (c.soft ? 0.5 : 0.42) * Math.min(len[i - 1], len[i]);
          if (Math.abs(u) < best) {
            best = Math.abs(u);
            j = i;
            w = sm01(-z, z, u);
          }
        }
        return [j, w, x - p[j][0], y - p[j][1]];
      }
    });
  }
  for (const g in R.swaps || {}) for (const k in R.swaps[g]) alt[R.swaps[g][k]] = g;
  for (const n in D.places) {
    const P = R.pieces[n] || (n === "blade" ? { b: "BLADE" } : null);
    if (!P) continue;
    const r = D.places[n],
      c = P.chain !== undefined ? chains[ci[P.chain]] : null,
      b = n === "blade" ? blade : r.slice(4),
      mx = c ? Math.max(2, Math.min(12, Math.round(b[2] / 42))) : 1,
      my = c ? Math.max(2, Math.min(18, Math.round(b[3] / 36))) : 1,
      i0 = pos.length / 2;
    for (let j = 0; j <= my; j++)
      for (let i = 0; i <= mx; i++) {
        const x = b[0] + (b[2] * i) / mx,
          y = b[1] + (b[3] * j) / my;
        pos.push(x, y);
        uv.push((r[0] + (r[2] * i) / mx) / D.size[0], (r[1] + (r[3] * j) / my) / D.size[1]);
        if (c && P.link !== undefined) {
          const o = c.p[P.link];
          car.push(P.link, 1, x - o[0], y - o[1]);
        } else if (c) car.push(...c.spot(x, y));
        else car.push(0, 0, x, y);
      }
    at[n] = { n, g: alt[n] || "", c: c ? ci[P.chain] : -1, b: c ? 0 : BI[P.b] * 6, v: [i0, pos.length / 2], m: [mx, my] };
  }
  // the orders of drawing: an arm before or behind the body, a sword out or in its scabbard...
  for (const k in R.order) {
    const from = idx.length,
      parts = R.order[k].filter(n => at[n]).map(n => at[n]);
    for (const p of parts) {
      const [mx, my] = p.m;
      for (let j = 0; j < my; j++)
        for (let i = 0; i < mx; i++) {
          const a = p.v[0] + j * (mx + 1) + i;
          idx.push(a, a + 1, a + mx + 1, a + 1, a + mx + 2, a + mx + 1);
        }
    }
    lists[k] = { from, n: idx.length - from, parts };
  }
  const ub = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, ub);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uv), gl.STATIC_DRAW);
  const ib = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
  const T_ = potTex(image);
  if (px) for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST);
  return {
    R,
    D,
    px,
    fk: skel(R),
    swaps: R.swaps || {},
    chains,
    tex: T_,
    ub,
    ib,
    nv: pos.length / 2,
    car: new Float32Array(car),
    lists,
    pool: []
  };
};
const freeLook = L => {
  gl.deleteTexture(L.tex);
  gl.deleteBuffer(L.ub);
  gl.deleteBuffer(L.ib);
};
// ── one fighter's moving part: his bones, his cloth, his points ──
// sides: his looks by side; the first one that has come stands in for those still on their way
const makeBody = sides => ({
  sides,
  side: "",
  look: null,
  dir: 1,
  was: 1,
  B: new Float32Array(BONES.length * 6),
  ch: {},
  on: false,
  outs: {},
  out: null,
  vb: gl.createBuffer(),
  flip: [1, 0, 0, 0, 1, 0]
});
// the side to show: the one of his move, or, while he turns, his front then his back
const face = (o, side, flip) => {
  if (flip !== o.was) o.dir = flip < o.was ? 1 : -1;
  o.was = flip;
  let s = Math.abs(flip) < 0.5 ? (o.dir > 0 ? "front" : "back") : side;
  if (!o.sides[s]) s = o.sides[side] ? side : Object.keys(o.sides)[0];
  if (s !== o.side) {
    o.side = s;
    o.look = o.sides[s];
    o.out = o.outs[s] && o.outs[s].length === o.look.nv * 2 ? o.outs[s] : (o.outs[s] = new Float32Array(o.look.nv * 2));
    o.moved = o.on;
  }
  return o.look;
};
// the drawings chosen: the pose says so, or the hand that holds, the foot that leaves the ground say it for it
const setBones = (o, b, F) => {
  for (let i = 0; i < BONES.length; i++) o.B.set(b[BONES[i]], i * 6);
  const q = b.q,
    L = o.look,
    W = L.swaps,
    armed = !!F.weapon && q.vis > 0.5,
    K = (o.pick = o.pick || {}),
    held = armed && (!W.prop || !!q.prop),
    put = (g, k) => {
      const w = W[g];
      if (w) K[g] = w[k] || w[Object.keys(w)[0]];
    };
  o.flip = b.FLIP;
  o.vis = q.vis > 0.5;
  put("face", q.f);
  put("handS", q.S || (held || q.Sk > 0.5 ? "grip" : "fist"));
  put("handN", q.N || (q.Nk > 0.5 ? "grip" : "rest"));
  for (const k of ["L", "R"]) put("foot" + k, q[k + "k"] < 0.5 && q[k + "r"] < -24 && q[k + "y"] < 40 ? "toe" : "flat");
  // what he holds, and the key in his back, that turns
  if (W.prop) K.prop = W.prop[q.prop] || "";
  // the rings of a skirt: a, b, c, a third of a turn each, one against the next; s when they spin (a pose says it with `wind`)
  if (W.ring1)
    for (let i = 1; i < 4; i++) {
      const n = Math.floor((o.turn || 0) * (i % 2 ? 3 : -3)) % 3;
      K["ring" + i] = W["ring" + i][q.wind === "s" ? "s" : "abc"[(n + 3) % 3]];
    }
  if (W.wind) put("wind", q.wind || "abcb"[Math.floor(clk * 5) & 3]);
  o.order = L.lists[q.o] ? q.o : L.lists.drawn ? (o.vis ? "drawn" : "sheathed") : Object.keys(L.lists)[0];
  // (the same order in another state of his body, which his kit gives: "1", "2", "3", "B"...: heike.js)
  if (F.states) o.order = L.lists[(q.o || "main") + (o.mark || "")] ? (q.o || "main") + (o.mark || "") : "main" + (o.mark || "");
};
// The cloth: every link is a pendulum drawn back to where its bone wants it. dx, dy: how far he moved
// since the last time (the air holds the cloth back); ground: the height of the ground in his drawing.
// e: how far a link is from its place, kept from one side to the next by the chain's name
const simBody = (o, b, t, dt, wind, dx, dy = 0, ground = 1480) => {
  const B = o.B,
    still = dt < 0.002,
    r = n => Math.atan2(B[BI[n] * 6 + 3], B[BI[n] * 6]),
    L1 = r("L1"),
    R1 = r("R1"),
    L2 = r("L2"),
    R2 = r("R2"),
    n = still ? 0 : Math.max(1, Math.ceil(dt / 0.009)),
    h = n ? dt / n : 0;
  for (const c of o.look.chains) {
    let s = o.ch[c.n];
    const m = c.on,
      X = B[m] * c.p[0][0] + B[m + 1] * c.p[0][1] + B[m + 2],
      Y = B[m + 3] * c.p[0][0] + B[m + 4] * c.p[0][1] + B[m + 5];
    if (!s || s.a.length !== c.m)
      s = o.ch[c.n] = {
        a: new Float64Array(c.m),
        w: new Float64Array(c.m),
        T: new Float64Array(c.m),
        x: [],
        y: [],
        vx: 0,
        vy: 0,
        on: false
      };
    // where its bones want each link: a pleat follows the thigh, then the shin; the rest hangs from its bone
    const on = Math.atan2(B[m + 3], B[m]);
    const lead = c.led ? cl(b.q.cs) : 0,
      way = Math.PI + (b.q.ca - b.q.rot) * DEG,
      K = c.K * (1 + 9 * lead),
      C = c.C * (1 + 2 * lead);
    let up = 0;
    for (let i = 0; i < c.m; i++) {
      let d;
      if (c.legs === undefined) d = on * (0.3 + 0.7 * c.k);
      else {
        const th = lerp(L1, R1, c.legs),
          sh = lerp(L2, R2, c.legs);
        d = c.soft ? lerp(th, sh, sm01(0.2, 0.85, (i + 0.5) / c.m)) * (1 - (0.22 * i) / c.m) : i ? 0.35 * up + 0.65 * sh : th;
      }
      up = i ? up : d;
      let T = c.rest[i] + d;
      if (lead) T += lead * wrap(way - T);
      if (!s.on || o.moved) s.a[i] = T + (s.on ? wrap(s.a[i] - s.T[i]) : 0);
      else s.a[i] = T + wrap(s.a[i] - T);
      s.T[i] = T;
    }
    if (!s.on) {
      s.on = true;
      s.vx = s.vy = 0;
    } else if (n && !o.moved) {
      const lim = v => Math.max(-3200, Math.min(3200, v)),
        vx = lim((X - s.x0 + dx) / dt),
        vy = lim((Y - s.y0 + dy) / dt),
        ax = Math.max(-900, Math.min(900, vx - s.vx)),
        ay = Math.max(-900, Math.min(900, vy - s.vy));
      s.vx = vx;
      s.vy = vy;
      const air = (c.legs === undefined ? 7 : 5) * (1.15 - 0.6 * c.k),
        fine = c.soft ? c.m / 3 : 1; // (a short link weighs less: it must not be thrown further for that)
      for (let i = 0; i < c.m; i++) {
        const nx = -Math.sin(s.a[i]),
          ny = Math.cos(s.a[i]);
        s.w[i] -= ((ax * nx + ay * ny) / (c.len[i] * fine)) * 0.42;
      }
      for (let j = 0; j < n; j++)
        for (let i = 0; i < c.m; i++) {
          const nx = -Math.sin(s.a[i]),
            ny = Math.cos(s.a[i]),
            ph = t * 2.9 - i * 0.9 - c.ph,
            blow = wind * (1.1 - 0.8 * c.k) * (c.legs === undefined ? 1 : 0.35);
          // what the link above does is handed down, a little later: the cloth waves
          const want = s.T[i] + (i ? 0.7 * (s.a[i - 1] - s.T[i - 1]) : 0),
            push = (-(vx * nx + vy * ny) * air) / (c.len[i] * fine) + blow * (4.2 * Math.sin(ph) + 2.4 * Math.sin(ph * 0.57 + 1.3) + 2);
          s.w[i] += h * ((want - s.a[i]) * K - s.w[i] * C + push * (1 - lead));
          s.a[i] += h * s.w[i];
          const e = s.a[i] - s.T[i];
          if (e > c.lim || e < -c.lim) {
            s.a[i] = s.T[i] + (e > 0 ? c.lim : -c.lim);
            s.w[i] *= 0.4;
          }
        }
    }
    s.x0 = X;
    s.y0 = Y;
    // the joints; on the ground, the cloth lies down
    let x = X,
      y = Y;
    for (let i = 0; i < c.m; i++) {
      s.x[i] = x;
      s.y[i] = y;
      let a = s.a[i];
      const l = c.len[i],
        lo = ground - 8;
      // (a soft cloth comes down to the ground in a curve)
      const room = lo - y,
        fall = l * Math.sin(a),
        land_ = c.soft && room > 0 ? room * (fall < 0.55 * room ? 9 : 1 - 0.45 * Math.exp(1.22 - fall / (0.45 * room))) : room;
      if (c.nest === undefined && fall > land_) {
        const v = Math.asin(cl(land_ / l, -1, 1)),
          side = Math.cos(a) >= 0;
        a = side ? v : Math.PI - v;
        s.a[i] = s.T[i] + wrap(a - s.T[i]);
        s.w[i] *= 0.6;
      }
      x += l * Math.cos(a);
      y += l * Math.sin(a);
    }
    // what is too low for the ground is shared by all the rings; `sa` of the pose parts them instead
    if (c.nest !== undefined) {
      const z = c.m - 1,
        up = Math.sin(s.a[z]),
        wide = Math.max(0, b.q.sa),
        low = up > 0.4 ? cl(s.y[z] + c.nest * up + 350 * Math.abs(Math.cos(s.a[z])) - ground, -wide * z, 340) : 0;
      if (low > 0 || wide)
        for (let i = 1; i <= z; i++) {
          s.x[i] -= (low * i * Math.cos(s.a[i - 1])) / z;
          s.y[i] -= (low * i * Math.sin(s.a[i - 1])) / z;
        }
    }
  }
  // (what is painted on her turns with the ground she covers)
  if (o.look.swaps.ring1) o.turn = (o.turn || 0) + dx / 420;
  o.moved = false;
  o.on = true;
  o.ground = ground;
};
// every point of the body where the bones and the cloth put it
const skinBody = o => {
  const L = o.look,
    B = o.B,
    O = o.out,
    V = L.car;
  for (const r of L.lists[o.order].parts) {
    const [a, z] = r.v,
      hat = (r.c < 0 ? r.b : L.chains[r.c].on) === BI.HAT * 6;
    // (bare: his hat is elsewhere, the hair it hid, `crown`, is seen instead)
    if ((r.n === "blade" && !o.vis) || (r.g && o.pick[r.g] !== r.n) || (o.bare ? hat : r.n === "crown")) {
      O.fill(0, 2 * a, 2 * z);
      continue;
    }
    if (r.c < 0) {
      const m = r.b,
        m0 = B[m],
        m1 = B[m + 1],
        m2 = B[m + 2],
        m3 = B[m + 3],
        m4 = B[m + 4],
        m5 = B[m + 5];
      for (let v = a; v < z; v++) {
        const x = V[4 * v + 2],
          y = V[4 * v + 3];
        O[2 * v] = m0 * x + m1 * y + m2;
        O[2 * v + 1] = m3 * x + m4 * y + m5;
      }
      continue;
    }
    const c = L.chains[r.c],
      s = o.ch[c.n];
    for (let v = a; v < z; v++) {
      const j = V[4 * v],
        w = V[4 * v + 1],
        x = V[4 * v + 2],
        y = V[4 * v + 3],
        d1 = s.a[j] - c.rest[j],
        d0 = j ? s.a[j - 1] - c.rest[j - 1] : d1,
        q = d0 + wrap(d1 - d0) * w,
        C = Math.cos(q),
        S = Math.sin(q);
      O[2 * v] = s.x[j] + C * x - S * y;
      const h = o.ground + 6 - (O[2 * v + 1] = s.y[j] + S * x + C * y);
      if (c.soft && h < 46) O[2 * v + 1] = o.ground + 6 - 46 * Math.exp((h - 46) / 46);
    }
  }
};
// The final blow takes the head: its pieces, and the hair that hangs from it, leave the body as one and are put, stiff, where
// `cutAt` says (x, y in the room, a its turn since the cut, from the angle a0 it had). The body itself is left as it is
const headAt = o => {
  const J = o.look.R.joints.neck,
    h = BI.HEAD * 6,
    B = o.B,
    x = J[0] - 20,
    y = J[1] - 90;
  return [B[h] * x + B[h + 1] * y + B[h + 2], B[h + 3] * x + B[h + 4] * y + B[h + 5], Math.atan2(B[h + 3], B[h])];
};
const cutHead = (p, o) => {
  const K = o.cutAt,
    [cx, cy, an] = headAt(o),
    z = p.c.size,
    r = -K.a * p.f - (an - K.a0),
    c = Math.cos(r),
    s = Math.sin(r),
    X = 555 - ((K.x - p.x) * p.f) / z,
    Y = (K.y - p.y - F0) / z + F0,
    h = BI.HEAD * 6,
    L = o.look,
    O = o.out;
  for (const q of L.lists[o.order].parts) {
    const b = q.c < 0 ? q.b : L.chains[q.c].on;
    if (b !== h && b !== BI.HAT * 6) continue;
    for (let v = q.v[0]; v < q.v[1]; v++) {
      const x = O[2 * v],
        y = O[2 * v + 1];
      if (!x && !y) continue;
      O[2 * v] = X + c * (x - cx) - s * (y - cy);
      O[2 * v + 1] = Y + s * (x - cx) + c * (y - cy);
    }
  }
};
// Pixel art (a look whose `px` says how many units of the drawing one of its pixels is): he is first painted, as he is, in a small
// picture where one point is one of his pixels, laid on a grid that never moves in the room; then that picture is enlarged with
// hard edges. So all his pixels are the same size and straight, whatever his arms do. PXV: the view of the moment, and where to paint
const PXV = { view: [1, 0, 0, 0, 1, 0], fb: null, all: 0 },
  PXN = 440;
let pxT = null,
  lit = false; // what is drawn is added to the picture (an aura)
const pxQ = new Float32Array(16);
const drawPixels = (s, M_, al, tint, U) => {
  const V = PXV.view,
    D = V[0] * V[4] - V[1] * V[3],
    I = [V[4] / D, -V[1] / D, (V[1] * V[5] - V[4] * V[2]) / D, -V[3] / D, V[0] / D, (V[3] * V[2] - V[0] * V[5]) / D],
    M = mul(I, M_),
    c = ap(M, 555, 820),
    W = PXN * U,
    x0 = Math.floor((c[0] - W / 2) / U) * U,
    y0 = Math.floor((c[1] - W * 0.54) / U) * U;
  if (!pxT) {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, PXN, PXN, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    for (const [k, v] of [
      [gl.TEXTURE_MIN_FILTER, gl.NEAREST],
      [gl.TEXTURE_MAG_FILTER, gl.NEAREST],
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]
    ])
      gl.texParameteri(gl.TEXTURE_2D, k, v);
    const f = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    pxT = { t, f };
  }
  const C = CLIP,
    k = 2 / W;
  gl.bindFramebuffer(gl.FRAMEBUFFER, pxT.f);
  gl.viewport(0, 0, PXN, PXN);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  CLIP = [k, 0, -1 - x0 * k, 0, k, -1 - y0 * k];
  drawPieces(s, M, 1, [0, 0, 0, 0]);
  CLIP = C;
  // never ask the card how it blends: it would stop everything until it answers
  gl.blendFunc(gl.ONE, lit ? gl.ONE : gl.ONE_MINUS_SRC_ALPHA);
  gl.bindFramebuffer(gl.FRAMEBUFFER, PXV.fb);
  gl.viewport(0, 0, cv.width, cv.height);
  pxQ.set([x0, y0, 0, 0, x0 + W, y0, 1, 0, x0, y0 + W, 0, 1, x0 + W, y0 + W, 1, 1]);
  const m = mul(CLIP, V);
  gl.useProgram(P2);
  gl.enableVertexAttribArray(1);
  gl.uniform3f(U2.m0, m[0], m[1], m[2]);
  gl.uniform3f(U2.m1, m[3], m[4], m[5]);
  gl.uniform4f(U2.tint, tint[0], tint[1], tint[2], tint[3]);
  gl.uniform1f(U2.al, al);
  gl.bindTexture(gl.TEXTURE_2D, pxT.t);
  gl.bindBuffer(gl.ARRAY_BUFFER, s.vb);
  gl.bufferData(gl.ARRAY_BUFFER, pxQ, gl.DYNAMIC_DRAW);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 16, 0);
  gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 16, 8);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  gl.disableVertexAttribArray(1);
  quads_();
};
// a body as it is now, or as it was a moment ago (his ghosts): {look, order, flip, pts}
// all: in Tick's own world the other one is made of pixels too
const drawBody = (s, M_, al, tint) =>
  s.look.px || PXV.all ? drawPixels(s, M_, al, tint, s.look.px || PXV.all) : drawPieces(s, M_, al, tint);
const BODY_ = { p: P2, u: U2 };
const drawPieces = (s, M_, al, tint, G = BODY_, runs) => {
  const L = s.look,
    l = L.lists[s.order],
    u = G.u;
  gl.useProgram(G.p);
  gl.enableVertexAttribArray(1);
  gl.uniform4f(u.tint, tint[0], tint[1], tint[2], tint[3]);
  gl.uniform1f(u.N, 0);
  gl.uniform1i(u.T, 0);
  gl.uniform1f(u.al, al);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, L.tex);
  gl.bindBuffer(gl.ARRAY_BUFFER, s.vb);
  gl.bufferData(gl.ARRAY_BUFFER, s.pts || s.out, gl.DYNAMIC_DRAW);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, L.ub);
  gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, L.ib);
  // runs: [where to, first point, how many], when it is not the whole of him once
  for (const [M, from, n] of runs || [[mul(M_, s.flip), l.from, l.n]]) {
    const m = mul(CLIP, M);
    gl.uniform3f(u.m0, m[0], m[1], m[2]);
    gl.uniform3f(u.m1, m[3], m[4], m[5]);
    gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_SHORT, from * 2);
  }
  gl.disableVertexAttribArray(1);
  quads_();
};
