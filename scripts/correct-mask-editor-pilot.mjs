// Hand-traced correction; never an automatic visual-review decision.
import sharp from 'sharp';
import {seatedCloth,standingHair,greetingHair,traceCoverage} from './garment-boundary-traces.mjs';
import {mkdir,writeFile} from 'node:fs/promises';
const base='http://127.0.0.1:3000',dir='private/assets/character-wardrobe/editor-review';await mkdir(dir,{recursive:true});
const seated='M279 280 C289 276 302 279 315 288 L324 296 333 295 334 278 Q350 270 370 275 Q381 277 381 290 L380 299 Q389 300 393 316 L397 321 380 380 Q373 385 365 377 Q345 361 327 366 Q305 369 288 387 Q256 402 239 429 Q223 451 215 477 L211 502 Q202 499 200 488 L195 464 Q192 447 186 435 Q181 426 183 416 Q185 406 200 402 L218 389 Q210 375 220 361 Q229 351 238 345 L248 324 259 315 Q267 302 269 290Z';
const greeting='M268 291 Q279 298 295 292 L299 283 Q310 278 326 285 Q348 300 359 294 L358 286 Q376 290 384 310 L392 338 382 378 371 380 Q352 362 334 366 Q310 369 295 381 Q261 401 239 429 Q222 452 215 480 L211 502 Q202 499 200 488 L195 464 Q191 446 185 435 Q180 424 183 416 Q186 405 200 402 L218 389 Q210 376 219 364 L230 353 Q222 340 230 324 L246 313 Q246 298 249 289 L253 283 Q258 290 268 291Z';
const standing='M264 197 Q272 190 282 188 L283 190 Q298 196 309 191 Q321 198 327 216 L343 260 Q349 271 360 278 Q371 284 368 296 L367 301 369 309 352 315 349 305 Q345 300 337 303 Q302 307 265 319 L263 320 Q252 313 235 311 L236 300 Q223 301 225 288 Q221 281 227 268 L242 242 250 219 Q252 205 264 197Z';
const result=[];
const existing=(await(await fetch(base+'/api/mask-editor')).json()).frames;
for(const id of ['seated-0','blink-0','seated-wave-0','poses-0']){
 const previous=existing.find(f=>f.id===id);
 if(previous?.reviewed||previous?.updated&&!process.argv.includes('--replace-drafts')){result.push({id,skipped:'Saved edits preserved; use the editor for reviewed masks.'});continue;}
 const response=await fetch(`${base}/api/mask-editor?id=${id}`),hash=response.headers.get('x-source-hash'),source=Buffer.from(await response.arrayBuffer());let mask=Buffer.from(await(await fetch(`${base}/api/mask-editor?id=${id}&kind=mask`)).arrayBuffer());
 const isStanding=id==='poses-0',w=isStanding?512:1254,shape=isStanding?standing:id==='seated-wave-0'?greeting:seated;
 const svg=Buffer.from(`<svg width="${w}" height="${w}" viewBox="0 0 ${isStanding?512:627} ${isStanding?512:627}"><path fill="red" d="${shape}"/></svg>`);
 const original=await sharp(source).ensureAlpha().raw().toBuffer(),region=await sharp(svg).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 const old=await sharp(isStanding?'private/assets/character-wardrobe/phase2-pilot/1-regions-candidate.png':'private/assets/character-wardrobe/phase2-pilot/0-regions-candidate.png').ensureAlpha().raw().toBuffer();
 for(let i=0;i<region.data.length;i+=4){
  const px=(i/4)%w/(isStanding?1:2),py=Math.floor(i/4/w)/(isStanding?1:2);
  if(!isStanding&&id!=='seated-wave-0'){region.data[i]=old[i]>150&&old[i]>old[i+1]*2?255:0;region.data[i+1]=0;region.data[i+2]=0;region.data[i+3]=region.data[i]?old[i+3]:0;}
  if(old[i]>150&&old[i]>old[i+1]*2&&(isStanding||id!=='seated-wave-0'||py>350)){region.data[i]=255;region.data[i+1]=0;region.data[i+2]=0;region.data[i+3]=Math.max(region.data[i+3],old[i+3]);}
  if(old[i+1]>150&&old[i+1]>old[i]*2){region.data[i]=0;region.data[i+1]=255;region.data[i+2]=0;region.data[i+3]=old[i+3];}
  region.data[i+3]=Math.min(region.data[i+3],original[i+3]);
  // The source laptop is a protected prop; no propagated sweater below its edge.
  if(!isStanding&&px>378&&px<400&&py>389&&py<421&&region.data[i])region.data[i+3]=0;
 }
 // Local curl traces replace colour-key filtering. All fabric folds inside remain covered.
 for(let y=0;y<w;y++)for(let x=0;x<w;x++){
  const i=(y*w+x)*4;if(region.data[i+1])continue;
  if(!isStanding&&id!=='seated-wave-0'&&y>=530&&y<=650&&x>=480&&x<=799){
   const cloth=traceCoverage(seatedCloth,x,y,1);
   if(y>=555&&x<610&&cloth){region.data[i]=255;region.data[i+3]=Math.round(original[i+3]*cloth);}else region.data[i+3]=Math.round(region.data[i+3]*cloth);
  }else{
   const rows=isStanding?standingHair:id==='seated-wave-0'?greetingHair:[];
   region.data[i+3]=Math.round(region.data[i+3]*(1-traceCoverage(rows,x,y,-1)));
  }
 }
 // Skin exclusions are confined to source-registered hand/neck/ankle regions.
 const zones=isStanding?[[220,300,385,350],[280,170,312,194]]:id==='seated-wave-0'?[[485,460,613,594],[630,510,746,590],[670,975,1000,1080]]:[[625,490,760,558],[670,975,1000,1080]];
 const skin=new Uint8Array(w*w);
 for(const [x0,y0,x1,y1] of zones)for(let y=y0;y<Math.min(y1,w);y++)for(let x=x0;x<Math.min(x1,w);x++){const i=(y*w+x)*4,r=original[i],g=original[i+1],b=original[i+2];if(r>140&&r-g>52&&g-b>35)skin[y*w+x]=1;}
 for(let n=0;n<skin.length;n++)if(skin[n]){const x=n%w,y=Math.floor(n/w);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(x+dx>=0&&x+dx<w&&y+dy>=0&&y+dy<w)region.data[((y+dy)*w+x+dx)*4+3]=0;}
 mask=await sharp(region.data,{raw:{width:region.info.width,height:region.info.height,channels:4}}).png().toBuffer();
 const body={id,png:'data:image/png;base64,'+mask.toString('base64'),reviewed:false,sourceHash:hash,prompts:{method:'Hand-traced garment boundaries; local curl exclusions; pilot trousers',review:'Corrected draft; visual inspection required'}};
 const saved=await fetch(`${base}/api/mask-editor`,{method:'POST',headers:{origin:base,'Content-Type':'application/json'},body:JSON.stringify(body)});const record=await saved.json();if(!saved.ok)throw Error(JSON.stringify(record));result.push(record);
 const normalized=Buffer.from(await(await fetch(`${base}/api/mask-editor?id=${id}&kind=mask`)).arrayBuffer()),{data,info}=await sharp(normalized).ensureAlpha().raw().toBuffer({resolveWithObject:true});for(let i=3;i<data.length;i+=4)data[i]*=.45;
 const composite=await sharp(source).composite([{input:data,raw:{width:info.width,height:info.height,channels:4}}]).png().toBuffer();await sharp(composite).flatten({background:'#eee'}).resize(627,627,{fit:'contain',background:'#eee'}).png().toFile(`${dir}/${id}-corrected-overlay.png`);
 const recolour=Buffer.from(original);for(let i=0;i<original.length;i+=4){if(!region.data[i+3])continue;const top=region.data[i]>region.data[i+1],rgb=top?[64,94,73]:[167,154,191],a=region.data[i+3]/255,l=(.2126*original[i]+.7152*original[i+1]+.0722*original[i+2])/(top?210:100);for(let c=0;c<3;c++)recolour[i+c]=Math.round(original[i+c]*(1-a)+Math.min(255,rgb[c]*l)*a);}
 await sharp(recolour,{raw:{width:w,height:w,channels:4}}).flatten({background:'#eee'}).resize(627,627).png().toFile(`${dir}/${id}-recolour.png`);
 await sharp(recolour,{raw:{width:w,height:w,channels:4}}).png().toFile(`${dir}/${id}-recolour-native.png`);
 if(id==='seated-wave-0')await sharp(composite).extract({left:500,top:450,width:300,height:200}).flatten({background:'#eee'}).resize(900,600).png().toFile(`${dir}/greeting-neck-corrected.png`);
}
await writeFile(`${dir}/saved-masks.json`,JSON.stringify(result,null,2));console.log(result);
