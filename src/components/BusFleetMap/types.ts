export interface BusRoute {
  id: string;
  routeNumber: string;
  routeName: string;
  busCount: number;
  activeStudents: number;
  status: 'on-time' | 'delayed' | 'early';
  coordinates: { x: number; y: number };
}

export interface BusStop {
  id: string;
  name: string;
  coordinates: { x: number; y: number };
  studentsWaiting: number;
}

export interface RoutePathData {
  id: string;
  path: string;
  color: string;
  stops: { x: number; y: number }[];
}

export interface DragState {
  id: string;
  offsetX: number;
  offsetY: number;
}

export interface ZonePositions {
  [key: string]: { x: number; y: number };
}
