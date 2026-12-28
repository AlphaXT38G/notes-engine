// Heike's trunk and legs: the great armour of a mounted general. A breastplate covered in printed leather, sea green, waves on it; at
// his side, rows of silk; two small plates that guard its cords; a rope for a belt; four skirts of boards that hang from it, led by the
// legs (chains). Under them breeches, aprons of plates, greaves of black lacquer, iron shoes. Everything has lain eight hundred years in
// the sea.
const PTS = {
  skirtL: [
    [466, 806],
    [440, 930],
    [424, 1036]
  ],
  skirtC: [
    [566, 818],
    [560, 944],
    [554, 1056]
  ],
  skirtR: [
    [676, 806],
    [706, 930],
    [728, 1036]
  ],
  skirtB: [
    [628, 800],
    [668, 930],
    [712, 1046]
  ],
  tassel: [
    [596, 830],
    [604, 900],
    [610, 972]
  ]
};
// the trunk is drawn first at the size of a man, then made larger, about the belt
const BELT = [572, 824],
  wide = {
    chest: 1.2,
    split1: 1.2,
    split2: 1.2,
    bare: 1.2,
    belly: 1.14,
    bareB: 1.14,
    hips: 1.12,
    belt: 1.12,
    tassel: 1.12,
    skirtL: 1.12,
    skirtC: 1.12,
    skirtR: 1.12,
    skirtB: 1.12
  },
  larger = L => L.map(p => [BELT[0] + (p[0] - BELT[0]) * 1.12, BELT[1] + (p[1] - BELT[1]) * 1.12]);
