// HEIKE, the drowned general: the armour of a lord lost in a sea battle, and the crab that has lived in it for eight hundred years. Three
// quarters front, facing left, in pieces on his joints. What each piece is: heike-head.js (the crab, its helmet), heike-claw.js (the great
// pincer), heike-body.js (breastplate, skirts, legs), heike-arms.js (arms, shields, war fan), heike-behind.js (banner, the four thin legs),
// heike-things.js (the pincer's moving finger, what he throws); the pens: heike-kit.js. Here: where they are.
//   parts('night') -> { piece: svg }; weapon(), extra(); RIG: joints, pieces, chains, swaps, orders.
// The far forearm is the pincer: foreS on S2; `blade` is its upper finger, on its hinge: shut when `w` = Su + Sf, wide open 45 above.
// Without a weapon (`vis` 0, or the hand said `fist`) the pincer is gone: only its first knob is left, for when it has been thrown.
const FILM = require('./heike-kit.js'),
  { J } = require('./heike-joints.js'),
  HEAD = require('./heike-head.js'),
  CLAW = require('./heike-claw.js'),
  BODY = require('./heike-body.js'),
  ARMS = require('./heike-arms.js'),
  BACK = require('./heike-behind.js'),
  THINGS = require('./heike-things.js'),
  { box } = FILM;
// the head is drawn large, then brought to its size on its neck
const head = svg => FILM.place(svg, HEAD.SIZE, HEAD.NECK, J.neck);
// the pens, and two drawings that several of his parts share: the war fan, the moth of his clan
const whole = pens => ({ ...pens, fan: ARMS.fan(pens), moth: HEAD(pens).moth });
// every piece, by the pens given: these ones, or those of his own art (heike-art.js)
const draw = pens => {
  const K = whole(pens),
    H = HEAD(K),
    C = CLAW(K);
  return {
    ...BODY(K, J),
    ...ARMS(K),
    ...BACK(K),
    foreS: C.palm(),
    stump: C.carpus(),
    helmB: head(H.helmB()),
    shell: head(H.shell()),
    helm: head(H.helm()),
    horns: head(H.horns()),
    crack1: head(H.crack(1)),
    crack2: head(H.crack(2)),
    face: head(H.face('calm')),
    faceShout: head(H.face('shout')),
    faceHurt: head(H.face('hurt')),
    faceClosed: head(H.face('closed'))
  };
};
const P = draw(FILM),
  pts = { ...ARMS.PTS, ...BODY.PTS, ...BACK.PTS };
const on = (b, ...n) => n.map(k => [k, { rect: box(P[k]), b }]),
  hang = (...n) => n.map(k => [k, { rect: box(P[k]), chain: k }]),
  chain = (n, k, bone, more) => [n, { on: bone, pts: pts[n], k, ...more }];
const chains = Object.fromEntries([
  chain('sodeS', 0.2, 'S1'),
  chain('sodeN', 0.3, 'N1'),
  chain('chainS', -3 / 7, 'S2'),
  chain('skirtL', 0.8, 'HIPS', { legs: 0.06 }),
  chain('skirtC', 0.7, 'HIPS', { legs: 0.46 }),
  chain('skirtR', 0.8, 'HIPS', { legs: 0.94 }),
  chain('skirtB', 0.7, 'HIPS', { legs: 0.7 }),
  chain('tassel', -3 / 7, 'HIPS'),
  chain('ragA', 0.24, 'CHEST'),
  chain('ragB', 0.2, 'CHEST'),
  chain('ragC', 0.24, 'CHEST'),
  ...Object.entries(BACK.OPEN).map(([n, k]) => chain(n, k, 'SAYA'))
]);
const LIMBS = Object.keys(BACK.OPEN).reverse(),
  swaps = {
    face: { calm: 'face', shout: 'faceShout', hurt: 'faceHurt', closed: 'faceClosed' },
    handS: { grip: 'foreS', fist: 'stump', open: 'foreS' },
    handN: { rest: 'handN', grip: 'handNGrip', fist: 'handNFist', open: 'handNOpen' },
    footL: { flat: 'footL', toe: 'footLToe' },
    footR: { flat: 'footR', toe: 'footRToe' }
  };
