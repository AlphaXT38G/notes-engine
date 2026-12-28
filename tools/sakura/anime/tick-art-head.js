// Tick in pixel art: the hat and the faces (the pixels of the faces are placed by hand).
const { bitmap, K, inv, ring, disc } = require('./tick-art-kit.js'), { mul, tr, ro, on } = K;
const RIG = require('./tick-front34.js').RIG, rect = n => RIG.pieces[n].rect, P = {};
// ---------- the hat, in its own frame: 0,0 the middle of the brim, y- to the top of the crown, which is bent back
const M = mul(tr(556, 358), ro(-11 * Math.PI / 180)), IM = inv(M);
const flatHat = (x, y) => { const [u, v] = on(IM, [x, y]); let t = Math.max(0, -v / 230); t = Math.max(0, -v / (1 - .1 * t) / 230); return [u - 40 * t * t, v / (1 - .1 * t)]; };
const half = v => { const t = -v / 214; return 88 - 14 * Math.sin(Math.min(1, t) * Math.PI) * .5 + 30 * t * t * t; };
{ const b = bitmap(rect('hat'));
  // silk: a hard streak of light on the side of the light, the shade, then the moon along the back
  b.area((x, y) => { const [u, v] = flatHat(x, y); return v > -214 - 10 * (1 - (u / 118) ** 2) && v < 6 && Math.abs(u) <= half(v); }, (x, y) => { const [u, v] = flatHat(x, y), s = u / half(v);
    if (v > -52 && v < -18) return s < -.8 ? 'q' : s < -.62 ? 'r' : s < -.36 ? 's' : s < .2 ? 'r' : 'q';
    if (v < -203) return s < -.6 ? 'b' : s < .1 ? 'd' : s < .5 ? 'c' : 'b';
    if (s < -.86) return 'b'; if (s < -.64) return 'c'; if (s < -.42) return 'd'; if (s < -.24) return 'c'; if (s < .2) return 'b'; if (s < .84) return 'a'; return v < -56 ? 'c' : 'b'; });
  P.hat = b.edge(); }
{ const b = bitmap(rect('brim')), top = u => -30 + 44 * (1 - (u / 172) ** 2) - (Math.abs(u) > 150 ? (Math.abs(u) - 150) * .35 : 0), low = u => top(u) + 9 + 21 * (1 - (u / 184) ** 2);
  b.area((x, y) => { const [u, v] = on(IM, [x, y]); return Math.abs(u) < 178 && v > top(u) - 2 && v < low(u) + 2; }, (x, y) => { const [u, v] = on(IM, [x, y]), t = (v - top(u)) / (low(u) - top(u)); return t < .42 ? (u < 20 ? 'd' : u < 110 ? 'c' : 'd') : t < .75 ? (u < 60 ? 'c' : 'b') : 'a'; });
  P.brim = b.edge(); }
