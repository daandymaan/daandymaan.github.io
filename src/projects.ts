// Runs only at build time.
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { marked } from 'marked'
import { parse } from 'yaml'
import { categories, type Project } from './types.ts'

const headings = ['The problem', 'The story', 'The outcome']

type Rule = [valid: (value: unknown) => boolean, message: string]
const text: Rule = [(v) => typeof v === 'string' && v.trim() !== '', 'must be text and not empty']
const list: Rule = [(v) => Array.isArray(v) && v.every(text[0]), 'must be a list of text, such as [Java, Docker] or []']

const rules: Record<string, Rule> = {
  title: text,
  year: [(v) => typeof v === 'number' && /^\d{4}$/.test(String(v)), 'must be four digits, such as 2026'],
  date: [(v) => typeof v === 'string' && /^\d{4}-(0[1-9]|1[0-2])$/.test(v), 'must be YYYY-MM, such as 2026-05'],
  type: [
    (v) => ['Freelance', 'Professional', 'Personal', 'Study'].includes(v as string),
    'must be Freelance, Professional, Personal or Study',
  ],
  company: [(v) => typeof v === 'string', 'must be text, or "" if there is none'],
  role: text,
  summary: text,
  result: text,
  ...Object.fromEntries(categories.map((category) => [category, list])),
}

/** Reads every project file, newest first. Reports all mistakes together in one error. */
export function loadProjects(folder: string): Project[] {
  const mistakes: string[] = []
  const projects: Project[] = []
  const spellings = new Map<string, { name: string; file: string }>()

  const files = readdirSync(folder).filter((f) => f.endsWith('.md') && f !== 'README.md' && !f.startsWith('_'))
  for (const file of files.sort()) {
    const report = (mistake: string) => mistakes.push(`${file}: ${mistake}`)

    if (!/^[a-z0-9-]+\.md$/.test(file)) report('the file name may only use lower-case letters, numbers and hyphens')

    const parts = readFileSync(join(folder, file), 'utf8').match(/^---\r?\n([\s\S]*?\n)---[ \t]*\r?\n([\s\S]*)$/)
    if (!parts) {
      report('must start with the fields between two --- lines')
      continue
    }

    const tokens = marked.lexer(parts[2])
    const found = tokens.flatMap((token) => (token.type === 'heading' && token.depth === 2 ? [token.text] : []))
    if (found.join('\n') !== headings.join('\n')) {
      report(`must have the headings "## ${headings.join('", "## ')}", in that order. Found: ${found.join(', ') || 'none'}`)
    }

    let fields: Record<string, unknown>
    try {
      fields = parse(parts[1])
    } catch (error) {
      report(`the fields cannot be read: ${(error as Error).message}`)
      continue
    }
    if (typeof fields !== 'object' || fields === null || Array.isArray(fields)) {
      report('the fields must be written as "name: value" lines')
      continue
    }

    for (const field of Object.keys(fields)) {
      if (!Object.hasOwn(rules, field)) report(`unknown field "${field}"`)
    }
    for (const [field, [valid, message]] of Object.entries(rules)) {
      if (!Object.hasOwn(fields, field)) report(`missing field "${field}"`)
      else if (!valid(fields[field])) report(`"${field}" ${message}`)
    }

    for (const category of categories) {
      if (!list[0](fields[category])) continue
      for (const name of fields[category] as string[]) {
        const key = `${category}:${name.toLowerCase().replace(/\s/g, '')}`
        const first = spellings.get(key)
        if (!first) spellings.set(key, { name, file })
        else if (first.name !== name) {
          report(`"${category}" has "${name}", but ${first.file} has "${first.name}". Use one spelling`)
        }
      }
    }

    // The checks above prove the fields. If any failed, the error below stops this being returned.
    projects.push({ ...fields, slug: file.slice(0, -3), html: marked.parser(tokens) } as Project)
  }

  if (mistakes.length) throw new Error(`Mistakes in project files:\n  ${mistakes.join('\n  ')}`)
  return projects.sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title))
}
