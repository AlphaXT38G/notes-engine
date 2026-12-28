// Tetsu in his own art: the black and white plate of a seinen manga, one red. This file is the printer: it takes a form (a solid of
// tetsu-model.js, or a cloth modelled in relief from its outline and its folds) and the light on it, and gives what a pen gives:
//   paper left white where the moon falls; screentone, whole round dots that grow as the light goes; strokes that follow the form, that
//   leave the dark thick and end in a point in the light, and that close up into solid black where the form turns away; a thin strip of
//   paper kept along the edge on the side of the shadow; and an outline that swells there and thins in the light.
//   march(piece) / relief(piece) -> fields;  plate(fields, piece) -> shapes (JSON);  print(shapes, o) -> svg
const K = require('./tetsu-sculpt.js'), I = require('./ink.js'), { clamp, mix, sm, len, level, LIGHT } = K, { n: round } = I;
const PAPER = '#f8f4ea', INK = '#0c0a10', RED = '#dd2f1c';
// What a material is: dot: [light where the tone starts, where it is densest, smallest dot, largest dot] (parts of the screen's pitch);
// pen: [light where the strokes start, where they have become black]; edge: the strip of paper on the side of the shadow;
// up: more light than it gets; comb: how far the strokes run out of the black (1: all the way, 0: a plain edge)
const MAT = {
  skin: { dot: [.58, .04, .16, .37], pen: [.31, -.30], edge: .9 },
  band: { pen: [.17, -.46], edge: .8 },
  rope: { dot: [.30, -.2, .17, .30], pen: [.06, -.5], edge: .7 },
  iron: { dot: [.95, .1, .20, .40], pen: [.24, -.42], up: .42, edge: .6 }, red: { pen: [.96, .70], edge: 1.3 },
  grey: { dot: [1.2, .34, .32, .48], pen: [.44, .06], comb: .35, edge: .7 }, silk: { pen: [.26, -.14], comb: .3, edge: .8 },
};
const SCREEN = 9.6, NOISE = I.bruit(11), WARP = I.bruit(23);

