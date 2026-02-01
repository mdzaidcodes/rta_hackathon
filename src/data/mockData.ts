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

// Real RTA School Zone Community Data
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
    goingToSchool: number; // percentage
    backFromSchool: number; // percentage
  };
}

export const communityData: CommunityData[] = [
  { id: 'al_safa_first', communityId: 353, name: 'Al Safa First', students: 7856, schools: 6, congestionIndex: { goingToSchool: 22.7, backFromSchool: 20.6, average: 21.6 }, yearlyChange: { goingToSchool: 39.9, backFromSchool: 41.3 } },
  { id: 'al_qusais_first', communityId: 232, name: 'Al Qusais First', students: 28881, schools: 15, congestionIndex: { goingToSchool: 22.0, backFromSchool: 20.5, average: 21.2 }, yearlyChange: { goingToSchool: 6.9, backFromSchool: 4.5 } },
  { id: 'al_barsha_first', communityId: 373, name: 'Al Barsha First', students: 10143, schools: 5, congestionIndex: { goingToSchool: 15.4, backFromSchool: 16.1, average: 15.7 }, yearlyChange: { goingToSchool: 22.9, backFromSchool: 29.8 } },
  { id: 'al_qouz_first', communityId: 354, name: 'Al Qouz First', students: 9908, schools: 7, congestionIndex: { goingToSchool: 16.5, backFromSchool: 13.8, average: 15.1 }, yearlyChange: { goingToSchool: 18.4, backFromSchool: 16.0 } },
  { id: 'nadd_hessa', communityId: 626, name: 'Nadd Hessa', students: 7595, schools: 3, congestionIndex: { goingToSchool: 13.9, backFromSchool: 13.0, average: 13.4 }, yearlyChange: { goingToSchool: 8.8, backFromSchool: 5.8 } },
  { id: 'muhaisnah_first', communityId: 261, name: 'Muhaisnah First', students: 5765, schools: 6, congestionIndex: { goingToSchool: 12.0, backFromSchool: 14.1, average: 13.1 }, yearlyChange: { goingToSchool: 3.3, backFromSchool: 2.1 } },
  { id: 'al_garhoud', communityId: 214, name: 'Al Garhoud', students: 33169, schools: 11, congestionIndex: { goingToSchool: 13.7, backFromSchool: 11.7, average: 12.7 }, yearlyChange: { goingToSchool: 11.0, backFromSchool: 9.7 } },
  { id: 'al_nahda_second', communityId: 241, name: 'Al Nahda Second', students: 11699, schools: 7, congestionIndex: { goingToSchool: 14.4, backFromSchool: 10.2, average: 12.3 }, yearlyChange: { goingToSchool: -3.3, backFromSchool: 0.3 } },
  { id: 'al_mizhar_first', communityId: 262, name: 'Al Mizhar First', students: 15227, schools: 11, congestionIndex: { goingToSchool: 12.8, backFromSchool: 11.7, average: 12.3 }, yearlyChange: { goingToSchool: 3.4, backFromSchool: 3.4 } },
  { id: 'oud_metha', communityId: 319, name: 'Oud Metha & Umm Hurair Second', students: 23197, schools: 11, congestionIndex: { goingToSchool: 11.4, backFromSchool: 13.1, average: 12.2 }, yearlyChange: { goingToSchool: 11.7, backFromSchool: 12.8 } },
  { id: 'muhaisanah_fourth', communityId: 245, name: 'Muhaisanah Fourth', students: 10790, schools: 6, congestionIndex: { goingToSchool: 14.6, backFromSchool: 8.3, average: 11.4 }, yearlyChange: { goingToSchool: 0.2, backFromSchool: 6.3 } },
  { id: 'al_warqaa_first', communityId: 421, name: "Al Warqa'a First", students: 10766, schools: 6, congestionIndex: { goingToSchool: 13.5, backFromSchool: 8.2, average: 10.9 }, yearlyChange: { goingToSchool: -1.5, backFromSchool: -5.7 } },
  { id: 'al_safouh_second', communityId: 382, name: 'Al Safouh Second', students: 5924, schools: 3, congestionIndex: { goingToSchool: 7.7, backFromSchool: 9.6, average: 8.6 }, yearlyChange: { goingToSchool: 1.3, backFromSchool: 10.4 } },
  { id: 'al_barsha_south_second', communityId: 672, name: 'Al Barsha South Second', students: 11889, schools: 7, congestionIndex: { goingToSchool: 10.2, backFromSchool: 7.0, average: 8.6 }, yearlyChange: { goingToSchool: 22.3, backFromSchool: 12.8 } },
  { id: 'jabal_ali_first', communityId: 591, name: 'Jabal Ali First', students: 12057, schools: 6, congestionIndex: { goingToSchool: 9.3, backFromSchool: 7.7, average: 8.5 }, yearlyChange: { goingToSchool: 4.3, backFromSchool: 4.6 } },
  { id: 'dubai_investment_park', communityId: 598, name: 'Dubai Investment Park First', students: 8145, schools: 6, congestionIndex: { goingToSchool: 4.4, backFromSchool: 5.0, average: 4.7 }, yearlyChange: { goingToSchool: 10.6, backFromSchool: 2.1 } },
  { id: 'al_warqaa_third', communityId: 423, name: "Al Warqa'a Third", students: 11402, schools: 2, congestionIndex: { goingToSchool: 5.4, backFromSchool: 3.8, average: 4.6 }, yearlyChange: { goingToSchool: -0.2, backFromSchool: 4.5 } },
  { id: 'al_warqaa_fourth', communityId: 424, name: "Al Warqa'a Fourth", students: 5912, schools: 3, congestionIndex: { goingToSchool: 5.3, backFromSchool: 3.5, average: 4.4 }, yearlyChange: { goingToSchool: 2.0, backFromSchool: -0.1 } },
  { id: 'hadaeq_sheikh_mohammed', communityId: 631, name: 'Hadaeq Sheikh Mohammed Bin Rashid', students: 10173, schools: 4, congestionIndex: { goingToSchool: 3.6, backFromSchool: 3.5, average: 3.5 }, yearlyChange: { goingToSchool: 39.9, backFromSchool: 31.6 } },
  { id: 'al_barsha_south_first', communityId: 671, name: 'Al Barsha South First', students: 5217, schools: 5, congestionIndex: { goingToSchool: 3.5, backFromSchool: 2.9, average: 3.2 }, yearlyChange: { goingToSchool: 2.6, backFromSchool: 6.2 } },
  { id: 'nadd_al_shiba_third', communityId: 616, name: 'Nadd Al Shiba Third', students: 8915, schools: 4, congestionIndex: { goingToSchool: 2.8, backFromSchool: 1.9, average: 2.3 }, yearlyChange: { goingToSchool: 5.2, backFromSchool: 11.1 } },
];

