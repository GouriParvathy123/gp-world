import {UserRound,BriefcaseBusiness,Code2,ChartNoAxesColumn,BookOpen,Trophy,FlaskConical,Image,Terminal,Shirt,Mail,FileText,Settings,Music,HelpCircle,Info,Bell,House,Cat} from 'lucide-react';
import type {ComponentType} from 'react';
const icons:Record<string,ComponentType<{size?:number;className?:string}>>={Profile:UserRound,Career:BriefcaseBusiness,Projects:Code2,Skills:ChartNoAxesColumn,Knowledge:BookOpen,Achievements:Trophy,Playground:FlaskConical,Gallery:Image,Terminal,Wardrobe:Shirt,Connect:Mail,Resume:FileText,Settings,Music,Help:HelpCircle,Credits:Info,Notifications:Bell,World:House,Cat};
export default function OSIcon({name,className=''}:{name:string;className?:string}){const Icon=icons[name]||Code2;return <Icon className={`pixel-icon ${className}`} size={24}/>;}
