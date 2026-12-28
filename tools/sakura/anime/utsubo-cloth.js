// Utsubo's skirt: long leaves in layers, hung from the hips. Three panels in front, each led by the legs, but never as far as a leg goes
// (`legs`: 0 the far one, 1 the near one): so the leaves part when she lifts one, and it comes out between them; the dark inside of the
// skirt behind the legs, and two trains that follow her and lie down on the ground; the knot of the belt.
const PTS = {
  skirtL: [
    [512, 772],
    [480, 940],
    [446, 1140],
    [404, 1366]
  ],
  skirtC: [
    [552, 778],
    [540, 950],
    [520, 1156],
    [486, 1398]
  ],
  skirtR: [
    [602, 772],
    [632, 940],
    [670, 1140],
    [718, 1366]
  ],
  lining: [
    [560, 780],
    [568, 950],
    [580, 1150],
    [592, 1388]
  ],
  trainB: [
    [596, 768],
    [668, 940],
    [764, 1116],
    [890, 1290],
    [1056, 1428]
  ],
  trainA: [
    [604, 764],
    [716, 890],
    [848, 1024],
    [1000, 1158],
    [1172, 1268]
  ]
};
module.exports = K => {
  const { MAT, leaf, line } = K,
    { JA, JD, PL, PD } = MAT,
    p = {},
    dim = M => ({ ...M, c: M.co, cj: M.c, co: M.cn });
  const middle = P =>
    line(
      P.map(q => [q[0], q[1], 1]),
      8
    );
  // a leaf that follows a chain: s: moved aside at its root; dx, dy: at its tip; w: its widest; k: its length, 1 as long as the chain
  const long = (P, w, o) => {
    const L = middle(P),
      n = L.length - 1,
      k = o.k || 1,
      W = o.widths || [0.34, 0.62, 0.94, 1, 0.78, 0.4, 0];
    const Q = [0, 0.12, 0.3, 0.52, 0.74, 0.9, 1].map((t, i) => {
      const q = L[Math.min(n, Math.round(n * k * t))],
        u = t * k;
      return [q[0] + (o.s || 0) + (o.dx || 0) * u * u, q[1] - 16 * (1 - t) + (o.dy || 0) * u * u, Math.max(0.5, w * W[i])];
    });
    return leaf(Q, o.M || JA, o.N || PL, {
      root: 1,
      veins: 13,
      moon: 7,
      warm: 5.4,
      rib: 4,
      wave: [0.05, 9],
      reach: 0.08,
      dark: 0.14,
      dry: 0.66,
      ...o,
      w: 5.4
    });
  };
  const D = { M: JD, N: PD },
    IN = { M: dim(PD), N: PD, veins: 11, moon: 0, warm: 3 };

  p.lining =
    long(PTS.lining, 74, { ...IN, s: -46, dx: -36, k: 0.9, warm: 0 }) +
    long(PTS.lining, 74, { ...IN, s: 44, dx: 34, k: 0.88 }) +
    long(PTS.lining, 78, { ...IN, dx: -8 });
  p.skirtL =
    long(PTS.skirtL, 46, { ...D, s: -10, dx: -34, k: 0.86, dy: -10, turns: [[0.34, 0.86, 1, 0.5]] }) +
    long(PTS.skirtL, 50, {
      ...D,
      s: 12,
      dx: 26,
      turns: [
        [0.2, 0.5, -1, 0.36],
        [0.5, 0.96, 1, 0.56]
      ],
      bites: [[0.42, 1, 0.2, 0.014]]
    });
  p.skirtR =
    long(PTS.skirtR, 46, { ...D, s: 16, dx: 48, k: 0.88, turns: [[0.34, 0.9, -1, 0.5]] }) +
    long(PTS.skirtR, 54, {
      s: -8,
      dx: -16,
      turns: [
        [0.3, 0.66, 1, 0.36],
        [0.52, 0.97, -1, 0.6]
      ]
    });
  p.skirtC =
    long(PTS.skirtC, 40, { ...D, s: -26, dx: -36, k: 0.84, turns: [[0.4, 0.92, 1, 0.5]] }) +
    long(PTS.skirtC, 40, { ...D, s: 26, dx: 40, k: 0.8, turns: [[0.4, 0.92, -1, 0.5]] }) +
    long(PTS.skirtC, 56, {
      lit: -1,
      turns: [
        [0.26, 0.62, -1, 0.36],
        [0.56, 0.97, 1, 0.6]
      ],
      bites: [[0.36, 1, 0.22, 0.014]]
    });
  p.trainA =
    long(PTS.trainA, 40, { ...D, dx: 6, dy: -92, k: 0.9, veins: 15, turns: [[0.42, 0.93, 1, 0.5]] }) +
    long(PTS.trainA, 48, {
      ...D,
      veins: 16,
      dy: 20,
      turns: [
        [0.24, 0.6, 1, 0.4],
        [0.56, 0.97, -1, 0.6]
      ]
    });
  p.trainB =
    long(PTS.trainB, 44, { ...D, dx: 60, dy: -84, k: 0.9, veins: 15, turns: [[0.4, 0.94, 1, 0.5]] }) +
    long(PTS.trainB, 58, {
      veins: 17,
      dx: -14,
      dy: 14,
      turns: [
        [0.2, 0.52, 1, 0.36],
        [0.48, 0.97, -1, 0.6]
      ],
      bites: [[0.62, 1, 0.22, 0.012]]
    });
  // the knot of the belt, behind her: leaves folded in two, their points falling
  const fold = (P, o) => leaf(P, o.M || PL, JA, { root: 1, veins: 7, w: 5.2, moon: 6, warm: 5, rib: 3.6, ...o });
  p.knot =
    fold(
      [
        [592, 742, 14],
        [648, 790, 30],
        [672, 856, 26],
        [664, 930, 0.5]
      ],
      { M: PD, turns: [[0.4, 0.9, -1, 0.5]] }
    ) +
    fold(
      [
        [590, 734, 16],
        [644, 700, 38],
        [704, 706, 42],
        [748, 750, 26],
        [762, 804, 0.5]
      ],
      { turns: [[0.3, 0.8, 1, 0.5]] }
    ) +
    fold(
      [
        [590, 730, 14],
        [622, 676, 32],
        [672, 642, 32],
        [724, 640, 18],
        [764, 662, 0.5]
      ],
      { M: PD, turns: [[0.36, 0.9, 1, 0.5]] }
    );
  return p;
};
module.exports.PTS = PTS;
