// The fighter's skeleton: from a pose to the place of each of his pieces. For the test
// bench: the same rules as the duel's own (../duel/fight/body.js), without its springs. A bone only turns and moves, it never stretches.
//   const R = samuraiRig(RIG)                       RIG: what samurai-<side>.js exports
//   const B = R.bones(q, { two, t })                q: a pose (moves.js), two: where the other hand holds the weapon, t: seconds (breath)
//   (q.S, q.N: [shoulder, elbow, wrist], angles from the rest, instead of a place for the hand)
//   R.matrices(piece, B)                            [m], or one matrix for each link of its chain, at rest
//   R.points(chain, B) -> targets, R.links(chain, points) -> matrices
//   R.place(piece, B)(x, y)                        where a point of the drawing goes
// A matrix is [a, b, c, d, e, f]: x' = ax + by + c, y' = dx + ey + f. B.VIEW (which way he faces) goes over all of them.
//
// joints: waist, chest, neck, hat, saya: pivots; L, R: [hip, knee, ankle]; sword: [shoulder, elbow, middle of the fist] (the arm
//   hanging); near: the same for the other arm, its hand on the scabbard; grip, angle: the hilt in its scabbard; hold: where a hilt points in the closed fist of the hanging arm; knees: [L, R], 1: bends to the left
// pieces: name: { rect, b: bone } or { rect, chain: name }
// chains: name: { on: bone, pts, k, legs }. pts: from its root to its tip; it bends only at the inner ones.
//   k: 1 turns with its bone, 0 always hangs as in the drawing (weight and wind). legs: a gore of the hakama, 0 follows
//   the leg that is ahead, 1 the one behind (so the pleats never cross): its first link goes with the thighs, the next ones with the shins.
const samuraiRig = RIG => {
  const BONES = ['ROOT', 'HIPS', 'BELLY', 'CHEST', 'HEAD', 'HAT', 'S1', 'S2', 'SH', 'N1', 'N2', 'NH', 'L1', 'L2', 'LF', 'R1', 'R2', 'RF', 'SAYA', 'HILT', 'BLADE'];
  const J = RIG.joints, C = 555, TAU = Math.PI * 2, REST_GRIP = [292, 606], REST_ANGLE = .655, REST_SHOULDER = [470, 315];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), sm = (a, b, v) => { const u = clamp((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); }, lerp = (a, b, k) => a + (b - a) * k, mid = (P, Q, k) => [lerp(P[0], Q[0], k), lerp(P[1], Q[1], k)];
  const mul = (A, B) => [A[0] * B[0] + A[1] * B[3], A[0] * B[1] + A[1] * B[4], A[0] * B[2] + A[1] * B[5] + A[2], A[3] * B[0] + A[4] * B[3], A[3] * B[1] + A[4] * B[4], A[3] * B[2] + A[4] * B[5] + A[5]];
  const at = (m, p) => [m[0] * p[0] + m[1] * p[1] + m[2], m[3] * p[0] + m[4] * p[1] + m[5]], rot = m => Math.atan2(m[3], m[0]), dir = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]), far = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  // the piece whose point p comes to P, turned by a
  const put = (P, a, p) => { const c = Math.cos(a), s = Math.sin(a); return [c, -s, P[0] - c * p[0] + s * p[1], s, c, P[1] - s * p[0] - c * p[1]]; }, about = (a, p) => put(p, a, p);
  // two bones of fixed lengths from A towards T; side: 1 or -1, which side the middle joint goes. Out of reach, straight and short of it
  const reach = (A, T, [a, j, h], side) => { const l1 = far(a, j), l2 = far(j, h), full = far(A, T) || 1, d = clamp(full, Math.abs(l1 - l2) * 1.02 + 1, (l1 + l2) * .9995), t = dir(A, T), u = t + side * Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), M = [A[0] + Math.cos(u) * l1, A[1] + Math.sin(u) * l1], E = [A[0] + Math.cos(t) * d, A[1] + Math.sin(t) * d];
    return { end: E, U: put(A, u - dir(a, j), a), L: put(M, dir(M, E) - dir(j, h), j) }; };
  const turnOf = ([a, j, h]) => Math.sign((h[0] - a[0]) * (j[1] - a[1]) - (h[1] - a[1]) * (j[0] - a[0])) || 1, nearSide = turnOf(J.near), knees = J.knees || [1, 1];

  const bones = (q, { two, t = 0 } = {}) => { const v = n => q[n] || 0, br = Math.sin(t * 1.6) * (1 - v('arm') * .6), B = {}, foot = {};
    // the feet first: where the pose sets them; then the hips come down as far as the legs need to reach the ground
    let drop = 0; const base = y => mul([1, 0, v('rx'), 0, 1, v('ry') + y], about(v('rot'), [C, 700])), root0 = base(0);
    for (const k of ['L', 'R']) { const [h, n, a] = J[k], g = [a[0] + v(k + 'x'), a[1] + v(k + 'y')]; foot[k] = mid(g, at(root0, g), v('fo')); const H = at(root0, h), l = (far(h, n) + far(n, a)) * .9995, dx = foot[k][0] - H[0]; if (v('fo') < .5) drop = Math.max(drop, foot[k][1] - H[1] - Math.sqrt(Math.max(0, l * l - dx * dx))); }
    B.ROOT = base(Math.min(drop, 160) * (1 - v('fo'))); B.HIPS = B.ROOT;
    B.BELLY = mul(B.HIPS, about(v('tA') * .4, J.waist)); B.CHEST = mul(B.BELLY, about(v('tA') * .6 + br * .004, J.chest)); B.HEAD = mul(B.CHEST, about(v('hA') + Math.sin(t * .4) * .02 * (1 - v('arm')), J.neck)); B.HAT = mul(B.HEAD, about(v('ha'), J.hat));
    ['L', 'R'].forEach((k, i) => { const e = reach(at(B.HIPS, J[k][0]), foot[k], J[k], knees[i]); B[k + '1'] = e.U; B[k + '2'] = e.L; B[k + 'F'] = put(e.end, v(k + 'r') + v('rot') * v('fo'), J[k][2]); });
    B.SAYA = mul(B.HIPS, about(v('sA') + br * .004, J.saya));
    // the right arm: hanging by his side, or its hand on the hilt. The poses say the hand from the hips and the shoulder from its
    // rest, as on the first drawing; close to the scabbard, it is this side's hilt that counts
    if (v('arm') <= .02) { B.S1 = mul(B.CHEST, about(v('rA') * .8, J.sword[0])); B.S2 = mul(B.S1, about(v('rA') * .35 - v('tA') * .3, J.sword[1])); B.SH = B.S2; B.HILT = B.SAYA; }
    else if (q.S) { B.S1 = mul(B.CHEST, about(q.S[0], J.sword[0])); B.S2 = mul(B.S1, about(q.S[1], J.sword[1])); B.SH = mul(B.S2, about(q.S[2] || 0, J.sword[2])); B.HILT = put(at(B.SH, J.sword[2]), rot(B.SH) + J.hold - J.angle, J.grip); }
    else { const w = Math.exp(-((q.hx - REST_GRIP[0]) ** 2 + (q.hy - REST_GRIP[1]) ** 2) / 14400), A = at(B.CHEST, [J.sword[0][0] + (q.sx - REST_SHOULDER[0]) * .6, J.sword[0][1] + (q.sy - REST_SHOULDER[1]) * .6]), T = at(B.HIPS, [q.hx + (J.grip[0] - REST_GRIP[0]) * w, q.hy + (J.grip[1] - REST_GRIP[1]) * w]);
      const e = reach(A, T, J.sword, T[0] - A[0] > -10 ? 1 : -1); B.S1 = e.U; B.S2 = e.L; const inside = v('vis') < .5 && q.hx === REST_GRIP[0]; B.HILT = inside ? B.SAYA : put(e.end, q.sw + (J.angle - REST_ANGLE) * w + v('rot') - J.angle, J.grip); B.SH = put(e.end, rot(B.HILT) + J.angle - J.hold, J.sword[2]); }
    B.BLADE = mul(put(at(B.HILT, J.grip), rot(B.HILT) + J.angle, [0, 0]), [1, 0, 54, 0, 1, 0]);
    const N = J.near[2], n = two && v('arm') > .02 ? at(B.BLADE, [two, 0]) : at(B.SAYA, [N[0] + v('nx'), N[1] + v('ny')]), e = reach(at(B.CHEST, J.near[0]), n, J.near, nearSide); B.N1 = e.U; B.N2 = e.L; if (q.N) { B.N1 = mul(B.CHEST, about(q.N[0], J.near[0])); B.N2 = mul(B.N1, about(q.N[1], J.near[1])); B.NH = mul(B.N2, about(q.N[2] || 0, N)); } else B.NH = put(e.end, two && v('arm') > .02 ? rot(B.HILT) + J.angle - J.holdN : rot(B.SAYA), N);
    const f = Math.abs(q.flip === undefined ? 1 : q.flip), s = (q.flip < 0 ? -1 : 1) * (f < .5 ? 1 - .2 * f : .7 + .3 * f), c = C + v('rx'); B.VIEW = [s, 0, c - s * c, 0, 1, 0]; return B; };

  // where the points of a chain want to be, its lengths kept
  const size = {}; for (const n in RIG.chains) { const P = RIG.chains[n].pts; size[n] = P.slice(1).map((p, i) => far(P[i], p)); }
  const step = (P, T, l) => { const d = far(P, T) || 1; return [P[0] + (T[0] - P[0]) * l / d, P[1] + (T[1] - P[1]) * l / d]; };
  const points = (name, B) => { const c = RIG.chains[name], P = c.pts, m = B[c.on || 'HIPS'], out = [at(m, P[0])];
    let up = 0; for (let i = 1; i < P.length; i++) { const mix = b => lerp(Math.max(rot(B['L' + b]), rot(B['R' + b])), Math.min(rot(B['L' + b]), rot(B['R' + b])), c.legs), d = c.legs === undefined ? rot(m) * (.3 + .7 * c.k) : i === 1 ? mix(1) : .35 * up + .65 * mix(2), a = dir(P[i - 1], P[i]) + d; up = d; out.push([out[i - 1][0] + Math.cos(a) * size[name][i - 1], out[i - 1][1] + Math.sin(a) * size[name][i - 1]]); } return out; };
  // the matrix of each link, from points that may have been moved: only their directions count, the lengths stay
  const links = (name, pts) => { const P = RIG.chains[name].pts, out = []; let p = pts[0]; for (let i = 1; i < P.length; i++) { const q = step(p, pts[i], size[name][i - 1]); out.push(put(p, dir(p, q) - dir(P[i - 1], P[i]), P[i - 1])); p = q; } return out; };
  const matrices = (piece, B) => { const p = RIG.pieces[piece]; return p.chain ? links(p.chain, points(p.chain, B)) : [B[p.b]]; };
  // where a point of a piece goes: with its bone, or with the nearest joint of its chain, turning from one link to the next
  const place = (piece, B, moved) => { const p = RIG.pieces[piece]; if (!p.chain) return (x, y) => at(B[p.b], [x, y]); const P = RIG.chains[p.chain].pts, l = size[p.chain], m = P.length - 1, Q = moved || points(p.chain, B), A = l.map((_, i) => dir(P[i], P[i + 1])), D = l.map((_, i) => { const d = dir(Q[i], Q[i + 1]) - A[i]; return d - TAU * Math.round(d / TAU); });
    for (let i = 1; i < m; i++) D[i] -= TAU * Math.round((D[i] - D[i - 1]) / TAU);
    return (x, y) => { let j = 0, w = 1, best = 1e9; for (let i = 1; i < m; i++) { const u = Math.cos(A[i - 1]) + Math.cos(A[i]), v = Math.sin(A[i - 1]) + Math.sin(A[i]), d = ((x - P[i][0]) * u + (y - P[i][1]) * v) / Math.hypot(u, v), z = .42 * Math.min(l[i - 1], l[i]); if (Math.abs(d) < best) { best = Math.abs(d); j = i; w = sm(-z, z, d); } } return at(put(Q[j], j ? lerp(D[j - 1], D[j], w) : D[0], P[j]), [x, y]); }; };
  return { BONES, bones, points, links, matrices, place, at, mul, rot };
};
if (typeof module !== 'undefined') module.exports = { samuraiRig };
