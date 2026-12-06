import {chromium} from '@playwright/test';
import {mkdir} from 'node:fs/promises';
const dir='artifacts/wardrobe-atelier';await mkdir(dir,{recursive:true});
const browser=await chromium.launch({channel:'chrome'});
try{
 for(const [width,height] of [[1648,928],[1920,1080],[1440,900],[1366,768],[768,1024],[390,844]]){
  const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
  page.on('pageerror',e=>{throw e;});
  await page.goto('http://127.0.0.1:3000/gourios?app=Wardrobe',{waitUntil:'networkidle',timeout:60000});
  await page.screenshot({path:`${dir}/original-${width}.png`});
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
  if(overflow)throw new Error(`Document overflow at ${width}`);
  const app=page.getByRole('region',{name:'Wardrobe application'});
  await app.getByRole('button',{name:'Preview Cozy Study',exact:true}).first().click();await page.screenshot({path:`${dir}/cozy-${width}.png`});
  if(width===1648){
   await app.getByRole('button',{name:'Save Cozy Study',exact:true}).click();await app.getByRole('button',{name:/Saved Looks/}).click();await page.screenshot({path:`${dir}/saved.png`});
   await app.getByRole('button',{name:'Currently Wearing',exact:true}).click();await page.screenshot({path:`${dir}/wearing.png`});
   await app.getByRole('button',{name:'Collection',exact:true}).click();await app.getByRole('button',{name:'List view'}).click();await page.screenshot({path:`${dir}/list.png`});await app.getByRole('button',{name:'Grid view'}).click();
   await app.getByRole('button',{name:'Preview Vibe Coding',exact:true}).first().click();await app.getByRole('button',{name:'Toggle preview lighting'}).click();await page.getByRole('button',{name:'Change desktop theme'}).click();await page.screenshot({path:`${dir}/vibe-night.png`});
   await app.getByRole('button',{name:'Walking',exact:true}).click();await page.screenshot({path:`${dir}/walking.png`});
  }
  console.log(`Captured ${width} x ${height}`);await page.close();
 }
}finally{await browser.close();}
