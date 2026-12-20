// Single source of truth for all product pages, the product grid and the filter.
// Spec values are PLACEHOLDERS, to be confirmed by the client. Do not publish as real specs.
// Product images: replace the files in /public/images/products/ with real client photos.
// The site falls back to a neutral placeholder panel if an image is missing.

export type ProductCategory = 'Precision' | 'Commercial' | 'Industrial' | 'Allied'
export type IndustrySlug = 'retail' | 'industrial' | 'logistics' | 'laboratory'

export interface SampleSpec {
  label: string
  value: string
}

export interface Product {
  slug: string
  name: string
  category: ProductCategory
  short: string
  long: string
  image: string
  sampleSpecs: SampleSpec[]
  industries: IndustrySlug[]
  useCases: string[]
}

export const PRODUCT_CATEGORIES: ProductCategory[] = ['Precision', 'Commercial', 'Industrial', 'Allied']

// Shared placeholder spec block. Every product uses this structure until the client supplies real data.
const placeholderSpecs = (capacity: string, readability: string, pan: string, display: string): SampleSpec[] => [
  { label: 'Capacity range', value: capacity },
  { label: 'Readability', value: readability },
  { label: 'Pan / platform size', value: pan },
  { label: 'Display type', value: display },
  { label: 'Warranty', value: '1 year' },
]

