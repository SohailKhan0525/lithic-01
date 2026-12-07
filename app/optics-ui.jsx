'use client';
import {useEffect,useRef,useState} from 'react';
import {motion,useReducedMotion} from 'motion/react';

const ease=[.2,.75,.25,1];
const chapters=[{id:'intent',label:'Light path',short:'Light'},{id:'anatomy',label:'Cutaway'},{id:'notes',label:'Field notes',short:'Notes'}];

export function Action({href,children,variant='',download}){
 const reduce=useReducedMotion();
 return <motion.a href={href} download={download} className={'action '+variant} whileHover={reduce?undefined:{y:-2}} whileTap={reduce?undefined:{scale:.976}} transition={{duration:.22,ease}}>{children}<svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14"><path d={download?'M8 2v10m-4-4 4 4 4-4':'M4 12l8-8M5 4h7v7'} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg></motion.a>;
}

export function Header(){
 const mast=useRef(null);
 const reduce=useReducedMotion();
 const [chapter,setChapter]=useState('');
 const [hovered,setHovered]=useState('');
 useEffect(()=>{
  const sections=chapters.map(({id})=>[id,document.getElementById(id)]);
  let pending=0;
  const update=()=>{
   pending=0;
   const readingEdge=(mast.current?.offsetHeight??60)+Math.min(140,window.innerHeight*.18);
   if(mast.current)mast.current.dataset.scrolled=window.scrollY>24?'true':'false';
   let current='';
   for(const [id,el] of sections)if(el&&el.getBoundingClientRect().top<=readingEdge)current=id;
   setChapter(current);
  };
  const enqueue=()=>{if(!pending)pending=requestAnimationFrame(update);};
  window.addEventListener('scroll',enqueue,{passive:true});
  window.addEventListener('resize',enqueue);
  update();
  return ()=>{
   cancelAnimationFrame(pending);
   window.removeEventListener('scroll',enqueue);
   window.removeEventListener('resize',enqueue);
  };
 },[]);
 return <header className="mast" ref={mast} data-scrolled="false">
  <div className="wrap mast-row">
   <a className="brand mast-brand" href="#top" aria-label="LITHIC 01, go to top"><i aria-hidden="true"/>LITHIC <sup>01</sup></a>
   <nav aria-label="Chapters" className="mast-tray" onPointerLeave={()=>setHovered('')}>
    {chapters.map(({id,label,short})=><a key={id} href={'#'+id} aria-label={label} aria-current={id===chapter?'location':undefined}
     onPointerEnter={e=>{if(e.pointerType==='mouse')setHovered(id);}} onClick={()=>{setChapter(id);setHovered('');}}>
      <span className={short?'nav-long':undefined}>{label}</span>{short&&<span className="nav-short" aria-hidden="true">{short}</span>}
      {(hovered||chapter)===id&&<motion.i className="nav-pill" aria-hidden="true" layoutId="lithic-nav-pill" transition={reduce?{duration:0}:{type:'spring',stiffness:275,damping:29}}/>}
    </a>)}
   </nav>
   <a className="mast-label" href="#materials">Materials <svg aria-hidden="true" viewBox="0 0 16 16" width="13" height="13"><path d="M4 12l8-8M5 4h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg></a>
  </div>
 </header>;
}
