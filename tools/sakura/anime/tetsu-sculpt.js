// Tetsu's own copy of the giant's sculpting tool (goriki-sculpt.js), kept apart so that the two can change on their own.
// The giant is sculpted, then inked. A piece of his body is a solid (distance functions: muscles, plates, fingers, teeth put
// together), looked at from one side; what the eye sees of it becomes flat drawing: the silhouette, four tones cut by the
// moon's light, a rim of moon on the left, an ember on the right, and ink lines where a form passes before another or where
// two forms meet. So the same body can be drawn from every side, and its volumes stay true.
//   shape builders: ell, cone, box, tube, ring, slab... each gives (x, y, z) => distance; join(k, ...), cut(a, b, k)
//   sculpt(piece) -> plain shapes (JSON), inkwell(shapes, PALETTE) -> svg
// A piece: { rect: [x, y, w, h], step, at: view, groups: [{ m: material, f }], z: how far it comes towards us,
//   fade: [{ p, d, r }]: ends hidden under another piece, without a line; mute(x, y): how much of the inner lines is kept, 0 to 1; shade: solids that cast a shadow on it }
const I = require('./ink.js');
const { n: round } = I, len = Math.hypot, clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, mix = (a, b, t) => a + (b - a) * t, sm = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; }, smax = (a, b, k) => -smin(-a, -b, k);
const RAD = Math.PI / 180;
// turn by degrees about x, then y, then z: rows of the matrix that brings a point into the shape's own frame
const turn = ([a = 0, b = 0, c = 0]) => { const [ca, sa, cb, sb, cc, sc] = [Math.cos(a * RAD), Math.sin(a * RAD), Math.cos(b * RAD), Math.sin(b * RAD), Math.cos(c * RAD), Math.sin(c * RAD)];
  const M = [[cb * cc, sa * sb * cc - ca * sc, ca * sb * cc + sa * sc], [cb * sc, sa * sb * sc + ca * cc, ca * sb * sc - sa * cc], [-sb, sa * cb, ca * cb]]; return [M[0][0], M[1][0], M[2][0], M[0][1], M[1][1], M[2][1], M[0][2], M[1][2], M[2][2]]; };
const placed = (c, rot, f) => { const [a, b, d] = c; if (!rot) return (x, y, z) => f(x - a, y - b, z - d); const m = turn(rot); return (x, y, z) => { x -= a; y -= b; z -= d; return f(m[0] * x + m[1] * y + m[2] * z, m[3] * x + m[4] * y + m[5] * z, m[6] * x + m[7] * y + m[8] * z); }; };

const ell = (c, r, rot) => { const [p, q, s] = r, p2 = p * p, q2 = q * q, s2 = s * s; return placed(c, rot, (x, y, z) => { const a = Math.sqrt(x * x / p2 + y * y / q2 + z * z / s2), b = Math.sqrt(x * x / (p2 * p2) + y * y / (q2 * q2) + z * z / (s2 * s2)); return b < 1e-9 ? -Math.min(p, q, s) : a * (a - 1) / b; }); };
const ball = (c, r) => (x, y, z) => len(x - c[0], y - c[1], z - c[2]) - r;
// a limb between two points, its radius going from r1 to r2
const cone = (a, b, r1, r2 = r1) => { const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], l2 = bx * bx + by * by + bz * bz || 1e-6, rr = r1 - r2, a2 = l2 - rr * rr, il2 = 1 / l2;
  return (x, y, z) => { const px = x - a[0], py = y - a[1], pz = z - a[2], q = px * bx + py * by + pz * bz, w = q - l2, ex = px * l2 - bx * q, ey = py * l2 - by * q, ez = pz * l2 - bz * q, x2 = ex * ex + ey * ey + ez * ez, y2 = q * q * l2, z2 = w * w * l2, k = Math.sign(rr) * rr * rr * x2;
    if (Math.sign(w) * a2 * z2 > k) return Math.sqrt(x2 + z2) * il2 - r2; if (Math.sign(q) * a2 * y2 < k) return Math.sqrt(x2 + y2) * il2 - r1; return (Math.sqrt(x2 * a2 * il2) + q * rr) * il2 - r1; }; };
