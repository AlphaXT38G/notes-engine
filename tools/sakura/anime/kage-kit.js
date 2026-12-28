// What the drawings of Kage share: her materials (by night), and the pens that draw a PIECE of a cut-out body.
// The same style as samurai-kit.js (ink.js: flat tones in 3 or 4 steps, ink of changing width, a rim of moon on the left, a
// warm second light on the right), with what a rigid piece needs: an edge may be OPEN, without ink or rim, where the piece
// goes on under or over its neighbour at a joint.
// A point of an outline: [x, y, flag]. flag: 1 a sharp corner, 2 open from this point to the next, 3 both.
const I = require('./ink.js');
const PI = Math.PI, { borne: clamp, mix, sm, bruit, lisse, chemin: path, corps: ribbon, trait: stroke, aire: area, F, melange: blend, rnd } = I;

const INK = '#1a1138', MOON = '#c6ccff', WARM = '#ffc46b';
const m = (c, cj, co, cn, cl = MOON, fr = WARM, t = INK) => ({ c, cj, co, cn, cl, fr, t });
const NIGHT = {
  CL: m('#2e2759', '#4b4286', '#1c1540', '#120d2e'),                       // black cloth of her clothes
  CF: m('#251f4b', '#3a3370', '#18123a', '#100b2a', '#8f97d6'),           // the same on the far side
  VI: m('#6a3790', '#9a63c4', '#43215f', '#2b1444', '#e2ccff'),           // violet silk
  RE: m('#b81f3c', '#ec4a4c', '#75113a', '#480a2f', '#ffc9d2', '#ffa25a'), // her scarf
  IR: m('#5b618f', '#a3acdb', '#33355f', '#1f1e42', '#f0f3ff'),           // iron
  LE: m('#54304c', '#86546a', '#331b3a', '#201029', '#d9c3ea'),           // leather
  SK: m('#c3a3c2', '#eddcf1', '#7d6196', '#523c72', '#f6f2ff', '#ffb07a', '#3a2150'), // skin
  HA: m('#251c4a', '#5550a0', '#150e31', '#0d0823', '#b7c0ff', '#e0885a'), // hair
  BA: m('#9a94c0', '#dcdcf6', '#625b90', '#403a6a', '#f4f4ff'),           // bandages
  ML: m('#2a2650', '#454379', '#191535', '#110d28'),                       // what the mail lies on
  GO: m('#a5803f', '#f1d58a', '#664330', '#3e2632', '#fff3cf'),           // brass
  WD: m('#5e2136', '#99414f', '#391227', '#250b1e', '#e3b9d4'),           // lacquered wood
  ST: m('#8b95c6', '#e3e9ff', '#4c5388', '#2e3262', '#ffffff'),           // the steel of the blade
};

// ---------- curves: centripetal Catmull-Rom (never a loop between two close points)
const far = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const seg = (a, b, c, d, k, push) => { const e = (p, q) => Math.max(.05, Math.sqrt(far(p, q))), u = e(a, b), v = e(b, c), w = e(c, d), g = i => { const m1 = c[i] - b[i] + v * ((b[i] - a[i]) / u - (c[i] - a[i]) / (u + v)), m2 = c[i] - b[i] + v * ((d[i] - c[i]) / w - (d[i] - b[i]) / (v + w)), A = 2 * (b[i] - c[i]) + m1 + m2, B = -3 * (b[i] - c[i]) - 2 * m1 - m2; return t => ((A * t + B) * t + m1) * t + b[i]; }, X = g(0), Y = g(1); for (let j = 0; j < k; j++) push([X(j / k), Y(j / k)]); };
const off = (p, q) => [2 * p[0] - q[0], 2 * p[1] - q[1]], steps = (a, b) => clamp(Math.round(far(a, b) / 6), 3, 16);
// a closed outline -> { P: its points, open: which steps have no ink }
const outline = L => { const N = L.length, P = [], open = []; for (let i = 0; i < N; i++) { const b = L[i], c = L[(i + 1) % N], a = b[2] & 1 ? off(b, c) : L[(i + N - 1) % N], d = c[2] & 1 ? off(c, b) : L[(i + 2) % N]; seg(a, b, c, d, steps(b, c), p => { P.push(p); open.push(!!(b[2] & 2)); }); } return { P, open }; };
// an open line, with a width as third value if it has one
const line = (L, k) => { const o = []; for (let i = 0; i < L.length - 1; i++) { const b = L[i], c = L[i + 1], a = i ? L[i - 1] : off(b, c), d = i < L.length - 2 ? L[i + 2] : off(c, b), s = k || steps(b, c); let j = 0; seg(a, b, c, d, s, p => o.push([...p, b[2] === undefined ? 1 : mix(b[2], c[2] === undefined ? 1 : c[2], j++ / s)])); } o.push([...L[L.length - 1].slice(0, 2), L[L.length - 1][2] === undefined ? 1 : L[L.length - 1][2]]); return o; };
const flat = L => path(outline(L).P);
// normals of an outline, turned outwards
const normal = (P, i, s) => { const N = P.length, a = P[(i - 1 + N) % N], c = P[(i + 1) % N], d = far(a, c) || 1; return [s * (c[1] - a[1]) / d, -s * (c[0] - a[0]) / d]; };
// walks the inked runs of an outline: each a list of [x, y, half width], cut where width() says 0 or the edge is open
const runs = ({ P, open }, width, inset, ends) => { const N = P.length, s = area(P) > 0 ? 1 : -1; let all = [], R = [], start = 0; const w = i => open[i % N] || !P[i % N] ? 0 : width(normal(P, i % N, s), i % N);
  for (let i = 0; i < N; i++) if (!w(i)) { start = i + 1; break; }
  const shut = () => { if (R.length > 2) all.push(R); R = []; };
  for (let j = 0; j <= N; j++) { const i = (start + j) % N, e = w(i); if (!e || (j === N && start)) { if (R.length) { const q = P[i], [x, y] = normal(P, i, s), k = R[R.length - 1][2]; R.push([q[0] - x * inset(k), q[1] - y * inset(k), k]); } shut(); continue; } const q = P[i], [x, y] = normal(P, i, s); R.push([q[0] - x * inset(e), q[1] - y * inset(e), e]); } shut();
  return all.map(r => { if (start || ends) for (let i = 0; i < 4 && i < r.length / 2; i++) { const k = [.3, .55, .78, .92][i]; r[i][2] *= k; r[r.length - 1 - i][2] *= k; } return ribbon(r); }).join(''); };
