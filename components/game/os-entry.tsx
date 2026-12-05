'use client';
import {useEffect} from 'react';
import {useGame} from './game-state';
import {parseApp,type OSDestination} from '@/content/os';
export default function OSEntry({app,target}:{app:OSDestination;target?:string}){const {openOS}=useGame();useEffect(()=>{const frame=requestAnimationFrame(()=>openOS(app==='Desktop'?'Desktop':parseApp(app)??'Desktop',target));return()=>cancelAnimationFrame(frame);},[app,target,openOS]);return <main id="main" className="os-entry"><span className="game-eyebrow">GOURIOS / A DESKTOP FOR THE CURIOUS</span><h1>Pick a thread.<br/>Follow your curiosity.</h1><p>The complete portfolio, your own way.</p><button className="game-button" onClick={()=>openOS(app,target)}>Enter GouriOS</button></main>;}
