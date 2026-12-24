import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { CommitData } from '../src/types.ts'
import { weekSquares } from '../src/week.ts'

// 2026-12-21 is a Monday. Berlin is one hour ahead of UTC in winter and two in summer.
const christmasWeek = ['2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24', '2026-12-25', '2026-12-26', '2026-12-27']

function squares(now: string, fetchedAt: string, dates: string[], active: string[] = []) {
  const data: CommitData = { fetchedAt, days: dates.map((date) => ({ date, active: active.includes(date) })) }
  return weekSquares(data, new Date(now))?.join(' ')
}

test('data fetched during a day and viewed the next day leaves that day unknown', () => {
  assert.equal(
    squares('2026-12-24T09:00Z', '2026-12-23T18:00Z', christmasWeek.slice(0, 3), ['2026-12-21']),
    'lit none unknown unknown unknown unknown unknown',
  )
})

test('a day counts as inactive only once it has ended in Berlin', () => {
  const dates = christmasWeek.slice(0, 3)
  assert.equal(
    squares('2026-12-24T09:00Z', '2026-12-23T22:59:59Z', dates),
    'none none unknown unknown unknown unknown unknown',
  )
  assert.equal(
    squares('2026-12-24T09:00Z', '2026-12-23T23:00:01Z', dates),
    'none none none unknown unknown unknown unknown',
  )
})

test('an active day is lit even if the data was fetched during it', () => {
  assert.equal(
    squares('2026-12-24T09:00Z', '2026-12-23T18:00Z', christmasWeek.slice(0, 3), ['2026-12-23']),
    'none none lit unknown unknown unknown unknown',
  )
})

test('on a Monday the row starts again', () => {
  assert.equal(
    squares('2026-12-21T12:00Z', '2026-12-21T11:00Z', ['2026-12-20', '2026-12-21'], ['2026-12-20']),
    'unknown unknown unknown unknown unknown unknown unknown',
  )
})

test('on a Sunday the row still shows the week that is ending', () => {
  assert.equal(
    squares('2026-12-27T12:00Z', '2026-12-27T11:00Z', christmasWeek, ['2026-12-21', '2026-12-26']),
    'lit none none none none lit unknown',
  )
})

test('today is lit with activity and unknown without', () => {
  const dates = christmasWeek.slice(0, 4)
  assert.equal(
    squares('2026-12-24T12:00Z', '2026-12-24T11:00Z', dates, ['2026-12-24']),
    'none none none lit unknown unknown unknown',
  )
  assert.equal(
    squares('2026-12-24T12:00Z', '2026-12-24T11:00Z', dates),
    'none none none unknown unknown unknown unknown',
  )
})

test('a day missing from the data is unknown', () => {
  assert.equal(
    squares('2026-12-24T12:00Z', '2026-12-24T11:00Z', ['2026-12-21', '2026-12-23', '2026-12-24']),
    'none unknown none unknown unknown unknown unknown',
  )
})

test('missing data and data over 36 hours old give nothing', () => {
  assert.equal(weekSquares(null, new Date()), null)
  assert.equal(squares('2026-12-24T12:00:00Z', '2026-12-23T00:00:00Z', christmasWeek)?.split(' ').length, 7)
  assert.equal(squares('2026-12-24T12:00:01Z', '2026-12-23T00:00:00Z', christmasWeek), undefined)
})

test('the weeks around both clock changes have the right days', () => {
  // Clocks go back on Sunday 2026-10-25: the day ends at 23:00Z, not 22:00Z.
  const autumn = ['2026-10-19', '2026-10-20', '2026-10-21', '2026-10-22', '2026-10-23', '2026-10-24', '2026-10-25']
  assert.equal(
    squares('2026-10-25T22:30Z', '2026-10-25T22:15Z', autumn, ['2026-10-19', '2026-10-24']),
    'lit none none none none lit unknown',
  )
  assert.equal(
    squares('2026-10-25T23:30Z', '2026-10-25T23:15Z', [...autumn, '2026-10-26'], ['2026-10-25', '2026-10-26']),
    'lit unknown unknown unknown unknown unknown unknown',
  )

  // Clocks go forward on Sunday 2026-03-29: the day ends at 22:00Z, not 23:00Z.
  const spring = ['2026-03-23', '2026-03-24', '2026-03-25', '2026-03-26', '2026-03-27', '2026-03-28', '2026-03-29']
  assert.equal(
    squares('2026-03-29T21:30Z', '2026-03-29T21:15Z', spring, ['2026-03-23', '2026-03-28']),
    'lit none none none none lit unknown',
  )
  assert.equal(
    squares('2026-03-29T22:30Z', '2026-03-29T22:15Z', [...spring, '2026-03-30'], ['2026-03-29', '2026-03-30']),
    'lit unknown unknown unknown unknown unknown unknown',
  )
})

test('the week follows Berlin when Berlin is already on the next day', () => {
  // 23:30Z on Sunday 20 December is 00:30 on Monday in Berlin.
  assert.equal(
    squares('2026-12-20T23:30Z', '2026-12-20T23:15Z', ['2026-12-20', '2026-12-21'], ['2026-12-21']),
    'lit unknown unknown unknown unknown unknown unknown',
  )
})
