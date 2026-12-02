# Aesthetic

A personal diet and home-training app, built as an installable PWA. Opens full-screen from the Android home screen, works offline, stores everything on the device.

Built for one specific case: 168 cm, 45 kg, a ₹1,500/month food budget, a 9-to-6 job with study until 9:30 PM, and no gym — home equipment only.

## What's in it

**Today** — the day's eating schedule with calorie and protein totals, a tap to tick each meal off, and today's training session.

**Diet** — every meal with its items and the reasoning, the monthly shopping list against the ₹1,500 budget, and the five rules that decide whether the plan works.

**Train** — a four-day home split (Mon / Tue / Thu / Fri) with set tracking, a rest timer, and a field to record the load you used so the next session has a number to beat.

**Form guides** — all 23 exercises with setup, the rep itself, cues to think about while lifting, the common faults and how to fix each one, breathing, tempo, a progression ladder, and an easier variation if it's too hard right now.

**Progress** — weekly weigh-in log with a trend chart against the goal, and an honest read on whether the rate of gain is right, too slow, or too fast.

## Install it on your phone

1. Open the live app: **https://rudrakshgoswami.github.io/aesthetic/**
2. Chrome menu (⋮) → **Add to Home screen** → **Install**
3. Launch it from the home screen. It runs full-screen with no browser bar and works without a connection.

Everything you log lives in that phone's browser storage. Clearing Chrome's site data wipes it, and there is no sync or backup — that is the trade for having no accounts and no server.

## Running it locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build
npm run preview    # serve the production build
```

## Stack

Vite · React 19 · TypeScript · Tailwind CSS 4 · vite-plugin-pwa. No backend, no database, no auth — state is a single `localStorage` key behind a small `useSyncExternalStore` store (`src/lib/store.ts`).

The plan itself is data, not markup. To change the diet or the split, edit:

- `src/data/diet.ts` — meal slots, macros, shopping list, rules
- `src/data/workouts.ts` — the four training days and what's in them
- `src/data/exercises.ts` — the exercise library and form guides

## A note on the content

This is one person's plan, written for their numbers and their budget. It is not medical or dietary advice. At a BMI of 16 a basic blood panel (CBC, thyroid, B12, vitamin D) is worth doing before assuming the only problem is calories.

Exercise demonstrations open a YouTube search rather than a fixed video, so the links never rot and nothing is embedded that could disappear.

## Licence

MIT
