// ── Under the game: the WebGL canvas and its one way of drawing a picture, the wind, the petals, the sounds ──
// Taken from the living sakura screen (../rig/, ../studies/pt/), where it was tried: a picture is a quad with its matrix (`draw`, `drawMesh`
// come from it), the shader moves what the wind takes (grass, boughs). All the files of this folder share one scope.
const BW = 1536,
  BH = 1024,
  TAU = Math.PI * 2;
const mk = (w, h) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
};
const R = s => () => {
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const cl = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v),
  mix = (a, b, t) => a + (b - a) * t,
  sm = (a, b, v) => {
    const t = cl((v - a) / (b - a));
    return t * t * (3 - 2 * t);
  };
const cv = document.getElementById("sc"),
  ov = document.getElementById("ov"),
  o2 = ov.getContext("2d"),
  gl = cv.getContext("webgl", { alpha: false, antialias: false, failIfMajorPerformanceCaveat: true });
const VS =
  "attribute vec2 a;uniform vec3 m0,m1;uniform vec4 box;varying vec2 v;void main(){v=box.xy+a*box.zw;vec3 p=vec3(v,1.);gl_Position=vec4(dot(m0,p),dot(m1,p),0.,1.);}";
const FS = `precision highp float;varying vec2 v;uniform sampler2D T,M;uniform float t,wind,gust,mode,N,far,al;uniform vec2 sz;uniform vec4 pose,pose2;uniform vec4 B[4];uniform float Ba[4];
vec2 bgh(vec2 p){vec2 o=vec2(0);for(int i=0;i<4;i++){vec2 a=B[i].xy,d=B[i].zw-a;float L=length(d);d/=L;vec2 q=p-a;float u=dot(q,d)/L,e=abs(q.x*d.y-q.y*d.x)/(L*.2+95.);float w=clamp(u,0.,1.15);w=w*w*(1.6-.6*w)*exp(-e*e);float g=-Ba[i]*w;o+=vec2(q.x*cos(g)-q.y*sin(g),q.x*sin(g)+q.y*cos(g))-q;}return p+o;}
float h(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
vec4 tx(vec2 u){if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return vec4(0);return texture2D(T,u);}
vec2 cloth(vec2 p){
 p.y-=pose.y*(1.-smoothstep(520.,665.,p.y));
 p.x+=pose.w*(1.-smoothstep(480.,665.,p.y))*.5;
 float k=1.-smoothstep(256.,395.,p.y),a=-pose.x*k;vec2 c=vec2(276.,335.),d=p-c;p=c+vec2(d.x*cos(a)-d.y*sin(a),d.x*sin(a)+d.y*cos(a));
 k=1.-smoothstep(100.,124.,p.y);a=-pose2.x*k;c=vec2(250.,113.);d=p-c;p=c+vec2(d.x*cos(a)-d.y*sin(a),d.x*sin(a)+d.y*cos(a));
 float br=.5+.5*sin(t*1.5);p.y+=br*2.*(1.-smoothstep(150.,330.,p.y));p.x+=(p.x-262.)*-.007*br*(1.-smoothstep(230.,320.,p.y))*smoothstep(100.,140.,p.y);
 float w=smoothstep(195.,250.,p.y)*(1.-smoothstep(318.,372.,p.y))*pose2.y;p.x=p.x>305.?305.+(p.x-305.)*(1.+1.9*w):p.x;
 float dn=clamp((p.y-307.)/317.,0.,1.),rt=clamp((p.x-225.)/262.,0.,1.);vec2 A=vec2(168.,322.),B=vec2(342.,468.);float q=clamp(dot(p-A,B-A)/dot(B-A,B-A),0.,1.);float s=smoothstep(9.,46.,distance(p,A+(B-A)*q));
 float legs=1.-smoothstep(625.,655.,p.y)*(1.-smoothstep(395.,420.,p.x));
 float am=wind*(dn*dn*3.2+pow(rt,1.4)*smoothstep(.05,.5,dn)*17.)*s*legs;float ph=t*3.1-p.x*.021-p.y*.013;
 vec2 o=vec2(am*(sin(ph)*.55+sin(ph*.53+1.3)*.4)+wind*dn*rt*7.*s*legs,am*(cos(ph*.9+.6)*.8+sin(ph*1.7)*.22)-am*.1);
 float hr=smoothstep(281.,326.,p.x)*smoothstep(84.,92.,p.y)*(1.-smoothstep(112.,126.,p.y));o+=hr*wind*vec2(sin(t*4.-p.x*.09)*2.5,sin(t*4.6-p.x*.11)*6.);
 float sl=smoothstep(318.,385.,p.x)*smoothstep(215.,335.,p.y)*(1.-smoothstep(335.,360.,p.y));o+=sl*wind*vec2(sin(ph*.8)*4.,cos(ph)*2.5);
 float ls=smoothstep(235.,345.,p.y)*(1.-smoothstep(345.,362.,p.y))*smoothstep(180.,226.,p.x)*(1.-smoothstep(236.,250.,p.x));o+=ls*wind*vec2(sin(ph+1.)*2.2,cos(ph*1.1)*1.6);
 return p-o;}
void main(){vec2 u=v/sz;vec4 c;
 if(mode<.5)c=tx(u);
 else if(mode<1.5){u=bgh(v)/sz;float m=texture2D(M,clamp(u,0.,1.)).r;float a=n(v*.006)*6.28+n(v*.017+9.)*3.;vec2 d=vec2(sin(t*1.05+a)*3.+sin(t*2.6+v.x*.045+a)*1.1,cos(t*.9+a*1.3)*2.4+sin(t*3.1+v.y*.06+a)*1.)*(1.+gust*2.6);d.x-=gust*5.;vec2 e=1./sz;vec2 q=u-d*m*e;c=tx(q);float k=min(min(tx(q+vec2(e.x*1.3,0)).a,tx(q-vec2(e.x*1.3,0)).a),min(tx(q+vec2(0,e.y*1.3)).a,tx(q-vec2(0,e.y*1.3)).a));float b=c.a>0.?min(c.a,k):0.;c=c.a>0.?c/c.a*smoothstep(.25,.95,b):vec4(0);}
 else if(mode<2.5){float m=texture2D(M,clamp(u,0.,1.)).r;float g=sin(t*1.7-v.x*.02+n(v*.02)*4.)*1.7*(1.+gust*1.8)+sin(t*4.1-v.x*.07)*.5;vec2 q=u+vec2(g+gust*1.5,abs(g)*.25)*m/sz;q.x=fract(q.x);c=tx(q);}
 else if(mode<3.5)c=tx(cloth(v)/sz);
 else if(mode<4.5){vec2 q=u;q.x=q.x*.92+.04+sin(t*.012)*.035;q+=vec2(fb(v*.004+t*.012)-.5,fb(v*.004-t*.01+5.)-.5)*.012;c=texture2D(T,q);
  vec3 z=mix(vec3(.02,.03,.12),vec3(.2,.1,.27),smoothstep(0.,.75,u.y));z+=vec3(.12,.05,.13)*fb(v*.004+t*.01)*(1.-u.y);vec2 g=floor(v/7.);float s=step(.986,h(g))*(1.-smoothstep(.4,.62,u.y));vec2 f=fract(v/7.)-.5;z+=s*smoothstep(.22,.02,length(f))*(.55+.45*sin(t*1.6+h(g+3.)*40.));
  float r=distance(v,vec2(190.,300.));z+=vec3(1.,.55,.75)*.5*exp(-r*.011);float D=smoothstep(75.,73.,r);vec2 mv=(v-vec2(190.,300.))/74.;vec3 mo=mix(vec3(1.,.9,.92),vec3(.87,.6,.72),smoothstep(-.3,1.3,mv.x*.6+mv.y*.6+length(mv)*.5));mo*=1.-.2*smoothstep(.48,.62,fb(mv*1.9+3.));z=mix(z,mo,D);c=vec4(mix(c.rgb,z,N),1.);gl_FragColor=c;return;}
 else{float d=fb(v*vec2(.0055,.012)+vec2(-t*.022*far,0.)+fb(v*.006+t*.012)*.9);float a=smoothstep(.36,.72,d+.2-pow(abs(u.y*2.-1.),2.)*.42)*smoothstep(0.,.16,u.x)*smoothstep(1.,.84,u.x);vec3 q=mix(vec3(.78,.83,.93),vec3(.98,.97,.98),smoothstep(.35,.75,d));q=mix(q,vec3(.3,.2,.42),N);c=vec4(q,1.)*a*al;gl_FragColor=c;return;}
 float g=dot(c.rgb,vec3(.3,.59,.11)),k=N*far;c.rgb=mix(c.rgb,mix(c.rgb,vec3(g),.32)*vec3(.34,.29,.6),k);gl_FragColor=c*al;}`;
