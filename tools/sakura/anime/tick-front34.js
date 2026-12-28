// Tick (時), the clockmaker dandy of a liquid crystal screen, seen from the front three quarters, looking left. One flat ink, no line,
// no shade: segments with a thin empty slit between them (tick-kit.js). What he holds and throws: tick-props.js.
//   parts(hour): { piece: svg, defs }; extra(hour): { name: { w, h, x, y, svg } }; RIG: see BRIEF-COMBATTANTS.md.
// At every joint, the piece further from the body starts with a disc round the joint, and the one it hangs from ends with a hollow
// round the same point, GAP wider: the slit between them stays the same whatever the angle.
const K = require('./tick-kit.js'), { lcd, limb, disc, arc, cap, blade, wheel, turn, tr, mul, ro, on, lerp, GAP } = K;
const J = {
  waist: [558, 784], chest: [556, 716], neck: [554, 566], hat: [556, 362],
  L: [[519, 904], [480, 1166], [486, 1428]], R: [[593, 906], [604, 1168], [662, 1428]], sole: { L: [86, 34, 52], R: [86, 34, 52] },
  sword: [[446, 652], [394, 830], [326, 996]], near: [[668, 648], [722, 822], [698, 1002]],
};
const PALM = 58, handAt = ([, e, w]) => mul(limb(e, w), tr(Math.hypot(w[0] - e[0], w[1] - e[1]), 0)), HS = handAt(J.sword), HN = handAt(J.near);
J.grip = on(HS, [PALM, 2]); J.gripN = on(HN, [PALM, 2]);
// what he holds goes across the hand, at 75 degrees from the forearm, on the thumb's side
J.angle = Math.atan2(J.sword[2][1] - J.sword[1][1], J.sword[2][0] - J.sword[1][0]) + 75 * Math.PI / 180 - K.TAU;
const chains = {
  tailA: { on: 'HIPS', pts: [[656, 852], [748, 940], [850, 1026], [980, 1112]], k: .42 },
  tailB: { on: 'HIPS', pts: [[626, 872], [690, 984], [752, 1106], [830, 1240]], k: .36 },
};
const P = {}, add = (b, p, more) => { P[p.name] = { b, p, ...more }; return p; };

// ---------- the hat: worn forward, its crown bent back; the ribbon is empty, a clock's hand is stuck in it for a feather
{ const M = mul(tr(556, 358), ro(-11 * Math.PI / 180)), bend = d => K.flat(d).map(L => Object.assign(L.map(([x, y]) => { const t = Math.max(0, -y / 230); return [x + 40 * t * t, y * (1 - .1 * t)]; }), { closed: true }));
  const crown = bend('M-90 -6 C-84 -70 -88 -150 -120 -214 C-82 -234 82 -234 120 -214 C88 -150 84 -70 90 -6 C60 8 -60 8 -90 -6Z');
  const feather = blade('M58 -36 C104 -62 146 -104 196 -176', [5, 5, 4, 1.2]), eye = [150, -112];
  add('HAT', lcd('hat').at(M).ink(crown).wipe(bend('M-110 -50 C-60 -36 60 -36 110 -50 L110 -20 C60 -6 -60 -6 -110 -20Z'))
    .slit(blade('M58 -36 C104 -62 146 -104 196 -176', [11, 11, 11, 8]), 1).wipe(blade('M58 -36 C104 -62 146 -104 196 -176', [11, 11, 11, 8])).wipe(disc(58, -34, 31))
    .slit(bend('M-58 -76 C-56 -112 -62 -150 -78 -182').map(L => [...L]), 7));
  add('HAT', lcd('feather').at(M).ink(feather).ink(disc(...eye, 17)).wipe(disc(...eye, 8.5)).ink(wheel(58, -34, 19, 25, 9, .2)).wipe(disc(58, -34, 8)));
  add('HAT', lcd('brim').at(M).ink('M-172 -30 C-152 -6 -96 14 0 14 C96 14 152 -6 172 -30 C179 -36 187 -27 180 -16 C152 24 86 42 0 42 C-86 42 -152 24 -180 -16 C-187 -27 -179 -36 -172 -30Z')); }

