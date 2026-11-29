import { cn } from '@/utils'

interface FilterChipsProps {
  /** Accessible name for the group. */
  label: string
  /** Unique per group. */
  groupId: string
  options: string[]
  value: string
  onChange: (value: string) => void
  counts?: Record<string, number>
}

/** Mono filter tabs: the active one is a solid ink block, the rest are hairline outlines. */
export function FilterChips({ label, groupId, options, value, onChange, counts }: FilterChipsProps) {
  return (
    <div role="group" aria-label={label} data-group={groupId} className="flex flex-wrap gap-x-1.5 gap-y-1.5">
      {options.map((option) => {
        const active = option === value
        return (
          <button
            key={option}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option)}
            data-cursor="FILTER"
            className={cn(
              'h-9 border px-3 font-mono text-[0.7rem] tracking-[0.04em] uppercase transition-colors duration-300',
              active ? 'border-fg bg-fg text-bg' : 'border-border-strong text-muted hover:border-fg hover:text-fg',
            )}
          >
            {option}
            {counts && counts[option] !== undefined && (
              <span className={cn('ml-1.5', active ? 'text-bg/60' : 'text-subtle')}>{counts[option]}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}
