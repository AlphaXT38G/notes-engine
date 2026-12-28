// ── Printed manga: speed, weight and impact, the way an inked page shows them ──
// For who is a printed drawing (`manga` in his art, arts.js). On a page nothing shines. There is ink, bare paper, screentone (dots: the
// bigger they are, the darker the grey) and one red. So nothing here is a light added to the picture: every mark is laid on it, with a
// sharp edge, and goes away as print does: a line runs out, dots shrink.
// - marks (MG): pen strokes, drawings (kana, dust, cracks...), patches of tone, left in the room by a blow, behind the fighters or before them;
// - the page (mgPage): what is behind a staged move, black or white, with its focus or speed lines, and the splash page of a great blow;
// - the fighters on it (mgBody): printed too, with a line of bare paper round them, so that no line of the page ever touches them;
// - panels (mgPanels): still drawings of the moment, each with its own framing, cut by slanted gutters.
// All the marks go in one draw call: one shader draws a stroke from its two ends, a drawing from the sheet, or dots, at any size.

// the light of his art: whatever the game draws in this colour is drawn here instead (mgLight)
const MG_GLOW = "255,255,254";
const MG_INK = [0.047, 0.043, 0.063],
  MG_BARE = [0.973, 0.957, 0.918],
  MG_RED = [0.85, 0.15, 0.1];
// ── the shader ──
// s: [0, half its width in points, how it tapers at each end, the edge that sets it off] a stroke; [1, how sharp, how much is left of it]
// a drawing of the sheet: red says ink, green says edge, blue says how grey; [2, shape, gain, more] tone; [3, radius, shade] a disc
const MG_ = (() => {
  let G = null;
  const F = `precision highp float;varying vec2 v;varying vec4 q,s;uniform sampler2D T;uniform float Z;
const vec3 INK=vec3(${MG_INK}),BARE=vec3(${MG_BARE});
float dots(float g){vec2 p=mat2(.7071,-.7071,.7071,.7071)*gl_FragCoord.xy/Z*6.2832;float e=.75/Z;return clamp((.25*(cos(p.x)+cos(p.y))-.5+g*(1.+2.*e)-e)*Z*.7+.5,0.,1.);}
void main(){vec3 o=q.rgb,E=o.r+o.g>1.2?INK:BARE;float a=q.a;
if(s.x<.5){float n=min(1.,v.x/max(fract(s.z),.0001)),m=min(1.,(1.-v.x)/max(floor(s.z)*.01,.0001)),h=(s.y-1.)*n*(2.-n)*pow(m,.8),d=h-abs(v.y)*s.y;a*=clamp(d+.5,0.,1.)*min(1.,2.*h);if(s.w>0.)o=mix(E,o,clamp(d-s.w*min(1.,n*3.)+.5,0.,1.));}
else if(s.x<1.5){vec3 t=texture2D(T,v).rgb;float i=clamp((t.r-.5)*s.y+.5,0.,1.);if(t.b>.02)o=mix(o,E,dots(t.b));o=mix(E,o,i);a*=clamp((t.g-.5)*s.y+.5,0.,1.)*dots(s.z);}
else if(s.x<2.5){float f=s.y<.5?1.-length(v):s.y<1.5?.5-.5*v.x:s.y<2.5?length(v)-.5:(.5-.5*v.x)*smoothstep(1.,.35,abs(v.y)/(.62+.38*v.x));a=dots(clamp(f*s.z+s.w,0.,1.)*a);}
else{float d=(1.-length(v))*s.y;a*=clamp(d,0.,1.);o=mix(o,E,dots(clamp(s.z*(length(v-vec2(.34,-.3))-.72),0.,1.)));}
gl_FragColor=vec4(o,1.)*a;}`;
  const V = "attribute vec2 a,c;attribute vec4 e,s_;varying vec2 v;varying vec4 q,s;void main(){v=c;q=e;s=s_;gl_Position=vec4(a,0.,1.);}";
  // a fighter printed: his darks in ink, his lights in bare paper, tone between them, his reds kept. L: 1, only his lines are left (what he was
  // a moment ago); 2, ink and paper change places
  const B = `precision highp float;varying vec2 v;uniform sampler2D T;uniform vec4 tint;uniform float al,Z,L;const vec3 INK=vec3(${MG_INK}),BARE=vec3(${MG_BARE}),RED=vec3(${MG_RED});
void main(){vec4 c=texture2D(T,v);vec3 q=c.rgb/max(c.a,.02);float l=dot(q,vec3(.3,.59,.11)),r=smoothstep(.22,.34,q.r-max(q.g,q.b));
vec2 p=mat2(.7071,-.7071,.7071,.7071)*gl_FragCoord.xy/Z*6.2832;float g=l>.72?0.:l>.56?.13:l>.42?.3:.5,e=.75/Z,k=clamp((.25*(cos(p.x)+cos(p.y))-.5+g*(1.+2.*e)-e)*Z*.7+.5,0.,1.);
k=max(k*step(.01,g),1.-smoothstep(.2,.36,l));vec3 i=L>1.5?BARE:INK,b=L>1.5?INK:BARE,o=mix(mix(b,RED,r),i,k*(1.-r*.75));float a=c.a;if(L>.5&&L<1.5)a*=max(1.-smoothstep(.2,.4,l),r*.8);o=mix(o,tint.rgb,tint.a);gl_FragColor=vec4(o,1.)*a*al;}`;
  return () => {
    if (G) return G;
    const p = FX_.mkp(V, F),
      b = FX_.mkp(
        "attribute vec2 a,c;uniform vec3 m0,m1;varying vec2 v;void main(){v=c;vec3 p=vec3(a,1.);gl_Position=vec4(dot(m0,p),dot(m1,p),0.,1.);}",
        B
      );
    return (G = {
      p,
      u: FX_.un(p, ["T", "Z"]),
      body: { p: b, u: FX_.un(b, ["m0", "m1", "T", "tint", "N", "al", "Z", "L"]) },
      vb: gl.createBuffer(),
      T: mgSheet()
    });
  };
})();
// a dot of tone: about the same on every screen, never so small that it shimmers
const mgCell = () => Math.max(5, Math.min(cv.width, cv.height) / 104);