// ---------- the faces
const BRIM = K.each(K.flat('M-172 -30 C-152 -6 -96 14 0 14 C96 14 152 -6 172 -30 C179 -36 187 -27 180 -16 C152 24 86 42 0 42 C-86 42 -152 24 -180 -16 C-187 -27 -179 -36 -172 -30Z'), mul(tr(556, 358), ro(-11 * Math.PI / 180)));
const HAIR = 'M616 408 L654 400 C662 436 660 464 649 488 C666 495 682 491 696 478 C693 503 674 520 646 520 C657 532 674 535 692 527 C674 552 638 558 616 540 C607 520 613 470 616 408Z';
const rimmed = L => Object.assign([...L], { closed: true });
const face = (name, { chin = 0, stache, eye, glass, mouth, more }) => { const c = chin, p = lcd(name).at(tr(0, -24));
  p.ink(`M462 400 L458 434 C458 442 464 448 465 455 C458 470 428 482 408 502 C401 511 406 520 418 518 C426 522 440 514 458 520 C450 534 455 546 459 ${558 + c * .4} C455 ${576 + c} 446 ${594 + c} 436 ${612 + c} C434 ${622 + c} 440 ${626 + c} 450 ${626 + c} C504 ${628 + c * .9} 554 ${616 + c * .7} 592 ${592 + c * .4} C612 ${576 + c * .2} 624 552 630 520 L640 400Z`);
  p.inlay(HAIR); eye(p); glass(p); if (mouth) mouth(p); for (const s of stache) p.inlay(s, GAP + .5); if (more) more(p);
  p.slit(K.flat(BRIM).map(rimmed), 2 * GAP + 2, tr(0, 0)).wipe(BRIM, tr(0, 0)).wipe('M380 280 L720 280 L720 356 L380 424Z'); add('HEAD', p); return p; };
const FRONT = 'M472 526 C448 528 426 540 404 546 C376 552 352 534 344 494 C342 485 330 486 330 497 C330 538 352 570 390 570 C424 570 450 554 474 548Z', REAR = 'M476 526 C502 526 518 540 542 546 C568 551 588 538 598 512 C602 503 612 507 610 518 C605 550 578 570 544 569 C514 568 496 554 476 548Z';
const GLASS = [566, 480], rim = (p, a = 40, b = 174) => p.slit(arc(...GLASS, 39, a, b), 5.5);
face('head', { stache: [FRONT, REAR],
  eye: p => p.wipe('M472 484 L526 462 C532 484 500 504 472 484Z').ink(disc(497, 480, 8.5)),
  glass: p => { rim(p); p.wipe(disc(...GLASS, 30)).ink('M526 446 L602 446 L602 463 L526 481Z').ink(disc(554, 484, 10.5)); },
  mouth: p => p.wipe('M486 582 C512 590 546 584 574 566 C566 592 542 606 516 606 C500 604 490 596 486 582Z').draw('M510 584 L508 610', 4).draw('M530 582 L531 610', 4).draw('M550 575 L554 604', 4) });
// a great laugh: the jaw drops, one eye shut, the other wide open behind its glass
face('headShout', { chin: 32, stache: ['M472 520 C446 520 428 524 408 522 C382 518 366 494 372 458 C373 449 361 448 358 458 C346 500 364 540 402 547 C432 552 452 546 474 542Z', 'M476 520 C502 520 520 532 542 535 C570 538 590 522 598 494 C601 485 612 488 611 499 C608 534 582 560 546 560 C516 560 496 548 476 542Z'],
  eye: p => p.slit('M474 490 C480 464 508 456 522 476', 8),
  glass: p => { rim(p); p.wipe(disc(...GLASS, 31)).ink(disc(558, 482, 7.5)); },
  mouth: p => p.wipe('M478 566 C512 580 556 576 590 548 C596 592 564 628 520 630 C492 628 474 602 478 566Z').ink('M474 591 C512 605 556 598 598 568 C592 588 562 611 520 613 C498 613 480 605 474 591Z').all([[499, 566, 494, 630], [521, 570, 519, 636], [543, 568, 544, 632], [566, 560, 570, 620]], (q, [a, b, c, d]) => q.draw([[a, b], [c, d]], 4.5)) });
