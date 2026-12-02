import type { Slot } from '../data/diet.ts'

// A PWA cannot schedule a notification for 5:30 PM tomorrow — the web has no API for it.
// A calendar does, so the app writes the schedule as recurring events and hands it over.

const CRLF = '\r\n'
const encoder = new TextEncoder()

/** The four characters that change the meaning of an RFC 5545 property value. */
function esc(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n')
}

/** Content lines cap at 75 octets; continuations start with one space. Folded by code point so a ₹ or an em dash is never split. */
function fold(line: string): string {
  if (encoder.encode(line).length <= 75) return line

  const parts: string[] = []
  let current = ''
  let bytes = 0

  for (const ch of line) {
    const size = encoder.encode(ch).length
    const limit = parts.length === 0 ? 75 : 74 // the leading space costs an octet
    if (bytes + size > limit) {
      parts.push(current)
      current = ''
      bytes = 0
    }
    current += ch
    bytes += size
  }
  parts.push(current)

  return parts.join(`${CRLF} `)
}

function pad(n: number): string {
  return String(n).padStart(2, '0')
}

/**
 * Local floating time — no TZID and no Z. The alarms then follow whatever timezone the
 * phone is in rather than being pinned to IST, which is what you want for meal times.
 */
function localStart(day: Date, minutes: number): string {
  const date = `${day.getFullYear()}${pad(day.getMonth() + 1)}${pad(day.getDate())}`
  return `${date}T${pad(Math.floor(minutes / 60))}${pad(minutes % 60)}00`
}

function utcStamp(at: Date): string {
  return at.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
}

function describe(slot: Slot): string {
  const items = slot.items?.map((i) => i.name).join(', ')
  return [items, slot.note].filter(Boolean).join('\n')
}

/**
 * The daily schedule as an importable calendar: one repeating event per slot, each with
 * an alarm five minutes before. UIDs are stable, so importing a second time after the
 * plan changes replaces the events instead of doubling them up.
 */
export function alarmsIcs(slots: Slot[], from: Date = new Date()): string {
  const stamp = utcStamp(from)

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Ascend//Meal alarms//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Ascend',
  ]

  for (const slot of slots) {
    lines.push(
      'BEGIN:VEVENT',
      `UID:${slot.id}-ascend@rudrakshgoswami.github.io`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${localStart(from, slot.minutes)}`,
      `DURATION:${slot.kind === 'train' ? 'PT45M' : 'PT15M'}`,
      'RRULE:FREQ=DAILY',
      `SUMMARY:${esc(slot.critical ? `${slot.title} — do not skip` : slot.title)}`,
      `DESCRIPTION:${esc(describe(slot))}`,
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      'TRIGGER:-PT5M',
      `DESCRIPTION:${esc(slot.title)}`,
      'END:VALARM',
      'END:VEVENT',
    )
  }

  lines.push('END:VCALENDAR')

  return lines.map(fold).join(CRLF) + CRLF
}