// ---------- a solid, looked at (the same eye as tetsu-sculpt.js): depth, normal, light at every point
const march = p => {
  const [X0, Y0, PW, PH] = p.rect, s = p.step || 1.3, w = Math.ceil(PW / s) + 1, h = Math.ceil(PH / s) + 1, N = w * h, { o: O, X, Y, Z } = p.at, G = p.groups, zt = p.z || 400, zb = -zt;
  const all = (x, y, z) => { x -= O[0]; y -= O[1]; z -= O[2]; const a = X[0] * x + X[1] * y + X[2] * z, b = Y[0] * x + Y[1] * y + Y[2] * z, c = Z[0] * x + Z[1] * y + Z[2] * z; let d = 1e9; for (const g of G) { const e = g.f(a, b, c); if (e < d) d = e; } return d; };
  const toL = (x, y, z) => { x -= O[0]; y -= O[1]; z -= O[2]; return [X[0] * x + X[1] * y + X[2] * z, Y[0] * x + Y[1] * y + Y[2] * z, Z[0] * x + Z[1] * y + Z[2] * z]; };
  const F = fields(w, h, s, X0, Y0), { zz, cov, id, nx, ny, nz, v, sp, lx, ly, lz } = F; F.mats = G.map(g => g.m); F.lines = G.map(g => g.line ?? 1); F.creases = G.map(g => g.crease ?? 1);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const q = j * w + i, x = X0 + i * s, y = Y0 + j * s; let z = zt, m = 1e9, hit = false; for (let k = 0; k < 140 && z > zb; k++) { const d = all(x, y, z); if (d < m) m = d; if (d < .12) { hit = true; break; } z -= Math.max(d * .82, .3); } cov[q] = m; if (hit) { zz[q] = z; const L = toL(x, y, z); let d = 1e9; G.forEach((g, k) => { const e = g.f(...L); if (e < d) { d = e; id[q] = k; } }); lx[q] = L[0]; ly[q] = L[1]; lz[q] = L[2]; } }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const q = j * w + i; if (id[q] < 0) continue; const x = X0 + i * s, y = Y0 + j * s; let edge = false; for (let a = -1; a < 2 && !edge; a++) for (let b = -1; b < 2; b++) { const c = i + a, d = j + b; if (c < 0 || d < 0 || c >= w || d >= h || id[d * w + c] < 0) { edge = true; break; } }
    cov[q] = -s; if (edge) { let m = 0; for (let k = 0, z = zz[q]; k < 60; k++) { const d = all(x, y, z); if (d < m) m = d; if (k > 3 && d > 1) break; z -= 1.5; } cov[q] = m; } }
  const shade = p.shade || [];
  for (let q = 0; q < N; q++) { if (id[q] < 0) continue; const x = X0 + q % w * s, y = Y0 + (q / w | 0) * s, z = zz[q], a = all(x + 1, y - 1, z - 1), b = all(x - 1, y - 1, z + 1), c = all(x - 1, y + 1, z - 1), d = all(x + 1, y + 1, z + 1); let ax = a - b - c + d, ay = -a - b + c + d, az = -a + b - c + d; const l = len(ax, ay, az) || 1; ax /= l; ay /= l; az /= l; nx[q] = ax; ny[q] = ay; nz[q] = az;
    let ao = 0; for (const r of p.ao || [9, 24, 54]) ao += clamp((r - all(x + ax * r, y + ay * r, z + az * r)) / r) / 3;
    const li = ax * LIGHT[0] + ay * LIGHT[1] + az * LIGHT[2]; let sh = 1; if (li > -.1) { let t = 7; const B = [x + ax * 3, y + ay * 3, z + az * 3]; for (let k = 0; t < 260 && k < 40; k++) { const px = B[0] + LIGHT[0] * t, py = B[1] + LIGHT[1] * t, pz = B[2] + LIGHT[2] * t; let e = all(px, py, pz); for (const f of shade) { const u = f(px, py, pz); if (u < e) e = u; } sh = Math.min(sh, clamp(.5 + 9 * e / t)); if (sh <= 0) break; t += Math.max(e, 4); } }
    v[q] = Math.min(li, mix(-.16 + li * .25, 1, sh)) - ao * .62; const hl = len(LIGHT[0], LIGHT[1], LIGHT[2] + 1); sp[q] = (ax * LIGHT[0] + ay * LIGHT[1] + az * (LIGHT[2] + 1)) / hl - ao * .12 - (1 - sh) * .3; }
  return F; };
const fields = (w, h, s, X0, Y0) => { const N = w * h, f = () => new Float32Array(N); return { w, h, s, X0, Y0, N, zz: f().fill(-1e4), cov: f(), id: new Int16Array(N).fill(-1), nx: f(), ny: f(), nz: f(), v: f(), sp: f(), lx: f(), ly: f(), lz: f(), mats: [], lines: [], creases: [] }; };

