import { useEffect, useRef, useState } from 'react'
import { Briefcase, Globe, Trophy } from 'lucide-react'
import p from '../assets/images/founder.jpg'
import { SITE } from '../config/site'

const companies = ['Wizcraft', 'Reliance Jio', 'NODWIN Gaming']
const regions = ['India', 'US', 'Europe', 'Southeast Asia']
const projects = ['EVO Singapore', 'BGMI Pro Series', 'Red Bull IPs', 'Auto Expo', 'EY Entrepreneur of the Year']

const css = `
.fd-up { opacity: 0; transform: translateY(28px); transition: opacity .8s ease, transform .8s cubic-bezier(.2,.8,.2,1); }
.fd-show .fd-up { opacity: 1; transform: none; }
.fd-spin { position: absolute; inset: -50%; background: conic-gradient(transparent 0 55%, #ff9f43 75%, #ff5fa2 90%, transparent); animation: fd-spin 7s linear infinite; }
.fd-photo { transition: transform 1.2s cubic-bezier(.2,.8,.2,1); }
.fd-frame:hover .fd-photo { transform: scale(1.07); }
.fd-glow { position: absolute; border-radius: 9999px; filter: blur(90px); opacity: .3; pointer-events: none; animation: fd-drift 11s ease-in-out infinite alternate; }
.fd-chip { transition: transform .3s, background-color .3s; }
.fd-chip:hover { transform: translateY(-3px); background: rgba(255,255,255,.2); }
.fd-word { display: inline-block; opacity: 0; transform: translateY(.8em) rotate(6deg); transition: opacity .6s, transform .6s cubic-bezier(.2,1.5,.4,1); }
.fd-show .fd-word { opacity: 1; transform: none; }
.fd-badge { animation: fd-bob 3.2s ease-in-out infinite; }
.fd-tilt { transition: transform .25s ease-out; transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)); }
.fd-sweep { position: relative; overflow: hidden; }
.fd-sweep::after { content: ''; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(110deg, transparent 40%, rgba(255,255,255,.2) 50%, transparent 60%); transform: translateX(-120%); animation: fd-sweep 5s ease-in-out infinite; }
@keyframes fd-bob { 50% { transform: translateY(-10px) rotate(-4deg); } }
@keyframes fd-sweep { 60%, 100% { transform: translateX(120%); } }
.fd-track { display: flex; width: max-content; animation: fd-scroll 28s linear infinite; }
.fd-rev { animation-direction: reverse; }
.fd-track:hover, .fd-paused { animation-play-state: paused; }
.fd-mask { -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); }
.fd-chip:hover { border-color: #ff9f43; box-shadow: 0 0 18px rgba(255,159,67,.6); }
@keyframes fd-scroll { to { transform: translateX(-50%); } }
@keyframes fd-spin { to { transform: rotate(360deg); } }
@keyframes fd-drift { to { transform: translate(70px, 40px) scale(1.3); } }
@media (prefers-reduced-motion: reduce) {
  .fd-up { opacity: 1; transform: none; transition: none; }
  .fd-spin, .fd-glow, .fd-badge, .fd-sweep::after { animation: none; }
  .fd-word { opacity: 1; transform: none; transition: none; }
  .fd-tilt { transform: none; }
  .fd-photo, .fd-chip { transition: none; }
}
`

const delay = (s) => ({ transitionDelay: `${s}s` })