let seed = 1;
// ink: full on the side of the shadow, thin towards the moon
const ink = (O, w = 5.4, min = .5) => { const b = bruit(++seed % 997); return runs(O, ([x, y], i) => w / 2 * mix(min, 1, sm(-.7, .8, x * .8 + y * .6)) * (.86 + .28 * b(i * .2)) * (O.k ? O.k[i] : 1), () => 0); };
// the rim of moon (left, top), the warm light (right, low): ribbons inside the edge
const rim = (O, w = 7, lx = -.88, ly = -.46, from = .28) => { const b = bruit(O.P.length % 89 + 3); return runs(O, ([x, y], i) => { const e = w / 2 * clamp((x * lx + y * ly - from) / (1 - from) * 1.6) * (.6 + .7 * b(i * .1)) * (O.r ? O.r[i] : 1); return e < .1 * w ? 0 : e; }, e => e + 2, 1); };
let nb = 0;
const J = a => (Array.isArray(a) ? a : a ? [a] : []);
// a piece in flat tones. L: its outline (points with flags) or { P, open }. lit, shade, deep, bright: lists of shapes (outlines or paths);
// folds: [line, width of the shadow it casts, options]; lines: [line, width]; under: drawn before the tones, over: after them; moon, warm: widths of the two lights
const piece = (L, M, o = {}) => {
  const O = L.P ? L : outline(L), d = path(O.P), id = 'kage' + (++nb), shape = s => typeof s === 'string' ? s : flat(s), all = (k, c, op) => J(o[k]).map(s => F(shape(s), c, op)).join('');
  const folds = J(o.folds), tone = f => ({ deep: M.cn, lit: M.cj }[(f[2] || {}).tone] || M.co);
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">` + F(d, M.c) + (o.under || '') + all('lit', M.cj) + all('shade', M.co) + folds.map(f => F(I.langue(f[0], f[1], f[2]), tone(f))).join('') + all('deep', M.cn) + all('bright', M.cl)
    + (o.over || '') + folds.filter(f => !(f[2] || {}).mute).map(f => F(stroke(f[0], (f[2] || {}).t || 4.6, { a: .2, b: .03 }), M.t)).join('') + J(o.lines).map(([l, q, c]) => F(stroke(l, q || 4, { a: .3, b: .1 }), c || M.t)).join('')
    + (o.warm === 0 ? '' : F(rim(O, o.warm || 4.4, .9, .3, .5), M.fr, .9)) + (o.moon === 0 ? '' : F(rim(O, o.moon || 7), M.cl)) + (o.top || '') + '</g>' + (o.w === 0 ? '' : F(ink(O, o.w || 5.4, o.min), M.t));
};

