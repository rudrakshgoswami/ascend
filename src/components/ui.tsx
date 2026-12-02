import type { ReactNode } from 'react'

export function Card({
  children,
  className = '',
  onClick,
}: {
  children: ReactNode
  className?: string
  onClick?: () => void
}) {
  const base = [
    'block w-full text-left rounded-2xl border border-line bg-surface',
    'shadow-[inset_0_1px_0_rgba(255,255,255,0.035)]',
    className,
  ].join(' ')

  if (onClick) {
    return (
      <button onClick={onClick} className={`${base} active:scale-[0.985] transition-transform duration-200`}>
        {children}
      </button>
    )
  }
  return <div className={base}>{children}</div>
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`text-[10px] font-semibold uppercase tracking-[0.18em] text-faint ${className}`}>
      {children}
    </div>
  )
}

export function SectionHeading({
  title,
  aside,
  className = '',
}: {
  title: string
  aside?: ReactNode
  className?: string
}) {
  return (
    <div className={`mb-3 ${className}`}>
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="font-display text-[15px] font-medium tracking-tight text-cream">{title}</h2>
        {aside ? <div className="text-[11px] text-faint">{aside}</div> : null}
      </div>
      <div className="rule-fade mt-2" />
    </div>
  )
}

export function Stat({
  value,
  unit,
  label,
  accent = false,
}: {
  value: string | number
  unit?: string
  label: string
  accent?: boolean
}) {
  return (
    <div>
      <div className="flex items-baseline gap-1">
        <span
          className={`font-display text-[27px] leading-none tnum ${accent ? 'text-gold' : 'text-cream'}`}
        >
          {value}
        </span>
        {unit ? <span className="text-[11px] text-faint">{unit}</span> : null}
      </div>
      <Eyebrow className="mt-1.5">{label}</Eyebrow>
    </div>
  )
}

export function Ring({
  value,
  size = 52,
  stroke = 3,
  children,
}: {
  value: number
  size?: number
  stroke?: number
  children?: ReactNode
}) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const pct = Math.max(0, Math.min(1, value))
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="url(#ringGold)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          style={{ transition: 'stroke-dashoffset 0.6s cubic-bezier(0.22,1,0.36,1)' }}
        />
        <defs>
          <linearGradient id="ringGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#EBD3A0" />
            <stop offset="1" stopColor="#B8914E" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  )
}

export function Pill({
  children,
  tone = 'line',
}: {
  children: ReactNode
  tone?: 'line' | 'gold' | 'warn'
}) {
  const tones = {
    line: 'border-line text-muted',
    gold: 'border-gold/35 text-gold bg-gold/[0.07]',
    warn: 'border-warn/35 text-warn bg-warn/[0.07]',
  }
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.1em] ${tones[tone]}`}
    >
      {children}
    </span>
  )
}

/** A short highlighted note — used for the things that actually decide whether the plan works. */
export function Note({ children, tone = 'muted' }: { children: ReactNode; tone?: 'muted' | 'gold' }) {
  return (
    <div
      className={[
        'rounded-xl border-l-2 py-2.5 pl-3 pr-3 text-[12.5px] leading-relaxed',
        tone === 'gold'
          ? 'border-l-gold/60 bg-gold/[0.055] text-cream/90'
          : 'border-l-white/12 bg-white/[0.022] text-muted',
      ].join(' ')}
    >
      {children}
    </div>
  )
}

export function Screen({ children }: { children: ReactNode }) {
  return <div className="animate-rise px-5 pb-28 pt-2">{children}</div>
}

export function PageTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <header className="pb-5 pt-3">
      <Eyebrow>{kicker}</Eyebrow>
      <h1 className="mt-2 font-display text-[30px] font-normal leading-[1.08] tracking-tight text-cream">
        {title}
      </h1>
    </header>
  )
}
