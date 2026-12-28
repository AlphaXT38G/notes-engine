// Silverine's skirt: the table cloth of the banquet, ivory damask with its lace, tied on her near hip. It opens in front of her far leg.
// Three widths led by the legs (`legs`: 0 the far one, 1 the near one), the dark inside behind them, two corners that trail; the wine she
// walked in has climbed their hems. A swag round the hips hides where they are sewn; the knot is behind.
const PTS = {
  skirtL: [
    [506, 780],
    [456, 920],
    [418, 1088],
    [392, 1262]
  ],
  skirtC: [
    [548, 784],
    [536, 950],
    [520, 1120],
    [502, 1310]
  ],
  skirtR: [
    [600, 780],
    [636, 940],
    [660, 1150],
    [668, 1388]
  ],
  lining: [
    [556, 784],
    [552, 950],
    [546, 1140],
    [540, 1296]
  ],
  trainB: [
    [604, 776],
    [676, 930],
    [748, 1100],
    [826, 1276],
    [940, 1428]
  ],
  trainA: [
    [620, 772],
    [716, 884],
    [814, 1016],
    [908, 1164],
    [1000, 1318]
  ]
};
module.exports = K => {
  const { MAT, drape, piece, leaf, lace, along, line, mix, F, flat, ribbon, damask, blend, sm } = K,
    { CL, CD, WN } = MAT,
    p = {};
  // a width of cloth that follows a chain: its half widths at the root and at the hem. off: how much of it lies on the right of the chain
  // (0: half): what trails lies down on the ground on its left edge, and must not go under it
  const width = (P, a, b, o) => {
    const L = line(
        P.map(q => [q[0], q[1], 1]),
        8
      ),
      n = L.length - 1;
    const Q = [0, 0.14, 0.34, 0.6, 0.82, 1].map((t, i) => {
      const q = L[Math.round(n * t)];
      const w = mix(a, b, [0, 0.26, 0.5, 0.72, 0.87, 1][i]),
        z = L[Math.min(n, Math.round(n * t) + 3)],
        y = L[Math.max(0, Math.round(n * t) - 3)],
        l = Math.hypot(z[0] - y[0], z[1] - y[1]),
        d = (o.off || 0) * w * t;
      return [q[0] + (o.dx || 0) * t * t + (d * (z[1] - y[1])) / l, q[1] - 14 * (1 - t) - (d * (z[0] - y[0])) / l, w];
    });
    return drape(Q, o.M || CL, o.N || CD, { root: 0.1, w: 5.2, ...o });
  };
  const dim = { M: CD, N: { ...CD, c: CD.co, cj: CD.c, co: CD.cn } };
  p.lining = width(PTS.lining, 62, 150, {
    M: { ...CD, c: CD.co, cj: blend(CD.co, CD.c, 0.5), co: CD.cn, cn: '#2d2656' },
    N: { ...CD, c: CD.cn },
    n: 6,
    off: 0.3,
    seed: 4,
    stain: 0.86,
    moon: 0,
    warm: 3
  });
  p.skirtL = width(PTS.skirtL, 30, 66, {
    ...dim,
    n: 2,
    seed: 7,
    stain: 0.8,
    lace: 26,
    rows: 5,
    cols: 2,
    dx: -10,
    cut: k => 0.96 + 0.05 * k
  });
  p.skirtC = width(PTS.skirtC, 48, 104, { n: 4, seed: 2, stain: 0.8, lace: 28, rows: 5, cols: 3, cut: k => 0.9 - 0.13 * k });
  p.skirtR = width(PTS.skirtR, 40, 116, { off: 0.5, n: 4, seed: 5, stain: 0.8, lace: 28, rows: 6, cols: 3, cut: k => 0.97 + 0.03 * k });
  p.trainB = width(PTS.trainB, 34, 120, {
    off: 0.62,
    ...dim,
    M: { ...CD, cj: CL.c },
    n: 4,
    seed: 11,
    stain: 0.76,
    lace: 28,
    rows: 7,
    cols: 3,
    cut: k => 0.93 - 0.07 * k
  });
  p.trainA = width(PTS.trainA, 30, 104, {
    off: 0.62,
    ...dim,
    n: 3,
    seed: 13,
    stain: 0.78,
    lace: 28,
    rows: 6,
    cols: 3,
    cut: k => 0.92 - 0.1 * k
  });

  // ---------- the swag: the cloth drawn across the hips, from the front up to the knot
  const across = (L, o) => {
    const A = along(L);
    return piece(K.around(A, { fine: 1 }), CL, {
      as: 'cloth',
      moon: 5,
      warm: 4,
      w: 4.8,
      ...o,
      over:
        F(
          A.strip(
            0,
            1,
            t => -1.2,
            t => -0.3 + 0.1 * Math.sin(t * 5)
          ),
          CL.cj
        ) +
        damask(A.at, 5, 2, { op: 0.26, c: CL.cl }) +
        F(
          A.strip(0, 1, t => 0.46 + 0.1 * Math.sin(t * 6), 1.2),
          CL.co
        ) +
        F(A.thin(0.2, 0.06, 0.8, 2.4) + A.thin(-0.36, 0.3, 0.97, 2), CL.cn) +
        F(A.strip(0, 1, 0.8, 1.2), CL.cn, 0.8)
    });
  };
  p.swag =
    across([
      [484, 806, 10],
      [510, 836, 26],
      [560, 842, 30],
      [606, 818, 26],
      [640, 778, 13]
    ]) +
    across([
      [488, 780, 8],
      [512, 806, 20],
      [560, 810, 23],
      [606, 790, 20],
      [636, 758, 11]
    ]) +
    across([
      [494, 758, 6],
      [518, 780, 14],
      [562, 782, 16],
      [604, 766, 14],
      [630, 742, 8]
    ]);
  // ---------- the knot, and the two short ends that fall from it
  const end = (L, o) => drape(L, CL, CD, { n: 2, hem: 0.05, w: 4.8, moon: 4, warm: 4, lace: 18, gap: 20, ...o });
  p.knot =
    end(
      [
        [640, 764, 10],
        [672, 812, 22],
        [690, 872, 34],
        [698, 936, 42]
      ],
      { seed: 3 }
    ) +
    end(
      [
        [646, 754, 9],
        [690, 770, 20],
        [734, 806, 30],
        [770, 856, 36]
      ],
      { seed: 8 }
    ) +
    piece(
      [
        [620, 744],
        [636, 728],
        [660, 726],
        [678, 742],
        [680, 766],
        [664, 784],
        [640, 784],
        [624, 768]
      ],
      CL,
      {
        as: 'cloth',
        lit: [
          [
            [616, 750, 1],
            [640, 724],
            [668, 726, 1],
            [660, 748],
            [630, 764, 1]
          ]
        ],
        shade: [
          [
            [630, 776, 1],
            [660, 768],
            [684, 742, 1],
            [690, 790, 1],
            [630, 792, 1]
          ]
        ],
        lines: [
          [
            [
              [626, 760],
              [646, 750],
              [672, 738]
            ],
            2.8
          ],
          [
            [
              [634, 776],
              [654, 766],
              [676, 752]
            ],
            2.6
          ]
        ],
        w: 4.8,
        moon: 5
      }
    );
  return p;
};
module.exports.PTS = PTS;
