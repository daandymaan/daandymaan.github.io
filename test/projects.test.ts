import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { loadProjects } from '../src/projects.ts'
import { listRoutes } from '../src/routes.ts'

const valid = `---
title: "A"
year: 2026
date: 2026-05
type: Personal
company: ""
role: "Developer"
summary: "Summary"
result: "Result"
languages: [Java]
frameworks: []
databases: [PostgreSQL]
infrastructure: []
tools: []
---

## The problem

Text

## The story

1. Step

## The outcome

Text
`

function load(files: Record<string, string>) {
  const folder = mkdtempSync(join(tmpdir(), 'projects-'))
  try {
    for (const [name, content] of Object.entries(files)) writeFileSync(join(folder, name), content)
    return loadProjects(folder)
  } finally {
    rmSync(folder, { recursive: true })
  }
}

test('every real project file loads', () => {
  assert.ok(loadProjects('projects').length > 0)
})

test('a valid file becomes a project', () => {
  const [project] = load({ 'my-app-2.md': valid })
  assert.equal(project.slug, 'my-app-2')
  assert.equal(project.year, 2026)
  assert.deepEqual(project.databases, ['PostgreSQL'])
  assert.match(project.html, /<h2>The story<\/h2>\s*<ol>\s*<li>Step<\/li>/)
})

test('projects are sorted newest first, then by title', () => {
  const projects = load({
    'a.md': valid.replace('"A"', '"Beta"'),
    'b.md': valid.replace('"A"', '"Alpha"'),
    'c.md': valid.replace('2026-05', '2026-06'),
  })
  assert.deepEqual(projects.map((p) => p.slug), ['c', 'b', 'a'])
})

test('README.md, files starting with _ and other file types are skipped', () => {
  const projects = load({ 'a.md': valid, 'README.md': 'x', '_template.md': 'x', 'notes.txt': 'x' })
  assert.deepEqual(projects.map((p) => p.slug), ['a'])
})

const bad: [rule: string, from: string, to: string, message: RegExp][] = [
  ['missing field', 'role: "Developer"\n', '', /bad\.md: missing field "role"/],
  ['misspelt field', 'summary:', 'sumary:', /bad\.md: unknown field "sumary"\n.*bad\.md: missing field "summary"/],
  ['empty title', '"A"', '""', /bad\.md: "title" must be/],
  ['empty role', '"Developer"', '" "', /bad\.md: "role" must be/],
  ['empty summary', '"Summary"', '""', /bad\.md: "summary" must be/],
  ['result that is not text', '"Result"', '5', /bad\.md: "result" must be/],
  ['year', '2026\n', '26\n', /bad\.md: "year" must be/],
  ['date', '2026-05', '2026-13', /bad\.md: "date" must be/],
  ['type', 'Personal', 'Hobby', /bad\.md: "type" must be/],
  ['company', 'company: ""', 'company:', /bad\.md: "company" must be/],
  ['languages', '[Java]', 'Java', /bad\.md: "languages" must be/],
  ['frameworks', 'frameworks: []', 'frameworks: [""]', /bad\.md: "frameworks" must be/],
  ['databases', '[PostgreSQL]', '[1]', /bad\.md: "databases" must be/],
  ['infrastructure', 'infrastructure: []', 'infrastructure:', /bad\.md: "infrastructure" must be/],
  ['tools', 'tools: []', 'tools: {}', /bad\.md: "tools" must be/],
  ['unreadable fields', '[Java]', '[Java', /bad\.md: the fields cannot be read/],
  ['no fields', '---\n', '', /bad\.md: must start with/],
  ['missing heading', '## The story', 'The story', /bad\.md: must have the headings/],
  ['heading order', '## The problem', '## The outcome', /bad\.md: must have the headings/],
]
for (const [rule, from, to, message] of bad) {
  test(`stops on a bad example: ${rule}`, () => {
    const content = valid.replace(from, to)
    assert.notEqual(content, valid)
    assert.throws(() => load({ 'bad.md': content }), { message })
  })
}

test('stops on a file name that is not a valid address', () => {
  assert.throws(() => load({ 'My App.md': valid }), /My App\.md: the file name/)
})

test('stops on two spellings of one name, giving both files', () => {
  for (const other of ['Postgresql', 'Postgre SQL']) {
    assert.throws(
      () => load({ 'a.md': valid, 'b.md': valid.replace('PostgreSQL', other) }),
      new RegExp(`b\\.md: "databases" has "${other}", but a\\.md has "PostgreSQL"`),
    )
  }
})

test('reports the mistakes of every file at once', () => {
  assert.throws(
    () => load({ 'a.md': valid.replace('Personal', 'x'), 'b.md': valid.replace('2026-05', 'x') }),
    /a\.md: "type".*\n.*b\.md: "date"/,
  )
})

test('stops if a project selected for Home does not exist', () => {
  assert.throws(() => listRoutes([], null), /src\/site\.ts.*pottery-membership-site\.md/)
})
