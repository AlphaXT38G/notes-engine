// Kage in lacquer: her arms (outlines of kage-arms.js). S: her right arm, far; N: her left arm, near us, in armour.
const K = require('./kage-kit.js'), A = require('./kage-art-kit.js'), ARMS = require('./kage-arms.js'), { cord } = require('./kage-art-body.js'), hands = require('./kage-art-hands.js');
const { F, mix, flat, ribbon, stroke, limb, M, GOLD, GILT, lac, dust, gleam, turn, gem, sea, soft } = A, PI = Math.PI;
module.exports = J => { const p = {}, [S0, S1, S2] = J.sword, [N0, N1, N2] = J.near;
  // ---------- the far arm: a sleeve of lacquer hemmed with gold, golden mail under it
  { const f = limb(S0, S1, { ra: 40, rb: 29, front: [[0, -40], [60, -41], [120, -36], [170, -31], [207, -29]], back: [[0, 40], [60, 40], [110, 37], [160, 31], [207, 29]] }), g = f.L;
    const arm = lac(f.O, M.RF, { gilt: 4.4, over: sea((u, v) => f(u, v), 84, 250, -46, 46, 10) + soft(7, F(f.band(60, 250, .68, 1.1), '#08040e', .85) + F(f.band(60, 142, -.1, 1.1), '#08040e', .7)) + soft(4, F(gleam(f, 130, 236, .26, .07), '#cfc8f2', .4)) });
    const sleeve = lac(g([[-45, -10], [-36, -32], [-10, -47], [36, -50], [82, -50], [116, -52, 1], [124, -2], [116, 47, 1], [82, 45], [40, 46], [-4, 46], [-34, 32], [-45, 10]]), M.RO, { gilt: 7, sheen: [[g([[-30, -14], [-16, -32], [30, -37], [96, -36], [100, -18], [30, -14], [-10, -8]])]], re: [g([[-10, 34, 1], [40, 34], [100, 34, 1], [100, 44, 1], [-6, 44, 1]])], dust: [[g([[30, -60, 1], [130, -60, 1], [130, 60, 1], [30, 60, 1]]), f(118, 0), f(44, 6), .7]], folds: [[g([[-14, 16], [26, 4], [64, -6], [98, -18]]), 2.6], [g([[-4, 36], [34, 28], [74, 28]]), 2.4, 7]] });
    const hem = lac(g([[104, -52, 1], [120, -52, 1], [128, -2], [120, 48, 1], [104, 48, 1], [111, -2]]), M.NA, { fill: GILT, gilt: 0, lines: [[g([[112, -48], [119, -2], [112, 44]]), 1.8, '#6b3b14']], dusk: [g([[100, 26, 1], [130, 26, 1], [124, 54, 1], [100, 54, 1]])] });
    p.upperS = arm + sleeve + hem; }
  { const f = limb(S1, S2, { ra: 32, rb: 20, front: [[0, -32], [34, -35], [80, -32], [130, -25], [184, -20]], back: [[0, 32], [30, 34], [70, 33], [120, 26], [184, 20]] }), g = f.L;
    let turns = ''; for (let i = 0; i < 8; i++) turns += turn(f, -36 + i * 27, 29, { bulge: i ? 9 : 4, tilt: i % 2 ? -11 : 8, w: 2.4 });
    const arm = lac(f.O, M.NA, { gilt: 5, over: turns + soft(4, F(f.band(-40, 220, .74, 1.1), '#08040e', .55)) });
    // the bracer: a sleeve of black lacquer laced in vermilion between two rods of gold
    const B = lac(g([[34, -38, 1], [90, -36], [146, -28, 1], [153, 0], [146, 27, 1], [90, 35], [34, 38, 1], [42, 0]]), M.RO, { gilt: 6.8, sheen: [[g([[46, -29, 1], [90, -29], [138, -22, 1], [138, -12, 1], [90, -16], [48, -16, 1]]), 1, 4]], re: [g([[46, 29, 1], [90, 28], [140, 20, 1], [140, 25, 1], [90, 33], [46, 35, 1]])] });
    const rod = v => lac(g([[52, v - 4.6, 1], [92, v - 5], [132, v - 4, 1], [135, v], [132, v + 4, 1], [92, v + 5], [52, v + 4.6, 1], [50, v]]), M.NA, { fill: GILT, gilt: 0, ink: 3, lines: [[g([[56, v - 1.6], [128, v - 1.6]]), 1.6, GOLD.hi]] });
    let lace = ''; for (let i = 0; i < 4; i++) { const u = 56 + i * 20; lace += cord(g([[u, -7], [u + 11, 7]]), 4.4) + cord(g([[u + 11, -7], [u, 7]]), 4.4); }
    p.foreS = arm + B + rod(-20) + rod(19) + lace + turn(f, 165, 12, { m: M.SH, bulge: 5, tilt: 3, k0: -.1, k1: 1.1 }) + turn(f, 178, 11, { m: M.SH, bulge: 5, tilt: -2, k0: -.1, k1: 1.1 }); }

  // ---------- the near arm: a great wave on the dome of the shoulder, two plates laced under it
  { const f = limb(N0, N1, { ra: 40, rb: 30, front: [[0, -40], [50, -40], [110, -37], [160, -32], [206, -30]], back: [[0, 40], [60, 42], [110, 39], [160, 33], [206, 30]] }), g = f.L;
    p.upperN = lac(f.O, M.RF, { gilt: 5, over: sea((u, v) => f(u, v), 60, 250, -46, 46, 10) + soft(7, F(f.band(-40, 250, .66, 1.1), '#08040e', .85) + F(f.band(60, 150, -.1, 1.1), '#08040e', .7)) }) + turn(f, 146, 15, { bulge: 10, tilt: 4 });
    const plate = (u0, u1, w0, w1, dip) => lac(g([[u0, -w0, 1], [u1 - 14, -w1], [u1, -w1 + 5, 1], [u1 + dip * .6, -w1 * .45], [u1 + dip, 0, 1], [u1 + dip * .6, w1 * .45], [u1, w1 - 5, 1], [u1 - 14, w1], [u0, w0, 1]]), M.RO, { gilt: 7.4, sheen: [[g([[u0 + 4, -w0 + 12, 1], [u1 - 8, -w1 + 13, 1], [u1 - 2, -w1 * .4, 1], [u0 + 4, -w0 * .4, 1]]), 1, 4]], re: [g([[u0, w0 - 14, 1], [u1 - 8, w1 - 15, 1], [u1 - 8, w1 - 8, 1], [u0, w0 - 7, 1]])] });
    const red = u => [-27, -18, 15, 24].map(v => cord(g([[u, v], [u + 13, v * .98]]), 5.6)).join('');
    p.shoulderN = plate(84, 122, 50, 47, 13) + red(101) + plate(50, 92, 55, 52, 14) + red(70)
      + lac(g([[-58, 0], [-52, -30], [-28, -53], [6, -60], [40, -58], [54, -54, 1], [64, -26], [70, 0, 1], [64, 26], [54, 53, 1], [40, 57], [6, 60], [-28, 52], [-52, 30]]), M.RO, { gilt: 8.6, sheen: [[g([[-42, -20], [-26, -40], [6, -47], [36, -45], [38, -34], [8, -32], [-20, -22], [-34, -8]])]], re: [g([[-30, 44, 1], [10, 50], [46, 46, 1], [48, 38, 1], [10, 42], [-26, 36, 1]])], over: wave(f) }); }
  { const f = limb(N1, N2, { ra: 33, rb: 22, front: [[0, -33], [40, -36], [90, -32], [140, -25], [185, -22]], back: [[0, 33], [40, 36], [90, 33], [140, 26], [185, 22]] }), g = f.L;
    const sleeve = lac(f.O, M.RF, { gilt: 5, sheen: [[gleam(f, -20, 200, .3, .1), .7]] });
    const hook = (u, l) => lac(g([[u, 26, 1], [u - 4, 26 + l * .5], [u - 20, 28 + l, 1], [u + 14, 26 + l * .66], [u + 26, 24, 1]]), M.NA, { fill: GILT, gilt: 0, ink: 3.6, dusk: [g([[u + 18, 24, 1], [u + 10, 26 + l * .6], [u - 14, 29 + l, 1], [u + 40, 26 + l, 1]])], lines: [[g([[u + 4, 28], [u + 1, 26 + l * .5], [u - 13, 24 + l]]), 2, GOLD.hi]] });
    const guard = (u0, u1, w0, w1, dip) => lac(g([[u0, -w0, 1], [mix(u0, u1, .5), -mix(w0, w1, .5) - 2], [u1, -w1, 1], [u1 + dip * .7, -w1 * .4], [u1 + dip, 0, 1], [u1 + dip * .7, w1 * .4], [u1, w1, 1], [mix(u0, u1, .5), mix(w0, w1, .5) + 2], [u0, w0, 1], [u0 + 6, 0]]), M.RO, { gilt: 6.8, sheen: [[g([[u0 + 6, -w0 * .7, 1], [u1 - 4, -w1 * .7, 1], [u1, -w1 * .3, 1], [u0 + 8, -w0 * .28, 1]]), 1, 4]], re: [g([[u0 + 4, w0 * .78, 1], [u1 - 4, w1 * .74, 1], [u1 - 4, w1 * .9, 1], [u0 + 4, w0 * .94, 1]])] });
    p.foreN = [[40, 40], [76, 34], [110, 27]].map(q => hook(...q)).join('') + sleeve + turn(f, 162, 24, { bulge: 7, k0: -.14, k1: 1.14 }) + guard(118, 158, 31, 27, 9) + guard(76, 126, 36, 32, 10) + guard(24, 84, 39, 37, 11)
      + lac(g([[-38, 0], [-32, -22], [-10, -37], [18, -36], [38, -22], [50, 0, 1], [38, 22], [18, 36], [-10, 37], [-32, 22]]), M.RO, { gilt: 7.4, sheen: [[g([[-26, -12], [-10, -26], [16, -26], [28, -18], [10, -14], [-12, -8]]), 1, 4]], re: [g([[-20, 22, 1], [16, 26], [36, 16, 1], [18, 32], [-8, 32]])], over: gem(f(7, 1), 9, 14, f.dir - PI / 2, 3) }); }
  const hs = hands(ARMS.frameAt(S1, S2)).S, hn = hands(ARMS.frameAt(N1, N2)).N;
  return Object.assign(p, { handS: hs.grip, handSFist: hs.fist, handSOpen: hs.open, handN: hn.grip, handNFist: hn.fist, handNOpen: hn.open }); };

