// Pack one actually generated correction into a NEW private atlas; preserve the other five cells.
import {readFile,writeFile,copyFile,mkdir,constants} from 'node:fs/promises';
import sharp from 'sharp';
import {collection,hash} from './outfit-pack-common.mjs';
const [id,name,cellText,input,version]=process.argv.slice(2),cell=Number(cellText);
if(!collection.some(o=>o.id===id&&id!=='original')||!/^\w[\w-]*$/.test(name)||!Number.isInteger(cell)||cell<0||cell>5||!/^v\d+$/.test(version))throw Error('Use outfit-id asset-name cell-index generated-cell.png vN');
const root=`private/assets/outfit-packs/${id}`,p=JSON.parse(await readFile(root+'/progress.json','utf8')),asset=p.assets[name+'.webp'];
if(!asset||asset.width!==1536||asset.height!==1024)throw Error('Existing generated atlas required');
const raw=await readFile(input),base=await readFile(asset.master),newImage=await sharp(raw).ensureAlpha().raw().toBuffer({resolveWithObject:true});
function bounds({data,info}){let l=info.width,t=info.height,r=-1,b=-1;for(let y=0;y<info.height;y++)for(let x=0;x<info.width;x++)if(data[(y*info.width+x)*4+3]>200){l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y);}if(r<l)throw Error('Empty artwork');return {l,t,r,b,w:r-l+1,h:b-t+1};}
for(const n of [0,newImage.info.width-1,newImage.info.width*(newImage.info.height-1),newImage.info.width*newImage.info.height-1])if(newImage.data[n*4+3]>0)throw Error('Generated correction corners must be fully transparent');
const rect={left:cell%3*512,top:Math.floor(cell/3)*512,width:512,height:512},oldCell=await sharp(base).extract(rect).ensureAlpha().raw().toBuffer({resolveWithObject:true}),a=bounds(oldCell),b=bounds(newImage);
const scale=Math.min(a.w/b.w,a.h/b.h),width=Math.round(newImage.info.width*scale),height=Math.round(newImage.info.height*scale),left=Math.round((a.l+a.r)/2-(b.l+b.r)/2*scale),top=Math.round(a.b-b.b*scale);
if(left<0||top<0||left+width>512||top+height>512)throw Error('Correction cannot fit cell without clipping');
const resized=await sharp(raw).resize(width,height).png().toBuffer(),tile=await sharp({create:{width:512,height:512,channels:4,background:'#00000000'}}).composite([{input:resized,left,top}]).raw().toBuffer(),atlas=await sharp(base).ensureAlpha().raw().toBuffer({resolveWithObject:true});
for(let y=0;y<512;y++)tile.copy(atlas.data,((rect.top+y)*1536+rect.left)*4,y*512*4,(y+1)*512*4);
for(const dir of ['prepared','generated-originals','review'])await mkdir(root+'/'+dir,{recursive:true});
const output=root+'/prepared/'+name+'-'+version+'-cell.png';await copyFile(input,root+'/generated-originals/'+name+'-'+version+'-cell.png',constants.COPYFILE_EXCL);
const composed=await sharp(atlas.data,{raw:atlas.info}).png().toBuffer();
for(let i=0;i<6;i++)if(i!==cell){const r={left:i%3*512,top:Math.floor(i/3)*512,width:512,height:512},before=await sharp(base).extract(r).raw().toBuffer(),after=await sharp(composed).extract(r).raw().toBuffer();if(!before.equals(after))throw Error('Unrelated frame changed');}
await writeFile(output,composed,{flag:'wx'});
await writeFile(root+'/review/'+name+'-'+version+'-cell.json',JSON.stringify({cell,sourceAtlasSha256:hash(base),generatedCellSha256:hash(raw),outputSha256:hash(composed),scale,translation:{left,top},otherCellsUnchanged:true},null,2));console.log({output,cell,scale,left,top,otherCellsUnchanged:true});
