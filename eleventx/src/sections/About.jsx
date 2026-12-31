import { useEffect, useRef, useState } from 'react'
import { BookOpen, HelpCircle, Link, TrendingUp } from 'lucide-react'
import { Join } from '../components/ui'

const steps = [
  { Icon: BookOpen, label: 'Learn', height: 'h-28 sm:h-36' },
  { Icon: HelpCircle, label: 'Ask', height: 'h-36 sm:h-48' },
  { Icon: Link, label: 'Connect', height: 'h-44 sm:h-60' },
  { Icon: TrendingUp, label: 'Grow', height: 'h-52 sm:h-72' },
]

const css = `
.ab-up { opacity: 0; transform: translateY(24px); transition: opacity .7s ease, transform .7s cubic-bezier(.2,.8,.2,1); }
.ab-bar { transform: scaleY(0); transform-origin: bottom; transition: transform .9s cubic-bezier(.3,1.4,.5,1), background-color .4s; }
.ab-in.ab-up, .ab-in .ab-up { opacity: 1; transform: none; }
.ab-in .ab-bar { transform: scaleY(1); }
.ab-bob { animation: ab-bob 1s ease-in-out infinite; }
.ab-float { animation: ab-float 3s ease-in-out infinite; }
.ab-drift { animation: ab-drift 7s ease-in-out infinite alternate; }
@keyframes ab-bob { 50% { transform: translateY(-7px) rotate(-6deg); } }
@keyframes ab-float { 50% { transform: translateY(-6px); } }
@keyframes ab-drift { to { translate: -24px 0; opacity: .55; } }
@media (prefers-reduced-motion: reduce) {
  .ab-up, .ab-bar { opacity: 1; transform: none; transition: none; }
  .ab-bob, .ab-float, .ab-drift { animation: none; }
}
`

// Turns true the first time the element scrolls into view.
function useInView() {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return setSeen(true)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setSeen(true)
        observer.disconnect()
      },
      { threshold: 0.2 }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return [ref, seen ? 'ab-in' : '']
}

export default function About() {
  const [introRef, introIn] = useInView()
  const [stairsRef, stairsIn] = useInView()
  const [askRef, askIn] = useInView()
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)

  // The highlight climbs the steps until the visitor picks one.
  useEffect(() => {
    if (!stairsIn || !auto) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setActive((n) => (n + 1) % steps.length), 1600)
    return () => clearInterval(id)
  }, [stairsIn, auto])

  const pick = (i) => {
    setAuto(false)
    setActive(i)
  }

  return (
    <section className="relative isolate overflow-hidden py-14 sm:py-20 lg:py-28">
      <style>{css}</style>
      <div
        aria-hidden="true"
        className="slash ab-drift pointer-events-none -right-16 top-0 -z-10 h-full w-24 bg-orange/20 sm:-right-10 sm:w-32"
      />

      <div className="wrap !max-w-6xl">
        <div className="grid items-end gap-12 lg:grid-cols-2 lg:gap-16">
          <div ref={introRef} className={`${introIn} min-w-0 text-center lg:text-left`}>
            <h2 className="ab-up text-balance text-4xl leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Think of it as your <span className="grad">career growth room.</span>
            </h2>
            <p
              className="ab-up mx-auto mt-5 max-w-prose text-base leading-relaxed sm:text-lg lg:mx-0"
              style={{ transitionDelay: '.15s' }}
            >
              Elevent X is a free community built for early and mid-career event
              professionals who want to become more skilled, visible, confident
              and valuable.
            </p>
          </div>

          <ul ref={stairsRef} className={`${stairsIn} grid grid-cols-4 items-end gap-1.5 sm:gap-3`}>
            {steps.map(({ Icon, label, height }, i) => {
              const on = active === i
              return (
                <li key={label} className="min-w-0">
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => pick(i)}
                    onMouseEnter={() => pick(i)}
                    className={`relative flex w-full flex-col items-center justify-between px-0.5 py-3 transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange sm:py-5 ${height} ${on ? 'text-white' : ''}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`ab-bar absolute inset-0 rounded-t-2xl ${on ? 'bg-violet shadow-xl' : 'bg-violet/15'}`}
                      style={{ transitionDelay: `${i * 0.12}s, 0s` }}
                    />
                    <Icon
                      aria-hidden="true"
                      className={`relative h-5 w-5 sm:h-7 sm:w-7 ${on ? 'ab-bob' : ''}`}
                    />
                    <span className="relative font-display text-xs font-bold min-[380px]:text-sm sm:text-lg">
                      {label}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        <div
          ref={askRef}
          className={`${askIn} mt-12 border-t-2 border-violet/20 pt-10 text-center sm:mt-16 sm:pt-14`}
        >
          <p className="ab-up text-base sm:text-lg">
            A place to step away from the daily rush and ask yourself:
          </p>
          <p
            className="ab-up mx-auto mt-4 max-w-3xl text-balance font-display text-2xl leading-snug sm:text-3xl lg:text-4xl"
            style={{ transitionDelay: '.2s' }}
          >
            <span className="mark">“What should I be doing differently to grow from here?”</span>
          </p>
          <div className="ab-up mt-8" style={{ transitionDelay: '.4s' }}>
            <div className="ab-float flex justify-center">
              <Join />
            </div>
          </div>
          <p className="ab-up mx-auto mt-4 max-w-sm text-sm leading-relaxed" style={{ transitionDelay: '.5s' }}>
            No fees. No complicated registration. Just an opportunity to grow.
          </p>
        </div>
      </div>
    </section>
  )
}