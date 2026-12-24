// The rules checked through the real keys, frame by frame (run in the open page: await fetch('rules.js').then(r=>r.text()).then(eval))
(()=>{let T=90;const out=[],ko=[],K={L:'KeyX',M:'KeyC',H:'KeyV',K:'KeyZ',S:'KeyS',P:'KeyD',T:'KeyF',U:'KeyE',D:'Space',l:'ArrowLeft',r:'ArrowRight',u:'ArrowUp',d:'ArrowDown'};
 const step=n=>{for(let i=0;i<n;i++)FIGHT.draw(T+=1/60)},ev=(k,on)=>document.body.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code:K[k],bubbles:true})),dn=k=>ev(k,1),up=k=>ev(k,0),tap=(k,n=2)=>{dn(k);step(n);up(k)};
 const me=()=>FIGHT.me,him=()=>FIGHT.him,S=()=>DUEL();
 // a fresh round, him standing still unless told; D: the distance
 const go=(a,D=650,b='ronin')=>{for(const k in K)up(k);window.BOT2=()=>({dir:0});FIGHT.start(a,b,0);step(120);me().x=-D/2;him().x=D/2;step(4)};
 const ok=(n,c,x='')=>{(c?out:ko).push(n+(x!==''?' ['+x+']':''))};
 const strike=(id)=>{let d=0;window.BOT2=()=>d++?{dir:0}:{dir:0,down:id[0]==='c',cmd:{id:id.replace('c','')}}};
 const each=['ronin','shiro','akai','tsuki'].filter((a,i)=>window.PART===undefined||window.PART===(i>>1));
 for(const a of each){go(a);let best=0;const run=n=>{for(let i=0;i<n;i++){step(1);best=Math.max(best,me().combo)}};
  const seq=(...q)=>{for(const k of q){for(let i=0;i<70&&!(me().touched&&me().mv);i++)run(1);if(typeof k==='function')k();else{dn(k);run(2);up(k)}run(3)}};
  me().ki=300;tap('L');run(4);seq('M','H','S','U');run(260);ok(a+' léger-moyen-fort-technique-ultime',best>=4,best+' coups, vie '+Math.round(him().hp));
  go(a);best=0;dn('d');step(2);dn('H');run(2);up('H');up('d');for(let i=0;i<60&&!me().touched;i++)run(1);dn('u');run(3);up('u');for(let i=0;i<40&&me().st!=='air';i++)run(1);for(const k of'LMH'){dn(k);run(12);up(k)}run(60);ok(a+' lancé puis aérien',best>=4,best+' coups');
  go(a);const y0=[];dn('u');step(3);up('u');for(let i=0;i<60;i++){step(1);y0.push(-me().y)}ok(a+' saut',Math.max(...y0)>950,Math.round(Math.max(...y0)));go(a,1500);dn('u');step(3);up('u');step(16);tap('S');const dv=me().mv&&me().mv.key,h0=him().hp;ok(a+' technique en l’air',dv==='jS',dv);step(120);ok(a+' retombe sur ses pieds',me().y===0&&me().st==='idle',me().st)
  go(a,1000);dn('H');step(3);dn('S');step(2);let got='';for(let i=0;i<50;i++){step(1);if(me().mv&&me().mv.key.startsWith('sp'))got=me().mv.key}up('S');up('H');ok(a+' S avec V encore enfoncé',got.startsWith('sp1'),got);
  for(const s of['sp1','sp2','sp3','sp4']){go(a,900);const h=me().max;me().ki=0;if(s!=='sp1')dn(s==='sp2'?'d':s==='sp3'?'r':'l');step(1);dn('S');step(2);up('S');for(const k of'dlr')up(k);const m=me().mv&&me().mv.key;step(150);ok(a+' '+s,m&&m.startsWith(s),me().st+' '+Math.round(him().max-him().hp))}}
 if(window.PART!==undefined&&window.PART<2){window.BOT2=null;return JSON.stringify({KO:ko,ok:out,ER:window.ER})}
 {go('ronin',3000);dn('r');step(3);up('r');step(3);dn('r');step(24);const r=me().st,x=me().x;step(20);const v=(me().x-x)*3;up('r');step(3);const k=me().st;step(30);ok('course puis freinage',r==='run'&&k==='skid'&&me().st==='idle',r+' '+Math.round(v)+'/s '+k)}
 {go('ronin',700);dn('u');dn('r');step(3);up('u');step(80);up('r');step(20);ok('salto par-dessus lui',me().x>him().x&&me().f<0,Math.round(me().x-him().x)+' '+me().f)}
 {go('ronin');me().ki=0;tap('U');step(5);ok('ultime sans barre : le jeu le dit',document.querySelector('.l .word').textContent.includes('2 bars'))}
 const mot=(name,ks,want)=>{go('ronin',1500);for(const st of ks){for(const k of'lrud')up(k);for(const k of st)dn(k);step(3)}dn('M');step(2);up('M');for(const k of'lrud')up(k);const m=me().mv&&me().mv.key;ok('motif '+name,m&&m.startsWith(want),m)};
 mot('236',['d','dr','r'],'sp1');mot('623',['r','d','dr'],'sp2');mot('214',['d','dl','l'],'sp3');mot('22',['d','','d'],'sp4');me().ki=300;
 const def=(name,id,keys,test,D=620)=>{go('ronin',D);const h=me().hp;for(const k of keys)dn(k);step(4);strike(id);step(70);ok(name,test(h-me().hp),Math.round(h-me().hp));for(const k in K)up(k)};
 def('garde debout contre moyen','M',['l'],d=>d===0);def('garde accroupie contre balayage','cK',['l','d'],d=>d===0);def('garde debout contre balayage : touché','cK',['l'],d=>d>0,480);def('sans garde : touché','M',[],d=>d>0);
 {go('ronin');const h=me().hp;strike('cK');step(1);dn('u');step(3);up('u');step(60);ok('saut au-dessus du balayage',me().hp===h,Math.round(h-me().hp))}
 for(const w of[2,8,14]){go('ronin');const h=me().hp;strike('H');step(1);const m=him().mv;let i=0;while(him().mv&&him().s<him().mv.st-w&&i++<60)step(1);dn('P');step(2);up('P');step(14);ok('parade '+w+' images avant',w<12?me().hp===h:true,me().po+' contre '+him().po+' ki '+Math.round(me().ki))}
 {go('ronin',560);tap('T');step(80);ok('projection',him().hp<him().max,Math.round(him().max-him().hp))}
 {go('ronin',560);strike('throw');window.BOT2=()=>({dir:0});let d=0;window.BOT2=()=>d++?{dir:0}:{dir:0,cmd:{id:'throw'}};step(3);tap('T');step(40);ok('dégagement',me().hp===me().max)}
 {go('ronin');me().ki=300;tap('H');for(let i=0;i<40&&!me().touched;i++)step(1);step(12);dn('r');step(1);tap('D');up('r');step(3);ok('rupture',me().ki<240,me().st+' ki '+Math.round(me().ki))}
 for(const D of[600,900,1200]){go('ronin',D);const h=him().hp;dn('r');step(1);dn('S');step(2);up('S');up('r');step(60);ok('Hayate touche à '+D,him().hp<h,Math.round(h-him().hp))}
 {let through=0;for(const hz of[60,75,90,144,165,240])for(const D of[560,650,800])for(const n of['sp31','sp32','sp33']){go('ronin',D,'ronin');const h=him().hp;const mv=me().c.mv[n];if(!mv)continue;window.BOT2=()=>({dir:him().f*-1});const V=me().c.mv.sp31;me().c.mv.sp31=mv;dn('r');dn('S');FIGHT.tickAt(1/hz,T+=1/hz);up('S');up('r');for(let i=0;i<hz;i++)FIGHT.tickAt(1/hz,T+=1/hz);me().c.mv.sp31=V;if(h-him().hp>40)through++}window.BOT2=null;ok('la garde tient contre Hayate de 60 à 240 Hz',through===0,through)}
 {go('ronin',500);let best=0;dn('r');for(let i=0;i<30;i++){dn(i%2?'K':'M');step(5);up(i%2?'K':'M');step(4);best=Math.max(best,me().combo)}up('r');ok('moyen et pied ne bouclent pas',best<6,best)}
 {go('shiro',900);let hid=0;dn('r');step(3);up('r');step(2);dn('d');step(3);dn('l');step(3);up('d');step(1);dn('H');step(2);up('H');up('l');const got=me().mv&&me().mv.key;step(20);for(let i=0;i<120;i++){step(1);if(!me().on)hid++}ok('Kagerō lourd : il réapparaît',hid<10,got+' '+hid)}
 for(const n of[1,6,12]){go('ronin');him().hp=1;me().wins=1;dn('M');step(2);up('M');for(let i=0;i<40&&S().phase==='fight';i++)step(1);step(n);tap('S');let sc=0;for(let i=0;i<90;i++){step(1);if(S().scene==='finish')sc=1}ok('coup final demandé '+n+' images après',sc===1,S().phase)}
 {go('tsuki',500);him().hp=1;me().wins=1;dn('r');step(1);dn('S');step(2);up('S');up('r');for(let i=0;i<60&&S().phase==='fight';i++)step(1);step(40);ok('coups multiples : le perdant attend le coup final',S().phase==='finish',S().phase)}
 {go('akai');him().hp=1;me().wins=1;tap('M');step(120);const p=S().phase;tap('S');step(20);const sc=S().scene;step(420);ok('coup final',p==='finish'&&sc==='finish'&&S().phase==='over',p+' '+sc+' '+S().phase)}
 window.BOT2=null;for(const k in K)up(k);return JSON.stringify({KO:ko,ok:out,ER:window.ER},null,0)})()
