import {open,sleep} from '../cdp.mjs';import {resolve} from 'node:path';
const b=await open({w:1440,h:900});await b.send('Page.navigate',{url:'file:///'+resolve(''+(process.env.F||'sakura-maquette.html')+'').replace(/\\/g,'/')});
for(let i=0;i<200;i++){await sleep(200);try{if(await b.ev('return !!window.READY'))break}catch{}}
await b.ev("document.querySelector('nav').style.display='none'");
for(const a of process.argv.slice(2)){const [n,t,o]=a.split('|');await b.ev(`SHOT(${t},${o})`);await sleep(60);await b.shot(n+'.jpg')}
console.log(b.logs.join('\n'),b.events.filter(e=>e.method==='Runtime.consoleAPICalled').map(e=>e.params.args.map(a=>a.value).join(' ')).join(', '));await b.close();process.exit(0)
