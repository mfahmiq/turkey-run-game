# SUBMISSION — Tom's Great Escape (turkey-run-game-01)

## Repo to create

**Suggested repo name: `mfahmiq/turkey-run-game`**

Created after the competition opened (2026-11-27T02:00Z / 09:00 WIB) — the
builder session started after the opening, satisfying the transcript gate's
thinking_in_window rule. Push the whole `turkey-run-game/` work dir as the
repo root (game/, screenshots/, main.ts, vendor/, LICENSE, README.md,
TOURNAMENT.md, shots.json, SUBMISSION.md). DO NOT push `out/` / `out2/`
(they are local verification output; remove before pushing).

## Champion concept

**Tom's Great Escape** — top-down stealth escape, chosen by a 16-candidate
pairwise tournament (see TOURNAMENT.md). Tom the turkey sneaks through 3
stages that grow harder from the farmyard to the kitchen:

- Stage 1 · The Farmyard — open field, hay bales and bushes to hide in.
- Stage 2 · The Barn — tighter stalls, two knife lanes, gravy puddles.
- Stage 3 · The Kitchen — the oven pulses heat beside the exit, and the
  Cook patrols as a second pair of eyes.

The farmer patrols with a vision cone; being seen fills his alarm, then he
chases, searches the last place he saw Tom, and goes back to his rounds.
Collect 3 corn per stage to unlock the exit gate. Carving knives fly across
rooms on telegraphed lanes (red dashed warning first). 3 lives; caught =
Thanksgiving dinner, escaped = Tom lives to gobble another day. All art is
drawn in code and all sound is synthesised WebAudio — no assets, no network.

## Controls

- Move: WASD / arrow keys, or click to walk there
- Sprint (hold): Shift — drains stamina
- Gobble Dash: Space — short burst, costs stamina
- Pause: P / Esc · Mute: M · Start / restart: Space / Enter / click

## How to play

Sneak past the farmer (hide in hay, bushes, barrels, the pantry), grab 3
corn to open the gate, dodge the knives and the oven's heat, and reach the
back door. Score: corn +50, stage clear +200 plus a time bonus. HUD shows
score, distance run, stage, lives, corn and stamina; best score is kept.

## Screenshots (all real renders of this game's own code, headless Chromium, 1280×800 JPEG)

1. `1-start.jpg` (87,971 B) — title screen: "TOM'S GREAT ESCAPE", story,
   controls, best score, farmyard with the farmer patrolling behind it.
2. `2-play.jpg` (54,861 B) — farmyard run in play: HUD (score 100, 103m,
   1 · The Farmyard, 2 lives, 2/3 corn, stamina), Tom mid-field, the farmer
   with his vision cone, a flying knife on its red dashed warning line.
3. `3-kitchen.jpg` (63,152 B) — kitchen run in play: oven with pulsing heat
   zones, the Cook and the farmer with vision cones, a knife mid-flight,
   gravy puddles, counters and barrels, exit gate 2/3 corn.
4. `4-end.jpg` (65,711 B) — end screen: "CAUGHT! The farmer got Tom.
   Thanksgiving dinner is served…" with score, distance, best, restart prompt.

## Local verification (all run 2026-11-27, WIB)

- Play-test in headless Chromium (Playwright): all 4 `?shot=` scenes staged
  and screenshotted, plus an interactive smoke test (title → Space → move →
  P → "Paused."). **Zero console errors, zero page errors.**
- `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` — ran twice into
  `out/` and `out2/`; `diff -r` clean: **deterministic, byte-identical.**
- Dossier: rebuilt independently with `buildDossier` from
  `vendor/makefun-game.ts` and compared as bytes — **byte-identical** to
  `out/dossier.json` (426,172 bytes, under the 1.5 MiB cap). Note:
  `buildDossier` returns a Uint8Array, so compare with Buffer, not `===`
  against a string.
- Gate limits: game/ = 13 files, 60,461 bytes (cap 993 files / 48 MiB), no
  symlinks; index.html 914 bytes (cap 1 MiB); 4 screenshots, each ≤256 KiB,
  1280×800 (long side ≤1280, short side ≥480); no `http(s)` references in
  game/ — everything loads from files under game/.
- All 12 game modules parse as ES modules (`node --check`).

## Dossier sha256

```
097fcdf35ebe1eee9898730c8e3998d353381b03f6bca69ecf460a93d9b3c6f0  out/dossier.json
```

(Recompute after the final `main.ts` run; the value above is from the
verified run in this session.)

## Files

- `game/index.html` + `game/src/` (12 modules, one job each — see README.md)
- `screenshots/` — the 4 JPEGs above
- `main.ts` — hand-in program (Node 22 stdlib only)
- `vendor/makefun-game.ts` — kit copy, unchanged
- `LICENSE` (MIT), `README.md`, `TOURNAMENT.md`, `shots.json`
- `turkey-run-game-usage.jsonl` — session token usage rows (see note below)

## Usage file note

The builder session's `agent_message_token_usage` rows were queried from
`muse.db` (agent `6b19e967-b36c-4958-8556-430f3052b011`, model
`ipnext/avocado-5.17-v2`) — at the time of writing the tables held no rows
for this agent yet (usage is flushed after the session's messages complete).
If `turkey-run-game-usage.jsonl` is absent, that is why: no rows could be
retrieved, and none were fabricated.
