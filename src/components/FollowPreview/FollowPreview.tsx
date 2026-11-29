import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { gsap } from '@/lib/gsap'
import { useFinePointer, useReducedMotion } from '@/lib/env'

interface FollowPreviewProps {
  /** One entry per hoverable row. */
  slides: ReactNode[]
  /** Index of the hovered row, or null when none is hovered. */
  active: number | null
  width: number
  aspect: number
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

/**
 * Preview card that chases the cursor on a damped spring. Horizontal velocity tilts and
 * skews it so it feels like a hanging print. Slides swap with a clip-path wipe while the
 * media inside settles from scale 1.25. Transform/opacity/clip-path only.
 */
export function FollowPreview({ slides, active, width, aspect }: FollowPreviewProps) {
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const outer = useRef<HTMLDivElement>(null)
  const pop = useRef<HTMLDivElement>(null)
  const slideRefs = useRef<Array<HTMLDivElement | null>>([])
  const state = useRef({ active: null as number | null, z: 1, shown: null as number | null })

  // Chase the pointer.
  useEffect(() => {
    const el = outer.current
    if (!fine || !el) return
    const height = width / aspect
    const pos = { x: -9999, y: -9999, vx: 0, vy: 0 }
    const target = { x: -9999, y: -9999 }
    let primed = false

    const onMove = (event: PointerEvent) => {
      target.x = event.clientX
      target.y = event.clientY
      if (!primed) {
        primed = true
        pos.x = target.x
        pos.y = target.y
      }
    }

    const tick = (_time: number, deltaMs: number) => {
      if (state.current.active === null && el.style.opacity === '0') return
      const step = Math.min(deltaMs, 50) / 16.67
      pos.vx = (pos.vx + (target.x - pos.x) * 0.085 * step) * Math.pow(0.8, step)
      pos.vy = (pos.vy + (target.y - pos.y) * 0.085 * step) * Math.pow(0.8, step)
      pos.x += pos.vx * step
      pos.y += pos.vy * step
      const tilt = clamp(pos.vx * 0.5, -14, 14)
      const skew = clamp(pos.vx * -0.28, -9, 9)
      const stretch = 1 + clamp(Math.abs(pos.vx) * 0.004, 0, 0.08)
      el.style.transform = `translate3d(${pos.x - width / 2 + width * 0.12}px, ${pos.y - height / 2}px, 0) rotate(${tilt}deg) skewX(${skew}deg) scaleX(${stretch})`
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    gsap.ticker.add(tick)
    return () => {
      window.removeEventListener('pointermove', onMove)
      gsap.ticker.remove(tick)
    }
  }, [fine, width, aspect])

  // Show, hide, and swap slides.
  useEffect(() => {
    const popEl = pop.current
    const outerEl = outer.current
    if (!fine || !popEl || !outerEl) return
    const previous = state.current.shown
    state.current.active = active

    if (active === null) {
      gsap.to(popEl, {
        scale: 0.82,
        opacity: 0,
        duration: reduced ? 0 : 0.45,
        ease: 'expo.out',
        overwrite: 'auto',
        onComplete: () => {
          if (state.current.active === null) outerEl.style.opacity = '0'
        },
      })
      return
    }

    outerEl.style.opacity = '1'
    gsap.to(popEl, { scale: 1, opacity: 1, duration: reduced ? 0 : 0.6, ease: 'expo.out', overwrite: 'auto' })

    const next = slideRefs.current[active]
    if (!next || previous === active) {
      state.current.shown = active
      return
    }
    state.current.shown = active
    state.current.z += 1
    const media = next.firstElementChild
    gsap.set(next, { zIndex: state.current.z, clipPath: 'inset(100% 0% 0% 0%)' })
    gsap.to(next, {
      clipPath: 'inset(0% 0% 0% 0%)',
      duration: reduced ? 0 : 0.8,
      ease: 'expo.out',
      overwrite: 'auto',
    })
    if (media) gsap.fromTo(media, { scale: 1.25 }, { scale: 1, duration: reduced ? 0 : 1.1, ease: 'expo.out', overwrite: 'auto' })
  }, [active, fine, reduced])

  if (!fine) return null

  return createPortal(
    <div
      ref={outer}
      aria-hidden
      className="follow-preview"
      style={{ width, height: width / aspect, opacity: 0 }}
    >
      <div ref={pop} className="size-full" style={{ opacity: 0, transform: 'scale(0.82)' }}>
        <div className="relative size-full overflow-hidden bg-surface-2">
          {slides.map((slide, index) => (
            <div
              key={index}
              ref={(node) => {
                slideRefs.current[index] = node
              }}
              className="follow-slide"
            >
              <div className="size-full">{slide}</div>
            </div>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  )
}
