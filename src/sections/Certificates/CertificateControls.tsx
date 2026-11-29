import { ChevronDown, Search } from 'lucide-react'

export type SortKey = 'newest' | 'oldest' | 'title'

const sortOptions: Array<{ value: SortKey; label: string }> = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'title', label: 'Title (A–Z)' },
]

const fieldClass =
  'h-14 w-full border-b border-border-strong bg-transparent font-mono text-[0.78rem] tracking-[0.06em] text-fg uppercase transition-colors placeholder:text-subtle hover:border-fg focus:border-accent focus:outline-none'

interface CertificateControlsProps {
  query: string
  onQueryChange: (value: string) => void
  sort: SortKey
  onSortChange: (value: SortKey) => void
}

export function CertificateControls({ query, onQueryChange, sort, onSortChange }: CertificateControlsProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:gap-10">
      <div className="relative flex-1">
        <label htmlFor="cert-search" className="sr-only">
          Search certificates by title or organization
        </label>
        <Search className="pointer-events-none absolute top-1/2 left-0 size-4 -translate-y-1/2 text-subtle" aria-hidden />
        <input
          id="cert-search"
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search title or organization"
          autoComplete="off"
          className={`${fieldClass} pr-4 pl-8`}
        />
      </div>
      <div className="relative sm:w-56">
        <label htmlFor="cert-sort" className="sr-only">
          Sort certificates
        </label>
        <select
          id="cert-sort"
          value={sort}
          onChange={(event) => onSortChange(event.target.value as SortKey)}
          className={`${fieldClass} appearance-none pr-8`}
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value} className="bg-bg normal-case">
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-0 size-4 -translate-y-1/2 text-subtle" aria-hidden />
      </div>
    </div>
  )
}
