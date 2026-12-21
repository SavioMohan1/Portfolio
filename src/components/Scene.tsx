import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTrackProgress } from '../hooks/sectionProgress';


export default function Scene({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useTrackProgress(id, ref);
  const reduced = useReducedMotion();
  return (
    <motion.section id={id} ref={ref} initial={reduced ? false : { opacity: 0.3 }} whileInView={{opacity:1}} viewport={{once:true,margin:"80px"}} transition={{duration:0.42}} className={`relative scroll-mt-16 py-16 sm:py-24 ${className}`}>
      {children}
    </motion.section>
  );
}
