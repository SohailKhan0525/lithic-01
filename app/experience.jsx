'use client';
import {useEffect} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export default function Experience(){
 useEffect(()=>{
  const q=s=>document.querySelector(s);
  const video=q('#film-video'),tick=q('#film-tick'),meter=q('#film-meter'),film=q('#film');
  const media=gsap.matchMedia();
  const hoverCleanups=[];
  let frame=0,last=-1,callback=null,cut=null,cutProgress=.36,dead=false;
  const maxFrame=239,fps=24;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduced)cutProgress=0;
  function stamp(t){
    const next=Math.min(maxFrame,Math.max(0,Math.round(t*fps)));
    if(next!==last){last=next;tick.textContent=String(next+1).padStart(3,'0');}
  }
  function seek(){
    if(reduced||!Number.isFinite(video.duration)||video.seeking)return;
    const target=(frame+.5)/fps;
    if(Math.abs(video.currentTime-target)>.017)video.currentTime=target;
  }
  function loaded(){if(video.readyState>=2)stamp(Math.floor(video.currentTime*fps)/fps);seek();}
  function settled(){if(!video.requestVideoFrameCallback)stamp(Math.floor(video.currentTime*fps)/fps);seek();}
  function presented(_,metadata){
    if(dead)return;stamp(metadata.mediaTime);callback=video.requestVideoFrameCallback(presented);
  }
  if(video.requestVideoFrameCallback)callback=video.requestVideoFrameCallback(presented);
  video.addEventListener('loadeddata',loaded);
  video.addEventListener('loadedmetadata',loaded);
  video.addEventListener('seeked',settled);
  loaded();
  import('./lens').then(({makeLens})=>{
   if(dead)return;
   cut=makeLens(q('#cut-render'),true);
   cut?.set(cutProgress);
  }).catch(()=>{});
  // Card Spotlight principle: a local, pointer-tracked wash instead of an animated canvas.
  if(matchMedia('(hover:hover) and (pointer:fine)').matches){
   document.querySelectorAll('.mini-card,.part,.material-card').forEach(card=>{
    const follow=e=>{const box=card.getBoundingClientRect();card.style.setProperty('--spot-x',e.clientX-box.left+'px');card.style.setProperty('--spot-y',e.clientY-box.top+'px');};
    card.addEventListener('pointermove',follow);
    hoverCleanups.push(()=>card.removeEventListener('pointermove',follow));
   });
  }
  media.add('(prefers-reduced-motion: no-preference)',()=>{
    // Border Beam principle: one perimeter sweep, then a quiet static border.
    gsap.timeline({delay:.35})
     .to('.hero-beam',{opacity:.9,duration:.35},0)
     .to('.hero-beam',{'--beam':'390deg',ease:'power1.inOut',duration:2.65},0)
     .to('.hero-beam',{opacity:0,duration:.6},2.13);
    gsap.timeline({defaults:{duration:1.25,ease:'power3.out'}})
     .from('.hero h1',{y:23,opacity:.4,clipPath:'inset(0 0 42% 0)'},0)
     .from('.hero-media img',{scale:1.045,opacity:.68},0)
     .from('.hero-copy p,.hero-copy .actions',{y:13,opacity:.48,stagger:.13},.24);
    gsap.to('.hero-media img',{scale:1.085,yPercent:3,ease:'none',scrollTrigger:{trigger:'.hero',start:'top 65px',end:'bottom top',scrub:.6}});
    gsap.utils.toArray('[data-reveal]').forEach(el=>{
      gsap.from(el,{y:25,opacity:.5,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 91%',once:true}});
    });
    const revealCards=(scope,entry)=>{
      const cards=gsap.utils.toArray(scope);
      if(!cards.length)return;
      gsap.from(cards,{...entry,opacity:.46,stagger:.14,duration:1.12,ease:'power3.out',scrollTrigger:{trigger:cards[0].parentElement,start:'top 89%',once:true}});
    };
    revealCards('.intents [data-card]',{y:26});
    revealCards('.part-grid [data-card]',{y:22});
    revealCards('.material-rail [data-card]',{x:23});
    revealCards('.notes .spec',{y:22});
    const reel={p:0};
    gsap.to(reel,{p:1,ease:'none',onUpdate:()=>{
      frame=Math.round(reel.p*maxFrame);gsap.set(meter,{scaleX:reel.p});seek();
    },scrollTrigger:{trigger:film,start:()=> 'top '+q('header').offsetHeight+'px',end:'bottom 79%',scrub:.31,invalidateOnRefresh:true}});
    const explode={trigger:'.cut-art',start:'top 82%',end:'bottom 34%',scrub:.45};
    gsap.fromTo('.cut-fallback i',{x:i=>(1.5-i)*31,scaleX:.76},{x:i=>(i-1.5)*28,scaleX:1,ease:'none',scrollTrigger:explode});
    const cutStep=q('#cut-step');
    const cutMeter=gsap.quickSetter('.cut-progress i','scaleX');
    ScrollTrigger.create({...explode,onUpdate:self=>{
      cutProgress=self.progress;cut?.set(cutProgress);cutMeter(cutProgress);
      const state=cutProgress<.12?'Assembled':cutProgress<.88?'Separating':'Exploded';
      if(cutStep.textContent!==state)cutStep.textContent=state;
    }});
    gsap.to('.blade',{rotate:39,svgOrigin:'180 180',ease:'none',scrollTrigger:{trigger:'.iris-panel',start:'top 88%',end:'bottom 39%',scrub:.57}});
    gsap.to('.swatch',{'--sweep':'110%',stagger:.16,ease:'none',scrollTrigger:{trigger:'.material-viewport',start:'top 91%',end:'bottom 42%',scrub:.58}});
    gsap.from('.spec div',{y:10,opacity:.5,duration:.85,stagger:.10,ease:'power2.out',scrollTrigger:{trigger:'.spec',start:'top 88%',once:true}});
    gsap.to('.closing-glow',{xPercent:-20,yPercent:-10,ease:'none',scrollTrigger:{trigger:'.closing',start:'top bottom',end:'bottom bottom',scrub:.75}});
  });
  return ()=>{
    dead=true;media.revert();cut?.dispose();hoverCleanups.forEach(fn=>fn());
    if(callback!==null)video.cancelVideoFrameCallback(callback);
    video.removeEventListener('loadeddata',loaded);
    video.removeEventListener('loadedmetadata',loaded);
    video.removeEventListener('seeked',settled);
  };
 },[]);
 return null;
}
