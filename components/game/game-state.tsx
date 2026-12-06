'use client';
import {createContext,useCallback,useContext,useEffect,useRef,useState,type MutableRefObject} from 'react';
import {zones,visitorAwards,type ZoneId,type VisitorAward} from '@/content/world';
import {RoomAudio,musicTracks,type MusicTrack} from '@/lib/audio-engine';

export type GalleryView='all'|'painting'|'photography'|'dance';
import type {AppName,OSDestination} from '@/content/os';
type GameState={mapOpen:boolean;setMapOpen:(open:boolean)=>void;ready:boolean;osTarget:string|undefined;interfaceScale:'normal'|'large';setInterfaceScale:(s:'normal'|'large')=>void;galleryView:GalleryView;setGalleryView:(view:GalleryView)=>void;mode:'story'|'roam';setMode:(m:'story'|'roam')=>void;progress:MutableRefObject<number>;chapter:number;setChapter:(n:number)=>void;discoveries:ZoneId[];awards:VisitorAward[];discover:(id:ZoneId)=>void;award:(id:VisitorAward)=>void;reset:()=>void;os:OSDestination|null;osLaunch:number;openOS:(app?:OSDestination,target?:string)=>void;closeOS:()=>void;inventory:boolean;setInventory:(b:boolean)=>void;guide:boolean;setGuide:(b:boolean)=>void;motion:'system'|'reduced';setMotion:(m:'system'|'reduced')=>void;reduced:boolean;quality:'auto'|'high'|'balanced'|'low';setQuality:(q:'auto'|'high'|'balanced'|'low')=>void;muted:boolean;music:boolean;track:MusicTrack;setTrack:(track:MusicTrack)=>void;musicDuration:number;musicLevels:()=>number[];musicTime:()=>number;volume:number;sfx:boolean;toggleAudio:()=>void;playMusic:()=>void;pauseMusic:()=>void;setVolume:(v:number)=>void;setSfx:(b:boolean)=>void;playSound:(kind?:string)=>void;gesture:MutableRefObject<{name:string;time:number}>;touch:MutableRefObject<{x:number;z:number}>;toast:{id:VisitorAward;key:number}|null};
const Context=createContext<GameState|null>(null);
export function useGame(){const g=useContext(Context);if(!g)throw new Error('GameProvider missing');return g;}
export function GameProvider({children}:{children:React.ReactNode}){
  const [osLaunch,setOSLaunch]=useState(0),[osTarget,setOSTarget]=useState<string>();
  const [interfaceScale,setInterfaceScale]=useState<'normal'|'large'>('normal'),[resetPending,setResetPending]=useState(false);
  const resetDialog=useRef<HTMLDialogElement>(null),resetTrigger=useRef<HTMLElement|null>(null);
  const [mapOpen,setMapOpen]=useState(false);
  const [galleryView,setGalleryView]=useState<GalleryView>('all');
  const [mode,setMode]=useState<'story'|'roam'>('story'),[chapter,setChapter]=useState(0),[discoveries,setDiscoveries]=useState<ZoneId[]>([]),[awards,setAwards]=useState<VisitorAward[]>([]),[os,setOS]=useState<OSDestination|null>(null),[inventory,setInventory]=useState(false),[guide,setGuide]=useState(false),[motion,setMotion]=useState<'system'|'reduced'>('system'),[systemReduced,setSystemReduced]=useState(false),[quality,setQuality]=useState<GameState['quality']>('auto'),[toast,setToast]=useState<GameState['toast']>(null),[loaded,setLoaded]=useState(false);
  const [track,setTrackState]=useState<MusicTrack>('matcha');
  const [muted,setMuted]=useState(true),[music,setMusic]=useState(false),[volume,setVolumeState]=useState(.22),[sfx,setSfx]=useState(true);
  const progress=useRef(0),gesture=useRef({name:'',time:0}),touch=useRef({x:0,z:0}),audio=useRef<RoomAudio|null>(null),known=useRef(new Set<VisitorAward>());
  useEffect(()=>{const media=matchMedia('(prefers-reduced-motion: reduce)');setSystemReduced(media.matches);const listener=()=>setSystemReduced(media.matches);media.addEventListener('change',listener);
    try{const saved=JSON.parse(localStorage.getItem('gp-world-v2')||'{}');const found:ZoneId[]=[...new Set<ZoneId>((Array.isArray(saved.discoveries)?saved.discoveries:[]).filter((id:ZoneId)=>zones.some(z=>z.id===id)))];setDiscoveries(found);const a:VisitorAward[]=[...new Set<VisitorAward>((Array.isArray(saved.awards)?saved.awards:[]).filter((id:VisitorAward)=>Object.hasOwn(visitorAwards,id)))];setAwards(a);known.current=new Set(a);if(saved.interfaceScale==='large')setInterfaceScale('large');if(saved.motion==='reduced')setMotion('reduced');if(['auto','high','balanced','low'].includes(saved.quality))setQuality(saved.quality);if(typeof saved.volume==='number')setVolumeState(Math.max(0,Math.min(saved.volume,.6)));if(musicTracks.some(t=>t.id===saved.track))setTrackState(saved.track);if(typeof saved.sfx==='boolean')setSfx(saved.sfx);}catch{}setLoaded(true);
    return()=>{media.removeEventListener('change',listener);audio.current?.close();};
  },[]);
  useEffect(()=>{if(loaded)try{localStorage.setItem('gp-world-v2',JSON.stringify({discoveries,awards,motion,quality,volume,sfx,interfaceScale,track}));}catch{}},[discoveries,awards,motion,quality,volume,sfx,interfaceScale,track,loaded]);
  useEffect(()=>{document.documentElement.dataset.motion=motion;},[motion]);
  useEffect(()=>{document.documentElement.dataset.interfaceScale=interfaceScale;},[interfaceScale]);
  useEffect(()=>{if(resetPending){resetTrigger.current=document.activeElement as HTMLElement;resetDialog.current?.showModal();}else if(resetDialog.current?.open){resetDialog.current.close();resetTrigger.current?.focus();}},[resetPending]);
  useEffect(()=>{if(!toast)return;const id=setTimeout(()=>setToast(null),4000);return()=>clearTimeout(id);},[toast]);
  const playSound=useCallback((kind='click')=>{if(!muted&&sfx)audio.current?.effect(kind);},[muted,sfx]);
  const award=useCallback((id:VisitorAward)=>{if(known.current.has(id))return;known.current.add(id);setAwards([...known.current]);setToast({id,key:Date.now()});gesture.current={name:'celebrate',time:performance.now()};playSound('achievement');},[playSound]);
  const discover=useCallback((id:ZoneId)=>{setDiscoveries(old=>{if(old.includes(id))return old;return [...old,id];});award(id);},[award]);
  useEffect(()=>{if(discoveries.length===8)award('explorer');},[discoveries,award]);
  const reset=()=>setResetPending(true);
  const confirmReset=()=>{known.current.clear();setDiscoveries([]);setAwards([]);setToast(null);setResetPending(false);};
  const openOS=useCallback((app:OSDestination='Desktop',target?:string)=>{setOS(app);setOSTarget(target);setOSLaunch(n=>n+1);},[]);
  const closeOS=useCallback(()=>setOS(null),[]);
  const ensureAudio=()=>{if(!audio.current)audio.current=new RoomAudio(track);audio.current.setTrack(track);audio.current.ensure();audio.current.volume(volume);};
  const toggleAudio=()=>{ensureAudio();if(muted){setMuted(false);audio.current?.volume(volume);audio.current?.effect();}else{setMuted(true);setMusic(false);audio.current?.pause();audio.current?.volume(0);}};
  const playMusic=()=>{ensureAudio();setMuted(false);setMusic(true);audio.current?.play();};
  const musicTime=useCallback(()=>audio.current?.elapsed()??0,[]);
  const setTrack=(next:MusicTrack)=>{setTrackState(next);audio.current?.setTrack(next);};
  const musicLevels=useCallback(()=>audio.current?.levels()??Array<number>(8).fill(0),[]);
  const musicDuration=musicTracks.find(t=>t.id===track)!.duration;
  const pauseMusic=()=>{audio.current?.pause();setMusic(false);};
  const setVolume=(v:number)=>{setVolumeState(v);if(!muted)audio.current?.volume(v);};
  return <Context.Provider value={{mapOpen,setMapOpen,ready:loaded,osTarget,interfaceScale,setInterfaceScale,galleryView,setGalleryView,mode,setMode,progress,chapter,setChapter,discoveries,awards,discover,award,reset,os,osLaunch,openOS,closeOS,inventory,setInventory,guide,setGuide,motion,setMotion,reduced:motion==='reduced'||systemReduced,quality,setQuality,muted,music,track,setTrack,musicDuration,musicLevels,musicTime,volume,sfx,toggleAudio,playMusic,pauseMusic,setVolume,setSfx,playSound,gesture,touch,toast}}>{children}<dialog ref={resetDialog} className="reset-dialog pixel-panel" aria-labelledby="reset-title" onCancel={()=>setResetPending(false)}><span className="game-eyebrow">START ANOTHER EXPLORATION</span><h2 id="reset-title">Reset your discoveries?</h2><p>This clears the eight room discoveries and visitor awards in this browser. Your settings stay saved.</p><div className="game-button-row"><button className="game-button secondary" autoFocus onClick={()=>setResetPending(false)}>Keep my progress</button><button className="game-button" onClick={confirmReset}>Reset discoveries</button></div></dialog></Context.Provider>;
}
export type {AppName};
