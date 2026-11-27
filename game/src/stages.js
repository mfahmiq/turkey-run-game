// Stage state: one stage's live copy of its layout (corn that can be eaten,
// knife lanes, the farmer and — in the kitchen — the Cook), built fresh from
// the config each time a stage starts.
import { STAGES } from './config.js';
import { createFarmer } from './farmer.js';
import { createHazards } from './hazards.js';

export function stageCount() {
  return STAGES.length;
}

export function loadStage(index) {
  const def = STAGES[index];
  return {
    index,
    def,
    corn: def.corn.map((cob) => ({ ...cob, eaten: false })),
    cornCollected: 0,
    exitOpen: false,
    farmer: createFarmer(def.farmerSpawn, def.patrol, def.farmerSpeed, def.farmerChaseSpeed, 'Farmer'),
    cook:
      def.secondPatrol === null
        ? null
        : createFarmer(
            { x: 700, y: 150 },
            def.secondPatrol,
            def.farmerSpeed - 6,
            def.farmerChaseSpeed - 6,
            'Cook',
          ),
    hazards: createHazards(),
    time: 0,
  };
}
