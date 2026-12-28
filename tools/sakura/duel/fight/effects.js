// ── Light, smoke and shock: what makes a blow felt ──
// Everything here is drawn by the graphics card, in the room, with the fighters:
// - particles (P_): one sheet of small drawings, one draw call, lights added to the picture, smoke and stones laid over it;
// - the last pass over the whole picture (post): bright things glow, a shock bends what is behind it, colours part, the edges
//   blur away from the blow. Only while something asks for it: the rest of the time the picture goes straight to the screen;
// - an impact image (impact): for a few images all is black, white and one colour, as in animated films.
// back to the pictures drawn by draw(): its program, its square
const quads_ = () => {
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
};
const SPR = {
  glow: 0,
  streak: 1,
  flame: 2,
  smoke: 3,
  ring: 4,
  flare: 5,
  petal: 6,
  rock: 7,
  crack: 8,
  arc: 9,
  bolt: 10,
  dot: 11,
  splash: 12,
  burst: 13,
  leaf: 14,
  shock: 15
};
// the big ones fill the screen in a super: twice as fine, but on a phone
const atlas_ = () => {
  const Z = Math.min(innerWidth, innerHeight) < 500 ? 256 : 512,
    c = mk(Z * 4, Z * 8),
    g = c.getContext("2d"),
    r = R(77),
    at = (n, f) => {
      const i = SPR[n];
      g.save();
      g.beginPath();
      g.rect((i % 4) * Z, (i >> 2) * Z, Z, Z);
      g.clip();
      g.translate((i % 4) * Z + Z / 2, (i >> 2) * Z + Z / 2);
      g.scale(Z / 256, Z / 256);
      f();
      g.restore();
    },
    grad = (L, q = 124) => {
      const h = g.createRadialGradient(0, 0, 0, 0, 0, q);
      for (const [k, a] of L) h.addColorStop(k, `rgba(255,255,255,${a})`);
      g.fillStyle = h;
      g.fillRect(-128, -128, 256, 256);
    },
    poly = (P, cc) => {
      g.fillStyle = cc;
      g.beginPath();
      P.forEach(([x, y]) => g.lineTo(x, y));
      g.closePath();
      g.fill();
    };
  at("glow", () =>
    grad([
      [0, 1],
      [0.12, 0.72],
      [0.35, 0.28],
      [0.68, 0.07],
      [1, 0]
    ])
  );
  at("streak", () => {
    g.fillStyle = "#fff";
    g.beginPath();
    g.moveTo(-122, 0);
    g.quadraticCurveTo(40, -15, 122, 0);
    g.quadraticCurveTo(40, 15, -122, 0);
    g.fill();
  });
  at("flame", () => {
    for (const [k, cc] of [
      [1, "rgba(255,255,255,.55)"],
      [0.66, "#fff"]
    ]) {
      g.fillStyle = cc;
      g.beginPath();
      g.moveTo(8 * k, -118 * k + 24 * (1 - k));
      g.bezierCurveTo(6 * k, -40 * k, 74 * k, -8 * k, 58 * k, 52 * k + 30 * (1 - k));
      g.bezierCurveTo(44 * k, 112 * k, -46 * k, 112 * k, -60 * k, 52 * k + 30 * (1 - k));
      g.bezierCurveTo(-70 * k, 8 * k, -20 * k, -6 * k, -34 * k, -58 * k + 20 * (1 - k));
      g.bezierCurveTo(-6 * k, -54 * k, -2 * k, -84 * k, 8 * k, -118 * k + 24 * (1 - k));
      g.fill();
    }
  });
  // smoke as it is painted: round masses, one lit side, one shaded
  at("smoke", () => {
    const B = [
        [-44, 22, 56],
        [40, 26, 60],
        [-6, -34, 64],
        [-62, -22, 38],
        [60, -22, 42],
        [0, 34, 66]
      ],
      all = (dx, dy, q, cc) => {
        g.fillStyle = cc;
        for (const [x, y, s] of B) {
          g.beginPath();
          g.arc(x + dx, y + dy, s * q, 0, TAU);
          g.fill();
        }
      };
    all(0, 0, 1, "#8d86ad");
    g.save();
    g.beginPath();
    for (const [x, y, s] of B) {
      g.moveTo(x + s, y);
      g.arc(x, y, s, 0, TAU);
    }
    g.clip();
    all(-9, -13, 0.94, "#cbc6e2");
    all(-20, -28, 0.72, "#fff");
    g.restore();
  });
  at("ring", () => {
    g.lineWidth = 5;
    for (let i = 0; i < 48; i++) {
      g.strokeStyle = "#fff";
      g.lineWidth = 3 + 5 * Math.abs(Math.sin(i * 0.41));
      g.beginPath();
      g.arc(0, 0, 112, (i / 48) * TAU, ((i + 1.2) / 48) * TAU);
      g.stroke();
    }
  });
  at("flare", () => {
    grad([
      [0, 0.9],
      [0.1, 0.5],
      [0.3, 0.12],
      [1, 0]
    ]);
    for (const [a, l, w] of [
      [0, 122, 9],
      [Math.PI / 2, 122, 9],
      [Math.PI / 4, 58, 5],
      [-Math.PI / 4, 58, 5]
    ]) {
      g.save();
      g.rotate(a);
      poly(
        [
          [-l, 0],
          [0, -w],
          [l, 0],
          [0, w]
        ],
        "#fff"
      );
      g.restore();
    }
  });
  at("petal", () => {
    g.fillStyle = "#ff9cc4";
    g.beginPath();
    g.moveTo(-100, 0);
    g.bezierCurveTo(-60, -70, 50, -76, 96, -24);
    g.lineTo(72, 0);
    g.lineTo(96, 24);
    g.bezierCurveTo(50, 76, -60, 70, -100, 0);
    g.fill();
    g.fillStyle = "#ffd3e4";
    g.beginPath();
    g.moveTo(-86, -4);
    g.bezierCurveTo(-46, -54, 44, -58, 84, -22);
    g.lineTo(64, -2);
    g.bezierCurveTo(0, -26, -50, -16, -86, -4);
    g.fill();
  });
  at("rock", () => {
    const P = [
      [-78, -20],
      [-30, -74],
      [44, -66],
      [86, -8],
      [58, 62],
      [-20, 78],
      [-74, 38]
    ];
    poly(P, "#1a1138");
    poly(
      P.map(([x, y]) => [x * 0.88, y * 0.88]),
      "#4b3f77"
    );
    poly(
      [
        [-68, -18],
        [-26, -64],
        [38, -58],
        [6, -10],
        [-40, 6]
      ],
      "#8f86bd"
    );
    poly(
      [
        [6, -10],
        [38, -58],
        [74, -8],
        [50, 54],
        [14, 30]
      ],
      "#332a5a"
    );
  });
  // ground split open, seen from above (it is flattened when laid down)
  at("crack", () => {
    for (let i = 0; i < 13; i++) {
      const a = (i / 13) * TAU + r() * 0.3,
        l = 70 + r() * 54,
        P = [],
        Q = [];
      let x = 0,
        y = 0,
        b = a;
      for (let j = 0; j <= 5; j++) {
        const w = (1 - j / 5) * 8 + 0.6;
        P.push([x - Math.sin(b) * w, y + Math.cos(b) * w]);
        Q.unshift([x + Math.sin(b) * w, y - Math.cos(b) * w]);
        b = a + (r() - 0.5) * 1.1;
        x += (Math.cos(b) * l) / 5;
        y += (Math.sin(b) * l) / 5;
      }
      poly(P.concat(Q), "#120a26");
    }
    poly(
      [...Array(16)].map((_, i) => [Math.cos((i / 16) * TAU) * (20 + r() * 16), Math.sin((i / 16) * TAU) * (20 + r() * 16)]),
      "#120a26"
    );
  });
  // a cut of light: thick in its middle, eaten away behind
  at("arc", () => {
    g.fillStyle = "#fff";
    g.beginPath();
    g.arc(-40, 0, 150, -1.02, 1.02);
    g.arc(-92, 0, 178, 0.78, -0.78, true);
    g.fill();
    g.globalCompositeOperation = "destination-out";
    for (let i = 0; i < 34; i++) {
      const a = -1 + r() * 2,
        q = 100 + r() * 30;
      g.save();
      g.rotate(a * 0.8);
      g.globalAlpha = 0.4 + r() * 0.6;
      poly(
        [
          [q - 70, 0],
          [q - 20, -1.5 - r() * 3],
          [q + 6, 0],
          [q - 20, 2]
        ],
        "#000"
      );
      g.restore();
    }
  });
  at("bolt", () => {
    for (const [w, cc] of [
      [13, "rgba(255,255,255,.35)"],
      [5, "#fff"]
    ]) {
      g.strokeStyle = cc;
      g.lineWidth = w;
      g.lineJoin = "miter";
      g.beginPath();
      g.moveTo(-124, 0);
      [
        [-86, -22],
        [-60, 16],
        [-26, -26],
        [-4, 20],
        [34, -18],
        [60, 24],
        [88, -12],
        [124, 0]
      ].forEach(([x, y]) => g.lineTo(x, y));
      g.stroke();
    }
  });
  at("dot", () => {
    g.fillStyle = "#fff";
    g.beginPath();
    g.arc(0, 0, 92, 0, TAU);
    g.fill();
  });
  at("splash", () => {
    g.fillStyle = "#fff";
    g.beginPath();
    g.moveTo(-122, 2);
    g.bezierCurveTo(-40, -12, 10, -52, 70, -44);
    g.bezierCurveTo(126, -34, 126, 36, 70, 44);
    g.bezierCurveTo(8, 50, -40, 14, -122, 2);
    g.fill();
  });
  at("burst", () => {
    const P = [];
    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * TAU,
        q = i % 2 ? 34 + r() * 10 : 78 + r() * 46;
      P.push([Math.cos(a) * q, Math.sin(a) * q]);
    }
    poly(P, "#fff");
  });
  at("leaf", () => {
    poly(
      [
        [-124, 0],
        [0, -5],
        [124, 0],
        [0, 5]
      ],
      "#fff"
    );
  });
  at("shock", () =>
    grad(
      [
        [0, 0],
        [0.62, 0],
        [0.8, 0.35],
        [0.9, 0.95],
        [0.95, 0.3],
        [1, 0]
      ],
      126
    )
  );
  artSprites(g, at, r);
  return tex(c);
};
const FX_ = (() => {
  const mkp = (V, F) => {
      const p = gl.createProgram();
      for (const [k, s] of [
        [gl.VERTEX_SHADER, V],
        [gl.FRAGMENT_SHADER, F]
      ]) {
        const h = gl.createShader(k);
        gl.shaderSource(h, s);
        gl.compileShader(h);
        if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h));
        gl.attachShader(p, h);
      }
      ["a", "c", "e", "s_"].forEach((n, i) => gl.bindAttribLocation(p, i, n));
      gl.linkProgram(p);
      return p;
    },
    un = (p, L) => Object.fromEntries(L.map(n => [n, gl.getUniformLocation(p, n)]));
  const part = mkp(
    "attribute vec2 a,c;attribute vec4 e;varying vec2 v;varying vec4 q;void main(){v=c;q=e;gl_Position=vec4(a,0.,1.);}",
    "precision highp float;varying vec2 v;varying vec4 q;uniform sampler2D T;void main(){vec4 c=texture2D(T,v);gl_FragColor=vec4(c.rgb*q.rgb,c.a*q.a);}"
  );
  const full = "attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0.,1.);}";
  const thr = mkp(
    full,
    "precision highp float;varying vec2 v;uniform sampler2D T;uniform vec2 r;void main(){vec3 o=vec3(0);for(int i=0;i<4;i++){vec2 d=vec2(i==0||i==2?-1.:1.,i<2?-1.:1.);vec3 c=texture2D(T,v+d*r).rgb;float l=max(c.r,max(c.g,c.b));o+=c*smoothstep(.8,1.,l);}gl_FragColor=vec4(o*.25,1.);}"
  );
  const blur = mkp(
    full,
    "precision highp float;varying vec2 v;uniform sampler2D T;uniform vec2 r;void main(){vec3 o=texture2D(T,v).rgb*.2;for(int i=1;i<5;i++){float f=float(i),w=.2-.038*f;o+=(texture2D(T,v+r*f*1.6).rgb+texture2D(T,v-r*f*1.6).rgb)*w;}gl_FragColor=vec4(o*.72,1.);}"
  );
  const last = mkp(
    full,
    `precision highp float;varying vec2 v;uniform sampler2D T,B;uniform vec2 r,c;uniform float ab,rb,glow,sat,vig;uniform vec4 w[3];
void main(){vec2 u=v,as=vec2(r.x/r.y,1.);for(int i=0;i<3;i++){vec2 d=(u-w[i].xy)*as;float L=length(d)+.0001,q=(L-w[i].z)/(.035+.12*w[i].z);u-=d/L/as*exp(-q*q)*w[i].w;}
 vec2 k=u-c;vec3 o;if(ab+rb<.0004)o=texture2D(T,u).rgb;else{o=vec3(0);for(int i=0;i<8;i++){float f=float(i)/7.;vec2 s=u-k*rb*f,a=k*ab*(.4+f);o+=vec3(texture2D(T,s+a).r,texture2D(T,s).g,texture2D(T,s-a).b);}o/=8.;}
 o+=texture2D(B,u).rgb*glow;o=mix(vec3(dot(o,vec3(.3,.59,.11))),o,sat);vec2 e=(v-.5)*2.;o*=1.-vig*smoothstep(.45,1.5,dot(e,e));gl_FragColor=vec4(o,1.);}`
  );
  return {
    mkp,
    un,
    part,
    pU: un(part, ["T"]),
    thr,
    tU: un(thr, ["T", "r"]),
    blur,
    bU: un(blur, ["T", "r"]),
    last,
    lU: un(last, ["T", "B", "r", "c", "ab", "rb", "glow", "sat", "vig", "w[0]", "w[1]", "w[2]"]),
    vb: gl.createBuffer(),
    tex: null,
    buf: null
  };
})();
// ── particles ──
let PP = [];
const PMAX = 1400,
  PV = new Float32Array(PMAX * 6 * 8);
