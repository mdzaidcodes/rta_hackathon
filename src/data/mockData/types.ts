export interface Zone {
  id: string;
  name: string;
  status: 'optimal' | 'warning' | 'critical';
  flowRate: number; // cars per minute
  dwellTime: number; // seconds - avg stop time in drop-off lane
  coordinates: { x: number; y: number };
  schoolType?: 'primary' | 'secondary' | 'nursery';
  paidLaneActive?: boolean;
  paidLaneCapacity?: number;
  paidLaneUsage?: number;
  remoteDropOffZones?: number;
  remoteZoneCapacity?: number;
  illegalStops?: number;
}

export interface Bottleneck {
  id: string;
  zoneId: string;
  location: string;
  severity: 'low' | 'medium' | 'high';
  type: 'gate_congestion' | 'illegal_stopping' | 'paid_lane_overflow' | 'remote_zone_full';
  affectedVehicles: number;
  timestamp: Date;
  dwellTimeIncrease: number;
}

export interface EnforcementDepot {
  id: string;
  name: string;
  availableOfficers: number;
  totalOfficers: number;
  nearestZone: string;
}

export interface InterventionOption {
  id: string;
  type: 'signal_adjustment' | 'police_deployment' | 'dynamic_pricing' | 'parent_notification' | 'enforcement_activation' | 'remote_zone_redirect';
  title: string;
  description: string;
  icon: string;
  available: boolean;
  unavailableReason?: string;
  throughputIncrease: number;
  costImpact: number;
  timeToExecute: number;
  riskLevel: 'low' | 'medium' | 'high';
  requirements: string[];
}

export interface DecisionNode {
  id: string;
  phase: 'sense' | 'reason' | 'plan' | 'act';
  title: string;
  status: 'pending' | 'active' | 'completed' | 'skipped';
  substeps: SubStep[];
  choices?: DecisionChoice[];
  selectedChoice?: string;
}

export interface SubStep {
  id: string;
  label: string;
  status: 'pending' | 'processing' | 'completed';
  result?: string;
  data?: Record<string, unknown>;
}

export interface DecisionChoice {
  id: string;
  label: string;
  description: string;
  impact: string;
  recommended?: boolean;
}

export interface Intervention {
  id: string;
  type: string;
  title: string;
  description: string;
  targetZone: string;
  unitsRequired?: number;
  throughputIncrease: number;
  costImpact: number;
  timeToExecute: number;
  status: 'proposed' | 'approved' | 'executing' | 'completed';
  riskLevel: 'low' | 'medium' | 'high';
}

export interface AgentLog {
  id: string;
  timestamp: Date;
  phase: 'sense' | 'reason' | 'plan' | 'act';
  message: string;
  data?: Record<string, unknown>;
}

export interface CommunityData {
  id: string;
  communityId: number;
  name: string;
  students: number;
  schools: number;
  congestionIndex: {
    goingToSchool: number;
    backFromSchool: number;
    average: number;
  };
  yearlyChange: {
    goingToSchool: number;
    backFromSchool: number;
  };
}
