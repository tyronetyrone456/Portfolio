import { useCallback, useEffect, useId, useRef } from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useFocusTrap } from '@/hooks/useFocusTrap'
import { EASE } from '@/utils/motion'

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
}

export function Modal({ open, onClose, title, children }: ModalProps) {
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
          className="fixed inset-0 z-[250] flex items-end justify-center sm:items-center sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="absolute inset-0 bg-bg/80 backdrop-blur-md" onClick={stableClose} aria-hidden="true" />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            exit={{ clipPath: 'inset(100% 0 0 0)' }}
            transition={{ duration: 0.7, ease: EASE }}
            className="relative flex max-h-[94dvh] w-full max-w-4xl flex-col border border-border-strong bg-bg outline-none"
          >
            <div className="flex items-start justify-between gap-6 border-b border-border p-5 sm:px-8 sm:py-6">
              <h3 id={titleId} className="max-w-[28ch] text-[length:var(--fs-h3)] leading-[1.02] font-semibold">
                {title}
              </h3>
              <button
                type="button"
                onClick={stableClose}
                aria-label="Close dialog"
                data-cursor="CLOSE"
                className="grid size-11 shrink-0 place-items-center rounded-full border border-border-strong transition-colors hover:border-fg hover:bg-fg hover:text-bg"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>
            {/* Lenis ignores wheel events here, so the dialog scrolls natively. */}
            <div data-lenis-prevent className="overflow-y-auto overscroll-contain p-5 sm:p-8">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
