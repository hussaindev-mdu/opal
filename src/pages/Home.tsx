import { lazy, Suspense, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Award, BadgeCheck, Clock, Headset, ArrowRight, ShieldCheck, Wrench, Phone, MapPin, Mail } from 'lucide-react'
import { useSEO } from '../hooks/useSEO'
import { site } from '../data/site'
import { PRODUCT_CATEGORIES, products } from '../data/products'
import { industries } from '../data/industries'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import CtaBand from '../components/CtaBand'

// The 3D canvas is lazy-loaded so three.js only downloads when the hero is actually shown.
const HeroCanvas = lazy(() => import('../components/Hero3D'))

const trustIcons = [Clock, Award, ShieldCheck, BadgeCheck]

const categoryBlurb: Record<string, string> = {
  Precision: 'Jewellery and laboratory balances with stable, draft-shielded readings.',
  Commercial: 'Table top and heavy-duty counter scales for shops and markets.',
  Industrial: 'Bench, platform, ramp and weighbridge scales for workshops and yards.',
  Allied: 'Currency counting, billing and sealing machines for the counter and packing table.',
}

/** Static poster used on mobile, low-end devices and when motion is reduced. */
function HeroPoster() {
  return (
    <div className="relative flex h-full min-h-[300px] w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-royal-700 to-royal-900">
      <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:24px_24px]" aria-hidden="true" />
      <div className="relative w-64 rounded-xl border border-white/10 bg-royal-900/80 p-5 text-center shadow-lift">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">Platform scale · display</p>
        <p className="mt-3 font-mono text-5xl font-bold text-[#5dff96]">12.50</p>
        <p className="font-mono text-sm text-[#2bd66b]">kg</p>
        <div className="mt-4 h-1.5 w-full rounded-full bg-white/10">
          <div className="h-full w-3/4 rounded-full bg-opal-yellow" />
        </div>
      </div>
    </div>
  )
}

function useHeroMode() {
  const [mode, setMode] = useState<'poster' | 'canvas'>('poster')
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1024px)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const lowEnd = (navigator.hardwareConcurrency ?? 8) <= 4
    setMode(wide && !reduce && !lowEnd ? 'canvas' : 'poster')
  }, [])
  return mode
}

