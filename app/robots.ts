import type { MetadataRoute } from 'next';
import { isPublic,siteUrl } from '@/lib/site';
export default function robots():MetadataRoute.Robots{return {rules:{userAgent:'*',...(isPublic?{allow:'/'}:{disallow:'/'})},...(isPublic?{sitemap:`${siteUrl}/sitemap.xml`}:{})};}