// ── the sheet: what is drawn by hand, once ──
const MGC = {
  do_: 0,
  n: 1,
  ga: 2,
  tsu: 3,
  da: 6,
  zu: 8,
  puff: 9,
  puff2: 10,
  blot: 11,
  crack: 12,
  hoop: 13,
  comb: 14,
  lick: 15
};
// Kana cut with a broad nib: each stroke is a path in a square of 100, with its width at each point: heavy where it lands, a point where it leaves
const MG_VOICED = [
  [
    [70, 2, 9],
    [82, 19, 4]
  ],
  [
    [86, -4, 9],
    [98, 13, 4]
  ]
];
const MG_KANA = {
  do_: [
    [
      [34, 0, 17],
      [31, 60, 15],
      [28, 102, 6]
    ],
    [
      [38, 36, 16],
      [60, 48, 13],
      [84, 70, 3]
    ],
    ...MG_VOICED
  ],
  n: [
    [
      [6, 14, 17],
      [22, 22, 13],
      [38, 38, 4]
    ],
    [
      [8, 94, 18],
      [44, 82, 15],
      [72, 54, 11],
      [98, 8, 3]
    ]
  ],
  ga: [
    [
      [2, 34, 13],
      [40, 31, 14],
      [74, 28, 15],
      [70, 62, 13],
      [60, 98, 10],
      [44, 84, 2]
    ],
    [
      [38, 2, 15],
      [34, 46, 13],
      [4, 100, 3]
    ],
    ...MG_VOICED
  ],
  tsu: [
    [
      [16, 40, 14],
      [28, 62, 4]
    ],
    [
      [44, 32, 14],
      [54, 54, 4]
    ],
    [
      [90, 30, 16],
      [78, 66, 11],
      [36, 100, 3]
    ]
  ],
  da: [
    [
      [40, 0, 14],
      [26, 30, 11],
      [2, 60, 3]
    ],
    [
      [36, 22, 12],
      [80, 20, 14],
      [64, 62, 13],
      [18, 104, 3]
    ],
    [
      [28, 46, 10],
      [58, 66, 8],
      [66, 72, 3]
    ],
    ...MG_VOICED
  ],
  zu: [
    [
      [8, 22, 13],
      [44, 21, 13],
      [76, 17, 15],
      [54, 58, 12],
      [2, 102, 3]
    ],
    [
      [48, 58, 11],
      [72, 76, 14],
      [98, 102, 15]
    ],
    ...MG_VOICED
  ]
};
// the outline of a stroke of the nib: it lands on a slant
const mgNib = (g, P) => {
  const L = [],
    Q = [];
  P.forEach(([x, y, w], i) => {
    const a = P[Math.max(0, i - 1)],
      b = P[Math.min(P.length - 1, i + 1)],
      e = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1,
      tx = (b[0] - a[0]) / e,
      ty = (b[1] - a[1]) / e,
      s = i ? 0 : w * 0.45,
      // a corner keeps its thickness
      k =
        i && i < P.length - 1
          ? 1 / Math.max(0.6, Math.abs((tx * (x - a[0]) + ty * (y - a[1])) / (Math.hypot(x - a[0], y - a[1]) || 1)))
          : 1;
    L.push([x - ty * w * 0.5 * k - tx * s, y + tx * w * 0.5 * k - ty * s]);
    Q.unshift([x + ty * w * 0.5 * k + tx * s, y - tx * w * 0.5 * k + ty * s]);
  });
  g.beginPath();
  L.concat(Q).forEach(([x, y]) => g.lineTo(x, y));
  g.closePath();
};
const mgSheet = () => {
  const C = 256,
    c = mk(C * 4, C * 4),
    g = c.getContext("2d"),
    r = R(41),
    INK = "#f00",
    EDGE = "#0f0",
    disc = (x, y, z) => {
      g.moveTo(x + z, y);
      g.arc(x, y, z, 0, TAU);
    },
    // f draws a shape: laid once as its edge (o points wider), once as ink; the colours add up
    both = (o, f, fill = true) => {
      g.lineWidth = o * 2;
      g.strokeStyle = g.fillStyle = EDGE;
      f();
      g.stroke();
      if (fill) g.fill();
      g.fillStyle = INK;
      f();
      g.fill();
    },
    at = (k, f) => {
      const i = MGC[k];
      g.save();
      g.beginPath();
      g.rect((i % 4) * C, (i >> 2) * C, C, C);
      g.clip();
      g.translate((i % 4) * C + C / 2, (i >> 2) * C + C / 2);
      f();
      g.restore();
    };
  g.fillStyle = "#000";
  g.fillRect(0, 0, C * 4, C * 4);
  g.globalCompositeOperation = "lighter";
  g.lineJoin = "miter";
  g.miterLimit = 3;
  for (const k in MG_KANA)
    at(k, () => {
      g.scale(1.84, 1.84);
      g.translate(-50, -50);
      // every edge first: a stroke never bites into the one beside it
      g.strokeStyle = g.fillStyle = EDGE;
      g.lineWidth = 11;
      for (const P of MG_KANA[k]) {
        mgNib(g, P);
        g.stroke();
        g.fill();
      }
      g.fillStyle = INK;
      for (const P of MG_KANA[k]) {
        mgNib(g, P);
        g.fill();
      }
      // the nib was dry at the end of its long strokes: two slits of paper
      g.globalCompositeOperation = "multiply";
      g.fillStyle = "#0ff";
      for (const P of MG_KANA[k]) {
        const a = P[P.length - 2],
          b = P[P.length - 1],
          l = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (l < 34) continue;
        for (const e of [-0.22, 0.2]) {
          const nx = (-(b[1] - a[1]) / l) * a[2] * e,
            ny = ((b[0] - a[0]) / l) * a[2] * e,
            u = 0.1 + r() * 0.2;
          mgNib(g, [
            [lerp(a[0], b[0], u) + nx, lerp(a[1], b[1], u) + ny, 0.4],
            [lerp(a[0], b[0], u + 0.3) + nx * 0.7, lerp(a[1], b[1], u + 0.3) + ny * 0.7, 1.5],
            [lerp(a[0], b[0], 0.95), lerp(a[1], b[1], 0.95), 0.4]
          ]);
          g.fill();
        }
      }
    });
  // dust: a cloud drawn with a pen, its underside in tone, a few curls inside
  for (const [k, B] of [
    [
      "puff",
      [
        [-52, 18, 44],
        [44, 24, 50],
        [-8, -32, 54],
        [-66, -14, 30],
        [64, -18, 34],
        [0, 36, 52]
      ]
    ],
    [
      "puff2",
      [
        [-44, 30, 38],
        [30, 34, 40],
        [-20, -14, 48],
        [34, -20, 40],
        [-64, 4, 26],
        [6, -58, 30]
      ]
    ]
  ])
    at(k, () => {
      both(7, () => {
        g.beginPath();
        for (const [x, y, z] of B) disc(x, y, z);
      });
      g.save();
      g.beginPath();
      for (const [x, y, z] of B) disc(x, y, z);
      g.clip();
      // the tone: all of it, less what the light touches
      g.fillStyle = "#00006e";
      g.fillRect(-128, -128, 256, 256);
      g.globalCompositeOperation = "multiply";
      g.fillStyle = "#ff0";
      g.beginPath();
      for (const [x, y, z] of B) disc(x - 7, y - 16, z * 0.98);
      g.fill();
      g.strokeStyle = "#0ff";
      g.lineWidth = 4.5;
      g.lineCap = "round";
      for (const [x, y, z] of B.slice(0, 4)) {
        const a = r() * 1.2 - 0.2;
        g.beginPath();
        g.arc(x, y, z * 0.72, a, a + 0.9 + r() * 0.7);
        g.stroke();
      }
      g.restore();
    });
  // a blot: its heart, the points it threw, the drops around
  at("blot", () => {
    const P = [...Array(19)].map((_, i) => [(i / 19) * TAU, 40 + 58 * Math.pow(r(), 2.6)]),
      D = [...Array(22)].map(() => [r() * TAU, 66 + r() * 50, 1.6 + r() * r() * 9]);
    both(5, () => {
      g.beginPath();
      P.forEach(([a, q], i) => {
        const b = P[(i + 1) % 19][0] + (i === 18 ? TAU : 0),
          m = (a + b) / 2;
        g.lineTo(Math.cos(a) * q, Math.sin(a) * q);
        g.quadraticCurveTo(Math.cos(a + 0.06) * 38, Math.sin(a + 0.06) * 38, Math.cos(m) * 37, Math.sin(m) * 37);
      });
      g.closePath();
      for (const [a, d, z] of D) {
        g.moveTo(Math.cos(a) * d + z, Math.sin(a) * d);
        g.ellipse(Math.cos(a) * d, Math.sin(a) * d, z * 1.7, z, a, 0, TAU);
      }
    });
  });
  // the ground or a wall that gives: branches that fork, a hole where they meet
  at("crack", () => {
    const S = [],
      grow = (x, y, a, l, w, n) => {
        const P = [[x, y, w]];
        for (let i = 1; i <= n; i++) {
          a += (r() - 0.5) * 1.25;
          x += (Math.cos(a) * l) / n;
          y += (Math.sin(a) * l) / n;
          P.push([x, y, w * (1 - i / n) + 0.8]);
          if (i === 2 && w > 5) grow(x, y, a + (r() < 0.5 ? 0.8 : -0.8), l * 0.5, w * 0.55, 3);
        }
        S.push(P);
      };
    for (let i = 0; i < 9; i++) grow(0, 0, (i / 9) * TAU + r() * 0.4, 84 + r() * 36, 11 + r() * 5, 5);
    S.push([...Array(9)].map((_, i) => [Math.cos((i / 8) * TAU) * 12, Math.sin((i / 8) * TAU) * 12, 14]));
    g.strokeStyle = g.fillStyle = EDGE;
    g.lineWidth = 6;
    for (const P of S) {
      mgNib(g, P);
      g.stroke();
      g.fill();
    }
    g.fillStyle = INK;
    for (const P of S) {
      mgNib(g, P);
      g.fill();
    }
  });
  // air pushed away: a hoop in three strokes of a pen, never closed
  at("hoop", () => {
    for (const [o, cc] of [
      [6, EDGE],
      [0, INK]
    ]) {
      g.strokeStyle = cc;
      for (const [q, a, l, w] of [
        [106, 0.35, 2.2, 9],
        [104, 3.35, 2.3, 7],
        [88, 1.5, 1.2, 4],
        [89, 4.6, 1.4, 4]
      ])
        for (let i = 0; i < 20; i++) {
          const u = i / 20,
            e = Math.sin((u + 0.025) * Math.PI);
          g.lineWidth = w * e + o;
          g.beginPath();
          g.arc(0, 0, q, a + u * l, a + (u + 0.07) * l);
          g.stroke();
        }
    }
  });
  // the lines a fist draws behind it, from old (left) to new (right)
  at("comb", () => {
    const S = [...Array(8)].map((_, i) => {
      const y = (i / 7 - 0.5) * 216 + (r() - 0.5) * 12,
        x = -118 + r() * r() * 190,
        w = i % 3 === 0 ? 17 : 6 + r() * 5;
      return [
        [x, y, 0.6],
        [lerp(x, 124, 0.55), y, w],
        [110, y, w * 0.8],
        [126, y, 1]
      ];
    });
    g.strokeStyle = g.fillStyle = EDGE;
    g.lineWidth = 5;
    for (const P of S) {
      mgNib(g, P);
      g.stroke();
    }
    g.fillStyle = INK;
    for (const P of S) {
      mgNib(g, P);
      g.fill();
    }
  });
  // a lick of flame, drawn with a brush: hollow, its root open
  at("lick", () => {
    const f = () => {
      g.beginPath();
      g.moveTo(20, -116);
      g.bezierCurveTo(10, -60, 70, -20, 54, 50);
      g.bezierCurveTo(44, 96, 10, 112, 2, 116);
      g.bezierCurveTo(22, 70, 26, 34, 4, 2);
      g.bezierCurveTo(6, 40, -14, 56, -22, 92);
      g.bezierCurveTo(-66, 50, -46, 6, -20, -22);
      g.bezierCurveTo(-2, -46, -2, -80, 20, -116);
    };
    both(6, f);
  });
  const t = tex(c);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  return t;
};

