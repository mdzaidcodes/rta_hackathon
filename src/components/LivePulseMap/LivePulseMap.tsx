import { useState, useRef } from "react";
import { Zone, communityData } from "@/data/mockData";
import { getSchoolsForCommunity } from "./data";
import { useDragging } from "./hooks/useDragging";
import { CommunityOverview } from "./CommunityOverview";
import { CommunityDetailView } from "./CommunityDetailView";

interface LivePulseMapProps {
  zones: Zone[];
  activeBottleneck: string | null;
}

export const LivePulseMap = ({
  zones,
  activeBottleneck,
}: LivePulseMapProps) => {
  const [selectedCommunity, setSelectedCommunity] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const {
    zonePositions,
    dragging,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp
  } = useDragging(zones, containerRef);

  const selectedCommunityData = selectedCommunity 
    ? communityData.find(c => c.id === selectedCommunity) 
    : null;

  // Determine if peak hour based on zone status
  const selectedZone = zones.find(z => z.id === selectedCommunity);
  const isPeakHour = selectedZone ? (selectedZone.status === 'critical' || selectedZone.status === 'warning') : false;
  
  const schools = selectedCommunity ? getSchoolsForCommunity(selectedCommunity, isPeakHour) : [];

  // Zoomed-in view for a specific community
  if (selectedCommunity && selectedCommunityData) {
    return (
      <CommunityDetailView
        communityData={selectedCommunityData}
        schools={schools}
        onBack={() => setSelectedCommunity(null)}
      />
    );
  }

  // Main overview with all communities
  return (
    <CommunityOverview
      zones={zones}
      zonePositions={zonePositions}
      dragging={dragging}
      activeBottleneck={activeBottleneck}
      containerRef={containerRef}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseDown={handleMouseDown}
      onZoomClick={setSelectedCommunity}
    />
  );
};
