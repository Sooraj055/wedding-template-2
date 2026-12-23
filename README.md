# Wedding Invitation Website: Kerala Temple-Door Template

A recreation of the invitation shown in `Video-47303.mp4`. It opens with carved temple doors that swing open onto a backwater scene. Then comes a "Tap to Open" button, and after it a long blush-pink invitation page that guests scroll through.
It is plain HTML, CSS and JavaScript. There is no build step and nothing to install.

## Experience (in order)

1. **Doors.** Carved teak doors sit under a wooden arch with jasmine garlands, a **Tap to Open** button and a **SKIP** button. Nothing moves until the guest taps.
2. **Tap to Open.** The music starts and the doors swing inward in 3D while the backwater scene zooms out. A gold arch outline draws itself and a lotus appears. Then the invitation lines fade in one by one.
3. **Into the invitation.** Scrolling walks through the doorway. The carved frame and doors sweep past, the scene drifts closer and dissolves, and the invitation rises up underneath. It is tied to the scroll position, so scrolling back up reverses it. If the guest doesn't scroll, a "Scroll" hint appears and the same walk-through glides by itself after a few seconds.
4. **Invitation page.** It has these sections:
   - Hero (hanging lamp, garlands, names, temple scene, arrow button)
   - Blessing (Ganesha, Sanskrit verse, translation, lotus pond)
   - Our Story (two arched portraits, three short moments)
   - Our Families (two arched cards that turn to face each other and are tied by a thread)
   - The Lamps (an arched window opens to a temple at night, its wicks light one by one, the date appears)
   - The Wedding (date and time, live countdown, Google and Apple calendar buttons)
   - The Celebrations (list of functions)
   - Venue (framed illustration, address, Get Directions, travel notes)
   - Thank You (with a Replay invitation button)
5. **On every section.** Titles are written in, drawings are uncovered, and art moves at different depths. Swag dividers draw themselves in, and garlands swing with the scroll.
6. **Always visible.** A music on/off button and a menu button that jumps to each section.

## Folder layout

```
index.html              page structure (no wedding text inside)
config.js               ← ALL wedding details live here
css/
  variables.css         colours, fonts, sizes, animation timings
  base.css  components.css  intro.css  sections.css  animations.css
  motion.css            scroll effects, lamps, celebrations
js/
  content.js            fills text/images from config.js
  components.js         reusable ornaments, dividers, scenes, arch frames
  icons.js              inline SVG icons
  intro.js              door opening sequence
  reveal.js             scroll reveal animations
  music.js  countdown.js  calendar.js  menu.js  main.js
  motion.js             scroll effects (settings at the top)
  drift.js              jasmine petals and lamp sparks
  vendor/number-flow.js rolling countdown digits (MIT)
assets/
  images/intro/         door.webp, door-right.webp, arch-frame.webp, arch-leaves.webp,
                        backwater-scene.webp  (pre-rendered, fast)
source/intro/           editable SVG originals of the opening artwork
tools/render-intro-art.ps1  re-exports source/intro/*.svg → images/intro/*.webp
  images/decor/         lamp, uruli, lotus, temple, palm & house strips, garland, venue
  images/photos/        groom.webp, bride.webp  (painted samples)
  audio/background.mp3  placeholder music
```

## Customising for a couple

### 1. Text, names, dates and venue: edit `config.js` only
Everything in it is a made-up sample. Change each value to the couple's own:

| Detail | Key in `config.js` |
|---|---|
| Names | `couple.groomName`, `couple.brideName`, `couple.coupleNames` |
| Verse and meaning | `blessing.*` |
| Story line and moments | `story.tagline`, `story.moments` |
| Families | `families.groom.*`, `families.bride.*`, `families.siblings`, `families.blessingsText` |
| Night scene | `lamps.*` (keep its date the same as `wedding`) |
| Date and time shown | `wedding.dayLabel`, `wedding.dateLabel`, `wedding.timeLabel`, `wedding.eventName` |
| Countdown and calendar date | `wedding.startISO`, `wedding.endISO`, e.g. `"2027-02-14T11:00:00+05:30"` |
| Functions | `events.list` |
| Venue | `venue.name`, `venue.address`, `venue.mapsLink`, `venue.travel` |
| Footer credit | `footer.*` |

- **Long names:** they shrink automatically to stay on one line.
- **Map link:** if `mapsLink` is empty, a Google Maps search for the venue name and address is used instead.

### 2. Photos
1. Put portrait photos, about 4:5 (for example 800×1000 JPG), in `assets/images/photos/`.
2. Point `couple.groomPhoto` and `couple.bridePhoto` at them.

The arched gold frame is applied automatically.

### 3. Venue picture and backgrounds
- **Venue picture:** set `venue.image` to any image. It is cropped into the arched frame.
- **Opening scene:** replace `assets/images/intro/backwater-scene.webp` with your own image (WebP or JPG, portrait, about 1040×2080). If you use a different file name, update the `<img class="intro-bg">` in `index.html`.
- **Doors and frame:** the opening artwork is shown as pre-rendered WebP images, because the editable SVGs in `assets/source/intro/` use heavy lighting effects that would make the site lag. After editing an SVG there, run `powershell -ExecutionPolicy Bypass -File tools/render-intro-art.ps1` to re-export it. You can also simply replace the WebP files with your own images (for example a photo of real doors).

### 4. Decorative art
Every illustration is a WebP in `assets/images/decor/`. To swap one, replace the file and keep the same name.

### 5. Music
- **Replace the track:** swap `assets/audio/background.mp3`, or change `media.music`.
- **Volume:** set `media.musicVolume`.
- **When it plays:** music starts when the guest taps **Tap to Open** (or **Skip**). Guests can mute it with the speaker button.

### 6. Colours, fonts and animation speed
Edit `css/variables.css`:
- **Colours:** `--bg`, `--maroon`, `--gold` and the rest.
- **Fonts:** `--f-script` and the other font variables.
- **Animation speed:** `--reveal-dur`, `--reveal-stagger`, `--reveal-shift`.

The door timeline is described at the top of `css/intro.css`. To change how long the opened doorway waits before gliding into the invitation by itself, set `intro.autoEnterAfterMs`. The walk-through depth and fade amounts are the `--p` rules at the top of `css/intro.css`.

## Running locally

Run this from the project folder:

```powershell
python -m http.server 5173
```

Then open http://localhost:5173. Opening `index.html` directly also works, but a local server is closer to how the site behaves when it's live.

## Deploying

Upload the whole folder to any static host. Each of these is free:
- **Netlify:** drag and drop the folder at app.netlify.com/drop.
- **Vercel:** run `npx vercel` in the folder.
- **GitHub Pages:** push the folder to a repo, then enable Pages in Settings → Pages.
- **Cloudflare Pages:** create a new project and upload the folder.

**WhatsApp link previews:** the picture is `assets/images/og-preview.jpg`. After changing the names or date, run `python tools/build_og.py` to remake it. If the site moves to another address, update the `og:url` and `og:image` tags in `index.html`.

## Notes

- **Artwork:** the original video uses photographic and watercolour artwork that can't be copied. The artwork here was generated for this site in the same style, so you can swap it for your own art or photos.
- **Performance:** every animation uses only movement and fading, which phones handle smoothly. Heavy artwork is pre-rendered, and images further down the page load only as the guest scrolls toward them.
- **Browser support:** current Chrome, Safari (iOS) and Firefox. Motion is reduced automatically for guests who choose reduced motion in their device settings.
