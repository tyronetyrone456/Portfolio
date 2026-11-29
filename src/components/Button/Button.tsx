import type { ComponentType, ReactNode } from 'react'
import { cn, isExternalUrl } from '@/utils'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'md' | 'sm'

interface ButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  variant?: Variant
  size?: Size
  icon?: ComponentType<{ className?: string }>
  iconPosition?: 'left' | 'right'
  /** Adds the `download` attribute with this file name. */
  download?: string
  disabled?: boolean
  className?: string
  /** Caption shown beside the custom cursor while hovering this button. */
  cursorLabel?: string
  'aria-label'?: string
}

const base =
  'group inline-flex min-h-12 items-center justify-between gap-6 border font-mono text-[0.74rem] font-medium tracking-[0.05em] whitespace-nowrap uppercase transition-colors duration-500 [transition-timing-function:var(--ease-out-expo)] disabled:pointer-events-none disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary: 'border-fg bg-fg text-bg hover:border-accent hover:bg-accent hover:text-ink',
  secondary: 'border-border-strong text-fg hover:border-fg hover:bg-fg hover:text-bg',
  ghost: 'border-transparent text-fg underline decoration-border-strong underline-offset-4 hover:decoration-accent',
}

const sizes: Record<Size, string> = {
  md: 'px-5',
  sm: 'min-h-10 px-4',
}

export function Button({
  children,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'right',
  download,
  disabled,
  className,
  cursorLabel,
  'aria-label': ariaLabel,
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className)
  const iconEl = Icon && (
    <Icon className="size-4 shrink-0 transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:translate-x-0.5" />
  )
  const content = (
    <>
      {iconPosition === 'left' && iconEl}
      <span>{children}</span>
      {iconPosition === 'right' && iconEl}
    </>
  )

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        download={download}
        data-cursor={cursorLabel}
        {...(isExternalUrl(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes} aria-label={ariaLabel} data-cursor={cursorLabel}>
      {content}
    </button>
  )
}
