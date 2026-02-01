import { Zone } from "@/data/mockData";
import { ZonePositions, DragState } from "./types";

interface TrafficVisualizationProps {
  zones: Zone[];
  zonePositions: ZonePositions;
  dragging: DragState | null;
}

export const TrafficVisualization = ({ zones, zonePositions }: TrafficVisualizationProps) => {
  return (
    <svg viewBox="10 10 80 80" className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="xMidYMid meet">
      {/* Main roads */}
      <path d="M 5 40 L 95 40" fill="none" stroke="hsl(var(--border))" strokeWidth="1.5" opacity="0.4" />
      <path d="M 5 60 L 95 60" fill="none" stroke="hsl(var(--border))" strokeWidth="1.5" opacity="0.4" />
      <path d="M 30 5 L 30 95" fill="none" stroke="hsl(var(--border))" strokeWidth="1.5" opacity="0.4" />
      <path d="M 70 5 L 70 95" fill="none" stroke="hsl(var(--border))" strokeWidth="1.5" opacity="0.4" />

      {/* Connection lines between zones - color based on congestion levels */}
      {zones.map((zone, i) => {
        const pos1 = zonePositions[zone.id] || zone.coordinates;
        return zones.slice(i + 1).map((otherZone) => {
          const pos2 = zonePositions[otherZone.id] || otherZone.coordinates;
          
          // Determine congestion level
          const zone1Level = zone.status === 'critical' ? 2 : zone.status === 'warning' ? 1 : 0;
          const zone2Level = otherZone.status === 'critical' ? 2 : otherZone.status === 'warning' ? 1 : 0;
          const avgCongestion = (zone1Level + zone2Level) / 2;
          
          // More congestion = more red, less congestion = more blue
          let color, animClass;
          if (avgCongestion >= 1.5) {
            color = 'hsl(var(--status-critical))';
            animClass = 'animate-flow-red-slow';
          } else if (avgCongestion >= 0.5) {
            color = 'hsl(var(--school-zone-amber))';
            animClass = 'animate-flow-amber-medium';
          } else {
            color = 'hsl(var(--rta-blue))';
            animClass = 'animate-flow-blue-fast';
          }
          
          const midX = (pos1.x + pos2.x) / 2;
          const midY = (pos1.y + pos2.y) / 2;
          const controlOffset = 5;
          return (
            <path
              key={`connection-${zone.id}-${otherZone.id}`}
              d={`M ${pos1.x} ${pos1.y} Q ${midX + controlOffset} ${midY - controlOffset} ${pos2.x} ${pos2.y}`}
              fill="none"
              stroke={color}
              strokeWidth="1.5"
              strokeDasharray="3 3"
              className={animClass}
              opacity="0.6"
            />
          );
        });
      })}

      {/* Diagonal roads */}
      <path d="M 15 20 L 85 80" fill="none" stroke="hsl(var(--border))" strokeWidth="0.8" opacity="0.25" />
      <path d="M 85 20 L 15 80" fill="none" stroke="hsl(var(--border))" strokeWidth="0.8" opacity="0.25" />

      {/* School zone amber circles - animated based on congestion */}
      {zones.map((zone) => {
        const pos = zonePositions[zone.id] || zone.coordinates;
        const animClass = zone.status === 'critical' ? 'animate-pulse' : '';
        return (
          <circle key={`zone-${zone.id}`} cx={pos.x} cy={pos.y} r="6" fill="hsl(var(--school-zone-amber))" opacity={zone.status === "critical" ? 0.25 : 0.12} className={animClass} />
        );
      })}

      {/* Traffic flow particles - color and speed based on congestion */}
      {zones.map((zone, i) => {
        const pos = zonePositions[zone.id] || zone.coordinates;
        const isCongested = zone.status === 'critical' || zone.status === 'warning';
        const dotColor = zone.status === 'critical' 
          ? 'fill-status-critical' 
          : zone.status === 'warning' 
            ? 'fill-[hsl(var(--school-zone-amber))]' 
            : 'fill-[hsl(var(--rta-blue))]';
        // Red (critical) = fast, Blue (optimal) = slow
        const animSpeed = isCongested ? 'flow-dot-fast' : 'flow-dot-slow';
        const dotSize = isCongested ? 1.5 : 1.2;
        return (
          <g key={`flow-${zone.id}`}>
            <circle cx={pos.x - 5} cy={pos.y - 3} r={dotSize} className={`${dotColor} ${animSpeed}`} style={{ animationDelay: `${i * 0.3}s` }} opacity="0.8" />
            <circle cx={pos.x + 5} cy={pos.y + 3} r={dotSize} className={`${dotColor} ${animSpeed}-delayed`} style={{ animationDelay: `${i * 0.5}s` }} opacity="0.8" />
            <circle cx={pos.x - 3} cy={pos.y + 5} r={dotSize} className={`${dotColor} ${animSpeed}`} style={{ animationDelay: `${i * 0.7}s` }} opacity="0.7" />
            <circle cx={pos.x + 3} cy={pos.y - 5} r={dotSize} className={`${dotColor} ${animSpeed}-delayed`} style={{ animationDelay: `${i * 0.9}s` }} opacity="0.7" />
          </g>
        );
      })}
    </svg>
  );
};
