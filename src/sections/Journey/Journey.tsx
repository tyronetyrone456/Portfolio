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
const pad = (n: number) => String(n).padStart(2, '0')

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
          label="Education"
          title={
            <>
              Education &amp; <em className="serif font-normal">experience</em>
            </>
          }
          description="Confirmed milestones along the way. More will appear here as I add them."
          aside={`${pad(entries.length)} entries`}
        />

        <div className="meta grid-12 border-t border-border-strong py-2">
          <span className="col-span-3">Period</span>
          <span className="col-span-9 md:col-span-5">Entry</span>
          <span className="col-span-4 hidden md:block">Notes</span>
        </div>
        <ol ref={list} className="border-b border-border-strong">
          {entries.map((entry) => (
            <li key={entry.id} data-reveal-item className="grid-12 gap-y-3 border-t border-border py-[clamp(1.5rem,3vw,2.75rem)]">
              <div className="col-span-12 md:col-span-3">
                <p className="meta">
                  <b>{entry.period ?? '—'}</b>
                </p>
                <p className="meta mt-1">
                  {typeLabel[entry.type]} {isSample(entry) && <SampleBadge />}
                </p>
              </div>
              <div className="col-span-12 md:col-span-5">
                <h3 className="text-[clamp(1.8rem,3.4vw,3.4rem)] leading-[0.95]">{entry.title}</h3>
                {entry.organization && <p className="mt-3 text-accent">{entry.organization}</p>}
              </div>
              <div className="col-span-12 md:col-span-4">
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
