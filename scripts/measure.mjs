import { chromium } from '@playwright/test';
import { mkdir,writeFile } from 'node:fs/promises';
const browser=await chromium.launch({channel:'chrome',headless:true});
const results=[];
for(const width of [1440,390]){
  const context=await browser.newContext({viewport:{width,height:width===390?844:1000},reducedMotion:'reduce'});
  const page=await context.newPage();
  await page.addInitScript(()=>{
    sessionStorage.setItem('gp-intro','1');localStorage.setItem('gp-theme','dark');
    window.__metrics={lcp:0,cls:0};
    new PerformanceObserver(list=>{for(const entry of list.getEntries())window.__metrics.lcp=entry.startTime;}).observe({type:'largest-contentful-paint',buffered:true});
    new PerformanceObserver(list=>{for(const entry of list.getEntries())if(!entry.hadRecentInput)window.__metrics.cls+=entry.value;}).observe({type:'layout-shift',buffered:true});
  });
  const external=new Set();page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1')&&!r.url().startsWith('data:')&&!r.url().startsWith('blob:'))external.add(new URL(r.url()).origin);});
  await page.goto(process.env.MEASURE_URL||'http://127.0.0.1:3001');await page.locator('.world-stage canvas[data-renderer=illustrated-2d]').waitFor();const canvasVisibleMs=await page.evaluate(()=>performance.now());await page.waitForTimeout(1500);
  const metrics=await page.evaluate(()=>{const n=performance.getEntriesByType('navigation')[0];return {fcp:performance.getEntriesByName('first-contentful-paint')[0]?.startTime,...window.__metrics,domContentLoaded:n.domContentLoadedEventEnd,resources:performance.getEntriesByType('resource').length,windowResourceTransferBytes:performance.getEntriesByType('resource').reduce((a,r)=>a+r.transferSize,0)};});
  results.push({width,measurementScope:'Window resource timings exclude worker fetches; one local observation, not a cold-device benchmark.',environment:'Local production server; headless installed Chrome; no CPU/network throttling; single fresh context; reduced motion',canvasVisibleMs,firstIllustratedFrameMs:Number(await page.locator('.world-stage canvas').getAttribute('data-first-frame-ms')),...metrics,observedExternalPageOrigins:[...external]});await context.close();
}
await mkdir('docs/gp-world-3.1',{recursive:true});await writeFile('docs/gp-world-3.1/performance.json',JSON.stringify(results,null,2));console.log(JSON.stringify(results,null,2));await browser.close();
