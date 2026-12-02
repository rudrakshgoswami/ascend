// Run with: npm test  (node's own runner, no test framework installed)
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { exportState, importState, logWeight, useStore } from './store.ts'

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
    '{"app":"aesthetic"}',
    '{"app":"aesthetic","state":{"weights":{"2026-01-04":"46.2"}}}',
    '{"app":"aesthetic","state":{"weights":[]}}',
    '{"app":"aesthetic","state":{"mealsDone":{"2026-01-04":[1]}}}',
    '{"app":"aesthetic","state":{"setsDone":{"2026-01-04":{"pull-up":"3"}}}}',
    '{"app":"aesthetic","state":{"loads":{"pull-up":9}}}',
    '{"app":"aesthetic","state":{"goalWeight":null}}',
    'not json at all',
  ]) {
    assert.throws(() => importState(bad), `should have rejected ${bad}`)
  }
})

test('a backup from an older version keeps the defaults for keys it lacks', () => {
  importState('{"app":"aesthetic","state":{"weights":{"2026-01-04":46.2}}}')
  const s = JSON.parse(exportState()).state
  assert.equal(s.startWeight, 45)
  assert.deepEqual(s.loads, {})
})
