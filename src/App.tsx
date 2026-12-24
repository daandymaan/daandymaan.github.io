import { Layout } from './Layout.tsx'
import { About } from './pages/About.tsx'
import { Contact } from './pages/Contact.tsx'
import { Home } from './pages/Home.tsx'
import { NotFound } from './pages/NotFound.tsx'
import { Project } from './pages/Project.tsx'
import { Projects } from './pages/Projects.tsx'
import type { PageData } from './types.ts'

function page(data: PageData) {
  switch (data.page) {
    case 'home':
      return <Home {...data} />
    case 'about':
      return <About {...data} />
    case 'projects':
      return <Projects {...data} />
    case 'project':
      return <Project {...data} />
    case 'contact':
      return <Contact {...data} />
    case 'notFound':
      return <NotFound {...data} />
  }
}

export function App({ data }: { data: PageData }) {
  const current = data.page === 'project' ? 'projects' : data.page === 'notFound' ? null : data.page
  return <Layout current={current}>{page(data)}</Layout>
}
