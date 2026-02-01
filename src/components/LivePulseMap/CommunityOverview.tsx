import { RefObject } from "react";
import { Zone } from "@/data/mockData";
import { DragState, ZonePositions } from "./types";
import { MapBackground } from "./MapBackground";
import { TrafficVisualization } from "./TrafficVisualization";
import { CommunityZoneMarker } from "./CommunityZoneMarker";
import { MapLegend } from "./MapLegend";
import { MapTitle } from "./MapTitle";

interface CommunityOverviewProps {
  zones: Zone[];
  zonePositions: ZonePositions;
  dragging: DragState | null;
  activeBottleneck: string | null;
  containerRef: RefObject<HTMLDivElement>;
  onMouseMove: (e: React.MouseEvent) => void;
  onMouseUp: () => void;
  onMouseDown: (e: React.MouseEvent, zoneId: string) => void;
  onZoomClick: (zoneId: string) => void;
}

export const CommunityOverview = ({
  zones,
  zonePositions,
  dragging,
  activeBottleneck,
  containerRef,
  onMouseMove,
  onMouseUp,
  onMouseDown,
  onZoomClick
}: CommunityOverviewProps) => {
  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full min-h-[650px] bg-gradient-to-br from-secondary/30 to-muted/30 rounded-xl border border-border overflow-hidden select-none"
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
    >
      <MapBackground />
      
      <TrafficVisualization 
        zones={zones} 
        zonePositions={zonePositions} 
        dragging={dragging} 
      />

      {/* Community Zone markers */}
      {zones.map((zone) => {
        const pos = zonePositions[zone.id] || zone.coordinates;
        return (
          <CommunityZoneMarker
            key={zone.id}
            zone={zone}
            position={pos}
            activeBottleneck={activeBottleneck}
            dragging={dragging}
            onMouseDown={onMouseDown}
            onZoomClick={onZoomClick}
          />
        );
      })}

      <MapLegend />
      <MapTitle />
    </div>
  );
};