// ---------- a cloth, modelled in relief: P its closed outline (3rd value 1: a bare part, the cloth goes on under another piece), round: how
// far from its edge it is still bending; folds: [{ P: line, w: half width, h: height (< 0: a hollow), a, b: how it starts and ends }];
// dark: [polygon, how much light it loses]; along: (x, y) => coordinate whose lines the strokes follow
const relief = p => {
  const [X0, Y0, PW, PH] = p.rect, s = p.step || 1.3, w = Math.ceil(PW / s) + 1, h = Math.ceil(PH / s) + 1, F = fields(w, h, s, X0, Y0), { N, zz, cov, id, nx, ny, nz, v, sp } = F, P = p.P, M = P.length, R = p.round || 60; F.mats = [p.m || 'black']; F.lines = [1]; F.creases = [0];
  const inside = I.dedans(P), Z = new Float32Array(N), folds = (p.folds || []).map(f => { const Q = I.lisse(f.P, 8), S = [0]; for (let i = 1; i < Q.length; i++) S.push(S[i - 1] + len(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1])); return { ...f, Q, S, L: S[S.length - 1], box: I.cadre(Q) }; }), dark = (p.dark || []).map(([D, k]) => [I.dedans(D), k]);
  for (let q = 0; q < N; q++) { const x = X0 + q % w * s, y = Y0 + (q / w | 0) * s; let d = 1e9, e = 1e9; for (let i = 0; i < M; i++) { const a = P[i], b = P[(i + 1) % M], bx = b[0] - a[0], by = b[1] - a[1], t = clamp(((x - a[0]) * bx + (y - a[1]) * by) / (bx * bx + by * by || 1)), k = len(x - a[0] - bx * t, y - a[1] - by * t); if (k < d) d = k; if (!(a[2] === 1 && b[2] === 1) && k < e) e = k; }
    const In = inside(x, y); cov[q] = In ? -d : d; if (!In) continue; id[q] = 0; const u = clamp(e / R); let z = R * .8 * Math.sqrt(Math.max(0, 1 - (1 - u) * (1 - u)));
    for (const f of folds) { if (x < f.box[0] - f.w * 2.6 || x > f.box[2] + f.w * 2.6 || y < f.box[1] - f.w * 2.6 || y > f.box[3] + f.w * 2.6) continue; let m = 1e9, at = 0; const Q = f.Q; for (let i = 1; i < Q.length; i++) { const a = Q[i - 1], b = Q[i], bx = b[0] - a[0], by = b[1] - a[1], t = clamp(((x - a[0]) * bx + (y - a[1]) * by) / (bx * bx + by * by || 1)), k = len(x - a[0] - bx * t, y - a[1] - by * t); if (k < m) { m = k; at = (f.S[i - 1] + t * (f.S[i] - f.S[i - 1])) / f.L; } }
      const env = Math.min(1, (f.a ?? 0) + at * 3) * Math.min(1, (f.b ?? 0) + (1 - at) * 3), wd = f.w * (.35 + .65 * env); z += f.h * env * Math.exp(-(m * m) / (wd * wd)); }
    Z[q] = z; zz[q] = z; }
  for (let q = 0; q < N; q++) { if (id[q] < 0) continue; const g = (a, b) => id[a] >= 0 && id[b] >= 0 ? (Z[b] - Z[a]) / (2 * s) : id[a] >= 0 ? (Z[q] - Z[a]) / s : id[b] >= 0 ? (Z[b] - Z[q]) / s : 0, gx = clamp(g(q - 1, q + 1), -4, 4), gy = clamp(g(q - w, q + w), -4, 4), l = len(gx, gy, 1); nx[q] = -gx / l; ny[q] = -gy / l; nz[q] = 1 / l; const x = X0 + q % w * s, y = Y0 + (q / w | 0) * s; v[q] = nx[q] * LIGHT[0] + ny[q] * LIGHT[1] + nz[q] * LIGHT[2] + (p.lift || 0); for (const [D, k] of dark) if (D(x, y)) v[q] -= k; sp[q] = v[q]; }
  return F; };

