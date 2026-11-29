import { cn } from '@/utils'

const classes =
  'inline-flex items-center border border-border-strong px-2 py-1 font-mono text-[0.68rem] tracking-[0.04em] uppercase'

export function Tag({ children, className }: { children: string; className?: string }) {
  return <span className={cn(classes, 'text-muted', className)}>{children}</span>
}
