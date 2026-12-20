import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { useSEO } from '../hooks/useSEO'
import { industries } from '../data/industries'
import { products } from '../data/products'
import SectionHeading from '../components/SectionHeading'
import ProductCard from '../components/ProductCard'
import CtaBand from '../components/CtaBand'

export default function Industries() {
  useSEO('Industries', 'OPAL Scales weighing solutions for retail trade, industrial use, logistics and laboratories.')

  return (
    <>
      <section className="border-b border-opal-line bg-white">
        <div className="container-x py-14 md:py-20">
          <SectionHeading eyebrow="Industries" title="Weighing solutions for four sectors">
            Each sector needs a different kind of scale. Here is what each one typically needs, and the OPAL products we recommend for it.
          </SectionHeading>
          <nav aria-label="Jump to industry" className="mt-8 flex flex-wrap gap-2">
            {industries.map((i) => (
              <a key={i.slug} href={`#${i.slug}`} className="inline-flex min-h-[44px] items-center rounded-full border border-opal-line px-4 text-sm font-semibold text-royal-800 hover:border-royal-400 hover:bg-royal-50">
                {i.name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {industries.map((ind, idx) => {
        const recommended = products.filter((p) => p.industries.includes(ind.slug))
        return (
          <section key={ind.slug} id={ind.slug} className={`section scroll-mt-24 ${idx % 2 === 1 ? 'bg-white' : ''}`}>
            <div className="container-x">
              <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
                <div>
                  <p className="eyebrow mb-3">0{idx + 1}</p>
                  <h2 className="text-3xl font-bold md:text-4xl">{ind.name}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-opal-muted">{ind.blurb}</p>
                  <ul className="mt-6 space-y-3">
                    {ind.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-3">
                        <Check size={18} className="mt-0.5 shrink-0 text-royal-600" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-opal-muted">Recommended products</h3>
                  {recommended.length > 0 ? (
                    <ul className="grid gap-5 sm:grid-cols-2">
                      {recommended.slice(0, 4).map((p) => (
                        <li key={p.slug} className="flex">
                          <ProductCard product={p} />
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-opal-muted">Ask us which model fits this sector.</p>
                  )}
                  <Link to="/products" className="mt-6 inline-flex min-h-[44px] items-center gap-2 font-semibold text-royal-800 hover:underline">
                    See all products <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )
      })}

      <CtaBand />
    </>
  )
}
