// ── Sakura: the near ground alive ───────────────────────────────────────────────────────────────
// The great tree, the knoll, the samurai and the painter's sheet, drawn in one WebGL canvas instead
// of still pictures: each bough sways from where it leaves the trunk, the blossoms tremble, the
// grass bends, the sheet beats in the wind under its stone, and the samurai moves (his body and
// his actions: skbody.js). A second canvas, shown only during an action, draws the trail of the
// blade, the dust, the sparks and the shock wave.
//   skLive.act(name, onEnd, cues)  plays an action of the samurai; false if he cannot (not ready, busy).
//                            cues: [[seconds into the action, what to call then]...]
//   skLive.shake()           the tree shaken by a click
// The painted layers of skscene.js stay in the page, hidden (.sklive in css/sakura.css): the clicks
// are tested on them, and they show again wherever this cannot run: reduced motion, no WebGL, its
// context lost, or a page opened as a file (the browser then refuses the pictures to WebGL).
// Drawn 60 times a second or so, even on a faster screen. A slow device gets a smaller canvas, then one
// drawing out of two, and if even that is too much the still pictures (keepUp).
const skLive = (() => {
  const B = skBody, mul = B.mul, at = (x, y, s = 1) => [s, 0, x, 0, s, y];
  const HE = [1062, 328, 228 / 1024];  // the samurai's place in the right group's box, and his scale (SK_LAYERS)
  const HOME_X = 1062, HOME_Y = 328;
  const PAPER = [1268, 642, 262 / 768];
  // the top of the knoll in the box (x, y): what he walks on
  const TOP = [[0, 1160], [291, 1042], [437, 927], [645, 823], [832, 750], [1040, 666], [1248, 614], [1528, 561], [1800, 530]];
  const topAt = x => {
    x = skClamp(x, 1, 1799);
    let i = 1;
    while (TOP[i][0] < x) i++;
    const slope = k => { const a = TOP[Math.max(0, k - 1)], b = TOP[Math.min(TOP.length - 1, k + 1)]; return (b[1] - a[1]) / (b[0] - a[0]); };
    const a = TOP[i - 1], b = TOP[i], h = b[0] - a[0], u = (x - a[0]) / h, v = u * u, w = v * u;
    return (2 * w - 3 * v + 1) * a[1] + (w - 2 * v + u) * h * slope(i - 1) + (3 * v - 2 * w) * b[1] + (w - v) * h * slope(i);
  };
  const ground = (x, x0) => (topAt(HE[0] + x * HE[2]) - topAt(HE[0] + x0 * HE[2])) / HE[2];
  B.setGround(ground);
  // Where he stands: his painted place, or further right along the knoll when the courses would hide
  // him there and the margin beside them is wide enough for him (his still layer follows, for the clicks)
  const stand = () => {
    const el = layer("samurai"), wrap = document.querySelector(".wrap");
    const fit = (skLay.H + SK_PAD) / SK_BH, x0 = skLay.W + SK_PAD - SK_BW * fit;
    const edge = wrap ? wrap.getBoundingClientRect().right - parseFloat(getComputedStyle(wrap).paddingRight) : 0;
    const left = (edge + 14 - x0) / fit - 290 * HE[2], room = (skLay.W - edge) / fit;
    HE[0] = room > 170 ? skClamp(left, HOME_X, 1300) : HOME_X;
    // his leaps take him to the left: shortened when the courses are close
    B.setStride(skClamp(((HE[0] - left) / HE[2] + 160) / 600, .3, 1));
    HE[1] = HOME_Y + topAt(HE[0] + 555 * HE[2]) - topAt(HOME_X + 555 * HE[2]);
    el.style.left = `${(HE[0] / SK_BW * 100).toFixed(3)}%`;
    el.style.top = `${(HE[1] / SK_BH * 100).toFixed(3)}%`;
  };
  // the boughs: where each leaves the trunk, its tip (in the tree's picture), how supple it is
  const BOUGHS = [[1130, 200, 60, 200, 1], [1080, 215, 940, 520, 1.5], [800, 150, 400, 440, 1.25], [1330, 300, 1500, 90, .8]];

  // ── The shaders ──
  // LAYER: a picture on a fine grid. The wind's push is worked out at the grid's corners (cheap: a
  // few thousand of them) and applied where the mask says (blossoms or grass).
  const LAYER_V = `attribute vec2 a;uniform vec3 m0,m1;uniform vec2 sz;uniform float t,gust,kind;uniform vec4 B[4];uniform float Ba[4];varying vec2 v,d;
float h(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec2 p=a*sz;vec3 q=vec3(p,1.);gl_Position=vec4(dot(m0,q),dot(m1,q),0.,1.);v=a;d=vec2(0.);
if(kind>1.5){float g=sin(t*1.7-p.x*.02+n(p*.02)*4.)*1.7*(1.+gust*1.8)+sin(t*4.1-p.x*.07)*.5;d=-vec2(g+gust*1.5,abs(g)*.25)/sz;}
else{vec2 o=vec2(0.);for(int i=0;i<4;i++){vec2 f=B[i].xy,e=B[i].zw-f;float L=length(e);e/=L;vec2 r=p-f;float u=dot(r,e)/L,s=abs(r.x*e.y-r.y*e.x)/(L*.2+95.),w=clamp(u,0.,1.15);w=w*w*(1.6-.6*w)*exp(-s*s);float g=-Ba[i]*w;o+=vec2(r.x*cos(g)-r.y*sin(g),r.x*sin(g)+r.y*cos(g))-r;}
v=(p+o)/sz;if(kind>.5){float k=n(p*.006)*6.28+n(p*.017+9.)*3.;d=vec2(sin(t*1.05+k)*3.+sin(t*2.6+p.x*.045+k)*1.1-gust*5.,cos(t*.9+k*1.3)*2.4+sin(t*3.1+p.y*.06+k))*(1.+gust*2.)/sz;}}}`;
  // (some phones compute mediump on 16 bits: too coarse to point at one pixel of these pictures)
  const FINE = "#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n";
  const LAYER_F = FINE + `varying vec2 v,d;uniform sampler2D T,M;uniform mat3 K;uniform vec2 who;uniform float al;
void main(){vec4 c=texture2D(T,v-d*dot(texture2D(M,v).rg,who));gl_FragColor=vec4(K*c.rgb,c.a)*al;}`;
  // MESH: the samurai's parts and the sheet, corners worked out here
  const MESH_V = "attribute vec2 a,c;uniform vec3 m0,m1;varying vec2 v;void main(){v=c;vec3 q=vec3(a,1.);gl_Position=vec4(dot(m0,q),dot(m1,q),0.,1.);}";
  const MESH_F = FINE + `varying vec2 v;uniform sampler2D T;uniform mat3 K;uniform vec4 tint;uniform float al;
void main(){vec4 c=texture2D(T,v);gl_FragColor=vec4(mix(K*c.rgb,tint.rgb*c.a,tint.a),c.a)*al;}`;

  // a new canvas each time the screen comes: the one before gave its memory back (free), for good
  const fresh = () => {
    const c = document.createElement("canvas");
    c.className = "skgl";
    c.addEventListener("webglcontextlost", e => { e.preventDefault(); if (c === canvas) giveUp(); });
    return c;
  };
  let canvas = fresh();
  const over = document.createElement("canvas"), pen = over.getContext("2d");
  over.className = "skgl skglfx";
  let gl = null, G = null, wanted = false, ready = false, last = null;  // last: what was drawn last [body, t]

  // compiled in the background: nothing is asked of a program before linked() says it is done, asking
  // would make the page wait
  const program = (vs, fs, names) => {
    const p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([kind, src]) => {
      const s = gl.createShader(kind);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(p, s);
    });
    gl.bindAttribLocation(p, 0, "a");
    gl.bindAttribLocation(p, 1, "c");
    gl.linkProgram(p);
    return { p, U: {}, names };
  };
  const linked = q => {
    const ext = gl.getExtension("KHR_parallel_shader_compile");
    if (ext && !gl.getProgramParameter(q.p, ext.COMPLETION_STATUS_KHR)) return false;
    if (!gl.getProgramParameter(q.p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(q.p) || "sklive: shader");
    q.names.forEach(n => { q.U[n] = gl.getUniformLocation(q.p, n); });
    return true;
  };
  const texture = (src, mip) => {
    const x = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, x);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (mip) gl.generateMipmap(gl.TEXTURE_2D);  // sizes are powers of two
    return x;
  };
  const buffer = (kind, data) => { const b = gl.createBuffer(); gl.bindBuffer(kind, b); gl.bufferData(kind, data, gl.STATIC_DRAW); return b; };
  // a flat grid, its corners from 0 to 1
  const grid = (nx, ny) => {
    const p = [], idx = [];
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) p.push(i / nx, j / ny);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, c = a + nx + 1; idx.push(a, a + 1, c, a + 1, c + 1, c); }
    return { p, points: buffer(gl.ARRAY_BUFFER, new Float32Array(p)), index: buffer(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx)), n: idx.length };
  };
  const small = (w, h, draw) => {
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    draw(c.getContext("2d"), w, h);
    return c;
  };
  // The blade, drawn once on the free strip of the parts' sheet: the steel, its temper line, the brass collar
  const drawBlade = (g, [x, y, w, h]) => {
    const back = u => 12 - 5 * Math.sin(u / 148);
    const outline = () => {
      g.beginPath();
      g.moveTo(0, 9.6);
      for (let u = 0; u <= 214; u += 4) g.lineTo(u, back(u) - 2.6 + u * .004);
      g.lineTo(222, back(222) + .4);
      for (let u = 212; u >= 0; u -= 4) g.lineTo(u, back(u) + 2.7 - u * .003);
      g.closePath();
    };
    g.save();
    g.translate(x, y);
    g.scale(w / 256, h / 24);
    outline();
    const steel = g.createLinearGradient(0, 4, 0, 17);
    steel.addColorStop(0, "#59627f"); steel.addColorStop(.45, "#a9b4cc"); steel.addColorStop(1, "#eef3fb");
    g.fillStyle = steel;
    g.fill();
    g.save();
    g.clip();
    g.strokeStyle = "#fbfdff"; g.lineWidth = 2.2;
    g.beginPath();
    for (let u = 0; u <= 222; u += 2) g.lineTo(u, back(u) + 2.2 + Math.sin(u * .5) * .35 + Math.sin(u * .21) * .4);
    g.stroke();
    g.restore();
    outline();
    g.strokeStyle = "rgba(28,24,48,.75)"; g.lineWidth = .7;
    g.stroke();
    g.fillStyle = "#b98548";
    g.fillRect(-1, 6.5, 8, 6.4);
    g.restore();
  };

  // ── The start: the pictures loaded and decoded, then given to the graphics card ──
  const picture = name => {
    const img = new Image();
    img.src = SK_IMG + name;
    return img;
  };
  const loaded = img => img.decode ? img.decode() : new Promise((ok, no) => { if (img.complete) ok(); else { img.onload = ok; img.onerror = no; } });
  const layer = name => skBack.querySelector(".skl-" + name);
  const opacityMap = (w, h, draw) => ({ w, h, data: small(w, h, draw).getContext("2d").getImageData(0, 0, w, h).data });
  const start = pics => {
    // no antialiasing: the edges are in the pictures' own transparency. And no WebGL worked out by the
    // processor (failIf...): the still pictures are far better then
    gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: true, failIfMajorPerformanceCaveat: true });
    if (!gl) throw new Error("no WebGL");
    if (gl.isContextLost()) throw new Error("context lost");
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    G = {
      layer: program(LAYER_V, LAYER_F, ["m0", "m1", "sz", "t", "gust", "kind", "B", "Ba", "T", "M", "K", "who", "al"]),
      mesh: program(MESH_V, MESH_F, ["m0", "m1", "T", "K", "tint", "al"]),
      fine: grid(56, 38), sail: grid(14, 10),
      uv: buffer(gl.ARRAY_BUFFER, new Float32Array(B.uv)), index: buffer(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(B.index)),
      points: gl.createBuffer(),
    };
    gl.enableVertexAttribArray(0);
    gl.enable(gl.BLEND);
    // the clicks on him and on the sheet are tested on what is painted here (skAlphaMap, sakura.js)
    layer("samurai").skMap = () => opacityMap(128, 192, g => Object.keys(B.SHEET).forEach(n => {
      const s = B.SHEET[n];
      if (s.length > 4) g.drawImage(pics.body, s[0], s[1], s[2], s[3], s[4] / 8, s[5] / 8, s[6] / 8, s[7] / 8);
    }));
    layer("paper").skMap = () => opacityMap(192, 128, g => [pics.turf, pics.sheet, pics.tools].forEach(p => g.drawImage(p, 0, 0, 192, 128)));
  };
  // the pictures go to the graphics card one at a time, a frame between two: the page never freezes
  const upload = (pics, done) => {
    const names = ["wind", "tree", "knoll", "veins", "turf", "sheet", "tools", "body"], of = G;
    const next = () => {
      if (!wanted || G !== of) return;  // the screen left meanwhile
      const n = names.shift();
      if (!n) {
        if (linked(G.layer) && linked(G.mesh)) done(); else requestAnimationFrame(() => attempt(next));
        return;
      }
      G[n] = n === "body" ? texture(small(B.SHEET_W, B.SHEET_H, g => { g.drawImage(pics.body, 0, 0); drawBlade(g, B.SHEET.blade); }), true) : texture(pics[n]);
      requestAnimationFrame(() => attempt(next));
    };
    next();
  };
  // anything refused (a picture, the graphics card) and the still pictures come instead
  const attempt = fn => { try { fn(); } catch (e) { giveUp(); } };
  const giveUp = () => { if (!wanted) return; wanted = false; free(); clear(); over.style.display = "none"; overOn = false; stills(); end(); };
  const stills = () => {  // the still pictures instead
    ready = false;
    skBack.classList.remove("sklive");
    ["samurai", "paper"].forEach(n => { const el = layer(n); if (el && !el.src) el.src = el.dataset.src; });
  };
  const free = () => {
    const lose = gl && !gl.isContextLost() && gl.getExtension("WEBGL_lose_context"), old = canvas;
    gl = G = last = null;
    ready = false;
    spare.length = 0;
    canvas = fresh();
    old.remove();
    if (lose) lose.loseContext();  // the graphics card's memory given back now, not when the browser tidies up
  };

  // ── The samurai's actions ──
  let action = null, time = 0, onEnd = null, cues = [], clock = 0, hold = 0, shake = 0, flash = 0, ghosting = 0;
  const trail = [], ghosts = [], bits = [], rings = [];
  const spare = [];  // the corners of bodies no longer drawn, used again
  const end = () => {
    const done = onEnd;
    action = onEnd = null;
    cues = [];
    time = 0;
    if (done) done();
  };
  const clear = () => { [trail, ghosts, bits, rings].forEach(l => { l.length = 0; }); hold = shake = flash = ghosting = 0; };
  const puff = small(64, 64, g => {
    const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, "rgba(244,226,226,.9)"); r.addColorStop(.5, "rgba(232,206,212,.4)"); r.addColorStop(1, "rgba(232,206,212,0)");
    g.fillStyle = r;
    g.fillRect(0, 0, 64, 64);
  });
  const throwBits = (x, y, n, speed, hot, fall, up) => {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283, s = speed * (.25 + Math.random()), dx = hot ? 0 : (Math.random() - .5) * 340;
      bits.push({ x: x + dx, y: y + (hot ? 0 : ground(x + dx, x)), vx: Math.cos(a) * s, vy: Math.sin(a) * s - up, life: .25 + Math.random() * .4, age: 0, hot, fall, size: 2 + Math.random() * 4 });
    }
  };
  // his space on the window: skMat is set at every frame
  let mat = at(0, 0);
  const onWindow = p => [mat[0] * p[0] + mat[2], mat[4] * p[1] + mat[5]];
  // the petals of the air blown away from a hit
  const blow = (p, k) => {
    const [x, y] = onWindow(p), reach = 1100 * mat[0];
    skPetals.forEach(q => {
      const dx = q.x - x, dy = q.y - y, d = Math.hypot(dx, dy) || 1, f = k * 420 * Math.exp(-d / reach);
      q.vx += dx / d * f;
      q.vy += dy / d * f - f * .15;
    });
  };
  // a cut across the air: the white crescent and the petals it halves (skSlash, skpetals.js)
  const slash = (p, angle, k) => {
    const [x, y] = onWindow(p), l = 520 * k * mat[0], dx = Math.cos(angle) * l, dy = Math.sin(angle) * l;
    skSlash(x - dx, y - dy, x + dx, y + dy);
  };
  const thud = k => { skTone(70, .5, { gain: .22 * k, glide: .5 }); skNoise(.35, 220, "lowpass", .5 * k, 0, .7, 3); };
  const EVENTS = {
    draw() { skSteel(0); },
    cut() { skNoise(.24, 2400, "bandpass", .4, 0, .8, 3); },
    swish() { skNoise(.3, 1500, "bandpass", .2, 0, .8, 2); },
    click() { skTone(1760, .12, { type: "square", gain: .04 }); skNoise(.05, 5000, "highpass", .2); },
    dash(b) { ghosting = .22; throwBits(615 + b.q.rx, 1470 + ground(555 + b.q.rx, 555), 22, 360, false, 300, 120); },
    dust(b) { throwBits(555 + b.q.rx, 1480 + ground(555 + b.q.rx, 555), 40, 420, false, 500, 160); },
    hit(b) { const p = B.edge(b)[1]; hold = .07; shake = 5; blow(p, 1); slash(p, b.q.sw + 1.4, .8); skSteel(0); },
    big(b) { const p = B.edge(b)[1]; hold = .13; shake = 8; flash = .12; blow(p, 1.7); slash([p[0] + 140, p[1]], b.q.sw, 1.5); skSteel(0); thud(.5); },
    spark(b) { const [h, p] = B.edge(b), m = [(h[0] + p[0]) / 2, (h[1] + p[1]) / 2]; hold = .08; shake = 6; flash = .08; throwBits(m[0], m[1], 60, 1300, true, 1400, 150); blow(m, .7); skTone(2093, .8, { gain: .07 }); skSteel(0); },
    slam(b) {
      const x = B.edge(b)[1][0], y = 1490 + ground(x, 555);
      hold = .13; shake = 12; flash = .14;
      rings.push({ x, y, t: 0 });
      throwBits(x, y, 80, 900, false, 1500, 520);
      throwBits(x, y, 36, 1100, true, 1600, 500);
      blow([x, y], 2.4);
      skSteel(0);
      thud(1);
    },
  };
  const boughs = BOUGHS.map(() => ({ a: 0, v: 0 }));
  let gust = 0;
  const live = (dt, t) => {
    // the time of the action, almost stopped for an instant at each hit
    let d = dt;
    if (hold > 0) { hold -= dt; d *= .06; }
    if (action) {
      // the trail of the blade: its edge followed in small steps between two images
      const n = Math.max(2, Math.ceil(d / .003)), before = time;
      for (let i = 1; i <= n; i++) {
        const b = B.pose(action, before + d * i / n, t), side = b.q.flip < 0, last = trail[trail.length - 1];
        if (b.q.vis > .5) {
          const [near, tip] = B.edge(b), joined = last && !last.gap && last.side === side;
          trail.push({ near, tip, t: clock + d * i / n, side, joined, speed: joined ? Math.hypot(tip[0] - last.tip[0], tip[1] - last.tip[1]) / (d / n || 1) : 0 });
        } else if (last) last.gap = true;
      }
      time += d;
      const b = B.pose(action, time, t);
      B.ACTIONS[action].ev.forEach(([when, what]) => { if (when > before && when <= time) EVENTS[what](b); });
      const said = cues.filter(([when]) => when > before && when <= time);
      if (time >= B.ACTIONS[action].len) end();
      said.forEach(([, call]) => call());
    }
    clock += d;
    while (trail.length && clock - trail[0].t > .15) trail.shift();
    const b = B.pose(action, time, t);
    B.cloth(b, t, Math.max(1e-4, d), .35 + skWind * .9);
    if (last && ghosts.every(q => q.body !== last[0])) spare.push(last[0].points);
    const body = B.mesh(b, spare.pop());
    ghosting -= d;
    if (ghosting > 0 && d > dt * .5) ghosts.push({ body, t: clock });
    while (ghosts.length && clock - ghosts[0].t > .26) spare.push(ghosts.shift().body.points);
    shake *= Math.exp(-dt * 9);
    flash *= Math.exp(-dt * 11);
    for (let i = bits.length; i--;) {
      const q = bits[i];
      q.age += d;
      q.vy += q.fall * d;
      q.vx *= Math.exp(-d * 2.5); q.vy *= Math.exp(-d * 1.5);
      q.x += q.vx * d; q.y += q.vy * d;
      if (q.age > q.life) bits.splice(i, 1);
    }
    for (let i = rings.length; i--;) { rings[i].t += d; if (rings[i].t > .6) rings.splice(i, 1); }
    // each bough a spring, pushed by the breeze and the gusts
    gust = skMix(gust, skClamp((skWind - .34) * 1.6, 0, 1), Math.min(1, dt * 3));
    boughs.forEach((q, i) => {
      const k = BOUGHS[i][4], push = .010 * Math.sin(t * (.7 + i * .13) + i * 2) + .004 * Math.sin(t * 1.9 + i) - gust * .03;
      q.v += dt * ((push * k - q.a) * 26 - q.v * 2.2);
      q.a += dt * q.v;
    });
    return body;
  };

  // ── The sheet of paper: held by the stone and the inkstone, its free corners beat; clicked, it
  // flies off (skplay.js puts .fly then .back on the still layer), and comes back ──
  // [seconds, across (in windows), up, turn (degrees)], the same way as in css/sakura.css
  const AWAY = [[0, 0, 0, 0], [.9, -.06, -.14, -40], [2.2, -.4, -.3, -200], [4.4, -1.3, -.45, -480]];
  const HOME = [[0, .2, -.7, 260], [1.6, .08, -.4, 90], [2.8, -.02, -.12, -15], [3.4, .01, -.03, 6], [4, 0, 0, 0]];
  let flight = "", flown = 0;
  const flying = dt => {
    const el = layer("paper"), now = el.classList.contains("fly") ? "fly" : el.classList.contains("back") ? "back" : "";
    if (now !== flight) { flight = now; flown = 0; }
    if (!flight) return null;
    flown += dt;
    const K = flight === "fly" ? AWAY : HOME;
    let i = 1;
    while (i < K.length - 1 && K[i][0] < flown) i++;
    const u = skSmooth(K[i - 1][0], K[i][0], flown);
    return [1, 2, 3].map(j => skMix(K[i - 1][j], K[i][j], u));
  };
  const sail = t => {
    const g = G.sail.p, o = G.sail.now || (G.sail.now = new Float32Array(g.length));
    for (let i = 0; i < o.length; i += 2) {
      const x = g[i] * 918, y = g[i + 1] * 612;  // the size it was cut at
      const free_ = Math.min(1, skSmooth(330, 40, x) * skSmooth(190, 330, y) + .6 * skSmooth(330, 500, y) * (1 - skSmooth(520, 640, x)));
      const lift = (.4 + skWind) * (9 * Math.sin(t * 5 - x * .016 - y * .01) + 6 * Math.sin(t * 8.3 - x * .03)) + gust * 26 + shake * 1.5;
      o[i] = (x + free_ * (lift * .35 + gust * 8)) * 768 / 918;
      o[i + 1] = (y - free_ * Math.max(-3, lift)) * 768 / 918;
    }
    return o;
  };

  // ── Drawing ──
  let clip = null, tint = null;
  const matrix = (U, m) => {
    const c = mul(clip, m);
    gl.uniform3f(U.m0, c[0], c[1], c[2]);
    gl.uniform3f(U.m1, c[3], c[4], c[5]);
  };
  const bind = (unit, tex) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, tex); };
  const NONE = new Float32Array(4), BENT = new Float32Array(4), AS_IS = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]), PLACES = new Float32Array(BOUGHS.reduce((l, b) => l.concat(b.slice(0, 4)), []));
  // kind: 0 a picture as it is (carried by the boughs if bend), 1 blossoms, 2 grass
  const picture_ = (tex, m, w, h, kind, bend, alpha = 1, K = tint) => {
    const U = G.layer.U;
    matrix(U, m);
    gl.uniform2f(U.sz, w, h);
    gl.uniform1f(U.kind, kind);
    gl.uniform1fv(U.Ba, bend ? BENT : NONE);
    gl.uniform1f(U.al, alpha);
    gl.uniformMatrix3fv(U.K, false, K);
    gl.uniform2f(U.who, kind === 1 ? 1 : 0, kind === 2 ? 1 : 0);  // the mask's channel: blossoms, grass
    bind(1, G.wind);
    bind(0, tex);
    gl.drawElements(gl.TRIANGLES, G.fine.n, gl.UNSIGNED_SHORT, 0);
  };
  const useLayers = t => {
    const U = G.layer.U;
    gl.useProgram(G.layer.p);
    gl.disableVertexAttribArray(1);
    gl.bindBuffer(gl.ARRAY_BUFFER, G.fine.points);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, G.fine.index);
    gl.uniform1i(U.T, 0);
    gl.uniform1i(U.M, 1);
    gl.uniform1f(U.t, t % 3000);
    gl.uniform1f(U.gust, gust);
    gl.uniform4fv(U.B, PLACES);
  };
  const mesh = (tex, m, points, uv, index, parts, alpha = 1, colour = [0, 0, 0, 0]) => {
    const U = G.mesh.U;
    gl.useProgram(G.mesh.p);
    gl.enableVertexAttribArray(1);
    gl.bindBuffer(gl.ARRAY_BUFFER, G.points);
    gl.bufferData(gl.ARRAY_BUFFER, points, gl.DYNAMIC_DRAW);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, uv);
    gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, index);
    matrix(U, m);
    gl.uniform1i(U.T, 0);
    gl.uniformMatrix3fv(U.K, false, tint);
    gl.uniform4f(U.tint, colour[0], colour[1], colour[2], colour[3]);
    bind(0, tex);
    parts.forEach(([first, count, a]) => {
      gl.uniform1f(U.al, alpha * a);
      gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, first * 2);
    });
  };
  const draw = (body, t, dt) => {
    const { W, H } = skLay, fit = (H + SK_PAD) / SK_BH, x0 = W + SK_PAD - SK_BW * fit, y0 = H + SK_PAD - SK_BH * fit;
    // the hits shake the near ground (its pictures reach further than the window: no edge shows)
    const k = Math.min(8, shake * H / 900), sx = Math.sin(t * 71) * k, sy = Math.cos(t * 83) * k;
    const plane = depth => at(x0 - skPar.x * depth + sx, y0 + skPar.y * depth * .6 + sy, fit);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    clip = [2 / W, 0, -1, 0, -2 / H, 1];
    boughs.forEach((q, i) => { BENT[i] = q.a; });
    last = [body, t];
    useLayers(t);
    const crown = mul(plane(15), at(0, -190)), near = plane(17), corner = mul(near, at(PAPER[0], PAPER[1], PAPER[2]));
    picture_(G.tree, crown, SK_BW, SK_BH, 1, true);
    const lamp = skSmooth(.3, .8, skL.night);
    if (lamp > .01) {  // the veins of light: added, as light is, only over the wood
      gl.blendFuncSeparate(gl.DST_ALPHA, gl.ONE_MINUS_SRC_COLOR, gl.ZERO, gl.ONE);
      picture_(G.veins, crown, SK_BW, SK_BH, 0, true, lamp * (.65 + .15 * Math.sin(t * .8)), AS_IS);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    }
    picture_(G.knoll, mul(near, at(0, 60)), SK_BW, SK_BH, 2, false);
    picture_(G.turf, corner, 768, 512, 0, false);
    const off = flying(dt), all = [[0, G.sail.n, 1]];
    const paper = m => mesh(G.sheet, m, sail(t), G.sail.points, G.sail.index, all);
    if (!off) paper(corner);
    useLayers(t);
    picture_(G.tools, corner, 768, 512, 0, false);
    mat = mul(near, at(HE[0], HE[1], HE[2]));
    ghosts.forEach(q => mesh(G.body, mat, q.body.points, G.uv, G.index, q.body.parts, .34 * (1 - (clock - q.t) / .26), [1, .62, .8, .62]));
    mesh(G.body, mat, body.points, G.uv, G.index, body.parts);
    if (off && off[0] > -1.25) {
      const a = off[2] * Math.PI / 180, cx = 330, cy = 250;
      const spin = mul(mul(at(cx, cy), [Math.cos(a), -Math.sin(a), 0, Math.sin(a), Math.cos(a), 0]), at(-cx, -cy));
      paper(mul(mul(at(off[0] * W, off[1] * H), corner), spin));
    }
  };

  // Over it: the trail of the blade, dust, sparks, the shock wave, a brief light
  let overOn = false;
  const TRAIL = [[.10, "255,120,180", .10], [.25, "255,140,190", .12], [.40, "255,160,204", .14], [.54, "255,186,216", .17], [.67, "255,208,228", .2], [.78, "255,226,238", .26], [.88, "255,244,250", .45], [.95, "255,255,255", .85]];
  const drawOver = () => {
    const busy = trail.length || bits.length || rings.length || flash > .01;
    if (busy !== overOn) { overOn = busy; over.style.display = busy ? "block" : "none"; }
    if (!busy) return;
    pen.setTransform(1, 0, 0, 1, 0, 0);
    pen.clearRect(0, 0, over.width, over.height);
    pen.setTransform(mat[0], 0, 0, mat[4], mat[2], mat[5]);
    const on = (q, k) => [skMix(q.near[0], q.tip[0], k), skMix(q.near[1], q.tip[1], k)];
    TRAIL.forEach(([from, colour, a]) => {
      for (let i = 1; i < trail.length; i++) {
        const p = trail[i - 1], q = trail[i];
        if (!q.joined) continue;
        const age = skClamp((clock - q.t) / .15, 0, 1), alpha = a * skClamp((q.speed - 3200) / 5200, 0, 1) * Math.pow(1 - age, 1.3);
        if (alpha < .01) continue;
        const k = skMix(from, 1, age * .8);
        pen.fillStyle = `rgba(${colour},${alpha.toFixed(3)})`;
        pen.beginPath();
        [on(p, k), on(p, 1), on(q, 1), on(q, k)].forEach((c, j) => { if (j) pen.lineTo(c[0], c[1]); else pen.moveTo(c[0], c[1]); });
        pen.fill();
      }
    });
    rings.forEach(q => {
      const k = q.t / .6, r = 1200 * (1 - Math.pow(1 - k, 3));
      [[60, "255,170,205"], [18, "255,255,255"]].forEach(([w, colour]) => {
        pen.strokeStyle = `rgba(${colour},${((1 - k) * (1 - k) * .9).toFixed(3)})`;
        pen.lineWidth = w * (1 - k) + .1;
        pen.beginPath();
        pen.ellipse(q.x, q.y, r, r * .2, -.36, 0, 6.2832);
        pen.stroke();
      });
    });
    bits.forEach(q => {
      const k = Math.max(0, 1 - q.age / q.life);
      if (q.hot) {
        pen.strokeStyle = `rgba(255,${200 + 40 * k | 0},${120 + 120 * k | 0},${k.toFixed(3)})`;
        pen.lineWidth = q.size * 1.3;
        pen.beginPath();
        pen.moveTo(q.x, q.y);
        pen.lineTo(q.x - q.vx * .03, q.y - q.vy * .03);
        pen.stroke();
      } else {
        const r = q.size * (7 + 20 * (1 - k));
        pen.globalAlpha = .38 * k;
        pen.drawImage(puff, q.x - r, q.y - r * .7, 2 * r, 1.4 * r);
        pen.globalAlpha = 1;
      }
    });
    if (flash > .01) {
      pen.setTransform(1, 0, 0, 1, 0, 0);
      pen.fillStyle = `rgba(255,240,246,${flash.toFixed(3)})`;
      pen.fillRect(0, 0, over.width, over.height);
    }
  };

  const fitCanvas = () => {
    const d = Math.min(window.devicePixelRatio || 1, 1.5) * scale;
    canvas.width = Math.round(skLay.W * d);
    canvas.height = Math.round(skLay.H * d);
    over.width = skLay.W;
    over.height = skLay.H;
    if (last) { draw(last[0], last[1], 0); drawOver(); }  // a canvas given a size is emptied: never shown so
  };
  // Below about 40 images a second, twice in a row (80 images each): a smaller canvas, twice, then
  // one drawing out of two, then, under 10 a second, the still pictures. But a phone saving its battery holds every page
  // at 30 images a second, however light it is: if a smaller canvas changes nothing, its size comes
  // back and it is left alone, unless it is slower than that hold.
  // sum and count: the real time between the browser's images (dt is cut at .05 s, sakura.js)
  let scale = 1, every = 1, turnNo = 0, sum = 0, count = 0, seen = 0, late = false, before = 0, held = false;
  const rested = () => { sum = count = seen = 0; late = false; };
  const keepUp = t => {
    const gap = t - seen;
    seen = t;
    if (gap <= 0 || gap > .5) return;  // the first one, or a page that was hidden
    sum += gap;
    if (++count < 80) return;
    const mean = sum / count;
    sum = count = 0;
    if (before) {  // the canvas has just been made smaller, for a mean of `before`: was it worth it?
      const better = mean < before * .9;
      before = 0;
      if (!better) {
        scale /= .75;
        fitCanvas();
        held = true;
      }
    }
    if (mean < .025) { late = false; return; }
    if (held && mean < .037) return;
    if (!late) { late = true; return; }
    late = false;
    if (scale > .6 && !held) { before = mean; scale *= .75; fitCanvas(); }
    else if (every === 1) every = 2;
    else if (mean > .1) giveUp();
  };
  let due = 0;  // the time not drawn yet

  skPart({
    on() {
      // the still pictures the canvas replaces are not even loaded, unless it cannot run (skscene.js
      // has just asked for the others)
      wanted = !skStill() && !!window.WebGLRenderingContext;
      if (!wanted) { stills(); return; }
      const pics = { tree: layer("tree"), veins: layer("veins"), knoll: layer("knoll") };
      ["body", "turf", "sheet", "tools"].forEach(n => { pics[n] = picture(n + ".webp"); });
      pics.wind = picture("wind.png");
      const show = () => {
        skGroups.right.before(canvas);
        skLand.append(over);
        B.reset();
        clear();
        over.style.display = "none";
        overOn = false;
        rested();
        due = 0;
        fitCanvas();
        stand();
        this.light();
        ready = true;
        const t = performance.now() / 1000;
        draw(live(1 / 60, t), t, 0);
        skBack.classList.add("sklive");  // the still layers hide as the canvas shows
      };
      Promise.all(Object.keys(pics).map(k => loaded(pics[k]))).then(() => {
        if (!wanted || G) return;
        start(pics);
        upload(pics, show);
      }).catch(giveUp);
    },
    off() {
      wanted = false;
      onEnd = null;
      end();
      clear();
      free();
      skBack.classList.remove("sklive");
      over.remove();
    },
    resize() { if (ready) { stand(); fitCanvas(); } },
    light() {
      const m = skTintRows(skL);  // rows; WebGL takes columns
      tint = new Float32Array([m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]]);
    },
    frame(dt, t) {
      if (!ready) return;
      if (!dt) { if (last) draw(last[0], t, 0); return; }  // reduced motion asked for meanwhile: the light only
      keepUp(t);
      if (!ready) return;  // too slow: the still pictures are back
      due += dt;
      // a 120 or 144 Hz screen: one image out of two is plenty
      if (due < .0105 || ++turnNo % every) return;
      const d = Math.min(.05 * every, due), body = live(d, t);
      due = 0;
      draw(body, t, d);
      drawOver();
    },
  });
  return {
    act(name, done, calls = []) {
      if (!ready || action) return false;
      action = name;
      cues = calls;
      time = 0;
      onEnd = done;
      return true;
    },
    shake() { boughs.forEach((q, i) => { q.v += (i % 2 ? -.16 : .16) * BOUGHS[i][4]; }); },
    ready: () => ready,
  };
})();
