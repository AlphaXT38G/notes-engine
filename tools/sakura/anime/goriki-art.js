// Goriki in his own art: a float of the Nebuta festival of Aomori, paper over wires, lit from inside (goriki-art-kit.js). The same
// pieces, joints and rectangles as goriki-front34.js, whose outlines goriki-art-forms.js reads: goriki-art-body.js (flesh, cloth of
// the legs), -head.js (the mask, the mane), -hands.js (hands, feet), -gear.js (ropes, tiger, armour, irons, club).
const { RIG } = require('./goriki-front34.js'), J = RIG.joints;
const A = require('./goriki-art-kit.js'), B = require('./goriki-art-body.js'), H = require('./goriki-art-head.js'), M = require('./goriki-art-hands.js'), G = require('./goriki-art-gear.js'), { frame } = require('./goriki-hands.js');
const pts = n => RIG.chains[n].pts;
const parts = () => { const p = {}, s = B.arm(J, 0), n = B.arm(J, 1), l = B.leg(J.L, 'L'), r = B.leg(J.R, 'R'), fs = frame(J.grip, J.angle), fn = frame(J.gripN, J.angle);
  p.chest = B.chest(); p.belly = B.belly(); p.upperS = s.upper; p.upperN = n.upper; p.foreS = s.fore + G.iron('foreS', A.limb(J.sword[1], J.sword[2])); p.foreN = n.fore + G.iron('foreN', A.limb(J.near[1], J.near[2])); p.thighL = l.thigh; p.thighR = r.thigh; p.shinL = l.shin; p.shinR = r.shin;
  for (const k of ['footL', 'footLToe']) p[k] = M.foot(k, J.L[2]); for (const k of ['footR', 'footRToe']) p[k] = M.foot(k, J.R[2]);
  p.handS = M.draw('handS', fs, 'fistIn'); p.handSOpen = M.draw('handSOpen', fs, 'openIn'); p.handN = M.draw('handN', fn, 'fistOut'); p.handNOpen = M.draw('handNOpen', fn, 'openOut'); p.handNRest = M.draw('handNRest', fn, 'rest');
  p.head = H.face('calm'); p.headShout = H.face('shout'); p.headHurt = H.face('hurt'); p.headClosed = H.face('closed'); p.horns = H.horns(); p.crest = H.crest();
  p.maneA = H.hair(pts('maneA'), { n: 4, w: 36, root: 29, tip: 50, seed: 5, long: .97 }); p.maneB = H.hair(pts('maneB'), { n: 4, w: 42, root: 40, tip: 62, seed: 9, long: .9 }); p.maneC = H.hair(pts('maneC'), { n: 5, w: 48, root: 52, tip: 84, seed: 14, long: .95 }); p.maneD = H.hair(pts('maneD'), { n: 4, w: 44, root: 44, tip: 66, seed: 21, long: .94 });
  p.maneN = H.hair(pts('maneN'), { n: 3, w: 31, root: 23, tip: 40, seed: 4 }); p.maneF = H.hair(pts('maneF'), { n: 3, w: 26, root: 16, tip: 32, seed: 8, long: .84 }); p.beard = H.hair(pts('beard'), { n: 4, w: 25, root: 46, tip: 28, seed: 12, step: 40, long: .92 });
  p.belt = G.belt(); p.knot = G.knot(); p.rope = G.ropeEnd('rope'); p.cord = G.ropeEnd('cord'); for (const k of ['bellA', 'bellB', 'bellC']) p[k] = G.bell(k); for (const k of ['pelt', 'peltL', 'peltM', 'peltR', 'peltB']) p[k] = G.pelt(k); p.tail = G.tail();
  p.cap = G.cap(A.limb(J.near[0], J.near[1])); p.sode = G.sode(A.limb([846, 214], [936, 460])); p.linkS = G.links(pts('linkS')); p.linkN = G.links(pts('linkN'));
  for (const k in p) p[k] = A.paper(p[k]);
  p.defs = A.DEFS; return p; };
module.exports = { RIG, parts, weapon: G.weapon };
