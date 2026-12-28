// Tetsu's body as solids (tetsu-sculpt.js looks at them and gives flat drawing). The trunk and the head are modelled facing us:
// x to his left (our right), y down in the pixels of the drawing, z towards us; a view turns them. A limb is modelled along its
// bone: y from its joint to the next, z to his front, x to his left; side 1: his left arm, -1: his right one (its mirror).
// Each function gives the groups of a piece: [{ m: material, f: distance }].
const K = require('./tetsu-sculpt.js');
const { ell, ball, cone, box, tube, join, cut, meet, grow, slab, rope, placed, smin, smax, mix, sm, clamp, len } = K;
const both = f => (x, y, z) => f(Math.abs(x), y, z), flip = f => (x, y, z) => f(-x, y, z), sided = (f, s) => s < 0 ? flip(f) : f;
const skin = (f, o) => ({ m: 'skin', f, ...o });

// ---------- the trunk. Shoulders at (+-SX, SY), pit of the neck at y = 374, navel 706, belt 770.
// The chest is what turns on the ribs: pecs, collar bones, shoulders, lats; its low edge is the fold of the pecs and the edge
// of the lats. The belly carries the ribs, and goes on under the chest.
const SX = 190, SY = 434, R_SH = 74;
const trapsF = () => both(join(20, cone([28, 344, -34], [150, 410, -36], 32, 32), cone([18, 312, -34], [60, 384, -40], 32, 38)));
const chestF = () => {
  const core = join(20, ell([0, 440, -26], [146, 88, 84]), ell([0, 466, 0], [96, 62, 80]));
  const low = both(ell([80, 486, 58], [80, 60, 44], [6, 20, 8])), top = both(cone([42, 428, 62], [158, 424, 22], 34, 36)), out = both(cone([98, 482, 58], [176, 436, 16], 46, 34));
  const pec = join(30, low, out, top), delt = both(join(20, ball([SX - 8, SY - 2, -8], 58), cone([SX - 30, SY + 6, 4], [SX - 44, SY + 40, -4], 52, 44))), collar = both(tube([[18, 397, 58, 8], [62, 390, 58, 6.5], [112, 380, 34, 6.5], [150, 372, 8, 8]], 6));
  return join(8, join(5, join(18, core, trapsF()), pec), delt, collar);
};
// behind the ribs: the lats, seen on both sides of the waist, and what closes the armpits
const back = () => { const lat = both(join(20, ell([122, 540, -40], [46, 118, 62], [0, 0, 15]), cone([96, 630, -36], [70, 690, -26], 34, 14))), teres = both(ell([162, 500, -44], [40, 66, 48], [0, 0, 24])), armpit = both(cone([150, 450, -10], [118, 540, -10], 46, 40));
  return [skin(join(12, lat, teres, armpit, ell([0, 460, -30], [150, 110, 80]), both(ball([SX - 8, SY, -10], 56))))]; };
const chest = () => [skin(chestF())];
const neck = () => [skin(join(6, join(14, cone([0, 410, -28], [-2, 300, 0], 58, 54)), both(cone([12, 392, 56], [54, 300, -6], 12, 17)), ell([0, 350, 50], [14, 20, 14])))];
const belly = () => {
  const ribs = ell([0, 520, -14], [134, 140, 92]), core = join(26, ell([0, 640, -16], [118, 100, 76]), ell([0, 730, -14], [106, 100, 72]), ell([0, 810, -12], [118, 80, 82]));
  const rows = [[578, 33, 27, 22, 57], [630, 35, 27, 24, 58], [684, 35, 28, 24, 57], [756, 33, 50, 22, 55]];
  const abs = both(join(3, ...rows.map(([y, a, b, c, z], i) => ell([35, y, z], [a, b, c], [0, 14, i < 1 ? -16 : [0, 5, 3, -3][i]]))));
  const serr = both(join(2, ...[0, 1, 2, 3].map(i => ell([113 - i * 3, 556 + i * 33, 44 - i], [36, 14, 26], [0, 46, -34]))));
  const obl = both(join(8, ell([95, 706, 10], [32, 70, 54], [0, 0, 9]))), side = both(ell([94, 780, 12], [38, 36, 52], [0, 0, -24]));
  return [skin(cut(join(8, join(10, join(18, ribs, core), side), join(5, obl, serr), abs), ell([0, 713, 84], [7, 11, 26]), 7))];
};

