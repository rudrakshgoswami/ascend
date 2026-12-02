import { Link, useParams } from 'react-router-dom'
import { ChevronLeft, ExternalLink, TriangleAlert } from 'lucide-react'
import { EXERCISE_BY_ID, demoUrl } from '../data/exercises.ts'
import { Card, Eyebrow, Note, Pill, SectionHeading } from '../components/ui.tsx'

function Steps({ items, numbered = true }: { items: string[]; numbered?: boolean }) {
  return (
    <ol className="space-y-3">
      {items.map((s, i) => (
        <li key={i} className="flex gap-3.5">
          {numbered ? (
            <span className="mt-[1px] font-display text-[13px] leading-snug tnum text-gold/65">
              {String(i + 1).padStart(2, '0')}
            </span>
          ) : (
            <span className="mt-[9px] size-1 shrink-0 rounded-full bg-gold/60" />
          )}
          <span className="text-[13px] leading-relaxed text-cream/85">{s}</span>
        </li>
      ))}
    </ol>
  )
}

export default function ExerciseDetail() {
  const { id } = useParams()
  const ex = id ? EXERCISE_BY_ID[id] : undefined

  if (!ex) {
    return (
      <div className="px-5 py-10">
        <Link to="/train" className="text-[13px] text-gold">
          ← Back to the split
        </Link>
      </div>
    )
  }

  return (
    <div className="animate-rise px-5 pb-16 pt-2">
      <header className="pb-6 pt-3">
        <button
          onClick={() => history.back()}
          className="-ml-1 inline-flex items-center gap-1 text-[12px] text-faint active:text-gold"
        >
          <ChevronLeft size={15} />
          Back
        </button>

        <Eyebrow className="mt-4">{ex.target}</Eyebrow>
        <h1 className="mt-2 font-display text-[29px] font-normal leading-[1.1] tracking-tight text-cream">
          {ex.name}
        </h1>

        <div className="mt-3.5 flex flex-wrap gap-2">
          <Pill>{ex.equipment}</Pill>
          <Pill tone="gold">{ex.tempo}</Pill>
        </div>
      </header>

      <div className="mb-8">
        <Note tone="gold">{ex.why}</Note>
      </div>

      <section className="mb-8">
        <SectionHeading title="Set up" />
        <Steps items={ex.setup} />
      </section>

      <section className="mb-8">
        <SectionHeading title="The rep" />
        <Steps items={ex.execute} />
      </section>

      <section className="mb-8">
        <SectionHeading title="Cues" aside="Think these while lifting" />
        <Card className="p-4">
          <ul className="space-y-2.5">
            {ex.cues.map((c, i) => (
              <li key={i} className="flex gap-3 text-[13px] leading-relaxed text-cream/85">
                <span className="mt-[9px] size-1 shrink-0 rounded-full bg-gold" />
                {c}
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <section className="mb-8">
        <SectionHeading title="What goes wrong" aside={`${ex.mistakes.length} common faults`} />
        <div className="space-y-3">
          {ex.mistakes.map((m, i) => (
            <Card key={i} className="p-4">
              <div className="flex gap-3">
                <TriangleAlert size={14} className="mt-[3px] shrink-0 text-warn" strokeWidth={1.8} />
                <div>
                  <div className="text-[13px] leading-relaxed text-cream/90">{m.wrong}</div>
                  <div className="mt-2 border-t border-line pt-2">
                    <Eyebrow className="mb-1">Fix</Eyebrow>
                    <div className="text-[12.5px] leading-relaxed text-muted">{m.fix}</div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <SectionHeading title="Breathing" />
        <div className="text-[13px] leading-relaxed text-cream/85">{ex.breathing}</div>
      </section>

      <section className="mb-8">
        <SectionHeading title="Progression" aside="In this order" />
        <ol className="space-y-2">
          {ex.progression.map((p, i) => (
            <li key={i} className="flex items-center gap-3">
              <span className="grid size-6 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/[0.06] font-display text-[11px] tnum text-gold">
                {i + 1}
              </span>
              <span className="text-[13px] leading-snug text-cream/85">{p}</span>
            </li>
          ))}
        </ol>
      </section>

      {ex.regression ? (
        <section className="mb-8">
          <SectionHeading title="Too hard right now?" />
          <Note>{ex.regression}</Note>
        </section>
      ) : null}

      <a
        href={demoUrl(ex)}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-between gap-3 rounded-2xl border border-gold/30 bg-gold/[0.06] p-4 active:scale-[0.985] transition-transform"
      >
        <div>
          <div className="font-display text-[15px] text-gold">Watch it done properly</div>
          <div className="mt-1 text-[11.5px] text-gold/55">Opens a YouTube search for this exercise</div>
        </div>
        <ExternalLink size={16} className="shrink-0 text-gold/70" />
      </a>
    </div>
  )
}
