import { useRef } from 'react'
import { SectionHead } from '@/components/SectionHead/SectionHead'
import { focusAreas } from '@/data/focus'
import { useBatchReveal } from '@/hooks/useBatchReveal'

const pad = (n: number) => String(n).padStart(2, '0')

/** Three areas of engineering focus as a strict typographic index: no bars, no icons. */
export function Focus() {
  const list = useRef<HTMLOListElement>(null)
  useBatchReveal(list)

  return (
    <section id="focus" aria-labelledby="focus-title" className="section">
      <div className="wrap">
        <SectionHead
          id="focus"
          index="02"
          label="Engineering focus"
          title={
            <>
              Where the <em className="serif font-normal">engineering</em> goes
            </>
          }
          description="Three layers of one system: the phone, the API, the interface."
          aside={`${pad(focusAreas.length)} areas`}
        />

        <ol ref={list} className="border-b border-border-strong">
          {focusAreas.map((area, i) => (
            <li key={area.id} data-reveal-item className="border-t border-border-strong">
              <div className="index-row grid-12 gap-y-4 py-[clamp(1.75rem,3.4vw,3.25rem)]">
                <span className="meta col-span-12 md:col-span-1">
                  <b className="accent">{pad(i + 1)}</b> / {pad(focusAreas.length)}
                </span>
                <h3 className="col-span-12 text-[clamp(1.7rem,4.3vw,4.6rem)] leading-[0.92] md:col-span-7">{area.title}</h3>
                <div className="col-span-12 md:col-span-4 md:col-start-9">
                  <p className="muted max-w-sm text-muted">{area.summary}</p>
                  <ul className="meta mt-5 flex flex-wrap gap-x-3 gap-y-1">
                    {area.items.map((item, k) => (
                      <li key={item} className="flex gap-3">
                        {item}
                        {k < area.items.length - 1 && <span aria-hidden>/</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
