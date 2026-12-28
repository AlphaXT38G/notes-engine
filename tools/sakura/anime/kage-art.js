// Kage in her own art: black lacquer and gold (urushi, maki-e), the scarf in vermilion lacquer, her skin of ivory. The same pieces as
// kage-front34.js, each in the same rectangle, drawn again in that craft: { parts, weapon, chain }. See kage-art-kit.js for how it is made.
const { J } = require('./kage-front34.js'), A = require('./kage-art-kit.js'), H = require('./kage-art-head.js'), W = require('./kage-art-weapon.js');
const P = { ...require('./kage-art-body.js')(J), ...require('./kage-art-arms.js')(J), ...require('./kage-art-cloth.js')(), head: H.head('calm'), headShout: H.head('shout'), headHurt: H.head('hurt'), headClosed: H.head('closed'), bangs: H.bangs(), tie: H.tie() };
const blade = W.weapon(), chain = W.chain(); // drawn once: their gradients are with the others, in the defs of the pieces
module.exports = { parts: () => ({ ...P, defs: A.defs }), weapon: () => blade, chain: () => chain };
