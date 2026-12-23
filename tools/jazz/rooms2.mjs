import {open,sleep} from '../cdp.mjs';
const part=process.argv[2],tel=false;
const b=await open(tel?{w:390,h:844}:{});const U='file:///C:/Users/PC/Desktop/projects/notes/notes_ba5/dist/index.html?screen=';
const type=w=>b.ev(`for(const k of ${JSON.stringify(w)})document.body.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true}))`);
const st=()=>b.ev(`return JSON.stringify([innerWidth,document.body.dataset.phase,document.body.dataset.room||null,document.querySelectorAll('#jroom img').length,(document.querySelector('#jroom img')||{src:''}).src.split('/').pop()])`);
const ok=(n,s,t)=>console.log(t?'ok  ':'FAIL',n,s);
if(part==='draw'){const seen={};for(let i=0;i<10;i++){await b.go(U+'evening');await sleep(350);const r=JSON.parse(await st())[2];seen[r]=(seen[r]||0)+1}ok('random draw',JSON.stringify(seen),Object.keys(seen).length>=3)}
if(part==='rooms'){await b.go(U+'evening');
await sleep(1200);
for(const [w,n] of [['primo','bar'],['deuxio','salon'],['tertio','stage'],['quarto','fireside'],['primo','bar']]){await type(w);await sleep(1700);const s=await st(),j=JSON.parse(s);ok(w,s,j[2]===n&&j[3]===1&&j[4]===n+(tel?'-phone':'')+'.webp');await b.ev("document.querySelector('h1').style.animation='none'");await b.shot('v/'+(tel?'tel':'pc')+'-'+n+'.jpg')}
}
if(part==='codes'){await b.go(U+'evening');await sleep(1200);{await b.ev(`const q=document.querySelector('input');q.value='tertio';q.form.dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}))`);await sleep(1500);let s=await st();ok('search field',s,s.includes('stage'));
await type('armstrong');await sleep(2500);s=await st();console.log('    armstrong typed again (by the clock)',s);
await b.go(U+'0');await sleep(500);await type('primo');await sleep(800);s=await st();ok('primo by day does nothing',s,JSON.parse(s)[2]===null);
await b.go(U+'0');await type('armstrong');await sleep(2500);s=await st();ok('armstrong opens a room',s,JSON.parse(s)[2]!==null)}
}
if(part==='closing'){await b.go(U+'closing');await sleep(500);await type('primo');await sleep(12500);const s=await st();ok('closing has no room',s,JSON.parse(s)[2]===null&&JSON.parse(s)[3]===0);await b.shot('v/'+(tel?'tel':'pc')+'-closing.jpg');
}
console.log('console:',b.logs.join('|').slice(0,500)||'nothing');await b.close();process.exit(0)
