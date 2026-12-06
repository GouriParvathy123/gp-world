import {test,expect} from '@playwright/test';
import {projects,achievements} from '../content/portfolio';
test('Profile routes through existing apps, searches content and follows applied appearance',async({page})=>{
 await page.goto('/gourios?app=Profile');const app=page.getByRole('region',{name:'Profile application'});
 await expect(app.locator('.profile-introduction h2')).toContainText('Gouri Parvathy');await expect(app.locator('.profile-greeting')).toHaveText('Hello, I’m');
 await expect(app.locator('.profile-highlight-tiles')).toContainText(`${projects.length} projects`);await expect(app.locator('.profile-highlight-tiles')).toContainText(`${achievements.length} coding badges`);
 await expect(app.locator('.profile-polaroid')).toContainText('Decorative studio study');
 await app.getByRole('button',{name:'Open Résumé',exact:false}).click();await expect(page.getByRole('region',{name:'Resume application'})).toBeVisible();await page.getByRole('button',{name:'Close Resume',exact:true}).click();
 await app.getByRole('button',{name:'Let’s Connect',exact:true}).click();await expect(page.getByRole('region',{name:'Connect application'})).toBeVisible();await page.getByRole('button',{name:'Close Connect',exact:true}).click();
 await app.locator('.profile-sidebar nav').getByRole('button',{name:'Career',exact:true}).click();await expect(page.getByRole('region',{name:'Career application'})).toBeVisible();await page.getByRole('button',{name:'Close Career',exact:true}).click();
 await app.locator('.profile-highlight-tiles button').first().click();await expect(page.getByRole('region',{name:'Projects application'})).toBeVisible();await page.getByRole('button',{name:'Close Projects',exact:true}).click();
 const search=app.getByLabel('Search in Profile',{exact:true});await search.fill('architecture');await app.locator('.profile-search-results').getByRole('button',{name:/Currently Exploring/}).click();await expect(app.locator('#profile-exploring')).toBeFocused();
 await search.fill('zzzz-no-match');await expect(app.locator('.profile-search-results')).toContainText('No matches');await search.press('Escape');await expect(search).toHaveValue('');await expect(app).toBeVisible();
 await page.getByRole('button',{name:/^(Open|Switch to) Wardrobe$/}).click();const wardrobe=page.getByRole('region',{name:'Wardrobe application'});await wardrobe.getByRole('button',{name:'Preview Cozy Study',exact:true}).first().click();await wardrobe.getByRole('button',{name:'Apply appearance'}).click();await page.getByRole('button',{name:'Switch to Profile',exact:true}).click();await expect(app.locator('.profile-hero-character')).toHaveAttribute('data-outfit','cozy-study');
 await page.reload();await expect(app.locator('.profile-hero-character')).toHaveAttribute('data-outfit','cozy-study');await expect(app.locator('.profile-hero-character')).toHaveAttribute('data-pose','seated');
 await app.getByRole('button',{name:'Minimise Profile',exact:true}).click();await expect(app).toBeHidden();await page.getByRole('button',{name:'Switch to Profile',exact:true}).click();await expect(app).toBeVisible();
});
test('Profile responsive layout keeps character, content and dock clear',async({page})=>{
 test.setTimeout(120000);
 for(const [width,height] of [[1920,1080],[1648,928],[1440,900],[1366,768],[1024,768],[768,1024],[390,844]]){
  await page.setViewportSize({width,height});await page.goto('/gourios?app=Profile');const app=page.getByRole('region',{name:'Profile application'});await expect(app.locator('.profile-hero-character')).toBeVisible();
  const body=await app.locator('.os-window-content').boundingBox(),dock=await page.locator('.os-taskbar').boundingBox();expect(body!.y+body!.height).toBeLessThanOrEqual(dock!.y);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  if(width>=1024){
   await expect.poll(()=>app.locator('.os-window-content').evaluate(e=>e.scrollHeight-e.clientHeight)).toBeLessThanOrEqual(1);
   for(const column of ['.profile-left-column','.profile-right-column']){
    const region=app.locator(column);
    if(width>=1648)expect(await region.evaluate(e=>e.scrollHeight-e.clientHeight)).toBeLessThanOrEqual(1);
   }
   const highlights=app.locator('.profile-highlights'),exploring=app.locator('.profile-exploring');
   const highlightBounds=await highlights.boundingBox(),exploreBounds=await exploring.boundingBox();
   expect(highlightBounds!.y+highlightBounds!.height).toBeLessThanOrEqual(exploreBounds!.y);
   await exploring.locator('li').last().scrollIntoViewIfNeeded();
   const last=await exploring.locator('li').last().boundingBox();expect(last!.y+last!.height).toBeLessThanOrEqual(body!.y+body!.height+1);
  }
  if(width===390){await app.getByRole('button',{name:'Applications',exact:true}).click();await expect(app.locator('.profile-sidebar nav')).toBeVisible();await app.locator('.profile-sidebar nav').getByRole('button',{name:'Profile',exact:true}).click();await expect(app.locator('.profile-sidebar nav')).toBeHidden();}
 }
});

test('Profile sidebar opens all registered destinations and preserves window focus',async({page})=>{
 test.setTimeout(120000);await page.goto('/gourios?app=Profile');const profile=page.getByRole('region',{name:'Profile application'});
 for(const name of ['Career','Projects','Skills','Knowledge','Achievements','Playground','Gallery','Terminal','Connect','Resume','Settings']){
  await profile.locator('.profile-sidebar nav').getByRole('button',{name:name==='Resume'?'Résumé':name,exact:true}).click();const app=page.getByRole('region',{name:name+' application',exact:true});await expect(app).toHaveClass(/focused/);await page.getByRole('button',{name:'Close '+name,exact:true}).click();await expect(app).toHaveCount(0);
 }
});

test('Profile blink uses approved frames and stops for reduced motion',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});await page.goto('/gourios?app=Profile');
 const observed=await page.waitForFunction(()=>{const node=document.querySelector('.profile-hero-character');return node?.getAttribute('data-pose')==='blink'&&node.getAttribute('style')?.includes('blink.webp')?node.getAttribute('style'):null;},null,{polling:50,timeout:12000});
 expect(await observed.jsonValue()).toContain('blink.webp');
 await page.emulateMedia({reducedMotion:'reduce'});await expect(page.locator('.profile-hero-character')).toHaveAttribute('data-pose','seated');await page.waitForTimeout(350);await expect(page.locator('.profile-hero-character')).toHaveAttribute('style',/seated.webp/);
});
