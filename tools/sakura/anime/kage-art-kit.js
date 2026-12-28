// What the drawings of Kage in her own art share: black lacquer and gold (urushi, maki-e). Nothing here is a flat tone with an ink line,
// as in kage-kit.js: a piece is a polished body, almost black, that shows one long soft reflection; a gilt moulding runs round it; what is
// drawn on it is gold: engraved lines, leaves and waves, dust that thins out, and shards of mother-of-pearl.
// The outlines are those of the first drawing (kage-*.js): same joints, same places. Only the way of drawing changes.
const K = require('./kage-kit.js');
const { I, F, mix, clamp, sm, far, path, flat, line, outline, ribbon, stroke } = K, PI = Math.PI;

// ---------- what the pictures refer to by name: gradients, blurs, dust. All of it goes in the <defs> of the sheet
let defs = '', nb = 0;
const id = () => 'kz' + (++nb), n1 = v => (Math.round(v * 10) / 10).toString();
const stops = L => L.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a === undefined ? '' : ` stop-opacity="${a}"`}/>`).join('');
const linear = (name, L, x1, y1, x2, y2) => { defs += `<linearGradient id="${name}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops(L)}</linearGradient>`; return `url(#${name})`; };
// from one point of the drawing to another; L: [[0..1, colour, opacity]...]
const fade = (a, b, L) => { const n = id(); defs += `<linearGradient id="${n}" gradientUnits="userSpaceOnUse" x1="${n1(a[0])}" y1="${n1(a[1])}" x2="${n1(b[0])}" y2="${n1(b[1])}">${stops(L)}</linearGradient>`; return `url(#${n})`; };
const round = (c, r, L) => { const n = id(); defs += `<radialGradient id="${n}" gradientUnits="userSpaceOnUse" cx="${n1(c[0])}" cy="${n1(c[1])}" r="${n1(r)}">${stops(L)}</radialGradient>`; return `url(#${n})`; };
for (const b of [1.2, 2.4, 4, 7, 12]) defs += `<filter id="kzb${b * 10}" x="-60%" y="-60%" width="220%" height="220%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${b}"/></filter>`;
const soft = (b, s) => s ? `<g filter="url(#kzb${b * 10})">${s}</g>` : '';
// ---------- materials. g: the body, from the side of the moon to the other; sh, sg: the heart of the reflection and what spreads round it; re: the
// warm light that comes back from the other side; line: what is engraved in it
const GOLD = { hi: '#fff6cf', lit: '#fbdc8a', c: '#e2ac48', mid: '#b57d2e', lo: '#754518', dk: '#2f170c' };
const mat = (name, L, o) => ({ g: linear('kz' + name, L, 0, .12, 1, .5), line: GOLD.c, ink: '#08040e', gilt: 1, ...o });
const M = {
  RO: mat('ro', [[0, '#241d3c'], [.3, '#0f0b1c'], [.62, '#07050d'], [.86, '#120a12'], [1, '#2b1518']], { sh: '#fbf8ff', sg: '#4a4478', re: '#b0552f' }),              // black, polished
  RF: mat('rf', [[0, '#1d1834'], [.35, '#0d0a19'], [.7, '#07050d'], [1, '#160d18']], { sh: '#d9d3f6', sg: '#403a6b', re: '#6d3626', gilt: .86 }),                    // the same on the far side
  NA: mat('na', [[0, '#8a3a1c'], [.35, '#5c1c10'], [.7, '#32090b'], [1, '#54160f']], { sh: '#ffe2b8', sg: '#d0683a', re: '#e0703a', line: '#f0c56b' }),              // nashiji: gold under red amber lacquer
  SH: mat('sh', [[0, '#ee4a2a'], [.3, '#cf2417'], [.66, '#96100f'], [1, '#6c0a12']], { sh: '#ffe3cf', sg: '#ff8a5c', re: '#ff7a3a', line: '#f6cf78', ink: '#1c0409' }), // vermilion
  SB: mat('sb', [[0, '#8c1113'], [.4, '#5c0911'], [1, '#33050d']], { sh: '#ff9a7c', sg: '#c03a26', re: '#c04a26', line: '#d79d4c', ink: '#1c0409' }),                 // the back of the vermilion
  IV: mat('iv', [[0, '#fffaf0'], [.42, '#f8e9d5'], [.8, '#dfc2aa'], [1, '#bd9484']], { dk: '#8a5148', sh: '#ffffff', sg: '#ffffff', re: '#ffb98a', line: '#6b3b34', ink: '#3a1a20', gilt: 0 }), // ivory: her skin, inlaid
  HA: mat('ha', [[0, '#2a2346'], [.4, '#0e0a1a'], [1, '#07050d']], { sh: '#efe9ff', sg: '#453f72', re: '#a04c2c', gilt: .58 }),                                        // her hair
};
const GILT = linear('kzgold', [[0, '#fff7d2'], [.16, '#f7d47e'], [.4, '#d19a3c'], [.54, '#fbe39c'], [.72, '#c08632'], [1, '#855020']], 0, 0, .8, 1);
const GILT2 = linear('kzgold2', [[0, '#fdeaae'], [.5, '#e0ab47'], [1, '#a86f28']], 0, 0, .3, 1);

