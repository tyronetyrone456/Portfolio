import { useEffect, useRef } from 'react'
import { SectionHead } from '@/components/SectionHead/SectionHead'
import { Counter } from '@/components/Counter/Counter'
import { certificates } from '@/data/certificates'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { site } from '@/data/site'
import { skillGroups } from '@/data/skills'
import { gsap, SplitText } from '@/lib/gsap'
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
    if (reducedMotion()) return

    const ctx = gsap.context(() => {
      // Scroll-scrubbed word reveal: each word darkens as the paragraph crosses the viewport.
      if (textEl) {
        SplitText.create(textEl, {
          type: 'words',
          autoSplit: true,
          onSplit(self) {
            return gsap.fromTo(
              self.words,
              { opacity: 0.16 },
              {
                opacity: 1,
                ease: 'none',
                stagger: 0.1,
                scrollTrigger: { trigger: textEl, start: 'top 80%', end: 'bottom 50%', scrub: 0.8 },
              },
            )
          },
        })
      }

      // Plate reveal: the frame wipes open while the photograph settles from 1.15 to 1.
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
            scrollTrigger: { trigger: imageEl, start: 'top 82%', once: true },
          },
        )
        gsap.fromTo(
          media,
          { scale: 1.15, yPercent: -4 },
          {
            scale: 1,
            yPercent: 4,
            ease: 'none',
            scrollTrigger: { trigger: imageEl, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      }
    }, root.current ?? undefined)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} id="about" aria-labelledby="about-title" className="section">
      <div className="wrap">
        <SectionHead
          id="about"
          index="02"
          label="About / Background"
          title={
            <>
              A student who <em className="serif font-normal">builds</em> to learn
            </>
          }
          description="A little context on who I am and where I'm heading."
        />

        <div className="grid-12 gap-y-14">
          {/* Statement */}
          <p
            ref={statement}
            className="col-span-12 font-serif text-[clamp(2rem,4.4vw,4.6rem)] leading-[1.04] md:col-span-10 md:col-start-3"
          >
            {bio[0]}
          </p>

          {/* Plate */}
          {photo && (
            <div ref={portrait} className="col-span-12 md:col-span-4 md:col-start-1">
              <div data-portrait-frame className="relative aspect-[4/5] overflow-hidden border border-border-strong bg-surface-2">
                <img
                  data-portrait-media
                  src={photo}
                  alt={`Portrait of ${site.name}`}
                  loading="lazy"
                  className="size-full object-cover object-top grayscale"
                />
              </div>
              <p className="meta mt-3 flex justify-between">
                <span>Fig. 01</span>
                <span>{site.name}</span>
              </p>
            </div>
          )}

          {/* Particulars */}
          <div className="col-span-12 md:col-span-4 md:col-start-6">
            <p className="meta mb-4">Background</p>
            <dl className="border-b border-border">
              {factRows.map((row) => (
                <div key={row.label} className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-border py-3">
                  <dt className="meta pt-0.5">{row.label}</dt>
                  <dd className="text-[0.95rem]">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Second paragraph, interests, figures */}
          <div className="col-span-12 md:col-span-3 md:col-start-10">
            <p className="text-muted">{bio[1]}</p>
            <p className="meta mt-8 mb-3">Career interests</p>
            <ul className="space-y-1">
              {facts.careerInterests.map((interest, i) => (
                <li key={interest} className="flex gap-3 border-t border-border py-2">
                  <span className="meta">{String(i + 1).padStart(2, '0')}</span>
                  {interest}
                </li>
              ))}
            </ul>
          </div>

          <dl className="col-span-12 grid grid-cols-3 gap-[var(--gutter)] border-t border-border pt-6 md:col-span-8 md:col-start-5">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dd className="font-display text-[clamp(1.9rem,7vw,7rem)] leading-[0.85] font-extrabold tracking-[-0.06em] tabular-nums">
                  <Counter to={stat.value} />
                  <span className="text-accent">+</span>
                </dd>
                <dt className="meta mt-3">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
