import { DeviceFrame } from '@/components/DeviceFrame/DeviceFrame'
import { Magnetic } from '@/components/Magnetic/Magnetic'
import { SampleBadge } from '@/components/SampleBadge/SampleBadge'
import type { Project } from '@/types'
import { isExternalUrl, isSample } from '@/utils'

function titleParts(project: Project): { main: string; sub?: string } {
  const [main, ...rest] = project.title.split(': ')
  return { main, sub: rest.length ? rest.join(': ') : undefined }
}

/** One numbered chapter: a sticky label in the left columns, the argument on the right. */
function Chapter({ n, label, children }: { n: string; label: string; children: React.ReactNode }) {
  return (
    <section className="grid-12 gap-y-6 border-t border-border-strong pt-6">
      <h4 className="meta col-span-12 self-start font-mono md:sticky md:top-4 md:col-span-3">
        <b className="accent">{n}</b>&nbsp;&nbsp;{label}
      </h4>
      <div className="col-span-12 md:col-span-9">{children}</div>
    </section>
  )
}

/**
 * Magazine-style case study: masthead, a device stage, then four chapters
 * (problem, architecture, engineering highlights, links) set as an index rather than cards.
 */
export function ProjectDetails({ project, index }: { project: Project; index: string }) {
  const { main, sub } = titleParts(project)
  const highlights = project.highlights ?? project.features
  const links = [
    project.demoUrl && { label: 'Live demo', href: project.demoUrl, cursor: 'LIVE DEMO', mark: '↗' },
    project.repoUrl && { label: 'Source on GitHub', href: project.repoUrl, cursor: 'GITHUB', mark: '↗' },
  ].filter((l): l is { label: string; href: string; cursor: string; mark: string } => Boolean(l))

  return (
    <article className="space-y-[clamp(3rem,6vw,5.5rem)]">
      <header>
        <p className="meta mb-6">
          <b className="accent">{index}</b> — {project.category} {isSample(project) && <SampleBadge />}
        </p>
        <h3 className="display text-[length:var(--fs-display)] leading-[0.88]">{main}</h3>
        {sub && <p className="serif mt-5 max-w-3xl text-[clamp(1.6rem,2.8vw,2.8rem)] leading-[1.02]">{sub}</p>}
        <dl className="meta mt-8 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-border pt-4 md:grid-cols-4">
          <div>
            <dt>Platform</dt>
            <dd className="mt-1 text-fg">{project.platform ?? project.category}</dd>
          </div>
          <div>
            <dt>Discipline</dt>
            <dd className="mt-1 text-fg">{project.category}</dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd className="mt-1 text-fg">{project.stack.slice(0, 3).join(', ')}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd className="mt-1 text-fg">{project.demoUrl ? 'Live' : 'Case study'}</dd>
          </div>
        </dl>
      </header>

      <figure>
        <div className="border border-border bg-surface-2">
          <DeviceFrame
            kind={project.frame ?? (project.image ? 'browser' : 'phone')}
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            index={index}
            title={main}
            category={project.category}
            url={project.demoUrl}
          />
        </div>
        <figcaption className="meta mt-3 flex justify-between">
          <span>Fig. {index}</span>
          <span>{project.image ? 'Interface capture — move the cursor over the frame' : 'Plate'}</span>
        </figcaption>
      </figure>

      <Chapter n="01" label="The problem">
        <p className="max-w-3xl font-serif text-[clamp(1.7rem,2.9vw,2.9rem)] leading-[1.08]">
          {project.problem ?? project.description}
        </p>
        {project.problem && <p className="mt-6 max-w-2xl text-muted">{project.description}</p>}
      </Chapter>

      <Chapter n="02" label="System architecture">
        {project.architecture ? (
          <dl className="border-b border-border">
            {project.architecture.map((row) => (
              <div key={row.layer} className="grid grid-cols-[6.5rem_1fr] gap-x-4 gap-y-1 border-t border-border py-4 md:grid-cols-[8rem_minmax(0,1fr)_minmax(0,1fr)]">
                <dt className="meta pt-1">{row.layer}</dt>
                <dd className="font-display text-[clamp(1.15rem,1.8vw,1.7rem)] leading-[1.05] font-bold tracking-[-0.03em]">
                  {row.choice}
                </dd>
                {row.note && <dd className="col-start-2 text-[0.95rem] text-muted md:col-start-auto">{row.note}</dd>}
              </div>
            ))}
          </dl>
        ) : (
          <ul className="flex flex-wrap gap-x-6 gap-y-1 font-display text-xl font-bold tracking-[-0.03em]">
            {project.stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        )}
      </Chapter>

      <Chapter n="03" label="Key engineering highlights">
        <ol className="border-b border-border">
          {highlights.map((item, i) => (
            <li key={item} className="grid grid-cols-[3rem_1fr] items-baseline border-t border-border py-4">
              <span className="meta">{String(i + 1).padStart(2, '0')}</span>
              <span className="text-[clamp(1.05rem,1.5vw,1.35rem)] leading-snug">{item}</span>
            </li>
          ))}
        </ol>
      </Chapter>

      <Chapter n="04" label="Elsewhere">
        {links.length > 0 ? (
          <ul className="border-b border-border">
            {links.map((link) => (
              <li key={link.href} className="border-t border-border">
                <Magnetic strength={0.08} reach={60} className="flex w-full" display="flex">
                  <a
                    href={link.href}
                    {...(isExternalUrl(link.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    data-cursor={link.cursor}
                    className="link-arrow flex w-full items-baseline justify-between py-5 font-display text-[clamp(1.6rem,3.4vw,3.4rem)] leading-none font-extrabold tracking-[-0.04em] transition-colors duration-500 hover:text-accent"
                  >
                    {link.label}
                    <span className="arrow meta text-inherit">{link.mark}</span>
                  </a>
                </Magnetic>
              </li>
            ))}
          </ul>
        ) : (
          <p className="meta">Repository and demo links will be added when available.</p>
        )}
      </Chapter>
    </article>
  )
}
