import {cameraChapters,storyBeats,walkSpeed,type Clip,type Point2,type StudioManifest,type AnimationName} from '@/content/illustrated-world';

export function cinematicCamera(progress:number,reduced=false){
  if(reduced)return {x:960,y:540,zoom:1};
  const p=Math.max(0,Math.min(1,progress));
  let i=0;while(i<cameraChapters.length-2&&p>cameraChapters[i+1].at)i++;
  const a=cameraChapters[i],b=cameraChapters[i+1],t=Math.max(0,Math.min(1,(p-a.at)/(b.at-a.at))),s=t*t*(3-2*t);
  return {x:a.x+(b.x-a.x)*s,y:a.y+(b.y-a.y)*s,zoom:a.zoom+(b.zoom-a.zoom)*s};
}
export function pointInPolygon(point:Point2,polygon:Point2[]){
  let inside=false;for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){
    const a=polygon[i],b=polygon[j];
    if((a.y>point.y)!==(b.y>point.y)&&point.x<(b.x-a.x)*(point.y-a.y)/(b.y-a.y)+a.x)inside=!inside;
  }return inside;
}
export function canStand(p:Point2,m:Pick<StudioManifest,'floor'|'obstacles'>){
  // Sample a footprint, not just a single pixel, at all collision edges.
  return [[0,0],[18,0],[-18,0],[0,9],[0,-9]].every(([x,y])=>{
    const q={x:p.x+x,y:p.y+y};return pointInPolygon(q,m.floor)&&!m.obstacles.some(o=>pointInPolygon(q,o));
  });
}
export function moveSprite(p:Point2,delta:Point2,m:Pick<StudioManifest,'floor'|'obstacles'>){
  let result={...p};
  const steps=Math.max(1,Math.ceil(Math.hypot(delta.x,delta.y)/8));
  for(let i=0;i<steps;i++){
    const x={...result,x:result.x+delta.x/steps};if(canStand(x,m))result=x;
    const y={...result,y:result.y+delta.y/steps};if(canStand(y,m))result=y;
  }return result;
}
export function findSpritePath(start:Point2,end:Point2,m:Pick<StudioManifest,'floor'|'obstacles'>){
  const step=28,key=(x:number,y:number)=>`${x},${y}`,sx=Math.round(start.x/step),sy=Math.round(start.y/step),queue=[[sx,sy]],previous=new Map<string,string|null>([[key(sx,sy),null]]);
  let closest=key(sx,sy),distance=Infinity;
  for(let i=0;i<queue.length&&i<4000;i++){
    const [x,y]=queue[i],point={x:x*step,y:y*step},d=Math.hypot(point.x-end.x,point.y-end.y);
    if(d<distance&&canStand(point,m)){distance=d;closest=key(x,y);}if(d<step*.6)break;
    for(const [dx,dy]of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,k=key(nx,ny);if(!previous.has(k)&&canStand({x:nx*step,y:ny*step},m)){previous.set(k,key(x,y));queue.push([nx,ny]);}}
  }
  const path:Point2[]=[];let current:string|null=closest;
  while(current){const [x,y]=current.split(',').map(Number);path.unshift({x:x*step,y:y*step});current=previous.get(current)??null;}
  if(distance<step*1.1&&canStand(end,m))path.push(end);
  return path.slice(1);
}
export function samplePath(points:Point2[],t:number){
  if(points.length<2)return points[0]??{x:0,y:0};
  const lengths=points.slice(1).map((p,i)=>Math.hypot(p.x-points[i].x,p.y-points[i].y));
  let distance=lengths.reduce((a,b)=>a+b,0)*Math.max(0,Math.min(1,t));
  for(let i=0;i<lengths.length;i++){if(distance<=lengths[i]){const k=lengths[i]?distance/lengths[i]:1;return {x:points[i].x+(points[i+1].x-points[i].x)*k,y:points[i].y+(points[i+1].y-points[i].y)*k};}distance-=lengths[i];}
  return points[points.length-1];
}

