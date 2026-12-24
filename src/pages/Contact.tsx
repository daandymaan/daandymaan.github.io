import { PageHeader } from '../Layout.tsx'
import { site } from '../site.ts'
import type { PageProps } from '../types.ts'

const shortAddress = (url: string) => url.replace(/^https:\/\/(www\.)?|\/$/g, '')

export function Contact(_: PageProps<'contact'>) {
  return (
    <>
      <PageHeader title="Contact" turn={3} />
      <article>
        <p className="result">
          Hiring, or have a problem that software might fix? Tell me what’s going wrong and we’ll start there.
        </p>
        <ul className="links">
          {site.email && (
            <li>
              <span className="muted">Email</span>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
          )}
          <li>
            <span className="muted">LinkedIn</span>
            <a href={site.linkedin}>{shortAddress(site.linkedin)}</a>
          </li>
          <li>
            <span className="muted">GitHub</span>
            <a href={site.github}>{shortAddress(site.github)}</a>
          </li>
        </ul>
        <p className="muted small">Based in {site.location}.</p>
      </article>
    </>
  )
}
