// ── 3. The rain of blades: you are a petal, his cuts cross the whole valley ──
GAMES.lames=(()=>{const LEN=+(/[?&]len=(\d+)/.exec(location.search)||[0,60])[1]; // ?len=15 to test its end
 let C=[],x=0,y=0,t=0,next=0,me=5,inv=0,breath=0,calm=0,tail=[],touch=null,lvl=0,acts=0;
 const far=()=>Math.hypot(vw(),vh())*1.1;
 // a cut through (px,py) at angle a, in `d` seconds
 const cut=(px,py,a,d=0,w=1)=>{const f=far();C.push({x1:px-Math.cos(a)*f,y1:py-Math.sin(a)*f,x2:px+Math.cos(a)*f,y2:py+Math.sin(a)*f,cx:px,cy:py,a,t:-d,w,T:mix(1,.62,t/LEN),hit:false,near:false})};
 const ang=()=>Math.random()*Math.PI;
 const PAT=[()=>cut(x,y,ang()),
  ()=>{const a=ang();cut(x,y,a);cut(x,y,a+Math.PI/2,.16)},
  ()=>{const a=ang(),s=150*ks()+40,o=rnd(-.5,.5)*s;for(let i=-3;i<=3;i++)cut(x-Math.sin(a)*(i*s+o),y+Math.cos(a)*(i*s+o),a)},
  ()=>{const v=Math.random()<.5,n=9,r=Math.random()<.5;for(let i=0;i<n;i++){const k=(r?n-1-i:i)/(n-1);cut(v?vw()*k:vw()/2,v?vh()/2:vh()*k,v?Math.PI/2+.12:.1,i*.11)}},
  ()=>{const cx=vw()*rnd(.35,.65),cy=vh()*rnd(.35,.65),a=ang();for(let i=0;i<5;i++)cut(cx,cy,a+i*Math.PI/5,i*.09)},
  ()=>{const s=105*ks()+34;for(const q of[-1,1]){cut(x+q*s,y,Math.PI/2);cut(x,y+q*s,0)}cut(x,y,Math.PI/4*pick([1,3]),.55)},
  ()=>{for(let i=0;i<4;i++)later(()=>playing()&&cut(x,y,ang()),i*230)}];
 const lost=()=>{me--;inv=1.3;shake=22;stop=.1;SND.flesh();SND.drum();wash('200,0,30',.55);sparkU(x,y,40,600,'255,150,190');if(me<1)finish(false,`Tranché après ${t|0} secondes sur ${LEN}.`,1800)};
 const focus=()=>{if(breath>=1&&calm<=0){breath=0;calm=2.6;SND.bell();wash('200,220,255',.3);C=C.filter(c=>c.t>c.T)}};
 return{k:'雨',title:'La pluie de lames',short:'Tu es un pétale : évite ses coupes pendant une minute.',how:'Tu es le pétale lumineux. Il suit ta souris ; au doigt, glisse n\'importe où. Les lignes rouges préviennent, puis la lame passe. Frôle les coupes pour remplir ton souffle, et <b>clique</b> (ou touche avec un deuxième doigt) quand il est plein : le temps ralentit. Tiens 60 secondes.',
 enter(){zoom=0;night=1;document.body.className='rain';C=[];x=vw()*.45;y=vh()*.6;t=0;next=1.2;me=5;inv=0;breath=0;calm=0;tail=[];lvl=0;acts=0},start(){document.body.classList.add('hush');play('draw');say('« Danse. »')},
 down(a,b,e){if(e.pointerType==='mouse'){focus();return}if(touch===null)touch=[e.pointerId,a,b];else if(touch[0]!==e.pointerId)focus()},up(e){if(touch&&touch[0]===e.pointerId)touch=null},
 move(a,b,e){if(e.pointerType==='mouse'){x=a;y=b}else if(touch&&touch[0]===e.pointerId){x=cl(x+(a-touch[1])*1.35,8,vw()-8);y=cl(y+(b-touch[2])*1.35,8,vh()-8);touch[1]=a;touch[2]=b}},key(c,d){if(d&&c==='Space')focus()},
 state:()=>({t,me,breath,cuts:C.filter(c=>c.t>0&&c.t<c.T+.14).map(c=>[c.cx,c.cy,c.a,c.T-c.t]),x,y}),
 frame(dt){const k=ks();calm-=dt;slow=calm>0?.4:1;const d=dt*(calm>0?.38:1)*(stop>0?.1:1);
  if(!done&&dt){t+=d;next-=d;inv-=dt;const l=Math.min(3,t/15|0);if(l>lvl){lvl=l;say(['','« Plus vite. »','« Tu tiens encore. »','« Dernière danse. »'][l]);SND.drum()}
   if(next<=0){const n=Math.min(PAT.length,2+(t/6|0)),i=Math.random()*n|0;PAT[i]();next=mix(1.35,.72,t/LEN)+(i===3?.5:0);if(!A||A==='ready'||AT>1.4){play(pick(['iai','combo','dash']),.5)}}
   if(t>=LEN){C=[];wash('255,255,255',.8);SND.bell();document.body.classList.remove('hush');finish(true,`Une minute sous sa lame, ${me} pétale${me>1?'s':''} sur 5. Il s'incline.`,2600);play('sheathe');later(()=>play('bow'),1500)}}
  for(let i=C.length;i--;){const c=C[i],was=c.t;c.t+=d;const on=c.t-c.T;if(on>.45){C.splice(i,1);continue}if(c.t<0)continue;
   if(on<0){const p=c.t/c.T,a=.4+.6*p;u.lineCap='butt';u.strokeStyle=`rgba(255,40,70,${.13*p})`;u.lineWidth=34*k;u.beginPath();u.moveTo(c.x1,c.y1);u.lineTo(c.x2,c.y2);u.stroke();u.strokeStyle=`rgba(255,70,95,${a})`;u.lineWidth=2+2*p;u.stroke()}
   else{if(was<c.T){SND.swish(.7);shake=Math.max(shake,5)}const q=on/.45,e=cl(on/.05);crescent(mix(c.x1,c.x2,.02),mix(c.y1,c.y2,.02),mix(c.x1,c.x2,.02+.96*e),mix(c.y1,c.y2,.02+.96*e),0,20*k*(1-q),'rgba(255,255,255,1)','rgba(255,130,190,.45)',1-q*q);
    if(on<.14&&!done){const off=Math.abs((x-c.cx)*Math.sin(c.a)-(y-c.cy)*Math.cos(c.a));if(off<8*k+7&&inv<=0)lost();else if(off<60*k+16&&!c.near&&inv<=0){c.near=true;if(breath<1){breath=Math.min(1,breath+.1);if(breath>=1){say('Souffle plein : clique !',1500);SND.bell()}}sparkU(x,y,6,200,'200,230,255')}}}}
  tail.unshift([x,y]);tail.length=Math.min(tail.length,9);
  if(me>0){for(let i=tail.length-1;i>0;i--){u.globalAlpha=.28*(1-i/9);pet5(tail[i][0],tail[i][1]+i,15*k+5,.5-i*.12,'#ffb3d0')}u.globalAlpha=inv>0&&(inv*12|0)%2?.35:1;const r=70*k+20,g=u.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,calm>0?'rgba(190,220,255,.8)':'rgba(255,225,238,.75)');g.addColorStop(1,'rgba(255,143,192,0)');u.fillStyle=g;u.fillRect(x-r,y-r,2*r,2*r);pet5(x,y,14*k+6,.5,'#fff3f8');u.globalAlpha=1}
  life(me);const w=Math.min(420,vw()*.42);bar(vw()/2-w/2,26,w,6,t/LEN,'#ffd9e6');bar(110,vh()-44,Math.min(170,vw()*.3),7,breath,breath>=1?'#bfe0ff':'#7fa6d8');label('Souffle',110,vh()-54,'left',14)}}})();
