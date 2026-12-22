// ── The lofi lives on air ──
// Every live of Lofi Girl, at the head of the deck's YouTube lofi band (tapebands.js). Which ones are on air
// changes (a live that starts again has another identifier), so they are read from YouTube when the
// stage opens on the music (readLives(), stage.js), never before, and at most every LIVES_FRESH_MS; those
// of the last time show at once. No key and no server: YouTube's own player lists the playlists of a
// channel, then is asked about each video without playing it (a live on air has no length, unlike one
// that is over). It is a player of its own, out of sight, that plays nothing and is taken away after.
const LIVES_CHANNEL = "SJ4gkVC6NrvII8umztf0Ow";  // Lofi Girl's identifier, without its "UC"
// Where its lives are: the playlist of its videos (where a live that has just started is too, only its
// first ones) and the one of its lives, all of them (prefixes not documented by YouTube)
const LIVES_LISTS = [["UULF", 5], ["UULV", 60]];
const LIVES_KEY = "lofi-lives", LIVES_FRESH_MS = 5 * 60000, LIVES_ONE_MS = 4000, LIVES_TRIES = 3;
const LIVES_COLORS = ["#2a8fa8", "#7a4fb0", "#c43d6a", "#3d7a24", "#c4561c", "#2f5d8a", "#8a5a08", "#17643a"];
const LIVES_MIXES = TAPE_BANDS[LOFI_BAND].tapes.slice();  // the band's own tapes, after the lives
let livesReading = null, livesAt = 0;

// A live as a tape: the emoji of its title on the label, with its first words; a colour of its own that
// does not change from one visit to the next
const liveTape = ({ id, title }) => {
  const icon = (title.match(/[\u2600-\u27bf]\ufe0f?|[\ud83c-\ud83e][\udc00-\udfff]\ufe0f?/) || ["🎧"])[0];
  const name = title.replace(/[\u2600-\u27bf\ufe0f\u200d]|[\ud83c-\ud83e][\udc00-\udfff]/g, "").replace(/\s+/g, " ").trim();
  const sum = Array.from(name).reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9973, 7);
  return { id, icon, name: name || "Lofi live", short: name.split(" ").slice(0, 2).join(" "), color: LIVES_COLORS[sum % LIVES_COLORS.length], live: true };
};
// The lives take their place in the band; the tape in the deck stays in it, at its new place
const setLives = lives => {
  const band = TAPE_BANDS[LOFI_BAND], now = tapeBand === LOFI_BAND ? tapeNow() : null;
  const tapes = lives.map(liveTape);
  const mixes = LIVES_MIXES.filter(tape => !tapes.some(live => live.id === tape.id));
  if (now && !tapes.concat(mixes).some(tape => tapeId(tape) === tapeId(now))) tapes.push(now);
  band.tapes = tapes.concat(mixes);
  if (now) tapeAt = band.tapes.findIndex(tape => tapeId(tape) === tapeId(now));
  if (tapeDeck.isConnected) paintTapes();
  document.dispatchEvent(new Event("lofilives"));
};
// Those found, then the others of last time while the reading is not over. A live that started again
// has the same title; of two on air with one title, the oldest (the last in the list) is the one that stays
const mergeLives = (found, known) => {
  const once = found.filter((live, i) => !found.slice(i + 1).some(other => other.id === live.id || other.title === live.title));
  return once.concat(known.filter(old => !once.some(live => live.id === old.id || live.title === old.title)));
};

// Asks the player of a playlist about its first videos, one after the other: the lives on air among them
// (onFound at each one). Resolves to whether YouTube answered about all of them.
const readLiveList = (YT, list, max, onFound) => new Promise(resolve => {
  const box = document.createElement("div");
  box.className = "ytreader";
  box.setAttribute("aria-hidden", "true");
  box.innerHTML = "<div></div>";
  document.body.append(box);
  let ids = null, at = -1, timer = null, complete = true, player = null;
  const end = answer => {
    clearTimeout(timer);
    if (player && player.destroy) player.destroy();
    box.remove();
    resolve(answer);
  };
  const next = () => {
    clearTimeout(timer);
    if (++at >= ids.length) { end({ complete, empty: !ids.length }); return; }
    timer = setTimeout(() => { complete = false; next(); }, LIVES_ONE_MS);
    player.cueVideoById(ids[at]);
  };
  timer = setTimeout(() => end({ complete: false, empty: true }), YT_WAIT_MS);
  player = new YT.Player(box.firstChild, {
    host: YT_HOST, width: 200, height: 200, playerVars: { listType: "playlist", list: list + LIVES_CHANNEL, autoplay: 0 },
    events: {
      onReady: e => {
        player = e.target;
        ids = (player.getPlaylist() || []).filter(id => /^[\w-]{11}$/.test(id)).slice(0, max);
        next();
      },
      onStateChange: e => {
        if (e.data !== 5 || !ids || at < 0) return;  // 5: the video asked about is known
        const data = player.getVideoData();
        if (data.video_id !== ids[at]) return;
        if (data.title && player.getDuration() === 0) onFound({ id: ids[at], title: data.title });
        next();
      },
      onError: () => { if (ids) next(); else end({ complete: true, empty: false }); },  // one that cannot be embedded, or no such list
    },
  });
});

const livesKnown = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(LIVES_KEY)) || {};
    const lives = (Array.isArray(saved.lives) ? saved.lives : []).filter(l => l && /^[\w-]{11}$/.test(l.id) && typeof l.title === "string");
    return { lives, at: Number(saved.at) || 0 };
  } catch (e) { return { lives: [], at: 0 }; }
};
// Reads them, unless it was done a moment ago; "lofilives" is sent on document as they are found and at
// the end (livesReading: null again)
const readLives = () => {
  if (livesReading || Date.now() - livesAt < LIVES_FRESH_MS) return;
  const known = livesKnown().lives, found = LIVES_LISTS.map(() => []);
  const all = () => [].concat(...found);
  // meanwhile the list keeps its order, the new ones at its end, so that nothing moves under a finger
  const sofar = () => known.concat(mergeLives(all(), []).filter(live => !known.some(old => old.id === live.id || old.title === live.title)));
  const readAll = YT => Promise.all(LIVES_LISTS.map(([list, max], i) => {
    const attempt = n => {
      found[i] = [];
      return readLiveList(YT, list, max, live => { found[i].push(live); setLives(sofar()); })
        // a playlist sometimes comes back empty
        .then(({ complete, empty }) => (empty && n < LIVES_TRIES ? attempt(n + 1) : complete && !empty));
    };
    return attempt(1);
  }));
  livesReading = ytApi().then(readAll).catch(() => [false]).then(answers => {
    const complete = answers.every(Boolean), lives = mergeLives(all(), complete ? [] : known);
    livesReading = null;
    if (complete) livesAt = Date.now();
    if (complete || lives.length) try { localStorage.setItem(LIVES_KEY, JSON.stringify({ lives, at: livesAt })); } catch (e) {}
    setLives(lives);
  });
  document.dispatchEvent(new Event("lofilives"));
};
(({ lives, at }) => { livesAt = at > Date.now() ? 0 : at; if (lives.length) setLives(lives); })(livesKnown());
// The tape remembered may be a live, known only now
try {
  const saved = localStorage.getItem("tape"), i = TAPE_BANDS[LOFI_BAND].tapes.findIndex(tape => tapeId(tape) === saved);
  if (i >= 0) { tapeBand = LOFI_BAND; tapeAt = i; }
} catch (e) {}
