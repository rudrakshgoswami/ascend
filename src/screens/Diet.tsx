import { useState } from 'react'
import { CalendarPlus } from 'lucide-react'
import { ALARM_SLOTS, BUDGET, DAILY_TARGET, DIET_RULES, FROM_HOME, MEALS, SHOPPING } from '../data/diet.ts'
import { Card, Eyebrow, Note, PageTitle, Pill, Screen, SectionHeading, Stat } from '../components/ui.tsx'
import { alarmsIcs } from '../lib/calendar.ts'
import { handOffFile } from '../lib/files.ts'

const rupee = (n: number) => `₹${n.toLocaleString('en-IN')}`

export default function Diet() {
  const [note, setNote] = useState<string | null>(null)

  async function addAlarms() {
    const file = new File([alarmsIcs(ALARM_SLOTS)], 'ascend-alarms.ics', { type: 'text/calendar' })
    if ((await handOffFile(file)) === 'downloaded') {
      setNote('Saved ascend-alarms.ics to your downloads. Import it at calendar.google.com → Settings → Import, and it syncs to your phone.')
    }
  }

  return (
    <Screen>
      <PageTitle kicker="Nutrition" title="The Diet" />

      <Card className="mb-7 p-5">
        <div className="flex justify-between gap-3">
          <Stat value={DAILY_TARGET.kcal.toLocaleString('en-IN')} unit="kcal" label="Per day" />
          <Stat value={DAILY_TARGET.protein} unit="g" label="Protein" accent />
          <Stat value={rupee(BUDGET.total)} label="Per month" />
        </div>
        <div className="mt-4 border-t border-line pt-3 text-[11.5px] leading-relaxed text-faint">
          Figures assume standard katori portions and home-set dahi, so treat them as ±10%. What matters is the
          direction of the scale, not the decimal.
        </div>
      </Card>

      <SectionHeading title="Every meal" aside={`${MEALS.length} slots`} />
      <div className="mb-8 space-y-3">
        {MEALS.map((m) => (
          <Card key={m.id} className="p-4">
            <div className="flex items-baseline justify-between gap-3">
              <div className="flex items-baseline gap-2.5">
                <span className="text-[11px] tnum text-gold">{m.time}</span>
                <Eyebrow>{m.label}</Eyebrow>
              </div>
              <span className="shrink-0 text-[11px] tnum text-faint">
                {m.kcal} kcal · {m.protein} g
              </span>
            </div>

            <div className="mt-2 font-display text-[17px] leading-tight text-cream">{m.title}</div>

            {m.items ? (
              <ul className="mt-3 space-y-1.5">
                {m.items.map((i) => (
                  <li key={i.name} className="flex gap-2.5 text-[12.5px] leading-snug">
                    <span className="mt-[7px] size-1 shrink-0 rounded-full bg-gold/60" />
                    <span>
                      <span className="text-cream/90">{i.name}</span>
                      {i.detail ? <span className="text-faint"> — {i.detail}</span> : null}
                    </span>
                  </li>
                ))}
              </ul>
            ) : null}

            {m.note ? (
              <div className="mt-3.5">
                <Note tone={m.critical ? 'gold' : 'muted'}>{m.note}</Note>
              </div>
            ) : null}
          </Card>
        ))}
      </div>

      <SectionHeading title="Alarms" aside="The app cannot nag you. A calendar can." />
      <Card className="mb-8 p-4">
        <button
          onClick={addAlarms}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-gold/35 bg-gold/[0.08] py-3 text-[12.5px] text-gold active:scale-[0.98] transition-transform"
        >
          <CalendarPlus size={15} /> Get the {ALARM_SLOTS.length} daily alarms
        </button>
        <div className="mt-3 border-t border-line pt-2.5 text-[11.5px] leading-relaxed text-faint">
          {note ??
            'Saves a calendar file. Open it with Google Calendar once and every slot repeats daily with a reminder five minutes before — including 5:30 and 7:45, which are the two you will otherwise miss at work.'}
        </div>
      </Card>

      <SectionHeading title="Monthly shopping" aside="Buy once, store it" />
      <Card className="mb-3 p-5">
        <ul className="space-y-3">
          {SHOPPING.map((i) => (
            <li key={i.name} className="flex items-baseline justify-between gap-3 border-b border-line pb-3 last:border-0 last:pb-0">
              <div className="min-w-0">
                <div className="text-[13.5px] text-cream">{i.name}</div>
                <div className="mt-0.5 text-[11.5px] text-faint">
                  {i.qty} · {i.per}
                </div>
              </div>
              <div className="shrink-0 font-display text-[16px] tnum text-cream">{rupee(i.cost)}</div>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-baseline justify-between border-t border-line-strong pt-3.5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Total</span>
          <span className="font-display text-[21px] tnum text-gold">{rupee(BUDGET.total)}</span>
        </div>
      </Card>

      <div className="mb-8">
        <Note>
          Eggs alone are {Math.round((630 / BUDGET.total) * 100)}% of the budget. That is the price of keeping three a
          day, and it is worth it — everything else was trimmed around them. Whey protein does not fit and never will:
          ground peanuts and chana give protein at a fraction of the cost.
        </Note>
      </div>

      <SectionHeading title="Comes from home" aside="Not in the budget" />
      <Card className="mb-8 p-5">
        <div className="flex flex-wrap gap-2">
          {FROM_HOME.map((f) => (
            <Pill key={f}>{f}</Pill>
          ))}
        </div>
        <div className="mt-4 text-[12px] leading-relaxed text-faint">
          The {rupee(BUDGET.total)} is your personal add-on budget on top of what the family already cooks. If you ever
          have to buy curd instead of using the home dahi batch, drop to two eggs a day — that pays for it.
        </div>
      </Card>

      <SectionHeading title="The rules" aside="These decide whether it works" />
      <div className="space-y-3">
        {DIET_RULES.map((r, i) => (
          <Card key={r.title} className="p-4">
            <div className="flex gap-3.5">
              <span className="mt-0.5 font-display text-[15px] tnum text-gold/70">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <div className="font-display text-[15px] leading-tight text-cream">{r.title}</div>
                <div className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{r.body}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Screen>
  )
}
