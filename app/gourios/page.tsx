import type {Metadata} from 'next';
import {parseApp} from '@/content/os';
import OSEntry from '@/components/game/os-entry';
export const metadata:Metadata={title:'GouriOS — Explore my work',description:'An interactive desktop for engineering projects, career, skills, experiments and creative work.',alternates:{canonical:'/gourios'}};
export default async function DesktopPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){const p=await searchParams;const value=(key:string)=>typeof p[key]==='string'?p[key] as string:undefined;return <OSEntry app={parseApp(value('app'))??'Desktop'} target={value('item')??value('project')??value('experiment')??value('category')}/>;}
