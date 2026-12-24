import { site } from './site.ts'
import type { CommitData, Project, Route } from './types.ts'

export const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export function listRoutes(projects: Project[], commits: CommitData | null): Route[] {
  const selected = site.selected.map(({ slug, line }) => {
    const project = projects.find((p) => p.slug === slug)
    if (!project) throw new Error(`src/site.ts selects a project that does not exist: ${slug}.md`)
    return { slug, title: project.title, line }
  })
  const titled = (title: string) => `${title} | ${site.name}`

  return [
    { path: '/', title: site.name, description: site.intro, data: { page: 'home', selected } },
    {
      path: '/about/',
      title: titled('About'),
      description: 'Dan Simons is an Irish software engineer living in Berlin. How he works, and how he got here.',
      data: { page: 'about' },
    },
    {
      path: '/projects/',
      title: titled('Projects'),
      description: 'Software, automation and infrastructure projects by Dan Simons.',
      data: { page: 'projects', projects: projects.map(({ role, result, html, ...row }) => row), commits },
    },
    ...projects.map(
      (project): Route => ({
        path: `/projects/${project.slug}/`,
        title: titled(project.title),
        description: project.summary,
        data: { page: 'project', project },
      }),
    ),
    {
      path: '/contact/',
      title: titled('Contact'),
      description: 'How to reach Dan Simons.',
      data: { page: 'contact' },
    },
    {
      path: '/404.html',
      title: titled('Page not found'),
      description: 'This page does not exist.',
      data: { page: 'notFound' },
    },
  ]
}
