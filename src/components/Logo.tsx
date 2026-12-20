import { useState } from 'react'

/**
 * OPAL logo. Uses the client's artwork from public/images/opal-logo.png when present,
 * otherwise falls back to the built-in mark + wordmark. The artwork has a light background,
 * so it sits on a white chip to stay legible on the dark navigation.
 */
export default function Logo({ className = '', variant = 'nav' }: { className?: string; variant?: 'nav' | 'footer' }) {
  const [failed, setFailed] = useState(false)
  const src = `${import.meta.env.BASE_URL}images/opal-logo.png`

  if (!failed) {
    return (
      <span className={`inline-flex items-center rounded-xl bg-white p-1.5 shadow-sm ${className}`}>
        <img
          src={src}
          alt="OPAL Scales, The Best Choice"
          onError={() => setFailed(true)}
          className={variant === 'nav' ? 'h-9 w-auto' : 'h-12 w-auto'}
          decoding="async"
        />
      </span>
    )
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="28" height="28" viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill="#E3141B" />
        <circle cx="32" cy="34" r="18" fill="none" stroke="#FFD400" strokeWidth="5" />
        <path d="M32 34 L44 20" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
        <circle cx="32" cy="34" r="4" fill="#FFFFFF" />
      </svg>
      <span className="font-display text-[15px] font-bold tracking-tight text-white">
        OPAL<span className="align-super text-[8px]">®</span> Scales
      </span>
    </span>
  )
}