// Helper to determine zone status based on congestion index
const getZoneStatus = (congestionIndex: number): 'optimal' | 'warning' | 'critical' => {
  if (congestionIndex >= 15) return 'critical';
  if (congestionIndex >= 10) return 'warning';
  return 'optimal';
};

// Generate zones from community data - showing top congested areas for monitoring
export const initialZones: Zone[] = [
  // All zones start as optimal - congestion appears on simulation
  {
    id: 'al_safa_first',
    name: 'Al Safa First (353)',
    status: 'optimal',
    flowRate: 35,
    dwellTime: 25,
    coordinates: { x: 30, y: 35 },
    schoolType: 'primary',
    paidLaneActive: false,
    paidLaneCapacity: 80,
    paidLaneUsage: 15,
    remoteDropOffZones: 2,
    remoteZoneCapacity: 100,
    illegalStops: 2,
  },
  {
    id: 'al_qusais_first',
    name: 'Al Qusais First (232)',
    status: 'optimal',
    flowRate: 40,
    dwellTime: 28,
    coordinates: { x: 75, y: 25 },
    schoolType: 'secondary',
    paidLaneActive: false,
    paidLaneCapacity: 150,
    paidLaneUsage: 20,
    remoteDropOffZones: 4,
    remoteZoneCapacity: 200,
    illegalStops: 3,
  },
  {
    id: 'al_barsha_first',
    name: 'Al Barsha First (373)',
    status: 'optimal',
    flowRate: 38,
    dwellTime: 26,
    coordinates: { x: 20, y: 55 },
    schoolType: 'primary',
    paidLaneActive: false,
    paidLaneCapacity: 90,
    paidLaneUsage: 18,
    remoteDropOffZones: 2,
    remoteZoneCapacity: 80,
    illegalStops: 2,
  },
  {
    id: 'al_garhoud',
    name: 'Al Garhoud (214)',
    status: 'optimal',
    flowRate: 42,
    dwellTime: 30,
    coordinates: { x: 60, y: 40 },
    schoolType: 'secondary',
    paidLaneActive: false,
    paidLaneCapacity: 120,
    paidLaneUsage: 22,
    remoteDropOffZones: 3,
    remoteZoneCapacity: 150,
    illegalStops: 1,
  },
  {
    id: 'oud_metha',
    name: 'Oud Metha (319)',
    status: 'optimal',
    flowRate: 36,
    dwellTime: 27,
    coordinates: { x: 45, y: 50 },
    schoolType: 'secondary',
    paidLaneActive: false,
    paidLaneCapacity: 100,
    paidLaneUsage: 16,
    remoteDropOffZones: 3,
    remoteZoneCapacity: 120,
    illegalStops: 1,
  },
  {
    id: 'dubai_investment_park',
    name: 'Dubai Investment Park (598)',
    status: 'optimal',
    flowRate: 30,
    dwellTime: 24,
    coordinates: { x: 15, y: 75 },
    schoolType: 'primary',
    paidLaneActive: false,
    paidLaneCapacity: 70,
    paidLaneUsage: 12,
    remoteDropOffZones: 2,
    remoteZoneCapacity: 80,
    illegalStops: 1,
  },
];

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

