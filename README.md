[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/sriwedari577/word-tide/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/sriwedari577/word-tide/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# WORD TIDE

An original, complete browser word game. No build step, no network, no
library: vanilla JavaScript, CSS and DOM only, all files under `game/`.

## How to play

Letters drift in on the tide and **sink** if you ignore them. Click a
letter tile — or type its letter — to catch it into your tray. Catch
3–8 letters, then press **Enter** (or SUBMIT WORD) to score the word.
Every guess gets instant, readable feedback.

## The twist

The letters come to **you**, on a moving, sinking tide. A word is only
spellable while its letters are still afloat, so you hunt the tide
instead of staring at a fixed rack. Each round has a **theme**
(SEA, then KITCHEN, then SKY): theme words score **double** and add
**+5 seconds** to the tide. Chaining valid words builds a combo bonus: each valid word after the first
adds +10 × the words already in the streak (shown as "COMBO — N IN A ROW",
a streak count, not a points multiplier).

## Rules

- 3 rounds: SEA 60s, KITCHEN 55s, SKY 50s. The tide timer runs out,
  the round ends.
- Words must be 3–8 letters, in the built-in word list, and not already
  found in the same round. Duplicates score 0 and break the combo.
- Points: 3 letters 30, 4 letters 50, 5 letters 80, 6 letters 120,
  7 letters 180, 8+ letters 250. Theme words double the base points.
- Letters you catch come only from tiles on the tide. If the letter
  you typed is not afloat, the game tells you to wait for the next wave.
- Play Again on the end screen restarts all 3 rounds from scratch.

## Controls

- **Mouse:** click letter tiles to catch them; click SUBMIT WORD /
  CLEAR and the on-screen buttons.
- **Keyboard:** type A–Z to catch a matching tile, **Enter** submits,
  **Backspace** removes the last caught letter, **Escape** clears
  the tray.

## Screenshots

Deterministic states via `?shot=howto|play|feedback|end` (fixed seed,
same actions a player uses). See `shots.json`.

## Structure

- `game/index.html` — page shell
- `game/styles.css` — the whole look
- `game/src/main.js` — boot, state machine, game loop
- `game/src/config.js` — themes, rounds, tuning
- `game/src/words.js` — word list and validation
- `game/src/tide.js` — tide timer, tile drift, spawning, sinking
- `game/src/scoring.js` — points, theme doubling, combos
- `game/src/render.js` — DOM drawing (header, tiles, tray, screens)
- `game/src/input.js` — keyboard and mouse input
- `game/src/shots.js` — deterministic screenshot states
- `main.ts` — hands `game/` + `screenshots/` in with a dossier
- `serve.ts` — local static server (`node serve.ts`, port 8080)

## License

MIT — see `LICENSE`.
