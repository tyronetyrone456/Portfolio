import { useEffect, useRef, useState } from 'react'
import { gsap } from '@/lib/gsap'
import { useReducedMotion } from '@/lib/env'
import { markIntroDone } from '@/lib/intro'
import { lockScroll } from '@/lib/scroll'
import { site } from '@/data/site'

const FONTS = [
  '800 1em "Syne Variable"',
  '400 1em "Hanken Grotesk Variable"',
  '400 1em "JetBrains Mono Variable"',
  'italic 400 1em "Instrument Serif"',
]

/** Resolves when the key faces are ready, or after `ms` so a slow network never traps the visitor. */
function fontsReady(ms: number): Promise<void> {
  const loads = Promise.all(FONTS.map((font) => document.fonts.load(font))).then(() => undefined)
  const timeout = new Promise<void>((resolve) => window.setTimeout(resolve, ms))
  return Promise.race([loads.catch(() => undefined), timeout])
}

/**
 * A plain counter on bare paper, then a clip-path curtain lifts to reveal the hero.
 * The hero choreography is released halfway through the wipe so the two moves overlap.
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
      gsap.from('[data-pre-in]', { opacity: 0, y: 14, duration: 1, ease: 'expo.out', stagger: 0.08, delay: 0.1 })

      const progress = gsap.to(counter, {
        value: 100,
        duration: 2,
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
          .to([countEl, '[data-pre-in]'], { opacity: 0, duration: 0.4, ease: 'power2.in' })
          .to(rootEl, { clipPath: 'inset(0 0 100% 0)', duration: 1.3, ease: 'expo.inOut' }, '>-0.05')
          .call(markIntroDone, [], '<+0.55')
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
      className="fixed inset-0 z-[300] flex flex-col justify-between bg-bg px-[var(--gutter)] pt-6 pb-[var(--gutter)] text-fg"
      style={{ clipPath: 'inset(0 0 0% 0)' }}
    >
      <div className="meta grid grid-cols-3" data-pre-in>
        <span>
          <b>{site.name}</b>
        </span>
        <span className="hidden sm:block">Portfolio — Software &amp; Web</span>
        <span className="text-right">Index / {new Date().getFullYear()}</span>
      </div>

      <div>
        <p className="meta mb-3" data-pre-in>
          Loading
        </p>
        <span
          className="display block text-[clamp(8rem,32vw,30rem)] leading-[0.74] tabular-nums"
          aria-hidden
        >
          <span ref={count}>000</span>
        </span>
        <span className="mt-5 block h-px w-full bg-border-strong" aria-hidden>
          <span ref={bar} className="block h-px w-full bg-fg" />
        </span>
      </div>
    </div>
  )
}
