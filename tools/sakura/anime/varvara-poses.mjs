// Varvara in many poses, by the game's own code (../duel/fight/pose.js, body.js), read as it is now.
//   node varvara-poses.mjs [--poses=a,b] [--k=.3] [--cols=5] [--out=poses] [--cell=1900,1900,-420,-330] [--only=pieces] [--art]
//     [--noweapon] [--big=2]  ->  o/varvara/<out>.jpg   (--poses=arms, elbows, heads: a turn of each, step by step)
import { shoot, here } from './samurai-shot.mjs';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
const need = createRequire(import.meta.url),
  args = process.argv.slice(2),
  flag = (k, d) => {
    const a = args.find(q => q.startsWith('--' + k + '='));
    return a ? a.slice(k.length + 3) : d;
  };
process.env.MAXMS = process.env.MAXMS || '100000';
// upright on the points of her feet, both under the bell; the chisel low before her, the other hand let hang away from her, as a dancer's
const S = { y: -14, p: -1, l: -3, n: 5, tw: 0.1, Su: -52, Sf: 40, w: 10, Nu: -132, Nf: 34, Lx: 74, Rx: -66 },
  AIR = { Lk: 1, Rk: 1 };
const POSES = {
  rest: { Su: -68, Sf: 0, Nu: -115, Nf: 22, w: 19, Lx: 77, Rx: -79 },
  guard: S,
  lunge: { ...S, y: -120, p: 8, l: 20, n: 8, tw: 0.8, Lx: 210, Rx: -190, Su: 2, Sf: 2, w: 3, Nu: 184, Nf: -14, f: 'shout', r: 'bca' },
  high: { ...S, y: 0, p: -4, l: -10, n: -10, tw: 0.6, Su: 62, Sf: 8, w: 70, Nu: -140, Nf: 24, Lx: 50, Rx: -60, f: 'shout', r: 'cab' },
  sweep: { ...S, y: -300, p: 10, l: 34, n: 4, tw: 0.8, Su: -22, Sf: 8, w: -10, Nu: 150, Nf: 20, Lx: 150, Rx: -120 },
  crouch: { ...S, y: -330, p: 4, l: 16, n: 2, Su: -30, Sf: 60, w: 14, Nu: -120, Nf: 50, Lx: 90, Rx: -90 },
  crouchlow: { ...S, y: -420, l: 10, n: 14, Su: -20, Sf: 60, w: 24, Nu: -150, Nf: 40, Lx: 90, Rx: -90, f: 'closed' },
  spin: { ...S, y: 20, l: 0, n: 0, Su: 0, Sf: 0, w: 0, Nu: 180, Nf: 0, N: 'open', Lx: 10, Rx: -10, r: 'sss', f: 'closed' },
  kick: {
    ...S,
    y: 0,
    p: -10,
    l: -12,
    n: 10,
    Lk: 1,
    Lh: -46,
    Ln: 2,
    Lr: 44,
    Rx: -30,
    ca: -50,
    cs: 1,
    Su: -150,
    Sf: 40,
    w: 70,
    Nu: -170,
    Nf: 30
  },
  kickhigh: {
    ...S,
    y: 0,
    p: -20,
    l: -26,
    n: 18,
    Lk: 1,
    Lh: -6,
    Ln: 2,
    Lr: 84,
    Rx: -40,
    ca: -14,
    cs: 1,
    Su: -130,
    Sf: 60,
    w: 20,
    Nu: -150,
    Nf: 20,
    f: 'shout'
  },
  jump: { ...S, ...AIR, y: 260, Lh: -70, Ln: 50, Lr: 10, Rh: -100, Rn: 20, Rr: -30, Su: 60, Sf: 30, w: 120, Nu: 150, Nf: -20, vy: -900 },
  fall: {
    ...S,
    ...AIR,
    y: 330,
    Lh: -80,
    Ln: 8,
    Lr: 6,
    Rh: -96,
    Rn: 6,
    Rr: -8,
    Su: 20,
    Sf: 40,
    w: 60,
    Nu: 170,
    Nf: 10,
    N: 'open',
    vy: 1200
  },
  hit: { ...S, y: -30, p: -12, l: -28, n: -34, tw: -0.4, Su: -30, Sf: 40, Nu: -40, Nf: 40, w: -20, Rx: -150, f: 'hurt' },
  bow: { ...S, y: -40, p: 14, l: 52, n: 74, Su: -110, Sf: 10, w: -40, Nu: -150, Nf: 20, f: 'closed' },
  armsup: { ...S, l: -8, n: -10, Su: 96, Sf: 14, w: 150, Nu: 84, Nf: 10, N: 'open', o: 'up' },
  open: { ...S, l: -10, n: -12, Su: -4, Sf: 12, S: 'open', Nu: 176, Nf: -10, N: 'open', f: 'shout', vis: 0 },
  twohands: { ...S, y: -40, l: 20, tw: 0.6, Su: 70, Sf: 40, w: 60, Nu: 60, Nf: 60, Nk: 1, Ng: -130, o: 'front' },
  dive: {
    ...S,
    ...AIR,
    y: 330,
    rot: 60,
    l: 20,
    n: 20,
    Lh: -92,
    Ln: 6,
    Rh: -96,
    Rn: 10,
    Lr: 0,
    Rr: 0,
    Su: 170,
    w: 170,
    Nu: 190,
    f: 'shout',
    vy: 900
  },
  fly: {
    ...S,
    ...AIR,
    y: 200,
    rot: -62,
    l: -20,
    n: -30,
    Lh: -70,
    Ln: 18,
    Rh: -100,
    Rn: 24,
    Su: 44,
    Sf: 22,
    Nu: 88,
    Nf: 24,
    w: 60,
    f: 'hurt',
    vx: -900
  },
  lie: {
    ...S,
    ...AIR,
    rot: -86,
    y: -250,
    l: -3,
    n: -6,
    Lh: -88,
    Ln: 4,
    Rh: -94,
    Rn: 4,
    Su: -150,
    Sf: 18,
    Nu: -40,
    Nf: 20,
    w: -140,
    f: 'closed',
    N: 'open'
  },
  glide: { ...S, y: -20, l: 12, p: 8, n: 0, Su: -140, Sf: 60, Nu: -160, Nf: 30, w: -10, vx: 1200, r: 'bac' },
  tiltl: { ...S, ca: -60, cs: 1 },
  tiltr: { ...S, ca: -120, cs: 1 },
  apart: {
    ...S,
    y: 330,
    ...AIR,
    Lh: -90,
    Ln: 0,
    Rh: -92,
    Rn: 0,
    Su: 84,
    Sf: 6,
    w: 88,
    Nu: 96,
    Nf: -4,
    N: 'open',
    o: 'up',
    r: 'sss',
    apart: 90
  }
};
for (let i = 0; i < 8; i++) {
  POSES['a' + i * 45] = { ...POSES.rest, Su: -90 + i * 45, Sf: 0, w: i * 45, Nu: -90 - i * 45, Nf: 0 };
  POSES['e' + i * 20] = { ...POSES.rest, Su: -60, Sf: i * 20, w: i * 20 + 20, Nu: -70, Nf: i * 20 };
  POSES['h' + i * 15] = { ...POSES.rest, l: 45 - i * 13, n: 80 - i * 24, p: 20 - i * 6 };
}
const TEN = 'guard,lunge,sweep,crouchlow,kick,kickhigh,hit,armsup,twohands,fly,lie,dive,apart,glide,tiltr',
  names = flag('poses', TEN)
    .split(',')
    .flatMap(n =>
      n === 'arms' || n === 'elbows' || n === 'heads' ? Object.keys(POSES).filter(q => new RegExp(`^${n[0]}\\d+$`).test(q)) : [n]
    );

