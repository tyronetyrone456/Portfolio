import { useTheme } from '@/hooks/useTheme'

/** Obsidian / alabaster switch. A single sliding dot inside a hairline pill. */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const next = theme === 'dark' ? 'light' : 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${next} theme`}
      data-cursor="THEME"
      className="group flex h-9 items-center gap-2.5 rounded-full border border-border-strong px-1.5 pr-3 font-mono text-[0.68rem] tracking-[0.1em] text-muted uppercase transition-colors hover:border-fg hover:text-fg"
    >
      <span className="relative h-6 w-10 rounded-full bg-surface-2" aria-hidden>
        <span
          className="absolute top-1 left-1 size-4 rounded-full bg-accent transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)]"
          style={{ transform: theme === 'dark' ? 'translateX(0)' : 'translateX(16px)' }}
        />
      </span>
      {theme === 'dark' ? 'Dark' : 'Light'}
    </button>
  )
}
