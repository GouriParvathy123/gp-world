import {test,expect} from '@playwright/test';
test('atelier draft, favorites, search, history and preview settings remain independent',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});await page.goto('/gourios?app=Wardrobe');const app=page.getByRole('region',{name:'Wardrobe application'});
 const stored=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('gp-character-v1')||'{}').applied);
 await expect.poll(stored).toBeTruthy();const original=await stored();
 await app.getByRole('button',{name:'Preview Cozy Study',exact:true}).first().click();
 expect(await stored()).toEqual(original);
 await app.getByRole('button',{name:'Save Cozy Study',exact:true}).click();
 await app.getByRole('button',{name:/Saved Looks/}).click();await expect(app.locator('.atelier-card')).toHaveCount(1);
 await app.getByRole('button',{name:'List view'}).click();await expect(app.locator('.atelier-grid')).toHaveClass(/is-list/);
 await app.getByLabel('Search looks',{exact:true}).fill('missing outfit');await expect(app.getByText('No looks found.',{exact:false})).toBeVisible();await app.getByRole('button',{name:'Clear search'}).click();
 await app.getByRole('button',{name:'Apply appearance'}).click();expect((await stored()).outfitId).toBe('cozy-study');
 await app.getByRole('button',{name:'History',exact:true}).click();await expect(app.locator('.atelier-history')).toContainText('Cozy Study');
 await page.reload();await app.getByRole('button',{name:/Saved Looks/}).click();await expect(app.locator('.atelier-card')).toHaveCount(1);
 await app.getByRole('button',{name:'Next outfit'}).click();await app.getByRole('button',{name:'Cancel Changes'}).click();await expect(app.locator('.atelier-inspector h3')).toHaveText('Cozy Study');
 await app.getByRole('button',{name:'Restore Original'}).click();expect((await stored()).outfitId).toBeUndefined();
 await app.getByRole('button',{name:'Expand preview'}).click();const expanded=page.getByRole('dialog',{name:'Expanded character preview'});await expect(expanded).toBeVisible();await page.keyboard.press('Escape');await expect(expanded).toHaveCount(0);
 await app.getByRole('button',{name:'Walking',exact:true}).click();await expect(app.locator('.wardrobe-sprite')).toHaveAttribute('style',/walk.webp/);
 await app.getByLabel('Loop',{exact:true}).uncheck();await page.waitForTimeout(1300);const style=await app.locator('.wardrobe-sprite').getAttribute('style');await page.waitForTimeout(250);expect(await app.locator('.wardrobe-sprite').getAttribute('style')).toBe(style);
 await app.getByLabel('More preview actions',{exact:true}).click();await app.getByRole('button',{name:'Photography',exact:true}).click();await expect(app.locator('.wardrobe-sprite')).toHaveAttribute('style',/camera.webp/);
 const footer=await app.locator('.atelier-footer').boundingBox(),dock=await page.locator('.os-taskbar').boundingBox();expect(footer!.y+footer!.height).toBeLessThanOrEqual(dock!.y);
});

test('desktop atelier fits at normal zoom with complete preview, cards and footer above dock',async({page})=>{
 for(const [width,height] of [[1920,1080],[1648,928],[1440,900],[1366,768]]){
  await page.setViewportSize({width,height});await page.goto('/gourios?app=Wardrobe');const app=page.getByRole('region',{name:'Wardrobe application'});await expect(app.locator('.atelier-grid .atelier-card')).toHaveCount(6);
  await expect.poll(()=>app.locator('.os-window-content').evaluate(e=>e.scrollHeight-e.clientHeight)).toBeLessThanOrEqual(1);
  const body=await app.locator('.os-window-content').boundingBox(),footer=await app.locator('.atelier-footer').boundingBox(),dock=await page.locator('.os-taskbar').boundingBox(),mirror=await app.locator('.atelier-mirror').boundingBox(),sprite=await app.locator('.wardrobe-sprite').boundingBox();
  expect(footer!.y+footer!.height).toBeLessThanOrEqual(dock!.y);expect(mirror!.y).toBeGreaterThanOrEqual(body!.y);expect(mirror!.y+mirror!.height).toBeLessThanOrEqual(footer!.y);expect(sprite!.y).toBeGreaterThanOrEqual(mirror!.y);expect(sprite!.y+sprite!.height).toBeLessThanOrEqual(mirror!.y+mirror!.height);
  for(const card of await app.locator('.atelier-card').all()){const box=await card.boundingBox();expect(box!.y+box!.height).toBeLessThanOrEqual(footer!.y+1);}
  const lastRow=await app.locator('.atelier-inspector dl>div').last().boundingBox();expect(lastRow!.y+lastRow!.height).toBeLessThanOrEqual(footer!.y);await expect(app.locator('.atelier-nav-toggle')).toBeHidden();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
 }
});
