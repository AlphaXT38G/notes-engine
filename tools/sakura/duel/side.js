// ── 4. The duel seen from the side: two samurai before the moon ──
// Each fighter: his place on the ground, his action, his own cloth. The advance of an action (rx) is
// taken out of the pose and given to his place, so an attack really carries him forward.
GAMES.profil=(()=>{
 const F0=1480,REACH=1010,ARENA=1750;
 // name: [length, keys, strike from, to, reach, damage, height it passes at, kind]
 const M={
  kesa:[.62,[[.13,'o',{hx:170,hy:110,sy:285,sw:4.8,tA:.10,rx:15}],[.17,'l',{}],[.25,'x',{rx:-190,Lx:-310,Rx:-80,hx:20,hy:620,sy:330,sw:2.25,tA:-.18,ry:95}],[.36,'l',{}],[.62,'s',{...S,rx:-190,Lx:-260,Rx:-120}]],.18,.28,REACH,8],
  gyaku:[.60,[[.10,'o',{hx:150,hy:650,sw:2.0,tA:-.1,ry:90}],[.14,'l',{}],[.22,'x',{rx:-170,Lx:-290,Rx:-60,hx:20,hy:240,sw:4.3,tA:.05,ry:50}],[.34,'l',{}],[.60,'s',{...S,rx:-170,Lx:-240,Rx:-100}]],.15,.25,REACH,8],
  tsuki:[.80,[[.17,'o',{hx:260,hy:420,sx:520,sw:3.16,tA:.06,ry:78,rx:20}],[.22,'l',{}],[.29,'x',{rx:-330,Lx:-450,Rx:-190,hx:-70,hy:385,sx:400,sw:3.16,tA:-.15,ry:98,rA:.5}],[.46,'l',{}],[.80,'s',{...S,rx:-330,Lx:-400,Rx:-260}]],.23,.33,REACH+110,13],
  heavy:[1.35,[[.34,'o',{hx:330,hy:610,sx:520,sw:1.15,tA:-.14,ry:115,rx:40,Lx:-40,Rx:130}],[.52,'l',{}],[.62,'x',{rx:-520,Lx:-680,Rx:-330,hx:-20,hy:330,sx:410,sw:4.0,tA:-.06,ry:90,rA:.4}],[.95,'o',{sw:4.1}],[1.35,'s',{...S,rx:-520,Lx:-590,Rx:-450}]],.54,.66,REACH+60,24],
  slam:[9,[[.12,'o',{hx:190,hy:60,sy:285,sw:5.0,tA:.12}],[.2,'l',{}],[.28,'x',{hx:20,hy:690,sy:340,sw:2.0,tA:-.26}]],.2,9,REACH-60,14],
  land:[.42,[[0,'l',{hx:20,hy:690,sy:340,sw:2.0,tA:-.26,ry:140}],[.12,'l',{}],[.42,'s',S]]],
  guard:[1e6,[[.07,'x',{hx:115,hy:430,sx:430,sw:4.85,tA:.03,ry:70,Lx:-90,Rx:80}]]],
  block:[.26,[[0,'l',{hx:115,hy:430,sx:430,sw:4.85,tA:.03,ry:70}],[.05,'x',{hx:170,hy:420,sw:5.1,tA:.13}],[.26,'s',{hx:115,hy:430,sx:430,sw:4.85,tA:.03,ry:70}]]],
  hurt:[.42,[[.06,'x',{tA:.24,hA:.16,hx:300,hy:470,sw:2.6,ry:85}],[.2,'l',{}],[.42,'s',S]]],
  stun:[1.1,[[.07,'x',{tA:.2,hA:.2,hx:370,hy:500,sx:540,sw:5.6,ry:105,Rx:130}],[.75,'l',{}],[1.1,'s',S]]],
  dash:[.27,[[.06,'o',{ry:115,tA:-.2,Lx:-190,Rx:150}],[.2,'l',{}],[.27,'s',S]]],
  air:[9,[[.12,'o',{Lx:-60,Ly:-170,Lr:.4,Rx:50,Ry:-120,Rr:.6,ry:20,tA:-.06}]]],
  enter:[1.1,[[.35,'l',{}],[.42,'l',{hx:245,hy:570,vis:1,sw:.7}],[.7,'x',S]]],
  down:[1e6,[[.25,'o',{tA:.12,ry:120,hx:330,hy:640,sw:2.4}],[.9,'i',{ry:395,tA:-.36,hA:-.22,Lx:-130,Rx:250,hx:210,hy:840,sw:2.35}],[1.3,'o',{tA:-.42,hA:-.3}]]],
  win:[1e6,[...SHEATHE(.5),[2.4,'s',{tA:-.34,hA:-.14}]]]};
 for(const n in M)addAct('f_'+n,M[n][0],M[n][1],[],n==='enter'?{...REST,arm:1}:S);
 const SW={kesa:1,gyaku:1,tsuki:1,heavy:1,slam:1},FREE={stand:1,guard:1};
 let me,him,parts2,moon,ground_,cam={x:0,v:.36},hs=0,shk=0,slowT=0,keys={},phase='',pt=0,wins=0;const fxr=[];
 const newSim=()=>({n:net.map(q=>({p:q.p.slice(),v:[0,0],o:[0,0]})),h:Object.fromEntries(Object.keys(hems).map(k=>[k,{p:null,v:[0,0],o:[0,0]}])),RP:null,on:false});
 const fighter=(x,f,white)=>({x,y:0,vy:0,vx:0,f,white,hp:100,gd:100,act:'stand',s:0,walk:0,inv:0,gT:9,cool:0,hit:false,trail:[],ghosts:[],gh:0,chain:0,q:null,sim:newSim(),px:x,buf:'',bufT:0});
 const set=(p,n)=>{if(M[p.act]&&p.act!==n){p.x-=0}p.act=n;p.s=0;p.hit=false;p.lastRx=0;p.trail.push(null)};
 // his pose now: walking is worked out, the rest comes from the keys
 const poseF=(p,s,t)=>{const q=p.act==='stand'?{...S}:poseAt('f_'+p.act,s);if(p.act==='stand'){const k=cl(Math.abs(p.vx)/300),a=p.walk;q.Lx+=Math.sin(a)*150*k;q.Rx+=Math.sin(a+Math.PI)*150*k;q.Ly-=Math.max(0,Math.cos(a))*55*k;q.Ry-=Math.max(0,-Math.cos(a))*55*k;q.ry+=Math.abs(Math.sin(a))*18*k+6*Math.sin(t*2.2+(p.white?0:2));q.tA-=.05*k*Math.sign(p.vx*p.f||1);q.hy+=8*Math.sin(t*2.2)}
  const rx=q.rx;q.rx=0;q.Lx-=rx;q.Rx-=rx;return[fkSam(q,t),rx]};
 const wp=(p,v)=>[p.x+p.f*(555-v[0]),p.y+v[1]];
 // the cloth of one of them, swapped in and out of the one simulation
 const dress=(p,b,t,d,dx)=>{const m=p.sim;net.forEach((q,i)=>{const o=m.n[i];q.p=o.p;q.v=o.v;q.o=o.o});for(const k in hems)Object.assign(hems[k],m.h[k]);RP=m.RP;simOn=m.on;
  if(simOn){const lag=.22*dx*p.f;for(const q of net)q.p[0]+=lag;for(const k in hems)if(hems[k].p)hems[k].p[0]+=lag}
  simSam(b,t,Math.max(1e-4,d),wind);const fr=samFrame(b);net.forEach((q,i)=>{const o=m.n[i];o.p=q.p;o.v=q.v;o.o=q.o});for(const k in hems)m.h[k]={p:hems[k].p,v:hems[k].v,o:hems[k].o};m.RP=RP;m.on=simOn;return p.white?fr.map(e=>({...e,p:parts2.get(e.p)||e.p})):fr};
 const other=p=>p===me?him:me;
 const spk=(x,y,n,v,c,up=0,g=1300)=>{for(let i=0;i<n;i++){const a=Math.random()*TAU,s=v*rnd(.2,1);fxr.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-up,g:c==='dust'?250:g,a:0,l:rnd(.25,.6),c,w:rnd(3,8)})}};
 const big=(x,y,an,k)=>fxr.push({x,y,an,k,a:0,l:.4,c:'line'});
 const strike=p=>{const o=other(p),m=M[p.act],dir=(o.x-p.x)*p.f;if(p.hit||o.hp<=0||dir<-90||dir>m[4])return;if(p.act==='slam'?p.y<-620:o.y<-430)return;
  const cx=o.x-o.f*-60,cy=o.y+ (p.act==='heavy'?640:560);
  if(o.inv>0){if(!p.miss){p.miss=true;if(o===me){slowT=.35;say('Esquive !',700)}}return}
  p.hit=true;const face=(p.x-o.x)*o.f>0,mx=(p.x+o.x)/2+o.f*120;
  if(o.act==='guard'&&face){SND.steel();
   if(o.gT<.19){hs=.16;shk=16;spk(mx,520,70,2300,'hot',200);big(mx,520,1.2,1);wash('255,240,200',.3);p.x-=p.f*150;set(p,'stun');kanji('弾','#ffe9a8',200);o.gd=Math.min(100,o.gd+25);return}
   o.gd-=p.act==='heavy'?62:p.act==='tsuki'?28:18;hs=.06;shk=8;spk(mx,520,28,1500,'hot',100);o.push=p.f*-0+ (p.f)*520;if(o.gd<=0){o.gd=60;set(o,'stun');say(o===me?'Ta garde est brisée':'Sa garde est brisée !',1000);SND.drum()}else{o.act='block';o.s=0;o.hp-=p.act==='heavy'?5:1}}
  else{const c=o.act==='stun'?1.5:1;o.hp-=m[5]*c;hs=p.act==='heavy'?.17:.08;shk=p.act==='heavy'?26:12;SND.flesh();if(p.act==='heavy')SND.drum();spk(cx,cy,30,1400,'petal',300,500);big(cx,cy,p.act==='gyaku'?.7:p.act==='tsuki'?0:-.7,p.act==='heavy'?1.7:1);o.push=p.f*(p.act==='heavy'?1500:p.act==='tsuki'?950:620);if(o===me)wash('200,0,30',.25);set(o,'hurt')}
  if(o.hp<=0){o.hp=0;set(o,'down');hs=.3;slowT=1.5;shk=34;wash('255,255,255',.9);kanji('斬','#d3122b',900);SND.drum(1.3);phase='end';pt=0}};
 // what a fighter asks for: {dir, guard, jump, hit, heavy, dodge}
 const control=(p,c,d)=>{const o=other(p);if(c.hit||c.heavy||c.dodge||c.jump){p.buf=c.heavy?'heavy':c.hit?'hit':c.dodge?'dodge':'jump';p.bufT=.22}p.bufT-=d;if(p.bufT<=0)p.buf='';
  const st=p.act,air=st==='air'||st==='slam';
  if(st==='air'){p.vx=mix(p.vx,c.dir*620,d*4);if(p.buf==='hit'||p.buf==='heavy'){p.buf='';set(p,'slam');SND.swish()}}
  if(SW[st]&&!air&&p.buf==='hit'&&p.s>M[st][3]+.05&&p.chain<3&&st!=='heavy'){p.buf='';p.chain++;set(p,p.chain===2?'gyaku':'tsuki');return}
  if(SW[st]&&!air&&p.buf==='dodge'&&p.s>M[st][3]+.08&&p.cool<=0){p.chain=0;p.act='stand'}
  if(!FREE[p.act])return;p.f=o.x>p.x?1:-1;
  if(p.buf==='jump'){p.buf='';set(p,'air');p.vy=-2350;p.vx=c.dir*620;SND.swish(.4);spk(p.x,F0,14,420,'dust',90);return}
  if(p.buf==='dodge'&&p.cool<=0){p.buf='';p.dd=c.dir||-p.f;set(p,'dash');p.inv=.25;p.cool=.55;p.gh=.25;SND.swish(.7);spk(p.x,F0,16,500,'dust',90);return}
  if(p.buf==='heavy'){p.buf='';p.chain=0;set(p,'heavy');if(p===him){alarm=.55;SND.bell()}return}
  if(p.buf==='hit'){p.buf='';p.chain=1;set(p,'kesa');return}
  if(c.guard){if(p.act!=='guard'){set(p,'guard');p.gT=0}p.vx=0;return}
  if(p.act==='guard')set(p,'stand');
  p.vx=mix(p.vx,c.dir*(c.dir===p.f?720:560),Math.min(1,d*14))};
 let alarm=0;
 const step4=(p,d,t)=>{const m=M[p.act],was=p.s,x0=p.x;p.inv-=d;p.cool-=d;p.gT+=d;p.gh-=d;p.gd=Math.min(100,p.gd+d*(p.act==='guard'?4:14));
  let b,rx;
  // small steps while the blade moves: its trail
  const n=SW[p.act]&&p.s<(p.act==='heavy'?.9:.5)?Math.max(1,Math.ceil(d/.006)):1;
  for(let i=1;i<=n;i++){p.s=was+d*i/n;[b,rx]=poseF(p,p.s,t);{const go=-(rx-(p.lastRx||0)),o=other(p),room=(o.x-p.x)*p.f-600;p.x+=(go>0&&room>-400&&o.y>-500?Math.min(go,Math.max(0,room)):go)*p.f}p.lastRx=rx;if(SW[p.act]&&p.s>.1){const [a,e]=tipOf(b),A1=wp(p,a),B1=wp(p,e),l=p.trail[p.trail.length-1];p.trail.push({a:A1,p:B1,t:clk+d*i/n,sp:l?Math.hypot(B1[0]-l.p[0],B1[1]-l.p[1])/(d/n||1):0,j:!!l})}}
  if(p.act==='stand'){p.x+=p.vx*d;const w=p.walk;p.walk+=p.vx*p.f*d*.0105;if((w/Math.PI|0)!==(p.walk/Math.PI|0)&&Math.abs(p.vx)>200)SND.step()}
  if(p.act==='dash')p.x+=p.dd*2700*d*(1-p.s/.27*.6);
  if(p.act==='air'||p.act==='slam'){p.vy+=6200*d;p.y+=p.vy*d;p.x+=p.vx*d;if(p.y>=0){p.y=0;p.vy=0;spk(p.x,F0,24,560,'dust',140);if(p.act==='slam'){SND.drum(.7);shk=Math.max(shk,10);spk(p.x+p.f*400,F0,24,800,'dust',260);set(p,'land')}else{set(p,'stand');SND.step()}}}
  else if(p.y<0){p.vy=Math.max(p.vy,0)+6200*d;p.y=Math.min(0,p.y+p.vy*d);if(!p.y){p.vy=0;spk(p.x,F0,24,560,'dust',140);SND.step()}} // hit while in the air: he falls
  if(p.push){p.x+=p.push*d;p.push*=Math.exp(-d*9)}
  if(m&&m[2]!==undefined&&p.s>=m[2]&&was<=m[3])strike(p);
  if(m&&was<m[2]&&p.s>=m[2]&&p.act!=='slam')SND.swish();
  if(m&&p.s>=m[0]&&M[p.act]===m){if(p.act==='block'){p.act=(p===me?keys.guard:ai.g>0)?'guard':'stand';p.s=.2}else{p.chain=0;set(p,'stand');p.vx=0;p.miss=false}}
  p.x=cl(p.x,-ARENA,ARENA);if(p.act!=='stand'&&p.act!=='air'&&p.act!=='slam')p.vx*=Math.exp(-d*12);
  p.b=b;p.dx=p.x-x0;while(p.trail.length&&(!p.trail[0]||clk-p.trail[0].t>.14))p.trail.shift()};
 // ── him ──
 const ai={t:0,dir:0,g:0,seen:null,re:0,plan:''};
 const think=d=>{const c={dir:0},dist=Math.abs(me.x-him.x),hard=1-him.hp/100;ai.t-=d;ai.g-=d;
  if(SW[me.act]&&ai.seen!==me.act+me.chain){ai.seen=me.act+me.chain;if(dist<1250&&FREE[him.act]){const r=Math.random();ai.plan=r<.34+hard*.2?'guard':r<.52+hard*.22?'dodge':'';ai.re=rnd(.05,.17)}}if(!SW[me.act])ai.seen=null;
  if(ai.plan){ai.re-=d;if(ai.re<=0){if(ai.plan==='guard')ai.g=.5;else{c.dodge=true;c.dir=Math.random()<.75?-him.f:him.f}ai.plan=''}}
  if(ai.g>0){c.guard=true;return c}
  if(me.act==='stun'&&dist<1000&&FREE[him.act]){c[Math.random()<.5?'heavy':'hit']=true;return c}
  if(SW[him.act]&&him.act!=='heavy'&&him.chain<3&&Math.random()<d*(3+hard*5))c.hit=true;
  if(him.act==='air'&&him.vy>-300&&dist<1000)c.hit=true;
  if(ai.t<=0&&FREE[him.act]){const r=Math.random();ai.t=rnd(.35,.95)-hard*.25;if(dist>1050){ai.dir=him.f;if(r<.16)c.dodge=true;else if(r<.30&&dist<1900)c.jump=true;else if(r<.4)ai.dir=0}
    else if(r<.46+hard*.12)c.hit=true;else if(r<.62)c.heavy=true;else if(r<.78)ai.dir=-him.f;else if(r<.88)ai.g=rnd(.4,.8);else ai.dir=0;if(c.dodge)c.dir=him.f}
  if(!c.dodge)c.dir=c.jump?him.f:dist<640&&ai.dir===him.f?0:ai.dir;return c};
 let clk=0;
 const PADS={ArrowLeft:'left',KeyA:'left',KeyQ:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'up',KeyW:'up',KeyZ:'up',ArrowDown:'guard',KeyV:'guard',KeyL:'guard',Space:'dodge',KeyX:'hit',KeyJ:'hit',KeyC:'heavy',KeyK:'heavy'};
 const press=(k,on)=>{keys[k]=on;if(on&&k!=='left'&&k!=='right'&&k!=='guard')keys['_'+k]=true};
 document.querySelectorAll('#pad button').forEach(b=>{const k=b.dataset.k;b.addEventListener('pointerdown',e=>{e.preventDefault();b.classList.add('on');press(k,true)});for(const n of['pointerup','pointercancel','pointerleave'])b.addEventListener(n,()=>{b.classList.remove('on');press(k,false)})});
 // ── the pictures: the white samurai, the moon out of the sky's shader, the ground ──
 const prepare=()=>{gl.uniform4fv(U.B,boughs.flatMap(q=>q.B));gl.uniform1fv(U.Ba,boughs.map(()=>0));const T2={};parts2=new Map;for(const p of SAM){if(p.n==='blade')continue;if(!T2[p.n]){const im=PARTS_[p.n],c=mk(im.naturalWidth||im.width,im.naturalHeight||im.height),g=c.getContext('2d');g.drawImage(im,0,0);const D=g.getImageData(0,0,c.width,c.height),q=D.data,sw_=Math.max(1,c.width>>3),sh_=Math.max(1,c.height>>3),sm_=mk(sw_,sh_),bl=mk(c.width,c.height);sm_.getContext('2d').drawImage(im,0,0,sw_,sh_);bl.getContext('2d').drawImage(sm_,0,0,c.width,c.height);const B=bl.getContext('2d').getImageData(0,0,c.width,c.height).data; // cloth or not: read on a blurred copy, or the grain of the paint sparkles
   for(let i=0;i<q.length;i+=4){const r=q[i],gg=q[i+1],b=q[i+2];if(!q[i+3])continue;const cool=B[i+3]?cl((B[i+2]-B[i]+30)/30):0;if(cool<=0)continue;const l=.3*r+.59*gg+.11*b,v=Math.min(255,l*1.55+40);q[i]=mix(r,v,cool);q[i+1]=mix(gg,v*.955,cool);q[i+2]=mix(b,v*.93,cool)}g.putImageData(D,0,0);T2[p.n]=tex(c)}parts2.set(p,{...p,tex:T2[p.n]})}
  const N=640,w=cv.width,h=cv.height;cv.width=cv.height=N;const s=N/2/78;gl.viewport(0,0,N,N);CLIP=[2/N,0,-1,0,-2/N,1];const n0=nT;nT=1;gl.uniform1f(U.N,1);gl.uniform1f(U.t,20);draw(X.sky,[s,0,N/2-190*s,0,s,N/2-300*s],1536,1024,4);gl.uniform1f(U.N,n0);nT=n0;const c=mk(N,N),g=c.getContext('2d');g.beginPath();g.arc(N/2,N/2,N/2*74/78,0,TAU);g.clip();g.drawImage(cv,0,0);moon=tex(c);const gl_=mk(256,256),k=gl_.getContext('2d'),q=k.createRadialGradient(128,128,40,128,128,128);q.addColorStop(0,'rgba(255,170,205,.6)');q.addColorStop(1,'rgba(255,150,195,0)');k.fillStyle=q;k.fillRect(0,0,256,256);X.halo=tex(gl_);cv.width=w;cv.height=h};
 const lineUp=()=>{me=fighter(-760,1,true);him=fighter(760,-1,false);keys={};fxr.length=0;hs=slowT=shk=0;alarm=0;Object.assign(ai,{t:.6,dir:0,g:0,seen:null,plan:''});phase='idle';pt=0};
 return{k:'決',title:'Le duel de profil',short:'Un jeu de combat : ton samouraï blanc contre lui.',how:matchMedia('(pointer:coarse)').matches?'Tu es en blanc. Les boutons sont en bas. <b>Garde</b> au dernier moment : tu pares et il est sonné. Son coup fort (危) casse la garde : esquive-le ou saute.':'Tu es en blanc. <b>← →</b> bouger, <b>↑</b> sauter, <b>↓</b> garde, <b>X</b> coup (jusqu\'à 3 à la suite), <b>C</b> coup fort, <b>Espace</b> esquive.<br>Garde au dernier moment : tu pares et il est sonné. Son coup fort (危) casse la garde : esquive-le ou saute.',
 prepare,enter(){document.body.className='side'+(matchMedia('(pointer:coarse)').matches?' touch':'');night=1;nT=1;lineUp()},
 start(){phase='intro';pt=0;for(const p of[me,him])set(p,'enter');SND.steel(.5);kanji('決','#fff',500);SND.drum()},
 key(c,d){const k=PADS[c];if(k)press(k,d)},
 state:()=>({me:me.hp,him:him.hp,phase,my:me.y,hy:him.y,mx:me.x,hx:him.x,a:me.act,b:him.act}),
 scene(t,dt){const W=cv.width,H=cv.height,run=card.hidden||phase==='idle';let d=run?dt:0;if(slowT>0){slowT-=dt;d*=.3}if(hs>0){hs-=dt;d*=.05}clk+=d;pt+=d;shk*=Math.exp(-dt*9);alarm-=d;wind=.7+.2*Math.sin(t*.4);
  if(phase==='intro'&&pt>1.15){phase='fight';say('Combats !',900);SND.drum()}
  const live=phase==='fight',c=live?{dir:(keys.right?1:0)-(keys.left?1:0),guard:keys.guard,jump:keys._up,hit:keys._hit,heavy:keys._heavy,dodge:keys._dodge}:{dir:0};for(const k of['up','hit','heavy','dodge'])keys['_'+k]=false;
  if(d){control(me,c,d);control(him,live?think(d):{dir:0},d)}
  if(phase==='end'&&pt>1.1){phase='over';const w=me.hp>0;set(w?me:him,'win');finish(w,w?`Il s'agenouille. Il te restait ${Math.ceil(me.hp)} % de vie.`:`Il rengaine. Il lui restait ${Math.ceil(him.hp)} % de vie.`,3300)}
  for(const p of[me,him])step4(p,d,t);
  // they never stand inside each other
  const gap=him.x-me.x;if(Math.abs(gap)<540&&me.y>-500&&him.y>-500&&me.act!=='dash'&&him.act!=='dash'){const s=(540-Math.abs(gap))/2*(gap<0?-1:1)*Math.min(1,dt*18);me.x=cl(me.x-s,-ARENA,ARENA);him.x=cl(him.x+s,-ARENA,ARENA)}
  const dist=Math.abs(gap),vT=Math.min(H/2250,W/(dist+1500));cam.v+=(Math.max(vT,W/4200)-cam.v)*Math.min(1,dt*5);cam.x+=((me.x+him.x)/2-cam.x)*Math.min(1,dt*6);
  const v=cam.v,q=H/810,tall=H>W*1.1,gy=H*(tall?.70:.86),sx=Math.sin(t*71)*shk*q*.8,sy=Math.cos(t*83)*shk*q*.8,view=[v,0,W/2-cam.x*v+sx,0,v,gy-F0*v+sy];
  gl.viewport(0,0,W,H);CLIP=[2/W,0,-1,0,-2/H,1];gl.useProgram(pr);gl.uniform1f(U.t,t%3000);gl.uniform1f(U.wind,wind);gl.uniform1f(U.gust,0);gl.uniform1f(U.N,1);
  const cov=Math.max(W/1536,H/1024)*1.5,par=-cam.x*v;draw(X.sky,[cov,0,-W*.04-240*cov,0,cov,-370*cov],1536,1024,4);
  const mr=Math.min(H*.37,W*.42),mx=W/2+par*.04,my=tall?H*.36:H*.40;draw(X.halo,[mr*3.4/256,0,mx-mr*1.7,0,mr*3.4/256,my-mr*1.7],256,256,0,{far:.001});draw(moon,[mr*2.1/640,0,mx-mr*1.05,0,mr*2.1/640,my-mr*1.05],640,640,0,{far:.001});
  const ms=Math.max(W*1.25,H*1.5)/1536;draw(X.mountains,[ms,0,W/2-768*ms+par*.10,0,ms,gy-680*ms],1536,1024,0,{far:.9});draw(X.sky,[1,0,-W*.3+par*.2,0,1,gy-170*q],W*1.6,200*q,5,{al:.55,far:.6});
  const ts=Math.max(W*1.0,H*1.25)/1536;draw(X.tree,[ts,0,W-1240*ts+par*.3,0,ts,-300*ts],1536,1024,1,{m:P.tree});
  // the ground: a strip of the knoll laid flat, one time out of two mirrored
  const gw=990,gs=Math.max(1.35*q,(H-gy)/132),k0=Math.floor((-W/2-par)/(gw*gs))-1;for(let i=k0;i<k0+Math.ceil(W/(gw*gs))+3;i++){const x=W/2+par+i*gw*gs+sx,o=((i%2)+2)%2;draw(X.ground,[o?-gs:gs,0,o?x+gw*gs:x,0,gs,gy-88*gs+sy],990,235,2,{m:P.ground})}
  // the two of them
  const order=SW[me.act]?[him,me]:[me,him],N0=nT;nT=.42;for(const p of order){const fr=dress(p,p.b,t,d,p.dx||0),Mf=mul(view,[-p.f,0,p.x+p.f*555,0,1,p.y]);if(p.gh>0&&d)p.ghosts.push({fr,Mw:[-p.f,0,p.x+p.f*555,0,1,p.y],t:clk});while(p.ghosts.length&&clk-p.ghosts[0].t>.2)p.ghosts.shift();for(const g of p.ghosts)drawSam(mul(view,g.Mw),g.fr,.3*(1-(clk-g.t)/.2),p.white?[1,.85,.92,.6]:[.7,.45,1,.6]);drawSam(Mf,fr)}nT=N0;
  // over them
  o2.setTransform(1,0,0,1,0,0);o2.clearRect(0,0,W,H);o2.setTransform(view[0],0,0,view[4],view[2],view[5]);
  for(const p of[me,him]){const c1=p.white?'255,235,245':'214,150,255',c2=p.white?'255,150,196':'170,40,120',T=p.trail;for(let i=1;i<T.length;i++){const a=T[i-1],b=T[i];if(!a||!b||!b.j)continue;const ag=(clk-b.t)/.14,al=cl((b.sp-2600)/5000)*Math.pow(1-ag,1.3);if(al<.02)continue;for(const [k0,cc,z] of[[.1,c2,.35],[.5,c1,.3],[.85,'255,255,255',.75]]){const e=lerp(k0,1,ag*.8),pt_=(o,k)=>[lerp(o.a[0],o.p[0],k),lerp(o.a[1],o.p[1],k)];o2.fillStyle=`rgba(${cc},${al*z})`;o2.beginPath();o2.moveTo(...pt_(a,e));o2.lineTo(...a.p);o2.lineTo(...b.p);o2.lineTo(...pt_(b,e));o2.fill()}}}
  for(let i=fxr.length;i--;){const e=fxr[i];e.a+=d;if(e.a>e.l){fxr.splice(i,1);continue}const k=1-e.a/e.l;if(e.c==='line'){const L_=1150*e.k*(1-Math.pow(1-cl(e.a/.08),3)),w=34*e.k*k*k;o2.save();o2.translate(e.x,e.y);o2.rotate(e.an);for(const [m,cc] of[[2.2,`rgba(255,150,196,${.4*k})`],[1,`rgba(255,255,255,${k})`]]){o2.fillStyle=cc;o2.beginPath();o2.moveTo(-L_/2,0);o2.quadraticCurveTo(0,-w*m,L_/2,0);o2.quadraticCurveTo(0,w*m,-L_/2,0);o2.fill()}o2.restore();continue}
   e.vy+=e.g*d;e.vx*=Math.exp(-d*2.4);e.vy*=Math.exp(-d*1.4);e.x+=e.vx*d;e.y+=e.vy*d;if(e.c==='hot'){o2.strokeStyle=`rgba(255,${200+40*k|0},${120+120*k|0},${k})`;o2.lineWidth=e.w;o2.beginPath();o2.moveTo(e.x,e.y);o2.lineTo(e.x-e.vx*.03,e.y-e.vy*.03);o2.stroke()}else if(e.c==='petal'){o2.save();o2.globalAlpha=k;o2.translate(e.x,e.y);o2.rotate(e.a*9+e.w);const s=e.w*4;o2.drawImage(PET[e.w%4|0],-s,-s*.75,2*s,1.5*s);o2.restore()}else{const r=e.w*(10+26*(1-k));o2.globalAlpha=.35*k;o2.drawImage(PUFF,e.x-r,e.y-r*.7,2*r,1.4*r);o2.globalAlpha=1}}
  if(alarm>0){o2.font='800 190px "Yu Mincho",serif';o2.textAlign='center';o2.fillStyle=`rgba(255,40,60,${cl(alarm*4)})`;o2.shadowColor='#f00';o2.shadowBlur=30;o2.fillText('危',him.x,him.y+20);o2.shadowBlur=0}
  o2.setTransform(1,0,0,1,0,0);for(const e of petals){e.x-=dt*(.03+e.v*.03)*e.z*1.6*H/W;e.y+=dt*(.03+e.v*.03)*e.z;if(e.x<-.03||e.y>1.03){e.y=e.y>1.03?-.03:Math.random()*.7;e.x=e.x<-.03?1.03:Math.random()*1.2}const s=(5+e.z*6)*q*.85;o2.save();o2.translate(e.x*W,e.y*H);o2.rotate(t*(.6+e.v)+e.p);o2.scale(1,.3+.7*Math.abs(Math.sin(t*1.5+e.p)));o2.drawImage(PET[e.c],-s,-s*.75,s*2,s*1.5);o2.restore()}},
 frame(){const w=Math.min(480,vw()*.40),y=vh()>vw()?96:64;for(const [p,x,al,n] of[[me,24,'left','TOI'],[him,vw()-24-w,'right','LE RŌNIN']]){p.show=(p.show===undefined?p.hp:p.show+(p.hp-p.show)*.06);label(n,al==='left'?x:x+w,y-10,al);bar(x,y,w,10,1,'rgba(255,255,255,.14)');const l=k=>w*cl(k/100);u.fillStyle='#fff';u.fillRect(al==='left'?x:x+w-l(p.show),y,l(p.show),10);u.fillStyle=p.white?'#ff6c94':'#a78be6';u.fillRect(al==='left'?x:x+w-l(p.hp),y,l(p.hp),10);u.fillStyle=p.gd<35?'#ff9d3c':'#ffe08a';u.fillRect(al==='left'?x:x+w*(1-.6*p.gd/100),y+16,w*.6*p.gd/100,4)}}}})();
