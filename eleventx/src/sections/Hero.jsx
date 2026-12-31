import { motion, useReducedMotion } from 'framer-motion'
import { Mic, MessagesSquare, Users, ChevronLeft, Video, MoreVertical, Lock, ArrowRight, Zap } from 'lucide-react'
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

function Ribbon({ className = '', reverse = false }) {
  const reduce = useReducedMotion()
  return (
    <div className={'-mx-8 overflow-hidden py-2.5 sm:py-3.5 ' + className}>
      <motion.div
        animate={reduce ? {} : { x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
        transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
        className="flex w-max"
      >
        {[...ticker, ...ticker, ...ticker, ...ticker].map((t, i) => (
          <span key={i} className="flex items-center gap-4 whitespace-nowrap pr-4 text-sm font-black sm:gap-7 sm:pr-7 sm:text-lg">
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
        initial={reduce ? false : { opacity: 0, y: 30, rotate: 6 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ delay: start + i * 0.09, type: 'spring', stiffness: 160, damping: 14 }}
      >
        {word}
      </motion.span>{' '}
    </span>
  ))
}

const tags = [
  ['Live masterclasses', 'bg-violet text-white', 'left-0 top-0'],
  ['Live Q&A sessions', 'bg-orange text-navy', 'right-0 top-[70%]'],
  ['Like-minded peers', 'bg-[#5b2a68] text-white', 'left-0 bottom-0'],
]

// Screenshot style: white pill, moving gradient border, dark icon circle
function Tagline() {
  const reduce = useReducedMotion()
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 140, damping: 16 }}
      className="relative mb-5 inline-block max-w-full overflow-hidden rounded-full bg-violet/20 p-[2px] shadow-[0_10px_30px_rgba(124,58,237,0.18)]"
    >
      <motion.span
        aria-hidden
        style={{
          x: '-50%',
          y: '-50%',
          background: 'conic-gradient(from 0deg, transparent 0 45%, #7c3aed 70%, #ff4f9a 86%, #ffb800 96%, transparent 100%)',
        }}
        animate={reduce ? {} : { rotate: 360 }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
        className="absolute left-1/2 top-1/2 aspect-square w-[110%]"
      />
      <p className="relative flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-3.5 text-left text-[11.5px] min-[400px]:text-xs font-bold leading-snug text-[#2a1a55] sm:gap-2.5 sm:pr-5 sm:text-[15px]">
        <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#2a1a55] text-white sm:h-8 sm:w-8">
          <Zap size={14} fill="currentColor" />
        </span>
        <span className="[text-wrap:balance]">Where Event Professionals Learn, Connect &amp; Grow.</span>
      </p>
    </motion.div>
  )
}

function PhoneShowcase() {
  const reduce = useReducedMotion()
  const appear = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 14, scale: 0.95 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { delay, type: 'spring', stiffness: 180, damping: 18 },
  })

  return (
    <div className="relative mx-auto w-full max-w-[24rem] py-6">
      <motion.div
        animate={reduce ? {} : { y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative mx-auto w-[82%] max-w-[18rem] rounded-[2.8rem] bg-gradient-to-b from-[#b9a7d6] via-[#3a2a63] to-[#9b86c4] p-[3px] shadow-[0_25px_60px_rgba(26,17,69,0.35)]"
      >
        <div className="rounded-[2.65rem] bg-[#0c0826] p-2">
          <div className="flex h-[27rem] flex-col overflow-hidden rounded-[2.2rem] bg-[#f5f1ec] text-navy">
            <div className="bg-[#1a1145] px-3 pb-3 pt-2 text-white">
              <div className="mb-3 flex items-center justify-between px-2 text-[11px] font-bold">
                <span>9:41</span>
                <span className="h-6 w-20 rounded-full bg-black" />
                <span className="h-2.5 w-5 rounded-sm border border-white bg-white/80" />
              </div>
              <div className="flex items-center gap-2">
                <ChevronLeft size={18} />
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-xl font-black text-orange">X</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold">EleventX Community</p>
                  <p className="text-[10px] text-pink">typing…</p>
                </div>
                <Video size={16} />
                <MoreVertical size={16} />
              </div>
            </div>

            <div className="flex-1 space-y-2 bg-[radial-gradient(rgba(26,17,69,0.1)_1px,transparent_1px)] p-3 [background-size:14px_14px]">
              <motion.p {...appear(0.3)} className="mx-auto flex w-fit items-center gap-1 rounded-lg bg-white px-2 py-1.5 text-[9px] font-bold shadow-sm">
                <Lock size={10} /> A community for event professionals
              </motion.p>
              <motion.p {...appear(0.9)} className="w-fit rounded-2xl rounded-tl-sm bg-white px-3 py-2 text-xs shadow">
                Welcome to EleventX! 👋
              </motion.p>
              <motion.div {...appear(1.6)} className="rounded-2xl rounded-tl-sm bg-white p-2.5 shadow">
                <div className="mb-2 flex items-center gap-2 rounded-lg bg-pink/10 p-2 text-[11px] font-bold text-pink">
                  <Mic size={13} /> Live masterclass
                  <span className="ml-auto flex h-3 items-center gap-0.5">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <motion.i
                        key={i}
                        className="h-full w-0.5 rounded-full bg-pink"
                        animate={reduce ? {} : { scaleY: [0.3, 1, 0.3] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.12 }}
                      />
                    ))}
                  </span>
                </div>
                <p className="text-xs">Starting soon. Join and learn with us.</p>
              </motion.div>
              <motion.p {...appear(2.4)} className="ml-auto w-fit rounded-2xl rounded-tr-sm bg-green-100 px-3 py-2 text-xs shadow">
                I’m in! 🙌
              </motion.p>
            </div>

            <div aria-hidden className="flex items-center gap-2 bg-white p-3">
              <span className="flex-1 rounded-full bg-[#f5f1ec] px-4 py-2 text-xs text-navy/50">Message</span>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#1a1145] text-white"><ArrowRight size={16} /></span>
            </div>
          </div>
        </div>
      </motion.div>

      {tags.map(([text, color, pos], i) => (
        <motion.div
          key={text}
          initial={reduce ? false : { opacity: 0, x: i === 1 ? 60 : -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1 + i * 0.3, type: 'spring' }}
          className={'absolute ' + pos}
        >
          <motion.p
            animate={reduce ? {} : { y: [0, -7, 0] }}
            transition={{ duration: 4, delay: i * 0.7, repeat: Infinity, ease: 'easeInOut' }}
            className={'relative py-2 pl-4 pr-7 text-[11px] font-black shadow-xl sm:py-2.5 sm:text-sm [clip-path:polygon(9%_0,100%_0,91%_100%,0_100%)] ' + color}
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
      {/* background: dot grid and soft drifting glows */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(124,58,237,0.18)_1.5px,transparent_1.5px)] [background-size:26px_26px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      {glows.map(([pos, color], i) => (
        <motion.div
          key={pos}
          aria-hidden
          animate={reduce ? {} : { x: [0, 50, -30, 0], y: [0, -40, 30, 0], scale: [1, 1.15, 0.95, 1] }}
          transition={{ duration: 14 + i * 3, repeat: Infinity, ease: 'easeInOut' }}
          className={`pointer-events-none absolute h-64 w-64 rounded-full opacity-25 blur-3xl sm:h-96 sm:w-96 ${pos} ${color}`}
        />
      ))}

      {/* top padding leaves room for the header that sits over the hero */}
      <div className="relative pb-6 pt-[4.5rem] lg:pb-8 lg:pt-20">
      <div className="wrap grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-10">
        <div className="min-w-0 text-center lg:text-left">
          <Tagline />
          <h1 className="text-[clamp(1.85rem,8vw,3rem)] font-black leading-[1.1] lg:text-[clamp(2.4rem,4.3vw,3.4rem)]">
            <Words text="You’re working hard." />
            <span className="mt-2 block text-[0.8em] text-violet [text-wrap:balance]">
              <Words text="But is your career actually moving forward?" start={0.35} />
            </span>
          </h1>
          <motion.div
            aria-hidden
            initial={{ scaleX: reduce ? 1 : 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 0.9 }}
            className="mx-auto mt-4 h-1.5 w-32 origin-left rounded-full bg-gradient-to-r from-violet via-pink to-orange sm:w-48 lg:mx-0"
          />
          <p className="mx-auto my-5 max-w-lg text-base text-navy/80 sm:text-lg lg:mx-0">
            Build better skills. Gain career clarity. Grow with fellow event professionals.
          </p>

          <ul className="mx-auto mb-7 flex max-w-xs flex-col gap-2.5 sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center sm:gap-2 lg:justify-start">
            {perks.map(([Icon, text, color]) => (
              <motion.li
                key={text}
                initial={reduce ? false : { opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={reduce ? {} : { y: -4 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                className="flex items-center gap-2 whitespace-nowrap rounded-full border border-violet/10 bg-white py-1.5 pl-1.5 pr-3.5 text-[13px] font-bold shadow-md"
              >
                <span className={'rounded-full p-2 text-white ' + color}><Icon size={16} /></span>
                {text}
              </motion.li>
            ))}
          </ul>

          <motion.div
            className="mx-auto w-full max-w-xs sm:w-fit lg:mx-0"
            animate={reduce ? {} : { scale: [1, 1.05, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 1 }}
            whileTap={{ scale: 0.96 }}
          >
            <Join className="w-full bg-orange sm:w-auto" />
          </motion.div>
          <p className="mt-3 text-sm text-navy/70">₹0 · Free WhatsApp Community</p>
          <a href="#reality" className="mt-1 inline-block py-2 font-bold underline underline-offset-4">Explore the Community ↓</a>
        </div>

        <PhoneShowcase />
      </div>
      </div>

      {/* crossed ribbons: violet behind, yellow in front */}
      <div aria-hidden className="relative py-8 sm:py-12">
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2">
          <Ribbon reverse className="rotate-2 bg-[#2a1a55] text-white/70" />
        </div>
        <Ribbon className="relative -rotate-[1.5deg] border-y-2 border-white/70 bg-gradient-to-r from-[#ffc93c] via-[#ffa812] to-[#ffc93c] text-[#1a1145] shadow-[0_12px_28px_rgba(26,17,69,0.25)]" />
      </div>
    </section>
  )
}