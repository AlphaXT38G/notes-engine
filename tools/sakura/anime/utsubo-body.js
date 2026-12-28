// Utsubo's trunk and legs. The chest: strands of ivory crossed over strands of bark, as the two sides of a kimono, with the amber light
// in the opening of the collar; a waist of thin vines, held by a leaf wound round it; two legs of braided roots, ending in root claws.
const PI = Math.PI;
module.exports = (K, J) => {
  const { F, MAT, mix, sm, path, flat, piece, along, vine, twist, leaf, lashes, drop } = K,
    { IV, BK, BD, JA, JD, PL, PD, TH, AM } = MAT,
    p = {};
  const V = (L, M, o) => vine(L, M, { grain: 2, w: 4.4, ...o }),
    dark = M => ({ ...M, c: M.co, cj: M.c, co: M.cn });

  // ---------- the neck: a stalk that bends, two tall sepals behind it
  const sepal = (P, M, N, o = {}) =>
    leaf(P, M, N, { root: 1, veins: 5, rib: 2.8, w: 4.6, moon: 4, warm: 3.4, wave: [0.03, 5], reach: 0.16, ...o });
  p.neck =
    sepal(
      [
        [586, 478, 14],
        [622, 430, 30],
        [644, 376, 26],
        [652, 322, 0.5]
      ],
      JD,
      PD,
      { turns: [[0.3, 0.86, -1, 0.5]] }
    ) +
    sepal(
      [
        [512, 474, 12],
        [478, 432, 24],
        [462, 388, 21],
        [462, 344, 0.5]
      ],
      JD,
      PD,
      { turns: [[0.3, 0.86, 1, 0.5]] }
    ) +
    V(
      [
        [566, 500, 34],
        [560, 468, 25],
        [550, 436, 20],
        [543, 400, 19]
      ],
      IV,
      { root: 1, end: 1, grain: 3, shade: 1.1 }
    ) +
    V(
      [
        [590, 490, 9],
        [574, 462, 9],
        [554, 440, 8],
        [530, 418, 6],
        [526, 396, 5]
      ],
      BK,
      { root: 1, end: 1, grain: 1, w: 3.6 }
    );

  // ---------- the chest. Behind the strands, the dark of the hollow trunk, and the light in it
  const hollow = [
    [500, 456, 1],
    [470, 462],
    [444, 478],
    [436, 508],
    [446, 548],
    [464, 592],
    [480, 636],
    [490, 676],
    [506, 700, 2],
    [554, 706, 2],
    [602, 698, 2],
    [614, 664],
    [628, 616],
    [644, 564],
    [654, 514],
    [648, 480],
    [622, 462],
    [590, 456, 1],
    [544, 462]
  ];
  const lamp = [
    [
      AM.cn,
      [
        [530, 470, 1],
        [506, 478],
        [514, 510],
        [534, 548],
        [552, 566, 1],
        [566, 540],
        [584, 500],
        [588, 470, 1]
      ]
    ],
    [
      AM.co,
      [
        [528, 474, 1],
        [514, 484],
        [522, 510],
        [538, 538],
        [552, 550, 1],
        [564, 530],
        [576, 500],
        [580, 474, 1]
      ]
    ],
    [
      AM.c,
      [
        [532, 478, 1],
        [526, 494],
        [536, 518],
        [551, 532, 1],
        [562, 512],
        [568, 490],
        [566, 476, 1]
      ]
    ],
    [
      AM.cj,
      [
        [540, 482, 1],
        [540, 500],
        [551, 516, 1],
        [558, 498],
        [556, 482, 1]
      ]
    ]
  ];
  const base = piece(
    hollow,
    { ...BK, c: K.blend(BK.cn, BK.t, 0.2), cj: K.blend(BK.cn, BK.co, 0.3), co: K.blend(BK.cn, BK.t, 0.5), cn: K.blend(BK.cn, BK.t, 0.8) },
    { over: lamp.map(([c, L]) => F(flat(L), c)).join(''), moon: 5, warm: 4, w: 5 }
  );
  // thin tendrils across the light
  const lace = [
    [
      [506, 470, 2.6],
      [530, 496, 2.4],
      [560, 512, 2.2],
      [588, 512, 1.4]
    ],
    [
      [592, 474, 2.6],
      [566, 492, 2.4],
      [540, 520, 2],
      [528, 546, 1.2]
    ],
    [
      [548, 462, 2.4],
      [546, 490, 2.2],
      [556, 520, 2],
      [554, 556, 1.2]
    ]
  ]
    .map(L => V(L, BK, { grain: 0, w: 2.8, moon: 0, warm: 0 }))
    .join('');
  const under = [
    // the side that goes under: bark
    [
      [614, 466, 8],
      [648, 490, 12],
      [648, 556, 12],
      [628, 622, 12],
      [600, 680, 11],
      [582, 738, 6]
    ],
    [
      [652, 482, 11],
      [630, 540, 15],
      [588, 602, 15],
      [544, 660, 13],
      [520, 738, 6]
    ],
    [
      [634, 462, 12],
      [608, 506, 15],
      [566, 562, 15],
      [526, 620, 14],
      [510, 676, 11],
      [512, 738, 6]
    ],
    [
      [604, 454, 10],
      [584, 488, 13],
      [552, 534, 13],
      [518, 588, 12],
      [500, 646, 10],
      [506, 738, 5]
    ]
  ];
  const over = [
    // the side that goes over: ivory
    [
      [482, 466, 8],
      [450, 488, 12],
      [446, 540, 13],
      [466, 600, 14],
      [498, 660, 12],
      [518, 700, 10],
      [528, 742, 6]
    ],
    [
      [450, 472, 13],
      [468, 526, 17],
      [502, 582, 17],
      [542, 644, 15],
      [562, 694, 12],
      [568, 742, 7]
    ],
    [
      [476, 456, 12],
      [502, 502, 16],
      [542, 558, 17],
      [580, 622, 15],
      [596, 676, 12],
      [594, 742, 6]
    ],
    [
      [502, 452, 9],
      [522, 488, 12],
      [552, 532, 13],
      [594, 584, 12],
      [612, 640, 10],
      [608, 742, 5]
    ]
  ];
  const collarbone =
    V(
      [
        [620, 466, 9],
        [586, 458, 11],
        [552, 460, 10]
      ],
      BK,
      { root: 1, end: 1, grain: 1 }
    ) +
    V(
      [
        [474, 462, 10],
        [506, 456, 11],
        [548, 462, 9]
      ],
      IV,
      { root: 1, end: 1, grain: 1 }
    );
  p.chest =
    base +
    lace +
    under.map((L, i) => V(L, BK, { root: 1, knots: i === 1 ? [0.42] : i === 2 ? [0.68] : [], seed: i + 2, end: 1, fine: 0.9 })).join('') +
    over
      .map((L, i) => V(L, IV, { root: 1, knots: i === 1 ? [0.5] : i === 2 ? [0.3] : [], seed: i + 9, grain: 3, end: 1, fine: 0.9 }))
      .join('') +
    collarbone;
  // a collar of leaves lies on the shoulders, its points turned up
  p.collar =
    sepal(
      [
        [584, 470, 15],
        [614, 488, 25],
        [634, 526, 20],
        [640, 572, 0.5]
      ],
      JA,
      PL,
      { turns: [[0.3, 0.9, 1, 0.5]] }
    ) +
    sepal(
      [
        [514, 470, 14],
        [486, 484, 22],
        [462, 516, 19],
        [450, 560, 0.5]
      ],
      JA,
      PL,
      { turns: [[0.32, 0.9, -1, 0.55]] }
    ) +
    sepal(
      [
        [560, 466, 13],
        [574, 494, 21],
        [576, 532, 17],
        [566, 574, 0.5]
      ],
      JA,
      PL,
      { turns: [[0.34, 0.88, -1, 0.5]] }
    ) +
    sepal(
      [
        [536, 466, 12],
        [526, 492, 19],
        [520, 526, 15],
        [524, 562, 0.5]
      ],
      JA,
      PL,
      { turns: [[0.34, 0.9, 1, 0.5]] }
    ) +
    piece(
      [
        [508, 464],
        [530, 456],
        [556, 454],
        [584, 458],
        [594, 468],
        [578, 480],
        [550, 485],
        [522, 480]
      ],
      IV,
      {
        shade: [
          [
            [504, 470, 1],
            [550, 474],
            [598, 466, 1],
            [598, 490, 1],
            [504, 490, 1]
          ]
        ],
        lines: [
          [
            [
              [516, 462],
              [548, 466],
              [584, 462]
            ],
            2.2
          ]
        ],
        w: 4.4,
        moon: 4,
        warm: 3
      }
    );

  // ---------- the waist, very thin; the hips, a knot of roots; the leaf wound round them and its cord
  p.belly = twist([553, 640], [556, 736], BK, {
    ra: 44,
    rb: 48,
    n: 6,
    turns: 0.5,
    k: 0.42,
    phase: 0.6,
    mats: [BK, IV, BK, BK, IV, BK],
    front: [
      [0, -46],
      [50, -42],
      [96, -50]
    ],
    back: [
      [0, 46],
      [50, 43],
      [96, 52]
    ],
    grain: 1
  }).svg;
  p.hips = twist([555, 756], [556, 850], BK, {
    ra: 58,
    rb: 50,
    n: 6,
    turns: 0.4,
    k: 0.42,
    phase: 1.2,
    mats: [BD, BK, IV, BK],
    front: [
      [0, -62],
      [50, -78],
      [94, -62]
    ],
    back: [
      [0, 62],
      [50, 80],
      [94, 62]
    ],
    grain: 1
  }).svg;
  const wide = (y, k) => mix(-1, 1, k) * mix(52, 70, sm(690, 776, y)) + 556;
  const band = (y, h, M, o = {}) => {
    // one turn round the waist: from y, h high
    const row = d =>
        [...Array(9)].map((_, i) => [wide(y + d, i / 8), y + d + 12 * Math.sin((PI * i) / 8) + (o.tilt || 0) * (i / 8 - 0.5)]),
      L = [...row(0), ...row(h).reverse()].map((q, i) => [...q, [0, 8, 9, 17].includes(i) ? 1 : 0]);
    const part = (a, b, c, d) =>
      path([
        ...row(h * a).slice(c, d + 1),
        ...row(h * b)
          .slice(c, d + 1)
          .reverse()
      ]);
    return piece(L, M, {
      lit: [part(-0.1, 1.1, 0, 3)],
      shade: [part(-0.1, 1.1, 6, 8), part(0.68, 1.2, 0, 8)],
      bright: [part(0.14, 0.3, 1, 4)],
      lines: (o.veins || []).map(k => [row(h * k), 1.7, M.cj]),
      moon: 4,
      warm: 4,
      w: 4.4
    });
  };
  // the end of that leaf comes out of the cord, with a drop on a thread
  const end = leaf(
    [
      [584, 742, 14],
      [604, 782, 27],
      [610, 830, 24],
      [600, 884, 0.5]
    ],
    PL,
    JA,
    { root: 1, veins: 6, turns: [[0.3, 0.8, 1, 0.5]], w: 4.6 }
  );
  const claw = [
    [
      [526, 832, 2.4],
      [520, 848, 2],
      [524, 862, 0.6]
    ],
    [
      [546, 832, 2.4],
      [552, 848, 2],
      [548, 862, 0.6]
    ],
    [
      [536, 826, 2.4],
      [537, 850, 2],
      [536, 868, 0.6]
    ]
  ];
  const bead =
    V(
      [
        [540, 750, 2.6],
        [532, 790, 2.2],
        [536, 826, 2]
      ],
      IV,
      { grain: 0, w: 2.8, moon: 0, warm: 0 }
    ) +
    drop(536, 838, 12, { w: 3 }) +
    lashes(claw, TH, { w: 2.6 });
  p.obi =
    band(694, 30, PL, { tilt: -6, veins: [0.5] }) +
    band(748, 26, PL, { tilt: 4, veins: [0.5] }) +
    band(714, 42, PL, { tilt: 7, veins: [0.3, 0.62] }) +
    end +
    band(727, 11, IV, { tilt: 5 }) +
    bead +
    V(
      [
        [522, 746, 6],
        [536, 734, 8],
        [552, 742, 7],
        [548, 756, 6],
        [532, 754, 5]
      ],
      IV,
      { grain: 0, w: 3.8 }
    );
  // short leaves all round the hips, under the cord: the roots of the skirt go under them
  const petal = (x, y, dx, dy, w, M, N, o) =>
    leaf(
      [
        [x, y, w * 0.5],
        [x + dx * 0.3, y + dy * 0.36, w],
        [x + dx * 0.72, y + dy * 0.74, w * 0.74],
        [x + dx, y + dy, 0.5]
      ],
      M,
      N,
      { root: 1, veins: 6, w: 4.8, dark: 0.14, ...o }
    );
  p.calyx =
    petal(624, 762, 62, 116, 32, JD, PD, { turns: [[0.34, 0.92, -1, 0.45]] }) +
    petal(494, 768, -46, 124, 32, JD, PD, { turns: [[0.34, 0.92, 1, 0.45]] }) +
    petal(594, 768, 30, 140, 36, JA, PL, { turns: [[0.4, 0.94, -1, 0.5]] }) +
    petal(522, 772, -24, 146, 36, JA, PL, { turns: [[0.4, 0.94, 1, 0.5]] }) +
    petal(556, 774, 4, 158, 38, JA, PL, { lit: -1, turns: [[0.5, 0.92, 1, 0.42]] });

  // ---------- the legs: four roots turning round one another, a burl at the knee. The one behind is darker
  const hair = (f, L, M) =>
    lashes(
      L.map(([u, v, l, s]) => [
        [...f(u, v), 2.6],
        [...f(u + l * 0.4, v + s * l * 0.5), 1.8],
        [...f(u + l, v + s * l * 0.62), 0.5]
      ]),
      M,
      { w: 3 }
    );
  const leg = (k, near) => {
    const [H, N, A] = J[k],
      M = near ? BK : BD,
      mats = near ? [BK, IV, BK, BD] : [BD, BK, BD, dark(BK)],
      O = near ? IV : BK;
    const th = twist(H, N, M, {
      ra: 52,
      rb: 33,
      n: 4,
      turns: 0.52,
      phase: near ? 0.4 : 1.4,
      mats,
      k: 0.56,
      grain: 3,
      knots: { 1: [0.6] },
      front: [
        [0, -52],
        [70, -53],
        [150, -46],
        [230, -36],
        [290, -33]
      ],
      back: [
        [0, 52],
        [60, 54],
        [140, 48],
        [220, 38],
        [290, 33]
      ]
    });
    const sh = twist(N, A, M, {
      ra: 33,
      rb: 20,
      n: 4,
      turns: 0.56,
      phase: near ? 2.2 : 3,
      mats,
      k: 0.56,
      grain: 3,
      knots: { 0: [0.45] },
      front: [
        [0, -33],
        [60, -33],
        [150, -27],
        [240, -20],
        [294, -19]
      ],
      back: [
        [0, 33],
        [60, 37],
        [130, 35],
        [220, 24],
        [294, 20]
      ]
    });
    // the knee: a knot in the wood, long as the leg is, its rings turning round an eye that is not in the middle
    const g = L => L.map(q => [...sh(q[0], q[1]), q[2] || 0]),
      ring = (r, w) => [
        g(
          [...Array(9)].map((_, i) => {
            const a = (i / 8) * 2 * PI;
            return [4 + Math.cos(a) * 30 * r, -8 + Math.sin(a) * 17 * r + 5 * r * Math.cos(a)];
          })
        ).map(q => q.slice(0, 2)),
        w
      ];
    const burl = piece(
      g([
        [-46, -6],
        [-34, -25],
        [-12, -32],
        [10, -37],
        [34, -30],
        [54, -14, 1],
        [40, 2],
        [22, 15],
        [-4, 17],
        [-28, 11]
      ]),
      M,
      {
        lit: [
          g([
            [-50, -14, 1],
            [-10, -22],
            [30, -26],
            [58, -14, 1],
            [40, -50, 1],
            [-40, -50, 1]
          ])
        ],
        shade: [
          g([
            [-50, 2, 1],
            [0, 4],
            [30, 0],
            [60, -14, 1],
            [40, 34, 1],
            [-40, 34, 1]
          ])
        ],
        lines: [ring(1, 2), ring(0.62, 1.8), ring(0.26, 2.6)],
        moon: 5,
        warm: 4,
        w: 4.6
      }
    );
    p['thigh' + k] =
      hair(
        th,
        [
          [90, -48, 34, -1],
          [180, 42, 38, 1],
          [214, -34, 30, -1]
        ],
        O
      ) + th.svg;
    p['shin' + k] =
      hair(
        sh,
        [
          [96, 35, 44, 1],
          [150, -26, 34, -1],
          [196, 28, 36, 1],
          [120, 34, 26, 1]
        ],
        O
      ) +
      sh.svg +
      burl;
    p['foot' + k] = claws(A, near, 0);
    p[`foot${k}Toe`] = claws(A, near, 1);
  };
  // the feet: roots that spread on the ground, fork, and end in hard points. toe: standing on their points, the heel up.
  // From the ankle, the line of each root; dy of its last point: on the ground (76), or below when it stands on its points
  const FLAT = [
    [
      [10, -48, 3],
      [10, -28, 13],
      [30, 14, 12],
      [58, 46, 9],
      [96, 62, 6.4],
      [138, 74, 0.6]
    ],
    [
      [-10, -48, 3],
      [-10, -28, 13],
      [-40, 14, 12],
      [-84, 38, 9.4],
      [-128, 48, 7],
      [-176, 66, 0.6]
    ],
    [
      [14, -48, 3],
      [14, -28, 13],
      [26, 22, 12],
      [40, 54, 9],
      [62, 70, 6],
      [84, 79, 0.6]
    ],
    [
      [-4, -48, 3],
      [-4, -28, 16],
      [-22, 22, 16],
      [-62, 52, 11.4],
      [-104, 60, 8],
      [-150, 77, 0.6]
    ],
    [
      [-2, -30, 3],
      [-2, -10, 7],
      [-46, 34, 7],
      [-70, 56, 5.4],
      [-84, 72, 4],
      [-110, 80, 0.6]
    ],
    [
      [4, -48, 3],
      [4, -28, 17],
      [4, 26, 16],
      [-14, 58, 11],
      [-42, 70, 7.4],
      [-74, 80, 0.6]
    ],
    [
      [8, -14, 3],
      [8, 6, 7],
      [18, 46, 7],
      [14, 64, 5],
      [20, 76, 3.6],
      [6, 82, 0.6]
    ]
  ];
  const TOE = [
    [
      [10, -48, 3],
      [10, -28, 13],
      [30, 10, 12],
      [44, 44, 8.4],
      [48, 72, 5.6],
      [60, 98, 0.6]
    ],
    [
      [-10, -48, 3],
      [-10, -28, 13],
      [-38, 8, 12],
      [-76, 34, 9.4],
      [-108, 62, 6.4],
      [-124, 96, 0.6]
    ],
    [
      [14, -48, 3],
      [14, -28, 13],
      [22, 18, 12],
      [22, 56, 8.6],
      [14, 84, 5.6],
      [20, 108, 0.6]
    ],
    [
      [-4, -48, 3],
      [-4, -28, 16],
      [-20, 16, 16],
      [-52, 50, 11.4],
      [-76, 80, 7.4],
      [-82, 110, 0.6]
    ],
    [
      [-2, -30, 3],
      [-2, -10, 7],
      [-34, 32, 7],
      [-56, 62, 5.4],
      [-60, 88, 4],
      [-56, 112, 0.6]
    ],
    [
      [4, -48, 3],
      [4, -28, 17],
      [4, 22, 16],
      [-10, 58, 11],
      [-30, 88, 7],
      [-34, 114, 0.6]
    ],
    [
      [8, -14, 3],
      [8, 6, 7],
      [12, 44, 7],
      [2, 70, 5],
      [-4, 94, 3.6],
      [-8, 112, 0.6]
    ]
  ];
  const claws = ([ax, ay], near, toe) =>
    (toe ? TOE : FLAT)
      .map((q, i) => {
        const P = q.map(c => [ax + c[0], ay + c[1], c[2]]),
          A = along(P),
          M = i === 3 && near ? IV : i < 3 ? (near ? BD : dark(BD)) : near ? BK : BD;
        const nail = [0.84, 0.9, 0.95, 1].map(t => {
          const a = A.at(t, -1),
            b = A.at(t, 1);
          return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, t === 1 ? 0.5 : K.far(a, b) / 2 + 1];
        });
        return (
          V(P, M, { root: 1, grain: 3, knots: i === 3 ? [0.3] : i === 5 ? [0.44] : [], seed: i + 21, warm: 4 }) +
          V(nail, TH, { grain: 0, w: 3.4, moon: 0, warm: 2 })
        );
      })
      .join('');
  leg('L', 0);
  leg('R', 1);
  return p;
};
