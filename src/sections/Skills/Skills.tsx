import { useRef } from 'react'
import { KineticMarquee } from '@/components/KineticMarquee/KineticMarquee'
import { SectionHead } from '@/components/SectionHead/SectionHead'
import { skillGroups } from '@/data/skills'
import { useBatchReveal } from '@/hooks/useBatchReveal'

const tools = Array.from(new Set(skillGroups.flatMap((group) => group.skills)))
const half = Math.ceil(tools.length / 2)

export function Skills() {
  const groups = useRef<HTMLDivElement>(null)
  useBatchReveal(groups)

  return (
    <section id="skills" aria-labelledby="skills-title" className="section overflow-hidden">
      <div className="wrap">
        <SectionHead
          id="skills"
          index="03"
          label="Stack"
          title={
            <>
              Technologies I <em className="serif font-normal">work</em> with
            </>
          }
          description="The languages, frameworks, and tools I use in my coursework and personal projects."
          aside={`(${String(tools.length).padStart(2, '0')})`}
        />
      </div>

      {/* Two tickers running against each other; both react to scroll velocity. */}
      <div className="mb-[clamp(4rem,8vw,8rem)] space-y-2 border-y border-border py-6">
        <KineticMarquee
          items={tools.slice(0, half)}
          speed={80}
          className="font-display text-[clamp(3rem,9vw,9.5rem)] leading-[1.05] font-semibold tracking-[-0.05em]"
        />
        <KineticMarquee
          items={tools.slice(half)}
          speed={80}
          reverse
          outline
          className="font-display text-[clamp(3rem,9vw,9.5rem)] leading-[1.05] font-semibold tracking-[-0.05em]"
        />
      </div>

      <div className="wrap">
        <div ref={groups} className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <div key={group.id} data-reveal-item className="border-t border-border-strong pt-4">
              <p className="meta mb-6 flex items-center justify-between">
                <span>
                  <strong>[{String(index + 1).padStart(2, '0')}]</strong> {group.title}
                </span>
                <group.icon className="size-4" aria-hidden />
              </p>
              <ul>
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="swap-host flex items-baseline justify-between border-b border-border py-2.5 font-display text-[clamp(1.15rem,1.7vw,1.6rem)] font-medium tracking-[-0.025em] transition-colors hover:text-accent"
                  >
                    {skill}
                    <span className="meta">{String(group.skills.indexOf(skill) + 1).padStart(2, '0')}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
