import {readFile,writeFile,mkdir,stat} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const hash=b=>createHash('sha256').update(b).digest('hex');
const old=JSON.parse(await readFile('docs/gp-world-3.1/preservation-audit.json','utf8')),files=[];
for(const asset of old.files.filter(a=>a.public)){const bytes=await readFile('public'+asset.path);files.push({path:asset.path,bytes:bytes.length,sha256:hash(bytes),unchanged:hash(bytes)===asset.sha256});}
const facts=hash(await readFile('content/portfolio.ts')),factsUnchanged=facts==='29033b2577420d1ca2185c40d86fdc9a1f3113218008aaee215a6dd30a3f549c';
let dancePublic=false;try{await stat('public/assets/character/dance.webp');dancePublic=true;}catch{}
const checkpoint=JSON.parse(await readFile('private/checkpoints/portfolio-v31-before-gp-world-4.json','utf8'));
const result={date:'2026-12-01',checkpoint,publicAssetCount:files.length,publicAssetBytes:files.reduce((n,a)=>n+a.bytes,0),factsSha256:facts,factsUnchanged,dancePublic,files};
await mkdir('docs/gp-world-4',{recursive:true});await writeFile('docs/gp-world-4/preservation-audit.json',JSON.stringify(result,null,2));
if(!factsUnchanged||dancePublic||files.some(a=>!a.unchanged))throw Error('Preservation audit failed');console.log(JSON.stringify({unchangedAssets:files.length,bytes:result.publicAssetBytes,factsUnchanged,dancePublic}));
