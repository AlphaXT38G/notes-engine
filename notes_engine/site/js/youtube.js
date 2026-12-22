// ── YouTube, the official player ──
// Every video of the site (the day's cassettes, the Christmas mix, the jazz bar's videos...) plays in
// ONE player, YouTube's own (https://developers.google.com/youtube/iframe_api_reference), kept in the
// page and given another video when the music changes. Its script is loaded the first time a video is
// asked for: a visit without one asks nothing of YouTube.
// A player that nobody sees is what went wrong before: YouTube holds back the ads of a hidden player,
// and the music after them never came. So whenever YouTube needs the visitor (an ad, a browser that
// wants a tap before any sound), the player is IN SIGHT and takes the clicks (.ytask): the ad can be
// skipped as on YouTube. It shows on the stage by day (stage.js), on a screen's television when it is
// out (scrvidpic.js), or else in a small card above the player of the corner (screens.css), which goes
// once the music plays.
// A second player, muted, shows the video of an audio file (ytClip), only while it is watched.
//   ytPlay(id, owner, sound)        plays it; owner: an object, with optional onTime(t), onEnd() and
//                                   onState(playing), when the player's own buttons are used
//   ytPause(id, owner)              pauses it, if owner still has it
//   ytSound(id, owner, on)          sound on / off
//   ytSeek(id, owner, t)            goes to t seconds
//   ytClip(id, owner, t)            shows it muted from t seconds, in the second player
//   ytOf(id)                        the player that has this video, or null: { box, state, time, live, ask... }
//   ytTrack(id, { muted })          the video as a screen's track, like an <audio> (see below)
//   musicTrack(track, { muted })    a track of a list, video (id) or file of notes-musics (file)
// A "ytstate" event is sent on document when a player's state changes. The states: "starting" (loading,
// or an ad), "playing", "paused", "ended", "blocked" (a tap is needed) and "error".
const YT_HOST = "https://www.youtube-nocookie.com";  // no cookie before something is played
const YT_WAIT_MS = 12000;    // YouTube's script is given up after this long
const YT_SLOW_MS = 15000;    // a start this long with no ad is said to be slow
const YT_CARD_MS = 4000;     // a start this long shows the player: most music starts sooner, an ad does not end so soon
const YT_ERRORS = {};        // the videos YouTube refuses (removed, private, not embeddable), by id
const YT_TIMES = {};         // where each video was left (s): it goes on from there
const YT_SLOTS = {};         // the two players: main (the music) and clip (muted)
let ytLoading = null, ytTicker = null, ytFails = 0;

// YouTube's script. One that does not come is dropped whole, so that the next try starts anew
const ytApi = () => {
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (!ytLoading) ytLoading = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    const fail = () => {
      ytLoading = null;
      script.remove();
      const half = document.getElementById("www-widgetapi-script");
      if (half) half.remove();
      window.YT = undefined;
      reject(new Error("YouTube cannot be reached"));
    };
    const timer = setTimeout(fail, YT_WAIT_MS);
    script.src = "https://www.youtube.com/iframe_api";
    script.onerror = () => { clearTimeout(timer); fail(); };
    window.onYouTubeIframeAPIReady = () => { clearTimeout(timer); resolve(window.YT); };
    document.head.append(script);
  });
  return ytLoading;
};

const ytSlot = name => {
  if (YT_SLOTS[name]) return YT_SLOTS[name];
  const box = document.createElement("div");
  box.className = "ytplayer";
  box.innerHTML = '<div class="ythole"><div></div></div><p class="ytsay" role="status"></p>';
  document.body.append(box);
  return YT_SLOTS[name] = {
    clip: name === "clip", box, player: null, making: false, id: "", owner: null, want: "pause", sound: false,
    state: "idle", time: 0, live: false, duration: 0, ad: false, ask: false, askedAt: 0, soughtAt: 0,
  };
};
const ytOf = id => Object.keys(YT_SLOTS).map(k => YT_SLOTS[k]).find(p => p.id === id) || null;
const YT_SAYS = {
  starting: "Starting, maybe after an ad…", ad: "An ad, then the music", blocked: "Tap the video to start the music",
  error: "YouTube cannot play this one", slow: "YouTube is slow. Nothing? Tap the video",
};
// What to say of a player: an ad and a slow start are both "starting" for the rest of the site
const ytSay = p => {
  const slow = p.state === "starting" && performance.now() - p.askedAt > YT_SLOW_MS;
  return YT_SAYS[p.ad ? "ad" : slow ? "slow" : p.state] || "";
};

