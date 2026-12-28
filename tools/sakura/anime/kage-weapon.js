// Kage's kusarigama. weapon(): the sickle in the frame of the hand that holds it (origin: the hand, x+ towards the end of the shaft,
// the blade on the side y-); the ring at its butt, where the chain starts, is at BUTT. chain(): one link seen flat, one on edge, the iron weight.
const K = require('./kage-kit.js');
const { I, INK, NIGHT, F, mix, sm, path, flat, line, ribbon, stroke, piece, rivet, along, blend } = K, { WD, ST, IR, RE, GO, LE } = NIGHT, PI = Math.PI;
const BUTT = [-132, 0], X = 150, Y = 284, W = 474, H = 312, UP = -36;
const ring = (x, y, r, w) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${INK}" stroke-width="${w + 5}"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${IR.c}" stroke-width="${w}"/><path d="M${x - r * .87} ${y + r * .3}A${r} ${r} 0 0 1 ${x + r * .3} ${y - r * .87}" fill="none" stroke="${IR.cl}" stroke-width="${w * .5}" stroke-linecap="round"/>`;
const bar = (a, b, h0, h1) => [[a, h0, 1], [b, h0, 1], [b, h1, 1], [a, h1, 1]];
const weapon = () => {
  let s = ring(BUTT[0], 0, 11, 5);
  // the blade: broad at its root, its hollow edge towards the hand
  const spine = [[262, 10], [292, -18], [312, -66], [314, -122], [296, -178], [260, -226], [206, -262], [152, -276]], edge = [[152, -276], [204, -240], [238, -196], [254, -146], [254, -94], [244, -48], [232, -8]];
  const S = line(spine, 10), E = line(edge, 10), between = (t0, t1, a = 0, b = 1) => { const n = 50, P = [], Q = [], R = [...E].reverse(), at = (L, t) => { const u = t * (L.length - 1), i = Math.min(L.length - 2, u | 0); return [mix(L[i][0], L[i + 1][0], u - i), mix(L[i][1], L[i + 1][1], u - i)]; }, e = (f, t) => typeof f === 'function' ? f(t) : f; for (let i = 0; i <= n; i++) { const t = mix(a, b, i / n), p = at(S, t), q = at(R, t), k0 = e(t0, t), k1 = e(t1, t); P.push([mix(p[0], q[0], k0), mix(p[1], q[1], k0)]); Q.push([mix(p[0], q[0], k1), mix(p[1], q[1], k1)]); } return path(P.concat(Q.reverse())); };
  const O = { P: [...S, ...E.slice(1)], open: [...S, ...E.slice(1)].map(() => false) };
  const temper = t => .6 + .05 * Math.sin(t * 34) + .04 * Math.sin(t * 71 + 1);
  const top = h => `<g transform="translate(${UP} 0)">${h}</g>`; s += top(piece(O, ST, { lit: [between(temper, 1.1)], shade: [between(-.1, .4)], deep: [between(-.1, .2)], bright: [between(.88, 1.1)], over: F(between(.38, .44, .04, .9), ST.cl, .85) + F(between(.24, .3, .06, .6), ST.t, .8) + `<circle cx="288" cy="-44" r="6.5" fill="${INK}"/><circle cx="286.6" cy="-42.6" r="3.4" fill="#4c5388"/>`, moon: 0, warm: 4, w: 5.6 }));
  // the shaft: red-brown lacquer, bound where the hand holds it
  s += piece([[-116, -9.4, 1], [60, -9.6], [204, -11, 1], [204, 11, 1], [60, 9.8], [-116, 9.4, 1]], WD, { lit: [bar(-130, 250, -14, -2.4)], shade: [bar(-130, 250, 3.6, 14)], bright: [bar(76, 172, -7.4, -5.2)], w: 5, moon: 0, warm: 0 });
  let bind = ''; const cord = (x, k) => stroke([[x, -13 * k], [x + 8, 0], [x + 16, 13 * k]], 7.4, { a: .9, b: .9 });
  bind += F(flat(bar(-82, 56, -11.4, 11.4)), INK) + F(flat(bar(-80, 54, -9.4, 9.4)), RE.co); for (let i = 0; i < 9; i++) bind += F(cord(-84 + i * 15.4, 1), RE.c) + F(cord(-84 + i * 15.4, -1), RE.cj); bind = `<clipPath id="kagebind"><path d="${flat(bar(-80, 54, -10.4, 10.4))}"/></clipPath><g clip-path="url(#kagebind)">${bind}${F(flat(bar(-90, 60, 4.4, 14)), RE.cn, .5)}</g>` + F(stroke([[-82, -10.4], [56, -10.4]], 4.4, { a: 1, b: 1 }) + stroke([[-82, 10.4], [56, 10.4]], 5, { a: 1, b: 1 }), INK);
  const collar = (x, l, h, M = IR) => piece([[x, -h, 1], [x + l, -h, 1], [x + l + 1.4, 0], [x + l, h, 1], [x, h, 1], [x - 1.4, 0]], M, { lit: [bar(x - 4, x + l + 4, -h - 4, -h * .24)], bright: [bar(x + 2, x + l - 2, -h * .72, -h * .44)], shade: [bar(x - 4, x + l + 4, h * .36, h + 4)], w: 4.4, moon: 0, warm: 0 });
  s += bind + collar(-90, 9, 12.4, GO) + collar(54, 9, 12.4, GO) + collar(-122, 17, 12.6);
  // the socket that holds the blade, and the spike that goes on past it
  s += top(piece([[272, -10, 1], [300, -7], [352, 0, 1], [300, 8], [272, 11, 1]], ST, { lit: [[[268, -14, 1], [356, -1, 1], [270, 0, 1]]], shade: [[[268, 4, 1], [356, 1, 1], [300, 14, 1], [268, 14, 1]]], w: 4.8, moon: 0, warm: 0 }));
  s += top(piece([[222, -15, 1], [250, -17], [280, -15, 1], [284, 0], [280, 16, 1], [250, 18], [222, 15, 1], [219, 0]], IR, { lit: [bar(214, 290, -22, -4)], bright: [bar(228, 276, -12, -8.4)], shade: [bar(214, 290, 5, 22)], lines: [[[[231, -20], [229, 0], [231, 20]], 2.8], [[[271, -20], [274, 0], [271, 20]], 2.8]], w: 5, moon: 0, warm: 0 }) + rivet(251, 0, 4.2, GO));
  return { w: W, h: H, x: -X, y: -Y, svg: `<g transform="translate(${X} ${Y})">${s}</g>` };
};
const chain = () => {
  const oval = (rx, ry, w, c) => `<rect x="${-rx}" y="${-ry}" width="${2 * rx}" height="${2 * ry}" rx="${ry}" fill="none" stroke="${c}" stroke-width="${w}"/>`, at = (w, h, s) => ({ w, h, svg: `<g transform="translate(${w / 2} ${h / 2})">${s}</g>` });
  const link = at(44, 30, oval(14.5, 7.6, 9.4, INK) + oval(14.5, 7.6, 5, IR.c) + `<path d="M-13 -6.8Q-10 -8 -6 -8H8" stroke="${IR.cl}" stroke-width="2.6" stroke-linecap="round"/><path d="M-8 7.8H8Q12 7.6 13.6 5" stroke="${IR.co}" stroke-width="2.4" stroke-linecap="round"/>`);
  const side = at(44, 20, `<path d="M-14 0H14" stroke="${INK}" stroke-width="12.4" stroke-linecap="round"/><path d="M-14 0H14" stroke="${IR.c}" stroke-width="7.6" stroke-linecap="round"/><path d="M-14 -1.8H13" stroke="${IR.cj}" stroke-width="2.8" stroke-linecap="round"/><path d="M-12 2.4H14" stroke="${IR.co}" stroke-width="2.4" stroke-linecap="round"/>`);
  // the weight: a long eight-sided iron, broader at its end, on a ring
  let s = ring(0, 0, 9.6, 5.4);
  s += piece([[9, -8, 1], [22, -10], [30, -13, 1], [84, -24, 1], [101, -17, 1], [110, 0, 1], [101, 17, 1], [84, 24, 1], [30, 13, 1], [22, 10], [9, 8, 1]], { ...IR, c: '#4b5180', cj: '#8a94c8', co: '#292b52', cn: '#18183a' }, { lit: [[[4, -14, 1], [30, -20, 1], [84, -30, 1], [104, -20, 1], [98, -8, 1], [84, -9, 1], [30, -5, 1], [4, -3, 1]]], bright: [[[34, -11, 1], [82, -20, 1], [82, -15, 1], [34, -8, 1]]], shade: [[[4, 5, 1], [30, 5, 1], [84, 9, 1], [98, 8, 1], [112, 0, 1], [104, 24, 1], [84, 30, 1], [4, 16, 1]]], deep: [[[30, 10, 1], [84, 18, 1], [100, 14, 1], [104, 24, 1], [84, 30, 1], [30, 20, 1]]],
    lines: [[[[30, -13], [28, 0], [30, 13]], 3], [[[84, -24], [84, 24]], 3], [[[30, -5], [84, -9], [99, -8]], 2.2], [[[30, 5], [84, 9], [99, 8]], 2.2]], moon: 0, warm: 4, w: 5.4 });
  s += piece([[14, -11.6, 1], [23, -12.6, 1], [24, 0], [23, 12.6, 1], [14, 11.6, 1], [13, 0]], GO, { lit: [bar(10, 28, -16, -3)], shade: [bar(10, 28, 4, 16)], w: 3.8, moon: 0, warm: 0 });
  return { link, side, weight: { w: 136, h: 64, x: -20, y: -32, svg: `<g transform="translate(20 32)">${s}</g>` } };
};
module.exports = { BUTT, weapon, chain };
if (require.main === module) (async () => { const { shoot } = await import('./samurai-shot.mjs'), k = 2.4, w = weapon(), c = chain(); process.env.MAXMS = '55000'; let l = ''; for (let i = 0; i < 12; i++) { const q = i & 1 ? c.side : c.link; l += `<g transform="translate(${40 + i * 27 - q.w / 2} ${380 - q.h / 2})">${q.svg}</g>`; }
  await shoot([{ svg: w.svg + l + `<g transform="translate(${40 + 11.6 * 27 - 20} ${380 - 32})">${c.weight.svg}</g><circle cx="${X}" cy="${Y}" r="4" fill="#3f3"/>`, w: 520 * k, h: 430 * k, box: '0 0 520 430', bg: '#4a4a8c', out: 'kage/weapon.jpg' }]); process.exit(0); })();