// hit: crosses for eyes, the glass has jumped out, the moustache is undone
const cross = (p, x, y, r, w) => p.slit([[x - r, y - r], [x + r, y + r]], w).slit([[x + r, y - r], [x - r, y + r]], w);
face('headHurt', { chin: 22, stache: ['M472 526 C446 526 424 540 404 562 C392 576 376 582 356 574 C348 571 342 581 350 587 C378 606 404 602 422 584 C438 566 456 554 474 548Z', 'M476 526 C502 528 518 540 534 554 C552 568 572 570 588 556 C595 550 604 558 598 567 C580 594 548 596 524 578 C508 566 494 554 476 548Z'],
  eye: p => cross(p, 498, 480, 13, 7.5), glass: p => cross(p, 566, 480, 18, 8.5),
  mouth: p => p.slit('M476 596 L492 608 L508 596 L525 610 L542 600 L558 610 L574 598', 7),
  more: p => p.ink(disc(392, 462, 28)).wipe(disc(392, 462, 20)).draw([[382, 472], [402, 452]], 5) });
face('headClosed', { stache: ['M472 526 C448 528 426 542 404 552 C380 560 358 552 344 530 C338 522 328 528 332 538 C342 566 366 580 394 576 C424 570 450 556 474 548Z', 'M476 526 C502 526 518 542 542 550 C564 556 582 550 596 534 C602 527 611 533 607 542 C596 566 570 578 544 573 C514 568 496 556 476 548Z'],
  eye: p => p.slit('M474 480 C484 496 510 492 524 474', 7), glass: p => { rim(p, 20, 172); p.slit(arc(570, 470, 25, 22, 158), 7.5); }, mouth: p => p.slit('M508 594 C528 598 546 594 562 584', 6.5) });

// ---------- the coat: collar, bow tie (an hourglass), an empty shirt front with its studs, peaked lapels, a gear at the buttonhole
const shut = L => Object.assign([...L], { closed: true });
{ const p = lcd('chest').ink(`M500 620 C474 622 456 640 448 664 C442 696 462 726 501 745 L${arc(556, 716, 62, 152, 28).map(q => q.join(' ')).join('L')} C666 728 692 690 692 652 C690 620 650 606 606 604Z`);
  p.wipe('M488 652 L586 644 C584 688 560 734 528 770 C506 736 490 702 488 652Z').ink(disc(527, 718, 5)).ink(disc(526, 744, 4.5));
  p.slit('M600 652 C612 672 622 688 628 704 L604 704 L534 776', GAP);
  p.inlay('M494 624 C530 626 580 608 624 580 C634 592 640 606 640 618 C604 642 556 654 500 654 C492 644 492 634 494 624Z');
  p.inlay('M521 646 C506 640 492 632 480 620 C470 646 470 680 480 706 C492 692 506 684 521 678Z').inlay('M537 646 C554 640 574 628 588 614 C602 642 602 680 590 708 C574 694 554 684 537 678Z').inlay('M519 644 L539 644 L539 680 L519 680Z');
  p.wipe(disc(...J.sword[0], 40)).wipe(disc(...J.near[0], 46)); add('CHEST', p); }
// the waistcoat and the hips: bowls fitting into one another
add('BELLY', lcd('belly').ink(disc(...J.waist, 58)).wipe(disc(...J.chest, 68)).wipe(disc(530, 812, 5)).slit('M546 818 C566 824 590 816 602 794', 4));
add('HIPS', lcd('hips').ink('M494 800 C490 834 478 860 466 884 L556 896 L626 884 L648 850 C638 834 630 818 622 800Z').wipe(disc(...J.waist, 64)).wipe(disc(...J.L[0], 41)).wipe(disc(...J.R[0], 39)).wipe(disc(...chains.tailA.pts[0], 34)).wipe(disc(...chains.tailB.pts[0], 32)));

