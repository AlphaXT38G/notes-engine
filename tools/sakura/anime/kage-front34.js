// Kage, three quarters front, facing left and towards us: the kunoichi with the sickle and chain, in pieces on their joints.
// S: her right arm (far, on the left of the picture), it holds the sickle; N: her left arm (near us), armoured, it swings the chain.
// L: her right leg (far, in front); R: her left leg (near us, behind).
const K = require('./kage-kit.js');
const { I, INK, NIGHT, F, mix, clamp, path, flat, line, outline, ink, rim, ribbon, stroke, piece, frame, limb, wrap, mail, rivet, blend, rnd } = K;

const ARMS = require('./kage-arms.js'), HEAD = require('./kage-head.js'), CLOTH = require('./kage-cloth.js'), WEAPON = require('./kage-weapon.js');

const J = {
  waist: [552, 738], chest: [550, 640], neck: [540, 452], hat: [596, 296],
  L: [[506, 815], [446, 1095], [431, 1400]], R: [[592, 818], [622, 1104], [690, 1402]],
  sword: [[456, 507], [393, 704], [314, 870]], near: [[632, 510], [706, 702], [672, 884]],
};
const PI = Math.PI;

const draw = () => {
  const C = NIGHT, { CL, CF, VI, RE, IR, LE, SK, HA, BA, ML, GO, WD } = C, p = {};

  // ---------- legs. Thigh: close trousers, pleated at the groin, gathered over the knee
  const thigh = ([H, Kn], M, near) => {
    const f = limb(H, Kn, { ra: 51, rb: 34, a: near ? 2 : 0, front: [[0, -51], [60, -55], [130, -51], [200, -42], [250, -36], [287, -34]], back: [[0, 51], [50, 55], [120, 50], [190, 41], [250, 34], [287, 34]] });
    const o = { lit: [f.band(-60, 250, t => -.1, t => .2 + .1 * Math.sin(t * 5 + 1) - .1 * t), f.band(20, 170, t => .3 + .05 * t, t => .3 + .16 * Math.sin(PI * t))],
      shade: [f.band(-60, 330, t => .66 - .1 * Math.sin(t * 6), 1.1), f.band(232, 330, t => .3 + .3 * (1 - t), 1.1)], deep: [f.band(30, 300, t => .9 - .14 * Math.sin(PI * t), 1.1), f.band(-60, 18, .3, 1.1)],
      folds: [[f.L([[4, -34], [34, -10], [78, 8], [130, 14]]), 13, { c: -1 }], [f.L([[30, 50], [70, 34], [120, 28], [170, 24]]), 12, { c: 1 }], [f.L([[196, -38], [214, -16], [222, 8], [220, 30]]), 10, { c: -1, t: 4 }], [f.L([[238, -34], [252, -14], [258, 10], [250, 32]]), 11, { c: -1, t: 4 }]], moon: 9, warm: 5 };
    let extra = '';
    if (near) { // two straps and the sheath of her throwing blades
      extra = wrap(f, 108, 13, LE, { bulge: 12, tilt: 8 }) + wrap(f, 178, 12, LE, { bulge: 11, tilt: 6 });
      const g = f, kn = i => { const v = 2 + i * 17; return piece(g.L([[66 - i * 3, v - 3.4, 1], [66 - i * 3, v + 3.4, 1], [104, v + 4, 1], [104, v - 4, 1]]), IR, { w: 3.4, moon: 0, warm: 0, lit: [g.L([[66, v - 4, 1], [66, v - 1, 1], [104, v - 1, 1], [104, v - 4, 1]])] }) + piece([...Array(10)].map((_, k) => { const a = k / 10 * 2 * PI; return g(56 - i * 3 + Math.cos(a) * 10, v + Math.sin(a) * 9); }), IR, { w: 3.6, moon: 0, warm: 0, over: `<circle cx="${g(56 - i * 3, v)[0].toFixed(1)}" cy="${g(56 - i * 3, v)[1].toFixed(1)}" r="4.6" fill="${INK}"/>`, lit: [g.L([[44, v - 9, 1], [60, v - 10, 1], [60, v - 4, 1], [44, v - 2, 1]])] }); };
      extra += [2, 1, 0].map(kn).join('') + piece(f.L([[92, -10, 1], [88, 20], [90, 50, 1], [150, 51], [196, 44, 1], [208, 26], [200, 0, 1], [150, -8]]), LE, { lit: [f.L([[94, -8, 1], [92, 10, 1], [150, 8], [196, 10, 1], [198, 2, 1], [150, -6]])], shade: [f.L([[92, 34, 1], [150, 34], [204, 28, 1], [210, 60, 1], [88, 60, 1]])], lines: [[f.L([[106, -8], [103, 20], [106, 52]]), 3.6], [f.L([[116, -4], [150, -1], [190, 5]]), 2.2, LE.cj], [f.L([[190, 2], [193, 24], [190, 44]]), 3]], moon: 5, warm: 5, w: 4.6 }) + rivet(...f(98, 4), 3.4, GO) + rivet(...f(96, 38), 3.4, GO); }
    return piece(f.O, M, o) + extra; };
  p.thighR = thigh(J.R, CL, 1); p.thighL = thigh(J.L, CF, 0);

  // Shin: cloth bound round the calf, three splints of iron in front, the plate of the knee on the joint
  const shin = ([, Kn, An], near) => {
    const f = limb(Kn, An, { ra: 33, rb: 21, a: 2, front: [[0, -33], [40, -33], [100, -29], [180, -25], [250, -21], [306, -21]], back: [[0, 33], [40, 35], [96, 43], [150, 41], [210, 31], [262, 23], [306, 21]] }), T = near ? BA : { ...BA, c: blend(BA.c, BA.co, .45), cj: blend(BA.cj, BA.c, .5), cl: '#c0c2ea' }, iron = near ? IR : { ...IR, c: blend(IR.c, IR.co, .35), cj: blend(IR.cj, IR.c, .4), cl: '#c9cff2' };
    let turns = ''; for (let i = 0; i < 9; i++) turns += wrap(f, 66 + i * 24, 27, T, { bulge: 9, tilt: i % 2 ? -13 : 9, w: 3.2 });
    const cloth = piece(f.O, near ? CL : CF, { lit: [f.band(-40, 60, -.1, .3)], shade: [f.band(-40, 70, .62, 1.1), f.band(36, 70, -.1, 1.1)], moon: 6, over: turns + F(f.band(60, 300, t => .74 - .06 * Math.sin(t * 9), 1.1), T.cn, .42) });
    // the splints follow the front of the leg; the straps go over them
    const sp = (v0, v1, u0, u1, k) => { const g = (u, q) => f(u, f.v(u, q)); return piece([[...g(u0, v0), 1], [...g(u0 - 7, mix(v0, v1, .5)), 0], [...g(u0, v1), 1], g(mix(u0, u1, .5), v1), [...g(u1, v1), 1], [...g(u1 + 6, mix(v0, v1, .5)), 0], [...g(u1, v0), 1], g(mix(u0, u1, .5), v0)], iron, { lit: [f.band(u0 - 8, u1 + 8, v0 - .05, mix(v0, v1, .4))], shade: [f.band(u0 - 8, u1 + 8, mix(v0, v1, .74), v1 + .1)], bright: k ? [f.band(u0 + 6, u1 - 30, mix(v0, v1, .3), mix(v0, v1, .42), 6)] : [], moon: k ? 0 : 5, warm: 0, w: 4.2 }); };
    const plates = sp(.56, .78, 62, 236, 0) + sp(-.1, .16, 56, 246, 0) + sp(.17, .55, 50, 254, 1);
    const straps = [84, 214].map(u => wrap(f, u, 12, LE, { bulge: 8, tilt: 4 })).join('');
    // knee: a domed plate with a ridge, on a leather pad
    const g = L => L.map(q => [...f(q[0], q[1] - 3), ...q.slice(2)]);
    const knee = piece(g([[-40, -8], [-34, 16], [-14, 33], [14, 36], [38, 28], [54, 6, 1], [40, -26], [14, -38], [-18, -36], [-36, -24]]), LE, { shade: [g([[-40, 10, 1], [0, 18], [54, 8, 1], [60, 50, 1], [-50, 50, 1]])], w: 4.8, moon: 0, warm: 4 }) + piece(g([[-33, -10], [-27, 10], [-10, 24], [14, 26], [34, 18], [45, 2, 1], [34, -22], [12, -31], [-14, -29], [-29, -21]]), iron, { lit: [g([[-34, -12, 1], [-16, -6], [10, -4], [44, 2, 1], [34, -30, 1], [-20, -36, 1]])], bright: [g([[-20, -22, 1], [-4, -24], [16, -23, 1], [4, -17], [-14, -15]])], shade: [g([[-22, 12, 1], [10, 12], [44, 4, 1], [40, 36, 1], [-24, 36, 1]])], lines: [[g([[-32, -8], [-6, -2], [20, -1], [44, 2]]), 3.4]], moon: 5, warm: 4, w: 4.6 }) + [[-16, 16], [22, 16], [20, -22]].map(q => rivet(...f(q[0], q[1] - 3), 2.7, GO)).join('');
    return cloth + plates + straps + knee; };
  p.shinR = shin(J.R, 1); p.shinL = shin(J.L, 0);

  // ---------- body. Chest: close black tunic crossed left over right, mail at the throat
  p.neck = piece([[522, 426], [526, 409], [536, 403], [548, 407], [560, 424], [573, 448], [600, 474, 1], [560, 505], [506, 492, 1], [519, 456]], SK, { shade: [[[500, 390, 1], [580, 380, 1], [590, 470, 1], [548, 462], [512, 452, 1]]], w: 5, moon: 3 });
  const chest = [[506, 462, 1], [484, 472], [462, 470], [436, 478], [419, 500], [421, 526], [436, 548], [440, 572], [437, 596], [444, 620], [460, 642], [470, 672], [478, 700], [510, 716, 2], [560, 720, 2], [606, 712, 2], [622, 690], [630, 650], [640, 610], [652, 566], [666, 536], [670, 508], [660, 482], [638, 470], [606, 466], [578, 452, 1], [544, 470]];
  p.chest = piece(chest, CL, {
    lit: [[[500, 474, 1], [470, 482], [448, 520], [446, 580], [452, 616], [472, 632, 1], [492, 610], [498, 570], [492, 520]], [[600, 478, 1], [584, 530], [560, 580], [566, 612], [590, 606], [606, 560], [622, 500, 1]]],
    shade: [[[640, 470, 1], [630, 540], [606, 600], [560, 632], [500, 640], [456, 628, 1], [474, 700, 1], [500, 730, 1], [700, 730, 1], [700, 470, 1]]],
    deep: [[[660, 530, 1], [640, 590], [622, 640], [606, 730, 1], [700, 730, 1], [700, 530, 1]], [[470, 660, 1], [540, 672], [630, 652, 1], [640, 740, 1], [470, 740, 1]]],
    folds: [[[[636, 520], [612, 566], [576, 600], [530, 616]], 16, { c: 1 }], [[[446, 540], [462, 574], [486, 598]], 11, { c: 1, t: 4 }], [[[604, 640], [560, 650], [510, 648], [468, 640]], 10, { c: -1, t: 4 }]], moon: 8 });
  // mail in the V of the collar, then the two bands of the collar, the near one over
  const V = [[506, 462, 1], [578, 452, 1], [560, 510], [520, 566], [500, 592, 1], [494, 540], [500, 500]];
  p.chest += piece(V, ML, { over: mail((u, v) => [500 + v - u * .12, 455 + u], 0, 150, -20, 90, 9.5), shade: [], w: 0, moon: 0, warm: 0, top: F(flat([[540, 450, 1], [600, 440, 1], [590, 520], [530, 580], [500, 600, 1], [534, 540], [552, 490]]), ML.cn, .55) });
  p.chest += piece([[508, 456, 1], [494, 468], [486, 500], [488, 548], [500, 604, 1], [513, 584, 1], [506, 544], [504, 504], [514, 470, 1]], VI, { lit: [[[504, 460, 1], [492, 480], [490, 520], [498, 580, 1], [500, 530], [500, 490]]], w: 4.6, moon: 5, warm: 0 })
    + piece([[572, 444, 1], [600, 458, 1], [596, 500], [568, 560], [528, 616], [482, 668, 1], [458, 652, 1], [504, 602], [542, 546], [566, 494]], VI, { lit: [[[576, 450, 1], [574, 498], [548, 554], [506, 610], [464, 652, 1], [474, 660, 1], [520, 610], [560, 552], [584, 496], [588, 456, 1]]], shade: [[[602, 456, 1], [590, 508], [560, 564], [516, 622], [478, 670, 1], [500, 680, 1], [620, 500, 1]]], lines: [[[[594, 470], [588, 502], [560, 558], [520, 610], [476, 660]], 2.6]], w: 5, moon: 5, warm: 4 });

  // Belly: a corselet of leather in four bands, laced in front
  const belly = [[466, 640, 1], [500, 652], [548, 656], [598, 650], [632, 634, 1], [628, 668], [619, 706], [618, 742], [624, 772], [604, 796, 2], [552, 804, 2], [500, 796, 2], [478, 768], [482, 736], [478, 700], [470, 668]];
  const bandY = [[640, 676], [672, 708], [704, 738], [734, 772]], xl = y => mix(468, 482, sm(640, 720, y)), xr = y => mix(632, 617, sm(636, 720, y)), sm = I.sm;
  let bands = ''; bandY.slice().reverse().forEach(([a, b], i) => { const w = 5, L = [[xl(a) - w, a + 1, 1], [500, a + 12], [548, a + 15], [598, a + 9], [xr(a) + w, a - 5, 1], [xr(b) + w, b - 5, 1], [598, b + 9], [548, b + 15], [500, b + 12], [xl(b) - w, b + 1, 1]]; bands += piece(L, LE, { lit: [[[xl(a) - 8, a - 4, 1], [500, a + 8], [540, a + 12, 1], [536, b + 6, 1], [500, b + 2], [xl(b) - 8, b - 8, 1]]], shade: [[[xl(a) - 8, b - 9, 1], [500, b + 2], [548, b + 5], [598, b - 1], [xr(b) + 8, b - 14, 1], [650, b + 20, 1], [440, b + 30, 1]], [[592, a - 10, 1], [586, b + 20, 1], [650, b + 20, 1], [650, a - 20, 1]]], deep: [[[614, a - 10, 1], [608, b + 20, 1], [650, b + 20, 1], [650, a - 20, 1]]], bright: [[[xl(a) + 6, a + 5, 1], [500, a + 14], [530, a + 17, 1], [500, a + 17.5]]], w: 4.6, moon: 6, warm: 4 }); });
  let lace = ''; for (let i = 0; i < 4; i++) { const y = 670 + i * 32; lace += F(stroke([[512, y - 10], [530, y + 2], [548, y - 7]], 6, { a: .8, b: .8 }), INK) + F(stroke([[512, y - 10], [530, y + 2], [548, y - 7]], 3.4, { a: .8, b: .8 }), RE.cj) + rivet(510, y - 10, 3, GO) + rivet(550, y - 7, 3, GO); }
  p.belly = piece(belly, LE, { shade: [[[590, 620, 1], [580, 820, 1], [660, 820, 1], [660, 620, 1]]], deep: [[[470, 764, 1], [550, 778], [630, 760, 1], [640, 820, 1], [460, 820, 1]]] }) + bands + lace;

  // Hips: trousers, then the silk belt and its red cord
  const hips = [[479, 742, 1], [472, 772], [460, 800], [455, 826], [462, 852], [482, 876, 2], [512, 892, 2], [546, 900], [580, 886], [610, 874], [634, 852], [646, 822], [640, 792], [628, 764], [624, 738, 1], [552, 756]];
  p.hips = piece(hips, CL, { lit: [[[470, 770, 1], [458, 826], [480, 862, 1], [500, 820], [496, 776, 1]]], shade: [[[552, 760, 1], [540, 830], [546, 910, 1], [660, 900, 1], [660, 750, 1]], [[460, 770, 1], [552, 800], [640, 772, 1], [640, 740, 1], [460, 740, 1]]], deep: [[[600, 770, 1], [606, 830], [590, 900, 1], [670, 900, 1], [670, 760, 1]]], folds: [[[[478, 850], [510, 846], [540, 866]], 11, { c: -1 }], [[[624, 846], [590, 846], [556, 870]], 11, { c: 1 }]] });
  const obi = [[478, 724, 1], [512, 737], [554, 740], [596, 734], [624, 720, 1], [630, 752], [634, 780, 1], [600, 792], [552, 798], [506, 794], [468, 780, 1], [474, 752]];
  p.obi = piece(obi, VI, { lit: [[[478, 724, 1], [512, 737], [536, 740, 1], [530, 796, 1], [500, 794], [466, 782, 1]]], shade: [[[470, 768, 1], [506, 780], [552, 784], [600, 778], [640, 764, 1], [640, 800, 1], [460, 800, 1]], [[594, 724, 1], [598, 800, 1], [650, 800, 1], [650, 710, 1]]], deep: [[[616, 716, 1], [622, 800, 1], [650, 800, 1], [650, 710, 1]]], folds: [[[[474, 744], [520, 756], [566, 758]], 7, { c: -1, t: 3.6 }], [[[630, 742], [590, 752], [556, 754]], 7, { c: 1, t: 3.6 }]], moon: 6, warm: 5 });
  // the belt is a piece of its own: the split skirt hangs from under it
  // ---------- feet: black tabi with a split toe, a sandal of plaited straw, its violet cords round the ankle.
  // toe: up on the ball of the foot (the game turns the whole foot: here it is only pointed, the toes bent back)
  const foot = ([, , [ax, ay]], M, toe) => { const g = L => L.map(q => [ax + q[0], ay + q[1], ...q.slice(2)]), near = M === CL, St = near ? { ...BA, c: '#8d7690', cj: '#c9b2c4', co: '#584665', cn: '#3a2c4c' } : { ...BA, c: '#725f7f', cj: '#a28db0', co: '#48395b', cn: '#322545', cl: '#c8b8dc' }, C2 = near ? VI : { ...VI, c: VI.co, cj: VI.c };
    const [out, sole, lit, shade, deep, split, s1, s2, s3, sh] = toe ? [
      [[-25, -30, 1], [-28, -4], [-38, 24], [-58, 50], [-82, 64], [-104, 68], [-112, 76, 1], [-96, 90], [-76, 101], [-56, 101], [-28, 90], [2, 78], [24, 62], [31, 42], [29, 20], [26, -2], [26, -30, 1], [0, -24]],
      [[-119, 72, 1], [-120, 82], [-100, 100], [-78, 111], [-56, 110], [-26, 98], [6, 86], [33, 66, 1], [30, 56, 1], [0, 74], [-34, 87], [-62, 95], [-84, 92], [-104, 78]],
      [[-32, -36, 1], [-36, 10], [-56, 42], [-110, 66, 1], [-90, 76], [-54, 60], [-26, 22], [-14, -36, 1]], [[4, -36, 1], [6, 20], [-20, 60], [-70, 90, 1], [-60, 116, 1], [40, 80, 1], [36, -36, 1]], [[17, -36, 1], [19, 26], [4, 62], [-20, 98, 1], [40, 80, 1], [40, -36, 1]],
      [[-112, 77], [-96, 76], [-78, 82]], [[-84, 66], [-58, 66], [-30, 88]], [[-44, 32], [-60, 62], [-76, 98]], [[-32, 8], [-4, 22], [30, 26]], [[-124, 82, 1], [-90, 101], [-60, 103], [36, 68, 1], [40, 120, 1], [-124, 120, 1]]] : [
      [[-25, -30, 1], [-28, -2], [-36, 20], [-56, 40], [-82, 54], [-102, 64], [-110, 74], [-104, 82, 1], [-56, 80], [-8, 76], [28, 70, 1], [34, 54], [30, 26], [26, 0], [26, -30, 1], [0, -24]],
      [[-117, 79, 1], [-114, 89], [-90, 91], [-44, 88], [2, 84], [36, 76, 1], [39, 66, 1], [28, 67], [-10, 72], [-60, 76], [-98, 78]],
      [[-32, -36, 1], [-34, 10], [-54, 34], [-112, 66, 1], [-104, 76], [-64, 62], [-30, 38], [-14, -36, 1]], [[4, -36, 1], [6, 18], [-14, 46], [-60, 64], [-108, 80, 1], [-116, 96, 1], [50, 90, 1], [40, -36, 1]], [[17, -36, 1], [19, 26], [6, 54], [-20, 84, 1], [50, 90, 1], [40, -36, 1]],
      [[-110, 72], [-94, 68], [-76, 71]], [[-80, 55], [-52, 54], [-20, 74]], [[-38, 24], [-52, 46], [-60, 76]], [[-31, 6], [-4, 18], [31, 18]], [[-124, 86, 1], [-60, 84], [0, 80], [50, 72, 1], [50, 100, 1], [-124, 100, 1]]];
    const cord = (L, w) => F(stroke(g(L), w + 5, { a: .9, b: .9 }), INK) + F(stroke(g(L), w, { a: .9, b: .9 }), C2.c) + F(stroke(g(L.map(q => [q[0] - w * .1, q[1] - w * .24])), w * .34, { a: .6, b: .6 }), C2.cj);
    const S = I.lisse(sole.slice(0, 7).map(q => [q[0], q[1]]), 6), plait = S.filter((_, i) => i % 4 === 2).map(([x, y]) => stroke(g([[x - 3, y - 9], [x + 2, y]]), 2.4, { a: .7, b: .7 })).join('');
    return piece(g(sole), St, { shade: [g(sh)], over: F(plait, St.t, .7), w: 4.6, moon: 3, warm: 3 })
      + piece(g(out), M, { lit: [g(lit)], shade: [g(shade)], deep: [g(deep)], lines: [[g(split), 3.6]], moon: 6, warm: 5, w: 5 })
      + cord(s2, 5.4) + cord(s1, 5.4) + cord(s3, 7) + cord(s3.map(q => [q[0] * .94, q[1] - 13]), 7); };
  p.footL = foot(J.L, CF); p.footLToe = foot(J.L, CF, 1); p.footR = foot(J.R, CL); p.footRToe = foot(J.R, CL, 1);

  // ---------- arms, head, what moves by itself
  Object.assign(p, ARMS(J), CLOTH.cloth(), { head: HEAD.head('calm'), headShout: HEAD.head('shout'), headHurt: HEAD.head('hurt'), headClosed: HEAD.head('closed'), bangs: HEAD.bangs(), tie: HEAD.tie() });
  return p;
};

