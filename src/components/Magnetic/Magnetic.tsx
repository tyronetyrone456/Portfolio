import { useRef } from 'react'
import type { ReactNode } from 'react'
import { useMagnetic } from '@/hooks/useMagnetic'
import { cn } from '@/utils'

interface MagneticProps {
  children: ReactNode
  strength?: number
  reach?: number
  className?: string
  /** Display utilities for the wrapper (defaults to inline-flex). */
  display?: string
}

/** Wraps a link or button so it leans toward the pointer. The wrapper itself never moves. */
export function Magnetic({ children, strength, reach, className, display = 'inline-flex' }: MagneticProps) {
  const outer = useRef<HTMLSpanElement>(null)
  const inner = useRef<HTMLSpanElement>(null)
  useMagnetic(outer, inner, { strength, reach })

  return (
    <span ref={outer} className={cn(display, className)}>
      <span ref={inner} className="inline-flex will-change-transform">
        {children}
      </span>
    </span>
  )
}