// ── the quads of an image, all in one call ──
const MGMAX = 900,
  mgV = new Float32Array(MGMAX * 6 * 12);
let mgN = 0,
  mgM = null,
  mgS = 1;
// where the next marks are laid: M, from there to the points of the picture
const mgOn = M => {
  mgM = mul(CLIP, M);
  mgS = Math.sqrt(Math.abs(M[0] * M[4] - M[1] * M[3]));
};
const mgQuad = (P, uv, rgb, al, s0, s1, s2, s3) => {
  if (mgN >= MGMAX) return;
  let o = mgN++ * 72;
  for (const i of [0, 1, 2, 1, 3, 2]) {
    const x = P[2 * i],
      y = P[2 * i + 1];
    mgV[o] = mgM[0] * x + mgM[1] * y + mgM[2];
    mgV[o + 1] = mgM[3] * x + mgM[4] * y + mgM[5];
    mgV[o + 2] = uv[2 * i];
    mgV[o + 3] = uv[2 * i + 1];
    mgV[o + 4] = rgb[0];
    mgV[o + 5] = rgb[1];
    mgV[o + 6] = rgb[2];
    mgV[o + 7] = al;
    mgV[o + 8] = s0;
    mgV[o + 9] = s1;
    mgV[o + 10] = s2;
    mgV[o + 11] = s3;
    o += 12;
  }
};
const MG_ALONG = [0, -1, 1, -1, 0, 1, 1, 1],
  MG_ROUND = [-1, -1, 1, -1, -1, 1, 1, 1];
// a stroke of the pen. ti, to: the parts of it over which it swells and thins away; edge: a line of the other colour round it, in points
const mgPen = (x0, y0, x1, y1, w, rgb = MG_INK, ti = 0.3, to = 0.7, edge = 0) => {
  const L = Math.hypot(x1 - x0, y1 - y0);
  if (L * mgS < 2) return;
  const h = (w / 2) * mgS + edge + 1,
    nx = (-(y1 - y0) / L) * (h / mgS),
    ny = ((x1 - x0) / L) * (h / mgS);
  mgQuad(
    [x0 - nx, y0 - ny, x1 - nx, y1 - ny, x0 + nx, y0 + ny, x1 + nx, y1 + ny],
    MG_ALONG,
    rgb,
    1,
    0,
    h,
    Math.min(0.99, ti) + Math.floor(to * 100),
    edge
  );
};
// a rectangle turned: its centre, its half sizes, how it leans
const mgBox = (x, y, a, b, ro = 0, sk = 0) => {
  const c = Math.cos(ro),
    s = Math.sin(ro),
    P = [];
  for (const [i, j] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1]
  ]) {
    const u = i * a - j * b * sk,
      v = j * b;
    P.push(x + c * u - s * v, y + s * u + c * v);
  }
  return P;
};
// a drawing of the sheet. left: how much of it is still there, it goes away by dots
const mgPic = (k, P, rgb, left = 1, sharp = 0) => {
  const i = MGC[k],
    e = 0.004,
    u = (i % 4) / 4 + e,
    v = (i >> 2) / 4 + e,
    w = 0.25 - 2 * e,
    z = Math.hypot(P[2] - P[0], P[3] - P[1]) * mgS;
  mgQuad(P, [u, v, u + w, v, u, v + w, u + w, v + w], rgb, 1, 1, sharp || Math.max(1, z / 200), left, 0);
};
// tone. shape: 0 from the middle, 1 from the left to the right, 2 from the edges inwards, 3 a cone opening to the right
const mgTone = (P, shape, gain, more, rgb = MG_INK, al = 1) => mgQuad(P, MG_ROUND, rgb, al, 2, shape, gain, more);
const mgFlush = () => {
  if (!mgN) return;
  const G = MG_();
  gl.useProgram(G.p);
  gl.uniform1i(G.u.T, 0);
  gl.uniform1f(G.u.Z, mgCell());
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, G.T);
  gl.bindBuffer(gl.ARRAY_BUFFER, G.vb);
  gl.bufferData(gl.ARRAY_BUFFER, mgV.subarray(0, mgN * 72), gl.DYNAMIC_DRAW);
  for (const i of [1, 2, 3]) gl.enableVertexAttribArray(i);
  [2, 2, 4, 4].forEach((n, i) => gl.vertexAttribPointer(i, n, gl.FLOAT, false, 48, [0, 8, 16, 32][i]));
  gl.drawArrays(gl.TRIANGLES, 0, mgN * 6);
  for (const i of [1, 2, 3]) gl.disableVertexAttribArray(i);
  quads_();
  mgN = 0;
};

// ── the marks left in the room ──
let MG = [];
const MG_BORN = 0.06;
const mgAdd = o => {
  if (MG.length > 420) MG.shift();
  const m = { a: -(o.w8 || 0), l: 0.3, rgb: MG_INK, back: true, ...o };
  MG.push(m);
  return m;
};
// a line from one place to another: it runs there in `go` seconds and leaves by the same way
const mgLine = (x0, y0, x1, y1, w, o) => mgAdd({ is: "line", x0, y0, x1, y1, w, go: 0.05, ti: 0.12, to: 0.8, edge: 1.6, ...o });
// on: [across, down], from -1 to 1: it is written on the page itself and does not move with the camera; z is then a part of its smaller side
const mgMark = (k, x, y, z, o) => mgAdd({ is: k, x, y, z, asp: 1, ro: 0, sk: 0, vx: 0, vy: 0, g: 0, drag: 0, vr: 0, grow: 0, ...o });
const mgDots = (x, y, a, b, o) =>
  mgAdd({ is: "tone", x, y, z: a, b, ro: 0, shape: 0, gain: 1, more: 0, vx: 0, vy: 0, g: 0, drag: 0, vr: 0, ...o });
// how a sound is written: its kana, and where each one goes (from the first one's place, in sizes of a letter)
const MG_WORDS = {
  don: [
    ["do_", 0, 0, 1],
    ["n", 0.86, 0.3, 1.16]
  ],
  zun: [
    ["zu", 0, 0, 1],
    ["n", 0.9, 0.24, 1.12]
  ],
  ga: [
    ["ga", 0, 0, 1],
    ["tsu", 0.7, 0.42, 0.66]
  ]
};
// big, behind them, leaning with the blow; letter after letter
const mgWord = (w, x, y, z, o = {}) =>
  MG_WORDS[w].forEach(([k, i, j, q], n) =>
    mgMark(k, x + i * z * 2, y + j * z * 2, z * q, {
      l: 0.5,
      pop: 0.05,
      w8: n * 0.03 + (o.wait || 0),
      ro: -0.1 + rnd(-0.05, 0.05),
      sk: 0.16,
      out: 0.3,
      ...o
    })
  );
// real: seconds of the clock. A mark always arrives at that speed, even when the blow has stopped time: it is there at once, then waits with them
const mgStep = (dt, real) => {
  for (let i = MG.length; i--;) {
    const m = MG[i];
    if ((m.a += m.a < MG_BORN ? real : dt) >= m.l) {
      MG.splice(i, 1);
      continue;
    }
    if (m.a < 0 || m.is === "line") continue;
    const q = Math.exp(-dt * m.drag);
    m.vx *= q;
    m.vy = m.vy * q + m.g * dt;
    m.x += m.vx * dt;
    m.y += m.vy * dt;
    m.ro += m.vr * dt;
    if (m.g && m.y > F0 - 8) {
      m.y = F0 - 8;
      m.vy = 0;
      m.vx = 0;
    }
  }
};
const mgLay = m => {
  const u = m.a / m.l;
  if (m.is === "line") {
    const h = 1 - Math.pow(1 - cl(m.a / m.go), 3),
      e = cl((m.a - m.l * 0.45) / (m.l * 0.55)),
      t = e * e,
      dx = m.x1 - m.x0,
      dy = m.y1 - m.y0;
    if (h > t) mgPen(m.x0 + dx * t, m.y0 + dy * t, m.x0 + dx * h, m.y0 + dy * h, m.w * (1 - 0.5 * e), m.rgb, m.ti, m.to, m.edge);
    return;
  }
  if (m.is === "tone") {
    const k = Math.min(1, m.a / 0.03 + 0.35) * (1 - Math.pow(u, 1.5));
    mgTone(mgBox(m.x, m.y, m.z * (0.8 + 0.2 * k), m.b, m.ro), m.shape, m.gain, m.more, m.rgb, k);
    return;
  }
  const p = m.pop && m.a < m.pop ? 1 + 0.5 * (1 - m.a / m.pop) : 1,
    z = (m.z + m.grow * (1 - Math.pow(1 - u, 2.4))) * p,
    out = m.out === undefined ? 0.4 : m.out;
  mgPic(m.is, mgBox(m.x, m.y, z * m.asp, z * (m.flat || 1), m.ro, m.sk), m.rgb, u > 1 - out ? (1 - u) / out : 1);
};
// tone first, then lines, then what is drawn or written
const mgDraw = (view, back) => {
  if (!MG.length) return;
  const W = cv.width,
    H = cv.height,
    z = Math.min(W, H);
  for (const layer of [0, 1, 2])
    for (const m of MG)
      if (m.back === back && m.a >= 0 && (m.is === "tone" ? 0 : m.is === "line" ? 1 : 2) === layer) {
        mgOn(m.on ? [z, 0, (W / 2) * (1 + m.on[0]), 0, z, (H / 2) * (1 + m.on[1])] : view);
        mgLay(m);
      }
  mgFlush();
};

