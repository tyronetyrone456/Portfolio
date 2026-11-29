import { useEffect, useRef } from 'react'
import { Counter } from '@/components/Counter/Counter'
import { SectionHead } from '@/components/SectionHead/SectionHead'
import { Tag } from '@/components/Tag/Tag'
import { certificates } from '@/data/certificates'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { site } from '@/data/site'
import { skillGroups } from '@/data/skills'
import { gsap, ScrollTrigger, SplitText } from '@/lib/gsap'
import { reducedMotion } from '@/lib/env'
import { selectPublished } from '@/utils'

const stats = [
  { label: 'Certificates', value: selectPublished(certificates).length },
  { label: 'Projects', value: selectPublished(projects).length },
  { label: 'Technologies', value: new Set(skillGroups.flatMap((g) => g.skills)).size },
].filter((stat) => stat.value > 0)

export function About() {
  const root = useRef<HTMLElement>(null)
  const statement = useRef<HTMLParagraphElement>(null)
  const portrait = useRef<HTMLDivElement>(null)
  const { facts, bio, photo } = profile

  const factRows = [
    { label: 'Degree', value: facts.degree },
    { label: 'University', value: facts.university },
    { label: 'Year level', value: facts.yearLevel },
    { label: 'Location', value: facts.location },
    { label: 'Goals', value: facts.goals },
    { label: 'Focus', value: 'Web, backend, and database development' },
  ].filter((row) => row.value)

  useEffect(() => {
    const textEl = statement.current
    const imageEl = portrait.current
    if (!textEl || reducedMotion()) return

    const ctx = gsap.context(() => {
      // Scroll-scrubbed word reveal: each word lights up as the paragraph crosses the viewport.
      const split = SplitText.create(textEl, {
        type: 'words',
        autoSplit: true,
        onSplit(self) {
          return gsap.fromTo(
            self.words,
            { opacity: 0.14 },
            {
              opacity: 1,
              ease: 'none',
              stagger: 0.1,
              scrollTrigger: { trigger: textEl, start: 'top 82%', end: 'bottom 48%', scrub: 0.6 },
            },
          )
        },
      })

      if (imageEl) {
        const frame = imageEl.querySelector('[data-portrait-frame]')
        const media = imageEl.querySelector('[data-portrait-media]')
        gsap.fromTo(
          frame,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.6,
            ease: 'expo.inOut',
            scrollTrigger: { trigger: imageEl, start: 'top 80%', once: true },
          },
        )
        gsap.fromTo(
          media,
          { scale: 1.35, yPercent: -6 },
          {
            scale: 1.08,
            yPercent: 6,
            ease: 'none',
            scrollTrigger: { trigger: imageEl, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      }

      return () => split.revert()
    }, root)

    return () => {
      ctx.revert()
      ScrollTrigger.refresh()
    }
  }, [])

  return (
    <section ref={root} id="about" aria-labelledby="about-title" className="section">
      <div className="wrap">
        <SectionHead
          id="about"
          index="02"
          label="About"
          title={
            <>
              A student who <em className="serif font-normal">builds</em> to learn
            </>
          }
          description="A little context on who I am and where I'm heading."
        />

        <div className="hairline-grid lg:grid-cols-12">
          {/* Statement */}
          <div className="p-6 sm:p-10 lg:col-span-8">
            <p
              ref={statement}
              className="font-display text-[clamp(1.6rem,3.3vw,3.4rem)] leading-[1.08] font-medium tracking-[-0.035em]"
            >
              {bio[0]}
            </p>
          </div>

          {/* Portrait */}
          {photo && (
            <div ref={portrait} className="relative min-h-[26rem] overflow-hidden lg:col-span-4 lg:row-span-2">
              <div data-portrait-frame className="absolute inset-0 overflow-hidden">
                <img
                  data-portrait-media
                  src={photo}
                  alt={`Portrait of ${site.name}`}
                  loading="lazy"
                  className="size-full object-cover object-top grayscale transition-[filter] duration-700 hover:grayscale-0"
                />
              </div>
              <p className="meta absolute right-4 bottom-4 left-4 flex justify-between text-white mix-blend-difference">
                <span>{site.name}</span>
                <span>BSIT</span>
              </p>
            </div>
          )}

          {/* Second paragraph + interests */}
          <div className="flex flex-col justify-between gap-10 p-6 sm:p-10 lg:col-span-5">
            <p className="max-w-md text-muted">{bio[1]}</p>
            <div>
              <p className="meta mb-4">// Career interests</p>
              <ul className="flex flex-wrap gap-2">
                {facts.careerInterests.map((interest) => (
                  <li key={interest}>
                    <Tag>{interest}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Facts */}
          <dl className="p-6 sm:p-10 lg:col-span-3">
            {factRows.map((row) => (
              <div key={row.label} className="border-b border-border py-3 first:pt-0 last:border-0 last:pb-0">
                <dt className="meta">{row.label}</dt>
                <dd className="mt-1 text-sm text-fg">{row.value}</dd>
              </div>
            ))}
          </dl>

          {/* Stats */}
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex items-end justify-between p-6 sm:p-10 ${i === 0 ? 'lg:col-span-4' : 'lg:col-span-4'}`}
            >
              <span className="meta">{stat.label}</span>
              <span className="font-display text-[clamp(3.5rem,8vw,8rem)] leading-[0.8] font-semibold tracking-[-0.06em] tabular-nums">
                <Counter to={stat.value} />
                <span className="serif text-accent">+</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
