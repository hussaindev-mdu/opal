import type { ReactNode } from 'react'

export default function SectionHeading({
  eyebrow,
  title,
  children,
  align = 'left',
}: {
  eyebrow?: string
  title: string
  children?: ReactNode
  align?: 'left' | 'center'
}) {
  return (
    <div className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="text-3xl font-bold leading-tight md:text-4xl">{title}</h2>
      {children && <p className="mt-4 text-base leading-relaxed text-opal-muted md:text-lg">{children}</p>}
    </div>
  )
}
