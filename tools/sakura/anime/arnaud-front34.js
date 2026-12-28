// ARNAUD, the musketeer: a French duellist of 1630 washed ashore in Japan. Three quarters front, facing left, in pieces on his joints. What
// each piece is: arnaud-body.js (doublet, belt, baldric, collar), arnaud-legs.js (breeches, boots, spurs), arnaud-arms.js and -hands.js,
// arnaud-head.js (face, hair, hat, plume), arnaud-cape.js (cape, scabbard), arnaud-sword.js (rapier, dagger), arnaud-things.js (what is
// thrown); where he bends: arnaud-joints.js; the pens: arnaud-kit.js. Here: how they go together.
//   parts('night') -> { piece: svg }; weapon(): the rapier; extra(); RIG; drawn(pens) -> the same fighter by other pens (arnaud-art.js).
// S: his right arm (far, on the left of the picture), gloved, it holds the rapier; N: his left one (near), bare, `grip`: with the dagger.
const FILM = require('./arnaud-kit.js'),
  J = require('./arnaud-joints.js'),
  SWORD = require('./arnaud-sword.js'),
  THINGS = K => require('./arnaud-things.js')(K),
  { PALM } = require('./arnaud-hands.js'),
  { box, frame } = FILM;
const own = K => ({
  B: require('./arnaud-body.js')(K),
  L: require('./arnaud-legs.js')(K),
  A: require('./arnaud-arms.js')(K),
  H: require('./arnaud-head.js')(K),
  C: require('./arnaud-cape.js')(K)
});
const draw = ({ B, L, A, H, C }) => {
  const p = { ...B.torso(), ...H.hair(), ...H.hat(), crown: H.crown(), plume: H.plume(), clasp: H.clasp(), ...C.cloth() },
    s = A.hands(J.sword, 0),
    n = A.hands(J.near, 1);
  for (const [k, near] of [
    ['L', 0],
    ['R', 1]
  ]) {
    p['thigh' + k] = L.thigh(J[k], near);
    p['top' + k] = L.top(J[k], near);
    p['shin' + k] = L.shin(J[k], near);
    p['foot' + k] = L.foot(J[k], near);
    p[`foot${k}Toe`] = L.foot(J[k], near, 1);
  }
  Object.assign(p, {
    upperS: A.upper(J.sword, 0),
    wingS: A.wing(J.sword, 0),
    foreS: A.fore(J.sword, 0),
    handS: s.grip,
    handSFist: s.fist,
    handSOpen: s.open,
    upperN: A.upper(J.near, 1),
    wingN: A.wing(J.near, 1),
    foreN: A.fore(J.near, 1),
    handN: n.rest,
    handNGrip: n.grip,
    handNFist: n.fist,
    handNOpen: n.open,
    head: H.head('calm'),
    headShout: H.head('shout'),
    headHurt: H.head('hurt'),
    headClosed: H.head('closed')
  });
  return p;
};
const film = own(FILM),
  P = draw(film),
  pts = { ...film.B.PTS, ...film.H.PTS, ...film.C.PTS };
const chain = (n, k, on, more) => [n, { on, pts: pts[n], k, ...more }];
const chains = Object.fromEntries([
  chain('capeA', 0.3, 'CHEST'),
  chain('capeB', 0.2, 'CHEST'),
  chain('mantle', 0.06, 'N1'),
  chain('scab', 0.75, 'HIPS'),
  chain('tabL', 0.8, 'HIPS', { legs: 0 }),
  chain('tabC', 0.8, 'HIPS', { legs: 0.4 }),
  chain('tabR', 0.8, 'HIPS', { legs: 1 }),
  chain('hairB', 0.45, 'HEAD'),
  chain('hairN', 0.5, 'HEAD'),
  chain('hairS', 0.5, 'HEAD'),
  chain('plume', 0.42, 'HAT')
]);
const swaps = {
  face: { calm: 'head', shout: 'headShout', hurt: 'headHurt', closed: 'headClosed' },
  handS: { grip: 'handS', fist: 'handSFist', open: 'handSOpen' },
  handN: { rest: 'handN', grip: 'handNGrip', fist: 'handNFist', open: 'handNOpen' },
  footL: { flat: 'footL', toe: 'footLToe' },
  footR: { flat: 'footR', toe: 'footRToe' }
};
const on = (b, ...n) => n.map(k => [k, { rect: box(P[k]), b }]),
  hung = Object.keys(chains).map(k => [k, { rect: box(P[k]), chain: k }]),
  turn = ([, a, b]) => Math.atan2(b[1] - a[1], b[0] - a[0]),
  palm = ([, e, w]) => frame(e, w)(frame(e, w).len + PALM, 0);