const box = (c, h, r = 0, rot) => placed(c, rot, (x, y, z) => { const a = Math.abs(x) - h[0] + r, b = Math.abs(y) - h[1] + r, d = Math.abs(z) - h[2] + r; return len(Math.max(a, 0), Math.max(b, 0), Math.max(d, 0)) + Math.min(Math.max(a, b, d), 0) - r; });
// a path of limbs, points [x, y, z, r]
const tube = (P, k = 0) => { const S = P.slice(1).map((p, i) => cone(P[i], p, P[i][3], p[3])); return (x, y, z) => { let d = 1e9; for (const s of S) d = k ? smin(d, s(x, y, z), k) : Math.min(d, s(x, y, z)); return d; }; };
const join = (k, ...L) => { L = L.flat(); return (x, y, z) => { let d = L[0](x, y, z); for (let i = 1; i < L.length; i++) d = k ? smin(d, L[i](x, y, z), k) : Math.min(d, L[i](x, y, z)); return d; }; };
const cut = (f, g, k = 1) => (x, y, z) => smax(f(x, y, z), -g(x, y, z), k), meet = (f, g, k = 1) => (x, y, z) => smax(f(x, y, z), g(x, y, z), k);
const grow = (f, e) => (x, y, z) => f(x, y, z) - e, mirror = f => (x, y, z) => f(Math.abs(x), y, z);
// a flat layer between two planes: normal n, distance d, half thickness h
const slab = (nn, d, h) => { const l = len(...nn), a = nn[0] / l, b = nn[1] / l, c = nn[2] / l; return (x, y, z) => Math.abs(a * x + b * y + c * z - d) - h; };
// a rope along a curve of points, three strands twisted; its centre line is looked up along the nearest span
const rope = (P, R, o = {}) => { const S = []; let L = 0; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], l = len(b[0] - a[0], b[1] - a[1], b[2] - a[2]) || 1; S.push([a, [(b[0] - a[0]) / l, (b[1] - a[1]) / l, (b[2] - a[2]) / l], l, L]); L += l; }
  const N = o.n || 3, pitch = o.pitch || R * 5.2, amp = o.amp ?? .2; return (x, y, z) => { let best = 1e9, B, T = 0; for (const s of S) { const [a, d, l] = s, t = clamp((x - a[0]) * d[0] + (y - a[1]) * d[1] + (z - a[2]) * d[2], 0, l), e = (x - a[0] - d[0] * t) ** 2 + (y - a[1] - d[1] * t) ** 2 + (z - a[2] - d[2] * t) ** 2; if (e < best) { best = e; B = s; T = t; } }
    const D = Math.sqrt(best); if (D > R * 2.2) return D - R * 1.25; const [a, d, , l0] = B, qx = x - a[0] - d[0] * T, qy = y - a[1] - d[1] * T, qz = z - a[2] - d[2] * T; let ux = d[1], uy = -d[0], uz = 0; const ul = len(ux, uy); if (ul < .05) { ux = 1; uy = 0; } else { ux /= ul; uy /= ul; } const vx = d[1] * uz - d[2] * uy, vy = d[2] * ux - d[0] * uz, vz = d[0] * uy - d[1] * ux;
    const an = Math.atan2(qx * vx + qy * vy + qz * vz, qx * ux + qy * uy + qz * uz), c = Math.abs(Math.cos((an * N + (l0 + T) / pitch * 6.283 * (o.turn || 1)) / 2)); return (D - R * (1 - amp + amp * 1.5 * Math.pow(c, .7))) * .72; }; };

// ---------- the view of a piece
const eye = (origin, X, Y, Z) => ({ o: origin, X, Y, Z });
// the trunk, turned by yaw degrees to the left (0: facing us, 90: his profile), then its top leaning by pitch towards us
const yawed = (c, yaw, pitch = 0, roll = 0) => { const a = yaw * RAD, b = pitch * RAD, r = roll * RAD, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cr = Math.cos(r), sr = Math.sin(r);
  // rows: the model's axes in the picture's; pitch: the head looks down
  const X = [ca, 0, sa], Y0 = [0, 1, 0], Z0 = [-sa, 0, ca], Y = Y0.map((v, i) => v * cb - Z0[i] * sb), Z = Z0.map((v, i) => v * cb + Y0[i] * sb), spin = v => [v[0] * cr - v[1] * sr, v[0] * sr + v[1] * cr, v[2]]; return eye(c, spin(X), spin(Y), spin(Z)); };
