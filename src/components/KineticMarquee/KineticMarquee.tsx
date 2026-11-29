import { useEffect, useRef } from 'react'
import type { Ref } from 'react'
import { gsap } from '@/lib/gsap'
import { reducedMotion } from '@/lib/env'
import { getLenis } from '@/lib/scroll'
import { cn } from '@/utils'

interface KineticMarqueeProps {
  items: string[]
  /** Base drift in px/second. */
  speed?: number
  /** Start in the opposite direction. */
  reverse?: boolean
  /** Hollow letterforms instead of solid. */
  outline?: boolean
  className?: string
}

/**
 * Infinite ticker whose speed and direction follow scroll velocity: scroll down and it
 * surges ahead, scroll up and it turns around. Only `transform` is animated, driven by
 * GSAP's shared ticker, and it pauses while off screen.
 */
export function KineticMarquee({ items, speed = 70, reverse = false, outline = false, className }: KineticMarqueeProps) {
  const track = useRef<HTMLDivElement>(null)
  const first = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const trackEl = track.current
    const firstEl = first.current
    if (!trackEl || !firstEl || reducedMotion()) return

    const base = reverse ? 1 : -1
    let width = firstEl.offsetWidth
    let x = reverse ? -width : 0
    let direction = 1
    let visible = true

    const measure = new ResizeObserver(() => {
      const next = firstEl.offsetWidth
      if (next && next !== width) {
        x = (x / width) * next
        width = next
      }
    })
    measure.observe(firstEl)

    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { rootMargin: '200px' })
    io.observe(trackEl)

    const tick = (_time: number, deltaMs: number) => {
      if (!visible || !width) return
      const velocity = getLenis()?.velocity ?? 0
      const target = velocity > 0.4 ? 1 : velocity < -0.4 ? -1 : direction >= 0 ? 1 : -1
      direction += (target - direction) * 0.06
      const boost = 1 + Math.min(Math.abs(velocity), 40) * 0.2
      x += base * speed * direction * boost * (deltaMs / 1000)
      if (x <= -width) x += width
      else if (x > 0) x -= width
      gsap.set(trackEl, { x })
    }

    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      measure.disconnect()
      io.disconnect()
      gsap.set(trackEl, { clearProps: 'transform' })
    }
  }, [reverse, speed])

  const list = (hidden: boolean, ref?: Ref<HTMLUListElement>) => (
    <ul ref={ref} aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className={cn('px-[0.3em] whitespace-nowrap', outline && 'text-transparent [-webkit-text-stroke:1px_var(--fg)]')}>
            {item}
          </span>
          <span aria-hidden className="mx-[0.2em] inline-block size-[0.16em] bg-accent" />
        </li>
      ))}
    </ul>
  )

  return (
    <div className={cn('overflow-hidden', className)} role="region" aria-label="Technologies">
      <div ref={track} className="flex w-max will-change-transform">
        {list(false, first)}
        {list(true)}
      </div>
    </div>
  )
}