// ---------- legs: trousers with a braid down the seam, gaiters with their buttons, pointed shoes
const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
for (const [k, r] of [['L', 35], ['R', 33]]) { const [h, n, a] = J[k], l = len(h, n), s = len(n, a);
  add(k + '1', lcd('thigh' + k).at(limb(h, n)).ink(disc(0, 0, r)).ink(`M0 ${r} C70 ${r + 6} 160 34 ${l} 22 L${l} -21 C170 -28 90 -44 0 ${-r}Z`).wipe(disc(l, 0, 24 + GAP)).slit(`M40 -14 C110 -14 170 -9 ${l - 46} -5`, 5));
  add(k + '2', lcd('shin' + k).at(limb(n, a)).ink(disc(0, 0, 24)).ink(`M0 24 C50 26 110 18 172 25 L172 -27 C120 -20 60 -36 0 -24Z`).ink(`M178 17 C210 14 236 16 ${s} 30 L${s} -26 C236 -20 210 -17 178 -20Z`).slit('M175 38 L175 -40', GAP).slit('M36 -9 C80 -12 120 -8 154 -4', 5).wipe(disc(s, 0, 23 + GAP)).all([192, 209, 226], (p, q) => p.wipe(disc(q, -7 , 4)))); }
for (const k of ['L', 'R']) { const [x, y] = J[k][2], M = tr(x, y);
  const top = (p, sole) => p.ink(disc(0, 0, 23)).ink(sole);
  add(k + 'F', top(lcd(k === 'L' ? 'footL' : 'footR').at(M), 'M-20 -12 C-36 10 -74 25 -112 27 C-130 28 -146 26 -155 21 C-161 19 -163 24 -159 29 C-148 44 -128 52 -106 52 L-30 52 C-22 46 -12 43 2 43 L4 52 L34 52 L33 26 C30 12 26 2 20 -10Z').slit('M-52 8 C-38 18 -30 32 -28 58', 5));
  add(k + 'F', top(lcd(k === 'L' ? 'footLToe' : 'footRToe').at(M), 'M-20 -12 C-34 6 -50 13 -66 11 C-90 6 -108 -8 -126 -28 C-131 -33 -138 -30 -136 -24 C-130 2 -112 34 -76 52 L-30 52 C-22 46 -12 43 2 43 L4 52 L34 52 L33 26 C30 12 26 2 20 -10Z').slit('M-46 6 C-38 18 -32 32 -30 58', 5)); }

// ---------- arms: a sleeve, a flared cuff, a band of shirt, and big gloves
const PW = { S: 34, N: 40 };
for (const k of ['S', 'N']) { const [a, e, w] = k === 'S' ? J.sword : J.near, l = len(a, e), s = len(e, w), r = PW[k];
  add(k + '1', lcd('upper' + k).at(limb(a, e)).ink(disc(0, 0, r)).ink(`M0 ${r} C60 ${r} 120 27 ${l} 21 L${l} -21 C120 -28 60 ${-r - 2} 0 ${-r}Z`).wipe(disc(l, 0, 22 + GAP)));
  add(k + '2', lcd('fore' + k).at(limb(e, w)).ink(disc(0, 0, 22)).ink('M0 22 C40 30 90 26 134 40 L134 -38 C90 -26 40 -26 0 -22Z').wipe(disc(114, -14, 5)).ink(`M140 33 L${s} 33 L${s} -31 L140 -31Z`).wipe(disc(s, 0, 25 + GAP))); }
