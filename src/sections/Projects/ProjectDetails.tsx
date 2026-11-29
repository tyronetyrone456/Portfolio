import { ExternalLink } from 'lucide-react'
import { Button } from '@/components/Button/Button'
import { Cover } from '@/components/Cover/Cover'
import { GithubIcon } from '@/components/Icons/BrandIcons'
import { SampleBadge } from '@/components/SampleBadge/SampleBadge'
import { Tag } from '@/components/Tag/Tag'
import type { Project } from '@/types'
import { isSample } from '@/utils'

export function ProjectDetails({ project, index }: { project: Project; index: string }) {
  const hasLinks = Boolean(project.repoUrl || project.demoUrl)

  return (
    <div className="space-y-10">
      <div className="aspect-video overflow-hidden border border-border">
        {project.image ? (
          <img src={project.image} alt={`Screenshot of ${project.title}`} className="size-full object-cover" />
        ) : (
          <Cover index={index} title={project.title.split(': ')[0]} category={project.category} />
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <span className="meta">{project.category}</span>
        {isSample(project) && <SampleBadge />}
      </div>

      <p className="max-w-2xl text-[length:var(--fs-lead)] leading-snug text-muted">{project.description}</p>

      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h4 className="meta mb-4">// Key features</h4>
          <ul className="divide-y divide-border border-y border-border">
            {project.features.map((feature, i) => (
              <li key={feature} className="flex gap-4 py-3 text-sm">
                <span className="meta pt-0.5">{String(i + 1).padStart(2, '0')}</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="meta mb-4">// Stack</h4>
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li key={tech}>
                <Tag>{tech}</Tag>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {hasLinks ? (
        <div className="flex flex-wrap gap-3 border-t border-border pt-8">
          {project.repoUrl && (
            <Button href={project.repoUrl} icon={GithubIcon} iconPosition="left" cursorLabel="CODE">
              View source
            </Button>
          )}
          {project.demoUrl && (
            <Button href={project.demoUrl} variant="secondary" icon={ExternalLink} cursorLabel="LIVE">
              Live demo
            </Button>
          )}
        </div>
      ) : (
        <p className="meta border-t border-border pt-8">Repository and demo links will be added when available.</p>
      )}
    </div>
  )
}
