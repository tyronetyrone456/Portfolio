interface CoverProps {
  index: string
  title: string
  category: string
}

/**
 * Printed plate for work without a screenshot: bare stock, crop marks, one oversized
 * numeral. Sized in container units so it scales to any frame.
 */
export function Cover({ index, title, category }: CoverProps) {
  return (
    <div
      className="relative flex size-full flex-col justify-between overflow-hidden bg-surface-2 text-fg"
      style={{ containerType: 'inline-size', padding: '6cqw' }}
    >
      {/* Crop marks */}
      {['left-[3cqw] top-[3cqw]', 'right-[3cqw] top-[3cqw]', 'left-[3cqw] bottom-[3cqw]', 'right-[3cqw] bottom-[3cqw]'].map((pos) => (
        <span key={pos} aria-hidden className={`absolute size-[3cqw] ${pos}`}>
          <span className="absolute top-1/2 left-0 h-px w-full bg-border-strong" />
          <span className="absolute top-0 left-1/2 h-full w-px bg-border-strong" />
        </span>
      ))}

      <p className="meta relative" style={{ fontSize: 'max(0.58rem, 3cqw)' }}>
        <b>{index}</b> — {category}
      </p>
      <div className="relative">
        <span
          className="display block text-accent"
          style={{ fontSize: '52cqw', lineHeight: 0.78, letterSpacing: '-0.06em' }}
          aria-hidden
        >
          {index}
        </span>
        <p
          className="mt-[4cqw] max-w-[90%] font-display font-extrabold tracking-tight"
          style={{ fontSize: 'max(1rem, 7cqw)', lineHeight: 0.98 }}
        >
          {title}
        </p>
      </div>
    </div>
  )
}
