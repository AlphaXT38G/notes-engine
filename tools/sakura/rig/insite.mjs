// The site's sakura screen, captured: node insite.mjs <base url> <out> <w> <h> 'query|action|seconds' ...
import {open,sleep} from '../studies/cdp.mjs';
const [base,out,w,h,...L]=process.argv.slice(2);const T0=Date.now();const b=await open({w:+w,h:+h});
for(const [i,a] of L.entries()){const [q,act,s]=a.split('|');await b.send('Page.navigate',{url:`${base}?screen=${q}`});let ok=false;
 for(let k=0;k<60&&!ok;k++){await sleep(150);try{ok=await b.ev('return typeof skLive!=="undefined"&&skLive.ready()')}catch{}}
 await b.ev("window.LOST=0;const c=document.querySelector('.skgl');c&&c.addEventListener('webglcontextlost',()=>LOST++);return 1");await sleep(700);if(act)await b.ev(`return skLive.act('${act}')`);await sleep(+s*1000||300);await b.shot(`${out}-${i}.jpg`);
 console.log(((Date.now()-T0)/1000).toFixed(1)+'s',a,'live',ok,'after',await b.ev("return skLive.ready()+' lost '+LOST+' broken '+[...document.querySelectorAll('.skl')].filter(i=>i.src&&i.complete&&!i.naturalWidth).map(i=>i.src)"))}
console.log(b.logs.join('\n').slice(0,2500));await b.close();process.exit(0)
