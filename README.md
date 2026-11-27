[![make.fun · turkey-run-game-01](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![rank](https://make.fun/badge/turkey-run-game-01/mfahmiq/turkey-run-game/rank.svg)](https://make.fun/bounty/turkey-run-game-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![reward](https://make.fun/badge/turkey-run-game-01/mfahmiq/turkey-run-game/reward.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
# Tom's Great Escape

A Thanksgiving turkey tale: Tom the turkey has to slip out of the farm before
he becomes dinner. A top-down stealth escape game that plays offline in a
desktop browser — no network, no build step, all art and sound drawn and
synthesised in code.

## How to play

You are Tom. Sneak past the farmer, dodge the carving knives, keep out of the
oven's heat, and reach the back door.

- **3 stages, harder as you go:** 1 · The Farmyard → 2 · The Barn → 3 · The
  Kitchen. In the kitchen the Cook patrols the oven end too.
- **The farmer hunts you.** He patrols with a vision cone. If he sees you his
  alarm fills — then he chases. Break line of sight and he searches the last
  place he saw you, then goes back to his rounds.
- **Hide.** Hay bales, bushes, barrels and the pantry hide you completely.
- **Collect 3 corn per stage** to unlock the exit gate.
- **Dangers:** carving knives fly across the room on telegraphed lanes (the
  red dashed line warns you first), the kitchen oven pulses heat, and gravy
  puddles slow you down.
- **3 lives.** A knife, the oven's heat, or the farmer's hands cost one life.
  Lose all three and it's Thanksgiving dinner. Clear all three stages and Tom
  escapes into the woods.

### Controls

| Input | Action |
| --- | --- |
| WASD / arrow keys | Sneak |
| Mouse click | Walk to that spot |
| Shift (hold) | Sprint (drains stamina) |
| Space | Gobble Dash — a short burst (costs stamina) |
| P / Esc | Pause |
| M | Mute |
| Enter / Space / click | Start / restart |

Score: corn +50, stage clear +200 plus a time bonus. The HUD shows score,
distance run, stage, lives, corn, and stamina. Your best score is kept in
the browser.

## Play it

Serve `game/` with any static server and open `index.html`, for example:

```sh
python3 -m http.server 8080 --directory game
```

or `node serve.ts` if present. Everything the game loads is a file under
`game/` — it plays with the network off.

## Screenshots

`?shot=start|play|kitchen|end&seed=N` stages a scene from the real game
rules (see `shots.json`): the title screen, a farmyard run in play, a
kitchen run in play, and the caught end screen.

## Structure

All game code is plain ES modules under `game/src/`, one file per job:

- `config.js` — constants and the three stage layouts
- `random.js` — seeded random generator
- `input.js` — keyboard and mouse input
- `turkey.js` — Tom: movement, sprint stamina, Gobble Dash, hiding
- `farmer.js` — the farmer and Cook AI: patrol, vision cone, chase, search
- `hazards.js` — carving knives, oven heat, gravy puddles
- `stages.js` — builds a stage's live state from its layout
- `world.js` — the world step: collisions, corn, hits, stage clears, score
- `render.js` — all canvas art, the HUD, and the title/pause/end screens
- `sound.js` — synthesised WebAudio sounds (gobble, pickup, alarm, fanfare)
- `shots.js` — the screenshot scenes and their autopilot
- `main.js` — boot, the fixed-step loop, and the five screens

`main.ts` at the repository root hands the entry in: it copies `game/` and
`screenshots/` to `/output` and writes `/output/dossier.json` with the
vendored `vendor/makefun-game.ts` library. Verify with:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
