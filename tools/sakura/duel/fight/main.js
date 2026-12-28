// ── The game around the rules: inputs, what is on the screen, picking a fighter, the picture ──
GAMES.profil=(()=>{
 const H_=(tag,cls,html,at)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!==undefined)e.innerHTML=html;if(at)at.append(e);return e};
 const root=H_('div');root.id='fight';root.hidden=true;document.body.append(root);
 // ── the bars ──
 const hud=H_('div','hud','',root),side=(cls)=>{const b=H_('div','fs '+cls,'<b></b><div class="hp"><i class="lag"></i><i class="now"></i></div><div class="gd"><i></i></div><div class="wins"><s></s><s></s></div><div class="ki"><u><i></i></u><u><i></i></u><u><i></i></u></div><div class="combo"></div><div class="word"></div><div class="mvn"></div>',hud),q=s=>b.querySelector(s);return{b,name:q('b'),lag:q('.lag'),now:q('.now'),gd:q('.gd i'),wins:b.querySelectorAll('.wins s'),ki:b.querySelectorAll('.ki i'),kiB:q('.ki'),combo:q('.combo'),word:q('.word'),mvn:q('.mvn'),v:{},show:1}};
 const LS=side('l'),RS=side('r'),clock=H_('div','clock','90',hud),big=H_('div','bigw','',root),fin=H_('div','fin','',root),of=p=>p===me?LS:RS;
 const pop=(e,html,ms)=>{e.innerHTML=html;e.classList.remove('go');void e.offsetWidth;e.classList.add('go');clearTimeout(e.t_);if(ms)e.t_=setTimeout(()=>e.classList.remove('go'),ms)};
 const bar_=(s,k,e,v)=>{v=Math.round(v*500)/500;if(s.v[k]!==v){s.v[k]=v;e.style.transform=`scaleX(${v})`}};
 window.UI={word(p,s,cls=''){of(p).word.className='word '+cls;pop(of(p).word,s,900)},move(p,s){pop(of(p).mvn,s,1000)},super(p){pop(of(p).mvn,p.c.superName,1700)},
  combo(p){if(p.combo>1)pop(of(p).combo,`<b>${p.combo}</b> hits<small>${p.comboDmg}</small>`,1500)},comboEnd(p){if(p.combo>=4){const n=p.combo;UI.word(p,n>12?'Legendary':n>8?'Masterful':n>5?'Superb':'Nice','good')}},
  marks(){for(const p of[me,him])of(p).wins.forEach((e,i)=>e.className=i<p.wins?'on':'')},finish(p){fin.hidden=false;pop(fin,p===me?`Finish him<small>${touch?'Skill':kb('S')}</small>`:'On your knees…',3400)},koName(){fin.hidden=true;fin.classList.remove('go')}};
 // ── inputs: keyboard, touch, gamepad ──
 const touch=matchMedia('(pointer:coarse)').matches,held={},hist=[];let inT=0,press=[],lastTap={d:0,t:-9},stick=null,gpOld={},paused=false,opened=false;
 // his keys and his gamepad's buttons, by what they do: chosen in the menu (keysPanel), kept as `duel-keys`
 const ACTS={left:'Left',right:'Right',up:'Jump',down:'Crouch',D:'Dash and dodge',L:'Light',M:'Medium',H:'Heavy',K:'Kick',S:'Skill',P:'Parry',T:'Throw',U:'Super',pause:'Pause'};
 const KEYS0={left:'ArrowLeft',right:'ArrowRight',up:'ArrowUp',down:'ArrowDown',D:'Space',L:'KeyX',M:'KeyC',H:'KeyV',K:'KeyZ',S:'KeyS',P:'KeyD',T:'KeyF',U:'KeyE',pause:'KeyP'},PADS0={D:6,L:2,M:3,H:1,K:0,S:7,P:5,T:4,U:8,pause:9};
 let mineK={...KEYS0},mineP={...PADS0},KEYS={},lay=null;
 const setKeys=()=>{KEYS={};for(const a in mineK)KEYS[mineK[a]]=a};
 try{const s=JSON.parse(localStorage.getItem('duel-keys')||'{}'),take=(to,from,ok)=>{const v=Object.keys(to).map(a=>from&&ok(from[a])?from[a]:to[a]);if(new Set(v).size===v.length)Object.keys(to).forEach((a,i)=>to[a]=v[i])};take(mineK,s.k,v=>typeof v==='string'&&v);take(mineP,s.p,v=>v>=0&&v<17)}catch(e){}setKeys();
 const saveKeys=()=>{setKeys();tipsF=0;for(const k in held)held[k]=false;try{localStorage.setItem('duel-keys',JSON.stringify({k:mineK,p:mineP}))}catch(e){}};
 // what is written on a key: the keyboard says it itself, or (Firefox, Safari) the letters of a French one
 if(navigator.keyboard&&navigator.keyboard.getLayoutMap)navigator.keyboard.getLayoutMap().then(m=>{lay=m;tipsF=0}).catch(()=>{});
 const AZ={KeyZ:'W',KeyW:'Z',KeyQ:'A',KeyA:'Q',Semicolon:'M',KeyM:','},NAMES={Space:'Space',ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓',ShiftLeft:'Shift',ShiftRight:'Right Shift',CapsLock:'Caps Lock',NumpadEnter:'Num Enter',NumpadAdd:'Num +',NumpadSubtract:'Num -',NumpadMultiply:'Num *',NumpadDivide:'Num /',NumpadDecimal:'Num .'},PADN=['A','B','X','Y','LB','RB','LT','RT','Back','Start','Left stick','Right stick','↑','↓','←','→','Home'];
 const keyName=c=>{const m=!NAMES[c]&&lay&&lay.get(c);return m?m.toUpperCase():NAMES[c]||!lay&&AZ[c]||c.replace(/^(Key|Digit)/,'').replace(/^Numpad/,'Num ')};
 const kb=a=>touch?{L:'Light',M:'Medium',H:'Heavy',K:'Kick',S:'Skill',P:'Parry',T:'Throw',U:'Super',D:'Dash'}[a]:keyName(mineK[a]);
 const onKey=(a,on)=>{if(on&&!held[a]&&!paused)press.push(a);held[a]=on};
 const dirs=()=>{const x=(held.right?1:0)-(held.left?1:0);return{x,down:!!held.down,up:!!held.up}};
 const had=(seq,w)=>{let i=seq.length-1,t=inT;for(let j=hist.length-1;j>=0&&i>=0;j--){if(t-hist[j].t>w&&hist[j].e&&t-hist[j].e>w)return false;if(hist[j].n===seq[i])i--}return i<0};
 const read=()=>{const p=me,{x,down,up}=dirs(),n=5+x*p.f+(up?3:down?-3:0),l=hist[hist.length-1];if(!l||l.n!==n){if(l)l.e=inT;hist.push({n,t:inT});if(hist.length>24)hist.shift();
   if(n===6||n===4){if(lastTap.d===n&&inT-lastTap.t<.24){press.push(n===6?'fd':'bd');lastTap.d=0}else lastTap={d:n,t:inT}}
   if(up&&!(l&&l.n>6))press.push('J')}
  const c={dir:x,down,parry:held.P};for(const a of press){let m=null;
   if(a==='J')m={id:'jump',dir:x};else if(a==='fd')m={id:'dash'};else if(a==='bd')m={id:'bdash'};else if(a==='D')m={id:x===p.f||p.st==='move'?'dash':'bdash'};else if(a==='P')m={id:'parry'};else if(a==='T')m={id:'throw'};else if(a==='U')m={id:'super'};
   else if(a==='S')m={id:down?x===p.f&&p.c.mv.sp50?'sp5':'sp2':x===p.f?'sp3':x===-p.f?'sp4':'sp1',s:1,k:1};
   else if('LMHK'.includes(a)){const s={L:0,M:1,H:2}[a];if(s!==undefined&&p.y===0){const cur=n;if(had([2,6,2,6],.75))m={id:'super'};else if(cur!==6&&had([6,2,3],.42))m={id:'sp2',s};else if(had([2,3,6],.36))m={id:'sp1',s};else if(had([2,1,4],.36))m={id:'sp3',s};else if(down&&had([2,5,2],.36))m={id:'sp4',s};if(m)hist.length=0}if(!m)m={id:a}}
   if(m)c.cmd=m}
  press.length=0;return c};
 const gamepad=()=>navigator.getGamepads&&[...navigator.getGamepads()].find(q=>q&&q.connected);
 const pollPad=()=>{const g=gamepad();if(!g)return;const b=i=>g.buttons[i]&&g.buttons[i].pressed,x=g.axes[0]||0,y=g.axes[1]||0,s={left:b(14)||x<-.5,right:b(15)||x>.5,up:b(12)||y<-.6,down:b(13)||y>.5,};for(const a in mineP)s[a]=b(mineP[a]);for(const k in s)if(s[k]!==!!gpOld[k]){gpOld[k]=s[k];if(k==='pause'){if(s[k])pause()}else onKey(k,s[k])}};
 // the touch controls: a stick on the left, eight buttons on the right
 const pad=H_('div','pad','<div class="stick"><i></i></div><div class="keys"><button data-a="P">Parry</button><button data-a="S">Skill</button><button data-a="U">Super</button><button data-a="T">Throw</button><button data-a="L">Light</button><button data-a="M">Medium</button><button data-a="H">Heavy</button><button data-a="K">Kick</button></div>',root),sk=pad.querySelector('.stick'),knob=sk.firstChild;
 const steer=e=>{const r=sk.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/(r.width/2),y=(e.clientY-r.top-r.height/2)/(r.height/2),l=Math.max(1,Math.hypot(x,y));knob.style.transform=`translate(${x/l*34}px,${y/l*34}px)`;const m=Math.hypot(x,y)>.28,a=Math.atan2(y,x);onKey('left',m&&Math.abs(a)>1.97);onKey('right',m&&Math.abs(a)<1.17);onKey('down',m&&a>.42&&a<2.72);onKey('up',m&&a<-.85&&a>-2.29)};
 sk.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();stick=e.pointerId;try{sk.setPointerCapture(stick)}catch(x){}audio();steer(e)});sk.addEventListener('pointermove',e=>{if(e.pointerId===stick)steer(e)});for(const n of['pointerup','pointercancel'])sk.addEventListener(n,()=>{stick=null;knob.style.transform='';for(const k of['left','right','up','down'])onKey(k,false)});
 pad.querySelectorAll('button').forEach(b=>{const a=b.dataset.a;b.addEventListener('pointerdown',e=>{e.preventDefault();audio();b.classList.add('on');onKey(a,true)});for(const n of['pointerup','pointercancel','pointerleave'])b.addEventListener(n,()=>{b.classList.remove('on');onKey(a,false)})});
 addEventListener('blur',()=>{for(const k in held)held[k]=false;if(opened&&phase==='fight')pause(true)});
 // ── picking ──
 const IDS=Object.keys(SHEETS),pickE=H_('div','pick','',root),panel=H_('div','panel','',root);let mine='ronin',foe=IDS[1]||IDS[0],turn=0,ladder=[],ports={};
 const portrait=(id)=>{const c=mk(300,260),g=c.getContext('2d'),I=IMGS[id],D=SHEETS[id][SIDE0],R=RIGS[id][SIDE0],k=I.width/D.size[0],Z=.62*(CH[id].face||1),alt={};for(const w of Object.values(R.swaps||{}))Object.values(w).forEach((n,i)=>{if(i)alt[n]=1});g.scale(Z,Z);g.translate(150/Z-R.joints.neck[0],93/Z-R.joints.neck[1]+(CH[id].faceY||0));for(const n of R.order.sheathed||Object.values(R.order)[0]){const r=D.places[n];if(r&&!alt[n]&&/^(BELLY|CHEST|HEAD|HAT|S1|N1|S2|N2)$/.test(R.pieces[n]&&(R.pieces[n].b||R.chains[R.pieces[n].chain].on)))g.drawImage(I,r[0]*k,r[1]*k,r[2]*k,r[3]*k,...r.slice(4))}return c};
 // while training: what each key does, lit as it comes out
 const tips=H_('div','tips','',root);let tipsF=0,tipsK='';
 const TIPS=()=>{const f=me.f>0?['→','←']:['←','→'],V=me.c.mv,s=kb('S');return[['sp1',s,V.sp10.name],['sp2','↓ + '+s,V.sp20.name],['sp3',f[0]+' + '+s,V.sp30.name],['sp4',f[1]+' + '+s,V.sp40.name],...(V.sp50?[['sp5','↓'+f[0]+' + '+s,V.sp50.name]]:[]),['jS','↑ then '+s,V.jS.name],['super',kb('U'),'Super']]};
 const showTips=()=>{tips.hidden=mode!=='train'||phase==='pick'||phase==='off';if(tips.hidden)return;if(tipsF!==me.f){tipsF=me.f;tipsK='';tips.innerHTML=TIPS().map(([k,c,n])=>`<span data-k="${k}"><kbd>${c}</kbd>${n}</span>`).join('')}const k=me.st==='move'&&me.mv?me.mv.key.replace(/^(sp\d)\d$/,'$1'):'';if(k!==tipsK){tipsK=k;for(const e of tips.children)e.className=e.dataset.k===k?'on':''}};
 const stars=C=>['Strength','Speed','Reach'].map((n,i)=>`<span>${n}<em>${'●'.repeat(C.stars[i])}<i>${'●'.repeat(5-C.stars[i])}</i></em></span>`).join('');
 const showPick=()=>{pickE.hidden=false;pickE.innerHTML='';hud.hidden=true;pad.hidden=true;fin.hidden=true;panel.hidden=true;H_('h2','',turn?'Against whom?':'Choose your fighter',pickE);const row=H_('div','cards','',pickE);
  for(const id of IDS){const C=CH[id],b=H_('button','card'+((turn?foe:mine)===id?' sel':''),'',row);b.append(IMGS[id]?ports[id]||(ports[id]=portrait(id)):mk(300,260));if(!looks[id])b.disabled=true;H_('b','',C.name,b);H_('span','',C.style,b);b.onclick=()=>{audio();SND.swish(.6);if(turn)foe=id;else{mine=id;if(foe===id)foe=IDS[(IDS.indexOf(id)+1)%IDS.length]}pose2(turn);showPick()}}
  const C=CH[turn?foe:mine];H_('div','about',`<p>${C.line}</p><div class="st">${stars(C)}</div>`,pickE);const a=H_('div','acts','',pickE),bt=(s,f,cls)=>{const b=H_('button',cls||'',s,a);b.onclick=()=>{audio();f()};return b};
  if(!turn){bt('Choose the opponent',()=>{turn=1;pose2(1);showPick()},'main');bt('Face them all',async()=>{await rest;mode='tour';ladder=IDS.filter(i=>i!==mine);foe=ladder.shift();begin4()});bt('Train',()=>{mode='train';begin4()});bt('Moves',()=>moves(mine,showPick));if(!touch||gamepad())bt('Keys',()=>keysPanel(showPick));if(ART.length)bt(art?'Look: each his own':'Look: one film',()=>{setArt(art?0:1);showPick()})}
  else{['Easy','Normal','Hard'].forEach((n,i)=>bt(n,()=>{level=i;b2()},level===i?'lv on':'lv'));const b2=()=>showPick();bt('Fight',()=>{mode='vs';begin4()},'main');bt('Back',()=>{turn=0;showPick()})}};
 const pose2=(t)=>{round=1;me=makeFighter(mine,-560,1);him=makeFighter(foe,560,-1);const p=t?him:me;setSt(p,'win','intro',1);phase='pick';kanji(p.c.kanji,'rgb('+p.c.glow+')',420)};
 const NUM={sp1:'↓ ↘ → + blow',sp2:'→ ↓ ↘ + blow',sp3:'↓ ↙ ← + blow',sp4:'↓ ↓ + blow',sp5:'heavy, then heavy again'},SH={sp1:'',sp2:'↓ ',sp3:'→ ',sp4:'← ',sp5:'↓ → '};
 const moves=(id,back)=>{const C=buildFighter(id),k=kb;panel.hidden=false;const sp=['sp1','sp2','sp3','sp4','sp5'].filter(s=>C.mv[s+'1']).map(s=>`<tr><td>${C.mv[s+'1'].name}</td><td>${NUM[s]}</td><td><kbd>${SH[s]}${k('S')}</kbd></td></tr>`).join('');
  panel.innerHTML=`<div><h2>${C.name}</h2><table><tr><th>Skill</th><th>The old way</th><th>Shortcut</th></tr>${sp}<tr><td>${C.mv.jS.name}</td><td>in the air, skill</td><td><kbd>↑ then ${k('S')}</kbd></td></tr><tr><td>Super (2 bars)</td><td>↓ → ↓ → + blow</td><td><kbd>${k('U')}</kbd></td></tr></table>
  <h3>The basics</h3><ul><li><kbd>${k('L')}</kbd> light, <kbd>${k('M')}</kbd> medium, <kbd>${k('H')}</kbd> heavy, <kbd>${k('K')}</kbd> kick. They change when crouching (↓) and in the air (↑).</li><li><b>Crouch</b> (↓): high blows and high shots go over your head. Strike back at once, it hits harder. Low blows, throws and <b>→ + heavy</b> still reach you.</li><li><b>Guard</b>: hold back. As long as you step back you are behind your guard. Crouch against low blows, or it wears out twice as fast; stand against jumps and <b>→ + heavy</b>.</li><li><b>Perfect dodge</b>: ${touch?'the stick twice backwards':'<kbd>Space</kbd>, or back twice,'} at the very last moment before a blow. Time slows for him: strike, and a whole flurry is yours.</li><li><kbd>${k('P')}</kbd> parry: right before the impact it is perfect, and leaves him open.</li><li><kbd>${k('T')}</kbd> throw, against one who guards everything. The same key escapes it.</li><li>${touch?'The stick twice':'<kbd>Space</kbd> or the arrow twice'} : dash. Hold the arrow and he runs.</li></ul>
  <h3>Combos</h3><ul><li>light → medium → heavy → skill → super</li><li><kbd>${k('S')}</kbd> twice: the skill at its strongest (1 bar), with its own scene if it lands</li><li>When a ring closes on the opponent, strike as it meets the circle: that blow hurts more</li><li>↓ heavy sends him up, then ↑ and light, medium, heavy</li><li>Dash forward during a blow that lands: <b>Break</b> (1 bar), the combo goes on</li><li>Parry while guarding: <b>Guard counter</b> (1 bar)</li></ul></div>`;
  const b=H_('button','main','Close',panel.firstChild);b.onclick=()=>{panel.hidden=true;back()}};
 // ── his own keys: a click on one, then the new one. A key already taken changes places with it ──
 let waitK=null;
 const keysPanel=back=>{panel.hidden=false;const g=gamepad();let poll=0,note=touch?'':'Click a key, then press the new one.';
  const stop=()=>{clearInterval(poll);waitK=null},end=()=>{stop();panel.hidden=true;back()},put=(M,a,v,name)=>{const o=Object.keys(M).find(k=>M[k]===v),was=M[a];if(o&&o!==a)M[o]=was;M[a]=v;stop();saveKeys();note=o&&o!==a?`${name(v)} is now ${short(a)}, and ${short(o)} is on ${name(was)}.`:`${name(v)} is now ${short(a)}.`;show(a,M===mineP)};
  const short=a=>a==='D'?'Dash':ACTS[a];
  const wait=(a,isPad,b)=>{stop();show();b=panel.querySelector(`[data-k="${isPad?'p':'k'}${a}"]`);b.textContent=isPad?'Press a button…':'Press a key…';b.className='on';b.focus();
   waitK={cancel(){stop();show(a,isPad)},key(c){if(isPad||/^(Meta|Control|Alt|F\d|Tab|OS|ContextMenu)/.test(c)||!c){waitK.cancel();return}put(mineK,a,c,keyName)}};
   if(isPad){const q=gamepad(),old=q?q.buttons.map(x=>x.pressed):[];poll=setInterval(()=>{const n=gamepad();if(!n)return;for(let i=0;i<Math.min(12,n.buttons.length);i++){if(n.buttons[i].pressed&&!old[i]){gpOld[Object.keys(mineP).find(k=>mineP[k]===i)]=true;put(mineP,a,i,v=>PADN[v]);return}old[i]=n.buttons[i].pressed}},30)}};
  const show=(at,atPad)=>{const row=a=>`<tr><td>${ACTS[a]}${a==='pause'?' <small>(Esc too)</small>':''}</td><td><button type="button" data-k="k${a}">${keyName(mineK[a])}</button></td>${g?`<td>${mineP[a]===undefined?'':`<button type="button" data-k="p${a}">${PADN[mineP[a]]}</button>`}</td>`:''}</tr>`,A=Object.keys(ACTS),tb=L=>`<table><tr><th></th><th>Keyboard</th>${g?'<th>Gamepad</th>':''}</tr>${L.map(row).join('')}</table>`;
   panel.innerHTML=`<div class="keyset"><h2>Your keys</h2><p role="status">${note}</p><div class="two">${tb(A.slice(0,5).concat('pause'))}${tb(A.slice(5,-1))}</div></div>`;const box=panel.firstChild;
   box.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>wait(b.dataset.k.slice(1),b.dataset.k[0]==='p'));const c=H_('button','main','Close',box),r=H_('button','','Back to the first ones',box);c.onclick=end;r.onclick=()=>{mineK={...KEYS0};mineP={...PADS0};saveKeys();note='The first keys are back.';show()};if(at){const b=box.querySelector(`[data-k="${atPad?'p':'k'}${at}"]`);if(b)b.focus()}};
  show()};
 const menu4=(title,txt,btns)=>{panel.hidden=false;panel.innerHTML=`<div class="small"><h2>${title}</h2><p>${txt}</p></div>`;btns.forEach(([t,f],i)=>{const b=H_('button',i?'':'main',t,panel.firstChild);b.onclick=()=>{audio();panel.hidden=true;f()}})};
 const pause=(on)=>{if(phase==='pick'||phase==='over'||phase==='off')return;if(paused&&!on){paused=false;panel.hidden=true;return}if(paused)return;paused=true;menu4('Pause',`${me.c.name} against ${him.c.name}`,[['Resume',()=>{paused=false}],...(mode==='train'?[['The opponent '+DRILLS[drill],()=>{drill=(drill+1)%3;paused=false;pause()}]]:[]),['Moves',()=>moves(me.id,()=>{paused=false;pause()})],...(!touch||gamepad()?[['Keys',()=>keysPanel(()=>{paused=false;pause()})]]:[]),['Start again',()=>{paused=false;begin4()}],['Change fighter',()=>{paused=false;toPick()}],...(typeof tell==='function'?[['Leave',()=>tell('leave')]]:[])])};
 const toPick=()=>{turn=0;reset4();pose2(0);showPick()};
 // what the one we train against does: nothing, a blow now and then (to parry, to dodge), or he guards everything
 const DRILLS=['stands still','strikes','guards'];let drill=0,drT=0;
 const drill_=p=>{if(!drill||!free(p)&&p.st!=='block')return{dir:0};const D=Math.abs(me.x-p.x);if(drill===2)return{dir:me.st==='move'||shots.length?-p.f:0,down:!!(me.mv&&me.mv.low)};if(me.flurry>0||scene_)return{dir:0};if(D>p.c.mv.M.reach-60)return{dir:p.f};if(clk<drT)return{dir:0};drT=clk+1.3+Math.random()*1.1;return{dir:0,cmd:{id:pick(['M','H','K'])}}};
 // the clock stops the fight: a phone has no Escape
 clock.setAttribute('role','button');clock.setAttribute('aria-label','Pause');clock.onclick=()=>pause();
 // ── the fight's course ──
 let ai=brain(),ai2=brain();const reset4=()=>{shots=[];traps=[];fx=[];STK=[];scene_=cine=null;PP=[];post.waves=[];post.ab=post.rb=post.glow=0;imp=0;hs=slowF=shk=ink=inkT=dim=dimT=wash_=redMoon=0;coldA=bgA=0;cam.lk=0;cam.ro=0;press.length=0;hist.length=0};
 const begin4=()=>{reset4();tipsF=0;round=1;me=makeFighter(mine,-900,1);him=makeFighter(foe,900,-1);pickE.hidden=true;hud.hidden=false;pad.hidden=!touch;panel.hidden=true;LS.name.textContent=me.c.name;RS.name.textContent=him.c.name;LS.v={};RS.v={};LS.show=RS.show=1;UI.marks();newRound(true)};
 const newRound=first=>{if(!first){const w=[me.wins,him.wins],k=[me.ki,him.ki];reset4();me=makeFighter(mine,-900,1);him=makeFighter(foe,900,-1);[me.wins,him.wins]=w;[me.ki,him.ki]=k}ai=brain();timer=90;phase='intro';pt=0;LS.show=RS.show=1;fin.hidden=true;for(const p of[me,him]){setSt(p,'intro',first?'intro':'stand',1);if(!first)setSt(p,'idle','stand',1)}SND.steel(.4);pop(big,mode==='train'?'Training':me.wins&&him.wins?'Final round':'Round '+round,1100)};
 const result=()=>{phase='over';const w=me.wins>him.wins;if(w&&typeof tell==='function')tell('won');const next=()=>{foe=ladder.shift();begin4()};
  if(mode==='tour'&&w&&ladder.length)menu4('Victory',`${him.c.name} bows. Next: ${CH[ladder[0]].name}.`,[['Next fight',next],['Choose another',toPick]]);
  else menu4(w?(mode==='tour'?'All of them have fallen':'Victory'):'Defeat',w?`${him.c.name} bows.`:`${him.c.name} wins.`,[['Rematch',()=>{if(mode==='tour'&&w){ladder=IDS.filter(i=>i!==mine);foe=ladder.shift()}begin4()}],['Moves',()=>moves(mine,result)],['Choose another',toPick]])};
 const update=(dt,t)=>{inT+=dt;pollPad();for(let i=fx.length;i--;){fx[i].a+=dt*(hs>0?.35:slowF>0?slowK:1);if(fx[i].a>fx[i].l)fx.splice(i,1)}
  shk*=Math.exp(-dt*9);cam.punch*=Math.exp(-dt*6);wash_*=Math.exp(-dt*7);dim+=((cine?.9:dimT)-dim)*Math.min(1,dt*(cine||dimT>dim?14:5));inkT+=(ink-inkT)*Math.min(1,dt*(ink?16:4));
  const c=phase==='pick'?{dir:0}:read();
  // during a staged move his keys keep the beat
  if(scene_&&c.cmd&&scene_.p===me){press_();c.cmd=null}
  if(cine){cine.t+=dt;if(cine.t>.8)cine=null;if(c.cmd)me.buf={...c.cmd,t:.2};return 0}
  if(hs>0){hs-=dt*60;if(c.cmd){if(!(phase==='fight'&&me.st==='move'&&/^sp/.test(me.mv.key)&&c.cmd.k&&doCmd(me,c.cmd)))me.buf={...c.cmd,t:.2}}return 0}
  let d=dt;if(slowF>0){slowF-=dt;d*=slowK}const n=Math.max(1,Math.ceil(d/.0112)),h=d/n;
  for(let i=0;i<n;i++){clk+=h;pt+=h;const idle={dir:0};let a=i?{...c,cmd:null}:c,b=idle;
   if(phase==='fight'){b=mode==='train'?drill_(him):window.BOT2?window.BOT2(him):think(him,ai,h);if(window.BOT1)a=window.BOT1(me);else if(window.BOT)a=think(me,ai2,h);if(mode!=='train'){if(!scene_&&!(me.flurry>0||him.flurry>0))timer-=h;if(timer<=0){timer=0;const k=me.hp/me.max-him.hp/him.max;endRound(k>=0?me:him,k>=0?him:me,{})}}else for(const p of[me,him]){if(free(p)&&p.st!=='guard'&&other(p).st!=='move')p.hp=p.max;p.ki=Math.min(KI_MAX,p.ki+h*40)}}
   else if(phase==='finish'){const w=me.st==='dizzy'?him:me,q=a.cmd||me.buf;if(w===me&&q&&(q.id[0]==='s'||q.id==='H'))w.fin=true;me.buf=null;const go=w===me?w.fin:pt>1.3;if(w===me){b=idle;if(window.BOT&&pt>.6)a={dir:0,cmd:{id:'sp1'}}}else{b={dir:0};a=idle}
    if((go||window.BOT&&w===me&&pt>.6)&&(free(w)||w.st==='move'||w.st==='land')&&!scene_){fin.hidden=true;startScene(w,'finish')}else if(!scene_&&pt>3.6){endRound(w,other(w),{})}if(a.cmd)a=idle}
   else a=b=idle;
   if(!scene_){control(me,a,h*rate(me));if(!scene_)control(him,b,h*rate(him))}
   if(scene_)stepScene(h*60);
   for(const p of[me,him]){if(p.ts>0)p.ts-=h;stepF(p,h*rate(p),t)}stepShots(h);
   const gap=him.x-me.x,thr=p=>p.mv&&(p.mv.through||p.mv.gone)||down_(p)||p.st==='scene'||p.st==='bdash';if(Math.abs(gap)<gapOf()&&me.y>-560&&him.y>-560&&!thr(me)&&!thr(him)){const s=(gapOf()-Math.abs(gap))/2*(gap<0?-1:1)*Math.min(1,h*34);me.x=cl(me.x-s,-ARENA,ARENA);him.x=cl(him.x+s,-ARENA,ARENA)}
   if(hs>0||cine)break}
  if(phase==='intro'&&pt>(round===1&&mode!=='train'?1.35:.9)){phase='fight';pt=0;for(const p of[me,him])if(p.st==='intro')setSt(p,'idle','stand',6);pop(big,'Fight!',650);SND.drum()}
  if(phase==='ko'&&!scene_){const W=me.hp<=0?him:him.hp<=0?me:wonBy;if(pt>1.4&&free(W)&&W.y===0){setSt(W,'win',W.c.saya?'noto':'win',10)}if(pt>3.1){if(mode==='train'){newRound(true);me.wins=him.wins=0;UI.marks()}else if(me.wins>1||him.wins>1)result();else{round++;newRound(false)}}}
  return d};
 // ── the bars, only when they change ──
 let lastClock='';const bars=dt=>{for(const [p,s] of[[me,LS],[him,RS]]){const k=Math.max(0,p.hp/p.max);if(other(p).combo<1||p.hp<=0)s.show+=(k-s.show)*Math.min(1,dt*5);s.show=Math.max(k,s.show);bar_(s,'n',s.now,k);bar_(s,'l',s.lag,s.show);bar_(s,'g',s.gd,p.gd/100);for(let i=0;i<3;i++)bar_(s,'k'+i,s.ki[i],cl(p.ki/100-i));const f=p.ki>=200;if(s.v.f!==f){s.v.f=f;s.kiB.classList.toggle('full',f)}}const c=mode==='train'?'∞':String(Math.ceil(timer));if(c!==lastClock)clock.textContent=lastClock=c};
 // ── the picture ──
 let far=null,still_=false,Qk=1,slowMs=0,slowN=0,frN=0,frT=0;const base=()=>Math.min(devicePixelRatio||1,1.5);
 const fit=()=>{if(!opened)return;const d=base()*Qk;cv.width=innerWidth*d;cv.height=innerHeight*d;const e=Math.min(d,innerWidth<760?1.1:1.2);ov.width=innerWidth*e;ov.height=innerHeight*e;still_=false;if(far)gl.deleteTexture(far.t);far=null};addEventListener('resize',()=>fit());
 // slower than the screen for a while: fewer points, never a slower fight. Before the picture is drawn: a new size empties it
 const keepUp=raw=>{if(raw>.2||phase==='pick')return;frN++;frT+=raw;if(frN>=50){const ms=frT/frN*1000;
  // three steps down, then judged once: if they changed nothing (a screen at 30 Hz), sharp again for good
  if(ms>21&&slowMs<1e9){if(Qk<=.56){if(ms>slowMs*.93){Qk=1;fit()}slowMs=1e9}else if(++slowN>=2){if(!slowMs)slowMs=ms;Qk*=.82;slowN=0;fit()}}else slowN=0;
  frN=frT=0}};
 const solid=(c)=>{const k=mk(4,4),g=k.getContext('2d');g.fillStyle=c;g.fillRect(0,0,4,4);return tex(k)};
 const paper=()=>{const c=mk(1024,640),g=c.getContext('2d');g.fillStyle='#eee4d2';g.fillRect(0,0,1024,640);const r=R(5);for(let i=0;i<5200;i++){g.fillStyle=r()<.5?'rgba(120,90,60,.05)':'rgba(255,255,255,.10)';g.fillRect(r()*1024,r()*640,1+r()*26,1)}const v=g.createRadialGradient(512,300,200,512,320,640);v.addColorStop(0,'rgba(90,50,30,0)');v.addColorStop(1,'rgba(90,50,30,.36)');g.fillStyle=v;g.fillRect(0,0,1024,640);return tex(c)};
 const sun=()=>{const c=mk(512,512),g=c.getContext('2d'),r=R(9);g.fillStyle='#c8132b';g.beginPath();for(let i=0;i<=120;i++){const a=i/120*TAU,q=232+4*Math.sin(a*5)+r()*7;g.lineTo(256+Math.cos(a)*q,256+Math.sin(a)*q)}g.fill();g.globalCompositeOperation='destination-out';for(let i=0;i<70;i++){g.globalAlpha=.10+r()*.16;g.fillRect(0,r()*512,512,1+r()*3)}return tex(c)};
 // the sky and its moon, drawn once for a size of the window: flat tones, as the moon of the sakura screen (js/skscene.js)
 const SEAS=new Path2D('M-60-38C-44-62-12-60-6-42-2-28 14-34 18-20 22-4 2 2-8-6-20-14-26 4-42 2-60 0-70-22-60-38zM26 8C38-2 58 4 60 20 62 38 44 40 36 50 26 60 8 56 6 42 4 28 16 18 26 8zM-46 26C-38 18-24 22-24 34-24 46-40 50-48 42-54 36-52 30-46 26zM30-50C40-56 52-46 48-38 44-30 28-34 26-42 26-46 28-48 30-50z'),LIMB=new Path2D('M74-20C78 40 30 86-34 72 20 70 62 36 52-54 66-48 72-34 74-20z');
 const backdrop=(W,H)=>{const tall=H>W*1.1,mr=Math.min(H*.37,W*.42),mx=W/2,my=tall?H*.33:H*.40,c=mk(W,H),g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,H),r=R(31);q.addColorStop(0,'#0e0f38');q.addColorStop(.42,'#26245f');q.addColorStop(.78,'#6a4a8c');g.fillStyle=q;g.fillRect(0,0,W,H);
  g.fillStyle='#e6e4ff';for(let i=0;i<240;i++){const x=r()*W,y=Math.pow(r(),1.2)*H*.7,k=r(),z=(k>.9?1.7:.9)*H/810;g.globalAlpha=k>.9?1:.7;g.beginPath();g.arc(x,y,z,0,TAU);g.fill()}g.globalAlpha=1;
  g.translate(mx,my);g.scale(mr/74,mr/74);const h=g.createRadialGradient(0,0,60,0,0,210);h.addColorStop(0,'rgba(255,196,220,.42)');h.addColorStop(.5,'rgba(229,154,208,.13)');h.addColorStop(1,'rgba(192,128,216,0)');g.fillStyle=h;g.fillRect(-210,-210,420,420);
  const disc=(k,cc)=>{g.fillStyle=cc;g.beginPath();g.arc(0,0,k,0,TAU);g.fill()};disc(94,'rgba(255,215,230,.10)');disc(83,'rgba(255,215,230,.14)');disc(74,'#ffeef0');g.save();g.beginPath();g.arc(0,0,74,0,TAU);g.clip();g.fillStyle='#f9cfdc';g.fill(SEAS);g.globalAlpha=.55;g.fillStyle='#e9a3c4';g.fill(LIMB);g.restore();
  far={t:tex(c),moon:[mx,my,mr]}};
 const picture=(t,dt,d)=>{const W=cv.width,H=cv.height,q=H/810,tall=H>W*1.1,L_=scene_&&scene_.look;
  const gap=Math.abs(him.x-me.x),hi=Math.max(0,-Math.min(me.y,him.y)-120),pick=phase==='pick';let v=Math.min(H/(2250+hi*1.12),W/(gap+(tall?1250:1650)+hi*.3));v=Math.max(v,W/7600);let tx=(me.x+him.x)/2,z=1+cam.punch*.075;if(cine){z=1.55;tx=cine.p.x+cine.p.f*160}else if(scene_&&scene_.name!=='finish')z*=hi>700?1:1.1;else if(me.flurry>0||him.flurry>0)z*=1.16;if(pick){v=Math.min(H/2750,W/(tall?2050:3400));tx=0}
  // a super opens on his face
  const face_=cine&&cine.p.b?{who:cine.p,y:F0-at2(cine.p,cine.p.b,ap(cine.p.b.HEAD,...cine.p.body.look.R.joints.neck))[1]+90,vh:cine.t<.55?860:1500,k:cine.t<.55?60:11,roll:cine.t<.55?-.05*cine.p.f:0}:null,L=face_||L_;let ly=0;
  if(L){v=Math.min(H/L.vh,W/(L.vh*(tall?.8:.95)));z=1+cam.punch*.05;tx=typeof L.who==='number'?L.who:L.who==='mid'?(me.x+him.x)/2:L.who.x+(face_?L.who.f*60:0);ly=typeof L.y==='function'?L.y():L.y}
  const k=Math.min(1,dt*(L?L.k:phase==='fight'&&!scene_&&hi<200?7:13));cam.v+=(v*z-cam.v)*k;cam.x+=(tx-cam.x)*k;cam.ly=(cam.ly||0)+((L?ly:760)-(cam.ly||0))*k;cam.lk=(cam.lk||0)+((L?1:0)-(cam.lk||0))*Math.min(1,dt*(L?L.k:9));cam.ro=(cam.ro||0)+((L?L.roll||0:0)-(cam.ro||0))*Math.min(1,k*1.4);const V=cam.v,lim=Math.max(0,ARENA+520-W/2/V);if(!L)cam.x=cl(cam.x,-lim,lim);
  const gy0=H*(pick?(tall?.56:.62):tall?.68:.87)+hi*V*.07,gy=lerp(gy0,H/2+cam.ly*V,cam.lk),sx=Math.sin(t*71)*shk*q*.8,sy=Math.cos(t*83)*shk*q*.8,flat=[V,0,W/2-cam.x*V+sx,0,V,gy-F0*V+sy],view=Math.abs(cam.ro)>.002?mul(mul(mul(tr(W/2,H/2),ro(cam.ro)),tr(-W/2,-H/2)),flat):flat,par=-cam.x*V;cam.gy=gy/H;
  CLIP=[2/W,0,-1,0,-2/H,1];gl.useProgram(pr);gl.uniform1f(U.t,t%3000);gl.uniform1f(U.wind,wind);gl.uniform1f(U.gust,0);gl.uniform1f(U.N,0);if(!far)backdrop(W,H);
  post.pale=scene_&&scene_.bg&&scene_.p.c.brush?.1:scene_&&scene_.bg&&scene_.bg.k==='moon'?.3:1;post.base=scene_&&scene_.name!=='throw'||cine?.6:me.flurry>0||him.flurry>0?.35:0;post.to=me.flurry>0||him.flurry>0?.62:1;post.vig+=((scene_||cine||me.flurry>0||him.flurry>0?.55:0)-post.vig)*Math.min(1,dt*6);const through=postStart(W,H);PXV.view=view;PXV.all=CH.tick.px&&bgNow&&bgNow.k==='lcd'&&bgA>.4?CH.tick.px:0;PXV.fb=through?FX_.buf.A.f:null;gl.viewport(0,0,W,H);
  // the night, plane after plane (scene/): the clouds, the mountains, the pagoda on its rock before the moon, the great tree
  if(inkT<.99){const bs=Math.max(W*1.12,H*1.42)/1536,bx=(k,x)=>W/2-x*bs+par*k,by=y=>gy-(y)*bs;
   draw(far.t,[1.06,0,-W*.03+par*.03,0,1.03,-H*.015],W,H);draw(X.clouds,[bs,0,bx(.05,768),0,bs,by(880)],1536,700);
   draw(X.far,[bs,0,bx(.09,768),0,bs,by(880-330)],1536,694);draw(X.peak,[bs,0,bx(.16,708),0,bs,by(880-239)],1536,785);
   // the evening mist rises between the land and the two of them: they stand out
   draw(X.haze,[W/4,0,0,0,gy*1.02/256,0],4,256);
   const ts=Math.max(W,H*1.25)/1536;draw(X.tree,[ts,0,W-1240*ts+par*.3,0,ts,-150*ts],1536,800,1,{m:X.wind})}
  if(dim>.01&&inkT<.99)draw(X.dark,[W/4,0,0,0,H/4,0],4,4,0,{al:dim,far:.001});
  // slowed time is cold; a scene has its own backdrop
  coldA+=((me.flurry>0||him.flurry>0||scene_&&scene_.name==='flurry'?.62:0)-coldA)*Math.min(1,dt*9);if(coldA>.01)draw(X.cold,[W/4,0,0,0,H/4,0],4,4,0,{al:coldA,far:.001});
  backing(W,H,gy,t,dt,par);
  if(inkT>.01){draw(X.paper,[W/1024,0,0,0,H/640,0],1024,640,0,{al:inkT,far:.001});const r=Math.min(H*.36,W*.4);draw(X.sun,[r/256,0,W/2-r+par*.04,0,r/256,H*(tall?.33:.42)-r],512,512,0,{al:inkT,far:.001})}
  const gs=Math.max(1.1*q,(H-gy)/205),gw=1536*gs,k0=Math.floor((-W/2-par)/gw)-1;if(inkT<.99)for(let i=k0;i<k0+Math.ceil(W/gw)+3;i++)draw(X.ground,[gs,0,W/2+par+i*gw+sx,0,gs,gy-90*gs+sy],1536,300,2,{m:P.ground,al:1-Math.max(inkT,dim*.55,bgA*(bgNow&&bgNow.k==='lcd'?1:.86))});
  if(inkT>.01)draw(X.dark,[W/4,0,0,0,H/4,gy+6*q+sy],4,4,0,{al:inkT,far:.001});
  // shadows, then the two of them
  const wh=imp>0?(imp>3?1:2):0,fdt=dt*(hs>0?.14:cine?.55:slowF>0?Math.max(.3,slowK):1);
  if(wh)draw(wh===1?X.white:X.dark,[W/4,0,0,0,H/4,0],4,4,0,{far:.001});else drawFx(view,true);
  if(inkT<.5&&!wh)for(const p of[me,him])if(p.on){const h=cl(1+p.y/1900),w=620*p.c.size*(.6+.4*h);draw(X.shade,mul(view,[w/128,0,p.x-w/2,0,.5,F0-34]),128,128,0,{al:.62*h,far:.001})}
  if(!wh)drawStrokes(view,true);
  nT=0;for(const p of[me,him])p.flash=Math.max(0,(p.flash||0)-dt*(cine?3:13));const front=me.st==='move'||scene_&&scene_.p===me?me:him,back_=front===me?him:me,
   // the one who strikes is drawn over the other; not the giant: up against his belly nobody would be seen
   order=front.c.under&&!scene_&&back_.st!=='held'?[front,back_]:[back_,front];
  for(const p of order){const S1_=p.c.size,Mf=[-p.f*S1_,0,p.x+p.f*555*S1_,0,S1_,F0*(1-S1_)+p.y],o=p.body;setBones(o,p.b,p.c);simBody(o,p.b,t,Math.max(1e-4,d),wind,-(p.x-(p.px===undefined?p.x:p.px))*p.f/S1_,(p.y-(p.py||0))/S1_,1480-p.y/S1_);p.px=p.x;p.py=p.y;skinBody(o);if(o.cutAt)cutHead(p,o);inkFollow(p,o,d);if(p.rope)stepRope(p.rope,at2(p,p.b,ap(p.b.blade,...o.look.R.joints.butt)),at2(p,p.b,p.b.hands.N),p.lock&&scene_?p.lock:at2(p,p.b,p.b.weight),d,F0);
   const last=p.ghosts[p.ghosts.length-1];if(p.gT>0&&d&&(!last||clk-last.t>.022)){const L=o.look,pts=L.pool.pop()||new Float32Array(o.out.length);pts.set(o.out);p.ghosts.push({look:L,order:o.order,flip:[...o.flip],vb:o.vb,pts,M:Mf,t:clk})}
   while(p.ghosts.length&&clk-p.ghosts[0].t>.2){const g=p.ghosts.shift();g.look.pool.push(g.pts)}
   const rgb=p.c.glow.split(',').map(n=>n/255),sm=p.c.smear;for(const g of p.ghosts)drawBody(g,mul(view,g.M),(sm?scene_?.16:.42:.34)*(1-(clk-g.t)/.2),inkT>.5?[.78,.07,.17,1]:sm?[...sm,.92]:[...rgb,.7]);
   // struck, he shakes while everything is stopped
   if(p.on){const f=p.flash||0,jolt=hs>0&&!cine&&(p.st==='hit'||p.st==='juggle'||p.st==='block')?Math.sin(t*150)*(p.st==='block'?7:15)*Math.min(1,hs/6):0,V_=jolt?mul(view,tr(jolt,0)):view,tint=wh?(wh===1?(p===front?[.02,.01,.05,1]:[...impRGB,1]):(p===front?[...rgb,1]:[1,1,1,1])):inkT>.05?[.045,.03,.06,inkT]:!PXV.all&&bgNow&&bgNow.k==='lcd'&&bgA>.05&&p.c.id!=='tick'?[.09,.1,.122,.93*bgA]:f>.02?[1,.94,.96,f*.75]:p.inv>0&&p.st==='rise'?[1,1,1,.18+.12*Math.sin(t*40)]:cine?(cine.p===p?[...rgb,.08]:[.05,.03,.1,.86]):[0,0,0,0];
    // charged: his own shape, larger, burning behind him
    if(p.aura>0){p.aura-=fdt;if(!wh){fxAura(p,fdt,p.flurry>0?'150,205,255':p.c.glow,Math.min(1,p.aura*2));gl.blendFunc(gl.ONE,gl.ONE);const u=Math.min(1,p.aura*2.5);for(let i=0;i<3;i++){const z=1.02+.026*i+.012*Math.sin(t*31+i*2);drawBody(o,mul(V_,mul(Mf,mul(mul(tr(555,1000+i*14),sc(z,z*1.015)),tr(-555,-1000)))),.30*u/(1+i*.6),[...(p.flurry>0?[.58,.8,1]:rgb),1])}gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}}
    drawBody(o,mul(V_,Mf),1,tint);if(p.rope)drawRope(p.rope,o,V_,1,tint,S1_)}}
  if(!wh){for(const p of order)drawBeam(view,p,fdt);drawStrokes(view,false);drawFx(view,false)}stepFx(fdt);stepPost(dt);if(through)postEnd(W,H,view);
  over(t,dt,W,H,view,q,wh)};
 // ── what is behind a staged move ──
 let coldA=0,bgA=0,bgNow=null;const backs={};
 const back_=(k,rgb)=>backs[k+rgb]||(backs[k+rgb]=(()=>{const r=R(k.length*7+rgb.length);
  // streaks: long thin leaves of light on the dark, across the whole picture
  if(k==='speed'){const c=mk(1024,512),g=c.getContext('2d');for(let i=0;i<190;i++){const y=r()*512,w=.6+Math.pow(r(),4)*15,l=160+r()*620,x=r()*1024,q=r();for(const dx of[-1024,0]){g.fillStyle=q<.16?'rgba(255,255,255,.85)':`rgba(${rgb},${.16+q*.5})`;g.beginPath();g.moveTo(x+dx,y);g.quadraticCurveTo(x+dx+l*.3,y-w,x+dx+l,y);g.quadraticCurveTo(x+dx+l*.3,y+w,x+dx,y);g.fill()}}return tex(c)}
  // the same from the middle outwards
  if(k==='burst'){const c=mk(1024,1024),g=c.getContext('2d');g.translate(512,512);for(let i=0;i<230;i++){const a=r()*TAU,q=r(),s=190+q*180,w=.004+Math.pow(r(),3)*.03;g.fillStyle=q<.2?'rgba(255,255,255,.9)':`rgba(${rgb},${.2+q*.5})`;g.beginPath();g.moveTo(Math.cos(a)*s,Math.sin(a)*s);g.lineTo(Math.cos(a-w)*760,Math.sin(a-w)*760);g.lineTo(Math.cos(a+w)*760,Math.sin(a+w)*760);g.fill()}return tex(c)}
  // the moon filling the sky, its flat seas (the sky's own moon, much bigger)
  if(k==='moon'){const c=mk(1024,1024),g=c.getContext('2d');g.translate(512,512);g.scale(512/92,512/92);const disc=(q,cc)=>{g.fillStyle=cc;g.beginPath();g.arc(0,0,q,0,TAU);g.fill()};disc(92,'rgba(255,215,230,.12)');disc(83,'rgba(255,215,230,.20)');disc(74,'#ffeef0');g.save();g.beginPath();g.arc(0,0,74,0,TAU);g.clip();g.fillStyle='#f9cfdc';g.fill(SEAS);g.globalAlpha=.55;g.fillStyle='#e9a3c4';g.fill(LIMB);g.restore();return tex(c)}
  const c=mk(4,4);return tex(c)})());
 // the glass of a pocket game: its pale green, the scenery printed on it in thin colours, a line for the ground
 let lcdT=null;const lcdBack=(W,H,gy,al)=>{const w=1280,h=720;if(!lcdT){const c=mk(w,h),g=c.getContext('2d'),q=g.createLinearGradient(0,0,w,h),r=R(12);q.addColorStop(0,'#d3dcb8');q.addColorStop(.5,'#c6d0aa');q.addColorStop(1,'#b7c39c');g.fillStyle=q;g.fillRect(0,0,w,h);
   g.lineJoin='round';const line=(cc,lw,f)=>{g.strokeStyle=cc;g.lineWidth=lw;g.beginPath();f();g.stroke()};
   // hills, a tower and its clock, houses, a moon: printed, never lit
   line('rgba(46,92,150,.5)',3,()=>{g.moveTo(0,520);g.quadraticCurveTo(150,380,320,500);g.quadraticCurveTo(470,360,660,505);g.quadraticCurveTo(860,390,1010,500);g.quadraticCurveTo(1150,420,1280,500)});
   line('rgba(178,62,50,.55)',3,()=>{for(const [x,y,s] of[[90,560,1],[250,560,.8],[960,560,1.1],[1130,560,.85]]){g.moveTo(x-46*s,y);g.lineTo(x-46*s,y-60*s);g.lineTo(x,y-104*s);g.lineTo(x+46*s,y-60*s);g.lineTo(x+46*s,y);g.moveTo(x-14*s,y);g.lineTo(x-14*s,y-34*s);g.lineTo(x+14*s,y-34*s);g.lineTo(x+14*s,y)}});
   line('rgba(46,92,150,.55)',3,()=>{g.moveTo(596,560);g.lineTo(596,250);g.lineTo(640,170);g.lineTo(684,250);g.lineTo(684,560);g.moveTo(596,330);g.lineTo(684,330);g.moveTo(668,290);g.arc(640,290,28,0,TAU);g.moveTo(640,290);g.lineTo(640,270);g.moveTo(640,290);g.lineTo(652,296)});
   line('rgba(190,140,40,.55)',3,()=>{g.arc(1090,130,52,0,TAU)});
   // the frame of the screen
   g.strokeStyle='rgba(23,26,31,.75)';g.lineWidth=5;g.strokeRect(26,26,w-52,h-52);g.strokeStyle='rgba(23,26,31,.3)';g.lineWidth=2;g.strokeRect(38,38,w-76,h-76);
   for(let i=0;i<2600;i++){g.fillStyle=r()<.5?'rgba(255,255,255,.05)':'rgba(40,50,20,.045)';g.fillRect(r()*w,r()*h,2,2)}
   lcdT=tex(c)}
  const s=Math.max(W/w,H/h);draw(lcdT,[s,0,(W-w*s)/2,0,s,(H-h*s)/2],w,h,0,{al,far:.001});draw(X.dark,[W/4,0,0,0,H*.006/4,gy+4],4,4,0,{al:al*.8,far:.001})};
 const backing=(W,H,gy,t,dt,par)=>{const b=scene_&&scene_.bg;if(b&&(!bgNow||bgNow.k!==b.k||bgNow.rgb!==b.rgb))bgNow={...b,s:0,paper:scene_.p.c.brush};bgA+=((b?b.a:0)-bgA)*Math.min(1,dt*(b?16:7));if(bgA<.01||!bgNow)return;bgNow.s+=dt;const k=bgNow.k,rgb=bgNow.rgb||'255,170,214',s=bgNow.s,F=scene_?scene_.p.f:1;
  if(k==='lcd'){(CH.tick.px?pixBack:lcdBack)(W,H,gy,bgA);return}
  if(bgNow.paper){inkStage(W,H,gy,t,s,k,F,bgA,par);return}
  draw(X.dark,[W/4,0,0,0,H/4,0],4,4,0,{al:bgA*(k==='moon'?.8:.93),far:.001});if(k==='void')return;const T=back_(k,rgb);
  if(k==='speed'){const w=Math.max(W,H*1.6),x=-F*s*w*3.1%w;for(const i of[-1,0,1])draw(T,[w/1024,0,x+i*w,0,H/512,0],1024,512,0,{al:bgA,far:.001});return}
  if(k==='burst'){const z=Math.hypot(W,H)*1.12/1024,a=Math.floor(t*22)*1.7,j=1+.06*Math.sin(a*3);draw(T,mul(mul(tr(W/2,H/2),ro(a)),mul(sc(z*j),tr(-512,-512))),1024,1024,0,{al:bgA,far:.001});return}
  if(k==='moon'){const r=Math.min(H*.62,W*.75);draw(T,[r*2/1024,0,W/2-r+par*.05,0,r*2/1024,H*.44-r-s*14*H/810],1024,1024,0,{al:bgA,far:.001})}};
 // the rings that close on him: press as they meet. Before the rush, how long the moment lasts, and what to press
 const rhythm=(t,on)=>{const F=me.flurry>0?me:null;o2.textAlign='center';
  const key=(x,y,s,a)=>{o2.globalAlpha=a;o2.font='700 74px system-ui,sans-serif';const w=Math.max(110,o2.measureText(s).width+54);o2.fillStyle='#101532';o2.strokeStyle='#dff0ff';o2.lineWidth=7;o2.beginPath();const r=24;o2.moveTo(x-w/2+r,y-58);o2.arcTo(x+w/2,y-58,x+w/2,y+58,r);o2.arcTo(x+w/2,y+58,x-w/2,y+58,r);o2.arcTo(x-w/2,y+58,x-w/2,y-58,r);o2.arcTo(x-w/2,y-58,x+w/2,y-58,r);o2.fill();o2.stroke();o2.fillStyle='#fff';o2.fillText(s,x,y+27);o2.globalAlpha=1};
  if(F&&!scene_){const o=other(F),x=o.x,y=F0+o.y-820,k=cl(F.flurry/1.9);o2.lineWidth=12;o2.strokeStyle='rgba(200,232,255,.25)';o2.beginPath();o2.arc(x,y,300,0,TAU);o2.stroke();o2.strokeStyle='#dff0ff';o2.beginPath();o2.arc(x,y,300,-Math.PI/2,-Math.PI/2+TAU*k);o2.stroke();key(x,y-470,kb('L'),.75+.25*Math.sin(t*14));return}
  if(!scene_||!scene_.beats)return;const v=scene_.v,x=v.x,y=F0+v.y-820,mineS=scene_.p===me;let shown_=0;
  for(const b of scene_.beats){const d=b.t-scene_.t;if(d>24||d<-9||b.got)continue;const near=Math.abs(d)<=4,r=170+Math.max(0,d)*21,a=cl((24-d)/6)*(d<0?cl(1+d/9):1);o2.lineWidth=9;o2.strokeStyle=`rgba(255,255,255,${.5*a})`;o2.beginPath();o2.arc(x,y,170,0,TAU);o2.stroke();o2.lineWidth=near?22:13;o2.strokeStyle=near?`rgba(255,224,120,${a})`:`rgba(170,222,255,${a})`;o2.beginPath();o2.arc(x,y,r,0,TAU);o2.stroke();if(mineS&&d>-2&&!shown_){shown_=1;key(x,y-430,kb('L'),a)}}};
 // over them: trails, waves, sparks, petals
 const over=(t,dt,W,H,view,q,wh)=>{const e=ov.width/W;o2.setTransform(1,0,0,1,0,0);o2.clearRect(0,0,ov.width,ov.height);const on=()=>o2.setTransform(view[0]*e,view[3]*e,view[1]*e,view[4]*e,view[2]*e,view[5]*e);on();
  if(scene_&&scene_.D.back)scene_.D.back(o2,scene_.p,scene_.v,scene_.t);
  for(const p of[me,him]){const T=p.trail,I=inkT>.5;if(p.c.brush)continue;const c=[[.06,I?'200,16,40':p.c.glow,.22],[.36,I?'200,16,40':p.c.glow,.34],[.66,I?'220,60,70':p.c.core,.4],[.88,'255,255,255',.85]];for(const [k0,cc,z] of c)for(let i=1;i<T.length;i++){const a=T[i-1],b=T[i];if(!a||!b||!b.j)continue;const ag=(clk-b.t)/.15,al=cl((b.sp-2400)/5000)*Math.pow(1-ag,1.4);if(al<.02)continue;const k=lerp(k0,1,ag*.8),r=1-k;o2.fillStyle=`rgba(${cc},${(al*z).toFixed(3)})`;o2.beginPath();o2.moveTo(a.a[0]*r+a.p[0]*k,a.a[1]*r+a.p[1]*k);o2.lineTo(a.p[0],a.p[1]);o2.lineTo(b.p[0],b.p[1]);o2.lineTo(b.a[0]*r+b.p[0]*k,b.a[1]*r+b.p[1]*k);o2.fill()}
   if(p.mv&&p.mv.counter&&p.s>p.mv.counter[0]&&p.s<p.mv.counter[1]||p.st==='parry'&&p.stT<(p.held?99:11)){o2.strokeStyle=`rgba(${p.c.glow},.75)`;o2.lineWidth=9;o2.beginPath();o2.arc(p.x+p.f*70,F0-780,560+16*Math.sin(t*22),p.f>0?-.95:Math.PI-.95,p.f>0?.95:Math.PI+.95);o2.stroke()}}
  for(const s of shots)if(s.t<9){const c=s.own.c.glow,k=Math.min(1,s.t*9);if(s.own.c.shot&&s.own.c.shot(o2,s,t,k))continue;if(s.kind==='wave'){o2.save();o2.translate(s.x,F0-(s.hi?1240:740));o2.scale(s.f*(.92+.06*Math.sin(t*40))*(s.hi?.62:1),s.hi?.58:1);for(const [w,cc,x] of[[250,`rgba(${c},.26)`,-70],[180,`rgba(${c},.55)`,-26],[88,'rgba(255,255,255,.96)',0]]){o2.fillStyle=cc;o2.beginPath();o2.moveTo(x-150,-430*k);o2.quadraticCurveTo(x+w+90,0,x-150,430*k);o2.quadraticCurveTo(x+90-w*.35,0,x-150,-430*k);o2.fill()}o2.restore();if(Math.random()<dt*40)spk(s.x-s.f*90,F0-(s.hi?1240:740)+rnd(-300,300)*(s.hi?.5:1),1,300,'petal',60,200)}
   else{for(let i=0;i<6;i++){const x=s.x-s.f*i*72,h=(330-i*42)*(.75+.25*Math.sin(t*37+i*2))*k;o2.fillStyle=i%2?`rgba(${c},.7)`:'rgba(255,214,150,.9)';o2.beginPath();o2.moveTo(x-46,F0+8);o2.lineTo(x+s.f*36,F0-h);o2.lineTo(x+40,F0+8);o2.fill()}}}
  for(const s of traps){if(s.own.c.trap&&s.own.c.trap(o2,s,t))continue;const c=s.own.c.glow,g=s.t<.72,k=g?s.t/.72:1-(s.t-.72)/.38;o2.strokeStyle=`rgba(${c},${g?.4+.5*k:k})`;o2.lineWidth=g?7:16;o2.beginPath();o2.ellipse(s.x,F0,g?330-60*k:340,g?52:60,0,0,TAU);o2.stroke();for(let i=0;i<(g?9:26);i++){const a=t*(g?5:13)+i*TAU/(g?9:26)*3,h=g?60+40*Math.sin(a*2+i):i/26*1700,r=g?300-60*k:110+h*.17;o2.globalAlpha=g?.9:cl(k*1.5);const x=s.x+Math.cos(a)*r,y=F0-h+Math.sin(a)*r*.16,z=g?26:40;o2.drawImage(PET[i%4],x-z,y-z*.75,z*2,z*1.5)}o2.globalAlpha=1}
  for(const s of fx){const k=1-s.a/s.l;
   if(s.c==='line'){const L_=1150*s.k*(1-Math.pow(1-cl(s.a/.07),3)),w=30*Math.min(2.2,s.k)*k*k;o2.save();o2.translate(s.x,s.y);o2.rotate(s.an);for(const [m,cc] of[[2.4,`rgba(${s.rgb},${.42*k})`],[1,s.rgb==='211,18,43'?`rgba(211,18,43,${Math.min(1,k*2)})`:`rgba(255,255,255,${k})`]]){o2.fillStyle=cc;o2.beginPath();o2.moveTo(-L_/2,0);o2.quadraticCurveTo(0,-w*m,L_/2,0);o2.quadraticCurveTo(0,w*m,-L_/2,0);o2.fill()}o2.restore();continue}
   if(s.c==='star'){const u=1-k,z=s.r*(.55+.75*Math.pow(u,.5)),n=s.P.length;o2.save();o2.translate(s.x,s.y);o2.rotate(s.an);for(const [m,cc] of[[1.22,`rgba(${s.rgb},${.75*Math.min(1,k*2)})`],[.8*Math.min(1,k*1.8),'#fff']]){o2.fillStyle=cc;o2.beginPath();for(let i=0;i<n;i+=2)o2.lineTo(s.P[i]*z*m,s.P[i+1]*z*m);o2.fill()}o2.restore();continue}
   if(s.c==='ring'){const r=s.r*(1-Math.pow(k,3));o2.strokeStyle=`rgba(${s.rgb},${k*.9})`;o2.lineWidth=2+34*k*k;o2.beginPath();o2.ellipse(s.x,s.y,r,r*s.flat,0,0,TAU);o2.stroke();continue}
   if(s.c==='crack'){o2.strokeStyle=`rgba(${s.rgb},${k})`;o2.lineWidth=16*k;const L_=s.k*(1-Math.pow(1-cl(s.a/.12),3));o2.beginPath();o2.moveTo(s.x,s.y);o2.lineTo(s.x+Math.cos(s.an)*L_*.5+30,s.y+Math.sin(s.an)*L_*.12);o2.lineTo(s.x+Math.cos(s.an)*L_,s.y+Math.sin(s.an)*L_*.2);o2.stroke();continue}
   if(s.c==='lcd'){const z=s.z*(k>.8?1.25-(1-k)*1.2:1);lcdPic(o2,s.sp,s.x,s.y,z,s.ro||0,k>.25?1:(s.a*24&1));continue}
   if(s.c==='moon'){const r=760*(1-Math.pow(k,4)*.4);o2.save();o2.translate(s.x-s.f*160,s.y+190);o2.scale(s.f,1);for(const [i,cc] of[[1,`rgba(${s.rgb},${.4*k})`],[.55,`rgba(255,255,255,${.9*k})`]]){o2.fillStyle=cc;o2.beginPath();o2.arc(0,0,r,-1.65,1.15);o2.arc(-170*i,30*i,r-60*i*k,1.05,-1.6,true);o2.fill()}o2.restore();continue}
   const h=hs>0||cine?dt*.12:dt;s.vy+=s.g*h;s.vx*=Math.exp(-h*2.4);s.vy*=Math.exp(-h*1.4);s.x+=s.vx*h;s.y+=s.vy*h;if(s.y>F0){s.y=F0;s.vy*=-.3}
   if(s.c==='drop'){const v=Math.hypot(s.vx,s.vy)||1,l=Math.min(170,v*.05),w=s.w*Math.min(1,k*1.7),ux=s.vx/v,uy=s.vy/v;o2.fillStyle=`rgba(${s.rgb},${Math.min(1,k*2.4)})`;o2.beginPath();o2.moveTo(s.x-ux*l,s.y-uy*l);o2.quadraticCurveTo(s.x-uy*w*1.3,s.y+ux*w*1.3,s.x+ux*w,s.y+uy*w);o2.quadraticCurveTo(s.x+uy*w*1.3,s.y-ux*w*1.3,s.x-ux*l,s.y-uy*l);o2.fill();continue}
}
  if(scene_&&scene_.D.over){on();scene_.D.over(o2,scene_.p,scene_.v,scene_.t)}
  if(wh===1){o2.setTransform(1,0,0,1,0,0);o2.globalCompositeOperation='source-atop';o2.fillStyle='#0a0616';o2.fillRect(0,0,ov.width,ov.height);o2.globalCompositeOperation='source-over'}
  rhythm(t,on);
  const w2=ov.width,h2=ov.height,n=innerWidth<760?22:40;for(let i=0;i<n;i++){const s=petals[i];s.x-=dt*(.03+s.v*.03)*s.z*1.6*H/W;s.y+=dt*(.03+s.v*.03)*s.z;if(s.x<-.03||s.y>1.03){s.y=s.y>1.03?-.03:Math.random()*.7;s.x=s.x<-.03?1.03:Math.random()*1.2}const z=(5+s.z*6)*h2/810*.85,a=t*(.6+s.v)+s.p,f=.3+.7*Math.abs(Math.sin(t*1.5+s.p)),c=Math.cos(a),n_=Math.sin(a);o2.setTransform(c,n_,-n_*f,c*f,s.x*w2,s.y*h2);o2.globalAlpha=1-dim*.6;o2.drawImage(PET[s.c],-z,-z*.75,z*2,z*1.5)}
  o2.globalAlpha=1;o2.setTransform(1,0,0,1,0,0);if(wash_>.012){o2.fillStyle=`rgba(${washRGB},${wash_})`;o2.fillRect(0,0,w2,h2)}
  if(cine){const k=Math.min(1,cine.t*9)*Math.min(1,(.8-cine.t)*8),c=cine.p.c.glow;o2.save();o2.globalCompositeOperation='lighter';for(let i=0;i<26;i++){const y=((i*.137+cine.t*(1.2+i%5*.3))%1)*h2;o2.fillStyle=`rgba(${c},${.05+.10*(i%3)/2*k})`;o2.fillRect(0,y,w2,h2*(.002+.006*(i%4)))}o2.restore()}};
 // ── loading: the fighters' pictures, one after the other ──
 // SHEETS: where a fighter's pieces are in <fighter>-front34.webp. ART: who has a second sheet, -art, the same pieces at the
 // same places but in a drawing that is his alone (ink, print, lacquer...): the game moves both the same way.
 const SIDE0='front34',coming={},sets={};let ready=null,rest=null,art=/[?&]art=1/.test(location.search)?1:0;try{if(!art)art=+localStorage.getItem('duel-art')||0}catch(e){}
 const suf=id=>art&&ART.indexOf(id)>=0?'-art':'';
 const use=id=>{const s=sets[id+suf(id)];if(s){wear(id,!!suf(id));looks[id]=s.look;IMGS[id]=s.img;ports[id]=null}};
 const bring=id=>{const a=suf(id),k=id+a;return coming[k]||(coming[k]=(async()=>{const i=new Image;i.src=SKIN(id,SIDE0+a);await i.decode();// a phone shows them small: half the drawing is a quarter of the memory
  const px=a&&ARTS[id].px||0;let pic=i;if(!px&&Math.min(innerWidth,innerHeight)<500&&(devicePixelRatio||1)*Math.max(innerWidth,innerHeight)<2700){pic=mk(i.width/2,i.height/2);pic.getContext('2d').drawImage(i,0,0,pic.width,pic.height)}
  sets[k]={img:i,look:{[SIDE0]:makeLook(RIGS[id][SIDE0],SHEETS[id][SIDE0],WEAPS[id],pic,px)}};use(id)})())};
 // the other drawing: the one on screen stays until its own is there, then leaves the graphics card
 const setArt=async v=>{art=v;try{localStorage.setItem('duel-art',v)}catch(e){}await rest;for(const id of ART){await bring(id);if(art!==v)return;use(id);const o=id+(v?'':'-art');// a fight began meanwhile: its two fighters keep the drawing they have until the next round
  if(phase==='pick'&&sets[o]){const l=sets[o].look[SIDE0];delete sets[o];delete coming[o];pose2(turn);freeLook(l)}}if(phase==='pick'){pose2(turn);if(panel.hidden)showPick()}};
 const prep=()=>ready||(ready=(async()=>{
  const get=async id=>{await bring(id);buildFighter(id);await new Promise(r=>setTimeout(r,8))};
  // two of them and the game opens; the others arrive while you choose, one at a time
  await get(IDS[0]);await get(IDS[1]);rest=(async()=>{await new Promise(r=>setTimeout(r,400));for(const id of IDS.slice(2)){await get(id);if(opened&&phase==='pick'&&!pickE.hidden&&panel.hidden)showPick();await new Promise(r=>setTimeout(r,60))}})();rest.catch(()=>{});
  const c0=[cv.width,cv.height];gl.uniform4fv(U.B,boughs.flatMap(q=>q.B));gl.uniform1fv(U.Ba,boughs.map(()=>0));
  const rad=(n,a,b)=>{const c=mk(n,n),g=c.getContext('2d'),q=g.createRadialGradient(n/2,n/2,n*.16,n/2,n/2,n/2);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,n,n);return tex(c)};X.shade=rad(128,'rgba(8,3,14,.9)','rgba(8,3,14,0)');X.dark=solid('#0d0714');X.cold=solid('#0f2a5e');X.white=solid('#f6f1ff');{const c=mk(4,256),g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,256);q.addColorStop(0,'rgba(44,36,104,.10)');q.addColorStop(.35,'rgba(50,40,112,.34)');q.addColorStop(.8,'rgba(62,50,130,.62)');q.addColorStop(1,'rgba(74,62,148,.74)');g.fillStyle=q;g.fillRect(0,0,4,256);X.haze=tex(c)};X.paper=paper();X.sun=sun()})());
 return{
 enter(){night=1;document.body.className='side fighting';root.hidden=false;opened=true;Qk=1;hud.hidden=pad.hidden=fin.hidden=panel.hidden=tips.hidden=true;pickE.hidden=false;pickE.innerHTML='<h2>Loading…</h2>';return prep().then(()=>{if(!opened)return;fit();toPick()})},
 leave(){opened=false;paused=false;phase='off';root.hidden=true;for(const k in held)held[k]=false;dispatchEvent(new Event('resize'))},
 playing:()=>phase!=='pick'&&phase!=='over'&&!paused,
 esc(){if(waitK){waitK.cancel();return true}if(phase==='pick'){if(turn){turn=0;showPick();return true}return false}if(phase==='off'||phase==='over'&&typeof tell==='function')return false;pause();return true},
 // a key the page must not use for itself (a quick search, a scroll)
 takes:c=>!!waitK||!!KEYS[c]&&phase!=='pick'&&!paused&&phase!=='over',
 key(c,d){if(waitK){if(d)waitK.key(c);return}let a=KEYS[c];if(phase==='pick'&&/^Arrow(Left|Right)$/.test(c))a=c.slice(5).toLowerCase();if(a==='pause'){if(d)pause();return}if(!a)return;if(phase==='pick'&&d){if(a==='left'||a==='right'){let i=IDS.indexOf(turn?foe:mine);do i=(i+(a==='left'?IDS.length-1:1))%IDS.length;while(!looks[IDS[i]]);if(turn)foe=IDS[i];else mine=IDS[i];pose2(turn);showPick()}return}onKey(a,d)},
 state:()=>me&&({phase,round,me:me.hp,him:him.hp,ki:me.ki,ki2:him.ki,mx:me.x,hx:him.x,my:me.y,hy:him.y,a:me.st+':'+(me.mv?me.mv.key:me.po),b:him.st+':'+(him.mv?him.mv.key:him.po),combo:me.combo,wins:[me.wins,him.wins],scene:scene_&&scene_.name,Qk}),
 api:{get loaded(){return IDS.every(i=>looks[i])},moves:id=>buildFighter(id).mv,start(a,b,l=1,m='vs'){mine=a;foe=b;level=l;mode=m;begin4()},get me(){return me},get him(){return him},set phase(v){phase=v},startScene,super:p=>cineStart(p),get cam(){return cam},shotPose(p,k,s){p.po='';p.st='x';p.mv=null;p.anim=p.c.po[k]||p.c.mv[k].anim;p.s=s;p.bt=99;p.lastX=0;p.f_=1},startMove,setSt,act,get CH(){return CH},get fx(){return fx},get scene(){return scene_},press:()=>press_(),evade,get traps(){return traps},get shots(){return shots},draw:t=>GAMES.profil.scene(t,1/60),tick:t=>update(1/60,t),tickAt:(d,t)=>update(d,t)},
 scene(t,dt){if(phase==='off'||!me||!looks[me.id]){gl.clearColor(.05,.03,.08,1);gl.clear(gl.COLOR_BUFFER_BIT);return}if(paused&&still_&&!window.HOLD)return;keepUp(tickRaw);still_=paused;wind=.7+.2*Math.sin(t*.4);const go=!paused&&!document.hidden&&!window.HOLD,d=go?update(dt,t):0;if(!me.b||!him.b){stepF(me,1e-4,t);stepF(him,1e-4,t)}if(window.HOLD){for(const p of[me,him]){posed(p,t,p.q);p.b=face(p.body,p.q.v,p.q.flip).fk(p.q,t,p.c)}}picture(t,go?dt:0,d);if(phase!=='pick')bars(dt);showTips()},
 frame(){}}})();
