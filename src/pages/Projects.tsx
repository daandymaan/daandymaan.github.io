import { useEffect, useRef, useState } from 'react'
import { CommitWeek } from '../CommitWeek.tsx'
import { applyFilters, filterOptions } from '../filters.ts'
import { PageHeader } from '../Layout.tsx'
import { categories, type Category, type PageProps } from '../types.ts'

const labels: Record<Category, string> = {
  languages: 'Language',
  frameworks: 'Framework',
  databases: 'Database',
  infrastructure: 'Infrastructure',
  tools: 'Tool',
}

export function Projects({ projects, commits }: PageProps<'projects'>) {
  const [open, setOpen] = useState(false)
  const [chosen, setChosen] = useState<Partial<Record<Category, string>>>({})
  const form = useRef<HTMLFormElement>(null)
  const readForm = () => setChosen(Object.fromEntries(new FormData(form.current!)) as typeof chosen)
  // On a slow connection, a visitor can use the menus before React starts.
  useEffect(readForm, [])

  const options = filterOptions(projects)
  const shown = applyFilters(projects, chosen)

  return (
    <>
      <PageHeader title="Projects" turn={2} />
      <CommitWeek data={commits} />
      <button
        className="filter-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="filters"
        onClick={() => setOpen(!open)}
      >
        Filter projects
      </button>
      <form
        id="filters"
        className={open ? 'filters open' : 'filters'}
        autoComplete="off"
        ref={form}
        onChange={readForm}
        onReset={() => setChosen({})}
      >
        {categories.map((category) => (
          <label key={category}>
            {labels[category]}
            <select name={category}>
              <option value="">All</option>
              {options[category].map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </label>
        ))}
        <button type="reset">Clear</button>
      </form>
      <p className="muted small" aria-live="polite">
        {shown.length === 0
          ? 'No projects match these filters.'
          : `${shown.length} ${shown.length === 1 ? 'project' : 'projects'}`}
      </p>
      {/* The roles look redundant, but some browsers drop them when the phone styles turn rows into blocks. */}
      <table role="table" hidden={shown.length === 0}>
        <thead role="rowgroup">
          <tr role="row">
            {['Year', 'Project', 'Made for', 'Built with'].map((name) => (
              <th key={name} role="columnheader" scope="col">
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {shown.map((project) => (
            <tr key={project.slug} role="row">
              <td role="cell" className="muted">
                {project.year}
              </td>
              <td role="cell">
                <a href={`/projects/${project.slug}/`}>{project.title}</a>
                <div className="muted">{project.summary}</div>
              </td>
              <td role="cell">
                {project.type}
                <div className="muted">{project.company}</div>
              </td>
              <td role="cell" className="muted">
                {categories.flatMap((category) => project[category]).join(', ')}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
