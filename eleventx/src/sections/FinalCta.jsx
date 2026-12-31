import { useEffect, useRef, useState } from 'react'
import { MousePointerClick, MessageCircle, Rocket, ChevronRight } from 'lucide-react'
import { Join } from '../components/ui'

const steps = [
  [MousePointerClick, 'Click “Join Elevent X Free”.'],
  [MessageCircle, 'Join the WhatsApp community.'],
  [Rocket, 'Start learning, asking and connecting.'],
]

const css = `
.fc-in { opacity: 0; transform: translateY(32px) scale(.93); transition: opacity .7s ease, transform .7s cubic-bezier(.2,1.5,.4,1); }
.fc-show .fc-in { opacity: 1; transform: none; }
.fc-rays { position: absolute; left: 50%; top: 50%; width: 180vmax; height: 180vmax; margin: -90vmax 0 0 -90vmax; background: repeating-conic-gradient(rgba(255,169,20,.09) 0 8deg, transparent 8deg 20deg); animation: fc-turn 60s linear infinite; pointer-events: none; }
.fc-icon { animation: fc-bounce 2.4s ease-in-out infinite; }
.fc-btn { border-radius: 99px; animation: fc-ring 1.8s ease-out infinite; }
.hl::after { content: ''; display: block; width: 6rem; height: 4px; margin: .75rem auto 0; border-radius: 99px; background: linear-gradient(90deg, #ffa914, #ff5fa2, #6c3bff, #ffa914); background-size: 200% 100%; animation: fc-run 2.5s linear infinite; }
@media (min-width: 768px) { h2.hl { white-space: nowrap; font-size: min(3.5rem, 5cqi); } }
.fc-orb { position: absolute; width: 18rem; height: 18rem; border-radius: 99px; filter: blur(80px); opacity: .45; pointer-events: none; animation: fc-drift 9s ease-in-out infinite alternate; }
.fc-arrow { animation: fc-nudge 1.4s ease-in-out infinite; }
@keyframes fc-drift { to { transform: translate(50px, 30px) scale(1.3); } }
@keyframes fc-nudge { 50% { opacity: .3; scale: .75; } }
.fc-dot { position: absolute; width: 18px; height: 18px; border-radius: 6px; pointer-events: none; animation: fc-hover 4s ease-in-out infinite; }
@keyframes fc-hover { 50% { transform: translateY(-22px) rotate(180deg); } }
@keyframes fc-turn { to { transform: rotate(360deg); } }
@keyframes fc-bounce { 50% { transform: translateY(-6px) rotate(-8deg); } }
@keyframes fc-ring { from { box-shadow: 0 0 0 0 rgba(255,169,20,.7); } to { box-shadow: 0 0 0 18px rgba(255,169,20,0); } }
@keyframes fc-run { to { background-position: 200% 0; } }
@media (prefers-reduced-motion: reduce) {
  .fc-in { opacity: 1; transform: none; transition: none; }
  .fc-rays, .fc-icon, .fc-btn, .fc-orb, .fc-arrow, .fc-dot, .hl::after { animation: none; }
}
`

const delay = (s) => ({ transitionDelay: `${s}s` })

export default function FinalCta() {
  const ref = useRef(null)
  const [show, setShow] = useState(false)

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

  return (
    <section ref={ref} className={`${show ? 'fc-show' : ''} relative isolate overflow-hidden bg-cream py-16 text-navy sm:py-24`}>
      <style>{css}</style>
      <div aria-hidden="true" className="fc-rays -z-10" />
      {[[7, 16, 'bg-orange'], [91, 22, 'bg-pink'], [5, 74, 'bg-violet'], [94, 80, 'bg-orange']].map(([x, y, color], i) => (
        <span key={i} aria-hidden="true" className={`fc-dot ${color}`} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${-i}s` }} />
      ))}

      <div className="wrap text-center">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border-2 border-orange/60 bg-navy px-4 py-10 text-white shadow-2xl sm:px-10 sm:py-14">
          <span aria-hidden="true" className="fc-orb -left-16 -top-16 bg-violet" />
          <span aria-hidden="true" className="fc-orb -bottom-16 -right-16 bg-pink" style={{ animationDelay: '-4s' }} />
          <div className="relative">
        <div style={{ containerType: 'inline-size' }}>
          <h2 className="hl fc-in text-balance text-3xl sm:text-4xl">Take the Next Step in Your Career.</h2>
        </div>
        <p className="fc-in mt-5 text-lg font-bold sm:text-xl" style={delay(0.1)}>Joining Elevent X is simple.</p>

        <ol className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-3 md:gap-6">
          {steps.map(([Icon, text], i) => (
            <li key={text} className="fc-in relative" style={delay(0.25 + i * 0.2)}>
              <div className="relative flex h-full items-center gap-4 rounded-3xl border-b-4 border-orange bg-white p-4 text-navy text-left shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl md:flex-col md:p-7 md:text-center">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-violet text-white">
                  <Icon aria-hidden="true" className="fc-icon h-7 w-7" style={{ animationDelay: `${i * 0.4}s` }} />
                </span>
                <span>
                  <b className="block font-display text-sm text-violet">Step {i + 1}</b>
                  <span className="mt-1 block font-bold leading-snug sm:text-lg">{text}</span>
                </span>
              </div>
              {i < steps.length - 1 && (
                <ChevronRight aria-hidden="true" className="fc-arrow mx-auto mt-2 h-7 w-7 rotate-90 text-orange md:absolute md:-right-[26px] md:top-1/2 md:m-0 md:-mt-3.5 md:rotate-0" />
              )}
            </li>
          ))}
        </ol>

        <div className="fc-in mt-10 flex justify-center" style={delay(0.9)}>
          <div className="fc-btn">
            <Join className="bg-orange text-navy" />
          </div>
        </div>
        <p className="fc-in mt-6 text-sm font-bold" style={delay(1)}>No fee. No pressure. Just an opportunity to grow.</p>
          </div>
        </div>
      </div>
    </section>
  )
}