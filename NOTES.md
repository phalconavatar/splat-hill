# Weapon balance notes (2026-12-04)

All changes are in `index.html`, plus the new `tools/balance-sim.js`.

## Done

- **Big bug fix: split weapons were vanishing.** The per-frame `shots = shots.filter(...)` threw away anything spawned during the step (popcorn kernels, jelly beans, dandelion seeds, piñata candy, rain-cloud drops, bubble-wrap pops). That's why Popcorn and Jelly Bean Rain "didn't do much". It now collects new pieces into a fresh list (the `update()` shots loop).
- **Jelly Bean Rain:** rain now falls around where the shot *lands* (±65px), not at the top of the arc. dmg 9.
- **Popcorn:** 5 kernels (the middle one stays on your aim), half the sideways spread, dmg 12→14.
- **Balance tweaks:**
  - Gumdrop Trio: dmg 26, tighter spread.
  - Gumdrop Fan: dmg 20, tighter spread.
  - Gumball Volley: 14→12.
  - Bouncy Ball: r24/dmg22.
  - Frog Hopper: r22/dmg20.
  - Dandelion: 7 seeds, r20/dmg15.
  - Paper Airplane: r38/dmg40, less wind push while gliding (1.8→1.2).
  - Bubble Wrap: the chain now runs *through* the landing spot (starts 60px back), dmg 12.
  - Bumblebee: r28/dmg32.
  - Zap Ball: zap 34→28.
  - Snowball: a direct hit now does real damage (scales 55%→100% with size instead of 0→100%).
- **Super Soaker reworked:** a straight jet that cuts a trench through hills (up to ~320px of dirt) before splatting, dmg 30. It used to be blocked by any hill between the tanks.

## Balance sim

Run it from the project folder:

```
node tools/balance-sim.js index.html 200 3
```

The two numbers are the trials per weapon and the trials for the slow "best aim" search. Columns:

- **perfect / good / ok:** average points with an aim aimed like a plain lob, at three levels of aim error. The % is how often it scored at all.
- **best:** the best score from a grid search over aims.
- **selfOk:** points given to the other player by hitting yourself, at "ok" aim.

Water Balloon (unlimited ammo) scores about 21 on a perfect hit. One-shot weapons are aimed at roughly 25–45. The "best" column for Super Soaker reads 0 because the search doesn't aim beams; ignore it.

## Finished 2026-12-04 (second sitting)

- **Paper Airplane:** horizontal air drag while gliding (`s.vx *= 1 - .9*dt`). Perfect-aim hits went from ~11% to ~69% (avg ~21, same as Water Balloon).
- **Dandelion:** dmg 15→18 (perfect-aim avg ~15, still the random one).
- **Weapon picker layout:** on screens 900px and wider the ammo sits in a side panel beside the field that scrolls on its own and keeps the picked weapon in view. Narrower, it's a wrapping grid under the field (2 columns on a phone), so there's no sideways scrolling.
- Play-tested in the browser: Jelly Bean Rain, Popcorn and the Super Soaker trench all work, with no console errors.

Ready to commit.

## 2026-12-18

- **Power range:** `VMAX` 640→900. A cross-field shot used to need ~84 power (often 90+); it's now ~55–65, so the slider has real range.
- **Tracer Drops:** new weapon, five drops at the same angle and power −10/−5/0/+5/+10 (`spread`). Their paths stay drawn, labelled, until that player fires again (`marks`).
- **Snoozy:** new easiest Robo level (big aim error, half its shots are Water Balloons). On Snoozy the human's aim arc doesn't fade and runs ~75% of the way to the landing spot. Robo aim errors were scaled down to match the faster shots; Sharp is still the default.
