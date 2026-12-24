// The duel on the site, through real clicks: node duel.mjs <address of the site> <folder for the pictures> [phone]
import {open,sleep} from '../studies/cdp.mjs';
const [url='http://localhost:8781/',out='.',ph]=process.argv.slice(2),b=await open(ph?{w:390,h:844,mobile:true}:{w:1600,h:900});
const say=(...a)=>console.log(...a),until=async(x,n=80)=>{for(let i=0;i<n;i++){if(await b.ev('return '+x))return true;await sleep(200)}say('NEVER',x);return false};
await b.go(url+'?screen=sakura');await until("document.querySelector('.sksamurai')&&skOn");await sleep(1500);
const before=b.reqs.filter(r=>/\/duel\//.test(r)).length;
// a point of him that no card covers
const at=()=>b.ev("const r=skSam().getBoundingClientRect();for(let j=1;j<30;j++)for(let i=1;i<30;i++){const X=r.left+r.width*i/30,Y=r.top+r.height*j/30;if(X>4&&Y>4&&X<innerWidth-4&&Y<innerHeight-4&&skFree(document.elementFromPoint(X,Y))&&skSeenAt(skSam(),X,Y))return[X,Y]}return null");
const p=await at();say('seen at',p);
if(p)for(let i=0;i<3;i++){await until('!skSamBusy',50);const q=await at()||p;await b.click(...q);await sleep(250)}else await b.ev('skProvoked()');
if(!await until("!!document.getElementById('skduel')",75))await b.ev('skProvoked()');
say('ready',await until("document.querySelector('#skduel.ready')"));await sleep(900);
const F="document.querySelector('#skduel iframe').contentWindow";
say('loaded before',before,'then',b.reqs.filter(r=>/\/duel\//.test(r)).length,'| scene at rest',await b.ev('return skRaf===null'),'| keys in the duel',await b.ev("return document.activeElement.tagName"));
await b.shot(out+`/duel-pick${ph||''}.jpg`);
await b.ev(F+".FIGHT.start('shiro','ronin',1,'vs');return 1");await until(F+".DUEL().phase==='fight'",60);
const key=async(code,key,t=90)=>{await b.send('Input.dispatchKeyEvent',{type:'keyDown',code,key});await sleep(t);await b.send('Input.dispatchKeyEvent',{type:'keyUp',code,key})};
const x0=(await b.ev('return '+F+'.DUEL().mx'));await key('ArrowRight','ArrowRight',500);say('walked',Math.round(await b.ev('return '+F+'.DUEL().mx')-x0));
let st=[];await b.send('Input.dispatchKeyEvent',{type:'keyDown',code:'KeyS',key:'s'});for(let i=0;i<8;i++){st.push(await b.ev('return '+F+'.DUEL().a'));await sleep(40)}await b.send('Input.dispatchKeyEvent',{type:'keyUp',code:'KeyS',key:'s'});say('S:',[...new Set(st)].join(' '));
await b.shot(out+`/duel-fight${ph||''}.jpg`);
await key('Escape','Escape');await sleep(300);say('paused, still there',await b.ev("return !!document.getElementById('skduel')"));
await b.ev(F+".parent.postMessage({duel:'won'},'*');return 1");say('a word from elsewhere is ignored',await b.ev("return !(localStorage.getItem('secrets')||'').includes('sk-duel')"));
await b.ev(F+".document.getElementById('back').click();return 1");await sleep(700);
say('left',await b.ev("return !document.getElementById('skduel')&&!skDueling&&skRaf!==null&&!skSamBusy&&!document.documentElement.classList.contains('skdueling')"));
await b.shot(out+`/duel-left${ph||''}.jpg`);say('errors:',b.logs.join('\n').slice(0,800)||'none');await b.close();process.exit(0);