export const generatePeakLoadBottleneck = (): Bottleneck => ({
  id: `bottleneck-${Date.now()}`,
  zoneId: 'al_safa_first',
  location: 'Al Safa First - School Gate Area (Community 353)',
  severity: 'high',
  type: 'gate_congestion',
  affectedVehicles: 186,
  timestamp: new Date(),
  dwellTimeIncrease: 35,
});

export const generateDecisionTree = (): DecisionNode[] => [
  {
    id: 'sense',
    phase: 'sense',
    title: 'Sense & Detect',
    status: 'pending',
    substeps: [
      { id: 's1', label: 'Monitor camera feeds at Al Safa First (6 schools)', status: 'pending' },
      { id: 's2', label: 'Analyze Al Qusais traffic volume (28,881 students)', status: 'pending' },
      { id: 's3', label: 'Detect illegal stopping across 21 communities', status: 'pending' },
      { id: 's4', label: 'Check remote zone capacity in Al Barsha', status: 'pending' },
    ],
    choices: [
      { id: 'escalate', label: 'Escalate to AI Reason', description: 'Congestion confirmed - activate AI analysis', impact: 'AI generates intervention options', recommended: true },
      { id: 'monitor', label: 'Continue Monitoring', description: 'Wait for more camera data', impact: 'Delay response by 3 min' },
      { id: 'human_review', label: 'Request Human Review', description: 'Flag for traffic ops supervisor', impact: 'Human-in-the-loop approval required' },
      { id: 'dismiss', label: 'Dismiss Alert', description: 'Mark as false positive', impact: 'No action - AI learns from dismissal' },
    ],
  },
  {
    id: 'reason',
    phase: 'reason',
    title: 'Reason & Analyze',
    status: 'pending',
    substeps: [
      { id: 'r1', label: 'Query available officers: Al Safa (8) + Al Qusais (10)', status: 'pending' },
      { id: 'r2', label: 'Analyze signal timing for communities 353, 232, 373', status: 'pending' },
      { id: 'r3', label: 'Calculate congestion index impact (avg 21.6 → target 12.0)', status: 'pending' },
      { id: 'r4', label: 'Assess remote zone redirection for 46,880 students', status: 'pending' },
      { id: 'r5', label: 'Rank intervention options by yearly change %', status: 'pending' },
    ],
    choices: [
      { id: 'police', label: 'Police Deployment', description: 'Deploy to Al Safa & Al Qusais critical zones', impact: '+18% throughput, 11 officers', recommended: true },
      { id: 'signals', label: 'Signal Optimization', description: 'Adjust lights in communities 353, 232, 373', impact: '+10% throughput, $0 cost' },
      { id: 'pricing', label: 'Dynamic Pricing', description: 'Increase paid lane fees to AED 20', impact: '+12% throughput, discourages unnecessary stops' },
      { id: 'enforcement', label: 'Camera Enforcement', description: 'Activate AI illegal-stop detection + SMS warnings', impact: '+8% throughput, automated fines for repeat' },
      { id: 'escalate_supervisor', label: 'Escalate to Supervisor', description: 'Request human approval for deployment', impact: 'Human-in-the-loop validation' },
    ],
  },
  {
    id: 'plan',
    phase: 'plan',
    title: 'Plan & Optimize',
    status: 'pending',
    substeps: [
      { id: 'p1', label: 'Generate deployment: 5 officers Al Safa, 6 Al Qusais', status: 'pending' },
      { id: 'p2', label: 'Simulate traffic redistribution across 21 communities', status: 'pending' },
      { id: 'p3', label: 'Calculate ETA: 8 min coverage for 7,856 students', status: 'pending' },
      { id: 'p4', label: 'Prepare SMS notifications to 28,881 Al Qusais parents', status: 'pending' },
    ],
    choices: [
      { id: 'approve', label: 'Approve AI Plan', description: 'Execute multi-zone intervention', impact: 'Deploy resources immediately', recommended: true },
      { id: 'modify', label: 'Modify Parameters', description: 'Adjust deployment scale or timing', impact: 'Customize AI recommendation' },
      { id: 'auto_approve', label: 'Enable Auto-Approval', description: 'Trust AI for future similar scenarios', impact: 'Move to semi-automated control' },
      { id: 'escalate_human', label: 'Request Supervisor', description: 'Human-in-the-loop approval required', impact: 'Delay 5-10 min for validation' },
    ],
  },
  {
    id: 'act',
    phase: 'act',
    title: 'Act & Execute',
    status: 'pending',
    substeps: [
      { id: 'a1', label: 'Dispatch 11 officers to critical zones', status: 'pending' },
      { id: 'a2', label: 'Update RTA digital signage & GPS apps', status: 'pending' },
      { id: 'a3', label: 'Send parent SMS to 46,880 affected students', status: 'pending' },
      { id: 'a4', label: 'Activate camera enforcement in communities 353, 232', status: 'pending' },
    ],
    choices: [
      { id: 'execute', label: 'Execute Now', description: 'Begin multi-zone deployment', impact: 'Officers deployed in 8 min', recommended: true },
      { id: 'execute_enforcement', label: 'Execute + Camera Enforcement', description: 'Deploy officers AND activate AI cameras', impact: 'Full enforcement mode - SMS warnings active' },
      { id: 'schedule', label: 'Schedule for +10min', description: 'Delay execution for optimal timing', impact: 'Better resource positioning' },
      { id: 'abort', label: 'Abort & Learn', description: 'Cancel intervention - AI logs decision', impact: 'System learns from cancellation' },
    ],
  },
];

