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
    <section aria-labelledby="cta-band-title" className="on-dark relative overflow-hidden bg-royal-900 text-white">
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden="true" />
      <div className="container-x relative flex flex-col items-start justify-between gap-6 py-16 md:flex-row md:py-20 md:items-center">
        <div className="max-w-2xl">
          <h2 id="cta-band-title" className="text-3xl font-bold tracking-[-0.03em] text-white md:text-5xl">{title}</h2>
          <p className="mt-3 text-white/75">{text}</p>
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
