// The lantern's flesh: chest, belly, arms, legs. Each mass is a lantern of its own, with its bulbs; the ink says the muscles.
const A = require('./goriki-art-kit.js'), { FORMS } = require('./goriki-art-forms.js');
const { D, SUMI, lamp, bead, sumi, curl, limb, on, F, ribbon, stroke, path, shape, haze } = A, { SKIN, BLUE, MAGENTA, GREEN, YELLOW, VERM, PAPER } = D;

const chest = () => { const [back, far, near, cord] = FORMS.chest;
  let h = lamp(back.P, SKIN, { raw: 1, w: 16, mesh: { dir: Math.PI / 2, step: 86, cols: 8, bend: -.1 }, bulbs: [[640, -10, 210, 1], [330, 150, 150, .8], [860, 200, 120, .5]],
    dye: [[[900, 420, 170], VERM.mid, 42, .7], [[180, 330, 120], VERM.mid, 42, .8], [[560, 130, 130], VERM.mid, 42, .55]],
    ink: [
      [[[372, 66], [330, 104], [262, 128], [190, 160], [150, 214]], 15, { shade: -1 }],
      [[[236, 208], [196, 262], [190, 336], [214, 412]], 17, { shade: 1 }],
      [[[168, 250], [160, 306], [172, 352]], 11, { shade: 1 }],
      [[[826, 40], [856, 130], [850, 240], [862, 340], [836, 440], [790, 512]], 19, { shade: -1 }],
      [[[896, 250], [902, 340], [880, 430]], 11, { shade: 1 }],
      [[[560, 6], [650, -22], [742, 0], [806, 62]], 13, { shade: -1 }],
      [[[640, 60], [716, 74], [772, 122]], 11, { shade: -1 }],
      [[[596, 122], [650, 128], [704, 160]], 10, { shade: 1 }]] });
  h += lamp(far.P, SKIN, { raw: 1, w: 0, rim: 0, turn: .8, mesh: { dir: Math.PI / 2, step: 74, cols: 4, bend: .16 }, bulbs: [[318, 318, 130, 1]], glow: [[316, 310, 34, YELLOW.hot, .6]], dye: [[[420, 470, 80], VERM.mid, 26, .7]],
    ink: [[[[430, 226], [372, 204], [306, 204], [250, 232], [222, 290], [214, 372], [232, 446], [278, 498], [336, 516], [396, 498], [440, 456]], 22, { a: .3, b: .5, belly: .62, shade: -1.1 }]] });
  h += lamp(near.P, SKIN, { raw: 1, w: 0, rim: 0, turn: .9, mesh: { dir: Math.PI / 2, step: 82, cols: 5, bend: .13 }, bulbs: [[590, 344, 200, 1]], glow: [[570, 330, 56, YELLOW.hot, .7]], dye: [[[580, 340, 130], YELLOW.mid, 42, .8], [[790, 500, 90], MAGENTA.mid, 42, .7], [[470, 520, 70], VERM.mid, 26, .5]],
    ink: [[[[772, 250], [812, 320], [812, 412], [772, 498], [692, 552], [594, 566], [506, 544], [448, 494], [426, 430], [424, 330], [434, 256]], 26, { a: .25, b: .25, belly: .5, shade: 1 }],
      [[[436, 238], [510, 206], [606, 194], [704, 212], [766, 250]], 15, { a: .5, b: .1, shade: 1 }]] });
  // the breasts' curls, the hair of the ogre between them
  h += F(sumi(curl(664, 470, 30, 2.6, -1), 9, { a: .3, b: .4 }) + sumi(curl(304, 432, 22, .4, 1), 8, { a: .3, b: .4 }), SUMI);
  h += F(sumi([[470, 190], [450, 160], [470, 128]], 11, {}) + sumi([[520, 176], [512, 140], [536, 112]], 10, {}), SUMI);
  return h + twist(cord.rope, 15, [MAGENTA]); };
