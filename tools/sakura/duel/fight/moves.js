// ── The four fighters: stance, blows, special moves ──
// Times are in frames (1/60 s): st before the blow, ac while it can touch, rc to come back.
// A pose only names what changes (see REST in sam.js); a move goes `from` a wind-up `to` the end of the
// blow. The reach is not written: it is measured on the pose, so what touches is what is seen.
const PK=Object.keys(REST);
const compile=(base,k,len)=>{const T={};for(const p of PK)T[p]=[[0,EZ.l,base[p]]];for(const [t,e,o] of k)for(const p in o)if(T[p])T[p].push([t,EZ[e],o[p]]);return{T,len}};
const evalAnim=(a,s,q)=>{for(const p of PK){const K=a.T[p];let i=K.length-1;while(i>0&&K[i-1][0]>s)i--;if(s>=K[i][0]||!i)q[p]=K[i][2];else{const A=K[i-1],B=K[i];q[p]=A[2]+(B[2]-A[2])*B[1](Math.min(1,Math.max(0,(s-A[0])/(B[0]-A[0]||1))))}}return q};
const feet=(S,r)=>({rx:r,Lx:S.Lx+r*1.12-(r<-40?30:0),Rx:S.Rx+r*.8});
// a blow: wind-up, a breath held, the cut, the follow-through, back on guard
const blow=(S,base,o)=>{const {st,ac,rc}=o,len=st+ac+rc,A={vis:1,arm:1,...o.a},B={...feet(S,o.r||0),...o.b},w=o.w||.62;
 const k=[[Math.max(1,st*w),'o',A],[st-.6,'l',A],[st+ac*.62,'x',B],...(o.k||[])];
 if(!o.k)k.push([st+ac+rc*.30,'o',{...B,sw:B.sw+Math.sign(B.sw-A.sw||1)*.14,tA:(B.tA||0)-.015}]);
 k.push([len-3,'s',{...base,rx:B.rx,Lx:base.Lx+B.rx,Rx:base.Rx+B.rx,vis:1}],[len,'l',{vis:base.vis}]);
 return{...o,len,anim:compile(base,k,len)}};
