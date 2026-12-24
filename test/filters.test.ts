import assert from 'node:assert/strict'
import { test } from 'node:test'
import { applyFilters, filterOptions } from '../src/filters.ts'
import type { Category, ProjectRow } from '../src/types.ts'

const row = (slug: string, lists: Partial<Record<Category, string[]>>): ProjectRow => ({
  slug,
  title: slug,
  year: 2026,
  date: '2026-05',
  type: 'Personal',
  company: '',
  summary: '',
  languages: [],
  frameworks: [],
  databases: [],
  infrastructure: [],
  tools: [],
  ...lists,
})

const projects = [
  row('shop', { languages: ['TypeScript', 'Java'], infrastructure: ['Docker'], tools: ['Unity'] }),
  row('api', { languages: ['Java'], infrastructure: ['Docker', 'Linux'], tools: ['n8n'] }),
  row('game', { languages: ['C#'], tools: ['Unity', 'Blender'] }),
]
const slugs = (chosen: Partial<Record<Category, string>>) => applyFilters(projects, chosen).map((p) => p.slug)

test('no choice keeps every project in order', () => {
  assert.deepEqual(slugs({}), ['shop', 'api', 'game'])
  assert.deepEqual(slugs({ languages: '', tools: '' }), ['shop', 'api', 'game'])
})

test('one choice keeps the projects that have it', () => {
  assert.deepEqual(slugs({ languages: 'Java' }), ['shop', 'api'])
})

test('a choice must match the whole name', () => {
  assert.deepEqual(slugs({ languages: 'Type' }), [])
})

test('several choices keep only projects that match all of them', () => {
  assert.deepEqual(slugs({ languages: 'Java', infrastructure: 'Docker', tools: 'n8n' }), ['api'])
})

test('choices that no project shares give no projects', () => {
  assert.deepEqual(slugs({ languages: 'C#', infrastructure: 'Docker' }), [])
})

test('options have no duplicates and are sorted without regard to capitals', () => {
  assert.deepEqual(filterOptions(projects), {
    languages: ['C#', 'Java', 'TypeScript'],
    frameworks: [],
    databases: [],
    infrastructure: ['Docker', 'Linux'],
    tools: ['Blender', 'n8n', 'Unity'],
  })
})
