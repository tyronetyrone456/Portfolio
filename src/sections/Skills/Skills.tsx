import { useRef } from 'react'
import { KineticMarquee } from '@/components/KineticMarquee/KineticMarquee'
import { SectionHead } from '@/components/SectionHead/SectionHead'
import { skillGroups } from '@/data/skills'
import { useBatchReveal } from '@/hooks/useBatchReveal'

const tools = Array.from(new Set(skillGroups.flatMap((group) => group.skills)))
const total = tools.length
const half = Math.ceil(total / 2)
const pad = (n: number) => String(n).padStart(2, '0')

export function Skills() {
  const list = useRef<HTMLUListElement>(null)
  useBatchReveal(list)

  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <div className="wrap">
        <SectionHead
          id="skills"
          index="04"
          label="Capabilities"
          title={
            <>
              Technologies I <em className="serif font-normal">work</em> with
            </>
          }
          description="The languages, frameworks, and tools I use in my coursework and personal projects."
          aside={`${pad(total)} items`}
        />

      </div>

      {/* Two tickers running against each other; both follow scroll velocity and direction. */}
      <div className="mb-[clamp(3.5rem,7vw,7rem)] space-y-1 border-y border-border-strong py-5">
        <KineticMarquee
          items={tools.slice(0, half)}
          speed={70}
          className="font-display text-[clamp(2.4rem,7.4vw,7.5rem)] leading-[1.02] font-extrabold tracking-[-0.045em]"
        />
        <KineticMarquee
          items={tools.slice(half)}
          speed={70}
          reverse
          outline
          className="font-display text-[clamp(2.4rem,7.4vw,7.5rem)] leading-[1.02] font-extrabold tracking-[-0.045em]"
        />
      </div>

      <div className="wrap">
        <ul ref={list} className="border-b border-border-strong">
          {skillGroups.map((group, index) => (
            <li key={group.id} data-reveal-item className="border-t border-border-strong">
              <div className="grid-12 gap-y-4 py-[clamp(1.5rem,3vw,2.75rem)]">
                <p className="meta col-span-12 md:col-span-1">
                  <b className="accent">{pad(index + 1)}</b>
                </p>
                <h3 className="col-span-12 text-[clamp(1.6rem,2.6vw,2.6rem)] leading-[0.95] md:col-span-4">{group.title}</h3>
                <ul className="col-span-12 flex flex-wrap gap-x-[0.7em] gap-y-1 text-[clamp(1.25rem,2.2vw,2.2rem)] leading-[1.15] font-medium tracking-[-0.025em] md:col-span-7">
                  {group.skills.map((skill, i) => (
                    <li key={skill} className="flex gap-[0.7em]">
                      {skill}
                      {i < group.skills.length - 1 && (
                        <span aria-hidden className="text-subtle">
                          /
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
