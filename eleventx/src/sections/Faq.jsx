import { useEffect, useRef, useState } from 'react'

const questions = [
  ['Is Elevent X really free?', 'Yes. Joining the community is completely free. No joining fee or subscription.'],
  ['Who can join?', 'Early and mid-career professionals working in the event industry.'],
  ['Do I need a certain number of years of experience?', 'No. You simply need the willingness to learn and grow.'],
  ['Is this only for event managers?', 'No. Elevent X is relevant to professionals across different roles in the event industry.'],
  ['What happens after I join?', 'You’ll receive updates about upcoming masterclasses, live Q&A sessions and community activities.'],
  ['Are the sessions live?', 'Yes. The community will include live masterclasses and interactive Q&A sessions.'],
  ['Do I have to buy a course after joining?', 'No. There is no pressure to buy anything. Join the community, experience it, learn and decide what is useful for you.'],
  ['Is this just another WhatsApp group?', 'No. Elevent X is a focused professional community for practical learning, meaningful conversations and career growth in the event industry.'],
  ['Is Elevent X a recruitment or job placement platform?', 'No. Elevent X helps event professionals develop their skills, gain career clarity, build confidence and grow professionally.'],
  ['Who can see my WhatsApp details?', 'Information visibility depends on WhatsApp’s privacy settings and the community or groups you join.'],
]

const css = `
.fq-in { opacity: 0; transform: translateY(24px); transition: opacity .5s ease, transform .5s cubic-bezier(.2,1.4,.4,1); }
.fq-show .fq-in { opacity: 1; transform: none; }
.fq-item[open] .fq-answer { animation: fq-open .45s cubic-bezier(.2,.8,.2,1); }
.fq-item summary::-webkit-details-marker { display: none; }
.fq-blob { position: absolute; border-radius: 9999px; filter: blur(90px); opacity: .2; pointer-events: none; animation: fq-drift 10s ease-in-out infinite alternate; }
@keyframes fq-open { from { opacity: 0; transform: translateY(-12px); } }
@keyframes fq-drift { to { transform: translate(60px, 60px) scale(1.3); } }
@media (prefers-reduced-motion: reduce) {
  .fq-in { opacity: 1; transform: none; transition: none; }
  .fq-item[open] .fq-answer, .fq-blob { animation: none; }
}
.hl::after { content: ''; display: block; width: 6rem; height: 4px; margin: .75rem auto 0; border-radius: 99px; background: linear-gradient(90deg, #ffa914, #ff5fa2, #6c3bff, #ffa914); background-size: 200% 100%; animation: hl-run 2.5s linear infinite; }
@keyframes hl-run { to { background-position: 200% 0; } }
@media (min-width: 768px) { h2.hl { white-space: nowrap; font-size: min(3.5rem, 6cqi); line-height: 1.2; } }
@media (prefers-reduced-motion: reduce) { .hl::after { animation: none; } }
`

export default function Faq() {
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
      { threshold: 0.05 }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className={`${show ? 'fq-show' : ''} relative isolate overflow-hidden py-16 text-navy sm:py-24`}>
      <style>{css}</style>
      <div aria-hidden="true" className="fq-blob -left-24 top-10 -z-10 h-72 w-72 bg-violet" />
      <div aria-hidden="true" className="fq-blob -right-24 bottom-10 -z-10 h-72 w-72 bg-pink" style={{ animationDelay: '-5s' }} />

      <div className="wrap !max-w-3xl">
        <div style={{ containerType: 'inline-size' }}>
          <h2 className="hl fq-in mb-8 text-balance text-center text-3xl sm:text-5xl">Frequently asked questions</h2>
        </div>
        <div className="space-y-3">
          {questions.map(([q, a], i) => (
            <div key={q} className="fq-in" style={{ transitionDelay: `${i * 0.07}s` }}>
              <details name="faq" className="fq-item group rounded-2xl border-2 border-navy/10 bg-white shadow-sm transition-all duration-300 open:border-violet open:shadow-xl hover:border-violet/50">
                <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-bold leading-snug sm:px-6 sm:text-lg">
                  {q}
                  <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pink/10 text-2xl leading-none text-pink transition duration-300 group-open:rotate-45 group-open:bg-violet group-open:text-white">+</span>
                </summary>
                <p className="fq-answer px-4 pb-5 text-sm leading-relaxed sm:px-6 sm:text-base">{a}</p>
              </details>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}