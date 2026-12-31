import { useEffect, useRef, useState } from 'react'
import { Mic, MessagesSquare, Users, TrendingUp, Wrench, MessageCircle, Eye, Crown, Scale, Zap, CalendarCheck } from 'lucide-react'

const cards = [
  [Mic, 'Live Masterclasses', 'Practical learning sessions focused on real career and workplace challenges. Ideas you can actually apply at work.', 'wave'],
  [MessagesSquare, 'Live Q&A Sessions', 'Ask career questions, discuss workplace challenges and get clarity about your next move.', 'typing'],
  [Users, 'Like-Minded Event Professionals', 'Connect with people who understand the pressures, challenges and opportunities of building a career in events.', 'people'],
]

const topics = ['Career Growth & Planning', 'Skill Development', 'Effective Communication', 'Visibility & Recognition', 'Leadership', 'Decision-Making', 'Energy Management', 'Event Execution & Management']
// Same order as topics.
const icons = [TrendingUp, Wrench, MessageCircle, Eye, Crown, Scale, Zap, CalendarCheck]
const rows = [topics.slice(0, 4), topics.slice(4)]

const css = `
.in-up { opacity: 0; transform: translateY(32px); transition: opacity .7s ease, transform .7s cubic-bezier(.2,.8,.2,1); }
.in-show .in-up { opacity: 1; transform: none; }
.in-wave { animation: in-wave .9s ease-in-out infinite alternate; }
.in-dot { animation: in-dot 1.2s ease-in-out infinite; }
.in-ring { animation: in-ring 2.4s ease-out infinite; }
.in-track { display: flex; width: max-content; animation: in-scroll 36s linear infinite; }
.in-rev { animation-direction: reverse; }
.in-row:hover .in-track, .in-paused .in-track { animation-play-state: paused; }
.in-aurora { position: absolute; border-radius: 9999px; filter: blur(80px); opacity: .35; pointer-events: none; animation: in-aurora 12s ease-in-out infinite alternate; }
.in-shine { background: linear-gradient(100deg, #ff9f43 30%, #fff 50%, #ff9f43 70%); background-size: 250% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; animation: in-shine 4s linear infinite; }
.in-spin { position: absolute; inset: -60%; background: conic-gradient(transparent 0 65%, #ff9f43 82%, #fff 88%, transparent 100%); animation: in-spin 6s linear infinite; }
.in-glow { position: absolute; inset: 0; opacity: 0; pointer-events: none; transition: opacity .4s; background: radial-gradient(260px circle at var(--x, 50%) var(--y, 0%), rgba(255,255,255,.18), transparent 70%); }
.in-card:hover .in-glow { opacity: 1; }
.in-icon { animation: in-float 3.5s ease-in-out infinite; }
.in-row { -webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); }
@keyframes in-aurora { to { transform: translate(60px, 50px) scale(1.35); } }
@keyframes in-shine { from { background-position: 100% 0; } to { background-position: -150% 0; } }
@keyframes in-spin { to { transform: rotate(360deg); } }
@keyframes in-float { 50% { transform: translateY(-6px) rotate(5deg); } }
.in-chip { position: relative; overflow: hidden; border: 1px solid rgba(255,255,255,.22); background: linear-gradient(135deg, rgba(255,255,255,.2), rgba(255,255,255,.05)); box-shadow: inset 0 1px 0 rgba(255,255,255,.3), 0 10px 24px rgba(10,5,50,.3); transition: transform .3s, border-color .3s, box-shadow .3s; }
.in-chip::after { content: ''; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(110deg, transparent 35%, rgba(255,255,255,.35) 50%, transparent 65%); transform: translateX(-120%); }
.in-chip:hover { transform: translateY(-4px) scale(1.04); border-color: #ff9f43; box-shadow: 0 0 28px rgba(255,159,67,.55); }
.in-chip:hover::after { transform: translateX(120%); transition: transform .8s; }
@keyframes in-wave { from { transform: scaleY(.25); } }
@keyframes in-dot { 30% { transform: translateY(-6px); } }
@keyframes in-ring { from { box-shadow: 0 0 0 0 rgba(255,255,255,.55); } to { box-shadow: 0 0 0 12px rgba(255,255,255,0); } }
@keyframes in-scroll { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) {
  .in-up { opacity: 1; transform: none; transition: none; }
  .in-wave, .in-dot, .in-ring, .in-track, .in-aurora, .in-shine, .in-spin, .in-icon { animation: none; }
  .in-row { -webkit-mask-image: none; mask-image: none; }
  .in-track { width: auto; }
  .in-group { flex-wrap: wrap; flex-shrink: 1; justify-content: center; min-width: 0; width: 100%; padding: 0 1rem; }
  .in-copy, .in-toggle { display: none; }
}
`

