'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowUpRight, RotateCcw, Box, MoveUpRight } from 'lucide-react';
import { studioObjects, type StudioId } from './studio-map';
const Scene = dynamic(() => import('./studio-scene'), {ssr:false,loading:()=><div className="scene-loading"><span className="loading-orbit"/><span className="mono">Opening the studio…</span></div>});

export default function Studio() {
  const [supported,setSupported] = useState<boolean|null>(null);
  const [active,setActive] = useState<StudioId|null>(null);
  const [hovered,setHovered] = useState<StudioId|null>(null);
  const [ready,setReady] = useState(false);
  const root = useRef<HTMLDivElement>(null); const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const [visible,setVisible] = useState(true); const router=useRouter();
  useEffect(() => {
    const canvas=document.createElement('canvas');
    const gl=canvas.getContext('webgl2') || canvas.getContext('webgl');
    const forced=new URLSearchParams(window.location.search).has('studio-fallback');
    setSupported(Boolean(gl) && !forced);
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{rootMargin:'100px'});
    if(root.current) observer.observe(root.current);
    const tab=()=>setVisible(!document.hidden && Boolean(root.current && root.current.getBoundingClientRect().bottom>0));
    document.addEventListener('visibilitychange',tab);
    return()=>{observer.disconnect();document.removeEventListener('visibilitychange',tab);if(timer.current) clearTimeout(timer.current);};
  },[]);
  function select(id:StudioId) {
    if(timer.current) clearTimeout(timer.current);
    setActive(id);
    const item=studioObjects.find(o=>o.id===id)!;
    timer.current=setTimeout(()=>router.push(item.href),matchMedia('(prefers-reduced-motion: reduce)').matches?0:800);
  }
  function reset() {if(timer.current) clearTimeout(timer.current);setActive(null);setHovered(null);}
  const item=studioObjects.find(o=>o.id===(hovered || active));
  return <div className="studio-wrap" ref={root}>
    <div className="studio-topline"><span><i/> THE STUDIO / {supported===false?'LIGHTWEIGHT MAP':'LIVE IN 3D'}</span><button className="studio-view-toggle" onClick={()=>{reset();setSupported(supported===false?true:false);}}>{supported===false?'TRY 3D VIEW ↗':'USE LIGHTWEIGHT VIEW ↗'}</button></div>
    <div className="studio-stage" aria-label="Interactive miniature studio">
      <div className="studio-halo"/><div className="studio-cross cross-a">+</div><div className="studio-cross cross-b">+</div>
      {supported === true ? <Scene active={active} hovered={hovered} onHover={setHovered} onSelect={select} onReady={()=>setReady(true)} onFailure={()=>setSupported(false)} visible={visible}/> : supported === false ? <div className="studio-fallback"><Box size={52} strokeWidth={.7}/><h3>A world of possibilities.</h3><p>The lightweight studio map.<br/>Choose a place to explore below.</p><div className="fallback-plan">{studioObjects.slice(0,4).map(o=><button key={o.id} onClick={()=>select(o.id)}>{o.label}<MoveUpRight size={16}/></button>)}</div></div> : <div className="scene-loading"><span className="loading-orbit"/></div>}
      <div className="studio-caption" aria-live="polite"><span className="caption-dot"/><span>{item ? item.label : supported === false ? 'EVERY PATH IS STILL OPEN' : ready ? 'A SPACE FOR EVERY SIDE OF ME' : 'BUILDING A LITTLE ATMOSPHERE'}</span>{item && <ArrowUpRight size={15}/>}</div>
      <button className="studio-reset" onClick={reset} aria-label="Reset studio camera" title="Reset view"><RotateCcw size={16}/></button>
    </div>
    <div className="studio-navigation" aria-label="Studio object navigation">{studioObjects.map((o,i)=><button key={o.id} onFocus={()=>setHovered(o.id)} onBlur={()=>setHovered(null)} onMouseEnter={()=>setHovered(o.id)} onMouseLeave={()=>setHovered(null)} onClick={()=>select(o.id)} className={hovered===o.id?'selected':''} aria-label={`Explore 0${i+1} ${o.label}`}><span aria-hidden="true">0{i+1}</span> {o.label}</button>)}</div>
    <div className="studio-hint"><span className="mini-cross">✳</span> A few things to click. A whole world to explore.</div>
  </div>;
}
