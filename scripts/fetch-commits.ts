// Saves which of the last 14 days had GitHub activity. Run by the site workflow.
import { writeFileSync } from 'node:fs'

const login = 'daandymaan'
const token = process.env.GITHUB_TOKEN
if (!token) throw new Error('GITHUB_TOKEN is not set')

const now = new Date()
const from = new Date(now.getTime() - 13 * 24 * 60 * 60 * 1000)
const query = `query($login: String!, $from: DateTime!, $to: DateTime!) {
  user(login: $login) {
    contributionsCollection(from: $from, to: $to) {
      contributionCalendar { weeks { contributionDays { date contributionCount } } }
    }
  }
}`

const response = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
  body: JSON.stringify({ query, variables: { login, from, to: now } }),
  signal: AbortSignal.timeout(30_000),
})
if (!response.ok) throw new Error(`GitHub answered ${response.status}`)

type Day = { date: string; contributionCount: number }
const { data, errors } = await response.json()
if (errors) throw new Error(`GitHub reported: ${JSON.stringify(errors)}`)

const weeks: { contributionDays: Day[] }[] =
  data?.user?.contributionsCollection?.contributionCalendar?.weeks ?? []
const days = weeks
  .flatMap((week) => week.contributionDays)
  .map((day) => ({ date: day.date, active: day.contributionCount > 0 }))
if (!days.length) throw new Error('GitHub returned an empty calendar')

// Only dates and yes/no values are saved: this file is published with the site.
writeFileSync('commits.json', JSON.stringify({ fetchedAt: now.toISOString(), days }))
const active = days.filter((day) => day.active).map((day) => day.date)
console.log(`::notice title=Activity::${days[0].date} to ${days.at(-1)!.date}. Active: ${active.join(', ') || 'none'}`)
