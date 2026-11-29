import { useRef } from 'react'
import { Download, ExternalLink, FileText } from 'lucide-react'
import { Button } from '@/components/Button/Button'
import { EmptyState } from '@/components/EmptyState/EmptyState'
import { SectionHead } from '@/components/SectionHead/SectionHead'
import { certificates } from '@/data/certificates'
import { timeline } from '@/data/education'
import { projects } from '@/data/projects'
import { site } from '@/data/site'
import { skillGroups } from '@/data/skills'
import { useBatchReveal } from '@/hooks/useBatchReveal'
import { useResumeStatus } from '@/hooks/useResumeAvailable'
import { selectPublished } from '@/utils'
import { ResumeSummary } from './ResumeSummary'
import type { SummaryRow } from './ResumeSummary'

const publishedProjects = selectPublished(projects)
const publishedCertificates = selectPublished(certificates)
const entries = selectPublished(timeline).filter((e) => e.title.trim())
const experience = entries.filter((e) => ['internship', 'freelance', 'volunteer'].includes(e.type))

const rows: SummaryRow[] = [
  { label: 'Education', value: entries.filter((e) => e.type === 'education').map((e) => e.title) },
  { label: 'Skills', value: skillGroups.map((g) => g.title) },
  { label: 'Projects', value: publishedProjects.map((p) => p.title) },
  { label: 'Certificates', value: publishedCertificates.map((c) => c.title) },
  { label: 'Experience', value: experience.map((e) => e.title) },
]

export function Resume() {
  const status = useResumeStatus()
  const root = useRef<HTMLDivElement>(null)
  useBatchReveal(root, [status])

  return (
    <section id="resume" aria-labelledby="resume-title" className="section">
      <div className="wrap">
        <SectionHead
          id="resume"
          index="08"
          label="Resume"
          title={
            <>
              The <em className="serif font-normal">short</em> version
            </>
          }
          description="A concise summary of my education, skills, projects, and experience."
          aside="PDF"
        />

        <div ref={root} className="grid-12 gap-y-12">
          <div data-reveal-item className="col-span-12 lg:col-span-5">
            <ResumeSummary rows={rows} />
          </div>

          <div data-reveal-item className="col-span-12 lg:col-span-6 lg:col-start-7">
            {status === 'available' ? (
              <div className="border border-border-strong">
                <object
                  data={`${site.resume.path}#view=FitH`}
                  type="application/pdf"
                  aria-label="Resume PDF preview"
                  className="hidden h-[560px] w-full md:block"
                >
                  <span className="sr-only">PDF preview is not supported in this browser.</span>
                </object>
                <div className="flex flex-col gap-3 border-border p-4 sm:flex-row md:border-t">
                  <Button
                    href={site.resume.path}
                    download={site.resume.downloadName}
                    icon={Download}
                    iconPosition="left"
                    cursorLabel="DOWNLOAD"
                  >
                    Download résumé
                  </Button>
                  <Button href={site.resume.path} variant="secondary" icon={ExternalLink} cursorLabel="OPEN">
                    Open in new tab
                  </Button>
                </div>
              </div>
            ) : status === 'missing' ? (
              <EmptyState
                icon={FileText}
                title="Resume coming soon"
                description="My downloadable resume will be available here shortly. In the meantime, the highlights are listed beside this card."
                devHint={`Add your PDF at public${site.resume.path} (path is set in src/data/site.ts).`}
              />
            ) : (
              <div className="h-72 border border-border bg-surface-2" aria-hidden />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
