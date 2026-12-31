import { useState } from 'react'
import { motion, useScroll, useSpring, useMotionValue, useMotionValueEvent, useReducedMotion } from 'framer-motion'
import Logo from './Logo'
import { Join } from './ui'

// the button leans a little towards the mouse
function Magnetic({ children }) {
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 12 })
  const sy = useSpring(y, { stiffness: 200, damping: 12 })

  const move = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - box.left - box.width / 2) * 0.25)
    y.set((e.clientY - box.top - box.height / 2) * 0.35)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div style={{ x: sx, y: sy }} onPointerMove={move} onPointerLeave={reset} whileTap={{ scale: 0.95 }} className="relative shrink-0 overflow-hidden whitespace-nowrap">
      {children}
      {!reduce && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 w-8 -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent"
          initial={{ left: '-40%' }}
          animate={{ left: '140%' }}
          transition={{ duration: 1, repeat: Infinity, repeatDelay: 2.5 }}
        />
      )}
    </motion.div>
  )
}

export default function Header() {
  const reduce = useReducedMotion()
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })
  const [scrolled, setScrolled] = useState(false)

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 30))

  return (
    <motion.header
      initial={reduce ? false : { y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 120, damping: 16 }}
      // -mb pulls the hero up behind the header, so there is no white strip
      className="sticky top-0 z-50 -mb-[4.5rem] h-[4.5rem] px-2 pt-2 sm:px-4"
    >
      <div
        className={
          'relative mx-auto flex h-14 items-center justify-between gap-2 overflow-hidden rounded-2xl border px-3 transition-all duration-500 sm:px-5 ' +
          (scrolled
            ? 'max-w-4xl border-white/60 bg-white/75 shadow-[0_10px_35px_rgba(76,29,149,0.18)] backdrop-blur-xl'
            : 'max-w-6xl border-transparent bg-transparent')
        }
      >
        <motion.div whileHover={reduce ? {} : { scale: 1.06, rotate: -2 }} className="shrink-0">
          <Logo />
        </motion.div>

        <div className="flex items-center gap-2 text-sm font-medium sm:gap-4">
          <span className="flex items-center gap-2 whitespace-nowrap rounded-full border border-green-500/25 bg-green-50 px-3 py-1.5 text-xs font-bold text-green-800">
            <span aria-hidden className="relative flex size-2">
              {!reduce && <span className="absolute inset-0 animate-ping rounded-full bg-green-500" />}
              <span className="relative size-2 rounded-full bg-green-500" />
            </span>
            <span>
              <span className="max-sm:hidden">Free </span>Community
            </span>
          </span>
          <Magnetic>
            <Join label="Join Free" className="bg-orange !px-3 !py-2 sm:!px-4" />
          </Magnetic>
        </div>

        {/* scroll progress, only after scrolling */}
        <motion.div
          aria-hidden
          style={{ scaleX: progress }}
          className={'absolute inset-x-0 bottom-0 h-[3px] origin-left bg-gradient-to-r from-sky via-pink to-orange ' + (scrolled ? 'opacity-100' : 'opacity-0')}
        />
      </div>
    </motion.header>
  )
}