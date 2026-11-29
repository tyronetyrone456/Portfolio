export interface SummaryRow {
  label: string
  value: string[]
}

const MAX_ITEMS = 4

export function ResumeSummary({ rows }: { rows: SummaryRow[] }) {
  return (
    <dl className="border-b border-border">
      {rows.map(({ label, value }) => (
        <div key={label} className="grid gap-2 border-t border-border py-5 sm:grid-cols-[8rem_1fr] sm:gap-6">
          <dt className="meta sm:pt-1">{label}</dt>
          <dd className="text-[1.05rem] leading-snug">
            {value.length === 0 ? (
              <span className="text-subtle italic">Coming soon</span>
            ) : (
              <span className="text-fg">
                {value.slice(0, MAX_ITEMS).join(' · ')}
                {value.length > MAX_ITEMS && <span className="text-subtle"> · +{value.length - MAX_ITEMS} more</span>}
              </span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}
