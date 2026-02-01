import { BusRoute, RoutePathData } from "./types";

// Normal hours - regular bus operations
const normalRoutes: Record<string, BusRoute[]> = {
  al_safa_first: [
    { id: 'route-safa-1', routeNumber: 'SB-101', routeName: 'Al Safa - Jumeirah Loop', busCount: 4, activeStudents: 120, status: 'on-time', coordinates: { x: 25, y: 30 } },
    { id: 'route-safa-2', routeNumber: 'SB-102', routeName: 'Umm Suqeim Express', busCount: 3, activeStudents: 95, status: 'on-time', coordinates: { x: 55, y: 35 } },
    { id: 'route-safa-3', routeNumber: 'SB-103', routeName: 'Al Wasl Connector', busCount: 5, activeStudents: 145, status: 'early', coordinates: { x: 40, y: 60 } },
    { id: 'route-safa-4', routeNumber: 'SB-104', routeName: 'Dubai Marina Link', busCount: 4, activeStudents: 110, status: 'on-time', coordinates: { x: 70, y: 55 } },
  ],
  al_qusais_first: [
    { id: 'route-qusais-1', routeNumber: 'QB-201', routeName: 'Al Qusais Central', busCount: 6, activeStudents: 180, status: 'on-time', coordinates: { x: 30, y: 25 } },
    { id: 'route-qusais-2', routeNumber: 'QB-202', routeName: 'Muhaisnah Route', busCount: 5, activeStudents: 155, status: 'delayed', coordinates: { x: 60, y: 30 } },
    { id: 'route-qusais-3', routeNumber: 'QB-203', routeName: 'Al Nahda Express', busCount: 7, activeStudents: 210, status: 'on-time', coordinates: { x: 45, y: 55 } },
    { id: 'route-qusais-4', routeNumber: 'QB-204', routeName: 'Deira Connection', busCount: 5, activeStudents: 160, status: 'on-time', coordinates: { x: 75, y: 65 } },
  ],
  al_barsha_first: [
    { id: 'route-barsha-1', routeNumber: 'BB-301', routeName: 'Al Barsha Main', busCount: 5, activeStudents: 150, status: 'on-time', coordinates: { x: 35, y: 35 } },
    { id: 'route-barsha-2', routeNumber: 'BB-302', routeName: 'Tecom Shuttle', busCount: 4, activeStudents: 120, status: 'early', coordinates: { x: 65, y: 40 } },
    { id: 'route-barsha-3', routeNumber: 'BB-303', routeName: 'Internet City Loop', busCount: 4, activeStudents: 115, status: 'on-time', coordinates: { x: 50, y: 65 } },
  ],
  al_garhoud: [
    { id: 'route-garhoud-1', routeNumber: 'GB-401', routeName: 'Al Garhoud Express', busCount: 6, activeStudents: 185, status: 'on-time', coordinates: { x: 30, y: 30 } },
    { id: 'route-garhoud-2', routeNumber: 'GB-402', routeName: 'Airport Road Route', busCount: 5, activeStudents: 155, status: 'on-time', coordinates: { x: 60, y: 45 } },
    { id: 'route-garhoud-3', routeNumber: 'GB-403', routeName: 'Festival City Link', busCount: 4, activeStudents: 130, status: 'delayed', coordinates: { x: 45, y: 70 } },
  ],
  oud_metha: [
    { id: 'route-oud-1', routeNumber: 'OB-501', routeName: 'Oud Metha Central', busCount: 5, activeStudents: 160, status: 'on-time', coordinates: { x: 35, y: 35 } },
    { id: 'route-oud-2', routeNumber: 'OB-502', routeName: 'Healthcare City Route', busCount: 6, activeStudents: 190, status: 'on-time', coordinates: { x: 55, y: 50 } },
    { id: 'route-oud-3', routeNumber: 'OB-503', routeName: 'Karama Connector', busCount: 4, activeStudents: 125, status: 'early', coordinates: { x: 70, y: 65 } },
  ],
  dubai_investment_park: [
    { id: 'route-dip-1', routeNumber: 'DB-601', routeName: 'DIP Main Route', busCount: 4, activeStudents: 95, status: 'on-time', coordinates: { x: 40, y: 35 } },
    { id: 'route-dip-2', routeNumber: 'DB-602', routeName: 'Green Community Link', busCount: 3, activeStudents: 80, status: 'on-time', coordinates: { x: 60, y: 55 } },
    { id: 'route-dip-3', routeNumber: 'DB-603', routeName: 'Jebel Ali Express', busCount: 4, activeStudents: 100, status: 'on-time', coordinates: { x: 35, y: 70 } },
  ],
};

