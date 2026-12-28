// Tick in pixel art: the coat, the waistcoat, the hips, the tails that end in a clock's hands, the key in his back.
const { bitmap, K, disc, ring } = require('./tick-art-kit.js'), { mul, tr, ro, limb, wheel, cap } = K;
const { RIG } = require('./tick-front34.js'), rect = n => RIG.pieces[n].rect, P = {};
// where the light is, and brass in it: v from -1 (turned away) to 1
const L = [-.64, -.77], brass = v => v > .5 ? 'x' : v > -.15 ? 'w' : v > -.62 ? 'v' : 'u';
// a round bar bent in a ring: lit outside on one side, inside on the other
const torus = (x, y, r, R, l = L) => (u, v) => { const q = Math.hypot(u - x, v - y) || 1; return ((u - x) * l[0] + (v - y) * l[1]) / q * (q - (r + R) / 2) / ((R - r) / 2) * .9 + .1; };
P.chest = bitmap(rect('chest')).map(44, 57, [
//          1         2
//01234567890123456789012345
 '...........llllllllk......',
 '..........llllllllhhk.....',
 '.........llllllhhiihk.....',
 '........fllhhiiiihhgkk....',
 '......fhiihiihhqqgkbbbbk..',
 '....qqiiiihhiqstqgkbbbbbbk',
 '...qssqiihhqsttsrqdkbbbbak',
 '...qtssqhhqsttssrqdckbbbck',
 '...qtsssqqsstsssrqdcckbbck',
 '..kqssrqtsqrsssrrqdcxwkbck',
 '..kqsrrqsrqrrsrrrqdwkwvbck',
 '..kqsrrrqqrrrrrrrqdwwvvack',
 '.bdkqrrqiihqrrrrqddcvvkck.',
 '.bddkqqiiwhgqrrqdddckkack.',
 '.kbddkiiihhhgqqdddcckaack.',
 '..kbddkiihhhggkddcckaack..',
 '...kbddkiwhhgkddcckbaak...',
 '....kbddkihhgkddckbaak....',
 '.....kbddkihkddckbaak.....',
 '......kbcdkkddckbak.......',
 '.......kbbcddckbak........',
 '.........kkkkkkkk.........',
]);
P.belly = bitmap(rect('belly')).map(49, 72, [
 '....qrrrrq....',
 '..krssrrrrqk..',
 '.krssrrrrrqqk.',
 '.krssrrrrrrqk.',
 'krsssrrrrrrrqk',
 'krsssrrrrrrrqk',
 'krstsxwrrrrrqk',
 'krstswvrrrrxqk',
 'krsswwrrrrwqqk',
 '.krsrrxwwxqqk.',
 '.krssxwrrrrqk.',
 '..krswvrrrqk..',
 '...kkqkkkkk...',
]);
P.hips = bitmap(rect('hips')).map(46, 79, [
//01234567890123456789
 '..kZZzZzZzZzzZzzk...',
 '..kZZzZzZzZzzZzzzk..',
 '..kZZzZzZzZzzZzzzk..',
 '.kZZZzZzZzZzzZzzzak.',
 '.kZdZzZzZzZzzZzzzzak',
 '.kZdZzZzZzZzzZzzzzak',
 'kZddZzZzZkZZzZzzzzak',
 'kZddZzZzZkZZzZzzzzk.',
 'kZdZZzZzkkZZzZzzzzk.',
 '.kZdZzZzkZZZzzZzk...',
]);
// ---------- the tails: two links of cloth lined with burgundy, riveted, and a clock's hand
for (const [n, W, low] of [['tailA', [26, 30, 23], 0], ['tailB', [24, 28, 21], 1]]) { const c = RIG.chains[n].pts;
  for (let i = 0; i < 3; i++) { const a = c[i], b = c[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), M = limb(a, b), w = W[i], v = W[i + 1], p = bitmap(rect(n + (i + 1)));
    const cloth = (t, u) => t < -.55 ? (u > l * .3 ? 'd' : 'c') : t < -.1 ? 'c' : t < .3 ? 'b' : t < .62 ? 'a' : 'r';
    if (i < 2) { p.area(disc(...a, w), 'b').limb(M, [[-w, 6], [-w * .6, w * .8], [0, w], [l * .5, w + 3], [l, v]], cloth).limb(M, [[l, v], [l + v * .6, v * .75], [l + v * .9, v * .3]], cloth).edge([[...a, i ? 0 : w + 14]]);
      const at = K.on(M, [l, 0]); p.on(disc(...at, 13), 'v').on(disc(at[0] - 3, at[1] - 3, 9), 'w'); const q = [Math.floor(at[0] / 10), Math.floor(at[1] / 10)]; p.set(q[0] - 1, q[1] - 1, 'x'); }
    else { const r = l * .5, q = K.on(M, [r, 0]);
      p.area(disc(...a, w - 2), 'w').limb(M, [[-w, 4], [-w * .5, w * .8], [0, w - 2], [26, w - 7], [r - 8, 8], [r + 30, 9], [l * .86, 4.5], [l + 4, 4.5]], t => t < -.2 ? 'x' : t < .5 ? 'w' : 'v');
      p.area(disc(...q, 21), (x, y) => brass(torus(...q, 7, 21)(x, y))).edge().on(disc(...q, 8), 'k'); }
    P[n + (i + 1)] = p; } }
