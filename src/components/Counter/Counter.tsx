import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { reducedMotion } from '@/lib/env'

/** Counts up from zero the first time it scrolls into view. */
export function Counter({ to, className }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reducedMotion()) {
      el.textContent = String(to)
      return
    }
    const state = { value: 0 }
    el.textContent = '0'
    const tween = gsap.to(state, {
      value: to,
      duration: 2,
      ease: 'expo.out',
      paused: true,
      onUpdate: () => {
        el.textContent = String(Math.round(state.value))
      },
    })
    const trigger = ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => tween.play() })
    return () => {
      trigger.kill()
      tween.kill()
    }
  }, [to])

  return (
    <span ref={ref} className={className}>
      {to}
    </span>
  )
}
