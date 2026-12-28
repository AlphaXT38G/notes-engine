// Where Utsubo bends. The ground is at 1480; she stands 1450 high, the hinge of the lid at `hat`. L: her right leg (far, in front),
// R: her left one (near, behind); sword: her right arm (far), near: her left one.
const J = {
  // the head is drawn larger, then made SIZE times smaller about the neck (utsubo-front34.js)
  waist: [554, 700],
  chest: [552, 604],
  neck: [543, 398],
  hat: [604, 129],
  L: [
    [516, 806],
    [474, 1108],
    [458, 1404]
  ],
  R: [
    [598, 808],
    [622, 1110],
    [672, 1404]
  ],
  sword: [
    [464, 476],
    [394, 682],
    [322, 872]
  ],
  near: [
    [638, 480],
    [712, 684],
    [688, 886]
  ]
};
module.exports = { J, SIZE: 0.88 };
