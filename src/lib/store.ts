import { useSyncExternalStore } from 'react'

export type State = {
  /** date key -> slot ids eaten */
  mealsDone: Record<string, string[]>
  /** date key -> exercise id -> number of sets completed */
  setsDone: Record<string, Record<string, number>>
  /** date key -> body weight in kg */
  weights: Record<string, number>
  /** exercise id -> what you used last time, e.g. "7.5 kg" or "feet on bed + bag" */
  loads: Record<string, string>
  startWeight: number
  goalWeight: number
}

// Named before the app was called Ascend, and deliberately left alone: the origin did not
// change with the rename, so every meal, set and weigh-in already on the phone still loads.
const KEY = 'aesthetic.v1'

const EMPTY: State = {
  mealsDone: {},
  setsDone: {},
  weights: {},
  loads: {},
  startWeight: 45,
  goalWeight: 58,
}

function read(): State {
  if (typeof localStorage === 'undefined') return EMPTY
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return EMPTY
    // Merge over EMPTY so a state saved by an older version never reads back undefined.
    return { ...EMPTY, ...(JSON.parse(raw) as Partial<State>) }
  } catch {
    return EMPTY
  }
}

let state: State = read()
const listeners = new Set<() => void>()

function subscribe(fn: () => void) {
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}

/** Returns the same object until setState replaces it, which is what useSyncExternalStore requires. */
function snapshot() {
  return state
}

export function setState(update: (s: State) => State) {
  state = update(state)
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // Private browsing or a full quota — the app still works for this session.
  }
  listeners.forEach((l) => l())
}

export function useStore(): State {
  return useSyncExternalStore(subscribe, snapshot, snapshot)
}

export function dateKey(d: Date = new Date()): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function toggleMeal(date: string, slotId: string) {
  setState((s) => {
    const done = s.mealsDone[date] ?? []
    const next = done.includes(slotId) ? done.filter((x) => x !== slotId) : [...done, slotId]
    return { ...s, mealsDone: { ...s.mealsDone, [date]: next } }
  })
}

/** Cycles 0 → 1 → … → total → 0 so one tap advances and a long run can be cleared. */
export function bumpSet(date: string, exerciseId: string, total: number) {
  setState((s) => {
    const day = s.setsDone[date] ?? {}
    const current = day[exerciseId] ?? 0
    const next = current >= total ? 0 : current + 1
    return { ...s, setsDone: { ...s.setsDone, [date]: { ...day, [exerciseId]: next } } }
  })
}

export function setLoad(exerciseId: string, value: string) {
  setState((s) => ({ ...s, loads: { ...s.loads, [exerciseId]: value } }))
}

export function logWeight(date: string, kg: number) {
  setState((s) => ({ ...s, weights: { ...s.weights, [date]: kg } }))
}

export function removeWeight(date: string) {
  setState((s) => {
    const next = { ...s.weights }
    delete next[date]
    return { ...s, weights: next }
  })
}

export function setGoals(startWeight: number, goalWeight: number) {
  setState((s) => ({ ...s, startWeight, goalWeight }))
}

export function resetAll() {
  setState(() => ({ ...EMPTY }))
}

/** The whole log as the body of a backup file. */
export function exportState(): string {
  return JSON.stringify({ app: 'ascend', version: 1, exportedAt: new Date().toISOString(), state }, null, 2)
}

const isRecord = (v: unknown) => !!v && typeof v === 'object' && !Array.isArray(v)
const isNum = (v: unknown) => typeof v === 'number' && Number.isFinite(v)
const everyValue = (v: unknown, ok: (x: unknown) => boolean) =>
  isRecord(v) && Object.values(v as Record<string, unknown>).every(ok)

/**
 * Replaces everything with a backup file's contents, rejecting anything that is not
 * one of ours — a wrong shape saved here would crash the app on every launch, not once.
 */
export function importState(json: string): void {
  let file: { app?: unknown; state?: unknown }
  try {
    file = JSON.parse(json) as { app?: unknown; state?: unknown }
  } catch {
    throw new Error('Not an Ascend backup file.') // never show the user a raw parser message
  }
  // 'aesthetic' is what this app was called before, so files exported then still restore.
  const ours = file.app === 'ascend' || file.app === 'aesthetic'
  if (!ours || !isRecord(file.state)) throw new Error('Not an Ascend backup file.')

  const next: State = { ...EMPTY, ...(file.state as Partial<State>) }
  const ok =
    everyValue(next.mealsDone, (v) => Array.isArray(v) && v.every((x) => typeof x === 'string')) &&
    everyValue(next.setsDone, (v) => everyValue(v, isNum)) &&
    everyValue(next.weights, isNum) &&
    everyValue(next.loads, (v) => typeof v === 'string') &&
    isNum(next.startWeight) &&
    isNum(next.goalWeight)
  if (!ok) throw new Error('That backup file is damaged.')

  setState(() => next)
}

export type Adherence = {
  /** Share of every meal slot ticked, 0-100. */
  pct: number
  /** Share of the slots marked critical — the snacks the whole surplus rides on. */
  criticalPct: number
  daysCounted: number
}

/**
 * How much of the plan was actually eaten over the days before today. Today is left out:
 * a day still in progress always looks like missed meals. Null until a week of history
 * exists, because the scale's verdict leans on this and a guess is worse than silence.
 */
export function adherence(
  mealsDone: State['mealsDone'],
  slots: { id: string; critical?: boolean }[],
  today: Date = new Date(),
  days = 14,
): Adherence | null {
  const ids = slots.map((s) => s.id)
  const criticalIds = slots.filter((s) => s.critical).map((s) => s.id)

  // Days before the first one he ever ticked are not misses, they are days he had no app.
  const firstLogged = Object.keys(mealsDone)
    .filter((d) => (mealsDone[d]?.length ?? 0) > 0)
    .sort()[0]
  if (!firstLogged) return null

  let ticked = 0
  let possible = 0
  let criticalTicked = 0
  let criticalPossible = 0
  let daysCounted = 0

  for (let back = 1; back <= days; back++) {
    const d = new Date(today)
    d.setDate(d.getDate() - back)
    const key = dateKey(d)
    if (key < firstLogged) continue

    const done = mealsDone[key] ?? []
    daysCounted++
    possible += ids.length
    criticalPossible += criticalIds.length
    ticked += ids.filter((id) => done.includes(id)).length
    criticalTicked += criticalIds.filter((id) => done.includes(id)).length
  }

  if (daysCounted < 7 || possible === 0) return null

  return {
    pct: Math.round((ticked / possible) * 100),
    criticalPct: criticalPossible === 0 ? 0 : Math.round((criticalTicked / criticalPossible) * 100),
    daysCounted,
  }
}
