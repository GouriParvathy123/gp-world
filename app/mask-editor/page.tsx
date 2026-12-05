import {notFound} from 'next/navigation';
import MaskEditor from '@/components/mask-editor';
import '@/styles/mask-editor.css';
export const metadata={title:'Private mask workbench',robots:{index:false,follow:false}};
export default function Page(){if(process.env.NODE_ENV!=='development')notFound();return <main id="main"><MaskEditor/></main>;}
