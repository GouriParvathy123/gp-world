import {test,expect} from '@playwright/test';
import released from '../content/outfit-packs.generated.json';
import collection from '../content/outfit-collection.json';

test('live outfit changes keep the same World canvas, story position and selected artwork',async({page})=>{
 test.setTimeout(240000);await page.emulateMedia({reducedMotion:'no-preference'});
 const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto('/');const canvas=page.locator('canvas[data-renderer=illustrated-2d]');await expect(canvas).toBeVisible();
 await page.locator('.chapter-dots button').nth(3).click();await expect.poll(async()=>Number(await canvas.getAttribute('data-story-progress'))).toBeCloseTo(3/9,2);
 const originalCanvas=await canvas.elementHandle(),x=Number(await canvas.getAttribute('data-character-x')),y=Number(await canvas.getAttribute('data-character-y'));
 for(const id of [...Object.keys(released),'original']){
  await page.getByRole('button',{name:'Open Wardrobe',exact:true}).click();const wardrobe=page.getByRole('region',{name:'Wardrobe application'});await expect(wardrobe).toBeVisible();
  await wardrobe.locator('.wardrobe-outfit-card').filter({hasText:collection.find(outfit=>outfit.id===id)!.name}).click();await wardrobe.getByRole('button',{name:'Apply appearance'}).click();
  await page.getByRole('button',{name:'Return to World',exact:true}).click();await expect(canvas).toHaveAttribute('data-outfit',id,{timeout:30000});await expect(canvas).toHaveAttribute('data-outfit-state','ready');
  expect(await originalCanvas!.evaluate(element=>element===document.querySelector('canvas[data-renderer=illustrated-2d]'))).toBe(true);
  expect(Number(await canvas.getAttribute('data-story-progress'))).toBeCloseTo(3/9,2);
  expect(Number(await canvas.getAttribute('data-character-x'))).toBeCloseTo(x,1);expect(Math.abs(Number(await canvas.getAttribute('data-character-y'))-y)).toBeLessThan(3);
  const src=await canvas.getAttribute('data-character-src');if(id==='original'){expect(src).toMatch(/^\/assets\/character\/[\w-]+\.webp$/);}else expect(src).toContain('/assets/character/outfits/'+id+'/');
 }
 expect(errors).toEqual([]);
});
