import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description: string
  action?: ReactNode
  /** Instruction for the site owner. Only rendered in development builds. */
  devHint?: string
}

export function EmptyState({ icon: Icon, title, description, action, devHint }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-start border border-dashed border-border-strong px-6 py-12 sm:px-10">
      <Icon className="mb-6 size-6 text-accent" aria-hidden />
      <h3 className="text-[length:var(--fs-h3)] font-semibold">{title}</h3>
      <p className="mt-3 max-w-md text-muted">{description}</p>
      {action && <div className="mt-6">{action}</div>}
      {import.meta.env.DEV && devHint && <p className="meta mt-6">dev note: {devHint}</p>}
    </div>
  )
}
