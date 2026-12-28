// VARVARA 娃, the doll within the doll: a nesting doll of lacquered lime wood, as tall as a woman, carved by someone who had lost everybody.
// Three quarters front, facing left, in pieces on her joints. What each piece is: varvara-head.js (the kerchief, four painted faces),
// varvara-body.js (bust, waist), varvara-skirt.js (the bell in three rings that turn), varvara-limbs.js and -hands.js (arms, legs),
// varvara-things.js (her chisel, what is thrown); what is painted on her: varvara-pattern.js; where she bends, and her outline on the
// lathe: varvara-joints.js; the pens: varvara-kit.js. Here: how they go together.
//   parts('night') -> { piece: svg }; weapon(), extra(); RIG: joints, pieces, chains, swaps, orders; drawn(pens): the same by other pens.
// S: her right arm (far, on the left of the picture), it holds the chisel; N: her left one (near).
const FILM = require('./varvara-kit.js'),
  { J, SKIRT, SOLE } = require('./varvara-joints.js'),
  { PALM, TILT } = require('./varvara-hands.js'),
  THINGS = require('./varvara-things.js');

const draw = K => ({
  ...require('./varvara-limbs.js')(K, J),
  ...require('./varvara-skirt.js')(K),
  ...require('./varvara-body.js')(K).parts(),
  ...require('./varvara-head.js')(K).parts()
});
const P = draw(FILM),
  { box, frame } = FILM;
const on = (b, ...n) => Object.fromEntries(n.map(k => [k, { rect: box(P[k]), b }])),
  held = ([, a, b]) => {
    const f = frame(a, b);
    return f(f.len + PALM, 0);
  },
  turn = ([, a, b]) => Math.atan2(b[1] - a[1], b[0] - a[0]);

const swaps = {
  face: { calm: 'face', shout: 'faceShout', hurt: 'faceHurt', closed: 'faceClosed' },
  handS: { grip: 'handS', fist: 'handSFist', open: 'handSOpen' },
  handN: { rest: 'handN', grip: 'handNGrip', fist: 'handNFist', open: 'handNOpen' },
  footL: { flat: 'footL', toe: 'footLToe' },
  footR: { flat: 'footR', toe: 'footRToe' }
};
// the rings of her skirt: a, b, c, a...: a third of a motif further each time; s: turning fast
for (const k of ['ring1', 'ring2', 'ring3']) swaps[k] = { a: k + 'a', b: k + 'b', c: k + 'c', s: k + 's' };

// From the back to the front. Each ring stands before the one it holds, and her waist goes down into the first. main: her far arm behind
// her bust; front: both arms over all, her head too (face: the same, by Kage's name); up: both behind her head; back: her near arm behind
// her; far: the far arm behind all; kick: as main, her legs before the skirt.
const LEGS = ['thighR', 'shinR', 'footR', 'thighL', 'shinL', 'footL'],
  BELL = ['well3', 'well2', 'well1', 'belly', 'ring1a', 'ring2a', 'ring3a'],
  FAR = ['upperS', 'blade', 'handS', 'foreS'],
  NEAR = ['upperN', 'handN', 'foreN'],
  HEAD = ['head', 'face'],
  ORDER = {
    main: ['halo', ...LEGS, ...BELL, ...FAR, 'chest', ...HEAD, ...NEAR],
    front: ['halo', ...LEGS, ...BELL, 'chest', ...HEAD, ...FAR, ...NEAR],
    up: ['halo', ...LEGS, ...BELL, ...FAR, 'chest', ...NEAR, ...HEAD],
    back: ['halo', ...NEAR, ...LEGS, ...BELL, ...FAR, 'chest', ...HEAD],
    far: ['halo', ...FAR, ...LEGS, ...BELL, 'chest', ...HEAD, ...NEAR],
    kick: ['halo', ...BELL, ...LEGS, ...FAR, 'chest', ...HEAD, ...NEAR]
  };
ORDER.face = ORDER.front;
// every drawing of a face, a hand, a foot, a ring is in the list, next to the others of its group: the game shows the one chosen
const all = L =>
  L.flatMap(n => {
    for (const g of Object.values(swaps)) {
      const v = Object.values(g);
      if (v[0] === n) return v;
    }
    return [n];
  });
// (the four pictures of a ring in one and the same box)
const ring = (i, ...n) => Object.fromEntries(n.map(k => [k, { rect: box(P[k.replace(/[bcs]$/, 'a')]), chain: 'skirt', link: i }]));
const RIG = {
  joints: {
    ...J,
    grip: held(J.sword),
    gripN: held(J.near),
    angle: turn(J.sword) + TILT,
    holdN: turn(J.near) + TILT,
    // her bust is one block of wood: her shoulders hardly slide when they turn (instead of the space between them, pose.js)
    wide: 96,
    sole: { L: SOLE, R: SOLE }
  },
  pieces: {
    // nothing in the film look, a disc of gold in her icon: the box is the same for both
    halo: { rect: [342, 40, 420, 420], b: 'HEAD' },
    ...on('HEAD', 'head', 'face', 'faceShout', 'faceHurt', 'faceClosed'),
    ...on('CHEST', 'chest'),
    ...on('BELLY', 'belly'),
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
    ...[0, 1, 2].reduce((o, i) => ({ ...o, ...ring(i, `well${i + 1}`, ...Object.values(swaps[`ring${i + 1}`])) }), {})
  },
  // the bell: three stiff links hung from the hips. led: a pose may tilt it (ca, cs). nest: how low its foot is under the last joint:
  // on the ground the rings go into one another (see simBody, ../duel/fight/body.js)
  chains: { skirt: { on: 'HIPS', pts: SKIRT, k: 0.86, led: 1, nest: 276 } },
  swaps,
  order: Object.fromEntries(Object.entries(ORDER).map(([k, L]) => [k, all(L)]))
};
// the same figure by other pens (varvara-art-kit.js), in the same boxes
const drawn = K => {
  const T = THINGS(K),
    parts = { halo: K.halo ? K.halo() : '<g/>', ...(K === FILM ? P : draw(K)) },
    blade = T.weapon(),
    things = T.extra();
  if (K.defs) parts.defs = K.defs();
  return { parts: () => parts, weapon: () => blade, extra: () => things };
};
module.exports = { J, RIG, drawn, ...drawn(FILM) };
