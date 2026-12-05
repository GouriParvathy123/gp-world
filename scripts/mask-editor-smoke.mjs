import {chromium} from '@playwright/test';
const browser=await chromium.launch({channel:'chrome',headless:true}),page=await browser.newPage({viewport:{width:1440,height:1000}});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto('http://127.0.0.1:3000/mask-editor');await page.locator('.mask-workbench [role=status]').filter({hasText:'loaded at native dimensions'}).waitFor({timeout:30000});
await page.getByLabel('Zoom',{exact:true}).fill('.4');await page.screenshot({path:'private/assets/character-wardrobe/editor-review/editor.png',fullPage:true});
await page.getByLabel('Recolour preview',{exact:true}).check();await page.screenshot({path:'private/assets/character-wardrobe/editor-review/editor-preview.png',fullPage:true});
await page.evaluate(()=>{document.documentElement.dataset.theme='dark';});await page.screenshot({path:'private/assets/character-wardrobe/editor-review/editor-night.png',fullPage:true});
await page.setViewportSize({width:390,height:844});await page.getByLabel('Zoom',{exact:true}).fill('.2');await page.screenshot({path:'private/assets/character-wardrobe/editor-review/editor-mobile.png',fullPage:true});
console.log({status:await page.locator('.mask-workbench [role=status]').innerText(),errors});await browser.close();if(errors.length)process.exitCode=1;
