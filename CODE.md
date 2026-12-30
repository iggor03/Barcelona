# The code

For Claude, or anyone who changes the code. This is the Barcelona copy. [MANUAL.md](https://github.com/iggor03/Cordoba/blob/main/MANUAL.md) in the Córdoba repository is the master and says what the app does and which data a city needs. This file says how the code works and how to copy it without new bugs. Last updated: 30 December 2026, version 22.

**The code in this repository is the real thing.** It already contains every fix. This file explains it and does not replace it. If the two disagree, the code is right: correct this file.

## Making another city with exactly the same app

1. Copy all files. Never write a function again from a description.
2. Change only the city lines (list in `MANUAL.md`, "Lines in index.html that belong to Córdoba") and the data files. No tidying up, renaming or improving on the way.
3. Same design: Light, Dark, fonts, pins and icons stay exactly the same in every city. New are only `icon.png` and `city-theme.js`, the city's own theme.
4. Compare with the master: `git diff --no-index CORDOBA/index.html NEW/index.html`, and the same for `sw.js`. Every changed line must be a city line. Put anything else back. `leaflet.js`, `leaflet.css` and `themes.js` must be identical.
5. Run `node --check` on every `.js` file, and on the last script of `index.html` saved as a file.
6. Run all tests from `city-kit.zip`. They use Córdoba names, positions and counts, so change those first. Run them on the untouched Córdoba app too: a test that fails there is a problem of the test.
7. A bug found in a new city is fixed in Córdoba first, then copied to the others, and added to the table below.

The functions are then the same. New data can still hold new mistakes, such as a wrong opening time or pin, so the checklist in `MANUAL.md` is needed as well.

## How it is built

- One page, `index.html`, plain JavaScript, no framework and no build step. The map is Leaflet 1.9.4, included as a file.
- Order of loading: `city-theme.js`, then a tiny script at the top sets the theme and language before anything is drawn and loads the one language file. Then `leaflet.js`, `places.js`, `routes.js`, `food.js`, `info.js`, `themes.js`, `guide.js`, and last the big script.
- The big script stands between `{` and `}`, so its names are not visible from outside. Tests that need them add an `Object.assign(window, {...})` before the last lines.
- `state -> draw() -> page`: a tap changes `S`, then `save()`, then `draw()` draws the map and `render()` the panel. Nothing is changed in the page directly.

### What the phone stores

`S`, saved under `barcelona-walk`:

| Name | What |
|---|---|
| `day`, `date`, `time`, `start`, `loop` | Chosen tab, date of day 1, start time, start and end of the route |
| `seen` | Visited places |
| `skip`, `added`, `custom` | Places taken out, places moved to a day, own places |
| `far` | Measured walking distances of own places |
| `log` | History |
| `trip`, `queue`, `who` | Shared trip, changes not sent yet, name in the history |
| `look`, `lang`, `gl` | Theme, language, language of the audio. **This phone only** |

Only what goes through `put(path, value)` reaches the other phones.

### Where to find things in index.html

| Part | Main functions |
|---|---|
| Food and price levels | `FOODS`, `PRICED`, `money`, `fare`, `suits`, `foodPage`, `foodList`, `foodCard`, `ensure`, `addFood` |
| Info tab | `infoPage`, `infoRows` (`pairs` in the master), `INFO` in `info.js`. The tab is `t10` here, `t8` in the master |
| Languages | `T` (one text), `translate` (a piece of the page), `foodWord` |
| Shortest route | `shortest` (exact, up to 16 stops), `nearly` (above that), `dist`, `guess` |
| Street paths | `path`, `overStreets` (from the saved paths), `findPath` (asked from the foot router) |
| Hours and warnings | `hoursOn`, `warning`, `HOLIDAYS` |
| Map | `levels`, `plainTiles`, `askLive`, `again` (tries again), `wear`, `LOOKS`, `MAP_PAINT`, `painted` (paints a saved picture), `saved`, `flagIcon`, `PIN` |
| Themes | `CITY_THEME` in `city-theme.js`, `OWN`, `wanted` (which theme), `LOOKS`, `restyle`, `SWATCH`, `#mark` (the logo) |
| Panel | `move`, `measure`, `ys`, `down`, `drags`, `up` |
| Pages | `list`, `single`, `places`, `pick`, `history_`, `goPage`, `settings` |
| Own places | `find` (search and links), `create`, `measureFar` |
| Shared trip | `connect`, `receive`, `send`, `host`, `offer`, `accept`, `share`, `leave` |
| History | `note`, `setDay`, `undo`, `goBack` |
| Walking | `begin`, `steer`, `step`, `progress`, `betterOrder`, `walking`, `finish`, `mark`, `locate`, `gpsHelp`, `compass`, `goNow` |
| Audio | `openTour`, `fetchTour`, `toStop`, `gPage`, `gPlaces`, `gState`, `mini`, `saveAll` |

### Without signal (sw.js)

- Three boxes: `barcelona-22` for the app, `barcelona-map-3` for the saved map, `barcelona-audio` for the audio. An update empties only the first.
- App files: the newest version if it answers within 5 seconds, otherwise the saved one. Map pictures: the saved one first. Audio is handled by the page.
- Every new file must be added to `CORE`, once. Raise the number in `CACHE` with every update.

### Outside services, all free and without a key

| Service | For |
|---|---|
| tile.openstreetmap.org | Live map |
| routing.openstreetmap.de | Walking paths and distances |
| nominatim.openstreetmap.org | Search for a place |
| The user's own Firebase | Shared trip |
| Google Maps links | Street View, hours and reviews |

Use them gently: no bulk downloads, and always show the OpenStreetMap credit.

## What is different from the Córdoba app

- **Four days.** `NDAYS` is 4 and `ALL` is `NDAYS + 1`, the "All days" tab. `EACHDAY` lists the days, `pairs()` lays out the day buttons in rows of two. Everywhere the master has 1, 2 and 3 for the two days and both, this copy uses these names.
- **All days** has more than 16 stops, so `nearly` finds a very short order there. Each single day uses `shortest`, which is exact.
- **Metro, bus and train.** `RIDES` names the kinds of transport, `transit(to, from)` makes a Google Maps link with public transport, and walks longer than `FARWALK` (1200 metres) show that link. Each sight has its stations in `go` in `places.js`. The texts for each day are in the "Getting around" block of the day list.
- **Plan of the audio guide.** Drawn for the Sagrada Família, with the words `nat`, `pas`, `glo` and `aps` in `guide.js`.
- **Saved map** pictures are `map-*.webp` in the main folder, not in `tiles/`. Light and Dark are identical to Córdoba.
- **Barcelona theme.** `city-theme.js`: sandstone, deep sea-green and the colours of Gaudí's mosaics, with an own drawing of the Sagrada Família towers as the logo.
- **Street paths.** `LEGS` joins every sight with its nearest ones, so all routes follow streets without signal too.
- **Catalan** is the sixth language. Its audio is the Spanish one.
- **Food** comes from OpenStreetMap (30 December 2026) together with the city's register of ground-floor premises (Ajuntament de Barcelona, 2024, CC BY 4.0). Places of the register stay only if they are on today's map.

## Changing a function safely

1. Search for a name before using it. The script is long, and two things with one name stop the whole app.
2. A new English text needs a line in `keys.json` and in every language file, then run `build.js`.
3. Text from people or from the shared trip goes through `clean()` before it is shown.
4. Check in all three themes, all languages, at 360 and 393 pixels wide, and without signal.
5. Raise `CACHE`, run the tests, update this file and the list of changes in `MANUAL.md`.

## Bugs we already fixed: check that they stay fixed

| What went wrong | Why | How it is solved | Test |
|---|---|---|---|
| Map stayed empty with weak signal | The app tried the live map only once | It keeps trying, with the saved map below it | `t21` |
| Saved map gone after an update | The update cleared everything first | Map pictures and audio have their own boxes that updates leave alone | `t21` |
| Pulling the panel up moved the page, uncovered the camera area and slid sideways | The panel used the class name `top` of the tab bar | It is called `raised`, and the panel cannot slide sideways | `t23` |
| The Dark map was blurry | It was saved pictures, enlarged | The live map is recoloured on the phone | `t20` |
| The Dark map was grainy: jagged letters, red dots | Each dot jumped to the nearest colour in a list, and streets were lighter than the ground but darker than letters | Dark uses a smooth change of colour, with brightness going one way only | `t30` |
| Tabs squeezed together | Too many for the width | The tab row scrolls sideways | `t24` |
| "Location is off" with no way forward | iPhone needs permission in two places | The app shows the steps and a Try again button | `t16` |
| Price filters hard to find | They were hidden among the others | They have their own row | `t26` |
| Whole app stopped after a small change | Two things in the code had the same name (`clock`, `ask`, `L`) | Search for a name before using it, then check the code | `node --check`, any test |
| Texts left in English after a change | The English text no longer matched the language file | Change both together | `t24` |
| Buttons cut off in German and Russian | Longer words | Shorter words chosen | `t24` |
| A time just before a full hour showed the hour before (12:00 for 13:00) | Hours were cut off, minutes were rounded | `clock` rounds first, then splits | `t29` |
| Adding a place did nothing for 20 seconds or more | The app waited for a service that was down, without a limit | Address, distance and search requests stop after 4, 5 and 8 seconds, and the app goes on without the answer | `t31` |

`node --check` does not notice when `L` is used for something else. The map then does not appear, so open the app and look.
