// Fuchi 淵, the old wrestler of the deep pool: a river spirit as broad as a door, three quarters front, facing left. What each piece is:
// fuchi-body.js (trunk, legs, feet), fuchi-arms.js (arms, hands), fuchi-head.js (neck, face, hair, dish), fuchi-shell.js (shell, weeds),
// fuchi-gear.js (belt, streamers, net, gourd, water).
//   parts(hour) -> { piece: svg }; weapon(hour) -> the gourd at the end of its cord, told from the hand that holds it; extra(): what the
//   game draws of his; RIG; drawn(pens) -> the same fighter with other pens (his own art).
// S: his right arm (far, on the left of the picture), N: the left one (near us). L: right leg (far); R: left leg (near). HEAD is the bone
// of the NECK, HAT that of the skull: `n` bows both, `ht` the skull alone. The group `dish` is not told by a pose: the game puts
// 'dishLow' or 'dishDry' in the body's `pick.dish` when his water is spilt; nothing there, and the dish is full.
const FILM = require('./fuchi-kit.js');
const { box, frame } = FILM;
const own = K => ({
  B: require('./fuchi-body.js')(K),
  A: require('./fuchi-arms.js')(K),
  H: require('./fuchi-head.js')(K),
  S: require('./fuchi-shell.js')(K),
  G: require('./fuchi-gear.js')(K)
});
const film = own(FILM),
  { A, H, S, G } = film;
const J = {
  waist: [566, 950],
  chest: [570, 770],
  neck: [512, 626],
  hat: [478, 548],
  L: [
    [462, 1000],
    [398, 1198],
    [420, 1400]
  ],
  R: [
    [664, 1000],
    [716, 1196],
    [698, 1400]
  ],
  sword: [
    [388, 640],
    [312, 908],
    [300, 1172]
  ],
  near: [
    [752, 640],
    [826, 908],
    [812, 1172]
  ]
};
const turn = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]),
  palm = ([, e, w]) => frame(e, w)(frame(e, w).len + A.PALM, 0);
const HANG = -3 / 7; // the stiffness of what hangs straight down whatever its bone does (see simBody in ../duel/fight/body.js)
const chains = {
  hairB: { on: 'HAT', pts: H.PTS.hairB, k: 0.3 },
  hairN: { on: 'HAT', pts: H.PTS.hairN, k: 0.3 },
  hairF: { on: 'HAT', pts: H.PTS.hairF, k: 0.3 },
  weedA: { on: 'CHEST', pts: S.PTS.weedA, k: 0.12 },
  weedB: { on: 'CHEST', pts: S.PTS.weedB, k: 0.12 },
  net: { on: 'CHEST', pts: G.PTS.net, k: HANG },
  flap: { on: 'HIPS', pts: G.PTS.flap, k: 0.5, legs: 0.5 },
  shideA: { on: 'HIPS', pts: G.PTS.shideA, k: 0.1 },
  shideB: { on: 'HIPS', pts: G.PTS.shideB, k: 0.1 },
  shideC: { on: 'HIPS', pts: G.PTS.shideC, k: 0.1 }
};
const draw = ({ B, A, H, S, G }) => {
  const p = { shell: S.shell(), shut: S.shut(), chest: B.chest(), belly: B.belly(), neck: H.neck(), fringe: H.fringe(), dish: H.dish() },
    s = A.hand(J.sword, 0),
    n = A.hand(J.near, 1);
  for (const k of ['weedA', 'weedB']) p[k] = S.weed(k);
  for (const k of ['hairB', 'hairN', 'hairF']) p[k] = H.hair(k);
  for (const k of ['shideA', 'shideB', 'shideC']) p[k] = G.streamer(k);
  Object.assign(p, { belt: G.belt(), mat: G.mat(), flap: G.flap(), strap: G.strap(), net: G.net() });
  for (const [k, near] of [
    ['L', 0],
    ['R', 1]
  ]) {
    p['thigh' + k] = B.thigh(J[k], near);
    p['shin' + k] = B.shin(J[k], near);
    p['foot' + k] = B.foot(J[k], near);
    p[`foot${k}Toe`] = B.foot(J[k], near, 1);
  }
  p.upperS = A.upper(J.sword, 0);
  p.foreS = A.fore(J.sword, 0);
  p.handS = s.grip;
  p.handSFist = s.fist;
  p.handSOpen = s.open;
  p.upperN = A.upper(J.near, 1);
  p.foreN = A.fore(J.near, 1);
  p.handN = n.rest;
  p.handNGrip = n.grip;
  p.handNFist = n.fist;
  p.handNOpen = n.open;
  p.head = H.head('calm');
  p.headShout = H.head('shout');
  p.headHurt = H.head('hurt');
  p.headClosed = H.head('closed');
  p.glint = H.glint();
  p.dishLow = H.low();
  p.dishDry = H.dry();
  return p;
};
const P = draw(film),
  on = (b, ...n) => n.map(k => [k, { rect: box(P[k]), b }]),
  hung = Object.keys(chains).map(k => [k, { rect: box(P[k]), chain: k }]);
