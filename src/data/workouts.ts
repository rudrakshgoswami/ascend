export type WorkoutSet = {
  exerciseId: string
  sets: number
  reps: string
  perSide?: boolean
}

export type WorkoutDay = {
  id: string
  index: number
  name: string
  focus: string
  /** Weekday this normally lands on, 0 = Sunday. */
  weekday: number
  weekdayLabel: string
  block: WorkoutSet[]
}

export const DAYS: WorkoutDay[] = [
  {
    id: 'push',
    index: 1,
    name: 'Push',
    focus: 'Chest · Shoulders · Triceps',
    weekday: 1,
    weekdayLabel: 'Monday',
    block: [
      { exerciseId: 'pike-pushup', sets: 4, reps: '6-10' },
      { exerciseId: 'pushup-elevated', sets: 4, reps: '8-12' },
      { exerciseId: 'db-lateral-raise', sets: 4, reps: '12-15' },
      { exerciseId: 'chair-dip', sets: 3, reps: '10-15' },
      { exerciseId: 'db-overhead-extension', sets: 3, reps: '12' },
      { exerciseId: 'diamond-pushup', sets: 2, reps: 'to failure' },
    ],
  },
  {
    id: 'legs',
    index: 2,
    name: 'Legs',
    focus: 'Quads · Hamstrings · Glutes · Core',
    weekday: 2,
    weekdayLabel: 'Tuesday',
    block: [
      { exerciseId: 'bulgarian-split-squat', sets: 4, reps: '8-12', perSide: true },
      { exerciseId: 'goblet-squat', sets: 3, reps: '12-15' },
      { exerciseId: 'single-leg-rdl', sets: 3, reps: '10', perSide: true },
      { exerciseId: 'single-leg-glute-bridge', sets: 3, reps: '12', perSide: true },
      { exerciseId: 'single-leg-calf-raise', sets: 4, reps: '15-20', perSide: true },
      { exerciseId: 'hanging-leg-raise', sets: 3, reps: '10' },
    ],
  },
  {
    id: 'pull',
    index: 3,
    name: 'Pull',
    focus: 'Back · Biceps · Rear delts',
    weekday: 4,
    weekdayLabel: 'Thursday',
    block: [
      { exerciseId: 'pull-up', sets: 4, reps: 'max' },
      { exerciseId: 'inverted-row', sets: 3, reps: '10-15' },
      { exerciseId: 'one-arm-db-row', sets: 4, reps: '8-12', perSide: true },
      { exerciseId: 'db-rear-delt-fly', sets: 3, reps: '15' },
      { exerciseId: 'db-curl', sets: 3, reps: '10-12' },
      { exerciseId: 'hammer-curl', sets: 2, reps: '12' },
    ],
  },
  {
    id: 'arms',
    index: 4,
    name: 'Shoulders & Arms',
    focus: 'Delts · Arms · Posterior chain',
    weekday: 5,
    weekdayLabel: 'Friday',
    block: [
      { exerciseId: 'chin-up', sets: 4, reps: '6-10' },
      { exerciseId: 'db-overhead-press', sets: 4, reps: '8-10' },
      { exerciseId: 'db-floor-press', sets: 3, reps: '10-12' },
      { exerciseId: 'db-lateral-raise', sets: 3, reps: '15' },
      { exerciseId: 'db-rdl', sets: 3, reps: '12' },
      { exerciseId: 'db-curl', sets: 3, reps: '12' },
      { exerciseId: 'db-shrug', sets: 3, reps: '15' },
    ],
  },
]

export const DAY_BY_ID = Object.fromEntries(DAYS.map((d) => [d.id, d])) as Record<string, WorkoutDay>

/** Mon/Tue/Thu/Fri train; Wed/Sat/Sun are rest. */
export function dayForWeekday(weekday: number): WorkoutDay | null {
  return DAYS.find((d) => d.weekday === weekday) ?? null
}

export const TRAINING_RULES = [
  {
    title: 'Rest periods',
    body: '90 seconds on the first two exercises of each day, 60 seconds on everything after. Set a timer — guessing always drifts shorter.',
  },
  {
    title: 'The last two reps must be hard',
    body: 'Light weights only build muscle if you keep making them harder. If you can do 25 easy pushups, that set did nothing for you.',
  },
  {
    title: 'Progress in this order',
    body: 'First add reps until you hit the top of the range on every set. Then add load — more plates, or a backpack full of books. Only then move to a harder variation.',
  },
  {
    title: 'Log every set',
    body: 'Tap the set circles as you go. Unlogged home training drifts into doing the same thing for a year and wondering why nothing changed.',
  },
  {
    title: 'No cardio',
    body: 'You cannot afford to burn the surplus. A 15-minute walk after dinner is plenty.',
  },
  {
    title: 'Sunday is a full rest day',
    body: 'No training, same food, sleep in. Your body catches up on one day a week or it does not catch up at all.',
  },
]

export const KIT = [
  { name: 'Pull-up bar', cost: '₹600 – 1,200', note: 'Doorway or wall-mounted. Non-negotiable — without it you cannot build a back, and back width is what makes 168 cm look broad.' },
  { name: 'Adjustable dumbbells', cost: '₹1,200 – 1,800', note: '20 kg total set. A backpack loaded with books and water bottles covers most of this if money is tight.' },
]