// ── what a blow leaves ──
// where it goes, told by the blow: up, down, or straight through him
const mgAim = (p, m) => {
  const a = m.up ? -1.15 : m.over || m.spike ? 0.7 : m.low ? 0.05 : -0.09;
  return p.f > 0 ? a : Math.PI - a;
};
// short strokes round a point, the longest ones along the blow
const mgTicks = (x, y, an, n, open, r, L, w, l, o) => {
  for (let i = 0; i < n; i++) {
    const e = (n > 1 ? i / (n - 1) - 0.5 : 0) * open + rnd(-0.12, 0.12),
      q = 1 - 0.55 * Math.abs(e / (open || 1)),
      c = Math.cos(an + e),
      s = Math.sin(an + e),
      a = r * rnd(0.8, 1.15),
      b = a + L * q * rnd(0.7, 1.2);
    mgLine(x + c * a, y + s * a, x + c * b, y + s * b, w * q * rnd(0.8, 1.2), {
      back: false,
      l,
      go: 0.03,
      rgb: i % 3 === 1 ? MG_BARE : MG_INK,
      ...o
    });
  }
};
// what goes through him and out of his back: lines and tone, thick on one side, nothing on the other
const mgThrough = (x, y, an, n, L, wide, l) => {
  const c = Math.cos(an),
    s = Math.sin(an);
  mgDots(x + c * L * 0.62, y + s * L * 0.62, L * 0.62, wide * 1.25, { ro: an, shape: 3, gain: 1.15, more: -0.1, l: l * 1.25, vx: c * 500 });
  for (let i = 0; i < n; i++) {
    // bunched on the upper side
    const u = Math.pow(Math.random(), 1.5) * 1.9 - 0.95,
      h = u * wide * 0.75,
      a = rnd(90, 260) + Math.abs(u) * 120,
      b = a + L * rnd(0.45, 1.05) * (1 - 0.35 * Math.abs(u)),
      sp = u * 0.2,
      C = Math.cos(an + sp),
      S = Math.sin(an + sp);
    mgLine(
      x - s * h + C * a,
      y + c * h + S * a,
      x - s * h + C * b,
      y + c * h + S * b,
      7 + Math.min(38, L * 0.032) * Math.pow(Math.random(), 2.2),
      {
        l: l * rnd(0.7, 1),
        ti: 0.35,
        to: 0.62,
        rgb: i % 7 === 5 ? MG_RED : i % 3 ? MG_BARE : MG_INK,
        edge: i % 3 ? 1.2 : 1.6
      }
    );
  }
};
const mgSpatter = (x, y, n, an, z = 1) => {
  for (let i = 0; i < n; i++) {
    const a = an + rnd(-0.85, 0.85),
      v = rnd(900, 2900);
    P_("splash", x, y, rnd(0.35, 0.75), rnd(9, 28) * z, 4, {
      add: 0,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v - 300,
      g: 3400,
      run: 0.03,
      asp: 0.7,
      rgb: i % 4 ? "12,11,16" : "217,38,26",
      floor: 6
    });
  }
};
// clouds of dust drawn with a pen, rolling away
const mgPuffs = (x, y, n, v, o = {}) => {
  for (let i = 0; i < n; i++) {
    const a = o.flat ? (i % 2 ? 0 : Math.PI) + rnd(-0.3, 0.12) * (i % 2 ? 1 : -1) : (i / n) * TAU + rnd(-0.3, 0.3),
      s = v * rnd(0.45, 1),
      z = (o.s || 120) * rnd(0.6, 1.1);
    mgMark(i % 3 ? "puff" : "puff2", x + Math.cos(a) * (o.r || 40), y + Math.sin(a) * (o.r || 40) - (o.flat ? z * 0.5 : 0), z * 0.45, {
      grow: z * 0.6,
      rgb: MG_BARE,
      l: rnd(0.35, 0.7),
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s - (o.up || 40),
      drag: 3.6,
      ro: rnd(-0.5, 0.5),
      vr: rnd(-0.8, 0.8),
      out: 0.5,
      back: o.back !== false
    });
  }
};
// a blow that lands. A light one: a few strokes, gone in eight images. A heavy one: the night goes black behind him, lines run out of his back, and it is heard
const mgBang = (p, x, y, k, m) => {
  const v = other(p),
    s = k > 1.3 ? 2 : k > 1 ? 1 : 0,
    an = mgAim(p, m),
    c = Math.cos(an),
    d = Math.sin(an);
  SND.fist(k);
  if (s > 1) SND.drum(0.7);
  v.print = [0.05, 0.1, 0.24][s];
  mgTicks(x, y, an, [7, 8, 9][s], [3, 2.8, 3][s], [105, 115, 140][s], [190, 220, 300][s], [22, 24, 28][s], [0.13, 0.17, 0.22][s]);
  mgThrough(x, y, an, [4, 9, 20][s], [420, 680, 1350][s], [110, 210, 430][s], [0.14, 0.2, 0.34][s]);
  if (!s) return;
  if (s > 1) {
    mgDots(x + c * 160, y + d * 160, 1080, 860, { gain: 2.3, more: -0.4, l: 0.3 });
    mgSpatter(x, y, 14, an);
    mgPuffs(p.x - p.f * 160, F0, 3, 500, { flat: 1, s: 80 });
  }
  if (!(p.wordT > clk) && (s > 1 || Math.random() < 0.3)) {
    p.wordT = clk + 0.45;
    const z = s > 1 ? 290 : 150;
    // never under the bars at the top of the screen
    mgWord(s > 1 ? "don" : "ga", x + (p.f > 0 ? 330 : -330 - z * 1.7), Math.max(F0 - 1480, y - (s > 1 ? 300 : 330) + d * 160), z, {
      l: s > 1 ? 0.62 : 0.34,
      rgb: MG_INK
    });
  }
};
// something breaks, away from any fist: a wall, a body thrown on it
const mgBoom = (x, y, k) => {
  mgDots(x, y, 760 * k, 700 * k, { gain: 1.9, more: -0.3, l: 0.34 });
  for (let i = 0, n = Math.round(26 * k); i < n; i++) {
    const a = (i / n) * TAU + rnd(-0.09, 0.09),
      r = 260 * k * rnd(0.8, 1.2),
      b = r + 760 * k * rnd(0.4, 1.1);
    mgLine(x + Math.cos(a) * r, y + Math.sin(a) * r, x + Math.cos(a) * b, y + Math.sin(a) * b, rnd(10, 34) * k, {
      l: rnd(0.2, 0.36),
      rgb: i % 2 ? MG_BARE : MG_INK
    });
  }
  mgPuffs(x, y, Math.round(9 * k), 1500 * k, { r: 260 * k, s: 190 * k });
  mgSpatter(x, y, Math.round(16 * k), -Math.PI / 2, 1.2);
};
const mgGround = (x, k) => {
  mgMark("crack", x, F0 + 4, 420 * k, { flat: 0.2, l: 2.4, out: 0.2, ro: 0, pop: 0.04 });
  mgPuffs(x, F0 - 10, Math.round(9 * k), 2300 * k, { flat: 1, s: 170 * k, up: 90 });
  for (let i = 0; i < 9 * k; i++) {
    const a = -Math.PI / 2 + rnd(-0.7, 0.7),
      L = rnd(300, 900) * k,
      r = rnd(80, 420) * k * (i % 2 ? 1 : -1);
    mgLine(x + r, F0 - 20, x + r + Math.cos(a) * L * 0.6 + r * 0.3, F0 - 20 + Math.sin(a) * L, rnd(14, 34) * k, {
      l: rnd(0.2, 0.4),
      ti: 0.02,
      to: 0.95
    });
  }
};
// ── a light of the game, in ink ──
// true while everything on the screen is his page: his scenes and the opening of his super (the final blow is ink on paper for all of them)
const mgWorld = () => !!(scene_ ? scene_.p.c.manga && scene_.name !== "finish" : cine && cine.p.c.manga);
const mgOurs = (o, rgb = o.rgb) => o.add !== 0 && (rgb === MG_GLOW || mgWorld());
// P_ asks for one of its lights (effects.js): what runs becomes a line, what rings a hoop, what burns a lick of brush; what only shines is left out
const mgLight = (k, x, y, l, s0, s1, o) => {
  const L = { back: o.back !== undefined ? !!o.back : true, w8: o.w8 || 0 };
  if (k === "ring" || k === "shock") {
    if (Math.max(s0, s1) > 240 && l > 0.25 && MG.filter(m => m.is === "hoop").length < 3)
      mgMark("hoop", x, y, s0, { ...L, grow: s1 - s0, asp: o.asp || 1, flat: o.flat, l, ro: o.asp || o.flat ? 0 : rnd(0, 6), out: 0.5 });
  } else if (k === "flame" && Math.abs(o.vy || 0) > 700)
    // fire that rises fast is a wind: long strokes
    mgLine(x, y, x + (o.vx || 0) * 0.2, y + o.vy * 0.3, s0 * 0.24, {
      ...L,
      l,
      go: 0.1,
      ti: 0.3,
      to: 0.65,
      rgb: Math.random() < 0.4 ? MG_BARE : MG_INK,
      back: true
    });
  else if (k === "flame")
    Math.random() < 0.4 &&
      mgMark("lick", x, y, s0 * 1.6, {
        ...L,
        grow: s0 * 0.4,
        vy: (o.vy || 0) * 0.7,
        vx: (o.vx || 0) * 0.5,
        l,
        asp: 0.8,
        ro: o.ro || 0,
        out: 0.6,
        back: true
      });
  else if (k === "dot") P_("dot", x, y, l, s0 * 1.2, s1, { ...o, add: 0, rgb: Math.random() < 0.15 ? "217,38,26" : "12,11,16" });
  // his guard: a comb of strokes before him
  else if (k === "arc") mgTicks(x, y, o.ro || 0, 6, 1.7, s0 * 0.6, 170, 24, 0.16);
  else if (k === "flare") {
    for (const [a, q] of [
      [-0.12, 1.5],
      [1.45, 0.7]
    ])
      mgLine(x - Math.cos(a) * s1 * q, y - Math.sin(a) * s1 * q, x + Math.cos(a) * s1 * q, y + Math.sin(a) * s1 * q, s1 * 0.09, {
        ...L,
        back: false,
        l,
        ti: 0.5,
        to: 0.5,
        rgb: MG_BARE
      });
  } else if (k === "streak" || k === "leaf" || k === "splash") {
    const v = Math.hypot(o.vx || 0, o.vy || 0),
      ink = { ...L, l: Math.max(0.12, l), rgb: Math.random() < 0.5 ? MG_BARE : MG_INK };
    if (o.to) mgLine(x, y, lerp(x, o.to[0], 0.72), lerp(y, o.to[1], 0.72), 16, { ...ink, go: l * 0.7, ti: 0.04, to: 0.95 });
    else if (v > 1) {
      const q = Math.min(l, 0.3) * 0.8;
      mgLine(x, y, x + o.vx * q, y + (o.vy || 0) * q, Math.max(8, s0 * 0.3), { ...ink, go: Math.min(0.12, l * 0.6), ti: 0.5, to: 0.45 });
    } else {
      const c = Math.cos(o.ro || 0) * s1,
        s = Math.sin(o.ro || 0) * s1;
      mgLine(x - c, y - s, x + c, y + s, 14, { ...ink, ti: 0.45, to: 0.5 });
    }
  }
};