// From the back to the front. main: his far arm before his body and behind his head, the near one over all, but its shoulder under the
// cape and the collar; front: both forearms over his head (face: the same, by Kage's name); up: both arms behind his head and his hat;
// back: the near arm behind his body; far: the far arm behind it; kick: as main, both legs over the skirt of the doublet.
// Every drawing of a face, a hand, a foot is there next to the others of its group: the game shows the one chosen.
const CAPE = ['capeA', 'scab', 'capeB'],
  leg = k => ['top' + k, 'thigh' + k, 'shin' + k, 'foot' + k],
  LEGS = [...leg('L'), 'hips', ...leg('R')],
  TABS = ['tabL', 'tabR', 'tabC'],
  TRUNK = ['neck', 'belly', 'chest', 'belt', 'baldric'],
  FAR = ['upperS', 'wingS', 'handS', 'foreS', 'blade'],
  SHOULDER = ['upperN', 'wingN', 'mantle'],
  HEAD = ['hairS', 'head', 'hairN', 'crown', 'hat', 'plume', 'clasp'],
  REACH = ['handN', 'foreN'];
const all = L =>
  L.flatMap(n => {
    for (const g of Object.values(swaps)) {
      const v = [...new Set(Object.values(g))];
      if (v[0] === n) return v;
    }
    return [n];
  });
const ORDER = {
  main: ['hatB', ...CAPE, 'hairB', ...LEGS, ...TABS, ...TRUNK, ...FAR, ...SHOULDER, 'collar', ...HEAD, ...REACH],
  front: ['hatB', ...CAPE, 'hairB', ...LEGS, ...TABS, ...TRUNK, ...SHOULDER, 'collar', ...HEAD, ...FAR, ...REACH],
  up: ['hatB', ...CAPE, 'hairB', ...LEGS, ...TABS, ...TRUNK, ...FAR, 'upperN', 'wingN', ...REACH, 'mantle', 'collar', ...HEAD],
  back: ['hatB', ...REACH, 'upperN', ...CAPE, 'hairB', ...LEGS, ...TABS, ...TRUNK, ...FAR, 'wingN', 'mantle', 'collar', ...HEAD],
  far: ['hatB', ...FAR, ...CAPE, 'hairB', ...LEGS, ...TABS, ...TRUNK, ...SHOULDER, 'collar', ...HEAD, ...REACH],
  kick: ['hatB', ...CAPE, 'hairB', 'hips', ...TABS, ...leg('R'), ...leg('L'), ...TRUNK, ...FAR, ...SHOULDER, 'collar', ...HEAD, ...REACH]
};
ORDER.face = ORDER.front;
const RIG = {
  joints: {
    ...J,
    grip: palm(J.sword),
    gripN: palm(J.near),
    angle: turn(J.sword) + (SWORD.SLANT * Math.PI) / 180,
    holdN: turn(J.near) + (SWORD.LOW * Math.PI) / 180,
    butt: SWORD.BUTT,
    sole: { L: [128, 36, 81], R: [128, 36, 81] }
  },
  pieces: Object.fromEntries([
    ...on('HIPS', 'hips', 'belt'),
    ...on('BELLY', 'belly'),
    ...on('CHEST', 'neck', 'chest', 'baldric', 'collar'),
    ...on('HEAD', 'head', 'headShout', 'headHurt', 'headClosed', 'crown'),
    ...on('HAT', 'hatB', 'hat', 'clasp'),
    ...on('S1', 'upperS', 'wingS'),
    ...on('S2', 'foreS'),
    ...on('SH', 'handS', 'handSFist', 'handSOpen'),
    ...on('N1', 'upperN', 'wingN'),
    ...on('N2', 'foreN'),
    ...on('NH', 'handN', 'handNGrip', 'handNFist', 'handNOpen'),
    ...on('L1', 'thighL'),
    ...on('L2', 'topL', 'shinL'),
    ...on('LF', 'footL', 'footLToe'),
    ...on('R1', 'thighR'),
    ...on('R2', 'topR', 'shinR'),
    ...on('RF', 'footR', 'footRToe'),
    ...hung
  ]),
  chains,
  swaps,
  order: Object.fromEntries(Object.entries(ORDER).map(([k, L]) => [k, all(L)]))
};
// the fighter by the pens given
const drawn = K => {
  const q = draw(own(K));
  return { parts: () => ({ ...q }), weapon: () => SWORD.weapon(K), extra: () => THINGS(K) };
};
module.exports = { J, RIG, parts: () => ({ ...P }), weapon: () => SWORD.weapon(FILM), extra: () => THINGS(FILM), drawn };
