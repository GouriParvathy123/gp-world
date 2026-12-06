// Ingest an actual generated PNG. This never creates, resizes, recolours or approves artwork.
import {readFile,writeFile,mkdir,copyFile,access} from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import {collection,originalFiles,hash} from './outfit-pack-common.mjs';
const [id,name,input]=process.argv.slice(2);if(!collection.some(o=>o.id===id&&id!=='original')||!input||!name||!originalFiles.includes(name+'.webp')&&!(id==='vibe-coding'&&name==='coding'))throw Error('Use: node scripts/import-outfit-asset.mjs outfit-id asset-basename actual-generated.png');
const root=`private/assets/outfit-packs/${id}`,progress=JSON.parse(await readFile(root+'/progress.json','utf8')),a=progress.assets[name+'.webp'];if(!a)throw Error('Prepare the outfit first');
const bytes=await readFile(input),meta=await sharp(bytes).metadata(),stats=await sharp(bytes).stats();
if(meta.format!=='png'||meta.width!==a.width||meta.height!==a.height||!meta.hasAlpha||stats.isOpaque)throw Error(`Expected genuinely transparent ${a.width} x ${a.height} PNG; artwork must be corrected before import`);
const rgba=await sharp(bytes).ensureAlpha().raw().toBuffer();for(const pixel of [0,meta.width-1,meta.width*(meta.height-1),meta.width*meta.height-1])if(rgba[pixel*4+3]!==0)throw Error('Artwork corners must be fully transparent; partly opaque generated backdrops are not acceptable');
for(const file of originalFiles){const source=await readFile('private/assets/gp-world-3/masters/character/'+file.replace('.webp','.png'));if(hash(source)===hash(bytes))throw Error('Original artwork cannot be presented as a generated outfit');}
if(id==='vibe-coding'){const ref=progress.approvedOutfitReference;if(!ref?.sha256||hash(await readFile(ref.path))!==ref.sha256)throw Error('Approved outfit reference missing or changed');}
if(name!=='seated'&&!progress.anchorReviewed)throw Error('Review the seated identity anchor before importing subsequent sheets');
const staged=a.stagedRuntime||root+'/runtime/'+name+'.webp';
if(await access(a.master).then(()=>true,()=>false)||await access(staged).then(()=>true,()=>false)){
 const correction=process.argv.find(v=>v.startsWith('--correction='))?.slice(13);
 if(a.status==='reviewed'?!correction:!process.argv.includes('--replace-unreviewed'))throw Error('Existing artwork preserved; reviewed assets require an explicit --correction=reason');
 if(correction){progress.attempts.push({asset:name+'.webp',status:'reviewed-version-superseded',reason:correction,previousSha256:a.sha256,previousMasterSha256:a.masterSha256,previousReview:a.review,at:new Date().toISOString()});}
 const stamp=Date.now();for(const f of [a.master,staged])if(await access(f).then(()=>true,()=>false))await copyFile(f,f+'.'+stamp+'.backup');
}
await mkdir(path.dirname(a.master),{recursive:true});await mkdir(path.dirname(staged),{recursive:true});
await copyFile(input,a.master);await sharp(bytes).webp({lossless:true,effort:5}).toFile(staged);
Object.assign(a,{status:'generated-unreviewed',stagedRuntime:staged,sha256:hash(await readFile(staged)),masterSha256:hash(bytes),reviewedCells:[],review:{identity:false,registration:false,transparency:false,playback:false},generationSource:path.resolve(input),approvedOutfitReferenceSha256:progress.approvedOutfitReference?.sha256||null});
progress.status=name==='seated'?'awaiting-anchor-review':'in-progress';progress.completed=false;progress.attempts.push({asset:name+'.webp',status:'imported-unreviewed',at:new Date().toISOString(),generatedSource:path.resolve(input)});
await writeFile(root+'/progress.json',JSON.stringify(progress,null,2)+'\n');console.log(JSON.stringify({master:a.master,stagedRuntime:staged,status:a.status,automaticallyApproved:false}));