// ── the page: what is behind a staged move ──
// 'void': black, a little tone behind them, nothing moves. 'burst': white, focus lines that close on the blow. 'speed': white, lines that run
// past. 'moon': black, a printed moon. A great blow (mgCrash) has a page of its own for as long as time stands still: first black, then white.
let mgHit = null,
  mgA = 0,
  mgWhite = false;
// does the page hide all that is behind it, now and until the end of this image? (view.js asks before backing turns the page)
const mgCovers = () => {
  const b = scene_ && scene_.bg,
    c = b && scene_.p.c;
  return (
    !!(c && c.manga && bgNow && bgNow.manga && !bgNow.own) &&
    bgA > 0.99 &&
    b.a === 1 &&
    !(c.stages || {})[b.k] &&
    !PLACES[b.k] &&
    b.k !== "lcd"
  );
};
// the ring of a beat (view.js, scenes.js) on his page: ink or bare paper, whichever is seen, and red when it is time
const mgBeat = near => (near ? "217,38,26" : mgWhite ? "12,11,16" : "248,244,234");
// focus lines are drawn in bunches, close together then further and further apart, some of them going deeper: three drawings that take turns
const mgRays = (() => {
  let S = null;
  return () =>
    S ||
    (S = [7, 19, 31].map(seed => {
      const r = R(seed),
        L = [];
      for (let a = r() * 0.1; a < TAU; a += 0.02 + r() * 0.085) {
        const n = 4 + ((r() * 9) | 0),
          deep = Math.pow(r(), 1.6);
        for (let i = 0, gap = 0.008 + r() * 0.014; i < n && a < TAU; i++) {
          const e = Math.abs(i / (n - 1) - 0.4);
          L.push([a, 0.55 * (1 - deep) + 0.7 * e * e + r() * 0.1, (i === 1 ? 1 : 0.3) + r() * 0.35, r()]);
          a += gap * (1 + i * 0.35);
        }
      }
      return L;
    }));
})();
// lines from the edges of the picture towards a point, stopping at an oval round it. In points of the picture
const mgFocus = (W, H, x, y, a, b, rgb, k = 1, red = 0, seed = 0, w = 1) => {
  const S = mgRays()[seed % 3],
    z = Math.min(W, H) * 0.024 * w;
  for (const [t, q, h, u] of S) {
    const c = Math.cos(t),
      s = Math.sin(t),
      // where this line leaves the picture
      R1 = Math.min((c > 0 ? W - x : -x) / (c || 1e-6) || 1e9, (s > 0 ? H - y : -y) / (s || 1e-6) || 1e9) + 8,
      R0 = lerp(R1, (1 + q) / Math.hypot(c / a, s / b), k);
    if (R0 < R1 - 6)
      mgPen(x + c * R1, y + s * R1, x + c * R0, y + s * R0, z * h * Math.min(1.4, R1 / H + 0.35), u < red ? MG_RED : rgb, 0, 1, 0);
  }
};
const mgFill = (W, H, k, rgb, F) => mgTone(mgBox(W / 2, H / 2, W / 2 + 2, H / 2 + 2, F > 0 ? 0 : Math.PI), 1, 1, k * 2 - 1, rgb);
// the shadow of someone who stands on a page: a few level strokes under him
const mgStand = (p, rgb) => {
  if (!p.on || p.y < -700) return;
  const w = 330 * p.c.size * (1 + p.y / 900);
  for (let i = 0; i < 6; i++) {
    const h = (i - 1.6) * 13,
      q = w * (1 - Math.abs(i - 1.8) * 0.17);
    mgPen(p.x - q * (0.9 + 0.1 * (i % 2)), F0 + h, p.x + q, F0 + h, 9 - i, rgb, 0.3, 0.45);
  }
};
const mgPage = (W, H, gy, t, dt, s, k, F, al, view) => {
  const id = [1, 0, 0, 0, 1, 0],
    at = (x, y) => ap(view, x, y),
    mid = at((me.x + him.x) / 2, F0 - 800 + Math.min(me.y, him.y) * 0.5),
    // the drawings take turns twelve times a second; they stay still when everything does
    n = hs > 0 ? 0 : Math.floor(t * 12);
  mgA = mgHit ? 1 : (al = Math.min(1, al * 1.4));
  mgWhite = mgHit ? mgHit.a >= 0.085 : k === "speed" || k === "burst";
  mgOn(id);
  if (mgHit) {
    const [x, y] = at(mgHit.x, mgHit.y),
      dark = !mgWhite;
    mgFill(W, H, 1, dark ? MG_INK : MG_BARE, F);
    if (!dark) mgTone(mgBox(W / 2, H / 2, W * 0.72, H * 0.8), 2, 1.5, -0.05);
    mgFocus(
      W,
      H,
      x,
      y,
      H * (dark ? 0.2 : 0.3),
      H * (dark ? 0.16 : 0.24),
      dark ? MG_BARE : MG_INK,
      1,
      dark ? 0 : 0.05,
      dark ? 1 : 2,
      dark ? 1 : 1.5
    );
  } else if (k === "speed") {
    mgFill(W, H, al, MG_BARE, F);
    mgTone(mgBox(W / 2, H * 0.8, H * 0.2 + 2, W / 2 + 2, -Math.PI / 2), 1, 0.62 * al, -0.06);
    mgTone(mgBox(W / 2, H * 0.2, H * 0.2 + 2, W / 2 + 2, Math.PI / 2), 1, 0.4 * al, -0.06);
    const r = R(11);
    for (let i = 0; i < 120; i++) {
      // packed at the top and the bottom, a few hairs in the middle
      const e = r() * 2 - 1,
        y = H * (0.5 + 0.56 * Math.sign(e) * Math.pow(Math.abs(e), 0.42)),
        far = Math.abs(y / H - 0.5) * 2,
        L = W * (0.35 + r() * 0.9),
        v = W * (3.4 + r() * 2.6),
        x = ((((r() * 3 * W - F * s * v) % (W * 2.4)) + W * 2.4) % (W * 2.4)) - W * 0.9,
        w = H * (0.002 + 0.075 * Math.pow(r(), 3) * far * far) * al;
      if (r() < al) mgPen(x - F * -L * 0.5, y, x - F * L * 0.5, y, w, i % 17 === 5 ? MG_RED : MG_INK, 0.12, 0.8);
    }
  } else if (k === "burst") {
    mgFill(W, H, al, MG_BARE, F);
    mgTone(mgBox(W / 2, H / 2, W * 0.72, H * 0.8), 2, 1.1, -0.06);
    // upright, the two of them fill the width: the lines come from above and below
    if (H > W * 1.1) mgFocus(W, H, mid[0], mid[1], W * 0.8, H * 0.27, MG_INK, al, 0.03, n, 1.15);
    else mgFocus(W, H, mid[0], mid[1], H * 0.52, H * 0.4, MG_INK, al, 0.03, n, 1.15);
  } else {
    mgFill(W, H, al, MG_INK, F);
    if (k === "moon") {
      const r = Math.min(H * 0.42, W * 0.6);
      mgQuad(mgBox(W / 2, H * 0.46, r, r), MG_ROUND, MG_BARE, al, 3, r, 1.2, 0);
      for (let i = 0; i < 5; i++)
        mgPen(
          W * (0.08 + 0.13 * i),
          H * (0.62 + 0.05 * (i % 3)),
          W * (0.5 + 0.12 * i),
          H * (0.62 + 0.05 * (i % 3)),
          H * 0.012,
          i % 2 ? MG_BARE : MG_INK,
          0.4,
          0.5
        );
    } else mgTone(mgBox(mid[0], mid[1], H * 1.05, H * 0.72), 0, 0.42, -0.03, MG_BARE, al);
  }
  // the floor
  if (gy < H * 1.05 && k !== "moon") {
    if (mgA > 0.6) {
      mgOn(view);
      for (const p of [me, him]) mgStand(p, mgWhite ? MG_INK : MG_BARE);
    }
  }
  mgFlush();
};
// the blow everything was for: its page, the sound across it, what flies. Everything stands still while it is read
const mgCrash = (p, x, y, k, o = {}) => {
  mgHit = { x, y, a: 0 };
  // a clean page: what was gathering is gone
  MG = [];
  p.aura = 0;
  shk = Math.max(shk, 22 * k);
  hs = Math.max(hs, o.hs === undefined ? 16 : o.hs);
  SND.boom(k);
  const an = p.f > 0 ? -0.1 : Math.PI + 0.1;
  mgTicks(x, y, an, 5, 2.6, 110, 190 * k, 24, 0.24, { rgb: MG_INK });
  mgTicks(x, y, an, 13, 5.2, 300 * k, 520 * k, 46, 0.3, { rgb: MG_INK, back: true, edge: 0 });
  mgSpatter(x, y, Math.round(16 * k), an, 1.3);
  // across the page: one letter over his shoulder, the other one where the blow goes
  MG_WORDS[o.word || "don"].forEach(([c], i) =>
    mgMark(c, 0, 0, [0.17, 0.23][i], {
      on: [
        [-0.52, -0.5],
        [0.74, -0.22]
      ][i],
      l: 0.7,
      pop: 0.05,
      w8: i * 0.05,
      ro: -0.08,
      sk: 0.16,
      out: 0.3
    })
  );
};

