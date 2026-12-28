// Hyōga 氷河, the ice ferryman: an old emperor penguin as tall as a man, three quarters front, facing left. What each piece is:
// hyoga-body.js (the barrel, legs, feet, tail), hyoga-flippers.js (arms), hyoga-head.js (neck, head), hyoga-mino.js (straw cape, rope,
// lanterns), hyoga-pole.js.
//   parts(hour) -> { piece: svg }; weapon(hour) -> the boat hook, told from the flipper that holds it; extra(): what the game draws of
//   his; RIG; drawn(pens) -> the same fighter with other pens (his own art).
// S: his right flipper (far, on the left of the picture), it holds the pole; N: the left one (near us). L: right leg (far); R: left leg
// (near). A penguin's hip and knee are inside its body: so are his, his legs are longer than they look. HEAD is the bone of the NECK, HAT
// that of the skull: `n` in a pose stretches or sinks the neck, `ht` keeps the bill level.
const FILM = require('./hyoga-kit.js');
const { box, frame } = FILM;
// all he is made of, with the pens K: those of the film look (hyoga-kit.js) or of his own art (hyoga-art-kit.js), on the same outlines
const own = K => ({
  B: require('./hyoga-body.js')(K),
  A: require('./hyoga-flippers.js')(K),
  H: require('./hyoga-head.js')(K),
  C: require('./hyoga-mino.js')(K),
  P0: require('./hyoga-pole.js')(K)
});
const film = own(FILM),
  { B, C, P0 } = film;
const J = {
  waist: [568, 1004],
  chest: [564, 812],
  neck: [560, 578],
  hat: [539, 336],
  L: [
    [498, 1064],
    [474, 1238],
    [484, 1404]
  ],
  R: [
    [626, 1066],
    [634, 1240],
    [646, 1404]
  ],
  sword: [
    [420, 648],
    [366, 820],
    [312, 990]
  ],
  near: [
    [706, 660],
    [762, 822],
    [760, 1000]
  ]
};
const PALM = 62,
  turn = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]),
  palm = ([, e, w]) => frame(e, w)(frame(e, w).len + PALM, 0);
const HANG = -3 / 7; // the stiffness of what hangs straight down whatever its bone does (see simBody in ../duel/fight/body.js)
const chains = {
  tail: { on: 'HIPS', pts: B.TAIL, k: 0.8 },
  strawB: { on: 'CHEST', pts: C.PTS.strawB, k: 0.42 },
  skirtL: { on: 'HIPS', pts: B.SKIRT.skirtL, k: 0.85, legs: 0 },
  skirtR: { on: 'HIPS', pts: B.SKIRT.skirtR, k: 0.85, legs: 1 },
  lampA: { on: 'CHEST', pts: C.PTS.lampA, k: HANG },
  lampB: { on: 'CHEST', pts: C.PTS.lampB, k: HANG },
  lampC: { on: 'CHEST', pts: C.PTS.lampC, k: HANG }
};
const draw = ({ B, A, H, C }) => {
  const p = { ...B.torso(), ...C.mino(), tail: B.tail(), strap: C.strap(), neck: H.neck() },
    s = A.hand(J.sword, 0),
    n = A.hand(J.near, 1);
  p.skirtL = B.skirt(0);
  p.skirtR = B.skirt(1);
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
  p.strawS = C.flap(J.sword[0], J.sword[1], 0);
  p.upperN = A.upper(J.near, 1);
  p.foreN = A.fore(J.near, 1);
  p.handN = n.rest;
  p.handNGrip = n.grip;
  p.handNFist = n.fist;
  p.handNOpen = n.open;
  p.strawN = C.flap(J.near[0], J.near[1], 1);
  p.head = H.head('calm');
  p.headShout = H.head('shout');
  p.headHurt = H.head('hurt');
  p.headClosed = H.head('closed');
  p.lampA = C.lamp(C.PTS.lampA, 0.92, 0);
  p.lampB = C.lamp(C.PTS.lampB, 1.08, 1);
  p.lampC = C.lamp(C.PTS.lampC, 0.86, 0);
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
  footR: { flat: 'footR', toe: 'footRToe' }
};
// from the back to the front. Every drawing of a face, a hand, a foot is there next to the others of its group: the game shows the one
// chosen
const BACK = ['tail', 'strawB'],
  LEGR = ['footR', 'shinR', 'thighR'],
  LEGL = ['footL', 'shinL', 'thighL'],
  SKIRT = ['skirtR', 'skirtL'];
const TRUNK = ['belly', 'chest', 'mino', 'strap', 'lampA', 'lampB', 'lampC'],
  FAR = ['blade', 'upperS', 'strawS', 'foreS', 'handS'];
// the collar of straw lies over the root of the near arm, the rest of that arm over the head
const SHOULDER = ['upperN', 'strawN'],
  REACH = ['foreN', 'handN'],
  LEGS = [...LEGR, ...LEGL, 'hips', ...SKIRT];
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
    angle: turn(J.sword[1], J.sword[2]) + (72 * Math.PI) / 180,
    butt: P0.BUTT,
    sole: { L: [150, 46, 76], R: [150, 46, 76] }
  },
  pieces: Object.fromEntries([
    ...on('HIPS', 'hips'),
    ...on('BELLY', 'belly'),
    ...on('CHEST', 'chest', 'mino', 'collar', 'strap'),
    ...on('HEAD', 'neck'),
    ...on('HAT', 'head', 'headShout', 'headHurt', 'headClosed'),
    ...on('S1', 'upperS', 'strawS'),
    ...on('S2', 'foreS'),
    ...on('SH', 'handS', 'handSFist', 'handSOpen'),
    ...on('N1', 'upperN', 'strawN'),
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
    main: [...BACK, ...LEGS, ...TRUNK, ...FAR, 'neck', ...SHOULDER, 'collar', 'head', ...REACH],
    // both arms before the head: raised, or crossed
    front: [...BACK, ...LEGS, ...TRUNK, 'neck', 'head', ...FAR, ...SHOULDER, 'collar', ...REACH],
    // the near arm thrown behind his back
    back: [...REACH, 'upperN', ...BACK, ...LEGS, ...TRUNK, 'strawN', ...FAR, 'neck', 'collar', 'head'],
    // the pole and its arm behind him
    far: [
      ...FAR.filter(n => n !== 'strawS'),
      ...BACK,
      ...LEGS,
      'belly',
      'chest',
      'strawS',
      ...TRUNK.slice(2),
      'neck',
      ...SHOULDER,
      'collar',
      'head',
      ...REACH
    ],
    // a leg raised before him
    kick: [
      ...BACK,
      'hips',
      'belly',
      ...LEGR,
      'skirtR',
      ...LEGL,
      'skirtL',
      ...TRUNK.slice(1),
      ...FAR,
      'neck',
      ...SHOULDER,
      'collar',
      'head',
      ...REACH
    ]
  }
};
RIG.order.face = RIG.order.front;
for (const k in RIG.order) RIG.order[k] = all(RIG.order[k]);
// the same fighter with other pens
const drawn = K => {
  const o = own(K),
    q = draw(o);
  return { parts: () => ({ ...q }), weapon: o.P0.weapon, extra: o.P0.extra };
};
module.exports = { J, RIG, parts: () => ({ ...P }), weapon: P0.weapon, extra: P0.extra, drawn };