// ---------- the frame of a bone: u along it from A to B, v across (v < 0: its front, on the left when it hangs)
const frame = (A, B) => { const l = far(A, B), x = (B[0] - A[0]) / l, y = (B[1] - A[1]) / l, f = (u, v) => [A[0] + x * u + y * v, A[1] + y * u - x * v]; f.L = L => L.map(p => [...f(p[0], p[1]), ...p.slice(2)]); f.len = l; f.dir = Math.atan2(y, x); return f; };
// a limb: two edges [[u, v]...] from joint to joint, round ends of radius ra (at A) and rb (at B); a, b: 2 when that end is open
const limb = (A, B, o) => { const f = frame(A, B), l = f.len, ends = (u, r, s, open) => [[u, -s * r], [u + s * r * .7, -s * r * .7], [u + s * r, 0], [u + s * r * .7, s * r * .7]].map(p => [...p, open]);
  const at = E => u => { if (u <= E[0][0]) return E[0][1]; for (let i = 1; i < E.length; i++) if (u <= E[i][0]) { const a = E[i - 1], b = E[i], t = sm(0, 1, (u - a[0]) / (b[0] - a[0])); return mix(a[1], b[1], mix((u - a[0]) / (b[0] - a[0]), t, .6)); } return E[E.length - 1][1]; }, fr = at(o.front), bk = at(o.back);
  // at the caps: from the back over the top to the front (A), from the front round to the back (B)
  const L = [...ends(0, o.ra, -1, o.a || 0), ...o.front.filter(p => p[0] >= 0 && p[0] < l - 4).map(p => [p[0], p[1], 0]), ...ends(l, o.rb, 1, o.b || 0), ...[...o.back].reverse().filter(p => p[0] > 4 && p[0] <= l).map(p => [p[0], p[1], 0])];
  f.O = outline(f.L(L)); f.v = (u, k) => mix(fr(u), bk(u), k); f.at = (u, k) => f(u, f.v(u, k));
  // what lies between two parts of its width (0 front, 1 back), from u0 to u1; a, b: numbers or functions of 0..1
  f.band = (u0, u1, a, b, k = 14) => { const g = (e, t) => typeof e === 'function' ? e(t) : e, P = [], Q = []; for (let i = 0; i <= k; i++) { const t = i / k, u = mix(u0, u1, t); P.push(f.at(u, g(a, t))); Q.push(f.at(u, g(b, t))); } return path(P.concat(Q.reverse())); };
  // a line across, bulging towards B as on a round limb
  f.ring = (u, w, bulge = 8, tilt = 0, k0 = -.06, k1 = 1.06) => [...Array(9)].map((_, i) => { const t = i / 8, k = mix(k0, k1, t); return [...f(u + bulge * Math.sin(Math.PI * t) + tilt * (t - .5), f.v(u, k)), w]; });
  return f; };
// a strap or a wrap round a limb: a band between two rings
const wrap = (f, u, h, M, o = {}) => { const a = f.ring(u, 1, o.bulge, o.tilt, o.k0, o.k1), b = f.ring(u + h, 1, o.bulge, o.tilt, o.k0, o.k1), P = [...a, ...[...b].reverse()].map(p => [p[0], p[1]]), e = (i, z) => [mix(a[i][0], b[i][0], z), mix(a[i][1], b[i][1], z)], part = (i, j, z0, z1) => { const Q = [], R = []; for (let k = i; k <= j; k++) { Q.push(e(k, z0)); R.push(e(k, z1)); } return path(Q.concat(R.reverse())); };
  return F(path(P), M.c) + F(part(0, 3, 0, 1), M.cj) + F(part(5, 8, 0, 1), M.co) + F(part(0, 8, .74, 1), M.co, .7) + F(part(0, 4, 0, .22), M.cl, .75) + (o.extra || '') + F(ribbon(a.map(p => [p[0], p[1], (o.w || 3.6) / 2])) + '', M.t) + F(ribbon(b.map(p => [p[0], p[1], (o.w || 3.6) / 2])), M.t); };
