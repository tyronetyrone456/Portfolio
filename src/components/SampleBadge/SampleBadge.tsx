/** Marks unconfirmed placeholder content. Only ever visible in development builds. */
export function SampleBadge() {
  return (
    <span className="rounded-full border border-amber-500/50 px-2 py-0.5 font-mono text-[0.6rem] font-medium tracking-[0.1em] text-amber-600 uppercase dark:text-amber-300">
      Sample
    </span>
  )
}
