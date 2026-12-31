import { useEffect, useRef, useState } from 'react'
import { Compass, Wrench, Shield, Eye, TrendingUp, BookOpen, HelpCircle, Link, Rocket } from 'lucide-react'

const pillars = [
  [Compass, 'Clarity', 'Know where you stand and where you want to go.'],
  [Wrench, 'Capability', 'Build skills that make you more valuable.'],
  [Shield, 'Confidence', 'Believe in yourself and communicate with confidence.'],
  [Eye, 'Recognition', 'Make your work and contributions visible.'],
  [TrendingUp, 'Growth', 'Prepare yourself for bigger opportunities.'],
]

const journey = [
  ['Learn', 'Learn from experience.'],
  ['Ask', 'Seek answers and guidance.'],
  ['Connect', 'Build meaningful professional connections.'],
  ['Grow', 'Apply what you learn and move forward.'],
]

// Same order as journey.
const stepIcons = [BookOpen, HelpCircle, Link, TrendingUp]

const css = `
.pl-up { opacity: 0; transform: translateY(36px) scale(.95); transition: opacity .7s ease, transform .7s cubic-bezier(.2,1.3,.4,1); }
.pl-show .pl-up { opacity: 1; transform: none; }
.pl-icon { animation: pl-float 3s ease-in-out infinite; }
.pl-ring { animation: pl-ring 1.8s ease-out infinite; }
.pl-blob { position: absolute; border-radius: 9999px; filter: blur(80px); opacity: .25; pointer-events: none; animation: pl-drift 10s ease-in-out infinite alternate; }
@keyframes pl-fill { from { transform: scaleX(0); } }
.pl-fill { animation: pl-fill 2.2s linear; transform-origin: left; }
.pl-flow { background: linear-gradient(90deg, #ffa914, #fff, #ffa914); background-size: 60px 100%; animation: pl-flow 1s linear infinite; }
@keyframes pl-flow { to { background-position: 60px 0; } }
@keyframes pl-float { 50% { transform: translateY(-7px) rotate(6deg); } }
@keyframes pl-ring { from { box-shadow: 0 0 0 0 rgba(255,159,67,.7); } to { box-shadow: 0 0 0 16px rgba(255,159,67,0); } }
@keyframes pl-drift { to { transform: translate(60px, 50px) scale(1.3); } }
@media (prefers-reduced-motion: reduce) {
  .pl-up { opacity: 1; transform: none; transition: none; }
  .pl-icon, .pl-ring, .pl-blob, .pl-fill, .pl-flow { animation: none; }
}
`

// Reveals on scroll, then moves a highlight through the items until one is picked.
function useCycle(length, ms) {
  const ref = useRef(null)
  const [show, setShow] = useState(false)
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return setShow(true)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setShow(true)
        observer.disconnect()
      },
      { threshold: 0.15 }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!show || !auto) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setActive((n) => (n + 1) % length), ms)
    return () => clearInterval(id)
  }, [show, auto, length, ms])

  const pick = (i) => {
    setAuto(false)
    setActive(i)
  }

  return { ref, show: show ? 'pl-show' : '', active, pick, auto }
}