// mail: rings of iron in rows on a frame g(u, v) -> point; r: size
const mail = (g, u0, u1, v0, v1, r = 9, c = ['#7d82b8', '#c9d0f4', '#3b3a68']) => { let a = '', b = '', d = ''; const nu = Math.round((u1 - u0) / (r * .92)), nv = Math.round((v1 - v0) / (r * 1.12)); for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const u = u0 + i * r * .92, v = v0 + (j + (i % 2) * .5) * r * 1.12, arc = (q, w, s, e) => ribbon([...Array(7)].map((_, k) => { const t = mix(s, e, k / 6); return [...g(u + Math.sin(t) * q, v + Math.cos(t) * q), w * Math.sin(Math.PI * (k + .7) / 7.4)]; })); a += arc(r * .52, r * .15, -.5, 3.64); if ((i * 3 + j) % 4 < 2) b += arc(r * .52, r * .09, 1.8, 3.4); d += arc(r * .3, r * .16, 3.3, 6.1); } return F(d, c[2]) + F(a, c[0]) + F(b, c[1]); };
const rivet = (x, y, r, M) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r + 1.3}" fill="${M.t}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${M.c}"/><circle cx="${(x - r * .28).toFixed(1)}" cy="${(y - r * .3).toFixed(1)}" r="${(r * .48).toFixed(1)}" fill="${M.cl}"/>`;
// a tapered lock of hair or strip of cloth along a middle line [x, y, half width]: its light on one side, its shade on the other, a few strands
const lock = (P, M, o = {}) => { const Q = line(P), n = Q.length - 1, at = (i, k) => { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(n, i + 1)], d = far(a, b) || 1; return [Q[i][0] - (b[1] - a[1]) / d * Q[i][2] * k, Q[i][1] + (b[0] - a[0]) / d * Q[i][2] * k]; }, s = o.side || 1;
  const strip = (u, v, a, b) => { const i0 = Math.round(u * n), i1 = Math.round(v * n), A = [], B = [], f = (e, t) => typeof e === 'function' ? e(t) : e; for (let i = i0; i <= i1; i++) { const t = (i - i0) / Math.max(1, i1 - i0); A.push(at(i, s * f(a, t))); B.push(at(i, s * f(b, t))); } return path(A.concat(B.reverse())); };
  const A = [...Array(n + 1)].map((_, i) => at(i, -1)), B = [...Array(n + 1)].map((_, i) => at(i, 1)), pts = [...A, ...B.reverse()], tt = pts.map((_, i) => (i <= n ? i : 2 * n + 1 - i) / n), O = { P: pts, open: pts.map((_, i) => o.root ? i === pts.length - 1 : false), k: tt.map(t => mix(1, o.tip === undefined ? .2 : o.tip, sm(.72, 1, t))), r: tt.map(t => sm(0, .2, t) * mix(1, .1, sm(.45, .95, t))) };
  const thin = (k, u, v, w) => ribbon([...Array(13)].map((_, i) => { const t = i / 12, j = Math.round(mix(u, v, t) * n); return [...at(j, s * k), w * Math.sin(Math.PI * (t * .94 + .03))]; }));
  const lit = o.lit === 0 ? [] : [strip(o.from || .06, o.to || .84, t => -1.1, t => -1.1 + (o.lit || .75) * Math.sin(PI * Math.min(1, t * .9 + .08)))];
  return piece(O, M, { lit, shade: [strip(0, 1, t => .3 + .1 * Math.sin(t * 7), 1.2)], deep: o.deep ? [strip(o.deep, 1, .7, 1.2)] : [], over: (o.strands || []).map(([k, u, v, w]) => F(thin(k, u, v, w || 1.6), M.t)).join('') + (o.shine || []).map(([k, u, v, w]) => F(thin(k, u, v, w || 2), M.cl)).join(''), moon: o.moon === undefined ? 4.4 : o.moon, warm: o.warm === undefined ? 3 : o.warm, w: o.w || 4.6, min: o.min }); };
// what lies along a middle line [x, y, half width]: at(t, k): the point at t (0 root, 1 tip), k across (-1 to 1); strip: between two such lines; thin: a tapered line
const along = (P, steps) => { const Q = line(P, steps), n = Q.length - 1, g = (i, k) => { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(n, i + 1)], d = far(a, b) || 1; return [Q[i][0] - (b[1] - a[1]) / d * Q[i][2] * k, Q[i][1] + (b[0] - a[0]) / d * Q[i][2] * k]; }, at = (t, k) => { const u = clamp(t) * n, i = Math.min(n - 1, Math.floor(u)), a = g(i, k), b = g(i + 1, k); return [mix(a[0], b[0], u - i), mix(a[1], b[1], u - i)]; };
  const e = (f, t) => typeof f === 'function' ? f(t) : f, N = (u, v) => Math.max(6, Math.round((v - u) * n)), side = (u, v, k) => { const m = N(u, v); return [...Array(m + 1)].map((_, i) => at(mix(u, v, i / m), e(k, i / m))); };
  return { n, at, side, strip: (u, v, a, b) => path(side(u, v, a).concat(side(u, v, b).reverse())), thin: (k, u, v, w) => { const L = side(u, v, k), m = L.length - 1; return ribbon(L.map((p, i) => [...p, w * Math.sin(PI * (i / m * .94 + .03))])); } }; };
module.exports = { I, INK, MOON, WARM, NIGHT, F, blend, clamp, mix, sm, rnd, far, path, flat, line, outline, ink, rim, ribbon, stroke, piece, frame, limb, wrap, mail, rivet, lock, along };
