import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon'
import { site, whatsappLink } from '../data/site'
import { products } from '../data/products'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="on-dark bg-royal-900 text-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo />
          <p className="font-display text-lg font-semibold text-opal-yellow">{site.tagline}</p>
          <p className="text-sm text-white/75">{site.secondaryLine}</p>
          <p className="text-sm text-white/75">{site.cardLine}</p>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-white/60">Quick links</h2>
          <ul className="space-y-1 text-sm">
            {[
              ['/', 'Home'],
              ['/products', 'Products'],
              ['/industries', 'Industries'],
              ['/service', 'Service & Support'],
              ['/about', 'About'],
              ['/contact', 'Contact'],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="flex min-h-[44px] items-center text-white/85 hover:text-opal-yellow">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-white/60">Products</h2>
          <ul className="space-y-1 text-sm">
            {products.slice(0, 6).map((p) => (
              <li key={p.slug}>
                <Link to={`/products/${p.slug}`} className="flex min-h-[44px] items-center text-white/85 hover:text-opal-yellow">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4 text-sm">
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-white/60">Contact</h2>
          <p className="flex gap-2 text-white/85">
            <MapPin size={18} className="mt-0.5 shrink-0 text-opal-yellow" aria-hidden="true" />
            <span>{site.address.en}</span>
          </p>
          <p className="text-white/85">
            Contact: <span className="font-semibold text-white">{site.contactPerson.name}</span>
            <a
              href={`tel:${site.contactPerson.phoneLink}`}
              className="flex min-h-[44px] items-center gap-2 text-white/85 hover:text-opal-yellow"
            >
              <Phone size={16} aria-hidden="true" /> {site.contactPerson.phone}
            </a>
          </p>
          <ul className="space-y-1">
            {site.phones.map((p, i) =>
              // The contact person's number is already shown above, so don't repeat it.
              p === site.contactPerson.phone ? null : (
                <li key={p}>
                  <a href={`tel:${site.phoneLinks[i]}`} className="flex min-h-[44px] items-center gap-2 text-white/85 hover:text-opal-yellow">
                    <Phone size={16} aria-hidden="true" /> {p}
                  </a>
                </li>
              ),
            )}
            <li>
              <a href={whatsappLink('Hello OPAL Scales, I would like to enquire.')} className="flex min-h-[44px] items-center gap-2 text-white/85 hover:text-opal-yellow" target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={16} /> WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex min-h-[44px] items-center gap-2 break-all text-white/85 hover:text-opal-yellow">
                <Mail size={16} aria-hidden="true" /> {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>{site.copyright}</p>
          <p>
            Website by{' '}
            <span className="font-semibold text-white/85">SemmAi</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
