// ── Where they fight ──
// The night of the sakura screen (scene/) is always there. The other places (arenas/, modelled and lit by ../arenas/) are four
// pictures each, loaded when they are wanted: what is far (back), the place itself (main), what frames it near us (near), and the
// ground, a tile that repeats. A staged move can also go to one of them: stage_("ice"), stage_("garden").
const PLACES = {
  sakura: { name: "Blossom Hill", text: "The pagoda, under the pink moon" },
  ice: { name: "Frozen Strait", text: "A boat the winter never gave back", haze: "46,70,150", air: "snow" },
  garden: { name: "Lost Garden", text: "The temple the plants took over", haze: "34,72,96", air: "glow" },
  pool: { name: "Deep Pool", text: "Lights set adrift under the falls", haze: "30,70,110", air: "glow" },
  banquet: { name: "Drowned Banquet", text: "Every candle lit, and no guest came", haze: "30,26,84", air: "glow" },
  bridge: { name: "Bridge at the Last Lamp", text: "The old town, across the misty river", haze: "74,98,128", air: "none" }
};
const PLANES = { back: [2048, 1096], main: [2048, 1096], near: [2048, 1152], ground: [2304, 450] },
  placeT = {}, // the pictures of the places that are loaded
  placing = {}; // and the loadings on their way
let place = "sakura",
  placeSel = "random"; // what the menu asks for
try {
  const v = localStorage.getItem("duel-arena");
  if (PLACES[v]) placeSel = v;
} catch (e) {}

const bringPlace = id =>
  placeT[id] || id === "sakura"
    ? Promise.resolve(true)
    : placing[id] ||
      (placing[id] = (async () => {
        const T = {},
          K = Object.keys(PLANES),
          // all four of them, or none on the graphics card
          I = await Promise.all(
            K.map(async k => {
              const i = new Image();
              i.src = `arenas/${id}/${k}.webp`;
              await i.decode();
              return i;
            })
          );
        for (let n = 0; n < K.length; n++) {
          // one at a time: the fight may have begun
          if (n) await new Promise(r => setTimeout(r, 8));
          T[K[n]] = tex(smaller(I[n]));
        }
        placeT[id] = T;
        return true;
      })()
        .catch(() => false) // no picture: the fight stays where it is
        .then(ok => {
          delete placing[id];
          return ok;
        }));
// the pictures nobody will see in this fight leave the graphics card
const leavePlaces = keep => {
  for (const id of Object.keys(placeT))
    if (keep.indexOf(id) < 0) {
      for (const k of Object.keys(PLANES)) gl.deleteTexture(placeT[id][k]);
      delete placeT[id];
    }
};
// where the next fight is: what was chosen; drawn at random, often the home of the one we meet, never twice the same in a row
const nextPlace = () => {
  if (placeSel !== "random") return placeSel;
  const home = CH[foe].place;
  if (home && home !== place && Math.random() < 0.6) return home;
  const L = Object.keys(PLACES).filter(i => i !== place);
  return L[(Math.random() * L.length) | 0];
};
const goPlace = async id => {
  if (await bringPlace(id)) place = id;
};
// chosen in the menu: remembered, and shown at once behind it. The one shown before it stays too (one looks at two of them in turn), no other
let before = "sakura";
const choosePlace = id => {
  placeSel = id;
  try {
    localStorage.setItem("duel-arena", id);
  } catch (e) {}
  if (id === "random") return;
  bringPlace(id).then(ok => {
    const pick = phase === "pick";
    if (ok && pick && placeSel === id && place !== id) {
      before = place;
      place = id;
    }
    leavePlaces(pick ? [place, before] : [place, me.c.place, him.c.place]);
  });
};

const hazes = {};
const hazeOf = rgb =>
  hazes[rgb] ||
  (hazes[rgb] = (() => {
    const c = mk(4, 256),
      g = c.getContext("2d"),
      q = g.createLinearGradient(0, 0, 0, 256);
    for (const [k, a] of [
      [0, 0.04],
      [0.4, 0.16],
      [0.8, 0.46],
      [1, 0.62]
    ])
      q.addColorStop(k, `rgba(${rgb},${a})`);
    g.fillStyle = q;
    g.fillRect(0, 0, 4, 256);
    return tex(c);
  })());
