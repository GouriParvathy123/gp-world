import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import vm from 'node:vm';
import ts from 'typescript';
export const collection=JSON.parse(await readFile('content/outfit-collection.json','utf8'));
const code=ts.transpileModule(await readFile('content/illustrated-world.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,context={exports:{}};
vm.runInNewContext(code,context,{timeout:1000});
export const original=context.exports.studioManifest;
export const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
export const originalFiles=[...new Set(Object.values(original.clips).map(c=>c.src.split('/').pop()))];
export function cellsFor(file){return [...new Set(Object.values(original.clips).filter(c=>c.src.endsWith('/'+file)).flatMap(c=>c.frames.map(f=>f.w===1254?0:f.y/512*3+f.x/512)))].sort((a,b)=>a-b);}
export const codingClip={src:'/assets/character/outfits/vibe-coding/coding.webp',frames:[600,700,600,700,110,700].map((ms,i)=>({x:i%3*512,y:Math.floor(i/3)*512,w:512,h:512,ms,worldHeight:475})),loop:true,anchor:{x:.5,y:.93}};
