import { useCallback, useEffect, useRef, useState } from 'react'
import { openCommandPalette } from '@/components/CommandPalette/CommandPalette'
import { Magnetic } from '@/components/Magnetic/Magnetic'
import { ThemeToggle } from '@/components/ThemeToggle/ThemeToggle'
import { headerNav, navItems, resolveNavId, sectionIds } from '@/data/navigation'
import { site } from '@/data/site'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useFocusTrap } from '@/hooks/useFocusTrap'
import { useResumeStatus } from '@/hooks/useResumeAvailable'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { reducedMotion } from '@/lib/env'
import { useIntroDone } from '@/lib/intro'
import { cn } from '@/utils'

const links = headerNav
const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/i.test(navigator.userAgent)
const menuLinks = navItems.filter((item) => item.id !== 'home')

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
        gsap.to(el, { yPercent: hide ? -105 : 0, duration: 0.8, ease: 'studio', overwrite: 'auto' })
      },
    })
    return () => trigger.kill()
  }, [])

  // Menu sheet: clip-path wipe, then the links rise out of their masks.
  useEffect(() => {
    const el = panel.current
    if (!el) return
    const instant = reducedMotion()
    const ctx = gsap.context(() => {
      if (open) {
        gsap.fromTo(
          el,
          { clipPath: 'inset(0 0 100% 0)' },
          { clipPath: 'inset(0 0 0% 0)', duration: instant ? 0 : 1, ease: 'expo.inOut' },
        )
        gsap.fromTo(
          '[data-menu-line]',
          { yPercent: 105 },
          { yPercent: 0, duration: instant ? 0 : 1.2, ease: 'studio', stagger: 0.06, delay: instant ? 0 : 0.35 },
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
          'fixed inset-x-0 top-0 z-[160] bg-bg pt-[env(safe-area-inset-top)] transition-[border-color,opacity] duration-500',
          introDone ? 'opacity-100' : 'opacity-0',
          scrolled || open ? 'border-b border-border' : 'border-b border-transparent',
        )}
      >
        <div className="wrap flex h-[var(--nav-h)] items-center justify-between gap-4 sm:gap-8">
          <a
            href="#home"
            aria-label={`${site.name}, back to top`}
            data-cursor="TOP"
            className="flex shrink-0 items-baseline gap-3 whitespace-nowrap"
          >
            <span className="font-display text-[1.35rem] leading-none font-extrabold tracking-[-0.05em]">
              T. Fontanilla
            </span>
            <span className="meta hidden xl:inline">
              <b className="accent">®</b> {site.initials}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-baseline gap-5 xl:gap-8">
              {links.map((item, i) => {
                const active = item.id === activeId
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={active ? 'location' : undefined}
                      className={cn('link meta transition-colors', active ? 'text-fg' : 'hover:text-fg')}
                    >
                      <span className={cn('mr-1.5', active && 'text-accent')}>{String(i + 1).padStart(2, '0')}</span>
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-6">
            {resumeStatus === 'available' && (
              <Magnetic strength={0.3} display="hidden xl:inline-flex">
                <a
                  href={site.resume.path}
                  download={site.resume.downloadName}
                  data-cursor="DOWNLOAD"
                  className="link link-arrow meta text-fg"
                >
                  Résumé <span className="arrow">↓</span>
                </a>
              </Magnetic>
            )}
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Open command palette"
              data-cursor="SEARCH"
              className="meta hidden whitespace-nowrap rounded-full border border-border-strong px-3 py-1.5 transition-colors duration-500 hover:border-fg hover:text-fg md:inline"
            >
              <kbd className="font-mono">[{isMac ? '⌘' : 'CTRL '}K MENU]</kbd>
            </button>
            <span className="hidden sm:block">
              <ThemeToggle />
            </span>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="meta text-fg lg:hidden"
            >
              {open ? 'Close ✕' : 'Menu ＋'}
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
        <ul>
          {menuLinks.map((item, i) => (
            <li key={item.id} className="overflow-hidden border-t border-border">
              <a
                href={`#${item.id}`}
                onClick={close}
                data-menu-line
                className="flex items-baseline justify-between py-3 font-display text-[clamp(2rem,8.6vw,4.5rem)] leading-[0.95] font-extrabold tracking-[-0.045em]"
              >
                {item.label}
                <span className="meta">{String(i + 1).padStart(2, '0')}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex items-center justify-between">
          {resumeStatus === 'available' ? (
            <a href={site.resume.path} download={site.resume.downloadName} className="meta text-fg">
              Download résumé ↓
            </a>
          ) : (
            <span />
          )}
          <ThemeToggle />
        </div>
      </div>
    </>
  )
}
