// Placeholder: stage 2B replaces this file.
import type { Category, ProjectRow } from './types.ts'

export function filterOptions(projects: ProjectRow[]): Record<Category, string[]> {
  return { languages: [], frameworks: [], databases: [], infrastructure: [], tools: [] }
}

export function applyFilters(projects: ProjectRow[], chosen: Partial<Record<Category, string>>): ProjectRow[] {
  return projects
}
