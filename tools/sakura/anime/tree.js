// The great cherry tree of the sakura screen: its trunk, its boughs over the whole top of the window, its
// blossoms one by one; and every picture of the right side, with the knoll and the duel's ground (knoll.js).
//   layers(night) -> tree, tree-veins (night: light running up the bark), blossoms (day: a mask of the
//   blossoms, which the wind moves), knoll, grass (day: a mask of the grass), ground (night: the duel's)
// Coordinates: those of the first sketch, x 0 to 1200, y 0 to 675. The site shows more of the tree
// (x -244 to 1229, y -168 to 600): what the sketch showed keeps its own random numbers and does not
// change; the rest (MORE, the end of the trunk) grows around it with numbers of its own.
const { rnd, n, borne: clamp, mix, sm, bruit: noise, souple: closed, lisse: open, chemin: path, corps: ribbon, trait: stroke, contour: outline, cel, F: fill, fleur: flower, ROSE } = require('./ink');
const K = require('./knoll');

// ── Colours: by day a low warm sun, by night the moon, both from the left ──
const DAY = {
  wood: { c: '#8b5a50', cj: '#c98f6b', co: '#523049', cn: '#33193a', t: '#30163a', cl: '#ffd98c' },
  limb: '#6b4354', bough: '#7d4e4d', canopy: '#3b1c44', root: '#a5715c', lip: '#dba079', lipDark: '#7a4a5c', rim: 5.5,
  knot: { rim: '#e8b98a', dark: '#3f2342', lit: '#6b4354', mid: '#4c2a48', edge: '#8a5a62' },
  stalk: '#8a4a55', stalkBack: '#6b3558',
  bloom: ROSE, back: { b: '#e48fbe', l: '#d778ae', m: '#c9659f', o: '#a84a8b', n: '#8a3a7c', p: '#7a3272', t: '#6d2862', c: '#8a2564', or: '#e2a06a' },
  bud: { c: '#f07fb0', cj: '#ffb0cf', co: '#c04a8c', t: ROSE.t }, cup: '#a5355f', cupLine: '#5a1f3f',
};
const NIGHT = {
  wood: { c: '#54407c', cj: '#9a8fd2', co: '#2e2460', cn: '#1b1446', t: '#130b34', cl: '#c6ccff' },
  lamp: [[1.25, '#6a3c74', .75], [.78, '#9c5674', .8], [.44, '#d98a70', .8]],  // the lantern's light on the bark: size, colour, strength
  limb: '#3b2f69', bough: '#4e3c78', canopy: '#140f3c', root: '#7467ae', lip: '#a79fe0', lipDark: '#43387c', rim: 6.5,
  knot: { rim: '#b9b6f2', dark: '#1d174c', lit: '#43387c', mid: '#2a2258', edge: '#665ca6' },
  stalk: '#6a4b86', stalkBack: '#3f2f68',
  bloom: { b: '#fff1f8', l: '#f7cde8', m: '#e3a8d8', o: '#ab69a8', n: '#74458e', p: '#5c3082', t: '#2c1350', c: '#c4409a', or: '#ffe0a0' },
  half: { b: '#dba6d8', l: '#c287c8', m: '#a56cb4', o: '#724592', n: '#50307c', p: '#432a70', t: '#22103f', c: '#8e2f86', or: '#e6b880' },
  back: { b: '#8d6ab6', l: '#7a58a6', m: '#654694', o: '#4a347c', n: '#392868', p: '#33235e', t: '#1c0f3c', c: '#5e2874', or: '#a98676' },
  warm: { b: '#fff6d6', l: '#ffe0b8', m: '#ffbe9c', o: '#ec7f7c', n: '#b04c7c', p: '#8a3a70', t: '#521c44', c: '#d8406a', or: '#fff2b8' },
  glow: { b: '#ffe2dc', l: '#f8c2cc', m: '#e49abe', o: '#ae5c9c', n: '#7a3f8c', p: '#5f3078', t: '#3a1450', c: '#c23c86', or: '#ffe6a8' },
  bud: { c: '#a06ab8', cj: '#d8a8e0', co: '#6e4498', t: '#2a1450' }, cup: '#6a2a6e', cupLine: '#2f1044',
};

