import {chromium} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
const dir='docs/gp-world-3.1/screenshots';await mkdir(dir,{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true});
const report=[];
for(const [width,height]of [[1440,900],[390,844]]){
 const context=await browser.newContext({viewport:{width,height},reducedMotion:'no-preference'}),page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>localStorage.setItem('gp-theme','light'));await page.goto('http://127.0.0.1:3000');await page.locator('canvas[data-renderer=illustrated-2d]').waitFor({timeout:60000});
 await page.screenshot({path:`${dir}/preview-${width}-entrance.png`});
 for(const chapter of [1,2,5,6]){await page.getByRole('button',{name:new RegExp(`^Chapter 0${chapter}:`)}).click();await page.waitForTimeout(1400);await page.screenshot({path:`${dir}/preview-${width}-chapter-${chapter}.png`});}
 await page.getByRole('button',{name:'GouriOS',exact:true}).click();await page.getByRole('region',{name:'Profile application',exact:true}).waitFor();await page.waitForTimeout(400);await page.screenshot({path:`${dir}/preview-${width}-os.png`});await page.getByRole('button',{name:'START',exact:true}).click();await page.screenshot({path:`${dir}/preview-${width}-start.png`});
 report.push({width,height,errors});await context.close();
}
await browser.close();await writeFile('docs/gp-world-3.1/preview.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
