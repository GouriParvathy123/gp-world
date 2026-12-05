import {notFound,redirect} from 'next/navigation';
import {projects} from '@/content/portfolio';
import {appLink} from '@/content/os';
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}));}
export default async function ProjectPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;if(!projects.some(p=>p.slug===slug))notFound();redirect(appLink('Projects',slug));}

