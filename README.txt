# Personal Academy v4
English-only learning app, seven subjects, cream editorial design. The initial seven lessons are starter modules, not a complete 52-week course. Each lesson has a reading, worked exercise and graded test (80% pass threshold). First-attempt accuracy and review dates are tracked locally. The previous edition's local progress is retained separately in Settings. No cloud sync or automated publishing is configured.

## Content
Built-in lessons: academy-data-v4.js. Future content can be added there with unique IDs or imported locally via Settings as JSON {"lessons":[...]}. Each lesson uses id (v4- prefix), subject (one of philosophy, history, art, statistics, math, computing, quantum), week (1–52), lang ("EN"), minutes, title, body, practice, solution, source, and quiz (array of {q,options,correct,why}, zero-based correct index). Do not change published lesson IDs or quiz questions without versioning to preserve results.

## Privacy and updates
Progress is local to the browser or installed web app. Export backups in Settings; never upload private backups to this public repository. GitHub Pages serves the static app; the service worker caches files for offline use. The previous app.js is retained for reference and is not loaded by v4.
