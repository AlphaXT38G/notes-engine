// Tick in pixel art: arms, legs, shoes. A limb turns with his poses and its pixels are laid again on the grid, so what matters
// in it is two pixels wide; at his elbows and knees a ball of brass shows between two pieces of cloth.
const { bitmap, K, disc, line, inv } = require('./tick-art-kit.js'), { limb, mul, tr, on, cap, blade } = K;
const { RIG } = require('./tick-front34.js'), rect = n => RIG.pieces[n].rect, J = RIG.joints, P = {}, len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const ball = (p, c, r = 19) => p.area(disc(...c, r), (x, y) => { const v = ((c[0] - x) * .64 + (c[1] - y) * .77) / r; return v > .32 ? 'x' : v > -.3 ? 'w' : 'v'; });
// ---------- arms. far: the arm at the back, a tone lower
for (const [k, [a, e, w], r] of [['S', J.sword, 32], ['N', J.near, 37]]) { const l = len(a, e), s = len(e, w), U = limb(a, e), F = limb(e, w);
  const p = bitmap(rect('upper' + k)), hi = k === 'S' ? 'd' : 'c';
  p.limb(U, [[-r, 4], [-r * .7, r * .7], [-r * .3, r * .95], [0, r], [60, r - 3], [120, 26], [l, 19], [l + 8, 15]], (t, u) => {
    // the shoulder catches the light; a fold over the elbow
    if (u > l - 52 && u < l - 38 && t > -.6 && t < .5) return 'a';
    if (t > .5 && u < 96) return hi; if (t > .1) return 'c'; if (t > -.42) return 'b'; if (t < -.62 && u > 30) return 'c'; return 'a'; });
  P['upper' + k] = p.edge([[...e, 20]]).tidy();
  const q = bitmap(rect('fore' + k));
  q.limb(F, [[8, 17], [40, 23], [96, 29], [136, 37]], (t, u) => u > 100 ? (t > .24 ? 'd' : t > -.5 ? 'c' : 'b') : t > .2 ? 'c' : t > -.4 ? 'b' : t < -.62 ? 'c' : 'a')
    .limb(F, [[96, 29], [104, 31]], () => 'a').limb(F, [[138, 31], [s + 6, 30]], (t, u) => u < 148 || t < -.3 ? 'g' : 'h').edge([[...w, 22]]);
  ball(q, e); q.edge([[...w, 22], [...on(F, [22, 0]), 14]]); const b = on(F, [120, -10]).map(v => Math.floor(v / 10)); for (const [x, y, c] of [[0, 0, 'x'], [1, 0, 'w'], [0, 1, 'w'], [1, 1, 'v']]) q.set(b[0] + x, b[1] + y, c); P['fore' + k] = q; }
// ---------- legs: striped trousers, a brass knee, white spats with their buttons
for (const [k, r] of [['L', 33], ['R', 31]]) { const [h, n, a] = J[k], l = len(h, n), s = len(n, a), T = limb(h, n), S = limb(n, a), far = k === 'R';
  const cloth = t => t > .76 ? (far ? 'z' : 'Z') : t > .4 ? (far ? 'Z' : 'd') : t > .06 ? 'Z' : t > -.2 ? 'z' : t > -.5 ? (far ? 'z' : 'Z') : t > -.74 ? 'z' : far ? 'b' : 'c';
  P['thigh' + k] = bitmap(rect('thigh' + k)).limb(T, [[-r, 6], [-r * .6, r * .8], [0, r], [70, r + 3], [150, 31], [l - 12, 20], [l + 8, 17]], cloth).edge([[...n, 18]]).tidy(); // the hips hide the top of its round end; folded, it is his seat
  const p = bitmap(rect('shin' + k)); p.limb(S, [[[8, 17], [50, 24], [100, 21], [170, 25]], [[8, 17], [54, 28], [110, 22], [170, 26]]], cloth)
    .limb(S, [[158, 25], [172, 27]], t => t > .3 ? 'Z' : 'z').limb(S, [[[176, 17], [210, 15], [s, 26], [s + 12, 26]], [[176, 19], [210, 16], [s, 24], [s + 12, 24]]], (t, u) => u < 184 ? 'g' : t > -.05 ? 'i' : t > -.6 ? 'h' : 'g').edge([[...a, 24]]);
  ball(p, n, 20); p.edge([[...a, 24], [...on(S, [24, 0]), 15]]);
  for (const u of [198, 220, 242]) { const q = on(S, [u, -8]).map(v => Math.floor(v / 10)); p.set(...q, 'u'); } P['shin' + k] = p; }
// ---------- pointed shoes of red leather under white spats, placed by hand; on his toes the point turns up
const SHOE = { '': [31, 140, [
  '...............iiihg..',
  '..............fiiihggk',
  '.............fiiiihggk',
  '...........qfiiiiihhgk',
  '.qq.....qqqsiiiiiihhgk',
  'qstqqqqqstsssiiiiihhgk',
  'qsttttttsssrrfiiihhgqk',
  '.qssssssrrrrrk.fqrrrk.',
  '..kkkkkkkkkkk...kkkkk.',
]], Toe: [34, 140, [
  '.qq.........iiihg..',
  'qstq.......fiiihggk',
  'qsttq.....fiiiihggk',
  '.qsttqq.qfiiiiihhgk',
  '.qssttsqqsiiiiihhgk',
  '..qsssttsssiiiihhgk',
  '...qssssssrfiiihgqk',
  '....qrrrrrrk.fqrrk.',
  '.....kkkkkk...kkkk.',
]] };
for (const t in SHOE) { const [i, j, rows] = SHOE[t], n = t ? 'Toe' : ''; P['footL' + n] = bitmap(rect('footL' + n)).map(i, j, rows);
  P['footR' + n] = bitmap(rect('footR' + n)).map(i + Math.round((J.R[2][0] - J.L[2][0]) / 10), j, rows).swap({ t: 's', s: 'r', r: 'r' }); }
module.exports = { P, ball };
