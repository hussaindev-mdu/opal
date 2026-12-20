import { Link } from 'react-router-dom'
import { ArrowRight, Scale } from 'lucide-react'
import { useSEO } from '../hooks/useSEO'

export default function NotFound() {
  useSEO('Page not found', 'The page you were looking for could not be found.')

  return (
    <section className="flex min-h-[70vh] items-center">
      <div className="container-x flex flex-col items-start gap-6 py-16 md:flex-row md:items-center md:gap-16">
        <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-3xl bg-royal-800 text-opal-yellow shadow-lift">
          <Scale size={56} strokeWidth={1.5} aria-hidden="true" />
        </div>
        <div>
          <p className="eyebrow mb-3">Error 404</p>
          <h1 className="text-4xl font-extrabold md:text-5xl">This page is off the scale</h1>
          <p className="mt-4 max-w-xl text-lg text-opal-muted">
            We could not find the page you asked for. It may have moved, or the link may be out of date.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/" className="btn-primary">Back to home</Link>
            <Link to="/products" className="btn-ghost">
              View products <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
