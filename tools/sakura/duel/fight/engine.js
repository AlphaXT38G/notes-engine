// ── The rules: states, inputs, hits, parries, scenes ──
const F0=1480,ARENA=2100,GRAV=6400,FR=1/60;
// a jump: how high, for a fighter whose `jump` is 2400; fast up, a breath at the top, faster down
const JUMP_H=1230,G_UP=11800,G_TOP=7200,G_DOWN=13200;
const airG=p=>p.hop?GRAV*1.28:p.vy<-800?G_UP:p.vy<700?G_TOP:G_DOWN;
const HURT_W=150,KI_MAX=300,RANKS={L:1,M:2,H:3,K:2};
let me,him,shots=[],traps=[],fx=[],hs=0,shk=0,slowF=0,slowK=1,clk=0,phase='off',pt=0,round=1,timer=90,scene_=null,cine=null,ink=0,inkT=0,dim=0,dimT=0,redMoon=0,mode='vs',level=1,wash_=0,washRGB='255,255,255';
const cam={x:0,y:0,v:.36,fx:0,fy:760,z:0,punch:0};
const other=p=>p===me?him:me,looks={};
const makeFighter=(id,x,f)=>{const c=buildFighter(id);return{id,c,x,y:0,vx:0,vy:0,f,hp:c.hp,max:c.hp,ki:0,gd:100,wins:0,st:'idle',po:'stand',anim:c.po.stand,s:0,bt:9,bl:1,walk:0,inv:0,stunT:0,combo:0,comboDmg:0,jug:0,cd:0,air:{},buf:null,c0:{},body:makeBody(looks[id]),q:{...REST},qf:{...REST},lastRx:0,trail:[],ghosts:[],gT:0,push:0,on:true,parT:99,hitT:0,x0:x,seen:0}};
// a new pose, reached from the one he is in over `bl` frames
const play_=(p,anim,bl=4)=>{for(const k of PK)p.qf[k]=p.q[k];p.bl=bl;p.bt=0;p.anim=anim;p.s=0;p.lastRx=0;p.trail.push(null)};
const setSt=(p,st,po,bl)=>{p.on=true;p.st=st;p.mv=null;p.stT=0;if(po&&p.po!==po||st==='block'||st==='hit'){p.po=po;play_(p,p.c.po[po],bl)}};
const down_=p=>p.st==='down'||p.st==='rise'||p.st==='lose';
const free=p=>p.st==='idle'||p.st==='run'||p.st==='skid'||p.st==='crouch'||p.st==='guard';
const say4=(p,s,cls)=>UI.word(p,s,cls);
const washIt=(rgb,a)=>{washRGB=rgb;wash_=Math.max(wash_,a)};
const spk=(x,y,n,v,c,up=0,g=1300)=>{if(fx.length>260)return;for(let i=0;i<n;i++){const a=Math.random()*TAU,s=v*rnd(.2,1);fx.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-up,g:c==='dust'?250:g,a:0,l:rnd(.25,.62),c,w:rnd(3,8)})}};
const line_=(x,y,an,k,rgb='255,150,196',l=.4)=>fx.push({x,y,an,k,a:0,l,c:'line',rgb});
const ring=(x,y,r,rgb='255,240,210',l=.42,flat=1)=>fx.push({x,y,r,a:0,l,c:'ring',rgb,flat});
const puffs=p=>{spk(p.x,p.y+900,26,900,'petal',200,300);spk(p.x,p.y+900,14,500,'dust',100)};
const quake=(p,at,k)=>{const x=p.x+p.f*at;shk=Math.max(shk,k);SND.drum(1);spk(x,F0,34,1100,'dust',420);spk(x,F0,16,1300,'hot',500);ring(x,F0-10,760,'255,120,80',.5,.22)};
const shoot=(p,o)=>{shots=shots.filter(q=>q.own!==p);shots.push({own:p,x:p.x+p.f*420,f:p.f,t:0,life:1.6,...o});SND.swish(1)};
const trap=(p,d)=>{traps=traps.filter(q=>q.own!==p);traps.push({own:p,x:cl(p.x+p.f*d,-ARENA,ARENA),t:0});SND.bell()};
const gain=(p,k)=>{p.ki=Math.min(KI_MAX,p.ki+k)};
// ── blows ──
const heights=o=>{const y=-o.y;if(down_(o)||o.st==='held')return null;return[y,y+(o.st==='crouch'||o.po==='cguard'||o.po==='cblock'||o.mv&&o.mv.key[0]==='c'?1000:1420)]};
const band=(p,m)=>{const y=-p.y;return m.air?[y-420,y+1150]:m.low?[0,170]:m.up?[250,2300]:m.over?[0,1500]:m.kick?[y+300,y+1150]:[y+260,y+1330]};
// a blow that goes through him hits all it crossed since it started (fromX), even in one image
const touches=(p,o,m)=>{let d=(o.x-p.x)*p.f;if(m.through&&d<0&&(o.x-p.fromX)*p.f>0)d=0;const h=heights(o),b=band(p,m);return h&&d>-140&&d<(m.reach||900)+HURT_W&&h[0]<b[1]&&h[1]>b[0]};
const facing=(o,x)=>(x-o.x)*o.f>=-60;
const canGuard=(o,m)=>o.back&&o.y===0&&(free(o)||o.st==='block')&&(m.low?o.low:m.air||m.over?!o.low:true);
const endCombo=p=>{const o=other(p);if(p.combo>1)UI.comboEnd(p);p.combo=0;p.comboDmg=0;o.jug=0};
const hurt=(p,o,dmg,raw)=>{const k=raw?1:Math.max(.28,1-.1*Math.max(0,p.combo-2));const d=Math.max(1,Math.round(dmg*k*(raw?.8:.72)));if(mode!=='train'||o===me)o.hp-=d;p.comboDmg+=d;if(mode==='train'&&o===me)o.hp=Math.max(o.hp,1);return d};
const clash=(x,y,k=1)=>{spk(x,y,40*k|0,2100,'hot',200);ring(x,y,300+230*k,'255,232,180');line_(x,y,1.2+rnd(-.4,.4),.9*k,'255,214,140')};
// a blow lands. shot: the wave, quake or trap that carries it
const land=(p,o,m,shot)=>{const sx=shot?shot.x:p.x,cx=o.x+o.f*60,cy=F0+o.y-(m.low?260:m.up?1050:m.kick?760:820),front=facing(o,!shot&&m.through?p.fromX:sx),dir=shot?shot.f||p.f:p.f;
 // nothing lands on one who already lost, nor in the middle of a scene
 if(phase!=='fight'||scene_)return false;
 if(o.inv>0){if(o.st==='bdash'&&!o.dodged){o.dodged=true;slowF=.22;slowK=.35;say4(o,'Dodge');gain(o,14)}return false}
 // his counter stance turns the blow back
 const cw=o.mv&&o.mv.counter;if(cw&&!shot&&front&&o.s>=cw[0]&&o.s<=cw[1]){riposte(o,p,o.mv);return true}
 // the parry
 if(o.st==='parry'&&front&&o.stT<=(o.held?22:11)){beat(o,p,m,cx,cy,shot);return true}
 // through the armour of a heavy move
 const ar=o.mv&&o.mv.armor;if(ar&&o.s>=ar[0]&&o.s<=ar[1]&&!m.super&&!o.arm){o.arm=true;hurt(p,o,m.dmg*.5);hs=6;shk=8;spk(cx,cy,24,1500,'hot',100);SND.steel(.7);o.flash=1;say4(o,'Armoured');return true}
 if(canGuard(o,m)){const big=m.big||m.super;o.gd-=big?24:m.rank>1?14:8;hs=big?7:4;shk=big?10:5;const y=m.low?F0-300:F0-880;spk(o.x+o.f*170,y,big?30:16,1500,'hot',120);SND.steel(big?1:.65);if(m.rank>3)hurt(p,o,m.dmg*.12,1);gain(p,6);gain(o,4);
  o.push=dir*(big?1150:720);if(o.gd<=0){o.gd=55;setSt(o,'hit','stun',3);o.stunT=66;hs=14;shk=20;ring(cx,cy,700,'255,190,90');say4(o,'Guard broken','bad');SND.drum();return true}
  o.stunT=(m.bs||13);setSt(o,'block',o.low?'cblock':'block',2);return true}
 // it hurts
 const counter=o.mv&&!o.mv.counter&&o.s<o.mv.st+(o.mv.ac||0)&&o.y===0&&p.combo===0;p.combo++;p.cdT=0;const d=hurt(p,o,m.dmg*(counter?1.2:1));gain(p,m.rank>3?9:7+m.rank*3);gain(o,5+m.rank*2);UI.combo(p);
 const big=m.big||m.super||m.rank>3;hs=big?11:m.rank>1?8:6;shk=Math.max(shk,big?20:9);cam.punch=big?1:.45;o.flash=1;if(counter){hs+=6;say4(p,'Counter!','good')}
 if(m.kick){SND.drum(.5);SND.flesh();ring(cx,cy,340,'255,236,214',.3);spk(cx,cy,14,1000,'dust',160)}else{SND.flesh();SND.steel(.25);line_(cx,cy,m.up?1.25*dir:m.low?.1:-.65*dir+rnd(-.15,.15),big?1.6:1,p.c.glow);spk(cx,cy,big?34:18,1500,'petal',320,500)}if(big)SND.drum(.7);
 if(o===me)washIt('190,0,30',.16);
 const st=Math.max(9,(m.hs||18)+(counter?8:0)-Math.max(0,p.combo-5));o.push=o.y<0?dir*420:dir*(m.push||(big?820:520));o.f=sx>o.x?1:-1;
 const lift=m.launch||((o.y<0||m.kd)&&-(m.kd&&o.y===0?1050:1150));
 if(o.hp<=0){ko(p,o,m);return true}
 if(lift){o.jug++;o.vy=m.spike&&o.y<0?2300:lift*(o.jug>5?.55:m.launch&&!m.air?1.2:1);o.y=Math.min(o.y,-2);o.vx=dir*(m.kd?620:m.spike?500:300);o.push=0;setSt(o,'juggle','fly',3);if(o.jug>7)o.inv=1.2}
 else{setSt(o,'hit',o.low&&o.st==='crouch'?'hitC':m.low||m.kick?'hitL':'hitH',2);o.stunT=st}
 return true};
