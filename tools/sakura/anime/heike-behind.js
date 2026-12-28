// What Heike carries on his back: the pole of his clan's banner, snapped, with three rags of red cloth (chains), and the four thin legs
// of the crab, that came out through the plates. Each leg is a chain of two stiff links: hung from the bone SAYA with a stiffness of its
// own, it follows its turn (`sa` of a pose) more or less, so that the four open like a fan when it turns: -30 folded, 38 wide open.
const PTS = {
  ragA: [
    [852, 186],
    [894, 300],
    [924, 414],
    [976, 522]
  ],
  ragB: [
    [928, 206],
    [990, 294],
    [1042, 388],
    [1108, 466]
  ],
  ragC: [
    [786, 340],
    [856, 414],
    [914, 500],
    [984, 576]
  ],
  legA: [
    [700, 630],
    [916, 466],
    [1052, 700]
  ],
  legB: [
    [716, 664],
    [990, 604],
    [1056, 872]
  ],
  legC: [
    [722, 700],
    [974, 752],
    [986, 1010]
  ],
  legD: [
    [712, 740],
    [894, 882],
    [862, 1112]
  ]
};
// how much each leg turns with the bone: the upper ones up, the last one down (the turn is 0.3 + 0.7 k)
const OPEN = { legA: 0.95, legB: 0.6, legC: -0.5, legD: -0.9 };
module.exports = K => {
  const { MAT, F, mix, piece, drape, vine, claw, line, noise, ribbon, flat, barnacles, metal, cord, along } = K,
    { BA, BD, PF, RU, GW, BO } = MAT,
    WD = { ...RU, c: K.blend(RU.c, MAT.LQ.c, 0.35), cj: K.blend(RU.cj, MAT.LQ.cj, 0.3) },
    p = {};
  // ---------- the pole: dark wood, two rings, its end splintered; the arm the cloth hung from
  p.pole =
    vine(
      [
        [820, 168, 6],
        [886, 186, 6.4],
        [964, 210, 4.6]
      ],
      WD,
      { grain: 1, w: 4.6 }
    ) +
    vine(
      [
        [692, 710, 11],
        [746, 480, 10.4],
        [800, 250, 9.6],
        [822, 156, 8.6]
      ],
      WD,
      { grain: 2, w: 5.4, moon: 5, warm: 4, fine: 1, root: 1 }
    ) +
    piece(
      [
        [813, 160, 1],
        [808, 128, 1],
        [818, 140, 1],
        [826, 102, 1],
        [830, 136, 1],
        [842, 122, 1],
        [832, 164, 1]
      ],
      { ...WD, c: BO.co },
      { w: 4, moon: 3, warm: 2, as: 'wood' }
    ) +
    cord(
      [
        [804, 186],
        [820, 178],
        [838, 188],
        [828, 200],
        [808, 196]
      ],
      6,
      BO,
      { w: 3.6 }
    ) +
    metal(
      [
        [768, 340, 1],
        [792, 346, 1],
        [788, 366, 1],
        [764, 360, 1]
      ],
      GW,
      { w: 4, moon: 3, warm: 3 }
    ) +
    barnacles([
      [756, 434, 12],
      [762, 454, 9]
    ]);

  // ---------- the rags: long, their ends eaten away in strips
  const rag = (P, a, b, o) => {
    const L = line(
        P.map(q => [q[0], q[1], 1]),
        8
      ),
      n = L.length - 1,
      r = noise(o.seed);
    const Q = [0, 0.16, 0.36, 0.6, 0.82, 1].map((t, i) => {
      const q = L[Math.round(n * t)];
      return [q[0], q[1] - (i ? 0 : 8), mix(a, b, [0, 0.4, 0.6, 0.8, 0.9, 1][i])];
    });
    const teeth = o.teeth || 3;
    return drape(Q, BA, BD, {
      n: 3,
      hem: 0.02,
      w: 5,
      moon: 5,
      warm: 5,
      root: 0.12,
      ...o,
      cut: k => {
        const u = (k + 1) / 2;
        return (0.72 + 0.28 * Math.abs(Math.sin(u * Math.PI * teeth + o.seed))) * (0.8 + 0.24 * r(u * 4 + o.seed));
      }
    });
  };
  // a moth, the crest of the clan, faded in the cloth
  const crest = (P, t, z) => {
    const A = along(P.map(q => [q[0], q[1], 1])),
      c = A.at(t, 0),
      e = A.at(t + 0.06, 0),
      a = Math.atan2(e[1] - c[1], e[0] - c[0]) - Math.PI / 2,
      g = (u, v) => [c[0] + (u * Math.cos(a) - v * Math.sin(a)) * z, c[1] + (u * Math.sin(a) + v * Math.cos(a)) * z];
    const wing = s =>
      [
        [
          [3, 6, 1],
          [16, -22],
          [42, -34],
          [48, -12],
          [30, 6],
          [10, 10, 1]
        ],
        [
          [4, 12, 1],
          [26, 14],
          [34, 30],
          [16, 36],
          [6, 24, 1]
        ]
      ]
        .map(L => flat(L.map(q => [...g(q[0] * s, q[1]), q[2] || 0])))
        .join('');
    return (
      F(wing(1) + wing(-1), BO.cj, 0.62) +
      F(
        ribbon([
          [...g(0, -8), 1.6],
          [...g(0, 12), 4],
          [...g(0, 36), 1]
        ]),
        BO.cj,
        0.62
      )
    );
  };
  p.ragA = rag(PTS.ragA, 40, 56, { seed: 3, teeth: 3, over: crest(PTS.ragA, 0.36, 0.86) });
  p.ragB = rag(PTS.ragB, 26, 40, { seed: 8, teeth: 2, n: 2 });
  p.ragC = rag(PTS.ragC, 26, 34, { seed: 5, teeth: 2, n: 2 });

  // ---------- the thin legs: a thigh, thick, with thorns on its back, and a blade that ends in ivory
  for (const n of Object.keys(OPEN)) {
    const [A, B, C] = PTS[n],
      at = (P, Q, t, h) => {
        const l = Math.hypot(Q[0] - P[0], Q[1] - P[1]);
        return [mix(P[0], Q[0], t) + ((Q[1] - P[1]) / l) * h, mix(P[1], Q[1], t) - ((Q[0] - P[0]) / l) * h];
      };
    p[n + 0] = claw(
      [
        [...at(A, B, -0.06, 0), 17],
        [...at(A, B, 0.3, 6), 25],
        [...at(A, B, 0.7, 6), 22],
        [...at(A, B, 0.96, 0), 16],
        [...at(A, B, 1.05, 0), 9]
      ],
      PF,
      {
        tip: 1,
        w: 5.4,
        moon: 6,
        warm: 5,
        thorns: [
          [0.34, -1, 13],
          [0.54, -1, 14],
          [0.74, -1, 13]
        ]
      }
    );
    p[n + 1] = claw(
      [
        [...at(B, C, -0.05, 0), 13],
        [...at(B, C, 0.12, 5), 19],
        [...at(B, C, 0.42, 14), 17],
        [...at(B, C, 0.76, 12), 11],
        [...at(B, C, 1, 0), 0.8]
      ],
      PF,
      {
        tip: 0.66,
        w: 5.2,
        moon: 5,
        warm: 5,
        thorns: [
          [0.26, -1, 11],
          [0.44, -1, 10]
        ]
      }
    );
  }
  return p;
};
Object.assign(module.exports, { PTS, OPEN });