// ── the fighters on the page ──
// p's place in the room, from his drawing
const mgPlace = p => {
  const z = p.c.size;
  return [-p.f * z, 0, p.x + p.f * 555 * z, 0, z, F0 * (1 - z) + p.y];
};
const mgRing = n => [...Array(n)].map((_, i) => [Math.cos(((i + 0.5) / n) * TAU), Math.sin(((i + 0.5) / n) * TAU)]);
const MG_R8 = mgRing(8),
  MG_R6 = mgRing(6);
// L: see the shader. runs: which pieces, and how they are turned
const mgBody = (o, M, al, tint, L = 0, runs) => {
  const G = MG_().body;
  gl.useProgram(G.p);
  gl.uniform1f(G.u.Z, mgCell());
  gl.uniform1f(G.u.L, L);
  drawPieces(o, M, al, tint, G, runs);
};
// what he was a moment ago: his lines alone (a storm of fists has its own way to say it, mgArms)
const mgGhost = (p, g, view) => {
  if (!(p.arms > 0)) mgBody(g, mul(view, g.M), 0.9 * (1 - (clk - g.t) / 0.2), [0, 0, 0, 0], 1);
};
// a figure set off from the page: bare paper round him, then the line of a pen, then himself. z: the paper, in points
// pen: false for who is drawn with that line already (Tetsu's own art). run: [matrix, from, n], one of his pieces rather than all of him
const mgFigure = (o, M, z, pen, run) => {
  const l = o.look.lists[o.order],
    [A, from, n] = run || [mul(M, o.flip), l.from, l.n],
    round = (ring, w, rgb) =>
      drawPieces(
        o,
        M,
        1,
        [...rgb, 1],
        BODY_,
        ring.map(([x, y]) => [mul(tr(x * w, y * w), A), from, n])
      );
  round(run ? MG_R6 : MG_R8, z, MG_BARE);
  if (pen) round(MG_R6, z * 0.42, MG_INK);
  mgBody(o, M, 1, [0, 0, 0, 0], 0, [[A, from, n]]);
};
// the same for a whole one in the room, at each image: his shape is drawn once, in a picture kept aside, and one pass lays it all round him,
// where mgFigure draws him 8 times over, or 14 (a figure can fill the screen: that was a third of the time of an image)
let mgST = null;
const mgRim = (() => {
  let G = null;
  const all = (L, w) => L.map(([x, y]) => `k(vec2(${(x * w).toFixed(4)},${(-y * w).toFixed(4)}))`).join("*");
  return () => {
    if (G) return G;
    const p = FX_.mkp(
      "attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}",
      // what each pass left of what was under it: first the paper, then the ink over it
      `precision highp float;varying vec2 v;uniform sampler2D T;uniform vec2 z;uniform float pen;const vec3 INK=vec3(${MG_INK}),BARE=vec3(${MG_BARE});
float k(vec2 d){return 1.-texture2D(T,v-d*z).a;}
void main(){float p=${all(MG_R8, 1)},i=1.;if(pen>.5)i=${all(MG_R6, 0.42)};gl_FragColor=vec4(BARE,1.)*(1.-p)*i+vec4(INK,1.)*(1.-i);}`
    );
    return (G = { p, u: FX_.un(p, ["T", "z", "pen"]), q: new Float32Array(8) });
  };
})();
const mgStanding = (o, M, z, pen) => {
  const W = cv.width,
    H = cv.height,
    G = mgRim(),
    A = mul(M, o.flip),
    P = o.out;
  // where he is in the picture
  let x0 = 1e9,
    y0 = 1e9,
    x1 = -1e9,
    y1 = -1e9;
  for (let i = 0; i < P.length; i += 2) {
    const a = P[i],
      b = P[i + 1];
    if (!a && !b) continue;
    const x = A[0] * a + A[1] * b + A[2],
      y = A[3] * a + A[4] * b + A[5];
    if (x < x0) x0 = x;
    if (x > x1) x1 = x;
    if (y < y0) y0 = y;
    if (y > y1) y1 = y;
  }
  if (x1 <= x0 || y1 <= y0) return;
  const e = Math.ceil(z) + 2,
    box = e =>
      gl.scissor(Math.floor(x0 - e), Math.floor(H - y1 - e), Math.ceil(x1 - x0 + 2 * e) + 1, Math.ceil(y1 - y0 + 2 * e) + 1);
  mgST = mgAside(mgST, W, H);
  gl.bindFramebuffer(gl.FRAMEBUFFER, mgST.f);
  gl.viewport(0, 0, W, H);
  gl.enable(gl.SCISSOR_TEST);
  box(2 * e); // (the pass looks a little further than where it draws: the one before must not be there any more)
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  drawPieces(o, M, 1, [0, 0, 0, 0]);
  gl.bindFramebuffer(gl.FRAMEBUFFER, PXV.fb);
  gl.useProgram(G.p);
  gl.uniform1i(G.u.T, 0);
  gl.uniform2f(G.u.z, z / W, z / H);
  gl.uniform1f(G.u.pen, pen ? 1 : 0);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, mgST.t);
  box(e);
  G.q.set([-1, -1, 1, -1, -1, 1, 1, 1]);
  gl.bindBuffer(gl.ARRAY_BUFFER, MG_().vb);
  gl.bufferData(gl.ARRAY_BUFFER, G.q, gl.DYNAMIC_DRAW);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  gl.disable(gl.SCISSOR_TEST);
  quads_();
  mgBody(o, M, 1, [0, 0, 0, 0]);
};
// is he printed now, and how: false, or the L of the shader
const mgPrinted = p => (mgWorld() && mgA > 0.5) || p.print > 0;
const mgBone = (B, n) => B.subarray(BI[n] * 6, BI[n] * 6 + 6);
// his front hand, in his drawing: ["S" or "N" (which arm it is), where the fist is]
const mgHand = o => {
  const J = o.look.R.joints,
    S = ap(mgBone(o.B, "SH"), ...J.sword[2]),
    N = ap(mgBone(o.B, "NH"), ...J.near[2]);
  return S[0] < N[0] ? ["S", S] : ["N", N];
};
// a storm of fists: the arm he strikes with, drawn again and again round his shoulder, each at its own height
const mgArms = (p, view, n) => {
  const o = p.body,
    L = o.look,
    l = L && L.lists[o.order],
    B = o.B,
    J = L && L.R.joints;
  if (!l || !o.out) return;
  let at = l.from;
  const run = {};
  for (const q of l.parts) {
    const c = q.m[0] * q.m[1] * 6;
    for (const k of ["S", "N"])
      if (/^(arm|fore|fist|open|grip)[SN]$/.test(q.n) && q.n.slice(-1) === k)
        run[k] = [run[k] ? run[k][0] : at, (run[k] ? run[k][1] : 0) + c];
    at += c;
  }
  const [k, fist] = mgHand(o),
    s = ap(mgBone(B, k === "S" ? "S1" : "N1"), ...J[k === "S" ? "sword" : "near"][0]),
    M = mul(view, mgPlace(p)),
    r = R(Math.floor(clk * 24)),
    lv = Math.atan2(fist[1] - s[1], s[0] - fist[0]);
  // from the outermost to the middle one, each with its own line of paper: they are counted at a glance
  for (let i = 0; i < n; i++) {
    // more of them low than high: his face, and the other one's, stay clear
    const a = (i % 2 ? -0.3 : 0.85) * (1 - i / n) + (r() - 0.5) * 0.16,
      D = mul(tr(150 + r() * 130, (r() - 0.5) * 90), about(lv + a, s[0], s[1])),
      A = mul(mul(M, o.flip), D);
    mgFigure(o, M, 3, false, [A, ...run[k]]);
  }
};
// the lines his fist draws in the air: a comb of them, as wide as it. They begin one after the other and are worn away from their oldest end
const mgTrail = (p, view) => {
  if (p.arms > 0) return;
  mgOn(view);
  const T = p.trail,
    i = MGC.comb,
    u0 = (i % 4) / 4 + 0.006,
    v0 = (i >> 2) / 4 + 0.006,
    w = 0.238,
    life = 0.15;
  let run = 0;
  for (let j = 1; j < T.length; j++) {
    const a = T[j - 1],
      b = T[j];
    if (!a || !b || !b.j || b.sp < 3000) {
      run = 0;
      continue;
    }
    run++;
    if (clk - b.t > life) continue;
    const at = (q, n) => u0 + w * Math.min(cl(1 - (clk - q.t) / life), n / 6),
      ua = at(a, run - 1),
      ub = at(b, run),
      o = (q, z) => [q.c[0] + (q[z][0] - q.c[0]) * 1.25, q.c[1] + (q[z][1] - q.c[1]) * 1.25];
    mgQuad([...o(a, "a"), ...o(b, "a"), ...o(a, "p"), ...o(b, "p")], [ua, v0, ub, v0, ua, v0 + w, ub, v0 + w], MG_INK, 1, 1, 1.2, 1, 0);
  }
  mgFlush();
};