// ── the parry: his blade beaten aside, everything stops ──
const beat=(o,p,m,cx,cy,shot)=>{const perfect=o.stT<=5&&!o.held,k=m.low?2:m.up||m.air||m.over?1:(o.beat=((o.beat||0)+1)%3),y=m.low?F0-420:m.over||m.air?F0-1220:F0-860,x=o.x+o.f*330;
 setSt(o,'beat','beat'+k,1);o.inv=.1;gain(o,perfect?46:20);o.gd=Math.min(100,o.gd+(perfect?30:10));clash(x,y,perfect?2:1);spk(x,y,perfect?26:10,1300,'petal',240,420);SND.steel(perfect?1.3:.9);
 if(perfect){hs=17;shk=15;dim=.72;cam.punch=1.5;cam.fx=x;ring(x,y,1100,o.c.glow,.6);ring(x,y,640,'255,255,255',.4);line_(x,y,.5,1.8,o.c.glow,.5);line_(x,y,-.9,1.6,'255,255,255',.5);kanji('弾','#ffe9a8',420);say4(o,'Perfect parry','good');SND.bell();o.free=10;if(!shot){setSt(p,'hit','recoil',2);p.stunT=44;p.push=-p.f*560;p.vx=0;if(p.y<0){p.vy=-900;setSt(p,'juggle','fly',3)}}}
 else{hs=9;shk=9;dim=Math.max(dim,.3);say4(o,'Parry');o.free=13;if(!shot&&p.y===0){p.push=-p.f*620}}};
const riposte=(o,p,m)=>{o.f=p.x>o.x?1:-1;hs=20;shk=12;dim=.85;cam.punch=1.4;SND.steel(1.2);SND.bell();clash(o.x+o.f*300,F0-820,1.6);kanji('返',o.c.id==='shiro'?'#cfe0ff':'#ffd2e4',420);say4(o,m.name,'good');const h={...o.c.mv.H,key:'H',dmg:m.cdmg,rank:4,kd:1,reach:1700,big:1,through:1,st:5,hs:30,ghost:1};h.anim=compile(o.c.S,[[4,'l',{vis:1,...SIDE}],[7,'x',{...FLAT,...feet(o.c.S,-700),vis:1}],[24,'l',{}],[40,'s',{...o.c.S,...feet(o.c.S,-700)}]],41);h.len=41;h.ac=5;h.rc=31;o.inv=.35;startMove(o,h);p.vx=0;setSt(p,'hit','recoil',2);p.stunT=30};
const ko=(p,o,m)=>{o.hp=0;p.ki=Math.min(KI_MAX,p.ki+20);const last=p.wins>=1||mode==='sudden';
 // the last round is won standing: he staggers, waiting for the final blow
 if(last&&phase==='fight'&&!scene_&&mode!=='train'){phase='finish';pt=0;o.y=0;setSt(o,'dizzy','stun',4);hs=16;slowF=.6;slowK=.35;shk=24;dim=.5;washIt('255,255,255',.7);p.push=0;p.buf=o.buf=null;UI.finish(p);SND.drum(1.3);SND.bell();return}
 endRound(p,o,m)};