const rgbOf = s => (typeof s === "string" ? s.split(",").map(n => +n / 255) : s);
// k: the drawing; x y, vx vy, g what pulls it down, drag; l its life, w8 what it waits; s0 s1 its size from birth to death (e: how fast it
// grows), asp its width for its height; ro vr its turn, al how strong, add 1: a light, 0: laid over; run: drawn out along its way; back: behind them
const P_ = (k, x, y, l, s0, s1, o = {}) => {
  if (mgOurs(o)) return mgLight(k, x, y, l, s0, s1, o);
  if (PP.length >= PMAX) return;
  const p = {
    k: SPR[k],
    x,
    y,
    a: -(o.w8 || 0),
    l,
    s0,
    s1,
    vx: 0,
    vy: 0,
    g: 0,
    drag: 0,
    ro: 0,
    vr: 0,
    al: 1,
    add: 1,
    asp: 1,
    run: 0,
    rgb: [1, 1, 1],
    e: 0.5,
    fade: 1,
    ...o
  };
  p.rgb = rgbOf(p.rgb);
  PP.push(p);
  return p;
};
const stepFx = dt => {
  for (let i = PP.length; i--;) {
    const p = PP[i];
    p.a += dt;
    if (p.a >= p.l) {
      PP[i] = PP[PP.length - 1];
      PP.pop();
      continue;
    }
    if (p.a < 0) continue;
    const q = Math.exp(-dt * p.drag);
    p.vx *= q;
    p.vy = p.vy * q + p.g * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.ro += p.vr * dt;
    if (p.to) {
      const u = p.a / p.l,
        t = p.to;
      p.x = lerp(p.x0, t[0], u * u);
      p.y = lerp(p.y0, t[1], u * u);
    }
    if (p.floor && p.y > F0 - p.floor) {
      p.y = F0 - p.floor;
      p.vy *= -0.42;
      p.vx *= 0.6;
      p.vr *= 0.5;
    }
  }
};
const drawFx = (view, back) => {
  let n = 0;
  const m = mul(CLIP, view);
  for (const p of PP) {
    if (!!p.back !== back || p.a < 0) continue;
    const u = p.a / p.l,
      z = p.pop
        ? p.s1 * (u < 0.3 ? 0.45 + 0.55 * Math.sin(((u / 0.3) * Math.PI) / 2) : 1 - Math.pow((u - 0.3) / 0.7, 1.7))
        : lerp(p.s0, p.s1, Math.pow(u, p.e)),
      al = p.al * Math.min(1, (1 - u) * (p.fade === 1 ? 1.6 : p.fade)) * (p.in ? Math.min(1, p.a / p.in) : 1);
    if (al < 0.004 || z < 0.5) continue;
    let ro = p.ro,
      sx = z * p.asp,
      sy = z;
    if (p.run) {
      const v = Math.hypot(p.vx, p.vy);
      ro = Math.atan2(p.vy, p.vx);
      sx = z + v * p.run;
      sy = z * p.asp;
    }
    const c = Math.cos(ro),
      s = Math.sin(ro),
      fl = p.flat || 1,
      U0 = (p.k % 4) / 4 + 0.0015,
      V0 = (p.k >> 2) / 8 + 0.0008,
      W = 0.247,
      H_ = 0.1234, // in the picture of ink, smoke and stones are ink too
      I_ = inkT > 0.5 && !p.add && p.k !== SPR.petal,
      R_ = (I_ ? 0.13 : p.rgb[0]) * al,
      G_ = (I_ ? 0.09 : p.rgb[1]) * al,
      B_ = (I_ ? 0.14 : p.rgb[2]) * al,
      A_ = p.add ? 0 : al;
    for (const [i, j] of QUAD) {
      const x = (i - 0.5) * 2 * sx,
        y = (j - 0.5) * 2 * sy,
        X_ = p.x + c * x - s * y,
        Y_ = p.y + (s * x + c * y) * fl,
        o = n * 8;
      PV[o] = m[0] * X_ + m[1] * Y_ + m[2];
      PV[o + 1] = m[3] * X_ + m[4] * Y_ + m[5];
      PV[o + 2] = U0 + i * W;
      PV[o + 3] = V0 + j * H_;
      PV[o + 4] = R_;
      PV[o + 5] = G_;
      PV[o + 6] = B_;
      PV[o + 7] = A_;
      n++;
    }
  }
  if (!n) return;
  if (!FX_.tex) FX_.tex = atlas_();
  gl.useProgram(FX_.part);
  gl.uniform1i(FX_.pU.T, 0);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, FX_.tex);
  gl.bindBuffer(gl.ARRAY_BUFFER, FX_.vb);
  gl.bufferData(gl.ARRAY_BUFFER, PV.subarray(0, n * 8), gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(1);
  gl.enableVertexAttribArray(2);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 32, 0);
  gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 32, 8);
  gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 32, 16);
  gl.drawArrays(gl.TRIANGLES, 0, n);
  gl.disableVertexAttribArray(1);
  gl.disableVertexAttribArray(2);
  quads_();
};
const QUAD = [
  [0, 0],
  [1, 0],
  [0, 1],
  [1, 0],
  [1, 1],
  [0, 1]
];
// ── the last pass over the picture ──
const post = { ab: 0, rb: 0, glow: 0, base: 0, sat: 1, to: 1, vig: 0, x: 0, y: 0, waves: [] };
let imp = 0,
  impRGB = [0.8, 0.07, 0.18],
  auraN = 0;