export default function Home() {
  useSEO('Precision Weighing Scales', 'OPAL Scales by Wellworth Electronics, Salem. Jewellery, table top, bench, platform, floor ramp and weighbridge scales. 31 years in service, ISO 9001:2015 certified.')
  const heroMode = useHeroMode()

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-royal-800 text-white">
        <div className="absolute inset-0 opacity-[0.06] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:22px_22px]" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-10 py-14 md:py-20 lg:grid-cols-2 lg:gap-6">
          <div className="animate-[rise_500ms_ease-out_both] motion-reduce:animate-none">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-opal-yellow px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-royal-900">
              31 years in service · Salem
            </p>
            <h1 className="font-display text-4xl font-extrabold leading-[1.05] text-white md:text-6xl">
              {site.tagline}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/85 md:text-xl">{site.secondaryLine}.</p>
            <p className="mt-3 max-w-xl text-base text-white/70">
              Scales and weighing systems for retail trade, industrial use, logistics and laboratories. Government approved and backed by a 1-year warranty.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="btn-primary">Get a Quote</Link>
              <Link to="/products" className="btn-ghost border-white/30 bg-transparent text-white hover:bg-white/10">
                Explore products <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="relative h-[340px] w-full md:h-[460px] lg:h-[520px]">
            {heroMode === 'canvas' ? (
              <Suspense fallback={<HeroPoster />}>
                <div className="h-full w-full">
                  <HeroCanvas />
                </div>
              </Suspense>
            ) : (
              <HeroPoster />
            )}
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section aria-label="Trust markers" className="border-b border-opal-line bg-white">
        <div className="container-x grid grid-cols-2 gap-6 py-8 lg:grid-cols-4">
          {site.trust.map((t, i) => {
            const Icon = trustIcons[i]
            return (
              <div key={t.label} className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-opal-yellow text-royal-900">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-lg font-bold text-royal-800">{t.label}</p>
                  <p className="text-sm text-opal-muted">{t.detail}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* PRODUCT CATEGORIES */}
      <section className="section">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="Our range" title="Ten products, four families">
              From a jewellery balance on the counter to a concrete weighbridge at the gate, every OPAL product is chosen for the job it does.
            </SectionHeading>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCT_CATEGORIES.map((cat, i) => {
              const count = products.filter((p) => p.category === cat).length
              return (
                <Reveal key={cat} delay={i * 0.05}>
                  <Link
                    to={`/products?filter=${cat}`}
                    className="card group flex h-full flex-col gap-3 p-6 transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-lift motion-reduce:transform-none"
                  >
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-royal-600">{count} {count === 1 ? 'product' : 'products'}</span>
                    <h3 className="text-xl font-bold">{cat}</h3>
                    <p className="text-sm leading-relaxed text-opal-muted">{categoryBlurb[cat]}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-royal-800 group-hover:text-opal-red">
                      Browse {cat} <ArrowRight size={16} aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="section bg-white">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="Industries" title="Built for the places where weight matters" />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {industries.map((ind, i) => (
              <Reveal key={ind.slug} delay={i * 0.05}>
                <Link
                  to={`/industries#${ind.slug}`}
                  className="flex h-full flex-col gap-3 rounded-xl border border-opal-line p-6 transition-colors duration-200 hover:border-royal-400 hover:bg-royal-50"
                >
                  <h3 className="text-lg font-bold">{ind.name}</h3>
                  <p className="text-sm leading-relaxed text-opal-muted">{ind.blurb}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US · bento */}
      <section className="section">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="Why OPAL" title="Why businesses choose OPAL Scales" />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <Reveal className="card md:col-span-2 p-8">
              <p className="font-display text-5xl font-extrabold text-royal-800">31 years</p>
              <h3 className="mt-3 text-xl font-bold">A long record of weighing work</h3>
              <p className="mt-2 max-w-xl text-opal-muted">
                Wellworth Electronics has been in service for 31 years, serving shops, factories, logistics operators and laboratories from Salem.
              </p>
            </Reveal>
            <Reveal delay={0.05} className="card p-8">
              <Award className="text-royal-800" size={30} aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold">ISO 9001:2015</h3>
              <p className="mt-2 text-sm text-opal-muted">Certified company, with quality management built into how we work.</p>
            </Reveal>
            <Reveal delay={0.05} className="card p-8">
              <ShieldCheck className="text-royal-800" size={30} aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold">Government approved</h3>
              <p className="mt-2 text-sm text-opal-muted">Govt. approved (Legal Metrology), for weighing used in trade.</p>
            </Reveal>
            <Reveal delay={0.1} className="card p-8">
              <Clock className="text-royal-800" size={30} aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold">1-year warranty</h3>
              <p className="mt-2 text-sm text-opal-muted">Clear warranty cover on our products, so you can buy with confidence.</p>
            </Reveal>
            <Reveal delay={0.15} className="card p-8">
              <Headset className="text-royal-800" size={30} aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold">Quality service support</h3>
              <p className="mt-2 max-w-xl text-sm text-opal-muted">
                Installation, calibration and verification support from a team that knows the equipment it sells.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVICE & CALIBRATION */}
      <section className="section bg-white">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Service & calibration" title="Scales that stay accurate after installation">
              A scale is only useful while it is right. Our service team covers installation, calibration, stamping and verification support, and annual maintenance.
            </SectionHeading>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/service" className="btn-ghost">
                <Wrench size={18} aria-hidden="true" /> See service & support
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {['Installation', 'Calibration', 'Stamping & verification', 'Annual maintenance (AMC)'].map((item) => (
                <li key={item} className="flex items-center gap-3 rounded-xl border border-opal-line bg-opal-mist p-4 font-semibold text-royal-800">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-royal-600" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaBand />

      {/* CONTACT PREVIEW */}
      <section className="section">
        <div className="container-x grid gap-8 lg:grid-cols-3">
          <Reveal className="lg:col-span-1">
            <SectionHeading eyebrow="Visit or call" title="We are in Salem" />
          </Reveal>
          <Reveal delay={0.05} className="card flex gap-3 p-6 lg:col-span-1">
            <MapPin className="mt-0.5 shrink-0 text-opal-red" size={20} aria-hidden="true" />
            <div>
              <p className="font-semibold">Address</p>
              <p className="mt-1 text-sm text-opal-muted">{site.address.en}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="card grid gap-4 p-6 lg:col-span-1">
            {site.phones.map((p, i) => (
              <a key={p} href={`tel:${site.phoneLinks[i]}`} className="flex min-h-[44px] items-center gap-3 font-semibold text-royal-800 hover:text-opal-red">
                <Phone size={18} aria-hidden="true" /> {p}
              </a>
            ))}
            <a href={`mailto:${site.email}`} className="flex min-h-[44px] items-center gap-3 break-all font-semibold text-royal-800 hover:text-opal-red">
              <Mail size={18} aria-hidden="true" /> {site.email}
            </a>
            <Link to="/contact" className="btn-primary mt-2">Send an enquiry</Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
