import { PageHeader } from '../Layout.tsx'
import type { PageProps } from '../types.ts'

export function NotFound(_: PageProps<'notFound'>) {
  return (
    <>
      <PageHeader title="Page not found" turn={3} />
      <article>
        <p className="result">This page doesn’t exist or has moved.</p>
        <ul className="links">
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="/projects/">Projects</a>
          </li>
        </ul>
      </article>
    </>
  )
}
