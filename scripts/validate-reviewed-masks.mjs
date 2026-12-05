import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import sharp from 'sharp';
const base=process.env.MASK_EDITOR_URL||'http://127.0.0.1:3000',frames=(await(await fetch(base+'/api/mask-editor')).json()).frames,report=[];
for(const frame of frames.filter(f=>f.reviewed)){
 const root='private/assets/character-wardrobe/production/'+frame.id,meta=JSON.parse(await readFile(root+'.json','utf8')),png=await readFile(root+'.png'),source=Buffer.from(await(await fetch(base+'/api/mask-editor?id='+frame.id)).arrayBuffer());
 const hash=b=>createHash('sha256').update(b).digest('hex');assert.equal(hash(source),meta.sourceHash);assert.equal(hash(png),meta.maskHash);
 const {data,info}=await sharp(png).ensureAlpha().raw().toBuffer({resolveWithObject:true}),art=await sharp(source).ensureAlpha().raw().toBuffer();assert.equal(info.width,frame.frame.w);assert.equal(info.height,frame.frame.h);
 let top=0,bottom=0;
 for(let i=0;i<data.length;i+=4){assert.ok(data[i+3]<=art[i+3]);if(!data[i+3])continue;assert.ok((data[i]===255&&data[i+1]===0)||(data[i]===0&&data[i+1]===255));assert.equal(data[i+2],0);if(data[i])top++;else bottom++;}
 assert.ok(top&&bottom);report.push({id:frame.id,top,bottom,dimensions:[info.width,info.height]});
}
console.log(JSON.stringify({reviewed:report.length,total:frames.length,report},null,2));
