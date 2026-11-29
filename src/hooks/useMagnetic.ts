import { useEffect } from 'react'
import type { RefObject } from 'react'
import { gsap } from '@/lib/gsap'
import { hasFinePointer, reducedMotion } from '@/lib/env'

interface MagneticOptions {
  /** How far the element travels toward the pointer, as a fraction of the offset. */
  strength?: number
  /** Extra distance (px) around the element in which the pull starts. */
  reach?: number
}

/**
 * Pulls `inner` toward the pointer while it is near `outer`, and springs back on exit.
 * `outer` is never transformed, so its rect stays a stable measuring stick.
 * Only transforms are animated, and the whole thing is skipped on touch devices.
 */
export function useMagnetic(
  outer: RefObject<HTMLElement | null>,
  inner: RefObject<HTMLElement | null>,
  { strength = 0.35, reach = 40 }: MagneticOptions = {},
): void {
  useEffect(() => {
    const host = outer.current
    const target = inner.current
    if (!host || !target || !hasFinePointer() || reducedMotion()) return

    const setX = gsap.quickTo(target, 'x', { duration: 0.6, ease: 'power3.out' })
    const setY = gsap.quickTo(target, 'y', { duration: 0.6, ease: 'power3.out' })
    let inside = false

    const onMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const near =
        event.clientX > rect.left - reach &&
        event.clientX < rect.right + reach &&
        event.clientY > rect.top - reach &&
        event.clientY < rect.bottom + reach

      if (near) {
        inside = true
        setX((event.clientX - cx) * strength)
        setY((event.clientY - cy) * strength)
      } else if (inside) {
        inside = false
        gsap.to(target, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.4)', overwrite: 'auto' })
      }
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      gsap.killTweensOf(target)
      gsap.set(target, { clearProps: 'transform' })
    }
  }, [outer, inner, strength, reach])
}
