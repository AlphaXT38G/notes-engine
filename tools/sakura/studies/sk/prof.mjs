import {open,sleep} from '../cdp.mjs';import {resolve} from 'node:path';
const b=await open({});await b.send('Page.navigate',{url:'file:///'+resolve('sakura-maquette.html').replace(/\\/g,'/')});
for(let i=0;i<200;i++){await sleep(50);try{if(await b.ev('return !!window.READY'))break}catch{}}await sleep(800);
await b.send('Profiler.enable');await b.send('Profiler.start');await sleep(3000);const {profile:p}=await b.send('Profiler.stop');
const s={},dt=p.timeDeltas,by=new Map(p.nodes.map(n=>[n.id,n]));p.samples.forEach((x,i)=>{const n=by.get(x).callFrame,k=n.functionName+':'+n.lineNumber;s[k]=(s[k]||0)+dt[i]/1000});
console.log(Object.entries(s).sort((a,b)=>b[1]-a[1]).slice(0,16).map(a=>a[0]+' '+a[1].toFixed(0)).join('\n'));
console.log(await b.ev(`FREEZE=1;const c=document.createElement('canvas');const g=c.getContext('webgl');const e=g&&g.getExtension('WEBGL_debug_renderer_info');return g?g.getParameter(e.UNMASKED_RENDERER_WEBGL):'none'`));await b.close();process.exit(0)
