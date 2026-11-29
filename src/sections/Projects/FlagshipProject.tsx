import { useEffect, useRef } from 'react'
import { DeviceFrame } from '@/components/DeviceFrame/DeviceFrame'
import { ScreenPlates } from '@/components/ScreenPlates/ScreenPlates'
import { Magnetic } from '@/components/Magnetic/Magnetic'
import { RevealText } from '@/components/RevealText/RevealText'
import { SampleBadge } from '@/components/SampleBadge/SampleBadge'
import { gsap } from '@/lib/gsap'
import { reducedMotion } from '@/lib/env'
import type { Project } from '@/types'
import { isExternalUrl, isSample } from '@/utils'

interface FlagshipProps {
  project: Project
  index: string
  total: string
  onOpen: (project: Project) => void
}

function titleParts(project: Project): { main: string; sub: string } {
  const [main, ...rest] = project.title.split(': ')
  return rest.length ? { main, sub: rest.join(': ') } : { main: project.title, sub: project.summary }
}

/**
 * A single project given the whole stage: masthead, a large device frame that opens the case
 * study, and a three-column abstract (problem, architecture, highlights) set as a hairline strip.
 */
export function FlagshipProject({ project, index, total, onOpen }: FlagshipProps) {
  const stage = useRef<HTMLDivElement>(null)
  const { main, sub } = titleParts(project)
  const highlights = project.highlights ?? project.features
  const links = [
    project.demoUrl && { label: 'Live demo', href: project.demoUrl, cursor: 'LIVE DEMO' },
    project.repoUrl && { label: 'Source on GitHub', href: project.repoUrl, cursor: 'GITHUB' },
  ].filter((l): l is { label: string; href: string; cursor: string } => Boolean(l))

  // The frame wipes open as it arrives and the plate settles from 1.15 to 1 while it scrolls past.
  useEffect(() => {
    const el = stage.current
    if (!el || reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-flagship-frame]',
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.6,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: el, start: 'top 78%', once: true },
        },
      )
      gsap.fromTo(
        '[data-flagship-plate]',
        { scale: 1.15 },
        { scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'center center', scrub: true } },
      )
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={stage}>
      <div className="meta grid-12 border-t border-border-strong py-3">
        <span className="col-span-6 md:col-span-3">
          <b className="accent">{index}</b> / {total} — Featured
        </span>
        <span className="col-span-6 text-right md:col-span-3 md:text-left">{project.platform ?? project.category}</span>
        <span className="col-span-6 hidden md:block">{project.stack.slice(0, 4).join(' / ')}</span>
      </div>

      <div className="py-[clamp(1.5rem,3vw,3rem)]">
        <RevealText
          as="h3"
          className="display text-[clamp(2rem,10.4vw,14rem)] leading-[0.86] tracking-[-0.055em]"
          duration={1.5}
        >
          {main}
        </RevealText>
        <p className="serif mt-5 max-w-3xl text-[clamp(1.6rem,3.2vw,3.4rem)] leading-[1] text-fg">{sub}</p>
      </div>

      <div className="grid-12 items-start gap-y-10">
        {/* Frame and detail plates */}
        <div className="col-span-12 lg:order-2 lg:col-span-8">
        <button
          type="button"
          onClick={() => onOpen(project)}
          data-cursor="VIEW CASE"
          aria-label={`View case: ${project.title}`}
          className="block w-full text-left"
        >
          <span data-flagship-frame className="block overflow-hidden border border-border bg-surface-2">
            <span data-flagship-plate className="block">
              <DeviceFrame
                kind={project.frame ?? (project.image ? 'browser' : 'phone')}
                src={project.image}
                alt={`Screenshot of ${project.title}`}
                index={index}
                title={main}
                category={project.category}
                url={project.demoUrl}
              />
            </span>
          </span>
          <span className="meta mt-3 flex justify-between">
            <span>Fig. {index}</span>
            <span>Open the case study ↗</span>
          </span>
        </button>
        {project.image && project.screens && (
          <ScreenPlates src={project.image} alt={`Detail of ${project.title}`} screens={project.screens} className="mt-6" />
        )}
        </div>

        {/* Summary */}
        <div className="col-span-12 flex flex-col gap-10 lg:sticky lg:top-24 lg:order-1 lg:col-span-4 lg:self-start">
          <div>
            <p className="meta mb-3">Overview {isSample(project) && <SampleBadge />}</p>
            <p className="max-w-md text-[length:var(--fs-lead)] leading-snug">{project.summary}</p>
            <button
              type="button"
              onClick={() => onOpen(project)}
              data-cursor="VIEW CASE"
              className="link link-arrow mt-6 font-display text-xl font-extrabold tracking-[-0.03em]"
            >
              Read the case study <span className="arrow">↗</span>
            </button>
          </div>

          {links.length > 0 && (
            <ul className="border-b border-border">
              {links.map((link) => (
                <li key={link.href} className="border-t border-border">
                  <Magnetic strength={0.08} reach={50} display="flex" className="w-full">
                    <a
                      href={link.href}
                      {...(isExternalUrl(link.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      data-cursor={link.cursor}
                      className="link-arrow flex w-full items-baseline justify-between py-3 font-display text-[1.25rem] font-bold tracking-[-0.03em] transition-colors duration-500 hover:text-accent"
                    >
                      {link.label}
                      <span className="arrow meta text-inherit">↗</span>
                    </a>
                  </Magnetic>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Abstract strip */}
      <dl className="mt-[clamp(2.5rem,5vw,5rem)] grid border-t border-border-strong md:grid-cols-3">
        <div className="border-b border-border py-6 md:border-r md:border-b-0 md:pr-8">
          <dt className="meta mb-3">
            <b className="accent">01</b>&nbsp;&nbsp;The problem
          </dt>
          <dd className="font-serif text-[clamp(1.3rem,1.9vw,1.9rem)] leading-[1.1]">
            {(project.problem ?? project.description).split('. ')[0].replace(/\.$/, '')}.
          </dd>
        </div>
        <div className="border-b border-border py-6 md:border-r md:border-b-0 md:px-8">
          <dt className="meta mb-3">
            <b className="accent">02</b>&nbsp;&nbsp;Architecture
          </dt>
          <dd className="space-y-0.5 font-display text-[clamp(1.05rem,1.4vw,1.3rem)] font-bold tracking-[-0.02em]">
            {(project.architecture ?? []).slice(0, 4).map((row) => (
              <span key={row.layer} className="flex justify-between gap-4 border-b border-border py-1.5 last:border-b-0">
                <span className="meta pt-1">{row.layer}</span>
                <span className="text-right">{row.choice}</span>
              </span>
            ))}
          </dd>
        </div>
        <div className="py-6 md:pl-8">
          <dt className="meta mb-3">
            <b className="accent">03</b>&nbsp;&nbsp;Engineering highlights
          </dt>
          <dd>
            <ol>
              {highlights.slice(0, 4).map((item, i) => (
                <li key={item} className="flex gap-4 border-b border-border py-1.5 text-[0.98rem] last:border-b-0">
                  <span className="meta pt-0.5">{String(i + 1).padStart(2, '0')}</span>
                  {item}
                </li>
              ))}
            </ol>
            {highlights.length > 4 && <p className="meta mt-2">+{highlights.length - 4} more in the case study</p>}
          </dd>
        </div>
      </dl>
    </div>
  )
}
