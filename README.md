[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/tanakatsu33/moonfox-pointclick/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/tanakatsu33/moonfox-pointclick/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

# PIP & THE MOON GATE
### A tiny point-and-click adventure

One night a year, the Moon Gate blooms. Pip, a little fox in a teal scarf, wants to see it. But the gate asks for a key, and the garden asks for a kindness.

A complete, gentle adventure in two original, code-painted rooms: a lantern-lit garden and a glasshouse full of sleeping light. Find objects, listen to Elder Owl Miro, open the gate and help a moonflower bloom. A few minutes, no failure state, and a final keepsake score for curiosity and kindness. Miro remembers what you have found. You can return to the garden if you leave anything behind.

Every shape is painted on canvas. Every sound is synthesized locally with WebAudio. No images, fonts, engines, dependencies, trackers or network services are used by the game.

## Play locally

With Node 22.18 or newer:

```
node serve.ts
```

Open `http://localhost:8080`. Alternatively serve `game/` from any static web server. No build step.

## Controls

- Click the scene to walk. Click a labeled glint to take, talk or inspect.
- Click a satchel object, then a hotspot to use it. Click it again or press Esc to deselect.
- Arrow keys / WASD: walk. E / Enter: approach and interact with the nearest hotspot.
- 1: select the key. 2: select the watering can.
- M: mute / unmute. R on the ending: wander again.
- Enter or click: begin from the title.

The rain can is full when found. The key is retained as a keepsake after opening the gate. The final score rewards a timely visit, ringing the firefly bell and hearing all three owl stories; taking your time never prevents completion.

## File map

- `game/index.html`: accessible canvas shell and responsive presentation.
- `game/src/main.js`: boot, animation, scene overlays and state machine.
- `game/src/input.js`: pointer and keyboard controls.
- `game/src/world.js`: hotspots, actions, puzzle progression, score.
- `game/src/pip.js`: fox painting and walking animation.
- `game/src/dialogue.js`: story script and dialogue strip.
- `game/src/inventory.js`: satchel icons and selection.
- `game/src/audio.js`: gesture-activated synthesis.
- `game/src/render.js`: shared painting helpers and both rooms.
- `game/src/shots.js`: deterministic real-render screenshot staging.
- `shots.json`: four capture names and query strings.
- `screenshots/`: original browser captures, cover first.
- `main.ts`: static-file hand-in and deterministic dossier generation.
- `vendor/makefun-game.ts`: unchanged kit dossier library.
- `serve.ts`: standard-library development server.
- `tools/capture.mjs`: browser capture and end-to-end play checks (uses an externally installed Playwright only for development).

## Hand-in

```
MAKEFUN_OUTPUT_DIR=/tmp/pip-output node main.ts
```

This copies `game/`, `screenshots/` and writes the kit-generated `dossier.json`. There are no runtime dependencies. The four `?shot=start|play|use|over&seed=1` views freeze the actual renderer for reproducible screenshots; normal play has no query string. MIT licensed.
