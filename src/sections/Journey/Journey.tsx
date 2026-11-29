import { useRef } from 'react'
import { SampleBadge } from '@/components/SampleBadge/SampleBadge'
import { SectionHead } from '@/components/SectionHead/SectionHead'
import { timeline } from '@/data/education'
import { useBatchReveal } from '@/hooks/useBatchReveal'
import type { TimelineType } from '@/types'
import { isSample, selectPublished } from '@/utils'

const typeLabel: Record<TimelineType, string> = {
  education: 'Education',
  achievement: 'Achievement',
  training: 'Training',
  internship: 'Internship',
  freelance: 'Freelance',
  volunteer: 'Volunteer IT',
}

// Entries without a title are blank templates and are skipped automatically.
const entries = selectPublished(timeline).filter((entry) => entry.title.trim().length > 0)

export function Journey() {
  const list = useRef<HTMLOListElement>(null)
  useBatchReveal(list)

  if (entries.length === 0) return null

  return (
    <section id="journey" aria-labelledby="journey-title" className="section">
      <div className="wrap">
        <SectionHead
          id="journey"
          index="05"
          label="Journey"
          title={
            <>
              Education &amp; <em className="serif font-normal">experience</em>
            </>
          }
          description="Confirmed milestones along the way. More will appear here as I add them."
        />

        <ol ref={list} className="border-b border-border">
          {entries.map((entry) => (
            <li
              key={entry.id}
              data-reveal-item
              className="grid gap-4 border-t border-border py-8 md:grid-cols-12 md:gap-8 md:py-12"
            >
              <div className="md:col-span-3">
                <p className="meta">
                  <strong>{entry.period ?? '—'}</strong>
                </p>
                <p className="meta mt-1">
                  {typeLabel[entry.type]} {isSample(entry) && <SampleBadge />}
                </p>
              </div>
              <div className="md:col-span-5">
                <h3 className="text-[clamp(1.6rem,3.2vw,3.2rem)] leading-[1.02] font-semibold tracking-[-0.04em]">
                  {entry.title}
                </h3>
                {entry.organization && <p className="mt-3 text-accent">{entry.organization}</p>}
              </div>
              <div className="md:col-span-4">
                {entry.description && <p className="text-muted">{entry.description}</p>}
                {entry.highlights && entry.highlights.length > 0 && (
                  <ul className="mt-4 space-y-1 text-sm text-muted">
                    {entry.highlights.map((highlight) => (
                      <li key={highlight}>— {highlight}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
