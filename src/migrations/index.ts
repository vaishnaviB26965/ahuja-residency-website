import * as migration_20260726_050324_initial_payload from './20260726_050324_initial_payload';

export const migrations = [
  {
    up: migration_20260726_050324_initial_payload.up,
    down: migration_20260726_050324_initial_payload.down,
    name: '20260726_050324_initial_payload'
  },
];
