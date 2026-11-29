import { useEffect, useRef, useState } from 'react'
import { gsap } from '@/lib/gsap'
import { useReducedMotion } from '@/lib/env'
import { markIntroDone } from '@/lib/intro'
import { lockScroll } from '@/lib/scroll'
import { site } from '@/data/site'

const FONTS = [
  '800 1em "Bricolage Grotesque Variable"',
  '400 1em "Geist Variable"',
  '400 1em "Geist Mono Variable"',
  'italic 400 1em "Instrument Serif"',
]

/** Resolves when the key faces are ready, or after `ms` so a slow network never traps the visitor. */
function fontsReady(ms: number): Promise<void> {
  const loads = Promise.all(FONTS.map((font) => document.fonts.load(font))).then(() => undefined)
  const timeout = new Promise<void>((resolve) => window.setTimeout(resolve, ms))
  return Promise.race([loads.catch(() => undefined), timeout])
}

/**
 * Percentage counter that ends in a curtain wipe. The hero choreography is released
 * (markIntroDone) halfway through the wipe so the two moves overlap.
 */
export function Preloader() {
  const reduced = useReducedMotion()
  const [gone, setGone] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const count = useRef<HTMLSpanElement>(null)
  const bar = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (reduced) {
      markIntroDone()
      return
    }
    const rootEl = root.current
    const countEl = count.current
    const barEl = bar.current
    if (!rootEl || !countEl || !barEl) return

    const unlock = lockScroll()
    let cancelled = false
    const counter = { value: 0 }

    const ctx = gsap.context(() => {
      gsap.set(barEl, { scaleX: 0, transformOrigin: '0% 50%' })
      gsap.from('[data-pre-in]', { opacity: 0, y: 16, duration: 0.9, ease: 'expo.out', stagger: 0.08, delay: 0.1 })

      const progress = gsap.to(counter, {
        value: 100,
        duration: 1.9,
        ease: 'power2.inOut',
        onUpdate: () => {
          countEl.textContent = String(Math.round(counter.value)).padStart(3, '0')
          gsap.set(barEl, { scaleX: counter.value / 100 })
        },
      })

      Promise.all([progress.then(), fontsReady(3500)]).then(() => {
        if (cancelled) return
        gsap
          .timeline({
            onComplete: () => {
              unlock()
              setGone(true)
            },
          })
          .to(countEl, { yPercent: -30, opacity: 0, duration: 0.5, ease: 'power3.in' })
          .to('[data-pre-in]', { opacity: 0, duration: 0.3 }, '<')
          .to(rootEl, { clipPath: 'inset(0 0 100% 0)', duration: 1.15, ease: 'expo.inOut' }, '>-0.05')
          .call(markIntroDone, [], '<+0.5')
      })
    }, rootEl)

    return () => {
      cancelled = true
      ctx.revert()
      unlock()
    }
  }, [reduced])

  if (reduced || gone) return null

  return (
    <div
      ref={root}
      role="status"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[300] flex flex-col justify-between bg-bg px-[var(--gutter)] py-6 text-fg"
      style={{ clipPath: 'inset(0 0 0% 0)' }}
    >
      <div className="meta flex items-start justify-between" data-pre-in>
        <span>
          <strong>{site.name}</strong>
        </span>
        <span className="hidden sm:inline">Portfolio — Software &amp; Web</span>
        <span>©{new Date().getFullYear()}</span>
      </div>

      <div>
        <div className="mb-4 flex items-end justify-between" data-pre-in>
          <span className="meta">[ Loading ]</span>
          <span className="meta hidden sm:inline">{site.title}</span>
        </div>
        <div className="overflow-hidden">
          <span
            className="display block text-[clamp(9rem,34vw,34rem)] tabular-nums leading-[0.78]"
            aria-hidden
          >
            <span ref={count}>000</span>
            <span className="serif text-accent">%</span>
          </span>
        </div>
        <span className="mt-6 block h-px w-full bg-border-strong" aria-hidden>
          <span ref={bar} className="block h-px w-full bg-accent" />
        </span>
      </div>
    </div>
  )
}
