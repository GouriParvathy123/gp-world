// Non-destructive UI derivatives. Approved source sprites are read only.
import sharp from 'sharp';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const collection=JSON.parse(await readFile('content/outfit-collection.json','utf8'));
const released=JSON.parse(await readFile('content/outfit-packs.generated.json','utf8'));
const destination='public/assets/ui/wardrobe-thumbnails';
await mkdir(destination,{recursive:true});
const sources=[];
for(const outfit of collection.filter(o=>o.id==='original'||released[o.id])){
 if(!/^[a-z0-9-]+$/.test(outfit.id))throw Error('Invalid registered outfit');
 const source=outfit.id==='original'?'public/assets/character/seated.webp':`public/assets/character/outfits/${outfit.id}/seated.webp`;
 const bytes=await readFile(source),metadata=await sharp(bytes).metadata();
 const {data,info}=await sharp(bytes).trim().toBuffer({resolveWithObject:true});
 for(const height of [160,320])await sharp(data).resize({height,kernel:sharp.kernel.lanczos3,withoutEnlargement:true}).webp({lossless:true}).toFile(`${destination}/${outfit.id}-${height}.webp`);
 sources.push({id:outfit.id,source,sha256:createHash('sha256').update(bytes).digest('hex'),original:{width:metadata.width,height:metadata.height},trim:{width:info.width,height:info.height,left:-info.trimOffsetLeft,top:-info.trimOffsetTop}});
}
await writeFile('docs/wardrobe-atelier/thumbnail-sources.json',JSON.stringify(sources,null,2)+'\n');
console.log(`Prepared ${sources.length} thumbnail pairs; approved source bytes unchanged.`);
