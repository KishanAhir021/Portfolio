import { getContent } from '../lib/store';
export default async function sitemap(){const d=await getContent(),base=process.env.SITE_URL||'http://localhost:3000',pages=['','/projects','/services','/about','/contact'].map(path=>({url:`${base}${path}`,lastModified:new Date()}));return [...pages,...d.projects.filter(p=>p.visible).map(p=>({url:`${base}/projects/${p.slug}`,lastModified:new Date()}))];}
