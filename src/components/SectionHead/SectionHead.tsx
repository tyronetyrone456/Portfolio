import type { ReactNode } from 'react'
import { RevealText } from '@/components/RevealText/RevealText'

interface SectionHeadProps {
  /** Section id; the heading gets `${id}-title` for aria-labelledby. */
  id: string
  /** Zero-padded section number, e.g. "01". */
  index: string
  /** Mono label next to the number, e.g. "Selected works". */
  label: string
  /** Oversized headline. May contain <em className="serif"> accents. */
  title: ReactNode
  description?: string
  /** Right-aligned metadata, e.g. a count like "02 entries". */
  aside?: ReactNode
}

/**
 * Editorial opener on the twelve-column grid: hairline, index + label, a very large
 * left-aligned headline, and the standfirst parked off to the right.
 */
export function SectionHead({ id, index, label, title, description, aside }: SectionHeadProps) {
  return (
    <header className="mb-[clamp(2.5rem,5vw,4.5rem)]">
      <div className="rule" />
      <div className="grid-12 pt-4">
        <p className="meta col-span-8 md:col-span-3">
          <b className="accent">({index})</b>&nbsp;&nbsp;{label}
        </p>
        {aside && <p className="meta col-span-4 text-right md:col-span-3 md:col-start-10">{aside}</p>}
      </div>

      <RevealText
        as="h2"
        id={`${id}-title`}
        className="mt-[clamp(1.75rem,3.6vw,3.5rem)] max-w-[14em] text-[length:var(--fs-display)] leading-[0.92] tracking-[-0.04em]"
        stagger={0.12}
        duration={1.4}
      >
        {title}
      </RevealText>

      {description && (
        <div className="grid-12 mt-6 md:mt-8">
          <RevealText
            as="p"
            className="col-span-12 text-[length:var(--fs-lead)] leading-snug text-muted md:col-span-4 md:col-start-9"
            delay={0.15}
          >
            {description}
          </RevealText>
        </div>
      )}
    </header>
  )
}