const pr = gl.createProgram();
for (const [k, s] of [
  [gl.VERTEX_SHADER, VS],
  [gl.FRAGMENT_SHADER, FS]
]) {
  const h = gl.createShader(k);
  gl.shaderSource(h, s);
  gl.compileShader(h);
  if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h));
  gl.attachShader(pr, h);
}
gl.linkProgram(pr);
gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
gl.enableVertexAttribArray(0);
gl.bindAttribLocation(pr, 0, "a");
gl.vertexAttribPointer(gl.getAttribLocation(pr, "a"), 2, gl.FLOAT, false, 0, 0);
gl.enable(gl.BLEND);
gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
const U = {};
for (const n of ["m0", "m1", "box", "T", "M", "t", "wind", "gust", "mode", "N", "far", "al", "sz", "pose", "pose2", "B", "Ba"])
  U[n] = gl.getUniformLocation(pr, n);
gl.uniform1i(U.T, 0);
gl.uniform1i(U.M, 1);
const tex = s => {
  const x = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, x);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, s);
  for (const [k, v] of [
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]
  ])
    gl.texParameteri(gl.TEXTURE_2D, k, v);
  return x;
};
let sam_ = {},
  X = {},
  P = {},
  night = 0,
  nT = 0,
  zoom = 0,
  zT = 0,
  wind = 0.6,
  gust = 0,
  iai = -1,
  bow = -1,
  last = 0,
  px = 0,
  py = 0,
  cut = -1;