// ---------- what runs along an edge: ribbons inside it, cut where the edge is open (a joint)
const area = P => { let s = 0; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; s += a[0] * b[1] - b[0] * a[1]; } return s; };
const normals = P => { const N = P.length, s = area(P) > 0 ? 1 : -1; return P.map((_, i) => { const a = P[(i - 1 + N) % N], c = P[(i + 1) % N], d = far(a, c) || 1; return [s * (c[1] - a[1]) / d, -s * (c[0] - a[0]) / d]; }); };
const edge = (O, half, inset) => { const { P, open } = O, N = P.length, n = O.n || (O.n = normals(P)); let start = 0, all = [], R = []; const w = i => open[i % N] ? 0 : half(n[i % N], i % N); let whole = true;
  for (let i = 0; i < N; i++) if (!w(i)) { start = i + 1; whole = false; break; }
  const shut = () => { if (R.length > 2) { if (!whole) for (let i = 0; i < 5 && i < R.length / 2; i++) { const k = [.12, .4, .66, .84, .95][i]; R[i][2] *= k; R[R.length - 1 - i][2] *= k; } all.push(ribbon(R)); } R = []; };
  for (let j = 0; j <= N; j++) { const i = (start + j) % N, e = w(i); if (!e || (j === N && !whole)) { shut(); continue; } const q = inset(n[i], i); R.push([P[i][0] - n[i][0] * q, P[i][1] - n[i][1] * q, e]); } shut();
  return all.join(''); };
let seed = 5;
const toMoon = ([x, y]) => -(x * .8 + y * .6), side = v => sm(-.1, .9, v);
// the gilt moulding: old gold all round, polished gold on it, then what shines: white gold towards the moon, orange gold on the other side
const gilt = (O, w = 7) => { const b = I.bruit(++seed % 997), r = i => (O.r ? O.r[i] : 1) * (.86 + .3 * b(i * .12)), W = (n, i) => w * r(i) * mix(.62, 1, Math.max(side(toMoon(n)), .8 * side(-toMoon(n))));
  return F(edge(O, (n, i) => W(n, i) / 2, (n, i) => W(n, i) / 2), GOLD.lo) + F(edge(O, (n, i) => W(n, i) * .36, (n, i) => W(n, i) * .5), GOLD.mid) + F(edge(O, (n, i) => W(n, i) * mix(.12, .34, side(Math.abs(toMoon(n)) * 1.3)), (n, i) => W(n, i) * .48), GOLD.c)
    + F(edge(O, (n, i) => { const v = side(-toMoon(n)); return v < .3 ? 0 : W(n, i) * .15 * v; }, (n, i) => W(n, i) * .4), '#ffc871') + F(edge(O, (n, i) => { const v = side(toMoon(n)); return v < .25 ? 0 : W(n, i) * .24 * v; }, (n, i) => W(n, i) * .42), GOLD.hi); };
// a fine line engraved along the edge, d inside it
const sen = (O, d = 13, w = 1.7, c = GOLD.c) => F(edge(O, (n, i) => w / 2 * (O.r ? O.r[i] : 1) * mix(.7, 1.1, side(toMoon(n))), () => d), c);

// the heart of a reflection: its shape, drawn in towards the moon and thinned. What limb and along make (two sides of a band) keeps its length
const heart = s => { const P = typeof s === 'string' ? s.match(/-?[\d.]+/g).map(Number).reduce((L, v, i, all) => (i % 2 ? L.push([all[i - 1], v]) : 0, L), []) : outline(s).P, N = P.length; if (N < 8) return shape(s);
  if (typeof s === 'string') { const h = N >> 1, Q = [], R = []; for (let i = 0; i < h; i++) { const a = P[i], b = P[N - 1 - i], t = i / (h - 1), e = Math.pow(Math.sin(PI * clamp(t, .001, .999)), .7); Q.push([mix(a[0], b[0], .3 - .2 * e), mix(a[1], b[1], .3 - .2 * e)]); R.push([mix(a[0], b[0], .3 + .24 * e), mix(a[1], b[1], .3 + .24 * e)]); } return path(Q.concat(R.reverse())); }
  const xs = P.map(p => p[0]), ys = P.map(p => p[1]), w = Math.max(...xs) - Math.min(...xs), v = Math.max(...ys) - Math.min(...ys), n = normals(P), t = Math.min(w, v) * .26; return path(P.map((p, i) => [p[0] - n[i][0] * t * (1 - .35 * toMoon(n[i])), p[1] - n[i][1] * t * (1 - .35 * toMoon(n[i]))])); };
