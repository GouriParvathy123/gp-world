// Read-only inventory of registered character cells and locally available mask candidates.
// Run with: node scripts/wardrobe-coverage.mjs
import {existsSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
const root='private/assets/character-wardrobe',out=`${root}/coverage`;
mkdirSync(out,{recursive:true});
const standalone=['seated','blink','seated-wave'];
const sheets=['walk','walk-front','walk-back','stand','reading','typing','painting','electronics','camera'];
const candidates={seated:`${root}/phase2-pilot/0-regions-candidate.png`,walk:`${root}/masters/walk-mask-candidate.png`,'walk-front':`${root}/masters/walk-front-mask-candidate.png`};
const cells=[];
for(const name of [...standalone,...sheets,'poses']){
 const indices=standalone.includes(name)?[0]:name==='poses'?[0,5]:[0,1,2,3,4,5];
 const file=`private/assets/gp-world-3/masters/character/${name}.png`,image=sharp(file),meta=await image.metadata(),sha256=createHash('sha256').update(readFileSync(file)).digest('hex');
 for(const index of indices){const x=standalone.includes(name)?0:(index%3)*512,y=standalone.includes(name)?0:Math.floor(index/3)*512,w=standalone.includes(name)?1254:512,h=w;const isPilot=name==='seated'||name==='poses'&&index===0||name==='walk'&&[0,2].includes(index);const candidate=name==='poses'&&index===0?`${root}/phase2-pilot/1-regions-candidate.png`:candidates[name];cells.push({id:`${name}:${index}`,master:file,sha256,frame:{x,y,w,h},masterSize:{width:meta.width,height:meta.height},candidate:candidate&&existsSync(candidate)?candidate:null,status:isPilot?'pilot-candidate':candidate&&existsSync(candidate)?'candidate-unreviewed':'missing',review:{registration:false,top:false,bottom:false,protectedRegions:false,animation:false}});}
}
const report={version:1,generatedAt:new Date().toISOString(),policy:'Candidates are not approved for runtime. Mark each review criterion only after visual inspection. Re-run inventory only before manually recording reviews.',counts:{total:cells.length,pilotCandidates:cells.filter(c=>c.status==='pilot-candidate').length,unreviewedCandidates:cells.filter(c=>c.status==='candidate-unreviewed').length,missing:cells.filter(c=>c.status==='missing').length,reviewed:0},cells};
const destination=`${out}/inventory.generated.json`;writeFileSync(destination,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({destination,...report.counts}));