export default function Pillars() {
  const top = useCycle(pillars.length, 2000)
  const path = useCycle(journey.length, 2200)

  return (
    <section className="relative isolate overflow-hidden bg-[#eef1ff] py-14 sm:py-20">
      <style>{css}</style>
      <div aria-hidden="true" className="pl-blob -left-20 top-0 -z-10 h-72 w-72 bg-violet" />
      <div aria-hidden="true" className="pl-blob -right-20 top-1/3 -z-10 h-72 w-72 bg-orange" style={{ animationDelay: '-5s' }} />

      <div className="wrap">
        <h2 className="text-balance text-center text-3xl text-navy sm:text-5xl">Five career growth pillars</h2>

        <ul ref={top.ref} className={`${top.show} mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4`}>
          {pillars.map(([Icon, title, text], i) => {
            const on = top.active === i
            return (
              <li key={title} className="pl-up sm:last:col-span-2 lg:last:col-span-1" style={{ transitionDelay: `${i * 0.1}s` }}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => top.pick(i)}
                  onMouseEnter={() => top.pick(i)}
                  className={`flex h-full w-full items-center gap-4 rounded-3xl border p-4 text-left transition duration-500 lg:flex-col lg:items-start lg:p-5 ${on ? 'border-violet bg-violet text-white shadow-2xl lg:-translate-y-3' : 'border-violet/20 bg-white text-navy shadow-md'}`}
                >
                  <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${on ? 'bg-white/20' : 'bg-violet/10 text-violet'}`}>
                    <Icon aria-hidden="true" className="pl-icon h-7 w-7" style={{ animationDelay: `${i * 0.3}s` }} />
                  </span>
                  <span>
                    <span className="block font-display text-xl font-bold">{title}</span>
                    <span className="mt-1 block text-sm leading-relaxed">{text}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>

        <div ref={path.ref} className={`${path.show} mt-10 rounded-3xl bg-navy p-5 text-white shadow-2xl sm:p-8 lg:p-10`}>
          <h3 className="text-2xl sm:text-3xl">Your Growth Journey</h3>
          <p className="mt-1 text-sm text-white/80">Four simple steps to keep moving forward.</p>

          <div className="relative mt-8 md:pt-12">
            {/* Desktop track: runs between the centres of the first and last columns. */}
            <div aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-[75px] hidden h-1 rounded-full bg-white/15 md:block">
              <div className="pl-flow h-full rounded-full transition-all duration-700" style={{ width: `${(path.active / (journey.length - 1)) * 100}%` }} />
            </div>
            <div aria-hidden="true" className="absolute top-0 hidden -translate-x-1/2 transition-all duration-700 ease-in-out md:block" style={{ left: `${12.5 + path.active * 25}%` }}>
              <Rocket className="pl-icon h-9 w-9 text-orange" />
            </div>

            <ol className="relative grid md:grid-cols-4">
              {journey.map(([title, text], i) => {
                const Icon = stepIcons[i]
                const on = path.active === i
                return (
                  <li key={title} className="pl-up relative" style={{ transitionDelay: `${i * 0.15}s` }}>
                    {i < journey.length - 1 && (
                      <span aria-hidden="true" className="absolute bottom-0 left-[27px] top-14 w-1 bg-white/15 md:hidden">
                        <span className={`block h-full w-full origin-top bg-orange transition-transform duration-700 ${i < path.active ? 'scale-y-100' : 'scale-y-0'}`} />
                      </span>
                    )}
                    <button
                      type="button"
                      aria-current={on ? 'step' : undefined}
                      onClick={() => path.pick(i)}
                      onMouseEnter={() => path.pick(i)}
                      className="relative flex h-full w-full items-stretch gap-4 pb-4 text-left md:flex-col md:items-center md:px-2 md:pb-0 md:text-center"
                    >
                      <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full transition duration-500 ${i <= path.active ? 'bg-orange text-navy' : 'bg-[#3b3470]'} ${on ? 'pl-ring scale-110' : ''}`}>
                        <Icon aria-hidden="true" className={`h-6 w-6 ${on ? 'pl-icon' : ''}`} />
                      </span>
                      <span className={`relative block flex-1 overflow-hidden rounded-2xl border p-4 transition duration-500 md:mt-5 md:w-full ${on ? 'border-orange bg-white/15 shadow-xl md:-translate-y-2' : 'border-white/10 bg-white/5'}`}>
                        <span className="block text-xs text-white/70">Step {i + 1}</span>
                        <span className="block font-display text-2xl font-bold text-orange">{title}</span>
                        <span className="mt-1 block text-sm leading-relaxed">{text}</span>
                        {on && (
                          <span aria-hidden="true" className={`absolute inset-x-0 bottom-0 h-1 bg-orange ${path.auto && path.show ? 'pl-fill' : ''}`} />
                        )}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}