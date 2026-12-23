import {open,sleep} from '../cdp.mjs';
const U=new URL('page-',import.meta.url).href,N=process.argv.slice(2);
const b=await open({});for(const n of N){await b.go(U+n+'.html?screen=evening');await sleep(1800);await b.ev("document.querySelector('h1').style.animation='none'");await b.shot('big/'+n+'-notes.jpg')}
if(b.logs.length)console.log(b.logs.join('|').slice(0,300));await b.close();process.exit(0)
