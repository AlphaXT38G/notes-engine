// The parts of a body side by side in one picture (one texture for the graphics card):
//   pack(rects, W, H) -> { part: [x, y, w, h] } in the sheet, or null if they do not fit;
//   sheet(parts, rects, pw, ph) -> { svg, places, size }, places as js/skbody.js reads them: x, y, w, h
//   in the sheet then x, y, w, h in the drawing of the body.
const GAP = 12, STEP = 4;
const pack = (rects, W, H) => {
  const cols = W / STEP, rows = H / STEP, busy = new Uint8Array(cols * rows), places = {};
  const free = (x, y, w, h) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (busy[j * cols + i]) return i - x + 1; return 0; };
  // the tallest first, each at the first free place
  for (const n of Object.keys(rects).sort((a, b) => rects[b][3] - rects[a][3])) {
    const w = Math.ceil((rects[n][2] + GAP) / STEP), h = Math.ceil((rects[n][3] + GAP) / STEP);
    let at = null;
    for (let y = 0; y + h <= rows && !at; y++) for (let x = 0; x + w <= cols; x++) { const k = free(x, y, w, h); if (!k) { at = [x, y]; break; } x += k - 1; }
    if (!at) return null;
    for (let j = at[1]; j < at[1] + h; j++) busy.fill(1, j * cols + at[0], j * cols + at[0] + w);
    places[n] = [at[0] * STEP + GAP / 2, at[1] * STEP + GAP / 2, rects[n][2], rects[n][3]];
  }
  return places;
};
// as large as possible in a picture of pw x ph pixels (powers of two: the graphics card keeps smaller
// copies of it): { svg, places, size: the sheet in the drawing's units }
const sheet = (parts, rects, pw, ph) => {
  const own = {};
  for (const n in rects) if (parts[n]) own[n] = rects[n];
  let at = null, W, H;
  for (let s = 1; !at && s > .2; s -= .01) { W = Math.floor(pw / s / STEP) * STEP; H = Math.floor(ph / s / STEP) * STEP; at = pack(own, W, H); }
  if (!at) throw new Error('the parts do not fit');
  let svg = parts.defs ? `<defs>${parts.defs}</defs>` : '';
  const places = {};
  for (const n in own) {
    const [x, y, w, h] = at[n], [X, Y] = own[n];
    svg += `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${X} ${Y} ${w} ${h}" overflow="hidden">${parts[n]}</svg>`;
    places[n] = [x, y, w, h, ...own[n]];
  }
  return { svg, places, size: [W, H] };
};
module.exports = { pack, sheet };