// ---------- an arm of length L. The elbow bends to his front (z+)
const armTop = (L, s = 1) => {
  const dF = ell([8, 30, 34], [48, 92, 44], [10, 0, 8]), dM = ell([36, 30, 0], [46, 100, 44], [0, 0, -8]), dB = ell([16, 34, -36], [48, 90, 40], [-10, 0, 0]), root = ball([0, 0, 0], R_SH);
  const bi = ell([-8, L * .60, 32], [38, 78, 36], [-3, 0, 0]), bra = ell([26, L * .76, 12], [22, 56, 26]), tri = ell([28, L * .54, -28], [30, 82, 34], [4, 0, -5]), triIn = ell([-24, L * .60, -26], [32, 78, 36], [4, 0, 4]), core = cone([0, 0, 0], [0, L, 0], 50, 40);
  return [skin(sided(join(5, join(4, dF, dM, dB, root), join(3, join(8, core, bi), tri, triIn, bra), ball([0, L, 0], 45)), s))];
};
// turns of cloth round a limb: shingles of height h, slanted, the edge of each stands e above the next one
const turns = (h, e, slant, at = 0) => (x, y, z) => { const u = (y + at + slant * Math.sin(Math.atan2(x, z) + .6)) / h, q = u - Math.floor(u); return e * (q < .93 ? q / .93 : (1 - q) / .07); };
const wound = (f, h, e, slant, at) => { const t = turns(h, e, slant, at); return (x, y, z) => { const d = f(x, y, z); return d > 9 ? d - e : (d - t(x, y, z)) * .8; }; };
const armLow = (L, s = 1) => {
  const sup = ell([18, L * .20, 24], [28, 88, 32], [5, 0, 7]), ext = ell([26, L * .28, -14], [30, 84, 32], [-3, 0, 6]), flex = ell([-22, L * .26, 4], [34, 88, 38], [0, 0, -6]), core = cone([0, 0, 0], [0, L, 0], 44, 30), wrist = ell([0, L * .9, 0], [34, 46, 29]), tip = ell([0, -2, -30], [22, 30, 18]);
  const bare = join(4, join(10, core, wrist), sup, ext, flex, tip, ball([0, 0, 0], 45)), soft = join(16, core, wrist, sup, ext, flex, ball([0, L, 0], 33)), from = L * .40;
  const cloth = meet(wound(grow(soft, 2), 27, 4.5, 9, 4), (x, y, z) => from + 7 * Math.sin(Math.atan2(x, z) + .6) - y, 3);
  return [skin(sided(bare, s)), { m: 'band', f: sided(cloth, s) }];
};

// ---------- a hand: y from the wrist to the fingers, x: the back of the hand (+), z: the side of the thumb (+)
const FZ = [31, 10.5, -10.5, -31], FR = [12.6, 13, 12.4, 11];
const hand = (kind, s = 1) => {
  const fist = kind !== 'open', palm = join(8, box([1, 42, 0], [19, 34, 42], 17), cone([0, -4, 0], [0, 26, 0], 32, 30)), ball_ = ball([0, 0, 0], 33), fingers = [], plates = [];
  FZ.forEach((z, i) => { const r = FR[i], k = [0, 4, 1, -7][i];
    if (fist) { const g = kind === 'grip' ? 8 : 0; fingers.push(join(3, cone([8, 74 + k, z], [-24 - g, 82 + k, z * .97], r + 1, r), cone([-26 - g, 80 + k, z * .97], [-36 - g, 50, z * .95], r, r - .6), cone([-36 - g, 48, z * .95], [-20, 40, z * .94], r - .6, r - 1.4)));
      plates.push(cut(join(2, box([1 - g * .4, 90 + k, z * 1.04], [27, 11, 9.6], 4, [0, 0, 9]), box([19, 74 + k, z * 1.04], [7, 15, 9.4], 4, [0, 0, 4]), ell([4 - g * .4, 100 + k, z * 1.04], [12, 8, 6.6])), box([-34, 72 + k, z], [16, 13, 20]), 2)); }
    else { const a = [.10, .02, -.05, -.14][i], c = [.22, .10, .14, .30][i], q = t => [6 - c * t * t * .03 - t * .06, 72 + k + t * .98, z * 1.04 + a * t * 1.6], l = [62, 72, 66, 50][i]; fingers.push(join(4, cone(q(0), q(l * .42), r, r - .6), cone(q(l * .42), q(l * .74), r - .4, r - 1.4), cone(q(l * .74), q(l), r - 1.4, r - 2.6)));
      plates.push(join(3, box([16, 84 + k, z * 1.05 + a * 16], [6, 13, 9.4], 4), ell([20, 82 + k, z * 1.05 + a * 16], [7, 8, 6]))); } });
  const thumb = fist ? join(4, cone([-6, 16, 32], [-24, 42, 47], 17, 14), cone([-24, 42, 47], [-46, 62, 34], 13.4, 12.4), cone([-46, 62, 34], [-54, 66, 6], 12.4, 10.4)) : join(4, cone([-4, 16, 32], [-10, 46, 60], 17, 14), cone([-10, 46, 60], [-14, 74, 76], 13, 12), cone([-14, 74, 76], [-14, 98, 82], 12, 9.6));
  const strap = box([2, 66, 0], [23.4, 6.5, 45], 9);
  return [{ m: 'band', f: sided(wound(join(6, palm, ball_), 25, 4, 7, 9), s) }, skin(sided(join(1, ...fingers), s), { crease: 1.2 }), skin(sided(thumb, s)), { m: 'iron', f: sided(join(1, ...plates), s) }];
};

