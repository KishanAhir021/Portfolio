'use client';
import { useRef,useState } from 'react';
import { ProjectCard } from './Site';
export default function OrbitProjects({projects}){
  const [rotation,setRotation]=useState(0),drag=useRef(null),moved=useRef(false);
  const down=e=>{drag.current={x:e.clientX,rotation};moved.current=false;e.currentTarget.setPointerCapture(e.pointerId)};
  const move=e=>{if(!drag.current)return;const dx=e.clientX-drag.current.x;if(Math.abs(dx)>4)moved.current=true;setRotation(drag.current.rotation+dx*.42)};
  const end=()=>{drag.current=null};
  return <div className="orbit-projects-wrap"><div className="orbit-hint mono">DRAG TO ROTATE · USE ARROW KEYS</div><div className="orbit-stage" onPointerDown={down} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onClickCapture={e=>{if(moved.current){e.preventDefault();e.stopPropagation();moved.current=false}}} onKeyDown={e=>{if(e.key==='ArrowLeft')setRotation(x=>x+24);if(e.key==='ArrowRight')setRotation(x=>x-24)}} role="group" aria-label="Draggable project orbit" tabIndex={0}><div className="orbit-ring" style={{transform:`rotateY(${rotation}deg)`}}>{projects.map((project,index)=><div className="orbit-card" key={project.slug} style={{transform:`rotateY(${index*360/projects.length}deg) translateZ(clamp(290px,32vw,410px))`}}><ProjectCard project={project} index={index}/></div>)}</div></div><div className="orbit-mobile-list">{projects.map((project,index)=><ProjectCard project={project} index={index} key={project.slug}/>)}</div></div>
}
