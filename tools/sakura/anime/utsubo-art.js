// Utsubo in her own art: a botanical plate, engraved and washed with watercolour, cut out of its old paper. The same pieces as
// utsubo-front34.js, in the same rectangles, drawn by other pens: { parts, weapon, chain, extra }. See utsubo-art-kit.js for how.
const { draw } = require('./utsubo-front34.js'),
  A = require('./utsubo-art-kit.js'),
  T = require('./utsubo-things.js')(A);
// what is made of hairs and stalks keeps less paper around it
const FINE = /^mane/,
  over = (q, f) => ({ ...q, svg: f(q.svg) });
const P = Object.fromEntries(Object.entries(draw(A)).map(([n, s]) => [n, (FINE.test(n) ? A.fine : A.cut)(s)])),
  blade = over(T.weapon(), A.cut),
  c = T.chain();
// the links of the whip lie on one another: no paper between them
const chain = { link: over(c.link, A.flatPaper), side: over(c.side, A.flatPaper), weight: over(c.weight, A.fine) },
  things = Object.fromEntries(Object.entries(T.extra()).map(([n, q]) => [n, over(q, A.cut)]));
module.exports = { parts: () => ({ ...P, defs: A.defs() }), weapon: () => blade, chain: () => chain, extra: () => things };