// ---------- the head, about its own centre (between the ears): chin at y = 88, top of the skull -86, z to the front. jaw: how far open
const head = (o = {}) => { const j = o.jaw || 0, J = p => { const a = j * .42, c = Math.cos(a), s = Math.sin(a), y = p[1] - 14, z = p[2] + 6; return [p[0], 14 + y * c + z * s, -6 + z * c - y * s * .5, ...p.slice(3)]; };
  const skull = join(20, ell([0, -24, -14], [60, 62, 74]), ell([0, 14, 18], [50, 60, 50]));
  const jaw = both(join(10, cone(J([47, 30, -2]), J([42, 52, 14]), 14, 14), cone(J([42, 52, 14]), J([12, 78, 50]), 15, 14), ell(J([0, 80, 54]), [20, 13, 13]))), fill = ell(J([0, 50, 24]), [40, 34, 38]);
  const brow = both(cone([6, -13, 66], [44, -12, 42], 9, 10)), cheek = both(ell([36, 20, 42], [16, 11, 18], [0, 30, -14])), muzzle = ell([0, 50, 52], [26, 18, 18]), chin = ell(J([0, 78, 56]), [17, 12, 12]);
  const nose = join(4, cone([0, -10, 68], [0, 26, 86], 6.5, 8.5), ell([0, 29, 86], [10, 8.5, 10]), both(ell([10, 32, 76], [7, 6.5, 9])));
  const socket = both(ell([25, 3, 70], [17, 10, 20], [0, 26, 6]));
  const ear = both(cut(ell([62, 4, -12], [9, 24, 15], [10, 0, 6]), ell([70, 2, -8], [6, 15, 8]), 2));
  const mouth = o.jaw ? ell(J([0, 56, 62]), [21, 5 + 15 * j, 26]) : null;
  const f = join(3, join(7, cut(join(9, join(12, skull, fill, jaw), brow, cheek, muzzle), socket, 5), chin), nose, ear);
  return [skin(mouth ? cut(f, mouth, 3) : f)];
};

// ---------- what comes out of the trousers: the gathered cuff, its cords, the wrapped shin (the cloth itself: tetsu-cloth.js)
const TIE = .63, crest = (u, p = 1.6) => Math.pow(1 - Math.abs(Math.sin(u)), p);
const shin = (L, s = 1) => { const tie = L * TIE, cuff = join(3, cone([0, tie + 4, 0], [0, tie + 27, 0], 40, 54), cone([0, tie + 23, 0], [0, tie + 29, 0], 52, 48)), cuffW = (x, y, z) => (cuff(x, y, z) + 5 - 8 * crest(Math.atan2(x, z) * 4 + .4, 1.3)) * .8;
  const cords = join(2, ...[0, 1, 2].map(i => tube([...Array(25)].map((_, k) => { const a = k / 24 * 6.283; return [Math.sin(a) * 45, tie - 6 + i * 9.5 + 3 * Math.sin(a + 1), Math.cos(a) * 45, 5.6]; }))));
  const leg = join(14, cone([0, tie, -2], [0, L, 0], 38, 30), ell([0, L * .70, -10], [36, 56, 36]), ball([0, L, 0], 33));
  return [{ m: 'red', f: sided(cuffW, s) }, { m: 'rope', f: sided(cords, s) }, { m: 'band', f: sided(wound(leg, 23, 4, -9, 6), s) }]; };

// ---------- a foot, wrapped; the toes are bare. y down from the ankle to the ground (68), z to the toes. up: the toes bent up (rad)
const foot = (up = 0, s = 1) => { const G = 66, Q = p => { const c = Math.cos(up), n = Math.sin(up), y = p[1] - G + 12, z = p[2] - 92; return [p[0], G - 12 + y * c - z * n, 92 + z * c + y * n]; };
  const heel = ell([0, 38, -26], [30, 30, 32]), arch = join(14, cone([0, 0, 0], [0, 34, 22], 32, 30), cone([0, 34, 20], [-2, 50, 78], 31, 18), cone([-16, 52, 70], [22, 54, 62], 15, 14)), low = join(12, heel, arch, cone([0, 52, -26], [0, 54, 60], 15, 15));
  const toes = [[-22, 98, 13, 28], [-3, 102, 9.6, 26], [12, 98, 9, 24], [25, 91, 8.6, 21], [36, 82, 8, 18]].map(([x, z, r, l]) => join(4, cone(Q([x * .9, G - r - 3, z - 14]), Q([x, G - r, z + l * .45]), r, r * .96), ball(Q([x, G - r + 1, z + l * .5]), r)));
  const flat = up ? null : (x, y, z) => y - G - 2, w = wound(low, 23, 4, 0, 0), slant = (x, y, z) => { const d = low(x, y, z); if (d > 9) return d - 4; const u = (y * .55 + z * .84 + 8 * Math.sin(Math.atan2(x, y))) / 24, q = u - Math.floor(u); return (d - 4 * (q < .93 ? q / .93 : (1 - q) / .07)) * .8; };
  const g = f => flat ? meet(f, flat, 5) : f; return [{ m: 'band', f: sided(g(slant), s) }, skin(sided(g(join(1.5, ...toes)), s))]; };
module.exports = { chest, chestF, back, neck, belly, armTop, armLow, hand, head, shin, foot, TIE, both, flip, sided, SX, SY, R_SH };