// the sheet of pieces, as bodies.mjs makes it
const base = need('./varvara-front34.js'),
  V = args.includes('--art') ? { ...base, ...need('./varvara-art.js') } : base;
const { sheet } = need('./sheet.js'),
  R = base.RIG,
  P = { ...V.parts('night') },
  w = V.weapon('night'),
  rects = { blade: [0, 0, w.w, w.h] };
P.blade = args.includes('--noweapon') ? '<g/>' : w.svg;
for (const n in R.pieces) rects[n] = R.pieces[n].rect;
if (flag('only')) for (const n in P) if (!flag('only').split(',').includes(n)) P[n] = '<g/>';
let ph = 1024,
  s;
try {
  s = sheet(P, rects, 2048, ph);
  if (2048 / s.size[0] < 0.9) throw 0;
} catch (e) {
  ph = 2048;
  s = sheet(P, rects, 2048, ph);
}
console.log(Object.keys(rects).length, 'pieces, sheet 2048x' + ph, 'scale', (2048 / s.size[0]).toFixed(2));
const big = +flag('big', 1),
  k = +flag('k', 0.3),
  cols = +flag('cols', 5),
  cell = flag('cell', '1900,1900,-420,-330').split(',').map(Number);
const cw = Math.round(cell[0] * k),
  ch = Math.round(cell[1] * k),
  W = cw * Math.min(cols, names.length),
  H = ch * Math.ceil(names.length / cols);

