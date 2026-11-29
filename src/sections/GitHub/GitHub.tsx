import { useRef } from 'react'
import { SampleBadge } from '@/components/SampleBadge/SampleBadge'
import { SectionHead } from '@/components/SectionHead/SectionHead'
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
            <div data-reveal-item className="border-y border-border-strong">
              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="VISIT"
                className="index-row grid-12 items-baseline gap-y-2 py-6 md:py-10"
              >
                <span className="meta col-span-12 md:col-span-2">GitHub profile</span>
                <span className="col-span-10 block truncate font-display text-[clamp(2rem,6.6vw,7rem)] leading-[0.9] font-extrabold tracking-[-0.05em] md:col-span-9">
                  @{username}
                </span>
                <span aria-hidden className="meta col-span-2 text-right text-inherit md:col-span-1">
                  ↗
                </span>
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
            <ul className="mt-12 border-b border-border-strong">
              {published.map((repo) => (
                <li key={repo.id} data-reveal-item className="grid-12 gap-y-3 border-t border-border py-6">
                  <h3 className="col-span-12 flex items-center gap-3 font-mono text-lg font-medium tracking-normal md:col-span-4">
                    {repo.name}
                    {isSample(repo) && <SampleBadge />}
                  </h3>
                  <p className="col-span-12 text-muted md:col-span-4">{repo.description}</p>
                  <ul className="col-span-12 flex flex-wrap gap-2 md:col-span-3">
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
                      className="link link-arrow meta col-span-12 text-fg md:col-span-1 md:text-right"
                    >
                      Repo <span className="arrow">↗</span>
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
