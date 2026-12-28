// ── What the four duels share: the loop, the sounds, the menu, the end card, the drawing helpers ──
const $=s=>document.querySelector(s),uc=$('#ui'),u=uc.getContext('2d'),kan=$('#kanji'),say_=$('#say');
const GAMES={};let G=null,busy=false,clockT=0;
const vw=()=>innerWidth,vh=()=>innerHeight,ks=()=>Math.min(vw()/1100,vh()/810);
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const sizeUi=()=>{const d=Math.min(devicePixelRatio||1,1.5);uc.width=vw()*d;uc.height=vh()*d;u.setTransform(d,0,0,d,0,0)};addEventListener('resize',sizeUi);sizeUi();
// actions of his own for the duels: base pose S (guard, blade out) instead of rest
const S={...REST,arm:1,vis:1,ry:55,Lx:-70,Rx:70,tA:-.04,hx:120,hy:490,sx:440,sy:315,sw:3.85,rA:.05};
const addAct=(name,len,k,ev=[],base=S)=>{const a={len,ev,k:[[0,'l',base],...k],tr:{}};for(const [t,e,o] of a.k)for(const p in o)(a.tr[p]=a.tr[p]||[[0,'l',REST[p]]]).push([t,EZ[e],o[p]]);ACT[name]=a;return name};
const play=(n,at=0)=>{A=n;AT=at;trail.length=0};
addAct('ready',1e6,[]);
addAct('draw',1e6,[[.18,'l',{hx:245,hy:570,vis:1,sw:.7,arm:1}],[.45,'x',S]],[[.16,'cut']],{...REST,arm:1});
addAct('sheathe',1.5,[...SHEATHE(.15)],[]);
addAct('reel',1.5,[[.07,'x',{rx:120,tA:.24,hA:.16,Lx:20,Rx:190,ry:80,hx:330,hy:470,sw:2.5}],[.7,'l',{}],[1.3,'s',S]]);
addAct('broken',1e6,[[.12,'x',{rx:60,tA:.16,hA:.2,Lx:-90,Rx:170,ry:150,hx:350,hy:700,sw:2.3}],[.9,'s',{ry:175,tA:.08}]]);
addAct('kneel',1e6,[[.25,'o',{rx:50,tA:.12,ry:120,hx:330,hy:640,sw:2.4}],[.9,'i',{ry:395,tA:-.36,hA:-.22,Lx:-130,Rx:250,hx:210,hy:840,sw:2.35}],[1.3,'o',{tA:-.42,hA:-.3}]]);
// ── sounds (Web Audio, after the first click) ──
let ac=null;const AC_=window.AudioContext||window.webkitAudioContext;const audio=()=>{if(!ac&&AC_){ac=new AC_;ac.out=ac.createGain();ac.out.gain.value=.7;ac.out.connect(ac.destination)}if(ac&&ac.state!=='running')ac.resume().catch(()=>{});return ac};
// one white noise for all of them, made once: a blow must not cost a computation at the moment it lands
let hiss=null;
const noise=(sec,f,type,g,dl=0,q=1,sh=2)=>{if(!ac)return;if(!hiss){hiss=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=hiss.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),v=ac.createGain(),t=ac.currentTime+dl;s.buffer=hiss;s.loop=true;fl.type=type;fl.frequency.value=f;fl.Q.value=q;
 v.gain.setValueAtTime(g,t);for(let i=1;i<=12;i++)v.gain.linearRampToValueAtTime(g*Math.pow(1-i/12,sh),t+sec*i/12);
 s.connect(fl);fl.connect(v);v.connect(ac.out);s.start(t,Math.random()*1.9);s.stop(t+sec+.02)};
