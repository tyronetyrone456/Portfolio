import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { useFinePointer } from '@/lib/env'

/**
 * A small accent square tracks the pointer; hovering anything tagged `data-cursor="LABEL"`
 * hangs a mono caption beside it. Fine pointers only: touch keeps the native feel.
 */
export function Cursor() {
  const fine = useFinePointer()
  const dot = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!fine) return
    const dotEl = dot.current
    const labelEl = label.current
    if (!dotEl || !labelEl) return

    document.documentElement.classList.add('has-cursor')
    gsap.set([dotEl, labelEl], { opacity: 0 })

    const dotX = gsap.quickTo(dotEl, 'x', { duration: 0.12, ease: 'power3.out' })
    const dotY = gsap.quickTo(dotEl, 'y', { duration: 0.12, ease: 'power3.out' })
    const labelX = gsap.quickTo(labelEl, 'x', { duration: 0.5, ease: 'expo.out' })
    const labelY = gsap.quickTo(labelEl, 'y', { duration: 0.5, ease: 'expo.out' })

    const pos = { x: 0, y: 0 }
    let shown = false
    let text = ''
    let grown = false

    const resolve = (target: Element | null) => {
      const tagged = target?.closest<HTMLElement>('[data-cursor]')
      const next = tagged?.dataset.cursor ?? ''
      const interactive = Boolean(target?.closest('a, button, [role="button"], summary, select'))
      const isText = Boolean(target?.closest('input, textarea'))

      if (next !== text) {
        text = next
        labelEl.textContent = next
        gsap.to(labelEl, { opacity: next ? 1 : 0, duration: 0.3, ease: 'power2.out', overwrite: 'auto' })
      }
      const wantGrown = interactive || Boolean(next)
      if (wantGrown !== grown || isText) {
        grown = wantGrown
        gsap.to(dotEl, {
          scale: isText ? 0 : wantGrown ? 1.9 : 1,
          duration: 0.6,
          ease: 'expo.out',
          overwrite: 'auto',
        })
      }
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      pos.x = event.clientX
      pos.y = event.clientY
      if (!shown) {
        shown = true
        gsap.set([dotEl, labelEl], { x: pos.x, y: pos.y })
        gsap.to(dotEl, { opacity: 1, duration: 0.3 })
      }
      dotX(pos.x)
      dotY(pos.y)
      labelX(pos.x)
      labelY(pos.y)
      resolve(event.target as Element | null)
    }

    // The page moves under a still cursor (smooth scroll, a sheet opening): re-read what is beneath it.
    let recheck = 0
    const scheduleRecheck = () => {
      if (recheck || !shown) return
      recheck = requestAnimationFrame(() => {
        recheck = 0
        resolve(document.elementFromPoint(pos.x, pos.y))
      })
    }
    const onLeave = () => {
      shown = false
      gsap.to([dotEl, labelEl], { opacity: 0, duration: 0.2, overwrite: 'auto' })
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', scheduleRecheck, { passive: true })
    // Sheets wipe in over ~1s and clipped areas are not hit-testable, so look again once they settle.
    let settle = 0
    const onClick = () => {
      scheduleRecheck()
      window.clearTimeout(settle)
      settle = window.setTimeout(scheduleRecheck, 1100)
    }
    window.addEventListener('click', onClick)
    document.documentElement.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(recheck)
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', scheduleRecheck)
      window.removeEventListener('click', onClick)
      window.clearTimeout(settle)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      gsap.killTweensOf([dotEl, labelEl])
    }
  }, [fine])

  if (!fine) return null

  return (
    <div aria-hidden>
      <div ref={dot} className="cursor-dot" />
      <div ref={label} className="cursor-label" />
    </div>
  )
}
