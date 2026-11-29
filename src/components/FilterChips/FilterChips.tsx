import { motion } from 'framer-motion'
import { cn } from '@/utils'

interface FilterChipsProps {
  /** Accessible name for the group. */
  label: string
  /** Unique per group; scopes the animated highlight. */
  groupId: string
  options: string[]
  value: string
  onChange: (value: string) => void
  counts?: Record<string, number>
}

export function FilterChips({ label, groupId, options, value, onChange, counts }: FilterChipsProps) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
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
              'relative h-10 rounded-full border px-4 font-mono text-[0.7rem] tracking-[0.09em] uppercase transition-colors duration-300',
              active
                ? 'border-transparent text-bg'
                : 'border-border-strong text-muted hover:border-fg hover:text-fg',
            )}
          >
            {active && (
              <motion.span
                layoutId={`chip-${groupId}`}
                className="absolute inset-0 rounded-full bg-fg"
                transition={{ type: 'spring', stiffness: 420, damping: 36 }}
              />
            )}
            <span className="relative">
              {option}
              {counts && counts[option] !== undefined && (
                <sup className={cn('ml-1 text-[0.6rem]', active ? 'text-bg/70' : 'text-subtle')}>
                  {counts[option]}
                </sup>
              )}
            </span>
          </button>
        )
      })}
    </div>
  )
}
