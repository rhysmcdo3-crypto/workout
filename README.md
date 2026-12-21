# Workout Tracker

An installable, offline workout log for the five-day hypertrophy plan (v1.4). Served at https://rhysmcdo3-crypto.github.io/workout/.

- Today's workout from the plan; start any day.
- Warm-up sets logged separately from working sets: load in pounds, reps, RIR. Per-hand dumbbell loads, pull-up assistance, left/right loads and reps for unilateral moves.
- Last session's numbers as placeholders, double-progression hints, rest timer.
- Core rounds (dead bugs, bird dogs) logged as reps per side; Thursday core can step up to 4 rounds in Settings.
- Back/leg symptoms during training and over the next 24 hours.
- History by session and by exercise with charts; JSON backup/import and CSV export. Data stays on the phone.

The plan lives in `js/plan.js`. After changing any file, bump `VERSION` in `sw.js` and `APP_VERSION` in `index.html` so installed phones update. The service worker only clears caches starting with `wt-`, because other apps share this github.io site.
