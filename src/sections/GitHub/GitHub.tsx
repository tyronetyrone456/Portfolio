import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { GithubIcon } from '@/components/Icons/BrandIcons'
import { Magnetic } from '@/components/Magnetic/Magnetic'
import { SampleBadge } from '@/components/SampleBadge/SampleBadge'
import { SectionHead } from '@/components/SectionHead/SectionHead'
import { SwapText } from '@/components/SwapText/SwapText'
import { Tag } from '@/components/Tag/Tag'
import { repositories } from '@/data/repositories'
import { site } from '@/data/site'
import { useBatchReveal } from '@/hooks/useBatchReveal'
import { isSample, selectPublished } from '@/utils'

const { username, showContributionGraph } = site.github
const published = selectPublished(repositories)
const profileUrl = username ? `https://github.com/${username}` : ''

export function GitHub() {
  const root = useRef<HTMLDivElement>(null)
  useBatchReveal(root)

  // Nothing real to show yet: skip the whole section rather than render an empty shell.
  if (!username && published.length === 0) return null

  return (
    <section id="github" aria-labelledby="github-title" className="section">
      <div className="wrap">
        <SectionHead
          id="github"
          index="07"
          label="GitHub"
          title={
            <>
              Open source &amp; <em className="serif font-normal">code</em>
            </>
          }
          description="A selection of repositories and my developer activity."
        />

        <div ref={root}>
          {profileUrl && (
            <div data-reveal-item className="border-y border-border">
              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="VISIT"
                className="group flex items-center justify-between gap-6 py-8 md:py-12"
              >
                <span className="flex min-w-0 items-center gap-5">
                  <GithubIcon className="hidden size-10 shrink-0 sm:block" />
                  <span className="min-w-0">
                    <span className="meta block">GitHub profile</span>
                    <span className="block truncate font-display text-[clamp(2rem,6.4vw,7rem)] leading-none font-semibold tracking-[-0.05em] transition-transform duration-700 [transition-timing-function:var(--ease-out-expo)] group-hover:translate-x-[1.4vw]">
                      @{username}
                    </span>
                  </span>
                </span>
                <Magnetic strength={0.4}>
                  <span className="grid size-16 shrink-0 place-items-center rounded-full border border-border-strong transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-ink md:size-24">
                    <ArrowUpRight className="size-7 md:size-9" aria-hidden />
                  </span>
                </Magnetic>
              </a>
            </div>
          )}

          {profileUrl && showContributionGraph && (
            <div data-reveal-item className="mt-8 overflow-x-auto border border-border p-5">
              <img
                src={`https://ghchart.rshah.org/${encodeURIComponent(username)}`}
                alt={`GitHub contribution graph for ${username}`}
                loading="lazy"
                className="min-w-[640px] dark:invert dark:hue-rotate-180"
              />
            </div>
          )}

          {published.length > 0 && (
            <ul className="mt-10 border-b border-border">
              {published.map((repo) => (
                <li key={repo.id} data-reveal-item className="grid gap-3 border-t border-border py-6 md:grid-cols-12">
                  <h3 className="flex items-center gap-3 font-mono text-lg font-medium tracking-normal md:col-span-4">
                    {repo.name}
                    {isSample(repo) && <SampleBadge />}
                  </h3>
                  <p className="text-muted md:col-span-4">{repo.description}</p>
                  <ul className="flex flex-wrap gap-2 md:col-span-3">
                    {repo.tags.map((tag) => (
                      <li key={tag}>
                        <Tag>{tag}</Tag>
                      </li>
                    ))}
                  </ul>
                  {repo.url && (
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${repo.name} repository on GitHub`}
                      className="meta text-fg md:col-span-1 md:text-right"
                    >
                      <SwapText>Repo ↗</SwapText>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
