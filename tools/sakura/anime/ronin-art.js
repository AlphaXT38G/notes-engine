// The rōnin in an art of his own: ink on washi (sumi-e). The same pieces as ronin-front34.js, in the same rectangles, painted again in few
// strokes: node bodies.mjs ronin --art, then python pack.py bodies ronin art.
//   ronin-art-brush.js: the brush, the water, the paper; -cloth: his clothes; -gear: swords, hands, legs; -head: face, hair, hat;
//   ronin-art-look.mjs: to look at him before he goes into the game.
const B = require('./ronin-art-brush.js');
let all = null;
const paint = () => { if (!all) { B.reset(); all = {}; for (const f of ['cloth', 'gear', 'head']) Object.assign(all, require(`./ronin-art-${f}.js`)(B)); all.defs = B.defs; } return all; };
const parts = () => { const { blade, ...p } = paint(); return p; };
// his blade lies as the other one does, its grip on the left
const weapon = () => ({ w: 640, h: 48, axis: 23, x: 46, y: -23, svg: paint().blade });
module.exports = { parts, weapon };
