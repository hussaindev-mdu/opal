import { Info } from 'lucide-react'
import type { SampleSpec } from '../data/products'

/** Specs are placeholders until the client confirms them. The notice is shown on every table. */
export default function SpecTable({ specs }: { specs: SampleSpec[] }) {
  return (
    <div className="card overflow-hidden">
      <div className="flex items-start gap-2.5 border-b border-opal-line bg-opal-yellow/20 px-5 py-3 text-sm text-opal-ink">
        <Info size={18} className="mt-0.5 shrink-0 text-royal-800" aria-hidden="true" />
        <p>
          <strong className="font-semibold">Sample spec, to be confirmed by client.</strong> These values are placeholders and are not product claims.
        </p>
      </div>
      <dl className="divide-y divide-opal-line">
        {specs.map((s) => (
          <div key={s.label} className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] sm:gap-4">
            <dt className="text-sm font-medium text-opal-muted">{s.label}</dt>
            <dd className="text-sm font-semibold text-opal-ink">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
