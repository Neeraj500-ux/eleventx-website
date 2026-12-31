import { useEffect, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { Join } from '../components/ui'

const outcomes = ['More skilled.', 'More confident.', 'More recognised.', 'Better connected.', 'Clearer about your career.', 'Ready for bigger opportunities.']

const css = `
.fu-in { opacity: 0; transform: translateY(30px); transition: opacity .7s ease, transform .7s cubic-bezier(.2,1.4,.4,1); }
.fu-show .fu-in { opacity: 1; transform: none; }
.fu-blob { position: absolute; border-radius: 9999px; filter: blur(90px); opacity: .28; pointer-events: none; animation: fu-drift 10s ease-in-out infinite alternate; }
.fu-pop { animation: fu-pop .5s cubic-bezier(.2,1.8,.4,1); }
.fu-float { animation: fu-float 3s ease-in-out infinite; }
.fu-bit { position: absolute; left: 50%; top: 110px; width: 9px; height: 14px; border-radius: 2px; opacity: 0; pointer-events: none; animation: fu-burst 1.4s cubic-bezier(.1,.7,.3,1) forwards; }
@keyframes fu-burst { 0% { opacity: 1; transform: none; } 100% { opacity: 0; transform: translate(var(--x), var(--y)) rotate(540deg); } }
@keyframes fu-drift { to { transform: translate(70px, 50px) scale(1.35); } }
@keyframes fu-pop { 50% { transform: scale(1.1) rotate(-2deg); } }
@keyframes fu-float { 50% { transform: translateY(-7px); } }
@media (prefers-reduced-motion: reduce) {
  .fu-in { opacity: 1; transform: none; transition: none; }
  .fu-blob, .fu-pop, .fu-float, .fu-bit { animation: none; }
}
`

const delay = (s) => ({ transitionDelay: `${s}s` })

export default function Future() {
  const ref = useRef(null)
  const [show, setShow] = useState(false)
  const [month, setMonth] = useState(0)
  const [auto, setAuto] = useState(true)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return setShow(true)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setShow(true)
        observer.disconnect()
      },
      { threshold: 0.2 }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  // Plays the year once, unless the visitor takes over the slider.
  useEffect(() => {
    if (!show || !auto) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setMonth(12)
    const id = setInterval(() => setMonth((m) => Math.min(m + 1, 12)), 450)
    return () => clearInterval(id)
  }, [show, auto])

  return (
    <section ref={ref} className={`${show ? 'fu-show' : ''} relative isolate overflow-hidden bg-cream py-16 text-navy sm:py-24`}>
      <style>{css}</style>
      <div aria-hidden="true" className="fu-blob -left-24 top-0 -z-10 h-72 w-72 bg-sky" />
      <div aria-hidden="true" className="fu-blob -right-24 bottom-0 -z-10 h-80 w-80 bg-pink" style={{ animationDelay: '-5s' }} />

      <div className="wrap !max-w-4xl text-center">
        <h2 className="fu-in text-balance text-3xl sm:text-5xl">Your Career Deserves More Than Just Another Busy Year.</h2>
        <p className="fu-in mt-6 text-balance text-lg sm:text-xl" style={delay(0.1)}>
          The biggest cost isn’t joining.<br />
          <b className="mark">It’s staying where you are for another year.</b>
        </p>

        <div className="fu-in relative mt-10 overflow-hidden rounded-3xl border border-violet/20 bg-white p-5 shadow-2xl sm:p-8" style={delay(0.2)}>
          <h3 className="text-balance text-xl sm:text-3xl">Imagine yourself 12 months from now…</h3>
          <div className="relative mx-auto mt-6 h-40 w-40 sm:h-48 sm:w-48">
            <svg aria-hidden="true" viewBox="0 0 120 120" className="h-full w-full -rotate-90">
              <circle cx="60" cy="60" r="52" fill="none" strokeWidth="10" className="stroke-violet/15" />
              <circle cx="60" cy="60" r="52" fill="none" strokeWidth="10" strokeLinecap="round" pathLength="12" strokeDasharray="12" strokeDashoffset={12 - month} className={`stroke-violet transition-all duration-500 ${month ? 'opacity-100' : 'opacity-0'}`} />
            </svg>
            <p className="absolute inset-0 flex flex-col items-center justify-center font-display text-violet">
              <span className="text-5xl font-bold tabular-nums sm:text-6xl">{month}</span>
              <span className="text-sm">{month === 1 ? 'month' : 'months'}</span>
            </p>
          </div>
          {month === 12 &&
            Array.from({ length: 24 }, (_, i) => (
              <span
                key={i}
                aria-hidden="true"
                className={`fu-bit ${['bg-sky', 'bg-violet', 'bg-pink'][i % 3]}`}
                style={{ '--x': `${Math.cos((i / 24) * 6.28) * (90 + (i % 4) * 35)}px`, '--y': `${Math.sin((i / 24) * 6.28) * (90 + (i % 3) * 35)}px` }}
              />
            ))}
          <input
            type="range"
            min="0"
            max="12"
            value={month}
            aria-label="Months from now"
            onChange={(e) => {
              setAuto(false)
              setMonth(Number(e.target.value))
            }}
            className="mt-2 h-11 w-full cursor-pointer accent-violet"
          />
          <p className="text-xs">Drag to move through the year</p>
          <button
            type="button"
            onClick={() => {
              setMonth(0)
              setAuto(true)
            }}
            className="mt-1 min-h-[44px] px-4 text-sm font-bold text-violet underline underline-offset-4 motion-reduce:hidden"
          >
            Replay the year
          </button>

          <ul className="mt-5 grid gap-2 min-[420px]:grid-cols-2 md:grid-cols-3">
            {outcomes.map((t, i) => {
              const on = month >= (i + 1) * 2
              return (
                <li
                  key={t}
                  className={`flex items-center justify-center gap-2 rounded-2xl border-2 px-3 py-3 text-sm font-bold transition-colors duration-500 ${on ? 'fu-pop border-violet bg-violet text-white shadow-lg' : 'border-dashed border-violet/30'}`}
                >
                  {on && <Check aria-hidden="true" className="h-4 w-4 shrink-0" />}
                  {t}
                </li>
              )
            })}
          </ul>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <p className="fu-in rounded-2xl border-2 border-navy/15 p-5 text-lg font-bold" style={delay(0.3)}>
            What happens if nothing changes?
          </p>
          <p className="fu-in rounded-2xl bg-navy p-5 text-lg font-bold text-white shadow-xl" style={delay(0.45)}>
            What could happen if you start learning differently today?
          </p>
        </div>

        <p className="fu-in mt-10" style={delay(0.55)}>You don’t need all the answers. Just take the next step.</p>
        <p className="fu-in grad mx-auto mt-3 max-w-2xl text-balance font-display text-2xl sm:text-4xl" style={delay(0.65)}>
          Your next opportunity may start with one conversation.
        </p>
        <div className="fu-in mt-7" style={delay(0.75)}>
          <div className="fu-float flex justify-center"><Join /></div>
        </div>
        <p className="fu-in mt-3 text-sm" style={delay(0.85)}>No fee. No pressure. Just an opportunity to grow.</p>
      </div>
    </section>
  )
}