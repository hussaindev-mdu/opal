/** OPAL Scales wordmark with the ® mark. Pure SVG + text, no external asset. */
export default function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="34" height="34" viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill="#E3141B" />
        <circle cx="32" cy="34" r="18" fill="none" stroke="#FFD400" strokeWidth="5" />
        <path d="M32 34 L44 20" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
        <circle cx="32" cy="34" r="4" fill="#FFFFFF" />
      </svg>
      <span className="leading-none">
        <span className="block font-display text-[17px] font-extrabold tracking-tight text-white">
          OPAL<span className="align-super text-[9px]">®</span> Scales
        </span>
        <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.18em] text-white/70">
          Wellworth Electronics
        </span>
      </span>
    </span>
  )
}
