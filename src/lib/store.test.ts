// Run with: npm test  (node's own runner, no test framework installed)
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { adherence, dateKey, exportState, importState, logWeight, useStore } from './store.ts'

void useStore // keeps the React import honest under node's type stripping

const good = exportState()

test('a round trip restores what was exported', () => {
  logWeight('2026-01-04', 46.2)
  const saved = exportState()
  importState(good)
  assert.equal(JSON.parse(exportState()).state.weights['2026-01-04'], undefined)
  importState(saved)
  assert.equal(JSON.parse(exportState()).state.weights['2026-01-04'], 46.2)
})

test('rejects files that are not ours, and damaged ones', () => {
  for (const bad of [
    '{"hello":true}',
    '{"app":"something-else","state":{}}',
    '{"app":"ascend"}',
    '{"app":"ascend","state":{"weights":{"2026-01-04":"46.2"}}}',
    '{"app":"ascend","state":{"weights":[]}}',
    '{"app":"ascend","state":{"mealsDone":{"2026-01-04":[1]}}}',
    '{"app":"ascend","state":{"setsDone":{"2026-01-04":{"pull-up":"3"}}}}',
    '{"app":"ascend","state":{"loads":{"pull-up":9}}}',
    '{"app":"ascend","state":{"goalWeight":null}}',
    'not json at all',
  ]) {
    assert.throws(() => importState(bad), `should have rejected ${bad}`)
  }
})

test('a backup from an older version keeps the defaults for keys it lacks', () => {
  importState('{"app":"ascend","state":{"weights":{"2026-01-04":46.2}}}')
  const s = JSON.parse(exportState()).state
  assert.equal(s.startWeight, 45)
  assert.deepEqual(s.loads, {})
})

test('a file exported while the app was still called Aesthetic still restores', () => {
  importState('{"app":"aesthetic","state":{"weights":{"2025-12-01":44.8}}}')
  assert.equal(JSON.parse(exportState()).state.weights['2025-12-01'], 44.8)
})

// --- adherence -------------------------------------------------------------

const MEAL_SLOTS = [
  { id: 'pre' },
  { id: 'breakfast' },
  { id: 'mid', critical: true },
  { id: 'lunch' },
  { id: 'snack1', critical: true },
  { id: 'snack2', critical: true },
  { id: 'dinner' },
]
const ALL = MEAL_SLOTS.map((s) => s.id)
const NON_CRITICAL = MEAL_SLOTS.filter((s) => !s.critical).map((s) => s.id)
const TODAY = new Date('2026-12-02T12:00:00')

/** Ticks `ids` on each of the `n` days before TODAY. */
function daysBack(n: number, ids: string[]) {
  const out: Record<string, string[]> = {}
  for (let back = 1; back <= n; back++) {
    const d = new Date(TODAY)
    d.setDate(d.getDate() - back)
    out[dateKey(d)] = ids
  }
  return out
}

test('adherence stays silent until a week of history exists', () => {
  assert.equal(adherence({}, MEAL_SLOTS, TODAY), null)
  assert.equal(adherence(daysBack(6, ALL), MEAL_SLOTS, TODAY), null)
  assert.notEqual(adherence(daysBack(7, ALL), MEAL_SLOTS, TODAY), null)
})

test('adherence scores every slot and the critical ones separately', () => {
  assert.deepEqual(adherence(daysBack(14, ALL), MEAL_SLOTS, TODAY), {
    pct: 100,
    criticalPct: 100,
    daysCounted: 14,
  })
  // Every ordinary meal, none of the three snacks: the overall number looks survivable
  // while the number that actually matters is zero. That gap is the whole point.
  assert.deepEqual(adherence(daysBack(14, NON_CRITICAL), MEAL_SLOTS, TODAY), {
    pct: 57,
    criticalPct: 0,
    daysCounted: 14,
  })
})

test('adherence ignores today, which is still in progress', () => {
  const log = { ...daysBack(7, ALL), [dateKey(TODAY)]: [] }
  assert.deepEqual(adherence(log, MEAL_SLOTS, TODAY), { pct: 100, criticalPct: 100, daysCounted: 7 })
})

test('adherence does not count days before you started as missed', () => {
  const started10DaysAgo = adherence(daysBack(10, ALL), MEAL_SLOTS, TODAY)
  assert.equal(started10DaysAgo?.daysCounted, 10)
  assert.equal(started10DaysAgo?.pct, 100)
})
