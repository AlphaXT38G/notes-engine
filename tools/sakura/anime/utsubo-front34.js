// Utsubo (靫), the drinking flower: an old pitcher plant that learned to walk and to dance. Three quarters front, facing left, in pieces
// on her joints. What each piece is: utsubo-body.js (trunk, roots), utsubo-head.js (pitcher, lid, mane), utsubo-arms.js (arms, sleeves,
// hands), utsubo-cloth.js (skirt, trains), utsubo-things.js (whip, traps, seed, flower); the pens: utsubo-kit.js. Here: where they are.
//   parts('night') -> { piece: svg }; weapon(), chain(), extra(): see utsubo-things.js; RIG: joints, pieces, chains, swaps, orders.
const K = require('./utsubo-kit.js'),
  { J, SIZE } = require('./utsubo-joints.js'),
  HEAD = require('./utsubo-head.js'),
  BODY = require('./utsubo-body.js');
const ARMS = require('./utsubo-arms.js'),
  CLOTH = require('./utsubo-cloth.js'),
  THINGS = require('./utsubo-things.js');

// every piece, by the pens given: these ones, or those of her own art (utsubo-art.js)
const draw = pens => {
  const H = HEAD(pens),
    top = { ...H.mane(), head: H.head('calm'), headShout: H.head('shout'), headHurt: H.head('hurt'), headClosed: H.head('closed') };
  for (const n in top) top[n] = pens.about(top[n], J.neck, SIZE);
  return { ...BODY(pens, J), ...ARMS(pens), ...CLOTH(pens), ...top };
};
// where a piece is: the box of its outlines (what is clipped inside an outline does not count)
const box = (svg, m = 7) => {
  let depth = 0,
    clip = 0,
    a = 1e9,
    b = 1e9,
    c = -1e9,
    d = -1e9;
  const put = (x, y) => {
    a = Math.min(a, x);
    b = Math.min(b, y);
    c = Math.max(c, x);
    d = Math.max(d, y);
  };
  for (const [t] of svg.replace(/<clipPath[\s\S]*?<\/clipPath>/g, '').matchAll(/<\/?[a-z][^>]*>/gi)) {
    if (/^<g/.test(t)) {
      depth++;
      if (!clip && /clip-path/.test(t)) clip = depth;
      continue;
    }
    if (t === '</g>') {
      if (clip === depth) clip = 0;
      depth--;
      continue;
    }
    if (clip || !/^<path/.test(t)) continue;
    // a circle is written as two arcs from its left (dot() of utsubo-kit.js): its box comes from its radius
    const p = t.match(/ d="([^"]*)"/)[1];
    for (const [, x, y, r] of p.matchAll(/M(-?[\d.]+) (-?[\d.]+)a([\d.]+) /g)) {
      put(+x, y - r);
      put(+x + 2 * r, +y + +r);
    }
    const q = p.replace(/M[^M]*a[^M]*/g, '').match(/-?[\d.]+/g) || [];
    for (let i = 0; i + 1 < q.length; i += 2) put(+q[i], +q[i + 1]);
  }
  return [Math.floor(a - m), Math.floor(b - m), Math.ceil(c - a + 2 * m), Math.ceil(d - b + 2 * m)];
};

const small = ([x, y]) => [J.neck[0] + (x - J.neck[0]) * SIZE, J.neck[1] + (y - J.neck[1]) * SIZE],
  MANE = Object.fromEntries(Object.entries(HEAD.PTS).map(([k, L]) => [k, L.map(small)]));
const P = draw(K),
  pts = { ...MANE, ...ARMS.PTS, ...CLOTH.PTS };
const on = (b, ...n) => Object.fromEntries(n.map(k => [k, { rect: box(P[k]), b }])),
  hang = (...n) => Object.fromEntries(n.map(k => [k, { rect: box(P[k]), chain: k }]));
const turn = ([, A, B]) => Math.atan2(B[1] - A[1], B[0] - A[0]),
  long = ([, A, B]) => Math.hypot(B[0] - A[0], B[1] - A[1]),
  PALM = 46;