const UP={hx:170,hy:110,sy:285,sw:4.9,tA:.10,ry:42},UPB={hx:215,hy:50,sy:280,sw:5.3,tA:.15,ry:34},LOWB={hx:215,hy:650,sw:1.85,tA:-.10,ry:98},SIDE={hx:330,hy:600,sx:520,sw:1.15,tA:-.14,ry:112},BACK={hx:270,hy:420,sx:520,sw:3.16,tA:.07,ry:78};
const DOWN={hx:20,hy:620,sy:330,sw:2.2,tA:-.18,ry:96,rA:-.15},RISE={hx:20,hy:240,sw:4.3,tA:.05,ry:48,rA:.25},THR={hx:-70,hy:385,sx:400,sw:3.16,tA:-.15,ry:98,rA:.5},FLAT={hx:-20,hy:360,sx:410,sw:3.9,tA:-.07,ry:92,rA:.42};
const crouch=S=>({...S,ry:S.ry+185,Lx:S.Lx-70,Rx:S.Rx+120,tA:S.tA-.08,hA:.05});
const AIRF={Lx:-70,Ly:-190,Lr:.4,Rx:60,Ry:-130,Rr:.6};
// blows every sword shares; `t` slows them, `d` their damage
const normals=(S,C,{t=0,d=1,P={}})=>{const N=(o,b=S)=>blow(S,b,{...o,st:o.st+Math.round(t*o.st/8),rc:o.rc+Math.round(t*o.rc/14),dmg:Math.round(o.dmg*d),...(P[o.id]||{})}),a=k=>P[k]&&P[k].a,b=k=>P[k]&&P[k].b;
 return{
 L:N({id:'L',rank:1,st:5,ac:3,rc:9,r:-70,dmg:34,hs:15,bs:11,a:{hx:160,hy:230,sw:4.5,tA:.05,ry:50},b:{hx:-5,hy:440,sw:2.95,tA:-.09,ry:78,rA:.1}}),
 M:N({id:'M',rank:2,st:8,ac:3,rc:15,r:-170,dmg:62,hs:20,bs:14,a:UP,b:DOWN}),
 H:N({id:'H',rank:3,st:13,ac:4,rc:21,r:-290,dmg:104,hs:25,bs:17,push:900,big:1,a:SIDE,b:FLAT}),
 K:N({id:'K',rank:2,kick:1,st:7,ac:4,rc:14,r:-90,dmg:52,hs:19,bs:13,push:900,a:{Rx:20,Ry:-190,Rr:.2,tA:.05,ry:30},b:{Lx:S.Lx-40,Rx:-600,Ry:-560,Rr:1.0,tA:.17,ry:22,rA:-.5}}),
 cL:N({id:'cL',rank:1,low:1,st:5,ac:3,rc:9,r:-50,dmg:30,hs:14,bs:10,a:{hx:250,hy:480,sw:2.95},b:{hx:-20,hy:500,sw:2.9,tA:-.2,ry:C.ry}},C),
 cM:N({id:'cM',rank:2,low:1,st:8,ac:4,rc:15,r:-120,dmg:56,hs:20,bs:13,a:{hx:330,hy:520,sx:500,sw:1.2,ry:C.ry+10},b:{hx:0,hy:520,sw:3.05,tA:-.22,ry:C.ry,rA:.35}},C),
 cH:N({id:'cH',rank:3,up:1,st:9,ac:5,rc:25,r:-110,dmg:92,hs:26,bs:16,launch:-2150,big:1,a:{...LOWB,ry:C.ry+20},b:{hx:70,hy:110,sy:285,sw:4.75,ry:6,tA:.12,rA:.5}},C),
 cK:N({id:'cK',rank:2,kick:1,low:1,kd:1,st:8,ac:4,rc:20,r:-40,dmg:54,hs:20,bs:12,a:{Rx:170,Ry:-40,ry:C.ry+20},b:{Lx:S.Lx+30,Rx:-600,Ry:-26,Rr:.25,tA:.14,ry:C.ry+24,rA:-.6}},C),
 fH:N({id:'fH',rank:3,over:1,st:21,ac:4,rc:19,r:-240,dmg:88,hs:24,bs:15,big:1,w:.5,a:UPB,b:{...DOWN,hy:660,sw:2.05,ry:120}}),
 jL:N({id:'jL',rank:1,air:1,st:5,ac:6,rc:8,dmg:32,hs:17,bs:11,a:{...AIRF,hx:200,hy:240,sw:4.4},b:{...AIRF,rx:0,hx:0,hy:520,sw:2.75}}),
 jM:N({id:'jM',rank:2,air:1,st:7,ac:6,rc:12,dmg:56,hs:20,bs:13,a:{...AIRF,...UP,ry:0},b:{...AIRF,rx:0,...DOWN,ry:0}}),
 jH:N({id:'jH',rank:3,air:1,st:10,ac:7,rc:14,dmg:84,hs:24,bs:16,spike:1,big:1,a:{...AIRF,...UPB,ry:-10},b:{...AIRF,rx:0,hx:20,hy:700,sy:345,sw:1.75,tA:-.3,ry:10}}),
 jK:N({id:'jK',rank:2,air:1,kick:1,st:5,ac:10,rc:8,dmg:50,hs:19,bs:12,a:{Lx:0,Ly:-240,Rx:120,Ry:-300,Rr:.4,tA:.05,ry:0},b:{Lx:-330,Ly:-330,Lr:.7,Rx:200,Ry:-380,Rr:-.4,tA:.12,rx:0,ry:0}})}};