// A small moving picture for each card.
function Visual({ type }) {
  return (
    <div aria-hidden="true" className="flex h-8 items-center gap-1.5">
      {type === 'wave' &&
        [14, 24, 32, 20, 28, 16, 26].map((h, i) => (
          <span key={i} className="in-wave w-1.5 rounded-full bg-orange" style={{ height: h, animationDelay: `${i * 0.13}s` }} />
        ))}
      {type === 'typing' &&
        [0, 1, 2].map((i) => (
          <span key={i} className="in-dot h-2.5 w-2.5 rounded-full bg-orange" style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      {type === 'people' &&
        ['bg-orange', 'bg-sky', 'bg-white', 'bg-orange'].map((c, i) => (
          <span key={i} className={`in-ring -mr-3 h-8 w-8 rounded-full border-2 border-white ${c}`} style={{ animationDelay: `${i * 0.6}s` }} />
        ))}
    </div>
  )
}

// Moves the soft light on a card to follow the pointer.
function follow(e) {
  const box = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`)
  e.currentTarget.style.setProperty('--y', `${e.clientY - box.top}px`)
}

export default function Inside() {
  const ref = useRef(null)
  const [show, setShow] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return setShow(true)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setShow(true)
        observer.disconnect()
      },
      { threshold: 0.1 }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={ref}
      className={`${show ? 'in-show' : ''} relative isolate overflow-hidden bg-gradient-to-br from-sky via-[#3a1bb0] to-violet py-14 text-white sm:py-20`}
    >
      <style>{css}</style>
      <div aria-hidden="true" className="in-aurora -left-24 top-0 -z-10 h-72 w-72 bg-sky" />
      <div aria-hidden="true" className="in-aurora -right-24 top-1/3 -z-10 h-80 w-80 bg-orange" style={{ animationDelay: '-5s' }} />
      <div className="wrap">
        <div className="in-up text-center">
          <h2 className="text-balance text-4xl sm:text-5xl">Inside the Community</h2>
          <p className="mt-3 text-balance in-shine text-base font-bold sm:text-xl">
            It’s free to join. But the conversations can be priceless.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-6">
          {cards.map(([Icon, title, text, type], i) => (
            <div key={title} className="in-up" style={{ transitionDelay: `${0.15 + i * 0.15}s` }}>
              <article
                onPointerMove={follow}
                className="in-card relative h-full overflow-hidden rounded-3xl bg-white/20 p-[1.5px] shadow-2xl transition duration-300 hover:-translate-y-2"
              >
                <span aria-hidden="true" className="in-spin" style={{ animationDelay: `${-i * 2}s` }} />
                <div className="relative flex h-full flex-col overflow-hidden rounded-[22px] bg-navy/90 p-5 sm:p-7">
                  <span aria-hidden="true" className="in-glow" />
                <div className="flex items-center justify-between">
                  <Icon aria-hidden="true" className="in-icon h-9 w-9 text-orange" />
                  <Visual type={type} />
                </div>
                <h3 className="mt-5 text-xl leading-snug">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/90">{text}</p>
                </div>
              </article>
            </div>
          ))}
        </div>

        <h3 className="mt-12 text-center text-base font-bold sm:text-lg">Sample masterclass topics</h3>
      </div>

      <div className={`mt-5 space-y-2 sm:space-y-3 ${paused ? 'in-paused' : ''}`}>
        {rows.map((row, r) => (
          <div key={r} className="in-row overflow-hidden py-2">
            <div className={`in-track ${r ? 'in-rev' : ''}`}>
              {[0, 1].map((copy) => (
                <ul
                  key={copy}
                  aria-hidden={copy === 1}
                  className={`in-group flex min-w-[100vw] shrink-0 justify-around gap-3 pr-3 ${copy ? 'in-copy' : ''}`}
                >
                  {row.map((t) => {
                    const Icon = icons[topics.indexOf(t)]
                    return (
                      <li key={t} className="in-chip flex items-center gap-3 whitespace-nowrap rounded-2xl p-2 pr-5 text-sm font-bold sm:p-3 sm:pr-7 sm:text-base">
                        <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange text-navy sm:h-11 sm:w-11">
                          <Icon className="h-5 w-5" />
                        </span>
                        {t}
                      </li>
                    )
                  })}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="wrap mt-4 text-center">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="in-toggle min-h-[44px] px-4 text-sm underline underline-offset-4"
        >
          {paused ? 'Play topics' : 'Pause topics'}
        </button>
      </div>
    </section>
  )
}