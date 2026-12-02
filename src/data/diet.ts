export type SlotKind = 'meal' | 'train' | 'moment'

export type Slot = {
  id: string
  time: string
  /** Sortable minutes from midnight — the display times run past noon on a 12-hour clock. */
  minutes: number
  kind: SlotKind
  label: string
  title: string
  items?: { name: string; detail?: string }[]
  kcal?: number
  protein?: number
  note?: string
  /** The three snacks that carry the entire surplus. Miss them and the plan does nothing. */
  critical?: boolean
}

export const SLOTS: Slot[] = [
  {
    id: 'wake',
    time: '6:45 AM',
    minutes: 405,
    kind: 'moment',
    label: 'Wake',
    title: 'Wake up',
    note: 'Water first. Weigh in if it is Sunday.',
  },
  {
    id: 'pre',
    time: '7:00 AM',
    minutes: 420,
    kind: 'meal',
    label: 'Pre-training',
    title: 'Black chai',
    items: [{ name: 'Half a banana', detail: 'only if you need something in you' }],
    kcal: 55,
    protein: 1,
    note: 'Keep it light. No peanuts before training — fat and fibre sitting in your stomach will wreck set three of split squats.',
  },
  {
    id: 'train',
    time: '7:15 AM',
    minutes: 435,
    kind: 'train',
    label: 'Training',
    title: 'Train — 45 minutes',
    note: 'Four days a week: Mon, Tue, Thu, Fri.',
  },
  {
    id: 'breakfast',
    time: '8:30 AM',
    minutes: 510,
    kind: 'meal',
    label: 'Breakfast',
    title: 'Eggs & thepla',
    items: [
      { name: '3 eggs', detail: 'bhurji with onion-tomato, or boiled' },
      { name: '2 thepla', detail: 'with ghee' },
      { name: 'Chai' },
    ],
    kcal: 620,
    protein: 28,
    note: 'Your biggest protein hit of the day. Thepla over plain roti — more oil, more calories, same effort.',
  },
  {
    id: 'mid',
    time: '11:30 AM',
    minutes: 690,
    kind: 'meal',
    label: 'Mid-morning',
    title: 'The shake',
    items: [
      { name: '200 ml milk', detail: 'steel bottle' },
      { name: '1 banana', detail: 'whole, uncut' },
      { name: '2 tbsp ground peanuts', detail: 'small dabba' },
    ],
    kcal: 345,
    protein: 13,
    critical: true,
    note: 'Carry the three parts separately and never pre-blend — a blended shake sitting in your bag from 8:30 to 11:30 will turn. Drink the milk, eat the banana, eat a spoon of the peanuts. Identical nutrition, nothing to spoil.',
  },
  {
    id: 'lunch',
    time: '2:30 PM',
    minutes: 870,
    kind: 'meal',
    label: 'Lunch',
    title: 'Roti & sabzi tiffin',
    items: [
      { name: '4 roti', detail: 'with ghee — one tsp on each' },
      { name: 'Sabzi', detail: '1 katori' },
      { name: '200 g curd', detail: 'home-set dahi' },
    ],
    kcal: 940,
    protein: 23,
    note: 'Four roti, not three. Ghee on every single one — six tsp across the day is 270 calories that cost you nothing.',
  },
  {
    id: 'snack1',
    time: '5:30 PM',
    minutes: 1050,
    kind: 'meal',
    label: 'Evening',
    title: 'Sing & daliya',
    items: [
      { name: 'Salted peanuts', detail: '~15 g — half the dabba' },
      { name: 'Roasted chana', detail: '~18 g' },
    ],
    kcal: 150,
    protein: 7,
    critical: true,
    note: 'Pre-fill the dabba the night before. You will skip this if you have to assemble it in the morning.',
  },
  {
    id: 'snack2',
    time: '7:45 PM',
    minutes: 1185,
    kind: 'meal',
    label: 'Late office',
    title: 'Sing & daliya',
    items: [
      { name: 'Salted peanuts', detail: '~15 g — the other half' },
      { name: 'Roasted chana', detail: '~18 g' },
    ],
    kcal: 150,
    protein: 7,
    critical: true,
    note: 'This exists because 5:30 to 10:00 is a four-and-a-half hour gap at the end of a thirteen-hour day. Without it you reach home too tired to eat a real dinner.',
  },
  {
    id: 'dinner',
    time: '10:00 PM',
    minutes: 1320,
    kind: 'meal',
    label: 'Dinner',
    title: 'Dal & rice',
    items: [
      { name: '2 katori thick dal', detail: 'off the top, not the watery layer' },
      { name: '2 katori rice' },
      { name: 'Chaas', detail: 'not water' },
    ],
    kcal: 640,
    protein: 22,
    note: 'Dal is your only real protein from home food — it must appear every single day. If you eat roti and sabzi at both meals, you lose about 15 g of protein and nothing else on this list makes it back.',
  },
  {
    id: 'sleep',
    time: '11:00 PM',
    minutes: 1380,
    kind: 'moment',
    label: 'Sleep',
    title: 'Sleep — not 11:30',
    note: 'Sleep is now the limiting factor, not food. Under 7 hours you stop growing, and you will blame the diet.',
  },
]

export const MEALS = SLOTS.filter((s) => s.kind === 'meal')

/** Everything worth an alarm — every slot but waking up, which you already have one for. */
export const ALARM_SLOTS = SLOTS.filter((s) => s.id !== 'wake')

export const DAILY_TARGET = {
  kcal: MEALS.reduce((n, m) => n + (m.kcal ?? 0), 0),
  protein: MEALS.reduce((n, m) => n + (m.protein ?? 0), 0),
  maintenance: 2050,
}

export type ShoppingItem = {
  name: string
  qty: string
  cost: number
  per: string
}

export const SHOPPING: ShoppingItem[] = [
  { name: 'Eggs', qty: '90 — buy by the 30-tray', cost: 630, per: '3 a day' },
  { name: 'Milk', qty: '6 L', cost: 385, per: '200 ml a day' },
  { name: 'Raw peanuts', qty: '1.5 kg', cost: 225, per: 'shake + both snacks' },
  { name: 'Roasted chana', qty: '1 kg', cost: 120, per: 'both snacks' },
  { name: 'Bananas', qty: '30', cost: 150, per: '1 a day' },
]

export const BUDGET = {
  total: SHOPPING.reduce((n, i) => n + i.cost, 0),
  cap: 1500,
}

export const FROM_HOME = [
  'Roti, thepla and rice',
  'Dal, sabzi and kadhi',
  'Curd from the home dahi batch',
  'Ghee, oil and chaas',
]

export type Rule = { title: string; body: string }

export const DIET_RULES: Rule[] = [
  {
    title: 'Ghee on every roti',
    body: 'One tsp is 45 calories and comes from the family dabba. Six a day is 270 free calories you would otherwise have to buy.',
  },
  {
    title: 'Never skip 11:30, 5:30 or 7:45',
    body: 'Those three are the entire surplus. Home food alone keeps you at 45 kg — the snacks are what move the scale. Pre-fill the dabbas the night before.',
  },
  {
    title: 'Thick dal, not pani-dal',
    body: 'Two katori served off the top, not the watery layer underneath. Dal is the only real protein in your home food.',
  },
  {
    title: 'Grind your own peanuts',
    body: 'Two tbsp of ground peanuts equals two tbsp of peanut butter, nutritionally identical, at one-third the price. Dry-grind 200 g at a time — a month’s worth goes rancid.',
  },
  {
    title: 'Chaas with meals, not water',
    body: 'Same volume, 80 to 150 extra calories, and it is already being made at home.',
  },
]
