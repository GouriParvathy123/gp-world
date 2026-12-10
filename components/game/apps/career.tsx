'use client';
/* eslint-disable @next/next/no-img-element -- Optimized local illustrations are decorative assets. */
import {useEffect,useState} from 'react';
import {ArrowUpRight,BookOpen,Building2,CalendarDays,Check,ChevronDown,ChevronRight,Code2,FlaskConical,Info,Laptop,Layers,Radio,Database,ChartNoAxesColumn} from 'lucide-react';
import {experience} from '@/content/portfolio';
import {useGame} from '../game-state';
const visuals:Record<string,{art:string;icon:typeof Code2}>={
 '2023-08':{art:'software-intern',icon:Code2},
 '2025-01':{art:'rnd-intern',icon:FlaskConical},
 '2025-09':{art:'software-engineer',icon:Laptop},
};
const techIcons:Record<string,typeof Code2>={Python:Code2,MQTT:Radio,Telegraf:Layers,InfluxDB:Database,Grafana:ChartNoAxesColumn,BLE:Radio,Bumble:FlaskConical,JSON:Code2};
export default function CareerApp({target}:{target?:string}){
 const g=useGame(),[open,setOpen]=useState(target??experience[0].start);
 useEffect(()=>{if(target&&experience.some(e=>e.start===target))setOpen(target);},[target]);
 return <div className="career-notebook career-premium">
  <header className="career-premium-header"><div><span className="game-eyebrow">CAREER / A CONNECTED JOURNEY</span><h2>From first signals to systems.<img src="/assets/career/career-botanical-sprig.webp" alt=""/></h2><p>Verified roles, contributions and technologies. Open a chapter for the details.</p></div><img className="career-header-art" src="/assets/career/career-header-globe.webp" alt=""/></header>
  <div className="career-premium-timeline">{[...experience].reverse().map(e=>{const selected=open===e.start,{art,icon:Icon}=visuals[e.start];return <article key={e.start} className={`career-entry ${selected?'open':''}`}>
   <span className="career-node" aria-hidden="true"><Icon size={21}/></span>
   <button className="career-entry-summary" aria-expanded={selected} onClick={()=>setOpen(selected?'':e.start)}><span className="career-meta"><CalendarDays size={17}/>{e.period}<i>·</i><span>{e.type}</span></span><strong>{e.role}</strong><span className="career-company"><Building2 size={17}/>{e.company}</span><span className="career-description">{e.summary}</span><span className="career-expand" aria-hidden="true">{selected?<ChevronDown size={20}/>:<ChevronRight size={20}/>}</span>{!selected&&<img className="career-small-art" src={`/assets/career/career-${art}.webp`} alt=""/>}</button>
   {selected&&<div className="career-expanded"><div className="career-detail-grid"><img className="career-detail-art" src={`/assets/career/career-${art}-detail.webp`} alt=""/><div className="career-responsibilities"><ul>{e.points.map(point=><li key={point}><Check size={15}/><span>{point}</span></li>)}</ul><div className="career-tags">{e.tools.map(tool=>{const Tech=techIcons[tool];return <span key={tool}>{Tech&&<Tech size={15}/>} {tool}</span>})}</div></div></div><div className="career-actions"><button onClick={()=>g.openOS('Skills',e.start==='2025-09'?'2':'1')}><BookOpen size={19}/>Explore the supporting skills <ArrowUpRight size={16}/></button><button onClick={()=>e.start==='2023-08'?g.openOS('Projects','bluetooth-low-energy-discoverer'):g.openOS('Playground',e.start==='2025-09'?'mqtt':'ble')}><FlaskConical size={19}/>{e.start==='2023-08'?'Open the internship project':'Try a related synthetic demonstration'} <ArrowUpRight size={16}/></button></div></div>}
  </article>})}</div><p className="career-footer-note"><Info size={19}/>Professional responsibilities are summarised from the supplied résumé. Public demonstrations use synthetic data and do not expose employer systems.</p>
 </div>;
}
