import { useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { Magnetic } from '@/components/Magnetic/Magnetic'
import { RevealText } from '@/components/RevealText/RevealText'
import { SectionHead } from '@/components/SectionHead/SectionHead'
import { SwapText } from '@/components/SwapText/SwapText'
import { site } from '@/data/site'
import { socialLinks } from '@/data/socialLinks'
import { useBatchReveal } from '@/hooks/useBatchReveal'
import { useToast } from '@/hooks/useToast'
import { isExternalUrl } from '@/utils'
import { ContactForm } from './ContactForm'

export function Contact() {
  const { toast } = useToast()
  const [copied, setCopied] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  useBatchReveal(root)
  const email = site.contact.email

  // Email, GitHub, and LinkedIn always get a row; other configured links follow.
  const core = (['email', 'github', 'linkedin'] as const).map(
    (kind) => socialLinks.find((l) => l.kind === kind) ?? { id: kind, kind, label: kind, url: '' },
  )
  const extras = socialLinks.filter((l) => l.kind === 'other' && l.url)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      toast('Email address copied.', 'success')
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      toast('Could not copy automatically. Please copy it manually.', 'error')
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="wrap">
        <SectionHead
          id="contact"
          index="09"
          label="Contact"
          title={
            <>
              Let&rsquo;s <em className="serif font-normal">connect</em>
            </>
          }
          description="Questions, opportunities, or just want to talk tech? I'd like to hear from you."
        />

        {email && (
          <div className="mb-[clamp(3rem,6vw,6rem)] flex flex-wrap items-center justify-between gap-6 border-y border-border py-8 md:py-12">
            <a
              href={`mailto:${email}`}
              data-cursor="SAY HI"
              className="group min-w-0 font-display text-[clamp(1.5rem,5.2vw,5.5rem)] leading-none font-semibold tracking-[-0.045em] break-all"
            >
              <RevealText as="span" className="block" type="chars" stagger={0.015} duration={1}>
                {email}
              </RevealText>
            </a>
            <Magnetic strength={0.4}>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                data-cursor={copied ? 'COPIED' : 'COPY'}
                className="grid size-20 place-items-center rounded-full border border-border-strong transition-colors hover:border-accent hover:bg-accent hover:text-ink md:size-28"
              >
                {copied ? <Check className="size-6" aria-hidden /> : <Copy className="size-6" aria-hidden />}
              </button>
            </Magnetic>
          </div>
        )}

        <div ref={root} className="grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <ul data-reveal-item className="self-start border-b border-border">
            {[...core, ...extras].map((link) => {
              const label = link.kind === 'email' ? 'Email' : link.label
              const value = link.kind === 'email' ? email : link.url.replace(/^https?:\/\/(www\.)?/, '')
              return (
                <li key={link.id} className="border-t border-border">
                  {link.url ? (
                    <a
                      href={link.url}
                      {...(isExternalUrl(link.url) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      data-cursor="OPEN"
                      className="group flex items-center justify-between gap-4 py-5"
                    >
                      <span className="min-w-0">
                        <span className="meta block">{label}</span>
                        <span className="mt-1 block truncate text-[length:var(--fs-lead)]">
                          <SwapText>{value}</SwapText>
                        </span>
                      </span>
                      <ArrowUpRight
                        className="size-5 shrink-0 transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:rotate-45 group-hover:text-accent"
                        aria-hidden
                      />
                    </a>
                  ) : (
                    <div className="py-5">
                      <span className="meta block">{label}</span>
                      <span className="mt-1 block text-subtle italic">Coming soon</span>
                    </div>
                  )}
                </li>
              )
            })}
          </ul>

          <div data-reveal-item>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