export const products: Product[] = [
  {
    slug: 'jewellery-scales',
    name: 'Jewellery Scales',
    category: 'Precision',
    short: 'Precision balance with a glass draft shield for gold, silver and gemstones.',
    long: 'A precision balance built for jewellers and bullion traders. The glass draft shield keeps air movement from disturbing small readings, so weights stay steady on the display while you work.',
    image: 'images/products/jewellery-scales.webp',
    sampleSpecs: placeholderSpecs('0–500 g (sample)', '0.01 g (sample)', 'Small pan with glass draft shield', 'LCD / LED (to be confirmed)'),
    industries: ['retail', 'laboratory'],
    useCases: ['Gold and silver shops', 'Gemstone weighing', 'Bullion trading', 'Laboratory sample weighing'],
  },
  {
    slug: 'table-top-scales',
    name: 'Table Top Scales',
    category: 'Commercial',
    short: 'Compact counter-top scales for everyday shop and billing counters.',
    long: 'A compact counter-top scale designed for busy shop counters. Clear display, easy to clean platform, and a footprint that fits alongside your billing setup.',
    image: 'images/products/table-top-scales.webp',
    sampleSpecs: placeholderSpecs('0–30 kg (sample)', '1 g (sample)', 'Compact stainless steel pan (to be confirmed)', 'LCD / LED (to be confirmed)'),
    industries: ['retail'],
    useCases: ['Grocery and provision stores', 'Dry-fruit and spice shops', 'Counter billing'],
  },
  {
    slug: 'bench-scales',
    name: 'Bench Scales',
    category: 'Industrial',
    short: 'Robust bench scales with a pole indicator, for workshops and dispatch areas.',
    long: 'A sturdy bench scale with a pole indicator mounted for easy reading from the work area. Suited to parcels, components and packed goods where you need repeatable weighing through the day.',
    image: 'images/products/bench-scales.webp',
    sampleSpecs: placeholderSpecs('0–150 kg (sample)', '20 g (sample)', 'Steel platform (to be confirmed)', 'Pole indicator display (to be confirmed)'),
    industries: ['industrial', 'logistics'],
    useCases: ['Dispatch and packing', 'Workshop weighing', 'Parcel and component checks'],
  },
  {
    slug: 'platform-scales',
    name: 'Platform Scales',
    category: 'Industrial',
    short: 'Heavy platform scales for pallets, drums and bulk goods.',
    long: 'Platform scales for weighing larger loads at industrial sites and warehouses. Built with a rigid steel deck to handle repeated loading and unloading.',
    image: 'images/products/platform-scales.webp',
    sampleSpecs: placeholderSpecs('0–1000 kg (sample)', '100 g (sample)', '1000 × 1000 mm (sample)', 'Indicator display (to be confirmed)'),
    industries: ['industrial', 'logistics'],
    useCases: ['Pallet and drum weighing', 'Warehouse receiving', 'Bulk goods'],
  },
  {
    slug: 'floor-ramp-scales',
    name: 'Floor Ramp Scales',
    category: 'Industrial',
    short: 'Low-profile ramp scales that let pallet trucks and carts roll straight on.',
    long: 'Floor ramp scales have a low profile with built-in ramps, so pallet trucks and wheeled carts can drive on without a pit. A practical choice for busy loading bays.',
    image: 'images/products/floor-ramp-scales.webp',
    sampleSpecs: placeholderSpecs('0–2000 kg (sample)', '200 g (sample)', 'Ramp deck, 1200 × 1200 mm (sample)', 'Indicator display (to be confirmed)'),
    industries: ['logistics', 'industrial'],
    useCases: ['Loading bays', 'Pallet truck weighing', 'Trolley and cart weighing'],
  },
  {
    slug: 'concrete-weighbridges',
    name: 'Concrete Weighbridges',
    category: 'Industrial',
    short: 'Concrete weighbridges for truck weighing, built for heavy vehicle traffic.',
    long: 'Concrete weighbridges for weighing trucks and heavy vehicles. Durable concrete deck and a robust load cell arrangement suitable for regular commercial use.',
    image: 'images/products/concrete-weighbridges.webp',
    sampleSpecs: placeholderSpecs('Up to 60 t (sample)', '20 kg (sample)', 'Deck length and width (to be confirmed)', 'Indicator / printer (to be confirmed)'),
    industries: ['logistics', 'industrial'],
    useCases: ['Truck weighing', 'Quarry and aggregate dispatch', 'Transport yards'],
  },
  {
    slug: 'currency-counting-machines',
    name: 'Currency Counting Machines',
    category: 'Allied',
    short: 'Fast currency counting for banks, shops and cash counters.',
    long: 'Currency counting machines for quick, reliable counting of banknotes in shops, offices and cash counters. Pairs with your daily cash handling routine.',
    image: 'images/products/currency-counting-machines.webp',
    sampleSpecs: [
      { label: 'Counting speed', value: 'To be confirmed' },
      { label: 'Note detection', value: 'To be confirmed' },
      { label: 'Display type', value: 'To be confirmed' },
      { label: 'Warranty', value: '1 year' },
    ],
    industries: ['retail'],
    useCases: ['Cash counters', 'Shops and offices', 'Daily cash reconciliation'],
  },
  {
    slug: 'billing-machines-pos',
    name: 'Billing Machines / POS',
    category: 'Allied',
    short: 'Billing machines and point-of-sale units for quick, accurate bills.',
    long: 'Billing machines and POS units that bring weighing and billing together at the counter, so each sale is recorded clearly and quickly.',
    image: 'images/products/billing-machines-pos.webp',
    sampleSpecs: [
      { label: 'Printer', value: 'To be confirmed' },
      { label: 'Display type', value: 'To be confirmed' },
      { label: 'Connectivity', value: 'To be confirmed' },
      { label: 'Warranty', value: '1 year' },
    ],
    industries: ['retail'],
    useCases: ['Counter billing', 'Weighing-linked bills', 'Retail checkout'],
  },
  {
    slug: 'hand-sealing-machines',
    name: 'Hand Sealing Machines',
    category: 'Allied',
    short: 'Hand sealing machines for packets and pouches at the packing table.',
    long: 'Hand sealing machines for sealing packets and pouches at the packing table. A simple, dependable tool for everyday packing work.',
    image: 'images/products/hand-sealing-machines.webp',
    sampleSpecs: [
      { label: 'Seal length', value: 'To be confirmed' },
      { label: 'Power', value: 'To be confirmed' },
      { label: 'Use', value: 'Packing table' },
      { label: 'Warranty', value: '1 year' },
    ],
    industries: ['retail', 'industrial'],
    useCases: ['Packet sealing', 'Pouch sealing', 'Packing stations'],
  },
  {
    slug: 'heavy-duty-table-scales',
    name: 'Heavy-duty Table Scales',
    category: 'Commercial',
    short: 'Heavy-duty table scales for fish, chicken and shop use.',
    long: 'Heavy-duty table scales built for fish, chicken and other shop weighing. Sturdy construction for daily use in wet and busy counter environments.',
    image: 'images/products/heavy-duty-table-scales.webp',
    sampleSpecs: placeholderSpecs('0–50 kg (sample)', '5 g (sample)', 'Heavy-duty stainless pan (to be confirmed)', 'LCD / LED (to be confirmed)'),
    industries: ['retail'],
    useCases: ['Fish and chicken shops', 'Meat counters', 'Heavy daily use'],
  },
]

export const getProduct = (slug: string | undefined): Product | undefined =>
  products.find((p) => p.slug === slug)

export const getRelated = (product: Product, limit = 3): Product[] => {
  const sameCategory = products.filter((p) => p.slug !== product.slug && p.category === product.category)
  const others = products.filter((p) => p.slug !== product.slug && p.category !== product.category)
  return [...sameCategory, ...others].slice(0, limit)
}
