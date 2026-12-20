/** OPAL Scales wordmark with the ® mark. Pure SVG + text, no external asset. */
export default function Logo({ className = '' }: { className?: string }) {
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
