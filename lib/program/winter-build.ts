/**
 * The Winter Build — 16-week off-season throwing + strength program.
 *
 * Throwing:  Driveline Baseball — Hacking the Kinetic Chain (2017),
 *            8-Week On-Ramp (2016), Ballistic Training Methods (2014).
 *            Where those conflict, the 2017 material governs.
 * Strength:  Champion Physical Therapy + Performance — 12-Week Youth
 *            Advanced Baseball Strength Program.
 *
 * Kept as typed constants rather than Sanity documents: the program is
 * authored once a year by a developer, so version control beats a CMS.
 * Move it into Sanity the day a non-developer needs to edit it.
 */

export type Ball = [color: string, label: string];

export type Item = {
  nm: string;
  dose: string;
  cue?: string;
  balls?: Ball[];
  pair?: string;
};

export type Block = {
  t: string;
  n?: string;
  rpe?: string;
  body?: string;
  note?: string;
  cue?: string;
  items?: Item[];
};

export type Video = { u: string; s: string; t: string };

export type Movement = {
  k: string | null;
  n: string;
  c: string;
  d: string;
  m: string;
};

export type MovementGroup = { g: string; items: Movement[] };

/* ------------------------------------------------------------------ */
/* Videos — every entry verified by fetching the URL and reading back  */
/* the actual title and channel. `s` is the real publisher.            */
/* ------------------------------------------------------------------ */
export const VIDEOS: Record<string, Video> = {
  pivot: { u: "https://www.youtube.com/watch?v=espdyF-BEUU", s: "Driveline", t: "Pivot Pickoff Throws — Slow Motion / High-Speed" },
  reverse: { u: "https://www.youtube.com/watch?v=vQhRkZ1iAVQ", s: "RPP Baseball", t: "Reverse Throws with Plyo Balls for Pitchers" },
  rocker: { u: "https://www.youtube.com/watch?v=W-62XiCjsjI", s: "STRONGEIGHT", t: "Plyo Ball Series — Rocker Throws" },
  rollin: { u: "https://www.youtube.com/watch?v=25XKd8Z9N50", s: "STRONGEIGHT", t: "Plyo Ball Series — Roll In Throws" },
  walking: { u: "https://www.youtube.com/watch?v=1bwvha23-Fc", s: "Tread Athletics", t: "Mastering the Walking Windup" },
  plyoOverview: { u: "https://www.youtube.com/watch?v=wxLGnVhzCh4", s: "Driveline", t: "Driveline Plyocare Balls" },
  pulldown: { u: "https://www.youtube.com/watch?v=2agC6NeYNUM", s: "Driveline", t: "What are Pulldowns / Run and Guns?" },
  underload: { u: "https://www.youtube.com/watch?v=vzbYILuv2zM", s: "Driveline", t: "Underload Velocity Pulldowns" },
  veloDay: { u: "https://www.youtube.com/watch?v=s33TYFYoUoA", s: "Driveline", t: "Full Velocity Day w/ Pros" },
  rebounders: { u: "https://www.youtube.com/watch?v=FNq_6uBOeMI", s: "Driveline", t: "Force Acceptance Rebounders w/ PlyoCare Balls" },
  recoverySeries: { u: "https://www.youtube.com/watch?v=28k_vFAHfMI", s: "Driveline", t: "Pitcher Recovery Training Series" },
  wwPlaylist: { u: "https://www.youtube.com/playlist?list=PLd6199Y7F_-SXhHBQuJoa-ORKXdBy_vAk", s: "Peter Botelho", t: "Driveline Wrist Weight Exercises (playlist)" },
  wwPron: { u: "https://www.youtube.com/watch?v=CGWMrwHSpmI", s: "Ron Wuenstel", t: "Wrist Weight Pronation Swings" },
  wwCuban: { u: "https://www.youtube.com/watch?v=VkWLndOaG6k", s: "Ron Wuenstel", t: "Wrist Weight Cuban Press" },
  shoulderTube: { u: "https://www.youtube.com/watch?v=d1JEUGJBjaQ", s: "Tread Athletics", t: "Shoulder Tube Tutorial — 2 Minute Arm Warm-Up" },
  jbands: { u: "https://www.youtube.com/watch?v=TWGb7k_PAAo", s: "Tread Athletics", t: "Jaeger Sports J-Band Series" },
  waiter: { u: "https://www.youtube.com/watch?v=NzrqaRCF5ng", s: "ARM Pitching Development", t: "Waiter Walks for Baseball Throwers" },
  dynWarm: { u: "https://drivelinebaseball.com/blogs/blog/baseball-dynamic-warm-up", s: "Driveline", t: "Baseball Dynamic Warm Up (article)" },
  plyoRoutine: { u: "https://drivelinebaseball.com/blogs/blog/plyo-velocity-weighted-balls-replication", s: "Driveline", t: "Driveline Plyo Ball Routine (article)" },
};

