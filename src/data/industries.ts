import type { IndustrySlug } from './products'

export interface Industry {
  slug: IndustrySlug
  name: string
  blurb: string
  points: string[]
}

export const industries: Industry[] = [
  {
    slug: 'retail',
    name: 'Retail Trade',
    blurb: 'Counter scales, billing and cash handling for shops that weigh every sale.',
    points: ['Fast, clear readings at the counter', 'Billing and POS integration', 'Cash counting for daily reconciliation'],
  },
  {
    slug: 'industrial',
    name: 'Industrial Use',
    blurb: 'Platform and bench scales for workshops, packing lines and heavy loads.',
    points: ['Rigid platforms for heavy loads', 'Pole indicators for easy reading', 'Packing and sealing support'],
  },
  {
    slug: 'logistics',
    name: 'Logistics',
    blurb: 'Ramp, platform and weighbridge scales for dispatch, loading bays and yards.',
    points: ['Floor ramp scales for loading bays', 'Concrete weighbridges for trucks', 'Platform scales for pallets and drums'],
  },
  {
    slug: 'laboratory',
    name: 'Laboratory',
    blurb: 'Precision balances for small samples, where a steady reading matters.',
    points: ['Draft-shielded precision balance', 'Small-sample weighing', 'Clear, stable display'],
  },
]

export const getIndustry = (slug: string | undefined) => industries.find((i) => i.slug === slug)
