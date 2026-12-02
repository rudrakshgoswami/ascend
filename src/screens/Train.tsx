import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { DAYS, KIT, TRAINING_RULES } from '../data/workouts.ts'
import { EXERCISE_BY_ID } from '../data/exercises.ts'
import { Card, Eyebrow, Note, PageTitle, Screen, SectionHeading } from '../components/ui.tsx'

const WEEK = [
  { short: 'M', weekday: 1 },
  { short: 'T', weekday: 2 },
  { short: 'W', weekday: 3 },
  { short: 'T', weekday: 4 },
  { short: 'F', weekday: 5 },
  { short: 'S', weekday: 6 },
  { short: 'S', weekday: 0 },
]

export default function Train() {
  const today = new Date().getDay()

  return (
    <Screen>
      <PageTitle kicker="Home training" title="The Split" />

      <Card className="mb-7 p-5">
        <Eyebrow className="mb-3.5">Four days a week</Eyebrow>
        <div className="flex justify-between gap-1.5">
          {WEEK.map((d, i) => {
            const day = DAYS.find((x) => x.weekday === d.weekday)
            const isToday = d.weekday === today
            return (
              <div key={i} className="flex flex-1 flex-col items-center gap-2">
                <span className={`text-[10px] font-semibold uppercase ${isToday ? 'text-gold' : 'text-faint'}`}>
                  {d.short}
                </span>
                <span
                  className={[
                    'grid h-9 w-full place-items-center rounded-lg border text-[10px] font-semibold',
                    day
                      ? isToday
                        ? 'border-gold/50 bg-gold/15 text-gold'
                        : 'border-gold/20 bg-gold/[0.05] text-gold/70'
                      : 'border-line bg-white/[0.015] text-faint',
                  ].join(' ')}
                >
                  {day ? day.index : '—'}
                </span>
              </div>
            )
          })}
        </div>
        <div className="mt-4 border-t border-line pt-3 text-[11.5px] text-faint">
          Train at 7:15 AM before work — evenings get eaten by your study hours. Wednesday, Saturday and Sunday are
          rest.
        </div>
      </Card>

      <SectionHeading title="Sessions" aside="Tap to start" />
      <div className="mb-8 space-y-3">
        {DAYS.map((d) => (
          <Card key={d.id} className="overflow-hidden">
            <Link to={`/train/${d.id}`} className="block p-5">
              <div className="flex items-start gap-4">
                <span className="mt-0.5 font-display text-[22px] leading-none tnum text-gold/70">
                  {String(d.index).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-[18px] leading-tight text-cream">{d.name}</span>
                    <span className="shrink-0 text-[10.5px] uppercase tracking-[0.12em] text-faint">
                      {d.weekdayLabel}
                    </span>
                  </div>
                  <div className="mt-1 text-[11.5px] text-faint">{d.focus}</div>
                  <div className="mt-3 text-[12px] leading-relaxed text-muted">
                    {d.block.map((b) => EXERCISE_BY_ID[b.exerciseId]?.name).filter(Boolean).join(' · ')}
                  </div>
                </div>
                <ChevronRight size={16} className="mt-1 shrink-0 text-faint" />
              </div>
            </Link>
          </Card>
        ))}
      </div>

      <SectionHeading title="Kit" aside="One-time, ~₹2,000" />
      <div className="mb-8 space-y-3">
        {KIT.map((k) => (
          <Card key={k.name} className="p-4">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-display text-[15.5px] text-cream">{k.name}</span>
              <span className="shrink-0 text-[11.5px] tnum text-gold">{k.cost}</span>
            </div>
            <div className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{k.note}</div>
          </Card>
        ))}
      </div>

      <SectionHeading title="How to train" />
      <div className="space-y-3">
        {TRAINING_RULES.map((r) => (
          <div key={r.title}>
            <div className="mb-1.5 font-display text-[14.5px] text-cream">{r.title}</div>
            <Note>{r.body}</Note>
          </div>
        ))}
      </div>
    </Screen>
  )
}
