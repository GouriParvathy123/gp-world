import type {AppName} from '@/content/os';
export type Area={width:number;height:number};
export type Bounds={x:number;y:number;width:number;height:number};
export type WindowMode='normal'|'maximised'|'left'|'right';
export type OSWindow={name:AppName;bounds:Bounds;mode:WindowMode;minimised:boolean;z:number;target?:string;request:number};
export function constrainBounds(rect:Bounds,area:Area):Bounds{const width=Math.max(Math.min(360,area.width-16),Math.min(rect.width,area.width-16)),height=Math.max(Math.min(260,area.height-16),Math.min(rect.height,area.height-16));return {x:Math.max(8,Math.min(rect.x,area.width-width-8)),y:Math.max(8,Math.min(rect.y,area.height-height-8)),width,height};}
export function initialBounds(index:number,area:Area):Bounds{return constrainBounds({x:Math.min(292,area.width*.25)+(index%4)*22,y:24+(index%4)*22,width:Math.min(860,area.width-320),height:Math.min(660,area.height-64)},area);}
export function displayBounds(win:OSWindow,area:Area):Bounds{if(win.mode==='normal')return constrainBounds(win.bounds,area);if(win.mode==='maximised'||area.width<760)return {x:8,y:8,width:Math.max(1,area.width-16),height:Math.max(1,area.height-16)};const width=(area.width-24)/2;return {x:win.mode==='left'?8:16+width,y:8,width,height:area.height-16};}
export function launchWindow(windows:OSWindow[],name:AppName,area:Area,target?:string):OSWindow[]{const z=Math.max(0,...windows.map(w=>w.z))+1,found=windows.find(w=>w.name===name);if(found)return windows.map(w=>w.name===name?{...w,z,minimised:false,target:target??w.target,request:w.request+(target===undefined?0:1)}:w);return [...windows,{name,bounds:initialBounds(windows.length,area),mode:'normal',minimised:false,z,target,request:1}];}
export function topWindow(windows:OSWindow[]){return windows.filter(w=>!w.minimised).sort((a,b)=>b.z-a.z)[0]?.name??null;}