let wonBy=null;
const endRound=(p,o,m)=>{if(phase==='ko')return;phase='ko';pt=0;wonBy=p;p.wins++;UI.marks();hs=20;slowF=1.3;slowK=.28;shk=34;washIt('255,255,255',.85);kanji('斬','#d3122b',900);SND.drum(1.3);SND.steel();UI.koName(p);if(!scene_){o.vy=-1500;o.y=Math.min(o.y,-2);o.vx=p.f*780;setSt(o,'juggle','fly',3)}};
// ── moves ──
const startMove=(p,m)=>{p.fromX=p.x;p.st='move';p.po='';p.mv=m;p.stT=0;p.hits=0;p.touched=false;p.arm=false;p.evI=0;play_(p,m.anim,m.rank>1?4:2);if(p.y===0)p.vx=0;if(m.inv)p.inv=0;if(m.name&&m.rank===4){UI.move(p,m.name);SND.swish(.5)}if(m.ghost||m.rank>=4)p.gT=.3};
const pickMove=(p,c)=>{const d=p.c0,b=c.id,V=p.c.mv;if(b==='sp1'||b==='sp2'||b==='sp3'||b==='sp4')return p.y<0?V.jS:V[b+(c.s||0)];if(p.y<0)return b==='S'?V.jS:V['j'+b]||(b==='jL'?V.jL:null);if(b==='H'&&d.dir===p.f&&!d.down)return V.fH;return V[(d.down?'c':'')+b]||V[b]};
const cancels=(p,m)=>{const a=p.mv;if(!a||a.noHit||a.rank>=4)return false;
 // a technique also comes out of a blow that met nothing, once it is over
 if(!p.touched)return m.rank===4&&p.s>a.st+a.ac;if(p.s>a.st+a.ac+(m.rank>3?12:9))return false;return m.rank>a.rank||m.rank===a.rank&&(a.rank===1?p.chain<3&&m.key!==a.key||a.key==='L'&&p.chain<3:!!a.kick!==!!m.kick&&p.chain<2)};
const doCmd=(p,c)=>{const o=other(p),air=p.y<0;
 if(c.id==='super'){if(p.ki<200&&phase==='fight'&&p===me&&!(p.sayT>clk)){p.sayT=clk+.8;say4(p,'The super needs 2 bars','bad')}if(air||p.ki<200||phase!=='fight')return false;const ok=free(p)||p.st==='move'&&p.touched&&p.mv.rank<5||p.free>0;if(!ok)return false;p.ki-=200;p.f=o.x>p.x?1:-1;cineStart(p);startMove(p,p.c.mv.super);return true}
 if(c.id==='dash'||c.id==='bdash'){if(air)return false;
  if(p.st==='move'&&p.touched&&p.mv.rank<4&&p.ki>=100&&c.id==='dash'){p.ki-=100;p.f=o.x>p.x?1:-1;setSt(p,'dash','dash',2);p.gT=.3;hs=8;dim=.4;ring(p.x,F0-800,620,p.c.glow,.4);say4(p,'Break','good');SND.bell();return true}
  if(!free(p)||p.cd>0)return false;setSt(p,c.id,c.id,2);if(c.id==='bdash'){p.inv=.18;p.dodged=false}p.gT=.24;p.cd=.1;SND.swish(.6);spk(p.x,F0,12,500,'dust',90);return true}
 if(c.id==='parry'){if(air)return false;if(p.st==='block'){if(p.ki<100)return false;p.ki-=100;say4(p,'Guard counter','good');setSt(p,'idle','stand');p.f=o.x>p.x?1:-1;startMove(p,{...p.c.mv.H,st:5,anim:compile(p.c.S,[[3,'l',{vis:1,...SIDE}],[6,'x',{...FLAT,...feet(p.c.S,-160),vis:1}],[18,'l',{}],[34,'s',{...p.c.S,...feet(p.c.S,-160)}]],35),len:35,ac:5,rc:25,inv:[0,9],kd:1,dmg:45});return true}
  if(!free(p)&&!(p.free>0)&&!(p.st==='beat'))return false;p.f=o.x>p.x?1:-1;setSt(p,'parry','parry',1);p.held=false;return true}
 if(c.id==='jump'){if(!free(p)&&!(p.st==='move'&&p.touched&&p.mv.launch&&p.mv.key==='cH'))return false;p.jd=c.dir||0;p.air={};p.hop=p.st==='move';p.jr=p.st==='run';if(p.hop||!p.jr)p.vx=0;setSt(p,'pre','pre',2);return true}
 if(c.id==='throw'){if(air||!free(p)&&!(p.free>0))return false;p.f=o.x>p.x?1:-1;p.vx=0;setSt(p,'grab','grab',2);return true}
 const m=pickMove(p,c);if(!m)return false;
 if(air){if(m.rank>3&&!m.dive)return false;const ok=p.st==='air'||p.st==='move'&&p.mv.air&&!p.mv.dive&&p.touched&&m.rank>=p.mv.rank;if(!ok||p.air[m.key])return false;p.air[m.key]=1;startMove(p,m);return true}
 if(free(p)||p.free>0&&p.st==='beat'){p.chain=1;p.f=o.x>p.x?1:-1;startMove(p,m);return true}
 if(p.st==='move'&&cancels(p,m)){p.chain=m.rank===p.mv.rank?p.chain+1:1;startMove(p,m);return true}
 return false};
// ── throws ──
const tryGrab=(p,range,dmg,name)=>{const o=other(p),d=(o.x-p.x)*p.f;if(phase!=='fight'||d<0||d>range||o.y<0||o.inv>0||down_(o)||o.st==='hit'&&!name||o.st==='pre')return false;
 if(!name&&(o.st==='grab'||o.techT>0)){hs=10;clash((p.x+o.x)/2,F0-820,1);say4(o,'Escaped');for(const q of[p,o]){setSt(q,'idle','stand',6);q.push=-q.f*1100}return true}
 startScene(p,'throw',{dmg,name});return true};
