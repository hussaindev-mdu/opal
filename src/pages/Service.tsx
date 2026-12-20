import { Link } from 'react-router-dom'
import { Calendar, ClipboardCheck, Clock, FileCheck2, Wrench } from 'lucide-react'
import { useSEO } from '../hooks/useSEO'
import { site } from '../data/site'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import CtaBand from '../components/CtaBand'

// Wording is deliberately general. No timelines, response times or prices are promised here.
const services = [
  {
    icon: Wrench,
    title: 'Installation',
    text: 'Our team installs your scale at the place where it will be used, levels it, and checks it before handing it over.',
  },
  {
    icon: ClipboardCheck,
    title: 'Calibration',
    text: 'Calibration checks that your scale reads correctly against known weights, so trade and inventory readings can be trusted.',
  },
  {
    icon: FileCheck2,
    title: 'Stamping & verification',
    text: 'Support for stamping and verification under the Legal Metrology rules that apply to weighing used in trade.',
  },
  {
    icon: Calendar,
    title: 'Annual maintenance (AMC)',
    text: 'A maintenance arrangement that keeps your equipment in service through the year, with planned checks and support when you need it.',
  },
  {
    icon: Clock,
    title: '1-year warranty',
    text: 'Products carry a 1-year warranty. Ask us for the warranty terms that apply to the model you are buying.',
  },
]

export default function Service() {
  useSEO('Service & Support', 'Installation, calibration, stamping and verification support, annual maintenance and warranty for OPAL Scales weighing equipment.')

  return (
    <>
      <section className="border-b border-opal-line bg-white">
        <div className="container-x py-14 md:py-20">
          <SectionHeading eyebrow="Service & support" title="Support that keeps your scale right">
            Sales are only the start. Installation, calibration and verification support, and quality service support after that, are part of every OPAL relationship.
          </SectionHeading>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon
            return (
              <Reveal key={s.title} delay={i * 0.04} className="card flex flex-col gap-4 p-7">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-royal-50 text-royal-800">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <h2 className="text-xl font-bold">{s.title}</h2>
                <p className="text-sm leading-relaxed text-opal-muted">{s.text}</p>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-2xl font-bold">How a service request works</h2>
            <ol className="mt-6 space-y-4">
              {[
                'Tell us the model, the location and what is wrong, or what service you need.',
                'We confirm the visit and the scope of work with you.',
                'Our team attends, carries out the work, and explains what was done.',
              ].map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-royal-800 text-sm font-bold text-white">{i + 1}</span>
                  <span className="pt-1 text-opal-ink/90">{step}</span>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={0.05} className="card p-7">
            <h2 className="text-xl font-bold">Contact the service team</h2>
            <p className="mt-2 text-sm text-opal-muted">Call or WhatsApp for service requests, AMC enquiries and warranty questions.</p>
            <div className="mt-5 grid gap-3">
              {site.phones.map((p, i) => (
                <a key={p} href={`tel:${site.phoneLinks[i]}`} className="btn-ghost w-full">{p}</a>
              ))}
              <Link to="/contact" className="btn-primary w-full">Send a service enquiry</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand title="Keep your weighing equipment in service" text="Ask about installation, calibration or an annual maintenance plan." />
    </>
  )
}
