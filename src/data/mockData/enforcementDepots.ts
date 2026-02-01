import { EnforcementDepot } from "./types";

export const enforcementDepots: EnforcementDepot[] = [
  {
    id: 'depot-1',
    name: 'Al Safa Police Station',
    availableOfficers: 8,
    totalOfficers: 12,
    nearestZone: 'al_safa_first',
  },
  {
    id: 'depot-2',
    name: 'Al Qusais Traffic Control',
    availableOfficers: 10,
    totalOfficers: 15,
    nearestZone: 'al_qusais_first',
  },
  {
    id: 'depot-3',
    name: 'Al Barsha Patrol Unit',
    availableOfficers: 6,
    totalOfficers: 10,
    nearestZone: 'al_barsha_first',
  },
  {
    id: 'depot-4',
    name: 'Al Garhoud Traffic Division',
    availableOfficers: 7,
    totalOfficers: 12,
    nearestZone: 'al_garhoud',
  },
  {
    id: 'depot-5',
    name: 'Oud Metha Police Station',
    availableOfficers: 5,
    totalOfficers: 8,
    nearestZone: 'oud_metha',
  },
];