// ── scenes: throws, supers, finishers. A list of [frame, what happens] ──
const act=(p,k,bl=2)=>{p.po='';play_(p,p.c.po[k]||p.c.mv[k].anim,bl)};
const SCENES={
 throw:{len:58,steps:o=>[[0,(p,v)=>{act(p,'hurl',2);act(v,'held',2);v.f=-p.f}],[1,(p,v)=>{p.x=v.x-p.f*430}],[14,(p,v)=>{act(v,'fly',3);SND.swish()}],[27,(p,v,k)=>{v.y=0;act(v,'fall',2);v.s=6;quake(p,-560,18);k(o.dmg)}],[40,()=>{}]],
  each:(p,v,t)=>{if(t>6&&t<=27){const a=(t-6)/21;v.x=p.x+p.f*(430*Math.cos(a*Math.PI)-130*a);v.y=-Math.sin(a*Math.PI)*620-60*(1-a)}}},
 ronin:{len:158,steps:()=>{const k=[[0,(p,v)=>{act(v,'held',2);dimT=.86}]];for(let i=0;i<9;i++)k.push([8+i*7,(p,v,d)=>{const s=i%2?1:-1;p.x=v.x+s*640;p.f=-s;act(p,['H','M','H'][i%3],1);p.s=p.c.mv.H.st-1;p.gT=.2;const an=rnd(-1.2,1.2);line_(v.x,F0-820,an,3.1,p.c.glow,1.5);line_(v.x,F0-820,an,2.2,'255,255,255',.3);v.flash=1;act(v,i%2?'hitH':'hitL',1);v.f=s;shk=9;SND.swish();SND.steel(.4);spk(v.x,F0-820,12,1300,'petal',250,350);d(24)}]);
   return[...k,[76,(p,v)=>{p.x=cl(v.x+p.f*900,-ARENA,ARENA);act(p,'noto',5);v.f=p.f;act(v,'crumple',4)}],[141,(p,v,d)=>{SND.steel(1.3);SND.drum(1.3);washIt('255,255,255',1);shk=30;dimT=0;spk(v.x,F0-800,90,2400,'petal',500,300);ring(v.x,F0-800,1500,p.c.glow,.8);for(let i=0;i<5;i++)line_(v.x,F0-820,i*.63,2.4,'255,190,220',.7);d(120);act(v,'fly',3);v.vy=-900;v.y=-2;v.vx=p.f*-300}]]}},
 shiro:{len:150,steps:()=>[[0,(p,v)=>{act(v,'held',2);dimT=.97;act(p,'sp10',1);p.x=v.x-p.f*900;p.s=9}],[13,(p,v)=>{p.x=cl(v.x+p.f*1000,-ARENA,ARENA);p.gT=.25;SND.swish(1.4);line_(v.x,F0-820,0,5.5,'200,222,255',.5);line_(v.x,F0-820,0,4,'255,255,255',.3)}],[26,(p,v)=>{act(p,'noto',8);v.f=p.f}],[92,(p,v,d)=>{SND.steel(1.4);SND.bell();redMoon=0;washIt('235,242,255',1);shk=34;dimT=0;for(let i=0;i<7;i++)line_(v.x+rnd(-120,120),F0-820+rnd(-200,200),rnd(-1.3,1.3),2.9,'170,205,255',1);spk(v.x,F0-820,60,2200,'petal',400,300);SND.drum(1.2);d(330);act(v,'fly',3);v.vy=-1300;v.y=-2;v.vx=p.f*-250}]]},
 akai:{len:132,steps:()=>[[0,(p,v,d)=>{act(p,'cH',2);p.s=8;dimT=.7;p.x=v.x-p.f*620}],[4,(p,v,d)=>{act(v,'fly',2);quake(p,400,16);line_(v.x,F0-900,1.35*p.f,2.4,p.c.glow,.6);d(80)}],[30,(p,v)=>{act(p,'up',4);SND.swish()}],[50,(p,v)=>{act(p,'jH',2);p.s=5}],[60,(p,v,d)=>{line_(v.x,F0+v.y-700,1.4*p.f,3,'255,255,255',.4);SND.steel(1.2)}],[67,(p,v,d)=>{p.y=0;v.y=0;act(v,'fall',2);v.s=7;p.s=p.c.mv.jH.st+5;quake(p,520,46);washIt('255,90,60',.7);for(let i=0;i<9;i++)fx.push({c:'crack',x:p.x+p.f*520,y:F0,an:rnd(-3.05,-.1),k:rnd(500,1300),a:0,l:1.3,rgb:p.c.glow});dimT=0;d(250);SND.drum(1.4);SND.flesh()}]],
  each:(p,v,t)=>{if(t>4&&t<=62){const a=(t-4)/58;v.y=-1700*Math.sin(Math.min(1,a*1.6)*Math.PI/2)}if(t>30&&t<=62){p.x=mix(p.x,v.x-p.f*420,.1);p.y=mix(p.y,-1900,.12)}if(t>62&&t<67){p.y*=.35;v.y*=.4}}},
 tsuki:{len:150,steps:()=>{const k=[[0,(p,v)=>{act(v,'fly',3);dimT=.8;act(p,'sp30',2);p.s=9;p.x=v.x-p.f*560}]];for(let i=0;i<11;i++)k.push([10+i*6,(p,v,d)=>{if(i%4===0){act(p,'sp30',1);p.s=10}SND.swish(.8);line_(v.x+rnd(-90,90),F0+v.y-760,rnd(-.5,.5),1.7,p.c.glow,.5);spk(v.x,F0+v.y-700,14,1700,'petal',500,-300);v.flash=1;shk=7;d(19)}]);return[...k,[82,(p,v)=>{act(p,'sp10',5);p.s=4}],[92,(p,v,d)=>{v.x=p.x+p.f*980;SND.steel(1.2);SND.drum(1.2);washIt('215,255,242',.9);shk=30;dimT=0;line_(v.x,F0+v.y-700,0,5,p.c.glow,.7);line_(v.x,F0+v.y-700,0,3.4,'255,255,255',.4);spk(v.x,F0+v.y-700,90,2600,'petal',400,200);d(150);v.vy=-700;v.vx=p.f*1500;act(v,'fly',2)}]]},
  each:(p,v,t)=>{if(t<84){const a=Math.min(1,t/26);v.x=p.x+p.f*(560+Math.cos(t*.3)*110);v.y=-620*a-60*Math.sin(t*.2);v.q.rot=t*.22;for(let i=0;i<2;i++){const h=Math.random();fx.length<260&&fx.push({x:v.x+Math.cos(t*.5+i*3+h*9)*(150+420*h),y:F0-1900*h,vx:-Math.sin(t*.5+i*3)*900,vy:-400,g:-200,a:0,l:.5,c:'petal',w:rnd(4,8)})}}}},
 // the final blow: ink on paper, two silhouettes, one cut
 finish:{len:250,steps:()=>[[0,(p,v)=>{ink=1;dim=dimT=0;v.f=-p.f;p.x=v.x-p.f*1250;if(Math.abs(p.x)>ARENA){v.x-=p.x-Math.sign(p.x)*ARENA;p.x=Math.sign(p.x)*ARENA}act(v,'stun',6);act(p,p.c.S.vis?'stand':'stand',6);SND.wind();SND.drum(.8)}],
   [58,(p,v)=>{const k=p.id;act(p,k==='akai'?'jH':k==='tsuki'?'sp10':k==='shiro'?'sp10':'sp30',4);if(k==='akai')p.s=2;SND.swish(1.3)}],
   [70,(p,v)=>{if(p.id!=='akai'){if(p.id!=='tsuki')p.x=v.x+p.f*820;else p.x=v.x-p.f*900}p.gT=.3;const an=p.id==='akai'?1.45*p.f:p.id==='tsuki'?0:-.22*p.f;line_(v.x,F0-820,an,7,'211,18,43',2.6);line_(v.x,F0-820,an,5,'255,255,255',.25);washIt('211,18,43',.35);hs=16;SND.steel(1.5);SND.drum(1);shk=18;if(p.id==='akai'){p.y=0;quake(p,700,40)}}],
   [104,(p,v)=>{act(p,p.c.saya?'noto':'win',10)}],[160,(p,v)=>{kanji(p.c.kanji,'#d3122b',1500);SND.drum(1.4);SND.bell();shk=22;act(v,'lose',4);spk(v.x,F0-820,120,2300,'petal',600,260);spk(v.x,F0-820,60,1500,'ink',300,900)}],[232,()=>{ink=0}]],
  each:(p,v,t)=>{if(p.id==='akai'&&t>58&&t<70){const a=(t-58)/12;p.y=-1500*Math.sin(a*Math.PI);p.x+=(v.x-p.f*560-p.x)*.25}}}};
