// A move seen image by image, played with the real keys: node film.mjs <out.jpg> <fighter> 'keys@from-to ...' <first> <step> <count>
// keys: l r u d and X C V W S D F E, _ for the space bar; times in images (60 a second). e.g. 'r@0-60' walks, 'r@0-3 r@6-90' dashes then runs
import {open,sleep} from '../studies/cdp.mjs';import {resolve} from 'node:path';import {writeFileSync} from 'node:fs';
const [out,...A]=process.argv.slice(2),b=await open({w:1000,h:620});
await b.send('Page.navigate',{url:'file:///'+resolve('duel.html').replace(/\\/g,'/')+'#profil'});for(let i=0;i<200;i++){await sleep(150);try{if(await b.ev('return !!(window.DUEL&&DUEL()&&DUEL().phase)'))break}catch{}}
for(let j=0;j*5<A.length;j++){const [id,keys,first,step,n]=A.slice(j*5,j*5+5);
const r=await b.ev(`const K={l:'ArrowLeft',r:'ArrowRight',u:'ArrowUp',d:'ArrowDown',X:'KeyX',C:'KeyC',V:'KeyV',W:'KeyZ',S:'KeyS',D:'KeyD',F:'KeyF',E:'KeyE',_:'Space'},ev=(k,on)=>document.body.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code:K[k],bubbles:true}));
 window.requestAnimationFrame=()=>0;let T=100;window.BOT2=()=>({dir:0});FIGHT.start('${id}','shiro',0);const st=()=>FIGHT.draw(T+=1/60);for(let i=0;i<115;i++)st();FIGHT.me.x=-1500;FIGHT.him.x=1500;for(let i=0;i<20;i++)st();
 const E=${JSON.stringify(keys)}.trim().split(' ').map(e=>{const [k,t]=e.split('@'),[a,z]=t.split('-');return[k,+a,+z]}),n=${n},C=Math.min(6,n),w=300,h=330,c=document.createElement('canvas');c.width=C*w;c.height=Math.ceil(n/C)*h;const g=c.getContext('2d'),cv=document.querySelector('#sc'),ov=document.querySelector('#ov');const log=[];
 for(let i=0,k=0;k<n;i++){for(const e of E){if(e[1]===i)for(const q of e[0])ev(q,1);if(e[2]===i)for(const q of e[0])ev(q,0)}st();if(i>=${first}&&(i-${first})%${step}===0){const m=FIGHT.me,V=FIGHT.cam,s=cv.width,X=s/2+(m.x-V.x)*V.v,Y=cv.height*.87,S=2300*V.v;
  for(const L of[cv,ov]){const q=L.width/cv.width;g.drawImage(L,(X-S*.5)*q,(cv.height-S*1.1)*q,S*q,S*1.1*q,k%C*w,(k/C|0)*h,w,h)}g.fillStyle='#fff';g.font='14px sans-serif';g.fillText(i+' '+m.st+' '+(m.mv?m.mv.key:m.po)+' y'+Math.round(-m.y),k%C*w+5,(k/C|0)*h+15);k++}}
 for(const k in K)ev(k,0);return c.toDataURL('image/jpeg',.82)`);
writeFileSync(out.replace('.jpg',j+'.jpg'),Buffer.from(r.split(',')[1],'base64'))}console.log(b.logs.join('\n').slice(0,900));await b.close();process.exit(0)
