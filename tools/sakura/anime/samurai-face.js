// Faces and hair, shared by the views: the pieces a head is built from. face(X) gives them for one look and one hour.
//   lock(points, options): a lock of hair, its light and shadow following it
//   tie / strap: the red cord of a hat or of a pony tail
//   ear(at): an ear at f(u, v), u from the face to the back, v downwards, in units of 1
//   mask: the ogre's half mask (nose, cheeks, fangs), see its call
module.exports = X => {
  const { C, S, sh, F, stroke, ribbon, tongue, cel, piece, open, night } = X, { SK, HA } = C, RED = { c: C.CO[0], cj: C.CO[1], co: C.CO[2], t: C.CO[4] };
  // spine: [x, y, half width] from the root to the point; o: lit (0: none), strands, flat (no outline)
  const lock = (P, o = {}) => { const Q = I.doux(P.map(p => [p[0], p[1], p[2]]), 7), L = Q.length - 1, side = k => Q.map((p, i) => { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(L, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [p[0] - (b[1] - a[1]) / d * p[2] * k, p[1] + (b[0] - a[0]) / d * p[2] * k]; });
    const band = (a, b) => X.path(side(a).concat(side(b).reverse())), s = o.side || 1, M = o.M || HA; let h = '';
    for (const k of o.strands || [0]) h += X.path(side(k - .06).concat(side(k + .06).reverse()));
    return cel(side(-1).concat(side(1).reverse()), { ...M, jour: o.lit === 0 ? '' : tongue(side(s * -.7).slice(Math.round(L * (o.from || .08)), Math.round(L * (o.to || .8))), P[0][2] * (o.lit || .8), { c: s }), ombre: band(s * .15, s * 1.1), traits: h, lis: o.lis ?? 0, w: o.w ?? 4.4, min: .5 }); };
  // a flat shape of hair with its light, its shadow and its strands
  const hair = (P, o = {}) => piece(S(P, 5), o.M || HA, { jour: (o.lit || []).map(p => sh(p)).concat((o.lights || []).map(([l, w, q]) => tongue(l, w, q))), ombre: [(o.shade || []).map(p => sh(p)).join('') + (o.folds || []).map(([l, w, q]) => tongue(l, w, q)).join('')], noir: (o.deep || []).map(p => sh(p)), traits: (o.strands || []).map(l => stroke(l, o.t || 3.6)), lis: o.lis ?? 2.6, w: o.w ?? 4.8, second: o.second });
  const strap = (P, w = 5, k = 1) => F(ribbon(I.doux(P.map(p => [p[0], p[1], w * .56 + 1.6]), 6)), RED.t) + F(ribbon(I.doux(P.map(p => [p[0], p[1], w * .56]), 6)), RED.c) + F(ribbon(I.doux(P.map(p => [p[0] - w * .16 * k, p[1], w * .18]), 6)), RED.cj);
  const knot = (P, o = {}) => piece(S(P, 4), RED, { jour: o.lit ? sh(o.lit) : '', ombre: o.shade ? sh(o.shade) : '', traits: (o.lines || []).map(l => stroke(l, 2.6)), w: 4.4 });
  const ear = (f, o = {}) => { const g = L => L.map(p => [...f(p[0], p[1]), p[2]]); return piece(S(g([[.1, .1], [.5, -.06], [.95, .1], [1, .42], [.76, .74], [.4, 1.02], [.16, .8], [.06, .42]]), 4), SK, { jour: o.lit ? sh(g([[.5, .02], [.9, .12], [.92, .4], [.76, .3], [.62, .14]])) : '', ombre: sh(g([[.3, .2, 1], [.62, .2], [.66, .44], [.44, .66], [.3, .86, 1], [.12, .8], [.06, .3]])), traits: [stroke(g([[.24, .22], [.56, .14], [.76, .32], [.6, .6]]), 2.6)], lis: o.lit ? 3 : 0, w: 4.2 }); };
  return { lock, hair, strap, knot, ear, RED, SK, HA };
};
const I = require('./ink.js');
