function unsplash(id, w = 1600, q = 80) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;
}

export const CATEGORIES = [
  { slug: "chest", label: "Chest" },
  { slug: "back", label: "Back" },
  { slug: "shoulders", label: "Shoulders" },
  { slug: "arms", label: "Arms" },
  { slug: "legs", label: "Legs" },
  { slug: "core", label: "Core" },
  { slug: "full-body", label: "Full Body" },
  { slug: "fundamentals", label: "Training Fundamentals" },
];

export const ARTICLES = [
  {
    slug: "barbell-bench-press",
    title: "How to Perform a Proper Barbell Bench Press",
    category: "chest",
    difficulty: "beginner",
    readTime: 7,
    featured: true,
    heroImage: unsplash("photo-1652363722833-509b3aac287b", 2000),
    intro:
      "The barbell bench press is the standard for building pressing strength and a bigger chest. It looks simple — lie down, push the bar up — but small setup details separate a safe, effective press from a wasted one.",
    sections: [
      {
        heading: "What Is the Bench Press?",
        body: "The bench press is a horizontal pressing movement performed lying on a flat bench, driving a barbell from your chest to full arm extension. It's one of the most tested lifts in strength sports because it isolates upper-body pressing power while still requiring total-body tension to execute well.",
      },
      {
        heading: "Muscles Involved",
        body: "The chest (pectoralis major) does most of the pushing, with the front shoulders (anterior deltoids) and triceps assisting through the lockout. Your upper back and lats also work isometrically, keeping your shoulder blades pinned to the bench for a stable base.",
        image: unsplash("photo-1652363722856-214ce6a06a44", 1400),
      },
      {
        heading: "Starting Position",
        body: "Lie back so your eyes sit roughly under the bar. Plant your feet flat on the floor, drive them down, and pull your shoulder blades together and down — this creates a stable shelf for the bar and protects your shoulders.",
      },
      {
        heading: "Grip and Setup",
        body: "A grip just wider than shoulder width is a solid starting point — wide enough to shorten the bar's travel distance, narrow enough to keep your shoulders in a safe position. Wrap your thumbs around the bar and keep your wrists stacked directly over your elbows.",
        image: unsplash("photo-1714181871329-1392197011c2", 1400),
      },
      {
        heading: "How to Perform the Movement",
        body: "Unrack the bar and hold it directly over your shoulders. Lower it under control to your mid-chest, letting your elbows travel at roughly a 45-degree angle from your torso — not flared straight out, not pinned to your sides. Press back up along the same path until your arms are fully extended.",
      },
      {
        heading: "What One Complete Repetition Looks Like",
        body: "One rep starts and ends with your arms fully locked out over your shoulders. Down: control the bar to your chest without bouncing it off. Up: press it back to full extension without letting your hips or shoulder blades lift off the bench. That full cycle — lockout to chest to lockout — is one rep.",
        image: unsplash("photo-1775993703558-e7afab02b7bd", 1400),
      },
      {
        heading: "Breathing and Control",
        body: "Take a breath and brace your core before you unrack the bar. Hold that breath (or breathe out slowly) as you lower and press — this keeps your torso rigid and supports your spine. Exhale fully once the bar is locked out at the top.",
      },
      {
        heading: "Common Mistakes",
        body: "Bouncing the bar off the chest, flaring the elbows out to 90 degrees, lifting the hips off the bench, and losing shoulder-blade tension mid-set are the most common technique breakdowns — all of them add unnecessary shoulder strain without adding strength.",
      },
      {
        heading: "Beginner Tips",
        body: "Start with just the empty barbell (or dumbbells if that feels safer) until your bar path and elbow angle feel automatic. Always use a spotter or safety pins when adding real weight — a missed bench rep is one of the easiest lifts to get stuck under.",
      },
    ],
    keyPoints: [
      "Set your shoulder blades before you unrack the bar",
      "Elbows travel at roughly 45°, not flared to 90°",
      "Full range: chest to full lockout, every rep",
      "Always train heavy sets with a spotter or safety pins",
    ],
    commonMistakes: [
      "Bouncing the bar off the chest for momentum",
      "Flaring elbows straight out to the sides",
      "Hips lifting off the bench mid-rep",
    ],
    beginnerTips: [
      "Master the empty bar before adding plates",
      "Film your set-up from the side to check bar path",
      "Never bench heavy alone without safety pins",
    ],
    related: ["shoulder-press", "what-is-a-rep", "how-to-warm-up"],
  },

  {
    slug: "back-squat",
    title: "How to Perform a Squat Correctly",
    category: "legs",
    difficulty: "beginner",
    readTime: 7,
    featured: true,
    heroImage: unsplash("photo-1770026136877-8ddf98cd6500", 2000),
    intro:
      "The squat is the foundation of lower-body training — it builds the legs, hips, and core together, and it's a movement pattern you already use every day just standing up from a chair.",
    sections: [
      {
        heading: "What Is the Squat?",
        body: "The squat is a compound lower-body movement where you bend at the hips and knees to lower your body, then drive back up to standing. Done with a barbell, it's one of the most effective exercises for building total lower-body strength.",
      },
      {
        heading: "Muscles Involved",
        body: "Squats primarily work the quads, glutes, and hamstrings, with your core and lower back bracing to keep your torso upright and stable throughout the movement.",
        image: unsplash("photo-1741478551868-a17b1644228d", 1400),
      },
      {
        heading: "Starting Position and Setup",
        body: "Stand with feet roughly shoulder-width apart, toes turned out slightly. If using a barbell, rest it across your upper back (not your neck), gripping it just outside shoulder width, and unrack it with your feet already in position.",
      },
      {
        heading: "How to Perform the Movement",
        body: "Brace your core, push your hips back, and bend your knees to lower down, keeping your chest up and knees tracking in the same direction as your toes. Descend until your hip crease drops at least to knee level, then drive through your whole foot to stand back up.",
        image: unsplash("photo-1758875568800-29fb434c7b17", 1400),
      },
      {
        heading: "What One Complete Repetition Looks Like",
        body: "One rep is standing tall, descending under control to at least parallel depth, and driving back up to a full standing lockout with hips and knees extended. Partial-depth reps that stop short train a much smaller range of motion.",
      },
      {
        heading: "Breathing and Bracing",
        body: "Take a deep breath into your belly (not your chest) before descending, and hold that brace through the bottom of the squat and the drive up. This intra-abdominal pressure protects your spine under load.",
      },
      {
        heading: "Common Mistakes",
        body: "Letting the knees cave inward, rounding the lower back at the bottom, rising onto the toes, and cutting depth short are the most frequent errors — each one shifts stress away from the muscles you're trying to train and onto joints that aren't built to absorb it.",
      },
      {
        heading: "Beginner Tips",
        body: "Practice with just your bodyweight or a light goblet-hold dumbbell until your depth and knee tracking are consistent. Squatting in front of a mirror (from the side) is one of the fastest ways to self-correct your form.",
      },
    ],
    keyPoints: [
      "Hips back, chest up, knees tracking over your toes",
      "Depth: hip crease at or below knee level",
      "Brace your core before you descend",
      "Drive through the whole foot, not just the toes",
    ],
    commonMistakes: ["Knees caving inward", "Rounding the lower back", "Cutting depth short"],
    beginnerTips: [
      "Learn bodyweight squats before adding a bar",
      "Check your form from the side in a mirror",
      "Prioritize depth and control over the weight on the bar",
    ],
    related: ["deadlift", "sets-reps-rest", "how-to-warm-up"],
  },

  {
    slug: "deadlift",
    title: "How to Perform a Deadlift Correctly",
    category: "full-body",
    difficulty: "intermediate",
    readTime: 8,
    featured: true,
    heroImage: unsplash("photo-1521804906057-1df8fdb718b7", 2000),
    intro:
      "The deadlift is the purest test of full-body strength — you pick a loaded bar up off the floor. It trains more muscle at once than almost any other lift, which makes technique especially important.",
    sections: [
      {
        heading: "What Is the Deadlift?",
        body: "The deadlift is a hip-hinge movement: you lift a barbell from the floor to hip level by extending your hips and knees, then return it to the floor under control. It's a full-body lift built primarily around your posterior chain.",
      },
      {
        heading: "Muscles Involved",
        body: "The hamstrings, glutes, and lower back drive the hip hinge, while your traps, forearms, and core work to keep the bar close and your spine stable throughout the lift.",
        image: unsplash("photo-1534368270820-9de3d8053204", 1400),
      },
      {
        heading: "Starting Position",
        body: "Stand with feet hip-width apart, the bar over your mid-foot. Hinge at your hips to grip the bar just outside your legs, keeping your shins close to it. Your hips should be higher than your knees but lower than your shoulders.",
      },
      {
        heading: "How to Perform the Movement",
        body: "Take the slack out of the bar, brace your core, and drive through the floor with your legs while keeping the bar in contact with your shins and thighs as it rises. Finish by driving your hips forward to standing — don't lean back or overextend at the top.",
        image: unsplash("photo-1584863231364-2edc166de576", 1400),
      },
      {
        heading: "What One Complete Repetition Looks Like",
        body: "One rep is the bar traveling from the floor to a full standing lockout — hips and knees extended, shoulders back — and then being lowered back to the floor under control along the same path, not dropped or bounced.",
      },
      {
        heading: "Breathing and Bracing",
        body: "Brace with a full breath before you break the bar off the floor, and hold that brace until the bar is back down. A loose torso under a heavy pull is the most common cause of lower-back strain.",
      },
      {
        heading: "Common Mistakes",
        body: "Rounding the lower back, letting the bar drift away from the shins, and hyperextending the back at lockout are the three mistakes that turn a great strength exercise into a risky one.",
      },
      {
        heading: "Beginner Tips",
        body: "Start with a lighter weight than you think you need — deadlift technique rewards patience. Practice the hip hinge pattern (like with a broomstick against your back) before loading a barbell.",
      },
    ],
    keyPoints: [
      "Bar stays close to your shins and thighs the whole lift",
      "Brace before you break the bar off the floor",
      "Finish with hips forward, not leaning back",
      "Lower the bar under control — don't drop it",
    ],
    commonMistakes: [
      "Rounding the lower back under load",
      "Letting the bar drift forward, away from the body",
      "Overextending backward at the top",
    ],
    beginnerTips: [
      "Practice the hip hinge before adding weight",
      "Start lighter than feels necessary and build up",
      "Keep the bar path a straight vertical line",
    ],
    related: ["back-squat", "sets-reps-rest", "progressive-overload-beginner-session"],
  },

  {
    slug: "shoulder-press",
    title: "How to Perform a Shoulder Press Correctly",
    category: "shoulders",
    difficulty: "beginner",
    readTime: 6,
    heroImage: unsplash("photo-1641337221253-fdc7237f6b61", 2000),
    intro:
      "The shoulder press builds pressing strength overhead — a movement pattern that carries directly into everyday tasks like lifting things onto a shelf.",
    sections: [
      {
        heading: "What Is the Shoulder Press?",
        body: "The shoulder press is a vertical pressing exercise, performed standing or seated, that drives a weight from shoulder height to full overhead extension. It can be done with a barbell or dumbbells.",
      },
      {
        heading: "Muscles Involved",
        body: "The deltoids (shoulders) do most of the work, assisted by the triceps at lockout and the upper chest and core, which stabilize your torso against the overhead load.",
        image: unsplash("photo-1532384661798-58b53a4fbe37", 1400),
      },
      {
        heading: "Starting Position",
        body: "Stand or sit tall with the weight at shoulder height, elbows slightly in front of the bar or dumbbells rather than flared straight out to the sides.",
      },
      {
        heading: "How to Perform the Movement",
        body: "Brace your core, then press the weight straight up until your arms are fully extended overhead. Avoid leaning back excessively to generate momentum — the power should come from your shoulders, not your lower back.",
        image: unsplash("photo-1674834726923-3ba828d37846", 1400),
      },
      {
        heading: "What One Complete Repetition Looks Like",
        body: "One rep is the weight traveling from shoulder height to a full overhead lockout, then returning under control back to the starting position at the shoulders.",
      },
      {
        heading: "Common Mistakes",
        body: "Arching the lower back to help push the weight up, flaring the elbows too wide, and only partially locking out overhead are the most common technique issues.",
      },
      {
        heading: "Beginner Tips",
        body: "Start seated with a back-supported bench if standing balance feels unstable, and use light dumbbells first — the overhead position exposes shoulder mobility limits quickly.",
      },
    ],
    keyPoints: [
      "Press straight up, not forward",
      "Keep your ribs down — avoid arching the lower back",
      "Full lockout overhead, every rep",
    ],
    commonMistakes: ["Excessive lower-back arch", "Elbows flaring too wide", "Partial lockout"],
    beginnerTips: ["Try seated presses first for stability", "Start with dumbbells to build shoulder mobility"],
    related: ["barbell-bench-press", "lat-pulldown", "how-to-warm-up"],
  },

  {
    slug: "lat-pulldown",
    title: "How to Perform a Lat Pulldown Correctly",
    category: "back",
    difficulty: "beginner",
    readTime: 6,
    heroImage: unsplash("photo-1534872850130-5355701fcc89", 2000),
    intro:
      "The lat pulldown is one of the best beginner-friendly ways to build a wider, stronger back before working up to bodyweight pull-ups.",
    sections: [
      {
        heading: "What Is the Lat Pulldown?",
        body: "The lat pulldown is a cable machine exercise where you pull a bar down toward your chest from an overhead position, seated with your thighs locked under a pad.",
      },
      {
        heading: "Muscles Involved",
        body: "The latissimus dorsi (lats) are the primary mover, with your biceps and rear shoulders assisting the pull, and your core keeping your torso stable against the resistance.",
        image: unsplash("photo-1591940806652-c400764a8da8", 1400),
      },
      {
        heading: "Starting Position",
        body: "Sit with your thighs secured under the pad, grip the bar slightly wider than shoulder width, and lean back very slightly — just enough to keep the bar path clear of your face.",
      },
      {
        heading: "How to Perform the Movement",
        body: "Pull the bar down toward your upper chest by driving your elbows down and back, squeezing your shoulder blades together at the bottom. Let the bar rise back up under control until your arms are fully extended.",
        image: unsplash("photo-1694192714423-c420d00b9928", 1400),
      },
      {
        heading: "What One Complete Repetition Looks Like",
        body: "One rep is pulling the bar from a full overhead arm extension down to your upper chest, then returning it under control back to full extension — using your back muscles the whole way, not momentum.",
      },
      {
        heading: "Common Mistakes",
        body: "Leaning back too far and turning the pull into a row, using momentum to yank the bar down, and not letting the weight fully return to the top are the most common form breakdowns.",
      },
      {
        heading: "Beginner Tips",
        body: "Start with a weight light enough that you feel your back doing the work, not your arms — if your biceps are burning more than your back, the weight is likely too heavy.",
      },
    ],
    keyPoints: [
      "Pull with your elbows, not just your hands",
      "Minimal backward lean — this isn't a row",
      "Full range: full arm extension at the top",
    ],
    commonMistakes: ["Excessive backward lean", "Using momentum instead of control", "Cutting the top range short"],
    beginnerTips: ["Focus on feeling your back muscles work, not your arms", "Keep reps slow and controlled"],
    related: ["deadlift", "bicep-curl", "sets-reps-rest"],
  },

  {
    slug: "bicep-curl",
    title: "How to Perform a Bicep Curl Correctly",
    category: "arms",
    difficulty: "beginner",
    readTime: 5,
    heroImage: unsplash("photo-1581009146145-b5ef050c2e1e", 2000),
    intro:
      "The bicep curl is a simple isolation movement, but strict form makes the difference between building real arm strength and just swinging weight around.",
    sections: [
      {
        heading: "What Is the Bicep Curl?",
        body: "The bicep curl is an isolation exercise that bends the elbow to lift a weight — a dumbbell, barbell, or cable — from a straight-arm position up toward your shoulder.",
      },
      {
        heading: "Muscles Involved",
        body: "The biceps brachii is the primary target, with your forearms assisting the grip throughout the movement.",
        image: unsplash("photo-1659614871735-e133639e4b28", 1400),
      },
      {
        heading: "How to Perform the Movement",
        body: "Stand tall with the weight at your sides, elbows close to your torso. Curl the weight up by bending only at the elbow — your upper arm shouldn't swing forward or back. Lower it back down under control to a full extension.",
        image: unsplash("photo-1606889464198-fcb18894cf50", 1400),
      },
      {
        heading: "What One Complete Repetition Looks Like",
        body: "One rep is a full curl from a straight arm at the bottom to a full contraction near the shoulder, then back down under control to a straight arm again — no swinging the weight up with your back or shoulders.",
      },
      {
        heading: "Common Mistakes",
        body: "Swinging the torso to generate momentum, letting the elbows drift forward, and only using the top half of the range of motion are the most common issues.",
      },
      {
        heading: "Beginner Tips",
        body: "Curl in front of a mirror to check that your elbow stays pinned at your side throughout — if it's moving, the weight is probably too heavy.",
      },
    ],
    keyPoints: ["Elbows stay pinned at your sides", "Full range: straight arm to full contraction", "No torso swing"],
    commonMistakes: ["Using body momentum to swing the weight up", "Elbows drifting forward"],
    beginnerTips: ["Check your form in a mirror", "Lower the weight if you need to swing to complete a rep"],
    related: ["tricep-pushdown", "shoulder-press", "sets-reps-rest"],
  },

  {
    slug: "tricep-pushdown",
    title: "How to Perform a Tricep Pushdown Correctly",
    category: "arms",
    difficulty: "beginner",
    readTime: 5,
    heroImage: unsplash("photo-1604480133080-602261a680df", 2000),
    intro:
      "The tricep pushdown isolates the muscle on the back of your upper arm — a key player in every pressing movement you do, from bench press to push-ups.",
    sections: [
      {
        heading: "What Is the Tricep Pushdown?",
        body: "The tricep pushdown is a cable machine isolation exercise where you extend your elbows to push a bar or rope attachment down from chest height to full arm extension.",
      },
      {
        heading: "Muscles Involved",
        body: "The triceps brachii on the back of the upper arm is the primary target, working through elbow extension.",
        image: unsplash("photo-1604480133435-25b86862d276", 1400),
      },
      {
        heading: "How to Perform the Movement",
        body: "Stand facing the cable machine with elbows pinned at your sides and bent to about 90 degrees. Push the attachment down by straightening your elbows fully, then let it rise back up under control without letting your elbows drift away from your body.",
        image: unsplash("photo-1507398941214-572c25f4b1dc", 1400),
      },
      {
        heading: "What One Complete Repetition Looks Like",
        body: "One rep is extending from a bent elbow at roughly 90 degrees to a fully straight arm at the bottom, then returning under control back to the starting bend — elbows staying fixed at your sides the entire time.",
      },
      {
        heading: "Common Mistakes",
        body: "Letting the elbows drift forward or flare outward, using body weight to lean into the movement, and stopping short of full extension are the most common form breaks.",
      },
      {
        heading: "Beginner Tips",
        body: "Keep the movement slow and controlled — pushdowns are easy to turn into a momentum exercise if the weight is too heavy.",
      },
    ],
    keyPoints: ["Elbows stay fixed at your sides", "Full extension at the bottom", "Control the return, don't let it snap back"],
    commonMistakes: ["Elbows drifting away from the torso", "Leaning body weight into the movement"],
    beginnerTips: ["Keep tempo slow on both the push and the return", "Use light weight until the elbow position feels locked in"],
    related: ["bicep-curl", "barbell-bench-press", "sets-reps-rest"],
  },

  {
    slug: "plank",
    title: "How to Perform a Plank Correctly",
    category: "core",
    difficulty: "beginner",
    readTime: 5,
    heroImage: unsplash("photo-1714646442330-9068099f5521", 2000),
    intro:
      "The plank builds core stability without a single rep of spinal flexion — it's one of the safest, most effective ways to train the muscles that protect your back in every other lift.",
    sections: [
      {
        heading: "What Is the Plank?",
        body: "The plank is an isometric (static-hold) exercise where you support your body in a straight line on your forearms and toes, holding the position for time rather than counting reps.",
      },
      {
        heading: "Muscles Involved",
        body: "The rectus abdominis and obliques do the primary work, with your glutes, shoulders, and lower back assisting to keep your whole body rigid.",
        image: unsplash("photo-1592334628151-36869c12ad0e", 1400),
      },
      {
        heading: "How to Perform the Movement",
        body: "Rest on your forearms and toes with elbows under your shoulders. Squeeze your glutes and brace your core so your body forms a straight line from head to heels — no sagging hips, no piked-up hips.",
        image: unsplash("photo-1518644961665-ed172691aaa1", 1400),
      },
      {
        heading: "What a Good Hold Looks Like",
        body: "A quality plank holds a straight line from shoulders to ankles the entire time. The moment your hips sag or your lower back starts to ache, the set is effectively over — quality matters far more than duration.",
      },
      {
        heading: "Breathing",
        body: "Keep breathing steadily throughout the hold. Holding your breath raises your heart rate unnecessarily and makes it harder to maintain the brace over time.",
      },
      {
        heading: "Common Mistakes",
        body: "Letting the hips sag toward the floor, piking the hips up too high, and holding your breath are the three most common plank mistakes — all of them reduce how much your core is actually working.",
      },
      {
        heading: "Beginner Tips",
        body: "Start with shorter holds (15-20 seconds) done well rather than a long hold with poor form. Build duration gradually as your straight-line position gets easier to maintain.",
      },
    ],
    keyPoints: ["Straight line from shoulders to ankles", "Keep breathing throughout the hold", "Quality over duration"],
    commonMistakes: ["Hips sagging toward the floor", "Hips piked too high", "Holding your breath"],
    beginnerTips: ["Start with short, well-formed holds", "Stop the set the moment your hips sag"],
    related: ["sets-reps-rest", "how-to-warm-up"],
  },

  {
    slug: "what-is-a-rep",
    title: "What Does One Complete Rep Look Like?",
    category: "fundamentals",
    difficulty: "beginner",
    readTime: 4,
    heroImage: unsplash("photo-1558611848-73f7eb4001a1", 2000),
    intro:
      "\"Rep\" is short for repetition — one full cycle of an exercise's movement, from the starting position, through the working range, and back again.",
    sections: [
      {
        heading: "Why Range of Motion Matters",
        body: "A rep only counts as complete when it covers the full intended range of motion for that exercise — a half-depth squat or a bench press that stops three inches short trains a smaller slice of the muscle and doesn't build the same strength.",
      },
      {
        heading: "The Two Halves of a Rep",
        body: "Most reps have an eccentric phase (lowering or lengthening under control) and a concentric phase (lifting or contracting). Both matter — controlling the eccentric phase is often where the real muscle-building work happens.",
        image: unsplash("photo-1548690312-e3b507d8c110", 1400),
      },
      {
        heading: "Why Consistency Matters More Than Speed",
        body: "Rushing through reps to finish a set faster usually means cutting range of motion or losing control on the way down. A slower, complete rep is worth more than a fast, partial one.",
      },
    ],
    keyPoints: ["A rep = full range of motion, both directions", "Control the lowering phase, not just the lift", "Quality reps beat fast, partial ones"],
    beginnerTips: ["Focus on completing full range before adding weight", "Slow down the lowering phase of any lift you're learning"],
    related: ["barbell-bench-press", "back-squat", "sets-reps-rest"],
  },

  {
    slug: "how-to-warm-up",
    title: "How to Warm Up Before Lifting",
    category: "fundamentals",
    difficulty: "beginner",
    readTime: 5,
    heroImage: unsplash("photo-1649888381057-d5d03c105f82", 2000),
    intro:
      "A good warm-up isn't just stretching — it's preparing your joints, muscles, and nervous system for the specific movements you're about to do.",
    sections: [
      {
        heading: "Why Warming Up Matters",
        body: "Warming up raises your body temperature, increases blood flow to your muscles, and rehearses the movement patterns you're about to load — all of which lower injury risk and improve performance on your working sets.",
      },
      {
        heading: "General Warm-Up",
        body: "Start with 5-10 minutes of light cardio (brisk walk, bike, or rower) to raise your heart rate and body temperature before you touch any weights.",
        image: unsplash("photo-1609377375722-46264cf88939", 1400),
      },
      {
        heading: "Movement-Specific Warm-Up",
        body: "Before your first working set, perform a few lighter sets of the same exercise, gradually increasing the weight. If you're squatting 100 lbs today, warm up with the empty bar, then 50 lbs, then 75 lbs, before your first real set.",
      },
      {
        heading: "Beginner Tips",
        body: "Don't skip the warm-up when you're short on time — trim your working sets instead. A rushed cold first set is when most avoidable strains happen.",
      },
    ],
    keyPoints: ["Raise your heart rate before you touch weights", "Warm up with lighter sets of the SAME exercise", "Never skip warm-up sets to save time"],
    beginnerTips: ["5-10 minutes of light cardio is enough to start", "Use 2-3 ramp-up sets before your first working set"],
    related: ["what-is-a-rep", "back-squat", "barbell-bench-press"],
  },

  {
    slug: "sets-reps-rest",
    title: "Understanding Sets, Reps, Rest and Starting Weight",
    category: "fundamentals",
    difficulty: "beginner",
    readTime: 6,
    heroImage: unsplash("photo-1706029831361-0d66343059c7", 2000),
    intro:
      "Every workout is built from the same three building blocks: sets, reps, and rest. Understanding how they fit together makes any program easier to follow.",
    sections: [
      {
        heading: "Reps and Sets",
        body: "A rep is one full repetition of a movement. A set is a group of reps performed back-to-back without stopping. \"3 sets of 10\" means you perform 10 reps, rest, then repeat that two more times.",
      },
      {
        heading: "How Much Rest Do You Need?",
        body: "Shorter rests (30-60 seconds) suit lighter, higher-rep work. Heavier compound lifts like squats and deadlifts usually need 2-3 minutes between sets so you can perform the next set with full effort.",
        image: unsplash("photo-1573858129683-59f4d9c445d9", 1400),
      },
      {
        heading: "Choosing a Starting Weight",
        body: "Pick a weight where the last 1-2 reps of a set feel genuinely challenging, but your form doesn't break down. If you can easily do more than your target reps with room to spare, the weight is too light. If your technique falls apart before you hit your target reps, it's too heavy.",
      },
      {
        heading: "It's Fine to Adjust Mid-Workout",
        body: "Your first set is a test. If it felt too easy or too hard, adjust the weight for your next set — there's no rule that says every set has to use the same load while you're still learning your baseline.",
      },
    ],
    keyPoints: [
      "Set = a group of reps done together without stopping",
      "Rest longer for heavy compound lifts, shorter for lighter work",
      "The right weight challenges your last 1-2 reps without breaking form",
    ],
    beginnerTips: ["Treat your first set as a form and weight check", "Don't be afraid to adjust weight between sets"],
    related: ["what-is-a-rep", "progressive-overload-beginner-session"],
  },

  {
    slug: "progressive-overload-beginner-session",
    title: "Progressive Overload and Structuring Your First Sessions",
    category: "fundamentals",
    difficulty: "beginner",
    readTime: 7,
    featured: true,
    heroImage: unsplash("photo-1576678927484-cc907957088c", 2000),
    intro:
      "Progressive overload is the single principle behind almost all long-term strength and muscle gains: gradually asking your body to do a little more over time.",
    sections: [
      {
        heading: "What Is Progressive Overload?",
        body: "Progressive overload means gradually increasing the demand on your muscles over time — more weight, more reps, more sets, or better technique on the same load. Without it, your body has no reason to keep adapting.",
      },
      {
        heading: "Simple Ways to Apply It",
        body: "The easiest beginner approach: once you can complete all your target sets and reps with good form, add a small amount of weight next session. If you stall, hold the weight steady and focus on adding a rep or improving your form first.",
        image: unsplash("photo-1722925541142-5db2668ca492", 1400),
      },
      {
        heading: "Structuring a Beginner Gym Session",
        body: "A simple, effective beginner session: 5-10 minutes warm-up, 1-2 main compound lifts (like squat or bench press) for 3 sets, 2-3 supporting exercises (like lat pulldown or shoulder press) for 2-3 sets, and a short core finisher like planks.",
      },
      {
        heading: "Avoiding the Most Common Beginner Mistakes",
        body: "New lifters most often go wrong by adding weight too fast before technique is solid, skipping warm-ups to save time, comparing their progress to more experienced lifters, and training the same muscles too often without enough recovery between sessions.",
        image: unsplash("photo-1620188467120-5042ed1eb5da", 1400),
      },
      {
        heading: "Patience Pays Off",
        body: "Strength built slowly with good technique lasts. Chasing heavier weight before your form is ready is the fastest way to stall out or get hurt — small, consistent progress beats fast, reckless progress every time.",
      },
    ],
    keyPoints: [
      "Add difficulty gradually — weight, reps, or better form",
      "Master form before chasing heavier weight",
      "1-2 main lifts + 2-3 supporting exercises is plenty for a beginner session",
    ],
    commonMistakes: ["Adding weight before technique is solid", "Skipping warm-ups", "Training the same muscles without enough recovery"],
    beginnerTips: ["Track your weights so you know when to progress", "Consistency over months matters more than any single session"],
    related: ["sets-reps-rest", "how-to-warm-up", "back-squat"],
  },
];

export function getArticleBySlug(slug) {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getRelatedArticles(article) {
  return (article.related || [])
    .map((slug) => getArticleBySlug(slug))
    .filter(Boolean);
}
