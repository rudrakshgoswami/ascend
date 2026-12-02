import { Link } from 'react-router-dom'
import { Check, ChevronRight, Dumbbell, Moon } from 'lucide-react'
import { DAILY_TARGET, SLOTS } from '../data/diet.ts'
import { dayForWeekday } from '../data/workouts.ts'
import { dateKey, toggleMeal, useStore } from '../lib/store.ts'
import { Card, Eyebrow, Note, PageTitle, Pill, Ring, Screen, SectionHeading } from '../components/ui.tsx'

const LONG_DATE = new Intl.DateTimeFormat('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })

export default function Today() {
  const store = useStore()
  const now = new Date()
  const key = dateKey(now)
  const done = store.mealsDone[key] ?? []
  const workout = dayForWeekday(now.getDay())

  const meals = SLOTS.filter((s) => s.kind === 'meal')
  const eaten = meals.filter((m) => done.includes(m.id))
  const kcal = eaten.reduce((n, m) => n + (m.kcal ?? 0), 0)
  const protein = eaten.reduce((n, m) => n + (m.protein ?? 0), 0)

  const minutesNow = now.getHours() * 60 + now.getMinutes()
  const nextSlot = SLOTS.find((s) => s.kind === 'meal' && s.minutes > minutesNow && !done.includes(s.id))

  return (
    <Screen>
      <PageTitle kicker={LONG_DATE.format(now)} title="Today" />

      <Card className="mb-7 p-5">
        <div className="flex items-center gap-5">
          <Ring value={kcal / DAILY_TARGET.kcal} size={76} stroke={4}>
            <div className="text-center">
              <div className="font-display text-[19px] leading-none tnum text-cream">
                {Math.round((kcal / DAILY_TARGET.kcal) * 100)}
              </div>
              <div className="text-[8px] uppercase tracking-[0.14em] text-faint">percent</div>
            </div>
          </Ring>

          <div className="flex-1">
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-[29px] leading-none tnum text-cream">{kcal.toLocaleString('en-IN')}</span>
              <span className="text-[12px] text-faint">/ {DAILY_TARGET.kcal.toLocaleString('en-IN')} kcal</span>
            </div>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="font-display text-[18px] leading-none tnum text-gold">{protein}</span>
              <span className="text-[11px] text-faint">/ {DAILY_TARGET.protein} g protein</span>
            </div>
          </div>
        </div>

        <div className="mt-4 border-t border-line pt-3 text-[11.5px] text-faint">
          Maintenance is about {DAILY_TARGET.maintenance.toLocaleString('en-IN')} kcal. Everything above it is the
          surplus you grow on.
        </div>
      </Card>

      <SectionHeading title="Training" aside={workout ? workout.weekdayLabel : 'Recovery'} />
      {workout ? (
        <Card onClick={undefined} className="mb-7 overflow-hidden">
          <Link to={`/train/${workout.id}`} className="flex items-center gap-4 p-5">
            <div className="grid size-11 shrink-0 place-items-center rounded-xl border border-gold/25 bg-gold/[0.07] text-gold">
              <Dumbbell size={19} strokeWidth={1.7} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-display text-[17px] leading-tight text-cream">Day {workout.index} — {workout.name}</div>
              <div className="mt-1 truncate text-[11.5px] text-faint">{workout.focus}</div>
            </div>
            <ChevronRight size={17} className="shrink-0 text-faint" />
          </Link>
        </Card>
      ) : (
        <Card className="mb-7 p-5">
          <div className="flex items-center gap-4">
            <div className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-white/[0.03] text-muted">
              <Moon size={18} strokeWidth={1.6} />
            </div>
            <div>
              <div className="font-display text-[17px] leading-tight text-cream">Rest day</div>
              <div className="mt-1 text-[11.5px] text-faint">Eat the same. Recovery is when you grow.</div>
            </div>
          </div>
        </Card>
      )}

      <SectionHeading title="The day" aside={`${eaten.length} of ${meals.length} done`} />

      <ol className="space-y-2.5">
        {SLOTS.map((slot) => {
          const isDone = done.includes(slot.id)
          const isNext = nextSlot?.id === slot.id

          if (slot.kind !== 'meal') {
            return (
              <li key={slot.id} className="flex items-center gap-3 py-1.5 pl-1">
                <span className="w-[62px] shrink-0 text-[11px] tnum text-faint">{slot.time}</span>
                <span className="size-1.5 shrink-0 rounded-full bg-white/15" />
                <span className="text-[12.5px] text-muted">{slot.title}</span>
              </li>
            )
          }

          return (
            <li key={slot.id}>
              <Card
                onClick={() => toggleMeal(key, slot.id)}
                className={isNext && !isDone ? 'border-gold/25 bg-gold/[0.035] p-4' : 'p-4'}
              >
                <div className="flex items-start gap-3.5">
                  <span
                    className={[
                      'mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border transition-colors duration-200',
                      isDone ? 'border-gold bg-gold text-ink' : 'border-line-strong text-transparent',
                    ].join(' ')}
                  >
                    <Check size={13} strokeWidth={3} />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[11px] tnum text-faint">{slot.time}</span>
                      <span className="shrink-0 text-[11px] tnum text-faint">
                        {slot.kcal} kcal · {slot.protein} g
                      </span>
                    </div>

                    <div
                      className={[
                        'mt-1 font-display text-[16px] leading-tight',
                        isDone ? 'text-faint line-through decoration-faint/50' : 'text-cream',
                      ].join(' ')}
                    >
                      {slot.title}
                    </div>

                    {slot.items ? (
                      <div className="mt-1.5 text-[12px] leading-relaxed text-muted">
                        {slot.items.map((i) => i.name).join(' · ')}
                      </div>
                    ) : null}

                    {slot.critical ? (
                      <div className="mt-2.5">
                        <Pill tone="gold">Carries the surplus</Pill>
                      </div>
                    ) : null}
                  </div>
                </div>
              </Card>
            </li>
          )
        })}
      </ol>

      <div className="mt-7">
        <Eyebrow className="mb-2.5">If you only remember one thing</Eyebrow>
        <Note tone="gold">
          The 11:30, 5:30 and 7:45 snacks are the entire surplus. Home food alone keeps you at 45 kg. Pre-fill the
          dabbas the night before — you will skip them otherwise.
        </Note>
      </div>
    </Screen>
  )
}