const mul = (A, B) => [
  A[0] * B[0] + A[1] * B[3],
  A[0] * B[1] + A[1] * B[4],
  A[0] * B[2] + A[1] * B[5] + A[2],
  A[3] * B[0] + A[4] * B[3],
  A[3] * B[1] + A[4] * B[4],
  A[3] * B[2] + A[4] * B[5] + A[5]
];
const tr = (x, y) => [1, 0, x, 0, 1, y],
  sc = (a, b = a) => [a, 0, 0, 0, b, 0],
  ro = a => [Math.cos(a), -Math.sin(a), 0, Math.sin(a), Math.cos(a), 0];
let CLIP;
const draw = (tx_, M_, w, h, mode = 0, o = {}) => {
  const m = mul(CLIP, M_);
  gl.uniform3f(U.m0, m[0], m[1], m[2]);
  gl.uniform3f(U.m1, m[3], m[4], m[5]);
  const b = o.box || [0, 0, w, h];
  gl.uniform4f(U.box, ...b);
  gl.uniform2f(U.sz, w, h);
  gl.uniform1f(U.mode, mode);
  gl.uniform1f(U.far, o.far || 1);
  gl.uniform1f(U.al, o.al === undefined ? 1 : o.al);
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, o.m || tx_);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, tx_);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
};
const petals = [];
{
  const r = R(77);
  for (let i = 0; i < 64; i++) petals.push({ x: r(), y: r(), z: 0.45 + r() * r() * 1.7, p: r() * 9, v: r(), c: (r() * 4) | 0, k: -9 });
}
const PET = [
  ["#ffd9e6", "#f77fae"],
  ["#ffb3cf", "#e8558f"],
  ["#fff0f4", "#ff9fc2"],
  ["#ff92bb", "#c93674"]
].map(([a, b]) => {
  const c = mk(64, 48),
    g = c.getContext("2d"),
    q = g.createLinearGradient(4, 0, 60, 0);
  q.addColorStop(0, b);
  q.addColorStop(1, a);
  g.translate(32, 24);
  g.beginPath();
  g.moveTo(-28, 0);
  g.bezierCurveTo(-12, -22, 18, -22, 28, -6);
  g.lineTo(23, 0);
  g.lineTo(28, 6);
  g.bezierCurveTo(18, 22, -12, 22, -28, 0);
  g.fillStyle = q;
  g.fill();
  g.strokeStyle = b;
  g.globalAlpha = 0.5;
  g.lineWidth = 1.5;
  for (const k of [-7, 0, 7]) {
    g.beginPath();
    g.moveTo(-24, 0);
    g.quadraticCurveTo(0, k * 1.3, 20, k);
    g.stroke();
  }
  return c;
});
const sm01 = (a, b, x) => {
  const u = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
};
const ap = (m, x, y) => [m[0] * x + m[1] * y + m[2], m[3] * x + m[4] * y + m[5]],
  about = (a, x, y) => mul(mul(tr(x, y), ro(a)), tr(-x, -y)),
  lerp = (a, b, k) => a + (b - a) * k;