// ── reactions and postures, from the fighter's own stance ──
const GUARD={hx:115,hy:430,sx:430,sw:4.85,tA:.03,ry:72,Lx:-90,Rx:85,vis:1};
const TUCK={fo:1,ry:-10,sq:-.05,tA:-.26,hA:-.1,Lx:-90,Ly:-300,Lr:.3,Rx:20,Ry:-260,Rr:.5,rA:.5},DROP={fo:0,ry:-20,sq:.03,tA:.02,Lx:-85,Ly:-70,Lr:.22,Rx:55,Ry:10,Rr:.5},GLIDE={ry:-10,tA:-.06,Lx:-60,Ly:-60,Lr:.6,Rx:70,Ry:-120,Rr:.9,rA:1},RUN={ry:112,tA:-.30,hA:.14,Lx:0,Rx:0,hx:185,hy:500,sx:440,sw:5.0,rA:.75,sA:-.12,vis:1};
const postures=(S,C)=>{const c=(k,l,b=S)=>compile(b,k,l),back=(t,b=S)=>[t,'s',{...b,rx:0}];const LIE={rot:1.46,fo:1,ry:560,Lx:-20,Rx:60,Ly:-30,Ry:-60,Lr:-.3,hx:330,hy:560,sw:2.4,tA:.05,hA:.1,rA:-.4};return{
 stand:c([],1),crouch:c([],1,C),
 pre:c([[3.4,'o',{ry:S.ry+165,tA:-.20,hA:.08,Lx:S.Lx-10,Rx:S.Rx+10,rA:.45,sq:-.03}]],4),
 // jumps: the push, the knees drawn up at the top, the feet reaching for the ground. Forward and
 // backward, each his own way: see G in the fighters
 up:c([[4,'o',{ry:-40,sq:.05,tA:-.04,Lx:20,Ly:40,Lr:.7,Rx:70,Ry:70,Rr:.9,rA:-.35}],[15,'s',{...AIRF,Lx:-110,Ly:-250,Rx:50,Ry:-190,ry:10,sq:-.03,tA:-.10,rA:.3}],[30,'s',{Lx:-90,Ly:-220,Rx:40,Ry:-150,tA:-.02,rA:.6}],[46,'s',{...DROP,rA:.8}]],60),
 drop:c([[9,'s',{...DROP,rA:.7}]],40),
 flipF:c([[4,'o',{ry:-40,sq:.05,tA:-.12,Lx:10,Ly:40,Lr:.6,Rx:90,Ry:60,Rr:.9}],[11,'s',TUCK],[17,'l',{...TUCK,rot:-1.1}],[37,'l',{...TUCK,rot:-5.5}],[47,'o',{...DROP,rot:-6.2832,rA:.7}]],60),
 flipB:c([[4,'o',{ry:-40,sq:.06,tA:.16,Lx:-60,Ly:40,Lr:.4,Rx:20,Ry:60,Rr:.7}],[11,'s',{...TUCK,tA:.10}],[17,'l',{...TUCK,tA:.10,rot:1.1}],[37,'l',{...TUCK,tA:.05,rot:5.5}],[47,'o',{...DROP,rot:6.2832,rA:.7}]],60),
 // he turns on himself, upright, his sleeves out
 spinF:c([[4,'o',{ry:-40,sq:.06,tA:-.12,Lx:0,Ly:40,Rx:80,Ry:70,Rr:.9}],[14,'s',{...GLIDE}],[18,'l',{flip:0}],[21,'l',{flip:-1}],[24,'l',{flip:0}],[27,'l',{flip:1}],[31,'l',{flip:0}],[34,'l',{flip:-1}],[37,'l',{flip:0}],[41,'o',{flip:1}],[49,'s',{...DROP,rA:.6}]],60),
 // the heavy one: no figure, all his weight, the great blade high
 leap:c([[5,'o',{ry:-30,sq:.05,tA:-.16,Lx:-30,Ly:30,Rx:120,Ry:40,Rr:.8,hx:300,hy:240}],[20,'s',{Lx:-230,Ly:-290,Lr:.3,Rx:140,Ry:-150,Rr:.8,ry:10,tA:-.02,hx:240,hy:90,sw:5.5,rA:.5}],[46,'s',{...DROP,tA:-.2,hx:230,hy:140,sw:5.3}]],60),
 run:c([[5,'o',{...RUN}]],1),
 skid:c([[3,'o',{ry:120,tA:.20,Lx:-210,Rx:130,Lr:.25,hx:240,hy:520,rA:-.7}],[9,'l',{ry:112,tA:.16}],back(18)],18),
 land:c([[2,'o',{ry:S.ry+120,tA:-.12,Lx:S.Lx-20,Rx:S.Rx+20,rA:.5}],back(11)],11),
 heavy:c([[2,'x',{ry:S.ry+215,tA:-.26,hA:.1,Lx:S.Lx-90,Rx:S.Rx+90,rA:.8}],[7,'l',{ry:S.ry+190}],back(20)],20),
 // one long push of the back leg, low, then the feet close up
 dash:c([[2,'o',{ry:138,tA:-.22,Lx:-60,Rx:170}],[6,'o',{ry:122,tA:-.34,hA:.12,Lx:-330,Ly:-34,Lr:-.25,Rx:330,Ry:-30,Rr:.8,rA:.9,sA:-.2}],[11,'s',{ry:128,tA:-.26,Lx:-240,Ly:0,Lr:0,Rx:110,Ry:-50,Rr:.5}],back(18)],18),
 // a hop back, both feet off the ground, eyes on him
 bdash:c([[2,'o',{ry:130,tA:-.10,Lx:-60,Rx:60}],[7,'o',{ry:-38,tA:.13,hA:-.06,Lx:-150,Ly:-150,Lr:.35,Rx:110,Ry:-90,Rr:.2,rA:-.7}],[12,'i',{ry:96,Lx:-150,Ly:0,Lr:0,Rx:190,Ry:0,Rr:0}],[15,'o',{ry:150,tA:-.06,rA:-.2}],back(22)],22),
 guard:c([[3,'x',GUARD]],1),cguard:c([[3,'x',{...GUARD,ry:C.ry,hy:470,Lx:C.Lx,Rx:C.Rx}]],1,C),
 block:c([[0,'l',GUARD],[3,'x',{hx:178,hy:415,sw:5.12,tA:.15,rx:0,ry:86}],[16,'s',GUARD]],16),cblock:c([[0,'l',{...GUARD,ry:C.ry,hy:470}],[3,'x',{hx:170,hy:450,sw:5.05,tA:.08}],[16,'s',{...GUARD,ry:C.ry,hy:470}]],16,C),
 // the parry: the blade waits turned away, then beats his aside: high, low, or over the head
 parry:c([[2,'x',{hx:150,hy:390,sx:450,sw:5.3,tA:.05,ry:70,vis:1,rA:-.2}],[30,'l',{}]],30),
 beat0:c([[0,'l',{hx:150,hy:390,sw:5.3,vis:1}],[4,'x',{hx:-20,hy:300,sx:410,sw:3.75,tA:-.12,ry:96,rA:.55}],[14,'o',{hx:-30,hy:310,sw:3.6}],back(26)],26),
 beat1:c([[0,'l',{hx:190,hy:560,sw:2.0,vis:1}],[4,'x',{hx:40,hy:170,sx:420,sy:290,sw:4.45,tA:.10,ry:36,rA:.45}],[14,'o',{hx:45,hy:150,sw:4.6}],back(26)],26),
 beat2:c([[0,'l',{hx:120,hy:170,sw:5.6,vis:1}],[4,'x',{hx:20,hy:560,sy:330,sw:2.45,tA:-.16,ry:104,rA:-.3}],[14,'o',{hx:10,hy:580,sw:2.35}],back(26)],26),
 recoil:c([[4,'x',{hx:390,hy:250,sx:545,sy:275,sw:5.95,tA:.24,hA:.16,ry:92,Rx:S.Rx+90,rA:-.6,vis:1}],[26,'l',{tA:.2,hA:.12}],back(44)],44),
 hitH:c([[3,'x',{tA:.27,hA:.24,hx:320,hy:440,sw:2.6,ry:82,Rx:S.Rx+70,rA:-.5,vis:1}],[10,'l',{tA:.2}],back(26)],26),
 hitL:c([[3,'x',{tA:-.34,hA:-.22,hx:250,hy:620,sw:2.2,ry:120,Rx:S.Rx+60,rA:.4,vis:1}],[10,'l',{tA:-.28}],back(26)],26),
 hitC:c([[3,'x',{tA:.12,hA:.22,hx:300,hy:520,sw:2.5}],back(24,C)],24,C),
 crumple:c([[5,'x',{tA:-.3,hA:-.2,hx:270,hy:600,sw:2.3,ry:120,vis:1}],[46,'s',{ry:330,Lx:-130,Rx:230,tA:-.4,hA:-.3}]],60),
 stun:c([[5,'x',{tA:.2,hA:.2,hx:370,hy:520,sx:540,sw:5.6,ry:104,Rx:S.Rx+90,vis:1}],[24,'s',{tA:.05,hA:-.1,hx:330,hy:640,sw:2.4}],[42,'s',{tA:.14,hA:.14}],[60,'s',{tA:.04,hA:-.08}]],70),
 // thrown in the air, on the ground, up again
 fly:c([[5,'x',{rot:.75,fo:1,Lx:-90,Rx:30,Ly:-60,Ry:-110,Lr:.3,Rr:.5,tA:.16,hA:.25,hx:330,hy:430,sw:2.4,rA:-.8,ry:0,vis:1}],[34,'s',{rot:1.25,tA:.1}]],60),
 fall:c([[0,'l',{rot:1.2,fo:1,ry:0}],[4,'i',LIE],[8,'o',{ry:500}],[14,'i',{ry:560}]],16),lie:c([[0,'l',LIE]],1),
 rise:c([[0,'l',LIE],[7,'s',{rot:.5,ry:420,fo:.5,Lx:-120,Rx:160,Ly:0,Ry:0}],[13,'s',{rot:0,fo:0,ry:260,tA:-.2}],back(24)],24),
 tech:c([[6,'s',{rot:-3.6,fo:1,ry:-60,Lx:-40,Rx:40,Ly:-200,Ry:-180}],[13,'s',{rot:-6.2832,ry:90,Ly:0,Ry:0,fo:0,Lx:-120,Rx:130}],[13.1,'l',{rot:0}],back(20)],20),
 grab:c([[4,'x',{Lx:S.Lx-90,Rx:S.Rx-30,tA:-.14,hx:110,hy:330,sw:4.4,ry:88,rA:.75,vis:1}],[12,'l',{}],back(28)],28),
 hurl:c([[6,'o',{tA:.12,ry:120,rA:.9,hx:200,hy:480,sw:2.2}],[14,'s',{flip:0}],[17,'l',{flip:-1,tA:-.24}],[30,'l',{ry:110}],[36,'l',{flip:0}],[40,'l',{flip:1,tA:0}],back(50)],50),
 held:c([[3,'x',{tA:.16,hA:.2,hx:340,hy:560,sw:2.5,rA:-.4,vis:1}]],1),
 intro:c([[34,'l',{}],[40,'l',{hx:245,hy:570,vis:1,sw:.7}],[52,'x',{hx:-10,hy:330,sw:3.9,tA:.02}],[70,'s',S]],78,{...REST,arm:1}),
 noto:c([[14,'s',{hx:150,hy:520,sw:2.2,tA:.02,ry:40,vis:1}],[30,'s',{hx:225,hy:520,sw:.80,sy:315,sx:470}],[40,'s',{hx:196,hy:530,sw:.66}],[66,'i',{hx:292,hy:606,sw:.655,vis:1}],[66.5,'l',{vis:0}],[80,'s',{tA:-.06,hA:-.1}]],1e6),
 win:c([[30,'s',{hx:20,hy:300,sw:4.7,tA:.05,ry:20}],[60,'s',{hx:60,hy:560,sw:2.3,tA:0,hA:-.05}]],1e6),
 lose:c([[15,'o',{tA:.1,ry:120,hx:330,hy:640,sw:2.4,vis:1}],[44,'i',{ry:395,tA:-.36,hA:-.22,Lx:-130,Rx:250,hx:210,hy:840,sw:2.35}],[70,'o',{tA:-.42,hA:-.3}]],1e6)}};
