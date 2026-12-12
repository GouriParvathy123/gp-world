'use client';

import {useEffect,useState} from 'react';
import {originalAtmosphere,type Atmosphere,useDesktop} from './desktop-state';
import Wallpaper from './wallpaper';

export default function LivingAtmosphereSettings(){
 const {prefs,patch}=useDesktop();
 const [draft,setDraft]=useState<Atmosphere>(prefs.atmosphere);
 useEffect(()=>setDraft(prefs.atmosphere),[prefs.atmosphere]);
 function choose(preset:'original'|'calm'){
  setDraft(preset==='original'?{...originalAtmosphere}:{preset:'calm',intensity:25,vignette:true,illumination:false});
 }
 return <section className="settings-card living-settings">
  <h3>Living Atmosphere</h3><p>Optional touches for your studio. Your original desktop is the default.</p>
  <div className="settings-segment" aria-label="Atmosphere presets">
   <button aria-pressed={draft.preset==='original'} onClick={()=>choose('original')}>Original GPOS</button>
   <button aria-pressed={draft.preset==='calm'} onClick={()=>choose('calm')}>Calm</button>
   <button aria-pressed={draft.preset==='custom'} onClick={()=>setDraft({...draft,preset:'custom'})}>Custom</button>
  </div>
  <div className="living-settings-preview" aria-label="Wallpaper atmosphere preview"><Wallpaper preview atmosphereOverride={draft}/></div>
  <label className="settings-switch">Adaptive vignette<input type="checkbox" role="switch" checked={draft.vignette} onChange={e=>setDraft({...draft,preset:'custom',vignette:e.target.checked})}/></label>
  <label className="settings-switch">Cursor illumination<input type="checkbox" role="switch" checked={draft.illumination} onChange={e=>setDraft({...draft,preset:'custom',illumination:e.target.checked})}/></label>
  <label className="settings-control">Effect intensity <output>{draft.intensity}%</output><input type="range" min="0" max="100" value={draft.intensity} onChange={e=>setDraft({...draft,preset:'custom',intensity:Number(e.target.value)})}/></label>
  <div className="settings-button-row"><button onClick={()=>patch({atmosphere:draft})}>Apply atmosphere</button><button onClick={()=>setDraft(prefs.atmosphere)}>Cancel atmosphere changes</button><button onClick={()=>{const original={...originalAtmosphere};setDraft(original);patch({atmosphere:original})}}>Restore original atmosphere</button></div>
 </section>;
}