// the gloves, in the frame of the arm: x+ to the fingers, y+ to the thumb. A closed hand is one shape, its fingers told by slits
const finger = (p, d, W, set) => { const L = K.flat(d)[0], e = L[L.length - 1], B = [blade(L, W), disc(...e, W[W.length - 1])]; if (set) for (const b of B) p.slit(rimmed(b), 2 * GAP); for (const b of B) p.ink(b); return p; };
const darts = p => { for (const [y, a, b] of [[15, 22, 44], [0, 26, 50], [-15, 22, 44]]) p.slit(`M${a} ${y * .8} L${b} ${y}`, 5); return p; };
const wrist = p => p.ink(disc(0, 0, 25));
const curled = (p, F) => { p.ink(`M0 25 C14 38 32 50 62 50 L${F[0][1] - 12} 50 L${F[F.length - 1][1] - 12} -48 L62 -49 C36 -52 16 -40 0 -25Z`); F.forEach(([y, x]) => p.ink(cap([60, y], [x - 12, y], 13.5, 13))); F.slice(1).forEach(([y, x], i) => { const m = (y + F[i][0]) / 2; p.slit(`M${Math.max(x, F[i][1]) + 6} ${m} L${66 + i * 2} ${m}`, 5.5); }); return p; };
const HANDS = {
  open: p => { wrist(p).ink('M0 25 C16 34 32 42 60 44 C78 46 90 42 94 34 L90 -38 C70 -48 34 -44 0 -25Z'); finger(p, 'M84 32 C112 38 136 50 160 68', [12.5, 11.5, 10, 6.5]); finger(p, 'M86 11 C120 12 150 18 180 30', [12.5, 12, 10.5, 6.5]); finger(p, 'M84 -11 C118 -14 146 -16 176 -12', [12, 11.5, 10, 6.5]); finger(p, 'M78 -31 C104 -38 126 -46 150 -50', [11, 10.5, 9, 6]);
    for (const [a, b] of [[25, 126], [2, 126], [-23, 116]]) p.slit(`M${b} ${a * 1.12} L82 ${a * .9}`, 5); finger(p, 'M26 40 C44 58 60 78 68 106', [13, 13, 11, 6.5], 1); darts(p); },
  fist: p => { curled(wrist(p), [[36, 112], [12, 118], [-12, 115], [-35, 106]]); finger(p, 'M22 44 C36 54 52 60 72 55', [13, 13.5, 13, 11.5], 1); darts(p); },
  grip: p => { curled(wrist(p), [[36, 106], [12, 115], [-12, 115], [-35, 109]]); finger(p, 'M20 42 C34 58 52 68 78 66', [13, 13.5, 12.5, 10.5], 1); darts(p); },
  point: p => { curled(wrist(p), [[34, 100], [12, 108], [-12, 105], [-35, 98]]); finger(p, 'M60 35 C100 36 140 40 182 50', [13, 12.5, 11, 6.5]); p.slit('M112 23 L68 23', 5.5); finger(p, 'M22 44 C38 56 58 66 80 78', [13, 13, 11.5, 8], 1); darts(p); },
};
for (const [k, M] of [['S', HS], ['N', HN]]) for (const h in HANDS) { const p = lcd('hand' + k + h[0].toUpperCase() + h.slice(1)).at(M); HANDS[h](p); add(k + 'H', p); }

// ---------- the tails of the coat: a clock's two hands, three stiff links each
for (const [n, W] of [['tailA', [28, 32, 25]], ['tailB', [26, 30, 23]]]) { const c = chains[n].pts; for (let i = 0; i < 3; i++) { const p = lcd(n + (i + 1)), l = len(c[i], c[i + 1]), w = W[i], v = W[i + 1]; p.at(limb(c[i], c[i + 1])).ink(disc(0, 0, w));
    if (i < 2) p.ink(`M0 ${w} C${l * .4} ${w + 5} ${l * .7} ${v + 2} ${l} ${v} L${l} ${-v} C${l * .7} ${-v - 2} ${l * .4} ${-w - 5} 0 ${-w}Z`).wipe(disc(l, 0, v + GAP));
    else p.ink(`M0 ${w} C40 ${w} 64 8 ${l * .54} 7 L${l} 0 L${l * .54} -7 C64 -8 40 ${-w} 0 ${-w}Z`).ink(disc(l * .54, 0, 18)).wipe(disc(l * .54, 0, 9.5));
    P[p.name] = { p, chain: n, link: i }; } }

