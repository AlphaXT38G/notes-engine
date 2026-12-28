// ── The page around the game: its loop, its keys, its loading, what it tells the site ──
const tell = what => {
  if (parent !== window) parent.postMessage({ duel: what }, "*");
};
// until it is ready, any error (no WebGL...) gives the page back
let up = false;
addEventListener("error", () => {
  if (!up) tell("fail");
});
const GAMES = {},
  kan = document.getElementById("kanji");
let tickRaw = 0;
