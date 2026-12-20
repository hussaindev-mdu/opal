import { Link } from 'react-router-dom'
import { Phone } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'
import { site, whatsappLink } from '../data/site'

export default function CtaBand({
  title = 'Need a scale that fits your counter, floor or yard?',
  text = 'Tell us what you weigh and how often. We will suggest the right model and send a quote.',
}: {
  title?: string
  text?: string
}) {
  return (
    <section aria-labelledby="cta-band-title" className="bg-royal-800 text-white">
      <div className="container-x flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <h2 id="cta-band-title" className="text-2xl font-bold text-white md:text-3xl">{title}</h2>
          <p className="mt-3 text-white/80">{text}</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">
          <Link to="/contact" className="btn-primary">Get a Quote</Link>
          <a
            href={whatsappLink('Hello OPAL Scales, I would like a quote.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost border-white/30 bg-transparent text-white hover:bg-white/10"
          >
            <WhatsAppIcon size={18} /> WhatsApp us
          </a>
          <a href={`tel:${site.phoneLinks[0]}`} className="btn-ghost border-white/30 bg-transparent text-white hover:bg-white/10">
            <Phone size={18} aria-hidden="true" /> Call {site.phones[0]}
          </a>
        </div>
      </div>
    </section>
  )
}
