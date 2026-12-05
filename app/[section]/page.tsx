import {notFound,redirect} from 'next/navigation';
const routes:Record<string,string>={world:'/',about:'/gourios?app=Profile',experience:'/gourios?app=Career',skills:'/gourios?app=Skills',projects:'/gourios?app=Projects',lab:'/gourios?app=Playground',creative:'/#chapter-7',learning:'/gourios?app=Knowledge',contact:'/gourios?app=Connect'};
export function generateStaticParams(){return Object.keys(routes).map(section=>({section}));}
export default async function LegacyRoute({params}:{params:Promise<{section:string}>}){const {section}=await params;if(routes[section])redirect(routes[section]);notFound();}
