import {spawn} from 'node:child_process';
const url='http://127.0.0.1:4317';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function version(){try{let r=await fetch(url+'/api/version',{signal:AbortSignal.timeout(1200)});return r.headers.get('content-type')?.includes('application/json')?(await r.json()).version:'old'}catch{return null}}
function open(){let p=spawn('cmd.exe',['/d','/c','start','',url],{stdio:'ignore',windowsHide:true});p.unref()}
let v=await version();
if(v&&v!=='instant-1'){console.log('A porta 4317 está ocupada por uma versão anterior. Feche a janela do BLOCKWORLD antigo e tente novamente.');process.exit(1)}
if(v==='instant-1'){open();process.exit(0)}
let child=spawn(process.execPath,['server/index.js'],{stdio:'inherit',cwd:process.cwd()});
let exited=false;child.on('exit',()=>{exited=true});
for(let i=0;i<40;i++){await sleep(250);if(await version()==='instant-1'){open();break}if(exited)break}
if(exited)console.log('O servidor não iniciou. Confira a mensagem acima.');
process.on('SIGINT',()=>child.kill());process.on('SIGTERM',()=>child.kill());
