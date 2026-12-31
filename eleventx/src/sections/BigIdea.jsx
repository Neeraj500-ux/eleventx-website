import { motion, useReducedMotion } from 'framer-motion'
import { GraduationCap, MessageCircleQuestion, Compass } from 'lucide-react'
import a from '../assets/images/team.jpg'
import b from '../assets/images/mentoring.jpg'
import { Join } from '../components/ui'

const pillars = [
  [GraduationCap, 'Learn', 'Learn from experienced professionals.', 'bg-pink'],
  [MessageCircleQuestion, 'Ask', 'Ask questions you normally hesitate to ask.', 'bg-violet'],
  [Compass, 'Grow', 'Gain clarity about your next career move and build confidence in the value you bring.', 'bg-orange'],
]

const chips = [
  ['Let’s Figure It Out Together', 'left-0 bottom-4 bg-pink'],
  ['Learn From Experience', 'right-0 -top-3 bg-violet'],
]

export default function BigIdea() {
  const reduce = useReducedMotion()
  const rise = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.6, delay },
  })

  return (
    <section className="relative overflow-hidden bg-cream py-14 text-navy sm:py-20">
      <div aria-hidden className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-violet opacity-20 blur-3xl" />

      <div className="wrap relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="mx-auto max-w-xl lg:mx-0">
          <motion.h2 {...rise()} className="text-center text-[clamp(1.7rem,7vw,2.75rem)] font-black leading-[1.15] [text-wrap:balance] lg:text-left">
            What if you didn’t have to figure out your career{' '}
            <span className="relative inline-block text-violet">
              alone?
              <svg aria-hidden viewBox="0 0 120 12" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full">
                <motion.path
                  d="M3 8 C 35 2, 75 3, 117 6"
                  fill="none" stroke="#ff7a30" strokeWidth="4" strokeLinecap="round"
                  initial={{ pathLength: reduce ? 1 : 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                />
              </svg>
            </span>
          </motion.h2>

          <ul className="mt-8 space-y-3">
            {pillars.map(([Icon, title, text, color], i) => (
              <motion.li key={title} {...rise(i * 0.12)} className="flex items-start gap-4 rounded-2xl border border-violet/10 bg-white p-4 shadow-[0_8px_24px_rgba(26,17,69,0.07)]">
                <span aria-hidden className={'grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white ' + color}>
                  <Icon size={21} />
                </span>
                <div>
                  <h3 className="font-black">{title}</h3>
                  <p className="text-sm leading-relaxed text-navy/75 sm:text-base">{text}</p>
                </div>
              </motion.li>
            ))}
          </ul>

          <motion.div {...rise()} className="mt-6 text-center lg:text-left">
            <p className="font-bold">All within a community that understands what working in events actually feels like.</p>
            <p className="mt-2 font-display text-3xl text-violet">That’s Elevent X.</p>
            <div className="mx-auto mt-5 max-w-xs lg:mx-0">
              <Join className="w-full bg-orange sm:w-auto" />
            </div>
          </motion.div>
        </div>

        <div className="relative mx-auto w-full max-w-lg pb-14 sm:pb-20">
          <motion.div {...rise()} className="w-[92%] overflow-hidden rounded-[2rem] shadow-[0_25px_50px_rgba(26,17,69,0.2)]">
            <img src={a} loading="lazy" alt="Event team planning together" className="aspect-[4/5] w-full object-cover sm:aspect-[5/6]" />
          </motion.div>
          <motion.div {...rise(0.25)} className="absolute bottom-0 right-0 w-[55%] overflow-hidden rounded-3xl border-4 border-white shadow-2xl sm:border-[6px]">
            <img src={b} loading="lazy" alt="Professionals in a mentoring discussion" className="aspect-[4/3] w-full object-cover" />
          </motion.div>

          {chips.map(([text, pos], i) => (
            <motion.span
              key={text}
              animate={reduce ? {} : { y: [0, -7, 0] }}
              transition={{ repeat: Infinity, duration: 4, delay: i * 0.8 }}
              className={'absolute rounded-full px-3 py-2 text-[11px] font-bold text-white shadow-lg sm:px-4 sm:text-sm ' + pos}
            >
              {text}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}