/* ------------------------------------------------------------------ */
/* Movement library                                                    */
/* ------------------------------------------------------------------ */
export const LIB: MovementGroup[] = [
  {
    g: "Plyo ball drills",
    items: [
      { k: "reverse", n: "Reverse Throws", c: "Overload standard plyo drill", d: "Kneel on the throwing-side knee, torso stacked. Create momentum forward and drive the shoulder and elbow back through your natural arm slot. Ball hits the wall at head height, directly behind you. Trains the posterior shoulder to accept the force higher velocity produces.", m: "Don't start from a dead stop with the ball on the ground — start upright and reach down to build tempo. Keep the lead foot planted; if it rolls over you're rotating at the hips instead of the t-spine." },
      { k: "pivot", n: "Pivot Pickoff Throws", c: "Overload standard plyo drill · most technical", d: "Throwing side perpendicular to the target, counter-rotate so the torso faces away, throwing hand hanging back and supinated. Fold the glove arm down, then drive the wrist over the elbow. Ball hits the wall at head height.", m: "Leading with the hand and punching the ball at the target. The trunk throws the weight, not the arm." },
      { k: "rocker", n: "Rocker Throws", c: "Varied standard plyo drill", d: "Feet near stride length, front foot slightly closed. Rock forward, then back, then throw and let the back leg come through. Rotate around a braced — not flexed — front leg. Primary drill for fixing lead-leg blocking.", m: "Base too narrow, lead foot pointed the wrong way, or center of gravity too high. All balls hit the wall at eye level." },
      { k: "rollin", n: "Roll-In Throws", c: "Overload standard plyo drill", d: "Face the target, ball at waist level. Walking step with the throwing-side leg, drive into foot strike, toes pointed at the target. Drive the arm straight back into scap retraction — no arm swing. As the stride foot lands, fold the glove arm and deliver.", m: "Actively planting the back foot sideways. Stay linear — think 'throwing on a walk,' like a middle infielder on the run." },
      { k: "walking", n: "Walking Windup Throws", c: "Varied standard plyo drill · least constrained", d: "Two steps toward the throwing lane at an angle, plant the back foot, lift the lead leg, redirect momentum at the target, throw as athletically as you can. Blends everything the other drills taught into a full throw.", m: "Treating 'windup' as a cue to pause at max leg lift. Throw it like you're holding a runner who's stealing." },
      { k: "plyoRoutine", n: "Scap-Retraction Throws", c: "Overload specialized plyo drill", d: "For arm actions dominated by the hand traveling toward second base. Start like a roll-in, but the first move with the throwing arm is taking the elbow back posteriorly — like a single-arm row — instead of letting the hand travel back.", m: "Feels choppy at first. That's fine; the end product is a cleaner arm path." },
      { k: "plyoRoutine", n: "Step-Back Throws", c: "Varied specialized plyo drill", d: "Replacement for walking windups once those are mastered. Face glove-side to target, small step back, sink into the back leg ('sitting in a chair'), let the lead leg cross slightly, then swing it aggressively at the target while extending the back leg.", m: "Applying force upward instead of toward the target. Spread the floor, don't jump." },
      { k: "plyoOverview", n: "Plyo Ball Weights", c: "Reference", d: "100g grey · 150g yellow · 225g red · 450g blue · 1 kg green · 2 kg black. The lighter four are the drill balls for rockers and walking windups; green and black are the overload balls for reverse throws and pivot pickoffs.", m: "" },
    ],
  },
  {
    g: "Weighted baseballs",
    items: [
      { k: "pulldown", n: "Pulldowns / Run and Gun", c: "Max intent · velocity day", d: "Running start into a net, one-way, as hard as you can throw. Cover about 10 yards. Bank in from your glove side so you finish sideways rather than turning 90 degrees at the last second.", m: "Running too fast to sequence. You're running throws, not throwing runs." },
      { k: "underload", n: "Underload Throws (4 and 3 oz)", c: "Max intent · end of velocity day", d: "Same technique, lighter ball. The arm moves faster than it can with a regulation baseball, training rate of force development. Goes last because it's the least constrained throw you'll make.", m: "The 3 oz is where arm speed spikes and proprioception drops. If the arm slot changes, stop for the day." },
      { k: null, n: "Weighted-Ball Long Toss", c: "Sub-80% · extension phase only", d: "Start 30–45 ft with a 9 or 11 oz, throwing lightly until your partner is at 75–90 ft. Switch to a 6 or 7 oz and shuffle out to 175–200 ft. Pick up a baseball for the rest to max distance. Coming back: baseball to about 60% of max distance, 4–6 compression throws, then a 4 oz for 3–5 more until 80–100 ft.", m: "Weighted balls in long toss go out on an arc, under 80% effort. This is not a pulldown." },
    ],
  },
  {
    g: "Wrist weights",
    items: [
      { k: "wwPron", n: "Pronated Swings", c: "Warm-up · wrist weight series #1", d: "Arms at your sides, slight bend at the elbows, palms up. Swing the hands up to about neck-to-mouth height, then rotate palms-up to thumbs-down without extending or contracting the arms. Let gravity bring them down and use that momentum for the next rep.", m: "Trying to control the weights on the way down." },
      { k: "wwPlaylist", n: "Two-Arm Throws", c: "Warm-up · wrist weight series #2", d: "Elbows up, hands beside the ears, palms facing the shoulders. Slightly raise the chest, drive the weights over the top of the elbows while extending at the elbow and pronating. Pronation happens straight in front of the body at about eye level.", m: "Pronating toward the sky or the ground. Straight ahead, eye level." },
      { k: "wwCuban", n: "Modified Cuban Press", c: "Warm-up · wrist weight series #3", d: "Start in the 'inverted goalpost' — hands hanging, palms facing behind you, elbows at shoulder height. Keeping 90 degrees at the elbow, rotate up to high-cocked while supinating, press overhead, then reverse the sequence back.", m: "" },
      { k: "wwPlaylist", n: "Wrist-Weight Pivot Pickoffs", c: "Warm-up · wrist weight series #4", d: "Same movement as the plyo pivot pickoff, holding the wrist weight. Counter-rotate, lead with the elbow, let the trunk throw the weight, pronate over the top of the elbow. Do not follow through across the body.", m: "Punching with the hand instead of rotating with the trunk. A 5 kg weight in external rotation simulates what the arm feels at layback — that's the whole point of the series." },
    ],
  },
  {
    g: "Warm-up",
    items: [
      { k: "dynWarm", n: "Full Dynamic Warm-Up", c: "Every throwing day, first", d: "General body-temperature work before anything specific. Driveline's own sequence is linked.", m: "" },
      { k: "jbands", n: "J-Band Routine", c: "Warm-up and recovery", d: "Jaeger Sports band series, 10 reps per exercise. Twice on throwing days — once in warm-up, once in recovery.", m: "" },
      { k: null, n: "Foam Roll", c: "Warm-up", d: "2–3 passes per body part. Calves, quads, hamstrings, IT band, hip flexors, t-spine, lat, posterior shoulder, pecs.", m: "" },
      { k: null, n: "Lacrosse Ball Rollout", c: "Warm-up", d: "Roughly 20 seconds per body part, or to tolerance. Targets what the foam roller is too broad to reach.", m: "" },
      { k: "shoulderTube", n: "Shoulder Tube", c: "Warm-up and recovery", d: "Oscillation work for dynamic stabilization, 10 seconds per exercise.", m: "" },
    ],
  },
  {
    g: "Recovery",
    items: [
      { k: "rebounders", n: "Standing Rebounders", c: "Recovery · core exercise", d: "Plyo ball into a mini-trampoline, standing close, feet either side of a leg. Raise the arm elbow-up, palm by the ear, then unwind downward into the tramp. Catch the rebound with the arm extended at waist height or below, resisting the force pushing the arm back.", m: "Pushing the ball, or unwinding with a supinated hand like a yo-yo." },
      { k: "recoverySeries", n: "Standing Upward Tosses", c: "Recovery · rebounder substitute", d: "Glove hand braced on the chest, throwing arm out to the side at shoulder height, internally rotated. Externally rotate and throw the ball straight up, then catch it by internally rotating — decelerate over about a second.", m: "Catching it too early. Let it drop past your fingertips so the catch is a decelerating action." },
      { k: "recoverySeries", n: "Side-Lying ER Tosses", c: "Recovery", d: "Lie on the glove-side ribcage, head propped. Throwing elbow against your side, externally rotate to toss the ball up, catch and decelerate on the way down.", m: "" },
      { k: "recoverySeries", n: "Band Pullaparts — Reverse Scap", c: "Recovery", d: "Band overhead in both hands. Pull down and back across the top of the upper back, driving the elbows down and tucking them back. 10 reps per set.", m: "" },
      { k: "recoverySeries", n: "Band Pullaparts — Anterior", c: "Recovery", d: "Band in front, palms down, arms straight. Pull apart until it touches your chest. Don't lose tension between reps. Both 45-degree diagonals plus horizontal, 10 each — 30 total.", m: "" },
      { k: "recoverySeries", n: "No Money Drill", c: "Recovery", d: "Band in front, palms up, elbows tucked to your sides. Spread the band by externally rotating at the shoulder. Do not let the elbows drift away from the body.", m: "Making it big. Distance traveled is not the point." },
      { k: "waiter", n: "Waiter Walks", c: "Recovery", d: "Bottoms-up kettlebell grip, elbow at the side, weight overhead at shoulder height. Walk about 15–20 yards each direction keeping the wrist locked and shoulders level. If the weight tips, stop and reset.", m: "" },
    ],
  },
  {
    g: "Mound work",
    items: [
      { k: "plyoRoutine", n: "Mound Blending", c: "Weeks 15–16", d: "Plyo drills on a mound slope instead of flat ground, then a low volume of pitches. Blends the patterns you built on flat ground onto a different angle, gradually.", m: "" },
      { k: null, n: "Flatground Command", c: "Weeks 15–16", d: "Low-RPE day. Plyo circuit plus 15–25 pitches of flatground, mixing your whole arsenal. Work on feel without taxing you before mound work the next day.", m: "" },
      { k: "veloDay", n: "Mound Velocity", c: "Week 16", d: "Fastballs off the mound as hard as possible, no regard for balls or strikes. Three sets of five with a break between. Blends pulldown intent with the patterns you built all winter.", m: "" },
    ],
  },
];