const tone=(f,sec,g,dl=0,to=f,type='sine')=>{if(!ac)return;const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime+dl;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+sec);v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.0005,t+sec);o.connect(v);v.connect(ac.out);o.start(t);o.stop(t+sec)};
const SND={swish(k=1){noise(.2,2300,'bandpass',.45*k,0,.8,3)},steel(k=1){noise(.05,5200,'highpass',.35*k);for(const [f,g] of[[2093,.09],[3170,.06],[4710,.04]])tone(f*rnd(.97,1.03),.7,g*k)},flesh(){noise(.16,700,'lowpass',.9);tone(150,.2,.4,0,60)},drum(k=1){tone(92,.9,.75*k,0,44);noise(.12,320,'lowpass',.6*k)},wind(){noise(1.6,520,'bandpass',.18,0,.7,1)},step(){noise(.06,420,'lowpass',.12)},bell(){tone(880,1.6,.12);tone(1318,1.3,.07)}};
Object.assign(EV,(o=>({cut(b){o.cut(b);SND.swish()},hit(b){o.hit(b);SND.steel(.5)},big(b){o.big(b);SND.steel(.6);SND.drum(.5)},slam(b){o.slam(b);SND.drum()},spark(b){o.spark(b);SND.steel()},dash(b){o.dash(b);SND.swish(.6)}}))({...EV}));
// ── words on the screen ──
const kanji=(s,col='#d3122b',ms=700)=>{kan.textContent=s;kan.style.color=col;kan.style.transition='none';kan.style.opacity=1;kan.style.transform='scale(1.25) rotate(-4deg)';void kan.offsetWidth;kan.style.transition=`transform .12s cubic-bezier(0,1.6,.6,1),opacity .35s ${ms}ms`;kan.style.transform='rotate(-4deg)';kan.style.opacity=0};
let sayT=0;const say=(s,ms=2200)=>{say_.textContent=s;clearTimeout(sayT);if(ms)sayT=setTimeout(()=>{say_.textContent=''},ms)};
// ── drawing ──
const crescent=(x1,y1,x2,y2,b,w,col,glow,a=1)=>{const mx=(x1+x2)/2,my=(y1+y2)/2,L=Math.hypot(x2-x1,y2-y1)||1,nx=-(y2-y1)/L,ny=(x2-x1)/L;u.save();u.globalAlpha=a;for(const [k,c] of[[2.6,glow],[1,col]]){u.fillStyle=c;u.beginPath();u.moveTo(x1,y1);u.quadraticCurveTo(mx+nx*(b+w*k),my+ny*(b+w*k),x2,y2);u.quadraticCurveTo(mx+nx*(b-w*k),my+ny*(b-w*k),x1,y1);u.fill()}u.restore()};
const pet5=(x,y,s,a,col)=>{u.save();u.translate(x,y);u.rotate(a);u.fillStyle=col;u.beginPath();u.moveTo(0,s);u.bezierCurveTo(-s*.95,s*.1,-s*.6,-s,-s*.12,-s*.9);u.lineTo(0,-s*.68);u.lineTo(s*.12,-s*.9);u.bezierCurveTo(s*.6,-s,s*.95,s*.1,0,s);u.fill();u.restore()};
// a life: a cherry blossom, one petal lost at each hit
const life=(n,of=5,x=62,y=vh()-62)=>{for(let i=0;i<of;i++){const a=-Math.PI/2+i*TAU/of;pet5(x+Math.cos(a)*24,y+Math.sin(a)*24,20,a+Math.PI/2,i<n?'#ff8dba':'rgba(255,255,255,.16)')}u.fillStyle='#ffe08a';u.beginPath();u.arc(x,y,6,0,TAU);u.fill()};
const bar=(x,y,w,h,k,col,mid)=>{u.fillStyle='rgba(0,0,0,.6)';u.fillRect(x-2,y-2,w+4,h+4);u.fillStyle=col;const l=w*cl(k);u.fillRect(mid?x+(w-l)/2:x,y,l,h)};
const label=(s,x,y,al='center',px=17,col='#fff')=>{u.font=`600 ${px}px Georgia,serif`;u.textAlign=al;u.fillStyle='rgba(0,0,0,.7)';u.fillText(s,x+1,y+2);u.fillStyle=col;u.fillText(s,x,y)};
const sparksU=[];const sparkU=(x,y,n,v,c='255,210,130')=>{for(let i=0;i<n;i++){const a=Math.random()*TAU,s=v*rnd(.2,1);sparksU.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,a:0,l:rnd(.2,.55),c,w:rnd(1,3)})}};
const drawSparks=dt=>{for(let i=sparksU.length;i--;){const q=sparksU[i];q.a+=dt;if(q.a>q.l){sparksU.splice(i,1);continue}q.vy+=900*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;u.strokeStyle=`rgba(${q.c},${1-q.a/q.l})`;u.lineWidth=q.w;u.beginPath();u.moveTo(q.x,q.y);u.lineTo(q.x-q.vx*.035,q.y-q.vy*.035);u.stroke()}};
let washA=0,washC='255,255,255';const wash=(c,a)=>{washC=c;washA=a};
// ── the menu, a game, its end ──
const card=$('#card'),menu=$('#menu');let done=false,T_=[];
const later=(f,ms)=>T_.push(setTimeout(f,ms));
const clear=()=>{T_.forEach(clearTimeout);T_=[];A=null;AT=0;slow=1;stop=shake=fl=0;for(const L of[trail,ghosts,bits,rings,lines,sparksU])L.length=0;washA=0;document.body.className='';kan.style.opacity=0;say('');done=false};
const show=(html,btns)=>{const d=card.firstElementChild;d.innerHTML=html;for(const [t,f] of btns){const b=document.createElement('button');b.textContent=t;b.onclick=e=>{e.stopPropagation();f()};d.append(b)}card.hidden=false};
const toMenu=()=>{if(G&&G.leave)G.leave();clear();G=null;card.hidden=true;menu.hidden=false;$('#back').hidden=true;night=0;zoom=0;if(location.hash)history.replaceState(null,'',location.pathname)};
const open_=id=>{clear();G=GAMES[id];menu.hidden=true;$('#back').hidden=false;history.replaceState(null,'','#'+id);G.enter();if(G.own){card.hidden=true;return}show(`<h2>${G.k} ${G.title}</h2><p>${G.how}</p>`,[['Commencer',()=>begin()]])};
const begin=()=>{audio();const g=G;clear();G=g;card.hidden=true;G.enter();G.start()};
const finish=(win,txt,ms=2600)=>{if(done)return;done=true;later(()=>show(`<h2>${win?'Victoire':'Défaite'}</h2><p>${txt}</p>`,[['Rejouer',begin],['Menu',toMenu]]),ms)};
$('#back').onclick=toMenu;
const playing=()=>G&&card.hidden&&!done;
addEventListener('pointerdown',e=>{if(e.target.closest('button,#card,#menu'))return;audio();if(playing()&&G.down)G.down(e.clientX,e.clientY,e)});
addEventListener('pointermove',e=>{if(playing()&&G.move)G.move(e.clientX,e.clientY,e)});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(G&&G.up)G.up(e)});
addEventListener('keydown',e=>{if(e.code==='Escape'){if(G&&G.esc&&G.esc())return;return toMenu()}if(!G)return;if(!card.hidden){if(e.code==='Enter'&&document.activeElement.tagName!=='BUTTON')card.querySelector('button').click();return}if(/^(Arrow|Space)/.test(e.code))e.preventDefault();if(playing()&&G.key&&!e.repeat)G.key(e.code,true)});
addEventListener('keyup',e=>{if(G&&G.key)G.key(e.code,false)});addEventListener('contextmenu',e=>e.preventDefault());
let lastN=0,tickRaw=0;const tick=n=>{requestAnimationFrame(tick);const t=n/1000,dt=Math.min(.04,t-lastN||.016);tickRaw=t-lastN;lastN=t;clockT=t;
 if(G&&G.scene)G.scene(t,dt);else scene(t,dt);
 u.clearRect(0,0,vw(),vh());if(G)G.frame(card.hidden?dt:0,t);drawSparks(dt);
 if(washA>.01){u.fillStyle=`rgba(${washC},${washA})`;u.fillRect(0,0,vw(),vh());washA*=Math.exp(-dt*7)}};
const boot=()=>{for(const id of['faceaface','parades','lames']){const g=GAMES[id],b=document.createElement('button');b.innerHTML=`<b>${g.k}</b><span>${g.title}</span><i>${g.short}</i>`;b.onclick=()=>open_(id);$('.list').append(b)}
 zoom=0;$('#hint').textContent='Choisis-en un.';requestAnimationFrame(tick);window.READY=1;window.DUEL=()=>G&&G.state?{done,...G.state()}:null;const h=location.hash.slice(1);if(GAMES[h])open_(h)};
