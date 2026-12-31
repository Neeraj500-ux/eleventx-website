import {motion} from 'framer-motion'
import {ArrowUpRight} from 'lucide-react'
import {SITE} from '../config/site'
export const Join=({label='Join Elevent X Free',className='bg-orange text-navy'})=><motion.a whileHover={{y:-3}} whileTap={{scale:.96}} href={SITE.joinUrl} target="_blank" rel="noreferrer" className={'cut inline-flex items-center justify-center gap-2 px-6 py-3 font-bold '+className}>{label}<ArrowUpRight size={18}/></motion.a>
export const Reveal=({children,delay=0,x=0,className})=><motion.div className={className} initial={{opacity:0,x,y:x?0:20}} whileInView={{opacity:1,x:0,y:0}} viewport={{once:true}} transition={{delay,duration:.5}}>{children}</motion.div>
