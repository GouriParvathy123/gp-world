import {test,expect} from '@playwright/test';
import {mkdir} from 'node:fs/promises';

test('magnetic wave follows the pointer without overlapping',async({page})=>{
 const folder='artifacts/magnetic-dock';await mkdir(folder,{recursive:true});
 await page.setViewportSize({width:1600,height:1000});await page.emulateMedia({reducedMotion:'no-preference'});
 await page.addInitScript(()=>localStorage.setItem('gp-desktop-v4',JSON.stringify({version:1,dockMagnify:true,dockIntensity:100})));
 await page.goto('http://127.0.0.1:3000/gourios');
 const icons=page.locator('.os-taskbar .dock-icon');await expect(icons.first()).toBeVisible();
 const dock=page.locator('.os-taskbar'),bounds=(await dock.boundingBox())!;
 await page.mouse.move(bounds.x+bounds.width/2,bounds.y-35);
 let frame=0;for(let x=bounds.x+24;x<bounds.x+bounds.width-20;x+=24){await page.mouse.move(x,bounds.y+bounds.height/2,{steps:2});await page.waitForTimeout(40);await page.screenshot({path:`${folder}/frame-${String(frame++).padStart(3,'0')}.png`,clip:{x:Math.max(0,bounds.x-100),y:Math.max(0,bounds.y-110),width:Math.min(1600-Math.max(0,bounds.x-100),bounds.width+200),height:Math.min(1000-Math.max(0,bounds.y-110),bounds.height+110)}});}
 const pair=await icons.nth(2).boundingBox();const next=await icons.nth(3).boundingBox();
 await page.mouse.move((pair!.x+pair!.width+next!.x)/2,pair!.y+pair!.height/2);await page.waitForTimeout(500);
 const scales=await icons.evaluateAll(nodes=>nodes.slice(2,4).map(node=>Number((node as HTMLElement).style.getPropertyValue('--dock-magnify'))));
 expect(scales[0]).toBeGreaterThan(1.1);expect(scales[1]).toBeGreaterThan(1.1);
 const art=await icons.locator('> .os-app-icon').evaluateAll(nodes=>nodes.map(node=>{const r=node.getBoundingClientRect();return {left:r.left,right:r.right}}));
 for(let i=1;i<art.length;i++)expect(art[i].left+1).toBeGreaterThanOrEqual(art[i-1].right);
 await page.screenshot({path:`${folder}/wave.png`});
 for(let x=bounds.x+bounds.width-20;x>bounds.x+24;x-=30)await page.mouse.move(x,bounds.y+bounds.height/2);
 await page.mouse.move(bounds.x,bounds.y-80);await page.waitForTimeout(600);
 await expect.poll(()=>icons.nth(2).evaluate(el=>Number((el as HTMLElement).style.getPropertyValue('--dock-magnify')))).toBeLessThan(1.01);
});

test('reduced motion and settings keep the dock usable',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.addInitScript(()=>localStorage.setItem('gp-desktop-v4',JSON.stringify({version:1,dockMagnify:true,dockIntensity:100,dockLaunchAnimations:true})));
 await page.goto('/gourios?app=Settings');
 const app=page.getByRole('region',{name:'Settings application'});
 await app.getByRole('button',{name:'Dock & Icons',exact:true}).click();
 await app.getByLabel('Dock icon size').selectOption('large');
 await expect(page.locator('.os-taskbar')).toHaveAttribute('data-dock-size','large');
 const icon=page.getByRole('button',{name:'Open Projects',exact:true});
 await expect(icon).not.toHaveAttribute('title',/.+/);await icon.hover();await expect(icon.locator('.dock-tooltip')).toBeVisible();
 expect(await icon.evaluate(el=>el.style.getPropertyValue('--dock-magnify'))).toBe('');
 await icon.click();const window=page.getByRole('region',{name:'Projects application'});await expect(window).toBeVisible();
 const running=page.getByRole('button',{name:'Switch to Projects',exact:true});await expect(running).toHaveClass(/running/);
 await window.getByRole('button',{name:'Minimise Projects'}).click();await running.click();await expect(window).toBeVisible();
});

test('magnification can be disabled and preserves its preference',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto('/gourios?app=Settings');const settings=page.getByRole('region',{name:'Settings application'});
 await settings.getByRole('button',{name:'Dock & Icons',exact:true}).click();
 const toggle=settings.getByRole('switch',{name:'Magnify dock icons'});await toggle.uncheck();
 const icon=page.getByRole('button',{name:'Open Projects',exact:true});await icon.hover();
 expect(await icon.evaluate(el=>el.style.getPropertyValue('--dock-magnify'))).toBe('');
 await page.reload();await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('gp-desktop-v4')||'{}').dockMagnify)).toBe(false);
});

test('touch keeps a stable dock and can open an app',async({browser})=>{
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 await context.addInitScript(()=>localStorage.setItem('gp-desktop-v4',JSON.stringify({version:1,dockMagnify:true,dockIntensity:100})));
 const page=await context.newPage();await page.goto('http://127.0.0.1:3000/gourios');
 const icon=page.getByRole('button',{name:'Open Projects',exact:true});await icon.tap();
 await expect(page.getByRole('region',{name:'Projects application'})).toBeVisible();
 expect(await page.getByRole('button',{name:'Switch to Projects',exact:true}).evaluate(el=>el.style.getPropertyValue('--dock-magnify'))).toBe('');
 await context.close();
});
