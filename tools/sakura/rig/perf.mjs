// How the sakura screen runs: node perf.mjs <base url> <w> <h> [cpu slowdown]. The still pictures (no
// WebGL) then the living ones, one after the other in the same browser, so that a busy computer
// weighs on both: the long tasks of the load, images a second, time spent by the page on each.
import {open,sleep} from '../studies/cdp.mjs';
const [base,w,h,slow]=process.argv.slice(2);const b=await open({w:+w,h:+h});
await b.ev("document.createElement('canvas').getContext('webgl');return 1");  // the browser's first 3D context, slow, is not ours
if(slow)await b.send('Emulation.setCPUThrottlingRate',{rate:+slow});
for(const still of [1,0]){
 const id=(await b.send('Page.addScriptToEvaluateOnNewDocument',{source:`window.LT=[];new PerformanceObserver(l=>l.getEntries().forEach(e=>LT.push(Math.round(e.duration)))).observe({entryTypes:['longtask']});window.F=0;window.C=0;const R=requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>R(t=>{const a=performance.now();f(t);C+=performance.now()-a;if(f.name==='skFrame')F++});${still?'delete window.WebGLRenderingContext;window.WebGLRenderingContext=undefined;':''}`})).identifier;
 await b.send('Page.navigate',{url:`${base}?screen=sakura&skhour=11`});
 for(let k=0;k<100;k++){await sleep(100);try{if(await b.ev(`return typeof skLive!=="undefined"&&(${still}?document.readyState==='complete':skLive.ready())`))break}catch{}}
 console.log(still?'STILL':'ALIVE','ready at',await b.ev('return Math.round(performance.now())'),'ms');await sleep(1200);
 console.log('  long tasks',await b.ev('return LT.join(" ")'));
 const run=async(n,ms)=>{const q='[F,performance.now(),C]';const a=await b.ev(`${n?`skLive.act('${n}');`:''}return ${q}`);await sleep(ms);const c=await b.ev('return '+q);const f=c[0]-a[0];console.log('  '+(n||'rest'),Math.round(f/(c[1]-a[1])*1000),'img/s,',((c[2]-a[2])/f).toFixed(1),'ms of page per image')};
 await run('',2500);if(!still){await run('combo',4200);console.log('  canvas',await b.ev("return document.querySelector('.skgl').width"))}
 await b.send('Page.removeScriptToEvaluateOnNewDocument',{identifier:id})}
console.log(b.logs.join('\n').slice(0,1500));await b.close();process.exit(0)