// ---------- from the light to the ink. p.hatch(x, y, z in the solid's own space, X, Y, Z in the picture) => a coordinate in pixels: the strokes
// are the lines where it stays the same; p.pitch: the distance between them; p.fade, p.mute: as in tetsu-sculpt.js
const plate = (F, p) => {
  const { w, h, s, X0, Y0, N, zz, cov, id, nx, ny, nz, v, sp, lx, ly, lz } = F, out = L => L.map(P => P.map(([a, b]) => [round(X0 + a * s), round(Y0 + b * s)])), R = { rect: p.rect }, mat = id_ => ({ ...MAT[F.mats[id_]], ...((p.mats || {})[F.mats[id_]] || {}) }), MT = F.mats.map((_, i) => mat(i));
  const inside = q => zz[q] > -5e3, fadeAt = (x, y) => { let k = 1; for (const f of p.fade || []) { const l = len(...f.d), dx = x - f.p[0], dy = y - f.p[1]; if (len(dx, dy) < f.r * 1.45) k = Math.min(k, sm(-.05 * f.r, .5 * f.r, (dx * f.d[0] + dy * f.d[1]) / l)); } return k; };
  // the strip of paper on the side of the shadow: how near the form ends there
  const V = new Float32Array(N), away = [.86, .42]; for (let q = 0; q < N; q++) if (id[q] >= 0) { const k = nx[q] * away[0] + ny[q] * away[1], e = MT[id[q]].edge || 0; V[q] = v[q] + (p.up || 0) + (MT[id[q]].up || 0) + (p.edge ?? 1) * e * 1.35 * sm(.74, .93, k); }
  // the fields go on a little past the edge
  let Q = []; for (let q = 0; q < N; q++) if (id[q] < 0) Q.push(q); for (let k = 0; k < 4; k++) { const done = []; for (const q of Q) { if (id[q] >= 0) continue; const i = q % w, j = q / w | 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const c = i + a, d = j + b, r = d * w + c; if (c >= 0 && d >= 0 && c < w && d < h && id[r] >= 0) { done.push([q, r]); break; } } } for (const [q, r] of done) for (const A of [id, v, V, sp, nx, ny, nz, lx, ly, lz]) A[q] = A[r]; }
  const nc = new Float32Array(N); for (let q = 0; q < N; q++) nc[q] = -cov[q] / s; R.sil = out(level(nc, w, h, 0, { smooth: 1, tol: .16 }));
  const B = blur(V, w, h, p.soft ?? 2), P0 = p.pitch || 12, hatch = p.hatch || ((x, y) => y);
  // the regions of the materials that are not paper white (their own colour is laid by print)
  R.reg = {}; for (const m of new Set(F.mats)) { if (new Set(F.mats).size < 2) break; const A = new Float32Array(N); for (let q = 0; q < N; q++) A[q] = id[q] >= 0 && F.mats[id[q]] === m ? 1 : -1; R.reg[m] = out(level(blur(A, w, h, 1), w, h, 0, { smooth: 2 })); }
  // ---------- the pen: strokes as wide as the dark asks, until they meet
  const PEN = new Float32Array(N).fill(-99); { const A = new Float32Array(N).fill(-1); for (let q = 0; q < N; q++) { if (id[q] < 0) continue; const M = MT[id[q]]; if (!M.pen) continue; const x = X0 + q % w * s, y = Y0 + (q / w | 0) * s; let U = hatch(lx[q], ly[q], lz[q], x, y, Math.max(-1e3, zz[q]), id[q]) / P0 + .34 * (WARP(x * .017, y * .017) - .5); const k = Math.round(U), f = Math.abs(U - k), n = NOISE(k * 7.31, 3), c = (M.pen[0] + .16 * (n - .5) - B[q]) / (M.pen[0] - M.pen[1]);
      A[q] = c <= 0 ? -1 : (.54 * Math.min(1.1, Math.pow(c, 1.25) * (.9 + .2 * NOISE(x * .05, y * .05))) - mix(.3, f, M.comb ?? 1)) * P0 / s; PEN[q] = c <= 0 ? -99 : A[q] * s; }
    R.pen = out(level(A, w, h, 0, { min: 9 / s / s, smooth: 1, tol: .2 })); }
  // ---------- the screen: whole dots, on one lattice for all the pieces
  { const D = p.screen || SCREEN, L = D * .7071, dots = []; for (let j = Math.floor(Y0 / L) - 1; j * L < Y0 + p.rect[3] + L; j++) for (let i = Math.floor(X0 / L) - 1; i * L < X0 + p.rect[2] + L; i++) { if ((i + j) & 1) continue; const x = i * L, y = j * L, a = Math.round((x - X0) / s), b = Math.round((y - Y0) / s); if (a < 0 || b < 0 || a >= w || b >= h) continue; const q = b * w + a; if (id[q] < 0) continue; const M = MT[id[q]]; if (!M.dot || (p.tone && p.tone(x, y) === 0)) continue; const [t0, t1, r0, r1] = M.dot; if (B[q] > t0) continue; const r = D * mix(r0, r1, clamp((t0 - B[q]) / (t0 - t1))); if (PEN[q] > ((M.comb ?? 1) < 1 ? -.4 : -r - .6)) continue; dots.push([round(x), round(y), round(r)]); } const K_ = (x, y) => Math.round(x / L) + '_' + Math.round(y / L), set = new Set(dots.map(d => K_(d[0], d[1]))), near = d => [[1, 1], [1, -1], [-1, 1], [-1, -1]].filter(([a, b]) => set.has(K_(d[0] + a * L, d[1] + b * L))).length; R.dots = dots.filter(d => near(d) > 1); }
  // ---------- the G-pen inside: where a form passes before another, where two meet in a hollow
  { const A = new Float32Array(N).fill(-1), IW = p.ink ?? 6, rad = Math.ceil(IW / s / 2 + 1), disc = (cx, cy, r) => { r /= s; if (r < .22) return; const i0 = Math.max(0, Math.floor(cx - rad)), i1 = Math.min(w - 1, Math.ceil(cx + rad)), j0 = Math.max(0, Math.floor(cy - rad)), j1 = Math.min(h - 1, Math.ceil(cy + rad)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const d = r - len(i - cx, j - cy), q = j * w + i; if (d > A[q]) A[q] = d; } }, mute = (x, y) => p.mute ? p.mute(x, y) : 1;
    const pair = (q, r, i, j, di, dj) => { if (!inside(q) || !inside(r)) return; const a = zz[q], b = zz[r], back = a > b ? r : q, sl = Math.sqrt(Math.max(0, 1 - nz[back] ** 2)) / Math.max(.12, nz[back]), jump = Math.abs(a - b) - s * sl * 1.6 - 1.5; let k = sm(3, p.jump || 34, jump); if (id[q] !== id[r]) k = Math.max(k, .52 * Math.min(F.lines[id[q]], F.lines[id[r]])); if (k < .05) return; const lit = clamp(.62 - v[back] * .6, .32, 1), x = X0 + i * s, y = Y0 + j * s; disc(i + di / 2, j + dj / 2, IW / 2 * (.3 + .8 * k) * Math.min(1, k * 3) * mix(.55, 1.1, lit) * (.4 + .6 * fadeAt(x, y)) * mute(x, y)); };
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const q = j * w + i; if (i < w - 1) pair(q, q + 1, i, j, 1, 0); if (j < h - 1) pair(q, q + w, i, j, 0, 1); }
    R.ink = out(level(blur(A, w, h, 1), w, h, 0, { min: 4, smooth: 2 }));
    const D = Math.max(2, Math.round((p.crease || 4.5) / s)), C = new Float32Array(N); for (let j = D; j < h - D; j++) for (let i = D; i < w - D; i++) { const q = j * w + i; if (!inside(q) || !F.creases[id[q]]) continue; let c = 0; for (let k = 1; k <= D; k++) { let b = 0; for (const [a, e] of [[1, 0], [0, 1], [.7071, .7071], [.7071, -.7071]]) { const di = Math.round(a * k), dj = Math.round(e * k), u = q - di - dj * w, t = q + di + dj * w; if (!inside(u) || !inside(t) || Math.abs(zz[u] + zz[t] - 2 * zz[q]) > 14 * k) continue; b = Math.max(b, (nx[u] - nx[t]) * a + (ny[u] - ny[t]) * e); } c += b / D; } C[q] = c * F.creases[id[q]] * mute(X0 + i * s, Y0 + j * s); }
    R.crease = out(level(blur(C, w, h, 1), w, h, p.fold ?? .40, { min: 7, smooth: 2 })); }
  // ---------- the outline: nearly nothing in the light, full in the shadow, and never quite even
  R.line = ''; const W = p.line ?? 9, nb = I.bruit(p.seed || 3), flags = p.P; for (const L of level(nc, w, h, 0, { smooth: 2, raw: 1 })) { const P = []; let acc = 9; for (let i = 0; i < L.length; i++) { const a = L[i], b = L[(i || L.length) - 1]; acc += len(a[0] - b[0], a[1] - b[1]) * s; if (acc > 3) { P.push([X0 + a[0] * s, Y0 + a[1] * s]); acc = 0; } } const M = P.length, sg = I.aire(P) > 0 ? 1 : -1; if (M < 6) continue;
    const bare = P.map(a => { if (!flags) return 1; let d = 1e9, k = 1; for (const f of flags) { const e = len(f[0] - a[0], f[1] - a[1]); if (e < d) { d = e; k = f[2] === 1 ? 0 : 1; } } return k; }), soft = bare.map((_, i) => { let k = 0; for (let j = -4; j <= 4; j++) k += bare[(i + j + M) % M] / 9; return bare[i] ? sm(.4, 1, k) : 0; });
    let run = []; const end = () => { if (run.length > 2) R.line += I.corps(run); run = []; };
    for (let i = 0; i <= M; i++) { const a = P[i % M], b = P[(i + M - 2) % M], c = P[(i + 2) % M], d = len(c[0] - b[0], c[1] - b[1]) || 1, k = sg * (c[1] - b[1]) / d * .8 - sg * (c[0] - b[0]) / d * .6, e = W / 2 * mix(.38, 1.12, sm(-.7, .75, k)) * (.7 + .6 * nb(i * .05)) * fadeAt(...a) * soft[i % M]; if (e < .35) { end(); continue; } run.push([a[0], a[1], e]); } end(); }
  return R; };
