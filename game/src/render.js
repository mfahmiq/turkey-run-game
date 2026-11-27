// Every pixel of Tom's Great Escape: the farm, the barn, the kitchen, the
// turkey, the farmer and the Cook, the knives and the oven, the HUD, and the
// title / pause / caught / escaped screens. All art is drawn in code — no
// image files — in one autumn palette, so every frame reads at a glance.
import { FIELD, FARMER } from './config.js';
import { worldDistanceMetres } from './world.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';
export const SCREEN_ESCAPED = 'escaped';

const AUTUMN = {
  grass: '#8fae4e',
  grassDark: '#7a9c3f',
  dirt: '#d9a066',
  barnWood: '#a9805a',
  barnFloor: '#c9a06a',
  kitchenFloor: '#e8dcc0',
  kitchenTile: '#d9c9a3',
  wall: '#8a5a33',
  wallTop: '#a9743f',
  counter: '#7c6a55',
  counterTop: '#b09a7a',
  hay: '#e8c85a',
  bush: '#4d7a35',
  barrel: '#9c6b3f',
  pantry: '#6b4a2f',
  ovenBody: '#5a5a60',
  ovenFire: '#ff7a1a',
  gravy: '#8a5a1e',
  corn: '#ffd23f',
  gate: '#3f7a2a',
  gateOpen: '#7ddc4a',
  hudBar: 'rgba(42, 26, 14, 0.88)',
  hudText: '#ffe9b8',
  alarm: '#ff3b30',
  calm: '#ffe9b8',
};

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawGround(ctx, stage) {
  const def = stage.def;
  if (def.ground === 'kitchen') {
    ctx.fillStyle = AUTUMN.kitchenFloor;
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    ctx.fillStyle = AUTUMN.kitchenTile;
    for (let y = 0; y < FIELD.height; y += 60) {
      for (let x = (y / 60) % 2 === 0 ? 0 : 30; x < FIELD.width; x += 60) {
        ctx.fillRect(x, y, 28, 28);
      }
    }
    return;
  }
  if (def.ground === 'barn') {
    ctx.fillStyle = AUTUMN.barnFloor;
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    for (let y = 0; y < FIELD.height; y += 48) ctx.fillRect(0, y, FIELD.width, 3);
    return;
  }
  ctx.fillStyle = AUTUMN.grass;
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  ctx.fillStyle = AUTUMN.grassDark;
  for (let i = 0; i < 40; i += 1) {
    const x = ((i * 173) % 940) + 10;
    const y = ((i * 269) % 580) + 10;
    ctx.beginPath();
    ctx.ellipse(x, y, 26, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = AUTUMN.dirt;
  ctx.beginPath();
  ctx.ellipse(480, 300, 330, 150, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawWalls(ctx, stage) {
  for (const wall of stage.def.walls) {
    ctx.fillStyle = stage.def.ground === 'kitchen' ? AUTUMN.counter : AUTUMN.wall;
    roundRect(ctx, wall.x, wall.y, wall.w, wall.h, 6);
    ctx.fill();
    ctx.fillStyle = stage.def.ground === 'kitchen' ? AUTUMN.counterTop : AUTUMN.wallTop;
    roundRect(ctx, wall.x + 3, wall.y + 3, wall.w - 6, Math.max(6, wall.h / 3), 4);
    ctx.fill();
  }
  // The field's edge fence.
  ctx.strokeStyle = '#6b4423';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, FIELD.width - 8, FIELD.height - 8);
}

function drawHides(ctx, stage) {
  for (const hide of stage.def.hides) {
    if (hide.kind === 'hay') {
      ctx.fillStyle = AUTUMN.hay;
      ctx.beginPath();
      ctx.ellipse(hide.x + hide.w / 2, hide.y + hide.h / 2, hide.w / 2, hide.h / 2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#b89a2e';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(hide.x + hide.w / 2, hide.y + hide.h / 2, hide.w / 3, hide.h / 3, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else if (hide.kind === 'bush') {
      ctx.fillStyle = AUTUMN.bush;
      for (const [ox, oy, r] of [[0.25, 0.5, 20], [0.5, 0.35, 24], [0.75, 0.55, 20], [0.5, 0.65, 18]]) {
        ctx.beginPath();
        ctx.arc(hide.x + hide.w * ox, hide.y + hide.h * oy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (hide.kind === 'barrel') {
      ctx.fillStyle = AUTUMN.barrel;
      roundRect(ctx, hide.x, hide.y, hide.w, hide.h, 10);
      ctx.fill();
      ctx.fillStyle = '#7a4f2a';
      ctx.fillRect(hide.x, hide.y + hide.h / 3, hide.w, 5);
      ctx.fillRect(hide.x, hide.y + (hide.h * 2) / 3, hide.w, 5);
    } else {
      ctx.fillStyle = AUTUMN.pantry;
      roundRect(ctx, hide.x, hide.y, hide.w, hide.h, 8);
      ctx.fill();
      ctx.fillStyle = '#8a5a33';
      ctx.fillRect(hide.x + 8, hide.y + 10, hide.w - 16, 6);
      ctx.fillRect(hide.x + 8, hide.y + hide.h - 16, hide.w - 16, 6);
    }
  }
}

function drawCorn(ctx, stage, time) {
  for (const cob of stage.corn) {
    if (cob.eaten) continue;
    const bob = Math.sin(time * 3 + cob.x) * 2;
    ctx.fillStyle = AUTUMN.corn;
    ctx.beginPath();
    ctx.ellipse(cob.x, cob.y + bob, 12, 8, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4d7a35';
    ctx.fillRect(cob.x - 13, cob.y + bob - 2, 7, 4);
    ctx.fillStyle = '#e8a91c';
    ctx.beginPath();
    ctx.arc(cob.x + 3, cob.y + bob - 3, 2, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawOven(ctx, stage, time) {
  const oven = stage.def.oven;
  if (!oven) return;
  ctx.fillStyle = AUTUMN.ovenBody;
  roundRect(ctx, oven.x, oven.y, oven.w, oven.h, 8);
  ctx.fill();
  const flicker = 0.7 + 0.3 * Math.sin(time * 9);
  ctx.fillStyle = AUTUMN.ovenFire;
  ctx.globalAlpha = flicker;
  roundRect(ctx, oven.x + 10, oven.y + 14, oven.w - 20, 30, 6);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#2a2a2e';
  ctx.fillRect(oven.x + 10, oven.y + 56, oven.w - 20, 4);
  ctx.fillStyle = '#ffe9b8';
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('OVEN', oven.x + oven.w / 2, oven.y + oven.h - 8);
}

function drawHeatZones(ctx, zones, time) {
  for (const zone of zones) {
    const pulse = 0.5 + 0.5 * Math.sin(time * 1.6);
    ctx.fillStyle = `rgba(255, 90, 20, ${0.16 + pulse * 0.14})`;
    ctx.beginPath();
    ctx.arc(zone.x, zone.y, zone.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 122, 26, 0.8)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.arc(zone.x, zone.y, zone.r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

function drawGravy(ctx, stage) {
  for (const pool of stage.def.gravy) {
    ctx.fillStyle = AUTUMN.gravy;
    ctx.globalAlpha = 0.75;
    ctx.beginPath();
    ctx.ellipse(pool.x, pool.y, pool.r, pool.r * 0.7, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#ffe9b8';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('GRAVY — SLOW!', pool.x, pool.y - pool.r - 6);
  }
}

function drawExit(ctx, stage, time) {
  const exit = stage.def.exit;
  const open = stage.exitOpen;
  ctx.fillStyle = open ? AUTUMN.gateOpen : AUTUMN.gate;
  roundRect(ctx, exit.x, exit.y, exit.w, exit.h, 6);
  ctx.fill();
  ctx.strokeStyle = '#2a4d1a';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 12px sans-serif';
  ctx.textAlign = 'center';
  ctx.save();
  ctx.translate(exit.x + exit.w / 2, exit.y + exit.h / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText(open ? 'ESCAPE!' : `${stage.cornCollected}/${3} CORN`, 0, 4);
  ctx.restore();
  if (open) {
    const glow = 0.5 + 0.5 * Math.sin(time * 5);
    ctx.strokeStyle = `rgba(125, 220, 74, ${0.5 + glow * 0.5})`;
    ctx.lineWidth = 5;
    roundRect(ctx, exit.x - 5, exit.y - 5, exit.w + 10, exit.h + 10, 10);
    ctx.stroke();
  }
}

function drawKnifeWarnings(ctx, hazards) {
  for (const warn of hazards.warnings) {
    ctx.strokeStyle = 'rgba(255, 59, 48, 0.85)';
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.moveTo(warn.x1, warn.y1);
    ctx.lineTo(warn.x2, warn.y2);
    ctx.lineTo(warn.x2, warn.y2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#ff3b30';
    ctx.font = 'bold 13px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('!', warn.x1, warn.y1 - 12);
  }
}

function drawKnives(ctx, hazards) {
  for (const knife of hazards.knives) {
    ctx.save();
    ctx.translate(knife.x, knife.y);
    ctx.rotate(knife.spin);
    ctx.fillStyle = '#d7dde5';
    ctx.beginPath();
    ctx.moveTo(-16, -4);
    ctx.lineTo(10, -4);
    ctx.lineTo(18, 0);
    ctx.lineTo(10, 4);
    ctx.lineTo(-16, 4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#5a3a1a';
    ctx.fillRect(-22, -4, 8, 8);
    ctx.restore();
  }
}

function drawTurkey(ctx, turkey, time) {
  const blink = turkey.invulnerableLeft > 0 && Math.floor(time * 10) % 2 === 0;
  if (blink) ctx.globalAlpha = 0.35;
  const bob = turkey.moving ? Math.sin(time * 14) * 2 : Math.sin(time * 3) * 1;
  ctx.save();
  ctx.translate(turkey.x, turkey.y + bob);
  ctx.rotate(turkey.facing);
  // Tail feathers, fanned behind.
  ctx.fillStyle = '#6b4423';
  for (let i = -2; i <= 2; i += 1) {
    ctx.save();
    ctx.rotate(Math.PI + i * 0.35);
    ctx.beginPath();
    ctx.ellipse(-22, 0, 14, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  // Body.
  ctx.fillStyle = '#8a5a2b';
  ctx.beginPath();
  ctx.ellipse(0, 0, 17, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#a9743f';
  ctx.beginPath();
  ctx.ellipse(-2, 2, 12, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  // Head and beak, at the front.
  ctx.fillStyle = '#8a5a2b';
  ctx.beginPath();
  ctx.arc(15, -4, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffcf3f';
  ctx.beginPath();
  ctx.moveTo(22, -6);
  ctx.lineTo(30, -3);
  ctx.lineTo(22, -1);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ff3b30';
  ctx.beginPath();
  ctx.ellipse(18, 2, 3, 6, 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1a1a1a';
  ctx.beginPath();
  ctx.arc(17, -6, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.globalAlpha = 1;
  if (turkey.hidden) {
    ctx.fillStyle = 'rgba(255, 233, 184, 0.9)';
    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('HIDDEN', turkey.x, turkey.y - 28);
  }
}

function drawVisionCone(ctx, farmer) {
  const alert = farmer.alert;
  const color = farmer.state === 'chase' ? '255, 59, 48' : alert > 0.4 ? '255, 170, 0' : '255, 220, 90';
  ctx.fillStyle = `rgba(${color}, ${0.13 + alert * 0.13})`;
  ctx.beginPath();
  ctx.moveTo(farmer.x, farmer.y);
  ctx.arc(
    farmer.x,
    farmer.y,
    FARMER.visionRange,
    farmer.facing - FARMER.visionHalfAngle,
    farmer.facing + FARMER.visionHalfAngle,
  );
  ctx.closePath();
  ctx.fill();
}

function drawFarmer(ctx, farmer, time, isCook) {
  drawVisionCone(ctx, farmer);
  const walk = Math.sin(time * 8) * 2;
  ctx.save();
  ctx.translate(farmer.x, farmer.y);
  // Legs.
  ctx.fillStyle = '#2a3a5a';
  ctx.fillRect(-8, 6 + walk, 6, 12);
  ctx.fillRect(2, 6 - walk, 6, 12);
  // Overalls / apron.
  ctx.fillStyle = isCook ? '#f2f2f2' : '#3a6ab0';
  roundRect(ctx, -13, -8, 26, 22, 6);
  ctx.fill();
  ctx.fillStyle = isCook ? '#d9d9d9' : '#2a4d8a';
  ctx.fillRect(-13, 4, 26, 10);
  // Arms.
  ctx.fillStyle = '#e8b88a';
  ctx.fillRect(-17, -4, 5, 14);
  ctx.fillRect(12, -4, 5, 14);
  // Head.
  ctx.fillStyle = '#e8b88a';
  ctx.beginPath();
  ctx.arc(0, -16, 10, 0, Math.PI * 2);
  ctx.fill();
  if (isCook) {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, -22, 9, Math.PI, 0);
    ctx.fill();
    ctx.fillRect(-9, -24, 18, 5);
  } else {
    // Straw hat.
    ctx.fillStyle = '#e8c85a';
    ctx.beginPath();
    ctx.ellipse(0, -22, 15, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, -24, 8, Math.PI, 0);
    ctx.fill();
  }
  ctx.fillStyle = '#1a1a1a';
  const lookX = Math.cos(farmer.facing) * 3;
  const lookY = Math.sin(farmer.facing) * 3;
  ctx.beginPath();
  ctx.arc(-3 + lookX, -17 + lookY, 1.6, 0, Math.PI * 2);
  ctx.arc(3 + lookX, -17 + lookY, 1.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // Name and alarm above the head.
  ctx.fillStyle = '#ffe9b8';
  ctx.font = 'bold 11px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(isCook ? 'THE COOK' : 'FARMER', farmer.x, farmer.y - 36);
  if (farmer.alert > 0.05) {
    const width = 44;
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(farmer.x - width / 2, farmer.y - 32, width, 5);
    ctx.fillStyle = farmer.alert >= 1 ? '#ff3b30' : '#ffaa00';
    ctx.fillRect(farmer.x - width / 2, farmer.y - 32, width * farmer.alert, 5);
  }
  if (farmer.state === 'chase') {
    ctx.fillStyle = '#ff3b30';
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText('!', farmer.x + 20, farmer.y - 30);
  }
}

function drawHud(ctx, world, screen, best) {
  const stage = world.stage;
  ctx.fillStyle = AUTUMN.hudBar;
  ctx.fillRect(0, 0, FIELD.width, 46);
  ctx.fillStyle = AUTUMN.hudText;
  ctx.font = 'bold 19px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`SCORE ${world.score}`, 12, 30);
  ctx.fillText(`DIST ${worldDistanceMetres(world)}m`, 190, 30);
  ctx.fillText(stage.def.name, 330, 30);
  ctx.textAlign = 'right';
  ctx.fillText(`BEST ${best}`, FIELD.width - 12, 30);
  // Lives as hearts.
  for (let i = 0; i < 3; i += 1) {
    const x = 560 + i * 26;
    const y = 22;
    ctx.fillStyle = i < world.lives ? '#ff3b30' : 'rgba(255,255,255,0.25)';
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.arc(x + 12, y, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x - 6, y + 3);
    ctx.lineTo(x + 18, y + 3);
    ctx.lineTo(x + 6, y + 14);
    ctx.closePath();
    ctx.fill();
  }
  // Corn collected: a drawn cob, then the count.
  ctx.fillStyle = AUTUMN.corn;
  ctx.beginPath();
  ctx.ellipse(708, 24, 11, 7, 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4d7a35';
  ctx.fillRect(696, 22, 6, 4);
  ctx.fillStyle = AUTUMN.hudText;
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText(`${stage.cornCollected}/${3}`, 728, 30);
  // Stamina bar.
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  ctx.fillRect(790, 16, 75, 10);
  ctx.fillStyle = world.turkey.stamina > 25 ? '#7ddc4a' : '#ffaa00';
  ctx.fillRect(790, 16, 75 * (world.turkey.stamina / 100), 10);
  ctx.fillStyle = AUTUMN.hudText;
  ctx.font = 'bold 11px sans-serif';
  ctx.fillText('SPRINT', 790, 38);
  // Alarm banner.
  const chasing = stage.farmer.state === 'chase' || (stage.cook !== null && stage.cook.state === 'chase');
  if (chasing && screen === SCREEN_PLAY) {
    ctx.fillStyle = '#ff3b30';
    ctx.font = 'bold 26px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SPOTTED! RUN!', FIELD.width / 2, 84);
  } else if (stage.farmer.alert > 0.4 && screen === SCREEN_PLAY) {
    ctx.fillStyle = '#ffaa00';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('HE SEES YOU… HIDE!', FIELD.width / 2, 80);
  }
  // Stage banner.
  if (world.bannerLeft > 0) {
    ctx.globalAlpha = Math.min(1, world.bannerLeft);
    ctx.fillStyle = 'rgba(42, 26, 14, 0.75)';
    roundRect(ctx, FIELD.width / 2 - 210, 220, 420, 64, 12);
    ctx.fill();
    ctx.fillStyle = '#ffe9b8';
    ctx.font = 'bold 30px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(world.banner, FIELD.width / 2, 260);
    ctx.globalAlpha = 1;
  }
}

function drawPanel(ctx, title, lines, accent) {
  ctx.fillStyle = 'rgba(20, 12, 6, 0.72)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  ctx.fillStyle = 'rgba(42, 26, 14, 0.95)';
  roundRect(ctx, FIELD.width / 2 - 300, 130, 600, 330, 16);
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = accent;
  ctx.font = 'bold 44px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, FIELD.width / 2, 200);
  ctx.fillStyle = '#ffe9b8';
  ctx.font = '20px sans-serif';
  lines.forEach((line, i) => {
    ctx.fillText(line, FIELD.width / 2, 250 + i * 34);
  });
  ctx.fillStyle = '#7ddc4a';
  ctx.font = 'bold 22px sans-serif';
  ctx.fillText('Press SPACE or CLICK to play again', FIELD.width / 2, 250 + lines.length * 34 + 22);
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  let scale = 1;
  let offsetX = 0;
  let offsetY = 0;

  function resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    scale = Math.min(canvas.width / FIELD.width, canvas.height / FIELD.height);
    offsetX = (canvas.width - FIELD.width * scale) / 2;
    offsetY = (canvas.height - FIELD.height * scale) / 2;
  }
  resize();
  window.addEventListener('resize', resize);

  function draw(world, screen, best) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#2a1a0e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(scale, 0, 0, scale, offsetX, offsetY);
    const stage = world.stage;
    const time = stage.time;

    drawGround(ctx, stage);
    drawHides(ctx, stage);
    drawGravy(ctx, stage);
    drawWalls(ctx, stage);
    drawOven(ctx, stage, time);
    drawHeatZones(ctx, world.heatZones, time);
    drawExit(ctx, stage, time);
    drawCorn(ctx, stage, time);
    drawKnifeWarnings(ctx, stage.hazards);
    drawKnives(ctx, stage.hazards);
    drawFarmer(ctx, stage.farmer, time, false);
    if (stage.cook !== null) drawFarmer(ctx, stage.cook, time, true);
    drawTurkey(ctx, world.turkey, time);

    if (screen === SCREEN_TITLE) {
      ctx.fillStyle = 'rgba(20, 12, 6, 0.55)';
      ctx.fillRect(0, 0, FIELD.width, FIELD.height);
      ctx.fillStyle = '#ffd23f';
      ctx.font = 'bold 64px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText("TOM'S GREAT", FIELD.width / 2, 150);
      ctx.fillText('ESCAPE', FIELD.width / 2, 215);
      ctx.fillStyle = '#ffe9b8';
      ctx.font = '22px sans-serif';
      ctx.fillText('A Thanksgiving turkey tale — dinner is coming. Run, Tom, run!', FIELD.width / 2, 255);
      ctx.font = '19px sans-serif';
      ctx.fillText('Sneak past the farmer · Hide in hay & bushes · Grab 3 corn to open the gate', FIELD.width / 2, 300);
      ctx.fillText('Dodge the carving knives · Keep out of the oven’s heat · Reach the back door', FIELD.width / 2, 328);
      ctx.fillStyle = '#7ddc4a';
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText('Press SPACE or CLICK to start', FIELD.width / 2, 395);
      ctx.fillStyle = '#ffe9b8';
      ctx.font = '17px sans-serif';
      ctx.fillText('Move: WASD / arrows / mouse click · Sprint: Shift · Gobble Dash: Space · Mute: M · Pause: P', FIELD.width / 2, 440);
      ctx.fillText(`Best score: ${best}`, FIELD.width / 2, 470);
    } else if (screen === SCREEN_PAUSED) {
      drawPanel(ctx, 'PAUSED', ['Tom is holding his breath…', 'The farmer keeps patrolling.'], '#ffe9b8');
    } else if (screen === SCREEN_OVER) {
      drawPanel(
        ctx,
        'CAUGHT!',
        [
          'The farmer got Tom. Thanksgiving dinner is served…',
          `Score ${world.score} · Distance ${worldDistanceMetres(world)}m · Best ${best}`,
          `He made it to ${stage.def.name}.`,
        ],
        '#ff3b30',
      );
    } else if (screen === SCREEN_ESCAPED) {
      drawPanel(
        ctx,
        'ESCAPED!',
        [
          'Tom slipped out the back door and into the woods!',
          'No Thanksgiving dinner this year. Gobble gobble!',
          `Score ${world.score} · Distance ${worldDistanceMetres(world)}m · Best ${best}`,
        ],
        '#7ddc4a',
      );
    }
    if (screen !== SCREEN_TITLE) drawHud(ctx, world, screen, best);
  }

  return { draw, resize };
}
