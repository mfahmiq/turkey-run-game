// The screenshot scenes behind ?shot=start|play|kitchen|end. Each one plays
// the real rules forward from a fresh world for a fixed number of steps,
// steered by a simple autopilot (head for the nearest corn, then the exit;
// dash away when the farmer gives chase), so every frame is what a short
// game really looks like and the same seed always gives the same frame.
// The 'end' pilot is reckless on purpose: it walks straight at the farmer
// until it is caught, as a hurried player is.
import { FIELD, STEP } from './config.js';
import {
  EVENT_CAUGHT,
  EVENT_ESCAPED,
  jumpToStage,
  resetWorld,
  stepWorld,
} from './world.js';
import { SCREEN_ESCAPED, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

const START_SECONDS = 6;
const PLAY_SECONDS = [10, 7, 5, 3];
const KITCHEN_SECONDS = [8, 6, 4];
const END_LIMIT_SECONDS = 600;
const SAMPLE = 1 / 30;

/** Steer toward a point, in unit-vector form. */
function steerToward(turkey, x, y) {
  const dx = x - turkey.x;
  const dy = y - turkey.y;
  const dist = Math.hypot(dx, dy);
  if (dist < 4) return { x: 0, y: 0, sprint: false };
  return { x: dx / dist, y: dy / dist, sprint: dist > 120 };
}

/**
 * The careful pilot: nearest uneaten corn first, then the exit; sprint away
 * from a chasing farmer and dash when he gets close.
 */
export function autopilot(world) {
  const turkey = world.turkey;
  const stage = world.stage;
  const farmers = stage.cook === null ? [stage.farmer] : [stage.farmer, stage.cook];
  for (const farmer of farmers) {
    const dist = Math.hypot(farmer.x - turkey.x, farmer.y - turkey.y);
    if (farmer.state === 'chase' && dist < 130) {
      const away = steerToward(turkey, turkey.x + (turkey.x - farmer.x), turkey.y + (turkey.y - farmer.y));
      return { move: { ...away, sprint: true }, dash: dist < 70 };
    }
  }
  let target = null;
  for (const cob of stage.corn) {
    if (!cob.eaten && (target === null || Math.hypot(cob.x - turkey.x, cob.y - turkey.y) < Math.hypot(target.x - turkey.x, target.y - turkey.y))) {
      target = cob;
    }
  }
  if (target === null) {
    const exit = stage.def.exit;
    return { move: steerToward(turkey, exit.x + exit.w / 2, exit.y + exit.h / 2), dash: false };
  }
  return { move: steerToward(turkey, target.x, target.y), dash: false };
}

/** The reckless pilot: walk straight at the farmer until caught. */
export function recklessPilot(world) {
  const turkey = world.turkey;
  const farmer = world.stage.farmer;
  return { move: steerToward(turkey, farmer.x, farmer.y), dash: false };
}

function runSteps(world, seconds, pilot) {
  let events = 0;
  for (let index = 0; index < seconds / STEP; index += 1) {
    const { move, dash } = pilot(world);
    events = stepWorld(world, move, dash, false);
    if (events & (EVENT_CAUGHT | EVENT_ESCAPED)) break;
  }
  return events;
}

/**
 * Set `world` to the named scene (start, play, kitchen or end; any other name
 * is start) and return the screen to draw over it and the best score to show.
 */
export function stageShot(name, world) {
  resetWorld(world);
  if (name !== 'play' && name !== 'kitchen' && name !== 'end') {
    for (let index = 0; index < START_SECONDS / STEP; index += 1) {
      stepWorld(world, { x: 0, y: 0, sprint: false }, false, true);
    }
    return { screen: SCREEN_TITLE, best: 0 };
  }
  if (name === 'kitchen') {
    // Jump straight to the kitchen stage for its shot. The kitchen is the
    // hardest room, so try shorter runs until one survives the staging.
    for (const seconds of KITCHEN_SECONDS) {
      resetWorld(world);
      jumpToStage(world, 2);
      runSteps(world, seconds, autopilot);
      if (!world.over) return { screen: SCREEN_PLAY, best: world.score };
    }
    return { screen: world.over ? SCREEN_OVER : SCREEN_PLAY, best: world.score };
  }
  if (name === 'end') {
    const events = runSteps(world, END_LIMIT_SECONDS, recklessPilot);
    const over = (events & EVENT_CAUGHT) !== 0 || world.over;
    return { screen: over ? SCREEN_OVER : SCREEN_PLAY, best: world.score };
  }
  // A mid-run farmyard frame: short enough to still be in stage 1, long
  // enough for the turkey to be out in the field. Retry shorter if the
  // pilot cleared the stage or got caught.
  for (const seconds of PLAY_SECONDS) {
    resetWorld(world);
    runSteps(world, seconds, autopilot);
    if (!world.over && world.stage.index === 0) return { screen: SCREEN_PLAY, best: world.score };
  }
  return { screen: world.over ? SCREEN_OVER : SCREEN_PLAY, best: world.score };
}
