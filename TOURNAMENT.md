# Tournament — turkey-run-game-01 entry

Judge brief criteria, IN WEIGHT ORDER (RULES.txt):
1. Complete turkey escape game, shown in screenshots: turkey escaping becoming
   Thanksgiving dinner, chased by the farmer, dodging the oven and the carving
   knife; title screen, a run in play with a HUD (score / distance / lives),
   and an end screen for caught AND escaped, with restart.
2. Fun and depth: dodging, jumping, hiding, outrunning; a farmer who chases,
   searches and corners the turkey; dangers and stages that grow harder from
   the farmyard to the kitchen; a reason to run again.
3. Feel and polish: controls that answer at once, clear feedback when spotted /
   hit / caught / escaped, sound, menus, fair tuning.
4. Look and originality: its own Thanksgiving art, autumn palette, comic timing,
   a scene that reads at a glance. Never a copy of a commercial game.
5. Structure: source split into files with one clear job each, named for what
   they do.

## Candidates (16, different angles — not variations of one idea)

1. **Gobble Dash** — side-view endless runner. Turkey auto-runs right, jumps /
   slides under fences, over rolling pins and flying knives; the farmer chases
   from the left edge and gains when you stumble. One-button-ish, fast.
2. **Tom's Great Escape** — top-down stealth escape in 3 stages (farmyard →
   barn → kitchen). Farmer patrols with a vision cone; spotted = chase; lose
   him = he searches, then resumes patrol. Hay bales and bushes hide the
   turkey; corn unlocks each stage's exit; sprint stamina + a dash.
3. **Maze of the Farmhouse** — top-down maze, collect 3 keys, avoid patrolling
   farmer and knife traps, reach the back door. Fixed layout, memorisation.
4. **Flap Gobble** — flappy-style: tap to flap over fences and duck under
   thrown knives; farmer throws from below. Score = fences cleared.
5. **Oven Dodger** — vertical falling-dodge in the kitchen: knives and pots
   fall, turkey slides left/right, catches corn. (Closest in spirit to the kit
   starter "Turkey Dodge".)
6. **Turkey Kart: Thanksgiving Grand Prix** — top-down racer vs the farmer's
   tractor around the farm; knives and ovens as track hazards.
7. **Hide & Gobble** — hide-and-seek: a timer counts down to dinner; hide in
   barrels, hay, the pantry while the farmer searches room by room; move only
   while he is far away.
8. **Carve or Be Carved** — arena survival: waves of flying knives in the
   kitchen, farmer boss charges periodically; survive 90 seconds to escape.
9. **Thanksgiving Heist** — top-down stealth with an objective: steal 3
   ingredients (cranberries, stuffing, gravy boat) to cook a decoy dinner, then
   slip out the back door while the farmer hunts you.
10. **Gobble Rhythm Run** — rhythm runner: move / dash on the beat of a
    banjo track; off-beat steps alert the farmer.
11. **Crate Expectations** — push-crate puzzle: shove crates to block the
    farmer's patrol routes and open a path to the gate; turn-based-ish.
12. **Farmyard Parkour** — side-view platformer: double-jump over fences and
    troughs, swing from hooks, outrun the farmer across the farm to the woods.
13. **Turkey Tower Defense** — place scarecrows, corn piles and mud traps to
    slow the farmer's march to the coop; he arrives in waves.
14. **Night of the Turkey** — horror stealth: dark farm, the turkey carries a
    lantern, the farmer hunts by lamplight; tension, jump scares.
15. **Gobble Quest** — RPG-lite: talk to farm animals, do small quests (fetch
    corn, free the pig), earn the animals' help to escape.
16. **Corn Rush** — timed collect-a-thon: grab as much corn as possible in 60
    seconds while the farmer wanders; no real escape arc.

## Round 1 (pairwise, criteria in weight order)

- M1: #1 Gobble Dash vs #16 Corn Rush → **#1**. Corn Rush has no escape arc
  and no real chase (fails C1/C2); Dash has the farmer chase and knife dodging.
- M2: #2 Tom's Great Escape vs #15 Gobble Quest → **#2**. Quest is talky
  fetch quests; Tom's is the escape itself — farmer chases, searches, corners,
  stages farmyard → kitchen, exactly C2.
