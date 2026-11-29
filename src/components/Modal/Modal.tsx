import { useCallback, useEffect, useId, useRef } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useFocusTrap } from '@/hooks/useFocusTrap'
import { EASE } from '@/utils/motion'

interface ModalProps {
  open: boolean
  onClose: () => void
  /** Accessible name of the sheet. */
  title: string
  /** Mono caption in the top bar, e.g. "Case 01 / 02". */
  eyebrow?: string
  children: ReactNode
}

/**
 * Full-height sheet used as a magazine-style case view. It rises over the page with a
 * clip-path wipe; the content inside lays itself out on the same twelve-column grid.
 */
export function Modal({ open, onClose, title, eyebrow, children }: ModalProps) {
  const titleId = useId()
  const panelRef = useRef<HTMLDivElement>(null)

  // Keep the focus-trap effect from re-running when the parent re-renders.
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  })
  const stableClose = useCallback(() => onCloseRef.current(), [])

  useFocusTrap(panelRef, open, stableClose)

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          tabIndex={-1}
          initial={{ clipPath: 'inset(100% 0 0 0)' }}
          animate={{ clipPath: 'inset(0% 0 0 0)' }}
          exit={{ clipPath: 'inset(100% 0 0 0)' }}
          transition={{ duration: 0.9, ease: EASE }}
          className="fixed inset-0 z-[250] bg-bg text-fg outline-none"
        >
          <h2 id={titleId} className="sr-only">
            {title}
          </h2>
          <div className="flex h-full flex-col">
            <div className="border-b border-border">
              <div className="wrap flex h-[var(--nav-h)] items-center justify-between">
                <span className="meta">
                  <b>{eyebrow ?? 'Case'}</b>
                </span>
                <button
                  type="button"
                  onClick={stableClose}
                  data-cursor="CLOSE"
                  className="meta flex items-center gap-3 text-fg transition-colors hover:text-accent"
                >
                  Close <span aria-hidden>✕</span>
                </button>
              </div>
            </div>
            {/* Lenis ignores wheel events here, so the sheet scrolls natively. */}
            <div data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              <div className="wrap py-[clamp(2.5rem,6vw,6rem)]">{children}</div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