/* Umbrella entries used by day cards that name a whole series in one row.
   Not shown in the movement library; they exist only for inline lookup. */
export const EXTRA: Movement[] = [
  { k: "wwPlaylist", n: "Wrist Weight Series", c: "Warm-up · four exercises, in order", d: "Pronated Swings → Two-Arm Throws → Modified Cuban Press → Wrist-Weight Pivot Pickoffs. Held loosely in the fingertips and thrown ballistically, not gripped and controlled. Don't fight them on the way down — let gravity bring the arms back and use that momentum to start the next rep.", m: "Gripping tight. Start every block around 70% effort and work up as the weeks pass." },
  { k: "recoverySeries", n: "Band Pullaparts", c: "Recovery · three variations, 10 reps each", d: "Reverse Scap (band overhead, pull down and back across the upper back) → Anterior (band in front, palms down, pull to the chest on both 45° diagonals and the horizontal) → No Money Drill (elbows tucked, palms up, spread the band by externally rotating). Undoes the rolled-forward posture throwing creates.", m: "Losing tension between reps on the anterior version, and letting the elbows drift off the ribs on No Money." },
  { k: "pulldown", n: "Weighted Ball Throws", c: "Max intent · into a net", d: "Running start into a net, one-way, as hard as you can throw. First throw at each new weight is 80% to set your footwork; everything after is max. Cover about 10 yards and bank in from your glove side so you finish sideways.", m: "Running too fast to sequence, and throwing to a partner. Nobody catches a max-effort 7 oz in the palm." },
  { k: null, n: "Chil's Pose Breathing + Deadbug", c: "Warm-up · the two RAMP items kept on throwing days", d: "Chil's Pose breathing: quadruped, sit the hips back to the heels, exhale fully and let the ribs drop — 5 breaths. Deadbug: on your back, arms up, knees at 90, lower opposite arm and leg while keeping the low back flat — 5 each side.", m: "Arching off the floor on the deadbug. If the back lifts, shorten the range." },
];

const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

const MOVE: Record<string, Movement> = {};
LIB.forEach((g) => g.items.forEach((it) => { MOVE[normalize(it.n)] = it; }));
EXTRA.forEach((it) => { MOVE[normalize(it.n)] = it; });
// Day-card labels that point at an existing entry under a different name.
(["5 oz regulation", "6 oz", "7 oz", "4 oz", "3 oz"] as const).forEach((a) => {
  MOVE[normalize(a)] = MOVE[normalize("Weighted Ball Throws")];
});

export function lookupMovement(name: string): Movement | null {
  return MOVE[normalize(name)] ?? null;
}

/* ------------------------------------------------------------------ */
/* Session blocks                                                      */
/* ------------------------------------------------------------------ */
const CHIL: Item = { nm: "Chil's Pose Breathing + Deadbug", dose: "1 × 5 / 5ea", cue: "The two RAMP items kept on throwing days" };

const WU: Block = { t: "Warm-Up", n: "1", items: [
  { nm: "Full Dynamic Warm-Up", dose: "—" },
  { nm: "Foam Roll", dose: "2–3 passes" },
  { nm: "J-Band Routine", dose: "1 × 10 each" },
  { nm: "Wrist Weight Series", dose: "1 × 10 each" },
  { nm: "Shoulder Tube", dose: "10s each" },
  { nm: "Lacrosse Ball Rollout", dose: "~20s per part" },
  CHIL,
]};

const WU_A: Block = { t: "Warm-Up", n: "1", items: [
  { nm: "Full Dynamic Warm-Up", dose: "—" },
  { nm: "Foam Roll", dose: "2–3 passes" },
  { nm: "J-Band Routine", dose: "1 × 10 each" },
  { nm: "Wrist Weight Series", dose: "1 × 5 @ 70%", cue: "Lighter first two weeks — learn the arm path before you add effort" },
  { nm: "Shoulder Tube", dose: "10s each" },
  { nm: "Lacrosse Ball Rollout", dose: "~20s per part" },
  CHIL,
]};

const WU_B: Block = { t: "Warm-Up", n: "1", items: [
  { nm: "Full Dynamic Warm-Up", dose: "—" },
  { nm: "Foam Roll", dose: "2–3 passes" },
  { nm: "J-Band Routine", dose: "1 × 10 each" },
  { nm: "Wrist Weight Series", dose: "1 × 10 @ 80%" },
  { nm: "Shoulder Tube", dose: "10s each" },
  { nm: "Lacrosse Ball Rollout", dose: "~20s per part" },
  CHIL,
]};

const REC: Block = { t: "Arm Recovery", n: "5",
  note: "Start within 30 minutes of your last throw — before you lift. The window is time-sensitive; the lift isn't.",
  items: [
    { nm: "J-Band Routine", dose: "1 × 10 each" },
    { nm: "Standing Rebounders", dose: "2 × 10", balls: [["green", "1 kg"], ["black", "2 kg"]], cue: "Upward tosses if you don't have a mini-tramp" },
    { nm: "Band Pullaparts", dose: "2 × 15", cue: "Reverse scap, anterior, no money" },
    { nm: "Waiter Walks", dose: "2 × ~20 yd" },
    { nm: "Side-Lying ER Tosses", dose: "2 × 10", balls: [["black", "2 kg"], ["green", "1 kg"]] },
    { nm: "Marc Pro", dose: "15–30 min", cue: "If you have access — skip if not" },
  ]};

const FOUR: Ball[] = [["blue", "blue"], ["red", "red"], ["yellow", "yellow"], ["grey", "grey"]];

