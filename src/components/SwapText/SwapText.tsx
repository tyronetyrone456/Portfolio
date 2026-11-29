interface SwapTextProps {
  children: string
  className?: string
}

/**
 * Per-character text swap on hover: each glyph rolls up and an identical glyph rolls in.
 * The trigger is the nearest <a>, <button>, or `.swap-host` ancestor (see index.css).
 */
export function SwapText({ children, className }: SwapTextProps) {
  return (
    <span className={`swap ${className ?? ''}`} aria-label={children}>
      {[...children].map((char, i) => (
        <span
          key={i}
          aria-hidden
          className="swap__c"
          data-c={char === ' ' ? ' ' : char}
          style={{ '--i': i } as React.CSSProperties}
        >
          {char === ' ' ? ' ' : char}
        </span>
      ))}
    </span>
  )
}
