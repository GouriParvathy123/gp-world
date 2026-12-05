'use client';
import {useEffect} from 'react';
import {useRouter} from 'next/navigation';
import {appLink,type AppName} from '@/content/os';
export default function LegacyWorkEntry(){const router=useRouter();useEffect(()=>{const sections:Record<string,AppName>={profile:'Profile',career:'Career',missions:'Projects',skills:'Skills',knowledge:'Knowledge',achievements:'Achievements'};router.replace(appLink(sections[location.hash.slice(1)]??'Profile'));},[router]);return <main id="main" className="os-entry"><h1>Opening your quest journal…</h1></main>;}
