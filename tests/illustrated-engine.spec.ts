import {test,expect} from '@playwright/test';
import sharp from 'sharp';
import path from 'node:path';
import {studioManifest} from '../content/illustrated-world';
import {cinematicCamera,frameAt,findSpritePath,moveSprite,canStand,storyPose,CharacterAnimationController,validateStudio} from '../lib/illustrated-engine';
test('cinematic positions and character paths reverse deterministically',()=>{
  const paths=new Map();const a=storyPose(.346,studioManifest,paths),camera=cinematicCamera(.346);
  storyPose(.98,studioManifest,paths);expect(storyPose(.346,studioManifest,paths)).toEqual(a);expect(cinematicCamera(.346)).toEqual(camera);
  expect(cinematicCamera(.9,true)).toEqual(cinematicCamera(.1,true));
  expect(storyPose(.25,studioManifest,paths).action).toBe('read');expect(storyPose(.375,studioManifest,paths).action).toBe('type');
});
test('sprite collision prevents tunnelling and routes around the beanbag',()=>{
  const start={x:350,y:980},end={x:1010,y:820},path=findSpritePath(start,end,studioManifest);
  expect(path.length).toBeGreaterThan(10);expect(path.every(p=>canStand(p,studioManifest))).toBe(true);
  let position=start;for(const target of path){for(let i=0;i<100&&Math.hypot(target.x-position.x,target.y-position.y)>2;i++){const d=Math.hypot(target.x-position.x,target.y-position.y);position=moveSprite(position,{x:(target.x-position.x)/d*2,y:(target.y-position.y)/d*2},studioManifest);expect(canStand(position,studioManifest)).toBe(true);}}
  expect(Math.hypot(position.x-end.x,position.y-end.y)).toBeLessThan(6);
  expect(canStand(moveSprite({x:350,y:980},{x:3000,y:0},studioManifest),studioManifest)).toBe(true);
});
test('real frame metadata loops correctly and never substitutes a missing action',()=>{
  const clip=studioManifest.clips.walk!;expect(frameAt(clip,0)).not.toEqual(frameAt(clip,120));expect(frameAt(clip,660)).toEqual(frameAt(clip,0));
  const animation=new CharacterAnimationController(studioManifest.clips);expect(animation.set('headphones',100)).toBe(false);expect(animation.action).toBe('seated');expect(animation.set('walk',200)).toBe(true);expect(animation.sample(320)?.frame).toEqual(clip.frames[1]);expect(validateStudio(studioManifest)).toEqual([]);
});
test('installed sprite atlases have genuine alpha and all frame rectangles fit',async()=>{
  for(const clip of Object.values(studioManifest.clips)){
    const file=path.join(process.cwd(),'public',clip.src),image=sharp(file),metadata=await image.metadata(),stats=await image.stats();
    expect(metadata.hasAlpha).toBe(true);expect(stats.isOpaque).toBe(false);
    for(const f of clip.frames){expect(f.x+f.w).toBeLessThanOrEqual(metadata.width!);expect(f.y+f.h).toBeLessThanOrEqual(metadata.height!);}
  }
});
