import { useState } from 'react'
import { Scale } from 'lucide-react'

/**
 * Product photo with a neutral placeholder if the file is missing.
 * PLACEHOLDER IMAGERY: files in /public/images/products/ are cropped placeholders.
 * Replace them with real photos from the client (same filename, .webp).
 */
export default function ProductImage({
  src,
  alt,
  className = '',
}: {
  src: string
  alt: string
  className?: string
}) {
  const [failed, setFailed] = useState(false)
  const url = `${import.meta.env.BASE_URL}${src}`

  if (failed) {
    return (
      <div
        role="img"
        aria-label={`${alt} (image to come)`}
        className={`flex items-center justify-center bg-gradient-to-br from-royal-50 to-royal-100 text-royal-400 ${className}`}
      >
        <Scale size={56} strokeWidth={1.25} aria-hidden="true" />
      </div>
    )
  }

  return (
    <img
      src={url}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`bg-royal-50 object-contain ${className}`}
    />
  )
}
