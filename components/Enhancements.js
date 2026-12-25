'use client';
import { useEffect } from 'react';

export default function Enhancements(){
  useEffect(()=>{
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cleanups=[],lenis,alive=true;
    const pointer=e=>{
      const hero=document.querySelector('.hero');
      if(hero){const r=hero.getBoundingClientRect();hero.style.setProperty('--spot-x',`${e.clientX-r.left}px`);hero.style.setProperty('--spot-y',`${e.clientY-r.top}px`);const portrait=document.querySelector('.hero-photo');if(portrait){const x=(e.clientX-innerWidth/2)/innerWidth,y=(e.clientY-innerHeight/2)/innerHeight;portrait.style.transform=`rotateY(${-9+x*10}deg) rotateX(${-y*5}deg)`;}}
    };
    window.addEventListener('pointermove',pointer,{passive:true});cleanups.push(()=>window.removeEventListener('pointermove',pointer));
    if(reduced)return()=>cleanups.forEach(fn=>fn());
    if(window.matchMedia('(min-width: 1024px) and (hover: hover)').matches){import('lenis').then(({default:Lenis})=>{if(!alive)return;lenis=new Lenis({smoothWheel:true,lerp:.09});let frame;const tick=t=>{lenis?.raf(t);frame=requestAnimationFrame(tick)};frame=requestAnimationFrame(tick);cleanups.push(()=>{cancelAnimationFrame(frame);lenis?.destroy();lenis=null;});});}
    Promise.all([import('gsap'),import('gsap/ScrollTrigger')]).then(([g,s])=>{
      if(!alive)return;const gsap=g.gsap,ScrollTrigger=s.ScrollTrigger;gsap.registerPlugin(ScrollTrigger);
      gsap.utils.toArray('.section-title').forEach(el=>gsap.fromTo(el,{y:22},{y:0,duration:.65,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 92%',once:true}}));
      document.querySelectorAll('.project-card').forEach(card=>{const move=e=>{const b=card.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;card.style.transform=`perspective(800px) rotateY(${x*3}deg) rotateX(${-y*3}deg) translateY(-4px)`},leave=()=>card.style.transform='';card.addEventListener('pointermove',move);card.addEventListener('pointerleave',leave);cleanups.push(()=>{card.removeEventListener('pointermove',move);card.removeEventListener('pointerleave',leave);});});
      if(window.matchMedia('(min-width: 1024px)').matches){
        const section=document.querySelector('.services-section'),track=section?.querySelector('.service-grid');
        if(section&&track&&track.scrollWidth>section.clientWidth+40)gsap.to(track,{x:()=>-(track.scrollWidth-section.clientWidth),ease:'none',scrollTrigger:{trigger:section,start:'top top+=28',end:()=>`+=${track.scrollWidth-section.clientWidth}`,pin:true,scrub:.7,invalidateOnRefresh:true}});
        const process=document.querySelector('.process-section'),path=process?.querySelector('.process-line path');
        if(process&&path){const length=path.getTotalLength();gsap.set(path,{strokeDasharray:length,strokeDashoffset:length});const steps=process.querySelectorAll('.step');const tl=gsap.timeline({scrollTrigger:{trigger:process,start:'top top+=20',end:'+=1250',pin:true,scrub:.6,invalidateOnRefresh:true}});tl.to(path,{strokeDashoffset:0,ease:'none'},0);steps.forEach((step,i)=>tl.fromTo(step,{y:18,opacity:.4},{y:0,opacity:1,ease:'none'},i*.24));}
      }else{
        const path=document.querySelector('.process-line path');if(path){const length=path.getTotalLength();gsap.set(path,{strokeDasharray:length,strokeDashoffset:length});gsap.to(path,{strokeDashoffset:0,scrollTrigger:{trigger:path,start:'top 85%',end:'bottom 25%',scrub:true}});}
      }
      document.querySelectorAll('.timeline article,.skill-group,.faq-list details').forEach(el=>gsap.fromTo(el,{y:14,opacity:.55},{y:0,opacity:1,duration:.45,scrollTrigger:{trigger:el,start:'top 95%',once:true}}));
      cleanups.push(()=>ScrollTrigger.getAll().forEach(t=>t.kill()));
    }).catch(()=>{});
    return()=>{alive=false;cleanups.forEach(fn=>fn());lenis?.destroy();};
  },[]);
  return null;
}
