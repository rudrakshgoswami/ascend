// Run with: npm test  (node's own runner, no test framework installed)
import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Slot } from '../data/diet.ts'
import { alarmsIcs } from './calendar.ts'

const FROM = new Date('2026-12-02T10:30:00Z')

const SLOTS: Slot[] = [
  {
    id: 'snack1',
    time: '5:30 PM',
    minutes: 1050,
    kind: 'meal',
    label: 'Evening',
    title: 'Sing & daliya',
    items: [{ name: '40 g peanuts' }, { name: '40 g roasted chana' }],
    note: 'Carry it in; the office canteen will cost you ₹60 a day — that is a third of the month’s budget, every week.',
    critical: true,
  },
  {
    id: 'train',
    time: '7:15 AM',
    minutes: 435,
    kind: 'train',
    label: 'Training',
    title: 'Train — 45 minutes',
  },
]

const ics = alarmsIcs(SLOTS, FROM)
const lines = ics.split('\r\n')

test('the file is a well-formed calendar with one repeating event per slot', () => {
  assert.ok(ics.startsWith('BEGIN:VCALENDAR\r\n'))
  assert.ok(ics.endsWith('END:VCALENDAR\r\n'))
  assert.equal(ics.split('BEGIN:VEVENT').length - 1, 2)
  assert.equal(ics.split('RRULE:FREQ=DAILY').length - 1, 2)
  assert.equal(ics.split('BEGIN:VALARM').length - 1, 2)
  assert.ok(ics.includes('TRIGGER:-PT5M'))
  assert.ok(!ics.includes('\n\n'), 'no blank lines')
})

test('times are local and floating, so the alarms follow the phone', () => {
  // 1050 minutes = 17:30. No TZID and no trailing Z anywhere in DTSTART.
  assert.ok(lines.includes('DTSTART:20261202T173000'))
  assert.ok(lines.includes('DTSTART:20261202T071500'))
  assert.ok(!ics.includes('DTSTART;'))
  assert.ok(ics.includes('DTSTAMP:20261202T103000Z'), 'DTSTAMP must be UTC')
})

test('training gets its 45 minutes, meals get 15', () => {
  assert.equal(ics.split('DURATION:PT15M').length - 1, 1)
  assert.equal(ics.split('DURATION:PT45M').length - 1, 1)
})

test('UIDs are stable so a second import replaces rather than duplicates', () => {
  assert.ok(lines.includes('UID:snack1-ascend@rudrakshgoswami.github.io'))
  assert.equal(alarmsIcs(SLOTS, new Date('2027-03-01T04:00:00Z')).match(/UID:snack1/g)?.length, 1)
})

test('a critical slot says so in the notification itself', () => {
  assert.ok(ics.includes('SUMMARY:Sing & daliya — do not skip'))
  assert.ok(ics.includes('SUMMARY:Train — 45 minutes'))
})

test('commas and semicolons are escaped, or they would split the value', () => {
  // The note contains "in; the" and several commas — raw, those end the property early.
  assert.ok(ics.includes('Carry it in\\; the office'))
  assert.ok(ics.includes('40 g peanuts\\, 40 g roasted chana'))
  assert.ok(!/[^\\];/.test(ics.replace(/^[A-Z-]+;/gm, '')), 'no unescaped semicolon in a value')
})

test('every line fits in 75 octets and continuations are folded, not cut', () => {
  for (const line of lines) {
    assert.ok(
      new TextEncoder().encode(line).length <= 75,
      `line over 75 octets: ${line.slice(0, 40)}…`,
    )
  }

  // Unfolding must give the description back whole, multi-byte characters intact.
  const unfolded = ics.replace(/\r\n /g, '')
  assert.ok(unfolded.includes('₹60 a day'))
  assert.ok(unfolded.includes('that is a third of the month’s budget\\, every week.'))
  assert.ok(lines.some((l) => l.startsWith(' ')), 'something was long enough to fold')
})