// a twisted cord: turns of paper, one colour and the other, a light in each
const twist = (P, r, M, o = {}) => { const Q = A.even2(A.lisse(P, 14), 2), L = Q.length - 1, at = (i, v) => { const a = Q[A.clamp(Math.round(i) - 1, 0, L)], b = Q[A.clamp(Math.round(i) + 1, 0, L)], q = Q[A.clamp(Math.round(i), 0, L)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, e = i < 0 ? i * 2 : i > L ? (i - L) * 2 : 0; return [q[0] - (b[1] - a[1]) / d * v + (b[0] - a[0]) / d * e, q[1] + (b[0] - a[0]) / d * v + (b[1] - a[1]) / d * e]; };
  const n = Math.max(2, Math.round(L * 2 / (r * (o.pitch || 1.25)))), s = L / n, lean = r * .42, sil = [], bump = i => r * (1 + .1 * Math.abs(Math.sin(Math.PI * i / s))); for (let i = 0; i <= L; i++) sil.push(at(i, -bump(i + lean))); for (let i = L; i >= 0; i--) sil.push(at(i, bump(i - lean)));
  const k = A.id(); let h = `<clipPath id="${k}"><path d="${path(sil)}"/></clipPath><g clip-path="url(#${k})">` + F(path(sil), M[0].low), seams = '';
  for (let j = -1; j <= n; j++) { const S = M[(j + 40) % M.length], nm = Object.keys(D).find(q => D[q] === S), c = [[0, -1.15], [.5, -1.2], [1, -1.15], [1, -.4], [1, .4], [1, 1.15], [.5, 1.2], [0, 1.15], [0, .4], [0, -.4]].map(([a, v]) => at((j + a) * s - lean * v + Math.sin(v * 2.2) * 1.2, v * r)); h += F(path(c), S.mid) + `<path d="${path(c)}" fill="url(#gaC${nm})"/><path d="${path(c)}" fill="url(#gaE${nm})"/>`; seams += ribbon([-1.2, -.6, 0, .6, 1.2].map(v => [...at(j * s - lean * v + Math.sin(v * 2.2) * 1.2, v * r), r * .07 + 1.3])); }
  return h + F(seams, SUMI) + '</g>' + F(A.runs(A.even(sil, 3), () => (o.w || 8) / 2), SUMI); };

const belly = () => { const [b] = FORMS.belly;
  return lamp(b.P, SKIN, { raw: 1, w: 17, mesh: { dir: Math.PI / 2, step: 84, cols: 7, bend: .13 }, bulbs: [[380, 690, 250, 1], [640, 750, 210, .85]], glow: [[380, 676, 74, YELLOW.hot, .75], [640, 740, 60, YELLOW.lit, .4]], dye: [[[430, 720, 210], YELLOW.mid, 42, .85], [[850, 930, 150], MAGENTA.mid, 42, .75], [[200, 960, 100], MAGENTA.mid, 42, .6], [[560, 420, 260], VERM.low, 42, .75]],
    ink: [
      [[[884, 590], [830, 640], [752, 656], [690, 640]], 15, { shade: 1 }], [[[894, 700], [836, 744], [770, 752]], 13, { shade: 1 }], [[[890, 830], [826, 872], [752, 878], [706, 862]], 14, { shade: 1 }],
      [[[168, 660], [206, 588], [280, 548], [360, 544], [430, 572]], 14, { shade: -1, a: .1 }], [[[172, 810], [220, 868], [300, 894], [392, 896]], 15, { shade: -1 }], [[[420, 948], [520, 958], [620, 934]], 12, { shade: -1 }],
      [[[546, 556], [566, 610], [556, 668]], 12, { shade: 1 }],
      [curl(378, 776, 36, -.2, 1, 1.5), 15, { a: .4, b: .5, wax: 0, shade: .8 }], [[[330, 744], [366, 722], [412, 730]], 9, { shade: 0 }], [[[342, 824], [384, 838], [428, 822]], 10, { shade: -1 }],
      // the old wound, sewn
      [[[528, 640], [580, 676], [622, 728], [690, 766], [742, 830]], 13, { a: .2, b: .1, shade: 1.2, c: MAGENTA.low }], ...[[548, 636, 524, 672], [582, 656, 556, 694], [612, 688, 582, 722], [638, 718, 608, 754], [670, 740, 646, 778], [704, 760, 680, 800], [738, 794, 706, 826]].map(([a, c, d, e]) => [[[a, c], [d, e]], 9, { a: .8, b: .8, shade: 0, wax: 0 }])] }); };

// ---------- the arms. q: told along the bone
const upper = (n, f, end, near) => { const q = L => on(f, L); return lamp(n.P, SKIN, { raw: 1, w: 15, fade: n.fade, mesh: { dir: [f(0, 0), f(1, 0)], step: 74, cols: 4, bend: .16 }, bulbs: [[...f(.06, -14), 124, 1], [...f(.72, 0), 92, .75]], glow: [[...f(.04, -10), 34, YELLOW.hot, .55]],
  dye: [[[...f(.04, -8), 70], YELLOW.mid, 26, .7], [[...f(.5, near ? -96 : 96), 44], MAGENTA.mid, 26, .6], [[...f(.42, near ? 60 : -60), 60], VERM.mid, 26, .7], [[...f(.1, 110), 60], VERM.mid, 26, .8]],
  ink: near ? [[q([[.17, -124], [.36, -84], [.52, -34], [.47, 14], [.34, 72], [.24, 122]]), 20, { a: .2, b: .1, belly: .5, shade: 1 }], [q([[-.16, -40], [.06, -52], [.3, -44]]), 11, { shade: 1 }], [q([[-.1, 34], [.1, 36], [.28, 24]]), 11, { shade: 1 }], [q([[.54, -52], [.7, -56], [.88, -48], [.98, -30]]), 13, { shade: 1 }], [q([[.48, 46], [.6, 62], [.78, 58], [.94, 36]]), 14, { shade: -1 }], [q(curlQ(.72, 6, 1)), 9, { shade: 0, wax: 0, a: .4, b: .5 }]]
    : [[q([[.22, -132], [.4, -92], [.49, -62], [.44, -8], [.3, 58], [.16, 114]]), 20, { a: .2, b: .1, belly: .5, shade: 1 }], [q([[-.14, -34], [.08, -48], [.32, -52]]), 11, { shade: 1 }], [q([[-.08, 40], [.12, 34], [.28, 4]]), 11, { shade: 1 }], [q([[.47, -72], [.62, -62], [.8, -46], [.95, -28]]), 14, { shade: 1 }], [q([[.44, 10], [.52, 40], [.68, 48], [.86, 30], [.96, 6]]), 13, { shade: -1 }]],
  join: [[f(1, 0), 66, SKIN.mid]], glow: [[...f(.98, -8), 36, SKIN.lit, .7]] }); };
const curlQ = (u, v, s) => curl(0, 0, 1, 1, s).map(([x, y]) => [u + x * .07, v + y * 22]);
const fore = (n, g, near) => { const q = L => on(g, L); return lamp(n.P, SKIN, { raw: 1, w: 15, mesh: { dir: [g(0, 0), g(1, 0)], step: 68, cols: 4, bend: .16 }, bulbs: [[...g(.46, -8), 116, 1]], dye: [[[...g(.5, -6), 56], YELLOW.mid, 26, .7], [[...g(.8, -70), 36], MAGENTA.mid, 26, .6], [[...g(.86, 30), 60], VERM.mid, 26, .8], [[...g(.4, 96), 40], VERM.mid, 26, .8]],
  ink: [[q([[.3, -92], [.4, -62], [.54, -42], [.7, -32], [.86, -28]]), 14, { shade: 1 }], [q([[.32, 88], [.44, 58], [.6, 42], [.8, 30]]), 14, { shade: -1 }], [q([[.42, 2], [.54, -8], [.68, 0], [.84, -4]]), 10, { shade: 1 }]],
  join: [[g(-.05, 0), 92, SKIN.mid]] }); };
const arm = (J, near) => { const [a, b, c] = near ? J.near : J.sword; return { upper: upper(FORMS[near ? 'upperN' : 'upperS'][0], limb(a, b), b, near), fore: fore(FORMS[near ? 'foreN' : 'foreS'][0], limb(b, c), near) }; };

// ---------- the legs: blue cloth, its waves kept in wax; the torn hem, the calf
const ring = ([x, y], r) => [...Array(25)].map((_, i) => [x + Math.cos(i / 24 * 6.283) * r, y + Math.sin(i / 24 * 6.283) * r]);
const wave = (x, y, r, s = 1) => [curl(x, y, r, Math.PI * (s > 0 ? 1 : 0), s, .95), curl(x, y, r * .66, Math.PI * (s > 0 ? 1 : 0), s, .8)];
const leg = (J, s) => { const L = [FORMS['thigh' + s][0], ...FORMS['shin' + s]], [H, k, e] = J, f = limb(H, k), g = limb(k, e), q = L => on(f, L), z = L => on(g, L);
  const w = (F0, u, v, r, s) => wave(...F0(u, v), r, s).map((l, i) => [l, 5.4 - i, { a: .7, b: .4 }]);
  const thigh = lamp(L[0].P, BLUE, { raw: 1, w: 16, fade: L[0].fade, waxc: '#f2fbff', mesh: { dir: [H, k], step: 82, cols: 4, bend: .15 }, bulbs: [[...f(.35, -24), 150, .95], [...f(.95, 0), 90, .5]], dye: [[[...f(.5, 90), 80], MAGENTA.mid, 42, .75], [[...f(.1, -90), 70], GREEN.mid, 26, .7]],
    wax: [[ring(k, 50), 6, { a: 1, b: 1 }], ...[0, 1, 2].map(i => [curl(k[0] + Math.cos(i * 2.094) * 17, k[1] + Math.sin(i * 2.094) * 17, 24, i * 2.094 - .4, 1, .62), 9, { a: .15, b: .9, belly: .8 }]), ...w(f, .3, -46, 44, 1), ...w(f, .5, 50, 38, -1), ...w(f, .04, 34, 40, 1), [q([[.62, -100], [.7, -40], [.66, 20], [.74, 88]]), 5, {}], [q([[.7, -98], [.78, -40], [.74, 20], [.82, 84]]), 4, {}]],
    ink: [[q([[.46, -118], [.64, -64], [.68, -8], [.56, 60]]), 15, { shade: 1 }], [q([[.76, -96], [.88, -44], [.86, 4]]), 12, { shade: 1 }], [q([[.9, 92], [.82, 52], [.9, 18]]), 13, { shade: -1 }]],
    join: [[k, 76, BLUE.mid]], glow: [[k[0] - 6, k[1] - 8, 44, BLUE.lit, .9], [k[0] - 6, k[1] - 8, 18, BLUE.hot, .8]] });
  const calf = lamp(L[1].P, SKIN, { raw: 1, w: 14, mesh: { dir: [k, e], step: 62, cols: 3, bend: .16 }, bulbs: [[...g(.62, -8), 84, 1]], dye: [[[...g(1, 40), 50], VERM.mid, 26, .8], [[...g(.4, 0), 70], VERM.low, 26, .8]], ink: [[z([[.44, -30], [.62, -20], [.8, -24], [.98, -22]]), 12, { shade: 1 }], [z([[.5, 52], [.68, 50], [.84, 30]]), 12, { shade: -1 }]] });
  const hem = lamp(L[2].P, BLUE, { raw: 1, w: 15, waxc: '#f2fbff', mesh: { dir: [k, e], step: 70, cols: 4, bend: .16 }, bulbs: [[...g(.02, -14), 104, .8]], dye: [[[...g(.36, 0), 66], MAGENTA.mid, 26, .85], [[...g(.4, -80), 40], VERM.mid, 16, .7]],
    wax: [[z([[.16, -96], [.22, -40], [.19, 20], [.24, 96]]), 5, {}], [z([[.36, -88], [.41, -56], [.35, -24], [.42, 10], [.36, 44], [.4, 84]]), 5.5, { a: .8, b: .6 }]], ink: [[z([[-.02, -46], [.14, -40], [.34, -38]]), 12, { shade: 1 }], [z([[0, 44], [.16, 30], [.36, 26]]), 12, { shade: 1 }]], join: [[k, 66, BLUE.mid]] });
  return { thigh, shin: calf + hem + L.slice(3).map(n => twist(n.rope, n.r, [YELLOW, D.GOLD], { w: 7 })).join('') }; };
module.exports = { chest, belly, arm, leg, twist };
