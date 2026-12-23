// Plays one of the three small duels to its end (the fight: match.mjs), well or badly: node bot.mjs <out> <duel> <good|bad> [seconds]
import {open,sleep} from '../studies/cdp.mjs';import {resolve} from 'node:path';
const [out,id,how,max]=process.argv.slice(2),good=how==='good',b=await open({w:1440,h:810});
await b.send('Page.addScriptToEvaluateOnNewDocument',{source:"window.ER=[];addEventListener('error',e=>ER.push(e.message+' @'+e.lineno+':'+e.colno))"});
await b.send('Page.navigate',{url:'file:///'+resolve('duel.html').replace(/\\/g,'/')+(process.env.Q||'')+'#'+id});for(let i=0;i<80;i++){await sleep(150);try{if(await b.ev('return !!window.READY'))break}catch{}}
await b.ev("document.querySelector('#card button').click();return 1");
// the bot lives in the page: real events, sent at each image
await b.ev(`const id='${id}',good=${good};const P=(t,x,y)=>dispatchEvent.call(document.body,new PointerEvent(t,{bubbles:true,clientX:x,clientY:y,pointerType:'mouse',pointerId:1})),K=(t,c)=>document.body.dispatchEvent(new KeyboardEvent(t,{bubbles:true,code:c}));const tap=(c,ms=50)=>{K('keydown',c);setTimeout(()=>K('keyup',c),ms)};let last=0,n=0,held=null;const hold=c=>{if(held===c)return;if(held)K('keyup',held);held=c;if(c)K('keydown',c)};
const slash=(x1,y1,x2,y2)=>{P('pointerdown',x1,y1);for(let i=1;i<=8;i++)P('pointermove',x1+(x2-x1)*i/8,y1+(y2-y1)*i/8);P('pointerup',x2,y2)};
const f=()=>{const s=DUEL(),t=performance.now();if(!s||s.done)return;requestAnimationFrame(f);n++;
 if(id==='faceaface'){if(good?s.st==='go':s.st==='wait'&&t-last>4200){if(t-last>400){last=t;setTimeout(()=>tap('Space'),good?120:0)}}}
 if(id==='parades'&&good){if(s.open>0){if(t-last>260){last=t;slash(500,250,980,560)}}else for(const c of s.cuts)if(c.left<.2&&t-last>120){last=t;const x=(c.l[0]+c.l[2])/2,y=(c.l[1]+c.l[3])/2,a=c.a+1.57;slash(x-Math.cos(a)*150,y-Math.sin(a)*150,x+Math.cos(a)*150,y+Math.sin(a)*150);break}}
 if(id==='lames'&&good){let best=null,bs=-1e9;for(let i=0;i<60;i++){const r=i?Math.random()*220:0,a=Math.random()*6.28,x=Math.min(1380,Math.max(60,s.x+Math.cos(a)*r)),y=Math.min(760,Math.max(50,s.y+Math.sin(a)*r));let m=400;for(const c of s.cuts)m=Math.min(m,Math.abs((x-c[0])*Math.sin(c[2])-(y-c[1])*Math.cos(c[2]))*(c[3]<.25?1:1.6));const q=Math.min(m,70)*10-r*.4-Math.hypot(x-720,y-420)*.05;if(q>bs){bs=q;best=[x,y]}}P('pointermove',...best);if(s.breath>=1)P('pointerdown',...best)}
};f();return 1`);
let pr=0,t0=Date.now(),seen='';for(;Date.now()-t0<(+max||50)*1000;){await sleep(700);const s=await b.ev('return DUEL()');const k=JSON.stringify({...s,cuts:0});if(s.done){console.log(id,how,'done',((Date.now()-t0)/1000).toFixed(0)+'s',k);await sleep(500);await b.shot(out+'-end0.jpg');await sleep(3800);await b.shot(out+'-end.jpg');console.log(id,how,'over after',((Date.now()-t0)/1000).toFixed(0)+'s',k,'|',await b.ev("return document.querySelector('#card div').innerText.replace(/\\n+/g,' / ')"));seen=1;break}if(Date.now()-pr>9000){pr=Date.now();console.log(id,((pr-t0)/1000|0)+'s',k)}seen=k}
if(seen!==1)console.log(id,how,'not over',seen);console.log('errors',await b.ev('return JSON.stringify([...new Set(ER)])'));await b.close();process.exit(0)
