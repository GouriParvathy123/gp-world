'use client';

import {useEffect,type RefObject} from 'react';

/** Move hit targets without changing their layout slots; measure the slots with the previous shift removed. */
export function useMagneticDock(ref:RefObject<HTMLDivElement|null>,enabled:boolean,intensity:number,reduced:boolean){
 useEffect(()=>{
  const dock=ref.current;
  if(!dock||!enabled||reduced||!window.matchMedia('(hover: hover) and (pointer: fine)').matches)return;
  let frame=0,pointer:number|null=null,lastTime=0;
  const values=new Map<HTMLElement,{scale:number;shift:number}>();
  const draw=(time:number)=>{
   frame=0;
   const buttons=[...dock.querySelectorAll<HTMLElement>('.os-start,.dock-icon')].filter(el=>el.getClientRects().length>0);
   const positions=buttons.map(el=>{const v=values.get(el),r=el.getBoundingClientRect();return {el,center:r.left+r.width/2-(v?.shift??0),width:r.width};});
   const desired=positions.map(({center})=>pointer===null?1:1+Math.exp(-Math.pow((pointer-center)/120,2))*.65*Math.max(0,Math.min(100,intensity))/100);
   const dt=lastTime?Math.min(50,time-lastTime):16;lastTime=time;
   const alpha=1-Math.exp(-dt/65);
   const scales=positions.map(({el},i)=>{const v=values.get(el)??{scale:1,shift:0};return v.scale+(desired[i]-v.scale)*alpha;});
   const extras=positions.map((item,i)=>item.width*(scales[i]-1));
   const total=extras.reduce((a,b)=>a+b,0);dock.style.setProperty('--dock-spread',`${total/2}px`);let previous=0,active=false;
   positions.forEach(({el,width},i)=>{const target=previous+extras[i]/2-total/2;previous+=extras[i];const prior=values.get(el)??{scale:1,shift:0};const shift=prior.shift+(target-prior.shift)*alpha;values.set(el,{scale:scales[i],shift});el.style.setProperty('--dock-magnify',String(scales[i]));el.style.setProperty('--dock-shift',`${shift}px`);el.style.setProperty('--dock-tooltip-lift',`${Math.max(0,width*(scales[i]-1))}px`);if(Math.abs(scales[i]-desired[i])>.001||Math.abs(shift-target)>.1)active=true;});
   if(active)frame=requestAnimationFrame(draw);else lastTime=0;
  };
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(draw)};
  const move=(e:PointerEvent)=>{if(e.pointerType==='touch'||e.buttons)return;pointer=e.clientX;schedule()};
  const leave=()=>{pointer=null;schedule()};
  dock.addEventListener('pointermove',move);dock.addEventListener('pointerleave',leave);
  return()=>{dock.removeEventListener('pointermove',move);dock.removeEventListener('pointerleave',leave);cancelAnimationFrame(frame);dock.style.removeProperty('--dock-spread');for(const el of values.keys()){el.style.removeProperty('--dock-magnify');el.style.removeProperty('--dock-shift');el.style.removeProperty('--dock-tooltip-lift');}};
 },[ref,enabled,intensity,reduced]);
}