- M3: #3 Maze vs #14 Night of the Turkey → **#3**. Horror darkness reads
  badly in a shrunken screenshot (C1/C4); the maze reads at a glance and has
  real patrol-dodging.
- M4: #4 Flap Gobble vs #13 Tower Defense → **#4**. Tower defense is not an
  escape game at all (C1 framing fails); Flap is a direct escape with knives.
- M5: #5 Oven Dodger vs #12 Farmyard Parkour → **#12**. Dodger is one-axis
  and too close to the kit starter (which is house game #2 — must not echo
  it); Parkour adds jumps, hooks and a chase across the farm.
- M6: #6 Turkey Kart vs #11 Crate Expectations → **#6**. Crate puzzle is
  slow and turn-based (weak C3 feel); Kart has a visible chase, hazards and
  speed, though its escape framing is thin.
- M7: #7 Hide & Gobble vs #10 Rhythm Run → **#7**. Rhythm is off-theme and
  its beat mechanic does not serve the escape; Hide & Gobble is hiding +
  a searching farmer, straight from C2.
- M8: #8 Carve or Be Carved vs #9 Thanksgiving Heist → **#9**. Arena survival
  has no escape and no stages (C1/C2 weak); Heist has objectives, stealth and
  a slip-out ending.

## Quarter-finals

- QF1: #1 Gobble Dash vs #2 Tom's Great Escape → **#2**. Dash is one lane
  and one skill; Tom's adds hiding, searching/cornering AI, 3 stages and
  choices (C2 decides).
- QF2: #3 Maze vs #4 Flap Gobble → **#3**. Flap is one button, thin depth;
  the maze has patrols, keys and route choices.
- QF3: #12 Farmyard Parkour vs #6 Turkey Kart → **#12**. Kart is a racer,
  not an escape; Parkour is an escape on foot with a chasing farmer and a
  kitchen finish.
- QF4: #7 Hide & Gobble vs #9 Thanksgiving Heist → **#9**. Hiding alone is
  one mechanic; Heist wraps hiding inside objectives + an escape arc, so it
  has more choices and a reason to replay (C2).

## Semi-finals

- SF1: #2 Tom's Great Escape vs #3 Maze → **#2**. A fixed maze is
  memorisation; Tom's vision cones + chase/search/corner AI + 3 themed
  stages that grow harder is the deeper game (C2), and its screenshots show
  a living farm, not corridors (C4).
- SF2: #12 Farmyard Parkour vs #9 Thanksgiving Heist → **#9** (narrow).
  Parkour has great feel, but its farmer is a timer on legs; Heist's farmer
  hunts, searches and corners, and its objectives give choices beyond
  jump-timing (C2).

## Final

- #2 Tom's Great Escape vs #9 Thanksgiving Heist → **#2 WINS, absorbing #9.**

  Both are top-down stealth escapes; they differ on the objective layer.
  Heist's collect-the-ingredients objective is the one thing Tom's lacks, and
  Tom's farmyard → barn → kitchen stage arc is the one thing Heist lacks.
  The champion takes both: each stage's exit is locked until the turkey
  collects that stage's corn (the "decoy dinner" ingredients), and the three
  stages run farmyard → barn → kitchen exactly as the brief's C2 asks.

## CHAMPION — "Tom's Great Escape"

Top-down stealth escape. Tom the turkey must slip out of the farm before
Thanksgiving dinner: 3 stages (1 Farmyard, 2 Barn, 3 Kitchen), each harder
than the last. The farmer (stage 3 adds the Cook as a second patroller)
patrols with a vision cone; being seen raises the alarm — chase, then
search of the last-seen spot, then patrol again. Hide in hay bales and
bushes; sprint on stamina; Space dashes ("Gobble Dash"). Collect 3 corn per
stage to unlock the exit gate. Dodging: thrown carving knives fly across
rooms on telegraphed lines; the kitchen oven pulses heat zones; gravy
puddles slow the turkey. HUD: score, distance escaped, lives (3 hearts),
stage, corn, stamina, alarm. End screens: CAUGHT (lives out) and ESCAPED
(all 3 stages cleared), both with restart. Synthesised WebAudio sounds
(gobble, pickup, alarm sting, caught thud, escape fanfare), mute with M.
Original canvas art, autumn palette, comic timing.