const NX = 9,
  NY = 9,
  X0 = 250,
  X1 = 1000,
  Y0 = 585,
  Y1 = 1420,
  net = [];
for (let j = 0; j < NY; j++)
  for (let i = 0; i < NX; i++) {
    const x = lerp(X0, X1, i / (NX - 1)),
      y = lerp(Y0, Y1, j / (NY - 1)),
      v = sm01(640, 1330, y),
      r = sm01(660, 960, x);
    net.push({
      x,
      y,
      p: [x, y],
      v: [0, 0],
      o: [0, 0],
      k: lerp(1500, 150, Math.min(1, v * 1.05)) * lerp(1, 0.42, r * Math.min(1, v * 3)),
      w: Math.min(1, v * 0.75 + r * sm01(690, 820, y) * 0.9),
      l: 30 + 105 * Math.max(v * 0.8, r)
    });
  }
const cr = u => [
  (-u + 2 * u * u - u * u * u) / 2,
  (2 - 5 * u * u + 3 * u * u * u) / 2,
  (u + 4 * u * u - 3 * u * u * u) / 2,
  (-u * u + u * u * u) / 2
];
const P2 = gl.createProgram();
{
  const V =
      "attribute vec2 a,c;uniform vec3 m0,m1;varying vec2 v;void main(){v=c;vec3 p=vec3(a,1.);gl_Position=vec4(dot(m0,p),dot(m1,p),0.,1.);}",
    F =
      "precision mediump float;varying vec2 v;uniform sampler2D T;uniform vec4 tint;uniform float N,al;void main(){vec4 c=texture2D(T,v);float g=dot(c.rgb,vec3(.3,.59,.11));c.rgb=mix(c.rgb,mix(c.rgb,vec3(g),.32)*vec3(.42,.37,.7),N);c.rgb=mix(c.rgb,tint.rgb*c.a,tint.a);gl_FragColor=c*al;}";
  for (const [k, s] of [
    [gl.VERTEX_SHADER, V],
    [gl.FRAGMENT_SHADER, F]
  ]) {
    const h = gl.createShader(k);
    gl.shaderSource(h, s);
    gl.compileShader(h);
    if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h));
    gl.attachShader(P2, h);
  }
  gl.bindAttribLocation(P2, 0, "a");
  gl.bindAttribLocation(P2, 1, "c");
  gl.linkProgram(P2);
}
const U2 = {};
for (const n of ["m0", "m1", "T", "tint", "N", "al"]) U2[n] = gl.getUniformLocation(P2, n);
const quadBuf = gl.getParameter(gl.ARRAY_BUFFER_BINDING),
  posBuf = gl.createBuffer();
