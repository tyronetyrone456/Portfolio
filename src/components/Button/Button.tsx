import type { ComponentType, ReactNode } from 'react'
import { Magnetic } from '@/components/Magnetic/Magnetic'
import { SwapText } from '@/components/SwapText/SwapText'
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
  /** Label shown by the custom cursor while hovering this button. */
  cursorLabel?: string
  magnetic?: boolean
  'aria-label'?: string
}

const base =
  'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full font-mono text-[0.78rem] font-medium tracking-[0.08em] whitespace-nowrap uppercase transition-colors duration-300 disabled:pointer-events-none disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary: 'bg-accent text-ink hover:bg-fg hover:text-bg',
  secondary: 'border border-border-strong text-fg hover:border-fg hover:bg-fg hover:text-bg',
  ghost: 'text-muted hover:text-fg',
}

const sizes: Record<Size, string> = {
  md: 'px-7',
  sm: 'min-h-10 px-5',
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
  magnetic = true,
  'aria-label': ariaLabel,
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className)
  const iconEl = Icon && <Icon className="size-4 shrink-0" />
  const content = (
    <>
      {iconPosition === 'left' && iconEl}
      {typeof children === 'string' ? <SwapText>{children}</SwapText> : children}
      {iconPosition === 'right' && iconEl}
    </>
  )

  const element = href ? (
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
  ) : (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      aria-label={ariaLabel}
      data-cursor={cursorLabel}
    >
      {content}
    </button>
  )

  return magnetic ? <Magnetic strength={0.3}>{element}</Magnetic> : element
}
