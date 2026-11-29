import { Cover } from '@/components/Cover/Cover'
import { SampleBadge } from '@/components/SampleBadge/SampleBadge'
import type { Project } from '@/types'
import { isExternalUrl, isSample } from '@/utils'

function titleParts(project: Project): { main: string; sub?: string } {
  const [main, ...rest] = project.title.split(': ')
  return { main, sub: rest.length ? rest.join(': ') : undefined }
}

/** Magazine-style case view: oversized title, a narrow column of particulars, a wide plate, then the story. */
export function ProjectDetails({ project, index }: { project: Project; index: string }) {
  const { main, sub } = titleParts(project)
  const links = [
    project.demoUrl && { label: 'Live demo', href: project.demoUrl, cursor: 'LIVE DEMO' },
    project.repoUrl && { label: 'Source on GitHub', href: project.repoUrl, cursor: 'GITHUB' },
  ].filter((l): l is { label: string; href: string; cursor: string } => Boolean(l))

  return (
    <article className="grid-12 gap-y-14">
      <header className="col-span-12">
        <p className="meta mb-6">
          <b className="accent">{index}</b> — {project.category} {isSample(project) && <SampleBadge />}
        </p>
        <h3 className="display text-[length:var(--fs-display)] leading-[0.88]">{main}</h3>
        {sub && <p className="serif mt-5 max-w-3xl text-[clamp(1.6rem,2.8vw,2.8rem)] leading-[1.02]">{sub}</p>}
      </header>

      <aside className="col-span-12 md:col-span-3">
        <dl className="border-b border-border">
          <div className="border-t border-border py-3">
            <dt className="meta mb-1">Discipline</dt>
            <dd>{project.category}</dd>
          </div>
          <div className="border-t border-border py-3">
            <dt className="meta mb-2">Architecture / stack</dt>
            <dd>
              <ul className="space-y-0.5 text-[0.95rem]">
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </dd>
          </div>
          <div className="border-t border-border py-3">
            <dt className="meta mb-2">Links</dt>
            <dd>
              {links.length > 0 ? (
                <ul className="space-y-1">
                  {links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        {...(isExternalUrl(link.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        data-cursor={link.cursor}
                        className="link link-arrow font-display text-lg font-bold tracking-[-0.02em]"
                      >
                        {link.label} <span className="arrow">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <span className="text-muted">Links will be added when available.</span>
              )}
            </dd>
          </div>
        </dl>
      </aside>

      <figure className="col-span-12 md:col-span-9">
        <div className="aspect-[16/10] overflow-hidden border border-border-strong">
          {project.image ? (
            <img src={project.image} alt={`Screenshot of ${project.title}`} className="size-full object-cover object-top" />
          ) : (
            <Cover index={index} title={main} category={project.category} />
          )}
        </div>
        <figcaption className="meta mt-3 flex justify-between">
          <span>Fig. {index}</span>
          <span>{project.image ? 'Screenshot' : 'Plate'}</span>
        </figcaption>
      </figure>

      <div className="col-span-12 md:col-span-5 md:col-start-4">
        <p className="meta mb-4">The brief</p>
        <p className="text-[length:var(--fs-lead)] leading-snug">{project.description}</p>
      </div>

      <div className="col-span-12 md:col-span-4 md:col-start-9">
        <p className="meta mb-4">Build highlights</p>
        <ol className="border-b border-border">
          {project.features.map((feature, i) => (
            <li key={feature} className="grid grid-cols-[2.2rem_1fr] border-t border-border py-3 text-[0.95rem]">
              <span className="meta pt-0.5">{String(i + 1).padStart(2, '0')}</span>
              {feature}
            </li>
          ))}
        </ol>
      </div>
    </article>
  )
}
