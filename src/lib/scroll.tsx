import { useEffect } from 'react'
import type { ReactNode } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { reducedMotion } from '@/lib/env'

/**
 * Smooth-scroll engine. One Lenis instance, driven by GSAP's ticker so ScrollTrigger,
 * Lenis and every tween share a single requestAnimationFrame loop.
 */
let lenis: Lenis | null = null
let locks = 0

const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t))

export function getLenis(): Lenis | null {
  return lenis
}

function applyLock(): void {
  const locked = locks > 0
  document.documentElement.classList.toggle('is-scroll-locked', locked)
  if (locked) lenis?.stop()
  else lenis?.start()
}

/** Pauses page scrolling (modals, menus, preloader). Call the returned function to release. */
export function lockScroll(): () => void {
  locks++
  applyLock()
  let released = false
  return () => {
    if (released) return
    released = true
    locks = Math.max(0, locks - 1)
    applyLock()
  }
}

export function scrollToTarget(target: string | HTMLElement | number, options?: { immediate?: boolean }): void {
  const immediate = options?.immediate || reducedMotion()
  if (lenis) {
    lenis.scrollTo(target, {
      immediate,
      duration: 1.6,
      easing: easeOutExpo,
    })
    return
  }
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target
  if (typeof el === 'number' || el === null) {
    window.scrollTo({ top: typeof el === 'number' ? el : 0, behavior: immediate ? 'auto' : 'smooth' })
    return
  }
  el.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' })
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const cleanups: Array<() => void> = []

    if (!reducedMotion()) {
      const instance = new Lenis({
        duration: 1.25,
        easing: easeOutExpo,
        smoothWheel: true,
        wheelMultiplier: 0.95,
        autoRaf: false,
      })
      lenis = instance
      applyLock()

      instance.on('scroll', ScrollTrigger.update)
      const tick = (time: number) => instance.raf(time * 1000)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)

      cleanups.push(() => {
        gsap.ticker.remove(tick)
        instance.destroy()
        if (lenis === instance) lenis = null
      })
    }

    // In-page anchors glide instead of jumping.
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return
      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]')
      const hash = anchor?.getAttribute('href')
      if (!anchor || !hash || hash === '#') return
      const el = document.querySelector<HTMLElement>(hash)
      if (!el) return
      event.preventDefault()
      scrollToTarget(el)
      history.replaceState(null, '', hash)
    }
    document.addEventListener('click', onClick)
    cleanups.push(() => document.removeEventListener('click', onClick))

    // Layout can change after load (fonts, lazy images, filters): keep trigger positions honest.
    let timer = 0
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 250)
    })
    observer.observe(document.body)
    cleanups.push(() => {
      window.clearTimeout(timer)
      observer.disconnect()
    })

    return () => cleanups.forEach((fn) => fn())
  }, [])

  return <>{children}</>
}
