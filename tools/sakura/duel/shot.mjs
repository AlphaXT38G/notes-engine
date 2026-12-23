// Plays a little of each duel and takes pictures: node shot.mjs <w> <h> <out> <duel>...
import {open,sleep} from '../studies/cdp.mjs';import {resolve} from 'node:path';
const [w,h,out,...ids]=process.argv.slice(2),b=await open({w:+w,h:+h});
if(+w<700)await b.send('Emulation.setDeviceMetricsOverride',{width:+w,height:+h,deviceScaleFactor:1.5,mobile:true}),await b.send('Emulation.setTouchEmulationEnabled',{enabled:true});
await b.send('Page.addScriptToEvaluateOnNewDocument',{source:"window.ER=[];addEventListener('error',e=>ER.push(e.message+' @'+e.lineno+':'+e.colno));addEventListener('unhandledrejection',e=>ER.push('promise '+(e.reason&&e.reason.stack||e.reason)))"});
const key=async(code,ms=60)=>{await b.send('Input.dispatchKeyEvent',{type:'keyDown',code,key:code});await sleep(ms);await b.send('Input.dispatchKeyEvent',{type:'keyUp',code,key:code})};
const mouse=(type,x,y)=>b.send('Input.dispatchMouseEvent',{type,x,y,button:type==='mouseMoved'?'none':'left',buttons:1,clickCount:1});
const go=async id=>{await b.send('Page.navigate',{url:'about:blank'});await b.send('Page.navigate',{url:'file:///'+resolve('duel.html').replace(/\\/g,'/')+(id?'#'+id:'')});for(let i=0;i<80;i++){await sleep(150);try{if(await b.ev('return !!window.READY'))break}catch{}}await sleep(500)};
const fps=async(ms)=>{await b.ev('window.N_=0;window.Z_=performance.now();if(!window.L_){L_=1;(function f(){N_++;requestAnimationFrame(f)})()}return 1');await sleep(ms);return b.ev('return Math.round(N_/(performance.now()-Z_)*1000)')};
for(const id of ids){if(id==='menu'){await go('');await b.shot(out+'-menu.jpg')}else{await go(id);await b.shot(`${out}-${id}-0.jpg`);await b.ev("document.querySelector('#card button').click();return 1");
 if(id==='faceaface'){await sleep(1200);await b.shot(`${out}-${id}-1.jpg`);for(let i=0;i<300;i++){await sleep(15);if(await b.ev("return document.querySelector('#kanji').textContent==='斬'"))break}await key('Space');await sleep(150);await b.shot(`${out}-${id}-2.jpg`)}
 if(id==='parades'){for(let i=0;i<3;i++){await sleep(1500);await b.shot(`${out}-${id}-${i+1}.jpg`)}}
 if(id==='lames'){for(let i=0;i<3;i++){await mouse('mouseMoved',w*(.4+.1*i),h*.5);await sleep(1500);await b.shot(`${out}-${id}-${i+1}.jpg`)}}
 if(id==='profil'){await sleep(1500);await b.shot(`${out}-${id}-1.jpg`);b.send('Input.dispatchKeyEvent',{type:'keyDown',code:'ArrowRight',key:'ArrowRight'});await sleep(500);await b.shot(`${out}-${id}-2.jpg`);await b.send('Input.dispatchKeyEvent',{type:'keyUp',code:'ArrowRight',key:'ArrowRight'});await key('KeyX');await sleep(120);await b.shot(`${out}-${id}-3.jpg`);await key('ArrowUp');await sleep(200);await b.shot(`${out}-${id}-4.jpg`)}
 console.log(id,'fps',await fps(1200))}
 console.log(id,'errors',await b.ev('return JSON.stringify([...new Set(ER)])'),b.logs.splice(0).join('|').slice(0,500))}
await b.close();process.exit(0)