export const generateInterventionOptions = (resourcesAvailable: boolean): InterventionOption[] => [
  {
    id: 'police',
    type: 'police_deployment',
    title: 'Deploy Traffic Police',
    description: 'Deploy 5 officers to Al Safa First (353) + 6 to Al Qusais First (232) for gate management & enforcement',
    icon: 'ShieldCheck',
    available: resourcesAvailable,
    unavailableReason: resourcesAvailable ? undefined : 'All officers currently deployed',
    throughputIncrease: 18,
    costImpact: 800,
    timeToExecute: 8,
    riskLevel: 'low',
    requirements: ['11 available officers', 'Radio equipment', 'Enforcement authority'],
  },
  {
    id: 'signals',
    type: 'signal_adjustment',
    title: 'AI Signal Optimization',
    description: 'Temporary signal timing adjustments in communities 353, 232, 373 - AI-calculated optimal phases',
    icon: 'TrafficCone',
    available: true,
    throughputIncrease: 10,
    costImpact: 0,
    timeToExecute: 2,
    riskLevel: 'low',
    requirements: ['Signal system access', 'Traffic ops approval'],
  },
  {
    id: 'pricing',
    type: 'dynamic_pricing',
    title: 'Smart Paid Lane - Dynamic Pricing',
    description: 'Increase paid drop-off fee to AED 20 during peak (7:30-8:15 AM) - Camera-based ANPR tolling',
    icon: 'DollarSign',
    available: true,
    throughputIncrease: 12,
    costImpact: 0,
    timeToExecute: 1,
    riskLevel: 'low',
    requirements: ['ANPR camera system', 'Salik/toll wallet integration'],
  },
  {
    id: 'redirect',
    type: 'remote_zone_redirect',
    title: 'Remote Zone Navigation Push',
    description: 'Redirect parents to Al Barsha South zones (congestion index 3.2) via RTA app + SMS',
    icon: 'Navigation',
    available: true,
    throughputIncrease: 15,
    costImpact: 200,
    timeToExecute: 3,
    riskLevel: 'low',
    requirements: ['RTA app integration', 'Available remote capacity in 671'],
  },
  {
    id: 'enforcement',
    type: 'enforcement_activation',
    title: 'AI Camera Enforcement Mode',
    description: 'Activate AI illegal-stop detection - 1st offense: SMS warning | Repeat: Automated fine (escalating)',
    icon: 'Camera',
    available: true,
    throughputIncrease: 8,
    costImpact: 100,
    timeToExecute: 1,
    riskLevel: 'low',
    requirements: ['Camera AI active', 'SMS gateway', 'Legal compliance framework'],
  },
  {
    id: 'notification',
    type: 'parent_notification',
    title: 'Mass Parent Notification',
    description: 'Send educational SMS to 46,880 parents - alternate times, carpooling tips, school bus info',
    icon: 'Bell',
    available: true,
    throughputIncrease: 6,
    costImpact: 250,
    timeToExecute: 2,
    riskLevel: 'low',
    requirements: ['Parent contact database (21 communities)', 'SMS gateway'],
  },
];