// a limb: its axis from A to B in the picture, turned about itself by roll degrees
const along = (A, B, roll = 0, zA = 0) => { const l = len(B[0] - A[0], B[1] - A[1]), y = [(B[0] - A[0]) / l, (B[1] - A[1]) / l, 0], x = [y[1], -y[0], 0], a = roll * RAD, c = Math.cos(a), s = Math.sin(a); return eye([A[0], A[1], zA], [x[0] * c, x[1] * c, s], y, [-x[0] * s, -x[1] * s, c]); };

const LIGHT = [-.6, -.62, .5].map(v => v / len(.6, .62, .5));
// closed lines where a field crosses a level (marching squares), then smoothed and thinned
const level = (F, w, h, v, o = {}) => { const W = w + 2, H = h + 2, g = (i, j) => i < 1 || j < 1 || i > w || j > h ? -1e3 : F[(j - 1) * w + i - 1] - v, next = new Map(), pt = new Map();
  const put = (i, j, e) => { const id = (j * W + i) * 2 + e; if (!pt.has(id)) { const a = g(i, j), b = e ? g(i, j + 1) : g(i + 1, j), t = clamp(a / (a - b), .001, .999); pt.set(id, e ? [i - 1, j - 1 + t] : [i - 1 + t, j - 1]); } return id; };
  for (let j = 0; j < H - 1; j++) for (let i = 0; i < W - 1; i++) { const c = (g(i, j) > 0 ? 1 : 0) | (g(i + 1, j) > 0 ? 2 : 0) | (g(i + 1, j + 1) > 0 ? 4 : 0) | (g(i, j + 1) > 0 ? 8 : 0); if (!c || c === 15) continue; const T = () => put(i, j, 0), R = () => put(i + 1, j, 1), B = () => put(i, j + 1, 0), L = () => put(i, j, 1), s = (a, b) => next.set(a, b);
    switch (c) { case 1: s(L(), T()); break; case 2: s(T(), R()); break; case 3: s(L(), R()); break; case 4: s(R(), B()); break; case 5: s(L(), T()); s(R(), B()); break; case 6: s(T(), B()); break; case 7: s(L(), B()); break; case 8: s(B(), L()); break; case 9: s(B(), T()); break; case 10: s(T(), R()); s(B(), L()); break; case 11: s(B(), R()); break; case 12: s(R(), L()); break; case 13: s(R(), T()); break; case 14: s(T(), L()); break; } }
  const out = []; while (next.size) { const [a] = next.keys(); let P = [], q = a; while (next.has(q)) { P.push(pt.get(q)); const r = next.get(q); next.delete(q); q = r; } if (P.length < 4) continue;
    for (let k = 0; k < (o.smooth ?? 2); k++) P = P.map((p, i) => { const a = P[(i || P.length) - 1], b = P[(i + 1) % P.length]; return [p[0] * .5 + (a[0] + b[0]) * .25, p[1] * .5 + (a[1] + b[1]) * .25]; });
    if (Math.abs(I.aire(P)) / 2 < (o.min ?? 6)) continue; out.push(o.raw ? P : thin(P, o.tol ?? .22)); }
  return out; };
const thin = (P, tol) => { const N = P.length, keep = new Uint8Array(N); let far = 0, fd = -1; for (let i = 0; i < N; i++) { const d = len(P[i][0] - P[0][0], P[i][1] - P[0][1]); if (d > fd) { fd = d; far = i; } } keep[0] = keep[far] = 1; const st = [[0, far], [far, N]];
  while (st.length) { const [a, b] = st.pop(), p = P[a], q = P[b % N], dx = q[0] - p[0], dy = q[1] - p[1], l = len(dx, dy) || 1; let m = tol, k = -1; for (let i = a + 1; i < b; i++) { const d = Math.abs((P[i][0] - p[0]) * dy - (P[i][1] - p[1]) * dx) / l; if (d > m) { m = d; k = i; } } if (k > 0) { keep[k] = 1; st.push([a, k], [k, b]); } } return P.filter((_, i) => keep[i]); };
