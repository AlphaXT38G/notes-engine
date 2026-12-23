// rules.js in a browser of its own: node rules.mjs <part: 0, 1 (two fighters each) or 2 (the rest)>
import {open,sleep} from '../studies/cdp.mjs';import {resolve} from 'node:path';import {readFileSync} from 'node:fs';
const b=await open({w:900,h:560});await b.send('Page.navigate',{url:'file:///'+resolve('duel.html').replace(/\\/g,'/')+'#profil'});for(let i=0;i<200;i++){await sleep(150);try{if(await b.ev('return !!(window.DUEL&&DUEL()&&DUEL().phase)'))break}catch{}}
await b.ev("window.ER=[];addEventListener('error',e=>ER.push(e.message));window.requestAnimationFrame=()=>0;window.PART="+(process.argv[2]||0)+";return 1");
const r=JSON.parse(await b.ev('return '+readFileSync('rules.js','utf8').replace(/^(\/\/.*\n)+/,'')));
console.log('OK',r.ok.length,'| KO',r.KO.length,r.KO.join(' ; '),'| errors',r.ER.join(' '));if(process.env.ALL)console.log(r.ok.join('\n'));console.log(b.logs.join('\n').slice(0,600));await b.close();process.exit(0)
