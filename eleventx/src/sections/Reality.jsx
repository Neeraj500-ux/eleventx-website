import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Check, Clock, Trophy, Compass, TrendingUp } from 'lucide-react'
import { Join } from '../components/ui'

const items = [
  [Clock, 'You’re always busy, but feel stuck in your career.'],
  [Trophy, 'You deliver great events, but don’t get enough recognition.'],
  [Compass, 'You’re unsure which skills to develop next.'],
  [TrendingUp, 'You’re ready for more responsibility, but don’t know how to take the next step.'],
]

const messages = [
  'Tap the ones that sound like you',
  'That’s a common place to start.',
  'You’re not imagining it.',
  'It may be time for a change.',
  'All four. Let’s work on this together.',
]

export default function Reality() {
  const [on, setOn] = useState([])
  const reduce = useReducedMotion()
  const toggle = (i) => setOn((v) => (v.includes(i) ? v.filter((x) => x !== i) : [...v, i]))

  return (
    <section id="reality" className="relative overflow-hidden bg-gradient-to-br from-[#1b0750] to-[#4a0d67] py-12 text-white sm:py-16 lg:py-24">
      {/* drifting glow */}
      <motion.div
        aria-hidden
        animate={reduce ? {} : { x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -left-20 top-0 h-80 w-80 rounded-full bg-pink opacity-25 blur-3xl"
      />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 flex h-16 items-end gap-0.5 opacity-20 sm:h-24 sm:gap-1">
        {Array.from({ length: 48 }, (_, i) => (
          <i key={i} className={'bar flex-1 bg-gradient-to-t from-pink to-orange ' + (i > 23 ? 'hidden sm:block' : '')} style={{ height: 25 + ((i * 37) % 75) + '%', animationDelay: -(i % 9) / 6 + 's' }} />
        ))}
      </div>

      <div className="wrap relative grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <motion.div
          initial={reduce ? false : { opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left"
        >
          <h2 className="text-[clamp(1.6rem,7vw,2.6rem)] font-black leading-[1.15] lg:text-[clamp(2.2rem,3.6vw,3.2rem)] [text-wrap:balance]">
            You entered the event industry to build a career.{' '}
            <span className="bg-gradient-to-r from-pink to-orange bg-clip-text text-transparent">Not just to stay busy.</span>
          </h2>
          <p className="mt-5 inline-block rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-base font-bold text-white/90 backdrop-blur sm:text-xl">
            Working more does not automatically mean <span className="text-orange">growing more.</span>
          </p>
        </motion.div>

        <div className="mx-auto w-full min-w-0 max-w-2xl">
          <p className="mb-2 text-sm font-bold text-white/80" aria-live="polite">
            {messages[on.length]} {on.length > 0 && <span className="text-orange">({on.length} of 4)</span>}
          </p>
          <div aria-hidden className="mb-4 grid grid-cols-4 gap-1.5">
            {items.map((_, i) => (
              <span key={i} className="h-1.5 overflow-hidden rounded-full bg-white/15">
                <motion.span className="block h-full origin-left bg-gradient-to-r from-pink to-orange" initial={false} animate={{ scaleX: i < on.length ? 1 : 0 }} />
              </span>
            ))}
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
          {items.map(([Icon, text], i) => {
            const active = on.includes(i)
            return (
              <motion.div
                key={text}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
              >
                <motion.button
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggle(i)}
                  whileHover={reduce ? {} : { y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  className={'flex h-full min-h-[3.75rem] w-full items-center gap-3 rounded-2xl border p-3 text-left text-[13px] leading-snug transition-colors sm:p-4 sm:text-sm ' + (active ? 'border-orange bg-orange font-bold text-navy' : 'border-white/15 bg-white/10 hover:bg-white/20')}
                >
                  <span className={'grid h-9 w-9 shrink-0 place-items-center rounded-full ' + (active ? 'bg-navy text-white' : 'bg-white/10 text-orange')}>
                    <Icon size={17} />
                  </span>
                  <span className="flex-1">{text}</span>
                  <span className={'grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 ' + (active ? 'border-navy' : 'border-white/40')}>
                    {active && (
                      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}>
                        <Check size={14} strokeWidth={3.5} />
                      </motion.span>
                    )}
                  </span>
                </motion.button>
              </motion.div>
            )
          })}

          </div>

          <div className="mt-5 flex flex-col items-center gap-2 sm:flex-row sm:justify-center sm:gap-5 lg:justify-start">
            <div className="w-full max-w-xs sm:w-auto">
              <Join className="w-full bg-orange sm:w-auto" />
            </div>
            {on.length > 0 && (
              <button type="button" onClick={() => setOn([])} className="py-2 text-sm font-bold text-white/70 underline underline-offset-4">
                Clear selection
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}