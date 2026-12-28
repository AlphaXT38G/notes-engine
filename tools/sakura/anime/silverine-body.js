// Silverine's trunk and legs. A corset of chased silver (a shell at the throat, leaves of acanthus that climb from the waist, an oval where
// a monogram was, worn away), lames at the waist so that she bends, a collar of lace that stands behind her nape. Under the cloth, legs
// as a goldsmith turns the feet of a candlestick: fluted, ringed, thin, ending in a point.
const PI = Math.PI;
module.exports = (K, J) => {
  const {
      F,
      MAT,
      mix,
      sm,
      path,
      flat,
      piece,
      tube,
      metal,
      relief,
      beads,
      ball,
      acanthus,
      shell,
      lace,
      frame,
      limb,
      volute,
      blend,
      ribbon,
      circle
    } = K,
    { SV, SD, BS, VM, VD, CL, CD } = MAT,
    p = {};

  // ---------- the lace collar: a fan of stiff pleats behind the nape, wired, its edge pricked
  const fan = (a, r) => {
    const t = mix(-2.86, -0.3, a);
    return [570 + Math.cos(t) * r * 92, 494 + Math.sin(t) * r * mix(74, 104, a)];
  };
  p.ruff =
    lace(
      [...Array(21)].map((_, i) => fan(i / 20, 0.98)),
      CD,
      { d: 24, gap: 24, k: -1, c: CD.cj }
    ) +
    piece([...[...Array(21)].map((_, i) => fan(i / 20, 1)), [600, 500], [524, 500]], CD, {
      as: 'cloth',
      over:
        F([...Array(9)].map((_, i) => path([fan((i + 0.12) / 9, 0.2), fan((i + 0.12) / 9, 1.1), fan((i + 0.5) / 9, 1.1)])).join(''), CL.c) +
        F([...Array(9)].map((_, i) => path([fan((i + 0.66) / 9, 0.2), fan((i + 0.62) / 9, 1.1), fan((i + 1) / 9, 1.1)])).join(''), CD.co) +
        F([...Array(10)].map((_, i) => ribbon([0.2, 0.6, 1.05].map(q => [...fan(i / 9, q), 1.3]))).join(''), CD.cn),
      moon: 5,
      warm: 5,
      w: 4.6
    });

  // ---------- the corset
  const O = [
    [520, 470],
    [494, 482],
    [470, 502],
    [456, 536],
    [453, 572],
    [463, 610],
    [484, 650],
    [500, 688],
    [506, 716],
    [526, 736],
    [548, 758, 1],
    [576, 736],
    [604, 712],
    [612, 684],
    [630, 640],
    [648, 590],
    [656, 544],
    [650, 506],
    [626, 484],
    [596, 472],
    [560, 466]
  ];
  // its two halves meet on a ridge, a little in front (three quarters)
  const ridge = [
      [528, 468],
      [516, 520],
      [513, 580],
      [523, 650],
      [545, 756]
    ],
    side = (L, a, b) => K.line(L.map(q => [...q, 1])).map(q => [q[0], q[1]]);
  const breast = [
    // the light on the far breast and the near one, as on two bowls
    [
      [474, 520],
      [462, 552],
      [462, 584],
      [478, 604],
      [496, 592],
      [504, 556],
      [498, 524]
    ],
    [
      [540, 516],
      [528, 548],
      [530, 584],
      [548, 606],
      [578, 604],
      [596, 574],
      [590, 536],
      [566, 514]
    ]
  ];
  const spot = [
    [
      [474, 536],
      [468, 556],
      [472, 576],
      [482, 566],
      [484, 542]
    ],
    [
      [548, 534],
      [540, 554],
      [544, 578],
      [558, 574],
      [562, 546]
    ]
  ];
  const corset = piece(O, SV, {
    as: 'corset',
    moon: 7,
    warm: 6,
    w: 5.4,
    lit: [
      ...breast,
      [
        [486, 636, 1],
        [500, 668],
        [510, 716],
        [530, 742, 1],
        [522, 690],
        [508, 640, 1]
      ],
      [
        [540, 640, 1],
        [540, 690],
        [550, 750, 1],
        [566, 712],
        [568, 660, 1]
      ]
    ],
    shade: [
      [
        [620, 470, 1],
        [624, 530],
        [614, 590],
        [596, 640],
        [586, 690],
        [574, 742, 1],
        [640, 740, 1],
        [680, 540, 1],
        [660, 470, 1]
      ],
      [
        [462, 596, 1],
        [480, 616],
        [500, 610],
        [514, 590, 1],
        [522, 640],
        [510, 632],
        [486, 640, 1]
      ],
      [
        [528, 596, 1],
        [546, 616],
        [576, 616],
        [606, 588, 1],
        [600, 626],
        [566, 634],
        [536, 634, 1]
      ]
    ],
    deep: [
      [
        [530, 588, 1],
        [550, 607],
        [578, 604],
        [598, 576, 1],
        [582, 613],
        [550, 618]
      ],
      [
        [461, 584, 1],
        [478, 604],
        [497, 591, 1],
        [490, 605],
        [476, 611]
      ],
      [
        [526, 632, 1],
        [534, 690],
        [548, 750, 1],
        [544, 690],
        [541, 632, 1]
      ],
      [
        [644, 500, 1],
        [640, 560],
        [622, 620],
        [604, 668],
        [592, 720, 1],
        [612, 710, 1],
        [670, 560, 1]
      ],
      [
        [500, 470, 1],
        [520, 492],
        [556, 500],
        [600, 494],
        [630, 482, 1],
        [600, 462, 1],
        [520, 460, 1]
      ]
    ],
    bright: K.art ? [] : spot,
    over:
      (K.art
        ? K.pane([
            [540, 530],
            [566, 524],
            [572, 566],
            [546, 574]
          ]) +
          K.pane([
            [470, 538],
            [484, 532],
            [484, 566],
            [472, 572]
          ])
        : '') +
      F(
        flat([
          [652, 530, 1],
          [646, 580],
          [628, 630],
          [610, 678],
          [604, 712, 1],
          [618, 690, 1],
          [660, 580, 1]
        ]),
        SV.rf
      ) +
      F(
        flat([
          [624, 600, 1],
          [606, 640],
          [596, 690],
          [588, 720, 1],
          [604, 706, 1],
          [630, 640, 1]
        ]),
        MAT.TB,
        0.5
      ) +
      F(ribbon(side(ridge).map(q => [...q, 1.8])), SV.cn) +
      F(ribbon(side(ridge).map(q => [q[0] - 2.4, q[1], 1.2])), SV.cl)
  });
  const leaf = (P, o = {}) => acanthus(P, o.M || SV, { n: 4, z: 0.9, ...o });
  const { scroll } = K;
  const chasing =
    // scrolls that climb from the waist under each breast, and the bones of the corset between them
    scroll(
      [
        [580, 726, 4],
        [592, 690, 4],
        [602, 652, 4],
        [612, 622, 4],
        [630, 596, 4]
      ],
      SV,
      { n: 5, r: 13, end: 8, w: 2.6 }
    ) +
    scroll(
      [
        [512, 714, 4],
        [500, 680, 4],
        [488, 648, 4],
        [474, 622, 4],
        [464, 598, 4]
      ],
      SV,
      { n: 5, r: 9, end: 5, w: 2.1, first: 1 }
    ) +
    scroll(
      [
        [604, 512, 4],
        [622, 520, 4],
        [636, 540, 4],
        [640, 568, 4]
      ],
      SV,
      { n: 3, r: 9, end: 6, w: 2 }
    ) +
    relief(
      [
        [
          [508, 712, 1],
          [528, 731, 2],
          [549, 751, 2.4],
          [575, 731, 2],
          [602, 708, 1]
        ]
      ],
      VM
    );
  // the oval of the monogram: what is left of two letters
  const oval = (x, y, a, b, t) =>
    [...Array(12)].map((_, i) => [x + Math.cos((i / 6) * PI) * a + t * Math.sin((i / 6) * PI) * b, y + Math.sin((i / 6) * PI) * b]);
  const cartouche =
    leaf(
      [
        [546, 752, 6],
        [545, 736, 14],
        [543, 718, 15],
        [538, 700, 10],
        [535, 686, 1]
      ],
      { n: 3, M: VM, z: 0.8, free: 1 }
    ) +
    metal(oval(536, 660, 20, 28, 0), VM, { w: 4.2, moon: 3 }) +
    piece(oval(536, 660, 14.5, 22, 0), BS, {
      w: 2.6,
      moon: 2,
      warm: 2,
      as: 'hollow',
      over: relief(
        [
          [
            [529, 648, 0.6],
            [533, 662, 1.5],
            [540, 672, 0.6]
          ],
          [
            [544, 646, 0.6],
            [538, 656, 1.3],
            [531, 668, 1.4],
            [530, 675, 0.5]
          ]
        ],
        SV,
        { z: 0.6 }
      )
    });
  // the shell at her throat, and the row of beads along the neckline
  const S = (a, r) => {
    const t = mix(PI * 1.02, -0.02, a);
    return [533 + Math.cos(t) * r * 34, 502 + Math.sin(t) * r * 46];
  };
  const throat =
    beads(
      [
        [474, 506],
        [498, 492],
        [530, 488],
        [572, 490],
        [606, 492],
        [640, 506]
      ],
      VM,
      4.4
    ) + shell(S, 7, VM, { w: 4, moon: 3, warm: 3, rings: [0.84], dip: 0.1, open: 1 });
  p.chest = corset + chasing + cartouche + throat;

  // ---------- the gorget: a cup of silver round the ball her nape turns on
  p.gorget = piece(
    [
      [508, 470, 1],
      [528, 484],
      [554, 488],
      [582, 482],
      [600, 466, 1],
      [606, 486],
      [594, 504],
      [556, 514],
      [518, 506],
      [504, 490]
    ],
    SV,
    {
      as: 'metal',
      lit: [
        [
          [500, 466, 1],
          [528, 484],
          [548, 488, 1],
          [544, 516, 1],
          [500, 510, 1]
        ]
      ],
      shade: [
        [
          [576, 480, 1],
          [606, 460, 1],
          [612, 500, 1],
          [570, 516, 1]
        ]
      ],
      deep: [
        [
          [556, 486, 1],
          [570, 484, 1],
          [566, 516, 1],
          [554, 516, 1]
        ]
      ],
      bright: [
        [
          [514, 480, 1],
          [530, 489],
          [530, 497],
          [513, 489, 1]
        ]
      ],
      lines: [
        [
          [
            [508, 496],
            [530, 504],
            [558, 507],
            [590, 500]
          ],
          2.2
        ]
      ],
      w: 4.6,
      moon: 3,
      warm: 4
    }
  );

  // ---------- the waist: three lames, one under the other; the hips under the cloth
  const lame = (y, a, b, h, M) =>
    piece(
      [
        [a, y - 12, 1],
        [mix(a, b, 0.3), y - 2],
        [mix(a, b, 0.7), y - 3],
        [b, y - 14, 1],
        [b + 3, y + h - 12],
        [b - 4, y + h - 2, 1],
        [mix(a, b, 0.66), y + h + 10],
        [mix(a, b, 0.3), y + h + 11],
        [a + 2, y + h - 1, 1],
        [a - 4, y + h - 12]
      ],
      M,
      {
        as: 'metal',
        lit: [
          [
            [a - 6, y - 20, 1],
            [mix(a, b, 0.36), y - 10, 1],
            [mix(a, b, 0.3), y + h + 16, 1],
            [a - 6, y + h + 10, 1]
          ]
        ],
        bright: [
          [
            [mix(a, b, 0.12), y - 4, 1],
            [mix(a, b, 0.2), y - 2, 1],
            [mix(a, b, 0.17), y + h, 1],
            [mix(a, b, 0.1), y + h - 2, 1]
          ]
        ],
        shade: [
          [
            [mix(a, b, 0.7), y - 12, 1],
            [b + 8, y - 20, 1],
            [b + 8, y + h + 10, 1],
            [mix(a, b, 0.64), y + h + 16, 1]
          ]
        ],
        deep: [
          [
            [mix(a, b, 0.52), y - 8, 1],
            [mix(a, b, 0.66), y - 8, 1],
            [mix(a, b, 0.6), y + h + 16, 1],
            [mix(a, b, 0.5), y + h + 16, 1]
          ]
        ],
        w: 4.4,
        moon: 4,
        warm: 4
      }
    );
  p.belly =
    lame(772, 500, 614, 26, SV) +
    lame(748, 504, 610, 24, SV) +
    lame(724, 507, 607, 24, SV) +
    lame(700, 508, 606, 22, SV) +
    lame(676, 506, 608, 22, BS);
  p.hips = piece(
    [
      [506, 742],
      [488, 776],
      [476, 820],
      [486, 868],
      [530, 890],
      [592, 890],
      [634, 866],
      [642, 818],
      [628, 774],
      [608, 742]
    ],
    CD,
    {
      as: 'cloth',
      shade: [
        [
          [580, 740, 1],
          [596, 800],
          [586, 896, 1],
          [660, 896, 1],
          [660, 740, 1]
        ]
      ],
      lit: [
        [
          [490, 750, 1],
          [470, 880, 1],
          [510, 880, 1],
          [520, 750, 1]
        ]
      ]
    }
  );

  // ---------- the legs
  const leg = (k, near) => {
    const [H, N, A] = J[k],
      S = near ? SV : SD,
      G = near ? VM : VD;
    const th = limb(H, N, {
      ra: 40,
      rb: 24,
      front: [
        [0, -40],
        [80, -41],
        [170, -33],
        [250, -24],
        [304, -22]
      ],
      back: [
        [0, 40],
        [70, 41],
        [160, 32],
        [250, 23],
        [304, 22]
      ]
    });
    const s = near ? 1 : 1,
      g = (f, L) => L.map(q => [...f(q[0], q[1]), q[2] || 0]);
    const shine = (f, u0, u1) =>
      F(f.band(u0, u1, -0.1, 0.32), S.cj) +
      F(f.band(u0, u1, 0.7, 1.1), S.co) +
      F(
        f.band(
          u0 + 6,
          u1 - 6,
          t => 0.5 + 0.02 * Math.sin(t * 9),
          t => 0.5 + 0.22 * Math.pow(Math.sin(PI * t), 0.5)
        ),
        S.cn
      ) +
      F(
        f.band(u0 + 8, u1 - 8, 0.84, t => 0.84 + 0.1 * Math.sin(PI * t)),
        S.rf
      ) +
      F(
        f.band(u0 + 14, mix(u0, u1, 0.62), 0.12, t => 0.12 + 0.12 * Math.sin(PI * t)),
        S.cl
      );
    const ring = (f, u, h, M, out = 0.1) => K.wrap(f, u, h, M, { bulge: 6, k0: -out, k1: 1 + out, w: 3.4 });
    const thigh =
      piece(th.O, S, { as: 'tube', under: shine(th, -40, 330), moon: 4, warm: 4, w: 5 }) +
      ring(th, 196, 9, G) +
      ring(th, 212, 15, S) +
      ring(th, 234, 9, G);
    // the shin: a baluster. It swells under the knee, thins, and its flutes run down to a last ring
    const sh = limb(N, A, {
      ra: 24,
      rb: 13,
      front: [
        [0, -22],
        [34, -20],
        [66, -31],
        [104, -33],
        [170, -25],
        [240, -15],
        [292, -12]
      ],
      back: [
        [0, 22],
        [34, 20],
        [66, 31],
        [104, 33],
        [170, 24],
        [240, 15],
        [292, 12]
      ]
    });
    const flutes = [0.2, 0.4, 0.6, 0.8]
      .map(k =>
        ribbon(
          [...Array(9)].map((_, i) => {
            const t = i / 8;
            return [...sh.at(mix(82, 250, t), k + (k - 0.5) * 0.06), 2.3 * (1 - 0.6 * t)];
          })
        )
      )
      .join('');
    const flutes2 = [0.2, 0.4, 0.6, 0.8]
      .map(k =>
        ribbon(
          [...Array(9)].map((_, i) => {
            const t = i / 8;
            const q = sh.at(mix(82, 250, t), k + (k - 0.5) * 0.06);
            return [q[0] + 2.4, q[1], 1.1 * (1 - 0.5 * t)];
          })
        )
      )
      .join('');
    const shin =
      piece(sh.O, S, { as: 'tube', under: shine(sh, -24, 306) + F(flutes, S.cn) + F(flutes2, S.cl), moon: 4, warm: 4, w: 5 }) +
      ring(sh, 28, 8, G) +
      ring(sh, 40, 10, S, 0.16) +
      ring(sh, 252, 7, G, 0.24) +
      ring(sh, 262, 10, S, 0.3);
    // the knee: a ball of vermeil under a small shell
    const K_ = (a, r) => {
      const t = mix(-1.25, 1.25, a);
      return sh(26 - Math.cos(t) * r * 50, -12 + Math.sin(t) * r * 44 + 6);
    };
    const knee = ball(N[0], N[1], 25, G) + shell(K_, 5, S, { w: 4, moon: 3, warm: 3, rings: [0.84], dip: 0.1 });
    p['thigh' + k] = thigh;
    p['shin' + k] = shin + knee;
    // the foot: a hoof turned in silver, its point forward. toe: she stands on it, the heel up
    const [ax, ay] = A,
      at = L => L.map(q => [ax + q[0], ay + q[1], q[2] || 0]);
    const hoof = toe =>
      piece(
        at(
          toe
            ? [
                [-13, -16, 2],
                [13, -16, 0],
                [20, 8],
                [15, 34],
                [-4, 58],
                [-34, 80],
                [-56, 86, 1],
                [-52, 58],
                [-40, 26],
                [-24, 2]
              ]
            : [
                [-13, -16, 2],
                [13, -16, 0],
                [19, 4],
                [21, 26],
                [17, 50],
                [14, 77, 1],
                [0, 77, 1],
                [-6, 64],
                [-20, 64],
                [-34, 77, 1],
                [-84, 77, 1],
                [-66, 52],
                [-42, 26],
                [-24, 4]
              ]
        ),
        S,
        {
          as: 'metal',
          moon: 4,
          warm: 4,
          w: 5,
          lit: [
            at(
              toe
                ? [
                    [-20, -20, 1],
                    [-2, -20, 1],
                    [-8, 20],
                    [-26, 52],
                    [-56, 90, 1],
                    [-60, 40, 1]
                  ]
                : [
                    [-20, -20, 1],
                    [-2, -20, 1],
                    [-10, 20],
                    [-34, 48],
                    [-88, 74, 1],
                    [-60, 20, 1]
                  ]
            )
          ],
          shade: [
            at(
              toe
                ? [
                    [10, -20, 1],
                    [12, 12],
                    [2, 40],
                    [-50, 90, 1],
                    [40, 80, 1],
                    [40, -20, 1]
                  ]
                : [
                    [10, -20, 1],
                    [12, 20],
                    [4, 46],
                    [-28, 64],
                    [-90, 76, 1],
                    [30, 84, 1],
                    [40, -20, 1]
                  ]
            )
          ],
          deep: [
            at(
              toe
                ? [
                    [2, -20, 1],
                    [9, -20, 1],
                    [8, 14],
                    [-8, 44, 1],
                    [0, 14]
                  ]
                : [
                    [2, -20, 1],
                    [9, -20, 1],
                    [8, 20],
                    [-14, 54, 1],
                    [-2, 20]
                  ]
            )
          ],
          bright: [
            at(
              toe
                ? [
                    [-16, 2, 1],
                    [-10, 4],
                    [-24, 38],
                    [-42, 64, 1],
                    [-32, 34]
                  ]
                : [
                    [-16, 2, 1],
                    [-10, 6],
                    [-30, 36],
                    [-62, 60, 1],
                    [-40, 32]
                  ]
            )
          ]
        }
      ) +
      K.tube(
        at([
          [-21, -8, 7],
          [0, -4, 8],
          [21, -8, 7]
        ]),
        G,
        { w: 3.6, moon: 2, warm: 2, streak: 0 }
      );
    p['foot' + k] = hoof(0);
    p[`foot${k}Toe`] = hoof(1);
  };
  leg('L', 0);
  leg('R', 1);
  return p;
};
