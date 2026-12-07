'use client';
import {useEffect} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export default function Experience(){
 useEffect(()=>{
  let alive=true,scenes=[],cleanVideo=()=>{};
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const q=s=>document.querySelector(s);
  let hs,cs;let heroP=0,cutP=.34;
  import('./lens').then(({makeLens})=>{if(!alive)return;hs=makeLens(q('#hero-render'));cs=makeLens(q('#cut-render'),true);scenes=[hs,cs].filter(Boolean);hs?.set(heroP);cs?.set(cutP);}).catch(()=>{});
  const root=q('main');
  const ctx=gsap.context(()=>{
   const video=q('#film-video'), tick=q('#film-tick'), meter=q('#film-meter'), film=q('#film');let filmP=0,target=0;
   function seek(){if(!Number.isFinite(video.duration)||!video.duration)return;target=filmP*Math.max(0,video.duration-.055);if(!video.seeking && Math.abs(video.currentTime-target)>.022)video.currentTime=target;}
   function loaded(){if(video.readyState>=2)video.dataset.ready='1';seek();}
   video.addEventListener('loadeddata',loaded);video.addEventListener('loadedmetadata',loaded);video.addEventListener('seeked',seek);loaded();
   cleanVideo=()=>{video.removeEventListener('loadeddata',loaded);video.removeEventListener('loadedmetadata',loaded);video.removeEventListener('seeked',seek);};
   if(reduced)return;
   gsap.to('.hero-still',{rotate:-7,scale:1.1,yPercent:8,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.35}});
   gsap.fromTo('.cut-still i',{xPercent:i=>(1.5-i)*56,scaleX:.82},{xPercent:i=>(i-1.5)*22,scaleX:1,stagger:.05,ease:'none',scrollTrigger:{trigger:'#anatomy',start:'top 80%',end:'bottom 42%',scrub:.35}});
   gsap.timeline({defaults:{duration:.9,ease:'power3.out'}}).from('.hero h1',{yPercent:16,clipPath:'inset(0 0 80% 0)'},0).from('.hero-kicker,.hero-bottom',{opacity:0,y:12,stagger:.12},.16);
   ScrollTrigger.create({trigger:'.hero',start:'top top',end:'bottom top',onUpdate:s=>{heroP=s.progress;hs?.set(heroP);}});
   ScrollTrigger.create({trigger:film,start:'top top',end:'bottom 88%',onUpdate:s=>{filmP=s.progress;gsap.set(meter,{scaleX:filmP});tick.textContent=String(Math.round(1+filmP*191)).padStart(3,'0');seek();}});
   ScrollTrigger.create({trigger:'#anatomy',start:'top 80%',end:'bottom 42%',onUpdate:s=>{cutP=s.progress;cs?.set(cutP);}});
   gsap.from('.intent-diagram i',{scale:.42,opacity:.1,stagger:.1,duration:1,transformOrigin:'center',scrollTrigger:{trigger:'#intent',start:'top 72%'}});
   gsap.to('.blade',{rotate:39,svgOrigin:'180 180',ease:'none',scrollTrigger:{trigger:'#aperture',start:'top 85%',end:'bottom 44%',scrub:.25}});
   gsap.from('.swatch',{backgroundPosition:'36% 80%',stagger:.13,ease:'none',scrollTrigger:{trigger:'.swatches',start:'top bottom',end:'bottom 50%',scrub:.3}});
   gsap.from('.note-row',{x:24,opacity:.15,stagger:.095,scrollTrigger:{trigger:'.notes dl',start:'top 86%'}});
   gsap.from('.closing .cta',{y:14,opacity:.2,scrollTrigger:{trigger:'.closing .cta',start:'top 92%'}});
   gsap.utils.toArray('[data-enter]').forEach(el=>gsap.from(el,{y:30,clipPath:'inset(0 0 83% 0)',duration:.95,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 91%'}}));
  },root);
  return()=>{alive=false;cleanVideo();ctx.revert();scenes.forEach(x=>x.dispose());};
 },[]);
 return null;
}