// its planes, behind the two of them. The pictures are drawn for a frame 1536 wide whose ground line is at 880, as the sakura's
const drawPlace = (id, W, H, gy, par, al) => {
  const T = placeT[id],
    o = { al, far: 0.001 };
  if (!T) return;
  const bs = Math.max(W * 1.12, H * 1.42) / 1536,
    s = bs * 0.75,
    x = k => W / 2 - 768 * bs + par * k,
    y = gy - 800 * bs;
  // the sky never leaves the top of the window, however high the camera looks
  draw(T.back, [s, 0, x(0.06), 0, s, Math.min(0, y)], ...PLANES.back, 0, o);
  draw(T.main, [s, 0, x(0.15), 0, s, y], ...PLANES.main, 0, o);
  draw(hazeOf(PLACES[id].haze), [W / 4, 0, 0, 0, (gy * 1.02) / 256, 0], 4, 256, 0, o);
  const n = Math.max(W * 1.16, (H * 2048) / 1152) / 2048;
  draw(T.near, [n, 0, W / 2 - 1024 * n + par * 0.3, 0, n, Math.min(0, (gy - H * 0.87) * 0.2) - H * 0.1], ...PLANES.near, 0, o);
};
// the tile of ground: gs is the size of a point of the 1536 wide one, i its number
const drawGround = (id, m, al, k) => {
  if (id === "sakura") draw(X.ground, m, 1536, 300, 2, { m: P.ground, al });
  else if (placeT[id]) draw(placeT[id].ground, [m[0] / 1.5, 0, m[2], 0, m[4] / 1.5, m[5]], ...PLANES.ground, 0, { al, far: k });
};

// ── what floats in the air: petals, snow, or the lights of the garden ──
const airS = {};
const airOf = k =>
  airS[k] ||
  (airS[k] = [0, 1, 2].map(i => {
    const c = mk(48, 48),
      g = c.getContext("2d");
    g.translate(24, 24);
    if (k === "snow") {
      // a flake cut in facets, as all there is here
      const T = ["#ffffff", "#dcebff", "#b9d3f6"];
      for (let j = 0; j < 6; j++) {
        const a = (j / 6) * TAU + i,
          b = ((j + 1) / 6) * TAU + i,
          r = 15 + ((j * 7 + i * 5) % 5);
        g.fillStyle = T[(j + i) % 3];
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        g.lineTo(Math.cos(b) * r, Math.sin(b) * r);
        g.fill();
      }
    } else {
      const q = g.createRadialGradient(0, 0, 0, 0, 0, 24),
        rgb = ["190,255,180", "255,226,150", "150,255,220"][i];
      q.addColorStop(0, "rgba(255,255,240,1)");
      q.addColorStop(0.16, `rgba(${rgb},.95)`);
      q.addColorStop(0.4, `rgba(${rgb},.28)`);
      q.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = q;
      g.fillRect(-24, -24, 48, 48);
    }
    return c;
  }));
const stepAir = (s, k, t, dt, W, H) => {
  if (k === "glow") {
    // they wander, and rise a little
    s.x += (dt * 0.02 * Math.sin(t * 0.5 + s.p * 3) * s.z * H) / W;
    s.y += dt * (0.014 * Math.cos(t * 0.7 + s.p * 5) - 0.006 * s.z);
  } else {
    const v = k === "snow" ? 1.5 : 1;
    s.x -= (dt * (0.03 + s.v * 0.03) * s.z * 1.6 * H) / W + (k === "snow" ? dt * 0.012 * Math.sin(t + s.p) : 0);
    s.y += dt * (0.03 + s.v * 0.03) * s.z * v;
  }
  if (s.x < -0.03 || s.x > 1.23 || s.y > 1.03 || s.y < -0.06) {
    s.y = s.y > 1.03 ? -0.03 : s.y < -0.06 ? 1.02 : Math.random() * 0.7;
    s.x = s.x < -0.03 ? 1.03 : Math.random() * 1.2;
  }
};
const drawAir = (g, t, dt, W, H, w2, h2) => {
  const at = bgNow && PLACES[bgNow.k] && bgA > 0.5 ? bgNow.k : place,
    k = PLACES[at].air,
    n = innerWidth < 760 ? 22 : 40,
    q = h2 / 810;
  if (k === "none") return; // nothing falls there
  for (let i = 0; i < n; i++) {
    const s = petals[i];
    stepAir(s, k, t, dt, W, H);
    if (k === "glow") {
      const z = (9 + s.z * 11) * q,
        a = 0.5 + 0.5 * Math.sin(t * (1.1 + s.v) + s.p * 9);
      g.setTransform(1, 0, 0, 1, s.x * w2, s.y * h2);
      g.globalAlpha = (0.15 + 0.85 * a * a) * (1 - dim * 0.6);
      g.drawImage(airOf(k)[i % 3], -z, -z, z * 2, z * 2);
      continue;
    }
    const z = (5 + s.z * 6) * q * 0.85,
      a = t * (0.6 + s.v) + s.p,
      f = 0.3 + 0.7 * Math.abs(Math.sin(t * 1.5 + s.p)),
      c = Math.cos(a),
      e = Math.sin(a);
    g.setTransform(c, e, -e * f, c * f, s.x * w2, s.y * h2);
    g.globalAlpha = 1 - dim * 0.6;
    if (k === "snow") g.drawImage(airOf(k)[i % 3], -z * 0.62, -z * 0.62, z * 1.24, z * 1.24);
    else g.drawImage(PET[s.c], -z, -z * 0.75, z * 2, z * 1.5);
  }
  g.globalAlpha = 1;
};
