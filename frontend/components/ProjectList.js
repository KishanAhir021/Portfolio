'use client';
import { useMemo,useState } from 'react';
import { ProjectCard } from './Site';
export default function ProjectList({projects}){const [active,setActive]=useState('All'),categories=useMemo(()=>['All',...new Set(projects.map(p=>p.category))],[projects]),shown=active==='All'?projects:projects.filter(p=>p.category===active);return <><div className="project-filters" aria-label="Filter projects">{categories.map(c=><button key={c} className={active===c?'selected':''} aria-pressed={active===c} onClick={()=>setActive(c)}>{c}</button>)}</div><div className="project-grid">{shown.map((p,i)=><ProjectCard project={p} index={i} key={p.slug}/>)}</div></>}
