// The things of Heike: the moving finger of his pincer, that the game turns as a weapon (told from its hinge, x towards its point when
// it is shut), the chain of the anchor, and what he throws, plants or drops, each in its own box:
//   claw, clawShut: the great pincer alone, its point to the left; banner: the clan's, planted, torn; anchor: rusted, its ring at the top;
//   fan: the war fan alone, its hinge at the bottom; wave: a crest of the tide that runs to the left; shard, shardShell: what flies off him
//   when his armour breaks. chain(): its links, seen flat and on their edge, and the shackle at its end.
const { J } = require('./heike-joints.js');
module.exports = K => {
  const { MAT, F, mix, flat, line, ribbon, piece, metal, barnacles, coral, weed, link, oval, cord, vine, drape, noise, rnd, grains } = K,
    { RU, BA, BD, GW, BO, VE, SE, SH, LQ } = MAT,
    WD = { ...RU, c: K.blend(RU.c, LQ.c, 0.35), cj: K.blend(RU.cj, LQ.cj, 0.3) },
    PI = Math.PI,
    CLAW = require('./heike-claw.js'),
    C = CLAW(K),
    [hx, hy] = J.sword[2],
    deg = (C.f.dir * 180) / PI;
  const B = { x: -72, y: -102, w: 476, h: 210 };
  const weapon = () => ({
    ...B,
    svg: `<g transform="translate(${-B.x} ${-B.y}) rotate(${-deg}) translate(${-hx} ${-hy})">${C.finger()}</g>`
  });
  // the pincer laid flat, its elbow at the right. turn: how open; z: its size there
  const alone = (turn, w, h, y, z) => ({
    w,
    h,
    svg:
      `<g transform="translate(${w - 80 * z} ${y}) scale(${z}) rotate(${180 - deg}) translate(${-J.sword[1][0]} ${-J.sword[1][1]})">` +
      `<g transform="rotate(${turn} ${hx} ${hy})">${C.finger()}</g>${C.palm()}</g>`
  });

  // ---------- the banner of the clan, planted: the pole goes into the ground, the cloth hangs from its arm, eaten away
  const crest = (x, y, z) => F(K.moth(x, y, z), BO.cj, 0.66);
  const banner = () => {
    const strip = (P, seed, n, over) =>
      drape(P, BA, BD, {
        n,
        hem: 0.02,
        w: 5,
        moon: 5,
        warm: 5,
        root: 0.06,
        seed,
        over,
        cut: k => 0.76 + 0.24 * Math.abs(Math.sin(((k + 1) / 2) * PI * n * 0.8 + seed)) * (0.7 + 0.4 * noise(seed)(k * 3 + 4))
      });
    return (
      strip(
        [
          [186, 58, 44],
          [204, 150, 48],
          [188, 250, 50],
          [214, 352, 46]
        ],
        4,
        3,
        ''
      ) +
      strip(
        [
          [112, 48, 40],
          [116, 150, 46],
          [104, 262, 50],
          [118, 404, 46]
        ],
        7,
        3,
        crest(112, 152, 0.94)
      ) +
      vine(
        [
          [36, 46, 6],
          [130, 40, 7],
          [240, 54, 5]
        ],
        WD,
        { grain: 1, w: 4.6 }
      ) +
      vine(
        [
          [60, 516, 12],
          [56, 380, 11.4],
          [52, 190, 10.4],
          [50, 26, 9]
        ],
        WD,
        { grain: 2, w: 5.4, moon: 5, warm: 4, fine: 1, root: 1 }
      ) +
      piece(
        [
          [40, 32, 1],
          [34, 14, 1],
          [44, 20, 1],
          [50, 3, 1],
          [56, 18, 1],
          [66, 8, 1],
          [60, 34, 1]
        ],
        { ...WD, c: BO.co },
        { w: 4, moon: 3, warm: 2, as: 'wood' }
      ) +
      cord(
        [
          [36, 54],
          [52, 46],
          [68, 54],
          [60, 64],
          [42, 62]
        ],
        6,
        BO,
        { w: 3.6 }
      ) +
      metal(
        [
          [44, 300, 1],
          [68, 300, 1],
          [68, 318, 1],
          [44, 318, 1]
        ],
        GW,
        { w: 4, moon: 3, warm: 3, streak: 0 }
      ) +
      barnacles([
        [56, 456, 16],
        [68, 478, 13],
        [48, 482, 12],
        [62, 432, 9]
      ])
    );
  };

  // ---------- the anchor: a ring, a stock of wood, a shank, two arms with their flukes; what grew on it
  const anchor = () => {
    const arm = s => {
      const X = x => 150 + s * x;
      return (
        metal(
          [
            [X(-6), 372, 1],
            [X(50), 352],
            [X(92), 306],
            [X(108), 262, 1],
            [X(128), 270, 1],
            [X(116), 332],
            [X(70), 392],
            [X(0), 414, 1]
          ],
          RU,
          { w: 6, moon: 6, warm: 6 }
        ) +
        metal(
          [
            [X(134), 214, 1],
            [X(144), 268],
            [X(128), 306, 1],
            [X(98), 290],
            [X(66), 278, 1],
            [X(100), 246]
          ],
          RU,
          { w: 5.4, moon: 5, warm: 5 }
        )
      );
    };
    return (
      arm(-1) +
      arm(1) +
      metal(
        [
          [138, 74, 1],
          [162, 74, 1],
          [168, 230],
          [176, 392, 1],
          [150, 412, 1],
          [124, 392, 1],
          [132, 230]
        ],
        RU,
        { w: 6, moon: 7, warm: 7 }
      ) +
      vine(
        [
          [28, 98, 9],
          [90, 92, 14],
          [150, 92, 17],
          [212, 92, 14],
          [272, 98, 9]
        ],
        WD,
        { grain: 3, w: 5.4, moon: 5, warm: 5, fine: 1 }
      ) +
      [104, 196].map(x => metal(oval(x, 93, 7, 18), GW, { w: 4, moon: 3, warm: 3, streak: 0 })).join('') +
      // the ring: a band bent round, the shank through it
      piece({ P: [...oval(150, 42, 34, 34, 0, 16), ...oval(150, 42, 19, 19, 0, 16).reverse()], open: Array(32).fill(false) }, RU, {
        as: 'metal',
        w: 0,
        moon: 0,
        warm: 0,
        over:
          [
            [34, 5.4],
            [19, 4]
          ]
            .map(([q, w]) => F(ribbon([...Array(34)].map((_, i) => [150 + Math.cos(i / 5) * q, 42 + Math.sin(i / 5) * q, w])), RU.t))
            .join('') +
          F(
            ribbon(
              [...Array(9)].map((_, i) => {
                const t = PI * (0.9 + i * 0.09);
                return [150 + Math.cos(t) * 26, 42 + Math.sin(t) * 26, 3.4 * Math.sin((PI * i) / 8)];
              })
            ),
            RU.cl
          )
      }) +
      cord(
        [
          [132, 140],
          [150, 150],
          [170, 142]
        ],
        8,
        BO,
        { w: 4 }
      ) +
      weed(
        [
          [140, 146, 9],
          [116, 200, 11],
          [128, 254, 10],
          [104, 312, 1]
        ],
        {}
      ) +
      barnacles([
        [166, 330, 20],
        [150, 356, 16],
        [178, 356, 13],
        [160, 300, 11],
        [66, 356, 15],
        [48, 336, 11],
        [236, 344, 12]
      ]) +
      coral(236, 330, -0.9, 30, 3, { seed: 3, w: 6 })
    );
  };

  // ---------- a crest of the tide: deep green, three tongues of water, foam that hangs from its lip like fingers
  const wave = () => {
    const W = MAT.WA,
      foam = MAT.FO.c,
      dim = MAT.FO.co;
    const O = [
      [440, 296, 3],
      [6, 296, 3],
      [40, 262],
      [70, 210],
      [66, 150],
      [36, 120],
      [10, 126, 1],
      [22, 78],
      [78, 32],
      [156, 14],
      [240, 40],
      [306, 104],
      [360, 190],
      [404, 250]
    ];
    const r = rnd(5);
    const lip = line([
      [14, 122],
      [34, 72],
      [90, 34],
      [160, 22],
      [236, 46]
    ]);
    const drops = [...Array(13)].map((_, i) => {
      const q = lip[Math.round((i / 12) * (lip.length - 1))],
        z = 9 + r() * 8 - i * 0.3;
      return [q[0] - 2 + r() * 4, q[1] + 6 + r() * 6, z];
    });
    return piece(O, W, {
      as: 'water',
      w: 5.4,
      moon: 6,
      warm: 0,
      lit: [
        [
          [60, 60, 1],
          [150, 20, 1],
          [240, 50],
          [320, 150],
          [400, 270, 1],
          [330, 220],
          [240, 120],
          [150, 72]
        ]
      ],
      shade: [
        [
          [70, 130, 1],
          [120, 120],
          [150, 170],
          [140, 240],
          [90, 300, 1],
          [30, 300, 1],
          [74, 220]
        ]
      ],
      deep: [
        [
          [52, 118, 1],
          [96, 110],
          [112, 160],
          [100, 214],
          [70, 260, 1],
          [82, 200],
          [74, 150]
        ]
      ],
      over:
        F(
          [
            [
              [110, 96, 2],
              [180, 100, 6],
              [240, 160, 6],
              [290, 292, 2]
            ],
            [
              [120, 128, 2],
              [176, 142, 5],
              [212, 200, 5],
              [224, 294, 2]
            ],
            [
              [160, 60, 2],
              [240, 90, 5],
              [310, 180, 5],
              [370, 290, 2]
            ]
          ]
            .map(L => ribbon(line(L)))
            .join(''),
          W.cl,
          0.5
        ) +
        F(drops.map(q => flat(oval(q[0] + 4, q[1] + 8, q[2] * 1.05, q[2] * 1.2, 0, 8))).join(''), dim) +
        F(drops.map(q => flat(oval(q[0], q[1], q[2], q[2], 0, 8))).join(''), foam) +
        F(
          [
            [60, 284, 26, 12],
            [110, 290, 34, 12],
            [180, 292, 40, 10],
            [260, 292, 40, 9],
            [330, 292, 36, 8]
          ]
            .map(q => flat(oval(...q, 0, 9)))
            .join(''),
          foam,
          0.9
        ),
      under: F(
        [
          [
            [18, 124, 8],
            [8, 142, 6],
            [10, 160, 1]
          ],
          [
            [30, 122, 8],
            [26, 146, 6],
            [32, 166, 1]
          ],
          [
            [46, 122, 7],
            [50, 144, 5],
            [48, 158, 1]
          ]
        ]
          .map(L => ribbon(line(L)))
          .join(''),
        foam
      )
    });
  };

  // ---------- what flies off when it breaks: two rows of boards torn out, a splinter of shell
  const shard = () =>
    K.panel((u, v) => [mix(12, 138, v) + 8 * u, mix(18, 92, u) + 10 * Math.sin(PI * v) - 8 * v], [VE, SE], {
      cords: 8,
      seed: 71,
      broken: [
        [0, 0.6, 0.86],
        [1, 0.1, 0.3]
      ],
      piece: { w: 5 }
    });
  const shardShell = () =>
    piece(
      [
        [10, 70, 1],
        [34, 26, 1],
        [70, 30],
        [112, 8, 1],
        [104, 44, 1],
        [88, 60, 1],
        [92, 84, 1],
        [58, 78, 1],
        [40, 92, 1]
      ],
      SH,
      {
        as: 'shell',
        w: 5.4,
        moon: 5,
        warm: 5,
        lit: [
          [
            [10, 60, 1],
            [40, 20, 1],
            [80, 24, 1],
            [60, 50],
            [20, 70, 1]
          ]
        ],
        shade: [
          [
            [90, 30, 1],
            [70, 66],
            [40, 94, 1],
            [110, 100, 1],
            [120, 20, 1]
          ]
        ],
        over: grains(
          [
            [44, 44, 5],
            [60, 40, 4.4],
            [76, 38, 5],
            [54, 58, 4]
          ],
          SH
        )
      }
    );
  const fan = () => K.fan.open((r, a) => [150 + Math.sin(a) * r, 196 - Math.cos(a) * r], { r: 178, spread: 0.84 });
  const box = (w, h, svg) => ({ w, h, svg });
  const extra = () => ({
    claw: alone(30, 486, 374, 224, 0.62),
    clawShut: alone(0, 486, 230, 80, 0.62),
    banner: box(270, 520, banner()),
    anchor: box(300, 424, anchor()),
    fan: box(300, 222, fan()),
    wave: box(450, 300, wave()),
    shard: box(158, 112, shard()),
    shardShell: box(124, 100, shardShell())
  });
  const chain = () => ({
    link: box(56, 36, link(28, 18, 0, 46, 26, RU, 1)),
    side: box(56, 24, link(28, 12, 0, 46, 26, RU, 0)),
    weight: {
      ...box(64, 64, link(32, 32, 0, 54, 44, RU, 1)),
      x: -10,
      y: -32
    }
  });
  return { weapon, extra, chain };
};
