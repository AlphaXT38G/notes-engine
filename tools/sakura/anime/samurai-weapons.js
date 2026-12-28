// The bare weapons, lying flat: grip on the left, point on the right, edge up. weapons(hour): { katana, nodachi, naginata }, each { w, h, axis, tip, svg }
//   axis: the height of its axis (where it leaves the hilt); tip: where its point is. The katana leaves its hilt at x = 0;
//   the nodachi too; the naginata carries its own shaft: the hand holds it at x = `hold`.
const { kit } = require('./samurai-kit.js');

const weapons = (hour = 'day') => {
  const out = {}, X = kit('ronin', hour), { F, stroke, ribbon, path, S, sh, cel, C, mix, blend, night } = X, [flat, lit, dark, deep, line, glint] = C.BE;
  const temper = x => .3 + .2 * Math.sin(x * .085) + .16 * Math.sin(x * .19 + 1);
  // a blade from x0 to x1: c(x) the height of its middle, d(x) half its width; its edge is on top (the curved side)
  const blade = ({ x0, x1, c, d, tip, w = 3.2, groove, mid = '' }) => {
    const band = (h0, h1, a = x0, b = tip[0][0] - 12) => { const H = [], B = []; for (let i = 0; i <= 60; i++) { const x = mix(a, b, i / 60); H.push([x, c(x) + h0(x)]); B.push([x, c(x) + h1(x)]); } return H.concat(B.reverse()); };
    const P = band(x => -d(x), x => d(x)), sil = P.slice(0, 61).concat(tip, P.slice(61)), xe = tip[0][0] - 12;
    return cel(sil, { c: flat, cj: lit, co: dark, cn: deep, t: line, jour: [path(band(x => -d(x) * 1.1, x => -d(x) * temper(x))), path([[xe, c(xe) - d(xe)], ...tip.slice(0, 3), [xe + 8, c(xe) + .6], [xe, c(xe) - 1]])], ombre: path(band(x => d(x) * .34, x => d(x) * 1.1, x0, xe + 16)), noir: path(band(x => d(x) * .74, x => d(x) * 1.1, x0, xe + 18)),
      dessus: F(path(band(x => d(x) * .26, x => d(x) * .4, x0, xe + 6)), glint, .9) + (groove ? F(path(band(x => d(x) * .46, x => d(x) * .62, x0 + 20, x0 + groove)), deep, .8) : '') + mid + F(stroke([[xe, c(xe) - d(xe) * .9], [xe + 2, c(xe)], [xe, c(xe) + d(xe) * .5]], 1.6, { a: .6, b: .5 }), deep), lis: 0, w }); };
  const collar = (x, y0, y1, l) => cel([[x, y0], [x + l, y0 + .4], [x + l, y1 + .4], [x, y1]], { ...C.AU, jour: path([[x, y0], [x + l, y0], [x + l, mix(y0, y1, .36)], [x, mix(y0, y1, .36)]]), ombre: path([[x, mix(y0, y1, .68)], [x + l, mix(y0, y1, .68)], [x + l, y1 + 1], [x, y1 + 1]]), traits: stroke([[x + l * .72, y0], [x + l * .72, y1]], 1.8, { a: .8, b: .8 }), lis: 0, w: 3.2 });

  { const L = 626, c = x => { const t = x / L; return 23 - 11 * 6.75 * t * t * (1 - t) + 6 * t * t * t; }, d = x => 7.6 - 1.9 * x / L;
    out.katana = { w: 640, h: 48, axis: 23, tip: [628, 21], svg: blade({ x0: 2, x1: L, c, d, tip: [[604, c(604) - 5.6], [617, c(617) - 3.4], [628, c(626) + 3.6], [612, c(612) + 5.4]] }) + collar(2, 13.4, 32.4, 25) }; }

  // the ogre's great blade: twice as broad, a groove, the edge red as if it kept the heat of the forge
  { const L = 676, y0 = 52, c = x => { const t = x / L; return y0 - 17 * 6.75 * t * t * (1 - t) + 4 * t * t * t; }, d = x => 13.5 - 1.2 * x / L + 2.4 * Math.sin(x / L * 3);
    const heat = night ? '#e0442e' : '#c4202c', mid = F(path((() => { const H = [], B = []; for (let i = 0; i <= 60; i++) { const x = mix(120, 660, i / 60), k = Math.min(1, i / 26); H.push([x, c(x) - d(x) * 1.1]); B.push([x, c(x) - d(x) * mix(1, temper(x) * .6 + .1, k)]); } return H.concat(B.reverse()); })()), heat, .92) + F(path((() => { const H = [], B = []; for (let i = 0; i <= 60; i++) { const x = mix(150, 656, i / 60), k = Math.min(1, i / 26), e = d(x) * mix(1, temper(x) * .6 + .1, k); H.push([x, c(x) - e]); B.push([x, c(x) - e + 1.8 * k]); } return H.concat(B.reverse()); })()), night ? '#ffb070' : '#ff9a5a');
    out.nodachi = { w: 690, h: 98, axis: y0, tip: [680, 50], svg: blade({ x0: 2, x1: L, c, d, w: 4, groove: 360, mid, tip: [[646, c(646) - 12.4], [664, c(664) - 7], [680, c(676) + 5], [656, c(656) + 11]] }) + collar(2, 36, 68, 34) + F(stroke([[60, 58], [92, 55], [130, 50]], 2.6), deep) }; }

  // the moon's spear: a plum lacquered shaft, gold rings, a curved blade at its end
  { const T = kit('tsuki', hour).C, A = 812, y = 32, W = 1180, plum = night ? { c: '#4a2450', cj: '#8a5a9c', co: '#26102e', cn: '#190a22', t: '#12081c', gl: '#d8c4ff' } : { c: '#6f2b58', cj: '#b4618c', co: '#3d1436', cn: '#280b26', t: '#1e0a1e', gl: '#ffc4dc' }, bar = (a, b, h0, h1) => path([[a, y + h0], [b, y + h0], [b, y + h1], [a, y + h1]]);
    const shaft = cel([[8, y - 6.6], [A, y - 7.4], [A, y + 7.4], [8, y + 6.6]], { ...plum, jour: bar(0, A, -8, -2.2), ombre: bar(0, A, 2.6, 9), dessus: F(bar(14, A, -5.2, -3.6), plum.gl, .9) + F([...Array(22)].map((_, i) => ribbon([[210 + i * 11, y - 9, 1.5], [220 + i * 11, y + 9, 1.5]])).join(''), plum.cn, .75), lis: 0, w: 4 });
    const ring = (x, l, h = 9.4) => collar(x, y - h, y + h, l), tail = cel(S([[8, y - 8, 1], [-2 + 6, y - 5], [3, y], [4, y + 5], [8, y + 8, 1], [30, y + 7.4, 1], [30, y - 7.4, 1]], 3), { ...C.AU, jour: path([[0, y - 8], [30, y - 8], [30, y - 3], [0, y - 3]]), ombre: path([[0, y + 3], [30, y + 3], [30, y + 9], [0, y + 9]]), lis: 0, w: 3.6 });
    // the blade sweeps back from its edge and broadens before the point
    const c = x => { const t = (x - A) / 356; return y - 1 - 7 * Math.sin(Math.min(1, t * 1.5) * 3.14) + 31 * Math.pow(Math.max(0, t), 2.6); }, d = x => { const t = (x - A) / 356; return 10 + 7 * Math.pow(Math.sin(Math.min(1, t) * 2.2), 2) * t; };
    // a moon pierced in the guard, and the tassel under it
    const guard = cel([...Array(30)].map((_, i) => { const a = i / 30 * 6.283; return [A + 4 + Math.cos(a) * 11, y + Math.sin(a) * 21]; }), { ...C.AU, jour: path([[A - 8, y - 22], [A + 16, y - 22], [A + 12, y - 4], [A - 8, y - 6]]), ombre: path([[A - 8, y + 7], [A + 18, y + 6], [A + 18, y + 24], [A - 8, y + 24]]), dessus: F(path([...Array(20)].map((_, i) => { const a = i / 20 * 6.283; return [A + 4 + Math.cos(a) * 3.6, y + Math.sin(a) * 7.4]; })), C.AU.t), lis: 0, w: 4 });
    const silk = [[-10, 0], [0, 6], [9, -2]].map(([a, b], i) => cel(S([[A - 26 + a * .4, y + 6, 1], [A - 34 + a, y + 20], [A - 44 + a * 1.4, y + 34 + b * .4, 1], [A - 30 + a * 1.2, y + 32], [A - 18 + a * .5, y + 8, 1]], 3), { c: T.V.c, cj: T.V.cj, co: T.V.co, t: T.V.t, jour: i ? '' : sh([[A - 34, y + 8, 1], [A - 46, y + 30], [A - 40, y + 30, 1], [A - 28, y + 8, 1]]), lis: 0, w: 3.4 })).join('');
    out.naginata = { w: W, h: 84, axis: y, hold: 470, two: 230, tip: [1172, 74], svg: silk + shaft + tail + ring(70, 14) + ring(196, 10) + ring(462, 10) + ring(640, 10) + ring(A - 40, 14) + ring(A - 20, 12, 10.6) + blade({ x0: A + 6, x1: 1170, c, d, w: 3.8, tip: [[1128, c(1128) - d(1128)], [1152, c(1152) - 11], [1172, 74], [1136, c(1136) + d(1136) - 1]] }) + guard }; }
  return out;
};
module.exports = { weapons };