// ── the fighters ──
const katana={...S,rx:0},iai={...REST,arm:1,vis:0,ry:70,Lx:-90,Rx:90,tA:-.13,hA:.08,sA:-.1,rA:-.12},shoulder={...S,hx:262,hy:300,sx:470,sy:300,sw:5.35,ry:74,Lx:-115,Rx:115,tA:.02},lance={...S,hx:205,hy:500,sx:440,sw:3.5,ry:62,Lx:-95,Rx:95,tA:-.05};
const strong=s=>s||0; // 0 light, 1 medium, 2 heavy
const CH={
 ronin:{name:'THE RŌNIN',kanji:'浪',style:'Balanced',line:'A wave from afar, a rising cut against jumps, a sword counter.',size:1,hp:1120,walk:700,back:560,jump:2380,weapon:'katana',hat:1,saya:1,S:katana,G:{s:165,up:62,bob:22,f:'flipF',b:'flipB'},dive:'Rakuyō',glow:'255,170,214',core:'255,236,246',stars:[3,3,3],
  specials:S=>({
   sp1:s=>blow(S,S,{name:'Kazekiri',rank:4,st:12-s,ac:3,rc:25,r:-90,dmg:0,noHit:1,a:UP,b:{...DOWN,rx:-90},ev:[[13-s,p=>shoot(p,{kind:'wave',v:1500+500*s,dmg:66+8*s,hs:22,bs:16,y:620})]]}),
   sp2:s=>blow(S,S,{name:'Shōryūzan',rank:4,up:1,st:5,ac:13,rc:30+3*s,r:-140,dmg:108+16*s,hs:30,bs:18,launch:-2300,big:1,inv:[0,9+2*s],jump:[5,-1900-180*s,330],a:{...LOWB,ry:230},b:{hx:70,hy:90,sy:285,sw:4.85,ry:-10,tA:.14,rA:.6,...AIRF,rx:-140,Lx:-210,Rx:-60}}),
   sp3:s=>blow(S,S,{name:'Hayate',rank:4,through:1,ghost:1,st:15-s,ac:5,rc:22,r:-1150-150*s,dmg:92+12*s,hs:26,bs:16,kd:1,big:1,a:{rx:0,hx:300,hy:590,sx:520,sw:.9,ry:120,tA:-.2,Lx:-120,Rx:120},b:{hx:-20,hy:400,sx:410,sw:3.6,tA:-.2,ry:100,rA:.6}}),
   sp4:s=>counterStance(S,'Kaeshi',{hx:100,hy:470,sw:3.7,tA:.02,ry:96},124)})},
 shiro:{name:'SHIRO',kanji:'白',style:'Quick draw',line:'Blade in its scabbard, a flash from far away, gone and behind you.',size:.985,hp:950,walk:780,back:640,jump:2450,weapon:'katana',hat:0,saya:1,S:iai,G:{s:205,up:34,bob:10,f:'spinF',b:'flipB'},dive:'Ryūsei',glow:'170,205,255',core:'240,248,255',stars:[2,5,3],t:-1,d:.94,
  specials:S=>({
   sp1:s=>blow(S,S,{name:'Issen',rank:4,flash:1,reach:1500+260*s,st:15+4*s,ac:3,rc:25,r:-160,dmg:84+18*s,hs:26,bs:16,big:1,kd:s===2,w:.4,a:{hx:300,hy:590,sw:.72,ry:128,tA:-.24,hA:.1,Lx:-150,Rx:130},b:{hx:-10,hy:380,sx:420,sw:3.5,tA:-.03,ry:94,rA:.5}}),
   sp2:s=>blow(S,S,{name:'Tsukikage',rank:4,up:1,moon:1,st:6,ac:10,rc:28,r:-120,dmg:52+8*s,multi:2,gap:5,hs:28,bs:16,launch:-2050,big:1,inv:[0,8+2*s],a:{...LOWB,ry:210},b:{hx:90,hy:80,sy:285,sw:5.2,ry:20,tA:.16,rA:.5}}),
   sp3:s=>vanish(S,s),
   sp4:s=>counterStance(S,'Mikiri',{hx:292,hy:606,sw:.655,vis:0,tA:-.2,ry:130},138)})},
 akai:{name:'AKAI ONI',kanji:'鬼',style:'Brute force',line:'A great blade, takes a blow while striking, splits the ground.',size:1.1,hp:1130,walk:560,back:440,jump:2200,weapon:'nodachi',hat:1.16,saya:0,S:shoulder,G:{s:165,up:88,bob:40,roll:.035,heavy:1,f:'leap',b:'leap'},dive:'Tenchū',glow:'255,70,50',core:'255,226,190',stars:[5,1,4],t:2.2,d:1.24,
  specials:S=>({
   sp1:s=>blow(S,S,{name:'Jiwari',rank:4,st:20,ac:3,rc:27,r:-120,dmg:0,noHit:1,a:UPB,b:{hx:20,hy:700,sy:345,sw:2.0,tA:-.28,ry:135,rx:-120},ev:[[21,p=>{quake(p,430,14);shoot(p,{kind:'quake',v:1500+420*s,dmg:86+10*s,hs:26,bs:18,low:1,kd:1,y:120})}]]}),
   sp2:s=>blow(S,S,{name:'Arashi',rank:4,armor:[4,30],st:11,ac:26,rc:24,r:-520-140*s,dmg:46+7*s,multi:3,gap:8,hs:24,bs:14,push:420,big:1,a:SIDE,b:{hx:0,hy:430,sx:420,sw:3.2,tA:-.08,ry:104},k:spin(11,26,-520-140*s)}),
   sp3:s=>blow(S,S,{name:'Iwakudaki',rank:4,over:1,st:27,ac:5,rc:25,r:-300-190*s,dmg:122+10*s,hs:30,bs:20,kd:1,big:1,leap:[8,27,-620],a:{...UPB,...AIRF,ry:0},b:{hx:20,hy:700,sy:345,sw:1.95,tA:-.28,ry:140},ev:[[29,p=>quake(p,520,22)]]}),
   sp4:s=>({...blow(S,S,{name:'Oni-nage',rank:4,st:9-s,ac:3,rc:32,r:-190,dmg:0,noHit:1,a:{hx:330,hy:470,sw:5.4,tA:.05,ry:90},b:{hx:210,hy:360,sw:5.3,tA:-.24,ry:110,rA:.85}}),grab:{range:880,dmg:176+12*s}})})},
 tsuki:{name:'TSUKI',kanji:'月',style:'Long reach',line:'A naginata, a wheel that sweeps waves away, a trap of petals.',size:.97,hp:885,walk:730,back:640,jump:2500,weapon:'naginata',hat:0,mane:1,saya:0,noHilt:1,S:lance,G:{s:150,up:84,bob:30,f:'flipF',b:'spinF'},dive:'Tsukiochi',glow:'140,255,226',core:'238,255,250',stars:[2,3,5],t:.7,d:.92,
  P:{L:{a:{hx:300,hy:470,sw:3.2,tA:.03},b:{rx:-70,hx:50,hy:440,sw:3.17,tA:-.09,ry:80}},M:{a:{hx:230,hy:200,sy:290,sw:4.7,tA:.09,ry:44},b:{rx:-150,Lx:-300,Rx:-50,hx:70,hy:560,sw:2.65,tA:-.14,ry:96}},H:{a:{hx:300,hy:330,sx:500,sw:6.0,tA:.12,ry:70},b:{rx:-240,Lx:-400,Rx:-130,hx:30,hy:430,sx:420,sw:3.0,tA:-.12,ry:98,rA:.5}},cH:{a:{hx:230,hy:640,sw:2.1,ry:255},b:{rx:-90,hx:90,hy:180,sy:290,sw:4.65,ry:10,tA:.1}},cL:{a:{hx:300,hy:500,sw:3.0},b:{rx:-50,hx:40,hy:520,sw:2.98,tA:-.2}},cM:{a:{hx:330,hy:470,sw:4.0},b:{rx:-110,hx:60,hy:540,sw:2.86,tA:-.2,rA:.3}}},
  specials:S=>({
   sp1:s=>blow(S,S,{name:'Hyakuretsu',rank:4,st:9,ac:26,rc:22,r:-150-60*s,dmg:21+2*s,multi:5,gap:5,hs:20,bs:13,push:210,last:{dmg:44,push:1100,hs:28,kd:1},a:{hx:310,hy:470,sw:3.2,tA:.05,ry:80},b:{hx:20,hy:420,sw:3.16,tA:-.12,ry:96},k:jabs(9,-150-60*s)}),
   sp2:s=>blow(S,S,{name:'Tsubame',rank:4,up:1,st:6,ac:16,rc:26,r:-160,dmg:56+7*s,multi:2,gap:7,hs:28,bs:16,launch:-2150,big:1,inv:[0,8+2*s],jump:[6,-2050-140*s,420],a:{hx:180,hy:620,sw:2.0,ry:200},b:{hx:140,hy:300,sw:9.6,...AIRF,ry:-20,rx:-160,Lx:-230,Rx:-80},k:[[14,'l',{sw:6.4,rot:-3.1,fo:1}],[22,'l',{sw:10.5,rot:-6.2832}],[22.1,'l',{rot:0}],[26,'s',{sw:9.8,fo:0}],[40,'s',{sw:9.78}]]}),
   sp3:s=>blow(S,S,{name:'Kazaguruma',rank:4,wheel:1,st:9,ac:27,rc:20,r:-360-150*s,dmg:32+4*s,multi:3,gap:8,hs:22,bs:13,push:380,a:{hx:230,hy:420,sw:3.8,tA:.02,ry:74},b:{hx:150,hy:420,sw:3.5,tA:-.05,ry:80},k:[[36,'l',{...feet(S,-360-150*s),hx:120,hy:420,sw:3.5+TAU*3,tA:-.07,ry:84}],[37,'l',{sw:3.5}]]}),
   sp4:s=>blow(S,S,{name:'Hanafubuki',rank:4,st:15,ac:2,rc:17,r:-20,dmg:0,noHit:1,a:{hx:240,hy:220,sw:4.9,tA:.08,ry:40},b:{rx:-20,hx:170,hy:560,sw:4.75,tA:-.05,ry:90},ev:[[16,p=>trap(p,620+430*s)]]})})}};
