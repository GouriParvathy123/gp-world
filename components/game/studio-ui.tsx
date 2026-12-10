import type {ReactNode} from 'react';
export function StudioHeader({eyebrow,title,description,art}:{eyebrow:string;title:string;description:string;art:'skills'|'knowledge'|'achievements'}){return <header className="studio-app-header"><div><span className="game-eyebrow">{eyebrow}</span><h2>{title}</h2><p>{description}</p></div><img src={`/assets/gpos/${art}-header.webp`} alt="" aria-hidden="true"/></header>}
export function StudioSection({title,children}:{title:string;children:ReactNode}){return <section className="studio-section"><h3>{title}</h3>{children}</section>}
