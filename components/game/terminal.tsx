'use client';
import {useRef,useState,useEffect} from 'react';
import {profile,experience,skills,projects,achievements,education} from '@/content/portfolio';
import {zones} from '@/content/world';
import {appRegistry,parseApp,wallpapers,type WallpaperId} from '@/content/os';
import {useGame} from './game-state';
import {useTheme} from '../theme';
import {useDesktop} from './desktop-state';
import {useOSActions} from './os-actions';
type Entry={command:string;output:string};
const banner = ['  ____  ____   ___  ____',' / ___||  _ \u005c / _ \u005c/ ___|','| |  _ | |_) | | | \u005c___ \u005c','| |_| ||  __/| |_| |___) |',' \u005c____||_|    \u005c___/|____/'].join('\n');
const completions=['help','whoami','about','neofetch','history','pwd','date','apps','ls','projects','skills','career','education','achievements','interests','contact','resume','discover','secrets','clear','theme light','theme dark','theme system','wallpaper morning','wallpaper rain','wallpaper midnight','wallpaper universe','wallpaper follow','brew matcha',...appRegistry.map(a=>'open '+a.name.toLowerCase())];
export default function Terminal(){const g=useGame(),theme=useTheme(),d=useDesktop(),actions=useOSActions(),[input,setInput]=useState(''),[suggestions,setSuggestions]=useState<string[]>([]),[entries,setEntries]=useState<Entry[]>([{command:'',output:banner+'\nGPOS - Gouri Parvathy Operating System\nCuriosity Console\nType help, or press Tab to complete a command. Up / Down revisits your history.'}]);const started=useRef(Date.now());const field=useRef<HTMLInputElement>(null),bottom=useRef<HTMLDivElement>(null),history=useRef<string[]>([]),cursor=useRef(0),draft=useRef('');useEffect(()=>{field.current?.focus({preventScroll:true});},[]);useEffect(()=>{bottom.current?.scrollIntoView({block:'nearest'});},[entries]);
 function run(e:React.FormEvent){e.preventDefault();const raw=input.trim(),cmd=raw.toLowerCase();setInput('');setSuggestions([]);if(!cmd)return;history.current=[...history.current.slice(-49),raw];cursor.current=history.current.length;draft.current='';if(cmd==='clear'){setEntries([]);return;}let output='';
 if(cmd==='neofetch')output=`GPOS - Gouri Parvathy Operating System\nSession uptime: ${Math.floor((Date.now()-started.current)/1000)} seconds\nTheme: ${theme.preference} (light, dark, system)\nApplications: ${appRegistry.length}`;
 else if(cmd==='history')output=history.current.join('\n');
 else if(cmd==='pwd')output='/portfolio';
 else if(cmd==='date')output=new Date().toLocaleString();
 else if(cmd==='apps')output=appRegistry.map(a=>a.name+'.app').join(' | ');
 else if(cmd==='help')output=['COMMAND       DESCRIPTION','help          Show available commands','whoami        Short introduction','ls / apps     List portfolio applications','projects      Open project dossiers','skills        Open technical skills','career        Open career timeline','education     Open the learning library','achievements  Open achievement cabinet','interests     Open learning interests','contact       Open contact information','resume        Open the public resume','discover      Show World discoveries','secrets       Find an easter egg','clear         Clear terminal output','theme         View or set light, dark or system','wallpaper     View or set the desktop wallpaper','open          Open an app and optional content id','brew matcha   Brew an imaginary matcha','neofetch      Show GPOS session details','history       List session commands','pwd           Show the virtual location','date          Show local date and time','','Tab completes commands. Up / Down browses history. Ctrl+L clears.','This console runs only local allowlisted commands.'].join('\n');
 else if(cmd==='whoami'||cmd==='about')output=`${profile.fullName}\nSoftware Engineer · Bengaluru\n${profile.intro}`;
 else if(cmd==='ls')output=appRegistry.map(a=>`${a.name}.app — ${a.description}`).join('\n');
 else if(cmd==='projects')output=projects.map(p=>`${p.shortTitle} | ${p.context}\n${p.description}\nopen projects ${p.slug}`).join('\n\n');
 else if(cmd==='skills')output=skills.map(s=>s.name+': '+s.items.join(', ')).join('\n');
 else if(cmd==='career'||cmd==='experience')output=[...experience].reverse().map(e=>`${e.period} | ${e.role} | ${e.company}\n${e.summary}`).join('\n\n');
 else if(cmd==='education')output=education.map(e=>`${e.title}\n${e.institution} · ${e.year} · ${e.detail}`).join('\n\n');
 else if(cmd==='achievements')output=achievements.join('\n')+'\n90% · Bharatanatyam Junior Karnataka Board exam\n240+ students · VIT Dance Club coordination';
 else if(cmd==='interests')output='Connected devices, AI learning, painting, gouache, photography, drawing, singing and Bharatanatyam.';
 else if(cmd==='contact')output=`${profile.email}\n${profile.linkedin}\n${profile.github}\nUse open connect for clickable contact options.`;
 else if(cmd==='resume'){actions.launch('Resume');output='Opened the public professional résumé.';}
 else if(cmd==='discover')output=zones.map(z=>`${g.discoveries.includes(z.id)?'[found]':'[     ]'} ${z.label}`).join('\n');
 else if(cmd==='secrets')output='A sleeping cat, a quiet lamp and a freshly brewed matcha. Curiosity is the only password.';
 else if(cmd==='theme')output=`Theme: ${theme.preference}. Try theme light, theme dark or theme system.`;
 else if(['theme light','theme dark','theme system'].includes(cmd)){theme.setPreference(cmd.split(' ')[1] as 'light'|'dark'|'system');output='Studio atmosphere updated.';}
 else if(cmd==='wallpaper')output=`Current: ${d.prefs.wallpaper}\n`+wallpapers.map(w=>`${w.id}: ${w.name}`).join('\n')+'\nfollow: coordinate with the World theme';
 else if(cmd.startsWith('wallpaper ')){const value=cmd.slice(10).trim();if(value==='follow'||wallpapers.some(w=>w.id===value)){d.patch({wallpaper:value as WallpaperId|'follow'});d.notify('Wallpaper applied',value==='follow'?'Following the World theme.':wallpapers.find(w=>w.id===value)!.name);output=`Wallpaper set to ${value}.`;}else output='Unknown wallpaper. Try morning, rain, midnight, universe or follow.';}
 else if(cmd.startsWith('open ')){const parts=raw.slice(5).trim().split(/\s+/),app=parseApp(parts.shift());if(app){actions.launch(app,parts.length?parts.join(' '):undefined);output=`Opened ${app}.app${parts.length?' / '+parts.join(' '):''}.`;}else output='Unknown application. Type ls for the application list.';}
 else if(cmd==='brew matcha'||cmd==='sudo make coffee'){g.award('secret');d.notify('A little matcha magic','A visitor secret, freshly discovered.','achievement','matcha-secret');output='One imaginary matcha, freshly brewed. Your curiosity is the real collectible.';}
 else if(cmd==='cat'){g.award('secret');output=' /\\_/\\\n( -.- )  z z z\nThe studio cat is resting. You found a quiet little secret.';}
 else output=`Unknown command: ${raw}\nType help for the command list. No shell command or code was executed.`;
 const navigation:Record<string,'Projects'|'Skills'|'Career'|'Knowledge'|'Achievements'|'Connect'>={projects:'Projects',skills:'Skills',career:'Career',education:'Knowledge',interests:'Knowledge',achievements:'Achievements',contact:'Connect'};if(navigation[cmd])actions.launch(navigation[cmd]);
 setEntries(old=>[...old.slice(-35),{command:raw,output}]);
 }
 return <div className="terminal"><div className="terminal-output" role="log" aria-label="Terminal output">{entries.map((entry,i)=><div key={i}>{entry.command&&<p className="terminal-command">gouri@world:~$ {entry.command}</p>}<pre>{entry.output}</pre></div>)}<div ref={bottom}/></div>{suggestions.length>0&&<div className="terminal-completions" aria-label="Command suggestions">{suggestions.map(s=><button key={s} onClick={()=>{setInput(s);setSuggestions([]);field.current?.focus();}}>{s}</button>)}</div>}<form onSubmit={run}><label htmlFor="terminal-command">gouri@world:~$</label><input id="terminal-command" ref={field} aria-label="Terminal command" autoComplete="off" spellCheck={false} value={input} onChange={e=>{setInput(e.target.value);setSuggestions([]);}} onKeyDown={e=>{if(e.ctrlKey&&e.key.toLowerCase()==='l'){e.preventDefault();setEntries([]);return;}if(e.key==='Tab'&&input.trim()){const found=completions.filter(c=>c.startsWith(input.toLowerCase()));if(found.length){e.preventDefault();if(found.length===1){setInput(found[0]);setSuggestions([]);}else setSuggestions(found.slice(0,8));}}if(e.key==='Escape'&&suggestions.length){e.preventDefault();e.stopPropagation();setSuggestions([]);}if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();if(cursor.current===history.current.length)draft.current=input;cursor.current=Math.max(0,Math.min(history.current.length,cursor.current+(e.key==='ArrowUp'?-1:1)));setInput(history.current[cursor.current]??draft.current);setSuggestions([]);}}}/><button type="submit" aria-label="Run terminal command">Run</button></form></div>;
}