// The state, and whether YouTube needs the visitor (ask): the player is then in sight, taking the clicks
const ytShow = p => {
  const waits = p.state === "starting" && performance.now() - p.askedAt > YT_CARD_MS;
  const ask = p.want === "play" && (p.ad || waits || p.state === "blocked" || p.state === "error");
  const say = ytSay(p), line = p.box.querySelector(".ytsay");
  if (line.textContent !== say) line.textContent = say;
  if (ask === p.ask) return;
  p.ask = ask;
  p.box.classList.toggle("ytask", ask);
  document.dispatchEvent(new CustomEvent("ytstate", { detail: p }));
};
const ytBecome = (p, state) => {
  if (p.state !== state) {
    p.state = state;
    if (state === "playing") ytFails = 0;
    document.dispatchEvent(new CustomEvent("ytstate", { detail: p }));
  }
  ytShow(p);
};
const ytHear = p => {
  if (!p.player) return;
  if (p.sound) p.player.unMute(); else p.player.mute();
};

// A video refused: the next one of its owner's list, unless several are refused in a row
const ytRefused = (p, code) => {
  const id = p.id;
  if (code) YT_ERRORS[id] = code;
  ytBecome(p, "error");
  if (!code || p.clip || ++ytFails > 3) return;
  setTimeout(() => {
    if (p.id === id && p.state === "error" && p.want === "play" && p.owner && p.owner.onEnd) p.owner.onEnd();
  }, 1500);
};

// What the player says, when it is about the video asked for (an event may still be the one before's)
const ytEvent = (p, code) => {
  const data = p.player.getVideoData ? p.player.getVideoData() : null;
  if ((code === 0 || code === 1) && (!data || data.video_id !== p.id)) return;
  if (code === 0) {
    delete YT_TIMES[p.id];
    ytBecome(p, "ended");
    if (p.want === "play" && p.owner && p.owner.onEnd) p.owner.onEnd();
  } else if (code === 1) {
    if (p.want !== "play") {  // its own play button
      if (!p.owner || !p.owner.onState) { p.player.pauseVideo(); return; }
      p.want = "play";
      p.owner.onState(true);
    }
    ytTick();
  } else if (code === 2 && !p.ad) {
    if (p.want === "play" && p.owner && p.owner.onState && p.state === "playing") {  // its own pause button
      p.want = "pause";
      p.owner.onState(false);
    }
    ytBecome(p, "paused");
  }
};

// An ad: the player then gives the ad's length as the one being played (progressState), or another
// video's identifier; the video's own length is the first one given with its own identifier
const ytAd = (p, info, data) => {
  const played = info.progressState && info.progressState.duration;
  if (data && data.video_id && data.video_id !== p.id) return true;
  if (!played || !p.duration) return false;
  return p.live ? played < 600 : Math.abs(played - p.duration) > 2;
};
// Four times a second while a player plays: its time, its ads. It plays once its time moves: until then
// YouTube loads the video or shows an ad.
const ytRead = p => {
  if (p.want !== "play" || p.state === "error") return;
  if (p.player) {
    const data = p.player.getVideoData ? p.player.getVideoData() : null, code = p.player.getPlayerState();
    const time = p.player.getCurrentTime() || 0, long = p.player.getDuration() || 0;
    if (data && data.video_id === p.id) {
      p.live = !!data.isLive;
      if (long && !p.duration) p.duration = long;
    }
    p.ad = ytAd(p, p.player.playerInfo || {}, data);
    if (code === 1 && !p.ad && time > 0 && data && data.video_id === p.id) {
      const moved = time !== p.time;
      p.time = time;
      if (!p.live) YT_TIMES[p.id] = time;
      if (moved || p.state === "playing") ytBecome(p, "playing");
      if (p.owner && p.owner.onTime) p.owner.onTime(time);
    }
  }
  ytShow(p);
};
const ytTick = () => {
  if (ytTicker) return;
  ytTicker = setInterval(() => {
    const busy = Object.keys(YT_SLOTS).map(k => YT_SLOTS[k]).filter(p => p.want === "play");
    busy.forEach(ytRead);
    if (!busy.length) { clearInterval(ytTicker); ytTicker = null; }
  }, 250);
};