export const generateAgentLogs = (): AgentLog[] => [
  {
    id: 'log-1',
    timestamp: new Date(),
    phase: 'sense',
    message: 'Camera AI detected 39.9% increase in Al Safa First (353) - analyzing ANPR feeds...',
    data: { congestionIndex: 22.7, previousYear: 16.2, students: 7856 },
  },
  {
    id: 'log-2',
    timestamp: new Date(Date.now() + 1500),
    phase: 'sense',
    message: 'ANPR: 186 vehicles queued | 14 illegal roadside stops detected in school zone',
    data: { queueLength: 186, illegalStops: 14, schools: 6 },
  },
  {
    id: 'log-3',
    timestamp: new Date(Date.now() + 3000),
    phase: 'sense',
    message: 'Paid lane utilization: 18.8% (15/80 capacity) - fee adjustment recommended',
    data: { usage: 15, capacity: 80, currentFee: 'AED 10', suggestedFee: 'AED 20' },
  },
  {
    id: 'log-4',
    timestamp: new Date(Date.now() + 4500),
    phase: 'reason',
    message: 'Historical pattern match: Similar spike occurred Mar 2025 - police deployment effective',
    data: { historicalMatch: 'Mar 2025', effectiveness: '89%', learningConfidence: 'HIGH' },
  },
  {
    id: 'log-5',
    timestamp: new Date(Date.now() + 6000),
    phase: 'reason',
    message: 'Al Safa Station: 8 officers | Al Qusais: 10 officers | Enforcement mode: AVAILABLE',
    data: { alSafaOfficers: 8, alQusaisOfficers: 10, cameraStatus: 'ACTIVE' },
  },
  {
    id: 'log-6',
    timestamp: new Date(Date.now() + 7500),
    phase: 'reason',
    message: 'AI Recommendation: Deploy officers + activate camera enforcement + SMS warnings',
    data: { confidence: '92%', throughputIncrease: '+26%', escalationRequired: false },
  },
  {
    id: 'log-7',
    timestamp: new Date(Date.now() + 9000),
    phase: 'plan',
    message: 'Generating intervention: 5 officers Al Safa + 6 Al Qusais + camera AI activation',
    data: { totalOfficers: 11, cameraZones: ['al_safa_first', 'al_qusais_first'] },
  },
  {
    id: 'log-8',
    timestamp: new Date(Date.now() + 10500),
    phase: 'plan',
    message: 'SMS system ready: 46,880 parents will receive alternate drop-off notifications',
    data: { parentContacts: 46880, communities: 3, messageType: 'ADVISORY' },
  },
  {
    id: 'log-9',
    timestamp: new Date(Date.now() + 12000),
    phase: 'act',
    message: 'AWAITING APPROVAL: AI plan ready for execution | Human-in-the-loop validation',
    data: { approvalRequired: true, autoApprovalEligible: false, trustScore: '87%' },
  },
  {
    id: 'log-10',
    timestamp: new Date(Date.now() + 13500),
    phase: 'act',
    message: 'System learning enabled: This decision will improve future recommendations',
    data: { learningMode: 'ACTIVE', scenarioType: 'PEAK_MORNING', dataLogged: true },
  },
];