const J = a => (Array.isArray(a) ? a : a ? [a] : []), shape = s => typeof s === 'string' ? s : flat(s);
// a piece of lacquer. L: its outline, or { P, open }. sheen: [shape, strength, blur]: the long reflections; dusk: what is in shadow, melted; re: the light that
// comes back; dust: [shape, from, to, a0, a1]: gold dust, dense at 'from', gone at 'to'; under, over: drawn before and after the gold lines; lines: [line, width, colour]:
// engraved gold; folds: [line, width]: a raised gold line, the lacquer lit beside it; gilt: width of the moulding; sen: a line inside it
const lac = (L, m, o = {}) => { const O = L.P ? L : outline(L), d = path(O.P), k = id(); if (o.r) O.r = o.r;
  const sheen = J(o.sheen).map(([s, a = 1, b = 7]) => soft(b, F(shape(s), m.sg, clamp(.95 * a))) + soft(b > 3 ? 2.4 : 1.2, F(heart(s), m.sh, .8 * a))).join('');
  const gleam = J(o.gleam).map(([s, a = 1, b = 1.2]) => soft(b, F(shape(s), m.sh, .9 * a))).join('');
  const folds = J(o.folds).map(([l, w = 3, h = 9]) => { const Q = line(l); return soft(4, F(ribbon(Q.map((p, i) => [p[0] - h * .55, p[1] - h * .3, h * .5 * Math.sin(PI * (i / (Q.length - 1) * .9 + .05))])), m.sg, .8)) + F(stroke(l.map(p => [p[0] + 1.8, p[1] + 1.4]), w + 2, { a: .15, b: .05 }), m.ink, .8) + F(stroke(l, w, { a: .15, b: .05 }), m.line); }).join('');
  return `<clipPath id="${k}"><path d="${d}"/></clipPath><g clip-path="url(#${k})">` + F(d, o.fill || m.g) + (o.under || '') + soft(7, J(o.dusk).map(s => F(shape(s), m.dk || m.ink, .9)).join('')) + soft(4, J(o.re).map(s => F(shape(s), m.re, .55)).join('')) + sheen
    + J(o.dust).map(q => dust(...q)).join('') + folds + J(o.lines).map(([l, w = 2.2, c]) => F(stroke(l, w, { a: .3, b: .15 }), c || m.line)).join('') + (o.over || '') + gleam
    + (m.gilt && o.gilt !== 0 ? gilt(O, (o.gilt || 8) * 1.14 * m.gilt) : '') + (o.sen ? sen(O, o.sen === 1 ? 13 : o.sen, 1.7, m.line) : '') + (o.top || '') + '</g>' + (o.ink === 0 ? '' : F(K.ink(O, o.ink || 3.4, .8), m.ink)); };
// gold dust in a shape, close at a, gone at b (k0, k1: how close the grains are, 0 to 1); a haze under it, for who looks from afar.
// Every grain is drawn: a fine powder, and here and there a flake of leaf that shines
const pts = s => typeof s === 'string' ? (s.match(/-?[\d.]+/g) || []).map(Number).reduce((L, v, i, all) => (i % 2 ? L.push([all[i - 1], v]) : 0, L), []) : outline(s).P;
const inside = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; };
let sow = 40;
const dust = (s, a, b, k0 = .8, k1 = 0, o = {}) => { const P = pts(s), xs = P.map(p => p[0]), ys = P.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), r = K.rnd(++sow), dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy || 1, step = o.step || 3.1; let fine = '', mid = '', leaf = '';
  const at = (x, y) => mix(k0, k1, Math.pow(clamp(((x - a[0]) * dx + (y - a[1]) * dy) / l2), .8));
  for (let y = y0; y < y1; y += step) for (let x = x0; x < x1; x += step) { const X = x + r() * step, Y = y + r() * step, u = r(), z = r(), t = r(); if (u > at(X, Y) || !inside(P, X, Y)) continue; const big = z > .955, q = big ? .9 + 1.1 * t : .42 + .5 * t, v = q * (.6 + .4 * r()), g = `M${n1(X - q)} ${n1(Y)}L${n1(X)} ${n1(Y - v)}L${n1(X + q)} ${n1(Y)}L${n1(X)} ${n1(Y + v)}Z`.replace(/\.0(?=\D)/g, ''); if (big) leaf += g; else if (z > .5) mid += g; else fine += g; }
  const d = shape(s), q = v => fade(a, b, [[0, '#c98a34', k0 * v], [.5, '#c98a34', mix(k0, k1, .56) * v], [1, '#c98a34', k1 * v]]);
  return F(d, q(o.haze === undefined ? .5 : o.haze)) + F(fine, '#b9802f') + F(mid, '#e6b554') + F(leaf, '#fff0b8'); };
