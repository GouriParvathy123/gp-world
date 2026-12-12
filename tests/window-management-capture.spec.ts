import {test,expect} from '@playwright/test';

test('capture representative GPOS window layouts',async({page})=>{
  await page.setViewportSize({width:1600,height:1000});
  await page.goto('/gourios?app=Projects');
  const projects=page.getByRole('region',{name:'Projects application'});
  await expect(projects).toBeVisible();
  await page.screenshot({path:'artifacts/window-management/current-floating.png'});
  await projects.locator('.window-maximise').click();
  await expect(projects).toHaveAttribute('data-window-mode','maximised');
  await page.screenshot({path:'artifacts/window-management/current-maximised.png'});
  await projects.locator('.window-maximise').hover();
  await projects.getByRole('button',{name:'Left half',exact:true}).click();
  await page.getByRole('button',{name:'Open Terminal',exact:true}).click();
  const terminal=page.getByRole('region',{name:'Terminal application'});
  await terminal.locator('.window-maximise').hover();
  await terminal.getByRole('button',{name:'Right half',exact:true}).click();
  await page.screenshot({path:'artifacts/window-management/current-split.png'});
  await page.setViewportSize({width:1366,height:768});
  await page.screenshot({path:'artifacts/window-management/current-laptop.png'});
  await page.setViewportSize({width:768,height:1024});
  await page.goto('/gourios?app=Settings');
  await expect(page.getByRole('region',{name:'Settings application'})).toBeVisible();
  await page.screenshot({path:'artifacts/window-management/current-tablet.png'});
  await page.setViewportSize({width:390,height:844});
  await page.screenshot({path:'artifacts/window-management/current-mobile.png'});
});

test('capture wardrobe and settings in a wide split',async({page})=>{
 await page.setViewportSize({width:1600,height:1000});
 await page.goto('/gourios?app=Wardrobe');
 const wardrobe=page.getByRole('region',{name:'Wardrobe application'});
 await wardrobe.locator('.window-maximise').hover();
 await wardrobe.getByRole('button',{name:'Wide left',exact:true}).click();
 await page.getByRole('button',{name:'Open Settings',exact:true}).click();
 const settings=page.getByRole('region',{name:'Settings application'});
 await settings.locator('.window-maximise').hover();
 await settings.getByRole('button',{name:'Narrow right',exact:true}).click();
 await page.screenshot({path:'artifacts/window-management/current-wardrobe-settings.png'});
});