export const generateIntervention = (option: InterventionOption): Intervention => ({
  id: `intervention-${Date.now()}`,
  type: option.type,
  title: option.title,
  description: option.description,
  targetZone: 'al_safa_first',
  unitsRequired: option.type === 'police_deployment' ? 5 : undefined,
  throughputIncrease: option.throughputIncrease,
  costImpact: option.costImpact,
  timeToExecute: option.timeToExecute,
  status: 'proposed',
  riskLevel: option.riskLevel,
});

// Bus Routing Decision Tree
export const generateBusRoutingDecisionTree = (schools: Array<{ id: string; name: string; students: number }>, trafficConditions: Record<string, 'optimal' | 'warning' | 'critical'>): DecisionNode[] => [
  {
    id: 'sense',
    phase: 'sense',
    title: 'Sense & Detect',
    status: 'pending',
    substeps: [
      { id: 's1', label: 'Monitor student counts per school', status: 'pending' },
      { id: 's2', label: 'Analyze traffic conditions near schools', status: 'pending' },
      { id: 's3', label: 'Check bus availability at hub', status: 'pending' },
      { id: 's4', label: 'Calculate route efficiency metrics', status: 'pending' },
    ],
    choices: [
      { id: 'escalate', label: 'Proceed to Analysis', description: 'Data collected - ready for routing decision', impact: 'Start route optimization', recommended: true },
      { id: 'monitor', label: 'Continue Monitoring', description: 'Wait for more data', impact: 'Delay routing by 2 min' },
      { id: 'dismiss', label: 'Use Default Routes', description: 'No special routing needed', impact: 'Standard circular routes' },
    ],
  },
  {
    id: 'reason',
    phase: 'reason',
    title: 'Reason & Analyze',
    status: 'pending',
    substeps: [
      { id: 'r1', label: 'Calculate students per school threshold', status: 'pending' },
      { id: 'r2', label: 'Assess traffic congestion impact', status: 'pending' },
      { id: 'r3', label: 'Compare direct vs circular route efficiency', status: 'pending' },
      { id: 'r4', label: 'Rank schools by priority (students + traffic)', status: 'pending' },
    ],
    choices: [
      { id: 'direct_high', label: 'Direct Routes for High-Volume Schools', description: 'Send buses directly to schools with 250+ students', impact: 'Faster delivery, reduced stops', recommended: true },
      { id: 'mixed', label: 'Mixed Strategy', description: 'Direct for high-volume, circular for others', impact: 'Balanced efficiency' },
      { id: 'circular', label: 'Standard Circular Routes', description: 'All buses follow circular route', impact: 'Standard operation' },
    ],
  },
  {
    id: 'plan',
    phase: 'plan',
    title: 'Plan & Optimize',
    status: 'pending',
    substeps: [
      { id: 'p1', label: 'Generate direct route assignments', status: 'pending' },
      { id: 'p2', label: 'Optimize circular route sequence', status: 'pending' },
      { id: 'p3', label: 'Calculate bus allocation per route', status: 'pending' },
      { id: 'p4', label: 'Estimate arrival times and coverage', status: 'pending' },
    ],
    choices: [
      { id: 'approve', label: 'Approve Routing Plan', description: 'Execute the proposed bus routing', impact: 'Buses dispatched immediately', recommended: true },
      { id: 'modify', label: 'Modify Route Assignments', description: 'Adjust which schools get direct routes', impact: 'Customize routing' },
      { id: 'escalate', label: 'Request Human Review', description: 'Escalate for supervisor approval', impact: 'Delay 5-10 min' },
    ],
  },
  {
    id: 'act',
    phase: 'act',
    title: 'Act & Execute',
    status: 'pending',
    substeps: [
      { id: 'a1', label: 'Dispatch buses to assigned routes', status: 'pending' },
      { id: 'a2', label: 'Update route displays and notifications', status: 'pending' },
      { id: 'a3', label: 'Monitor real-time bus positions', status: 'pending' },
      { id: 'a4', label: 'Activate adaptive routing loop', status: 'pending' },
    ],
    choices: [
      { id: 'execute', label: 'Execute Now', description: 'Begin routing immediately', impact: 'Buses deployed in 3 min', recommended: true },
      { id: 'schedule', label: 'Schedule for Next Window', description: 'Delay execution', impact: 'Better resource positioning' },
      { id: 'abort', label: 'Cancel Routing', description: 'Revert to default routes', impact: 'No changes made' },
    ],
  },
];