// ---------- the key that winds him up, three pictures of its turn
{ const M = mul(tr(676, 716), ro(-24 * Math.PI / 180)), at = (x, y) => K.on(M, [x, y]), g = at(50, 0);
  const gear = p => { p.limb(M, [[0, 8], [112, 8]], t => t < -.1 ? 'x' : t < .5 ? 'w' : 'v').area(wheel(50, 0, 27, 37, 8, .2), (x, y) => brass(((x - g[0]) * L[0] + (y - g[1]) * L[1]) / 34 + .1), M).area(disc(...g, 17), (x, y) => (x - g[0]) * L[0] + (y - g[1]) * L[1] > 0 ? 'u' : 'v').area(disc(...g, 9), 'x'); };
  [1, .56, .1].forEach((q, i) => { const p = bitmap(rect('wind' + i)); gear(p);
    if (i < 2) { const wing = s => { const c = at(156, s * 68 * q), Q = [Math.cos(-24 * Math.PI / 180), Math.sin(-24 * Math.PI / 180)];
        // in the frame of the key a wing is a ring, flattened as it turns
        const f = (x, y) => { const [u, v] = K.on(require('./tick-art-kit.js').inv(M), [x, y]); return [(u - 156), (v - s * 68 * q) / q]; }, hole = i ? 21 : 24;
        p.area((x, y) => { const [u, v] = f(x, y), d = Math.hypot(u, v); return d <= 48; }, (x, y) => { const [u, v] = f(x, y), d = Math.hypot(u, v) || 1, n = (u / d * (L[0] * Q[0] + L[1] * Q[1]) + v / d * (-L[0] * Q[1] + L[1] * Q[0])) * (d - 36) / 12; return brass(n + .1); });
        p.area((x, y) => { const [u, v] = f(x, y); return Math.hypot(u, v) < hole; }, '_'); };
      p.limb(M, [[112, 10], [126, 28 * q + 6], [186, 28 * q + 6], [190, 24 * q]], (t, u) => t < -.3 ? 'w' : u > 176 ? 'u' : 'v'); wing(1); wing(-1); p.edge(); }
    else { p.limb(M, [[106, 10], [120, 12], [196, 12], [202, 8]], t => t < -.1 ? 'x' : t < .5 ? 'w' : 'v').edge(); }
    P['wind' + i] = p; });
  P.windOff = bitmap(rect('windOff')).limb(M, [[2, 12], [28, 12]], t => t < 0 ? 'w' : 'u').edge(); }
module.exports = { P, L, brass, torus };
