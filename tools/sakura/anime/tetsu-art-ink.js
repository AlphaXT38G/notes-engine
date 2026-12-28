// Tetsu's own art, by hand: what the pen draws without a solid under it (hair, beads, papers, rope). A piece is paper or ink, cut by its outline,
// with strokes that leave its shadow and end in a point in the light. The outline is thick below and on the right, thin towards the moon.
const K = require('./tetsu-kit.js'), I = require('./ink.js'), A = require('./tetsu-art-press.js'), { PAPER, INK, RED } = A, { path, turned, shape, ribbon, clamp, mix, sm, doux, lisse, rnd } = K, { F } = I;
let nb = 0;
const stroke = (P, w, o) => K.stroke(P, w, { a: .1, b: .02, ...o });
// a stroke that starts full and ends in a point (or, b: 1, the reverse)
const flick = (P, w, back) => { const Q = lisse(P, 6), L = Q.length - 1; return ribbon(Q.map((p, i) => { const t = back ? 1 - i / L : i / L; return [p[0], p[1], Math.max(.12, w / 2 * Math.pow(1 - t, .8) * Math.min(1, .55 + t * 6))]; })); };
const line = (P, w, c = INK, o) => F(stroke(P, w, o), c);
// P: closed outline (3rd value 1: bare). in: what is drawn inside, w: the outline
const piece = (P, { fill = PAPER, art = '', w = 7, top = '', min = .34 } = {}) => { const id = 'mk' + (++nb), d = path(P); return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">` + F(d, fill) + art + '</g>' + (w ? F(K.ink(P, w, { min }), INK) : '') + top; };
// a comb of strokes along a line of roots: from each root towards dir, as long as len(t)
const comb = (P, dir, n, len, w, o = {}) => { const Q = lisse(P, 10), r = rnd(o.g || 5); let h = ''; for (let i = 0; i < n; i++) { const t = (i + .5 + (r() - .5) * .5) / n, q = Q[Math.round(t * (Q.length - 1))], [x, y] = typeof dir === 'function' ? dir(t) : dir, l = len(t) * (.7 + .6 * r()), b = o.bend || 0; h += flick([q, [q[0] + x * l * .5 - y * b * l * .25, q[1] + y * l * .5 + x * b * l * .25], [q[0] + x * l, q[1] + y * l]], w * (.8 + .4 * r())); } return h; };
// a lock of hair, [x, y, half width] from its root to its point. side: where its shadow is (1: right of the way down); dark: how much of it is
// black (0 to 1); n: how many hairs run out of the black into the light
const tress = (P, o = {}) => { const s = o.side || 1, dark = o.dark ?? .42, w = (o.w ?? 7) / 2, r = rnd(o.g || Math.round(P[1][0] * 3 + P[1][1])); if (o.leaf !== 0) { const [a, b] = P; P = [[a[0], a[1], a[2] * .35], [mix(a[0], b[0], .34), mix(a[1], b[1], .34), mix(a[2], b[2], .3)], ...P.slice(1)]; }
  const Q = doux(P, 9), L = Q.length - 1, nrm = i => { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(L, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; }, at = (i, k) => { const [x, y] = nrm(i), p = Q[i]; return [p[0] + x * p[2] * k, p[1] + y * p[2] * k]; };
  const side = k => Q.map((_, i) => at(i, typeof k === 'function' ? k(i / L) : k)), X = side(-1), Y = side(1), O = turned(X.concat([...Y].reverse())), id = 'mk' + (++nb), sg = Math.sign(K.I.aire(X.concat([...Y].reverse())));
  // the black: it covers the root, then keeps to the side of the shadow and thins out before the point
  const edge = t => s * mix(1 - 2 * Math.min(1, dark + .5 * (1 - sm(0, .22, t))), 1.02, Math.pow(sm(.25, 1, t), 1.6)); let h = path(turned(side(edge).concat(side(s * 1.1).reverse())));
  const n = o.n ?? 4; for (let k = 0; k < n; k++) { const v = mix(.72, -.75, (k + .3 + r() * .4) / n), a = Math.round(L * (.02 + r() * .1)), b = Math.round(L * mix(.92, .42, (k + r() * .6) / n)), R = []; for (let i = a; i <= b; i++) { const u = (i - a) / (b - a); R.push([...at(i, s * mix(v, v * .8, u)), Math.max(.15, clamp(Q[i][2] * .17, 1, 3.1) * Math.pow(1 - u, .7) * Math.min(1, .5 + u * 5))]); } h += ribbon(R); }
  // hairs scratched back out of the black
  let sc = ''; for (let k = 0; k < (o.scratch ?? 1); k++) { const v = mix(.86, .5, (k + .5) / (o.scratch ?? 1)), a = Math.round(L * (.2 + r() * .1)), b = Math.round(L * (.62 + r() * .2)), R = []; for (let i = a; i <= b; i++) R.push([...at(i, s * v), Math.max(.1, clamp(Q[i][2] * .09, .7, 1.9) * Math.sin(Math.PI * (i - a) / (b - a)))]); sc += ribbon(R); }
  const root = (o.root ?? .12) * L, pen = (S, g) => ribbon(S.map((p, i) => { const a = S[Math.max(0, i - 1)], b = S[Math.min(L, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = g * (b[1] - a[1]) / l, ny = -g * (b[0] - a[0]) / l; return [p[0], p[1], w * mix(.42, 1.15, sm(-.7, .8, nx * .8 + ny * .6)) * clamp((i - root) / 5 + .02) * clamp(.2 + Q[i][2] / 7)]; }));
  return `<clipPath id="${id}"><path d="${path(O)}"/></clipPath><g clip-path="url(#${id})">` + F(path(O), o.fill || PAPER) + F(h, INK) + F(sc, o.fill || PAPER) + '</g>' + F(pen(X, sg) + pen(Y, -sg), INK); };
const circle = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`, ring = (x, y, r, n = 26) => [...Array(n)].map((_, i) => [x + Math.cos(i / n * 6.283) * r, y + Math.sin(i / n * 6.283) * r]);
module.exports = { stroke, flick, line, piece, comb, tress, circle, ring, shape, F, PAPER, INK, RED, K, I };
