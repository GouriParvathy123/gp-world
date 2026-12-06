import type {ZoneId} from './world';

/** Artwork coordinates are independent of screen size and résumé content. */
export type Point2 = {x:number;y:number};
export type Frame = {x:number;y:number;w:number;h:number;ms:number;worldHeight?:number;anchor?:Point2};
export type AnimationName = 'seated'|'blink'|'wave'|'idle'|'idle-front'|'idle-back'|'walk'|'walk-front'|'walk-back'|'read'|'type'|'paint'|'camera'|'electronics'|'stand'|'sit'|'headphones'|'seated-wave'|'coding';
export type Clip = {src:string;frames:Frame[];loop:boolean;anchor:Point2};
export type IllustrationLayer = {
  id:string;day:string;night:string;depth:number;parallax:number;
  x:number;y:number;width:number;height:number;ambient?:'plant'|'cat';
  frame?:{x:number;y:number;w:number;h:number};
};
export type StudioManifest = {
  version:3;size:{width:number;height:number};reference:string;
  layers:IllustrationLayer[];clips:Partial<Record<AnimationName,Clip>>;
  portrait:string|null;artStatus:'awaiting-artwork'|'vertical-slice'|'approved';
  door?:{src:string;width:number;height:number;panel:{x:number;y:number;w:number;h:number}};
  floor:Point2[];obstacles:Point2[][];
  zones:{id:ZoneId;point:Point2;target:Point2;radius:number}[];
};
const atlas=(file:string,ms:number,anchorY=.95):Clip=>({src:`/assets/character/${file}.webp`,frames:Array.from({length:6},(_,i)=>({x:(i%3)*512,y:Math.floor(i/3)*512,w:512,h:512,ms})),loop:true,anchor:{x:.5,y:anchorY}});
const stand:Clip={...atlas('stand',140,.95),loop:false};
stand.frames=stand.frames.map((frame,i)=>({...frame,worldHeight:[475,480,500,550,590,600][i],anchor:{x:.5,y:[.90,.90,.89,.95,.98,.97][i]}}));

