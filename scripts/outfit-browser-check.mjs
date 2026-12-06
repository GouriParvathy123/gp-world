// Exercise actual installed artwork, application state and stationary playback.
import {chromium,expect} from '@playwright/test';
import {writeFile,mkdir,readFile} from 'node:fs/promises';
expect.configure({timeout:20000});
const id=process.argv[2]||'vibe-coding',collection=JSON.parse(await readFile('content/outfit-collection.json','utf8')),outfit=collection.find(o=>o.id===id),registry=JSON.parse(await readFile('content/outfit-packs.generated.json','utf8'));if(!outfit||!registry[id])throw Error('Released outfit required');const outfitPattern=new RegExp('outfits/'+id+'/'),seatedPattern=new RegExp('outfits/'+id+'/seated.webp'),stationary=id==='vibe-coding'?'coding':/seated|seated-wave/;const dir='private/assets/outfit-packs/'+id+'/review';await mkdir(dir,{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'no-preference'}),errors=[],requests=[];
page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(r.url().includes('/assets/character/'))requests.push(r.url());});
await page.addInitScript(()=>{if(!localStorage.getItem('gp-theme'))localStorage.setItem('gp-theme','light');});
const stored=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('gp-character-v1')).applied.outfitId||'original');
try{
 await page.goto('http://127.0.0.1:3000/gourios?app=Wardrobe');
 const app=page.getByRole('region',{name:'Wardrobe application'}),sprite=app.locator('.wardrobe-sprite');
 await expect(app).toBeVisible();await expect(app.locator('.wardrobe-outfit-card')).toHaveCount(8);await expect(app.locator('.wardrobe-outfit-card:disabled')).toHaveCount(7-Object.keys(registry).length);
 await app.locator('.wardrobe-outfit-card').filter({hasText:outfit.name}).click();await expect(sprite).toHaveAttribute('style',seatedPattern);expect(await stored()).toBe('original');
 await app.getByRole('button',{name:'Cancel changes'}).click();await expect(sprite).toHaveAttribute('style',/\/character\/seated.webp/);
 await app.locator('.wardrobe-outfit-card').filter({hasText:outfit.name}).click();await app.getByRole('button',{name:'Apply appearance'}).click();await expect.poll(stored).toBe(id);
 const before=(await app.locator('.wardrobe-preview').boundingBox()).y;await app.locator('.wardrobe-outfit-grid').evaluate(el=>el.scrollTop=250);expect((await app.locator('.wardrobe-preview').boundingBox()).y).toBe(before);await app.locator('.wardrobe-outfit-grid').evaluate(el=>el.scrollTop=0);
 const playback=[];
 for(const action of ['walk','walk-front','walk-back','seated','type',...(id==='vibe-coding'?['coding']:[]),'read','paint','electronics','camera','stand','sit']){
  await app.getByLabel('Preview action').selectOption(action);await expect(sprite).toHaveAttribute('style',outfitPattern);
  const positions=new Set();for(let i=0;i<10;i++){positions.add(await sprite.evaluate(el=>el.style.backgroundPosition));await page.waitForTimeout(action==='coding'?400:120);}
  if(action!=='seated')expect(positions.size,action).toBeGreaterThan(1);playback.push({action,distinctPositions:positions.size});
 }
 await app.getByLabel('Preview action').selectOption('seated');await page.screenshot({path:dir+'/wardrobe-selected-desktop-day.png',fullPage:false,animations:'disabled'});
 await page.reload();await expect(sprite).toHaveAttribute('style',seatedPattern);expect(await stored()).toBe(id);
 await page.getByRole('button',{name:'Close GouriOS',exact:true}).click();await page.getByRole('button',{name:'Switch to dark theme',exact:true}).click();await page.goto('http://127.0.0.1:3000/gourios?app=Wardrobe');await expect(app).toBeVisible();await page.screenshot({path:dir+'/wardrobe-selected-desktop-night.png',fullPage:false,animations:'disabled'});
 await page.setViewportSize({width:390,height:844});await expect(app.getByRole('button',{name:'Apply appearance'})).toBeVisible();await page.screenshot({path:dir+'/wardrobe-selected-mobile.png',fullPage:false,animations:'disabled'});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await page.setViewportSize({width:1440,height:1000});requests.length=0;await page.goto('http://127.0.0.1:3000/');
 const canvas=page.locator('canvas[data-renderer=illustrated-2d]');await expect(canvas).toHaveAttribute('data-outfit',id);
 await page.locator('.chapter-dots button').nth(9).click();await expect.poll(async()=>Number(await canvas.getAttribute('data-story-progress'))).toBeGreaterThan(.99);await expect(canvas).toHaveAttribute('data-character-action',stationary);
 const frames=new Set();for(let i=0;i<12;i++){frames.add(await canvas.getAttribute('data-sprite-frame'));await page.waitForTimeout(350);}if(id==='vibe-coding')expect(frames.size).toBeGreaterThan(3);
 expect(requests.filter(url=>!url.includes('/outfits/'+id+'/'))).toEqual([]);
 await page.screenshot({path:dir+'/world-selected-night-idle.png'});
 await page.getByRole('button',{name:'Switch to light theme',exact:true}).click();await page.locator('.chapter-dots button').nth(9).click();await expect.poll(async()=>Number(await canvas.getAttribute('data-story-progress'))).toBeGreaterThan(.99);await expect(canvas).toHaveAttribute('data-outfit',id);await expect(canvas).toHaveAttribute('data-character-action',stationary);await page.waitForTimeout(1000);await page.screenshot({path:dir+'/world-selected-day-idle.png'});
 await page.getByRole('button',{name:'Free Roam',exact:true}).click();await page.keyboard.down('d');await expect(canvas).toHaveAttribute('data-character-action',/^walk/);await page.keyboard.up('d');await expect(canvas).toHaveAttribute('data-outfit',id);await page.keyboard.press('Escape');
 await page.evaluate(()=>localStorage.setItem('gp-desktop-v4',JSON.stringify({version:1,companion:true,widgets:{clock:false,notes:false,music:false,progress:false,project:false,learning:false}})));
 await page.goto('http://127.0.0.1:3000/gourios');await expect(page.locator('.desktop-companion')).toHaveAttribute('style',outfitPattern);await page.screenshot({path:dir+'/gourios-selected-companion.png',fullPage:false,animations:'disabled'});
 await page.goto('http://127.0.0.1:3000/gourios?app=Profile');await expect(page.locator('.avatar-portrait').first()).toHaveAttribute('style',seatedPattern);
 await page.goto('http://127.0.0.1:3000/gourios?app=Wardrobe');await app.getByRole('button',{name:'Restore original appearance'}).click();await expect.poll(stored).toBe('original');await expect(sprite).toHaveAttribute('style',/\/character\/seated.webp/);
 expect(errors).toEqual([]);const result={artwork:outfit.name+': actual released artwork',playback,stationaryFrames:frames.size,hasCodingLoop:id==='vibe-coding',apply:true,cancel:true,reset:true,persistence:true,selectedPackTexturesOnly:true,freeRoam:true,portrait:true,companion:true,desktop:true,mobile:true,themes:['light','dark'],errors};await writeFile(dir+'/browser-results.json',JSON.stringify(result,null,2));console.log(result);
}finally{await browser.close();}
