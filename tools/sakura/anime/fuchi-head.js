// Fuchi's head. neck(): the throat and its folds. head(expression): calm, shout, hurt, closed: a wide flat skull, a hard dark beak, narrow
// and hooked as a river turtle's, amber eyes at the bottom of their sockets. fringe(), hair(name): the ring of wet hair under the dish.
// dish(): polished bone, full of clear water that holds the moon; dry(), low(): laid over it once the water is spilt; glint(): a light.
module.exports = K => {
  const { INK, M, EYE, F, mix, clamp, flat, line, ribbon, stroke, ink, piece, patch, spots, wet, lock, put, blend, path } = K,
    PI = Math.PI;
  const { GREEN, PALE, BEAK, HAIR, BONE, WATER, FLESH } = M;

  const neck = () => {
    const L = [
      [410, 536, 3],
      [398, 584],
      [386, 628, 2],
      [400, 670, 2],
      [460, 700, 2],
      [540, 696, 2],
      [614, 658, 2],
      [654, 606, 0],
      [638, 556],
      [612, 506, 3],
      [510, 476, 2]
    ];
    const fold = (y, x0, x1, z, w) => {
      const P = [0, 0.3, 0.65, 1].map(t => [mix(x0, x1, t), y + z * Math.sin(PI * (0.12 + 0.76 * t)) - 8 * t]);
      return (
        F(stroke(P, w, { a: 0.1, b: 0.1 }), PALE.cn) +
        F(
          stroke(
            P.map(p => [p[0] - 2, p[1] + w]),
            w * 0.7,
            { a: 0.1, b: 0.1 }
          ),
          PALE.cj
        )
      );
    };
    return piece(L, PALE, {
      as: 'neck',
      lit: [
        [
          [386, 596, 1],
          [430, 602],
          [482, 616, 1],
          [474, 660],
          [430, 676],
          [390, 656, 1]
        ]
      ],
      shade: [
        [
          [370, 516, 1],
          [394, 596, 1],
          [440, 620],
          [500, 616],
          [550, 584, 1],
          [690, 476, 1],
          [390, 476, 1]
        ],
        [
          [526, 576, 1],
          [520, 636],
          [530, 716, 1],
          [690, 716, 1],
          [690, 536, 1]
        ]
      ],
      deep: [
        [
          [370, 506, 1],
          [398, 576, 1],
          [440, 598],
          [496, 592],
          [538, 564, 1],
          [630, 476, 1],
          [390, 476, 1]
        ]
      ],
      over:
        patch(
          [
            [560, 456, 1],
            [562, 536],
            [574, 596],
            [564, 646],
            [580, 726, 1],
            [710, 726, 1],
            [710, 456, 1]
          ],
          GREEN,
          {
            shade: [
              [
                [530, 456, 1],
                [580, 576],
                [630, 596],
                [690, 576, 1],
                [690, 456, 1]
              ]
            ],
            over: spots((a, b) => [mix(560, 650, a), mix(556, 686, b)], GREEN, { n: 9, size: 8, seed: 51 })
          }
        ) +
        fold(640, 392, 560, 14, 5) +
        fold(661, 402, 556, 16, 5) +
        fold(682, 424, 540, 14, 4.4),
      moon: 7,
      warm: 0,
      w: 6
    });
  };

  // ---------- the face: old, and dangerous. A plank of a skull, a brow of bare bone over two small eyes, a beak that could take a hand
  // off.
  // It is drawn where it was first thought, then set lower and further forward, between his shoulders (DOWN)
  const DOWN = [-24, 46],
    u = L => L.map(p => [p[0] + DOWN[0], p[1] + DOWN[1], ...p.slice(2)]);
  // a piece told there, with its tones
  const at0 = (L, S, o = {}) => {
    const q = { ...o };
    for (const k of ['lit', 'shade', 'deep', 'bright']) if (o[k]) q[k] = o[k].map(u);
    return piece(u(L), S, q);
  };
  const cuts = (L, c, op) => F(L.map(([P, w, e]) => stroke(u(P), w, e || { a: 0.1, b: 0.1 })).join(''), c, op);
  const EX = {
    calm: { up: 0, low: 0, eye: 1, brow: 0 },
    shout: { up: 0.1, low: -0.46, eye: 1.16, brow: -3 },
    hurt: { up: 0.04, low: -0.2, eye: -1, brow: 6 },
    closed: { up: 0, low: 0, eye: 0, brow: 5 }
  };
  const HINGE = [508, 522];
  const turn = (L, a) =>
    put(
      L.map(p => [p[0] - HINGE[0], p[1] - HINGE[1], ...p.slice(2)]),
      HINGE,
      a
    );
  // the horn: a keel from the brow to the hook, two flat planes, the edge chipped by all that it has broken. No round light on it
  const upperBeak = a => {
    const t = L => turn(L, a);
    return at0(
      t([
        [441, 422],
        [420, 428],
        [394, 440],
        [368, 457],
        [347, 481],
        [333, 511],
        [328, 542],
        [336, 573, 1],
        [346, 550],
        [357, 527, 1],
        [365, 520],
        [371, 531, 1],
        [380, 515, 1],
        [402, 513],
        [412, 518, 1],
        [420, 513, 1],
        [452, 513],
        [482, 516],
        [506, 530],
        [511, 551, 1],
        [508, 524],
        [496, 500],
        [479, 477],
        [464, 455],
        [453, 433]
      ]),
      BEAK,
      {
        as: 'beak',
        lit: [
          t([
            [440, 420, 1],
            [418, 428],
            [392, 440],
            [366, 458],
            [346, 482],
            [333, 512],
            [330, 540, 1],
            [342, 516],
            [358, 492, 1],
            [380, 474],
            [408, 458],
            [436, 446, 1]
          ])
        ],
        shade: [
          t([
            [336, 575, 1],
            [338, 530],
            [352, 508, 1],
            [380, 498, 1],
            [440, 496],
            [484, 498, 1],
            [530, 540, 1],
            [510, 570, 1]
          ]),
          t([
            [446, 418, 1],
            [462, 446],
            [486, 476],
            [506, 508, 1],
            [530, 520, 1],
            [500, 430, 1]
          ])
        ],
        deep: [
          t([
            [336, 575, 1],
            [342, 534],
            [356, 516, 1],
            [386, 507],
            [450, 506],
            [496, 516, 1],
            [522, 556, 1]
          ])
        ],
        over:
          // the nostrils, two slits high on the keel
          F(
            ribbon(
              line(
                u(
                  t([
                    [414, 451],
                    [402, 457],
                    [393, 467]
                  ])
                ).map((p, i) => [...p, [0.8, 4.2, 1][i]]),
                6
              )
            ) +
              ribbon(
                line(
                  u(
                    t([
                      [388, 452],
                      [380, 459],
                      [374, 467]
                    ])
                  ).map((p, i) => [...p, [0.5, 2.6, 0.6][i]]),
                  6
                )
              ),
            BEAK.cn
          ) +
          // the horn grew in ridges, one over the other
          cuts(
            [
              [
                [456, 446],
                [440, 470],
                [434, 492],
                [436, 510]
              ],
              [
                [472, 464],
                [458, 484],
                [454, 510]
              ],
              [
                [488, 484],
                [477, 498],
                [476, 512]
              ],
              [
                [434, 456],
                [414, 478],
                [407, 508]
              ],
              [
                [372, 484],
                [360, 500],
                [352, 520]
              ]
            ].map(P => [t(P), 3.4]),
            BEAK.cn
          ) +
          cuts(
            [
              [
                [460, 448],
                [445, 471],
                [439, 492]
              ],
              [
                [476, 466],
                [463, 484],
                [459, 502]
              ],
              [
                [438, 458],
                [419, 479],
                [412, 500]
              ]
            ].map(P => [t(P), 2]),
            BEAK.cj,
            0.85
          ) +
          // knocks and scratches
          cuts(
            [
              [
                [384, 470],
                [398, 484]
              ],
              [
                [378, 480],
                [386, 488]
              ],
              [
                [424, 482],
                [436, 478]
              ]
            ].map(P => [t(P), 2.4]),
            BEAK.cl,
            0.6
          ),
        moon: 3.4,
        warm: 0,
        w: 6
      }
    );
  };
  // the lower one shuts inside the hook: dark, thin, a wedge; only its edge takes the light
  const lowerBeak = a => {
    const t = L => turn(L, a);
    return at0(
      t([
        [354, 527, 1],
        [370, 538],
        [392, 544, 1],
        [430, 545],
        [474, 548],
        [508, 553, 1],
        [499, 531],
        [478, 520],
        [440, 516],
        [388, 517]
      ]),
      { ...BEAK, c: BEAK.co, co: BEAK.cn },
      {
        as: 'beak',
        shade: [
          t([
            [366, 540, 1],
            [400, 535],
            [470, 537],
            [520, 548, 1],
            [510, 580, 1],
            [360, 580, 1]
          ])
        ],
        over:
          cuts(
            [
              [
                t([
                  [362, 529],
                  [392, 523],
                  [440, 522],
                  [478, 527],
                  [496, 536]
                ]),
                3.4
              ]
            ],
            BEAK.cj
          ) +
          cuts(
            [
              [
                [410, 528],
                [404, 544]
              ],
              [
                [442, 528],
                [441, 545]
              ],
              [
                [470, 532],
                [472, 547]
              ]
            ].map(P => [t(P), 2.6]),
            BEAK.cn
          ),
        moon: 0,
        warm: 0,
        w: 5.4
      }
    );
  };
  const mouth = (up, low) => {
    const A = turn(
        [
          [350, 528, 1],
          [398, 512],
          [444, 512],
          [492, 520]
        ],
        up
      ),
      B = turn(
        [
          [496, 530],
          [444, 520],
          [398, 522],
          [362, 532, 1]
        ],
        low
      );
    const tongue = turn(
      [
        [500, 530, 1],
        [450, 512],
        [410, 504],
        [376, 510, 1],
        [408, 520],
        [450, 530],
        [500, 540, 1]
      ],
      low * 0.84
    );
    return (
      // open in front: between the two points of the beak there is nothing but the air
      at0([...A, [HINGE[0] + 4, HINGE[1] + 14, 1], ...B, [mix(A[0][0], HINGE[0], 0.42), mix(A[0][1], B[3][1], 0.56)]], FLESH, {
        as: 'gape',
        shade: [
          turn(
            [
              [350, 500, 1],
              [440, 512, 1],
              [540, 500, 1],
              [540, 545, 1],
              [470, 540],
              [410, 532]
            ],
            up
          )
        ],
        deep: [
          turn(
            [
              [440, 480, 1],
              [434, 530],
              [460, 610, 1],
              [560, 610, 1],
              [560, 470, 1]
            ],
            (up + low) / 2
          )
        ],
        moon: 0,
        warm: 0,
        w: 5
      }) +
      at0(tongue, FLESH, {
        as: 'tongue',
        lit: [
          turn(
            [
              [500, 526, 1],
              [450, 510],
              [410, 502],
              [376, 509, 1],
              [410, 511],
              [450, 519, 1]
            ],
            low * 0.84
          )
        ],
        moon: 0,
        warm: 0,
        w: 4
      })
    );
  };
  // an eye at the bottom of its socket: small, the brow cuts it from above, a slit for a pupil. open: 1 wide open, 0 shut, -1 screwed up
  const eye = ([x, y], z, open, far) => {
    const k = far ? -0.84 : 1, // the far one looks the other way: both slant down to the beak
      at = L => u(L.map(p => [x + p[0] * z * k, y + p[1] * z, ...p.slice(2)])),
      thin = (L, w) =>
        ribbon(
          line(at(L), 8).map((p, i, a) => [
            p[0],
            p[1],
            (w / 2) * Math.min(1, 0.2 + (i / a.length) * 5) * Math.min(1, 0.2 + (1 - i / a.length) * 5)
          ])
        );
    // the socket: a hollow in the bone, darker and darker
    let h =
      F(
        flat(
          at([
            [-50, 14, 1],
            [-34, -20],
            [6, -36],
            [48, -30],
            [62, -6],
            [48, 22],
            [10, 36],
            [-26, 34]
          ])
        ),
        GREEN.co
      ) +
      F(
        flat(
          at([
            [-46, 12, 1],
            [-28, -16],
            [6, -30],
            [44, -24],
            [52, -4],
            [36, 15],
            [6, 25],
            [-24, 24]
          ])
        ),
        GREEN.cn
      ) +
      F(
        flat(
          at([
            [-42, 11, 1],
            [-24, -12],
            [8, -24],
            [42, -18],
            [44, -3, 1],
            [26, 11],
            [4, 18],
            [-20, 17]
          ])
        ),
        EYE.pit
      );
    if (open > 0) {
      const e = open,
        A = at([
          [-33, 10, 1],
          [-13, 0 - 2 * e],
          [11, -8 * e],
          [35, -10 * e, 1],
          [27, 5],
          [7, 14],
          [-14, 15]
        ]),
        id = 'fueye' + Math.round(open * 100) + (far ? 'f' : 'n'),
        c = at([[2, 3]])[0],
        disc = (r, q, dy = 0) =>
          `<ellipse cx="${c[0].toFixed(1)}" cy="${(c[1] + dy * z).toFixed(1)}" ` +
          `rx="${(r * z).toFixed(1)}" ry="${(r * z).toFixed(1)}" fill="${q}"/>`;
      h +=
        `<clipPath id="${id}"><path d="${flat(A)}"/></clipPath><g clip-path="url(#${id})">` +
        F(flat(A), EYE.low) +
        disc(19, EYE.iris) +
        disc(12, EYE.hot, 3) +
        F(
          [...Array(11)]
            .map((_, i) =>
              stroke(
                [
                  [c[0] + Math.cos(i * 0.57) * 7 * z, c[1] + Math.sin(i * 0.57) * 7 * z],
                  [c[0] + Math.cos(i * 0.57) * 19 * z, c[1] + Math.sin(i * 0.57) * 19 * z]
                ],
                1.6,
                { a: 0.4, b: 0.1 }
              )
            )
            .join(''),
          EYE.low,
          0.8
        ) +
        // the slit
        F(
          flat(
            at([
              [3.4, -16, 1],
              [6.2, 2],
              [2.4, 18, 1],
              [-1.6, 3]
            ])
          ),
          EYE.pit
        ) +
        // what the brow throws over it
        F(
          flat(
            at([
              [-50, -40, 1],
              [60, -40, 1],
              [60, -4 * e, 1],
              [12, -1.5 * e],
              [-12, 5],
              [-40, 14, 1]
            ])
          ),
          EYE.pit,
          0.55
        ) +
        '</g>' +
        F(
          flat(
            at([
              [-9, 4.4, 1],
              [-6, 2.2, 1],
              [-3.4, 4.6, 1],
              [-6, 6.6, 1]
            ])
          ),
          '#fff'
        ) +
        F(
          thin(
            [
              [-38, 12],
              [-13, -2 * e - 1],
              [11, -8 * e - 1],
              [40, -11 * e]
            ],
            7.4
          ),
          INK
        ) +
        F(
          thin(
            [
              [-28, 17],
              [-12, 20],
              [8, 19],
              [28, 9]
            ],
            3.4
          ),
          GREEN.cj,
          0.75
        ) +
        F(
          thin(
            [
              [-22, 26],
              [0, 30],
              [26, 22]
            ],
            3
          ),
          GREEN.cl,
          0.5
        );
    } else if (open === 0) {
      h +=
        F(
          flat(
            at([
              [-36, 11, 1],
              [-14, -6],
              [12, -12],
              [38, -10, 1],
              [28, 9],
              [6, 17],
              [-16, 18]
            ])
          ),
          GREEN.co
        ) +
        F(
          flat(
            at([
              [-28, 6, 1],
              [-12, -4],
              [12, -9],
              [30, -8, 1],
              [12, -3],
              [-10, 3]
            ])
          ),
          GREEN.c
        ) +
        F(
          thin(
            [
              [-38, 13],
              [-14, 11],
              [10, 6],
              [40, -5]
            ],
            6.6
          ),
          INK
        ) +
        F(
          thin(
            [
              [-26, 21],
              [0, 22],
              [26, 12]
            ],
            3
          ),
          GREEN.cj,
          0.7
        );
    } else {
      h +=
        F(
          flat(
            at([
              [-38, 6, 1],
              [-12, -10],
              [14, -16],
              [42, -12, 1],
              [24, -2],
              [40, 8, 1],
              [10, 18],
              [-18, 20],
              [-36, 16, 1],
              [-14, 8]
            ])
          ),
          GREEN.co
        ) +
        F(
          thin(
            [
              [-40, 4],
              [-12, 3],
              [14, -3],
              [44, -14]
            ],
            8
          ),
          INK
        ) +
        F(
          thin(
            [
              [-38, 15],
              [-12, 9],
              [14, 4],
              [42, 8]
            ],
            6
          ),
          INK
        ) +
        F(
          thin(
            [
              [-24, -6],
              [4, -13],
              [28, -13]
            ],
            3
          ),
          GREEN.cj,
          0.8
        );
    }
    return h;
  };
  const head = (name = 'calm') => {
    const E = EX[name],
      b = E.brow,
      jaw = E.low ? 24 * Math.min(1, -E.low * 2) : 0;
    const skull = at0(
      [
        [376, 360],
        [346, 388],
        [342, 416],
        [350, 440],
        [360, 462],
        [392, 500],
        [410, 566 + jaw * 0.5],
        [440, 590 + jaw],
        [506, 598 + jaw],
        [570, 582 + jaw * 0.6],
        [622, 540],
        [648, 478],
        [646, 408],
        [614, 358],
        [490, 330]
      ],
      GREEN,
      {
        as: 'head',
        lit: [
          // the bone of the cheek, the top of the skull, the jaw
          [
            [520, 470, 1],
            [556, 456],
            [596, 462],
            [612, 478, 1],
            [584, 484],
            [552, 494],
            [532, 504, 1]
          ],
          [
            [344, 392, 1],
            [372, 374],
            [410, 376],
            [424, 392, 1],
            [394, 390],
            [350, 406, 1]
          ],
          [
            [470, 376, 1],
            [530, 368],
            [590, 380],
            [604, 394, 1],
            [560, 386],
            [500, 388]
          ]
        ],
        shade: [
          [
            [618, 340, 1],
            [612, 430],
            [622, 480],
            [588, 512],
            [560, 540],
            [530, 548, 1],
            [380, 560, 1],
            [380, 660, 1],
            [700, 660, 1],
            [700, 340, 1]
          ],
          // under the bone of the cheek
          [
            [526, 508, 1],
            [554, 500],
            [590, 490],
            [616, 484, 1],
            [600, 508],
            [566, 526],
            [536, 540, 1]
          ],
          [
            [430, 400, 1],
            [480, 396],
            [560, 398],
            [610, 416, 1],
            [586, 446],
            [540, 462],
            [480, 474],
            [440, 450]
          ]
        ],
        deep: [
          [
            [636, 390, 1],
            [634, 480],
            [604, 536],
            [560, 566],
            [500, 582],
            [430, 572, 1],
            [430, 680, 1],
            [700, 680, 1],
            [700, 390, 1]
          ]
        ],
        over:
          // the skin of the throat comes up under the beak, slack
          patch(
            u(
              [
                [380, 548, 1],
                [430, 566],
                [496, 566],
                [530, 556, 1],
                [546, 574],
                [530, 610],
                [500, 660, 1],
                [380, 660, 1]
              ].map(p => [p[0], p[1] + jaw * 0.8, ...p.slice(2)])
            ),
            PALE,
            {
              shade: [
                u([
                  [370, 540, 1],
                  [430, 578 + jaw],
                  [500, 580 + jaw],
                  [560, 560 + jaw, 1],
                  [600, 700, 1],
                  [370, 700, 1]
                ])
              ],
              deep: [
                u([
                  [370, 540, 1],
                  [430, 570 + jaw],
                  [500, 571 + jaw],
                  [560, 552 + jaw, 1],
                  [540, 540, 1],
                  [380, 540, 1]
                ])
              ]
            }
          ) +
          spots((p, q) => u([[mix(540, 640, p), mix(410, 560, q)]])[0], GREEN, { n: 15, size: 7.5, seed: 61 }) +
          // the corner of the mouth goes down into the jowl; the folds of an old hide
          cuts(
            [
              [
                [
                  [512, 530],
                  [524, 552],
                  [528, 574],
                  [522, 592]
                ],
                7,
                { a: 0.6, b: 0.1 }
              ],
              [
                [
                  [528, 516],
                  [544, 536],
                  [550, 562],
                  [544, 586]
                ],
                5
              ],
              [
                [
                  [544, 504],
                  [566, 522],
                  [574, 548],
                  [570, 572]
                ],
                4.4
              ],
              [
                [
                  [560, 440],
                  [584, 436],
                  [610, 444]
                ],
                4.4
              ],
              [
                [
                  [560, 450],
                  [584, 452],
                  [606, 464]
                ],
                4
              ],
              [
                [
                  [556, 460],
                  [574, 468],
                  [592, 482]
                ],
                3.6
              ],
              [
                [
                  [448, 398],
                  [456, 388],
                  [458, 376]
                ],
                4
              ],
              [
                [
                  [434, 398],
                  [434, 386],
                  [430, 376]
                ],
                4
              ],
              [
                [
                  [470, 482],
                  [494, 486],
                  [520, 476]
                ],
                4
              ],
              [
                [
                  [484, 492],
                  [504, 496],
                  [524, 488]
                ],
                3.4
              ]
            ],
            GREEN.t
          ) +
          cuts(
            [
              [
                [
                  [534, 520],
                  [549, 538],
                  [555, 560]
                ],
                2.6
              ],
              [
                [
                  [551, 508],
                  [571, 524],
                  [579, 546]
                ],
                2.4
              ],
              [
                [
                  [518, 540],
                  [530, 556],
                  [533, 572]
                ],
                2.4
              ]
            ],
            GREEN.cj
          ),
        moon: 6,
        warm: 5,
        w: 6
      }
    );
    // the brow: bone under a thin skin, as thick as a finger, that hides the eyes from above. A blade once took a piece of the near one
    const brow = at0(
      [
        [434, 452 + b, 1],
        [444, 430 + b],
        [468, 412 + b * 0.7],
        [500, 399 + b * 0.4],
        [522, 393, 1],
        [527, 408, 1],
        [537, 404, 1],
        [543, 391, 1],
        [574, 390],
        [606, 402],
        [622, 422, 1],
        [598, 420],
        [564, 418],
        [530, 424 + b * 0.3],
        [496, 432 + b * 0.8],
        [466, 446 + b],
        [446, 464 + b, 1]
      ],
      GREEN,
      {
        lit: [
          [
            [434, 450 + b, 1],
            [445, 428 + b],
            [470, 410 + b * 0.7],
            [504, 396 + b * 0.4],
            [523, 390, 1],
            [526, 405, 1],
            [500, 412 + b * 0.5],
            [470, 426 + b],
            [446, 446 + b, 1]
          ],
          [
            [541, 388, 1],
            [576, 388],
            [604, 400, 1],
            [576, 401],
            [540, 406, 1]
          ]
        ],
        shade: [
          [
            [440, 464 + b, 1],
            [466, 438 + b],
            [500, 423 + b * 0.8],
            [540, 414],
            [580, 411],
            [626, 416, 1],
            [620, 440, 1],
            [450, 480 + b, 1]
          ]
        ],
        over:
          // the bone, where the skin never closed
          F(
            flat(
              u([
                [519, 390, 1],
                [526, 410, 1],
                [538, 406, 1],
                [546, 388, 1]
              ])
            ),
            BONE.co
          ) +
          cuts(
            [
              [
                [
                  [522, 411],
                  [532, 411],
                  [541, 407]
                ],
                4
              ]
            ],
            BONE.cj
          ),
        moon: 4,
        warm: 0,
        w: 5.4
      }
    );
    const brow2 = at0(
      [
        [432, 454 + b, 1],
        [420, 432 + b],
        [398, 413 + b * 0.6],
        [368, 400],
        [340, 404],
        [336, 417, 1],
        [364, 416],
        [392, 429 + b * 0.6],
        [410, 448 + b],
        [424, 466 + b, 1]
      ],
      GREEN,
      {
        lit: [
          [
            [430, 450 + b, 1],
            [418, 430 + b],
            [396, 411 + b * 0.6],
            [366, 398],
            [338, 405, 1],
            [368, 408],
            [396, 420 + b * 0.6],
            [414, 440 + b]
          ]
        ],
        moon: 4,
        warm: 0,
        w: 5
      }
    );
    // the scar goes on under the eye
    const tear = (L, w) =>
      F(
        ribbon(
          line(
            u(L).map((p, i) => [...p, w * [0.3, 1, 0.8, 0.1][Math.min(3, i)]]),
            6
          )
        ),
        GREEN.cn
      ) +
      F(
        ribbon(
          line(
            u(L).map((p, i) => [...p, w * [0.2, 0.56, 0.4, 0.05][Math.min(3, i)]]),
            6
          )
        ),
        PALE.c
      );
    const scar =
      tear(
        [
          [519, 460],
          [531, 482],
          [540, 510],
          [543, 540]
        ],
        4.8
      ) +
      tear(
        [
          [537, 462],
          [545, 478],
          [551, 494],
          [554, 510]
        ],
        3.4
      );
    return (
      skull +
      eye([377, 441], 0.66, E.eye, 1) +
      eye([492, 450], 0.86, E.eye) +
      scar +
      (E.low ? mouth(E.up, E.low) : '') +
      lowerBeak(E.low) +
      upperBeak(E.up) +
      brow2 +
      brow
    );
  };

  // ---------- the hair: wet locks that stick together, blue where they shine
  const strand = (P, i = 0, o = {}) =>
    lock(P, HAIR, {
      root: 1,
      side: 1,
      lit: 0.6,
      strands: [
        [-0.1, 0.05, 0.9, 1.8],
        [0.4, 0.2, 0.96, 1.4]
      ],
      shine: [[-0.5, 0.16 + (i % 3) * 0.08, 0.42 + (i % 3) * 0.1, 3.4]],
      moon: 3.4,
      warm: 3,
      w: 4.6,
      ...o
    });
  const PTS = {
    // (far enough back for the hook of the beak to stand out against the night)
    hairF: [
      [364, 420],
      [354, 510],
      [350, 592],
      [354, 664]
    ],
    hairN: [
      [566, 418],
      [598, 526],
      [610, 636],
      [604, 730]
    ],
    hairB: [
      [556, 404],
      [648, 506],
      [692, 626],
      [710, 740]
    ]
  };
  // locks spread along a chain: each [how far aside at the root, at the end, how long, half width]
  const bunch = (P, L) => {
    const A = K.along(P.map(p => [...p, 1]));
    return L.map(([a, b, l, w], i) => {
      const Q = [0, 0.3, 0.62, 0.86, 1].map((t, j) => {
        const p = A.at(t * l, 0),
          q = A.at(t * l, 1),
          x = q[0] - p[0],
          y = q[1] - p[1],
          s = mix(a, b, t) + Math.sin(t * 5 + i * 2) * 4;
        return [p[0] + x * s, p[1] + y * s, w * [0.8, 1.05, 1, 0.62, 0.05][j]];
      });
      return strand(Q, i);
    }).join('');
  };
  const hair = n =>
    bunch(
      PTS[n],
      {
        hairF: [
          [12, 16, 0.8, 10],
          [-10, -13, 0.84, 11],
          [2, 2, 1, 13]
        ],
        hairN: [
          [-24, -44, 0.94, 14],
          [24, 38, 0.86, 13],
          [12, 16, 1, 16],
          [-12, -18, 0.8, 15],
          [2, -4, 0.92, 12]
        ],
        hairB: [
          [-34, -56, 0.98, 18],
          [-16, -28, 0.82, 17],
          [32, 34, 0.9, 16],
          [2, 4, 1, 19],
          [18, 14, 0.76, 15]
        ]
      }[n]
    );
  const C = [474 + DOWN[0], 340 + DOWN[1]],
    R = [113, 25],
    LEAN = -0.1;
  // a point of the dish: k from its middle (0) to its rim (1), a round it (0 at its right, a quarter turn: towards us)
  const at = (k, a, dy = 0) => {
    const x = Math.cos(a) * R[0] * k,
      y = Math.sin(a) * R[1] * k + dy;
    return [C[0] + x * Math.cos(LEAN) - y * Math.sin(LEAN), C[1] + x * Math.sin(LEAN) + y * Math.cos(LEAN)];
  };
  const arc = (k, a0, a1, dy = 0, n = 24) => [...Array(n + 1)].map((_, i) => at(k, mix(a0, a1, i / n), dy));
  const fringe = () => {
    let h = '';
    // those of behind the temples first, then across the brow: longer on the sides, short and parted over the beak
    const L = [
      [0.98, 0.1, 610, 520, 16],
      [0.96, 2.98, 362, 486, 12],
      [0.95, 0.42, 584, 486, 16],
      [0.95, 2.66, 350, 438, 11],
      [0.95, 0.72, 562, 440, 15],
      [0.95, 2.36, 392, 402, 10],
      [0.95, 1.94, 420, 416, 12],
      [0.95, 1.02, 536, 410, 13],
      [0.95, 1.3, 496, 404, 13],
      [0.95, 1.62, 462, 420, 11]
    ];
    L.forEach(([k, a, x0, y0, w], i) => {
      const [[x, y]] = u([[x0, y0]]);
      const p = at(k * 1.1, a, 4);
      h += strand(
        [
          [p[0], p[1], w * 1.1],
          [mix(p[0], x, 0.3) + (p[0] > C[0] ? 4 : -4), mix(p[1], y, 0.34), w * 1.15],
          [mix(p[0], x, 0.72) + (p[0] > C[0] ? 4 : -3), mix(p[1], y, 0.7), w * 0.8],
          [x, y, 0.6]
        ],
        i
      );
    });
    return h;
  };

  // ---------- the dish
  const TAU = PI * 2,
    ring = (k, dy) => arc(k, 0, TAU, dy, 48).slice(0, 48);
  const dish = () => {
    // it is sunk in his skull: the hair grows all round it, from the skin that holds the bone, and stands above it behind
    const r = K.rnd(8),
      band = [...arc(1.13, 0, TAU, 3, 40)].slice(0, 40);
    // from the middle of the back to the temples, each lock lying on the one before
    const locks = [...Array(9)].flatMap((_, i) => (i ? [-1, 1] : [1]).map(s => [s, i]));
    const ringed =
      locks
        .map(([s, i]) => {
          const a = -PI / 2 + s * i * 0.185,
            z = 9 + r() * 5,
            p = at(0.94, a, 2),
            q = at(1.13, a + s * 0.03, -z),
            e = at(1.24, a + s * (0.2 + r() * 0.08), -2 + i * 1.3);
          return strand(
            [
              [...p, 11],
              [...q, 10],
              [...e, 0.6]
            ],
            i,
            { shine: [[-0.4, 0.2, 0.75, 2.6]], w: 4.2 }
          );
        })
        .join('') + F(path(band), HAIR.t);
    const lip = [...arc(1, PI, TAU, 0), ...arc(1, 0, PI, 10).slice(1)];
    const bone = piece({ P: lip, open: lip.map(() => false) }, BONE, {
      as: 'bone',
      lit: [path([...arc(1, PI, 1.75, 0), ...arc(1, 1.75, PI, 10)])],
      shade: [path([...arc(1, 0, 1.15, 3), ...arc(1, 1.15, 0, 16)]), path([...arc(1, 0, PI, 7), ...arc(1.04, PI, 0, 16)])],
      deep: [path([...arc(1, -0.1, 0.62, 3), ...arc(1, 0.62, -0.1, 16)])],
      over:
        F(ribbon(arc(1, 0.35, 2.9, 3).map((p, i, a) => [...p, 1.6 * Math.sin((PI * i) / (a.length - 1))])), BONE.cl) +
        // hairlines of age
        F(
          [
            [0.7, 3],
            [1.24, 2],
            [2.1, 3],
            [2.5, 2]
          ]
            .map(([a, z]) => stroke([at(1, a, 1), at(1, a + 0.03, 7), at(1, a - 0.02, 7 + z * 2)], 2.2, { a: 0.4, b: 0.1 }))
            .join(''),
          BONE.cn
        ),
      moon: 5,
      warm: 5,
      w: 5.4
    });
    // a few wet hairs have stuck across the bone
    const stuck = [
      [2.35, 0.84, -26, 40],
      [1.2, 0.9, 22, 34],
      [0.72, 0.86, 30, 30]
    ].map(([a, k, x, y], i) => {
      const p = at(k, a, 0),
        q = at(1.1, a, 14);
      return F(
        ribbon(
          line(
            [
              [...p, 0.4],
              [mix(p[0], q[0], 0.6) + 2, mix(p[1], q[1], 0.5), 2.4],
              [...q, 3.2],
              [q[0] + x * 0.5, q[1] + y * 0.7, 0.4]
            ],
            6
          )
        ),
        i % 2 ? HAIR.c : HAIR.t
      );
    });
    return ringed + bone + pool(0) + stuck.join('');
  };
  // what fills the hollow. low: 0 full to the brim, 1 nothing but the bone
  const pool = low => {
    const O = ring(0.89, 1),
      k = mix(0.89, 0.5, low),
      dy = 1 + low * 9,
      Wt = ring(k, dy),
      id = 'fupool' + Math.round(low * 100);
    const inside =
      F(path(O), low ? BONE.co : WATER.co) +
      F(path([...arc(0.9, PI, TAU, 1), ...arc(0.9, TAU, PI, low ? 13 : 5)]), low ? BONE.cn : WATER.cn) +
      (low ? F(path([...arc(0.9, 0.4, PI - 0.2, 1), ...arc(0.7, PI - 0.2, 0.4, 4)]), BONE.c) : '');
    const water =
      F(path(Wt), WATER.c) +
      F(path([...arc(k, PI * 0.96, PI * 0.04, dy), ...arc(k * 0.72, PI * 0.04, PI * 0.96, dy + 1)]), WATER.cj, 0.75) +
      F(path([...arc(k, PI, TAU, dy), ...arc(k * 0.8, TAU, PI, dy)]), WATER.co) +
      // the moon, and its light broken by a ripple
      F(
        path(
          [...Array(28)].map((_, i) => [
            C[0] - 34 * k + Math.cos((i / 28) * TAU) * 27 * k,
            C[1] + 3 + dy + Math.sin((i / 28) * TAU) * 7.4 * k
          ])
        ),
        EYE.moon
      ) +
      F(
        path(
          [...Array(20)].map((_, i) => [
            C[0] - 38 * k + Math.cos((i / 20) * TAU) * 17 * k,
            C[1] + 1.6 + dy + Math.sin((i / 20) * TAU) * 4 * k
          ])
        ),
        '#ffffff'
      ) +
      F(
        [
          [-70, 14, 60],
          [-20, 17.5, 44],
          [30, 12, 66],
          [44, 4, 40],
          [-88, 6, 26]
        ]
          .map(([x, y, w]) =>
            ribbon([
              [C[0] + x * k, C[1] + (y - 4) * k + dy, 0.3],
              [C[0] + (x + w / 2) * k, C[1] + (y - 2.6) * k + dy, 1.7],
              [C[0] + (x + w) * k, C[1] + (y - 4.6) * k + dy, 0.3]
            ])
          )
          .join(''),
        WATER.cl,
        0.9
      );
    return (
      `<clipPath id="${id}"><path d="${path(O)}"/></clipPath><g clip-path="url(#${id})">${inside}${low < 1 ? water : ''}</g>` +
      (low < 1 && low ? `<g>${F(ribbon(Wt.concat([Wt[0]]).map(p => [...p, 1.3])), WATER.cl, 0.8)}</g>` : '') +
      F(ink({ P: O, open: O.map(() => false) }, 4, 0.6), INK) +
      (low ? '' : F(ribbon(arc(0.9, PI * 0.2, PI * 0.8, 0).map((p, i, a) => [...p, 1.8 * Math.sin((PI * i) / (a.length - 1))])), WATER.cl))
    );
  };
  const dry = () =>
    pool(1) +
    F(
      [
        [at(0.5, 2.2), at(0.3, 1.6, 4), at(0.4, 0.8, 5), at(0.7, 0.5, 2)],
        [at(0.3, 1.6, 4), at(0.2, 0.2, 6), at(0.36, -0.4, 6)],
        [at(0.6, 2.7), at(0.4, 2.9, 4), at(0.3, 3.6, 6)]
      ]
        .map(L => stroke(L, 3, { a: 0.2, b: 0.1 }))
        .join(''),
      BONE.cn
    );
  // a light on the water: the first of its group, so that a still picture shows it
  const glint = () => {
    const [x, y] = at(0.72, 0.5),
      s = (l, w, a) =>
        ribbon([
          [x - Math.cos(a) * l, y - Math.sin(a) * l, 0.1],
          [x, y, w],
          [x + Math.cos(a) * l, y + Math.sin(a) * l, 0.1]
        ]);
    return F(s(17, 2.4, 0) + s(15, 2.2, PI / 2), '#ffffff');
  };
  return {
    neck,
    head,
    fringe,
    hair,
    dish,
    dry,
    low: () => pool(0.55),
    glint,
    PTS,
    CENTRE: C,
    WIDE: R[0] * 2 * 0.89,
    BILL: u([[336, 573]])[0],
    HINGE: u([HINGE])[0]
  };
};
