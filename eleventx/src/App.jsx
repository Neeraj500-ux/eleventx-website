import {useEffect} from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {MotionConfig} from 'framer-motion'
import Header from './components/Header'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import Reality from './sections/Reality'
import BigIdea from './sections/BigIdea'
import About from './sections/About'
import Inside from './sections/Inside'
import Founder from './sections/Founder'
import Pillars from './sections/Pillars'
import ForYou from './sections/ForYou'
import Promise from './sections/Promise'
import Future from './sections/Future'
import Faq from './sections/Faq'
import FinalCta from './sections/FinalCta'
gsap.registerPlugin(ScrollTrigger)
export default function App(){
 useEffect(()=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const l=new Lenis({anchors:true}),tick=t=>l.raf(t*1000)
  l.on('scroll',ScrollTrigger.update);gsap.ticker.add(tick)
  const ctx=gsap.context(()=>gsap.utils.toArray('.slash').forEach(e=>gsap.to(e,{yPercent:-25,ease:'none',scrollTrigger:{trigger:e.parentElement,scrub:true}})))
  return()=>{ctx.revert();gsap.ticker.remove(tick);l.destroy()}
 },[])
 return <MotionConfig reducedMotion="user"><Header/><main><Hero/><Reality/><BigIdea/><About/><Inside/><Founder/><Pillars/><ForYou/><Promise/><Future/><Faq/><FinalCta/></main><Footer/></MotionConfig>}
