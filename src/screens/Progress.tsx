import { useRef, useState } from 'react'
import { Download, Plus, Trash2, Upload } from 'lucide-react'
import {
  adherence,
  dateKey,
  exportState,
  importState,
  logWeight,
  removeWeight,
  resetAll,
  useStore,
} from '../lib/store.ts'
import { MEALS } from '../data/diet.ts'
import { Card, Eyebrow, Note, PageTitle, Screen, SectionHeading, Stat } from '../components/ui.tsx'

const SHORT_DATE = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short' })

function Chart({ points, goal }: { points: { date: string; kg: number }[]; goal: number }) {
  const W = 320
  const H = 128
  const PAD = 6

  if (points.length < 2) {
    return (
      <div className="grid h-[128px] place-items-center text-[12px] text-faint">
        Log two Sundays and the trend line appears here.
      </div>
    )
  }

  const values = points.map((p) => p.kg)
  const lo = Math.min(...values, goal) - 1
  const hi = Math.max(...values, goal) + 1
  const span = hi - lo || 1

  const x = (i: number) => PAD + (i / (points.length - 1)) * (W - PAD * 2)
  const y = (kg: number) => H - PAD - ((kg - lo) / span) * (H - PAD * 2)

  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.kg).toFixed(1)}`).join(' ')
  const area = `${line} L${x(points.length - 1).toFixed(1)},${H - PAD} L${x(0).toFixed(1)},${H - PAD} Z`

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Body weight trend">
      <defs>
        <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D4AF6A" stopOpacity="0.22" />
          <stop offset="1" stopColor="#D4AF6A" stopOpacity="0" />
        </linearGradient>
      </defs>

      <line
        x1={PAD}
        x2={W - PAD}
        y1={y(goal)}
        y2={y(goal)}
        stroke="#D4AF6A"
        strokeOpacity="0.3"
        strokeWidth="1"
        strokeDasharray="3 4"
      />

      <path d={area} fill="url(#fill)" />
      <path d={line} fill="none" stroke="#D4AF6A" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />

      {points.map((p, i) => (
        <circle key={p.date} cx={x(i)} cy={y(p.kg)} r="2.4" fill="#0B0B0D" stroke="#EBD3A0" strokeWidth="1.4" />
      ))}
    </svg>
  )
}

export default function Progress() {
  const store = useStore()
  const [entry, setEntry] = useState('')
  const [backupNote, setBackupNote] = useState<string | null>(null)
  const filePicker = useRef<HTMLInputElement>(null)

  const points = Object.entries(store.weights)
    .map(([date, kg]) => ({ date, kg }))
    .sort((a, b) => a.date.localeCompare(b.date))

  const latest = points.at(-1)
  const current = latest?.kg ?? store.startWeight
  const gained = current - store.startWeight
  const toGoal = store.goalWeight - current

  // Weekly rate across the logged span — a single week is too noisy to judge on.
  let rate: number | null = null
  if (points.length >= 2) {
    const first = points[0]
    const last = points.at(-1)!
    const days = (new Date(last.date).getTime() - new Date(first.date).getTime()) / 86_400_000
    if (days >= 7) rate = ((last.kg - first.kg) / days) * 7
  }

  const meals = adherence(store.mealsDone, MEALS)

  let verdict = 'Log your weight each Sunday morning, before eating. Two entries and this starts telling you something.'
  let tone: 'muted' | 'gold' = 'muted'
  if (rate !== null) {
    if (rate < 0.1) {
      // A stall means the plan is too small OR it is not being eaten, and the two call for
      // opposite responses. The ticks decide it; without them this would be a coin flip.
      const flat = `You are gaining ${rate.toFixed(2)} kg a week — effectively flat.`
      if (!meals) {
        verdict = `${flat} Tick your meals off for a fortnight before changing anything — a stall means either the plan is too small or it is not going down, and there is no way to tell yet.`
      } else if (meals.criticalPct < 80) {
        verdict = `${flat} Do not add food: over the last ${meals.daysCounted} days you ate only ${meals.criticalPct}% of the three snacks that carry the entire surplus. The plan is not what is failing. Fix 5:30 PM.`
      } else {
        verdict = `${flat} You are hitting ${meals.criticalPct}% of the three snacks, so the plan itself is too small — add 100 ml milk and 1 tbsp of peanuts to the daily total and check again in two weeks.`
      }
      tone = 'gold'
    } else if (rate > 0.55) {
      verdict = `You are gaining ${rate.toFixed(2)} kg a week. Past 0.5 the extra is mostly fat — drop the 7:00 AM banana first.`
      tone = 'gold'
    } else {
      verdict = `You are gaining ${rate.toFixed(2)} kg a week. That is exactly the window you want. Change nothing.`
    }
  }

  async function backup() {
    const name = `ascend-backup-${dateKey()}.json`
    const file = new File([exportState()], name, { type: 'application/json' })

    // Share sheet first: a file sitting in this phone's Downloads is not much of a backup.
    if (navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file] })
        return
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return
        // Sharing is unavailable for some other reason — fall through to a plain download.
      }
    }

    // In the document and revoked late: a detached anchor, or a URL revoked in the same
    // tick as the click, silently cancels the download in some browsers.
    const url = URL.createObjectURL(file)
    const a = document.createElement('a')
    a.href = url
    a.download = name
    a.style.display = 'none'
    document.body.append(a)
    a.click()
    setTimeout(() => {
      a.remove()
      URL.revokeObjectURL(url)
    }, 10_000)
    setBackupNote(`Saved ${name} to your downloads.`)
  }

  async function restore(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = '' // so picking the same file again still fires a change
    if (!file) return
    if (!confirm('Restoring replaces every meal, set and weigh-in currently on this phone. Continue?')) return
    try {
      importState(await file.text())
      setBackupNote('Restored.')
    } catch (err) {
      setBackupNote(err instanceof Error ? err.message : 'Could not read that file.')
    }
  }

  function add() {
    const kg = Number.parseFloat(entry.replace(',', '.'))
    if (!Number.isFinite(kg) || kg < 25 || kg > 150) return
    logWeight(dateKey(), kg)
    setEntry('')
  }

  const pct = Math.max(0, Math.min(1, gained / (store.goalWeight - store.startWeight)))

  return (
    <Screen>
      <PageTitle kicker="Body weight" title="Progress" />

      <Card className="mb-7 p-5">
        <div className="flex justify-between gap-3">
          <Stat value={current.toFixed(1)} unit="kg" label="Now" accent />
          <Stat value={`${gained >= 0 ? '+' : ''}${gained.toFixed(1)}`} unit="kg" label="Gained" />
          <Stat value={toGoal.toFixed(1)} unit="kg" label="To go" />
        </div>

        <div className="mt-5 h-[3px] overflow-hidden rounded-full bg-white/[0.07]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-gold-bright to-gold-dim transition-[width] duration-700"
            style={{ width: `${pct * 100}%` }}
          />
        </div>
        <div className="mt-2.5 flex justify-between text-[10.5px] tnum text-faint">
          <span>{store.startWeight} kg start</span>
          <span>{store.goalWeight} kg goal</span>
        </div>
      </Card>

      <SectionHeading title="Trend" aside="Dashed line is the goal" />
      <Card className="mb-3 px-3 py-4">
        <Chart points={points} goal={store.goalWeight} />
      </Card>
      {meals ? (
        <Card className="mb-3 p-4">
          <div className="flex items-baseline justify-between gap-3">
            <Eyebrow>Eaten · last {meals.daysCounted} days</Eyebrow>
            <span className="font-display text-[17px] tnum text-cream">{meals.pct}%</span>
          </div>
          <div className="mt-3 h-[3px] overflow-hidden rounded-full bg-white/[0.07]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-gold-bright to-gold-dim transition-[width] duration-700"
              style={{ width: `${meals.pct}%` }}
            />
          </div>
          <div className="mt-2.5 flex justify-between gap-3 text-[11.5px] text-faint">
            <span>The three snacks that carry the surplus</span>
            <span className={`tnum ${meals.criticalPct >= 80 ? 'text-good' : 'text-warn'}`}>
              {meals.criticalPct}%
            </span>
          </div>
        </Card>
      ) : null}

      <div className="mb-8">
        <Note tone={tone}>{verdict}</Note>
      </div>

      <SectionHeading title="Log a weigh-in" aside="Sunday, before eating" />
      <Card className="mb-8 p-4">
        <div className="flex items-center gap-3">
          <input
            value={entry}
            onChange={(e) => setEntry(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && add()}
            inputMode="decimal"
            placeholder="45.0"
            className="min-w-0 flex-1 bg-transparent font-display text-[26px] tnum text-cream outline-none placeholder:text-faint/50"
          />
          <span className="text-[12px] text-faint">kg</span>
          <button
            onClick={add}
            className="grid size-11 shrink-0 place-items-center rounded-xl border border-gold/35 bg-gold/[0.08] text-gold active:scale-95 transition-transform"
            aria-label="Save weigh-in"
          >
            <Plus size={18} />
          </button>
        </div>
        <div className="mt-3 border-t border-line pt-2.5 text-[11.5px] text-faint">
          Same time, same clothes, before eating or drinking. Saving twice on one day replaces that day's entry.
        </div>
      </Card>

      {points.length > 0 ? (
        <>
          <SectionHeading title="History" aside={`${points.length} ${points.length === 1 ? 'entry' : 'entries'}`} />
          <Card className="mb-8 p-4">
            <ul>
              {[...points].reverse().map((p, i, arr) => {
                const prev = arr[i + 1]
                const delta = prev ? p.kg - prev.kg : null
                return (
                  <li
                    key={p.date}
                    className="flex items-center justify-between gap-3 border-b border-line py-2.5 last:border-0 last:pb-0 first:pt-0"
                  >
                    <span className="text-[12.5px] text-muted">{SHORT_DATE.format(new Date(p.date))}</span>
                    <div className="flex items-center gap-3">
                      {delta !== null ? (
                        <span className={`text-[11px] tnum ${delta > 0 ? 'text-good' : delta < 0 ? 'text-warn' : 'text-faint'}`}>
                          {delta > 0 ? '+' : ''}
                          {delta.toFixed(1)}
                        </span>
                      ) : null}
                      <span className="font-display text-[16px] tnum text-cream">{p.kg.toFixed(1)}</span>
                      <button
                        onClick={() => removeWeight(p.date)}
                        className="grid size-7 place-items-center rounded-lg text-faint active:text-warn"
                        aria-label={`Delete entry for ${p.date}`}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </li>
                )
              })}
            </ul>
          </Card>
        </>
      ) : null}

      <SectionHeading title="The honest timeline" />
      <div className="space-y-3">
        <Note>
          45 to 55 kg takes about a year. The first three months will feel like nothing is happening; months six to
          twelve are when people start asking. There is no faster version of this that is not a lie.
        </Note>
        <Note>
          If the scale stalls for three weeks while the food is genuinely going down, it is sleep, not the plan. You are
          on about seven hours — that is the floor.
        </Note>
      </div>

      <SectionHeading title="Backup" aside="Nothing syncs" />
      <Card className="mb-8 p-4">
        <div className="flex gap-3">
          <button
            onClick={backup}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gold/35 bg-gold/[0.08] py-3 text-[12.5px] text-gold active:scale-[0.98] transition-transform"
          >
            <Download size={15} /> Export
          </button>
          <button
            onClick={() => filePicker.current?.click()}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-line bg-surface-2 py-3 text-[12.5px] text-cream active:scale-[0.98] transition-transform"
          >
            <Upload size={15} /> Restore
          </button>
        </div>
        <input
          ref={filePicker}
          type="file"
          accept="application/json,.json"
          onChange={restore}
          className="hidden"
          aria-hidden="true"
        />
        <div className="mt-3 border-t border-line pt-2.5 text-[11.5px] text-faint">
          {backupNote ??
            "Export hands the file to your share sheet — put it in Drive or WhatsApp. Clearing Chrome's data erases everything here, and that file is the only way back."}
        </div>
      </Card>

      <div className="mt-10 text-center">
        <button
          onClick={() => {
            if (confirm('Erase all logged meals, sets and weigh-ins? This cannot be undone.')) resetAll()
          }}
          className="text-[11px] uppercase tracking-[0.14em] text-faint/70 active:text-warn"
        >
          Reset all data
        </button>
        <Eyebrow className="mt-3 text-faint/50">Everything is stored on this phone only</Eyebrow>
      </div>
    </Screen>
  )
}
