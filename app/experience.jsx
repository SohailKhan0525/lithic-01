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
   function reveal(node,progress){
     const source=node.dataset.source??node.textContent;
     node.dataset.source=source;
     const edge=Math.round(progress*100);
     node.textContent=Array.from(source,(char,i)=>{
       if(char===' '||char==='\n')return char;
       const threshold=(Math.imul(i+17,2654435761)>>>0)%100;
       return edge>threshold?char:(edge+12>threshold?'.':' ');
     }).join('');
     node.dataset.reveal=String(edge);
   }
   const hero=q('#ascii-hero'),title=q('h1 [data-type-plate]');
   const boot={p:0};hero.dataset.source=hero.textContent;title.dataset.source=title.textContent;
   reveal(hero,0);reveal(title,0);
   gsap.to(boot,{p:1,duration:1.11,ease:'power2.out',onUpdate:()=>{reveal(hero,boot.p);reveal(title,Math.min(1,boot.p*1.26));}});
   gsap.to('.hero .art-surface pre',{yPercent:6,ease:'none',scrollTrigger:{trigger:'.hero',start:'top 62px',end:'bottom top',scrub:.3}});
   const characterPlate=(selector,fn,trigger,start,end)=>{
    const state={p:0};let previous=-1;
    const target=q(selector);
    gsap.to(state,{p:1,ease:'none',onUpdate:()=>{
      const step=Math.round(state.p*40);
      if(step!==previous){target.textContent=fn(step/40);target.dataset.step=String(step);previous=step;}
    },scrollTrigger:{trigger,start,end,scrub:.28}});
   };
   characterPlate('#ascii-light',lightPlate,'#intent','top 89%','bottom 49%');
   characterPlate('#ascii-cut',anatomyPlate,'#anatomy','top 78%','bottom 46%');
   characterPlate('#ascii-iris',irisPlate,'#aperture','top 82%','bottom 40%');
   characterPlate('#ascii-end',p=>irisPlate(.5+.5*p),'#sheet','top 88%','bottom bottom');
   const reel={p:0};
   gsap.timeline({scrollTrigger:{trigger:film,start:()=> 'top '+q('header').offsetHeight+'px',end:'bottom 84%',scrub:.18,invalidateOnRefresh:true}})
    .to(reel,{p:1,duration:1,ease:'none',onUpdate:()=>{
      frame=Math.round(reel.p*(frames-1));gsap.set(meter,{scaleX:reel.p});seek();
    }},0);
   gsap.utils.toArray('h2 [data-type-plate], .texture .ascii-art').forEach(node=>{
    const state={p:0};node.dataset.source=node.textContent;
    gsap.to(state,{p:1,duration:.75,ease:'power2.out',onStart:()=>reveal(node,0),onUpdate:()=>reveal(node,state.p),scrollTrigger:{trigger:node,start:'top 89%',once:true}});
   });
   gsap.from('.note-row',{x:-9,opacity:.2,stagger:.095,scrollTrigger:{trigger:'.spec-grid',start:'top 88%'}});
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
