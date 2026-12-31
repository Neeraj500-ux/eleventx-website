import { useEffect, useRef, useState } from 'react'
import { Check, X } from 'lucide-react'
import { Join } from '../components/ui'

const fits = [
  ['You’re an early-career event professional', 'You want to build the right skills from the start.'],
  ['You’re a mid-career professional', 'You have experience but feel your growth has slowed down.'],
  ['You’re an event manager or coordinator', 'You want to move beyond execution and become more valuable.'],
  ['You handle clients, vendors or teams', 'You want to improve your communication, decision-making and leadership skills.'],
  ['You’re wondering about your next move', 'You want clarity about your career direction.'],
  ['You know you’re capable of more', 'You want your capabilities to translate into visibility, recognition and growth.'],
]

const notNeeded = ['Have 10+ years of experience.', 'Be a manager.', 'Have a perfect career.', 'Know exactly what you want.', 'Be an extrovert.', 'Have a personal brand.', 'Pay a membership fee.']

const css = `
.fy-in { opacity: 0; transform: translateY(30px); transition: opacity .6s ease, transform .6s cubic-bezier(.2,1.4,.4,1); }
.fy-show .fy-in { opacity: 1; transform: none; }
.fy-strike { background: linear-gradient(currentColor, currentColor) left 55% / 0 2px no-repeat; transition: background-size .5s ease; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
.fy-show .fy-strike { background-size: 100% 2px; }
.fy-spin { position: absolute; inset: -50%; background: conic-gradient(transparent 0 60%, #ffa914 82%, #ff5fa2 92%, transparent); animation: fy-spin 6s linear infinite; }
.fy-pulse { animation: fy-pulse 2.4s ease-in-out infinite; transform-origin: left; }
.fy-pop { animation: fy-pop .4s cubic-bezier(.2,1.8,.4,1); }
.fy-left { transform: translateX(-40px) rotate(-3deg); }
.fy-right { transform: translateX(40px) rotate(3deg); }
.fy-card { position: relative; overflow: hidden; }
.fy-card::after { content: ''; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(110deg, transparent 38%, rgba(140,120,255,.22) 50%, transparent 62%); transform: translateX(-120%); animation: fy-sweep 6s ease-in-out infinite; animation-delay: var(--d); }
.fy-title { background: linear-gradient(90deg, #17104d, #6c3bff, #ff5fa2, #17104d); background-size: 300% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; animation: fy-flow 8s linear infinite; }
.fy-blob { position: absolute; border-radius: 9999px; filter: blur(90px); opacity: .22; pointer-events: none; animation: fy-drift 11s ease-in-out infinite alternate; }
.fy-wiggle { animation: fy-wiggle 2.8s ease-in-out infinite; }
@keyframes fy-sweep { 45%, 100% { transform: translateX(120%); } }
@keyframes fy-flow { to { background-position: -300% 0; } }
@keyframes fy-drift { to { transform: translate(70px, 60px) scale(1.35); } }
@keyframes fy-wiggle { 10% { transform: rotate(90deg) scale(1.25); } 20%, 100% { transform: rotate(0); } }
@keyframes fy-spin { to { transform: rotate(360deg); } }
@keyframes fy-pulse { 50% { transform: scale(1.05); } }
@keyframes fy-pop { from { transform: scale(.3) rotate(-30deg); } }
@media (prefers-reduced-motion: reduce) {
  .fy-in { opacity: 1; transform: none; transition: none; }
  .fy-strike { transition: none; }
  .fy-spin, .fy-pulse, .fy-pop, .fy-title, .fy-blob, .fy-wiggle, .fy-card::after { animation: none; }
}
`

export default function ForYou() {
  const ref = useRef(null)
  const [show, setShow] = useState(false)
  const [picked, setPicked] = useState([])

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

  const toggle = (i) =>
    setPicked((list) => (list.includes(i) ? list.filter((n) => n !== i) : [...list, i]))

  return (
    <section ref={ref} className={`${show ? 'fy-show' : ''} relative isolate overflow-clip py-14 sm:py-20`}>
      <style>{css}</style>
      <div aria-hidden="true" className="fy-blob -left-24 top-10 -z-10 h-72 w-72 bg-violet" />
      <div aria-hidden="true" className="fy-blob -right-24 bottom-10 -z-10 h-80 w-80 bg-pink" style={{ animationDelay: '-6s' }} />
      <div className="wrap grid gap-10 lg:grid-cols-[3fr_2fr]">
        <div className="min-w-0">
          <h2 className="fy-title text-balance text-3xl sm:text-5xl">Elevent X is for you if…</h2>
          <p className="mt-2 text-sm">Tap the ones that sound like you.</p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {fits.map(([title, text], i) => {
              const on = picked.includes(i)
              return (
                <li key={title} className={`fy-in ${i % 2 ? 'fy-right' : 'fy-left'}`} style={{ transitionDelay: `${i * 0.1}s` }}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(i)}
                    style={{ '--d': `${i * 0.5}s` }}
                    className={`fy-card flex h-full w-full items-start gap-3 rounded-2xl border-2 p-4 text-left transition duration-300 hover:-translate-y-1 hover:shadow-xl ${on ? 'border-violet bg-violet text-white shadow-xl' : 'border-violet/15 bg-white text-navy'}`}
                  >
                    <span aria-hidden="true" className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${on ? 'fy-pop bg-orange text-navy' : 'bg-sky/15 text-sky'}`}>
                      <Check className="h-4 w-4" />
                    </span>
                    <span>
                      <b className="block leading-tight">{title}</b>
                      <span className="mt-1 block text-sm leading-relaxed">{text}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>

          <div aria-hidden="true" className="mt-6 h-2 overflow-hidden rounded-full bg-violet/15">
            <div className="h-full rounded-full bg-gradient-to-r from-violet to-pink transition-all duration-700" style={{ width: `${(picked.length / fits.length) * 100}%` }} />
          </div>
          <p aria-live="polite" className="mt-4 min-h-[1.5rem] font-bold text-violet">
            {picked.length > 0 && `${picked.length} of ${fits.length} sound like you. You’re in the right place.`}
          </p>
        </div>

        <div className="fy-in relative self-start overflow-hidden rounded-3xl p-[2px] shadow-2xl lg:sticky lg:top-24">
          <span aria-hidden="true" className="fy-spin" />
          <div className="relative rounded-[22px] bg-navy p-5 text-white sm:p-7">
            <h3 className="text-2xl">You don’t need to…</h3>
            <ul className="my-5 grid gap-3 text-sm min-[420px]:grid-cols-2">
              {notNeeded.map((t, i) => (
                <li key={t} className="flex gap-2">
                  <X aria-hidden="true" size={18} className="fy-wiggle mt-0.5 shrink-0 text-pink" style={{ animationDelay: `${i * 0.3}s` }} />
                  <span>
                    <span className="fy-strike" style={{ transitionDelay: `${0.6 + i * 0.25}s` }}>{t}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="border-t border-white/20 pt-5 font-bold">You simply need one thing:</p>
            <p className="fy-pulse mt-2 font-display text-3xl text-orange sm:text-4xl">The willingness to grow.</p>
            <div className="mt-6"><Join /></div>
          </div>
        </div>
      </div>
    </section>
  )
}