import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { useFinePointer } from '@/lib/env'

/**
 * A small accent dot tracks the pointer. Over anything tagged `data-cursor="LABEL"` it
 * morphs into a pill carrying that label and leans toward the target's centre, so it feels
 * magnetised to the control. Fine pointers only: touch keeps the native feel.
 */
export function Cursor() {
  const fine = useFinePointer()
  const dot = useRef<HTMLDivElement>(null)
  const pill = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!fine) return
    const dotEl = dot.current
    const pillEl = pill.current
    if (!dotEl || !pillEl) return

    document.documentElement.classList.add('has-cursor')
    gsap.set(dotEl, { opacity: 0 })
    gsap.set(pillEl, { xPercent: -50, yPercent: -50, scale: 0, opacity: 0 })

    const dotX = gsap.quickTo(dotEl, 'x', { duration: 0.1, ease: 'power3.out' })
    const dotY = gsap.quickTo(dotEl, 'y', { duration: 0.1, ease: 'power3.out' })
    const pillX = gsap.quickTo(pillEl, 'x', { duration: 0.55, ease: 'studio' })
    const pillY = gsap.quickTo(pillEl, 'y', { duration: 0.55, ease: 'studio' })

    const pos = { x: 0, y: 0 }
    let shown = false
    let text = ''
    let target: HTMLElement | null = null
    let grown = false

    // Where the pill should sit: the pointer, pulled 22% of the way to the target's centre.
    const pillPoint = () => {
      if (!target) return pos
      const rect = target.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      return { x: pos.x + (cx - pos.x) * 0.22, y: pos.y + (cy - pos.y) * 0.22 }
    }

    const resolve = (el: Element | null) => {
      const tagged = el?.closest<HTMLElement>('[data-cursor]') ?? null
      const next = tagged?.dataset.cursor ?? ''
      const interactive = Boolean(el?.closest('a, button, [role="button"], summary, select'))
      const isText = Boolean(el?.closest('input, textarea'))
      target = tagged

      if (next !== text) {
        text = next
        pillEl.textContent = next
        if (next) {
          gsap.fromTo(
            pillEl,
            { scale: 0.4, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.7, ease: 'studio', overwrite: 'auto' },
          )
        } else {
          gsap.to(pillEl, { scale: 0.4, opacity: 0, duration: 0.35, ease: 'power3.out', overwrite: 'auto' })
        }
      }
      const wantGrown = Boolean(next) || interactive
      if (wantGrown !== grown || isText) {
        grown = wantGrown
        gsap.to(dotEl, {
          scale: isText || next ? 0 : interactive ? 2.2 : 1,
          duration: 0.5,
          ease: 'studio',
          overwrite: 'auto',
        })
      }
      const p = pillPoint()
      pillX(p.x)
      pillY(p.y)
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      pos.x = event.clientX
      pos.y = event.clientY
      if (!shown) {
        shown = true
        gsap.set([dotEl, pillEl], { x: pos.x, y: pos.y })
        gsap.to(dotEl, { opacity: 1, duration: 0.3 })
      }
      dotX(pos.x)
      dotY(pos.y)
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
    // Sheets wipe in over ~1s and clipped areas are not hit-testable, so look again once they settle.
    let settle = 0
    let quick = 0
    const onClick = () => {
      scheduleRecheck()
      window.clearTimeout(settle)
      window.clearTimeout(quick)
      // State set by the click itself (a label that flips to "COPIED") lands a frame later.
      quick = window.setTimeout(scheduleRecheck, 120)
      settle = window.setTimeout(scheduleRecheck, 1100)
    }
    const onLeave = () => {
      shown = false
      gsap.to([dotEl, pillEl], { opacity: 0, duration: 0.2, overwrite: 'auto' })
      text = ''
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', scheduleRecheck, { passive: true })
    window.addEventListener('click', onClick)
    document.documentElement.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(recheck)
      window.clearTimeout(settle)
      window.clearTimeout(quick)
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', scheduleRecheck)
      window.removeEventListener('click', onClick)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      gsap.killTweensOf([dotEl, pillEl])
    }
  }, [fine])

  if (!fine) return null

  return (
    <div aria-hidden>
      <div ref={dot} className="cursor-dot" />
      <div ref={pill} className="cursor-pill" />
    </div>
  )
}
