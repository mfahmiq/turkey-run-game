// The farmer (and, in the kitchen, the Cook): a patroller with a vision cone
// who chases when the alarm fills, searches the last place he saw the turkey,
// then goes back to his rounds. He corners: in narrow rooms the turkey has
// nowhere to run, which is why hiding and the dash matter there.
import { FARMER } from './config.js';

export const FARMER_PATROL = 'patrol';
export const FARMER_CHASE = 'chase';
export const FARMER_SEARCH = 'search';

export function createFarmer(spawn, patrol, patrolSpeed, chaseSpeed, name) {
  return {
    name: name ?? 'Farmer',
    x: spawn.x,
    y: spawn.y,
    facing: -Math.PI / 2,
    patrol,
    patrolIndex: 0,
    patrolSpeed,
    chaseSpeed,
    state: FARMER_PATROL,
    alert: 0,
    lastSeen: null,
    loseSightLeft: 0,
    searchLeft: 0,
    searchAngle: 0,
  };
}

function angleDifference(a, b) {
  let d = a - b;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function moveToward(entity, tx, ty, speed, dt) {
  const dx = tx - entity.x;
  const dy = ty - entity.y;
  const dist = Math.hypot(dx, dy);
  if (dist < 1) return;
  const step = Math.min(dist, speed * dt);
  entity.x += (dx / dist) * step;
  entity.y += (dy / dist) * step;
  entity.facing = Math.atan2(dy, dx);
}

/**
 * Can this farmer see the turkey? Hidden turkeys are invisible; otherwise
 * the turkey must be inside the vision cone and within range, with no wall
 * between them.
 */
export function farmerSees(farmer, turkey, walls) {
  if (turkey.hidden) return false;
  const dx = turkey.x - farmer.x;
  const dy = turkey.y - farmer.y;
  const dist = Math.hypot(dx, dy);
  if (dist > FARMER.visionRange || dist < 1) return dist < 1;
  const angle = Math.atan2(dy, dx);
  if (Math.abs(angleDifference(angle, farmer.facing)) > FARMER.visionHalfAngle) return false;
  for (const wall of walls) {
    if (segmentHitsRect(farmer.x, farmer.y, turkey.x, turkey.y, wall)) return false;
  }
  return true;
}

// Does the segment (x1,y1)-(x2,y2) cross the rectangle? (Slab test.)
function segmentHitsRect(x1, y1, x2, y2, rect) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  let tmin = 0;
  let tmax = 1;
  if (Math.abs(dx) < 1e-9) {
    if (x1 < rect.x || x1 > rect.x + rect.w) return false;
  } else {
    let t1 = (rect.x - x1) / dx;
    let t2 = (rect.x + rect.w - x1) / dx;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tmin = Math.max(tmin, t1);
    tmax = Math.min(tmax, t2);
    if (tmin > tmax) return false;
  }
  if (Math.abs(dy) < 1e-9) {
    if (y1 < rect.y || y1 > rect.y + rect.h) return false;
  } else {
    let t1 = (rect.y - y1) / dy;
    let t2 = (rect.y + rect.h - y1) / dy;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tmin = Math.max(tmin, t1);
    tmax = Math.min(tmax, t2);
    if (tmin > tmax) return false;
  }
  return true;
}

/**
 * Advance one farmer one step. Returns 'spotted' the moment the alarm fills
 * (for the alarm sting), 'lost' when a chase gives up, or null.
 */
export function stepFarmer(farmer, turkey, walls, sees, dt) {
  let event = null;
  if (sees) {
    farmer.alert = Math.min(1, farmer.alert + FARMER.alertRise * dt);
    farmer.lastSeen = { x: turkey.x, y: turkey.y };
    farmer.loseSightLeft = FARMER.loseSightSeconds;
    if (farmer.alert >= 1 && farmer.state !== FARMER_CHASE) {
      farmer.state = FARMER_CHASE;
      event = 'spotted';
    }
  } else {
    farmer.alert = Math.max(0, farmer.alert - FARMER.alertFall * dt);
    if (farmer.state === FARMER_CHASE) {
      farmer.loseSightLeft -= dt;
      if (farmer.loseSightLeft <= 0) {
        farmer.state = FARMER_SEARCH;
        farmer.searchLeft = FARMER.searchSeconds;
        farmer.searchAngle = farmer.facing;
        event = 'lost';
      }
    }
  }

  if (farmer.state === FARMER_CHASE && farmer.lastSeen) {
    // Chase the live turkey while he can see it; otherwise the last seen spot.
    if (sees) moveToward(farmer, turkey.x, turkey.y, farmer.chaseSpeed, dt);
    else moveToward(farmer, farmer.lastSeen.x, farmer.lastSeen.y, farmer.chaseSpeed, dt);
  } else if (farmer.state === FARMER_SEARCH) {
    farmer.searchLeft -= dt;
    if (farmer.lastSeen) moveToward(farmer, farmer.lastSeen.x, farmer.lastSeen.y, farmer.patrolSpeed, dt);
    farmer.facing = farmer.searchAngle + Math.sin((FARMER.searchSeconds - farmer.searchLeft) * 2.4) * 1.1;
    if (farmer.searchLeft <= 0) {
      farmer.state = FARMER_PATROL;
      farmer.alert = 0;
    }
  } else {
    const target = farmer.patrol[farmer.patrolIndex];
    const before = Math.hypot(target.x - farmer.x, target.y - farmer.y);
    moveToward(farmer, target.x, target.y, farmer.patrolSpeed, dt);
    if (Math.hypot(target.x - farmer.x, target.y - farmer.y) < 6 || before < 6) {
      farmer.patrolIndex = (farmer.patrolIndex + 1) % farmer.patrol.length;
    }
  }
  return event;
}
