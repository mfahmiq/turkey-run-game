// The world: everything that happens in a run — the turkey, the stage, the
// farmers, the hazards — advanced one fixed step at a time. It reports events
// (corn eaten, hit, caught, stage cleared, escaped) and keeps the score.
import {
  CORN_PER_STAGE,
  CORN_SCORE,
  FIELD,
  HEAT_EXPOSURE_SECONDS,
  LIVES_START,
  STAGE_CLEAR_SCORE,
  STEP,
  TURKEY,
} from './config.js';
import { createTurkey, resetTurkey, stepTurkey, updateHidden } from './turkey.js';
import { farmerSees, stepFarmer, FARMER_CHASE } from './farmer.js';
import { inGravy, knifeHitsTurkey, ovenHeat, stepKnifeLanes, stepKnives } from './hazards.js';
import { loadStage, stageCount } from './stages.js';

export const EVENT_NONE = 0;
export const EVENT_CORN = 1;
export const EVENT_HIT = 2;
export const EVENT_CAUGHT = 4;
export const EVENT_STAGE_CLEAR = 8;
export const EVENT_ESCAPED = 16;
export const EVENT_SPOTTED = 32;
export const EVENT_LOST = 64;

export function createWorld(random) {
  const world = {
    random,
    turkey: createTurkey({ x: 70, y: 300 }),
    stage: loadStage(0),
    lives: LIVES_START,
    score: 0,
    stageTime: 0,
    banner: null,
    bannerLeft: 0,
    heatZones: [],
    over: false,
    escaped: false,
  };
  return world;
}

export function resetWorld(world) {
  world.stage = loadStage(0);
  resetTurkey(world.turkey, world.stage.def.spawn);
  world.lives = LIVES_START;
  world.score = 0;
  world.stageTime = 0;
  world.banner = null;
  world.bannerLeft = 0;
  world.heatZones = [];
  world.over = false;
  world.escaped = false;
}

function collideWithWalls(entity, radius, walls) {
  for (const wall of walls) {
    const closestX = Math.min(wall.x + wall.w, Math.max(wall.x, entity.x));
    const closestY = Math.min(wall.y + wall.h, Math.max(wall.y, entity.y));
    const dx = entity.x - closestX;
    const dy = entity.y - closestY;
    const dist = Math.hypot(dx, dy);
    if (dist < radius && dist > 0) {
      entity.x = closestX + (dx / dist) * radius;
      entity.y = closestY + (dy / dist) * radius;
    } else if (dist === 0) {
      entity.x = wall.x - radius;
    }
  }
  entity.x = Math.min(FIELD.width - radius, Math.max(radius, entity.x));
  entity.y = Math.min(FIELD.height - radius, Math.max(radius, entity.y));
}

function hurtTurkey(world) {
  world.lives -= 1;
  world.turkey.invulnerableLeft = 1.6;
  world.stage.hazards.heatExposure = 0;
  if (world.lives <= 0) {
    world.over = true;
    return EVENT_CAUGHT;
  }
  resetTurkey(world.turkey, world.stage.def.spawn);
  world.turkey.invulnerableLeft = 1.6;
  return EVENT_HIT;
}

function startStage(world, index) {
  world.stage = loadStage(index);
  resetTurkey(world.turkey, world.stage.def.spawn);
  world.turkey.invulnerableLeft = 1.0;
  world.stageTime = 0;
  world.banner = world.stage.def.name;
  world.bannerLeft = 1.6;
}

/** Jump to a stage without the banner (used by the kitchen screenshot). */
export function jumpToStage(world, index) {
  startStage(world, index);
  world.bannerLeft = 0;
}

/**
 * Advance the world one fixed step. `move` is the input direction, `dash`
 * is true on the frame Space was pressed, `attract` runs the farm idle
 * (title screen background). Returns an event bitmask.
 */
