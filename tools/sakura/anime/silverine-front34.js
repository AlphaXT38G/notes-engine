// Silverine, the last piece of a drowned banquet: a silver fork as tall as a warrior. Three quarters front, facing left, in pieces on her
// joints. What each piece is: silverine-head.js (the fork, her light), silverine-body.js (corset, waist, legs), silverine-arms.js (arms,
// hands, lace, napkin), silverine-cloth.js (the table cloth), silverine-things.js (her weapon, the things of her table); the pens:
// silverine-kit.js. Here: where they are.
//   parts('night') -> { piece: svg }; weapon(), extra(): see silverine-things.js; RIG: joints, pieces, chains, swaps, orders.
const K = require('./silverine-kit.js'),
  { J } = require('./silverine-joints.js'),
  HEAD = require('./silverine-head.js'),
  BODY = require('./silverine-body.js'),
  ARMS = require('./silverine-arms.js'),
  CLOTH = require('./silverine-cloth.js'),
  THINGS = require('./silverine-things.js');

// every piece, by the pens given: these ones, or those of her own art (silverine-art.js)
const draw = pens => {
  const H = HEAD(pens);
  return {
    ...BODY(pens, J),
    ...ARMS(pens),
    ...CLOTH(pens),
    joint: H.joint(),
    fork: H.fork(),
    face: H.face('calm'),
    faceShout: H.face('shout'),
    faceHurt: H.face('hurt'),
    faceClosed: H.face('closed')
  };
};
const P = draw(K),
  pts = { ...ARMS.PTS, ...CLOTH.PTS },
  { box } = K;
const on = (b, ...n) => Object.fromEntries(n.map(k => [k, { rect: box(P[k]), b }])),
  hang = (...n) => Object.fromEntries(n.map(k => [k, { rect: box(P[k]), chain: k }]));
const turn = ([, A, B]) => Math.atan2(B[1] - A[1], B[0] - A[0]),
  held = L => ARMS.at(L, ARMS.long(L) + ARMS.PALM, 0),
  chain = (n, k, bone, more) => ({ [n]: { on: bone, pts: pts[n], k, ...more } }),
  // the skirt's cloth: the same line, cut in shorter links (`soft`, body.js): it folds as cloth does, not as a hinge
  finer = (n, m) => {
    const L = K.line(
        pts[n].map(q => [q[0], q[1], 1]),
        24
      ),
      S = [0];
    for (let i = 1; i < L.length; i++) S.push(S[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]));
    return Array.from({ length: m + 1 }, (_, i) => {
      const s = (S[S.length - 1] * i) / m,
        j = Math.max(
          1,
          S.findIndex(v => v >= s - 1e-6)
        ),
        u = (s - S[j - 1]) / (S[j] - S[j - 1]);
      return [0, 1].map(k => L[j - 1][k] + (L[j][k] - L[j - 1][k]) * u);
    });
  },
  soft = (n, k, m, more, bone = 'HIPS') => chain(n, k, bone, { pts: finer(n, m), soft: 1, ...more });
