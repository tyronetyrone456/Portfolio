import { Thumbnail } from '@/components/Thumbnail/Thumbnail'
import { Award } from 'lucide-react'
import { SampleBadge } from '@/components/SampleBadge/SampleBadge'
import { projects } from '@/data/projects'
import type { Certificate } from '@/types'
import { formatMonthYear, isSample } from '@/utils'

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[7rem_1fr] gap-4 border-t border-border py-3">
      <dt className="meta pt-0.5">{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}

/** Certificate as a plate with a caption column, set on the same grid as the project case view. */
export function CertificateDetails({ certificate, index }: { certificate: Certificate; index: string }) {
  const relatedProject = projects.find((p) => p.id === certificate.relatedProjectId)

  return (
    <article className="grid-12 gap-y-12">
      <header className="col-span-12">
        <p className="meta mb-6">
          <b className="accent">{index}</b> — {certificate.category} {isSample(certificate) && <SampleBadge />}
        </p>
        <h3 className="display max-w-[16ch] text-[clamp(2.5rem,6vw,6rem)] leading-[0.92]">{certificate.title}</h3>
      </header>

      <figure className="col-span-12 md:col-span-8">
        <div className="aspect-[4/3] overflow-hidden border border-border-strong bg-surface-2">
          <Thumbnail
            src={certificate.image}
            alt={`Certificate: ${certificate.title}`}
            seed={certificate.id}
            icon={Award}
            label={certificate.platform}
            fit="contain"
          />
        </div>
        <figcaption className="meta mt-3 flex justify-between">
          <span>Fig. {index}</span>
          <span>{certificate.platform}</span>
        </figcaption>
      </figure>

      <div className="col-span-12 md:col-span-4">
        <dl className="border-b border-border">
          <Row label="Issued by">{certificate.issuer}</Row>
          <Row label="Platform">{certificate.platform}</Row>
          <Row label="Completed">{formatMonthYear(certificate.completedOn)}</Row>
          {certificate.credentialId && <Row label="Credential">{certificate.credentialId}</Row>}
          {relatedProject && <Row label="Related">{relatedProject.title}</Row>}
          {certificate.skills.length > 0 && <Row label="Skills">{certificate.skills.join(', ')}</Row>}
        </dl>

        <ul className="mt-8 space-y-2">
          <li>
            {certificate.credentialUrl ? (
              <a
                href={certificate.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="VERIFY"
                className="link link-arrow font-display text-xl font-bold tracking-[-0.03em]"
              >
                Verify credential <span className="arrow">↗</span>
              </a>
            ) : (
              <span className="meta">No public verification link has been added.</span>
            )}
          </li>
          {certificate.pdf && (
            <li>
              <a
                href={certificate.pdf}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="PDF"
                className="link link-arrow font-display text-xl font-bold tracking-[-0.03em]"
              >
                View PDF <span className="arrow">↗</span>
              </a>
            </li>
          )}
        </ul>
      </div>
    </article>
  )
}
