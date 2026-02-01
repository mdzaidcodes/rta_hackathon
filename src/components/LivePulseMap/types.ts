export interface SchoolData {
  id: string;
  name: string;
  students: number;
  congestionIndex: number;
  coordinates: { x: number; y: number };
}

export interface DragState {
  id: string;
  offsetX: number;
  offsetY: number;
}

export interface ZonePositions {
  [key: string]: { x: number; y: number };
}