export function storyPose(progress:number,m:Pick<StudioManifest,'floor'|'obstacles'>,paths:Map<number,Point2[]>){
  const last=storyBeats.length-1,value=Math.max(0,Math.min(1,progress))*last,index=Math.min(last,Math.floor(value)),local=value-index,from=storyBeats[index],to=storyBeats[Math.min(index+1,last)];
  const fromSeated=from.action==='seated'||from.action==='type',toSeated=to.action==='seated'||to.action==='type';
  if(index===0||index===last||local<.48)return {...from,moving:false,frameTime:0};
  if(fromSeated&&local<.61)return {point:from.action==='seated'?{x:795,y:840+140*Math.max(0,Math.min(1,(local-.48)/.13))}:from.point,action:'stand' as AnimationName,height:600,moving:false,frameTime:(local-.48)/.13*840};
  if(toSeated&&local>=.87)return {point:to.action==='seated'?{x:795,y:980-140*Math.max(0,Math.min(1,(local-.87)/.13))}:to.point,action:'sit' as AnimationName,height:475,moving:false,frameTime:(local-.87)/.13*840};
  const startTime=fromSeated ? .61 : .48,endTime=toSeated ? .87 : .96,t=Math.max(0,Math.min(1,(local-startTime)/(endTime-startTime)));
  if(t>=1)return {...to,moving:false,frameTime:0};
  let path=paths.get(index);
  if(!path){
    const start=from.action==='seated'?{x:795,y:980}:from.point;
    const end=to.action==='seated'?{x:795,y:980}:to.point;
    path=[start,...findSpritePath(start,end,m)];
    paths.set(index,path);
  }
  const distance=path.slice(1).reduce((sum,p,i)=>sum+Math.hypot(p.x-path![i].x,p.y-path![i].y),0);return {point:samplePath(path,t),action:'walk' as AnimationName,height:600,moving:true,frameTime:t*distance/walkSpeed*1000};
}
export function frameAt(clip:Clip,timeMs:number){
  const duration=clip.frames.reduce((sum,f)=>sum+f.ms,0);
  if(!clip.frames.length||duration<=0)throw new Error('Animation requires positive frame durations.');
  let remaining=clip.loop?Math.max(0,timeMs)%duration:Math.min(Math.max(0,timeMs),duration-1);
  for(const frame of clip.frames){if(remaining<frame.ms)return frame;remaining-=frame.ms;}
  return clip.frames[clip.frames.length-1];
}
/** Absent poses remain explicit; a seated image is never used as a walk cycle. */
export class CharacterAnimationController{
  action:AnimationName='seated';started=0;
  constructor(readonly clips:StudioManifest['clips']){}
  set(action:AnimationName,now:number){if(!this.clips[action])return false;if(action!==this.action){this.action=action;this.started=now;}return true;}
  sample(now:number){const clip=this.clips[this.action];return clip?{clip,frame:frameAt(clip,now-this.started)}:null;}
}
export function validateStudio(m:StudioManifest){
  const issues:string[]=[];
  if(!m.layers.length)issues.push('Independent illustrated environment layers are missing.');
  if(!m.clips.seated)issues.push('Original seated laptop pose is missing.');
  if(!m.clips.blink||m.clips.blink.src===m.clips.seated?.src)issues.push('A genuine open/closed-eye blink sequence is missing.');
  if(!m.clips.walk||m.clips.walk.frames.length<4)issues.push('A genuine multi-frame walk cycle is missing.');
  for(const layer of m.layers){if(!layer.day||!layer.night)issues.push(`${layer.id}: day/night artwork is incomplete.`);}
  for(const [name,clip]of Object.entries(m.clips)){if(clip.frames.some(f=>f.ms<=0||f.w<=0||f.h<=0||f.x<0||f.y<0))issues.push(`${name}: invalid frame metadata.`);}
  return issues;
}
