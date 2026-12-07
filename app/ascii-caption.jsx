'use client';
import {motion,useScroll,useSpring} from 'motion/react';

const fill='============================================================';
export function ChapterSignal({tag,number}){
 return <div className="chapter-signal"><span>{'['+number+'] :: '+tag}</span><motion.span aria-hidden="true" className="terminal-rule" initial={{scaleX:.05}} whileInView={{scaleX:1}} transition={{type:'spring',stiffness:105,damping:25}} viewport={{once:true,amount:.25}}>{fill}</motion.span></div>;
}
export function PageSignal(){
 const {scrollYProgress}=useScroll();
 const progress=useSpring(scrollYProgress,{stiffness:130,damping:31});
 return <div className="page-signal" aria-hidden="true"><span>{fill}</span><motion.b style={{scaleX:progress}}>{fill}</motion.b></div>;
}
