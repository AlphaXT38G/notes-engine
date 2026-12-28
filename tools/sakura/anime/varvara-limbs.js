// Varvara's arms and legs: spindles of lime wood, each turned in one long swelling between two balls, thinner than a woman's; at the
// wrists a cuff of black lacquer, rings of paint nearly worn through. She stands on the points of her feet: slippers of vermilion lacquer,
// their ribbons painted round her ankles.
const HANDS = require('./varvara-hands.js'),
  PI = Math.PI;
module.exports = (K, J) => {
  const { MAT, F, frame, piece, spindle, ball, line, ribbon, path } = K,
    { BL, VR, GO, WD, WF } = MAT,
    p = {},
    long = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
  for (const [k, [A, B, C], near] of [
    ['S', J.sword, 0],
    ['N', J.near, 1]
  ]) {
    const M = near ? WD : WF,
      l1 = long(A, B),
      l2 = long(B, C);
    const up = spindle(
      A,
      B,
      [
        [0, 18],
        [22, 17],
        [32, 23],
        [44, 23],
        [50, 19],
        [96, 25],
        [140, 20],
        [172, 13],
        [178, 17],
        [188, 17],
        [193, 12],
        [l1, 12]
      ],
      M,
      {
        far: !near,
        root: 1,
        end: 1,
        bands: [
          [31, 45, GO],
          [177, 189, VR]
        ],
        grooves: [62, 70, 154],
        shine: [[0.32, 0.72]],
        over: worn
      }
    );
    p['upper' + k] = cup(A) + up.svg + ball(A[0], A[1], 26, M, { pin: 0 });
    const lo = spindle(
      B,
      C,
      [
        [0, 12],
        [20, 12],
        [27, 17],
        [36, 17],
        [42, 14],
        [80, 21.5],
        [124, 17],
        [142, 15],
        [180, 13.5],
        [186, 16.5],
        [195, 16.5],
        [200, 11],
        [l2, 10]
      ],
      M,
      {
        far: !near,
        root: 1,
        end: 1,
        bands: [
          [26, 37, VR],
          [140, 187, BL],
          [185, 196, GO],
          [138, 143, GO]
        ],
        grooves: [54, 118],
        shine: [
          [0.24, 0.6],
          [0.7, 0.88]
        ],
        over: cuff
      }
    );
    p['fore' + k] = lo.svg + ball(B[0], B[1], 18.5, M);
    const H = HANDS(K)(lo_(B, C), near, M),
      wrist = ball(C[0], C[1], 11.5, M, { pin: 0 });
    if (near) {
      p.handN = H.rest + wrist;
      p.handNGrip = H.grip + wrist;
    } else p.handS = H.grip + wrist;
    p[`hand${k}Fist`] = H.fist + wrist;
    p[`hand${k}Open`] = H.open + wrist;
  }
  // the cup of gold it turns in goes with the arm: when her shoulders turn it goes round the bust, as it would
  function cup([x, y]) {
    const c = (r, q) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${q}"/>`;
    return (
      c(37, GO.t) +
      c(35, GO.co) +
      c(33.4, GO.c) +
      F(
        ribbon(
          [3.3, 3.6, 3.9, 4.2, 4.5, 4.8].map((a, i) => [x + Math.cos(a) * 32, y + Math.sin(a) * 32, [0.4, 1.4, 1.8, 1.8, 1.4, 0.4][i]])
        ),
        GO.cl
      ) +
      c(29.4, MAT.HOLE)
    );
  }
  // the frame of a hand: from the wrist, on the line of the forearm
  function lo_(B, C) {
    const f = frame(B, C);
    return (u, v) => f(f.len + u, v);
  }
  // what is left of a garland painted round the arm: a few leaves
  function worn(f) {
    const leaf = (u, v, s, k) => {
      const a = f.at(u, v),
        b = f.at(u + 16, v + 0.34 * s),
        c = f.at(u + 5, v + 0.36 * s);
      return ribbon(
        line(
          [
            [...a, 0.3],
            [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, 2.2 * k],
            [...b, 0.3]
          ],
          5
        )
      );
    };
    return (
      F(
        [
          [84, -0.5, 1],
          [96, -0.2, 1],
          [100, 0.1, -1],
          [112, -0.3, 1],
          [120, 0.24, -1]
        ]
          .map(q => leaf(q[0], q[1], q[2], 1.3))
          .join(''),
        VR.c,
        0.85
      ) +
      F(
        [
          [90, 0.3, -1],
          [106, -0.62, 1],
          [128, -0.06, 1]
        ]
          .map(q => leaf(q[0], q[1], q[2], 1.1))
          .join(''),
        MAT.BL.c,
        0.7
      )
    );
  }
  function cuff(f) {
    // gold drops round the black of the cuff
    return [-0.62, -0.1, 0.42, 0.84]
      .map(v => {
        const q = [f.at(150, v), f.at(163, v + 0.18), f.at(178, v), f.at(163, v - 0.18)];
        return F(path(q), v > 0.3 ? GO.co : GO.c);
      })
      .join('');
  }
  for (const [k, [A, B, C], near] of [
    ['L', J.L, 1],
    ['R', J.R, 0]
  ]) {
    const M = near ? WD : WF,
      l1 = long(A, B),
      l2 = long(B, C);
    p['thigh' + k] = spindle(
      A,
      B,
      [
        [-30, 22],
        [0, 34],
        [40, 36],
        [120, 32],
        [190, 23],
        [214, 20],
        [220, 27],
        [236, 27],
        [242, 19],
        [l1, 16]
      ],
      M,
      {
        far: !near,
        end: 1,
        bands: [
          [219, 237, VR],
          [120, 126, BL]
        ],
        grooves: [138, 196],
        shine: [[0.2, 0.66]]
      }
    ).svg;
    const s = spindle(
      B,
      C,
      [
        [0, 16],
        [20, 16],
        [27, 22],
        [38, 22],
        [44, 18],
        [92, 26],
        [150, 20],
        [214, 12.5],
        [l2, 11]
      ],
      M,
      { far: !near, root: 1, end: 1, bands: [[26, 39, GO]], grooves: [58, 140, 148], shine: [[0.26, 0.76]] }
    );
    // ---------- the foot, told from the ankle: u down to the point, v across (v < 0: the instep, in front)
    const S = near ? VR : MAT.VF,
      f = frame(C, [C[0], C[1] + 118]),
      G = L => L.map(q => [...f(q[0], q[1]), ...q.slice(2)]);
    p['shin' + k] = s.svg + ball(B[0], B[1], 23, M);
    const foot = toe => {
      // toe: the heel up, the toes flat on the ground behind her
      const L = toe
        ? [
            [-8, -11, 2],
            [-8, 11],
            [8, 19],
            [30, 21],
            [58, 12],
            [90, 7],
            [110, 3],
            [119, -8, 1],
            [119, -44],
            [109, -49],
            [95, -32],
            [68, -20],
            [34, -19],
            [10, -14]
          ]
        : [
            [-8, -11, 2],
            [-8, 11],
            [6, 18],
            [24, 20],
            [50, 14],
            [84, 11],
            [108, 9.5],
            [119, 7, 1],
            [119, -7, 1],
            [104, -12],
            [78, -18],
            [48, -21],
            [20, -17]
          ];
      const lit = toe
          ? [
              [50, -12, 1],
              [90, -18],
              [116, -30, 1],
              [124, -60, 1],
              [50, -40, 1]
            ]
          : [
              [44, -9, 1],
              [80, -7],
              [118, -2, 1],
              [118, -30, 1],
              [40, -40, 1]
            ],
        dark = toe
          ? [
              [56, 3, 1],
              [96, -3],
              [120, -12, 1],
              [124, 20, 1],
              [40, 30, 1]
            ]
          : [
              [40, 9, 1],
              [84, 5],
              [120, 3, 1],
              [124, 30, 1],
              [30, 34, 1]
            ],
        top = toe
          ? [
              [34, 26],
              [50, 4],
              [54, -26]
            ]
          : [
              [28, 26],
              [48, 6],
              [44, -28]
            ];
      const tie = (q, w, c) => F(ribbon(line(G(q)).map(z => [z[0], z[1], w])), c);
      return (
        piece(G(L), M, {
          as: 'wood',
          moon: 4,
          warm: 4,
          w: 4.8,
          lit: [
            G([
              [-10, -30, 1],
              [20, -5],
              [60, -7],
              [120, -4, 1],
              [120, -60, 1]
            ])
          ],
          shade: [
            G([
              [-10, 6, 1],
              [30, 10],
              [70, 5],
              [120, 3, 1],
              [124, 40, 1],
              [-10, 40, 1]
            ])
          ],
          over:
            F(K.flat(G([...top, [130, -60, 1], [130, 34, 1]])), S.c) +
            F(K.flat(G(lit)), S.cj) +
            F(K.flat(G(dark)), S.co) +
            tie(top, 3.4, S.t) +
            tie(top, 2.2, GO.c) +
            // the ribbons that cross over her instep
            [
              [
                [-2, -18],
                [14, 2],
                [30, 24]
              ],
              [
                [28, -26],
                [14, -2],
                [0, 18]
              ]
            ]
              .map(q => tie(q, 4.2, VR.t) + tie(q, 2.8, S.c))
              .join('') +
            F(
              ribbon(
                line(
                  G(
                    toe
                      ? [
                          [64, -13],
                          [90, -19],
                          [106, -30]
                        ]
                      : [
                          [56, -14],
                          [80, -11],
                          [106, -6]
                        ]
                  )
                ).map((q, i, a) => [q[0], q[1], 2 * Math.sin((PI * (i + 1)) / (a.length + 1))])
              ),
              S.cl
            )
        }) + ball(C[0], C[1], 13, M, { pin: 0 })
      );
    };
    p['foot' + k] = foot(0);
    p[`foot${k}Toe`] = foot(1);
  }
  return p;
};
