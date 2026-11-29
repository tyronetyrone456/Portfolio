import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { useFinePointer } from '@/lib/env'

const INTERACTIVE = 'a, button, [role="button"], summary, label[for], select'
const TEXT = 'input, textarea'

/**
 * Context-aware cursor: a dot that tracks 1:1 and a ring that trails with easing.
 * Hovering `[data-cursor="LABEL"]` grows the ring into a filled chip showing LABEL;
 * links get a soft fill, text fields a caret-like ring. Fine pointers only.
 */
export function Cursor() {
  const fine = useFinePointer()
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!fine) return
    const dotEl = dot.current
    const ringEl = ring.current
    const labelEl = label.current
    if (!dotEl || !ringEl || !labelEl) return

    document.documentElement.classList.add('has-cursor')

    gsap.set([dotEl, ringEl, labelEl], { opacity: 0 })
    const dotX = gsap.quickTo(dotEl, 'x', { duration: 0.08, ease: 'none' })
    const dotY = gsap.quickTo(dotEl, 'y', { duration: 0.08, ease: 'none' })
    const ringX = gsap.quickTo(ringEl, 'x', { duration: 0.55, ease: 'power3.out' })
    const ringY = gsap.quickTo(ringEl, 'y', { duration: 0.55, ease: 'power3.out' })
    const labelX = gsap.quickTo(labelEl, 'x', { duration: 0.55, ease: 'power3.out' })
    const labelY = gsap.quickTo(labelEl, 'y', { duration: 0.55, ease: 'power3.out' })

    let state = 'default'
    let text = ''
    let shown = false
    const dotPos = { x: 0, y: 0 }

    const resolve = (target: Element | null) => {
      const tagged = target?.closest<HTMLElement>('[data-cursor]')
      if (tagged?.dataset.cursor) setState('label', tagged.dataset.cursor)
      else if (target?.closest(TEXT)) setState('text')
      else if (target?.closest(INTERACTIVE)) setState('link')
      else setState('default')
    }

    const setState = (next: string, nextText = '') => {
      if (next === state && nextText === text) return
      state = next
      text = nextText
      ringEl.dataset.state = next
      labelEl.textContent = nextText
      const scale = next === 'label' ? 2.7 : next === 'link' ? 1.6 : next === 'text' ? 0.5 : 1
      gsap.to(ringEl, {
        scaleX: next === 'text' ? 0.12 : scale,
        scaleY: scale,
        duration: 0.6,
        ease: 'expo.out',
        overwrite: 'auto',
      })
      gsap.to(dotEl, { scale: next === 'label' || next === 'text' ? 0 : 1, duration: 0.3, overwrite: 'auto' })
      gsap.to(labelEl, { opacity: next === 'label' ? 1 : 0, duration: 0.25, overwrite: 'auto' })
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      if (!shown) {
        shown = true
        gsap.set([dotEl, ringEl, labelEl], { x: event.clientX, y: event.clientY })
        gsap.to([dotEl, ringEl], { opacity: 1, duration: 0.3 })
      }
      dotPos.x = event.clientX
      dotPos.y = event.clientY
      dotX(event.clientX)
      dotY(event.clientY)
      ringX(event.clientX)
      ringY(event.clientY)
      labelX(event.clientX)
      labelY(event.clientY)

      resolve(event.target as Element | null)
    }

    // The page moves under a still cursor (smooth scroll, dialogs opening), so re-read what is under it.
    let recheck = 0
    const scheduleRecheck = () => {
      if (recheck || !shown) return
      recheck = requestAnimationFrame(() => {
        recheck = 0
        resolve(document.elementFromPoint(dotPos.x, dotPos.y))
      })
    }

    const onLeave = () => {
      shown = false
      gsap.to([dotEl, ringEl, labelEl], { opacity: 0, duration: 0.2, overwrite: 'auto' })
    }
    const onDown = () => gsap.to(ringEl, { scale: 0.85, duration: 0.2, overwrite: 'auto' })
    const onUp = () => {
      const scale = state === 'label' ? 2.7 : state === 'link' ? 1.6 : 1
      gsap.to(ringEl, { scale, duration: 0.4, ease: 'expo.out', overwrite: 'auto' })
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('scroll', scheduleRecheck, { passive: true })
    window.addEventListener('click', scheduleRecheck)

    return () => {
      cancelAnimationFrame(recheck)
      window.removeEventListener('scroll', scheduleRecheck)
      window.removeEventListener('click', scheduleRecheck)
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      gsap.killTweensOf([dotEl, ringEl, labelEl])
    }
  }, [fine])

  if (!fine) return null

  return (
    <div aria-hidden>
      <div ref={ring} className="cursor-ring" data-state="default" />
      <div ref={dot} className="cursor-dot" />
      <div ref={label} className="cursor-label" />
    </div>
  )
}
