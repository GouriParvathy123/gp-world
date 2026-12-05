'use client';
import {AvatarPortrait} from '../shell';
export function LabIntro({number,title,description}:{number:string;title:string;description:string}){return <div className="lab-intro"><AvatarPortrait size="small"/><span className="game-eyebrow">EXPERIMENT {number} / SYNTHETIC DATA / BROWSER ONLY</span><h2>{title}</h2><p>{description}</p></div>;}
export function EventLog({entries}:{entries:string[]}){return <div className="event-log" role="log" aria-label="Simulation event log" aria-live="off"><span className="game-eyebrow">EVENT LOG</span>{entries.length?entries.map((e,i)=><p key={`${i}-${e}`}>{e}</p>):<p>Waiting for your first event.</p>}</div>;}
export function Status({active,label}:{active:boolean;label:string}){return <span className={`lab-status ${active?'online':''}`}><i/>{label}</span>;}
