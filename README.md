# Twin Lanterns — Spot the Difference

A spot-the-difference game in six hand-painted scenes: Harbour Dawn, Night
Market, Glass Garden, Mountain Cabin, Clocktower Square and Coral Reef.
Each scene hides 8–14 differences between the original and its twin, with
difficulty rising scene by scene.

- Click a difference on either picture; found differences ring gold on both.
- A counter and lantern pips track how many still hide; the timer bar and
  clock keep the pressure visible.
- Three hints per scene gather a glow around one unfound difference.
- Wrong clicks cost five seconds. Streaks raise the score, and finishing
  fast earns a time bonus and up to three stars.
- Keyboard play: arrow keys aim, Enter marks, H hints, P pauses, R restarts.

## Run it

Static files, no build step and no network:

```sh
node serve.ts   # then open http://localhost:8080
```

Deep links: `?level=3` opens a scene directly; `?shot=cover|garden|cabin|reef`
stages the screenshot states.

## Layout

- `game/index.html`, `game/style.css` — page and premium teal-and-amber theme
- `game/src/art-kit.js` — shared illustration primitives and palette
- `game/src/scenes-a.js`, `game/src/scenes-b.js` — the six scene painters
- `game/src/levels.js` — scene order, timers and every difference's place
- `game/src/game.js` — hunt state, markers, hints, scoring, input
- `game/src/audio.js` — synthesized WebAudio chimes
- `main.ts` — copies `game/` + `screenshots/` out and writes the dossier

Built for the make.fun best spot-the-difference game bounty
(`best-spot-the-difference-game-20261215-0400`). MIT licensed.
