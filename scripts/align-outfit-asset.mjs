// Registration of NEW generated artwork. Original artwork is read-only.
import {readFile,writeFile,mkdir,copyFile,access,constants} from 'node:fs/promises';
import sharp from 'sharp';
import {collection,originalFiles,hash} from './outfit-pack-common.mjs';
const [id,name,input]=process.argv.slice(2);if(!collection.some(o=>o.id===id&&id!=='original')||!originalFiles.includes(name+'.webp')&&!(id==='vibe-coding'&&name==='coding')||!input)throw Error('Specify outfit, original asset basename and actual generated PNG');
const root=`private/assets/outfit-packs/${id}`,raw=await readFile(input),source=await sharp(name==='coding'?root+'/references/coding-layout-guide.png':`private/assets/gp-world-3/masters/character/${name}.png`).ensureAlpha().raw().toBuffer({resolveWithObject:true});let generated=await sharp(raw).ensureAlpha().raw().toBuffer({resolveWithObject:true});
if(generated.info.width!==source.info.width||generated.info.height!==source.info.height)throw Error('Wrong generated canvas; no resizing is performed');
const single=generated.info.width===1254,size=single?1254:512,count=single?1:6,out=Buffer.alloc(generated.data.length),report=[];
const maxShift=Number(process.argv.find(a=>a.startsWith('--max-shift='))?.slice(12)||.1);if(!Number.isFinite(maxShift)||maxShift<.1||maxShift>.15)throw Error('Explicit horizontal registration limit must be between 0.10 and 0.15 cell widths');
const scale=Number(process.argv.find(a=>a.startsWith('--scale='))?.slice(8)||1);if(scale<.9||scale>1)throw Error('Only small explicit scale corrections of new artwork are allowed');
if(scale!==1){const tiles=[],edge=Math.round(size*scale),padding=Math.floor((size-edge)/2);for(let cell=0;cell<count;cell++){const x=single?0:cell%3*512,y=single?0:Math.floor(cell/3)*512;tiles.push({input:await sharp(raw).extract({left:x,top:y,width:size,height:size}).resize(edge,edge).png().toBuffer(),left:x+padding,top:y+padding});}const adjusted=await sharp({create:{width:generated.info.width,height:generated.info.height,channels:4,background:'#00000000'}}).composite(tiles).png().toBuffer();generated=await sharp(adjusted).ensureAlpha().raw().toBuffer({resolveWithObject:true});}
// Remove low-alpha background/shadow residue far from the new artwork's opaque core.
// Two pixels of antialiasing around hair/fabric/props are retained; source PNGs are untouched.
const near=new Uint8Array(generated.info.width*generated.info.height);let cleaned=0;
for(let y=0;y<generated.info.height;y++)for(let x=0;x<generated.info.width;x++)if(generated.data[(y*generated.info.width+x)*4+3]>200)for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)if(x+dx>=0&&x+dx<generated.info.width&&y+dy>=0&&y+dy<generated.info.height)near[(y+dy)*generated.info.width+x+dx]=1;
for(let n=0;n<near.length;n++)if(!near[n]&&generated.data[n*4+3]){generated.data[n*4+3]=0;cleaned++;}
const version=process.argv.find(a=>a.startsWith('--version='))?.slice(10)||'v1';if(!/^v\d+$/.test(version))throw Error('Use a numbered version');
function face(data,width,x0,y0){const height=Math.floor(size*.46),skin=new Uint8Array(size*height),seen=new Uint8Array(skin.length);for(let y=0;y<height;y++)for(let x=0;x<size;x++){const i=((y0+y)*width+x0+x)*4,r=data[i],g=data[i+1],b=data[i+2];if(data[i+3]>200&&r>200&&g>100&&g<230&&b>65&&b<190&&r-g>35&&g-b>20)skin[y*size+x]=1;}let best=null;const queue=new Int32Array(skin.length);for(let n=0;n<skin.length;n++)if(skin[n]&&!seen[n]){let head=0,tail=1,sum=0;queue[0]=n;seen[n]=1;while(head<tail){const k=queue[head++],x=k%size,y=Math.floor(k/size);sum+=x;for(const next of [x?k-1:-1,x<size-1?k+1:-1,y?k-size:-1,y<height-1?k+size:-1])if(next>=0&&skin[next]&&!seen[next]){seen[next]=1;queue[tail++]=next;}}if(!best||tail>best.pixels)best={x:sum/tail,pixels:tail};}return best&&best.pixels>size*size*.001?best:null;}
function feet(data,width,x0,y0){
 const seen=new Uint8Array(size*size),queue=new Int32Array(size*size);let largest=[];
 const opaque=n=>data[((y0+Math.floor(n/size))*width+x0+n%size)*4+3]>200;
 for(let n=0;n<seen.length;n++)if(!seen[n]&&opaque(n)){let head=0,tail=1;queue[0]=n;seen[n]=1;while(head<tail){const k=queue[head++],x=k%size,y=Math.floor(k/size);for(const next of [x?k-1:-1,x<size-1?k+1:-1,y?k-size:-1,y<size-1?k+size:-1])if(next>=0&&!seen[next]&&opaque(next)){seen[next]=1;queue[tail++]=next;}}if(tail>largest.length)largest=Array.from(queue.subarray(0,tail));}
 if(!largest.length)throw Error('Empty generated cell');let bottom=0,left=size,right=-1;for(const n of largest)bottom=Math.max(bottom,Math.floor(n/size));for(const n of largest)if(Math.floor(n/size)>=bottom-Math.round(size*.045)){left=Math.min(left,n%size);right=Math.max(right,n%size);}return {x:(left+right)/2,y:bottom};
}
const steady=process.argv.includes('--steady'),median=a=>[...a].sort((a,b)=>a-b)[Math.floor(a.length/2)];
function head(data,width,x0,y0){let left=size,right=0;for(let y=Math.floor(size*.08);y<size*.28;y++)for(let x=0;x<size;x++)if(data[((y0+y)*width+x0+x)*4+3]>200){left=Math.min(left,x);right=Math.max(right,x);}return (left+right)/2;}
const sourceFeet=[],sourceFaces=[],sourceHeads=[];
if(steady)for(let cell=0;cell<count;cell++){const x=single?0:cell%3*512,y=single?0:Math.floor(cell/3)*512;sourceFeet.push(feet(source.data,source.info.width,x,y));sourceFaces.push(face(source.data,source.info.width,x,y));sourceHeads.push(head(source.data,source.info.width,x,y));}
for(const dir of ['generated-originals','prepared','review'])await mkdir(root+'/'+dir,{recursive:true});
const originalCopy=root+'/generated-originals/'+name+'-'+version+'.png',output=root+'/prepared/'+name+(version==='v1'?'':'-'+version)+'.png';
if(await access(originalCopy).then(()=>true,()=>false)){if(hash(await readFile(originalCopy))!==hash(raw))throw Error('Existing generated source preserved');}else await copyFile(input,originalCopy,constants.COPYFILE_EXCL);
if(await access(output).then(()=>true,()=>false))throw Error('Existing registered artwork preserved: '+output);
for(let cell=0;cell<count;cell++){
 const x0=single?0:cell%3*512,y0=single?0:Math.floor(cell/3)*512,a=feet(source.data,source.info.width,x0,y0),b=feet(generated.data,generated.info.width,x0,y0),af=single||['walk-back','coding'].includes(name)?null:face(source.data,source.info.width,x0,y0),bf=single||['walk-back','coding'].includes(name)?null:face(generated.data,generated.info.width,x0,y0),comparable=af&&bf&&bf.pixels/af.pixels>.7&&bf.pixels/af.pixels<1.4;
 let dx=Math.round(comparable?af.x-bf.x:a.x-b.x),dy=a.y-b.y;
 if(steady){if(name==='walk-back')dx=Math.round(median(sourceHeads)-head(generated.data,generated.info.width,x0,y0));else if(name.startsWith('walk')&&bf)dx=Math.round(median(sourceFaces.filter(Boolean).map(f=>f.x))-bf.x);else{dx=Math.round(median(sourceFeet.map(f=>f.x))-b.x);dy=median(sourceFeet.map(f=>f.y))-b.y;}}
 if(Math.abs(dx)>size*maxShift||Math.abs(dy)>size*.08)throw Error(`Cell ${cell} registration drift too large: ${dx},${dy}`);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){const i=((y0+y)*generated.info.width+x0+x)*4,nx=x+dx,ny=y+dy;if(nx<0||nx>=size||ny<0||ny>=size){if(generated.data[i+3]>20)throw Error('Translation would clip artwork '+JSON.stringify({name,cell,x,y,dx,dy,alpha:generated.data[i+3]}));continue;}generated.data.copy(out,((y0+ny)*generated.info.width+x0+nx)*4,i,i+4);}
 report.push({cell,originalFootAnchor:a,generatedFootAnchor:b,originalFace:af,generatedFace:bf,translation:{x:dx,y:dy},alignedFootAnchor:{x:b.x+dx,y:b.y+dy}});
}
const registration={inputHash:hash(raw),outputHash:null,newArtworkScale:scale,horizontalShiftLimit:maxShift,stabilizedLoop:steady,removedLowAlphaResiduePixels:cleaned,method:'New generated artwork registered to the source; original artwork is read-only',cells:report};await sharp(out,{raw:generated.info}).png().toFile(output);registration.outputHash=hash(await readFile(output));await writeFile(root+'/review/'+name+'-'+version+'-registration.json',JSON.stringify(registration,null,2));await writeFile(root+'/review/'+name+'-registration.json',JSON.stringify(registration,null,2));console.log(JSON.stringify({output,scale,steady,cleaned,translations:report.map(r=>r.translation)}));
