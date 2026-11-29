import { useEffect, useRef } from 'react'
import { Cover } from '@/components/Cover/Cover'
import { gsap } from '@/lib/gsap'
import { hasFinePointer, reducedMotion } from '@/lib/env'

interface DeviceFrameProps {
  kind: 'phone' | 'browser'
  /** Screenshot under /public. Without one the frame holds a typographic plate. */
  src?: string
  alt: string
  index: string
  title: string
  category: string
  /** Shown in the browser bar. */
  url?: string
}

/**
 * Bare-bones device frame: a hairline bezel and nothing else. On a mouse the frame tilts a few
 * degrees toward the pointer and the screen content drifts the other way, so it reads as glass
 * over a screen. Transform only; static on touch.
 */
export function DeviceFrame({ kind, src, alt, index, title, category, url }: DeviceFrameProps) {
  const stage = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const screen = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stageEl = stage.current
    const frameEl = frame.current
    const screenEl = screen.current
    if (!stageEl || !frameEl || !screenEl || !hasFinePointer() || reducedMotion()) return

    gsap.set(frameEl, { transformPerspective: 1100 })
    const rotY = gsap.quickTo(frameEl, 'rotationY', { duration: 1, ease: 'studio' })
    const rotX = gsap.quickTo(frameEl, 'rotationX', { duration: 1, ease: 'studio' })
    const driftX = gsap.quickTo(screenEl, 'x', { duration: 1.1, ease: 'studio' })
    const driftY = gsap.quickTo(screenEl, 'y', { duration: 1.1, ease: 'studio' })

    const onMove = (event: PointerEvent) => {
      const rect = stageEl.getBoundingClientRect()
      const nx = (event.clientX - rect.left) / rect.width - 0.5
      const ny = (event.clientY - rect.top) / rect.height - 0.5
      rotY(nx * 9)
      rotX(-ny * 7)
      driftX(-nx * 10)
      driftY(-ny * 8)
    }
    const onLeave = () => {
      rotY(0)
      rotX(0)
      driftX(0)
      driftY(0)
    }

    stageEl.addEventListener('pointermove', onMove)
    stageEl.addEventListener('pointerleave', onLeave)
    return () => {
      stageEl.removeEventListener('pointermove', onMove)
      stageEl.removeEventListener('pointerleave', onLeave)
      gsap.killTweensOf([frameEl, screenEl])
      gsap.set([frameEl, screenEl], { clearProps: 'transform' })
    }
  }, [])

  const content = src ? (
    <img src={src} alt={alt} className="size-full object-cover object-top" />
  ) : (
    <Cover index={index} title={title} category={category} />
  )

  return (
    <div ref={stage} className="grid grid-cols-[minmax(0,1fr)] place-items-center px-[clamp(1rem,4vw,3rem)] py-[clamp(2rem,5vw,4.5rem)]">
      <div ref={frame} className={`will-change-transform ${kind === 'browser' ? 'w-full max-w-[52rem]' : ''}`}>
        {kind === 'phone' ? (
          <div className="w-[min(70vw,17rem)] rounded-[2.2rem] border border-border-strong bg-bg p-[0.55rem]">
            <div className="relative aspect-[9/19] overflow-hidden rounded-[1.6rem] border border-border bg-surface-2">
              <span aria-hidden className="absolute top-2 left-1/2 z-10 h-[0.9rem] w-[3.2rem] -translate-x-1/2 rounded-full bg-bg" />
              <div ref={screen} className="size-full scale-[1.06]">
                {content}
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full border border-border-strong bg-bg">
            <div className="flex h-9 items-center gap-3 border-b border-border px-3">
              <span aria-hidden className="flex gap-1.5">
                <i className="size-2 border border-border-strong" />
                <i className="size-2 border border-border-strong" />
                <i className="size-2 border border-border-strong" />
              </span>
              <span className="meta mx-auto truncate border border-border px-3 py-0.5 normal-case">
                {url ? url.replace(/^https?:\/\//, '').replace(/\/$/, '') : 'localhost'}
              </span>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden">
              <div ref={screen} className="size-full scale-[1.04]">
                {content}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
