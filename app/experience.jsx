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
  let hero=null,cut=null,heroProgress=0,cutProgress=.36,dead=false;
  import('./lens').then(({makeLens})=>{
    if(dead)return;
    hero=makeLens(q('#hero-render'));
    cut=makeLens(q('#cut-render'),true);
    hero?.set(heroProgress);
    cut?.set(cutProgress);
    if(hero)stage.dataset.renderer='webgl';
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
    cutProgress=0;
    cut?.set(cutProgress);
    const pose={x:0,y:0,p:0};
    function paintHero(){
      heroProgress=pose.p;
      hero?.set(pose.p,pose.x,pose.y);
      stage.style.setProperty('--hero-turn',(pose.p*8+pose.x*3)+'deg');
    }
    const mx=gsap.quickTo(pose,'x',{duration:.8,ease:'power3.out',onUpdate:paintHero});
    const my=gsap.quickTo(pose,'y',{duration:.8,ease:'power3.out',onUpdate:paintHero});
    const point=e=>{
      if(e.pointerType!=='mouse'&&e.pointerType!=='pen')return;
      const rect=stage.getBoundingClientRect();
      mx(2*(e.clientX-rect.left)/rect.width-1);
      my(2*(e.clientY-rect.top)/rect.height-1);
    };
    const center=()=>{mx(0);my(0);};
    stage.addEventListener('pointermove',point,{passive:true});
    stage.addEventListener('pointerleave',center);
    gsap.to(pose,{p:1,ease:'none',onUpdate:paintHero,scrollTrigger:{
      trigger:'.hero',start:'top top',end:'bottom top',scrub:.55
    }});
    // Border Beam principle: one perimeter sweep, then a quiet static border.
    gsap.timeline({delay:.35})
     .to('.hero-beam',{opacity:.9,duration:.35},0)
     .to('.hero-beam',{'--beam':'390deg',ease:'power1.inOut',duration:2.65},0)
     .to('.hero-beam',{opacity:0,duration:.6},2.13);
    gsap.timeline({defaults:{duration:1.25,ease:'power3.out'}})
     .from('.hero h1',{y:23,opacity:.4,clipPath:'inset(0 0 42% 0)'},0)
     .from('.hero-media',{y:12,opacity:.72},0)
     .from('.hero-copy p,.hero-copy .actions',{y:13,opacity:.48,stagger:.13},.24);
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
    const explode={trigger:'.cut-art',start:'top 82%',end:'bottom 34%',scrub:.45};
    gsap.fromTo('.cut-fallback [data-optic]',{x:i=>(i-1.5)*35},{x:i=>(1.5-i)*11,ease:'none',scrollTrigger:explode});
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
    return ()=>{
      stage.removeEventListener('pointermove',point);
      stage.removeEventListener('pointerleave',center);
      heroProgress=0;cutProgress=.36;
      hero?.set(0);cut?.set(cutProgress);
      stage.style.removeProperty('--hero-turn');
    };
  });
  return ()=>{
    dead=true;media.revert();hero?.dispose();cut?.dispose();hoverCleanups.forEach(fn=>fn());
  };
 },[]);
 return null;
}
