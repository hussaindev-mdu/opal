import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { Product } from '../data/products'
import ProductImage from './ProductImage'

/** Product card with a subtle hover lift. Motion is a CSS transition, disabled under reduced-motion. */
export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to={`/products/${product.slug}`}
      className="card group flex h-full flex-col overflow-hidden transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-lift focus-visible:-translate-y-1 motion-reduce:transform-none motion-reduce:transition-none"
    >
      <div className="aspect-[4/3] border-b border-opal-line">
        <ProductImage src={product.image} alt={`${product.name} product photo`} className="h-full w-full p-4" />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-royal-600">{product.category}</span>
        <h3 className="text-lg font-bold">{product.name}</h3>
        <p className="text-sm leading-relaxed text-opal-muted">{product.short}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-semibold text-royal-800 group-hover:text-opal-red">
          View details <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  )
}
