// rules.js in a browser of its own: node rules.mjs <part: 0 to 4 (one fighter each) or 5 (the rest)>; ALL=1 lists what passed
import {open,sleep} from '../studies/cdp.mjs';import {duel} from './page.mjs';import {readFileSync} from 'node:fs';
const b=await open({w:900,h:560});await duel(b);
await b.ev("window.ER=[];addEventListener('error',e=>ER.push(e.message));window.requestAnimationFrame=()=>0;window.PART="+(process.argv[2]||0)+";return 1");
const r=JSON.parse(await b.ev('return '+readFileSync('rules.js','utf8').replace(/\r/g,'').replace(/^(\/\/.*\n)+/,'')));
console.log('OK',r.ok.length,'| KO',r.KO.length,r.KO.join(' ; '),'| errors',r.ER.join(' '));if(process.env.ALL)console.log(r.ok.join('\n'));console.log(b.logs.join('\n').slice(0,600));await b.close();process.exit(0)
