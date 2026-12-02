export type Mistake = { wrong: string; fix: string }

export type Exercise = {
  id: string
  name: string
  target: string
  equipment: string
  /** One line on why this earns a slot in a plan built for a 168 cm frame. */
  why: string
  setup: string[]
  execute: string[]
  cues: string[]
  mistakes: Mistake[]
  breathing: string
  tempo: string
  progression: string[]
  regression?: string
  /** Searched on YouTube rather than linked to a fixed video, so the link never rots. */
  demoQuery: string
}

export const EXERCISES: Exercise[] = [
  {
    id: 'pike-pushup',
    name: 'Pike Pushup',
    target: 'Front & side delts · Triceps',
    equipment: 'Chair or bed',
    why: 'Your only real overhead press at home. Shoulder width is what makes a 168 cm frame read as broad.',
    setup: [
      'Put your feet on a chair and your hands on the floor, slightly wider than shoulders.',
      'Walk your hands back until your hips are stacked almost directly over them — your body makes a sharp inverted V.',
      'Straighten your legs and push your hips up and back. The straighter the line from hands to hips, the more it hits shoulders instead of chest.',
    ],
    execute: [
      'Lower your head in a straight line down towards the floor just in front of your hands.',
      'Stop when the crown of your head is an inch off the floor.',
      'Press back up until your elbows lock, keeping your hips high the whole time.',
    ],
    cues: [
      'Hips stay the highest point from the first rep to the last.',
      'Head travels down to a spot in front of your hands, not between them.',
      'Elbows track forward and slightly out, roughly 45°, never flared straight sideways.',
    ],
    mistakes: [
      {
        wrong: 'Hips sag as you fatigue, so it turns into a decline pushup.',
        fix: 'Stop the set the rep your hips drop. Those extra reps are chest work, not shoulder work.',
      },
      {
        wrong: 'Head goes down between the hands, which cuts the range in half.',
        fix: 'Aim the crown of your head at a point 15 cm in front of your hands.',
      },
      {
        wrong: 'Looking forward at the wall, which cranks the neck.',
        fix: 'Keep your neck neutral — eyes down at the floor between your hands.',
      },
    ],
    breathing: 'Breathe in as you lower, out as you press up.',
    tempo: '2 seconds down, pause, drive up.',
    progression: [
      'Feet on the floor (easiest)',
      'Feet on a chair',
      'Feet on the bed, hands on books to deepen the range',
      'Wall handstand pushup',
    ],
    regression: 'Hands on the bed and feet on the floor — an incline pike. Build to 12 reps, then move to the floor.',
    demoQuery: 'pike push up proper form tutorial',
  },
  {
    id: 'pushup-elevated',
    name: 'Feet-Elevated Pushup',
    target: 'Upper chest · Front delts · Triceps',
    equipment: 'Bed or chair',
    why: 'Elevating the feet shifts the load to the upper chest, which is the part that builds the shelf under your collarbones.',
    setup: [
      'Feet on the bed, hands on the floor just outside shoulder width.',
      'Walk your hands until your shoulders are slightly ahead of your wrists.',
      'Squeeze your glutes and brace your stomach so your body is one rigid plank from heels to head.',
    ],
    execute: [
      'Lower under control until your chest is a fist-width off the floor.',
      'Keep your elbows at about 45° from your ribs — not pinned in, not flared to 90°.',
      'Push the floor away and press until your elbows lock, letting your shoulder blades spread apart at the top.',
    ],
    cues: [
      'Think of pushing the floor away from you, not of lifting yourself up.',
      'Glutes squeezed hard — it stops your hips sagging and protects your lower back.',
      'Hands screwed into the floor as if turning two jar lids outward. It locks the shoulders in.',
    ],
    mistakes: [
      {
        wrong: 'Hips sagging so the lower back arches.',
        fix: 'Squeeze the glutes before the first rep and hold that squeeze through the set.',
      },
      {
        wrong: 'Elbows flared straight out to the sides at 90°.',
        fix: 'Tuck to 45°. Flared elbows grind the front of the shoulder joint and take the chest out of it.',
      },
      {
        wrong: 'Head dropping forward so the chin hits before the chest.',
        fix: 'Keep the neck long and in line with the spine. Chest touches first.',
      },
    ],
    breathing: 'In on the way down, out on the drive up.',
    tempo: '2 seconds down, 1 second up.',
    progression: [
      'Knees on floor',
      'Standard pushup',
      'Feet on a chair',
      'Feet on the bed with a loaded backpack',
      'Archer pushups',
    ],
    regression: 'Hands on the edge of a table. Raise the surface until you can get 10 clean reps.',
    demoQuery: 'decline push up form feet elevated tutorial',
  },
  {
    id: 'db-lateral-raise',
    name: 'Dumbbell Lateral Raise',
    target: 'Side delts',
    equipment: 'Dumbbells',
    why: 'The single most important exercise in this plan for how you look. Side delt width is what creates shoulder-to-waist taper, and nothing else trains it directly.',
    setup: [
      'Stand with a light dumbbell in each hand, arms at your sides, palms facing your thighs.',
      'Lean forward about 10° from the hips and bend your elbows very slightly.',
      'Pull your shoulders down and back, away from your ears.',
    ],
    execute: [
      'Lead with your elbows and raise your arms out to the sides until they are level with your shoulders.',
      'At the top your elbows should be slightly higher than your wrists — as if pouring out two jugs.',
      'Lower slowly over three seconds, fighting the whole way down.',
    ],
    cues: [
      'Lead with the elbow, never the hand.',
      'Shoulders stay pinned down — if they shrug up towards your ears, the traps have taken over.',
      'Stop at shoulder height. Past that it becomes a trap exercise.',
    ],
    mistakes: [
      {
        wrong: 'Swinging the weight up with body momentum.',
        fix: 'Go lighter. This is the one lift where ego costs you the result. 2-3 kg done strictly beats 7 kg swung.',
      },
      {
        wrong: 'Shrugging the shoulders up as the arms rise.',
        fix: 'Actively press your shoulders down before each rep and keep them there.',
      },
      {
        wrong: 'Dropping the weights fast on the way down.',
        fix: 'The lowering is where most of the growth is. Three full seconds, every rep.',
      },
    ],
    breathing: 'Out as you raise, in as you lower.',
    tempo: '1 second up, 3 seconds down.',
    progression: [
      'Add reps to 15 before you add any weight',
      'Add the smallest plate you have',
      'Pause 1 second at the top of every rep',
      'Lean further forward to lengthen the range',
    ],
    regression: 'No dumbbells? Two full water bottles. This movement needs almost no load to work.',
    demoQuery: 'dumbbell lateral raise proper form side delt',
  },
  {
    id: 'chair-dip',
    name: 'Chair Dip',
    target: 'Triceps · Lower chest · Front delts',
    equipment: 'Two chairs or a bed edge',
    why: 'Triceps are two-thirds of your arm. Bigger arms come from here, not from curls.',
    setup: [
      'Sit on the edge of a sturdy chair, hands gripping the edge just outside your hips.',
      'Slide your hips forward off the chair, supporting yourself on your hands.',
      'Put your heels on a second chair so your legs are straight and level with your hips.',
    ],
    execute: [
      'Bend your elbows and lower straight down until your upper arms are parallel to the floor.',
      'Keep your elbows pointing backwards, hugging close to your ribs.',
      'Press straight back up and lock out, squeezing the triceps hard at the top.',
    ],
    cues: [
      'Stay close to the chair — your back should almost graze it on the way down.',
      'Elbows point behind you, never out to the sides.',
      'Chest up and shoulders back; do not let them roll forward.',
    ],
    mistakes: [
      {
        wrong: 'Going too deep and letting the shoulders roll forward past the elbows.',
        fix: 'Stop at upper arms parallel. Deeper is not better here — it is just shoulder strain.',
      },
      {
        wrong: 'Hips drifting away from the chair, which shortens the range.',
        fix: 'Keep your back brushing the chair edge through the whole rep.',
      },
      {
        wrong: 'Elbows flaring wide.',
        fix: 'Squeeze them in towards each other. Narrow elbows means triceps.',
      },
    ],
    breathing: 'In on the way down, out on the press.',
    tempo: '2 seconds down, controlled press up.',
    progression: [
      'Knees bent, feet on the floor',
      'Legs straight, heels on the floor',
      'Heels on a second chair',
      'Backpack on your lap',
    ],
    regression: 'Bend your knees and keep your feet flat on the floor — it takes most of your weight off the arms.',
    demoQuery: 'bench dips triceps proper form tutorial',
  },
  {
    id: 'db-overhead-extension',
    name: 'Overhead Triceps Extension',
    target: 'Triceps — long head',
    equipment: 'One dumbbell',
    why: 'The long head of the triceps only grows when the arm is overhead, and it is the part that gives the arm its thickness from the side.',
    setup: [
      'Sit or stand tall. Hold one dumbbell with both hands, cupping the top plate.',
      'Press it straight overhead until your arms are locked out.',
      'Tuck your ribs down and brace your stomach so your lower back does not arch.',
    ],
    execute: [
      'Keeping your elbows pointing at the ceiling, bend them and lower the weight behind your head.',
      'Go down until you feel a strong stretch along the back of your arms — roughly to the base of your skull.',
      'Press back up to a full lockout and squeeze.',
    ],
    cues: [
      'Elbows stay in the same spot the whole set — only the forearms move.',
      'Keep your upper arms close to your ears.',
      'The stretch at the bottom is the point of the exercise. Do not cut it short.',
    ],
    mistakes: [
      {
        wrong: 'Elbows drifting wide and forward as you lower.',
        fix: 'Have someone watch, or film one set. Elbows must stay vertical and narrow.',
      },
      {
        wrong: 'Lower back arching to help the press.',
        fix: 'Do it seated with your back against a wall. If your ribs flare, the weight is too heavy.',
      },
      {
        wrong: 'Stopping halfway down.',
        fix: 'Lower until you feel the stretch. Partial range here builds almost nothing.',
      },
    ],
    breathing: 'In as you lower behind your head, out as you press up.',
    tempo: '3 seconds down, 1 second up.',
    progression: [
      'Add reps to 12-15',
      'Add load',
      'Pause 2 seconds in the stretched bottom position',
      'Switch to one arm at a time',
    ],
    demoQuery: 'overhead dumbbell triceps extension form long head',
  },
  {
    id: 'diamond-pushup',
    name: 'Diamond Pushup',
    target: 'Triceps · Inner chest',
    equipment: 'None',
    why: 'A finisher. By this point your chest is tired, so this drains the triceps with no equipment and no setup.',
    setup: [
      'Get into a pushup position with your hands together under your chest.',
      'Touch your thumbs and index fingers to make a diamond shape.',
      'Brace your glutes and stomach — body in one line.',
    ],
    execute: [
      'Lower your chest towards your hands, keeping your elbows tucked tight to your ribs.',
      'Touch your chest lightly to the back of your hands.',
      'Press back up and lock out.',
    ],
    cues: [
      'Elbows brush your ribs on every rep.',
      'Chest goes to the hands, not the face or stomach.',
      'Take this set to genuine failure — it is the last thing you do on push day.',
    ],
    mistakes: [
      {
        wrong: 'Elbows flaring out, which turns it back into a normal pushup.',
        fix: 'Keep them scraping your sides. If you cannot, do them on your knees.',
      },
      {
        wrong: 'Hips rising into a pike to make it easier.',
        fix: 'Glutes tight. Stop the set when the hips lift.',
      },
    ],
    breathing: 'In down, out up. Do not hold your breath near failure.',
    tempo: 'Controlled down, fast up.',
    progression: ['On knees', 'Full diamond pushup', 'Feet elevated on a chair'],
    regression: 'Knees down, or hands on the bed edge.',
    demoQuery: 'diamond push ups triceps form',
  },

  {
    id: 'bulgarian-split-squat',
    name: 'Bulgarian Split Squat',
    target: 'Quads · Glutes',
    equipment: 'Bed + dumbbells',
    why: 'The best leg builder available without a barbell. One leg at a time means your bodyweight alone is already a serious load.',
    setup: [
      'Stand about one stride in front of your bed, facing away from it.',
      'Place the top of your back foot on the bed behind you.',
      'Check the gap: at the bottom your front shin should be near vertical. Too close and your knee shoots forward; too far and you cannot get depth.',
      'Hold a dumbbell in each hand, or press your hands together at your chest.',
    ],
    execute: [
      'Drop straight down, letting your back knee travel towards the floor.',
      'Go down until your front thigh is parallel to the floor and your back knee is an inch off it.',
      'Drive through the whole front foot — especially the heel — and stand back up.',
    ],
    cues: [
      'All the weight goes through the front foot. The back leg is a kickstand, not a pusher.',
      'Torso stays upright and leans forward only slightly from the hip.',
      'Push the floor away through your front heel.',
    ],
    mistakes: [
      {
        wrong: 'Standing too close to the bed, so the front knee shoots way past the toes.',
        fix: 'Take a longer stride. Measure once, then mark the spot on the floor with tape.',
      },
      {
        wrong: 'Pushing off the back foot.',
        fix: 'Lift the back toes slightly inside the shoe, or just think "front heel only".',
      },
      {
        wrong: 'Not going deep enough.',
        fix: 'Back knee should nearly touch the floor. Partial reps are why home leg training fails.',
      },
    ],
    breathing: 'In at the top, hold through the descent, out as you drive up.',
    tempo: '3 seconds down, pause, drive up.',
    progression: [
      'Bodyweight, hands on a wall for balance',
      'Bodyweight, hands free',
      'Holding dumbbells',
      'Dumbbells plus a loaded backpack',
      'Pause 2 seconds at the bottom',
    ],
    regression: 'Back foot on a low stool instead of the bed. Lower is easier.',
    demoQuery: 'bulgarian split squat proper form tutorial',
  },
  {
    id: 'goblet-squat',
    name: 'Goblet Squat',
    target: 'Quads · Glutes · Core',
    equipment: 'One dumbbell',
    why: 'Holding the weight in front forces an upright torso, which makes good squat depth almost automatic.',
    setup: [
      'Hold one dumbbell vertically against your chest, cupping the top plate with both hands.',
      'Feet a little wider than your shoulders, toes turned out 15-30°.',
      'Elbows tucked inside your knees, chest up.',
    ],
    execute: [
      'Push your hips back and down at the same time, as if sitting into a low chair.',
      'Go down until your hip crease is below your knee, or as deep as you can go with a flat back.',
      'Drive up through mid-foot, squeezing your glutes at the top.',
    ],
    cues: [
      'Spread the floor with your feet — it pushes your knees out and stops them caving in.',
      'Chest stays proud. The dumbbell is a counterweight, let it help you.',
      'Keep your weight over the middle of the foot, not on the toes.',
    ],
    mistakes: [
      {
        wrong: 'Knees caving inwards on the way up.',
        fix: 'Actively push your knees out towards your little toes throughout the rep.',
      },
      {
        wrong: 'Heels lifting off the floor.',
        fix: 'Tight ankles. Put a folded towel or a 2 cm book under your heels while you work on mobility.',
      },
      {
        wrong: 'Lower back rounding at the bottom — the "butt wink".',
        fix: 'Stop just above the depth where it starts. Go deeper over months, not today.',
      },
    ],
    breathing: 'Big breath in at the top, hold it down and halfway up, out at the top.',
    tempo: '2-3 seconds down, controlled up.',
    progression: [
      'Bodyweight squat',
      'Goblet squat with one dumbbell',
      'Both dumbbells held at the shoulders',
      'Pause 2 seconds at the bottom',
    ],
    regression: 'Squat to a chair, tapping it lightly each rep. It teaches depth without the fear of falling.',
    demoQuery: 'goblet squat proper form tutorial',
  },
  {
    id: 'single-leg-rdl',
    name: 'Single-Leg Romanian Deadlift',
    target: 'Hamstrings · Glutes · Balance',
    equipment: 'One dumbbell',
    why: 'Your hamstrings have no other direct work at home, and they are half of what makes a leg look complete from the side.',
    setup: [
      'Stand on one leg, holding a dumbbell in the opposite hand.',
      'Put a very slight bend in the standing knee and keep it there.',
      'Pull your shoulders back and brace your stomach.',
    ],
    execute: [
      'Hinge at the hip, pushing your back leg straight behind you as your chest drops towards the floor.',
      'Let the dumbbell travel close to your standing leg. Go until you feel a deep stretch in that hamstring.',
      'Squeeze the glute of the standing leg to pull yourself back upright.',
    ],
    cues: [
      'Body moves like a seesaw — the back leg rises exactly as much as the chest drops.',
      'Hips stay square to the floor. Do not let the lifted hip rotate open.',
      'Drive the heel of the lifted leg towards the wall behind you.',
    ],
    mistakes: [
      {
        wrong: 'Bending the standing knee more and more, turning it into a squat.',
        fix: 'Lock the knee angle at the start. The movement happens at the hip, not the knee.',
      },
      {
        wrong: 'Rounding the lower back to reach further down.',
        fix: 'Stop at the point where your back would start to round. That is your range today.',
      },
      {
        wrong: 'Hip opening sideways so you twist.',
        fix: 'Point the toes of the lifted leg straight down at the floor. It locks the hip square.',
      },
    ],
    breathing: 'In as you hinge down, out as you come up.',
    tempo: '3 seconds down, 1 second up.',
    progression: [
      'Fingertips on a wall for balance, no weight',
      'Bodyweight, hands free',
      'One dumbbell',
      'Two dumbbells',
    ],
    regression: 'Keep the toes of the back foot lightly touching the floor behind you for balance.',
    demoQuery: 'single leg romanian deadlift dumbbell form',
  },
  {
    id: 'single-leg-glute-bridge',
    name: 'Single-Leg Glute Bridge',
    target: 'Glutes · Hamstrings',
    equipment: 'Floor',
    why: 'Glutes fill out the back of your frame and are what keeps your lower back healthy once you start loading split squats.',
    setup: [
      'Lie on your back, knees bent, feet flat and about a hand-width from your hips.',
      'Lift one leg and hold that knee towards your chest, or straighten it at a 45° angle.',
      'Press your lower back flat into the floor and brace your stomach.',
    ],
    execute: [
      'Drive through the heel of the planted foot and push your hips up.',
      'Go up until your body is a straight line from the shoulder to the knee.',
      'Squeeze the glute hard for a full second at the top, then lower under control.',
    ],
    cues: [
      'Drive through the heel, not the toes.',
      'Ribs stay down. If you feel this in your lower back, you are arching instead of squeezing.',
      'Hips stay level — do not let the free side dip.',
    ],
    mistakes: [
      {
        wrong: 'Arching the lower back to get higher.',
        fix: 'Tuck your pelvis slightly before you lift and keep the ribs pulled down.',
      },
      {
        wrong: 'Feeling it entirely in the hamstrings.',
        fix: 'Bring the foot closer to your hips. Further away shifts the work to hamstrings.',
      },
      {
        wrong: 'Rushing the reps.',
        fix: 'One second squeeze at the top of every single rep. That pause is the exercise.',
      },
    ],
    breathing: 'Out as you lift, in as you lower.',
    tempo: '1 up, 1 second squeeze, 2 down.',
    progression: [
      'Both feet on the floor',
      'Single leg',
      'Single leg with the foot on the bed',
      'Backpack across the hips',
    ],
    demoQuery: 'single leg glute bridge proper form',
  },
  {
    id: 'single-leg-calf-raise',
    name: 'Single-Leg Calf Raise',
    target: 'Calves',
    equipment: 'A stair',
    why: 'Calves are the one muscle that makes shorts look right, and they need a deep stretch and high reps to grow.',
    setup: [
      'Stand on the edge of a stair on one foot, with the ball of your foot on the step and your heel hanging off.',
      'Hold the wall or railing with one hand for balance only.',
      'Hook the other foot behind your working ankle.',
    ],
    execute: [
      'Let your heel sink as far below the step as it will go, until you feel a deep stretch in the calf.',
      'Press up onto your toes as high as you possibly can.',
      'Hold the top for a full second, then lower slowly.',
    ],
    cues: [
      'Full stretch at the bottom, full squeeze at the top. The range is the whole point.',
      'Do not bounce out of the bottom — pause there for a beat.',
      'Keep your knee straight but not locked hard.',
    ],
    mistakes: [
      {
        wrong: 'Short bouncy reps using the Achilles tendon as a spring.',
        fix: 'Pause one second at the bottom of each rep. It kills the bounce.',
      },
      {
        wrong: 'Pulling on the railing to help lift.',
        fix: 'Two fingers on the wall, balance only.',
      },
      {
        wrong: 'Stopping at 15 because the plan says 15.',
        fix: 'Calves need 15-20 hard reps. Go to the point where another rep is genuinely not happening.',
      },
    ],
    breathing: 'Out as you press up, in as you lower.',
    tempo: '1 up, 1 second hold, 3 seconds down, 1 second pause at the bottom.',
    progression: ['Both feet', 'Single leg', 'Single leg with a backpack', 'Add a 2 second bottom pause'],
    demoQuery: 'single leg calf raise on step proper form',
  },
  {
    id: 'hanging-leg-raise',
    name: 'Hanging Leg Raise',
    target: 'Lower abs · Hip flexors · Grip',
    equipment: 'Pull-up bar',
    why: 'Abs only show at low body fat, but a strong braced core is what lets you load split squats and presses safely.',
    setup: [
      'Hang from the bar with an overhand grip, hands shoulder-width apart.',
      'Pull your shoulders down away from your ears — do not hang limp from the joints.',
      'Squeeze your legs together and point your toes.',
    ],
    execute: [
      'Without swinging, curl your pelvis up and raise your legs towards the bar.',
      'Go as high as you can while keeping the movement controlled — knees bent is fine to start.',
      'Lower slowly all the way back down. No swinging between reps.',
    ],
    cues: [
      'Curl the pelvis up towards your ribs — this is a crunch, not a leg lift.',
      'Shoulders stay pulled down and active through the set.',
      'If you are swinging, you are using momentum. Stop and reset.',
    ],
    mistakes: [
      {
        wrong: 'Swinging the body to throw the legs up.',
        fix: 'Pause fully at the bottom of each rep. Slow is harder and that is the point.',
      },
      {
        wrong: 'Only lifting with the hip flexors, legs straight, no pelvic curl.',
        fix: 'At the top, think about tucking your tailbone towards your belly button.',
      },
      {
        wrong: 'Grip failing before the abs do.',
        fix: 'That is normal early on. It improves fast, and the grip work itself is useful.',
      },
    ],
    breathing: 'Out hard as you raise, in as you lower.',
    tempo: 'Controlled both ways, full pause at the bottom.',
    progression: [
      'Lying leg raise on the floor',
      'Hanging knee raise',
      'Hanging leg raise, knees bent to 90°',
      'Straight-leg raise to the bar',
    ],
    regression: 'Lie on the floor and do leg raises with your hands under your hips.',
    demoQuery: 'hanging leg raise proper form lower abs',
  },

  {
    id: 'pull-up',
    name: 'Pull-Up',
    target: 'Lats · Upper back · Biceps',
    equipment: 'Pull-up bar',
    why: 'The best lat builder there is, and at 45 kg bodyweight you are at a real advantage — most beginners cannot do a single one. Lat width is what creates the V from behind.',
    setup: [
      'Grip the bar overhand, hands a little wider than your shoulders.',
      'Hang at full stretch, then pull your shoulder blades down and back to set the lats before you move.',
      'Squeeze your glutes and cross your ankles so your body cannot swing.',
    ],
    execute: [
      'Pull your elbows down towards your ribs and drive your chest up to the bar.',
      'Go until your chin clears the bar, or your upper chest touches it.',
      'Lower all the way to a full dead hang under control.',
    ],
    cues: [
      'Think about pulling your elbows into your back pockets, not about pulling your chin up.',
      'Lead with the chest, not the chin.',
      'Full dead hang at the bottom of every rep. Half-range pull-ups build half a back.',
    ],
    mistakes: [
      {
        wrong: 'Kipping — swinging the legs to generate momentum.',
        fix: 'Cross your ankles and squeeze your glutes. If you still swing, do slow negatives instead.',
      },
      {
        wrong: 'Stopping short at the bottom so you never fully stretch.',
        fix: 'Straighten the arms completely every rep. The stretched position is where lats grow.',
      },
      {
        wrong: 'Shrugging up into the shoulders at the start of the pull.',
        fix: 'Depress the shoulder blades first, then pull. Practise with just that first inch.',
      },
    ],
    breathing: 'Out as you pull up, in as you lower.',
    tempo: 'Up in 1-2 seconds, down in 3.',
    progression: [
      'Negatives: jump to the top and lower for 5 seconds',
      'Band-assisted or feet-on-chair assisted',
      'Full bodyweight reps',
      'Pause 1 second at the top',
      'Loaded backpack',
    ],
    regression: 'Negatives are the fastest route in. Five slow negatives beats zero pull-ups, every time.',
    demoQuery: 'pull up proper form lats beginner tutorial',
  },
  {
    id: 'inverted-row',
    name: 'Inverted Row',
    target: 'Mid-back · Rear delts · Biceps',
    equipment: 'Sturdy table or low bar',
    why: 'Horizontal pulling thickens the middle of your back and pulls your shoulders back out of a desk-job slouch.',
    setup: [
      'Lie under a sturdy table and grip the edge with both hands, shoulder-width apart.',
      'Walk your feet out until your body is straight from heels to head.',
      'Squeeze your glutes so your hips do not sag.',
    ],
    execute: [
      'Pull your shoulder blades together first, then pull your chest up to the table edge.',
      'Keep your elbows at roughly 45° from your body.',
      'Lower slowly until your arms are completely straight and you feel your shoulder blades spread.',
    ],
    cues: [
      'Chest to the edge, not chin to the edge.',
      'Squeeze your shoulder blades together like you are pinching a coin between them.',
      'Body stays one rigid plank the whole way.',
    ],
    mistakes: [
      {
        wrong: 'Hips sagging towards the floor.',
        fix: 'Glutes and stomach braced before the first rep. Hold the plank.',
      },
      {
        wrong: 'Pulling with the arms only, with no shoulder blade movement.',
        fix: 'Start every rep by retracting the blades, then let the arms follow.',
      },
      {
        wrong: 'Partial range at the bottom.',
        fix: 'Straight arms, full stretch, every rep.',
      },
    ],
    breathing: 'Out as you pull, in as you lower.',
    tempo: '1 up, 1 second squeeze, 2-3 down.',
    progression: [
      'Knees bent, feet flat',
      'Legs straight, heels on the floor',
      'Heels on a chair, body horizontal',
      'Backpack on your chest',
    ],
    regression: 'Bend your knees and plant your feet — it takes a large part of your weight off the arms.',
    demoQuery: 'inverted row under table proper form',
  },
  {
    id: 'one-arm-db-row',
    name: 'One-Arm Dumbbell Row',
    target: 'Lats · Mid-back · Rear delts',
    equipment: 'Dumbbell + bed',
    why: 'One arm at a time means a full stretch at the bottom and a full squeeze at the top, with no chance of the strong side taking over.',
    setup: [
      'Put one knee and the same-side hand on the bed, dumbbell in the other hand.',
      'Set your back flat and roughly parallel to the floor.',
      'Let the dumbbell hang straight down, arm fully extended, and let that shoulder drop towards the floor.',
    ],
    execute: [
      'Pull your shoulder blade back and down first, then drive your elbow up towards your hip.',
      'Bring the dumbbell to the side of your ribs, not to your shoulder.',
      'Squeeze for a second, then lower all the way down into a deep stretch.',
    ],
    cues: [
      'Drive the elbow to the back pocket.',
      'Let the shoulder stretch down at the bottom of each rep — that extra inch of range matters.',
      'Keep your hips square to the floor. Do not twist to lift more.',
    ],
    mistakes: [
      {
        wrong: 'Twisting the torso to help the weight up.',
        fix: 'Lighter weight. Shoulders stay parallel to the floor the whole set.',
      },
      {
        wrong: 'Pulling the dumbbell up towards the shoulder, which turns it into a shrug.',
        fix: 'Pull towards your hip instead. It puts the lat in line with the pull.',
      },
      {
        wrong: 'Rounding the back.',
        fix: 'Chest proud, flat back, look at the floor about a metre ahead of you.',
      },
    ],
    breathing: 'Out as you row, in as you lower.',
    tempo: '1 up, 1 second squeeze, 3 down.',
    progression: ['Add reps to 12', 'Add load', 'Pause 2 seconds at the top', 'Pause 2 seconds in the stretch'],
    demoQuery: 'one arm dumbbell row proper form lats',
  },
  {
    id: 'db-rear-delt-fly',
    name: 'Rear Delt Fly',
    target: 'Rear delts · Upper back',
    equipment: 'Light dumbbells',
    why: 'Rear delts round out the shoulder from the side and back. Skip them and your shoulders look flat from every angle but the front.',
    setup: [
      'Hold light dumbbells and hinge forward at the hips until your chest is nearly parallel to the floor.',
      'Let your arms hang straight down, palms facing each other.',
      'Put a slight bend in the elbows and keep your back flat.',
    ],
    execute: [
      'Raise your arms out to the sides in a wide arc, leading with your elbows.',
      'Go until your arms are level with your shoulders — you should feel it across the back of the shoulders.',
      'Lower slowly all the way back down.',
    ],
    cues: [
      'Think about spreading your arms apart, not lifting them up.',
      'Keep the elbow bend fixed — if it opens and closes, it has become a row.',
      'Very light weight. Rear delts are small and respond to control, not load.',
    ],
    mistakes: [
      {
        wrong: 'Using too much weight, so the move turns into a row with the lats.',
        fix: 'Halve the weight. If you can swing it, it is too heavy.',
      },
      {
        wrong: 'Standing too upright.',
        fix: 'Hinge until your chest is nearly parallel to the floor, or lie chest-down on the bed.',
      },
      {
        wrong: 'Shrugging the traps at the top.',
        fix: 'Keep your shoulders pulled away from your ears throughout.',
      },
    ],
    breathing: 'Out as you raise, in as you lower.',
    tempo: '1 up, 1 second hold, 3 down.',
    progression: ['Add reps to 15-20', 'Add the smallest load', 'Lie chest-down on the bed to remove all momentum'],
    demoQuery: 'bent over rear delt fly dumbbell proper form',
  },
  {
    id: 'db-curl',
    name: 'Dumbbell Curl',
    target: 'Biceps',
    equipment: 'Dumbbells',
    why: 'Direct bicep work. One-third of your arm, and the part people actually look at.',
    setup: [
      'Stand tall with a dumbbell in each hand, arms at your sides, palms facing forward.',
      'Pin your elbows against your ribs.',
      'Brace your stomach so your torso cannot rock.',
    ],
    execute: [
      'Curl the weights up by bending only at the elbow.',
      'Go until your forearms are fully flexed and squeeze the bicep hard at the top.',
      'Lower slowly all the way until your arms are completely straight.',
    ],
    cues: [
      'Elbows stay glued to your ribs. They do not drift forward.',
      'Squeeze at the top as if cracking a walnut in the crook of your elbow.',
      'Full extension at the bottom. Stopping short robs you of most of the growth.',
    ],
    mistakes: [
      {
        wrong: 'Swinging the torso back to throw the weight up.',
        fix: 'Stand with your back flat against a wall. If your shoulders leave the wall, go lighter.',
      },
      {
        wrong: 'Elbows drifting forward, turning it into a front raise.',
        fix: 'Pin the elbows at your sides and keep them there all set.',
      },
      {
        wrong: 'Dropping the weight quickly on the way down.',
        fix: 'Three seconds down. The lowering builds more than the lifting does.',
      },
    ],
    breathing: 'Out as you curl, in as you lower.',
    tempo: '1 up, squeeze, 3 down.',
    progression: ['Add reps to 12', 'Add load', 'Pause 2 seconds at the top', 'One arm at a time'],
    demoQuery: 'dumbbell bicep curl proper form tutorial',
  },
  {
    id: 'hammer-curl',
    name: 'Hammer Curl',
    target: 'Biceps — long head · Brachialis · Forearms',
    equipment: 'Dumbbells',
    why: 'The brachialis sits under the bicep and pushes it up, which is what makes an arm look thick rather than just long.',
    setup: [
      'Stand with a dumbbell in each hand, palms facing your thighs — like holding two hammers.',
      'Elbows pinned to your sides.',
      'Shoulders back, stomach braced.',
    ],
    execute: [
      'Curl straight up, keeping your palms facing inward the whole way.',
      'Bring the dumbbell to the front of your shoulder.',
      'Lower slowly to a full stretch.',
    ],
    cues: [
      'Palms stay facing each other from start to finish — no rotation.',
      'Elbows do not move forward.',
      'Finish the set with the weakest arm first next time if one side lags.',
    ],
    mistakes: [
      {
        wrong: 'Rotating the wrist so it becomes a normal curl.',
        fix: 'Keep the thumbs pointing at the ceiling the entire rep.',
      },
      {
        wrong: 'Shrugging at the top.',
        fix: 'Shoulders down. Only the forearm moves.',
      },
    ],
    breathing: 'Out up, in down.',
    tempo: '1 up, 2-3 down.',
    progression: ['Add reps to 12-15', 'Add load', 'Alternate arms with a pause at the top'],
    demoQuery: 'hammer curl proper form brachialis',
  },

  {
    id: 'chin-up',
    name: 'Chin-Up',
    target: 'Biceps · Lats',
    equipment: 'Pull-up bar',
    why: 'An underhand grip puts the biceps in their strongest position, so this builds arms and back at the same time. It is the single most efficient arm exercise you own.',
    setup: [
      'Grip the bar underhand, hands about shoulder-width apart.',
      'Hang at full stretch, then set your shoulder blades down and back.',
      'Cross your ankles and squeeze your glutes.',
    ],
    execute: [
      'Pull your chest towards the bar, driving your elbows down and into your sides.',
      'Go until your chin clears the bar or your collarbone touches it.',
      'Lower all the way to a full dead hang.',
    ],
    cues: [
      'Drive the elbows down towards the floor, not back.',
      'Lead with the chest.',
      'Full stretch at the bottom, every single rep.',
    ],
    mistakes: [
      {
        wrong: 'Swinging to generate momentum.',
        fix: 'Squeeze the glutes and cross the ankles. If it still swings, do negatives.',
      },
      {
        wrong: 'Short reps at the bottom.',
        fix: 'Arms completely straight at the bottom. Count it as a rep only if you got there.',
      },
      {
        wrong: 'Elbows flaring wide.',
        fix: 'Keep them tracking close to your ribs.',
      },
    ],
    breathing: 'Out pulling up, in lowering.',
    tempo: 'Up in 1-2, down in 3.',
    progression: ['5-second negatives', 'Assisted with a foot on a chair', 'Full reps', 'Loaded backpack'],
    regression: 'Negatives. Jump to the top, lower for five slow seconds, repeat.',
    demoQuery: 'chin up proper form biceps tutorial',
  },
  {
    id: 'db-overhead-press',
    name: 'Seated Dumbbell Overhead Press',
    target: 'Front & side delts · Triceps',
    equipment: 'Dumbbells + chair',
    why: 'The main mass builder for your shoulders once you can load it. Broad shoulders over a narrow waist is the entire aesthetic.',
    setup: [
      'Sit on a chair with your back supported and feet flat on the floor.',
      'Press the dumbbells up to shoulder height, palms facing forward, elbows under your wrists.',
      'Brace your stomach and pull your ribs down so your lower back does not arch.',
    ],
    execute: [
      'Press the dumbbells straight up and slightly inwards until they almost touch overhead.',
      'Lock the elbows out at the top.',
      'Lower under control until your elbows are just below shoulder level.',
    ],
    cues: [
      'Wrists stacked directly over elbows at the bottom.',
      'Ribs down, stomach braced. The press is not a back exercise.',
      'Squeeze your glutes to lock the whole trunk in place.',
    ],
    mistakes: [
      {
        wrong: 'Arching the lower back to press more weight.',
        fix: 'Back flat against the chair. If you cannot keep it there, drop the weight.',
      },
      {
        wrong: 'Flaring the elbows straight out at the bottom.',
        fix: 'Keep them slightly in front of your body, about 30° forward. It is safer and stronger.',
      },
      {
        wrong: 'Stopping halfway down.',
        fix: 'Lower until the elbows are just below shoulder height for the full range.',
      },
    ],
    breathing: 'In as you lower, out as you press.',
    tempo: '2-3 down, controlled press up.',
    progression: ['Add reps to 10', 'Add load', 'Pause 1 second at the bottom', 'Single arm, which doubles the core demand'],
    demoQuery: 'seated dumbbell shoulder press proper form',
  },
  {
    id: 'db-floor-press',
    name: 'Dumbbell Floor Press',
    target: 'Chest · Triceps · Front delts',
    equipment: 'Dumbbells',
    why: 'A bench press you can do on your bedroom floor. The floor stops your elbows going too deep, which is kinder to the shoulder joint.',
    setup: [
      'Lie on your back on the floor with the dumbbells resting beside you.',
      'Bend your knees and plant your feet, or keep your legs straight.',
      'Press the dumbbells up over your chest, palms facing forward, shoulder blades pulled together and pinned to the floor.',
    ],
    execute: [
      'Lower the dumbbells until your upper arms rest lightly on the floor.',
      'Pause for a beat with no bounce.',
      'Press back up over your chest, squeezing hard at the top.',
    ],
    cues: [
      'Elbows at about 45° from your body, not flared to 90°.',
      'Pause on the floor — do not bounce your triceps off it.',
      'Keep your shoulder blades squeezed together and down the whole set.',
    ],
    mistakes: [
      {
        wrong: 'Bouncing the elbows off the floor.',
        fix: 'Full stop and a one second pause every rep. The pause is what makes this exercise.',
      },
      {
        wrong: 'Elbows flared straight out.',
        fix: 'Tuck to 45°. It protects the shoulder and recruits more chest.',
      },
      {
        wrong: 'Shoulders rolling forward at the top.',
        fix: 'Keep the blades pinned back and down. Do not reach the weights towards the ceiling.',
      },
    ],
    breathing: 'In as you lower, out as you press.',
    tempo: '2 down, 1 second pause, drive up.',
    progression: ['Add reps to 12', 'Add load', 'Pause 2 seconds on the floor', 'One arm at a time'],
    demoQuery: 'dumbbell floor press proper form chest',
  },
  {
    id: 'db-rdl',
    name: 'Dumbbell Romanian Deadlift',
    target: 'Hamstrings · Glutes · Lower back',
    equipment: 'Dumbbells',
    why: 'Trains the whole back of your legs with both feet down, so you can load it heavier than the single-leg version.',
    setup: [
      'Stand holding dumbbells in front of your thighs, feet hip-width apart.',
      'Soften the knees slightly and lock that angle.',
      'Pull your shoulders back and brace your stomach.',
    ],
    execute: [
      'Push your hips straight back and let your chest drop, sliding the dumbbells down the front of your legs.',
      'Go until you feel a strong hamstring stretch, usually mid-shin.',
      'Drive your hips forward and squeeze your glutes to stand up.',
    ],
    cues: [
      'Hips go back, not down. This is a hinge, not a squat.',
      'Dumbbells stay in contact with your legs the whole way — they never drift forward.',
      'Flat back from head to tailbone throughout.',
    ],
    mistakes: [
      {
        wrong: 'Bending the knees more as you descend, which turns it into a squat.',
        fix: 'Set the knee bend at the start and freeze it. Only the hips move.',
      },
      {
        wrong: 'Rounding the lower back to go deeper.',
        fix: 'Stop where your back would start to round. Over weeks the range increases on its own.',
      },
      {
        wrong: 'Letting the dumbbells drift away from the legs.',
        fix: 'Keep them scraping your thighs and shins. Distance from the body is what strains the back.',
      },
    ],
    breathing: 'Big breath in at the top, hold on the way down, out as you stand.',
    tempo: '3 down, 1 up.',
    progression: ['Bodyweight hip hinge against a wall', 'Light dumbbells', 'Heavier dumbbells', 'Pause 2 seconds in the stretch'],
    regression: 'Stand 10 cm from a wall and practise touching it with your hips. That is the hinge pattern.',
    demoQuery: 'dumbbell romanian deadlift proper form hamstrings',
  },
  {
    id: 'db-shrug',
    name: 'Dumbbell Shrug',
    target: 'Upper traps',
    equipment: 'Dumbbells',
    why: 'Traps frame the neck and finish the look of the shoulders — but keep them modest. Overbuilt traps make narrow shoulders look narrower.',
    setup: [
      'Stand tall with a dumbbell in each hand at your sides.',
      'Arms straight, shoulders relaxed down.',
      'Look straight ahead, chin level.',
    ],
    execute: [
      'Shrug your shoulders straight up towards your ears as high as they will go.',
      'Hold the squeeze for a full second at the top.',
      'Lower slowly until you feel a stretch through the top of your shoulders.',
    ],
    cues: [
      'Straight up and straight down. No rolling.',
      'Arms stay completely straight — they are hooks, not levers.',
      'The one second hold at the top is where the work happens.',
    ],
    mistakes: [
      {
        wrong: 'Rolling the shoulders in circles.',
        fix: 'Pure vertical movement. Rolling does nothing extra and irritates the joint.',
      },
      {
        wrong: 'Bending the elbows to help.',
        fix: 'Lock the arms straight. If you have to bend them, go lighter.',
      },
      {
        wrong: 'No pause at the top.',
        fix: 'One second squeeze. Without it you are just bouncing the weight.',
      },
    ],
    breathing: 'Out as you shrug up, in as you lower.',
    tempo: '1 up, 1 second hold, 2 down.',
    progression: ['Add reps to 15', 'Add load', 'Pause 2 seconds at the top'],
    demoQuery: 'dumbbell shrug proper form traps',
  },
]

export const EXERCISE_BY_ID = Object.fromEntries(EXERCISES.map((e) => [e.id, e])) as Record<string, Exercise>

export function demoUrl(e: Exercise): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(e.demoQuery)}`
}
