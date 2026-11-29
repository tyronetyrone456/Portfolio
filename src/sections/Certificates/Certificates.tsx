import { useCallback, useMemo, useRef, useState } from 'react'
import { Award, ArrowUpRight, ChevronDown, SearchX } from 'lucide-react'
import { Button } from '@/components/Button/Button'
import { Cover } from '@/components/Cover/Cover'
import { EmptyState } from '@/components/EmptyState/EmptyState'
import { FilterChips } from '@/components/FilterChips/FilterChips'
import { FollowPreview } from '@/components/FollowPreview/FollowPreview'
import { Modal } from '@/components/Modal/Modal'
import { SampleBadge } from '@/components/SampleBadge/SampleBadge'
import { SectionHead } from '@/components/SectionHead/SectionHead'
import { certificates } from '@/data/certificates'
import { useBatchReveal } from '@/hooks/useBatchReveal'
import { CERTIFICATE_CATEGORIES } from '@/types'
import type { Certificate } from '@/types'
import { cn, formatMonthYear, isSample, selectPublished } from '@/utils'
import { CertificateControls } from './CertificateControls'
import type { SortKey } from './CertificateControls'
import { CertificateDetails } from './CertificateDetails'

const ALL = 'All'
const PAGE_SIZE = 9
const published = selectPublished(certificates)
const categories = CERTIFICATE_CATEGORIES.filter((c) => published.some((cert) => cert.category === c))
const pad = (n: number) => String(n).padStart(2, '0')

function sortCertificates(items: Certificate[], sort: SortKey): Certificate[] {
  const copy = [...items]
  if (sort === 'title') return copy.sort((a, b) => a.title.localeCompare(b.title))
  const time = (c: Certificate) => Date.parse(c.completedOn) || 0
  return copy.sort((a, b) => (sort === 'newest' ? time(b) - time(a) : time(a) - time(b)))
}

export function Certificates() {
  const list = useRef<HTMLUListElement>(null)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string>(ALL)
  const [sort, setSort] = useState<SortKey>('newest')
  const [limit, setLimit] = useState(PAGE_SIZE)
  const [hovered, setHovered] = useState<number | null>(null)
  const [selected, setSelected] = useState<Certificate | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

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

  const shown = results.slice(0, limit)
  const remaining = results.length - shown.length

  const slides = useMemo(
    () =>
      shown.map((cert, i) =>
        cert.image ? (
          <img src={cert.image} alt="" className="size-full object-cover" />
        ) : (
          <Cover index={pad(i + 1)} title={cert.title} category={cert.platform} />
        ),
      ),
    [shown],
  )

  useBatchReveal(list, [shown.length, category, query, sort])

  const resetLimit = () => setLimit(PAGE_SIZE)
  const clearFilters = () => {
    setQuery('')
    setCategory(ALL)
    resetLimit()
  }

  const openCertificate = useCallback((certificate: Certificate) => {
    setSelected(certificate)
    setModalOpen(true)
  }, [])
  const closeModal = useCallback(() => setModalOpen(false), [])

  return (
    <section id="certificates" aria-labelledby="certificates-title" className="section">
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
          aside={`(${pad(published.length)})`}
        />

        {published.length === 0 ? (
          <EmptyState
            icon={Award}
            title="Certificates coming soon"
            description="I'm collecting my Coursera certificates and other online learning here. Verified credentials will appear as I add them."
            devHint="Add a real entry with confirmed: true to src/data/certificates.ts."
          />
        ) : (
          <>
            <div className="mb-10 space-y-8">
              <CertificateControls
                query={query}
                onQueryChange={(value) => {
                  setQuery(value)
                  resetLimit()
                }}
                sort={sort}
                onSortChange={(value) => {
                  setSort(value)
                  resetLimit()
                }}
              />
              {categories.length > 1 && (
                <FilterChips
                  label="Filter certificates by category"
                  groupId="certificates"
                  options={[ALL, ...categories]}
                  value={category}
                  onChange={(value) => {
                    setCategory(value)
                    resetLimit()
                  }}
                />
              )}
              <p className="meta" aria-live="polite">
                Showing {shown.length} of {results.length} certificate{results.length === 1 ? '' : 's'}
              </p>
            </div>

            {results.length === 0 ? (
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
            ) : (
              <ul ref={list} onPointerLeave={() => setHovered(null)} className="border-b border-border">
                {shown.map((certificate, i) => (
                  <li key={certificate.id} data-reveal-item className="border-t border-border">
                    <button
                      type="button"
                      onClick={() => openCertificate(certificate)}
                      onPointerEnter={() => setHovered(i)}
                      onFocus={() => setHovered(i)}
                      onBlur={() => setHovered(null)}
                      data-cursor="OPEN"
                      aria-label={`View details for ${certificate.title}`}
                      className={cn(
                        'group grid w-full grid-cols-[2.6rem_1fr_auto] items-center gap-x-4 gap-y-2 py-6 text-left transition-opacity duration-500 md:grid-cols-[4.5rem_minmax(0,1fr)_12rem_7rem_2rem] md:py-7',
                        hovered !== null && hovered !== i ? 'opacity-30' : 'opacity-100',
                      )}
                    >
                      <span className="meta">{pad(i + 1)}</span>
                      <span className="block min-w-0 transition-transform duration-700 [transition-timing-function:var(--ease-out-expo)] group-hover:translate-x-3">
                        <span className="flex items-center gap-3">
                          <span className="block font-display text-[clamp(1.25rem,2.3vw,2.25rem)] leading-[1.05] font-semibold tracking-[-0.035em]">
                            {certificate.title}
                          </span>
                          {isSample(certificate) && <SampleBadge />}
                        </span>
                        <span className="meta mt-2 block">
                          {certificate.issuer} · {certificate.platform}
                        </span>
                      </span>
                      <span className="meta hidden md:block">{certificate.category}</span>
                      <span className="meta hidden md:block">{formatMonthYear(certificate.completedOn)}</span>
                      <ArrowUpRight
                        className="size-5 justify-self-end transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:rotate-45 group-hover:text-accent"
                        aria-hidden
                      />
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <FollowPreview slides={slides} active={hovered} width={440} aspect={4 / 3} />

            {remaining > 0 && (
              <div className="mt-12 flex justify-center">
                <Button variant="secondary" icon={ChevronDown} onClick={() => setLimit((l) => l + PAGE_SIZE)}>
                  {`Load more (${remaining})`}
                </Button>
              </div>
            )}

            <Modal open={modalOpen} onClose={closeModal} title={selected?.title ?? 'Certificate details'}>
              {selected && <CertificateDetails certificate={selected} />}
            </Modal>
          </>
        )}
      </div>
    </section>
  )
}
