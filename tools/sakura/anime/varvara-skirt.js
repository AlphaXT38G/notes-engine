// Varvara's skirt: a bell of turned wood in three rings, each sunk in the next one, larger, as the dolls are in one another. Rowan on the
// first (black), birds on the second (vermilion), peonies on the last (black). Under each, what goes down inside the next: bare wood, seen
// when they part or tilt.
// They turn on themselves: each ring is drawn four times. a, b, c: a third of a motif further each time, so that c is followed by a
// again; s: turning fast, its colours drawn out in lines. `well`: the mouth of a ring, behind what comes out of it.
const { TURN, AXIS } = require('./varvara-joints.js'),
  PI = Math.PI;
const PHASES = { a: 0, b: 1 / 3, c: 2 / 3 };

module.exports = K => {
  const { MAT, PAINT, F, turned, lacquer, lip, chip, crack, piece, rnd, mix, blend } = K,
    P = require('./varvara-pattern.js')(K),
    { BL, VR, GO, WD } = MAT,
    p = {};
  const ON_RED = { a: PAINT.black, b: PAINT.night, c: PAINT.gold, d: PAINT.light, e: PAINT.light, g: PAINT.red, t: PAINT.wine };
  const RINGS = [
    // n: how many motifs all round; y, R: where the middle of the motif is and how large the wood is there; seen: from where to where it is
    // painted
    {
      k: 'ring1',
      M: BL,
      n: 8,
      seen: [730, 908],
      motif: f =>
        P.rowan(
          f,
          [
            [-50, 62],
            [-40, -6],
            [-14, -76]
          ],
          7,
          27
        ) +
        P.rowan(
          f,
          [
            [-46, 66],
            [-14, 30],
            [40, 18]
          ],
          5,
          22
        ) +
        P.leaf(f, [
          [-44, 68, 1],
          [-8, 58, 7],
          [34, 62, 1]
        ]) +
        P.tendril(f, -18, -70, -0.5, 56, 1, 2.6) +
        P.berries(f, 20, -46, 9, 8.8, { seed: 4 }),
      at: [842, 146]
    },
    {
      k: 'ring2',
      M: VR,
      n: 6,
      seen: [904, 1122],
      motif: f =>
        P.rowan(
          f,
          [
            [-128, 92],
            [-96, 40],
            [-104, -30]
          ],
          5,
          30,
          P.LB
        ) +
        P.tendril(f, 70, 92, -0.5, 76, -1, 3.2, PAINT.black) +
        P.leaf(
          f,
          [
            [-40, 98, 1],
            [0, 72, 11],
            [50, 82, 1]
          ],
          P.LB
        ) +
        P.leaf(
          f,
          [
            [-44, 98, 1],
            [-70, 72, 9],
            [-78, 34, 1]
          ],
          P.LB
        ) +
        P.berries(f, 62, 40, 7, 9.4, { seed: 6, C: { ...ON_RED, b: PAINT.deep, c: PAINT.sky }, stalk: PAINT.black }) +
        P.bird(f, -10, 6, 142, {
          C: { a: PAINT.black, b: PAINT.deep, c: PAINT.gold },
          W: { a: PAINT.black, b: PAINT.gold, c: PAINT.light }
        }),
      at: [1006, 234]
    },
    {
      k: 'ring3',
      M: BL,
      n: 8,
      seen: [1111, 1272],
      motif: f =>
        P.rowan(
          f,
          [
            [60, 60],
            [96, 10],
            [150, -44]
          ],
          5,
          34
        ) +
        P.rowan(
          f,
          [
            [-64, 50],
            [-104, 24],
            [-128, -36]
          ],
          5,
          32
        ) +
        P.leaf(f, [
          [-60, 60, 2],
          [-100, 86, 12],
          [-150, 78, 1]
        ]) +
        P.leaf(f, [
          [50, 66, 2],
          [92, 92, 13],
          [146, 74, 1]
        ]) +
        P.leaf(f, [
          [-30, -50, 2],
          [-62, -84, 10],
          [-104, -86, 1]
        ]) +
        P.berries(f, 128, 6, 8, 11, { seed: 2 }) +
        P.bud(f, -110, -34, 24, -2.1) +
        F(
          [
            [-88, 8],
            [-78, 60],
            [96, 62],
            [66, -72],
            [112, -44],
            [158, 34],
            [40, -96],
            [-40, 92],
            [44, 92]
          ]
            .map((q, i) => P.blob(f, q[0], q[1], i % 2 ? 2.4 : 3.4))
            .join(''),
          PAINT.gold
        ) +
        P.peony(f, 0, 0, 88, { seed: 5 }),
      at: [1192, 325]
    }
  ];
  // where she was knocked: on the edges only, and always at the same places of what is seen (they do not turn with the rest)
  const knock = (T, L) => L.map(([t, y, s, seed, o]) => chip(T.map(t, y), 0, 0, s, seed, o)).join('');
  const chips = [
    T =>
      knock(T, [
        [0.5, 727, 5, 3, { long: 2.6 }],
        [-0.7, 890, 5, 8]
      ]),
    T =>
      knock(T, [
        [-0.36, 902, 7, 5, { long: 2.4 }],
        [0.86, 910, 8, 2, { long: 1.8 }]
      ]),
    T =>
      knock(T, [
        [0.3, 1108, 8, 7, { long: 2.6 }],
        [-0.74, 1322, 9, 4, { long: 2.2 }],
        [0.16, 1320, 11, 9, { long: 2.4 }],
        [0.66, 1312, 7, 1]
      ]) +
      crack(
        T.down(0.2, 1240, 1322)
          .filter((_, i) => i % 3 === 0)
          .reverse(),
        3,
        6,
        { lip: BL.edge }
      )
  ];
  const seat = (T, y) => {
    // what goes down inside the ring below: turned wood, its grooves, the stain of the lacquer above
    const L = [];
    for (let v = y + 14; v < T.y1; v += 15) L.push(v);
    return (
      F(T.band(y, T.y1), WD.co) +
      F(T.band(y, T.y1, -1.4, -0.3), WD.c) +
      F(T.band(y, T.y1, 0.6, PI / 2), WD.cn) +
      F(L.map(v => T.band(v, v + 2.4)).join(''), WD.cn) +
      F(T.band(y, y + 9), WD.cn)
    );
  };
  for (const [i, R] of RINGS.entries()) {
    const T = turned(TURN[R.k], AXIS),
      [a, b] = R.seen,
      last = i === 2,
      period = (2 * PI) / R.n;
    const paint = phase => {
      let h = '';
      for (let j = -R.n; j <= R.n; j++) {
        const t = (j + phase) * period - 0.42;
        if (t < -PI / 2 - period * 0.8 || t > PI / 2 + period * 0.8) continue;
        const f = T.map(t, R.at[0], R.at[1]);
        h += R.motif(f, j);
      }
      return h;
    };
    // turning fast: what was painted is a sheaf of lines
    const streaks = () => {
      const r = rnd(7 + i),
        C =
          i === 1
            ? [PAINT.black, PAINT.black, PAINT.gold, PAINT.light, PAINT.wine, PAINT.coral]
            : [PAINT.red, PAINT.coral, PAINT.gold, PAINT.wine, PAINT.light, PAINT.red];
      let h = '';
      for (let y = a + 8; y < b - 4; y += 3 + r() * 5) {
        const c = C[Math.floor(r() * C.length)],
          t0 = -1.7 + r() * 1.2,
          t1 = t0 + 0.8 + r() * 2.2,
          w = 1.2 + r() * 3.4,
          L = T.round(y, Math.max(-PI / 2, t0), Math.min(PI / 2, t1));
        if (t1 > -1.4)
          h += F(K.ribbon(L.map((q, k) => [q[0], q[1], w * Math.pow(Math.sin(PI * mix(0.06, 0.94, k / (L.length - 1))), 0.6)])), c, 0.86);
      }
      return h;
    };
    const ring = (painted, still) => {
      const O = T.outline(T.y0, T.y1, { near: 1, foot: last ? '' : 'hid' }),
        hem = last
          ? F(T.band(1274, 1322), blend(VR.c, VR.co, 0.3)) +
            P.border(T, 1281, 34, { a: PAINT.gold, b: PAINT.light }) +
            lip(T, 1268, 8, { k: 1 })
          : '';
      // the edge it stands on, bare
      const edge = last
        ? F(T.band(1320, 1335), WD.c) +
          F(T.band(1320, 1335, -1.4, 0.1), WD.cj) +
          F(T.band(1320, 1335, 0.7, PI / 2) + T.band(1330, 1335), WD.co) +
          F(T.band(1318.6, 1321), MAT.BL.t)
        : '';
      return piece(O, R.M, {
        as: 'lacquer',
        moon: 6,
        warm: 6,
        w: 5.6,
        lit: [T.strip(-1.36, u => -0.66 + 0.08 * Math.sin(u * 4 + i), a - 20, last ? T.y1 : b)],
        over: painted + hem + lacquer(T, a, last ? 1330 : b, { high: 0.02, low: last ? 0.93 : 0.8 }) + (last ? '' : seat(T, b)),
        top: edge + lip(T, T.y0, 13, { beads: i === 1 ? 11 : 0 }) + (still ? chips[i](T) : '')
      });
    };
    for (const k in PHASES) p[R.k + k] = ring(paint(PHASES[k]), 1);
    p[R.k + 's'] = ring(streaks());
    // its mouth: the thickness of the wood, then the dark
    const y = T.y0,
      all = k => K.path(T.round(y, -PI, PI, k));
    p['well' + (i + 1)] = F(all(1.03), GO.t) + F(all(1.015), GO.co) + F(all(0.985), WD.co) + F(all(0.9), WD.cn) + F(all(0.885), MAT.HOLE);
  }
  return p;
};