// a clock's hand for a feather, a gear to hold it
P.feather = bitmap(rect('feather')).map(57, 14, [
  '..............x.',
  '.............xwk',
  '.............xwk',
  '............xwk.',
  '............xwk.',
  '...........xwwk.',
  '..........xwkwvk',
  '..........xk.wvk',
  '..........xwwwvk',
  '.........xwvvvk.',
  '........xwvkkk..',
  '.......kxwk.....',
  '......kxwk......',
  '...ukuxwvk......',
  '..uxwwwwk.......',
  '.uxxwkwwvk......',
  '.kwwkkkwvk......',
  '.uxwwkwvvk......',
  '..kwwwvvk.......',
  '...kvkvk........',
]);
// ---------- the faces. 32 is the column of the tip of his moustache
const face = (name, j, rows, i = 32) => { P[name] = bitmap(rect(name)).map(i, j, rows); };
face('head', 37, [
 '..............llllllllllllllkpppppk....',
 '..............llllllllllllllkpjjjpk....',
 '..............llllllllllllllkpjyjpk....',
 '.............kllllllllllllllkpjyjpk....',
 '.............kmmmmmllllllllllpjyjpk....',
 '.............lnnnmmmmmmxxwwmlpjyjpk....',
 '.............lnnmppppmxmmmmwmlpjyjpk...',
 '............lnppppppmxnnppppwmpjyjpk...',
 '...........lnoopikkimxpppiiivmpjyjpk...',
 '.p........lnooomhkkgmwikkiigvmpjyjpk...',
 'pyp......lnooonnmmmmnwikkiggvmpjjyjpkk.',
 'pyp.....lnoonnnnnnnnnnwhhggvmmppjjyyjpk',
 'pjyp....lmnnnmmlnnnnnnnvvvvmmpkpjjjjppk',
 '.pjjp....llmmlpppnnnnnnntttpypkppjjjpk.',
 '.pjjjp....pppjjpjyppnnnnttpyjpkpjjyyjpk',
 '..pjjyppppjyyjjpjjyyppnnnpyyjpkkpjjjpk.',
 '...pjjjyyyyjjjppjjjyyypppyyjppk.kpppk..',
 '....ppjjjjjjppnnpjjjjyyyyyjjpmk........',
 '......pppppp.lnnnppjjjjjjjppkmk........',
 '............lnnnmkppppppkkiikmk........',
 '............lnnnnkiihiihiiiklk.........',
 '...........lnnoonmkkiihiikkmlk.........',
 '...........lnooonnnmkkkkmmllk..........',
 '............llllllllllkkkkk............',
]);
face('headShout', 37, [
 '..............llllllllllllllkpppppk....',
 '..............llllllllllllllkpjjjpk....',
 '..............llllllllllllllkpjyjpk....',
 '.............kllllllllllllllkpjyjpk....',
 '.............kmmpppplllpppppmpjyjpk....',
 '.............lnpppppmmpxxwwpplpjyjpk...',
 '.............lnnnnnnmmxiiiiwmlpjyjpk...',
 '...pp.......lnnnpppnmxiiiiiiwmpjyjpk...',
 '..pyp......lnoonpnpnmxiiikkivmpjyjpk...',
 '..pyp.....lnoooponnpnwiiikkgvmpjyjpk...',
 '..pyjp...lnooonnnnnnnwhiiigghppjjyjpkk.',
 '..pjyjp.lnoonnnnnnnnnnwhhggvpyppjjyyjpk',
 '...pjyjplmnnnmmlnnnnnnnvvvvtpypkpjjjppk',
 '...pjjyyppllmlppppnnnnntttppyjpkpjjjpk.',
 '....pjjyyyppppjpyyypppnnppyyjjpkjjyyjpk',
 '.....pjjjyyyyjjpjjyyyyppyyyjjpk.kpjjpk.',
 '......ppjjjjjjpppjjjjyyyyjjjpmk..kppk..',
 '........ppppppnnnpppjjjjjppppmk........',
 '............lnnkkkkpppppkkkikmk........',
 '............lnnkiihiihiihiihkmk........',
 '............lnnkiihiihiihihkmlk........',
 '...........lnnnnkqqqqqqqqqqkmk.........',
 '...........lnnnnkqqssssssqkmlk.........',
 '...........lnnnnmkssttttskmlk..........',
 '..........lnnoonnmkihiihkmmlk..........',
 '..........lnooonnnmkkkkkmllk...........',
 '...........lllllllllllllkkk............',
]);
face('headHurt', 37, [
 '..............llllllllllllllkpppppk....',
 '..............llllllllllllllkpjjjpk....',
 '..............llllllllllllllkpjyjpk....',
 '....uuuu.....kllllllllllllllkpjyjpk....',
 '...uxxwwu....kmmmmmllllllllllpjyjpk....',
 '..uxgeegwu...lnnmmmmmmmmmmmmlpjyjpk....',
 '..uxeeggwu...lnpnnnpnnpmmmpmmlpjyjpk...',
 '..uwegghvu..lnnppnppnnppnppmmmpjyjpk...',
 '..uwgghhvu.lnoonpppnnnnpppnnmmpjyjpk...',
 '...uwvvvu.lnooonpppnnnnpppnnmmpjyjpk...',
 '....uuuu.lnooonppnppnnppnppmmmpjjyjpkk.',
 '........lnoonnnpnnnpnnpnnnpmmmppjjyyjpk',
 '........lmnnnmmlnnnnnnnnnttttmkpjjjjppk',
 '.........llmmlpppnnnnnntttttmmkppjjjpk.',
 '...........pppyyjpyypnnnttmmmmkpjjyyjpk',
 '.........ppjyyyjpnpjyyppnnmmmmkkpjjjpk.',
 '.......ppjjyyjppnnnppjyyyppnnpk.kpppk..',
 '...ppppjjyyjjpplnnnnnpjjyyyppyp........',
 '..pyyyyyyyjppplnnnnnnmppjjjyyjp........',
 '..pjjjjjjppp.lnnnnmmmmmmppjjjpk........',
 '...pppppp....lnnnmkkmmkkmmpppk.........',
 '............lnnnnkiikkiikkmmlk.........',
 '............lnnnmkkhiikkiikmlk.........',
 '...........lnnonnmmkkmmkkmmlk..........',
 '...........lnooonnnnnmmmmllk...........',
 '............lllllllllllkkkk............',
]);
face('headClosed', 37, [
 '..............llllllllllllllkpppppk....',
 '..............llllllllllllllkpjjjpk....',
 '..............llllllllllllllkpjyjpk....',
 '.............kllllllllllllllkpjyjpk....',
 '.............kmmmmmllllllllllpjyjpk....',
 '.............lnnppppmmmxxwwmlpjyjpk....',
 '.............lnpnnnnmmxmmmmwmlpjyjpk...',
 '............lnnnmmmnmxmnnnnmwmpjyjpk...',
 '...........lnoonmmmmmxnmmmmnvmpjyjpk...',
 '..........lnooopmmmpnwpmmmmpvmpjyjpk...',
 '.........lnooonnpppnnwnppppnvmpjjyjpkk.',
 '........lnoonnnnnnnnnnwnnnnvmmppjjyyjpk',
 '.pp.....lmnnnmmlnnnnnnnvvvvmmmkpjjjjppk',
 'pyp......llmmlpppnnnnnnnttttmmkppjjjpk.',
 'pyjp......pppjjpjyppnnnntttppmkpjjyyjpk',
 'pjyjp...ppjyyjjpjjyyppnnnppyppkkpjjjpk.',
 '.pjyyppppyyyjjppjjjyyypppyyjpmk.kpppk..',
 '.ppjjyyyyyjjjppnpjjjjyyyyyjjpmk........',
 '...ppjjjjjppplnnnppjjjjjjjppmmk........',
 '.....ppppp..lnnnnmpppppppmkmmk.........',
 '............lnnnnnkmmmmmkkmmlk.........',
 '...........lnnoonnmkkkkkmmmlk..........',
 '...........lnooonnnnmllmmllk...........',
 '............llllllllllkkkk.............',
]);
module.exports = { P, M, face };
