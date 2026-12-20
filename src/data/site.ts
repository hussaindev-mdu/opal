// Client facts. Use exactly as given. Do not invent facts beyond this file.

export const site = {
  business: 'Wellworth Electronics',
  brand: 'OPAL Scales',
  registeredMark: '®',
  tagline: 'Weighing for a Better Tomorrow',
  secondaryLine: 'Your Partner in Precision Weighing',
  cardLine: 'The Best Choice',
  year: 2026,
  copyright: '© 2026 Wellworth Electronics',
  trust: [
    { label: '31 years', detail: 'in service' },
    { label: 'ISO 9001:2015', detail: 'certified company' },
    { label: 'Govt. approved', detail: 'Legal Metrology' },
    { label: '1 year', detail: 'warranty' },
  ],
  address: {
    en: 'Ground Floor, Door No. 221/675, Opal Towers, Fort Main Road, Shevapet, Salem – 636 002, Tamil Nadu',
    ta: 'தரை தளம், ஓபல் டவர்ஸ், 221/675, கோட்டை மெயின் ரோடு, செவ்வாய்ப்பேட்டை, சேலம் – 636 002',
    mapQuery: 'Opal Towers, Fort Main Road, Shevapet, Salem 636002',
  },
  // Named contact person. Name only, no job title (none was supplied).
  contactPerson: { name: 'M. Ravichandran', phone: '93607 33579', phoneLink: '+919360733579' },
  phones: ['93607 33579', '93608 33579'],
  phoneLinks: ['+919360733579', '+919360833579'],
  whatsapp: 'https://wa.me/919360733579',
  email: 'opalscales@gmail.com',
  industries: ['Retail Trade', 'Industrial Use', 'Logistics', 'Laboratory'],
}

export const whatsappLink = (message: string) =>
  `${site.whatsapp}?text=${encodeURIComponent(message)}`
