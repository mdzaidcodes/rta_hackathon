import { Car } from '@/data/schoolZoneData';
import { School, Car as CarIcon } from 'lucide-react';

interface SchoolZoneMapProps {
  activeCars: Car[];
  schoolName?: string;
}

export const SchoolZoneMap = ({ activeCars, schoolName = 'School' }: SchoolZoneMapProps) => {
  // Get car color based on status and lane - using RTA theme colors
  const getCarColor = (status: Car['status'], lane?: number, isCausing?: boolean) => {
    // Lane 0 cars
    if (lane === 0) {
      if (status === 'lane0_stopped' && isCausing) return 'hsl(var(--status-critical))'; // red - caused traffic
      if (status === 'lane0_stopped' || status === 'lane0_queued') return 'hsl(var(--school-zone-amber))'; // orange - queued
      return 'hsl(var(--rta-blue))'; // blue - moving normally
    }
    switch (status) {
      case 'entering': return 'hsl(var(--rta-blue))'; // blue
      case 'parking': return 'hsl(var(--school-zone-amber))'; // orange/amber
      case 'parked': return 'hsl(var(--status-optimal))'; // green
      case 'exiting': return 'hsl(var(--school-zone-amber))'; // orange
      default: return '#6b7280'; // gray-500
    }
  };

  // X position for each parking spot (0-6) - more spread out
  const getSpotX = (spot: number) => 18 + spot * 11;

  // Calculate car position and rotation on the map based on status and position percentage
  const getCarPosition = (car: Car): { x: number; y: number; rotation: number } => {
    const position = car.position;
    const targetSpot = car.targetSpot ?? 3;
    const targetX = getSpotX(targetSpot);
    
    // Lane 0 cars (illegal stoppers on main road)
    if (car.lane === 'lane0') {
      const progress = position / 100;
      return {
        x: 8 + progress * 84,
        y: 14,
        rotation: 0,
      };
    }

    switch (car.status) {
      case 'entering': {
        // Drive from entry (x=8) towards target spot position on Lane 1
        const startX = 8;
        const progress = position / 100;
        return {
          x: startX + progress * (targetX - startX),
          y: 29,
          rotation: 0, // Straight on Lane 1
        };
      }

      case 'parking': {
        // Transition DOWN from Lane 1 to parking spot
        // Rotate 45 degrees to the right while entering parking
        const progress = position / 100;
        // Rotation: starts at 45, ends at 0 when fully parked
        const rotation = 45 * (1 - progress);
        return {
          x: targetX,
          y: 29 + progress * 18,
          rotation: rotation,
        };
      }

      case 'parked': {
        // In parking spot - no rotation
        const spotIndex = car.targetSpot ?? Math.floor(car.position / 20);
        return {
          x: getSpotX(spotIndex),
          y: 47,
          rotation: 0,
        };
      }

      case 'exiting': {
        // Exit from parking spot
        const exitSpot = car.exitFromSpot ?? car.targetSpot ?? 3;
        const spotX = getSpotX(exitSpot);
        
        if (position < 40) {
          // Moving UP from parking to Lane 1
          // Rotate -45 degrees (to the left) while exiting parking
          const progress = position / 40;
          // Rotation: starts at -45, ends at 0 when on Lane 1
          const rotation = -45 * (1 - progress);
          return {
            x: spotX,
            y: 47 - progress * 18,
            rotation: rotation,
          };
        } else {
          // Driving RIGHT on Lane 1 towards Exit - no rotation
          const driveProgress = (position - 40) / 60;
          return {
            x: spotX + driveProgress * (92 - spotX),
            y: 29,
            rotation: 0,
          };
        }
      }

      default:
        return { x: 0, y: 0, rotation: 0 };
    }
  };

  // Parking spots (7 slots)
  const parkingSpots = [0, 1, 2, 3, 4, 5, 6];
  const parkedCars = activeCars.filter(c => c.status === 'parked');

  return (
    <div className="relative w-full h-full min-h-[400px] bg-gradient-to-br from-secondary/50 to-muted/30 rounded-xl border border-border overflow-hidden">
      {/* Background grid pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="schoolGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#schoolGrid)" />
        </svg>
      </div>

      {/* SVG Road Layout */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
        {/* Top Lane (Lane 0) */}
        <rect x="0" y="8" width="100" height="12" fill="#4b5563" />
        <line x1="0" y1="14" x2="100" y2="14" stroke="white" strokeWidth="0.3" strokeDasharray="4,2" />

        {/* Blue Pavement between lanes */}
        <rect x="0" y="20" width="100" height="2" fill="#1e40af" />

        {/* Main Road (Lane 1) */}
        <rect x="0" y="22" width="100" height="14" fill="#4b5563" />
        <line x1="0" y1="29" x2="100" y2="29" stroke="white" strokeWidth="0.3" strokeDasharray="4,2" />

        {/* Drop-off Zone (Lane 2) */}
        <rect x="10" y="38" width="82" height="18" fill="#4b5563" />

        {/* Parking spot dividers */}
        {parkingSpots.map((spot) => (
          <line
            key={spot}
            x1={14 + spot * 11}
            y1="38"
            x2={14 + spot * 11}
            y2="56"
            stroke="white"
            strokeWidth="0.3"
            strokeDasharray="2,1"
          />
        ))}


        {/* School zone indicator - removed building */}


        {/* Parking spots */}
        {parkingSpots.map((spot) => {
          const isOccupied = parkedCars.some(c => (c.targetSpot ?? Math.floor(c.position / 20)) === spot);
          const isTargeted = activeCars.some(c => 
            (c.status === 'entering' || c.status === 'parking') && c.targetSpot === spot
          );
          return (
            <g key={`spot-${spot}`}>
              <rect
                x={15 + spot * 11}
                y="40"
                width="9"
                height="14"
                rx="1"
                fill={isOccupied ? 'hsl(var(--school-zone-amber))' : isTargeted ? 'hsl(var(--rta-blue))' : '#6b7280'}
                opacity={isOccupied ? 0.4 : isTargeted ? 0.3 : 0.2}
              />
              <text
                x={19.5 + spot * 11}
                y="48"
                textAnchor="middle"
                fill="white"
                fontSize="2.5"
                fontWeight="bold"
              >
                P{spot + 1}
              </text>
            </g>
          );
        })}

        {/* Cars - Google Maps style markers with driver ID */}
        {activeCars.map((car) => {
          const pos = getCarPosition(car);
          const driverId = car.plate.charAt(0);
          return (
            <g key={car.id} transform={`translate(${pos.x}, ${pos.y}) rotate(${pos.rotation})`}>
              {/* Shadow */}
              <ellipse cx="0" cy="3" rx="3" ry="0.8" fill="black" opacity="0.2" />
              
              {/* Google Maps style pin/marker */}
              <g>
                {/* Pin body - teardrop shape */}
                <path
                  d="M 0,-4 C 2,-4 3.5,-2.5 3.5,0 C 3.5,1.5 0,5 0,5 C 0,5 -3.5,1.5 -3.5,0 C -3.5,-2.5 -2,-4 0,-4 Z"
                  fill={getCarColor(car.status, car.lane === 'lane0' ? 0 : 1, car.isCausingTraffic)}
                  stroke="white"
                  strokeWidth="0.4"
                  filter="drop-shadow(0 1px 2px rgba(0,0,0,0.3))"
                />
                
                {/* Inner circle/dot */}
                <circle cx="0" cy="-1.5" r="1.8" fill="white" opacity="0.95" />
                
                {/* Driver ID text */}
                <text
                  x="0"
                  y="-0.8"
                  textAnchor="middle"
                  fill={getCarColor(car.status, car.lane === 'lane0' ? 0 : 1, car.isCausingTraffic)}
                  fontSize="1.8"
                  fontWeight="bold"
                  transform={`rotate(${-pos.rotation})`}
                >
                  {driverId}
                </text>
              </g>
              
              {/* Optional: Direction indicator (small arrow at top of pin) */}
              {pos.rotation !== 0 && (
                <path
                  d="M -1,-4.5 L 0,-6 L 1,-4.5"
                  fill="none"
                  stroke="white"
                  strokeWidth="0.5"
                  opacity="0.8"
                />
              )}
            </g>
          );
        })}
      </svg>


      {/* Map title */}
      <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-card/90 backdrop-blur-sm border border-border">
        <School className="w-4 h-4 text-primary" />
        <span className="text-sm font-medium text-foreground">School Zone Drop-Off Monitor</span>
      </div>

      {/* Active cars count */}
      <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-card/90 backdrop-blur-sm border border-border">
        <CarIcon className="w-4 h-4 text-primary" />
        <span className="text-sm font-medium text-foreground">{activeCars.length} Active</span>
      </div>
    </div>
  );
};