// nashiji: the whole of a piece full of gold under amber lacquer. k: how much
const amber = (L, o = {}) => { const O = L.P ? L : outline(L), d = path(O.P); return lac(O, M.NA, { gilt: 5, ...o, under: dust(d, [0, 0], [1, 1], o.k || .4, o.k || .4, { haze: .3 }) + (o.under || '') }); };

// ---------- on a limb (K.limb): the long reflection, thin at both ends, k across (0 front, 1 back), h half its width
const swell = t => Math.pow(Math.sin(PI * clamp(t, .001, .999)), .55);
const gleam = (f, u0, u1, k, h) => f.band(u0, u1, t => k - h * swell(t), t => k + h * swell(t), 20);
// a band round a limb: b: lacquer or amber; two gold threads for its edges
const turn = (f, u, h, o = {}) => { const a = f.ring(u, 1, o.bulge, o.tilt, o.k0, o.k1), b = f.ring(u + h, 1, o.bulge, o.tilt, o.k0, o.k1), P = [...a, ...[...b].reverse()].map(p => [p[0], p[1]]), at = (t, z) => { const i = Math.min(7, Math.floor(t * 8)), q = L => [mix(L[i][0], L[i + 1][0], t * 8 - i), mix(L[i][1], L[i + 1][1], t * 8 - i)], x = q(a), y = q(b); return [mix(x[0], y[0], z), mix(x[1], y[1], z)]; }, part = (t0, t1, z0, z1) => { const A = [], B = []; for (let i = 0; i <= 10; i++) { const t = mix(t0, t1, i / 10); A.push(at(t, z0)); B.push(at(t, z1)); } return path(A.concat(B.reverse())); };
  const m = o.m || M.NA, thread = (L, w, c) => F(ribbon(L.map((p, i) => [p[0], p[1], w / 2 * mix(1, .55, i / 8)])), c), w = o.w || 3; let s = F(path(P), m === M.NA ? '#4a120d' : m.g);
  s += soft(2.4, F(part(0, 1, .74, 1.2), m.ink, .6) + F(part(.7, 1, -.2, 1.2), m.ink, .6)) + soft(2.4, F(part(.1, .4, .12, .6), m.sg, .9)) + soft(1.2, F(part(.16, .33, .18, .42), m.sh, .75));
  const k = id(); s = `<clipPath id="${k}"><path d="${path(P)}"/></clipPath><g clip-path="url(#${k})">${s}</g>`;
  return s + thread(a, w + 2.4, m.ink) + thread(b, w + 2.4, m.ink) + thread(a, w, GOLD.c) + thread(b, w * .8, GOLD.mid) + thread(a.slice(1, 5), w * .5, GOLD.hi); };
// a stud of gold, or of mother-of-pearl
const stud = (x, y, r) => { const c = (d, e, q, f) => `<circle cx="${n1(x + d)}" cy="${n1(y + e)}" r="${n1(q)}" fill="${f}"/>`; return c(.4, .6, r + 1.4, '#08040e') + c(0, 0, r, GOLD.mid) + c(-r * .12, -r * .14, r * .76, GOLD.c) + c(-r * .3, -r * .32, r * .36, GOLD.hi); };

