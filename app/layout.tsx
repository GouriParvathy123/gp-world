import type { Metadata, Viewport } from 'next';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/pixelify-sans/400.css';
import '@fontsource/pixelify-sans/500.css';
import './globals.css';
import '@/styles/living-studio.css';
import '@/styles/gp-world-4.css';
import '@/styles/wardrobe.css';
import '@/styles/gourios-premium.css';
import '@/styles/wardrobe-atelier.css';
import '@/styles/profile-studio.css';
import '@/styles/world-premium.css';
import '@/styles/gourios-icons-clean.css';
import '@/styles/career-premium.css';
import '@/styles/projects-premium.css';
import '@/styles/gpos-studio.css';
import '@/styles/wardrobe-settings-premium.css';
import '@/styles/window-management.css';
import { Shell } from '@/components/shell';
import { profile } from '@/content/portfolio';
import { isPublic, siteUrl } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl), title: {default:'GP_WORLD — One World, One Story',template:'%s · Gouri Parvathy'},
  description: 'Software engineer, connected-device builder and creative explorer. Step inside Gouri’s interactive world of engineering and art.',
  robots: {index:isPublic,follow:isPublic},
  openGraph:{type:'website',locale:'en_IN',siteName:'GP_WORLD',title:'GP_WORLD | The Living Studio',description:'A world of connected systems, creative experiments and continuous learning.',images:[{url:'/social.png',width:1200,height:630}]},
  icons:{icon:'/icon.svg'},
};
export const viewport: Viewport = {width:'device-width',initialScale:1,themeColor:[{media:'(prefers-color-scheme: dark)',color:'#302a22'},{media:'(prefers-color-scheme: light)',color:'#f5ecd9'}]};
const themeScript = `(function(){try{var p=localStorage.getItem('gp-theme')||'system';var t=(p==='light'||p==='dark')?p:(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t}catch(e){}})()`;
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:themeScript}}/></head><body><Shell>{children}</Shell><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'Person',name:profile.fullName,jobTitle:'Software Engineer',url:siteUrl,sameAs:[profile.linkedin,profile.github],alumniOf:{'@type':'CollegeOrUniversity',name:'Vellore Institute of Technology'}})}}/></body></html>;
}
