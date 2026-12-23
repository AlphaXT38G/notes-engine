// The clicks of the living sakura screen: node clicks.mjs <base url> <out> <w> <h>
import {open,sleep} from '../studies/cdp.mjs';
const [base,out,w,h]=process.argv.slice(2);const b=await open({w:+w,h:+h});const log=(...a)=>console.log(...a);
await b.send('Page.addScriptToEvaluateOnNewDocument',{source:"window.ER=[];addEventListener('error',e=>ER.push(e.message));addEventListener('unhandledrejection',e=>ER.push('promise '+e.reason))"});
const go=async q=>{await b.send('Page.navigate',{url:`${base}?screen=${q}`});for(let k=0;k<110;k++){await sleep(100);try{if(await b.ev('return typeof skLive!=="undefined"&&skLive.ready()'))return true}catch{}}return false};
const click=async(x,y)=>{for(const type of['mouseMoved','mousePressed','mouseReleased'])await b.send('Input.dispatchMouseEvent',{type,x,y,button:type==='mouseMoved'?'none':'left',clickCount:type==='mouseMoved'?0:1})};
// a point of a layer where a click is really its own: free of cards, seen there
const spot=s=>b.ev(`const el=document.querySelector('${s}'),r=el.getBoundingClientRect();for(let j=1;j<30;j++)for(let i=1;i<30;i++){const x=r.left+r.width*i/30,y=r.top+r.height*j/30;if(x>4&&y>4&&x<innerWidth-4&&y<innerHeight-4&&skFree(document.elementFromPoint(x,y))&&skSeenAt(el,x,y)&&skHitAt(x,y)&&skHitAt(x,y).title==={'.skl-samurai':'The samurai','.skl-paper':'A sheet of paper','.skl-tree':'The great cherry tree'}['${s}'])return [x,y]}return null`);
log('day alive',await go('sakura&skhour=11'));
let p=await spot('.skl-samurai');log('samurai at',p&&p.map(Math.round));
if(p){await click(...p);await sleep(900);await b.shot(out+'-0.jpg');log('1st click busy',await b.ev('return skSamBusy'));for(let k=0;k<60&&await b.ev('return skSamBusy');k++)await sleep(150);
 await click(...p);await sleep(1300);log('2nd click says',await b.ev("return [...document.querySelectorAll('.sksay')].map(e=>e.textContent)"));for(let k=0;k<70&&await b.ev('return skSamBusy');k++)await sleep(150);
 await click(...p);await sleep(4300);await b.shot(out+'-1.jpg');log('3rd click says',await b.ev("return [...document.querySelectorAll('.sksay')].map(e=>e.textContent)"))}
p=await spot('.skl-paper');log('paper at',p&&p.map(Math.round));if(p){await click(...p);await sleep(900);await b.shot(out+'-2.jpg');log('paper',await b.ev("return document.querySelector('.skl-paper').className"))}
p=await spot('.skl-tree');log('tree at',p&&p.map(Math.round));if(p){await click(...p);await sleep(300);log('petals',await b.ev('return skPetals.length'))}
await b.ev("CODES.normal();return 1");await sleep(1500);log('left: canvas',await b.ev("return !!document.querySelector('.skgl')+' '+document.body.className"));
await b.ev("CODES.kojiro();return 1");let k=0;for(;k<80&&!await b.ev('return skLive.ready()');k++)await sleep(100);log('back alive',await b.ev('return skLive.ready()+" "+document.body.dataset.phase'));
log('errors',await b.ev('return JSON.stringify(ER)'),b.logs.join('|').slice(0,800));await b.close();process.exit(0)
