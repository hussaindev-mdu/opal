import { useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Award, BadgeCheck, Clock, Headset, ArrowRight, ShieldCheck, Wrench, Phone, MapPin, Mail } from 'lucide-react'
import { useSEO } from '../hooks/useSEO'
import { site } from '../data/site'
import { products, type ProductCategory } from '../data/products'
import { industries } from '../data/industries'
import ScrollHero from '../components/ScrollHero'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import CtaBand from '../components/CtaBand'
import ProductImage from '../components/ProductImage'

const categoryBlurb: Record<ProductCategory, string> = {
  Precision: 'Jewellery and laboratory balances with stable, draft-shielded readings.',
  Commercial: 'Table top and heavy-duty counter scales for shops and markets.',
  Industrial: 'Bench, platform, ramp and weighbridge scales for workshops and yards.',
  Allied: 'Currency counting, billing and sealing machines for the counter and packing table.',
}

const productBySlug = (slug: string) => products.find((p) => p.slug === slug)!

/** Animated stats strip. Numbers are only the client's: 31 years and 1-year warranty count up; ISO and Govt are shown as text. */
function StatsStrip() {
  const ref = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      const counters = gsap.utils.toArray<HTMLElement>('[data-count]', ref.current)
      counters.forEach((el) => {
        const target = Number(el.dataset.count)
        const obj = { v: 0 }
        gsap.to(obj, {
          v: target,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.v))
          },
        })
      })
      gsap.from('[data-stat]', {
        opacity: 0,
        y: 16,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
      })
    },
    { scope: ref },
  )

  const stats = [
    { icon: Clock, value: '31', suffix: ' years', label: 'in service', count: 31 },
    { icon: Award, value: 'ISO 9001:2015', suffix: '', label: 'certified company' },
    { icon: ShieldCheck, value: 'Govt.', suffix: ' approved', label: 'Legal Metrology' },
    { icon: BadgeCheck, value: '1', suffix: '-year', label: 'warranty', count: 1 },
  ]

  return (
    <section ref={ref} aria-label="Key facts" className="relative overflow-hidden bg-royal-900 text-white">
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden="true" />
      <div className="container-x relative grid grid-cols-2 divide-x divide-y divide-white/10 border-y border-white/10 lg:grid-cols-4 lg:divide-y-0">
        {stats.map((s) => {
          const Icon = s.icon
          return (
            <div key={s.label} data-stat className="flex flex-col gap-3 px-4 py-8 md:px-8 md:py-10">
              <Icon size={18} className="text-opal-yellow" aria-hidden="true" />
              <p className="font-display text-3xl font-bold tracking-[-0.02em] md:text-4xl">
                {s.count !== undefined ? (
                  <>
                    <span data-count={s.count}>{s.count}</span>
                    {s.suffix}
                  </>
                ) : (
                  <>
                    {s.value}
                    {s.suffix}
                  </>
                )}
              </p>
              <p className="text-sm text-white/65">{s.label}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

/** Bento product grid: large tiles for Weighbridges and Platform Scales, then the four families. */
function ProductBento() {
  const weighbridge = productBySlug('concrete-weighbridges')
  const platform = productBySlug('platform-scales')
  const tile = 'group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.06] motion-reduce:transform-none'

  return (
    <section className="relative overflow-hidden bg-royal-900 py-20 text-white md:py-28">
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden="true" />
      <div className="container-x relative">
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-opal-yellow">Our range</p>
          <h2 className="max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] md:text-6xl">
            Ten products, four families.
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-white/70">
            From a jewellery balance on the counter to a concrete weighbridge at the gate, every OPAL product is chosen for the job it does.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3 md:grid-rows-[auto_auto_auto]">
          <Reveal className="md:col-span-2 md:row-span-2">
            <Link to={`/products/${weighbridge.slug}`} className={`${tile} min-h-[340px] md:min-h-[520px]`}>
              <div className="absolute inset-0 bg-gradient-to-br from-royal-700/40 to-transparent" aria-hidden="true" />
              <ProductImage src={weighbridge.image} alt={`${weighbridge.name} product photo`} className="absolute inset-x-6 top-6 h-[60%] w-[calc(100%-3rem)] opacity-90 transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none" />
              <div className="relative mt-auto">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">{weighbridge.category}</p>
                <h3 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] md:text-4xl">{weighbridge.name}</h3>
                <p className="mt-2 max-w-md text-white/70">{weighbridge.short}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-opal-yellow">
                  View details <ArrowRight size={16} aria-hidden="true" />
                </span>
              </div>
            </Link>
          </Reveal>

          <Reveal delay={0.05}>
            <Link to={`/products/${platform.slug}`} className={`${tile} min-h-[240px]`}>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">{platform.category}</p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em]">{platform.name}</h3>
                <p className="mt-2 text-sm text-white/70">{platform.short}</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-opal-yellow">
                View details <ArrowRight size={16} aria-hidden="true" />
              </span>
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <Link to={`/products?filter=Precision`} className={`${tile} min-h-[240px]`}>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
                  {products.filter((p) => p.category === 'Precision').length} products
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em]">Precision</h3>
                <p className="mt-2 text-sm text-white/70">{categoryBlurb.Precision}</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-opal-yellow">
                Browse Precision <ArrowRight size={16} aria-hidden="true" />
              </span>
            </Link>
          </Reveal>

          {(['Commercial', 'Industrial', 'Allied'] as ProductCategory[]).map((cat, i) => (
            <Reveal key={cat} delay={0.12 + i * 0.04}>
              <Link to={`/products?filter=${cat}`} className={`${tile} min-h-[220px]`}>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
                    {products.filter((p) => p.category === cat).length} products
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em]">{cat}</h3>
                  <p className="mt-2 text-sm text-white/70">{categoryBlurb[cat]}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-opal-yellow">
                  Browse {cat} <ArrowRight size={16} aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  useSEO('Precision Weighing Scales', 'OPAL Scales by Wellworth Electronics, Salem. Jewellery, table top, bench, platform, floor ramp and weighbridge scales. 31 years in service, ISO 9001:2015 certified.')

  return (
    <>
      <ScrollHero />
      <StatsStrip />
      <ProductBento />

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
                  className="flex h-full flex-col gap-3 rounded-2xl border border-opal-line p-6 transition-colors duration-200 hover:border-royal-400 hover:bg-royal-50"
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
              <p className="mt-2 text-sm text-opal-muted">Installation, calibration and verification support from a team that knows the equipment it sells.</p>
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
