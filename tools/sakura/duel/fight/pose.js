// ── Poses and how they flow into each other ──
// A pose is a handful of numbers, the same for the four fighters, so a blow can be read and written by hand:
//   directions, in degrees: 0 towards the opponent, 90 up, -90 down, 180 backwards. They are told in the
//   room, not from the bone above: an arm said at 0 is level whatever the chest does.
//   x    how far the body went since the start of the move, y how high the hips are (0 standing, -200 squatting)
//   rot  the whole body turned (360: a roll forwards)     sq  squash (-) and stretch (+), a few hundredths
//   p l n  leans of the hips, the chest, the head (+ forwards)      tw  the shoulders turned (+1: the back one comes forwards)
//   Su Sf Sh  the front arm: direction of the upper arm, bend of the elbow (0 straight, 140 closed), turn of the hand.  Nu Nf Nh: the back arm
//   Nk   the back hand on the weapon (0 to 1), at Ng pixels from the front one      Na  the back hand on its anchor (the scabbard)
//   w    where the weapon points, wg how far it slides in the hand     Sk  the front hand on the hilt in its scabbard
//   Lx Ly Lr  the front foot: where it is on the ground from the start of the move, how high, its pitch (+ toes up).  Rx Ry Rr: the back foot
//   Lk   the leg told by its angles instead: Lh the direction of the thigh, Ln the bend of the knee.  Rk Rh Rn
//   Sz Nz Lz Rz  size of a hand or a foot, for the blows that come towards us
//   ca cr  the weight at the end of the chain: its direction and its distance from the back hand, cs how much it whirls by itself
//   flip  -1 to 1: the body turned round (0: seen from the front)      ht  the hat, the horns or the hair's tie, sa the scabbard (Varvara: how far her rings part)
// and what is chosen, not moved: f the face, S N the hands, v the side drawn, o the order of drawing, vis the blade out,
// prop what he holds and wind his key (Tick), or "s": her rings spin (Varvara).
const REST_ = {
  x: 0,
  y: 0,
  rot: 0,
  sq: 0,
  p: 0,
  l: 0,
  n: 0,
  ht: 0,
  tw: 0,
  Su: -78,
  Sf: 24,
  Sh: 0,
  Sz: 1,
  Sk: 0,
  Nu: -98,
  Nf: 24,
  Nh: 0,
  Nz: 1,
  Nk: 0,
  Ng: 0,
  Na: 0,
  w: -60,
  wg: 0,
  Lx: 80,
  Ly: 0,
  Lr: 0,
  Lk: 0,
  Lh: -90,
  Ln: 0,
  Lz: 1,
  Rx: -80,
  Ry: 0,
  Rr: 0,
  Rk: 0,
  Rh: -90,
  Rn: 0,
  Rz: 1,
  ca: -90,
  cr: 240,
  cs: 0,
  sa: 0,
  flip: 1
};
const PICK_ = { f: "calm", S: "", N: "", v: "front34", o: "", vis: 1, prop: "", wind: "" };
const PK = Object.keys(REST_),
  PD = Object.keys(PICK_),
  TURNS = ["rot", "Su", "Nu", "w", "Lh", "Rh", "ca"];
