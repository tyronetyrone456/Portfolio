import { cn } from '@/utils'

const classes =
  'inline-flex items-center rounded-full border border-border-strong px-3 py-1 font-mono text-[0.68rem] tracking-[0.08em] text-muted uppercase'

export function Tag({ children, className }: { children: string; className?: string }) {
  return <span className={cn(classes, className)}>{children}</span>
}
