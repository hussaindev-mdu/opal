import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useSEO } from '../hooks/useSEO'
import { PRODUCT_CATEGORIES, products, type ProductCategory } from '../data/products'
import SectionHeading from '../components/SectionHeading'
import ProductCard from '../components/ProductCard'
import CtaBand from '../components/CtaBand'

type Filter = 'All' | ProductCategory
const FILTERS: Filter[] = ['All', ...PRODUCT_CATEGORIES]

export default function Products() {
  useSEO('Products', 'Jewellery, table top, bench, platform, floor ramp and weighbridge scales, plus currency counting, billing and sealing machines from OPAL Scales.')
  const [params, setParams] = useSearchParams()

  const raw = params.get('filter')
  const active: Filter = FILTERS.includes(raw as Filter) ? (raw as Filter) : 'All'

  const visible = useMemo(
    () => (active === 'All' ? products : products.filter((p) => p.category === active)),
    [active],
  )

  const setFilter = (f: Filter) => {
    const next = new URLSearchParams(params)
    if (f === 'All') next.delete('filter')
    else next.set('filter', f)
    setParams(next, { replace: true })
  }

  return (
    <>
      <section className="border-b border-opal-line bg-white">
        <div className="container-x py-14 md:py-20">
          <SectionHeading eyebrow="Products" title="Scales and weighing systems">
            Choose a family to narrow the range. Every product page has a sample specification table and a quote on WhatsApp.
          </SectionHeading>

          <div role="group" aria-label="Filter products by category" className="mt-8 flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const on = f === active
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(f)}
                  className={`min-h-[44px] rounded-full border px-4 text-sm font-semibold transition-colors duration-200 ${
                    on
                      ? 'border-royal-800 bg-royal-800 text-white'
                      : 'border-opal-line bg-white text-royal-800 hover:border-royal-400 hover:bg-royal-50'
                  }`}
                >
                  {f}
                  <span className={`ml-2 text-xs ${on ? 'text-white/70' : 'text-opal-muted'}`}>
                    {f === 'All' ? products.length : products.filter((p) => p.category === f).length}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <p className="mb-6 text-sm text-opal-muted" aria-live="polite">
            Showing {visible.length} {visible.length === 1 ? 'product' : 'products'}
          </p>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((p) => (
              <li key={p.slug} className="flex">
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Not sure which model you need?" text="Send us the capacity and the place you will use it. We will recommend a model." />
    </>
  )
}
