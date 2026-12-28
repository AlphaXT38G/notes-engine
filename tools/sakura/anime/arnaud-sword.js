// Arnaud's two blades. weapon(K): the rapier in the frame of the hand that holds it: origin where the hand is closed, x+ towards the tip
// (820), the knuckles on the side y-. Its guard is drawn over the hand, so its grip is left out where the fingers are; whole(K): with it.
// dagger(K, place): the main-gauche, drawn into the near hand: place(x, y) -> a point of the body, x+ towards its tip, y+ on the
// knuckles' side: { blade, hilt (under the fingers), guard (over them) }. SLANT, LOW: how far each blade is turned from its forearm.
const SLANT = 58,
  LOW = 74,
  TIP = 820,
  BUTT = [-78, 0],
  X = 100,
  Y = 116,
  W = 936,
  H = 226;
const bar = (a, b, h0, h1) => [
  [a, h0, 1],
  [b, h0, 1],
  [b, h1, 1],
  [a, h1, 1]
];

// a bar of steel along a line [x, y, half width]: its ink, its body, its light
const wire = (K, L, o = {}) => {
  const { F, line, ribbon, INK } = K,
    { ST } = K.M,
    Q = line(L, 9),
    w = o.w || 2.3;
  return (
    F(ribbon(Q.map(p => [p[0], p[1], p[2] + w])), INK) +
    F(ribbon(Q), o.dark ? ST.co : ST.c) +
    F(ribbon(Q.map(p => [p[0] - p[2] * 0.15, p[1] - p[2] * 0.38, p[2] * 0.42])), o.dark ? ST.c : ST.cl)
  );
};
const knob = (K, x, y, r, M) =>
  K.F(K.dot(x, y, r + 2.4), K.INK) + K.F(K.dot(x, y, r), M.c) + K.F(K.dot(x - r * 0.28, y - r * 0.3, r * 0.5), M.cl);