// ── panels: the page cut in pieces for a moment ──
// Each one is a still drawing: made once, in a corner of one picture kept aside, then laid on the screen between slanted gutters.
// L: { P: its four corners (parts of the picture: top left, top right, bottom left, bottom right), who, x, y or where() that says them, vh (what is framed, as look_),
// roll, bg: 'ink' or 'bare', from: where it slides in from, wait }
let mgK = null;
const mgPanels = (L, l) => {
  mgK = { L, l, a: 0, T: null };
};
let mgKT = null;
const mgKeep = (W, H) => (mgKT = mgAside(mgKT, W, H));
// a picture kept aside, as large as the screen: K, or another one if the screen changed
const mgAside = (K, W, H) => {
  if (K && K.W === W && K.H === H) return K;
  if (K) {
    gl.deleteTexture(K.t);
    gl.deleteFramebuffer(K.f);
  }
  const t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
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
  return { t, f, W, H };
};
// the box a panel stands in, and its corner of the picture kept aside: the first on the left, the others one over the other on the right
const mgBoxOf = P => {
  const x = Math.min(P[0], P[4]),
    y = Math.min(P[1], P[3]);
  return [x, y, Math.max(P[2], P[6]) - x, Math.max(P[5], P[7]) - y];
};
const mgCellOf = (i, n) => (i ? [0.5, (i - 1) / Math.max(1, n - 1), 0.5, 1 / Math.max(1, n - 1)] : [0, 0, n > 1 ? 0.5 : 1, 1]);
const mgDrawPanels = (W, H, fb) => {
  const K = mgK,
    n = K.L.length,
    T = mgKeep(W, H),
    C = CLIP;
  // drawn once, and again if the picture changed size
  if (K.T !== T) {
    K.T = T;
    gl.bindFramebuffer(gl.FRAMEBUFFER, T.f);
    gl.enable(gl.SCISSOR_TEST);
    K.L.forEach((L, i) => {
      const [bx, by, bw, bh] = mgBoxOf(L.P),
        // who moves fast is framed where he is now, not where he was when it was asked for
        [x, y] = L.where ? L.where() : [L.x, L.y],
        c = mgCellOf(i, n),
        w = Math.round(c[2] * W),
        h = Math.round(c[3] * H),
        y0 = H - Math.round((c[1] + c[3]) * H),
        // its cell is not quite its shape: the drawing is squeezed there, and comes back right on the screen
        z = ((bh * H) / L.vh) * (h / (bh * H)),
        zx = ((bh * H) / L.vh) * (w / (bw * W)),
        ink = L.bg !== "bare",
        V = mul(mul(tr(w / 2, h / 2), [zx, 0, 0, 0, z, 0]), mul(ro(L.roll || 0), tr(-x, -y)));
      gl.viewport(Math.round(c[0] * W), y0, w, h);
      gl.scissor(Math.round(c[0] * W), y0, w, h);
      CLIP = [2 / w, 0, -1, 0, -2 / h, 1];
      mgOn([1, 0, 0, 0, 1, 0]);
      mgFill(w, h, 1, ink ? MG_INK : MG_BARE, 1);
      mgTone(mgBox(w / 2, h, h, w * 0.5, -Math.PI / 2), 1, 0.9, -0.3, ink ? MG_BARE : MG_INK);
      const f = L.focus || [0.5, 0.5];
      if (L.lines === "fall") {
        const r = R(9);
        mgQuad(mgBox(w * 0.5, h * 0.42, w * 0.36, (w * 0.36 * zx) / z), MG_ROUND, MG_BARE, 1, 3, w * 0.36, 1.2, 0);
        for (let j = 0; j < 40; j++) {
          const x = w * r(),
            y = h * (r() * 1.3 - 0.5);
          mgPen(
            x,
            y + h * (0.3 + r() * 0.7),
            x,
            y,
            w * (0.004 + 0.022 * Math.pow(r(), 3)),
            Math.abs(x / w - 0.5) < 0.34 ? MG_INK : MG_BARE,
            0.2,
            0.7
          );
        }
      } else if (L.lines === "run") {
        const r = R(5 + i);
        for (let j = 0; j < 46; j++) {
          const y = h * r(),
            x = w * (r() * 1.4 - 0.4);
          mgPen(x, y, x + w * (0.4 + r()), y, h * (0.004 + 0.03 * Math.pow(r(), 3)), ink ? MG_BARE : MG_INK, 0.2, 0.7);
        }
      } else mgFocus(w, h, w * f[0], h * f[1], w * 0.36, h * 0.4, ink ? MG_BARE : MG_INK, 1, 0, i, 1.1);
      mgFlush();
      for (const p of L.who) {
        const M = mul(V, mgPlace(p));
        mgFigure(p.body, M, Math.max(3, h / 90), !p.c.manga);
      }
    });
    gl.disable(gl.SCISSOR_TEST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.viewport(0, 0, W, H);
    CLIP = C;
  }
  K.L.forEach((L, i) => {
    const u = cl((K.a - (L.wait || 0)) / 0.07),
      q = cl((K.a - K.l + 0.1) / 0.1),
      k = Math.pow(1 - u, 2) + q * q;
    if (!u) return;
    const [bx, by, bw, bh] = mgBoxOf(L.P),
      c = mgCellOf(i, n),
      F = L.from || [0, 0],
      P = L.P.map((v, j) => (j % 2 ? v * H + F[1] * k * H : v * W + F[0] * k * W)),
      m = CLIP;
    for (let j = 0; j < 4; j++) {
      const o = j * 4;
      mgPV[o] = P[2 * j];
      mgPV[o + 1] = P[2 * j + 1];
      mgPV[o + 2] = c[0] + ((L.P[2 * j] - bx) / bw) * c[2];
      mgPV[o + 3] = 1 - (c[1] + ((L.P[2 * j + 1] - by) / bh) * c[3]);
    }
    gl.useProgram(P2);
    gl.enableVertexAttribArray(1);
    gl.uniform3f(U2.m0, m[0], m[1], m[2]);
    gl.uniform3f(U2.m1, m[3], m[4], m[5]);
    gl.uniform4f(U2.tint, 0, 0, 0, 0);
    gl.uniform1f(U2.N, 0);
    gl.uniform1f(U2.al, 1);
    gl.uniform1i(U2.T, 0);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, T.t);
    gl.bindBuffer(gl.ARRAY_BUFFER, MG_().vb);
    gl.bufferData(gl.ARRAY_BUFFER, mgPV, gl.DYNAMIC_DRAW);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 16, 0);
    gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 16, 8);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.disableVertexAttribArray(1);
    quads_();
    // its frame: the paper of the gutter, then the line of the frame
    mgOn([1, 0, 0, 0, 1, 0]);
    const S = [
        [0, 1],
        [1, 3],
        [3, 2],
        [2, 0]
      ],
      z = Math.min(W, H);
    for (const [w, rgb] of [
      [0.026, MG_BARE],
      [0.008, MG_INK]
    ])
      for (const [a, b] of S) mgPen(P[2 * a], P[2 * a + 1], P[2 * b], P[2 * b + 1], z * w, rgb, 0, 0);
    mgFlush();
  });
};
const mgPV = new Float32Array(16);
// his eye, in the room
const mgEye = p => at2(p, p.b, ap(p.b.HEAD, p.body.look.R.joints.neck[0] - 34, p.body.look.R.joints.neck[1] - (p.c.eye || 118)));
// the corners of a panel, seen from the other side when he comes from the right
const mgSide = (f, P) => (f > 0 ? P : [1 - P[2], P[3], 1 - P[0], P[1], 1 - P[6], P[7], 1 - P[4], P[5]]);
// the opening of his super: who, his eyes, and the one who will take it
const mgOpening = p => {
  const v = other(p),
    e = mgEye(p),
    w = mgEye(v),
    f = p.f,
    side = P => mgSide(f, P),
    tall = innerHeight > innerWidth * 1.1;
  mgPanels(
    tall
      ? [
          {
            P: side([-0.05, -0.02, 1.05, -0.02, -0.05, 0.47, 1.05, 0.41]),
            who: [p],
            x: e[0] + f * 60,
            y: e[1] + 260,
            vh: 1000,
            roll: -0.05 * f,
            from: [-f, 0]
          },
          {
            P: side([-0.05, 0.485, 1.05, 0.425, -0.05, 0.66, 1.05, 0.7]),
            who: [p],
            x: e[0] + f * 20,
            y: e[1] + 22,
            vh: 175,
            roll: 0.04 * f,
            bg: "bare",
            lines: "run",
            from: [f, 0],
            wait: 0.12
          },
          {
            P: side([-0.05, 0.675, 1.05, 0.715, -0.05, 1.02, 1.05, 1.02]),
            who: [v],
            x: w[0],
            y: w[1] + 190,
            vh: 760,
            from: [0, 0.5],
            wait: 0.24
          }
        ]
      : [
          {
            P: side([-0.02, -0.03, 0.57, -0.03, -0.02, 1.03, 0.45, 1.03]),
            who: [p],
            x: e[0] + f * 40,
            y: e[1] + 300,
            vh: 1050,
            roll: -0.05 * f,
            from: [-0.7 * f, 0]
          },
          {
            P: side([0.585, -0.03, 1.02, -0.03, 0.527, 0.5, 1.02, 0.42]),
            who: [p],
            x: e[0] + f * 10,
            y: e[1] + 4,
            vh: 190,
            roll: 0.05 * f,
            bg: "bare",
            lines: "run",
            from: [0.6 * f, 0],
            wait: 0.12
          },
          {
            P: side([0.523, 0.535, 1.02, 0.455, 0.465, 1.03, 1.02, 1.03]),
            who: [v],
            x: w[0] - f * 40,
            y: w[1] + 170,
            vh: 640,
            from: [0.3 * f, 0.7],
            wait: 0.24
          }
        ],
    0.86
  );
};
// a small panel laid on the scene, high on the side the blow goes to: what is out of the picture, or too small in it
const mgInset = (p, L, l) => {
  const f = p.f,
    tall = innerHeight > innerWidth * 1.1,
    P = tall ? [0.42, 0.06, 0.96, 0.03, 0.38, 0.33, 0.93, 0.35] : [0.665, 0.06, 0.965, 0.025, 0.62, 0.6, 0.925, 0.635];
  mgPanels([{ P: mgSide(f, P), from: [0.5 * f, 0], ...L }], l);
};

