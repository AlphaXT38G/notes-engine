// Arnaud in his own art: an etching of the seventeenth century (arnaud-art-kit.js says how). The same pieces as arnaud-front34.js, in the
// same rectangles, drawn by other pens: { parts, weapon, extra }.
const A = require('./arnaud-art-kit.js'),
  { parts, weapon, extra } = require('./arnaud-front34.js').drawn(A);
module.exports = { parts: () => ({ ...parts(), defs: A.defs() }), weapon, extra };
