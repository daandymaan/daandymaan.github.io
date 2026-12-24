import { categories, type Category, type ProjectRow } from './types.ts'

export function filterOptions(projects: ProjectRow[]): Record<Category, string[]> {
  const options = (category: Category) =>
    // A fixed language, because the build and every visitor's browser must sort the same way.
    [...new Set(projects.flatMap((project) => project[category]))].sort((a, b) => a.localeCompare(b, 'en'))
  return Object.fromEntries(categories.map((category) => [category, options(category)])) as Record<Category, string[]>
}

/** An empty choice means "All". */
export function applyFilters(projects: ProjectRow[], chosen: Partial<Record<Category, string>>): ProjectRow[] {
  return projects.filter((project) =>
    categories.every((category) => !chosen[category] || project[category].includes(chosen[category])),
  )
}
