'use client';
import {useEffect,type RefObject,type MutableRefObject} from 'react';
import {chapters} from '@/content/world';
import {clamp} from '@/lib/world-engine';

/** Natural scrolling, with an entry-specific snapshot for browser back/forward. */
export function useStoryScroll(root:RefObject<HTMLDivElement|null>,progress:MutableRefObject<number>,setChapter:(chapter:number)=>void){
  useEffect(()=>{
    let scheduled=false,chapter=-1,restoring=false,resizing=false,resizeVersion=0,resizeProgress=0,lastExtent=0,saveTimer:ReturnType<typeof setTimeout>|undefined;
    const frames=new Set<number>();
    const header=()=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-height'))||78;
    const readable=()=>location.pathname==='/'&&Boolean(root.current?.getClientRects().length);
    // The phone stage reserves space for bottom navigation. Measure that stage,
    // rather than assuming the visible story fills everything below the header.
    const extent=(el:HTMLDivElement)=>Math.max(1,el.offsetHeight-(el.querySelector<HTMLElement>('.world-stage')?.offsetHeight??innerHeight-header()));
    const read=()=>{const el=root.current;if(!el)return 0;return clamp((header()-el.getBoundingClientRect().top)/extent(el),0,1);};
    const save=()=>{if(!readable()||restoring)return;try{history.replaceState({...history.state,gpWorldStory:{version:4,progress:resizing||root.current?.classList.contains('is-roaming')?progress.current:read()}},'');}catch{}};
    const update=()=>{scheduled=false;const el=root.current;if(!el||!readable()||restoring||resizing||el.classList.contains('is-roaming'))return;const nextExtent=extent(el);if(lastExtent&&Math.abs(nextExtent-lastExtent)>1){window.scrollTo({top:el.getBoundingClientRect().top+scrollY-header()+progress.current*nextExtent,behavior:'instant'});}lastExtent=nextExtent;const value=read();progress.current=value;const next=Math.min(chapters.length-1,Math.round(value*(chapters.length-1)));if(next!==chapter){chapter=next;setChapter(next);}window.dispatchEvent(new Event('gp-scroll'));clearTimeout(saveTimer);saveTimer=setTimeout(save,180);};
    const scroll=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update);}};
    const raf=(fn:()=>void)=>{const id=requestAnimationFrame(()=>{frames.delete(id);fn();});frames.add(id);};
    const restore=()=>{
      resizing=false;resizeVersion++;
      const saved=history.state?.gpWorldStory;
      if(![3,4].includes(saved?.version)||typeof saved.progress!=='number'){update();return;}
      const previous=clamp(saved.progress,0,1)*8;const value=saved.version===3?(previous<=5?previous:previous<6?5+(previous-5)*2:previous+1)/9:clamp(saved.progress,0,1);restoring=true;let attempts=0;
      const apply=()=>{if(!readable()&&attempts++<8){raf(apply);return;}const el=root.current;if(el&&readable()){const top=el.getBoundingClientRect().top+scrollY-header();window.scrollTo({top:top+value*extent(el),behavior:'instant'});}restoring=false;update();};
      // Let Next finish restoring the route/layout before applying its saved story position.
      raf(()=>raf(apply));
    };
    const leaving=(event:MouseEvent)=>{const target=event.target instanceof Element?event.target.closest('a[href]'):null;if(!target||!readable())return;const link=new URL(target.getAttribute('href')||'',location.href);if(link.origin===location.origin&&link.pathname!=='/')save();};
    const resize=()=>{if(!resizing)resizeProgress=progress.current;resizing=true;const version=++resizeVersion;raf(()=>raf(()=>{if(version!==resizeVersion)return;const el=root.current;if(!el||!readable()||el.classList.contains('is-roaming')){resizing=false;return;}const distance=extent(el);window.scrollTo({top:el.getBoundingClientRect().top+scrollY-header()+resizeProgress*distance,behavior:'instant'});lastExtent=distance;progress.current=resizeProgress;resizing=false;update();}));};
    let observed=false;const layoutObserver=new ResizeObserver(()=>{if(!observed){observed=true;return;}resize();});if(root.current){layoutObserver.observe(root.current);const stage=root.current.querySelector('.world-stage');if(stage)layoutObserver.observe(stage);}
    restore();window.addEventListener('scroll',scroll,{passive:true});window.addEventListener('resize',resize);window.addEventListener('popstate',restore);window.addEventListener('pagehide',save);document.addEventListener('click',leaving,true);
    return()=>{layoutObserver.disconnect();clearTimeout(saveTimer);frames.forEach(cancelAnimationFrame);window.removeEventListener('scroll',scroll);window.removeEventListener('resize',resize);window.removeEventListener('popstate',restore);window.removeEventListener('pagehide',save);document.removeEventListener('click',leaving,true);};
  },[root,progress,setChapter]);
}