const swaps = {
  face: { calm: 'head', shout: 'headShout', hurt: 'headHurt', closed: 'headClosed' },
  handS: { grip: 'handS', fist: 'handSFist', open: 'handSOpen' },
  handN: { rest: 'handN', grip: 'handNGrip', fist: 'handNFist', open: 'handNOpen' },
  footL: { flat: 'footL', toe: 'footLToe' },
  footR: { flat: 'footR', toe: 'footRToe' },
  dish: { full: 'glint', low: 'dishLow', dry: 'dishDry' }
};
// from the back to the front
const BACK = ['weedB', 'shell', 'weedA', 'hairB'],
  LEGR = ['footR', 'shinR', 'thighR'],
  LEGL = ['footL', 'shinL', 'thighL'],
  WAIST = ['mat', 'belt'],
  HANGS = ['shideA', 'flap', 'shideB', 'shideC'],
  TRUNK = ['belly', 'chest', 'strap', 'net'],
  FAR = ['blade', 'upperS', 'foreS', 'handS'],
  HEAD = ['hairF', 'neck', 'head', 'hairN', 'fringe', 'dish', 'glint'],
  NEAR = ['upperN', 'foreN', 'handN'];
// every drawing of a face, a hand, a foot is there next to the others of its group: the game shows the one chosen
const all = L =>
  L.flatMap(n => {
    for (const g of Object.values(swaps)) {
      const v = [...new Set(Object.values(g))];
      if (v[0] === n) return v;
    }
    return [n];
  });
const RIG = {
  joints: {
    ...J,
    grip: palm(J.sword),
    gripN: palm(J.near),
    angle: turn(J.sword[1], J.sword[2]),
    sole: { L: [164, 60, 78], R: [164, 60, 78] }
  },
  pieces: Object.fromEntries([
    ...on('HIPS', 'mat', 'belt', 'shut'),
    ...on('BELLY', 'belly'),
    ...on('CHEST', 'chest', 'strap', 'shell'),
    ...on('HEAD', 'neck'),
    ...on('HAT', 'head', 'headShout', 'headHurt', 'headClosed', 'fringe', 'dish', 'glint', 'dishLow', 'dishDry'),
    ...on('S1', 'upperS'),
    ...on('S2', 'foreS'),
    ...on('SH', 'handS', 'handSFist', 'handSOpen'),
    ...on('N1', 'upperN'),
    ...on('N2', 'foreN'),
    ...on('NH', 'handN', 'handNGrip', 'handNFist', 'handNOpen'),
    ...on('L1', 'thighL'),
    ...on('L2', 'shinL'),
    ...on('LF', 'footL', 'footLToe'),
    ...on('R1', 'thighR'),
    ...on('R2', 'shinR'),
    ...on('RF', 'footR', 'footRToe'),
    ...hung
  ]),
  chains,
  swaps,
  order: {
    main: [...BACK, ...LEGR, ...LEGL, ...WAIST, ...HANGS, ...TRUNK, ...FAR, ...HEAD, ...NEAR],
    // both arms before the head: raised, or crossed
    front: [...BACK, ...LEGR, ...LEGL, ...WAIST, ...HANGS, ...TRUNK, ...HEAD, ...FAR, ...NEAR],
    // the near arm thrown behind his back
    back: [...BACK, ...NEAR, ...LEGR, ...LEGL, ...WAIST, ...HANGS, ...TRUNK, ...FAR, ...HEAD],
    // the far arm behind him
    far: [...FAR, ...BACK, ...LEGR, ...LEGL, ...WAIST, ...HANGS, ...TRUNK, ...HEAD, ...NEAR],
    // he has gone into his shell: nothing else is seen of him
    shell: ['shut'],
    // a leg raised before him
    kick: [...BACK, ...WAIST, ...HANGS, ...TRUNK.slice(0, 1), ...LEGR, ...LEGL, ...TRUNK.slice(1), ...FAR, ...HEAD, ...NEAR]
  }
};
RIG.order.face = RIG.order.front;
for (const k in RIG.order) RIG.order[k] = all(RIG.order[k]);
// the same fighter with other pens
const drawn = K => {
  const o = own(K),
    q = draw(o);
  return { parts: () => ({ ...q, ...(K.defs ? { defs: K.defs() } : {}) }), weapon: o.G.weapon, extra: o.G.extra };
};
module.exports = {
  J,
  RIG,
  parts: () => ({ ...P }),
  weapon: G.weapon,
  extra: G.extra,
  drawn,
  DISH: { at: H.CENTRE, wide: H.WIDE },
  BILL: H.BILL
};