// Bus Routing Agent Logs
export const generateBusRoutingAgentLogs = (
  schools: Array<{ id: string; name: string; students: number }>,
  trafficConditions: Record<string, 'optimal' | 'warning' | 'critical'>
): AgentLog[] => {
  const highVolumeSchools = schools.filter(s => s.students >= 250);
  const totalStudents = schools.reduce((sum, s) => sum + s.students, 0);
  const criticalTraffic = Object.values(trafficConditions).filter(s => s === 'critical').length;
  
  return [
    {
      id: 'bus-log-1',
      timestamp: new Date(),
      phase: 'sense',
      message: `Monitoring ${schools.length} schools: ${totalStudents} total students to transport`,
      data: { schoolCount: schools.length, totalStudents, hubLocation: 'Central Hub' },
    },
    {
      id: 'bus-log-2',
      timestamp: new Date(Date.now() + 1500),
      phase: 'sense',
      message: `Traffic analysis: ${criticalTraffic} zones with critical congestion detected`,
      data: { criticalZones: criticalTraffic, warningZones: Object.values(trafficConditions).filter(s => s === 'warning').length },
    },
    {
      id: 'bus-log-3',
      timestamp: new Date(Date.now() + 3000),
      phase: 'sense',
      message: `Student distribution: ${highVolumeSchools.length} schools with 250+ students identified`,
      data: { highVolumeCount: highVolumeSchools.length, schools: highVolumeSchools.map(s => s.name) },
    },
    {
      id: 'bus-log-4',
      timestamp: new Date(Date.now() + 4500),
      phase: 'reason',
      message: `Analyzing routing efficiency: Direct routes vs circular routes for ${schools.length} schools`,
      data: { directRouteTime: '8-12 min', circularRouteTime: '15-20 min' },
    },
    {
      id: 'bus-log-5',
      timestamp: new Date(Date.now() + 6000),
      phase: 'reason',
      message: `Recommendation: Direct routes for ${highVolumeSchools.length} high-volume schools, circular for others`,
      data: { 
        directRoutes: highVolumeSchools.length, 
        circularRoutes: schools.length - highVolumeSchools.length,
        efficiencyGain: '+35%'
      },
    },
    {
      id: 'bus-log-6',
      timestamp: new Date(Date.now() + 7500),
      phase: 'plan',
      message: `Route plan generated: ${highVolumeSchools.map(s => s.name.split(' ')[0]).join(', ')} → Direct | Others → Circular`,
      data: { totalBuses: Math.ceil(totalStudents / 25), routeType: 'MIXED' },
    },
    {
      id: 'bus-log-7',
      timestamp: new Date(Date.now() + 9000),
      phase: 'plan',
      message: `Bus allocation: ${Math.ceil(highVolumeSchools.reduce((sum, s) => sum + s.students, 0) / 25)} buses for direct routes, ${Math.ceil((totalStudents - highVolumeSchools.reduce((sum, s) => sum + s.students, 0)) / 25)} for circular`,
      data: { directBuses: Math.ceil(highVolumeSchools.reduce((sum, s) => sum + s.students, 0) / 25), circularBuses: Math.ceil((totalStudents - highVolumeSchools.reduce((sum, s) => sum + s.students, 0)) / 25) },
    },
    {
      id: 'bus-log-8',
      timestamp: new Date(Date.now() + 10500),
      phase: 'act',
      message: 'AWAITING APPROVAL: Routing plan ready for execution | Human-in-the-loop validation',
      data: { approvalRequired: true, estimatedTime: '3 min', confidence: '92%' },
    },
  ];
};
