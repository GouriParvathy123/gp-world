// Exercise actual installed artwork, application state and stationary playback.
import {chromium,expect} from '@playwright/test';
import {writeFile,mkdir} from 'node:fs/promises';
const dir='private/assets/outfit-packs/vibe-coding/review';await mkdir(dir,{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'no-preference'}),errors=[],requests=[];
page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(r.url().includes('/assets/character/'))requests.push(r.url());});
await page.addInitScript(()=>{if(!localStorage.getItem('gp-theme'))localStorage.setItem('gp-theme','light');});
const stored=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('gp-character-v1')).applied.outfitId||'original');
try{
 await page.goto('http://127.0.0.1:3000/gourios?app=Wardrobe');
 const app=page.getByRole('region',{name:'Wardrobe application'}),sprite=app.locator('.wardrobe-sprite');
 await expect(app).toBeVisible();await expect(app.locator('.wardrobe-outfit-card')).toHaveCount(8);await expect(app.locator('.wardrobe-outfit-card:disabled')).toHaveCount(6);
 await app.locator('.wardrobe-outfit-card').filter({hasText:'Vibe Coding'}).click();await expect(sprite).toHaveAttribute('style',/outfits\/vibe-coding\/seated.webp/);expect(await stored()).toBe('original');
 await app.getByRole('button',{name:'Cancel changes'}).click();await expect(sprite).toHaveAttribute('style',/\/character\/seated.webp/);
 await app.locator('.wardrobe-outfit-card').filter({hasText:'Vibe Coding'}).click();await app.getByRole('button',{name:'Apply appearance'}).click();await expect.poll(stored).toBe('vibe-coding');
 const before=(await app.locator('.wardrobe-preview').boundingBox()).y;await app.locator('.wardrobe-outfit-grid').evaluate(el=>el.scrollTop=250);expect((await app.locator('.wardrobe-preview').boundingBox()).y).toBe(before);await app.locator('.wardrobe-outfit-grid').evaluate(el=>el.scrollTop=0);
 const playback=[];
 for(const action of ['walk','walk-front','walk-back','seated','type','coding','read','paint','electronics','camera','stand','sit']){
  await app.getByLabel('Preview action').selectOption(action);await expect(sprite).toHaveAttribute('style',/outfits\/vibe-coding\//);
  const positions=new Set();for(let i=0;i<10;i++){positions.add(await sprite.evaluate(el=>el.style.backgroundPosition));await page.waitForTimeout(action==='coding'?400:120);}
  if(action!=='seated')expect(positions.size,action).toBeGreaterThan(1);playback.push({action,distinctPositions:positions.size});
 }
 await app.getByLabel('Preview action').selectOption('seated');await page.screenshot({path:dir+'/wardrobe-vibe-desktop-day.png',fullPage:true});
 await page.reload();await expect(sprite).toHaveAttribute('style',/outfits\/vibe-coding\/seated.webp/);expect(await stored()).toBe('vibe-coding');
 await page.getByRole('button',{name:'Close GouriOS',exact:true}).click();await page.getByRole('button',{name:'Switch to dark theme',exact:true}).click();await page.goto('http://127.0.0.1:3000/gourios?app=Wardrobe');await expect(app).toBeVisible();await page.screenshot({path:dir+'/wardrobe-vibe-desktop-night.png',fullPage:true});
 await page.setViewportSize({width:390,height:844});await expect(app.getByRole('button',{name:'Apply appearance'})).toBeVisible();await page.screenshot({path:dir+'/wardrobe-vibe-mobile.png',fullPage:true});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await page.setViewportSize({width:1440,height:1000});requests.length=0;await page.goto('http://127.0.0.1:3000/');
 const canvas=page.locator('canvas[data-renderer=illustrated-2d]');await expect(canvas).toHaveAttribute('data-outfit','vibe-coding');
 await page.locator('.chapter-dots button').nth(9).click();await expect.poll(async()=>Number(await canvas.getAttribute('data-story-progress'))).toBeGreaterThan(.99);await expect(canvas).toHaveAttribute('data-character-action','coding');
 const frames=new Set();for(let i=0;i<12;i++){frames.add(await canvas.getAttribute('data-sprite-frame'));await page.waitForTimeout(350);}expect(frames.size).toBeGreaterThan(3);
 expect(requests.filter(url=>!url.includes('/outfits/vibe-coding/'))).toEqual([]);
 await page.screenshot({path:dir+'/world-vibe-night-coding.png'});
 await page.getByRole('button',{name:'Switch to light theme',exact:true}).click();await page.locator('.chapter-dots button').nth(9).click();await expect.poll(async()=>Number(await canvas.getAttribute('data-story-progress'))).toBeGreaterThan(.99);await expect(canvas).toHaveAttribute('data-outfit','vibe-coding');await expect(canvas).toHaveAttribute('data-character-action','coding');await page.waitForTimeout(1000);await page.screenshot({path:dir+'/world-vibe-day-coding.png'});
 await page.getByRole('button',{name:'Free Roam',exact:true}).click();await page.keyboard.down('d');await expect(canvas).toHaveAttribute('data-character-action',/^walk/);await page.keyboard.up('d');await expect(canvas).toHaveAttribute('data-outfit','vibe-coding');await page.keyboard.press('Escape');
 await page.evaluate(()=>localStorage.setItem('gp-desktop-v4',JSON.stringify({version:1,companion:true,widgets:{clock:false,notes:false,music:false,progress:false,project:false,learning:false}})));
 await page.goto('http://127.0.0.1:3000/gourios');await expect(page.locator('.desktop-companion')).toHaveAttribute('style',/outfits\/vibe-coding\//);await page.screenshot({path:dir+'/gourios-vibe-companion.png',fullPage:true});
 await page.goto('http://127.0.0.1:3000/gourios?app=Profile');await expect(page.locator('.avatar-portrait').first()).toHaveAttribute('style',/outfits\/vibe-coding\/seated.webp/);
 await page.goto('http://127.0.0.1:3000/gourios?app=Wardrobe');await app.getByRole('button',{name:'Restore original appearance'}).click();await expect.poll(stored).toBe('original');await expect(sprite).toHaveAttribute('style',/\/character\/seated.webp/);
 expect(errors).toEqual([]);const result={artwork:'Vibe Coding: actual released artwork',playback,stationaryCodingFrames:frames.size,apply:true,cancel:true,reset:true,persistence:true,selectedPackTexturesOnly:true,freeRoam:true,portrait:true,companion:true,desktop:true,mobile:true,themes:['light','dark'],errors};await writeFile(dir+'/browser-results.json',JSON.stringify(result,null,2));console.log(result);
}finally{await browser.close();}