const PLYO: Record<string, Block> = {
  A: { t: "Plyo Ball Program", n: "2", rpe: "Submaximal — learning the pattern", items: [
    { nm: "Reverse Throws", dose: "2 × 10", balls: [["green", "1 kg"]] },
    { nm: "Pivot Pickoff Throws", dose: "2 × 10", balls: [["green", "1 kg"]] },
  ]},
  B: { t: "Plyo Ball Program", n: "2", rpe: "Submaximal", items: [
    { nm: "Reverse Throws", dose: "2 × 10 each", balls: [["black", "2 kg"], ["green", "1 kg"]] },
    { nm: "Pivot Pickoff Throws", dose: "2 × 10 each", balls: [["black", "2 kg"], ["green", "1 kg"]] },
    { nm: "Roll-In Throws", dose: "1 × 10", balls: [["blue", "450 g"]] },
  ]},
  C: { t: "Plyo Ball Program", n: "2", rpe: "Submaximal", items: [
    { nm: "Reverse Throws", dose: "2 × 10 each", balls: [["black", "2 kg"], ["green", "1 kg"]] },
    { nm: "Pivot Pickoff Throws", dose: "1 × 10 each", balls: [["black", "2 kg"], ["green", "1 kg"]] },
    { nm: "Roll-In Throws", dose: "1 × 10 each", balls: [["green", "1 kg"], ["blue", "450 g"]] },
    { nm: "Rocker Throws", dose: "1 × 4 each ball", balls: FOUR, cue: "In that order — blue, red, yellow, grey" },
    { nm: "Walking Windup Throws", dose: "1 × 4 each ball", balls: FOUR },
  ]},
  D: { t: "Plyo Ball Program", n: "2", rpe: "Submaximal", items: [
    { nm: "Reverse Throws", dose: "2 × 10 each", balls: [["black", "2 kg"], ["green", "1 kg"]] },
    { nm: "Pivot Pickoff Throws", dose: "1 × 10 each", balls: [["black", "2 kg"], ["green", "1 kg"]] },
    { nm: "Roll-In Throws", dose: "1 × 10 each", balls: [["green", "1 kg"], ["blue", "450 g"]] },
    { nm: "Rocker Throws", dose: "2 × 4 each ball", balls: FOUR },
    { nm: "Walking Windup Throws", dose: "2 × 4 each ball", balls: FOUR },
  ]},
  E: { t: "Plyo Ball Program", n: "2", rpe: "To max tolerance", items: [
    { nm: "Reverse Throws", dose: "2 × 10 each", balls: [["green", "1 kg"], ["black", "2 kg"]] },
    { nm: "Pivot Pickoff Throws", dose: "1 × 10 each", balls: [["green", "1 kg"], ["black", "2 kg"]] },
    { nm: "Roll-In Throws", dose: "1 × 10 each", balls: [["green", "1 kg"], ["blue", "450 g"]] },
    { nm: "Rocker Throws", dose: "3 × 1 each ball", balls: FOUR },
    { nm: "Walking Windup Throws", dose: "2 × 1 each ball", balls: FOUR },
  ]},
  EB: { t: "Plyo Ball Program", n: "2", rpe: "70–80% RPE", items: [
    { nm: "Reverse Throws", dose: "1 × 10 each", balls: [["green", "1 kg"], ["black", "2 kg"]] },
    { nm: "Pivot Pickoff Throws", dose: "1 × 10 each", balls: [["green", "1 kg"], ["black", "2 kg"]] },
    { nm: "Roll-In Throws", dose: "1 × 10 each", balls: [["green", "1 kg"], ["blue", "450 g"]] },
    { nm: "Rocker Throws", dose: "1 × 1 each ball", balls: FOUR },
    { nm: "Walking Windup Throws", dose: "2 × 1 each ball", balls: FOUR },
  ]},
  REC: { t: "Plyo Ball Program", n: "2", rpe: "No more than 60% RPE", items: [
    { nm: "Reverse Throws", dose: "2 × 10 each", balls: [["green", "1 kg"], ["black", "2 kg"]] },
    { nm: "Pivot Pickoff Throws", dose: "1 × 10 each", balls: [["green", "1 kg"], ["black", "2 kg"]] },
  ]},
};

const CATCH: Record<string, Block & { cp?: boolean }> = {
  A: { t: "Catch Play", n: "3", rpe: "Below 80%", body: "Extension only. Play catch below 80% effort with lots of loft under the ball. Use the 7 oz out to 90 feet, taking as many throws as you need to get loose, then switch to a regulation baseball and continue extending.", cp: false },
  B: { t: "Catch Play", n: "3", rpe: "Below 80% out, full intent back", body: "Extension with the 9 oz out to 90 feet, then a regulation baseball to max tolerance distance for the day. Then compression: throws on a line, moving in 5–10 feet with each one.", cp: true },
  C: { t: "Catch Play", n: "3", rpe: "Below 80% out, full intent back", body: "Extension with the 9 oz or 11 oz out to 90 feet, then a regulation baseball to max tolerance. Then compression, moving in 5–10 feet per throw.", cp: true },
  D: { t: "Catch Play", n: "3", rpe: "Below 80% out, full intent back", body: "Extension with the 11 oz out to 90 feet, then a regulation baseball to max tolerance. Then compression, moving in 5–10 feet per throw.", cp: true },
  FULL: { t: "Catch Play", n: "3", rpe: "Auto-regulated", body: "Full Jaeger long toss — extension to max tolerance distance for the day, then compression back in, finishing with 5–10 compression throws at 70–90 feet.", cp: true },
  EXT: { t: "Catch Play", n: "3", rpe: "Below 80%", body: "Extension phase only. Out to a comfortable distance with a loose arm, back in easy. No compression throws today.", cp: false },
  LIGHT: { t: "Light Catch", n: "3", rpe: "No more than 60%", body: "No more than 10 throws, easy. This is circulation, not training.", cp: false },
};

const WB: Record<string, Block> = {
  B: { t: "Weighted Ball Program", n: "4", rpe: "First throw at each weight 80%, rest max",
    note: "Throw into a net, one-way. Chart your top velocity at every weight.",
    items: [{ nm: "5 oz regulation", dose: "4 throws" }, { nm: "6 oz", dose: "4 throws" }, { nm: "4 oz", dose: "4 throws" }] },
  C: { t: "Weighted Ball Program", n: "4", rpe: "First throw at each weight 80%, rest max",
    note: "Note the second block of 5 oz — all four at 100%, no 80% throw. That's the translation set.",
    items: [{ nm: "5 oz regulation", dose: "4 throws" }, { nm: "6 oz", dose: "4 throws" }, { nm: "7 oz", dose: "4 throws" }, { nm: "5 oz regulation", dose: "4 throws · all 100%" }, { nm: "4 oz", dose: "4 throws" }] },
  D: { t: "Weighted Ball Program", n: "4", rpe: "First throw at each weight 80%, rest max",
    note: "Full spectrum. The 3 oz goes last because it's the fastest and least constrained throw you'll make.",
    items: [{ nm: "5 oz regulation", dose: "4 throws" }, { nm: "6 oz", dose: "4 throws" }, { nm: "7 oz", dose: "4 throws" }, { nm: "5 oz regulation", dose: "4 throws · all 100%" }, { nm: "4 oz", dose: "4 throws" }, { nm: "3 oz", dose: "4 throws" }] },
  E: { t: "Weighted Ball Pulldowns", n: "4", rpe: "First throw at each weight 80%, rest 100%",
    note: "Running start into a net. Chart every weight — this day is the test.",
    items: [{ nm: "5 oz regulation", dose: "1 @ 80% + 3–4 @ 100%" }, { nm: "6 oz", dose: "1 @ 80% + 3–4 @ 100%" }, { nm: "7 oz", dose: "1 @ 80% + 3–4 @ 100%" }, { nm: "5 oz regulation", dose: "3–4 @ 100%" }, { nm: "4 oz", dose: "1 @ 80% + 3–4 @ 100%" }, { nm: "3 oz", dose: "1 @ 80% + 3–4 @ 100%" }] },
};

