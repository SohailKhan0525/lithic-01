'use client';
import {useEffect} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export default function Experience(){
 useEffect(()=>{
  const q=s=>document.querySelector(s);
  const stage=q('.hero-media');
  const media=gsap.matchMedia();
  const hoverCleanups=[];
  const visibility=new IntersectionObserver(([entry])=>{stage.dataset.active=entry.isIntersecting?'true':'false';});
  visibility.observe(stage);
  // Card Spotlight principle: a local, pointer-tracked wash instead of an animated canvas.
  if(matchMedia('(hover:hover) and (pointer:fine)').matches){
   document.querySelectorAll('.mini-card,.part,.material-card').forEach(card=>{
    const follow=e=>{const box=card.getBoundingClientRect();card.style.setProperty('--spot-x',e.clientX-box.left+'px');card.style.setProperty('--spot-y',e.clientY-box.top+'px');};
    card.addEventListener('pointermove',follow);
    hoverCleanups.push(()=>card.removeEventListener('pointermove',follow));
   });
  }
  media.add('(prefers-reduced-motion: no-preference)',()=>{
    const lines=gsap.utils.toArray('.ray-line');
    gsap.timeline({defaults:{ease:'power3.out'}})
      .from('.hero-copy,.hero-description',{y:16,opacity:.58,filter:'blur(6px)',duration:1.1,stagger:.12},0)
      .from(stage,{y:22,opacity:.72,filter:'blur(7px)',duration:1.36},.06)
      .from(lines,{strokeDasharray:1,strokeDashoffset:1,duration:1.2,stagger:{each:.075,from:'center'}},.32)
      .from('.focus-target',{opacity:.16,duration:.9},.78);
    gsap.timeline({scrollTrigger:{trigger:stage,start:'top 68%',end:'bottom 22%',scrub:.72},defaults:{ease:'none'}})
      .to('.aperture-upper',{y:26},0).to('.aperture-lower',{y:-26},0)
      .to('.focus-target',{scale:1.5,svgOrigin:'755 235'},0)
      .to('.ray-line',{opacity:i=>i<=1||i>=5 ? .16 : 1},0)
      .to('.ray-packet',{opacity:i=>i<=1||i>=5 ? .10 : .95},0);
    gsap.utils.toArray('[data-reveal]').forEach(el=>{
      gsap.from(el,{y:22,opacity:.45,filter:'blur(5px)',duration:1.1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 91%',once:true}});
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
    const explode={trigger:'.cut-art',start:'top 82%',end:'bottom 34%',scrub:.45};
    gsap.fromTo('.cut-fallback [data-optic]',{x:i=>(1.5-i)*52},{x:i=>(i-1.5)*14,ease:'none',scrollTrigger:explode});
    const cutStep=q('#cut-step');
    const cutMeter=gsap.quickSetter('.cut-progress i','scaleX');
    ScrollTrigger.create({...explode,onUpdate:self=>{
      const cutProgress=self.progress;cutMeter(cutProgress);
      const state=cutProgress<.12?'Assembled':cutProgress<.88?'Separating':'Exploded';
      if(cutStep.textContent!==state)cutStep.textContent=state;
    }});
    gsap.to('.blade',{rotate:39,svgOrigin:'180 180',ease:'none',scrollTrigger:{trigger:'.iris-panel',start:'top 88%',end:'bottom 39%',scrub:.57}});
    gsap.to('.swatch',{'--sweep':'110%',stagger:.16,ease:'none',scrollTrigger:{trigger:'.material-viewport',start:'top 91%',end:'bottom 42%',scrub:.58}});
    gsap.from('.spec div',{y:10,opacity:.5,duration:.85,stagger:.10,ease:'power2.out',scrollTrigger:{trigger:'.spec',start:'top 88%',once:true}});
    gsap.to('.closing-glow',{xPercent:-20,yPercent:-10,ease:'none',scrollTrigger:{trigger:'.closing',start:'top bottom',end:'bottom bottom',scrub:.75}});
  });
  return ()=>{
    media.revert();visibility.disconnect();hoverCleanups.forEach(fn=>fn());
  };
 },[]);
 return null;
}
