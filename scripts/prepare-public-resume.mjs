import {chromium} from '@playwright/test';
import {getDocument} from 'pdfjs-dist/legacy/build/pdf.mjs';
import {createCanvas} from '@napi-rs/canvas';
import {mkdir,writeFile} from 'node:fs/promises';
const browser=await chromium.launch({channel:'chrome',headless:true});
const page=await browser.newPage({reducedMotion:'reduce'});
await page.goto((process.env.RESUME_BASE_URL||'http://127.0.0.1:3000')+'/resume');
await page.evaluate(()=>document.fonts.ready);
const bytes=await page.pdf({path:'public/gouri-parvathy-resume.pdf',format:'A4',printBackground:true,preferCSSPageSize:true,tagged:true});
const pdf=await getDocument({data:new Uint8Array(bytes),useSystemFonts:true}).promise;
await mkdir('private/resume-review',{recursive:true});let text='';
for(let i=1;i<=pdf.numPages;i++){const p=await pdf.getPage(i),v=p.getViewport({scale:1.4}),c=createCanvas(v.width,v.height);await p.render({canvasContext:c.getContext('2d'),canvas:c,viewport:v}).promise;await writeFile(`private/resume-review/public-${i}.png`,c.toBuffer('image/png'));text+=(await p.getTextContent()).items.map(x=>x.str||'').join(' ')+'\n';}
if(/\+91\s*\d{10}/.test(text))throw new Error('Phone number found in public résumé');
if(!text.includes('GOURI')&&!text.includes('Gouri'))throw new Error('Résumé text missing');
await writeFile('private/resume-review/public-extracted.txt',text);console.log(JSON.stringify({pages:pdf.numPages,bytes:bytes.length,phoneExcluded:true,renderedPreviews:'private/resume-review/public-*.png'}));await browser.close();
