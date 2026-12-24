// Placeholder: stage 2B replaces this file.
import { PageHeader } from '../Layout.tsx'
import type { PageProps } from '../types.ts'

export function Project({ project }: PageProps<'project'>) {
  return <PageHeader title={project.title} turn={4} back />
}
