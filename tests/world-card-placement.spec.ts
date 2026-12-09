import {test,expect} from '@playwright/test';
import {nextCardSide} from '../lib/world-card-placement';
test('projection anticipates movement and the centre dead band retains the current side',()=>{
 expect(nextCardSide('left',410,1000,0)).toBe('right');expect(nextCardSide('right',590,1000,0)).toBe('left');
 expect(nextCardSide('right',510,1000,0)).toBe('right');expect(nextCardSide('left',490,1000,0)).toBe('left');
 expect(nextCardSide('left',460,1000,-250)).toBe('right');expect(nextCardSide('right',540,1000,250)).toBe('left');
});
test('story scrolling and manual roam use the actual rendered character position',async({page})=>{
 test.setTimeout(120000);await page.setViewportSize({width:1536,height:864});await page.emulateMedia({reducedMotion:'no-preference'});await page.goto('/');const canvas=page.locator('canvas[data-renderer=illustrated-2d]'),world=page.locator('.v4-world');await expect(canvas).toBeVisible();
 const move=async(p:number)=>{await page.evaluate(v=>{const r=document.querySelector('.world-experience') as HTMLElement,s=document.querySelector('.world-stage') as HTMLElement,h=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-height'));scrollTo({top:r.getBoundingClientRect().top+scrollY-h+v*(r.offsetHeight-s.offsetHeight),behavior:'instant'});},p);await page.waitForTimeout(700)};
 for(const progress of [0.1,.25,.45,.7,.9,.7,.45,.25,.1]){await move(progress);const b=JSON.parse((await canvas.getAttribute('data-character-bounds'))!);const size=JSON.parse((await canvas.getAttribute('data-scene-size'))!);const center=(b.left+b.right)/2/size.width;const side=await world.getAttribute('data-card-side');if(center<.34)expect(side).toBe('right');if(center>.66)expect(side).toBe('left');}
 await page.getByRole('button',{name:'Free Roam',exact:true}).click();await page.keyboard.down('a');await page.waitForTimeout(2500);await page.keyboard.up('a');await expect(world).toHaveAttribute('data-card-side','right');await page.keyboard.down('d');await page.waitForTimeout(5000);await page.keyboard.up('d');await expect(world).toHaveAttribute('data-card-side','left');
});
