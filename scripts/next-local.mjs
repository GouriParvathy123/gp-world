import {spawn} from 'node:child_process';
import http from 'node:http';
import net from 'node:net';
import {fileURLToPath} from 'node:url';
const mode=process.argv[2]||'dev',args=process.argv.slice(3),portIndex=args.indexOf('--port'),port=portIndex>=0?Number(args[portIndex+1]):3000;
if(!['dev','start','build'].includes(mode)||!Number.isInteger(port)||port<1024||port>65535)throw new Error('Use dev/start/build and an optional --port from 1024 to 65535.');
if(mode!=='build'){
  const free=await new Promise(resolve=>{const server=net.createServer();server.once('error',()=>resolve(false));server.listen(port,'127.0.0.1',()=>server.close(()=>resolve(true)));});
  if(!free){const isPortfolio=await new Promise(resolve=>{const req=http.get(`http://127.0.0.1:${port}`,response=>{let body='';response.on('data',c=>body+=c);response.on('end',()=>resolve(response.statusCode===200&&body.includes('GP_WORLD')));});req.setTimeout(10000,()=>{req.destroy();resolve(false);});req.on('error',()=>resolve(false));});if(isPortfolio){console.log(`GP_WORLD is already running at http://localhost:${port}. Reusing the existing server; no second instance was started.`);process.exit(0);}console.error(`Port ${port} is occupied by another or unresponsive service. Stop the relevant server in its own terminal, or choose another local port. No process was terminated.`);process.exit(1);}
}
const cli=new URL('../node_modules/next/dist/bin/next',import.meta.url);
const child=spawn(process.execPath,[fileURLToPath(cli),mode,...(mode==='build'?[]:['--hostname','127.0.0.1','--port',String(port)])],{stdio:'inherit',env:{...process.env,NEXT_TELEMETRY_DISABLED:'1'}});
child.on('exit',code=>process.exit(code??0));process.on('SIGINT',()=>child.kill('SIGINT'));process.on('SIGTERM',()=>child.kill('SIGTERM'));
