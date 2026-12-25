'use client';
import { useEffect,useState } from 'react';
import Link from 'next/link';
import Enhancements from './Enhancements';

export function Header({ profile }) {
  const [open,setOpen]=useState(false), [theme,setTheme]=useState('dark');
  useEffect(()=>{const saved=localStorage.getItem('portfolio-theme');if(saved){setTheme(saved);document.documentElement.dataset.theme=saved;}else setTheme(document.documentElement.dataset.theme||'dark');},[]);
  function toggle(){const next=theme==='dark'?'light':'dark';setTheme(next);localStorage.setItem('portfolio-theme',next);const apply=()=>document.documentElement.dataset.theme=next;if(document.startViewTransition)document.startViewTransition(apply);else apply();}
  const links=[['Work','/projects'],['Services','/services'],['About','/about'],['Contact','/contact']];
  return <header className="site-header"><Link href="/" className="brand" aria-label="Kishankumar Gojiya home"><img src="/logo.svg" alt="Kishankumar Gojiya mark" width="38" height="38"/></Link><nav className="desktop-nav" aria-label="Main navigation">{links.map(([n,h])=><Link href={h} key={h}>{n}</Link>)}</nav><div className="header-actions"><button className="theme-toggle" onClick={toggle} aria-label="Switch colour theme"><span>{theme==='dark'?'◐':'◑'}</span></button><Link className="nav-contact" href="/contact">Let’s talk <span>↗</span></Link><button className="menu-toggle" aria-expanded={open} aria-label={open?'Close menu':'Open menu'} onClick={()=>setOpen(!open)}>{open?'×':'☰'}</button></div>{open&&<nav className="mobile-menu" aria-label="Mobile navigation">{links.map(([n,h])=><Link href={h} key={h} onClick={()=>setOpen(false)}>{n}<span>↗</span></Link>)}</nav>}</header>
}
export function Footer({profile}){return <footer className="site-footer page-wrap"><div><span className="eyebrow">Have a good one in mind?</span><h2>Let’s make it <i className="serif">real.</i></h2></div><Link className="pill" href="/contact">Start a conversation <span>↗</span></Link><div className="footer-bottom"><span>© {new Date().getFullYear()} {profile.name}</span><span>{profile.city}</span><div><a href={profile.github}>GitHub ↗</a><a href={profile.linkedin}>LinkedIn ↗</a></div><Link href="/admin">Admin</Link></div></footer>}
export function Shell({children,profile,design='blueprint'}){return <div className={`grain site-design-${design}`}><Header profile={profile}/><main>{children}</main><Footer profile={profile}/><Enhancements/></div>}
export function ProjectCard({project,index=0}){return <Link href={`/projects/${project.slug}`} className="project-card card"><div className={`project-art art-${index%3}`}><span className="art-index">0{index+1}</span><span className="art-word">{project.name.split(' ')[0]}</span><span className="art-arrow">↗</span></div><div className="project-meta"><div><span className="eyebrow">{project.category}</span><h3>{project.name}</h3><p>{project.result}</p></div><span className="round-arrow">↗</span></div></Link>}