const boughs = [
  { B: [1130, 200, 60, 200], v: 0, a: 0, f: 1 },
  { B: [1080, 215, 940, 520], v: 0, a: 0, f: 1.5 },
  { B: [800, 150, 400, 440], v: 0, a: 0, f: 1.25 },
  { B: [1330, 300, 1500, 90], v: 0, a: 0, f: 0.8 }
];
const rnd = (a, b) => a + Math.random() * (b - a),
  pick = a => a[(Math.random() * a.length) | 0];
let ac = null;
const AC_ = window.AudioContext || window.webkitAudioContext;
const audio = () => {
  if (!ac && AC_) {
    ac = new AC_();
    ac.out = ac.createGain();
    ac.out.gain.value = 0.7;
    ac.out.connect(ac.destination);
  }
  if (ac && ac.state !== "running") ac.resume().catch(() => {});
  return ac;
};
let hiss = null;
const noise = (sec, f, type, g, dl = 0, q = 1, sh = 2) => {
  if (!ac) return;
  if (!hiss) {
    hiss = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
    const d = hiss.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const s = ac.createBufferSource(),
    fl = ac.createBiquadFilter(),
    v = ac.createGain(),
    t = ac.currentTime + dl;
  s.buffer = hiss;
  s.loop = true;
  fl.type = type;
  fl.frequency.value = f;
  fl.Q.value = q;
  v.gain.setValueAtTime(g, t);
  for (let i = 1; i <= 12; i++) v.gain.linearRampToValueAtTime(g * Math.pow(1 - i / 12, sh), t + (sec * i) / 12);
  s.connect(fl);
  fl.connect(v);
  v.connect(ac.out);
  s.start(t, Math.random() * 1.9);
  s.stop(t + sec + 0.02);
};
const tone = (f, sec, g, dl = 0, to = f, type = "sine") => {
  if (!ac) return;
  const o = ac.createOscillator(),
    v = ac.createGain(),
    t = ac.currentTime + dl;
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  o.frequency.exponentialRampToValueAtTime(to, t + sec);
  v.gain.setValueAtTime(g, t);
  v.gain.exponentialRampToValueAtTime(0.0005, t + sec);
  o.connect(v);
  v.connect(ac.out);
  o.start(t);
  o.stop(t + sec);
};
const SND = {
  swish(k = 1) {
    noise(0.2, 2300, "bandpass", 0.45 * k, 0, 0.8, 3);
  },
  steel(k = 1) {
    noise(0.05, 5200, "highpass", 0.35 * k);
    for (const [f, g] of [
      [2093, 0.09],
      [3170, 0.06],
      [4710, 0.04]
    ])
      tone(f * rnd(0.97, 1.03), 0.7, g * k);
  },
  flesh() {
    noise(0.16, 700, "lowpass", 0.9);
    tone(150, 0.2, 0.4, 0, 60);
  },
  drum(k = 1) {
    tone(92, 0.9, 0.75 * k, 0, 44);
    noise(0.12, 320, "lowpass", 0.6 * k);
  },
  wind() {
    noise(1.6, 520, "bandpass", 0.18, 0, 0.7, 1);
  },
  step() {
    noise(0.06, 420, "lowpass", 0.12);
  },
  bell() {
    tone(880, 1.6, 0.12);
    tone(1318, 1.3, 0.07);
  }
};
const kanji = (s, col = "#d3122b", ms = 700) => {
  kan.textContent = s;
  kan.style.color = col;
  kan.style.transition = "none";
  kan.style.opacity = 1;
  kan.style.transform = "scale(1.25) rotate(-4deg)";
  void kan.offsetWidth;
  kan.style.transition = `transform .12s cubic-bezier(0,1.6,.6,1),opacity .35s ${ms}ms`;
  kan.style.transform = "rotate(-4deg)";
  kan.style.opacity = 0;
};
