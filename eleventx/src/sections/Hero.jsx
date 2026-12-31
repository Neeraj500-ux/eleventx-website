import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Mic, MessagesSquare, Users, ChevronLeft, Video, MoreVertical, Lock, Send, Zap, Signal, Wifi, BatteryFull, CheckCheck, IndianRupee, MessageCircle, BadgeCheck } from 'lucide-react'
import { Join } from '../components/ui'

const perks = [
  [Mic, 'Live Masterclasses', 'bg-pink'],
  [MessagesSquare, 'Live Q&A Sessions', 'bg-violet'],
  [Users, 'Like-Minded Professionals', 'bg-sky'],
]
const ticker = ['Learn', 'Connect', 'Grow', 'Live Masterclasses', 'Live Q&A', 'Free Community']
const glows = [
  ['-left-32 top-0', 'bg-violet'],
  ['left-1/3 top-1/2', 'bg-pink'],
  ['-right-24 top-10', 'bg-sky'],
]
const tags = [
  ['Live masterclasses', 'bg-violet text-white', 'left-0 top-2'],
  ['Live Q&A sessions', 'bg-orange text-navy', 'right-0 top-[25%]'],
  ['Like-minded peers', 'bg-[#5b2a68] text-white', 'left-0 bottom-3'],
]
const trust = [
  [IndianRupee, '₹0 to join', 'bg-orange'],
  [MessageCircle, 'On WhatsApp', 'bg-[#16a34a]'],
  [BadgeCheck, 'Made for event professionals', 'bg-violet'],
]
// floating reactions: emoji, horizontal position, delay
const reactions = [['👏', '8%', 0], ['💜', '86%', 1.4], ['🚀', '92%', 3], ['✨', '4%', 4.2]]

const loop = (duration, extra = {}) => ({ duration, repeat: Infinity, ease: 'easeInOut', ...extra })

