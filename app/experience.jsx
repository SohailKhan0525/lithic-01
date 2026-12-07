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
  let cs;let cutP=.34;
  import('./lens').then(({makeLens})=>{if(!alive)return;cs=makeLens(q('#cut-render'),true);scenes=[cs].filter(Boolean);cs?.set(cutP);}).catch(()=>{});
  const root=q('main');
  const ctx=gsap.context(()=>{
   const video=q('#film-video'), tick=q('#film-tick'), meter=q('#film-meter'), film=q('#film');
   const fps=24,frames=240;
   let frame=0,shown=-1,callback=null;
   function stamp(t){
    const rendered=Math.max(0,Math.min(frames-1,Math.round(t*fps)));
    if(shown!==rendered){shown=rendered;tick.textContent=String(rendered+1).padStart(3,'0');}
   }
   function seek(){
    if(!Number.isFinite(video.duration)||video.seeking)return;
    const target=(frame+.5)/fps;
    if(Math.abs(video.currentTime-target)>.018)video.currentTime=target;
   }
   function loaded(){if(video.readyState>=2)video.dataset.ready='1';seek();}
   function settled(){if(!video.requestVideoFrameCallback)stamp(Math.floor(video.currentTime*fps)/fps);seek();}
   function presented(_,meta){stamp(meta.mediaTime);callback=video.requestVideoFrameCallback(presented);}
   if(video.requestVideoFrameCallback)callback=video.requestVideoFrameCallback(presented);
   video.addEventListener('loadeddata',loaded);video.addEventListener('loadedmetadata',loaded);video.addEventListener('seeked',settled);loaded();
   cleanVideo=()=>{video.removeEventListener('loadeddata',loaded);video.removeEventListener('loadedmetadata',loaded);video.removeEventListener('seeked',settled);if(callback!==null)video.cancelVideoFrameCallback(callback);};
   if(reduced)return;
   gsap.to('.hero-still img',{scale:1.05,yPercent:2,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.35}});
   gsap.to('.hero-reticle',{rotate:22,xPercent:8,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.35}});
   gsap.fromTo('.cut-still i',{xPercent:i=>(1.5-i)*56,scaleX:.82},{xPercent:i=>(i-1.5)*22,scaleX:1,stagger:.05,ease:'none',scrollTrigger:{trigger:'#anatomy',start:'top 80%',end:'bottom 42%',scrub:.35}});
   gsap.timeline({defaults:{duration:.9,ease:'power3.out'}}).from('.hero h1',{yPercent:16,clipPath:'inset(0 0 80% 0)'},0).from('.hero-kicker,.hero-bottom',{opacity:0,y:12,stagger:.12},.16);
   const chapter=gsap.timeline({scrollTrigger:{trigger:film,start:()=> 'top '+q('header').offsetHeight+'px',end:'bottom 84%',scrub:.19,invalidateOnRefresh:true}});
   const reel={p:0}; const drawFilm=()=>{
    frame=Math.round(reel.p*(frames-1));gsap.set(meter,{scaleX:reel.p});seek();
   };
   chapter.to(reel,{p:1,duration:1,ease:'none',onUpdate:drawFilm},0).to('.film-title',{yPercent:-3,duration:1,ease:'none'},0);
   gsap.to('.hero-grid',{yPercent:16,ease:'none',scrollTrigger:{trigger:'.hero',start:'top 70px',end:'bottom 70px',scrub:.28}});
   ScrollTrigger.create({trigger:'#anatomy',start:'top 80%',end:'bottom 42%',onUpdate:s=>{cutP=s.progress;cs?.set(cutP);}});
   const ray=gsap.timeline({scrollTrigger:{trigger:'.intent-diagram',start:'top 92%',end:'bottom 48%',scrub:.3}});
   ray.from('.trace-ray',{strokeDashoffset:1,stagger:.08,duration:.7,ease:'none'},0)
     .from('.trace-point',{scale:0,transformOrigin:'50% 50%',duration:.24},.62);
   gsap.to('.blade',{rotate:39,svgOrigin:'180 180',ease:'none',scrollTrigger:{trigger:'#aperture',start:'top 85%',end:'bottom 44%',scrub:.25}});
   const textures=gsap.timeline({scrollTrigger:{trigger:'.swatches',start:'top 89%',end:'bottom 43%',scrub:.32}});
   textures.to('.swatch',{'--sweep':'110%',stagger:.14,ease:'none'},0);
   textures.from('.swatch-copy',{y:11,opacity:.6,stagger:.12,duration:.4},.19);
   gsap.from('.parts li',{x:-13,opacity:.35,stagger:.092,scrollTrigger:{trigger:'.parts',start:'top 90%'}});
   gsap.to('.closing',{'--close-x':'-50px','--close-y':'-28px',ease:'none',scrollTrigger:{trigger:'.closing',start:'top bottom',end:'bottom bottom',scrub:.4}});
   gsap.from('.note-row',{x:-14,opacity:.15,stagger:.095,scrollTrigger:{trigger:'.notes dl',start:'top 86%'}});
   gsap.to('.closing-reticle',{rotate:20,scale:1.12,ease:'none',scrollTrigger:{trigger:'.closing',start:'top bottom',end:'bottom bottom',scrub:.35}});
   gsap.from('.closing-note',{y:14,opacity:.2,scrollTrigger:{trigger:'.closing-note',start:'top 92%'}});
   gsap.utils.toArray('[data-enter]').forEach(el=>gsap.from(el,{y:30,clipPath:'inset(0 0 83% 0)',duration:.95,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 91%'}}));
  },root);
  return()=>{alive=false;cleanVideo();ctx.revert();scenes.forEach(x=>x.dispose());};
 },[]);
 return null;
}
