import { useCallback, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, FolderGit2 } from 'lucide-react'
import { Button } from '@/components/Button/Button'
import { Cover } from '@/components/Cover/Cover'
import { EmptyState } from '@/components/EmptyState/EmptyState'
import { FilterChips } from '@/components/FilterChips/FilterChips'
import { FollowPreview } from '@/components/FollowPreview/FollowPreview'
import { GithubIcon } from '@/components/Icons/BrandIcons'
import { Modal } from '@/components/Modal/Modal'
import { SectionHead } from '@/components/SectionHead/SectionHead'
import { projects } from '@/data/projects'
import { socialLinks } from '@/data/socialLinks'
import { useBatchReveal } from '@/hooks/useBatchReveal'
import { cn, selectPublished } from '@/utils'
import { PROJECT_CATEGORIES } from '@/types'
import type { Project } from '@/types'
import { ProjectDetails } from './ProjectDetails'

const ALL = 'All'
const published = selectPublished(projects)
const categories = PROJECT_CATEGORIES.filter((c) => published.some((p) => p.category === c))
const counts: Record<string, number> = {
  [ALL]: published.length,
  ...Object.fromEntries(categories.map((c) => [c, published.filter((p) => p.category === c).length])),
}
const githubUrl = socialLinks.find((l) => l.kind === 'github')?.url
const pad = (n: number) => String(n).padStart(2, '0')

/** "AdviSched: Academic Advising…" → headline "AdviSched", subline "Academic Advising…". */
function splitTitle(project: Project): { main: string; sub: string } {
  const [main, ...rest] = project.title.split(': ')
  return rest.length ? { main, sub: rest.join(': ') } : { main: project.title, sub: project.summary }
}

export function Projects() {
  const list = useRef<HTMLUListElement>(null)
  const [category, setCategory] = useState<string>(ALL)
  const [hovered, setHovered] = useState<number | null>(null)
  const [selected, setSelected] = useState<Project | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const filtered = useMemo(
    () => (category === ALL ? published : published.filter((p) => p.category === category)),
    [category],
  )

  const slides = useMemo(
    () =>
      filtered.map((project, i) =>
        project.image ? (
          <img src={project.image} alt="" className="size-full object-cover" />
        ) : (
          <Cover index={pad(i + 1)} title={splitTitle(project).main} category={project.category} />
        ),
      ),
    [filtered],
  )

  useBatchReveal(list, [filtered])

  const openProject = useCallback((project: Project) => {
    setSelected(project)
    setModalOpen(true)
  }, [])
  const closeModal = useCallback(() => setModalOpen(false), [])

  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <div className="wrap">
        <SectionHead
          id="projects"
          index="01"
          label="Selected works"
          title={
            <>
              Things I&rsquo;ve <em className="serif font-normal">built</em>
            </>
          }
          description="Systems and applications from my coursework and personal practice, each one a chance to apply what I'm learning."
          aside={`(${pad(published.length)})`}
        />

        {published.length === 0 ? (
          <EmptyState
            icon={FolderGit2}
            title="Projects are on the way"
            description="I'm preparing write-ups of the systems I've built. Check back soon."
            action={
              githubUrl && (
                <Button href={githubUrl} variant="secondary" icon={GithubIcon} iconPosition="left">
                  Visit my GitHub
                </Button>
              )
            }
            devHint="Set confirmed: true on an entry in src/data/projects.ts to publish it."
          />
        ) : (
          <>
            {categories.length > 1 && (
              <div className="mb-10">
                <FilterChips
                  label="Filter projects by category"
                  groupId="projects"
                  options={[ALL, ...categories]}
                  value={category}
                  onChange={(value) => {
                    setCategory(value)
                    setHovered(null)
                  }}
                  counts={counts}
                />
              </div>
            )}

            <ul ref={list} onPointerLeave={() => setHovered(null)} className="border-b border-border">
              {filtered.map((project, i) => {
                const { main, sub } = splitTitle(project)
                return (
                  <li key={project.id} data-reveal-item className="border-t border-border">
                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      onPointerEnter={() => setHovered(i)}
                      onFocus={() => setHovered(i)}
                      onBlur={() => setHovered(null)}
                      data-cursor="VIEW CASE"
                      aria-label={`View case: ${project.title}`}
                      className={cn(
                        'group grid w-full grid-cols-[2.6rem_1fr_auto] items-start gap-x-4 py-[clamp(1.75rem,3.4vw,3.5rem)] text-left transition-opacity duration-500 md:grid-cols-[6rem_minmax(0,1fr)_13rem_13rem_3rem]',
                        hovered !== null && hovered !== i ? 'opacity-30' : 'opacity-100',
                      )}
                    >
                      <span className="meta pt-[0.9em]">[{pad(i + 1)}]</span>
                      <span className="block min-w-0 transition-transform duration-700 [transition-timing-function:var(--ease-out-expo)] group-hover:translate-x-[1.4vw]">
                        <span className="block font-display text-[clamp(2.4rem,7.4vw,8rem)] leading-[0.92] font-semibold tracking-[-0.05em]">
                          {main}
                        </span>
                        <span className="mt-3 block max-w-xl text-muted">{sub}</span>
                      </span>
                      <span className="meta hidden pt-[0.9em] md:block">{project.category}</span>
                      <span className="meta hidden pt-[0.9em] md:block">
                        {project.stack.slice(0, 3).join(' / ')}
                      </span>
                      <ArrowUpRight
                        className="mt-[0.9em] size-6 justify-self-end text-fg transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:rotate-45 group-hover:text-accent"
                        aria-hidden
                      />

                      {/* Touch devices have no hover, so each row carries its own cover. */}
                      <span className="col-span-full mt-6 block aspect-[16/10] overflow-hidden [@media(hover:hover)_and_(pointer:fine)]:hidden">
                        {slides[i]}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>

            <FollowPreview slides={slides} active={hovered} width={400} aspect={4 / 5} />

            <Modal open={modalOpen} onClose={closeModal} title={selected?.title ?? 'Project details'}>
              {selected && <ProjectDetails project={selected} index={pad(published.indexOf(selected) + 1)} />}
            </Modal>
          </>
        )}
      </div>
    </section>
  )
}
