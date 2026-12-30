# bitsperity · First Light

*What would it take to see Saturn from the roof of your local library?*

A telescope’s first look at the sky has a name, *first light*. These seven English
shorts follow a neighborhood in New York as it builds a public observatory. Start
with the empty roof or with any of the five apps. The same telescope, tickets,
drawing and patch of sky recur wherever a new person needs them.

[Programme and playlist notes](../shared/light/catalogue.js) · [Artwork and sound credits](../ASSETS.md#first-light)

## Seven films, one playlist

| Film | Time | What to look for |
|---|---:|---|
| [bitsperity · First Light](../src/first-light) | 0:49 | Pull back from Saturn to a bare roof. Five apps can help strangers get a telescope up there. |
| [Moonstone · Which Maya?](../src/first-key) | 0:51 | The same portrait and two conflicting announcements. Follow the key you already know, sign from home and withdraw an app’s access. |
| [Beacon · Four Words](../src/first-beacon) | 0:45 | A lighthouse goes dark. Find a public message, follow its replies and keep a signed copy on your own relay. |
| [Wave · Gone in Four Seconds](../src/first-wave) | 0:49 | A hundred free tickets disappear at noon. Pinpoint the words that leave people out, compare two proposals and follow a public commitment. |
| [Horizon · The Missing Gear](../src/first-horizon) | 0:48 | A broken gear sends Saturn out of view. Post a job, fund a repair, agree on the work and later thank a maker for the drawing. |
| [Ascent · Throw a Moon](../src/first-ascent) | 0:49 | A moon falls into orbit. Learn through play, collect works and publish one of your own. Try a launch before the film ends. |
| [bitsperity · The Next Roof](../src/first-roof) | 0:55 | Six months of effort meet light that traveled for over an hour. Who can verify the work? Who decides the worth of a drawing? |

The pictures run **5 minutes 46 seconds** in all, rounded to the nearest second.
Time spent playing with the orbit is up to you. The observatory, people, offers,
ticket policy and payments are fictional. The screens illustrate actions in each app.
No viewer account, payment or public post is needed to watch.

## The five apps

The [bitsperity community store](https://github.com/Bitsperitybtc/umbrel-community-app-store)
has installation instructions for Umbrel. These are the product descriptions used for the films.

- [Moonstone](https://github.com/Bitsperitybtc/umbrel-community-app-store/tree/master/bitsperity-moonstone)
  keeps a signing key at home. A signature identifies the key behind a message.
  A reader still has to decide whether to trust the author and what they say.
  See [Nostr events and signatures](https://github.com/nostr-protocol/nips/blob/master/01.md)
  and [remote signing](https://github.com/nostr-protocol/nips/blob/master/46.md).
- [Beacon](https://github.com/Bitsperitybtc/umbrel-community-app-store/tree/master/bitsperity-beacon)
  can host a relay. In the film someone chooses to copy the announcement before
  the first server goes dark. A reader needs to reach a relay that still holds it.
- [Wave](https://github.com/Bitsperitybtc/umbrel-community-app-store/tree/master/bitsperity-wave)
  is about **society**. Residents discuss a specific change and show support for
  a particular version. The library decides to try it and handles the tickets itself.
- [Horizon](https://github.com/Bitsperitybtc/umbrel-community-app-store/tree/master/bitsperity-horizon)
  is about **the economy**. Offers are encrypted. The parties and contract history
  are public, and either party may publish both signed offers. Contributions go
  directly to recipients even if a funding goal is missed. The later gift over
  [Lightning](https://lightning.network/) is a separate choice. This is value for value.
- [Ascent](https://github.com/Bitsperitybtc/umbrel-community-app-store/tree/master/bitsperity-ascent)
  brings **education and entertainment** together. A film can contain a working
  experiment. A viewer can also share a playlist or publish a signed work from
  public source files.

The final film separates two questions. Bitcoin miners compete to find a valid
[proof of work](https://developer.bitcoin.org/devguide/block_chain.html).
Full nodes can check it and enforce the other rules independently. The personal
value of the machinist’s drawing is a judgment each recipient makes.

Saturn’s distance from Earth changes. The opening line of *The Next Roof* uses
[NASA’s one-way light time](https://science.nasa.gov/mission/cassini/quick-facts/).
For the visual references see [Saturn](https://science.nasa.gov/saturn/facts/) and
[Cassini’s observations of the rings](https://science.nasa.gov/mission/cassini/science/rings/).

## Watching and playing

Use **CC** for English captions and **Script** to pause for the transcript and
the model assumptions. The space bar or K pauses and resumes. The left and right
arrows seek five seconds. C toggles captions and M toggles sound. The films
honor the device’s reduced motion preference.

On Ascent choose **Try a launch** in the last six seconds of *Throw a Moon*.
Change **Speed**, press **Launch** and use **Finish** to leave the experiment.
The [model](../shared/light/motion.js) launches sideways around one fixed planet.
Gravity is the only force. Try 0.51, 1.00 and 1.67 times the local circular speed.
Then try 0.82. The fourth result explains why being slower than a circular orbit
can still leave a moon in the sky.

## Building the works

Use Node.js 22.16 or later. Each `src/first-*/` directory holds a script, English
takes, word times, the edit, a stereo mix, a cover and a scene director.
[The shared player and sets](../shared/light) use a single clock for speech,
movement and captions. Both orientations have their own composition. The build
puts self-contained works in `works/first-*/`.

```sh
npm ci
npm run ci
npx playwright install chromium
npm run look works/first-ascent -- --language en
npm run look works/first-ascent -- --language en --calm
```

Substitute any of the seven work names for `first-ascent`. Each tour visits both
screen sizes. The [First Light tests](../tools/light/test.mjs) check the timing of
71 spoken passages and 144 caption cues, work metadata, the ticket clock and
the flight model. The recordings and cover art are already present for a normal build.

## Recutting sound, covers and social prints

The optional [mix](../tools/light/mix.py) needs Python 3, NumPy, SciPy, SoundFile
with MP3 support and FFmpeg. It uses the English takes and the music and effects
in the repository. It also writes 24-bit WAV masters and subtitle files to
`.look/first/renders/`. A remix replaces the corresponding mix and score under
`src/`. Only regenerate the [covers](../tools/light/covers.mjs) when making artwork.

```sh
python3 tools/light/mix.py
node tools/light/covers.mjs
npm run build
node tools/light/print.mjs
```

The [printer](../tools/light/print.mjs) needs Chromium with WebGL 2, FFmpeg with
libx264 and AAC, and ffprobe. It draws every frame from the same clock at 24 fps.
Pass one or more work names to select films, for example
`FORMAT=phone node tools/light/print.mjs first-ascent`. Use `FORMAT=wide` for the
other composition. Omit the format to render both. Exports stay in the local
`Filme/First Light/` folder.

- **Widescreen** contains 1920 × 1080 H.264 prints with separate English SRT files.
- **Portrait** contains 1008 × 1792 prints with English captions in the picture.
- **Covers** contains 1920 × 1080 JPEG artwork.

Both MP4 editions carry a 48 kHz stereo mix. The launch controls belong to the
Ascent work. Social prints show the three attempts and invite the viewer to play
on Ascent. See the [YouTube encoding guide](https://support.google.com/youtube/answer/1722171?hl=en)
and [X video guide](https://help.x.com/en/using-x/x-videos) when preparing an upload.
