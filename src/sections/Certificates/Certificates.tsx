import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Award, SearchX } from 'lucide-react'
import { Button } from '@/components/Button/Button'
import { Cover } from '@/components/Cover/Cover'
import { EmptyState } from '@/components/EmptyState/EmptyState'
import { FilterChips } from '@/components/FilterChips/FilterChips'
import { Modal } from '@/components/Modal/Modal'
import { SampleBadge } from '@/components/SampleBadge/SampleBadge'
import { SectionHead } from '@/components/SectionHead/SectionHead'
import { certificates } from '@/data/certificates'
import { gsap } from '@/lib/gsap'
import { useFinePointer, useReducedMotion } from '@/lib/env'
import { CERTIFICATE_CATEGORIES } from '@/types'
import type { Certificate } from '@/types'
import { formatMonthYear, isSample, selectPublished } from '@/utils'
import { CertificateControls } from './CertificateControls'
import type { SortKey } from './CertificateControls'
import { CertificateDetails } from './CertificateDetails'

const ALL = 'All'
const published = selectPublished(certificates)
const categories = CERTIFICATE_CATEGORIES.filter((c) => published.some((cert) => cert.category === c))
const pad = (n: number) => String(n).padStart(2, '0')
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

function sortCertificates(items: Certificate[], sort: SortKey): Certificate[] {
  const copy = [...items]
  if (sort === 'title') return copy.sort((a, b) => a.title.localeCompare(b.title))
  const time = (c: Certificate) => Date.parse(c.completedOn) || 0
  return copy.sort((a, b) => (sort === 'newest' ? time(b) - time(a) : time(a) - time(b)))
}

interface CardProps {
  certificate: Certificate
  index: number
  total: number
  onOpen: (certificate: Certificate) => void
}

function Card({ certificate, index, total, onOpen }: CardProps) {
  return (
    <button
      type="button"
      data-cert-card
      onClick={() => onOpen(certificate)}
      data-cursor="VIEW"
      aria-label={`View details for ${certificate.title}`}
      className={`group block w-[78vw] shrink-0 snap-start text-left sm:w-[46vw] lg:w-[clamp(300px,27vw,500px)] ${
        index % 2 === 1 ? 'lg:mt-[9vh]' : ''
      }`}
    >
      <span className="meta mb-3 flex justify-between">
        <span>
          <b className="accent">{pad(index + 1)}</b> / {pad(total)}
        </span>
        <span>{formatMonthYear(certificate.completedOn)}</span>
      </span>
      <span className="relative block aspect-[4/3] overflow-hidden border border-border-strong bg-surface-2">
        {certificate.image ? (
          <img
            data-cert-media
            src={certificate.image}
            alt={`Certificate: ${certificate.title}`}
            loading="lazy"
            className="size-full object-cover"
          />
        ) : (
          <span data-cert-media className="block size-full">
            <Cover index={pad(index + 1)} title={certificate.title} category={certificate.platform} />
          </span>
        )}
      </span>
      <span className="mt-4 flex items-start gap-2">
        <span className="block font-display text-[clamp(1.25rem,1.7vw,1.7rem)] leading-[0.98] font-extrabold tracking-[-0.035em] transition-colors duration-500 group-hover:text-accent">
          {certificate.title}
        </span>
        {isSample(certificate) && <SampleBadge />}
      </span>
      <span className="meta mt-2 block">
        {certificate.issuer} · {certificate.platform}
      </span>
    </button>
  )
}

