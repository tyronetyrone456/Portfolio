import type { ReactNode } from 'react'
import { RevealText } from '@/components/RevealText/RevealText'

interface SectionHeadProps {
  /** Section id; the heading gets `${id}-title` for aria-labelledby. */
  id: string
  /** Zero-padded section number, e.g. "01". */
  index: string
  /** Mono label after the slashes, e.g. "Selected works". */
  label: string
  /** Large headline. May contain <em className="serif"> accents. */
  title: ReactNode
  description?: string
  /** Right-aligned metadata, e.g. a count. */
  aside?: ReactNode
}

/** Editorial section opener: hairline, index + label row, then a masked kinetic headline. */
export function SectionHead({ id, index, label, title, description, aside }: SectionHeadProps) {
  return (
    <header className="mb-[clamp(3rem,7vw,7rem)]">
      <div className="rule" />
      <div className="meta flex items-baseline justify-between gap-6 py-4">
        <span>
          <strong>[{index}]</strong> // {label}
        </span>
        {aside && <span>{aside}</span>}
      </div>
      <RevealText
        as="h2"
        id={`${id}-title`}
        className="max-w-[16ch] text-[length:var(--fs-h2)] leading-[0.92] font-semibold tracking-[-0.045em]"
        stagger={0.12}
      >
        {title}
      </RevealText>
      {description && (
        <RevealText
          as="p"
          className="mt-8 max-w-xl text-[length:var(--fs-lead)] leading-snug text-muted"
          delay={0.15}
        >
          {description}
        </RevealText>
      )}
    </header>
  )
}