// ── The trunk ──
// Its two edges, from the ground up, then what the sketch cut: it narrows and goes out of the top
const EDGE = {
  l: open([[992, 492], [1026, 462], [1054, 426], [1070, 376], [1063, 326], [1048, 286], [1040, 250], [1027, 214], [1015, 178], [1016, 140], [1004, 104], [982, 74], [950, 45], [917, 14], [884, -20]], 10),
  r: open([[1350, 500], [1290, 440], [1262, 376], [1252, 326], [1248, 288], [1240, 250], [1234, 214], [1222, 178], [1208, 142], [1190, 108], [1172, 80], [1158, 50], [1146, 14], [1134, -20], [1130, -30]], 10),
};
const LAST = EDGE.l.length - 1, UP = {
  l: EDGE.l.concat(open([[884, -20], [866, -46], [862, -74], [874, -104], [892, -140], [904, -190]], 8).slice(1)),
  r: EDGE.r.concat(open([[1130, -30], [1118, -58], [1098, -88], [1078, -120], [1066, -154], [1058, -190]], 8).slice(1)),
};
const TOP = (UP.l.length - 1) / LAST;  // how far u goes: 1 where the sketch stopped
const along = (Q, t) => { const u = Math.max(0, t) * LAST, i = Math.min(Q.length - 2, u | 0), f = Math.min(1, u - i); return [mix(Q[i][0], Q[i + 1][0], f), mix(Q[i][1], Q[i + 1][1], f)]; };
const KNOTS = [[1100, 268, 17], [1156, 150, 13], [1048, 78, 10], [1152, 372, 14]], bark = noise(51);
// a point of the bark: u up the trunk, v across it (0 the left edge, 1 the right one); the grain goes round the knots
const at = (u, v) => { const A = along(UP.l, u), B = along(UP.r, u), l = Math.hypot(B[0] - A[0], B[1] - A[1]), e = (bark(u * 9, v * 4) - .5) * 12 * Math.min(1, Math.abs(v) * 7); let p = [mix(A[0], B[0], v) + (B[0] - A[0]) / l * e, mix(A[1], B[1], v) + (B[1] - A[1]) / l * e]; for (const [a, b, r] of KNOTS) { const dx = p[0] - a, dy = p[1] - b, d = Math.hypot(dx, dy) || .01, k = Math.sqrt(d * d + r * r * .9 * Math.exp(-d / (r * 2.6))) / d; p = [a + dx * k, b + dy * k]; } return p; };
const puff = (x, y, rx, ry, g, lo, hi, am) => {
  const b = noise(g), C = [], r = rnd(g + 1); for (let i = 0; i <= 72; i++) { const a = -i / 72 * 6.2832 + g, q = .92 + (b(Math.cos(a) * 1.5 + 4, Math.sin(a) * 1.5 + 4) - .5) * .4; C.push([x + Math.cos(a) * rx * q, y + Math.sin(a) * ry * q]); }
  C.reverse(); const Q = [C[0]]; let k = 0, d = 0, goal = mix(lo, hi, r());
  for (let i = 1; i < C.length; i++) { d += Math.hypot(C[i][0] - C[i - 1][0], C[i][1] - C[i - 1][1]); if (d > goal || i === C.length - 1) { const a = C[k], b = C[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (b[1] - a[1]) / (l || 1), ny = -(b[0] - a[0]) / (l || 1), h = l * am * (.75 + r() * .5), z = .36 + r() * .28; for (let j = 1; j <= 7; j++) { const t = j / 7, e = Math.pow(Math.sin(Math.PI * Math.pow(t, Math.log(.5) / Math.log(z))), .8); Q.push([mix(a[0], b[0], t) + nx * h * e, mix(a[1], b[1], t) + ny * h * e]); } k = i; d = 0; goal = mix(lo, hi, r()); } }
  return Q;
};
const FOOT = open([[1262, 590], [1214, 548], [1180, 538], [1158, 536], [1150, 520], [1140, 498], [1128, 492], [1112, 504], [1094, 522], [1068, 534], [1050, 536], [1062, 520], [1074, 500], [1070, 488], [1056, 487], [1036, 494], [1012, 503], [988, 506]], 5);
const silhouette = () => { const A = [], B = []; for (let i = 0; i / 89 <= TOP; i++) A.push(at(i / 89, 0)); for (let i = 0; i / 59 <= TOP; i++) B.push(at(i / 59, 1)); return A.concat(B.reverse(), FOOT); };
const trunk = C => {
  const W = C.wood, r = rnd(61), q = rnd(161), sil = silhouette();
  // the edge of a shade: long pointed teeth running down along the bark
  const teeth = (v0, am, m, v1) => {
    const L = [], tooth = (i, r) => { const u = i / m, z = v0 + (bark(u * 5, v0 * 30) - .5) * .12; L.push([...at(u + .5 / m, z + am * (.2 + r() * .5)), 0], ...(i ? [[...at(Math.max(.06, u - (.9 + r() * 1.6) / m), z - am * (.6 + r() * .9)), 1]] : []), [...at(u + .62 / m, z - am * .1), 0]); };
    for (let i = 0; i <= m; i++) tooth(i, r); for (let i = m + 1; i / m < TOP; i++) tooth(i, q);
    return path(closed(L.concat([...Array(18)].map((_, i) => [...at(TOP * (1 - i / 17), v1), 0])), 4));
  };
  const lit = teeth(.115, .05, 13, -.1), shade = teeth(.42, .085, 12, 1.1), deep = teeth(.68, .08, 11, 1.1);
  // the long lines of the bark, thick in their middle, with a light lip on their right where the light reaches
  let li = '', lc = '', lo = ''; const line = (r, u, i) => { const v = .05 + Math.pow(r(), .9) * .82; u = u(); const l = .07 + r() * .2, d = (r() - .5) * .06, w = (2.4 + r() * 5.5) * (v < .2 ? .7 : 1), P = [0, .25, .5, .75, 1].map((t, j) => [...at(u + l * t, v + d * t + Math.sin(t * 5 + i) * .008), [.1, .8, 1, .6, .05][j]]); if (P[0][0] > 1230) return; li += stroke(P, w, { a: .1, b: .02 }); (v < .42 ? (lc += stroke(P.map(p => [p[0] + w * .55 + .5, p[1] + .5, p[2]]), w * .5 + .8)) : (lo += stroke(P.map(p => [p[0] + w * .6 + .5, p[1] + .5, p[2]]), w * .42 + .7))); };
  for (let i = 0; i < 46; i++) line(r, () => r() * .92, i); for (let i = 0; i < 14; i++) line(q, () => mix(.94, TOP - .1, q()), i);
  // the lenticels of a cherry tree: short strokes across the bark, in groups
  let le = ''; for (let i = 0; i < 26; i++) { const v = .06 + r() * .55, u = .08 + r() * .85, k = 2 + r() * 3 | 0; for (let q = 0; q < k; q++) { const A = at(Math.min(1, u + q * .013), v + q * .006), B = at(Math.min(1, u + q * .013), v + q * .006 + .03 + r() * .03); if (Math.abs(B[1] - A[1]) > 12) continue; le += stroke([A, [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + 1.4], B], 1.7, { a: .4, b: .2 }); } }
  const Q = C.knot, knots = KNOTS.map(([x, y, R], i) => { const ring = (q, e = .72, d = 0) => closed([...Array(9)].map((_, k) => { const z = k / 9 * 6.283, f = q * (1 + (bark(Math.cos(z) + 3, Math.sin(z) + i * 5) - .5) * .35); return [x + d + Math.cos(z) * f * e, y + Math.sin(z) * f]; }), 4), s = x > 1130; return fill(path(ring(R * .98)), s ? Q.dark : W.co) + fill(path(ring(R * .84, .72, -1.2)), s ? Q.lit : W.cj) + fill(path(ring(R * .68, .72, .4)), s ? Q.mid : W.c) + fill(path(ring(R * .42, .66, .6)), W.cn) + fill(stroke(ring(R * .56).slice(20, 34), 1.6), s ? Q.edge : Q.rim) + fill(outline(ring(R * .98), 1.8, { min: .3 }), W.t); }).join('');
  // the shade of the crown on the top of the trunk
  const under = []; for (let i = 0; i <= 16; i++) { const v = i / 16 * 1.15 - .06; under.push([...at(.70 + .05 * Math.sin(i * 1.9) + (i % 2 ? .035 : -.02), v), 0]); } const canopy = path(closed(under.concat([[1300, -210], [800, -210]]), 4));
  // the roots: their shades, their light, their lines
  const S = L => path(closed(L, 5)), rootShade = S([[1158, 300, 1], [1146, 352], [1130, 396], [1136, 416, 1], [1120, 446], [1112, 474], [1096, 506], [1060, 538, 1], [1100, 548], [1290, 604, 1], [1290, 170, 1]]) + S([[1072, 420, 1], [1062, 462], [1040, 485], [1004, 500, 1], [984, 512, 1], [1060, 502], [1078, 496, 1], [1080, 466]]);
  const rootDeep = S([[1192, 330, 1], [1176, 390], [1156, 440], [1160, 462, 1], [1150, 486], [1146, 504, 1], [1160, 540], [1200, 562, 1], [1290, 604, 1], [1290, 200, 1]]) + S([[1080, 430, 1], [1077, 470], [1068, 494], [1080, 502, 1], [1087, 472]]) + S([[1130, 400, 1], [1127, 462], [1120, 494], [1132, 500, 1], [1137, 464]]);
  const rootLit = S([[1096, 410, 1], [1088, 470], [1076, 504], [1052, 536, 1], [1072, 526], [1090, 504], [1100, 470]]) + S([[1052, 420, 1], [1034, 456], [1008, 484], [986, 507, 1], [1016, 494], [1040, 474], [1056, 450]]);
  const rootLines = [[[1098, 400], [1096, 450], [1084, 494], [1064, 524]], [[1046, 450], [1030, 474], [1008, 492]], [[1164, 420], [1163, 480], [1174, 526]], [[1190, 420], [1190, 480], [1201, 532]]].map(l => stroke(l, 3)).join('');
  return cel(sil, { ...W, jour: lit, ombre: [shade, rootShade], oo: 1, noir: [deep, rootDeep], on: .9, dessus: fill(S([[1201, 316, 1], [1213, 356], [1205, 398, 1], [1217, 440], [1207, 484, 1], [1220, 516], [1209, 552, 1], [1300, 600, 1], [1300, 190, 1]]), W.cn, .9) + (C.lamp ? C.lamp.map(([k, c, o]) => fill(path(puff(LANTERNS[0][0] + 4, LANTERNS[0][1] + 8, 56 * k, 74 * k, 90 + k * 10, 26, 62, .12)), c, o)).join('') : '') + fill(rootLit, C.root) + fill(rootLines, W.t, .9) + fill(lc, C.lip, .9) + fill(lo, C.lipDark, .85) + fill(li, W.t, .92) + fill(le, W.t, .8) + knots + fill(canopy, C.canopy, .6), lis: C.rim, lo: { lx: -.95, ly: -.1, seuil: .2, dec: .6 }, w: 3 });
};
// the great bough on the right, behind the trunk
const rightLimb = C => cel(closed([[1146, 92], [1164, 54], [1176, 16], [1181, -30], [1186, -90], [1198, -200, 1], [1290, -200, 1], [1282, 40], [1276, 200], [1284, 300, 1], [1226, 260, 1], [1190, 134]], 6), { ...C.wood, c: C.limb, jour: path(closed([[1150, 96, 1], [1166, 56], [1179, 14], [1184, -30], [1188, -90], [1200, -200, 1], [1212, -200, 1], [1201, -90], [1194, -30], [1186, 20], [1176, 60, 1], [1172, 88], [1160, 112, 1]], 4)), ombre: path(closed([[1236, -200, 1], [1222, -110], [1226, -84, 1], [1212, -30], [1204, 20], [1210, 44, 1], [1196, 70], [1204, 90, 1], [1186, 120], [1190, 150, 1], [1240, 300, 1], [1300, 300, 1], [1300, -200, 1]], 4)), traits: [stroke([[1200, -10], [1194, 30], [1184, 70]], 4), stroke([[1190, 40], [1180, 74], [1170, 104]], 3), stroke([[1212, -170], [1206, -110], [1203, -50]], 4), stroke([[1226, 60], [1214, 110], [1216, 170]], 4)], lis: 3, w: 2.6 });

// ── The branches: [x, y, half-width], the sketch's then those around it ──
const BRANCHES = [[[1062, 214, 24], [1034, 160, 21], [998, 116, 15.5], [950, 82, 11.5], [900, 62, 9.2], [850, 58, 7.6], [800, 66, 6.3], [745, 69, 5.2], [690, 58, 4.4], [625, 40, 3.4], [560, 28, 2.5], [496, 22, 1.2]], [[912, 66, 6.6], [868, 88, 5], [828, 106, 3.8], [790, 130, 2.8], [752, 170, 1.5]], [[772, 68, 4.4], [730, 100, 3.3], [700, 140, 2.4], [676, 200, 1.2]], [[690, 58, 3.8], [642, 88, 2.8], [596, 110, 2], [548, 146, 1]], [[960, 88, 5], [962, 112, 3.2], [944, 140, 1.3]], [[828, 106, 3], [836, 136, 2.1], [822, 180, 1]], [[640, 44, 2.6], [600, 8, 1.8], [560, -14, 1.2]], [[880, 60, 4], [846, 24, 2.6], [806, -10, 1.6]], [[966, 92, 5], [930, 40, 3.2], [880, 6, 2], [850, -14, 1.4]],
  [[330, -16, 5.5], [276, 16, 4.4], [232, 44, 3.4], [194, 80, 2.3], [150, 118, 1]], [[232, 44, 2.6], [180, 46, 1.8], [126, 68, .9]], [[110, -16, 4], [66, 16, 2.8], [14, 64, 1.3]], [[432, -16, 3.4], [420, 24, 2.3], [394, 74, 1]], [[420, 20, 2], [446, 44, 1.4], [456, 72, .8]]];
// the great bough the sketch's hanging branches come from: from the fork, over the top, to the far left
const BOUGH = [[960, -14, 42], [905, -54, 35], [840, -84, 28], [760, -99, 22.5], [670, -98, 18], [575, -86, 14.8], [480, -74, 12.4], [390, -71, 10.4], [300, -74, 8.7], [210, -67, 7.1], [120, -50, 5.7], [35, -28, 4.5], [-45, 0, 3.4], [-112, 38, 2.3], [-160, 84, 1.1]];
const BEHIND = [BOUGH, [[1040, -50, 26], [1100, -92, 19], [1160, -118, 14], [1215, -136, 10.5], [1270, -150, 8]]];
const MORE = [
  // up, and out of the top
  [[840, -84, 9], [786, -118, 6], [726, -150, 4], [690, -190, 3]], [[670, -98, 8], [610, -124, 5.4], [556, -158, 3.6], [530, -190, 2.6]], [[480, -74, 7], [430, -104, 4.8], [366, -136, 3.4], [310, -186, 2.4]], [[300, -74, 5.6], [236, -104, 4], [160, -128, 2.8], [96, -160, 1.8], [60, -190, 1]],
  // down to the sketch's branches
  [[424, -72, 8], [374, -50, 6.6], [330, -16, 5.6]], [[524, -80, 6], [470, -56, 4.4], [432, -16, 3.5]], [[194, -64, 6], [148, -46, 5], [110, -16, 4.1]],
  // the far left, thinner and thinner
  [[120, -50, 4.6], [54, -68, 3.6], [-20, -78, 2.8], [-96, -70, 2], [-154, -52, 1.4], [-190, -22, .7]], [[-20, -78, 2.4], [-64, -104, 1.7], [-108, -118, 1.2], [-148, -118, .6]], [[35, -28, 3.6], [0, 8, 2.8], [-26, 52, 2], [-42, 100, .9]], [[-45, 0, 2.8], [-100, 0, 2], [-162, 12, 1.4], [-216, 34, .6]], [[-84, 20, 2], [-96, 62, 1.3], [-112, 104, .7]],
  // before the trunk, and on its right
  [[930, -50, 9], [985, -88, 6.5], [1040, -98, 4.6], [1096, -84, 3.2], [1140, -56, 1.6]], [[985, -88, 5], [1030, -128, 3.6], [1080, -158, 2.4], [1120, -190, 1.6]], [[1194, -70, 8], [1160, -96, 5], [1120, -112, 3.4], [1080, -122, 1.6]], [[1206, -110, 6], [1230, -84, 4], [1254, -56, 2.4]],
  // short ones, hanging into the gaps
  [[760, -99, 6], [716, -66, 4.2], [660, -44, 2.8], [612, -36, 1.2]], [[905, -54, 7], [866, -34, 4.6], [812, -38, 3], [762, -46, 1.4]], [[575, -86, 5], [540, -54, 3.4], [500, -30, 1.6]], [[300, -74, 4.6], [262, -46, 3.2], [212, -28, 1.4]],
];
const branch = (C, P, i, from = 0) => {
  const Q = open(P, 7), m = P.length - 1, w = Q.map((_, k) => { const t = k / (Q.length - 1) * m, j = Math.min(m - 1, t | 0); return mix(P[j][2], P[j + 1][2], t - j) * (.88 + .34 * bark(k * .45, i * 3)) * (from ? mix(.08, 1, sm(0, from, k)) : 1); }), N = Q.map((p, k) => { const a = Q[Math.max(0, k - 1)], b = Q[Math.min(Q.length - 1, k + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = -(b[1] - a[1]) / d, y = (b[0] - a[0]) / d; return y > 0 ? [x, y] : [-x, -y]; }), of = f => Q.map((p, k) => [p[0] + N[k][0] * w[k] * f, p[1] + N[k][1] * w[k] * f]), S = of(1).concat(of(-1).reverse());
  let ti = ''; if (P[0][2] > 4) for (let k = 2; k < Q.length - 4; k += 3) if (w[k] > 2.2) ti += stroke([0, 1, 2, 3].map(z => { const j = Math.min(Q.length - 1, k + z); return [Q[j][0] + N[j][0] * w[j] * (.5 - (k % 5) * .28), Q[j][1] + N[j][1] * w[j] * (.5 - (k % 5) * .28)]; }), 1.5);
  return cel(S, { ...C.wood, c: C.bough, jour: path(of(-1.1).concat(of(-.5).map((p, k) => [p[0], p[1] + (k % 3 - 1) * w[k] * .12]).reverse())), ombre: path(of(1.1).concat(of(.12).map((p, k) => [p[0], p[1] + (k % 4 - 1.5) * w[k] * .14]).reverse())), oo: 1, traits: ti, lis: w[4] > 3 ? 2 : 0, w: P[0][2] > 4 ? 2.2 : 1.5 });
};

// ── The blossoms: clusters hung on the branches by their stalks ──
// o: { step between clusters, R size, tight, back, tone, keep(x, y, R), bud(x, y), skip(branch, x, y), near: blossoms already there }
const clusters = (L, g, o) => {
  const r = rnd(g), Fl = [], Bo = [], St = [];
  L.forEach((P, bi) => {
    const Q = open(P, 9), L = Q.length - 1; let d = 0, goal = o.step * r();
    for (let k = 1; k <= L; k++) {
      d += Math.hypot(Q[k][0] - Q[k - 1][0], Q[k][1] - Q[k - 1][1]); if (d < goal && k < L) continue; if (o.bare && o.bare(bi, Q[k])) { d = 0; continue; } d = 0; goal = o.step * (.6 + r() * .9);
      const end = k === L, b = Q[k], dir = end ? Math.atan2(Q[L][1] - Q[L - 4][1], Q[L][0] - Q[L - 4][0]) : r() < .72 ? 1.57 + (r() - .5) * 1.5 : -1.57 + (r() - .5) * 1.7, m = 3 + (r() * 3 | 0) + (end ? 1 : 0), K = [b[0] + Math.cos(dir) * 4, b[1] + Math.sin(dir) * 4]; if (o.skip && o.skip(b)) continue;
      for (let i = 0; i < m; i++) { const a = dir + (i / (m - 1) - .5) * (end ? 3.6 : 2.5) + (r() - .5) * .3, R = o.R * (.78 + r() * r() * .75); for (let e = 0; e < 5; e++) { const l = R * (1.05 + e * .28 + r() * .5), x = K[0] + Math.cos(a) * l * 1.08, y = K[1] + Math.sin(a) * l + R * .12; if (!o.keep(x, y, R)) continue; if (Fl.some(f => Math.hypot(f[0] - x, f[1] - y) < (f[2] + R) * o.tight) || (o.near || []).some(f => Math.hypot(f[0] - x, f[1] - y) < (f[2] + R) * o.tight)) continue; const ti = .25 + r() * .85; Fl.push([x, y, R, { ax: -Math.sin(a) * ti + (r() - .5) * .3, ay: Math.cos(a) * ti + (r() - .5) * .3, rot: r() * 6.28, coupe: .2 + r() * .34, dos: !o.back && r() < .09, ton: clamp(-.16 + (x - b[0]) / 90 + (y - b[1]) / 130 + (r() - .5) * .22, -.3, .5) + (o.tone || 0), g: Fl.length + g }, x - b[0], y - b[1]]); St.push([[...K], [mix(K[0], x, .5) + (r() - .5) * 3, mix(K[1], y, .5) - 2], [x, y]]); break; } }
      if (!o.back) for (let i = 0; i < (end ? 3 : r() < .7 ? 2 : 0); i++) { const a = dir + (r() - .5) * 1.7, l = o.R * (1.9 + r() * .9), x = K[0] + Math.cos(a) * l, y = K[1] + Math.sin(a) * l + 3; if (Fl.some(f => Math.hypot(f[0] - x, f[1] - y) < f[2] * .95) || !o.bud(x, y)) continue; Bo.push([x, y, Math.atan2(y - K[1], x - K[0]) * .6 + .6, o.R * (.5 + r() * .22), K]); }
    }
  });
  return { Fl, Bo, St };
};
// what the sketch showed; nothing over the samurai, nor over the spire of its pagoda (x 288)
const inSketch = { bare: (i, p) => i === 0 && p[0] > 960, skip: b => Math.abs(b[0] - 288) < 26 && b[1] > 20, keep: (x, y, R) => !(y < -R * .8 || y > 238 || x > 872 && x < 1030 && y > 146 - R || Math.abs(x - 288) < 13 + R * .5 && y > 6), bud: (x, y) => !(Math.abs(x - 288) < 18 || x > 872 && y > 136) };
// around it; over the trunk and on its right the crown ends higher, on a broken line
const hem = noise(9), around = { keep: (x, y, R) => y > -190 && x > -240 + R && x < 1250 && R < 22 - sm(-60, -240, x) * 9 && (x < -R * .7 ? y < 134 - sm(-90, -240, x) * 60 : y < -R * .7 && (x < 990 || y < -20 - 46 * hem(x / 34, 3))), bud: (x, y) => x > -226 && (x < -14 ? y < 150 : y < -14 && (x < 990 || y < -30)) };
let crown;
const blossoms = () => {
  if (crown) return crown;
  const all = BRANCHES.concat(MORE, [BOUGH]);
  const A = clusters(BRANCHES, 5, { step: 20, R: 12, tight: .74, back: 1, tone: .1, ...inSketch }), B = clusters(BRANCHES, 23, { step: 21, R: 14.6, tight: .8, ...inSketch });
  const A2 = clusters(all, 6, { step: 20, R: 12, tight: .74, back: 1, tone: .1, ...around, near: A.Fl }), B2 = clusters(all, 24, { step: 20, R: 14.6, tight: .8, ...around, near: B.Fl });
  for (const L of [B, B2]) L.Fl.sort((p, q) => q[3].ton - p[3].ton);
  return crown = { back: [A2, A], front: [B2, B] };
};
const stalks = (L, c, w) => fill(L.map(P => ribbon(open(P, 5).map(p => [...p, w]))).join(''), c);
const bud = (C, [x, y, a, R, K]) => {
  const u = (p, q) => [x + (Math.cos(a) * p - Math.sin(a) * q) * R, y + (Math.sin(a) * p + Math.cos(a) * q) * R], P = closed([[...u(-.4, 0)], u(.1, -.5), u(.8, -.56), [...u(1.6, 0), 1], u(.8, .56), u(.1, .5)], 4), cup = closed([[...u(-.6, -.12)], u(-.1, -.44), [...u(.62, -.42), 1], u(.3, -.06), [...u(.72, .1), 1], u(.2, .3), [...u(.5, .5), 1], u(-.2, .42), u(-.6, .12)], 3);
  return fill(ribbon(open([K, [mix(K[0], x, .5) + 1.5, mix(K[1], y, .5) - 1], u(-.4, 0)], 5).map((p, i, A) => [...p, .75 + .3 * i / A.length])), C.stalk) + cel(P, { ...C.bud, jour: path(closed([[...u(.2, -.5), 1], u(.8, -.5), [...u(1.5, -.04), 1], u(.8, -.14)], 3)), ombre: path(closed([[...u(.1, .5), 1], u(.8, .5), [...u(1.5, .06), 1], u(.8, .2)], 3)), lis: 0, w: 1.1 }) + fill(path(cup), C.cup) + fill(outline(cup, .9), C.cupLine);
};
// the night's blossoms: pale on the side of the moon (the upper left of each branch), plum in the shade of
// the crown, warm around the paper lanterns
const LANTERNS = [[1037, 16, 1.12, -92], [868, 176, .92, 104]];  // x, y of the middle, size, where the cord is tied
const moon = noise(31), lampAt = (x, y) => Math.min(...LANTERNS.map(([a, b, k]) => Math.hypot(x - a, (y - b) * .9) / k));
const tint = (C, [x, y, R, o, dx, dy]) => {
  if (!C.half) return C.bloom;
  const d = lampAt(x, y); if (d < 46) return C.warm; if (d < 78) return C.glow;
  // whole clusters turn from the moon together: the same slow noise for neighbours
  const k = -(dx * .7 + dy * .7) / R * .55 + (moon(x / 46, y / 34) - .5) * 2.1 - sm(620, 1000, x) * .25 + (o.g % 10) / 22;
  return k > -.12 ? C.bloom : C.half;
};
const cool = (C, s) => C.half ? s.replace(/#a5355f/g, '#6a2a6e').replace(/#6b1f45/g, '#2f1044').replace(/#fff0ea/g, '#eadcff').replace(/#a8622f/g, '#6a4470').replace(/#f3e27a/g, '#ffe6a0') : s;
const back = C => cool(C, blossoms().back.map(A => stalks(A.St, C.stalkBack, .7) + A.Fl.map(([x, y, R, o]) => flower(x, y, R, { ...o, C: C.half && lampAt(x, y) < 66 ? C.half : C.back, w: .7 })).join('')).join(''));
const front = C => cool(C, blossoms().front.map(A => stalks(A.St, C.stalk, .85) + A.Bo.map(b => bud(C, b)).join('') + A.Fl.map(f => flower(f[0], f[1], f[2], { ...f[3], w: .95, C: tint(C, f) })).join('')).join(''));

// ── The paper lanterns of the night: ribbed paper, brighter at its heart, a blossom painted on it ──
const lantern = ([x, y, k, y0]) => {
  const P = (a, b) => [x + a * k, y + b * k], body = closed([[...P(-8, -17), 1], P(-12.5, -10), P(-13.8, 0), P(-12.5, 10), [...P(-8, 17), 1], [...P(8, 17), 1], P(12.5, 10), P(13.8, 0), P(12.5, -10), [...P(8, -17), 1]], 6);
  const cap = (b, h, w) => cel(closed([[...P(-w, b), 1], [...P(w, b), 1], [...P(w * .9, b + h), 1], [...P(-w * .9, b + h), 1]], 2), { c: '#4a2140', cj: '#a5607a', co: '#260f33', t: '#1a0a2a', jour: path([P(-w, b), P(-w * .4, b), P(-w * .45, b + h), P(-w, b + h)]), ombre: path([P(w * .35, b), P(w, b), P(w, b + h), P(w * .3, b + h)]), w: 1.1 });
  const ribs = [-13, -9, -5, -1, 3, 7, 11].map(b => { const w = 13.8 * Math.sqrt(1 - (b / 24) ** 2) - .6; return stroke([P(-w, b - .6), P(-w * .5, b + 1), P(0, b + 1.6), P(w * .5, b + 1), P(w, b - .6)], .8, { a: .6, b: .5 }); }).join('');
  const petals = [0, 1, 2, 3, 4].map(i => { const a = i * 1.2566 - 1.57, q = (l, d) => P(Math.cos(a + d) * l * .92, 1 + Math.sin(a + d) * l); return path(closed([[...q(.8, 0), 1], q(3.4, -.52), [...q(6, -.2), 1], [...q(5.2, 0), 1], [...q(6, .2), 1], q(3.4, .52)], 4)); }).join('');
  return fill(ribbon(open([[x + 1, y0], [x - .6, mix(y0, y - 20 * k, .5)], P(0, -20)], 6).map(p => [...p, .7])), '#1a0f38')
    + cel(body, { c: '#ffc25e', cj: '#fff0b4', co: '#f08a48', cn: '#c9533f', t: '#5a1c34', cl: '#fffbe0', on: .85, jour: path(closed([P(-3, -13), P(-9, -7), P(-9.6, 4), P(-5, 12), P(3, 11), P(6, 1), P(4, -10)], 6)), ombre: path(closed([[...P(5, -18), 1], P(9, -8), P(9.6, 2), P(7, 12), [...P(2, 18), 1], [...P(18, 18), 1], [...P(18, -18), 1]], 5)), noir: path(closed([[...P(8, -18), 1], P(12, -8), P(12.4, 2), P(10.4, 11), [...P(6, 18), 1], [...P(18, 18), 1], [...P(18, -18), 1]], 5)), dessus: fill(petals, '#d8505c', .9) + `<circle cx="${n(x)}" cy="${n(y + k)}" r="${n(k * 1.1)}" fill="#fff0b4"/>` + fill(ribs, '#b0563c', .6), lis: 1.4, w: 1.3 })
    + cap(-20, 3.6, 7) + cap(16.6, 3, 7) + fill(stroke([P(0, 19), P(.4, 25), P(-.4, 32)], 2.6 * k, { a: .6, b: .5 }), '#c93a52') + fill(outline(closed([P(-1.4, 19.5), P(1.4, 19.5), P(1.4, 22), P(-1.4, 22)], 2), .7), '#5a1c34');
};
const halo = (id, [x, y, k], op) => `<radialGradient id="${id}"><stop offset="0" stop-color="#ffd890" stop-opacity="${op}"/><stop offset=".4" stop-color="#ff9c6a" stop-opacity="${op * .45}"/><stop offset="1" stop-color="#ff7a8a" stop-opacity="0"/></radialGradient><circle cx="${x}" cy="${y}" r="${n(92 * k)}" fill="url(#${id})"/>`;

// ── The pictures ──
const bare = C => rightLimb(C) + BEHIND.map((P, i) => branch(C, P, 40 + i)).join('') + branch(C, BRANCHES[0], 0) + trunk(C);
const twigs = C => MORE.map((P, i) => branch(C, P, 50 + i, 6)).join('') + BRANCHES.map((P, i) => i ? branch(C, P, i) : '').join('');
const tree = night => { const C = night ? NIGHT : DAY; return bare(C) + back(C) + twigs(C) + (night ? LANTERNS.map((L, i) => halo('lamp' + i, L, .5)).join('') : '') + front(C) + (night ? LANTERNS.map((L, i) => halo('lampb' + i, [L[0], L[1], L[2] * .6], .34) + lantern(L)).join('') : ''); };
const AREA = 'maskUnits="userSpaceOnUse" x="-260" y="-220" width="1520" height="860"', WHITE = '<path d="M-260-220H1260V640H-260Z" fill="#fff"/>';
const only = (id, hidden, svg, base = WHITE) => `<mask id="${id}" ${AREA}>${base}${K.flat(hidden, '#000')}</mask><g mask="url(#${id})">${svg}</g>`;
// the blossoms alone, in white: those behind the branches are hidden by them
const blossomMask = () => { const L = k => blossoms()[k].map(A => A.Bo.map(b => bud(DAY, b)).join('') + A.Fl.map(([x, y, R, o]) => flower(x, y, R, { ...o, w: k === 'back' ? .7 : .95 })).join('')).join(''); return only('blossoms-hidden', twigs(DAY), K.flat(L('back'), '#fff')) + K.flat(L('front'), '#fff'); };
// Light running up the bark, from the roots into the boughs, forking; only on the wood that shows
const veins = () => {
  const r = rnd(208), rose = [], gold = [], run = (P, w, k) => (k ? gold : rose).push([P, w]);
  // up the trunk: u from a to b, across from v to v2, wandering; every so often a side shoot
  const climb = (v, v2, a, b, w, k) => { const P = [], m = Math.round((b - a) * 22); for (let i = 0; i <= m; i++) { const t = i / m; P.push([...at(mix(a, b, t), mix(v, v2, t) + Math.sin(t * 9 + v * 30) * .022), 1 - t * .55]); if (i > 3 && i < m - 3 && r() < .2) { const s = r() < .5 ? -1 : 1, u0 = mix(a, b, t), l = .05 + r() * .09, v0 = mix(v, v2, t) + Math.sin(t * 9 + v * 30) * .022; run([0, .3, .65, 1].map(q => [...at(u0 + l * q, v0 + s * (.012 + .06 * Math.pow(q, 1.4))), .8 - q * .7]), w * .6, !k); } } run(P, w, k); };
  climb(.12, .16, .02, .66, 2.5, 0); climb(.2, .24, .1, 1.02, 2.1, 1); climb(.3, .27, .0, .5, 2.1, 0); climb(.36, .44, .16, TOP, 2.3, 0); climb(.5, .55, .04, .8, 1.9, 1); climb(.62, .66, .2, TOP, 1.9, 0); climb(.08, .1, .55, 1.12, 1.8, 1);
  // along a bough, f across it
  const follow = (B, f, a, b, w, k) => { const Q = open(B, 7).slice(a, b), m = Q.length - 1, H = B.map(p => p[2]); run(Q.map((p, i) => { const c = Q[Math.max(0, i - 1)], d = Q[Math.min(m, i + 1)], l = Math.hypot(d[0] - c[0], d[1] - c[1]) || 1, z = (a + i) / 7, j = Math.min(H.length - 2, z | 0), h = mix(H[j], H[j + 1], z - j), e = h * (f + Math.sin(i * .5 + f * 9) * .18); return [p[0] - (d[1] - c[1]) / l * e, p[1] + (d[0] - c[0]) / l * e, 1 - i / m * .7]; }), w, k); };
  follow(BRANCHES[0], .15, 2, 62, 2.2, 0); follow(BRANCHES[0], -.35, 4, 34, 1.6, 1); follow(BOUGH, .2, 3, 84, 2.4, 1); follow(BOUGH, -.35, 5, 58, 1.9, 0); follow(BEHIND[1], .1, 2, 28, 1.8, 0);
  run(open([[1184, 200], [1190, 130], [1204, 70], [1212, 10], [1212, -60], [1220, -130], [1222, -190]], 5).map((p, i, A) => [...p, 1 - i / A.length * .4]), 2, 1); run(open([[1200, 90], [1190, 40], [1194, -20], [1200, -80]], 5).map((p, i, A) => [...p, .9 - i / A.length * .7]), 1.4, 0);
  const lines = (L, k) => L.map(([P, w]) => stroke(P, w * k * .85, { k: P.length > 12 ? 3 : 6, a: .25, b: .1 })).join('');
  const all = `<filter id="vein-glow" filterUnits="userSpaceOnUse" x="-260" y="-220" width="1520" height="860"><feGaussianBlur stdDeviation="4.2"/></filter><g filter="url(#vein-glow)" opacity=".8">${fill(lines(rose, 3.4), '#ff6fbe') + fill(lines(gold, 3.2), '#ffae5e')}</g>` + fill(lines(rose, 1), '#ffa3d6') + fill(lines(gold, 1), '#ffd88a') + fill(lines(rose, .42), '#fff0fa') + fill(lines(gold, .42), '#fffbe6');
  return only('vein-hidden', back(DAY) + twigs(DAY) + front(DAY) + LANTERNS.map(lantern).join(''), all, K.flat(bare(DAY), '#fff'));
};

const TREE = [0, -40, 1536, 800], KNOLL = [180, 500, 1356, 540];
const layers = night => ({
  tree: { box: TREE, frame: 'right', scale: 1.5, svg: () => tree(night) },
  ...(night ? { 'tree-veins': { box: TREE, frame: 'right', scale: 1, svg: veins } } : { blossoms: { box: TREE, frame: 'right', scale: .25, svg: blossomMask } }),
  knoll: { box: KNOLL, frame: 'right', scale: 1.5, svg: () => K.knoll(night, trunk(night ? NIGHT : DAY)) },
  ...(night ? { ground: { box: [0, 0, 1536, 300], frame: 'box', scale: 1.5, svg: K.ground } } : { grass: { box: KNOLL, frame: 'right', scale: .25, svg: () => K.grassMask(trunk(DAY)) } }),
});
module.exports = { layers };
