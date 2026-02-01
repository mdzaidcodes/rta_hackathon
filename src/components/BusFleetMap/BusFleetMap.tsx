import { useState, useRef } from "react";
import { Zone, communityData, DecisionNode, AgentLog } from "@/data/mockData";
import { getSchoolsForCommunity } from "../LivePulseMap/data";
import { useDragging } from "../LivePulseMap/hooks/useDragging";
import { CommunityOverview } from "../LivePulseMap/CommunityOverview";
import { BusCommunityDetailWrapper } from "./BusCommunityDetailWrapper";

interface BusFleetMapProps {
  zones: Zone[];
  activeBottleneck: string | null;
  routingDecisions?: Record<string, 'direct' | 'circular'>;
  onCommunitySelect?: (communityId: string | null) => void;
  selectedCommunity?: string | null;
  showDeploymentOnly?: boolean;
  decisionNodes?: DecisionNode[];
  activeNodeId?: string | null;
  onChoiceSelect?: (nodeId: string, choiceId: string) => void;
  onProceed?: (nodeId: string) => void;
  isProcessing?: boolean;
  agentLogs?: AgentLog[];
  isSimulating?: boolean;
}

export const BusFleetMap = ({
  zones,
  activeBottleneck,
  routingDecisions = {},
  onCommunitySelect,
  selectedCommunity: externalSelectedCommunity,
  showDeploymentOnly = false,
  decisionNodes = [],
  activeNodeId = null,
  onChoiceSelect = () => {},
  onProceed = () => {},
  isProcessing = false,
  agentLogs = [],
  isSimulating = false,
}: BusFleetMapProps) => {
  const [internalSelectedCommunity, setInternalSelectedCommunity] = useState<string | null>(null);
  const selectedCommunity = externalSelectedCommunity !== undefined ? externalSelectedCommunity : internalSelectedCommunity;
  
  const handleCommunitySelect = (communityId: string | null) => {
    if (onCommunitySelect) {
      onCommunitySelect(communityId);
    } else {
      setInternalSelectedCommunity(communityId);
    }
  };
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
  
  // Get schools for the selected community
  const schools = selectedCommunity ? getSchoolsForCommunity(selectedCommunity, isPeakHour) : [];

  // Zoomed-in view for a specific community - shows bus routes with detailed stats
  if (selectedCommunity && selectedCommunityData) {
    return (
      <BusCommunityDetailWrapper
        communityData={selectedCommunityData}
        schools={schools}
        onBack={() => handleCommunitySelect(null)}
        routingDecisions={routingDecisions}
        showDeploymentOnly={showDeploymentOnly}
        decisionNodes={decisionNodes}
        activeNodeId={activeNodeId}
        onChoiceSelect={onChoiceSelect}
        onProceed={onProceed}
        isProcessing={isProcessing}
        agentLogs={agentLogs}
        isSimulating={isSimulating}
      />
    );
  }

  // Main overview with all communities (same as Flow Orchestrator)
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
      onZoomClick={handleCommunitySelect}
    />
  );
};
