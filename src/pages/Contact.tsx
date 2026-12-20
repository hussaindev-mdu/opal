import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone, Send, User } from 'lucide-react'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { useSEO } from '../hooks/useSEO'
import { site, whatsappLink } from '../data/site'
import { products } from '../data/products'
import SectionHeading from '../components/SectionHeading'

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.address.mapQuery)}&output=embed`

export default function Contact() {
  useSEO('Contact', 'Contact OPAL Scales, Opal Towers, Fort Main Road, Shevapet, Salem. Call, WhatsApp or send an enquiry.')

  const [form, setForm] = useState({ name: '', phone: '', product: '', message: '' })
  const [error, setError] = useState('')

  const update = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim()) {
      setError('Please add your name and phone number so we can reply.')
      return
    }
    setError('')
    const lines = [
      'Hello OPAL Scales, I would like to enquire.',
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      form.product ? `Product: ${form.product}` : '',
      form.message.trim() ? `Message: ${form.message.trim()}` : '',
    ].filter(Boolean)
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
  }

  const field = 'mt-1.5 block w-full min-h-[44px] rounded-[10px] border border-opal-line bg-white px-3.5 py-2.5 text-base text-opal-ink placeholder:text-opal-muted/70 focus:border-royal-600 focus:outline-none focus:ring-2 focus:ring-royal-200'

  return (
    <>
      <section className="border-b border-opal-line bg-white">
        <div className="container-x py-14 md:py-20">
          <SectionHeading eyebrow="Contact" title="Talk to OPAL Scales">
            Call, WhatsApp or send an enquiry. We reply on working days.
          </SectionHeading>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <div className="space-y-6">
            <div className="card p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold">
                <User size={20} className="text-opal-red" aria-hidden="true" /> Contact person
              </h2>
              <p className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] text-royal-800">{site.contactPerson.name}</p>
              <a
                href={`tel:${site.contactPerson.phoneLink}`}
                className="mt-1 inline-flex min-h-[44px] items-center gap-2 text-lg font-semibold text-royal-800 hover:text-opal-red"
              >
                <Phone size={18} aria-hidden="true" /> {site.contactPerson.phone}
              </a>
            </div>

            <div className="card p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold">
                <MapPin size={20} className="text-opal-red" aria-hidden="true" /> Address
              </h2>
              <p className="mt-3 leading-relaxed">{site.address.en}</p>
              <p lang="ta" className="mt-3 leading-relaxed text-opal-ink/85">{site.address.ta}</p>
            </div>

            <div className="card p-6">
              <h2 className="text-lg font-bold">Call or WhatsApp</h2>
              <div className="mt-4 grid gap-3">
                {site.phones.map((p, i) =>
                  // The contact person's number is already shown in the card above, so don't repeat it.
                  p === site.contactPerson.phone ? null : (
                    <a key={p} href={`tel:${site.phoneLinks[i]}`} className="btn-ghost w-full">
                      <Phone size={18} aria-hidden="true" /> {p}
                    </a>
                  ),
                )}
              </div>
              <a
                href={whatsappLink('Hello OPAL Scales, I would like to enquire.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-3 w-full"
              >
                <WhatsAppIcon size={18} /> Chat on WhatsApp
              </a>
              <a href={`mailto:${site.email}`} className="mt-4 flex min-h-[44px] items-center gap-2 break-all font-semibold text-royal-800 hover:underline">
                <Mail size={18} aria-hidden="true" /> {site.email}
              </a>
            </div>

            <div className="overflow-hidden rounded-xl border border-opal-line bg-white shadow-card">
              <iframe
                title="Map showing OPAL Scales, Opal Towers, Fort Main Road, Shevapet, Salem"
                src={mapSrc}
                className="h-72 w-full border-0 md:h-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          <form onSubmit={submit} className="card h-fit p-6 md:p-8" noValidate>
            <h2 className="text-2xl font-bold">Send an enquiry</h2>
            <p className="mt-2 text-sm text-opal-muted">
              Your enquiry opens in WhatsApp with the details filled in. Send it to confirm.
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <label htmlFor="name" className="text-sm font-semibold">Name <span className="text-opal-red" aria-hidden="true">*</span></label>
                <input id="name" name="name" autoComplete="name" required value={form.name} onChange={update('name')} className={field} placeholder="Your name" />
              </div>
              <div>
                <label htmlFor="phone" className="text-sm font-semibold">Phone <span className="text-opal-red" aria-hidden="true">*</span></label>
                <input id="phone" name="phone" type="tel" autoComplete="tel" required value={form.phone} onChange={update('phone')} className={field} placeholder="Your phone number" />
              </div>
              <div>
                <label htmlFor="product" className="text-sm font-semibold">Product of interest</label>
                <select id="product" name="product" value={form.product} onChange={update('product')} className={field}>
                  <option value="">Select a product (optional)</option>
                  {products.map((p) => (
                    <option key={p.slug} value={p.name}>{p.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="message" className="text-sm font-semibold">Message</label>
                <textarea id="message" name="message" rows={4} value={form.message} onChange={update('message')} className={field} placeholder="Capacity, location, quantity, or anything else" />
              </div>

              {error && (
                <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-opal-red-dark">{error}</p>
              )}

              <button type="submit" className="btn-primary w-full">
                <Send size={18} aria-hidden="true" /> Send via WhatsApp
              </button>
              <p className="text-xs text-opal-muted">
                Prefer a call? <Link to="/products" className="font-semibold text-royal-800 underline-offset-4 hover:underline">Browse products</Link> first, or call one of the numbers on the left.
              </p>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}