const startScene=(p,name,o={})=>{const v=other(p),D=SCENES[name];scene_={p,v,name,t:0,i:0,steps:D.steps(o),len:D.len,each:D.each,o};p.st=v.st='scene';p.mv=v.mv=null;p.vx=v.vx=p.push=v.push=0;p.y=name==='throw'||name==='finish'?0:p.y;p.combo=Math.max(p.combo,1);if(o.name)UI.move(p,o.name)};
const stepScene=(f)=>{const c=scene_;const {p,v}=c;c.t+=f;const dm=n=>{p.combo++;const d=hurt(p,v,n,1);UI.combo(p);if(v.hp<=0&&c.name!=='finish')v.hp=0;v.flash=1};
 while(c.i<c.steps.length&&c.steps[c.i][0]<=c.t){c.steps[c.i][1](p,v,dm);c.i++}
 if(c.each)c.each(p,v,c.t);
 if(c.t>=c.len||(c.name!=='finish'&&c.i>=c.steps.length&&v.vy&&v.y>=0&&c.t>c.steps[c.steps.length-1][0]+34)){scene_=null;dimT=0;ink=0;p.y=0;setSt(p,'idle','stand',10);p.f=v.x>p.x?1:-1;
  if(c.name==='finish'){phase='ko';pt=1.2;p.wins++;UI.marks();v.st='lose';p.st='win';act(p,'win',14);return}
  v.y=0;v.vy=0;if(v.hp<=0){v.st='down';v.po='lie';play_(v,v.c.po.lie,4);v.stT=0;endRound(p,v,{});return}
  v.st='down';v.stT=0;if(c.name==='throw'||v.po!=='lie'){v.po='lie';play_(v,v.c.po.lie,5)}endCombo(p)}};
const cineStart=p=>{cine={p,t:0};dim=.9;SND.bell();SND.drum(1);kanji(p.c.kanji,'rgb('+p.c.glow+')',800);UI.super(p)};
// ── one step of one fighter. c: what he asks for ──
const control=(p,c,d)=>{const o=other(p);p.c0=c;p.back=c.dir===-p.f;p.low=!!c.down;p.techT=c.cmd&&c.cmd.id==='throw'?.15:Math.max(0,(p.techT||0)-d);
 if(c.cmd)p.buf={...c.cmd,t:c.cmd.id[0]==='s'?.36:.16};if(p.buf){if(doCmd(p,p.buf))p.buf=null;else if((p.buf.t-=d)<=0)p.buf=null}
 if(p.st==='parry'){p.held=p.stT>11&&c.parry;if(p.held){p.ki=Math.max(0,p.ki-d*70)}if(p.stT>(p.held&&p.ki>0?60:20)){setSt(p,'idle','stand',5);p.cd=.05}return}
 if(!free(p))return;
 // (never towards one whose dash is going through him: his guard would be taken from behind)
 if(Math.abs(o.x-p.x)>40&&o.st!=='scene'&&!(o.mv&&o.mv.through&&o.s<=o.mv.st+o.mv.ac)){const f=o.x>p.x?1:-1;if(f!==p.f){p.f=f;p.back=c.dir===-f;p.turn=1;if(p.st==='run')setSt(p,'idle','stand',6)}}
 // he holds back while a blow comes: the guard goes up by itself
 const threat=p.back&&(o.mv&&!o.mv.counter&&o.s<o.mv.st+(o.mv.ac||0)+2&&Math.abs(o.x-p.x)<(o.mv.reach||900)+520||shots.some(q=>q.own===o&&(p.x-q.x)*q.f>-100&&Math.abs(p.x-q.x)<900)||traps.some(q=>q.own===o&&q.t>.35&&Math.abs(q.x-p.x)<420));
 if(threat){p.vx=0;const k=c.down?'cguard':'guard';if(p.po!==k)setSt(p,'guard',k,3);return}
 // he runs as long as the way is held and there is room, then brakes
 if(p.st==='run'){if(c.dir===p.f&&!c.down&&(o.x-p.x)*p.f>760){p.vx+=(p.f*p.c.walk*2.5-p.vx)*Math.min(1,d*9);return}if(!c.down&&c.dir!==-p.f){setSt(p,'skid','skid',3);return}}
 if(p.st==='skid'&&!c.down&&p.stT<11){p.vx*=Math.exp(-d*13);return}
 if(c.down){if(p.st!=='crouch'||p.po!=='crouch')setSt(p,'crouch','crouch',5);p.vx=0;return}
 if(p.st!=='idle'||p.po!=='stand')setSt(p,'idle','stand',6);
 const w=c.dir?c.dir*(c.dir===p.f?p.c.walk:p.c.back):0;p.vx+=(w-p.vx)*Math.min(1,d*16)};
