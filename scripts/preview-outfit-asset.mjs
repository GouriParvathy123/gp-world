// Review artifacts from real imported artwork only. Originals are untouched.
import {readFile,mkdir} from 'node:fs/promises';
import sharp from 'sharp';
import {collection,original,codingClip} from './outfit-pack-common.mjs';
const [id,name]=process.argv.slice(2);if(!collection.some(o=>o.id===id&&id!=='original')||!name)throw Error('Specify outfit and asset basename');
const root=`private/assets/outfit-packs/${id}`,progress=JSON.parse(await readFile(root+'/progress.json','utf8')),asset=progress.assets[name+'.webp'];if(!asset||asset.status==='not-generated')throw Error('No actual artwork to preview');
const png=await readFile(asset.master),dir=root+'/review';await mkdir(dir,{recursive:true});
await sharp(png).flatten({background:'#eee6d6'}).png().toFile(dir+'/'+name+'-contact.png');
for(const [action,clip] of [...Object.entries(original.clips).filter(([,c])=>c.src.endsWith('/'+name+'.webp')),...(name==='coding'?[['coding',codingClip]]:[])]){
 if(clip.frames.length===1)continue;const raw=[];
 for(const f of clip.frames)raw.push(await sharp(png).extract({left:f.x,top:f.y,width:f.w,height:f.h}).flatten({background:'#eee6d6'}).ensureAlpha().raw().toBuffer());
 const {w,h}=clip.frames[0];await sharp(Buffer.concat(raw),{raw:{width:w,height:h*raw.length,pageHeight:h,channels:4}}).webp({lossless:true,loop:clip.loop?0:1,delay:clip.frames.map(f=>f.ms)}).toFile(dir+'/'+action+'-unreviewed-preview.webp');
}
console.log('Private review previews written; no artwork was approved.');
