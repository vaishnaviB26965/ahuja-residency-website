import * as migration_20260726_050324_initial_payload from './20260726_050324_initial_payload';
import * as migration_20260726_054606_property_foundation from './20260726_054606_property_foundation';

export const migrations = [
  {
    up: migration_20260726_050324_initial_payload.up,
    down: migration_20260726_050324_initial_payload.down,
    name: '20260726_050324_initial_payload',
  },
  {
    up: migration_20260726_054606_property_foundation.up,
    down: migration_20260726_054606_property_foundation.down,
    name: '20260726_054606_property_foundation'
  },
];