const FULL = { ...REST_, ...PICK_ };
// The parts of the body do not arrive together: the hips lead, then the chest, the arm, the hand, the weapon
// last (in images, for a blow whose `ov` is 1). That is what makes a whip of a blow and not a hinge.
const LEAD = { y: 1.6, p: 2.4, l: 1.7, tw: 1.9, Su: 0.9, Nu: 0.9, Sf: 0.35, Nf: 0.35, n: 0.6, Lh: 0.5, Rh: 0.5 };
// ── a move: keys [image, pose, how]. A pose names only what changes ──
// The curve goes through the keys without stopping, except where the movement turns back. how:
//   'x' arrives at full speed and stops dead (a blow that lands), 's' comes to rest, 'l' same speed all along
const curve = (K, cyc) => {
  const n = K.length,
    t = new Float64Array(n),
    v = new Float64Array(n),
    a = new Float64Array(n),
    b = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    t[i] = K[i][0];
    v[i] = K[i][1];
  }
  for (let i = 0; i < n; i++) {
    const h0 = i ? t[i] - t[i - 1] : 0,
      h1 = i < n - 1 ? t[i + 1] - t[i] : 0,
      d0 = i ? (v[i] - v[i - 1]) / h0 : 0,
      d1 = i < n - 1 ? (v[i + 1] - v[i]) / h1 : 0,
      e = K[i][2];
    let m = d0 * d1 > 0 ? (3 * (h0 + h1)) / ((2 * h1 + h0) / d0 + (h1 + 2 * h0) / d1) : 0;
    a[i] = b[i] = m;
    if (e === "x") {
      a[i] = 2.3 * d0;
      b[i] = 0;
    } else if (e === "s") a[i] = b[i] = 0;
    else if (e === "l") {
      a[i] = d0;
      b[i] = d1;
    }
    // out of a key that goes on at the same speed
    if (i < n - 1 && K[i + 1][2] === "l") b[i] = d1;
  }
  return { t, v, a, b, n };
};
const at_ = (c, s) => {
  const { t, v, n } = c;
  if (n === 1 || s <= t[0]) return v[0];
  if (s >= t[n - 1]) return v[n - 1];
  let i = n - 2;
  while (t[i] > s) i--;
  const h = t[i + 1] - t[i],
    u = (s - t[i]) / h,
    u2 = u * u,
    u3 = u2 * u;
  return (2 * u3 - 3 * u2 + 1) * v[i] + (u3 - 2 * u2 + u) * h * c.b[i] + (3 * u2 - 2 * u3) * v[i + 1] + (u3 - u2) * h * c.a[i + 1];
};
const compile = (base, keys, len, o) => {
  const T = {},
    D = {},
    ov = (o && o.ov) || 0;
  for (const p of PK) T[p] = [[0, base[p], ""]];
  for (const p of PD) D[p] = [[0, base[p]]];
  for (const [t, q, e] of keys)
    for (const p in q) {
      if (T[p]) {
        const K = T[p],
          l = K[K.length - 1];
        if (t <= l[0]) {
          l[1] = q[p];
          l[2] = e || "";
        } else K.push([t, q[p], e || ""]);
      } else if (D[p]) {
        const K = D[p];
        if (t <= K[K.length - 1][0]) K[K.length - 1][1] = q[p];
        else K.push([t, q[p]]);
      }
    }
  const C = {};
  for (const p of PK) C[p] = curve(T[p]);
  return { C, D, len, ov };
};
const pick_ = (K, s) => {
  let i = K.length - 1;
  while (i && K[i][0] > s + 0.001) i--;
  return K[i][1];
};
const evalAnim = (a, s, q) => {
  if (a.cyc) {
    s = s / a.len;
    s -= Math.floor(s);
  }
  for (const p of PK) q[p] = at_(a.C[p], a.ov && LEAD[p] ? s + LEAD[p] * a.ov : s);
  for (const p of PD) q[p] = pick_(a.D[p], s);
  return q;
};
// a loop (a breath, a step...): keys at 0 to 1 of the turn, over len images
const cycle = (base, keys, len) => {
  const T = {},
    D = {};
  for (const p of PK) T[p] = [];
  for (const p of PD) D[p] = [[0, base[p]]];
  for (const [t, q, e] of keys)
    for (const p in q) {
      if (T[p]) T[p].push([t, q[p], e || ""]);
      else if (D[p]) {
        if (t <= 0) D[p][0][1] = q[p];
        else D[p].push([t, q[p]]);
      }
    }
  const C = {};
  for (const p of PK) {
    const K = T[p];
    C[p] = curve(K.length ? [...K.map(([t, v, e]) => [t - 1, v, e]), ...K, ...K.map(([t, v, e]) => [t + 1, v, e])] : [[0, base[p], ""]]);
  }
  return { C, D, len, cyc: 1, ov: 0 };
};
// from pose a (k 0) to pose b (k 1), by the short way round
const mixPose = (q, b, k) => {
  for (const p of PK) {
    let d = b[p] - q[p];
    if (TURNS.indexOf(p) >= 0) d -= 360 * Math.round(d / 360);
    q[p] += d * k;
  }
  if (k > 0.5) for (const p of PD) q[p] = b[p];
  return q;
};
// ── the skeleton of a side of a fighter: from a pose to where each bone is ──
const BONES = [
    "ROOT",
    "HIPS",
    "BELLY",
    "CHEST",
    "HEAD",
    "HAT",
    "S1",
    "S2",
    "SH",
    "N1",
    "N2",
    "NH",
    "L1",
    "L2",
    "LF",
    "R1",
    "R2",
    "RF",
    "SAYA",
    "HILT",
    "BLADE"
  ],
  BI = Object.fromEntries(BONES.map((n, i) => [n, i]));
