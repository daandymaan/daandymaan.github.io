import type { ReactNode } from 'react'
import { Cubes } from './Cubes.tsx'

const menu = ['home', 'about', 'projects', 'contact'] as const

export function Layout({ current, children }: { current: (typeof menu)[number] | null; children: ReactNode }) {
  return (
    <div className="page">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <nav aria-label="Main">
        <a className="logo" href="/" aria-label="Home">
          <img src="/logo.svg" width={48} height={48} alt="" />
        </a>
        {menu.map((name) => (
          <a
            key={name}
            className={name === 'home' ? 'home' : undefined}
            href={name === 'home' ? '/' : `/${name}/`}
            aria-current={name === current ? 'page' : undefined}
          >
            {name}
          </a>
        ))}
      </nav>
      <main id="main">{children}</main>
    </div>
  )
}

export function PageHeader({ title, turn, back }: { title: string; turn: number; back?: boolean }) {
  return (
    <header>
      <div>
        {back && (
          <a className="small" href="/projects/">
            All projects
          </a>
        )}
        <h1>{title}</h1>
      </div>
      <Cubes turn={turn} />
    </header>
  )
}
