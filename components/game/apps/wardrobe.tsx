'use client';
import {useEffect,useRef,useState} from 'react';
import {appearanceCatalogue,appearanceForOutfit,originalAppearance,outfitId,readAppearance,requiredActions,resolveAppearance,resolveAppearanceClips} from '@/content/appearance';
import {frameAt} from '@/lib/illustrated-engine';
import type {AnimationName} from '@/content/illustrated-world';
import {useAppearance} from '../appearance-state';
import {useGame} from '../game-state';
import {useLabActive} from '@/components/playground/activity';
const views:{label:string;action:AnimationName}[]=[{label:'Standing',action:'idle'},{label:'Walk right',action:'walk'},{label:'Walk front',action:'walk-front'},{label:'Walk rear',action:'walk-back'},{label:'Seated',action:'seated'},{label:'Typing',action:'type'},{label:'Beanbag coding',action:'coding'},{label:'Reading',action:'read'},{label:'Painting',action:'paint'},{label:'Electronics',action:'electronics'},{label:'Photography',action:'camera'},{label:'Stand up',action:'stand'},{label:'Sit down',action:'sit'}];
export default function Wardrobe(){
 const state=useAppearance(),game=useGame(),active=useLabActive();
 const [draft,setDraft]=useState(()=>readAppearance(state.applied)),[action,setAction]=useState<AnimationName>('seated'),[playing,setPlaying]=useState(true),[name,setName]=useState(''),[notice,setNotice]=useState(''),[search,setSearch]=useState('');
 const preview=useRef<HTMLDivElement>(null),clips=resolveAppearanceClips(draft),safeAction=clips[action]?action:'seated',clip=resolveAppearance(draft,safeAction),selected=appearanceCatalogue.find(o=>o.id===outfitId(draft))!;
 useEffect(()=>{if(state.ready)setDraft(readAppearance(state.applied));},[state.ready,state.applied]);
 useEffect(()=>{
  let elapsed=0,last=0,id=0;
  const render=(now:number)=>{
   if(last)elapsed+=Math.min(60,now-last);last=now;const frame=frameAt(clip,elapsed),node=preview.current;
   if(node){const standalone=frame.w===1254;node.style.backgroundImage=`url('${clip.src}')`;node.style.backgroundSize=standalone?'100% 100%':'300% 200%';node.style.backgroundPosition=standalone?'0% 0%':`${frame.x/1024*100}% ${frame.y/512*100}%`;}
   if(active&&playing&&!game.reduced)id=requestAnimationFrame(render);
  };
  id=requestAnimationFrame(render);return()=>cancelAnimationFrame(id);
 },[clip,active,playing,game.reduced]);
 if(!state.ready)return <p className="game-note">Opening your wardrobe...</p>;
 const first=clip.frames[0],standalone=first.w===1254;
 return <div className="wardrobe-app wardrobe-dressing-room">
  <header className="wardrobe-heading"><span className="game-eyebrow">WARDROBE / YOUR COZY COLLECTION</span><h2>A little room for your style.</h2><p>Choose a look, try it in the mirror, then make it yours.</p></header>
  <p role="status" className="wardrobe-notice">{notice}</p>
  <div className="wardrobe-dressing-layout">
   <section className="wardrobe-preview" aria-label="Actual character animation preview">
    <div className="wardrobe-mirror"><div ref={preview} className="wardrobe-sprite" style={{backgroundImage:`url('${clip.src}')`,backgroundSize:standalone?'100% 100%':'300% 200%',backgroundPosition:standalone?'0% 0%':`${first.x/1024*100}% ${first.y/512*100}%`}} role="img" aria-label={`${safeAction} preview of ${selected.name}`}/></div>
    <p className="wardrobe-preview-name">{selected.name}</p>
    <div className="wardrobe-preview-controls"><label>Preview action<select value={safeAction} onChange={e=>setAction(e.target.value as AnimationName)}>{views.filter(v=>clips[v.action]).map(v=><option key={v.action} value={v.action}>{v.label}</option>)}</select></label><button className="game-button secondary" onClick={()=>setPlaying(v=>!v)}>{playing?'Pause preview':'Play preview'}</button></div>
   </section>
   <section className="wardrobe-catalogue" aria-label="Outfit collection"><div className="wardrobe-shelf-heading"><h3>Your collection</h3><span>{appearanceCatalogue.filter(o=>o.available).length} ready to wear</span></div><label className="wardrobe-search">Search looks<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search outfits" type="search"/></label><div className="wardrobe-outfit-grid">{appearanceCatalogue.filter(o=>`${o.name} ${o.description}`.toLowerCase().includes(search.toLowerCase().trim())).map(o=><button key={o.id} className="wardrobe-outfit-card" disabled={!o.available} aria-pressed={o.id===outfitId(draft)} onClick={()=>{setDraft(appearanceForOutfit(o.id));setAction('seated');setNotice(o.name+' is in the mirror. Choose Apply to wear it.');}}>
    {o.available?<span className="wardrobe-outfit-thumb" style={{backgroundImage:`url('${resolveAppearance(appearanceForOutfit(o.id),'seated').src}')`}} aria-hidden="true"/>:<span className="wardrobe-art-pending">Illustration<br/>coming soon</span>}
    <span><strong>{o.name}</strong><small>{o.description}</small><span className="wardrobe-availability">{o.id===outfitId(state.applied)?'Currently wearing':o.available?'Ready to wear':'Coming soon'}</span></span>
   </button>)}</div></section>
   <aside className="wardrobe-inspector"><span className="game-eyebrow">SELECTED LOOK</span><h3>{selected.name}</h3><p>{selected.description}</p><dl><dt>Top</dt><dd>{selected.top.replaceAll('-',' ')}</dd><dt>Bottom</dt><dd>{selected.bottom.replaceAll('-',' ')}</dd><dt>Footwear</dt><dd>Original sneakers</dd><dt>Hairstyle</dt><dd>{selected.hairstyle.replaceAll('-',' ')}</dd><dt>Accessories</dt><dd>{[selected.headphones&&'Headphones',selected.flower&&'Flower',selected.glasses&&'Glasses'].filter(Boolean).join(', ')||'None'}</dd></dl></aside>
  </div>
  <div className="wardrobe-apply"><button className="game-button" aria-label="Apply appearance" onClick={()=>{if(state.apply(draft))setNotice('Appearance applied. Your World position and progress are unchanged.');else setNotice('This outfit is not ready to wear yet.');}}>Apply Look</button><button className="game-button secondary" onClick={()=>{setDraft(readAppearance(state.applied));setAction('seated');setNotice('Draft cancelled. Applied appearance kept.');}}>Cancel changes</button><button className="game-text-link" onClick={()=>{setDraft(readAppearance(originalAppearance));setAction('seated');state.apply(originalAppearance);setNotice('Original Gouri restored.');}}>Restore Original</button></div>
  <section className="wardrobe-presets"><h3>Your saved outfits</h3><form onSubmit={e=>{e.preventDefault();state.save(name,draft);setName('');setNotice('Compatible outfit saved in this browser.');}}><label>Outfit name<input maxLength={40} required value={name} onChange={e=>setName(e.target.value)}/></label><button className="game-button secondary">Save outfit</button></form>{state.presets.map(p=><div key={p.id} className="wardrobe-saved"><button onClick={()=>{setDraft(readAppearance(p.appearance));setAction('seated');setNotice('Saved outfit loaded into preview. Choose Apply to use it.');}}>{p.name}</button><button aria-label={'Delete outfit '+p.name} onClick={()=>state.remove(p.id)}>Delete</button></div>)}</section>
  <details><summary>About this collection</summary><p>Original Gouri is ready for all {requiredActions.length} adventures. Each new illustrated outfit joins the collection once its complete animation pack is ready.</p></details>
 </div>;
}
