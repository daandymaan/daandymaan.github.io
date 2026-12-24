import type { CommitData } from './types.ts'

export type Square = 'lit' | 'none' | 'unknown'

const hour = 60 * 60 * 1000

// Swedish dates are written YYYY-MM-DD, the same as in CommitData, so they can be compared as text.
const berlin = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Berlin',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

/** The current week in Berlin, Monday first. */
export function weekSquares(data: CommitData | null, now: Date): Square[] | null {
  if (!data) return null
  const fetchedAt = new Date(data.fetchedAt)
  if (now.getTime() - fetchedAt.getTime() > 36 * hour) return null

  const today = berlin.format(now)
  const fetchedOn = berlin.format(fetchedAt)
  // From here on dates are counted in UTC, where every day has 24 hours.
  const midnight = new Date(today)
  const daysSinceMonday = (midnight.getUTCDay() + 6) % 7

  return [0, 1, 2, 3, 4, 5, 6].map((day) => {
    const date = new Date(midnight.getTime() + (day - daysSinceMonday) * 24 * hour).toISOString().slice(0, 10)
    const active = data.days.find((entry) => entry.date === date)?.active
    if (active) return 'lit'
    return active === false && date < today && date < fetchedOn ? 'none' : 'unknown'
  })
}