// What the game must know about her skirt, added here to its own code (three small changes for body.js, one for pose.js):
// a chain with a `nest` never lies down; when its foot meets the ground, its links go into one another. o.apart: they part instead
const NEST = [
  ['led: c.led,', 'led: c.led, nest: c.nest,'],
  ['if (fall > land_) {', 'if (c.nest === undefined && fall > land_) {'],
  [
    '    }\n  }\n  o.moved = false;',
    `    }
    if (c.nest !== undefined) {
      const z = c.m - 1,
        up = Math.sin(s.a[z]),
        low = up > 0.4 ? cl(s.y[z] + c.nest * up + 350 * Math.abs(Math.cos(s.a[z])) - ground, -(o.apart || 0) * z, 340) : 0;
      if (low > 0 || o.apart)
        for (let i = 1; i <= z; i++) {
          s.x[i] -= (low * i * Math.cos(s.a[i - 1])) / z;
          s.y[i] -= (low * i * Math.sin(s.a[i - 1])) / z;
        }
    }
  }
  o.moved = false;`
  ]
];
const body = t =>
  NEST.reduce(
    (q, [a, b]) => {
      if (!q.includes(a)) throw new Error('body.js has changed: ' + a);
      return q.replace(a, b);
    },
    t.replace(/\r/g, '')
  );
