import { Fragment } from 'react'
import { PageHeader } from '../Layout.tsx'
import type { PageProps } from '../types.ts'

export function Project({ project }: PageProps<'project'>) {
  const facts = [
    ['Year', project.year],
    ['Type', project.type],
    ['Made for', project.company],
    ['My role', project.role],
    ['Languages', project.languages.join(', ')],
    ['Frameworks', project.frameworks.join(', ')],
    ['Databases', project.databases.join(', ')],
    ['Infrastructure', project.infrastructure.join(', ')],
    ['Tools', project.tools.join(', ')],
  ].filter(([, value]) => value)

  return (
    <>
      <PageHeader title={project.title} turn={4} back />
      <article>
        <p className="result">{project.result}</p>
        <dl>
          {facts.map(([name, value]) => (
            <Fragment key={name}>
              <dt>{name}</dt>
              <dd>{value}</dd>
            </Fragment>
          ))}
        </dl>
        {/* Built from Dan's own project files, so it is trusted. */}
        <div dangerouslySetInnerHTML={{ __html: project.html }} />
        <p className="next">
          <a href="/contact/">Have a similar problem? Get in touch</a>
        </p>
      </article>
    </>
  )
}
