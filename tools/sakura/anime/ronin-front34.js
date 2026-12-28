// The rōnin, three quarters front, for the duel (bodies.mjs): samurai-front34.js by night, and his katana from the hand that holds it.
const { RIG, parts } = require('./samurai-front34.js'), { weapons } = require('./samurai-weapons.js');
module.exports = { RIG, parts: () => parts('ronin', 'night'), weapon: () => { const w = weapons('night').katana; return { ...w, x: 46, y: -w.axis }; } };