// the great wave of the shoulder, in the frame of the arm: x to the right, y down it. A body of dark water, the lines of its back in gold, a
// crest that curls over and lets go of its foam: hooks of gold, drops of mother-of-pearl
const wave = f => { const q = L => L.map(p => [...f(p[1], p[0]), ...p.slice(2)]), G = (L, w, c = GILT, e = {}) => F(stroke(q(L), w, { a: .3, b: .1, ...e }), c);
  const back = [[66, -6], [48, -22], [24, -33], [-4, -31], [-26, -17], [-37, 4], [-34, 25], [-19, 36], [-3, 30], [1, 17], [-8, 9], [-17, 15]];
  let s = F(flat(q([[70, -4, 1], [48, -22], [24, -33], [-4, -31], [-26, -17], [-37, 4], [-34, 25], [-19, 36], [-3, 30], [1, 17], [-8, 9], [-17, 15], [-12, 2], [0, -4], [14, 4], [20, 22], [12, 44], [-14, 58], [-60, 62, 1], [-60, 84, 1], [70, 84, 1]])), '#0c1a3a') + soft(7, F(flat(q([[40, -10], [14, -18], [0, -8], [20, 4], [30, 30], [52, 20]])), '#2b6a86', .7));
  // the lines of the water, led by the back of the wave
  for (let i = 1; i < 6; i++) s += G([[68, -6 + i * 13], [48, -20 + i * 11.6], [30, -28 + i * 9.6], [12 + i * 1.6, -25 + i * 7.4], [-6 + i * 4.6, -14 + i * 4.6]], 3 - i * .2, GOLD.c, { a: .2, b: .04 });
  s += G([[-62, 60], [-36, 60], [-12, 57], [12, 44], [20, 22], [14, 4], [2, -4]], 4) + G([[-60, 72], [-20, 70], [12, 62], [30, 44]], 2.8, GOLD.c) + G(back, 6.4);
  // the hooks of the foam, along the crest: [where it starts, how far it bends]
  for (const [x, y, a, r] of [[-20, -22, -2.5, 15], [-34, -8, -2.9, 16], [-38, 10, 2.9, 15], [-32, 28, 2.45, 14], [-17, 37, 1.9, 12]]) { const e = (l, t) => [x + Math.cos(a + t) * l, y + Math.sin(a + t) * l]; s += F(ribbon(K.line([[...e(-2, 0), 3.4], [...e(r * .5, .1), 3.2], [...e(r * .92, -.28), 2.1], [...e(r * .98, -.75), .4]].map(p => [...q([p])[0]])).map(p => p)), GILT); }
  for (const [x, y, r, k] of [[-46, 24, 3, 0], [-40, 42, 2.4, 1], [-24, 52, 3, 5], [-47, -12, 2.4, 3], [-33, -34, 2.6, 0]]) { const c = f(y, x); s += `<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="${r}" fill="${k === 1 || k === 3 ? GOLD.hi : A.PEARL[k]}"/>`; }
  return s; };
