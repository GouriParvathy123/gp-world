// Propagate a reviewed mask ONLY to byte-identical source frames at identical size.
// Similar-looking frames require the editor; no geometrical/AI guess is approved here.
const base=process.env.MASK_EDITOR_URL||'http://127.0.0.1:3000',frames=(await(await fetch(base+'/api/mask-editor')).json()).frames,known=new Map(),copied=[];
for(const f of frames.filter(f=>f.reviewed)){
 const response=await fetch(base+'/api/mask-editor?id='+f.id);known.set(response.headers.get('x-source-hash'),f);
}
for(const f of frames.filter(f=>!f.reviewed)){
 const response=await fetch(base+'/api/mask-editor?id='+f.id),hash=response.headers.get('x-source-hash'),match=known.get(hash);await response.arrayBuffer();
 if(!match||match.frame.w!==f.frame.w||match.frame.h!==f.frame.h)continue;
 const png=Buffer.from(await(await fetch(base+'/api/mask-editor?id='+match.id+'&kind=mask')).arrayBuffer());
 const saved=await fetch(base+'/api/mask-editor',{method:'POST',headers:{origin:new URL(base).origin,'Content-Type':'application/json'},body:JSON.stringify({id:f.id,png:'data:image/png;base64,'+png.toString('base64'),sourceHash:hash,reviewed:true,prompts:{method:'Exact source checksum and dimensions matched reviewed frame',from:match.id}})});if(!saved.ok)throw Error(await saved.text());copied.push([match.id,f.id]);
}
console.log(JSON.stringify({copied,otherFrames:'Require explicit visual correction and review. No candidates generated.'}));
