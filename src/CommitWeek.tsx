import { useEffect, useState } from 'react'
import { Optional } from './Optional.tsx'
import type { CommitData } from './types.ts'
import { type Square, weekSquares } from './week.ts'

const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const meaning: Record<Square, string> = {
  lit: 'active',
  none: 'no activity',
  unknown: 'nothing recorded yet',
}

export function CommitWeek({ data }: { data: CommitData | null }) {
  return (
    <Optional>
      <Week data={data} />
    </Optional>
  )
}

function Week({ data }: { data: CommitData | null }) {
  const [squares, setSquares] = useState<Square[] | null | 'pending'>(data && 'pending')

  // The built HTML cannot know today's date, so only the browser works out the squares.
  useEffect(() => setSquares(weekSquares(data, new Date())), [data])

  if (!squares) return null
  const pending = squares === 'pending'
  return (
    <section className={pending ? 'week small pending' : 'week small'}>
      <h2 className="small muted">Commits</h2>
      <ol>
        {weekdays.map((weekday, i) => (
          <li key={weekday} className={pending ? undefined : squares[i]}>
            <span className="muted" aria-hidden="true">
              {weekday[0]}
            </span>
            {!pending && <span className="sr">{`${weekday}: ${meaning[squares[i]]}`}</span>}
          </li>
        ))}
      </ol>
    </section>
  )
}
