// The music players, for real, in a browser of its own (sound off): does the time of what plays move?
//   node check.mjs <address of the site> screens     every screen: play, the next track, pause, back to another screen
//   node check.mjs <address of the site> deck <n/m>  the day's cassette deck: every tape, part n of m
// A line per track: what plays, and after how long. YouTube may put an ad first: it is then said.
import {open,sleep} from '../sakura/studies/cdp.mjs';
const [url='http://localhost:8781/',what='screens',part='1/1']=process.argv.slice(2),b=await open({w:1500,h:900}),t0=Date.now();
await b.send('Page.addScriptToEvaluateOnNewDocument',{source:`window.AUD=[];{const p=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){if(!AUD.includes(this))AUD.push(this);return p.call(this)}}
window.NOW=()=>{const a=AUD.filter(x=>!x.paused&&x.src).map(x=>({s:x.src.split('/').slice(-2).join('/'),t:x.currentTime,m:x.muted}));if(typeof YT_SLOTS!=='undefined')for(const k in YT_SLOTS){const p=YT_SLOTS[k];if(p.want==='play')a.push({s:'yt '+k+' '+p.id,t:p.state==='playing'?p.time:0,m:!p.sound,st:p.state+(p.ad?' AD':'')})}return a}`});
let bad=0;const say=(ok,...a)=>{if(!ok)bad++;console.log(ok?'ok ':'BAD',...a)};
const now=()=>b.ev('return NOW()');
// waits until the main source moves; tells what it saw
const moves=async(name,max=22000)=>{const s=Date.now();let l=[],from={},seen='';while(Date.now()-s<max){l=await now();const m=l.filter(x=>!x.s.startsWith('yt clip'));for(const x of m){if(/AD/.test(x.st||''))seen=' (ad first)';if(from[x.s]===undefined)from[x.s]=x.t;else if(x.t>from[x.s]+.2){say(m.length===1,name,'|',x.s,x.m?'MUTED':'','| '+((Date.now()-s)/1000).toFixed(1)+' s'+seen,m.length>1?'SEVERAL AT ONCE '+JSON.stringify(m):'');return true}}await sleep(250)}say(false,name,'nothing moves',JSON.stringify(l)+seen);return false};
const still=async(name)=>{await sleep(900);const a=await now();await sleep(500);const c=await now();const m=c.filter(x=>{const y=a.find(z=>z.s===x.s);return y&&x.t>y.t});say(!m.length,name,m.length?JSON.stringify(m):'')};
const click=e=>b.ev(`const q=${e};if(q)q.click();return !!q`);
if(what==='screens'){
 const next={'evening':'jazzSleeves[jazzNextAt()]','christmas':"document.querySelectorAll('.xsleeve')[(carolsAt+1)%XMAS_TRACKS.length]",'halloween':"document.querySelector('#hwshelf button')",'sakura':"document.querySelector('.skflower:not(.live)')",'epic':null,'calm':null,'metal':null};
 for(const s of (process.env.ONLY||'evening,christmas,halloween,sakura,epic,calm,metal').split(',')){
  await b.go(url+'?screen='+s);await sleep(1500);
  const pl=(await now()).length;if(!pl)await click('musicButtons.find(b=>b.isConnected)');else{await b.click(750,4);await sleep(300)}
  await moves(s+' play'+(pl?' (by itself)':''));
  if(next[s]){const had=await click(next[s]);if(!had)console.log('   no other track found for',s);else{await sleep(3200);await moves(s+' next')}}
  await click('musicButtons.find(b=>b.isConnected)');await still(s+' paused');
  await click('musicButtons.find(b=>b.isConnected)');await moves(s+' again');
  await b.ev("CODES.normal();return 1");await sleep(2500);await still(s+' left for the day');
 }
}else{
 const [n,m]=part.split('/').map(Number);await b.go(url+'?screen=0');await sleep(600);
 const L=(await b.ev("const seen={},o=[];TAPE_BANDS.forEach((d,i)=>d.tapes.forEach((t,j)=>{const k=tapeId(t);if(!seen[k]){seen[k]=1;o.push([i,j,d.short+' '+t.name])}}));return o")).filter((x,i)=>i%m===n-1);
 for(const [i,j,name] of L){await b.ev(`swapTape(${i},${j});return 1`);await sleep(1900);await moves(name)}
 await click("tapeKey('play')");await still('deck paused');
}
console.log(bad?bad+' BAD':'all good',((Date.now()-t0)/1000|0)+' s','| errors:',b.logs.join(' | ').slice(0,600)||'none');await b.close();process.exit(0);