const rapier = (K, whole) => {
  const { F, M, piece, stroke, ribbon, line } = K,
    { ST, IR, GO, BL } = M;
  let s = '';
  // ---------- the blade: long, narrow, a hollow down its first half
  const h = x => 8.6 - 5.4 * ((x - 92) / (TIP - 92)),
    N = [92, 240, 400, 560, 700, 790],
    B = [
      ...N.map((x, i) => [x, -h(x), i ? 0 : 1]),
      [TIP, 0, 1],
      ...[...N].reverse().map((x, i, a) => [x, h(x), i === a.length - 1 ? 1 : 0])
    ];
  s += piece(B, ST, {
    lit: [
      [
        [80, -14, 1],
        [TIP + 6, -4, 1],
        [TIP + 6, 0, 1],
        [80, -0.6, 1]
      ]
    ],
    shade: [
      [
        [80, 1.4, 1],
        [TIP, 0.6, 1],
        [TIP, 12, 1],
        [80, 14, 1]
      ]
    ],
    bright: [
      [
        [96, -7, 1],
        [700, -3.4, 1],
        [700, -1.8, 1],
        [96, -3.4, 1]
      ],
      [
        [560, -4, 1],
        [TIP, -1, 1],
        [TIP, 0.6, 1],
        [560, 0.4, 1]
      ]
    ],
    over: F(
      ribbon([
        [104, 0.6, 1.6],
        [300, 0.5, 1.5],
        [470, 0.4, 0.4]
      ]),
      ST.cn,
      0.9
    ),
    moon: 0,
    warm: 2.4,
    w: 4,
    flow: 0
  });
  // ---------- behind: the far bars of the guard
  s += wire(
    K,
    [
      [60, 4, 4],
      [88, 26, 3.8],
      [84, 50, 3.4],
      [58, 46, 3],
      [44, 22, 2.6]
    ],
    { dark: 1 }
  );
  // the grip: wire over leather, and the pommel
  const grip = (a, b) =>
    piece(
      [
        [a, -8.5, 1],
        [(a + b) / 2, -10.4],
        [b, -9, 1],
        [b, 9, 1],
        [(a + b) / 2, 10.4],
        [a, 8.5, 1]
      ],
      BL,
      {
        lit: [bar(a - 4, b + 4, -14, -3)],
        shade: [bar(a - 4, b + 4, 4, 14)],
        over: F(
          [...Array(Math.round((b - a) / 6.4))]
            .map((_, i) =>
              stroke(
                [
                  [a + 2 + i * 6.4, -11],
                  [a + 5 + i * 6.4, 11]
                ],
                1.9,
                { a: 0.8, b: 0.8 }
              )
            )
            .join(''),
          GO.cj
        ),
        moon: 0,
        warm: 0,
        w: 4.4,
        flow: 90
      }
    );
  s += whole ? grip(-52, 54) : grip(-52, -36) + grip(38, 54);
  s += piece(
    [
      [-50, -9, 1],
      [-58, -11],
      [-68, -17],
      [-80, -14],
      [-86, 0],
      [-80, 14],
      [-68, 17],
      [-58, 11],
      [-50, 9, 1]
    ],
    IR,
    {
      lit: [
        [
          [-46, -14, 1],
          [-70, -22, 1],
          [-92, -8, 1],
          [-80, -4],
          [-60, -3, 1],
          [-46, -3, 1]
        ]
      ],
      bright: [
        [
          [-62, -10, 1],
          [-72, -13],
          [-79, -8, 1],
          [-70, -8]
        ]
      ],
      shade: [
        [
          [-46, 4, 1],
          [-68, 6],
          [-90, 4, 1],
          [-80, 22, 1],
          [-46, 16, 1]
        ]
      ],
      lines: [
        [
          [
            [-57, -12],
            [-54.6, 0],
            [-57, 12]
          ],
          2.4
        ]
      ],
      moon: 0,
      warm: 3,
      w: 4.8,
      flow: 60
    }
  );
  // ---------- the guard: the block, two long quillons that turn back at their ends, rings before the blade, the bow over the knuckles
  s +=
    wire(K, [
      [58, -2, 5],
      [57, -34, 4.4],
      [66, -66, 4],
      [86, -92, 4.6],
      [82, -102, 3.4]
    ]) + knob(K, 84, -99, 6.6, IR);
  s +=
    wire(K, [
      [58, 2, 5],
      [58, 34, 4.4],
      [48, 66, 4],
      [28, 88, 4.6],
      [34, 98, 3.4]
    ]) + knob(K, 31, 95, 6.6, IR);
  s += piece(
    [
      [50, -12, 1],
      [66, -13, 1],
      [94, -9, 1],
      [102, 0],
      [94, 9, 1],
      [66, 13, 1],
      [50, 12, 1],
      [47, 0]
    ],
    IR,
    {
      lit: [bar(40, 106, -18, -3)],
      bright: [bar(56, 90, -9, -6)],
      shade: [bar(40, 106, 4, 18)],
      moon: 0,
      warm: 0,
      w: 4.6,
      flow: 90
    }
  );
  // the bow: from the block round the fingers to the pommel, and the two branches that sweep from it to the rings
  s += wire(K, [
    [56, -8, 4.6],
    [40, -36, 4.6],
    [4, -52, 4.8],
    [-36, -42, 4.4],
    [-62, -14, 3.6]
  ]);
  s += wire(K, [
    [8, -51, 3.6],
    [34, -40, 3.8],
    [62, -30, 4],
    [92, -26, 4],
    [106, -8, 3.6],
    [98, 4, 3]
  ]);
  s += wire(K, [
    [92, -26, 3.4],
    [70, -14, 3.8],
    [40, 8, 4.2],
    [30, 30, 4],
    [48, 44, 4],
    [76, 40, 4],
    [96, 22, 3.8],
    [98, 4, 3.2]
  ]);
  s += wire(K, [
    [-26, -46, 3],
    [10, -26, 3.6],
    [38, 6, 3.6]
  ]);
  s += knob(K, 72, -29, 5.4, GO) + knob(K, 62, 43, 5.4, GO) + knob(K, 2, -52, 5.6, GO);
  return { w: W, h: H, x: -X, y: -Y, svg: `<g transform="translate(${X} ${Y})">${s}</g>` };
};

