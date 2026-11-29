import { ArrowUp } from 'lucide-react'
import { Magnetic } from '@/components/Magnetic/Magnetic'
import { RevealText } from '@/components/RevealText/RevealText'
import { SwapText } from '@/components/SwapText/SwapText'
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

  return (
    <footer className="relative overflow-hidden pb-8">
      <div className="wrap">
        <div className="rule" />
        <div className="grid gap-10 py-10 md:grid-cols-[1.4fr_1fr_1fr_auto] md:gap-6">
          <p className="max-w-xs text-muted">{site.headline}</p>

          <nav aria-label="Footer">
            <p className="meta mb-4">Index</p>
            <ul className="space-y-1.5">
              {navItems
                .filter((item) => item.id !== 'home')
                .map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="inline-block">
                      <SwapText>{item.label}</SwapText>
                    </a>
                  </li>
                ))}
            </ul>
          </nav>

          {links.length > 0 && (
            <div>
              <p className="meta mb-4">Elsewhere</p>
              <ul className="space-y-1.5">
                {links.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.url}
                      {...(isExternalUrl(link.url) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="inline-block"
                    >
                      <SwapText>{link.label}</SwapText>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <Magnetic strength={0.3} className="self-start">
            <button
              type="button"
              onClick={() => scrollToTarget(0)}
              data-cursor="TOP"
              className="inline-flex h-14 items-center gap-3 rounded-full border border-border-strong px-6 font-mono text-[0.72rem] tracking-[0.1em] uppercase transition-colors hover:border-fg hover:bg-fg hover:text-bg"
            >
              <SwapText>Back to top</SwapText>
              <ArrowUp className="size-4" aria-hidden />
            </button>
          </Magnetic>
        </div>
      </div>

      <RevealText
        as="p"
        className="display select-none whitespace-nowrap text-center text-[12.4vw] leading-[0.9] text-fg"
        stagger={0.05}
        type="chars"
      >
        {site.name}
      </RevealText>

      <div className="wrap meta mt-6 flex flex-col gap-2 sm:flex-row sm:justify-between">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <span>
          {profile.facts.location ?? ''} {time && `— ${time} UTC+8`}
        </span>
        <span>React · TypeScript · GSAP · Lenis</span>
      </div>
    </footer>
  )
}
