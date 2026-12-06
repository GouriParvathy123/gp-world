'use client';
import {useEffect,useRef,useState} from 'react';
import {ArrowUpRight,BookOpen,Code2,Cpu,FileText,GraduationCap,Leaf,Mail,MapPin,Menu,Search,Sparkles,Trophy,UserRound,X} from 'lucide-react';
import {profile,projects,achievements,interests,education,experience} from '@/content/portfolio';
import {appRegistry,type AppName} from '@/content/os';
import {resolveAppearance,outfitId} from '@/content/appearance';
import {useAppearance} from '../appearance-state';
import {useGame} from '../game-state';
import {useTheme} from '@/components/theme';
import {useOSActions} from '../os-actions';
import OSIcon from '../os-icon';
import {PixelCat} from '@/components/shell';
import {useLabActive,useDocumentVisible} from '@/components/playground/activity';
const navigation:AppName[]=['Profile','Career','Projects','Skills','Knowledge','Achievements','Playground','Gallery','Terminal','Connect','Resume','Settings'];
const qualities=['Systems Thinking','Problem Solving','Curiosity-Driven','Documentation','Design Sensibility','Continuous Learning'];
const sections=[{id:'profile-about',label:'About Me',keywords:'biography systems thinking problem solving documentation'},{id:'profile-highlights',label:'Quick Highlights',keywords:'projects coding badges technology focus'},{id:'profile-exploring',label:'Currently Exploring',keywords:interests.join(' ')}];
const label=(name:string)=>name==='Resume'?'R\u00e9sum\u00e9':name;
export default function Profile(){
 const actions=useOSActions(),appearance=useAppearance(),game=useGame(),theme=useTheme(),active=useLabActive(),visible=useDocumentVisible();
 const [navOpen,setNavOpen]=useState(false),[query,setQuery]=useState(''),[blink,setBlink]=useState(false);
 const search=useRef<HTMLInputElement>(null),root=useRef<HTMLDivElement>(null);
 useEffect(()=>{setBlink(false);if(!active||!visible||game.reduced)return;let interval:ReturnType<typeof setInterval>|undefined,timeout:ReturnType<typeof setTimeout>|undefined,stopped=false;const image=new window.Image();image.src=resolveAppearance(appearance.applied,'blink').src;image.onload=()=>{if(stopped)return;interval=setInterval(()=>{setBlink(true);timeout=setTimeout(()=>setBlink(false),140);},6500);};return()=>{stopped=true;clearInterval(interval);clearTimeout(timeout);};},[appearance.applied,active,visible,game.reduced]);
 const pose=blink&&active&&visible&&!game.reduced?'blink':'seated';
 const src=resolveAppearance(appearance.applied,pose).src;
 const normalized=query.trim().toLowerCase();
 const matches=appRegistry.filter(app=>app.name!=='Music'&&`${app.name} ${app.description} ${app.keywords}`.toLowerCase().includes(normalized));
 const local=sections.filter(section=>`${section.label} ${section.keywords}`.toLowerCase().includes(normalized));
 function goTo(id:string){setQuery('');requestAnimationFrame(()=>{const node=root.current?.querySelector<HTMLElement>('#'+id);node?.scrollIntoView({block:'nearest',behavior:game.reduced?'instant':'smooth'});node?.focus({preventScroll:true});});}
 useEffect(()=>{if(!active)return;const key=(e:KeyboardEvent)=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search.current?.focus();}};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);},[active]);
 return <div ref={root} className={`profile-studio ${theme.theme==='dark'?'is-night':''}`}>
  <aside className="profile-sidebar"><div className="profile-os-brand"><PixelCat/><div><strong>GouriOS</strong><small>v1.0 &middot; The Living Studio <Sparkles size={12}/></small></div></div><button className="profile-nav-toggle" aria-expanded={navOpen} onClick={()=>setNavOpen(v=>!v)}><Menu size={19}/> Applications</button><nav aria-label="Profile application navigation" className={navOpen?'is-open':''}>{navigation.map(name=><button key={name} aria-label={label(name)} aria-current={name==='Profile'?'page':undefined} onClick={()=>{setNavOpen(false);actions.launch(name);}}><OSIcon name={name}/><span>{label(name)}</span></button>)}</nav><div className="profile-sidebar-leaves" aria-hidden="true"/></aside>
  <main className="profile-editorial">

   <div className="profile-left-column"><section className="profile-hero" aria-label="Gouri in the furnished Living Studio"><div className="profile-scene" aria-hidden="true"/><div className="profile-hero-character" data-outfit={outfitId(appearance.applied)} data-pose={pose} role="img" aria-label={`Gouri wearing ${outfitId(appearance.applied).replaceAll('-',' ')} in the studio`} style={{backgroundImage:`url('${src}')`}}/><div className="profile-hero-mug" aria-hidden="true"/></section>
   <section id="profile-about" tabIndex={-1} className="profile-about profile-paper-panel"><h3><UserRound/>About Me</h3><p>A software engineer with a mix of technical depth and creative curiosity. I enjoy working at the intersection of hardware, software and human experience &mdash; building, learning and documenting the journey.</p><div className="profile-qualities">{qualities.map(quality=><span key={quality}>{quality}</span>)}</div></section>
  </div><div className="profile-right-column">
   <div className="profile-search"><label><Search size={18}/><input ref={search} aria-label="Search in Profile" placeholder="Search in Profile..." value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();setQuery('');}}}/>{query&&<button aria-label="Clear Profile search" onClick={()=>setQuery('')}><X size={16}/></button>}</label>{normalized&&<div className="profile-search-results" aria-label="Profile search results">{local.map(section=><button key={section.id} onClick={()=>goTo(section.id)}><BookOpen size={18}/>{section.label}<small>In this profile</small></button>)}{matches.map(app=><button key={app.name} onClick={()=>{setQuery('');actions.launch(app.name);}}><OSIcon name={app.name}/>{label(app.name)}</button>)}{!local.length&&!matches.length&&<p role="status">No matches. Try projects, learning or contact.</p>}</div>}</div>
   <section className="profile-introduction"><span className="profile-breadcrumb">PROFILE / ABOUT ME</span><p className="profile-greeting">Hello, I&rsquo;m</p><h2>{profile.name}<Sparkles aria-hidden="true"/></h2><span className="profile-profession"><Code2 size={19}/>{experience[0].role}</span><p className="profile-intro-copy">{profile.intro}</p><div className="profile-facts"><span><MapPin size={18}/>{profile.location}</span><span><GraduationCap size={20}/>B.Tech ECE, VIT (&rsquo;{education[0].year.match(/\d{4}$/)?.[0].slice(-2)})</span></div><div className="profile-primary-actions"><button className="game-button" onClick={()=>actions.launch('Resume')}><FileText size={19}/>Open R&eacute;sum&eacute;<ArrowUpRight size={16}/></button><button className="game-button secondary" onClick={()=>actions.launch('Connect')}><Mail size={19}/>Let&rsquo;s Connect</button></div>
    <figure className="profile-polaroid"><div className="profile-paper-landscape" aria-hidden="true"><i/><b/><span/></div><figcaption>The Living Studio&nbsp;&#9825;<small>Decorative studio study</small></figcaption><span className="profile-polaroid-botanical" aria-hidden="true"/><span className="profile-polaroid-flower" aria-hidden="true"/></figure>
   </section>
   <section id="profile-highlights" tabIndex={-1} className="profile-highlights profile-paper-panel"><h3><Sparkles/>Quick Highlights</h3><div className="profile-highlight-tiles"><button onClick={()=>actions.launch('Projects')}><Code2/><span><strong>{projects.length} projects</strong><small>Engineering dossiers</small></span></button><button onClick={()=>actions.launch('Skills')}><Cpu/><span><strong>IoT &middot; BLE &middot; Systems</strong><small>Core technical focus</small></span></button><button onClick={()=>actions.launch('Achievements')}><Trophy/><span><strong>{achievements.length} coding badges</strong><small>Verified milestones</small></span></button><button onClick={()=>actions.launch('Gallery')}><Sparkles/><span><strong>Code &middot; Create &middot; Explore</strong><small>What I love</small></span></button></div></section>
   <section id="profile-exploring" tabIndex={-1} className="profile-exploring profile-paper-panel"><h3><Leaf/>Currently Exploring</h3><ul>{interests.map((topic,i)=>{const Icon=[Cpu,Code2,Sparkles,BookOpen,Leaf][i];return <li key={topic}><Icon size={18}/><span>{topic}</span><small>Exploring</small></li>;})}</ul></section>
  </div></main>
 </div>;
}
