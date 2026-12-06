import {chromium} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
const directory='artifacts/profile-studio';await mkdir(directory,{recursive:true});
const browser=await chromium.launch({channel:'chrome'}),measurements=[];
async function capture(page,name){await page.locator('.profile-hero-character').evaluate(async node=>{const img=new Image();img.src=getComputedStyle(node).backgroundImage.slice(5,-2);await img.decode();await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));});await page.screenshot({path:`${directory}/${name}.png`});}
try{
 for(const [width,height] of [[1920,1080],[1648,928],[1440,900],[1366,768],[1024,768],[768,1024],[390,844]]){
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:'reduce'}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:3000/gourios?app=Profile',{waitUntil:'networkidle',timeout:60000});await capture(page,`day-${width}`);
  const app=page.getByRole('region',{name:'Profile application'}),bounds={};for(const selector of ['.profile-hero','.profile-introduction','.profile-about','.profile-highlights','.profile-exploring','.os-taskbar'])bounds[selector]=await page.locator(selector).boundingBox();
  const content=await app.locator('.os-window-content').evaluate(e=>({clientHeight:e.clientHeight,scrollHeight:e.scrollHeight,clientWidth:e.clientWidth,scrollWidth:e.scrollWidth}));const columns={};for(const selector of ['.profile-left-column','.profile-right-column'])columns[selector]=await app.locator(selector).evaluate(e=>({clientHeight:e.clientHeight,scrollHeight:e.scrollHeight}));measurements.push({width,height,...content,columns,bounds});
  if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth))throw Error(`Horizontal overflow at ${width}`);
  if(width===1648){await page.getByRole('button',{name:'Change desktop theme'}).click();await capture(page,'night-1648');await page.getByRole('button',{name:/^(Open|Switch to) Wardrobe$/}).click();const wardrobe=page.getByRole('region',{name:'Wardrobe application'});await wardrobe.getByRole('button',{name:'Preview Cozy Study',exact:true}).first().click();await wardrobe.getByRole('button',{name:'Apply appearance'}).click();await page.getByRole('button',{name:'Switch to Profile',exact:true}).click();await capture(page,'cozy-night-1648');await page.getByRole('button',{name:'Change desktop theme'}).click();await capture(page,'cozy-day-1648');}
  if(width===1366){await app.locator('.profile-exploring li').last().scrollIntoViewIfNeeded();await capture(page,'day-1366-scrolled');}if(width===390){await app.locator('.profile-exploring li').last().scrollIntoViewIfNeeded();await capture(page,'day-390-scrolled');}
  if(errors.length)throw Error(errors.join('\n'));console.log(`Captured ${width}x${height}: ${content.clientHeight}/${content.scrollHeight}`);await page.close();
 }
 await writeFile(`${directory}/measurements.json`,JSON.stringify(measurements,null,2));
}finally{await browser.close();}