const RIG = {
  joints: {
    ...J,
    grip: J.sword[2],
    gripN: ARMS.held,
    angle: CLAW(FILM).f.dir,
    sole: { L: [132, 40, 78], R: [132, 40, 78] }
  },
  pieces: Object.fromEntries([
    ...on('HIPS', 'hips', 'belt'),
    ...on('BELLY', 'belly', 'bareB'),
    ...on('CHEST', 'chest', 'split1', 'split2', 'bare', 'yoke', 'pole'),
    ...on('HEAD', 'helmB', 'shell', 'crack1', 'crack2', 'helm', 'face', 'faceShout', 'faceHurt', 'faceClosed'),
    ...on('HAT', 'horns'),
    ...on('S1', 'upperS'),
    ...on('S2', 'foreS', 'stump'),
    ...on('N1', 'upperN'),
    ...on('N2', 'foreN'),
    ...on('NH', 'handN', 'handNGrip', 'handNFist', 'handNOpen'),
    ...on('L1', 'thighL'),
    ...on('L2', 'shinL'),
    ...on('LF', 'footL', 'footLToe'),
    ...on('R1', 'thighR'),
    ...on('R2', 'shinR'),
    ...on('RF', 'footR', 'footRToe'),
    ...hang('sodeS', 'sodeN', 'chainS', 'skirtL', 'skirtC', 'skirtR', 'skirtB', 'tassel', 'ragA', 'ragB', 'ragC'),
    ...LIMBS.flatMap(n => [0, 1].map(i => [n + i, { rect: box(P[n + i]), chain: n, link: i }]))
  ]),
  chains,
  swaps
};
// The order of drawing, from the back to the front. main: the pincer before his body and behind his head; front: the pincer over his
// head too (face: the same, by Kage's name); up: both arms behind his head; back: the near arm behind his body; far: the pincer behind
// it; kick: as main, his legs over his skirts.
const BEHIND = ['ragB', 'pole', 'ragC', 'ragA', ...LIMBS.flatMap(n => [n + 1, n + 0]), 'skirtB'],
  LEGS = ['footL', 'shinL', 'thighL', 'hips', 'footR', 'shinR', 'thighR'],
  SKIRTS = ['skirtL', 'skirtR', 'skirtC'],
  TRUNK = ['belly', 'yoke', 'chest', 'belt', 'tassel'],
  FAR = ['chainS', 'upperS', 'blade', 'foreS', 'sodeS'],
  SHOULDER = ['upperN', 'sodeN'],
  HEADS = ['helmB', 'shell', 'face', 'helm', 'horns'],
  REACH = ['handN', 'foreN'];
// every drawing of a face, a hand or a foot is in the list, next to the others of its group: the game shows the one chosen
const all = L =>
  L.flatMap(n => {
    for (const g of Object.values(swaps)) {
      const v = [...new Set(Object.values(g))];
      if (v[0] === n) return v;
    }
    return [n];
  });
const ORDER = {
  main: [...BEHIND, ...LEGS, ...SKIRTS, ...TRUNK, ...FAR, ...SHOULDER, ...HEADS, ...REACH],
  front: [...BEHIND, ...LEGS, ...SKIRTS, ...TRUNK, ...SHOULDER, ...HEADS, ...FAR, ...REACH],
  up: [...BEHIND, ...LEGS, ...SKIRTS, ...TRUNK, ...FAR, ...REACH, ...SHOULDER, ...HEADS],
  back: [...BEHIND, ...REACH, ...SHOULDER, ...LEGS, ...SKIRTS, ...TRUNK, ...FAR, ...HEADS],
  far: [...BEHIND, ...FAR, ...LEGS, ...SKIRTS, ...TRUNK, ...SHOULDER, ...HEADS, ...REACH],
  kick: [...BEHIND, 'hips', ...SKIRTS, ...LEGS.filter(n => n !== 'hips'), ...TRUNK, ...FAR, ...SHOULDER, ...HEADS, ...REACH]
};
ORDER.face = ORDER.front;
// what the blows have done to his shell: each order again with a crack (main1), two (main2), a hole (main3), then without his armour: bare,
// pale, rags on him (mainB). The game says which one when it has chosen the pose's order.
const AFTER = (L, n, ...more) => L.flatMap(k => (k === n ? [k, ...more] : [k])),
  GONE = ['sodeS', 'sodeN', 'skirtL', 'skirtC', 'skirtR', 'skirtB'],
  STATE = {
    '': L => L,
    1: L => AFTER(L, 'shell', 'crack1'),
    2: L => AFTER(AFTER(L, 'shell', 'crack1'), 'chest', 'split1'),
    3: L => AFTER(AFTER(L, 'shell', 'crack1', 'crack2'), 'chest', 'split1', 'split2'),
    B: L => L.filter(n => !GONE.includes(n)).map(n => ({ chest: 'bare', belly: 'bareB' })[n] || n)
  };
RIG.order = Object.fromEntries(Object.entries(ORDER).flatMap(([k, L]) => Object.entries(STATE).map(([z, f]) => [k + z, all(f(L))])));
const things = pens => {
  const T = THINGS(whole(pens)),
    w = T.weapon(),
    e = T.extra(),
    c = T.chain();
  return { weapon: () => w, extra: () => e, chain: () => c };
};
module.exports = { J, RIG, draw, things, parts: () => ({ ...P }), ...things(FILM) };
