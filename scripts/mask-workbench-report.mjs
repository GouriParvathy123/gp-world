// Read-only coverage export. Candidates never become reviewed through this script.
import {mkdir,writeFile} from 'node:fs/promises';
const base=process.env.MASK_EDITOR_URL||'http://127.0.0.1:3000';
const response=await fetch(base+'/api/mask-editor');if(!response.ok)throw Error('Start the local development server first');
const {frames}=await response.json(),reviewed=frames.filter(f=>f.reviewed).map(f=>f.id),pending=frames.filter(f=>!f.reviewed).map(f=>f.id);
const report={total:frames.length,reviewed,reviewedCount:reviewed.length,pending,frames};
await mkdir('private/assets/character-wardrobe/coverage',{recursive:true});await writeFile('private/assets/character-wardrobe/coverage/editor-manifest.json',JSON.stringify(report,null,2));console.log(JSON.stringify({total:frames.length,reviewed,pending}));