function Ribbon({ className = '', reverse = false }) {
  const reduce = useReducedMotion()
  return (
    <div className={'-mx-8 overflow-hidden py-2 sm:py-3.5 ' + className}>
      <motion.div
        animate={reduce ? {} : { x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
        transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
        className="flex w-max"
      >
        {[...ticker, ...ticker, ...ticker, ...ticker].map((t, i) => (
          <span key={i} className="flex items-center gap-3 whitespace-nowrap pr-3 text-xs font-black sm:gap-7 sm:pr-7 sm:text-lg">
            {t}
            <span className="grid h-5 w-5 place-items-center rounded-full bg-[#1a1145] text-[10px] text-[#ffb800] sm:h-6 sm:w-6 sm:text-xs">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}

function Words({ text, start = 0 }) {
  const reduce = useReducedMotion()
  return text.split(' ').map((word, i) => (
    <span key={i}>
      <motion.span
        className="inline-block"
        initial={reduce ? false : { opacity: 0, y: 30, rotate: 6, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, rotate: 0, filter: 'blur(0px)' }}
        transition={{ delay: start + i * 0.08, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      >
        {word}
      </motion.span>{' '}
    </span>
  ))
}

// Marker-pen highlight that sweeps in behind a phrase
function Mark({ children, delay = 1.2 }) {
  const reduce = useReducedMotion()
  return (
    <motion.span
      initial={reduce ? false : { backgroundSize: '0% 100%' }}
      animate={{ backgroundSize: '100% 100%' }}
      transition={{ delay, duration: 0.7, ease: 'easeOut' }}
      className="rounded-md bg-gradient-to-r from-[#ffe8d6] to-[#ffe8d6] bg-no-repeat px-1.5 py-0.5 font-bold text-[#c2410c] [box-decoration-break:clone]"
    >
      {children}
    </motion.span>
  )
}

// Endless carousel, moves right to left
function TrustStrip() {
  const reduce = useReducedMotion()
  return (
    <div className="mx-auto mt-5 w-full max-w-md overflow-hidden rounded-full border border-violet/15 bg-white/80 py-2.5 shadow-[0_8px_24px_rgba(26,17,69,0.08)] backdrop-blur lg:mx-0">
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <motion.div animate={reduce ? {} : { x: ['0%', '-50%'] }} transition={{ duration: 14, repeat: Infinity, ease: 'linear' }} className="flex w-max">
          {[0, 1].map((half) => (
            <ul key={half} aria-hidden={half === 1} className="flex shrink-0">
              {trust.map(([Icon, text, color]) => (
                <li key={text} className="flex items-center gap-2 whitespace-nowrap pr-7 text-[13px] font-bold text-navy">
                  <span aria-hidden className={'grid h-6 w-6 place-items-center rounded-full text-white ' + color}>
                    <Icon size={13} strokeWidth={2.8} />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

function Tagline() {
  const reduce = useReducedMotion()
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative mb-4 inline-block max-w-full overflow-hidden rounded-full bg-violet/20 p-[2px] shadow-[0_10px_30px_rgba(124,58,237,0.18)]"
    >
      <motion.span
        aria-hidden
        style={{ x: '-50%', y: '-50%', background: 'conic-gradient(transparent 0 45%, #7c3aed 70%, #ff4f9a 86%, #ffb800 96%, transparent)' }}
        animate={reduce ? {} : { rotate: 360 }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
        className="absolute left-1/2 top-1/2 aspect-square w-[110%]"
      />
      <p className="relative flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-3.5 text-left text-[11.5px] font-bold leading-snug text-[#2a1a55] sm:pr-5 sm:text-[15px]">
        <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#2a1a55] text-white sm:h-8 sm:w-8">
          <Zap size={14} fill="currentColor" />
        </span>
        <span className="[text-wrap:balance]">Where Event Professionals Learn, Connect &amp; Grow.</span>
      </p>
    </motion.div>
  )
}

// Chat plays on a loop: each step reveals the next message
function useChatStep(reduce) {
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (reduce) return
    const id = setTimeout(() => setStep((s) => (s + 1) % 7), step === 6 ? 3500 : 1100)
    return () => clearTimeout(id)
  }, [step, reduce])
  return reduce ? 6 : step
}

const pop = {
  layout: true,
  initial: { opacity: 0, y: 16, scale: 0.9 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0 },
  transition: { type: 'spring', stiffness: 260, damping: 22 },
}
const bubble = 'w-fit rounded-2xl rounded-tl-sm bg-white px-3 py-2 text-xs shadow'

function PhoneShowcase() {
  const reduce = useReducedMotion()
  const step = useChatStep(reduce)
  const typing = step === 1 || step === 3

  // 3D tilt that follows the mouse
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 120, damping: 15 })
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 120, damping: 15 })
  const move = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const reset = () => { mx.set(0); my.set(0) }

  return (
    <div onPointerMove={move} onPointerLeave={reset} className="relative mx-auto w-full max-w-[23rem] py-4 lg:max-w-[26rem] [perspective:1100px]">
      {/* spinning orbit rings behind the phone */}
      {[['w-[92%]', 'border-violet/30', 30, 360], ['w-[72%]', 'border-orange/40', 22, -360]].map(([size, border, duration, turn]) => (
        <div key={size} aria-hidden className={`absolute left-1/2 top-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 ${size}`}>
          <motion.div animate={reduce ? {} : { rotate: turn }} transition={{ duration, repeat: Infinity, ease: 'linear' }} className={`h-full w-full rounded-full border-2 border-dashed ${border}`}>
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-orange shadow-[0_0_14px_#ff7a30]" />
          </motion.div>
        </div>
      ))}

      {!reduce && reactions.map(([emoji, left, delay]) => (
        <motion.span
          key={emoji}
          aria-hidden
          style={{ left }}
          className="pointer-events-none absolute bottom-16 z-10 text-xl sm:text-2xl"
          animate={{ y: [0, -220], opacity: [0, 1, 0], scale: [0.6, 1.2, 0.9] }}
          transition={{ duration: 4.5, delay, repeat: Infinity, repeatDelay: 1.5 }}
        >
          {emoji}
        </motion.span>
      ))}

      <motion.div style={{ rotateX, rotateY }} className="relative mx-auto w-[78%] max-w-[17rem] sm:w-[80%]">
        <motion.div
          animate={reduce ? {} : { y: [0, -10, 0] }}
          transition={loop(6)}
          className="relative rounded-[3rem] bg-gradient-to-br from-[#d8cdea] via-[#3a2a63] to-[#a893cc] p-[3px] shadow-[0_40px_70px_-15px_rgba(26,17,69,0.55)]"
        >
          <span aria-hidden className="absolute -left-[3px] top-24 h-8 w-[3px] rounded-l bg-[#6d5a94]" />
          <span aria-hidden className="absolute -left-[3px] top-36 h-14 w-[3px] rounded-l bg-[#6d5a94]" />
          <span aria-hidden className="absolute -right-[3px] top-32 h-20 w-[3px] rounded-r bg-[#6d5a94]" />

          <div className="rounded-[2.85rem] bg-[#07051a] p-[7px]">
            <div className="relative flex h-[26rem] flex-col overflow-hidden rounded-[2.45rem] bg-[#f5f1ec] text-navy sm:h-[29rem] lg:h-[27rem]">
              <div className="bg-[#1a1145] px-3 pb-3 pt-2.5 text-white">
                <div className="mb-3 flex items-center justify-between px-3 text-[11px] font-bold">
                  <span>9:41</span>
                  <span className="absolute left-1/2 top-2 h-6 w-20 -translate-x-1/2 rounded-full bg-black" />
                  <span className="flex items-center gap-1"><Signal size={11} /><Wifi size={11} /><BatteryFull size={15} /></span>
                </div>
                <div className="flex items-center gap-2">
                  <ChevronLeft size={18} />
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-xl font-black text-orange">X</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold">EleventX Community</p>
                    <p className="text-[10px] text-white/70">{typing ? 'typing…' : 'Free community'}</p>
                  </div>
                  <Video size={16} />
                  <MoreVertical size={16} />
                </div>
              </div>

              <div className="flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden bg-[radial-gradient(rgba(26,17,69,0.1)_1px,transparent_1px)] p-3 [background-size:14px_14px]">
                <p className="mx-auto mb-auto flex w-fit items-center gap-1 rounded-lg bg-white px-2 py-1.5 text-[9px] font-bold shadow-sm">
                  <Lock size={10} /> A community for event professionals
                </p>
                <AnimatePresence mode="popLayout">
                  <motion.p key="hi" {...pop} className={bubble}>Welcome to EleventX! 👋</motion.p>
                  {step >= 2 && (
                    <motion.div key="live" {...pop} className="rounded-2xl rounded-tl-sm bg-white p-2.5 shadow">
                      <div className="mb-2 flex items-center gap-2 rounded-lg bg-pink/10 p-2 text-[11px] font-bold text-pink">
                        <Mic size={13} /> Live masterclass
                        <span className="ml-auto flex h-3 items-center gap-0.5">
                          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                            <motion.i key={i} className="h-full w-0.5 rounded-full bg-pink" animate={reduce ? {} : { scaleY: [0.25, 1, 0.25] }} transition={loop(0.8, { delay: i * 0.1 })} />
                          ))}
                        </span>
                      </div>
                      <p className="text-xs">Starting soon. Join and learn with us.</p>
                    </motion.div>
                  )}
                  {typing && (
                    <motion.div key="dots" {...pop} className="flex w-fit gap-1 rounded-2xl bg-white px-3 py-3 shadow">
                      {[0, 1, 2].map((i) => (
                        <motion.i key={i} className="h-1.5 w-1.5 rounded-full bg-violet" animate={{ y: [0, -4, 0] }} transition={loop(0.6, { delay: i * 0.15 })} />
                      ))}
                    </motion.div>
                  )}
                  {step >= 4 && (
                    <motion.p key="qa" {...pop} className={bubble}>Bring your questions for the live Q&amp;A 💬</motion.p>
                  )}
                  {step >= 5 && (
                    <motion.p key="in" {...pop} className="ml-auto flex w-fit items-end gap-1.5 rounded-2xl rounded-tr-sm bg-green-100 px-3 py-2 text-xs shadow">
                      I’m in! 🙌 <CheckCheck size={13} className="text-sky" />
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <div aria-hidden className="flex items-center gap-2 bg-white px-3 pb-5 pt-2.5">
                <span className="flex-1 rounded-full bg-[#f5f1ec] px-4 py-2 text-xs text-navy/50">Message</span>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#1a1145] text-white"><Send size={15} /></span>
              </div>
              <span aria-hidden className="absolute bottom-1.5 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-black/70" />
              {/* moving glass reflection */}
              <motion.span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                initial={{ x: '-120%' }}
                animate={reduce ? {} : { x: ['-120%', '420%'] }}
                transition={loop(1.8, { repeatDelay: 4 })}
              />
            </div>
          </div>
        </motion.div>
      </motion.div>

      {tags.map(([text, color, pos], i) => (
        <motion.div
          key={text}
          initial={reduce ? false : { opacity: 0, x: i === 1 ? 40 : -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1 + i * 0.3, type: 'spring' }}
          className={'absolute z-20 ' + pos}
        >
          <motion.p
            animate={reduce ? {} : { y: [0, -7, 0], rotate: i === 1 ? [0, 2, 0] : [0, -2, 0] }}
            transition={loop(4, { delay: i * 0.7 })}
            className={'relative py-1.5 pl-3 pr-6 text-[10px] font-black shadow-xl sm:py-2.5 sm:pl-4 sm:pr-7 sm:text-sm [clip-path:polygon(9%_0,100%_0,91%_100%,0_100%)] ' + color}
          >
            {text}
            <span aria-hidden className="absolute inset-y-0 right-2 w-1.5 -skew-x-[20deg] bg-[#ffb800]" />
          </motion.p>
        </motion.div>
      ))}
    </div>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-cream text-navy">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(124,58,237,0.18)_1.5px,transparent_1.5px)] [background-size:26px_26px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      {glows.map(([pos, color], i) => (
        <motion.div
          key={pos}
          aria-hidden
          animate={reduce ? {} : { x: [0, 50, -30, 0], y: [0, -40, 30, 0], scale: [1, 1.15, 0.95, 1] }}
          transition={loop(14 + i * 3)}
          className={`pointer-events-none absolute h-64 w-64 rounded-full opacity-25 blur-3xl sm:h-96 sm:w-96 ${pos} ${color}`}
        />
      ))}

      {/* top padding leaves room for the header */}
      <div className="relative pb-2 pt-[4.75rem] lg:pt-20">
        <div className="wrap grid grid-cols-1 items-center gap-6 sm:gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-8">
          <div className="min-w-0 text-center lg:text-left">
            <Tagline />
            <h1 className="text-[clamp(1.3rem,6.6vw,3.25rem)] font-black leading-[1.18] tracking-tight lg:text-[clamp(2.1rem,3.5vw,3.25rem)]">
              <span className="block"><Words text="You’re working hard." /></span>
              <span className="block"><Words text="But is your career" start={0.3} /></span>
              <motion.span
                initial={reduce ? false : { opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65, duration: 0.6 }}
                className="relative inline-block whitespace-nowrap"
              >
                <motion.span
                  animate={reduce ? {} : { backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                  transition={loop(5)}
                  className="bg-gradient-to-r from-violet via-pink to-orange bg-[length:200%_100%] bg-clip-text text-transparent"
                >
                  actually moving forward?
                </motion.span>
                <svg aria-hidden viewBox="0 0 400 12" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full">
                  <motion.path
                    d="M4 8 C 90 2, 200 3, 396 6"
                    fill="none" stroke="#ff7a30" strokeWidth="3.5" strokeLinecap="round"
                    initial={{ pathLength: reduce ? 1 : 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 1.1, duration: 0.8 }}
                  />
                </svg>
              </motion.span>
            </h1>
            <p className="mx-auto mb-5 mt-5 max-w-xl text-[14.5px] leading-[1.8] text-navy/80 [text-wrap:pretty] sm:text-[17px] lg:mx-0">
              Build better skills and gain <Mark>career clarity</Mark> with fellow event professionals. Join our <Mark delay={1.5}>free WhatsApp community</Mark> for <Mark delay={1.8}>live masterclasses</Mark> and Q&amp;A sessions.{' '}
              <strong className="font-bold text-violet">Take the first step towards moving your career forward today.</strong>
            </p>

            <ul className="mx-auto mb-5 grid max-w-md grid-cols-3 gap-2 sm:flex sm:max-w-none sm:flex-wrap sm:justify-center lg:justify-start lg:gap-1.5">
              {perks.map(([Icon, text, color], i) => (
                <motion.li
                  key={text}
                  initial={reduce ? false : { opacity: 0, y: 20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={reduce ? {} : { y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 16, delay: i * 0.1 }}
                  className="flex flex-col items-center gap-1.5 rounded-2xl border border-violet/20 bg-gradient-to-b from-white to-violet/10 p-2 text-[10.5px] font-bold leading-tight shadow-md sm:flex-row sm:rounded-full sm:bg-none sm:bg-white sm:py-1.5 sm:pl-1.5 sm:pr-3.5 sm:text-[13px] lg:whitespace-nowrap lg:pr-3 lg:text-xs"
                >
                  <motion.span animate={reduce ? {} : { rotate: [0, -12, 12, 0] }} transition={loop(0.8, { delay: 2 + i * 0.4, repeatDelay: 3 })} className={'rounded-full p-2 text-white ' + color}>
                    <Icon size={16} />
                  </motion.span>
                  {text}
                </motion.li>
              ))}
            </ul>

            <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <motion.div className="relative w-full max-w-xs sm:w-fit" whileHover={reduce ? {} : { scale: 1.05 }} whileTap={{ scale: 0.96 }}>
                {!reduce && (
                  <motion.span aria-hidden className="absolute inset-0 rounded-full bg-orange" animate={{ scale: [1, 1.15], opacity: [0.45, 0] }} transition={{ duration: 1.6, repeat: Infinity }} />
                )}
                <Join className="relative w-full justify-center bg-orange sm:w-auto" />
              </motion.div>
              <a href="#reality" className="flex w-full max-w-xs items-center justify-center gap-2 rounded-full border border-navy/15 bg-white px-6 py-3 font-bold shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:w-auto">
                Explore the Community
                <motion.span aria-hidden animate={reduce ? {} : { y: [0, 4, 0] }} transition={loop(1.4)}>↓</motion.span>
              </a>
            </div>
            <TrustStrip />
          </div>

          <PhoneShowcase />
        </div>
      </div>

      {/* two parallel ribbons, moving in opposite directions, so no text is hidden */}
      <div aria-hidden className="relative space-y-1.5 overflow-hidden py-8 sm:space-y-2 sm:py-14">
        <Ribbon className="-rotate-2 bg-gradient-to-r from-[#ffc93c] via-[#ffa812] to-[#ffc93c] text-[#1a1145] shadow-[0_12px_28px_rgba(26,17,69,0.22)]" />
        <Ribbon reverse className="-rotate-2 bg-gradient-to-r from-[#1a1145] via-[#3b2378] to-[#1a1145] text-white shadow-[0_12px_28px_rgba(26,17,69,0.22)]" />
      </div>
    </section>
  )
}