const spin=(st,ac,r)=>{const k=[],n=3;for(let i=0;i<n;i++){const t=st+ac*i/n,w=ac/n;k.push([t+w*.18,'l',{hx:-20,hy:400,sx:410,sw:3.6,tA:-.1,ry:102,rA:.4,rx:r*(i+.3)/n}],[t+w*.36,'l',{flip:0}],[t+w*.5,'l',{flip:-1}],[t+w*.7,'l',{flip:0}],[t+w*.86,'l',{flip:1,hx:250,hy:480,sw:2.2,rx:r*(i+.95)/n}])}
 const e=feet({Lx:-110,Rx:110},r);k.push([st+ac,'l',{...e,hx:0,hy:420,sw:3.4}]);for(const q of k)if(q[2].rx!==undefined&&q[2].Lx===undefined)Object.assign(q[2],feet({Lx:-110,Rx:110},q[2].rx));return k};
const jabs=(st,r)=>{const k=[];for(let i=0;i<5;i++)k.push([st+i*5+2,'x',{hx:10,hy:360+i%3*70,sw:3.16-.07*(i%3-1),tA:-.13,...feet({Lx:-95,Rx:95},r*(i+1)/5)}],[st+i*5+4.6,'l',{hx:i<4?240:0,tA:-.02}]);return k};
// waits for a blow to turn it back
const counterStance=(S,name,pose,dmg)=>{const len=44;return{name,rank:4,st:3,ac:0,rc:41,len,noHit:1,counter:[2,25],cdmg:dmg,anim:compile(S,[[3,'x',{vis:1,...pose}],[27,'l',{}],[len,'s',S]],len)}};
// gone, and back behind him, before him or above him
const vanish=(S,s)=>{const len=30;return{name:'Kagerō',rank:4,st:4,ac:0,rc:26,len,noHit:1,inv:[3,17],gone:[5,14],ev:[[5,p=>puffs(p)],[13,p=>{const o=other(p),d=s===0?1:s===1?-1:.35;p.x=cl(o.x+p.f*760*d,-ARENA,ARENA);p.f=o.x>p.x?1:-1;if(s===2){p.y=-760;p.vy=-500;p.vx=0;setSt(p,'air','up')}else p.on=false;puffs(p)}]],anim:compile(S,[[5,'o',{ry:120,tA:-.2}],[14,'l',{}],[len,'s',S]],len)}};
const buildFighter=id=>{const c=CH[id];if(c.mv)return c;const C=crouch(c.S);c.C=C;c.mv=normals(c.S,C,{t:c.t||0,d:c.d||1,P:c.P||{}});c.po=postures(c.S,C);const sp=c.specials(c.S);for(const k in sp)for(let s=0;s<3;s++)c.mv[k+s]=sp[k](s);
 // the super's first blow, which starts the scene if it lands
 c.mv.super=blow(c.S,c.S,{name:'',rank:5,super:1,ghost:1,st:7,ac:9,rc:36,r:-1300,dmg:60,hs:40,bs:24,big:1,inv:[0,12],a:SIDE,b:FLAT});
 // S in the air: the dive
 c.mv.jS=blow(c.S,c.S,{name:c.dive,rank:4,air:1,dive:1,ghost:1,st:9,ac:34,rc:8,dmg:Math.round(80*(c.d||1)),hs:26,bs:15,big:1,kd:1,ev:[[1,p=>{p.vy=Math.min(p.vy*.1,-250);p.vx*=.2}],[9,p=>{p.vy=2700;p.vx=p.f*1750}]],a:{...TUCK,fo:0,...UPB,ry:-20,Ly:-240,Ry:-200},b:{hx:0,hy:600,sy:340,sw:2.3,tA:-.34,ry:0,rx:0,Lx:-40,Ly:-250,Lr:.5,Rx:190,Ry:-60,Rr:1,rA:.9}});
 for(const k in c.mv){const m=c.mv[k];m.key=k;if(!m.noHit)measure(c,m)}return c};
// how far a blow goes, measured on the drawn pose
const measure=(c,m)=>{let far=0;const q={},W=WEAPONS[c.weapon];for(let s=m.st;s<=m.st+m.ac;s++){evalAnim(m.anim,s,q);const b=fkSam(q,0);const e=m.kick?[ap(b.R.F,600,1450),ap(b.L.F,380,1450)]:[ap(b.blade,...W.tip)];for(const v of e)far=Math.max(far,555+q.rx-v[0])}m.reach=Math.max(m.reach||0,far*c.size+(m.kick?60:20))};