// Replaced only after generated/user-provided images pass local inspection.
export const studioManifest:StudioManifest = {
  version:3,size:{width:1920,height:1080},reference:'Gouri’s Cozy Portfolio World.png',
  door:{src:'/assets/world/studio-door.webp',width:1024,height:1536,panel:{x:251,y:255,w:475,h:1180}},
  layers:[
    {id:'architecture',day:'/assets/world/architecture-day.webp',night:'/assets/world/architecture-night.webp',depth:0,parallax:0,x:0,y:0,width:1920,height:1080},
    {id:'illustrated-furniture',day:'/assets/world/furniture-day.webp',night:'/assets/world/furniture-night.webp',depth:400,parallax:.008,x:0,y:0,width:1920,height:1080},
    {id:'matcha-table',day:'/assets/world/objects.webp',night:'/assets/world/objects.webp',depth:890,parallax:.016,x:1010,y:670,width:285,height:285,frame:{x:627,y:0,w:627,h:627}},
    {id:'sleeping-cat',day:'/assets/world/objects.webp',night:'/assets/world/objects.webp',depth:950,parallax:.025,x:850,y:675,width:325,height:325,frame:{x:0,y:0,w:627,h:627},ambient:'cat'},
    {id:'cat-lamp-books',day:'/assets/world/objects.webp',night:'/assets/world/objects.webp',depth:985,parallax:.04,x:1170,y:705,width:250,height:250,frame:{x:627,y:627,w:627,h:627}},
    {id:'foreground-plant',day:'/assets/world/objects.webp',night:'/assets/world/objects.webp',depth:1500,parallax:.09,x:-145,y:530,width:540,height:650,frame:{x:0,y:627,w:627,h:627},ambient:'plant'},
  ],
  clips:{
    seated:{src:'/assets/character/seated.webp',frames:[{x:0,y:0,w:1254,h:1254,ms:5000}],loop:true,anchor:{x:.5,y:.93}},
    'seated-wave':{src:'/assets/character/seated-wave.webp',frames:[{x:0,y:0,w:1254,h:1254,ms:1200}],loop:false,anchor:{x:.5,y:.93}},
    blink:{src:'/assets/character/blink.webp',frames:[{x:0,y:0,w:1254,h:1254,ms:140}],loop:false,anchor:{x:.5,y:.93}},
    walk:{src:'/assets/character/walk.webp',frames:Array.from({length:6},(_,i)=>({x:(i%3)*512,y:Math.floor(i/3)*512,w:512,h:512,ms:110})),loop:true,anchor:{x:.5,y:.93}},
    'walk-front':atlas('walk-front',110,.95),
    'walk-back':atlas('walk-back',110,.95),
    'idle-front':{...atlas('walk-front',1000,.95),frames:[{x:0,y:0,w:512,h:512,ms:1000}]},
    'idle-back':{...atlas('walk-back',1000,.95),frames:[{x:0,y:0,w:512,h:512,ms:1000}]},
    stand,sit:{...stand,frames:[...stand.frames].reverse()},
    idle:{src:'/assets/character/poses.webp',frames:[{x:0,y:0,w:512,h:512,ms:1500}],loop:true,anchor:{x:.5,y:.95}},
    read:atlas('reading',220),
    type:atlas('typing',150,.985),
    paint:atlas('painting',190,.94),
    camera:atlas('camera',170,.97),
    electronics:atlas('electronics',190,.97),
    wave:{src:'/assets/character/poses.webp',frames:[{x:1024,y:512,w:512,h:512,ms:1500}],loop:true,anchor:{x:.5,y:.95}},
  },portrait:'/assets/character/seated.webp',artStatus:'approved',
  floor:[{x:120,y:800},{x:1800,y:800},{x:1860,y:1030},{x:80,y:1030}],
  obstacles:[
    [{x:480,y:760},{x:930,y:750},{x:990,y:890},{x:500,y:910}],
    [{x:1040,y:840},{x:1280,y:840},{x:1300,y:960},{x:1030,y:960}],
    [{x:1550,y:690},{x:1720,y:690},{x:1670,y:880},{x:1550,y:880}],
    [{x:220,y:760},{x:415,y:760},{x:415,y:880},{x:220,y:880}],
  ],
  zones:[
    {id:'avatar',point:{x:950,y:920},target:{x:795,y:625},radius:130},
    {id:'computer',point:{x:1030,y:820},target:{x:1080,y:480},radius:140},
    {id:'electronics',point:{x:330,y:920},target:{x:260,y:520},radius:145},
    {id:'library',point:{x:450,y:880},target:{x:610,y:380},radius:120},
    {id:'achievements',point:{x:1280,y:820},target:{x:1030,y:270},radius:130},
    {id:'art',point:{x:1510,y:920},target:{x:1585,y:505},radius:120},
    {id:'camera',point:{x:1660,y:930},target:{x:1850,y:150},radius:125},
    {id:'dance',point:{x:1410,y:970},target:{x:1445,y:690},radius:130},
  ],
};

export const cameraChapters = [
  {x:960,y:540,zoom:1},{x:850,y:540,zoom:1.02},{x:530,y:540,zoom:1.02},{x:1040,y:540,zoom:1.02},{x:430,y:540,zoom:1.02},{x:1020,y:540,zoom:1},{x:430,y:540,zoom:1.02},{x:1470,y:540,zoom:1.02},{x:1090,y:540,zoom:1.02},{x:960,y:540,zoom:1}
].map((camera,i)=>({...camera,at:i/9}));
export const storyBeats:{point:Point2;action:AnimationName;height:number}[]=[
  {point:{x:795,y:840},action:'seated',height:475},
  {point:{x:795,y:840},action:'seated',height:475},
  {point:{x:450,y:880},action:'read',height:600},
  {point:{x:1030,y:820},action:'type',height:420},
  {point:{x:330,y:920},action:'electronics',height:600},
  {point:{x:1010,y:900},action:'idle',height:600},
  {point:{x:330,y:920},action:'electronics',height:600},
  {point:{x:1510,y:920},action:'paint',height:600},
  {point:{x:1280,y:900},action:'wave',height:600},
  {point:{x:795,y:840},action:'seated',height:475},
];
export const characterWorldScale=.82;
export const walkSpeed=120;
