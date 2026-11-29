import { useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/utils'

interface ThumbnailProps {
  src?: string
  alt: string
  /** Kept for call-site compatibility; placeholders are flat, so no seed colour is needed. */
  seed?: string
  icon: LucideIcon
  label?: string
  fit?: 'cover' | 'contain'
  className?: string
}

/** Lazy image with a flat, hairline-framed plate for missing or broken files. */
export function Thumbnail({ src, alt, icon: Icon, label, fit = 'cover', className }: ThumbnailProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const showImage = Boolean(src) && failedSrc !== src

  if (showImage) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setFailedSrc(src ?? null)}
        className={cn('size-full', fit === 'cover' ? 'object-cover' : 'object-contain', className)}
      />
    )
  }

  return (
    <div aria-hidden className={cn('flex size-full flex-col items-start justify-between bg-surface-2 p-4 text-subtle', className)}>
      <Icon className="size-5" strokeWidth={1.5} />
      {label && <span className="meta">{label}</span>}
    </div>
  )
}
