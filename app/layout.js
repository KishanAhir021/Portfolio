import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource/instrument-serif/italic.css';
import '@fontsource/jetbrains-mono/400.css';
import './globals.css';
import '../components/site.css';
import { getContent } from '../lib/store';

export const metadata = { title: 'Kishankumar Gojiya — Java Developer', description: 'Java Developer and IT Engineering student in Gandhinagar, Gujarat. Explore projects, skills, and ways to work together.', metadataBase: new URL(process.env.SITE_URL || 'http://localhost:3000'), alternates:{canonical:'/'}, openGraph:{title:'Kishankumar Gojiya — Java Developer',description:'I build websites that bring in business.',type:'website',images:['/logo.svg']}, icons:{icon:'/logo.svg',apple:'/logo.svg'}, robots: { index: true, follow: true } };
export default async function RootLayout({ children }) { const d=await getContent(),hex=(d.accent||'#ff9f1c').replace('#',''),accent=[0,2,4].map(i=>parseInt(hex.slice(i,i+2),16)).join(' ');return <html lang="en" data-theme={d.theme||'dark'} style={{'--accent':accent}} suppressHydrationWarning><body>{children}</body></html>; }
