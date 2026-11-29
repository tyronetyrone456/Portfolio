import { useEffect, useRef } from 'react'
import type { ElementType, ReactNode } from 'react'
import { gsap, SplitText } from '@/lib/gsap'
import { reducedMotion } from '@/lib/env'
import { isIntroDone, onIntroDone } from '@/lib/intro'

interface RevealTextProps {
  as?: ElementType
  id?: string
  children: ReactNode
  className?: string
  /** What rises into place: whole lines, words, or individual characters. */
  type?: 'lines' | 'words' | 'chars'
  stagger?: number
  delay?: number
  duration?: number
  /** ScrollTrigger start. Ignored when `waitForIntro` is set. */
  start?: string
  /** Hold the reveal until the preloader curtain lifts (hero copy). */
  waitForIntro?: boolean
}

/**
 * Masked text reveal. SplitText wraps each line in an overflow-hidden mask, then the
 * pieces slide up from below (transform only). Re-splits on resize/font load and is fully
 * reverted on unmount.
 */
export function RevealText({
  as: Tag = 'div',
  id,
  children,
  className,
  type = 'lines',
  stagger = 0.1,
  delay = 0,
  duration = 1.25,
  start = 'top 88%',
  waitForIntro = false,
}: RevealTextProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reducedMotion()) {
      el.dataset.ready = '1'
      return
    }

    let unsubscribe: (() => void) | undefined
    const split = SplitText.create(el, {
      type: type === 'lines' ? 'lines' : `lines,${type}`,
      mask: 'lines',
      autoSplit: true,
      onSplit(self) {
        const targets = type === 'chars' ? self.chars : type === 'words' ? self.words : self.lines
        const hold = waitForIntro && !isIntroDone()
        const tween = gsap.from(targets, {
          yPercent: 115,
          duration,
          delay,
          stagger,
          ease: 'expo.out',
          paused: hold,
          scrollTrigger: waitForIntro ? undefined : { trigger: el, start, once: true },
        })
        el.dataset.ready = '1'
        if (hold) unsubscribe = onIntroDone(() => tween.play())
        return tween
      },
    })

    return () => {
      unsubscribe?.()
      split.revert()
    }
  }, [type, stagger, delay, duration, start, waitForIntro])

  return (
    <Tag ref={ref} id={id} data-reveal className={className}>
      {children}
    </Tag>
  )
}
