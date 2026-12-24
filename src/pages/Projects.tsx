// Placeholder: stage 2B replaces this file.
import { PageHeader } from '../Layout.tsx'
import type { PageProps } from '../types.ts'

export function Projects({ projects, commits }: PageProps<'projects'>) {
  return <PageHeader title="Projects" turn={2} />
}
