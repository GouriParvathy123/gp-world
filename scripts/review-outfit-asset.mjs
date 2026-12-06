// Explicit human/assistant visual-review record; image existence is never approval.
import {readFile,writeFile} from 'node:fs/promises';
import sharp from 'sharp';
import {collection,hash} from './outfit-pack-common.mjs';
const [id,name,...flags]=process.argv.slice(2);if(!collection.some(o=>o.id===id&&id!=='original'))throw Error('Unknown outfit');
if(!['--identity','--registration','--transparency','--playback'].every(f=>flags.includes(f)))throw Error('Explicit identity, registration, transparency and playback review flags required');
const root=`private/assets/outfit-packs/${id}`,progress=JSON.parse(await readFile(root+'/progress.json','utf8')),a=progress.assets[name+'.webp'];if(!a||a.status==='not-generated')throw Error('No generated artwork to review');
const png=await readFile(a.master),webp=await readFile(a.stagedRuntime),m=await sharp(png).metadata(),w=await sharp(webp).metadata(),stats=await sharp(png).stats();if(hash(png)!==a.masterSha256||hash(webp)!==a.sha256||m.width!==a.width||m.height!==a.height||w.width!==a.width||w.height!==a.height||!m.hasAlpha||!w.hasAlpha||stats.isOpaque)throw Error('Structural checks failed');
if(name==='seated'&&!flags.includes('--anchor-approved'))throw Error('Identity-anchor approval must be recorded explicitly');
if(a.requiredCells.length>1){const playback=JSON.parse(await readFile(root+'/review/browser-playback-'+name+'.json','utf8'));if(!playback.passed||playback.sha256!==a.sha256)throw Error('Current staged artwork must pass actual browser playback before review');}
a.status='reviewed';a.reviewedCells=[...a.requiredCells];a.review={identity:true,registration:true,transparency:true,playback:true};a.reviewedAt=new Date().toISOString();a.reviewNote=flags.find(f=>f.startsWith('--note='))?.slice(7)||'Explicit visual review against approved outfit anchor and original pose reference';
if(name==='seated'){progress.anchorReviewed=true;progress.anchorApproval=a.reviewNote;progress.status='in-progress';}
await writeFile(root+'/progress.json',JSON.stringify(progress,null,2)+'\n');console.log({asset:name,reviewedCells:a.reviewedCells,remaining:Object.values(progress.assets).filter(a=>a.status!=='reviewed').length});
