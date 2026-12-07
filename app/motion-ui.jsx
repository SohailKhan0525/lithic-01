'use client';
import {useEffect,useState} from 'react';
import {motion,useScroll,useSpring} from 'motion/react';

const spring={type:'spring',stiffness:310,damping:24};
const chapters=[['film','The film'],['anatomy','Anatomy'],['notes','Field notes']];

export function SectionIndex({number,children}){
 return <div className="section-index"><span>{number}</span><span>{children}</span>
   <motion.i className="index-scan" aria-hidden="true" initial={{scaleX:0}} whileInView={{scaleX:1}} viewport={{once:true,amount:.7}} transition={{duration:.65,ease:[.22,1,.36,1]}}/>
 </div>;
}

export function MotionLink({children,className,href,download}){
 return <motion.a className={className} href={href} download={download} whileHover="hover" whileFocus="hover" whileTap={{scale:.97}}><span className="cta-text">{children}</span><motion.span className="cta-arrow" aria-hidden="true" variants={{hover:{y:3}}} transition={spring}>↓</motion.span></motion.a>;
}

export function SiteHeader(){
 const {scrollYProgress}=useScroll();
 const travel=useSpring(scrollYProgress,{stiffness:135,damping:32,restDelta:.0005});
 const [current,setCurrent]=useState('');
 useEffect(()=>{
   const io=new IntersectionObserver(entries=>entries.forEach(e=>{
     if(e.isIntersecting)setCurrent(chapters.some(([id])=>id===e.target.id)?e.target.id:'');
   }),{rootMargin:'-36% 0px -54% 0px'});
   document.querySelectorAll('main section').forEach(el=>io.observe(el));
   return ()=>io.disconnect();
 },[]);
 return <header className="site-header">
  <a className="word" href="#top" aria-label="Lithic, top"><motion.span className="mark" whileHover={{rotate:90}} transition={spring}/>LITHIC<span className="registered">01</span></a>
  <nav aria-label="On this page">{chapters.map(([id,label])=><motion.a key={id} href={'#'+id} aria-current={current===id?'location':undefined} whileHover={{y:-2}} whileTap={{scale:.96}} transition={spring}>
    {label}{current===id&&<motion.i layoutId="active-chapter" className="active-chapter" aria-hidden="true" transition={spring}/>}
  </motion.a>)}</nav><span className="head-index">OPTICAL STUDY / 001</span>
  <motion.i className="nav-progress" aria-hidden="true" style={{scaleX:travel}}/>
 </header>;
}

export function HeroIndicator(){
 return <motion.i className="hero-signal" aria-hidden="true" initial={{scale:1}} animate={{scale:[1,1.65,1,1.35,1]}} transition={{duration:1.5,delay:.4,ease:'easeInOut'}}/>;
}

export function SiteFooter(){
 return <footer><a className="word" href="#top"><span className="mark"/>LITHIC<span className="registered">01</span></a><span>INDEPENDENT DESIGN STUDY</span><motion.a href="#top" whileHover={{y:-3}} whileTap={{scale:.96}} transition={spring}>BACK TO TOP ↑</motion.a></footer>;
}
