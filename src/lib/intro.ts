import { useSyncExternalStore } from 'react'

/** Tiny store: flips once the preloader curtain has started to lift. */
let done = false
const listeners = new Set<() => void>()

export function markIntroDone(): void {
  if (done) return
  done = true
  listeners.forEach((listener) => listener())
}

export function isIntroDone(): boolean {
  return done
}

export function useIntroDone(): boolean {
  return useSyncExternalStore(
    (notify) => {
      listeners.add(notify)
      return () => listeners.delete(notify)
    },
    () => done,
    () => done,
  )
}

/** Runs `callback` once the intro finishes (immediately if it already has). Returns an unsubscribe. */
export function onIntroDone(callback: () => void): () => void {
  if (done) {
    callback()
    return () => {}
  }
  const once = () => {
    listeners.delete(once)
    callback()
  }
  listeners.add(once)
  return () => listeners.delete(once)
}