export function Certificates() {
  const pinRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const indexRef = useRef<HTMLElement>(null)
  const barRef = useRef<HTMLSpanElement>(null)
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 1024px)').matches)
  const pinned = wide && fine && !reduced

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string>(ALL)
  const [sort, setSort] = useState<SortKey>('newest')
  const [selected, setSelected] = useState<Certificate | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    const mql = window.matchMedia('(min-width: 1024px)')
    const onChange = () => setWide(mql.matches)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const matches = published.filter(
      (c) =>
        (category === ALL || c.category === category) &&
        (!q ||
          c.title.toLowerCase().includes(q) ||
          c.issuer.toLowerCase().includes(q) ||
          c.platform.toLowerCase().includes(q)),
    )
    return sortCertificates(matches, sort)
  }, [query, category, sort])

  // Pinned horizontal reel: vertical scroll drives the track sideways. Velocity adds a slight skew,
  // each photograph settles from scale 1.15 to 1 as its card enters, and a mono counter tracks progress.
  useEffect(() => {
    const pinEl = pinRef.current
    const trackEl = trackRef.current
    if (!pinned || !pinEl || !trackEl || results.length === 0) return

    const ctx = gsap.context(() => {
      const distance = () => Math.max(0, trackEl.scrollWidth - window.innerWidth)
      const skew = gsap.quickTo(trackEl, 'skewX', { duration: 0.7, ease: 'power3.out' })
      const total = results.length
      // Velocity is only reported while scrolling, so settle the skew back to zero when it stops.
      let settle: gsap.core.Tween | undefined

      const tween = gsap.to(trackEl, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pinEl,
          pin: true,
          start: 'top top',
          end: () => `+=${distance()}`,
          scrub: 0.7,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const n = Math.min(total, Math.floor(self.progress * total) + 1)
            if (indexRef.current) indexRef.current.textContent = pad(n)
            if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`
            skew(clamp(self.getVelocity() / -420, -5, 5))
            settle?.kill()
            settle = gsap.delayedCall(0.12, () => skew(0))
          },
          onLeave: () => skew(0),
          onLeaveBack: () => skew(0),
        },
      })

      gsap.utils.toArray<HTMLElement>('[data-cert-card]', trackEl).forEach((card) => {
        const media = card.querySelector('[data-cert-media]')
        if (!media) return
        gsap.fromTo(
          media,
          { scale: 1.15 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              containerAnimation: tween,
              start: 'left 98%',
              end: 'left 38%',
              scrub: true,
            },
          },
        )
      })
    }, pinEl)

    return () => {
      ctx.revert()
      gsap.set(trackEl, { clearProps: 'transform' })
    }
  }, [pinned, results])

  const clearFilters = () => {
    setQuery('')
    setCategory(ALL)
  }
  const openCertificate = useCallback((certificate: Certificate) => {
    setSelected(certificate)
    setModalOpen(true)
  }, [])
  const closeModal = useCallback(() => setModalOpen(false), [])
  const selectedIndex = selected ? results.indexOf(selected) + 1 : 0

  return (
    <section id="certificates" aria-labelledby="certificates-title" className="section pb-0">
      <div className="wrap">
        <SectionHead
          id="certificates"
          index="04"
          label="Certificates"
          title={
            <>
              Certificates &amp; <em className="serif font-normal">continuous</em> learning
            </>
          }
          description="Courses, professional certificates, and guided projects I've completed, each with a link to verify it."
          aside={`${pad(published.length)} entries`}
        />

        {published.length === 0 ? (
          <EmptyState
            icon={Award}
            title="Certificates coming soon"
            description="I'm collecting my Coursera certificates and other online learning here. Verified credentials will appear as I add them."
            devHint="Add a real entry with confirmed: true to src/data/certificates.ts."
          />
        ) : (
          <div className="mb-10 space-y-8">
            <CertificateControls query={query} onQueryChange={setQuery} sort={sort} onSortChange={setSort} />
            {categories.length > 1 && (
              <FilterChips
                label="Filter certificates by category"
                groupId="certificates"
                options={[ALL, ...categories]}
                value={category}
                onChange={setCategory}
              />
            )}
            <p className="meta" aria-live="polite">
              Showing {results.length} of {published.length} certificate{published.length === 1 ? '' : 's'}
              {pinned && results.length > 1 ? ' — scroll to move through the reel' : ''}
            </p>
          </div>
        )}
      </div>

      {published.length > 0 &&
        (results.length === 0 ? (
          <div className="wrap pb-[var(--section-y)]">
            <EmptyState
              icon={SearchX}
              title="No certificates match"
              description="Try a different search term or category."
              action={
                <Button variant="secondary" onClick={clearFilters}>
                  Clear filters
                </Button>
              }
            />
          </div>
        ) : (
          <div
            ref={pinRef}
            className={pinned ? 'relative flex h-svh flex-col justify-center overflow-hidden border-y border-border' : 'pb-[var(--section-y)]'}
          >
            {pinned && (
              <div className="wrap meta mb-8 flex items-center justify-between gap-6">
                <span>Reel</span>
                <span className="flex items-center gap-4">
                  <b>
                    <b ref={indexRef}>01</b> / {pad(results.length)}
                  </b>
                  <span className="relative block h-px w-24 bg-border-strong">
                    <span ref={barRef} className="absolute inset-0 origin-left bg-accent" style={{ transform: 'scaleX(0)' }} />
                  </span>
                </span>
              </div>
            )}
            {!pinned && results.length > 1 && (
              <p className="meta mb-4 flex justify-between px-[var(--gutter)]">
                <span>Swipe through the reel</span>
                <span aria-hidden>→</span>
              </p>
            )}
            <div
              ref={trackRef}
              data-lenis-prevent-touch
              className={
                pinned
                  ? 'flex w-max items-start gap-[3vw] pr-[var(--gutter)] pl-[var(--gutter)] will-change-transform'
                  : 'flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-5 overflow-x-auto px-[var(--gutter)] pb-4'
              }
            >
              {results.map((certificate, i) => (
                <Card key={certificate.id} certificate={certificate} index={i} total={results.length} onOpen={openCertificate} />
              ))}
            </div>
          </div>
        ))}

      <Modal
        open={modalOpen}
        onClose={closeModal}
        title={selected?.title ?? 'Certificate details'}
        eyebrow={`Certificate ${pad(selectedIndex)} / ${pad(results.length)}`}
      >
        {selected && <CertificateDetails certificate={selected} index={pad(selectedIndex)} />}
      </Modal>
    </section>
  )
}