const RIG = {
  joints: {
    ...J,
    grip: held(J.sword),
    gripN: held(J.near),
    angle: turn(J.sword) + ARMS.TILT,
    sole: { L: [84, 16, 76], R: [84, 16, 76] }
  },
  pieces: {
    ...on('HEAD', 'joint', 'fork', 'face', 'faceShout', 'faceHurt', 'faceClosed'),
    ...on('CHEST', 'ruff', 'chest', 'gorget'),
    ...on('BELLY', 'belly'),
    ...on('HIPS', 'hips', 'swag', 'knot'),
    ...on('S1', 'upperS', 'shoulderS'),
    ...on('S2', 'foreS'),
    ...on('SH', 'handS', 'handSFist', 'handSOpen'),
    ...on('N1', 'upperN', 'shoulderN'),
    ...on('N2', 'foreN'),
    ...on('NH', 'handN', 'handNGrip', 'handNFist', 'handNOpen'),
    ...on('L1', 'thighL'),
    ...on('L2', 'shinL'),
    ...on('LF', 'footL', 'footLToe'),
    ...on('R1', 'thighR'),
    ...on('R2', 'shinR'),
    ...on('RF', 'footR', 'footRToe'),
    ...hang(...Object.keys(pts))
  },
  chains: {
    ...chain('laceS', ARMS.HANG, 'S2'),
    ...chain('laceN', ARMS.HANG, 'N2'),
    ...soft('napkin', ARMS.HANG, 6, { led: 1 }, 'NH'),
    ...soft('skirtL', 0.7, 6, { legs: 0.14 }),
    ...soft('skirtC', 0.6, 6, { legs: 0.5 }),
    ...soft('skirtR', 0.7, 7, { legs: 0.8 }),
    ...soft('lining', 0.6, 6, { legs: 0.5 }),
    ...soft('trainB', 0.36, 8),
    ...soft('trainA', 0.3, 8)
  },
  swaps: {
    face: { calm: 'face', shout: 'faceShout', hurt: 'faceHurt', closed: 'faceClosed' },
    handS: { grip: 'handS', fist: 'handSFist', open: 'handSOpen' },
    handN: { rest: 'handN', grip: 'handNGrip', fist: 'handNFist', open: 'handNOpen' },
    footL: { flat: 'footL', toe: 'footLToe' },
    footR: { flat: 'footR', toe: 'footRToe' }
  }
};
// The order of drawing, from the back to the front. main: her far arm before the body and behind the head, her near arm over all;
// front: both arms over her head (face: the same, by Kage's name); up: both behind her head; back: her near arm behind the body; far: her
// far arm behind it; bow: as main, her head over both arms, for the blow of the tines; kick: as main, both legs out of the skirt.
const BEHIND = ['trainA', 'trainB', 'knot'],
  LEGS = ['thighR', 'shinR', 'footR', 'thighL', 'shinL', 'footL'],
  SKIRT = ['skirtL', 'skirtR', 'skirtC'],
  TRUNK = ['belly', 'swag', 'ruff', 'chest'],
  DRESSED = ['lining', 'hips', ...LEGS, ...SKIRT, ...TRUNK],
  FAR = ['laceS', 'upperS', 'blade', 'handS', 'foreS', 'shoulderS'],
  NEAR = ['laceN', 'upperN', 'napkin', 'handN', 'foreN', 'shoulderN'],
  HEADS = ['joint', 'fork', 'face', 'gorget'];
// every drawing of a face, a hand or a foot is in the list, next to the others of its group: the game shows the one chosen
const all = L =>
  L.flatMap(n => {
    for (const g of Object.values(RIG.swaps)) {
      const v = [...new Set(Object.values(g))];
      if (v[0] === n) return v;
    }
    return [n];
  });
const ORDER = {
  main: [...BEHIND, ...DRESSED, ...FAR, ...HEADS, ...NEAR],
  front: [...BEHIND, ...DRESSED, ...HEADS, ...FAR, ...NEAR],
  up: [...BEHIND, ...DRESSED, ...FAR, ...NEAR, ...HEADS],
  back: [...BEHIND, ...NEAR, ...DRESSED, ...FAR, ...HEADS],
  far: [...BEHIND, ...FAR, ...DRESSED, ...HEADS, ...NEAR],
  kick: [...BEHIND, 'lining', 'hips', ...SKIRT, ...LEGS, ...TRUNK, ...FAR, ...HEADS, ...NEAR]
};
ORDER.face = ORDER.front;
ORDER.bow = ORDER.up;
RIG.order = Object.fromEntries(Object.entries(ORDER).map(([k, L]) => [k, all(L)]));
const T = THINGS(K),
  blade = T.weapon(),
  things = T.extra();
module.exports = { J, RIG, draw, parts: () => ({ ...P }), weapon: () => blade, extra: () => things };
