import { useEffect, useRef } from 'react'
import { sectionIds } from '@/data/navigation'
import { useActiveSection } from '@/hooks/useActiveSection'
import { ScrollTrigger } from '@/lib/gsap'
import { useIntroDone } from '@/lib/intro'

const LABELS: Record<string, string> = {
  home: 'Index',
  projects: 'Selected works',
  focus: 'Engineering focus',
  about: 'About',
  skills: 'Capabilities',
  certificates: 'Certificates',
  journey: 'Education',
  interests: 'Interests',
  github: 'GitHub',
  resume: 'Résumé',
  contact: 'Contact',
}

/** Fixed mono read-out: page progress and the section currently under the viewport's midline. */
export function ScrollIndicator() {
  const percent = useRef<HTMLSpanElement>(null)
  const bar = useRef<HTMLSpanElement>(null)
  const topBar = useRef<HTMLDivElement>(null)
  const introDone = useIntroDone()
  const active = useActiveSection(sectionIds)
  const order = sectionIds.indexOf(active)

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const p = self.progress
        if (percent.current) percent.current.textContent = String(Math.round(p * 100)).padStart(3, '0')
        if (bar.current) bar.current.style.transform = `scaleY(${p})`
        if (topBar.current) topBar.current.style.transform = `scaleX(${p})`
      },
    })
    return () => trigger.kill()
  }, [])

  return (
    <>
      {/* Phones and tablets: a hairline progress bar along the top edge. */}
      <div
        ref={topBar}
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-[210] h-[2px] origin-left bg-accent lg:hidden"
        style={{ transform: 'scaleX(0)' }}
      />
      <div
      aria-hidden
      className="meta pointer-events-none fixed top-1/2 right-0 z-[170] hidden -translate-y-1/2 flex-col items-center gap-3 bg-bg px-1.5 py-3 transition-opacity duration-700 lg:flex"
      style={{ opacity: introDone ? 1 : 0 }}
    >
      <span className="[writing-mode:vertical-rl]">
        <b>
          <span ref={percent}>000</span>%
        </b>
      </span>
      <span className="relative block h-16 w-px bg-border-strong">
        <span ref={bar} className="absolute inset-0 origin-top bg-accent" style={{ transform: 'scaleY(0)' }} />
      </span>
      <span className="[writing-mode:vertical-rl]">
        {String(Math.max(order, 0)).padStart(2, '0')} / {String(sectionIds.length - 1).padStart(2, '0')} {LABELS[active] ?? ''}
      </span>
    </div>
  </>
  )
}
