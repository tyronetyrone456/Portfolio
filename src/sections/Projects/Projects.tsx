import { useCallback, useMemo, useRef, useState } from 'react'
import { FolderGit2 } from 'lucide-react'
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
import { FlagshipProject } from './FlagshipProject'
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
export function splitTitle(project: Project): { main: string; sub: string } {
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
          <img src={project.image} alt="" className="size-full object-cover object-top" />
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
  const selectedIndex = selected ? published.indexOf(selected) + 1 : 0
  const caseSheet = (
      <Modal
        open={modalOpen}
        onClose={closeModal}
        title={selected?.title ?? 'Project details'}
        eyebrow={`Case ${pad(selectedIndex)} / ${pad(published.length)}`}
      >
        {selected && <ProjectDetails project={selected} index={pad(selectedIndex)} />}
      </Modal>
  )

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
          aside={published.length === 1 ? 'Featured / 01 of 01' : `${pad(published.length)} entries`}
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
        ) : published.length === 1 ? (
          <>
            <FlagshipProject project={published[0]} index="01" total="01" onOpen={openProject} />
            {caseSheet}
          </>
        ) : (
          <>
            {categories.length > 1 && (
              <div className="mb-8">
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

            {/* Column heads */}
            <div className="meta grid-12 border-t border-border-strong py-2">
              <span className="col-span-2 md:col-span-1">No.</span>
              <span className="col-span-6 md:col-span-6">Project</span>
              <span className="col-span-2 hidden md:block">Platform</span>
              <span className="col-span-2 hidden md:block">Stack</span>
            </div>

            <ul ref={list} onPointerLeave={() => setHovered(null)} className="border-b border-border-strong">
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
                        'index-row grid-12 w-full items-start gap-y-4 py-[clamp(1.5rem,3vw,3rem)] text-left transition-opacity duration-700',
                        hovered !== null && hovered !== i ? 'opacity-35' : 'opacity-100',
                      )}
                    >
                      <span className="meta col-span-12 md:col-span-1 md:pt-[1.1em]">
                        <b className="accent">{pad(i + 1)}</b> / {pad(filtered.length)}
                      </span>
                      <span className="col-span-12 block min-w-0 md:col-span-6">
                        <span className="block font-display text-[clamp(2rem,11.4vw,3.5rem)] leading-[0.88] md:text-[clamp(2.75rem,8.4vw,8.5rem)] font-extrabold tracking-[-0.05em]">
                          {main}
                        </span>
                        <span className="muted mt-3 block max-w-md text-muted">{sub}</span>
                      </span>
                      <span className="meta col-span-6 md:col-span-2 md:col-start-8 md:pt-[1.1em]">
                        <b>{project.platform ?? project.category}</b>
                        <br />
                        {project.category}
                      </span>
                      <span className="meta col-span-6 md:col-span-2 md:col-start-10 md:pt-[1.1em]">
                        {project.stack.slice(0, 3).join(', ')}
                      </span>
                      <span aria-hidden className="meta col-span-1 hidden justify-self-end pt-[1.1em] text-inherit md:block">
                        ↗
                      </span>

                      {/* Touch devices have no hover, so each row carries its own plate. */}
                      <span className="col-span-12 mt-2 block aspect-[16/10] overflow-hidden border border-border [@media(hover:hover)_and_(pointer:fine)]:hidden">
                        {slides[i]}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>

            <FollowPreview slides={slides} active={hovered} width={440} aspect={6 / 5} />

            {caseSheet}
          </>
        )}
      </div>
    </section>
  )
}
