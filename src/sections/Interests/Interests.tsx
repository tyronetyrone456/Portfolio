import { useRef } from 'react'
import { SectionHead } from '@/components/SectionHead/SectionHead'
import { interests } from '@/data/interests'
import { useBatchReveal } from '@/hooks/useBatchReveal'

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
        />

        <ul ref={list} className="border-b border-border">
          {interests.map(({ id, title, description, icon: Icon }, i) => (
            <li key={id} data-reveal-item className="border-t border-border">
              <div className="wipe-row grid items-center gap-x-8 gap-y-2 px-1 py-7 md:grid-cols-[5rem_minmax(0,1.2fr)_minmax(0,1fr)_2rem] md:px-4 md:py-9">
                <span className="meta">[{String(i + 1).padStart(2, '0')}]</span>
                <h3 className="text-[clamp(1.6rem,3.6vw,3.6rem)] leading-[1] font-semibold tracking-[-0.04em]">
                  {title}
                </h3>
                <p className="max-w-md text-muted">{description}</p>
                <Icon className="hidden size-6 justify-self-end md:block" aria-hidden />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
