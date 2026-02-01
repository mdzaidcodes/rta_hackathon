import { useState, useCallback } from "react";
import { Header } from "@/components/Header";
import { BusFleetMap } from "@/components/BusFleetMap";
import { AgentReasoningFeed } from "@/components/AgentReasoningFeed";
import { SimulationControl } from "@/components/SimulationControl";
import { DecisionTree } from "@/components/DecisionTree";
import {
  Zone,
  AgentLog,
  DecisionNode,
  initialZones,
  generateBusRoutingDecisionTree,
  generateBusRoutingAgentLogs,
} from "@/data/mockData";
import { getSchoolsForCommunity } from "@/components/LivePulseMap/data";

const BusFleet = () => {
  const [zones, setZones] = useState<Zone[]>(initialZones);
  const [agentLogs, setAgentLogs] = useState<AgentLog[]>([]);
  const [systemStatus, setSystemStatus] = useState<
    "online" | "processing" | "alert"
  >("online");
  const [isSimulating, setIsSimulating] = useState(false); // true only while "Simulate Peak Hour" async run
  const [isBusesMoving, setIsBusesMoving] = useState(false); // true after "Proceed with Selection" so map shows buses
  const [fleetAvailable, setFleetAvailable] = useState(true);
  const [decisionNodes, setDecisionNodes] = useState<DecisionNode[]>([]);
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedCommunity, setSelectedCommunity] = useState<string | null>(null);
  const [routingDecisions, setRoutingDecisions] = useState<Record<string, 'direct' | 'circular'>>({});
  
  // Handle community selection from map
  const handleCommunitySelect = useCallback((communityId: string | null) => {
    setSelectedCommunity(communityId);
    // Reset decision tree when switching communities
    if (communityId) {
      setDecisionNodes([]);
      setActiveNodeId(null);
      setRoutingDecisions({});
      setAgentLogs([]);
    } else {
      setIsBusesMoving(false);
    }
  }, []);

  // Process substeps with animation
  const processSubsteps = useCallback(async (nodeId: string) => {
    const nodeIndex = decisionNodes.findIndex(n => n.id === nodeId);
    if (nodeIndex === -1) return;

    const substeps = decisionNodes[nodeIndex].substeps;
    
    for (let i = 0; i < substeps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 600));
      
      setDecisionNodes(prev => prev.map((node, idx) => {
        if (idx !== nodeIndex) return node;
        return {
          ...node,
          substeps: node.substeps.map((step, stepIdx) => ({
            ...step,
            status: stepIdx < i ? 'completed' : stepIdx === i ? 'processing' : 'pending'
          }))
        };
      }));
    }

    await new Promise(resolve => setTimeout(resolve, 400));
    setDecisionNodes(prev => prev.map((node, idx) => {
      if (idx !== nodeIndex) return node;
      return {
        ...node,
        substeps: node.substeps.map(step => ({ ...step, status: 'completed' as const }))
      };
    }));
  }, [decisionNodes]);

  const handleSimulatePeakLoad = useCallback(async () => {
    setIsSimulating(true);
    setSystemStatus("processing");

    // Compute peak zones first (don't read from state — use so tree is correct on first click)
    const peakZones = zones.map((z) => {
      if (z.id === "al_safa_first") {
        return { ...z, status: "critical" as const, flowRate: Math.round(7856 / 6 / 15), dwellTime: 65 };
      }
      if (z.id === "al_qusais_first") {
        return { ...z, status: "critical" as const, flowRate: Math.round(28881 / 15 / 15), dwellTime: 62 };
      }
      if (z.id === "al_barsha_first") {
        return { ...z, status: "critical" as const, flowRate: Math.round(10143 / 5 / 15), dwellTime: 55 };
      }
      if (z.id === "al_garhoud") {
        return { ...z, status: "warning" as const, flowRate: Math.round(33169 / 11 / 15), dwellTime: 48 };
      }
      if (z.id === "oud_metha") {
        return { ...z, status: "warning" as const, flowRate: Math.round(23197 / 11 / 15), dwellTime: 45 };
      }
      return z;
    });

    await new Promise((resolve) => setTimeout(resolve, 500));
    setZones(peakZones);
    setSystemStatus("alert");

    // If no community selected, open first one so user sees decision flow + map in one click
    const communityId = selectedCommunity || peakZones[0]?.id;
    if (!selectedCommunity && peakZones[0]?.id) {
      setSelectedCommunity(peakZones[0].id);
    }
    const isPeakHour = true;
    const schools = getSchoolsForCommunity(communityId, isPeakHour);

    const trafficConditions: Record<string, 'optimal' | 'warning' | 'critical'> = {};
    peakZones.forEach(z => {
      trafficConditions[z.id] = z.status;
    });

    const tree = generateBusRoutingDecisionTree(schools, trafficConditions);
    setDecisionNodes(tree);

    await new Promise(resolve => setTimeout(resolve, 300));
    setActiveNodeId('sense');
    setDecisionNodes(prev => prev.map(n =>
      n.id === 'sense' ? { ...n, status: 'active' as const } : n
    ));

    const logs = generateBusRoutingAgentLogs(schools, trafficConditions);
    setAgentLogs(logs);

    await processSubsteps('sense');

    setIsSimulating(false);
  }, [selectedCommunity, zones, processSubsteps]);

  const handleChoiceSelect = useCallback((nodeId: string, choiceId: string) => {
    setDecisionNodes(prev => prev.map(node => 
      node.id === nodeId ? { ...node, selectedChoice: choiceId } : node
    ));
  }, []);

  const handleProceed = useCallback(async (nodeId: string) => {
    setIsProcessing(true);

    const currentNode = decisionNodes.find(n => n.id === nodeId);

    // When user clicks "Proceed with Selection" on the REASON node: apply agent's routing
    // decisions and start bus simulation so buses move on the map immediately.
    if (nodeId === 'reason' && currentNode?.selectedChoice) {
      const communityId = selectedCommunity || zones[0]?.id;
      const isPeakHour = true;
      const schools = getSchoolsForCommunity(communityId, isPeakHour);
      const decisions: Record<string, 'direct' | 'circular'> = {};

      if (currentNode.selectedChoice === 'direct_high') {
        schools.forEach(school => {
          decisions[school.id] = school.students >= 250 ? 'direct' : 'circular';
        });
      } else if (currentNode.selectedChoice === 'mixed') {
        schools.forEach(school => {
          const zone = zones.find(z => z.id === communityId);
          const hasTraffic = zone && (zone.status === 'critical' || zone.status === 'warning');
          decisions[school.id] = (school.students >= 250 || hasTraffic) ? 'direct' : 'circular';
        });
      } else {
        schools.forEach(school => {
          decisions[school.id] = 'circular';
        });
      }

      setRoutingDecisions(decisions);
      // Buses start moving only after ACT stage (see below), not after REASON
    }

    // Buses move only after user clicks Proceed on ACT and chose "Execute Now"
    if (nodeId === 'act' && currentNode?.selectedChoice === 'execute') {
      setIsBusesMoving(true);
    }

    // Complete current node
    setDecisionNodes(prev => prev.map(node =>
      node.id === nodeId ? { ...node, status: 'completed' as const } : node
    ));

    await new Promise(resolve => setTimeout(resolve, 500));

    // Find next node
    const currentIndex = decisionNodes.findIndex(n => n.id === nodeId);
    const nextNode = decisionNodes[currentIndex + 1];

    if (nextNode) {
      setActiveNodeId(nextNode.id);
      setDecisionNodes(prev => prev.map(n =>
        n.id === nextNode.id ? { ...n, status: 'active' as const } : n
      ));
      await processSubsteps(nextNode.id);
    }

    setIsProcessing(false);
  }, [decisionNodes, processSubsteps, selectedCommunity, zones]);

  const handleReset = useCallback(() => {
    setZones(initialZones);
    setAgentLogs([]);
    setSystemStatus("online");
    setIsSimulating(false);
    setIsBusesMoving(false);
    setDecisionNodes([]);
    setActiveNodeId(null);
    setIsProcessing(false);
    setRoutingDecisions({});
  }, []);

  const handleToggleFleet = useCallback(() => {
    setFleetAvailable((prev) => !prev);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header systemStatus={systemStatus} />

      <main className="p-6 space-y-6 max-w-[1800px] mx-auto">
        {/* Simulation Control */}
        <SimulationControl
          onSimulate={handleSimulatePeakLoad}
          onReset={handleReset}
          isSimulating={isSimulating}
          hasActiveSimulation={false}
          fleetAvailable={fleetAvailable}
          onToggleFleet={handleToggleFleet}
        />

        {/* Initial View: School Zone Map Preview Only */}
        {!selectedCommunity ? (
          <div className="space-y-4">
            <BusFleetMap
              zones={zones}
              activeBottleneck={null}
              routingDecisions={routingDecisions}
              onCommunitySelect={handleCommunitySelect}
            />
          </div>
        ) : (
          /* Detailed View: Three Column Layout with Logs at Bottom */
          <BusFleetMap
            zones={zones}
            activeBottleneck={null}
            routingDecisions={routingDecisions}
            onCommunitySelect={handleCommunitySelect}
            selectedCommunity={selectedCommunity}
            decisionNodes={decisionNodes}
            activeNodeId={activeNodeId}
            onChoiceSelect={handleChoiceSelect}
            onProceed={handleProceed}
            isProcessing={isProcessing}
            agentLogs={agentLogs}
            isSimulating={isBusesMoving}
          />
        )}
      </main>
    </div>
  );
};

export default BusFleet;