export { PLYO, CATCH, WB, WU, WU_A, WU_B, REC };

/* ------------------------------------------------------------------ */
/* Lifting — Champion 12-week program                                  */
/* Cuts applied: Champion's own arm care is dropped in favour of       */
/* Driveline's (shoulder ER/IR at 0 and 90, prone T/Y, side-lying ER,  */
/* and the regeneration block). See the Lifting tab for the rationale. */
/* ------------------------------------------------------------------ */
export type LiftSession = { type: "Lower" | "Upper"; power: Item[]; res: Item[]; energy: Item[] };
export type LiftPhase = { name: string; focus: string; A: LiftSession; B: LiftSession; C: LiftSession; D: LiftSession };

export const RAMP_FULL: Item[] = [
  { nm: "Foam Roll / Lax Ball / Mobility Stick", dose: "1 × body" },
  { nm: "Chil's Pose Breathing Drill", dose: "1 × 5" },
  { nm: "Deadbug", dose: "1 × 5ea" },
  { nm: "Split Stance Adductor Mob", dose: "1 × 6ea" },
  { nm: "Quadruped Glute Mob", dose: "1 × 6ea" },
  { nm: "Quadruped Rock Back Ext. + Rot", dose: "1 × 5ea" },
  { nm: "True Hip Flexor Stretch", dose: "1 × :30" },
  { nm: "Glute Bridge w/ Alt. March", dose: "1 × 6ea" },
  { nm: "Knee Hug to Lateral Lunge", dose: "1 × 5ea" },
  { nm: "Spiderman Lunge w/ Hip Lift + Rot", dose: "1 × 5ea" },
  { nm: "Linear + Lateral + Power Third Skips", dose: "1 trip" },
];

