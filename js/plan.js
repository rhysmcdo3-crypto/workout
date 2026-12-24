/* Five-Day Hypertrophy plan, version 1.5 (December 23, 2026).
   Prescriptions only: sets and rep ranges are targets, not records. */
(function () {
  'use strict';
  // kind: 'std' = load x reps, 'uni' = per-side load and reps, 'assist' = pull-up assistance (less is harder),
  //       'core' = bodyweight rounds, reps per side (no load or RIR)
  // db: dumbbell exercise, so load defaults to "per hand"
  // sets: default count (DAYS can override it per day); introSets: count while the reduced unilateral setting is on
  const C = [120, 180], I = [60, 120]; // compound 2-3 min, isolation 60-120 s
  const EX = {
    pullup: { name: 'Assisted pull-ups, palms out', kind: 'assist', sets: 3, reps: [6, 10], rest: C, rir: '1–2',
      cue: 'Controlled movement; gradually use less assistance as you get stronger.' },
    towel: { name: 'Towel pull-ups (assisted as needed)', kind: 'assist', sets: 1, reps: [6, 10], rest: [120, 120], rir: '2–3',
      cue: 'After the other pulling work, to save grip for it. Sturdy towel draped securely over a stable bar; assistance as needed, ' +
        'no swinging or grip failure. Stop if grip fails or the towel slips. Reduce or skip if elbow, wrist, finger or tendon ' +
        'discomfort develops. No extra sets before the 4–6 week review.' },
    row: { name: 'Seated cable rows', kind: 'std', sets: 3, reps: [8, 12], rest: C, rir: '1–2',
      cue: 'Stable torso; do not lean back or jerk the weight to finish reps.' },
    sapd: { name: 'Straight-arm cable pulldowns', kind: 'std', sets: 3, reps: [10, 15], rest: I, rir: '1–2',
      cue: 'Isolate lats without torso swing.' },
    rearfly: { name: 'Chest-supported reverse flys', kind: 'std', db: true, sets: 3, reps: [10, 15], rest: [75, 120], rir: '1–2',
      cue: 'Keep chest supported; controlled arm motion without twisting or swinging.' },
    yraise: { name: 'Incline Y-raises', kind: 'std', db: true, sets: 2, reps: [12, 20], rest: I, rir: '1–2', optional: true,
      cue: 'Light dumbbells; shoulder-blade control, not load. Monday or Wednesday, not both, if time and recovery permit.' },
    bench: { name: 'Bench press', kind: 'std', sets: 3, reps: [6, 10], rest: C, rir: '1–2',
      cue: 'Comfortable, controlled setup; do not force a large low-back arch. No grinding reps; do not fail free-weight presses. ' +
        'With dumbbells, tick "Load is per hand". The chest-press machine is a swap, not extra sets.' },
    incdb: { name: 'Incline dumbbell press', kind: 'std', db: true, sets: 3, reps: [8, 12], rest: C, rir: '1–2',
      cue: 'Low incline, about 15–30°, in a stable supported position.' },
    dbfly: { name: 'Dumbbell flys', kind: 'std', db: true, sets: 3, reps: [10, 15], rest: I, rir: '1–2',
      cue: 'Controlled range; do not overstretch the shoulder or trade technique for load.' },
    splitsq: { name: 'Supported stationary split squat', kind: 'uni', sets: 3, introSets: 2, reps: [10, 15], rest: [90, 120], rir: '3+',
      cue: 'Hold a rack or rail. Staggered stance, pelvis square, front foot flat. Descend under control (2–3 s). A small hip-driven forward lean is fine; do not force depth.' },
    revlunge: { name: 'Reverse lunge (supported as needed)', kind: 'uni', sets: 3, introSets: 2, reps: [10, 12], rest: [90, 120], rir: '3+',
      cue: 'First on Friday so fatigue does not crowd it out. Comfortable step back, lower smoothly, hand support as needed. ' +
        'Avoid twisting, excessive arching or unstable landings; stop before grinding.' },
    hipabd: { name: 'Seated hip abduction machine', kind: 'std', sets: 2, reps: [10, 15], rest: [60, 90], rir: '1–2',
      cue: 'Supported, comfortable position and controlled range; no rocking, jerking or forcing end range.' },
    legcurl: { name: 'Leg curl machine (seated or lying)', kind: 'std', sets: 3, reps: [10, 15], rest: [90, 120], rir: '1–2',
      cue: 'Seated or lying according to symptom tolerance; keep hips and pelvis stable.' },
    adductor: { name: 'Hip adductor machine', kind: 'std', sets: 2, reps: [10, 15], rest: [60, 90], rir: '1–2',
      cue: 'Bring thighs inward without jerking or forcing an extreme range.' },
    calf: { name: 'Seated calf raises', kind: 'std', sets: 2, reps: [10, 15], rest: [60, 90], rir: '1–2',
      cue: 'Comfortable seated setup and controlled ankle movement; do not force a position that aggravates the back.' },
    latraise: { name: 'Machine lateral raises', kind: 'std', sets: 3, reps: [10, 15], rest: [75, 120], rir: '1–2',
      cue: 'Adjust seat and pads. Ribs over pelvis, no torso momentum; raise roughly toward shoulder height. ' +
        'If 6 sets a week is too much, do 2 sets on one of the two days and build back up.' },
    revpec: { name: 'Reverse pec deck', kind: 'std', sets: 3, reps: [10, 15], rest: [75, 120], rir: '1–2',
      cue: 'Keep chest supported; move arms outward without yanking or twisting. Swap for chest-supported reverse flys if the machine is taken.' },
    shpress: { name: 'Back-supported shoulder-press machine', kind: 'std', sets: 2, reps: [8, 12], rest: [120, 120], rir: '2–3', optional: true,
      cue: 'Only if the backrest is comfortable and you can press without a forced lumbar arch or large leg drive. Before core. Skip if symptoms arise.' },
    deadbug: { name: 'Dead bug', kind: 'core', sets: 3, reps: [8, 10], rest: [30, 60], rir: '–',
      cue: 'Supine, knees bent, arms up. Keep a comfortable, stable lumbar position while slowly extending the opposite arm and leg, ' +
        'only as far as you can without arching or symptoms. Start with heel taps or one limb if needed. Breathe normally; no maximal bracing.' },
    birddog: { name: 'Bird dog', kind: 'core', sets: 3, reps: [8, 10], rest: [30, 60], rir: '–',
      cue: 'Hands under shoulders, knees under hips. Gently brace and extend the opposite arm and leg without pelvic rotation or ' +
        'lumbar arching. Pause, return slowly, alternate. Reduce reach or move one limb at first if needed.' },

    // Not scheduled: swaps, alternatives and the machine fallback. Add from "Add exercise".
    chestopt: { name: 'Machine chest press', kind: 'std', sets: 3, reps: [8, 12], rest: C, rir: '1–2', alt: true,
      cue: 'Swap for bench press when it is unavailable; match that day\'s sets instead of adding volume.' },
    dblat: { name: 'Seated back-supported DB lateral raise', kind: 'std', db: true, sets: 3, reps: [10, 15], rest: [75, 120], rir: '1–2', alt: true,
      cue: 'Swap for the lateral-raise machine if the position is tolerated.' },
    rdraise: { name: 'Chest-supported rear-delt raise', kind: 'std', db: true, sets: 3, reps: [10, 15], rest: [75, 120], rir: '1–2', alt: true,
      cue: 'Swap for reverse pec deck if getting into position is tolerable.' },
    bulgarian: { name: 'Bulgarian split squat', kind: 'uni', sets: 2, reps: [10, 12], rest: [90, 120], rir: '3+', alt: true,
      cue: 'Only after conventional split squats are comfortable. Low rear-foot elevation and support. Replaces a unilateral movement.' },
    ffess: { name: 'Front-foot-elevated split squat', kind: 'uni', sets: 2, reps: [10, 12], rest: [90, 120], rir: '3+', alt: true,
      cue: 'Small elevation, only after ordinary split squats are tolerated. Replaces a unilateral movement.' },
    latlunge: { name: 'Lateral lunge', kind: 'uni', sets: 2, reps: [10, 12], rest: [90, 120], rir: '3+', alt: true,
      cue: 'Later option; support and shallow depth at first. Replaces a unilateral movement.' },
    legext: { name: 'Leg extension (fallback)', kind: 'std', sets: 3, reps: [10, 15], rest: [90, 120], rir: '1–2', alt: true,
      cue: 'Machine fallback if unilateral work is not tolerated.' },
    kickback: { name: 'Single-leg glute kickback (fallback)', kind: 'uni', sets: 3, reps: [10, 15], rest: [60, 90], rir: '1–2', alt: true,
      cue: 'Machine fallback. Keep pelvis stable; avoid lumbar hyperextension or rocking.' },
    stepup: { name: 'Low-platform step-up', kind: 'uni', sets: 2, reps: [10, 12], rest: [90, 120], rir: '3+', alt: true,
      cue: 'Replaced by seated hip abduction in v1.4. Whole lead foot on a low, stable step; avoid pushing off the trailing leg.' },
  };

  // sets: per-day set counts that differ from the exercise default
  const DAYS = [
    { id: 'mon', dow: 1, name: 'Monday', title: 'Back + Lateral delts', emphasis: 'Lats, mid-back, forearm grip, lateral delts',
      goal: 'Primary back day, with towel pull-ups after the other pulling to save your grip, then the first of two lateral-raise sessions.',
      warmup: 'Walk or move easily 3–5 min, then gradual practice sets for the first exercise. 1–2 light sets before lateral raises if needed.',
      ex: ['pullup', 'row', 'sapd', 'towel', 'latraise', 'yraise'], sets: { sapd: 2 } },
    { id: 'tue', dow: 2, name: 'Tuesday', title: 'Chest + Calves + Core', emphasis: 'Chest, calves and core stability',
      goal: 'Main chest day and calves, then the shorter core routine after lifting. Core rounds are submaximal: rest 30–60 s, ' +
        'stop the set if form slips.',
      warmup: 'Walk or move easily 3–5 min, then gradual practice sets for the first press.',
      ex: ['bench', 'incdb', 'dbfly', 'calf', 'shpress', 'deadbug', 'birddog'], sets: { dbfly: 2, deadbug: 2, birddog: 2 } },
    { id: 'wed', dow: 3, name: 'Wednesday', title: 'Lower body + Rear delts', emphasis: 'Split squats, hamstrings, hips, rear delts',
      goal: 'Supported, symptom-tolerated split squats at 3+ RIR with a 2–3 s descent, then hamstring, hip and rear-delt work. ' +
        'No barbell squats, deadlifts or leg presses.',
      warmup: 'Walk 3–5 min, hip-flexor and ankle mobility if tolerated, then 1–2 easy bodyweight sets of supported split squats.',
      ex: ['splitsq', 'legcurl', 'hipabd', 'adductor', 'rearfly', 'yraise'] },
    { id: 'thu', dow: 4, name: 'Thursday', title: 'Chest + Lateral delts + Core', emphasis: 'Second chest and lateral-delt session, longer core',
      goal: 'Fewer pressing sets than Tuesday, then the second lateral-raise session. Finish lifting before the longer core routine.',
      warmup: 'Walk or move easily 3–5 min, then gradual practice sets for the first press. 1–2 light sets before lateral raises if needed.',
      ex: ['bench', 'incdb', 'dbfly', 'latraise', 'deadbug', 'birddog'], sets: { bench: 2, incdb: 2 } },
    { id: 'fri', dow: 5, name: 'Friday', title: 'Back + Lower body + Rear delts', emphasis: 'Reverse lunges, back, forearm grip, rear delts',
      goal: 'The longest day. Lunges go first at 3+ RIR so they don\'t get skipped. If you can\'t finish within 60 min without rushing rest, ' +
        'trim a final isolation set or skip the towel set, and note it.',
      warmup: 'Walk 3–5 min, hip-flexor and ankle mobility if tolerated, then 1–2 easy bodyweight sets of reverse lunges.',
      ex: ['revlunge', 'pullup', 'row', 'sapd', 'towel', 'revpec'], sets: { pullup: 2 } },
  ];

  const PRECAUTION = 'Stop or modify any exercise that causes or increases radiating leg pain, tingling, numbness or weakness. ' +
    'Persistent or changing neurological symptoms merit clinical assessment. New bowel/bladder dysfunction or numbness around ' +
    'the saddle/groin area needs emergency evaluation.';

  window.PLAN = { VERSION: '1.5', EX, DAYS, PRECAUTION };
})();