const ytMake = p => {
  p.making = true;
  const made = p.id;
  ytApi().then(YT => {
    new YT.Player(p.box.querySelector(".ythole > div"), {
      host: YT_HOST, width: "100%", height: "100%", videoId: made,
      playerVars: { autoplay: p.want === "play" ? 1 : 0, mute: p.sound ? 0 : 1, playsinline: 1, rel: 0, start: Math.floor(p.time) },
      events: {
        onReady: e => {
          p.player = e.target;
          p.making = false;
          ytHear(p);
          if (p.id !== made) ytLoad(p, p.id);  // another one was asked for meanwhile
          else if (p.want === "play") p.player.playVideo();
          else p.player.pauseVideo();
          document.dispatchEvent(new CustomEvent("ytstate", { detail: p }));
        },
        onStateChange: e => { if (p.player) ytEvent(p, e.data); },
        onAutoplayBlocked: () => { if (p.want === "play") ytBecome(p, "blocked"); },
        onError: e => ytRefused(p, Number(e.data) || 1),
      },
    });
  }).catch(() => { p.making = false; ytRefused(p, 0); });
};
// Another video in the same player: browsers let it play on by itself, even in a tab nobody looks at
const ytLoad = (p, id) => {
  Object.assign(p, { id, time: YT_TIMES[id] || 0, live: false, duration: 0, ad: false, askedAt: performance.now() });
  p.state = "";
  ytBecome(p, "starting");
  if (p.player) p.player.loadVideoById({ videoId: id, startSeconds: p.time });
  else if (!p.making) ytMake(p);
};
const ytStart = (p, id, owner, sound) => {
  p.owner = owner;
  p.want = "play";
  p.sound = sound;
  ytHear(p);
  if (p.id !== id || p.state === "error" || p.state === "idle") ytLoad(p, id);
  else if (p.state === "paused" || p.state === "ended" || p.state === "blocked") {
    if (p.state === "ended" && p.player) p.player.seekTo(0, true);
    p.askedAt = performance.now();
    ytBecome(p, "starting");
    if (p.player) p.player.playVideo();
  }
  ytTick();
  return p;
};
const ytPlay = (id, owner, sound) => ytStart(ytSlot("main"), id, owner, sound);
const ytClip = (id, owner, t) => {
  YT_TIMES[id] = t || 0;
  return ytStart(ytSlot("clip"), id, owner, false);
};
const ytHeld = (id, owner) => {  // the player of this video, if owner still has it
  const p = ytOf(id);
  return p && p.owner === owner ? p : null;
};
const ytPause = (id, owner) => {
  const p = ytHeld(id, owner);
  if (!p) return;
  p.want = "pause";
  if (p.player) p.player.pauseVideo();
  p.ad = false;
  if (p.state !== "error" && p.state !== "ended") ytBecome(p, "paused"); else ytShow(p);
};
const ytSound = (id, owner, on) => {
  const p = ytHeld(id, owner);
  if (!p) return;
  p.sound = on;
  ytHear(p);
};
const ytSeek = (id, owner, t) => {
  const p = ytHeld(id, owner);
  if (!p || !p.player || p.ad) return;
  p.player.seekTo(t, true);
  p.time = YT_TIMES[id] = t;
};

// A YouTube video played as a screen's track: the little a player uses of an <audio> (play(),
// pause(), muted, an "ended" listener; dropTrack() pauses it), so that a player of notes-musics'
// files plays videos the same way. musicTrack() makes either from a track of a list: `id`, a video;
// `file`, an audio file (screenTrack, screens.js).
const ytTrack = (id, { muted = false } = {}) => {
  const ended = [];
  const owner = { onEnd: () => ended.forEach(fn => fn()) };
  let sound = !muted;
  const track = {
    get muted() { return !sound; },
    set muted(on) { sound = !on; ytSound(id, owner, sound); },
    play() { ytPlay(id, owner, sound); return Promise.resolve(); },
    pause() { ytPause(id, owner); },
    addEventListener(type, fn) { if (type === "ended") ended.push(fn); },
    drop() { ytPause(id, owner); },
  };
  ytPlay(id, owner, sound);
  return track;
};
const musicTrack = (track, options) => (track.id ? ytTrack(track.id, options) : screenTrack(track.file, options));