module.exports = (K, J) => {
  const { MAT, F, mix, sm, path, flat, line, ribbon, stroke, piece, boards, panel, metal, barnacles, limb, wrap, cord } = K,
    { oval, shrink, shift, grains, rnd, vine } = K,
    { LQ, LF, VE, SE, BO, LE, GO, GW, RU, VG, TR, BA } = MAT,
    PI = Math.PI,
    p = {};
  const rim = (L, w = 3.4) =>
    F(ribbon(line(L).map(q => [q[0], q[1], w])), GO.c) + F(ribbon(line(L).map(q => [q[0] - w * 0.2, q[1] - w * 0.24, w * 0.38])), GO.cl);

  // ---------- the breastplate
  const O = [
    [448, 520, 1],
    [416, 556],
    [396, 612],
    [398, 690],
    [418, 766],
    [430, 812, 1],
    [500, 834],
    [580, 838],
    [664, 824],
    [716, 800, 1],
    [736, 716],
    [748, 620],
    [736, 552],
    [704, 516, 1],
    [610, 500],
    [520, 502]
  ];
  // where its leather ends and the laced side begins
  const seam = [
    [646, 506],
    [650, 580],
    [648, 660],
    [636, 748],
    [622, 834]
  ];
  // the sea printed on the leather: waves in arcs, row over row, worn away here and there
  const waves = () => {
    const r = rnd(7);
    let a = '',
      b = '';
    for (let i = 0; i < 9; i++)
      for (let j = 0; j < 7; j++) {
        const x = 410 + j * 42 + (i % 2) * 21,
          y = 596 + i * 27;
        if (r() < 0.24) continue;
        for (const q of [20, 13, 6]) {
          const A = [...Array(9)].map((_, k) => {
            const t = PI + (k / 8) * PI;
            return [x + Math.cos(t) * q, y + Math.sin(t) * q * 0.86, q > 15 ? 1.7 : 1.3];
          });
          if (q > 15) a += ribbon(A);
          else b += ribbon(A);
        }
      }
    return F(a, LE.cl, 0.42) + F(b, LE.cl, 0.26);
  };
  const side = (u, v) => {
    const t = mix(0.03, 0.98, u),
      a = line(seam, 10),
      i = Math.min(a.length - 1, Math.round(t * (a.length - 1))),
      y = mix(518, 822, u),
      R = mix(728, 752, Math.sin(PI * Math.min(1, u * 1.2 + 0.1))) - 30 * Math.pow(u, 3);
    return [mix(a[i][0], R + 6, v), mix(a[i][1], y - 12, v)];
  };
  const small = (at, rows, o) => panel(at, rows, { cords: 7, lip: 0.3, piece: { w: 4.4, moon: 4, warm: 4 }, ...o });
  p.chest =
    piece(O, LE, {
      as: 'leather',
      w: 6,
      moon: 9,
      warm: 8,
      lit: [
        [
          [390, 540, 1],
          [470, 500, 1],
          [520, 500, 1],
          [470, 580],
          [446, 700],
          [470, 840, 1],
          [410, 820, 1],
          [380, 660]
        ]
      ],
      shade: [
        [
          [590, 490, 1],
          [600, 600],
          [590, 720],
          [560, 850, 1],
          [660, 850, 1],
          [680, 490, 1]
        ],
        // the shadow of the crab
        [
          [420, 500, 1],
          [450, 566],
          [510, 588],
          [580, 584],
          [650, 556],
          [700, 500, 1]
        ]
      ],
      over:
        waves() +
        F(
          flat([
            [430, 500, 1],
            [470, 544],
            [520, 560],
            [590, 554],
            [660, 520, 1],
            [660, 490, 1]
          ]),
          LE.cn,
          0.9
        ) +
        boards(side, [BO, VE, VE, VE, SE, SE], {
          cords: 7,
          seed: 6,
          broken: [
            [2, 0.4, 0.75],
            [4, 0.1, 0.35]
          ]
        }) +
        F(
          flat([
            [700, 500, 1],
            [704, 640],
            [690, 850, 1],
            [780, 850, 1],
            [780, 500, 1]
          ]),
          LQ.cn,
          0.36
        ) +
        // the gilded rims: along the seam, under the breast, below
        rim(seam) +
        rim([
          [400, 768],
          [490, 794],
          [570, 798],
          [630, 790]
        ]) +
        // a blade has gone through here, once
        F(
          stroke(
            [
              [520, 640],
              [552, 672],
              [566, 720]
            ],
            13,
            { a: 0.3, b: 0.3 }
          ),
          GW.cj
        ) +
        F(
          stroke(
            [
              [522, 642],
              [552, 675],
              [565, 718]
            ],
            8,
            { a: 0.3, b: 0.3 }
          ),
          LQ.cn
        ) +
        F(
          [
            [452, 600, 700, 9],
            [470, 690, 790, 7],
            [606, 560, 640, 7]
          ]
            .map(([x, y, z, w]) =>
              ribbon([
                [x, y, w],
                [x - 3, mix(y, z, 0.5), w * 0.8],
                [x - 6, z, 0.6]
              ])
            )
            .join(''),
          VG.cj,
          0.3
        )
    }) +
    // the plate that guards the left cord, whole, and the three boards that guard the right one
    piece(
      [
        [432, 540, 1],
        [476, 536, 1],
        [482, 600],
        [474, 656, 1],
        [448, 664],
        [424, 654, 1],
        [424, 596]
      ],
      LQ,
      {
        as: 'metal',
        w: 4.6,
        moon: 5,
        warm: 4,
        lit: [
          [
            [420, 536, 1],
            [450, 536, 1],
            [444, 670, 1],
            [416, 660, 1]
          ]
        ],
        over:
          rim(
            [
              [434, 548],
              [470, 546],
              [475, 600],
              [468, 648],
              [448, 655],
              [431, 648],
              [431, 596],
              [434, 548]
            ],
            2.4
          ) + F(K.moth ? K.moth(452, 594, 0.44) : '', GO.c)
      }
    ) +
    small((u, v) => [mix(632, 690, v) + 6 * u, mix(546, 668, u) - 5 * Math.sin(PI * v) * -1], [VE, SE, BO], { seed: 9 }) +
    metal(
      [
        [630, 536, 1],
        [692, 532, 1],
        [694, 550, 1],
        [632, 554, 1]
      ],
      GO,
      { w: 4, moon: 3, warm: 3, streak: 0 }
    ) +
    barnacles([
      [430, 744, 19],
      [454, 762, 15],
      [418, 720, 12],
      [470, 742, 10],
      [440, 786, 11],
      [704, 768, 14],
      [686, 784, 10]
    ]);

  // ---------- what blows do to the breastplate: a crack, then a hole where the crab is seen
  const { UN } = MAT;
  p.split1 = K.crack(
    [
      [
        [560, 560, 1],
        [534, 610, 5],
        [556, 652, 5.6],
        [520, 706, 5],
        [534, 760, 1]
      ],
      [
        [556, 652, 4],
        [606, 668, 3.4],
        [640, 654, 0.8]
      ],
      [
        [534, 610, 3.6],
        [488, 604, 3],
        [462, 622, 0.8]
      ]
    ],
    { lit: 1, edge: LE.cl }
  );
  const hole = [
    [474, 640, 1],
    [508, 622, 1],
    [532, 640, 1],
    [570, 616, 1],
    [588, 654, 1],
    [570, 690, 1],
    [584, 728, 1],
    [540, 742, 1],
    [512, 724, 1],
    [484, 734, 1],
    [490, 690, 1],
    [464, 670, 1]
  ];
  p.split2 =
    piece(hole, UN, {
      as: 'shell',
      w: 6,
      moon: 0,
      warm: 0,
      over:
        F(flat(shift(hole, -16, -16)), UN.co, 0) +
        F(
          ribbon([
            [460, 676, 5],
            [530, 690, 6],
            [596, 672, 5]
          ]) +
            ribbon([
              [470, 716, 4],
              [530, 728, 5],
              [590, 708, 4]
            ]),
          UN.cn
        ) +
        F(path(hole) + path(shift(shrink(hole, 0.86), 6, 9).reverse()), UN.cn, 0.8)
    }) +
    K.crack(
      [
        [
          [508, 626, 5],
          [494, 580, 4.4],
          [512, 540, 1]
        ],
        [
          [584, 652, 5],
          [630, 624, 4],
          [668, 636, 3],
          [700, 616, 0.8]
        ],
        [
          [560, 738, 5],
          [580, 776, 4],
          [566, 812, 1]
        ],
        [
          [488, 730, 4.4],
          [450, 754, 3.4],
          [436, 790, 0.8]
        ]
      ],
      { lit: 1, edge: LE.cl }
    );
  // its underside: plates that meet along a groove, soft, pale; rags of the robe that was under the iron
  const inside = L => L.map(q => [572 + (q[0] - 572) * 0.93, 690 + (q[1] - 690) * 0.96, q[2] || 0]);
  const groove = (L, w) =>
    F(ribbon(line(L).map(q => [q[0] + 1, q[1] + 5, w * 0.8])), UN.cj) + F(ribbon(line(L).map(q => [q[0], q[1], w])), UN.cn);
  const PLATES = [
    [540, 604, 566],
    [610, 676, 634],
    [682, 744, 702],
    [750, 806, 766]
  ];
  // each plate: its lower edge from the middle to the side, lit above, dark under
  const under = () =>
    PLATES.map(([y0, y1, ys], i) => {
      const L = [
          [548 - i * 2, y1],
          [500, y1 - 4],
          [446, mix(y1, ys, 0.6)],
          [392, ys - 14]
        ],
        R = [
          [554 - i * 2, y1],
          [612, y1 - 4],
          [674, mix(y1, ys, 0.6)],
          [748, ys - 18]
        ],
        lift = (P, d) => P.map(q => [q[0], q[1] - d]);
      return (
        F(flat([...line(L), ...line(lift(L, 17)).reverse()]), UN.co, 0.75) +
        F(flat([...line(R), ...line(lift(R, 17)).reverse()]), UN.cn, 0.6) +
        groove(L, 4.6) +
        groove(R, 4.6) +
        F(ribbon(line(lift(L, 44)).map((q, j, A) => [q[0], q[1], 7 * Math.sin((PI * j) / (A.length - 1))])), UN.cj, 0.9)
      );
    }).join('') +
    groove(
      [
        [556, 500],
        [550, 600],
        [545, 720],
        [546, 850]
      ],
      5
    );
  const robe = [
    [
      [390, 510, 1],
      [438, 500, 1],
      [424, 560, 1],
      [440, 610, 1],
      [414, 660, 1],
      [426, 730, 1],
      [404, 850, 1],
      [370, 850, 1],
      [370, 640]
    ],
    [
      [676, 490, 1],
      [694, 560, 1],
      [676, 630, 1],
      [704, 690, 1],
      [690, 760, 1],
      [706, 850, 1],
      [780, 850, 1],
      [780, 490, 1]
    ]
  ];
  p.bare = piece(inside(O), UN, {
    as: 'shell',
    w: 6,
    moon: 9,
    warm: 8,
    lit: [
      [
        [380, 500, 1],
        [540, 500, 1],
        [520, 600],
        [500, 700],
        [500, 850, 1],
        [380, 850, 1]
      ]
    ],
    shade: [
      [
        [620, 480, 1],
        [610, 640],
        [590, 860, 1],
        [780, 860, 1],
        [780, 480, 1]
      ],
      [
        [400, 480, 1],
        [440, 560],
        [510, 588],
        [590, 580],
        [680, 540],
        [740, 480, 1]
      ]
    ],
    over:
      under() +
      robe
        .map(
          L => F(flat(L), TR.c) + F(flat(shift(shrink(L, 0.9), 14, 6)), TR.co) + F(ribbon(L.slice(1, 6).map(q => [q[0], q[1], 3])), LQ.cn)
        )
        .join('')
  });
  p.bareB = piece(
    [
      [436, 700, 1],
      [572, 690],
      [712, 700, 1],
      [722, 780],
      [708, 852, 1],
      [570, 872],
      [440, 852, 1],
      [426, 780]
    ],
    UN,
    {
      as: 'shell',
      w: 5,
      shade: [
        [
          [610, 690, 1],
          [620, 780],
          [600, 880, 1],
          [740, 880, 1],
          [740, 690, 1]
        ]
      ],
      over: [744, 786, 826]
        .map(y =>
          groove(
            [
              [424, y - 14],
              [500, y + 8],
              [570, y + 12],
              [650, y + 6],
              [728, y - 16]
            ],
            4.6
          )
        )
        .join('')
    }
  );

  // ---------- what shows between breastplate and skirts when he bends, the belt of rope and its tassel
  p.belly = panel(
    (u, v) => [mix(430, 720, v) + (0.5 - v) * 26 * Math.abs(u - 0.5), mix(706, 836, u) + 22 * Math.sin(PI * v)],
    [SE, VE, SE],
    {
      cords: 17,
      steps: 20,
      seed: 15,
      open: 1,
      piece: { w: 5 }
    }
  );
  const belt = [
    [420, 800],
    [484, 826],
    [566, 836],
    [650, 826],
    [728, 794]
  ];
  p.hips = piece(
    [
      [430, 780, 1],
      [570, 800],
      [722, 776, 1],
      [748, 850],
      [738, 930],
      [660, 968],
      [570, 940],
      [486, 964],
      [414, 926],
      [410, 850]
    ],
    TR,
    {
      as: 'cloth',
      w: 5,
      shade: [
        [
          [600, 780, 1],
          [610, 880],
          [580, 980, 1],
          [780, 980, 1],
          [780, 780, 1]
        ]
      ],
      deep: [
        [
          [530, 850, 1],
          [560, 900],
          [570, 960, 1],
          [590, 960, 1],
          [596, 900],
          [610, 850, 1]
        ]
      ]
    }
  );
  p.belt =
    cord(belt, 13, BO, { w: 5 }) +
    cord(
      [
        [566, 822],
        [586, 806],
        [614, 812],
        [612, 838],
        [586, 846],
        [570, 830]
      ],
      10,
      BO,
      { w: 4.6 }
    );
  const T = PTS.tassel;
  p.tassel =
    cord(
      [
        [T[0][0] - 2, T[0][1] - 6],
        [T[0][0] + 6, T[0][1] + 30],
        [T[1][0] + 2, T[1][1] + 4]
      ],
      7,
      BO,
      { w: 4 }
    ) +
    vine(
      [
        [T[1][0] + 2, T[1][1], 9],
        [T[1][0] + 4, T[1][1] + 22, 17],
        [T[2][0], T[2][1] - 14, 22],
        [T[2][0] - 2, T[2][1] + 10, 18]
      ],
      VE,
      { grain: 5, w: 4.4, root: 1, fine: 1, moon: 4, warm: 3 }
    ) +
    metal(oval(T[1][0] + 2, T[1][1], 13, 9), GO, { w: 3.6, moon: 2, warm: 2, streak: 0 });

  // ---------- the skirts: five rows, paler at the top, sea green below
  const skirt = (P, a, b, rows, o = {}) => {
    const [A, B, C] = P,
      at = (u, v) => {
        const q = u < 0.5 ? [mix(A[0], B[0], u * 2), mix(A[1], B[1], u * 2)] : [mix(B[0], C[0], u * 2 - 1), mix(B[1], C[1], u * 2 - 1)],
          x = C[0] - A[0],
          y = C[1] - A[1],
          l = Math.hypot(x, y),
          w = mix(a, b, u) * (v * 2 - 1);
        return [q[0] + (y / l) * w, q[1] - (x / l) * w + 9 * Math.sin(PI * v) * (0.4 + u)];
      };
    return panel(at, rows, { root: 1, cords: 11, ...o });
  };
  const F5 = [BO, VE, VE, SE, SE],
    dark = M => ({ ...M, c: M.co, cj: M.c, co: M.cn, cn: LQ.cn });
  p.skirtL = skirt(PTS.skirtL, 66, 82, F5, {
    seed: 21,
    broken: [
      [2, 0.12, 0.3],
      [4, 0.6, 0.86]
    ]
  });
  p.skirtC = skirt(PTS.skirtC, 74, 90, F5, {
    seed: 23,
    broken: [
      [3, 0.3, 0.42],
      [1, 0.7, 0.84],
      [4, 0.16, 0.24]
    ]
  });
  p.skirtR =
    skirt(PTS.skirtR, 68, 88, F5, {
      seed: 27,
      broken: [
        [1, 0.2, 0.34],
        [3, 0.66, 0.9]
      ]
    }) +
    barnacles([
      [772, 1012, 16],
      [790, 990, 11],
      [752, 1030, 11]
    ]);
  p.skirtB = skirt(PTS.skirtB, 96, 120, F5.map(dark), { seed: 31, cords: 14, piece: { moon: 0, warm: 5 } });

  for (const n in wide) p[n] = K.place(p[n], wide[n], BELT);

  // ---------- the legs, as thick as pillars
  const TH = 1.16,
    thick = L => L.map(q => [q[0], q[1] * TH]);
  const leg = (k, near) => {
    const [H, N, A] = J[k],
      L = near ? LQ : LF,
      G = near ? GO : GW;
    const th = limb(H, N, {
      ra: 84,
      rb: 58,
      front: thick([
        [0, -76],
        [70, -88],
        [150, -84],
        [210, -66],
        [262, -48]
      ]),
      back: thick([
        [0, 76],
        [70, 88],
        [150, 82],
        [210, 64],
        [262, 48]
      ])
    });
    // breeches, tied under the knee, and the apron of plates over their front
    const apron = (u, v) => th(mix(24, 236, u), th.v(mix(24, 236, u), mix(0.02, 0.74, v)) * 1.06);
    p['thigh' + k] =
      piece(th.O, TR, {
        as: 'cloth',
        w: 6,
        moon: 6,
        warm: 6,
        lit: [th.band(-60, 280, -0.1, 0.3)],
        shade: [th.band(-60, 290, 0.66, 1.1)],
        folds: [
          [[th.at(40, 0.98), th.at(130, 0.8), th.at(236, 0.86)], 22],
          [[th.at(120, 1.02), th.at(190, 0.86), th.at(250, 0.74)], 16, { tone: 'deep' }]
        ]
      }) +
      panel(apron, near ? [VE, VE, SE, SE] : [VE, VE, SE, SE].map(M => ({ ...M, c: K.blend(M.c, M.co, 0.5), cj: M.c })), {
        cords: 9,
        seed: near ? 41 : 43,
        broken: near ? [[2, 0.5, 0.8]] : [[1, 0.1, 0.4]],
        piece: { w: 5 }
      });
    // the greave: three plates of lacquer round the shin, the knee guarded by a flared one
    const sh = limb(N, A, {
      ra: 56,
      rb: 40,
      front: thick([
        [0, -46],
        [50, -54],
        [120, -58],
        [200, -44],
        [280, -34]
      ]),
      back: thick([
        [0, 46],
        [60, 56],
        [120, 58],
        [200, 42],
        [280, 34]
      ])
    });
    const s = sh.len;
    const greave = piece(sh.O, L, {
      as: 'metal',
      w: 6,
      moon: 6,
      warm: 6,
      lit: [sh.band(-40, s + 30, -0.1, 0.26)],
      bright: [
        sh.band(
          40,
          s - 40,
          t => 0.1,
          t => 0.1 + 0.08 * Math.sin(PI * t)
        )
      ],
      shade: [sh.band(-40, s + 30, 0.62, 1.1)],
      over:
        F(
          ribbon([...Array(12)].map((_, i) => [...sh.at(mix(20, s - 10, i / 11), 0.36), 3])) +
            ribbon([...Array(12)].map((_, i) => [...sh.at(mix(20, s - 10, i / 11), 0.74), 3])),
          G.c
        ) +
        F(ribbon([...Array(12)].map((_, i) => [...sh.at(mix(20, s - 10, i / 11), 0.345), 1])), G.cl) +
        F(
          [0.3, 0.5, 0.86]
            .map((q, i) =>
              ribbon([
                [...sh.at(30 + i * 40, q), 7],
                [...sh.at(80 + i * 40, q - 0.02), 5],
                [...sh.at(130 + i * 40, q - 0.03), 0.6]
              ])
            )
            .join(''),
          VG.c,
          0.42
        )
    });
    const knee = piece(
      sh.L([
        [-54, -30, 1],
        [-66, 0],
        [-54, 34, 1],
        [-6, 60],
        [30, 58, 1],
        [44, 0],
        [30, -62, 1],
        [-10, -62]
      ]),
      RU,
      {
        as: 'metal',
        w: 5.4,
        moon: 6,
        warm: 5,
        lit: [
          sh.L([
            [-70, -40, 1],
            [-60, 0, 1],
            [40, -20, 1],
            [40, -80, 1],
            [-20, -80, 1]
          ])
        ],
        shade: [
          sh.L([
            [-60, 24, 1],
            [50, 20, 1],
            [50, 80, 1],
            [-60, 80, 1]
          ])
        ],
        over:
          rim(
            sh.L([
              [-46, -28],
              [-56, 0],
              [-46, 30],
              [-4, 50],
              [24, 49],
              [34, 0],
              [24, -52],
              [-6, -51],
              [-46, -28]
            ]),
            2.6
          ) + grains([[...sh(-10, -2), 9]], GO)
      }
    );
    const tie = (u, h = 15) => wrap(sh, u, h, near ? BA : MAT.BD, { bulge: 7, k0: -0.1, k1: 1.1, w: 4 });
    p['shin' + k] =
      greave +
      tie(92) +
      tie(s - 66) +
      knee +
      (near
        ? barnacles([
            [...sh(168, 22), 18],
            [...sh(190, 4), 13],
            [...sh(150, 0), 11],
            [...sh(200, 28), 10]
          ])
        : barnacles([
            [...sh(196, -22), 14],
            [...sh(212, -6), 10]
          ]));
    // the foot: a cloth boot, four plates of iron over it, a sole of rope. toe: he stands on its point
    const foot = toe => {
      const a = toe ? -0.62 : 0,
        c = Math.cos(a),
        z = Math.sin(a),
        W = 1.14, // broad feet
        q = L_ => L_.map(([x, y, f]) => [A[0] + x * W * c - y * z, A[1] + x * W * z + y * c, f || 0]);
      // in front, the toes stay flat when the heel is up
      const e = L_ =>
        toe
          ? L_.map(([x, y, f]) => {
              const [[X, Y]] = q([[x, y]]),
                k = sm(-60, -108, x);
              return [X, mix(Y, A[1] + 84 - (84 - y) * 0.9, k), f || 0];
            })
          : q(L_);
      const S = [
        [-34, -22, 2],
        [34, -22, 0],
        [40, 18],
        [52, 50],
        [44, 72, 1],
        [-20, 74],
        [-126, 74, 1],
        [-146, 58],
        [-134, 38],
        [-90, 16],
        [-48, -4]
      ];
      const plates = [
        [-46, -10, -20, 60],
        [-78, 6, -52, 64],
        [-108, 22, -84, 66]
      ];
      return (
        piece(e(S), L, {
          as: 'metal',
          w: 6,
          moon: 6,
          warm: 5,
          lit: [
            e([
              [-150, 60, 1],
              [-130, 30],
              [-80, 4],
              [-30, -30, 1],
              [0, -30, 1],
              [-20, 10],
              [-70, 34],
              [-120, 58, 1]
            ])
          ],
          shade: [
            e([
              [16, -30, 1],
              [14, 20],
              [-20, 50],
              [-140, 62, 1],
              [-140, 90, 1],
              [70, 90, 1],
              [60, -30, 1]
            ])
          ],
          over:
            plates
              .map(
                ([x0, y0, x1, y1]) =>
                  F(
                    ribbon(
                      line(
                        e([
                          [x0, y0 - 10],
                          [x0 + 22, mix(y0, y1, 0.5)],
                          [x1 - 6, y1 + 4]
                        ])
                      ).map(p => [p[0], p[1], 3.2])
                    ),
                    L.cn
                  ) +
                  F(
                    ribbon(
                      line(
                        e([
                          [x0 - 5, y0 - 8],
                          [x0 + 16, mix(y0, y1, 0.5)],
                          [x1 - 12, y1 + 2]
                        ])
                      ).map(p => [p[0], p[1], 1.6])
                    ),
                    G.cj
                  )
              )
              .join('') +
            F(
              flat(
                e([
                  [-150, 64, 1],
                  [-20, 66],
                  [60, 60, 1],
                  [60, 90, 1],
                  [-150, 90, 1]
                ])
              ),
              MAT.GW.co
            )
        }) +
        cord(
          e([
            [-28, -6],
            [0, 4],
            [36, -4]
          ]).map(p => [p[0], p[1]]),
          9,
          near ? BA : MAT.BD,
          { w: 4 }
        )
      );
    };
    p['foot' + k] = foot(0);
    p[`foot${k}Toe`] = foot(1);
  };
  leg('L', 0);
  leg('R', 1);
  return p;
};
Object.assign(module.exports, { PTS: Object.fromEntries(Object.entries(PTS).map(([k, L]) => [k, larger(L)])) });
