// Shared constants and the three stage layouts for Tom's Great Escape.
// The field is 960 by 600 logical units; the renderer scales it to the window.
// Stages grow harder from the farmyard to the kitchen, as the brief asks:
// more walls to corner the turkey in, faster patrollers, more knife lanes,
// and in the kitchen an oven that pulses heat beside the exit door.
export const FIELD = { width: 960, height: 600 };
export const STEP = 1 / 60;
export const BEST_KEY = 'toms-great-escape-best';

export const TURKEY = {
  radius: 16,
  walkSpeed: 175,
  sprintSpeed: 265,
  dashSpeed: 340,
  dashTime: 0.18,
  dashCooldown: 1.2,
  dashCost: 22,
  staminaMax: 100,
  staminaDrain: 34,
  staminaRegen: 22,
};

export const FARMER = {
  radius: 17,
  catchDistance: 27,
  visionRange: 230,
  visionHalfAngle: 0.62,
  alertRise: 1.5,
  alertFall: 0.55,
  loseSightSeconds: 2.4,
  searchSeconds: 2.2,
};

export const KNIFE = { length: 30, speed: 270, radius: 12 };
export const LIVES_START = 3;
export const CORN_PER_STAGE = 3;
export const CORN_SCORE = 50;
export const STAGE_CLEAR_SCORE = 200;
export const HEAT_EXPOSURE_SECONDS = 0.8;

// One stage: walls the turkey and farmer collide with, hiding spots the farmer
// cannot see into, corn that unlocks the exit, knife lanes that fire on a
// timer, gravy puddles that slow the turkey, and the patrol routes.
export const STAGES = [
  {
    name: '1 · The Farmyard',
    ground: 'farmyard',
    farmerSpeed: 66,
    farmerChaseSpeed: 146,
    patrol: [
      { x: 300, y: 150 },
      { x: 660, y: 150 },
      { x: 660, y: 450 },
      { x: 300, y: 450 },
    ],
    secondPatrol: null,
    walls: [
      { x: 120, y: 90, w: 180, h: 26 },
      { x: 660, y: 90, w: 180, h: 26 },
      { x: 120, y: 484, w: 180, h: 26 },
      { x: 660, y: 484, w: 180, h: 26 },
      { x: 430, y: 200, w: 100, h: 24 },
      { x: 430, y: 376, w: 100, h: 24 },
    ],
    hides: [
      { x: 150, y: 150, w: 70, h: 50, kind: 'hay' },
      { x: 740, y: 400, w: 70, h: 50, kind: 'hay' },
      { x: 430, y: 110, w: 90, h: 40, kind: 'bush' },
      { x: 300, y: 460, w: 80, h: 40, kind: 'bush' },
    ],
    corn: [
      { x: 200, y: 300 },
      { x: 760, y: 180 },
      { x: 480, y: 520 },
    ],
    knifeLanes: [
      { x1: 960, y1: 300, x2: 0, y2: 300, interval: 3.6, offset: 1.2 },
    ],
    gravy: [],
    oven: null,
    spawn: { x: 70, y: 300 },
    farmerSpawn: { x: 480, y: 300 },
    exit: { x: 920, y: 260, w: 40, h: 80 },
  },
  {
    name: '2 · The Barn',
    ground: 'barn',
    farmerSpeed: 76,
    farmerChaseSpeed: 156,
    patrol: [
      { x: 250, y: 250 },
      { x: 700, y: 250 },
      { x: 700, y: 350 },
      { x: 250, y: 350 },
    ],
    secondPatrol: null,
    walls: [
      { x: 150, y: 80, w: 26, h: 160 },
      { x: 150, y: 360, w: 26, h: 160 },
      { x: 784, y: 80, w: 26, h: 160 },
      { x: 784, y: 360, w: 26, h: 160 },
      { x: 380, y: 80, w: 200, h: 26 },
      { x: 380, y: 494, w: 200, h: 26 },
      { x: 430, y: 262, w: 100, h: 30 },
    ],
    hides: [
      { x: 220, y: 120, w: 70, h: 50, kind: 'hay' },
      { x: 670, y: 430, w: 70, h: 50, kind: 'hay' },
      { x: 480, y: 140, w: 60, h: 50, kind: 'barrel' },
      { x: 330, y: 420, w: 60, h: 50, kind: 'barrel' },
    ],
    corn: [
      { x: 220, y: 300 },
      { x: 740, y: 300 },
      { x: 480, y: 120 },
    ],
    knifeLanes: [
      { x1: 960, y1: 180, x2: 0, y2: 180, interval: 2.9, offset: 0.6 },
      { x1: 0, y1: 420, x2: 960, y2: 420, interval: 3.2, offset: 1.8 },
    ],
    gravy: [{ x: 480, y: 300, r: 46 }],
    oven: null,
    spawn: { x: 70, y: 300 },
    farmerSpawn: { x: 480, y: 300 },
    exit: { x: 920, y: 260, w: 40, h: 80 },
  },
  {
    name: '3 · The Kitchen',
    ground: 'kitchen',
    farmerSpeed: 86,
    farmerChaseSpeed: 166,
    patrol: [
      { x: 350, y: 200 },
      { x: 600, y: 200 },
      { x: 600, y: 400 },
      { x: 350, y: 400 },
    ],
    // The Cook patrols the oven end in the kitchen: a second pair of eyes.
    secondPatrol: [
      { x: 700, y: 150 },
      { x: 700, y: 450 },
    ],
    walls: [
      { x: 120, y: 80, w: 220, h: 30 },
      { x: 620, y: 80, w: 220, h: 30 },
      { x: 120, y: 490, w: 220, h: 30 },
      { x: 620, y: 490, w: 220, h: 30 },
      { x: 430, y: 120, w: 100, h: 26 },
      { x: 430, y: 454, w: 100, h: 26 },
    ],
    hides: [
      { x: 180, y: 150, w: 80, h: 60, kind: 'pantry' },
      { x: 700, y: 430, w: 60, h: 50, kind: 'barrel' },
      { x: 300, y: 400, w: 70, h: 50, kind: 'barrel' },
    ],
    corn: [
      { x: 200, y: 300 },
      { x: 480, y: 300 },
      { x: 760, y: 150 },
    ],
    knifeLanes: [
      { x1: 480, y1: 0, x2: 480, y2: 600, interval: 2.7, offset: 0.4 },
      { x1: 960, y1: 300, x2: 0, y2: 300, interval: 3.1, offset: 1.5 },
    ],
    gravy: [
      { x: 350, y: 300, r: 40 },
      { x: 620, y: 300, r: 40 },
    ],
    oven: { x: 858, y: 250, w: 56, h: 100 },
    spawn: { x: 70, y: 300 },
    farmerSpawn: { x: 480, y: 300 },
    exit: { x: 920, y: 260, w: 40, h: 80 },
  },
];