// ---------- mother-of-pearl: shards, each with its own colour; between them the black shows
const PEARL = ['#4fe6da', '#ff9acb', '#a4f7b4', '#9fb0ff', '#ffe6c4', '#46c8e4', '#ffb4d8', '#7fe29c'];
const shards = (list, s0 = 0) => list.map((P, i) => { const c = PEARL[(i * 3 + s0) % PEARL.length], e = PEARL[(i * 5 + s0 + 2) % PEARL.length], q = [P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length], S = P.map(p => [q[0] + (p[0] - q[0]) * .9, q[1] + (p[1] - q[1]) * .9]); return F(path(S), fade(S[0], S[Math.floor(S.length / 2)], [[0, c], [.55, '#ffffff'], [1, e]])) + F(path([S[0], S[1], q]), '#fff', .25); }).join('');
// a lozenge of four shards in a gold setting, at p, half sizes a, b, turned
const gem = (p, a, b, r = 0, s = 0) => { const q = (x, y) => [p[0] + x * Math.cos(r) - y * Math.sin(r), p[1] + x * Math.sin(r) + y * Math.cos(r)], z = k => [q(0, -b * k), q(a * k, 0), q(0, b * k), q(-a * k, 0)], [n, e, so, w] = z(1); return F(path(z(1.62)), '#08040e') + F(path(z(1.42)), GILT) + F(path(z(1.12)), '#08040e') + shards([[n, e, p], [e, so, p], [so, w, p], [w, n, p]], s); };

// ---------- the motifs, in gold
// a maple leaf: seven points; k: how much of it is full gold (the rest is dust and a line)
const maple = (x, y, r, a = 0, o = {}) => { const T = [[-2.5, .5], [-1.74, .84], [-.88, 1.04], [0, 1.2], [.88, 1.04], [1.74, .84], [2.5, .5]], q = (t, l) => [x + Math.sin(t + a) * l * r, y - Math.cos(t + a) * l * r], P = [];
  T.forEach(([t, l], i) => { const w = .2; P.push(q(t - w * 1.4, l * .46), q(t - w * 1.25, l * .6), q(t - w * .7, l * .74), q(t, l), q(t + w * .7, l * .74), q(t + w * 1.25, l * .6), q(t + w * 1.4, l * .46)); if (i < 6) P.push(q((t + T[i + 1][0]) / 2, .32)); }); P.push(q(PI, .14));
  const d = path(P), veins = T.map(([t, l]) => stroke([q(0, 0), q(t, l * .5), q(t, l * .86)], r * .055, { a: .8, b: .05 })).join(''), stem = stroke([q(PI, .1), q(PI + .12, .5), q(PI + .3, .82)], r * .09, { a: .6, b: .3 }), G = o.c || GILT;
  return o.line ? dust(d, q(0, 0), q(0, 1), .5, .5) + `<path d="${d}" fill="none" stroke="${GOLD.c}" stroke-width="${n1(Math.max(1.4, r * .05))}" stroke-linejoin="round"/>` + F(veins + stem, GOLD.c) : F(d, '#08040e', .55, `transform="translate(${n1(r * .05)} ${n1(r * .07)})"`) + F(d + stem, G) + (r < 16 ? '' : F(veins, o.vein || '#5a300f', .8)); };
// the scales of the sea (seigaiha) on a frame g(u, v): her mail. r: half the width of a scale; the rows go towards u
const sea = (g, u0, u1, v0, v1, r = 10, o = {}) => { let a = '', b = '', c = '', e = ''; const st = r * .62, nu = Math.ceil((u1 - u0) / st), nv = Math.ceil((v1 - v0) / (2 * r)); const S = [];
  for (let i = nu; i >= 0; i--) for (let j = 0; j <= nv; j++) S.push([u0 + i * st, v0 + (j + (i % 2) * .5) * 2 * r, i, j]);
  for (const [u, v, i, j] of S) { const arc = (q, w) => ribbon([...Array(9)].map((_, k) => { const t = mix(-.12, PI + .12, k / 8); return [...g(u + Math.sin(t) * q, v - Math.cos(t) * q), w * (.5 + .5 * Math.sin(PI * (k + .5) / 9))]; })), disc = path([...Array(12)].map((_, k) => { const t = k / 11 * PI; return g(u + Math.sin(t) * r, v - Math.cos(t) * r); })); const kd = o.k ? o.k(u, v) : 1; if (kd <= 0) continue;
    e += F(disc, '#0a0713') + F(arc(r * .9, r * .13 * kd), kd > .6 ? GOLD.c : GOLD.mid) + F(arc(r * .56, r * .085 * kd), GOLD.mid) + (r > 8 ? F(arc(r * .25, r * .08 * kd), GOLD.mid) : ''); }
  return e; };
module.exports = { ...K, M, GOLD, GILT, GILT2, PEARL, fade, round, linear, soft, edge, gilt, sen, lac, dust, amber, swell, gleam, turn, stud, shards, gem, maple, sea, id, get defs() { return defs; } };
