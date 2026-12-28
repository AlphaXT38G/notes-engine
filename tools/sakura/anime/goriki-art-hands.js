// The lantern's hands and feet: each bone of a finger is a panel of its own; the nails are the brightest paper of all.
const A = require('./goriki-art-kit.js'), { FORMS } = require('./goriki-art-forms.js'), { twist } = require('./goriki-art-body.js');
const { D, SUMI, C, lamp, bead, sumi, F, mix, on, bounds } = A, { SKIN, VERM, BONE, YELLOW, GOLD, GREEN } = D;
const SK = C.SK, mid = P => { const b = bounds(P); return [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; };
// an open finger, from its outline: 31 points up one side, the round of the tip, 31 down the other
const finger = (n, back) => { const P = n.P, m = i => [(P[i][0] + P[68 - i][0]) / 2, (P[i][1] + P[68 - i][1]) / 2, Math.hypot(P[i][0] - P[68 - i][0], P[i][1] - P[68 - i][1]) / 2], S = [0, 5, 10, 15, 20, 25, 30].map(m), tip = [P[34][0], P[34][1], S[6][2] * .8];
  const fold = (i, k, a, b) => { const p = P[i], q = P[68 - i], c = m(i), d = m(i + 3), l = Math.hypot(d[0] - c[0], d[1] - c[1]) || 1, x = (d[0] - c[0]) / l * c[2] * k, y = (d[1] - c[1]) / l * c[2] * k; return [[mix(p[0], q[0], a), mix(p[1], q[1], a)], [c[0] + x, c[1] + y], [mix(p[0], q[0], b), mix(p[1], q[1], b)]]; }, L = { a: .4, b: .3, belly: .5, shade: .7, wax: .6 };
  return lamp(P, SKIN, { raw: 1, w: 10, fade: n.fade, turn: .8, edge: .75, join: [[S[0], S[0][2] * 1.05, SKIN.mid]], mesh: { spine: [...S, tip], step: 30, cols: 2, bend: .3 }, bulbs: [[...S[1].slice(0, 2), 30, .5], [...S[3].slice(0, 2), 40, .95], [...tip.slice(0, 2), 34, 1]], dye: [[[...S[2].slice(0, 2), 16], VERM.mid, 6, .8], [[...S[4].slice(0, 2), 14], VERM.mid, 6, .8]], ink: back ? [[fold(9, -.35, .2, .8), 6.5, L], [fold(12, .2, .28, .72), 5, L], [fold(20, -.3, .2, .8), 6, L]] : [[fold(10, .3, .08, .92), 6.5, L], [fold(20, .25, .1, .9), 6, L]] }); };
const nail = n => bead(n.P, BONE, { raw: 1, w: 5, bulbs: [[...mid(n.P), 16, 1]], turn: .5 });
const knob = (n, lines) => { const c = mid(n.P); return lamp(n.P, SKIN, { raw: 1, w: 10, turn: .8, edge: .7, mesh: { step: 32, cols: 2, bend: .2 }, bulbs: [[c[0], c[1], 52, 1]], ink: lines }); };
// f: the frame of the hand (goriki-hands.js)
const draw = (name, f, kind) => { const q = L => on(f, L), back = kind !== 'openIn' && kind !== 'fistIn', E = { a: .15, b: .05 };
  const palm = { openIn: [[q([[10, -106], [-2, -62], [12, -26], [50, -6]]), 11, { ...E, shade: 1 }], [q([[-76, -20], [-30, -8], [20, -14], [62, -24]]), 9, { ...E, shade: -1 }], [q([[-62, 6], [-20, 14], [32, 9]]), 7, { ...E, shade: 1 }]] }[kind] || [[q([[8, -88], [26, -40], [46, 4]]), 8, { ...E, shade: 1 }], [q([[-6, -84], [-2, -34], [8, 8]]), 8, { ...E, shade: 1 }], [q([[-20, -82], [-32, -34], [-38, 6]]), 8, { ...E, shade: 1 }], [q([[56, -92], [74, -60], [84, -26]]), 7, { ...E, shade: -1 }]];
  const fistW = [[70, 50, -34], [23, 50, -40], [-24, 48, -36], [-67, 42, -26]]; let k = -1;
  return FORMS[name].map((n, i) => { if (n.M !== SK) return nail(n); if (n.P.length === 69) return finger(n, back);
    if (kind === 'fistIn' && n.P.length === 55) { const [a, b, t] = fistW[3 - (++k)] && [...fistW].reverse()[k] || fistW[0], r = b / 2; return knob(n, [[q([[a + r * .7, t + 50], [a, t + 56], [a - r * .8, t + 48]]), 6.5, { a: .5, b: .4, shade: .8 }]]); }
    if (n.P.length === 40) return knob(n);
    if (kind === 'fistIn' && n.P.length === 78) return lamp(n.P, SKIN, { raw: 1, w: 11, turn: .8, edge: .7, mesh: { step: 36, cols: 2, bend: .2 }, bulbs: [[...q([[40, -68]])[0], 50, 1], [...q([[-34, -6]])[0], 36, .9]], ink: [[q([[10, -78], [18, -56], [10, -36]]), 7, { shade: .8 }], [q([[24, -82], [32, -62]]), 5.5, { shade: .6 }]] });
    if (n.P.length === 48) return knob(n, [[q([[96, -6], [110, -11], [124, -7]]), 6, { shade: .6, a: .5, b: .4 }]]);
    return lamp(n.P, SKIN, { raw: 1, w: 12, turn: .7, edge: .85, mesh: { dir: [f(0, -130), f(0, 40)], step: 44, cols: 4, bend: .14 }, bulbs: [[...f(10, -46), 92, 1]], dye: [[[...f(-70, -40), 40], VERM.mid, 26, .8]], join: /^(open|rest)/.test(kind) ? [[-58, 26, 42], [-18, 34, 44], [26, 34, 44], [66, 22, 42], [66, -58, 40]].map(([a, b, r]) => [f(a, b), r, SKIN.mid]) : [], ink: kind === 'fistIn' ? [[q([[-6, -114], [-24, -84], [-26, -52]]), 9, { ...E }], [q([[-54, -98], [-76, -66], [-86, -40]]), 8, { ...E }]] : palm }); }).join('')
    // the web between two fingers
    + (kind === 'fistIn' || kind === 'fistOut' ? '' : F([[-45, 34], [5, 42], [52, 34]].map(([x, y]) => sumi(q([[x + 2, y - 30], [x, y - 4], [x - 1, y + 14]]), 10, { a: .05, b: .7, belly: .8 })).join(''), SUMI)); };
// a foot in its straw sandal
const foot = (name, [x, y]) => { const P = L => L.map(p => [x + p[0], y + p[1]]), L = FORMS[name];
  return L.map((n, i) => { if (n.rope) return twist(n.rope, n.r, [YELLOW, GOLD], { w: 7 }); const c = mid(n.P);
    if (i === 0) { const b = bounds(n.P); return lamp(n.P, GREEN, { raw: 1, w: 9, rim: 0, mesh: { dir: 0, step: 26, cols: 1, bend: 0 }, bulbs: [[c[0] - 60, c[1], 90, 1], [c[0] + 80, c[1], 90, .8]], dye: [[[b[0] + 20, c[1], 40], YELLOW.mid, 16, .9]] }); }
    if (i === 1) return lamp(n.P, SKIN, { raw: 1, w: 12, fade: n.fade, turn: .7, mesh: { dir: 0, step: 48, cols: 3, bend: .1 }, bulbs: [[x - 60, y + 24, 84, 1], [x + 30, y + 10, 60, .7]], dye: [[[x + 60, y + 44, 30], VERM.mid, 16, .9]], ink: [[P([[14, -10], [32, -16], [46, -4], [46, 16]]), 9, { shade: 1 }], [P([[-52, 22], [-86, 34], [-120, 42]]), 8, { a: .1, shade: 1 }], [P([[-36, 34], [-64, 46], [-94, 52]]), 7, { a: .1, shade: 1 }]] });
    return n.M === SK ? bead(n.P, SKIN, { raw: 1, w: 8, turn: .8, bulbs: [[c[0] - 4, c[1] - 4, 26, 1]] }) : bead(n.P, BONE, { raw: 1, w: 3.6, turn: 0, bulbs: [[...c, 12, 1]] }); }).join(''); };
module.exports = { draw, foot };
