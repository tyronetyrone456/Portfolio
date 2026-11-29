import { useTheme } from '@/hooks/useTheme'

/** Two stocks, one switch: carbon or paper. Plain mono text, the active stock is underlined. */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const next = theme === 'dark' ? 'paper' : 'carbon'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${next} theme`}
      data-cursor="THEME"
      className="meta flex shrink-0 items-center gap-2 whitespace-nowrap transition-colors hover:text-fg"
    >
      <span className={theme === 'dark' ? 'text-fg underline underline-offset-4' : ''}>Carbon</span>
      <span aria-hidden>/</span>
      <span className={theme === 'light' ? 'text-fg underline underline-offset-4' : ''}>Paper</span>
    </button>
  )
}
