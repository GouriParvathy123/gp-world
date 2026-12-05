// Generate review-only masks. Never overwrites originals or marks artwork approved.
import sharp from 'sharp';
import {mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const root='private/assets/character-wardrobe',out=`${root}/coverage/seated-candidates`;
await mkdir(out,{recursive:true});
const mask=await sharp(`${root}/phase2-pilot/0-regions-candidate.png`).ensureAlpha().raw().toBuffer({resolveWithObject:true});
if(mask.info.width!==1254||mask.info.height!==1254)throw Error('Pilot registration differs from seated masters.');
const report=[];
for(const name of ['seated','blink','seated-wave']){
 const source=`private/assets/gp-world-3/masters/character/${name}.png`,{data,info}=await sharp(source).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 if(info.width!==1254||info.height!==1254)throw Error(`${name}: unexpected source dimensions`);
 const output=Buffer.alloc(data.length),overlay=Buffer.alloc(data.length);let top=0,bottom=0;
 for(let i=0;i<data.length;i+=4){if(data[i+3]<245||mask.data[i+3]<245)continue;const r=mask.data[i],g=mask.data[i+1];if(r>200&&g<30){output[i]=255;top++;}else if(g>200&&r<30){output[i+1]=255;bottom++;}else continue;output[i+3]=255;overlay[i]=output[i];overlay[i+1]=output[i+1];overlay[i+3]=110;}
 const options={raw:{width:info.width,height:info.height,channels:4}};
 await sharp(output,options).png().toFile(`${out}/${name}-candidate.png`);
 const composite=await sharp(data,options).composite([{input:overlay,...options}]).png().toBuffer();
 await sharp(composite).flatten({background:'#eeeeee'}).resize(627,627).png().toFile(`${out}/${name}-overlay.png`);
 report.push({id:`${name}:0`,status:'candidate-unreviewed',topPixels:top,bottomPixels:bottom,sourceSha256:createHash('sha256').update(data).digest('hex'),method:'Registered seated mask propagated to standalone pose; clipped to opaque source pixels. Hand, hair and prop boundaries require manual review.'});
}
await writeFile(`${out}/candidates.json`,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));