// ---------- in his back: a wheel, and the key that winds him up, turning (three pictures of it)
{ const M = mul(tr(676, 716), ro(-24 * Math.PI / 180));
  [1, .56, .1].forEach((q, i) => { const p = lcd('wind' + i).at(M).ink('M0 -8 L108 -8 L108 8 L0 8Z').ink(cap([102, -13], [102, 13], 6)).ink(wheel(50, 0, 28, 37, 10, .1)).slit(rimmed(disc(50, 0, 17)), 5), Y = v => v * q;
    if (i < 2) p.ink(disc(156, Y(-68), 49, 49 * q)).ink(disc(156, Y(68), 49, 49 * q)).ink('M114 -9 L140 -9 L140 9 L114 9Z').ink(`M107 ${Y(-68)} C108 ${Y(-40)} 126 ${Y(-30)} 126 0 C126 ${Y(30)} 108 ${Y(40)} 107 ${Y(68)} L205 ${Y(68)} C204 ${Y(40)} 186 ${Y(30)} 186 0 C186 ${Y(-30)} 204 ${Y(-40)} 205 ${Y(-68)}Z`).wipe(disc(156, Y(-70), 25, 26 * q)).wipe(disc(156, Y(70), 25, 26 * q)); else p.ink(cap([126, 0], [194, 0], 12, 12));
    add('CHEST', p); });
  // off: the key has jumped out (he lies on his back)
  add('CHEST', lcd('windOff').at(M).ink('M0 -12 L30 -12 L30 12 L0 12Z')); }

// what he holds: swaps.prop; where each thing strikes, in its own frame: RIG.tips
const THINGS = require('./tick-props.js'); THINGS.props(add);
const cased = w => w[0].toUpperCase() + w.slice(1), hands = k => Object.keys(HANDS).map(h => 'hand' + k + cased(h)), FACES = { calm: 'head', shout: 'headShout', hurt: 'headHurt', closed: 'headClosed' };
const leg = k => ['thigh' + k, 'shin' + k, 'foot' + k, `foot${k}Toe`], S = ['upperS', 'foreS', ...Object.values(THINGS.SWAP), ...hands('S')], N = ['upperN', 'foreN', ...hands('N')], TAILS = ['tailB3', 'tailB2', 'tailB1', 'tailA3', 'tailA2', 'tailA1'], KEY = ['wind0', 'wind1', 'wind2', 'windOff'], TRUNK = ['hips', 'belly', 'chest'], HEAD = [...Object.values(FACES), 'hat', 'feather', 'brim'];
const RIG = { joints: J, pieces: {}, chains, tips: THINGS.TIPS, swaps: { face: FACES, handS: {}, handN: {}, footL: { flat: 'footL', toe: 'footLToe' }, footR: { flat: 'footR', toe: 'footRToe' }, wind: { a: 'wind0', b: 'wind1', c: 'wind2', off: 'windOff' }, prop: THINGS.SWAP },
  // main: the back arm behind the body, the front one before it. front: both before. up: the front arm before the coat but behind the head (arms raised). back: both behind
order: { main: [...TAILS, ...KEY, ...N, ...leg('R'), ...leg('L'), ...TRUNK, ...HEAD, ...S], front: [...TAILS, ...KEY, ...leg('R'), ...leg('L'), ...TRUNK, ...HEAD, ...N, ...S], up: [...TAILS, ...KEY, ...N, ...leg('R'), ...leg('L'), ...TRUNK, ...S, ...HEAD], back: [...TAILS, ...KEY, ...N, ...S, ...leg('R'), ...leg('L'), ...TRUNK, ...HEAD] } };
for (const k of ['S', 'N']) for (const h in HANDS) RIG.swaps['hand' + k][h] = 'hand' + k + cased(h);
for (const n in P) { const { p, b, chain, link } = P[n]; RIG.pieces[n] = chain ? { rect: p.rect(), chain, link } : { rect: p.rect(), b }; }
const parts = hour => ({ ...Object.fromEntries(Object.entries(P).map(([n, q]) => [n, q.p.svg(hour)])), defs: hour === 'mask' ? K.RIM : hour === 'lcd' ? K.LCD : K.ETCH });
// hour: how the game wants his pictures
module.exports = { RIG, parts, extra: THINGS.extra, hour: 'lcd' };
