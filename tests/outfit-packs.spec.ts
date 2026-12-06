import {test,expect} from '@playwright/test';
import {outfitPackComplete,clipsForPack,requiredOutfitAssets,requiredAssetCells,type OutfitPack} from '../lib/outfit-coverage';
import {appearanceCatalogue,appearanceForOutfit,appearanceSupported,resolveAppearance,originalAppearance,appearanceTexturePaths} from '../content/appearance';
import {studioManifest} from '../content/illustrated-world';
import released from '../content/outfit-packs.generated.json';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
// Metadata-only test fixture; never installs or represents generated character artwork.
function fixture():OutfitPack{return {id:'vibe-coding',status:'reviewed',reviewedAt:'2026-12-06',assets:Object.fromEntries([...requiredOutfitAssets,'coding.webp'].map(file=>[file,{src:'/assets/character/outfits/vibe-coding/'+file,sha256:'a'.repeat(64),width:['seated.webp','blink.webp','seated-wave.webp'].includes(file)?1254:1536,height:['seated.webp','blink.webp','seated-wave.webp'].includes(file)?1254:1024,transparent:true,reviewedCells:file==='coding.webp'?[0,1,2,3,4,5]:requiredAssetCells(file),review:{identity:true,registration:true,transparency:true,playback:true}}])),coding:{src:'/assets/character/outfits/vibe-coding/coding.webp',frames:Array.from({length:6},(_,i)=>({x:i%3*512,y:Math.floor(i/3)*512,w:512,h:512,ms:200})),anchor:{x:.5,y:.93},loop:true}};}
test('incomplete packs never become wearable; original appearance and paths stay exact',()=>{
 expect(appearanceCatalogue).toHaveLength(8);expect(appearanceCatalogue.filter(o=>o.available).map(o=>o.id)).toEqual(['original',...Object.keys(released)]);
 expect(appearanceForOutfit('original')).toEqual(originalAppearance);expect(appearanceSupported(appearanceForOutfit('vibe-coding'))).toBe(true);for(const pending of appearanceCatalogue.filter(o=>!o.available)){expect(appearanceSupported(appearanceForOutfit(pending.id))).toBe(false);expect(()=>resolveAppearance(appearanceForOutfit(pending.id),'walk')).toThrow('incomplete');}
 expect(appearanceTexturePaths(originalAppearance)).toHaveLength(13);for(const action of Object.keys(studioManifest.clips) as (keyof typeof studioManifest.clips)[])expect(resolveAppearance(originalAppearance,action)).toBe(studioManifest.clips[action]);
});
test('release gate requires every sheet, cell and review including the coding loop',()=>{
 const pack=fixture();expect(outfitPackComplete(pack,'vibe-coding')).toBe(true);
 for(const file of Object.keys(pack.assets)){const broken=structuredClone(pack);delete broken.assets[file];expect(outfitPackComplete(broken,'vibe-coding')).toBe(false);}
 const a=structuredClone(pack);a.assets['poses.webp'].reviewedCells=[0];expect(outfitPackComplete(a,'vibe-coding')).toBe(false);
 for(const review of ['identity','registration','transparency','playback'] as const){const b=structuredClone(pack);b.assets['walk.webp'].review[review]=false;expect(outfitPackComplete(b,'vibe-coding')).toBe(false);}
 const b=structuredClone(pack);b.assets['seated.webp'].src='/assets/character/seated.webp';expect(outfitPackComplete(b,'vibe-coding')).toBe(false);
 const c=structuredClone(pack);c.coding!.frames[5].x=0;expect(outfitPackComplete(c,'vibe-coding')).toBe(false);
});
test('all actions resolve inside one pack with original timing, cell registration and reversed sitting',()=>{
 const pack=fixture(),clips=clipsForPack(pack);expect(Object.keys(clips)).toHaveLength(18);
 for(const [name,c] of Object.entries(studioManifest.clips)){const clip=clips[name as keyof typeof clips]!;expect(clip.src).toMatch(/^\/assets\/character\/outfits\/vibe-coding\//);expect(clip.frames).toEqual(c.frames);expect(clip.anchor).toEqual(c.anchor);expect(clip.loop).toBe(c.loop);}
 expect(clips.sit!.frames).toEqual([...clips.stand!.frames].reverse());expect(clips.coding!.loop).toBe(true);
});

test('every released outfit file matches its reviewed bytes, dimensions and transparency',async()=>{
 for(const [id,pack] of Object.entries(released) as [string,OutfitPack][]){
  expect(outfitPackComplete(pack,id)).toBe(true);
  for(const asset of Object.values(pack.assets)){
   const bytes=await readFile('public'+asset.src),meta=await sharp(bytes).metadata(),stats=await sharp(bytes).stats();
   expect(createHash('sha256').update(bytes).digest('hex')).toBe(asset.sha256);
   expect([meta.width,meta.height,meta.hasAlpha]).toEqual([asset.width,asset.height,true]);expect(stats.isOpaque).toBe(false);
  }
 }
});
