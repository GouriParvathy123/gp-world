'use client';
import {useEffect,useState,type CSSProperties} from 'react';
import {useAppearance} from './appearance-state';
import {resolveAppearance} from '@/content/appearance';
import {useGame} from './game-state';
import {useDesktop} from './desktop-state';
import {useDocumentVisible} from '../playground/activity';
import {widgetNames} from '@/content/os';
import type {Area,Bounds} from '@/lib/os-window-manager';
export default function DesktopCompanion({active,serial,area,windowBounds}:{active:boolean;serial:number;area:Area;windowBounds?:Bounds}){const {applied,ready}=useAppearance();const g=useGame(),{prefs}=useDesktop(),still=g.reduced||prefs.intensity==='still',visible=useDocumentVisible(),[pose,setPose]=useState('seated');useEffect(()=>{if(!active||!visible||still)return;let blinkEnd:ReturnType<typeof setTimeout>;setPose('seated-wave');const wave=setTimeout(()=>setPose('seated'),1400),blink=setInterval(()=>{setPose('blink');blinkEnd=setTimeout(()=>setPose('seated'),150);},6000);return()=>{clearTimeout(wave);clearTimeout(blinkEnd);clearInterval(blink);};},[active,visible,still,serial]);if(!ready||!active||area.width<768||windowBounds)return null;const x=area.width*.245,y=area.height*.38;const collision=widgetNames.filter(n=>prefs.widgets[n]).some((name,i)=>{const pos=prefs.widgetPositions[name],width=name==='notes'?250:230,left=pos?pos.x*Math.max(1,area.width-width):Math.max(16,area.width-width-26-(i%2)*255),top=pos?pos.y*Math.max(1,area.height-190):Math.max(24,area.height-190-Math.floor(i/2)*210);return x<left+width+8&&x+110>left-8&&y<top+190+8&&y+110>top-8;});void collision;return <div className="desktop-companion" style={{left:x,top:y,'--companion-image':`url('${resolveAppearance(applied,still?'seated':pose==='blink'?'blink':pose==='seated-wave'?'seated-wave':'seated').src}')`} as CSSProperties} role="img" aria-label="Approved Gouri character keeping you company"><span className="companion-hint">Curiosity opens doors.</span></div>;}
