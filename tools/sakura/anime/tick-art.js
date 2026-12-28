// Tick in his own art: real pixel art, sixteen bits, in colour, on the dark violet of the night. A second drawing of the pieces of tick-front34.js, in
// the same rectangles (README.md, "Each in his own art"). One game pixel is PX units of the drawing and every pixel lies on that one grid:
// the game draws him small, without smoothing, then enlarges him with sharp edges.
//   parts(hour): { piece: svg }; extra(hour): his small pictures; bitmaps(), smalls(), INKS: the same as pixels, for the previews
// His tools and his palette: tick-art-kit.js; then tick-art-head.js, -body.js, -limbs.js, -hands.js, -props.js, -small.js.
const { PX, INKS } = require('./tick-art-kit.js'), SMALL = require('./tick-art-small.js');
const bitmaps = () => Object.assign({}, ...['head', 'body', 'limbs', 'hands', 'props'].map(f => require(`./tick-art-${f}.js`).P));
const parts = () => Object.fromEntries(Object.entries(bitmaps()).map(([n, b]) => [n, b.svg()]));
module.exports = { PX, INKS, parts, extra: SMALL.extra, bitmaps, smalls: () => SMALL.P };