const posed=(p,t,out)=>{const q=out;evalAnim(p.anim,p.s,q);
 const run=p.st==='run',on=run||p.st==='idle'&&p.po==='stand'||phase==='pick';
 if(on){const G=p.c.G,k=cl(Math.abs(p.vx)/(run?900:330)),b=Math.sin(t*2.1+(p===me?0:2)),b2=Math.sin(t*1.05+(p===me?0:2)),still=1-k,s=G.s*(run?1.45:1),up=G.up*(run?2.6:1),st=run?.36:.6;
  // each foot: set down in front, carried back by the ground, then lifted and thrown forward
  const foot=(u,n)=>{u-=Math.floor(u);let x,y=0,r=0;if(u<st){const v=u/st;x=-s+2*s*v;r=v<.18?-.30*(1-v/.18):v>.72?.75*(v-.72)/.28:0;if(v>.72)y=-46*(v-.72)/.28}else{const v=(u-st)/(1-st),e=v*v*(3-2*v);x=s-2*s*e;y=-46*(1-v)-Math.sin(v*Math.PI)*up*(run?1.15-.5*v:1);r=.75*(1-v)*(1-v)-.30*v*v}
   q[n+'x']+=(x-(run?0:q[n+'x']*.62))*k;q[n+'y']+=y*k;q[n+'r']+=r*k*(run?1.2:.8)};
  foot(p.walk,'L');foot(p.walk+.5,'R');
  const c1=Math.cos(p.walk*TAU),c2=Math.cos(p.walk*2*TAU);
  // the hips drop on each step and rise between, the shoulders answer the legs, the head stays level
  q.ry+=(c2*G.bob*(run?1.5:1)+(run?-10:12))*k+(6*b+4)*still;q.tA+=(c1*.028+(G.roll||0)*c1-(run?0:.045*Math.sign(p.vx*p.f||1)))*k+.010*b2*still;q.hA-=(c1*.03+(G.roll||0)*.8*c1)*k+.012*b2*still;q.rA+=c1*(run?.32:.22)*k+.03*b*still;q.sA+=(-c2*.03)*k;
  if(q.vis>.5){q.hy+=(c2*13)*k+8*b*still;q.hx+=c1*(run?26:16)*k+3*b2*still;q.sw+=(c1*.05)*k+.018*b*still}}
 // his weight: knees that give when he lands or stops, a body that leans into its starts and brakes
 if(on||p.st==='land'||p.st==='crouch'||p.st==='skid'){q.ry+=p.dip||0;q.tA-=(p.dip||0)*.0006;q.tA-=p.lean||0;q.hA+=(p.lean||0)*.5}
 // turning round: the body goes through its profile
 if(p.turn>0&&p.st!=='scene'){const u=1-p.turn;q.flip*=u<.5?-(1-2*u):2*u-1;q.ry+=26*Math.sin(u*Math.PI)}
 const rx=q.rx;q.rx=0;q.Lx-=rx;q.Rx-=rx;
 if(p.bt<p.bl){const u=1-p.bt/p.bl,k=u*u,f=p.qf;for(const n of PK){if(n==='vis'||n==='flip')continue;let a=f[n];if(n==='sw'){while(a-q.sw>Math.PI)a-=TAU;while(a-q.sw<-Math.PI)a+=TAU}if(n==='rot'){while(a-q.rot>Math.PI)a-=TAU;while(a-q.rot<-Math.PI)a+=TAU}q[n]+=(a-q[n])*k}if(f.vis>.5&&q.vis<.5&&p.bt<p.bl*.6)q.vis=1}
 return rx};
const wp=(p,v)=>[p.x+p.f*p.c.size*(555-v[0]),p.y+F0+(v[1]-F0)*p.c.size];
const qt={...REST},spdOf=p=>.0019;
const stepF=(p,d,t)=>{const f=d*60,o=other(p),m=p.mv,was=p.s;p.stT+=f;p.turn=Math.max(0,(p.turn||0)-f/7);p.dipV=(p.dipV||0)-((p.dip||0)*330+(p.dipV||0)*17)*Math.min(d,.02);p.dip=(p.dip||0)+p.dipV*d;p.vs=(p.vs||0)+(p.vx-(p.vs||0))*Math.min(1,d*8);p.lean=cl((p.vx-p.vs)*p.f/1100,-1,1)*.17;p.inv-=d;p.cd-=d;p.gT-=d;if(p.free>0)p.free-=f;p.flash=Math.max(0,(p.flash||0)-d*9);if(p.st!=='block')p.gd=Math.min(100,p.gd+d*11);
 if(m&&m.inv&&was>=m.inv[0]&&was<=m.inv[1])p.inv=Math.max(p.inv,.02);
 // the pose moves on; small steps while the blade cuts, for its trail
 const cutting=(m&&!m.kick&&!m.noHit||m&&m.noHit&&!m.counter&&!m.gone||p.st==='beat'||p.st==='scene')&&p.q.vis>.5,n=cutting?Math.max(1,Math.min(9,Math.ceil(d/spdOf(p)))):1;let rx=0;
 for(let i=1;i<=n;i++){p.s=was+f*i/n;p.bt+=f/n;rx=posed(p,t,i===n?p.q:qt);const go=-(rx-p.lastRx);p.lastRx=rx;if(go){const room=(o.x-p.x)*p.f-560;p.x+=(go>0&&room>-420&&o.y>-700&&!down_(o)&&!(m&&m.through)&&p.st!=='scene'?Math.min(go,Math.max(0,room)):go)*p.f*(p.c.size)}
  const b=fkSam(i===n?p.q:qt,t);if(i===n)p.b=b;if(cutting){const W=WEAPONS[p.c.weapon],A1=wp(p,ap(b.FLIP,...ap(b.blade,...W.near))),B1=wp(p,ap(b.FLIP,...ap(b.blade,...W.tip))),l=p.trail[p.trail.length-1];p.trail.push({a:A1,p:B1,t:clk+d*i/n,sp:l?Math.hypot(B1[0]-l.p[0],B1[1]-l.p[1])/(d/n||1):0,j:!!l&&clk-l.t<.05})}}
 while(p.trail.length&&(!p.trail[0]||clk-p.trail[0].t>.15))p.trail.shift();
 if(p.st==='scene'){if(scene_&&p===scene_.v&&p.vy){p.vy+=GRAV*.7*d;p.y+=p.vy*d;p.x+=p.vx*d;if(p.y>=0){p.y=0;p.vy=0;p.vx=0;p.po='lie';act(p,'fall',2);p.po='lie';SND.drum(.5);spk(p.x,F0,24,700,'dust',160)}}p.x=cl(p.x,-ARENA-300,ARENA+300);return}
 if(m)stepMove(p,m,was,d);
 // on his feet: the steps follow the ground covered, so that a foot set down does not slide
 if(p.st==='idle'||p.st==='run'||p.st==='skid'){p.x+=p.vx*d;const run=p.st==='run',w=p.walk,G=p.c.G;p.walk+=p.vx*p.f*d*(run?.48:.6)/(2*G.s*(run?1.45:1)*p.c.size);
  if(Math.floor(w*2)!==Math.floor(p.walk*2)&&Math.abs(p.vx)>200&&p.st!=='skid'){SND.step();if(run||G.heavy)spk(p.x-p.f*60,F0,run?9:5,run?520:300,'dust',run?150:70);if(G.heavy)p.dipV=(p.dipV||0)+500}
  if(p.st==='skid'&&Math.random()<d*70)spk(p.x+p.f*170,F0,2,420,'dust',90)}
 else if(p.st==='dash'){const k=1-p.stT/22;p.x+=p.f*2850*d*k*Math.min(1,Math.max(0,((o.x-p.x)*p.f-560)/200)||(o.y<-700?1:0));if(p.stT>10&&p.buf||p.stT>=16){if(!p.buf&&p.c0&&p.c0.dir===p.f&&(o.x-p.x)*p.f>1000){setSt(p,'run','run',5);p.vx=p.f*1500}else setSt(p,'idle','stand',7)}}
 else if(p.st==='bdash'){p.x-=p.f*2700*d*(1-p.stT/24);if(was<12&&p.s>=12){spk(p.x,F0,12,480,'dust',90);SND.step();p.dipV=900}if(p.stT>=20)setSt(p,'idle','stand',7)}
 else if(p.st==='pre'){if(p.stT>=4){const G=p.c.G,k=p.c.jump/2400;p.vy=p.hop?-p.c.jump*1.47:-Math.sqrt(2*G_UP*(JUMP_H-(G_UP/G_TOP-1)*800*800/2/G_UP))*k;p.y=-1;p.vx=p.jd*(p.hop?880:p.jr?1650:1080);setSt(p,'air',p.hop||!p.jd?'up':p.jd===p.f?G.f:G.b,3);SND.swish(.55);spk(p.x-p.jd*90,F0,G.heavy?26:18,620,'dust',120);ring(p.x,F0-6,G.heavy?430:300,'255,226,236',.3,.18);spk(p.x,F0,7,700,'petal',620,500);if(G.f==='spinF')p.gT=.3}}
 else if(p.st==='land'){if(p.stT>=(p.lag||5)){p.lag=0;setSt(p,'idle','stand',5)}}
 else if(p.st==='beat'){if(p.stT>=(p.po==='beat2'?20:19))setSt(p,'idle','stand',7)}
 else if(p.st==='block'){p.stunT-=f;if(p.stunT<=0)setSt(p,'idle','stand',5)}
 else if(p.st==='hit'){p.stunT-=f;if(p.stunT<=0){setSt(p,'idle','stand',6);endCombo(o)}}
 else if(p.st==='grab'){if(p.stT>=5&&p.stT<=8&&was<20&&tryGrab(p,780,118))return;if(p.stT>=30)setSt(p,'idle','stand',6)}
 else if(p.st==='down'){if(p.stT>(p.hp<=0?1e9:p.c0&&p.c0.cmd||p.quick?8:26)){p.quick=false;setSt(p,'rise',p.c0&&(p.c0.dir===-p.f)?'tech':'rise',4);p.inv=.55}}
 else if(p.st==='rise'){if(p.po==='tech'&&p.stT<14)p.x-=p.f*950*d;p.inv=Math.max(p.inv,.05);if(p.stT>=(p.po==='tech'?20:24))setSt(p,'idle','stand',6)}
 // in the air
 if(p.y<0){const m_=p.mv;p.vy+=(p.st==='juggle'?GRAV*.82:m_&&m_.dive?(p.s<9?600:3000):p.st==='air'||m_&&m_.air?airG(p):GRAV)*d;p.y+=p.vy*d;p.x+=p.vx*d;if(p.st==='air'&&p.c0&&p.c0.dir)p.vx+=p.c0.dir*700*d;
  if(p.y>=0){const fell=p.vy;p.y=0;p.vy=0;if(p.st==='juggle'){SND.drum(.5);spk(p.x,F0,26,700,'dust',170);shk=Math.max(shk,8);p.vx=0;p.st='down';p.mv=null;p.stT=0;p.po='lie';play_(p,p.c.po.fall,2);p.s=5;endCombo(o)}
   else{const hv=p.c.G.heavy,dive=p.mv&&p.mv.dive;spk(p.x,F0,dive||hv?30:18,dive||hv?900:640,'dust',150);ring(p.x,F0-6,dive||hv?560:360,'255,226,236',.34,.18);SND.step();if(dive||hv){SND.drum(dive?.8:.45);shk=Math.max(shk,dive?12:6)}p.dipV=Math.min(4200,fell*.8);const air=p.mv&&p.mv.air,hit=p.mv&&p.mv.jump;p.vx=0;if(p.mv&&hit){p.lag=9}else p.lag=dive?15:hv?6:air?4:3;p.hop=false;if(!(p.mv&&p.mv.leap)){setSt(p,'land',dive||hv?'heavy':'land',2)}}}}
 if(p.push){const k=Math.min(1,d*60);p.x+=p.push*d;p.push*=Math.exp(-d*9);if(Math.abs(p.push)<8)p.push=0;
  // against the edge, the push goes back to the one who strikes
  if(Math.abs(p.x)>ARENA&&(p.st==='hit'||p.st==='block')&&o.y===0&&k){o.x-=Math.sign(p.x)*Math.abs(p.push)*d*.8}}
 p.x=cl(p.x,-ARENA,ARENA)};
