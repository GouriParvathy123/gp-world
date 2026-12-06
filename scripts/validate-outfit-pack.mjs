// Structural verification accompanies explicit visual review; it never approves identity automatically.
import {readFile,writeFile,access,copyFile,mkdir} from 'node:fs/promises';
import sharp from 'sharp';
import {collection,original,originalFiles,cellsFor,hash,codingClip} from './outfit-pack-common.mjs';
const id=process.argv[2]||'vibe-coding';if(!collection.some(o=>o.id===id&&id!=='original'))throw Error('Unknown outfit');
const root=`private/assets/outfit-packs/${id}`,progress=JSON.parse(await readFile(root+'/progress.json','utf8')),assets={},issues=[];
if(id==='vibe-coding'){try{const ref=progress.approvedOutfitReference;if(!ref||hash(await readFile(ref.path))!==ref.sha256)throw Error();}catch{issues.push('Approved Vibe Coding reference is missing or changed');}}
for(const file of [...originalFiles,...(id==='vibe-coding'?['coding.webp']:[])]){
 const a=progress.assets[file],required=file==='coding.webp'?[0,1,2,3,4,5]:cellsFor(file),runtime=`public/assets/character/outfits/${id}/${file}`,master=root+'/masters/'+file.replace('.webp','.png');
 if(!a||a.status!=='reviewed'||!required.every(c=>a.reviewedCells.includes(c))||!['identity','registration','transparency','playback'].every(k=>a.review[k])){issues.push(file+': artwork or visual review incomplete');continue;}
 try{await access(master);const bytes=await readFile(a.stagedRuntime||root+'/runtime/'+file),png=await readFile(master),m=await sharp(bytes).metadata(),p=await sharp(png).metadata(),stats=await sharp(bytes).stats(),standalone=['seated.webp','blink.webp','seated-wave.webp'].includes(file),w=standalone?1254:1536,h=standalone?1254:1024;
  if(m.width!==w||m.height!==h||p.width!==w||p.height!==h||!m.hasAlpha||!p.hasAlpha||stats.isOpaque)throw Error('Wrong dimensions or alpha');
  const rgba=await sharp(bytes).ensureAlpha().raw().toBuffer();if([0,w-1,w*(h-1),w*h-1].some(pixel=>rgba[pixel*4+3]!==0))throw Error('Partly opaque backdrop at artwork corners');
  if(hash(bytes)!==a.sha256||hash(png)!==a.masterSha256)throw Error('Artwork changed since visual review');
  if(id==='vibe-coding'&&a.approvedOutfitReferenceSha256!==progress.approvedOutfitReference?.sha256)throw Error('Outfit reference differs from generation input');
  assets[file]={src:runtime.replace('public',''),sha256:hash(bytes),width:w,height:h,transparent:true,reviewedCells:required,review:a.review};
 }catch(e){issues.push(file+': '+e.message);}
}
const ready=!issues.length&&progress.anchorReviewed===true;
if(!progress.anchorReviewed)issues.push('Seated outfit identity anchor has not passed visual review');
const report={id,ready,reviewedAssets:Object.keys(assets).length,issues};await writeFile(root+'/validation.json',JSON.stringify(report,null,2)+'\n');
if(process.argv.includes('--release')){
 if(!ready)throw Error('Release refused: '+issues.join('; '));
 for(const [file,a] of Object.entries(assets)){const target=`public/assets/character/outfits/${id}/${file}`;if(await access(target).then(()=>true,()=>false)&&hash(await readFile(target))!==a.sha256){
  if(!process.argv.includes('--replace-reviewed'))throw Error('Existing runtime asset preserved; use explicit --replace-reviewed after corrected artwork passes review: '+target);
  const prior=JSON.parse(await readFile('content/outfit-packs.generated.json','utf8'))[id]?.assets?.[file];if(!prior||hash(await readFile(target))!==prior.sha256)throw Error('Runtime file differs from previous reviewed registry: '+target);
  await mkdir(root+'/superseded-runtime',{recursive:true});await copyFile(target,root+'/superseded-runtime/'+file+'.'+prior.sha256+'.webp');
 }}
 await mkdir(`public/assets/character/outfits/${id}`,{recursive:true});for(const file of Object.keys(assets))await copyFile(progress.assets[file].stagedRuntime||root+'/runtime/'+file,`public/assets/character/outfits/${id}/${file}`);
 const target='content/outfit-packs.generated.json',registry=JSON.parse(await readFile(target,'utf8'));
 registry[id]={id,status:'reviewed',reviewedAt:new Date().toISOString(),assets,...(id==='vibe-coding'?{coding:codingClip}:{})};await writeFile(target,JSON.stringify(registry,null,2)+'\n');
 const manifest={...registry[id],appearance:collection.find(o=>o.id===id),clips:Object.fromEntries(Object.entries(original.clips).map(([key,c])=>[key,{...c,src:assets[c.src.split('/').pop()].src}]).concat(id==='vibe-coding'?[['coding',codingClip]]:[])),coverage:{registeredClipKeys:Object.keys(original.clips).length,uniqueRegisteredCells:59,additionalCodingCells:id==='vibe-coding'?6:0}};await writeFile(`public/assets/character/outfits/${id}/manifest.json`,JSON.stringify(manifest,null,2)+'\n');await writeFile(root+'/manifest.json',JSON.stringify(manifest,null,2)+'\n');
 progress.status='reviewed';progress.completed=true;await writeFile(root+'/progress.json',JSON.stringify(progress,null,2)+'\n');
}
console.log(JSON.stringify(report,null,2));if(!ready)process.exitCode=1;
