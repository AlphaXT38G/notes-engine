import {open,sleep} from '../cdp.mjs';import {resolve} from 'node:path';import {writeFileSync} from 'node:fs';
const b=await open({});await b.send('Page.navigate',{url:'file:///'+resolve('dev.html').replace(/\\/g,'/')});
for(let i=0;i<220;i++){await sleep(200);try{if(await b.ev('return !!window.READY'))break}catch{}}
const s=await b.ev(`window.FREEZE=1;const go=v=>v instanceof HTMLCanvasElement?v.toDataURL('image/webp',.86):v instanceof Float32Array?Array.from(v,x=>Math.round(x)):Array.isArray(v)?v.map(go):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).filter(([k])=>k!=='gb').map(([k,x])=>[k,go(x)])):v;return JSON.stringify(go(LY))`);
writeFileSync('baked.js','window.BAKED='+s+';\n');console.log((s.length/1e6).toFixed(2)+' MB',b.logs.join());await b.close();process.exit(0)
