import { BUDGET, DAILY_TARGET, DIET_RULES, FROM_HOME, MEALS, SHOPPING } from '../data/diet.ts'
import { Card, Eyebrow, Note, PageTitle, Pill, Screen, SectionHeading, Stat } from '../components/ui.tsx'

const rupee = (n: number) => `₹${n.toLocaleString('en-IN')}`

export default function Diet() {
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
