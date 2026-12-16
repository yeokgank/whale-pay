import {spawn} from 'node:child_process';import {writeFileSync} from 'node:fs';
const [,,bin,size,samples,...kinds]=process.argv,D=process.cwd(),z=m=>new Promise(r=>setTimeout(r,m));
const c=spawn(bin,['--headless','--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--remote-debugging-port=9334',`--user-data-dir=${D}/prof`,`file://${D}/i.html`],{stdio:'ignore'});
try{let t;for(let i=0;i<40&&!t;i++){await z(300);try{t=(await(await fetch('http://127.0.0.1:9334/json')).json()).find(x=>x.type==='page')}catch{}}
const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const w=new Map();ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id)w.get(m.id)(m);else if(m.method==='Runtime.consoleAPICalled')console.log(m.params.args.map(a=>a.value).join(' ').slice(0,500))};
const cmd=(method,params={})=>new Promise(r=>{w.set(++n,r);ws.send(JSON.stringify({id:n,method,params}))});const ev=async x=>{const r=await cmd('Runtime.evaluate',{expression:x,awaitPromise:true,returnByValue:true});return r.result.exceptionDetails?'ERR '+r.result.exceptionDetails.exception?.description:r.result.result.value};
await cmd('Runtime.enable');await z(800);
for(const k of kinds){const u=await ev(`run('${k}',${size},${samples})`);if(!u?.startsWith('data:')){console.log(k,u);continue}writeFileSync(`${k}.png`,Buffer.from(u.split(',')[1],'base64'));console.log(k,await ev('info'))}
}finally{c.kill()}