const blur = (F, w, h, k = 1) => { let A = F; for (; k > 0; k--) { const B = new Float32Array(w * h), C = new Float32Array(w * h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const q = j * w + i; B[q] = A[q] * .5 + (A[i ? q - 1 : q] + A[i < w - 1 ? q + 1 : q]) * .25; } for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const q = j * w + i; C[q] = B[q] * .5 + (B[j ? q - w : q] + B[j < h - 1 ? q + w : q]) * .25; } A = C; } return A; };

const sculpt = p => {
  const [X0, Y0, PW, PH] = p.rect, s = p.step || 1.5, w = Math.ceil(PW / s) + 1, h = Math.ceil(PH / s) + 1, N = w * h, { o: O, X, Y, Z } = p.at, G = p.groups, zt = p.z || 400, zb = -zt;
  const toL = (x, y, z) => { x -= O[0]; y -= O[1]; z -= O[2]; return [X[0] * x + X[1] * y + X[2] * z, Y[0] * x + Y[1] * y + Y[2] * z, Z[0] * x + Z[1] * y + Z[2] * z]; };
  const all = (x, y, z) => { x -= O[0]; y -= O[1]; z -= O[2]; const a = X[0] * x + X[1] * y + X[2] * z, b = Y[0] * x + Y[1] * y + Y[2] * z, c = Z[0] * x + Z[1] * y + Z[2] * z; let d = 1e9; for (const g of G) { const e = g.f(a, b, c); if (e < d) d = e; } return d; };
  const which = (x, y, z) => { const q = toL(x, y, z); let d = 1e9, k = 0; G.forEach((g, i) => { const e = g.f(...q); if (e < d) { d = e; k = i; } }); return k; };
  const zz = new Float32Array(N).fill(-1e4), cov = new Float32Array(N), id = new Int16Array(N).fill(-1), nx = new Float32Array(N), ny = new Float32Array(N), nz = new Float32Array(N), v = new Float32Array(N), sp = new Float32Array(N), pt = new Float32Array(N);
  // ---------- what the eye meets
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const q = j * w + i, x = X0 + i * s, y = Y0 + j * s; let z = zt, m = 1e9, hit = false; for (let k = 0; k < 140 && z > zb; k++) { const d = all(x, y, z); if (d < m) m = d; if (d < .12) { hit = true; break; } z -= Math.max(d * .82, .3); } cov[q] = m; if (hit) { zz[q] = z; id[q] = which(x, y, z); } }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const q = j * w + i; if (id[q] < 0) continue; const x = X0 + i * s, y = Y0 + j * s; let edge = false; for (let a = -1; a < 2 && !edge; a++) for (let b = -1; b < 2; b++) { const c = i + a, d = j + b; if (c < 0 || d < 0 || c >= w || d >= h || id[d * w + c] < 0) { edge = true; break; } }
    cov[q] = -s; if (edge) { let m = 0; for (let k = 0, z = zz[q]; k < 60; k++) { const d = all(x, y, z); if (d < m) m = d; if (k > 3 && d > 1) break; z -= 1.5; } cov[q] = m; } }
  // ---------- light: which way each point looks, how deep it is among its neighbours, what stands between it and the moon
  const shade = p.shade || [], wraps = p.wrap ?? 0;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const q = j * w + i; if (id[q] < 0) continue; const x = X0 + i * s, y = Y0 + j * s, z = zz[q], e = p.eps || 1, a = all(x + e, y - e, z - e), b = all(x - e, y - e, z + e), c = all(x - e, y + e, z - e), d = all(x + e, y + e, z + e); let ax = a - b - c + d, ay = -a - b + c + d, az = -a + b - c + d; const l = len(ax, ay, az) || 1; ax /= l; ay /= l; az /= l; nx[q] = ax; ny[q] = ay; nz[q] = az;
    const g = G[id[q]], M = g.o || {}; let ao = 0; for (const r of p.ao || [9, 24, 54]) ao += clamp((r - all(x + ax * r, y + ay * r, z + az * r)) / r) / 3;
    let li = ax * LIGHT[0] + ay * LIGHT[1] + az * LIGHT[2], sh = 1; if (li > -.1) { const R = p.reach || 260; let t = 7, k = 0; const B = [x + ax * 3, y + ay * 3, z + az * 3]; for (; t < R && k < 40; k++) { const px = B[0] + LIGHT[0] * t, py = B[1] + LIGHT[1] * t, pz = B[2] + LIGHT[2] * t; let d = all(px, py, pz); for (const f of shade) { const u = f(px, py, pz); if (u < d) d = u; } sh = Math.min(sh, clamp(.5 + 9 * d / t)); if (sh <= 0) break; t += Math.max(d, 4); } }
    const L = toL(x, y, z); v[q] = Math.min(li, mix(-.12 + li * .25, 1, sh)) - ao * (M.ao ?? .62) + (M.lift || 0) + (g.tone ? g.tone(...L, ax, ay, az) : 0); pt[q] = g.pat ? g.pat(...L) : -1;
    const hx = LIGHT[0], hy = LIGHT[1], hz = LIGHT[2] + 1, hl = len(hx, hy, hz); sp[q] = (ax * hx + ay * hy + az * hz) / hl - ao * .12 - (1 - sh) * .3; }
  // ---------- the fields go on a little past the silhouette, so that nothing shows at the edge
  { let F = []; for (let q = 0; q < N; q++) if (id[q] < 0) F.push(q); for (let k = 0; k < 4; k++) { const done = []; for (const q of F) { if (id[q] >= 0) continue; const i = q % w, j = q / w | 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const c = i + a, d = j + b, r = d * w + c; if (c >= 0 && d >= 0 && c < w && d < h && id[r] >= 0) { done.push([q, r]); break; } } } for (const [q, r] of done) { id[q] = id[r]; v[q] = v[r]; sp[q] = sp[r]; pt[q] = pt[r]; nx[q] = nx[r]; ny[q] = ny[r]; nz[q] = nz[r]; } } }
  const inside = q => zz[q] > -5e3, fadeAt = (x, y) => { let k = 1; for (const f of p.fade || []) { const l = len(...f.d), dx = x - f.p[0], dy = y - f.p[1]; if (len(dx, dy) < f.r * 1.45) k = Math.min(k, sm(-.05 * f.r, .5 * f.r, (dx * f.d[0] + dy * f.d[1]) / l)); } return k; };
  const out = P => P.map(L => L.map(([a, b]) => [round(X0 + a * s), round(Y0 + b * s)])), R = { mats: [], rect: p.rect };
  const nc = new Float32Array(N); for (let q = 0; q < N; q++) nc[q] = -cov[q] / s; R.sil = out(level(nc, w, h, 0, { smooth: 1, tol: .16 }));
  // ---------- tones, material by material
  const kinds = [...new Set(G.map(g => g.m))];
  for (const m of kinds) { const mine = G.map(g => g.m === m), M = p.tones && p.tones[m] || {}, t = [.60, .12, -.3].map((d, i) => (M.t || [])[i] ?? d), reg = new Float32Array(N); let any = 0; for (let q = 0; q < N; q++) { const k = id[q] >= 0 && mine[id[q]]; reg[q] = k ? 1 : -1; if (k) any++; } if (!any) continue; const r = { m, reg: kinds.length > 1 ? out(level(blur(reg, w, h, 1), w, h, 0, { smooth: 2 })) : null }, F = new Float32Array(N).fill(-3); for (let q = 0; q < N; q++) if (reg[q] > 0) F[q] = v[q];
    // the light of a region goes on under its neighbours
    for (let k = 0; k < 3; k++) { const D = F.slice(); for (let q = 0; q < N; q++) if (F[q] < -2.5) { const i = q % w; let z = -3; if (i) z = Math.max(z, F[q - 1]); if (i < w - 1) z = Math.max(z, F[q + 1]); if (q >= w) z = Math.max(z, F[q - w]); if (q < N - w) z = Math.max(z, F[q + w]); D[q] = z; } F.set(D); }
    const V = blur(F, w, h, M.soft ?? 1), inv = V.map(a => -a); r.lit = out(level(V, w, h, t[0], { min: 14 })); r.co = out(level(inv, w, h, -t[1], { min: 14 })); r.cn = out(level(inv, w, h, -t[2], { min: 14 })); if (M.hi) { const S = new Float32Array(N).fill(-1); for (let q = 0; q < N; q++) if (reg[q] > 0) S[q] = sp[q]; r.hi = out(level(blur(S, w, h, 1), w, h, M.hi, { min: 5 })); } if (M.pat) { const S = new Float32Array(N).fill(-1); for (let q = 0; q < N; q++) if (reg[q] > 0) S[q] = pt[q]; r.pat = out(level(blur(S, w, h, 1), w, h, 0, { min: 5 })); } R.mats.push(r); }
  // ---------- ink: where a form passes before another, where two forms meet, where two materials touch
  { const F = new Float32Array(N).fill(-1), IW = p.ink ?? 5.4, rad = Math.ceil(IW / s / 2 + 1); const disc = (cx, cy, r) => { r /= s; if (r < .22) return; const i0 = Math.max(0, Math.floor(cx - rad)), i1 = Math.min(w - 1, Math.ceil(cx + rad)), j0 = Math.max(0, Math.floor(cy - rad)), j1 = Math.min(h - 1, Math.ceil(cy + rad)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const d = r - len(i - cx, j - cy), q = j * w + i; if (d > F[q]) F[q] = d; } };
    const pair = (q, r, i, j, di, dj) => { if (!inside(q) || !inside(r)) return; const a = zz[q], b = zz[r], back = a > b ? r : q, sl = Math.sqrt(Math.max(0, 1 - nz[back] ** 2)) / Math.max(.12, nz[back]), jump = Math.abs(a - b) - s * sl * 1.6 - 1.5; let k = sm(3, p.jump || 34, jump); const A = G[id[q]], B = G[id[r]]; if (A !== B && (A.line ?? 1) * (B.line ?? 1)) k = Math.max(k, .52 * Math.min(A.line ?? 1, B.line ?? 1)); if (k < .05) return; disc(i + di / 2, j + dj / 2, IW / 2 * (.35 + .65 * k) * Math.min(1, k * 3) * (.4 + .6 * fadeAt(X0 + i * s, Y0 + j * s)) * (p.mute ? p.mute(X0 + i * s, Y0 + j * s) : 1)); };
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const q = j * w + i; if (i < w - 1) pair(q, q + 1, i, j, 1, 0); if (j < h - 1) pair(q, q + w, i, j, 0, 1); }
    R.ink = out(level(blur(F, w, h, 1), w, h, 0, { min: 4, smooth: 2 }));
    // two forms that meet in a hollow: the more the light turns there, the wider the line
    const D = Math.max(2, Math.round((p.crease || 5) / s)), C = new Float32Array(N); for (let j = D; j < h - D; j++) for (let i = D; i < w - D; i++) { const q = j * w + i; if (!inside(q)) continue; const g = G[id[q]]; if (g.crease === 0) continue; let c = 0; for (let k = 1; k <= D; k++) { let b = 0; for (const [a, e] of [[1, 0], [0, 1], [.7071, .7071], [.7071, -.7071]]) { const di = Math.round(a * k), dj = Math.round(e * k), u = q - di - dj * w, t = q + di + dj * w; if (!inside(u) || !inside(t) || Math.abs(zz[u] + zz[t] - 2 * zz[q]) > 14 * k) continue; b = Math.max(b, (nx[u] - nx[t]) * a + (ny[u] - ny[t]) * e); } c += b / D; } C[q] = c * (g.crease ?? 1) * (p.mute ? p.mute(X0 + i * s, Y0 + j * s) : 1); }
    R.crease = out(level(blur(C, w, h, 1), w, h, p.fold ?? .34, { min: 7, smooth: 2 })); }
  // ---------- the moon's rim (left), the ember's (right): how near the form ends on that side
  const rim = (dx, dy, W, gate) => { const F = new Float32Array(N).fill(-1), l = len(dx, dy), k = Math.ceil(W * 1.4 / s); dx /= l; dy /= l; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const q = j * w + i; if (!inside(q) || (G[id[q]].o || {}).rim === 0) continue; const f = nx[q] * dx + ny[q] * dy; if (f < .1) continue; let e = 99; for (let t = 1; t <= k; t++) { const a = Math.round(i + dx * t), b = Math.round(j + dy * t); if (a < 0 || b < 0 || a >= w || b >= h) { e = t; break; } const r = b * w + a; if (!inside(r) || zz[q] - zz[r] > (p.rimJump || 46) + t * s * 3) { e = t; break; } } if (e > 90) continue; const x = X0 + i * s, y = Y0 + j * s; F[q] = gate(x, y, f) * W / s - e - 1.6 / s; } return out(level(blur(F, w, h, 1), w, h, 0, { min: 8, smooth: 2 })); };
  const wob = I.bruit(7); R.rim = p.rim === 0 ? [] : rim(-.88, -.47, p.rim || 11, (x, y, f) => (.5 + .75 * wob((x + y) * .021, (y - x) * .008)) * sm(.1, .8, f) * fadeAt(x, y)); R.warm = p.warm === 0 ? [] : rim(.86, .5, p.warm || 7, (x, y, f) => (.35 + .8 * wob(x * .018 + 9, y * .023)) * sm(.15, .85, f) * fadeAt(x, y));
  // ---------- the outline: heavier on the side of the shadow, gone where another piece will cover the end
  R.line = []; const W = p.line ?? 7.6, nb = I.bruit(p.seed || 3); for (const L of level(nc, w, h, 0, { smooth: 2, raw: 1 })) { const P = []; let acc = 9; for (let i = 0; i < L.length; i++) { const a = L[i], b = L[(i || L.length) - 1]; acc += len(a[0] - b[0], a[1] - b[1]) * s; if (acc > 3) { P.push([X0 + a[0] * s, Y0 + a[1] * s]); acc = 0; } } const M = P.length, sg = I.aire(P) > 0 ? 1 : -1; if (M < 6) continue; let run = []; const end = () => { if (run.length > 2) R.line.push(I.corps(run)); run = []; };
    for (let i = 0; i <= M; i++) { const a = P[i % M], b = P[(i + M - 2) % M], c = P[(i + 2) % M], d = len(c[0] - b[0], c[1] - b[1]) || 1, k = sg * (c[1] - b[1]) / d * .8 - sg * (c[0] - b[0]) / d * .6, e = W / 2 * mix(.5, 1.06, sm(-.8, .8, k)) * (.82 + .36 * nb(i * .055)) * fadeAt(...a); if (e < .35) { end(); continue; } run.push([a[0], a[1], e]); } end(); }
  R.line = R.line.join('');
  // depth of the surface at a point of the picture (to draw veins, scars, stitches on it)
  R.zAt = null; return R;
};