const wide = t => t.replace('wide = J.near[0][0] - J.sword[0][0]', 'wide = J.wide || J.near[0][0] - J.sword[0][0]');
const src = f => readFileSync(resolve(here, '../duel/fight', f), 'utf8').replace(/<\/script/g, '<\\/script');
const HELP = `const TAU=Math.PI*2,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,ap=(m,x,y)=>[m[0]*x+m[1]*y+m[2],m[3]*x+m[4]*y+m[5]],
mul=(A,B)=>[A[0]*B[0]+A[1]*B[3],A[0]*B[1]+A[1]*B[4],A[0]*B[2]+A[1]*B[5]+A[2],
  A[3]*B[0]+A[4]*B[3],A[3]*B[1]+A[4]*B[4],A[3]*B[2]+A[4]*B[5]+A[5]],
tr=(x,y)=>[1,0,x,0,1,y],sc=(a,b=a)=>[a,0,0,0,b,0],ro=a=>[Math.cos(a),-Math.sin(a),0,Math.sin(a),Math.cos(a),0],
sm01=(a,b,x)=>{const u=cl((x-a)/(b-a));return u*u*(3-2*u)},rnd=(a,b)=>a+Math.random()*(b-a);
const gl=document.getElementById('c').getContext('webgl',{preserveDrawingBuffer:true,antialias:true,premultipliedAlpha:true});
gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,1);
const prog=(V,F)=>{const p=gl.createProgram();for(const [t,s] of[[gl.VERTEX_SHADER,V],[gl.FRAGMENT_SHADER,F]]){
  const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);
  if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}
  gl.bindAttribLocation(p,0,'a');gl.bindAttribLocation(p,1,'c');gl.linkProgram(p);return p};
const P2=prog('attribute vec2 a,c;uniform vec3 m0,m1;varying vec2 v;void main(){v=c;vec3 p=vec3(a,1.);'+
'gl_Position=vec4(dot(m0,p),dot(m1,p),0.,1.);}',
  'precision mediump float;varying vec2 v;uniform sampler2D T;uniform vec4 tint;uniform float N,al;'+
  'void main(){vec4 c=texture2D(T,v);c.rgb=mix(c.rgb,tint.rgb*c.a,tint.a);gl_FragColor=c*al;}');
const U2=Object.fromEntries(['m0','m1','tint','N','T','al'].map(n=>[n,gl.getUniformLocation(P2,n)])),pr=P2;
const quadBuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quadBuf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(8),gl.STATIC_DRAW);
gl.enableVertexAttribArray(0);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.enable(gl.SCISSOR_TEST);let CLIP;`;
const DATA = `const RIG=${JSON.stringify(R)},D=${JSON.stringify({ size: s.size, places: s.places })},
WP=${JSON.stringify([w.x, w.y, w.w, w.h])};
const POSES=${JSON.stringify(names.map(n => POSES[n]))},NAMES=${JSON.stringify(names)};`;
const DRAW = `const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+
encodeURIComponent(document.getElementById('sheet').textContent);
await im.decode();const cv=document.createElement('canvas');cv.width=2048*${big};cv.height=${ph}*${big};
cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);
const L=makeLook(RIG,D,WP,cv),T=document.getElementById('t').getContext('2d'),F={weapon:{tip:[576,-15]},knees:{L:-1,R:1}};
POSES.forEach((q0,i)=>{const X=(i%${cols})*${cw},Y=Math.floor(i/${cols})*${ch},g=(i+Math.floor(i/${cols}))%2;
 gl.viewport(X,${H}-Y-${ch},${cw},${ch});gl.scissor(X,${H}-Y-${ch},${cw},${ch});
 gl.clearColor(g?.245:.227,g?.28:.259,g?.53:.498,1);gl.clear(gl.COLOR_BUFFER_BIT);CLIP=[2/${cw},0,-1,0,-2/${ch},1];
 const q={...FULL,...q0},o=makeBody({front34:L});face(o,'front34',1);
 for(let n=0;n<70;n++){const t=n/60+3,b=o.look.fk(q,t,F);setBones(o,b,F);if(q0.order)o.order=q0.order;o.apart=q0.apart||0;
  [1,2,3].forEach((k,j)=>{const g='ring'+k;o.pick[g]=RIG.swaps[g][(q0.r||'aaa')[j]]});
  simBody(o,b,t,1/60,.7,-(q0.vx||0)/60,(q0.vy||0)/60)}
 skinBody(o);drawBody(o,mul(sc(${k}),tr(${-cell[2]},${-cell[3]})),1,[0,0,0,0]);
 const y=Y+${1480 - cell[3]}*${k};T.strokeStyle='#8fa';T.globalAlpha=.35;T.beginPath();T.moveTo(X,y);T.lineTo(X+${cw},y);T.stroke();
 T.globalAlpha=1;T.fillStyle='#fff';T.font='13px sans-serif';T.fillText(NAMES[i],X+6,Y+16)})`;
const canvas = id => `<canvas id=${id} width=${W} height=${H} style="position:absolute;left:0;top:0"></canvas>`;
const svg =
  `<svg xmlns="http://www.w3.org/2000/svg" width="${2048 * big}" height="${ph * big}" viewBox="0 0 ${s.size[0]} ${s.size[1]}" ` +
  `preserveAspectRatio="none" fill="none">${s.svg}</svg>`;
const html = `<body style="margin:0;background:#3a427f">${canvas('c')}${canvas('t')}<script type="text/plain" id=sheet>${svg}</script>
<script>window.BUSY=1;window.onerror=(m,f,l)=>{console.error(m+' '+l);BUSY=0}</script><script>${HELP}</script>
<script>${src('effects.js').match(/const quads_ = [^]*?\n};/)[0]}</script>
<script>${wide(src('pose.js'))}</script><script>${body(src('body.js'))}</script>
<script>(async()=>{try{${DATA}${DRAW}}catch(e){console.error(e.stack||e)}window.BUSY=0})()</script>`;
await shoot([{ html, w: W, h: H, bg: '#3a427f', out: `varvara/${flag('out', 'poses')}.jpg` }]);
process.exit(0);
