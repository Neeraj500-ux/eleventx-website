import p from '../assets/images/founder.jpg'
import {SITE} from '../config/site'
import {Join,Reveal} from '../components/ui'
export default function Founder(){return <section className="bg-navy text-white"><div className="slash -left-10 top-0 h-full w-60 bg-pink/40"/><div className="wrap grid gap-6 md:grid-cols-[2fr_3fr]"><Reveal><img src={p} loading="lazy" alt="Rajesh Dalvi, founder of Elevent X" className="cut h-80 w-full object-cover object-[50%_20%] md:h-full"/></Reveal><div>
<h2>Built by Someone Who Has Lived the Journey.</h2><p className="mt-3 font-bold text-orange">Rajesh Dalvi | Founder – Elevent X</p>
<p className="mt-3"><b className="font-display text-6xl text-orange">20+</b> years in the events industry</p><p className="text-sm">Rajesh has grown from on-ground operations to senior leadership, turning experience into expertise.</p>
<p className="my-4 font-display text-xl">Core technical production team, <span className="text-pink">Delhi 2010 Commonwealth Games</span> ceremonies.</p>
<p className="text-sm">Leadership roles at <b>Wizcraft, Reliance Jio and NODWIN Gaming</b>. Led teams and multi-crore projects across <b>India, the US, Europe and Southeast Asia</b>.</p>
<p className="mt-2 text-sm">Notable projects: EVO Singapore, BGMI Pro Series, Red Bull IPs, Auto Expo and EY Entrepreneur of the Year.</p>
<p className="mt-2 text-sm text-white/70">Expertise in event operations, technical production, artist management, project management, IP creation and business strategy.</p>
<h3 className="mt-4 text-lg">The Mission Behind Elevent X</h3><p className="text-sm">Having lived the challenges of the events industry, Rajesh understands what it takes to grow beyond execution. His mission is to help event professionals become more skilled, confident, recognised and valuable. Elevent X is where his experience meets his passion for empowering the next generation.</p>
{SITE.videoUrl&&<video controls preload="none" src={SITE.videoUrl} className="mt-4 w-full"/>}</div></div></section>}