const chain = (n, k, bone, more) => ({ [n]: { on: bone, pts: pts[n], k, ...more } });
const RIG = {
  joints: {
    ...J,
    grip: ARMS.at(J.sword, long(J.sword) + PALM, 0),
    gripN: ARMS.at(J.near, long(J.near) + PALM, 0),
    angle: turn(J.sword),
    sole: { L: [122, 66, 76], R: [122, 66, 76] }
  },
  pieces: {
    ...on('HEAD', 'head', 'headShout', 'headHurt', 'headClosed'),
    ...on('CHEST', 'neck', 'chest', 'collar'),
    ...on('BELLY', 'belly'),
    ...on('HIPS', 'hips', 'obi', 'calyx', 'knot'),
    ...on('S1', 'upperS', 'shoulderS'),
    ...on('S2', 'foreS'),
    ...on('SH', 'handS', 'handSFist', 'handSOpen'),
    ...on('N1', 'upperN', 'shoulderN'),
    ...on('N2', 'foreN'),
    ...on('NH', 'handN', 'handNFist', 'handNOpen'),
    ...on('L1', 'thighL'),
    ...on('L2', 'shinL'),
    ...on('LF', 'footL', 'footLToe'),
    ...on('R1', 'thighR'),
    ...on('R2', 'shinR'),
    ...on('RF', 'footR', 'footRToe'),
    ...hang(...Object.keys(pts))
  },
  chains: {
    ...chain('maneA', 0.34, 'HAT'),
    ...chain('maneB', 0.26, 'HAT'),
    ...chain('maneC', 0.2, 'HAT'),
    ...chain('maneD', 0.24, 'HAT'),
    ...chain('sleeveS', ARMS.HANG, 'S2'),
    ...chain('sleeveN', ARMS.HANG, 'N2'),
    ...chain('skirtL', 0.7, 'HIPS', { legs: 0.24 }),
    ...chain('skirtC', 0.6, 'HIPS', { legs: 0.5 }),
    ...chain('skirtR', 0.7, 'HIPS', { legs: 0.78 }),
    ...chain('lining', 0.6, 'HIPS', { legs: 0.5 }),
    ...chain('trainB', 0.34, 'HIPS'),
    ...chain('trainA', 0.3, 'HIPS')
  },
  swaps: {
    face: { calm: 'head', shout: 'headShout', hurt: 'headHurt', closed: 'headClosed' },
    handS: { grip: 'handS', fist: 'handSFist', open: 'handSOpen' },
    handN: { rest: 'handN', grip: 'handN', fist: 'handNFist', open: 'handNOpen' },
    footL: { flat: 'footL', toe: 'footLToe' },
    footR: { flat: 'footR', toe: 'footRToe' }
  }
};
// The order of drawing, from the back to the front. main: her far arm before the body and behind the head, her near arm over all;
// front: both arms over her head (face: the same, by Kage's name); up: both behind her head, before her body; back: her near arm behind
// the body; far: her far arm behind it; kick: as main, both legs out of the skirt.
const BEHIND = ['trainA', 'trainB', 'maneA', 'maneB', 'maneC', 'knot'],
  LEGS = ['thighL', 'shinL', 'footL', 'thighR', 'shinR', 'footR'],
  SKIRT = ['skirtL', 'skirtR', 'skirtC'],
  TRUNK = ['neck', 'belly', 'chest', 'calyx', 'obi', 'collar'];
const DRESSED = ['lining', 'hips', ...LEGS, ...SKIRT, ...TRUNK],
  FAR = ['sleeveS', 'blade', 'handS', 'upperS', 'foreS', 'shoulderS'],
  NEAR = ['sleeveN', 'handN', 'upperN', 'foreN', 'shoulderN'],
  HEADS = ['head', 'maneD'];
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
RIG.order = Object.fromEntries(Object.entries(ORDER).map(([k, L]) => [k, all(L)]));
const T = THINGS(K),
  blade = T.weapon(),
  links = T.chain(),
  things = T.extra();
module.exports = { J, RIG, draw, box, parts: () => ({ ...P }), weapon: () => blade, chain: () => links, extra: () => things };
