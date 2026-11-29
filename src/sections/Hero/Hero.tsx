import { useEffect, useRef } from 'react'
import { HeroField } from '@/components/HeroField/HeroField'
import { RevealText } from '@/components/RevealText/RevealText'
import { profile } from '@/data/profile'
import { site } from '@/data/site'
import { useLocalTime } from '@/hooks/useLocalTime'
import { useResumeStatus } from '@/hooks/useResumeAvailable'
import { gsap } from '@/lib/gsap'
import { reducedMotion } from '@/lib/env'
import { onIntroDone } from '@/lib/intro'
import { cn } from '@/utils'

const tone = {
  neutral: 'bg-fg',
  open: 'bg-emerald-600',
  busy: 'bg-amber-600',
} as const

// Tayabas City, Quezon.
const COORDINATES = '14.03°N 121.59°E'

export function Hero() {
  const section = useRef<HTMLElement>(null)
  const nameBlock = useRef<HTMLDivElement>(null)
  // Entrance targets start at opacity 0 (inline) and GSAP brings them in once the curtain lifts.
  const rising = useRef<HTMLElement[]>([])
  const rise = (i: number) => (el: HTMLElement | null) => {
    if (el) rising.current[i] = el
  }
  const resumeStatus = useResumeStatus()
  const time = useLocalTime('Asia/Manila')
  const parts = site.name.split(' ')
  const lastName = parts.pop() ?? ''
  const firstLine = parts.join(' ')

  useEffect(() => {
    const root = section.current
    if (!root) return
    const items = rising.current.filter(Boolean)

    if (reducedMotion()) {
      gsap.set(items, { opacity: 1 })
      return
    }

    gsap.set(items, { y: 24 })
    const off = onIntroDone(() => {
      gsap.to(items, { opacity: 1, y: 0, duration: 1.4, ease: 'expo.out', stagger: 0.1, delay: 0.6, overwrite: 'auto' })
    })

    // The name sinks into the page slower than the scroll, like a plate under glass.
    const ctx = gsap.context(() => {
      gsap.to(nameBlock.current, {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, root)

    return () => {
      off()
      ctx.revert()
    }
  }, [])

  return (
    <section ref={section} id="home" aria-labelledby="home-title" className="relative min-h-svh overflow-hidden">
      <HeroField />

      <div className="wrap relative flex min-h-svh flex-col pt-[calc(var(--nav-h)+1.25rem)] pb-8">
        {/* Colophon row: four columns of live metadata. */}
        <div className="grid-12 gap-y-3 border-b border-border pb-4" ref={rise(1)} style={{ opacity: 0 }}>
          <p className="meta order-1 col-span-7 md:order-none md:col-span-3">
            <b className="accent">(00)</b>&nbsp;&nbsp;Portfolio / {new Date().getFullYear()}
          </p>
          <p className="meta order-3 col-span-12 flex items-center gap-2 md:order-none md:col-span-3">
            <span aria-hidden className={cn('size-1.5', tone[site.availability.tone])} />
            <b>{site.availability.label}</b>
          </p>
          <p className="meta order-4 col-span-12 md:order-none md:col-span-3">
            {profile.facts.location} {COORDINATES}
          </p>
          <p className="meta order-2 col-span-5 text-right md:order-none md:col-span-3">
            <b>{time || '--:--:--'}</b> UTC+8
          </p>
        </div>

        <div className="flex-1" />

        <div ref={nameBlock}>
          <h1
            id="home-title"
            className="display text-[length:var(--fs-mega)] leading-[0.82] tracking-[-0.055em]"
            aria-label={site.name}
          >
            <RevealText as="span" className="block" waitForIntro duration={1.6} stagger={0.1}>
              {firstLine}
            </RevealText>
            <RevealText as="span" className="block sm:pl-[8.333%]" waitForIntro duration={1.6} stagger={0.1} delay={0.12}>
              {lastName}
            </RevealText>
          </h1>
        </div>

        <div className="grid-12 mt-[clamp(2.5rem,5vw,5rem)] gap-y-8 border-t border-border pt-6">
          <div className="col-span-12 md:col-span-5" ref={rise(2)} style={{ opacity: 0 }}>
            <p className="meta mb-1">
              <b>{site.role}</b>
            </p>
            <p className="meta mb-5">{site.title}</p>
            <p className="serif max-w-[16ch] text-[clamp(2rem,3.6vw,3.8rem)] leading-[0.98]">{site.headline}</p>
          </div>

          <div className="col-span-12 md:col-span-3 md:col-start-7" ref={rise(3)} style={{ opacity: 0 }}>
            <p className="max-w-sm text-muted">{site.intro}</p>
          </div>

          <ul className="col-span-12 md:col-span-3 md:col-start-10" ref={rise(4)} style={{ opacity: 0 }}>
            {[
              { href: '#projects', label: 'Selected work', mark: '↓', cursor: 'SCROLL' },
              ...(resumeStatus === 'available'
                ? [{ href: site.resume.path, label: 'Résumé (PDF)', mark: '↓', cursor: 'DOWNLOAD', download: site.resume.downloadName }]
                : []),
              { href: '#contact', label: 'Contact', mark: '→', cursor: 'WRITE' },
            ].map((item) => (
              <li key={item.label} className="border-t border-border last:border-b">
                <a
                  href={item.href}
                  download={'download' in item ? item.download : undefined}
                  data-cursor={item.cursor}
                  className="link-arrow group flex items-baseline justify-between py-3 font-display text-[1.15rem] font-bold tracking-[-0.03em] transition-colors hover:text-accent"
                >
                  {item.label}
                  <span className="arrow meta text-inherit">{item.mark}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
