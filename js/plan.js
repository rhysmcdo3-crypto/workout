/* Five-Day Hypertrophy plan, version 1.4 (December 20, 2026).
   Prescriptions only: sets and rep ranges are targets, not records. */
(function () {
  'use strict';
  // kind: 'std' = load x reps, 'uni' = per-side load and reps, 'assist' = pull-up assistance (less is harder),
  //       'core' = bodyweight rounds, reps per side (no load or RIR)
  // db: dumbbell exercise, so load defaults to "per hand"
  // maxSets: optional exercises shown as "sets–maxSets"; upSets: sets once the progression setting is on
  const C = [120, 180], I = [60, 120]; // Friday guidance: compound 2-3 min, isolation 60-120 s
  const EX = {
    pullup: { name: 'Assisted pull-ups, palms out', kind: 'assist', sets: 3, reps: [6, 10], rest: C, rir: '1–2',
      cue: 'Controlled movement; gradually use less assistance as you get stronger.' },
    towel: { name: 'Towel pull-ups (assisted as needed)', kind: 'assist', sets: 1, reps: [6, 10], rest: [120, 120], rir: '2–3',
      cue: 'Grip and forearm trial. Sturdy towel draped securely over a stable bar; controlled reps, no swinging, grinding or grip failure. ' +
        'Rest about 2 min. Do it right after regular pull-ups, or move it to the end if grip fatigue hurts later rows or pulldowns. ' +
        'Stop if the towel slips or elbow, wrist, finger or tendon discomfort develops. No extra sets before the four-week review.' },
    row: { name: 'Seated cable rows', kind: 'std', sets: 3, reps: [8, 12], rest: C, rir: '1–2',
      cue: 'Stable torso; avoid leaning or jerking to finish reps.' },
    sapd: { name: 'Straight-arm cable pulldowns', kind: 'std', sets: 3, reps: [10, 15], rest: I, rir: '1–2',
      cue: 'Isolate lats without relying on biceps or body swing.' },
    rearfly: { name: 'Chest-supported back/reverse flys', kind: 'std', db: true, sets: 3, reps: [12, 20], rest: I, rir: '1–2',
      cue: 'Rear delts and mid-back; keep chest supported.' },
    yraise: { name: 'Incline Y-raises', kind: 'std', db: true, sets: 2, maxSets: 3, reps: [12, 20], rest: I, rir: '1–2', optional: true,
      cue: 'Light weights. Lower traps and shoulder-blade upward rotation. 2–3 sets if recovery permits.' },
    bench: { name: 'Bench press', kind: 'std', sets: 3, reps: [6, 10], rest: C, rir: '1–2',
      cue: 'Comfortable, controlled setup; do not force a large low-back arch. No grinding reps; do not fail free-weight presses.' },
    incdb: { name: 'Incline dumbbell press', kind: 'std', db: true, sets: 3, reps: [8, 12], rest: C, rir: '1–2',
      cue: 'Low incline, about 15–30°, to emphasize upper chest.' },
    dbfly: { name: 'Dumbbell flys', kind: 'std', db: true, sets: 3, reps: [10, 15], rest: I, rir: '1–2',
      cue: 'Controlled range; do not overstretch shoulders.' },
    chestopt: { name: 'Machine chest press or push-ups', kind: 'std', sets: 2, maxSets: 3, reps: [8, 15], rest: I, rir: '1–2', optional: true,
      cue: 'Extra pressing volume, 2–3 sets, only if comfortable.' },
    splitsq: { name: 'Supported stationary split squat', kind: 'uni', sets: 3, introSets: 2, reps: [10, 15], rest: [90, 120], rir: '3+',
      cue: 'Hold a rack or rail. Staggered stance, pelvis square, front foot flat. Descend under control (2–3 s) without forcing depth.' },
    revlunge: { name: 'Reverse lunge (supported if needed)', kind: 'uni', sets: 3, introSets: 2, reps: [10, 12], rest: [90, 120], rir: '3+',
      cue: 'Step back a comfortable distance and lower smoothly. Avoid twisting, low-back arching or an unstable landing.' },
    hipabd: { name: 'Seated hip abduction machine', kind: 'std', sets: 2, reps: [15, 20], rest: [60, 90], rir: '1–2',
      cue: 'Gluteus medius and minimus. Seat and backrest comfortable, pelvis stable, torso supported. Move thighs outward smoothly; ' +
        'no rocking, leaning or forcing end range. Add an optional third set (+ Set) only once it is consistently symptom-tolerated.' },
    legcurl: { name: 'Leg curl machine (seated or lying)', kind: 'std', sets: 3, reps: [10, 15], rest: [90, 120], rir: '1–2',
      cue: 'Seated or lying according to symptom tolerance; keep hips and pelvis stable.' },
    adductor: { name: 'Hip adductor machine', kind: 'std', sets: 2, reps: [12, 15], rest: [60, 90], rir: '1–2',
      cue: 'Bring thighs inward without jerking or forcing an extreme range.' },
    calf: { name: 'Seated calf raise', kind: 'std', sets: 2, reps: [15, 20], rest: [60, 90], rir: '1–2',
      cue: 'Comfortable setup and controlled ankle movement.' },
    latraise: { name: 'Machine lateral raise', kind: 'std', sets: 3, reps: [12, 20], rest: [75, 120], rir: '1–3',
      cue: 'Ribs over pelvis, torso still. Raise roughly toward shoulder level; no rocking or leaning back.' },
    revpec: { name: 'Reverse pec deck', kind: 'std', sets: 3, reps: [12, 20], rest: [75, 120], rir: '1–3',
      cue: 'Chest against the support; move the upper arms outward without twisting or yanking.' },
    shpress: { name: 'Back-supported shoulder-press machine', kind: 'std', sets: 2, reps: [8, 12], rest: [110, 130], rir: '2–3', optional: true,
      cue: 'Only if the backrest is comfortable and you can press without a forced lumbar arch or leg drive. Keep at 2 sets.' },
    deadbug: { name: 'Dead bug', kind: 'core', sets: 3, upSets: 4, reps: [8, 10], rest: [30, 60], rir: '–',
      cue: 'Supine, knees bent, arms up. Keep a comfortable, stable lumbar position while slowly extending the opposite arm and leg, ' +
        'only as far as you can without arching or symptoms. Start with heel taps or one limb if needed. Breathe normally; no maximal bracing.' },
    birddog: { name: 'Bird dog', kind: 'core', sets: 3, upSets: 4, reps: [8, 10], rest: [30, 60], rir: '–',
      cue: 'Hands under shoulders, knees under hips. Gently brace and extend the opposite arm and leg without pelvic rotation or ' +
        'lumbar arching. Pause, return slowly, alternate. Reduce reach or move one limb at first if needed.' },

    // Not scheduled: swaps, alternatives and the machine fallback. Add from "Add exercise".
    dblat: { name: 'Seated back-supported DB lateral raise', kind: 'std', db: true, sets: 3, reps: [12, 20], rest: [75, 120], rir: '1–3', alt: true,
      cue: 'Swap for the lateral-raise machine.' },
    rdraise: { name: 'Chest-supported rear-delt raise', kind: 'std', db: true, sets: 3, reps: [12, 20], rest: [75, 120], rir: '1–3', alt: true,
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
    abductor: { name: 'Hip abductor (fallback)', kind: 'std', sets: 2, reps: [12, 20], rest: [60, 90], rir: '1–2', alt: true,
      cue: 'Machine fallback.' },
    latextra: { name: 'Extra lateral raises (2nd exposure)', kind: 'std', sets: 2, reps: [12, 20], rest: [75, 120], rir: '1–3', alt: true,
      cue: 'At least ~48 hours after Thursday. Not on Friday.' },
  };

  // sets: per-day set counts that differ from the exercise default
  const DAYS = [
    { id: 'mon', dow: 1, name: 'Monday', title: 'Back A', emphasis: 'Lats, mid-back, rear delts, forearm grip',
      goal: 'Primary back day. Choose supported or seated setups that do not aggravate your lumbar spine. ' +
        'Heavy unsupported bent-over rows and deadlifts are not needed.',
      warmup: 'Easy movement and gradual introductory sets as needed.',
      ex: ['pullup', 'towel', 'row', 'sapd', 'rearfly', 'yraise'] },
    { id: 'tue', dow: 2, name: 'Tuesday', title: 'Chest A + Core', emphasis: 'Chest and core stability',
      goal: 'Main chest hypertrophy day, then the shorter core routine after lifting. Core rounds are submaximal: rest 30–60 s, ' +
        'stop the set if form slips.',
      warmup: 'Easy movement and gradual introductory sets as needed.',
      ex: ['bench', 'incdb', 'dbfly', 'chestopt', 'deadbug', 'birddog'], sets: { deadbug: 2, birddog: 2 } },
    { id: 'wed', dow: 3, name: 'Wednesday', title: 'Lower body', emphasis: 'Unilateral legs, hamstrings, abductors, adductors, calves',
      goal: 'Supported, symptom-tolerated unilateral work. About 3 RIR on unilateral moves, 2–3 s descent, no failure. ' +
        'No barbell squats, deadlifts or leg presses.',
      warmup: 'Walk 3–5 min, hip-flexor and ankle mobility if tolerated, then 1–2 easy bodyweight sets of supported split squats.',
      ex: ['splitsq', 'revlunge', 'hipabd', 'legcurl', 'adductor', 'calf'] },
    { id: 'thu', dow: 4, name: 'Thursday', title: 'Shoulders + Core', emphasis: 'Lateral and rear delts, longer core session',
      goal: 'Lateral deltoid growth for shoulder width without unnecessary lumbar bracing, then the longer core routine after lifting. ' +
        'Go to 4 core rounds each (Settings) only once 3 are consistently tolerated.',
      warmup: 'Walk 3–5 min, 10–15 gentle unloaded shoulder raises, then 1–2 light warm-up sets.',
      ex: ['latraise', 'revpec', 'shpress', 'deadbug', 'birddog'] },
    { id: 'fri', dow: 5, name: 'Friday', title: 'Upper B: Chest + Back', emphasis: 'Second chest/back exposure, forearm grip',
      goal: 'Full-volume second exposure; no core today. If you can\'t finish within 60 min without rushing, cut flys and/or ' +
        'pulldowns to 2 sets, and drop the towel pull-up set if needed. Never shorten needed rest.',
      warmup: 'Easy movement and gradual introductory sets as needed.',
      ex: ['bench', 'incdb', 'dbfly', 'pullup', 'towel', 'row', 'sapd'] },
  ];

  const PRECAUTION = 'Stop or modify any exercise that causes or increases radiating leg pain, tingling, numbness or weakness. ' +
    'Persistent or changing neurological symptoms merit clinical assessment. New bowel/bladder dysfunction or numbness around ' +
    'the saddle/groin area needs emergency evaluation.';

  window.PLAN = { VERSION: '1.4', EX, DAYS, PRECAUTION };
})();
