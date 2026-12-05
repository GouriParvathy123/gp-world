import {redirect} from 'next/navigation';
import {appLink} from '@/content/os';
export default async function PlaygroundPage({searchParams}:{searchParams:Promise<{experiment?:string}>}){const p=await searchParams;redirect(appLink('Playground',p.experiment));}

