import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight, Mail } from 'lucide-react'
import { Button } from '@/components/Button/Button'
import { HeroCanvas } from '@/components/HeroCanvas/HeroCanvas'
import { RevealText } from '@/components/RevealText/RevealText'
import { profile } from '@/data/profile'
import { site } from '@/data/site'
import { useLocalTime } from '@/hooks/useLocalTime'
import { useResumeStatus } from '@/hooks/useResumeAvailable'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { reducedMotion } from '@/lib/env'
import { onIntroDone } from '@/lib/intro'
import { cn } from '@/utils'

const badgeTone = {
  neutral: 'bg-accent',
  open: 'bg-emerald-500',
  busy: 'bg-amber-500',
} as const

// Tayabas City, Quezon.
const COORDINATES = '14.03°N 121.59°E'

export function Hero() {
  const section = useRef<HTMLElement>(null)
  const nameBlock = useRef<HTMLDivElement>(null)
  const resumeStatus = useResumeStatus()
  const time = useLocalTime('Asia/Manila')
  const [firstName, ...rest] = site.name.split(' ')
  const lastName = rest.pop() ?? ''
  const middle = rest.join(' ')

  useEffect(() => {
    const root = section.current
    if (!root) return
    const items = gsap.utils.toArray<HTMLElement>('[data-hero-in]', root)

    if (reducedMotion()) {
      gsap.set(items, { opacity: 1 })
      return
    }

    gsap.set(items, { y: 28 })
    const off = onIntroDone(() => {
      gsap.to(items, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: 0.09, delay: 0.55, overwrite: 'auto' })
    })

    // Parallax: the name drifts up and the field dims as the hero leaves.
    const ctx = gsap.context(() => {
      gsap.to(nameBlock.current, {
        yPercent: -14,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('[data-hero-canvas]', {
        opacity: 0.15,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, root)

    return () => {
      off()
      ctx.revert()
      ScrollTrigger.refresh()
    }
  }, [])

  return (
    <section
      ref={section}
      id="home"
      aria-labelledby="home-title"
      className="relative min-h-svh overflow-hidden"
    >
      <div data-hero-canvas className="absolute inset-0">
        <HeroCanvas />
      </div>

      <div className="wrap relative flex min-h-svh flex-col justify-between pt-[calc(var(--nav-h)+1.75rem)] pb-8">
        {/* Status row: availability, coordinates, live local time. */}
        <div className="meta grid gap-3 sm:grid-cols-3" data-hero-in>
          <span className="flex items-center gap-2.5">
            <span className="relative flex size-2" aria-hidden>
              <span
                className={cn(
                  'absolute inline-flex size-full rounded-full opacity-60 motion-safe:animate-ping',
                  badgeTone[site.availability.tone],
                )}
              />
              <span className={cn('relative inline-flex size-2 rounded-full', badgeTone[site.availability.tone])} />
            </span>
            <strong>{site.availability.label}</strong>
          </span>
          <span className="sm:text-center">
            {profile.facts.location} — {COORDINATES}
          </span>
          <span className="sm:text-right">
            <strong>{time || '--:--:--'}</strong> UTC+8
          </span>
        </div>

        <div>
          <div ref={nameBlock}>
            <h1 id="home-title" className="display text-[length:var(--fs-mega)] text-fg" aria-label={site.name}>
              <RevealText as="span" className="block sm:pl-[9vw]" waitForIntro stagger={0.1} duration={1.5}>
                {middle ? `${firstName} ${middle}` : firstName}
              </RevealText>
              <RevealText
                as="span"
                className="block -mt-[0.06em]"
                waitForIntro
                stagger={0.1}
                duration={1.5}
                delay={0.12}
              >
                {lastName}
              </RevealText>
            </h1>
          </div>

          <div className="mt-[clamp(2rem,4vw,4.5rem)] grid items-end gap-10 border-t border-border pt-6 md:grid-cols-12">
            <div className="md:col-span-5" data-hero-in>
              <p className="meta mb-4">[ {site.title} ]</p>
              <p className="max-w-md font-display text-[length:var(--fs-h3)] leading-[1.05] font-medium tracking-[-0.03em]">
                {site.headline}
              </p>
            </div>

            <div className="md:col-span-4 md:col-start-7" data-hero-in>
              <p className="max-w-md text-muted">{site.intro}</p>
            </div>

            <div className="flex flex-col items-start gap-3 md:col-span-2 md:col-start-11 md:items-end" data-hero-in>
              <Button href="#projects" icon={ArrowDown} cursorLabel="SCROLL">
                View work
              </Button>
              {resumeStatus === 'available' && (
                <Button
                  href={site.resume.path}
                  download={site.resume.downloadName}
                  variant="secondary"
                  icon={ArrowUpRight}
                  cursorLabel="DOWNLOAD"
                >
                  Resume
                </Button>
              )}
              <Button href="#contact" variant="ghost" icon={Mail} iconPosition="left">
                Contact
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