// a shock that bends the picture: from a point of the room
const wave_ = (x, y, k = 1, l = 0.5) => {
  if (mgWorld()) return;
  if (post.waves.length > 2) post.waves.shift();
  post.waves.push({ x, y, k, a: 0, l });
};
// the lens hit by the blow: colours part and the edges blur away from it
const jolt_ = (x, y, k) => {
  if (mgWorld()) return;
  post.x = x;
  post.y = y;
  post.ab = Math.max(post.ab, 0.012 * k);
  post.rb = Math.max(post.rb, 0.05 * k);
  post.glow = Math.max(post.glow, 0.8 * k);
};
// a few images in black, white and one colour. n: how many
const impact = (n = 6, rgb = "211,18,43") => {
  if (mgWorld()) return;
  imp = n;
  impRGB = rgbOf(rgb);
};
const stepPost = dt => {
  post.ab *= Math.exp(-dt * 9);
  post.rb *= Math.exp(-dt * 8);
  post.glow += (post.base - post.glow) * Math.min(1, dt * 5);
  post.sat += (post.to - post.sat) * Math.min(1, dt * 10);
  for (let i = post.waves.length; i--;) if ((post.waves[i].a += dt) > post.waves[i].l) post.waves.splice(i, 1);
  if (imp > 0) imp -= dt * 60;
};
const postOn = () =>
  post.ab > 0.0006 || post.rb > 0.002 || post.glow > 0.02 || post.sat < 0.985 || post.vig > 0.02 || post.waves.length > 0;
