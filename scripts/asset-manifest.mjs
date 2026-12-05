import {readdir,readFile,writeFile,mkdir} from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
const root=path.resolve('public/assets');
async function walk(dir){const entries=await readdir(dir,{withFileTypes:true});return (await Promise.all(entries.map(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]))).flat();}
const records=[];
for(const file of await walk(root)){
  if(!/\.(webp|png)$/.test(file))continue;
  const bytes=await readFile(file),metadata=await sharp(bytes).metadata(),stats=await sharp(bytes).stats();
  records.push({path:'/assets/'+path.relative(root,file).replaceAll('\\','/'),width:metadata.width,height:metadata.height,alpha:metadata.hasAlpha,genuinelyTransparent:!stats.isOpaque,bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex'),origin:'Built-in image_gen; reference-guided GP_WORLD artwork',status:'Generated; visually reviewed locally; not identity-exact certification'});
}
await mkdir('docs/gp-world-3',{recursive:true});await writeFile('docs/gp-world-3/asset-files.json',JSON.stringify(records,null,2)+'\n');console.log(`Recorded ${records.length} image assets.`);