const DEG = Math.PI / 180,
  wrap = a => a - TAU * Math.round(a / TAU),
  turnOf = m => Math.atan2(m[3], m[0]);
const skel = R => {
  const J = R.joints,
    an = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]),
    ln = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const limbs = { L: J.L, R: J.R, S: J.sword, N: J.near },
    I = {};
  for (const k in limbs) {
    const [a, b, c] = limbs[k];
    I[k] = { a, b, c, r1: an(a, b), r2: an(b, c), l1: ln(a, b), l2: ln(b, c) };
  }
  const H0 = [(J.L[0][0] + J.R[0][0]) / 2, (J.L[0][1] + J.R[0][1]) / 2],
    GRIP = J.grip || J.sword[2],
    A0 = J.angle || 0,
    // hold: where a weapon points in the drawing of the fist, when its hilt is a piece of its own (in the scabbard: grip, angle)
    HG = J.hold === undefined ? GRIP : J.sword[2],
    HA = J.hold === undefined ? A0 : J.hold,
    HN = J.holdN === undefined ? HA : J.holdN,
    wide = J.wide || J.near[0][0] - J.sword[0][0]; // (one whose arms are set on balls says how far they go)
  // the sole, from the ankle: how far the toes and the heel go, how low
  const sole = {};
  for (const k of ["L", "R"]) {
    const r = (R.pieces[k + "F"] || Object.values(R.pieces).find(p => p.b === k + "F") || { rect: [J[k][2][0] - 110, 1420, 160, 60] }).rect,
      c = J[k][2];
    sole[k] = (J.sole && J.sole[k]) || [c[0] - r[0] - 14, r[0] + r[2] - c[0] - 14, 1480 - c[1]];
  }
  const turned = (P, at, th, s) =>
    s && s !== 1
      ? mul(mul(mul(tr(P[0], P[1]), ro(th)), sc(s, s)), tr(-at[0], -at[1]))
      : mul(mul(tr(P[0], P[1]), ro(th)), tr(-at[0], -at[1]));
  // two bones from A to T: the directions of both. bend 1: a knee, -1: an elbow
  const reach = (A, T, g, bend) => {
    const dx = T[0] - A[0],
      dy = T[1] - A[1],
      D = Math.min((g.l1 + g.l2) * 0.9992, Math.max(Math.abs(g.l1 - g.l2) + 2, Math.hypot(dx, dy))),
      a = Math.atan2(dy, dx),
      c = Math.acos(cl((g.l1 * g.l1 + D * D - g.l2 * g.l2) / (2 * g.l1 * D), -1, 1)),
      u = a + bend * c,
      x = A[0] + Math.cos(u) * g.l1,
      y = A[1] + Math.sin(u) * g.l1;
    return [u, Math.atan2(A[1] + Math.sin(a) * D - y, A[0] + Math.cos(a) * D - x)];
  };
  const place = (b, k, n1, n2, A, u, lo) => {
    const g = I[k],
      K = [A[0] + Math.cos(u) * g.l1, A[1] + Math.sin(u) * g.l1],
      E = [K[0] + Math.cos(lo) * g.l2, K[1] + Math.sin(lo) * g.l2];
    b[n1] = turned(A, g.a, u - g.r1);
    b[n2] = turned(K, g.b, lo - g.r2);
    return E;
  };
  const look = { toe: {}, mid: { L: J.L[1], R: J.R[1], S: J.sword[1], N: J.near[1] } };
  for (const k of ["L", "R"]) look.toe[k] = [J[k][2][0] - sole[k][0], J[k][2][1] + sole[k][2] * 0.5];
  return (q, t, F) => {
    const b = { q, look },
      rot = -q.rot * DEG,
      br = Math.sin(t * 1.7) * (F && F.breath === undefined ? 1 : (F && F.breath) || 0),
      armed = F && F.weapon && q.vis > 0.5;
    // the hips; then lower if a foot on the ground asks for it: he sinks into his lunges, his feet stay where they are
    let Hx = H0[0],
      Hy = H0[1] - q.y;
    const tilt = rot - q.p * DEG,
      hip = k => {
        const a = J[k][0],
          x = a[0] - H0[0],
          y = a[1] - H0[1],
          c = Math.cos(tilt),
          s = Math.sin(tilt);
        return [Hx + c * x - s * y, Hy + s * x + c * y];
      };
    const foot = k => {
      const [toe, heel, low] = sole[k],
        r = q[k + "r"] * DEG,
        c = Math.cos(r),
        s = Math.sin(r),
        yt = -s * toe + c * low,
        yh = s * heel + c * low,
        d = Math.max(yt, yh, low * 0.4);
      // it pivots on its toes or on its heel
      const px = yt > yh ? toe - (c * toe + s * low) : -heel + (c * heel - s * low);
      return [555 - q[k + "x"] - px * Math.min(1, Math.abs(r) * 4), 1480 - d - q[k + "y"]];
    };
    const T = { L: foot("L"), R: foot("R") };
    let drop = 0,
      stood = 0;
    for (const k of ["L", "R"]) {
      const g = I[k],
        on = (1 - q[k + "k"]) * cl(1 - q[k + "y"] / 60);
      stood = Math.max(stood, on);
      if (on > 0) {
        const A = hip(k),
          r = (g.l1 + g.l2) * 0.998,
          dx = T[k][0] - A[0],
          m = Math.sqrt(Math.max(0, r * r - dx * dx));
        drop = Math.max(drop, (T[k][1] - m - A[1]) * on);
      }
    }
    Hy += drop;
    b.drop = drop;
    const S0 = q.sq ? mul(mul(tr(555, 1480), sc(1 - q.sq * 0.6, 1 + q.sq)), tr(-555, -1480)) : null;
    b.ROOT = turned([Hx, Hy], H0, rot);
    b.HIPS = turned([Hx, Hy], H0, tilt);
    // the back bends in two places
    b.BELLY = turned(ap(b.HIPS, ...J.waist), J.waist, rot - (q.p * 0.5 + q.l * 0.5) * DEG);
    const Ch = ap(b.BELLY, ...J.chest);
    b.CHEST = turned([Ch[0], Ch[1] - br * 2.2], J.chest, rot - (q.l + br * 0.35) * DEG);
    b.HEAD = turned(ap(b.CHEST, ...J.neck), J.neck, rot - q.n * DEG);
    const ht = J.hat || J.neck;
    b.HAT = turned(ap(b.HEAD, ...ht), ht, rot - (q.n + q.ht) * DEG);
    for (const k of ["L", "R"]) {
      const g = I[k],
        A = hip(k),
        e = reach(A, T[k], g, (F && F.knees && F.knees[k]) || 1), // (his `knees`: which way each one bends)
        f = q[k + "k"];
      let u = e[0],
        lo = e[1];
      if (f > 0) {
        const U = Math.PI + q[k + "h"] * DEG + rot,
          W = U - q[k + "n"] * DEG;
        u += wrap(U - u) * f;
        lo += wrap(W - lo) * f;
      }
      const E = place(b, k, k + "1", k + "2", A, u, lo);
      b[k + "F"] = turned(E, g.c, q[k + "r"] * DEG + rot * f, q[k + "z"]);
    }
    b.SAYA = J.saya ? turned(ap(b.HIPS, ...J.saya), J.saya, tilt - q.sa * DEG) : b.HIPS;
    // the shoulders: turned with the chest, and drawn a little by an arm that reaches
    const sh = (k, s) => {
      const g = I[k],
        a = g.a,
        d = Math.PI + q[k + "u"] * DEG + rot,
        P = ap(b.CHEST, a[0] + s * q.tw * wide * 0.42, a[1] + Math.abs(q.tw) * 6),
        z = g.l1 * 0.085,
        up = Math.max(0, Math.sin(q[k + "u"] * DEG)) * g.l1 * 0.05;
      return [P[0] + (Math.cos(d) - Math.cos(g.r1)) * z, P[1] + (Math.sin(d) - Math.sin(g.r1)) * z - up];
    };
    // the front arm, its hand, what it holds
    const g = I.S,
      A = sh("S", 1),
      tw = Math.PI + q.w * DEG + rot;
    let u = Math.PI + q.Su * DEG + rot,
      lo = u + q.Sf * DEG,
      ho = 0;
    if (q.Sk > 0 && J.saya) {
      const h = ap(b.SAYA, g.c[0], g.c[1]),
        e = reach(A, h, g, -1);
      u += wrap(e[0] - u) * q.Sk;
      lo += wrap(e[1] - lo) * q.Sk;
    }
    const E = place(b, "S", "S1", "S2", A, u, lo);
    // a wrist only turns so far: past it, the hilt turns in the hand
    const free = lo - g.r2 + q.Sh * DEG,
      want = armed ? tw - HA : free,
      rel = wrap(want - (lo - g.r2));
    ho = armed ? lo - g.r2 + cl(rel, -1.15, 1.15) : want;
    if (q.Sk > 0 && J.saya) ho += wrap(turnOf(b.SAYA) - ho) * q.Sk;
    b.SH = turned(E, g.c, ho, q.Sz);
    const G = ap(b.SH, ...HG);
    let bl = armed ? tw : J.saya ? turnOf(b.SAYA) + A0 : turnOf(b.SH) + HA;
    const g0 = armed ? G : J.saya ? ap(b.SAYA, ...GRIP) : G;
    let slip = 0;
    // a pole longer than he is tall never goes through the ground: it slides in his hand, then it is held flatter
    if (armed && F.weapon.deep !== undefined && stood > 0) {
      const { tip, butt, deep, slide } = F.weapon,
        end = Math.sin(tw) > 0 ? tip[0] : butt,
        low = G[1] + Math.sin(tw) * (end + q.wg) - 1480 - deep;
      if (low > 0 && Math.sin(tw)) {
        slip = cl(-low / Math.sin(tw), -slide, slide);
        const left = G[1] + Math.sin(tw) * (end + q.wg + slip) - 1480 - deep;
        if (left > 1) {
          const s = cl((1480 + deep - G[1]) / Math.abs(end + q.wg + slip), 0, 1) * (end > 0 ? 1 : -1),
            to = Math.cos(tw) < 0 ? Math.PI - Math.asin(s) : Math.asin(s);
          bl += wrap(to - bl) * stood;
        }
        slip *= stood;
      }
    }
    b.HILT = armed ? turned(G, GRIP, bl - A0) : J.saya ? b.SAYA : b.SH;
    b.BLADE = b.blade = mul(mul(tr(g0[0], g0[1]), ro(bl)), tr(q.wg + slip, 0));
    // the back arm: free, on the weapon (nearer the other hand if it cannot reach), or on its anchor
    const gn = I.N,
      B = sh("N", -1);
    let un = Math.PI + q.Nu * DEG + rot,
      ln_ = un + q.Nf * DEG,
      hn = ln_ - gn.r2 + q.Nh * DEG;
    const hold = (P, k, th) => {
      const e = reach(B, P, gn, -1);
      un += wrap(e[0] - un) * k;
      ln_ += wrap(e[1] - ln_) * k;
      hn += wrap(th - hn) * k;
    };
    if (q.Nk > 0 && armed) {
      let P = ap(b.blade, q.Ng, 0);
      const far = (gn.l1 + gn.l2) * 0.985;
      for (let i = 1; i <= 8 && Math.hypot(P[0] - B[0], P[1] - B[1]) > far; i++) P = ap(b.blade, q.Ng * (1 - i / 9.5), 0);
      const N = J.gripN || gn.c,
        lo0 = Math.atan2(P[1] - B[1], P[0] - B[0]),
        th = lo0 - gn.r2 + cl(wrap(tw - HN - (lo0 - gn.r2)), -1.3, 1.3),
        v = ap(ro(th), N[0] - gn.c[0], N[1] - gn.c[1]);
      hold([P[0] - v[0], P[1] - v[1]], q.Nk, th);
    }
    if (q.Na > 0) {
      const C_ = J.anchor || gn.c;
      hold(ap(b.SAYA, C_[0], C_[1]), q.Na, turnOf(b.SAYA));
    }
    const En = place(b, "N", "N1", "N2", B, un, ln_);
    b.NH = turned(En, gn.c, hn, q.Nz);
    b.hands = { S: ap(b.SH, ...HG), N: ap(b.NH, ...(J.gripN || gn.c)) };
    // the weight of the chain, thrown by the back hand; or the end of a whip (F.whip), from the tip of what he holds
    {
      const a = Math.PI + q.ca * DEG + rot,
        H = F && F.whip ? ap(b.blade, ...F.weapon.tip) : b.hands.N;
      b.weight = [H[0] + Math.cos(a) * q.cr, Math.min(1452, H[1] + Math.sin(a) * q.cr)];
    }
    if (S0) for (const n of BONES) if (b[n]) b[n] = mul(S0, b[n]);
    const a = Math.abs(q.flip);
    b.FLIP = mul(mul(tr(555, 0), sc((q.flip < 0 ? -1 : 1) * (a < 0.5 ? 1 - 0.2 * a : 0.7 + 0.3 * a), 1)), tr(-555, 0));
    return b;
  };
};
// where a part of the body that strikes is: W the weapon's tip, S N the fists, L R the feet, C the chain's weight, Lk Rk the knees, Sf Nf the elbows,
// T the tines of Silverine's head (weapon.tines, in the drawing of the head)
// (tips: one for each thing he can hold)
const tipOf = (b, W) => (W.tips && W.tips[b.q.prop]) || W.tip,
  nearOf = (b, W) => {
    const t = W.tips && W.tips[b.q.prop];
    return t ? [t[0] * 0.45, t[1] * 0.45] : W.near;
  };
const strikeAt = (b, k, W) =>
  k === "W"
    ? ap(b.blade, ...tipOf(b, W))
    : k === "T"
      ? ap(b.HEAD, ...W.tines)
      : k === "C"
        ? b.weight
        : k === "S" || k === "N"
          ? b.hands[k]
          : k === "L" || k === "R"
            ? ap(b[k + "F"], b.look.toe[k][0], b.look.toe[k][1])
            : ap(b[k[0] + "2"], ...b.look.mid[k[0]]);
