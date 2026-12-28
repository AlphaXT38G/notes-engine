// small CDP driver: a headless Chrome of our own (own profile, own port)
import {spawn,execFileSync} from 'node:child_process'; import {writeFileSync,readFileSync,mkdtempSync,rmSync} from 'node:fs'; import {tmpdir} from 'node:os'; import {join} from 'node:path';
export const sleep=ms=>new Promise(r=>setTimeout(r,ms));
// Two browsers at a time on this computer, whoever starts them: the next one waits for a place (a file holding its owner's process id)
const alive=pid=>{try{process.kill(pid,0);return true}catch{return false}};
// a script killed from outside (a time limit) leaves its browser open: whoever finds its place closes it, once sure that it is that one (its profile's folder)
const orphan=(pid,dir)=>{if(!pid||!dir||!alive(+pid))return;try{execFileSync('powershell',['-NoProfile','-Command',`$p=Get-CimInstance Win32_Process -Filter 'ProcessId=${+pid}';if($p -and $p.CommandLine.Contains('${dir.replace(/'/g,"''")}')){Stop-Process -Id ${+pid} -Force}`],{stdio:'ignore',timeout:15000})}catch{}};
const mine=f=>{try{return readFileSync(f,'utf8').split('\n')[0]===String(process.pid)}catch{return false}};
async function place(){for(;;){for(const i of[0,1]){const f=join(tmpdir(),`cdp-place-${i}`);
    try{writeFileSync(f,String(process.pid),{flag:'wx'});return{leave:()=>{try{if(mine(f))rmSync(f)}catch{}},own:(pid,dir)=>{if(mine(f))writeFileSync(f,`${process.pid}\n${pid}\n${dir}`)}}}
    catch{try{const[o,pid,dir]=readFileSync(f,'utf8').split('\n');if(!alive(+o)){orphan(pid,dir);rmSync(f)}}catch{}}}
  await sleep(200+Math.random()*200)}}
export async function open({w=1440,h=900,mobile=false,throttle=1,port=9400+Math.floor(Math.random()*500)}={}){
  const seat=await place();process.on('exit',seat.leave);
  const dir=mkdtempSync(join(tmpdir(),'cdp-'));
  const pr=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new',`--remote-debugging-port=${port}`,`--user-data-dir=${dir}`,'--no-first-run','--mute-audio','--hide-scrollbars',...(process.env.GPU?['--use-angle=d3d11','--enable-gpu']:[]),`--window-size=${w},${h}`,'about:blank'],{stdio:'ignore'});seat.own(pr.pid,dir);
  // the browser never outlives the script: killed at its end, and after 50 s whatever happens
  process.on('exit',()=>{try{pr.kill()}catch{}});setTimeout(()=>{console.log('WATCHDOG');process.exit(1)},+(process.env.MAXMS||50000)).unref();
  let t; for(let i=0;i<300;i++){try{t=(await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x=>x.type==='page');if(t)break}catch{} await sleep(150)}
  const ws=new WebSocket(t.webSocketDebuggerUrl); await new Promise(r=>ws.onopen=r);
  let n=0; const wait=new Map(), logs=[], reqs=[], events=[];
  ws.onmessage=m=>{const d=JSON.parse(m.data); if(d.id){const w=wait.get(d.id);wait.delete(d.id);d.error?w[1](new Error(JSON.stringify(d.error))):w[0](d.result)} else {
    if(d.method==='Runtime.exceptionThrown')logs.push('EXC '+(d.params.exceptionDetails.exception?.description||d.params.exceptionDetails.text).slice(0,300));
    if(d.method==='Runtime.consoleAPICalled'&&d.params.type==='error')logs.push('ERR '+d.params.args.map(a=>a.value).join(' ').slice(0,200));
    if(d.method==='Network.requestWillBeSent')reqs.push(d.params.request.url); events.push(d)}};
  const send=(method,params={})=>new Promise((a,b)=>{const id=++n;wait.set(id,[a,b]);ws.send(JSON.stringify({id,method,params}))});
  for(const d of ['Page','Runtime','Network','Performance'])await send(d+'.enable');
  await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:mobile?2:1,mobile});
  if(mobile)await send('Emulation.setTouchEmulationEnabled',{enabled:true});
  if(throttle>1)await send('Emulation.setCPUThrottlingRate',{rate:throttle});
  const ev=async x=>{const r=await send('Runtime.evaluate',{expression:`(async()=>{${x}})()`,awaitPromise:true,returnByValue:true,userGesture:true});if(r.exceptionDetails)throw new Error(r.exceptionDetails.exception?.description);return r.result.value};
  return {send,ev,logs,reqs,events,go:async u=>{await send('Page.navigate',{url:u});for(let i=0;i<60;i++){await sleep(150);try{if(await ev(`return location.href!=='about:blank'&&document.readyState==='complete'&&!!document.body.querySelector('footer')`))break}catch{}}await sleep(500)},
    shot:async f=>writeFileSync(f,Buffer.from((await send('Page.captureScreenshot',{format:'jpeg',quality:80})).data,'base64')),
    click:async(x,y)=>{for(const type of ['mousePressed','mouseReleased'])await send('Input.dispatchMouseEvent',{type,x,y,button:'left',clickCount:1})},
    close:async()=>{ws.close();pr.kill();seat.leave();await sleep(400);try{rmSync(dir,{recursive:true,force:true})}catch{}}};
}