// ---------- where a piece is: the box of its outlines (what is clipped inside an outline does not count)
const box = (svg, m = 7) => { let depth = 0, clip = 0, a = 1e9, b = 1e9, c = -1e9, d = -1e9; const put = (x, y) => { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); };
  for (const [t] of svg.matchAll(/<\/?[a-z][^>]*>/gi)) { if (/^<g/.test(t)) { depth++; if (!clip && /clip-path/.test(t)) clip = depth; continue; } if (t === '</g>') { if (clip === depth) clip = 0; depth--; continue; } if (clip) continue;
    if (/^<path/.test(t)) { const q = t.match(/ d="([^"]*)"/)[1].match(/-?[\d.]+/g) || []; for (let i = 0; i + 1 < q.length; i += 2) put(+q[i], +q[i + 1]); } else if (/^<circle/.test(t)) { const v = k => +t.match(new RegExp(` ${k}="([^"]*)"`))[1]; put(v('cx') - v('r') - 3, v('cy') - v('r') - 3); put(v('cx') + v('r') + 3, v('cy') + v('r') + 3); } }
  return [Math.floor(a - m), Math.floor(b - m), Math.ceil(c - a + 2 * m), Math.ceil(d - b + 2 * m)]; };
const P = draw(), on = (b, ...n) => Object.fromEntries(n.map(k => [k, { rect: box(P[k]), b }])), hang = (...n) => Object.fromEntries(n.map(k => [k, { rect: box(P[k]), chain: k }]));
const at = (A, B, u, v = 0) => ARMS.frameAt(A, B)(u, v), turn = (A, B) => Math.atan2(B[1] - A[1], B[0] - A[0]);
const chain = (n, k, on, more) => ({ [n]: { on, pts: CLOTH.PTS[n], k, ...more } });
const BACK = ['panA', 'panB', 'pony', 'scarf2', 'scarf1'];
const FARARM = ['blade', 'handS', 'upperS', 'foreS'], NEARARM = ['handN', 'upperN', 'foreN', 'shoulderN'], HEADS = ['tie', 'head', 'bangs', 'scarf'];
const BODY = ['thighL', 'shinL', 'footL', 'hips', 'thighR', 'shinR', 'footR', 'panL', 'panC', 'panR', 'neck', 'chest', 'belly', 'obi'];
const RIG = {
  joints: { waist: J.waist, chest: J.chest, neck: J.neck, hat: J.hat, L: J.L, R: J.R, sword: J.sword, near: J.near, grip: at(J.sword[1], J.sword[2], 58), gripN: at(J.near[1], J.near[2], 58), angle: turn(J.sword[1], J.sword[2]) + PI / 2, butt: WEAPON.BUTT, sole: { L: [114, 36, 86], R: [114, 36, 84] } },
  pieces: { ...on('HEAD', 'head', 'headShout', 'headHurt', 'headClosed'), ...on('HAT', 'tie'), ...on('CHEST', 'neck', 'chest', 'scarf'), ...on('BELLY', 'belly'), ...on('HIPS', 'hips', 'obi'),
    ...on('S1', 'upperS'), ...on('S2', 'foreS'), ...on('SH', 'handS', 'handSFist', 'handSOpen'), ...on('N1', 'upperN', 'shoulderN'), ...on('N2', 'foreN'), ...on('NH', 'handN', 'handNFist', 'handNOpen'),
    ...on('L1', 'thighL'), ...on('L2', 'shinL'), ...on('LF', 'footL', 'footLToe'), ...on('R1', 'thighR'), ...on('R2', 'shinR'), ...on('RF', 'footR', 'footRToe'), ...hang('bangs', 'pony', 'scarf1', 'scarf2', 'panL', 'panC', 'panR', 'panB', 'panA') },
  chains: { ...chain('bangs', .92, 'HEAD'), ...chain('pony', .3, 'HAT'), ...chain('scarf1', .18, 'CHEST'), ...chain('scarf2', .15, 'CHEST'), ...chain('panL', .7, 'HIPS', { legs: 0 }), ...chain('panC', .6, 'HIPS', { legs: .35 }), ...chain('panR', .7, 'HIPS', { legs: 1 }), ...chain('panB', .35, 'HIPS'), ...chain('panA', .3, 'HIPS') },
  swaps: { face: { calm: 'head', shout: 'headShout', hurt: 'headHurt', closed: 'headClosed' }, handS: { grip: 'handS', fist: 'handSFist', open: 'handSOpen' }, handN: { rest: 'handN', grip: 'handN', fist: 'handNFist', open: 'handNOpen' }, footL: { flat: 'footL', toe: 'footLToe' }, footR: { flat: 'footR', toe: 'footRToe' } },
};
// The order of drawing, from the back to the front. main: her right arm before the body and behind her face, her left arm over all;
// face: both arms over her face (a guard, a hand at the mask); back: her left arm behind the body (thrown far back); far: her right arm behind it.
// Every drawing of a face, a hand or a foot is in the list, next to the others of its group: the game shows the one chosen.
const all = L => L.flatMap(n => { for (const g of Object.values(RIG.swaps)) { const v = [...new Set(Object.values(g))]; if (v[0] === n) return v; } return [n]; });
RIG.order = { main: [...BACK, ...BODY, ...FARARM, ...HEADS, ...NEARARM], face: [...BACK, ...BODY, ...HEADS, ...FARARM, ...NEARARM], back: [...BACK, ...NEARARM, ...BODY, ...FARARM, ...HEADS], far: [...BACK, ...FARARM, ...BODY, ...HEADS, ...NEARARM] };
for (const k in RIG.order) RIG.order[k] = all(RIG.order[k]);
module.exports = { J, RIG, parts: () => ({ ...P }), weapon: WEAPON.weapon, chain: WEAPON.chain, box };