const target = (W, H) => {
  const mkT = (w, h) => {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    for (const [k, v] of [
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]
    ])
      gl.texParameteri(gl.TEXTURE_2D, k, v);
    const f = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    return { t, f, w, h };
  };
  let b = FX_.buf;
  if (!b || b.W !== W || b.H !== H) {
    if (b)
      for (const q of [b.A, b.B, b.C]) {
        gl.deleteTexture(q.t);
        gl.deleteFramebuffer(q.f);
      }
    const w = Math.max(8, W >> 2),
      h = Math.max(8, H >> 2);
    b = FX_.buf = { W, H, A: mkT(W, H), B: mkT(w, h), C: mkT(w, h) };
  }
  return b;
};
const postStart = (W, H) => {
  if (!postOn()) return false;
  const b = target(W, H);
  gl.bindFramebuffer(gl.FRAMEBUFFER, b.A.f);
  return true;
};
const postEnd = (W, H, view) => {
  const b = FX_.buf,
    quad = (p, to, t0) => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, to ? to.f : null);
      gl.viewport(0, 0, to ? to.w : W, to ? to.h : H);
      gl.useProgram(p);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, t0);
    },
    go = () => gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4),
    at = (x, y) => [(view[0] * x + view[1] * y + view[2]) / W, 1 - (view[3] * x + view[4] * y + view[5]) / H];
  gl.disable(gl.BLEND);
  if (post.glow > 0.02) {
    quad(FX_.thr, b.B, b.A.t);
    gl.uniform1i(FX_.tU.T, 0);
    gl.uniform2f(FX_.tU.r, 1.2 / W, 1.2 / H);
    go();
    for (let i = 0; i < 2; i++) {
      quad(FX_.blur, b.C, b.B.t);
      gl.uniform1i(FX_.bU.T, 0);
      gl.uniform2f(FX_.bU.r, (1 + i * 1.4) / b.B.w, 0);
      go();
      quad(FX_.blur, b.B, b.C.t);
      gl.uniform2f(FX_.bU.r, 0, (1 + i * 1.4) / b.B.h);
      go();
    }
  }
  quad(FX_.last, null, b.A.t);
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, b.B.t);
  const u = FX_.lU,
    c = at(post.x, post.y);
  gl.uniform1i(u.T, 0);
  gl.uniform1i(u.B, 1);
  gl.uniform2f(u.r, W, H);
  gl.uniform2f(u.c, cl(c[0]), cl(c[1]));
  gl.uniform1f(u.ab, post.ab);
  gl.uniform1f(u.rb, post.rb);
  gl.uniform1f(u.glow, post.glow > 0.02 ? post.glow * (post.pale || 1) : 0);
  gl.uniform1f(u.sat, post.sat);
  gl.uniform1f(u.vig, post.vig);
  for (let i = 0; i < 3; i++) {
    const w = post.waves[i];
    if (w) {
      const k = w.a / w.l,
        q = at(w.x, w.y);
      gl.uniform4f(u[`w[${i}]`], q[0], q[1], 0.05 + 0.95 * Math.pow(k, 0.6) * w.k, 0.045 * w.k * Math.pow(1 - k, 1.6));
    } else gl.uniform4f(u[`w[${i}]`], 0, 0, 0, 0);
  }
  go();
  gl.enable(gl.BLEND);
  gl.activeTexture(gl.TEXTURE0);
  gl.useProgram(pr);
};
// ── what the moves ask for ──
const DUSK = [0.74, 0.68, 0.92];
// sparks: thin, fast, drawn out by their speed
const sparks_ = (x, y, n, v, rgb = "255,214,140", o = {}) => {
  for (let i = 0; i < n; i++) {
    const a = o.an === undefined ? Math.random() * TAU : o.an + rnd(-1, 1) * (o.sp || 0.6),
      s = v * rnd(0.25, 1);
    P_("streak", x, y, rnd(0.18, 0.5), rnd(5, 13), 2, {
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s - (o.up || 0),
      g: o.g === undefined ? 1600 : o.g,
      drag: 3.2,
      run: 0.032,
      asp: 0.5,
      rgb: i % 3 ? rgb : "255,255,255",
      ...o.p
    });
  }
};
const embers_ = (x, y, n, rgb, o = {}) => {
  for (let i = 0; i < n; i++)
    P_("dot", x + rnd(-1, 1) * (o.w || 260), y + rnd(-1, 1) * (o.h || 260), rnd(0.5, 1.4), rnd(5, 13), 1, {
      vx: rnd(-160, 160),
      vy: -rnd(120, 640),
      g: -160,
      drag: 1.1,
      rgb,
      w8: rnd(0, o.t || 0.2)
    });
};
// smoke rolling out: painted puffs that swell, then thin away
const smoke_ = (x, y, n, v, o = {}) => {
  if (mgWorld()) return mgPuffs(x, y, Math.ceil(n * 0.5), v, o);
  for (let i = 0; i < n; i++) {
    const a = o.flat ? (i % 2 ? 0 : Math.PI) + rnd(-0.35, 0.1) * (i % 2 ? 1 : -1) : Math.random() * TAU,
      s = v * rnd(0.3, 1),
      z = (o.s || 120) * rnd(0.6, 1.2);
    P_("smoke", x + rnd(-40, 40), y - rnd(0, 60), rnd(0.35, 0.85) * (o.l || 1), z * 0.4, z, {
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s - (o.up || 60),
      drag: 3.4,
      g: -120,
      ro: Math.random() * TAU,
      vr: rnd(-1.6, 1.6),
      add: 0,
      rgb: o.rgb || DUSK,
      al: o.al || 1,
      back: o.back,
      fade: 9,
      pop: 1
    });
  }
};
// where a body is struck: a flash of light, a hoop, sparks along the blow
const fxHit = (x, y, k, rgb, dir = 1) => {
  P_("glow", x, y, 0.22, 190 * k, 330 * k, { rgb, al: 0.9 });
  P_("flare", x, y, 0.16, 150 * k, 250 * k, { ro: rnd(-0.3, 0.3) });
  P_("shock", x, y, 0.26, 60 * k, 300 * k, { rgb, al: 0.7, e: 0.45 });
  sparks_(x, y, Math.round(9 * k), 2600 * k, rgb, { an: dir > 0 ? 0 : Math.PI, sp: 1.1, up: 300 });
  if (k > 1.3) {
    sparks_(x, y, Math.round(12 * k), 3400, "255,255,255", {});
    smoke_(x, y, 5, 900, { s: 110 * k, al: 0.6 });
  }
};
// a long cut of light through a point, with what it tears away
const fxSlash = (x, y, an, L, rgb, k = 1) => {
  if (rgb === SUMI_) {
    inkCut(x, y, an, L * 1.15, 1.5 * k);
    return;
  }
  const c = Math.cos(an),
    s = Math.sin(an);
  P_("leaf", x, y, 0.3 * k, L * 0.2, L * 0.62, { asp: 1, ro: an, e: 0.25, rgb });
  P_("leaf", x, y, 0.22 * k, L * 0.3, L * 0.6, { asp: 1, ro: an, e: 0.2 });
  P_("streak", x, y, 0.16 * k, L * 0.1, L * 0.5, { ro: an, rgb, e: 0.2, al: 0.8 });
  P_("glow", x, y, 0.25, 150 * k, 240 * k, { rgb, al: 0.7 });
  for (let i = 0; i < 9 * k; i++) {
    const u = rnd(-0.5, 0.5) * L * 0.8,
      v = rnd(400, 1500) * (i % 2 ? 1 : -1);
    P_("streak", x + c * u, y + s * u, rnd(0.2, 0.5), rnd(4, 10), 1, {
      vx: -s * v + c * 600,
      vy: c * v + s * 600,
      g: 900,
      drag: 3,
      run: 0.03,
      asp: 0.5,
      rgb
    });
  }
};
// an explosion: light, hoops, fire, smoke, stones
const fxBoom = (x, y, k, rgb, o = {}) => {
  if (rgb === MG_GLOW) return mgBoom(x, y, k);
  P_("glow", x, y, 0.5, 500 * k, 1500 * k, { rgb, al: 0.95, e: 0.35 });
  P_("burst", x, y, 0.13, 240 * k, 560 * k, { e: 0.3, ro: Math.random() * 3 });
  P_("burst", x, y, 0.24, 260 * k, 720 * k, { e: 0.3, ro: Math.random() * 3, rgb, al: 0.7 });
  P_("shock", x, y, 0.5, 120 * k, 1050 * k, { e: 0.42, rgb });
  P_("shock", x, y, 0.38, 80 * k, 640 * k, { e: 0.4, w8: 0.05 });
  sparks_(x, y, 30 * k, 4600 * k, rgb);
  sparks_(x, y, 16 * k, 3200 * k, "255,255,255");
  // its smoke is blown out in a ring, behind the fighters: it never hides the blow (clean: none, on a carpet)
  for (let i = 0, n = o.clean ? 0 : Math.round(8 + 6 * k); i < n; i++) {
    const a = ((i + Math.random() * 0.7) / n) * TAU,
      s = rnd(1500, 2900) * k;
    P_("smoke", x + Math.cos(a) * 300 * k, y + Math.sin(a) * 240 * k, rnd(0.35, 0.65), 70 * k, rnd(130, 240) * k, {
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s * 0.8 - 80,
      drag: 4.2,
      g: -120,
      ro: Math.random() * TAU,
      vr: rnd(-1.6, 1.6),
      add: 0,
      rgb: DUSK,
      al: 0.8,
      back: 1,
      fade: 9,
      pop: 1,
      w8: 0.05
    });
  }
  embers_(x, y, 26 * k, rgb, { w: 340 * k, h: 260 * k });
  wave_(x, y, Math.min(1.3, k));
  jolt_(x, y, 1.3 * k);
};
// the ground gives: cracks that stay, stones thrown up, a wall of dust running both ways
const fxGround = (x, k, rgb = "255,150,90") => {
  if (mgWorld()) return mgGround(x, k);
  P_("crack", x, F0 + 4, 5, 200 * k, 470 * k, { add: 0, flat: 0.2, back: 1, e: 0.08, ro: Math.random() * TAU, fade: 5 });
  P_("shock", x, F0, 0.5, 160 * k, 1150 * k, { flat: 0.17, rgb, e: 0.4, back: 1 });
  P_("glow", x, F0, 0.35, 260 * k, 800 * k, { flat: 0.35, rgb, al: 0.9, back: 1 });
  smoke_(x, F0 - 20, 16 * k, 2700 * k, { flat: 1, s: 150 * k, up: 120 });
  smoke_(x, F0 - 30, 6 * k, 700, { s: 190 * k, up: 420, back: 1 });
  for (let i = 0; i < 13 * k; i++) {
    const a = -Math.PI / 2 + rnd(-0.75, 0.75),
      v = rnd(1100, 2900) * Math.sqrt(k),
      z = rnd(14, 52) * k;
    P_("rock", x + rnd(-200, 200) * k, F0 - 20, rnd(0.7, 1.3), z, z * 0.8, {
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v,
      g: 5200,
      vr: rnd(-14, 14),
      ro: Math.random() * 6,
      add: 0,
      floor: z * 0.6,
      fade: 5
    });
  }
  wave_(x, F0 - 60, 0.7 * k, 0.4);
};
// strength gathered: lights drawn to a point, a hoop that closes
const fxCharge = (x, y, n, rgb, t = 0.5, back) => {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * TAU,
      d = rnd(420, 1100),
      X0 = x + Math.cos(a) * d,
      Y0 = y + Math.sin(a) * d * 0.8;
    P_("streak", X0, Y0, rnd(0.25, t), rnd(26, 70), 4, {
      x0: X0,
      y0: Y0,
      to: [x, y],
      ro: a,
      asp: 3,
      rgb: i % 4 ? rgb : "255,255,255",
      w8: rnd(0, t * 0.6),
      in: 0.1,
      back
    });
  }
  P_("ring", x, y, t, 1000, 60, { rgb, e: 1.6, in: 0.15, back });
  P_("glow", x, y, t * 1.2, 60, 420, { rgb, al: 0.8, in: t * 0.8, e: 1.5, back });
};
// lightning from a point to another
const fxBolt = (x0, y0, x1, y1, rgb = "190,215,255", k = 1) => {
  const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 330));
  let px = x0,
    py = y0;
  for (let i = 1; i <= n; i++) {
    const u = i / n,
      x = lerp(x0, x1, u) + (i < n ? rnd(-90, 90) : 0),
      y = lerp(y0, y1, u) + (i < n ? rnd(-90, 90) : 0),
      L = Math.hypot(x - px, y - py);
    P_("bolt", (x + px) / 2, (y + py) / 2, rnd(0.1, 0.22), L * 0.52, L * 0.52, { asp: 1, ro: Math.atan2(y - py, x - px), rgb, al: k });
    P_("glow", x, y, 0.18, 120 * k, 60, { rgb, al: 0.7 });
    px = x;
    py = y;
  }
};
// flames that climb along a body, as long as it is charged
const fxAura = (p, dt, rgb, k = 1) => {
  auraN += dt * 70 * k;
  while (auraN > 1) {
    auraN--;
    const w = 300 * p.c.size,
      x = p.x + rnd(-w, w),
      y = F0 + p.y - Math.pow(Math.random(), 1.5) * 900 * p.c.size;
    P_("flame", x, y, rnd(0.25, 0.55), rnd(60, 120) * k, 20, {
      vy: -rnd(700, 1700),
      vx: (p.x - x) * 0.9,
      rgb,
      al: 0.55,
      ro: rnd(-0.2, 0.2),
      back: Math.random() < 0.65
    });
    if (Math.random() < 0.3) P_("dot", x, y, rnd(0.4, 0.9), rnd(5, 11), 1, { vy: -rnd(600, 1500), vx: rnd(-200, 200), rgb });
  }
};
const petals_ = (x, y, n, v, o = {}) => {
  for (let i = 0; i < n; i++) {
    const a = o.an === undefined ? Math.random() * TAU : o.an + rnd(-1, 1) * (o.sp || 0.5),
      s = v * rnd(0.2, 1);
    P_("petal", x, y, rnd(0.5, 1.3) * (o.l || 1), rnd(16, 36) * (o.s || 1), rnd(14, 26) * (o.s || 1), {
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s - (o.up || 0),
      g: o.g === undefined ? 300 : o.g,
      drag: o.drag || 2.2,
      ro: Math.random() * TAU,
      vr: rnd(-9, 9),
      add: 0,
      asp: rnd(0.6, 1),
      fade: 3
    });
  }
};
