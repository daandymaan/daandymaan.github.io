export const categories = ['languages', 'frameworks', 'databases', 'infrastructure', 'tools'] as const
export type Category = (typeof categories)[number]

export type Project = Record<Category, string[]> & {
  slug: string
  title: string
  year: number
  /** YYYY-MM, used for order only. */
  date: string
  type: string
  /** May be empty. */
  company: string
  role: string
  summary: string
  result: string
  html: string
}

export type ProjectRow = Omit<Project, 'role' | 'result' | 'html'>

export type CommitData = {
  /** ISO time of the request to GitHub. */
  fetchedAt: string
  days: { date: string; active: boolean }[]
}

export type PageData =
  | { page: 'home'; selected: { slug: string; title: string; line: string }[] }
  | { page: 'about' }
  | { page: 'projects'; projects: ProjectRow[]; commits: CommitData | null }
  | { page: 'project'; project: Project }
  | { page: 'contact' }
  | { page: 'notFound' }

/** The props of one page component, such as PageProps<'home'>. */
export type PageProps<Name extends PageData['page']> = Extract<PageData, { page: Name }>

export type Route = { path: string; title: string; description: string; data: PageData }
