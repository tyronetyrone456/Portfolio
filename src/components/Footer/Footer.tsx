import { useEffect, useRef, useState } from 'react'
import { Magnetic } from '@/components/Magnetic/Magnetic'
import { navItems } from '@/data/navigation'
import { profile } from '@/data/profile'
import { site } from '@/data/site'
import { socialLinks } from '@/data/socialLinks'
import { RevealText } from '@/components/RevealText/RevealText'
import { useLocalTime } from '@/hooks/useLocalTime'
import { useToast } from '@/hooks/useToast'
import { copyText } from '@/lib/clipboard'
import { scrollToTarget } from '@/lib/scroll'
import { isExternalUrl } from '@/utils'

export function Footer() {
  const links = socialLinks.filter((link) => link.url)
  const time = useLocalTime('Asia/Manila')
  const last = site.name.split(' ').pop() ?? ''
  const email = site.contact.email
  const [local, host] = email.split('@')
  const { toast } = useToast()
  const [copied, setCopied] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copyEmail = async () => {
    const ok = await copyText(email)
    toast(ok ? 'Email address copied.' : 'Could not copy automatically. Please copy it manually.', ok ? 'success' : 'error')
    if (!ok) return
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 2200)
  }

  return (
    <footer className="relative overflow-hidden">
      <div className="wrap">
        <div className="rule" />

        {/* Live status: availability and Tayabas local time. */}
        <div className="meta grid-12 gap-y-2 py-4">
          <p className="col-span-12 flex items-center gap-2 md:col-span-6">
            <span aria-hidden className="relative flex size-2">
              <span className="absolute inline-flex size-full bg-accent opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 bg-accent" />
            </span>
            <b className="uppercase">{site.status.label}</b>
          </p>
          <p className="col-span-12 md:col-span-6 md:text-right">
            {profile.facts.location}, PH — <b className="tabular-nums">{time || '--:--:--'}</b> PHT
          </p>
        </div>

        {/* The email is the footer's headline: one click copies it. */}
        {email && (
          <div className="border-y border-border-strong py-[clamp(1.75rem,4vw,4rem)]">
            <p className="meta mb-5">Start a conversation</p>
            <Magnetic strength={0.05} reach={90} display="flex" className="w-full">
              <button
                type="button"
                onClick={copyEmail}
                aria-label={`Copy email address ${email}`}
                data-cursor={copied ? 'COPIED ✓' : 'COPY EMAIL'}
                className="group block w-full text-left font-display text-[clamp(1.5rem,7.4vw,3.4rem)] md:text-[clamp(1.45rem,6.5vw,8.5rem)] leading-[0.9] font-extrabold tracking-[-0.05em] transition-colors duration-500 [transition-timing-function:var(--ease-out-expo)] hover:text-accent"
              >
                <RevealText as="span" className="block" duration={1.5} stagger={0.12}>
                  {local}
                </RevealText>
                <RevealText as="span" className="block" duration={1.5} stagger={0.12} delay={0.1}>
                  {`@${host}`}
                </RevealText>
              </button>
            </Magnetic>
            <p className="meta mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
              <span aria-live="polite">{copied ? 'Copied to clipboard ✓' : 'Click to copy the address'}</span>
              <a href={`mailto:${email}`} data-cursor="WRITE" className="link link-arrow text-fg">
                Or open your mail app <span className="arrow">↗</span>
              </a>
            </p>
          </div>
        )}

        <div className="grid-12 gap-y-10 py-10">
          <p className="col-span-12 max-w-xs text-muted md:col-span-4">{site.headline}</p>

          <nav aria-label="Footer" className="col-span-6 md:col-span-2 md:col-start-6">
            <p className="meta mb-4">Index</p>
            <ul className="space-y-1">
              {navItems
                .filter((item) => item.id !== 'home')
                .map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="link">
                      {item.label}
                    </a>
                  </li>
                ))}
            </ul>
          </nav>

          {links.length > 0 && (
            <div className="col-span-6 md:col-span-2">
              <p className="meta mb-4">Elsewhere</p>
              <ul className="space-y-1">
                {links.map((link) => (
                  <li key={link.id}>
                    <Magnetic strength={0.25}>
                      <a
                        href={link.url}
                        {...(isExternalUrl(link.url) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        data-cursor={link.kind === 'email' ? 'WRITE' : link.label.toUpperCase()}
                        className="link link-arrow"
                      >
                        {link.label} <span className="arrow">↗</span>
                      </a>
                    </Magnetic>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="col-span-12 md:col-span-2 md:col-start-11 md:text-right">
            <p className="meta mb-4">Local time</p>
            <p className="meta">
              <b className="tabular-nums">{time || '--:--:--'}</b> PHT
            </p>
            <p className="meta">{profile.facts.location}</p>
            <button
              type="button"
              onClick={() => scrollToTarget(0)}
              data-cursor="TOP"
              className="link link-arrow meta mt-6 text-fg"
            >
              Back to top <span className="arrow">↑</span>
            </button>
          </div>
        </div>
      </div>

      {/* The surname is cropped by the bottom edge on purpose. */}
      <div aria-hidden className="select-none">
        <p className="display wrap translate-y-[16%] text-[min(11.8vw,13rem)] leading-[0.74] tracking-[-0.06em] whitespace-nowrap">
          {last}
        </p>
      </div>

      <div className="wrap meta relative flex flex-col gap-1 border-t border-border bg-bg py-4 sm:flex-row sm:justify-between">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <span>Set in Syne, Hanken Grotesk &amp; JetBrains Mono</span>
        <span>React · TypeScript · GSAP · Lenis</span>
      </div>
    </footer>
  )
}
