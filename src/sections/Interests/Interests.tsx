import { useRef } from 'react'
import { SectionHead } from '@/components/SectionHead/SectionHead'
import { interests } from '@/data/interests'
import { useBatchReveal } from '@/hooks/useBatchReveal'

const pad = (n: number) => String(n).padStart(2, '0')

export function Interests() {
  const list = useRef<HTMLUListElement>(null)
  useBatchReveal(list)

  return (
    <section id="interests" aria-labelledby="interests-title" className="section">
      <div className="wrap">
        <SectionHead
          id="interests"
          index="06"
          label="Interests"
          title={
            <>
              Where I&rsquo;m <em className="serif font-normal">growing</em>
            </>
          }
          description="Areas I'm actively exploring and building skills in."
          aside={`${pad(interests.length)} areas`}
        />

        <ul ref={list} className="border-b border-border-strong">
          {interests.map(({ id, title, description }, i) => (
            <li key={id} data-reveal-item className="border-t border-border">
              <div className="index-row grid-12 items-baseline gap-y-2 py-6 md:py-8">
                <span className="meta col-span-2 md:col-span-1">
                  <b className="accent">{pad(i + 1)}</b>
                </span>
                <h3 className="col-span-10 text-[clamp(1.5rem,4vw,4rem)] leading-[0.92] md:col-span-6">{title}</h3>
                <p className="muted col-span-12 text-muted md:col-span-4 md:col-start-9">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
