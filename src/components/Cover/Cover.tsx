interface CoverProps {
  index: string
  title: string
  category: string
}

/**
 * Typographic cover for work that has no screenshot. Sized with container units, so it
 * scales to any frame (hover preview, inline card, dialog).
 */
export function Cover({ index, title, category }: CoverProps) {
  return (
    <div
      className="relative flex size-full flex-col justify-between overflow-hidden bg-surface-2 text-fg"
      style={{ containerType: 'inline-size', padding: '6cqw' }}
    >
      <div className="dot-grid absolute inset-0 opacity-70" aria-hidden />
      <div
        className="absolute -right-[20%] -bottom-[30%] aspect-square w-[85%] rounded-full opacity-60"
        style={{ background: 'radial-gradient(circle, var(--accent), transparent 65%)', filter: 'blur(2px)' }}
        aria-hidden
      />
      <p className="meta relative" style={{ fontSize: 'max(0.6rem, 3.2cqw)' }}>
        [{index}] — {category}
      </p>
      <div className="relative">
        <span
          className="display outline-text block"
          style={{ fontSize: '46cqw', lineHeight: 0.8, letterSpacing: '-0.05em' }}
          aria-hidden
        >
          {index}
        </span>
        <p
          className="font-display mt-[3cqw] max-w-[85%] font-semibold tracking-tight"
          style={{ fontSize: 'max(0.95rem, 6.2cqw)', lineHeight: 1.05 }}
        >
          {title}
        </p>
      </div>
    </div>
  )
}