const stepMove=(p,m,was,d)=>{const o=other(p),s=p.s;
 if(m.ev)while(p.evI<m.ev.length&&s>=m.ev[p.evI][0]){m.ev[p.evI][1](p);p.evI++;if(p.mv!==m)return}
 p.on=!(m.gone&&s>=m.gone[0]&&s<m.gone[1]);
 if(m.jump&&was<m.jump[0]&&s>=m.jump[0]){p.vy=m.jump[1];p.y=Math.min(p.y,-1);p.vx=p.f*m.jump[2]}
 if(m.leap){const [a,b,h]=m.leap;p.y=s>a&&s<b?h*Math.sin((s-a)/(b-a)*Math.PI):0}
 if(was<m.st&&s>=m.st){if(!m.kick&&!m.counter)SND.swish(m.big?1:.7);else if(m.kick)SND.swish(.5);if(m.flash){line_(p.x+p.f*(500+m.reach*.42),F0-800,0,m.reach/780,p.c.glow,.32);line_(p.x+p.f*(500+m.reach*.42),F0-800,0,m.reach/1000,'255,255,255',.2)}if(m.moon)fx.push({c:'moon',x:p.x+p.f*330,y:F0-1150,f:p.f,a:0,l:.42,rgb:p.c.glow})}
 // wheel: his waves are swept away
 if(m.wheel&&s>=m.st&&s<=m.st+m.ac){for(const q of shots)if(q.own!==p&&Math.abs(q.x-p.x-p.f*420)<430&&q.t<9){q.t=99;clash(q.x,F0-760,1)}}
 if(m.grab&&s>=m.st&&s<=m.st+m.ac&&tryGrab(p,m.grab.range,m.grab.dmg,m.name))return;
 if(!m.noHit&&s>=m.st&&was<=m.st+m.ac){const n=m.multi||1,i=p.hits;if(i<n&&s>=m.st+i*(m.gap||0)&&touches(p,o,m)){let h=m;if(m.multi&&i===n-1&&m.last)h={...m,...m.last};else if(m.multi&&i<n-1)h={...m,launch:m.launch&&-900,kd:0,big:0};
   if(m.super){if(land(p,o,h)){p.hits++;p.touched=true;if(o.st==='hit'||o.st==='juggle'||phase==='finish'){if(phase==='fight'||phase==='ko'){o.y=0;o.vy=0;if(phase==='fight')startScene(p,p.id)}}}return}
   if(land(p,o,h)){p.hits++;p.touched=true}else p.hits+=m.multi?1:0}}
 if(p.mv===m&&s>=m.len){p.on=true;if(p.y<0){setSt(p,'air','drop',8)}else{p.lag=0;setSt(p,'idle','stand',5)}}};
