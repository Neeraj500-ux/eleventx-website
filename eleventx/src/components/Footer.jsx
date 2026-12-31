import Logo from './Logo'
import {SITE} from '../config/site'
export default function Footer(){return <footer className="bg-navy px-5 py-8 text-center text-sm text-white"><Logo light/><p>Where Event Professionals Learn, Connect &amp; Grow.</p><nav className="mt-3 flex justify-center gap-5 underline"><a href={SITE.privacyUrl}>Privacy Policy</a><a href={SITE.termsUrl}>Terms &amp; Conditions</a><a href={'mailto:'+SITE.email}>Contact</a></nav></footer>}
