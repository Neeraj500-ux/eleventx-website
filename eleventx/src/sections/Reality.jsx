import {useState} from 'react'
import {Check} from 'lucide-react'
import {Join,Reveal} from '../components/ui'
const L=['You’re always busy, but feel stuck in your career.','You deliver great events, but don’t get enough recognition.','You’re unsure which skills to develop next.','You’re ready for more responsibility, but don’t know how to take the next step.']
export default function Reality(){const [on,set]=useState([])
return <section id="reality" className="bg-gradient-to-br from-[#1b0750] to-[#4a0d67] text-white">
<div aria-hidden className="absolute inset-x-0 bottom-0 flex h-24 items-end gap-1 opacity-25">{Array.from({length:48},(_,i)=><i key={i} className="bar flex-1 bg-gradient-to-t from-pink to-orange" style={{height:25+(i*37)%75+'%',animationDelay:-(i%9)/6+'s'}}/>)}</div>
<div className="wrap grid gap-6 md:grid-cols-2"><h2>You entered the event industry to build a career. <span className="text-pink">Not just to stay busy.</span></h2><div>
<p className="mb-2 text-sm text-white/70" aria-live="polite">{on.length?on.length+' of 4 sound like you':'Tap the ones that sound like you'}</p>
{L.map((t,i)=><button key={t} aria-pressed={on.includes(i)} onClick={()=>set(on.includes(i)?on.filter(x=>x!==i):[...on,i])} className={'cut mb-2 flex w-full gap-3 p-3 text-left text-sm transition '+(on.includes(i)?'bg-orange text-navy font-bold':'bg-white/10 hover:bg-white/20')}><Check size={18} className="shrink-0"/>{t}</button>)}
<p className="mt-4 text-xl font-bold">Working more does not automatically mean <span className="text-orange">growing more.</span></p></div></div></section>}
