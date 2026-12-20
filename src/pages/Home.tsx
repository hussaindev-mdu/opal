import { useRef, type MouseEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Award, BadgeCheck, Clock, Headset, ArrowRight, ArrowUpRight, ShieldCheck, Wrench, Phone, MapPin, Mail } from 'lucide-react'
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
const countIn = (cat: ProductCategory) => products.filter((p) => p.category === cat).length

/** Animated stats strip. Only the client's figures: 31 years and 1-year warranty count up; ISO and Govt are text. */
function StatsStrip() {
  const ref = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>('[data-count]', ref.current).forEach((el) => {
        const obj = { v: 0 }
        gsap.to(obj, {
          v: Number(el.dataset.count),
          duration: 1.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.v))
          },
        })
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
    <section ref={ref} aria-label="Key facts" className="on-dark relative overflow-hidden bg-royal-900 text-white">
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden="true" />
      <div className="container-x relative grid grid-cols-2 divide-x divide-y divide-white/10 border-y border-white/10 lg:grid-cols-4 lg:divide-y-0">
        {stats.map((s) => {
          const Icon = s.icon
          return (
            <div key={s.label} className="flex flex-col gap-3 px-4 py-8 md:px-8 md:py-10">
              <Icon size={18} className="text-opal-yellow" aria-hidden="true" />
              <p className="font-display text-3xl font-bold tracking-[-0.02em] tabular-nums md:text-4xl">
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
              <p className="text-sm text-white/70">{s.label}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

/** Tile that stays still on hover. A cursor-following light and its child elements carry the motion. */
function BentoTile({ to, className = '', children }: { to: string; className?: string; children: ReactNode }) {
  const onMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <Link to={to} onMouseMove={onMove} className={`bento-tile group ${className}`}>
      {children}
    </Link>
  )
}

const TileLink = ({ children }: { children: ReactNode }) => (
  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-opal-yellow">
    {children}
    <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
  </span>
)

/** Bento product grid: large tiles for Weighbridges and Platform Scales, then the four families. */
function ProductBento() {
  const weighbridge = productBySlug('concrete-weighbridges')
  const platform = productBySlug('platform-scales')

  return (
    <section className="on-dark relative overflow-hidden bg-royal-900 py-20 text-white md:py-28">
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden="true" />
      <div className="container-x relative">
        <h2 className="max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-[-0.035em] md:text-6xl">
          Ten products, four families.
        </h2>
        <p className="mt-5 max-w-2xl text-lg text-white/75">
          From a jewellery balance on the counter to a concrete weighbridge at the gate, every OPAL product is chosen for the job it does.
        </p>

        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          <li className="md:col-span-2 md:row-span-2">
            <Reveal className="h-full">
              <BentoTile to={`/products/${weighbridge.slug}`} className="min-h-[360px] md:min-h-[540px]">
                <ProductImage
                  src={weighbridge.image}
                  alt={`${weighbridge.name} product photo`}
                  tone="dark"
                  className="h-[58%] w-full transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transform-none"
                />
                <div>
                  <p className="text-sm font-medium text-white/65">{weighbridge.category}</p>
                  <h3 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] md:text-4xl">{weighbridge.name}</h3>
                  <p className="mt-2 max-w-md text-white/75">{weighbridge.short}</p>
                  <TileLink>View details</TileLink>
                </div>
              </BentoTile>
            </Reveal>
          </li>

          <li>
            <Reveal delay={0.06} className="h-full">
              <BentoTile to={`/products/${platform.slug}`} className="min-h-[250px]">
                <div>
                  <p className="text-sm font-medium text-white/65">{platform.category}</p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em]">{platform.name}</h3>
                  <p className="mt-2 text-sm text-white/75">{platform.short}</p>
                </div>
                <TileLink>View details</TileLink>
              </BentoTile>
            </Reveal>
          </li>

          <li>
            <Reveal delay={0.12} className="h-full">
              <BentoTile to="/products?filter=Precision" className="min-h-[250px]">
                <div>
                  <p className="text-sm font-medium text-white/65">{countIn('Precision')} product</p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em]">Precision</h3>
                  <p className="mt-2 text-sm text-white/75">{categoryBlurb.Precision}</p>
                </div>
                <TileLink>Browse Precision</TileLink>
              </BentoTile>
            </Reveal>
          </li>

          {(['Commercial', 'Industrial', 'Allied'] as ProductCategory[]).map((cat, i) => (
            <li key={cat}>
              <Reveal delay={0.16 + i * 0.05} className="h-full">
                <BentoTile to={`/products?filter=${cat}`} className="min-h-[230px]">
                  <div>
                    <p className="text-sm font-medium text-white/65">{countIn(cat)} products</p>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em]">{cat}</h3>
                    <p className="mt-2 text-sm text-white/75">{categoryBlurb[cat]}</p>
                  </div>
                  <TileLink>Browse {cat}</TileLink>
                </BentoTile>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const whyList = [
  { icon: Award, title: 'ISO 9001:2015', text: 'A certified company, with quality management built into how we work.' },
  { icon: ShieldCheck, title: 'Government approved', text: 'Govt. approved (Legal Metrology), for weighing used in trade.' },
  { icon: Clock, title: '1-year warranty', text: 'Clear warranty cover on our products, so you can buy with confidence.' },
  { icon: Headset, title: 'Quality service support', text: 'Installation, calibration and verification support from a team that knows the equipment it sells.' },
]

export default function Home() {
  useSEO('Precision Weighing Scales', 'OPAL Scales by Wellworth Electronics, Salem. Jewellery, table top, bench, platform, floor ramp and weighbridge scales. 31 years in service, ISO 9001:2015 certified.')

  return (
    <>
      <ScrollHero />
      <StatsStrip />
      <ProductBento />

      {/* INDUSTRIES: editorial list, one row per sector */}
      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading title="Built for the places where weight matters" />
          <ul className="mt-12 divide-y divide-opal-line border-y border-opal-line">
            {industries.map((ind) => (
              <li key={ind.slug}>
                <Link
                  to={`/industries#${ind.slug}`}
                  className="group grid items-center gap-2 px-1 py-7 transition-colors duration-300 hover:bg-royal-50/70 md:grid-cols-[1fr_1.3fr_auto] md:gap-10 md:px-4"
                >
                  <h3 className="font-display text-2xl font-bold tracking-[-0.025em] md:text-3xl">{ind.name}</h3>
                  <p className="max-w-xl text-opal-muted">{ind.blurb}</p>
                  <ArrowUpRight
                    size={26}
                    aria-hidden="true"
                    className="hidden text-royal-600 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 md:block"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* WHY OPAL: statement left, plain list right */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading title="Why businesses choose OPAL Scales" />
            <p className="mt-8 font-display text-6xl font-extrabold tracking-[-0.04em] text-royal-800 md:text-7xl">31 years</p>
            <p className="mt-3 max-w-md text-lg text-opal-muted">
              Wellworth Electronics has been in service for 31 years, serving shops, factories, logistics operators and laboratories from Salem.
            </p>
          </div>
          <dl className="divide-y divide-opal-line border-y border-opal-line">
            {whyList.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-5 py-7">
                <Icon className="mt-1 shrink-0 text-royal-600" size={24} aria-hidden="true" />
                <div>
                  <dt className="font-display text-xl font-bold tracking-[-0.02em] text-royal-800">{title}</dt>
                  <dd className="mt-1.5 max-w-lg text-opal-muted">{text}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* SERVICE & CALIBRATION */}
      <section className="section bg-white">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading title="Scales that stay accurate after installation">
              A scale is only useful while it is right. Our service team covers installation, calibration, stamping and verification support, and annual maintenance.
            </SectionHeading>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/service" className="btn-ghost">
                <Wrench size={18} aria-hidden="true" /> See service & support
              </Link>
            </div>
          </div>
          <ul className="divide-y divide-opal-line border-y border-opal-line">
            {['Installation', 'Calibration', 'Stamping & verification', 'Annual maintenance (AMC)'].map((item) => (
              <li key={item} className="flex items-center justify-between py-5 font-display text-xl font-bold tracking-[-0.02em] text-royal-800">
                {item}
                <span className="h-2 w-2 rounded-full bg-opal-red" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />

      {/* CONTACT PREVIEW */}
      <section className="section">
        <div className="container-x grid gap-8 lg:grid-cols-3">
          <SectionHeading title="We are in Salem" />
          <div className="card flex gap-3 p-6">
            <MapPin className="mt-0.5 shrink-0 text-opal-red" size={20} aria-hidden="true" />
            <div>
              <p className="font-semibold">Address</p>
              <p className="mt-1 text-sm text-opal-muted">{site.address.en}</p>
            </div>
          </div>
          <div className="card grid gap-4 p-6">
            {site.phones.map((p, i) => (
              <a key={p} href={`tel:${site.phoneLinks[i]}`} className="flex min-h-[44px] items-center gap-3 font-semibold text-royal-800 hover:text-opal-red">
                <Phone size={18} aria-hidden="true" /> {p}
              </a>
            ))}
            <a href={`mailto:${site.email}`} className="flex min-h-[44px] items-center gap-3 break-all font-semibold text-royal-800 hover:text-opal-red">
              <Mail size={18} aria-hidden="true" /> {site.email}
            </a>
            <Link to="/contact" className="btn-primary mt-2">Send an enquiry</Link>
          </div>
        </div>
      </section>
    </>
  )
}
