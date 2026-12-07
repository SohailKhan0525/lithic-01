'use client';
import {useEffect} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {COLS,ROWS,frameToText,lightPlate,anatomyPlate,irisPlate} from './ascii-grid';
gsap.registerPlugin(ScrollTrigger);

export default function Experience(){
 useEffect(()=>{
  const q=s=>document.querySelector(s), root=q('main');
  const video=q('#film-video'), tick=q('#film-tick'), meter=q('#film-meter'), film=q('#film'), ascii=q('#ascii-film');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const buffer=document.createElement('canvas');
  buffer.width=COLS;buffer.height=ROWS;
  const pixels=buffer.getContext('2d',{willReadFrequently:true});
  const fps=24,frames=240;
  let frame=0,shown=-1,callback=null,cancelled=false;
  function paint(t){
   if(!pixels||video.readyState<2)return;
   const n=Math.max(0,Math.min(frames-1,Math.round(t*fps)));
   if(n===shown)return;
   try{
    pixels.drawImage(video,0,0,COLS,ROWS);
    const sample=pixels.getImageData(0,0,COLS,ROWS).data;
    ascii.textContent=frameToText(sample);ascii.dataset.frame=String(n+1);
    tick.textContent=String(n+1).padStart(3,'0');shown=n;
   }catch{/* Keep the prerendered character plate if decoding fails. */}
  }
  function seek(){
   if(reduced||!Number.isFinite(video.duration)||video.seeking)return;
   const target=(frame+.5)/fps;
   if(Math.abs(video.currentTime-target)>.018)video.currentTime=target;
  }
  function loaded(){if(video.readyState>=2)paint(Math.floor(video.currentTime*fps)/fps);seek();}
  function settled(){paint(Math.floor(video.currentTime*fps)/fps);seek();}
  function presented(_,meta){
   if(cancelled)return;
   paint(meta.mediaTime);
   callback=video.requestVideoFrameCallback(presented);
  }
  if(video.requestVideoFrameCallback)callback=video.requestVideoFrameCallback(presented);
  video.addEventListener('loadeddata',loaded);
  video.addEventListener('loadedmetadata',loaded);
  video.addEventListener('seeked',settled);
  loaded();
  const ctx=gsap.context(()=>{
   if(reduced)return;
   gsap.timeline({defaults:{duration:.85,ease:'power3.out'}})
    .from('.hero h1',{yPercent:10,clipPath:'inset(0 0 70% 0)'},0)
    .from('.hero-kicker,.hero-bottom',{opacity:0,y:9,stagger:.12},.14)
    .from('.hero-still pre',{clipPath:'inset(48% 0 48% 0)',opacity:.3},.22);
   gsap.to('.hero-still pre',{yPercent:5,ease:'none',scrollTrigger:{trigger:'.hero',start:'top 66px',end:'bottom top',scrub:.35}});
   gsap.to('.hero-reticle',{yPercent:42,rotate:13,ease:'none',scrollTrigger:{trigger:'.hero',start:'top 66px',end:'bottom top',scrub:.35}});
   gsap.to('.hero-grid',{yPercent:11,ease:'none',scrollTrigger:{trigger:'.hero',start:'top 66px',end:'bottom top',scrub:.28}});
   const characterPlate=(selector,fn,trigger,start,end)=>{
    const state={p:0};let previous=-1;
    const target=q(selector);
    gsap.to(state,{p:1,ease:'none',onUpdate:()=>{
      const step=Math.round(state.p*40);
      if(step!==previous){target.textContent=fn(step/40);target.dataset.step=String(step);previous=step;}
    },scrollTrigger:{trigger,start,end,scrub:.28}});
   };
   characterPlate('#ascii-light',lightPlate,'.intent-diagram','top 92%','bottom 49%');
   characterPlate('#ascii-cut',anatomyPlate,'#anatomy','top 76%','bottom 46%');
   characterPlate('#ascii-iris',irisPlate,'#aperture','top 81%','bottom 46%');
   const reel={p:0};
   gsap.timeline({scrollTrigger:{trigger:film,start:()=> 'top '+q('header').offsetHeight+'px',end:'bottom 84%',scrub:.18,invalidateOnRefresh:true}})
    .to(reel,{p:1,duration:1,ease:'none',onUpdate:()=>{
      frame=Math.round(reel.p*(frames-1));gsap.set(meter,{scaleX:reel.p});seek();
    }},0).to('.film-title',{yPercent:-3,duration:1,ease:'none'},0);
   const textures=gsap.timeline({scrollTrigger:{trigger:'.swatches',start:'top 89%',end:'bottom 43%',scrub:.32}});
   textures.to('.swatch',{'--sweep':'110%',stagger:.14,ease:'none'},0)
     .from('.swatch .ascii-diagram',{y:10,opacity:.5,stagger:.12},0)
     .from('.swatch-copy',{y:11,opacity:.6,stagger:.12,duration:.4},.19);
   gsap.from('.parts li',{x:-13,opacity:.35,stagger:.092,scrollTrigger:{trigger:'.parts',start:'top 90%'}});
   gsap.from('.note-row',{x:-14,opacity:.15,stagger:.095,scrollTrigger:{trigger:'.notes dl',start:'top 86%'}});
   gsap.from('.ascii-note',{clipPath:'inset(0 100% 0 0)',duration:.75,scrollTrigger:{trigger:'.notes dl',start:'top 90%'}});
   gsap.to('.closing-reticle',{rotate:12,scale:1.08,ease:'none',scrollTrigger:{trigger:'.closing',start:'top bottom',end:'bottom bottom',scrub:.35}});
   gsap.from('.closing-note',{y:14,opacity:.2,scrollTrigger:{trigger:'.closing-note',start:'top 92%'}});
   gsap.utils.toArray('[data-enter]').forEach(el=>gsap.from(el,{y:26,opacity:.36,clipPath:'inset(0 0 47% 0)',duration:.8,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 97%'}}));
  },root);
  return ()=>{
   cancelled=true;ctx.revert();
   if(callback!==null)video.cancelVideoFrameCallback(callback);
   video.removeEventListener('loadeddata',loaded);
   video.removeEventListener('loadedmetadata',loaded);
   video.removeEventListener('seeked',settled);
  };
 },[]);
 return null;
}
