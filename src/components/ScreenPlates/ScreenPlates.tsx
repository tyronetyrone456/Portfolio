import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { reducedMotion } from '@/lib/env'
import { cn } from '@/utils'

/** Plate is 4:3 and the screenshot 1432:900, so image height / plate height = zoom * this. */
const IMAGE_ASPECT = (900 / 1432) / (3 / 4)

/** Keeps the image covering the plate: the offset can never open a gap on either side. */
const offset = (value: number, extent: number) => Math.min(0, Math.max(1 - extent, value))

interface Screen {
  label: string
  /** Focal point of the crop, as a 0–1 fraction of the image. */
  x: number
  y: number
  zoom: number
}

interface ScreenPlatesProps {
  src: string
  alt: string
  screens: Screen[]
  className?: string
}

/**
 * Detail crops of one real screenshot, set as numbered plates. Each wipes open in turn as it
 * scrolls into view and the crop settles from a slightly tighter zoom (1.15x) to its framing.
 */
export function ScreenPlates({ src, alt, screens, className }: ScreenPlatesProps) {
  const root = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el || reducedMotion()) return
    // Inside the case sheet the page does not scroll, its own container does.
    const scroller = el.closest<HTMLElement>('[data-lenis-prevent]') ?? undefined
    const ctx = gsap.context(() => {
      const plates = gsap.utils.toArray<HTMLElement>('[data-plate]', el)
      plates.forEach((plate, i) => {
        gsap.fromTo(
          plate,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.3,
            ease: 'expo.inOut',
            delay: i * 0.12,
            scrollTrigger: { trigger: el, scroller, start: 'top 88%', once: true },
          },
        )
        gsap.fromTo(
          plate.querySelector('img'),
          { scale: 1.15 },
          { scale: 1, ease: 'none', scrollTrigger: { trigger: plate, scroller, start: 'top bottom', end: 'center center', scrub: true } },
        )
      })
    }, el)
    return () => ctx.revert()
  }, [screens])

  return (
    <ul ref={root} className={cn('flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 sm:grid sm:grid-cols-3 sm:gap-[var(--gutter)] sm:overflow-visible', className)}>
      {screens.map((screen, i) => (
        <li key={screen.label} className="w-[74vw] shrink-0 snap-start sm:w-auto">
          <div data-plate className="relative aspect-[4/3] overflow-hidden border border-border-strong bg-surface-2">
            {/* The image is sized to `zoom` x the plate and offset so the focal point sits at the centre. */}
            <img
              src={src}
              alt={i === 0 ? alt : ''}
              loading="lazy"
              className="absolute max-w-none"
              style={{
                width: `${screen.zoom * 100}%`,
                left: `${offset(0.5 - screen.x * screen.zoom, screen.zoom) * 100}%`,
                top: `${offset(0.5 - screen.y * screen.zoom * IMAGE_ASPECT, screen.zoom * IMAGE_ASPECT) * 100}%`,
                transformOrigin: `${screen.x * 100}% ${screen.y * 100}%`,
              }}
            />
          </div>
          <p className="meta mt-2 flex justify-between">
            <span>
              <b className="accent">{String(i + 1).padStart(2, '0')}</b> {screen.label}
            </span>
            <span>Detail</span>
          </p>
        </li>
      ))}
    </ul>
  )
}
