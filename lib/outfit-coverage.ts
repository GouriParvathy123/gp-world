import {studioManifest,type Clip,type AnimationName} from '@/content/illustrated-world';
export type OutfitAsset={src:string;sha256:string;width:number;height:number;transparent:boolean;reviewedCells:number[];review:{identity:boolean;registration:boolean;transparency:boolean;playback:boolean}};
export type OutfitPack={id:string;status:string;assets:Record<string,OutfitAsset>;coding?:Clip;reviewedAt?:string};
export const requiredOutfitAssets=[...new Set(Object.values(studioManifest.clips).map(c=>c.src.split('/').pop()!))];
export function requiredAssetCells(file:string){return [...new Set(Object.values(studioManifest.clips).filter(c=>c.src.endsWith('/'+file)).flatMap(c=>c.frames.map(f=>f.w===1254?0:f.y/512*3+f.x/512)))].sort((a,b)=>a-b);}
/** A pack is released only with every registered cell reviewed. Original art is never a missing-frame fallback. */
export function outfitPackComplete(pack:OutfitPack|undefined,id:string){
 if(!pack||pack.id!==id||pack.status!=='reviewed'||!pack.reviewedAt)return false;
 if(id!=='vibe-coding'&&pack.coding)return false;
 for(const file of [...requiredOutfitAssets,...(id==='vibe-coding'?['coding.webp']:[])]){
  const a=pack.assets[file],standalone=['seated.webp','blink.webp','seated-wave.webp'].includes(file),cells=file==='coding.webp'?[0,1,2,3,4,5]:requiredAssetCells(file);
  if(!a||a.src!==`/assets/character/outfits/${id}/${file}`||a.width!==(standalone?1254:1536)||a.height!==(standalone?1254:1024)||!a.transparent||!/^[a-f0-9]{64}$/.test(a.sha256))return false;
  if(!a.review||!a.review.identity||!a.review.registration||!a.review.transparency||!a.review.playback||!cells.every(cell=>a.reviewedCells.includes(cell)))return false;
 }
 if(id==='vibe-coding'){
  const c=pack.coding;if(!c||c.src!==pack.assets['coding.webp'].src||!c.loop||c.frames.length!==6||c.anchor.x!==studioManifest.clips.seated!.anchor.x||c.anchor.y!==studioManifest.clips.seated!.anchor.y)return false;
  if(!c.frames.every((f,i)=>f.x===i%3*512&&f.y===Math.floor(i/3)*512&&f.w===512&&f.h===512&&Number.isFinite(f.ms)&&f.ms>0))return false;
 }
 return true;
}
export function clipsForPack(pack:OutfitPack){const clips=Object.fromEntries(Object.entries(studioManifest.clips).map(([name,clip])=>[name,{...clip,src:pack.assets[clip.src.split('/').pop()!].src}])) as Partial<Record<AnimationName,Clip>>;if(pack.coding)clips.coding=pack.coding;return clips;}
