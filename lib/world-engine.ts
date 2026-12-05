import { chapters, type Chapter } from '@/content/world';
export const clamp=(v:number,min:number,max:number)=>Math.max(min,Math.min(max,v));
export const smoothstep=(t:number)=>{const x=clamp(t,0,1);return x*x*(3-2*x);};
export function timeline(progress:number):{from:Chapter;to:Chapter;t:number;chapter:number}{
  const value=clamp(progress,0,1)*(chapters.length-1), index=Math.min(Math.floor(value),chapters.length-1);
  return {from:chapters[index],to:chapters[Math.min(index+1,chapters.length-1)],t:smoothstep(value-index),chapter:Math.round(value)};
}
export type FloorPoint={x:number;z:number};
export const obstacles=[{x1:-5.8,x2:-3.6,z1:-3.5,z2:-1.6},{x1:-2,x2:2.2,z1:-3.5,z2:-1.9},{x1:-5.5,x2:-3.2,z1:-.8,z2:.65},{x1:3.8,x2:5.4,z1:-2.1,z2:-.6},{x1:4.2,x2:5.6,z1:.8,z2:1.7},{x1:-1.7,x2:.05,z1:1.15,z2:2.35},{x1:-4.65,x2:-3.95,z1:.95,z2:1.5},{x1:.42,x2:1.17,z1:1.05,z2:1.75},{x1:1,x2:1.9,z1:2.5,z2:3}];
export function walkable(x:number,z:number){const r=.28;return x>-5.65&&x<5.65&&z>-3.4&&z<3.5&&!obstacles.some(o=>x>o.x1-r&&x<o.x2+r&&z>o.z1-r&&z<o.z2+r);}
export function moveWithCollision(position:FloorPoint,dx:number,dz:number){let {x,z}=position;if(walkable(x+dx,z))x+=dx;if(walkable(x,z+dz))z+=dz;return {x,z};}
export function findPath(start:FloorPoint,end:FloorPoint):FloorPoint[]{
  const step=.35,key=(x:number,z:number)=>`${x},${z}`,snap=(v:number)=>Math.round(v/step),sx=snap(start.x),sz=snap(start.z),ex=snap(end.x),ez=snap(end.z),queue=[[sx,sz]],previous=new Map<string,string|null>([[key(sx,sz),null]]);let closest=key(sx,sz),distance=Infinity;
  for(let n=0;n<queue.length&&n<1200;n++){const [x,z]=queue[n],d=(x-ex)**2+(z-ez)**2;if(d<distance){distance=d;closest=key(x,z);}if(d===0)break;for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,nz=z+dz,k=key(nx,nz);if(!previous.has(k)&&walkable(nx*step,nz*step)){previous.set(k,key(x,z));queue.push([nx,nz]);}}}
  const path:FloorPoint[]=[];let current:string|null=closest;while(current){const [x,z]=current.split(',').map(Number);path.unshift({x:x*step,z:z*step});current=previous.get(current)??null;}return path.slice(1);
}
export function topicMatches(filter:string,topic:string){
  const f=filter.split('/'),t=topic.split('/');
  for(let i=0;i<f.length;i++){if(f[i]==='#')return i===f.length-1;if(t[i]===undefined)return false;if(f[i]!=='+'&&f[i]!==t[i])return false;}return f.length===t.length;
}
export function validFilter(filter:string){return filter.length>0&&filter.split('/').every((s,i,a)=>(s==='#'?i===a.length-1:!s.includes('#'))&&(s==='+'||!s.includes('+')));}
export function signalValue(x:number,type:string,frequency:number,phase:number){const cycle=x*frequency+phase/360;return type==='Square'?(Math.sin(cycle*Math.PI*2)>=0?1:-1):type==='Triangle'?2/Math.PI*Math.asin(Math.sin(cycle*Math.PI*2)):Math.sin(cycle*Math.PI*2);}
