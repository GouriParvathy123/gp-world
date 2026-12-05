import type { MetadataRoute } from 'next';
import { projects } from '@/content/portfolio';
import { siteUrl } from '@/lib/site';
export default function sitemap():MetadataRoute.Sitemap{return ['','/gourios','/resume',...projects.map(p=>`/gourios?app=Projects&item=${p.slug}`)].map(path=>({url:`${siteUrl}${path}`,changeFrequency:'monthly',priority:path===''?1:.7}));}
