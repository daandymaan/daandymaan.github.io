// Placeholder: stage 2C replaces this file.
import { site } from '../site.ts'
import type { PageProps } from '../types.ts'

export function Home({ selected }: PageProps<'home'>) {
  return <h1>{site.name}</h1>
}
