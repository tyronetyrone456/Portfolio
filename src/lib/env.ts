import { useSyncExternalStore } from 'react'

const FINE_POINTER = '(hover: hover) and (pointer: fine)'
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

function useMedia(query: string): boolean {
  return useSyncExternalStore(
    (notify) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', notify)
      return () => mql.removeEventListener('change', notify)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}

/** True on mouse/trackpad devices. Cursor and magnetic effects are skipped everywhere else. */
export function useFinePointer(): boolean {
  return useMedia(FINE_POINTER)
}

export function useReducedMotion(): boolean {
  return useMedia(REDUCED_MOTION)
}

export function hasFinePointer(): boolean {
  return window.matchMedia(FINE_POINTER).matches
}

export function reducedMotion(): boolean {
  return window.matchMedia(REDUCED_MOTION).matches
}
