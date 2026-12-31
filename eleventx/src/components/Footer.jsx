import { ArrowUp, FileText, Mail, Shield } from 'lucide-react'
import Logo from './Logo'
import { SITE } from '../config/site'

const links = [
  [Shield, 'Privacy Policy', SITE.privacyUrl],
  [FileText, 'Terms & Conditions', SITE.termsUrl],
  [Mail, 'Contact', 'mailto:' + SITE.email],
]
const words = ['Learn.', 'Ask.', 'Connect.', 'Grow.']

const css = `
.ft-line { background: linear-gradient(90deg, #ffa914, #ff5fa2, #6c3bff, #ffa914); background-size: 200% 100%; animation: ft-run 3s linear infinite; }
.ft-glow { position: absolute; border-radius: 99px; filter: blur(90px); opacity: .28; pointer-events: none; animation: ft-drift 10s ease-in-out infinite alternate; }
.ft-word { animation: ft-wave 3.2s ease-in-out infinite; display: inline-block; }
@keyframes ft-run { to { background-position: 200% 0; } }
@keyframes ft-drift { to { transform: translate(80px, 20px) scale(1.3); } }
@keyframes ft-wave { 12% { transform: translateY(-6px); color: #ffa914; } 25% { transform: none; } }
@media (prefers-reduced-motion: reduce) { .ft-line, .ft-glow, .ft-word { animation: none; } }
`

export default function Footer() {
  const toTop = () => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' })
  }

  return (
    <footer className="relative isolate overflow-hidden bg-navy px-5 pb-8 pt-12 text-center text-sm text-white">
      <style>{css}</style>
      <div aria-hidden="true" className="ft-line absolute inset-x-0 top-0 h-1" />
      <div aria-hidden="true" className="ft-glow -left-20 top-0 -z-10 h-56 w-56 bg-violet" />
      <div aria-hidden="true" className="ft-glow -right-20 bottom-0 -z-10 h-56 w-56 bg-pink" style={{ animationDelay: '-5s' }} />

      <div className="flex justify-center"><Logo light /></div>
      <p className="mx-auto mt-4 max-w-md text-balance text-base sm:text-lg">
        Where Event Professionals Learn, Connect &amp; Grow.
      </p>
      <p aria-hidden="true" className="mt-4 flex flex-wrap justify-center gap-x-3 font-display text-xl font-bold sm:text-2xl">
        {words.map((w, i) => (
          <span key={w} className="ft-word" style={{ animationDelay: `${i * 0.4}s` }}>{w}</span>
        ))}
      </p>

      <nav className="mx-auto mt-8 flex max-w-xs flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
        {links.map(([Icon, label, href]) => (
          <a key={label} href={href} className="flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 transition duration-300 hover:-translate-y-1 hover:border-orange hover:bg-orange hover:text-navy">
            <Icon aria-hidden="true" className="h-4 w-4" />
            {label}
          </a>
        ))}
      </nav>

      <button type="button" onClick={toTop} className="mx-auto mt-8 flex min-h-[44px] items-center gap-2 border-t border-white/15 px-6 pt-4 font-bold hover:text-orange">
        <ArrowUp aria-hidden="true" className="h-4 w-4" />
        Back to top
      </button>
    </footer>
  )
}