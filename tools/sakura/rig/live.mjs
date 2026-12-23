import {open,sleep} from '../studies/cdp.mjs';import {resolve} from 'node:path';
const [w,h]=[+process.argv[2],+process.argv[3]];const b=await open({w,h});await b.send('Page.navigate',{url:'file:///'+resolve('sakura-decoupe.html').replace(/\\/g,'/')});
for(let i=0;i<100;i++){await sleep(150);try{if(await b.ev('return !!window.READY'))break}catch{}}
await b.ev("window.E_=[];addEventListener('error',e=>E_.push(e.message));return 1");await sleep(1200);
const r=[];for(const a of ['iai','combo','jump','dash','guard','bow']){await b.ev(`fr_=0;fT=0;window.t0=performance.now();document.querySelector('[data-a=${a}]').click();return A`);await sleep(2600);r.push(a+' '+await b.ev("return Math.round(fr_/(performance.now()-t0)*1000)+' img/s, '+(fT/fr_).toFixed(1)+' ms'"));await b.ev('A=null;AT=0;return 1')}
for(const a of ['parts','slow','gust','night','zoom'])await b.ev(`document.querySelector('[data-a=${a}]').click();return 1`);await sleep(700);
console.log(w+'x'+h,r.join(' | '),'erreurs',JSON.stringify(await b.ev('return E_')),b.logs.join(' ').slice(0,600));await b.close();process.exit(0)