const stepShots=d=>{for(let i=shots.length;i--;){const q=shots[i],o=other(q.own);q.t+=d;q.x+=q.f*q.v*d;
  for(const r of shots)if(r!==q&&r.own!==q.own&&Math.abs(r.x-q.x)<220&&q.t<9&&r.t<9){q.t=r.t=99;clash(q.x,F0-700,1.2)}
  if(q.t<9){const h=heights(o);if(h&&Math.abs(o.x-q.x)<230&&(q.kind==='quake'?h[0]<260:h[0]<900&&h[1]>420)){if(land(q.own,o,{dmg:q.dmg,hs:q.hs,bs:q.bs,rank:4,low:q.low,kd:q.kd,big:1,push:900},q))q.t=99}}
  if(q.kind==='quake'&&q.t<9&&Math.random()<d*50)spk(q.x,F0,3,700,Math.random()<.4?'hot':'dust',420);
  if(q.t>q.life||Math.abs(q.x)>ARENA+900)shots.splice(i,1)}
 for(let i=traps.length;i--;){const q=traps[i],o=other(q.own);const w=q.t;q.t+=d;if(w<.72&&q.t>=.72){SND.swish(1);SND.drum(.6);spk(q.x,F0-300,44,1500,'petal',1300,500);const h=heights(o);if(h&&Math.abs(o.x-q.x)<330&&h[0]<1300)land(q.own,o,{dmg:84,hs:28,bs:18,rank:4,launch:-2000,big:1},{x:q.x+q.own.f*-1,f:q.own.f})}if(q.t>1.1)traps.splice(i,1)}};
// ── the one who plays against you ──
const LV=[{think:.5,re:[.24,.42],guard:.38,parry:.02,combo:.5,agg:.5,sup:.4},{think:.28,re:[.14,.28],guard:.62,parry:.12,combo:.85,agg:.68,sup:.8},{think:.15,re:[.07,.16],guard:.82,parry:.32,combo:1,agg:.85,sup:1}];
const brain=()=>({t:.5,dir:0,down:false,hold:0,plan:null,re:0,seen:null,q:[]});
const think=(p,a,d)=>{const L_=LV[level],o=other(p),c={dir:0},D=Math.abs(o.x-p.x),near=p.c.mv.M.reach+100,cmd=(id,s)=>{c.cmd={id,s:s||0}};
 a.t-=d;a.hold-=d;
 // a blow or a wave comes: he sees it after a moment
 const sign=o.mv?o.mv.key+o.combo+(o.chain||0):shots.some(q=>q.own===o)?'shot':'';if(sign&&sign!==a.seen){a.seen=sign;const q=shots.find(q=>q.own===o),dist=q?Math.abs(q.x-p.x):D;if(dist<(o.mv&&o.mv.reach||1200)+700){const r=Math.random();a.plan=r<L_.parry?'parry':r<L_.parry+L_.guard?'guard':r<L_.parry+L_.guard+.08?'bdash':'';a.re=rnd(...L_.re);a.lowG=o.mv&&o.mv.low?Math.random()<.45+level*.27:o.mv&&(o.mv.over||o.mv.air)?Math.random()>.4+level*.28:Math.random()<.5}}if(!sign)a.seen=null;
 if(a.plan){a.re-=d;if(a.re<=0){if(a.plan==='guard')a.hold=.42;else if(a.plan==='parry')cmd('parry');else cmd('bdash');a.plan=null}}
 if(p.st==='block'){c.dir=-p.f;c.down=a.lowG;if(level===2&&p.ki>=100&&Math.random()<d*1.2)cmd('parry');return c}
 if(a.hold>0){c.dir=-p.f;c.down=a.lowG;return c}
 // what he started, he carries on
 if(p.st==='move'&&p.touched&&o.st!=='block'&&Math.random()<L_.combo*d*45){const r=p.mv.rank;if(p.mv.key==='cH'&&Math.random()<.7){cmd('jump');c.cmd.dir=p.f}else if(p.y<0)cmd(r===1?'M':'H');else if(p.ki>=200&&r>=2&&Math.random()<L_.sup*.5)cmd('super');else if(r===1)cmd('M');else if(r===2)Math.random()<.45?(c.down=true,cmd('H')):Math.random()<.5?cmd('H'):cmd('sp'+pick([1,2,3]),1);else if(r===3&&p.mv.key!=='cH')cmd('sp'+pick([1,3]),2);return c}
 if(p.st==='air'){if(p.vy>-300&&D<1250&&Math.random()<d*14)cmd(o.y<0?pick(['L','M']):pick(['M','H','K']));c.dir=p.f;return c}
 if(!free(p)&&p.st!=='beat')return c;
 if(p.st==='beat'||o.po==='recoil'||o.po==='stun'&&o.st==='hit'){if(D<near+200)cmd(p.ki>=200&&Math.random()<L_.sup?'super':pick(['H','M']));else c.dir=p.f;return c}
 if(o.y<-300&&D<950&&o.st==='air'&&Math.random()<d*(2+level*5)){if(Math.random()<.5)cmd('sp2',1);else{c.down=true;cmd('H')}return c}
 if(o.st==='move'&&o.s>o.mv.st+o.mv.ac+4&&D<near&&Math.random()<d*(3+level*8)){cmd(pick(['M','L','H']));return c}
 if(a.t<=0){a.t=rnd(.6,1.4)*L_.think+.08;a.down=false;const r=Math.random(),g=L_.agg;
  if(D>1700){if(r<.32&&p.id!=='tsuki')cmd(p.id==='shiro'?'sp3':'sp1',1);else if(r<.42&&p.id==='tsuki')cmd('sp4',pick([1,2]));else if(r<.6)cmd('dash');else a.dir=r<.9?p.f:0}
  else if(D>near+80){if(r<.16){cmd('jump');c.cmd.dir=p.f}else if(r<.30)cmd('sp'+pick([1,3]),pick([0,1,2]));else if(r<.44)cmd('dash');else if(r<.44+g*.5)a.dir=p.f;else a.dir=r<.92?-p.f:0}
  else if(D<800&&r<.14)cmd('throw');
  else if(r<g){const k=Math.random();if(k<.34)cmd('L');else if(k<.5){c.down=true;cmd(pick(['L','M','K']))}else if(k<.66)cmd('M');else if(k<.74)cmd('K');else if(k<.84)cmd('H');else if(k<.92){c.dir=p.f;cmd('H')}else cmd('sp'+pick([1,2,3,4]),pick([0,1]))}
  else if(r<g+.12){a.hold=rnd(.2,.5);a.lowG=Math.random()<.5}else a.dir=-p.f}
 if(!c.dir&&!c.down)c.dir=D<680&&a.dir===p.f?0:a.dir;return c};
