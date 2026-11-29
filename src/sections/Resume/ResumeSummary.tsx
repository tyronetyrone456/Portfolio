export interface SummaryRow {
  label: string
  value: string[]
}

const MAX_ITEMS = 4

export function ResumeSummary({ rows }: { rows: SummaryRow[] }) {
  return (
    <dl className="border-b border-border-strong">
      {rows.map(({ label, value }, i) => (
        <div key={label} className="grid grid-cols-[2.2rem_6.5rem_1fr] gap-4 border-t border-border py-5">
          <span className="meta pt-1">
            <b className="accent">{String(i + 1).padStart(2, '0')}</b>
          </span>
          <dt className="meta pt-1">{label}</dt>
          <dd className="text-[1.02rem] leading-snug">
            {value.length === 0 ? (
              <span className="text-subtle">Coming soon</span>
            ) : (
              <>
                {value.slice(0, MAX_ITEMS).join(' · ')}
                {value.length > MAX_ITEMS && <span className="text-subtle"> · +{value.length - MAX_ITEMS} more</span>}
              </>
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}
