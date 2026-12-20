import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, MessageCircle } from 'lucide-react'
import { useSEO } from '../hooks/useSEO'
import { getProduct, getRelated } from '../data/products'
import { getIndustry } from '../data/industries'
import { whatsappLink } from '../data/site'
import ProductImage from '../components/ProductImage'
import ProductCard from '../components/ProductCard'
import SpecTable from '../components/SpecTable'
import CtaBand from '../components/CtaBand'
import NotFound from './NotFound'

export default function ProductDetail() {
  const { slug } = useParams()
  const product = getProduct(slug)

  useSEO(
    product?.name ?? 'Product not found',
    product ? product.short : 'OPAL Scales product',
  )

  if (!product) return <NotFound />

  const related = getRelated(product)
  const quoteLink = whatsappLink(`Hello OPAL Scales, I would like a quote for the ${product.name}. Please share pricing and availability.`)

  return (
    <>
      <nav aria-label="Breadcrumb" className="border-b border-opal-line bg-white">
        <ol className="container-x flex flex-wrap items-center gap-2 py-4 text-sm text-opal-muted">
          <li><Link to="/" className="hover:text-royal-800">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link to="/products" className="hover:text-royal-800">Products</Link></li>
          <li aria-hidden="true">/</li>
          <li className="font-medium text-opal-ink" aria-current="page">{product.name}</li>
        </ol>
      </nav>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="card overflow-hidden">
            <div className="aspect-[4/3] bg-royal-50">
              <ProductImage src={product.image} alt={`${product.name} product photo`} className="h-full w-full p-8" />
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div>
              <span className="eyebrow">{product.category}</span>
              <h1 className="mt-3 text-4xl font-extrabold leading-tight md:text-5xl">{product.name}</h1>
              <p className="mt-4 text-lg leading-relaxed text-opal-ink/85">{product.long}</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={quoteLink} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <MessageCircle size={18} aria-hidden="true" /> Get a Quote on WhatsApp
              </a>
              <Link to="/contact" className="btn-ghost">Send an enquiry</Link>
            </div>

            <div>
              <h2 className="mb-3 text-lg font-bold">Typical use cases</h2>
              <ul className="grid gap-2 sm:grid-cols-2">
                {product.useCases.map((u) => (
                  <li key={u} className="flex items-start gap-2 text-sm">
                    <Check size={18} className="mt-0.5 shrink-0 text-royal-600" aria-hidden="true" />
                    {u}
                  </li>
                ))}
              </ul>
            </div>

            {product.industries.length > 0 && (
              <p className="text-sm text-opal-muted">
                Suited to:{' '}
                {product.industries.map((s, i) => (
                  <span key={s}>
                    <Link to={`/industries#${s}`} className="font-semibold text-royal-800 underline-offset-4 hover:underline">
                      {getIndustry(s)?.name}
                    </Link>
                    {i < product.industries.length - 1 ? ', ' : ''}
                  </span>
                ))}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="pb-14 md:pb-20">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="mb-4 text-2xl font-bold">Specifications</h2>
            <SpecTable specs={product.sampleSpecs} />
          </div>
          <div className="card p-6">
            <h2 className="text-lg font-bold">Need a quote?</h2>
            <p className="mt-2 text-sm text-opal-muted">
              Pricing depends on the model, capacity and delivery location. Message us on WhatsApp with your requirement and we will reply with a quote.
            </p>
            <a href={quoteLink} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5 w-full sm:w-auto">
              <MessageCircle size={18} aria-hidden="true" /> Get a Quote on WhatsApp
            </a>
            <Link to="/products" className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-royal-800 hover:underline">
              <ArrowLeft size={16} aria-hidden="true" /> Back to all products
            </Link>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section bg-white">
          <div className="container-x">
            <h2 className="mb-8 text-2xl font-bold">Related products</h2>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug} className="flex">
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  )
}
