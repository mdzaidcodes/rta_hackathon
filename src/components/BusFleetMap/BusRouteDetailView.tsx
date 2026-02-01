import { useState, useRef, useCallback } from "react";
import { Bus, ArrowLeft, School, MapPin } from "lucide-react";
import { CommunityData } from "@/data/mockData";
import { SchoolData } from "../LivePulseMap/types";

interface BusRouteDetailViewProps {
  communityData: CommunityData;
  schools: SchoolData[];
  onBack: () => void;
  isSimulating?: boolean;
  routingDecisions?: Record<string, 'direct' | 'circular'>;
}

interface SchoolPosition {
  [key: string]: { x: number; y: number };
}

// Colors for different schools
const schoolColors = [
  'hsl(var(--rta-blue))',
  'hsl(var(--status-optimal))',
  'hsl(var(--status-warning))',
  'hsl(210, 100%, 50%)',
  'hsl(280, 70%, 50%)',
  'hsl(160, 70%, 45%)',
];

// Time windows for schools
const timeWindows = ['7:30-8:00', '8:00-8:30', '8:30-9:00'];

export const BusRouteDetailView = ({ communityData, schools, onBack, isSimulating = false, routingDecisions = {} }: BusRouteDetailViewProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Initialize school positions from props
  const [schoolPositions, setSchoolPositions] = useState<SchoolPosition>(() => {
    const positions: SchoolPosition = {};
    schools.forEach(school => {
      positions[school.id] = { ...school.coordinates };
    });
    return positions;
  });
  
  const [dragging, setDragging] = useState<{ id: string; offsetX: number; offsetY: number } | null>(null);

  // Hub location - center bottom of the map
  const hubLocation = { x: 50, y: 85 };
  
  // Generate random student count between 150-350 for drop-off and time window
  const [schoolData] = useState<Record<string, { dropoff: number; window: string }>>(() => {
    const data: Record<string, { dropoff: number; window: string }> = {};
    schools.forEach((school, index) => {
      data[school.id] = {
        dropoff: Math.floor(Math.random() * (350 - 150 + 1)) + 150,
        window: timeWindows[index % timeWindows.length]
      };
    });
    return data;
  });

  // Generate circular route path: Hub -> Schools (in order) -> Hub (for a given list of schools, e.g. only circular-routed ones)
  const generateCircularPathForSchools = useCallback((schoolList: typeof schools) => {
    if (schoolList.length === 0) return "";
    
    let path = `M ${hubLocation.x} ${hubLocation.y}`;
    
    schoolList.forEach((school, index) => {
      const prevPoint = index === 0 ? hubLocation : (schoolPositions[schoolList[index - 1].id] || schoolList[index - 1].coordinates);
      const currPoint = schoolPositions[school.id] || school.coordinates;
      
      const midX = (prevPoint.x + currPoint.x) / 2;
      const midY = (prevPoint.y + currPoint.y) / 2 - 5;
      
      path += ` Q ${midX} ${midY} ${currPoint.x} ${currPoint.y}`;
    });
    
    const lastSchool = schoolList[schoolList.length - 1];
    const lastPos = schoolPositions[lastSchool.id] || lastSchool.coordinates;
    const returnMidX = (lastPos.x + hubLocation.x) / 2;
    const returnMidY = (lastPos.y + hubLocation.y) / 2 - 5;
    path += ` Q ${returnMidX} ${returnMidY} ${hubLocation.x} ${hubLocation.y}`;
    
    return path;
  }, [schoolPositions, hubLocation]);

  // Schools using circular vs direct (agent decision) — only affects which buses animate
  const circularSchools = schools.filter(s => (routingDecisions[s.id] || 'circular') === 'circular');
  const directSchools = schools.filter(s => routingDecisions[s.id] === 'direct');

  // Full circular route (all schools) — ALWAYS visible as the grey arc
  const fullCircularPath = generateCircularPathForSchools(schools);
  // Path for circular buses only (agent choice) — used for bus animation
  const circularOnlyPath = circularSchools.length > 0 ? generateCircularPathForSchools(circularSchools) : "";

  // Generate direct path from hub to a school
  const generateDirectPath = useCallback((schoolPos: { x: number; y: number }) => {
    const midX = (hubLocation.x + schoolPos.x) / 2;
    const midY = (hubLocation.y + schoolPos.y) / 2 - 5;
    return `M ${hubLocation.x} ${hubLocation.y} Q ${midX} ${midY} ${schoolPos.x} ${schoolPos.y}`;
  }, [hubLocation]);

  const circularPathDuration = 10 + Math.max(circularSchools.length, 1) * 2;

  // Total buses needed (25 students per bus)
  const totalStudents = Object.values(schoolData).reduce((sum, d) => sum + d.dropoff, 0);
  const totalBuses = Math.ceil(totalStudents / 25);

  // Drag handlers
  const handleMouseDown = useCallback((e: React.MouseEvent, schoolId: string) => {
    e.preventDefault();
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const pos = schoolPositions[schoolId];
    
    const cardX = (pos.x / 100) * rect.width;
    const cardY = (pos.y / 100) * rect.height;
    const offsetX = e.clientX - rect.left - cardX;
    const offsetY = e.clientY - rect.top - cardY;
    
    setDragging({ id: schoolId, offsetX, offsetY });
  }, [schoolPositions]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!dragging || !containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    
    let newX = ((e.clientX - rect.left - dragging.offsetX) / rect.width) * 100;
    let newY = ((e.clientY - rect.top - dragging.offsetY) / rect.height) * 100;
    
    newX = Math.max(10, Math.min(90, newX));
    newY = Math.max(10, Math.min(75, newY));
    
    setSchoolPositions(prev => ({
      ...prev,
      [dragging.id]: { x: newX, y: newY }
    }));
  }, [dragging]);

  const handleMouseUp = useCallback(() => {
    setDragging(null);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-[520px] min-h-[520px] bg-gradient-to-br from-secondary/30 to-muted/30 rounded-xl border border-border overflow-hidden select-none flex-shrink-0"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Grid background */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-bus-detail" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-bus-detail)" />
        </svg>
      </div>

      {/* Bus routes visualization - nonScalingStroke keeps route thickness fixed when container resizes */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" style={{ pointerEvents: 'none' }} preserveAspectRatio="xMidYMid meet">
        
        {/* CIRCULAR ROUTE (Grey arc) — always visible, hub → all schools → hub */}
        {fullCircularPath && schools.length > 0 && (
          <path
            d={fullCircularPath}
            fill="none"
            stroke="hsl(var(--muted-foreground))"
            strokeWidth="1"
            strokeDasharray="4 3"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.6"
            vectorEffect="nonScalingStroke"
          >
            <animate
              attributeName="stroke-dashoffset"
              values="0;-20"
              dur="3s"
              repeatCount="indefinite"
            />
          </path>
        )}

        {/* Direct routes from hub to each school - highlighted if routing decision is direct */}
        {schools.map((school, index) => {
          const pos = schoolPositions[school.id] || school.coordinates;
          const path = generateDirectPath(pos);
          const color = schoolColors[index % schoolColors.length];
          const routeType = routingDecisions[school.id] || 'circular';
          const isDirect = routeType === 'direct';
          
          return (
            <g key={`route-${school.id}`}>
              {/* Single dashed line per route (no double layer = no chunky look) */}
              <path
                d={path}
                fill="none"
                stroke={color}
                strokeWidth={isDirect ? "1.2" : "0.8"}
                strokeDasharray="4 3"
                strokeLinecap="round"
                opacity={isDirect ? "0.75" : "0.45"}
                vectorEffect="nonScalingStroke"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  values="0;-14"
                  dur={isDirect ? "1.5s" : "2s"}
                  repeatCount="indefinite"
                />
              </path>
            </g>
          );
        })}

        {/* Animated buses - ONLY WHEN SIMULATING (respect agent: circular vs direct) */}
        {isSimulating && (
          <>
            {/* Buses on circular route (hub ↔ circular schools ↔ hub) - only when agent chose circular for some schools */}
            {circularOnlyPath && circularSchools.length > 0 && (
              <>
                <g>
                  <rect x="-2" y="-1.2" width="4" height="2.4" rx="0.6" fill="hsl(var(--muted-foreground))">
                    <animateMotion dur={`${circularPathDuration}s`} repeatCount="indefinite" path={circularOnlyPath} rotate="auto" />
                  </rect>
                </g>
                <g>
                  <rect x="-2" y="-1.2" width="4" height="2.4" rx="0.6" fill="hsl(var(--muted-foreground))">
                    <animateMotion dur={`${circularPathDuration}s`} repeatCount="indefinite" path={circularOnlyPath} rotate="auto" begin={`${circularPathDuration / 2}s`} />
                  </rect>
                </g>
              </>
            )}

            {/* Buses on direct routes (hub → school) - only for schools agent chose direct */}
            {directSchools.map((school, index) => {
              const pos = schoolPositions[school.id] || school.coordinates;
              const path = generateDirectPath(pos);
              const schoolIndex = schools.findIndex(s => s.id === school.id);
              const color = schoolColors[schoolIndex % schoolColors.length];
              const animDuration = 4 + (index % 3);
              
              return (
                <g key={`bus-direct-${school.id}`}>
                  <rect
                    x="-2"
                    y="-1.2"
                    width="4"
                    height="2.4"
                    rx="0.6"
                    fill={color}
                  >
                    <animateMotion
                      dur={`${animDuration}s`}
                      repeatCount="indefinite"
                      path={path}
                      rotate="auto"
                      begin={`${index * 0.5}s`}
                    />
                  </rect>
                </g>
              );
            })}
          </>
        )}

        {/* School stop markers */}
        {schools.map((school, index) => {
          const pos = schoolPositions[school.id] || school.coordinates;
          const color = schoolColors[index % schoolColors.length];
          return (
            <g key={`dot-${school.id}`}>
              <circle cx={pos.x} cy={pos.y} r="2.5" fill={color} stroke="white" strokeWidth="0.8" />
            </g>
          );
        })}
      </svg>

      {/* School markers - Draggable */}
      {schools.map((school, index) => {
        const pos = schoolPositions[school.id] || school.coordinates;
        const isDragging = dragging?.id === school.id;
        const color = schoolColors[index % schoolColors.length];
        const data = schoolData[school.id];
        
        return (
          <div
            key={school.id}
            className={`absolute transform -translate-x-1/2 -translate-y-1/2 z-10 ${isDragging ? 'cursor-grabbing scale-105 shadow-xl' : 'cursor-grab hover:scale-105'}`}
            style={{ 
              left: `${pos.x}%`, 
              top: `${pos.y}%`,
              transition: isDragging ? 'none' : 'transform 0.2s, box-shadow 0.2s'
            }}
            onMouseDown={(e) => handleMouseDown(e, school.id)}
          >
            <div className={`relative flex flex-col items-center gap-1 p-2.5 rounded-lg bg-card/95 backdrop-blur-sm border min-w-[150px] hover:shadow-lg ${isDragging ? 'ring-2 ring-primary' : ''}`}
              style={{ borderColor: color }}
            >
              <div className="flex items-center gap-1.5">
                <School className="w-3.5 h-3.5" style={{ color }} />
                <span className="text-[11px] font-semibold text-foreground truncate max-w-[100px]">{school.name}</span>
                {routingDecisions[school.id] && (
                  <span className={`px-1 py-0.5 rounded text-[7px] font-bold ${
                    routingDecisions[school.id] === 'direct' 
                      ? 'bg-status-optimal/20 text-status-optimal' 
                      : 'bg-muted text-muted-foreground'
                  }`}>
                    {routingDecisions[school.id] === 'direct' ? 'DIRECT' : 'CIRCULAR'}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 text-[9px]">
                <span className="text-muted-foreground">{data.dropoff} students</span>
                <span className="px-1.5 py-0.5 rounded text-[8px] font-medium bg-white border" style={{ color }}>
                  {data.window}
                </span>
              </div>
            </div>
          </div>
        );
      })}

      {/* Hub marker (HTML overlay) */}
      <div
        className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20"
        style={{ left: `${hubLocation.x}%`, top: `${hubLocation.y}%` }}
      >
        <div className="flex flex-col items-center gap-0.5 p-2 rounded-lg bg-primary text-primary-foreground shadow-lg">
          <div className="flex items-center gap-1">
            <Bus className="w-4 h-4" />
            <span className="text-xs font-bold">BUS HUB</span>
          </div>
          <span className="text-[9px] opacity-90">{totalBuses} buses • Mixed routes</span>
        </div>
      </div>

      {/* Back button */}
      <button
        onClick={onBack}
        className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-card/95 backdrop-blur-sm border border-border hover:bg-accent transition-colors cursor-pointer z-20"
      >
        <ArrowLeft className="w-4 h-4 text-primary" />
        <span className="text-sm font-medium text-foreground">Back to Overview</span>
      </button>

      {/* Community title */}
      <div className="absolute top-4 right-4 flex flex-col items-end gap-1 px-3 py-2 rounded-lg bg-card/95 backdrop-blur-sm border border-border z-20">
        <div className="flex items-center gap-2">
          <Bus className="w-4 h-4 text-primary" />
          <span className="text-sm font-bold text-foreground">{communityData.name}</span>
        </div>
        <div className="text-[10px] text-muted-foreground">
          {totalStudents} students • {schools.length} schools
        </div>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 flex flex-col gap-1.5 px-3 py-2 rounded-lg bg-card/95 backdrop-blur-sm border border-border text-xs z-20">
        <div className="text-[9px] font-semibold text-foreground">Routes</div>
        <div className="flex items-center gap-2 text-[9px]">
          <div className="w-6 h-0.5 bg-muted-foreground opacity-60" />
          <span className="text-muted-foreground">Circular (all schools)</span>
        </div>
        <div className="flex flex-col gap-1 mt-1">
          {timeWindows.map((window, index) => (
            <div key={window} className="flex items-center gap-2 text-[9px]">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: schoolColors[index % schoolColors.length] }} />
              <span className="text-muted-foreground">{window} AM</span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-1.5 mt-1 text-[8px] text-muted-foreground border-t border-border pt-1.5">
          <MapPin className="w-2.5 h-2.5" />
          <span>Drag to reposition</span>
        </div>
      </div>
    </div>
  );
};