export function stepWorld(world, move, dash, attract) {
  const stage = world.stage;
  const turkey = world.turkey;
  stage.time += STEP;
  world.stageTime += STEP;
  if (world.bannerLeft > 0) world.bannerLeft -= STEP;

  stepKnifeLanes(stage.hazards, stage.def.knifeLanes, STEP, stage.time);
  stepKnives(stage.hazards, STEP);

  // The turkey strolls on the title screen so the farm feels alive.
  const idleMove = attract ? { x: 0, y: 0, sprint: false } : move;
  const gravy = inGravy(stage.def.gravy, turkey);
  stepTurkey(turkey, idleMove, attract ? false : dash, STEP, gravy);
  collideWithWalls(turkey, TURKEY.radius, stage.def.walls);
  updateHidden(turkey, stage.def.hides);

  let events = EVENT_NONE;
  const farmers = stage.cook === null ? [stage.farmer] : [stage.farmer, stage.cook];
  for (const farmer of farmers) {
    const sees = attract ? false : farmerSees(farmer, turkey, stage.def.walls);
    const event = stepFarmer(farmer, turkey, stage.def.walls, sees, STEP);
    collideWithWalls(farmer, 17, stage.def.walls);
    if (event === 'spotted') events |= EVENT_SPOTTED;
    if (event === 'lost') events |= EVENT_LOST;
  }

  if (attract) return events;

  // Corn: collect all three and the exit gate swings open.
  for (const cob of stage.corn) {
    if (!cob.eaten && Math.hypot(cob.x - turkey.x, cob.y - turkey.y) < 26) {
      cob.eaten = true;
      stage.cornCollected += 1;
      world.score += CORN_SCORE;
      events |= EVENT_CORN;
      if (stage.cornCollected >= CORN_PER_STAGE) stage.exitOpen = true;
    }
  }

  // The oven's heat: stand in it too long and Tom gets cooked.
  const heat = ovenHeat(stage.def.oven, stage.time, turkey);
  world.heatZones = heat.zones;
  if (heat.inHeat && turkey.invulnerableLeft <= 0) {
    stage.hazards.heatExposure += STEP;
    if (stage.hazards.heatExposure >= HEAT_EXPOSURE_SECONDS) {
      events |= hurtTurkey(world);
      if (world.over) return events;
    }
  } else {
    stage.hazards.heatExposure = Math.max(0, stage.hazards.heatExposure - STEP * 2);
  }

  // A flying carving knife ends the run's current life.
  if (turkey.invulnerableLeft <= 0 && knifeHitsTurkey(stage.hazards, turkey)) {
    events |= hurtTurkey(world);
    if (world.over) return events;
  }

  // Caught by hand: a farmer (or the Cook) close enough grabs Tom.
  if (turkey.invulnerableLeft <= 0) {
    for (const farmer of farmers) {
      if (Math.hypot(farmer.x - turkey.x, farmer.y - turkey.y) < 27) {
        events |= hurtTurkey(world);
        if (world.over) return events;
        break;
      }
    }
  }

  // The exit: open only once every corn is collected.
  const exit = stage.def.exit;
  if (
    stage.exitOpen &&
    turkey.x > exit.x - 6 &&
    turkey.x < exit.x + exit.w + 6 &&
    turkey.y > exit.y &&
    turkey.y < exit.y + exit.h
  ) {
    const timeBonus = Math.max(0, Math.round(120 - world.stageTime) * 2);
    world.score += STAGE_CLEAR_SCORE + timeBonus;
    if (stage.index + 1 >= stageCount()) {
      world.escaped = true;
      world.over = true;
      events |= EVENT_ESCAPED;
    } else {
      startStage(world, stage.index + 1);
      events |= EVENT_STAGE_CLEAR;
    }
  }
  return events;
}

export function worldDistanceMetres(world) {
  return Math.floor(world.turkey.distanceRun / 50);
}

export function farmerChasing(world) {
  const stage = world.stage;
  if (stage.farmer.state === FARMER_CHASE) return true;
  return stage.cook !== null && stage.cook.state === FARMER_CHASE;
}