const blur = (F, w, h, k = 1) => { let A = F; for (; k > 0; k--) { const B = new Float32Array(w * h), C = new Float32Array(w * h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const q = j * w + i; B[q] = A[q] * .5 + (A[i ? q - 1 : q] + A[i < w - 1 ? q + 1 : q]) * .25; } for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const q = j * w + i; C[q] = B[q] * .5 + (B[j ? q - w : q] + B[j < h - 1 ? q + w : q]) * .25; } A = C; } return A; };

// ---------- the print: paper, then the red, the screen, the pen. o: under (over the paper, below the screen), mid (below the pen), white (over the pen), top (over all), id
let nb = 0;
const print = (R, o = {}) => { const id = 'mg' + (o.id || '') + (++nb), d = L => L.map(P => I.chemin(P)).join(''), F = (q, c, x = '') => q ? `<path d="${q}" fill="${c}"${x}/>` : '', eo = ' fill-rule="evenodd"', dots = R.dots.map(([x, y, r]) => `M${round(x - r)} ${y}a${r} ${r} 0 1 0 ${round(r * 2)} 0a${r} ${r} 0 1 0 ${round(-r * 2)} 0`).join('');
  return `<clipPath id="${id}"><path d="${d(R.sil)}"/></clipPath><g clip-path="url(#${id})">` + F(d(R.sil), o.paper || PAPER) + (o.under || '') + F(o.dots === 0 ? '' : dots, INK) + (o.mid || '') + F(d(R.pen), INK, eo) + (o.white || '') + F(d(R.crease), INK, eo) + F(d(R.ink), INK, eo) + (o.over || '') + '</g>' + F(R.line, INK) + (o.top || ''); };
module.exports = { PAPER, INK, RED, MAT, SCREEN, march, relief, plate, print, blur };
