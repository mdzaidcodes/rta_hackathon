import { SchoolData } from "./types";

// Normal hours - low congestion
const normalSchools: Record<string, SchoolData[]> = {
  al_safa_first: [
    { id: 'safa-1', name: 'Al Safa Primary School', students: 1800, congestionIndex: 5.2, coordinates: { x: 25, y: 30 } },
    { id: 'safa-2', name: 'Dubai British School', students: 2200, congestionIndex: 4.8, coordinates: { x: 55, y: 35 } },
    { id: 'safa-3', name: 'GEMS Al Safa', students: 1950, congestionIndex: 6.1, coordinates: { x: 40, y: 60 } },
    { id: 'safa-4', name: 'Safa Community School', students: 1906, congestionIndex: 5.5, coordinates: { x: 70, y: 55 } },
  ],
  al_qusais_first: [
    { id: 'qusais-1', name: 'Al Qusais Model School', students: 2400, congestionIndex: 6.2, coordinates: { x: 30, y: 25 } },
    { id: 'qusais-2', name: 'The Westminster School', students: 2100, congestionIndex: 5.8, coordinates: { x: 60, y: 30 } },
    { id: 'qusais-3', name: 'GEMS Modern Academy', students: 2800, congestionIndex: 6.5, coordinates: { x: 45, y: 55 } },
    { id: 'qusais-4', name: 'Delhi Private School', students: 3200, congestionIndex: 5.3, coordinates: { x: 75, y: 65 } },
  ],
  al_barsha_first: [
    { id: 'barsha-1', name: 'GEMS World Academy', students: 2500, congestionIndex: 5.9, coordinates: { x: 35, y: 35 } },
    { id: 'barsha-2', name: 'American School of Dubai', students: 2800, congestionIndex: 5.4, coordinates: { x: 65, y: 40 } },
    { id: 'barsha-3', name: 'Al Barsha British School', students: 2100, congestionIndex: 6.2, coordinates: { x: 50, y: 65 } },
  ],
  al_garhoud: [
    { id: 'garhoud-1', name: 'Cambridge High School', students: 3500, congestionIndex: 6.8, coordinates: { x: 30, y: 30 } },
    { id: 'garhoud-2', name: 'Emirates International School', students: 3200, congestionIndex: 6.3, coordinates: { x: 60, y: 45 } },
    { id: 'garhoud-3', name: 'Deira International School', students: 2900, congestionIndex: 5.7, coordinates: { x: 45, y: 70 } },
  ],
  oud_metha: [
    { id: 'oud-1', name: 'Dubai English Speaking College', students: 2800, congestionIndex: 6.1, coordinates: { x: 35, y: 35 } },
    { id: 'oud-2', name: 'Indian High School', students: 4200, congestionIndex: 5.9, coordinates: { x: 55, y: 50 } },
    { id: 'oud-3', name: 'Pakistan Islamia School', students: 3100, congestionIndex: 5.2, coordinates: { x: 70, y: 65 } },
  ],
  dubai_investment_park: [
    { id: 'dip-1', name: 'DIP British School', students: 1800, congestionIndex: 4.2, coordinates: { x: 40, y: 35 } },
    { id: 'dip-2', name: 'Greenfield Community School', students: 2100, congestionIndex: 3.8, coordinates: { x: 60, y: 55 } },
    { id: 'dip-3', name: 'GEMS Founders School', students: 1950, congestionIndex: 3.5, coordinates: { x: 35, y: 70 } },
  ],
};

// Peak hours - high congestion
const peakSchools: Record<string, SchoolData[]> = {
  al_safa_first: [
    { id: 'safa-1', name: 'Al Safa Primary School', students: 1800, congestionIndex: 24.2, coordinates: { x: 25, y: 30 } },
    { id: 'safa-2', name: 'Dubai British School', students: 2200, congestionIndex: 22.1, coordinates: { x: 55, y: 35 } },
    { id: 'safa-3', name: 'GEMS Al Safa', students: 1950, congestionIndex: 20.8, coordinates: { x: 40, y: 60 } },
    { id: 'safa-4', name: 'Safa Community School', students: 1906, congestionIndex: 19.5, coordinates: { x: 70, y: 55 } },
  ],
  al_qusais_first: [
    { id: 'qusais-1', name: 'Al Qusais Model School', students: 2400, congestionIndex: 23.5, coordinates: { x: 30, y: 25 } },
    { id: 'qusais-2', name: 'The Westminster School', students: 2100, congestionIndex: 21.8, coordinates: { x: 60, y: 30 } },
    { id: 'qusais-3', name: 'GEMS Modern Academy', students: 2800, congestionIndex: 22.4, coordinates: { x: 45, y: 55 } },
    { id: 'qusais-4', name: 'Delhi Private School', students: 3200, congestionIndex: 20.1, coordinates: { x: 75, y: 65 } },
  ],
  al_barsha_first: [
    { id: 'barsha-1', name: 'GEMS World Academy', students: 2500, congestionIndex: 16.2, coordinates: { x: 35, y: 35 } },
    { id: 'barsha-2', name: 'American School of Dubai', students: 2800, congestionIndex: 15.8, coordinates: { x: 65, y: 40 } },
    { id: 'barsha-3', name: 'Al Barsha British School', students: 2100, congestionIndex: 14.9, coordinates: { x: 50, y: 65 } },
  ],
  al_garhoud: [
    { id: 'garhoud-1', name: 'Cambridge High School', students: 3500, congestionIndex: 14.2, coordinates: { x: 30, y: 30 } },
    { id: 'garhoud-2', name: 'Emirates International School', students: 3200, congestionIndex: 13.1, coordinates: { x: 60, y: 45 } },
    { id: 'garhoud-3', name: 'Deira International School', students: 2900, congestionIndex: 11.8, coordinates: { x: 45, y: 70 } },
  ],
  oud_metha: [
    { id: 'oud-1', name: 'Dubai English Speaking College', students: 2800, congestionIndex: 13.5, coordinates: { x: 35, y: 35 } },
    { id: 'oud-2', name: 'Indian High School', students: 4200, congestionIndex: 12.8, coordinates: { x: 55, y: 50 } },
    { id: 'oud-3', name: 'Pakistan Islamia School', students: 3100, congestionIndex: 10.5, coordinates: { x: 70, y: 65 } },
  ],
  dubai_investment_park: [
    { id: 'dip-1', name: 'DIP British School', students: 1800, congestionIndex: 5.2, coordinates: { x: 40, y: 35 } },
    { id: 'dip-2', name: 'Greenfield Community School', students: 2100, congestionIndex: 4.8, coordinates: { x: 60, y: 55 } },
    { id: 'dip-3', name: 'GEMS Founders School', students: 1950, congestionIndex: 4.1, coordinates: { x: 35, y: 70 } },
  ],
};

export const getSchoolsForCommunity = (communityId: string, isPeakHour: boolean): SchoolData[] => {
  const schools = isPeakHour ? peakSchools : normalSchools;
  return schools[communityId] || [];
};
