# Ingles

Arthur's English app (installable, works offline). Plain HTML, no build step.

- `index.html`: menu, backup and restore, download of all sounds
- `sound-camp/`: R & J Sound Camp (10 days)
- `words/`: 300 Words (3 a day, spoken question of the day, spaced review)
- `voice.js`: plays the recordings (`audio/n` normal, `audio/s` slow, `audio/es` Spanish contrast)
- `rec.js`: microphone recorder; `mouth.js`: animated mouth pictures
- `sw.js`: offline support

The voices were made with Kokoro (open source, Apache 2.0). A text without a recording is read by the device's own voice.

To add a module: create a folder with its `index.html`, add it to `MODULES` in `index.html` and to `FILES` in `sw.js`, then bump `VERSION` in `sw.js`.

Site: https://brunobonfatti.github.io/Ingles/
