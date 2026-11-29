import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, Search } from 'lucide-react'
import { openCommandPalette } from '@/components/CommandPalette/CommandPalette'
import { Magnetic } from '@/components/Magnetic/Magnetic'
import { SwapText } from '@/components/SwapText/SwapText'
import { ThemeToggle } from '@/components/ThemeToggle/ThemeToggle'
import { navItems, resolveNavId, sectionIds } from '@/data/navigation'
import { site } from '@/data/site'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useFocusTrap } from '@/hooks/useFocusTrap'
import { useResumeStatus } from '@/hooks/useResumeAvailable'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { reducedMotion } from '@/lib/env'
import { useIntroDone } from '@/lib/intro'
import { cn } from '@/utils'

const links = navItems.filter((item) => item.id !== 'home')

export function Nav() {
  const header = useRef<HTMLElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const introDone = useIntroDone()
  const activeId = resolveNavId(useActiveSection(sectionIds))
  const resumeStatus = useResumeStatus()

  const close = useCallback(() => setOpen(false), [])
  useFocusTrap(panel, open, close)

  // Hide on the way down, return on the way up.
  const openRef = useRef(open)
  useEffect(() => {
    openRef.current = open
  })
  useEffect(() => {
    const el = header.current
    if (!el) return
    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const y = self.scroll()
        setScrolled(y > 40)
        if (openRef.current) return
        const hide = y > 240 && self.direction === 1
        gsap.to(el, { yPercent: hide ? -105 : 0, duration: 0.7, ease: 'expo.out', overwrite: 'auto' })
      },
    })
    return () => trigger.kill()
  }, [])

  // Staggered entrance for the mobile menu.
  useEffect(() => {
    const el = panel.current
    if (!el) return
    const instant = reducedMotion()
    const ctx = gsap.context(() => {
      if (open) {
        gsap.fromTo(
          el,
          { clipPath: 'inset(0 0 100% 0)' },
          { clipPath: 'inset(0 0 0% 0)', duration: instant ? 0 : 0.9, ease: 'expo.inOut' },
        )
        gsap.fromTo(
          '[data-menu-line]',
          { yPercent: 110 },
          { yPercent: 0, duration: instant ? 0 : 1, ease: 'expo.out', stagger: 0.06, delay: instant ? 0 : 0.3 },
        )
      } else {
        gsap.set(el, { clipPath: 'inset(0 0 100% 0)' })
      }
    }, el)
    return () => ctx.revert()
  }, [open])

  return (
    <>
      <header
        ref={header}
        className={cn(
          'fixed inset-x-0 top-0 z-[160] transition-[background-color,border-color,opacity] duration-500',
          introDone ? 'opacity-100' : 'opacity-0',
          scrolled || open ? 'border-b border-border bg-bg/80 backdrop-blur-md' : 'border-b border-transparent',
        )}
      >
        <div className="wrap flex h-[var(--nav-h)] items-center justify-between gap-6">
          <Magnetic strength={0.25}>
            <a
              href="#home"
              aria-label={`${site.name}, back to top`}
              data-cursor="TOP"
              className="flex items-center gap-3 font-display text-lg font-semibold tracking-tight"
            >
              <span className="grid size-9 place-items-center rounded-full bg-accent font-mono text-[0.72rem] font-medium text-ink">
                {site.initials}
              </span>
              <span className="hidden sm:inline">
                <SwapText>{site.name}</SwapText>
              </span>
            </a>
          </Magnetic>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {links.map((item, i) => {
                const active = item.id === activeId
                return (
                  <li key={item.id}>
                    <Magnetic strength={0.4}>
                      <a
                        href={`#${item.id}`}
                        aria-current={active ? 'location' : undefined}
                        className={cn(
                          'flex items-center gap-2 py-3 font-mono text-[0.74rem] tracking-[0.1em] uppercase transition-colors duration-300',
                          active ? 'text-fg' : 'text-muted hover:text-fg',
                        )}
                      >
                        <span className="text-subtle tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                        <SwapText>{item.label}</SwapText>
                        <span
                          aria-hidden
                          className={cn(
                            'size-1.5 rounded-full bg-accent transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)]',
                            active ? 'scale-100' : 'scale-0',
                          )}
                        />
                      </a>
                    </Magnetic>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            {resumeStatus === 'available' && (
              <Magnetic strength={0.3} display="hidden xl:inline-flex">
                <a
                  href={site.resume.path}
                  download={site.resume.downloadName}
                  data-cursor="DOWNLOAD"
                  className="inline-flex h-9 items-center gap-2 rounded-full border border-border-strong px-4 font-mono text-[0.68rem] tracking-[0.1em] uppercase transition-colors hover:border-fg hover:bg-fg hover:text-bg"
                >
                  <SwapText>Resume</SwapText>
                  <ArrowDown className="size-3.5" aria-hidden />
                </a>
              </Magnetic>
            )}
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Open command palette"
              data-cursor="SEARCH"
              className="hidden h-9 items-center gap-2 rounded-full border border-border-strong px-3 text-muted transition-colors hover:border-fg hover:text-fg md:inline-flex"
            >
              <Search className="size-3.5" aria-hidden />
              <kbd className="font-mono text-[0.65rem] tracking-wider">CTRL K</kbd>
            </button>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="h-9 rounded-full border border-border-strong px-4 font-mono text-[0.68rem] tracking-[0.1em] uppercase lg:hidden"
            >
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        tabIndex={-1}
        inert={!open}
        className="fixed inset-0 z-[150] flex flex-col justify-end bg-bg px-[var(--gutter)] pt-28 pb-10 outline-none lg:hidden"
        style={{ clipPath: 'inset(0 0 100% 0)' }}
      >
        <ul className="flex flex-col">
          {links.map((item, i) => (
            <li key={item.id} className="overflow-hidden border-t border-border">
              <a
                href={`#${item.id}`}
                onClick={close}
                data-menu-line
                className="flex items-baseline gap-4 py-3 font-display text-[clamp(2.4rem,11vw,4.5rem)] font-semibold tracking-[-0.04em]"
              >
                <span className="meta">{String(i + 1).padStart(2, '0')}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        {resumeStatus === 'available' && (
          <a
            href={site.resume.path}
            download={site.resume.downloadName}
            className="meta mt-8 inline-flex items-center gap-2 text-fg"
          >
            Download resume <ArrowDown className="size-3.5" aria-hidden />
          </a>
        )}
      </div>
    </>
  )
}
