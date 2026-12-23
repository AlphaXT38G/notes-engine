import {open,sleep} from '../cdp.mjs';
const b=await open({});await b.go('file:///C:/Users/PC/Desktop/projects/notes/notes_ba5/dist/index.html?screen=sakura');await sleep(3500);
await b.ev(`for(const e of document.body.children)if(e.id!=='skscene')e.style.visibility='hidden'`);await sleep(600);await b.shot('old.jpg');await b.close();process.exit(0)