// ---------- from the shapes to the svg
let nb = 0;
const inkwell = (R, PAL, o = {}) => { const id = 'gk' + (o.id || '') + (++nb), d = L => L.map(P => I.chemin(P)).join(''), F = (q, c, x = '') => q ? `<path d="${q}" fill="${c}"${x}/>` : '', rule = ' fill-rule="evenodd"', S = d(R.sil), first = PAL[R.mats[0].m]; let defs = `<clipPath id="${id}"><path d="${S}"/></clipPath>`, body = F(S, first.c);
  R.mats.forEach((r, i) => { const M = PAL[r.m]; let g = F(d(r.lit), M.cj, rule) + F(d(r.co), M.co, rule) + F(d(r.cn), M.cn, rule) + (r.pat ? F(d(r.pat), M.pat, rule + (M.pop ? ` opacity="${M.pop}"` : '')) : '') + (r.hi ? F(d(r.hi), M.hi, rule) : ''); if (r.reg) { const k = id + 'm' + i, q = d(r.reg); defs += `<clipPath id="${k}"><path d="${q}" clip-rule="evenodd"/></clipPath>`; g = F(q, M.c, rule) + `<g clip-path="url(#${k})">${g}</g>`; } body += g; });
  const t = PAL.ink || '#1a1138'; return `${defs}<g clip-path="url(#${id})">${body}${o.under || ''}${F(d(R.warm), PAL.warm || '#ffc46b', ' opacity=".92"')}${F(d(R.rim), PAL.rim || '#c6ccff')}${F(d(R.crease), PAL.crease || t, rule)}${F(d(R.ink), t, rule)}${o.over || ''}</g>` + F(R.line, t) + (o.top || ''); };
module.exports = { smin, smax, clamp, mix, sm, len, ell, ball, cone, box, tube, join, cut, meet, grow, mirror, slab, rope, placed, yawed, along, sculpt, inkwell, level, LIGHT, RAD };
