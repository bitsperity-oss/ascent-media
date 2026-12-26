# Working on the Ascent films

The eighteen bilingual works in `works/` form a single series. Their order and source notes
are in `shared/together/fieldnotes.js`. See [the film guide](vision/Stand.md) and
[production notes](tools/PRINTS.md) for the story, measurements and export procedure.

Edit `src/<name>/` and `shared/together/`. Every file in `works/<name>/` is built.
Never edit it by hand. Keep each source change and its rebuilt films together.
A shared change can affect several films.

Use Node.js 22.16 or later. Run the full build, the strict Ascent checks and the dialogue, numerical and timing tests.

```sh
npm ci
npm run ci
```

For visual changes, run the relevant tour and inspect the captured frames on both screens.
Repeat for German and English, with regular and reduced motion. For example, run
`npm run look works/drop` and `npm run look works/drop -- --on phone --calm --language de`.
Playwright needs Chromium installed. Use `npm run series` to watch a transition between films.

Keep recording sessions, diagnostic images and video exports in the ignored local folders
`.look/` and `Filme/`. Keep credentials and personal information out of this public repository.
Publishing a work to the Ascent catalogue is a separate action that needs the author's permission.
