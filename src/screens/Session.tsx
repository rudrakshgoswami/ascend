import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react'
import { DAY_BY_ID } from '../data/workouts.ts'
import { EXERCISE_BY_ID } from '../data/exercises.ts'
import { bumpSet, dateKey, setLoad, useStore } from '../lib/store.ts'
import { Card, Eyebrow, Note } from '../components/ui.tsx'

function RestTimer() {
  const [left, setLeft] = useState(0)
  const [running, setRunning] = useState(false)
  const deadline = useRef(0)

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000))
      setLeft(remaining)
      if (remaining === 0) {
        setRunning(false)
        // A short buzz is enough — no audio file to ship, no permission to ask for.
        navigator.vibrate?.([120, 60, 120])
      }
    }, 200)
    return () => clearInterval(id)
  }, [running])

  function start(seconds: number) {
    deadline.current = Date.now() + seconds * 1000
    setLeft(seconds)
    setRunning(true)
  }

  const mm = Math.floor(left / 60)
  const ss = String(left % 60).padStart(2, '0')

  return (
    <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-ink/94 backdrop-blur-xl">
      <div className="safe-bottom mx-auto flex max-w-lg items-center gap-3 px-5 pt-3">
        <div className="flex-1">
          <Eyebrow>Rest</Eyebrow>
          <div className={`font-display text-[26px] leading-none tnum ${left > 0 ? 'text-gold' : 'text-faint'}`}>
            {mm}:{ss}
          </div>
        </div>

        <button
          onClick={() => start(60)}
          className="rounded-xl border border-line px-3.5 py-2.5 text-[12px] font-semibold tnum text-muted active:scale-95 transition-transform"
        >
          60s
        </button>
        <button
          onClick={() => start(90)}
          className="rounded-xl border border-line px-3.5 py-2.5 text-[12px] font-semibold tnum text-muted active:scale-95 transition-transform"
        >
          90s
        </button>
        <button
          onClick={() => {
            if (running) return setRunning(false)
            if (left > 0) {
              deadline.current = Date.now() + left * 1000
              return setRunning(true)
            }
            start(90)
          }}
          className="grid size-11 place-items-center rounded-xl border border-gold/35 bg-gold/[0.08] text-gold active:scale-95 transition-transform"
          aria-label={running ? 'Pause rest timer' : 'Start rest timer'}
        >
          {running ? <Pause size={16} /> : <Play size={16} />}
        </button>
      </div>
    </div>
  )
}

export default function Session() {
  const { dayId } = useParams()
  const store = useStore()
  const key = dateKey()
  const day = dayId ? DAY_BY_ID[dayId] : undefined

  if (!day) {
    return (
      <div className="px-5 py-10">
        <Link to="/train" className="text-[13px] text-gold">
          ← Back to the split
        </Link>
      </div>
    )
  }

  const progress = store.setsDone[key] ?? {}
  const totalSets = day.block.reduce((n, b) => n + b.sets, 0)
  const doneSets = day.block.reduce((n, b) => n + Math.min(progress[b.exerciseId] ?? 0, b.sets), 0)

  return (
    <div className="animate-rise px-5 pb-36 pt-2">
      <header className="pb-5 pt-3">
        <Link to="/train" className="-ml-1 inline-flex items-center gap-1 text-[12px] text-faint active:text-gold">
          <ChevronLeft size={15} />
          The split
        </Link>

        <div className="mt-4 flex items-end justify-between gap-4">
          <div>
            <Eyebrow>Day {day.index} · {day.weekdayLabel}</Eyebrow>
            <h1 className="mt-2 font-display text-[30px] font-normal leading-[1.08] tracking-tight text-cream">
              {day.name}
            </h1>
            <div className="mt-1.5 text-[11.5px] text-faint">{day.focus}</div>
          </div>
          <div className="shrink-0 text-right">
            <div className="font-display text-[24px] leading-none tnum text-gold">
              {doneSets}
              <span className="text-[13px] text-faint">/{totalSets}</span>
            </div>
            <Eyebrow className="mt-1.5">Sets</Eyebrow>
          </div>
        </div>

        <div className="mt-4 h-[3px] overflow-hidden rounded-full bg-white/[0.07]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-gold-bright to-gold-dim transition-[width] duration-500"
            style={{ width: `${totalSets ? (doneSets / totalSets) * 100 : 0}%` }}
          />
        </div>
      </header>

      <div className="space-y-3">
        {day.block.map((b) => {
          const ex = EXERCISE_BY_ID[b.exerciseId]
          if (!ex) return null
          const count = Math.min(progress[b.exerciseId] ?? 0, b.sets)
          const complete = count >= b.sets

          return (
            <Card key={`${day.id}-${b.exerciseId}`} className="p-4">
              <div className="flex items-start gap-3">
                <div className="min-w-0 flex-1">
                  <div className={`font-display text-[16.5px] leading-tight ${complete ? 'text-gold' : 'text-cream'}`}>
                    {ex.name}
                  </div>
                  <div className="mt-1 text-[11px] text-faint">{ex.target}</div>
                </div>
                <Link
                  to={`/exercise/${ex.id}`}
                  className="-mr-1 -mt-1 flex shrink-0 items-center gap-0.5 rounded-lg px-2 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-gold/80 active:bg-white/5"
                >
                  Form
                  <ChevronRight size={13} />
                </Link>
              </div>

              <div className="mt-3.5 flex items-center justify-between gap-3">
                <span className="text-[12.5px] tnum text-muted">
                  {b.sets} × {b.reps}
                  {b.perSide ? <span className="text-faint"> each side</span> : null}
                </span>

                <button
                  onClick={() => bumpSet(key, b.exerciseId, b.sets)}
                  className="flex items-center gap-1.5 rounded-lg py-1 pl-2 active:scale-95 transition-transform"
                  aria-label={`Log a set of ${ex.name}`}
                >
                  {Array.from({ length: b.sets }, (_, i) => (
                    <span
                      key={i}
                      className={[
                        'size-[15px] rounded-full border transition-colors duration-200',
                        i < count ? 'border-gold bg-gold' : 'border-line-strong',
                      ].join(' ')}
                    />
                  ))}
                </button>
              </div>

              <div className="mt-3 flex items-center gap-2 border-t border-line pt-3">
                <label className="text-[10px] font-semibold uppercase tracking-[0.14em] text-faint">Load</label>
                <input
                  value={store.loads[b.exerciseId] ?? ''}
                  onChange={(e) => setLoad(b.exerciseId, e.target.value)}
                  placeholder="e.g. 7.5 kg · feet on bed · +bag"
                  className="min-w-0 flex-1 bg-transparent text-[12.5px] text-cream outline-none placeholder:text-faint/60"
                />
              </div>
            </Card>
          )
        })}
      </div>

      <div className="mt-6">
        <Note tone="gold">
          Write the load in every row before you leave. Next session the only question that matters is whether you beat
          what is written there.
        </Note>
      </div>

      <div className="mt-4 flex items-center gap-2 text-[11.5px] text-faint">
        <RotateCcw size={13} />
        Tapping past the last circle clears that exercise.
      </div>

      <RestTimer />
    </div>
  )
}
