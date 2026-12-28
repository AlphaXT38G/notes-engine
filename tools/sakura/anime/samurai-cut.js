// How a drawing becomes pieces that turn on their joints. The whole drawing is kept as it was: a piece is the same drawing
// seen through a window, so that at rest the pile gives it back exactly.
//   limb(svg, ends): keeps what lies between its joints. An end: { p: the joint, d: the way into the piece, r: half the width
//     of the limb there, ink }: past the joint, the piece goes on as a round end of radius r. The piece on top has no line on that
//     end; the one under it has one (ink: its colour), which only shows on the outside of the bend.
//   gore(svg, { left, right, under, tone }): keeps a pleat of a skirt between two of its fold lines (from the waist to the hem).
//     under: { side: -1 or 1, top, hem, rise }: the cloth that goes on, dark, under its neighbour: seen when the pleats open.
let nb = 0;
module.exports = X => {
  const { F, path, ribbon, stroke, open } = X, W = 3000, PEN = 4;
  const clip = (svg, d) => { const id = 'cut' + (++nb); return `<clipPath id="${id}">${d.map(q => `<path d="${q}"/>`).join('')}</clipPath><g clip-path="url(#${id})">${svg}</g>`; };
  const ring = (p, r, a = 0, b = Math.PI * 2, k = 40) => [...Array(k + 1)].map((_, i) => { const t = a + (b - a) * i / k; return [p[0] + Math.cos(t) * r, p[1] + Math.sin(t) * r]; });
  const inside = (P, [x, y], m) => { let c = false, d = 1e9; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; const u = Math.max(0, Math.min(1, ((x - a[0]) * (b[0] - a[0]) + (y - a[1]) * (b[1] - a[1])) / ((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2 || 1))); d = Math.min(d, Math.hypot(x - a[0] - u * (b[0] - a[0]), y - a[1] - u * (b[1] - a[1]))); } return c && d > m; };
  const limb = (svg, ...ends) => { let h = svg, ink = ''; for (const { p, d, r, ink: c, lip, within } of ends) { const l = Math.hypot(...d), x = d[0] / l, y = d[1] / l, s = -(lip ?? (c ? 7 : 0)), o = [p[0] + x * s, p[1] + y * s];
      h = clip(h, [path([[o[0] - y * W, o[1] + x * W], [o[0] + y * W, o[1] - x * W], [o[0] + y * W + x * W, o[1] - x * W + y * W], [o[0] - y * W + x * W, o[1] + x * W + y * W]]), path(ring(p, r))]);
      if (c) { const a = Math.atan2(-y, -x), A = ring(p, r - 1, a - 1.5, a + 1.5, 24); // only where the limb is: elsewhere its own outline does it
        const run = A.filter(q => !within || inside(within, q, 5)); if (run.length > 3) ink += F(ribbon(run.map((q, i) => [...q, 2.9 * Math.min(1, .3 + Math.min(i, run.length - 1 - i) / 4)])), c); } } return h + ink; };
  const gore = (svg, { left, right, under, tone, up = 40 }) => { const line = (L, dx) => { const Q = open(L, 10), e = Q[Q.length - 1], q = Q[Q.length - 2], l = Math.hypot(e[0] - q[0], e[1] - q[1]) || 1; return [[Q[0][0] + dx, Q[0][1] - up], ...Q.map(p => [p[0] + dx, p[1]]), [e[0] + (e[0] - q[0]) / l * 90 + dx, e[1] + (e[1] - q[1]) / l * 90]]; };
    const A = left ? line(left, PEN - 1) : [[-900, 0], [-900, 2000]], B = right ? line(right, PEN) : [[2000, 0], [2000, 2000]]; let back = '';
    for (const u of [].concat(under || [])) { const L = open(u.side < 0 ? left : right, 10), N = L.length - 1, M = tone, off = k => L.map((p, i) => [p[0] + u.side * k * (u.top + (u.hem - u.top) * Math.pow(i / N, .9)), p[1] - (u.rise || 10) * k * i / N]), E = off(1), P = [...L.map(p => [p[0] - u.side * 9, p[1]]), ...[...E].reverse()], top = [[E[0][0], E[0][1] - up], [L[0][0], L[0][1] - up]], S = [top[1], ...P.slice(0, N + 1), ...P.slice(N + 1), top[0]];
      const hem = [[L[N][0] - u.side * 9, L[N][1]], [L[N][0] + u.side * u.hem * .5, L[N][1] - (u.rise || 10) * .5 + 3], E[N]]; back += F(path(S), M.co) + F(path([...off(.42), ...[...off(.74)].reverse()]), M.cn, .8) + F(stroke(off(.42), 5.5, { a: .3, b: .8 }), M.t) + F(ribbon(open(hem, 6).map(p => [...p, 2.6])) + ribbon([...E].map(p => [...p, 2.6])), M.t); }
    return back + clip(svg, [path([...A, ...[...B].reverse()])]); };
  return { limb, gore, clip, ring };
};
