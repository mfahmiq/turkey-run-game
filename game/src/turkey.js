// Tom the turkey: movement, sprint stamina, the Gobble Dash burst, hiding,
// and the brief invulnerability after a hit. The turkey is a circle that
// slides along walls; the world owns the collision, this file owns the feel.
import { FIELD, TURKEY } from './config.js';

export function createTurkey(spawn) {
  return {
    x: spawn.x,
    y: spawn.y,
    facing: 0,
    stamina: TURKEY.staminaMax,
    dashTimeLeft: 0,
    dashCooldownLeft: 0,
    invulnerableLeft: 0,
    hidden: false,
    moving: false,
    sprinting: false,
    distanceRun: 0,
    walkTarget: null,
  };
}

export function resetTurkey(turkey, spawn) {
  turkey.x = spawn.x;
  turkey.y = spawn.y;
  turkey.facing = 0;
  turkey.stamina = TURKEY.staminaMax;
  turkey.dashTimeLeft = 0;
  turkey.dashCooldownLeft = 0;
  turkey.invulnerableLeft = 0;
  turkey.hidden = false;
  turkey.moving = false;
  turkey.sprinting = false;
  turkey.walkTarget = null;
}

/**
 * Move the turkey one step. `move` is a unit vector (or zero) from the keys;
 * when the keys are idle and a mouse walk target is set, the turkey strolls
 * toward it. Returns the distance travelled, for the distance HUD.
 */
export function stepTurkey(turkey, move, wantDash, dt, inGravy) {
  if (turkey.dashCooldownLeft > 0) turkey.dashCooldownLeft -= dt;
  if (turkey.invulnerableLeft > 0) turkey.invulnerableLeft -= dt;

  let dx = move.x;
  let dy = move.y;
  if (dx === 0 && dy === 0 && turkey.walkTarget) {
    const tx = turkey.walkTarget.x - turkey.x;
    const ty = turkey.walkTarget.y - turkey.y;
    const dist = Math.hypot(tx, ty);
    if (dist < 8) {
      turkey.walkTarget = null;
    } else {
      dx = tx / dist;
      dy = ty / dist;
    }
  }
  if (dx !== 0 || dy !== 0) turkey.walkTarget = turkey.walkTarget && move.x === 0 && move.y === 0 ? turkey.walkTarget : null;

  const wantSprint = move.sprint && turkey.stamina > 1 && (dx !== 0 || dy !== 0);
  let speed = wantSprint ? TURKEY.sprintSpeed : TURKEY.walkSpeed;
  if (inGravy) speed *= 0.55;

  if (wantDash && turkey.dashCooldownLeft <= 0 && turkey.stamina >= TURKEY.dashCost && (dx !== 0 || dy !== 0)) {
    turkey.dashTimeLeft = TURKEY.dashTime;
    turkey.dashCooldownLeft = TURKEY.dashCooldown;
    turkey.stamina -= TURKEY.dashCost;
  }
  if (turkey.dashTimeLeft > 0) {
    turkey.dashTimeLeft -= dt;
    speed = TURKEY.dashSpeed;
  }

  if (wantSprint && turkey.dashTimeLeft <= 0) turkey.stamina = Math.max(0, turkey.stamina - TURKEY.staminaDrain * dt);
  else turkey.stamina = Math.min(TURKEY.staminaMax, turkey.stamina + TURKEY.staminaRegen * dt);

  const step = speed * dt;
  const nx = turkey.x + dx * step;
  const ny = turkey.y + dy * step;
  const travelled = Math.hypot(nx - turkey.x, ny - turkey.y);
  turkey.x = Math.min(FIELD.width - TURKEY.radius, Math.max(TURKEY.radius, nx));
  turkey.y = Math.min(FIELD.height - TURKEY.radius, Math.max(TURKEY.radius, ny));
  if (dx !== 0 || dy !== 0) turkey.facing = Math.atan2(dy, dx);
  turkey.moving = dx !== 0 || dy !== 0;
  turkey.sprinting = wantSprint && turkey.moving;
  turkey.distanceRun += travelled;
  return travelled;
}

/** True while the turkey is inside a hiding spot (hay, bush, barrel, pantry). */
export function updateHidden(turkey, hides) {
  turkey.hidden = hides.some(
    (hide) =>
      turkey.x > hide.x && turkey.x < hide.x + hide.w && turkey.y > hide.y && turkey.y < hide.y + hide.h,
  );
}
