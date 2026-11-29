import { Magnetic } from '@/components/Magnetic/Magnetic'
import { navItems } from '@/data/navigation'
import { profile } from '@/data/profile'
import { site } from '@/data/site'
import { socialLinks } from '@/data/socialLinks'
import { useLocalTime } from '@/hooks/useLocalTime'
import { scrollToTarget } from '@/lib/scroll'
import { isExternalUrl } from '@/utils'

export function Footer() {
  const links = socialLinks.filter((link) => link.url)
  const time = useLocalTime('Asia/Manila')
  const last = site.name.split(' ').pop() ?? ''

  return (
    <footer className="relative overflow-hidden">
      <div className="wrap">
        <div className="rule" />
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
              <b>{time || '--:--:--'}</b> PHT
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
