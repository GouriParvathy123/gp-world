import {chromium} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
const dir='artifacts/wardrobe-atelier';await mkdir(dir,{recursive:true});
const measurements=[];
const browser=await chromium.launch({channel:'chrome'});
try{
 for(const [width,height] of [[1648,928],[1920,1080],[1440,900],[1366,768],[768,1024],[390,844]]){
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:'reduce'});
  page.on('pageerror',e=>{throw e;});
  await page.goto('http://127.0.0.1:3000/gourios?app=Wardrobe',{waitUntil:'networkidle',timeout:60000});
  await page.screenshot({path:`${dir}/original-${width}.png`});
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
  if(overflow)throw new Error(`Document overflow at ${width}`);
  const dimensions=await page.locator('.app-wardrobe .os-window-content').evaluate(e=>({client:e.clientHeight,scroll:e.scrollHeight}));
  const boxes={};for(const selector of ['.atelier-workspace','.atelier-mirror','.atelier-grid','.atelier-footer','.os-taskbar'])boxes[selector]=await page.locator(selector).boundingBox();
  measurements.push({width,height,...dimensions,boxes});
  if(width>=1366&&dimensions.scroll>dimensions.client+1)throw Error('Desktop vertical overflow at '+width);
  const app=page.getByRole('region',{name:'Wardrobe application'});
  await app.getByRole('button',{name:'Preview Cozy Study',exact:true}).first().click();await page.screenshot({path:`${dir}/cozy-${width}.png`});
  if(width===1648){
   await app.getByRole('button',{name:'Preview Creative Afternoon',exact:true}).first().click();await page.screenshot({path:`${dir}/creative-1648.png`});
   await app.getByRole('button',{name:'Preview Cozy Study',exact:true}).first().click();
   await app.getByRole('button',{name:'Save Cozy Study',exact:true}).click();await app.getByRole('button',{name:/Saved Looks/}).click();await page.screenshot({path:`${dir}/saved.png`});
   await app.getByRole('button',{name:'Currently Wearing',exact:true}).click();await page.screenshot({path:`${dir}/wearing.png`});
   await app.getByRole('button',{name:'Collection',exact:true}).click();await app.getByRole('button',{name:'List view'}).click();await page.screenshot({path:`${dir}/list.png`});await app.getByRole('button',{name:'Grid view'}).click();
   await app.getByRole('button',{name:'Preview Vibe Coding',exact:true}).first().click();await app.getByRole('button',{name:'Toggle preview lighting'}).click();await page.getByRole('button',{name:'Change desktop theme'}).click();await page.screenshot({path:`${dir}/vibe-night.png`});
   await app.getByRole('button',{name:'Walking',exact:true}).click();await page.screenshot({path:`${dir}/walking.png`});
  }
  console.log(`Captured ${width} x ${height}`);await page.close();
 }
 await writeFile(`${dir}/layout-measurements.json`,JSON.stringify(measurements,null,2));
}finally{await browser.close();}