export const LIFTS: Record<1 | 2 | 3, LiftPhase> = {
  1: {
    name: "Phase 1",
    focus: "Accumulation · 8–10 rep range · highest volume of the program",
    A: { type: "Lower",
      power: [
        { nm: "Sprint, Backpedal Series", dose: "3 × 1" },
        { nm: "Hurdle Hop to Box Jump — 2 Hurdles", dose: "3 × 3" },
        { nm: "Med Ball Overhead Plyo + Chest Plyo", dose: "2 × 10ea" },
        { nm: "Step-up Jump", dose: "2,3,3,3 × 5ea" },
        { nm: "½ Kneel Med Ball Rotational Shotput Plyo", dose: "2 × 8ea" }],
      res: [
        { nm: "Goblet Squat w/ 3s Eccentric", dose: "3,3,4,4 × 10" },
        { nm: "Table Plank w/ Shoulder Tap — Slow", dose: "3 × 8ea" },
        { nm: "Contralateral 1-Leg RDL", dose: "3 × 8ea" },
        { nm: "Plank w/ Leg March", dose: "3 × 10ea" },
        { nm: "Lateral Lunge w/ Counterbalance", dose: "2,3,3,3 × 10ea" },
        { nm: "Farmer's Carry", dose: "2,3,3,3 × 20–30sec" }],
      energy: [{ nm: "10 Yard Sprints", dose: "8,8,10,10 @ 85+%", cue: "Walk back as rest" }] },
    B: { type: "Upper",
      power: [
        { nm: "Ladder Drills — Series 1", dose: "1 trip" },
        { nm: "Med Ball Overhead Slam", dose: "3 × 5" },
        { nm: "1-Leg RDL w/ Counterbalance", dose: "3 × 5ea" },
        { nm: "Med Ball Rotational Scoop", dose: "3 × 5ea" }],
      res: [
        { nm: "DB 1-Arm Floor Press", dose: "3 × 10ea" },
        { nm: "TRX Row w/ 3s Iso", dose: "3 × 10" },
        { nm: "Yoga Push-up", dose: "3 × 8–12" },
        { nm: "½ Kneel 1-Arm Cable Row", dose: "3 × 10ea" },
        { nm: "½ Kneel Anti Rotation Press", dose: "3 × 10ea" },
        { nm: "Dead Bug", dose: "3 × 8ea" }],
      energy: [] },
    C: { type: "Lower",
      power: [
        { nm: "Lateral Shuffle to Sprint Cone Series", dose: "3 × 1ea" },
        { nm: "Seated Vertical Jump", dose: "3 × 6" },
        { nm: "Med Ball Overhead Plyo + Chest Plyo", dose: "2 × 10ea" },
        { nm: "Lateral Bound w/ Stick", dose: "2,3,3,3 × 5ea" },
        { nm: "½ Kneel Med Ball Rotational Shotput Plyo", dose: "2 × 8ea" }],
      res: [
        { nm: "Trap Bar Deadlift", dose: "3,4,4,4 × 8" },
        { nm: "Band Assist Straight Leg Lowering (Slow)", dose: "3 × 8ea" },
        { nm: "DB Split Squat w/ 3s Eccentric", dose: "3 × 8ea" },
        { nm: "Inchworm", dose: "3 × 6" },
        { nm: "1-Leg Hip Thrust on Bench", dose: "2,3,3,3 × 10ea" },
        { nm: "Suitcase Carry", dose: "2,3,3,3 × 15s/side" }],
      energy: [{ nm: "Tempo Runs — 65–75% Sprints", dose: "8,8,10,10 × :10", cue: "Rest :45 between" }] },
    D: { type: "Upper",
      power: [
        { nm: "Ladder Drills — Series 1", dose: "1 trip" },
        { nm: "Med Ball Split Stance Overhead Throw to Wall", dose: "3 × 4ea" },
        { nm: "1-Leg RDL w/ Counterbalance", dose: "3 × 5ea" },
        { nm: "Med Ball Rotational Shotput", dose: "3 × 5ea" }],
      res: [
        { nm: "½ Kneel Landmine Press", dose: "3 × 8ea" },
        { nm: "½ Kneel 1-Arm Pulldown", dose: "3 × 10ea" },
        { nm: "Push-up + Shoulder Tap", dose: "3 × 8–12" },
        { nm: "DB 1-Arm Row", dose: "3 × 10ea" },
        { nm: "½ Kneel Anti Rotation Press", dose: "3 × 10ea" },
        { nm: "Dead Bug", dose: "3 × 8ea" }],
      energy: [] },
  },
  2: {
    name: "Phase 2",
    focus: "Strength · 5–8 rep range · loads climb, volume holds",
    A: { type: "Lower",
      power: [
        { nm: "½ Kneel Sprint Acceleration", dose: "3 × 1ea" },
        { nm: "Depth Jump", dose: "3 × 5" },
        { nm: "Split Stance MB Overhead Plyo + Chest Plyo", dose: "2 × 8ea" },
        { nm: "Alt. Split Squat Jumps", dose: "3 × 4ea" },
        { nm: "Split Stance MB Rotational Shotput Plyo", dose: "2 × 8ea" }],
      res: [
        { nm: "Goblet Squat w/ 2s Iso", dose: "3,4,4,4 × 8" },
        { nm: "Reverse Bear Crawl — Slow", dose: "3 × 8ea" },
        { nm: "2KB 1-Leg RDL", dose: "3 × 8ea" },
        { nm: "Plank w/ Arm March", dose: "3 × 10ea" },
        { nm: "Goblet Lateral Lunge", dose: "2,3,3,3 × 8ea" },
        { nm: "Goblet Step-up", dose: "2,3,3,3 × 8ea" },
        { nm: "Goblet KB Carry", dose: "2,3,3,3 × 20–30sec" }],
      energy: [
        { nm: "10 Yard Sprints", dose: "1 × 8 @ 85+%" },
        { nm: "20 Yard Sprints", dose: "1 × 6 @ 85+%" },
        { nm: "40 Yard Sprints", dose: "1 × 4 @ 85+%", cue: "Walk back as rest throughout" }] },
    B: { type: "Upper",
      power: [
        { nm: "Ladder Drills — Series 2", dose: "1 trip" },
        { nm: "Med Ball Side to Side Overhead Slam", dose: "3 × 4ea" },
        { nm: "1-Leg RDL w/ KB Pass", dose: "3 × 5ea" },
        { nm: "Med Ball Rotational Scoop with Shuffle Step", dose: "3 × 5ea" }],
      res: [
        { nm: "DB 1-Arm Bench Press", dose: "3,4,4,4 × 8ea" },
        { nm: "TRX Row — Increasing Difficulty", dose: "3,4,4,4 × 10" },
        { nm: "Yoga Push-up (elevate feet if possible)", dose: "3 × 8–12" },
        { nm: "Split Stance Low Cable Row", dose: "3 × 10ea" },
        { nm: "½ Kneel Cable Chop", dose: "3 × 10ea" },
        { nm: "Dead Bug w/ 5lb Plates", dose: "3 × 8ea" }],
      energy: [] },
    C: { type: "Lower",
      power: [
        { nm: "Lateral ½ Kneel Sprint Acceleration", dose: "3 × 1ea" },
        { nm: "Weighted Seated Vertical Jump", dose: "3 × 5" },
        { nm: "Split Stance MB Overhead Plyo + Chest Plyo", dose: "2 × 8ea" },
        { nm: "Reactive Lateral Bounds", dose: "3 × 4ea" },
        { nm: "Split Stance MB Rotational Shotput Plyo", dose: "2 × 8ea" }],
      res: [
        { nm: "Trap Bar Deadlift", dose: "3,4,4,4 × 5" },
        { nm: "Core Engaged Straight Leg Lowering", dose: "3 × 8ea" },
        { nm: "DB FFE Reverse Lunge", dose: "3 × 8ea" },
        { nm: "Tall Plank w/ Hip Tap", dose: "3 × 10ea" },
        { nm: "2-Leg Eccentric Valslide Leg Curl", dose: "2,3,3,3 × 10" },
        { nm: "Lateral Step-up w/ Knee Drive", dose: "2,3,3,3 × 8ea" },
        { nm: "1-Arm Rack Carry", dose: "2,3,3,3 × 20–30sec" }],
      energy: [
        { nm: "Tempo Run @ 70%", dose: "6 × :10", cue: "Rest :40" },
        { nm: "Tempo Run @ 70%", dose: "6 × :20", cue: "Rest :40" }] },
    D: { type: "Upper",
      power: [
        { nm: "Ladder Drills — Series 2", dose: "1 trip" },
        { nm: "Med Ball Overhead Throw w/ Walk-in", dose: "3 × 4ea" },
        { nm: "1-Leg RDL w/ KB Pass", dose: "3 × 6ea" },
        { nm: "Med Ball Rotational Shotput with Step", dose: "3 × 5ea" }],
      res: [
        { nm: "Split Stance Landmine Press", dose: "3,4,4,4 × 8ea" },
        { nm: "Neutral Grip Pull-up", dose: "3,4,4,4 × 6–8" },
        { nm: "Walkover Push-up", dose: "3 × 8–12" },
        { nm: "DB 1-Arm Row", dose: "3 × 10ea" },
        { nm: "½ Kneel Cable Lift", dose: "3 × 10ea" },
        { nm: "Core Engaged Dead Bug", dose: "3 × 8ea" }],
      energy: [] },
  },
  3: {
    name: "Phase 3",
    focus: "Power · 3–5 reps at 7–8 RPE, paired with jumps · lowest tonnage, highest output",
    A: { type: "Lower",
      power: [
        { nm: "Square Stance Pulse Start Reactive Sprint", dose: "5 × 1ea" },
        { nm: "RFE Split Squat Jump", dose: "5 × 3ea" },
        { nm: "Split Stance Low + High Angle Med Ball Plyo", dose: "3 × 8ea" }],
      res: [
        { nm: "Goblet Squat", dose: "4,5,5,5 × 5 @ 7–8 RPE", pair: "contrast" },
        { nm: "Squat Jump or Goblet Squat Jump", dose: "4,5,5,5 × 5", pair: "contrast" },
        { nm: "Split Stance 2KB RDL", dose: "3 × 6ea" },
        { nm: "Plank w/ Plate Drag", dose: "3 × 10ea" },
        { nm: "Bottom Hold KB/DB Lateral Lunge", dose: "2,3,3,3 × 8ea" },
        { nm: "2DB Step-up w/ Knee Drive", dose: "2,3,3,3 × 8ea" },
        { nm: "Reverse Bear Crawl", dose: "2,3,3,3 × 10ea" }],
      energy: [
        { nm: "20 Yard Sprints", dose: "1 × 2 @ 75%" },
        { nm: "40 Yard Sprints", dose: "1 × 4 @ 90+%" },
        { nm: "60 Yard Sprints", dose: "1 × 4 @ 90+%", cue: "Walk back as rest throughout" }] },
    B: { type: "Upper",
      power: [
        { nm: "Ladder Drills — Series 3", dose: "1 trip" },
        { nm: "Med Ball Rocker Overhead Slam", dose: "3 × 3ea" },
        { nm: "1-Leg Forward Hurdle Hop w/ Stick", dose: "3 × 5ea" },
        { nm: "Med Ball Rotational Scoop w/ Jump Back", dose: "3 × 5ea" }],
      res: [
        { nm: "DB 1-Arm Bench Press", dose: "3,4,4,4 × 8ea" },
        { nm: "TRX Row — Increasing Difficulty", dose: "3,4,4,4 × 10" },
        { nm: "1-Leg Yoga Push-up (elevate feet)", dose: "3 × 4–6ea" },
        { nm: "1-Arm Cable Rotational Row", dose: "3 × 10ea" },
        { nm: "Dynamic Cable Chop", dose: "3 × 8ea" },
        { nm: "Dead Bug w/ Pullover", dose: "3 × 6ea" }],
      energy: [] },
    C: { type: "Lower",
      power: [
        { nm: "Lateral Pulse Start Reactive Sprint", dose: "5 × 1ea" },
        { nm: "1-Leg Hop to Lateral Bound", dose: "5 × 3ea" },
        { nm: "Split Stance Low + High Angle Med Ball Plyo", dose: "3 × 8ea" }],
      res: [
        { nm: "Trap Bar Deadlift", dose: "4,5,5,5 × 3 @ 7–8 RPE", pair: "contrast" },
        { nm: "Broad Jump", dose: "4,5,5,5 × 5", pair: "contrast" },
        { nm: "RFE Split Squat", dose: "3 × 6ea" },
        { nm: "Plank to Push-up", dose: "3 × 8ea" },
        { nm: "1-Leg Eccentric Valslide Leg Curl", dose: "2,3,3,3 × 8ea" },
        { nm: "1-Leg Squat off Box w/ Counterbalance", dose: "2,3,3,3 × 8ea" },
        { nm: "Bottoms Up KB Carry @ 90", dose: "2,3,3,3 × 15s/side" }],
      energy: [{ nm: "Build Up Sprints", dose: "6–12 × :15", cue: "Rest :45. Last 5 seconds of each is hard effort." }] },
    D: { type: "Upper",
      power: [
        { nm: "Ladder Drills — Series 3", dose: "1 trip" },
        { nm: "Med Ball Overhead Throw w/ Crow Hop", dose: "3 × 3ea" },
        { nm: "1-Leg Lateral Hurdle Hop", dose: "3 × 5ea" },
        { nm: "Med Ball Rotational Shotput w/ Walk-in", dose: "3 × 5ea" }],
      res: [
        { nm: "1-Arm Rotational Landmine Press", dose: "3,4,4,4 × 8ea" },
        { nm: "Neutral Grip Pull-Up", dose: "3,4,4,4 × 4–6" },
        { nm: "T Push-up", dose: "3 × 4–6ea" },
        { nm: "DB 1-Arm Row", dose: "3 × 8ea" },
        { nm: "Dynamic Cable Lift", dose: "3 × 8ea" },
        { nm: "Reverse Crunch w/ Heel Tap", dose: "3 × 10" }],
      energy: [] },
  },
};

