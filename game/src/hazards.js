// The dangers that are not the farmer: carving knives thrown across the
// room on telegraphed lanes, the kitchen oven's pulsing heat, and gravy
// puddles that slow the turkey down. Knives warn with a glint line before
// they fly, so a hit always feels fair.
import { KNIFE } from './config.js';

export function createHazards() {
  return {
    knives: [],
    warnings: [],
    laneTimers: [],
    heatExposure: 0,
  };
}

/** A knife lane fires on its own timer; a warning line shows first. */
export function stepKnifeLanes(hazards, lanes, dt, time) {
  for (let i = 0; i < lanes.length; i += 1) {
    const lane = lanes[i];
    if (hazards.laneTimers[i] === undefined) hazards.laneTimers[i] = lane.offset;
    hazards.laneTimers[i] -= dt;
    if (hazards.laneTimers[i] <= 0) {
      hazards.laneTimers[i] = lane.interval;
      hazards.warnings.push({ ...lane, until: time + 0.6 });
    }
  }
  for (let i = hazards.warnings.length - 1; i >= 0; i -= 1) {
    if (time >= hazards.warnings[i].until) {
      const warn = hazards.warnings.splice(i, 1)[0];
      const dx = warn.x2 - warn.x1;
      const dy = warn.y2 - warn.y1;
      const len = Math.hypot(dx, dy);
      hazards.knives.push({
        x: warn.x1,
        y: warn.y1,
        vx: (dx / len) * KNIFE.speed,
        vy: (dy / len) * KNIFE.speed,
        angle: Math.atan2(dy, dx),
        spin: 0,
      });
    }
  }
}

export function stepKnives(hazards, dt) {
  for (let i = hazards.knives.length - 1; i >= 0; i -= 1) {
    const knife = hazards.knives[i];
    knife.x += knife.vx * dt;
    knife.y += knife.vy * dt;
    knife.spin += dt * 14;
    if (knife.x < -40 || knife.x > 1000 || knife.y < -40 || knife.y > 640) {
      hazards.knives.splice(i, 1);
    }
  }
}

/** True when a flying knife touches the turkey. */
export function knifeHitsTurkey(hazards, turkey) {
  for (let i = 0; i < hazards.knives.length; i += 1) {
    const knife = hazards.knives[i];
    if (Math.hypot(knife.x - turkey.x, knife.y - turkey.y) < KNIFE.radius + 14) return true;
  }
  return false;
}

/**
 * The oven's heat zones pulse: they swell and shrink on a slow sine. Returns
 * the active heat circles (for the renderer) and whether the turkey stands
 * in one right now.
 */
export function ovenHeat(oven, time, turkey) {
  if (!oven) return { zones: [], inHeat: false };
  const pulse = 0.5 + 0.5 * Math.sin(time * 1.6);
  const zones = [
    { x: oven.x - 50, y: oven.y + 22, r: 34 + pulse * 26 },
    { x: oven.x - 50, y: oven.y + 78, r: 34 + pulse * 26 },
  ];
  const inHeat = zones.some((zone) => Math.hypot(zone.x - turkey.x, zone.y - turkey.y) < zone.r);
  return { zones, inHeat };
}

/** True when the turkey stands in a gravy puddle (slow ground). */
export function inGravy(gravy, turkey) {
  return gravy.some((pool) => Math.hypot(pool.x - turkey.x, pool.y - turkey.y) < pool.r);
}