// Peak hours - more buses and students
const peakRoutes: Record<string, BusRoute[]> = {
  al_safa_first: [
    { id: 'route-safa-1', routeNumber: 'SB-101', routeName: 'Al Safa - Jumeirah Loop', busCount: 8, activeStudents: 280, status: 'delayed', coordinates: { x: 25, y: 30 } },
    { id: 'route-safa-2', routeNumber: 'SB-102', routeName: 'Umm Suqeim Express', busCount: 6, activeStudents: 210, status: 'delayed', coordinates: { x: 55, y: 35 } },
    { id: 'route-safa-3', routeNumber: 'SB-103', routeName: 'Al Wasl Connector', busCount: 8, activeStudents: 290, status: 'on-time', coordinates: { x: 40, y: 60 } },
    { id: 'route-safa-4', routeNumber: 'SB-104', routeName: 'Dubai Marina Link', busCount: 7, activeStudents: 245, status: 'delayed', coordinates: { x: 70, y: 55 } },
  ],
  al_qusais_first: [
    { id: 'route-qusais-1', routeNumber: 'QB-201', routeName: 'Al Qusais Central', busCount: 10, activeStudents: 380, status: 'delayed', coordinates: { x: 30, y: 25 } },
    { id: 'route-qusais-2', routeNumber: 'QB-202', routeName: 'Muhaisnah Route', busCount: 9, activeStudents: 340, status: 'delayed', coordinates: { x: 60, y: 30 } },
    { id: 'route-qusais-3', routeNumber: 'QB-203', routeName: 'Al Nahda Express', busCount: 11, activeStudents: 420, status: 'delayed', coordinates: { x: 45, y: 55 } },
    { id: 'route-qusais-4', routeNumber: 'QB-204', routeName: 'Deira Connection', busCount: 8, activeStudents: 310, status: 'on-time', coordinates: { x: 75, y: 65 } },
  ],
  al_barsha_first: [
    { id: 'route-barsha-1', routeNumber: 'BB-301', routeName: 'Al Barsha Main', busCount: 8, activeStudents: 295, status: 'delayed', coordinates: { x: 35, y: 35 } },
    { id: 'route-barsha-2', routeNumber: 'BB-302', routeName: 'Tecom Shuttle', busCount: 7, activeStudents: 250, status: 'on-time', coordinates: { x: 65, y: 40 } },
    { id: 'route-barsha-3', routeNumber: 'BB-303', routeName: 'Internet City Loop', busCount: 6, activeStudents: 220, status: 'delayed', coordinates: { x: 50, y: 65 } },
  ],
  al_garhoud: [
    { id: 'route-garhoud-1', routeNumber: 'GB-401', routeName: 'Al Garhoud Express', busCount: 9, activeStudents: 340, status: 'on-time', coordinates: { x: 30, y: 30 } },
    { id: 'route-garhoud-2', routeNumber: 'GB-402', routeName: 'Airport Road Route', busCount: 8, activeStudents: 300, status: 'delayed', coordinates: { x: 60, y: 45 } },
    { id: 'route-garhoud-3', routeNumber: 'GB-403', routeName: 'Festival City Link', busCount: 7, activeStudents: 265, status: 'on-time', coordinates: { x: 45, y: 70 } },
  ],
  oud_metha: [
    { id: 'route-oud-1', routeNumber: 'OB-501', routeName: 'Oud Metha Central', busCount: 8, activeStudents: 305, status: 'on-time', coordinates: { x: 35, y: 35 } },
    { id: 'route-oud-2', routeNumber: 'OB-502', routeName: 'Healthcare City Route', busCount: 9, activeStudents: 350, status: 'delayed', coordinates: { x: 55, y: 50 } },
    { id: 'route-oud-3', routeNumber: 'OB-503', routeName: 'Karama Connector', busCount: 7, activeStudents: 260, status: 'on-time', coordinates: { x: 70, y: 65 } },
  ],
  dubai_investment_park: [
    { id: 'route-dip-1', routeNumber: 'DB-601', routeName: 'DIP Main Route', busCount: 5, activeStudents: 140, status: 'on-time', coordinates: { x: 40, y: 35 } },
    { id: 'route-dip-2', routeNumber: 'DB-602', routeName: 'Green Community Link', busCount: 4, activeStudents: 115, status: 'on-time', coordinates: { x: 60, y: 55 } },
    { id: 'route-dip-3', routeNumber: 'DB-603', routeName: 'Jebel Ali Express', busCount: 5, activeStudents: 145, status: 'on-time', coordinates: { x: 35, y: 70 } },
  ],
};

// Route paths for visual rendering
export const routePaths: RoutePathData[] = [
  {
    id: 'path-1',
    path: 'M 10 25 Q 25 20 40 25 T 70 30 T 90 25',
    color: 'hsl(var(--rta-blue))',
    stops: [{ x: 10, y: 25 }, { x: 40, y: 25 }, { x: 70, y: 30 }, { x: 90, y: 25 }]
  },
  {
    id: 'path-2',
    path: 'M 15 45 Q 30 50 50 45 T 85 50',
    color: 'hsl(var(--status-optimal))',
    stops: [{ x: 15, y: 45 }, { x: 50, y: 45 }, { x: 85, y: 50 }]
  },
  {
    id: 'path-3',
    path: 'M 20 70 Q 40 65 60 70 T 80 65',
    color: 'hsl(var(--status-warning))',
    stops: [{ x: 20, y: 70 }, { x: 60, y: 70 }, { x: 80, y: 65 }]
  },
  {
    id: 'path-4',
    path: 'M 50 15 Q 55 35 50 55 T 55 85',
    color: 'hsl(var(--rta-blue))',
    stops: [{ x: 50, y: 15 }, { x: 50, y: 55 }, { x: 55, y: 85 }]
  },
  {
    id: 'path-5',
    path: 'M 25 35 Q 45 45 65 35 T 75 55',
    color: 'hsl(var(--status-critical))',
    stops: [{ x: 25, y: 35 }, { x: 65, y: 35 }, { x: 75, y: 55 }]
  },
];

export const getRoutesForCommunity = (communityId: string, isPeakHour: boolean): BusRoute[] => {
  const routes = isPeakHour ? peakRoutes : normalRoutes;
  return routes[communityId] || [];
};