/* ------------------------------------------------------------------ */
/* Day types and the 16-week calendar                                  */
/* ------------------------------------------------------------------ */
export type DayTypeId =
  | "off" | "recovery" | "hybridB" | "hybridA" | "onrampReg" | "onrampVelo"
  | "velocity" | "plyoVelocity" | "moundBlendB" | "moundBlendA"
  | "flatCommand" | "bullpen" | "moundVelocity" | "assess";

export type DayClass = "off" | "recovery" | "hybridB" | "hybridA" | "velocity" | "mound" | "pen";

export type Session = {
  label: string;
  cls: DayClass;
  rpe: string;
  desc: string;
  blocks: Block[];
  /** Champion's Reaction/Power block is cut on pulldown days. */
  noPower?: boolean;
};

export function buildSession(type: DayTypeId, block: string): Session | null {
  const wu = block === "A" ? WU_A : block === "B" ? WU_B : WU;
  switch (type) {
    case "off":
      return null;
    case "recovery":
      return { label: "Recovery", cls: "recovery", rpe: "≤60%",
        desc: "Low-intent day. Light mechanical work to stay on track without adding fatigue. Doing this day correctly is what makes the hard days possible. No lifting.",
        blocks: [wu, PLYO.REC, CATCH.LIGHT, REC] };
    case "hybridB":
      return { label: "Hybrid B", cls: "hybridB", rpe: "70–80%",
        desc: "Building throwing fitness. Full drill circuit at moderate effort with extension-phase catch play. The foundation day — most of your weeks are built on these.",
        blocks: [wu, block === "E" ? PLYO.EB : PLYO[block], CATCH.EXT, REC] };
    case "hybridA":
      return { label: "Hybrid A", cls: "hybridA", rpe: "Max tolerance",
        desc: "High-intent day without pulldowns. Full drill circuit to max tolerance plus full long toss. Fills the gap between velocity days with high-quality reps.",
        blocks: [wu, PLYO.E, CATCH.FULL, REC] };
    case "onrampReg":
      return { label: "Regular", cls: "hybridB", rpe: "Below 80%",
        desc: "On-ramp training day. Building the drill circuit and throwing fitness before velocity work enters the program.",
        blocks: [wu, PLYO[block], CATCH[block], REC] };
    case "onrampVelo":
      return { label: "Velocity", cls: "velocity", rpe: "Max", noPower: true,
        desc: "On-ramp velocity day. Same warm-up and drill circuit, then weighted baseballs into a net. Chart every weight.",
        blocks: [wu, PLYO[block], CATCH[block], WB[block], REC] };
    case "velocity":
      return { label: "Velocity", cls: "velocity", rpe: "100%", noPower: true,
        desc: "The test. Plyo drills warm you up progressively — start reverse throws and pivot pickoffs low, build past 85% by the time you reach rockers and walking windups. Then long toss until you're genuinely ready to throw 100%, then pull down.",
        blocks: [wu, PLYO.E, CATCH.FULL, WB.E, REC] };
    case "plyoVelocity":
      return { label: "Plyo Velocity", cls: "velocity", rpe: "100% on drills", noPower: true,
        desc: "Second 100% day of the week, but the intensity lives in the drills rather than in pulldowns. Radar the roll-ins, rockers, and walking windups and chart them — it keeps you from pulling down more than once every five days while still training at full intent.",
        blocks: [wu, { ...PLYO.E, rpe: "Radar roll-ins, rockers, walking windups" }, CATCH.FULL, REC] };
    case "moundBlendB":
      return { label: "Mound Blend B", cls: "mound", rpe: "70–80%",
        desc: "First step from flat ground to a slope. Plyo drills performed on a mound, then a low volume of pitches. Blending, not competing.",
        blocks: [wu, { ...PLYO.EB, cue: "Perform drills on the mound slope" }, CATCH.EXT,
          { t: "Mound Work", n: "3b", body: "5 pitches off the mound, mixing all pitches. Low volume on purpose." }, REC] };
    case "moundBlendA":
      return { label: "Mound Blend A", cls: "mound", rpe: "85–90% pen",
        desc: "Higher-intent mound blending. Bridge between blend days and true bullpens.",
        blocks: [wu, PLYO.E, CATCH.FULL,
          { t: "Bullpen", n: "3b", body: "3 sets × 5 pitches off the mound at 85–90% RPE, mixing all pitches." }, REC] };
    case "flatCommand":
      return { label: "Flat Command", cls: "pen", rpe: "70–80%",
        desc: "Low-RPE day for working on the feel of your pitches without taxing you before mound work. Often programmed the day before a bullpen.",
        blocks: [wu, PLYO.EB, CATCH.EXT,
          { t: "Flatground", n: "3b", body: "15–25 pitches on flat ground, mixing all pitches. Command work, not effort work." }, REC] };
    case "bullpen":
      return { label: "Bullpen", cls: "pen", rpe: "Coach's call",
        desc: "Apply everything from the winter to getting hitters out. Volume and intent are the coach's call based on your role.",
        blocks: [wu, PLYO.E, CATCH.FULL,
          { t: "Bullpen", n: "3b", body: "25–40 pitches, mix and location set by your coach." }, REC] };
    case "moundVelocity":
      return { label: "Mound Velocity", cls: "velocity", rpe: "100%", noPower: true,
        desc: "Fastballs off the mound as hard as you can, no regard for balls or strikes. Blends pulldown intent with the patterns you built all winter. Final pulldown retest happens today too.",
        blocks: [wu, PLYO.E, CATCH.FULL,
          { t: "Mound Velocity", n: "4", rpe: "100% RPE", body: "3 sets × 5 fastballs off the mound at 100%, with a break between sets." }, REC] };
    case "assess":
      return { label: "Assess", cls: "recovery", rpe: "No throwing",
        desc: "Re-screen day. Retest the squat, shoulder extension, and internal rotation screens, and re-run correctives for anything you failed. No throwing, no lifting.",
        blocks: [
          { t: "Movement Screen", n: "1", body: "Re-run all three screens from the Start Here section." },
          { t: "Correctives", n: "2", body: "Prescribed daily correctives for whatever you failed. Passing everything makes this a full rest day." }] };
  }
}

