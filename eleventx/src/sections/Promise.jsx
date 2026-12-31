import { useEffect, useRef, useState } from 'react'
import { Ban, ShieldCheck, Sparkles } from 'lucide-react'
import { Join } from '../components/ui'

const promises = [
  [Ban, 'No random forwards.'],
  [ShieldCheck, 'No pressure to buy a course.'],
  [Sparkles, 'No unrealistic promises.'],
]
const words = ['Learn.', 'Ask.', 'Connect.', 'Grow.']

const css = `
.pr-bg { background: linear-gradient(120deg, #ff5fa2, #6c3bff, #3a1bb0, #ff5fa2); background-size: 300% 300%; animation: pr-bg 12s ease infinite alternate; }
.pr-in { opacity: 0; transform: translateY(32px) scale(.92); transition: opacity .7s ease, transform .7s cubic-bezier(.2,1.5,.4,1); }
.pr-show .pr-in { opacity: 1; transform: none; }
.pr-bubble { position: absolute; bottom: -80px; border-radius: 9999px; background: rgba(255,255,255,.14); pointer-events: none; animation: pr-rise linear infinite; }
.pr-icon { animation: pr-shake 3s ease-in-out infinite; }
.pr-word { display: inline-block; animation: pr-wave 3.2s ease-in-out infinite; }
.pr-spin { position: absolute; inset: -100%; background: conic-gradient(transparent 0 62%, #ffd166 80%, #fff 88%, transparent); animation: pr-spin 7s linear infinite; }
.pr-card { position: relative; overflow: hidden; }
.pr-card::after { content: ''; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(110deg, transparent 38%, rgba(108,59,255,.18) 50%, transparent 62%); transform: translateX(-120%); }
.pr-card:hover::after { transform: translateX(120%); transition: transform .8s; }
.pr-live { animation: pr-live 1.6s ease-out infinite; }
@keyframes pr-spin { to { transform: rotate(360deg); } }
@keyframes pr-live { from { box-shadow: 0 0 0 0 rgba(255,209,102,.8); } to { box-shadow: 0 0 0 10px rgba(255,209,102,0); } }
@keyframes pr-bg { to { background-position: 100% 100%; } }
@keyframes pr-rise { to { transform: translateY(-1200px) rotate(180deg); } }
@keyframes pr-shake { 8% { transform: rotate(-14deg) scale(1.15); } 16% { transform: rotate(14deg) scale(1.15); } 24%, 100% { transform: none; } }
@keyframes pr-wave { 12% { transform: translateY(-10px) scale(1.12); color: #ffd166; } 25% { transform: none; } }
@media (prefers-reduced-motion: reduce) {
  .pr-in { opacity: 1; transform: none; transition: none; }
  .pr-bg, .pr-icon, .pr-word, .pr-spin, .pr-live { animation: none; }
  .pr-bubble { display: none; }
}
`

const delay = (s) => ({ transitionDelay: `${s}s` })

export default function CommunityPromise() {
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
    <section ref={ref} className={`${show ? 'pr-show' : ''} pr-bg relative isolate overflow-hidden py-16 text-white sm:py-24`}>
      <style>{css}</style>
      {[5, 18, 34, 52, 68, 81, 93].map((left, i) => (
        <span
          key={left}
          aria-hidden="true"
          className="pr-bubble -z-10"
          style={{ left: `${left}%`, width: 20 + (i % 3) * 22, height: 20 + (i % 3) * 22, animationDuration: `${11 + (i % 4) * 3}s`, animationDelay: `${-i * 2}s` }}
        />
      ))}

      <div className="wrap !max-w-4xl text-center">
        <p className="pr-in mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-bold">
          <span aria-hidden="true" className="pr-live h-2 w-2 rounded-full bg-[#ffd166]" />
          Free to join
        </p>
        <h2 className="pr-in text-balance text-4xl sm:text-6xl">Our Community Promise</h2>
        <p className="pr-in mt-4 text-balance text-lg font-bold sm:text-2xl" style={delay(0.1)}>
          It’s free to join. But the conversations can be priceless.
        </p>

        <div className="pr-in relative mt-10 overflow-hidden rounded-[2rem] bg-white/25 p-[2px] shadow-2xl" style={delay(0.2)}>
          <span aria-hidden="true" className="pr-spin" />
          <div className="relative rounded-[calc(2rem-2px)] bg-navy/85 p-5 sm:p-10">
          <h3 className="text-balance text-2xl sm:text-3xl">This isn’t just another WhatsApp group.</h3>
          <p className="mx-auto mt-3 max-w-xl leading-relaxed">
            A focused community for meaningful conversations, practical learning and professional growth.
          </p>

          <ul className="mt-7 grid gap-3 md:grid-cols-3">
            {promises.map(([Icon, text], i) => (
              <li key={text} className="pr-in" style={delay(0.4 + i * 0.15)}>
                <div className="pr-card flex h-full items-center gap-3 rounded-2xl bg-white p-4 text-left font-bold text-navy shadow-xl transition duration-300 hover:-translate-y-2 hover:rotate-1 md:flex-col md:text-center">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-pink/15 text-pink">
                    <Icon aria-hidden="true" className="pr-icon h-6 w-6" style={{ animationDelay: `${i * 0.4}s` }} />
                  </span>
                  {text}
                </div>
              </li>
            ))}
          </ul>
          </div>
        </div>

        <p className="pr-in mt-9" style={delay(0.6)}>Just a community with one common purpose.</p>
        <p className="pr-in mt-2 flex flex-wrap justify-center gap-x-3 font-display text-3xl font-bold sm:gap-x-5 sm:text-5xl" style={delay(0.7)}>
          {words.map((w, i) => (
            <span key={w} className="pr-word" style={{ animationDelay: `${i * 0.4}s` }}>{w}</span>
          ))}
        </p>
        <div className="pr-in mt-8 flex justify-center" style={delay(0.85)}>
          <Join />
        </div>
      </div>
    </section>
  )
}