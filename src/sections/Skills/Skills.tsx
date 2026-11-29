import { useRef } from 'react'
import { SectionHead } from '@/components/SectionHead/SectionHead'
import { skillGroups } from '@/data/skills'
import { useBatchReveal } from '@/hooks/useBatchReveal'

const total = new Set(skillGroups.flatMap((group) => group.skills)).size
const pad = (n: number) => String(n).padStart(2, '0')

export function Skills() {
  const list = useRef<HTMLUListElement>(null)
  useBatchReveal(list)

  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <div className="wrap">
        <SectionHead
          id="skills"
          index="03"
          label="Capabilities"
          title={
            <>
              Technologies I <em className="serif font-normal">work</em> with
            </>
          }
          description="The languages, frameworks, and tools I use in my coursework and personal projects."
          aside={`${pad(total)} items`}
        />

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
