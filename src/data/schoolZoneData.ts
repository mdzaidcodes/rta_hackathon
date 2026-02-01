// School Zone Simulation Data Types and Helpers

export interface Car {
  id: string;
  plate: string;
  ownerName: string;
  kidsCount: number;
  entryTime: Date;
  exitTime?: Date;
  parkStartTime?: Date;
  parkEndTime?: Date;
  parkingDuration: number; // seconds in drop-off zone
  status: 'entering' | 'parking' | 'parked' | 'exiting' | 'completed' | 'lane0_moving' | 'lane0_stopped' | 'lane0_queued';
  lane: 'entry' | 'exit' | 'lane0';
  position: number; // 0-100%
  fineAmount: number;
  exitFromSpot?: number; // Which parking spot (0-6) the car exits from
  targetSpot?: number; // Which parking spot (0-6) the car is heading to
  stopScheduledResume?: number; // For Lane 0 cars: when to resume after illegal stop
  isCausingTraffic?: boolean; // True if this car caused the traffic jam
}

export interface SimulationState {
  isRunning: boolean;
  activeCars: Car[];
  completedCars: Car[];
  totalFinesCollected: number;
}

// UAE-style plate prefixes
const PLATE_PREFIXES = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];

// Common names for mock data
const OWNER_NAMES = [
  'Ahmed Al Mansouri',
  'Fatima Al Hashimi',
  'Mohammed Al Maktoum',
  'Sara Al Nahyan',
  'Khalid Al Qasimi',
  'Maryam Al Falasi',
  'Omar Al Suwaidi',
  'Aisha Al Shamsi',
  'Rashid Al Muhairi',
  'Layla Al Dhaheri',
  'Hassan Al Ketbi',
  'Noura Al Mazrouei',
  'Ibrahim Al Marzouqi',
  'Hessa Al Baloushi',
  'Yousuf Al Kaabi',
  'Amna Al Hosani',
  'Ali Al Zaabi',
  'Latifa Al Romaithi',
  'Saeed Al Ghurair',
  'Shamma Al Nuaimi',
];

// Simulation timing config (in milliseconds for animation)
// TIME SCALE: 1 real second = 5 simulation seconds
export const SIMULATION_CONFIG = {
  TIME_SCALE: 5,             // 1 real second = 5 simulation seconds
  ENTRY_DURATION: 2000,      // Time to travel entry lane
  MIN_PARK_DURATION: 8000,   // Minimum parking time (40 sim seconds = 8 real seconds)
  MAX_PARK_DURATION: 30000,  // Maximum parking time (150 sim seconds = 30 real seconds)
  EXIT_DURATION: 2000,       // Time to travel exit lane
  CAR_SPAWN_INTERVAL: 2000,  // Time between car spawn attempts (faster spawning)
  BASE_ALLOWED_TIME: 90,     // Base 90 seconds for 1 kid (simulation time)
  EXTRA_TIME_PER_KID: 5,     // +5 seconds per additional kid
  GRACE_PERIOD: 15,          // 15 second grace period
  FINE_RATE: 100,            // Fine per 10 seconds over (in AED)
  ILLEGAL_STOP_FINE: 500,    // Fine for stopping on Lane 0 (main road)
  LANE0_STOP_DURATION: 10000, // How long Lane 0 cars stop (10 seconds to build up traffic jam)
};

export const generatePlate = (): string => {
  const prefix = PLATE_PREFIXES[Math.floor(Math.random() * PLATE_PREFIXES.length)];
  const number = Math.floor(10000 + Math.random() * 90000); // 5-digit number
  return `${prefix} ${number}`;
};

export const generateOwnerName = (): string => {
  return OWNER_NAMES[Math.floor(Math.random() * OWNER_NAMES.length)];
};

export const generateKidsCount = (): number => {
  // Weighted: 60% chance of 1 kid, 30% chance of 2, 10% chance of 3
  const rand = Math.random();
  if (rand < 0.6) return 1;
  if (rand < 0.9) return 2;
  return 3;
};

export const calculateAllowedTime = (kidsCount: number): number => {
  // Base 90s + 5s per additional kid + 15s grace
  const baseTime = SIMULATION_CONFIG.BASE_ALLOWED_TIME;
  const extraTime = (kidsCount - 1) * SIMULATION_CONFIG.EXTRA_TIME_PER_KID;
  const grace = SIMULATION_CONFIG.GRACE_PERIOD;
  return baseTime + extraTime + grace;
};

export const calculateFee = (parkingDurationSeconds: number, kidsCount: number): number => {
  // Flat 10 AED fee for using the drop-off zone
  return 10;
};

// Keep alias for backward compatibility
export const calculateFine = calculateFee;

export const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

export const createCar = (): Car => ({
  id: `car-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
  plate: generatePlate(),
  ownerName: generateOwnerName(),
  kidsCount: generateKidsCount(),
  entryTime: new Date(),
  parkingDuration: 0,
  status: 'entering',
  lane: 'entry',
  position: 0,
  fineAmount: 0,
});

export const createLane0Car = (): Car => ({
  id: `car-lane0-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
  plate: generatePlate(),
  ownerName: generateOwnerName(),
  kidsCount: generateKidsCount(), // Kids in car - may illegally stop to drop them off
  entryTime: new Date(),
  parkingDuration: 0,
  status: 'lane0_moving',
  lane: 'lane0',
  position: 0,
  fineAmount: 0,
});

export const generateParkingDuration = (): number => {
  // Varied parking durations to create dynamic simulation
  // Some cars are quick (no fine), some medium, some overstay (get fined)
  const rand = Math.random();
  
  if (rand < 0.3) {
    // 30% quick drop-off (60-80 sim seconds = 12-16 real seconds)
    return 6000 + Math.random() * 4000;
  } else if (rand < 0.6) {
    // 30% normal drop-off (80-110 sim seconds = 16-22 real seconds)
    return 10000 + Math.random() * 6000;
  } else if (rand < 0.85) {
    // 25% slow drop-off, might get fined (110-140 sim seconds = 22-28 real seconds)
    return 16000 + Math.random() * 6000;
  } else {
    // 15% overstay, will get fined (140-180 sim seconds = 28-36 real seconds)
    return 22000 + Math.random() * 8000;
  }
};