const dagger = (K, place) => {
  const { F, M, piece, ribbon, stroke } = K,
    { ST, IR, GO, BL } = M,
    g = L => L.map(q => [...place(q[0], q[1]), ...q.slice(2)]),
    wire_ = L =>
      wire(
        { ...K },
        g(L).map((q, i) => [q[0], q[1], L[i][2]])
      );
  const ang = (() => {
    const a = place(0, 0),
      b = place(100, 0);
    return (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  })();
  const blade = piece(
    g([
      [50, -11, 1],
      [180, -9],
      [300, -5.4],
      [356, 0, 1],
      [300, 5.4],
      [180, 9],
      [50, 11, 1]
    ]),
    ST,
    {
      lit: [
        g([
          [40, -1, 1],
          [360, 0, 1],
          [300, 12, 1],
          [40, 16, 1]
        ])
      ],
      shade: [
        g([
          [40, -16, 1],
          [300, -10, 1],
          [360, 0, 1],
          [40, -1, 1]
        ])
      ],
      bright: [
        g([
          [70, 4, 1],
          [260, 2.6, 1],
          [260, 5, 1],
          [70, 8, 1]
        ])
      ],
      over: F(
        ribbon(
          g([
            [60, 0],
            [200, 0],
            [330, 0]
          ]).map((q, i) => [...q, [1.6, 1.4, 0.3][i]])
        ),
        ST.cn
      ),
      moon: 0,
      warm: 2.4,
      w: 4.2,
      flow: ang
    }
  );
  const hilt =
    piece(
      g([
        [-46, -9, 1],
        [48, -10, 1],
        [48, 10, 1],
        [-46, 9, 1]
      ]),
      BL,
      { lit: [g(bar(-50, 50, 2, 14))], w: 4.4, moon: 0, warm: 0, flow: ang + 90 }
    ) +
    piece(
      g([
        [-44, -9, 1],
        [-54, -14],
        [-68, -13],
        [-76, 0],
        [-68, 13],
        [-54, 14],
        [-44, 9, 1]
      ]),
      IR,
      {
        lit: [
          g([
            [-40, 2, 1],
            [-80, 2, 1],
            [-70, 20, 1],
            [-40, 20, 1]
          ])
        ],
        shade: [
          g([
            [-40, -20, 1],
            [-80, -20, 1],
            [-78, -4, 1],
            [-40, -4, 1]
          ])
        ],
        moon: 3,
        warm: 3,
        w: 4.4,
        flow: 40
      }
    );
  // the shell: a triangle of pierced steel, bent back over the knuckles; the straight bars of the cross
  const guard =
    wire_([
      [52, -86, 4.6],
      [54, -40, 4.2],
      [54, 0, 5],
      [54, 40, 4.2],
      [52, 86, 4.6]
    ]) +
    piece(
      g([
        [58, -44, 1],
        [62, 0],
        [58, 46, 1],
        [30, 48],
        [-6, 50],
        [-52, 46, 1],
        [-20, 26],
        [20, -8],
        [42, -32]
      ]),
      IR,
      {
        lit: [
          g([
            [70, 0, 1],
            [66, 54, 1],
            [0, 56, 1],
            [-60, 50, 1],
            [0, 36],
            [40, 18]
          ])
        ],
        bright: [
          g([
            [50, 38, 1],
            [10, 42, 1],
            [-26, 42, 1],
            [10, 36],
            [46, 24, 1]
          ])
        ],
        shade: [
          g([
            [60, -50, 1],
            [66, -10, 1],
            [30, 14],
            [-16, 34, 1],
            [-30, 24, 1],
            [30, -20, 1]
          ])
        ],
        over:
          F(
            [
              [44, 6, 5],
              [44, 28, 5],
              [24, 22, 4.6],
              [24, 38, 3.4],
              [4, 36, 3.6]
            ]
              .map(([x, y, r]) => K.dot(...place(x, y), r))
              .join(''),
            K.INK
          ) +
          F(
            stroke(
              g([
                [54, -30],
                [57, 0],
                [53, 42]
              ]),
              1.8
            ),
            IR.cl
          ),
        moon: 3,
        warm: 4,
        w: 4.8,
        flow: 30
      }
    ) +
    [
      [52, -88],
      [52, 88]
    ]
      .map(q => knob(K, ...place(...q), 6, IR))
      .join('');
  return { blade, hilt, guard };
};
module.exports = { SLANT, LOW, TIP, BUTT, weapon: K => rapier(K, 0), whole: K => rapier(K, 1), dagger };