// ── what a scene of his gets besides, at its images ──
// a storm: one letter more every few images, all round them, on the page (clear of the bars and of the count of blows, hud.js)
const mgStorm = (from, to, every) => {
  const L = [],
    S = [
      [-0.6, -0.56, 0.12],
      [0.6, -0.54, 0.13],
      [-0.8, 0.46, 0.15],
      [0.83, 0.4, 0.13],
      [-0.84, -0.04, 0.11],
      [0.85, -0.08, 0.12]
    ];
  for (let t = from, i = 0; t < to; t += every, i++) {
    const [x, y, z] = S[i % 6];
    L.push([
      t,
      () =>
        mgMark("da", 0, 0, z, {
          on: [x, y],
          l: 0.62,
          pop: 0.06,
          ro: rnd(-0.22, 0.1),
          sk: 0.16,
          out: 0.25,
          rgb: i % 6 === 3 ? MG_RED : MG_INK
        })
    ]);
  }
  return L;
};
const MG_SCENES = {
  super: mgStorm(58, 168, 9),
  // he falls from the sky, and he who waits does not look up
  heaven: [[58, (p, v) => mgInset(p, { who: [v], where: () => [v.x, F0 + v.y - 760], vh: 2050, roll: 0.3 * p.f, lines: "fall" }, 0.66)]],
  // one inch: the fist that touches him, the eyes of him who feels it
  inch: [
    [
      16,
      (p, v) => {
        const h = ap(mgPlace(p), ...ap(p.body.flip, ...mgHand(p.body)[1])),
          e = mgEye(v),
          f = p.f,
          tall = innerHeight > innerWidth * 1.1;
        mgPanels(
          [
            {
              P: mgSide(
                f,
                tall ? [-0.05, -0.02, 1.05, -0.02, -0.05, 0.56, 1.05, 0.48] : [-0.02, -0.03, 0.62, -0.03, -0.02, 1.03, 0.48, 1.03]
              ),
              who: [v, p],
              x: h[0],
              y: h[1],
              vh: 520,
              roll: -0.1 * f,
              from: tall ? [0, -0.7] : [-0.7 * f, 0]
            },
            {
              P: mgSide(
                f,
                tall ? [-0.05, 0.575, 1.05, 0.495, -0.05, 1.02, 1.05, 1.02] : [0.637, -0.03, 1.02, -0.03, 0.497, 1.03, 1.02, 1.03]
              ),
              who: [v],
              x: e[0] - f * 10,
              y: e[1] + 30,
              vh: 420,
              roll: 0.06 * f,
              bg: "bare",
              from: tall ? [0, 0.7] : [0.7 * f, 0],
              wait: 0.07
            }
          ],
          0.46
        );
      }
    ],
    [62, (p, v) => mgCrash(p, v.x, F0 - 850, 1.25, { hs: 22, word: "zun" })]
  ],
  rain: mgStorm(8, 62, 8)
};
const mgExtras = c => {
  const L = MG_SCENES[c.name];
  if (!c.p.c.manga || !L) return;
  c.mg = c.mg || 0;
  while (c.mg < L.length && L[c.mg][0] <= c.t) L[c.mg++][1](c.p, c.v);
};

// ── the hooks of the picture (view.js) ──
const mgReset = () => {
  MG = [];
  mgHit = mgK = null;
  mgA = 0;
};
// before anything is drawn: is there a page at all? raw: seconds of the clock, not of the fight
const mgFrame = dt => {
  // the shaders and the sheet are made as the fight opens, not at the first blow (it would stop the picture for half a second)
  if (me.c.manga || him.c.manga) {
    MG_();
    mgRim();
  }
  mgA = 0;
  for (const p of [me, him]) {
    p.print = Math.max(0, (p.print || 0) - dt);
    p.arms = Math.max(0, (p.arms || 0) - dt);
  }
  if (mgHit && (mgHit.a += dt) > 0.12 && hs <= 0) mgHit = null;
  if (mgK && (mgK.a += dt) > mgK.l) mgK = null;
  // the great characters of common.js would lie over both of them: here the sounds are drawn
  kan.style.visibility = mgWorld() ? "hidden" : "";
};
const mgBehind = view => mgDraw(view, true);
const mgBefore = (view, W, H, fb) => {
  mgDraw(view, false);
  if (mgK) mgDrawPanels(W, H, fb);
};
// one touch among many (a storm of fists): three strokes and the arm that brought it, never enough to hide anyone
const mgTouch = (x, y, r) => {
  mgTicks(x, y, rnd(-0.6, 0.6) + (scene_ && scene_.p.f < 0 ? Math.PI : 0), 4, 2.6, r * 0.22, r * 0.75, 17, 0.11);
  if (scene_) scene_.p.arms = 0.14;
};
// a line across everything, through a point
const mgStreak = (x, y, an, k, l) => {
  const c = Math.cos(an) * 620 * k,
    s = Math.sin(an) * 620 * k;
  mgLine(x - c, y - s, x + c, y + s, 22 * k, { l, ti: 0.5, to: 0.48, rgb: MG_BARE, edge: 2.5 });
};
