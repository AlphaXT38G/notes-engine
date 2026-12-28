// Tetsu (鉄), the temple's bare-fisted boxer, three quarters front, facing left. parts('night'): his pieces; RIG: joints, bones, chains, orders.
const K = require('./tetsu-sculpt.js'), M = require('./tetsu-model.js'), K2 = require('./tetsu-kit.js'), { NIGHT, F, ribbon } = K2, { look } = require('./tetsu-look.js'), C = require('./tetsu-cloth.js'), H = require('./tetsu-head.js');
const { yawed, along } = K;
// the rectangle of each piece, measured on the drawing by tetsu-rects.mjs
const SIZES = (() => { try { return JSON.parse(require('fs').readFileSync(require('path').join(__dirname, 'tetsu-rects.json'), 'utf8')); } catch (e) { return {}; } })();
const rects = (view, P) => Object.fromEntries(Object.entries(P).map(([n, o]) => [n, { rect: (SIZES[view] || {})[n] || [-200, 0, 1400, 1536], ...o }]));
const J = {
  waist: [555, 736], chest: [555, 610], neck: [530, 330], hat: [592, 246],
  L: [[486, 828], [448, 1118], [422, 1390]], R: [[630, 828], [676, 1118], [704, 1392]],
  sword: [[394, 434], [328, 676], [206, 860]], near: [[724, 434], [784, 676], [716, 892]],
};
const T = { ...yawed([555, 0, 0], 30), trunk: 1 }, ln = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]), around = (r, ...P) => { const x = P.map(p => p[0]), y = P.map(p => p[1]), a = Math.min(...x) - r, b = Math.min(...y) - r; return [a, b, Math.max(...x) + r - a, Math.max(...y) + r - b]; };
const end = (a, b, r) => ({ p: a, d: [b[0] - a[0], b[1] - a[1]], r });
// a hand or a foot goes on in the line of its limb
const on = (a, b, l, turn = 0) => { const t = Math.atan2(b[1] - a[1], b[0] - a[0]) + turn; return [b[0] + Math.cos(t) * l, b[1] + Math.sin(t) * l]; };
const ROLL = 58, SPEC = {};
// the muscles' lines go quiet over the peony and the carp
const quiet = (x, y) => { const d = Math.hypot((x - 742) / 62, (y - 520) / 96); return d < .8 ? 0 : d > 1.2 ? 1 : (d - .8) / .4; };
// old wounds, on bare skin: [line, width, stitches]
const scars = L => L.map(([P, w, n = 0]) => { const Q = K2.lisse(P, 10), s = K2.stroke, c = NIGHT.SK; let h = F(s(P.map(p => [p[0] + 2, p[1] + 1.4]), w + 2.4, { a: .1, b: .08 }), c.cn, .8) + F(s(P, w, { a: .1, b: .08 }), '#f0c3b8'); for (let i = 1; i <= n; i++) { const k = Math.round(i / (n + 1) * (Q.length - 1)), a = Q[k - 1], b = Q[k + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = -(b[1] - a[1]) / l * w * 1.7, y = (b[0] - a[0]) / l * w * 1.7; h += F(s([[Q[k][0] - x, Q[k][1] - y], [Q[k][0] + x, Q[k][1] + y]], 2.6, { a: .3, b: .3 }), c.cn); } return h; }).join('');
// the front shoulder parted from the breast: seen when that arm is thrown back or up
const CAP = F(K2.wedge([[418, 380], [409, 420], [402, 456], [388, 486]], 26, { c: -1 }), NIGHT.SK.co) + F(K2.wedge([[420, 380], [411, 420], [404, 456], [390, 488]], 11, { c: -1 }), NIGHT.SK.cn) + F(K2.stroke([[421, 378], [412, 418], [405, 454], [390, 486]], 5, { a: .1, b: .2 }), NIGHT.SK.t) + F(K2.sh([[362, 398], [374, 390], [382, 398], [376, 416], [364, 422], [356, 412]]), NIGHT.SK.hi);
const WOUNDS = { chest: [[[[420, 470], [446, 498], [470, 520], [492, 534]], 5, 4], [[[414, 500], [430, 512], [442, 526]], 3.6]], belly: [[[[452, 566], [474, 590], [500, 604], [530, 610]], 5, 4], [[[444, 690], [458, 700], [474, 704]], 3.8]], armS: [[[[330, 520], [352, 548], [366, 580]], 5, 3], [[[322, 556], [338, 574], [346, 592]], 3.8]], foreS: [[[[282, 712], [298, 734], [306, 756]], 4, 2]] };
SPEC.belly = { solid: ['belly'], rect: [380, 370, 350, 500], at: T, z: 200, warm: 0, crease: 3.2, shade: 'chestF', tattoo: 'belly' };
SPEC.back = { solid: ['back'], rect: [290, 330, 540, 440], at: T, z: 200, shade: 'chestF', tattoo: 'back' };
SPEC.neck = { solid: ['neck'], rect: [430, 240, 220, 220], at: T, z: 200 };
SPEC.chest = { solid: ['chest'], rect: [280, 270, 560, 480], at: T, z: 220, warm: 0, crease: 3, tattoo: 'chest' };
for (const [k, P, s] of [['S', J.sword, -1], ['N', J.near, 1]]) { const [a, b, c] = P, tip = on(b, c, 100);
  SPEC['arm' + k] = { solid: ['armTop', ln(a, b), s], rect: around(110, a, b), at: along(a, b, ROLL), z: 160 };
  SPEC['fore' + k] = { solid: ['armLow', ln(b, c), s], rect: around(86, b, c), at: along(b, c, ROLL), z: 160, fade: [end(b, c, 46)] };
  if (k === 'N') { SPEC.armN.crease = 2.6; SPEC.armN.mute = quiet; SPEC.armN.tattoo = 'arm'; SPEC.foreN.tattoo = 'fore'; }
  for (const h of ['fist', 'open', 'grip']) SPEC[h + k] = { solid: ['hand', h, s], rect: around(h === 'open' ? 130 : 90, c, tip), at: along(c, tip, ROLL), z: 160, fade: [end(c, tip, 34)], ink: 4, crease: 3.4 }; }
for (const [k, P, s] of [['L', J.L, -1], ['R', J.R, 1]]) { const [a, b, c] = P;
  SPEC['shin' + k] = { solid: ['shin', ln(b, c), s], rect: around(126, b, c), at: along(b, c, ROLL), z: 180, fade: [] };
  for (const [n, u] of [['flat', 0], ['toe', .7]]) SPEC['foot' + k + (u ? 'Toe' : '')] = { solid: ['foot', u, s], rect: [c[0] - 170, c[1] - 60, 260, 150], at: yawed([c[0], c[1], 0], 58, 12), z: 200, ink: 4, crease: 3.4 }; }
const HEAD = yawed([506, 250, 20], 40, 8);
for (const [n, o] of [['head', {}], ['headShout', { jaw: 1 }]]) SPEC[n] = { solid: ['head', o], rect: [380, 132, 250, 280], at: HEAD, z: 200, step: 1.1, ink: 3.6, crease: 3, line: 5.4 };

const draw = () => { const p = {}; for (const n in SPEC) p[n] = look(n, SPEC[n], WOUNDS[n] ? { over: (n === 'chest' ? CAP : '') + scars(WOUNDS[n]) } : {});
  for (const k of ['L', 'R']) { const [a, b, c] = J[k]; p['thigh' + k] = C.thigh(a, b, k === 'R'); p['bag' + k] = C.bag(b, c, ln(b, c) * M.TIE, k === 'R'); }
  for (const [n, k] of [['head', 'calm'], ['headShout', 'shout'], ['headHurt', 'hurt'], ['headClosed', 'closed']]) p[n] = look(n === 'headShout' ? n : 'head', SPEC[n === 'headShout' ? n : 'head'], { ...H.face(k), id: n });
  Object.assign(p, H.hair(), H.band(), C.jacket());
  // the rope and what hangs from it
  p.belt = C.belt([[414, 754], [448, 768], [500, 777], [560, 780], [624, 775], [670, 764], [702, 750]]);
  p.paperA = C.paper(436, 792, .92, -.03); p.paperB = C.paper(596, 800, 1, .02); p.paperC = C.paper(694, 784, .9, .06);
  p.ropeA = C.cordEnd([[640, 800], [634, 850], [640, 900], [652, 956]], 9.5); p.ropeB = C.cordEnd([[656, 798], [668, 850], [676, 896], [694, 944]], 9.5);
  // the beads: behind the neck, then the loop on the breast with its shadow, the gold one and its tassel
  const LOOP = [[612, 356, 14], [617, 383, 14.8], [614, 411, 15.4], [604, 438, 16], [586, 461, 16.4], [562, 478, 16.8], [506, 477, 15.8], [482, 459, 15], [466, 435, 14.4], [457, 409, 14], [455, 383, 13.4], [460, 358, 13]];
  p.beads = F(ribbon(K2.lisse([[628, 400], [614, 450], [580, 486], [540, 500], [500, 488], [474, 450]], 8).map(q => [...q, 11])), '#2a0f3a', .42) + C.tassel(534, 500) + LOOP.map(b => C.bead(b)).join('') + C.bead([534, 484, 20], NIGHT.AU);
  return p; };
const bones = (b, ...names) => Object.fromEntries(names.map(n => [n, { b }])), hung = (...names) => Object.fromEntries(names.map(n => [n, { chain: n }]));
const BEHIND = ['tailB', 'tailA', 'maneA', 'maneB', 'maneC', 'panC', 'panB', 'panA'], TRUNK = ['back', 'neck', 'belly', 'chest', 'beads'], LEGS = ['footL', 'shinL', 'bagL', 'thighL', 'footR', 'shinR', 'bagR', 'thighR'],
  WAIST = ['skirtS', 'skirtN', 'sash', 'sleeveA', 'sleeveB', 'tie', 'paperA', 'paperB', 'paperC', 'ropeA', 'ropeB', 'belt'], HEAD_ = ['head', 'headband', 'knot', 'hairTop', 'bangs'], S_ = ['armS', 'foreS', 'fistS'], N_ = ['armN', 'foreN', 'fistN'];
const PIECES = { ...bones('CHEST', 'back', 'neck', 'chest'), ...bones('BELLY', 'belly'), ...bones('HIPS', 'sash', 'tie', 'belt'), ...bones('HEAD', 'head', 'headShout', 'headHurt', 'headClosed', 'headband', 'knot', 'hairTop'),
  ...bones('S1', 'armS'), ...bones('S2', 'foreS'), ...bones('SH', 'fistS', 'openS', 'gripS'), ...bones('N1', 'armN'), ...bones('N2', 'foreN'), ...bones('NH', 'fistN', 'openN', 'gripN'),
  ...bones('L1', 'thighL'), ...bones('L2', 'shinL', 'bagL'), ...bones('LF', 'footL', 'footLToe'), ...bones('R1', 'thighR'), ...bones('R2', 'shinR', 'bagR'), ...bones('RF', 'footR', 'footRToe'),
  ...hung('tailA', 'tailB', 'maneA', 'maneB', 'maneC', 'bangs', 'beads', 'panA', 'panB', 'panC', 'skirtN', 'skirtS', 'sleeveA', 'sleeveB', 'paperA', 'paperB', 'paperC', 'ropeA', 'ropeB') };
const RIG = {
  joints: { ...J, grip: on(J.sword[1], J.sword[2], 56), gripN: on(J.near[1], J.near[2], 56), angle: 0, sole: { L: [92, 56, 88], R: [94, 60, 86] } },
  pieces: rects('front34', PIECES),
  chains: {
    tailA: { on: 'HEAD', pts: [[594, 246], [676, 250], [756, 257], [834, 251]], k: .12 }, tailB: { on: 'HEAD', pts: [[592, 252], [648, 292], [716, 322], [780, 356]], k: .12 },
    maneA: { on: 'HEAD', pts: [[556, 208], [624, 194], [690, 200], [748, 240]], k: .45 }, maneB: { on: 'HEAD', pts: [[560, 244], [620, 266], [668, 312], [704, 376]], k: .4 }, maneC: { on: 'HEAD', pts: [[548, 276], [582, 322], [602, 374], [606, 424]], k: .4 }, bangs: { on: 'HEAD', pts: [[500, 198], [496, 226], [490, 268]], k: .92 },
    beads: { on: 'CHEST', pts: [[536, 352], [535, 428], [534, 506], [535, 582]], k: .9 },
    panA: { on: 'HIPS', pts: [[636, 806], [742, 872], [852, 896], [960, 956]], k: .22 }, panB: { on: 'HIPS', pts: [[628, 806], [704, 948], [782, 1068], [862, 1200]], k: .22 }, panC: { on: 'HIPS', pts: [[566, 800], [590, 940], [614, 1080], [640, 1214]], k: .4 },
    skirtN: { on: 'HIPS', pts: [[656, 790], [676, 890], [688, 980], [700, 1070]], k: .6, legs: 1 }, skirtS: { on: 'HIPS', pts: [[444, 788], [438, 862], [429, 938], [418, 1010]], k: .6, legs: 0 },
    sleeveA: { on: 'HIPS', pts: [[506, 818], [496, 870], [484, 924], [470, 980]], k: .4 }, sleeveB: { on: 'HIPS', pts: [[534, 818], [549, 882], [562, 948], [574, 1016]], k: .4 },
    paperA: { on: 'HIPS', pts: [[436, 792], [442, 856], [448, 918]], k: .25 }, paperB: { on: 'HIPS', pts: [[596, 800], [606, 868], [614, 940]], k: .25 }, paperC: { on: 'HIPS', pts: [[694, 784], [704, 848], [716, 910]], k: .25 },
    ropeA: { on: 'HIPS', pts: [[640, 800], [636, 876], [652, 956]], k: .25 }, ropeB: { on: 'HIPS', pts: [[656, 798], [672, 872], [694, 944]], k: .25 },
  },
  swaps: { face: { calm: 'head', shout: 'headShout', hurt: 'headHurt', closed: 'headClosed' }, handS: { fist: 'fistS', open: 'openS', grip: 'gripS' }, handN: { fist: 'fistN', open: 'openN', grip: 'gripN' }, footL: { flat: 'footL', toe: 'footLToe' }, footR: { flat: 'footR', toe: 'footRToe' } },
  order: {},
};
// an order names one piece of each group of swaps; the others are drawn at the same place
const whole = L => L.flatMap(n => { const g = Object.values(RIG.swaps).find(g => Object.values(g).includes(n)); return g ? Object.values(g) : [n]; });
// main: both arms before him. far: the front arm behind his body (drawn back). face: the head before the front arm (chin tucked
// behind the shoulder). back: the arm on our side behind his body.
Object.assign(RIG.order, { main: whole([...BEHIND, ...TRUNK, ...LEGS, ...WAIST, ...HEAD_, ...S_, ...N_]), far: whole([...S_, ...BEHIND, ...TRUNK, ...LEGS, ...WAIST, ...HEAD_, ...N_]), face: whole([...BEHIND, ...TRUNK, ...LEGS, ...WAIST, ...S_, ...HEAD_, ...N_]), back: whole([...N_, ...BEHIND, ...TRUNK, ...LEGS, ...WAIST, ...HEAD_, ...S_]) });
module.exports = { RIG, SPEC, parts: () => draw() };
