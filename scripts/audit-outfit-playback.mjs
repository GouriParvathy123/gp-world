// Real browser playback of staged outfit textures, before any pack is released.
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {chromium,expect} from '@playwright/test';
import sharp from 'sharp';
import {collection,original,codingClip,hash} from './outfit-pack-common.mjs';
const id=process.argv[2]||'vibe-coding';if(!collection.some(o=>o.id===id&&id!=='original'))throw Error('Unknown outfit');
const root=`private/assets/outfit-packs/${id}`,dir=root+'/review',progress=JSON.parse(await readFile(root+'/progress.json','utf8')),images={},assets={};await mkdir(dir,{recursive:true});
for(const [file,a] of Object.entries(progress.assets)){if(a.status==='not-generated')throw Error('Artwork still missing: '+file);const bytes=await readFile(a.stagedRuntime);if(hash(bytes)!==a.sha256)throw Error('Staged artwork changed: '+file);images[file]='data:image/webp;base64,'+bytes.toString('base64');assets[file]=a.sha256;}
const clips=Object.fromEntries(Object.entries(original.clips).map(([key,c])=>[key,{...c,file:c.src.split('/').pop()}]));if(id==='vibe-coding')clips.coding={...codingClip,file:'coding.webp'};
const data=JSON.stringify({clips,images});
const html=`<!doctype html><html><meta charset="utf-8"><title>Private outfit animation review</title><style>body{margin:0;padding:22px;background:#f2ead7;color:#30271f;font:16px system-ui}main{display:flex;gap:24px;align-items:start}canvas{width:512px;height:512px;max-width:75vw;background:repeating-conic-gradient(#ddd 0% 25%,#fff 0% 50%) 0/20px 20px}select,button{font:inherit;padding:10px;margin:8px 0}small{display:block}h1{font-size:24px}</style><h1>${id} — private staged animation review</h1><main><canvas></canvas><aside><label>Action <select></select></label><button id="play">Pause</button><p id="status">Loading actual textures...</p><small>Unreleased artwork. No original character files are changed.</small></aside></main><script>const input=${data},canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),select=document.querySelector('select');let action='seated',start=0,paused=false,seen=new Set(),decoded={};for(const key of Object.keys(input.clips)){const o=document.createElement('option');o.textContent=o.value=key;select.append(o);}function draw(index){const c=input.clips[action],f=c.frames[index];canvas.width=f.w;canvas.height=f.h;ctx.clearRect(0,0,f.w,f.h);ctx.drawImage(decoded[c.file],f.x,f.y,f.w,f.h,0,0,f.w,f.h);seen.add(index);document.querySelector('#status').textContent=action+' / frame '+index+' / '+f.ms+' ms';}function setAction(key){action=key;select.value=key;start=performance.now();seen=new Set();paused=false;draw(0);}select.onchange=()=>setAction(select.value);document.querySelector('#play').onclick=()=>{paused=!paused;document.querySelector('#play').textContent=paused?'Play':'Pause';};function tick(now){if(!paused){const c=input.clips[action],duration=c.frames.reduce((s,f)=>s+f.ms,0);let time=c.loop?(now-start)%duration:Math.min(now-start,duration-1),index=0;while(index<c.frames.length-1&&time>=c.frames[index].ms){time-=c.frames[index].ms;index++;}draw(index);}requestAnimationFrame(tick);}Promise.all(Object.entries(input.images).map(async([file,src])=>{const image=new Image();image.src=src;await image.decode();decoded[file]=image;})).then(()=>{window.outfitReview={ready:true,setAction,seen:()=>[...seen],frame:index=>{paused=true;draw(index);}};setAction('seated');requestAnimationFrame(tick);});</script></html>`;
const preview=path.resolve(dir+'/private-animation-review.html');await writeFile(preview,html);
const browser=await chromium.launch({channel:'chrome',headless:true}),page=await browser.newPage({viewport:{width:1050,height:700}}),errors=[],results=[];page.on('pageerror',e=>errors.push(e.message));
try{
 await page.goto(pathToFileURL(preview).href);await page.waitForFunction(()=>window.outfitReview?.ready,undefined,{timeout:30000});
 for(const [action,c] of Object.entries(clips)){
  await page.evaluate(key=>window.outfitReview.setAction(key),action);const duration=c.frames.reduce((s,f)=>s+f.ms,0);
  await expect.poll(()=>page.evaluate(()=>window.outfitReview.seen().length),{timeout:Math.max(2500,duration+1500)}).toBe(c.frames.length);
  const seen=await page.evaluate(()=>window.outfitReview.seen());results.push({action,file:c.file,frames:c.frames.length,seen,loop:c.loop,durationMs:duration});
  if(['walk','walk-front','walk-back','coding','stand','type'].includes(action)){
   const tiles=[];for(let index=0;index<c.frames.length;index++){await page.evaluate(i=>window.outfitReview.frame(i),index);const bytes=await page.locator('canvas').screenshot();tiles.push({input:await sharp(bytes).resize(256,256).png().toBuffer(),left:index%3*256,top:Math.floor(index/3)*256});}
   await sharp({create:{width:768,height:512,channels:4,background:'#eee6d6'}}).composite(tiles).png().toFile(dir+'/'+action+'-browser-frames.png');
  }
 }
 expect(errors).toEqual([]);for(const [file,sha256] of Object.entries(assets)){const actions=results.filter(r=>r.file===file);if(!actions.length)throw Error('No action exercised '+file);await writeFile(dir+'/browser-playback-'+file.replace('.webp','')+'.json',JSON.stringify({sha256,passed:true,actions},null,2));}
 await writeFile(dir+'/browser-playback.json',JSON.stringify({id,assets:Object.keys(assets).length,clips:results,errors},null,2));console.log(JSON.stringify({id,assets:Object.keys(assets).length,clips:results.length,framesObserved:results.reduce((n,r)=>n+r.seen.length,0),errors}));
}finally{await browser.close();}
