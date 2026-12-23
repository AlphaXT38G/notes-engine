import {open,sleep} from '../studies/cdp.mjs';import {resolve} from 'node:path';
const [out,...L]=process.argv.slice(2);const b=await open({w:1100,h:800});await b.send('Page.navigate',{url:'file:///'+resolve('sakura-decoupe.html').replace(/\\/g,'/')});
let ok;for(let i=0;i<100;i++){await sleep(150);try{if(ok=await b.ev('return !!window.READY'))break}catch{}}
if(!ok)console.log('not ready');else{await b.ev("document.querySelector('nav').style.display='none'");for(const [i,a] of L.entries()){const [n,s,o]=a.split('|');await b.ev(`return SHOT(${n?`'${n}'`:null},${s},${o||'{}'})`);await sleep(60);await b.shot(`${out}-${i}.jpg`)}}
console.log(b.logs.join('\n').slice(0,1500));await b.close();process.exit(0)
