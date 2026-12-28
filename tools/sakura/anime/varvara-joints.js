// Where Varvara bends, and the shape she was given on the lathe. The ground is at 1480; the top of her head 1330 units above it.
// L: her right leg (far, in front), R: her left one (near, behind); sword: her right arm (far), near: her left one.
const J = {
  waist: [552, 712],
  chest: [552, 648],
  neck: [552, 398],
  hat: [552, 262],
  L: [
    [520, 806],
    [492, 1096],
    [478, 1362]
  ],
  R: [
    [590, 808],
    [610, 1098],
    [634, 1362]
  ],
  sword: [
    [428, 498],
    [350, 692],
    [286, 884]
  ],
  near: [
    [674, 502],
    [766, 692],
    [756, 898]
  ]
};
// her axis, and the outlines of what turns round it: [height, half width]. Head and shoulders are one curve
const AXIS = 552,
  TURN = {
    head: [
      [150, 1],
      [151.5, 18],
      [156, 34],
      [167, 53],
      [184, 70],
      [208, 85],
      [242, 97],
      [282, 101],
      [320, 98],
      [354, 90],
      [384, 82],
      [410, 80]
    ],
    chest: [
      [334, 48],
      [354, 68],
      [388, 78],
      [408, 80],
      [428, 87],
      [450, 103],
      [478, 127],
      [506, 144],
      [538, 149],
      [574, 140],
      [612, 117],
      [646, 88],
      [670, 72]
    ],
    belly: [
      [600, 48],
      [630, 60],
      [660, 63],
      [688, 57],
      [712, 60],
      [742, 70],
      [780, 70],
      [806, 50]
    ],
    ring1: [
      [716, 82],
      [748, 106],
      [800, 132],
      [860, 153],
      [912, 162],
      [962, 157],
      [984, 142]
    ],
    ring2: [
      [890, 172],
      [932, 202],
      [1000, 232],
      [1072, 252],
      [1124, 257],
      [1172, 250],
      [1196, 232]
    ],
    ring3: [
      [1096, 267],
      [1140, 296],
      [1206, 324],
      [1264, 344],
      [1306, 360],
      [1334, 376]
    ]
  },
  // the skirt hangs from the hips as three stiff links: each ring turns on the top of its own
  SKIRT = [
    [552, 724],
    [552, 896],
    [552, 1102],
    [552, 1330]
  ],
  SOLE = [26, 24, 118]; // she stands on the points of her feet: toe, heel, how low
module.exports = { J, AXIS, TURN, SKIRT, SOLE };
