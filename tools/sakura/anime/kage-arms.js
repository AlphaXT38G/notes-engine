// Kage's arms, each half drawn along its bone. S: her right arm (far): a short sleeve over mail, the forearm bound in cloth under a leather bracer.
// N: her left arm (near): iron from the shoulder to the hand, three hooks on the forearm to catch a blade.
const K = require('./kage-kit.js'), hands = require('./kage-hands.js');
const { I, INK, NIGHT, F, mix, path, flat, line, ribbon, stroke, piece, frame, limb, wrap, mail, rivet, blend } = K, PI = Math.PI;
module.exports = J => {
  const { CL, CF, VI, RE, IR, LE, BA, ML, GO, SK } = NIGHT, p = {}, [S0, S1, S2] = J.sword, [N0, N1, N2] = J.near;
  // ---------- the far arm
  { const f = limb(S0, S1, { ra: 40, rb: 29, front: [[0, -40], [60, -41], [120, -36], [170, -31], [207, -29]], back: [[0, 40], [60, 40], [110, 37], [160, 31], [207, 29]] });
    const arm = piece(f.O, ML, { over: mail((u, v) => f(u, v + 5 * Math.sin((v + 40) / 80 * PI) * 0), 84, 246, -46, 46, 9.4) + F(f.band(60, 246, .66, 1.1), ML.cn, .62) + F(f.band(60, 140, -.1, 1.1), ML.cn, .55), moon: 7, warm: 4 });
    const g = f.L, sleeve = piece(g([[-45, -10], [-36, -32], [-10, -47], [36, -50], [82, -50], [116, -52, 1], [124, -2], [116, 47, 1], [82, 45], [40, 46], [-4, 46], [-34, 32], [-45, 10]]), CL, {
      lit: [g([[-50, -10, 1], [-30, -10], [20, -20], [70, -24], [122, -26, 1], [122, -60, 1], [20, -60, 1], [-40, -50, 1]]), g([[10, -6, 1], [60, -2], [104, -4, 1], [104, 10, 1], [60, 10]])],
      shade: [g([[-50, 14, 1], [-10, 26], [40, 22], [80, 26], [126, 20, 1], [126, 60, 1], [-50, 60, 1]])], deep: [g([[-20, 40, 1], [40, 36], [126, 36, 1], [126, 60, 1], [-20, 60, 1]])],
      folds: [[g([[-16, 10], [24, 0], [62, -14], [96, -34]]), 12, { c: 1 }], [g([[-6, 34], [34, 26], [76, 28]]), 10, { c: -1, t: 4 }]], moon: 8, warm: 4.4,
      over: '' });
    const hem = piece(g([[104, -52, 1], [120, -52, 1], [128, -2], [120, 48, 1], [104, 48, 1], [111, -2]]), VI, { lit: [g([[100, -56, 1], [124, -56, 1], [130, -18, 1], [106, -18, 1]])], shade: [g([[100, 16, 1], [130, 16, 1], [124, 54, 1], [100, 54, 1]])], w: 4.4, moon: 4, warm: 4 });
    p.upperS = arm + sleeve + hem; }
  { const f = limb(S1, S2, { ra: 32, rb: 20, front: [[0, -32], [34, -35], [80, -32], [130, -25], [184, -20]], back: [[0, 32], [30, 34], [70, 33], [120, 26], [184, 20]] });
    let turns = ''; for (let i = 0; i < 8; i++) turns += wrap(f, -36 + i * 27, 30, BA, { bulge: i ? 9 : 4, tilt: i % 2 ? -11 : 8, w: 3.2 });
    const arm = piece(f.O, BA, { over: turns + F(f.band(-40, 220, t => .7 - .05 * Math.sin(t * 9), 1.1), BA.cn, .5), moon: 6, warm: 4 });
    // the bracer: leather, a red lace, two iron strips
    const g = f.L, B = piece(g([[34, -38, 1], [90, -36], [146, -28, 1], [153, 0], [146, 27, 1], [90, 35], [34, 38, 1], [42, 0]]), LE, { lit: [g([[30, -44, 1], [150, -34, 1], [152, -14, 1], [90, -16], [38, -18, 1]])], shade: [g([[40, 10, 1], [90, 12], [154, 8, 1], [150, 40, 1], [30, 46, 1]])], deep: [g([[40, 27, 1], [90, 25], [150, 18, 1], [150, 40, 1], [30, 46, 1]])], w: 4.8, moon: 6, warm: 5,
      lines: [[g([[43, -38], [51, 0], [43, 38]]), 2.6], [g([[137, -32], [144, 0], [137, 30]]), 2.6]] });
    const strip = v => piece(g([[52, v - 5, 1], [92, v - 5.4], [132, v - 4.4, 1], [135, v], [132, v + 4.4, 1], [92, v + 5.4], [52, v + 5, 1], [54, v]]), IR, { lit: [g([[46, v - 8, 1], [140, v - 8, 1], [140, v, 1], [46, v, 1]])], w: 3.8, moon: 2.6, warm: 0 }) + rivet(...f(60, v), 2.4, GO) + rivet(...f(126, v), 2.2, GO);
    let lace = ''; for (let i = 0; i < 4; i++) { const u = 56 + i * 20; lace += stroke(g([[u, -4], [u + 10, 8]]), 4, { a: .8, b: .8 }) + stroke(g([[u + 10, -4], [u, 8]]), 4, { a: .8, b: .8 }); }
    p.foreS = arm + B + strip(-21) + strip(19) + F(lace, RE.cj) + wrap(f, 166, 11, RE, { bulge: 5, tilt: 3, k0: -.1, k1: 1.1 }) + wrap(f, 178, 11, RE, { bulge: 5, tilt: -2, k0: -.1, k1: 1.1 }); }

  // ---------- the near arm
  { const f = limb(N0, N1, { ra: 40, rb: 30, front: [[0, -40], [50, -40], [110, -37], [160, -32], [206, -30]], back: [[0, 40], [60, 42], [110, 39], [160, 33], [206, 30]] });
    p.upperN = piece(f.O, ML, { over: mail((u, v) => f(u, v), -20, 246, -46, 46, 9.4) + F(f.band(-40, 246, .6, 1.1), ML.cn, .66) + F(f.band(60, 150, -.1, 1.1), ML.cn, .5), moon: 6, warm: 5 }) + wrap(f, 146, 15, LE, { bulge: 10, tilt: 4 }) + rivet(...f(163, -4), 3, GO);
    // the shoulder: three plates, one over the other like a beetle's back
    const g = f.L, plate = (u0, u1, w0, w1, dip) => piece(g([[u0, -w0, 1], [u1 - 14, -w1], [u1, -w1 + 5, 1], [u1 + dip * .6, -w1 * .45], [u1 + dip, 0, 1], [u1 + dip * .6, w1 * .45], [u1, w1 - 5, 1], [u1 - 14, w1], [u0, w0, 1]]), IR, { lit: [g([[u0 - 5, -w0 - 6, 1], [u1 + 4, -w1 - 6, 1], [u1 + dip * .7, -w1 * .36, 1], [u0, -w0 * .3, 1]])], shade: [g([[u0, w0 * .22, 1], [u1 + dip, 0, 1], [u1 + 8, w1 + 8, 1], [u0, w0 + 8, 1]]), g([[u1 - 17, -w1 - 4, 1], [u1 - 12 + dip, 0, 1], [u1 - 17, w1 + 4, 1], [u1 + 30, w1, 1], [u1 + 30, -w1, 1]])], deep: [g([[u0, w0 * .62, 1], [u1 + 6, w1 * .6, 1], [u1 + 8, w1 + 8, 1], [u0, w0 + 8, 1]])], lines: [[g([[u1 - 9, -w1 + 5], [u1 - 8 + dip * .6, -w1 * .45], [u1 - 8 + dip, 0]]), 2.4, IR.cl]], moon: 5, warm: 6, w: 5 }) + rivet(...f(u1 - 14, -w1 + 13), 2.8, GO) + rivet(...f(u1 - 14, w1 - 13), 2.8, GO);
    const red = u => [-27, -19, 14, 22].map(v => F(stroke(g([[u, v], [u + 13, v * .98]]), 8.4, { a: .9, b: .9 }), INK) + F(stroke(g([[u, v], [u + 13, v * .98]]), 5, { a: .9, b: .9 }), v < 0 ? RE.cj : RE.c)).join(''); // the red silk that laces one plate to the next
    const dome = piece(g([[-58, 0], [-52, -30], [-28, -53], [6, -60], [40, -58], [54, -54, 1], [64, -26], [70, 0, 1], [64, 26], [54, 53, 1], [40, 57], [6, 60], [-28, 52], [-52, 30]]), IR, {
      lit: [g([[-64, -4, 1], [-30, -14], [20, -12], [70, -6, 1], [60, -64, 1], [-60, -64, 1]])], bright: [g([[-40, -26, 1], [-22, -40], [8, -46], [40, -45, 1], [10, -36], [-20, -28]])],
      shade: [g([[-56, 16, 1], [0, 20], [74, 4, 1], [66, 70, 1], [-60, 70, 1]]), g([[38, -62, 1], [54, -26], [59, 0, 1], [54, 26], [38, 62, 1], [80, 60, 1], [80, -60, 1]])], deep: [g([[-40, 42, 1], [10, 42], [62, 32, 1], [60, 70, 1], [-50, 70, 1]])],
      lines: [[g([[-58, 0], [0, 3], [68, 0]]), 3.6], [g([[45, -56], [56, -26], [61, 0], [56, 26], [45, 55]]), 2.6]], moon: 7, warm: 7, w: 5.4 }) + [[34, -42], [44, -14], [44, 14], [34, 42]].map(q => rivet(...f(...q), 3, GO)).join('');
    p.shoulderN = plate(84, 122, 50, 47, 13) + red(101) + plate(50, 92, 55, 52, 14) + red(70) + dome; }
  { const f = limb(N1, N2, { ra: 33, rb: 22, front: [[0, -33], [40, -36], [90, -32], [140, -25], [185, -22]], back: [[0, 33], [40, 36], [90, 33], [140, 26], [185, 22]] }), g = f.L;
    const sleeve = piece(f.O, LE, { lit: [f.band(-40, 220, -.1, .3)], shade: [f.band(-40, 220, .6, 1.1)], moon: 5, warm: 5 });
    // three hooks behind the forearm, the longest near the elbow
    const hook = (u, l) => piece(g([[u, 26, 1], [u - 4, 26 + l * .5], [u - 20, 28 + l, 1], [u + 14, 26 + l * .66], [u + 26, 24, 1]]), IR, { lit: [g([[u, 24, 1], [u - 4, 26 + l * .5], [u - 21, 28 + l, 1], [u + 4, 26 + l * .6], [u + 10, 24, 1]])], shade: [g([[u + 16, 24, 1], [u + 8, 26 + l * .6], [u - 14, 27 + l, 1], [u + 40, 26 + l, 1]])], w: 4.4, moon: 3, warm: 3.4 });
    const hooks = hook(40, 40) + hook(76, 34) + hook(110, 27);
    const guard = (u0, u1, w0, w1, dip, o = {}) => piece(g([[u0, -w0, 1], [mix(u0, u1, .5), -mix(w0, w1, .5) - 2], [u1, -w1, 1], [u1 + dip * .7, -w1 * .4], [u1 + dip, 0, 1], [u1 + dip * .7, w1 * .4], [u1, w1, 1], [mix(u0, u1, .5), mix(w0, w1, .5) + 2], [u0, w0, 1], [u0 + (o.up || 6), 0]]), IR, { lit: [g([[u0 - 4, -w0 - 6, 1], [u1 + 4, -w1 - 6, 1], [u1 + dip * .9, -w1 * .2, 1], [u0, -w0 * .16, 1]])], bright: [g([[u0 + 9, -w0 * .72, 1], [u1 - 9, -w1 * .74, 1], [u1 - 9, -w1 * .5, 1], [u0 + 9, -w0 * .44, 1]])], shade: [g([[u0, w0 * .26, 1], [u1 + dip, w1 * .1, 1], [u1 + 6, w1 + 8, 1], [u0, w0 + 8, 1]])], deep: [g([[u0, w0 * .68, 1], [u1 + 6, w1 * .66, 1], [u1 + 6, w1 + 8, 1], [u0, w0 + 8, 1]])], lines: [[g([[u0, 0], [u1 + dip, 0]]), 3], [g([[u1 - 6, -w1], [u1 - 6 + dip * .7, -w1 * .4], [u1 - 6 + dip, 0], [u1 - 6 + dip * .7, w1 * .4], [u1 - 6, w1]]), 2.2]], moon: 4.4, warm: 5.4, w: 4.8 });
    const cuff = wrap(f, 162, 24, LE, { bulge: 7, k0: -.14, k1: 1.14 }), plates = guard(118, 158, 31, 27, 9) + guard(76, 126, 36, 32, 10) + guard(24, 84, 39, 37, 11);
    const cop = piece(g([[-38, 0], [-32, -22], [-10, -37], [18, -36], [38, -22], [50, 0, 1], [38, 22], [18, 36], [-10, 37], [-32, 22]]), IR, { lit: [g([[-42, -2, 1], [0, -4], [50, 0, 1], [40, -44, 1], [-40, -44, 1]])], bright: [g([[-24, -15, 1], [-6, -27], [16, -26, 1], [2, -18], [-14, -11]])], shade: [g([[-36, 12, 1], [8, 13], [50, 2, 1], [40, 46, 1], [-40, 46, 1]])], lines: [[g([[-38, 0], [6, 1], [50, 0]]), 3.4]], moon: 5, warm: 6, w: 5 }) + [[-14, 24], [20, 23], [20, -23]].map(q => rivet(...f(...q), 2.7, GO)).join('');
    p.foreN = hooks + sleeve + cuff + plates + cop; }

  // ---------- the hands
  const hs = hands(frameAt(S1, S2)).S, hn = hands(frameAt(N1, N2)).N;
  Object.assign(p, { handS: hs.grip, handSFist: hs.fist, handSOpen: hs.open, handN: hn.grip, handNFist: hn.fist, handNOpen: hn.open });
  return p;
};
// the frame of a hand: from the wrist, along the forearm
const frameAt = (A, B) => { const f = frame(A, B), l = f.len; return (u, v) => f(l + u, v); };
module.exports.frameAt = frameAt;
if (require.main === module) (async () => { const { shoot } = await import('./samurai-shot.mjs'), { J } = require('./kage-front34.js'), k = 2.2, p = module.exports(J); process.env.MAXMS = '55000';
  await shoot([{ svg: ['handS', 'foreS'].map(n => p[n]).reverse().reverse().join('') .replace(/^/, p.upperS) + p.upperN + p.handN + p.foreN + p.shoulderN, w: 560 * k, h: 560 * k, box: '240 430 560 560', bg: '#4a4a8c', out: 'kage/arms.jpg' }]); process.exit(0); })();
