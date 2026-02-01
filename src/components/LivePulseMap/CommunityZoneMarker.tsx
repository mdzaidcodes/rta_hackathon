import { Zone } from "@/data/mockData";
import { School, Car, ParkingCircle, ZoomIn, GripVertical } from "lucide-react";
import { DragState } from "./types";
import { getStatusGlow } from "./utils";

interface CommunityZoneMarkerProps {
  zone: Zone;
  position: { x: number; y: number };
  activeBottleneck: string | null;
  dragging: DragState | null;
  onMouseDown: (e: React.MouseEvent, zoneId: string) => void;
  onZoomClick: (zoneId: string) => void;
}

export const CommunityZoneMarker = ({
  zone,
  position,
  activeBottleneck,
  dragging,
  onMouseDown,
  onZoomClick
}: CommunityZoneMarkerProps) => {
  return (
    <div
      key={zone.id}
      className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 ${activeBottleneck === zone.id ? "scale-105 z-30" : "z-10"} ${dragging?.id === zone.id ? "cursor-grabbing z-40" : "cursor-grab"} cursor-grab active:cursor-grabbing`}
      style={{ left: `${position.x}%`, top: `${position.y}%` }}
      onMouseDown={(e) => onMouseDown(e, zone.id)}
    >
      <div className={`relative flex flex-col items-center p-3 rounded-lg bg-card/95 backdrop-blur-sm border ${zone.status === "critical" ? "border-status-critical" : zone.status === "warning" ? "border-[hsl(var(--school-zone-amber))]" : "border-primary/30"} ${getStatusGlow(zone.status)} transition-all duration-300 min-w-[160px] max-w-[180px] hover:scale-105`}>
        {/* Drag handle */}
        <div className="absolute -top-0.5 left-1/2 -translate-x-1/2 p-0.5 rounded pointer-events-none">
          <GripVertical className="w-3 h-3 text-muted-foreground/50" />
        </div>

        {/* Header */}
        <div className="flex items-center gap-2 mt-1">
          <School className={`w-4 h-4 ${zone.status === "critical" ? "text-status-critical" : zone.status === "warning" ? "text-[hsl(var(--school-zone-amber))]" : "text-primary"}`} />
          <span className="text-xs font-semibold text-foreground leading-tight">{zone.name.replace(/\s*\(\d+\)/, '')}</span>
        </div>

        {/* Metrics */}
        <div className="flex items-center gap-3 mt-2 text-[10px]">
          <div className="flex flex-col items-center">
            <span className="text-muted-foreground">Flow</span>
            <span className="font-medium">{zone.flowRate}c/m</span>
          </div>
          <div className="w-px h-4 bg-border/50" />
          <div className="flex flex-col items-center">
            <span className="text-muted-foreground">Dwell</span>
            <span className={`font-medium ${zone.dwellTime > 50 ? "text-status-critical" : zone.dwellTime > 40 ? "text-[hsl(var(--school-zone-amber))]" : "text-status-optimal"}`}>{zone.dwellTime}s</span>
          </div>
        </div>

        {/* Paid lane compact */}
        {zone.paidLaneActive && (
          <div className="flex items-center gap-2 mt-2 pt-2 border-t border-border/30 text-[9px]">
            <div className="flex items-center gap-1">
              <Car className="w-3 h-3 text-[hsl(var(--paid-lane-blue))]" />
              <span className="text-muted-foreground">{zone.paidLaneUsage}/{zone.paidLaneCapacity}</span>
            </div>
            <div className="flex items-center gap-1">
              <ParkingCircle className="w-3 h-3 text-[hsl(var(--free-zone-green))]" />
              <span className="text-muted-foreground">{zone.remoteZoneCapacity ? zone.remoteZoneCapacity - (zone.paidLaneUsage || 0) : 0}</span>
            </div>
          </div>
        )}

        {/* Illegal stops warning - compact */}
        {zone.illegalStops && zone.illegalStops > 5 && (
          <div className="w-full mt-2 px-2 py-1 rounded bg-status-critical/10 text-[9px] text-status-critical font-medium text-center">
            ⚠️ {zone.illegalStops} illegal
          </div>
        )}

        {/* Zoom button at bottom */}
        <button
          onClick={() => onZoomClick(zone.id)}
          className="w-full mt-2 pt-2 border-t border-border/30 flex items-center justify-center gap-1.5 text-[10px] text-primary hover:text-primary/80 transition-colors"
        >
          <ZoomIn className="w-3 h-3" />
          <span className="font-medium">View Details</span>
        </button>

        {/* Status indicator dot */}
        <div className={`absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full ${zone.status === "critical" ? "bg-status-critical status-pulse" : zone.status === "warning" ? "bg-[hsl(var(--school-zone-amber))]" : "bg-status-optimal"}`} />
      </div>
    </div>
  );
};
