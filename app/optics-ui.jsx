'use client';
import {useEffect,useState} from 'react';
import {motion,useScroll,useSpring,useReducedMotion} from 'motion/react';
const ease=[.2,.75,.25,1];
const chapters=[['film','The film'],['anatomy','Cutaway'],['notes','Notes']];
export function Action({href,children,variant='',download}){
 const reduce=useReducedMotion();
 return <motion.a href={href} download={download} className={'action '+variant} whileHover={reduce?undefined:{y:-2}} whileTap={reduce?undefined:{scale:.976}} transition={{duration:.22,ease}}>{children}<svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14"><path d={download?'M8 2v10m-4-4 4 4 4-4':'M4 12l8-8M5 4h7v7'} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg></motion.a>;
}
// Shared-pill navigation, independently implemented after reviewing 21st's Motion Navigation Menu.
export function Header(){
 const {scrollYProgress}=useScroll();const progress=useSpring(scrollYProgress,{stiffness:112,damping:33});
 const reduce=useReducedMotion(),[chapter,setChapter]=useState(''),[intent,setIntent]=useState('');
 useEffect(()=>{
   let observer;
   const configure=()=>{
    observer?.disconnect();
    const h=window.innerHeight;
    observer=new IntersectionObserver(entries=>{
      const current=entries.find(e=>e.isIntersecting);
      if(current){const id=current.target.id;setChapter(chapters.some(([key])=>id===key)?id:'');}
    },{rootMargin:'-'+Math.round(h*.31)+'px 0px -'+Math.round(h*.58)+'px 0px'});
    document.querySelectorAll('main section').forEach(el=>observer.observe(el));
   };
   configure();window.addEventListener('resize',configure);
   return ()=>{observer?.disconnect();window.removeEventListener('resize',configure);};
 },[]);
 return <header className="mast"><div className="wrap mast-row"><a className="brand" href="#top" aria-label="LITHIC 01, go to top"><i aria-hidden="true"/>LITHIC <sup>01</sup></a>
   <nav aria-label="Sections" onMouseLeave={()=>setIntent('')} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setIntent('');}}>
    {chapters.map(([id,label])=><a key={id} href={'#'+id} aria-current={id===chapter?'location':undefined} onMouseEnter={()=>setIntent(id)} onFocus={()=>setIntent(id)}><span>{label}</span>{(intent||chapter)===id&&<motion.i className="nav-pill" aria-hidden="true" layoutId="lithic-nav-pill" transition={reduce?{duration:0}:{type:'spring',stiffness:285,damping:31}}/>}</a>)}
   </nav>
   <a className="mast-label" href="#intent">Optical study <svg aria-hidden="true" viewBox="0 0 16 16" width="10" height="10"><path d="M4 4l8 8M5 12h7V5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none"/></svg></a></div>
   <motion.span className="reading-line" aria-hidden="true" style={{scaleX:reduce?scrollYProgress:progress}}/>
 </header>;
}