// One endlessly moving row. Screen readers and reduced-motion users get a plain list.
function MovingRow({ Icon, title, items, reverse, paused }) {
  const half = [...items, ...items, ...items]
  return (
    <div className="py-4">
      <h3 className="flex items-center gap-2 px-4 text-base sm:px-6">
        <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-orange" />
        {title}
      </h3>
      <ul className="sr-only motion-reduce:not-sr-only motion-reduce:!mt-3 motion-reduce:!flex motion-reduce:flex-wrap motion-reduce:gap-2 motion-reduce:!px-4">
        {items.map((t) => (
          <li key={t} className="rounded-full border border-white/25 px-3.5 py-1.5 text-sm">{t}</li>
        ))}
      </ul>
      <div aria-hidden="true" className="fd-mask mt-2 overflow-hidden py-1 motion-reduce:hidden">
        <div className={`fd-track ${reverse ? 'fd-rev' : ''} ${paused ? 'fd-paused' : ''}`}>
          {[...half, ...half].map((t, i) => (
            <span key={i} className="fd-chip mr-3 whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

// Tilts the photo toward a mouse pointer. Touch is left alone.
function tilt(e) {
  if (e.pointerType !== 'mouse') return
  const el = e.currentTarget
  const box = el.getBoundingClientRect()
  el.style.setProperty('--ry', `${((e.clientX - box.left) / box.width - 0.5) * 12}deg`)
  el.style.setProperty('--rx', `${(0.5 - (e.clientY - box.top) / box.height) * 12}deg`)
}

function untilt(e) {
  e.currentTarget.style.setProperty('--rx', '0deg')
  e.currentTarget.style.setProperty('--ry', '0deg')
}

export default function Founder() {
  const bar = useRef(null)
  const [paused, setPaused] = useState(false)
  const ref = useRef(null)
  const [show, setShow] = useState(false)
  const [years, setYears] = useState(0)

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

  // Fills the top line as the visitor scrolls through the section.
  useEffect(() => {
    const onScroll = () => {
      const box = ref.current.getBoundingClientRect()
      const done = Math.min(1, Math.max(0, (window.innerHeight - box.top) / box.height))
      bar.current.style.transform = `scaleX(${done})`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Counts up to 20 once the section is visible.
  useEffect(() => {
    if (!show) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setYears(20)
    const id = setInterval(() => setYears((n) => Math.min(n + 1, 20)), 70)
    return () => clearInterval(id)
  }, [show])

  return (
    <section ref={ref} className={`${show ? 'fd-show' : ''} relative isolate overflow-clip bg-navy py-14 text-white sm:py-20 lg:py-28`}>
      <style>{css}</style>
      <div ref={bar} aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r from-orange to-pink" />
      <div aria-hidden="true" className="slash -left-24 top-0 -z-10 h-full w-48 bg-pink/20 md:-left-10 md:w-60" />
      <div aria-hidden="true" className="fd-glow -right-20 top-10 -z-10 h-80 w-80 bg-pink" />
      <div aria-hidden="true" className="fd-glow -left-20 bottom-10 -z-10 h-72 w-72 bg-orange" style={{ animationDelay: '-6s' }} />

      <div className="wrap grid gap-10 md:grid-cols-[2fr_3fr] lg:gap-16">
        <div className="fd-up md:sticky md:top-24 md:self-start">
          <div className="relative mx-auto max-w-md">
          <figure onPointerMove={tilt} onPointerLeave={untilt} className="fd-frame fd-tilt relative overflow-hidden rounded-3xl p-[3px] shadow-2xl">
            <span aria-hidden="true" className="fd-spin" />
            <div className="relative overflow-hidden rounded-[21px] bg-navy">
              <img src={p} loading="lazy" alt="Rajesh Dalvi, founder of Elevent X" className="fd-photo aspect-[4/5] w-full object-cover object-[50%_20%]" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-5 pt-16">
                <p className="font-display text-2xl">Rajesh Dalvi</p>
                <p className="text-sm font-bold text-orange">Founder, Elevent X</p>
              </figcaption>
            </div>
          </figure>
            <p aria-hidden="true" className="fd-badge absolute -top-4 right-0 rounded-2xl bg-orange px-4 py-2 font-display text-lg font-bold text-navy shadow-xl sm:-right-4">20+ years</p>
          </div>
        </div>

        <div className="min-w-0">
          <h2 className="text-balance text-3xl leading-tight sm:text-4xl lg:text-5xl">
            {'Built by Someone Who Has Lived the Journey.'.split(' ').map((w, i) => (
              <span key={i}>
                <span className="fd-word" style={delay(i * 0.09)}>{w}</span>{' '}
              </span>
            ))}
          </h2>

          <div className="fd-up mt-6 flex items-center gap-4" style={delay(0.15)}>
            <b className="font-display text-6xl tabular-nums text-orange sm:text-8xl">
              <span aria-hidden="true">{years}+</span>
              <span className="sr-only">20+</span>
            </b>
            <span className="text-lg leading-snug sm:text-2xl">years in the<br />events industry</span>
          </div>
          <p className="fd-up mt-3 leading-relaxed" style={delay(0.2)}>
            Rajesh has grown from on-ground operations to senior leadership, turning experience into expertise.
          </p>

          <p className="fd-up fd-sweep mt-6 rounded-2xl border-l-4 border-pink bg-white/10 p-5 font-display text-xl leading-snug sm:text-2xl" style={delay(0.3)}>
            Core technical production team, <span className="text-pink">Delhi 2010 Commonwealth Games</span> ceremonies.
          </p>

          <div className="fd-up mt-7 divide-y divide-white/10 overflow-hidden rounded-3xl border border-white/20 bg-white/5 shadow-2xl" style={delay(0.4)}>
            <MovingRow Icon={Briefcase} title="Leadership roles at" items={companies} paused={paused} />
            <MovingRow Icon={Globe} title="Led teams and multi-crore projects across" items={regions} paused={paused} reverse />
            <MovingRow Icon={Trophy} title="Notable projects" items={projects} paused={paused} />
            <button type="button" onClick={() => setPaused((v) => !v)} className="min-h-[44px] w-full text-sm underline underline-offset-4 motion-reduce:hidden">
              {paused ? 'Play' : 'Pause'} moving tags
            </button>
          </div>

          <p className="fd-up mt-6 text-sm leading-relaxed text-white/75" style={delay(0.45)}>
            Expertise in event operations, technical production, artist management, project management, IP creation and business strategy.
          </p>

          <div className="fd-up mt-8 border-t border-white/20 pt-6" style={delay(0.5)}>
            <h3 className="text-xl text-orange">The Mission Behind Elevent X</h3>
            <p className="mt-2 leading-relaxed">
              Having lived the challenges of the events industry, Rajesh understands what it takes to grow beyond execution. His mission is to help event professionals become more skilled, confident, recognised and valuable. Elevent X is where his experience meets his passion for empowering the next generation.
            </p>
          </div>

          {SITE.videoUrl && (
            <video controls preload="none" src={SITE.videoUrl} className="mt-6 aspect-video w-full rounded-2xl bg-black" />
          )}
        </div>
      </div>
    </section>
  )
}