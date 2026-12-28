// The landscape's pictures: what draws each, and where it goes (the places of js/skscene.js). The duel's scene/ is made of those of the night.
// box: x, y, w, h in the 1536 x 1024 box of its group; frame: the coordinates its drawing uses (origin, scale):
//   box    those of the group itself
//   right  the first sketch's (1200 x 675), as it lies in the group of the tree, the knoll and the samurai
//   back   the same sketch as it lies in the group of the valley and the pagoda
const FRAMES = { box: [0, 0, 1], right: [254.8, 134.7, 1.0425], back: [459.1, 276.6, .8761] };
const load = f => { try { return require(f); } catch (e) { if (e.code === 'MODULE_NOT_FOUND' && e.message.includes(f)) return {}; throw e; } };
const layers = night => Object.assign({}, ...['./land.js', './tree.js'].map(f => { const m = load(f); return m.layers ? m.layers(night) : {}; }));
module.exports = { layers, FRAMES };
