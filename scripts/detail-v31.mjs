import {chromium,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const dir='docs/gp-world-3.1/screenshots';await mkdir(dir,{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true}),report=[];
try{for(const theme of ['light','dark']){
 const context=await browser.newContext({baseURL:'http://127.0.0.1:3001',viewport:{width:390,height:844},reducedMotion:'no-preference'}),page=await context.newPage(),errors=[],scans=[];
 page.on('pageerror',e=>errors.push(e.message));
 const scan=async(name)=>{const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();scans.push({name,violations:result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))});};
 const shot=async(name)=>{await page.waitForTimeout(400);await page.screenshot({path:`${dir}/${theme}-${name}.png`});};
 await page.addInitScript(t=>localStorage.setItem('gp-theme',t),theme);await page.goto('http://127.0.0.1:3001');const canvas=page.locator('canvas[data-renderer=illustrated-2d]');await canvas.waitFor({state:'visible',timeout:60000});
 for(let chapter=0;chapter<=8;chapter++){const dot=await page.locator('.chapter-dots button').nth(chapter).boundingBox();await page.mouse.click(dot.x+dot.width/2,dot.y+dot.height/2);await expect.poll(async()=>Number(await canvas.getAttribute('data-story-progress'))).toBeCloseTo(chapter/8,2);await shot(`mobile-chapter-${String(chapter).padStart(2,'0')}`);if(chapter===1||chapter===5)await scan('Mobile World chapter '+chapter);}
 await page.getByRole('button',{name:'Free Roam',exact:true}).click();await expect(canvas).toHaveAttribute('data-character-action','idle');await shot('mobile-free-roam');await page.keyboard.press('Escape');
 await page.getByRole('button',{name:'GouriOS',exact:true}).click();
 for(const app of ['Gallery','Skills','Music','Settings']){await page.getByRole('button',{name:app+'.app',exact:true}).click();await shot(`mobile-app-${app.toLowerCase()}`);await scan('Mobile '+app);if(app==='Settings'){await page.getByRole('button',{name:'Reset visitor progress',exact:true}).click();await scan('Mobile reset confirmation');await page.getByRole('button',{name:'Keep my progress',exact:true}).click();}await page.getByRole('button',{name:'Close '+app,exact:true}).click();}
 await page.getByRole('button',{name:'START',exact:true}).click();await shot('mobile-start-menu');await scan('Mobile Start menu');await page.keyboard.press('Escape');
 for(const app of ['Help','Credits']){await page.getByRole('button',{name:'START',exact:true}).click();await page.getByLabel('Start menu').getByRole('button',{name:app,exact:true}).click();await shot(`mobile-app-${app.toLowerCase()}`);await scan('Mobile '+app);await page.getByRole('button',{name:'Close '+app,exact:true}).click();}
 await page.getByRole('button',{name:'Close GouriOS',exact:true}).click();
 const sizes=[];for(const route of ['/my-work','/playground','/connect']){await page.goto(route);sizes.push({route,smallParagraphs:await page.locator('main p').evaluateAll(nodes=>nodes.filter(n=>Number.parseFloat(getComputedStyle(n).fontSize)<14).map(n=>({class:n.className,parent:n.parentElement?.className,size:getComputedStyle(n).fontSize,text:n.textContent?.slice(0,70)})))});}
 report.push({theme,errors,scans,sizes});await context.close();
}}finally{await browser.close();}
await writeFile('docs/gp-world-3.1/detail-review.json',JSON.stringify(report,null,2));const violations=report.flatMap(r=>r.scans.filter(s=>s.violations.length));console.log(JSON.stringify({themes:report.length,scans:report.reduce((n,r)=>n+r.scans.length,0),browserErrors:report.flatMap(r=>r.errors),violations}));if(violations.length||report.some(r=>r.errors.length))process.exitCode=1;
