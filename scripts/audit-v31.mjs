import {readFile,writeFile,mkdir,stat} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const old=JSON.parse(await readFile('docs/gp-world-3/asset-files.json','utf8'));
const files=[];for(const asset of old){const retired=asset.path==='/assets/character/dance.webp';const path=retired?'private/checkpoints/v31-retired/dance.webp':`public${asset.path}`;const bytes=await readFile(path);const sha256=createHash('sha256').update(bytes).digest('hex');files.push({...asset,path:asset.path,sha256,unchanged:asset.sha256===sha256,public:!retired,approvedForV31:!retired});}
if(files.some(f=>!f.unchanged))throw Error('Approved artwork changed unexpectedly.');
const checkpoint=JSON.parse(await readFile('private/checkpoints/portfolio-v3-before-living-studio-v31.json','utf8'));
const report={date:'2026-11-30',scope:'Local refinement; no external uploads or deployment',checkpoint,publicAssetCount:files.filter(f=>f.public).length,publicAssetBytes:files.filter(f=>f.public).reduce((n,f)=>n+f.bytes,0),allPreservedFilesUnchanged:true,retired:'Only public/assets/character/dance.webp; recovered in the checkpoint and private retirement folder',files};
await mkdir('docs/gp-world-3.1',{recursive:true});await writeFile('docs/gp-world-3.1/preservation-audit.json',JSON.stringify(report,null,2));console.log(JSON.stringify({unchanged:files.length,public:report.publicAssetCount,bytes:report.publicAssetBytes,retired:1}));
await stat('public/gouri-parvathy-resume.pdf');