export type Cell = [type: DayTypeId, block?: string];
export type Phase = { name: string; weeks: string; block: string; goal: string; milestone?: boolean; rows: Cell[][] };

export const PHASES: Phase[] = [
  { name: "On-Ramp · Basic", weeks: "Weeks 1–2", block: "A",
    goal: "Build throwing fitness and learn the drills. No weighted baseballs yet. Lifting Phase 1 starts now — this is where the sore-legs volume belongs.",
    rows: [
      [["assess", "A"], ["hybridB", "A"], ["recovery", "A"], ["hybridB", "A"], ["off"], ["hybridB", "A"], ["off"]],
      [["off"], ["hybridB", "A"], ["recovery", "A"], ["hybridB", "A"], ["recovery", "A"], ["hybridB", "A"], ["off"]]] },
  { name: "On-Ramp · Regular", weeks: "Weeks 3–4", block: "B",
    goal: "Roll-ins enter the circuit. First velocity days — 5, 6 and 4 oz only. Establish your baseline numbers. Four lifts a week here.",
    rows: [
      [["onrampReg", "B"], ["assess", "B"], ["onrampReg", "B"], ["off"], ["onrampReg", "B"], ["off"], ["onrampVelo", "B"]],
      [["onrampReg", "B"], ["off"], ["onrampReg", "B"], ["off"], ["onrampReg", "B"], ["off"], ["onrampVelo", "B"]]] },
  { name: "On-Ramp · Loading", weeks: "Weeks 5–6", block: "C",
    goal: "Rockers and walking windups enter. The 7 oz enters pulldowns, and the second regulation-ball set appears.",
    rows: [
      [["onrampReg", "C"], ["assess", "C"], ["onrampReg", "C"], ["off"], ["onrampReg", "C"], ["off"], ["onrampVelo", "C"]],
      [["onrampReg", "C"], ["off"], ["onrampReg", "C"], ["off"], ["onrampReg", "C"], ["off"], ["onrampVelo", "C"]]] },
  { name: "On-Ramp · Complete", weeks: "Weeks 7–8", block: "D", milestone: true,
    goal: "The 3 oz enters. Full weight spectrum, full drill circuit. At the end of Week 8 you are on-ramped.",
    rows: [
      [["onrampReg", "D"], ["assess", "D"], ["onrampReg", "D"], ["off"], ["onrampReg", "D"], ["off"], ["onrampVelo", "D"]],
      [["onrampReg", "D"], ["off"], ["onrampReg", "D"], ["off"], ["onrampReg", "D"], ["off"], ["onrampVelo", "D"]]] },
  { name: "Velocity Building", weeks: "Weeks 9–11", block: "E",
    goal: "Two 100% days a week. Lifting drops to three days and shifts toward Phase 3 power work — low tonnage, paired with jumps, so it feeds the pulldowns instead of fighting them.",
    rows: [
      [["off"], ["hybridB", "E"], ["recovery", "E"], ["velocity", "E"], ["recovery", "E"], ["hybridA", "E"], ["recovery", "E"]],
      [["off"], ["hybridB", "E"], ["recovery", "E"], ["velocity", "E"], ["recovery", "E"], ["plyoVelocity", "E"], ["recovery", "E"]],
      [["off"], ["hybridB", "E"], ["recovery", "E"], ["velocity", "E"], ["recovery", "E"], ["plyoVelocity", "E"], ["recovery", "E"]]] },
  { name: "Deload + Retest", weeks: "Week 12", block: "E", milestone: true,
    goal: "Recuperate from three weeks of pushing, then retest. Stopping at 12 weeks? This is where you stop — and you leave with a number.",
    rows: [[["off"], ["hybridB", "E"], ["recovery", "E"], ["off"], ["recovery", "E"], ["velocity", "E"], ["off"]]] },
  { name: "Velocity Building II", weeks: "Weeks 13–14", block: "E",
    goal: "Second velocity block, going in fresher than the first. This is usually where the biggest jumps show up.",
    rows: [
      [["off"], ["hybridB", "E"], ["recovery", "E"], ["velocity", "E"], ["recovery", "E"], ["hybridA", "E"], ["recovery", "E"]],
      [["off"], ["hybridB", "E"], ["recovery", "E"], ["velocity", "E"], ["recovery", "E"], ["plyoVelocity", "E"], ["recovery", "E"]]] },
  { name: "Blend to Mound", weeks: "Week 15", block: "E",
    goal: "Take everything from flat ground onto a slope, gradually. Mound blending, not competing.",
    rows: [[["off"], ["moundBlendB", "E"], ["recovery", "E"], ["hybridA", "E"], ["recovery", "E"], ["moundBlendA", "E"], ["recovery", "E"]]] },
  { name: "Blend to Season", weeks: "Week 16", block: "E", milestone: true,
    goal: "Command work and bullpens. Final velocity retest on the mound — what did all of this actually buy you?",
    rows: [[["off"], ["moundBlendA", "E"], ["recovery", "E"], ["flatCommand", "E"], ["recovery", "E"], ["moundVelocity", "E"], ["off"]]] },
];

/* ------------------------------------------------------------------ */
/* Lift rotation                                                       */
/* A→B→C→D advances one step on every throwing day. Recovery, assess   */
/* and off days get no lift, so the week self-regulates: four lifts     */
/* during the on-ramp, three during the velocity block.                */
/* ------------------------------------------------------------------ */
export type LiftAssignment = { letter: "A" | "B" | "C" | "D"; phase: 1 | 2 | 3; session: number; weekInPhase: number };

const NO_LIFT = new Set<DayTypeId>(["off", "recovery", "assess"]);
const LETTERS = ["A", "B", "C", "D"] as const;

export const liftMap: Record<string, LiftAssignment> = (() => {
  const map: Record<string, LiftAssignment> = {};
  let week = 0;
  let i = 0;
  PHASES.forEach((ph) =>
    ph.rows.forEach((row) => {
      week++;
      row.forEach((cell, di) => {
        if (NO_LIFT.has(cell[0])) return;
        const phase = Math.min(3, Math.floor(i / 16) + 1) as 1 | 2 | 3;
        const idxInPhase = i - (phase - 1) * 16;
        map[`${week}-${di + 1}`] = {
          letter: LETTERS[i % 4],
          phase,
          session: i + 1,
          weekInPhase: Math.min(4, Math.floor(idxInPhase / 4) + 1),
        };
        i++;
      });
    })
  );
  return map;
})();

export const TOTAL_WEEKS = PHASES.reduce((n, p) => n + p.rows.length, 0);
export const TOTAL_LIFTS = Object.keys(liftMap).length;
