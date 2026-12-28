// Silverine in her own art: a Dutch still life, silver and damask in oil on a dark ground. The same pieces as silverine-front34.js, in the
// same rectangles, drawn by other pens: { parts, weapon, extra }. See silverine-art-kit.js for how.
const { draw } = require('./silverine-front34.js'),
  A = require('./silverine-art-kit.js'),
  T = require('./silverine-things.js')(A);
const over = q => ({ ...q, svg: A.oil(q.svg) });
const P = Object.fromEntries(Object.entries(draw(A)).map(([n, s]) => [n, A.oil(s)])),
  blade = over(T.weapon()),
  things = Object.fromEntries(Object.entries(T.extra()).map(([n, q]) => [n, over(q)]));
module.exports = { parts: () => ({ ...P, defs: A.defs() }), weapon: () => blade, extra: () => things };
