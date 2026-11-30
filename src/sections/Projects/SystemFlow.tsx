import { useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { gsap } from '@/lib/gsap'
import { reducedMotion } from '@/lib/env'
import type { FlowNode } from '@/types'
import { cn } from '@/utils'

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * Clickable three-tier system flow. Nodes are hairline tabs joined by labelled connectors;
 * choosing one wipes its notes open (clip-path) and the lines rise out of their masks.
 * Decisions, the request/response path and the problem solved are set in monospace.
 */
export function SystemFlow({ nodes }: { nodes: FlowNode[] }) {
  const [active, setActive] = useState(0)
  const uid = useId()
  const panel = useRef<HTMLDivElement>(null)
  const first = useRef(true)
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const node = nodes[active]

  // Wipe the notes open on every change except the initial render.
  useEffect(() => {
    const el = panel.current
    if (!el) return
    if (first.current) {
      first.current = false
      return
    }
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.1, ease: 'studio' })
      gsap.fromTo('[data-flow-line]', { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, ease: 'studio', stagger: 0.045, delay: 0.12 })
    }, el)
    return () => ctx.revert()
  }, [active])

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
    if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault()
      const next = event.key === 'Home' ? 0 : nodes.length - 1
      setActive(next)
      tabs.current[next]?.focus()
      return
    }
    const step = keys[event.key]
    if (!step) return
    event.preventDefault()
    const next = (active + step + nodes.length) % nodes.length
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div>
      <div role="tablist" aria-label="System tiers" onKeyDown={onKeyDown} className="flex flex-col md:flex-row md:items-stretch">
        {nodes.map((n, i) => {
          const selected = i === active
          return (
            <div key={n.id} className="flex flex-col md:flex-1 md:flex-row md:items-stretch">
              <button
                ref={(el) => {
                  tabs.current[i] = el
                }}
                type="button"
                role="tab"
                id={`${uid}-tab-${n.id}`}
                aria-selected={selected}
                aria-controls={`${uid}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                data-cursor={selected ? undefined : 'EXPAND'}
                className={cn(
                  'flex-1 border p-4 text-left transition-colors duration-500 [transition-timing-function:var(--ease-out-expo)] md:p-5',
                  selected ? 'border-fg bg-fg text-bg' : 'border-border-strong hover:border-fg',
                )}
              >
                <span className={cn('meta mb-2 block', selected && 'text-bg/70')}>
                  <b className={selected ? '!text-bg' : 'accent'}>{pad(i + 1)}</b>&nbsp;&nbsp;{n.tag}
                </span>
                <span className="block font-display text-[clamp(1.1rem,1.6vw,1.55rem)] leading-[1.02] font-bold tracking-[-0.03em]">
                  {n.name}
                </span>
              </button>
              {n.link && i < nodes.length - 1 && (
                <div aria-hidden className="meta flex items-center justify-center gap-2 py-2 md:w-24 md:flex-col md:py-0">
                  <span className="block h-4 w-px bg-border-strong md:h-px md:w-full" />
                  <span className="text-center">{n.link}</span>
                  <span className="block h-4 w-px bg-border-strong md:h-px md:w-full" />
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div
        ref={panel}
        role="tabpanel"
        id={`${uid}-panel`}
        aria-labelledby={`${uid}-tab-${node.id}`}
        className="mt-6 border border-border-strong p-4 font-mono md:p-6"
      >
        <p data-flow-line className="max-w-2xl text-[0.95rem] leading-relaxed text-muted">
          {node.summary}
        </p>

        <div className="mt-6 grid gap-8 md:grid-cols-12 md:gap-6">
          <section className="md:col-span-4">
            <h5 data-flow-line className="meta mb-3">
              <b className="accent">A</b>&nbsp;&nbsp;Engineering decisions
            </h5>
            <ul className="border-b border-border">
              {node.decisions.map((d, i) => (
                <li key={d} data-flow-line className="grid grid-cols-[1.6rem_1fr] gap-2 border-t border-border py-2.5 text-[0.85rem] leading-snug">
                  <span className="meta pt-0.5">{pad(i + 1)}</span>
                  {d}
                </li>
              ))}
            </ul>
          </section>

          <section className="md:col-span-5">
            <h5 data-flow-line className="meta mb-3">
              <b className="accent">B</b>&nbsp;&nbsp;Request / response
            </h5>
            <ol className="border-b border-border">
              {node.steps.map((s, i) => (
                <li key={s.text} data-flow-line className="grid grid-cols-[1.6rem_5.2rem_1fr] gap-2 border-t border-border py-2.5 text-[0.85rem] leading-snug">
                  <span className="meta pt-0.5">{pad(i + 1)}</span>
                  <span className="meta pt-0.5 text-fg">{s.actor} →</span>
                  <span>{s.text}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="md:col-span-3">
            <h5 data-flow-line className="meta mb-3">
              <b className="accent">C</b>&nbsp;&nbsp;Problem solved
            </h5>
            <p data-flow-line className="font-serif text-[1.35rem] leading-[1.12] tracking-normal">
              {node.challenge}
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
