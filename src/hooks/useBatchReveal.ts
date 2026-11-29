import { useEffect } from 'react'
import type { RefObject } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { reducedMotion } from '@/lib/env'

/**
 * Staggered scroll reveal for every `[data-reveal-item]` inside `container`.
 * Items that already played are left alone, so appending rows (load more, filters)
 * never replays the ones above them. Only opacity and transform are animated.
 */
export function useBatchReveal(container: RefObject<HTMLElement | null>, deps: unknown[] = []): void {
  useEffect(() => {
    const root = container.current
    if (!root || reducedMotion()) return

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('[data-reveal-item]:not([data-revealed])', root)
      if (items.length === 0) return
      gsap.set(items, { opacity: 0, y: 48 })
      ScrollTrigger.batch(items, {
        start: 'top 92%',
        once: true,
        onEnter: (batch) => {
          batch.forEach((el) => ((el as HTMLElement).dataset.revealed = '1'))
          gsap.to(batch, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.07, overwrite: true })
        },
      })
    }, root)

    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
