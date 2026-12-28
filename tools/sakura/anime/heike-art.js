// Heike in his own art: mother of pearl and gold on black lacquer. The same pieces as heike-front34.js, in the same rectangles, drawn by
// other pens: { parts, weapon, extra, chain }. See heike-art-kit.js for how.
const { draw, things } = require('./heike-front34.js'),
  A = require('./heike-art-kit.js');
const P = draw(A);
module.exports = { parts: () => ({ ...P, defs: A.defs() }), ...things(A) };
