import { Cubes } from '../Cubes.tsx'
import { site } from '../site.ts'
import type { PageProps } from '../types.ts'

export function Home({ selected }: PageProps<'home'>) {
  return (
    <>
      <Cubes
        turn={0}
        label="A large cube carved with a triple spiral and a smaller cube carved with a Celtic knot"
      />
      <h1>{site.name}</h1>
      <p className="muted small">{site.tagline}</p>
      <p className="result intro">
        {site.intro} <a href="/about/">More about me</a>
      </p>
      <h2>Selected work</h2>
      <ul className="work">
        {selected.map(({ slug, title, line }) => (
          <li key={slug}>
            <a href={`/projects/${slug}/`}>{title}</a>
            <p className="muted">{line}</p>
          </li>
        ))}
      </ul>
      <p>
        <a href="/projects/">All projects</a>
      </p>
    </>
  )
}
