// The giant's pens: what his views share. Everything is flat drawing over a silhouette, by night: four tones cut sharp by the
// moon (up, left), a rim of moon on the left, an ember on the right, and violet ink, heavy in the shadow and thin in the light.
//   solid(points, material, options): a form. Points: [x, y], a third value 1 for a sharp corner.
//     lit, shade, deep, hi: lists of shapes (points or paths) in the four tones; turn: [dx, dy, scale] (or a list): the shadow left
//     by the form itself, a crescent; glow: the same for its light; in: drawing kept inside; ink: strokes inside; w: its line;
//     fade: [{ p, d, r }]: ends that go under or over another piece, without a line: the joint p, the way d into the piece, half its width r
//   limb(A, B): (u, v) => the point at u along the bone (0 to 1), v pixels to the right of who looks at it with B down
const I = require('./ink.js');
const { rnd, n, borne: clamp, mix, sm, bruit, cadre: bounds, souple, lisse, doux, chemin: path, corps: ribbon, trait, langue, F, melange: blend, aire } = I;
const INK = '#1a1138', RIM = '#c6ccff', EMBER = '#ffc46b';
const m = (c, cj, co, cn, o = {}) => ({ c, cj, co, cn, t: INK, cl: RIM, fr: EMBER, ...o });
const C = {
  SK: m('#94607a', '#cf9dae', '#5b345c', '#371c45', { hi: '#f4d9dd', t: '#241040' }),
  RED: m('#981f38', '#d8434a', '#570f33', '#2f0826', { hi: '#ffc2b0', fr: '#ff9d56' }),
  GOLD: m('#b98b4c', '#f6dd98', '#6d4540', '#402434', { hi: '#fffbe0' }),
  BONE: m('#b3a8bd', '#efeaf2', '#6b5c80', '#43365c', { hi: '#ffffff' }),
  HORN: m('#6d5a74', '#b3a1b6', '#3d2c52', '#231537', { hi: '#ece4f4' }),
  MANE: m('#b4bbe2', '#f1f4ff', '#6f77b0', '#454a86', { cl: '#ffffff', hi: '#ffffff' }),
  PELT: m('#96694f', '#d6a673', '#563546', '#321c39', { st: '#24122f' }),
  ROPE: m('#a28a80', '#e2d0b4', '#604a63', '#3a2b4c'),
  PANT: m('#2c2b60', '#4a5196', '#17153f', '#0d0a29'),
  IRON: m('#3f4370', '#7f8cc4', '#20214a', '#11102b', { hi: '#e6eeff' }),
  WOOD: m('#5a3b4e', '#8f6673', '#33203c', '#1d1029', { hi: '#c79c98' }),
  LAQ: m('#232450', '#4c58a0', '#12112f', '#0a0820', { hi: '#cdd8ff' }),
  CORD: m('#a02a3c', '#e2605a', '#5e1636', '#360b28'),
  STRAW: m('#8f7a70', '#d3bd98', '#55405a', '#33243f'),
};
const turned = P => aire(P) < 0 ? [...P].reverse() : P, S = (P, k = 6) => souple(P, k);
const shape = p => typeof p === 'string' ? p : path(turned(souple(p, 6)));
const mid = P => { const b = bounds(P); return [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; };
// what lies out of a copy of the form, moved and scaled: a crescent once cut by the form
const outside = (P, [dx, dy, s = 1]) => { const [x, y] = mid(P); return 'M-3000 -3000H5000V5000H-3000Z' + path(P.map(p => [x + (p[0] - x) * s + dx, y + (p[1] - y) * s + dy])); };
let G = 1, nb = 0;
// how much of the line is left at a point near an end that goes under another piece
const fader = fade => !fade || !fade.length ? () => 1 : (x, y) => { let k = 1; for (const f of fade) { const l = Math.hypot(f.d[0], f.d[1]), dx = x - f.p[0], dy = y - f.p[1]; if (Math.hypot(dx, dy) < f.r * (f.reach || 1.35)) k = Math.min(k, sm(f.from ?? 0, f.to ?? .55, (dx * f.d[0] + dy * f.d[1]) / l / f.r)); } return k; };
const runs = (P, width) => { let out = '', R = []; const end = () => { if (R.length > 2) out += ribbon(R); R = []; }; for (let i = 0; i <= P.length; i++) { const p = P[i % P.length], w = width(i, p); if (w < .3) { end(); continue; } R.push([p[0], p[1], w]); } end(); return out; };
const normal = (P, i, sg) => { const L = P.length, a = P[(i - 1 + L) % L], c = P[(i + 1) % L], d = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1; return [sg * (c[1] - a[1]) / d, -sg * (c[0] - a[0]) / d]; };
// evenly spaced points: the width of a line changes at the same pace everywhere
const even = (P, step = 5) => { const Q = [], L = P.length; let acc = step; for (let i = 0; i < L; i++) { const a = P[i], b = P[(i + 1) % L], l = Math.hypot(b[0] - a[0], b[1] - a[1]); let t = step - acc; while (t < l) { Q.push([a[0] + (b[0] - a[0]) * t / l, a[1] + (b[1] - a[1]) * t / l]); t += step; } acc = l - (t - step); } return Q.length > 8 ? Q : P; };
const edge = (P, w, o = {}) => { const Q = even(P, 4), sg = aire(Q) > 0 ? 1 : -1, b = bruit(++G % 997), f = fader(o.fade); return runs(Q, (i, p) => { const [x, y] = normal(Q, i % Q.length, sg); return w / 2 * mix(o.min ?? .5, 1.12, sm(-.7, .8, x * .75 + y * .66)) * (.84 + .32 * b(i * .06)) * f(p[0], p[1]); }); };
const rim = (P, w, o = {}) => { const Q = even(P, 4), sg = aire(Q) > 0 ? 1 : -1, b = bruit(Q.length % 89 + 3), f = fader(o.fade), lx = o.lx ?? -.88, ly = o.ly ?? -.47, s0 = o.from ?? .34, R = []; let out = ''; const end = () => { if (R.length > 4) { R[0][2] = R[R.length - 1][2] = .1; out += ribbon(R); } R.length = 0; };
  for (let i = 0; i <= Q.length; i++) { const p = Q[i % Q.length], [x, y] = normal(Q, i % Q.length, sg), k = x * lx + y * ly, e = w / 2 * clamp((k - s0) / (1 - s0) * 1.7) * (.5 + .8 * b(i * .035)) * f(p[0], p[1]) * (o.gate ? o.gate(p[0], p[1]) : 1); if (e < .5) { end(); continue; } R.push([p[0] - x * (e + (o.off ?? 1.6)), p[1] - y * (e + (o.off ?? 1.6)), e]); } end(); return out; };
const stroke = (P, w, o = {}) => trait(P, w, { a: .12, b: .04, ...o });
const many = L => Array.isArray(L[0]) ? L : [L];
const solid = (P0, M, o = {}) => {
  const P = o.raw ? P0 : souple(P0, o.k || 6), d = path(P), id = 'gk' + (++nb), E = ' fill-rule="evenodd"', put = (L, c) => (L || []).map(q => F(shape(q), c)).join('');
  const lower = (o.low ?? 620);
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">` + F(d, o.c || M.c) + (o.base || '')
    + (o.glow ? many(o.glow).map(t => F(outside(P, t), M.cj, 1, E)).join('') : '') + put(o.lit, M.cj) + (o.pat || '')
    + (o.turn ? F(outside(P, many(o.turn)[0]), M.co, 1, E) : '') + put(o.shade, M.co) + (o.turn && many(o.turn)[1] ? F(outside(P, many(o.turn)[1]), M.cn, 1, E) : '') + put(o.deep, M.cn) + put(o.hi, M.hi) + (o.in || '')
    + (o.warm === 0 ? '' : F(rim(P, o.warm || 7, { lx: .84, ly: .54, from: .5, fade: o.fade, gate: (x, y) => .35 + .65 * sm(lower - 500, lower + 300, y) }), M.fr, .9)) + (o.rim === 0 ? '' : F(rim(P, o.rim || 9, { fade: o.fade }), M.cl))
    + F((o.ink || []).map(l => typeof l === 'string' ? l : stroke(l[0], l[1] || 5, l[2])).join(''), M.t) + '</g>' + (o.w === 0 ? '' : F(edge(P, o.w || 8, { fade: o.fade, min: o.min }), INK)) + (o.top || ''); };
const limb = (A, B) => { const l = Math.hypot(B[0] - A[0], B[1] - A[1]), x = (B[0] - A[0]) / l, y = (B[1] - A[1]) / l; const f = (u, v) => [A[0] + (B[0] - A[0]) * u + y * v, A[1] + (B[1] - A[1]) * u - x * v]; f.d = [x, y]; f.l = l; return f; };
// a list of points told in a frame
const on = (f, L) => L.map(p => [...f(p[0], p[1]), ...p.slice(2)]);
// a vein: a swollen line with its light
const vein = (P, w, M = C.SK) => F(stroke(P, w, { a: .3, b: .2 }), M.co) + F(stroke(P.map(p => [p[0] - w * .28, p[1] - w * .3, ...p.slice(2)]), w * .52, { a: .2, b: .1 }), M.cj);
// a pointed lock of hair along a spine [x, y, half width]
const lock = (P, M = C.MANE, o = {}) => { const Q = doux(P, 8), L = Q.length - 1, side = k => Q.map((p, i) => { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(L, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [p[0] - (b[1] - a[1]) / d * p[2] * k, p[1] + (b[0] - a[0]) / d * p[2] * k]; }), band = (a, b, f = 0, t = 1) => { const A = side(a).slice(Math.floor(L * f), Math.ceil(L * t) + 1), B = side(b).slice(Math.floor(L * f), Math.ceil(L * t) + 1); return path(A.concat(B.reverse())); };
  const taper = (a, b, f, t) => { const i0 = Math.floor(L * f), i1 = Math.ceil(L * t), A = [], B = []; for (let i = i0; i <= i1; i++) { const u = (i - i0) / (i1 - i0), w = Math.sin(Math.PI * Math.min(1, u * 1.02)) ** .7, c = (a + b) / 2, h = (b - a) / 2 * w; A.push(side(c - h)[i]); B.push(side(c + h)[i]); } return path(A.concat(B.reverse())); };
  const s = o.side ?? (() => { const a = Q[0], b = Q[Math.round(L * .6)]; const nx = -(b[1] - a[1]), ny = b[0] - a[0]; return nx * -.6 + ny * -.75 > 0 ? 1 : -1; })(); // the side of the light
  const sil = side(1).concat(side(-1).reverse()), id = 'gk' + (++nb), [f0, f1] = o.lit || [.04, .86];
  return `<clipPath id="${id}"><path d="${path(sil)}"/></clipPath><g clip-path="url(#${id})">` + F(path(sil), o.dark ? M.co : M.c) + F(band(-s * 1.1, -s * (o.sh ?? .12)), o.dark ? M.cn : M.co) + (o.deep ? F(band(-s * 1.1, -s * .62, .1, 1), M.cn) : '') + (o.lit === 0 ? '' : F(taper(s * .28, s * .98, f0, f1), o.dark ? M.c : M.cj)) + F((o.strands || [-.35 * s]).map(k => { const A = side(k); return ribbon(A.slice(Math.round(L * .06), Math.round(L * .92)).map((p, i, a) => [...p, (o.sw || 2.2) * Math.sin(Math.PI * Math.min(1, i / a.length + .12)) + .2])); }).join(''), o.dark ? INK : M.cn) + '</g>' + F(runs(even(sil, 4), (() => { const E = even(sil, 4), sg = aire(E) > 0 ? 1 : -1, b = bruit(++G % 997); return (i) => { const [x, y] = normal(E, i % E.length, sg); return (o.w || 6) / 2 * mix(.5, 1.1, sm(-.7, .8, x * .7 + y * .7)) * (.85 + .3 * b(i * .06)); }; })()), INK); };
// a thick rope of twisted strands along a line of points; r half its width
const rope = (P, r, M = C.ROPE, o = {}) => { const Q = even2(lisse(P, 14), 3), L = Q.length - 1, at = (i, v) => { const a = Q[clamp(i - 1, 0, L)], b = Q[clamp(i + 1, 0, L)], q = Q[clamp(i, 0, L)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [q[0] - (b[1] - a[1]) / d * v, q[1] + (b[0] - a[0]) / d * v]; };
  const step = Math.round(r * (o.pitch || 1.05) / 3), lean = Math.round(r * (o.lean || .95) / 3), sil = []; for (let i = 0; i <= L; i++) sil.push(at(i, -r * (1 + .07 * Math.cos((i + lean) / step * 6.283)))); for (let i = L; i >= 0; i--) sil.push(at(i, r * (1 + .07 * Math.cos((i - lean) / step * 6.283))));
  let seams = '', lit = '', dark = ''; for (let i = -lean * 2; i < L + lean * 2; i += step) { const c = v => at(Math.round(i + lean * v * -1 + Math.sin(v * 2) * 1.5), v * r), V = [-1.1, -.8, -.4, 0, .4, .8, 1.1]; if (i + lean < 0 || i - lean > L) continue; seams += stroke(V.map(c), r * .17 + 1.6, { a: .6, b: .6 }); const c2 = (v, k) => at(Math.round(i + step * k + lean * v * -1), v * r); lit += path([[-.84, .3], [-.6, .24], [-.3, .22], [-.12, .3], [-.12, .52], [-.34, .66], [-.62, .7], [-.84, .6]].map(([v, k]) => c2(v, k))); dark += path([[.28, .1], [.6, .06], [1.1, .04], [1.1, .98], [.7, .98], [.42, .9], [.62, .6]].map(([v, k]) => c2(v, k))); }
  const id = 'gk' + (++nb); return `<clipPath id="${id}"><path d="${path(sil)}"/></clipPath><g clip-path="url(#${id})">` + F(path(sil), M.c) + F(lit, M.cj) + F(dark, M.co) + F(seams, M.cn) + (o.in || '') + '</g>' + F(edge(sil, o.w || 6), INK); };
const even2 = (P, step) => { const Q = [P[0]]; let acc = 0; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); let t = step - acc; while (t <= l) { Q.push([a[0] + (b[0] - a[0]) * t / l, a[1] + (b[1] - a[1]) * t / l]); t += step; } acc = l - (t - step); } return Q; };
const scale = (P, [x, y], s, dx = 0, dy = 0) => P.map(p => [x + (p[0] - x) * s + dx, y + (p[1] - y) * s + dy, ...p.slice(2)]);
module.exports = { I, C, INK, RIM, EMBER, solid, limb, on, vein, lock, rope, stroke, edge, rim, shape, S, outside, ribbon, path, F, mix, sm, clamp, rnd, lisse, doux, blend, langue, bounds, even, even2, scale, turned, bruit, id: () => 'gk' + (++nb) };
