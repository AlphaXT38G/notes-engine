// Hyōga's head and neck. neck(): from his chest to his skull, black behind, ivory and copper before. head(expression): calm, shout, hurt,
// closed: a narrow black hood, a long curved bill whose tip is chipped, a scar across a white, blind eye. A bird looks at you with the side
// of its head: it is drawn from its side, turned a little towards us. The head turns on the neck at J.hat, the neck on the chest at J.neck.
module.exports = K => {
  const { INK, M, F, mix, clamp, sm, flat, line, ribbon, stroke, piece, tufts, plumes, lookup, put, blend } = K,
    PI = Math.PI;
  const { COAT, IVORY, COPPER, HORN } = M;

  // ---------- the neck: ivory before, black behind, and between them the copper that starts at his ear and thins out on his chest
  const FRONT = [
      [455, 330],
      [450, 392],
      [438, 452],
      [416, 520],
      [384, 586],
      [360, 650],
      [350, 760]
    ],
    NAPE = [
      [624, 330],
      [640, 410],
      [668, 486],
      [712, 556],
      [762, 616],
      [786, 650],
      [800, 760]
    ];
  const HOOD = [
    [602, 330],
    [610, 400],
    [634, 486],
    [672, 566],
    [700, 650],
    [716, 760]
  ];
  const nf = lookup(FRONT),
    nn = lookup(NAPE),
    nh = lookup(HOOD);
  // the edges of the copper's three tones, by height: the head goes on with them
  const TONE = {
    a: lookup([
      [516, 330],
      [512, 400],
      [496, 470],
      [462, 540],
      [430, 650],
      [430, 760]
    ]),
    b: lookup([
      [538, 330],
      [538, 400],
      [544, 480],
      [540, 560],
      [530, 650],
      [520, 760]
    ]),
    c: lookup([
      [580, 330],
      [584, 400],
      [602, 480],
      [626, 560],
      [640, 650],
      [644, 760]
    ])
  };
  // the scales of his nape, the same for the neck and the head: their rows are counted from one height, so that they meet
  const nape = (y0, y1, size = 23) => {
    const i0 = Math.floor(y0 / size),
      i1 = Math.ceil(y1 / size);
    return plumes((y, t) => [mix(nh(y) - 7, nn(y) + 9, t), y + 6 * Math.sin(PI * clamp(t))], {
      u0: i0 * size,
      u1: i1 * size,
      rows: i1 - i0,
      first: i0,
      cols: 3,
      pal: [COAT.cj, COAT.c, COAT.co, COAT.cn],
      tone: v => (v < 0.28 ? 0 : v < 0.66 ? 1 : 2),
      arc: 3.4,
      sheen: 2,
      op: 0.5,
      seed: 6,
      long: 2.1,
      size: 0.62,
      wild: 0.24
    });
  };
  const fringe = (f, y0, y1, long, seed, gap = 32) =>
    tufts(
      [0, 0.2, 0.4, 0.6, 0.8, 1].map(t => [f(mix(y0, y1, t)), mix(y0, y1, t)]),
      { long, gap, lean: 0.75, seed, wild: 0.6 }
    );
  const neck = () => {
    const cap = [...Array(7)].map((_, i) => {
      const a = (-PI * (i + 0.5)) / 7;
      return [539 + Math.cos(a) * 83, 336 + Math.sin(a) * 83, 2];
    });
    // its foot is round (a disc about J.neck, inked down to where the straw covers it): leaning, it shows a crop and never a corner
    const crop = (a0, a1) =>
      [0, 0.33, 0.66, 1].map(t => {
        const a = (mix(a0, a1, t) * PI) / 180;
        return [560 + Math.cos(a) * 176, 578 + Math.sin(a) * 172];
      });
    const L = [
      [622, 336, 0],
      ...NAPE.slice(1, 4),
      ...crop(6, 52),
      [650, 726, 2],
      [560, 732, 2],
      [470, 726, 2],
      ...crop(128, 176),
      ...FRONT.slice(1, 4).reverse(),
      [455, 336, 2],
      ...cap.reverse()
    ];
    // the ink of that disc thins out downwards: it must not be seen in the opening of the cape when the neck leans forward
    const O = K.outline(L);
    O.k = O.r = O.P.map(p => (p[1] > 590 ? 1 - sm(630, 690, p[1]) : 1));
    return piece(O, COPPER, {
      as: 'neck',
      skin: nape(262, 760),
      grid: { f: (y, k) => [mix(nf(y) - 6, nn(y) + 6, k), y + 14 * Math.sin(PI * clamp(k))], u0: 232, u1: 754, du: 58, cols: 5 },
      lit: [flat([...fringe(TONE.b, 250, 760, -13, 5), [300, 760, 1], [300, 250, 1]])],
      shade: [flat([...fringe(TONE.c, 250, 760, 13, 7), [900, 760, 1], [900, 250, 1]])],
      over:
        F(flat([...fringe(y => TONE.a(y) + 18, 340, 760, -13, 9), [300, 760, 1], [300, 330, 1]]), blend(COPPER.cj, IVORY.cj, 0.45)) +
        F(flat([...fringe(TONE.a, 340, 760, -13, 12), [300, 760, 1], [300, 330, 1]]), IVORY.c) +
        F(flat([...fringe(y => mix(nf(y), TONE.a(y), 0.62), 380, 760, -12, 14), [300, 760, 1], [300, 370, 1]]), IVORY.cj) +
        F(
          [
            [546, 440],
            [566, 500],
            [532, 520]
          ]
            .map(([x, y]) =>
              stroke(
                [
                  [x, y],
                  [x + 3, y + 14],
                  [x + 1, y + 30]
                ],
                3.4,
                { a: 0.2, b: 0.1 }
              )
            )
            .join(''),
          COPPER.co,
          0.7
        ) +
        // under his chin
        F(
          flat([
            [400, 330, 1],
            [560, 330, 1],
            [540, 392, 1],
            ...tufts(
              [
                [528, 398],
                [490, 420],
                [444, 414]
              ],
              { long: -12, gap: 21, lean: 0.1, seed: 17 }
            )
          ]),
          IVORY.co,
          0.8
        ) +
        nape(262, 760),
      moon: 8,
      warm: 3,
      w: 6
    });
  };

  // ---------- the head
  const TURN = [470, 272]; // where the bill opens
  const turn = (L, a) =>
    put(
      L.map(p => [p[0] - TURN[0], p[1] - TURN[1], ...p.slice(2)]),
      TURN,
      a
    );
  const EX = {
    calm: { up: 0, low: 0, lid: 0.42, brow: 1 },
    shout: { up: 0.13, low: -0.5, lid: 0, brow: -5 },
    hurt: { up: 0.03, low: -0.17, lid: 2, brow: 6, ruffle: 1 },
    closed: { up: 0, low: 0, lid: 1, brow: 3 }
  };
  const upperBill = a => {
    const t = L => turn(L, a),
      out = t([
        [486, 219, 3],
        [446, 226],
        [398, 231],
        [348, 240],
        [308, 255],
        [284, 271, 1],
        [291, 277, 1],
        [282, 282, 1],
        [288, 289, 1],
        [281, 295, 1],
        [306, 285],
        [350, 273],
        [400, 267],
        [440, 268],
        [480, 272, 1],
        [500, 250]
      ]);
    return piece(out, HORN, {
      as: 'bill',
      lit: [
        t([
          [480, 214, 1],
          [398, 226],
          [342, 237],
          [302, 253],
          [280, 271, 1],
          [292, 275, 1],
          [322, 258],
          [380, 246],
          [440, 241],
          [486, 240, 1]
        ])
      ],
      bright: [
        t([
          [452, 230, 1],
          [398, 235],
          [348, 245],
          [316, 257, 1],
          [350, 250],
          [400, 240]
        ])
      ],
      shade: [
        t([
          [276, 300, 1],
          [296, 283],
          [350, 264],
          [410, 257],
          [480, 260, 1],
          [490, 290, 1]
        ])
      ],
      over:
        F(
          flat(
            t([
              [284, 271, 1],
              [291, 277, 1],
              [282, 282, 1],
              [288, 289, 1],
              [281, 295, 1],
              [295, 289, 1],
              [293, 282, 1],
              [300, 276, 1],
              [293, 267, 1]
            ])
          ),
          '#b9b2d2'
        ) +
        F(
          stroke(
            t([
              [438, 246],
              [420, 247],
              [402, 251]
            ]),
            5,
            { a: 0.4, b: 0.2 }
          ),
          HORN.cn
        ),
      moon: 5,
      warm: 3,
      w: 5.4
    });
  };
  const lowerBill = a => {
    const t = L => turn(L, a),
      out = t([
        [486, 266, 1],
        [440, 267],
        [400, 267],
        [350, 274],
        [306, 287],
        [279, 301, 1],
        [306, 300],
        [350, 292],
        [400, 287],
        [444, 290],
        [474, 300, 3]
      ]);
    const stripe =
      F(
        flat(
          t([
            [468, 272, 1],
            [430, 272],
            [380, 275],
            [334, 284],
            [312, 293, 1],
            [340, 288],
            [390, 281],
            [440, 281],
            [474, 286, 1]
          ])
        ),
        COPPER.c
      ) +
      F(
        flat(
          t([
            [460, 273, 1],
            [420, 274],
            [370, 278],
            [334, 288, 1],
            [380, 281],
            [430, 279],
            [464, 281, 1]
          ])
        ),
        COPPER.cj
      );
    return piece(out, HORN, {
      as: 'bill',
      skin: stripe,
      lit: [
        t([
          [298, 290, 1],
          [350, 276],
          [400, 270],
          [452, 270, 1],
          [448, 276],
          [400, 276],
          [350, 283],
          [304, 296, 1]
        ])
      ],
      over: stripe,
      moon: 0,
      warm: 4,
      w: 5.4
    });
  };
  const mouth = (u, l) => {
    const tip = turn([[414, 272]], (u + l) / 2)[0],
      A = turn(
        [
          [486, 262, 1],
          [440, 264],
          [392, 267, 1]
        ],
        u
      ),
      B = turn(
        [
          [392, 276, 1],
          [440, 274],
          [486, 278, 1]
        ],
        l
      );
    // the tongue of a penguin: a spear with barbs turned to the throat
    const tg = turn(
      [
        [486, 270, 1],
        [444, 258],
        [396, 253],
        [350, 262, 1],
        [390, 271],
        [444, 277],
        [486, 280, 1]
      ],
      l * 0.82
    );
    const barbs = [...Array(8)]
      .map((_, i) => {
        const x = 452 - i * 10.5,
          y = 259 - i * 0.6;
        return flat(
          turn(
            [
              [x - 5, y + 2, 1],
              [x + 8, y - 9 + i * 0.5, 1],
              [x + 4, y + 3, 1]
            ],
            l * 0.82
          )
        );
      })
      .join('');
    return (
      piece(
        [...A, [tip[0] + 8, tip[1], 0], ...B],
        { ...COPPER, c: '#7a2a4a' },
        {
          as: 'gape',
          moon: 0,
          warm: 0,
          w: 4.6,
          over: F(
            flat([
              [520, 230, 1],
              [462, 240],
              [446, 280],
              [470, 350, 1],
              [540, 350, 1]
            ]),
            '#3a1032'
          )
        }
      ) +
      piece(
        tg,
        { ...COPPER, c: '#c9718c', cj: '#f0a7b0', co: '#8d466c' },
        {
          as: 'tongue',
          lit: [
            turn(
              [
                [486, 266, 1],
                [444, 256],
                [396, 251],
                [346, 262, 1],
                [396, 261],
                [444, 266],
                [486, 272, 1]
              ],
              l * 0.82
            )
          ],
          over: F(barbs, '#f3d3d2'),
          moon: 0,
          warm: 0,
          w: 4
        }
      )
    );
  };

  const eye = ({ lid, brow }) => {
    const cx = 503,
      cy = 236;
    let h = '';
    // the bare skin round the eye, the dark of the socket
    h += F(
      flat([
        [470, 240],
        [482, 224],
        [506, 217],
        [530, 223],
        [544, 236],
        [530, 249],
        [506, 255],
        [482, 250]
      ]),
      COAT.cn
    );
    if (lid < 1) {
      const top = mix(-15, 3, lid),
        A = [
          [478, 242, 1],
          [490, 236 + top * 0.5],
          [506, 236 + top * 0.72],
          [522, 234 + top * 0.4],
          [533, 233, 1],
          [520, 246],
          [502, 250],
          [488, 248]
        ],
        id = 'hyeye' + Math.round(lid * 100);
      h +=
        `<clipPath id="${id}"><path d="${flat(A)}"/></clipPath><g clip-path="url(#${id})">` +
        F(flat(A), '#e6f4ff') +
        `<circle cx="${cx}" cy="${cy + 2}" r="11.5" fill="#a9c6e6"/>` +
        `<circle cx="${cx}" cy="${cy + 2}" r="8.6" fill="#d3e8f8"/>` +
        `<circle cx="${cx - 1}" cy="${cy + 1}" r="3.6" fill="#8fb2da"/>` +
        F(
          flat([
            [474, 214, 1],
            [536, 214, 1],
            [536, 234 + top * 0.4],
            [506, 241 + top * 0.7],
            [474, 246, 1]
          ]),
          '#7f9cc9',
          0.55
        ) +
        `<circle cx="${cx - 6}" cy="${cy - 1}" r="2.6" fill="#fff"/></g>` +
        F(
          ink3(
            [
              [474, 244],
              [488, 237 + top * 0.55],
              [506, 235 + top * 0.74],
              [524, 233 + top * 0.4],
              [540, 235]
            ],
            6
          ),
          INK
        ) +
        F(
          stroke(
            [
              [484, 250],
              [502, 253],
              [522, 248]
            ],
            3,
            { a: 0.2, b: 0.2 }
          ),
          COAT.cj
        );
    }
    // shut: the lid in its paler down, the line of it, the folds under it; or screwed up in pain
    else if (lid === 1)
      h +=
        F(
          flat([
            [474, 238, 1],
            [488, 226],
            [508, 222],
            [530, 226],
            [540, 235, 1],
            [526, 245],
            [506, 250],
            [488, 247]
          ]),
          COAT.cj
        ) +
        F(
          flat([
            [478, 236, 1],
            [490, 228],
            [508, 225],
            [526, 228],
            [508, 231],
            [490, 235]
          ]),
          COAT.cl,
          0.8
        ) +
        F(
          ink3(
            [
              [470, 236],
              [486, 246],
              [506, 250],
              [526, 245],
              [544, 233]
            ],
            7.5
          ),
          INK
        ) +
        F(
          stroke(
            [
              [484, 256],
              [506, 260],
              [526, 254]
            ],
            3,
            { a: 0.2, b: 0.2 }
          ),
          COAT.cj
        );
    else
      h +=
        F(
          flat([
            [472, 231, 1],
            [492, 222],
            [516, 224],
            [540, 230, 1],
            [524, 238],
            [540, 246, 1],
            [512, 252],
            [488, 250],
            [474, 247, 1],
            [494, 240]
          ]),
          COAT.cj
        ) +
        F(
          ink3(
            [
              [470, 230],
              [490, 239],
              [514, 240],
              [544, 229]
            ],
            8
          ),
          INK
        ) +
        F(
          ink3(
            [
              [474, 250],
              [492, 242],
              [518, 241],
              [542, 249]
            ],
            6
          ),
          INK
        ) +
        F(
          stroke(
            [
              [482, 226],
              [500, 224],
              [520, 227]
            ],
            3,
            { a: 0.2, b: 0.2 }
          ),
          COAT.cl
        );
    // the brow: a ledge of short feathers, low towards the bill
    h += piece(
      [
        [458, 236 + brow, 1],
        [474, 220 + brow * 0.8],
        [500, 208 + brow * 0.3],
        [530, 212],
        [552, 226, 1],
        [530, 222],
        [504, 221 + brow * 0.5],
        [480, 231 + brow],
        [464, 241 + brow, 1]
      ],
      COAT,
      {
        lit: [
          [
            [456, 236 + brow, 1],
            [476, 218 + brow * 0.8],
            [502, 206],
            [534, 211, 1],
            [504, 213],
            [480, 224 + brow]
          ]
        ],
        moon: 4,
        warm: 0,
        w: 4
      }
    );
    return h;
  };
  const ink3 = (L, w) =>
    ribbon(
      line(L, 6).map((p, i, a) => {
        const t = i / (a.length - 1);
        return [p[0], p[1], (w / 2) * Math.min(1, 0.15 + t * 4) * Math.min(1, 0.15 + (1 - t) * 4)];
      })
    );
  // the scar: from the crown, through the brow, over the eye, down the cheek; no feather grows on it
  const SCAR = [
    [489, 192],
    [491, 202],
    [497, 216],
    [506, 238],
    [514, 262],
    [528, 288],
    [550, 312]
  ];
  const scar = lid => {
    const Q = line(SCAR, 8),
      n = Q.length - 1,
      cut = (w, a = 0, b = 1, dx = 0) =>
        ribbon(
          Q.slice(Math.round(a * n), Math.round(b * n) + 1).map((p, i, S) => {
            const t = (i + Math.round(a * n)) / n,
              z = i / (S.length - 1);
            return [
              p[0] + dx,
              p[1],
              (w / 2) * Math.pow(Math.sin(PI * (t * 0.94 + 0.03)), 0.6) * Math.min(1, 0.3 + z * 5, 0.3 + (1 - z) * 5)
            ];
          })
        );
    const parts =
        lid >= 1
          ? [[0, 1]]
          : [
              [0, 0.43],
              [0.59, 1]
            ],
      all = (w, dx) => parts.map(([a, b]) => cut(w, a, b, dx)).join('');
    const nick = ([x, y], a, l = 8) =>
      stroke(
        [
          [x - Math.cos(a) * l, y - Math.sin(a) * l],
          [x + Math.cos(a) * l, y + Math.sin(a) * l]
        ],
        3.6,
        { a: 0.3, b: 0.3 }
      );
    return (
      F(all(17, 0), INK) +
      F(all(10.5, 0), '#b98aa6') +
      F(all(4.6, -1.8), '#efd3da') +
      F(nick([492, 203], 0.5, 6) + nick([521, 275], 0.5) + nick([534, 294], 0.6), INK)
    );
  };

  // small feathers on the back of the skull, smaller and flatter towards the brow
  const crownFur = () =>
    plumes(
      (u, v) => {
        const a = mix(-2.05, 0.12, u),
          r = mix(98, 40, v);
        return [532 + Math.cos(a) * r * 0.98, 256 + Math.sin(a) * r];
      },
      {
        u0: 0,
        u1: 1,
        rows: 10,
        cols: 3,
        pal: [COAT.c, COAT.co, COAT.cn],
        tone: (v, u) => (u < 0.5 ? 0 : v < 0.5 ? 0 : 1),
        arc: (v, u) => 2.8 * sm(0.05, 0.4, u),
        sheen: (v, u) => 1.8 * sm(0.05, 0.3, u),
        op: 0.5,
        seed: 8,
        long: 2,
        size: 0.62
      }
    );
  const head = (name = 'calm') => {
    const E = EX[name];
    const crown = E.ruffle
      ? tufts(
          [
            [458, 212],
            [486, 178],
            [526, 160],
            [570, 166],
            [604, 196],
            [620, 240]
          ],
          { long: -17, gap: 27, lean: 0.85, seed: 4, wild: 0.7 }
        )
      : [
          [458, 212],
          [484, 182],
          [524, 162],
          [568, 166],
          [602, 193],
          [619, 236]
        ];
    const L = [
      [446, 236, 1],
      ...crown,
      [624, 290],
      [628, 340],
      [634, 394, 3],
      ...tufts(
        [
          [606, 396],
          [560, 402],
          [516, 398]
        ],
        { long: 11, gap: 19, lean: 0.1, seed: 13, open: 2 }
      ),
      ...tufts(
        [
          [516, 398],
          [486, 402],
          [462, 394],
          [455, 376]
        ],
        { long: 12, gap: 17, lean: 0.1, seed: 3 }
      ).slice(1),
      [452, 336],
      [448, 306],
      [452, 270]
    ];
    const patch = [
      ...tufts(
        [
          [572, 248],
          [548, 258],
          [536, 284],
          [537, 322],
          [530, 366],
          [512, 420]
        ],
        { long: 11, gap: 21, lean: 0.7, seed: 5, wild: 0.5 }
      ),
      [612, 420, 1],
      [604, 340],
      [600, 300],
      [588, 262]
    ];
    const fur = nape(262, 392) + crownFur();
    const skull = piece(L, COAT, {
      as: 'head',
      skin: fur + (K.gem ? K.gem(flat(patch), 'patch') : ''),
      lit: [
        [
          [440, 240, 1],
          [452, 212],
          [480, 178],
          [524, 158],
          [572, 164],
          [606, 192, 1],
          [580, 186],
          [536, 184],
          [500, 198],
          [470, 226, 1]
        ],
        [
          [446, 300, 1],
          [470, 292],
          [480, 316],
          [474, 350],
          [470, 380, 1],
          [450, 372, 1]
        ]
      ],
      shade: [
        [
          [470, 262, 1],
          [508, 266],
          [548, 250],
          [590, 240],
          [640, 250, 1],
          [650, 420, 1],
          [500, 420, 1],
          [494, 340],
          [486, 300]
        ]
      ],
      deep: [
        [
          [486, 282, 1],
          [520, 300],
          [534, 280],
          [530, 340],
          [508, 392],
          [494, 420, 1],
          [488, 340]
        ]
      ],
      over:
        fur +
        F(flat(patch), COPPER.c) +
        F(
          flat([
            [508, 430, 1],
            [530, 366, 1],
            [538, 322],
            [537, 286],
            [550, 260],
            [570, 252, 1],
            [580, 268],
            ...fringe(TONE.b, 330, 430, -11, 9, 24)
          ]),
          COPPER.cj
        ) +
        F(flat([[588, 262, 1], [590, 290], ...fringe(TONE.c, 316, 420, 11, 8, 24), [612, 420, 1], [604, 340], [600, 300]]), COPPER.co) +
        F(
          [
            [
              [500, 176],
              [536, 170],
              [572, 178]
            ],
            [
              [478, 204],
              [500, 188],
              [530, 180]
            ]
          ]
            .map(l => stroke(l, 3, { a: 0.2, b: 0.1 }))
            .join(''),
          COAT.cl,
          0.8
        ),
      moon: 7,
      warm: 5,
      w: 6
    });
    const wedge = flat([
      [492, 206, 1],
      [458, 217],
      [428, 230, 1],
      [452, 239],
      [438, 251, 1],
      [470, 262, 1],
      [500, 262, 1]
    ]); // the feathers go out on the root of the bill
    return (
      (E.low ? mouth(E.up, E.low) : '') +
      lowerBill(E.low) +
      skull +
      upperBill(E.up) +
      F(wedge, COAT.c) +
      F(
        flat([
          [492, 206, 1],
          [458, 217],
          [428, 230, 1],
          [460, 228],
          [490, 224, 1]
        ]),
        COAT.cj
      ) +
      (K.eye || eye)(E) +
      (K.scar || scar)(E.lid, SCAR)
    );
  };
  return { neck, head };
};
